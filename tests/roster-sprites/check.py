"""Every wing's boss and one of its Big Scares stand in their final-roster art.  OWNER: frontend.

    python tests/roster-sprites/check.py [--shots DIR] [--only foyer,heart] [--elite br-scare-dance]

Needs the dev server on :8777 (python tools/devserver.py 8777).

WHY THIS EXISTS
---------------
The final roster (2026-12-12) renamed every enemy, and `tools/prep_final_enemies.py` gave each
roster entry a painting and five clips from `art/final-enemies`. The static gates
(tests/enemy-clips, tests/enemy-stills) prove the files are right; the clip gate's construction
layer proves each view can animate off the board. Neither stands the creatures up in the fights a
player meets, wing by wing, where a wrong id, a group wearer pointing at a missing home, or an
anchor that floats the feet would show. So, for each of the 17 wings, on one page:

  the boss's fight and one Big Scare's (the one with the most new sets; a group -- the Cemetery
  Gate, the Listening Tube, the Memory Gallery, the Drapery Waltz -- where the wing has one),
  and for every roster creature on those boards:
    it stands as its painting, its rig hidden, drawing its own (or its group home's) atlas;
    its clip TICKS: the frame index advances on the game clock;
    its painted rect, measured: on screen, filling its stage, its feet on the stage floor.
  No console errors anywhere.

`--shots DIR` saves each board at 1600x900 for looking at the feet on the floor line.

Prints `RESULT: n passed, m failed, k console errors`. Exit 0 only when m == 0 and k == 0.
"""
import argparse
import asyncio
import json
import os
import posixpath
import sys
from urllib.parse import urlsplit

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = "http://localhost:8777/game/index.html"
CLIPDIR = os.path.join(ROOT, "game", "assets", "sprites", "enemy-clips")
MANIFEST = os.path.join(ROOT, "game", "assets", "sprites", "index.json")

STANDING = """
(first) => {
  const s = window.MM && window.MM.ctx.scenes.current;
  if (!s || window.MM.ctx.scenes.busy || s === window.__prevScene || !s.views || !s.views.size) return false;
  const vs = [...s.views.values()];
  if (!vs.some(v => v.def && v.def.id === first)) return false;
  return vs.every(v => v.a.spawn === 0 && v.a.entrance === 0
    && !v.el.classList.contains('is-entering') && (!v.sprite || v._stillUp));
}
"""

VIEW = """
async (ids) => {
  const s = window.MM.ctx.scenes.current;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const out = [];
  for (const v of s.views.values()) {
    if (!v.def || !ids.includes(v.def.id)) continue;
    await v.art;
    const r = { id: v.def.id, up: !!v._stillUp, clip: !!v._clipUp, art: v.el.dataset.art || null,
      rigHidden: v.$rigArt.every(g => g.style.display === 'none'),
      href: v.$stillImg.getAttribute('href') || '', name: v.sprite?.name || null };
    // the clip ticks: wait on the game clock, not the wall (a loaded page renders slowly)
    const i0 = v.sprite?.frame()?.index;
    const t0 = performance.now();
    while (v.sprite && v.sprite.frame().index === i0 && performance.now() - t0 < 6000) await sleep(30);
    r.i0 = i0; r.i1 = v.sprite?.frame()?.index;
    const st = v.$stage.getBoundingClientRect();
    const pr = v.paintRect();
    r.stage = [st.left, st.top, st.width, st.height, st.bottom];
    r.paint = [pr.left, pr.top, pr.width, pr.height, pr.feet, pr.feetX];
    r.vw = innerWidth; r.vh = innerHeight;
    out.push(r);
  }
  return out;
}
"""


def home_of(eid):
    p = os.path.join(CLIPDIR, eid, "index.json")
    return (json.load(open(p)).get("artOf") or eid) if os.path.exists(p) else eid


def origin_of(eid):
    p = os.path.join(CLIPDIR, home_of(eid), "index.json")
    return json.load(open(p)).get("origin") if os.path.exists(p) else None


async def main(a):
    from playwright.async_api import async_playwright

    sys.path.insert(0, os.path.join(ROOT, "tools"))
    import prep_final_enemies as F  # noqa: E402

    passes, fails, errors = [], [], []
    rows = []

    def check(ok, what, detail=""):
        (passes if ok else fails).append(what + (" - " + detail if detail else ""))

    manifest = json.load(open(MANIFEST))
    clips = manifest.get("enemyClips") or {}
    defs = {d["id"]: d for d in F.registry()}
    wearers = {w for w in clips}

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(viewport={"width": 1600, "height": 900})

        def watch(page):
            page.on("pageerror", lambda e: errors.append("PAGEERROR " + str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("requestfailed", lambda r: errors.append("Failed to load " + r.url))
            page.on("response", lambda r: errors.append("Failed to load %s (%d)" % (r.url, r.status))
                    if r.status >= 400 else None)

        page = await ctx.new_page()
        watch(page)
        await page.goto(f"{BASE}#scene=combat&seed=7&encounter=foyer-14&companion=bones&kid=maya",
                        wait_until="load", timeout=60000)
        await page.wait_for_function("() => window.MM && window.MM.ctx.scenes.current && !window.MM.ctx.scenes.busy",
                                     timeout=60000)
        encs = await page.evaluate("""async () => {
          const { ENCOUNTER_LIST, ENCOUNTERS } = await import('/game/src/data/encounters.js');
          const { REGION_ORDER } = await import('/game/src/data/schema.js');
          const list = ENCOUNTER_LIST || Object.values(ENCOUNTERS);
          return { order: REGION_ORDER, list: list.map(e => ({ id: e.id, region: e.region, tier: e.tier,
            members: (e.members || []).map(m => m.enemyId || m.id || m) })) };
        }""")
        await page.close()

        plan = []
        for region in encs["order"]:
            if a.only and region not in a.only.split(","):
                continue
            mine = [e for e in encs["list"] if e["region"] == region]
            boss = next((e for e in mine if e["tier"] == "boss"), None)
            elites = [e for e in mine if e["tier"] == "elite"]

            def score(e):
                ws = [m for m in e["members"] if m in wearers]
                group = any(home_of(m) != m for m in ws)     # a group wearer drawing its home's atlases
                return (group, sum(origin_of(m) == F.ORIGIN for m in ws), len(ws))
            forced = [e for e in elites if e["id"] in (a.elite or "").split(",")]
            elite = forced[0] if forced else (max(elites, key=score) if elites else None)
            plan.append((region, [b for b in (boss, elite) if b]))
            check(boss is not None and elite is not None, "%s has a boss fight and a Big Scare" % region)

        for region, boards in plan:
            page = await ctx.new_page()
            watch(page)
            first = True
            for bd in boards:
                if first:
                    await page.goto(f"{BASE}#scene=combat&seed=7&encounter={bd['id']}&companion=bones&kid=maya",
                                    wait_until="load", timeout=60000)
                    first = False
                else:
                    await page.wait_for_function("() => !window.MM.ctx.scenes.busy", timeout=30000)
                    await page.evaluate("""(p) => { window.__prevScene = window.MM.ctx.scenes.current;
                                         return window.MM.ctx.scenes.go('combat', p, { instant: true }); }""",
                                        {"seed": 7, "encounter": bd["id"], "companion": "bones", "kid": "maya"})
                try:
                    await page.wait_for_function(STANDING, arg=bd["members"][0], timeout=60000)
                    up = True
                except Exception:
                    up = False
                check(up, "%s: %s comes up and settles" % (region, bd["id"]))
                if not up:
                    continue
                ids = [m for m in dict.fromkeys(bd["members"]) if m in wearers]
                res = await page.evaluate(VIEW, ids)
                seen = {r["id"] for r in res}
                check(set(ids) <= seen, "%s: every roster creature on %s has a view" % (region, bd["id"]),
                      ", ".join(sorted(set(ids) - seen)))
                for r in res:
                    eid, home = r["id"], home_of(r["id"])
                    sl, stp, sw, sh, sb = r["stage"]
                    pl, pt, pw, ph, feet, fx = r["paint"]
                    href = posixpath.normpath(urlsplit(r["href"]).path)
                    fill = max(pw / max(1, sw), ph / max(1, sh))
                    gap = sb - feet
                    rows.append((region, bd["id"], eid, home, r["name"], r["i0"], r["i1"], pw, ph, fill, gap))
                    what = "%s/%s: %s" % (region, bd["id"], eid)
                    check(r["up"] and r["clip"] and r["art"] == "still" and r["rigHidden"],
                          what + " stands in its clips, rig hidden",
                          "up %s clip %s art %s rigHidden %s" % (r["up"], r["clip"], r["art"], r["rigHidden"]))
                    check(("/enemy-clips/%s/" % home) in href, what + " draws its own atlas", r["href"])
                    check(r["i1"] is not None and r["i1"] != r["i0"], what + " ticks a clip",
                          "%s frame %s -> %s" % (r["name"], r["i0"], r["i1"]))
                    check(pw > 0 and ph > 0 and pl < r["vw"] and pl + pw > 0 and pt < r["vh"] and pt + ph > 0,
                          what + " is painted on screen", "rect %.0f,%.0f %.0fx%.0f" % (pl, pt, pw, ph))
                    check(fill >= 0.80, what + " fills its stage", "%.0f%% of %dx%d" % (100 * fill, sw, sh))
                    check(-2 <= gap <= 0.07 * sh + 3, what + " stands on its floor",
                          "feet %.1fpx above the stage floor (stage %dpx)" % (gap, sh))
                if a.shots:
                    os.makedirs(a.shots, exist_ok=True)
                    await page.screenshot(path=os.path.join(a.shots, "%s-%s.png" % (region, bd["id"])))
            await page.close()
            print("  %-18s %s" % (region, ", ".join(bd["id"] for bd in boards)), flush=True)

        await browser.close()

    print("\n  %-18s %-22s %-28s %-26s %-7s %9s %10s %6s %6s" % (
        "wing", "fight", "enemy", "atlas", "clip", "frame", "painted", "fill", "gap"))
    for region, enc, eid, home, name, i0, i1, pw, ph, fill, gap in rows:
        print("  %-18s %-22s %-28s %-26s %-7s %4s->%-4s %4dx%-5d %5.0f%% %5.1f" % (
            region, enc, eid, home if home != eid else "", name, i0, i1, pw, ph, 100 * fill, gap))
    for line in fails:
        print("  FAIL  " + line, flush=True)
    for line in errors[:8]:
        print("  CONSOLE  " + line, flush=True)
    print(f"\nRESULT: {len(passes)} passed, {len(fails)} failed, {len(errors)} console errors", flush=True)
    return 1 if (fails or errors) else 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--shots", default="", help="save each board here")
    ap.add_argument("--only", default="", help="comma-separated region ids")
    ap.add_argument("--elite", default="", help="comma-separated Big Scare encounter ids to stand up instead of the default pick")
    sys.exit(asyncio.run(main(ap.parse_args())))

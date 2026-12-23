"""Every enemy with animation delivered moves on the board in its own clips.  OWNER: frontend.

    python tests/enemy-clips/check.py

Needs the dev server on :8777 (python tools/devserver.py 8777).

WHY THIS EXISTS
---------------
Josh's enemy sheets (`animations/sprites/enemies/animations/SS_<name>_<clip>.png`,
from 2026-09-13) build through `python tools/prep_sprites.py --enemy-clips` into
`game/assets/sprites/enemy-clips/<id>/`, and `EnemyView` plays them where they
exist. Since 2026-12-12 the final roster's 160 delivered sets
(`art/final-enemies/film-*/<file>/`, the filmed ones since 2026-12-23) build there through
`python tools/prep_final_enemies.py`, kept as delivered: the static layer holds
each against the delivery (cell, frames, anchor, unit, loop, hold, fps, and the
sheet's sha1), every roster entry's wearers against its clips, and a group's
other wearers against the home folder whose atlases they draw. The delivery is
untracked; from a worktree it is found in the main checkout. Each way this goes
wrong looks like something that is not wrong:

  the name      `SS_rug_idle.png` is the Red Carpet Runner. A sheet built under
                the wrong key is an enemy that never moves, which is what an
                enemy with no clips looks like.
  the build     a sheet delivered and never built, or redelivered and built from
                the OLD file, is the same still creature or the old animation.
  the defeat    every defeat sheet delivered falls AND GETS BACK UP. Built whole
                and held on its last frame, a dead creature stands up again.
  the beats     attack at the wind-up, hurt only on a hit that got through, cast
                for a buff or a summon where there is one, defeat before the
                dissolve. A beat that plays nothing leaves the idle running,
                which reads as a creature that did not notice.

Three layers:

  STATIC     built files against the manifest; every clip's geometry; every
             delivered sheet against the clip built from it, by name AND by
             the bytes it was built from (`sha1`).
  CONSTRUCT  every animated enemy, in a page of its own batch: its view animates
             (the idle's frame advances), frozen on frame 0 under reduced motion.
  BOARD      real fights, and every beat on a creature standing in one, including
             the Butler's cast in the boss mirror; the moving painting stands on
             its floor and fills its stage.

Prints `RESULT: n passed, m failed, k console errors`. Exit 0 only when m == 0
and k == 0.
"""
import asyncio
import json
import os
import posixpath
import sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlsplit

from PIL import Image

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import prep_sprites as P  # noqa: E402  (the build's own name resolution, not a copy of it)
import prep_final_enemies as F  # noqa: E402  (the final roster's id map and delivery)

BASE = "http://localhost:8777/game/index.html"
SPRITES = os.path.join(ROOT, "game", "assets", "sprites")
CLIPDIR = os.path.join(SPRITES, P.ENEMY_CLIPS_DIR)
SRC = os.path.join(ROOT, P.SRC_ENEMY_SHEETS)
REQUIRED = ("idle", "attack", "hurt", "defeat")
# The final roster's atlases are kept as delivered (cells up to 520px, eight across): held to a
# texture's side instead of prep_sprites' 400px cell cap. Every GPU the game targets takes 8192.
ATLAS_MAX_SIDE = 8192


def idle_file(eid):
    return json.load(open(os.path.join(CLIPDIR, eid, "index.json")))["clips"]["idle"]["file"]


def clip_path(eid, c):
    """Where a clip's atlas is: its own folder, or (a group's other wearers) `../<home>/`."""
    return os.path.normpath(os.path.join(CLIPDIR, eid, c.get("file", "")))


def first_height(eid, name):
    """How tall the figure stands in a clip's first frame, over the clip's unit."""
    c = json.load(open(os.path.join(CLIPDIR, eid, "index.json")))["clips"][name]
    box = (Image.open(clip_path(eid, c)).convert("RGBA").crop((0, 0, c["fw"], c["fh"]))
           .getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox())
    return (box[3] - box[1]) / c["unit"] if box else 0.0


def static_checks(manifest, check):
    section = manifest.get("enemyClips") or {}
    check(len(section) > 0, "the manifest carries enemy clips", "%d enemies" % len(section))
    largest = (0, "")

    for eid, names in sorted(section.items()):
        idx_path = os.path.join(CLIPDIR, eid, "index.json")
        if not os.path.exists(idx_path):
            check(False, "built: %s has its index" % eid, "%s is missing" % idx_path)
            continue
        idx = json.load(open(idx_path))
        clips = idx.get("clips") or {}
        final = idx.get("origin") == F.ORIGIN
        check(sorted(clips) == sorted(names), "built: %s's index lists what the manifest says" % eid,
              "index %s, manifest %s" % (sorted(clips), sorted(names)), quiet=True)
        missing = [n for n in REQUIRED if n not in clips]
        check(not missing, "built: %s has idle, attack, hurt and defeat" % eid, "missing " + ", ".join(missing))
        check((idx.get("unit") or 0) > 0, "built: %s publishes its unit" % eid, str(idx.get("unit")), quiet=True)
        local = set()
        for name, c in sorted(clips.items()):
            what = "%s/%s" % (eid, name)
            p = clip_path(eid, c)
            inside = os.path.dirname(os.path.dirname(p)) == os.path.normpath(CLIPDIR)
            check(inside, "built: %s's atlas is an enemy's folder" % what, c.get("file"), quiet=True)
            if os.path.dirname(p) == os.path.normpath(os.path.join(CLIPDIR, eid)):
                local.add(os.path.basename(p))
            if not os.path.exists(p):
                check(False, "built: %s is on disk" % what, c.get("file"))
                continue
            w, h = Image.open(p).size
            check((w, h) == (c["cols"] * c["fw"], c["rows"] * c["fh"]), "built: %s's atlas is its grid" % what,
                  "%dx%d on disk, grid %dx%d" % (w, h, c["cols"] * c["fw"], c["rows"] * c["fh"]), quiet=True)
            largest = max(largest, (max(w, h), "%s %dx%d" % (what, w, h)))
            check(1 < c["frames"] <= c["cols"] * c["rows"], "built: %s has its frames" % what,
                  "%d frames in %dx%d" % (c["frames"], c["cols"], c["rows"]), quiet=True)
            ax, ay = c.get("anchor") or (-1, -1)
            check(0 <= ax <= c["fw"] and 0 <= ay <= c["fh"], "built: %s's feet are inside its frame" % what,
                  "anchor %s in %dx%d" % (c.get("anchor"), c["fw"], c["fh"]), quiet=True)
            check("fade" not in c, "built: %s never fades (a lunge's blur is not a dissolve)" % what, quiet=True)
            # The final roster's sheets are kept as delivered (their cells are checked against
            # the delivery below); the cap they are held to is the atlas's, a texture's side.
            if final:
                check(max(w, h) <= ATLAS_MAX_SIDE, "built: %s's atlas is inside a texture's side" % what,
                      "%dx%d over %d" % (w, h, ATLAS_MAX_SIDE), quiet=True)
            else:
                check(max(c["fw"], c["fh"]) <= P.ENEMY_CLIP_MAX_SIDE + 2, "built: %s's frame is inside the cap" % what,
                      "%dx%d over %d" % (c["fw"], c["fh"], P.ENEMY_CLIP_MAX_SIDE), quiet=True)
        # Every clip draws the creature at one size: each clip's unit over its own
        # scale is the same source figure (prep_sprites, THE CAP IS PER CLIP).
        figures = sorted(c["unit"] / c["scale"] for c in clips.values() if c.get("unit") and c.get("scale"))
        check(len(figures) == len(clips) and figures[-1] - figures[0] < 1.0,
              "built: %s's clips agree on the figure's size" % eid,
              "unit/scale per clip %s" % ["%.1f" % f for f in figures], quiet=True)
        if "idle" in clips:
            check(clips["idle"]["loop"], "built: %s's idle loops" % eid, quiet=True)
        if "defeat" in clips:
            d = clips["defeat"]
            check(d["hold"] and not d["loop"], "built: %s's defeat holds its last frame" % eid, quiet=True)
            if not final:
                # ASKS `defeatCut`, NOT THE FRAME COUNT. Since every clip is reduced to
                # prep_sprites.TARGET_FRAMES, `frames < sourceFrames` is true of every
                # clip built, cut or not, and would pass this check on a defeat that
                # still stands back up. `defeatCut` is the source frame the fall was
                # truncated at and says the recovery specifically was dropped.
                # (The final roster's defeats were rendered to stay down: 36 frames that
                # end on the fallen pose, checked against the delivery below.)
                cut = d.get("defeatCut")
                check(cut is not None and cut + 1 < d.get("sourceFrames", 0),
                      "built: %s's defeat is cut before the creature gets back up" % eid,
                      "held at %s of %s source frames" % (cut, d.get("sourceFrames")))
        on_disk = set(os.listdir(os.path.join(CLIPDIR, eid)))
        strays = sorted(on_disk - local - {"index.json"})
        check(not strays, "built: %s's folder holds only its clips" % eid, ", ".join(strays))

    folders = sorted(os.listdir(CLIPDIR)) if os.path.isdir(CLIPDIR) else []
    check(not [f for f in folders if f not in section], "no built enemy the manifest does not name",
          ", ".join(f for f in folders if f not in section))
    print("  largest atlas: %s" % largest[1], flush=True)

    # unit/scale above is what the build SAYS. This is what is drawn: every clip opens on the
    # pose the idle opens on, so its first frame stands as tall, or a beat swells the creature.
    jobs = [(eid, n) for eid in section for n in REQUIRED + ("cast",) if n in section[eid]
            and json.load(open(os.path.join(CLIPDIR, eid, "index.json"))).get("origin") == F.ORIGIN
            and not json.load(open(os.path.join(CLIPDIR, eid, "index.json"))).get("artOf")]
    with ThreadPoolExecutor(6) as pool:
        tall = dict(zip(jobs, pool.map(lambda j: first_height(*j), jobs)))
    off = ["%s/%s %.3f of its unit, idle %.3f" % (e, n, h, tall[(e, "idle")]) for (e, n), h in tall.items()
           if abs(h / max(tall[(e, "idle")], 1e-6) - 1) > 0.03]
    check(len(jobs) > 0 and not off, "every clip opens at its idle's height, measured (%d clips)" % len(jobs),
          "; ".join(off[:12]))
    # A ghost that fades out of its defeat says which frame it is gone by, or its shadow
    # outlives it. Measured from the built atlas, not read back from the index.
    falls = [j[0] for j in jobs if j[1] == "defeat"]
    built = {e: json.load(open(os.path.join(CLIPDIR, e, "index.json")))["clips"]["defeat"] for e in falls}
    with ThreadPoolExecutor(6) as pool:
        gone = dict(zip(falls, pool.map(lambda e: F.gone_frame(clip_path(e, built[e]), built[e]), falls)))
    off = ["%s: empty from %s, index says %s" % (e, g, built[e].get("gone")) for e, g in gone.items()
           if g != built[e].get("gone")]
    check(not off, "every defeat that fades out says when (%d do)" % len([g for g in gone.values() if g]),
          "; ".join(off[:12]))

    # ── against the delivery: the final roster (art/final-enemies) ───────────────
    art = F.roster_art()
    if not art:
        print("  (no art/final-enemies here or in the main checkout: source checks skipped)", flush=True)
        return
    delivery, olddir, idmap = art
    wearers = {w: e for e in idmap for w in e["wearers"]}
    check(not [i for i in section if i not in wearers], "every enemy with clips wears a roster entry",
          ", ".join(i for i in section if i not in wearers))
    lacking, wrong, stale, alias = [], [], [], []
    for e in idmap:
        r = e["entry"]
        want = sorted(r["clips"])
        for w in e["wearers"]:
            if sorted(section.get(w) or []) != want:
                lacking.append("%s (%s: has %s, delivered %s)" % (w, e["title"], section.get(w), want))
        if r["animated"]:
            continue                          # Josh's sheets: checked against them below
        sidx = F.set_index(delivery, r)
        for w in e["wearers"]:
            p = os.path.join(CLIPDIR, w, "index.json")
            if not os.path.exists(p):
                continue
            idx = json.load(open(p))
            if idx.get("origin") != F.ORIGIN:
                wrong.append("%s is not built from the delivery" % w)
                continue
            if idx.get("from") != F.CLIP_SOURCE:
                wrong.append("%s wears its %s set, not its %s one" % (w, idx.get("from") or "rigged", F.CLIP_SOURCE))
                continue
            for name, c in sorted((idx.get("clips") or {}).items()):
                d = sidx["clips"].get(name)
                if not d:
                    wrong.append("%s/%s was not delivered" % (w, name))
                    continue
                diff = [k for k in F.CLIP_KEYS if c.get(k) != d.get(k)]
                if diff:
                    wrong.append("%s/%s: %s differ from the delivery" % (w, name, ", ".join(diff)))
                if c.get("source") != d["file"]:
                    wrong.append("%s/%s: built from %s, delivered %s" % (w, name, c.get("source"), d["file"]))
                elif w == e["home"]:
                    if P.file_sha1(os.path.join(F.set_dir(delivery, r), d["file"])) != c.get("sha1"):
                        stale.append("%s/%s" % (w, name))
                else:
                    home = json.load(open(os.path.join(CLIPDIR, e["home"], "index.json")))["clips"].get(name, {})
                    if clip_path(w, c) != clip_path(e["home"], home) or c.get("sha1") != home.get("sha1"):
                        alias.append("%s/%s" % (w, name))
    check(not lacking, "every roster entry's wearers have its clips", "; ".join(lacking[:12]))
    check(not wrong, "every new atlas is the delivered clip: cell, frames, anchor, unit, loop, hold, fps",
          "; ".join(wrong[:12]))
    check(not stale, "every new atlas was built from the sheet delivered today (sha1)",
          "run `python tools/prep_final_enemies.py`: " + ", ".join(stale[:20]))
    check(not alias, "a group's other wearers draw its home's atlases", ", ".join(alias))

    # Josh's sheets (2026-09-13 on): the 28 roster entries built from them before the delivery.
    P.SRC_ENEMY_SHEETS = os.path.join(olddir, "animations")
    if not os.path.isdir(P.SRC_ENEMY_SHEETS):
        print("  (no %s: Josh's-sheet checks skipped)" % P.SRC_ENEMY_SHEETS, flush=True)
        return
    kept = {e["home"] for e in idmap if e["entry"]["animated"]}
    by_id, clash = P.enemy_sheets()
    check(not clash, "no two sheet names resolve to one enemy",
          "; ".join("%s <- %s" % (k, ", ".join(v)) for k, v in sorted(clash.items())))
    retired = sorted(k for k in by_id if k not in kept)
    if retired:
        print("  sheets on no roster entry, left unbuilt: %s" % ", ".join(retired), flush=True)
    unbuilt = sorted("%s/%s" % (eid, n) for eid, cl in by_id.items() if eid in kept for n in cl
                     if n not in (section.get(eid) or []))
    check(not unbuilt, "every delivered sheet of a roster enemy is built",
          "run `python tools/prep_sprites.py --enemy-clips --only <id>`: " + ", ".join(unbuilt))
    stale, orphans = [], []
    for eid in sorted(kept):
        idx_path = os.path.join(CLIPDIR, eid, "index.json")
        if not os.path.exists(idx_path):
            continue
        for name, c in sorted(json.load(open(idx_path))["clips"].items()):
            src = (by_id.get(eid) or {}).get(name)
            if not src or os.path.basename(src) != c.get("source"):
                orphans.append("%s/%s (%s)" % (eid, name, c.get("source")))
            elif P.file_sha1(src) != c.get("sha1"):
                stale.append("%s/%s" % (eid, name))
    check(not orphans, "every built clip has its delivered sheet", "built from files not delivered: " + ", ".join(orphans))
    check(not stale, "every built clip was built from the sheet delivered today",
          "rebuild with `python tools/prep_sprites.py --enemy-clips --only <id>`: " + ", ".join(stale))


REGISTRY = """
async (ids) => {
  const { ENEMIES } = await import('/game/src/data/enemies/index.js');
  return ids.filter(id => !ENEMIES[id]);
}
"""

# Build views for a batch of animated enemies, off the board, and tick them by hand.
CONSTRUCT = """
async (ids) => {
  const [{ EnemyView }, { ENEMIES }] = await Promise.all([
    import('/game/src/ui/enemy.js'), import('/game/src/data/enemies/index.js')]);
  const s = window.MM.ctx.scenes.current;
  const snap = s.engine.state.enemies[0];
  const out = {};
  for (const id of ids) {
    const r = {};
    for (const reduceMotion of [false, true]) {
      const v = new EnemyView({ ...snap, id: 'probe-' + id }, { def: ENEMIES[id], clock: s.ctx.clock, reduceMotion });
      const loaded = await v.art;
      const i0 = v.sprite?.frame()?.index;
      for (let k = 0; k < 30; k++) v.update(1 / 30, k / 30);
      const one = {
        loaded, clipUp: !!v._clipUp, art: v.el.dataset.art || null,
        href: v.$stillImg.getAttribute('href') || '', clip: v.sprite?.name,
        i0, i1: v.sprite?.frame()?.index,
        rigHidden: v.$rigArt.every(g => g.style.display === 'none'),
      };
      v.destroy();
      r[reduceMotion ? 'still' : 'moving'] = one;
    }
    out[id] = r;
  }
  return out;
}
"""

BEATS = """
async (id) => {
  const s = window.MM.ctx.scenes.current;
  const v = [...s.views.values()].find(x => x.def && x.def.id === id);
  if (!v) return { missing: true };
  await v.art;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  // wait on the CLIP's progress, not the wall clock: a loaded headless page
  // renders slowly and the game clock caps its step, so a clip that takes two
  // seconds in play can take twenty here. (2026-11-19: this waited 8 s of WALL
  // time and failed five hand-backs on a slow machine that Josh then watched
  // happen in the game.) `ms` is how long the sprite may show NO progress - the
  // same clip on the same frame - before the wait gives up; a clip stuck on its
  // last frame still fails, in `ms`. `cap` bounds the whole wait.
  const until = async (fn, ms = 8000, cap = 90000) => {
    const t0 = performance.now();
    const at = () => v.sprite ? v.sprite.name + ':' + v.sprite.frame().index : '';
    let seen = at(), moved = t0;
    while (!fn()) {
      const now = performance.now();
      const cur = at();
      if (cur !== seen) { seen = cur; moved = now; }
      if (now - moved >= ms || now - t0 >= cap) break;
      await sleep(30);
    }
    return fn();
  };
  const out = { clipUp: !!v._clipUp, has: Object.keys(v.sprite?.clips || {}) };
  const st = v.$stage.getBoundingClientRect();
  const pr = v.paintRect();
  out.stage = [st.width, st.height, st.bottom];
  out.paint = [pr.width, pr.height, pr.feet];
  const idleAt = v.sprite.frame().index;
  await until(() => v.sprite.frame().index !== idleAt, 3000);
  out.idleMoves = v.sprite.frame().index !== idleAt;

  // a blocked hit is a clank: nothing plays over the idle
  await until(() => v.sprite.name === 'idle');
  v.clank(6); await sleep(50);
  out.clank = v.sprite.name;

  v.windup('attack'); await sleep(20);
  out.attack = v.sprite.name;
  await v.strike(); await v.settle();
  out.backToIdle = await until(() => v.sprite.name === 'idle');

  v.flinch(12); await sleep(20);
  out.hurt = v.sprite.name;
  await until(() => v.sprite.name === 'idle');

  v.windup('buff'); await sleep(20);
  out.buff = v.sprite.name;
  await v.settle();
  await until(() => v.sprite.name === 'idle');

  const died = v.die();
  await until(() => v.sprite.name === 'defeat', 3000);
  out.defeat = v.sprite.name;
  out.held = await until(() => v.sprite.done, 8000);
  const heldAt = v.sprite.frame().index;
  await died;
  out.stillHeld = v.sprite.name === 'defeat' && v.sprite.frame().index === heldAt;
  out.lightsout = v.el.classList.contains('is-lightsout');
  out.opacity = Number(v.$stage.style.opacity || 1);
  return out;
}
"""


async def main():
    from playwright.async_api import async_playwright

    passes, fails, errors = [], [], []
    quiet_pass = [0]

    def check(ok, what, detail="", quiet=False):
        if ok and quiet:
            quiet_pass[0] += 1
            passes.append(what)
            return
        (passes if ok else fails).append(what + (" - " + detail if detail else ""))

    manifest = json.load(open(os.path.join(SPRITES, "index.json")))
    section = manifest.get("enemyClips") or {}
    print("static: built clips, manifest and sheets", flush=True)
    static_checks(manifest, check)

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(viewport={"width": 1600, "height": 900})

        def watch(page):
            page.on("pageerror", lambda e: errors.append("PAGEERROR " + str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("requestfailed", lambda r: errors.append("Failed to load " + r.url))
            page.on("response", lambda r: errors.append("Failed to load %s (%d)" % (r.url, r.status))
                    if r.status >= 400 else None)

        async def fight(page, encounter):
            await page.goto(f"{BASE}#scene=combat&seed=7&encounter={encounter}&companion=bones&kid=maya",
                            wait_until="load", timeout=60000)
            try:
                await page.wait_for_function(
                    """() => { const s = window.MM && window.MM.ctx.scenes.current;
                               return s && s.views && s.views.size && !window.MM.ctx.scenes.busy
                                 && [...s.views.values()].every(v => (!v.sprite || v._stillUp)
                                   && v.a.entrance === 0 && v.a.spawn === 0
                                   && !v.el.classList.contains('is-entering')); }""",
                    timeout=60000)
                return True
            except Exception:
                return False

        # ── construction, every animated enemy, a batch per page ─────────────────
        ids = sorted(section)
        page = await ctx.new_page()
        watch(page)
        check(await fight(page, "foyer-14"), "the first board comes up", "foyer-14 never settled")
        unknown = await page.evaluate(REGISTRY, ids)
        check(not unknown, "every enemy with clips is a real EnemyDef", ", ".join(unknown))
        await page.close()

        for k in range(0, len(ids), 5):
            batch = [i for i in ids[k:k + 5] if i not in unknown]
            pg = await ctx.new_page()
            watch(pg)
            if not await fight(pg, "foyer-14"):
                check(False, "construct: a board for batch %s" % ", ".join(batch))
                await pg.close()
                continue
            res = await pg.evaluate(CONSTRUCT, batch)
            for eid in batch:
                m, s = res[eid]["moving"], res[eid]["still"]
                check(m["loaded"] is True and m["clipUp"] and m["art"] == "still" and m["rigHidden"],
                      "construct: %s stands in its clips" % eid, json.dumps(m))
                # its own idle, or its group's home's: `enemy-clips/<id>/../<home>/idle.webp`
                href = posixpath.normpath(urlsplit(m["href"]).path)
                home = os.path.basename(os.path.dirname(clip_path(eid, {"file": idle_file(eid)})))
                check(href.endswith("/enemy-clips/%s/%s" % (home, os.path.basename(idle_file(eid)))),
                      "construct: %s draws its own idle" % eid, m["href"], quiet=True)
                check(m["clip"] == "idle" and m["i1"] != m["i0"], "construct: %s's idle moves" % eid,
                      "clip %s, frame %s -> %s" % (m["clip"], m["i0"], m["i1"]), quiet=True)
                check(s["clipUp"] and s["i1"] == s["i0"] == 0,
                      "construct: %s holds its first frame under reduced motion" % eid,
                      "frame %s -> %s" % (s["i0"], s["i1"]), quiet=True)
            await pg.close()
            print("  constructed " + ", ".join(batch), flush=True)

        # ── the beats, on creatures standing in real fights ───────────────────────
        # Josh's sheets (door greeter, dust bunny, the Butler's cast), and the final roster's:
        # a new elite, a group wearer drawing its home's atlases, and The Heart's cast.
        plan = [("foyer-14", "door-greeter", False), ("foyer-14", "dust-bunny", False), ("foyer-boss", "butler", True),
                ("sq-scare-terror", "bedside-vigil", False), ("sp-scare-choir", "listening-tube-lost", False),
                ("ht-boss", "the-heart", True)]
        for encounter, eid, casts in plan:
            if eid not in section:
                check(False, "beats: %s has clips to act with" % eid)
                continue
            pg = await ctx.new_page()
            watch(pg)
            up = await fight(pg, encounter)
            check(up, "beats: %s comes up" % encounter)
            if not up:
                await pg.close()
                continue
            b = await pg.evaluate(BEATS, eid)
            await pg.close()
            if b.get("missing"):
                check(False, "beats: %s stands on %s" % (eid, encounter))
                continue
            sw, sh, sb = b["stage"]
            pw, ph, feet = b["paint"]
            check(b["clipUp"], "beats: %s is animated on the board" % eid)
            check(max(pw / max(1, sw), ph / max(1, sh)) >= 0.80, "beats: %s's moving painting fills its stage" % eid,
                  "%dx%d in %dx%d" % (pw, ph, sw, sh))
            check(-2 <= sb - feet <= 0.07 * sh + 3, "beats: %s stands on its floor" % eid,
                  "feet %.1fpx above the stage floor" % (sb - feet))
            check(b["idleMoves"], "beats: %s idles" % eid)
            check(b["clank"] == "idle", "CONTROL beats: a blocked hit plays nothing on %s" % eid, b["clank"])
            check(b["attack"] == "attack", "beats: %s's wind-up plays its attack" % eid, str(b["attack"]))
            check(b["backToIdle"], "beats: %s's attack hands back to idle" % eid)
            check(b["hurt"] == "hurt", "beats: a hit that gets through plays %s's hurt" % eid, str(b["hurt"]))
            if casts:
                check(b["buff"] == "cast", "beats: a buff plays %s's cast" % eid, str(b["buff"]))
            else:
                check(b["buff"] == "idle", "CONTROL beats: %s has no cast, so a buff plays nothing" % eid, str(b["buff"]))
            check(b["defeat"] == "defeat" and b["held"], "beats: %s's death plays its defeat to the end" % eid,
                  "clip %s, done %s" % (b["defeat"], b["held"]))
            check(b["stillHeld"], "beats: and %s stays down, on the same frame, through the dissolve" % eid)
            check(b["lightsout"] and b["opacity"] <= 0.05, "beats: then %s's lights go out and it dissolves" % eid,
                  "lightsout %s, opacity %.2f" % (b["lightsout"], b["opacity"]))
            print("  acted %s on %s" % (eid, encounter), flush=True)

        await browser.close()

    print("\n  %d animated enemies, %d quiet checks passed" % (len(section), quiet_pass[0]), flush=True)
    for line in passes:
        if not line.startswith(("built: ", "construct: ")):
            print("  PASS  " + line, flush=True)
    for line in fails:
        print("  FAIL  " + line, flush=True)
    for line in errors[:8]:
        print("  CONSOLE  " + line, flush=True)
    print(f"\nRESULT: {len(passes)} passed, {len(fails)} failed, {len(errors)} console errors", flush=True)
    return 1 if (fails or errors) else 0


if __name__ == "__main__":
    os.chdir(ROOT)                   # the build's source paths are relative to the repo
    sys.exit(asyncio.run(main()))

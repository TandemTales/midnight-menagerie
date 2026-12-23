"""Give every enemy on the final roster its art: the 2026-12-12 delivery, built into the game.

    python tools/prep_final_enemies.py                 # build everything, prune the stale
    python tools/prep_final_enemies.py --map           # print the id map and stop
    python tools/prep_final_enemies.py --report        # resolve and measure, write nothing
    python tools/prep_final_enemies.py --only the-heart,alarm-clock   # just these, prune nothing
    python tools/prep_final_enemies.py --delivery D:/path/to/art/final-enemies

Source (authored, read in place, never copied or edited):
    art/final-enemies/roster.json                       188 entries, one per roster sprite
    art/final-enemies/film-*/<file>/index.json          160 FILMED sets: per-clip fw/fh/anchor/unit/loop/hold
    art/final-enemies/film-*/<file>/<clip>.webp         their sheets, already cut, lossless
    art/final-enemies/animations/<file>/                the same 160 as RIGGED sets (not used; see CLIP_SOURCE)
    art/final-enemies/stills/<file>.png                 117 new paintings
    animations/sprites/enemies/<file>.png               the earlier paintings the other 71 keep

The delivery is untracked and lives only in the main checkout. Run from a worktree, this finds
it through `git rev-parse --git-common-dir` (the main checkout's .git), so nothing is copied.

Output:
    game/assets/sprites/enemy-clips/<id>/<clip>.webp + index.json
    game/assets/sprites/enemies/<id>.webp
    game/assets/sprites/index.json      the `enemies` and `enemyClips` sections ONLY

WHY A TOOL OF ITS OWN, NOT A MODE OF prep_sprites.py
----------------------------------------------------
prep_sprites.py's enemy path exists to REPAIR generated sheets: find the grid, fit and invert the
grey matte, cut the 81 frames to 48 by medoid, rescale fps, cut the defeat before the creature
stands back up. The 160 sets delivered here need none of it -- they are transparent RGBA, 48
frames at 30 fps (defeat 36, and it holds), with each clip's cell, anchor and unit measured by
the renderer that drew them. Running them through `build_clip` would re-matte clean alpha and
re-pick frames that were never redundant. So this tool only encodes each sheet with
prep_sprites' own `save_image` (WebP, WEBP_QUALITY, alpha_quality=100) and copies the delivery's
clip data into the index the runtime already reads (ui/sprite.js). It also owns the one thing
prep_sprites never had to know: which EnemyDef each roster entry IS, after the final-roster
rename. prep_sprites' `--enemies` / `--enemy-clips` set rebuilds would delete this art (they
prune whatever their own folder did not build), so they now refuse to run as a set.

FILMED, NOT RIGGED (Josh, 2026-12-23: "Use the filmed ones")
------------------------------------------------------------
Every one of the 160 was delivered twice: a rigged set, which bends the painting, and a filmed
one, cut from footage, in which the creature acts. Same clips, frame counts and figure size. The
game wore the rigged sets from 2026-12-13 until the filmed ones replaced them. CLIP_SOURCE is
the whole switch: set it to "rigged" and run this tool to go back. The gate
(tests/enemy-clips/check.py) holds the built atlases to whichever it names.

THE ID MAP (`id_map()`)
-----------------------
Each roster entry resolves to an EnemyDef by NAME, normalised (case, punctuation, a leading
"The", a "(variant)" or "-- variant" suffix), against the renamed registry loaded with node.
Prim and Proper are two entries and two defs. Every entry must land on exactly one def or the
build stops. Four entries have no def of their own name, because the final roster made them
groups (C:/UILOOP/s22/ROSTER-DECISIONS.md and the per-wing maps); MULTI says who wears them:

  The Cemetery Gate   `cemetery-gate` (the delivery spells it `cemetary-gate`). The Gate has no
                      actor: the fight is its four pieces, bars, padlock, chains and named arch.
                      The painting is the whole gate -- the arch with the bars, chains and padlock
                      hung in it -- so ONE piece wears it: `cemetery-gate-arch`, the frame the
                      other three hang from and the longest of the four countdowns. Four gates in
                      a row would read as four of the same enemy, and a padlock drawn as a gate
                      contradicts its own nameplate. The other three keep their drawn rig.
  Listening Tube      four mouths, `listening-tube-*`. The painting is ONE speaking tube, and each
                      mouth is one: all four wear it (the w13-17 map: "one tube per member").
  The Memory Gallery  ONE enemy, `memory-gallery`, since 2026-12-13 (Josh): the painting is the
                      whole wall of frames, so the four portraits that each wore it became one.
  The Drapery Waltz   ONE enemy, `drapery-waltz`, since 2026-12-13 (Josh): the painting is both
                      curtains dancing, so the Leading and Following Drapes became one.

A group's atlases are built ONCE, in its first wearer's folder; every other wearer gets an
index.json whose clip `file` is `../<first>/<clip>.webp`, and a manifest still entry naming the
same file. ui/sprite.js resolves both unchanged (`enemy-clips/<id>/` + file, `enemies/` + file).

THE 28 SETS ALREADY BUILT from Josh's sheets (roster `animated: true`) keep their atlases and
index exactly as built; one whose id changed would be moved (none did). Their stills, like every
entry's, are rebuilt from the roster's `art` with `build_enemy_still`.

PARTS AND SUMMONS are on no roster. A painting delivered for one into the earlier folder (by its
id in camelCase, docs/art/enemy-stills-checklist.md) is built here too, since prep_sprites no
longer builds enemy stills; a borrowed still's own source (hash in the record) is left as built.

STALE ART: any enemy-clips folder or enemy still keyed by an id that is no EnemyDef goes. A
borrowed still (tools/prep_borrowed_stills.py, docs/art/borrowed-stills.json) is kept unless its
id now wears a roster painting, in which case the painting replaces it and the record drops it.
"""
import argparse
import concurrent.futures as cf
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import prep_sprites as P  # noqa: E402  (save_image, build_enemy_still, file_sha1: the pipeline's own)

OUT = os.path.join(ROOT, P.OUT)
CLIPS_OUT = os.path.join(OUT, P.ENEMY_CLIPS_DIR)
STILLS_OUT = os.path.join(OUT, "enemies")
MANIFEST = os.path.join(OUT, "index.json")
RECORD = os.path.join(ROOT, "docs", "art", "borrowed-stills.json")
ORIGIN = "final-enemies"

# Which of the two deliveries the game wears: "film" or "rigged". See the docstring.
CLIP_SOURCE = "film"
CLIP_DIRS = {"film": ("film-pilot", "film-series", "film-series-02"), "rigged": ("animations",)}

REQUIRED = ("idle", "attack", "hurt", "defeat")
# The keys the runtime reads from a clip (ui/sprite.js), copied from the delivery as they are.
CLIP_KEYS = ("frames", "cols", "rows", "fw", "fh", "anchor", "unit", "loop", "hold", "fps")

# roster clipID -> (the entry's id, [the EnemyDefs that wear its art]). See the docstring.
MULTI = {
    "cemetary-gate": ("cemetery-gate", ["cemetery-gate-arch"]),
    "listening-tube": ("listening-tube", ["listening-tube-threatening", "listening-tube-nervous",
                                          "listening-tube-hungry", "listening-tube-lost"]),
    # The Memory Gallery and the Drapery Waltz are each ONE enemy since
    # 2026-12-13 (Josh): their paintings are the whole group.
    "memory-gallery": ("memory-gallery", ["memory-gallery"]),
    "drapery-waltz": ("drapery-waltz", ["drapery-waltz"]),
}

DUMP = """
import('./game/src/data/enemies/index.js').then((m) => {
  console.log(JSON.stringify(Object.values(m.ENEMIES).map(d => ({
    id: d.id, name: d.name, region: d.region, tier: d.tier, summonOnly: !!d.summonOnly }))));
});
"""


# ── where things are ─────────────────────────────────────────────────────────

def borrowed_from_group(eid, enemies):
    """True for a body that USED to wear a group's art: its still is another
    id's file, or its clip folder is gone or only points into a group home.
    Such a body stops wearing the group when MULTI drops it (Josh 2026-12-13:
    one body of the Drapery Waltz wears the painting,
    so the others go back to their drawn rig)."""
    still = (enemies.get(eid) or {}).get("file")
    if still and os.path.splitext(still)[0] != eid:
        return True
    if eid not in enemies or not still:
        return False             # a part's own or borrowed still has no clips: not a group's
    idx = os.path.join(CLIPS_OUT, eid, "index.json")
    if not os.path.isfile(idx):
        return True
    files = [c.get("file", "") for c in json.load(open(idx))["clips"].values()]
    return bool(files) and all(f.startswith("../") for f in files)


def main_checkout():
    """The main checkout's root: this one, or the one a worktree's .git points back to."""
    try:
        common = subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"],
                                cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip()
        return os.path.dirname(os.path.normpath(common))
    except Exception:
        return ROOT


def delivery_dir(arg=None):
    """art/final-enemies: as given, here, or in the main checkout. None if absent."""
    for d in ([arg] if arg else []) + [os.path.join(ROOT, "art", "final-enemies"),
                                       os.path.join(main_checkout(), "art", "final-enemies")]:
        if d and os.path.isfile(os.path.join(d, "roster.json")):
            return os.path.abspath(d)
    return None


def old_art_dir(delivery):
    """animations/sprites/enemies beside the delivery (the roster's `art` paths point there)."""
    return os.path.normpath(os.path.join(delivery, "..", "..", P.SRC_ENEMY_STILLS))


def node():
    for c in (shutil.which("node"), r"C:\Program Files\nodejs\node.exe"):
        if c and os.path.exists(c):
            return c
    sys.exit("node not found (the registry is the game's own JS)")


def registry():
    raw = subprocess.run([node(), "-e", DUMP], cwd=ROOT, capture_output=True, text=True,
                         encoding="utf-8", check=True).stdout
    return json.loads(raw)


def load_roster(delivery):
    return json.load(open(os.path.join(delivery, "roster.json"), encoding="utf-8"))


# ── the id map ───────────────────────────────────────────────────────────────

def norm(s):
    """'The Librarian’s Desk' -> 'librarians desk'; 'Door Greeter — Carved Door Variant' -> 'door greeter'."""
    s = unicodedata.normalize("NFKD", s).replace("\u2019", "'").replace("\u2018", "'")
    s = s.replace("\u2014", "-").replace("\u2013", "-")
    s = re.split(r"\s+[-(]\s*", s)[0]
    s = s.lower().replace("'", "")
    s = re.sub(r"^the\s+", "", s)
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def id_map(roster, defs):
    """[{slot, title, clipID, key, wearers, home}] for every roster entry, or SystemExit naming
    every entry that did not resolve to exactly one def. `key` is the entry's id (the def it is,
    or the group's id); `home` is the folder its atlases and still are built under."""
    ids = {d["id"] for d in defs}
    by_name = {}
    for d in defs:
        by_name.setdefault(norm(d["name"]), []).append(d["id"])
    out, bad, worn = [], [], {}
    for r in roster:
        if r["clipID"] in MULTI:
            key, wearers = MULTI[r["clipID"]]
            how = "group"
        else:
            hits = by_name.get(norm(r["title"]), [])
            if len(hits) != 1:
                bad.append("%s %r -> %s" % (r["slot"], r["title"], hits or "no def"))
                continue
            key, wearers, how = hits[0], [hits[0]], "name"
        for w in wearers:
            if w not in ids:
                bad.append("%s %r: wearer %s is no EnemyDef" % (r["slot"], r["title"], w))
            if w in worn:
                bad.append("%s %r: %s already wears slot %s" % (r["slot"], r["title"], w, worn[w]))
            worn[w] = r["slot"]
        out.append({"slot": r["slot"], "title": r["title"], "clipID": r["clipID"], "key": key,
                    "wearers": list(wearers), "home": wearers[0], "how": how, "entry": r})
    if bad:
        raise SystemExit("the id map did not resolve:\n  " + "\n  ".join(bad))
    return out


def roster_art(delivery=None):
    """For the gates: (delivery folder, earlier-art folder, id map), or None on a machine
    without the delivery (it is untracked: only the main checkout has it)."""
    d = delivery_dir(delivery)
    if not d:
        return None
    return d, old_art_dir(d), id_map(load_roster(d), registry())


# ── encoding (in a process pool: ~10 s a sheet) ──────────────────────────────

def _encode(job):
    src, dst_noext, want = job
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    im = Image.open(src)
    if im.size != tuple(want):
        return {"src": src, "error": "sheet is %dx%d, its index says %dx%d" % (im.size + tuple(want))}
    im = im.convert("RGBA")
    os.makedirs(os.path.dirname(dst_noext), exist_ok=True)
    name = P.save_image(im, dst_noext)
    return {"src": src, "file": name, "sha1": P.file_sha1(src),
            "bytes": os.path.getsize(os.path.join(os.path.dirname(dst_noext), name))}


def gone_frame(path, c):
    """The first frame from which a sheet stays empty, or None if something is left lying there.
    A filmed ghost fades out before its defeat ends; the runtime takes its shadow away with it
    and ends the death there, rather than dissolve an empty stage (ui/enemy.js, `die`)."""
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    a = Image.open(path).convert("RGBA").getchannel("A").point(lambda v: 255 if v > 40 else 0)
    area = []
    for i in range(c["frames"]):
        x, y = (i % c["cols"]) * c["fw"], (i // c["cols"]) * c["fh"]
        area.append(a.crop((x, y, x + c["fw"], y + c["fh"])).histogram()[255])
    gone = c["frames"]
    while gone > 0 and area[gone - 1] < 0.05 * area[0]:
        gone -= 1
    return gone if gone < c["frames"] else None


def set_dir(delivery, entry):
    """The folder a replacement set is read from, in the delivery CLIP_SOURCE names."""
    hits = [d for d in (os.path.join(delivery, s, entry["file"]) for s in CLIP_DIRS[CLIP_SOURCE])
            if os.path.isfile(os.path.join(d, "index.json"))]
    if len(hits) != 1:
        raise SystemExit("%s: %d %s sets delivered, wanted one" % (entry["file"], len(hits), CLIP_SOURCE))
    return hits[0]


def set_index(delivery, entry):
    """The delivery's own index for a replacement set."""
    return json.load(open(os.path.join(set_dir(delivery, entry), "index.json"), encoding="utf-8"))


def still_source(delivery, entry):
    """The painting a roster entry stands as: stills/<file>.png or the earlier one it keeps."""
    art = entry["art"]
    if art.startswith("stills/"):
        return os.path.join(delivery, art)
    return os.path.normpath(os.path.join(delivery, art))


def dump_json(obj, path):
    # As prep_sprites writes its JSON (text mode: CRLF on Windows, the files' existing endings).
    with open(path, "w") as f:
        json.dump(obj, f, indent=1)


# ── the build ────────────────────────────────────────────────────────────────

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--delivery", help="art/final-enemies (default: here, else the main checkout)")
    ap.add_argument("--map", action="store_true", help="print the id map and stop")
    ap.add_argument("--report", action="store_true", help="resolve and check, write nothing")
    ap.add_argument("--only", default="", help="comma-separated EnemyDef ids or homes; prunes nothing")
    ap.add_argument("--jobs", type=int, default=max(1, min(6, (os.cpu_count() or 2) - 2)))
    ap.add_argument("--force", action="store_true", help="re-encode sheets whose sha1 already matches")
    a = ap.parse_args()

    delivery = delivery_dir(a.delivery)
    if not delivery:
        sys.exit("no art/final-enemies/roster.json here or in the main checkout; pass --delivery")
    olddir = old_art_dir(delivery)
    roster = load_roster(delivery)
    defs = registry()
    ids = {d["id"] for d in defs}
    m = id_map(roster, defs)
    print("delivery %s: %d roster entries -> %d wearers" % (delivery, len(m), sum(len(e["wearers"]) for e in m)))

    if a.map:
        for e in m:
            r = e["entry"]
            note = "" if e["key"] == e["clipID"] else "   (clipID %s)" % e["clipID"]
            print("  %5s %-34s %-26s %s%s%s" % (
                e["slot"], e["title"], e["key"],
                "worn by " + ", ".join(e["wearers"]) if e["wearers"] != [e["key"]] else "",
                note, "   [built set kept]" if r["animated"] else ""))
        return 0

    only = {s.strip() for s in a.only.split(",") if s.strip()}
    todo = [e for e in m if not only or only & ({e["home"], e["key"]} | set(e["wearers"]))]
    for s in sorted(only - {x for e in m for x in [e["home"], e["key"], *e["wearers"]]}):
        print("  --only %s: on no roster entry" % s)

    # ── plan the clips: what is encoded, what is kept, and check every sheet first ──
    jobs, problems, plans = [], [], {}
    for e in todo:
        r = e["entry"]
        home_dir = os.path.join(CLIPS_OUT, e["home"])
        if r["animated"]:
            # Built from Josh's sheets by prep_sprites: kept as built, moved if the id changed.
            # THIS checkout's folder of that name: `base` is relative to the delivery, which
            # may be the main checkout's, and its files are not ours to move.
            old = os.path.join(CLIPS_OUT, os.path.basename(os.path.normpath(r["base"])))
            if os.path.normcase(old) != os.path.normcase(home_dir):
                if os.path.isdir(old) and not a.report:
                    shutil.move(old, home_dir)
                    print("  moved %s -> %s" % (os.path.relpath(old, ROOT), e["home"]))
            if not os.path.isfile(os.path.join(home_dir, "index.json")):
                problems.append("%s: its built set is not at %s" % (e["title"], home_dir))
                continue
            plans[e["home"]] = {"kept": True, "clips": sorted(json.load(open(os.path.join(home_dir, "index.json")))["clips"])}
            continue
        idx = set_index(delivery, r)
        clips = idx.get("clips") or {}
        missing = [c for c in REQUIRED if c not in clips]
        if missing:
            problems.append("%s: no %s in the delivery" % (e["title"], ", ".join(missing)))
        prev = {}
        pi = os.path.join(home_dir, "index.json")
        if os.path.isfile(pi):
            prev = (json.load(open(pi)).get("clips") or {})
        plan = {"kept": False, "unit": idx.get("unit"), "clips": {}, "slot": r["slot"]}
        for name, c in sorted(clips.items()):
            src = os.path.join(set_dir(delivery, r), c["file"])
            if not os.path.isfile(src):
                problems.append("%s/%s: %s is not delivered" % (e["home"], name, c["file"]))
                continue
            if c["frames"] > c["cols"] * c["rows"] or c["frames"] < 2:
                problems.append("%s/%s: %d frames in %dx%d" % (e["home"], name, c["frames"], c["cols"], c["rows"]))
            ax, ay = c["anchor"]
            if not (0 <= ax <= c["fw"] and 0 <= ay <= c["fh"]):
                problems.append("%s/%s: anchor %s outside %dx%d" % (e["home"], name, c["anchor"], c["fw"], c["fh"]))
            if (name == "idle") != bool(c["loop"]) or (name == "defeat") != bool(c["hold"]):
                problems.append("%s/%s: loop %s hold %s" % (e["home"], name, c["loop"], c["hold"]))
            plan["clips"][name] = (c, src)
            out_noext = os.path.join(home_dir, name)
            done = prev.get(name)
            if (not a.force and done and done.get("sha1") == P.file_sha1(src)
                    and os.path.isfile(os.path.join(home_dir, done.get("file", "")))):
                continue
            jobs.append((src, out_noext, (c["cols"] * c["fw"], c["rows"] * c["fh"])))
        plans[e["home"]] = plan
    if problems:
        print("\nTHE DELIVERY DOES NOT CHECK:\n  " + "\n  ".join(problems))
        return 1
    print("%d sheets to encode, %d already built from the same bytes" % (
        len(jobs), sum(len(p["clips"]) for p in plans.values() if not p["kept"]) - len(jobs)))
    if a.report:
        return 0

    # ── encode ──
    results = {}
    if jobs:
        with cf.ProcessPoolExecutor(max_workers=a.jobs) as pool:
            for i, res in enumerate(pool.map(_encode, jobs, chunksize=1), 1):
                if res.get("error"):
                    print("  FAILED %s: %s" % (res["src"], res["error"]))
                    return 1
                results[res["src"]] = res
                if i % 20 == 0 or i == len(jobs):
                    print("  encoded %d/%d" % (i, len(jobs)), flush=True)

    # ── the indexes ──
    for e in todo:
        plan = plans[e["home"]]
        home_dir = os.path.join(CLIPS_OUT, e["home"])
        if not plan["kept"]:
            entry = {"clips": {}, "scale": 1.0, "unit": plan["unit"], "origin": ORIGIN, "from": CLIP_SOURCE,
                     "slot": plan["slot"]}
            for name, (c, src) in sorted(plan["clips"].items()):
                meta = {"file": name + "." + P.ATLAS_FORMAT}
                meta.update({k: c[k] for k in CLIP_KEYS})
                # one figure size across clips: unit over scale is the same source figure.
                # A filmed clip can be cut at its own resolution (seven sets are), and its
                # unit says so; the gate measures the drawn figure to hold that true.
                meta.update(scale=round(c["unit"] / plan["unit"], 6), source=os.path.basename(src), sha1=P.file_sha1(src))
                if name == "defeat":
                    gone = gone_frame(src, c)
                    if gone:
                        meta["gone"] = gone
                entry["clips"][name] = meta
            keep = {c["file"] for c in entry["clips"].values()} | {"index.json"}
            for stale in sorted(os.listdir(home_dir)):
                if stale not in keep:
                    os.remove(os.path.join(home_dir, stale))
                    print("  %s: removed stale %s" % (e["home"], stale))
            dump_json(entry, os.path.join(home_dir, "index.json"))
        # every other wearer points at the home's atlases
        home_idx = json.load(open(os.path.join(home_dir, "index.json")))
        for w in e["wearers"][1:]:
            wd = os.path.join(CLIPS_OUT, w)
            os.makedirs(wd, exist_ok=True)
            alias = dict(home_idx, clips={n: dict(c, file="../%s/%s" % (e["home"], c["file"]))
                                          for n, c in home_idx["clips"].items()}, artOf=e["home"])
            for stale in sorted(os.listdir(wd)):
                if stale != "index.json":
                    os.remove(os.path.join(wd, stale))
            dump_json(alias, os.path.join(wd, "index.json"))

    # ── the stills ──
    stills = {}
    for e in todo:
        src = still_source(delivery, e["entry"])
        if not os.path.isfile(src):
            print("  NO STILL for %s: %s" % (e["title"], src))
            return 1
        meta = P.build_enemy_still(src, os.path.join(STILLS_OUT, e["home"]))
        if not meta:
            print("  EMPTY STILL for %s: %s" % (e["title"], src))
            return 1
        for w in e["wearers"]:
            stills[w] = dict(meta)
    print("built %d stills for %d wearers" % (len({s['file'] for s in stills.values()}), len(stills)))

    # ── parts and summons: their own painting, where one has been delivered ──
    # They are on no roster, and prep_sprites' `--enemies` (which used to build them) no
    # longer runs. A file in the earlier folder that resolves to such an EnemyDef is built,
    # unless it is a borrowed still's own source (its hash is in the record): a real painting
    # replaces a borrowed one, a borrowed one is left as built.
    record = json.load(open(RECORD)) if os.path.exists(RECORD) else {}
    wearing = {w for e in m for w in e["wearers"]}
    extra = 0
    for fn in sorted(f for f in (os.listdir(olddir) if os.path.isdir(olddir) else []) if f.endswith(".png")):
        eid = P.enemy_id_of_still(fn)
        if eid not in ids or eid in wearing or (only and eid not in only):
            continue
        src = os.path.join(olddir, fn)
        if record.get(eid) == hashlib.sha256(open(src, "rb").read()).hexdigest():
            continue
        meta = P.build_enemy_still(src, os.path.join(STILLS_OUT, eid))
        if meta:
            stills[eid] = meta
            extra += 1
            print("  %s: a part or summon's own painting, %s" % (eid, fn))
    if extra:
        print("built %d part and summon stills" % extra)

    # ── the manifest: enemies and enemyClips only ──
    manifest = json.load(open(MANIFEST))
    enemies = dict(manifest.get("enemies") or {})
    clips = dict(manifest.get("enemyClips") or {})
    for w, meta in stills.items():
        if w in record:
            print("  %s: its own painting replaces the borrowed still" % w)
            record.pop(w)
        enemies[w] = meta
    for e in todo:
        names = sorted(json.load(open(os.path.join(CLIPS_OUT, e["home"], "index.json")))["clips"])
        for w in e["wearers"]:
            clips[w] = names

    removed = []
    if not only:
        wearers = {w for e in m for w in e["wearers"]}
        for k in sorted(set(clips)):
            if k not in wearers:
                if k in ids and not borrowed_from_group(k, enemies):
                    print("  note: %s has clips but wears no roster entry; kept" % k)
                    continue
                clips.pop(k)
                removed.append("clips " + k)
        for k in sorted(set(enemies)):
            if k not in ids or (k not in wearers and os.path.splitext(enemies[k].get("file", ""))[0] != k):
                enemies.pop(k)
                removed.append("still " + k)
        for k in sorted(set(record)):
            if k not in ids:
                record.pop(k)
        for d in sorted(os.listdir(CLIPS_OUT)):
            if d not in clips:
                shutil.rmtree(os.path.join(CLIPS_OUT, d))
                removed.append("clips " + d)
        named = {meta["file"] for meta in enemies.values()}
        for f in sorted(os.listdir(STILLS_OUT)):
            if f not in named:
                os.remove(os.path.join(STILLS_OUT, f))
                removed.append("file enemies/" + f)
    manifest["enemies"] = dict(sorted(enemies.items()))
    manifest["enemyClips"] = dict(sorted(clips.items()))
    dump_json(manifest, MANIFEST)
    with open(RECORD, "w", encoding="utf-8", newline="\n") as f:
        json.dump(dict(sorted(record.items())), f, indent=1)
        f.write("\n")
    for line in removed:
        print("  removed stale", line)

    total = 0
    for e in m:
        d = os.path.join(CLIPS_OUT, e["home"])
        if not os.path.isdir(d) or e["entry"]["animated"]:
            continue
        total += sum(os.path.getsize(os.path.join(d, f)) for f in os.listdir(d) if f.endswith(".webp"))
    print("wrote %s: %d stills, %d enemies with clips; the 160 new sets are %.1f MB of WebP"
          % (os.path.relpath(MANIFEST, ROOT), len(enemies), len(clips), total / 1e6))
    return 0


if __name__ == "__main__":
    sys.exit(main())

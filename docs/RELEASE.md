# Release checklist (Steam, Windows)

## Done

### One command builds the depot

```bash
python tools/package_release.py            # -> D:/UILOOP/release/MidnightMenagerie-win64/
python tools/package_release.py --smoke    # ...then boot it hidden, in the GPU slot, and check it
python tools/package_release.py --dry-run  # what would ship, nothing copied
```

`--out DIR` changes the parent folder (it must be outside the repo). The
script only ever deletes a folder it made itself (one with
`resources/app/release.json`). Electron and steamworks.js are read from
`shell/node_modules`; from a worktree, the main checkout's.

```
MidnightMenagerie-win64/
  MidnightMenagerie.exe            electron.exe, renamed
  *.dll *.pak *.dat *.bin locales/ Electron's dist/, unchanged (default_app.asar dropped)
  LICENSE.electron.txt  LICENSES.chromium.html  THIRD-PARTY-NOTICES.md
  resources/app/
    main.js preload.js steam.js    the shell
    package.json                   trimmed; productName "Midnight Menagerie"
    release.json                   steamAppId (baked from shell/steam_appid.txt), commit, dirty flag
    THIRD-PARTY-NOTICES.md
    node_modules/steamworks.js/    index.js, package.json, LICENSE, dist/win64/{.node, steam_api64.dll}
    game/                          every TRACKED file in game/, minus four dev files
```

`shell/main.js` serves `resources/app` when `resources/app/game/index.html`
exists, else the repo as before; port 8790 either way.

### What is left out of game/, and why each is unused

The game comes from git's view of the working tree: everything tracked, plus
anything untracked that `.gitignore` does not hide, minus `NEVER_SHIP_DIRS` (the
60 MB `game/assets/Portrait Paintings/` source PNGs in the main checkout). The
build fails if any shipped source imports a file that is not in the package, so
uncommitted new modules can no longer be silently left out. Four files are dropped:

| File | Proof it is unused |
|---|---|
| `game/src/audio/analyze.py`, `game/src/audio/generate_narration.py`, `game/src/ui/make_thumbs.py` | Python; a browser cannot run them. They write assets at dev time. |
| `game/src/audio/analysis.json` | `analyze.py`'s output. No `.js`/`.css`/`.html`/`.json` in game/ contains `analysis.json` or imports it; the packager re-checks this on every build. |

Every other file's name appears in the game's source or manifests (a scan of
all 2686), or under a directory the source builds paths into (`portraits/`,
`blueprint/`, `kids/`, `hero/`, `ui/kit/`, `ui/objects/`). Kept although
nothing imports it: `game/vendor/jsm/shaders/FXAAShader.js` (10 KB, part of
the vendored three.js addons the licence gate counts).

The packager fails the build if any notice is missing (`game/vendor/LICENSE`,
`game/assets/fonts/OFL.txt`, `THIRD-PARTY-NOTICES.md`, Electron's and
steamworks.js's licences), or if anything from `art/ UI/ rooms/ animations/
audio/ tests/ tools/ docs/ shots/`, a `.docx`, any other `.md`, or a
`steam_appid.txt` is in the package.

### The demo

`python tools/package_release.py --demo --smoke` builds `MidnightMenagerieDemo-win64/`:
the same game with `"demo": true` in `release.json`. An expedition is three wings, the
Foyer and then two the party chooses from the wings with enemy art (`DEMO_WINGS` in
`game/src/state/run.js`), and it ends on a screen that says it was the demo. A Steam demo
is its own app, so its id comes from `shell/steam_appid_demo.txt`. `tests/demo/run.py`
walks the offers on 200 seeds and checks the full game is unchanged without the flag.

No blob stands in the demo's wings. 20 parts and summons there wear a relative's painting
for now (`tools/prep_borrowed_stills.py`): the Hydra's heads are cut out of the Hydra, a Crust
Beast is the Dough Blob baked brown. The Wardrobe's two doors are drawn as doors. All of them
stay on `docs/art/enemy-stills-checklist.md` as wanted, and a painting under the same filename
replaces the borrowed one (then `python tools/prep_sprites.py --enemies`).

### The exe

`brand_exe` sets the icon (`shell/icon.ico`, the wordmark's M) and the product name and
version strings with rcedit, a dev dependency in `shell/`. A demo's exe says "Midnight
Menagerie Demo".

### The App ID

`steam_appid.txt` does not ship: Steam supplies the id when it launches the
depot. The packager reads `shell/steam_appid.txt` and bakes it into
`release.json`; `steamworks.js`'s `init(id)` takes it from there. Empty
packages and runs (no Steam, the game plays). `480` is refused.

### Size (2026-10-23, built from 312505bf)

| | |
|---|---|
| Package | **783.5 MiB** (821.5 MB), 2766 files |
| Electron runtime | 367.0 MiB: `MidnightMenagerie.exe` 234 MiB, `locales/` 48 MiB, `dxcompiler.dll` 24.5 MiB, `LICENSES.chromium.html` 19.6 MiB |
| `resources/app/game` | 414.5 MiB: sprites 264 MiB, audio 58, cards 38, portraits 20, ui 14, src 10 |
| steamworks.js | 2.0 MiB |

The repo's `game/` is 474 MiB; the difference is the untracked Portrait
Paintings (60 MiB) and the four dev files. `locales/` could drop to `en-US`
only (-47 MiB), but that can change `navigator.language` and `Intl` defaults,
so it is not done.

### Smoke

`MidnightMenagerie.exe --smoke` printed `SMOKE {"ok":true,"scene":"title",
... "steam":false,"errors":[]}` and the screenshot shows the title drawn. The
smoke window is hidden and runs at ~2 frames a second, so a shot 4 s after the
title is mid-entrance (dark sky, lamp halos only); `--smoke` in the packager
waits 12 s longer.

### Upload with SteamPipe

Samples in `shell/steampipe/`: `app_build_APPID.vdf` and
`depot_build_DEPOTID.vdf`. Rename them and replace the placeholders, then:

```
steamcmd +login <account> +run_app_build "<repo>\shell\steampipe\app_build_<appid>.vdf" +quit
```

On the partner site: launch option **Executable `MidnightMenagerie.exe`**,
OS Windows, 64-bit; set the build live by hand (`SetLive` is empty).

## Owned by Josh

1. **App ID** into `shell/steam_appid.txt` (never 480), then re-package.
   Depot id(s) into the two `.vdf` files.
2. **Copyright holder**: replace "the Midnight Menagerie authors" in
   `THIRD-PARTY-NOTICES.md` (game section) with the legal name or entity.
3. **Credits**: human names in `game/src/scenes/title.js` (the
   "Design, code & writing" line).
4. **Achievements**: register these 32 API names on the partner site (all are
   `shippable()` today; name = `ACH_` + id upper-cased). No stats are used.
   `ACH_FIRST_SCUFFLE ACH_FIRST_WING ACH_FIRST_WIN ACH_FIRST_LOSS
   ACH_FIRST_RESCUE ACH_RESCUE_FOUR ACH_RESCUE_ALL ACH_PLAYED_EIGHT
   ACH_PLAYED_ALL ACH_BEAT_BUTLER ACH_BEAT_GOVERNESS ACH_BEAT_BEDFRAME
   ACH_REACH_HEART ACH_HAUNT_1 ACH_HAUNT_3 ACH_HAUNT_5 ACH_BIG_DECK
   ACH_LEAN_DECK ACH_TEN_UPGRADES ACH_CURSED (hidden) ACH_FIRST_KEEPSAKE
   ACH_EIGHT_KEEPSAKES ACH_FORGED ACH_UNTOUCHED_BOSS ACH_BIG_TURN
   ACH_LAST_BREATH (hidden) ACH_COOP_FIRST ACH_COOP_FOUR ACH_COOP_WIN
   ACH_TEN_RUNS ACH_FIFTY_RUNS ACH_CLUE_HUNTER`. Display names and
   descriptions: `ACHIEVEMENTS` in `game/src/core/achievements.js`.
5. **Store page**, including the AI-content disclosure (`docs/COMMERCIAL-USE.md`).
6. **Steam Deck verification**: the Deck runs this Windows build under
   Proton. A native build needs a Linux Electron dist
   (`--platform linux64 --electron-dist ...`, written, never run).
7. **Enemy paintings — the largest content gap (2026-10-27).** 51 of 275
   enemies are painted. Twelve of the seventeen wings (graveyard onward) have
   none: every fight there draws grey stand-in shapes (survey 10's kennels
   fight: the Walking Cage, the Small Grey Dog and the Cage Latch are grey
   blobs). `docs/art/enemy-stills-checklist.md` (regenerate with
   `python tools/enemy_art_checklist.py`) lists every missing one with the
   exact filename and size it wants.
8. **Steam Cloud**: on the partner site, for each app, Application > Steam Cloud,
   turn on Auto-Cloud with a byte quota of 10 MB and 10 files, and one root path:
   Root `WinAppDataRoaming`, Subdirectory `Midnight Menagerie/saves` (the demo's app:
   `Midnight Menagerie Demo/saves`), Pattern `*`, OS Windows. The Deck runs this Windows
   build under Proton, so it needs nothing further. Test it with two machines: finish a
   wing on one, launch on the other.

9. **Two real accounts on real Steam.** Nothing in co-op has run against Valve's servers:
   every test plays Steam with a fake. The first evening with the App ID, on two computers
   with two accounts that both own the app, in this order:
   1. Both type the same password. They should share a treehouse within ten seconds.
   2. One leaves. The other reads out the knock (`knock-xxxxxxx`, under the seats) and the
      first types it at the door. This path does not depend on region or on the overlay.
   3. Friends list, right-click, **Join Game**: once with the friend's game closed, once with
      it open at the title. Both should land in the treehouse.
   4. **Invite a friend**, which needs the overlay. If nothing opens, or the picture is
      wrong, start with `--no-steam-overlay`; ways 1 to 3 do not need it.
   5. In a fight, pull one network cable for a minute and put it back. The plate should say
      they lost the connection, then that they are back.
   6. In a fight, kill one game from Task Manager, start it, press Continue.
   `%APPDATA%\Midnight Menagerie\shell.log` has the reason for anything Steam refused.

## Not done (known gaps, none blocks a first upload)

* Saves are files in `%APPDATA%\Midnight Menagerie\saves\` (`shell/saves.js`), and a
  demo's are in `Midnight Menagerie Demo\saves\`. A save from before there were files
  moves in on the first launch. The repo shell's live under `midnight-menagerie-shell\`.
  Steam Cloud has never run: it needs the App ID and item 8 above.
* The Steam overlay is on in a package with an App ID, and it has never run under
  real Steam: it needs one to test. It moves the GPU into the main process
  (`in-process-gpu`), so `--no-steam-overlay`, or `"overlay": false` in
  `release.json`, turns it off. `restartAppIfNecessary` is called in a package with
  an App ID, so the exe double-clicked outside Steam relaunches through Steam.

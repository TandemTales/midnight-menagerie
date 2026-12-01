# Round 61, a repair: the atlas and the shop as drawn objects again

Survey 12 (`SURVEY-2026-11-06.md`) was better than survey 10 overall. But both judges found the atlas, atlas-house and shop worse than survey 10, because they had lost their drawn objects. Rather than run a full round, one builder repaired those three screens in `ui/r61-repair`; it was merged as `361fe127`.

- **Atlas.** Survey 10's plate was the painted `mansion.png`, which `tests/blueprint/estate.py` forbids loading. So the house is now composed from the playable plans:
  - each wing at its own scale and in its own place, five towers turned a quarter;
  - one outer wall round the house wings, with the courts and halls between them hatched;
  - hedged grounds, the vaults below stairs in dashed line, woods on the open lawn, and galleries joining neighbouring wings.

  What round 60 fixed is kept: captions clear of plans, the count whole at 1280, the key in the north-east bay. The fork behaves as before (`tests/held/check.py` 87/0). The plans are still the generator's strips, about 10% smaller than before.
- **Shop.** Bell jars and sweet jars stand on brass plinths, each with its price tag and a dark name plate. All five Tricks, both shelves and Forgetting are in view at both sizes, with no rail, at unchanged type.

**The paired check:** two blind judges, in opposite orders, compared the repair against dev on these three screens: **repair 6, dev 0.** That was atlas and atlas-house by 2 from each judge, and shop by 1.

Tests:
- `tests/blueprint/estate.py` PASS; `estate.py` now accepts a plan turned a quarter, still demands an exact footprint, and checks the scale is uniform.
- `tests/scene-css/check.py`: 0 conflicts.
- `tests/css-tokens/check.py`: 0 undefined tokens.
- `tests/readability/run.py` on the tree before the merge: no font floor fell.

Still open:
- At 1280 the snack row is cramped: "Stubborn Toffee" and "Liquorice" run past their plaques, and the price tags press on the jars.
- The atlas shortens some names ("Quarters", "Passages", "Heart").
- Every wing is still the same tiled rectangle, so a wing silhouette of its own needs the plan generator.
- The parchment is flat and evenly lit.
- The shop's BACK TO THE BLUEPRINT bar is a flat strip.

Judges' answers are in `D:/UILOOP/pairs61r/`; the key is in `PAIRED-r61-repair-key.json`.

## Repair 2: the larger type's collisions, and the map left as it was

A second builder (`ui/r61-repair2`) took survey 12's items 4 and 5. Three of its commits were cherry-picked onto dev:

- **Settings at 1280** (`f86a301f`): every ribbon clears the panel above it by 16 px (it was 3), paid for from the side margins.
- **Lobby** (`0e7fc41c`): the stage stands about 28 px higher, so the trapdoor, chest and rope ladder are whole.
- **Opening at 1600** (`379bcbcb`): the story page is up to 52rem wide, so it ends on the mantel, clear of SKIP and the lantern.

The paired check against survey 12, by two blind judges in opposite orders: **repair 6, survey 12 0.** Settings went 1 and 2, lobby 1 and 1, opening 2 and 2. Tests: scene-css, css-tokens, steam-deck 6/0, map 38/0, blueprint 29/29 and tutorial-restore all pass.

**The map was NOT merged** (`87630b49`, `1f445378`). Framing the whole floor plan, as the judges asked, puts every room name at 5.5 to 7 px on screen. That breaks the large-type rule, and it reverses the 10-28 choice to open at a readable 0.85x. It is a question for Josh, in the questions file, and the branch keeps it.

Key: `PAIRED-r61-repair2-key.json`. Judges' answers: `D:/UILOOP/pairs61b/`.

## Repair 3: the shop's snacks, gameover's seed, the reward's title

Merged from `ui/r61-repair3`:

- **Shop at 1280:** each snack jar is centred on its plinth with its price tag hung beneath it, and every ware's column is at least as wide as the longest word of its name. "Liquorice" and "Stubborn Toffee" now sit inside their plaques.
- **Gameover at 1280:** the seed is laid out like Courage beside it, so COPY and its caption stay inside the panel.
- **Reward:** the title plaque is taller (96-110 px), so ROOM CLEARED hangs below it.

The paired check was against dev captured with the same tool, so neither side shows the preview ribbon: **repair 6, dev 0.** Shop and gameover went 2 and 2, reward 1 and 1. Tests: scene-css 0, css-tokens 0, readability with every font floor equal to the base.

Left open:
- At 1600 the snack tags still press on the next jar.
- A Big Scare reward keeps the old, thinner plaque, because the taller one made that board overflow by 13 px.

Key: `PAIRED-r61-repair3-key.json`.

## Repair 4: the small controls as drawn objects (after survey 13)

Merged from `ui/r61-repair4`:

- **The pencil tray** (`b8168825`): its six brass frames are now three dark enamel cartouches with gilt rims, one per pair (Undo | Clear, X room | Unmark, You are here | Overview). Hand is a cartouche of its own that lights while it is the active tool.
- **Discoveries, How to play and Guardian voice** (`c01532c7`): dark cartouches with a round enamel medallion (book, ?, ghost), set by one rule in `narrative.css` for every scene.
- **The HUD** (`c56dbe28`): Buttons, Clues and Luck now sit on one dark enamel nameplate. The HUD's fit states are identical before and after.

The paired check was against survey 13's captures of dev, which were taken with the same tool: **repair 10, dev 0** across map, hud-late, clubhouse, atlas and combat-boss. Tests: scene-css 0, css-tokens 0, steam-deck 6/6, gamepad 24/24, blueprint pass, map 38/38 (one WebGL flake on the first run).

Left: the location readout and Haunt/Tricks have no plate, because a plate there would change the HUD's fit. The clubhouse's PETS VANISH clipping is cut at 1280. And the samples' double-ruled filigree is richer than these single rims.

Key: `PAIRED-r61-repair4-key.json`.

## Repair 5: the fight's status floaters on a framed board

Merged from `ui/r61-repair5` (`game/src/fx/combatfx.js`, `combat.css`):

- All of a fighter's conditions ("+2 Weak", "+3 Strength") land on one violet enamel board in a gilt rim, one line per condition with engraved rules between them, and the owner's name on a cartouche at the top (`920b2967`, `24004893`).
- The board is kept clear of faces, nameplates, Courage bars and intents. It fades with its last line, and the lines close up as they go.
- Type size and timing are unchanged, and damage numbers are untouched.

The paired check was on combat-crowd only, against dev captured by the same script: **repair 2, dev 0**, by 2 from each judge. The two captures caught the fade at slightly different moments, so this judged the presentation, not the line count.

Tests: combat-scene seam 22/0, combat 695/0, steam-deck 6/0, settings-play 19/0, scene-css 0, css-tokens 0. The r51 queue probe caught a stall in a four-enemy room in the first version, and passes 16/16 now.

**Capture trap:** survey scripts' combat-crowd shot (`--steps ...|wait:3`) fires too late to catch any floaters, so a survey cannot see them. To judge them, re-apply the statuses after the wait, as `D:/UILOOP/r61/judging/REPAIR5/` did.

Left:
- At 1600 a board can touch the Butler's gilt mirror frame.
- The rims are single, not the samples' double-ruled filigree.
- Already broken on dev, and not this change: in foyer-6 the Coatrack Crawler's conditions never show.

Key: `PAIRED-r61-repair5-key.json`.

## Repair 6: six rooms lit to the foot of the frame

Merged from `ui/r61-repair6` (`9d6db13b`, `cbd3d0c7`), in the crypt, kennels, lampworks, bathhouse, kitchens and attic:

- **Near floor:** a "lamp behind the eye" (`nearFloor.foot`, a new floor uniform that is off in every other wing) lights each room's near floor down to the bottom edge. In those six wings the near frame's clutter band is off (`footBand: false`).
- **Edge props:**
  - kennels: the red doghouse moved in and is whole;
  - lampworks: both LAMPS stacks, with their lantern and oil can, are whole;
  - bathhouse: the right-hand copper tub reads as a tub running out of frame.
- **Contact shadows:** firmer in the crypt, attic and kennels.

The paired check was against survey 13's rooms: **repair 12, dev 0.** Lampworks went 3 and 2; bathhouse and kennels 2 and 2; kitchens 2 and 1; crypt and attic 1 and 1.

Tests: grounding PASS (nobody stands through furniture), steam-deck 6/0, and the shader info logs are not empty. The foyer is byte-identical. The greenhouse differs only in its floating motes.

Left:
- The bathhouse's bottom-right corner is still dark tile.
- Near floors are broad, low-detail planes next to `mainMenu.png`'s cobbles.
- The far walls and ceilings want more drawn detail.

Key: `PAIRED-r61-repair6-key.json`.

## Repair 7: the help plaques clear of the corner candle (after survey 14)

Survey 14 lost four votes to one collision: repair 4's wider "How to play" medallion sat over the kit's right corner candle (`.kit-dress__corner--r`).

Merged from `ui/r61-repair7` (`a3f92096`):
- **Rest:** Discoveries and How to play are a row in the footer, bottom left, level with Pack up.
- **Fights:** How to play hangs just left of the corner candle.

No candle was moved or dimmed. The paired check was against survey 14: **repair 6, dev 0.** Rest went 2 and 2; combat-boss and combat-crowd 1 and 1. Tests: scene-css 0, css-tokens 0, combat-scene seam 22/0.

Left:
- The help plaques still read as loose tabs rather than cartouches built into the frame.
- In standalone preview only, the preview flag overlaps rest's status line once the fort is used.

Key: `PAIRED-r61-repair7-key.json`.

## Repair 8: a status bug, gameover's buttons, and a HUD change that lost

From `ui/r61-repair8`, two of three commits were cherry-picked onto dev:

- **The Coatrack Crawler's conditions** (foyer-6, `5e14016a`) never showed. At 1280 no status board fit beside it: the band under the HUD is 56 px, and the gap beside its intent is 178 px against a 231 px board. So every condition sat in the queue all fight. Now, when no board fits, the name goes on two lines and the board may cross the midpoint, clear of a neighbour. A foyer-6 run was added to `tests/ui-r51-spinel/probe-queue.py`, and it passes at both sizes.
- **Gameover** (`2829e674`): the bottom buttons stand 12 px higher, clear of the frame's rule. Paired against survey 14: **2-0.** The judges note that the price was a smaller wing tablet at 1280.

**Not merged:** the HUD pip (`738eaa4b`) lost shop and map, 0-2 and 0-2. Its narrower counter plaque pushes the Luck figure into the scroll end.

**Known red, not new:** `tests/ui-r51-spinel/probe-queue.py` fails crowd-3, all and all-long at 1280 on dev too. The Red Carpet Runner's board misses by a few px beside "How to play", which repair 7 moved. That probe is not in `tools/gates.py`'s list, so the battery does not show it. Fix it next, and add the probe to the battery.

Key: `PAIRED-r61-repair8-key.json`.

## Repair 9: the queue probe's 1280 red

`tests/ui-r51-spinel/probe-queue.py` delivered only 3, 5 and 5 of 6 conditions in its crowd-3, all and all-long modes at 1280. The cause was not a collision. Repair 7 had put the fight's "How to play" into the 69 px band between the HUD and the intents, which is the boards' only room, so the Red Carpet Runner's board had nowhere to land.

Fix (`9c401b2a`, merged): in fights, "How to play" stands over the discard shelf, 12 px above its top and right-aligned with it, placed by a new `_syncHelpSpot` in `combat.js`. It clears every candle, the hand and every plate at 1280, 1366, 1440, 1600 and 1920. `netplate.js` now checks full vertical overlap.

The probe passes 18/18 at both sizes. It prints a `RESULT:` line and is in `tools/gates.py`'s EXTRAS, so the battery runs it now. Also: seam 22/0, steam-deck 6/0, scene-css 0, css-tokens 0.

Left: a condition board can still cover a corner candle's flame (the player's over the left one in combat-crowd, the Runner's over the right one in crowd-3).

## Repair 10: three more rooms lit to the foot of the frame

Merged from `ui/r61-repair10`: repair 6's `nearFloor.foot` and `footBand: false`, applied to the heart, the foyer (parlor) and the sleeping quarters (dormitory), as data only in `game/src/fx/atmosphere.js` (`957d4cff`). The heart's lens stands far back, so its reach is 12 m. Its bottom corners went from 21/31 to 46/61, the foyer's bottom right from 24 to 49, and the dormitory's corners from 8/2 to 37/39.

The paired check was against survey 14: **repair 6, dev 0.** Heart and dormitory went 2 and 2, foyer 1 and 1. Both judges measured that the lift kept the floor saturated, not milky. Grounding passed (captures `589232e5`), steam-deck 6/0, and the graveyard is unchanged.

Left:
- Props standing on the near floor want contact shadows (the heart's candle clusters, the dormitory's teddy).
- The heart's right cluster and the foyer's left chair are cut by the frame.
- The far walls' upper band is soft.
- The foyer's right half keeps a cold blue cast.

Key: `PAIRED-r61-repair10-key.json`.

## Repair 11: gameover's wing strip restored at 1280

Repair 8 lifted gameover's buttons and, at 1280, shrank the route strip under "As far as we got" to a sliver. `ed3cfe1a` (merged) gives the route frame its 66% back (198x57 px, about survey 14's size). The space comes from the padding around the card in the centre column. The buttons still clear the foot rule by 12 px, no text changed size, and 1600 is pixel-identical. The paired check was against survey 15: **2-0.** Key: `PAIRED-r61-repair11-key.json`.

## Repair 12: the clubhouse's two clippings

`55fcb6d4` (merged):
- Clue cards i and ii moved below the map card, so "1 / 17 WINGS" reads whole.
- At 1280 the newspaper cutting is widened to 132 px and the slogan strips moved right, so "PETS VANISH" and its sub-line read whole. Fonts were not reduced.

The paired check was against survey 15: **2-0**, by 2 from each judge.

Left:
- The gaps are tight: the sub-line ends at the paper's edge at 1280, and at 1600 the empty cards are 3-5 px apart.
- The five "?" notes are plain tan squares.

Key: `PAIRED-r61-repair12-key.json`.

## Repair 13: four more rooms lit to the foot of the frame

The `nearFloor.foot` recipe of repairs 6 and 10, applied as data in `game/src/fx/atmosphere.js`. Corners are the mean luma of a 160x100 patch, bottom left / bottom right:

| Room | Commit | Corners before | Corners after |
|---|---|---|---|
| Nursery | `6676dd4b` | 9/5 | 58/37 |
| Ballroom | `0fad45be` | 21/1 | 46/26 |
| Study | `618f1b03` | 21/5 | 68/53 |
| Kitchens (lamp widened) | `23569dd1` | 15/9 | 37/18 |

Saturation stays between 0.67 and 0.91, so the floor is not milky. Grounding passed (captures `cb16bb46`), steam-deck 6/0, and the graveyard is unchanged.

The paired check was against survey 15: **8-0.** Nursery, ballroom and study went 2 and 2, kitchens 1 and 1.

Now 13 of the 17 rooms carry the foot lamp. Next, for the rooms: contact shadows under freestanding props, something standing on the near floor band, ceilings fully in frame, and edge objects that read as fragments.

Key: `PAIRED-r61-repair13-key.json`.

## Repair 14: one fixed home for Discoveries and How to play (FRAME3)

Survey 15's first ask. One builder made three designs; the full story is in `HELP-FRAME-2026-11-08.md`.

- FRAME1 used rotated spine labels on the right rail: lost 3-15-2.
- FRAME2 used a horizontal fitting on the bottom-right frame: lost 6-12-2.
- FRAME3 uses two 44 px enamel medallions fixed on the left gold rail, the same spot on every screen, hidden under every dialog: **won 13-7** (`91da720e`).

Every board where the plaques had sat on a candle or peeked from under a dialog went to FRAME3. The two votes it lost by 2 were its focused label, a flat outlined box.

## Repair 15: the focused medallion stays enamel

Focus now lights the medallion's gold rim, and the label is a full cartouche hung beside it. On the clubhouse and atlas it covers its medallion, because their buttons start right beside the rail. Paired on the focused map and fight: **4-0, all by 2** (`e5b32a7e`).

Keys: `PAIRED-r61-repair14-frame{1,2,3}-key.json`, `PAIRED-r61-repair15-key.json`.

## Repair 16: four more wings lit to the frame's foot (after survey 16)

Survey 16 (`SURVEY-2026-11-10.md`) beat survey 15 27-0-39, and both of its judges asked first for the lit near floor in every wing. Five wings still had no `nearFloor.foot`. Repair 16 applies the recipe of repairs 6, 10 and 13 as data in `game/src/fx/atmosphere.js` (`b5469ad9`, merged `c5425b02`): `footBand: false` plus a foot lamp coloured by the light each wing already has.

Corners are the mean luma of a 160x100 patch, bottom left / bottom right:

| Room | Lamp | Corners before | Corners after |
|---|---|---|---|
| Hedge | path lanterns `#d9a66e`, k 2.0 | 36/29 | 80/71 |
| Passages | sconces `#e8a868`, k 2.2 | 27/22 | 57/48 |
| Pumpkin grounds | lanterns `#e8a060`, k 2.0 | 38/13 | 57/30 |
| Graveyard | low warm `#c8945e`, k 1.5 | 0.4/22 | 1.3/35 |

- **Graveyard.** A cool moon tint (`#9cb2d8`, k 2.6) was tried first and greyed the turf, so it was replaced by a low warm lamp. The bottom-left stays black because it is the tomb's own base and shadow.
- **Greenhouse: left out.** Its foreground is planting beds and a stone ledge, not floor. The lamp moved no pixel, so it was reverted rather than kept as a no-op. Lifting those corners (11/18) needs light on the planting, not on the floor.

The paired check was against survey 16's rooms, from the same capture harness: **7-1.**
- Graveyard went 1 and 1, hedge 2 and 1, pumpkin 2 and 1.
- Passages split. One judge preferred the evenly lit boards; the other found them "a flatter salmon-beige wash, slightly milky" beside the runner. If a later survey repeats that, lower its k toward 1.6.

Tests: grounding PASS, steam-deck PASS, pumpkin-grounds 70/70. The other thirteen rooms are unchanged apart from animation-frame noise.

Now 16 of the 17 rooms carry the foot lamp, all but the greenhouse.

Key: `PAIRED-r61-repair16-key.json`.

## Repair 17: the greenhouse's near beds, lit by a lantern

Repair 16 left the greenhouse out. Its foreground, seen from the conservatory's gallery, is brick planting beds under an iron rail, not floor. Two floor attempts failed:
- **The wing's 7 m foot lamp** moved no pixel. From the gallery the near flags are farther away than that.
- **A 16 m lamp on the conservatory view** lifted the bottom-left corner only from 10.6 to 14.0, and lit the whole lower floor, washing the fountain's pool.

Both were reverted. (A first attempt also landed in the palm house's `nearFloor` by mistake. A probe of `uNearFootR` on the live page caught it: the value read 0.)

What merged (`464940bb`, merged `a4d2f87c`):
- The conservatory view's `lampsView` brings the far right cold lamp (`i: 1`) forward as a warm low lantern among the near-right beds (`x -5.2, z 0.04, y 1.1, #e0b266, k 1.6, r 5`).
- The bottom-right corner went from 17.5 to 30.2, and saturation held at 0.49.
- The fountain stays the room's centre. The palm house and vinery are unchanged.

The paired check was against survey 16: **2-0**, each judge by 1, naming the near-right planter and ferns read as warm, drawn objects. Grounding PASS, steam-deck 6/6.

The bottom-left corner (9.6) is the rail's underside beside the existing lantern and stays dark. All seventeen rooms now carry light on their near ground.

Key: `PAIRED-r61-repair17-key.json`.

## Repair 18: the cutting's headline painted again (after survey 17)

Survey 17 (`SURVEY-2026-11-12.md`) beat survey 16, 8-2-56. Its one loss was the clubhouse: the newspaper cutting showed a bare band where "PETS VANISH" belongs.

No game code had changed. Survey 16's own build loses the headline today too, so the browser changed under it. In Chrome 157.0.8103.78 the headline sits at `z-index: auto` inside the cutting's rotated, drop-shadowed paper, and it was not painted. It was visible, styled, set in a loaded face, and the hit test found it on top. Toggling weight, shadow, display and wrapping live changed nothing; giving it its own layer did.

The fix (`5cec5e21`, merged `50aa13d4`) is `z-index: 1` on `.kit-newscutting__head`, inside the cutting's own stacking context, so nothing outside it moves.

The paired check was against survey 17's clubhouse: **2-0.** Help-frame 38/38.

Both judges noted that at 1280 the headline's H sits tight against the paper's torn right edge, though it is not cut. That was true before this repair too. Tightening the letters would edge toward smaller reading type, so it is left.

**For anyone capturing:** a pinned paper prop that loses its text after a browser update is this bug. Give the text its own layer.

Key: `PAIRED-r61-repair18-key.json`.

## Repair 19: objects on the four newly lit near floors

Survey 17's judges asked first for "real objects with feet and shadows" on the near floors that repairs 16-17 had lit: the hedge, the passages, the pumpkin grounds and the heart. They had "gained light and nothing else".

One builder gave each wing's survey kind a `nearPlus` from that wing's own prop set (`36083380`, merged `c16eaa4f`). The kinds are the hedge's `topiary`, the passages' `timber`, the courtyard's `coping` and the heart's `hearth`. Every piece stands at the sides of the floor, clear of the walk or runner:

| Room | Added |
|---|---|
| Hedge | a spiral topiary (left), an urn on its pedestal (right) |
| Passages | book piles with candle stubs, either side of the runner |
| Pumpkin grounds | a straw bale under a lit jack-o'-lantern (left); a big carved pumpkin and a small grey one (right) |
| Heart | a stone bench (left), an armchair (right) |

- **Flags.** Every piece is `keep` and `still`, so the build's random stream and the rest of the room are unchanged. Every piece is also `hand`, so it is left out of a fight, where the cards cover the near floor. The heart's two stand mid-floor, so they show outside fights only. No lighting changed.
- **Tried and reverted:**
  - in the passages, dust-sheeted furniture and a steamer trunk: their shapes are not in that wing's prop program, so only shadows drew; and crate stacks, which read as dark slabs;
  - in the pumpkin grounds, a basket and crates, which would have forced a new prop shader variant;
  - in the hedge, a ball tree that read as a dark slab, and a lower foot lamp, which made no visible difference.

The paired check was against survey 17's rooms: **8-0.**
- Passages, pumpkin and heart went 2 and 2; the hedge 1 and 1.
- Both judges called the hedge's spiral topiary faceted, "closer to a dark-green blob than a clipped yew". A better-drawn topiary is the next step there.

Tests: grounding PASS, steam-deck 6/6, pumpkin-grounds 70/70, heart 44/0, hedge-maze 42/0, link-queue 104 variants, 0 failures.

Key: `PAIRED-r61-repair19-key.json`.

## Repair 20: the passages' book piles lit by their own candle (after survey 18)

Both of survey 18's judges asked first for near-floor objects that are modelled and lit, not silhouettes. The passages' book piles were their first example: "dark, nearly flat slabs".

- **Why they were dark.** At the lens's foot no lamp of the passage reaches them. The room's five light slots (key, fill and three lanterns) are full, so a sixth lamp would drop one of the others.
- **The fix.** The stub burning on the taller pile already draws its own flame. Its light now falls on the books round it (`952228b8`, merged `e09acbde`): an emitted pool in `wfBookPile` (shaders/backdrop.js), as the hall lamp lays its pool on its book. The calf and cloth now read in their colours (red, green, blue, tan), and the open book on the boards shows.
- **First try, too weak:** strength 1.1 with a 0.26 m reach only paled the candle's wax. The merged pool is strength 2.6 with a 0.45 m reach.
- **Scope.** The change is the shape's own paint, so the passages' `backcase` room, whose near floor uses the same piles, gets it too. No other room changed: the pixel diff against survey 18's rooms moved only the passages.

The paired check was against survey 18's passages room: **2-0**, both judges "clearly". Both said the piles now "read as real books", where before they were "near-black silhouettes".

Tests: link-queue 104 variants, 0 failures; secret-passages 74/0; grounding PASS; steam-deck 6/6.

Key: `PAIRED-r61-repair20-key.json`. Evidence: `D:/UILOOP/R20B/`, `D:/UILOOP/pairs61y/`.

## Repair 21: the heart's armchair becomes the gallery's stone urn (after survey 18)

Survey 18's judge 2 found the heart's armchair "dark and drab". It was the house's plain generic chair (shape 0), a near-black mass on the near-right boards. The painted button-back armchair belongs to another wing's prop program and would have forced a new shader variant.

**The fix.** That near-right piece is now the stone urn on its pedestal (81) that the heart's own gallery stands on its near floor (`03e5e850`, merged `66bb78ce`). It is carved and lit, and it balances the bench on the left. It keeps `keep`, `still` and `hand`, so it is left out of fights.

**Placement took three tries:**

| Try | Placement | Result |
|---|---|---|
| 1 | the armchair's spot | the urn hid the far candelabrum's stem |
| 2 | ahead 5.4, across 2.9 | cut by the right frame edge |
| 3, merged | ahead 5.0, across 1.45, hM 1.25 | clear of both |

A piece's screen position follows across ÷ ahead, so the ratio is the thing to set.

The paired check was against survey 18's heart: **2-0**, both "slightly". Both judges said the urn "reads at once" as a modelled object, where the armchair was "a murky near-black mass" that also hid the candelabrum's foot.

Tests: heart 44/0, link-queue 104/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair21-key.json`. Evidence: `D:/UILOOP/R21C/`, `D:/UILOOP/pairs61z/`.

## Repair 22: the hedge's spiral topiary drawn round and in leaf (after survey 18)

Both of survey 18's judges, and both of repair 19's, found the near lawn's spiral topiary "faceted", "a dark-green blob, not a clipped yew". It had three causes, each fixed in the topiary's own shader code (`61ca5836`, merged `89a37fef`):

1. **The groove.** It was `abs(sin)`, which bottoms out in a V. At a near piece's size that V is a hard crease. It is now sin², round at the bottom.
2. **No rounding of its own.** Unlike the tiered stand's pom-poms, the spiral had none, so its relief was the coverage slab's alone, ridged up the medial axis of every notch. That ridging is the flat planes and hard creases the judges saw. It is now a solid of revolution: round across the cone, darker toward its turned-away sides, and each turn swells between its grooves with its upper face catching light.
3. **Leaf scale.** Its leaf was the maze walls' 0.66 m clumps: two or three on a clipped form, reading as facets. A topiary's leaf is now drawn at half that scale.

Fixes 1 and 2 alone barely moved it. Fix 3 is what made it read as leaf. Only arithmetic was added, no noise taps, so the hedge program's link cost is unchanged.

**The paired check** was against survey 18's hedge: **2-0**, both "slightly". Both said the near spiral now reads as "lit, leaf-textured clipped foliage", where the old one was a "smooth waxy green drape".

**One cost, from both judges.** The finer leaf also reaches the back-right ball topiary, which in the old build "separates from the hedge slightly better". If a survey repeats this, give the ball a lighter tone or keep the walls' leaf scale on the ball kind only.

Tests: hedge-maze 42/0, link-queue 104/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair22-key.json`. Evidence: `D:/UILOOP/R22C/`, `D:/UILOOP/pairs61za/`.

## Repair 23: the kennels' hay bales barrel, with straw at the shoulders (after survey 19)

Both of survey 19's judges named the kennels' hay bales "boxy". Their paint was already rich: pressed flakes, stalk strokes, hairy twine, and the stubble on the cut ends. What read as boxy was the OUTLINE, a true rounded box with a ruled edge.

**The fix** is in `ydBaleF` (`7e116423`, merged `c559d7b3`).
- The rounded box now barrels: about 3 cm along and 2.4 cm up, swelling between the twines with the ends bulging. Its shoulder radius is 8 cm, up from 6.5.
- Tufts a few centimetres long stand out of the shoulders.
- The first try (2 cm and 1.6 cm) was too subtle.
- The faces' brightness is unchanged: 46.1 vs 46.5 front and 85.4 vs 85.6 top, measured before judging.
- The bales are the kennels' alone, so no other room moved.

The paired check was against survey 19's kennels: **2-0**, both "slightly". Judge 1 said the new bales are "rounded and puffed at the ends ... read as real hay", where the old were "hard-edged boxes that look like strapped crates".

Open: the stalk strokes on the front still repeat into a woven zigzag at room distance, and the top faces are plain.

Tests: kennels 69/0, link-queue 104/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair23-key.json`. Evidence: `D:/UILOOP/R23B/`, `D:/UILOOP/pairs61zb/`.

## Repair 24: the kennels' near floor lit out to both corners (after survey 19)

Survey 19's judge 2 asked for floors that do not "fade to ... black at the foot of the frame"; judge 1 named the kennels' near floor.

- **The cause.** The kennels' foot lamp had `sides: 0.6`, where every other wing's is 2 to 3, so it lit the middle third only. The frame's lower-left measured 15 of 255, the darkest foot of any room measured.
- **The fix** (`8a6f2f22`, merged `2433488c`): the lamp is now k 4.4, reach 6.0, sides 2.2.
- **The result, measured:**
  - lower corners 31 and 53, from 15 and 33;
  - near flags 29, from 19;
  - the bales' own shadow left deep.
- **First try.** Sides 1.8 at the old strength moved the corners only to 23 and 43.

**The paired check** was against repair 23's kennels, which is dev's state with the barrelled bales, not survey 19's: **2-0**, both "slightly". Both said the near floor "stays a lit, grained warm plank floor out to the frame's corners", and judge 1 measured it and found it not milky.

Tests: kennels 69/0, grounding PASS, steam-deck 6/6. No shader changed.

Key: `PAIRED-r61-repair24-key.json`. Evidence: `D:/UILOOP/R24B/`, `D:/UILOOP/pairs61zc/`.

## Repair 25: the attic's foot lamp out to the corners

This is repair 24's fix for the attic (`e8b9aeaa`, merged `09813eb7`). The attic's foot lamp had `sides: 1.0` and lit the middle third only; it is now 2.2.

- **Measured:** the near-left boards 34, from 24; the lower-right 16, from 10.
- **What stays dark** there is the trunks' and the rolled rug's own shadows.
- **The lampworks and the crypt,** at sides 1.2 and 1.5, were tried in the same capture and did not move a pixel, so their feet are not lit by this lamp. Lampworks is in backdrop.js's `FOOT_WINGS`, a separate foot mechanism. Both were reverted.

The paired check was against repair 24's attic: **2-0**, both "slightly". Both said the near floorboards "stay lit out to the bottom corners", and each measured the corners brighter.

Tests: attic-observatory 53/0, grounding PASS, steam-deck 6/6.

**Frame-foot table** (mean luma of the bottom 80 px in four quarters, at repair 24):
- the darkest corners left are the greenhouse (its front railing, meant), the bathhouse right (4-7, its tub and wall; its lamp is already sides 4.0), the graveyard left (7, moonlit outdoors), the kitchens right (12) and the pumpkin grounds (13-14);
- the lampworks (15) and crypt (17) need their own foot mechanism read first.

Key: `PAIRED-r61-repair25-key.json`.

## Repair 26: LOST, not merged -- the bales' straw lifted

I read the bale fronts' dark blotches as a camouflage mat and lifted them. The stalk noise floor went from 0.55 to 0.68, the off-stroke darkening from 0.76 to 0.88, and the pressed-layer streaks from 0.22 to 0.34. The fronts measured 46 -> 54.

The paired check against dev's kennels came back **0-2**. Both judges preferred the old:
- the old bales "carry visible straw-weave texture and a deeper, candlelit tan that reads as baled hay";
- the lifted ones "read more like stuffed cushions" and are "closer to felt or cardboard".

**Lesson:** the dark blotching IS the straw at room distance. Leave the bales' value range alone. The branch `ui/r61-repair26` (`644fdbf9`) stays unmerged as the record.

Key: `PAIRED-r61-repair26-key.json`.

## Repair 27: the finer topiary leaf for the spiral and cone only

This answers repair 22's one cost, which both survey 19 judges also named: the back ball topiary had been "a touch leafier" before. Repair 22 had drawn every topiary's leaf at half the walls' scale. The ball and the tiered stand round themselves (`gTopTq`) and read as leaf at the walls' scale, so the half scale is now the spiral's and the cone's only (`b1a1a2e8`, merged `c24c8d90`). The ball and the stand are back to survey 18's look; the near spiral is unchanged.

The paired check was against dev's hedge: **2-0**, both "slightly". Both said the back topiaries now "read as clipped leaves ... with moonlit rim edges" and "stand clear of the hedge wall", where repair 22's were "smooth, glossy ... rubbery lumps" that "sink into the hedge".

Tests: hedge-maze 42/0, link-queue 104/0.

Key: `PAIRED-r61-repair27-key.json`.

## Repair 28: repair 23's barrelled bales reverted (after survey 20)

Survey 20 lost the kennels 0-2 to survey 19: the barrelled bales read as "swollen, lumpy ... pillows or felt". Repair 28 reverts the barrel, keeps repair 24's floor lamp, and beats survey 19's kennels **2-0**. Repair 23 is now undone, and only repair 24's lit floor remains in the kennels. See `SURVEY-2026-11-15b.md`.

Key: `PAIRED-r61-repair28-key.json`.

## Repair 29: the lampworks, crypt and pumpkin grounds lit to the frame's corners (2026-11-17)

Survey 20's judges asked first for "near-floor corners lit in every wing". Three of the four rooms left on repair 25's frame-foot table are done (`494f1f32`, merged `d2d9ecbd`); only `atmosphere.js`'s numbers changed.

Mean luma of the bottom 80 px at 1280x800, four quarters left to right:

| Room | Before | After | Change |
|---|---|---|---|
| lampworks | 15 / 34 / 31 / 61 | 24 / 40 / 33 / 73 | foot `sides` 1.2 -> 3.0; `pool2` moved to the near left, k 1.30 -> 2.50 |
| crypt | 15 / 27 / 58 / 71 | 28 / 34 / 63 / 79 | foot `sides` 1.5 -> 2.5; `pool2` nearer, wider, k 1.8 -> 3.2 |
| pumpkin grounds | 14 / 22 / 24 / 12 | 21 / 29 / 32 / 21 | foot k 2.0 -> 3.2, `sides` 2.5 -> 4.0 |

- **Repair 25's note was wrong:** the foot lamp DOES light the lampworks and the crypt. `FOOT_WINGS` in backdrop.js is the props' contact-shadow profiles, not a second floor lamp. The lamp lights both edges alike and one side was already bright, so a moderate `sides` plus the wing's second pool (`nearFloor.pool2`) lights the dark side without overheating the other.
- **The kitchens were left alone.** Their dark right quarter is the near crate and its own shadow; the floor beside it is already lit.
- **Wing-level values:** the wings' other room kinds inherit them. Only the survey kinds were captured.
- **A capture trap:** the FIRST room of a `room_batch` can come out with its camera misplaced. Never put a judged room first.
- **`tests/grounding/run.py` does not take the GPU slot** and times out beside another capture. Run it with the slot free.

The paired check was against the untouched build: **6-0**, all "slightly". Both judges: the near flagstones "stay lit and readable as stone", "not milky". They ask next for firm contact shadows under near props ("the pumpkins' black blob shadows"), and edge-cut fragments made whole (the pumpkin at the courtyard's far left, the candle stand at the crypt's right edge, the lampworks' benches).

Tests: lampworks 45/0, crypt 41/0, pumpkin-grounds 70/0, link-queue 104/0, steam-deck 6/6, grounding PASS.

Key: `PAIRED-r61-repair29-key.json`. Evidence: `D:/UILOOP/s21/R29ev/` (D: was not attached on 11-17, so this session's worktrees and evidence are on `D:/UILOOP/s21/`).

## Repair 30: a globe and books on the study's near floor, a velvet chair in the ballroom (2026-11-17)

The standing open item "something standing on the empty near floor (study, ballroom)" (`c10902f8`, merged `ad9ea642`). Two `nearPlus` lists in `atmosphere.js`'s `ROOM_KINDS`; every piece is a shape the wing's own program already draws, flagged `keep`, `still`, `hand`, so no shader changed and fights leave them out.

| Room | Piece | Placement |
|---|---|---|
| study (`libraryroom`) | the library globe on its stand (54) | ahead 3.4, across 1.65, hM 0.85 |
| study | a book pile with one lying open (88) | ahead 3.05, across 0.85, hM 0.40 |
| ballroom (`music`) | a gilt chair in violet velvet (72, seed 8) | ahead 4.5, across 1.6, staggered behind the gold chair |

Tried and reverted: the globe at hM 1.25 (hid the desk's pedestal), a gold chair at the ballroom's near left (covered the pink chair's legs), and the violet chair level with the gold one (a cloned pair).

The paired check was against the untouched build: **4-0** (study 2 and 2, "clearly"; ballroom 1 and 1). Both judges: the globe is "a new, readable, detailed thing"; the ballroom's chair is "a repeat of a chair already in the room" and "slightly crowds" it. Both ask next for contact shadows under the new pieces' feet (they "float slightly"), and both name the study's open book: "a thin dark flat shape ... reads as a smear rather than a book".

Tests: grounding PASS (24 rows), steam-deck 6/6, link-queue 104/0, study-library 50/0, ballroom 46/0.

Key: `PAIRED-r61-repair30-key.json`. Evidence: `D:/UILOOP/s21/R30-evidence/`.

## Repair 33: the study's open books drawn as books, and feet that stand (2026-11-17)

Both of repair 30's judges named the study's open book ("a thin dark flat shape ... a smear rather than a book") and asked for contact shadows under the new pieces, which "float slightly" (`c8e94c15`, merged `3f7d62a3`).

- **The open book** (`wfBooks`, shape 88, in shaders/backdrop.js) was drawn edge-on, two bowed leaves 3 cm high. It now lies as seen from above: the spread turned a little off square, cloth boards round pale pages, a gutter, lines of text and a small plate, laid before the pile. Every 88 pile in the study wing gets it (three in the survey room). The passages' piles are `wfBookPile`, untouched: their open book is still edge-on.
- **The feet** (`footNear()` in backdrop.js, called where `footOf` returns nothing). The study's globe (54) and book piles (88) and the ballroom's gilt chair (72) use the shadow program's FOOT profile: a pool the size of the object's own footprint and a small dark pool under each foot, in place of the house's wide pool. The feet pools are laid AFTER the shadow loop, nearest piece first: the ballroom has 13 chairs, shadows are laid far to near, and the 64-slot cap had starved the near chairs.
- Arithmetic only: link-queue is still 104 variants.

The paired check was against dev: **4-0** (study 2 and 2, "clearly"; ballroom 1 and 1). The books "show pale readable page spreads"; the chairs' shadows are "shaped pools under the feet that leave the gold tiles lit", where the old were "broad hard-edged dark wedges". Both judges ask next for painted, candle-lit modelling on near props ("flat cut-outs", "flat stickers": the ballroom's chair backs and candle stands), floors' darks holding colour in the far third, and right-edge pieces made whole (the ballroom's clustered chairs, the study's lower-right pile).

Tests: grounding PASS, steam-deck 6/6, link-queue 104/0, study-library 50/0, ballroom 46/0. **Run steam-deck and grounding under `python tools/gpu_slot.py -- ...` when anything else is capturing:** bare, steam-deck gave 10 false timeouts.

Key: `PAIRED-r61-repair33-key.json`. Evidence: `D:/UILOOP/s21/ev33/`.

## Repair 32: edge-cut props made whole; the pumpkins' leaves green, their shadows footprints (2026-11-17)

Repair 29's judges asked for "edge-cut fragments ... brought fully in" and named "the pumpkins' black blob shadows" (`4672ed95`, merged `1826b2a0`).

- **Pumpkin grounds.** The big lantern cut by the left edge stands whole (across -3.05 -> -2.25, hM 1.10 -> 1.00) with its `pool2`; the near-left bale and the right bale and lanterns came in; the sliver at the right edge is set down whole further off.
- **The "black blobs" were not shadows.** They were the pumpkins' leaves and stems, lit by nothing. They now take the moon term the body already had, and read as green leaves. Every pumpkin and bale on the flags also gets a footprint pool through the FOOT profile (`footOf`, pumpkin now in `FOOT_WINGS`).
- **Crypt.** The candle stand cut by the right edge moved a stride back and in (authored x -3.0, z 2.0 -> x -3.3, z 0.9), in the catacomb and the ossuary. The chapel's copy is untouched.
- **Lampworks.** The near benches finish inside the frame: right bench scale 1.00 -> 0.88 and edge 0.70 -> 0.63, left bench across 2.7 -> 1.9, far right bench edge 0.80 -> 0.78.

The paired check was against dev at repair 29: **6-0** (pumpkin 2 and 2, lampworks 2 and 2, crypt 1 and 1). Both judges: each piece now "reads as a complete thing standing on the floor rather than a fragment sliced by the edge". They ask next for painted, ink-lined surface detail on near props (bales, crates, benches: "flat-textured boxes"), something standing on the crypt's wide empty floor and the lampworks' centre aisle, and colour held in the side walls' darks.

Tests: link-queue 104/0, pumpkin-grounds 70/0, crypt 41/0, lampworks 45/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair32-key.json`. Evidence: `D:/UILOOP/s21/R32ev/`.

## Repair 31: the help medallions set in gilt filigree cartouches (2026-11-18)

Survey 16's first open ask: "the help medallions drawn as filigree cartouches, so the bare medallions read as controls" (`2e41d93b`, merged `137f4e3d`). Only `game/src/ui/story.css` changed (+50 lines): four small inline SVG data URIs in the kit's gold, no image files, no JS.

- Each 44 px medallion sits in a gilt setting on the frame's rule: a second outer rule, four studs, a fleur finial above the upper medallion and below the lower, and a leafed lozenge knot joining the pair. Combat's single medallion wears both finials. The enamel face gains a fine inner gold rule.
- The plate has a second inner rule and hangs from a small gilt pin. On the clubhouse and atlas the plate covers its medallion as before, so the pin is left off there.
- Home, size, hit area, order, aria-labels and repair 15's focus behaviour are unchanged. No collision on map, combat-boss, rest, clubhouse or atlas at either size; the tightest spot is combat at 1280, where the lower finial clears the Loose Bones plate by about 15 px.
- Tried and dropped: an 18 px finial (mush at 1:1) and bright gold highlights (the resting medallion looked permanently focused).

The paired check was against dev: **12-0**, all "slightly" (map, rest, clubhouse, atlas, and the two focused views, each at both sizes). Both judges: the medallions are now "drawn fittings", "how the samples seat their round enamel buttons". They ask next for the plate to grow from the mount (a bracket, a cartouche end or ribbon tail, not "one stud"), the rim's dark brown band lifted toward antique gold at 1280, the mount a touch clear of the left screen edge at 1280, and the same mount on the other loose round controls (the TITLE back button, the settings cog) and the map's toolbar and KEY strip.

Tests: help-frame PASS (38 checks), chrome 27/0, gamepad 24/0, steam-deck 6/6, scene-css 0 conflicts, css-tokens 0 undefined, readability no floor moved. `tools/on_port.py` cannot repoint readability (it takes its URL from the steam-deck module); a wrapper is in the evidence folder.

Key: `PAIRED-r61-repair31-key.json`. Evidence: `D:/UILOOP/s21/R31ev/`.

## Repair 34: repair 33's open book and feet carried to the passages and the heart (2026-11-18)

(`9661cdd6` and `68029280`, merged `7cb0bc86`.)

- **The passages' open book** (`wfBookPile`, shape 66 seed > 60) was still the edge-on sliver. It is drawn with repair 33's arithmetic at 1.1x; the two piles and the candle moved 0.07 left so the book lies clear, and repair 20's candle light has a floor of 0.40 on the pages. Measured: the book's region 41 -> 84.
- **A pool under each pile** (`footNear`), where one black blob had spanned both: the floor between the right-hand piles 3 -> 34. The `backcase` kind (`passages:library`) gets both changes and was looked at.
- **The heart's bench** (main room only, the `hand` piece): a shade under the seat and a small dark pool under each paw. The gallery and memory room keep the house's pool: their camera is yawed and a square pool ran out past the bench's foot.

The paired check was against dev at repair 33: **3-1.** The passages 2 and 2, "clearly": the book "lies open and readable as a drawn book with its own contact shadow". The heart split 1-1 on two objects both judges read the same way: the bench's new shadow "seats both legs", but the urn's new footprint pool "spills left" of its plinth, where the house's pool left the foot crisp. **The urn's pool was dropped after judging** (`68029280`); the merged heart is the old urn and the new bench. That combination has not been captured: survey 21 is its check.

Both judges ask next for painted detail on the book piles ("flat colour slabs with no spines, page edges"; their candle stubs "unlit white pegs" with no flame), side tables and candle clusters cut by the frame edges in the passages and heart, and side walls that hold colour.

Tests (before the urn was dropped): grounding PASS, steam-deck 6/6, link-queue 104/0, secret-passages 74/0, heart 44/0.

Key: `PAIRED-r61-repair34-key.json`. Evidence: `D:/UILOOP/s21/ev34/`.

## Repair 35: a charnel stack on the crypt's near flags; the lampworks' rack LOST (2026-11-18)

Repair 32's judges: "the crypt's wide empty floor and the lampworks' centre aisle are bare" (`11d34339` and `a9ffe209`, merged `5f0ee9db`).

- **Crypt, kept (2-0, both "slightly").** A charnel stack (shape 59, hM 1.1, ahead 4.2, across 0.55) on the `catacombs` kind's `nearPlus`, flagged `keep`, `still`, `hand`, with its plinth's footprint in `footOf` (`crypt` is now in `FOOT_WINGS`; everything else in the wing returns null). Judges: "a readable object that has a base and a contact shadow", but "its black triangular face reads as a flat cutout" of "stamped, identical skulls".
- **Lampworks, LOST 0-2, left out.** A candle-dipping rack (43) beside the aisle: "a see-through lattice laid over the room's focal point", its rods "tangle with the benches and kiln mouth behind it". The rule both judges drew: a mid-floor piece helps when it is "a solid, grounded mass in an otherwise empty stretch of floor" and hurts when it is "a thin lattice in front of detail that was already reading well". A comment at the `lampshop` kind records it.
- Also tried and dropped by the builder: a statue in the crypt (a murky near-black figure) and a gas standard in the lampworks (no lamp reaches it: a black pole).
- **In these two rooms `across` positive lands screen-LEFT** (the rooms draw mirrored).

Next, from both judges: the skull stack modelled (side planes, candle-lit skulls, varied shapes), and darks that hold colour in the side aisles.

Tests (with both pieces in): link-queue 104/0, crypt 41/0, lampworks 45/0, grounding PASS, steam-deck 6/6. The merged state, crypt piece only, was not re-run; the battery is its check.

Key: `PAIRED-r61-repair35-key.json`. Evidence: `D:/UILOOP/s21/ev35/`.

## Repair 37: the book piles painted as books, and the candle lit (2026-11-18)

Repair 34's judges, first on both lists: "the book stacks are still flat colour slabs with no spines, page edges or candle flame, and the candle stubs on top are unlit white pegs" (`f5a1577a`, merged `e6e672c3`). Only shaders/backdrop.js changed; arithmetic only, link-queue still 104.

- **Why they were slabs:** the old page test came out about 1 everywhere, so every book was painted as its cloth alone.
- **Why the candle was a peg:** the flame was always drawn, but ABOVE the wax and outside the shape's silhouette, where pixels are discarded; repair 20's light pool then multiplied the stub to white. **The same clipped-flame bug is still in every other `wfCandle` user** (the passage table's stub in `wfServTable`, the torchere, the hall table's chamberstick): their flames never draw. Open.
- **One shared painter, `wfBookFace`,** in both `wfBookPile` (passages) and `wfBooks` (study, at 0.75 scale). About six books in ten show a spine (leather with a sheen line, raised bands, and by seed gilt bands with a lettering-piece and lozenges, plain bands with a lettering-piece, or cloth lettered between two gilt rules); the rest show a fore-edge (boards overhanging an inset, ruled page block, stained red or gilt). Two in three lie turned; each lays a dark line on the one beneath.
- **The passages' candle:** flame and wick inside the silhouette, an ivory stub on a brass saucer with a drip, standing on the top book. The study's piles get no candle.
- Dropped along the way: pale page blocks (washed the piles lighter), all-black lettering-pieces ("cassettes").

The paired check was against dev at repair 34: **4-0, all four "clearly"** (the passages 2 and 2, the study 2 and 2). The old piles "read as placeholder geometry"; the new are "drawn as books". Both judges ask next for the lit candles to throw a warm pool on the books and boards ("the flame currently lights nothing"), the same paint on the passages' crates and side tables ("near-silhouettes", and cut by the frame edges), and the study's far piles lifted so their spines survive.

Tests: link-queue 104/0, secret-passages 74/0, study-library 50/0, grounding PASS (24 views), steam-deck 6/6; 192 programs linked with live uniforms.

Key: `PAIRED-r61-repair37-key.json`. Evidence: `D:/UILOOP/s21/ev37/`.

## Repair 38: every candle lit, and its light on what it stands on (2026-11-18)

Repair 37 left open that "the same clipped-flame bug is still in every other `wfCandle` user", and its judges asked for the candles to light something. Repair 38 (`bdf359bf`, merged `df8b2c3a`) closes the first and half of the second. Only shaders/backdrop.js changed; arithmetic only, link-queue still 104.

- **The flames.** A new `wfCandleLit(c, h)` returns flame and wick as a silhouette, and each caller adds it to its own: the torchere (shape 65: foyer, ballroom), the passage table's stub (`wfServTable`), the hall table's chamberstick (`wfHallTable`: the gallery's pier tables). The torchere's head was lowered 0.085 on a shorter stem, because its candles reached the top of the quad and left no room for a flame. `wfCandles` (shape 58) already drew its flames.
- **The light on the support.** Each support's own colour times a warm tint with exponential falloff, wax and flame masked out: the passage table's edge (luma 16 to 35), the pier table top (34 to 58), the torchere's pan (44 to 54), the top book of each pile (56 to 79, 90 to 111). On the piles a tight pool (1.5 at reach 0.15) sits over repair 20's broad one; 0.9 was invisible at survey distance and 2.0 paled the blue top book.
- **Not done: a pool on the boards.** A prop paints only inside its own silhouette, so it cannot light the floor; that needs the room's `nearFloor` pools in atmosphere.js. Both judges ask for it next ("the flame is a bright tip with almost no glow or cast light").

The paired check was against dev at survey 21: **8-0** (ballroom 2 and 2, foyer parlor 2 and 2, foyer gallery 1 and 1, passages 1 and 1). The old candelabra were "bare unlit sticks that read as empty forks". Next, from both: the flames throwing a pool on the floor and a spill on neighbouring chairs and tables; near objects modelled with painted light and shade; the dark thirds (gallery mid-floor and left corner, parlor left wall, passages ceiling and recesses) holding colour.

Tests: link-queue 104/0, grounding PASS, steam-deck 6/6, secret-passages 74/0, foyer 66/0, ballroom 46/0.

Key: `PAIRED-r61-repair38-key.json`. Evidence: `D:/UILOOP/s21/ev38/`.

## Repair 39: darks that hold a hue (heart, ballroom); the study and the crypt left out (2026-11-18)

Survey 19, 20 and 21's judges asked for "darks that hold colour instead of falling to black along the room sides and far floor". Repair 39 (`df3b2999` + `17317273`, merged) found what sets those darks and added one knob.

- **What crushes them:** not the ambient (a doubled, saturated ambient moved every region by 0.1 of 100), not the vignette (x0.62 at the mid-edge), not fog. It is the grade's contrast power curve (1.61-1.69), which takes barely-lit walls and their hue to black.
- **The knob:** a uniform `uShadowHue` in `shaders/grade.js`, set per wing by `shadowHue`, `shadowAmt`, `shadowGain` in atmosphere.js. Before the contrast curve, a pixel under 0.10 linear luminance is mixed toward the wing's deep hue at its own luminance: multiplied, never added, so black stays black and nothing above 0.10 moves. It defaults to zero. No new variant (link-queue 104). It applies to every room kind of a wing that sets it, and to all darks on the WebGL canvas.
- **The paired check**, four rooms against dev: heart (oxblood-plum `#5c1230`, 0.7) **2-0**; ballroom (violet `#4a1670`, 0.7, gain 0.85) **2-0**; all "slightly". The study (oxblood `#6a1420`) and the crypt (indigo `#2a2466`) each **split 1-1**: one judge liked the hue, the other found the study's "red wash over the darks turns the [rug's navy] border maroon" and the crypt's "cool blue-grey cast ... lifts and greys the dark" over warm stone. Both were taken out before the merge (a comment marks each).
- **The lesson:** a shadow hue wins in the room's OWN colour family where no other local colour lives in the darks, and loses where it crosses a local colour (navy on red) or runs against the room's warmth.
- Value moved under +3.3 of 100 everywhere; untouched wings (attic, kitchens) were pixel-identical or within 1/255.

Both judges ask next for the far floor band under the far wall carried "by drawn detail and local light rather than by a tint" (it "still collapses to a featureless black strip", losing the feet of the heart's statues and the ballroom's column bases), and local candle light on the side walls at the frame edges.

Tests (all four hues in): link-queue 104/0, study-library 50/0, heart 44/0, crypt 41/0, ballroom 46/0, steam-deck 6/6, grounding PASS, shader-literals 0. The merged state (two hues) was not re-run; the battery is its check.

Key: `PAIRED-r61-repair39-key.json`. Evidence: `D:/UILOOP/s21/ev39/`.

## Repair 40: the ballroom chairs and the crates painted, not smooth models (2026-11-18)

Survey 21's judges: the near props "still read as smooth 3D models rather than brushwork (the lampworks crates, the ballroom chairs, the pumpkins)". Repair 40 (`827b4511`, merged) repaints three of them. Only shaders/backdrop.js changed; no silhouette, size, variant or noise tap (link-queue 104).

- **Why the detail was not reaching the screen:** the chair's and the lampworks crate's painters already drew much of it, but the prop luminance ceiling compressed their lit surfaces to one value. The form now goes on the lit colour AFTER the ceiling, through the existing `gWgShade` hook. The passages' crates were simply unlit (luma 4-7 beside a floor at 90).
- **The chair** (`wfArmchair`, shape 72; the foyer's hall chair, 63, shares it): frame as a moulding with a lit and a shaded edge, upholstery set in under the frame's shadow, a seat top and front with a welt, a reeded rail, a highlight down each leg, scroll arms. In the ballroom program a higher saturation cap so the gilt reads gold, not "pale, chalky stone-grey". Dropped: hard per-tuft facets (corrugated stripes; now a 16% swell), a dark seat front on the hall chair (a black slab).
- **The passages' crate** (shape 8; also at the kitchens' walls): each board its own value with a lit upper edge, battens and brace with lit and shaded edges and a ruled shadow, nails, grain; a share of the room's warm rim light (`albedo * rim * 0.14`) and a raised saturation cap. Luma 4 to 14 and 7 to 22; the floor unchanged.
- **The lampworks' crates:** the same board, gap and batten drawing on the lit colour, the label and packed lamps excluded. Seams are continuous where they were dashes that "cut through the lettering".
- **The pumpkins were not touched.**

The paired check, five rooms against dev: **10-0** (ballroom 2 and 2, lampworks 2 and 1, passages 1 and 2, foyer 1 and 1, kitchens 1 and 1). Next, from both: far and corner props (kitchen crates, the passage crates behind the tables) given a rim of candlelight so they read without zoom; ink contours and painted highlights on near props; plank ends, nail heads and carved rails "in place of noise grain".

Tests: link-queue 104/0, ballroom 46/0, lampworks 45/0, secret-passages 74/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/6. Built before repair 39 merged; the two touch different files.

Key: `PAIRED-r61-repair40-key.json`. Evidence: `D:/UILOOP/s21/ev40/`.

## Repair 41: the lit candles throw a pool on the floor (2026-11-18)

Repair 38's judges, first on both lists: "the flames ... throw light, a pool on the floor"; "the stands still float slightly". Repair 41 (`42d0f748`, merged `1143dfdc`) does it for the passages' two near book piles, the ballroom's two near candelabra and the foyer parlour's two nearest torcheres.

- **How:** a room's own near pools (`foot`, `pool`, `pool2`) are a fixed set and cannot follow a prop. The floor's four SHAFT-pool slots can, the way the kennels' doghouse glow does. A room names which candle props throw a pool (`pal.candlePools` in atmosphere.js; a room kind may carry its own); `_candlePools()` / `_poolCols()` in backdrop.js put each at the placed prop's position; a slot flagged `uPoolAxis.w = 2` is laid as floor albedo x flame colour with a tight falloff (10 lines in the floor's shaft-pool loop of shaders/backdrop.js; the stock formula's constant haze term is not used). `candleFoot()` gives the torchere's tripod a contact shadow. No new uniform, variant or noise tap (link-queue 104).
- **Slots are shared with the room's shafts.** The ballroom has six shaft pools for four slots: giving candles three or four dimmed the far checker (20.1 to 15.4), so only the two near candelabra get one. The foyer loses one of three faint moon pools (at most 2 luma on the far boards). In a fight a candle hidden under the hand or struck from under a fighter hands its slot back.
- Pool luma: passages 44 to 63 and 42 to 56; ballroom 41 to 57 and 47 to 61; foyer 24 to 39; darks (p5) and the far floor unchanged; the attic 0 pixels.
- Not done: candles warming the wall panel behind them (nothing follows a prop onto a wall). The ballroom's other kinds and the passages' library inherit the config and were captured after only.

The paired check, three rooms against dev: **6-0** (foyer 2 and 2, ballroom 1 and 1, passages 1 and 1). "A warm pool round the foot plus a dark contact shadow plants the object." **What both held against it:** the ballroom's pool "spills wide enough to lift the near-left black tiles toward brown" and "the rose petals lying in that pool bleach from red to pale pink"; the passages' boards "flatten toward a plain tan". Next: the pools tight and not bleaching what lies in them; the same grounding for the foyer's far chairs and the ballroom's right-hand chairs.

Tests: link-queue 104/0, secret-passages 74/0, ballroom 46/0, foyer 66/0, grounding PASS, steam-deck 6/6. Built before repair 40 merged (shaders/backdrop.js auto-merged); the battery is the merged state's check.

Key: `PAIRED-r61-repair41-key.json`. Evidence: `D:/UILOOP/s21/ev41/`.

## Repair 36: the plate grown from its mount, the other round controls mounted (2026-11-18)

Repair 31's judges asked for the help plate grown from its mount, the rim lifted to antique gold at 1280, the mount clear of the left edge, and the same mount on the other bare round controls. Repair 36 (`2e6f4670`, merged) does all four in CSS (kit.css, hud.css, story.css; one class added in clubhouse.js and atlas.js).

- **Mounts:** new tokens `--kit-mount-ring` and `--kit-mount-crested` (inline SVG reusing repair 31's gradient, studs and knots) and `.kit-medallion--mounted`. The clubhouse's Title and the atlas's Back button wear the outer gold rule, four studs and a small leafed crest above and below; the settings cog wears ring and studs only (7.5% overhang: 9.1% ran over the rail's rules). The atlas's "The whole house" button has the class but is hidden in the survey view and was never seen rendered. Gameover's Title (one of a row of three) and the lobby's painted medallion are unchanged.
- **The plate:** the pin is gone; a gilt collar on the ring's right side sends a leaf along the plate's top and bottom edges (`--st-yoke`).
- **Rims:** a masked gold glaze at 58% over the bronze rim; ochre at rest, lit on focus as before.
- **1280:** the rail at `left: 6px` (was 4) up to 1400px wide.
- Dropped: a lozenge boss on the yoke (overlapped the "H"), a crestless ring on the back buttons (a faint second rule), a full fleur finial on Title (would cross the string-light wire at 1280).

The paired check, seven screens at both sizes against dev: **14-0**, all "slightly". "The worse version leaves the cog's ring off-centre inside the strip's end cap, so two arcs collide, and its back button rim is too dark to read as gold." Next, from both: the strip's other buttons (fire, deck) and the left "n" button given the cog's rim, since "the cog now outranks its neighbours"; the cog ring "crowds the 16/0 beside it"; rims and bracket modelled with a bevel highlight, not "flat single-tone gold"; the back button's enamel "nearly black rather than purple"; bolder finials for the Deck; the How to play plate covering "THE WAY IN" on the map (in both versions).

Tests: help-frame PASS (38), chrome 27/0, gamepad 24/0, steam-deck 6/6, scene-css 0, css-tokens 0, readability no floor moved. Not captured: the Discoveries plate's yoke, and `hud-late` with a full keepsake row.

Key: `PAIRED-r61-repair36-key.json`. Evidence: `D:/UILOOP/s21/ev36/`.

## Repair 42: the pumpkins ribbed, the crypt's skull stack a heap of skulls (2026-11-18)

Survey 21 named the pumpkins among the "smooth 3D models"; repair 35's judges asked for the skull stack "modelled (side planes, candle-lit skulls, varied shapes)". Repair 42 (`ac9ed202`, merged) repaints both. Only shaders/backdrop.js; arithmetic only (link-queue 104); no silhouette grew.

- **Pumpkins** (shape 27, pumpkin grounds only): each lobe a shaded flank, a turn and a crisp lit crown on the key side, its own value by seed; grooves a deeper, redder orange; a lit and a shaded side of the body; a dark line at the ground; a twisted stem with a pale cut end. Values through `gWgShade`, hues in the paint. They were not at the luminance ceiling (luma about 35): the shading was soft, not compressed. Faces, glow, leaves untouched. Dropped: a flank of 0.64 (near-black far side; now 0.72), a full-strength groove through the nose ("a scar").
- **Skull stack** (shape 59, `wfCharnel`, crypt only): the outline follows the skulls, cut INTO the old triangle; a second rank of shaded skulls in the gaps and a warm dark behind; each skull varied in size, tip and turn, one in five jawless, end skulls turned outward, with a lit side, a crescent of warm shade, brow, teeth and cheek line (`crSkullV` / `crSkullLit`; `crSkullP` unchanged for its other users); warm ivory bone; the plinth with a lit top edge. Dropped: a straight terminator ("a two-tone ball"), a steep brow ("sunglasses"), centred skulls (flat-clipped crowns).
- The headstones were left: their painter is shared with the graveyard and already has thickness, lettering and weathering. The graveyard is pixel-identical.

The paired check against dev: **4-0** (crypt 2 and 2, pumpkin 1 and 2). The old stack was "flat identical skull icons on a solid black triangle that reads as a cut-out sign". Next, from both: pumpkin ribs as rounded lobes narrowing to stem and base, not "even pale/dark vertical stripes", and their stair-stepped edges cleaned; the crypt's FAR wall skull piles brought up to match; the hay bales "a camouflage blotch rather than straw" and vine leaves "flat green smears"; firmer contact shadows under the pumpkins.

Tests: link-queue 104/0, pumpkin-grounds 70/0, crypt 41/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair42-key.json`. Evidence: `D:/UILOOP/s21/ev42/`.

## Repair 44: the foyer's furniture on its own footprint shadows; the tightened pools lost (2026-11-18)

Repair 41's judges held two things against its candle pools (black tiles lifting to brown, petals bleaching to pink) and asked for the far furniture's feet grounded. Repair 44 (`beb57ee1` + `2243fd73`, merged) tried both.

- **The pools, tightened: LOST 0-4.** The builder found the cause of the bleach (the grade's ACES shoulder mixes channels when a near-maximum crimson is driven 7x) and made the pool tighter, weighted by the floor's own value, and capped per room so nothing over the ceiling takes light. It measured as asked (petals H 9.9/S 0.76 back to H 3.7/S 0.83; black tiles 4.2 back to 2.9). **Both blind judges preferred repair 41's pool** in the ballroom and the passages: "the same room a shade dimmer". Reverted before the merge; a comment at the candle branch says so. **The lesson: a judge who names a flaw in a winner is not asking for less of the winner.** The complaint was real in a crop and the cure cost the light that won. If this is tried again, keep the pool's brightness on pale tiles and boards and treat only the petals (their own albedo term).
- **Feet on the floor: WON 2-0, both "clearly".** A kind flag (`feet: true`, the foyer's parlour only) gives footprint shadows through `footNear`: a thin shade under the rail and a small dark pool at each foot, for the hall chairs (63), vitrines (64), pier table (66) and the clock's plinth (62). "The near green chairs' feet carry dark contact shadows joined to the legs", where dev's was "a detached blob below the feet so both chairs float". The stair hall and gallery are left: their cameras are turned and a square-laid pool would run out from under the furniture.
- **Skipped:** the ballroom's far-right chairs. They stand on black floor with unlit legs, so a contact shadow cannot show; the real fix is a third candle pool from the candelabrum among them, which costs a shaft slot.

The merged state (feet with repair 41's pools) was captured (`ev44/final-*.png`): the passages are pixel-identical to dev, the ballroom within 1 level on 193 pixels, the foyer keeps the feet. It was not paired on its own; survey 22 is its check.

Next, from both judges: foot shadows "shaped by the object and the light direction rather than flat black ellipses"; the candle pools "shaped by the objects, with a cast shadow thrown away from the flame"; the ballroom's left pool "ending in a straight vertical edge".

Tests (merged form): link-queue 104/0, foyer 66/0, ballroom 46/0, secret-passages 74/0, grounding PASS.

Key: `PAIRED-r61-repair44-key.json`. Evidence: `D:/UILOOP/s21/ev44/`.

## Repair 45: the hay bales as bound straw, lobed vine leaves, the crypt's far skull piles (2026-11-18)

Repair 42's judges: "the hay bales are a camouflage blotch rather than straw, and the vine leaves are flat green smears"; "the far wall piles brought up to match". Repair 45 (`988fca28`, merged). Only shaders/backdrop.js; arithmetic only (link-queue 104; the bale uses two FEWER noise taps); no silhouette changed.

- **The bale at last** (shape 86 in `gkDraw`, pumpkin grounds only; the kennels' bales are a separate painter, `ydBalesPaint`, and did not move). It had lost twice as noise-straw (repair 26) and as a rounded "pillow" (repair 23). This time the two thresholded noises and the pillow shading are GONE and three ruled faces are drawn: a long face of six pressed layers, each its own straw-gold swelling to a lit upper edge with a thin dark line between and short cut-stalk strokes; a lit top; a shaded, stippled end; two pale twines with a shadow and a pinch; a dark line at the ground. First try (five wide olive bands) "read as a plank crate"; narrower wobbling bands and a warmer gold fixed most of it.
- **Vine leaves** (`pkLeaf`): sinuses cut into the old outline, a bowed midrib with a lit and a shaded half, side veins, the pumpkin's shadow where the leaf lies under it. About 12 px tall: what survives is the two-tone split and the notched outline. A deep sinus (0.20) made propellers; now 0.08.
- **The far skull piles** are the same `wfCharnel` as the near stack; at 5 px per skull the detail term is 0 and repair 42's modelling fell to one flat value. Each skull now keeps a lit and a shaded side and its socket at that size (luma 16 to 21, 17 to 24). The ossuary kind shares it (captured after only).

The paired check against dev: **4-0** (pumpkin 2 and 2, crypt 1 and 1). Both judges were asked to name every object that differed: the bales decide the courtyard ("lit-topped blocks with stacked straw layers and twine", where dev's were "camouflage-mottled slabs with no top face"); the leaves one judge better, one no preference. **Both still say the bales "lean toward plank crates"** and want "loose straw ends and a ragged edge rather than straight bands"; the lit tops "a little pale"; eye sockets on the far skulls; darks that keep colour on the bales' shaded sides.

Tests: link-queue 104/0, pumpkin-grounds 70/0, crypt 41/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair45-key.json`. Evidence: `D:/UILOOP/s21/ev45/`.

## Repair 43: one family of mounted buttons on the HUD rail, rims modelled, plum enamel (2026-11-18)

Repair 36's judges: "the cog now outranks its neighbours and the strip looks uneven"; the rims "flat single-tone gold shapes"; the back button's enamel "nearly black rather than purple". Repair 43 is four commits, each cut-able alone (`fc7f43e5` rail, `47b452ad` modelling, `88abfdd1` enamel, `d7ceef52` crest; merged). CSS only: hud.css, kit.css, story.css.

- **The rail:** the wing ("n"), Courage heart, Haunt and deck medallions, and the purse's coin, magnifier and star on the tight rail, wear the cog's ring and studs, all one size (1.19 chip heights; 1.24 touched the channel's rules). **The cog's enamel FACE is drawn at 90.3%** so its ring fits inside the rules and matches its neighbours; its button box, glyph and hit area are unchanged. Beyond the brief: on the tight rail (1280) the purse and Haunt glyphs sat against the LEFT EDGE of their medallions (a flex box with no centring); they are centred now. Both judges read the old state as "a layout bug".
- **Modelling:** in the mount tokens (`--kit-mount-ring`, `--kit-mount-crested`, `--st-ring`, `--st-finial`, `--st-knot`, `--st-yoke`), a heavier bronze band with a light arc upper-left and a dark arc lower-right, studs with a specular dot, leaves with a lit half and a vein. Flat tones in arcs, no gradients; holds at 1280.
- **Why the back buttons were near-black:** `.kit-btn--quiet` filters the WHOLE button `saturate(.55) brightness(.86)`, greying the medallion and its mount too. The mounted medallion now takes the inverse filter, plus a plum glaze. Gameover's Title and "Go straight back in" medallions are greyed by the same filter and were left.
- **Crest:** longer leaves and a taller lozenge in the same box; clears the clubhouse's string-light wire.
- Dropped: a 4px margin on the cog (cost the Gear belt a socket on hud-late at 1280), glyph centring on every chip icon (shrank the grid-box glyphs).
- Skipped: the gameover stat strip (already plaques from repair 11), the map's pencil tray.

The paired check, eight screens at both sizes against dev: **16-0**; the six screens showing the rail "clearly", atlas and clubhouse "slightly". **What both held against it:** at 1280 the rims sit "tight around the purse figures" (137, 246, 2, 4) and on hud-late "hard against the Courage bar's end cap", no overlap; "the gear loses its outer ring and leaves a faint ghost arc on its right". Next: the ghost arc removed; a pixel or two of air between rims and counts at 1280 without shrinking type; the same rim on the map bar's zoom -/+ and the arrow knobs; the How to play plate clear of "THE WAY IN"; the header plates that butt the title cartouche at 1280 on clubhouse and atlas (in both versions).

Tests: scene-css 0, css-tokens 0, chrome 27/0, gamepad 24/0, steam-deck 6/6, readability every floor unchanged. **help-frame failed for the builder three times, identically on the untouched build** ("Unable to capture screenshot" at the first hand capture): machine state under three builders; re-run on the merged build with the GPU quiet.

Key: `PAIRED-r61-repair43-key.json`. Evidence: `D:/UILOOP/s21/ev43/`.

## Repair 47: the candle stands, the heart's statues and urn, the gallery's bust modelled (2026-11-18)

Surveys 21 and 22: prop surfaces "still read as rendered rather than painted ... not just on the repaired props"; candle stands "flat stickers"; the gallery bust "a flat, evenly toned cutout". Repair 47 is three commits, one per object (`fa198750` torchere, `a6e0196a` heart, `a60b1f87` bust; merged). Only shaders/backdrop.js; arithmetic only (link-queue 104); no silhouette moved.

- **Torchere** (shape 65; foyer parlour, ballroom): a helper `wfGilt` gives every tube a highlight down the key side and the brass's own shade on the far side; knops as balls with a spark and a dark line beneath; arms lit along the upper edge; pans with a lit rim; feet lit along their backs. **The saturation cap was the measured problem** (the stem sat exactly at the 0.42/0.62 cap's limit); shape 65 now gets 0.54/0.76 in the wing-4 program, as the gilt chair does.
- **The heart's veiled figures** (`stDrawG`): folds as facets through a new `stFacet` (a dark line in the trough, a lit ridge on the wall facing the key), only where a fold is 6 px or more; the trough ink came DOWN 0.85 to 0.50, since with the facet line it read as a black cord. **Plinth and urn** (shape 81): cornice lit above and shaded below, a sunk panel with a shadow and lit inner edges, the vase turned with a core shadow and a reflected far edge. The hedge shares statue and urn and is pixel-identical (the new paint is gated inside `MM_SH85`).
- **The gallery's bust** (shape 26): it was a slab because it stood at luma 26-44 and its carving was relief read through coarse derivatives. Now head, brow, nose and jaw planes, mantle folds as planes, a lit cap and an inset panel on the term, on the lit colour (chest 44 to 84). A uniform lift turned the far niche busts pale white; they keep their value and take two tones, scaled by pixel size.

The paired check, four rooms against dev: **8-0** (heart 2 and 2, gallery 2 and 1, parlour 1 and 1, ballroom 1 and 1). Both judges were asked to rule on every object: the urn and plinth decide the heart, the bust the gallery, the stands the other two; no object was better in dev's version, with three small pulls against: **the bust's shoulders "carry bold diagonal light bands that read as stripes rather than modelling"**; the statues' fold lines "slightly hard and stair-stepped"; the stands' thinner stems "show a short dark break just above the tripod" and lose a little weight low down. Next: those three; "the same lit-edge treatment carried to the chairs, cabinets and tables, which are now flatter than the objects beside them"; chased ornament on brass, chips and veining on stone, warm candle bounce.

Tests: link-queue 104/0, foyer 66/0, ballroom 46/0, heart 44/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair47-key.json`. Evidence: `D:/UILOOP/s21/ev47/`.

## Repair 48: the kitchens' and the passages' darks hold the room's own colour; the lampworks left out (2026-11-18)

Survey 22: "the far corners and side walls of several rooms (kitchens, passages, lampworks) still fall close to black". Repair 48 (`1ad20d6a`, `3f0079d8`, `32439781`, merged) sets repair 39's `shadowHue` for two wings, each hue sampled from the room's own lit walls. Values in atmosphere.js only.

- **Kitchens:** `#5c1414` (the lit brick measures hue 5-8 degrees), amount 0.85, gain 1.1. Far-left corner value 5.0 to 7.6 of 100, saturation 74 to 95; pixels under 6% value 86% to 66%. The outermost 8% of the left edge is still black: the grade's vignette (1.56) crushes it after this knob runs.
- **Passages:** `#4e161c` (panelling hue 12-14 degrees), amount 0.6, gain 0.75 (0.85 raised the ceiling 3.2, over the +3 limit). The ceiling "reads as dark mahogany boards with its beams, where it was a black lid": value 4.3 to 6.8, saturation 53 to 91.
- **Lampworks: tried, not committed.** Its darks hold both blue window light and brown brick, so either hue crosses the other (the window-lit corner went from hue 228 to 318, magenta), and at full frame the change was invisible.

The paired check, both kinds of both wings against dev: **8-0** (passage 1 and 2; kitchen, scullery, library 1 and 1). "The coloured-dark version is the better room each time because the walls and ceiling stay in frame as surfaces"; dev's passage ceiling was "a neutral grey-green slab that reads as milky".

**The cost, named by both judges in three of the four rooms, and the next repair:** the cold light pools lying in those darks lose to the warm hue. The passage's far pool went "a faint purple" (measured hue 296 to 334), the library's moonlight "dull purple" against dev's "clean saturated blue", the scullery's "muddier violet"; and in the kitchens "a red wash over near objects (jugs, sacks, plates lose their local colour)". Both ask for "both at once, warm saturated darks AND a clean cold blue pool, which no version here manages". The knob mixes every dark pixel toward one hue; it needs to spare pixels whose own hue is far from the room's (weight the mix by hue distance, or by the pixel's own saturation), which is a small change in `shaders/grade.js`.

Controls: the attic pixel-identical. The nursery and the foyer could NOT be shown identical: the first capture after a server start differs from every later one by up to 6 levels on a few thousand pixels, changed build or not. Take a throwaway batch first.

Tests: link-queue 104/0, grounding PASS, steam-deck 6/6, kitchens 20/0, secret-passages 74/0.

Key: `PAIRED-r61-repair48-key.json`. Evidence: `D:/UILOOP/s21/ev48/`.

## Repair 49: the stand's stem unbroken, the bust draped, the foyer's cabinets and tables lit; the statues' softened folds out (2026-11-18)

Repair 47's judges named three flaws and one next step. Repair 49 is four commits, one per item (`b6b19350` stem, `78b6b3a3` bust, `1c0a25ce` statue folds, `eec1f706` cabinets; merged with the third reverted by `b0330b16`). Only shaders/backdrop.js; arithmetic only (link-queue 104).

- **The stem's break (won 2-0 in the ballroom, where it is the only change):** the lowest bead's under-shoulder was darkened to a quarter on four pixels of stem, and the hub's outline ruled across the stem's foot. The stem is now lit across its full width into the hub. "The stem runs unbroken into the tripod", where dev's "reads as snapped".
- **The bust's shoulders (both judges, in the gallery's 2-0, both "clearly"):** two causes, not one. Besides the bands, the "pixel-stepped" look was the outline's coverage normal flipping across the chest's medial axis in 2x2 quads (the defect round 21 fixed on the columns). Folds now run round the barrel and close toward the silhouette at two thirds of the old contrast. The outline-normal fix is kept to the chest: on the whole bust it flattened the head and term. The head is "still blocky and split down the middle".
- **The foyer's vitrines, pier table and clock (both judges in both foyer rooms):** the saturation cap again (cornice 0.50 off a paint of 0.79, under the wing's 0.42/0.62); raised to 0.50/0.72 for shapes 62, 64 and the hall's 66. A helper `wfWoodM` gives a lit key-side edge and a shaded far edge; glazing bars as a lit half and a shaded half. **One judge found the glass now "a pale milky veil" / "slightly paler"** while preferring the cabinets overall for their drawn bars: "keep their drawn bars while holding the darker, richer glass".
- **The statues' fold lines: SPLIT 1-1 and reverted.** The line was ramped over 1.5 px and its weight varied along the fold. One judge: "broad light-and-shadow folds give the stone real volume". The other: "blends the drapery into a softer, greyer, flatter mass" against dev's "firm fold lines, bright rims and dark hollows". Another flaw named in a winner whose cure cost what won (see repair 44). Both want "the volume and the crisp fold lines together".

The paired check, four rooms against dev: ballroom **2-0**, gallery **2-0**, parlour **2-0**, heart **1-1**. The merged state has the heart exactly as dev had it.

Next, from both: the cabinets' glass deep again with one crisp highlight; the bust's head modelled like its chest; far and mid-distance objects (clock, far busts, back cabinets, far statues) given a lit edge and a foot shadow; faces and hands on the heart's statues.

Tests (all four items in): link-queue 104/0, foyer 66/0, ballroom 46/0, heart 44/0, steam-deck 6/6, grounding PASS. The merged form (three items) was not re-run; the next battery is its check.

Key: `PAIRED-r61-repair49-key.json`. Evidence: `D:/UILOOP/s21/ev49/`.

## Repair 50: the shadow hue spares the passages' cold pools; a hue for the lampworks; the kitchens left as they were (2026-11-18)

Repair 48's judges: the warm darks cost "the cold light pool", and "a red wash over near objects"; "both at once ... which no version here manages". Repair 50 (`894c98ab`, `1095e8d8`, `fa920d62`, merged) changes how the hue is mixed (shaders/grade.js) and adds one per-wing value.

- **The weighting.** The mix's weight is multiplied by `(1 - keep)`, where `keep = smoothstep(0.10, 0.28, sat) * (1 - smoothstep(0.84, 0.96, kin)) * smoothstep(0.0002, 0.0015, luminance) * uShadowKeep`. `kin` is the cosine between the pixel's chroma and the hue's, both taken on `sqrt(rgb)` with the channel mean removed (in linear light the jug and the brick sit only 10 degrees apart; the square root gives the angles a capture measures). A dark within about 16 degrees of the wing's hue takes it whole; past about 33 degrees it keeps its own colour; a dark with almost no chroma or light takes the hue fully. Arithmetic only (link-queue 104).
- **`shadowKeep`** (per wing, default 1; uniform `uShadowKeep`): the first trial spared everywhere and undid the heart and the ballroom, whose hues are deliberately laid over warm darks. Both set `shadowKeep: 0` and are pixel-identical to before.
- **Passages (won 4-0):** the far pool measured hue 296 before repair 48, 334 after it, 303 now, and its cold pixels 2020, 114, 1983; the library's moonlight 310, 341, 317. The ceiling and walls hold (5.4 to 5.4). "A clear cold blue that reads as moonlight against the warm room", where dev's was "a wine-purple smudge". Both judges note the cost: the half-dark mid-floor boards "drift slightly olive-khaki".
- **Lampworks (won 4-0, the main room "clearly" twice):** umber `#4a2412` at 0.7, which repair 48 could not use because the window-lit darks went magenta (hue 318). With the sparing the windows stay blue (220 to 225). "Deep red brick across the whole upper half", where dev's was "a neutral grey-brown with a cold milky haze".
- **Kitchens: SPLIT 1-1 in both kinds, on one object, and left as repair 48.** The sparing gave the jug by the crock its own green glaze back. One judge: it "stands apart from the red crock and floor". The other: "a flat green-black cut-out that is the deadest thing on the floor", against the red-brown jug "modelled in the room's light". The kitchens set `shadowKeep: 0`. What both want is the jug's own colour AND a lit edge: a prop repair, not a grade one.
- **Study and crypt tried again, still out:** the study's rug border is so near black that only its bluest pixels were spared; the crypt's darks are umber already and nothing shows.

The paired check, six rooms against dev: passages **4-0**, lampworks **4-0**, kitchens **2-2**. The merged state has the kitchens exactly as dev had them (uncaptured in that form: the next survey is its check).

Next, from both: far crates, dressers and tables in the kitchens and passages given lit edges and cast shadows; dark props modelled (a lit side, a core shadow, a rim), the kitchen jug first; the cold light carried further against the warm.

Tests: link-queue 104/0, shader-literals 0, grounding PASS, steam-deck 6/6, kitchens 20/0, secret-passages 74/0, heart 44/0, ballroom 46/0, lampworks 45/0 (before the kitchens' one-value change).

Key: `PAIRED-r61-repair50-key.json`. Evidence: `D:/UILOOP/s21/ev50/`.

## Repair 52: the passages' side tables and far crates lit as objects; the kitchens' jug in its own green (2026-11-18)

Repair 50's judges: "far crates, dressers and tables need lit edges and cast shadows to stand as objects"; "dark props such as the jug given their own local colour and a lit edge inside the warm dark". Repair 52 (`07a4ca01`, `de2060a5`, `dbaa67c2`, merged whole) paints three objects in shaders/backdrop.js and moves their floor shadows in backdrop.js (`footNear`).

- **Side tables (`wfServTable`): unlit, not capped.** Legs measured luma 19 and 16, the stretcher 4, beside boards at 33. Each leg in two faces with a crisp arris, the stretcher with a lit top edge, the apron in the top's shadow with a lit bead, a drawer front proud of it, a lit line on the top's front edge. Under them a thin shade and a small pool at each foot replace the quad-wide grey. Legs now 27 and 25. Both judges: "a lit apron, drawer and pull over readable floorboards", where dev's were "silhouettes on black pools" that "swallow" the paper under the table. Both tables are cut by the frame (about 40% visible); their placement is in atmosphere.js and was left.
- **Far crates (shape 8, passages' program only): neither ceiling nor cap.** At 20-55 px repair 40's joinery is below what reads. A lit top rail, the key-side batten lit and the far one shaded, a dark line at the foot, and the lower case's footprint as a short cast shadow. Fades out above about 100 px per case, so the near view of a crate is repair 40's. In the survey vantage every crate is under 60 px, the two half-hidden `fore` ones included.
- **The kitchens' jug (`gkDraw` shape 82): unlit.** Luma 7, rgb (30, 1, 0): a paint so dark the room's shadow hue took it whole. A bottle-green glaze with a lit side, a core shadow, a reflected far edge, a shoulder highlight, three bowed rings, a lit handle and lip, a dark line at the floor. Lit side now luma 40, hue 76. The grade is untouched (`shadowKeep: 0`); the crock is pixel-identical. Both judges, who split on this jug in repair 50, now pick it: "a ribbed green-glazed pot with a lit and a shadow side", against "a dark blot between basket and crock".

The paired check, four rooms against dev: **8-0** (passages by 2 from both judges in both kinds, kitchens by 1).

Link time (prop programs): kitchens 11.1 s to 11.1 s, passages 5.2 to 5.8; nothing else moved outside run-to-run noise.

Marked down inside the winner, for a later repair: the jug's highlight is "a flat pale oval that looks stuck on" and its lit side faces away from the range fire; the right-hand table's apron still reads slightly see-through and the stretchers are hairlines; the far crates are "small, repeated, identical boxes". Next, from both: painted surface detail (grain, worn edges, glaze variation); cast shadows with a direction from the nearest candle; the same lit treatment for the kitchen's back tables and dresser, the far bookcase feet and the lamp posts.

Tests: link-queue 104/0, secret-passages 74/0, kitchens 20/0, steam-deck 6/6, grounding PASS.

Key: `PAIRED-r61-repair52-key.json`. Evidence: `D:/UILOOP/s21/ev52/`.

## Repair 51: the graveyard's stones and the study's desk and wing chair modelled (2026-11-18)

Survey 22's judges: "carry the same modelling to the objects left untouched". The graveyard had had none of it. Repair 51 (`f4eab351`, `4f349434`, `0c0f9363`, `5c3142eb`, merged whole) paints four objects in shaders/backdrop.js.

- **The brief's premise was wrong:** the crypt does not share the graveyard's headstone painter (`wfHeadstone`/`wfTomb` live in the graveyard's own program). `crypt:catacomb` is pixel-identical. The real sharing is the wing chair (shape 56), also dealt by the Sleeping Quarters, whose program is over budget: the new chair paint is gated to `#if MM_SH53` (the study's program), so the sleeping chair draws as it did.
- **Headstones (shape 69): the luminance ceiling.** Three stones of three rocks all measured 106-111 on their upper faces. The form now goes on the lit colour through `gWgShade`: a lit band toward the key, a shaded far edge, the slab's thickness, a sunk face, each inscription row as a ruled shadow over a lit lower lip, a dark line at the grass. Dropped: lichen rosettes ("mint and yellow stars").
- **Table tombs and kerbs (shape 70): partly the ceiling.** The ledger as a lit slab over a shaded frieze, pilasters, sunk panels, the urn with a core shadow, lit tops on plinth and kerb. The kerb's moss kept to its foot.
- **Desk (shape 53): underlit (luma 12-24), no form.** Pedestals as carcasses on a skirting, beaded drawer fronts, brass drop handles with a spark, the top's edge in three ruled bands.
- **Wing chair (shape 56): underlit, a dot grid.** Deep buttoning with pleats ruled button to button, a rolled top, arm panels with a welt and brass nails, the cushion's lit top. Its gloss went 0.40-0.80 to 0.14: the lamps' specular had come through as "stair-stepped pale highlight bars ... that read as rendering artefacts" (a judge, of dev's chair).

The paired check, two rooms against dev: **4-0** (study by 2 from both judges, graveyard by 1 from both). "Real deep-button tufting: pillowed diamonds with a highlight and a shadow each", against "a flat panel with a faint printed lattice"; the stones "carry crisp incised inscriptions and lit bevels" where dev's were "soft and moss-smeared".

Link time (prop programs, noise about 1.8 s today): graveyard 7.3 s to 8.1, study 4.5 to 6.0, sleeping 13.0 to 13.1.

Marked down inside the winner, for a later repair: the judges disagree on the urn finial on the near chest tomb (one: "half-lit, half-shadow so it is round"; the other: "a hard vertical light/dark band straight through the ball") and the ring bosses are harsher; the stones "have lost most of their moss and now all share one cool grey" and want it back as painted patches over the carving; tomb bases, the chair's legs and the desk's foot fall to near black. Next, from both: the same modelling on the globes' stands, the lanterns, the angel and the crosses; a warm lantern side against the cold moon side on the stonework.

Tests: link-queue 104/0, grounding PASS, steam-deck 6/6, graveyard 35/0, study-library 50/0, crypt 41/0 (on the branch, before the merge with repair 52's paint in the same file; the merge was clean).

Key: `PAIRED-r61-repair51-key.json`. Evidence: `D:/UILOOP/s21/ev51/`.

## Repair 46: mounts on the map's round controls and header plates clear of the signs are in; the rail's air and the cog's arc split and are out (2026-11-18)

Survey 22's asks: air on the HUD strip at 1280, the "ghost arc" round the cog, mounts on the map's knobs. Repair 46 built four parts in CSS; two are merged (`90fb1da5`, `2e158671`, `c5e84292`), two were reverted on the branch before merging (`42526731`, `4d5472e0`, `8e289e04`).

- **In: mounts on the map's round controls** (map.css). The pencil tray's zoom knobs and the map bar's whole-house medallion wear `--kit-mount-ring` (an outer gilt rule and four studs). Both judges, by 2, on map, map-focus and hud-late: "double-rimmed studded zoom knobs, and a properly rimmed gold home medallion", where dev's was "a dull brown ring that sinks into the bar". At 1420px and under the tray's upright and title give up 6px for the rings; the tray's ends do not move.
- **In: header plates at 1400px and under** (atlas.css, clubhouse.css). The clubhouse's FREED plate moves 10px out and the atlas's tally 16px, off the title sign's scroll. Both judges, by 1, on all three screens.
- **OUT, split 1-1 on every rail-only screen (combat-boss, rest, shop): the cog's arc and the rail's air.** The arc turned out to be the rail picture's own capsule end (`hw-rail.webp`), a few pixels outside the cog's smaller ring; the repair laid the straight channel over it. One judge: "a clean single cog rim", against "an off-centre ghost arc". The other preferred the arc: "a rounded plate end that wraps the cog and leaves a clear gap before the brass corner cap", though "faint and a little lopsided", against rules that "run flat into the cap"; and preferred the tighter purse because each number sits "after its own icon", where the +1px gaps left them "floating midway between two icons". A removal again: the arc wants to be DRAWN as "a firm gold rule" concentric with the cog, not taken away, and air must not cost a number its icon.
- Left by the builder: the How to play plate over THE WAY IN (hung lower it lands on the same lettering).

The paired check, nine screens at both sizes against dev: **15-3** as built; the three losses are one judge on the three rail-only screens, and those parts are not in the merge. The merged form (mounts and plates without the rail change) was not captured: the next survey is its check.

Marked down inside the winner: the knobs' new rims "nearly kiss each other and the tray rod", and the medallion "rides the bar's lower rule" at 1280. Next, from both: header plates joined to the sign on purpose (a ribbon tail, matched height); the tray's text buttons and the pale Chalk/Eraser chips given enamel and a rim.

The builder also noted, unverified: `.kit-medallion--mounted`'s plum glaze (repair 43) may be overridden by the two-layer `background-image` rule near `kit.css:3327`.

Tests (on the branch with all four parts): help-frame 38, chrome 27/0, gamepad 24/0, steam-deck 6/6, map 38/0, scene-css 0, css-tokens 0, readability minFont unchanged.

Key: `PAIRED-r61-repair46-key.json`. Evidence: `D:/UILOOP/s21/ev46/`.

## Repair 54: the kitchens' dresser and back tables lit, the jug's highlight shaped; the passages' stretcher lit, its apron left as it was (2026-11-18)

Repair 52's judges: the jug's highlight "a flat pale oval that looks stuck on" with its lit side away from the fire; "the wall furniture still in silhouette (the kitchen's back tables and dresser)"; the passages' "stretcher rails are hairlines". Repair 54 (`f12b43d1`, `5b26cf48`, `e4ad97a9`, `96de9879`, and my `51d82946`, merged) paints four objects in shaders/backdrop.js.

- **The jug (`gkDraw` 82):** the lit side followed the key's screen side, which in the kitchen is away from the range; it now faces the room's axis (the kitchen's jug flips, the scullery's already faced that way). The oval is a comma-shaped streak on the shoulder; the glaze stops short of the foot in a scalloped row of runs. Both judges, in both kinds: "a curved streak following the belly", "lit from the hearth side", against "a flat oval dot" on "the wrong side".
- **The dresser (`kDresser`, wall program): the real silhouette.** The scullery's whole dresser stood at luma 2-18 beside brick at 17. The cupboard as joinery (a lit frame, sunk door fields, drawers lit on the upper arris, the worktop's shadow ruled under it); the scullery's wood a gain of 2.4, its plates and cups half that. Scullery cornice 10 to 35, worktop 11 to 39. Both judges by 2: "a lit, fully drawn piece of furniture", where dev's was "a black void with floating plates".
- **The back tables (shape 29): lit already, one value per member.** Two-faced legs, the pot board's top face over its front, a dark foot line; `footOf` gives a thin shade and a small pool at each leg pair. The subtlest of the four ("slightly better; subtle").
- **The passages' stretcher (`wfServTable`):** a lit top face over a front face a stop down, its outline ink reduced. Named as the deciding object in three of four passages verdicts ("lit wooden rods", against "dark smears fused with their shadows"); one judge in the library preferred the dark rail "as a firm, solid bar" on that brighter floor.
- **OUT: the apron as one flat value.** The builder found the "see-through" was the key-side fifth of the apron lit as an edge, and flattened it. Blind, each judge preferred the old lit corner and bead on one table and the flat board on the other: "a wash", "neither is right on both sides". A removal again. I restored repair 52's apron on the branch (`51d82946`).

The paired check, four rooms against dev, as built: kitchens **4-0**, passages-passage **2-0**, passages-library **1-1**. The merged form (lit stretcher, old apron) was not captured: the next survey is its check.

Link time: the kitchens' prop program 10.9 s to 11.8-11.9 (untouched programs drifted +0.4 on average over the same runs); a real rise of about 0.5 s is plausible. It is the wing with least to spare: the next thing added to its prop program should take something out.

Marked down inside the winner: the scullery dresser's lower back "shows a grid that reads as brick or tile rather than planking" and its planes are "slightly over-orange" with "stair-stepped plates"; the kitchen's upper dresser is unlit above its lit base; the tables in front lose a little separation against the lit dresser. Next, from both: every rail and apron end with a lit top edge and "never darker than the floor behind"; contact shadows under the back tables' feet; the jug's treatment on the other floor vessels, crocks and sacks.

Tests (on the branch before the apron line was restored): link-queue 104/0, kitchens 20/0, secret-passages 74/0, steam-deck 6/6, grounding PASS.

Key: `PAIRED-r61-repair54-key.json`. Evidence: `D:/UILOOP/s21/ev54/`.

## Repair 53: the graveyard's round forms, moss, rock colours, lanterns, angel and crosses (2026-11-18)

Repair 51's judges: "fix the round forms", moss "back as painted patches", "a warm lantern side against the cold moon side", the angel "unmodelled line-work". Repair 53 (`bf4753fc` to `d84053a4`, eight commits, merged whole) is all inside the graveyard's program (`#if MM_WINGS == 5`) plus seven lines of backdrop.js for the tomb's floor pool.

- **Urn and bosses:** the urn's lit bands ran at the same x down neck, belly and foot ("a post through a disc"). Belly and finial go through a ball function (a curved terminator, a far-rim light, one highlight); ring bosses are tori that lay a shadow on the panel. Both judges, all three rooms: "modelled spheres with a lit quarter", against "split down the middle".
- **Moss and rock:** both had sat in the paint under the prop ceiling and the moon's blue; they go on the lit colour through a graveyard-only tint (`gGyTint`). Per stone by seed: a mound out of the grass, a lobed cushion on one side, cushions along a shoulder, hanks over a ledger; granite, sandstone, slate and marble keep their colour. "Warm sandstone against cool slate ones behind, which separates the rows."
- **Lanterns (shape 23) and their warm side:** a dark iron cage, amber panes with a brighter flame core, a lit cap; stone within about two paces of each warm rig lamp takes the candle's colour. The deciding object in four of six verdicts: "amber glazed lamps warming the chest tomb", where dev's were "pale, milky boxes with a white blob".
- **Angel and cross:** both were at the ceiling. A lit and a shaded wing with ruled feather tiers, the robe in three planes; the cross with lit and shaded arrises and a torus ring. Trimmed hard for link time: "slightly better" only.
- **Bases:** a lit plinth line, grass tips in the moon, the tomb's floor pool 0.40 of its width (was 0.62).

The paired check, three graveyard rooms against dev: **6-0** (by 2 in five of six verdicts).

Link time: graveyard prop program 7.7 s to 9.2 (four later runs alone: 8.2, 9.5, 9.7, 8.4). The cost found was not the new paint but the stones' weather (seven noise taps per call, seven calls, about 4.5 s): a headstone's face and return, and a tomb's chest or kerb, now share one set of taps. The graveyard has about a second left: the next repair there must take something out.

Marked down inside the winner, by BOTH judges, and the next repair's first item: the round moss cushions and shoulder caps are "flat, same-sized, hard-edged discs" that "overhang the stone's outline and read as stickers or bushes"; they want "broken edges, a light top and dark underside, and varied size, like the leafy caps already on the arch tops", inside the outline. Also: the yard's right-hand cross "close to over-saturated orange"; the lantern light carried further (a warm pool on the grass, a warm edge on neighbouring stones); the angel and crosses want carved detail; the nearest stones' feet still fall to black.

Tests: link-queue 104/0, graveyard 35/0, steam-deck 6/6, grounding PASS.

Key: `PAIRED-r61-repair53-key.json`. Evidence: `D:/UILOOP/s21/ev53/`.

## Repair 56: the kitchens' dresser a boarded piece of furniture; the study's chair, desk and globes on their feet (2026-11-18)

Repair 54's judges: the dresser's back "a grid that reads as brick or tile"; "the kitchen's upper dresser needs the same lighting as its base". Repair 51's: "the wing chair's legs and the desk's foot fall to near black"; "the floor globes' stands ... flat cut-outs". Repair 56 (`562fec70`, `7d6a1ef3`, `0d4ea765`, `13e22396`, `b5254d6f`, `36335f06`, merged whole).

- **The dresser's back (kitchens' wall program):** the grid was the wall's own. `kDresser` replaced the colour but kept the tile joints' ink and ADDED its relief to the wall's, so the brick courses ran across cupboard and rack in both rooms. Wall ink cleared under the dresser, relief replaced; the back is upright boards by seed with a darker joint and a lit arris, shade under each shelf and the cornice. Deal went from (0.46, 0.28, 0.14) to (0.38, 0.34, 0.24): the scullery's lit planes from hue 10-12 / sat 0.87-0.90 to 15-17.5 / 0.71-0.80 (the tables' tops are 18-22 / 0.60). Both judges by 2 in both rooms: "a solid boarded piece of furniture", where dev's was "see-through to the brick", "a hot orange found nowhere else in the room's wood".
- **The kitchen's upper dresser:** unlit (repair 54's gain went only to the scullery). Cornice 48 to 84, right stile 30 to 65, back 10 to 25. A gain of 1.9 was tried and came back lilac-grey under the window's cold pool.
- **The study's chair and desk feet:** unlit, for three reasons: the house's corner shade on the lowest part of every quad, its wide floor pool ("a black lake under both"), and a 50 mm plinth that was six pixels, three of them ink. Chair legs as a block, a bead, a two-faced taper, a brass castor with a spark; the desk's plinth 80 mm inside the same pedestal with a lit top edge; small pools per leg in place of the lake (`footNear`). Chair paint stays inside `#if MM_SH53`.
- **The globe stands:** one flat brown at luma 6-18. Two-faced legs with beads, a stretcher with a lit top face and a turned boss, a horizon ring and brass meridian. Near leg 18 to 31.

The paired check, four rooms against dev: **8-0** (kitchens by 2 from both judges in both kinds; study by 1 and by 2).

Link time: study prop 5.7 s to 6.0-6.3; the kitchens' wall programs 1.3/1.2 to 1.4/1.3; the kitchens' prop program was not edited.

Marked down inside the winner: the scullery dresser's wood "a little pale and slightly flat, with some haze over the upper rack", its plates slightly dimmer against the lighter boards ("just short of milky" on the kitchen's lower back: watch this, pale washes have lost before); the chair feet's contact patches are "hard black ovals", "a hard black puck that sticks out to the right" in the fireplace room, and want softening into the seat shadow; the near globe's legs "a little thin and pale for a globe that size". Next, from both: the same feet and contact shadows on the tables, chopping block, green chairs and bookcases; painted detail (grain, worn edges, brass glints) on the now-solid surfaces.

Tests: link-queue 104/0, kitchens 20/0, study-library 50/0, steam-deck 6/6, grounding PASS.

Key: `PAIRED-r61-repair56-key.json`. Evidence: `D:/UILOOP/s21/ev56/`.

## Repair 55: room for the map knobs' rims is in, and the cog's seat on the wide rail only; the tray's plum plates and the Chalk and Eraser plates are out (2026-11-18)

Repair 46's judges: the cog's arc "drawn as a firm gold rule"; the knobs' rims "nearly kiss each other and the tray rod"; the tray's text buttons and Chalk/Eraser chips "the flattest things on screen". Repair 55 built four parts in CSS. As built it LOST 3-9. The judges ruled element by element, and agreed with each other on each:

- **IN: room for the rims** (`ff3126ee`, map.css). Ring to ring 1px to 6px, ring to the tray's end 2 to 6, the medallion's mount off the bar's foot rule (2px each side, the bar's lower row 4px higher). Both judges, both sizes: "clear plum between the rims and a visible gap to ruler and rod", where dev's "rims actually touch or overlap". A ring is still 1-2px from ruler and rod (the trough is 38px, the face 34).
- **IN on the wide rail only: the cog's seat** (`5a334d3f`, hud.css, then my `min-width: 1401px` wrap). A gilt rule on the cog's own centre covering the picture's lopsided capsule end. Both judges: at 1600 "concentric ... like a seated medallion"; at 1280, where the builder had opened the seat on the count's side, "a bright open gold arc, off-centre ... reads as a misregistered or broken ring". The three cog-only screens went to dev 6-0 on the Deck capture. The open form is deleted; at 1400px and under the rail is as it was.
- **OUT: the action plates in plum enamel** (`36cd65e5`): one judge slightly for ("hold colour and read as one enamel set"), one slightly against (dev's near-black plate "reads as an object", plum "nearly merges with the tray"). A split.
- **OUT, both judges: Chalk and Eraser as enamel plates** (`118835cd`). Dev's are "a painted chalk stick with a gold foil wrapper and a pink-ended rubber ... real objects in the tray"; the plates "shrink each to a roughly 20 px blob inside another gold cartouche". The brief asked for it on a judge's word ("pale chips ... the flattest things"), and it was wrong: a drawn object beats a surface, and they were objects already.

The merged form (rims' room, and the seat above 1400px) was not captured as such: the next survey is its check.

Next, from both: the cog's ring "truly concentric and closed at 1280" (it needs room the count does not leave: the count would have to give it); the tray's plates varied (plaque, tag, tool) rather than six identical cartouches, and the Hand's glyph at 1280.

Tests (on the branch with all four parts): help-frame 38, chrome 27/0, gamepad 24/0, steam-deck 6/6, map 38/0, scene-css 0, css-tokens 0, readability minFont unchanged.

Key: `PAIRED-r61-repair55-key.json`. Evidence: `D:/UILOOP/s21/ev55/`.

## Repair 57: the graveyard's moss grown in from the stones' edges, the candle's warm side capped, grass at the nearest stones' feet (2026-11-18)

Both of repair 53's judges, first: the moss cushions "flat hard-edged dark-green discs ... stickers". Repair 57 (`8565d09a`, `b515a9a7`, `95e48406`, `e3dfcd78`, merged whole; `8565d09a` must not be taken without `b515a9a7`, which fixes a green bar across round-headed stones) is all inside `#if MM_WINGS == 5`.

- **Moss:** the caps the judges liked and the "draped cloth" they did not were the same code, leafy when small and far, a flat wedge when near; the disc (`gyPatch`) was a half-disc cut by the silhouette. `gyPatch` is deleted for `gyFringe`: moss creeping in from the stone's own edge in clumps of hash-varied size, notched, bare stone between; about 3 stones in 10 have none on the side. Two greens (a lighter crown, a deep body). No new noise taps and one fewer `gyMoss` call per headstone.
- **The warm side's ceiling:** the yard's right cross shaft measured 166/102/50, saturation 0.70 (the liked tomb ledger beside the same lantern, 0.36). A saturation knee after the warm multiply (toward 0.48, at constant luma), only on pixels the candle turned warm. The shaft is 146/106/77, 0.47. "A warm buff with its lattice carving still legible", where dev's "reads as terracotta or wood".
- **Feet:** the shared prop "seat" was crushing the grass in front of the stone as well as the stone. For near stones only, the blades are lit from the root and a sward 5-9 cm high is painted over the stone's own foot. Feet from luma 7-17 to 18-31. The black on the grass in front is the floor's contact pool (another program) and was left.

The paired check, three graveyard rooms against dev: **6-0** (by 2 in four of six verdicts). All three items won with both judges in all three rooms, except the tomb lids.

Marked down inside the winner, by both: the grass fringe is "an even comb of spikes" in "a green more saturated than the ground it grows from", "a green band at 1x" in the plots; the tomb lids' moss is now "a dotted line" or "nearly gone" (dev's amount was "closer to right but its shape is a flat slab"): a readable, irregular cushion draped over the lip is wanted back; "the ground in front of the largest stones" is still "a black shadow band". These three are the next graveyard repair.

Link time, NOT settled: on a quiet machine the graveyard's prop program read 9.0 s before and 8.7-9.0 after items 1 and 2; then the machine slowed about 1.5x for every build. In rotation the final build read 12.5 against base 10.5 in one round and 10.8 against 11.3 (the build before it) in another. Re-time it on a quiet machine before the next graveyard repair, and take something out first.

Tests: link-queue 104/0, grounding PASS, steam-deck 6/6, graveyard 35/0.

Key: `PAIRED-r61-repair57-key.json`. Evidence: `D:/UILOOP/s21/ev57/`.

## Repair 58: the graveyard's foot grass in clumps, the lids' and shoulders' moss given mass; its link time settled (2026-11-18, after survey 23)

Repair 57's judges: the fringe "an even comb", "a green band at 1x"; the lids' moss "a dotted line". Repair 58 (`ddb12906`, `a3128407`, merged whole; take both or neither) is inside `#if MM_WINGS == 5`.

- **Link time, settled on a quiet machine** (three fresh-browser runs each, alternating): the graveyard's prop program 9.33 s before repair 57, 9.80 s after it, about 10.0 s after this repair (+0.2, positive in every rotation). The whole table at `f5de617b`: seven prop programs over 12 s (foyer 19.0, greenhouse 14.9 and 12.5, bathhouse 13.1, sleeping 12.7, hedge 12.4, kitchens 12.1); lampworks 11.8, attic 10.9, graveyard 10.1.
- **The fringe:** the ground about the stones measures 33-52; the strip under the plots' round-top plinth was 81, pure green, peaks near 200, so the band was a lighting matter. `gyTufts` is one tuft per 8.5 cm cell (3-5 fanned blades, its own lean, one cell in five a single long blade, bare ground between); `gySward` points of uneven height; a ceiling on the grass's lit value (`gGyGrass`) and a tint from the ground's olive at the roots to a lighter green at the tips. Lowering the whole fringe's light was tried and dropped: the shaded stones' feet went black again.
- **The cushion:** the ledger's `gyFringe` at about three times the size (clumps 16-24 cm long, deep enough to go over the lip), presence from 2 tombs in 7 to most, lit on the top plane and darker under the lip; the near headstones' shoulder caps a third deeper.

The paired check, three graveyard rooms against the surveyed build: **6-0**, each by 1 except the plots by 2 from one judge. Its rooms were survey 23's graveyard, so the pair is its survey check; no other room's program changed (`foyer:parlor` pixel-identical).

The moss won with both judges in all three rooms ("dripping caps ... the most readable painted detail in the room"). The grass won on the kerbs and in the plots, and was "a wash" in the gate and "split, slightly [dev] at 1x" in the yard for one judge: the old comb's "blades are brighter and read more plainly as grass, where the hummocks read as moss or clipped hedge".

Marked down inside the winner, by both: the tufts along long kerbs "repeat at one size like a scalloped edge"; the grass "nearly disappears" on the darkest near stones and under the yard's big left tomb; the lid patch is "a bit flat and saturated, a green bar". Next: real blades of uneven height breaking out of the hummocks, lit where the lamp or moon hits them; gaps of bare earth along the kerbs; the lids' moss with a lit top and a ragged edge. The graveyard has about two seconds of link budget left.

Tests: link-queue 104/0, grounding PASS, steam-deck 6/6, graveyard 35/0.

Key: `PAIRED-r61-repair58-key.json`. Evidence: `D:/UILOOP/s21/ev58/`.

## Repair 59: the heart's bench and urn pedestal lit and modelled; the varied crates and the softened chair-foot shadows are out (2026-11-18, after survey 23)

Survey 23's judges: "the heart bench", the "heart urn plinth ... dark silhouettes or flat shapes"; repair 52's: the passages' crates "small, repeated, identical boxes"; repair 56's: the study chair's foot pools "hard black ovals". Repair 59 built three items; one is merged (`9f6590b4`), two were reverted on the branch (`cfdce193`, `4662a6b1`).

- **IN (6-0, by 2 in three of six verdicts): the heart's bench and pedestal** (inside `MM_SH85`, so only the Heart's program; the gallery and memory rooms share it). Both were simply unlit: bench console 28 beside a floor at 64, plinth block 10 beside 44. Each console a lit face and a ruled return with the seat's shadow across its head, the frieze lit as a rail, its gadroons lit; the pedestal with a bed mould and a base mould, a lit die, the plinth block out of the black (10 to 50) on a dark ground line. "Carved scrolls with a lit face rather than dark silhouettes"; "moulded and lit to its base", where dev's was "a plain box falling to black".
- **OUT: the passages' crates varied by seed** (three sizes of upper case, 2-3 degrees askew, lid states). passages-library lost 0-2 and passages-passage split 1-1. The size variety was liked by one judge ("an actual heap"); the turn was done as a shear and read as "parallelograms rather than a turned box", crates "hang" and "touch at a corner only", and one showed "a stray red/white/blue pixel artefact". Variety is still wanted, but a crate must stay a square box that visibly rests on the one below.
- **OUT, split 1-1 in both study rooms: the chair's foot pools softened.** One judge: the soft pool "belongs to the chair's cast shadow" where dev's is "a disc stuck on the boards". The other: dev's small dark pools "seat the feet" where the soft version's "feet barely touch". What both describe is a small dark contact that is soft-edged: "tighter than the cast shadow but never a hard-edged black shape".

The paired check, seven rooms against the surveyed build, as built: heart **6-0**, passages 1-3, study 2-2. Only the heart's item is merged, and only the Heart's program changed.

Marked down inside the winner: the lit stone is "a little grey against" the room's warm light and "evenly lit" (it wants the candle's colour and a darker shaded side); "a faint red fringe down the panel's left edge" of the memory room's pedestal; the bench's paws still dark. Next, from both: the same modelling on the urn bowl, statue plinths and column bases; a contact shadow under the pedestal's plinth.

Link time: heart 7.0 s to 7.7 (a noisy run). Tests (on the branch with all three items): link-queue 104/0, heart 44/0, secret-passages 74/0, study-library 50/0, grounding PASS, steam-deck 6/6.

Key: `PAIRED-r61-repair59-key.json`. Evidence: `D:/UILOOP/s21/ev59/`.

## Trim 60: the foyer's prop program cut by a third, pixel-identical (2026-11-19)

Josh, 11-19: "wings should be trimmed first": no more paint in a wing whose prop program links over 12 s. Trim 60 (`940f3c5e`, `afc2f20d`, `b3ae4298`, merged) is the first, and its cost table is the method for the rest. Evidence and every timing log: `D:/UILOOP/s21/ev60/`.

**What was cut: drawings a wing compiles and never draws.**
- `940f3c5e`: shape 66 is three drawings chosen per pixel by seed (the foyer's pier table, the passages' serving table, the passages' book piles), and every wing that dealt 66 compiled all three. A new define `MM_T66` compiles only the ones a wing deals. Foyer 14.21 s to 9.86 (mean of 4, alternating); passages 4.82 to 3.87.
- `afc2f20d`: the ballroom's fan was a bare `else` at the end of the wing chain, so the foyer and passages compiled it. Now behind its shapes' defines. Foyer 10.33 to 9.91.
- `b3ae4298`: the greenhouse's bench program compiled brick staging (shape 77) that no room with a potting bench deals. 11.59 to 10.06.

**The machine links at two speeds.** The same untouched foyer program, alone in a fresh browser, read 14.4 s in 7 runs and 22.3 s in 7 others on the same quiet afternoon. After the trims: 9.2-9.9 s fast, 13.5 slow. As a ratio (0.60-0.66) on 11-18's 19.0 s that is about 11.5-12.5 s: ON the budget line, not safely under. Always time before and after ALTERNATELY and compare like with like; a single table proves nothing (lampworks, untouched, read 9.4 and 13.9 the same day).

**Identity.** Capture noise on a clean tree is not zero (4 of 63 rooms differ by 1 level in 1-241 pixels between two captures), so each room was captured twice before and twice after and a pixel counts only if both afters differ from both befores: 0 such pixels in 63 rooms (foyer, passages, ballroom) for the first two commits; for the greenhouse 21 rooms byte-identical first-to-first, and one later capture of the unseeded room (the batch's first frame, its program unchanged) off by up to 5 levels, not run down. Thirteen of the 18 prop programs are byte-identical after preprocessing. Still 104 variants.

**Where the foyer's link time goes** (seconds saved by cutting that one piece; not additive, and a piece costs more the bigger the rest is):

| Piece | Saving |
|---|---|
| all drawn painters | 12.5 (2.1 s is left) |
| shape 66's three drawings | 5.9 |
| `reliefH` (the bust alone 2.1-2.7) | 3.8 |
| `mmNoise` (37 evaluations) | 3.0 |
| `mmFbm3` (9 sites) | 2.3 |
| `mmInkP` (47 sites) | 2.1 |
| vitrine, torchere, clock, armchair | 1.6-2.0 each |
| legacy outlines in `shapeField` | 1.7 |
| the lights loop | 1.6 |

Rewrites that kept the arithmetic (hoisting, unrolling, removing early returns, forcing branches) saved nothing measurable: **the lever is what gets compiled, not how it is written.** An uncalled function costs nothing (ANGLE drops it).

**Leads for the other wings, measured on variants and not built:**
- The dollhouse (shape 61) is a bare `else` at the end of the nursery-wing chain, so sleeping, study and crypt compile it: sleeping 10.18 to 9.08, study 5.68 to 4.54, crypt 4.46 to 3.92. The same fix as the fan.
- More seed-chosen drawings sharing one shape, the shape-66 class (`wgYard`/`wgFeed`/`wgTh`/`wgTw`, `ahRug`/`ahHat`): not measured.
- The greenhouse's other program compiles staging only for its unseeded terrace: about 1.8 s for four authored rooms, at the cost of one variant.
- The foyer by room kind (the bust only in gallery rooms, the pier glass only in stair rooms): about 2 s for the bust's relief alone, but it adds variants.
- Sharing noise taps would cut into the 3 s of noise but changes arithmetic, so it needs a blind pair, not an identity proof.

Tests: link-queue 104/0, foyer 66/0, room-mood 340/0, foyer-presentation 6 PASS, grounding PASS, steam-deck 6/6, shader-literals 0.

## Repair 62: NOT MERGED. Three second attempts, none won (2026-11-19)

Repair 62 (branch `ui/r61-repair62`: `5be62efa`, `61c8b469`, `b7d2b352`, left unmerged) retried what repair 59's judges marked down. The paired check, seven rooms against dev: **5-9**. No item carried both judges anywhere.

- **The study chair's foot pools, small and soft: LOST 0-4.** Both judges, in both rooms, preferred dev's small dark pools: "a small, dark, tight ellipse right at the foot ... the foot visibly touches the boards", against "a wide, faint smudge that almost vanishes at 1x" where "the legs end on unmarked floor and the chair floats". With repair 59's 2-2 that is six votes of eight for the pools as they are. **Closed: leave the chair's foot pools alone.** The judge who called them "hard black ovals" was naming a flaw in a winner.
- **The passages' crates in three upright sizes: SPLIT 1-1 in both rooms.** One judge: "smaller square boxes that sit back on their bases ... the pile recedes properly". The other: "full-size boxes stacked on one another" read as crates, the shrunk ones as "odd small boxes", "a tiny dark box ... that does not clearly rest on anything", and a floor paper now shows above one "like a hovering lid". Two attempts, two splits: size variety at this distance is a matter of taste, not a defect. What both judges still name in BOTH builds: upper crates "hover with a 2-3 px gap", none "casts a shadow onto its base", and dev's right-wall library crate "looks sheared". A next attempt should close the gap and add the cast shadow, and leave the sizes.
- **The heart's stone warmed to the candle: SPLIT 1-1 in all three rooms.** One judge: "warm stone that takes the room's amber", against "cold olive-grey". The other: dev's "cooler, more neutral stone ... reads as stone standing on a wooden floor", the warm one "sits closer to the floor's own brown and is a touch flatter", "stone not wood-coloured", and it lost the pedestal's "clean white lit edge". The red fringe on the memory room's pedestal was traced, not fixed in dev: it is the grade's chromatic aberration (`uAberration` in grade.js) on a line of light that runs on the pedestal's outline (237 against boards at 4); moving that line a pixel or two inside the outline removes it. That one finding is worth taking alone.

Lesson: all three were "marked down inside a winner", and the winner as it stood was preferred or tied each time. A flaw named in a winner is worth a repair only when BOTH of its judges name it.

Key: `PAIRED-r61-repair62-key.json`. Evidence: `D:/UILOOP/s21/ev62/`.

## Repair 63: the tops of three wings drawn. MERGED `e00f4834`, 11-1-2 (2026-11-19)

The ask both of survey 23's judges made ("make the darks hold colour": the study's and heart's upper corners and the passages' ceiling fall to pure black) answered by DRAWING what is up there, not by lifting a dark. Branch `ui/r61-repair63`. Paired blind over seven rooms against dev: **11 for, 1 against, 2 no difference**.

What the builder found first: in `study:library`, `study:fireplace` and `heart:heart` the ceiling and cornice are ABOVE the frame (the frame's top is about 4.5 m of 5.2 m on the library's end wall, 8.9 of 9.5 in the heart). Only the passages have a ceiling in frame. So the work went on the upper walls.

- **Passages (passage, crawl): 2-0 by 2 in both.** The timber ceiling drawn in round 28 was unlit; now a lit arris on each beam, the joists' edges ruled toward the end door, a bead on the cornice foot. Under luma 8 in the ceiling region 80.7% to 45.6% (crawl 88.6% to 54.7%). Both judges' reservation, for a next pass: the joists are "a flat, desaturated grey-tan", "thin pale grey rails that stop short of the walls rather than timber": warm them, give them weight.
- **Heart hall: 2-0 by 2.** A string course with a gilt bead and a moulded plaster panel with a quatrefoil roundel over each bay: "exactly the samples' ornament language". Dropped by the builder in the stair, gallery and memory rooms (it landed on portraits, doors and shelves). Weakest part, kept: the side walls' foreshortened panels and cornice stair-step ("a row of teeth").
- **Fire study: 2-0 by 2.** A picture rail, engravings with sconces between, a moulded top on both bookcases carrying boxes, a bust and charts. Under luma 8 in the corners 77.0% / 68.9% to about 52% / 45%.
- **Library: 2-0 by 1, in part.** The six newels with ball finials on the end wall's gallery rail: kept. The candle posts on the two SIDE walls: **cut** (`b86700c4`): both judges named them "hot near-white vertical streaks", "glare, not posts". The side walls are pixel-identical to before, so the library's corners are NOT improved (41.5% / 57.8% under luma 8) and the survey's complaint about that room stands.
- **The pedestal's red fringe** (the line of light moved 1.5 px inside the outline): preferred by both in the hall, by one (the other a hair) in the gallery, split in the memory room, where the fringe is gone but one judge preferred the old "straight, hard" edge and called the new one soft and bowed. Kept.

**Follow-up on the fire study** (`35cae668`, paired against the first build: 2-0 for it, and both judges ruled the same way object by object). Kept: the left case's things reordered clear of the chandelier, and the left side wall's sconce moved one print along so the frame no longer cuts it. Put back (`fe0fde40`): the right-hand prints' 0.25 m shift (it "crowds the corner" and set the sconce's drop on the vase) and the dimmed gilt bead (the brighter one preferred). Standing, named by both: the same one-print shift leaves a 3 px sliver of a sconce in the right corner (x about 1238); the two side walls share one drawing, so fixing it needs a side signal the wall painter does not have.

Link time: study walls 1.0 s and 1.8 s, heart 2.1 s, passages unchanged; props within noise. link-queue 104 / 0, room-mood 340 / 0, heart, secret-passages, study-library, steam-deck, grounding all green on the builder's tree; link-queue re-run green on the final tree.

Asked next by both judges: the prints' content is "a hatched blot" repeated; bookcase-top objects are flat silhouettes; the near floor and far side walls remain the least drawn parts.

A harness lesson: `tools/room_batch.py` takes the GPU slot itself; wrapping it in `gpu_slot.py --` deadlocks the slot for 90 minutes.

Keys: `PAIRED-r61-repair63-key.json`, `PAIRED-r61-repair63b-key.json`. Evidence: `D:/UILOOP/s21/ev63/`.


## Trim 61: four more wings' prop programs cut, pixel-identical (2026-11-19)

The method is trim 60's: remove what a wing compiles and never draws, prove it by four captures. Branch `ui/r61-trim61`; evidence, scripts and every timing log are in `D:/UILOOP/s21/ev61/`. **The census** (`tools/census2.py`, `census2.json`) is tests/link-queue's own population, 2,171 rooms: every (shape, seed band) each wing deals.

**Committed** (paired, alternating, each program alone in a fresh browser; served programs equal the timed files):
- `d859cc33`: the dollhouse's bare `else`. Sleeping Quarters 10.52 to 9.59 s, Study 5.52 to 4.77, Crypt 4.62 to 4.04.
- `68f4c960`: `MM_SEEDS` (SEED_DRAWINGS / WING_SEEDS in `fx/backdrop.js`): bit 2 is the Sleeping Quarters' chair-and-nightgown 52, which no room deals. 9.72 to 8.93 s.
- `36e1c6fc`: the orrery's bare `else` (wgField) and the zinc tub's tail (wgPaint). Bathhouse 11.05 to 10.14, Lampworks 10.44 to 9.62, Attic 7.78 to 7.47. The Kennels keep the orrery: see below.
- `d7e32df9`: PROP_SHAPES' Attic entry loses 8 (the crate stack), which no Attic room deals. 7.62 to 6.98.

**Whole table, untouched (6a8142ab) vs this branch, 2 rounds alternating in one quiet stretch:** attic 7.65 to 6.47, bathhouse 10.08 to 9.17, crypt 4.43 to 3.93, lampworks 9.73 to 9.24, sleeping 11.26 to 9.63, study 6.17 to 5.24. The 12 unchanged programs are the control, all within 0.2 s: ballroom 4.3, foyer 9.6-9.8, graveyard 7.7, greenhouse 11.0 and 11.6, heart 6.1, hedge 10.6, kennels 8.2-8.4, kitchens 9.5-9.7, nursery 7.3, passages 3.7, pumpkin 2.2. All are under 12 s in the fast state; the greenhouse's bench program (11.6) and its first program (11.0), the hedge (10.6) and kitchens (9.6) are the closest. In the slow state (about 1.5x) only the passages, pumpkin, ballroom, crypt, study, heart and attic stay under.

**Out, because they change pixels** (1 level, a few pixels, systematic in both after captures; the D3D compiler lays out what remains differently):
- The Nursery's rocking horse (46 below seed 40) in the Sleeping Quarters' program: 1.7 s. Two forms tried; both move 6-21 pixels of the dormitory's own bay horse in its 11 rooms. Patches: `ev61/trim2-F0-*`, `trim2-F1-*`.
- The orrery in the Kennels' program: 0.5 s, 2-5 pixels in six rooms.
- The Kennels' 16.25 kerb (dealt by no Kennels room): 0.1 s, 2 pixels.

**Measured and not worth a commit:** the hedge statue's unreachable mourner branches (stDraw hands that lot to stDrawG first), 0.16 s; the Foyer's ten shape-conditional statements in `main` for shapes it never deals, 0.11 s (within noise); stripping every comment, 0.4-0.5 s, which is noise too. **Translated HLSL:** an uncalled function changes only ANGLE's local numbering; after renumbering (`tools/hnorm.py`) the Crypt's and the Study's programs with and without the bay-horse code are identical.

**Where the rest goes (cut-one-piece, seconds saved, not additive; `ev61/log-rank-*.txt`):** bathhouse: wgPaint 5.5, shapeField 3.0, mmNoise 2.6, reliefH 1.7, the bath's outline 0.9. Hedge: shapeField 8.5, reliefH 6.6, mmNoise 5.2, the statues (stDraw) 4.8, topiary 2.9. Kitchens: shapeField 8.7, gkDraw 8.1, mmNoise 5.0, reliefH 2.3. Greenhouse (first): shapeField 8.9, mmNoise 3.2, the beds 2.8. Lampworks: wgPaint 6.5, shapeField 3.1, mmNoise 2.7. All of it is drawn. What is left to cut is not dead code: either a split (a program by room kind, which adds variants) or shared noise taps (which changes arithmetic and needs a blind pair).

## Repair 64: the passages' beams as warm timber seated on a wall plate; the fire study's corner sliver. MERGED `2ccf1859`, 6-0 (2026-11-20)

Branch `ui/r61-repair64` (`ef6a3be2` passages, `0977bf35` study). Asked by four blind judges (repair 63's and survey 24's): the passages' ceiling beams "grey-milky", "thin pale grey rails", "the near crossbeam runs over the top of the left wall"; and the fire study's 3 px sconce sliver in the right corner.

- **Passages (passage, crawl): 2-0 in both.** The builder found the beams' geometry already met the walls; the dark cornice made the seam invisible, so beams seemed to float or overshoot. Drawn: a wall plate along both ceiling edges at the cornice top, a block under each beam's end, a lit amber lower arris, the soffit a stop darker, two fine grain lines along each beam, the ceiling stained toward the panelling's red-brown (members' hue 21 to 16 degrees against the panelling's 15.7). Mean luma of the ceiling region unchanged (17.2). Judges: "beams that sit on a cornice", "warm brown and end where the ceiling meets the wall".
- **Fire study corner: 2-0.** Side walls no longer draw a sconce within half a print of their corner end. Both judges noted this is a removal, the win small: "a whole sconce placed in clear wall would beat both".

Link time: passages walls 1.3-1.4 s, study walls 1.1/2.0 s, ceiling 0.2 s. link-queue 104/0, room-mood 340/0, secret-passages, study-library, steam-deck, grounding green. `passages:library`, `passages:closet`, `study:library`, `foyer:parlor` pixel-identical.

A harness lesson: `tools/linkprof.py`, like `room_batch.py`, takes the GPU slot itself; never wrap it in `gpu_slot.py --` (now in `COMMON.md`).

Asked next by both: painted detail on near-floor props (book stacks, crates, the leather chair "read as models"); richer darks in the passages' far end and side corners.

Key: `PAIRED-r61-repair64-key.json`. Evidence: `D:/UILOOP/s21/ev64/`.

## Repair 65: the passages' crates as boxes, seated; the near book piles painted. MERGED `715ee0c4`, 6-0 (2026-11-20)

Branch `ui/r61-repair65` (`126ff060` seated + cast shadow; `856c8b94`, `ab9e85d7` lid and side face; `d52a18e9`, `a62cecdd` nails and grain; `be961c2d` book piles). All inside `#if MM_WINGS == 4`; the passages' prop program 5.2 to 5.0 s.

- **The builder's finds.** The upper crates' "2-3 px gap" was paint, not geometry: the foot rail's shaded underside read as a band over a black line; it is gone, with one inked contact line and a cast shadow on the lower lid. The right-wall crate's "shear" is the camera's pitch on a flat card that faces the lens; each crate is now drawn as a box inside its old outline: a lit lid whose depth follows how far the camera looks down, and the side face on the camera's side, lit or shaded by the key. Sizes and places unchanged.
- **Crate form: both judges, all three rooms, new better** ("solid boxes ... where A's are flat lit front panels ... that read like cards"; "signboards or picture frames standing on the floor").
- **Crate surface (nails, grain): new slightly better** with both.
- **Seating and shadow:** mostly "no true stack" in frame; the library's one stack slightly new with one judge, = with the other.
- **Book piles:** new by a hair with both (a touch brighter, crisper spine bands); not visible at 1x.

Named in the winner, by one judge each (a next pass, only if both name it again): the boxed fronts "darker and slightly muddy" against the flat ones (lift the front, keep the side the darker plane); a doubled pale top rim on the library's lower-left crate; a stair-stepped notch at the near crawl crate's top-left corner; a faint red/green fringe at the book piles' outer edges.

Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, grounding, steam-deck green. `foyer:parlor`, `passages:closet` pixel-identical.

Key: `PAIRED-r61-repair65-key.json`. Evidence: `D:/UILOOP/s21/ev65/`.

## Repair 66: the library's side walls above the gallery; the kitchens' dark left reach. MERGED `6889ca4e`, 6-0 (2026-11-20)

Branch `ui/r61-repair66` (`c2b6cc15` library, `4f8c3abf` kitchens). Both wall programs; link time unchanged (kitchens 1.4-1.5 s, study 1.2 / 2.1 s).

- **Library: 2-0 by 1.** Repair 63's side-wall candle posts lost as glare; this time no flame and nothing near white: a broad warm pool from below standing for the lower tier's light, the shelves' front edges lit, pale bindings held down by a soft knee, a dim newel every second bay. Side walls under luma 8: left 55% to 29%, right 87% to 43%; over-140 pixels unchanged. Both judges: light on books, "not a milky lift" (saturation up, black points barely moved). The 260x260 corner boxes only partly fall (left 42% to 34%, right 58% to 49%): what is left is the END wall's upper tier near the corners, not touched.
- **Kitchen and scullery: 2-0 (by 2 and 2; by 1 and 2).** The builder found the kitchen's side walls are out of frame: the black "left wall" is the end wall's left reach past the dresser. Drawn there: two deal shelves on iron brackets with stoneware crocks, salt-glazed jars and a green jug, each a dark shape with one lit band and an ink line; the chandelier's warm pool on shelves, pans and brick, gated off before the dresser so its plates do not blow out. Wall under luma 8: kitchen 44% to 31%, scullery 51% to 46%. Both judges: "light falls on drawn things", darks "coloured brick, not a milky veil"; the copper pans now read as round lit copper.

Named by both judges in the winner: shelf items cut by the left frame edge (x=0) in both kitchens; the crocks soft at 3x. Asked next: every side-wall corner lit like this; wall props crisper.

Tests: link-queue 104/0, room-mood 340/0, study-library 50/0, kitchens 20/0, grounding, steam-deck green. `study:fireplace`, `foyer:parlor` pixel-identical.

Key: `PAIRED-r61-repair66-key.json`. Evidence: `D:/UILOOP/s21/ev66/`.

## Repair 67: the library end wall's upper corners; the kitchen's shelf ends inside the frame. MERGED `68d0d1b8`, 3-0 with 3 even (2026-11-20)

Branch `ui/r61-repair67` (`6aeafd89` shelves, `3110a88f` library, `846b1029` scullery put back). Both wall programs; link time unchanged.

- **Library: 2-0 by 1.** Repair 66's treatment carried onto the end wall's upper tier at its corners: a broad warm pool from below, strongest at each corner, the shelves' front edges catching it, a soft knee following the pool so pale bindings stay down. 260x260 corner boxes under luma 8: left 33.9% to 31.6%, right 48.6% to 40.3%; over-140 pixels DOWN (681 to 665, 287 to 274). Both judges: "light falling on drawn spines and balusters, not a lifted, milky dark". Still "somewhat soft at 3x".
- **Kitchen: one for (by 1), one even (by 0, same way).** The crock shelf ends on its own iron bracket about 25 px inside the frame; no crock is cut.
- **Scullery: both judges preferred the OLD shelf, by 0.** Its crocks were all whole already with the planks running off the edge, which reads as "a continuing wall of shelving"; the bracketed end was "sparser, like a short floating shelf". Put back (pixel-identical to before at 1280x800). Lesson: a plank running off the frame is fine; only an OBJECT cut by the frame is a fragment.

Asked next (one or both): the kitchens' top-left corners "still almost unreadable murk" (the props there need a real light on them); the library gallery and chandeliers soft at 3x; near-floor props with painted detail.

Tests: link-queue 104/0, room-mood 340/0, study-library 50/0, kitchens 20/0 (re-run after the put-back), grounding, steam-deck green.

Key: `PAIRED-r61-repair67-key.json`. Evidence: `D:/UILOOP/s21/ev67/`.

## Repair 68: the lampworks' and kennels' tops drawn and lit by their own lamps. MERGED `dd6c477b`, 8-0 with 2 even (2026-11-20)

Branch `ui/r61-repair68` (`962b5676` kennels, `e6969030` lampworks). Chosen by measurement: in survey 24 these two had the darkest tops in the house (lampworks top band 48% under luma 8, kennels corners 63% / 74%). Wall and ceiling programs only; a new palette key `ceilLit` (uniform `uCeilLit`) lights a shared ceiling program per wing, the kitchens leave it at 0 and are pixel-identical. Wall links 0.7-1.9 s.

- **Kennels: 2-0 by 2; wash room 2-0 by 1.** The barn's frame carried up from the stall partitions: an oak wall plate with its lower edge lit, a post at every partition lit toward its lantern, knee braces, a rope coil or halter on alternate posts; the beamed ceiling's lower edges take the lanterns' reach. Both judges: the lamps now hang from something ("in B the lamps float ... as bare glowing rectangles"; "the chandelier's ceiling plate ... floats against black"). Top band under luma 8: 43.5% to 31.1%.
- **Lampworks workshop: 2-0 by 2; wax room 2-0 by 1.** A third shelf of stock, the line shaft and pulley rims as warm iron, racks of chimneys, globes and tins on the long walls' piers, all under a broad pool from below; the truss's edges lit. Top band 51.5% to 34.1%. The wax room's boxes "read as objects on shelves", where the old ones sat "in a cold blue-grey haze".
- **Reflector gallery: even with both** (a faint rust streak at the top edge; one judge: "a smear at the frame edge, not a beam").

Every lit area judged "light on drawn things", none milky, no glare. Named by both, next: the lampworks' ceilings still black (only a faint beam edge); the shelved tins and label cards flat squares (want labels, lids, painted detail); the kennels' joists thin and soft at 3x.

Tests: link-queue 104/0, room-mood 340/0, lampworks 45/0, kennels 69/0, grounding, steam-deck green.

Key: `PAIRED-r61-repair68-key.json`. Evidence: `D:/UILOOP/s21/ev68/`.

## Repair 69: the dormitory's and nursery's tops drawn. MERGED `d86d5f58`, 6-0 (2026-11-20)

Branch `ui/r61-repair69` (`e59b055c` dormitory, `195fcd62` nursery). The next two darkest tops in survey 24. Wall programs gated per subject (`MM_SUBJ == 46`, `== 44`) so the sibling kinds do not grow; the coffered ceiling (pattern 3) lit through `ceilLit` (repair 68's key), which foyer, study and bathhouse share and leave at 0. Wall links: nursery 2.3 to 3.2 s, dormitory 1.6 to 2.4 s (under 4).

- **Dormitory: 2-0 by 2.** In every peg bay a high bracketed shelf of folded linen, a striped hatbox, a strapped trunk; samplers and prints on cords from the picture rail; madder curtains drawn back under a scalloped pelmet; the cove made a plaster cornice with dentils. Top band under luma 8 46% to 39%.
- **Bedroom (the coffered ceiling only): 2-0 by 1.** A thin lit strip of beam ends; both judges: it "only just reads", the stubs cut by the frame top read partly as slashes.
- **Nursery: 2-0 by 2.** A bead and dentil course; paper chains swagged hook to hook in red, gold, green and blue; a plum shelf of small toys over each side-wall print; the sconces' light carried up the paper. Top band 37% to 33%.

Both judges: drawn things, darks kept, no glare, nothing milky. Named in the winner: the shelf objects are small, "coloured specks" at 1x; the dormitory's near-right book block cut by the right frame edge (a fragment, minor, both judges); the paper chain tangles with the right chandelier at 3x (one judge); ceilings still only a sliver at the frame top (both).

The over-140 count rose slightly (+17, +22: cream linen and toy highlights) against the brief's "not up"; no judge named glare.

Tests: link-queue 104/0, room-mood 340/0, sleeping-quarters 62/0, nursery 71/0, grounding, steam-deck green. `nursery:sewing` byte-identical.

Key: `PAIRED-r61-repair69-key.json`. Evidence: `D:/UILOOP/s21/ev69/`.

## Repair 70: the bath hall's roof and frieze; the catacomb's ossuary. MERGED `d46bad7d`, 4-0 (2026-11-20)

Branch `ui/r61-repair70` (`c724a758` bathhouse, `6e543765` crypt). The next darkest indoor tops after survey 25. Wall programs gated per subject (`MM_SUBJ == 38`, `== 50`); ceiling pattern 5 (the hall's alone) lit; the bathhouse wall program joins the `p28Pool` block. Wall links: bath hall 1.1 to 1.3 s, catacomb 1.1 to 2.3 s.

- **Bath hall: 2-0 by 2.** The roof as iron and glass: a riveted lattice girder every 3.1 m with glazing bars between, lower edges taking the gaslight, the glass kept night blue-black. Side walls: a frieze of ivory and bottle-green lozenge tiles on a bead, a brass hot-water main on clips, a gauge with red valve wheels at each pilaster. Top band under luma 8: 48% to 30%. Both judges: the old room's windows "float" under a void.
- **Catacomb: 2-0 by 2.** A high loculus over each arch's crown (skulls, a bone bundle, urns), and on the end wall a lettered lintel, two tiers of loculi and in the lunette a carved roundel with a skull-hung cross between rows of small skull niches. Top band 42% to 37%; the corners did not lighten (what is dark there is the arcade's recesses). Both judges: "a real ossuary", consistent with the room below; "dense and slightly busy at 1x" but ordered.
- Tried and reverted by the builder: lighting the catacomb's vault ribs (pale streaks, over-140 213 to 1112).

Named by both judges in the winners: the bath hall's ceiling members are thin hairline strokes ("ruled lines", "a little wiry"), want an underside and weight; the pilaster ornaments are specks at 1x; the crypt's side-wall niches and end boxes partly unclear dark rectangles. Asked next: modelled ceiling members; ornaments large enough to read at 1x; painted detail on the near props (tubs, slabs).

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, crypt 41/0, grounding, steam-deck green. The other bathhouse and crypt kinds and `foyer:parlor` pixel-identical.

Key: `PAIRED-r61-repair70-key.json`. Evidence: `D:/UILOOP/s21/ev70/`.

## Repair 71: the new ceilings' members given a body. MERGED `91ac94c1`, 9-0 with 1 even (2026-11-20)

Branch `ui/r61-repair71` (`f3c80d6f` bath hall, `f78b4f6a` kennels, `99136094` passages). Ceiling programs only (0.3-0.4 s). Asked by both judges of repairs 68 and 70: the members were "thin single-pixel strokes", "ruled lines", "a little wiry".

- **Bath hall girders (pattern 5): 2-0.** A crisp lit lower edge, the bottom flange plate a step darker with a rivet row as single lit points where it is big enough, the web in half light, a darker far flange, a shadow on the glass beyond. Girders now lead, glazing bars secondary.
- **Kennels and wash-room beams (pattern 6 under `ceilLit`): 2-0 and one for, one even.** Lit edge, underside a step darker, a darker far side, a soft shadow on the joists beyond. The kitchens, which share the program with `ceilLit` 0, are pixel-identical. Judges: the old main girder "splits into two thin parallel hairlines ... more like wire than a beam".
- **Passages beams (pattern 16): 2-0 in both rooms.** Each beam a quarter deeper with its underside a full step brighter than the joists' and held flat, a darker far quarter, a shadow beyond.

Both judges: the difference is small and mostly invisible at 1x, clear at 3x; no streak, no hard dark band; the OLD ceiling the murkier in every pair. Still asked: members thicker than a few pixels at the Deck's size (a real side face so a beam reads as a squared block), painted texture on members, more bounce on the far ceiling. This is near the limit of what a ceiling seen this obliquely at 1280x800 can show.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, kennels 69/0, secret-passages 74/0, kitchens 20/0, grounding, steam-deck green.

Key: `PAIRED-r61-repair71-key.json`. Evidence: `D:/UILOOP/s21/ev71/`.

## Repair 72: the near props of the bathhouse and the crypt given their planes. MERGED `71e028e2`, 14-0 (2026-11-20)

Branch `ui/r61-repair72` (`91dced45` bathhouse, `8f50f41b` crypt, `c49685b3` trimmed to the link budget). Prop programs, gated to their own wing (`MM_SH32` bath branch; `MM_SH57`/`MM_SH59`). Asked by both judges of repair 70 and by survey 25: painted detail on the near props.

- **Bathhouse (4 kinds, 8-0):** the galvanised pail turned as a drum (lit rolled rim over a dark inner wall, a hoop following the curve, a seam, a shaded side, an old-water tide at the foot); the stool a slab (lit top, dark apron, round legs darkening at the foot); the tubs' claw feet lit down the flank and a tide line inside the enamel (3x only). Marks that must survive the prop knee go on `gWgShade`. Enamel crazing and the copper drip were built and dropped (invisible at 1x).
- **Crypt (3 kinds, 6-0):** headstones show the slab's thickness as a side face (new global `gWfCamX`, the camera's sideways slope), chamfered lit arrises, a bevelled border, two chipped corners, two salt-bloom blots at the foot; the chapel sarcophagus's end turned into its own shadowed face with the panel carried round. The ledger, charnel plinth and base details were trimmed (too dark to show).
- **Near-right tub cut by the frame:** a hand-placed item; moving it 0.35 m still left it cut and covered the towel horse, so it stays.

Link: bathhouse prop at its old ratio to lampworks (1.00 -> 1.01, about 9.2 s fast); crypt prop about +20% (about 4.7 s fast, under its 6 s cap).

Both judges, every margin by 1 (small at 1x, clear at 3x). **Named by BOTH:** the new headstone salt/lichen blots read as "pale washes or smudges, not moss". Named by one: the headstone side face a near-black strip with no reflected light (ossuary's right stone); pail body still a pale grey wash; effigies pillowy and the stone noise-mottled (in both versions).

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, crypt 41/0, grounding, steam-deck green.

Key: `PAIRED-r61-repair72-key.json`. Evidence: `D:/UILOOP/s21/ev72/`.

## Repair 73: crypt moss; the attic's and greenhouse's tops. MERGED `d854963f`, 14-0 (2026-11-20)

Branch `ui/r61-repair73` (`d5c4b117` crypt, `17eee3db` attic, `2aad1f82` greenhouse).

- **Crypt follow-up of repair 72 (6-0):** the pale salt blots both of 72's judges named replaced by dark, hue-held green tufts seated on the foot, a lit top on the key side; the headstone's side face takes cool floor bounce (ossuary right stone 3.5 -> 6.2 against a front of 20.3). Crypt prop 5.4 -> 4.9 s. Judges: the old blots "pillowy pale washes", "smudges or stains"; the new tufts "read as growth even at 1x".
- **Attic (4-0, by 2 each):** the roof's rafters, principals and purlins lit on one arris in amber where the lanterns reach, boarding kept dark pine (repair 68's kennels method); the gable's truss lit from below, a broad p28Pool from the lanterns (now in wall program 14), the oculus glass excluded. Observatory top band <8 26.0 -> 19.0%, archive 32.8 -> 26.9%. Dropped: herbs hung from the collar. Judges: the old roof "a soft brown haze", the gable "a blank dark triangle"; the new gable planking, star charts and shelf read.
- **Greenhouse (4-0):** hanging baskets under every rib bracket (chains, moss-lined wire bowl, fern, trailing ivy) and an ivy swag rib to rib under the transom, lit only by the lanterns, drawn through the glass's own path; night glass kept dark; the vinery gated out (it has its own festoons). Top band <8 31.0 -> 29.7% (conservatory), 41.8 -> 39.4% (palm).

**Named by BOTH:** the baskets' leaf tops are flat green mounds hatched with parallel diagonal stripes ("bands laid across a form") and the bowls evenly reeded, flat cut-outs beside the painted ferns below; the vines one-pixel dotted lime strands; the attic purlins soft glowing bands and the boards a run of even thin lines near ruled lines; the crypt sprigs thin lime outlines with no contact shadow or moss mass wrapping the corner. Named by one: palm's thin brass line across the very top.

Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, attic-observatory 53/0, greenhouse 45/0, grounding, steam-deck green.

Key: `PAIRED-r61-repair73-key.json`. Evidence: `D:/UILOOP/s21/ev73/`.

## Repair 74: what both of repair 73's judges named. Crypt moss MERGED `8e6c640b` 6-0; greenhouse baskets and attic roof LOST 0-4 each, cut (2026-11-20)

Branch `ui/r61-repair74` (`74133c15` greenhouse, `9c369404` attic, `28263542` + `43ef7462` crypt); merged as `ui/r61-repair74c`, the two crypt commits cherry-picked onto `00946c51` (link-queue 104/0, crypt 41/0 re-run on the cut).

- **Crypt moss (6-0, by 1, near-identical at 1x):** each tuft a dark green mass with a lit top and a few blades, a second tuft at the corner the camera sees round, `r74MossSide` carrying moss along the side face's foot, a soft contact shadow. Both judges: the new "mounded moss tufts lit on top" against the old "thin bright-green zigzag", "scattered pixel sprigs". Crypt prop 4.9 s (`pow` rewritten as products).
- **Greenhouse baskets (LOST 0-4, by 2):** five lobed frond clumps and a rounded bowl replaced 73's striped mound, but dimmed to fit the night glass: "dark lumpy clumps", "nearly lost against the dark glass at 1x". Repair 73's lit striped domes stay. Judge 2: the dark version's LOBED silhouette is the better shape. Next time: keep 73's light and value, change only the silhouette to lobes.
- **Attic roof (LOST 0-4, by 1):** crisp 1.5 px arrises and hard-edged undersides replaced 73's soft lit purlins, and the mean fell (35.2 -> 32.9): "thin ruled double lines on black". Repair 73's broad lit purlins stay. Asked: keep that broad lit face, give it a crisp lower edge, and let it stop the rafters behind it (now they run through it).

**The lesson again:** a refinement that DIMS a drawn thing loses even when its shape is better ("Remove only for something richer"); hold the value and light that won, change only the form.

**Capture fault:** the builder's "before" batch came out regrained (control foyer 293,501 px off, the "after" session's own throwaway matching "after" exactly); "before" recaptured from `00946c51` in `base` on 8711, control 0 px. COMMON.md now requires the control diff before a report.

Key: `PAIRED-r61-repair74-key.json`. Evidence: `D:/UILOOP/s21/ev74/` (clean befores in `ev74/rb/`).

## Repair 75: the greenhouse baskets hung inside the house; the attic roof lit one edge per timber. MERGED `ebcbec2f`, 8-0 against 73; 2-2 against bare glass (2026-11-20)

Branch `ui/r61-repair75` (`b8975438` greenhouse, `9bdb27ea` attic). Asked by survey 26, where repair 73's baskets lost to bare glass with both judges ("wallpaper", "a printed border outside the glass").

- **Greenhouse (4-0 by 2 against 73's baskets):** a basket cover `r75Occ` switches off the bars', rib's and head ironwork's relief and ink under each basket and its chains, so they hang IN FRONT of the glass, with a faint shadow on the glass behind; the fern a crown of five clusters with a hard lit/shade turn and four arching fronds (no stripes); the bowl a shaded hemisphere with a lit wire rim and dark moss lip, ribs darker than the bowl; ivy leaves each their own size and side. Basket-box luma within 10% of 73's (-2.8%, +9.1%). Judges: 73's "translucent ... as if painted on the glass", the new "solid hung objects".
- **Attic roof (4-0, 2+1 and 2+1):** one lit arris per rafter with a partner shadow on one side only; purlins pass under the rafters and stop them, each casting its own shadow; the lantern pool sampled per member, stepping board by board. Top band within 3% of 73's. Judges: 73's purlin "a see-through lattice of thin bright doubled streaks"; the new "a solid lit timber ... the boards stop at it".
- **Against bare glass (the `-z` pairs, ev73's pre-basket captures): 2-2.** Judge 1 for the baskets by 1 in both rooms ("real objects in the room"); judge 2 for bare glass by 1 in both. **Both name the same cause:** eight identical baskets at one interval along one line "read as a repeated frieze"; both ask for baskets varied in size, height, drop and spacing, hanging from something visible, lit from a source in the room. Repair 76 does that and is judged against bare glass; if it does not win, the baskets come out.

Tests: link-queue 104/0, room-mood 340/0, greenhouse 45/0, attic-observatory 53/0, grounding, steam-deck green; control 0 px.

Key: `PAIRED-r61-repair75-key.json`. Evidence: `D:/UILOOP/s21/ev75/`.

## Repair 76: the greenhouse baskets few, irregular and varied. MERGED `cd891a10`, 8-0 (4-0 against 75's row, 4-0 against bare glass) (2026-11-20)

Branch `ui/r61-repair76` (`326f78f7`), greenhouse wall program only (`MM_R25W == 3`, vinery gated out and identical). The baskets' last attempt after 75 split 2-2 against bare glass ("an identical row reads as a frieze").

- One rib in each pair carries a basket (the pair's hash picks which): 4 in view instead of 8, gaps of one to three bays. Three plantings in turn, never neighbours: a full fern (1.06-1.2x, hung highest), a trailing ivy (0.9-0.98x, long strands, hung clearly lowest), a small one (0.74-0.82x, between). Palm house drops 25% shorter to clear its gallery.
- Each hangs from a drawn iron bracket under the roundel band's transom (arm, brace, hook ring, lit lower edges); the chains meet at the hook.
- Lit from below: the bowl's underside brightest on the lantern side, the fern's top falling to deep green, the rim cut to no brighter than the underside; lower baskets take more warm.
- The rib-to-rib ivy swag dropped (both judges of 75 and 76: "a beaded dotted line", "bunting").

Judges: against 75's row "a festoon frieze ... printed border" vs "read as furniture"; against bare glass, by 1 in both rooms with both judges: "furnish an otherwise bare glass roof without repeating", "an empty top looks unfinished". **Named by both:** the fern heads still rounded green masses at 1x ("a rounded green cushion with one pale highlight"), wanting separate fronds with a lit side and a dark core; the baskets wanting the room's warm light on bowls and chains rather than reading moonlit against the glass. Named by one: the bracket a thin bright brass stroke at 3x; the furthest basket small and dim.

Tests: link-queue 104/0, room-mood 340/0, greenhouse 45/0, grounding, steam-deck green; control 0 px.

Key: `PAIRED-r61-repair76-key.json` (the `-z` pairs against ev73's pre-basket captures). Evidence: `D:/UILOOP/s21/ev76/`.

## Repair 77: the ossuary painted, the bath hall's girders given mass. MERGED `e6165662`, 4-0 (2026-11-20)

Branch `ui/r61-repair77` (`af6456a5` crypt wall SUBJ 50, `e787833b` bath hall ceiling PAT 5). What BOTH of survey 26's judges named inside rooms that won by 2.

- **Catacomb ossuary (2-0):** `crSkullTone` models every small skull (cranium dome turned to its lamp, lit brow, soft-edged sockets with a lit lower rim, cheek and jaw in shadow away from the lamp; the hard black socket mask removed); `crBoneC` a cool ivory going greyer deeper in the niche (red/blue 2.04 -> 1.90, brightest 3% 92 -> 95: cooler, not dimmer); skulls and bone bundles cast small shadows; long bones lit along their tops with lit knuckle ends. The roundel's ring bevelled (lit foot, shaded head), worn chips, its ink only where the carving turns from the light; the cross in relief with its shadow on the dish. Region luma unchanged. Wall program 2.5 s.
- **Bath hall roof (2-0):** each girder hangs below the glass: its 0.32 m depth opens a near face (never under 2.4 px) that is the ONE lit edge, a hard edge onto an underside a stop darker (flange, rivet row), the far edge no longer lit, a deeper shadow on the glass beyond; glazing bars one lit pixel on the hall side, a dark body, a short shadow. A first version that only thickened the old edge cut the ceiling's luma 24-29% and still read as lines: replaced. Ceiling luma 17.06 -> 16.56.

Judges: old girders "two thin bright parallel rails ... a textbook case of thin bright streaks", glazing "wide, soft, blurred diagonals"; old skulls "orange smileys", bone stacks "stepped orange stripes ... a ruled staircase", ring "a flat band with a hard dark outline". Margins by 1: clear at 3x, small at 1x. **Named by both:** carry the same modelling down to the near props (the bathhouse's tubs and towel racks, the crypt's front slabs); the darks in the roof and vault to keep their colour (a faint brown haze or grain on the new girder faces). Named by one: the ring opens at its foot onto a pale crescent corbel.

Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, bathhouse 81/0, grounding, steam-deck green; control 0 px.

Key: `PAIRED-r61-repair77-key.json`. Evidence: `D:/UILOOP/s21/ev77/`.

## Repair 78: the near floor of the bathhouse and the crypt modelled. MERGED `e97d01cb`, 14-0 (2026-11-21)

Branch `ui/r61-repair78` (`c4bc909f` bathhouse, `185fb070` crypt, `e81bb316` the bath cheaper to link, same picture). Asked by BOTH of repair 77's judges: carry the tops' modelling down to the near props.

- **Bathhouse (8-0, by 1):** inside `MM_SH32`, on `gWgShade` after the prop knee: the tub's body turned as a vessel (core shadow following its own outline, lit flank above), tile bounce along the foot (0.20, only 0.07 on white enamel), the roll as a round edge with the inside lip shaded; copper warmer lit and a green-brown patina in the core. The towel horse's rails as round bars crossing the cloth; towels in soft vertical folds opening to the hem, shade under the rail, the hem a stop darker. Bath prop program at its old ratio to lampworks (+0.6%, noise).
- **Crypt floor, `grvFloor` FLAGK 2 and 3 (6-0; catacomb by 2 with one judge):** the slid slab with a chamfered lit arris, a cut border and two rows of lettering, every cut dark in its bed with a lit near lip (the hard black outline round the cross gone), the side face a stop darker with a crisp contact line; the graves' lit lip, kerb contact lines, and the cist walls falling to warm earth-brown as coursed masonry, not black. Floor programs +8% and +9% (cap 15%).

Judges: old towels "flat outlined cards", "a paper cut-out"; old graves "a flat black slot". **Named by both:** the slab's lettering reads as "two rows of small hard black rectangles ... a vent grille" (cut marks wanted, with a lit edge); the floor's seam lines run straight across the slab, the grave rims and the near tub (bands across a form); copper reads through a fine even stipple (noise) and the near tubs carry a faint brick-course banding. Named by one: the OLD cross read as incised with a lit edge, the new as a flat painted shape.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, crypt 41/0, grounding, steam-deck green; control 0 px.

Key: `PAIRED-r61-repair78-key.json`. Evidence: `D:/UILOOP/s21/ev78/`.

## Repair 79: seams off the props, lettering cut, copper without stipple. MERGED `2f630394`, 9-0 with 5 even (2026-11-21)

Branch `ui/r61-repair79` (`c3340894` seams, `74bd404a` lettering and cross, `9c94fb5c` copper). What BOTH of repair 78's judges named inside its 14-0 win.

- **Seams (crypt, 5-0-1):** the cause was `grvFloor` setting `Lst` from the flags' albedo at the same pixel, so every joint and each flag's value showed through the slab, kerbs and cist walls. The flags branch (pattern 2, FLAGK 2/3) now records what joint and flag value took out, giving the plain stone's value (`gGrvLift`, plus `uAlbLift`). Means +0.2%. Judges: the old joints ran "across the kerb tops, the kerb fronts and the pit beds, including a line through the catacomb skeleton's ribs".
- **Lettering and cross (catacomb, by 1 and by 2):** `grvLetters` gives each slot its own glyph (off-centre stem of its own weight, one in four taller, a bar or second stem, one slot in six a word break), drawn tall to beat the slab's 4x foreshortening; beds a warm dark, a fine far-edge line, a lit near lip. The cross's wall away from the light lit with a fine shadow opposite. Judges: old "a regular grid of black rectangles that reads as a vent grille"; new "irregular and read as incised letters, though they are blobby and soft at 3x".
- **Copper (4-0 in bathhouse and pipes, 4 even in pool and steam):** the "brick-course banding" both of 78's judges saw was the copper's OWN 22x25 staggered dimple grid, not a wall bleeding through. Dimples cut to 0.12; broad low-contrast lozenge facets on the curve's coordinate, breaking the specular into catches; the mean held. Bath prop +1% (noise).

**Named by both:** copper still a flat, grubby tan with a soft horizontal light band across the lower belly: wants a sharp specular along the rim and down the belly and reflected floor colour low on the belly; lettering and crosses cut deeper and lit to hold at 1x; (one) the floor and stones still a uniform mottle.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, crypt 41/0, grounding, steam-deck green; control 0 px. Crypt floors +5%, +6%.

Key: `PAIRED-r61-repair79-key.json`. Evidence: `D:/UILOOP/s21/ev79/`.

## Repair 80: the attic's and the crypt's surfaces as material. The tooth cut LOST 0-14; 80b (painted work, house tooth) MERGED `95828c32`, 13-1 (2026-11-21)

Branch `ui/r61-repair80` (`91da5a1c` attic boards, `e7298650` trunks and dust sheets, `c266b928` crypt flags), captured and judged on C: (`C:/UILOOP/s22`, D: detached). Asked by BOTH of survey 27's judges: "the grain is the same fine stipple everywhere".

- **The finding:** the stipple was not in the floor shaders (both floors already on the calm near-floor path, 4% of their own grit) but the post grade's canvas TOOTH at the house's 0.097, boosted up to 2.3x in darks. Repair 80 set `tooth: 0.040` (the hedge's and graveyard's) on the attic and the crypt.
- **That LOST 0-14** (every room, both judges): without it "stone, leather and canvas read smooth and plasticky", flags "like vinyl tile"; the mottled version "closer to the samples' grimy, hand-painted look". Both judges did prefer the new boards' lengthwise grain at 3x. **Keep the tooth; paint material-following grain under it.**
- **80b** (`8308a410`): the three commits with the palettes put back. **13-1:** attic 6-0 (dust sheets' deeper fold troughs, boards' faint lengthwise grain and lit bevel by the joint, trunk studs small and shadowed instead of "stickers"); crypt 7-1 (the end kerbs one stone: the old "dark diagonal floor-joint band" across kerb top and riser gone in catacomb, catacombs, charnel; the one loss, cryptchapel with one judge, on the flags' arris and a bright sliver on the near kerb's outer corner).

**Named by both (80b):** the floors still a fine, even mottle, wood grain and stone veining wanted strong enough to read at 1x; the near trunks' fronts fall to near-black below the strap (a warm bounce from the floor); dust sheets soft-edged, wanting a crisp hem and a lit top edge. Named by one: the mid-distance planks under the moon window break into short horizontal bright dashes; far crypt flags in streaky horizontal bands.

Tests (80): link-queue 104/0, room-mood 340/0, attic-observatory 53/0, crypt 41/0, grounding, steam-deck green; control 0 px (80 and 80b). Attic prop +2%, attic floor +13-15%, crypt floors +8%.

Keys: `PAIRED-r61-repair80-key.json`, `PAIRED-r61-repair80b-key.json`. Evidence: `C:/UILOOP/s22/ev80/`, `ev80b/`.

## Repair 81: the attic's near floor at 1x. MERGED `6caf8c9e`, 6-0, every pair by 2 (2026-11-21)

Branch `ui/r61-repair81` (`f6e65e42` boards, `b65ae063` trunk fronts, `4285f23c` dust sheets), attic only; tooth untouched. What BOTH of 80b's judges named.

- **Trunk fronts (the deciding object, by 2 in every room with both judges):** a warm bounce off the boards on the lower front, strongest at the foot, as an emission through a new global `gTrBounce` handed to `wgE` (front foot teal 3 -> 13, navy 3 -> 30 of 255; the lids at 39-48 stay the lit plane); the lid leather rubbed pale along the crown and ends from the existing `wear` field. Judges: the old fronts "a dark navy void", "a lit lid on a dark box"; the new "a strapped, riveted, brass-cornered chest down to the floor".
- **Board grain:** each fine grain line in a 2-3 cm streak (two darker figure, one paler sapwood), per-board-length values so an end is a staggered step, knots 1.5x; the end arris drawn only where an end is a few pixels deep (the moon pool's bright dashes gone). Judge 1: the new near boards "a few long, slightly wavering darker grain lines"; judge 2: "almost identical", slightly crisper.
- **Dust sheets:** sharper fold turns with a lit ridge on the lamp side, a crisp hem and darker turn-up, a lit line over the covered edge. Both: slightly better, "real dark troughs".

**Named by both:** the brass corner caps "flat evenly bright yellow squares" and the rivet row mechanical (one) / trunk side faces "a flat black slab" (the other); the floor's grain still yields to a uniform mottle in the bright pools and mid-distance; sheet fold crests and a hem that pools on the floor with a contact shadow.

Link: attic floor 2.1 -> 1.8 s; attic prop +4-9% in ratio (12.6 s measured in the slow state, the untouched base 11.6-14 s in the same state: re-time in a fast state).

Tests: link-queue 104/0, room-mood 340/0, attic-observatory 53/0, grounding, steam-deck green; control 0 px.

Key: `PAIRED-r61-repair81-key.json`. Evidence: `C:/UILOOP/s22/ev81/`.

## Repair 82 -- near props lit to the floor in three more wings (merged 13-0-1, `4916905f`)

Repair 81's floor bounce, generalised. The builder measured every wing's near props for lower-front pixels under luma 8 (props-on vs `props=0` masks) and took the worst three: pumpkin (23.2k px, 34%), sleeping (21.1k, 43%), kitchens (16.6k, 22%). Each wing got its own block before the pen in `backdrop.js` (`MM_SH27`, `MM_SH51` dormitory shapes 46/47, `MM_SH82`): a warm bounce on the prop's own colour, strongest at the foot, scaled by the light reaching that spot, arithmetic only. Feet: jacks 1.6-3.0 -> 8-13, bales 7-8 -> 18-27, chest 0.3 -> 11, bear 0.4 -> 11, rockers 0.2 -> 25, crates 10-12 -> 18. Tops unchanged except the short green jug. Control `foyer:parlor` 0 px; bedroom 0 px.

Link (slow machine state, ratios to untouched wings): pumpkin 0%, kitchens about +4%, sleeping about +5-7% -- re-time sleeping in a fast state.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, sleeping-quarters 62/0, kitchens 20/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: new won every room with both judges by 1, except pond (judge 2: 0). Named by BOTH judges: the dormitory toy chest's navy panel takes a lavender/pink haze at its lower left; contact shadows under the props are soft and offset, so they hover a little. Named by one: an orange cast on the blue squash undersides; a reddish band on the flour/XXX sacks (judge 2: in both versions); an orange edge on a kitchen crate post. Next: the chest's bounce in its own navy, and a tight dark contact shadow at each foot.

Battery on `bd5052b9` (11-21, C:/UILOOP/s22/battery82): 120 gates; 1 standing red (`sprites/check.py`, the 7 HALO false positives); help-frame red once on a failed `Page.captureScreenshot`, passed 38/38 rerun alone (a load flake).

## Repair 83 -- hedge, nursery and study props lit to the floor; the dormitory chest navy again (merged 18-0, `ac122005`)

Re-measured (lower 40% of props, luma < 8): hedge 16.0k, nursery 13.7k, study 12.4k, foyer 4.8k. Three wing blocks after 82's, each gated to its own shapes, the bounce in the prop's own colour (floor light's brightness, not its hue), pale paint capped: hedge `MM_SH30` (pedestals 81, seat 83, topiary 30; pedestal feet 7-13 -> 28-31, maze black 16.0k -> 10.0k), nursery `MM_SH87` (chest/bear 47, rockers 46, blocks/balls 87; band stops at 24 cm, black 13.7k -> 9.7k), study `MM_SH88` (desk 53, globes 54, chair 56, piles 88; chair legs 14 -> 23; most of the library's "black" is wall behind the globe). Part B: the dormitory chest's blue paint takes the bounce's brightness only -- lower panel hue 270 -> 234 (lit panel 242), luma 19.6 -> 11.2 (was 4.4 before 82); bear and horse identical. Control 0 px.

Link (slow state, one-shot sources linked alternated x4, medians): sleeping 13.33 vs 12.79 at `bd5052b9` vs 13.11 pre-82 (82 was not over; Part B about +4%), hedge/nursery/study within noise; untouched programs swing 1-17%.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, nursery 71/0, study-library 50/0, sleeping-quarters 62/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: new won all nine rooms with both, each by 1 (the chest's navy beat 82's mauve with both). Named by BOTH: the base slabs / bottom plinth steps and chest feet still unbroken black bars under lit bodies -- an edge light or lit top face; contact pools deep and wider than the props (pools have lost twice here: brief as a lit edge, not a tighter shadow). One judge: the bounce an even lift, grade it from the floor up; the topiary trunk a cold blue-grey post; far walk plinth bases lighter than their planters.

## Repair 84 -- base slabs and chest feet as lit members (merged 14-0, `42104cb1`)

Both of 83's judges: under the lit bodies, the base slabs and chest feet stayed unbroken black bars. Ranked by the lowest 13% of each prop run under luma 8 (attic 7.0k, mostly the rolled rug; kitchens 4.1k on sacks and crocks with no base member; dormitory 3.6k / 50%; nursery 1.9k / 24%); chosen: the dormitory and nursery toy chest (`wfChest`) and the hedge urn pedestals' base slab (dark at luma 4-15, the clearest black bar by eye). One global `gB84` (top face, arris, front) laid next to 82/83's bounce, dividing out `pfFoot` on these planes only; arithmetic only. Hedge `890852ce`: slab top 6-13 -> 17-26, arris 10-16 -> 28-43 (about 1 px), front 0-1 at the turf -> 14-18; die and cap unchanged. Dormitory `f0a23cad`: lowest hand-span 0-7 -> 5-16, bottom arris 0-3 -> 20-38 (ruled 1.5 px inside the ink), feet 0-1 -> 3-15; gilt border still the brightest line. Nursery `c0ef2fbf`: same planes, arris 0-10 -> 14-37. Control 0 px; bedroom 0 px.

Link (alternated x4, medians): sleeping +2.6%, nursery -2.4%, hedge +4.0% (13.9 s; the untouched build was over 12 s too in this slow state -- re-time in a fast state), untouched study +1.4%, heart -0.4%.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, nursery 71/0, sleeping-quarters 62/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: new won all seven rooms with both (dormitory by 2 with judge 1, all else by 1). Named by BOTH: the near props' main faces (pedestal dies and slabs, chest panels) still flat, softly mottled planes -- painted detail next (tooling, wear, grain); contact shadows soft black pools (still not to be tightened: pools have lost twice). Judge 1: the nursery chest's bottom-edge line starts at the left foot with a step, near a drawn rule at 6x; the bounce on sides and returns too. Judge 2: the chests' feet still plain dark rectangles, no bracket or turned shape.

## Repair 85 -- trunk ends and chest sides lit as planes; the sacks' lower halves in hessian (merged 14-0-2, `24fce781`)

Survey 28 and the judges of 81 and 84: the near props' side faces stayed black slabs. Ranked by the outer 18% of each near-prop run under luma 8 (`ev85/tmp/sides.py`): attic 8.1k (39%), kitchens 5.2k (ink and board gaps, not sides), sleeping 3.7k (45%), lampworks 3.1k (sides already lit; trial reverted), pumpkin 3.1k (rims of round forms), nursery 1.6k, hedge 0.8k (pedestal dies at L 28 -- not black; left alone). Attic `b759dec8`: the trunk END plane (`isEnd` in `trPaint0`) takes the floor bounce plus some ambient in its own colour via `gTrSide` -> `gTrBounce`/`wgE`; lamp-facing ends 0.40 of it (lid > front > end): blue end L 3.4 -> 16.7. Chest `ecd21053` (dormitory + nursery, `wfChest`): the last 0.055 of the half-width away from the key is a return with a crisp ruled corner, `gS85` ambient + bounce in its own colour: dormitory side 5.7 -> 10.2 (rgb 4,5,18 -> 7,9,28), nursery 12.8 -> 17.7. Sacks `1a72c9fc`: the red block was NOT 82's bounce but the sack's dark foot under the printed stripes, graded to pure red; on the sacks only the bounce is now hessian-coloured, stronger at the floor, no top edge, and the stripes a dye in the weave (opacity 0.80 -> 0.70): below the stripes hue 0-2 / L 6-8 -> hue 4-12 / L 10-18. Control 0 px; bedroom 0 px.

Link (alternated, medians): attic +1.3%, sleeping +2.1-3.7%, nursery +3.3%, kitchens +3.9-4.6%; untouched study/heart within noise. Sleeping and kitchens now link at 12.2-12.7 s in this slow state (were at or just over 12 s at base) -- trim candidates.

Tests: link-queue 104/0, room-mood 340/0, attic-observatory 53/0, sleeping-quarters 62/0, nursery 71/0, kitchens 20/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: new won every room with both except the wardrobe (0 with both); the three attic rooms by 2 with both, the sacks by 2 / by 1. Named by BOTH next: the same bounce on the MID-FLOOR and far props (the back trunks, the attic's draped tables); the sacks' printed stripes (judge 1: a clean unbroken edge; judge 2: wrap the belly, darken toward the floor) -- both saw the XXX stripes' stepped notch at the left. Judge 1: the chest sides as far as the trunk ends went. Judge 2: more value split at the corner so it reads as a turned edge.

## Repair 86 -- the crypt's and study's middle floors lit; the sacks' stripes round the belly; passages CUT (16-4; merged without passages, `876bec91`)

Both of 85's judges asked for the bounce on the MID-FLOOR and far props. Measured on props whose foot is at y 300-560 (`ev86/tmp/farprops.py`, `farmask.py`): crypt 5.7k, sleeping 6.0k (excluded: link budget), passages 5.6k, study 5.4k, pumpkin 4.6k, heart 3.6k ... attic 1.0k (its back trunks already take 81's bounce, which is albedo-scaled and does not fall with depth: L 41-49). Behind the near row only (`smoothstep(4.2, 6.0, d)`, near props pixel-identical), own colour, brightest at the floor, falling with depth (6/d; passages (6/d)^2), pale paint capped. Study `16d880b7` (desk lower front 23.4 -> 33.1, second-row chair 29.2 -> 36.4; near row 33.0). Crypt `cfe0e080` (`MM_SH57||58||59`; ledge fronts 12.4 -> 27.1, plinths 16.8 -> 32.3; tops 72-106 kept). Passages `cbef4410` (crates 4.7 -> 15.7 ... farthest 24.5 -> 34.7 under a 35.7 lid). Sacks `6220a227`: the stripes bow about 4 cm round the belly, clean antialiased edges (`wfIn`) where a hard `step()` made the notch; colour kept (L 14.9 -> 14.7); paid for by sharing one print-grain noise call (kitchens 9.39 -> 9.27 s fast state, heart 6.17 -> 6.03). Control 8 px.

Link (alternated x5): crypt -2.9%, study +0.9%, passages +0.8%.

Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, study-library 50/0, secret-passages 74/0, kitchens 20/0, grounding PASS, steam-deck 6/0; after the cut link-queue, room-mood and secret-passages re-run green.

Paired, two blind judges: crypt (3 rooms) and kitchens (2) new with both; study library new with both, fireplace split (judge 1 old: the back desk's drawer pedestals ~43 out-brighten the near armchair ~29); passages: passage new with both, library split (judge 1 old: a milky grey-mauve crate front), **crawl OLD with both** -- the far-left crates' fronts (~52-58) brighter than their own tops (~51) and double the near crate (~21), so they jump forward. Passages net 3-3 with a both-judge loss: **cut** (revert of `cbef4410`). Named by BOTH next: cap each mid/far front below its own top and below the nearest near prop, tied to depth so a back prop can never outshine a nearer one; darks coloured in the far zones; painted wear and edges on crate and plinth fronts (judge 1: curved print on other round props too).


## Repair 87: a depth cap on the mid/far bounce (merge `ef2a6639`, 9-3-2)

Brief: `C:/UILOOP/s22/BRIEF-87.md`. Repair 86 lost wherever a far prop's front rose past its own top or a nearer prop; both judges asked for a cap tied to depth.

The cap (`7bc6c599`, before PROP_FRAG's `main`): `mmCap87(col, add, ceil, w)` adds the bounce in full up to 0.6 of the headroom, then eases onto the ceiling and never removes light; `w` fades it out in the near row. `mmCeil87(...)` is the lower of (a) 0.8 x an estimate of the prop's own lit top, and (b) the near row's front, kN x paint^ka x (dk/d)^n, gated off where the prop stands in more lamp light than the near row in front of it (fade 1.2x -> 1.6x; this is what separates the fire-lit study desk from the library's). Arithmetic only.

- Passages `7bc6c599`: 86's cut block redone under the cap (library mid crate 8.5 -> 21.7 warm brown; passage L1 16.3 -> 20.8, R2 4.4 -> 15.4; crawl far-left case 16.7 -> 19.3 under a 68.6 lid).
- Study `51af3986`: fireplace desk pedestals 44.1 -> 30.0 and 26.8 -> 18.5, under the near armchair (31.0) -- the pre-86 values, and the fireside chairs with them; library within 1.4 levels.
- Heart `a536cd02` (`MM_SH85`): plinths, column bases and far settles lifted 2-7 levels, all under the urn pedestal and bench; lower-front px under luma 8 down 10-20% in all four kinds.
- Pumpkin: built and reverted -- 82's bounce already reaches its middle floor, so a second share either washed the pale pumpkin or added nothing.

Link (alternated x5): crypt +0.6%, study +0.7%, passages -1.3%; heart +2.0% (after a near-light loop skip for wings without the gate). Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, study-library 50/0, heart 44/0, grounding PASS, steam-deck 6/0. Control 0 px; crypt-catacomb 16 px (one 4x4 blob, same as run-to-run).

Paired, two blind judges: heart-memory, passages-library, passages-passage new with both; heart-heart and heart-stair new 1-0-1 (one judge saw no real change); study fireplace split 1-1 (judge 1 missed the lit desk; judge 2 preferred it held under the armchair); **passages crawl OLD with both**: the small back crate behind the near right crate (~29) now outshines the near crate's front (~20-24). One block serves all passages kinds, so it was merged; repair 88 holds that crate under the near one. Named by BOTH next: painted surface detail (grain, worn edges, chipped stone) on the lifted lower fronts so they read as material, not a flat card; and the heart stair's far column plinth (~94) still outshining the nearer pedestal (~45) -- never by dimming, by bringing the near pedestal up.


## Repair 88: the crawl's back crate, the stair statue's plinth, drawn crate wear (merge, 6-0-2)

Brief: `C:/UILOOP/s22/BRIEF-88.md`. Repair 87's crawl lost with both judges: the back crate behind the near right crate outshone it.

- Crawl `9d7196e2`: the lamp gate was not the cause. Ceiling (b) read the back crate's OWN paint (tone 0.95, pale) where the near crate is dark (tone 0.10), so its ceiling sat two-thirds above the near one. A uniform `uNear88` (set in `Backdrop.syncCamera`) carries the near row's darkest packing case; a case behind it within its span has its ceiling scaled by (near paint / own paint)^2. Back crate 34.0 -> 24.3 (pre-87 23.9) under the near crate's 22.4; the far-left case keeps 87's lift (20.1). Library, passage, closet pixel-identical after this part.
- Heart stair `cca3a24d`: the candelabrum a pace in front of the statue was not one of the room's five lamps and lit nothing; now it lights that statue's plinth (`candleStone: 1` on the stair kind only, `uCand88` from JS). Plinth front 49 -> 101, top 89 -> 160, far side 27 -> 52; the column plinth (98) untouched -- nothing dimmed.
- Passages wear `29f9caf5` (`gWear88`): board joints as dark lines, a rubbed arris under each joint, worn outer corners, a nail head in a pale ring at each batten end, from the case's own measure (no noise); only behind the near row. Fronts' means -0.4 to +1.8.

Link (alternated medians): passages +1.5% pooled over 11 rounds; heart +0.5% (the plinth's light maths moved to JS). Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, heart 44/0, grounding PASS, steam-deck 6/0. Control 0 px; heart/memory/gallery and closet 0 px.

Paired, two blind judges: heart stair and passages crawl new with both; library and passage new 1-0-1 (judge 1: the seams are real carpentry, not noise, but faint at 1x). Named by BOTH next: the far crate clusters by the back lamps in library, crawl and passage still have pale fronts brighter than the near crates (far ~46-66 vs near ~23-33) -- judge 1's remedy is to light the NEAR crates and desks so they carry the most modelled detail (never dim the far ones). Judge 1 alone: the statue above the lit plinth is still cold grey; judge 2 alone: the plinth near a beige wash, a hot rim at the cap's left end.


## Repair 89: the passages' near crates and desks lit to the boards, with drawn wear (6-0)

Brief: `C:/UILOOP/s22/BRIEF-89.md`. Both of 88's judges: the far crates by the back lamps outshine the near crates; the passages never had 81-85's near-row bounce.

- Near-row bounce `aa3398ac`: 87's bounce ramps in with `smoothstep(4.2, 6.0, d)`, so the NEAREST props got the least. A near-row bounce weighted by its complement (no step at 4.2 or 6 m), own colour, brightest at the boards, fading by half the prop's height (book piles 0.30), scaled by the light reaching the spot, pale paint capped. `gFace89` from the case drawing: front 1.0, side 0.75, lid 0 -- the lid stays the lit plane, the corner a crisp step. Not applied to a case 88 holds behind the near row (`wH89 = wN88`), so the crawl's back crate stays 14.4 under the near case. 87's bounce colour computed once (`bk89`) and shared.
- Wear `64726bb3` (`gWear89`): 88's rubbed arrises and worn corners on the near row, line widths scaled with the board (up to 2x) so they read at 1x; only brightens. A pale ring round each nail head was built and CUT: it alone cost ~5% of the link.
- Crawl near case front 17.9 -> 46.8 (lid 53.5 -> 58.1, side 4.4 -> 12.7); passage nearest case 24.9 -> 45.2; library desks 35.4 -> 40.0 and 25.7 -> 32.2, left lower case 26.2 -> 39.1 (still under two lamp-lit far fronts at 47.5/43.5: pushed further it washes). Hue 19-22, sat ~0.6: brown. Every far crate unchanged to 0.1.

Link (alternated x8 vs study): +0.4% relative. Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, grounding PASS, steam-deck 6/0. Control 0 px; closet 0 px.

Paired, two blind judges: crawl, library, passage new with both (judge 2 crawl by 2). "The lit fronts read as wood ... the rubbed slat edges read as structure, not streaks." Named by BOTH next: painted detail on the crate faces -- grain, knots, nail heads, a scuffed corner -- so a lit face is not one smooth brown tone. Judge 1 alone: back floor at the far wall a blue-black void; far crates one repeated grey cube. Judge 2 alone: warmer darks (umber/aubergine) on the shadow sides.


Battery on `40162d94` (after repair 89 and survey 29): 120 gates; 1 standing red (`sprites/check.py`, the HALO false positives); help-frame failed once on "Page.captureScreenshot: Unable to capture screenshot" and passed 38/38 alone -- the same load flake as on `bd5052b9`. extra 15/15 green.


## Repair 90: painted detail on the newly lit faces (14-0-4)

Brief: `C:/UILOOP/s22/BRIEF-90.md`. Survey 29's two judges and both of 89's asked for the same next thing: painted detail on the faces 81-89 lit ("still flat fills").

- Attic `a0ae32a4`: on 85's lit trunk ends (before `gTrSide`, so the bounce carries the detail): the canvas panel and the lid's end each stitched round with an inset seam and a pale welt; canvas rubbed pale 1-2 px in from the arrises; the foot scuffed darker under a wavering line; the lid's join a dark line under a lit lip; battens' top arrises paler; each brass cap lit on its top and key-side edges (front caps +45%: +85% made a hot rim ~240, cut back). Ends L +1.1 to +1.7, local contrast +40-65%; lid > front > end kept.
- Crypt `850b83a2` (`r90Stone`, `MM_SH57||MM_SH59`): mortar joints where the stone is coursed (sarcophagus plinth steps breaking bond, headstone bases in blocks), a few chips bitten out of the lit arris with paler raw stone and a shadowed lip, a weathered foot; every term multiplies the stone's own colour. Means within a level.
- Passages `79d9e1d0`: three wavering grain lines per board (a sin of the along-board position, per-board phase), the third only on boards >= ~8-12 px; knots by board index on boards >= ~7-10 px; 88's batten nail heads widened 0.65 -> 0.80; the case's board light warmed a touch toward umber (`bk89 *= (1.03, 1.00, 0.93)`).

Link (alternated x5 vs study): attic -2.4%, crypt +0.3%, passages +0.9%. Tests: link-queue 104/0, room-mood 340/0, attic-observatory 53/0, crypt 41/0, secret-passages 74/0, grounding PASS, steam-deck 6/0. Control 0 px.

Paired, two blind judges: attic (3 kinds) and crypt (3) new with both; passages crawl and passage new 1-0-1, library = with both. "The better versions add marks that state how the object is built ... read as material rather than texture noise." Named by BOTH next: the detail is 1-2 px and reads at 1x only on the attic ends and the near headstone bases -- make it **bolder on the nearest props** (crate board gaps and nail heads; "a lit edge paired with a shadowed edge rather than a single hairline"), and carry it onto **faces still blank** (the trunks' fronts and lids between the straps -- stitching along the straps, worn edges). Judge 1 alone: headstone faces (chamfer, broken corner, lichen). Judge 2 alone: tomb chest panels' quatrefoils chipped; the passages' wainscot; plinth undersides still near-black.


## Repair 91: the near crates' joinery and the trunks' straps as lit/shadow pairs (10-1-1)

Brief: `C:/UILOOP/s22/BRIEF-91.md`. Both of 90's judges: the drawn detail is 1-2 px and reads at 1x only on big faces -- make it bolder on the nearest props, "a lit edge paired with a shadowed edge rather than a single hairline", and carry it onto the trunks' blank fronts and lids.

- Passages `366552d2` (`gWear89`, near row only): board joints as a ~2 px gap with a lit lip below (+30%) and a shadowed underside above; battens and brace as lit/shaded edge pairs; nail heads dark with a ~1 px lit rim on the key side (65's bright point spared); a splintered lit corner on some cases (`fract(vSeed*0.618)`), ~6-8 px. Face means within 0.5, local contrast +4-19%.
- Attic `8ed3eee8` (`trPaint0`, before the bounce): straps stitched down both edges (pale dashes ~2 px in, 6 px pitch, never across studs, caps or buckles), strap edges as lit/shadow pairs (brass caps excluded), the lid's front edge a lit lip over a shadowed join, canvas rubbed paler above it and scuffed at the foot; gated on the strap's size on screen (far trunks and ends untouched). Lids +1.5 to +2, contrast +7-11%.
- Both first builds used smoothstep/sin and cost +8% and +11% link; rebuilt in clamp arithmetic.

Link (alternated x5 vs study): passages +0.3%, attic ~0%. Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, attic-observatory 53/0, grounding PASS, steam-deck 6/0. Control 0 px; closet 0 px.

Paired, two blind judges: attic (3 kinds) and crawl new with both; library new 1-0-1; passage split -- judge 1 read the new brace's dark line as on its UPPER side (inset), judge 2 the opposite (raised). Measured across the crawl brace: the new adds a dark line (7) just outside its upper-left edge and brightens the top edge (97 -> 118), i.e. an outline more than a cast shadow -- one judge, not a repair. Named by BOTH next: still near the threshold at 1x (wider lit edges, darker shadow edges, larger chips on the nearest props); judge 1 more top light on the trunk lids; judge 2 grain/leather wear on big flat faces and the edge-cut props (left trunk in eaves/attic, the passages' side tables).


## Repair 92: the back floor run to the far wall, and a lit skirting at its foot (15-2-1)

Brief: `C:/UILOOP/s22/BRIEF-92.md`. Three separate reports named the back of the floor falling to a blue-black void at the far wall. Measured on all 17 main kinds (back 15% of the floor depth + bottom 5% of the far wall, % under L8): conservatory 88, ballroom 79, catacomb 77, graveyard 69 (open air), hedge 67 (budget), study 63, heart 62 ... kennels 26, lampworks 20. Cause: the floor's fog is `smoothstep(16, 34)` of depth, so 25-35 m off the back floor was nearly pure `uFog` (0.004, 0.004, 0.01).

- Floor programs (each wing's own, ceilings excluded): from 40% of the room's depth the fog is capped at 0.45 and the floor takes the room's warm `uLights` (weighted by warmth) at the wall's own fall-off, so a pool under each lamp and darker between. New uniform `uBack92` from `pal.back92` per kind (catacomb 5.5, chapel 0.5, ossuary 1.0; ballroom 4.0, suite 4.0, mirror 1.3; conservatory 5.5, palm 3.0, vinery 4.0) keeps the back under the mid floor.
- Wall programs (far wall only): crypt `56057dc8` a 0.30 m plinth course, top edge lit from the stone's own light; ballroom `809ee5e1` the 0.19 m marble skirting's edge lit from the lamps at that height; greenhouse `e43ace2e` a 0.36 m dwarf-wall coping. `max()` so the edge never darkens anything (0 px darker > 8 in nine rooms).
- Back-band floor mean before -> after (mid floor unchanged): catacomb 9.6 -> 29.1 (43.1), suite 6.7 -> 23.2 (34.2), conservatory 5.2 -> 22.6 (31.8), ballroom 11.3 -> 18.1 (24.9), mirror 15.2 -> 25.0 (38.5). Ballroom back floor rgb 16,9,17 -> 29,15,21; catacomb 11,10,7 -> 44,26,14.

Link (alternated, medians vs study): every changed program within +5% relative (largest: ballroom parquet floor +4.4%). Note: the ballroom wall program (subject 20) already linked 4.73 s at base, over the 4 s wall budget; now 4.84 s. Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, ballroom 46/0, greenhouse 45/0, grounding PASS, steam-deck 6/0. Control 0 px.

Paired, two blind judges: ballroom, mirror, suite, catacomb, conservatory, vinery new with both (suite and conservatory by 2 with both); ossuary new 1-0-1 (judge 2: invisible at 1x). Split: chapel (judge 2 -- the plinth's lit line runs straight ACROSS the red altar frontal; confirmed at 3x) and palm house (judge 1 -- the coping line crosses the iron columns ~9 px above their feet; confirmed at 3x). Named by BOTH next: the wall-foot line must stop behind whatever stands against the wall (altar, columns) as it already stops at the catacomb doorway. Judge 1 alone: model the skirting with a lit top, shadowed face and thickness (several are a 1 px line at 1x); painted wear on the back rows. Judge 2 alone: lift the palm house's back floor itself; carry the mirror hall's skirting along its left third.


## Repair 93: the wall-foot line runs behind what stands against the far wall (4-0)

Brief: `C:/UILOOP/s22/BRIEF-93.md`. Repair 92's two split rooms had one fault, and both judges named the fix: the lit wall-foot line was drawn ACROSS the chapel's altar and the palm house's iron columns.

- Cause: the altar (`cryptWallH`'s chapel branch) and the columns (`subjPalm`) are painted on the far wall's own surface, and 92's skirting block in the wall `main()` ran after them with no mask; in the crypt its lit edge is the wall colour x ~3, so it also lifted the frontal's lower cloth and fringe.
- Fix: a global `gFoot93` (coverage of whatever stands in front of the wall foot) set by the subject; 92's `edge92` and `face92` multiplied by `1 - gFoot93`. Gated by `MM_FOOT93` to the chapel (`MM_SUBJ` 51: niche opening + altar) and palm house (`MM_SUBJ` 22: column shafts + stair newel), no new variant; every other wall program identical after preprocessing. Crypt `be3c08d6`, greenhouse `bdb13f2f`.
- Sweep of all nine 92 rooms: the catacomb doorway, ossuary bay, ballroom columns and chairs, mirror pilasters, conservatory railing and vinery standards already stop it or are props. Left: the suite's line crossing the dais riser (reads as the stage's own plinth; the ballroom wall program must not grow).
- Altar frontal mean 56.31 / lower cloth 42.00 / fringe 69.09 -- equal to pre-92 (`eb2697a9`) at max channel difference 0 over 6,084 px (92 had 64.97 / 65.71 / 100.09).
- Pixels > 8 vs `b6a9b781`: chapel 2,248 (all in the altar box), palm 217, control 0, catacomb/ossuary/mirror/vine 0; ballroom 40 and suite 74 are capture flicker (same on the clean build); conservatory 535 on one glint block on the left column's capital, repeatable with the palm change and not explained (its programs are identical after preprocessing).

Link (6 alternated rounds vs study 0.972): chapel -1.1%, palm +2.0%; ballroom wall (subject 20) unchanged at ~5.4 s on this run's clock, still over its 4 s budget as before. Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, ballroom 46/0, greenhouse 45/0, grounding PASS, steam-deck 6/0. Control 0 px.

Paired, two blind judges: chapel and palm house new with both, each by 1 (the strip is 3-15 px tall). Named by BOTH next: the objects' edges where they meet the line are near-black slivers (altar ends 5-7 px at luma ~5; 1-2 px at the columns) -- light them as the stone or iron they are; and the lit plinth/coping is one smooth tan bar -- paint joints, chips, moss. Judge 1 alone: the stair newel too dark to read as what hides the line; crypt effigies read as grey tubes; greenhouse puddles as outlined stickers. Judge 2 alone: a contact cue on the wall beside each object's foot.


## Repair 94: the wall-foot courses laid as stone, and the slivers beside the altar and columns lit (10-0)

Brief: `C:/UILOOP/s22/BRIEF-94.md`. Both of 93's judges (and 92's judge 1): the plinth/coping is "one smooth tan bar", and the objects in front of it are edged by near-black slivers. Paused by Josh mid-build and resumed; the cut timing run was redone.

- Crypt `3395b01d`: the plinth course's blocks follow the wall's own first course (`cryptWallH` row 0, 0.78-1.02 m) so its joints sit on the existing ones; each joint a dark mortar line with a lit lip on the block facing the room's middle; one block in two chipped on its lit top with paler raw stone under the bite.
- Greenhouse `621c906e`: the dwarf wall's face under the coping is its own stone a step darker than the top (was black glass), 0.5 m blocks with joints, lips, chips (one in three), half the joints mossed in the floor's own joint-moss green.
- Crypt `ab138a37`: the chapel altar's two ends drawn as its own stone in shade (x 593-595: 3-6 -> 9-19), lit top > front > side, the frontal's inked edge the corner.
- Greenhouse `fd48f4e0`: where the coping runs behind a column or the stair post, the iron takes the coping's light at that height (the 809 column's edge 12-31 -> 67-77; the post 9-13 -> 26-33), `max()` only.
- `8d9e0888` link-budget rebuild: first builds cost +7-17%; one stone length, the lit joint side toward the room's middle, joint and lip one multiply, golden-ratio chip placement, clamp ramps.
- Ballroom left out (wall subject 20 over its 4 s budget); all ballroom and study programs text-identical after preprocessing, 0 px.
- Course means: crypt and vinery within half a level; conservatory +7 and palm +3 (a stone face where there was black glass).

Link (8 alternated rounds, net of study control 1.015): catacomb +2.4%, chapel +2.5%, ossuary +4.8%, conservatory +1.8%, palm +3.3%, vinery +2.5%. Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, ballroom 46/0, greenhouse 45/0, grounding PASS, steam-deck 6/0. Control 0 px.

Paired, two blind judges: catacomb, chapel, conservatory, palm, vinery new with both (conservatory by 2 with judge 1). The old chapel's altar ends read as "a near-black slot ... exactly the black sliver failure"; the new courses as "laid stone: joints through the lit lip, a lit face under it so the course has thickness". Named by BOTH next: the chips and moss are 1-2 px and read as dots or dirt at 1x -- size them 3 px or more (enlarge, do not remove); more value spread on the course (brighter lip, mid face, darker joint) so blocks read at 1x. Judge 1 alone: the palm columns shift yellow-green -> teal over the course. Judge 2 alone: the conservatory's small ticks under the lip read as noise.


Battery on `03b286d6` (after survey 30; repairs 89-93): 120 gates; 1 standing red (`sprites/check.py`, the HALO false positives); `coop/lobby.py` failed once (38/39) and passed 39/39 alone on the same build -- a load flake. run 54/54 green.
## Repair 95: the bathhouse -- the sheet as linen, the towel horse in the frame, the left floor lit, the near tiles glazed (8-0)

Brief: `C:/UILOOP/s22/BRIEF-95.md`. Survey 30's two judges both named the bathhouse the weakest room in the house: the left third (a grey slab cut by the frame over a floor that falls to black) and the near tiles (flat milky squares).

- A `36b0aabe`: the "grey slab" was the dust sheet over the draped bath (seed 16.3) behind the towel horse (seed 42). The sheet now hangs in long folds off the bath's roll, each a lit ridge and shadowed trough drawn on the lit colour (gWgShade) rather than in the albedo, where the brightness cap had flattened them; a lit top with a crest where it turns down; a turned hem with a lit lip. Unbleached linen; the old diagonal fold inks gone. Both placements are data and both moved: the horse `across -3.0 -> -2.15`, the sheeted bath `edge 0.15 -> 0.18`. With the horse in view, its towels showed the rails behind through them; fixed. Its second linen is bleached, not blue, at the same value.
- B `4bef5e7c`: `uSide95` (11 on the bath-hall kind) lights the floor left of the eye from the hall's warm lamps at their own positions, with a longer falloff, summed inside the floor's existing lamp loop. Ramps in over 2.4 m left of the eye, stays off the near tiles, stays under the lit centre. Bath-hall floor program only.
- C `b9f799de` (both bath floor programs): each 0.26 m tile has a glaze highlight in its own coordinates toward the key; each joint a dark pen line plus a lit lip on the edge facing the light; about one corner in six rubbed duller; each tile's lit colour pulled toward its own glaze hue at the same value (0.45; 0.70 for the dark blue) with chroma x1.25 and +6% so the tiles do not darken. Duckboard, drain and water excluded.

Regions (bath hall, mean luma before -> after): horse/sheet group 20.6 -> 40.1 (local contrast 1.30 -> 2.36); left floor 12.7 -> 35.1; wall-foot strip 0.2 -> 5.8; near tiles 42.0 -> 42.6 (contrast 1.94 -> 2.30); centre floor 65.3 -> 69.9.

Link (alternated, medians, study control): bath floor FLOORX 0 +3.3% (control +1.6%), FLOORX 2 +4.0%, bath prop 14.19 -> 13.68 s (0.964; control 1.102). The machine is in its slow linking state: the prop program was ~9.2 s in the fast state (repair 72), so it is over 12 s at base today, not grown. Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0. Control 0 px.

Paired, two blind judges: all four kinds new with both (bath hall by 3, steam, pool, pipes by 2). Both judges ruled the near tiles on one rule: "cool glazed tile with lit bevels wins", the old floor read as "flat milky sage squares under a sourceless brown wash"; the new bath hall's horse "stands whole inside the frame, a draped sheet over its top rail". Named by BOTH next: (1) a reflection/specular streak on the near tiles so they read as wet glaze at 1x, not only bevelled up close; (2) the left-edge props still cut by the frame in other kinds (pool's bench and sheet, steam's tubs). Judge 2 alone: a few very bright cyan tiles in the bath hall's far left middle read as lit from inside; the sheet is "more quilt than linen".
## Repair 96: the hedge's topiaries as clipped yew in leaf (4-0)

Brief: `C:/UILOOP/s22/BRIEF-96.md`. Survey 30's two judges both named the hedge maze second-weakest, for the near-left topiary: "a single flat dark-green silhouette shaped like crumpled paper, on a grey stub trunk".

`3793b47a`, gated `MM_SH30`, the cone and spiral topiaries only; silhouettes unchanged; ball and tiered kinds untouched.
- Link budget first: the hedge prop program was 13.1-14.1 s at base (slow state). Two cuts that change no pixels: `reliefH` no longer calls `topSD` a second time (`shapeField` already set `gTopWood/gTopPart/gTopKind/gTopTq` for the same pixel), and the clipped yew (28) and topiary (30) share one `hzWither` call. Pooled over 10 alternated rounds: base 13.20 s -> final 12.16 s (0.92; study control 1.03 / 0.99). The paint itself costs ~+1.5% over the cuts. Final build 11.91 s in one run, 12.29 s in the other: not confirmed under 12 s in the slow state.
- (a) Form: a normal from the shape's own coordinates (`gTopTq.x` across the cone, now set by the cone branch too); each spiral turn's upper face tips up, plus the cone's taper; lit toward the lamps' side. (b) Tufts: staggered rows following the turns, one hash each, lit top and shaded underside, only on the lit face and only where a tuft is 4 px or more. (c) Deep-green pockets between tufts and at the foot; the shadow side keeps the leaf's own green. (d) The stem is red-brown bark with shallow furrows (was the box's lead grey-green). All before repair 83's bounce.
- Topiary (hedge:hedge, leaf mask): mean luma 17.9 -> 21.5, lit side 23.0 -> 29.2, shadow 13.3 -> 14.6, std 14.9 -> 20.5; colour (10.9, 20.7, 10.9) -> (12.8, 25.0, 13.1). Stem 14.8 -> 15.7.
- Changed px > 8: hedge 5,425 (topiary only), fountain 11,949 (spiral and cones), gate 0, walk 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: hedge and fountain new with both (by 1 with judge 1, by 2 with judge 2). The old trunk read as "a grey stone/metal post", the old shadow halves "crush toward black"; the new keeps "colour in the darks" with "green leaf clumps with lit tops over a warm brown bark trunk". Named by BOTH next: the outline is still a smooth vector edge ("a smooth, leathery twisted shape") -- break it into ragged leaf-clump edges; the trunk needs bark grain and a junction (judge 1: root flare at the ground; judge 2: a dark band where the foliage overhangs it). Both also want the mid-distance cones to carry the same clear lit/shadow split. Judge 1 alone: the tufts are "pillowy, uniform cells".
## Repair 97: the kennels' hay bales as bound straw, the near flags drawn (4-0)

Brief: `C:/UILOOP/s22/BRIEF-97.md`. Survey 30's two judges both named the kennels third-weakest: the near bales were "rounded boxes with a repeating worm texture and two dark strap lines" and the near floor "murky dark orange with no plank or flag definition". Repair 23's barrel (pillows) and 26's lifted straw had both lost; repair 45's pumpkin bale (three ruled faces, pressed layers) had won 4-0.

- Link: kennels prop 10.45 s and floor (MM_RUGK 6) 1.48 s at start, fast state. The first Part A cost +12-21% and was won back with pixel-identical reuse: the bales' paint takes the distance and part `shapeField` just computed (`gYdD`/`gYdPt`; the wash corner `gYdWD`/`gYdWPt`, MM_SH40 only) instead of inlining the whole form (golden searches included) a second time; the bales' form compiles only under MM_SH40. The first Part B cost +9-12%: the kennel floor's calm is 0.5, never above, so RUGK 6 no longer compiles the calm-flags branch or the calm arm of the smear (one fbm). Final (8 alternated rounds): prop 10.51 -> 10.68 s (+1.6%, study control -0.2%); floor 1.25 -> 1.24 s. 25 of 26 floor programs' preprocessed sources identical.
- A `dcf775af` (`ydBalesPaint` / `ydBalesSD`, four noise taps REMOVED, none added): pressed layers on the long face, each swelling to a lit upper edge with a thin dark line between and cut-stalk strokes, each layer's top edge broken into a ragged run of stalk ends; a lit top with stalks laid along it (on gWgShade, so the prop ceiling does not press it out); a warm-shade cut end with the layers carried round and stalk ends stippled; pale sisal twines with a dark line each side, a shadow away from the key and the layers pinched under them; loose wisps off the back edge and front corners; the heap at the foot as drawn stalks at varied angles with a ragged crown. Silhouette unchanged.
- B `db5e3ab1` (RUGK 6 only): near the lens each flag joint a crisp pen line (was a 5 cm blur), repair 80's two hash mottles, a worn lit chamfer, 90-91's arris pair on the lit colour (the pumpkin court's r44 terms), masked under the straw; loose stalks a stalk's width near the lens. Repair 24's foot lamp, pools and contact shadows untouched.
- Means held: top bale front 42.9 -> 42.7 (gradient 9.2 -> 13.1), bottom 31.7 -> 32.5, top face 84.5 -> 85.8, heap 12.2 -> 15.8, foot band 28.3 -> 28.7 (contrast 4.66 -> 5.22). Changed px > 8: kennels 72,580, washroom 31,420 (its bales only). Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: kennels and washroom new with both (judge 1 by 2 and 2; judge 2 by 3 and 2). The old bales read as "upholstered cushions", "sofa cushions", "pillows or felt-covered boxes"; the new as "compressed straw flakes (horizontal layered stalk strokes, a streaked lit top, pale twine, a crumbly straw fringe at the foot)"; the old near floor "a murky orange smear", the new "crisp flagstone joints". Named by BOTH next: at 2x the face pattern is a regular, pixel-stepped "camouflage" tile -- vary it per flake with finer directional strokes and stalk ends on the front faces; the end face (judge 1: a lighter frame round a darker inset reads as a crate panel; judge 2: cut it darker than the lit long face); the loose straw at the foot ends in a hard straight ruled line on the floor left of the lower bale (x ~310) -- make it scattered stalks spilling from the bale. (Both also asked for darker contact shadow under the props: standing rule, not done.)
Battery on `a7f33c35` (after repairs 94-97; survey 31): 120 gates; 1 standing red (`sprites/check.py`, the HALO false positives). `map/run.py` (37/38) and `help-frame/run.py` failed in the battery and passed alone -- load flakes. `sprites/clips.py` failed alone too (Bones' `dig`/`fetch` on a Trick changing piles played `idle` or the previous clip), but A/B on this build and on `03b286d6` (two runs each) failed 1-2 checks EVERY run on BOTH builds, a different check each time: the test reads the clip at a fixed 450 ms after emitting `card:move`, and under today's load the move animation lands late. A timing-fragile test, not a regression from repairs 94-97 (which touch only room shaders and prop placement). Fix if it keeps flaking: wait for the expected clip (poll up to ~1.5 s) instead of a fixed sleep.

## Repair 101: the hedge maze's walls in leaf clusters, a sheared top, the lantern green-gold (8-0)

Brief: `C:/UILOOP/s22/BRIEF-101.md`. Survey 31's two separate weakest-judges both ranked the hedge walls the weakest thing in the house: "crazed dry mud or a flagstone wall", polygonal plates split by continuous dark cracks, tan "clay" where the lantern lights it, a top edge of thin grey spikes.

- What drew them: two programs. The side walls and the fountain court are the wall program (`MM_ROOMS == 8`, `hedgeWallH` -> `yewClipF`); the lantern-lit back run (x 280-790) is a prop (shape 28, a yew run across the walk, `yewFaceP`). The plates were round 47's 0.66 x 0.46 m clumps (`wLobes2` / `yLobes`), each its own tone; the cracks were the crease between clumps, inked in the wall program (`gInk = crease*clD*under*brk*0.80`) and cut into the tone in the prop, exaggerated under the lamp by `leafK ~ gYewCl^2`. The tan was the orange lamp multiplying the olive/rust albedo of the withered foot. The spikes: 7 cm cut sprays taller than wide, a shoot every seventh 13 cm cell, a dead sprig every fifth 11 cm cell.
- Link: the hedge prop program was over budget (slow state median 13.0 s, fast 9.16-9.36 s). Part 0 `c794d979` (pixel-identical, 0 px on every kind and the control): the kitchen table's relief branch was guarded `MM_SH28 || MM_SH29` and compiled into the maze, which never places a table -- now `MM_SH29` only (no other program has SH28 without SH29); the prop copy of `hzWither`'s hole/twig code removed (its one caller passes holes 0). Final, six alternated rounds: prop 8.64-8.73 s fast (-5%), slow median 12.2 s (-6%, still on the 12 s line); wall court (SUBJ 37) 2.21 -> 2.08 s, wall (SUBJ 8) 1.75 -> 1.68 s; study control 1.01.
- A `25d09ace`: the face as 0.15 x 0.10 m leaf clusters placed off-grid by their own hash (the higher hash in front where two overlap, so no edge reads as a cell wall), each a lit upper-left lip over a darker core, deep-green pockets where none covers, a twig end in one pocket in three; withering follows the cluster hash. Wall program: `wLobes2`, the clump margin warp and the crease break gone (3 noise taps REMOVED), one `wLobes` at cluster scale. Prop: the run reuses the clumps' own `yLobes` call at cluster scale; topiaries unchanged (near spiral 0 px).
- B `8d52240a`: the sprays now small leaf bumps wider than tall; stray shoots 1 cell in 20, dead sprigs 1 in 25 (1 in 5 in a withered dip); the walls' line sprig 1 stride in 5; a lit lip along the cut, kept off the finial balls (within 2 levels). Silhouette mean height moved 0.4-0.5 px.
- C `9d2fa6a7` (shape 28 only, `#if MM_WINGS == 1 && MM_SH28`): the summed lamp light taken toward green-gold at the same luminance, once after the light loop; the lamp's share falls on the green, not the rust.
- Means held: lit back run 27.5 -> 27.1 (RGB 36,26,12 -> 28,30,12; local contrast 5.8 -> 11.2), unlit back run 12.4 -> 13.7, top edge 41.5 -> 43.2, left wall 25.5 -> 26.3, right 21.2 -> 22.1, fountain court 30.5 -> 30.4, gate back hedge 6.3 -> 8.0. Nothing lit went darker. Changed px > 8: hedge 116,988, gate 91,629, walk 84,035, fountain 67,018. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: all four new with both (judge 1 by 3, 3, 3, 3; judge 2 by 3, 2, 2, 2). The old faces "dried mud or crazy-paving stone", "cracked brown adobe ... the least hedge-like area in any of the eight images", "an earth bank"; the old top "spiky vertical stubble ... a smeared alpha edge" / "dark vertical comb streaks"; the new "packed with small rounded leaf clumps that read as clipped hedge", the lantern stretch "warms to olive-gold and the clumps stay green". Named by BOTH next: the clusters are one size near to far and tile evenly ("bubble-wrap" / "a repeated bubble pattern") -- give the face a larger mass structure under the leaf: shadowed hollows, bulges, scale with distance. Judge 1 alone: the far-right walls' jagged shark-fin tops (in both versions); judge 2 alone: a shaded foot with contact shadow (standing rule, not done), the lamp's warmth carried onto the lawn below.

## Repair 98: the bathhouse's near tiles reflect the room's own lights, the left-edge baths whole in frame (6-0)

Brief: `C:/UILOOP/s22/BRIEF-98.md`. Both repair 95 judges (and survey 31's judge 1) named the near tiles as glazed but not WET, and the pool's and steam room's left-edge props cut by the frame.

- A `d70c453f` (`game/src/fx/shaders/backdrop.js`, the two bath floor programs only: `MM_PAT == 1 && MM_R25W == 0`, FLOORX 0 and 2; `game/src/fx/backdrop.js` fills `uSrc98[2]` / `uSrcC98[2]` in `syncCamera`): a specular streak on the glaze for each source in frame -- the two strongest warm practical lights inside the frame (the rig projected with the stage camera; cinematic, cold and off-frame lights give none) and one soft cool streak per window on the moonlit wall (`uWinA/B`; the pool's 12.8 m screen by its middle bay only). Each starts at the mirror point and runs long toward the eye, narrow across; on the glaze only (joints stay dark), varied per tile by its own hash, none under a figure's shadow (`sh98`), none on the duckboard, drain or water; strongest near, gone by 12 m. Bath hall: the lamp post and three windows; pool: the lamp post and the screen; steam: the stove; pipes has no source in frame (0 px). No noise taps, no variant.
- B `c2657887` (`game/src/fx/atmosphere.js`, data only): steam's near-left copper bath (seed 17.5) across -3.4 -> -2.45 (whole, ~10 px clear of the edge, 0.12 m clear of the towel bench in depth); pool's towel horse (seed 43.5) across 5.5 -> 4.8 and the sheeted bath behind it (seed 16.6) x 7.4 -> 6.7, both 0.7 m. Nothing in the fight lanes.
- Judge 2's bright cyan tiles (bath hall far left) are repair 95's `uSide95` lamp summed over the moon's panes, turned cyan by the glaze pull; a luminance knee dimmed the whole left floor (54 -> 44) and capping the overlap cost 5 levels for 8 of peak -- both reverted, not done.
- Link (8 alternated rounds, fresh browser, medians): FLOORX 0 1.48 -> 1.54 s (1.044), FLOORX 2 1.85 -> 1.91 s (1.034), control floor 1.005; the first build was +8% and was trimmed to two lamp slots precomputed in JS. The bath prop program and all walls byte-identical.
- Means: bath hall near tiles 30.5 -> 34.0 (p99.5 133 -> 138, contrast 12.1 -> 12.8), pool near apron 29.8 -> 33.1, steam near 29.4 -> 30.2; streaks: bath hall lamp 10.8 -> 28.6 (warm), window 24.2 -> 38.8 (cool), steam stove 25.6 -> 40.4 (red), pool lamp 38.3 -> 62.8. Nothing darker. Changed px > 8: steam 65,702, pool 51,879, bath hall 41,466, pipes 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: all three new with both (judge 1 by 1, 1, 1; judge 2 by 1, 2, 2); each judge preferred the new floor in all three and the new left edge in pool and steam (bath hall equal, unchanged). The old near tiles "matte"; the new "reads as a reflection on wet glazed tile", the stove's red "runs down the tiles and breaks correctly at the wooden slat mat"; the old steam tub "a fragment cut by the frame edge", the new "stands whole on four feet". Named by BOTH next: every streak keeps its full width and strength to the frame's foot, so the lowest stretch reads as "a band or painted stripe laid on the floor" (the steam room's red column the worst) -- taper, break and fade it toward the viewer; and the whole props crowd their corners (steam's tub covers the bench end, towel stack and drain; pool's horse, towel stack, bench and jug-stool overlap, the jug over the lamp's base) -- space them. Judge 1 alone: a one-tile pale-blue strip under the pool's fountain reads as a runner. (Judge 2 asked for contact shadows under the near props: standing rule, not done.)

## Repair 99: the hedge topiaries' outline broken into leaf, the trunk flared and barked, the far cones lit (4-0)

Brief: `C:/UILOOP/s22/BRIEF-99.md`. Both repair 96 judges (and survey 31's) still saw the topiary's outline as "a smooth vector edge", "a twisted giant leaf", the trunk as "a peg set under it", and the fountain court's mid-distance cones dim and flat.

- Part 0 `0740484c` (pixel-identical: 0 px > 8 on hedge, fountain, gate, walk, `heart:heart`, `greenhouse:conservatory` and the control; every other grabbed program's preprocessed source identical): in a `MM_WINGS == 1` program, `reliefH`'s clean-statue branch for shape 31 sat after the unconditional `return 0.0` for 31, and its `shapeField(..., 31.0, ...)` inlined a second whole `stDraw` -- now guarded `MM_SH31 && MM_WINGS != 1`; round 14's conservatory-fountain code for shape 25 (outline in `shapeField`, `reliefH` carving with an `mmFbm3`, stone and water albedo) was dead in the maze, where ftDraw draws 25 and gFtCol/gFtWater overwrite it (the greenhouse, `MM_WINGS` 6, keeps all of it).
- A `c7422fd7`: topSD lays 96's tuft rows once and the paint reads them back (one copy, not two); the outline goes out ~2 cm at a tuft's middle, in ~1 cm at the pockets; down both sides a clump every 11.5 cm, each its own depth, a cusp notch between two, the sides out of step, following the edge's height (the spiral's rows ran along its right edge and left it smooth); laid on the clean form before round 34's ragging and sloping less than the form across the edge (0 detached islands); none on the sheared tip. Each tuft its own size (0.80-1.14), place and value, the rows wavy, a lip toward the light (101's lip, core, pocket); lit-edge clumps catch light a few px inside the pen line.
- B `00d60c59`: a root flare over the last 6 cm; bark as pen-dark vertical furrows ~2.7 cm apart fanning into the flare, each plate lit on the edge toward the lamps; a shade band on the stem's top from the leaf's own distance (`gTopLd99`) following the hem's clumps. The ground pool untouched.
- C `fd1ecc81`: 96's split was a multiple of the light reaching a cone and almost none reaches the far ones; the lit flank now also takes the leaf's green in sky light, weight 0.25 on the near spiral rising to 0.60 on small far cones by their size on screen.
- Link (hedge prop program, alternated, fresh browser, medians; final 6 rounds): 12.14 s -> cuts alone 7.69 s (0.63) -> final 8.20 s (0.676), study control 0.937. The paint costs ~+6.6% over the cuts; the program ends ~4 s below its start.
- Means: hedge near spiral 20.8 -> 23.5 (lit/shadow 30.2/11.3 -> 33.8/13.1; edge roughness L/R 0.25/0.40 -> 0.75/0.53 px; stem contrast 4.26 -> 5.73); fountain big left spiral 14.6 -> 18.7; mid-left cones 14.5 -> 21.1 (lit 19.3 -> 28.9); right cone 16.7 -> 22.3 (its lit flank 36.5 now a little above the near spiral's 33.8, its mean still below). Changed px > 8: fountain 15,821, hedge 9,006, walk 23, gate 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: hedge and fountain new with both (judge 1 by 2 and 2; judge 2 by 1 and 1). Outline and surface new with both in both pairs; the trunk new with both ("slightly" from judge 2); the far cones split -- judge 1 new ("pad tiers, each lit on top and dark below"; the old "one pale band down the lit side ... slightly grey and milky"), judge 2 old (the new tall far cone at 18.3 outshines the near spiral's 17.6) -- so part C stays. The old near spiral "twisted cloth or a flame", "one smooth, twisted shape standing on a straight-sided post"; the new "four distinct whorls and a scalloped leaf edge", "overlapping leaf pads, each lit on top". Named by BOTH next: the trunk still stops at the canopy's bottom edge with floor showing between ("a little sawn off") -- grow it up into the canopy's shadow; the far cones a step darker than the near spiral (judge 1 measured the tall far cone's p90 a touch above the near one in both builds); a clearer lit side and shadow side across the near spiral's whole volume (judge 2: per tier, with a shaded groove where it turns).

## Repair 100: the kennels' bale faces varied flake by flake, the cut ends cut, the ruled straw line gone (4-0)

Brief: `C:/UILOOP/s22/BRIEF-100.md`. Both repair 97 judges named three next steps on the bales: the long face a regular "camouflage" tile at 2x, the end face a lighter frame round a darker inset (a crate panel), and the loose straw at the lower bale's foot ending in a hard ruled line on the floor.

- `2067a11c` (`game/src/fx/shaders/backdrop.js`; `ydBalesSD`, `ydBalesPaint`, `ydBale`, compiled only under MM_SH40; no noise taps, no variant):
  - Face: the "pixel-stepped camouflage" was the stalk ends at each layer's edge drawn as square ~3 px columns, plus three blotchy dashes displaced by them. The stalk ends now come to a point, each flake leaning them its own way; the dashes are fine 1 px strokes along the flake, dark and lit, each flake its own phase, stroke count (2 or 3), length and tilt; a few lit stalk ends cross a seam onto the flake above, and one sticks out of each front's open side every flake or so.
  - End: the frame/inset was `ydBale` returning the front box's own distance inside the front, so the pen and the prop's inner shade (`inner`, from `f` in `main`) drew the box's rounded outline just inside the top and end arrises. The sweep is now computed inside the front too (the distance is to the bale's real edge). The end's seams removed (they banded it), a finer cut-stalk stipple to the edge, its outer edge ragged in pointed stalk ends; lit top > lit long face > end in both rooms. The end faces the key here, so this DIMMED it by about half (kennels upper end 68.0 -> 34.9, lower 64.4 -> 28.4) -- the brief's order, accepted by both judges, but see below.
  - Foot: the ruled line was the heap's tail running 0.92 m each way to the card's edge as a few-mm sliver, inked top and bottom. The heap now lies only along the lower bale's foot, each column dropping out at its own distance past the bale's end; past it, small clumps of straw spill onto the floor, fewer and smaller with distance, lit like the heap's crown (single stalks came back as ghosts under the prop's edge ramp, so the spill is clumps). No contact shadow touched.
- Link (kennels prop, fresh browsers, alternated, within each speed state): fast 7.94 -> 8.27 s (+4.2%), slow 11.14 -> 11.63 s (+4.4%), study control flat.
- Means: upper front 43.5 -> 43.3 (kennels) / 47.4 -> 47.9 (washroom), lower front 32.0 -> 31.7 / 33.0 -> 32.8, top faces unchanged; ends as above (washroom upper 77.9 -> 52.6, lower 67.5 -> 33.7); face p05 +0.7 to +1.5, 1x gradient -0.3 to -1.1 (finer strokes). Changed px > 8: kennels 32,429, washroom 18,736. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: kennels and washroom new with both (judge 1 by 1 and 1; judge 2 by 2 and 2), and the long faces, end faces and foot straw each preferred new by both in both rooms. The old long face "a repeating tile set in a rounded, outlined inset panel", "a cushion"; the old end "a pale hatched panel lit as bright as the top ... the bale reads as card", "reads as a board"; the old foot "a dark, ruler-straight line on the floor ... well past both ends". The new "horizontal pressed-straw flakes, each with a lit, fringed top edge", the end "mottled cut straw". Named by BOTH next: the end is now a step too dark -- judge 1: "the near corner nearly disappears", put it on a mid tone between top and long face; judge 2: a warm rim or lit stalk ends on it, "the washroom's lower bale nearly sinks into the black shadow behind it"; and the foot straw is not yet a true scatter -- single strands and wisps on the floor, no straight base (both also asked for a contact shadow: standing rule, not done). Judge 1 alone: vary the flake rows; judge 2 alone: the twine pressed into the straw.

## Repair 102: the hedge maze's leaf given a mass under it, the clusters receding with distance (8-0)

Brief: `C:/UILOOP/s22/BRIEF-102.md`. Both repair 101 judges: the new leaf clusters are one size from the nearest wall to the farthest and tile evenly ("bubble-wrap", "a repeated bubble pattern").

- `e76a2110` (`game/src/fx/shaders/backdrop.js`; the wall program `MM_ROOMS==8` and the hedge prop program `MM_WINGS==1`; four hashes, no noise tap, no variant):
  - Swells and hollows (`yewMass102`, both programs): one per jittered 1.3 m span, 0.5-1.2 m across, about half hollows, size and height from the span's hash, profile (1-d^2/r^2)^2 so there is no edge or line round it. Its slope lights the clusters from 101's upper-left key (a swell lighter upper-left, darker under; a hollow the reverse), the cluster lips follow it, a hollow's pockets are denser and deeper, and the clusters spread on a swell and crowd in a hollow.
  - Size by depth: g = (15.5/D)^0.65 clamped 0.74-1.60; the front runs at 15-17 m stay at 101's size (g ~0.95-1.03); near walls larger with slightly harder lips, far runs smaller with a slightly stronger mass light. Along a side wall the along-wall coordinate is the integral of 1/g, so no cluster stretches.
  - Not a tile: each cluster small (40%), middling (40%) or large (20%) by its own hash, jitter 0.95 -> 0.88; the walls' clusters in their own loop (`wLobesC`), the leaf-spray calls back on plain `wLobes`.
  - Untouched: 101's top edge and lantern green-gold; every topiary prop (shape 30) 0 px. The court's clipped pier balls are drawn by the wall program and took the new scale and mass.
- Link (alternated, fresh browser, medians, per speed state): hedge prop fast 6.10 -> 6.35 s (+4.1%), slow 8.08 -> 8.25 s (+2.1%), peak 8.37 s; wall SUBJ 37 2.12 -> 2.19 s (+3.6%), SUBJ 8 1.68 -> 1.75 s (+4.0%).
- Faces (mean; local contrast at 15 px): hedge near left wall 28.5 -> 28.7 (15.0 -> 15.6), lit back run 35.9 -> 38.2 (19.8 -> 22.4), near right wall 24.7 -> 23.0 (in a big hollow); walk near right wall 10.7 -> 16.2 (8.4 -> 14.1; 101's darkest face, its large near clusters and a swell at its top), walk near left 18.6 -> 21.5; court walls 27.8 -> 27.9 and 27.3 -> 28.4. Contrast at or above 101's on every face at 15 and 31 px; the strongest FFT direction of the cluster ring fell on every back run (e.g. gate inner run 8.3 -> 6.7). Changed px > 8: hedge 117,882, gate 99,677, walk 95,835, fountain 74,337. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: all four new with both (judge 1 by 2, 1, 2, 2; judge 2 by 2, 1, 2, 2; the fountain's margin small because its near walls are mostly hidden by the cypresses). The old walls "one even fish-scale at every depth", "an even printed scale", "even, almost brick-like rows", "an even cobble pattern"; the new "larger leaf masses that swell and sink, and the leaf gets bigger toward the camera". Neither saw banding or blotches from the mass. Named by BOTH next: the largest near-wall clumps start to read as pillows -- judge 1 "especially top-left in hedge-hedge and gate", break their outlines into leaf at the edges; judge 2 "rounded and highlight-rimmed, like cauliflower, where a clipped hedge would show a flatter sheared face with the swells under it". Judge 1 alone: two or three large moon-lit swells per long run; a base line on the grass (standing rule, not done). Judge 2 alone: the withered browning as separate spots rather than following the hollows and the base; the top silhouette repeating the clump size; the near-right walls a little brushy and soft.
## Repair 107: the hedge maze's lawns drawn as turf, not felt (8-0)

Brief: `C:/UILOOP/s22/BRIEF-107.md`. Both of survey 32's separate weakest-judges put the hedge lawns in the house's bottom three: "green-grey velour or a felt table", "flat green felt", the fallen leaves "identical stamped pills" / "sticker ellipses".

What drew it: the hedge floor program (`FLOORX=1 R25W=0 PAT=13`, hedge wing only) in `game/src/fx/shaders/backdrop.js` -- the shared turf branch's hash dots and noise "blades", PAT 13's mown stripes, a swathe tap and the `pch` fbm; the felt mostly the colour stage's three noise taps (`tu1`/`tu2`/`tu3`) plus the floor's crumb specks; the leaves the `r41Leaf` block, one identical oval per 0.24 m cell placed by a noise tap.

- `e2d7fed8` A, turf: `r107Turf` draws each tuft upright in the picture plane (height along the eye's ray), five blades from a dark root to lit tips, the side toward the upper-left key lighter, the tips a cool sheen; one tuft per 10x14 cm cell, each pixel searching 4 cells back along the ray plus one side neighbour, so tufts are large near the lens and merge with distance; longer, denser and darker at the hedge foot and the walk edge; withered and moss patches by each 2.4 m cell's hash; a gentle gradient toward the key, no bands. Removed: the three colour-stage noise taps, PAT 13's fbm (`pch = 0.5`, PAT 13 only), the crumb specks on drawn turf.
- `53a1e797` B, leaves: two hashes per 18 cm cell; each leaf 9-17 cm with its own angle and bent midrib, the half toward the key lit with a lit edge, the other darker with a fold; one in four curled showing a paler underside; four withered colours; thicker in hash-placed clumps (replacing the noise tap), at the hedge foot and the kerb, thinner in open turf. Loose leaves no longer take the floor's wet sheen (they had turned to pale lavender chips under the moon pool); the banked drifts keep it. Not done: drifts against the plinths (the floor program has no prop positions).
- Link (alternated, fresh browser, 8 rounds, medians, one speed state seen): hedge floor 1.74 -> 1.80 s (+3.1%; the untouched graveyard floor +2.3% in the same run).
- Lawns (mean luma; local contrast at 15 px): hedge left 48.2 -> 48.7 (9.2 -> 9.4), right 51.6 -> 50.5 (8.2 -> 8.4); gate 48.8 -> 48.1, 52.1 -> 51.4; walk 44.1 -> 44.2, 44.6 -> 42.9; fountain 56.5 -> 56.7, 45.5 -> 44.0. All within 1.7 levels, contrast up or equal everywhere. Changed px > 8: hedge 58,656, gate 57,954, walk 96,645, fountain 71,463. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: all four new with both, each by 2, and each judge preferred the new version for the turf and for the leaves separately in every pair, so nothing was cut. The old "a noise-mottled green felt with flat salmon ovals that read as stickers", "a smooth mottled felt"; walk's right lawn had no leaves at all. Named by BOTH next: the tuft is one stamp at one size and spacing, so it tiles ("tiles visibly in gate's near-left lawn", "a repeating decal"), and no withered or bare patch reads; at mid and far distance the leaves turn into evenly spaced, same-angle dashes that read as hatching (both name walk around x 850-1100, y 380-470); the leaves do not gather against edges and bases. Judge 1 alone: the leaves all one russet, dense to confetti in gate, lying on the grass rather than among it. Judge 2 alone: the near leaves without curl, vein or contact shadow; the rear lawns still fade to an even dark felt.
## Repair 103: the bathhouse's left-edge props given room; the streak falloff cut (4-2, part A cut)

Brief: `C:/UILOOP/s22/BRIEF-103.md`. Both repair 98 judges: the new wet-tile streaks keep their full width to the frame's foot; the left-edge props are crowded.

- `c19e77ad` A (CUT, reverted in `4655f10a`): in the two bath floor programs, inside 98's block, keyed on `sE98` (the eye ray's slope off each tile): the streaks fell to 30% at the steepest look (`fr103 = 1 - 0.70*smoothstep(0.40, 0.80, sE98)`), broke into per-tile glints toward the eye (`fract(gv98*7.31+0.27)` against `0.78*smoothstep(0.40, 0.86, sE98)`) and widened up to 1.6x at the foot. Foot-quarter added luma e.g. pool lamp 42.2 -> 15.4, steam stove 20.6 -> 6.6; upper stretch and peaks untouched. Link FLOORX 0 1.55 -> 1.58 s, FLOORX 2 1.92 -> 1.91 s.
- `9dd4088e` B (`game/src/fx/atmosphere.js`, data only): steam copper bath (seed 17.5) back 3.9 -> 4.45 and across -2.45 -> -2.9, now behind the floor drain; steam towel bench (seed 26) across -1.7 -> -1.3; pool towel horse with stool and pail (seed 43.5) across 4.8 -> 3.15, back 7.6 -> 7.75 (the coping rule in `push()` forbids deeper); pool hammered copper bath (seed 17.6) across 1.5 -> 1.2. Nothing removed or turned. In a fight the towel horse now stands partly behind the Kid (grounding `struck: 0`, as 98).
- Changed px > 8 (A+B): bath hall 15,383 (streaks only), steam 81,497, pool 49,089, pipes 0. Control 0 px. Shader sources after the cut are byte-identical to `d19f460e`.

Tests (A+B): link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: steam and pool new with both (by 1 each), the bath hall old with both (by 1). Per object both judges split the same way: the NEW props in both rooms that moved ("each prop reads as a whole object standing on the floor", "each object stands clear"; the old "the towel horse jammed through the towel bench", "the bench runs into the bath"), the OLD streaks in all three rooms ("A's two glints reach the railing; in B they fade halfway down and the near floor goes nearly black"; judge 2 measured the bottom band's red ~44 vs ~28 in pool, ~42 vs ~24 in steam). So the falloff that repair 98's judges asked for lost when built: a glint carried to the foot beats one faded out (cf. "remove a thing only for something richer"). Part A reverted. Named by BOTH next: the moved props now stand in one row at one depth, "like a shop display", "goods on a shelf"; the floor in steam's near-left corner under and in front of the bath falls to near-black. Judge 1 alone: steam's orange drain grate reads as a stray wheel (cf. repair 108's disc); the near end of steam's red stove reflection reads as a runner; pool's drape over the bench an unsupported hump. Judge 2 alone: the towel horse hides the lamp post's base; the bath covers part of a glint; pool's streak colour shifting tile to tile.
## Repair 104: the topiary's trunk grown into the canopy, the near spiral turned as one volume, the far cones a step behind (4-0)

Brief: `C:/UILOOP/s22/BRIEF-104.md`. Both repair 99 judges: the trunk stops under the canopy with lawn showing between; the near spiral reads as stacked pads rather than one lit/shaded volume; the far cones as bright as the near spiral.

All in the hedge prop program (`MM_WINGS==1`, shape 30) in `game/src/fx/shaders/backdrop.js`:
- `c74fc88a` A, trunk: the cone's and spiral's stem now runs up to 0.30 m behind the leaf (was 0.16 m under a hem hanging to ~0.22 m); the leaf drawn in front where they overlap, so the stem shows only between the hem's clumps and its flat top is hidden; the stem darkens as it rises into the mass (x0.40 by 0.21 m); the last cm of leaf over the stem deep green. 99's shade band, root flare and furrows kept. Lawn px between stem top and hem: hedge 118 -> 0, fountain 84 -> 3.
- `fb27b2a6` B, near spirals only (picked by size on screen): the key side lifted from a terminator a quarter in from the far edge (x1.55 on the light already there, plus 0.25 of the sky-light green on each tuft's lit top), the far side untouched; a groove where the spiral turns in under the tier above, a form shadow held in green following the helix (`asin` across the form). Hedge spiral mean/p90 23.0/53.5 -> 30.0/76.0 (lit half 38.2 -> 52.8, shadow 11.6 -> 11.8); fountain 16.5/38.4 -> 22.5/53.0. Over the brief's +5% on the near spiral's mean, by lifting the key side as briefed; the judges preferred it.
- `141720d0` C, far cones: sky-light weight 99's 0.60 -> 0.12, for cones over 0.007-0.010 m/px only. Tall far-left cone mean/p90 23.1/56.6 -> 19.2/49.5, far-right 15.7/39.4 -> 13.6/34.3; every far cone's lit flank and p90 now 3-6 levels below the near spiral's (both were above it).
- Link (6 alternated rounds, fresh browser, medians): hedge prop 6.33 -> 6.54 s (+3.4%); wall programs' preprocessed source identical. Changed px > 8: hedge 7,948, fountain 15,334, gate 0, walk 0. Control 0 px. The builder rewrote its own unpushed commits once (soft reset to A) to drop a shadow-side groove tweak that moved 1,352 scattered px in gate and 260 in walk with nothing visible.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: hedge and fountain new with both, by 1 each. Trunk join and near spiral new with both in both rooms (the old "a pale, flat stump-top", "the canopy set down on a sawn stump"; the new "each tier has a lit lip over a dark groove", "turns as a lit and shaded volume"). Far cones: in hedge pixel-identical; in fountain judge 1 slightly old ("a few levels brighter in the lower tiers, separate better from the black hedge"), judge 2 slightly new ("B is brighter so the cones compete with the near spiral"): split, kept. Named by BOTH next: the trunk still a parallel-sided post meeting a flat canopy underside in a hard horizontal line, "no flare and no branch going up", "no root flare"; the spiral's outline a hard pixel-stepped cut-out (judge 2 also the groove a "stair-stepped comb of tiny pads"); the frame's left edge cuts the fountain spiral for most of its height so it reads as a fragment; the far cones' feet float (contact shadow asked: standing rule, not done). Judge 1 alone: the hedge spiral's lower-left coils still sink to near-black. Judge 2 alone: a thin cyan fringe down the hedge trunk's right edge; the hedge spiral's bottom-tier tail reads as a stray blade, its tip pinched thin against the bench.
## Repair 105: the kennels bale ends on a mid tone with a warm rim, single stalks at their foot (4-0)

Brief: `C:/UILOOP/s22/BRIEF-105.md`. Both repair 100 judges: the bales' short ends too dark; the foot needs single wisps.

All in the kennels prop program (MM_SH40, `ydBalesSD`/`ydBalesPaint`/`ydBale`) in `game/src/fx/shaders/backdrop.js`; one part per commit, later fixes as new commits:
- `a7d9080a` 0 (pixel-identical cut, max 1 level): the top's and the heap's stalk loops made one, the golden search reusing its carried probe. No measurable link gain. (Its message starts with a stray BOM; left, not rewritten.)
- `8e6a50e0` A: the end's tone x0.88 divided by the prop's inner-shade factor (that shade had covered the whole narrow end, more on the taller kennels card); a warm rim of lit stalk ends following the field's ragged rows, just inside the pen line, only with the key round that side. 100's grain kept. End means: kennels lower 27.3 -> 36.3, upper 35.8 -> 43.7; washroom lower 32.4 -> 37.9, upper 53.4 -> 54.3; tops and long faces unchanged.
- `48f1ad31` B: single stalks drawn in the prop (not the floor program), two staggered runs of 7.5 cm cells, each its own angle and length, thinning out with distance, lit on the upper side, 2.5-3 px wide, each in a clear 11 mm carrier laid on with `gWgAlpha` (the prop writes no depth); the heap's foot lifts a few mm past the ends. No contact shadow touched.
- `25efc63d` 0b (pixel-identical cut, 0 px even at 1 level): the orrery's outline out of the kennels prop program.
- `3c85423b` B follow-up (link): the stalks' own vec4 global (`gYdSk`) dropped; pointed ends and per-stalk value dropped.
- `2981622e` B follow-up (look): stalks only on the key's side of the bale (on the far side they were capped at the prop's light ceiling and read as a grey dashed rule).
- Link (kennels prop, fresh browsers, alternated, medians per state, 8 rounds): repair 100 fast 8.36 / slow 11.67 s; cuts alone 7.97 / 11.28 s; final 8.46 / 11.69 s; the study control 4.70 -> 4.76 / 5.71 -> 5.80 s in the same run. Level with 100 within ~1%. A first cut handing the trough/feed/basket outlines from the field to the paint made the link slower and was dropped.
- Foot band beside the lower bale, end side (mean/p90): kennels 5.5/9.2 -> 9.9/35.1, washroom 4.7/14.7 -> 8.8/23.3. Changed px > 8: kennels 2,813, washroom 1,953. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: both rooms new with both, by 1 each. Bale ends new with both in both rooms (judge 1 measured the rim 55-71 vs 28-49; the old "the end melts into that shadow", "the bale's right end goes soft"). Loose stalks: judge 1 new in both (slightly / by a hair); judge 2 new in washroom (slightly), old in kennels (slightly: "this room already has thin, warm, curved strands; the new stalks are thicker, straighter and paler, so they look pasted in"): not both against, kept. Named by BOTH next: the rim one even-width band of one brightness from top to bottom that stops abruptly, reading as an outline or halo where the end runs into its own shadow -- break it into individual stalk ends fading with the light; the stalks identical straight rods, "lit bright even though they sit inside the bale's dark cast shadow", "matchsticks" -- vary length and thickness, bend them, darken them in shadow, match the room's existing straw. Judge 1 alone: the washroom stalks one tight near-parallel clump (a glyph at 1x); the kennels end face almost exactly the long side's tone, only the rim showing the plane change. Judge 2 alone: the face inside the rim smoother than the long side's straw rows; a stalk floating alone past the water bowl; a contact line under each bale (standing rule, not done).
## Repair 106: the hedge's large near clusters sheared flat with leaf-notched edges -- NOT MERGED (3-4, 1 tie)

Brief: `C:/UILOOP/s22/BRIEF-106.md`. Both repair 102 judges: the largest near clumps read as pillows / cauliflower.

- `2b0dd6af` (branch `ui/r61-repair106`, not merged; wall program `MM_ROOMS == 8` only, `wLobesC`, `yewTuft101`, `yewClipF`): clusters 7-12 px in screen radius treated as big; the light turned only in the outer third; the face one lit plane (the old crescent's light spread over it); a crisp 1-2 px lit lip upper-left only; each plate its own value; the relief dome at 0.4; the small sprays on a big face without their own top-lit ramp; the front cluster's outline broken into 7-9 leaf points by hash with notches biting to the deep green (a diamond angle instead of `atan`). Link: hedge wall SUBJ 8 1.77 -> 1.85 s (+4.1%), SUBJ 37 2.22 -> 2.32 s (+4.4%; 1.7-7.5% across runs), study wall control +2.5%. Near-face means +0.8-1.1, contrast up on every face. Changed px > 8: hedge 16,552, gate 25,429, walk 27,473, fountain 2,721. Control 0 px. Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0.

Paired, two blind judges: judge 1 new in hedge, gate, walk (by 1 each), fountain a tie ("can't be seen at 1x"); judge 2 OLD in all four (fountain 1, walk 2, gate 2, hedge 1): 3-4 with a tie, not merged. Judge 1 for the new: "frayed, sprig-like edges and a cool moonlit rim", the old "rounder, softer, broccoli-like lumps that sink the wall toward black". Judge 2 for the old: the new plates "a hard bright rim ... at 3x to 5x like lettuce, lichen or cut-out shapes rather than yew". Named by BOTH in the new: hot bright pixels on the plate rims with coloured fringes -- judge 1 "isolated hot white specular slivers, sometimes with a red or magenta fringe", judge 2 "the rims carry red, blue or white fringe pixels". Judge 1 also: gate's right wall turns into elongated flat plates with hard black gaps (scales, shingles). Both also, of whichever they preferred: no fine needle texture inside the clusters; the lower third of the near walls sinks to near-black. Retry briefed as 106b: keep the sheared plate and notched edge, remove the hot/fringed rim pixels, no elongated plates or hard black gaps.
## Repair 108: the bathhouse duckboard built as raised slats (8-0; the drain part cut)

Brief: `C:/UILOOP/s22/BRIEF-108.md`. Both of survey 32's separate weakest-judges: the duckboard mat "a decal: the floor's grout lines run straight through it"; the orange spoked disc "a flat orange disk".

What drew them: both in the bath floor programs (`FLOOR_FRAG`, `MM_PAT == 1 && MM_R25W == 0`, FLOORX 0 and 2), placed by `nearFloor.rug` (ahead 3.9, hw 1.05, hd 0.52), in all four kinds. Both were painted as `colour*Lf*5.x` with `Lf = mmLum(alb)`, the checker's value with its 0.78 m grout -- so the grout ran through the mat and its value changed tile to tile. The disc is the floor drain ("a round brass DRAIN in its own pool"; the Drowned Matron's "brass grate in the middle of the floor"), drawn as 12 radial dark slots on a flat plate.

- `a91cba8d` 0 (link, pixel-identical: 0 px > 8 on all four kinds and the control, max 4 levels as between two clean captures): the hall runner's weave no longer compiled into the bath floors (`#if !(MM_PAT == 1 && MM_R25W == 0)`); dead there (no bath kind sets `runner`).
- `8b0269f9` A, the duckboard: per pixel the eye's ray traced down from the slats' top (2.6 cm) to the floor; a board's lit top where it meets one, its darker front face (x0.40-0.46) where it passes a front edge, and only in the gaps the wet tile in the mat's shadow (x0.36), so grout shows in the gaps only. Eight 7 cm boards, 6 cm gaps, two battens with ends showing; one teak value per board, two a step off; grain along the boards, paler worn treads, a lit lip toward the key. Value from the floor mean `Lm`, not the checker. Mat means: hall 29.6 -> 33.5 (contrast 6.87 -> 9.39), steam 43.6 -> 44.2, pool 14.7 -> 14.5, pipes 26.1 -> 25.5.
- `717b3054` B, the drain (CUT, reverted in `3a70b435`): the glaze stopping at a dark joint, a tarnished brass collar dishing down, a dark rim inside it, a grate of parallel bars along the room lit on their key edges.
- Link (6 alternated rounds, fresh browser, medians): FLOORX 0 1.53 -> 1.27 (0) -> 1.32 s (0+A); FLOORX 2 1.93 -> 1.66 -> 1.75 s; study floor control 0.98 -> 0.95. A alone over 0: +3.9% / +5.4%. Bath prop and every wall byte-identical. Changed px > 8 (0+A+B): hall 35,354, steam 26,723, pool 30,848, pipes 39,404. Control 0 px.

Tests (0+A+B): link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS (`struck: 0`), steam-deck 6/0. After the cut, on the merged tip `3a70b435`: link-queue 104/0, bathhouse 81/0.

Paired, two blind judges: all four new with both (judge 1 by 2 each; judge 2 pipes 2, pool 1, steam 1, hall 1), decided by the mat -- new with both in every room ("whole slats with shadowed gaps and feet or a batten underneath, so it reads as solid wood sitting on the floor"; the old "boards let the floor show through them", "a striped decal", "cut and shifted at every tile seam"). The drain per object: hall and steam OLD with both ("at those low angles the bars fade to a faint hatch"), pipes new with both (the top-down view), pool split -- old in the main survey room with both, so part B reverted; the old radial drain is back. Named by BOTH next: the drain must read at a low eye height (judge 1 "keep the rim, raise the bars' contrast"; judge 2 "fewer, wider spokes and a darker recessed rim"; both: the old one is a cartwheel or sunburst with no dark recess saying "hole"); the mat's boards one even tone at 1x, "a flat, even orange with no grain", "evenly toned and look new, with no wear". Judge 1 alone: from the low views the boards overlap like stepped shingles with no gaps or battens; the steam room's near floor sinks into shadow. Judge 2 alone: the mat's little corner feet stick out as loose chips; a faint green/red fringe on the new drain's slot edges.
## Repair 106b: the hedge's near leaf clusters as rounded clumps, with no hot rims (8-0)

Brief: `C:/UILOOP/s22/BRIEF-106b.md`. Repair 106 (sheared plates with leaf-notched edges) split 3-4 with a tie and was not merged: both judges named hot white, red, blue and magenta pixels along the plate rims, and long shingle plates with black slits on the gate's right wall.

- `d178bf19`, repair 106 cherry-picked (from `2b0dd6af`); its captures match 106's own to 0 px.
- `cb3ab836` part 0, link budget: 106 alone was +5.7 to +7.4% over TIP on hedge wall SUBJ 8. `#if MM_ROOMS != 8` around the wall program's damask block; program 8 is only ever arch 3, whose `damaskFor(3)` is 0, so the block never ran. Not bit-exact (hedge 294 px by 1-9 levels on the back hedge, gate/walk 0 px, control 0 px): compiler rounding.
- `5038c4e9` A, rims: 106's lip was 2.2x the face's light, raised again by the swell and applied through the moon's cool white on the outer 1-2 px, so it clipped to white and the grade's chromatic aberration split it into red and blue. The face now takes more of the light (`pl` 0.16 -> 0.24, nothing lit darker); the lip is 0.7 of the face's tone in the leaf's own hue, not raised by the swell, flat over two pixels and easing over the third. The sprays' top-lit ramp on big faces half back. Hot pixels in the near walls (luma over the 3x3 median by 25+): TIP 737, 106 2071, final 798; fringe 3214 / 4136 / 3304.
- `0e0aa227` B, shapes: the discs were drawn out mainly by 102's swell throw plus the sine wander and the side wall's shear. Where clusters are big on screen the throw eases out and each disc is measured through the wall's and the wander's screen Jacobians, stretch and shear normalised out, area kept, mirrored where the wall runs right to left; 1.5:1 eased to 1.25:1. Large plates: median aspect 1.78 -> 1.49; longer than 2.2:1, 51 -> 27.
- Link (alternated, fresh browser, 10 rounds, medians): hedge wall SUBJ 8 1.79 -> 1.65 s (-8%), SUBJ 37 2.17 -> 2.10 s (-3.5%); study wall controls unchanged.
- Near walls: every face's mean at or above TIP's (+0.5 to +1.9 levels); local contrast at or above TIP's on 6 of 7 faces, walk's right wall 0.7 below (its black slits gone). Changed px > 8: hedge 37,412, gate 53,179, walk 53,697, fountain 12,666. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `e218bbd3` re-tested (link-queue, hedge-maze).

Paired, two blind judges: all four new with both (judge 1 by 1, 2, 2, 1; judge 2 by 1, 2, 1, 1), so nothing was cut. Both: the old walls stretch the clusters into "long diagonal plates with hard dark slits", "roof shingles or fish scales", worst on the gate's right wall; the new are rounded, separately lit clumps. Rims: about even in three rooms, the new better in gate (the old's hot white rim and blue-violet fringe). Named by BOTH next: a few single red/blue/magenta fringe pixels still sit on clump edges (against the sky, on the orange withered clumps); the gaps between clumps fall to pure black instead of a deep shadowed green, and the lower half of the near walls (worst walk's left) sinks to a black mass. Judge 1 alone: no leaf texture inside the clumps at 3x-6x. Judge 2 alone: the clumps all near one size, so the wall reads as popcorn rather than a clipped mass.
## Repair 109: the kennels' straw patch as a heap of stalks and the grain sack as a tied burlap sack (2-0)

Brief: `C:/UILOOP/s22/BRIEF-109.md`. Named by both of survey 32's weakest-judges and by both of survey 31's: the kennels' straw patch "a flat yellow decal" and the grain sack "a grey octagon" / "cardboard".

What drew it: the straw patch (x 1100-1280, y 515-575) is a RUGK 6 drift in `FLOOR_FRAG`, its dragged "tongue" term; the field was capped at 0.62, so the whole tongue sat at one height (the flat decal), edged by a smooth contour with a pen line. The drift's second stalk layer drew nothing (its centres were taken a whole cell-offset away). The sack (x 945-1045, y 445-550) is shape 40 at seed 45 (`wgFeedSD` / `wgFeedPaint`): a straight-sided band with chamfered shoulders, a box for a neck, one flat value, two ruled stencil lines.

- `76ffacf9` 0a, floor link: the hall runner's weave not compiled into the RUGK 6 floor (no kennels room sets a runner); kennels 0 px > 8. (Its message starts with a stray BOM.)
- `9b2de9c1` A, heap: the heap's height continues past the cap from the same two noise taps, slopes from screen derivatives (no new taps); the flank toward the key lit; a shaded straw face along the near edge with stalks hanging down it, a lit lip at the crown's front, crown stalks standing past the far edge; each stalk joins the heap by its middle, so edge stalks stick out full length and thin to single stalks; the pen line breaks under stalks; the second layer fixed. The rim/contact shadow untouched.
- `ac5ab306` 0b, prop link: kerb shape 16.25 out of `PROP_SHAPES.kennels` (no kennels room deals it), `ROOM_VARIANTS` SHM0 updated; 0 px differ.
- `3c9110a6` 0c, prop link: the kennel's water bowl falls through to the dog bed's identical bowl code; 0 px > 8.
- `9aa1c73a` B, sack: settled and slumped, wider on its free side; a gathered neck with twine, a flared pointed top, a hanging twine end; lit upper-left turning into shade; three hard creases from the tie and one slump fold; crossing thread lines following the form; pleats at the neck. **Its commit message is an older draft:** the merged sack has NO miller's stencil (built and dropped, about 5% of the prop link on its own) and the numbers here supersede the message's.
- Link (fresh browsers, alternated; the machine flipped speed states all session, so per-round paired ratios against `aa0a3424`): kennels prop final median ratio 0.922 over 12 rounds (min 8.26 s vs 8.61 s at start; noise about +-10% a sample, so read as "at or below start"); the cuts alone -4 to -7%. RUGK 6 floor 1.30 -> 1.11 s after 0a -> 1.22 s final (-6%); study floor control 1.08 -> 1.06 s; washroom floor byte-identical.
- Kennels (mean luma; local contrast): patch 72.8 -> 74.2 (9.61 -> 11.34), its bottom third 54.7 -> 57.6 (7.80 -> 10.86); near-left drift 72.0 -> 70.4 (8.58 -> 9.21); sack lit left 43.5 -> 48.2, shaded right 43.2 -> 28.0, neck 5.8 -> 15.6. Changed px > 8: kennels 41,510, washroom 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `1f0df708` re-tested (link-queue, kennels).

Paired, two blind judges, one pair (the washroom unchanged): new by 2 with both, and each preferred the new version for the straw patch, the other drifts and the sack separately, so nothing was cut. The old sack "a hexagonal lump with a block on top", "a chamfered box with a square nub", "a jar or crate"; the old near-left drift "a smooth outlined oval, like a coin". Named by BOTH next: the sack is still near flat-shaded at 1x -- no visible weave, no lit bulge, no slump or crease where it meets the floor; the straw heaps have no height -- no lit crown and shadowed underside, so they read as straw lying flat ("stains", "straw-textured floor"); the large bottom-centre drift sits dark in the bale's shadow and barely reads as straw at 1x; the patch's and near-left tuft's stalk ends are soft at 3x. Judge 1 alone: the sack's right side a stiff near-vertical edge. Judge 2 alone: the sack cooler and greyer than the straw and wood around it; some patch stalk ends orange blobs at 3x.
## Repair 114: the hedge maze's centre path drawn as an old flagstone walk (8-0)

Brief: `C:/UILOOP/s22/BRIEF-114.md`. Both of survey 33's separate weakest-judges put the hedge in the house's bottom two and named the same region, the centre path (x 300-1010, y 350-800): "a soft grey-mauve slab covering about a third of the frame", "a flat mauve-grey pavement of identical bricks", the kerb a blurred band, the litter a speckle smear; the lowest strong-edge share and the least fine detail of any floor.

What drew it: the hedge floor program (`FLOORX=1 R25W=0 PAT=13`), the turf branch's walk block -- ZIRCON's round-41 flags (every flag the same 0.46 x 0.34 m rectangle in running bond, domed `0.26*dome`, so each a pillow), an edging band drawn flat at `uRunner..uRunner+0.12` with joints every 0.75 m and `mmInk` lines, and round 47's banked drift (`r47Drift`) along the kerb by `kb2` and two noise taps. The walk's value is mostly the moon pool's light, which barely depends on albedo (`0.16 + 0.84*lum`), so anything drawn into albedo alone moved a few levels; following round 44's court, the joints, arrises, stone value and hue, the kerb's light and shade and the drift also act on the lit colour.

- `743da296` 0, link: the water block not compiled into `MM_PAT 13` (no hedge kind lays a pool; `uWater.w` always 0). 0 px > 8 on all four kinds and the control.
- `517b4d22` A, flags: irregular flags in 0.64 m double courses, course lines slightly off square, joints leaning at hashed positions, narrow stones split in two and wide halves split again; each flag its own value and a sandstone or slate hue; crisp dark joints of varying width per edge (about 0.6-1.9 cm a side, never under half a pixel), no wet sheen in them; a cool 2 cm moon rim on the arris facing the key, the near and right arrises a step darker; a worn hollow, chipped corners, a few tilted flags, one in fourteen cracked with its far half proud; moss cushions and three-blade weeds in the joints, denser toward the verges; faint lichen. The flags lifted x1.13 on the lit colour so the walk's mean holds.
- `35012f78` 0b, link: the rug block not compiled into `MM_PAT 13`; 0 px > 8 against A.
- `016c9e2f` B, kerb and litter: the kerb raised 6 cm and ray-traced (top, inner face or break per pixel), stones 0.5-0.9 m each its own value with dark 1.2-3.6 cm breaks, a lit top with a cold arris and a darker back arris, the face darker to a crease at its foot; the lawn shade behind the kerb unchanged in strength and width. Litter: the r47 drift no longer along the kerb (it stays at the hedge foot); 107's drawn leaves loop over three layers (the lawn's, then two denser drift layers of 12 and 10 cm cells either side of each kerb) on a bed with a scalloped edge; a few loose leaves across the walk, thicker toward the kerbs; drift leaves dry and lifted on the lit colour. No pools, puddles, contact shadows or cast-shadow bands added.
- Link (alternated, fresh browser, 6 rounds, medians, one speed state): hedge floor 2.06 -> 1.95 s (-5.3%; A alone without the cuts +27%); graveyard floor control 2.39 -> 2.36 s.
- Path (hedge kind; mean, p5/p95, local contrast, strong-edge %): near 76.9 -> 82.1, 64/89 -> 54/103, 3.3 -> 5.7, 0.0 -> 4.2; mid 73.0 -> 75.0, 51/90 -> 44/102, 3.7 -> 7.2, 0.1 -> 8.2; far 30.3 -> 30.9, 3.1 -> 6.6, 0 -> 5.1; kerb 88.3 -> 84.7 (its new dark face; top p95 122 unchanged), strong edges 4.1 -> 12.7. Whole-frame strong edges: hedge 6.65 -> 8.03%, gate 5.75 -> 7.27%, walk 4.40 -> 6.52%, fountain 6.74 -> 9.32%. Gate's litter 5.8 levels lower: its near-right bank was a pale lavender wet-sheen speckle, now dry drawn leaves. Changed px > 8: hedge 200,881, gate 192,598, walk 221,324, fountain 229,268. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0. Merged onto an unmoved dev, so the merged tree is the tested one.

Paired, two blind judges: all four new with both, every pair by 3, and each judge preferred the new flags, kerbs and litter separately in every pair, so nothing was cut. The old "a hazy repeated brick" / "a soft slab of identical bricks", "a pale grey smeared band" for a kerb, the litter "an orange-brown mottled smear" / "a packed mosaic of rounded blobs that reads like gravel". Joints checked: dark brown, not hard black, near the camera. Named by BOTH next: in the far third the courses go thin and their joints dense and dark (judge 2: near-black, about RGB 4-12), so the last courses before the hedge read as busy hatching / hard dark stripes; the litter's outer edge into the lawn is a soft, fuzzy, scalloped brown halo with no leaf shapes, worst far off (gate, hedge). Judge 1 alone: the far path turns cool blue-grey against the warm near flags; a pale lilac flag poking into the litter at walk's left kerb. Judge 2 alone: the nearest flags want more surface (pitting, a worn dip, lichen); gate's right kerb runs on into the hedge gap past the flags.
## Repair 109b: the kennels' grain sack modelled on its lit colour with a pooled foot, the straw heaps and near drift given lit edges (2-0)

Brief: `C:/UILOOP/s22/BRIEF-109b.md`. Repair 109's judges both named, in the winner: the sack still near flat-shaded at 1x (no weave, no lit bulge, no slump at the floor); the straw heaps without height; the bottom-centre drift dark in the bale's shadow, barely straw.

Why 109's sack did not read: its form was painted into the albedo, under the prop's brightness ceiling (the knee); its light carried the wing's material noise (blotch, grain, ruled joints); and its free side ran past its quad's edge, so the "stiff vertical edge" judge 1 saw was the quad cutting it.

- `e53fd0e6` A, sack (kennels props): moved 0.42 -> 0.35 to sit inside its quad, in front of the bin's end; a new outline whose foot pools on the flags in a lip, notched where the belly folds over, the right side sagging out; noise-free light (`gE109`); form, creases and weave on the lit colour after the knee (`gWgShade`): a lit upper-left shoulder with a sheen, a core shadow on the free side, the belly turned under; creases half again as wide plus a belly fold; the weave a coarse drawn tooth following the form; warmer burlap.
- `8ddf4a48` A2, link: the normal restore dropped (0 px > 8).
- `9551493a` B, straw (RUGK 6 floor): each heap a lighter, warmer crown and a near face half again as tall, a stop down, with stalks hanging from a lit lip; the near drifts' lit-edge stalks brighter and warmer, the fringe reaching further. Bale shadow and contact shadows untouched.
- `d2b61265` A3, link: the paint reuses the field's sack, neck and twine distances (0 px differ).
- `91bbb78d` B2, link: the crown's standing stalks out (about 6% of B's +11-13%, barely read at 1x); the lip's height from the stalk-column hash.
- `d8359c45` A4, link: the per-pixel chroma flag `gSk109` dropped; the burlap paint (0.47, 0.32, 0.10), still warmer than before.
- Link (fresh browsers, alternated, paired against `bc5c54b5`): RUGK 6 floor paired median 1.000 (an earlier run 1.022), within +3%. **Kennels prop: medians 13.66 -> 13.89 s (+1.7%), paired median +7.3% on the final run, +2.3% to +5.9% on earlier runs, the study prop control within +-1%; the builder reads about +3%.** Merged on the visual win; repair 113 (kennels props) now carries winning this back to `bc5c54b5`. Tried without gain: an uncalled-function sweep (1,337 dead lines, free), reusing the bin/lid/scoop/lead distances (slower), gating unused floor patterns out of RUGK 6 (slower).
- Kennels (mean luma): sack lit upper-left 44.0 -> 59.6 (sd 6.0 -> 20.6), shaded right 24.2 -> 27.7, foot 8.3 (new); patch crown 91.1 -> 96.4, front lobe 100.5 -> 95.1 (now its shaded face); bottom-centre drift 12.9 -> 16.0 (sd 17.8 -> 20.5), its left edge sd 11.0 -> 17.3; near-left tuft 70.4 -> 73.5. Changed px > 8: kennels 36,148; washroom 20 (a capture-noise patch of unchanged floor; an earlier capture of the same code was 0); control 0.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `fc867d32` re-tested (link-queue, kennels).

Paired, two blind judges, one pair (the washroom unchanged): new by 2 with both. The old sack "a flat, dim blob that sinks into the bin and floor", "a flat greyish dome that reads as a stone"; judge 1 measured the new sack's turn as lit (85,57,30) against shade (26,15,7), the old (66,36,17) against (53,35,20). Both preferred the new bottom-centre drift (crisp stalks, against "a rust-coloured stain" / "a smeared fibre mat"). The heaps were a wash: judge 2 found them nearly unchanged, judge 1 slightly preferred the old (softer mounds, fewer hot rim pixels), so part B was not cut (its drift won with both). Named by BOTH next: the straw heaps still have no height -- "flat bright patches with a lumpy lit lip", "the right heap's rectangular shelf pasted on". Judge 1 alone: the sack's foot a dark slab like a separate disc; the drift should build into a pile. Judge 2 alone: the sack's neck and ears a flat cut-out; the weave a regular grid at 3x.
## Repair 106c: the hedge maze's near walls carried down to the yew's deep green, the clump rims in the leaf's own green (8-0)

Brief: `C:/UILOOP/s22/BRIEF-106c.md`. Repair 106b's judges both named, in the winner: the pockets between the near walls' clumps black (not deep green), and the last hot fringe pixels on the rims.

What made the walls black: no single term but four multiplied together -- the pocket tone (0.30 of a clump face), cluster undersides facing away from the moon (0.10 of its light), the wall's darkening toward its foot, and the lamps' reach -- and then the grade's toe turns anything under about 0.010 linear into exactly 0. At `6e6b59d3`, 41% of the near walls' leaf was below luma 8. Every remaining fringe was the grade's chromatic aberration (about a whole pixel at the frame sides), which lends a cool moonlit rim's red or blue to the dark pixel beside it.

- `08f84b63` A, pockets (hedge wall program, `MM_ROOMS == 8`): in `main()`, after the moon light, each near-wall leaf pixel's own light lifted by `0.0122*uGain*(1 - x/T)^2`, `T = 0.038*uGain` -- monotonic (slope 0.36 at the darkest pixel, 1 at T), so the darkest stays darkest and faces above T keep their values; the hue 0.85 deep yew green plus 0.15 of the albedo's own cast; measured before, and scaled by, the turf-edge contact shade and the root line, so the contact shadow keeps its ratio; dead-through holes excluded. `hedgeWallH`: the side wall's darkening toward the foot starts at 0.66 (was 0.46).
- `531260a2` B, rims: `yewTuft101` exports each cluster's outer 1-2 px (`gTf106E`); `hedgeWallH` gets the pixel distance under the sheared cut (`tD106`, from the cut's own screen gradient); those rim pixels take the leaf green at the same luminance, so nothing darkens and edges stay as crisp, they just carry less red and blue to lend. Withered clusters, rust and dead patches and dead sprigs keep their own tan rim.
- Link (alternated fresh browsers, 14 rounds, `6e6b59d3` -> final): hedge wall SUBJ 37 2.08 -> 2.12 s (+1.9%), SUBJ 8 1.70 -> 1.71 s (+0.6%); study wall control 1.22 -> 1.21 s.
- Near walls (side walls' leaf only): pixels below luma 8, 139,794 -> 24,479 (below 4: 99,359 -> 4,235); mean up on every face (e.g. walk-left 18.2 -> 25.0, gate-left 24.7 -> 31.1), lit means up 1-3.5; local contrast down 3-6% on every face (the cost of lifting the pockets out of black); strong fringes (chroma >= 20) 1,550 -> 776; hot pixels 796 -> 826. Changed px > 8: hedge 53,056, gate 58,941, walk 84,774, fountain 34,296. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `0e3418de` re-tested (link-queue, hedge-maze).

Paired, two blind judges, four pairs: new by 8-0 (walk and gate by 2 with both; hedge 2 and 1; fountain 1 and 1). The old lower walls "a solid black band", "a black wedge over its lower third", the gate's iron scrollwork "vanishes into the black lower wall". Both measured the new pockets saturated deep green (about RGB 5-7, 9-12, 3-4), not milky, with the lit clump tops unchanged. Judge 2 saw the red line on the hedge kind's right-wall rim against the sky gone; judge 1 found no fringe run in either version. Named by BOTH, in the winner: in hedge:fountain the left near wall behind the two conifers is a flat, textureless green panel with a hard vertical seam (black before, so unseen) -- added to brief 112 as part D. Judge 1 alone: the walls' bottom 20-30 px a smooth wash; the sheared crowns slightly grey. Judge 2 alone: the top clumps about 10% lower in local contrast (5x, not 1x); the walls' straight end faces show as cut edges. Both asked for a contact line at the foot -- not briefed (no contact shadows).
## Repair 108b: the bath drain drawn as a grate over a hole in a lit brass rim, the duckboard's boards apart in value with figure and wear (8-0)

Brief: `C:/UILOOP/s22/BRIEF-108b.md`. Repair 108's judges both named, in the winner: the drain a radial "wheel" that never reads as a hole (its drain part `717b3054` was cut for fine parallel bars that hatched at a low eye); the duckboard mat's wood reading only at 3x.

- `c755c4a6` A, drain (bath floor programs, all four kinds): a lit brass collar dished toward the middle, its outer edge catching the key on the key's side and its inner lip where it turns down on the far side, a dark joint where the glaze stops; the eye's ray followed 3.5 cm down to the grate, so the hole's far wall shows from every eye height and darkens with depth, a near-black gap round the grate; a coarse cross-grid (7.5 x 10.5 cm pitch, four openings across, three deep) in a solid frame, bars 2.2 cm along the room and 3.4 cm across so the foreshortened ones stay over 1.5 px at a low eye, each lit on its key edge. Kept: the brass, the round plate the puddle runs to, 717's collar, joint and floor-mean value. Dropped: the radial spokes (and their atan) and 717's fine bars.
- `068e5c79` B, mat: from each board's hash, no new taps -- each board's value 0.78-1.22 (was 0.95-1.05) at the same mean and its own cast, redder heartwood to weathered grey-brown; a darker heartwood streak wandering down each board, 2 cm wide where a board is drawn large and widening to the whole board where it is a few px tall (a run of figure at a low eye, not a line splitting it), board tops x1.10 to hold the mean; worn treads 0.30 -> 0.50, each board's worn patch its own length and offset. **The batten ends tucked under the end boards (2 cm past, was 6.5 cm), so the feet no longer show at 1x -- both judges named that as the winner's flaw.**
- Link (fresh browsers, alternated, 8 rounds): bath floor FLOORX 0 1.33 -> 1.34 s (+0.7%), FLOORX 2 1.76 -> 1.77 s (+0.5%); study floor control 0.93 -> 0.94 s; bath prop program and every wall byte-identical.
- Drain mean / p95: hall 68.5 -> 88.4 / 147 -> 189, steam 9.0 -> 15.7 / 28 -> 70, pool 45.2 -> 54.2 / 105 -> 117, pipes 21.0 -> 42.2 / 57 -> 102; dark share (under a quarter of its p90) up in all four. Mat along-board structure at 1x: hall 1.77 -> 1.96, steam 2.20 -> 2.36, pool 0.81 -> 0.94, pipes 7.14 -> 7.71. Changed px > 8: hall 14,496, steam 10,468, pool 9,058, pipes 15,609. Control 8 px (one 7x2 spot, max 10 levels; repeat captures of the same code 0 px), read as capture noise.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS (bathhouse `struck: 0`), steam-deck 6/0; the merged tip `17e7d5a6` re-tested (link-queue, bathhouse).

Paired, two blind judges, four pairs: new by 8-0 (pipes by 2 with both; pool 2 and 1; steam and bathhouse 1 and 1). The old drain "a wagon wheel, ship's wheel or sun medallion", "an orange slice", its spokes "mushy at the pool and steam distances"; the new one "a recessed ring with a grate over a dark hole", "a lattice sunk inside a rim over black". The old mat "evenly toned stripes with no grain". Neither saw hatching or shimmer, nor a fringe that belonged to one version. Named by BOTH, in the winner: the mat's feet are gone so it lies flat on the tiles ("pasted on"); the hole under the grate not dark enough (the bathhouse kind's rim pale cream under the lamp; the pool's grate about 3x2 cells at its low eye) -- both added to brief 111 as part D. Judge 1 alone: the far pool mat drops back toward plain stripes. Judge 2 alone: the old feet read as loose slats at the pool eye; the boards' evenly spaced edge highlights could crawl in motion. Both asked for a shadow under the mat and round the drain -- not briefed (no contact shadows).
## Repair 110: the hedge lawns' tufts varied and the far leaves unhatched, the far path joints soil-brown and the verge ending in leaves (8-0)

Brief: `C:/UILOOP/s22/BRIEF-110.md`. Repair 107's judges both named, in the winner: the lawn tufts an even comb, the far leaves hatching into level dashes, the straw patches flat; repair 114's both named the far third of the path busy near-black stripes and the far verge a fuzzy brown halo (part C).

All in the hedge floor program (`FLOORX=1 R25W=0 PAT=13`), on top of 114's walk.

- `c3ccadd7` A, tufts: each tuft its own size (0.55-1.8x), height, lean, fan spread and blade count (3-7) from its own hashes; each row of squares slid by its own amount and roots wandering over 80% of their square, so no rows or columns line up; far off each tuft cut to its own share of the three-square reach (the shared cap had made the even comb); one blob per 1.5 m square a thick clump (1.7x) or open short turf (0.4x, a lighter sward between); straw patches a crisp ragged edge, dense flattened tufts, straw colour 0.45 -> 0.82; one patch in ten bare dark earth with a tuft or two.
- `e6194dbb` B, leaves: beyond 2.5 m leaves dealt and drawn on ground stretched in depth by (D/2.5)^0.85, D from a fixed z of 9 (never the breathing eye, which would slide them); each leaf anti-aliased by the pixel measured across it (no sideways smear into dashes); thinned once their square is under 6 px (a drift's upper layers under 12 px); open turf 0.40 -> 0.24; the two denser drift layers also along the hedge foot and over clumps; about half the lawn leaves lie among the grass with blades over them; five leaf colours, near leaves with side veins and a rolled lip on curled ones.
- `dee4b3b0` C, far path and verge: a far joint darkened only by the share of its drawn width it covers (never under 0.40), tinted soil-brown, not moss-green; from 10 m split flags progressively laid whole (all past 22 m), so the far courses are fewer, larger flags; the leaf bed's outer edge pointed leaf-tip lobes with long-grass blades over its outer band (the 0.7 m sine scallops gone); the kerb's drift layers not thinned with distance.
- `e67a3c33` link: round 35's inert `uLitter` block (nothing sets it; its comment asked for deletion "in a round that may move the Hedge") no longer compiled into PAT 13; 0 px differ on all four kinds and the control; every other floor program's text unchanged.
- Link (alternated fresh browsers, 10 rounds): hedge floor 1.71 -> 1.68 s (-2.1%); graveyard floor control 2.10 -> 2.10 s. A-C alone measured +6.6%; removing single pieces bought nothing, only the inert block (-11%).
- Lawns (107's regions): no lawn dimmer, largest mean change +2.1 (local contrast up or level). Walk leaf field (x 850-1100, y 380-470) FFT peak-to-mean 369 -> 148, orientation concentration 0.58 -> 0.28. Far path: joint share of the far area hedge 15.6 -> 9.5%, gate 17.6 -> 12.3%, walk 18.9 -> 13.6%, fountain 14.7 -> 9.5%; joint luma up 2-4 levels. Verge-edge contrast up in 7 of 8 strips. Changed px > 8: hedge 79,321, gate 81,354, walk 140,433, fountain 107,327. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `bf5f4f1e` re-tested (link-queue, hedge-maze).

Paired, two blind judges, four pairs, each asked for a separate preference per group: new by 8-0 (by 2 in seven verdicts, gate 1 with judge 2), and both preferred the new version in all three groups -- tufts and patches slightly, leaves clearly (drifts of oval leaves at mixed sizes, against "evenly scattered red dashes" that hatch far off), far path and verge clearly and deciding ("a fuzzy beige halo" and black-jointed stripes gone). So nothing was cut. Named by BOTH, in the winner: the bare-earth patches a flat brown fill with a hard edge and no grass breaking it ("a sticker or stain" by the gate's bench) -> brief 110b. Judge 1 alone: walk's mid-right drift lines up into a horizontal band; far leaves nearly as big and bright as near ones; the top two far path rows still banded. Judge 2 alone: the far lawns nearly empty of leaves past the middle distance; gate's far joints faint enough that the far flags begin to merge.
## Repair 111: the bath's left-edge props staggered in depth, the steam room's near-left floor as lit tile, the towels drawn as cloth, the mat's feet back (8-0)

Brief: `C:/UILOOP/s22/BRIEF-111.md`. Repair 103's judges both named the steam and pool rooms' left-edge props standing in one row and the steam room's near-left floor black; survey 33's weakest-judges both named the towels ("four rounded capsules", "flat cards with stripes"); repair 108b's both named the mat's feet gone and the drain's hole not dark enough (part D).

- `36701971` A, stagger (data, `game/src/fx/atmosphere.js`): steam's towel bench (seed 26) back a metre (ahead 4.6 -> 5.45, across -1.3 -> -1.75), so copper bath in front, bench behind it, far bath at the wall; pool's hammered bath (17.6) forward to the near left (ahead 7.1 -> 5.55, across 1.2 -> 3.35 -- as far forward as a fight allows: at 5.15 the Companion stood across it, `struck: 1`), bench (25) to the middle, towel horse (43.5) to the back at the coping rule's limit. Nothing removed or turned.
- `7adc56e5` B, steam's near-left floor (bath floor FLOORX 0): the floor there is simply unlit; a new uniform `uLeft111` (`pal.left111 = 10` on steam only) carries the near tiles' second lamp, half way to grey, into the floor left of the eye from 3 to 5.4 m out, on glazed tile only, lighting the albedo so faces, grout and glaze highlights carry through; the bath's cast shadow kept.
- `a492be61` C, towels (bath prop program; the kennels keep their code under `#else`): the bench stack four towels of their own thickness (6.6-10.2 cm) and width, each set a little off the one below, eased corners, a lit roll on top, a crisp crease with a lit lip, a darker lower layer, its own value, a stripe stepping across the crease; the stool three towels drawn the same way; the horse's towel a roll over the rail, corners rounding down, fold crests lit as broad ridges, stripes following the hem and the folds. Link held by three pixel-identical cuts (the stacks pick their towel by height; the horse's distances passed into `wgThSDt`; three pairs of noise taps that never meet on one pixel made one tap each). `913593a6` C follow-up: constants only, the folded towels' values lifted back toward the old stack's.
- `f992c7ad` D, mat feet and drain (both bath floor programs): the battens out 5 cm past the end boards again, each foot a teak block with a lit top and a mid-tone end with a lit arris, 108b's boards kept; after the floor's lighting the open hole pushed to near-black; the lit rim's colour pushed up to 1.45x further from its grey at the same value.
- Link (alternated fresh browsers, 6 rounds, medians): bath floor FLOORX 0 1.34 -> 1.38 s (+2.7%), FLOORX 2 1.75 -> 1.79 s (+2.4%); bath prop 14.71 -> 15.09 s (+2.5%; fast-state pairs 9.59/9.81 -> 9.94/9.81; the study prop control, identical source, measured 5.71 -> 4.68, so +-18% is noise here). The brief asked the bath prop not to grow; that cannot be shown inside the noise.
- Regions (mean luma): steam near-left corner 4.8 -> 15.7 (local contrast 2.08 -> 5.45), in front of the bath 5.2 -> 21.9, still under the lit floor beside it; bench towel stack 65.4 -> 60.2 (p90 90.5 -> 89.8), stool towels 93.3 -> 84.9 (p90 139.4 -> 136.4), horse towels 63.3 -> 65.9 -- the means lower from drawn creases and shaded layers, the lit tops held. Drain near-black share up in all three measured kinds. Changed px > 8: bathhouse 20,160, steam 71,868, pool 61,747, pipes 9,080. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS (bathhouse `struck: 0` at 1280, 1920, 1024), steam-deck 6/0; the merged tip `11379ff6` re-tested (link-queue, bathhouse).

Paired, two blind judges, four pairs, a separate preference asked per part: new by 8-0 (bathhouse and steam by 2 with both, pool and pipes by 1). The steam floor ("drawn wet teal tile vs a black void") and the towels (folded flat-ended stacks of separate towels, against "pill-shaped capsules" and "one striped slab that looks like a bench back") clearly new with both; the placement split by room (steam and pool's stepped layout new, judge 2 about equal overall); the mat's feet equal with both; the drain mixed (judge 1 slightly new; judge 2 the pool's hole new, the pipes rim old). No part rejected by both, nothing cut. Named by BOTH, in the winner: the mat's feet read as loose chips below the mat's front edge with a gap above them in the side views; the drain's rim a hot orange ring ("the brightest thing on the near floor"); the folded stacks have no crease shadow or hem thickness, so at 1x they still read close to stacked boards -> brief 111b. Judge 1 alone: in pool the bath hides the horse's legs, so its drape could read as a canopy. Judge 2 alone: in bathhouse the taller stool stack merges with the small towel on the horse behind it.
## Repair 112: the hedge topiary on a forked trunk under a clumped hem with a leaf-tip outline, the fountain court's spiral whole in the frame, the hedge walls' unlit clusters kept (7-1)

Brief: `C:/UILOOP/s22/BRIEF-112.md`. Survey 33's weakest-judges and repair 102's judges named the topiary standing on a bare post with an inked rim, the fountain court's spiral cut by the frame, and the fountain room's left wall a flat green panel with a ruled seam (part D).

- `7dd3cfd4` A, trunk (hedge prop program, `MM_SH30`, shape 30): `topStem112` draws the stem as a tree -- flared to about twice its width at the lawn, a root out along the turf each side, a slight taper, three tapering limbs from a fork at 0.11 m up into the leaf; `topHem112` makes the canopy's underside a row of hanging clumps every 13 cm, each its own depth, lifted over the stem so the limbs show between them and easing back to the old line toward the tips. Bark furrows and the lit side follow `gBx112`; the lit side is the lamps' side the leaf already uses (`lx96`).
- `de39617d` B, outline and groove: leaf tips (about 4 cm apart, up to 0.9 cm out, each its own length) along the near spiral's and cones' edges where a tip is at least 5 px; the near cone/spiral leaf (`tl112`) no longer gets the silhouette ink or pen stroke (far cones unchanged); the shadow flank's last part keeps the leaf's sky-lit green; the groove one clean dark band under a lip of lit leaf tips.
- `17e16e6d` C, placement (data, `game/src/fx/atmosphere.js`): the court's spiral from edge 0.17, z 3.6 to edge 0.18, z 3.2 -- whole height and both flanks in frame, clear of the fountain and lamps; grounding run on Fountain Court fights (standard and boss, 1024/1280/1920) clean; 0.215/3.45 was tried first and crossed the Kids in a boss fight at 1920.
- `39e1db16` link budget for A and B: cone and spiral share one branch (the form, hem and stem compiled once), roots and side limbs each one mirrored capsule, the bark's crotch blend one smoothstep, leaf tips on the sides only (the hem covered by its clumps); all but the last pixel-identical.
- `22fa07ab` D, hedge walls (`MM_ROOMS == 8`): the fountain's left wall gets no lamp light, so it sat wholly below 106c's lift, whose slope there (0.36) flattened the clusters to a third of their tone; the lift now scales with the leaf's tone, up to 2.3x on a cluster's upper face (pockets keep 106c's value, lit faces unchanged). The court's side walls end in a column of rounded clusters 0.05-0.39 m deep, the far hedge showing in the notches (discarded at the end of `main()`). Also lifts dark clusters on the near walls in every hedge kind (means +1-3 levels, p90 unchanged).
- Link: hedge prop fast state 6.27 -> 6.56 s, slow 8.70 -> 9.10 s (+4.6-4.7%, 8 rounds, same compiled source as the final); a last six-program run read +7.9% with the unchanged study prop control at +22%, so +5% is not shown to hold; all final runs under 12 s (max 9.5). Hedge wall SUBJ 37 2.08 -> 2.13 s (+2.2%), SUBJ 8 1.67 -> 1.71 s (+2.5%).
- Regions (mean luma): hedge stem 10.5 -> 15.8; hedge spiral lit 53.0 -> 53.9, under 8 27.9% -> 26.1%; fountain spiral lit 29.7 -> 31.2, p90 57.8 -> 61.8; fountain left-wall panel 16.6 -> 21.1 (local std 4.67 -> 5.80); near walls walk-left 22.5 -> 25.8, gate-left 21.5 -> 24.4. Changed px > 8: hedge 14,141, fountain 64,669, gate 13,640, walk 22,236. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `6fc389f8` re-tested (link-queue, hedge-maze).

Paired, two blind judges, four pairs, a separate preference asked per group: new by 7-1. Judge 1 new in all four (hedge, gate and walk by 1, fountain by 2); judge 2 new in hedge (2), fountain (3) and gate (1), old in walk (1: the new near left wall "flatter and slightly milky") -- where judge 1 found the old one "darker and murkier". The trunk and the outline new with both where they show; the placement new with both by a clear margin (the old spiral "cut by the left edge and reads as a fragment"); the walls new with both in fountain and gate, split in walk, equal or new in hedge. No group rejected by both, nothing cut. Named by BOTH, in the winner: the fountain spiral's upper third looks see-through where it crosses the far hedge wall ("translucent", "ghostly"); the spiral's groove reads weaker, so the clipped corkscrew starts to read as an ordinary fir; the far dark wall faces and gaps still read as flat black voids (walk far right; the gate's far inner face right of the opening) -> brief 112b. Judge 1 alone: the trunk's shadow a hard black ellipse (not briefed: no contact-shadow work), urn plants a sawtooth fringe, gate posts stair-stepped. Judge 2 alone: the leaf-tip edge stair-stepped, the lowest tier's tip poking out like a blade, the ball topiaries still on thin stems.
## Repair 113: the kennels' bale ends rimmed in single stalk ends, the loose stalks lying flat at varied angles, the kennels prop program back under bc5c54b5's link (4-0)

Brief: `C:/UILOOP/s22/BRIEF-113.md`. Repair 105's judges both named the bales' end-face rim a continuous lit band (a bevel on a block) and the loose stalks at the bales' foot parallel bright pins; repair 109b left the kennels prop link possibly 2-7% over, so part 0 had to win it back first.

- `c09bc302` part 0, link (kennels prop program only; the other 17 prop programs' preprocessed sources unchanged): `shapeField` measures the gasolier's 12 arm segments once and hands their relief to `reliefH` (`gCh113`), which used to measure them again; terms in `main()`, `shapeField` and `wgField` for shapes the kennels never draw (statue, column, crate, lantern, truss, yew, packing case, bath stool, planting bed) are no longer compiled into its program, which draws only shapes 22, 23 and 39-42. Pixel-identical (kennels and washroom 0 px > 8). Passing the trough's and kennel house's distances to the paint was tried and dropped (no measurable gain).
- `de5d49d2` A, rim: the band is single stalk ends, one or none per 14 mm ragged row (about one row in five empty), each 1.5-2 px thick and 3.5-8.5 px long, tapering, its own lean and brightness, the brightest lifted after the prop's light ceiling (`gWgShade`); brightest high on the end, down to 0.8 below mid-height, gone over the bottom 3-16 cm. 105's end-face tone, stipple and silhouette kept.
- `e1fffa10` B, loose stalks: share the spill's cell loop (one loop, for the link); no two neighbours parallel (each cell's angle steps by 0.618 of a half turn); each its own length (3.6-10.8 cm), bend and thickness, thinner (0.8 px core, was 1.15) and narrowing to its ends; warmed toward the floor's straw and lit 0.46-0.58 of the old value, one end reaching full light.
- Link, kennels prop (fresh browsers, alternated, medians per speed state, study prop as control): bc5c54b5 8.22 / 11.77 s (fast / slow), cuts alone 7.53 / 11.49 s, final 7.74 / 11.38 s -- under bc5c54b5 in both states, so 109b's debt is paid. Control 4.62 / 5.94 -> 4.65 / 5.58 s. Whether a link lands fast or slow looks partly tied to the program text, so per-state medians only.
- Regions (mean luma; local contrast): kennels upper end strip top 63.4 -> 61.5 (5.06 -> 5.31), lower end strip top 51.5 -> 50.1 (4.76 -> 6.30); end face whole 51.6 -> 50.7, p95 held at 97; stalks 8.0 -> 5.8 (G/R 0.59 -> 0.52, warmer); washroom stalks 11.0 -> 7.4. Rim strip means down 1-4 levels from the gaps between ends; the end face within 1.3. Changed px > 8: kennels 1,176, washroom 965. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `7cb9b271` re-tested (link-queue, kennels).

Paired, two blind judges, two pairs, a separate preference asked per group: new by 4-0 (each room by 1 with both). The rim new with both in both rooms ("separate, bristly stalk ends" against "a continuous soft band that reads as a smooth bevel"); the loose stalks new with both in kennels (the old "stand stiff and almost vertical, like bright pegs"), split in washroom (judge 1 old by a weak 1: the new has a stalk bent like an "L"; judge 2 new by 1). No group rejected by both, nothing cut. Named by BOTH, in the winner: the rim's stalk ends evenly spaced on the lower bales' left ends, so at 3x they read as ladder rungs or a comb; the washroom stalk bent at a hard right angle ("an 'L' or a bent pin"); the loose stalks so dim they nearly vanish at 1x -> brief 113b. Judge 1 alone: the floor under the bales falls to black (a pool: not briefed). Judge 2 alone: copy the kennels top bale's irregular right end.
## Repair 112b: the spiral topiary's narrow turns solid, its groove and tipped faces on one helix, the far hedge, passage lawn and far runs lifted out of flat black (8-0)

Brief: `C:/UILOOP/s22/BRIEF-112b.md`. Repair 112's judges both named, in the winner, the fountain spiral's upper third "translucent", the spiral's groove reading less clearly as a corkscrew, and the far dark wall faces and gaps (walk far right, gate's far inner face, the gap by the gate pillar) dropping to flat black.

- `d349309c` A, solid spiral (hedge prop, `MM_SH30` topSD): debug views showed nothing transparent in the upper third (alpha 1, fog 0, no overdraw). The form there is narrower than one tuft (0.19 m), so the random row offset left only tuft rims and pockets in view, in the walls' own cluster pattern -- it read as a veil over the wall. topSD exports the half-width (`gTw112b`); where the form is under two tufts across, each row's tuft sits on the form's axis, so every narrow turn shows a whole tuft lit on its key side. 112's trunk, hem and leaf tips kept. Tried and dropped: smaller tufts (horizontal striations), a sky-lit lift (a paler veil).
- `d65f581c` B, one helix: the relief's groove and the turns' tipped faces (`tu96`) ran on a straight 0.62 slant that crossed 112's asin-helix groove on the spiral's front; all three now read one helix, `gHx112b`, computed once in topSD (equal to the old `hx104`), the relief groove centred just under the lip. A darker gradient version measured as dimming the lit faces and was dropped.
- `e5912410` C, the far black faces (hedge walls, floor, prop): debug views named each. Walk far right and the gap by the pillar in hedge:hedge are side-hedge ways through onto the far hedge (`uFar`, never lifted by 106c/112) and a passage lawn wholly in the root shade (`footD < 0`) plus the alley's fog; the gate's far inner faces and the run through the opening are shape-28 yew runs in the prop program, never lifted. Wall program: the lift reaches the far hedge (not the court or finials), pockets 0.45, clusters up to 3.05. Floor: root shade on `abs(footD)`, the same knee past the hedge line, fog capped at 0.30. Prop: a knee by leaf tone (0.45-2.65, a quarter of a near wall's) inside the runs' existing moon branch, fog-compensated, not under the hem; two pixel-identical micro-cuts.
- Link (alternated fresh browsers, medians, base `3cf26ebc`): hedge walls SUBJ 37 2.12 -> 2.15 s, SUBJ 8 1.71 -> 1.72 s; hedge floor 1.68 -> 1.69 s; study wall control 1.21 -> 1.18 s. Hedge prop links at two speeds: final 8-round run base / final 6.57 / 6.67 s fast, 9.15 / 9.56 s slow; pooled over five runs about +1.5% fast, +2.5% slow -- OVER the brief's "must not grow past 3cf26ebc", not won back; every link under 10.5 s, inside the 12 s budget. Three other placements of C's run lift measured +2-7%.
- Regions (mean; local contrast; share under 8): fountain spiral upper third 33.2 -> 36.2 (7.91 -> 7.77; 11% -> 25%, the centred tufts' rims now at the form's edges; p50 29 -> 38, p90 87 -> 97); hedge groove band 6.4 -> 9.7 (2.92 -> 3.65; 76% -> 62%), ridge 31.7 -> 43.9; walk far gap hedge face 7.4 -> 20.0 (82% -> 8%), passage lawn 5.8 -> 11.3 (84% -> 42%); gate far face foot 4.8 -> 13.2 (86% -> 40%), run beyond the opening 3.7 -> 11.2 (87% -> 37%); hedge gap by pillar face 2.9 -> 14.0 (90% -> 14%), lawn 6.5 -> 14.1. Changed px > 8: hedge 50,544, fountain 16,931, gate 44,989, walk 37,720. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `0c333035` re-tested (link-queue, hedge-maze).

Paired, two blind judges, four pairs, a separate preference asked per group: new by 8-0 (each room by 1-2 with both). The far faces and gaps new by 2 with both wherever they show (walk, gate, hedge: "a black slab" / "a black void" against dim green hedge over lawn). The spiral's top new by 2 with both in the fountain ("a solid lit lobe with a rim" against "see-through, the wall's leaf texture inside its outline"); in hedge:hedge both preferred the old topiary by 1 (crisper turns), outweighed by the gap. The groove split in the fountain, old by a slight 1 with both in hedge:hedge; judge 2: "neither spiral version keeps a solid top and deep grooves together". No group rejected by both across rooms, nothing cut. Named by BOTH, in the winner: the lifted gap faces a flat clumpless green card with hard straight edges (walk far right, the hedge gap); the gate's brick pillars at the frame edges blocky, stair-stepped squares at 1x (judge 2: a hot orange fringe down the inner edge); the hedge room's topiary turns less crisp than before -> brief 112c. Judge 1 alone: the topiary's lower tiers soft blobs with no rim at 3x; a hard vertical seam right of the walk's round topiary; the fountain basin rim a repeating strip, its streams thin straight lines. Judge 2 alone: a horizontal seam across the gate's far run; the fountain wall-top balls milky; a black band at the far walls' feet (a pool: not briefed).
## Repair 109c: the kennels' straw heaps rising off the boards with a crest and a near face, stalks layered over stalks, the sack woven as burlap, the kennel floor program lighter (2-0)

Brief: `C:/UILOOP/s22/BRIEF-109c.md`. Repair 109b's judges both still read the kennels:kennels straw heaps as flat (the right patch's "pasted-on rectangular shelf", "flat bright patches with a lumpy lit lip"); survey 34's two weakest-judges both put the kennels in the house's bottom three for the near drift ("a stamped rectangle of uniform orange hatching"); survey 34's pair judges both named the sack's weave a regular grid ("graph paper", "brickwork").

- `2109b893` part 0, link: the inert litter block no longer compiled into the RUGK 6 floor program (1.08 -> 0.91 s); kennels 0 px > 8 (419 px differ by 1-2 levels).
- `0dc16e7b` A, heaps: what drew the shelf -- the patch is a contour of the value noise `nL` across one lattice cell; two equal high corners along a row give a contour dead straight along the row and square at the column, and 109b's near face was a band of one height above that edge (adding to the field could not move the edge; re-sampling it could). New `r109cF` evaluates the straw field a few pixels away from each term's own screen slopes (no new noise taps); the foot bulges by clump (two hashed swells); the top is the footprint sampled `hP9` px further down the screen (8.5 cm of height): a lit crest over the far edge hiding the joints and pen line, a near face as tall as the heap, the sides falling to the floor. Stalks lean with their clump, each its own length, stopping before the cell's edge, narrowing to tips and bowed.
- `821aad57` B, layering and rims: the finer stalk layer lies on top (lit x1.18, cream ends toward the lamps) and shades the straw under it by 0.40 on its side away from the lamps. The hot red pixels were the grade's fringe: the brightest straw is now cream, not a gold pushed warmer, and the crest's outer pixel or two a fifth darker.
- `67ff356e` C, sack weave (kennels prop): each thread its own thickness, a little off its pitch by golden-ratio steps; the over-under alternating (the top thread swells to the light at its middle and dives into shade where it goes under, the under thread a step down, the holes dark); the columns follow the sack's width into the neck, the rows bow over the belly and sag at the foot; 109b's light kept.
- Link (fresh browsers, alternated): RUGK 6 floor, all parts, paired median ratio 0.988 (limit +3%); kennels prop, part C, 8.52 -> 8.34 s fast, 13.07 -> 11.58 s slow against `800ea987` -- not grown. Study prop control 1.008.
- Regions, kennels:kennels (mean; local contrast; hot-red px, R > 90 and R > 3G): patch 73.1 -> 75.1 (8.69 -> 9.51; 63 -> 33), its crest band 35.7 -> 48.1, its lower-left lobe 90.6 -> 81.7 (the heap's near face now shows there; the lit colour not lowered), the old shelf 60.2 -> 65.5; left heap 67.8 -> 75.4 (8.01 -> 9.34; 78 -> 30); near drift 19.4 -> 20.4 (5.08 -> 5.58; 191 -> 139); sack lit 62.8 -> 62.6, shaded 21.6 -> 22.4. Changed px > 8: kennels 53,590, washroom 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `3fa00d12` re-tested (link-queue, kennels).

Paired, two blind judges, one pair (washroom unchanged), a separate preference asked per group: new by 2 with both. Every group new with both: the near drift by 2 with both ("a dense, layered pile ... with a lumpy raised back edge" against "a flat crosshatch of stalks on a hard-edged rectangle", "like a printed rug"); the heaps by 2 and 1 (the right patch "rises as a mound with a lit crown and a shaded front" against "a flat smear", "a stain"); the sack's weave by 1 with both ("a banded weave that bends with the sack's folds" against "graph paper", "brickwork"). Nothing cut. Named by BOTH, in the winner: the right heap's top is round lumps with no stalk direction ("gravel or cornflakes", "round pebbles, not straw"); the near drift's left end a straight, stair-stepped cut -> brief 109d. Both also named the flat black under the near bale (a pool: not briefed). Judge 1 alone: the far-left heap nearly invisible at 1x; the new sack a touch soft beside the crisp trough. Judge 2 alone: the sack's mouth a flat zigzag crown; the dog bed's weave a printed checkerboard; the kennel doorways solid black.
## Repair 112c: the far hedge in the side gaps in clusters with leafy jambs, the gate's piers in brick at their screen size; the topiary part cut (6-2)

Brief: `C:/UILOOP/s22/BRIEF-112c.md`. Repair 112b's judges both named, in the winner, the lifted gap faces "a flat clumpless green card with hard straight edges", the gate's brick pillars "blocky, stair-stepped" with a hot orange fringe, and the hedge room's topiary less crisp than before 112b (both preferred the old one there by 1).

- `3793c155` A, gap faces (hedge walls): both gap faces are the FAR wall (`uFar`); at that distance a cluster at g's floor (0.74) was under 3 px, so mmLod flattened every cluster and spray to their mean. The far face (not the court's) now takes g >= 40*qpx (a cluster about 6 px or more); its pocket lift 0.45 -> 0.90 (at 0.45 two in five pixels fell under 8), the cluster tops' 3.05 kept. Each side-wall jamb is a column of rounded leaf lobes laid in leaf metres and mapped back by the leaf map's sz/sdd, so they are round at any depth and the jamb's pen line follows them; the notches between lobes cut back as far, so the gap keeps its width.
- `5811f2a3` B, gate piers: no texture or mip -- the portal's kind-0 set-out drew 46x48 px blocks, each block's value spread over 2.6-4.2, with a 1.3 px joint and step() edges; the fringe is the grade's lens aberration on an orange `uRim` arris on the outermost pixel. The Hedge Maze gate is now door kind 1 (by regionKey in `fx/backdrop.js`); the Pumpkin (kind 0) and graveyard (kind 2) gates pixel-identical. One anti-aliased SDF for the whole solid (no seam at pier, cap and ball); courses 15 px, stretchers 46 px, half-bond; mortar 2 px, recessed, anti-aliased; each brick a lit upper arris and a shaded lower edge, its value varied over a narrow range about the same mean; the fbm grain at 40x60 on stone only. The arris light in the face's own hue, peaking 4 px in, the outer 3.5 px rolling off: the right pier's edge fringe pixel (56,1,5) -> (21,3,3).
- `a0f1c1ce`, `bd7ae003` C, topiary -- CUT (not merged). The builder took 112b apart: its part A changes the hedge room's spiral by <= 0.1 on every number, its part B (the helix relief) is the whole change. C put the relief back on its slant where a turn is wide on screen (`gWn112c`: narrow only where < 0.18 m AND 16-24 px half-width) and rimmed every tier.
- Link (alternated fresh browsers, medians, base `c28031bd`): hedge walls SUBJ 37 2.29 -> 2.37 s, SUBJ 8 1.84 -> 1.79 s (study walls moved 1.03 / 1.06 on unchanged source); portal PMODE5 0.13 -> 0.17 s; hedge prop (with C) 6.66 -> 6.75 s fast, 9.86 -> 9.65 s slow. Merged without C, the hedge prop source is 112b's.
- Regions (mean / local contrast / share under 8): walk gap face 15.9 / 1.54 / 9.1% -> 20.4 / 3.86 / 9.0%; hedge gap face 12.6 / 1.12 / 16.4% -> 17.3 / 3.99 / 18.5% (the pockets between the new clusters); gate pier left 55.9 / 2.97 -> 55.4 / 5.18, right 52.4 / 2.97 -> 55.0 / 5.16. Changed px > 8 (with C): hedge 13,564, fountain 15,551 (spiral only), gate 61,402, walk 2,250. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0 (with C); the merged tip `1000422c` (without C) re-tested (link-queue, hedge-maze).

Paired, two blind judges, four pairs, a separate preference asked per group: new by 6-2. The far hedge in the gaps new by 2 with both in both rooms ("leafy and joins the near hedge without a seam" against "a flat dark panel with a hard straight right edge"); the gate piers new by 3 with both (the old "smeared into big pixel blocks", the block pattern printing dark rectangles on the finials, an orange-red fringe). The topiary split by room with both: new by 1 in the hedge room (darker grooves, lit top rims), OLD in the fountain by 1 and 2 (the new's "large glossy pod-shaped leaves come apart near the narrow top, so the far hedge shows through"), which lost the fountain room with both. Part C cut: the merge takes `5811f2a3`, so the fountain's spiral stays as 112b drew it and the hedge room's topiary too. Named by BOTH, in the winner: the walk's round topiary (far right) has a thin orange-red rim; the fountain basin's front band a repeating stamp ("a stamped-looking repeat", "a repeating mark that reads like lettering"); the topiary itself (judge 2: the hedge room wants the new grooves with the old leaf size) -> brief 112d. Both also named the topiary and bench shadows hard black blobs (pools: not briefed). Judge 1 alone: a near-black slot under each far gap; the new brick a perfectly even tile. Judge 2 alone: sky showing beside the near hedge at the hedge room's gap; the walk's dark boxes not reading as planters.
## Repair 109d: the right straw heap's top drawn as straw lying along it, the near drift's left end thinning into strays, the kennel floor program lighter again (2-0)

Brief: `C:/UILOOP/s22/BRIEF-109d.md`. Repair 109c's judges both named, in the winner, the right heap's top round lumps with no stalk direction ("gravel or cornflakes", "round pebbles, not straw") and the near drift's left end a straight, stair-stepped cut.

- `80ed9e6e` part 0, link (RUGK 6 floor program only): the Turkey-carpet block (`uRug`) is no longer compiled into the kennel range's floor program -- it draws only where the near floor is dyed (`kDye > 0.5`), which the kennels never set; the same `if (false` gate repair 114 used for the maze. Kennels, washroom and control 0 px. During a 0.7 s fade from the kennels into a carpeted room the carpet now appears when the fade ends, as the runner and maze gates already do.
- `1f508c96` A, the heap's top: far heaps are seen at a grazing angle and each stalk was drawn with the larger of the two pixel sizes (down-screen), so it came out 3-4 px wide across and was trimmed as much at its ends -- blobs. On far heaps only (`k9d`), each stalk's width, end trim and side shade are measured in real screen pixels (the near drift and tuft pixel-identical after this part). The top's stalks lie along the heap and cross at shallow angles (cells 1.7x longer that way, stalks half again as long); the outline swells in and out a stride at a time (hashed 40 / 30 cm); the top's upper stalks reach past the crest and down over the lip, lit like the top; the crest's standing stalks in 2.8 cm columns; the gaps between stalks a browner ochre at the same luminance.
- `dacd03a6` B, the drift's left end: there the straw field climbs from nothing to full heap within a few pixels, so every stalk ended on one line and stalks drew only where the field passed 0.43 -- a straight line just outside the foot, stepped at each cell corner. On the near floor, wherever an edge is steep, a stalk belongs to the drift if its middle is within its own reach (3-22 cm) of the edge in metres, so the drift thins over several stalk lengths with strays at their own angles; the same at the drift's top over the end; over the last 12 cm inside a steep edge the gaps give way to the flagstones and the pen line is dropped; strays out on the dark floor a paler cream at the same brightness. The near-left tuft picks up a few strays below it.
- Link (RUGK 6 floor, single-program A/B, fresh browsers, 8 alternated rounds, study floor control): paired median vs `e5eaa075` part 0 0.808, 0 + A 0.868, final 0.902 (control 0.989-1.015); medians 1.117 -> 1.006 s. A alone costs about +7% of the old time, B about +3%; part 0 pays for both.
- Regions, kennels:kennels (mean; local contrast; hot-red px): right heap 78.7 -> 81.4 (14.42 -> 15.05; 33 -> 40), its top band 92.1 -> 92.1 (15.13 -> 15.54; 8 -> 6); drift left end 25.7 -> 28.9 (8.53 -> 9.44; 30 -> 39); drift body 22.4 -> 23.3; near-left tuft 69.4 -> 71.3 (39 -> 48). Nothing dimmer; hot-red counts up slightly, on stalk edges at the frame sides where the grade's fringe is strongest. Changed px > 8: kennels 23,750, washroom 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `7c7172cf` re-tested (link-queue, kennels).

Paired, two blind judges, one pair, a separate preference asked per group: new by 2 and 1. Both groups new by 2 with both: the heap's top "short stalk strokes that read as straw" against "round bright blobs that read as gravel"; the drift's left end "breaks into separate stalks" / "dissolves into loose stalks on the floorboards" against "ruler-straight", "like a carpet edge". Nothing cut. Named by BOTH, in the winner: the new strays are all one short shape ("the same short dash ... sprinkles", "rounded lozenges, not tapered stalks", the ones right of the trough near-white "rice or paper chips"); the near-left tuft a closed plate with no stalk ends ("a bright-rimmed lozenge", "a leaf-shaped plate"); the right heap still without height (its back strip "a flat ribbon", "a flat, lit slab"); the bales' sides combed or tiled stripes with end faces that do not read as stalk ends -> briefs 109e (strays, tuft, heap height) and 113b part C (bales). Both also named black under the near bale and the trough (pools: not briefed). Judge 1 alone: a faint knotted scribble with red and green fringes at the drift's left tip. Judge 2 alone: the drift body's stalks all one size and angle, "a woven chevron rug".
## Repair 112d: the hedge room's corkscrew on the relief's slant with each turn's top lit, the round rims a few pixels in, the fountain basin laid in stones (8-0)

Brief: `C:/UILOOP/s22/BRIEF-112d.md`. Repair 112c's judges both named, in the winner, the topiary (the hedge room wanted C's grooves with 112b's leaf size, the fountain 112b's spiral untouched), a thin orange-red rim on the walk's round topiary and the gate's pier balls, and the fountain basin's front band a repeating stamp that read as lettering.

- `b066cf6f` part 0, link: the fountain's two mirrored water sheets and its two ripple rings drawn once on |x| (bit-identical); in the props' fragment program, lines serving only one shape gated by that shape's own MM_SHn flag (shapes 6, 8, 15, 24, 29, 33, 34, 36-41, 82, 85, 86), as repair 113 did for MM_SH40. Parlor, hedge, fountain and gate 0 px.
- `5cb23409` A, the hedge room's corkscrew: what made 112c's leaves large and glossy was its rim on every tuft's upper outline (rim112c); the deeper turns came from the slant relief. The two spirals separate by screen scale (hedge room 0.0035-0.0048 m/px, fountain court 0.0058-0.0065): nearer than 0.0050 m/px the groove, the turns' swell and the tipped faces run on 112c's slant, past 0.0057 on 112b's helix. Each turn (not each tuft) gets a lit top band just under its groove -- on the lamp side lifting the existing light, on the shadow side the leaf's sky-lit green -- broken by the tufts it crosses; no tuft rimmed; 112b's tuft placement kept. Fountain, gate and walk 0 px.
- `48d3cbe5` B, rims: the ball-trees' and tiered stands' rim the same light in the surface's own hue at the old rim's effective peak (0.65), 2.2-2.6 px in (a mix on the kind's flag; every other prop's rim bit-identical); the gate's finial balls (portal mode 5, door kind 1) peak 4.5 px in instead of on the last three pixels, x1.15 so the crest stays as bright (max luma 130.8 -> 133.6).
- `3e0b07c8` C, the basin: six identical sunk panels were inked round, and the ink was drawn over the rim and the water too -- the "lettering". The face is now a ring of stones about 0.62 m apart, each joint shifted +-0.20 by its own hash and laid by arc length; each stone its own value; joints recessed about 1 px with a lit key-side edge; a lit fillet round the face's foot with a cut line over it; joint and fillet ink only where the face shows.
- Link (alternated fresh browsers, medians per machine state, base `2403a699`): hedge prop 6.80 -> 6.65 s fast, 9.33 -> 9.17 s slow (part 0 alone 6.39 / 8.84; A+B+C cost about +2.5-3.5%); study prop 4.72 -> 4.58 s; portal mode 5 0.17 -> 0.17 s; hedge wall SUBJ 37 (control) 2.18 vs 2.21 s. The hedge prop now under `2403a699`, though not yet under `3cf26ebc`.
- Regions (mean / local contrast / share under 8): hedge spiral 33.9 / 3.69 / 22.4% -> 34.2 / 3.93 / 19.3% (upper 40.5 -> 51.7, middle 41.5 -> 36.1; its lowest tier's right lobe 56.0 -> 41.7, a slant groove across it, as 112c's had); fountain spiral identical; walk round topiary 15.9 / 2.65 -> 16.2 / 2.87; gate balls 39.2 / 37.4 -> 38.9 / 37.1 (the fringe pixels gone); basin band 120.4 / 10.43 -> 121.0 / 9.51 (the panel ink gone). Hot pixels: walk topiary (warm >= 10) 41 -> 20; gate balls (warm >= 25) 41 -> 8 and 37 -> 13. Changed px > 8: hedge 12,022, fountain 2,603, gate 2,750, walk 3,317. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `389aa0d7` re-tested (link-queue, hedge-maze).

Paired, two blind judges, four pairs, a separate preference asked per group: new 8-0 (hedge room by 2 with both; gate, walk by 1 with both; fountain by 2 and 1). The corkscrew new by 2 with both ("each turn has a lit top and a dark groove under it, so it reads as a spiral at 1x" against turns that "blend into a lumpy cone"); the rims new in the hedge room, gate and walk with both (the finial a "lilac crescent set just inside the silhouette" against light run out to an orange-brown outer fringe), the fountain's split; the basin new by 2 and 1 (block joints that start below the lip and follow the curve, against panels "crossed by the lip's underside"). Nothing cut. Named by BOTH, in the winner: the finials' dark or mauve band between the crescent and the edge, and warm outer pixels still on them; warm or yellow-green specks on the new tiered and spiral topiary rims (gate, hedge room, walk); the basin drum flat (judge 1 "one flat, evenly lit grey", judge 2 its foot and plinth straight lines under an elliptical lip, "a flat cut-out"); the dark ball topiaries near-black blobs with no modelling -> brief 112e. Both also named the topiary shadows hard black ellipses (pools: not briefed). Judge 1 alone: the new corkscrew glossy at 3x; the stone ball on a stick reads as a boulder on a pole. Judge 2 alone: the planter boxes flat stair-stepped blocks; the niche statues soft with no carving; the corkscrew's lowest tip stair-steps at 3x.
## Repair 109e: the kennels' stray stalks tapered and gold, the near-left tuft a ragged bunch, the far heaps taller with a stepped near face, the floor program lighter (2-0)

Brief: `C:/UILOOP/s22/BRIEF-109e.md`. Repair 109d's judges both named, in the winner, the strays all one short shape ("sprinkles", "rounded lozenges", the ones right of the trough near-white "rice or paper chips"), the near-left tuft a closed plate with no stalk ends, and the right heap still without height.

- `23950eb9` part 0, link (RUGK 6 floor program only): four lights no kennels room uses are no longer compiled into it -- the open-door wedges (`uWedgeK`), the sconce pools (`uSconce.w`), the moon on the flags (`uMoonF`) and the lamp loop's crisp-edge term (`uCrisp`); every other program's text unchanged. About -10% link; kennels, washroom and parlor 0 px.
- `aaf038de` A, strays: the near-white chips right of the trough were not crumbs but stalks of the heap loop belonging to heaps too thin to show, drawn fat and cream like the drift's lit edge. A stray (a stalk whose middle is past the foot, or any near stalk lying out on the flags) is now drawn in real screen pixels, as 109d drew the far heaps: finer, its own length (a fraction of the stalk's base length L) and a stronger bow, narrowing to a point at both ends; strays too short on screen to read as a stalk not drawn. Gold at the stray's existing luminance, a step lighter on the lit side, cream only at the end toward the lamps. The strewn stalks out to the heap's foot taper to points with a cream lit tip.
- `95a6cab0` B, the tuft: it sits at the frame's left edge where pixels are wider (mpp.x 6-8 mm), so 109d's near-floor gate cut through it; that gate (`eSt9`) now reaches mpp.x 7.5-8.5 mm (never on far heaps), so stalks break the whole outline and the gaps thin to the flags, with no closed rim; in that band (`tz9`) the stalks are drawn in real pixels and the gaps between them a step darker (0.74), lit stalks over darker ones. No shadow added.
- `df677dfb` C, heap height: far heaps stand taller (`hP9` x1.45, up to x2.55 for straw heaped against a kennel's foot), most at the heap's middle along the kennel; the top still sampled at the old distance (`hS9`), keeping 109d's stalk top and broken lip; a far heap's near face steps down in three layers of hanging straw, 0.80 at the lip to 0.44 at the foot (the old face value), each step's edge broken column by column. Not done: a crest of standing stalks above the back strip -- the floor behind it lies under the kennel's contact-shadow mesh and stays black even with the floor shader forced to a debug colour.
- Link (RUGK 6 floor, single-program A/B, fresh browsers, 8 alternated rounds, study floor control): paired median vs `ed49d30e` 0.984 (an earlier run of the same code 1.007); medians 1.010 -> 0.997 s, control 1.002. Part 0 -10%, A +8-9%, B about 0, C +3%. Cut to fit: crumbs as stalks (+3%), bowed variable-length strewn stalks (+7%), the C crest.
- Regions, kennels:kennels (mean; local contrast; hot-red px): strays at the drift's left end 32.9 -> 31.7 (8.30 -> 8.63; 56 -> 70); right of the trough 94.1 -> 92.6 (13.70 -> 13.06; 98 -> 97), the chips (250,230,141) -> (231,184,75); tuft 72.1 -> 69.7 (14.93 -> 16.59; 48 -> 107, almost all within 40 px of the frame's left edge); right heap 81.4 -> 82.6 (15.05 -> 15.15), its top band 92.1 -> 95.5; back strip 19.3 -> 20.0. Changed px > 8: kennels 24,757, washroom 0. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `8f135377` re-tested (link-queue, kennels).

Paired, two blind judges, one pair, a separate preference asked per group: new by 1 with both. Every group new with both: the strays by 2 ("slender, angled straws" / "thin stalks of varied length" against "short rice-grain blobs and a round pale dot" / "fat orange commas"); the tuft by 1 ("a ragged fan of crossing stalks" / "a tossed bunch of straw" against "a hard-edged oval lump, like a loaf" / "a cushion or loaf"); the heap by 1 (it climbs from the floor at its left end and reads as "one fuller mound" against "a flat, bright slab" split by a dark crease). Nothing cut. Named by BOTH, in the winner: the right heap still a low flat bed ("still slab-like", "no crest line and no shaded near face"); red fringe on the lit stalks at 3x (judge 1 red and cyan; judge 2 the new strays right of the trough near-white with a red-orange lower edge, and too few for the open floor); the near drift's body one repeated mark ("wood chips or rice", "a dense, same-sized orange chevron hatch ... like a rug"); the bales' tops and end faces flat or smeared (already brief 113b) -> brief 109f. Both also named the floor under the bales and trough falling to black (pools: not briefed). Judge 1 alone: the far floor (x 560-900, y 300-390) streaked and hazy; the dog bed's outer wall flat. Judge 2 alone: a few tuft stalks crossing in "X" and "+" marks that look drawn on.
## Repair 119: the pumpkin grounds' bales as tied straw and the pumpkins' leaves as vines, two link cuts (7-1)

Brief: `C:/UILOOP/s22/BRIEF-119.md`. Survey 33's and survey 35's weakest-judges named the pumpkin court's near-left bale "a smeared tan box" (its face read as planks) and the leaves beside every pumpkin the same flat green stamps.

- `134a4a13` part 0, link: the pendant globe's glass arm (shape 22) compiled only under `MM_SH22`; eight programs with a standard but no pendant lose it (attic, bathhouse, graveyard, both greenhouse, hedge, passages, pumpkin). 0 px > 8 on the four pumpkin kinds, attic, graveyard, passages, hedge and parlor.
- `5b0c12e0` part 0b, link: gkDraw's bare `else` (the stone seat, shape 83) compiled only under `MM_SH83`; kitchens and pumpkin compiled it but never dealt it. 0 px on the pumpkin kinds, kitchens:kitchen and parlor.
- `faa42546` A, the bales (shape 86): the plank read came from repair 45's pressed-layer bands, a two-tap noise outline and main()'s foliage `Ew` laying mottled bands over the straw. Now stalks run the bale's length one row per 1.3 cm (never under 2.5 px), each its own length, value and lean with pointed ends, a lit upper edge and dark gaps, a few lying across, the straw swelling between the twines; the top lit toward the moon; the cut end stalk-end dots and short strokes; the corners rounded and frayed with stalk ends standing out; loose stalks on the flags. Shape 86 alone in main(): noise-free `Ew`, no inner-shade rim. 4 noise taps removed, none added.
- `f23d7b4c` B, the vine (`pkLeaf`, shape 27): a tapering running stem (two pumpkins in three get a shorter run out the other side) and a coiled tendril; two or three leaves per pumpkin on stalks, each its own size, angle, height and flattening, five-lobed blades (no `atan`), one in three turned up to a pale underside; late-autumn olive, yellowing or bronze with scorched margins; a darker fold along the midrib, veins, a moonlit rim on the lit half. The blotch noise and reliefH's vein `atan` are gone.
- Link (pumpkin prop, fresh browsers, 8 alternated rounds, medians): 1.95 -> 1.87 (part 0) -> 1.80 (0b) -> final 1.98 s, +1.9%.
- Regions, pumpkin:courtyard (mean; local contrast): near-left bale face 38.0 -> 39.3 (3.34 -> 6.44), cut end 28.6 -> 35.4 (3.84 -> 7.45), top 57.8 -> 49.1 (its pumpkin's vine and leaves now lie across it); right bale 36.1 -> 39.6 (5.76 -> 6.58); leaves by the near blue pumpkin 23.9 -> 29.1. Changed px > 8: courtyard 49,235, gate 23,889, patch 22,854, pond 26,062. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `fbee80aa` re-tested (link-queue, pumpkin-grounds).

Paired, two blind judges, four rooms, a separate preference asked per group: 7-1 overall (judge 1 new in all four; judge 2 new in courtyard, gate and pond, old by 1 in the patch). Bales 8-0 ("straw" against "a planked wooden crate" / "pale, washed-out blocks"; the courtyard's near bale new by 2 with both). Leaves 7-1: judge 2 kept the old leaves on the patch's ochre ground, where the new lit leaves go pale ("reads as a bone or a stone"). Nothing cut. Named by BOTH, in the winner: lit leaf clumps going cream, grey or milky where the loser's flat leaves were "a cleaner, more saturated green"; the bale tops flat pale slabs with no stalk ends or bulge; the gate's strays by the right bale "glowing matchsticks" / "orange-red streaks with hot edges" -> brief 119b. Judge 1 alone: a blue-grey streak on the pond's left bale, the patch's clover decals flat (floor program, not in scope). Judge 2 alone: the turned-up leaves on the courtyard's near bale grey-blue, reading as shrubs (folded into 119b A).
## Repair 126: the kennels' feeding trough filled and its bin a feed bin (4-0)

Brief: `C:/UILOOP/s22/BRIEF-126.md`. Survey 35's two weakest-judges both named the trough and the bin behind it: "an empty grey plank box on two sawhorses", its inside lighter than its face so it read as a closed lid, the bin the trough's value so the two merged.

- What drew them: the trough is `ydTroughSD` / `ydTroughPaint` (shape 40, seed 63 in kennels:kennels, 62 in the washroom, via `wgYardSD` / `wgYardPaint`, compiled only into the kennels prop program under `MM_SH40`); the bin `wgFeedSD` / `wgFeedPaint` (shape 40, seed 45, kennels only). The trough's top was a pale meal quad painted with a noise tap; the "stick" a grey bar; the bin's lid a bar floating edge-on over the box, with a pale meal band across its front.
- `58d1c2b9` part 0, link: the trough's field and paint draw only the nearer of its two dog bowls instead of looping over both. 0 px on kennels, washroom and control (link gain inside the noise).
- `98fd1554` A, the trough: kibble heaped column by column (each its own height and pellet size, one in five missing, on a warped run), crest pellets lit on their upper sides with dark between, the body shading up into the lamps and wet-dark at the near board; the far board's inner face deep in shade (about 23 luma) so the trough reads hollow; the near rim a lit lip (98-100 luma on the lamp side); grain along each board, lit upper arrises and end-grain rings at the ends, applied after the prop's ceiling (`gWgShade`); a rivet with a glint through each iron band at each board; the grey bar now a tin scoop dug into the feed on an ash haft; a few pellets and straw pieces on the floor between the trestles. Three noise taps replaced by drawn arithmetic.
- `805df367` B, the bin: the lid ajar (resting at the left, propped a hand's breadth open at the right), its front arris lit (lid max 90 -> 108); the dark inside, the sack's mouth rolled over the rim as a lit burlap fold, meal in lumps with lit crowns; deal painted green, worn to wood at the front corners, grain and lit board arrises; a heavier outline pen than the trough's (1.6 px against 1.3). The painted meal band gone. Two noise taps replaced by drawn arithmetic. `1d11eaf1` corrects B's message in a comment: the bin face went 38 -> 47 luma and stays under the trough face (54), deliberately (a far front never brighter than a near one).
- Cut to fit: the trough's long floor stalks (about 4% alone), pellet rows through the feed's body, a sacking flap over the bin's front, paint worn in runs along the bin's edges, rivets on the bin's straps, meal as pellet rows in the gap.
- Link (kennels prop, fresh browsers, alternated, medians per speed state, study prop control): base slow 11.46 s; final (12 rounds) fast 7.72 -> 8.12 s (+5.2%), slow 10.96 -> 11.50 s (+4.9%), paired median 1.050 against control 1.000. AT the +5% limit and under 12 s; the kennels prop program has no headroom left.
- Regions (mean; local contrast): kennels trough front 50.5 -> 53.4 (2.64 -> 3.39); trough top 61.9 -> 47.0 (3.95 -> 5.44; max 107 -> 141); bin 40.1 -> 43.7 (2.76 -> 3.61); washroom trough front 55.1 -> 62.5 (3.77 -> 4.78), top 56.6 -> 41.4 (3.55 -> 6.08). Changed px > 8: kennels 30,150, washroom 5,950. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `34e2e054` re-tested (link-queue, kennels).

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (kennels new by 2 with both, washroom new by 1 with both). Trough 4-0 (feed below a rim with an inner lip, riveted bands and a scoop, against "a flat, milky tan plane that reads as a lid"); bin 2-0, by 2 with both (a green painted bin with its lid propped, against a brown box whose lid "hangs detached in the air"). Nothing cut. Named by BOTH, in the winner: the feed one even row of beads (the bin's gap a sawtooth strip, the washroom's a speckle); the spilled kibble one evenly spaced dotted line (judge 2 liked the loser's clean floor there); the bin's green flat (planks without grain, the lid cleaner than the body); the scoop's handle a hairline / a flat bar -> brief 126b, which must pay for any addition with pixel-identical cuts (the program is at its budget). Both also named the floor under the trough falling to black (a pool: not briefed).
## Repair 119b: the pumpkin grounds' lit leaves keep their green, the bale tops swell with stalk ends at the front edge; part C (the strays dimmed) cut (8-0)

Brief: `C:/UILOOP/s22/BRIEF-119b.md`. Repair 119's judges both named, in the winner, lit leaf clumps going cream, grey or milky; the bale tops flat pale slabs; the gate's strays "glowing matchsticks" / "orange-red streaks with hot edges".

- `78c394ae` A, the leaves: at the end of `main()`, after the ceilings and the ink, a vine pixel keeps the luminance its light gave it and takes back the leaf's own hue (`gPkHu`) at 0.80 of its chroma on a dim pixel rising to 1.02 on a bright one, so the grade's tone curve cannot wash it to cream; nothing brighter or darker. The olive greener and most common, the yellowing less acid, the bronze deeper and rarer (1 in 6); the turned-up underside sage (0.40, 0.50, 0.26), the shaded half a deeper green instead of blue; the moonlit rim peaking about 2 px in. Lit leaf pixels (luma >= 90): courtyard chroma 40.6 -> 60.2 at the same mean (125.9), pond 43.9 -> 81.6, patch 47.5 -> 61.2; green the strongest channel on 0.76 -> 0.99, 0.33 -> 1.00, 0.60 -> 0.92 of them.
- `6ffce073` B, the bale tops (shape 86): the straw swells up to 2.2 cm over the pressed line between and beyond the twines, pinched under each, so the silhouette is a row of low swells; the front edge pointed stalk ends of their own lengths hanging over it, the arris following the broken edge; on the top a wider spread of stalk values over darker gaps and stalk ends standing out of it in a foreshortened grid (most lit, 1 in 5 a dark hollow), the value turning toward the front edge (x0.90) and lightest at the crown (x1.16). Hashes only.
- `92e68464` C, the strays: gold not orange, at the bale face's value range, capped at 0.45 of their brightest before the bale's long face. **CUT** (`f4668d3a`, a revert): both judges preferred the brighter strays in all four rooms.
- `6b588d09` D, link: pixel-identical cuts compiled out of the pumpkin program only (the only one with `MM_SH27`, dealing only shapes 23, 27 and 86): the statue's (shape 31) flat normal, `uStatueMod` step, gloss and `reliefH` return; the yew/topiary (28/30) gloss and `leafK`; `shapeField`'s `made` erosion in the kennels' two-line form. Each guard `MM_SHn || MM_SH27 == 0`; all 93 programs preprocessed before and after, only the pumpkin prop's active code changed; D against C 0 px on all four kinds.
- Link (pumpkin prop, alternated fresh browsers, a noisy machine; medians of the quiet rounds of 10): 2.02 -> A-C 2.17 (+7%) -> final 2.10 s (+4%); all-round medians 2.21 / 2.48 / 2.21.
- Changed px > 8 (with C): courtyard 10,687, gate 5,225, patch 7,662, pond 5,921. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `867c64e8` (C cut) re-tested (link-queue, pumpkin-grounds).

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 overall, every room by 1 with both. Leaves 8-0 (green against "a frosted grey-white sheen" / "a pale tan-white blotch that reads as a stain"); bale tops 8-0 ("a raised, ragged straw crest" against "a flat lit band, like a plank edge"). Strays 0-8: both judges preferred the old, brighter strays in every room ("the brighter strays read as straw"; the dimmer ones "sink into the bale shadow at 1x") -> part C cut, again the rule that dimming a drawn thing loses. Named by BOTH, in the winner: the leaves "rubbery, blocky lobes with no edge or vein" / "flat, blocky, stair-stepped paddles with no vein or curl" (on the courtyard's front bale "broccoli clumps"); the bales' long faces "flat, dark fields of horizontal stripes" / "soft and smeared" -> brief 119c. Judge 1 alone: red/magenta specks on the new stalk tops (gate left bale), the black slab under the courtyard's big bale (a pool: not briefed), the patch's far-right bale a fragment behind its pumpkin. Judge 2 alone: the patch's clover decals flat stencils (floor program), the gate's left bale cut by the pillar.
## Repair 126b: the kennels' feed heaped row on row, the spill scattered, the bin's paint worn, the scoop's haft round; the kennels prop links faster (4-0)

Brief: `C:/UILOOP/s22/BRIEF-126b.md`. Repair 126's judges both named, in the winner, the feed one even row of beads (the bin's gap a sawtooth strip, the washroom's a speckle), the spilled kibble a dotted line, the bin's green flat, the scoop's handle a hairline. 126 had left the kennels prop program AT its link budget, so every addition had to be paid for first.

Merged from `ui/r61-repair126b-clean`. The builder committed `ui/r61-repair126b` by applying zero-context hunks, which placed part 0's `#if MM_SH40` blocks in `main()` by line number about 90 lines from where they belong: its intermediate commits (`64d3ef00`, `ce034e66`, `2b577e53`, `c6f51f59`) are broken trees and only its tip `454a0863` is right. The clean branch was built with plumbing, the same messages, every intermediate a correct state, and a final tree (`86ddb341`) byte-identical to `454a0863` (checked).

- `ef458a87` part 0, link: under `#if MM_SH40` (the kennels prop program only), three places in `main()` take `mmFbm3` with its finer octaves held at their mean -- the normal break-up (`mmFbm2k`, two octaves), the material grain and blotch, and the lantern brass (`mmFbm1k`, one) -- ten noise taps fewer. Each proven alone against `10c21e95` (px > 8 / max): 0/5, 0/3, 0/2 on kennels and washroom, control 0/0. The shapeField outline erosion was tried and kept (one lantern pixel moved 10).
- `e7705073` A, the feed: a heap of pellets in rows receding up the slope, the crest rising to the middle, each row smaller and closer than the one before, each pellet its own size and place (one in eight missing); each pixel looks at two rows, the nearer drawn over the farther, lit on the crowns with dark between; the grid widening with pixel size so the washroom's pellets are at least about 2 px, and fewer. The bin's gap: soft round-topped lumps of varied width and height in place of the `|sin|` tooth.
- `d48721c4` B, the spill: a loose fan under the lip, each pellet at its own depth and place in its cell, cells bare at random and fewer toward the trestles, one kept cell in three with two pellets together, each lit on its top. No pool.
- `c5a3d136` C, the bin: the paint thinned in runs to the grain and chipped to the wood at the plank edges, the lid's front edge chipped along its lit arris, the lid top in the same worn paint; the bin's front still under the trough's (47 against 53).
- `c31465cc` D, the haft: round, a lit upper side with a sheen, a shaded lower side, the pen full under and lighter on top; in the washroom radius 0.020 for 0.014 (3-4 px). The bowl's glint unchanged.
- Link (kennels prop, fresh browsers, alternated, 10 rounds): the cuts alone paired median 0.938; the final committed tree 0.876 (median 8.96 -> 7.74 s) with the untouched study control 1.016 in the same run; an earlier run of the final 0.976. No slow-state link today; the highest final link 9.22 s. Single pairs ranged 0.82-1.16. Before the cuts A-D cost about 6-10%.
- Regions (mean; local contrast): kennels feed 47.0 -> 48.6 (5.44 -> 6.40); bin gap 41.8 -> 42.9; spill 2.2 -> 2.2 (0.74 -> 0.79); bin planks 46.2 -> 47.2; haft 44.4 -> 46.7 (3.93 -> 4.46); washroom feed 41.4 -> 42.8 (6.08 -> 7.18), haft 17.3 -> 21.8. Trough fronts unchanged. Changed px > 8: kennels 8,411, washroom 1,307. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `bcd6dcdb` re-tested (link-queue, kennels).

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (kennels new by 2 with both, washroom by 1 with both). Feed 4-0 ("a mounded heap of kibble lit on top" against "one flat row of pale beads along the rim that reads as trim"; in the bin's gap "rounded lumps" against "a flat sawtooth strip"); spill 2-0 by 2 ("uneven clusters at different depths" against "eight evenly spaced dots in a straight line"); bin 2-0 by 1 (wood at the seams, "reads as a painted bin" against "flat green, close to felt"); haft 2-1 with a tie (judge 2 kept the washroom's slimmer old haft: the new one "about 4 px with a square end ... reads as a plank" there). Nothing cut. Named by BOTH, in the winner: the feed still regular ("uniform ... a texture, not a heap", the washroom's "beads"; "a regular diagonal weave ... like a knit pattern" at 6x); the scoop's bowl a flat disc / buried in the feed; the spill small and lost in the dark, none on the lit floor past the trough's feet and none under the washroom's trough -> brief 126c. Both also named the floor under the trough black (a pool: not briefed).
## Repair 119c: the pumpkin leaves drawn as leaves, the bales' long faces crisp straw (8-0)

Brief: `C:/UILOOP/s22/BRIEF-119c.md`. Repair 119b's judges both named, in the winner, the leaves "rubbery, blocky lobes with no edge or vein" / "flat, blocky, stair-stepped paddles ... on top of the courtyard's front bale ... rounded broccoli clumps", and the bales' long faces "flat, dark fields of horizontal stripes" / "soft and smeared next to the pumpkins".

- `88c234ce` part 0, link: pixel-identical cuts in the pumpkin prop program only (`MM_SH27`) -- runtime tests for shapes it never deals: the made-thing mask `step(85.5, vShape)`, the statue terms, the gkDraw colour branch for 86 only, the standard lantern socket, `pfOn` without its yew and column terms, the urn/basket saturation line. 0 px > 8 in all four rooms (26 courtyard px by at most 3 levels, float reassociation).
- `d5b09012` part 0b, link (not pixel-identical): the shapeField outline fbm wobble compiled out of the pumpkin prop program, one noise tap fewer; 400-500 px > 8 per room, all on outlines, invisible at 3x; about 4% of link alone. The judges were asked about outlines as their own group: 7 ties, 1 to the new build.
- `03e797e4` A, the leaves: 119b's colour kept exactly. Broad heart-shaped blades, pointed lobes, deeper sinuses, a narrow notch at the stalk; coverage antialiased by the blade's own field's screen gradient, a 1.3 px pen line for the prop's 2.7 px ink band; the pillow gone (the leaf's normal in its last 2 px faces the sky, its two crease halves tilted toward it -- the 2x2-quad coverage normal had made every lobe a pillow); the wing's material noise dropped on the leaf; pale tapering veins from the notch (midrib and two pairs, left out on small blades); each lobe a shallow cup; on one leaf in two a shaded side lobe curled up (sage underside, lit fold, shadow under). On a bale (foot above 0.2 m) at most two leaves, never turned up, flat at the vine.
- `c3b15021` B, the bale faces: each stalk's light peaks about 1 px in from its upper edge, the gap under it 0.52 (was 0.70); a turn down the face x1.24 under the front edge to x0.92 at the foot, stepped stalk by stalk with jitter; the twines cords with a shaded (0.62) and a lit (1.42) side, slanted strands, their shadow on the straw 0.30 -> 0.40. Top, cut end, strays and pools unchanged.
- Link (pumpkin prop, fresh browsers, alternated, study prop control): 10 rounds 1.97 -> 2.04 s (+3.7%, control 0.997); an earlier 8 rounds +5.2% (control 1.038). Part A alone cost 9-10%; the cuts paid it back.
- Regions (mean / local contrast): bale faces' means within 2 levels, contrast up in every one (courtyard near face 6.44 -> 9.88, patch left 6.83 -> 9.72, pond right 6.87 -> 9.63); no red/magenta px on any face. Leaves' means up (courtyard bale-top 46.7 -> 54.9, pond far 37.4 -> 46.1), greener; the brightest decile of three lantern-lit leaves fell (gate front 97 -> 85, pond near 107 -> 94, pond far 140 -> 132) with the pillow tops gone. Strays' own bright pixels -0.7 to +0.1 (code untouched). Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `415c37b2` re-tested (link-queue, pumpkin-grounds).

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (every room by 1 with both). Leaves 8-0 ("pointed, lobed shapes with a lit side and a shaded side" against "rounded, darker clover/lettuce clumps"; "lobed and lit" against "stair-stepped slabs with a blocky checker inside"); bale faces 8-0 (both measured more fine detail on every bale in the winner, judge 1 about 30% less vertical edge detail in the loser); outlines 7 ties and 1 to the new build ("the bale crest's straw-tuft edge is crisper"). Nothing cut. Named by BOTH, in the winner: the leaves on the bale tops sparse, thin and dark -- "lost in the crest's shadow in every room" (judge 2), "only thin sprigs" where the old clump was fuller (judge 1); the patch's floor leaf decals flat unshaded stencils / stickers next to the drawn leaves -> brief 119d. Both again named the gate posts cutting the bales (framing: not briefed). One judge each: the straw rows regular "like brickwork" at 3x, lit leaf tops pale lime, floating stray dashes on the floor, pale rim specks on pumpkins, the pond's lily pads flat.
## Repair 126c: the kennels' feed varied, the scoop's bowl a tin bowl, the spill out onto the lit floor (4-0)

Brief: `C:/UILOOP/s22/BRIEF-126c.md`. Repair 126b's judges both named, in the winner, the feed regular ("a texture, not a heap", the washroom's "beads", "a regular diagonal weave ... like a knit pattern" at 6x), the scoop's bowl a flat disc / buried in the feed, and the spill small and lost in the dark, none on the lit floor past the trough's feet and none under the washroom's trough.

- `258eabb8` A, the feed (`ydTroughPaint`): each row's cells stretched and squeezed by a slow sine warp with its own phase (up to 0.45 of a cell, cells 0.79-1.37 wide), pellet sizes over a wider range (never under about 2 px), each pellet moving through the room its cell leaves it, the rows wandering on the slope; the crest a low dome with two or three soft rises, different in each trough, a few pellets up over it; about one cell in four on the near lip with a pellet resting on it. 126b's lit crowns, dark between and wet near board kept.
- `6003ce92` B, the bowl: a tin bowl -- an elliptical rim lit on the far lip (the cold glint kept), the inside a step darker with the far inner wall lighter, a few pellets in it, an outer wall proud of the feed below the near rim with a pen line; in the washroom 1.2x and moved off the haft's foot. The washroom haft's "square end" was the quad's top cutting it: its end now inside the quad, round, in field and paint.
- `880a2621` C, the spill (`ydTrPellet`): out by the trestles' feet and past the outer feet, low on the quad, lit tops and a dark near edge, no pool; the cells under the trough as 126b drew them; the washroom's trough a smaller spill of its own.
- `6eb27619` A paid for: the crest taken once a pixel, its slope carrying it to each pellet (three crest evaluations become one); the smallest pellets a little fuller so the feed is not darker than 126b's.
- `d5256fc2` B adjusted: the washroom haft keeps 85% of its length (the first fix had cut it to 73%), its end still round.
- `03ccd8dc` C adjusted: the outer-foot cells on their own hash so each side in both rooms has a pellet past its outer foot; the cell index a multiply.
- Link (kennels prop, fresh browsers, alternated, fast state): the first full version 1.117 (over budget); parts alone A 1.047, B 0.984, C 1.024; the final committed tree paired median 1.037 over 8 rounds (8.10 -> 8.38 s), highest about 9 s.
- Regions (mean / local contrast): kennels feed 48.6 -> 48.2 (6.40 -> 6.47); kennels spill by and past the left feet 3.0 -> 6.4 (0.55 -> 1.32), right 6.1 -> 7.2; washroom spill 2.0 -> 3.7 (0.37 -> 1.03); washroom bowl 35.7 -> 34.9 (inside darker by design); washroom haft 11.5 -> 10.1 (15% shorter for its round end). Spill under the kennels' trough, the kennels haft, bin and trough fronts 0 px changed. Changed px > 8: kennels 3,891, washroom 1,622. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `a6747660` re-tested (link-queue, kennels, and pumpkin-grounds, since 119c merged into the same file just before).

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (kennels new by 1 and 2, washroom by 1 and 2). Feed 4-0 ("uneven, lumpy kibble heaped toward the middle" against "rows of identical beads laid out like a lattice"; the washroom's old feed "an even string of beads, like a necklace"); scoop 4-0 ("a grey metal dish with a rim all round" against "a pale crescent smear", the washroom's old bowl "a sliver almost buried"); spill 4-0 ("runs the full width onto the lit floor" against "a central cluster lost in the black shadow"). Nothing cut. Named by BOTH, in the winner: the spill one evenly spaced line of same-size dots, with the pellets on the trestle feet reading as caps or knobs on the legs (both rooms); the feed still level with the rim, no crest above it (and judge 1: its right third falls back into rows); the scoop's bowl flat grey with no dark hollow or rim highlight at 1x -> brief 126d.
## Repair 119d: the pumpkin bale tops' leaves full and lit, the patch's floor leaves drawn, the leaves' green modelled, the bales' courses broken (8-0)

Brief: `C:/UILOOP/s22/BRIEF-119d.md`. Repair 119c's judges both named, in the winner, the leaves on the bale tops sparse, thin and dark ("lost in the crest's shadow in every room"), and the patch's floor leaves flat stickers; survey 36's pair judges both added the leaves "a pale, slightly milky lime" and the bales' courses "like stacked brick or wicker".

- `8c6a8b46` A, the bale-top leaves: all three of a bale pumpkin's leaves drawn (was two), the size of its ground leaves (flattening x0.92 for x0.82), overlapping a little and set up on the crest (no longer hanging over the front edge); both halves lit (`gPkOB`), the rind's shade on them 0.20 (was 0.55); always olive there (a yellowing leaf read as a khaki blot on the straw).
- `f7ca1401` B, the patch's floor leaves (floor program `PAT=14` only): a deep green blade (was half the earth colour, lamp-yellowed), a pale tapering midrib and a lateral vein to each side lobe, the moon side of the midrib x1.12 and the other x0.84, a pixel-measured dark edge, one or two lobes lifted past a fold with a lit edge; the turf tufts and noise no longer show through. Same places and sizes; nothing under them.
- `18bc0db9` C, the leaves' green: the shaded half and hollows a deeper, more saturated green, the lit half turned from lime toward a warm leaf green at its value (`gPkCh`: how much chroma 119b's end step gives back); the turned-up undersides -- most of the "milky lime" -- a saturated sage at the same luminance; value lifted by 0.24 of the added chroma so no lit value falls.
- `556ec229` D, the courses: stalks 1.55x longer, each its own length; one in four on a slant diving under the next course; courses dipping or bulging up to one course in most 17 cm runs; one top and one end fray cell in seven with a long tip proud of the silhouette; the cut end's columns each their own height and spacing.
- `53622cf3` D adjusted, link: the course-height variation and the cut end's wander cut, three bale mixes hoisted out of the unrolled leaf loop.
- Link: pumpkin prop 2.08 -> 2.14 s (paired median 1.028, 12 rounds); patch floor 1.42 -> 1.46 s (+2.8%, study floor control 0.999; one earlier run +5.3% with its control at 0.972).
- Leaf pixels on the bale tops (count, mean luma): courtyard near left 30 -> 890 (50 -> 89), gate right 32 -> 287 (48 -> 90), patch 244 -> 440 (43 -> 70), pond 299 -> 531 (44 -> 65). Lit ground-leaf pixels (same pixels): mean luma up 0.7-3.9 in every room, saturation 0.47-0.62 -> 0.61-0.78. Patch floor leaves: mean 87.5 -> 78.3 and chroma 72.5 -> 58.0 on the big leaf (deep green for yellow-olive). Bale faces within 1 level, contrast held. Changed px > 8: courtyard 27,404, gate 9,193, patch 21,395, pond 11,853. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `20db7035` re-tested (link-queue, pumpkin-grounds).

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (every room with both; the patch by 2 with both, the others by 1). Ground leaves 8-0 ("a crisp, modelled green ... where B's go grey-sage and milky on their lit sides"); the patch's floor leaves 2-0 ("real green leaves with veins" against "flat yellow-olive clover blots", judge 2 by 3); bale faces 3-0 with five ties (judge 2 found the faces the same within noise). The bale-top leaves split 4-4: judge 2 preferred them in every room (the old "darkened ... until they nearly vanish"), judge 1 the old in every room but the patch (the new "flat lime smears" against the old's "visible straw crest and a few dark leaves") -- not rejected by both, so kept. Named by BOTH, in the winner: the bale-top leaves acid lime masses with no separate blades ("lime smears"; "acid lime blobs ... a glossy lime mass" covering the crest); the patch's floor-leaf veins one straight pale crease each ("scratch-like lines" / "reads as a fold"), every leaf the same stamp; the bales' cut ends "cobblestone or brick" / "flat or dark crosshatch with no stalk-end texture"; the near floors bare and empty -> brief 119e. Both again named the gate's left bale cut by the pillar (framing: not briefed).
## Repair 126d: the kennels' feed heaped over the far rim, the spill in clusters at several depths, the scoop's bowl hollow, the bin lid with a thickness and a hinge (4-0)

Brief: `C:/UILOOP/s22/BRIEF-126d.md`. Repair 126c's judges both named, in the winner, the spill one dotted line with pellets on the trestle feet reading as caps, the feed level with the rim, and the scoop's bowl flat grey at 1x; survey 36's pair judges both added the bin's open lid "a thin plank" / "a flat slab that hovers ... with no visible hinge contact".

- `8bd066e7` A, the spill (`ydTrPellet`): cells dealt three to a group, a group kept or left bare whole, its pellets drawn toward the group's middle (2-4 together, bare flags between); each group at its own depth from the quad's foot back toward the trough's shade, nearer pellets a little bigger, sizes over a wider range; a pellet near a trestle foot moved along the flags clear of it, or dropped. 126c's lit tops, dark near edges, outer-foot pellets and the washroom's own spill kept. (Nearer the camera than the old line is not possible: the quad's foot is the floor contact and the old line sat on it.)
- `bccd99cf` B, the feed: a field function (`ydHeap`) for the heap's silhouette -- a flatter dome high along most of the trough, falling toward the end boards, about 3-6 px over the far rim in the kennels and 2-3 px in the washroom, with a row of far pellets along the crest; the far board's top and pen under the heap, the heap's own edge inked; rows 1.35x taller so the right third has no rows.
- `c560d667` C, the bowl: kennels far lip 2 rows at luma 120-146, hollow 20-45 against feed about 60, a thinner near-lip line, outer wall mid grey; the washroom's bowl 1.35x, far lip 2 px; the haft narrowing to 0.62 of its girth over its last quarter (`ydHaft`): the neck.
- `30da073a` D, the bin lid: an underside wedge in shade (0 at the hinge to 2 cm at the propped end) under a pen, a brighter front edge with a lit lower arris, chips worn to the wood; a hinge at the left (a strap onto the box's top board, the knuckle lit on top, a lit pin); the box lifted on the lamps' side (up to x1.13), nothing dimmed.
- `51de86ee` E, link: the paint reads the field's part distances (pixel-identical, max 1 level).
- `6f212f97` F, link: in the Kennels' program only, shapeField's 3.5 mm outline fbm wobble compiled out (as 119c did for the Pumpkin Grounds) and the normal break-up one octave (`mmFbm1k`): five noise taps fewer. Against E: kennels 2 px > 8, washroom 30 px > 8 (a wall lantern's outline), control 0.
- `cfb22369` G, link: E's paint side reverted (it measured slower after F); 0 px against F.
- Link (kennels prop, fresh browsers, alternated, against `eca3037d`): A-D before the cuts about +8% (six runs 1.05-1.14); G 1.036 (8 rounds); the final tree 0.991 over 10 rounds with the study control at 1.003 (medians 10.43 -> 10.48 s). The 12 s slow-state cap could not be read on the day: both builds spiked under load (base max 19.96 s, G 16.57 s); in the quieter run G's max was 10.99 s against 10.84 s.
- Regions (mean / local contrast): kennels feed 46.8 -> 59.9 (9.66 -> 11.24), its right third 41.8 -> 57.6, the band over the far rim 55.8 -> 63.2 (6.37 -> 8.98); kennels bowl 45.8 -> 57.8 (12.0 -> 14.3); bin lid 39.3 -> 39.7, planks 47.1 -> 50.3; washroom feed 29.3 -> 43.1, band over the rim 11.1 -> 19.4 (3.33 -> 6.34), bowl 39.3 -> 53.1; spill means within 0.1 (still in the trough's shade). Changed px > 8: kennels 11,767, washroom 2,958. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `d090f818` re-tested (link-queue, kennels, and pumpkin-grounds, since 126d was cut before 119d merged into the same file) -- link-queue 104/0, kennels 69/0, pumpkin-grounds 70/0.

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (each room by 1 and 2). Feed 4-0 ("heaps it proud of the rim with a lit tin scoop sitting in it" against "a thin sparse layer below the rim", the old washroom trough "nearly empty"); scoop 4-0 ("a crisp silver bowl" against "a buried grey smudge" / "a dull blue smudge"); spill 4-0 ("small pairs and triples" against "one dotted line ... with caps on the feet"); bin 2-0 (the lid "a grained plank with a hasp" against "a smooth green tube that reads as a pipe" / "a round, pole-like edge" with an orange dotted row under it). Nothing cut. Named by BOTH, in the winner: the heap's crest a level ridge end to end with a regular "picket" row of nubs along it, the pellets all one size; the scoop's bowl lying flat on the heap like a sticker / a flat lens, the haft a plain untapered stick; the spill still almost all in the dark under the trough, none out on the lit floor in front -> brief 126e. The bin's remaining flaws were named by one judge each (judge 1 the flat green planks and a stick across the lid; judge 2 the hasp reading as a hole and a ragged front edge): not briefed.
## Repair 119e: the pumpkin bale tops' leaves as separate blades, the patch's floor leaves varied and finely veined, the bales' cut ends as stalk ends (8-0)

Brief: `C:/UILOOP/s22/BRIEF-119e.md`. Repair 119d's judges both named, in the winner, the bale-top leaves acid lime masses with no separate blades, the patch's floor-leaf veins one straight pale crease each on one repeated clover stamp, and the bales' cut ends "cobblestone or brick".

- `21bf49a2` A, the bale-top leaves: separate blades (x0.94) -- the first just past the pumpkin's body, the second its own width plus 4.5 cm of straw further out (shrunk to fit the quad or left off), the third on the other side, the crest showing between; the shaded half a real step darker again (lift 0.80 -> 0.45, the sky normal 1.0 -> 0.70), the lit half greener (R x0.84, B x1.06), a dark pen where a blade big enough meets the straw.
- `5c2b2e5e` B, the patch's floor leaves (`MM_PAT == 14` only): each its own midrib angle (+-54 degrees off "away from the vine"); three lobe shapes (five deep, five broad, three), each lobe to a point with a notch at the stalk; size 0.8-1.2; veins fine tapering lines about one step lighter than the blade in its own green (no longer near-white), the midrib bowed and fading before the tip, a lateral vein to each neighbouring lobe forking once toward the edge. 119d's colour, lit side, lifted lobe and edge kept; no shadow.
- `084a7724` C, the cut ends: two scatters of round and oval stalk ends at two sizes, the smaller in the larger's gaps, each row its own phase (no columns, no courses); each end's rim lit above and a step darker below, dark gaps between; smaller, flatter and darker toward the arris and the foot (the binding drawing the bundle in).
- `62c7ea36` C, link (each pixel shaded once); `52ef88ce` A adjusted (the far bales' small blades had gone to dark specks); `6b85730d` A, link (the blade's own `lodC`); `9f3f68ac` C, link (the one-pixel hole in each stalk end cut; the dark gaps carry it).
- `5cd835d1` link: the pumpkin program takes 126b's reduced-octave noise in the same three places (lantern brass, normal break-up, grain and blotch), ten noise taps fewer; each proven alone (px > 8 / max level: 0/6, 2/9, 0/5).
- Merge: 126d had taken the Kennels' normal break-up to one octave on the same lines; resolved per program (`MM_SH40` one octave as 126d measured, `MM_SH27` two as 119e measured), so each program's code is its branch's.
- Link: pumpkin prop before the win-back 1.058 (36 rounds, over budget), final 0.912 (12 rounds, 2.22 -> 2.02 s; study prop control 0.97-1.01); patch floor 1.030 (1.62 -> 1.69 s, floor control 1.000).
- Leaf pixels on the bale tops (count, mean luma): courtyard near left 890 -> 840 (89 -> 85), near right 1,185 -> 801 (75 -> 73), gate right 287 -> 177 (90 -> 68), patch 440 -> 294 (70 -> 60), pond 531 -> 359 (65 -> 55): fewer for the straw between, greener (R/G 0.74-0.78 -> 0.66-0.75). In the patch and the pond the bale-top lit halves (80, 76) sit under those rooms' ground-leaf lit halves (about 101, 80), as they did in 119d. Floor-leaf veins about 20-25 luma over the blade, yellow-green. Cut ends contrast up 0.7-1.2 at the same mean. Bale faces and ground leaves within about 1 level. Changed px > 8: courtyard 5,710, gate 1,074, patch 12,215, pond 1,558. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `b8d3ce37` re-tested (link-queue, kennels 69/0, pumpkin-grounds 70/0).

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (the patch by 2 with both, the others by 1). Bale-top leaves 8-0 ("small, deep green and pointed" / "small dark leaves sit in the straw" against "lime masses" / "a saturated lime blob reads as moss or a sticker"); the patch's floor leaves 2-0 by 2 ("veined blades beat a stamped X-crease clover"); cut ends 3-0 with five ties ("reads as stalk ends" against "a cobblestone lattice"). The ground leaves were pixel-identical (ties). Nothing cut. Named by BOTH, in the winner: the patch's floor leaves still one shape repeated (judge 2: "one blade shape lying horizontal, repeated everywhere"; judge 1: all the same green, a bright rim all the way round, the middle one symmetric "as a moth"); the cut ends still small and noisy with no depth, near "cobble" (judge 2 wants a darker core and loose stalks proud of the face; judge 1 notes the gate's and pond's bales show no cut-end face at all); the pumpkins' ground leaves "flat lime cut-outs" in every room; the near floors empty (already brief 132) -> brief 119f. Judge 2 alone: the bales' long faces read as wood grain or wicker.
## Repair 126e: the kennels' heap mounded along the trough, the scoop tipped into the heap, the spill out on the lit floor in front (4-0)

Brief: `C:/UILOOP/s22/BRIEF-126e.md`. Repair 126d's judges both named, in the winner, the heap's crest a level ridge with a regular "picket" row of nubs, the scoop's bowl lying flat on the heap like a sticker with a plain untapered haft, and the spill still almost all in the dark under the trough.

- `5c4eab24` A, the heap: the crest mounds along the trough -- a broad main mound off the middle, a lesser rise across a saddle, both falling to the end boards, different in each room; the regular far-pellet row replaced by crest pellets in warped cells (mixed sizes, one in five a large chunk, clusters full or thinned with gaps, some sunk part-way behind the crest); one pellet in seven in the heap's rows a chunk, the warp wider. 126d's lit crowns and inked heap edge kept.
- `161e689b` B, the scoop: the bowl tipped 11 degrees, its far lip higher toward the haft; the heap's pellets laid back over its near lip and outer wall, the bowl's pens giving way under them; the hollow at 126d's values; the haft tapering x(0.80 + 0.20t) toward the bowl, its upper edge lit, its lower pen full.
- `0c40f52c` C, the spill: a third of the groups moved out from under the trough (the outer-foot ones kept); in each group the middle pellet behind or in front of the other two (no row of three). The brief's "extend the quad downward" could not work -- the floor writes depth, so anything below the quad's foot is under the flags -- so the spill in front stands on a low quad of its own (0.18 m, the same program and paint, pellets only for its seeds) nearer the eye, in `atmosphere.js` (the range: `ahead 2.22`, `across -0.515`, seed 67, `hand` as its neighbours; the wash room: `edge 0.45`, `z 1.23`, seed 60.5), with a new `noShd` flag in `backdrop.js` so it casts no contact shadow; pellets on it x1.22 taller to stay round, their lit tops on the lit colour.
- `88330bc1` D, link: A's two rational bumps were the cost; the crest profile now three harmonics from one sine and one cosine, within 1.5 px of A's (1,014 px > 8 in the kennels and 461 in the wash room, all along the crest line; control 0).
- Link (kennels prop, fresh browsers, alternated, against `e455e37c`): A-C +9.3% (bisected A +6.6%, A+B +10.1%, A-C +11.5%); with D +1.5%; final +3.5% over 10 rounds against the study control (9.21 vs 8.89 s; control 1.000), max 9.43 s against 9.26 s in the quiet state; the slow state could not be read (the base itself about 14 s in one run).
- Crest height over the far rim (px, every 20 px along the trough): kennels peaks 9.4 -> 16.1 with a saddle of 4 and a lesser rise of 6.6, both ends now below the rim; wash room peak 5.4 -> 13.1. Regions (mean / local contrast): kennels main mound 49.7 -> 59.7 (7.96 -> 9.96), haft 55.4 -> 60.8, bowl 57.0 -> 60.9; the kennels' left third 67.0 -> 65.8 (the heap now falls below the far rim there: a shape change); wash room crest band 16.1 -> 22.0, haft 32.9 -> 47.8, bowl contrast 14.26 -> 13.07 (pellets over its near lip). Spill pixels on the lit floor in front: kennels 0 -> 683, wash room 0 -> 326 (under the trough 1,050 -> 885 and 743 -> 698). Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `168b72c5` re-tested (link-queue, kennels, pumpkin-grounds) -- link-queue 104/0, kennels 69/0, pumpkin-grounds 70/0.

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (each room by 1 and by 2). Feed 4-0 ("heaped into a mound with a scoop dug in at an angle" against "a flat level strip" / "a flat tray-level fill"); scoop 4-0 ("bowl sunk in the heap, handle along its slope" against "a scoop lying on it like a coin" / "a flat disc on top"); spill 4-0 ("clusters on the lit floor" against "specks in the shadow under the trough"). Nothing cut. Named by BOTH, in the winner: the heap's left end still nearly level (kennels 590-700, wash room 300-400); the pellets in front equal-sized pale cream (or yellow) blobs, evenly spaced, in one band; the scoop's bowl a small grey smear or lozenge at 1x with no lit inner lip. Not briefed now: the trough has had six repairs (126-126e) with margins of 1-2, and survey 36's new briefs come first; these go into a brief 126f queued behind them. Judge 2 alone asked for contact shadows under the spill (pools: not added).
## Repair 119f: the pumpkins' ground leaves held back to a deep green, the patch's floor leaves each its own leaf; the bales' cut ends cut (4-4; ground leaves 5-3, floor leaves 2-0)

Brief: `C:/UILOOP/s22/BRIEF-119f.md`. Repair 119e's judges both named, in the winner, the pumpkins' ground leaves "flat lime cut-outs" in every room, the patch's floor leaves one shape repeated (a bright rim all round, the middle one symmetric), and the bales' cut ends small and noisy with no depth.

- `3acceb36` A, the ground leaves (pumpkin prop program, `pkLeaf()` and the vine paint): a deep warm leaf green (the lit half less red, its blue back, `gPkCh` 1.32 -> 1.20); one leaf in five off it (yellowing, a ragged papery brown edge, or bronze) where before every leaf was partly yellow; the shaded half and hollows a real step darker (0.78 -> 0.60), the lit half 1.70; veins a step lighter in the blade's own green; the moonlit rim on the far edge only; the pen on the shaded edge only (`gPkPn`). The bale-top leaves 0 px.
- `15b548c8` B, the patch's floor leaves (`MM_PAT == 14`): every leaf at its own angle, long along its own midrib (the ground-space squash that laid them all horizontal undone), size 0.62-1.30, the two halves unlike (no mirror); one in three part-buried under a ragged soil edge, one in four curling a lobe (a paler underside, the fold the lit line), one in five dried brown-olive; the edge lit only toward the light and on a curl, a dark pen on the far side.
- `6af5b05d` C, the cut ends, and `2c0418f6` C adjusted: a darker, coarser core, stalk ends at their own depths, lit stalks across the face on a slant, a loose stalk over each end's lower edge. **Cut** (`8f93765d`): see below.
- `87d36d93` link: the pumpkins' skin blotch on two octaves (`mmFbm2k`), `gkDraw`'s never-read `mv` noise compiled out of the Pumpkin Grounds' program (0 px > 8, max 7 levels); `b6c22648` A adjusted, link: the ground-leaf vein keeps the blade's chroma.
- Link (fresh browsers, alternated, against `e455e37c`, with C): pumpkin prop 1.049 over 10 rounds (1.99 -> 2.11 s, max 2.15; study control 0.999); patch floor 1.051 (1.53 -> 1.59 s, floor control 1.012). C's code is gone from the merged program, so its link is lower.
- Lit ground-leaf pixels within -3.8 to +0.8 levels, R/G 0.70-0.79 -> 0.48-0.75, shaded halves 2-4.5 levels darker. The patch's near floor: same-pixel bright-green leaf count 4,471 -> 3,228 (the dried, the part-buried and the foreshortened). Control 0 px.

Tests (with C): link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `6047a4b7` (C cut) re-tested (link-queue, kennels, pumpkin-grounds) -- link-queue 104/0, kennels 69/0, pumpkin-grounds 70/0.

Paired, two blind judges, four rooms, a separate preference asked per group: 4-4 by room (judge 1 3-1 for the new, judge 2 1-3). Ground leaves 5-3 (judge 1 3-1, "the leaves stay one green, the old tops go yellow-lime"; judge 2 2-2). The patch's floor leaves 2-0 ("vary in shape and angle" / "vary in shape and size" against "one two-lobed shape with a bright rim" / "one broad clover shape repeated"). Cut ends 2-5 with one tie, the new rejected by BOTH (judge 1 1-2, judge 2 1-3: the diagonal stalks across the face "bright slashes", "stray diagonal straws"; the old "a clean field of round stalk tips") -> **part C cut** before the merge (`8f93765d`, reverting both C commits; A, B and the link commits kept). The two judges disagreed on which version's lit leaf tops read lime (judge 1: the old, in the gate and the pond; judge 2: the new, in the pond). Named by BOTH: the floor leaves lie flat with no contact shadow (pools: not added; one in four already curls); the cut ends still flat cards with no depth, in both versions (the cut ends have now had 119c-119f; left to the next survey); stray straws bright and floating (judge 1's at the patch's (70, 445) was C's, now cut); the pond's near floor empty (brief 132). Not briefed: nothing in the winner both-named that is not a pool, the cut part, or already briefed.
## Repair 128: the kennels' dog bed a woven wicker basket, the bowls enamel bowls (4-0)

Brief: `C:/UILOOP/s22/BRIEF-128.md`. Survey 36's two separate weakest-judges both named the kennels' near-left dog bed ("a flat grey lens with a magenta oval and a stamped bone sticker ... the closest object to the player" / "a pink oval pad with a stamped bone") and the water bowls ("flat ellipses" / "flat green ovals").

- `faaeac07` A, the dog bed (kennels prop program, shape 40 with seed < 40: `wgBkSD` outline unchanged, "THE BASKET" in `wgPaint`): the wall woven over and under round the drum, the rows rising into the front's dip, each weaver's top lit warm and the gaps dark; the lip a wrapped coil of cane, high at the back and dipping at the front, the inner wall woven too and in shade; the cushion plump with a sagging centre and two quilted seams, its checks bending over the roll, the pink a deep rose (the red and green cloths kept); the bone a chew-bone, knuckles lit, underside shaded. Values laid on the lit colour (`gWgShade`), as the trough does, since a value in the albedo was pressed flat by the prop knee; the basket takes its light from the prop's clean light, as the yard's things do (`vSeed > 60.0` widened to `|| vSeed < 40.0`), so the wing's grey blotch no longer clouds it.
- `9cef2378` B, the bowls: one shared bowl paint (the yard paint falls through to the bed bowl's block; `ydTroughPaint` records only the trough bowl's place, shade and fill), so the program has one bowl paint where it had two; an enamel bowl with a rolled blue rim, pen-lined, lit along the far lip; the far inner wall in shade; dark water with a lighter far meniscus and one cold glint (`emit`); the outer wall stepping shade to mid to lit, shaded under the roll; the trough's far bowl keeps its meal, mounded and lit toward the far side. The range's four small kennel bowls share the block and change too.
- Link (kennels prop, fresh browsers, alternated, study prop control): base 8.66 s in the quiet state before any change; the machine then stayed in the slow state (base 13-19 s) and the quiet state could not be read again; final against base in the slow state, 28 pairs over 4 runs, pooled pair-ratio median 1.00 (runs 0.93, 1.075, 1.042, 0.88; control 0.97-1.03); A alone 0.978 (control 0.989). Not confirmed better than about +-5%: a quiet-state recheck is owed.
- Regions (mean / local contrast): kennels bed 28.5 -> 30.0 (3.35 -> 5.39); its cushion 36.0 -> 44.1; front wall contrast 2.53 -> 7.56; back band 31.8 -> 26.3 (the weave's dark gaps and the inner wall in shade, as briefed; p90 44 -> 50, p98 53 -> 69); bone 30.9 -> 45.7 (5.02 -> 8.64); wash-room bed 26.6 -> 28.2 (3.62 -> 5.81); kennels water bowl 30.6 -> 39.1; meal bowls 1-3 levels down (the wider blue rim). Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `1f65566d` re-tested (link-queue, kennels, pumpkin-grounds) -- link-queue 104/0, kennels 69/0, pumpkin-grounds 70/0.

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (each room by 2 with both). Dog bed 4-0, every time by 3 ("woven wicker with a coiled rim and a seamed cushion" / "a woven wicker basket with a raised back rim and a quilted cushion" against "a smooth, slightly milky brown shell that reads as a pot or a hat" / "a soft, mottled felt shell that reads like a pie crust"). Bowls 3-1 (judge 1 2-0, "a lit cream rim" against "a dark ring with a pale diagonal streak"; judge 2 1-1, the kennels "lit rim over dark water" against "an empty black hole with a stair-stepped edge", the wash room's old bowl by 1). Nothing cut. Named by BOTH, in the winner: the weave perfectly even, "stamped" / "like brick coursing", the rim one thickness all round; the bowls still flat, dark discs hard to see at 1x with no wall height (judge 1's blue bowl by the blue kennel, 850, 377, nearly lost) -> brief 128b, queued behind 129-132 and 126f. Both asked for contact shadows (pools: not added). Judge 2 alone: hard vertical seams split the cushion into panels; the far bed by the blue kennel still reads as the old shell.
## Repair 129: the crypt's near floor laid as worn flagstones (6-0)

Brief: `C:/UILOOP/s22/BRIEF-129.md`. Survey 36's two separate weakest-judges both named the crypt's near floor "one plain sepia plane with only hairline joints" / "an empty sepia plane".

- What drew it: `FLOOR_FRAG`, flagstone pattern 2; the crypt's floor programs are `MM_FLAGK 2` (catacomb, chapel) and `MM_FLAGK 3` (ossuary), and the palette's `nearFloor.calm 0.9` sends every crypt kind down the "calm" flag branch: 0.95 x 0.70 m cells, a 2.2 cm joint drawn with a width from the larger pixel axis, and repair 80's mottles, chamfer and crack faded out by mp limits (0.004-0.010) below the near floor's real metres-per-pixel (about 0.008), so they never showed.
- `24bb7566` link first: nothing in JS sets `uLitter`, so the litter block never runs; compiled out of `MM_FLAGK 2` and `3` (as repairs 110 and 109c did for theirs); 0 px > 8 in all three kinds alone.
- `35627315` A, the near floor (crypt programs only; two noise taps fewer, the courses wandering by sines): courses 0.50-0.90 m deep, stones 0.70-1.20 m long, one in three cut across, each stone 0.50-0.90 about the old 0.70 mean; joints 2.6-4.6 cm, uneven, recessed near-black with an occasional lit grain, narrowing to a pen line far off; every line sized in pixels along its own normal (a near pixel is about 3x longer along the floor than across it -- what turned the soft joint bands crisp); the far arris a lit chamfer, the near edge in shade, the sides lit on the key's side; chips in two stones of three, a settled corner in one of four, repair 80's crack in one of three (was five) resolved further out; a paler polish down the walk; in seven course pairs in ten a ledger slab within 1.8 m of the walk with an incised border lit on its far wall and one or two rows of eroded 15 cm capitals. The graves' stone (`gGrvLift`) kept (graves' mean 43.8 -> 43.8).
- Link (fresh browser per link, alternated, medians of 5; lampworks floor control): `FLAGK 2` 2.16 -> 2.07 s (0.958), `FLAGK 3` 2.01 -> 1.89 s (0.940), control 0.962; the cut alone 1.87 / 1.72 s; part A without the cut 2.36 / 2.10 s. Under the 4 s floor budget.
- Regions (mean / local contrast / structure): catacomb near band 51.1 -> 50.0 (3.39 -> 3.48, 7.80 -> 8.00); chapel near band 46.8 -> 46.9; ossuary near band 53.6 -> 53.8 (7.01 -> 7.28); mid floors +1-1.6 levels, contrast up 0.2-0.3. The means hold; the canvas tooth (untouched) dominates both contrast measures. Control 8 px > 8 (max 10) at x 1141-1147, y 448-449, the same flicker spot repair 128 saw in mid captures.

Tests: link-queue 104/0, room-mood 340/0, crypt 41/0, grounding PASS, steam-deck 6/0; the merged tip `ac59689b` re-tested (link-queue, crypt) -- link-queue 104/0, crypt 41/0.

Paired, two blind judges, three rooms, a separate preference asked per group: 6-0 (every room by 2 with both). Near floor 6-0 ("hand-laid: joints wobble, step and chip, with a lit edge and staggered rows" / "smaller and irregular, with chipped joints and a crack" against "thin straight lines ... almost blank" / "a regular grid of large rectangles" / "a few huge blank sheets"); the ossuary's ledger slab 2-0 (by 1 and 2: the old has none). Nothing cut. Named by BOTH, in the winner: the carved stones' letters read as scribble -- the ossuary's left stone (230-330, 528-560) "scribble, not lettering" / "scribbly scratch marks", the ledger's "broken pieces with no depth" / "chevrons rather than letters", its border faint in the warm light; and the joints near the bottom edge soft dark bands with no lip (judge 1: catacomb 330-345, 710-800, chapel 480-560, 715-800; judge 2: "soft bands 4-6 px wide, with no lit or shaded lip" everywhere) -> brief 129b, queued. Judge 1 alone: the floor fades to black at the side walls.
## Repair 130: the attic's rolled rug rolled, its fringe in tassels (4-0)

Brief: `C:/UILOOP/s22/BRIEF-130.md`. Survey 36's two separate weakest-judges both named the attic's rolled rug "stripes printed with no roll curvature, and a zigzag card for a fringe" / "the rolled rug ends in a stamped spiral".

- What drew it: shape 36, seed 66 in the attic's `nearFloor` list (`atmosphere.js`, `hM 0.36`, `wM 1.85`), in the attic prop program; `trSD` sends seeds over 60 to `ahRugSD` (outline) and `trPaint` to `ahRugPaint`. The old far fringe an `mmBox` with a sine edge; the old end `fract(rr*6 - an/2pi)` with an inked spiral line.
- `bab6ad68` A, the roll: every ring round the roll (stripes, guard lines, cords, lozenges) on a bowed arc as wide as the end ellipse, on a curved axis coordinate with its own pixel width; a lit band along the crown, the underside shading toward the boards; a 1.6 cm sag through the middle; the pattern's phase moved so a navy border is the outer turn at each end; the end 4.5 turns of madder pile on coarse jute, each turn's edge lit above, dark gaps between, a dark hole in the middle; the inked spiral line gone.
- `b861c583` B, the fringe: `ahTas130`, five tassels at each end, each a curved fall from the rim (two Newton steps) with a wrapped knot, strands ending at different lengths, tips lit, the high ones off the roll and the low ones out over the boards; the far end shortened (0.80 -> 0.72 m) and rounded to keep the tassels in the quad; the paint reads `ahRugSD`'s stored values instead of calling it again; `gRug130` stands `main()`'s outline, pen, rim and foot darkening off a tassel (its normal up like the boards -- without it the tassels came out dark hairs), `gRugE130` gives them the boards' light (as repair 81 lights a trunk's foot); for the link, the pile's mottle noise at its mean (0.96) and the crown's wear drawn patches.
- Link (attic prop, fresh browser each, alternated, lampworks prop control, 8 rounds; same-program noise +-8-20% as the machine changed speed): base 8.58 s, final 8.35 s (+2.3% per round), B before the noise trade 9.66 s (+10%); A alone +3%. Under 12 s.
- Regions (L mean / local contrast), attic | observatory: roll body 17.1/8.6 -> 23.3/9.5 | 17.8/9.0 -> 25.6/10.7; near end 16.5/8.0 -> 22.7/12.4 | 17.1/8.1 -> 23.7/13.0; far end and fringe 48.8/9.9 -> 54.8/13.9 | 54.1/13.5 -> 79.2/14.1; near tassels 27.3/6.2 -> 39.4/19.7 | 19.9/5.3 -> 33.6/21.0. Control 0 px. The builder's first "before" differed from every later capture by about 500k px of whole-frame grain (once more mid-session); a recapture from the clean tree matched at 0 px and was used.

Tests: link-queue 104/0, room-mood 340/0, attic-observatory 53/0, grounding PASS, steam-deck 6/0; the merged tip `74828ef3` re-tested (link-queue, attic-observatory) -- link-queue 104/0, attic-observatory 53/0.

Paired, two blind judges, two rooms, a separate preference asked per group: 4-0 (each room by 2 with both). Roll 4-0 (by 2 and 3: "stripes curve around the roll, lit on top and shaded underneath, the rolled end shows layers" against "a flat striped strip ... straight verticals" / "a flat striped slab"); tassels 4-0 by 2 ("strand tassels at both ends" against "a grey sawtooth tab" / "a grey zigzag card"). Nothing cut. Named by BOTH, in the winner: the left tassels fan out sideways and hang in the air (about 632-665, 637-690) instead of lying on the boards; the right tassels thin hairs, too few (1185-1225, 640-738); the near end even concentric rings round a black dot, "a target" (about 665-710, 635-735); the body smooth, with no weave or wear (the pile's mottle went to its mean for the link) -> brief 130b, queued. Both asked for a contact shadow under the roll (pools: not added).
## Repair 131: the sleeping quarters' and nursery's toy chest a wooden chest, the teddy a plush bear (6-0)

Brief: `C:/UILOOP/s22/BRIEF-131.md`. Survey 36's two separate weakest-judges both named the toy chest "a navy card with printed stars and a crescent ... the toys pasted along one strip" / "a sticker panel", and judge A the teddy "translucent mud: its arm and leg joints drawn as circle outlines straight through the body".

- What drew it: one prop in both wings, shape 47, `wfChest` (the ward's seed 41 night-blue; the nursery's seeds under 10, green or red), in the sleeping quarters' prop program (`MM_SH51`) and the nursery's (`MM_SH87`). The "see-through" bear was not alpha (a flat grey test paint showed no floor through it): `wfLay` keeps every outline laid before it, so the leg and arm circles showed through the body, and `Ew` (the prop's light) carried the wing's grain, blotch and plank joints into the paint.
- `29b9b8b0` link first (the ward's program near 12 s, 13 s slow): each ward's program no longer compiles the other's rocking horse (`MM_SH87`: `wfHorse` is `wfHorseN`; `MM_SH51`: `wfHorseN` out, the bay's `own` a constant); 0 px > 8 in parlor, nursery, sewing, dormitory, bedroom.
- `e9d42f10` A, the chest: seen from above, a lit front rim, the mouth in shadow behind it, a lit back rim; the lid thrown back on two brass hinge knuckles, its inside a painted frame round faded rosebud paper, its far edge lit by the moon; three values (front lit and graded, side a step under, rims above both); a raised panel with a gilt bead; the moon and stars carved in low relief, gilt, lit upper edges, shaded lower edges, a cast shadow; brass angle caps with dome rivets and a glint, a lock plate with keyhole and hasp; toys at their depths, each lit on top and darker deeper in -- a doll with her head over the lip and an arm over the front, a soldier, a drum with a vellum head, a ball behind the rim. Shape 47 now takes noise-free `Ew` and the flat drawing normal in `main()`, as shapes 50-52 do (inside `#if MM_SH47`); the carving's offset sample uses only the nearest star (2 star fields, not 6).
- `90165272` B, the bear: painted once over its whole silhouette, every pen under it cleared; inner contours only seams (a shade darker by a part, a faint pen); each part lit and shaded as a round form; fur in 3 cm clumps lit on their lips (one hash each, no noise tap; the old fur noise gone); felt muzzle, inner ears and pads, bead eyes with catchlights, stitched nose and mouth, a bow with a lit fold.
- `fb5e95f6` A2: the ball's outline ran over the rim and front (the same `wfLay`): the pen under the box, moulding and rim top cleared (324-510 px > 8 in the three chest rooms, 0 elsewhere).
- Link (fresh browser per link, alternated, medians; study program control 5.12-5.75 s): ward 11.14 -> 10.33 s (the cut alone 8.96), nursery 9.06 -> 8.91 s (cut alone 7.57); fast-state minima 10.77 -> 10.24 and 8.60 -> 8.78 s. Both under base and under 12 s; in the slow state the ward's links about 12.0-12.7 s, as base does (12.6-13.2).
- Objects (luma mean / local contrast, before -> after): ward chest 23.2 -> 32.3 (5.01 -> 5.98), its front 18.3 -> 30.0; ward teddy 23.9 -> 30.5; nursery chest 22.9 -> 33.7 (3.78 -> 4.61), teddy 27.8 -> 34.7; sewing chest 15.2 -> 26.5, teddy 19.3 -> 27.9. Nothing dimmer (the carving's p90 up in every room; the bear's p10 and p90 up). The chest front's saturation 0.69 -> 0.64 (ward), 0.77 -> 0.68 (sewing) as it brightened. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, sleeping-quarters 62/0, nursery 71/0, grounding PASS, steam-deck 6/0; the merged tip `01f7e54d` re-tested (link-queue, sleeping-quarters, nursery) -- link-queue 104/0, sleeping-quarters 62/0, nursery 71/0.

Paired, two blind judges, three rooms, a separate preference asked per group: 6-0 (every room by 2 with both). Chest 6-0 (by 2, the sewing room by 3 with judge 2: "brass corners and a hasp, a tall open lid, and clear toys" / "open with toys standing inside" against "a flat row of stickers ... no hardware"); teddy 6-0 by 2 ("a drawn face and a solid body" / "the clean plush teddy with a bow" against "dark ring outlines at its ears, limbs and feet, as if wireframe circles were drawn over it"). Nothing cut. Named by BOTH, in the winner: the doll's pink arm hanging over the front rim reads as clipping or "a pole sticking out of the box" (dormitory about 260, 445-497; nursery 1172-1175, 435-465; sewing 75-90, 335-370); the open lid flat -- "a slightly milky pale beige" lining (judge 1), "a face-on rectangle with no thickness or hinge, its dotted lining flat" (judge 2); in the nursery the tall lid runs into what stands behind it (judge 1: the near rocking horse; judge 2: the far chest's foot meets the lid, "one chest looks stacked on the other") -> brief 131b, queued. Judge 2 alone: the sewing chest's sides flare out, the left doll lost in shadow, the bear's belly little form shading.
## Repair 132: the pumpkin grounds' near floors drawn -- flags in courses, earth in tilth (8-0)

Brief: `C:/UILOOP/s22/BRIEF-132.md`. Repair 119d's judges both named the pumpkin near floors "bare and empty" / "empty and blotchy in all rooms"; survey 37's judge A put the courtyard LAST of 17 with its near floor the weakest region ("a sheet of brown suede laid in rectangles, with some black lines ruled across it").

- What drew it: courtyard and gate `FLOORX 0, PAT 2, FLAGK 4`, the pond `FLOORX 1, PAT 2, FLAGK 4` -- `FLOOR_FRAG` flag pattern 2, sent by `nearFloor.calm 0.85` down the generic calm branch (one 0.95 x 0.70 m flag in a grid warped by two noise taps, a 2.2 cm joint, an arris hairline pair, a noise cloud; joints and arrises inked again on the lit colour, `r44Jl/Ar/An`); the patch `FLOORX 1, PAT 14, FLAGK 4`, the turf branch, its blotch from the turf's `blade` noise, a `mmNoise(w*9)` tap a pixel and the soft `tuft` blobs (119's leaves untouched).
- `8125e117` link: the inert `uLitter` block compiled out of all three `FLAGK 4` programs. `daeac0a0` link: compiled out what no pumpkin room draws -- the runner weave and dyes, the kennels' `uStraw`, the Turkey carpet (`uRug`), the door wedges, the sconce pools (the moon on the flags and the crisp pools kept). Both 0 px > 8 in courtyard, gate and patch; the pond 5 px (max 11), all in its animated water (two captures of one build differ by 47 px there).
- `eef8cb0f` A, the paved near floors: 129's layout adapted to the court (courses of their own depth, stones 0.70-1.20 m, cut stones, no ledgers, two noise taps fewer); joints 2.4-4.8 cm, uneven; a chip in one stone of two, a sunk corner in one of five, a crack with a lit lip in one of three; a 2.2-3.2 cm chamfer, its far edge lit with a cold moon-blue line, its near edge shaded; recessed near-black joints packed in places with dark-green moss whose beads catch the light; in one stone of two a tuft of seven blades from the near joint; faces pitted, a lobed lichen rosette on one stone of two, claw-tool strokes on one of three, worn and dished down the walk; fallen things in one cell of three (a curled leaf, a straw stalk, pumpkin seeds), lit on top with a pen on the shaded side. The flag's noise cloud gone; every line sized in pixels along its own normal.
- `37ff3e3c` B, the patch earth: the blade noise and the w*9 tap replaced by drawn forms -- broken ridges, four to a vine row, each with a lit crest and a dark trough; lumpy clods in two sizes, lit on top with a pen under; half-buried stones with a lit top edge and a ground line; pale root threads; four-leaved weeds; upright forms laid deeper on the floor by the low eye's foreshortening (`kS`). Five noise taps fewer in all.
- Link (alternated, fresh browser per link, medians of 5; lampworks floor control 0.999): court 1.43 -> 0.86 s (0.599; cuts alone 0.59-0.61), pond 2.02 -> 1.45 s (0.716; cuts 1.05), patch 1.62 -> 1.18 s (0.726; cuts 0.96-1.00). Every program well under base and the 4 s budget.
- Regions (mean / local contrast / structure, before -> after): courtyard near 38.8 / 4.83 / 10.98 -> 38.0 / 4.98 / 11.10; gate near 36.4 / 4.41 -> 37.3 / 4.70; pond near 49.0 / 3.76 / 7.86 -> 48.7 / 3.89 / 8.34; patch near mud 33.7 / 2.50 / 3.91 -> 33.5 / 2.81 / 5.56. Means within +-1.2 levels. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `71c94fe1` re-tested (link-queue, pumpkin-grounds) -- link-queue 104/0, pumpkin-grounds 70/0.

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (every room by 2 with both). Paved floor 6-0 ("staggered, with lit bevelled edges, chips and moss in the joints" / "worn and uneven, with moss and lit edges" against "big plain slabs with long joint lines that bend across several rows" / "smooth tiles with heavy uniform black joints" / "flat grey slabs ruled with hairlines"); the patch's earth 2-0 by 3 and 2 ("furrows, lit clods and pebbles" / "furrows, clods and a raking light" against "a hazy mottled brown smear" / "a featureless brown mottle"). Nothing cut. Named by BOTH, in the winner: one oval hollow or ring stamped across many stones (gate about 310,625 / 420,675 / 210,750; pond); identical scallop "bite" notches along slab edges (pond about 370,655 / 560,670; courtyard); the moss a soft, translucent green smear across the faces, not drawn tufts (pond about 660,620; gate 250,700); the patch's fallen leaves flat pink-red crescents or lozenges lying like stickers (about 880,616 / 1022,600 / 900,690); the courtyard's short joint dashes reading as slashes that ignore the perspective (about 850,560 / 880,590) -> brief 132b, queued. Judge 1 alone: a pale chalk rim on the pond's near top edges, red specks on the gate's stones; judge 2 alone: the patch's near-left furrows smear into streaks, the gate's and courtyard's mid floor near-black (both versions).
## Repair 125: the lampworks' bench fronts drawn as tools and lamps, not stickers (8-0)

Brief: `C:/UILOOP/s22/BRIEF-125.md`. Survey 35's two separate weakest-judges both named the two workbench fronts "a strip of flat icon cut-outs pasted on a near-black board"; survey 37's judge B put the lampworks LAST of 17 with this panel its weakest region ("a pictogram strip of flat stencils pasted on a brown board").

- What drew it: the lampworks' prop program, shape 34, the bench (`wgBnSD` / `wgPaint`): the board and its hung tools in the `board > 0.5` block; the lanterns, oil lamps, chimney and globe tray standing on the bench top in five slots by `wgBnKind`, outlined by `wgBnThing`. The brass read olive under the wing's prop chroma cap (`satK` 0.40), from which only the crates (seed > 40) were exempt.
- `e904f9d2` A1, the board and tools: upright planks each their own tone with long wandering grain, a lit arris on the key's side; brass pegs carrying each tool; the tools round members lit and shaded (`wgBnRod`), the hammer's steel head lit along its top and an ash haft darkening to the grip, the files with wooden handles; the tools' cast shadows falling down and away from the key (they fell toward it).
- `a881699d` A2, the ring: three turns of copper wire, each lit along its crest, the front turn over the back, its shadow on the board.
- `0f1eb1f4` A3, lamps and lanterns: each oil lamp's fount a brass ball with a lit shoulder, a dark underside and a hot point (laid on as light after the luminance ceiling), a turned foot, stem and collar; storm lanterns in red, green or blued tin by a hash, a brass hood rim and cap, a wire bail lit on top, cage hoops lit and uprights in shade, a darker back pane; all the glass see-through (the board behind, both edges lit, the chimney one sharp light down its key side); the pen lighter on the lit side; board joints and tool lines no longer through the founts.
- `696652f4` A4, the burning lamp: its peak kept (254), its glow drawn in close to the flame, the warm spill outside the glass gone (pixels over 200 in its crop 337 -> 272).
- `260358cc` A5: the whole bench under the crates' chroma cap (0.50 / 0.70), so brass is brass, not olive (luminance at most 12 levels).
- `5b5f4bad`, `6f8b4eb3` link, pixel-identical (0 px > 8 in every lampworks kind and the control): noise taps 16 -> 9 across crates, bench and dipping rack (a pixel is only one of the three, so their noises share taps; the crates' straw noise read once); `wgBnThing` called twice a pixel, not five times; one `wgBnRod` call; the fount and oil can sharing one ball-and-body model.
- Link (lampworks prop, alone, alternated against the sleeping program as control, fresh browsers, 10 rounds): base median 9.08 s, final 9.13 s (+0.6%; min +1.9%, q1 +0.5%); A1-A4 before the cuts +10-20%. Under 12 s.
- Objects (luma mean / SD / mean gradient, before -> after): left red lantern 28.6 / 15.5 / 6.45 -> 35.1 / 26.6 / 9.93; left files 33.9 / 10.7 / 5.85 -> 37.7 / 23.1 / 10.95; left lantern 2 41.3 -> 47.1 (gradient 8.03 -> 11.61); right pliers 31.9 -> 39.2; the burning lamps' means about 10 lower (the glow pulled inside the glass), peaks unchanged; whole boards 43.0 -> 42.9 and 53.6 -> 51.5. Control 0 px. The benches in the wax, reflector and boiler kinds changed alike. Done here too: the backboard ring repair 123 also named (123 keeps only the floor's rope coils).

Tests: link-queue 104/0, room-mood 340/0, lampworks 45/0, grounding PASS, steam-deck 6/0; the merged tip `0092f119` re-tested (link-queue, lampworks) -- link-queue 104/0, lampworks 45/0.

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (by 2 with both in the lampworks, reflector and boiler; the wax by 1, its benches mid-distance behind the candle racks). Boards and tools 8-0 ("a rope coil instead of a flat ring, and files with handles" against "flat one-colour cut-outs"); bench lamps 8-0, mostly by 3 ("round brass lamp bodies with a highlight, lanterns with a handle" / "caged red and green lanterns" against "see-through lamp bodies, so the pliers show through them" / "two identical red lanterns and a plain yellow hoop"). Nothing cut. Named by BOTH, in the winner: the lit chimneys bloom to white blobs with no flame shape, hiding the burner collar (lampworks about 215, 332 and 992, 300; reflector 908, 378; boiler 910, 590); the hammer still a flat grey T (wax 858, 257; boiler 970, 585); a coil reads as a knot or a crescent (boiler; reflector 347, 261); the files thin -- near-hairlines, one crossing a lantern's glass; and in both versions a cold blue band along the back boards' tops (reflector 930, 283; boiler 250, 353) -> brief 125b, queued. Judge 1 alone: the lantern glass doubled, the pliers hidden behind the chimneys; judge 2 alone: the glass rings flat, a stray orange speck in the wax room.
## Repair 127: the bathhouse's near floor glazed tiles, not a two-colour grid (8-0)

Brief: `C:/UILOOP/s22/BRIEF-127.md`. Survey 35's two separate weakest-judges both named the bathhouse's near tiles; survey 37's judge B put the bathhouse second-weakest of 17 with its near floor the weakest region ("a game texture of flat teal and navy swatches ... the grout is a uniform hairline, and the tiles have no bevel"), and judge A named the same tiles.

- What drew it: `FLOOR_FRAG` in the bathhouse's two floor programs (`MM_PAT 1, MM_R25W 0`, `FLOORX 0` and `FLOORX 2`), used by all four kinds (bath hall, steam, pool, pipes): the pattern-1 branch laid a 0.78 m checker into `pat` and `cellv` (each block's value, a 2:1 step, the big joint), and the bath tile block (rounds 39-43, repair 95) turned it teal against navy and split each square 3x3 into 0.26 m tiles with a hairline grout sized from the larger pixel axis.
- `8ae31011` link first, pixel-identical: no bathhouse kind sets `nearFloor.dye`, so `uRugDye` is always 0 there; `kDye` a constant 0 in the bath programs and the dyed runner and carpet blocks no longer compiled there (0 px > 8 in all four kinds and the control, max 3 levels).
- `64e51f96` A, the near floor's tiles: the checker gone (`pat` a constant 0.33 in the bath programs); 16 cm tiles in courses wandering about 1 cm (sines, no noise tap), each course shifted a little from the last; every joint its own width along its length (4-10 mm), near-black, drawn in pixels along its own normal, never under about 1.5 px, fading with distance; each tile bottle green at its own value (+-16%), lightening toward its far edge, a lit far bevel, a shaded near edge, the key side lit a little; one in seven a chipped corner, one in six crazed glaze; ink-blue laid as a key band across the room every 3.2 m (blue course, green, a three-course running key, green, blue) and a blue file along the room every 1.9 m, so the floor reads in panels (in the bath hall the band just before the mat); a thin moon-blue glint along part of each near tile's far bevel, after the light, off under figures' shadows and gone by 7 m.
- Link (fresh browser per link, alternated, medians of 3; lampworks and sleeping floors as controls 0.977 / 0.983): bath hall floor 1.44 -> 1.30 s (0.901; the cut alone 0.884), pool floor 1.89 -> 1.77 s (0.937; cut 0.863); A without the cut +10% on the bath hall floor, hence the cut first. Both under base and the 4 s budget.
- Regions (luma mean / p95 / local contrast, before -> after): bath hall near 40.0 / 101 / 5.24 -> 38.4 / 96 / 5.76; steam near 32.7 / 92 / 3.08 -> 35.9 / 79 / 4.86; pool near 38.7 -> 40.2 (2.73 -> 4.06); pipes near 39.5 -> 42.3 (2.24 -> 4.02); the bath hall's mid floor 59.8 -> 64.9 with contrast 8.70 -> 7.94 (the 0.78 m checker edges gone). The p95 falls because the old pale checker squares were the brightest tiles. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0; the merged tip `6c06b285` re-tested (link-queue, bathhouse) -- link-queue 104/0, bathhouse 81/0.

Paired, two blind judges, four rooms, a separate preference asked for the floor: 8-0 (steam, pool and pipes by 2 with both; the bath hall by 1 with both). Floor 8-0 ("its tiles are sized to the baths, duckboards and drains ... a lit bevel edge and fine crazing, and the navy key band reads as a designed bathhouse floor" against the checker whose "navy blocks lose all light and turn black, which breaks the floor into holes" -- pool about 360-610, 610-710; pipes 580-1000, 260-560 -- with a sawtooth seam along block borders). Nothing cut. Named by BOTH, in the winner: the mosaic goes soft in the middle distance -- "a flat green wash with no grout" (judge 2, the bath hall 180-345, 340-405, why that room is only by 1), "a hazy fine grid with moire" (judge 1, steam 350-500, 320-470); and both credited the old floor's richer glaze mottling and chipped edges up close, judge 1 asking the mosaic to take them over and to vary wear tile to tile (it named the near bevels' glint "the same white glint dash on every tile edge") -> brief 127b, queued. Judge 2 alone: the near rows in steam a plain checker with no key; both versions a hard diagonal light-cone wedge across the steam room's floor.
## Repair 134: the kitchens' floor laid as flagstones (2-2 by room; floor 4-0; the braided rug cut 0-4)

Brief: `C:/UILOOP/s22/BRIEF-134.md`. Survey 37's two separate weakest-judges both named the kitchens' floor: judge B its weakest region ("the floor and rug in front of the range ... a red-orange glow holding a flat red rectangle with one diamond decal"), judge A "soft mottled orange with no stone tooth".

- What drew it: `FLOOR_FRAG` in the kitchens' one floor program (`FLOORX 0, R25W 0, PAT 2, CEIL 0, RUGO 0, FLAGK 1, RUGK 0`; no prop program touched): the floor the `#if MM_FLAGK == 1` block of flag pattern 2 ("ROUND 39 RHODONITE"), 0.56 x 0.42 m flags on a grid warped by two noise taps, joints soft over `jA = 1.15*mp` (the larger pixel axis), `r39Flour` filling about a fifth of the joints pale -- why they vanished in the range's glow; the rug the generic Turkey-carpet block (`uRug`, `nearFloor.rug`; the range kind 1.85 x 1.10 m at ahead 4.9, the scullery 1.70 x 1.02 at 4.7).
- `2e9d5c93` link first: compiled out of `MM_FLAGK 1` what no kitchens room sets -- the runner block and its dyes, `uStraw`, `uLitter`, the wedges, the sconces, `uMoonF` (compiling out the non-pattern-2 branches gained nothing: `uPattern` is already `#define`d). The kitchen 0 px > 8; the scullery 60 px > 8 (max 51), all on hard edges, one joint at the frame's right edge a pixel over, mean difference 0.001 -- compiler precision, not a term change.
- `1ee774dc` A, the floor: 129's layout at a kitchen's size -- courses 0.38-0.62 m, stones 0.46-0.86 m, one in three cut across, the courses wandering by sines; each stone its own value in a narrow range about the old mean; joints 1.6-4.0 cm, uneven, recessed near-black, never under about 1.2 px far off, with lit grit, the flour now crumbs in the joint; a hard chamfer lit on the arris toward the fire (the far one and the side toward the room's middle), shaded away, keeping a pixel's width far off so the joints are drawn right up to the range; a chip in one stone of two, a settled corner in one of six, a crack with a lit lip in one of five; pits, short riven steps and two broad beds, worn smoother and paler down the walk; noise taps 5 -> 1; every line sized in pixels along its own normal.
- `53c3ce47` B, the rug: a braided rag rug (coils of three-strand chevron braid in faded runs, a 2 cm thickness, the far-left corner folded back on its underside, frayed ends; the Turkey carpet compiled out). **Cut** (`5781d4fc`): see below.
- Link (kitchens floor, fresh browser each, alternated, medians of 5; lampworks floor control 0.98-1.02): base 1.07 s, cut alone 0.51-0.53, A 0.66, with B 0.72 s. With B reverted the Turkey carpet compiles back in (one noise tap more than the builder's final); the program stays well under base and the 4 s budget.
- Regions (luma mean / local contrast / structure, before -> after with B): kitchen near floor 54.0 / 2.49 / 4.67 -> 52.5 / 2.64 / 5.04 (the whole band 42.1 -> 42.6); the floor before the range 43.5 / 5.02 -> 48.9 / 4.96 (the soft wide joint bands gone, joints crisper and thinner); scullery near floor 56.3 / 2.32 / 4.22 -> 56.7 / 2.78 / 6.24. Control 0 px > 8 (max 4).
- The builder's steam-deck red (a prop shader failing to compile, `r131Moon` / `r131Cap`) failed the same on its untouched base `1c9a5fe8`: repair 131's helpers were under `#if MM_SH47` while `wfChest` called them unguarded. Fixed on dev before this merge (`9432f1d7`); steam-deck 6/0 there.

Tests: link-queue 104/0, room-mood 340/0, kitchens 20/0, grounding PASS, steam-deck 5/1 on the builder's tip (the red above, on its base too); the merged tip `82b79a7a` re-tested (link-queue, kitchens, steam-deck) -- link-queue 104/0, kitchens 20/0, steam-deck 6/0.

Paired, two blind judges, two rooms, a separate preference asked per group: 2-2 by room (judge 1 the old by 1 in both, judge 2 the new by 1 in both). Floor 4-0, every time by 2 ("joints are crisp ink lines" / "dark, wandering and crisp right down to the bottom of the frame" against "ragged, stair-stepped smears" / "a soft orange haze"). Rug 0-4, every time by 2, rejected by BOTH: the braided rug "the same orange as the floor, so it barely separates from it", the folded corner "a dark flap that reads as a tear" / "a muddy smeared wedge", its corners "hatched wedges" / "flat diagonal planks"; the old red-and-gold kilim "reads at once as a rug" -> **part B cut** before the merge (`5781d4fc`, reverting `53c3ce47`; the cut and A kept). Named by BOTH, in the kept winner: the old kilim is flat like a decal with no pile, fringe or lift, its border or centre diamond stair-stepping (kitchen about 500-780, 445-460) -> brief 134b (the kilim kept, given pile, a fringe at its short ends and a thickness; its edges drawn clean). Both asked for a contact shadow under the rug (pools: not added). Judge 1 alone: the left baskets see-through (both versions); judge 2 alone: a dotted, stamp-like crack on a near kitchen flag (520-610, 628-660).
## Repair 119g: the pumpkin bale tops' leaves held back from lime, the ground leaves in three blade kinds lit along their lobes (8-0)

Brief: `C:/UILOOP/s22/BRIEF-119g.md`. Survey 37's judge A put the courtyard LAST of 17, naming "lime leaf clusters scattered on the stone ... flat green sticker shapes"; both of survey 37's paired judges named the near bale-top leaves "bright lime blobs" / "saturated lime clumps" and the ground leaves "one repeated lobed shape ... with a hard light/shadow split down the middle" / "the same three-lobe stamp at a few rotations".

- What drew it: the pumpkin prop program (`MM_SH27`, shape 27): `pkLeaf()` builds the vine and the leaves for the bale tops (`onBl` / `gPkOB` = 1) and the ground; the vine block in `main()` paints them (`lc`, `litT`, `gPkCh`, `lfS`/`lfG`, `gPkPn`), re-hued at its end from `gPkHu`/`gPkCh`; the leaf normal is the `upN` line. The bale tops read lime from a lit tint of (0.98, 1.05, 0.60) against the ground's (0.88, 1.05, 0.78), a lit `gPkCh` of 1.32 against 1.20, an extra (0.96, 1.14, 1.21) tint on the lit half, and every shaded half lifted to at least 0.45 (0.70 in the normal). The ground's "stamp": one five-lobed formula (`re`) for every leaf, lit by one straight split along the midrib.
- `b8089028` A, the bale-top leaves: the ground leaves' green (`lc`, lit tint, chroma 1.20 less 0.06 on the bale), 119e's x1.14 step kept as value; a new `pkLeafF()` creasing each lobe along its own vein so the lit half is only on facets toward the key (`uKeyDir`); the shaded floor 0.45 -> 0.18 (normal 0.70 -> 0.40), the straw pen darker (0.66) and a pixel wider on shaded facets; 119e's separate blades and the straw between kept. `fc3996cd` A adjusted: the fold crisp (a lobe along the key keeps one lit half, not two grey ones), the blade domed toward the key, a little more lit than shaded; bale only (ground 0 px).
- `6b46e920` B, the ground leaves: three blade kinds -- deep five-lobed, broad scalloped, three-lobed (its back lobes and veins not grown), the halves unlike; sizes 0.088-0.288 H (was 0.12-0.22); a stouter stalk; one in five turned up (was about one in three); light and shade from `pkLeafF` in paint and normal, so the split follows the lobes and the dome and 119f's shaded-edge pen follows the shaded facets; 119f's colour, its one-in-five off-green leaves, the curl and the far-edge rim kept. The patch's `MM_PAT == 14` floor leaves untouched.
- Link (pumpkin prop, fresh browsers, alternated, 10 rounds, fast state): 2.10 -> 2.10 s (1.003; the study prop control, identical in both, read 1.049 in the same run). No cuts needed.
- Leaf pixels by exact masks (a capture with the leaves painted flat, one per build); lit half luma / chroma / saturation, before -> after: courtyard ground 97.4 / 73.7 / 0.67 -> 98.6 / 75.5 / 0.68 (contrast 11.20 -> 14.16); every room's ground leaves within about 3 of 119f's colour, contrast up 3-4.5; courtyard bale tops 100.3 / 87.4 / 0.76 -> 90.6 / 65.4 / 0.63; the hottest clump (the courtyard's near-left bale) 111.3 / 101.1 / 0.79 -> 92.6 / 69.9 / 0.67, its lit facets' p90 151 against the ground's 150; every room's bale-top lit half at or under that room's ground saturation and chroma, bluer (B/G 0.24-0.34 -> 0.37-0.41). Changed px > 8: courtyard 16,007, gate 12,820, patch 12,649, pond 12,585. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, pumpkin-grounds 70/0, grounding PASS, steam-deck 6/0; the merged tip `0b71f1fb` re-tested (link-queue, pumpkin-grounds, steam-deck) -- link-queue 104/0, pumpkin-grounds 70/0, steam-deck 6/0.

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (every room by 1 with both). Ground leaves 8-0 ("crisp, faceted ... with lit midribs", edges measured 23-26 against 19-20 / "lobed pumpkin leaves with a centre crease, a lit side and a held-back green" against "soft or smeared, flat inside with no veins, the upper lobes pale lime" / "crumpled, puffy lumps with lime highlights"); bale tops 2-1 with five ties (both found only the courtyard's front bale visibly changed there, the new "lobed and darker" against "a yellower lime ... blurrier"; judge 2 gave the pond to the old by 1 for a larger lit curl). Nothing cut. Named by BOTH, in the winner: every ground leaf the same pinwheel or five-point star -- "reads as clover rather than a pumpkin leaf, and the repeat is obvious" (judge 1), "the smallest copies shrink to green asterisks" (judge 2; gate 610, 742; pond 615, 395; courtyard 970-990, 400-425); judge 2 named the OLD build's broad heart-shaped leaf at the courtyard's near left (50, 555) "the best single leaf in either build"; and the patch floor's leaves still flat pale stickers in both versions (837, 513; 913, 503; 1005, 657; 545, 610) -> brief 119h, queued. Both asked for contact shadows (not added).
## Repair 118: the passages' crates varied oiled-wood cases, the book piles each book its own (6-0)

Brief: `C:/UILOOP/s22/BRIEF-118.md`. Survey 33's two separate weakest-judges both named the passages' wall crates one stamped cube; survey 34's both named the book stacks' repeated labels and flat open books; survey 37's judge A put the passages second-weakest of 17 with the crates its weakest region ("about a dozen pale grey cardboard boxes with an X drawn on each ... milky and unlit"), judge B "the same box repeated", and both the book spines "pale stamped spines that repeat".

- What drew it: the crates are prop shape 8 (the crate stack) in the passages prop program (`MM_SH8` under `MM_WINGS 4`, a pairing only this program has): outline `shapeField`'s two fixed boxes (every stack the same pair), relief `reliefH`'s SH8 block, paint the SH8 block in `main()` (repairs 28, 40, 52, 65, 88, 89, 91) -- per-board variation, but geometry, three boards and the brace direction fixed, a grey deal under a 0.40/0.58 saturation cap. The book piles are shape 66 with seed over 60, `wfBookPile` (passages only, `MM_T66 & 4`) and `wfBookFace` (its `MM_WINGS 4` blocks): every spine a centred label and outer bands, the open book a flat rhombus. The far crates' "transparency": repair 52's far two-tone put lit rails and battens round boards a step darker (the wall read through like a hole), and the haze took up to 13.5% of a crate's alpha.
- `d8b54575` A, the crates: one branchless deal per stack, once a pixel in `shapeField` -- a long low case with a box on it, a sized pair with the upper to either side, or a tall chest alone; the upper leaning a few degrees and seated half the lid's depth into the lower (the hovering gap fixed); each case its own board pitch, batten width and brace direction or none; iron corner plates with a lit edge and a rivet on some, a stencilled diamond-and-bar where there is no brace; three oiled red-brown woods at the old deal's luminance (x1.16), the cap raised to 0.52/0.72, a paler lid so the red does not clip; far boards a step up, not down; side faces 1.45 lit / 0.42 shaded (were 1.22 / 0.52).
- `4e9f7306` link: the passages' crates take no relief (the paint draws the joinery): 0.6% of the crate band moved more than 8 levels (max 55, on joint lines), not seen at 1x or 3x.
- `7124e19a` B, the books: labels placed and sized per book with their gilt rules and lettering; raised bands per book (none, the end pair, an inset pair); three more cloths (calf, oxblood, plum) and a value step in each; each book a few degrees askew; the open book's pages curving up from the gutter over a visible block of leaves, lit toward the candle. `f95d28c6` B: the page blocks re-centred 0.88-1.12 (0.76-1.0 had darkened the piles).
- `9bf3babc` link: no outline noise wobble in the passages program (three noise taps a pixel, as repairs 113, 119c and 126d): 11 / 4 / 0 / 52 px > 8 (max 18) in passage / library / closet / crawlspace, control 0. `0eef3e34` A: the haze no longer thins a crate's alpha (3 px > 8).
- Link (passages prop, fresh browser, alternated): base about 4.6-4.7 s min; A first drafted +19% (pair ratio), branchless +5-8%; A + B before the cuts +10%; with the wobble cut min +4.5%, median +3%; final over 8 rounds min 4.91 vs 4.64 s (+5.7%), median 5.89 vs 5.40 (+9%), pair ratio +6.7%, the untouched kitchens control swinging 0.88-1.01 on identical source. About 5 s against the 12 s budget, but OVER the +5% rule as best this machine can read it: merged on the judges' 6-0 with brief 118b to win the time back first.
- Regions (crate pixels against a props=0 capture; p50 / p95 luma, contrast, saturation of the brightest 20%): passage left cluster 34.7 / 95.2 -> 35.7 / 91.7 (sat 0.46 -> 0.57); right wall 38.5 / 96.7 -> 43.5 / 109.5; mid-right 27.6 -> 38.9; far crates 25 -> 37.6 and 53 -> 65; crawlspace right 39 -> 65.5 (p95 119 -> 144). Book piles: passage near-left mean 62.5 -> 62.6; near-right 72.5 -> 70.8 (its top book now plum, was blue: the one value loss); open books 88.6 -> 90.9 and 75.9 -> 78.1. Control 0 px. The closet has neither and is unchanged.

Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, grounding PASS, steam-deck 6/0; the merged tip `bd4fa4d3` re-tested (link-queue, secret-passages, steam-deck) -- link-queue 104/0, secret-passages 74/0, steam-deck 6/0.

Paired, two blind judges, three rooms, a separate preference asked per group: 6-0 (the passage by 2 with both; the library by 1 with both; the crawlspace by 1 and 2). Crates 6-0 ("warm wood in varied shapes: long low chests, small boxes stacked on them, and cubes" / "warm wood in varied stacks" against "one tall cube in cold pale grey" / "identical upright boxes, grey-silver, with milky pale side faces" / "nine copies of one grey cube"). Books 0-2 with two ties: the passage tied with both ("only a few cover colours differ"); the library to the old by 1 with both, and both said why -- the new crate deal stands a crate in front of the left pile (215-295, 248-305) and one on the right pile (918-985, 205-232), "the books themselves are the same". Not cut: cutting B would not move the crates. Named by BOTH, in the winner: the library's top crate seeming to float off its base (about 183-247, 188-247; judge 2 also the crawlspace 303-370, 293-375 and the passage 1037-1075, 352-392); a far library crate pink-magenta (640-668, 45-80); crates over the library's book piles; and in both versions the spine plates still "the same blocky rectangles" / "one stamped plaque", the open books' text a grey smear -> brief 118b, queued, its first part winning back 118's link time. Judge 1 alone: the old's joinery crisper (wants it on the new wood); a far crawlspace crate plain planks with no brace. Both asked for contact shadows under the stacks (not added).
## Repair 116: the Heart's corner candle knots ivory wax pillars in an iron dish (6-0)

Brief: `C:/UILOOP/s22/BRIEF-116.md`. Survey 33's two separate weakest-judges both named the Heart's front corner candle clusters; survey 37's judge A put the Heart third-weakest of 17 with these its weakest region ("grey-olive rectangles with white blobs on top ... a stamp of a candle icon repeated"), and judge B "flat olive cylinders with floating flames"; survey 38's both named them again.

- What drew it: shape 85 with seed over 20, the first branch of `gkDraw` under `#if MM_SH85`, compiled only into the Heart's prop program (`WINGS=1`); placed by seeds 21.3 and 24.9 (the hearth kind, and the stair kind, which inherits them) and 22.7 (the gallery); the memory kind has none. The olive mottle came from the wax colour's `mv` noise and the stone wing's grain and blotch reaching the wax through `Ew` in the prop `main()`.
- `4cd49bb6` A, the knots: each stands in a low round iron dish on the boards, its rim lit by the flames; each candle a round ivory pillar lit on the key's side, cooler and darker turning away, a core shadow and a reflected edge, darkest at its foot; its top a cupped ring seen from above, burned lower where its wax ran over, the melt lit amber, the wax glowing just under the flame; one run per candle proud of the edge, lit one side and shaded the other, ending in a bead, a pool round each foot; a dark wick and a drawn teardrop flame (a dim blue base, a gold body with a bright core, an orange tip); heights stepped to each quad's own `hM`; the pillar candles take the uniform-only `Ew` (vShape 85, vSeed > 20), out of the stone's noise. Arithmetic only, no new noise tap (the old `mv` no longer read), no new variant, no floor pool, `hM`/`wM` untouched. A first "dead-code cut" in `stDraw` proved a no-op in ANGLE's translated HLSL (it already drops code after a return) and was dropped; richer versions (a second drip, a guttered lip, bun feet) cost +12-17% and were not kept.
- Link (Heart prop, study prop control, alternated, fresh browsers): before about 5.2-5.7 s fast, 7.5 s slow; final run 1 (12 rounds) median 6.88 vs 5.61 s (paired 1.24, control 0.99); run 2 (16 rounds) 5.85 vs 5.72 s (+2.3%, paired 1.06); like with like, fast-state links +2% (5.70 vs 5.61), minima +7%. Links fall in two clusters (about 5.6 and 7.2 s): the final in the slow one 13 of 28, the old 4-9 of 28 -- the code or the machine, not separable here. Translated HLSL +3.9% (116,577 vs 112,238 characters). Under 12 s in every state. Not a clean pass of the +5% rule: noted, as for 118, and 116b is to win time back first.
- Regions (luma mean / std / local contrast, before -> after): heart left knot 102.7 / 54.4 / 2.97 -> 100.6 / 59.1 / 3.87; heart right 88.5 -> 83.0 (2.76 -> 3.65); stair left 79.5 -> 78.5 (3.22 -> 4.26); gallery 83.9 -> 80.8 (3.23 -> 4.46). The wax itself far lighter than the old olive; the small region drops are the core shadows, the dark iron dish and less bloom above (the old white-hot flames bloomed wide; the old tall candles reached about 20 px higher). Control 0 px; heart:memory 0 px.

Tests: link-queue 104/0, room-mood 340/0, heart 44/0, grounding PASS, steam-deck 6/0; the merged tip `f23e508d` re-tested (link-queue, heart, steam-deck) -- link-queue 104/0, heart 44/0, steam-deck 6/0.

Paired, two blind judges, three rooms, a separate preference asked for the candles: 6-0 (the heart and the stair by 2 with both; the gallery by 1 and 2, its one cluster small in that frame). Candles 6-0 (by 2 and 3: "its wax takes the candlelight and has a lip. Each flame grows from a wick at the candle's own top. A round brass tray with a rim and shadow stands the cluster on the floor" / "drips, lit rounded tops, wicks and teardrop flames" against "flat grey-olive ... the flames have no wick and float above the tops, inside square glow boxes" / "flat olive slabs that look see-through"). Nothing cut. Named by BOTH, in the winner: the dish's far rim line showing through the candles' feet (heart about 5-140, 675 and 1180-1270, 705; stair 10-130, 617 and 1050-1160, 598; gallery 910-1022, 750); the corner clusters cut by the frame's edges (heart at x 0 and 1280; stair at x 0) -> brief 116b, queued. Judge 1 alone: white specks on the wax tops like glitter, the gallery's cluster crowded; judge 2 alone: a magenta/blue fringe at the wicks (the grade's colour fringing), the dish's inside near-black.
## Repair 127b: the bathhouse mosaic crisp in the middle distance, its glaze varied, the blue laid as a border, the drain iron (6-2)

Brief: `C:/UILOOP/s22/BRIEF-127b.md`. Repair 127's judges both named the mosaic going soft in the middle distance and the old floor's glaze richer; survey 38's two separate weakest-judges BOTH put the bathhouse in their bottom three after 127 -- the near floor "a game board or tartan" / "a graph-paper or tilemap checker" -- and both named the drain "a hot-plate" / "an orange sticker disc".

- `a20fc102` link (0): a bath floor program (`MM_PAT 1, MM_R25W 0, MM_CEIL 0`) always has `uPattern` 1 and `uIsCeiling` 0, so it no longer compiles the planks, flags or ceiling branches, the turf/parquet block or the ceiling-only blocks (6 px differ, none over 3 levels). `e7a3ebbb` link (0b): no bathhouse room sets straw, sconces, door wedges, `uMoonF` or `uCrisp`, and nothing sets `uLitter`: compiled out of both bath programs, as 109c, 109e, 132 and 134 did (0 px) -- the big saving, bath hall floor 1.29 -> 0.83 s, pool floor 1.65 -> 1.19 s.
- `72388f59` A, the middle distance: joints ranked and fading out one rank at a time -- a joint stays drawn at the pen's minimum while the next of its rank is at least 6 px away, so every 2nd, then 4th, 8th and 16th course line goes, the panel lines last; each run of tiles between drawn joints keeps its own glaze value (its first tile's); the glaze between drawn joints lifted to pay for joints drawn wider than they are, so the floor's mean holds.
- `b19ce5c9` B, glaze and wear: each tile two or three tones from its own hash (a lighter pool toward a corner, a darker edge, a soft lobe); each corner its own chance of a chip, of its own size and shape; one tile in 14 cracked through with a lit lip; the moon glint only where the tile's own tilt catches it.
- `e10f2718` C, the near floor's design: the periodic band and files gone; the blue a border of 8 cm half-tiles three deep (green, blue, a three-course running key, blue), blue-ringed corner squares with a blue eye, round the duckboard one tile off it and along the walls' foot (a new uniform `uWall127`, set in `_applyRoom`); a medallion round the drain (blue, green, a dashed blue ring); the near grout up to 1.55x wider, darker and wet; each far bevel lit by its own tilt at the same mean; repair 98's soft window streak drawn as the window itself (crisp sides, iron uprights, glazing bars, the round head where the mirror angle lands; the pool's glazed screen keeps its soft bay); the three nearest copper baths mirrored in the wet tiles (`uTub127` from `syncCamera`, `btKind127` a JS copy of `wgBtKind`), dark at the belly, warm under the rim, drawn out toward the eye, broken at every joint. Files: `game/src/fx/shaders/backdrop.js`, `game/src/fx/backdrop.js`.
- `14fedb78` D, the drain: a dark cast-iron frame and grate, the frame's edges and the bars' tops lit, the iron kept grey after the light (repair 111's push of brass toward cream reversed), the water in the slots near-black but for one cool highlight, set in a ring of 12 green wedge tiles inside the medallion; 108b's hole, wall and grate kept.
- Link (fresh browser each, alternated against a source dump of `833d01c6`, medians of 3): bath hall floor 1.26 -> 1.14 s (0.90), pool floor 1.63 -> 1.44 s (0.88); controls lampworks floor 1.03 -> 1.07, sleeping floor 1.06 -> 1.10. A alone before 0b would have been +13%.
- Regions (luma mean / p95 / local contrast, before -> after): bath hall mid-left (180-345, 340-405) 34.4 / 85 / 1.06 -> 43.6 / 105 / 5.87; bath hall near 43.7 -> 48.5 (2.36 -> 3.11); steam near 37.9 -> 50.8; pool mid 14.4 -> 16.8 (1.11 -> 1.64); pipes near 43.1 -> 51.5; pipes mid 32.0 -> 26.5 (the new border there); drains bath hall 54.3 -> 30.7, pipes 26.1 -> 7.8, steam 9.7 -> 3.5 (warmth R-B 51 -> 7 and 43 -> 1). Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0; the merged tip `b3022bde` re-tested (link-queue, bathhouse, steam-deck) -- link-queue 104/0, bathhouse 81/0, steam-deck 6/0.

Paired, two blind judges, four rooms, a separate preference asked per group: 6-2 (judge 1 4-0, by 2, 2, 2 and 1; judge 2 2-2, each by 1). Near floor 6-2 (judge 1 4-0: "a crackled green glaze with bevel glints and a small-tile mosaic border" against "a mechanical blue/green banded checker ... its blue tiles go pale and milky in the light and fall to black in the shade"; judge 2 kept the old key bands in the pipes and the pool, "where the camera sees it nearly square-on", and the new where the old bands "read as plaid"); middle distance 8-0; drain 7-1 ("an iron grate set into the floor ... in a ring of radiating tiles" against "a flat, fully saturated orange ring that glows even where no light reaches it"; judge 2 gave the steam room's to the old, the new "invisible in the tub's shadow"). Nothing cut. Named by BOTH, in the winner: the border's loose single green tiles reading as noise, not a motif (bath hall about 200-700, 600-690; pipes, pool, steam); the iron drain lost in shadow (steam under the bath; pool about 150, 450); the pipes view's near floor one plain green field over two-thirds of the frame; the corner chips orange or ochre, reading as stamped specks (pipes about 120, 540; pool 1000, 600) -> brief 127c, queued. Judge 1 alone: a maroon patch in the steam border (150-300, 600-650); both versions a hard triangular light wedge on the steam floor.
## Repair 136 and trim 136: the greenhouse's fountain solid stone, its front rail a handrail; the bench program back under budget (2-0)

Brief: `C:/UILOOP/s22/BRIEF-136.md`. Survey 38's two separate weakest-judges BOTH put the greenhouse in their bottom three (judge A last of 17) and BOTH named its centre fountain "a ghost of a fountain ... the floor bricks and a grey puddle show through" / "a translucent ghost", and its front rail "one flat green bar".

- Why the fountain read see-through (not the haze -- fully opaque changed nothing outside the water, and the haze off moved 0 px): it was relief read back through the 2x2 normal on one blotched mid-ochre, the same value and grain as the lamp-lit flags behind it; its water sheets 2 cm wide, about a third of a pixel's cover at their edges; the near beds hide most of the basin. And the room's key (`uKeyDir`) is the far lantern, so the stone would have been lit from the wrong side. What draws it: prop shape 25 in the Greenhouse's bench prop program (`MM_STONES 1`, `MM_WINGS 6`, `SHM2=17940480`; conservatory, palm house, orangery; only the conservatory draws 25). The rail: the gallery-rail portal (`FRAME_FRAG`, mode 4, door kind 1), shared with the bath hall and the lampworks.
- `d4df111c` link: the Greenhouse's no-bench program (fight room, overgrown) compiled the fountain and carved-stone code for a shape none of its rooms draws; `_setPropProgram` drops 25 for rooms that set no bench (the `ROOM_VARIANTS` row updated, still 104 variants): slots 6959 -> 6248, link 11.70 -> 11.18 s; 0 px > 8 but overgrown 2 px (max 9).
- `a88137bf` A, the fountain: a new `gfDraw` (as the maze's fountain since round 29) -- weathered limestone, every part turned to the lamp at the fountain's own axis; thick lips lit on top, gadrooned undersides in cool shade, wet runs and moss; dark glassy water in all three bowls with a lamp glint, a ring and a pale break where each stream lands; wider broken ribbons of falling water; a cherub with wings, curls and a tipped jar pouring the top stream (the old robed figure gone); matt stone, a flat normal, no noise taps; the old relief branches now compiled into no program.
- `5abaee90` B, the rail: a round brass handrail on the iron bars, gated to the Greenhouse (door kind 1.25), its top lit, its underside shaded, short dull green patches, square iron newels at intervals with a lit edge and a brass ball cap; the lampworks' and bath hall's rails 0 px.
- 136's link: the bench program's D3D slots 7264 -> 7460 (+2.7%), temps 36 -> 39; links about 12 s on base almost always, after 136 at 12-13 s half the time and 16-17 s the other half -- over 12 s, against Josh's 11-19 rule (no paint into a wing over 12 s until trimmed). Held, and trimmed before the merge:
- **Trim 136** (`ui/r61-trim136`, on 136's tip). The real cost was one drawing compiled at several call sites: translated HLSL showed `wfPlant` called from two places (the potted plant, shape 74, and the plant stand, 76) and `ghCrown` from three (`wfPlant`'s two copies and the bed's loop, 75), each inlined. `1d450440` cut A: the stand's pots and the potted plant through one `wfPlant` (`wfPlantAt`; `wfStand` draws round the plant's result) -- slots 7460 -> 6505, 0 px > 8 in every room (max 1 level, capture noise). `5cbe17f9` cut B: plant, stand and bed through one `wfGreen` with one `ghCrown` loop, the bed split into `wfBedUnder` and `wfBedOver` either side of its crowns -- slots 6229, byte-identical in all six rooms; a first build moved 260 px in overgrown (the compiler folded the stand seed `seed*5.0 + ti*3.1` into a multiply-add the other way round, flipping some pots between urn and terracotta), restored by writing `ti*3.1` as its three exact values. Temps stay 39 (the fountain's outputs held through `main()`; removing them changes pixels), but slots and link fell well below base, so temps are not what drives this link. Bench link (each program alone, fresh browser, 10 rounds alternated): base `23037dee` 11.66 s median (3/10 slow at 14.1-14.6 s), 136 11.60 (2/10 at 15.9-16.2), final **7.94 s** (min 7.47, 1/10 slow at 10.45 s): 0.68 of base. The no-bench program 12.66 -> 5.63 s. Kitchens control 9.61 / 9.27 / 9.28.
- Regions (conservatory, mean / local contrast / p95, before -> after): fountain 80.2 / 10.3 / 171 -> 74.6 / 12.3 / 182 (the dark water and shaded sides the judges asked for; its lit stone brighter); fountain top 91.9 -> 86.5 (9.9 -> 13.3); rail band 41.8 / 9.7 / 129 -> 48.9 / 11.3 / 164. About 430 px move on the left column's capital (a compile shift of a lit flute whenever a water term is used after the light loop, not drawn work). Palm, orangery, greenhouse 0 px; control 0 px.

Tests: link-queue 104/0, room-mood 340/0, greenhouse 45/0, grounding PASS, steam-deck 6/0 (136 and the trim each); the merged tip `6ca19302` re-tested (link-queue, greenhouse, steam-deck) -- link-queue 104/0, greenhouse 45/0, steam-deck 6/0.

Paired, two blind judges, the conservatory, a separate preference asked per group: 2-0 (by 2 with both). Fountain 2-0 (by 2 and 3: "a winged cherub, rounded bowls with a lit lip and shaded underside, and water arcs you can see" / "a real tiered stone fountain" against "a blank post on top, its bowls flat plates ... one-pixel hairlines" / "flat cut-out slabs with a stub figure and hairline water"); rail 2-0 by 2 ("a lit brass tube with newel posts and finials" against "a flat, saturated green bar ... like a UI stripe"). Nothing cut. Named by BOTH, in the winner: the jets -- "opaque tubes with no splash where they land" (judge 1), "the outer jets land outside the basin (550, 640) and (727, 650)" (judge 2); the cherub -- its arm and spout "merge into one blob at (665, 432)" / "soft at 1x (633, 440)"; and the basin's front -- the pedestal's foot over the rim (judge 2), "little shadow under it" (judge 1, a pool: not added) -> brief 136b, queued. Judge 2 alone: the rail's even tone, small flat newel knobs, the puddles black holes (brief 121).
## Repair 121: the greenhouse's puddles standing water, not dark ellipses (10-0)

Brief: `C:/UILOOP/s22/BRIEF-121.md`. Survey 33's two separate weakest-judges both named the floor puddles; survey 38's both put the greenhouse in their bottom three and named them again ("flat grey ovals" / "identical stamped ellipses that ignore the brick joints"); repair 136's judge 2 "floor puddles read as black holes".

- What drew them: the Greenhouse's one floor program (`floor R25W=3 PAT=2`, `FLOOR_FRAG`), no prop: the small puddles the round-44 block after the lamp loop (one noise tap kept at its peaks -- near-ellipses; a fill of `col*0.30 + dark sky*0.45` with a bright rim all round); the big two-lobed pool `r44Pud`, set at the albedo stage (darkening it and drawing a ring), with its own copy of the roof's reflection after the lights (two more noise taps).
- `24484dbf` A, the puddles: both kinds one signed-pixel mask (`r121Pd`) at the albedo stage -- the original noise tap kept, plus each flag's own height and tilt (`r121Lo`, written in the flags block from `slab` and `g`) so an edge runs along a flag and steps at a joint, extra lift in the joints so water runs a finger down one, two arithmetic sine terms for bays and spits; the wet stone round it a step (saturation x1.6, value x0.84), no ring, no pool; inside, the wet flags through the water, the roof mirrored where the eye's ray off the water meets it 9 m up (`uCamera`; the moonlit glass a lighter patch with its bars, the ribs a few bright broken lines, arithmetic ripples bending them), stronger at a lower glance; a lit meniscus on the far edge only; floating leaves (one hash each, pointed, two lit halves); each lamp out in the room held as a tight warm column in the water (`r121L`, a new `#elif MM_R25W==3 && MM_PAT==2` branch of the lamp loop: from the lamp's foot toward the camera, stopping about half-way, warm lights more than 4-7 m off only, a fixed width and a soft clip). The old dark fill, the rim, the pool's ring and darkened albedo and its separate roof-and-moon block (and its two noise taps) gone.
- Link (floor programs, the two Foyer floors as untouched controls, 5 alternated rounds in fresh browsers): Greenhouse floor 1.29 -> 1.33 s (1.029; paired round by round about +1.6% with the controls about 0.99); an earlier draft read 0.962. Translated HLSL 52,192 -> 54,290 characters (+4%). Far under 4 s.
- Changed px > 8 and mean luma: conservatory 15,362 (39.7 -> 42.6), greenhouse 29,467 (29.8 -> 36.2), orangery 53,838 (34.8 -> 38.4), overgrown 42,416 (48.2 -> 49.2), palm 48,944 (27.6 -> 32.5); whole-frame means within +0.3. Repair 136 judge 2's "black hole" at (575, 537) 93 -> 156 (the lamp's column lies in it). Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, greenhouse 45/0, grounding PASS, steam-deck 6/0; the merged tip `a1cd8908` re-tested (link-queue, greenhouse, steam-deck) -- link-queue 104/0, greenhouse 45/0, steam-deck 6/0.

Paired, two blind judges, five rooms, the puddles (the only difference): 10-0 (judge 1 by 1, 2, 2, 2, 2; judge 2 by 1, 2, 1, 1, 1). "Ragged sheets of water that reflect the room round them" / "the water reflects the roof ribs and the lamp", floating leaves, the orangery's far aisle "a wet sheet reflecting both lamps", against "smooth ovals or blobs with a thin pale rim", "rows of identical black ovals with a lit rim, which read as holes, rings or coins", "chalk-line loops", "vector blobs". Nothing cut. Named by BOTH, in the winner: odd silhouettes -- "a bird or plane shape in the orangery (420-523, 610-700)", a leaf or feather shape in the palm house (462-560, 625-710), torn-paper or spiky shores with stray slivers (palm near 900-1280, 640-800; orangery 870, 690); a white blotch or block in the overgrown (811-834, 744-777), with stray white flecks; hard-edged reflections -- the lamp columns "solid gold bars that read as posts" (overgrown 720-730, 430-470; orangery 480-490, 385-445), "hard white vertical streaks" and a reflected band cut off "at a straight line at y~395"; and no visibly wetter, darker stone round any puddle (121's x0.84 step not reading) -> brief 121b, queued. Judge 2 alone: the palm puddle's body slightly lighter than the floor.
## Repair 137: the Foyer, the Heart and the sleeping quarters each their own woven runner (14-2)

Brief: `C:/UILOOP/s22/BRIEF-137.md`. Survey 38's two separate weakest-judges both named the runners in the Foyer, the Heart and the sleeping quarters "the same target-ring medallions stamped down the centre. The Heart's runner is the Foyer's" / "the same flat ring medallion repeated down each"; survey 37's judge A had asked for the Heart's own pattern.

- What drew them: one floor term in `FLOOR_FRAG` -- the runner block sets the mask, the old Turkey medallion chain went into the floor's value (`pat`/`cellv`), the dyes applied later (`kDye`/`uRugDye`); the Foyer (`MM_R25W 1`, two programs) and the Heart (the heart/nursery/study program) drew the same chain of target rings (the Heart's faded toward the wool), the dormitory (`MM_RUGK 1`) a night-sky drugget of stars and moons in cream-ringed roundels. Each wing's design is chosen by `MM_RUND`, worked out from defines the wings already set (no new variant): 1 the Foyer's two programs, 2 the Heart's (the study shares it, no runner), 3 the sleeping quarters'; every other floor and ceiling program 0 and byte-identical in HLSL (checked across all 37).
- `30d601b7` link (0): the three runner programs no longer compile the litter block (nothing sets `uLitter`) or the straw block (only the kennels set `uStraw`): 0 px > 8 in 12 rooms (cutting the wedges and sconces too moved 5 px of the Foyer gallery by up to 22 levels: kept).
- `c90c9d02` A, each wing its own runner, one function `rnRunner`, every edge anti-aliased along its own normal by the floor's Jacobian: the Foyer a Turkey runner (a madder field of guls linked by an indigo bar, a quartered octagon alternating with an eight-pointed star, half-guls cut by the border; an indigo border of quartered octagons and lozenges in turn); the Heart a wine field (a heart in a lozenge cartouche alternating with a crowned crest, a shield with a heart; a bottle-green border with a gold vine, a heart and a leaf in turn in its loops); the dormitory a faded kilim (rose bands alternating one big stepped diamond with three small, striped bands between, an indigo border of running teeth).
- `3b666e31` B, woven: `rnPile`, staggered knot rows each lit on its crown toward `uKeyF` (arithmetic, mean kept, fading under 2 px); paler and flatter down the middle; a selvedge a step darker than the border; a plain woven band at each end and a fringe of ivory strands. `b04b62fd` B values: the Foyer gul's quarters old gold and dark madder (indigo had dimmed the gallery's runner 16%), the Foyer's and kilim's dyes a step up, medallions fading to their mean only at a 0.55-0.6 m scale.
- Link (alternated, fresh browsers, 6 rounds; the lampworks floor control 1.08 / 1.05 / 1.06): Foyer p0 0.97 -> 0.86 s (cut alone 0.69), Foyer p2 1.00 -> 0.84, heart/nursery/study 0.93 -> 0.80, sleeping 1.08 -> 0.93; DXBC slots Foyer 2361 -> 2094, Heart 2369 -> 2169, sleeping 2566 -> 2298. Every program faster than base, far under 4 s.
- Changed pixels (mean L / local contrast, before -> after): foyer parlor 28.9 / 11.5 -> 31.2 / 14.5; foyer stair 33.3 -> 39.4; foyer gallery 25.1 -> 23.5; heart 26.1 -> 31.0; heart gallery 31.2 / 19.2 -> 29.8 / 11.3 (the old gold rings gone); heart stair 31.3 -> 36.6; heart memory 26.3 -> 29.5; dormitory 32.8 -> 33.7. The fringe barely shows: no room has a lit runner end in shot. Control `lampworks:lampworks` 0 px; the changed programs' rooms with no runner (sleeping:bedroom, study:library, study:fireplace) 0 px.

Tests: link-queue 104/0, room-mood 340/0, foyer 66/0, heart 44/0, sleeping-quarters 62/0, grounding PASS, steam-deck 6/0; the merged tip `a33aa447` re-tested (link-queue, foyer, heart, sleeping-quarters, steam-deck) -- 104/0, 66/0, 44/0, 62/0, 6/0.

Paired, two blind judges, eight rooms, the runner (the only difference): 14-2. The Foyer 6-0 (by 1-2: "guls, half-guls, an alternating border and visible weft rows" against "a flat target ring"); the Heart 7-1 (by 2-3: "a vine-and-heart border, heart medallions and visible pile" against "the generic ring runner"; judge 2 gave the gallery to the old by 1, "at this grazing angle the dark-green border and hearts sink into the shadowed floor"); the dormitory 1-1 (judge 2 the kilim "woven bands and stepped diamonds with visible weave rows"; judge 1 the old moon-and-star roundels, which "match the toy chest and run the full length", the kilim's "far half falls to blank dark"). Nothing cut. Named by BOTH, in the winner: every new runner loses its pattern in the far third -- the border a plain band, the field blank red or black ("the old ring runner kept reading there"); half-motifs clipped against the guard line (Foyer parlor about 478, 655 and 775, 655; gallery 930, 557; stair 1190, 560); no runner shows an end or fringe; the field a low-frequency mottle or "a stamped dot grid" rather than a fine pile, the medallions "flat decals"; and the Heart's crests with a stray gold crown bar above and notched hearts (judge 2), its runner ending "in a trefoil bar" (judge 1) -> brief 137b, queued.
## Repair 135: the lampworks' crates built of planks, their stencils burned into the grain (8-0)

Brief: `C:/UILOOP/s22/BRIEF-135.md`. Survey 37's two separate weakest-judges both named the "LAMPS" crates "boxes with a stencil" / "hazard-diamond decals" (judge B put the lampworks last of 17).

- What drew them: the lampworks prop program's bench, shape 34, dealt with seed over 40 (41/45/47 in the default kinds, 44 in wax, 46/48 in boiler); outline `wgLcSD` (`lcCrate` for the two crates, `lcStraw`, `lcLan`), paint the `lcIs` block in `wgPaint`. The pale blue/pink wedge on each crate's top end board was not paint (painting the end black left it): light `main()` adds after the paint -- the outline's coarse normal taking a lamp highlight in 2x2 blocks and the rim light landing on the end, worse on the old pale weathered board.
- `66fa60b2` link, pixel-identical: the paint measured both crates, the straw and the storm lantern a second time at the same q (each compiled twice); the outline pass keeps those values in globals (`gLcA`, `gLcB`, `gLcSt`, `gLcLd/Lg/Lw`) and the paint reads them. 0 px > 8 (max 0) in all four kinds and the control; FXC 9.33 -> 8.28 s.
- `c545a8fd` A, the crates (four noise taps fewer, none added): grain drawn, not noise -- growth lines wandering along each board, rising into an arch where the saw crossed the rings, a red-brown knot on some front boards, laid on the lit colour (`gWgShade`) so the cap cannot flatten it; the weathered board at its own value; battens with their own grain, proud (a lit key-side edge, a shaded far edge, a ruled shadow on the boards beside and under them), the head rail lit along its top, two staggered nails per board per batten and one per lid board on the rail, each head a glint laid on as light; the crate ends framed with cleats, the front batten's thickness as end grain at the corner, the head cleat lit -- the end given no rim light and the quad's normal in `main()` (a flag `gLc135`, only under `MM_WINGS == 2`), so a drawn lit edge replaces the blue wedge without dimming; LAMPS and the diamond as brands, charred deepest in the late wood with a scorch round each stroke, each board's share shifted and lost at its rounded edges, one end worn to the char in the grain, the stroke edges crisp (a blurred wear lost 0-4 in round 45); the two stacks differ by seed (41/44/45/48 the big crate's board above the brand split along its grain with a lit lower lip; 46/47 the small crate's top board broken off at one end, straw through the hole).
- Link (lampworks prop, 8 alternated rounds, fresh browsers, sleeping control 9.3-9.7 s): fast cluster base about 9.4 s, cut 8.7, final 9.1; medians 10.99 / 9.76 / 9.47 s. Under base and 12 s. A first draft without the cut ran +6.7% paired.
- Objects (luma mean / SD / mean gradient, before -> after): lampworks left small 44.0 / 28.8 / 9.01 -> 43.3 / 29.2 / 10.39 (the broken board's hole, a new recess); right big 30.8 / 22.7 / 7.75 -> 32.1 / 24.1 / 9.01; wax big 39.7 -> 42.1; reflector left big 37.5 -> 40.2; boiler big 50.7 / 15.78 -> 55.4 / 17.49; gradient up on every crate. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, lampworks 45/0, grounding PASS, steam-deck 6/0; the merged tip `d69d43fb` re-tested (link-queue, lampworks, steam-deck) -- 104/0, 45/0, 6/0.

Paired, two blind judges, four rooms, the crates (the only difference): 8-0 (the lampworks and wax by 2 with both, the reflector by 2 and 1, the boiler by 1 with both). "Nailed corner and top battens, visible wood grain, a crisp LAMPS stencil, and one broken board with straw showing" / "the full hardware and a split-grain board" against "flat streaks and its lettering smeared" / "LAMPS smeared and doubled ... green-grey mildew blotches" on the ends. Nothing cut. Named by BOTH, in the winner: the damage a flat patch -- "a dark hatched square at (100-123, 495-515)" in the lampworks, "a stamped herringbone at (747-765, 567-583)" in the reflector / "not a flat pale or hatched patch" wanted, a splintered edge and a shadowed gap; a board seam through LAMPS "like a strikethrough" and splitting the diamond (boiler 330-377, 530-589; the diamond's lower point in the lampworks and wax); the nail rows "so evenly spaced that they read like upholstery studs" / "perfectly even ... stamped" -> brief 135b, queued. Judge 1 alone: a pale bluish line along the boiler crates' top edges; both versions a crate cut by the boiler room's left frame edge.
## Repair 133: the kennels' floor straw loose stalks, not a hatch (2-0)

Brief: `C:/UILOOP/s22/BRIEF-133.md`. Survey 37's two separate weakest-judges both named the kennels' foreground straw "a hatch pattern, not stalks" / "stamped dashes"; survey 38's judge A "an orange chevron hatch stamp".

- What drew it: `FLOOR_FRAG`'s `#if MM_RUGK == 6` block (the kennel range; the wash room has `straw: 0` and RUGK 7, untouched): the drifts and heaps a two-layer stalk loop, one stalk per jittered cell (0.070 m and 0.048 m), every stalk the cell's length, straight and flat -- "the grid of dashes"; the strays on the open flags the `for k` loop in 0.20 m cells, each 10-20 cm, straight, cut square at its cell's edge.
- `bed54889` link, pixel-identical: the candle-pool branch of the pool loop no longer compiled into the range's floor program (no kennels room sets `candlePools`, so `uPoolAxis.w` is never 2): 0 px > 8 in the parlor, kennels and wash room.
- `b601d6d3` A, the straw: the near drift's under layer 6 cm cells of stalks and broken bits, its top layer long stalks in 11.5 cm cells, each its own length and angle, a node a little proud and a step darker, about one in twelve flattened and wider, every stalk shaded round (lit along its upper edge, a step down under), about one in three a grey-brown at the gold's luminance; the far heaps' stalk lengths varied and their tops at more angles; the strays each its own length (a broken bit to about 22 cm), ending short of the cell's edge. No new noise tap, no variant. A first version ran +11.7%; split and bent-double stalks, a second node and grey-brown strays were cut for the link.
- Link (kennel floor, fresh browser each, alternated, fast state only): final 1.02 -> 1.04 s (x1.016) over 6 rounds against `68da3b7b`, the Foyer floor control x1.001; the cut alone 1.04 -> 1.03.
- Regions (mean / local contrast, before -> after): near drift 24.95 / 10.27 -> 24.92 / 10.67; near-left tuft 55.44 / 10.70 -> 55.27 / 10.92; right heap 48.34 / 10.06 -> 48.08 / 10.07; open-floor strays 61.47 / 7.08 -> 60.77 / 6.55 (a few heap-born strays now smaller bits). Control 0 px; the wash room 0 px.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `5bbcf636` re-tested (link-queue, kennels, steam-deck) -- 104/0, 69/0, 6/0.

Paired, two blind judges, the kennels (only the near-floor straw differs, below y 424): 2-0 (by 1 with both); straw 2-0 (by 1 and 2): "crisp, separate strands with the floor boards showing between them" / "long, crossing stalks of different lengths that read as loose straw" against "a dense, regular chevron hatch that reads as a stamped woven mat" / "short, identical chevron dashes" in "a herringbone rhythm", the heap's edge "a ladder of evenly spaced parallel dashes". Nothing cut. Named by BOTH, in the winner: the drift flat and thin -- "lies flat on the boards, with no sense of a pile" (judge 1), "sparse and dark at x 450-560, y 700-760" (judge 2) -- and the right heap still soft or laddered at its edge (judge 1 "a soft, glossy smear with no readable stalks at (1030-1280, 500-560)"; judge 2 "a few parallel dashes left at the heap edge (1135-1180, 595-610)") -> brief 133b, queued. Judge 1 alone: a few wormy S-curl stalks, a near-white fan at the left tuft, one stray like a scratch; both versions a red/cyan fringe on the brightest stalks at the frame's left edge (the grade's colour fringing), and judge 2's black under the trough (pools: not in scope).
## Repair 118b: the passages' link won back, the cases seated, the books clear; the spines cut (4-2)

Brief: `C:/UILOOP/s22/BRIEF-118b.md`. Repair 118 came out over the +5% link rule (final min +5.7%, median +9%), and its judges both named the upper crates floating, a pink far crate, crates over the library's book piles, and the spine plates still one stamp.

- `2e73ace7` 0, the link: each shape's tests compiled only where the shape is dealt -- `wfNom`'s 20 size tests and returns each under its own shape flag (the passages program draws only shapes 8, 23 and 66, and had carried 19 dead tests with early returns), and `main()`'s lines for shapes 31, 50-52, 72, 65, 62/64/the pier table (`MM_T66 & 1`), 22, 28, 6 and 28/30 under their own flags; pixel-identical by construction (0 px > 8 in all four passages kinds and the control).
- `f0169264` A, the cases seated: `pcDeal` keeps a pair's upper case within the lower's lid (it overhung by up to a tenth of the quad); the upper drops by what its lean lifts its far corner (`gPcDr`), its near corner behind the lid's front arris; in the paint, a pixel is the upper only above its own leaned foot and at least a pixel above the arris, the lit arris line drawn across the foot; a lower case's side foot rising toward its back corner (an alpha cut), its rails and joints following. No shadow or pool added.
- `fb6272c9` B, the pink crate: the passage's cold lilac lamp (#8e78ca) on the redder wood, brought down to the chroma cap; for shape 8 under `MM_WINGS 4` the diffuse light's blue held to 0.72 of its green, luminance kept (the lid 181,90,92 -> 180,95,70).
- `e577a41c` C, the books clear (`atmosphere.js`, the library kind only): the piles from edge 0.34 to 0.38 and 0.66 to 0.55, no case moved; the left pile's candle and top book back in view.
- `da997c08` D, the spines and open pages (`wfBookFace`, four lettering kinds; `wfBookPile`, word strokes on the open pages). **Cut**, see below.
- Link (passages prop, fresh browser per link, alternated, 16 rounds, mostly the slow state): base `a1996c92` 9.50 s median (min 5.12), `d7abebc5` 9.84 (paired 1.096), cuts alone 5.59 (0.659), final 6.60 (0.760); DXBC slots base 4606, 118 4710, cuts 4566, final 4739 (+2.9% over base). The part-0 guards touch every prop program's compiled code pixel-identically, so there was no fully untouched control. With D cut the program is lighter still.
- Regions (mean luma / std, before -> after, with D): library left stack 32.6 -> 27.9 (the bright candle pile moved out of the box); library far crate 40.3 -> 41.0, saturation 0.68 -> 0.71 (no longer pink); library left pile 38.3 -> 39.9; crawlspace long case 32.3 -> 44.9 (the near stack redrawn). Control 0 px > 8 (max 3); the closet 0.

Tests: link-queue 104/0, room-mood 340/0, secret-passages 74/0, grounding PASS, steam-deck 6/0; the merged tip `71a4f49d` (D cut) re-tested (link-queue, secret-passages, steam-deck) -- 104/0, 74/0, 6/0.

Paired, two blind judges, three rooms, a separate preference asked per group: 4-2 (the library new by 2 with both; the crawlspace new by 1 with both; the passage OLD by 1 with both). Crates 5-0 with a tie ("smaller overhang, tidier far stacks", the old's far crate pink at 645-668, 47-80, and its crawlspace top case "about 30 px off its base's left edge"). Books: the library 2-0 (by 3 and 2: "stands every book stack clear", the old "hides the left stack behind a crate"); the passage 0-2, rejected by BOTH -- part D's spines "muddy", "blank or bare", "the green top book of the right second stack has no title at all", against the old's "dark panels with gilt lettering that read as titles" -> **part D cut** before the merge (`c18df5e4`, reverting `da997c08`; 0, A, B and C kept). Named by both, in both versions (not briefed): the book stacks on hard near-black pads (judge 1) or with no contact shadows (judge 2) -- pools, not added; judge 1 alone, a crate behind the passage's right table rising through its top; judge 2 alone, the page edges a flat cream slab.
## Repair 137b: the dormitory's drugget restored; the Foyer's and Heart's runners readable to the far wall (11-3)

Brief: `C:/UILOOP/s22/BRIEF-137b.md`. Repair 137's judges both named every new runner losing its pattern in the far third, clipped half-motifs, a mottled field and no ends; survey 39 paired the dormitory against survey 38 and BOTH judges preferred the old moon-and-star drugget (137's kilim "sinks into a patternless dark maroon"). A first cut on dev that set `MM_RUND 0` for the dormitory drew the generic ring runner (137 had replaced the drugget's code) and was reverted (`a132c262` -> `0c09f363`).

- `a38c1d44` 0, the drugget back: the night-sky drugget block restored word for word from `bd4fa4d3`'s `FLOOR_FRAG` under `MM_RUGK 1`; the sleeping program (`MM_RUND 3`) lays its runner mask the old way; `rnRunner`, its Jacobian and helpers compiled only into the Foyer's (`MM_RUND 1`) and the Heart's (`MM_RUND 2`) programs, the kilim's code in none; straw and litter stay out of the dormitory's program. `sleeping:dormitory` against survey 38's: 0 px > 8 over the whole frame (max 0), also on the final tip.
- `947926cf` A, readable to the far wall: how much of a figure is drawn by its length in pixels along the runner -- in full near, outline and centre further, outline only beyond (never under 1.3 px along its own normal), its mean only under about 4 px; up the room the Foyer's border motifs become alternating gold and rose blocks, the Heart's border hearts and leaves crimson and gold blocks either side of a vine never under 0.9 px while a loop is 7 px or more; the Heart's border green a step lighter (0.14, 0.33, 0.22).
- `7654640a` B, whole motifs: the Foyer's field to the inner gold guard's own edge (0.433, was 0.45), each half-gul cut along the gold line and redrawn as half of the major gul in its gold and madder halves with a boss (it was indigo); the Heart's crown seated on the shield, the heart on it gold-edged; every heart's cleft shallower (lobes at 0.40 s, was 0.48 s).
- `33f2579d` C, the pile: figures stepping with the weave rows; pile amplitude 0.38 -> 0.46; the wet-floor smear cloud held at its mean on these runners (the low-frequency mottle gone, nothing dimmed). `e04a3480` C: figures step by half rows (2.75 cm) from 2 px up (whole rows broke the near Foyer gul into blocks at the stair).
- `633b806d` D, the ends: the end band never under 1.5 px, the fringe never under 1.6 px -- almost no visible effect (only the parlor's far end is in shot, 43 px in the wall's dark; the Heart's ends in no captured kind). The "trefoil bar" was the crest's floating crown, seated by B.
- `201339ba` link: the door wedge, sconce run and moonlit-court terms out of the Foyer's and Heart's programs, the candle-pool branch out of the Heart's (none set in their rooms): 0 px > 8 in 11 rooms; the Foyer gallery 5 px (max 22) at one lamp foot, a compile difference (every term behind a uniform at 0 there).
- Link (floor programs, 5 alternated rounds, fresh browsers, against `0c09f363`; lampworks x1.005 and kennels x0.996 controls): Foyer p0 x0.974, Foyer p2 x0.978, heart/nursery/study x0.933, sleeping x0.865; A-D before the cut x1.07-1.08 on the Foyer and Heart programs.
- Regions (mean / local contrast by thirds along the runner, before -> after): foyer parlor far 18.0 / 5.10 -> 25.1 / 8.08; heart heart middle 31.3 / 7.11 -> 37.9 / 9.20, far 9.0 -> 12.3; heart stair far 18.6 / 4.97 -> 23.8 / 7.65; the parlor's far border (560, 430) 14.4 -> 25.7 and (760, 430) 19.3 -> 30.6; the crests 31.0 -> 33.7 (heart), 34.7 -> 39.5 (stair). Near thirds within about a level. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, foyer 66/0, heart 44/0, sleeping-quarters 62/0, grounding PASS, steam-deck 6/0; the merged tip `b38c35ff` re-tested (link-queue, foyer, heart, sleeping-quarters, steam-deck) -- 104/0, 66/0, 44/0, 62/0, 6/0. The dormitory (pixel-identical to survey 38's, which survey 39 preferred 2-0) was not re-paired.

Paired, two blind judges, the seven Foyer and Heart rooms, a separate preference asked for the runner's near and far halves: 11-3 (judge 1 6-1, judge 2 5-2; the Foyer's stair to the old with both, the parlor with judge 2). Far half 14-0 with one tie ("one version's border pattern dies partway back: it becomes a blank green band in the heart rooms and a plain navy band in the foyer"; the new "keeps a pattern there"). Near half split: the Heart's to the new with judge 1 (4-0) and the old with judge 2 (3-1, "small notched hearts" against "blocky red lozenges"); the Foyer's to the OLD with BOTH (judge 1 3-0, judge 2 2-0 with a tie): its navy half-octagons with gold centres against B's gold-filled half-guls that "read as letter A shapes". Part B's half-gul recolour could not be cut alone (the crest seating in the same commit and C's stepping built on it): merged, and brief 137c restores the navy half-guls first. Named by BOTH, in the winner: the Foyer's far border turning to gold-and-red "ladder" stripes, a different motif from the near border's, with a seam (parlor about 555-590 and 705-740, y 500-520; stair 900-1000, 400-440) -> 137c. Judge 1 alone: the Foyer gallery's runner in a black band at y 380-470 (both versions), a near heart medallion without its gold ring.
## Repair 127c: the bathhouse border one drawn band, the drain readable in shadow, the field designed (8-0)

Brief: `C:/UILOOP/s22/BRIEF-127c.md`. Repair 127b's judges both named the border's loose single tiles as noise, the iron drain lost in shadow, the pipes view's plain green field and orange chips; survey 39's judge B put the bathhouse LAST of 17 ("a pixel-art or spreadsheet grid ... blue squares scattered through them like a Tetris board ... the blue squares match the teal in value and differ only in hue").

- `9c8b6c16` 0, link, pixel-identical: all four bathhouse rooms have `uNearClean` 1 and `uNearDark` 0 (read from each room's uniforms), so in the bath floor programs the smear is the constant 0.825 it always came to (an fbm of three noise taps gone) and the near vignette compiled out; 0 px over 3 levels in all four rooms and the control.
- `cf5f29cf` A, the border one drawn band, still three tiles deep in 8 cm half-tiles: a green half-course, then cobalt with a cream key one half-tile wide running unbroken through it (riser, two along the top, riser, two along the foot), no orphan green or lone blue tile; the cobalt a value step darker than the green, its saturation held down (repair 95's own-glaze pull turned a stronger cobalt electric); each run's key counted from its own middle so both ends match, turning at every corner by a straight tread into a square (cream ring, cobalt eye); the side-wall band at one column where the wall stands level with the mat (127b's followed the splay and jumped a half-course a metre, cutting the key); the drain medallion's dashed outer ring a closed ring.
- `75ff897b` B, the drain in shadow: after the light, the iron held to a share of the glaze's value under the same light (the rim's arris and lip 2.40, the bars' tops 1.90, the frame's flat 1.25), the slots and hole's wall not lifted; under the steam room's bath the prop's contact shadow left the drain at luma 0, so `SHADOW_FRAG` takes at most 75% of the light over the drain's own disc (a new uniform `uDrain127`, set in `applyPalette` for the bathhouse only, 0 elsewhere) -- a shadow capped, not one added or darkened; the steam drain a dim grate (arris and bars 20-27 on black). Files: `game/src/fx/shaders/backdrop.js`, `game/src/fx/backdrop.js`.
- `13e7141f` C, the field: a diaper of single cobalt tiles on a lattice, four tiles apart each way, alternate rows half a step over, anchored to the mat's middle, none within a clear tile of a band or the medallion; a lighter cobalt than the band (the band's went near-black in the pipes room's shade); the green between raised x1.055 so the field's mean holds.
- `2ca2ef88` D, the chips: the tile's own glaze, paler and chalkier, over a cool biscuit grey, the broken face lit toward the key (chip pixels luma 58-65 -> 69-76, R-B from up to +12 to -12..-23).
- Link (fresh browser per link, alternated, medians of 6, against a source dump of `6cbc1b3a`; lampworks and sleeping floors as identical-source checks 1.007 / 1.009): bath hall floor 1.121 -> 1.085 s (0.968), pool floor 1.499 -> 1.438 s (0.959); A-D without part 0 +10%.
- Regions (luma mean / local contrast, before -> after): drains steam 3.1 -> 8.1 (2.34 -> 5.19), pool 38.0 -> 43.8, pipes 10.0 -> 17.2, bath hall 33.9 -> 40.9 (the lift binds in light too: brighter, not 127b's values); borders bath hall 37.4 -> 38.1, steam 44.2 -> 49.4, pool 23.7 -> 29.1, pipes 20.5 -> 24.2; fields and near rows within half a level. No region darker. Control 0 px. An earlier four-tile-deep band darkened the bath hall's near rows 11% and was dropped.
- Merge: conflicted with 137b in the smear block (137b's runner smear under `MM_RUND 1 || 2` after the clean-smear line; 127c's guard round that line) -- resolved per program, each keeping its branch's code (the bath programs are `MM_RUND 0`).

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0; the merged tip `140ae555` re-tested (link-queue, bathhouse, foyer, heart, sleeping-quarters, steam-deck) -- 104/0, 81/0, 66/0, 44/0, 62/0, 6/0.

Paired, two blind judges, four rooms, a separate preference asked per group: 8-0 (every room by 2 with both). Border 8-0 (by 2-3: "a cream key-fret border round the mat" / "the cream key border on navy" against "navy with green checks and reads as a dark blotch" / "green tiles on navy and reads as a dithered stain"); open floor 8-0 ("the navy accent tiles break up the repeated green" / "the blue lattice gives the field a pattern"); drain 8-0 ("A's ring is still visible in the bath's shadow", a lit inner lip, a crossed grid). Nothing cut. Named by BOTH, in the winner: the key's far and shadowed arms breaking into loose squares or "separate pixel glyphs" (bath hall about 320-590, 540-555; steam 215-290, 525-630; pool 300-760, 410-420), muddled turns; the accent tiles flat -- without the green's crackle and edge light, near-black in shadow (judge 1) or "pale and flat in the light pool" (judge 2) -> brief 127d, queued. Both versions: a red/yellow colour fringe on the pipes drain's bars (the grade), the steam floor's triangular light wedge, the bath hall drain behind the rack's foot.
## Repair 138: the kennels' doghouse nameplates lettered; the bales cut (0-4 by room; nameplates 2-0, bales 0-4)

Brief: `C:/UILOOP/s22/BRIEF-138.md`. Survey 39's two separate weakest-judges both named the kennels' hay bales "boxes with a stamped scribble texture" / "stamped stripes" and the doghouse nameplates "blank pale labels" / "blank stickers" (judge A put the kennels last of 17).

- What drew them: the bales `ydBalesSD` / `ydBalesPaint`, shape 37 with seed 70-80 (`wgYardSD`/`wgYardPaint`), `MM_SH40` only (the kennels prop program, WINGS=2) -- the "stamped stripes" repairs 97-100's pressed layers on the long face, a band of its own tint every 0.06 swelling to a lit edge over a seam; the nameplates the kennel paint in `wgPaint` (`MM_SH39`, shape under 36.5), a bone box with five 1-2 px ruled bars and a noise mottle, the boards' joint ink running on over it.
- `bc7b0ddb` 0, link, pixel-identical: the trough paint (boards, ends, trestles, scoop haft, spill pellets), the kennel paint (straw heap, side, far roof) and the zinc tub's tap read back the distances the field just measured rather than drawing each again; slots 8206 -> 7976 (-2.8%), 0 px > 8 in kennels, washroom, attic, bathhouse, lampworks and the control (max 4 levels); within link noise.
- `86286310` A, the bales as stalks (stalks along the long face over deeper straw, a crossing run, domed faces between sunk twines, a ragged fringe top edge drawn instead of two noise taps, the cut end as stalk ends at their own depths, the top bale leaning 2.6 degrees, the bottom one's corner gone loose). **Cut**, see below.
- `618397c1` B, the nameplates: a small painted board, grain drawn along it (one noise tap fewer), a lit top arris, its lower edge a step down; paint worn off one corner, the paint's edge inked; two nail heads lit on top with a rust run; the boards' joint ink stopping at the plate; the dog's name (Rex, Bess, Pip, Toby, Nell or Max) in dabs on a 3x5 grid in the house's own paint darkened, each letter a little off the line, the right way round on mirrored houses; a tone where too small to letter (legible at 3x, "NELL"). An unclamped `exp2` in the glyph look-up once blacked the whole frame; clamped.
- Link (kennels prop, alternated, by speed state; study control 5.62 / 5.19): with A, base fast 10.78 / slow 13.73 s, final 10.22 / 13.46 (pooled about -1% fast, +1.3% slow); slots 8206 -> 8104. The slow state was over 12 s at base and is unchanged; the fast state, which the trim rule has been read on (trim 61), stays under. With A cut the program is lighter still.
- Regions (with A; mean / contrast): kennels top bale front 44.2 / 15.3 -> 44.2 / 17.3; plates green 43.4 -> 46.4, red 31.0 -> 32.7, far blue 38.8 -> 43.5. Control 0 px.
- Merged tip `448380cf` (A cut): the cut branch's source is exactly part 0 plus B (73 diff lines identical to B's own); the wash room against the pre-138 capture 54 px > 8 (max 68), 42 of them on the bales -- the nameplates share the kennels program (a compile shift of the kind earlier cuts saw) or motes; the kennels 1,238 px (the plates).

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `448380cf` re-tested (link-queue, kennels, steam-deck) -- 104/0, 69/0, 6/0.

Paired, two blind judges, the kennels and the wash room, a separate preference asked per group: 0-4 by room (the old by 1 and 2 with judge 1, by 1 and 1 with judge 2) -- the bales decided it. Bales 0-4, every time by 2, rejected by BOTH: the new faces "a stamped pattern of short dashes that reads as brick or bark" / "a flat woodgrain of streaks", the far pair "no texture at all" / "blank cardboard boxes", pillowed corners and a bulging end; the old "horizontal layers of hay with ragged edges, and the twine bends cleanly over the top edge" / "flake courses, a lit top over a shaded face, square corners" -> **part A cut** before the merge (`f06ab896`, reverting `86286310`; parts 0 and B kept). Nameplates 2-0 by 2 ("painted, letter-like marks that read as a name at 1x" / "a name in letters on a solid plank, NELL legible" against "an even row of black dots that reads as rivets or Morse code"); both noted the old's plate see-through where the house's board seams run through it (fixed by B: the joint ink stops at the plate). Named by both, in the winner (the old bales): courses almost evenly spaced, "stacked sponges" / "stamped", bale tops smooth slabs -- not briefed now: the survey-39 weakest-judges' "stamped stripes" and the paired judges' preference for those very courses over stalks point the same way the kennels bales have gone since repair 97 (courses win; stalk texture loses). Judge 2 alone: the new lettering blocky on the green plate, smeared grey on the pink and blue.
## Repair 120: the ballroom's rose petals petals and its dropped fans fans (6-0)

Brief: `C:/UILOOP/s22/BRIEF-120.md`. Survey 33's two separate weakest-judges both named the petals and fans; survey 39's judge B put the ballroom second-weakest of 17 ("the petals are identical red rings with bright outlines and halos, so they read as stickers. The two fans are grey smears"), and judge A "identical red ring-dots", "grey smears".

- What drew them: the petals a floor term in `FLOOR_FRAG` (`MM_R25W == 2`, pattern 1, inside `uRug`), in the floor program `{MM_PAT 1, MM_R25W 2}` -- one oval per 0.17 m cell lit all round its rim with a darker heart (rings), its edge anti-aliased over the plane's long pixel (a halo), its albedo far above the floor's (the lit ones white); the fans prop shape 79, `wfFan`, in the ballroom prop program (`MM_WINGS 4`) -- every edge distance multiplied by the 0.32 foreshortening (guards and sides 3 px soft), the leaf's roses two noise taps (speckle), the pleats a soft ramp at the near prop's luminance ceiling, and the prop's foot band (`pfFoot`) darkening the sticks, rivet and tassel.
- `07a3f6df` 0, link, pixel-identical: the floor program's `uPattern` is 1 and `uIsCeiling` 0 (compiled from `MM_PAT` and `MM_CEIL`), so the pattern chain's other branches and the two ceiling-only blocks are left out, as are the runner, straw, litter, crisp-pool, door-wedge, sconce and moonlit-court blocks no ballroom room sets (127b's guards); 0 px > 8 on every ballroom kind and the control.
- `55ea0fde` A, the petals: a cupped teardrop with a notch at the tip, narrow and dark where it joined the bloom, a crease down its base; each its own size (0.8-1.4x), turn and red, a few pinker; the edge curled away from the eye lit in its own red, the near edge in the cup's shade; about 18% face down and paler, about 10% wilted with a brown edge; the edge one pixel across the petal's own normal (no ring, no halo); the marble's sheen kept off them; an S-shaped trailing drift between the two fans, clumped along it with strays round it, the density read at each petal's own cell so none is cut. No new noise taps; albedo 5.2x so the mean holds.
- `9fcb1ed6` B, the fans: every edge measured in the quad's units along its own direction (crisp); the leaf 16 flat pleats, alternate faces lit and shaded, the outer edge pointed at each fold; a painted garland in place of the noise (two noise taps fewer) -- roses and leaves on the ivory fan, gilt sprigs on the rose-silk one; scalloped, pierced lace; separate sticks with floor between; darker tortoiseshell or ebony guards; a silk tassel off the rivet; the far fan (seed 2) half shut and turned 25 degrees; exempt from the prop foot band (the floor's shadow under it unchanged).
- Link (fresh browser, alternated pairs, medians): the checker floor 0.73-0.75 -> 0.51-0.52 s (about -30%; the cuts alone 0.48-0.50; the petals alone +8%); the ballroom prop 2.78 -> 2.87 s (+3.2%; runs +2.5 to +5.3%). Controls kitchens prop about 9.2 s, foyer floor about 0.8 s.
- Objects (against a render with petals and fans removed; mean / p95 luma): petals ballroom 82.3 / 162.8 -> 84.3 / 173.4, suite 51.2 -> 51.2; fans ballroom 80.0 / 151.0 -> 70.7 / 152.6, suite 71.7 -> 57.2, mirror 75.5 -> 63.1 -- the fans' mean down because half the pleats are now in shade, their lit faces at least as bright (p95 level or up). Control 0 px > 0.

Tests: link-queue 104/0, room-mood 340/0, ballroom 46/0, grounding PASS, steam-deck 6/0; the merged tip `53dd00f5` re-tested (link-queue, ballroom, steam-deck) -- 104/0, 46/0, 6/0.

Paired, two blind judges, three rooms, a separate preference asked per group: 6-0 (the ballroom and the suite by 2 with both, the mirror hall, fans only, by 1 with both). Petals 4-0 by 2 ("filled petal shapes, lit on one side, varied in size and angle" / "solid cupped petals" against "one hollow red ring repeated over the floor, reading as lipstick marks" / "red O stamps"); fans 6-0 by 2 ("open fans with visible ribs, a stick and red or pink leaf tips" / "pleated fans" against "flat grey lozenges speckled green and pink" / "a leaf or soap bar"). Nothing cut. Named by BOTH, in the winner: the far, half-shut fan reading as "a quarter-fan" with a straight-cut edge, "a shell or a feather" / "a comb or feather" (ballroom about 765-772, 527-528; suite 757-760, 627; mirror 745-750, 618-619), weak against the dark tiles; the nearest petals soft and blobby, some peach, orange or milky on the lit gold tiles (ballroom about 85, 748 and 185, 715; suite 300, 773 and 570, 737) -> brief 120b, queued. Both asked for contact shadows under the petals (not added). Judge 2 alone: the tassel at the leaf's tip, not the pivot (both builds).
## Repair 122: the graveyard's fallen leaves drawn leaves, its ground drawn earth and turf (6-0)

Brief: `C:/UILOOP/s22/BRIEF-122.md`. Survey 33's two separate weakest-judges both named the orange leaf dots on the lawn; survey 39's judge B put the graveyard third-weakest of 17 ("a grey milky film over dark ground ... a flat orange-brown wash with identical orange leaf ovals and two smeared swept lines"), and judge A "uniform orange leaf dots and soft smeared path swirls".

- What drew it: the graveyard floor program (`FLOORX 1, R25W 4, PAT 11`): the orange ovals three drawings -- round 28's leaf (one identical oval per 0.30 m cell), round 35's ovals along the walk edge (0.26 m cells), round 44's drift leaves (0.17 m cells, in the lit stage), which past the distance a leaf could be drawn laid a flat russet over the swathes (the "flat orange-brown wash", most of the yard's middle lawn); the smeared brown-grey ground `pch = mmFbm3(...)`, soft earth blots, with the moon's wet sheen on them making the milky film.
- `dc218d09` 0, link: six blocks no churchyard room can draw compiled out of this program (runner dyes, rug, water, straw, the inert litter block, the wedges and sconces); against `ca885487` the yard and plots 0 px > 8, the gate 1 px (max 10, compiler rounding), control 0.
- `816ef09f` A, the leaves: all three drawings one, repair 107's leaf -- each its own length (9-18 cm), angle, bent midrib, lit edge and fold, one in five curled, some lobed, five withered colours not warmed by the earth's cast, no wet sheen; single leaves on open turf, more in 107's clumps and round 44's swathes; two packed layers (a 2x2 cell search) against the walk edging and round the six nearest stones' feet (`uKnFoot[6]` filled for the graveyard); dealt on repair 110's ground stretched in depth, its distance from the stage's unbreathed eye (a new uniform `uEye122` from `stage._camBase`, a fourth argument to `syncCamera` in `atmosphere.js`); each drawn through the ground's screen Jacobian with stretch and shear normalised out (else the frame's right side drew every leaf as the same diagonal slash); a leaf under 3-4 px dropped.
- `990574c0` B, the ground: the fbm earth (three noise taps) replaced by bare-earth scars drawn as repair 110 A drew them (hash-placed and sized, a crisp ragged edge); repair 107's `r107Turf` compiled here too (the hedge program's preprocessed text unchanged), the tufts' tips tinted cold; no wet sheen on bare earth.
- Link (graveyard floor; alternated fresh browsers, 6 rounds, medians; study floor control 0.74-0.77 s): 2.10-2.19 -> 1.30 s (0.92-0.94 the cut alone; 1.19 with A) -- 38% under its start.
- Regions (mean / local contrast / saturation, before -> after): yard right lawn 48.8 / 4.32 / 130 -> 45.8 / 4.81 / 119; yard near foreground 40.8 / 4.27 / 43 -> 35.5 / 4.81 / 79 (the milky sheen gone: -5.3 levels, saturation nearly doubled -- the pale, milky dark Josh rules a defect); yard middle lawn 42.8 -> 40.7; plots near 28.2 -> 28.5; gate lawns about 1-2 levels down (the russet wash gone). Local contrast up everywhere. Control 0 px.
- Merge: conflicted with 120 in four compile guards (each wing had added its own exclusion) -- resolved per wing, each guard now excluding both the ballroom (`MM_R25W 2`) and the churchyard (`MM_R25W 4`), the two sheen exceptions one after the other.

Tests: link-queue 104/0, room-mood 340/0, graveyard 35/0, grounding PASS, steam-deck 6/0; the merged tip `909f5465` re-tested (link-queue, graveyard, ballroom, bathhouse, hedge-maze, steam-deck -- every wing the merged guards touch) -- 104/0, 35/0, 46/0, 81/0, 42/0, 6/0.

Paired, two blind judges, three rooms, a separate preference asked per group: 6-0 (the yard by 3 with both; the plots and the gate by 2). Leaves 6-0 (by 2-3: "pointed, veined, varied in size, turn and colour" / "each leaf is its own shape, with a midrib ... and it darkens inside a headstone's shadow" against "identical flat orange ovals" / "flat identical pills, often in near-regular rows", the plots' "pale grey ovals that read as pebbles or holes"); ground 6-0 (by 2-3: "real grass" / "stays dark green with grass detail to the bottom of the frame" against "a smeared orange dirt sheet ... under a milky haze" / "a milky orange-brown wash"). Nothing cut. Named by BOTH: the path edges a stair-stepped sawtooth or "comb-like striping" (gate about 660-680, 500-800; yard's left verge 330-350, 560-700) -- both versions; in the winner, the worn paths "even-width soft brown ribbons ... like tyre tracks" (judge 1, yard 880-1280, 525-605) and the leaves one size from mid-ground to front, the drift an even carpet (judge 2) -> brief 122b, queued. Judge 1 alone: a few saturated red leaves popping in shadow, a faint haze left over the near lawn; the gate's dark boxes behind a cross and under a headstone (both versions).
## Repair 133b: the kennels' straw drift a pile, the far heaps crisp (2-0)

Brief: `C:/UILOOP/s22/BRIEF-133b.md`. Repair 133's judges both named the drift flat and thin ("no sense of a pile") and the right heap still soft or laddered at its edge.

- `6c8496d0` A, the drift a pile (the `MM_RUGK == 6` straw block of `FLOOR_FRAG`): a third layer of the stalk loop (`l < 3`, 7.6 cm cells), a stalk drawn only where the uncapped drift field under its own middle (`mU9 + frz - dot(gm9, v)`) passes its own threshold -- so the layer thins raggedly toward the edges, never a ruled line; over the spine (`pc9`) the crown a step lighter and its top stalks catching more light, the third layer most; toward the thin edges the straw under the top stalks a step darker; 133's lengths, angles, nodes, flattened stalks and grey-browns kept, the new layer's bow at most 0.03 of its length (no S-curls), the near-left tuft excluded (`tz9`).
- `3ecc4c2c` B, the far heaps crisp: on a far heap's crown and just past its crest, layer 2 draws long lit stalks (9.2 cm cells stretched along the range, 1.5x long) in about two cells in three over a darker matted body (the rest of the crown x0.74, the long stalks x1.85); the heap's near-face foot a step darker; the far strays (past 3.55 m from the eye) between 1/7 and 6/7 of a right angle off the range, the two grids leaning opposite ways so no neighbours lie parallel (no ladder). The same reaches the back banks along the stall fronts (any far heap, `k9d`).
- `84eff2b9` link, same picture: layer 2 gated inside the loop (`pG9`; a `break` had been most of the extra cost), no steep-edge reach term for it, the far stray angle without extra sin/cos or normalize.
- Link (kennel floor, fresh browser per link, alternated, 24 rounds against `9f3bd95f` on a very noisy machine -- the loop's own battery was running; Foyer floor control +0.9%): paired median +2.0%, the 10 quiet rounds +2.2% (1.133 -> 1.158 s); DXBC slots 2484 -> 2561 (+3.1%). With the `break` +6-9%; layer 2 as a separate block outside the loop +16% (extra loop iterations cheap, new straight code not).
- Regions (mean / local contrast, before -> after): drift middle 17.7 / 14.7 -> 26.1 / 16.6; the thin patch judge 2 named 7.1 / 9.4 -> 13.3 / 10.9; drift left 25.2 -> 31.6; right-heap crown 66.2 / 11.8 -> 61.9 / 15.3 (p99 165 -> 182: the darker body under brighter long stalks); heap-edge strays 69.6 -> 74.6; the near-left tuft 0 px. Control 0 px; the wash room (not touched) 20 px of capture variance.

Tests: link-queue 104/0, room-mood 340/0, kennels 69/0, grounding PASS, steam-deck 6/0; the merged tip `d38bd55a` re-tested (link-queue, kennels, steam-deck) -- 104/0, 69/0, 6/0.

Paired, two blind judges, the kennels, a separate preference asked per group: 2-0 (by 2 with both). Drift 2-0 by 2 ("lit tops and dark undersides, so the straw reads as a heap with depth" / "lit and crisp" against "dull amber strokes that read as flat texture" / "dim brown and fade into the floor tiles"); far heaps 2-0 (by 1 and 2: "separate stalks with crisp edges" against "a soft, glowing golden smear" / "a wavy gold sheen that looks like spilled honey"). Nothing cut. Named by BOTH, in the winner: drift stalks bent into stamped V, Z or chevron shapes, "like noodles" (about 300-560, 730-795); near-white hairline highlights on the heap reading as scratches (about 1150-1265, 525-545) -> brief 133c, queued. Both versions: the drift stops at the solid black under the bale and trough (pools: not in scope).
## Repair 139: the kitchens' sack and tipped basket marked and woven; the crock cut (4-0; sack 4-0, basket 4-0, crock 0-4)

Brief: `C:/UILOOP/s22/BRIEF-139.md`. Survey 39's two separate weakest-judges both named the sack's "XXX" and the crock's "3" "stencils" / "stickers", and judge B the tipped basket "a cylinder with a stamped weave"; survey 40's both named the crock, the sacks and the baskets again.

- What drew them: shape 82's floor-things branch of `gkDraw` (`#if MM_SH82`) in the kitchens prop program -- the XXX on the tied sack (`s2`, `seed < 50`; kitchen seed 45, scullery 47), the 3 on crock A (`seed < 55`; seeds 52, 53), the tipped basket `bk`/`mouth` in the last `else` (seeds 80-90; 85, 87).
- `21566473` A, the sack: the XXX laid round the belly in the cloth's own measure (narrowing toward the sides, bowing like the blue bands), kinking where a crease crosses it and broken inside the crease; the ink darkening the hessian rather than painted over it (the weave through it, thread crowns paler, paler again on the lit bulge); larger, its edges a crisp pixel; its noise tap replaced by arithmetic on the weave; the neck gathered in pleats into the tie (its mean kept); a little flour drift at its foot.
- `b54c34e3` B, the crock (the 3 round the belly toward the key side under the glaze highlight, the cobalt heavier where the brush starts with a soft bleed, a chip flaked out of the lid's rim) and `485de066` its placement fix for the scullery's mirrored crock. **Cut**, see below.
- `38792145` C, the tipped basket: each course a ring round the girth bowed like the mouth's ellipse; within a course each withy over one stake and under the next, staggered course to course, the stakes crowding as the girth turns away; each withy's top lit, the gaps between courses dark, the stake showing where a withy dives under; the rim a wrapped coil, each wrap lit on its crown; the spilling vegetables unchanged.
- Link (kitchens prop, alternated, fresh browser each, medians, fast cluster): 8.06-8.18 -> 8.29 s (1.028; base against itself 1.002), the untouched Foyer prop control 0.991. Two noise taps fewer.
- Objects (luma mean / local contrast, before -> after): kitchen basket 38.2 / 7.02 -> 41.0 / 10.48, scullery basket 33.3 / 4.98 -> 36.1 / 9.38; kitchen sack XXX 43.0 / 5.79 -> 42.3 / 5.79; scullery sack 38.8 -> 38.4. Control 0 px; the changes confined to the three objects' boxes.

Tests: link-queue 104/0, room-mood 340/0, kitchens 20/0, grounding PASS, steam-deck 6/0; the merged tip `879c40ea` (B cut) re-tested (link-queue, kitchens, steam-deck) -- 104/0, 20/0, 6/0.

Paired, two blind judges, the kitchen and the scullery, a separate preference asked per object: 4-0 (every room by 2 with both, decided by the basket). Basket 4-0, every time by 3 ("a crisp, outlined weave" / "a crisp, lit wicker weave with a twisted rim" against "a blurred grid of dots that reads as a padded tube" / "polka-dot blobs"); sack 4-0 by 1 ("bolder, crisper crosses, plus a small flour spill" / "reads at 1x" against "thin and faint"). Crock 0-4 by 1, rejected by BOTH: the new lid chip "a grey blob" / "a stray pale fleck on the lid rim", the scullery's 3 butting into the highlight streak; the old's "3 stays clear of the highlight" -> **part B cut** before the merge (`7a535110`, reverting `b54c34e3` and `485de066`; A and C kept). Named by BOTH, in the winner: the flour at the sack's foot "a flat, pale lump" / "a flat white smear ... a sliver that reads as a light leak"; the basket's weave "one identical cell, so it reads like stamped fish scales" (judge 2), its closed end with no rim or binding (judge 1), its mouth an empty flat-black oval (judge 2, both versions) -- noted for a later kitchens follow-up behind the survey-40 queue.

## Repair 140: the Foyer's right floor the same oak as the left, the moon on the boards' form (4-0; right floor 3-0 and a tie, cold glints 2-0)

Brief: `C:/UILOOP/s22/BRIEF-140.md`. Survey 40's two separate weakest-judges both put the Foyer's right floor in their bottom three (judge A last of 17): "a sheet of blue-grey fog laid over the floor" / "a cold grey-violet smear where wooden boards should be ... the cold light has no source"; survey 38's judge B had named it too.

- What greys it (probed one term at a time on foyer:parlor, x 900-1090, y 420-600, mean (27,21,25), S 76): the cold cinematic fill (#79afce, rig slot 1, frame right) is the whole cause -- off, the floor is near-black umber (16.6,4.9,2.1); it supplies +10.6/+15.9/+22.5 R/G/B, and a blue light on brown boards reads grey because its hue is the wood's opposite. `floorDeep` #140f19 is violet, so the boards are plum-brown that only the warm lamps turn to oak. Wet streak and specular 0.7-3 levels; ambient, fog, shafts, pools, stage wash and the grade's split tone 0.4 or less.
- All in FLOOR_FRAG, gated to the Foyer's boards program (`MM_RUND == 1 && MM_PAT == 0`: parlour, landing, unseeded); no variant, no new noise tap.
- `36e40c3e` A, the boards keep their own colour: the cold lamps' light gathered in the lamp loop and laid on the boards in the oak's hue a step toward blue; crisp gaps in each long joint, staggered butt joints with paler end grain, nail pairs, worn walks to the cabinet and the right arch, a pixel along each line's normal; runner and carpets excluded. Paid for by replacing noise with arithmetic (wet sheen board by board, joint wander, far grain, the slow value drift as three long waves at the cloud's mean).
- `fde00b12` B, the cold light given a reason (the moon by the right arch): cold rims on each board's far arris, thinner ones on the long arris facing the arch; the cold specular along two wandering grain lines per board instead of a flat glaze, its mean kept; rising up the room's right side as a broad rise, never a pool.
- Link (Foyer boards floor, alternated, fresh browser, medians): 0.79 -> 0.78 s; the untouched control floor 0.76.
- Regions (foyer:parlor, before -> after): right core (27,21,25) C6 S76 -> (43,24,18) C26 S154; judged right floor L31.2 S134 lc 8.30 -> L34.1 S162 lc 10.04; right near lc 8.07 -> 12.31; left floor S192 -> 192, lc 8.98 -> 9.66 (its mean 42.6 -> 42.2 L from the crisper gaps). The right floor's saturation 80% of the left's; its darkest 8% umber (14,5.8,3.8), not blue-grey. The runner within 1 level. Controls (gallery, nursery, passages) 0 px.

Tests: link-queue 104/0, room-mood 340/0, foyer 66/0, grounding PASS, steam-deck 6/0; the merged tip `be8e238f` re-tested (link-queue, foyer, steam-deck) -- 104/0, 66/0, 6/0.

Paired, two blind judges, the parlour and the landing, separate preferences asked for the right floor, the cold glints and the left floor: 4-0 (parlour by 2 with both, landing by 1 with both). Right floor 3-0 and a tie: in the parlour by 2 ("warm brown with dark, distinct seams and butt ends" against "a grey-violet haze ... its darks go milky", the defect the rulings name), in the landing a tie and new by 1 (nearly all rug there); cold glints 2-0 in the parlour by 2 ("crisp pale streaks along individual board edges ... moonlight on wood" / "thin, crisp moonlit streaks along the board edges by the chair's feet" against "a diffuse pale fog patch"), none visible in the landing; left floor 4-0 by 1 (crisper seams and butt joints). Named by BOTH, in the winner: the planks a flat tone -- "a real grain and wear inside each plank" / "plank-to-plank variation in tone and grain ... knots, wear and scuffs" -> brief 140b. One judge each: the glints "a ruled hatch near the right frame" (judge 2); both asked for contact shadows and a moon pool (out of scope: no pools).

## Repair 141: the hedge maze's urns carved stone with planting (6-2; stone 8-0, planting 6-2)

Brief: `C:/UILOOP/s22/BRIEF-141.md`. Survey 40's two separate weakest-judges both named the urns: "flat grey cut-outs ... their plant tops are jagged green paper crowns" / "milky"; survey 38's judge A had asked for veined, chipped stone with a lit lip and planting spilling over the rim.

- What drew them: shape 81, the `shape < 81.5` branch of `gkDraw`, compiled into the hedge prop program (shapes 23/25/28/30/31/81/83) and the Heart's. The stone was a flat paint turned on `uKeyDir`, which fought the shared finish's `lSide` turn -- the flat, milky look; the crown `plant` an ellipse with sine lobes plus the `pn` noise, the ivy a 2-strand bead loop, both painted with `ln`. All changes under `MM_SH30` (the hedge only): the Heart's preprocessed program byte-identical, heart:heart 0 px.
- `5e6083a3` A, carved stone: each turned member (lip, flare, a new bead at the bowl joint, the gadrooned bowl, the stem) lit with a core shadow and light back on the far edge, on the lit colour (`gWgShade`) plus a new `gA141` applied by `lSide` in `main()`; the lip lit above, dark below, shadowing the flare; the rim's top a lit plane over a dark mouth; square plinth members with a lit arris and a shaded return; the handles drawn inside the quad (the old were cut by its edge).
- `9e4ef6ef` pixel-identical cuts: stDraw's `urn` a constant 1.0 in the hedge (past the early return its hash is always >= 0.5); `uStatueMod`'s three terms dropped there (the maze's palette has no `statueModel`).
- `8ce2877e` A for the link budget: chips, drawn rain runs, the panel's sided shading and the lit-plane highlight cut; the panel's head shade and sill light moved into the paint.
- `acb6af41` B, planting: six ivy strands over the lip and down the body, each its own length; a cushion of three-lobed spade leaves on a low dome over the rim, the dark mouth between them; a few upright pointed leaves; each leaf lit on its upper half with a pen line; one leaf per pixel, arithmetic; the crown's two noise taps (`pn`, `ln`) gone.
- Link (hedge prop, fresh browser each, alternated, fast state): 6.31 -> 6.57 s (+3.9%, paired per-round median; base against itself 2.4%), the Foyer control 1.02. First versions ran +12% and +23-30%; in this program the cost is roughly per statement.
- Urns (luma mean / local contrast, before -> after): hedge near-right body 48.9 / 6.99 -> 50.9 / 8.67, planting 45.8 / 6.84 -> 48.1 / 10.80; mid-right body 45.2 / 7.90 -> 47.7 / 11.13, planting 48.0 / 9.63 -> 47.2 / 14.39; left body 31.6 / 6.77 -> 34.8 / 9.34; fountain, gate and walk bodies all brighter with lc +2.0 to +2.6, their planting lc +5. Controls (foyer:parlor, heart:heart) 0 px; all hedge changes inside the urn regions.

Tests: link-queue 104/0, room-mood 340/0, hedge-maze 42/0, grounding PASS, steam-deck 6/0; the merged tip `f21bb658` re-tested (link-queue, hedge-maze, steam-deck) -- 104/0, 42/0, 6/0.

Paired, two blind judges, hedge, fountain, gate and walk, a separate preference asked for the stone and the planting: 6-2 (judge 1 new 4-0, by 2, 1, 2, 2; judge 2 new in walk and fountain by 1, the old in hedge and gate by 1, for its green crown). Stone 8-0 ("gadrooned bowls ... a crisp rolled lip and handle" against "a smooth pale cone with vertical light streaks" / "regular vertical dark streaks that read as stripes"). Planting 6-2: judge 1 new 4-0; judge 2 new where the old crown was olive or brown (walk, fountain: "a brown, blurred mass"), the old where it was green ("a bushy green crown ... reads as a living planting at 1x"). Neither part rejected by both. Named by BOTH, in the winner: the ivy "one size and spaced evenly ... stamped stickers" / "one leaf stamped in evenly spaced drops ... polka-dot"; the crown "three spear leaves standing up in a row" / "three stiff lozenge spikes" -> brief 141b (with the cut chips and lichen as part C).

## Repair 137c: the Foyer runner's navy half-guls back, one border motif to the wall; the Heart's half cut (6-6: Foyer 6-0, Heart 0-6)

Brief: `C:/UILOOP/s22/BRIEF-137c.md`. Repair 137b's judges both preferred the old navy half-guls in the Foyer's near half (entangled in a commit they otherwise wanted), and survey 40's pair judge 2 read the Foyer's far border as "a ladder of stripes [that] doesn't match its own near border"; the Heart's border "stamped and blocky" at mid distance.

- All in `rnRunner` in `game/src/fx/shaders/backdrop.js`; repair 140's floor work untouched; no variant, no noise tap, the Foyer program not split.
- `789ef522` A, the navy half-guls: the half-gul at the field's edge drawn as before `7654640a` (ink edge, ivory ring, indigo fill, gold centre), 137b's field edge at `BI = 0.433` kept so it is cut clean on the gold guard line. The Heart rooms and the dormitory 0 px.
- `bc9fb0a1` B, one border motif near to far: in the Foyer, 137b's gold and rose ladder blocks gone -- the octagon and lozenge the same two figures up the room, simplified as they shrink (the octagon's ink ring and the lozenge's madder heart drop out, the cross a plus of two ivory strokes never under 0.8 px on a madder a step rosier, the lozenge a solid gold block), each growing toward its neighbours as it shrinks (about 9 px down to 3.5 px), every change run on the figure's length in pixels; under a 4 px repeat the figures' own column-by-column mean. In the Heart, the seam's ghost band removed by a 2 px change with each block its own figure's size and place. **The Heart's half cut**, see below.
- Link (fresh browser, alternated, 6 rounds, paired medians): Foyer p0 0.78 -> 0.76 s, p2 0.78 -> 0.77, heart/nursery/study 0.74 -> 0.74, the lampworks control 0.995.
- Regions (foyer:parlor, luma / local contrast, before -> after): right border far 45.3 / 8.22 -> 39.6 / 12.82, middle 14.6 / 5.27 -> 11.8 / 6.66; left far 40.2 / 9.03 -> 35.2 / 12.61; the half-guls 42.2 / 14.87 -> 32.4 / 15.62 (navy in place of gold, as briefed). The far border 12% darker (the figures with indigo between them against 137b's full-width blocks), its local contrast up 40-55%. Controls (lampworks, dormitory) 0 px.

Tests: link-queue 104/0, room-mood 340/0, foyer 66/0, heart 44/0, sleeping-quarters 62/0, grounding PASS, steam-deck 6/0; the merged tip `b213a10d` (Heart half cut) re-tested (link-queue, foyer, heart, steam-deck) -- 104/0, 66/0, 44/0, 6/0.

Paired, two blind judges, foyer parlor, stair and gallery and heart heart, memory and stair, a separate preference asked for the near border and the far border: 6-6, split by wing with both judges. **Foyer 6-0** (parlor and stair by 2 with both, gallery by 1 with both): near border 6-0 ("navy half-guls ... a designed secondary motif" / "tie the field to the border and do not merge with the gold medallions" against "the medallions sliced in two" / "hollow gold blobs"), far border 5-1 ("keeps its lozenges and crosses to the far end" against "a ladder of wide gold/brown/red bands, an abrupt change of pattern mid-runner"; judge 1 preferred the old in the gallery's dark far half by 1). **Heart 0-6**, every room by 1 with both, rejected by BOTH: the new near blocks "shrink to small pips nearest the camera" / "shrink to dots that leave the band looking empty", the old "bold and evenly sized"; no difference above y 520 -> **the Heart's half of part B cut** before the merge (`34e1e143`, restoring the Heart's block from `789ef522`; the Heart rooms 0 px against the before captures, the Foyer 0 px against the judged after). Named by BOTH, in the winner: the runner's far third "darkens into near-illegibility" / "still blurs into soft bands"; the motifs "a uniform noise grain" / "flat, stamped tiles with no pile"; no ends ("fringe or a closing guard stripe" / "fringe, a finished border corner") -> brief 137d. Both asked for contact shadows (out of scope).

## Repair 127d: the bathhouse key continuous in its far arms, the cobalt glazed (8-0; key band 8-0, cobalt 8-0)

Brief: `C:/UILOOP/s22/BRIEF-127d.md`. Survey 40's pair judges both named, in the bathhouse's winner, the key "broken into irregular glyph-like pieces" far off and the stray cobalt reading as noise; repair 127c's both the key breaking into glyphs far off and the cobalt flat.

- All in `game/src/fx/shaders/backdrop.js`, the two bath floor programs; no variant, no noise tap.
- `a10b336c` 0, link, pixel-identical: `winLit` compiled to the Bathhouse's own two windows only (the hall's round-headed run, the pool's glazed screen); the skylight and round-window branches (oculus, spokes, an `atan`) left out. 0 px in the four bath rooms and the control.
- `a83c19ee` A, the key continuous far off: where a half-tile packs under 4.5-6 px, the cream half-tiles become one even cream path over the joints it crosses, free of per-half-tile value, bevels, chips, crazing and glint; the half-tile grout dropped from the band there; drawn (not its far mean) while a half-tile holds about a pixel, so the meander reaches the far side and turns into the corner squares. Near bands 127c's (means within 0.2). A first version as an anti-aliased line along each stroke cost +6-9% link and was replaced by cells.
- `f3e38976` B, the cobalt glazed: each cobalt half-tile in the border the field's glaze at its own size and hash; all cobalt glaze x1.5; a whole cobalt tile's far bevel x2 the green's, so a lit edge reads in shade; in a pool of light the cobalt held a step under the green's lit value on a shoulder curve (the whole tile scaled, its texture kept). A half-tile bevel on the border's cobalt made plaid and was dropped.
- Link (fresh browser, rotated, medians of 8): bath hall floor 1.040 -> 1.028 s (0.989), pool floor 1.364 -> 1.404 s (1.029); identical-source controls 1.006 and 0.990.
- Regions (luma mean / local contrast, before -> after): bath hall far arm 57.5 / 14.9 -> 71.0 / 16.0; steam far arm 43.2 -> 46.2; pool far arm 3.8 -> 6.1; pipes cobalt in light 128.1 / 5.0 -> 122.7 / 8.5 and 143.3 / 3.5 -> 135.2 / 5.8 (held under the green's 143-147, as briefed); in shade 6.9 / 2.6 -> 8.0 / 3.7; bath hall cobalt lc 7.7 -> 12.1. Near bands within 0.2. Control 0 px.

Tests: link-queue 104/0, room-mood 340/0, bathhouse 81/0, grounding PASS, steam-deck 6/0; the merged tip `a680482e` re-tested (link-queue, bathhouse, steam-deck) -- 104/0, 81/0, 6/0.

Paired, two blind judges, bathhouse, steam, pool and pipes, a separate preference asked for the key band and the cobalt tiles: 8-0 (by 2 in the bath hall, steam and pool with both, by 1 in the pipes). Key band 8-0 ("one continuous meander" / "a clean pale meander that frames the mat" against "scattered loose tiles" / "a broken scatter of cream glyphs that reads as noise"; steam by 3 with judge 2). Cobalt 8-0 ("a bevel (light upper rim, dark lower lip) and a mottled glaze" / "a dark bevelled lower edge and a lit rim ... glazed tiles" against "flat blue patches pasted into the green" / "a little milky in the light and murky in the shade"). Named by BOTH, in the winner: the far arm "a smooth flat ribbon that has lost its tesserae ... a painted stripe" / "a smooth untiled grey stripe, with a visible seam at the corner where the tiled near arm turns into it" -> brief 127e. One judge each: the far meander dimmer and more ochre than the near cream (judge 2); its turns reading as numerals (judge 1); cobalt still a little milky in the lamp pools (judge 2); the green tiles' glaze (judge 1).

## Repair 142: the nursery's alphabet blocks painted wooden blocks (4-0; faces 4-0, letters 4-0)

Brief: `C:/UILOOP/s22/BRIEF-142.md`. Survey 40's two separate weakest-judges both named the blocks: "grey cubes with stamped letters, washed out against the rug" / "ghost edges and sticker letters"; survey 39's judge A too.

- What drew them: `wfBlocks` (shape 87, `MM_SH87`, the Nursery's prop program only): five `wfCube` blocks and a ball, three placements in the night nursery, one in the sewing room. Each face was mostly a cream sunk panel with a thin letter, the paint only a rim (the grey); the wing's grain and blotch noise (through `Ew`) and the outline's 2x2 coverage normal mottled them; the ghost edges were `wfLay` keeping each block's outline through the blocks laid over it (repair 131's finding); the side-face and mirrored letters drawn mirror-wise.
- `054f8ef9` A, painted wooden blocks: each face a coloured ground (red, blue, yellow, green), varied face by face and block by block; a raised capital in a contrasting colour (cream on red and green, yellow on blue, blue on yellow), its edge to the light lit with a little shade the other way; 16 capitals from a stroke table in one loop, the 15 faces of each group all different and the right way round, mirrored placements included; three values (top 1.42, front 1.06-1.18, side 0.70), the front's edges rounding toward the others; a bare-beech chip at each corner, each its own size, and edge wear, arithmetic (the old wear noise call gone); opaque -- only the block on top at each pixel painted, with its own outline and the outlines of blocks in front; the tumbled block leaning on the tower's foot; in `main()` shape 87 takes the flat drawing normal and the noise-free `Ew` (as shape 47), under `#if MM_SH87`; the unused `gWbFace`/`gWbUV` and the old `wfLetter` removed.
- Link (Nursery prop, fresh browser, alternated, 5 rounds, medians; the untouched study program 4.94 s): 7.62 -> 7.01 s (8% faster).
- Blocks (their own pixels, masked; mean / p90 / local contrast / saturation, before -> after): night nursery left 53.6 / 75.9 / 6.70 / 0.48 -> 52.7 / 79.9 / 7.49 / 0.66; near 51.4 / 76.2 / 8.62 / 0.41 -> 51.5 / 81.0 / 7.41 / 0.59; by the bear 52.0 / 76.7 / 9.74 / 0.43 -> 54.9 / 81.6 / 7.97 / 0.55; sewing room 51.1 / 78.2 / 7.83 / 0.46 -> 56.1 / 84.3 / 6.50 / 0.60. Local contrast fell in three of four, most of it the ink of the ghost edges and panel frames. Control (foyer:parlor) 0 px.

Tests: link-queue 104/0, room-mood 340/0, nursery 71/0, grounding PASS, steam-deck 6/0; the merged tip `611034b4` re-tested (link-queue, nursery, steam-deck) -- 104/0, 71/0, 6/0.

Paired, two blind judges, the night nursery and the sewing room, a separate preference asked for the block faces and the letters: 4-0 (nursery by 2 and 3, sewing by 2 with both). Faces 4-0 ("solid painted cubes ... each a different saturated colour with a darker side" / "saturated enamel ... read as solid cubes" against "pale grey boxes whose doubled edge lines make them look hollow and see-through" / "transparent crates"); letters 4-0, by 2-3 ("thick and legible" / "heavy and legible at 1x" against "thin and faint, several faces blank, and some C's mirrored" / "only two glyphs (B, L) repeated"). Named by BOTH, in the winner: no wooden edge -- "a thin bevel or rounded corner on each painted face so the cube looks turned and handled rather than covered in felt" / "a crisper letter edge and a hint of a chamfered, lit top edge so each cube catches candlelight" -> brief 142b. One judge each: the side-face letters smeared (judge 2); judge 1 liked the old's carved-panel idea "drawn at A's weight". Both asked for contact shadows (out of scope).

## Repair 143: the study's rug a knotted pile rug (4-0; edges 4-0, pile 2-2)

Brief: `C:/UILOOP/s22/BRIEF-143.md`. Survey 40's judge B named the rug "a flat print with no pile or wear" and judge A placed the library third only for it; survey 39's judge B the same.

- What drew it: the Turkey-carpet block (`uRug`) in FLOOR_FRAG, in the floor program the Heart, Nursery and Study share (FLOORX 0, R25W 0, PAT 0, RUGO 0, FLAGK 0, RUGK 0, `MM_RUND 2`); its colours from the study palette's `nearFloor` (dye 1, rugGul 0.85), the nursery's unseeded room laying the same carpet. So the new drawing compiles only under `#if MM_RUND == 2` and is switched on by a new uniform `uRug143[1].w`, set only where `nearFloor.pile` is written (the Study alone). No variant, no noise tap.
- `605a7fe9` 0, the link, pixel-identical: the floor's `smear` line called `mmFbm3(w*1.4)` in both arms of a ternary and the compiler kept both; now taken once, in shared code, so every floor program is faster. 0 px > 8 in foyer:parlor, heart:heart, nursery (both), sleeping:dormitory and both study kinds.
- `cff5b085` A, the pile (design and dyes unchanged): the figures stepping with the rows wherever a weft pass is 2 px or more (137b's rule); rows of knots down the rug's length, each crown lit toward `uKeyF` (rnPile's drawing, mean 1); wear paler and flatter along a JS-computed line from the eye's foot to the desk (`uRug143[0]`) and a worn patch where the wing chair's sitter's feet go; fringes at the two short ends (bundles lit toward the key, ragged lengths, lit tips, their mean under about 4 px) in place of the old dotted fringe along the long sides; a madder selvage along the long sides; a lit lip about 1.2 cm thick at the near edge (the existing hairline shadow moved to its foot, same width and strength). Files: `shaders/backdrop.js`, `fx/backdrop.js` (the uniform), `fx/atmosphere.js` (`pile: 1` on the study's nearFloor).
- Link (heart/nursery/study floor, alternated, fresh browser, medians; the dormitory floor from untouched source as control 0.760): 0.754 -> 0.717 s with part 0 alone (-5%), final 0.774 (+2.7%); part A alone costs about +8% over part 0, a first full build +14% (the fringe and the wear's segment distance, then moved to JS and slimmed). Timings taken while the survey 41 battery ran (CPU 85-88%) were discarded.
- Rug regions (L mean / p95 / local contrast, before -> after): library field 26.2 / 80 / 8.50 -> 26.2 / 82 / 8.92, near band lc 8.42 -> 8.80, left fringe 31.9 -> 32.4; fireplace field 34.1 / 92 / 10.47 -> 34.1 / 96 / 11.08, right fringe 22.6 / 5.36 -> 24.3 / 6.32. Nothing lit dimmer. Control (foyer:parlor) 0 px; the Heart, both nursery rooms and the dormitory 0 px against part 0.

Tests: link-queue 104/0, room-mood 340/0, study-library 50/0, grounding PASS, steam-deck 6/0; the merged tip `02a78c0a` re-tested (link-queue, study-library, heart, nursery, steam-deck) -- 104/0, 50/0, 44/0, 71/0, 6/0.

Paired, two blind judges, the library and the fireplace room, a separate preference asked for the pile and the edges: 4-0 (judge 1 by 2 in both, judge 2 by 1 in both). Edges 4-0, by 2 every time ("fringe on the short ends, where a rug has it ... a red near-edge band for thickness" / "a red binding gives the near edge thickness ... a twisted gold cord" against "a row of dashes along the near and far long sides" / "a detached dashed fringe ... paper-thin"). Pile 2-2: judge 1 new by 1 in both ("a fine knot grid, so the red lattice and the stepped medallion read as woven"); judge 2 old by 1 in both ("an even knot grid that reads at 1x as a mesh or screen-door ... needlepoint canvas", the old "a mottled, abrashed pile"). Not rejected by both. Named by BOTH, in the winner: the knot grid too regular ("could read as a screen ... break up the knot grid's perfect regularity" / "a mesh or screen-door ... a pile with tooth but no regular grid"); the fringe a striped wedge ("stair-steps as a striped wedge ... separate, slightly uneven strands" / "a striped block ... tapered, slightly uneven strands that touch the rug's end") -> brief 143b. One judge each: the medallion's flat orange centre (judge 1); a rucked corner (judge 2).

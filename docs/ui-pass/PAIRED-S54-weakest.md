# S54 judge 1: the three weakest fight rooms

I read the rubric and the four samples. All 17 rooms were viewed at 1x, and the candidates were cropped at 2-3x (crops are in D:/UILOOP/s22out/S54w1/). The darks are deep in every room: p5 luminance is 0-5 in every region I measured. None of these rooms fails on a milky or grey dark. They fail on objects that do not read as drawn things.

## Rough best-to-worst order of all 17

1. Crypt and Ossuary (catacomb)
2. Forgotten Foyer (parlor)
3. Forgotten Nursery
4. Ballroom and Velvet Suites
5. Moon Courtyard and Pumpkin Grounds
6. Moonlit Attic and Observatory
7. Mansion Graveyard
8. Kitchens and Cellars
9. Bathhouse and Rain Wing
10. Lampworks
11. Grand Study and Library
12. Secret Passages
13. Sleeping Quarters
14. Kennels and Animal Ward
15. Heart of the House (weakest 3)
16. Impossible Greenhouse (weakest 2)
17. Withered Hedge Maze (weakest 1)

---

## 1. Withered Hedge Maze (weakest)

**Weakest region: the far centre hedge wall, x 270-800, y 130-350, together with the statue's niche at x 795-925, y 185-325.**

**What it reads as now:** a green foam block or a pile of fish scales. It is a straight-sided box, and its right end stops at x ~795 in a sheer vertical cut. Behind the statue, the gap is a flat near-black rectangle (sat 8, mean RGB 35/39/37) that looks like a hole in the render.

**Values:** the whole wall is one mid-dark green (median L 21) with the same rounded lump repeated everywhere. The value does not step down from the sunlit top to a dark base, so the hedge has no mass. The only lift is a soft yellow bloom around the lamp at x ~310. That bloom lays one even glow over the lumps, and no leaf catches the light.

**Edges:** the top edge is a ruler-straight line with uniform bumps. The cut end at x 795 is a hard pixel-clean vertical with no leaves overhanging it. The niche rectangle has square corners, so the statue looks pasted onto a black card.

**Light:** the lamp lights the hedge face as if it were a flat wall. There is no depth falloff into the foliage and no dark gaps between clumps.

**Fix, as a richer painted replacement:** paint the wall as clipped yew. Give it a dense small-leaf texture in three value bands: a lighter moonlit cap with a ragged, slightly overgrown crown line, a mid face, and a deep blue-black underskirt where the hedge meets the lawn. Break the face with darker hollows and a few withered rust-brown dead patches; this is the "withered" maze. Under the lamp, paint individual leaf glints in warm ochre, falling off over about 120 px into cool green. Round the cut end at x 795 into a leafy return corner with sprigs breaking the silhouette. Replace the black niche with a painted arched opening in the hedge: a receding path, a second dimmer hedge wall beyond in cool blue-green, and a sliver of moonlit sky, so the statue stands in a real gap.

## 2. Impossible Greenhouse

**Weakest region: the glass house's back wall and the bare terrace in front of it, x 260-1020, y 0-430. The glass is worst, at y 0-300.**

**What it reads as now:** a black-iron grid drawn over a dark teal fog with rain streaks, with a large empty brick plaza in front of it. One thin lamp post stands at x ~563, and a small beige cherub at x 615-660, y 415-485 reads as a doll.

**Values:** the glass zone is nearly flat (median L 13, p95 64, mean RGB 13/22/18). Every pane has the same value, so it reads as a screen rather than glass. The brick terrace is drawn well, but it is a single warm-brown plane (median L 34) with nothing standing on it from x 450 to x 820.

**Edges:** the mullions are thin, even and crisp from the nearest bay to the farthest. They do not thicken or blur with distance, so the wall has no depth. The low iron railing at y 245-300 is a uniform comb.

**Light:** nothing comes through the glass. There is no moonlight shaft, no reflection on the wet panes and no rim light on the iron. All the light in the room comes from the single floor lamp.

**Fix, as a richer painted replacement:** paint what is outside the glass: a moonlit night garden with silhouetted palms and tree ferns pressed against the panes, plus a few panes fogged pale with condensation and beaded with droplets. Paint a cool diagonal moon shaft through the upper bays falling on the terrace, so cold and warm meet on the floor the way they do in mainMenu.png. Catch the iron ribs with thin cool highlights on their upper edges, and let them soften with distance. Fill the empty terrace with a richer centrepiece: a raised round bed of overgrown tropical plants spilling over its stone kerb, or a long potting table with clay pots, a watering can and trailing vines. That gives the eye a focal mass between the two columns.

## 3. Heart of the House

**Weakest region: the back-right cluster, x 900-1120, y 180-380.**

**What it reads as now:** a grey heap. A grey cabinet, a grey veiled statue, two grey wire-mesh chairs and a lamp post all overlap at the same value and hue (mean RGB 36/24/19 around them; the objects themselves sit in one milky blue-grey band). The chairs read as metal cages. The matching left statue at x 170-270, y 120-320 is a smooth draped lump with no head, hands or face, so it reads as a sack on a plinth.

**Values:** everything in the cluster shares one mid-grey with no local darks. The chair, statue and cabinet do not separate from each other, and nothing separates from the dark panelling behind.

**Edges:** the chair backs carry a fine regular grid that aliases into a mesh pattern at 1280x800. The statue's outline is soft and unbroken, with no carved undercuts.

**Light:** the candelabra at x ~1140 is lit, but the cluster beside it gets no warm light on its near faces and no rim light. It sits in flat ambient grey.

**Fix, as a richer painted replacement:** sort the cluster into three readable objects at three depths. Paint the near statue as carved marble: a hooded mourning figure with a visible face in shadow, folded hands, and deep dark undercuts in the drapery folds. Give it a warm candle-lit flank on the side facing the candelabra and a cool moon-grey flank on the other. Paint the chairs as tufted velvet chairs in the house's deep wine or green, with carved dark-wood frames, so they read as upholstery and not wire. Paint the cabinet behind them as dark mahogany with gilt glazing bars and the glint of a few objects inside. Repaint the left statue at x 170-270 the same way so the pair matches.

---

## Other objects that read as decals, stamps, boxes or smears

- **Hedge, lawns** (x 0-460, y 560-800 and x 1000-1280, y 430-800): the grass is one identical tuft sprite repeated in rows, so it reads as a stamp pattern.
- **Hedge, spiral topiary** (x 60-220, y 415-695): a saturated twisted green ribbon with no dark core. It reads as rubber, and it stands in a plain grey box planter.
- **Hedge, Graveyard and Pumpkin courtyard moons** (hedge x 815-890, y 10-85; graveyard x 585-650, y 65-130; courtyard x 820-890, y 30-105): grainy white discs of static with no maria or edge, smearing into the sky.
- **Graveyard:** the moss at the tomb bases is a regular green sawtooth fringe that reads as a decal strip (x 0-335, y 690-705; x 400-625, y 555-570; x 1045-1130, y 745-760). The flat ledger slab at x 455-625, y 545-570 reads as a grey plank.
- **Kitchens:** the "XXX" on the sack (x 960-1030, y 430-450), the "3" on the crock (x 940-955, y 535-560) and the wheat oval on the flour sack (x 1090-1135, y 415-445) are printed flat and do not wrap around their forms. The crocks' glaze lines are a clip-art scallop.
- **Lampworks:** the diamond hazard marks on the crates (x 140-190, y 500-545; x 835-880, y 465-505) read as stickers.
- **Kennels:** the TOBY and BESS name boards (x 178-278, y 330-353; x 1095-1185, y 335-358) are clean label boxes. The hay bales (x 220-580, y 445-690) are crisp rectangular boxes with no loose ends at their corners.
- **Bathhouse:** the towels on both racks (x 25-225, y 365-600; x 850-990, y 405-555) are flat grey sheets with a printed stripe and no fold shadow.
- **Secret Passages:** the crates and chests (x 190-410, y 255-380; x 880-1035, y 255-440) are plain boxes with no bevel or wear. At the far end, a flat violet band lies across the floor (x 530-830, y 275-300), a cold smear with no source.
- **Ballroom:** the dropped hand fans (x 360-470, y 605-625; x 735-780, y 520-530) are flat paper decals lying on the tiles.
- **Sleeping Quarters:** the moon flare in the arched window (x 600-680, y 80-150) is a white smear over broken, stair-stepped mullions. The hills beyond (x 600-720, y 170-210) are a flat black cutout.
- **Greenhouse:** the cherub on the fountain (x 615-660, y 415-485) reads as a beige doll. The long planters (x 250-460, y 440-470; x 825-1010, y 435-465) are brown plank boxes.
- **Grand Study:** the open floor between the rug and the shelves (x 300-1000, y 320-490; median L 12, the lowest gradient measured at 2.1) has nothing in it. Wants a richer object in place, such as a reading table or a ladder.

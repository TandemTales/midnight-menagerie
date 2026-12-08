# S53 judge 1: the three weakest fight rooms

I read all 17 empty rooms at 1x (1280x800) and zoomed the candidate regions. Crops and the script are in D:/UILOOP/s22out/S53w1/. Overall, no room has a milky dark: every room's 2nd-percentile luma is 0-1. The Hedge Maze has the most lifted darks in the house (p10 = 9 overall, 16 across its lawn). The Passages is the softest room by Laplacian spread (14.9, against 22-26 for Greenhouse, Study, Bathhouse and Ballroom).

## Rough order, best to worst

1. Foyer (parlor). The strongest staging. The runner leads to the hearth, the light is warm and the darks are true.
2. Grand Study and Library. Rich book walls, a clear rug, a good chair and globe.
3. Nursery. Dense, legible toys, the fire as a focus, a good frieze.
4. Sleeping Quarters (dormitory). The moon window and the warm runner are a fine warm/cold split.
5. Kitchens and Cellars. The stove glow is strong and the produce is well modelled.
6. Moonlit Attic. Strong roof timbers, the moon window, the hatboxes.
7. Crypt and Ossuary. Coherent and well lit, but sepia-flat over the near floor.
8. Mansion Graveyard. A good sky and silhouettes. The stones read a little stamped.
9. Ballroom and Velvet Suites. The marble checker and the gallery are good. The chair backs are flat discs.
10. Heart of the House. A good portrait wall and runner. The left statue is unreadable.
11. Lampworks. A good lamp ceiling. The crates in front are stencilled boxes.
12. Kennels and Animal Ward. Rich clutter. The near floor and hay read rubbery.
13. Moon Courtyard and Pumpkins. Good pumpkins, but the whole middle distance is soft and the wall is smeared.
14. Bathhouse and Rain Wing. Busy and lively, but the light is chaotic, a white glare square floats on the floor, and the near duckboard is flat.
15. Secret Passages. Sparse, repetitive and soft, and the far end dissolves.
16. Impossible Greenhouse. A grand frame, but the floor is graph paper and the planters are boxes.
17. Withered Hedge Maze. The centrepiece hedge is an extruded slab.

## The three weakest

### 1. Withered Hedge Maze. Weakest region: the back hedge wall, x 270-790, y 135-345

**What it reads as now.** A green-carpeted shipping container. It is a perfect rectangle with sheer vertical cut ends at x≈272 and x≈785. One uniform leaf-noise texture covers the face like wallpaper. The "top" is a slightly brighter strip with a wobbly edge. At 2x the leaf cells are all one size from top to bottom, so the face has no depth.

**Values.** The face sits in one band, median about 21 with p98 at 113. The only modelling is a broad lamp-warm smudge on the left half (x 300-520) that fades into an olive-black right half. There is no lit top plane, no core shadow under the overhang, and no dark at the root. The lawn in front has lifted darks (p10 = 16) and broad mown stripes of flat green. The hedge and lawn together are the greyest, least contrasty passage in the house.

**Edges.** The silhouette is ruler-straight on three sides. The ends are clean vertical cuts with no return face, so you see no thickness. The hedge meets the lawn on a hard horizontal line with no skirt of leaves, roots or shadow.

**Light.** The lantern at x≈312, y≈300 lights a soft oval on the face, but nothing on the face *turns* toward or away from it. The moon at upper right does not touch the top edge either.

**Fix: a richer painted replacement.** Paint the hedge as a clipped yew *mass* with planes:

- **Top.** A moonlit top plane, cool blue-green and 2-3 values lighter. Give it a ragged, leafy crown edge that breaks the skyline every 20-40 px, with a few unclipped sprigs standing up against the sky.
- **Face.** The face mid-green, its leaf clumps painted as overlapping rounded cushions. The cushions should be large and separated near the top-left lantern side, and smaller and denser toward the right and the base, so the face recedes.
- **Shadow and root.** A deep near-black core shadow in the hollow under the top's overhang. A warm lantern-lit flank that clearly turns. At the root, a dark band of bare woody stems, dead leaves and moss where it meets the lawn.
- **Ends.** Return faces of 15-25 px on both ends, in shadow, so the block has thickness. Cut a dark arched opening or gap into the maze into the right third (around x 640-720) to give the eye somewhere to go.
- **Lawn.** Replace the flat mown stripes with clumped grass in true darks under the hedge's shadow.

### 2. Impossible Greenhouse. Weakest region: the tiled floor, x 250-1000, y 300-560

**What it reads as now.** Graph paper, or a wireframe. It has two grids on top of each other. The tile seams are wobbly hand-drawn black lines. The glazing-bar shadows from the iron frame cross them at another pitch and angle. Neither grid follows the floor's perspective cleanly. The tile colours are a patchwork of rust-orange and slate-blue that changes in square blocks, like a texture-atlas map, not like weathered terracotta and slate.

**Values.** This is the most contrasty floor region in the house (std 44, median 42, p98 173). But the contrast is spent on lines and patch boundaries, not on form. The lamp pool at x≈560, y≈430 is a flat orange bloom rather than light raking across tile surfaces. The near band (y 480-560) is nearly as bright as the middle, so the floor does not recede.

**Edges.** Every seam is the same weight and the same darkness from near to far. The far seams should thin and merge. The near ones should show a chamfer, a lit lip and a grout groove. The shadow grid has hard edges at every distance, though shadows thrown 6 m from glass bars should soften.

**Light.** The moon through the glass should be the main event: long cool lozenges of window light laid across the floor in perspective. Instead it reads as a black net. The lamp's warm pool and the cool moonlight never meet as two lights on one surface.

**Fix: a richer painted replacement.**

- **Tiles.** Lay a proper perspective floor of hexagonal or square terracotta quarry tiles. Each tile gets its own slight hue and value shift, and worn, glazed centres catch a speck of moon.
- **Wear.** Fill the grout with moss and rain-darkened wet patches. Pool rainwater in a few low tiles to mirror the lamp and the iron ribs.
- **Moonlight.** Replace the black net with *lit* window shapes: long pale blue-green panes of moonlight in perspective, with soft edges that soften further toward the back, crossed by the shadow bars inside them.
- **Lamp.** Warm the lamp's pool where it overlaps the moon panes, so the two lights mix on the floor.
- **Depth.** Drop the near band a full value into shadow under the railing, and let the far band fade into blue-black under the glass wall.

### 3. Secret Passages. Weakest region: the far end of the hall, x 460-840, y 140-310

**What it reads as now.** A dim stage set. A plain flat door sits in a flat wood wall with two tiny sconces. The red runner simply stops at a dark band (y≈290-300). It ends in a blue-violet smear on the floor (x 560-760, y 275-300) that reads as a puddle of coloured light with no source. A few small blank crates on both sides read as grey-brown boxes. This is the vanishing point of a corridor, the place the whole room points the eye at, and nothing is there.

**Values.** Most of the region is a mid-dark brown fog: median 17 across the corridor band, and the softest room in the house. The door is the only light shape, a dull ochre rectangle with no glow from behind it, no lit edge and no cast shadow. The blue smear is the coldest colour in the room and has no object.

**Edges.** Everything at the far end is equally soft. The door frame, the wainscot rail and the crates all melt together. The runner's edges dissolve before they reach the wall. The ceiling beams converge sharply above, and the floor below them does not.

**Light.** The two lamp-posts (x≈550 and x≈790) each have a glowing head, but they throw no light onto the floor, the walls or the crates around them.

**Fix: a richer painted replacement.**

- **Door.** Make the far door the payoff: a tall panelled door left *ajar*, with a hot candle-gold slice of light through the gap and spilling across the boards in a sharp wedge. Paint a carved lintel above it (a cartouche or keystone, to suit the house's ornament).
- **Runner.** Carry the runner all the way to the threshold. Its pattern compresses with distance, and it ends in a brass stair-rod and a fringe.
- **Lamp-posts.** Give each lamp-post a warm pool on the floor with its cast shadow, and a highlight on the nearest wall panels.
- **Blue smear.** Replace it with a real source: a narrow moonlit window or a cold draught-lit gap in a panel that has *slid open* on one side wall. Show the dark cavity behind it, plus cobwebs and a few spilled papers.
- **Crates.** Repaint them as stacked travelling trunks and document boxes with hasps, labels and dust-lit tops. Push the wall panels' mouldings to pick up a lit top edge every few metres, so the corridor reads as a rhythm of lit planes into depth.

## Other objects that read as decals, stamps, boxes or smears

- **Crypt.** The giant "ANNO ... MCX"-style letters cut into the floor slab at x 1070-1280, y 650-730 read as a pasted decal: the letters are too big and the bevel is too even. The ledger cross on the slab next to them (x 1030-1270, y 510-640) is a flat inlay with no wear.
- **Lampworks.** The stencilled "LAMPS" (x 150-240, y 615-645 and x 830-920, y 585-610) and the hazard diamonds (x 140-195, y 495-545 and x 840-885, y 465-510) sit on the boards like rubber stamps. They do not follow the planks, and they show no paint loss.
- **Kitchens.** The jar's "3" (x≈945, y≈550) and the sacks' "XXX" and wheat crest (x 975-1030, y 430-450 and x 1090-1130, y 420-445) are flat stamps. The rug (x 380-940, y 410-510) is a flat diamond decal with no pile or rucks. The rolled basket's ends are featureless.
- **Bathhouse.** A white glare square floats over the tiles at x 280-330, y 365-410 and reads as a lit box. The slatted duckboard (x 315-760, y 570-660) is a flat plank grid with no thickness, wet sheen or shadow under the slats.
- **Heart of the House.** The left statue (x 180-265, y 120-320) is a grey lumpy form with no readable head, hands or drapery.
- **Greenhouse.** The long planter troughs (x 250-460, y 440-470; x 820-1010, y 435-465; x 745-1145, y 670-705) are flat-faced boxes: no rim, lip, soil line or weathering.
- **Passages.** The crates (x 190-275, y 340-375; x 1000-1105, y 385-440) are blank boxes. The front book stacks are flat painted slabs.
- **Ballroom.** The upholstered chair backs (x 905-1025, y 450-550; x 1050-1165, y 470-590) are quilt-pattern discs pasted flat, with no button tufting or sheen turning over the curve.
- **Attic.** The two concentric "target" squares on the back wall (x 515-555 and x 748-788, y 175-225) read as decals. The moon-phase rug (x 420-910, y 455-530) is a flat print with no pile or edge curl.
- **Kennels.** The green water trough (x 885-985, y 330-375) is a flat green disc. The hay bales (x 225-580, y 450-690) have one horizontally repeated "wave" stamp with no straw ends breaking the faces.
- **Pumpkin Courtyard.** The ivy along the wall (x 140-1000, y 235-280) is dark smears. The trees behind the wall are smeared silhouettes.
- **Hedge Maze.** The spiral topiary in its planter (x 60-220, y 415-700) reads as a plush swirled cone.
- **Graveyard.** The engraved crosses and inscriptions on the headstones (for example x 440-540, y 585-715 and x 775-860, y 535-660) are flat stamps with no cut depth. The red leaf scatter repeats as decals.
- **Nursery.** The animal frieze (x 140-1180, y 70-105) is one stamped silhouette row. It is acceptable as a stencilled frieze, but it shows no paint texture.

# S47 judge 2: the three weakest rooms

I looked at all 17 empty fight rooms at 1x in reverse alphabetical order, then cropped them at 1.5x to 4x (crops are in D:/UILOOP/s22out/S47w2/). All coordinates are on the 1280x800 frame.

## Rough order, best to worst

1. study-library: rich, lit, and every object reads.
2. pumpkin-courtyard
3. heart-heart
4. nursery-nursery
5. foyer-parlor
6. ballroom-ballroom
7. graveyard-yard
8. passages-passage
9. hedge-hedge
10. greenhouse-conservatory
11. lampworks-lampworks
12. kitchens-kitchen
13. crypt-catacomb
14. attic-attic
15. **kennels-kennels**
16. **bathhouse-bathhouse**
17. **sleeping-dormitory** (the weakest)

None of the 17 rooms has a pale or milky dark: the 1st-percentile value is 0 in every room. Where something goes milky, it is a light pool. Rooms 1 to 12 differ by degree. Rooms 15 to 17 each have one large region that reads as cut-outs or murk at playing distance.

---

## 1. Sleeping dormitory: the left bed rank and its washstands, x 30-470, y 240-400

**What it reads as now:** a heap of flat cut-outs. Each washstand is one flat greige slab. The jug and basin on it are drawn as dark outlines over that slab, not as objects. On the far stand (about 250-285, 250-300) you can see the basin's ellipse straight through the jug's body. The pillows are pale grey blobs with no seam, dent or tuck. The patchwork quilts are hard, flat red, green and blue triangles that run unbroken across the brass rails. Each brass bedstead is a thin repeated outline.

**Values:** the region's median is 8.8 and its 95th percentile is 96. It is mostly black, with pale flat slabs (washstand tops and pillows) jumping out as the brightest shapes in the left third. Each slab is a single value with no form shadow, so they read as paper.

**Edges:** the jug and basin are outline only. The pillows have hard cut edges with nothing tucked under them. The quilt triangles have ruler-straight edges and never fold over the mattress.

**Light:** two candles stand on the washstands, yet no warm pool falls on the jug, the slab or the panelling behind. The moon window gives the beds no rim, so the only light in the region is flat local colour.

**Fix (a richer painted replacement):**
- Paint each washstand as solid furniture: a marble top with a front edge lit by its own candle and a dark underside, and a glazed ironstone jug with a lit shoulder, a dark belly turning away, one sharp specular dot and a cast shadow on the wall.
- Make the basin a real bowl: a lit rim, a dark interior and a thin water glint.
- Paint each candle flame with a warm halo on the panelling and a warm side on the jug.
- Make the pillows plump with a dented, lit top on the window side, a seam, and a dark crease where each one meets the headboard.
- Paint the quilts as patchwork that folds down over the mattress edge, each patch darker as it turns, with stitched seams and a turned-back sheet lit from the window.
- Give the brass rails a lit top edge and a dark underside so each bedstead reads round.

## 2. Bathhouse: the centre bench, towel stack and light pool, x 580-820, y 400-560

**What it reads as now:** four stacked bars (grey, blue, khaki, grey) on a bench, a flat tan bucket with a one-line black handle, and a towel hung on the end. All of it sits in a cream-yellow light pool that bleaches the tile to milky beige. Sampled across 80 px, each towel bar holds one value within about ±5: no fold, no roll, no fringe.

**Values:** in the pool (690-820, 390-520) the median is 76 and the 95th percentile is 208, the brightest patch in the room. It falls on empty floor, not on an object, and it is milky: the tile's green and blue are washed out to beige. The towel stack keeps the same value inside and outside the beam.

**Edges:** the towel bars are ruler-straight. The bucket has no staves or hoops. The pool's edge is a soft smear across crisp tile, so the brightest thing on screen is also the softest.

**Light:** the window beam is a veil laid over the room, not light that lands on things. The towels, bucket and bench are not lit by it.

**Fix (a richer painted replacement):**
- Paint the pool as wet tile under moonlight: each tile in it catches its own small, sharp glint, the grout stays dark and crisp, and a shallow puddle reflects the arched window with its glazing bars. Keep the tile's green and blue under the glints.
- Paint the towel stack as folded linen: a rolled front edge on each towel, a lit top to each fold with a dark crease under it, the red stripe wrapping round the fold, and a frayed or fringed end.
- Paint the bucket as coopered wood: stave lines, two iron hoops each with a glint, water inside with a lit meniscus, and a cast shadow toward the viewer.
- Give the hanging towel a darker wet hem and one bright drip.
- Light the ends of the bench slats where the beam crosses them.

## 3. Kennels: the back stall wall, x 0-1280, y 140-300 (worst at x 380-1000)

**What it reads as now:** a murky brown band. At 4x it is legible: barred stall gates with a lit stall behind, an oval nameplate over each stall, red rings above. At 1x the lit gaps between the bars read as a row of smeared gold glyphs, like illegible lettering. The nameplates are pale lozenges with a scribble, and the red rings are thin outline circles hanging in the dark. This band and the rafters above it (0-300) are a fifth of the frame and carry a grey-brown haze.

**Values:** in y 140-300 the median is 18 and the 95th percentile is 62. It is the lowest-contrast band in the room: no true black accents and no clear light, all middle-dark murk.

**Edges:** the bars are soft 1-2 px strokes that blur together at 1x. The gate boards and cross-braces are drawn but buried in the haze.

**Light:** the lamps hanging at y 90-110 throw no pools down the stall fronts. The light behind the bars is the same in every stall, so nothing leads the eye. The glowing eye-pairs (about 360,180; 830,172; 1070,173) are the best thing in the band. They are lost because nothing around them has a value step.

**Fix (a richer painted replacement):**
- Paint each stall as a lit box: in about one stall in three, a lamp inside throws slatted bar shadows out across the aisle floor. The bars become dark, crisp iron with a lit top edge, and a dog's ear or tail is glimpsed behind one gate.
- Give the gate boards a worn, lit top rail and a dark base where they meet the floor.
- Paint the nameplates as brass plates with a lit bevel, two dark screw heads and cut letters.
- Paint the red rings as iron with a lit crescent, and hang a rope halter from one of them.
- Have each hanging lamp throw a cone of warm light down the stall front below it, so the upper half of the room gets the dark-to-light steps it lacks now.
- Keep the eye-pairs, and seat each in the deepest dark of its stall.

---

## Other objects that read as decals, stamps, boxes or smears

- **Dormitory rocking horse (860-1180, 290-560):** the joint circles show through the body and legs as outlines, and the body is one flat brown cut-out.
- **Dormitory toy-chest front (130-300, 500-590):** the moon and stars are flat appliqué stamps with no raised edge.
- **Nursery rocking horses (130-360, 230-440; 920-1150, 230-430; the two at the back):** one repeated ring stamp makes the dapple on all four horses.
- **Nursery shelf toys (400-540, 120-240; 770-910, 120-240):** flat silhouette stamps.
- **Attic hatbox stack (285-470, 445-690):** three flat cylinders, each topped by a pale flat lens, with the straw hat as a flat ellipse. It reads as stacked stickers.
- **Attic rolled rug (630-1220, 625-735):** flat stripes with diamond decals, and the fringe is pale single strokes.
- **Attic moon pool on the floor (500-745, 335-420):** a pale blue ring stamped on the boards.
- **Crypt open graves:**
  - The skeletons (820-930, 545-625; 180-240, 505-530) are flat white decals on a flat red plane, and the pits have no depth.
  - The headstone inscriptions (250-330, 400-430; 795-885, 410-440) are dash blocks.
  - The floor-slab lettering (1080-1280, 650-730) is a thin outline.
- **Kitchens:**
  - The melons in the baskets (330-390, 450-505; 320-360, 360-395) are flat green discs with line ribs.
  - The storage jar's "3" with its white vertical streak (895-1005, 460-590) reads as a sticker.
  - The flour-sack monogram (1095-1145, 400-440) is a stamp.
- **Lampworks glass globes on the crate tops (95-260, 430-475; 770-925, 400-440):** milky grey discs with no rim or glint.
- **Passages:**
  - The floor book stacks (30-300, 550-680; 850-1110, 545-665) have identical small square spine labels in every stack.
  - The mid-ground crates (290-400, 270-380; 470-520, 255-315; 870-930, 285-340) are the same cube repeated.
- **Graveyard foreground headstones (780-1130, 540-760):** one rounded stamp repeated, with the same cross and the same green moss strip along each base.
- **Ballroom:**
  - The gold-backed chair (1050-1220, 465-720) has a flat lattice disc for a back.
  - The fans on the floor (360-470, 600-620; 735-780, 525-535) read as decals.
- **Heart: the chairs behind the urn (950-1180, 305-370):** pale grey wire stamps.
- **Hedge spiral topiary (65-225, 445-750):** a soft smeared green ribbon with no needle or leaf texture. It is the softest object in the house.
- **Greenhouse:**
  - The planter troughs (250-460, 440-470; 820-1010, 435-465; 745-1145, 665-705) are flat terracotta boxes.
  - The floor on the left (0-300, 360-560) is a pale grey-blue flat checker.
- **Kennels:**
  - The grain in the food trough (590-980, 510-530) is a bead stamp.
  - The dog-bed cushion (60-245, 490-550) is a flat checker with a bone stamp.
  - The foreground straw (0-800, 650-800) is orange scratch noise.
- **Bathhouse floor meander (130-900, 600-720):** it reads as a low-resolution pixel font laid on the tile.

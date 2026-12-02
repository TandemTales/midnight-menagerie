# S44 judge 2 -- the three weakest fight rooms

I viewed all 17 empty rooms at 1x, in reverse alphabetical order, after the rubric and the four samples. I zoomed the weak areas at 2-3x and measured them with PIL. Crops and scripts are in `D:/UILOOP/s22out/S44w2/`.

## Rough order, best to worst

1. study-library: deep, rich, and every object is drawn.
2. sleeping-dormitory
3. nursery-nursery
4. foyer-parlor
5. heart-heart
6. lampworks-lampworks
7. ballroom-ballroom
8. pumpkin-courtyard
9. attic-attic
10. passages-passage
11. crypt-catacomb
12. greenhouse-conservatory
13. hedge-hedge
14. bathhouse-bathhouse
15. **kitchens-kitchen**
16. **graveyard-yard**
17. **kennels-kennels** (weakest)

---

## 1. Kennels: the foreground fodder, region (220,450)-(780,800)

This is the two stacked hay bales at (225-575, 450-685) and the straw spill on the floor under and around them at (200-780, 650-800).

**What it reads as now.** Two brown shoeboxes with a scribble texture, on a grey-mauve smudge sprinkled with bright matchsticks. The straw looks like confetti pasted on the floor, not a pile.

**Values.** The bales' top and cut faces are almost one mid-tan value, so nothing says which plane faces the light. The floor under them is mauve-grey: the bottom-right floor is mean RGB (66,43,31), saturation 0.57, and the whole room's floor saturation of 0.64 is among the lowest in the house. That is a pale, milky dark. The straw sticks are the brightest marks in the lower half (p95 about 114), so the eye lands on confetti.

**Edges.** Each bale's outline is a clean rectangle with rounded corners and no fraying, so it reads as a box. The straw sticks are crisp, 1-2 px, all the same length, evenly scattered and never overlapping, so they read as a stamped particle layer. The floor slabs are soft mottle with no cut arrises.

**Light.** The lantern at about (535,235) and the window light do not rake the bales. No face catches a rim. Each bale has only a vague soft blot under it, no contact shadow, so the stack floats. The straw casts no shadow at all.

**Fix: a richer painted replacement.** Paint each bale as bound straw.
- The cut ends become hundreds of stalk ends in three values: gold tips, ochre middle, umber core.
- The twine bites into the bulge, so the bale pinches at every band.
- Loose stalks fray out of the top edge and corners, and catch a warm lantern rim on the side toward (535,235).
- The top face is a full value step lighter than the cut face.
- A dark core shadow runs along the bottom bale's foot where it presses on the stone.

Replace the spill with drifts.
- Straw is heaped deepest against the bales' bases and thins outward.
- Lay it in overlapping layers, with darker, older straw underneath and bright stalks on top.
- Each clump casts its own small umber contact shadow.

Recut the stone under the drifts as warm umber-to-near-black slate, with real mortar lines and chipped edges, so the dark is deep instead of mauve.

---

## 2. Graveyard: the near-left table tomb, region (0,580)-(340,720)

**What it reads as now.** A pale grey-blue box with two rings stuck on it: a placeholder crate in stone colour, not a carved chest tomb.

**Values.** It is the palest, greyest mass in the lower half: saturation 0.30, mean RGB (52,61,62), p95 147. The front face is one flat value from end to end, so it is a milky light slab sitting in a night scene. The moss is soft green smudge with no value of its own.

**Edges.** The lid has a straight edge with no visible overhang or undercut. The sunk panels are drawn as thin dark outlines, not bevels. The two rings are outlined ellipses with no thickness. The foot dissolves into a black blur, and its "weeds" are a row of identical green triangles along the base.

**Light.** It is lit evenly, like fill light. The moon at about (615,95) is up and to the right, but the lid's top plane is no brighter than the front face, and no plane turns away into shadow. Like every stone in this yard, it is not seated in the ground.

**Fix: a richer painted replacement.** Carve a chest tomb.
- A moulded lid overhangs the body. Its top arris takes a cold moonlit edge, and a hard dark undercut line sits beneath it.
- The front panels are sunk with bevels: lit top edges, shadowed lower edges.
- The pulls become forged iron rings with thickness, a lit upper curve, and rust bleeding down the stone below each ring.
- Lichen becomes crusty discrete rosettes in ochre, sage and bone, instead of a green wash.
- The whole tomb is stepped onto a sunken plinth, with leaf litter and real grass blades piled against its foot and a dense contact shadow.
- The stone's body value drops to a cold slate-blue dark. Moonlight lives only on the up-facing planes, so the dark stays deep and the form reads.

The same seating fix is the second most damaging problem in this room. Every headstone at (440-1205, 460-765) floats over a shadow blot that falls below it. Each one needs a sunk base, turf lapping its foot, and its shadow starting at the stone.

---

## 3. Kitchens: the produce basket and spill, region (290,340)-(640,650)

This is the tall basket at (300-475, 430-575), the small basket behind it at (300-385, 345-450), and the potatoes and apples on the floor at (315-640, 570-650).

**What it reads as now.** A ghostly see-through basket and melon with a pile of orange blobs in front.

**Values.** The melon and the bent-wood handle are semi-transparent: the rug's red stripe shows through the lower half of the melon, and the handle arcs are drawn at partial opacity. The weave is one repeating dot of lit tan on dark, the same tile from top to bottom. The potatoes share one lit orange and one shadow orange. The floor under them is mauve-grey, mean RGB (69,44,32).

**Edges.** This is the softest floor in the house: mean Laplacian 4.3, against 7-12 in every other room. At 3x the flagstone joints are blurred bands, and the orange mortar reads as a smear. The potatoes are smooth rounded blobs with no eyes, dirt or skin. The basket rim is a straight band.

**Light.** The hearth glow at about (655,265) should rim the basket and the produce on their hearth side. Instead everything is lit flat from the front. The produce has only a faint shared shadow, so the apples and potatoes sit on the floor like cut-outs.

**Fix: a richer painted replacement.**
- Paint the basket as opaque woven willow: over-under splints, each crossing lit on its upper edge and shadowed beneath, and a rolled rim with a highlight.
- The handle is solid bent wood with a lit top edge and a cast shadow across the contents.
- The melon is opaque, with a netted rind, a lit cap, and a core shadow where it nests in the basket.
- Each potato gets an earthy skin with eyes, clinging dirt, and a warm-to-cool turn from the hearth side to the room side. They overlap, and each casts a contact shadow.
- The apples get a speckled skin with a sharp specular from the hearth.
- Recut the flagstones under the spill crisply: chipped arrises, dark mortar, a warm hearth sheen on their top planes, and a deep cool dark where they turn away.

---

## Other objects that read as decals, stamps, boxes or smears

- **Pumpkin courtyard.** Every jack-o'-lantern wears the same flat glowing triangle face pasted on the skin, with no carved depth or lit inner wall, for example (105-180, 470-530) and (1060-1150, 610-670). The clover leaves on the flagstones are stickers. The pumpkins at (1000-1220, 590-700) and (870-1015, 655-745) hover above their shadows.
- **Kennels, elsewhere.** The straw strips at (1020-1280, 475-580) and (0-110, 670-740) are the same confetti. The floor at (560-1000, 300-470) is a grey-mauve wet smear.
- **Graveyard.** The autumn leaves at (640-1280, 450-800) are one sprinkled decal layer, the same size near and far. The grave paths are flat brown ribbons.
- **Bathhouse.** The Greek-key mosaic band at (120-900, 615-730) reads as a low-resolution bitmap stamped on the tiles. The whole tile field is one saturated teal-green grid, with no glaze, wear or grout depth.
- **Kitchens, elsewhere.** The "3" on the crock at (895-1005, 460-590) and the "XXX" on the sack at (950-1045, 415-510) read as stickers. The flour sack at (1040-1180, 340-520) is soft clay.
- **Hedge maze.** The hedge walls at (280-790, 135-345) are one cotton-ball clump repeated. The lawn at (100-500, 350-460) is flat alternating stripes. The urn-on-plinth at (885-1000, 330-555) is the same flat grey box as the Heart's urn at (930-1060, 350-665).
- **Study.** The rug at (80-1120, 495-665) is a flat printed vector decal, with no pile, no worn edges and no light fall-off across it.
- **Lampworks.** The "LAMPS" stencil crates at (75-345, 550-690) and (730-990, 515-650) are plain boxes with stamped lettering and a hazard-diamond sticker.
- **Passages.** The crates at (290-380, 270-380), (875-930, 285-340) and (1005-1105, 355-440) are bare boxes.
- **Attic.** The hatbox stack at (285-470, 440-690) is three stacked cylinders with pale, unlit tops.
- **Crypt.** The open foreground floor at (0-760, 560-740) is identical flat mottled slabs with cracks drawn as lines. The floor-slab inscription at (1080-1280, 650-730) reads as stamped letters.
- **Nursery.** The alphabet rug letters at (60-1190, 470-640) are printed type lying on the surface.
- **Sleeping quarters.** The quilts at (200-460, 270-380) and (865-1050, 265-345) are flat patchwork textures.
- **Ballroom.** The musicians' gallery at (465-840, 105-195) holds tiny flat cut-out figures. The back arcade at (540-960, 190-320) is a hazy purple smear.
- **Greenhouse.** The rain on the back glass at (300-1000, 140-300) is diagonal decal strokes. The far floor at (250-1000, 300-430) is murky.

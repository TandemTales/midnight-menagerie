# S36 weakest rooms, judge 2

I read RUBRIC.md and the four samples, then looked at all 17 rooms in C:/UILOOP/s22/S36f at 1x, in reverse alphabetical order (study down to attic). Suspect areas were cropped at 2-3x into C:/UILOOP/s22/S36w2/. Every coordinate below is at 1280x800.

## Rough order, best to worst

1. **Study / library.** Crisp shelves, a lit gallery, a moon window, and a rug, chairs and globes that all read.
2. **Pumpkin courtyard.** A strong mansion-and-moon silhouette, lit faces and crisp flagstones.
3. **Nursery.** Dense and legible: frieze, shelves, fire, horses, rug.
4. **Sleeping quarters.** A rich runner and a good moon window. The near-right rocking horse is murky.
5. **Passages.** A good runner and panelling, but the crates repeat.
6. **Foyer.** Clean and well lit. The mid floor is a little bare.
7. **Lampworks.**
8. **Kitchens.**
9. **Graveyard.** Strong sky and stones. The near ground is a hazy wash.
10. **Attic.**
11. **Hedge.**
12. **Ballroom.** Rich back wall, but the floor dressing is stamped.
13. **Crypt.** Sepia from wall to wall, with a plain near floor.
14. **Heart.** The two statues are blobs.
15. **Kennels.** Murky all over: the brightest 5% of the frame only reaches about 83/255, and the near props read as stickers.
16. **Greenhouse.** Black voids, decal puddles and a flat rail.
17. **Bathhouse.** A flat colour-fill floor and a tangle of props.

## The three weakest rooms

### 1. Bathhouse and Rain Wing
**Weakest region: the near floor tiles, (0,600)-(780,800). The same flat tiling carries on along the bottom edge to x=1280.**

- **What it reads as now:** a swimming-pool vinyl or CSS checkerboard. Big teal and navy squares in blocks, each one filled with a single flat value under a light grain.
- **Values:** each tile is one value from edge to edge. Nothing falls off away from the lantern or the moon windows, and teal and navy sit at nearly the same brightness, so the floor is a pattern instead of a lit surface. Under the mat and bench the darks drop straight to black, with no reflected colour.
- **Edges:** the grout is a 1-2 px dark hairline with no lip or bevel, so the tiles have no thickness. Every tile is a perfect square with no chips or corner wear.
- **Light:** the wing is called a rain wing and the floor is meant to be wet, yet nothing on it reflects. The arched moon windows, the copper tubs and the warm lantern all leave no trace on the floor.
- **Fix (a richer replacement):** paint each tile as a glazed ceramic piece:
  - a lit bevel on the far edge and a shadowed near edge;
  - a recessed grout groove with a pale mortar lip;
  - small value changes from tile to tile, faint crazing, and a chipped corner here and there.
  
  Lay a wet layer over it:
  - long cool streaks reflecting the arched windows, broken where the tiles meet;
  - warm copper glints under each tub;
  - a lantern glint that runs toward the camera.
  
  Add the props' soft contact shadows on the tiles, and a narrow mosaic border band (small tesserae in a key pattern) where the floor meets the duckboard mat and the bench.

### 2. Impossible Greenhouse
**Weakest region: the near handrail and the band under it, (0,705)-(1280,790).**

- **What it reads as now:** a green progress bar laid across the frame. A dead-straight rail one value thick, evenly spaced plain green bars, and pure black between them.
- **Values:** the rail is the same mid green from x=0 to x=1280, with no lit top and no dark underside. The band below is a black void (value 0) for almost its whole width, so the rail sits on nothing.
- **Edges:** the rail is ruler-straight and the bars are 2-3 px stripes with no profile. There is no ironwork shape to match the samples' filigree.
- **Light:** the lamp and fountain light the floor 100 px behind, but none of it reaches the nearest object in the frame. No glint and no patina change along its length.
- **Fix (a richer replacement):** paint a wrought-iron balustrade:
  - **Rail:** a round-section top rail with a moonlit upper highlight and a deep underside shadow. Verdigris patina that varies along it: brighter green where it is worn, dark bronze where it is old.
  - **Balusters:** a turned profile with a collar and a spear or acorn finial. Every three or four bays, a C-scroll filigree panel in the samples' scrollwork language.
  - **Below:** fill the void with the lit tops of a lower terrace (fern fronds, terracotta pot rims and a bench edge catching the lamp), so the railing is silhouetted against shapes.
  - **Shadows:** the balusters' cast shadows fall across the planter fronts just behind.

### 3. Kennels and Animal Ward
**Weakest region: the near-left dog bed, (17,447)-(258,582).**

- **What it reads as now:** a flat grey lens with a pink oval and a stamped bone sticker. It is the most decal-like object in the room, and it is the closest object to the player.
- **Values:** the rim is one dull grey-brown from left to right. The cushion is one flat magenta under grain. The bone is a pale cut-out with no shading.
- **Edges:** a hard, smooth ellipse outline with no woven texture on the rim. The cushion meets the rim at a hairline. The bone's outline is sticker-clean.
- **Light:** there is no top light on the rim's lip and no shadow from the rim onto the cushion. The bed casts only a soft blob onto the straw, so it floats.
- **Fix (a richer replacement):** paint a wicker basket bed:
  - **Rim:** over-under woven rows, each strand catching a warm highlight on its top. The lip is thicker and higher at the back and dips at the front opening, and its inner wall is in shadow.
  - **Cushion:** plump, with a sagging centre where a dog has slept, quilted seams that catch light, and a worn plaid blanket folded over one side and down the rim.
  - **Bone:** a real chew-bone with its own shading and shadow lying on the cushion, or an appliqued bone patch with a stitched edge.
  - **Grounding:** a few loose straws and tufts of dog hair on the cushion, and a dark contact shadow where the basket meets the floor.

  Room note: the kennels as a whole needs a brighter key light. The brightest 5% of the frame only reaches about 83/255, so the room sits in one orange-brown mid-dark. Light it as a real lantern pool with crisp highlights on roof edges and bale tops, rather than lifting the whole room.

## Other objects that read as decals, stamps, boxes or smears

- **Ballroom, rose petals, (345-855, 545-700):** every petal is the same red ring with a bright rim, so they read as stamps.
- **Ballroom, dropped fans, (342-485, 605-625) and (712-820, 525-537):** grey, smeared slivers with no ribs or pleats.
- **Heart, the two hooded statues, (180-260, 127-313) and (987-1040, 187-330):** faceless grey blobs with smooth lumpy drapery and no head, hands or carved folds.
- **Greenhouse, floor puddles:** flat black ellipses. The ones at (550-602, 532-547) and (625-660, 510-522) hover in front of the fountain bowl and read as holes cut in it. The fountain at (560-720, 400-640) melts into the lit floor behind it.
- **Greenhouse, left third, (0,280)-(250,700):** a black void behind the column, with plant stands drawn as thin lines.
- **Graveyard, near ground, (300-1280, 520-800):** a smooth brown-to-grey gradient with orange dots for leaves and a grey fog smear at near left (300-700, 640-800). This is the soft, hazy kind of defect.
- **Bathhouse, mid cluster, (580-1010, 390-720):** the stool, the towel stack, the rack and the bench overlap into one silhouette. The towels are flat grey cards with a coloured stripe.
- **Kennels, water bowls (around 1020-1085, 632-655 and 515-545, 628-645) and the doghouse nameplates:** flat ellipses and stickers.
- **Attic, hatbox stack (285-470, 445-690):** flat cylinders with unlit tops. The straw hat is a flat disc.
- **Attic, rolled rug end (665-745, 630-735):** a stamped spiral.
- **Passages, wall crates (290-520, 260-380) and (870-1160, 260-440):** identical boxes repeated.
- **Passages, open books (305-415, 630-670) and (1125-1230, 620-665):** flat cards.
- **Sleeping, rocking horse (810-1180, 285-560):** murky, with the legs drawn as flat sawtooth planks.
- **Sleeping, toy chest front (115-330, 475-610):** the moon and stars are a flat sticker panel.
- **Lampworks:** the brass rings on the bench fronts (395-430, 330-365) and (1155-1190, 295-330), and the floor grates (275-345, 680-695) and (955-1025, 643-655), are flat stamps.
- **Kitchens, apple and potato crate tops (65-275, 535-560) and (985-1240, 600-630):** flat dotted lids.
- **Hedge, urn pedestals (25-110, 385-475) and (880-985, 455-555):** unlit boxes. The urns' foliage tops are cut-out crowns.
- **Pumpkin, leaves at the pumpkins' feet (for example 30-80, 540-565 and 820-870, 730-745):** flat green confetti.
- **Crypt, near floor (0-760, 560-800):** one plain sepia plane with only hairline joints.

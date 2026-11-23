# S32 -- the three weakest rooms (17 empty fight rooms, 1280x800)

Looked at all 17 at 1x in reverse alphabetical order (study, sleeping, pumpkin, passages, nursery, lampworks, kitchens, kennels, hedge, heart, greenhouse, graveyard, foyer, crypt, bathhouse, ballroom, attic), then cropped and zoomed the candidates. Crops are in C:/UILOOP/s22/S32w2/.

## 1. Bathhouse (bathhouse-bathhouse): rough rank 17 of 17

**Weakest region: the foreground tile floor and the slatted mat on it, x 0-800, y 560-800 (the mat is x 310-765, y 575-662).**

- **What is wrong:** the floor reads as a screen grid, like a lit spreadsheet or a dance-floor panel, not glazed ceramic in a wet room. Each tile is one flat block of saturated teal or ultramarine with a little noise. The two hues alternate with no logic, and there is no value change inside a tile. The grout is a ruler-thin black line with no width, depth or wear. Nothing on this floor says water. Under copper tubs in a rain wing, there is no wet sheen, no reflection of the tubs or the moon windows, and no puddle edge. The light pool by the bench (x 560-900, y 380-560) is the only place the floor responds to light, and even there it just brightens the squares.
- **The mat is a decal:** the floor's grout lines run straight through it (visible at about x 455 and x 625 in the crop `bath_mat.png`). It has no thickness, no gaps between the slats, and no shadow, so it reads as orange stripes printed on the tile.
- **The fix, as a richer drawn replacement:** repaint the floor as real glazed tile. Shift the hue tile by tile within one family: sea-glass greens into dusk blues, with a few chipped or crazed tiles. Give each tile a soft specular sheen and a darker edge where the glaze pools. Draw the grout as a recessed band that catches a highlight on one side and holds a shadow on the other. Add wet passages: broken, rippled reflections of the tubs' copper and of the arched windows' cold blue, plus a few puddle shapes with bright rims. Redraw the mat as raised duckboard: separate slats with dark gaps that show the tile beneath, lit top edges, end grain at the ends, and a contact shadow, with its own weight and not the floor's grid.

## 2. Graveyard (graveyard-yard): rough rank 16 of 17

**Weakest region: the open ground right of the stones, x 860-1280, y 440-800.**

- **What is wrong:** the ground reads as a flat orange-brown wash, like stained felt or a sepia photo blur, not turf, earth and fallen leaves. There is no grass, no clods, no sunken grave mounds and no path. A few faint pale hairline curves wander across it like stray pen marks. The leaves are one size of flat orange ellipse, sprinkled evenly like confetti. They have no curl and no light side, and they do not get smaller with distance. The value is one mid-dark tone from x 860 to x 1280, with no light from the lanterns at (920, 375) and (1138, 375) reaching the ground.
- **Cutout shadows:** below each headstone, the shadow drops straight down toward the viewer as a soft black column (stone at 780-860 casts over y 660-760; stone at 905-1000 over y 700-800; stone at 1040-1130 over y 760-800). The moon is behind and upper left, so these shadows contradict the light and read as dark smudges hung under paper cutouts.
- **The fix, as a richer drawn replacement:** paint the ground as cemetery turf. Draw rough wintered grass in clumps whose blades catch moonlight on their tips. Raise low grave mounds behind each stone, each with a lit crown and a shadowed foot. Lay a trodden dirt path with ruts in place of the hairlines, and drift leaves against the stones' bases, varied in size and curl and smaller with distance. Throw warm lantern pools onto the turf around the two lanterns. Redraw the stones' shadows as long, cool, low-contrast shapes cast away from the moon, toward the lower right. Make each one darkest at the stone's base, where a contact shadow ties the stone to the ground.

## 3. Hedge maze (hedge-hedge): rough rank 15 of 17

**Weakest region: the lawn right of the path, x 780-1280, y 340-800 (the left lawn, x 0-480, y 360-800, has the same fault).**

- **What is wrong:** the "grass" reads as dark green felt or a billiard cloth, not lawn. It is one flat dull green-grey, mottled by noise, with no blades, no tufts, no mowing stripes and no edge where it meets the leaf-litter border. It has no value structure: the full moon is upper centre, yet the lawn is not lighter toward the moon or darker under the hedge walls. The urn plinths sit on it with no contact shadow, so they hover. The leaves on the left lawn are flat orange ellipses all the same size, like stickers. The repaired hedge walls behind (recent repair 102) are now much richer than this floor, which makes the flatness worse by comparison.
- **The fix, as a richer drawn replacement:** paint the lawn as a moonlit lawn. Draw blade clusters and tufts whose silver tips catch the moon. Lay faint mowing bands that run in perspective toward the far hedge. Darken and grow the grass longer at the hedge foot, and wear it thin with bare earth along the path edge. Make the leaf litter a tumbled border with depth, with leaves of varied size and curl that thin out onto the lawn. Give each urn plinth a cool shadow cast away from the moon and a dark contact line at its base, and let the lamp at (312, 315) throw a warm pool across the left lawn.

## Rough rank of all 17 (1 = strongest)

1. Study (library)
2. Nursery
3. Heart
4. Sleeping (dormitory)
5. Foyer (parlor)
6. Passages
7. Greenhouse
8. Kitchens
9. Lampworks
10. Crypt (catacomb)
11. Attic
12. Pumpkin (courtyard)
13. Kennels
14. Ballroom
15. Hedge
16. Graveyard
17. Bathhouse

Ballroom and Kennels came close to the bottom three. The Ballroom's architecture is strong, but its foreground floor is weak. The Kennels has several flat props.

## Other single objects that read clearly wrong

**Bathhouse**
- Orange spoked disk under the left towel rack, x 145-210, y 568-598. It is a flat glowing orange sticker with no form.
- The stack of folded towels on the bench, x 600-695, y 410-465. They are flat rounded bars, like pills, with no fold or drape.

**Ballroom**
- Rose petals across the floor, x 340-880, y 545-700. Each one is a glowing red ring of the same size, as if lit from inside. They read as emissive decals, not petals.
- The two dropped fans:
  - x 345-470, y 600-625
  - x 712-815, y 522-540

  They read as flat grey smears pasted on the floor.
- The black floor squares in the foreground, x 0-1280, y 560-800. They are dead voids with no marble, reflection or sheen.

**Kennels**
- Straw patch on the floor, x 1100-1280, y 515-575. It is a flat yellow paper cutout with a hard edge.
- Round dog bed, x 15-260, y 445-580. It is a flat oval with the cushion pasted inside it and no rim volume.
- Feed trough, x 580-1000, y 505-655. It is a plain box with no wood grain direction and no worn edges.
- Grain sack, x 945-1045, y 455-550. It is a flat cardboard silhouette.
- Coin-like straw disk, x 10-90, y 680-720.

**Attic**
- Hatbox and case stack, x 280-470, y 445-685. The boxes are misregistered cutouts; the bottom drum's top edge does not match its body.
- Rolled rug's end fringe, x 1195-1240, y 635-730. It is a grey zig-zag paper cutout.

**Hedge**
- Small topiary, x 65-220, y 440-750. It reads as stacked shiny vinyl leaf shapes, not a clipped yew.
- Stone bench, x 115-420, y 450-540. It is a flat grey slab with no top plane and no edge light.

**Pumpkin courtyard**
- Hay bales:
  - x 170-460, y 575-700
  - x 95-225, y 415-470
  - x 1100-1250, y 445-510

  They are flat boxes with ruled straw.
- Green vine sprigs scattered on the paving (for example x 40-90, y 560-572 and x 825-890, y 735-750). They are flat green stickers.

**Graveyard**
- The ruler-straight rows of tiny grass spikes along the tomb bases:
  - x 0-340, y 690-720
  - x 400-625, y 555-570

**Greenhouse**
- Puddles on the paving, x 280-1000, y 340-545 (for example x 520-560, y 462-472 and x 548-602, y 530-545). They are opaque black ellipses, like holes, not water reflecting the glasshouse.

**Lampworks**
- The brass coil disks on the floor:
  - x 270-350, y 680-695
  - x 950-1030, y 645-660

  They are flat decals.

**Passages**
- The side crates, x 290-530, y 260-380 and x 870-1110, y 265-440. They are the same crate repeated, which reads as copy-paste.
- The two open books on the floor:
  - x 305-415, y 630-675
  - x 1125-1230, y 620-665

  They are flat cards with no page curl.

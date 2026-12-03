# S45 judge 1: the three weakest fight rooms

I looked at all 17 rooms at 1x, then cropped and zoomed the candidates at 2-3x. The crops are in D:/UILOOP/s22out/S45w1/. I also ran a quick value and edge measure, with the label band cut off (y < 740). It sorts the rooms by how sharp their edges are. The three softest are the dormitory (Laplacian mean 7.2), lampworks (7.8) and passages (8.0). The sharpest is the greenhouse (13.7). The kennels and the attic have the lowest top value (p98 107, against 145-169 in the best rooms).

## Rough order, best to worst

1. Study / library: crisp shelving, a sharp rug, a clear focal chair and globe
2. Heart of the house
3. Crypt / ossuary
4. Foyer / parlor
5. Ballroom
6. Nursery
7. Graveyard
8. Kitchens
9. Attic
10. Greenhouse
11. Bathhouse
12. Pumpkin courtyard
13. Hedge maze
14. Secret passages
15. Lampworks
16. Kennels
17. Sleeping quarters (dormitory)

---

## 1. Sleeping quarters (weakest room)

**Weakest region:** the left bed row and washstand, about **x 40-470, y 240-410**. The big left window just above it, **x 65-165, y 0-215**, has the same problem.

**What it reads as now:** a row of beds seen through fogged glass. The washstand jug and basin at (60-115, 255-300) are drawn see-through, so the bed and quilt behind show through them. The washstand and the nearest bed take up the same space. The quilts are flat grids of red, green and blue triangles that never fold over the mattress edge. The brass bedheads are soft tan tubes. Nothing has a shadow under it. The beds float.

**Values:** the room is crushed into the 15-70 band: median L 13, 63% of the frame below L 20, and the top value only 110. There is no true black under the bed frames and no highlight on the brass knobs. The left window is a milky blue-grey slab, which is a pale dark, a defect under the standing ruling.

**Edges:** the softest room in the house. Every edge carries a halo, and the objects overlap each other instead of standing in front of each other.

**Light:** the candles at about (47, 262) and (297, 255) light nothing near them: no warm pool on the wall and no glint on the bedheads. The moon window at the end lights none of this side.

**Fix, a richer painted replacement:** paint each bed as a solid object.
- **Bedstead:** a dark iron bedstead with turned brass finials, each finial catching a hard candle highlight.
- **Quilt:** a patchwork quilt that drapes over the mattress edge, with a lit top plane, a darker fold-shadow down its side and stitched seams between the patches. Add a pillow with a cool moon-side and a warm candle-side.
- **Shadow:** a black wedge of shadow under every bed, where it meets the floorboards.
- **Washstand:** an opaque white glazed jug with a crisp rim highlight and a reflected flame, and a basin with a dark interior.
- **Candle light:** the washstand candle throws a warm, falling-off pool on the wall above it and along the nearest bedhead.
- **Left window:** a deep blue-black night with crisp mullions, a few stars and moonlit frost on the lower panes, framed by dark curtains whose folds catch a warm candle edge.

## 2. Kennels and animal ward

**Weakest region:** the foreground straw drift and the flags under it, about **x 200-780, y 640-760**. The right-hand drift at **x 1020-1280, y 470-580** has the same problem.

**What it reads as now:** a spray of glowing orange matchsticks laid over grey-umber slabs. The straws are hard, separate sticks with no clump and no body. They are brighter than anything else in the room, they cast no shadow, and they sit on top of the floor instead of lying in it. Between them the flags are a flat mid grey-brown with crack lines drawn on.

**Values:** the room has the lowest top value in the house (p98 107, tied with the attic). The only bright pixels are this straw, at the bottom edge of the frame, the place the light should reach least. The flags have no darker joints against lighter tops, so the floor reads as one mid-value field.

**Edges:** the straw has hard edges and the stone is soft and smeared. They read as two layers that do not belong together.

**Light:** the light sources are the lantern at (535, 240) and the hanging lamp at (860, 115). The straw nearest the camera is lit hardest, which turns the falloff upside down.

**Fix, a richer painted replacement:** paint the straw as a heaped bedding drift.
- **Drift:** a lit crown of pale-gold stalks over a body of mid ochre, with a dark under-edge where the drift meets the stone.
- **Detail:** separate stalks only along the fringe, each with its own small shadow, plus a few seed heads, chaff and a dropped feed scoop.
- **Lighting:** grade the light on the drift from the lantern, so the near drift is warm but lower in value than the lantern's own pool.
- **Flags under the drift:** worn sandstone with lit edges, dark dust-filled joints, and straw caught in the joints so the two layers meet.

Also in this room: the back-wall window at (404-457, 62-107) is a flat blue square. It needs mullions, a frame with a lit sill, and a moon-blue that fades toward the corners.

## 3. Lampworks

**Weakest region:** the back wall of shelves and the arched kiln, about **x 180-860, y 130-330**.

**What it reads as now:** brown fog with rows of tiny lights. The bottles are 2-3 px glints with no glass body. The shelf boards dissolve into the wall. The brick arch at (565-735, 185-260) is a smudge. A blue light shaft from (310, 0) down to (330, 260) lays a milky wash over the left shelves.

**Values:** the wall is mid-brown, L 30-60, all the way across. There is no black between the shelves and no lit front edge on any board. The only highlights are scattered dots, so there is nothing for the eye to land on.

**Edges:** soft and smeared. This room is the second softest of the 17 (Laplacian mean 7.8). The owner's ruling ranks haze below stair-stepping.

**Light:** about a dozen hanging lamps above, at x 140-420 and 640-1140, y 0-110, should rake this wall with warm pools. Instead the wall is lit as one even haze.

**Fix, a richer painted replacement:** paint the wall as a stocked shelving bay.
- **Shelves:** dark oak boards with a lit front edge and a black gap behind each row.
- **Glass on the shelves:** bottles and chimney glasses you can tell apart: green, amber and cobalt bottles, wick tins, globe blanks. Each one has a tinted body, a darker core and a crisp rim highlight, and some have small paper labels.
- **Kiln:** brick voussoirs radiating around the arch, with an ember glow inside that lights the mouth and the first bricks.
- **Lamp light:** each hanging lamp casts a warm, falling-off pool on the wall, with real darks between the pools.
- **Moon shaft:** a crisp cool beam through a window with drifting dust, which lands on a lit bench top instead of fogging the shelves.

---

## Decals, stamps, boxes and smears elsewhere in the house

- **Kitchens:**
  - The crock stamped with a big "3" at (895-1005, 455-590), the flour sack's "V" monogram at (1095-1150, 405-450) and the "XXX" sack at (955-1045, 395-510) all read as printed stickers.
- **Lampworks:**
  - The "LAMPS" stencils on the crates at (145-240, 620-645) and (830-920, 585-610), and the hazard diamonds at (140-195, 495-545) and (835-885, 465-510), are flat stamps that do not follow the planks.
  - The glass globes on the crates at (95-260, 430-470) and (775-925, 405-440) are milky bubbles.
- **Kennels:**
  - The doghouse nameplates at (190-265, 338-352) and (1105-1145, 345-357) are boxes of pixel scribble.
  - The oval plaques above the stalls (a row at y about 160) are flat lozenges.
  - The doghouse gables are flat planes with plank lines drawn on.
- **Secret passages:**
  - The crates at (290-380, 320-380) and (1005-1105, 355-440) are plain boxes with an X.
  - The book stacks at (30-150, 555-680) and (850-975, 550-670) have flat spines with square "label" stamps.
- **Graveyard:**
  - The red leaves over the grass at (500-1000, 520-760) are scattered flat decals with no shadow and no curl.
  - The brown path squiggle at (880-1280, 520-610) reads as a brush smear.
- **Pumpkin courtyard:**
  - The green four-leaf sprigs, for example at (40-80, 545-570) and (820-890, 730-745), are repeated clip-art stamps.
  - The moon at (820-895, 30-105) is a noise-filled disc.
- **Hedge maze:**
  - The moon at (818-888, 10-82) is the same noise disc.
  - The lawn is flat mown stripes.
  - The topiary's shadow at (80-210, 720-770) is a black blob.
- **Bathhouse:** the water in the tubs is a flat blue-grey plate with a white squiggle, for example at (1010-1225, 400-425).
- **Attic:**
  - The hatbox stack at (285-470, 445-685) is boxes wearing a flat cloth texture.
  - The two square "target" panels at (515-555, 175-225) and (748-790, 175-225) read as decals.
  - The pool from the round window at (500-745, 340-420) is a flat light decal.
- **Ballroom:**
  - The musicians in the gallery at (510-800, 135-160) are cut-out silhouettes.
  - A purple haze smears the lower back wall at (260-950, 190-300).
- **Crypt:** the "ANNO MCX" floor slab at (1090-1280, 650-730) reads as stamped type, not cut stone.
- **Heart:** the plant in the urn at (925-1070, 345-395) is a lumpy green smear.
- **Greenhouse:** the black void at the left, (0-250, 290-500), holds nothing and reads as a hole.
- **Study:** the open books on the floor at (650-775, 655-705) and (735-800, 400-430) are flat cards.

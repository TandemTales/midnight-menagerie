# Survey 38: weakest rooms (judge 2)

I read the rubric and studied the four samples, then looked at all 17 rooms at 1x in reverse alphabetical order, with nearest-neighbour crops at 1.4x to 3x. The crops are in D:/UILOOP/s22out/S38w2/. I also measured each region: L is luma from 0 to 255, "lap" is mean absolute Laplacian, a rough measure of drawn detail, and "sat" is mean saturation. No room has a milky black point; every room's 2nd-percentile luma is between 0 and 2.2. The weaknesses below are about drawing, not exposure.

## Rough best-to-worst order

1. **study-library**: two storeys of shelving with real book colour, a moon window, and objects (chairs, globes, desk) that are all well drawn.
2. **nursery**: dense and readable. The frieze, fireplace, shelves, horses and chest all carry.
3. **pumpkin-courtyard**: the mansion backdrop at painting level, and the pumpkins read.
4. **sleeping-dormitory**
5. **graveyard-yard**
6. **crypt-catacomb**
7. **kitchens-kitchen**
8. **attic-attic**
9. **heart-heart**
10. **passages-passage**
11. **kennels-kennels**
12. **hedge-hedge**
13. **ballroom-ballroom**
14. **lampworks-lampworks**: the lamps are rich, but the near floor is the softest floor in the house (lap 3.8).
15. **greenhouse-conservatory**
16. **foyer-parlor**
17. **bathhouse-bathhouse** (weakest)

---

## 1. Bathhouse (weakest room)

**Weakest region: the near floor, the tile band across the whole foot, (0,620)-(1280,745).**

**What it reads as now:** graph paper, or a tilemap. It is a dead-even grid of saturated blue and green squares, every tile the same size, with a one-pixel light line on its far edge. At 1x it reads as a game-engine checker floor, not a bathhouse floor, and it covers the lowest sixth of the frame, where the eye lands first.

**Values:** mean RGB is about (22,33,33), lap 6.3. Each tile is a single flat value, with its top and front faces the same. There is no dark grout to anchor the grid, so the alternating hues do all the work and the floor turns to pattern. Nothing reflects in it. This is a wet room full of copper tubs and moonlit arched windows, yet the floor has no tub glow, no window slices and no lantern glint. The only modelling is darker rows toward the camera.

**Edges:** every tile is a ruler-straight rectangle with a uniform lit hairline, the same one on every tile. Nothing is chipped, nothing is out of true, and no tile edge is worn. The regularity is what makes it read as stamped.

**Light:** the warm lantern pool near (700,440) and the cold moon shafts stop well short of this band. The foreground gets no sourced light at all, only a dim ambient fade.

**Fix (a richer painted replacement):** paint the near floor as wet, glazed ceramic:
- Each tile gets its own glaze variation (two or three hues inside the tile), a dark near bevel, a lit far bevel, and fine crazing.
- Wide, dark, sunken grout lines that widen toward the camera and hold thin standing water.
- Puddle sheets lying across several tiles, broken by the grout, that mirror the copper tubs as warm vertical streaks and the arched windows as cold blue-white panes.
- Sharp specular glints along wet tile edges where the lantern and moon catch them.
- A mosaic border band (a running key or wave) where the floor meets the bath mat, plus a few odd-coloured and chipped replacement tiles, so the blue-green alternation becomes laid tilework rather than a checker.

The bath mat above it, (310,570)-(760,660), has the same problem in wood. It is a box of identical orange planks. Paint it as slatted teak with water-darkened slats, gaps that show the wet tile through them, a sodden near edge, and a towel corner trailing onto it.

---

## 2. Foyer (second weakest)

**Weakest region: the fireplace and chimney breast, (525,195)-(770,318).** It sits dead centre at the end of the runner, the focal point of the first room a player ever sees.

**What it reads as now:** a cardboard cut-out of a fireplace. The mantel, jambs and overmantel wall all carry the same mottled tan camouflage noise as the wall around them. The firebox is a murky brown hole, the grate is a pale grey bar, and the "fire" is a faint smudge on top of it. At 3x the mouldings are soft brown lines, and the jambs smear into the wall.

**Values:** the mantel's lit face and the wall behind it are only a few levels apart. Inside the firebox there is neither the room's deepest black nor a hot, bright core. The value range is mid-tan to mid-brown throughout, so the eye slides off the focal point.

**Edges:** soft and outlined. There are no crisp incised mouldings, no cast-shadow undersides on the mantel shelf, and no lit arrises.

**Light:** the fire lights nothing. The hearthstone, the end of the runner and the underside of the mantel all get the same ambient warmth as the rest of the wall, so the room's candlelight has no source.

**Fix (a richer painted replacement):** carve a veined pale-marble chimneypiece:
- Crisp, dark, incised mouldings, a lit top arris on the mantel shelf, and a deep cast shadow beneath it.
- Console brackets on the jambs, and a carved cartouche on the frieze, which ties in with the samples' cartouches.
- A black iron firebox with a cast-iron fireback in relief (fleur-de-lis or crest) whose rim catches orange.
- A basket grate holding glowing embers and two or three tongues of flame, the brightest warm point in the room.
- Fire light spilling hot across the hearthstone, up the inner faces of the jambs and onto the near end of the runner, with flickering cast shadows from the candlesticks and clock on the overmantel.

**Secondary region, (820,420)-(1220,740):** the right floor is a cold, greyed, hazy wash. Saturation is 0.49 against 0.75 on the left floor, the plank seams are soft, and the colour reads as grey-blue mist. That is the "grey dark" the owner rules a defect. Paint it as a moonlight shaft through an unseen window instead: sharp-edged pane shadows (mullions) lying across the planks, plank seams and nail heads lit cold-silver inside the shaft, and deep brown-black boards outside it.

---

## 3. Greenhouse (third weakest)

**Weakest region: the fountain and the puddles in the lamp pool, (540,395)-(730,650).**

**What it reads as now:** a ghost of a fountain. The column, both bowls and the finial are the same sandy tan as the lamp-lit floor behind them, so it reads as a translucent cut-out laid over the floor. The figure on top is an unreadable lump. The water is three thin cyan hairlines dropping from the bowl lips. The puddles around it are flat ellipses stamped on top of the brick pattern: dark ovals and grey ovals, all the same shape, ignoring the joints.

**Values:** mean RGB is (98,81,45). The fountain sits inside the brightest floor pool at almost the same value as that pool, with no dark side, no wet dark stone, and no cast shadow on the floor. The bowl undersides are barely darker than their tops.

**Edges:** soft on the lit side, where the outline dissolves into the floor. The finial has no silhouette. The puddle edges are perfect ellipses.

**Light:** the lamp post at (563,290) lights the floor but not the fountain's faces. Nothing in the water catches the lamp.

**Fix (a richer painted replacement):** a weathered stone fountain with its own dark:
- Moss-dark, wet stone on the side away from the lamp, and a crisp lit rim along each bowl lip.
- Verdigris and lime drips down the column.
- A carved heron or cherub finial with a clear silhouette against the dark back glass.
- Water as falling sheets: bright, broken ribbons from each bowl, a white splash crown where each sheet lands, and ripple rings in the basin that catch the lamp.
- A cast shadow from the fountain across the lit bricks.

Repaint the puddles as true reflections. Give them irregular edges that follow the brick joints, a dark wet halo darkening the bricks around each, and in each one a mirrored glint of the lamp and a slice of the dark glass ribs.

---

## Other objects that read as decals, stamps, boxes or smears

- **Ballroom rose petals, (330-880, 545-700):** dozens of identical red rings with pale centres, all the same size, scattered flat. They read as decals.
- **Ballroom dropped fans, (345-480, 603-625) and (715-820, 523-540):** grey, featureless smears with no ribs and no painted leaf.
- **Bathhouse drain, (150-215, 568-600):** a hot orange disc, flat as a sticker.
- **Lampworks floor coils (hoses), (270-350, 678-696) and (950-1030, 643-660):** flat grey spirals stamped on the floor.
- **Lampworks near floor, (380-1280, 640-745):** soft, smeared brown flagstones (lap 3.8, the lowest of any floor). The crate shadow at (740-1000, 655-690) is a black smudge.
- **Kitchens near floor, (0-1280, 650-745):** an orange smear with faint joint lines (lower-third lap 5.7). The onions at (800-945, 680-730) are dark blobs.
- **Graveyard fallen leaves, (850-1280, 500-740):** one orange lozenge repeated at one size, on a brushy, smeared dirt ground.
- **Pumpkin courtyard leaf sprigs:** the green clover clusters around every pumpkin (e.g. 20-90, 545-570; 960-1010, 595-615; 1180-1230, 680-700) are one sticker, repeated.
- **Passages book stacks, (30-300, 550-680) and (850-1110, 530-670):** front-on spine stacks with flat faces, reading as striped boxes. No page edges or top covers show.
- **Crypt open graves:** the gold skeleton or key outline inside the near-right grave, (815-925, 550-625), and the key in the left grave, (170-250, 503-530), read as gold line decals, not bones lying in a pit.
- **Heart foreground candle clusters, (0-145, 570-705) and (1175-1280, 605-735):** identical plain cylinders with identical stamped flames and no wax drips.
- **Runner medallions in the heart (480-760, 420-740), foyer (540-710, 350-740) and sleeping quarters (560-700, 380-800):** the same concentric-ring medallion repeated down each runner, flat, with no pile or wear.
- **Study rug, (80-1200, 495-665):** a vector-flat diamond print with no pile, no fringe and no lifted corner.
- **Attic hatbox stack, (290-470, 500-685):** stacked boxes with flat-faced lids. The striped box reads as a cylinder of wallpaper.
- **Kennels bales, (225-575, 450-680):** a striped fur texture wrapped on boxes. The cut ends read better than the faces.
- **Greenhouse front rail, (0-1280, 708-726):** a flat green bar across the foot.

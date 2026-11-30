# Survey 39 -- weakest rooms (judge w1)

Samples read first (title, mainMenu, selectCompanion, selectKid). The bar is mainMenu.png: every object has a lit side, a shadowed side and a dark accent, and the lines are crisp. All 17 empty fight rooms in C:/UILOOP/s22/S39f were viewed at 1x, with 1.4-2x crops (written to D:/UILOOP/s22out/S39w1/). No room has a milky or grey dark: the 1st-percentile luminance is 0 in every frame. The weak rooms fail in other ways. Their light is murky or flat, so the brightest thing in a region is a smear. Or their objects are flat cut-outs.

## Rough order, best to worst

1. **Study / library**: shelves full of books, a tufted wing chair and globe that are really modelled, and a clear warm-to-dark recession.
2. **Foyer / parlor**: fireplace, portraits, a runner pulling the eye in, warm left and cool right.
3. **Lampworks**: dense benches, lamps that light their surroundings, crates with depth.
4. **Attic**: the moon window, telescope and trunks are strong. The window's light disc on the floor is a pasted ellipse.
5. **Heart of the house**: the portrait gallery and candles are strong. The runner is large and plain.
6. **Nursery**: rich back wall. The blocks and frieze are weak.
7. **Ballroom**: striking architecture and band. The floor dressing is decals.
8. **Crypt / ossuary**: coherent. The floor is a large, soft field.
9. **Graveyard**: the chapel and mansion are good. The right-hand dirt is a smear.
10. **Bathhouse**: coherent, but the floor is a loud teal grid.
11. **Greenhouse**: the fountain is good. The middle of the room is dark and empty, and the front rail is flat.
12. **Pumpkin courtyard**: the jack-o'-lanterns are copies, and the floor cracks are graphic lines.
13. **Hedge maze**: the path is good. The hedge walls are stamped blobs.
14. **Kitchens**: the softest frame (lowest edge energy of all 17). The range is a dark box.
15. **Sleeping quarters**: murky. The beds are flat patchwork cut-outs.
16. **Secret passages**: an empty corridor of plain boxes, with book stacks set out like cards.
17. **Kennels**: one sepia haze from edge to edge (95th-percentile luminance 83, the lowest high end in the house), and the floor is a smear.

---

## 1. Kennels: weakest region is the right floor, x 900-1280, y 460-800

**What it reads as now.** A field of big, flat, orange slabs under a uniform orange haze. The straw drift at about (1020-1280, 470-570) is a glowing gold smudge, not a heap. The water bowl at (1015-1090, 628-656) is a blue oval sticker. Stray straw lines float over the slabs like scratches.

**Values.** The whole region sits in one band of orange-brown. There is no true dark accent apart from the trough's shadow, and no highlight except the smeared drift. Every slab has the same value, so the floor has no plane changes.

**Edges.** The slab joints are soft, dark, blurred lines. The drift has no outline at all: it fades into the floor. The bowl's rim is a single soft ellipse with no lip.

**Light.** There is no source logic. The lantern at (535, 240) and the blue windows at (405-460, 60-110) do not show up on the floor. The haze lights everything equally.

**Fix: a richer painted replacement.**
- Paint the slabs as worn stone flags, each with its own value and a slightly varied hue (ochre, umber, one or two greyed).
- Give each flag a chipped, rounded arris that catches warm lantern light on the side facing (535, 240), and a crisp dark grout line with a thin cast shadow beneath it.
- Add a cold blue rim of moonlight on the flag edges nearest the windows, so the floor has a warm side and a cold side.
- Rebuild the drift as a heaped mound:
  - a dark, tucked underside where it meets the stone;
  - a lit crest of separate bright stalk tips;
  - a few long stalks breaking out across the grout lines.
- Paint the enamel bowl with a rolled rim highlight, a chipped blue edge, an inner shadow, water with a reflected glint, and a few kibble pieces beside it.
- Lay a defined warm pool of lantern light on the flags, with a readable falloff.

## 2. Secret passages: weakest region is the near book stacks, x 30-420, y 505-690 (and the matching right group, x 850-1230, y 500-670)

**What it reads as now.** Stacks of flat rectangles set in a straight row parallel to the frame, like cards propped on the floor. Every spine carries the same stamped gold label glyph. The open books at (305-410, 630-675) and (1125-1230, 620-665) are flat grey cards. Each stack sits on a uniform black halo shadow.

**Values.** The covers are one mid value each. The page blocks are one flat cream band. Nothing in a stack is darker than the shadow halo or brighter than the candle flame, so the stacks have no volume.

**Edges.** The edges are hard and ruler-straight, with no wear and no rounded spines. The black halo shadow is a soft blur detached from the book's footprint.

**Light.** A lit candle sits on top of each stack (85, 515) and (920, 510), but its light falls on nothing. The covers below it are as lit as covers a metre away.

**Fix: a richer painted replacement.**
- Turn each stack at a different angle to the floorboards, and let one slump into a leaning cascade.
- Paint the spines rounded, with raised bands that catch a bright line of candlelight and a dark core between the bands.
- Give each book its own gilt title and tooling.
- Paint the page blocks with ruled cream edges, darker gutters and slightly fanned leaves.
- Lighten the worn cover corners, and put a ribbon marker trailing from one book.
- Paint a puddle of melted wax on the top cover, with a warm light pool falling across the upper two books and onto the boards.
- Paint the open books with pages curving up from a shadowed gutter, lines of text, and one page half-turned.
- Ground each stack with a contact shadow that hugs its footprint.

## 3. Sleeping quarters: weakest region is the left bed row, x 0-470, y 235-420

**What it reads as now.**
- Beds of hard-edged patchwork triangles, like quilt decals on boxes.
- Brass bedsteads that are flat cream cut-outs.
- Washstands that are flat beige slabs.
- A pitcher at (90-150, 248-300) that reads as see-through.

The whole row sits in a murky brown dark broken only by firefly specks.

**Values.** The quilt patches are saturated mid-values with no fold shading. The bed frames are one flat cream from top to foot. The dark around them is deep (not milky) but undifferentiated, so the beds and the back wall merge.

**Edges.** The patch edges are razor-sharp straight triangles. The rails are flat-edged and have no round form. The mattress edges vanish into the dark.

**Light.** There are candles on the washstands at (97, 150) and (300, 248), but they light nothing. No pillow, sheet or frame shows a warm side.

**Fix: a richer painted replacement.**
- Paint the brass bedsteads as round tubes: a bright specular line, a dark core and a warm reflected edge. Give the ball finials a candle catchlight.
- Drape each quilt over the mattress edge:
  - folds that break the patchwork;
  - stitched seams between the patches;
  - a turned-down white sheet;
  - a pillow with a soft hollow and a lit crown.
- Let each washstand candle throw a warm pool across the nearest pillow and the nightstand top, with a defined falloff into the room.
- Paint the pitcher as glazed china, with a highlight streak, a solid body and a basin rim.
- Shade the patch colours by their folds, so they read as cloth instead of tiles.

---

## Other objects anywhere in the house that read as decals, stamps, boxes or smears

- **Ballroom.** The rose petals at (300-900, 540-700) are identical red ring-dots, like confetti stamps. The dropped fans at (345-470, 600-625) and (715-810, 522-540) are grey smears.
- **Graveyard.** The leaves on the right-hand dirt (850-1280, 500-720) are uniform orange dots. The worn path swirls in the dirt are soft smears.
- **Kitchens.**
  - The top-shelf crockery (415-850, 10-45) is orange pixel blobs.
  - The range (465-855, 100-320) is a flat dark box with four half-moon lights.
  - The "XXX" sack and the "3" crock (900-1180, 340-590) read as printed stickers.
- **Passages.**
  - The plain crates at (290-395, 270-380), (875-930, 285-340) and (1005-1200, 265-440) are boxes.
  - The far pink crates at (345-385, 228-272) and (700-745, 228-272) are flat.
  - The far blue floor patch at (300-780, 272-305) is a flat cold smear.
- **Nursery.**
  - The alphabet blocks at (340-520, 440-560) and (765-925, 580-680) are dull grey cubes with faint, repeated letters.
  - The animal frieze at (140-1280, 68-106) is a row of flat silhouette stickers.
- **Hedge maze.** The hedge walls at (280-790, 135-340) are one repeated rounded-blob stamp. The topiary at (65-225, 445-750) is a twisted green ribbon.
- **Pumpkin courtyard.** The jack-o'-lantern faces are one face repeated. The floor cracks at (650-900, 450-600) are graphic black zigzags.
- **Attic.** The window's light disc on the floor (495-745, 335-420) is a pasted ellipse. The hatbox stack (285-470, 440-685) is flat cylinders with no lid lip.
- **Greenhouse.** The front railing (0-1280, 700-780) is a flat bar with evenly spaced green lines.
- **Crypt.** The skeleton in the near open grave (815-925, 550-625) is a flat cream line drawing. The wrapped bodies in the niches are one repeated shape.
- **Kennels.**
  - The bale faces at (225-575, 450-685) are stamped horizontal stripe rows.
  - The feed in the trough (595-980, 505-530) is an even pebble texture.
  - The nameplates on the doghouses are blank stickers.
- **Bathhouse.** Every towel carries the same red-and-blue stripe pair.

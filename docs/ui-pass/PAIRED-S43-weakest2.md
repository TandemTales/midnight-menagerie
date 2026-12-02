# S43 judge 2: the weakest rooms in the house

I looked at all 17 empty fight rooms at 1x, in reverse alphabetical order, and cropped them at 2x (crops in D:/UILOOP/s22out/S43w2/). Region values are luminance (0-255) and HSV saturation, measured with PIL.

## Rough best-to-worst order of all 17

1. **Crypt / catacomb.** Best in the house. The flags have depth, the carving is cut, and the warm-to-dark falloff is real. The ossuary niches read as objects.
2. **Nursery.** Richly dressed and readable: frieze, toy shelves, fireplace, alphabet rug. The darks are real darks.
3. **Study / library.** Two storeys of books and a believable moon window. The near rug is a little clean and vector-like.
4. **Sleeping / dormitory.** The moon window, runner and toy chest read well. The bed rows go soft at the back.
5. **Foyer / parlor.** The parquet and runner are strong and the portraits hang well. The green chairs are flat.
6. **Pumpkin courtyard.** The mansion, moon and wall are lovely. Every pumpkin wears the same carved face.
7. **Heart.** The portrait wall and runner are good. The two shrouded statues are faceless smears.
8. **Ballroom.** The orchestra gallery and chairs work. The petals are flat red discs, and the near tiles are big flat ochre slabs.
9. **Kitchens.** The range and brick are good. The front crocks and sacks carry stamped glyphs ("3", "XXX").
10. **Passages.** The near book stacks and runner are good. The far end of the corridor is a murky blue band with loose crates.
11. **Lampworks.** Rich benches and shelving. The pendant globes are flat orange discs and the blue light shafts are flat strips.
12. **Greenhouse.** Strong ironwork and ferns. The floor is one lit texture with blue-black puddle blobs laid on top.
13. **Attic.** The rafters and round window are good. The middle of the floor is a milky moon-disc decal, and the hat-box stack is unshaded cylinders.
14. **Graveyard.** The sky, chapel and mansion are good. The ground is a milky grey-green, and the headstones are front-facing cards.
15. **Hedge maze.** The path is good. The lawn is two flat stripe greens, the hedges are one bubble stamp, and the near-left topiary and bench are paper cut-outs.
16. **Bathhouse.** The tile floor is a high-chroma teal grid that aliases and has no light, and the near mosaic band is stair-stepped pixel blocks.
17. **Kennels.** Worst. The floor is a saturated orange glaze with glowing straw confetti, the bales are flat tuft stamps, the signs are illegible pixel glyphs, and the back wall is a brown smear.

## The three weakest rooms

### 1. Kennels: the near floor and straw, x 0-1100, y 620-800

**What it reads as now.** An orange-tinted photo filter over a dark floor, with hundreds of bright yellow matchsticks scattered across it. The straw does not lie on the floor; it floats over it like confetti. The worst patch is under and in front of the bales (x 380-1000, y 650-800) and in the left drift (x 0-220, y 660-760).

**Values.** The floor is one hue at very high chroma: mean saturation 0.88, mean RGB about 72/33/11, the most saturated region I measured in the house. Every strand of straw sits at the same high value (p95 about 104) whether it is in the lamp pool or six feet out of it, so the straw carries no form and no depth. Between the strands there is no mid-tone, only the glaze. The bales above (x 225-580, y 450-685) repeat the problem: one ochre with horizontal tuft dashes, the same value on the top face and the front face.

**Edges.** Each straw strand is a hard, thin, evenly lit stick with no shadowed underside and no contact with the boards. The floor's own seams are soft, blurred dark lines, so the hard sticks float over a smeared ground. The bale ends at x 560-580 and x 490-510 are ragged brushed smears, not cut straw.

**Light.** None. The lantern at (535, 240) and the moon window at (430, 85) should give a warm pool falling off to cool dark at the frame's foot. Instead the whole foreground is lit by an even orange fill, as bright at y 780 as at y 620. Nothing casts a shadow except a soft blot under the bales.

**Fix: a richer painted replacement.** Repaint the floor as worn wide boards (or the room's flags, if those are kept), dark umber at about L 20-35 with real grain and nail-heads. Put straw on it in drifts, not as scatter: packed clumps with mid-ochre bodies, deep shadowed undersides and a cool contact shadow on the boards. Only the strands on top of a drift, and only inside the lantern's pool, catch a warm highlight. Out of the pool the drifts drop to dull khaki-brown and then to near-black at the frame's foot, keeping a few cool moon-blue glints on loose strands near the left. Give each bale a lit top face, a shadowed front face with packed-straw texture running along the stalks, twine that dents the straw, and clipped stalk ends at the cut faces. Lower the floor's chroma to something like 0.45-0.55, so the reds and greens of the doghouses become the colour notes again.

### 2. Bathhouse: the near mosaic band and duckboard, x 100-920, y 565-745

**What it reads as now.** A low-resolution Greek-key pattern built from square blocks, cream and pale blue in a cobalt field. It is stair-stepped and spaced out, so it reads as pixel-art lettering stamped on the floor. Above it sits a slatted wooden mat that reads as a stack of orange planks with no gaps, no wear and no weight.

**Values.** The tile grid alternates near-black grout (p5 = 0) with bright, high-chroma tiles, so every square is a full value jump. That makes a checkerboard of values, not a floor. The cream key-blocks are the same value at x 130 as at x 880. Above the band the floor turns into a teal glow (mean RGB about 43/73/71, p95 157) that is brighter than the moon windows that are meant to light it.

**Edges.** The key pattern's outer edges stair-step block by block. In the middle distance (x 0-600, y 330-450) the grid's horizontal grout lines alias into streaks. The duckboard's slats have crisp ends but no gaps, so no tile shows between them.

**Light.** The moon shafts (x 350-520, y 30-330) are flat translucent strips that light nothing where they land. The warm lamp at (800, 290) makes no pool on the wet tile. A wet tile floor under moonlight should be the most reflective surface in the house, and here it reflects nothing.

**Fix: a richer painted replacement.** Re-lay the band as a proper Victorian bath-house tessellated border: a Greek-key meander in small tesserae (cream, ox-blood and cobalt) laid in running courses. Edge the meander with a fine double fillet, and give its corners neat mitred turns instead of stair-steps. Give the tiles a glaze. Each tile is a slightly varied value of deep sea-green or cobalt at about L 25-45, with mid-tone grout (not black) and a soft bevel highlight on the edge nearest the moon. Lay wet sheen across them: long vertical reflections of the arched windows and of the lamp at (800, 290) in the near puddles, broken by ripple. Rebuild the duckboard as teak slats with dark gaps that show wet tile underneath. Darken and swell the slat ends where the water has soaked in, light the slat tops from the moon side, and lay it with a thin contact shadow.

### 3. Hedge maze: the near-left topiary, bench and lawn, x 0-430, y 360-770

**What it reads as now.** A paper cut-out of a spiral tree standing on a black oval hole, beside a grey plank laid on two pegs, over a lawn painted in two flat mowing stripes. The urn on the left plinth is fine.

**Values.** The lawn is two flat greens, mean L 28 with almost no range inside each stripe, plus a scatter of identical leaf-tuft stamps. The topiary is one mid-green with darker outline strokes, so the coils have no lit side and no underside. The bench's shadow is a pure black bar (x 150-420, y 535-560), and the topiary stands on a pure black ellipse (x 80-210, y 725-770). Those are the two darkest shapes in the scene, and both are flat holes, not shadows.

**Edges.** The topiary silhouette is a clean cut-paper edge with no leaf break-up against the lawn. The bench seat is a uniform straight-edged slab with a hard outline. The lawn stripes meet in straight hard lines. Behind them the hedge walls (x 270-790 and x 920-1060) end in dead-straight vertical cuts, and their surface is one repeating bubble motif.

**Light.** The moon at (850, 45) is the key light, but nothing on the left foreground is lit from upper right. The bench and the topiary are lit flat from the front, and their shadows fall straight down as black slabs.

**Fix: a richer painted replacement.** Paint the topiary as a clipped yew spiral with small-leaf texture, each coil lit along its upper-right flank in cool moon-green and falling to deep blue-black beneath. Plant it in a weathered lead or stone tub with moss at the rim instead of on a black hole. Rebuild the bench as a carved stone garden bench: scrolled ends, a chamfered seat edge catching a thin moonlit line, lichen and leaf litter on the seat. Its shadow should fall away from the moon (down and to the left) with a soft penumbra, and grass should show through the shadow. Replace the striped lawn with dew-wet tufted grass: blue-silver moonlit tips over a dark green body, clover and fallen leaves drifting in from the path edge. Give the hedge walls clipped tops with stray shoots and ragged ends where they turn the corner, so they read as yew and not as a bubble texture.

(Close fourth: the graveyard. Its ground at x 600-1280, y 480-760 is a pale, milky grey-green, mean RGB about 51/46/33 at saturation 0.46, which is the owner's "milky dark" defect. Its headstones are front-facing cards.)

## Other objects that read as decals, stamps, boxes or smears

- **Kennels, doghouse nameplates.** x 190-265, y 338-354 and x 1100-1175, y 343-358. The letters are illegible pixel glyphs (one half-reads "HELL").
- **Kennels, stall-front signs on the back wall.** A row along y 175-210. Yellow scribble glyphs that read as smears.
- **Kennels, bone stamps.** On the pink bed at x 85-135, y 505-520 and on the green water bowl at x 915-955, y 340-352.
- **Kitchens, crock and sacks.** The "3" on the crock (x 925-950, y 540-565), the "XXX" on the sack (x 955-1015, y 435-458) and the wheat-sheaf roundel on the flour sack (x 1090-1150, y 400-432) are flat print stamps on unshaded vessels.
- **Lampworks, crate labels.** The "LAMPS" stencils (x 145-245, y 618-648 and x 830-925, y 588-612) and the hazard diamonds (x 140-190, y 495-545 and x 835-885, y 465-515).
- **Lampworks, pendant globes.** x 138-185, y 8-55; x 388-433, y 30-82; x 858-905, y 55-108. Flat orange discs with no glass, filament or rim highlight.
- **Lampworks, blue light shaft.** x 300-325, y 0-250. A flat translucent stripe.
- **Greenhouse, puddles.** Across the brick floor, x 300-1000, y 330-470. Blue-black blobs pasted on with no reflection and no wet edge.
- **Attic, moonlight pool.** x 500-745, y 340-420. Reads as a projected milky decal disc sitting on a flat blue carpet patch.
- **Attic, hat-box stack under the straw hat.** x 280-470, y 440-690. Cylinders with no top faces and no shading.
- **Ballroom, rose petals.** x 150-1000, y 520-760. Identical flat red discs with no curl or shadow.
- **Ballroom, the two dropped fans.** x 360-470, y 600-622 and x 735-780, y 523-535. Grey stamps.
- **Graveyard, headstones.** x 400-540, y 585-720; x 775-860, y 535-665; x 905-1000, y 575-710; x 1040-1130, y 650-765. Front-facing cards with blurred inscription plates.
- **Graveyard, ring medallions.** On the near tomb slab, x 70-100 and x 225-255, y 640-675. Flat rings.
- **Heart, shrouded statues.** x 190-260, y 125-315 and x 995-1045, y 185-335. Faceless grey smears.
- **Passages, far crates and corridor end.** The crates at x 290-390, y 270-380 and x 875-930, y 285-340, plus the small crates at the corridor's end, are plain unlit boxes. The floor band at the end (x 450-990, y 270-305) is a murky blue void.
- **Bathhouse, towels.** x 25-180, y 405-600 and x 855-990, y 400-560. Flat grey cards with printed stripes and no folds or weight.
- **Pumpkin courtyard, jack-o'-lantern faces.** For example x 105-180, y 475-525; x 240-305, y 525-565; x 1060-1150, y 610-670. Every lantern wears the same carved face, so they read as one stamp.
- **Foyer, round-back chairs.** x 88-175, y 425-600 and x 1095-1215, y 420-595. Flat green ovals with no tufting or light.

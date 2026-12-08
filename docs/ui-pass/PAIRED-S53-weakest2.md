# S53 judge 2: the three weakest empty fight rooms

I looked at all 17 rooms at 1x, in reverse alphabetical order, and cropped and zoomed the suspect regions (crops are in D:/UILOOP/s22out/S53w2/). I also measured luminance over each frame above the label strip (y < 740).

## Rough best-to-worst order of all 17

1. **Study / library**: deep darks (p10 = 1), crisp shelving, chairs and globes that read as objects, a rug with real pattern. The best room.
2. **Sleeping quarters**: the moon window, bed rows and runner all stage well. The teddy bear is soft.
3. **Crypt / ossuary**: a strong vault and good skull pyramid. The floor slabs are a little flat.
4. **Pumpkin courtyard**: good silhouette of the house and good jack-o'-lantern glow. The hay bales are stamped.
5. **Heart of the house**: a good portrait gallery and candles. The back wall goes murky behind the arch.
6. **Attic**: the hatboxes now read well. The rolled rug reads as a decal-wrapped tube.
7. **Kitchens**: a good range and brick wall. The sacks and crocks in the foreground carry sticker labels.
8. **Nursery**: a good back wall and frieze. The rocking horses are flat grey with stamped rings.
9. **Passages**: good recession. The crates are cardboard and the far end is soft.
10. **Lampworks**: rich lamps. The benches flatten in the middle distance.
11. **Foyer**: the back wall is a soft tan-gold haze, and its darks are lifted (p10 = 5).
12. **Kennels**: good stall row. The foreground is hay bales stamped with stripes, under a heavy dark vignette.
13. **Ballroom**: the room shell is fine. The chairs are flat quilted discs on sticks.
14. **Graveyard**: the stones are milky grey-blue cardboard and the leaves are decals.
15. **Greenhouse**: one wide mid-value tangle across the foreground.
16. **Bathhouse**: a milky cyan floor with a glitch-white square stamped into it.
17. **Hedge maze**: the milkiest room in the house (p2 = 1, p10 = 9, the shallowest darks of all 17). It is a felt diorama.

---

## 1. Hedge maze (worst)

**Weakest region:** the back hedge wall, x 270-790, y 135-345.

**What it reads as now:** a green felt billboard, a flat rectangular slab with a leaf texture tiled over it, standing in the lawn like a stage flat.

**Values:** the whole slab sits in one narrow mid-green band (median 21, 90th percentile 75, std 30 over a 520x210 area). The clipped top is no lighter than the face, so the slab has no top plane and no thickness. Nothing in it reaches a true near-black where it meets the ground, or anywhere a gap should be. The dark blotches across the middle are shading noise that describes no form.

**Edges:** the left end is a dead-straight vertical cut, and the right end butts into the next hedge with no overlap. The top line is a soft wobble of identical bumps. No sprig or leaf cluster breaks the silhouette against the sky, and the base meets the lawn on a straight line with no skirt of shadow.

**Light:** the lantern at (312, 290) burns right beside the hedge, yet the leaves next to it take no warm falloff. The moon at upper right puts no cool rim on the top edge. The fireflies are the only light on the slab.

**Fix (a richer painted replacement):** paint the hedge as a built mass:
- a moonlit top plane in cool blue-green, clearly lighter than the face;
- a front face that turns from lantern-amber leaves at the left end (a warm pool falling off over about 150 px from the lamp) into deep green-black toward the right;
- a dark arched gap cut into the hedge around x 520-600 (the maze going on), with the flagstone path running into it and swallowed by near-black;
- individual leaf clusters and stray twigs breaking the top silhouette against the sky;
- a near-black under-skirt where the roots meet the lawn, and the lamp-post's shadow thrown across the lawn;
- a few withered brown patches in the leaves, because this is the *Withered* hedge maze.

## 2. Bathhouse

**Weakest region:** the left floor field, x 0-640, y 320-560, including the stamped white square at x 284-326, y 367-410.

**What it reads as now:** an aquarium-lit cyan tile floor with a glowing white double-square sticker floating on it. At 4x the square is two overlapping squares at 145-255 with hard edges and no falloff. It reads as a UI glitch or light leak, not as any object.

**Values:** this floor is the brightest large plane in the room. The region's median is 71 against 25 for the room as a whole, and its 90th percentile is 168. A cyan-white wash lifts every dark between the tiles to a milky teal, so the towel horse, jug and bucket sit darker than the floor under them and read as cut-outs pasted on a lightbox.

**Edges:** the grid is mechanically regular. Every tile is the same size and every grout line the same width, with no wear, chips or wet edges. The square's edges are the hardest thing in the room.

**Light:** the moonlight from the arched windows arrives as a generic cyan haze. It should land as the shape of the windows: skewed arches of pale light with mullion bars crossing them. The tubs' copper bellies cast nothing onto the floor and reflect nothing in it, although the floor is supposed to be wet.

**Fix (a richer painted replacement):**
- Turn the white square into the moon's reflection in a shallow puddle: a broken, rippling streak of moonlight with two or three faint ripple rings, fed by a dripping brass tap and a drip line painted above it on the back wall.
- Paint the window light as stretched arch shapes with mullion shadows across the tiles.
- Paint the rest of the floor as deep sea-green going to near-black, with darker grout, chipped and worn tile edges, an occasional cracked tile, and dim copper reflections of the tubs.
- Give the Greek-key border a wet sheen where the window light crosses it.

## 3. Greenhouse

**Weakest region:** the foreground planter band and railing, x 0-1280, y 560-790.

**What it reads as now:** a plain brass handrail with evenly spaced green bars stretched across the full width, in front of a tangle of same-coloured terracotta troughs and spiky fern cut-outs.

**Values:** the troughs, pots, floor and fern fronds all sit in one mid band (median 59, 90th percentile 148). Nothing near-black separates the trough fronts from the floor behind them or one planter from the next, so the band reads as a single texture. The handrail is one uniform mid-brass tube. Under it the bars stand on flat black.

**Edges:** the fern fronds are sharp cut-outs with identical leaflets, and they cast no shadow where they overlap the troughs. The trough fronts are flat orange slabs with no lip or rim. The railing bars are identical and evenly spaced, like a barcode.

**Light:** the fountain lamp at centre and the small lantern at (292, 600) should make a warm pool that falls off toward the corners. Instead the whole 1280 px band is lit evenly, so the eye has nowhere to land and the railing competes with the fountain.

**Fix (a richer painted replacement):**
- Replace the plain rail with a cast-iron conservatory balustrade: scrolled panels between square posts, verdigris on the iron, and a round brass newel cap at centre catching the lantern's highlight while the rail falls into deep shadow toward both corners. Let a vine or two twine up a post.
- Behind the balustrade, give each trough a lit top rim and a shadowed front, with moss and water stains running down it.
- Give the ferns a dark under-layer of fronds in shadow, plus a few translucent fronds backlit by the fountain lamp.
- Put deep cast shadows between pots, so each planter separates from the next.

---

## Other objects that read as decals, stamps, boxes or smears

- **Hedge:** the foreground topiary (x 60-225, y 415-700) is a smeared green spiral cone with a fuzzy dark side. The ivy on the urns (x 1110-1230, y 515-590 and x 890-995, y 335-380) is identical stamped teardrops, and each urn holds the same three spike leaves.
- **Bathhouse:** the ceiling light shafts (around x 350-380 and x 515-530, y 30-200) are thin straight bars like smears. The towels carry flat printed stripes that ignore their folds (x 25-225, y 370-600 and x 850-990, y 400-560).
- **Graveyard:** the left tomb chest (x 0-335, y 585-705) is a grey cardboard box with stamped rings. The two orange worn paths at right (x 900-1270, y 520-600) read as painted ribbon lines. The red leaves are one decal scattered. The headstones in front (x 780-1130, y 535-760) are milky blue-grey with flat green moss.
- **Ballroom:** the chair backs are flat quilted discs (x 905-1010, y 445-555 and x 1075-1205, y 465-590). The beige one reads as a woven placemat on legs.
- **Kitchens:** the sacks and crocks carry sticker labels: "XXX", the wheat mark and the white scalloped "3" band (x 840-1180, y 340-590).
- **Kennels:** the foreground hay bales are a stamped stripe texture that ignores the bale's turn (x 220-580, y 445-690). The water trough (x 885-985, y 320-375) is a flat green disc.
- **Pumpkin courtyard:** the hay bales (x 170-455, y 580-700 and x 1100-1245, y 445-510) use the same stamped stripe texture.
- **Nursery:** the rocking horses are flat grey with stamped ring patterns (x 130-360, y 230-440 and x 920-1160, y 235-430).
- **Attic:** the rolled rug's diamonds (x 660-1190, y 628-735) are the same width along the whole roll and never foreshorten around the cylinder, so the rug reads as a decal-wrapped tube.
- **Lampworks:** the diamond hazard labels on the crates (x 140-190, y 500-545 and x 835-885, y 465-510) are flat stickers.
- **Passages:** the far crates (x 300-410, y 265-380 and x 880-1035, y 255-355) read as cardboard boxes.
- **Foyer:** the back wall (x 420-900, y 60-330) is a soft tan-gold smear with no crisp mouldings.
- **Sleeping quarters:** the teddy bear (x 20-115, y 470-610) is soft and smeared.

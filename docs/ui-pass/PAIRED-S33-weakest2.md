# Survey 33: the three weakest rooms (judge 2)

I studied the four samples first: painted grounds, real darks (aubergine and near-black, never grey), candlelight pooling on surfaces, and every object drawn with worn edges and its own shadow. Then I looked at all 17 rooms (S33f, 1280x800) in reverse alphabetical order at 1x, with 2x crops of the suspect regions in C:/UILOOP/s22/S33w2/. Numbers quoted are luminance (0-255) from those crops.

## Rough order, best to worst

1. study (library)
2. sleeping (dormitory)
3. nursery
4. foyer (parlor)
5. passages
6. attic
7. lampworks
8. kitchens
9. crypt
10. graveyard
11. kennels
12. greenhouse
13. heart
14. ballroom
15. **bathhouse**
16. **hedge**
17. **pumpkin courtyard**

## 1. Pumpkin courtyard (weakest in the house)

**Weakest region:** the foreground floor and the pumpkin field on it, x 0-1280, y 430-800. The core is x 560-1250, y 480-760.

- **What it reads as now:** a flat ochre car park of big rectangular slabs, with about 25 pumpkins set on it that look cloned from two or three meshes.
  - Every lantern wears the same stamp: two triangle eyes, a triangle nose and the same notched grin, and they all glow at the same strength.
  - Bright green leaf cut-outs lie flat on the stone like stickers, for example at (40-90, 560-570), (440-480, 512-520) and (620-660, 643-650).
  - The hay bales (170-455, 580-700) and (1100-1250, 445-505) read as plank boxes.
- **Values:**
  - The lit slabs are one milky ochre. At x 0-180, y 600-740 the median is L 75 and p95 is 103, and nothing drops below 11 except the grout.
  - The only true dark is the grout, drawn as pure-black lines. There is no mid-dark occlusion where a pumpkin meets the stone, so every pumpkin sits on a soft offset shadow blob and floats.
- **Edges:**
  - The grout is a uniform hard black stroke. Some joints bend into arcs (around 840-900, 500-640), so the floor reads as a warped texture, not laid stone.
  - The carved faces have the only crisp edges on the pumpkins. The pumpkin bodies have soft ribs with no stem scars, bruises or soil.
- **Light:**
  - The moon is high right, but the floor is lit like a warm interior.
  - No pumpkin throws its candle onto the stone: there is no orange pool under or in front of any face, and no warm rim on stems or leaves.
- **Fix, as a richer painted replacement:**
  - Repaint the ground as an old moonlit flagged courtyard of irregular flags in varied sizes, with chipped arrises and dished, worn centres.
  - Fill the joints with moss, earth and clover in seams that vary in width, painted dark green and umber with a darker core, in place of the black lines.
  - Put cold moon-blue on the upper facets of the flags and a warm candle-orange pool spilling out of each carved pumpkin across the stone in front of it.
  - Carve every pumpkin differently: crescent eyes, a stitched grin, a one-toothed grin, a cat face, a surprised O, a wink.
  - Vary the pumpkins' squat and lean, add wax drips at the cut-outs, and give each a dark occlusion seam where it rests.
  - Replace the leaf stickers with real curling vines, with stems and tendrils crawling between the pumpkins and rooted in cracked soil, plus seeds and straw spilled at their feet.
  - Paint the bales as bundles of stalks tied with twine (the kennels' new stalk-end treatment would carry over).

## 2. Hedge maze

**Weakest region:** the central stone path, x 300-1000, y 360-800. It is about a third of the frame.

- **What it reads as now:** a flat mauve-grey running-bond pavement, like a texture on a plane. The joints are thin and uniform, the rectangles are identical, and nothing lies on it, grows from it or crosses it.
- **Values:**
  - At x 400-880, y 450-740 the band is L p5 37, p50 72, p95 87. That is a 50-level band sitting entirely in mid-grey.
  - Its darkest pixel is lighter than the hedge's mid-tones, so it reads as a milky, foggy dark.
  - It has the least fine detail of any floor in the house (high-frequency 3.2, against 6+ in the study and passages).
- **Edges:**
  - The kerb is a soft, blurred light band, and the leaf-litter border fades into the lawn as a smear.
  - The paver joints are all one width and one value.
  - This is the soft, hazy failure the owner ranks worse than stair-stepping.
- **Light:**
  - The moon sits high and behind, so the walk should carry a cold sheen with long dark bands of hedge and urn shadow across it.
  - Instead it is one warm grey under a soft vignette. The lamp at (300-325, 270-360) puts no pool on the flags, and the urns on the right cast nothing across the path.
- **Fix, as a richer painted replacement:**
  - Paint an old garden walk of irregular sandstone and slate flags, with worn centres, chipped corners, one flag cracked and lifted by a root, and moss and clover in dark, damp joints.
  - Drift fallen leaves across the whole walk, not only along its edge.
  - Lay the urns' and the hedge's long shadows across the path as true near-black bands.
  - Put cold moon-blue glints on the wet flags and a warm lamp pool spilling over the first flags below the left lantern.
  - Draw a proper cut kerb stone with a lit top and a dark shadow face along both edges.

## 3. Bathhouse

**Weakest region:** the foreground floor at front left, with the duckboard on it, x 0-780, y 560-800.

- **What it reads as now:** a saturated flat checker of teal and navy squares with hairline grout, more like a swimming-pool shader than glazed tile in a wet room. The orange duckboard (310-760, 570-660) reads as a separate plank stair floating on it.
- **Values:**
  - The lit teal squares (x 0-320, y 640-750: p50 51, p95 100) are flat fills.
  - The navy squares (x 560-960, y 680-750: p50 13) drop to black with nothing inside them.
  - There is no specular anywhere in the foreground, so the "wet" floor reads dry.
- **Edges:** every tile edge is the same crisp hairline, with no bevel, chipped corner or crazed glaze, and no slat of the duckboard casts a shadow onto the tile.
- **Light:**
  - The moon shafts fall from the arched windows to the centre (560-800, 380-470) and stop there.
  - The foreground is lit evenly, with no window reflections, no copper glow from the tubs, and no puddles.
- **Fix, as a richer painted replacement:**
  - Paint hand-laid glazed tiles with bevelled edges that each catch a thin moon-blue rim, crazed glaze, a few chipped or missing tiles showing stained mortar, and darker, uneven grout.
  - Paint standing water with streaked mirror reflections of the arched windows and the copper tubs.
  - Add drip rings under the towel racks and wet footprints running from the mat to the tubs.
  - Paint the mat as teak duckboard with gaps that show wet tile beneath, slat shadows, and water beaded on the boards.

(The ballroom is next, at 14th. Its weak region is the floor at x 330-900, y 500-720: a flat ochre and black checker with no polish or candle reflections, scattered with the petal stamps listed below.)

## Other objects that read as decals, stamps, boxes or smears

- **Ballroom:**
  - The rose petals (about 340-860, 540-700) are red-outlined ring stamps, all the same.
  - The two fans on the floor (340-470, 603-625 and 715-820, 525-540) are grey smears.
- **Crypt:**
  - The "skeleton" in the open grave (815-920, 545-625) is a gold key-like glyph decal.
  - The lid inscription (1150-1240, 630-645) and the tombstone texts are rows of pixel dashes.
  - The skull pyramid's plinth (400-630, 500-520) is a strip of identical stamped skulls.
- **Bathhouse:**
  - The folded towel stack (600-695, 410-465) is four rounded capsules.
  - The tub water (1010-1220, 405-420; 1140-1280, 500-520) is white squiggle lines.
  - The towels on the chair back and racks (775-885, 565-610; 855-990, 405-555) are flat cards with stripes.
- **Kennels:**
  - The bone on the dog bed (100-140, 505-520) is a sticker.
  - The doghouse nameplates (190-265, 340-352; 1105-1170, 345-357) are dotted bars.
  - The hay through the back stall slats (240-1000, 185-215) reads as "IIIII" glyphs.
- **Kitchens:**
  - The "3" on the crock (940-960, 535-560) and the "XXX" on the sack are decals.
  - The potatoes and onions (320-640, 570-630) are flat beige blobs with no shadow seam.
- **Pumpkin courtyard:** the green leaf stickers and the plank-box hay bales (see above).
- **Lampworks:**
  - The coiled rope on the floor (270-345, 680-695; 950-1020, 645-655) is a flat grey disc.
  - The brass rings on the benches (395-430, 330-365; 1150-1190, 295-330) are flat yellow O stamps.
- **Graveyard:**
  - The orange leaf ovals (950-1280, 560-760) are stamped dots over a smeared brown-grey ground.
  - The tomb inscriptions are grey dash rows.
  - The mausoleum front at foreground left (0-335, 585-710) is a flat-faced box.
- **Heart:**
  - The hearth arch interior (610-690, 205-315), the room's focal point, is a milky yellow-grey smear.
  - The corner candle clusters (0-145, 575-705; 1175-1280, 610-735) are pale cylinders with no wax, drips or holders.
- **Greenhouse:**
  - The front rail (0-1280, 710-790) is a flat green bar on stick balusters.
  - The puddles (315-415, 605-650; 550-600, 532-545) are blue-grey ellipse smears.
- **Hedge:**
  - The stone bench (115-420, 453-540) is a flat plank on two cut-out legs.
  - The spiral topiary (65-225, 440-745) is a twisted, smooth green blob with no leaf edge.
- **Attic:** the hatbox and suitcase stack (285-470, 445-685) is primitive cylinders and boxes.
- **Passages:**
  - The crates along both walls (295-345, 325-380; 1015-1075, 370-440) are bare boxes.
  - The floor book stacks (30-300, 555-680; 850-1110, 550-665) have spines drawn as label rectangles.

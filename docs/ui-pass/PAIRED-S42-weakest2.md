# S42 -- weakest rooms (judge 2)

I read the rubric and the four samples, then looked at all 17 empty fight rooms in reverse alphabetical order at 1x, with crops at 1.0-2.5x (in D:/UILOOP/s22out/S42w2/). I also took a quick value read of every frame and of each candidate region: percentiles of luminance, mean saturation, and mean edge strength.

## Rough order, best to worst

1. **Study / library**: deep two-tier stacks, a lit moon window, a believable wing chair and globes. It is the house's best.
2. **Ballroom**: real depth, a lit balcony, a marble checker with veins and reflections.
3. **Greenhouse**: very rich in plants and ironwork, though dark and busy.
4. **Graveyard**: a strong sky, chapel and mansion. The near stones repeat.
5. **Pumpkin courtyard**: an excellent sky and mansion, and the lanterns carry it.
6. **Heart of the house**: the runner and candles are strong. The wall rosettes are stamped.
7. **Passages**: the runner and panelling are good. The far crates are identical boxes.
8. **Lampworks**: busy, warm and readable.
9. **Foyer / parlor**: a good runner and fireplace wall. The floor planks are still flat in tone.
10. **Nursery**: the shelves and fireplace are lovely. The ABC rug reads as a print.
11. **Crypt / catacomb**: a good vault and ossuary. The bottom third is an empty, soft brown slab with lifted darks (p5 = 11).
12. **Attic**: the trunks are good. The hatbox stack is flat, and the back wall has two dartboard panels.
13. **Sleeping / dormitory**: a strong runner, toy chest and rocking horse. The left bed field is veiled, and the quilts are triangle decals.
14. **Bathhouse**: a great moon-shaft mood. The tile field reads as plaid, the key band breaks into glyphs, and the duckboard is plastic.
15. **Kennels**: the doghouses are good. The back stall wall is murky, and the centre foreground is a black hole.
16. **Kitchens**: one-hue orange everywhere, pans that read as balls, and the softest floor in the house.
17. **Hedge maze**: grey, milky lawns over a third of the frame, a flat path, and sticker topiary and urn planting.

---

## 1. HEDGE MAZE: the right-hand lawn under the urns, x 780-1280, y 340-770 (the left lawn, x 0-420, y 400-800, has the same fault)

- **What it reads as now:** a grey-olive felt mat sprinkled with orange confetti. It is a surface, not grass. The urns stand on it like cut-outs.
- **Values:** this is the least saturated region in the house (mean saturation about 103 against a house range of 136-221). The mid sits at about 50/255 on a grey-olive brown (mean RGB 59/50/36), and the darks are lifted to about 8. That makes a pale, milky dark: a grey haze where there should be a deep blue-green night lawn.
- **Edges:** almost none inside the field (edge strength 10). No blade, tuft or mowing line breaks it. Where the lawn meets the path it fades in a soft gradient, with no crisp turf edge over the kerb. The leaves are flat ovals with no curl.
- **Light:** no direction. The moon is high on the right, yet no blade tip catches it and nothing on the lawn is rim-lit. The urn plinths cast only a faint smudge, so they do not sit on the ground. The lantern at 860,270 puts no warm pool on the grass.
- **Fix, as a richer painted lawn:**
  - Paint the lawn as clumped blades over a deep viridian-black base (about #0f2418 in shadow), so the dark is a true night green.
  - Give the tufts cool moon tips (about #7d9a8a) on the upper-right faces, facing the moon.
  - Add broad mown stripes that recede toward the hedge, alternating lit and shaded nap, to give the field perspective and scale.
  - Let each plinth throw a hard moon shadow down-left with a ragged, blade-broken edge.
  - Add a warm lantern pool around 860,330, where blade tips turn gold.
  - Make the leaf litter drift against the plinth feet and the path kerb as curled two-tone leaves (a lit edge over a dark underside), thinning out into the open lawn.
  - Let a fringe of blades overhang the kerb stones so the turf edge reads crisp.

## 2. KITCHENS: the near floor, x 0-1280, y 640-760

- **What it reads as now:** smooth, soft orange slabs, like suede or a blurred photo of tiles. Nothing on it draws the eye. It is the bottom sixth of the frame, where the party stands.
- **Values:** a single hue (mean RGB 82/29/11, saturation 215). The whole room is pushed to orange-red, so the floor, walls, pans and sacks all share one value band. The range glow has no hue to stand out against.
- **Edges:** this is the softest region in the house (edge strength 6.6). The joints are vague dark smudges with no bevel or chips. The stone has no grit or tooth, and the slabs dissolve at their corners.
- **Light:** one flat orange wash. The range at 655,265 should rake light toward the viewer and catch each flag's near edge, but it does not. The two moon windows (250,50 and 1070,50) put no cool light on the floor, so the room has no warm-against-cool separation.
- **Fix, as a richer painted floor:**
  - Paint worn sandstone flags in their own stone hue, a cool grey-ochre, and reserve orange for the edges the fire lights.
  - Chip a bevel on every flag and light the range-facing lip, so the courses read in perspective.
  - Give the stone gritty speckle tooth, with dished, polished wear paths running from the range to the block table and to the cellar sacks.
  - Make the mortar joints crisp and dark, with crumbs and flour dust settled in them.
  - Lay two cool blue-grey moon lozenges on the right half from the windows.
  - Add small readable events: onion skins, a dropped wooden spoon, a spill of dried peas, a flour footprint.

## 3. KENNELS: the centre foreground under the feed trough, x 500-1010, y 560-700

- **What it reads as now:** a feed trough on trestles hovering over a black hole. Below the trough lip, the floor, the trestle feet and the straw all disappear into one shapeless dark. The dog bowl at the right (1015-1090, 632-655) is a flat blue disc.
- **Values:** the median is 4/255 (mean RGB 25/12/5), a near-black pool exactly where the eye lands. Unlike the honest dark of the shed's corners, this dark has no shape, so it reads as missing floor.
- **Edges:** edge strength 6.9. The trestle legs fade out instead of standing on the stone. The pool has no shaped boundary, the floor joints stop at it, and the straw stops at it in a hard horizontal cutoff.
- **Light:** the lantern at the upper left (535,240) should throw the trestle legs' shadows as long slanted bars across the lit straw. The rest of the room shows the warm bounce off the straw, but none of it reaches under the trough.
- **Fix, as a richer painted foreground:**
  - Continue the flagstones and straw under the trough at a warm, shaded value (about 25-35), with reflected straw light on the stone.
  - Draw the trough's cast shadow as a shaped shadow, hard at the leg roots and softening outward.
  - Lay long slanted leg shadows across the straw from the lantern.
  - Scatter spilled pellets and a few straw stalks under the trough, each catching a pin of rim light.
  - Give the enamel bowls a lit rolled rim, chipped enamel, and a water meniscus that reflects the lantern.

---

## Other objects that read as decals, stamps, boxes or smears

- **Kitchens, hanging copper pans** (870-1250, 140-200): orange balls on strings. They have no pan rims, no bowl interiors and no handles.
- **Kitchens, top-shelf canisters** (410-880, 15-45): one identical cup stamped in a row.
- **Kitchens, range front** (520-800, 145-205): four lit arched vents that read as a doll's-house facade. The body is a flat brown box.
- **Kennels, back stall hay-racks** (100-1000, 175-200): "IIIIII" barcode stamps. The oval stall lamps (130-1200, 155-165) are flat coins. The whole back wall (0-1280, 130-300) is hazy.
- **Kennels, bales** (225-580, 450-685): the cut ends are soft smeared blobs, not stalk ends.
- **Hedge, urn planting** (900-990, 315-340 and 1120-1230, 495-520): three or four lozenge spikes, with stamped ivy drops.
- **Hedge, left spiral topiary** (65-225, 440-740): a green corkscrew sticker on a black disc shadow.
- **Hedge, bench** (120-415, 450-540): a flat grey slab.
- **Nursery, ABC rug** (50-1190, 470-640): letters printed flat in a band. The beach balls (260-310, 510-555 and 695-740, 640-680) are quartered discs. The animal frieze (140-1180, 70-105) is a row of repeated cut-outs.
- **Sleeping, bed quilts** (190-460, 270-350 and 870-1100, 290-340): a harlequin triangle decal. The beds behind them are veiled.
- **Attic, hatbox stack** (290-470, 500-685): flat-printed drums. The two square panels on the back wall (515-555, 175-225 and 748-788, 175-225) read as dartboards.
- **Bathhouse, duckboard** (310-760, 570-665): smooth orange plastic planks, with no tile showing between the slats. The towel stack on the bench (600-690, 410-460) is a block. The near key band (130-760, 640-720) breaks into glyphs.
- **Ballroom, chair backs**: diamond-stamped ovals. The beige one (1060-1210, 465-600) reads as a cracker. The floor fans (360-480, 600-625 and 735-780, 520-535) are flat grey wedges.
- **Graveyard, near headstones** (780-1130, 540-760): one arched stone stamped several times, each with the same green mould strip at its foot. The tomb roundels (70-260, 640-680) are rings drawn on a box.
- **Crypt, cross floor slab** (1020-1280, 510-650): a flat graphic. The skull-niche row on the back wall (460-840, 100-115) is a stamp.
- **Heart, top-wall panels** (340-1110, 5-105): one rosette repeated eight times.
- **Greenhouse, fountain jets** (575-730, 440-610): white rods or glass tubes, not falling water.
- **Passages, far crates** (290-520, 265-380): identical boxes.
- **Study, open books on the floor** (650-775, 655-700 and 360-440, 570-600): flat cards.
- **Pumpkin courtyard, blue-grey pumpkins**: one shape repeated. The clover leaves are stickers.

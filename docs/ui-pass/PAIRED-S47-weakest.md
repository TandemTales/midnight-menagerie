# S47 judge 1: the three weakest fight rooms

I read the rubric and the four samples. I looked at all 17 empty rooms at 1x, then at 2x and 3x crops in D:/UILOOP/s22out/S47w1/. A quick check found no milky darks: p1 is 0 in every room and p5 is 6 or below. The problems are in how objects are drawn, not in the room-wide value range.

## Rough order, best to worst

1. **Ballroom**: deep blacks, a lit gallery, strong chairs and a reflective marble floor. The most painted of the 17.
2. **Foyer**: the door frame frames it well, with portraits, fireplace, runner and warm board floor.
3. **Heart**: a lit portrait gallery, runner, candles and a font. Rich and well staged.
4. **Crypt**: good warm/cold value structure, the skull pyramid and graves read well.
5. **Study**: the walls of books read as books, and the rug and chair are good. The desk is a little boxy.
6. **Nursery**: rich and specific, with the frieze, fireplace, rocking horses and alphabet rug.
7. **Attic**: good rafters and the moon window. The luggage stack and rolled carpet are flatter than the rest.
8. **Graveyard**: a strong sky and mansion. The lawn is a flat dark carpet and the tomb fronts are bare slabs.
9. **Sleeping quarters**: dark and moody and it reads. The far wall is a little empty.
10. **Hedge maze**: good path and urns. The hedge wall is one repeated blob texture, the topiary looks smeared, and the lawn is in mown stripes.
11. **Greenhouse**: a good glass house and fountain. The floor is a grey checker, and the left column is flat stripes.
12. **Passages**: a good runner and book stacks. The hall is sparse, the crates are small cubes, and the far end is a blue void.
13. **Lampworks**: dense, but the pendant globes are flat orange discs and the crates carry stencils.
14. **Pumpkin courtyard**: good sky and mansion. Every pumpkin carries the same stamped face, and the leaves are clover stamps.
15. **Kennels**: muddy (p95 = 88, the second-dimmest room). The straw scatter reads as sparks and the flagstones as torn cardboard.
16. **Bathhouse**: the foreground floor is a saturated green tile grid, and the tub water and towels are decals and cards.
17. **Kitchens**: the baskets are translucent, the range is a flat front, and the crocks and sacks carry printed glyphs.

---

## 1. Kitchens, the weakest region: the two vegetable baskets left of centre, (295,345) to (480,580)

**What it reads as now:** two ghosts of baskets. The trugs, the melons and the leeks are **see-through**. At 3x, the rug's lit border and the flagstone joints run straight through the lower melon and the weave. The upper basket's handle is a faint arc, and the chopping block's legs show through the basket beside them. The melons are flat green discs with ruled radial lines.

**Values:** the weave is one mid-brown cell repeated over the whole face, the same value at the rim, the belly and the foot. Nothing turns, so the basket has no volume. Because the contents are translucent they have no darks of their own, and the floor's value wins through them. There is no contact shadow, so both baskets float on the rug and the flags.

**Edges:** the outlines are soft and the handle has no edge at all. The splints' top and bottom edges are ruled straight.

**Light:** the stove's fire is to the right, but the baskets carry no warm rim on that side and no shade on the far side.

**Fix, a richer painted replacement:** paint two solid, opaque willow trugs.
- Weave the splints over and under. Each splint is lit on its top where it rises over a crossing and drops into a dark notch under the next.
- The belly turns from a warm lit side (toward the range) into a deep umber shade side.
- The rim is a lashed hoop with a lit top edge and wrapping cord. The handle is a solid bent-wood hoop that throws its own shadow across the contents.
- Each melon is a full sphere with a lit crown and netted veins that follow its curve. Give it a dark core shadow where it sinks into the basket.
- The leeks get pale lit shanks and fanned blue-green tops.
- A dark contact shadow sits under each basket on the rug and the flags, and a lip of shadow falls where the upper basket sits in front of the block.

**The same room's second offender:** the range, (465,100) to (855,320). It reads as a flat cut-out shopfront with drawn-on cupboard doors and four arched "windows". Repaint it as a cast-iron range: a black-leaded body with a lit edge on every moulding, a firebox that throws warm light onto the hearth flags, brass rails and hinges catching the fire, and a hood with soot falling off upward.

---

## 2. Bathhouse, the weakest region: the foreground floor and its key-pattern border, (0,600) to (760,740)

**What it reads as now:** a bathroom-tile texture, or a game sprite sheet. The tiles are uniform saturated jade and teal squares with thin dark grout. The Greek-key border is a blocky stair of cream and navy pixel squares across the near floor.

**Values:** this is the most saturated, highest-chroma field in the room, and it sits nearest the camera. It pulls the eye off the tubs. Every tile is one flat value inside, with no glaze sheen and no darkening into the grout. The falloff from the lamp is one smooth blue-white cone laid over the grid. The tiles themselves don't pick up the light.

**Edges:** the grout lines are ruled and perfectly regular, so the field reads as a computer grid. The key pattern's steps are hard pixel steps, one tile per step.

**Light:** the room has big moonlit arched windows and copper tubs, yet the floor reflects neither. A wet tiled floor is the one surface that should mirror them.

**Fix, a richer painted replacement:** paint the floor as wet glazed tile.
- Each tile is its own slight value and hue.
- Crazed glaze, with a cool specular bevel on the edge toward the key light.
- Recessed grout, darker in the joints.
- Broken, wavering reflections of the arched windows lie across the wet patches as pale blue streaks, and short warm copper reflections drop under the near tubs.
- Lay the key border as real mosaic: several small tesserae per stroke of the key, each a little irregular, a few chipped or missing to show the darker bed beneath, and a lit edge on the tesserae nearest the light.
- Keep it green, but let it go deep sea-green into the shadows at the corners so the tubs and towels are what's lit.

**The same room's second offender:** the tubs and towels, (850,300) to (1280,600). The water in each tub is a dark ellipse with a white squiggle, and the towels are grey cards with ruled stripes. Paint the water as a surface that reflects the window and the rim. Paint the towels as cloth: folds lit on their crests, shadowed in the hangs, a thick hem, and the stripe following each fold.

---

## 3. Kennels, the weakest region: the foreground straw over the flagstones, (0,620) to (820,740)

**What it reads as now:** a spray of orange sparks or glowing scratches on black. The loose straw is hundreds of bright 1-px orange hairlines scattered over near-black flags. Under them, the flags read as **torn cardboard**, with ragged pale edges and flat dark interiors (also visible at (600,380) to (1000,500)).

**Values:** the strands are the brightest marks in the lower half, but the bed has no body. There is no mid-value straw mass, so the hairlines float over black. The flags are one flat dark value each, and the room's overall top value is low (p95 = 88), so the nearest floor is a dark ground with glints on it.

**Edges:** every strand is a hard, uniform line of the same width and length. The flag edges are jagged decal outlines rather than worn arrises.

**Light:** the single key light is the lantern and pendant at the back. Nothing in the foreground shows which side the light comes from.

**Fix, a richer painted replacement:** paint a loose straw bed with body.
- Lay down a mid golden-ochre mat of overlapping strand clumps, deeper umber in the hollows between clumps.
- Only the top strands catch the lamp, as lit slivers on the key side.
- A few broken stalks lie across the bare flags, each with a tiny cast shadow.
- The mat thins at its edges into scattered strands where the stone shows through.
- Paint the flags as stone: bevelled, worn arrises lit toward the lamp, a dark recessed joint with a little caught straw, a value shift across each slab, and a damp darker patch under the trough.

**The same room's second offender:** the stall nameboards along the back, (380,180) to (1100,200). They are yellow scribbles, unreadable glyph decals. Paint them as small chalked or burned plaques with one legible short name each, like the doghouses' TOBY and BESS, which already work.

---

## Other objects that read as decals, stamps, boxes or smears

- **Kitchens:** the "3" on the crock at (930,550), the "XXX" on the sack at (960,445), and the wheat roundel on the flour sack at (1110,420) are printed glyphs that don't wrap the curve. The rolled basket at (620,535) to (785,620) is a fish-scale texture on a cylinder.
- **Lampworks:**
  - The **"LAMPS"** stencils at (150,615) and (830,600), and the hazard-diamond decals at (165,520) and (860,485), are flat stamps on the boards.
  - The pendant globes at (160,30), (410,55), (880,80) and (1125,185) are flat mottled orange discs with no glass, rim or highlight.
  - The grey floor discs at (310,688) and (990,650) read as stamps.
  - The right bench's back-board, (845,270) to (1240,350), is one flat plank.
- **Pumpkin courtyard:** **the same jack-o'-lantern face is stamped on every pumpkin**, as flat glowing triangles with no cut depth or rind thickness. Examples are at (105,475) to (180,530) and (1060,610) to (1150,670). The leaves at (20,545) and (960,420) are flat clover stamps.
- **Bathhouse:** the water surfaces at (1010,400) to (1230,420) and (1070,335) to (1190,345) are dark ellipses with a white squiggle. The towels at (25,410) to (130,500) and (850,405) to (950,500) are grey cards with ruled stripes.
- **Kennels:** the stall nameboard scribbles at (380,180) to (1100,200). The flagstones at (600,380) to (1000,500) look like torn cardboard. The green feed bin front at (795,420) to (945,505) is a flat panel.
- **Graveyard:** the near tomb's front, (0,585) to (335,715), is a bare slab with two ring decals at (85,655) and (240,655). The grass along its foot, (130,700) to (330,715), is a sawtooth strip. The headstone inscriptions are grey bars.
- **Attic:** the rolled carpet's diamonds at (790,680), (960,680) and (1130,680) are printed on a tube. The moon-window pool at (500,340) to (745,420) reads as a projected stamp of the window rather than light on boards.
- **Passages:** the crates at (290,320) to (380,380) and (1005,355) to (1105,440) are small featureless cubes. The far end of the hall, (520,270) to (800,300), is a blue void floor.
- **Hedge maze:** the left topiary at (65,450) to (225,740) is a smeared stack of blobs. The hedge wall at (280,130) to (790,345) is one repeated blob tile, and the lawn is in mown stripes.
- **Study:** the open books at (650,655) to (775,700) and (735,405) to (800,430) are flat cards lying on the floor.
- **Greenhouse:** the left column at (20,85) to (130,490) is vertical stripes with no fluting light.

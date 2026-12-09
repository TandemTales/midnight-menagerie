SURVEY-room-hedge-hedge: B by 1 -- the far hedge wall behind the path: B's leaf clumps are rounder and separate from each other over dark gaps, so the wall reads as packed foliage, while A's clumps are stretched sideways into flat streaks that look sheared or smeared, worst in the lamp-lit left half.
SURVEY-room-hedge-walk: B by 1 -- the far hedge wall at the end of the walk: B's clumps are small, round and distinct across the whole face, while A's are drawn out sideways into streaky lozenges that blur the texture (A's lit top edge is a touch brighter, but that does not make up for it).
SURVEY-room-hedge-gate: A by 1 -- the far hedge blocks seen through the gate arch: A's clumps are crisp, round and evenly packed, while B's are larger, flatter and softer, so the wall reads smudged, and B adds a tan rim of blobs down the left edge of the centre block.

### PATTERN
In all three pairs the only difference is the far hedge wall's leaf texture, and the crisper texture wins each time. The better version draws each clump as a compact rounded shape with a dark gap around it. The worse one stretches the clumps sideways into soft streaks, which reads as smear (the ruling ranks smear below stair-stepping). Measured horizontal edge contrast in the wall is higher for the winner every time (5.77 vs 5.39, 5.15 vs 4.56, 4.17 vs 3.76).

What the better versions most need next to get closer to the samples:
1. The near-uniform clumps on the far wall need real variation in size and shape, plus a few leaf-edge highlights, so the wall stops reading as packed pebbles (worst in the gate's right block).
2. The wall's lit top edge needs a clear moonlit rim along the clipped crown.
3. Where the far wall meets the lawn it needs a dark contact line or shadow, so it sits on the ground instead of floating as a flat card.

## Per-region notes

The pairs were diffed with PIL (max channel difference over 12, clusters dilated by 8 px). Each pair has exactly one region that differs. Floors, props, path, side hedges, sky, gate and statues are pixel-identical apart from noise.

### SURVEY-room-hedge-hedge
- **Far hedge wall, about x 259-933, y 119-355 (56.6k px differ).** B is better: its clumps are rounded, distinct and well separated, while A's are flattened and streaked horizontally, most visibly in the lamp-lit left half around x 300-560.
- What is wrong with B: near the wall's right end (about x 740-790, y 190-270) there is a faint pale, milky haze patch (V 32 vs A's 29; saturation unchanged). It is small but it is a grey-dark defect. The clumps are also still fairly uniform in size, and the wall's foot has no contact shadow.

### SURVEY-room-hedge-walk
- **Far hedge wall, about x 470-1015, y 20-224 (36.0k px differ).** B is better: its clumps are small, round and evenly crisp, while A's are elongated sideways into streaky shapes.
- What is wrong with B: the lit crown along the top is slightly dimmer than A's and blends into the face (top-band RGB about 45/61/42 vs 47/62/43). The face is a little brighter overall (about 15/23/11 vs 14/21/10) but still near-black in its left third, so the middle of the wall carries little detail.

### SURVEY-room-hedge-gate
- **Far hedge blocks behind the gate arch, about x 358-1021, y 9-283 (38.4k px differ).** A is better: in both the centre and right blocks its clumps are compact, rounded and crisp, while B's are larger, flatter and softer, with less edge contrast (3.76 vs 4.17).
- B also shows tan/ochre blobs down the left edge of the centre block (about x 475-505), which read as a stray rim.
- What is wrong with A: the right block's clumps are so even and round that they edge toward a cobbled-stone look. That block is also very dark around the floating white light, so its lower half reads as a dim mass.

Crops were written to D:/UILOOP/s22out/P165f/_work/judge1 and deleted when the judging was done.

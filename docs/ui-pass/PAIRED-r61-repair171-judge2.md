SURVEY-room-graveyard-plots: B by 1 -- the near lawn between the headstones is a bed of individually drawn, lit grass tufts in B where A's is a soft, smeared olive wash that only the scattered leaves give any edge.
SURVEY-room-graveyard-yard: B by 1 -- B's lawn of crisp grass tufts with leaves caught in them gives the near and middle floor drawn detail around the headstones' feet, though it gives up A's long, clean cast shadows and readable dirt tracks.
SURVEY-room-graveyard-gate: B by 1 -- the lawns either side of the flagstone path are tufted grass in B, which also hides A's stray pale slab streak at lower left and the tan root fragment cut by the right frame edge.

### PATTERN
The only thing that differs in all three rooms is the lawn (y > ~400; the sky, mansion, fence, headstones, tombs and path are pixel-identical). B replaces A's soft, hazy grass texture with a field of drawn, lit tufts: local contrast on the floor rises (8 px block std median 6.0 -> 9.4, 7.1 -> 11.1, 5.0 -> 6.6), and by the standing rule a crisp floor beats a smeared one. But B buys that crispness by letting the ground between the tufts go near-black (44-67% of the changed pixels under luminance 10, against 0-1% in A), so the lawn reads as lit blades over a void rather than turf. What the better version needs next: (1) a dark-green turf body under the tufts (around A's value, ~30-40), so the gaps are shadowed grass and not black; (2) the headstones' cast shadows and contact darks kept legible on top of the grass, as A has them in the yard; (3) more variety in the tufts' size, lean and spacing, and fewer agave-like spiky rosettes repeated at one scale, so the lawn stops reading as a tiled stamp, with the yard's dirt tracks kept as clear bare-earth paths through the grass.

## Per-region notes

**SURVEY-room-graveyard-plots** (changes cover 9.5% of the frame, all on the lawn, y 355-800)
- Near lawn, centre and right (x 370-1280, y 600-800): B is better, with distinct lit tufts and a sense of ground plane against A's soft olive smear. What's wrong with B: the gaps between the tufts are pure black, and the lower-right corner reads as a black mass with blades on it; the tufts are one repeated rosette shape; the leaves are dimmer and fewer than in A.
- Near lawn, lower left (x 0-200, y 650-800, around the cut-off front headstones): B is slightly better for detail, but this is its darkest patch, close to falling to black.
- Middle lawn between the headstone rows (x 280-760, y 440-600): B is better because the tufts give depth between the stones. What's wrong with B: the shadow behind the centre headstone merges into the black gaps, so the stone's contact shadow is less distinct than in A.
- Patches between the far tombs (x 150-450, y 440-520): small; B is marginally better, though it is very dark there too.

**SURVEY-room-graveyard-yard** (10.7% of the frame, y 390-800)
- Main lawn, right half (x 340-1280, y 450-800): B is better for crispness, with tufts and leaves around the headstones' feet. What's wrong with B: the long cast shadows from the headstones, which in A run cleanly to the lower left, are mostly lost in the dark gaps; the warm leaf drifts read less than in A.
- Dirt tracks across the right lawn (x 880-1280, y 520-620): A is better. Its tan worn paths read clearly, while in B they become dark muddy bands that are hard to see.
- Lawn edge beside the left flagstone path and tomb (x 300-560, y 560-800): B is better, with tufts against the path edge instead of A's hazy teal smear. What's wrong with B: there is a black band under the near tomb's right end.
- Far lawn beyond the cross row (y 400-450): there is very little change; B's tufts there blur into a fine noise.

**SURVEY-room-graveyard-gate** (5.1% of the frame, y 373-800; the path itself is unchanged)
- Left lawn (x 0-480, y 430-800): B is better. Tufts replace A's flat dark teal wash, and they cover A's odd pale flat streak (x 120-280, y 665), which reads as a stray slab or blade lying on the grass. What's wrong with B: the left lawn is dim teal-on-black, and the near-left corner (x 0-200, y 650-800) is close to black; the faint grave mound outline is now barely visible.
- Right lawn (x 760-1280, y 400-800): B is slightly better, with tufts and leaves. A has a tan root or path shape snaking off the right frame edge (x 1210-1280, y 610-700) that reads as a cut fragment, and B hides most of it. What's wrong with B: it loses A's mid-lawn earth track and the headstone shadow; it goes dark under the right headstone.
- Lawn strips touching the path's scalloped edge (y 450-800): this is a wash. Both keep the same striped teal border, which looks like a texture seam in both versions.

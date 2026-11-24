# P106c -- judge 2

Pairs viewed in order fountain, walk, gate, hedge, B before A in each. Judged at 1x first, then from 3-6x crops in `_work2/` and pixel measurements over only the pixels that differ between A and B. The differences are confined to the side hedge walls, rows 0-410. Nothing else changed.

The deep-green version is fountain A, walk B, gate B and hedge A. The black-pocket version is the other one in each pair.

fountain: A by 1 -- the right-hand hedge wall behind the urn stays leafy green to its foot in A, while in B its lower half sinks into a black mass (it is a small, far wall here, so the gap at 1x is modest).
walk: B by 2 -- the big near-left hedge wall reads as lit clumps right down to the lawn in B, while in A its lower third is a solid black band above the path edge.
gate: B by 2 -- both side walls stay green to their foot in B, and the black iron arch's scrollwork reads against them; in A the scrolls vanish into the black lower wall.
hedge: A by 2 -- the left wall behind the urn and the right wall keep their clumps to the foot in A, while in B their lower halves fall to black and the right wall's sheared rim carries a thin red line against the sky.

### PATTERN
The better versions fill the pockets between clumps with deep green instead of black. As a result the near walls stay hedge from the sheared top down to the lawn, and the dark props in front of them (iron gate, cone topiary, urns) separate from the wall instead of merging into a void. Measured over the changed pixels, the black share falls from 62-81% to 13-22% and the foot of the wall rises from L 2-4 to L 10-12. Local contrast holds level, so the gain comes without milkiness. The better versions most need next: (1) a little more relief in the top band of clumps, where local contrast is about 10% lower than in the black version (slightly softer); (2) the wall's end faces cut a perfectly straight vertical edge, now visible because it is no longer black (fountain right wall at about x 1018, gate right wall at about x 1000), so the end should break up into leaves; (3) the wall foot should meet the lawn with a contact shadow or root line rather than just fading.

## Per-object notes

**Deep-green version (fountain A, walk B, gate B, hedge A)**
- Lower walls: read as hedge all the way to the foot in all four rooms. Clump shapes are still visible at the base, which gets darker toward the ground (L about 10-12 at the foot against about 25-36 at the top) without ever going black.
- Clumps: still read as separate lit clumps. Pockets measure about RGB (4,12,4), so a clearly green-black gap still outlines each clump. Top-band clumps are slightly softer than in the black version (local std 8.3 vs 9.5 fountain, 9.1 vs 10.3 walk, 13.4 vs 14.5 gate, 15.7 vs 16.9 hedge), and you can see it at 5x on the walk's left-wall top. You cannot see it at 1x.
- Flat, hazy or milky: not milky anywhere; the darkest values are still near-black green. The one flat-looking area is fountain A's left wall face behind the two cone trees, which goes to a fairly even mid-dark green slab where the clumps are small. That makes the cones blend into it a little.
- Fringe: the sheared top edges and clump rims are leaf green, with a thin green edge against the sky. Counts of off-hue rim pixels are lower in this version in every room (walk 4 red, 0 blue, 0 cyan vs 25/15/13; hedge 7/1/3 vs 16/14/7; fountain 1/1/0 vs 4/6/0). The gate's red count is about 100 in both versions, and that is the autumn-orange clumps, not a fringe.
- New flaw: the walls' straight vertical end faces now show as hard cut edges (fountain right wall at about x 1018, y 170-300; gate right wall's left edge at about x 1000). They read as a slab edge rather than a hedge end.

**Black-pocket version (fountain B, walk A, gate A, hedge B)**
- Lower walls: read as a black mass from about mid-height down in every room. Worst are walk A's near-left wall (L 2.9 at the foot, the bottom third solid black) and hedge B (L 3.7). 62-81% of the changed pixels are pure black.
- Clumps: in the upper half they read as separate lit clumps with slightly crisper relief than the other version. In the lower half they dissolve into the black and stop reading.
- Flat, hazy or milky: not milky. The lower walls are flat in the sense that they are featureless black voids. The gate's iron arch and the cone topiaries lose their silhouettes against them.
- Fringe: the rims and sheared tops are a greyer, cooler green, (41,53,46) against (35,58,39) for the other version. There are thin red and magenta fringe pixels on the rims against the sky: on hedge B's right wall a red line along the diagonal rim is visible at 5x, and on walk A there is a pinkish edge at the left wall's sheared top.
- New flaw: none beyond the known black lower walls and the rim fringe.

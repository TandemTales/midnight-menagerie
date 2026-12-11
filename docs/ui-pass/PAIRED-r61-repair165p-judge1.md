SURVEY-room-hedge-hedge: B by 1 -- the far hedge wall's black pockets between leaf clumps are lifted to a deep green in B, so the wall reads as one solid mass of foliage and its right end rounds off in clumps instead of a hard black cut.
SURVEY-room-hedge-walk: B by 1 -- the back hedge wall behind the path keeps its lit clumps but loses A's dead-black gaps and hard dark end edge, so it reads as a hedge, not a painted slab.
SURVEY-room-hedge-gate: A by 1 -- B's far-left hedge behind the gate arch has a hard vertical seam (around x=635) where a lighter panel meets a darker one, a visible fault in the focal centre that outweighs B's lifted darks.

### PATTERN
The three pairs differ only in the far hedge walls; every floor, prop, urn, bench, gate and sky is pixel-identical. The better versions lift the dead black between clumps into coloured dark green without lowering the lit clumps (the 95th percentile is unchanged and fine detail drops only about 3%), and round the hedge ends with bulging clumps. That wins unless it adds a seam. What the better versions most need next: (1) the end-cap clumps on the hedge ends drawn with the same leaf detail and rim light as the face (now they are flatter, smoother, slightly translucent blobs); (2) the panel blend fixed so no hedge face shows a vertical brightness seam (gate); (3) more colour separation in the lifted darks: a cooler blue-green in the shadow pockets against the warm lamp-lit clumps, so the hedge keeps its depth now the blacks are gone.

## Per-region notes

Method: a PIL diff of A against B for each name. Pixels differing by more than 12 levels fall only inside the far hedge wall's bounding box (hedge-hedge x268-923 y128-337; hedge-walk x485-1007 y31-209; hedge-gate x373-1010 y28-257). Nothing else differs.

**SURVEY-room-hedge-hedge**
- Far hedge wall face (x270-790, y150-335): B is better. In A, 25% of the wall is below luminance 15, against 13% in B. B turns A's black holes between clumps into deep green, with the same p95 and nearly the same high-pass detail (11.4 against 11.8). In B, the lower-right quarter of the wall is a little lower in contrast than A, but it is not milky and its hue is held.
- Right end of the far wall (x700-830): B is better. A ends in a hard black vertical drop. B rounds the end with bulging clumps. Fault in the winner: those end clumps are pale, smooth and faintly translucent, with none of the face's leaf texture or rim light.
- Side hedge behind the statue (x800-920): B is slightly better, with a bit more leaf readable in the shadow. Otherwise equal.

**SURVEY-room-hedge-walk**
- Back hedge wall face (x490-880, y40-210): B is better. Its below-15 fraction is 19% against A's 33%, and the lit clumps keep their highlights. Fault in the winner: the big upper-left lit mass is a touch softer, because the dark gaps that framed each clump are now mid-dark.
- Right end of the back wall (x820-900): B is better. A's end is a hard black edge (a column jump of 34 levels). B's end is rounded with clumps (a jump of 17). Fault in the winner: the added clumps are smooth and flat-shaded.
- Left end of the back wall, beside the topiary (x470-560): roughly equal, with A slightly cleaner. In B, faint translucent leaf shapes lie over the dark hedge there and read as a light haze.

**SURVEY-room-hedge-gate**
- Centre-left far hedge, seen through the gate (x500-700, y110-275): A is better. B has a hard vertical seam at about x=635, with a lighter panel on its left and a darker one on its right. It is the strongest column jump in B's hedge (30 levels) and A has nothing like it. In B the lit clumps of the left hedge also look a step duller than A's.
- Right far hedge (x790-1000): B is slightly better, with lifted darks and the lit clumps kept.
- Black pockets across the whole far hedge: B is better. Its below-15 fraction is 30% against 37%. Fault in the winner: the seam above.
- Fault in A, the winner of this room: the far hedges still carry sizeable dead-black pockets between clumps, and the left hedge's end against the path gap is a hard dark slab edge.

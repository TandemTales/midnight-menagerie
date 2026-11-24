# P106c -- judge 1

SURVEY-room-hedge-hedge: A by 1 -- the near side walls: A's left and right hedge walls show lit clumps over deep-green pockets right down to the lawn, where B's lower third sinks into a black band (pockets ~RGB 2,2,0 in B vs 7,11,3 in A).
SURVEY-room-hedge-gate: B by 2 -- the near side walls behind the gate posts: B's right wall stays green clumps down to the grass and its left wall keeps its orange/green clumps legible to the foot, where A's lower halves are a black mass (A foot lum 6 / 19 vs B 15 / 26).
SURVEY-room-hedge-walk: B by 2 -- the long left hedge wall: in A its whole lower third is a solid black wedge above the lawn edge (pockets 0,0,0), in B the clumps carry on, darkening, all the way to the foot line.
SURVEY-room-hedge-fountain: A by 1 -- the right-hand near wall behind the urn and the left wall behind the conifers: A keeps them as deep-green hedge to the foot, B turns their lower halves black (pockets 0,0,0 in B vs 5,12,4 in A); A pays for it with one flat, soft green panel behind the conifers.

## Per-object notes

Method: each pair viewed at 1x first (A then B). At 1x the difference is small and confined to the side walls; the walk and gate pairs show it most (a black band vs hedge at the wall foot). Then 2-8x crops, a difference map, and pocket/foot statistics measured on the side-wall regions only. In every pair only the near side walls and their rims changed. The far wall, path, lawn, props, sky and moon are identical.

The "green" version in each pair (hedge A, gate B, walk B, fountain A):
- Lower walls: read as hedge down to the foot. The pockets are a saturated deep green (roughly RGB 5-7, 9-12, 3-4, saturation ~0.7), not black. The wall still darkens toward the foot, but as a gradient through green, ending in a narrow dark line where it meets the lawn.
- Clumps: still read as separate lit clumps. The lit tops are unchanged from the black version (same top-10% colour), so the clump/pocket contrast survives. The wall looks no hazier.
- Flat/hazy/milky: not milky anywhere. The pockets are coloured and dark, not grey. One weak spot is in fountain A, on the left near wall behind the two conifers (around x 140-260, y 190-310): a patch reads as a flat, smooth deep-green panel with almost no clump texture, and a hard vertical edge where it meets the far wall. In B that patch is black, so the seam can't be seen. The foot of the right wall in hedge A and fountain A also goes slightly soft and textureless in the last ~20 px. It is dark green there, not grey.
- Fringe: the sheared top edges read as a leaf-green rim line (hedge and fountain A at 7x: a clean green outline on the crown). I found no red, blue or cyan fringe run on the wall rims. The only coloured edge pixels in the crops are a few magenta/red dots on the right topiary ball in the fountain room and a faint dark-red outline on the gate's upper-left wall edge. Both appear identically in both versions.

The "black" version in each pair (hedge B, gate A, walk A, fountain B):
- Lower walls: read as a black mass over the bottom third to half (walk A and gate A worst; walk A's left wall is a solid black wedge at 1x). The hedge stops at mid-height and a void sits above the lawn.
- Clumps: separate lit clumps remain only in the upper half. Lower down they dissolve into the black pockets.
- Flat/hazy/milky: no milkiness. The defect is the opposite, dead black. On hedge B and fountain B the sheared crown also looks a little greyer and paler than in A, which reads as a slightly washed crown.
- Fringe: as above, no rim fringe that differs from the other version. The same topiary magenta dots appear in both.

New flaws: the green version adds a flat, textureless green panel with a visible plane seam in the fountain room (left wall behind the conifers). That is the only place where lifting the pocket colour exposed an undetailed wall section. The black version adds nothing new; it keeps the old black-mass foot.

### PATTERN
In every pair the better version is the one whose near hedge walls stay deep green in the pockets and down to the foot. The clumps keep their lit tops, so the wall reads as dense hedge all the way down instead of a hedge top floating on a black band, and nothing goes milky. The difference is subtle at 1x on hedge and fountain and plain on walk and gate, where the black band is large. Next, the better version most needs: (1) clump texture carried into the bottom 20-30 px of the walls and into the flat panel behind the fountain room's conifers, so the foot is foliage rather than a smooth green wash; (2) a real contact at the wall foot (a shadowed root line and a few stray leaves or roots on the lawn), so the walls stand on the ground; (3) a sheared top edge with more leaf-tip break-up and less of the pale grey sheen the crowns still carry, so the crowns look clipped rather than smoothed.

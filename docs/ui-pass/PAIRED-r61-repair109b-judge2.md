# P109b -- judge 2

Viewed B first, then A, both at 1x (1280x800) as a player sees them, then 2-4x nearest-neighbour crops in `_work2/` (each crop is B on the left, A on the right). The ceiling, walls, doghouses, bales and trough are pixel-identical. Only the sack and the floor straw differ.

SURVEY-room-kennels-kennels: A by 2 -- the grain sack in front of the long bin: at 1x A's sack is a lit burlap sack with a bright left shoulder, a crease running down from the tied neck, a darker right flank and a dark foot that sits on the floor, while B's sack is a flat, dim grey-brown blob that sinks into the bin and floor behind it.

### PATTERN
The better version gives each prop a clear lit side and a clear shadow side, plus a contact edge where it meets the floor, so it reads as a solid object at 1x without anyone zooming in. The worse version shades the same shape so evenly that it reads as a silhouette. To get closer to the samples, the kennels need: (1) straw heaps that rise off the boards, with a dark underside and a shadow on the floor, instead of bright patches lying flat on the boards; (2) the same lit/shadow modelling on the sack's neck and ears, which still read as a flat paper cut-out in both versions; (3) a bottom-centre drift with a few bright strands on the near edge, so that it reads as straw scattered in the shadow and not as a rust-coloured stain.

## Per-object notes

**Grain sack (about x 935-1040, y 440-550)**
- A: At 1x it reads as a heavy cloth sack. The left shoulder catches the light, the right flank and the base fall into shadow, and a pulled crease runs from the neck into the belly. The foot sits on the floor: there is a dark rim and a short shadow lobe where it slumps onto the boards, just right of the trough leg. Its flaw is that the weave is a fairly regular square grid. At 2-4x it looks like a tiled mesh laid over the shape rather than coarse burlap. At 1x this shows only as a fine texture on the lit side, and it does not look pasted on.
- B: It does not read as heavy cloth. The body is one even mid-dark tone with only a faint darkening to the right, there is no readable crease, and no weave shows at 1x. The foot does not clearly meet the floor. The base fades into the dark behind the trough leg with no contact rim or shadow, so the sack seems to hover against the bin. It has no hard edges or smears, but it is soft and flat, and per the standing ruling that is the worse fault.
- Both: the neck and the frayed top are the same in A and B and are flat and dark. In both the top reads as a cut-out shape against the wall.

**Straw heaps (left floor about x 0-120, y 670-730; right floor about x 1100-1280, y 500-580)**
- A and B are nearly the same here (mean difference about 5/255). At 1x neither version makes the heaps read as heaps with height. Both read as bright straw patches lying flat on the boards, each with a slightly lumpy, lit front lip. B's right-hand heap has a marginally brighter and more defined front lip, and A's left-hand heap is marginally brighter. Neither difference changes the read. Neither version adds a hard edge or a smear. The only defect is the small red/green fringe pixels on the left heap's rim, and both versions have it.

**Bottom-centre drift in the bale's shadow (about x 180-780, y 680-800)**
- A: It reads as straw. The individual strands are brighter and higher in contrast (the region's mean is about 15% brighter than B's), so a scattered mat of stalks is visible in the bale's shadow at 1x. It is a little busy, and the near-left lobe shows a few straight parallel hatch strokes, but nothing looks pasted on.
- B: It reads only half as straw. The strands are dimmer and lower in contrast, so at 1x the drift is mostly a rust-coloured stain with a faint texture. Up close the strands are there but muddy. It has no new hard edges, but it is softer and closer to a decal than A's.

**New flaws**
- A: the sack's weave is a regular grid when zoomed in. It is minor and not visible as a defect at 1x.
- B: the sack has no contact shadow and no modelling, so it floats and reads as soft. The drift loses its strands at 1x.
- Neither version adds any hard edge, smear or pasted-on element outside these areas.

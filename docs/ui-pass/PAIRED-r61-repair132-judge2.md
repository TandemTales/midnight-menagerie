# P132 -- judge 2

Pairs viewed B first, then A, in the order pond, patch, gate, courtyard. A pixel diff puts every difference in the floor: pond y 63-800, patch y 429-800, gate y 324-800, courtyard y 319-800. Walls, sky, house and pumpkins are identical in each pair.

pumpkin-pond: A by 2 -- A's paving is worn flagstones with lit, chipped front lips, darkened joints and grass in the cracks; B's is flat concrete-grey slabs ruled with uniform hairlines.
pumpkin-patch: A by 2 -- A's bare earth has furrows, lit ridges and clods; B's earth is a featureless brown mottle that reads as a smeared ground plane.
pumpkin-gate: B by 2 -- B's near paving has worn, uneven slabs with moss in the joints and lit edges; A's is smooth, evenly gridded tiles with heavy black joints.
pumpkin-courtyard: B by 2 -- B's slabs are weathered, with lit top lips, broken joints and moss; A's are clean tiles under a bent vector-like grid.

## Group preferences

1. Paved floor, lower half
- pumpkin-pond: A by 2 -- each slab has thickness, a worn lit edge and chips, and life in the joints; B is flat tiles with hairline seams.
- pumpkin-gate: B by 2 -- B's stones are worn and uneven, with moss lines and hollows; A's are plain smooth tiles with thick uniform black joints.
- pumpkin-courtyard: B by 2 -- B's stones are weathered, with lit lips and broken, irregular joints; A's are clean CG tiles on a curving grid.

2. Bare earth, patch
- pumpkin-patch: A by 2 -- A has furrows, clods and a raking light; B is a flat mottled brown smear with nothing on it except leaf decals.

### PATTERN
In every pair, the better version gives the ground real material: edges with thickness that catch the light, wear, irregular joints, and moss or tufts living between the stones (or furrows and clods in the earth). The worse version is a smooth CG plane ruled by a uniform grid. The better versions now need three things. First, the stamped marks should vary: the same scallop notch and the same oval hollow repeat from slab to slab. Second, the moss and grass in the joints should be crisp, drawn strokes rather than soft green smears. Third, the dark middle floor (roughly y 420-560) should carry its joints and texture instead of sinking toward black. The patch's earth also needs its stray pink marks either turned into recognisable objects or removed. Per the standing rule, removing them alone is a loss, so they should be replaced with something richer.

## Per-object notes

pumpkin-pond
- A: the slab front edges carry the same semicircular scallop notch, stamped repeatedly, at about (370,655) and (560,670). It reads as a pattern, not wear.
- A: the moss in the joints is a soft vertical green smear, not drawn tufts, at about (660,620)-(670,700) and (870,600)-(880,680).
- A: the grass tufts in the cracks are faint and ghostly at about (440,640) and (980,690).
- A: at the frame foot the joints widen into blunt black gashes at about (480,720)-(470,800) and (700,700)-(690,800).
- B: the slabs are flat grey with an even mottle, no edge thickness and no wear, and read as concrete tile at about (500,650) and (1000,620).
- B: the joints are uniform hairlines, and the vertical ones bend unnaturally where they converge at about (870,450)-(890,560).

pumpkin-patch
- A: pink-red crescent marks float on the earth like stickers at about (880,616), (1022,600) and (900,690).
- A: the near-left furrows smear into soft horizontal streaks at about (100-400, 620-720), and the clods are blurred blobs instead of crisp lumps.
- B: the whole near earth is a flat mottled brown with no furrow, row or clod, at about (600,650) and (300,600).
- Both: the near leaf at about (1005,655) is a flat bright decal lying on the ground, with no curl and no shadow.

pumpkin-gate
- B: the same oval hollow is stamped on several slabs at about (310,625), (420,675) and (210,750), and reads as a repeated decal.
- B: the moss lines in the joints are soft, faint green streaks at about (250,700) and (560,640).
- A: smooth flat tiles with a soft gradient, at about (300,650) and (560,720). The joints are thick and uniformly black, with no wear and no edge.
- Both: the middle floor sinks almost to black, and its joints are barely visible at about (600,470) and (900,460).

pumpkin-courtyard
- B: the vertical joints are drawn as short, disconnected diagonal slashes that do not follow the perspective at about (850,560) and (880,590). They look scratched on, not like gaps between stones.
- B: the far floor behind the bales stays very dark and the paving dissolves at about (600,400) and (300,440). The same happens in A.
- A: the joint grid curves like a bent vector mesh at about (870,560)-(960,700), and the tiles are clean and untextured at about (700,560).
- A: the near slabs at the frame foot are flat, empty planes at about (200,740) and (1000,770).

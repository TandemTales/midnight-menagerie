# P119b -- judge 2

Order viewed: pond, patch, gate, courtyard; B before A in each. All four pairs are identical except for small regions: the bale tops, the leaves around the pumpkins, and the loose stalks at the bales' feet (checked with a per-pixel diff, then 3-8x crops of each region).

SURVEY-room-pumpkin-pond: A by 1 -- the two bales (60-190,240 and 1030-1165,215) have a raised, ragged straw crest in A, where B gives them a flat, smooth lit band that reads as a plank edge.
- leaves and vines: A by 1 (B's leaf clump at 860-900,160-180 is bleached to cream-white and the leaves on the bales go cool grey-blue; A keeps them readable green)
- bale tops: A by 1
- loose straw stalks: B by 1 (B's stalks at 1150-1190,268 and 1000-1030,262 are brighter and crisper against the dark tiles)

SURVEY-room-pumpkin-patch: A by 1 -- the mid-distance leaves (840-900,340-350 and 900-940,380) are green leaves in A, but in B they are tan, brown and pinkish-white smudges that no longer read as leaves.
- leaves and vines: A by 1
- bale tops: A by 1 (A's tops are broken and lumpy; B's are a flat pale strip, most obvious on the bale behind the big right jack-o'-lantern at 1040-1160,378)
- loose straw stalks: B by 1 (the stalks at 30-75,440-460 have a lit cream edge in B and are dimmer in A)

SURVEY-room-pumpkin-gate: B by 1 -- the bale tops in B (64-125,545 left, 1080-1140,505 right) are mounded and ragged, where A's are a flat pale slab.
- leaves and vines: B by 1 (A's front leaf at 1010-1060,690-705 and the far leaves at 1060-1100,385 have a milky blue-white sheen; B's are clean, modelled green)
- bale tops: B by 1
- loose straw stalks: A by 1 (marginal: A's stalks at 1040-1110,565-575 and 1100-1120,565 are a touch brighter)

SURVEY-room-pumpkin-courtyard: B by 1 -- the big front bale (170-460,575-600) carries a heaped, broken straw crest with stalk ends in B, where A tops it with a smooth flat band; this is the most visible bale in the set.
- leaves and vines: B by 1 (A's leaves on the front bale, 330-470,580-595, and at 20-90,540-560 take a cool grey-blue milky sheen; B's stay green)
- bale tops: B by 2
- loose straw stalks: A by 1 (marginal: A's stalks at 380-420,705-710 are slightly brighter; I could only see it in a crop)

### PATTERN
The same two builds appear in every room. One (pond A, patch A, gate B, courtyard B) gives the bales a raised, ragged straw crest and keeps the leaves a clean, modelled green. The other gives the bales a flat lit band and puts pale cream, blue-white or tan patches on its leaves, which reads as milky or as a smudge. That other build does have slightly brighter loose stalks at the bale feet, which could be grafted onto the first. To get closer to the samples, the preferred build most needs: (1) leaves with real leaf shapes, meaning lobes, a vein, curl and a dark underside, instead of blocky flat paddles stair-stepped at the pixel; (2) bale faces with crisp straw and bindings, because the faces are soft next to the pumpkins; (3) the flat mustard floor "clover" decals in the patch replaced with something painted.

## Per-object notes

**Pond (preferred A)**
- Weakest: the leaves around the pumpkins (940-1000,355-375; 1120-1200,355-375; 610-660,390; 260-310,325). They are flat, blocky cross-shaped paddles with stair-stepped edges and no vein or curl, so they read as green plastic cut-outs laid on the tiles.
- Bale crests (60-190,240; 1030-1165,215): better than B, but the tufts are soft and blurred, without separate lit stalk ends.
- Loose stalks (990-1030,262; 1150-1190,268): dim in A.
- Better in B: the loose stalks are brighter and crisper; the front leaves' tips at 945-990,355 have a slightly better rim light.

**Patch (preferred A)**
- Weakest: the mustard-yellow floor leaf decals (505-590,600-625; 955-1060,640-670; 0-40,695-720). They are flat single-tone stencils with no shading, the least painted thing in the room.
- The pumpkin-side leaves at 970-1230,475-500 are blocky flat paddles, as in the pond.
- The top of the bale behind the big right jack-o'-lantern (1040-1160,375-385) reads at 1x as a thin pale stripe with a hairy fringe, not as a straw heap.
- Better in B: the loose stalks at 30-75,440-460 are brighter, and the left bale's lip (70-190,390) is a little cleaner.

**Gate (preferred B)**
- Weakest: the left bale at 64-125,540-600 is cut by the gate pillar and the frame edge, so it reads as a fragment of straw with a pumpkin on it.
- The right bale's face (1080-1215,505-570) is soft and low-contrast, and the crest covers only its left end; the right end is still a flat band.
- The leaves at 1005-1065,690-715 and 790-830,625 are flat paddles.
- Better in A: the loose stalks at 1040-1120,565-575 are marginally brighter. Nothing else.

**Courtyard (preferred B)**
- Weakest: the front bale's face (170-460,600-700). It is a soft, smeared straw texture with a few faint bindings, much hazier than the pumpkins on and beside it. Its crest's stalk spikes are thin single-pixel lines.
- The leaves on top of the front bale (330-480,575-600) are rounded, broccoli-like clumps rather than leaves.
- The far leaves at 900-1010,395-430 still carry some cream and tan patches in B.
- Better in A: the loose stalks at 380-420,705 are marginally brighter. Nothing else.

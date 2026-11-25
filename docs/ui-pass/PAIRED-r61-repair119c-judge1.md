# P119c -- judge 1

Samples studied first (title, mainMenu, selectCompanion, selectKid). In each room, A was viewed before B. A pixel diff of every pair shows the two builds differ ONLY in the pumpkin leaves (ground and bale tops) and the hay bales' straw faces. Pumpkin bodies, stems, posts, gate, walls, floor, sky and lanterns are pixel-identical apart from grain (mean diff about 1 on every pumpkin body checked). The same two looks swap letters between rooms. In courtyard and gate, look 1 is **A**. In patch and pond, look 1 is **B**:
- look 1: crisp straw faces with distinct stalk rows, and leaves drawn as pointed, lobed shapes with a lit side and a shaded side;
- look 2: smoother, finer-grained straw faces (about 30% less vertical edge energy on every bale I measured), and leaves drawn as rounded, stacked "clover/lettuce" clumps that are darker and more saturated.

Measured mean vertical gradient on the straw faces (look-1 vs look-2): courtyard near bale 11.2 vs 7.6, courtyard right bale 11.2 vs 7.5, courtyard left bale 12.7 vs 8.9, gate right bale 10.9 vs 7.4, gate left bale 9.2 vs 6.4, patch bale 14.3 vs 9.1, pond right bale 13.1 vs 9.1, pond left bale 12.7 vs 8.7.

pumpkin-courtyard: A by 1 -- the big near hay bale (170-455, 580-700) keeps crisp, separate straw rows and a clear twine in A, while in B the same face is smeared fine grain, which outweighs B's fuller leaf clusters on that bale's top.
pumpkin-gate: A by 1 -- both bales (1080-1210, 505-570 and 65-125, 545-600) have crisp stalk rows in A and soft rows in B, and A's ground leaves (e.g. 1005-1060, 685-715) read as lobed leaves where B's read as rounded coin stacks.
pumpkin-patch: B by 1 -- the left bale (70-195, 385-450) is crisp in B and smeared in A, and B's ground leaves round the jack-o'-lantern (1000-1230, 470-505) are lobed leaves where A's are blobby clover clumps.
pumpkin-pond: B by 1 -- both bales (1030-1165, 210-270 and 60-190, 238-300) are crisper in B, and B's leaves under the right jack-o'-lantern (950-1200, 352-380) are lobed and shaded where A's are blocky rounded clumps with ring highlights.

## Group preferences

| room | 1. leaves (ground + bale tops) | 2. bale straw faces + twine | 3. outlines (1x and 3x) |
|---|---|---|---|
| courtyard | A by 1: A's ground leaves are pointed, lobed leaf shapes and B's are rounded lettuce rosettes, though B wins the big bale's top (fuller dark clusters where A shows only thin sprigs) | A by 2: A's straw rows and twines are distinct at 1x and 3x, and B's near bale face is visibly smeared | tie: pumpkin, post and wall edges are pixel-identical; the bales' silhouettes match, with only the straw inside them differing |
| gate | A by 1: lobed leaves vs rounded coin stacks; B adds one sprig on the right bale top (about 1180, 515), but the bales are small here | A by 1: the same crisp-vs-soft difference, on small bales | tie: identical silhouettes everywhere |
| patch | B by 1: B's leaves have lobed, leaf-like silhouettes and A's are clover blobs; B's back leaves near (270-305, 455-470) are a touch pale | B by 1: B's bale has crisp stalk rows and A's is soft | tie: identical silhouettes |
| pond | B by 2: A's leaves are blocky rounded clumps with lettuce-ring highlights; B's are lobed with a lit/shaded split | B by 1: B is crisper on both bales | tie: identical silhouettes |

### PATTERN
The better version in every room is the one where the straw faces keep crisp, separate stalk rows (not smeared fine grain) and the leaves are drawn as lobed leaf silhouettes rather than rounded clumps. Per the standing ruling, soft loses to crisp, and the straw is where the softness shows. The rounded-clump look does have one strength: darker, fuller leaf clusters on bale tops (courtyard near bale). The crisp version lacks that and shows only thin sprigs there. What the better version needs next: (1) fuller leaf clusters lying ON the bale tops, still in the lobed shape (graft the density from the clump look, not its shape); (2) straw faces that break their brick-like regular rows: vary the stalk lengths and let a few stalks cross the twine, so the face does not read as masonry or wicker; (3) lit leaf tops a deeper green, because several still go pale lime, and the flat floor leaf decals in the patch need shading or veins so they stop reading as stickers.

## Per-object notes

**pumpkin-courtyard (preferred A)**
- The big near bale (170-455, 580-700): the top crest is a pale straw band with only thin, sparse leaf sprigs (about 330-460, 585-600). The face's straw rows are so regular that at 3x they read as stacked bricks or wicker more than loose hay.
- Ground leaves behind the right pumpkin cluster (about 940-1010, 395-430) and left of the big near pumpkin (about 25-70, 545-565): the lit tops are pale lime-green, verging on milky.
- The right bale (1105-1245, 445-510) has the same brick-row regularity; its top leaves (about 1120-1250, 440-450) are small and flat.

**pumpkin-gate (preferred A)**
- The right bale (1078-1213, 505-570) has an almost bare top, with only one dark sprig near (1185, 512). Its right end runs into the gate post at x of about 1213.
- The left bale (65-125, 545-600) is cut by the left gate post at x of about 65 and reads as a fragment.
- Front-left jack-o'-lantern (65-210, 675-765) and front-centre blue pumpkin (475-575, 765-800) are cut by the bottom frame edge; the blue one is only a cap.
- Ground leaves at (1000-1060, 688-715) and (600-650, 735-750): the lit lobes are pale lime.

**pumpkin-patch (preferred B)**
- The floor leaf decals at (955-1060, 640-675), (505-590, 597-625), (320-390, 507-520) and (0-25, 695-720) are flat yellow-green cut-outs with no shading or veins. They read as stickers on the dirt.
- Back leaves beside the mid pumpkins (about 270-305, 453-470 and 1210-1240, 485-500): pale sage tops.
- The bale behind the right big jack-o'-lantern shows only a thin straw crest (1035-1165, 372-388) above the pumpkin and reads as a sliver.

**pumpkin-pond (preferred B)**
- The left bale (60-190, 238-300) is half-hidden behind the jack-o'-lantern at (160-265, 250-335). The visible face is crisp, but the bale top's leaves are a thin dark line.
- Leaves under the right jack-o'-lantern (950-1200, 352-380): the lit lobes at about (960-990, 360-372) are lime and close to pale. Far leaf cluster (845-910, 150-185): yellow-lime lit tops.
- The lily pads on the pond (about 60-600, 100-250) are flat bright ellipses that are identical in both versions. They are unshaded and read as decals.

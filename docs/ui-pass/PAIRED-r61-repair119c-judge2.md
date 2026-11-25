# P119c -- judge 2 (rooms)

Order judged: pumpkin-pond, pumpkin-patch, pumpkin-gate, pumpkin-courtyard; B viewed before A each time. The samples were opened first. Crops are in C:/UILOOP/s22/P119c/_work2 (each crop is B on the left, A on the right, nearest-neighbour). The A/B difference in every room is confined to the leaves, the bales and the bale tops. Pumpkins, posts, walls, floor, sky and house are pixel-identical or within noise.

pumpkin-pond: B by 1 -- the ground leaves beside the pumpkins (e.g. 950-1200,350-380 and 840-920,140-190) are lobed, lit leaves in B where A's are stair-stepped green slabs with a blocky checker inside, and B's two bale faces carry crisper straw.
pumpkin-patch: B by 1 -- the leaves around the near pumpkins (970-1230,470-500; 610-790,500-515) read as lobed leaves in B and as dark blocky blobs in A, and B's bale face (75-190,395-445) has the sharper straw strands.
pumpkin-gate: A by 1 -- here A has the lobed, lit leaves (60-260,640-660; 930-1080,620-720) where B's are stacked horizontal slabs, and A's two bale faces show more defined straw strands.
pumpkin-courtyard: A by 1 -- the big near bale (170-460,580-700) has clearly sharper straw and a twine that rises over the crest in A, the ground leaves are lobed in A, and B's bale tops wear rounded broccoli-like leaf cushions.

## Per-group preferences

### pumpkin-pond
1. Leaves: **B by 2** -- B's ground leaves are lobed with a lit edge; A's (1140-1200,355-380; 870-920,150-185) are blocky slabs with a visible pixel checker. A's leaves on the bale tops are bigger and brighter, but they are small and the ground leaves decide it.
2. Bale faces and twines: **B by 1** -- B's straw strokes have more contrast (high-pass std 12.9/14.1 vs A 10.4/12.1) and the twine bands are darker and better defined.
3. Outlines: **tie** -- pumpkin, stem and bale silhouettes are identical at 1x and 3x; only the leaf edges differ, and those are covered in group 1.

### pumpkin-patch
1. Leaves: **B by 2** -- the leaves near the front pumpkins are lobed and lit in B; in A they are dark rounded blobs with stair-stepped edges.
2. Bale faces and twines: **B by 1** -- the left bale's straw is crisper in B (13.5 vs 10.8), with clearer twine verticals.
3. Outlines: **tie** -- pumpkins and bales have the same silhouettes in both.

### pumpkin-gate
1. Leaves: **A by 2** -- A's ground leaves are clean lobed shapes with lit fingers; B's are stacked horizontal slabs (930-1080,640-720). B does have the brighter leaf on the right bale's top (1180-1210,505-515).
2. Bale faces and twines: **A by 1** -- the right bale (1080-1210,515-565) and the frame-edge bale (66-125,545-600) carry more defined straw in A (11.0/10.0 vs 8.8/7.5).
3. Outlines: **tie** -- pumpkin rims, stems and the gate posts are identical.

### pumpkin-courtyard
1. Leaves: **A by 2** -- the ground leaves (880-1020,390-430; 20-120,540-570) are lobed and lit in A and slab-stacked in B. B's bale-top leaves are big rounded cushions that read as shrubs sitting on the bale, not leaves lying on it.
2. Bale faces and twines: **A by 2** -- all three bales are crisper in A (10.6/11.1/13.2 vs 7.6/8.3/10.3), and the big near bale's twine continues up over the straw crest in A.
3. Outlines: **A by 1** -- the pumpkins are identical, but the bale crest's straw-tuft silhouette is crisper in A and is not interrupted by B's blob leaves.

### PATTERN
The better version in every room is the same build: in pond and patch it is labelled B, in gate and courtyard A. Its ground leaves are lobed and lit with a clear finger silhouette, and its bale faces show distinct straw strands with twines that wrap the crest. The weaker version has slab-stacked or checker-blocky leaves, muddier bale straw, and leaves on the bale tops that swell into rounded cushions. The better build most needs three things next:
1. Leaves on the bale tops that read as flat lobed leaves. They are currently dark and lost in the bale-top shadow.
2. The flat yellow-green leaf decals on the patch floor brought up to the drawing level of the 3D leaves.
3. The floating straw dashes beside the bales grounded or cut.

## Per-object notes
Flaws still visible in the image I prefer (1280x800 coordinates).

### pumpkin-pond (B)
- The leaves on the left bale's top (70-110,238-250) are dark and small and barely separate from the straw crest.
- Loose straw dashes float on the floor beside the right bale (1000-1060,262-272 and 1150-1180,262-272) and read as debris hanging in the air.
- Pale specks sit on the big front pumpkin's lower-left rim (~996,354) and right rim (~1135,350).
- The big leaf behind the blue pumpkins (840-920,140-190) is still a soft, low-detail blob compared with the near leaves.

### pumpkin-patch (B)
- The floor leaf decals (520-590,600-620; 955-1060,640-670; 0-25,700-720; 320-390,510-520) are flat yellow-green stencils with no shading, against the lit 3D leaves.
- Pale specks sit on the big right jack-o'-lantern's rim (~1019,422 and ~1150,482).
- The leaves on the left bale's top (80-110,385-392) are dark and lost.
- The left bale's end face (70-80,395-445) is a dark slab with no straw-end texture.

### pumpkin-gate (A)
- The leaf on the right bale's top (1180-1210,505-515) is almost black and invisible. B's lit leaf there was better.
- Straw dashes float on the floor in front of the right bale (1045-1110,568-580).
- The right bale is cut by the gate post at x~1213, and the left bale (66-125,545-600) is cut by the left post into a fragment.
- The far leaves (100-135,415-430) are a soft olive smudge.

### pumpkin-courtyard (A)
- The leaves on the near bale's top (318-350,587-600) are flattened dark green and sink into the crest's shadow; at 1x the bale top reads as straw only.
- The right bale's top leaves (1200-1240,447-455) are dark and lost.
- Pinkish pale specks sit on the left rim of the pumpkin in front of the right bale (~1115-1118,467-477).
- The near bale's left end (170-190,590-695) is softer than its long face.

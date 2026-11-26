# P119e -- judge 1

Samples studied first (title, mainMenu, selectCompanion, selectKid), then each pair A before B. Each pair differs only in small regions; I located them with a per-pixel difference map and inspected the regions at 2-4x.

Changed regions found:
- courtyard: the three bales' top leaves (x94-230 y413-450; x1100-1230 y413-450; near bale x170-470 y560-600) and the near bale's left cut end (x170-200 y580-697).
- gate: the two bales' top leaves only (x73-130 y540-560; x1080-1213 y505-525).
- patch: the floor leaves all over the earth (y340-722), the two bales' top leaves and left cut ends (x65-200 y380-450; x1035-1160 y370-390).
- pond: the two bales' top leaves only (x60-190 y210-250; x1030-1165 y205-225).
- Pumpkin leaves on the ground around the pumpkins are pixel-identical in all four rooms.

## Verdicts

pumpkin-courtyard: B by 1 -- the bale tops carry small dark-green pointed leaves with straw showing between them instead of A's lime blade masses, and the near bale's cut end reads as packed stalk ends rather than A's cobblestone lattice.
pumpkin-gate: B by 1 -- the right bale's top leaves (x1080-1213 y505-525) are smaller and deeper green where A's are lime blobs; nothing else changed.
pumpkin-patch: B by 2 -- the flat floor leaves are smooth single or paired leaves where A's are four-lobed clover stamps with a pale X of crease veins, and the bale tops lose A's lime masses.
pumpkin-pond: A by 1 -- here A holds the darker, smaller bale-top leaves; B's left bale has a lime blob on its near corner (x60-95 y236-250) and its right bale another (x1135-1160 y208-222).

### Group preferences

pumpkin-courtyard
1. Bale-top leaves: B by 1 -- deeper green, leaf-shaped and sparse enough to show straw; A's are lime masses (near bale x175-225, x320-395 y578-600; right bale x1117-1150 y440-452).
2. Bale cut ends: B by 1 -- near bale's left face (x170-200 y580-697) is irregular, shaded stalk ends in B; A's is a regular cobblestone/brick lattice.
4. Pumpkin ground leaves: = by 0 -- identical.

pumpkin-gate
1. Bale-top leaves: B by 1 -- smaller and deeper green on the right bale; the left bale is nearly the same, B a shade darker.
2. Bale cut ends: = by 0 -- unchanged.
4. Pumpkin ground leaves: = by 0 -- identical.

pumpkin-patch
1. Bale-top leaves: B by 1 -- left bale (x75-200 y385-400) is a lime blob in A, smaller dark leaves in B.
2. Bale cut ends: B by 1 -- B's left bale end (x68-90 y390-450) shows dark stalk-end cells; A's is just the side's straw lines turning the corner, so the end does not read as a cut face.
3. Floor leaves: B by 2 -- A's are identical four-lobed clover stamps with pale crossing crease lines (x955-1060 y640-675, x510-590 y598-625); B's are smooth paired leaves with a midrib fold and lit rim. They read as fallen leaves, not stickers.
4. Pumpkin ground leaves: = by 0 -- identical.

pumpkin-pond
1. Bale-top leaves: A by 1 -- A's are small and deep green; B has lime masses on both bales.
2. Bale cut ends: = by 0 -- unchanged.
4. Pumpkin ground leaves: = by 0 -- identical.

### PATTERN
The better version in every room is the one whose bale-top leaves are small, deep green and pointed, with straw visible between them, and whose patch floor leaves are smooth leaf shapes rather than clover stamps with crease lines. The lime-coloured masses on the bales read as a separate glowing material laid on top of the straw, and they lose wherever they appear. The rooms are otherwise identical and stay crisp, with objects standing on the floor with shadows. Next: (1) give the bale-top leaves visible shape (stems, overlaps, a shadow on the straw beneath) so they stop reading as flat decals now that they are dark; (2) vary the patch floor leaves (size, rotation, curl, some half-buried or dried brown) so the B shapes do not repeat as a stamp, and drop the bright full-perimeter rim; (3) carry the cut-end stalk texture to every bale's visible end face (gate and pond bales still show plain side straw at their ends) and add depth between stalk ends.

## Per-object notes

All coordinates are in the 1280x800 frame.

### pumpkin-courtyard
A
- Near bale (x170-460 y578-700): top leaves are lime-green masses (x175-225 y580-600; x320-395 y580-600) with little leaf shape, sitting like a separate glossy material; left cut end (x170-200 y580-697) is a regular cobblestone lattice of rounded cells, so it reads as stone, not straw; the front face's straw lines are fairly even horizontal bands with little bend.
- Left bale (x95-225 y413-470): top leaves (x115-135 y418-425, x195-215 y418-425) bright lime; the bale is partly hidden behind the big jack-o-lantern but the overlap itself is fine.
- Right bale (x1100-1245 y440-510): lime leaf mass at its left top (x1117-1150 y440-452) and right (x1225-1250 y440-450) reads as a blob; front face straw slightly soft.
- Pumpkin ground leaves (e.g. x25-80 y540-565, x960-1010 y595-610, x1180-1230 y678-700): same flat lime cut-out shapes repeated, slightly glowing against the dark floor.
- Wall-top jack-o-lanterns and far pumpkins fine; the far left of the floor (x0-60 y330-400) falls quite dark.
B
- Near bale: top leaves smaller and deeper green (x330-390 y585-598) with a dark star-shaped leaf at x380-405 y585-595 that reads almost black; the left cluster (x175-225 y580-600) is still fairly bright, though less lime than A; the cut end has smaller irregular stalk-end cells, better but still a fine noisy texture without any depth between stalks.
- Left and right bales: leaves deeper green and more pointed, still small flat decals with no shadow on the straw.
- Pumpkin ground leaves: identical to A, with the same flaws.

### pumpkin-gate
A
- Right bale (x1078-1213 y505-570): lime blobs on its top (x1100-1120 y510-520; x1180-1213 y508-520); its left end face (x1078-1090 y515-570) shows no cut-end texture; stray straw sticks on the floor (x1100-1130 y560-570) glow orange-gold.
- Left bale (x65-130 y540-600): cut by the gate pillar at x65 so it reads as a fragment; lime leaf patch at x80-110 y545-555.
- Pumpkin ground leaves (x190-250 y640-660, x790-830 y620-640, x1000-1060 y690-715): flat lime cut-outs.
- The pumpkin at the foot (x475-575 y765-800) is cut by the frame bottom.
B
- Right bale: top leaves smaller and darker, but the leftmost still a bright patch; same plain end face and gold strays as A.
- Left bale: same pillar cut; leaf a shade darker.
- Everything else identical to A.

### pumpkin-patch
A
- Floor leaves: every large one is the same four-lobed clover stamp with a pale X of crease veins (x955-1060 y640-675; x510-590 y598-625; smaller ones x320-390 y505-520, x800-870 y505-520, x0-40 y530-550); identical shape repeated at several sizes reads as stickers; the crease lines are too pale and straight.
- Left bale (x68-200 y385-450): lime blob on its top left (x75-110 y388-400); left end face shows straw lines continuing round the corner, no cut-end read.
- Rear bale behind the big jack (x1035-1160 y370-390): its top straw is a pale band with no leaves to speak of and no cut end.
- Pumpkin ground leaves (x965-1030 y475-500; x1140-1235 y470-505): darker-veined two-tone clusters, good; some lime edges.
- The big grey pumpkin (x275-520 y295-440) is fine; the far right floor (x1200-1280 y390-470) is very dark.
B
- Floor leaves: smooth paired leaves with a midrib fold (x950-1040 y642-672; x510-590 y598-625); better, but every one has a bright full-perimeter rim that reads as an outline; the middle one (x510-590 y598-625) is symmetric enough to look like a moth; no visible veins, no curl, all the same mid-green.
- Left bale: smaller, deeper-green top leaves; the left end (x68-90 y390-450) shows dark stalk-end cells, small and a little noisy.
- Rear bale: a faint cut-end pattern at x1035-1045 y372-388; otherwise same as A.
- Pumpkin ground leaves identical to A.

### pumpkin-pond
A
- Left bale (x60-190 y240-300): top leaves small and deep green (x75-95 y238-246, x150-170 y240-248); the bale's left end at the frame edge (x60-70) shows no cut end; the bale front is slightly soft.
- Right bale (x1030-1165 y210-270): small deep-green leaves (x1060-1075 y210-220, x1135-1150 y210-220); the face is clear; a stray gold straw at x1170-1185 y268.
- Pumpkin ground leaves (x950-1000 y355-375, x1115-1200 y355-380, x260-310 y320-335): flat lime cut-outs, bright against the stone.
- The near floor (y450-800) is large, empty plain flagstone, so the near half has no object on it; the far left (x0-60 y60-240) is dark.
B
- Left bale: lime blob on its near corner (x60-95 y236-250) reading as a glowing patch; other leaves similar to A.
- Right bale: lime mass on its top right (x1135-1160 y208-222).
- Everything else identical to A.

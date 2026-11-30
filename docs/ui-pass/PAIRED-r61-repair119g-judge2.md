# P119g -- judge 2

Viewed B first, then A, in every room. In all four rooms the two versions are pixel-identical except for the green leaves on the ground around the pumpkins and on the hay-bale tops. I checked this with a difference map, then compared 3-8x crops of every changed region.

pumpkin-pond: A by 1 -- the ground leaves by the pumpkins along the pond edge (around 877,165 and 1160,366) read as lobed pumpkin leaves with veins radiating from a centre in A; in B they are crumpled, lumpy green blobs.
pumpkin-patch: A by 1 -- on the bare earth the leaves at the pumpkins' feet (around 1000,488 and 1190,486) are distinct, deep-green lobed leaves in A; in B they are shapeless dark lumps with lime highlights (633,510 is a yellow-lime lump).
pumpkin-gate: A by 1 -- the near-floor leaves (1033,700; 610-785,740; 806,624) have lobes and a lit and a shaded side in A; in B they are puffy lime blobs.
pumpkin-courtyard: A by 1 -- the leaves on the front bale's top (197,587) and on the floor (980,420; 1232,689) read as leaves in A; B's are lumps, but B's single heart-shaped leaf at the near left (50,555) is better than A's, which keeps the margin at 1.

## Group preferences

| room | 1. leaves on bale tops | 2. ground leaves around the pumpkins |
|---|---|---|
| pond | B by 1 -- B's left-bale leaf (75-95,240) is a slightly larger, lit curl that reads as a leaf in the straw; A's is a thinner dark sliver | A by 2 -- A has lobed, veined palmate leaves in a held-back green; B has crumpled lumps with lime highlights |
| patch | = 0 -- the left bale (80-200,385) is effectively the same in both; B's leaf is a hair larger | A by 2 -- A's leaves have separate lobes and a centre crease; B's are dark masses whose silhouettes do not read as leaves |
| gate | = 0 -- the bale tops at 1090-1210,510 and 70-100,545 are near-identical | A by 2 -- A's leaves are lobed and lit along one side; B's are puffy lime pillows |
| courtyard | A by 1 -- on the front bale (160-480,585) A's leaves are lobed and darker and sit in the straw; B's are bigger lime lumps, with an extra bright blob at 455-472,588 | A by 1 -- A wins most leaves, but B's broad heart leaf at the near left (50,555) has better light than A's pinwheel, and A's repeated star shape shows most in this room |

## Per-object notes

All coordinates are x,y at 1280x800 and are the same in both versions unless stated.

- **Ground leaves in B (all rooms):** most are crumpled blobs with no lobes, no veins and no clear edge. Pond 877,167; 1047,150; 1160,367 (with a dark smear on its right half); 630,395. Patch 633,510 (yellow-lime); 1190,487 (dark mass). Gate 617,741 and 785,739 (puffy lime pillows); 805,625. Courtyard 980,420 (lime crumple); 1230,688 (a long dark smear); 860,738.
- **Ground leaves in A (all rooms):** every leaf is the same five-point pinwheel or clover with a radial crease from the centre. It reads as one repeated stamp, most of all where two sit side by side: pond 615,395; gate 600-640,742; courtyard 970-990,400-425 and 1190,695. The smallest copies shrink to green asterisks: gate 610,742; pond 612,395.
- **Courtyard near-left leaf (50,555):** B's broad heart leaf with a lit half and a shaded half is the best single leaf in either build. A's star at the same spot is flatter.
- **Courtyard front bale top:** B adds a bright lime blob at 455-472,588 that sits on the straw like a decal. A's leaf at 472,588 is smaller and darker. A's left leaf (197,588) is a lobed star, B's (197,587) a lumpy mound.
- **Bale-top leaves elsewhere:** these hardly changed. Pond left bale 60-190,240 (B's leaf slightly larger and lit, A's thinner). Gate right bale 1090-1210,510 and left bale 70-100,545 (the same in both). The leaves there sit as small dark-green wedges along the straw crest, which is fine at 1x.
- **Patch floor-leaf decals (both, unchanged):** 837,513; 913,503; 1005,657; 545,610. These are flat pale-lime cut-outs with no shadow or edge darkening, and they read as stickers on the earth.
- **Patch yellow leaves (both):** 327,445 and 765,243-area. These are yellow-lime against brown, acceptable.
- **Gate pillars (both):** the gate pillars are cut by both frame edges at x 0-75 and 1200-1280. They read as a framing gateway, not as fragments.

### PATTERN
The better versions draw each pumpkin leaf as a lobed, palmate leaf with a centre crease, a lit and a shaded side, and a green held back from lime. The worse version draws soft crumpled lumps whose silhouettes do not say "leaf" at 1x and whose highlights go lime. The better version still needs three things. First, more than one leaf shape: vary the lobe count, size and rotation, and add some single broad heart leaves like B's at the courtyard's near left, so the star stamp stops repeating. Second, a darker contact shadow or edge where each leaf meets the floor. Third, the flat pale floor-leaf decals on the patch replaced with leaves that have the same modelling.

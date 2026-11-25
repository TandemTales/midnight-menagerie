# P119d -- judge 2

Order viewed: pumpkin-pond, pumpkin-patch, pumpkin-gate, pumpkin-courtyard; B before A in each. Crops and diff maps are in C:/UILOOP/s22/P119d/_work2.

Across the four rooms the two versions differ in the leaves and nowhere else that matters. The straw faces measure the same in every room: Laplacian variance and contrast are within noise, and the diff on the bale faces is noise. In every room one version has more saturated green leaves with more modelling (pumpkin-pond A, pumpkin-patch B, pumpkin-gate A, pumpkin-courtyard A). Its leaves have a value spread of about 35-50 against about 15-40 in the other. Its bale-top leaves are visible. In the other version the bale-top leaves are darkened until they nearly vanish: pumpkin-pond's right bale keeps 20 green pixels against 213, and pumpkin-gate's right bale keeps 12 against 297. Its ground leaves are a greyer sage that goes milky on the lit lobes. The painted earth leaves in pumpkin-patch are the one large change. In B they are drawn green leaves with a vein. In A they are flat mustard-yellow silhouettes.

pumpkin-pond: A by 1 -- the leaves on the two bales' tops still read as leaves in A, while in B they are darkened to almost nothing (right bale at 1120-1160,205-215 shows bare straw).
pumpkin-patch: B by 2 -- the painted leaves on the earth floor are drawn, veined green leaves in B where A has flat mustard-yellow blobs (big leaf at 955-1060,640-675).
pumpkin-gate: A by 1 -- the bale-top leaves on the right bale (1180-1215,498-512) and the left bale (65-125,540-555) are present and modelled in A, nearly gone in B.
pumpkin-courtyard: A by 1 -- the near bale (170-460,575-700) carries a draped row of leaves across its top in A, where B keeps only one dark clump.

## Group preferences

### pumpkin-pond
1. Bale-top leaves: A by 1 -- A's are visible, two-tone leaves; B's right bale has lost its leaves entirely and the left bale's are a dark smudge.
2. Ground pumpkin leaves, colour and modelling: A by 1 -- A has more value range between lit lobe and shadow; B's lit lobes go pale sage and milky (e.g. 270-300,320-335).
3. Bale straw faces and cut ends: tie -- they measure and look the same.

### pumpkin-patch
1. Bale-top leaves: B by 1 -- B's leaves on the left bale (70-190,380-392) and the right jack's bale (1040-1160,375-385) are visible green; A's are a dark, flat clump.
2. Ground pumpkin leaves, colour and modelling: B by 1 -- B's are greener with a real lit and dark split; A's are greyer olive with milky lit lobes (980-1010,480-495).
3. Bale straw faces and cut ends: tie -- they measure and look the same.
4. Flat leaves painted on the earth floor: B by 3 -- B's are green leaves with lobes, a vein and a two-tone fill; A's are flat yellow-chartreuse cut-outs that read as paint splats.

### pumpkin-gate
1. Bale-top leaves: A by 2 -- A has leaves on both bales; B's right bale top is bare and only a dark speck remains.
2. Ground pumpkin leaves, colour and modelling: A by 1 -- A is greener with crisper lit edges; B's leaves are greyer and duller (790-830,615-640).
3. Bale straw faces and cut ends: tie -- they look the same.

### pumpkin-courtyard
1. Bale-top leaves: A by 1 -- A drapes leaves along the near bale and the right bale; B keeps one dark clump and leaves mostly bare straw. B's bare crest is tidy, but A's is richer.
2. Ground pumpkin leaves, colour and modelling: A by 1 -- B's lit lobes go pale and milky (960-1000,395-425); A keeps a saturated green with modelling.
3. Bale straw faces and cut ends: tie -- they measure and look the same.

### PATTERN
The better version is the one that keeps the leaves as legible objects. Its bale tops carry visible, two-tone leaves, its ground leaves keep a saturated green with a clear lit and shadow split, and its painted floor leaves are drawn with a vein rather than filled as a flat yellow shape. The worse version darkens and greys the leaves until the bale tops go bare and the lit lobes turn milky. That removes detail rather than adding it. Three things the better versions need next. (1) The bale-top leaves need shape: separate leaf blades with stems and a cast shadow on the straw, so they stop reading as glossy lime clumps. Their hue also needs to come down a notch, without getting darker. (2) Each painted floor leaf needs a branching vein and a contact shadow, not one straight light crease. (3) The large empty near floor needs texture and scattered detail, so the bottom third does not read as plain blotchy plates or mud.

## Per-object notes

The coordinates are pixel coordinates on the 1280x800 image I preferred for each room.

**pumpkin-pond (A preferred)**
- Bale-top leaves are acid lime blobs without separate blades: left bale 58-100,236-250; right bale 1120-1162,203-215.
- One ground leaf behind the blue pumpkin is a neon lime highlight that reads hotter than everything around it: 850-905,148-182.
- Straw strays float as thin gold dashes beside the right bale: 1000-1030,262-266 and 1160-1190,258-266.
- The right bale's cut ends are flat and look like the face, with no spiral or stalk-end texture: 1030-1040,215-265 and 1155-1165,215-265.
- The near floor, 0-1280,450-800, is large plain flagstones with only blotchy texture. Nothing stands on it in the bottom third.

**pumpkin-patch (B preferred)**
- Each painted floor leaf's vein is a single straight light crease that reads as a fold, not a vein: 965-1045,645-668 and 510-585,598-620. The leaves cast no contact shadow.
- The largest floor leaf, 955-1060,640-675, is bigger and lighter than the real pumpkin leaves beside the near pumpkins, so its scale looks off.
- Bale-top leaves on the left bale are a lime blob with a dark hole: 70-110,378-392.
- The near earth, 0-1280,560-750, is empty brown mud with soft blotches. It is the softest area in the room.
- The left bale is half hidden behind the jack-o-lanterns. Only its cut end reads: 70-160,388-450.

**pumpkin-gate (A preferred)**
- The right bale's top leaves are an acid green clump butting against the gate pillar at x~1213: 1180-1215,498-512.
- The left bale is cut by the left pillar and reads as a fragment: 65-125,540-600.
- The middle floor goes almost black between the far pumpkins and the near paving: 300-1000,420-560.
- The ground leaves are small and few. Several near pumpkins have just one dark leaf: 600-640,735-750 and 1000-1060,685-715.

**pumpkin-courtyard (A preferred)**
- On the near bale, the top-left leaf clump overhangs the corner as one glossy lime mass: 175-215,572-600. The middle clump covers the straw crest so that the top reads as a green slab: 330-410,578-600.
- The far-left bale's face is dark and murky next to the lit jack-o-lantern on it: 95-225,415-470.
- The bale cut ends are a darker crosshatch with no stalk-end rims: 170-200,600-690 and 1100-1112,450-505.
- The near floor plates in the bottom strip are plain and empty: 0-1280,700-800.

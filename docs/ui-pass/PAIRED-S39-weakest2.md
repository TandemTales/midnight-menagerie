# Survey 39: the three weakest rooms (second judge)

I read the rubric and the four samples first. Then I looked at all 17 rooms in S39f at 1x, from study down to attic, and zoomed 2x on the weak regions. The crops are in D:/UILOOP/s22out/S39w2/. I also measured each candidate region's luminance at the 2nd/50th/98th percentile (p2/p50/p98), its mean saturation and its mean horizontal edge energy (stats.py in the same folder).

## Rough order, best to worst

1. **Study / library.** It is rich and readable: the globes, the wing chair, the desk and the two tiers of books. The weakest thing is the rug, which is a flat graphic.
2. **Nursery.** The fireplace, the animal frieze, the toy shelves and the horses all read as objects.
3. **Sleeping quarters.**
4. **Foyer.**
5. **Lampworks.**
6. **Passages.**
7. **Pumpkin courtyard.**
8. **Heart.**
9. **Crypt.**
10. **Hedge.**
11. **Attic.**
12. **Kitchens.**
13. **Greenhouse.** The left quarter is a dead black void: the median luminance at 0-260, 280-520 is 1.
14. **Kennels.** It is murky and over-busy. The back stall row (0-1280, 150-290) is smeared mid-dark with grain.
15. **Graveyard.**
16. **Ballroom.**
17. **Bathhouse.**

---

## 1. Bathhouse and rain wing: the near floor mosaic band

**Region:** x 0-1280, y 560-800. The worst part is the blue mosaic band and the tiles under it, at x 150-950, y 640-770.

**What it reads as now.** A spreadsheet or a pixel-art level. A ruler-straight grid of identical teal squares has blue squares scattered through it, like a Tetris board laid on the floor. The pale moon shaft (about x 400-470, falling to the foot) is a translucent vertical stripe pasted on top of it. The duckboard mat above it (310-760, 570-660) reads as plain stripes.

**Values.** Every tile is one flat mid value. The 98th percentile is only 117 in the near band, and the median is 26. There is no dark held in the joints, and no bright glaze catch on any tile. The blue squares sit at the same value as the teal ones and differ only in hue, which is why they read as data rather than inlay.

**Edges.** Each tile is a hard-edged flat fill. There is no bevel, no chipped corner, and no grout that thickens toward the viewer. The grid is mechanically regular all the way to the frame foot, with no perspective variation in tile size or wear.

**Light.** It is a cold, even wash. The moon shaft never lands on the floor as a shape. It does not cast window-arch patterns, and nothing wet reflects it. The warm lamp at (795, 300) and the copper tubs put no warm light onto the tiles near them.

**Fix (richer replacement).**
- Paint the floor as glazed Victorian bath tile. Each tile gets its own slight value and hue drift, a lit top bevel catching the moon and a deep near-black grout line that widens and darkens toward the camera.
- Replace the scattered blue squares with a deliberate cobalt-and-cream border band: a wave meander or Greek key laid in perspective across the floor, with a fine gold or brass dividing strip on each side.
- Lay standing water in shallow puddles on top. Each puddle mirrors the arched windows as wobbling silver arcs and the lamp as a warm streak, with ring ripples where drips land.
- Make the moon shaft land on the floor as the shape of the arched window panes, lighting the tiles under it to a crisp cool sheen.
- Paint the duckboard as separate slats with rounded ends, darker gaps, water stains and a soft wet shadow beneath.

---

## 2. Ballroom and velvet suites: the near dance floor

**Region:** x 300-940, y 480-800, the checkerboard in front of the centre candelabrum.

**What it reads as now.** A flat board-game checkerboard with confetti on it. The ochre squares are one mottled noise fill and the black squares are one flat aubergine-black fill. The rose petals are identical red rings, each with a bright outline and a pale halo, so they read as stickers; many sit as tidy dots on square centres. The two dropped fans are grey smears, not objects: one at about 350-470, 605-625 and one at about 715-820, 525-540.

**Values.** The darks are good and deep: the median is 22. But the ochre squares carry one value from the near foot to mid-floor, and nothing in them is brighter. For a ballroom with lit candelabra overhead, the floor shows no polish at all.

**Edges.** The square edges are dead straight and soft, with no inlay strip and no bevel. The petal outlines are the hardest edges in the region, and that is exactly why they pop off as decals.

**Light.** The candelabra and the chandeliers put nothing into the floor. There is no flame reflection, no chair-leg reflection and no gloss streak. The light pool around the centre candelabrum is a plain brightening, not a highlight on polished stone.

**Fix (richer replacement).**
- Paint the floor as polished marble. The pale squares become cream-gold Siena with soft veining; the dark squares become black marble with grey-violet veins. A thin brass inlay strip runs along every joint.
- Make the floor a mirror. Each candle flame and the centre candelabrum put a vertical streaked reflection into the marble, and the chair legs and gilded backs hang inverted, faint and broken by the veining.
- Paint each petal as a curled rose petal. Give it a darker crease, a lit lip, varied size and tilt, an occasional bruised edge and a tiny contact shadow. Gather them into a trailing drift that follows the dancers' path instead of an even scatter.
- Paint each fan as an object: open guards and ribs, a lace or painted silk leaf with a pattern, a tassel, and its own shadow on the marble.

---

## 3. Mansion graveyard: the near foreground and lawn

**Region:** x 0-700, y 600-800, the foreground under the near tomb and the lone ochre stone. The same treatment carries across the right lawn, x 640-1280, y 470-760.

**What it reads as now.** A grey milky film over a dark ground, with no surface under it. The mean saturation there is 8, which makes it effectively grey. The path's near edge (about 440-520, 680-800) is a zig-zag ochre-and-green stripe that reads as a border pattern, not kerb stones. On the right lawn, the ground is a flat orange-brown wash scattered with uniform orange ovals: leaf confetti, all one size and one orientation. Two pale swept lines across it read as smears.

**Values.** This is the pale, milky dark the owner rules out. The foreground's darks are lifted into grey haze instead of a deep umber-black. The lawn sits at a flat mid value (median 47) with nothing darker under the stones except their cast shadows.

**Edges.** None in the foreground. There are no grass blades, roots, stones, sunk graves or leaf edges; the region is the softest in the house. On the lawn, the leaf ovals all have the same soft rim.

**Light.** Moonlight from upper centre does not model the ground. There is no rim on the grass, no lit side on the leaf litter and no cold sheen on damp soil. The two lanterns (925, 375 and 1135, 370) put no warm pool on the ground around them.

**Fix (richer replacement).**
- Paint the foreground as a real churchyard floor. Rough tussock grass in deep green-black with silver moon-lit blade tips, exposed roots, a sunken grave hollow and a few half-buried fallen stones.
- Make the mist richer, not thinner. Layer distinct low wisps, each with a silver lit crest and a transparent gap, so the dark detailed ground shows between them and the black under the tomb stays black.
- Rebuild the path edge as individual kerb stones: rounded, chipped, mossy, with tufts in the joints.
- On the lawn, paint fallen leaves as real oak and elm leaves. Vary their size, curl, colour (ochre, rust, brown, a few still green) and angle, drift them against the stones' bases, and give each a moon-lit edge.
- Put a warm lantern-glow pool on the soil around each lantern, so the warm-against-cold the samples use appears in this room.

---

## Other objects that read as decals, stamps, boxes or smears

- **Crypt.** The open grave's skeleton (820-925, 550-625) reads as a gold glyph or rune decal, not bones lying in a grave. The slab inscription (1150-1260, 600-620) is blocky stamp lettering. The skull pyramid (420-610, 320-500) is one skull stamped about twenty times.
- **Heart.** Both stone statues, the left one (180-260, 120-320) and the right one (995-1040, 190-330), are grey melted silhouettes with no face, hands or drapery folds.
- **Attic.** The hatbox stack (290-470, 440-690) is plain cylinders with blank grey lids and fabric applied as a flat decal; the lids show no rim or band edge.
- **Kennels.**
  - Hay bales (225-575, 450-690) are boxes with a stamped horizontal scribble texture.
  - The stall nameplates on each dog house (about 190-270, 340-352; 1105-1145, 348-358) are blank pale labels.
  - The back stall row is an oval-dotted smear.
- **Kitchens.**
  - The flour sack's "XXX" (965-1015, 440-455) and the crock's "3" (940-960, 540-570) read as stencil decals.
  - The tipped basket (610-785, 525-625) is a cylinder with a stamped weave.
- **Ballroom.** The fans (350-470, 605-625 and 715-820, 525-540) read as grey smears; see the ballroom section.
- **Bathhouse.** The draped bath sheet over the left rack (25-225, 370-470) is a flat grey slab, and the towel stack on the bench (600-690, 415-460) is stacked bars.
- **Pumpkin courtyard.** The four-leaf clover leaves (for example 25-90, 545-570 and 905-975, 395-430) are one green sticker repeated. The pale blue-grey pumpkins (650-740, 590-650; 870-1015, 670-745) read milky beside the orange ones.
- **Sleeping quarters.** The hanging robes (400-440, 170-250; 880-920, 165-255; 1145-1180, 150-280) are white smears with no folds.
- **Passages.** The crates (290-390, 270-380; 1005-1105, 350-440) are plain boxes with an X stamp. The striped vases (5-50, 260-320; 1190-1230, 265-320) carry flat stripe decals.
- **Lampworks.** The coiled rope or ring on the floor (270-350, 680-695) is a flat ellipse.
- **Greenhouse.** The left quarter (0-260, 280-520) is an unlit black void with no bench, pot or glazing bar visible.
- **Study.** The rug (90-1150, 495-660) is a flat graphic pattern with no pile and no wear.

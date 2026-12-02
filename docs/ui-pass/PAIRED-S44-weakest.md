# S44 judge 1: the three weakest rooms in the house

I looked at all 17 empty fight rooms (D:/UILOOP/s22out/S44/rooms, 1280x800) at 1x after studying the four samples. Then I cropped the suspect regions at 2x and 4x and measured floor luminance and saturation. The crops and the two scripts are in D:/UILOOP/s22out/S44w1/.

## Rough order, best to worst

1. **Study / library**: deep, saturated dark (floor sat 0.95, mean L 14). Book walls are rich, and the chair, globe and desk all read clearly. The best room.
2. **Crypt / ossuary**: candlelit stone with a clear focal arch. The skull pyramid and the open graves read well.
3. **Foyer / parlor**: the door frame stages it like a sample board. The runner and the portraits hold up.
4. **Ballroom**: marble, chairs, the gallery and moon windows. The front floor goes busy with petals.
5. **Heart of the House**: a strong axis. The portrait gallery is good, but the candle clusters are flat.
6. **Secret passages**: good perspective and runner. The floor props are sparse.
7. **Attic / observatory**: the rose window and the moon pool are lovely. The rolled rug and the wall targets are weak.
8. **Nursery**: warm and readable, a little busy.
9. **Lampworks**: the hanging lamps are lovely. The crates are repetitive.
10. **Sleeping quarters**: good dark. The beds go muddy in the shadow.
11. **Greenhouse**: atmospheric glass vault. The left floor drops into a black void.
12. **Graveyard**: a strong sky and chapel, but the ground is grey-olive (sat 0.31) and the stones are repeats.
13. **Bathhouse**: busy, cyan-heavy tile; the mosaic is pixel-stepped.
14. **Hedge maze**: the hedges read as clumped broccoli, and the foreground topiary is smeared.
15. **Pumpkin courtyard**: the third weakest (detail below).
16. **Kitchens**: the second weakest.
17. **Kennels**: the weakest.

---

## 1. Kennels: weakest region, the open floor between the doghouses, x 430-1000, y 290-520

**What it reads as now:** a dirty mauve-grey sheet with smudges on it, not a stone or board floor. The flags have no cut edges. Their joints are faint horizontal bands, and dark scalloped "puddle" blots and yellow straw smears float on top like stains on glass. It is the largest single area in the room, right where the fight stands.

**Values:** this is the "pale, milky, grey dark" the owner rules a defect. The region's mean L is about 44-49 at saturation 0.47-0.54. The warm wooden floors in the good rooms run at saturation 0.68-0.95, and their darks go to near-black. Here the shadow sits at a lifted lilac-grey and the whole floor lives in one narrow mid-band. Nothing on it is truly dark, and nothing is truly lit.

**Edges:** none that read as drawn. The flag joints are soft one-to-two-pixel greys with no arris and no shadowed lip. The stain blots have scalloped edges that belong to no material. It is soft and smeared, which is worse than stair-stepped.

**Light:** the lantern at x 535, y 240 and the warm ceiling lamps throw nothing onto this floor. No pool, no falloff and no catch-light on a single joint. The brightest things near it are the straw smears, and they read as paint, not as lit straw.

**Fix (a richer replacement):** repaint this floor as old kennel flagstones under straw:
- large, irregular, dark slate-brown flags with chamfered edges, one arris lit toward the lantern and a hard dark joint line below each;
- a real warm pool of lantern light, about 260 px across, centred under the post at x 540, falling off to a near-black warm umber at the edges and under the bales;
- damp patches painted as darker, glossier stone with a small sharp highlight;
- loose straw lying as drawn individual stalks with their own cast shadows, gathered against the bales and the doghouse sills.

The floor's darkest flags should reach the near-black of the study, and its lit flags should be warm ochre, not lilac.

**Same room, also weak:**
- The hay bales (x 300-580, y 450-690 and x 355-525, y 300-415) are boxes wrapped in a repeated strip texture.
- The scattered straw at the foot (x 200-800, y 650-800) is overbright orange matchsticks on a grey ground.

---

## 2. Kitchens: weakest region, the front floor and the spilled produce, x 280-960, y 540-780

**What it reads as now:** a grey municipal pavement with orange grout lines. Lying on it is a row of potatoes, apples and onions that look cut out and pasted down: flat amber blobs with one soft highlight each. The rolled basket is the only object here that sits.

**Values:** lifted and grey. The floor's mean L is 65 with p5 at 36 (saturation 0.50), so the darkest pixel in the front floor is a mid-grey. This is the most milky dark of any floor in the house; the crypt's stone, for comparison, is at sat 0.77. The produce is all one mid-value orange, so nothing separates the potatoes from the apples or from the floor's grout.

**Edges:** the slabs have soft rounded joints with a smeared orange glow line where a crisp mortar joint should be. The produce has blurred silhouettes with no core shadow and no contact shadow, which is why it reads as stamped. The onions at x 800-940, y 690-730 are three identical brown dots in a row.

**Light:** the hearth (x 610-700, y 240-300) is the room's key, but its light stops at the rug (y ~420). The front third of the floor gets an even, sourceless grey, with no warm raking light from the fire and no long shadows thrown toward the viewer from the crates and crocks.

**Fix (a richer replacement):** repaint the front floor as worn, dark kitchen flags:
- irregular, sooty umber-and-slate stones, hollowed and polished along the path from the hearth, with crisp dark mortar and lit leading arrises;
- a long tongue of hearth-orange light reaching forward across them, raking low so each flag's front edge catches it;
- long warm shadows cast toward the viewer from the crates, basket and crocks.

Repaint the spill as individually modelled produce:
- russet potatoes with eyes and dirt, a lit top, a dark core and a dark contact crescent;
- red-and-gold apples with a sharp specular from the fire;
- onions with papery skins and a varied size and turn.

**Same room, also weak:**
- The big "3" crock (x 895-1005, y 455-595) reads as a label decal.
- So does the flour sack's "V" crest (x 1085-1140, y 400-440).

---

## 3. Pumpkin courtyard: weakest region, the middle of the yard, x 450-900, y 360-700

**What it reads as now:** one pumpkin model stamped many times across a flat ochre plane.
- The jack-o'-lanterns all wear the same face: two triangle eyes, a triangle nose and a curved grin.
- The grey-blue pumpkins are flat, banded plastic.
- Several pumpkins hover. The grey one at x 650-740, y 590-650 has a strip of lit floor between its base and its shadow (checked at 4x).
- The green leaves are identical flat clover cut-outs scattered at regular spacing.

**Values:** the floor in the middle of the yard is one even lit ochre, with hard black crack lines ruled across it (mean L 36, p95 74). It is lit as strongly at its far end as at its near end, so the yard has no depth of value. Every glowing face is the same pale yellow at the same intensity, whether near or far, so the eye has no hierarchy among them.

**Edges:** the crack lines are hard uniform black strokes, like a map overlay. The pumpkin silhouettes carry tiny pale nicks at the end of each rib (visible at 4x), which read as cut-out fringe. The leaves are crisp flat stencils, sharper than anything around them.

**Light:** the moon is top-centre and the lit faces are many candles, yet:
- the floor's light comes from nowhere in particular;
- the lantern faces do not light the stones in front of them, with no orange spill on the ground around a single carved pumpkin;
- the shadows all fall the same way and sit offset from the bases.

**Fix (a richer replacement):** repaint the yard as a pumpkin harvest staged in candle pools:
- each carved pumpkin a hand-cut individual (a gap-tooth grin, a wink, a round-eyed surprise, a crooked moon-eye), with the candle glow on the inner wall of each cut and a warm orange pool on the flags in front, the brighter for the nearer ones;
- the uncarved pumpkins painted as heirloom gourds (warty, ribbed, mottled cream and blue-green, stalks curled and lit) sitting in a dark contact shadow, each with a squashed base;
- the flags as worn courtyard stone that darkens to a cold blue-black under moonlight between the pools, with cracks drawn as broken edges with a lit lip and moss in them;
- the vines as curling tendrils with varied leaves that tie the pumpkins together.

---

## Other things in the house that read as decals, stamps, boxes or smears

- **Graveyard:** the dirt "paths" at x 880-1280, y 520-600 read as wavy brush strokes laid on the grass. The red leaves are one stamp at one size, scattered evenly. The headstone inscriptions (for example x 780-855, y 600-650) are grey bars. The grass (sat 0.31) is grey-olive.
- **Bathhouse:** the mosaic key band (x 120-900, y 640-720) is a stair-stepped 8-bit pixel pattern. The moonbeam column (x 400-490, y 380-720) passes through the duckboard and floor as a pale translucent smear.
- **Hedge maze:** the foreground topiary (x 60-230, y 440-760) is a smeared green cone on a pooled black disc. The hedge walls (x 280-790, y 130-345) are one repeated clump, like broccoli.
- **Attic:** the two square "targets" on the back wall (x 512-555, y 175-225 and x 745-790, y 175-225) read as stamped boxes. The rolled rug (x 630-1220, y 625-740) is a striped cylinder carrying flat diamond decals.
- **Lampworks:** the "LAMPS" stencils and the hazard diamonds on the crates (x 145-240, y 615-650; x 830-925, y 585-610; x 140-190, y 490-545; x 835-885, y 465-510) sit on the boards like stickers, with no ink soak or wear.
- **Heart:** the corner candle trays (x 0-170, y 570-700 and x 1140-1280, y 620-730) are flat white cylinders with no wax drip or melt.
- **Ballroom:** the rose petals (x 160-900, y 520-760) are uniform red flecks. The musicians in the gallery (x 500-800, y 140-160) are tiny silhouette stamps.
- **Study:** the open books on the floor (x 650-775, y 650-705 and x 735-800, y 405-430) are flat cards with no page curl or thickness.
- **Greenhouse:** the floor at x 0-250, y 330-560 falls into a flat black void with no stone, water or plant reading in it.
- **Kennels:** the nameplates over the doghouse doors (for example x 190-265, y 338-352) are pixel-smeared text boxes.

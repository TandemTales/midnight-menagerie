# S46 judge 2: the three weakest rooms

I read the rubric and the four samples, then looked at all 17 empty fight rooms at 1x in reverse alphabetical order. I cropped and zoomed regions into D:/UILOOP/s22out/S46w2/ and took luminance and saturation readings of the candidate regions. Coordinates are at 1280x800.

## Rough order, best to worst

1. study-library: deep layered shelves, two light sources, a gallery with a moonlit window, and a convincing worn plank floor.
2. ballroom-ballroom: marble checker with real reflections, the musicians' gallery, and velvet chairs with buttoned backs.
3. foyer-parlor: a framed proscenium, good wood floor, and a painted portrait wall.
4. heart-heart: the portrait gallery and candle clusters are strong. The runner is a touch flat.
5. nursery-nursery: rich back wall (frieze, shelves of toys, fire). The rocking horses are a little stiff.
6. lampworks-lampworks: hanging lamps and benches read well. The crates are stencilled.
7. pumpkin-courtyard: the sky and mansion are excellent. The floor flags are large and plain.
8. sleeping-dormitory: the window and runner are good. The left-hand beds and washstands go murky.
9. attic-attic: the rafters and rose window are good. The trunks are boxy and the rolled carpet reads as printed.
10. passages-passage: the panelled corridor is good. The crates and books are repeated boxes and cards.
11. kitchens-kitchen: the range and brick wall are good. The foreground flags and jars are flat.
12. hedge-hedge: the hedges have body and the moon is good. The lawn is mower-striped and the topiary is smeared.
13. bathhouse-bathhouse: the window wall is lovely. The tile floor is a flat grid with a stamped mosaic.
14. crypt-catacomb: one sepia value band. The niches hold pale stamped mummies and the open graves are flat cards.
15. graveyard-yard: the sky, chapel and mansion are fine. The whole foreground is pale, grey and stamped.
16. greenhouse-conservatory: the glass house is good above. The floor falls into black void on both flanks.
17. kennels-kennels: the dimmest highlights in the house (p99 L=121), flat cut-out doghouses, and a dead grey aisle floor.

---

## 1. KENNELS: the centre aisle floor, (540,290)-(1000,520)

**What it reads as now.** This is the floor between the feed trough and the back row of doghouses (BOSY, JAKE). It reads as a car park of flat grey-brown rectangles laid in rows: one slab shape, one value, dark seams of equal weight everywhere. A smeared ochre stain sits at about (590-720,375-400), and a loose grey bucket-ring floats at (560-600,370-385). Nothing tells you animals live here.

**Values.** The median L is about 30 and the 95th percentile about 80, with mean RGB (45,33,20). That is a muddy mid-brown with no true dark under the doghouses or the trough, and no lit highlight anywhere on the stone. Every slab carries the same value from (560,300) down to (980,510), so the floor gives no depth cue. The room as a whole has the lowest highlight ceiling in the house (p99 L=121), so the aisle can't be pulled forward by contrast either.

**Edges.** The slab joints are uniform hard dark lines in the same width near and far, which makes them read as a drawn grid rather than stones. The ochre stain is the opposite: a soft smear with no edge at all. Neither a stone nor its stain is drawn.

**Light.** A lantern hangs on the pole at (520-550,215-260) and another at (845-875,90-130). Neither throws a pool onto the aisle. The stone is lit evenly from nowhere, and the doghouses and trough cast no contact shadow onto it.

**Fix (a richer painted replacement).** Paint the aisle as worn kennel flags in a lantern pool:
- Give each flag its own slightly domed, irregular shape and a bevel lit on the lantern side, with a dark, damp undercut joint on the far side.
- Fan a warm oval pool out from under the pole lantern at (535,240) so the nearest flags reach L 110-130 with a waxy sheen. Let it fall off over about 200 px to cool umber shadow at the edges.
- Down the middle, run a darker trodden track: flags polished smoother, with a scatter of paw prints in damp, a few loose straw wisps blown off the drift (thinning from dense at the right to single stalks), and a small iron drain grate with a dark wet ring around it.
- Paint a hard, dark contact shadow under each doghouse lip and under the trough's trestle feet (575-640,600-650 and 900-970,600-650).

That gives the aisle a near-to-far value ramp and one obvious light source.

---

## 2. GREENHOUSE: the floor flanking the fountain, left (0,270)-(300,560) and right (980,280)-(1280,520)

**What it reads as now.** On both sides of the fountain court the floor is gone. Beside the fluted columns the planters, the step-stand at (230-350,480-640) and the fern pots float on a black void. A few dark blue puddle blobs hang in that void with nothing under them, at about (20-60,510-520) and (1040-1150,360-400). The columns themselves (40-130,85-520 and 1135-1260,85-500) read as stripes of red and green fringing rather than stone fluting.

**Values.** The left flank has a median L of 1 and the right a median L of 4. Mean RGB is (23,24,13) and (27,29,18): true black, not lifted. This is the house's worst case of a void floor. Only the lit centre court at (300-900,300-480) has any tile, and that is a single ochre wash (median 17, mean RGB 37,30,13) with the tiles printed into it at one value.

**Edges.** There are no floor edges at all on the flanks: no tile joints, no wall foot, no step. The column fluting is drawn as alternating coloured stripes with a chromatic red/green split along each one, so the column edges look smeared. The planter fronts at (250-460,440-470) and (820-1010,440-465) are flat terracotta rectangles with a hard rim and no curve.

**Light.** The rain-wet glass above is lit by cold moonlight, but none of it reaches the floor. There is no blue sheen on wet tile, no reflection of the glazing bars, and no cast pattern of the iron frame. The one warm lamp at (560,290-440) lights only a disc of the centre.

**Fix (a richer painted replacement).** Paint the whole floor as a wet tiled court under the glass roof:
- Lay a cold, moonlit, blue-green encaustic tile field across both flanks, with the tile joints running in perspective toward the back wall. Keep it dark (L 20-45), but readable, never black.
- Lay the glazing bars' shadow across it as a lattice of slightly darker bands, and puddles that mirror the lit glass in streaks of pale blue, with hard edges where the water meets dry tile.
- Give each column a moulded stone base standing in its own puddle reflection. Paint the fluting as lit ridge and shadowed groove in one stone colour, with moss in the lower grooves.
- Where the warm lamp pool meets the cold moonlit tile, keep a visible warm/cold seam rather than a blend.

---

## 3. GRAVEYARD: the foreground chest tomb and its urn, tomb (0,585)-(335,715), urn (145,505)-(185,585)

**What it reads as now.** It reads as a pale grey-green box, squarely front-on, with two recessed panels each stamped with an identical ring. The lid shows only its front edge; there is no top plane, so the tomb has no depth and the urn behind it looks as though it stands on the path, not on the lid. It is the biggest object on screen and the least painted.

**Values.** The median L is 53, with saturation 13 and mean RGB (55,65,65). It is the palest, greyest, lowest-saturation mass in the house: a milky grey slab in the foreground of a moonlit night scene. The front face carries one even value from left to right, and the moss is a flat green tint laid over the grey with no relief. The urn is the same pale grey with a white streak, and reads as a paper cut-out.

**Edges.** The outline is a clean, hard rectangle on every side, with no chipped arris, no worn corner and no overhang of the lid. The two rings are identical ellipses with a hard dark line and no cast shadow inside the recess, so they read as stamps. The foot ends in a strip of stamped green grass spikes at (0-335,705-715) that is repeated across the scene.

**Light.** The moon is at upper centre (615,95), so the lid's top should catch it and the front should fall into shadow. Instead the front is the brightest face and the tomb casts no shadow onto the flagstones. It doesn't take the path's blue moonlight at all. It looks lit by a flat ambient grey that belongs to no light in the scene.

**Fix (a richer painted replacement).** Paint a weathered chest tomb seen from slightly above:
- A heavy lid slab that overhangs on a moulded lip, with its top plane visible. Catch cold moonlight on that plane (L 120-150, blue-grey) and let the front face drop into shadow (L 35-50, cool green-grey).
- Chip the arrises and carve a sunken inscription panel on each side, with the letters cut and shadowed.
- Make the iron rings rusted, each hanging from its own boss and casting a little shadow into the recess.
- Grow lichen in raised rosettes, gold-green on the lit lid and black-green in the shadow. Run an ivy rope over the right-hand corner and leave a few dead red leaves on the lid.
- Paint a long blue shadow from the tomb across the path toward the lower left.
- Make the urn a carved stone urn standing on the lid itself, its lit shoulder on the moon side, with a dark draped cloth or a crack line to give it form.

---

## Other objects that read as decals, stamps, boxes or smears

- **Kennels:**
  - The doghouse name boards TOBY (175-280,328-352), BESS (1095-1185,335-357) and JAKE (915-965,278-292) read as stuck-on labels.
  - The plank fronts of the green and red doghouses (110-355,245-460 and 990-1250,265-455) read as flat painted cardboard.
  - The water bowls are flat grey ellipse rings: (1015-1090,632-655) and (510-550,627-645).
  - The green feed tub (885-985,318-378) is a flat disc with a bone sticker. A second bone sticker sits on the dog bed (85-135,508-518).
- **Crypt:**
  - The niche mummies read as pale striped loaves stamped into the wall: (0-45,275-300), (0-45,335-360), (235-300,232-248) and (1190-1280,215-240).
  - The skeleton in the open grave (820-925,545-625) is a flat white cut-out on a flat red-brown card.
  - The floor-slab cross (1030-1240,510-640) and the "ANNO" lettering (1080-1280,650-730) read as stencil.
- **Graveyard:**
  - The foreground headstones (440-535,585-720), (775-860,535-660), (905-1000,575-705) and (1040-1130,650-765) are one arch silhouette at four scales, each with a pasted moss strip at its foot.
  - The angel statue (355-405,280-375) is a flat grey cut-out.
- **Bathhouse:**
  - The floor key-pattern mosaic (130-800,630-730) sits on top of the tiles like a pixel stamp rather than being laid in them.
  - The towels on the racks (25-130,405-505 and 850-950,405-505) are flat grey cards with printed stripes.
  - The floor drain (145-210,570-600) is a stamped ring.
- **Kitchens:**
  - The "3" on the crock (895-1005,455-590) and the "XXX" and "W" glyphs on the sacks (965-1030,430-450 and 1090-1150,405-450) read as stencils.
  - The big flour sack (1040-1180,340-520) is a smooth balloon.
  - The foreground flags (420-1000,640-800) are large flat grey cards with an orange rim.
- **Lampworks:** the "LAMPS" stencils (145-245,615-650 and 830-930,580-610), the hazard diamonds (140-190,500-545 and 835-880,465-510), and the drain rings (275-345,680-695 and 955-1025,645-655).
- **Hedge:**
  - The lawn mower-stripes (110-550,350-450) read as a gradient decal.
  - The foreground topiary (70-220,450-750) is a soft green smear, and its shadow (90-210,720-770) is a flat black ellipse stamp.
- **Pumpkin courtyard:**
  - The blue-grey pumpkins (650-740,590-650 and 870-1015,655-745) are smooth, identical plastic.
  - The small green leaf sprigs are one stamp repeated across the floor.
- **Passages:**
  - The far crates (290-380,270-380; 875-930,285-340; 1005-1105,355-440) are identical boxes.
  - The open books (305-410,630-675 and 1125-1230,620-665) are pale flat cards.
- **Dormitory:**
  - The washstand pitchers (45-150,250-300 and 1180-1275,265-310) are pale line-drawn silhouettes on a box.
  - The hanging nightgowns (405-440,170-250 and 880-920,170-255) are pale smeared cut-outs.
- **Study:** the big rug (70-1110,495-665) is a crisp print with no pile, wear or curl, and reads as a decal laid on the boards.
- **Attic:**
  - The rolled carpet (640-1220,625-735) has diamonds that read as printed.
  - The moonlight rosette on the floor (500-745,335-420) reads as a stamped disc rather than light.
- **Greenhouse:** the blue puddle blobs across the floor (e.g. 520-560,455-470 and 1040-1150,360-400) float as flat stamps.
- **Ballroom:** the dropped hand fans (360-470,605-622 and 735-780,522-532) are flat decals on the marble.

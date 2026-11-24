# S34 weakest rooms, second judge

I compared all 17 empty fight rooms (C:/UILOOP/s22/S34f, 1280x800) against the four samples. I viewed every room at 1x, worked in reverse alphabetical order, and cropped or zoomed suspect regions (crops are in C:/UILOOP/s22/S34w2/). Luminance, saturation and edge figures come from PIL over the regions named.

## Rough order, best to worst

1. **study** (library): dense two-storey shelving, a moonlit window, a clear focal rug, warm lamplight. The richest room in the house.
2. **nursery**: animal frieze, toy shelves, a fireplace and rocking horses. Busy in the samples' way.
3. **lampworks**: hanging lamps, benches and crates. Strong candle-against-moon contrast.
4. **sleeping** (dormitory): the runner leads to the moon window, with good cold/warm split. The rocking horse is a little stiff.
5. **kitchens**: brick, the range, copper pans and baskets. Warm and full.
6. **passages**: good panelled recession. The foreground book stacks are stampy.
7. **foyer**: a fine fireplace wall. The right floor goes slightly lavender-grey under the moon.
8. **heart**: a portrait gallery and candelabra. The corner candle clusters are flat.
9. **greenhouse**: the glass vault and ferns read well. The floor is very dark, with puddles as black ovals.
10. **crypt**: arched niches are good. The skull pyramid is a repeated stamp.
11. **bathhouse**: windows and tubs are good. The tile checker is loud and flat in the near half.
12. **hedge**: hedges and path are much improved. The urns and pedestals are flat grey and the near-left topiary reads as tinsel.
13. **attic**: rafters and the oculus are good. The rolled rug and hatbox stack read as primitives.
14. **ballroom**: the back wall and band are rich. The near floor is a giant checker under confetti and smear decals.
15. **kennels**: murky orange throughout. The bales and straw read as textured boxes and a hatched mat.
16. **graveyard**: a sky, chapel and mansion at mainMenu's level over a foreground that is a grey smear.
17. **pumpkin** (courtyard): half the frame is bare giant slabs with floating boxes and decal leaves.

---

## 1. PUMPKIN (Moon Courtyard), the weakest room

**Weakest region: the near courtyard floor and the left bale, x 0-860, y 540-800.** This covers the bale at about (170,575)-(460,700), its shadow at (180,690)-(470,790), and the bare slabs around and right of it.

- **What it reads as now:** a 3D-blockout floor. Five or six flagstones each 250-400 px wide fill the lower third. The bale is a rectangular box with a straw texture wrapped on it. Green pumpkin leaves lie flat on the stone as star-shaped stickers.
- **Values:** the slabs are one mid-brown with an even dirt noise (median L about 25, p95 97). The only value events are diagonal shadow bars that belong to nothing visible. Each glowing jack-o-lantern should throw a warm pool on the stone, but the floor is the same tone beside a lit pumpkin as beside an unlit one. The bale's front face, top and end are nearly the same value, so it has no lit top plane.
- **Edges:** the joints are hard, constant-width single black lines with no bevel, chip, lip or mortar depth. The bale's silhouette is a ruler-straight rectangle. Its shadow begins a slab-width below its base, so it floats. The pumpkins have the same floating contact on the right.
- **Light:** the moon is bright top-right and the pumpkins burn, yet neither light describes the ground. The floor reads as lit by an ambient fill.
- **Fix, as a richer replacement:**
  - Repaint the near courtyard as weathered cobble setts like mainMenu's drive: rounded, individually bevelled stones. Each stone gets a moonlit upper rim, a dark under-lip and moss or soil packed into the joints. Setts shrink with depth so the floor carries scale.
  - Give each lit jack-o-lantern a warm orange pool on the setts that fades into the cold moon tone, so the glow lands somewhere.
  - Trail pumpkin vines between the stones, with curled tendrils and broad lobed leaves. Each leaf gets a lit top edge and a dark underside where it lifts off the ground.
  - Rebuild the bale with a slumped, rounded crown and bristling stalk ends on its cut face. Add twine biting into the bundle and loose straw spilling at its foot, so it sits on the ground with a tight contact shadow.

## 2. GRAVEYARD (Mansion Graveyard)

**Weakest region: the near ground, x 380-1280, y 470-800, worst at x 560-1000, y 560-800.** That stretch is the fog strip between the near headstones, under the harness label.

- **What it reads as now:** a soft grey airbrush smear over flat brown mud. The mud is sprinkled with identical orange dots for leaves and a few faint wavy lines. The headstones sit on it like stickers, each with a ruler-edged strip of green grass glued along its base.
- **Values:** the fog is milky. In x 560-900, y 640-800 the darks lift to p5 L 11 with median 54 and saturation 0.26, against 0.5 to 0.8 elsewhere in the house. This is the pale grey dark the owner ruled a defect. The orange leaf dots are one value and one size, so they read as confetti, not litter.
- **Edges:** the ground has no edges at all: no grass blades, no mound rims, no path ruts, no roots. The fog has no top edge and simply greys everything. Of all 17 rooms this region is closest to the "soft, hazy, smeared" failure, and next to the crisp chapel and mansion above it the softness is plain.
- **Light:** the moon lights the stones from upper-left and their long shadows are right. The ground itself takes no moonlight on its rises and no lantern warmth near the two lit lanterns at (920,375) and (1135,375).
- **Fix, as a richer replacement:**
  - Repaint the near ground as dark, cold-lit turf: individual grass clumps with moon-catching tips, sunken grave mounds in front of each headstone with a lit rim on their crests, and a worn dirt path with ruts and a few roots crossing it.
  - Draw the leaf litter as varied leaves, each with a vein and a light edge, curling and overlapping, and drifting against the headstone bases.
  - Paint the fog as low, defined wisps with a moonlit top edge, lying in the hollows between mounds so it reads as an object, not a filter.
  - Sink each headstone's base into the turf with tufts overlapping its foot, replacing the glued grass strip.

## 3. KENNELS (Kennels and Animal Ward)

**Weakest region: the near-left bales and straw drift, x 180-700, y 440-800.** This takes in the stacked bales at about (225,450)-(580,690) and the straw spread at (180,680)-(700,800), plus the loose tuft at (0,680)-(95,725).

- **What it reads as now:** two textured boxes stacked on an orange hatched doormat. The bales' straw is a repeating comb texture laid on flat faces. The floor straw is a field of short orange strokes with one length, one angle range and one value. It reads as a pattern fill, not a heap.
- **Values:** the whole lower frame sinks into crushed orange-black (median L 18; attic and kennels are the two darkest foregrounds). The bales sit at nearly the same value as the floor behind them. The black under the bales is a flat pool, not a shadow cast by something.
- **Edges:** the bale silhouettes are straight-edged boxes with only a token ragged end. The straw strokes are hard 1 px dashes with no stalks crossing in front of or behind one another. The strokes have no depth order, so the drift has no height.
- **Light:** the lanterns on the back wall and posts never reach the bales. Nothing in the foreground gets a lit top plane or a warm rim, so the nearest objects are the least described in the room.
- **Fix, as a richer replacement:**
  - Repaint each bale with a domed, slumped crown and a cut face of bristling stalk ends in three values, so individual stalks catch lantern light. Add twine biting into the bundle and a warm lit top plane against a cool shadow face.
  - Build the straw drift with real height: a heaped mound whose stalks cross over one another in light, mid and dark. Stray stalks should stand up at the crest and the mound should cast a soft shadow on the boards.
  - Lay a warm lantern pool across the near floor from the post lamp at (535,240) so the bales and the drift take light on their tops.
  - Give the floor itself worn planks or brick with grain and edges, replacing the blotchy orange tile.

---

## Other objects that read as decals, stamps, boxes or smears

- **ballroom, the petals** (about x 330-880, y 550-700): identical red donut rings with dark centres, scattered like stickers.
- **ballroom, the dropped fans** (about (340-470, 600-625) and (715-820, 522-540)): grey-pink smears with no ribs or folds.
- **heart, the corner candle clusters** (x 0-145, y 570-705 and x 1175-1280, y 605-740): flat untextured khaki tubes with white-dot flames, with no drips, wax pooling or glow on the boards.
- **crypt, the skull pyramid** (x 395-635, y 315-545): one skull stamped about 25 times, sitting on a bone course that is a strip of identical beans.
- **pumpkin, the vine leaves** beside every pumpkin across the floor: flat green star stamps.
- **graveyard, the leaf litter** (x 700-1280, y 480-700): orange dots of one size and one value.
- **attic, the rolled rug** (x 665-1240, y 625-735): a flat tube with a spiral stamp on its end and a grey zigzag paper fringe.
- **attic, the hatbox stack** (x 285-470, y 445-685): near-translucent boxes under a straw-hat disc.
- **passages, the book stacks** (x 30-300, y 555-680 and x 850-1110, y 550-670): slabs of identical spine colours with the same stamped label rectangle. The open books beside them are flat cards.
- **study, the open books** on the floor (about (650-775, 652-702) and (360-440, 568-600)): flat cards with no page curl.
- **greenhouse, the puddles** across the floor (x 280-1100, y 330-600): black ovals with no reflection or rim highlight.
- **lampworks, the brass rings** on the benches (about (395-430, 325-365) and (1155-1190, 295-330)): flat yellow O-shapes.
- **hedge, the near-left spiral topiary** (x 65-225, y 440-750): reads as green tinsel on a stick.
- **hedge, the urns** (x 885-1000 and x 1100-1240, y 290-750): flat grey cut-outs whose foliage tops are trimmed level.
- **bathhouse, the towels**: each carries the same red-and-blue stripe stamp.
- **kennels, the loose straw tuft** at (0-95, 680-725): a smudge.

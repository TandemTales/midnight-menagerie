# S36 weakest rooms: judge w1

Rubric read in full; the four samples studied (title, mainMenu, selectCompanion, selectKid). I looked at all 17 empty fight rooms in C:/UILOOP/s22/S36f at 1x, then cropped at 2-3x into C:/UILOOP/s22/S36w1/. Luminance values below are the RGB mean on a 0-255 scale.

## Rough order, best to worst

1. **Graveyard**: the closest to mainMenu.png. Moonlit mansion, chapel, a full value range, and stones with moss and lettering.
2. **Pumpkin courtyard**: a strong silhouette of the house against the moon, and the jack-o'-lanterns carry real candlelight.
3. **Study / library**: dense, specific shelves and a strong wing chair. The rug is a little printed.
4. **Hedge maze**: the flagstone walk and the moon are good. The topiary at front left is a twisted card.
5. **Ballroom**: architecture, musicians' gallery and chairs are good. The petals and fans on the floor are stamps.
6. **Attic**: the observatory window and the trunks read well. The rolled rug in front is a printed tube.
7. **Crypt**: the deep vault and the skull pyramid are strong. The open grave holds a gold glyph, and the near floor is an empty sepia plane.
8. **Nursery**: a lively room and a good frieze. The toy chest and teddy are cards.
9. **Foyer**: the frame and portrait wall are good. The runner is a repeat stamp, and the right floor goes blue-milky.
10. **Kennels**: the doghouses read. Its bales and bowl beds are still flat.
11. **Greenhouse**: the ironwork is rich, but the room is dark and busy. The puddles read as black holes.
12. **Bathhouse**: windows and tubs are good. The tile floor is a flat, saturated teal and blue checkerboard.
13. **Lampworks**: the hanging lamps are good. The bench fronts are stencils (see the decal list).
14. **Passages**: well-lit panelling. The crates are tiny repeated X-boxes and the book stacks are sticker spines.
15. **Sleeping quarters**: the dimmest and softest room in the house (p95 74.7, the lowest edge energy). The toy chest and teddy are cards.
16. **Kitchens**: one red-orange cast over everything (mean saturation 222, the highest of the 17). The centrepiece range is a dark slab.
17. **Heart of the House**: the climax room, and its focal point is a smeared, empty arch. It reuses the Foyer runner and has grey tube candles.

---

## 1. Heart of the House: the hearth arch and mantel at the vanishing point

**Region:** x 560-780, y 190-330 (the arch opening is x 615-700, y 205-315).

**What it reads as now:** a doorway full of fog. The arch is a dark hole that fades into a muddy ochre glow at the bottom, with no fire, no grate and no back wall. The mantel above it is a low-contrast crenellated block that stair-steps into the panelling around it. Every line in the room (runner, floorboards, candle stands) points here, and there is nothing to look at.

**Values:** the arch interior's mean is (55, 41, 22), with a median luminance of 27. It is a soft vertical gradient from 0 to about 120, with no dark accent and no light core. The mantel pier (median 43) and the wall beside it (median 22) sit about one value step apart, so the hearth surround does not separate from the wall. It also falls short in both directions: there is no true black in the firebox and no near-white anywhere, and the brightest pixel in the arch is 165.

**Edges:** the arch rim is soft and haloed. The glow bleeds past it into the piers, and the crenellations are stair-stepped at low contrast. This is the "soft, hazy, smeared" defect the owner ranks worst.

**Light:** the arch is lit as if from inside by a diffuse fog, not from a source. Nothing spills onto the runner or the floor in front of it.

**Fix, as a richer painted replacement:** paint a lit fire inside a real firebox.
- A soot-black brick vault (value about 5-15) with the courses picked out in ember-red only along the bottom third.
- A cast-iron fire basket on two firedogs with brass finials.
- Three logs whose split ends show orange rings around near-white cores (230+).
- Flame tongues cut with hard, stepped edges, not a gradient.
- On the surround, a carved stone mantel: a crisp lit top edge, a 1-2 px dark undercut beneath the shelf, and fluted pilasters. Give it a keystone, perhaps carved with a heart, so it reads as the house's heart.
- A warm fan of firelight laid on the near end of the runner and on the floorboards' edges for about 120 px in front, so the source visibly lights the room.

## 2. Kitchens: the great range on the back wall

**Region:** x 465-855, y 95-320.

**What it reads as now:** a flat black cabinet shaped like a tombstone. It has four blank cream half-moons and two empty square panels as oven doors, with a single glowing grille in the middle. It is the largest object on the back wall, and it reads as a placeholder box.

**Values:** the slab is uniformly about 20 in luminance. The left oven door's median is 18 and its mean is (58, 14, 5), which is a red-brown mud, not an iron black. The only accents are the grille (245) and the four half-moons, which are flat cream with no gradation, so they read as paper cut-outs. The whole room is cast red-orange: its mean is (69, 22, 12) and its saturation is the highest in the house. Even the dark falls into that hue, so iron, brick and wood are all the same red.

**Edges:** the silhouette is clean but has no internal construction. There are no rivets, rails, hinges, hotplates or handles beyond two short bars. The panel seams are a darker brown on dark brown.

**Light:** the grille glows, but the light stops at its frame. The doors, the rail and the floor in front take no firelight, and there is no cold-blue rim from the two moonlit windows on either side.

**Fix, as a richer painted replacement:** paint it as a cast-iron kitchen range with an iron-blue-black body (around 15-25, cooler than the brick so it separates from the red room).
- Two oven doors with embossed scroll panels, brass hinge straps and polished handles that catch specular glints.
- A hotplate row along the top with lids and kettle rings, and a steel rail with towels or a cloth hung over it.
- The four half-moons become glass-fronted warming doors with dark glass, a reflected window glint and a brass bezel.
- The fire grille gets ember gradation (red rim, orange, white core) and throws a hot fan onto the rail, the door bottoms and the hearth tiles at its foot.
- Moonlight from the windows leaves a thin blue edge down both side cheeks.
- A copper kettle and a stock pot on the hotplate give the centrepiece objects to read.

## 3. Sleeping quarters: the toy chest and teddy at front left

**Region:** x 15-335, y 405-615 (the chest is x 115-335, y 410-615; the teddy is x 20-115, y 470-610).

**What it reads as now:** a stage flat. The chest front is a navy card with a printed gold frame, three stars and a crescent. Its "open lid" is a second flat card, and the toys (a ball, a red box with a chevron, a jack-in-the-box face) sit pasted along one strip with no depth inside the chest. The teddy is translucent mud: its arm and leg joints are drawn as circle outlines straight through the body, as if two sprites were layered. It is the nearest prop to the camera in the darkest room in the house.

**Values:** the chest front's median is 17 and its p95 is 60, so it is flat navy with gold print. The front, the side and the lid are all the same value, so there is no form shadow. The teddy's brightest pixel is 72, with no highlight on the muzzle, the eyes or the tummy, and its mean (49, 19, 10) melts into the floorboards behind it.

**Edges:** the chest outline is a clean rectangle with a hairline darker rim and no bevel or corner hardware. The teddy's edge is soft and partly see-through, and the floor grain shows at its belly.

**Light:** the chest is lit from nowhere: the candle on the table at x 45-130 and the window moonlight do not touch it. The teddy casts no contact shadow.

**Fix, as a richer painted replacement:**
- **Chest:** paint it as a wooden chest with real thickness.
  - A painted blue front where the stars and moon are carved and gilt in relief, with lit upper edges and dark lower edges.
  - Brass corner caps and a hasp.
  - A lid propped open on a visible hinge, showing its own inner face lined in faded wallpaper.
  - Inside, a crowd of toys at different depths: a drum with lit rim and cord zigzag, a jack-in-the-box spring out over the lip, a ball half-buried, and a doll's arm hanging out.
  - A warm rim from the bedside candle on its right face and a cool moon edge on the lid top.
  - A dark contact shadow under its feet.
- **Teddy:** paint it as an opaque plush bear seated against the chest's corner.
  - Fur clumps lit on the crown and ears, a glossy bead eye pair with a catchlight, and a stitched muzzle.
  - A ribbon with a lit fold.
  - Its own soft shadow on the boards.

---

## Other objects that read as decals, stamps, boxes or smears

- **Lampworks bench fronts** (x 40-490, y 300-395 and x 845-1245, y 270-355): the hurricane lamps, hammer, tongs and brass ring are flat stencil silhouettes pasted on the bench back panel. There is no shelf for them to stand on and no shadow behind them.
- **Heart candle banks** (x 0-150, y 560-710 and x 1170-1280, y 600-745): grey-olive tubes with white rice-grain flames. They have no wax drips, no flame-lit tops and no glow pool on the floor.
- **Heart runner** (x 230-960, y 330-800): the same ringed-medallion stamp as the Foyer runner. The Sleeping quarters runner uses the same template.
- **Nursery toy chest and teddy** (chest x 1010-1245, y 370-585; teddy x 900-1000, y 435-580): the same card chest, the same toy strip and the same see-through teddy as in the Sleeping quarters.
- **Passages crates** (scattered at x 290-1100, y 250-440): a dozen identical small grey boxes with an X, which read as stamps.
- **Passages book stacks** (x 30-300, y 545-680 and x 850-1110, y 545-670): the spines carry rectangular "label" stickers. The open books are flat cards with no page curl.
- **Ballroom petals** (x 340-880, y 545-700): uniform red rings with a pale outline, like a dotted stamp. The two dropped fans (x 340-480, y 600-625 and x 715-820, y 525-540) are grey smears.
- **Crypt open grave** (x 815-925, y 550-625): the "skeleton" is a gold glyph that reads as a key or sigil. The tilted slab beside it (x 1040-1200, y 515-600) is a flat printed cross. The near floor (x 0-1280, y 600-740) is an empty sepia plane.
- **Attic rolled rug** (x 665-1235, y 628-735): stripes and diamonds printed flat with no roll curvature in the shading. The end spiral is a drawn decal, and the fringe is a zigzag card.
- **Bathhouse near floor** (x 0-1280, y 600-740): saturated teal and navy squares with no grout depth, no wet sheen and no reflections. The drain (x 145-210, y 570-600) is a flat glowing orange disc.
- **Kitchen wall pans** (x 85-150, y 155-195 and x 950-1250, y 155-195): orange discs with no handles, rims or highlights. The chandeliers are white glow blobs.
- **Greenhouse puddles** (for example x 520-560, y 460-472 and x 575-600, y 532-546): black-grey ellipses that read as holes in the floor, not water.
- **Hedge front-left topiary** (x 65-225, y 445-750): a twisted flat green ribbon with a pasted trunk.
- **Kennels dog beds** (x 20-255, y 450-580): a flat pink oval pad with a stamped bone. The trough bowls are flat green ovals.
- **Foyer right floor** (x 760-1225, y 380-640): goes blue-milky and pale. It is the one grey dark in an otherwise warm room.

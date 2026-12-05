# S49 judge 2: the three weakest fight rooms

I read the rubric and the four samples, then all 17 rooms at 1x in reverse alphabetical order. I made 2x crops in D:/UILOOP/s22out/S49w2/ (c0-c9, d0-d5). I also ran a value check on rows 0-740: the 2nd-percentile luminance is 0-2 in every room, so no room has a milky or grey floor of darks. The failures are in edges, objects and light.

## Rough order, best to worst

1. study-library: two storeys of lit shelves, a moon window, a rich rug, and leather that reads as leather.
2. pumpkin-courtyard: the mansion against the moon, a warm lantern wall, and jack-o'-lanterns that glow from inside.
3. sleeping-dormitory: moon window, sconces, beds, runner and rocking horse all staged along one axis.
4. nursery: the animal frieze, the fireplace focus, and the toy chest are all good. The floor is a little red-saturated.
5. graveyard-yard: chapel, moon and mansion make a strong skyline. The foreground mausoleum is plain.
6. crypt-catacomb: deep vault, a skull pyramid as the focus, warm candle pools.
7. lampworks: good hanging-lamp ceiling and moon windows. The foreground crates are generic.
8. hedge: a clear moonlit path. The hedges are lumpy cushions and the lawn is flat stripes.
9. attic: a strong round window, telescope and moon pool. The trunks and hatboxes read as plastic toys.
10. heart: an excellent portrait gallery wall. The floor sides are empty dark wood.
11. ballroom: musicians' balcony and colonnade are good. The gold-and-black chequer floor is loud, and the chairs are clones.
12. foyer-parlor: fine fireplace wall, but the floor is a vast empty plank field with a glare streak.
13. kitchens: warm range focus, but the whole room is cooked in orange and the foreground is a pile of props.
14. greenhouse: good fountain light, but the glass back wall is a flat dark-teal grid, and the planters sit in rows like a shop display.
15. passages: a long, empty corridor of plank floor dotted with bare crates. Little is lit, and little tells you where you are.
16. kennels: a muddy grey yard, scribbled straw, and hay bales like stamped cardboard.
17. bathhouse: a cyan-green tile wash, a floating slat bench, and a pixel-mosaic stamp across the foreground.

## The three weakest

### 1. Bathhouse: foreground floor mosaic and bench, (100,540)-(800,760)

**What it reads as now:** a screen of square game tiles in cyan, teal and blue, with a block-pixel word or border spelled in cream squares across it (130-780, 640-720). It reads like a low-resolution bitmap or QR stamp laid on the floor. The slatted duckboard bench (310-760, 570-660) floats over the tiles with no contact shadow, and its slats are evenly lit orange planks.

**Values:** every tile has the same mid value whether or not it is in the moon shaft. The shaft itself (330-700, 380-760) is a translucent milky blue sheet over the tiles rather than light falling on them. There is no gradation from a wet sheen near the tubs to dry, dark grout at the edges.

**Edges:** every tile edge has the same hard pixel step, and so does every mosaic square, so the floor is busier than the tubs, which are the room's subject. The mosaic lettering is the hardest edge on the screen.

**Light:** the light is cold and fluorescent. Nothing on the floor catches the warm lamp (795, 290) or the tubs' copper, and the bench has no shadow anchoring it.

**Fix (a richer painted replacement):** repaint the floor as a Victorian bath-house floor of small, worn hexagonal or penny tiles in deep bottle-green and ink-blue, with a darker grout that sinks the tiles away from the light. Replace the pixel lettering with a painted mosaic medallion: a wave-and-shell or swan roundel in cream, umber and gold tesserae with irregular stones and a dark keyline, ringed by a gold Greek-key border. Make the floor wet. Put a soft moon-shaft pool with real reflections of the window arches and tub rims, and warm copper glints from the tubs and the lamp, so one patch is lit and the rest falls to near-black. Seat the duckboard on the tiles with a dark contact shadow and its slats lit cooler at the far end, wet and slightly dark at the near end.

### 2. Kennels: foreground straw floor, (0,600)-(900,800)

**What it reads as now:** a grey-black flagstone slab sprayed with hundreds of thin orange line segments, like hair clippings or a particle burst. The hay bales above it (225-575, 450-685) read as cardboard boxes with a repeated wavy "hay" stamp and flat black straps.

**Values:** the straw strands are all one bright orange at the same value, so they sit on top of the floor instead of in it. The slabs underneath are a flat, cold mid-grey with no warm bounce from the lanterns. The bales have one face lit and the rest equally mid. There is no dark core where they meet the ground.

**Edges:** each strand is a crisp one-pixel line with no taper, clump or overlap, so the patch reads as noise. The bales' straw texture has a hard printed edge that repeats on every face.

**Light:** the warm light on the straw comes from nowhere. The nearest lantern is at the back wall, yet the brightest straw is at the bottom of the frame.

**Fix (a richer painted replacement):** paint a real bedding of loose straw. Drifts and clumps with a dark shadowed body, each clump built from tapered golden stalks that catch the light on top and go umber underneath, piled against the bale bases and the trough's legs. Show worn, swept flagstones between the drifts, with warm lantern bounce on their near faces. Repaint the bales as bound hay: tufted, ragged silhouettes with stalks poking out at the corners and along the twine; twine cutting into the mass; and a dark interior where a bale has been broken open. Light the bales from the lantern side (upper right), with a deep shadow where they rest on the straw.

### 3. Passages: the near-left floor and crate field, (0,250)-(420,500), with the matching crates at (1000,265)-(1200,440)

**What it reads as now:** an empty sweep of plank floor under a hallway table, with tiny rectangles stamped with an X-brace placed at random. They read as plain boxes, or as placeholder cubes, more than as crates in a secret passage. The table holds a striped vase and one candle, but nothing on the floor relates to them.

**Values:** the floor is one even rosy-brown value from the wall to the runner. The crates repeat the same mid tan. No pool of light separates foreground from background, so the near-left quarter of the screen is a flat field.

**Edges:** the crates' outlines are crisp cut-out rectangles with no chipped corners, nails or slat gaps visible at 1x. The floor seams are evenly spaced ruled lines that run to the vanishing point with no wear or board ends.

**Light:** the candle on the table (100, 300) lights neither the floor nor the table legs. The lamp posts down the corridor make no pool on the boards, and the far end of the corridor (420-880, 250-330) dissolves into a blue-violet smear.

**Fix (a richer painted replacement):** make this the passage's hiding-place corner. Stack crates against the wainscot as weathered tea chests and steamer cases with stencilled shipping marks, rope handles, iron corners and a canvas dust-sheet half pulled over them. Put a warm candle pool under the hall table, with the table legs and the nearest crate catching rim light and long shadows thrown toward the runner. Paint the boards with real wear, including board ends, nail heads and a pale path worn along the runner's edge. Give each lamp post a warm oval pool on the boards. End the corridor in a lit doorway with a deep, warm-black surround rather than the blue haze.

## Other objects anywhere in the house that read as decals, stamps, boxes or smears

- **Lampworks crates:** "LAMPS" stencils (150-240, 620-645; 830-920, 588-612) and the hazard-diamond labels (140-195, 495-545; 835-875, 465-510) are flat printed decals on clean planks. The coiled-rope discs on the floor (270-350, 680-695; 950-1030, 645-660) read as flat stamped circles.
- **Kennels:** the TOBY, ROSY, BESS and TMC plaques (180-275, 330-352; 600-650, 270-285; 915-965, 280-292; 1095-1185, 336-357) are flat labels. The green water tub (885-985, 320-375) reads as a flat green disc. The back-wall stall vents (40-1220, 150-170) are a row of identical lit ovals.
- **Kitchens:** the "3" on the crock (935-960, 535-565), the "XXX" sack (980-1020, 440-460) and the "ψ" on the flour sack (1095-1130, 410-445) are decal stamps. The rug (390-940, 420-510) is a flat diamond graphic.
- **Passages:** the book-spine labels (40-280, 555-680; 850-1110, 550-665) are tiny black rectangles. The far-left and far-right crates are bare X-brace boxes.
- **Crypt:** the floor inscription slab (1080-1280, 650-730) reads as a smudged stamp. The cross ledger (1020-1280, 510-640) is a flat brown cross on a flat slab.
- **Graveyard:** the foreground mausoleum's ring panels (70-100, 640-670; 225-255, 640-670) are flat circles on a plain box. The mausoleum front (0-330, 585-720) is an untextured grey box.
- **Ballroom:** every chair back is the same quilted stamp (for example 905-1005, 450-550 and 1075-1190, 470-590). The tan chair reads as an unpainted copy of the purple one.
- **Attic:** the hatboxes (285-465, 465-680) and the green and red trunks (0-205, 465-630) read as smooth plastic toy boxes. Their straps and stripes are painted on rather than built.
- **Bathhouse:** the towel stripes (blue and red chevrons, 30-180, 420-560 and 855-990, 420-560) are the same decal on every towel.
- **Foyer:** the blue-white glare streak on the right floor (1050-1230, 420-640) reads as a smear rather than moonlight on varnish.
- **Greenhouse:** the floor puddles (around 520-560, 455-470 and 1060-1100, 370-380) are flat dark ovals. The glass back wall (250-1050, 60-260) is a uniform teal grid with diagonal rain strokes that read as scratches.
- **Hedge:** the hedge walls (280-790, 135-345) are rows of identical rounded cushion blobs. The lawn (0-540, 350-470) is flat mow stripes.

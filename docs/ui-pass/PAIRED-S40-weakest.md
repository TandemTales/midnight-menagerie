# S40: the three weakest rooms (judge w1)

I read the rubric, studied the four samples, then looked at all 17 SURVEY-room captures at 1x, with 2x crops and value/saturation readings where I needed them. The crops are in D:/UILOOP/s22out/S40w1/.

## Rough order, best to worst

1. **Attic.** The rose window, telescope and rafters give a real focal point. Moonlight and candlelight are both present.
2. **Graveyard.** Chapel, mansion and moon are staged like mainMenu.png. The darks are deep.
3. **Library.** The shelf walls are rich and well detailed. The only weak spot is the flat rug.
4. **Ballroom.** The gallery and chairs are good. The checker floor is flat parchment.
5. **Crypt.** Strong mood. The skull pyramid is stamped and the near floor is soft.
6. **Pumpkin courtyard.** Good sky and wall. The pumpkins repeat.
7. **Greenhouse.** The ironwork and ferns are good. The floor is dark but reads.
8. **Nursery.** Rich back wall. The rug and the blocks are weak.
9. **Kennels.** Busy and lit, but the stamped textures show.
10. **Kitchens.** The warm range is good. The near props are drawn in a softer cartoon hand than the rest.
11. **Sleeping quarters.** The window is good. The room is murky and the toy chest is a sticker box.
12. **Lampworks.** Plenty of lamps, but the far end is hazy and the crates are generic.
13. **Heart.** The rug repeats, the statues are blobs, and the furniture behind is see-through.
14. **Hedge.** The sky and path are good. The lawns are grey and the urns are flat cut-outs.
15. **Passages.** One orange-brown value, no focal point, and toy-box crates.
16. **Bathhouse.** A flat tile grid, a pixel mosaic and a milky back wall.
17. **Foyer.** A grey, milky half-floor, ghosted props and a mottled wall. This is the room players see first.

---

## 1. The Forgotten Foyer: the right half of the floor

**Region:** (760, 330) to (1225, 700). This is the boards between the runner's right border and the frame pillar, including the lone green chair at (1095, 425) to (1210, 595).

**What it reads as now.** A sheet of blue-grey fog laid over the floor. The boards are blurred streaks rather than planks, and the chair sits on the haze instead of standing on wood.

**Values.** The darks here are grey, not black. Mean saturation is 111, against 191 on the matching left floor at (100, 420) to (330, 700). Contrast is low: the standard deviation is 17 against 34, and the 95th percentile is 63 against 117. The left floor is warm and lit by the candelabra. The right floor has neither candlelight nor a true dark, so it is a milky mid-grey, which the owner's ruling treats as a defect.

**Edges.** The boards have no sharp joints, nail heads or end-grain breaks. They are soft gradient stripes that smear toward the right pillar. The chair's legs dissolve into the floor with only a vague shadow blob under them.

**Light.** A cold "moonlight" wash has no source in the frame: no window and no shaft, so it reads as a grading error. The runner's blue outer border bleeds into the same cast.

**Fix, as a richer painted replacement.** Paint this half of the floor as the same waxed oak as the left half. Use dark, near-black gaps between boards and staggered butt joints with lighter end grain. Show worn pale paths where feet have crossed toward the cabinet and the right arch. Give a few boards a lifted edge that catches a thin rim of light.

Give the cold light a source. Hang a tall moonlit window, or a moonbeam through the right arch at (885, 175) to (1010, 310), and let it lay one crisp parallelogram of blue-white across three or four boards near the chair. The boards outside that patch should go down to deep umber-black. Plant the chair with four sharp contact shadows and a soft cast shadow pointing away from the beam.

---

## 2. The Bathhouse and Rain Wing: the near tile floor and its mosaic

**Region:** (0, 560) to (1280, 740). The worst part is the cream-on-blue mosaic band at (110, 620) to (910, 730).

**What it reads as now.** A spreadsheet. A uniform grid of identical square tiles in three flat colours (teal, cobalt and cream) runs edge to edge. The mosaic is a crude pixel-font pattern that reads like falling-block game pieces stamped onto the grid. It does not read as laid tesserae.

**Values.** Each tile is one flat value, with a single gradient across the whole floor. There is no per-tile variation and no wet gloss highlight. The cream tiles at value 107 or more are the brightest thing in the lower half, brighter than the lantern's pool, so the eye goes to the floor pattern instead of the bath props. The teal and cobalt are the same value, so the field turns to mush between the grout lines.

**Edges.** Every tile edge is the same hairline. There is no bevel, no dark grout depth, no chipped corner and no missing tile. The mosaic's stair-step outline is the only hard edge in the region, and it is the wrong one.

**Light.** The floor of a rain wing should be wet. Nothing reflects the arched windows, the lamp at (790, 275) to (810, 370) or the copper tubs. The moon shaft at the centre lands as a pale smear rather than a specular streak on wet glaze.

**Fix, as a richer painted replacement.** Paint the floor as glazed ceramic tiles that are each slightly different. Shift value and hue a little from tile to tile, give each one a pillowed bevel with a lit top edge, and sink the grout lines into near-black. Scatter a few cracked or chipped tiles and one or two missing ones showing mortar.

Replace the pixel mosaic with a real Roman wave or Greek-key border. Lay it in small, irregular tesserae of cream, ochre and deep blue, set in a curving band that follows the room's perspective. Then paint the floor wet: long vertical reflections of the three arched windows and the lantern under each light, rippled puddles round the duckboard mat and the bucket feet, and copper reflections under the tubs at (1010, 400) to (1280, 520).

**Also in this room.** The back wall at (640, 110) to (900, 260) is a milky blue-grey fog. It needs painted tiled wainscot and plaster with water stains, lit by a defined moon shaft.

---

## 3. The Secret Passages: the left mid floor and its crates

**Region:** (0, 280) to (560, 500). This covers the left floor run from the near side table back to the far lamp post, with the crate pairs at (290, 300) to (380, 380), (355, 270) to (395, 340) and (0, 380) to (95, 445).

**What it reads as now.** An empty orange-brown slope with small, clean, identical toy boxes dropped on it at random. Each crate has the same X-brace and the same pale pink-tan wood, with no dust and no weight. The far left wall at (130, 150) to (300, 330) falls into an undifferentiated dark with soft vertical smears for pilasters.

**Values.** The whole region sits in one band. Median value is 50, the 5th to 95th percentiles run 13 to 85, and saturation is 186, all in the same red-orange. Nothing is truly dark under the table or crates, and nothing is lit except a broad wash. The crates are the lightest things in the region and come forward like stickers.

**Edges.** The floorboards blur into soft parallel streaks toward the back. The crates have crisp but over-simple silhouettes: plain boxes with an outline stroke and no slat gaps, splinters, nails or rope. The far end of the corridor at (440, 250) to (560, 320) goes hazy.

**Light.** There is no light event. The two lamp posts at (545, 195) to (560, 290) and (780, 150) to (800, 310) throw no pool onto the floor or the crates, and the sconces on the walls light nothing. The room has no light-to-dark rhythm along its length, which is what a corridor needs.

**Fix, as a richer painted replacement.** Make the corridor a sequence of lit pools and dark gaps. Each lamp post and sconce should lay a warm oval of light on the boards, with crisp board joints and visible grain inside the pool. Between pools, the boards drop to deep brown-black.

Replace the toy crates with a few smuggler's stacks. Show weathered crates of different sizes and woods, with slat gaps that read dark, iron corner brackets, stencilled or chalked marks, rope lashing, a tarpaulin half-thrown over one stack, and a lantern or candle stub resting on top. Each stack needs a hard contact shadow and a cast shadow away from the nearest lamp.

Give the far left wall real panelling: raised panels with lit top mouldings and dark recessed fields, and one half-open secret door spilling a thin blade of light across the floor. That gives the corridor the focal point it lacks.

---

## Other objects that read as decals, stamps, boxes or smears

- **Foyer, see-through props.** A ghosted grandfather clock is overlaid on the wall at (440, 215) to (470, 325). A glass cabinet floats transparent in the left arch at (355, 230) to (415, 320). Both read as half-opacity stickers.
- **Foyer, rug medallions.** The flat half-octagon and star medallions on the runner at (500, 590) to (720, 740) are paste-on shapes with no pile, wear or fringe.
- **Heart, statues.** The two shrouded statues at (170, 125) to (260, 315) and (1000, 190) to (1045, 330) are lumpy grey blobs with no carved drapery or face.
- **Heart, see-through furniture.** The grey cabinet at (920, 215) to (980, 345) and the two chairs at (950, 305) to (995, 360) and (1062, 300) to (1130, 365) are see-through wireframes.
- **Heart, urn shrub.** The urn's shrub at (930, 345) to (1070, 395) is a saw-tooth paper crown.
- **Hedge, urns.** All four urns are flat grey cut-outs: left at (15, 285) to (110, 475), and right at (885, 340) to (1000, 555), (1135, 285) to (1225, 455) and (1100, 490) to (1240, 750). Their plant tops are jagged green paper crowns.
- **Hedge, lawn.** The lawn behind the right urns at (780, 330) to (1100, 480) is a grey-teal smear with its dark floor lifted to 16.
- **Nursery, rug.** The alphabet rug at (50, 470) to (1195, 640) has mirrored and upside-down letters and reads as a printed decal.
- **Nursery, blocks.** The alphabet blocks at (340, 440) to (515, 560) and (765, 580) to (925, 680) are grey cubes with stamped letters, washed out against the rug.
- **Sleeping quarters, toy chest.** The chest at (115, 380) to (330, 610) is a flat blue box with sticker stars and moon. The teddy at (20, 470) to (120, 610) is soft-edged and dissolves into the floor.
- **Kitchens, crocks and sacks.** The crock "3" at (895, 455) to (1005, 590), the "XXX" sack, and the sigil sack at (1040, 340) to (1180, 520) carry cartoon decals and have smeared silhouettes.
- **Kitchens, potatoes and baskets.** The potatoes at (420, 575) to (640, 625) are clipped tan blobs. The basket weave at (300, 440) to (475, 580) is a stamped grid.
- **Crypt, ossuary.** The skull pyramid at (400, 320) to (630, 545) is the same skull repeated on a bead rail. The mummies in the side niches, at (0, 280) to (45, 360) and (1195, 210) to (1280, 240), are identical sausages.
- **Lampworks, crates.** The "LAMPS" stencil and the hazard-diamond labels on the crates at (75, 460) to (345, 690) and (730, 430) to (995, 650) read as stamps.
- **Lampworks, floor discs.** The round discs on the floor at (275, 680) to (345, 695) and (950, 645) to (1030, 660) read as stickers.
- **Lampworks, far end.** The far end at (500, 180) to (900, 350) is a soft brown haze.
- **Ballroom, petals.** The rose petals are uniform red ovals scattered like confetti decals across (60, 500) to (1000, 760).
- **Ballroom, fans.** The two fans on the floor at (355, 600) to (480, 625) and (735, 520) to (800, 535) are flat discs.
- **Graveyard, headstones.** The near headstones at (780, 540) to (1130, 765) share one shape and moss stamp. The fallen leaves are uniform orange flecks.
- **Attic, rolled rug.** The rug at (630, 625) to (1220, 740) has diamond decals and fringe drawn as straight flat strokes.
- **Attic, hatbox stack.** The stack at (285, 445) to (470, 685) is made of flat untextured cylinders.
- **Bathhouse, towels.** The towels are the same rectangle with the same stripe on every rack: (25, 405) to (130, 600), (855, 400) to (990, 560) and (1195, 530) to (1280, 610).
- **Library and Passages, open books.** The open books on the floor at (655, 650) to (775, 705), (360, 568) to (440, 600), (305, 630) to (410, 675) and (1125, 620) to (1230, 665) are flat cards with no page curl or thickness.
- **Pumpkin courtyard.** The blue gourds share one model and one value. The clover sprigs are bright green stickers laid flat on the flagstones.
- **Greenhouse.** The puddles on the floor at (330, 340) to (1000, 470) are flat dark-blue blots with no reflection.

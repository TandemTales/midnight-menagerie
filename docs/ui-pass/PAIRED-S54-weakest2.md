# S54 judge 2: the three weakest rooms

I read RUBRIC.md and studied the four samples. Then I looked at all 17 SURVEY-room captures at 1x in reverse alphabetical order (study-library first, attic last). I cropped and zoomed the candidate regions; the crops are in D:/UILOOP/s22out/S54w2/. All coordinates are at 1280x800.

## Rough best-to-worst order (all 17)

1. study-library: deep, lit, many readable objects. The red-gold rug and the leather chair are drawn well.
2. pumpkin-courtyard: varied grins, a moonlit sky, a house that matches mainMenu.png.
3. graveyard-yard: chapel, mansion and moon are strongly staged, and the tomb faces have real moss.
4. nursery-nursery: a rich back wall (frieze, shelves, fireplace) and a strong rug.
5. sleeping-dormitory: good warm/cold split. The moon window and the toy chest read well.
6. crypt-catacomb: real loculi, a skull pyramid and open graves. The near flags are a little flat.
7. kitchens-kitchen: the range, the copper pans and the baskets read; the far floor is good.
8. heart-heart: the portrait gallery and the runner are good. The back-left pedestal reads as a grey box.
9. lampworks-lampworks: busy and lit. The hanging globes are flat discs.
10. attic-attic: good rafters and moon window. The left wall is bare planking with stair-stepped rafter feet.
11. ballroom-ballroom: a strong gallery wall. The middle floor is an empty checker field with no candle reflections.
12. bathhouse-bathhouse: good windows and tubs. The tile floor is one repeating grid, and the cyan is loud.
13. kennels-kennels: the kennels are good. The hay bales and the loose straw read as stamps, and the floor is grey.
14. passages-passage: the side walls are one stepped panel pattern, and the near floor is a soft, empty orange wash.
15. foyer-parlor: the back wall is a blotchy brown smear with blank panels, and the back-left corner is a void.
16. greenhouse-conservatory: the glass is a dark flat grid, and a vast empty brick floor sits under sparse plants.
17. hedge-hedge: the hedges are bubble-texture slabs with ruler edges. The lawn is a stamped tile with flat stripes.

---

## 1. The weakest room: the Withered Hedge Maze (hedge-hedge)

**Weakest region: the far central hedge wall, x 270-795, y 130-345.**

- **What it reads as now:** a rectangular box covered in green bubble-wrap. It has a dead-straight bottom edge at y ~345 and a vertical right end at x ~795. It stands on the lawn like a card set on edge. It does not read as a living hedge.
- **Values:** the face averages L 26 (p10 3, p90 65), with RGB about (26, 34, 17). That is one olive-green blob value repeated across the whole slab. The upper-left lit patch is just the same blobs a little warmer. Nothing deepens into a black-green hollow, and no clipped crown catches the moon in silver-blue. The crown (y 130-160) is a lighter green band pasted along the top.
- **Edges:** every blob has the same size and the same soft rounded rim, so the face has no scale. You cannot tell whether it is 2 m or 20 m away. The base and the right end are ruler-straight with no root shadow, no gap where it meets the ground, and no twigs breaking the silhouette. The top edge is a lumpy line, but the slab under it stays a perfect rectangle.
- **Light:** the lamp at x 312 lifts the blobs nearest it a little, but the hedge throws no pool on the lawn and no warm spill into its own leaves. The moon (upper right) puts no cool rim on the crown, so the moonlit sky and the hedge read as two different scenes.
- **Fix, as a richer painted replacement:**
  - Repaint the slab as clipped yew or box. Give it a clear plane structure: a moonlit top face in cool silver-green, a front face that falls from mid green to black-green at the root, and a 2-3 px darker undercut where the clipped top overhangs the face.
  - Break the face into leaf clusters at three scales: big clumps carry the form, mid sprigs carry the texture, and single-leaf glints of lamp-gold on the near side and moon-silver along the crown.
  - Give it a dark ragged foot where the hedge meets the lawn: a black-green shadow with a few roots and fallen leaves, no ruler line.
  - Cut a real dark hollow (an old gap or arch through the hedge) into the face. Behind it, paint a deeper hedge in cooler, darker green, so the maze has a second plane and the wall stops being a box.
  - Add a few dead brown patches and bare twigs, since this is the *Withered* maze.

**Same room, the next weakest:**
- The dark hedge panel behind the statue (x 790-925, y 185-320) reads as a black rectangle the statue stands in front of.
- The lawn (x 0-480 and 800-1280, y 360-740, mean L 50) is one grass tuft repeated as a stamp over flat mowing stripes.
- The spiral topiary at x 70-220, y 420-700 reads as a twisted paper cone.

---

## 2. The Impossible Greenhouse (greenhouse-conservatory)

**Weakest region: the glass house wall and the empty floor in front of it, x 260-1010, y 40-470.** The glass is y 40-290; the bare brick field is y 300-470.

- **What it reads as now:** a dark wire grid over a blue-grey murk. Under it is a very large, empty orange-brick floor with one lamp post and two thin planters. Nothing about it is *impossible*: it reads as an empty shed at night.
- **Values:** the glass averages L 18 (p90 only 34), with a teal-grey RGB about (13, 22, 20). It is one murky value with diagonal rain streaks and no reflections. The brick field averages L 38 in a flat orange-brown (57, 38, 21). The two planes are flat in opposite ways: the glass is all dark, and the floor is all mid.
- **Edges:** the glazing bars are thin lines of even weight that carry no perspective weight. The ornamental fence at y ~245-270 is a stair-stepped comb. The long floor joints are crisp but all the same, with no wet sheen and no moss in the joints. The two green columns at x 40-130 and 1150-1260 have visible horizontal seams (at y ~205, 305 and 455) that read as stacked boxes.
- **Light:** the one lamp (x 562) casts almost nothing. The moonlight through the panes should rake bar shadows across the floor in cool blue, but it does not. The floor is lit warm from nowhere.
- **Fix, as a richer painted replacement:**
  - Paint the glass as glass. Each pane should carry a faint cool reflection of the room's lamps, beads and runs of rain, condensation fog low down, and through the glass a moonlit night garden: dark tree shapes and a pale moon in one pane.
  - Make the floor a wet, moon-raked conservatory pavement. Lay long blue window-bar shadows across warm lamplit stone, with moss and fern sprouting from the joints and puddles that catch the lamp in a gold streak.
  - Fill the middle ground with impossible growth: a giant night-blooming vine climbing the far bars, a glowing moon-lily bed, and tall palms and tree ferns breaking the upper glass line. The floor plane then becomes the room's centre.
  - Rebuild the columns as one continuous fluted shaft with a vine twisting up it, in place of the stacked segments.

---

## 3. The Forgotten Foyer (foyer-parlor)

**Weakest region: the back wall, from the left corner to the fireplace, x 85-600, y 60-340.** The worst part is x 85-290, y 60-330.

- **What it reads as now:** a sepia photograph smeared with dirt. The left corner (x 85-290) is a near-black void (L 6.6, p90 15) with dust motes, a ghostly grandfather clock and a candelabrum floating in it, and no wall plane at all. From x 290 to 600 the wall is a mottled tan-brown haze. Its moulding panels (x 435-500, y 60-200) are empty outlined boxes. The arch (x 305-400, y 185-315) is filled with a flat cyan-to-black gradient.
- **Values:** the lit wall (x 400-880) averages L 80 with a p10 of 16. The range comes from blotches, not form, because the grunge texture is louder than the architecture. Against the void corner, the lit centre reads as a spotlight on a stage flat. The cyan in the arches is a light source with no cause.
- **Edges:** the room is soft. The grunge smears across the mouldings and the pediments (x 290-420, y 140-175 and 880-1015, y 140-175) are stair-stepped triangles. The panel outlines are 1-2 px dark lines with no raised bevel. Per the standing ruling, this haze is worse than a hard stair-step.
- **Light:** the chandeliers (x 547 and 948) light nothing around them. There is no warm halo on the plaster, no lit edge on the panel mouldings and no shadow under the mantel shelf. The painting above the mantel is the only lit thing, and it is lit flat.
- **Fix, as a richer painted replacement:**
  - Carry the panelled wall all the way into the left corner, as a dim but readable wall. Use dark aubergine-brown damask between raised panels whose top edges catch a thin line of candle-gold. A tall dark window there would let a sliver of cool moonlight define the corner and bring the samples' warm-against-cold palette.
  - Swap the grunge for painted damask wallpaper (the samples' purple damask, in dark wine and gold). It should brighten into a warm bloom around each chandelier and fall back to deep plum at the corners.
  - Paint the panels with real raised mouldings: a lit top bevel and a dark under-shadow. Hang a small framed painting, or a gilt sconce with a lit candle, inside each panel so none is an empty box.
  - Paint each arch as a dark passage beyond: the dim cool start of a corridor with a lit sconce far down, a floor edge and a door frame, in place of the cyan gradient.

---

## Other objects anywhere in the house that read as decals, stamps, boxes or smears

- **Kennels:**
  - The hay bales (x 220-580, y 450-690, and 360-525, y 300-415) read as yellow boxes stamped with wavy lines.
  - The loose straw (x 0-800, y 640-800) reads as orange stroke decals scattered over grey slabs.
  - The green water tub (x 885-985, y 320-375) is a flat green ellipse with a bone sticker.
  - The dog-bed cushion (x 40-250, y 480-560) is a pink checker with a bone decal.
- **Lampworks:** the hanging globes (x ~280-340, y 10-85; 385-435, y 30-85; 855-905, y 50-110; 645-680, y 65-110) are flat orange discs with a mottled texture, with no glass, filament or rim highlight. They read as paper moons.
- **Nursery:** the play balls (x 258-310, y 508-556 and 693-740, y 640-682) are flat quartered discs with no sphere shading. They read as stickers on the rug.
- **Passages:**
  - The flower vases' blooms (x 0-70, y 215-262 and 1175-1255, y 228-265) are flat daisy discs.
  - The near floor at both sides (x 0-330, y 440-740, and 880-1280, y 440-560) is a soft orange wash with faint plank lines: a smear, not boards.
  - The side walls (x 0-500 and 800-1280, y 0-330) are one panel pattern repeated with stair-stepped verticals.
- **Ballroom:** the dropped fans (x 360-470, y 600-625 and 735-780, y 518-535) and the scattered rose petals lie on the tiles as flat stickers without contact shadows. The middle checker field (x 300-960, y 310-450) is an empty grid with moire and no candle reflections.
- **Attic:** the dim square panels on the left wall (x 150-195, y 235-300, and ~255-285, y 230-275) read as tan boxes. The rafter feet (x 70-120, y 140-235, and the row along x 200-370, y 190-245) are stair-stepped grey blocks.
- **Bathhouse:** the tile floor (whole lower half) is one repeating cyan grid. A dark diagonal smear crosses its middle (x 330-900, y 330-420).
- **Graveyard:** the red leaf scatter (x 300-1280, y 450-760) reads as confetti decals. The faint brown path curves (x 880-1280, y 520-600) read as smears.
- **Heart:** the back-left pedestal (x 190-275, y 320-395) is a plain grey box.
- **Greenhouse:** the column shafts (x 40-130 and 1150-1260, y 140-500) are stacked segments with horizontal seams.
- **Hedge:**
  - The dark hedge panel behind the statue (x 790-925, y 185-320) is a black rectangle.
  - The lawn tufts are one repeated stamp.
  - The spiral topiary (x 70-220, y 420-700) reads as a twisted paper cone.
- **Foyer:** the blank moulding panels (x 435-500 and 795-860, y 60-200) are empty outlined boxes. The arch fills (x 305-400 and 900-995, y 180-315) are flat cyan gradients.
- **Crypt:** the floor slab inscription at the bottom right (x 1080-1280, y 650-730) reads as faint, smeared stamped lettering.

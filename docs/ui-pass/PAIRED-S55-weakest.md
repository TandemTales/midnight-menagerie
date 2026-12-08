# S55: the three weakest fight rooms

I read the rubric and the four samples, then looked at all 17 SURVEY-room captures at 1x. I cropped suspect regions at 2x and measured each room's value spread and edge energy, rows 0-740, so the harness label is left out. The crops and scripts are in D:/UILOOP/s22out/S55w1/.

## Rough order, best to worst

1. **Nursery.** Rich and readable. The toys, frieze, fire and rug all hold up.
2. **Foyer.** The parlour reads as a room, with panelled walls and a lit hearth.
3. **Crypt.** Stone and bone read clearly. The light pools from the candles.
4. **Dormitory.** The moon window anchors the room and the beds have detail.
5. **Study.** The book walls are excellent. The mid floor is dark but is still drawn.
6. **Ballroom.** The floor, chairs and candelabra are strong. Its back wall is hazy.
7. **Kitchens.** Warm and full. The range reads a little like a cabinet front.
8. **Pumpkin courtyard.** Clear and lively. The grey-blue gourds look slightly plastic.
9. **Heart.** The portrait gallery and runner are good. The middle on the right is a grey muddle.
10. **Hedge.** The hedges now have clumps. The foreground topiary and lawn are stamped.
11. **Attic.** Good beams and the round moon window. The left wall is empty planks with blank rectangles.
12. **Bathhouse.** The tile floor is good. The towels read as cards and the tubs at the back are a jumble.
13. **Passages.** Good panelling. The floor is a soft, flat orange (edge 7.45), and the book stacks read as boxes.
14. **Lampworks.** The top half is rich. The foreground floor is a soft, empty slab: edge 4.66, values 5-47.
15. **Greenhouse.** The planters in front are good. The back glass is a printed wallpaper.
16. **Graveyard.** The lawn is milky and the stones are cut-outs.
17. **Kennels.** Dark and muddled. Past the doghouses, nothing reads.

## 1. Kennels: the back stall row, x 300-1000, y 150-300

**What it reads as now.** A long brown band of bars laid over pale tan humps. The humps could be straw, sacks or dogs, and each one looks like a cut-out pasted behind the bars. Over the bars sit a row of oval brass plates and a strip of small hanging lamps. The lamp post, the pitchfork and Rosy's roof all overlap this band at once. At game size it is a striped smear, and you cannot tell it is a row of animal stalls.

**Values.** The band runs between dark brown (p10 2.3) and dull ochre (p90 57). There is no real dark inside a stall and no real highlight on a bar, so its depth reads the same as the gates in front. The humps are the lightest thing in it, which pulls them forward and flattens the stalls. The floor below (x 560-1280, y 560-740) is near-black slab, lit only by straw. The room is a dark floor under a muddy band.

**Edges.** The bars are thin, even, hard verticals with no roundness and no cast shadow. The humps have soft, blurred outlines, so hard bars sit over smeared shapes. The Z-braced gate planks (x 780-940, y 220-290) are the only clear drawing in the band.

**Light.** Every stall gets the same flat ochre wash. The hanging lamps (for example x 650, y 100) do not light the stall under them. The one place it works is a pair of red eyes in the dark (x 1050, y 205), and that is the only moment the row reads as animals.

**Richer fix.** Paint each bay as a lit box stall:
- **Back of the stall.** A deep plank back wall, close to black (value about 5).
- **Lamp light.** A warm pool from the lamp above falls on a straw bed. The straw has lit tips and dark gaps between the stalks.
- **Animals.** About every other stall holds a sleeping or watching animal with a moonlit or lamplit rim along its back and one readable head or ear. Where the stall is dark, eyes catch the light, as the red pair already does.
- **Bars.** Round iron, each with a thin specular stripe on the lamp side and a shadow cast across the straw.
- **Gates.** Z-braced planks with lit top edges, a latch and a hinge.
- **Partitions.** Posts between bays that catch light on the near face.

Each bay then has its own value ladder: black back, a mid-value animal, a lit rim, a bright bar line. That turns the band into a row of small lit scenes.

## 2. Graveyard: the lawn, x 560-1280, y 440-740

**What it reads as now.** A grey-green felt with red and orange leaf decals scattered evenly over it. Two pale, worn tracks are smeared across it as soft brown lines (x 880-1280, y 520-600). On it stand four rounded headstones with hard edges, each with a blurred, featureless black shadow behind it. The lawn looks like a sheet the stones were placed on.

**Values.** This is the milky dark the owner rules out. The lawn's darkest tenth is 13.7, its middle 39 and its top tenth 70.7, with saturation 0.45. It has no blacks, and its middle is a pale grey-green. The darkest pixels in the region are the stones' shadows, so the grass reads as fog. The leaves are all the same value and brightness wherever they fall, so none of them sit in shade.

**Edges.** The grass has no tufts and no outline anywhere. It is a soft noise. The leaves are crisp, all at one size and one angle family, which is why they read as stamps. The tracks have no edges at all.

**Light.** The moon is upper middle, but the lawn has no moonlit side and no shaded side. The two warm lanterns on the tomb (x 920 and 1140, y 370) put no warm light on the grass. The headstones are lit evenly from the front, while their shadows fall back and away. That does not match the moon.

**Richer fix.** Paint the lawn as clumped, cold, moonlit turf:
- **Base.** Deep sod, about value 8-15, with the darks between clumps going almost black.
- **Tufts.** Tips lit cool blue-white on the moon side and the side away from it in shadow. The tufts get smaller and tighter toward the back so the ground has depth.
- **Stones.** A dark contact shadow at each base, with grass growing up against it and overlapping the stone.
- **Tracks.** Real worn paths: bare darker soil with two ruts, grass hanging over their edges, and a few flat stones showing through.
- **Leaves.** Clusters of different sizes that catch light only where the turf is lit. Some lie half under tufts, darker and less saturated in the shade.
- **Lantern light.** Each lantern lays a warm ochre pool on the grass in front of the tomb, so the warm-against-cold note of the samples shows up here as well.

## 3. Greenhouse: the back glass wall, x 200-1150, y 60-300

**What it reads as now.** A grid of grey-teal panes with flat, dark, rounded blobs printed on them. The blobs look like mushroom or tree silhouettes, and there are thin curled tendril lines between them. Two pale diagonal light shafts are painted on as stripes. It reads as wallpaper of a garden, not glass with a night garden behind it. The iron-and-brass rail at the foot (x 280-1150, y 245-300) is a line of flat cut-out crenellations.

**Values.** The panes are a uniform mid grey-teal (glass region p50 18, p90 61, saturation 0.48), slightly milky. The blobs are one flat darker value with no inside value at all. All the panes have the same tone, so the wall has no depth and does not read as glass. There is no pane that reflects and no pane you can see through to darkness.

**Edges.** The mullions are good: crisp, thin and gothic. The silhouette blobs have soft, even outlines that are neither sharp foliage nor atmospheric haze, which is the stamped look. The tendrils are single lines of even weight.

**Light.** Moonlight comes from outside, but nothing behind the glass is lit by it, and nothing in the room is reflected in it. The warm lantern (x 562, y 300) and the warm floor leave no trace on the panes.

**Richer fix.** Paint a real night garden pressed against the glass:
- **Foliage.** Palm fronds, tree-fern crowns and monstera leaves outside, each with moonlit cold-blue upper edges and darker undersides, shading from near-black at the foot to silhouette against a lighter sky at the top.
- **Panes.** Each pane its own value. Some fogged with condensation and beaded, some showing a dim warm reflection of the lantern and the brass rail, some clear down to deep night.
- **Mullions.** Lit inner edges and rivets, and a few cracked or mended panes.
- **Shafts.** The two light shafts kept, but as moon coming through specific clear panes, falling as lit trapezoids on the floor.
- **Rail.** Turned balusters with a lit top edge and shadows cast on the floor behind.

## Other objects that read as decals, stamps, boxes or smears

- **Lampworks.** The "LAMPS" stencil on both crates (x 145-240, y 615-640; x 830-920, y 585-610) is a flat print that ignores the planks. The floor in front (x 400-1000, y 560-740) is a soft, empty tiled slab.
- **Attic.** On the left wall, two blank brown rectangles (about x 150-195, y 235-300 and x 245-270, y 240-300) read as pasted labels. The two square targets on the back wall (x 515-555, y 175-225; x 748-790, y 175-225) read as flat posters. The pale cardboard boxes at the back (x 390-470, y 265-330) are untextured blocks.
- **Bathhouse.** The towels on both racks (x 20-225, y 370-600; x 850-990, y 400-560) are flat cards with printed stripes. The tubs at the back (x 640-1280, y 290-390) form one overlapping jumble. The stacked towels on the bench (x 600-690, y 410-460) read as boxes.
- **Passages.** The book stacks (x 30-415, y 560-680; x 850-1230, y 550-670) are stacked boxes with stamped spine labels. The crates halfway down the hall (x 300-400, y 265-380; x 880-1030, y 255-355) are plain boxes. The open books are flat cards.
- **Heart.** The cluster in the middle of the right side (x 920-1200, y 180-370) is a grey smear: statue, grey cupboard, lamp post and chairs all at one value. The back arch (x 610-690, y 200-310) is a soft yellow smear rather than a lit opening.
- **Ballroom.** The lower back wall under the musicians' balcony (x 280-960, y 200-310) is a purple-brown haze. The balcony itself is a flat lit band.
- **Kitchens.** The range (x 465-855, y 100-320) reads as a flat cabinet front. The "XXX" and "3" on the sack and jar are stamped prints.
- **Graveyard.** The chapel (x 150-535, y 30-300) is a flat dark box under a slate texture. The tomb at front left (x 0-335, y 585-710) is a pale slab with two rings stamped on it.
- **Kennels.** The name boards ("TOBY", "BESS", "ROSY") are flat printed signs. The grain in the trough (x 600-980, y 505-530) is a flat strip.
- **Hedge.** The foreground topiary cone (x 60-220, y 420-700) is a heap of identical stamped leaf plates. The lawn on the right (x 980-1280, y 420-760) is a repeat of one stamped tuft.
- **Study.** The open books on the floor (x 735-800, y 400-435; x 650-775, y 650-705) are flat cards.
- **Pumpkin courtyard.** The grey-blue gourds (for example x 675-780, y 445-505; x 645-745, y 590-650) have plastic, one-tone skins.
- **Greenhouse.** The planter troughs (for example x 250-460, y 440-470) are plain terracotta boxes.
- **Foyer.** The two side doorways (x 305-400 and 900-990, y 180-310) are glowing teal voids.

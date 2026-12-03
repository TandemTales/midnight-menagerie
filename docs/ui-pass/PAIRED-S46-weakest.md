# S46 judge 1: the three weakest fight rooms

I read the rubric and the four samples, then looked at all 17 SURVEY-room captures at 1x (1280x800) and cropped the suspect regions at 2-3x. The crops are in D:/UILOOP/s22out/S46w1/. To back the eye, I measured luminance percentiles and a mean-gradient "detail" figure per region with PIL. For scale on that figure: the mainMenu sample's cobbled path scores 20.6 and the graveyard lawn scores 9.7.

## Rough order, best to worst

1. Graveyard: a real painting. Chapel, moon, lit mansion, stones lit and shadowed.
2. Crypt and Ossuary
3. Ballroom
4. Pumpkin courtyard
5. Study and Library
6. Nursery
7. Foyer
8. Heart of the House
9. Attic
10. Kitchens
11. Bathhouse
12. Secret Passages
13. Sleeping Quarters
14. Hedge Maze
15. Kennels
16. Greenhouse
17. Lampworks

## 1. Lampworks (worst): the foreground floor

**Region:** x 340-1280, y 630-800. The worst core is x 480-1040, y 650-770, between and in front of the two crate stacks and the two floor lanterns.

**What it reads as now:** smooth brown linoleum with a few drawn lines. It is the largest empty expanse in front of the fighters, and the softest lit area in the house. Detail is 2.8-3.7 here, against 9-12 for good floors and 20.6 for the sample path.

**Values:** At x 560-1000, y 680-750, the p5/p50/p95 luminance is 6/32/42, so the whole slab sits inside about 36 levels of one mid-dark brown. Nothing on it is a true dark or a true light, and there is no small-scale value anywhere: no chips, no stains with a rim, no grit.

**Edges:** The grout lines are wide, soft, dark bands drawn on top of the slab, not cuts between stones. No flag has a bevel or a broken arris. The crate shadows are soft black ellipses, airbrushed under each box. The only hard edges in the region belong to the props sitting on it.

**Light:** Both floor lanterns, at (395,630) and (1075,600), burn white-hot and throw no pool onto the flags under them, and no shadows from their cage bars. The floor gets a warm wash from the upper right that has nothing to do with them. So the brightest objects in the foreground light nothing, and the floor reads as a backdrop rather than a surface in the room.

**Fix (richer replacement):** Paint it as the worn floor of a working shop: old firebrick and flagstone, each flag with a chipped, bevelled edge lit on the lamp side, and a crisp dark crack of grout between flags. Add glossy paraffin and oil stains with a bright rim where they catch the light, scattered brass filings, trimmed wick ends and a few glass shards that glint. Under each floor lantern, paint a warm pool on the flags that falls off over about a metre, with the lantern cage's bars thrown across it as sharp dark spokes. Then lay one cold moon rhombus from the high arched windows across the far edge of the region, so warm and cold meet on stone the way they do in the samples.

## 2. Greenhouse: the two great columns

**Region:** the left column at x 8-135, y 85-510, and the right column at x 1140-1262, y 85-505.

**What it reads as now:** a misregistered print or a stretched texture. Each shaft is pale grey-green with vertical red and green streaks, as if the flutes had been dragged out of a photo. The capital is a flat cut-out silhouette, and the bands are flat strips.

**Values:** These are the palest large objects in a dark room: p50 39 and p95 132, low saturation, a milky verdigris grey. On the owner's ruling a pale, milky dark is a defect, and these two columns frame the whole stage. There is no core shadow down the shaded side. Light and dark alternate flute by flute as stripes instead of turning the cylinder.

**Edges:** Soft, with red/cyan colour fringes along every flute, which reads as chromatic smear rather than carved stone or cast iron. The capital's scrolls are mushy blobs. The base melts into the planting instead of standing on the floor.

**Light:** Neither side of the shaft faces a light. The fountain lamp and the post lamp put warm gold on everything near them except these columns, and the rain-wet glass behind sends them no cold rim. They read as lit from inside.

**Fix (richer replacement):** Paint them as Victorian cast-iron conservatory columns in deep bottle-green paint, low in value. Make each flute a dark channel with one crisp lit edge on the lamp side and a cold, rain-wet sheen running down the moon side. Give the shafts flaking paint with rust blooming at the collar bands, a foliate capital of crisp acanthus leaves with gilded tips that catch the lamp, and a bolted cast plinth set into the floor with a dark contact shadow. Wind a climbing jasmine or ivy up each column, its leaves lit gold on the lamp side, so the column belongs to the garden.

## 3. Kennels: the near straw and the floor slabs

**Region:** x 0-1280, y 640-800. The worst core is x 380-1000, y 650-800, in front of and beside the near hay bales and the trough.

**What it reads as now:** sparks. At 1x the near straw reads as a shower of bright orange embers or scattered matchsticks thrown over a black-grey floor. It does not read as a bed of straw. The packed mat underneath, the newest work, is too dark and too even to register at 1x; only the bright stalks show.

**Values:** The stalks are near-saturated orange. The ground under them sits at p50 17. Almost nothing sits between, so there is no mid-ochre body joining the stalks into a mass. Every stalk has about the same brightness and width, whether it lies in the open or in the trough's shadow.

**Edges:** Each stalk has a hard bright edge on both sides, which makes it read as emissive rather than as a lit cylinder with a shaded half. The floor slabs have serrated, torn-paper outlines (for example along y ≈ 655 and y ≈ 745), which read as cut-out decals, not worn stone.

**Light:** The stalks ignore the light. The ones inside the trough's and the bales' cast shadows glow as hard as the ones in the lantern's reach, so the drift has no lit side and no shade side, and that is why it reads as fire.

**Fix (richer replacement):** Paint a bedded drift that reads as one mass first. Give it a mid straw-ochre body, palest gold on the crowns that face the lantern and deep umber in the hollows and under the bale edges. Draw individual stalks only on the surface: flattened and bent, each with a lit edge and a shaded underside. Add broken husks and chaff, a few paw prints trodden into the bed, and tufts banked up against the trough legs and the bale feet. Under the drift, replace the torn-paper slabs with old, worn flagstones: rounded worn edges, straw and grime packed into the joints, and a damp darker patch near the water bowls.

## Other objects that read as decals, stamps, boxes or smears

- **Hedge Maze, the lawns** (x 0-440, y 470-760 and x 860-1280, y 380-760): one grass-tuft stamp repeated at the same size and shape throughout, like a tiled sticker sheet.
- **Hedge Maze, the urns** (about (940,325) and (1170,520)): the "planting" is three flat green leaf ovals sitting on the rim. The pedestals under them are plain boxes.
- **Hedge Maze, the topiary** (x 65-225, y 445-750): a soft, smeared green spiral with no leaf edges.
- **Hedge Maze, the back hedge** (x 280-790, y 135-345): one bubble-clump texture with no deep holes or branches showing through.
- **Lampworks, the hanging globe lamps** (about (320,35), (410,55) and (880,80)): flat orange discs with no glass, filament or rim.
- **Lampworks, flasks on the crate tops** (x 100-260, y 440-475 and x 770-930, y 405-445): flat translucent circles.
- **Lampworks, round coil decals on the floor** (about (310,688) and (990,650)).
- **Greenhouse, centre floor** (x 330-900, y 330-470): flat blue-black puddle blobs scattered over the paving.
- **Greenhouse, foreground railing** (x 0-1280, y 720-790): flat green stroke lines instead of turned balusters.
- **Kennels, the hay bales** (x 225-575, y 450-690 and x 355-525, y 300-415): boxes with one striped texture stamped on every face.
- **Pumpkin courtyard, the hay bale** (x 170-455, y 580-700): its wood-grain texture makes it read as a sawn log, not straw.
- **Secret Passages, the crates** (x 290-390, y 270-380; x 1005-1105, y 355-440; x 875-930, y 285-340): the same crate repeated as plain boxes.
- **Secret Passages, the corridor end** (x 520-830, y 275-305): the far floor is a flat blue-violet rectangle where the runner just stops.
- **Heart of the House, the back floor band** (x 0-1280, y 320-400): a black void where wall meets floor.
- **Heart of the House, the far doorway** (x 610-690, y 205-315): a misted smear.
- **Kitchens, foreground flags** (x 440-800, y 650-760): pale, smooth, milky grey-beige slabs with no grit.
- **Kitchens, copper pans on the walls** (y 160-200 on both sides): flat orange discs.
- **Sleeping Quarters, bed quilts** (x 130-460, y 250-380 and x 870-1280, y 250-390): flat patchwork triangles with no folds or sag.
- **Sleeping Quarters, washstands and ewers** (about x 45-150, y 250-300 and x 1180-1280, y 270-310): flat cut-outs.
- **Sleeping Quarters, the toy chest's toys** (x 120-330, y 400-500): flat stickers.
- **Attic, the moon rosette on the floor** (x 500-745, y 335-420): reads as a stencilled decal rather than light falling on boards.
- **Attic, the hat-box stack** (x 290-470, y 445-685): plain boxy cylinders.
- **Ballroom, fans dropped on the floor** (x 360-470, y 600-620 and x 735-785, y 522-535): flat decals.
- **Study, open books on the floor** (x 650-775, y 652-702 and x 733-800, y 403-432): flat cards.

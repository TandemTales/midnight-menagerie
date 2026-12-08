SURVEY-room-hedge-gate: B by 1 -- the far hedge walls seen through the iron arch: B's clumps catch a lit rim on their lower and lamp-side edges and sit in clearer tiers, so the wall has more relief than A's rounder, flatter bubbles.
SURVEY-room-hedge-walk: A by 1 -- the long back hedge: A's leaf clumps carry bright rim edges and a warm pool of lamp light toward the right, and its crown overhangs the face in a broken, scalloped line; B's face is darker and more uniform and its crown edge runs nearly straight.
SURVEY-room-hedge-hedge: A by 1 -- the lamp-lit back hedge wall: A's clumps have crisper lit edges and deeper gaps between them, and its pale crown spills down into the face, while B's same wall reads softer and flatter (region edge energy 16.9 vs 15.1).

### PATTERN
Every pair differs only on the far hedge walls (about 15-25k pixels, all in the band y 0-360). The floors, path, benches, urns, statues, lamps, gate piers and sky are pixel-identical, and so is everything else in frame. The better version in each pair is the one whose hedge face is built from leaf clumps that catch a lit rim, with dark gaps behind them and a crown that breaks over the face. The worse version paints the same clumps with less modelling, so the wall goes flat and a little soft. Even in the better versions, three things most need doing next to get closer to the samples. (1) The clumps are one size and one shape across the whole wall, so it reads as fish scales or cobbles more than foliage; vary the clump scale and break the silhouette with real leaf edges. (2) The hedge face falls to near-black away from the lamps (p10 is about 4 in every crop). It needs a low moonlit fill so the mass keeps its form, without going milky. (3) The base of every hedge stops dead in a dark seam on the lawn; it needs a contact shadow and a few roots or fallen leaves where it meets the grass.

## Per-region notes

**SURVEY-room-hedge-gate** (diff box x 360-1040, y 0-280)
- Centre-left far hedge block (x 480-710, y 120-270): B better. Its clumps are flatter and stacked in rows, and their lower edges catch light, so the block has depth. A's are rounder, evenly lit bubbles. Wrong with B: the rims are near pixel-width and stair-step a little; the lower half still sinks to near-black.
- Right far hedge block, behind the wisp light (x 790-1000, y 120-270): B marginally better on the same grounds (more structure, darker gaps). Wrong with B: the face away from the wisp is almost uniform dark green, with little form.
- Left far hedge behind the lamp post and statue (x 360-480, y 60-240): too close to call; B is fractionally more structured. Both are dim and muddy, olive on black.
- Hedge crowns and distant cypress tips seen through the iron arch (y 20-130): B is slightly brighter at the leaf edges; in both the scroll ironwork in front still reads cleanly. The difference is negligible.
- The doorway gap between the hedge blocks (x 700-790): unchanged except for its edges.

**SURVEY-room-hedge-walk** (diff box x 440-1040, y 0-240)
- Long back hedge face (x 480-890, y 50-215): A better. It has lit rim edges, warmer modelling toward the right-hand lamp, and more clump-to-clump contrast (region mean 27.1 vs 25.7, edge 13.5 vs 11.9). Wrong with A: the clumps are uniform in size and read like scales; the warm rims on the right are close to aliased speckle at 1280x800; the left third of the face is still near-black.
- Back hedge crown (y 30-70): A better. Its crown is scalloped and overhangs the face, while B's is almost a straight ruled edge. Wrong with A: the crown is a lighter, cooler green than the face, so it reads a little like a separate cap laid on top.
- Right far hedge behind the statue and topiaries (x 890-1040): no visible winner. Both are dark, low-detail masses.

**SURVEY-room-hedge-hedge** (diff box x 240-960, y 120-360)
- Lamp-lit left half of the back hedge (x 290-560, y 140-340): A better. Its clumps have crisper lit edges and deeper dark gaps, and the lamp's warm light models them. B's are softer and flatter in the same light. Wrong with A: the clump pattern is a repeating cobble texture, and the lamp-lit patch is olive-brown rather than leafy.
- Right half of the back hedge, toward the statue (x 560-800, y 130-340): A better. It has more lit edges on the lower clumps, and its pale crown cascades into the face, where B keeps a clean band. Wrong with A: the upper middle of the face falls to a featureless dark patch.
- Crown along the top (y 130-170): A slightly better, with a more broken silhouette. Both crowns are a cooler, paler green than the face.
- Far hedge behind the statue (x 800-960): marginal; A has a touch more edge light. Both are near-black.

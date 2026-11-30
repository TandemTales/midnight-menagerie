# P121 -- judge 2

Each pair differs only in the floor puddles; the rest of every frame is pixel-identical (palm diff bbox 80,316-1279,799; conservatory 0,315-1279,784, all puddle pixels).

greenhouse-palm: A by 1 -- A's puddles reflect the glass roof's ribs and the lamp, and the far aisle becomes a wet sheet; B's are flat dark blobs with a hairline pale outline that read like stickers or holes.
greenhouse-overgrown: A by 1 -- A's puddles carry floating leaves and a lamp reflection, so they read as water, where B's are smooth grey-brown ovals; A loses some margin to a white block artifact at the foot.
greenhouse-orangery: A by 1 -- A's far aisle is a wet sheet with the two lamps reflected in it; B draws that aisle as an empty hairline outline; A's mid puddle has an odd shape.
greenhouse-greenhouse: A by 2 -- in the dark half B's puddles are just chalk-line loops (585-790,555-625; 1105-1185,670-688), while A's far puddle reflects the arched window mullions with lit wavy lines.
greenhouse-conservatory: B by 1 -- B's puddle beside the fountain (730-800,580-600) is a pale reflective sheet where A's is an outline ring; at this distance the mid-floor puddles nearly tie.

## Group 1: the puddles of water on the floor

| room | pref | margin | reason |
|---|---|---|---|
| greenhouse-palm | A | 1 | A's water shows roof ribs and the lamp; B's is a flat dark fill inside a uniform pale hairline |
| greenhouse-overgrown | A | 1 | A has floating leaves and reflections; B's are smooth flat discs; A has a white chip artifact |
| greenhouse-orangery | A | 1 | A's far aisle reflects both lamps as wet stone; B's is an outline loop with nothing in it |
| greenhouse-greenhouse | A | 2 | B's puddles in the shadow are only outline loops (target rings); A's reflect the window arches |
| greenhouse-conservatory | B | 1 | B's near-fountain puddle is a reflective sheet; A's is an empty ring; mid-floor puddles roughly equal |

In neither version does the stone darken around a puddle into a wet margin; every puddle sits on dry-coloured stone with a hard edge.

### PATTERN
The better puddles show something IN the water: the glass roof's ribs, the window arches, the lamps, floating leaves. That makes them read as water and not as shapes cut out of the floor. The worse ones are smooth ovals and blobs, each drawn with the same thin pale outline and filled with a flat darker tone. In shadow they shrink to bare rings. What the better (ragged, reflective) version needs next: (1) shorelines that are lobed and rounded instead of torn-paper spikes, with no stray slivers floating off them; (2) a darker, soaked band of stone round each puddle, so the edge blends into the floor instead of being a hard cut; (3) lamp reflections that ripple and fade, not solid gold bars that read as posts, plus a water body no lighter than the stone around it.

## Per-object notes

Ragged/reflective style (A in palm, overgrown, orangery, greenhouse; B in conservatory):
- palm A: near puddle (900-1280, 640-800) has a torn-paper edge, with spiky flares on its left side at about (900-940, 690-750). Its body is a pale grey-blue sheet, lighter than the floor: puddle about 35 luminance against floor about 28 at (480-540, 630-680), which is close to milky.
- palm A: mid puddle (462-558, 625-710) is spiky, and detached slivers float off it at about (466, 602) and (548, 592), with another at about (700, 567).
- palm A: the lamp reflection at (488-496, 420-442) is a hard-edged solid gold bar.
- overgrown A: an opaque white rectangular block at (811-834, 744-777), with a white X-shaped chip above it at (812-828, 724-734) and dark shards trailing at (835-857, 742-757), all on the near puddle by the room label. This is the worst defect in the set.
- overgrown A: the lantern reflection at (720-730, 430-470) is a stiff pale-gold bar on the floor that reads as a stick or post.
- overgrown A: the left puddle (330-460, 570-640) is good, with floating orange leaves and a reflected rib. Small slivers sit detached to its left at about (150-205, 615-625).
- orangery A: the mid puddle (425-522, 612-700) is shaped like a bird or plane silhouette, with arms sticking out and a nub on top.
- orangery A: the lamp reflections at (480-490, 385-445) and (604-610, 395-420) are solid vertical bars with no ripple.
- greenhouse A: the near puddle in shadow (580-790, 550-640) is only a broken, dashed pale rim with crumbs off its lower-left at about (590-640, 600-640). It reads as noise.
- greenhouse A: the far puddle (400-890, 420-460) is the best puddle in the set, reflecting the arched mullions with lit wavy lines.
- conservatory B: the mid-floor puddles, e.g. (420-440, 355-365) and (520-560, 460-470), are faint grey smudges with no edge light and barely read as water.

Outline-oval style (B in palm, overgrown, orangery, greenhouse; A in conservatory):
- Every puddle has the same uniform pale hairline stroke all the way round, a vector-sticker look. Examples: palm B (300-420, 545-570), (460-548, 620-692), (775-898, 548-560); orangery B (275-398, 545-572), (428-515, 622-693).
- palm B / orangery B: the near puddle (870-1258, 650-800) is a boomerang blob that runs off the bottom of the frame. Its flat dark fill shows only the tile joints through it.
- overgrown B: the near puddle (688-822, 690-760) is a flat grey-brown elliptical disc that reads as a shadow or a hole.
- overgrown B: the left blob (330-450, 570-690) is a large smooth shape with no reflection.
- greenhouse B: in the shadowed half the puddles are outline-only loops (585-790, 555-625) and (1105-1185, 670-688), like chalk rings on a black floor.
- conservatory A: the puddle beside the fountain (730-800, 585-600) is an empty outline ring. The mid-floor ovals (450-475, 395-405) and (520-560, 462-472) at least read clearly, as dark pools with a lit rim.

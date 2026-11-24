# P108b -- judge 2

Order judged: pipes, pool, steam, bathhouse (B viewed before A in each). Each pair was judged at 1x first, then from crops in `C:/UILOOP/s22/P108b/_work2`. A pixel diff confirms that only the drain and the duckboard mat change. The same two builds appear throughout, with the labels swapped in the last pair:
- **Grate build**: pipes A, pool A, steam A, bathhouse B. Round drain with a raised rim, an inner wall and a crossed grate sunk inside it. The mat has lengthwise grain streaks, and its boards vary in value. No feet show under the ends.
- **Spoke build**: pipes B, pool B, steam B, bathhouse A. Flat orange disc with about a dozen radial slots. The mat's boards are an even value with only fine noise. Small feet show under the ends of the mat.

pipes: A by 2 -- the large, well-lit drain is a raised rim with a grate sunk into a recess, so it reads as a drain over a hole; B's flat disc with radial slots reads as a wagon wheel or an orange slice. A's grained boards also read as wood, where B's read as even brown planks.
pool: A by 1 -- A's lit drain still reads as a grate in a ring and B's as a spoked wheel, though B gets some back because the feet under its mat ends stand it on the floor.
steam: A by 1 -- the drain sits in deep shadow, where A's still shows a rim and a recessed grate and B's shows a dim cartwheel; A's mat grain reads as wood slightly better than B's even boards, despite B's one visible foot.
bathhouse: B by 1 -- under the lamp, A's spoked disc beside the bucket stands out as an orange wheel, while B's half-hidden drain reads as a gold grate with a rim; B's grained mat beats A's flat one, though only A shows feet.

### PATTERN
The better version draws each floor object as a thing with depth and material. The drain has a lit rim, an inner wall and a dark recess, and the boards carry grain and uneven value. The worse version draws flat decals: a slotted disc, and evenly coloured planks. The spoke build does one thing better: its mat has feet. Next steps for the better version, toward the samples:
1. Feet or a cast shadow under the mat ends, so it stands on the tiles instead of lying pasted on them.
2. A darker, clearly readable hole under the grate at the low eye, where the grate reduces to 3x2 bright rectangles.
3. Warmer, painted wear on the mat: a paler worn path across the middle boards, and darker wet ends.

## Per-object notes

**Drain, grate build (pipes A, pool A, steam A, bathhouse B)**
- At 1x it reads as a drain over a hole in all four rooms. The lit outer rim and the shaded inner wall make a recess, and the crossed bars sit below the rim.
- What else it might read as: in pipes, a lattice pie top or a waffle. At the lowest eye (pool) the grate becomes about 3x2 bright cells, which could read as a small window grille. The hole under the bars is only slightly darker than the bars' surroundings. It needs a true near-black void.
- Fringe: in pipes the left outer rim has 7 deep rust pixels, around (92,20,7). They read as rim shadow, not a hot fringe. In bathhouse, a few red pixels sit at the drain's cut edges beside the towel-rack pole. The spoke build has them at the same place, so they are a shared occlusion edge and not this version's flaw.

**Drain, spoke build (pipes B, pool B, steam B, bathhouse A)**
- At 1x it does not read as a drain over a hole. It is a flat orange ellipse with dark radial slots, no rim height and no recess.
- What else it reads as: a wagon or cart wheel lying flat, an orange slice, a sun emblem, or a painted floor medallion. Under the bathhouse lamp it is the brightest small thing on the near-left floor and pulls the eye as a wheel. Radial shower drains do exist, but nothing here says "hole".
- Fringe: none of its own. It shares the bathhouse occlusion-edge red pixels.

**Mat, grate build**
- Reads as wooden boards. Lengthwise grain streaks and value shifts board to board and along each board, with a paler worn patch at centre-right in pipes. At the low eyes (pool, steam) it reads as boards more than stripes, but only just, because the top-edge highlights are fairly regular.
- Shimmer: the grain runs along the boards and is low-frequency. Static captures show no hatching. The board-edge highlights are a regular 4-5 px rhythm at the pool eye, and that rhythm could crawl under camera motion.
- Flaw: no feet visible under either end in any room, so the mat lies flat on the tiles with no shadow gap and looks pasted on, most of all in pool and bathhouse.

**Mat, spoke build**
- Reads closer to flat stripes. Each board is one even orange-brown with fine noise and almost no figure. In pipes a darker smudge mid-mat could be wear or shadow, and it is the only variation.
- Its strength: small foot blocks show under the front-left and right ends in pipes, pool, steam and bathhouse, which ground the mat.
- Flaw: at the pool eye the feet sit below the front board with a black gap between them and the mat. They read as loose offcuts or stray slats more than as battens holding the mat up.
- Shimmer: no fine parallel lines beyond the board gaps themselves, and no fringe pixels (one stray dark-red pixel at (154,454) in pool B, on the drain edge).

**New flaws**
- Grate build: lost the mat's feet. Its grate hole is not dark enough at the lowest eye.
- Spoke build: the drain reads as a wheel or emblem and not as a drain. Its mat boards are flat stripes. Its feet look detached at the low eye.

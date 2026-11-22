# P93 -- judge 2 (rooms, blind paired)

greenhouse-palm: A by 1 -- the slender iron columns of the far glazing stand whole in front of the dwarf wall's lit coping in A, where in B the coping band is drawn straight across every column foot so each one reads as crossed out by a rail.
crypt-chapel: A by 1 -- the red altar frontal stays clean in A with the lit plinth course running behind it, where in B that plinth light is laid across the altar's frontal and its dark ends and washes the lower half of the cloth and the gold fringe about 40% brighter.

### PATTERN
These two pairs differ only in one thing: whether the new lit line at the foot of the far wall is set BEHIND the objects standing against the wall or painted OVER them. In both rooms the better version (A) puts the line behind them, so the altar and the iron columns read as solid things in front of the wall. In B the line runs through them like a glaze on top of the picture. At 1x the difference is small (a few hundred pixels in the greenhouse, about 2,000 in the crypt), so both margins are 1. Next steps, in order: (1) give each object that touches the line a contact cue where the two meet (a thin shadow or occlusion edge on the wall just beside the altar's ends and each column's foot), so the line visibly passes behind the object rather than just stopping at it; (2) in the crypt, the altar's dark ends are a near-black vertical sliver about 2 px wide (luminance about 5 out of 255) between the lit line and the red cloth, so model the ends as lit stone or wood instead of a void; (3) in the greenhouse, the coping is barely visible at 1x behind the planters, so it needs a little more painted stone (a top edge, chips, moss) to count as an object, not just a stripe.

## Per-object notes

**Greenhouse (palm)**
- Iron columns of the back glazing (7 feet at x about 352, 466, 522, 580, 694, 808 and 1038, y about 305-316): the only differing region. In A each column runs down unbroken past the coping, and the coping stops cleanly at both sides of the column with no gap and no dark sliver (checked at 10x on the 694 and 808 feet). In B the coping band, plus some added light, crosses each column and makes a "+" of light, so the column looks as if it stands behind a rail, or the rail looks painted on the glass. The column's glint below the line is also a little brighter in B.
- Coping and dwarf wall line itself: identical elsewhere. It is continuous across the back and reads as a faint warm stripe. At 1x it hides behind the planters, so most of the run shows only through the gap between the two planter beds.
- Cloches, lamps, planters, potting bench, puddles: identical in A and B.

**Crypt (chapel)**
- Altar with red frontal (x about 592-724, y about 303-320): the deciding object. In A the lit plinth course (y about 304-306) runs up to the altar's ends and stops, so the altar stands in front of the wall. In B the course continues as a band across the frontal at the same height, and the whole lower frontal and its gold fringe (y 304-320) are lifted from about 100 to about 140 luminance on the fringe, which flattens the cloth's fold shading and makes the altar look glazed over.
- Altar ends: in both builds a dark column about 6-7 px wide sits between the plinth line and the red cloth on each side. In A its core is near-black (about 5 luminance), a hard black sliver at 3x. In B the crossing light lifts it to about 30, which hides the sliver but only because the line runs across the object. Neither version gives the altar's ends a modelled face.
- Plinth course right of the altar: identical in A and B. It is slightly patchier than the left run, with a darker post at x about 732, and it passes correctly behind the lectern stand's pole at x about 805.
- Sarcophagi, gravestone, open grave, skulls and candles, wall tablets and urns: identical in A and B.

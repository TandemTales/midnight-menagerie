# P92 judge 1 -- rooms, paired A/B

Method: looked at the four samples, then each pair whole at 1x, then a pixel diff to find where A and B differ (in every pair the change is a band about y 285-375, the back of the floor where it meets the far wall), then 3x crops (and 8x on palm) of that band. No other region differs beyond particles.

ballroom-ballroom: B by 1 -- the checkerboard now runs back to a lit skirting at the far wall's foot where A leaves a black band between the last tiles and the wall arcade.
ballroom-mirror: B by 1 -- the gold wall-foot moulding is one continuous line following the room's angle (A has broken dashes over a dark void), and the herringbone floor reaches it, with the back chairs standing in front of it.
ballroom-suite: B by 2 -- under the stage the checker floor reaches a skirting at the wall, where A has a black gap and a thin bright streak floating in it.
crypt-catacomb: B by 1 -- the flags run to a warm base course at the foot of the niche wall while the doorway stays dark; A has a black strip there.
crypt-chapel: B by 1 -- a plinth at the wall foot either side of the red altar and lit flags up to it; A's floor goes dark just short of the wall.
crypt-ossuary: B by 1 -- a faint base course under the skull wall and a little floor light up to it; the smallest change of the set, visible mostly at 3x.
greenhouse-conservatory: B by 2 -- the mossy tile floor now runs back past the lamp post to a sill at the glass wall's foot, where A had a large black void behind the planters (the biggest change, plain at 1x).
greenhouse-palm: A by 1 -- B's new line is a pale grey-beige streak laid ACROSS the iron columns about 9 px above their feet (the columns continue below it), so it reads as a stripe over the wall, not a skirting, and the floor behind it barely brightens.
greenhouse-vine: B by 1 -- the brick wall now stands on a lit coping with mossy tiles in front on the right, where A's wall dropped straight into dark wet floor.

### PATTERN
The better versions close the dark gap at the back of the floor. The floor keeps its texture (checker, herringbone, flags, mossy tile) right up to the wall, and a skirting, base course or coping sits on the real line where wall meets floor. Depth survives in every B: luminance still climbs from the back rows to the middle floor. The one loss is palm, where the new line is pale, untextured and drawn over the columns instead of behind them. What the better versions most need next: (1) the skirting/coping should be MODELLED, with a lit top and a shadowed face and real thickness, because at 1x several of them are still a single-pixel line; (2) props and columns standing at the wall foot need contact, so their feet sit on or in front of the skirting, never under it; (3) the back floor rows need the same painted wear and grain as the middle floor, so the strip just in front of the skirting doesn't go flat or dip darker than the rows ahead of it (conservatory and suite still show a dark dip a few rows in front of the wall).

## Per-object notes

- ballroom-ballroom, far wall foot behind the dance floor (x 300-950, y ~315): better. The checker rows now reach a thin warm skirting. The left and right columns' plinths are unchanged.
- ballroom-mirror, gold wall-foot moulding (x 528-1280, y 288-325): better. It is continuous now and fades out on the left where the room turns its corner. The far chairs and candelabra stand in front of it correctly. At 1x it is still a single bright line with no visible depth.
- ballroom-suite, the strip between the stage lip and the floor (x 110-1150, y 310-340): clearly better. A's floating streak across the black gap becomes the skirting top, and the checker runs to it. A darker band remains about 30 px in front of the wall (lum 32 at the skirting, 8 at y 340, 20-36 in mid floor).
- crypt-catacomb, base of the niche wall either side of the central doorway: better. A warm base course appears and the doorway threshold stays black, so the opening still reads.
- crypt-chapel, the altar and the lectern on the right: slightly better. The plinth runs behind the altar, whose foot now sits on lit flags in front of it. The lectern's foot is a little clearer.
- crypt-ossuary, under the skull wall and around the small bone pyramid: marginal. The base course is very dim, and the pyramid and tombstone are unchanged.
- greenhouse-conservatory, back floor behind the planters and the lamp post (x 270-1000, y 300-390): much better. Tile and moss grout are now visible to the glass wall. The lamp post's head stands in front of the new sill line. The lit area fades out under the right-hand fern, so the right back corner is still dark.
- greenhouse-palm, iron glasshouse columns at the far wall (x 450-1230, y ~306): worse. A pale, flat streak crosses the columns' lower shafts. Fix: put it behind the columns at their feet and give it the floor's own colour and texture.
- greenhouse-vine, brick wall foot on the right (x 860-1280, y 310-345): better. There is a coping band and mossy tiles in front of it in place of dark wet floor. The lit floor behind the left planters is a little warmer too. Nothing got worse.

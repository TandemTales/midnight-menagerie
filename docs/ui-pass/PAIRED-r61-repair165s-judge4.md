SURVEY-room-hedge-gate: A by 1 -- the far hedge walls behind the gate arch come down to the lawn on visible stems in A, where in B their lower 15 px fall to a black band so the hedges float.
SURVEY-room-hedge-walk: B by 1 -- the back hedge wall across the path ends in a row of stems on a lit ground line in B, where in A its foot falls to a black gutter.
SURVEY-room-hedge-hedge: A by 1 -- the big central back hedge (the room's focal wall) stands on stems at the lawn in A, where in B its whole 500 px base is a black stripe between hedge and grass.

### PATTERN
The only change in all three rooms is the far hedge walls: the better version draws their foot (stems and a ground line) and adds a few stray shoots to the crown, and the worse lets the bottom of each hedge fade to black so it floats over the lawn. Nothing else differs: floors, path, urns, bench, gate and sky are pixel-identical, so each margin is small but goes the same way every time. Next, the better versions most need: (1) a soft shadow cast onto the lawn in front of each hedge foot in place of the thin hard black contact line still under the stems; (2) stems that read as wood, with a lit side and some width, rather than faint vertical streaks; (3) crown shoots kept attached to the crown, since some are single detached flecks hanging in the sky, plus fuller lit-clump modelling along the hedge tops so the far walls hold up next to the crisp near props.

## Per-region notes

**SURVEY-room-hedge-gate** (diff confined to x 370-1000, y 38-276: the far hedges seen through the gate)
- Foot of the two far hedge blocks either side of the centre gap (y ~245-276): A better. A's hedges continue down to brown stems with only a ~4 px dark line at the lawn. B's average value drops from ~28 to 0 over the bottom 20 px, a black band. Wrong with A: the contact is still a hard dark line, not a shadow on the grass.
- Clump lighting on the far hedge faces (x 490-720 and 900-1000): A slightly better. A's leaf clumps have warmer ochre-lime lit edges and more value range, B's are cooler and flatter. Wrong with A: the shaded lower half of the left block is still murky.
- Crown of the far hedges behind the arch (y 60-100): about equal. A has a few shoots, but the iron arch hides most of them.

**SURVEY-room-hedge-walk** (diff confined to x 489-1006, y 15-218: the back hedge wall across the path)
- Foot of the back hedge (y ~195-218): B better. B shows stems and a lit ground line, A falls to a black gutter (median diff-region value 3.7 in A vs 19.3 in B). Wrong with B: the stems are barely legible streaks and a thin black line remains at the lawn.
- Hedge crown against the sky (y 15-60): B slightly different, about neutral. B adds stray upright shoots, which suit a withered maze, but several are detached 1-2 px flecks floating above the crown that read as noise.
- Hedge body: no meaningful difference.

**SURVEY-room-hedge-hedge** (diff confined to x 268-918, y 121-348: the central back hedge and the right-hand hedge behind the statue)
- Foot of the central back hedge (y ~320-348, x 300-795): A better. A has stems and a thinner contact line, B has a continuous black stripe (median 2.7 vs 21.3 in the diff region). This is the most visible instance of the three, because the hedge is the room's focal wall. Wrong with A: the hedge still sits on a hard dark line with no shadow cast forward onto the lawn.
- Crown of the central hedge and of the right hedge behind the statue (y 121-200): A slightly better or neutral. A's upright shoots break the flat top edge, but a few are isolated specks in the sky.
- Right hedge foot near the statue (x 790-918, y ~315): A marginally better, same stem treatment.
- Path, urns, bench, topiary, moon: identical.

# P92 rooms, judge 2

All nine pairs differ only in a band at y≈285–370: the foot of the far wall and the back of the floor. In every pair, B is the version with a lit plinth or skirting at the wall foot and lamp-lit floor running back to it. A has the older black gap there. Everything else in each frame is pixel-identical (checked with a diff map and luminance profiles; crops at 3–6x are in `_work2/`).

greenhouse-vine: B by 1 -- right of the lamp stand, B's wet floor no longer drops into a black-teal void at the brick wall: mossy tiles run back to a lit coping at the wall foot, and the back stays darker than the near flags.
greenhouse-palm: B by 1 -- B gives the glass house's far wall a lit plinth line at its foot (it sits on the real wall/floor edge, posts and planters stand in front of it), though the floor just below it is still near-black (lum ~11 against ~5 in A).
greenhouse-conservatory: B by 2 -- the large black void between the lit fountain tiles and the far railing in A becomes mossy tiled floor running to a lamp-lit coping under the railing in B, so the room's floor holds together for the first time.
crypt-ossuary: B by 0 -- B adds a faint plinth under the skull wall and lifts the floor beside it by a few levels; at 1x the two are effectively the same room (this floor already ran to the wall).
crypt-chapel: A by 1 -- in B the new skirting streak (3 px, up to RGB 213/48/32) runs straight ACROSS the red altar frontal about two-thirds down, the altar's lower cloth and gold fringe brighten, and this room's lit boards already reached the wall in A, so B's only visible change is a stripe through the focal object.
crypt-catacomb: B by 1 -- the black band in front of the far wall (lum 7–10) becomes warm lit boards (~30) running to a stone plinth under the niches; it stops correctly at the black doorway and passes behind the two skull pyramids, and depth holds (back ~30 against middle ~50).
ballroom-suite: B by 2 -- in A, a hairline bright streak floats on a black band in front of the stage; in B the checker floor runs right to a lit stage/wall skirting, so the stage has a floor in front of it.
ballroom-mirror: B by 1 -- the broken dashed fragments along the curved window wall's foot in A become one continuous lit skirting in B (occluded correctly by the back chairs), with the parquet lifted slightly behind them; the skirting starts only at x≈530, so the left third of the wall foot is still dashed.
ballroom-ballroom: B by 1 -- B carries faint checker rows back to a dim skirting under the musicians' gallery wall, stopping properly at the central arch and the columns; at 1x it is a small but real reduction of the black gap.

## Back floor / wall foot, screen by screen

- **Continuous floor to the wall:** B clearly wins in the conservatory, suite and catacomb, and wins slightly in vine, mirror and ballroom. Palm still reads mostly as a black gap in B (the plinth helps, the floor below it barely lifts). Ossuary and chapel already had floor to the wall in both.
- **Foot of the far wall:** every B has a plinth or skirting where A has none or only dashes. Every one sits on a real edge and is occluded by props in front, except in the chapel, where it is painted over the altar.
- **Depth:** every B keeps the back darker than the middle floor. The one local inversion is the conservatory: a lit band at the very back, then a dark trough at y≈360–380 (lum 5–10), then the fountain pool. The trough is motivated by the back lamp post, and it still reads as floor at 1x.
- **Washes, stripes, streaks:** no pale wash anywhere. The only streak that is not on a real edge is the chapel altar line. At grazing angle the ballroom-suite and conservatory back floors read a little as horizontal banding (tile courses foreshortened), but the joints and moss keep them reading as floor, not as a laid stripe.

## Per-object notes

Better (B):
- **Conservatory, back floor and far railing:** the biggest gain of the set. Tiles with moss joints and lit puddles now run to a warm coping under the railing, so the railing stands on something.
- **Ballroom-suite, stage front:** the floating hairline in A is gone. The stage now has a lit skirting with checker rows running into it.
- **Catacomb, far wall below the central niches:** the warm board floor now reaches a plinth under the niche wall. The skull pyramids and candle stands at the back stand on lit floor instead of black.
- **Vine, right-hand wet floor by the brick wall:** the blue-black void is replaced by mossy flags and a pale coping, which also grounds the tiered pot stand.
- **Mirror, curved window wall foot:** one continuous skirting replaces scattered dashes, and the back chairs sit in front of it correctly.
- **Palm, glass-wall plinth:** gives the far wall a foot. Small.
- **Ballroom, gallery wall foot:** faint skirting and checker rows. Small.

Worse (B):
- **Chapel, red altar frontal:** a bright horizontal streak cuts across the cloth below the cross, and the lower cloth and gold fringe are over-brightened. This is the focal object of the room. The wall-foot line has to be occluded by the altar (or stop at its sides) the way it already stops at the catacomb doorway.
- **Mirror, wall foot left of x≈530:** the new skirting stops partway along the wall, so the left third keeps A's broken dashes. It is not ugly, but the wall foot is inconsistent.
- **Palm, back floor below the new plinth:** still about lum 10. The plinth now outlines a black strip instead of closing it.

Unchanged:
- **Ossuary skull wall plinth:** the difference is invisible at 1x.

### PATTERN
The better versions close the black seam between the floor and the far wall: lit floor runs back to a plinth or skirting that props correctly stand in front of, and the back stays darker than the middle. The gain is largest where the old gap was widest (conservatory, suite). The one loss is the chapel, where the skirting is drawn through the altar instead of behind it, so any wall-foot line must be occluded by whatever stands against the wall. Next, the better versions most need:
1. Occlude the wall-foot line behind objects that stand against the wall, starting with the chapel altar.
2. Lift the back floor itself, not just its edge, in the palm house, and give the rest of the mirror wall the same skirting.
3. Painted detail (joints, wear, moss) in the newly lit back strip, so the grazing-angle tile courses read as floor rather than banding.

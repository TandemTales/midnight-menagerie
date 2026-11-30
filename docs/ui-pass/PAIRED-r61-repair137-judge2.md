# P137 -- judge 2

Viewed in the given order, B first and then A in each room. In every pair the only thing that changed is the floor runner or carpet. Everything else is pixel-identical (the diff bounding boxes cover the runner only).

sleeping-dormitory: B by 1 -- the runner: B's kilim has woven bands and stepped diamonds with visible weave rows, sharper than A's moon-and-star medallions, which sit on a blotchy plush field and repeat the same stamp a dozen times.
heart-memory: A by 2 -- the runner: A's heart lozenges, linking thread and green vine-and-heart borders give a far richer, on-theme carpet than B's plain coin circles and dotted border.
heart-stair: A by 2 -- the runner: A's heart lozenges and vine borders, with knot-grid texture in the field, read as a crafted carpet; B's repeated coin circles read as a flat stamp.
heart-gallery: B by 1 -- the runner at a grazing angle: B's gold coin circles and lozenge border stay legible, while A's dark-green borders and hearts sink into the shadowed floor.
heart-heart: A by 2 -- the central runner: A's big heart lozenge on the axis, the linking thread and the vine borders make a focal carpet for the Heart room; B's coin circles are monotonous and dissolve into the far dark.
foyer-gallery: B by 1 -- the right-hand runner: B's octagon-quadrant medallions, eight-point stars and X/diamond border are richer and crisper than A's coin circles; A only wins back the far runner, whose border still reads.
foyer-stair: B by 2 -- the near runner under the rug: B's octagon medallions, stars and X-roundel border are crisp with visible weave, where A's coin circles are soft and mottled.
foyer-parlor: B by 2 -- the central runner: B is a proper oriental runner (octagon medallions with a centre boss, stars between, an alternating roundel border, visible pile), clearly richer than A's repeated coin circles.

## Group 1 -- the runner or carpet on the floor (pattern, weave, border, ends)

sleeping-dormitory: B by 1 -- B's banded kilim shows real weave rows and crisp stepped diamonds; A's medallions are one stamp repeated on a mottled field (A's zigzag border is good).
heart-memory: A by 2 -- A has hearts, a linking thread and a vine border with small hearts; B is plain coins plus a lozenge border.
heart-stair: A by 2 -- A's field shows a knot grid and its borders carry a running vine; B's coin field is flat and mottled.
heart-gallery: B by 1 -- at this angle B's high-contrast gold-on-black border holds, and A's dark-green border goes black.
heart-heart: A by 2 -- A's centre heart lozenge is a focal motif and its borders carry detail; B's coins repeat and its far third melts into the dark.
foyer-gallery: B by 1 -- B's near-right runner has varied medallions and an X/diamond border; A's far runner border reads better.
foyer-stair: B by 2 -- B is crisp, woven and varied; A is soft and blotchy.
foyer-parlor: B by 2 -- B has rich oriental medallions with visible pile; A has repeated coin circles, though A's border lozenges hold better at the far end.

### PATTERN
The better versions give the carpet a real textile language: varied medallions (octagons with quadrants and bosses, stars, hearts on a linking thread), borders with a running motif, and a visible knot or weave grain. The worse versions repeat one coin-circle stamp, or one moon/star stamp, on a mottled, blotchy field. That carpet reads as a printed decal rather than a woven runner. The best carpets also match their room's theme (hearts in the Heart, the oriental medallion in the Foyer). The three things the better versions most need next:
1. Hold the border and the medallions legible all the way to the far end (B's foyer runners and A's heart runners both fade to an empty dark band).
2. Draw each runner's ENDS: a bound edge with a fringe, so it reads as an object lying on the floor and not a texture running off into the dark.
3. Replace the blotchy low-frequency mottling in the field with a fine, even pile, and fix A's clipped heart shields with their floating "crown" bars.

## Per-object notes

All coordinates are x, y at 1280x800.

**sleeping-dormitory**
- B: the far third of the runner has no readable pattern; the bands fade to an empty dark red (650, 390-440).
- B: the sawtooth border has no outer binding line, so the runner's edge is soft against the boards (330, 700) and (880, 700).
- B: the runner has no visible far end or fringe (640, 357).
- A: the field is a blotchy plush mottle, not a pile (520, 640) and (760, 600).
- A: the same moon/star medallion is repeated about 12 times down the axis, like a stamp (640, 380-720).
- A: the near medallion is cut by the frame foot (610, 790). This is acceptable, but it is the only motif in the near band.

**heart-memory**
- A: a clipped shield medallion with a stray gold bar ("crown") floating above it (720, 597), with the heart inside split and notched (712, 620).
- A: the far green border sinks into shadow and the runner's edge is lost (1000, 440).
- B: coin-circle medallions are identical and flat, with heavy mottling (610, 690) and (745, 597).
- B: the bench stands across the runner's border; there is no shadow cast onto the carpet in either version (1060, 640).

**heart-stair**
- A: a clipped shield with a floating crown bar (995, 630); the heart inside is split at the top (965, 665).
- A: the field red is hot and saturated next to the rust boards (900, 720).
- A: the candle tray's shadow on the carpet is faint (1100, 620).
- B: the coin circles are mottled; the near one reads as a flat painted disc (940, 700).

**heart-gallery**
- A: the green border and the heart lozenges go almost black at this grazing angle (60, 620) and (300, 490); the runner's outline is lost toward the back (500, 430).
- A: a stray crown bar beside the medallion (160, 540).
- B: the far medallions blur into dark smears (480, 450).

**heart-heart**
- A: shield medallions with floating crown bars (610, 527) and (605, 775).
- A: the centre heart is notched at the top (620, 642).
- A: the far third of the runner dissolves into dark with no end (640, 360-400).
- B: coin medallions are identical and mottled (615, 685). The far medallions dissolve (640, 420), and there is no runner end (640, 345).

**foyer-gallery**
- B: the far runner behind the tables fades to black with no border visible (620, 400).
- B: half-octagon guard shapes clipped against the border read as fragments (930, 557) and (1120, 642).
- A: coin medallions are flat and mottled (1170, 610).
- Both: the near rug is identical; its gold inner square is flat (620, 700).

**foyer-stair**
- B: medallions crowd each other; a star touches an octagon (1080, 520) and (1000, 600).
- B: clipped half-octagon guards at the border (1190, 560) and (600, 745).
- A: the coin medallion under the rug edge is soft and blotchy (950, 680).
- A: the far runner is mottled (1100, 450).
- Both: the near rug's fringe overlaps the runner correctly (900, 640).

**foyer-parlor**
- B: the far border band goes to plain dark navy and its roundels vanish (760, 430) and (560, 430).
- B: clipped half-octagon guards against the border read as cut-off fragments (478, 655) and (775, 655).
- B: the runner has no end at the hearth; it runs into the dark (640, 340).
- A: coin medallions are mottled and smeared (625, 695); every medallion is the same stamp (630, 430-700).
- A: the runner also has no end (640, 340).

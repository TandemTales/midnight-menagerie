SURVEY-room-hedge-gate: B by 1 -- the far hedge's clipped crown under the gate arch reads as one lit top face over a single dark eave lip in B, where A's crown stutters into a doubled scalloped ridge that looks ghosted.
SURVEY-room-hedge-walk: B by 1 -- the end-of-path hedge wall's crown is a single clean scallop lip under a lit top in B, while A stacks two parallel scalloped ridge lines along the same crest (an echo, not a form).
SURVEY-room-hedge-hedge: B by 1 -- the big far hedge's top in B carries a continuous dark eave shadow under its lit crown so the hedge reads as a clipped box, while A's crown breaks into a stair-stepped double ridge with a stray lit secondary edge.

### PATTERN
The three pairs differ only in the far hedge walls (diff bounding boxes sit entirely between y~20 and y~335, nothing on the floor, props, side pillars or sky), and in each the better version gives the hedge top one clean lit plane with one shadowed lip, so the hedge reads as a solid clipped volume instead of a ghosted double edge. The margin is small: the hedge faces, path, urns, benches and gate are pixel-identical, and the better versions are only ~1 luminance level brighter and ~1-3% softer in edge energy there, not milky. What the better versions most need next: (1) the far hedge faces are still an even field of same-sized leaf blobs with no deep cavities -- cut real dark recesses and a few silhouetted branches so the wall has a painted shadow structure like the samples' ivy and trees; (2) the path and lawn floor stops dead at the base of the far hedge with no contact shadow or root-dark line, so the wall floats -- ground it with a dark foot band; (3) the near props (urns, plinths, benches) are clean grey CG with uniform stone value -- give them painted wear, moss and a warmer candle side vs cold moon side so they belong with mainMenu.png's stonework.

## Per-region notes

### SURVEY-room-hedge-gate
- Centre-left far hedge crown (approx x 480-720, y 95-175): B better -- one lit top face with a single scalloped dark lip; A shows a dark scallop line with a second lit ridge above it, a doubled edge. Winner fault: B's crown lip still stair-steps at native size and the lit top is a flat mid-green with no leaf breakup.
- Centre far hedge behind the path end (x 640-800, y 95-175): B marginally better -- its top clumps separate into a lit row; A is darker and muddier there. Winner fault: the opening behind the path is still a low-detail dark green void.
- Right far hedge (x 840-1000, y 100-250): effectively equal -- clump positions shift slightly; A is a hair crisper (edge energy 21.1 vs 20.8), B a hair lighter. Neither is hazy.
- Distant cypress top-left of the arch (x ~500-530, y 20-90): no visible difference at 3x.
- Everything else (gate arch, pillars, urns, bench, path, lawn, sky): identical.

### SURVEY-room-hedge-walk
- End-of-path far hedge crown, left half (x 485-750, y 30-110): B better -- one scalloped eave under a lit flat top; A stacks two parallel dark scallop lines, which reads as a rendering echo. Winner fault: B's top face is slightly grey-green and evenly lit, so it is close to reading as a flat band.
- Same crown, right half (x 750-900, y 30-110): B better for the same reason -- A has two stacked scallop rows, B one with a faint secondary. Winner fault: the crest still stair-steps.
- Far hedge face (x 485-1005, y 110-210): equal -- leaf clumps shift slightly; A marginally higher edge contrast (23.4 vs 22.7), B ~0.6 levels brighter. Not decisive.
- Everything else (side hedges, topiaries, statue, lamp, urn, bench, path, lawn): identical.

### SURVEY-room-hedge-hedge
- Far hedge crown (x 270-800, y 130-200): B better -- a continuous dark eave shadow under a lit top gives the hedge a clipped-box volume; A's crown breaks into a stair-stepped double ridge with a stray lit secondary edge (clearest at x 560-680). Winner fault: the right end of B's crown (x 620-700) still has a jagged sawtooth dip.
- Far hedge face (x 440-780, y 200-335): slight edge to A -- its lit bush masses are more distinct, separated by deeper darks; B's middle is a more even mid-green. Not enough to outweigh the crown. Winner fault: B's face here lacks real dark recesses.
- Everything else (moon, side hedges, statue, lamps, urns, tree, bench, path, lawn): identical.

SURVEY-room-graveyard-gate: B by 1 -- the lawns either side of the path are drawn as crisp lit grass tufts instead of A's flat, soft green felt, though about half of B's changed lawn falls to near-black between the tufts and the left foreground goes almost to black.
SURVEY-room-graveyard-yard: B by 1 -- the open ground among the near headstones becomes a bed of lit tufts that tuck around the stones' bases and give the floor real texture, but it swallows most of the long moon shadows the headstones cast in A, and those shadows were A's best feature.
SURVEY-room-graveyard-plots: B by 2 -- the near foreground in front of the headstones and mausoleum is a field of large, crisp tufts that reads as ground plants at the Deck's size, where A is a smeared, empty lawn that fades into a black pool under the mausoleum.

### PATTERN
The only change in all three rooms is the grass floor. Props, walls, sky, path and fence are byte-for-byte the same apart from edge pixels. B wins each pair because its floor is drawn: individual lit tufts at roughly double A's local contrast (3.9/5.8/4.9 against 6.5/11.5/11.0), where A's lawn is soft, flat felt. B's tufts also cost something. About half of the changed floor in gate and plots (a third in yard) sits below luminance 8, so the ground reads as tufts floating on black rather than turf. In yard they hide the headstones' cast shadows, and they bury most of the fallen-leaf litter and the soil paths. The three things the better versions need next:
1. Give the turf a dark-green body under the tufts (lift the gaps off black) so the floor holds together.
2. Bring back the headstones' cast shadows and contact shading on top of the grass.
3. Break up the tufts: vary their shape, size and hue so they read as mixed graveyard grass rather than identical rosettes stamped in a grid, and let the leaf litter sit on top of them.

## Per-region notes

### SURVEY-room-graveyard-gate
- Left lawn (x 0-480, y 420-800): B is better because its tufts are crisp and lit, where A is flat soft felt with a stray pale sliver and a dark worm-shaped path. Problems with B: the bottom-left corner is mostly black between the tufts, the tuft field stops on a visible line below the near-left headstone, which leaves a flat patch of A-style lawn around it, and most of the leaf litter is gone.
- Right lawn (x 760-1280, y 390-800): B is better because the tufts give it depth. Problems with B: the curved soil paths turn into muddy dark-brown smears, the near headstone's shadow is weaker, and the tufts closest to the bottom edge are large, regular and identical.
- Narrow strip along the path and the scalloped path edge: unchanged. The striped, corrugated green band along the path is still a defect in both versions.

### SURVEY-room-graveyard-yard
- Middle and near ground among the headstones (x 320-1280, y 450-800): B is better for texture and for how the tufts overlap the stone bases. Problems with B: the headstones' long moon shadows are mostly lost, which weakens the "feet and shadows" read. The soil paths become dark smears, and the gaps reach near-black (32% of the changed area under luminance 8).
- Ground around the middle stone row (x 380-800, y 360-520): B is slightly better because it is denser. Problems with B: it is darker and murkier there, and the shadow bands blur into the tuft field.
- Left mausoleum and path: unchanged.

### SURVEY-room-graveyard-plots
- Near foreground (x 250-760, y 440-800): B is clearly better. A large, crisp tuft at the bottom of the frame reads well at 1280x800, where A is a smeared flat lawn. Problems with B: the ground between tufts is pure black, so it reads as plants on a void, and the tufts are near-identical rosettes in a regular spacing.
- Below the mausoleum and right headstones (x 700-1280, y 580-800): B is slightly better because A is already a black pool there, and B at least puts lit tufts into it. Problems with B: the area is still mostly black, and there is no contact shadow under the mausoleum's grass trim.
- Left of the near headstones (x 0-300, y 600-800): B is slightly better. Problems with B: the tufts squeeze into a thin black gap between stones, which crowds it.
- Back rows, mausoleums and sky: unchanged.

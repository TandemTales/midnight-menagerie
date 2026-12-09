SURVEY-room-graveyard-gate: B by 2 -- the lawns either side of the path are crisp grass tufts with lit tips and dark roots, where A's are a smooth, smeared green carpet with a pale blade-like streak on the left and a beige leg-shaped root on the right that read as artifacts, not objects.
SURVEY-room-graveyard-yard: B by 1 -- the near lawn among the headstones is a field of drawn grass clumps with leaves caught in them and the roots as dark furrows, against A's soft olive smear with blurry tan root worms, though B loses most of A's long headstone cast shadows.
SURVEY-room-graveyard-plots: B by 1 -- the open foreground plot is overgrown with crisp, readable grass clumps instead of A's featureless murky olive patch, but B's soil between the clumps drops to black (about half the floor under luminance 8), so the win is narrow.

### PATTERN
B wins all three on the same object, the lawn: the grass is drawn as actual clumps with lit blade tips, so the floor reads as a crisp, detailed surface rather than a soft painted-over carpet, and A's odd artifacts (the pale streak and the beige root shape at the gate, the blurry tan worms in the yard) get hidden. Every B win is held back by the same faults. The three things B most needs next: (1) a lit soil or undergrowth body between the clumps so the floor holds together instead of falling to near-black (gate 40%, yard 29%, plots 49% of the changed floor is under luminance 8, against 2-9% in A); (2) the headstones' cast shadows and contact darks back on top of the grass, because A's long shadows grounded every stone and B's tufts swallow them; (3) variety in the clump stamp (size, lean, hue, a few flowers or weeds like the mainMenu sample's rose beds), and smaller near-foreground clumps, so the near plot stops reading as one sprite repeated over a void.

## Per-region notes

Diffed with PIL: in all three rooms the only changed pixels are on the grass floor from about y 340 down to the frame's foot. The sky, the mansion, the fences, the path, the headstones, tombs, lanterns and statues are byte-identical.

### SURVEY-room-graveyard-gate
- **Left lawn (x 0-560, y 420-800):** B is better. Its crisp tufts replace A's smooth smeared lawn, and the pale flat blade-like streak at about (120-300, 670) in A turns into a dark slab that reads as a fallen stone. What's wrong with B: the gaps between tufts are near-black; the tufts are a single repeated stamp; the scattered leaves A had are mostly gone, so the lawn lost its autumn colour; the headstone at the left no longer casts a clear shadow.
- **Right lawn (x 760-1280, y 380-800):** B is better. Its tufts and leaves read as a real grass bed, and A's large beige leg-shaped root at the right edge (about x 1200-1280, y 600-700) becomes a dark furrow. What's wrong with B: the middle distance behind the near headstone is a dark mass with the root lines as near-black bands; the cast shadows of the headstones and lanterns are mostly lost.
- **Path verges:** these are unchanged in both. The ribbed green strip with its saw-tooth edge along the path is still there and still reads as a fault in both versions.

### SURVEY-room-graveyard-yard
- **Centre lawn among the headstones (x 380-880, y 460-800):** B is better for crispness. The grass clumps have lit blade tips and leaves sit in them. What's wrong with B: the long dark cast shadows A gave the headstones are almost gone, so the stones sit less firmly; the clumps are a single stamp at one scale; under the harness label the clumps get busy.
- **Right lawn and root runs (x 840-1280, y 420-800):** B is better. A's roots are blurry tan worms on a soft lawn, and B's are dark furrows through grass. What's wrong with B: the floor goes very dark (0.29 of it under luminance 8), the headstone shadows are swallowed, and where the tufts stop under the right-hand tomb there is a visible seam into the smooth back lawn.
- **Left of the path and under the large front tomb:** the changes here are small; the two versions are effectively equal.

### SURVEY-room-graveyard-plots
- **Open foreground plot (x 300-1280, y 440-800):** B is better, narrowly. A is a featureless murky olive carpet: soft, with only leaves for detail, though its big cast shadow under the centre headstone is good. B's clumps are crisp and readable as overgrown grass. What's wrong with B: the soil between the clumps is black (median luminance 8.5, against 33 in A), so the near floor reads as tufts on a void; the nearest row of clumps is oversized and repeats one sprite; the centre headstone's cast shadow is lost into the black; the harness label falls over the clumps.
- **Lower-left strip under the front headstones (x 0-400, y 560-800):** B is about equal to A or slightly worse. The few clumps visible between the stones sit on near-black ground, where A had a dim but continuous lawn.
- **Back lawn by the far tombs (y 340-440):** the changes are minor, and B has only a few faint tufts here. Effectively equal.

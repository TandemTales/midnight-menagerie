SURVEY-room-graveyard-gate: B by 1 -- the lawn beside the path: B's grass is drawn as crisp lit clumps with leaves caught in them, so the ground reads as overgrown turf, where A's is a flat, soft felt mat; but B's left-hand lawn sinks to black between the clumps.
SURVEY-room-graveyard-yard: B by 1 -- the foreground lawn among the headstones: B's dense lit grass clumps, warmer under the lanterns, make a real, crisp overgrown floor, where A's smooth lawn reads as a flat printed ground; B loses the headstones' cast shadows and the dirt trails to it.
SURVEY-room-graveyard-plots: A by 1 -- the near floor in front of the headstones: A's mossy lawn holds together and carries the stones' shadows, where B's floor is half pure black with large pale spiky clumps floating on it, so the foreground falls to black.

### PATTERN
The only change in all three rooms is the lawn: one version paints the grass as discrete, crisp, lamp-lit clumps, the other as a smooth, soft mottled mat. The clump lawn wins where the clumps are dense and lit (yard, the gate's right side), because it is crisp and reads as a real material; it loses where the clumps are sparse and big (plots' foreground, the gate's left), because the ground between them is near-black (half the changed pixels under 8 of 255 in gate and plots, against none in the mat) and the floor falls to black. What the clump lawn most needs next: (1) a lit ground BETWEEN the clumps, a dark green-brown turf body rather than void, so the floor holds together; (2) the headstones' cast shadows and the dirt trails kept, drawn on top of or into the grass, because both vanish in it; (3) variety in the clump: several shapes and sizes and a smaller scale in the foreground, so it stops reading as one repeated agave sprig stamp.

## Per-region notes

Diff (|A-B| > 12 on any channel) in every room touches only the ground below the fence line (gate y 352-799, yard y 359-799, plots y 342-799): the lawn. The sky, mansion, fence, chapel, headstones, statues, lanterns and the stone path are pixel-identical in each pair. Measured over the changed pixels, the clump lawn is roughly half as bright (mean 28 -> 14, 42 -> 24, 36 -> 19) with p10 at 1-3 against 15-22, and local contrast up 1.5-2x.

### SURVEY-room-graveyard-gate (winner B)
- Right lawn (x 760-1280, y 380-640): B better -- lit clumps with leaves read as turf in lamplight, crisp. Wrong with B: the tall headstone's cast shadow, clear in A, is lost in the clump texture; a hard brown horizontal band (a dirt trail in A) now reads as a smear across the grass; a rectangular brown dirt patch under the far cross looks pasted.
- Left lawn (x 0-420, y 480-800): roughly even, A slightly better on the floor-to-black test. Wrong with B: the ground between clumps is pure black, so the near-left corner becomes dark sprigs on void; the pale grave slab, a clear object in A, sinks to a dark shape.
- Path edges (the scalloped margins on both sides of the walk): identical, still a regular saw-tooth edge with a striped green band in both.

### SURVEY-room-graveyard-yard (winner B)
- Foreground lawn (x 380-1280, y 440-800): B better -- dense lit clumps, warmer toward the lanterns at right, leaves among them; the most convincing floor of the three rooms. Wrong with B: the long cast shadows from the near headstones (clear diagonal shadows in A) are gone; the two winding dirt trails become muddy dark-brown bands; in the middle distance (y 440-520) the clumps turn into a noisy dark mush.
- Lawn behind the low wall (x 330-620, y 420-620): A slightly better -- B's patch here is a dark speckle, A keeps a readable mid-tone with leaves.
- Left strip beside the paved walk: identical in both.

### SURVEY-room-graveyard-plots (winner A)
- Near floor (x 280-1280, y 560-800): A better -- the lawn holds together at a mid-tone, leaves read, and the headstones' shadow falls across it. Wrong with A: it is a soft, flat mat with no blade-level detail, the material reads printed rather than painted. B's clumps are crisp but too large and sparse for the nearest plane, and half the ground between them is black.
- Floor between the headstone rows (x 400-640, y 420-580): A slightly better -- B's dark speckle swallows the base of the arched headstone, so it no longer sits on a lit ground; A shows the stone's shadow edge.
- Bottom-left corner (x 0-300, y 560-800): both near-black under the headstones' shadow; B adds a few lit clumps, otherwise even.

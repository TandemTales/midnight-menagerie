# P118b -- judge 1

SURVEY-room-passages-passage: A by 1 -- the floor book stacks: A's spines carry dark title labels with gilt lettering that read as real labels, where B's labels have gone muddy or vanished (the green top book of the right-hand second stack has no title in B).
SURVEY-room-passages-library: B by 2 -- the book piles: B stands every stack and open book clear on the floor, where A jams the left stack behind a crate and pushes the right stacks into the crate pile so their feet and the crates' feet are hidden.
SURVEY-room-passages-crawlspace: A by 1 -- the left crate stack: A's top crate sits on its base, while B's top crate hangs about 30 px off the base's left edge over a dark gap, and B's far crate turns mauve.

## Group preferences

### SURVEY-room-passages-passage
1. Crates: = by 0 -- same crates nudged a few pixels; the stacks sit equally well in both, and the crate behind the right table pokes up through the table top in both.
2. Books: A by 1 -- A's spine labels are crisp dark panels with gilt text; B's are softer brown smudges and some titles are gone.

### SURVEY-room-passages-library
1. Crates: B by 1 -- B's near-left top crate overhangs its base about half as much as A's, the far crate stacks are tidier, and B's far tall crate is wood where A's is pinkish mauve.
2. Books: B by 3 -- nothing hides B's stacks, while A buries one stack behind a crate and merges the right stacks into the crate pile.

### SURVEY-room-passages-crawlspace
1. Crates: A by 1 -- A's left top crate rests on its base and the far crates stay brown; B's top crate floats off the base's left edge and one far crate is mauve.
2. Books: no books in this room.

## Per-object notes

Passage
- Spine labels: A's labels at (88,575), (95,597), (95,634), (1045,614), (1045,632) are dark panels with gilt marks that read clearly. In B at the same spots they are soft tan/brown and barely there. The top green book of the right second stack carries gilt lettering at (1050,594) in A and is blank green in B.
- Crate behind the right table: A spans about (1107-1163, 262-322), B about (1123-1178, 265-322). In BOTH it rises above the table top (y about 320) right behind the candle, so it reads as standing through the table rather than beside or under it.
- Book stacks in both versions sit on a hard near-black shadow pad, e.g. (90,680) and (910,665). It is heavier than the wood floor's own shading.
- The near open books at (355,652) and (1175,642) are the same in both and read well: page lines, a tan plate.

Library
- A's left book stack (260-310, 228-305) stands half behind the crate stack (215-295, 248-305), with its spines cut off by the crate's side. B moves it to (300-360, 213-305), fully clear.
- A's right group: the candle stack and second stack (860-990, 190-278) are pressed against the front of the crate pile (905-980, 175-235). The crate foot and the stacks' backs are hidden, and the second stack reads as part of the crate pile. In B the books stand at (715-840, 190-270), the open book at (870,258), and the crate pile at (905-980, 175-235) on its own.
- The near-left crate stack's top crate overhangs its base's left edge, about 30 px in A at (185-245, 188-245) and about 15 px in B at (198-262, 190-247). It looks unsupported in A.
- Far tall crate at (645-668, 47-80): pinkish mauve in A (mean RGB 92/38/45), wood brown in B (91/40/33).
- Far crate cluster at (555-615, 62-125): A's upper crates are scattered at odd offsets, B's stack more squarely.

Crawlspace
- Left stack top crate: B (302-372, 293-378) overhangs its base (333-425, 376-460) by about 30 px on the left, with a dark gap under the overhang at (315,378). A (320-390, 296-380) overhangs about 10 px and reads as resting.
- Far crate at (565-578, 255-282): mauve in B (mean RGB 79/36/39), brown in A (78/37/30).
- Small crate behind the left stack: about (370-402, 310-335). A partly occludes it behind the top crate, B shows it whole. A minor point in B's favour.
- Right stack (995-1085, 343-422): the same in both apart from a few pixels' shift. It sits well with a shadow in both.

### PATTERN
The better versions keep each prop group legible on its own: books standing clear on open floor with crisp gilt-and-label spines, and crates whose upper case actually rests on the one below. The worse versions lose this when props collide (books buried in crates), a top crate hangs off its base, or a crate takes a mauve tint from the cold light. Next, the rooms most need: (1) stacked crates snapped so the upper case's footprint sits inside the lower case's top, with no overhang into empty air; (2) spine labels kept as dark panels with readable gilt lettering on every stack, and softer book shadow pads that sit into the wood rather than black slabs; (3) props kept out of furniture: no crate rising through a table top, and no stack placed inside another prop's footprint.

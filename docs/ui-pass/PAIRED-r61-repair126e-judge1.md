# P126e -- judge 1

Samples read first (title, mainMenu, selectCompanion, selectKid) and RUBRIC.md. In each pair the two versions differ only in the feed trough area: a pixel diff (>8) bounds kennels-kennels to x559-1045, y480-736 and kennels-washroom to x287-598, y353-500. Everything else (dog houses, bales, beds, tubs, walls, ceiling, light) is the same, so each verdict rests on the trough's feed, scoop and spill. I made 2-3x crops of those regions in `_work`.

kennels-kennels: B by 1 -- the trough's feed is heaped into a mound with a scoop dug in at an angle, and the spill spreads forward over the near floor, where A has a flat level strip of feed, a scoop lying on it like a coin, and spill in one dotted row under the trough.
kennels-washroom: A by 1 -- the same difference with the letters swapped: A's trough feed mounds above the rim with the scoop sunk in it and spill scattered forward, where B has a level fill, a flat grey disc, and one dotted row of spill under the trough.

### Per-group preferences

kennels-kennels
1. Feed in the trough: B by 2 -- B's pellets rise into a crested heap above the rim (x770-890, y497-505), so they read as a pile of food; A's is a level strip of identical pebbles, like a gravel tray.
2. Scoop (bowl and handle): B by 1 -- B's bowl is tilted with a dark inner crescent and half buried in the heap, so it is digging in; A's bowl is a flat grey oval resting on top (x815-835, y517-525) that reads as a lid or coin. The handles are the same.
3. Spilled pellets on the floor: B by 1 -- B scatters pellets in depth onto the near floor and straw (y700-730), where A lines them up in one dotted row in the shadow under the trough (y~640) with nothing in front.

kennels-washroom
1. Feed in the trough: A by 2 -- A's feed mounds well above the rim toward the scoop (x428-472, top y~355); B's is level with the rim and reads as a flat tray of pebbles.
2. Scoop (bowl and handle): A by 1 -- A's bowl tilts into the heap with a lit rim; B's is a flat grey disc on the surface (x417-433, y368-373).
3. Spilled pellets on the floor: A by 1 -- A has small clumps on the lit floor in front of the trough (y480-496); B has only a dotted line under the trough (y~440-445) that is lost in the dark.

### PATTERN
The better version of each pair treats the feed as a heaped mass that the scoop sits in, with spill that falls forward into the light. The worse one draws feed as a level tray of identical pebbles, a scoop as a flat disc, and spill as a ruled dotted line in the shadow. At 1x the gap is small because the trough is a small part of a busy room, so both margins are 1. Next, the better versions most need: (1) pellets that vary in size and value, with a lit top and a shadowed underside, so the heap reads at 1x and not only in a zoom; (2) spill gathered where it would land, in a small pile under the trough lip and around the trestle feet, thinning outward, instead of evenly spaced specks; (3) a scoop bowl with a visible lip and a cast shadow onto the feed, so it reads as metal and not as a grey blob.

## Per-object notes

(Coordinates are in the 1280x800 frame.)

### kennels-kennels A
- Feed (x590-980, y507-528): flat and level from end to end, with no mound or crest. The pellets are near-uniform in size and value, so at 1x it reads as a brown gravel strip. The top edge is a straight line just above the rim.
- Scoop bowl (x815-835, y517-525): a flat grey ellipse lying on top of the feed with no depth or shadow. It reads as a coin, lid or hole, not a scoop.
- Scoop handle (x835-880, y480-517): a thin brown stick with no ferrule or join at the bowl. It disappears against the green bin behind it (x800-945, y415-505).
- Spill (x575-990, y~636-646): pale specks in pairs and threes along one horizontal line under the trough, in deep shadow. It reads as a dotted ruled line. There are no pellets on the near floor or around the trestle feet (x590-660 and x900-970, y600-655).

### kennels-kennels B
- Feed (x590-980, y497-528): heaped toward the middle-right (x770-890 rises to y~497). The left third (x590-700, y510-520) is still nearly level with the rim. Pellet value is still fairly uniform, so the heap's lit top barely separates from its body at 1x.
- Scoop bowl (x815-835, y517-525): tilted with a dark inner crescent and partly buried, which is better. It still has no lip highlight or shadow cast onto the feed, and at 1x it is a small grey smear.
- Scoop handle (x835-880, y480-517): the same as A. It merges with the green bin behind it.
- Spill: a sparse row is still under the trough (y~640). Foreground pellets sit at about (598,708), (650,712), (700,725), (862-880,722) and (1025,727). They are pale cream blobs of equal size, evenly spaced with no clustering. Those on the straw (x590-660, y700-720) read as straw specks or noise. There is no pile at the trestle feet where spill would actually land.

### kennels-washroom A
- Feed (x300-515, y355-375): mounded above the rim toward the scoop (top about x428-472, y~355). The pellets are small and of even value, and the far ends (x300-340, x480-515) are flatter.
- Scoop bowl (x417-433, y368-373): tilted into the heap with a lit rim. At 1x it is still a small grey oval without a cast shadow.
- Scoop handle (x432-457, y350-368): a short brown stick that reads well against the wall, with no detail at the join.
- Spill (clumps around (318-330,491), (468-488,480-485) and (535-552,495)): small pale bars and clumps on the lit floor in front of the trough. They are a little blocky and rectangular, more like grains of rice than round pellets. There is almost nothing at the trestle feet (x300-340 and x480-520, y420-450).

### kennels-washroom B
- Feed (x300-515, y362-375): level with the rim, with pebbles of one size in rows. It reads as a flat tray.
- Scoop bowl (x417-433, y368-373): a flat grey disc lying on the surface with no tilt or interior.
- Scoop handle (x432-457, y350-368): the same as A.
- Spill (x287-527, y~438-445): one dotted line of specks under the trough, in shadow and nearly lost against the dark floor. Nothing falls forward onto the lit floor.

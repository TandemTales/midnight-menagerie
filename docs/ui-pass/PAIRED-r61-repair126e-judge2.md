# P126e -- judge 2

Samples studied first (title, mainMenu, selectCompanion, selectKid). In each room B was viewed before A. A pixel diff of A against B shows the two versions differ only around the feed trough: washroom box (287,353)-(598,500), kennels box (559,480)-(1045,736). The rest of each room is pixel-identical, so only the trough's feed, its scoop and the spilled pellets decide these pairs.

SURVEY-room-kennels-washroom: A by 2 -- the feed in the trough at (300-515, 348-366) is heaped into an uneven mound above the rim in A, and there are pellets spilled onto the lit floor in front of the trough; in B the feed is a flat tray-level fill and its only spill is a few specks lost in the shadow under the trough.
SURVEY-room-kennels-kennels: B by 2 -- the feed in the trough at (595-975, 497-515) is heaped into a mound in B and has pellets on the straw in front of it; in A the feed is a flat fill level with the rim, with a regular fringe along its top, and its spill is one dotted row in the dark under the trough.

## Group preferences

### kennels-washroom
1. Feed in the trough: **A by 2.** A's feed rises in an irregular mound, highest centre-right around (427-455, ~353), so it reads as a heap of pellets. B's is a flat band level with the rim with a regular comb of dark specks along its top edge, so it reads as a filled tray.
2. Scoop (bowl and handle): **A by 1.** A's bowl sits down in the heap and its handle lies along the mound's slope, so the scoop looks like it rests in the feed. B's bowl is a flat grey oval laid on a flat surface. The handles are otherwise the same.
3. Spilled pellets: **A by 2.** A has scattered clusters on the lit floor in front of the trough (310-555, 480-497) that read as spilled feed at 1x. B's spill is only dim specks under the trough (290-530, 436-442) that are nearly invisible in the shadow.

### kennels-kennels
1. Feed in the trough: **B by 2.** B's feed mounds up centre-right around (800-900, 497-505) with an uneven silhouette. A's is flat and level with the rim with a regular row of little dark spikes along the top (595-975, 508-512).
2. Scoop (bowl and handle): **B by 1.** B's bowl (817-833, 518-525) is sunk into the heap, with only the rim and top showing. A's is a complete oval set on top of a flat fill, like a coin on a tray. The handles from the bowl up to about (880, 480) are the same.
3. Spilled pellets: **B by 1.** B adds pellets on the straw and lit floor in front of the trough (595-880, 707-730), so the spill reaches the near floor. A's spill is a single near-horizontal dotted row under the trough (600-870, 638-648) in deep shadow. B has the same under-trough row as A, so the margin is only 1.

### PATTERN
The better version in each pair is the one whose feed is HEAPED, with a mound that breaks the trough's rim line, and whose spill reaches the lit floor where the eye can find it. The worse version has a flat fill and a spill in the shadow only. The rooms are otherwise identical: crisp, well framed, with objects standing on the near and middle floor. What the better version needs next is:
- the heap carried across the whole length, because both left halves still go flat and keep the regular spike fringe;
- spilled pellets in the feed's own tan colour, with tiny contact shadows and irregular grouping, because the front spill is now cream or yellow and reads as flat stickers in a loose band;
- a scoop bowl with visible depth and a lit inner lip, plus a handle end or grip, because at 1x the bowl is a grey lozenge.

## Per-object notes

All coordinates are in the 1280x800 frame.

### kennels-washroom, version A (heaped)
- Feed: the mound is good centre-right (427-500, 350-366). The left third (300-400, 360-366) is still nearly flat and keeps a row of small dark spikes along its top edge. The two humps make an even, rolling outline, not a loose heap. Pellet colour is uniform tan, with no darker pellets between them.
- Scoop bowl (417-432, 368-374): mostly buried, so it reads at 1x as a small grey lozenge with a white rim glint, with no visible hollow or inner shadow.
- Scoop handle (432-455, 350-368): a plain straight stick with no grip or end detail. It is barely darker than the feed, so it nearly vanishes into the heap.
- Spill on the floor: the front pellets (around 313-330, 490-493; 440-453, ~492; 467-490, 480-487; 537-553, 493-497) are a brighter yellow than the feed in the trough. They have no contact shadows and read as flat blobs. They sit in one band at a single depth (y 480-497) and do not fan out from the trough. The specks under the trough (290-530, 436-442) are almost invisible in the shadow.

### kennels-washroom, version B (flat)
- Feed (300-515, 360-366): level with the trough rim, like a filled tray. A regular comb of dark specks runs along the whole top edge. There is no mound and no silhouette break.
- Scoop bowl (417-432, 367-374): a flat grey oval lying on top of the fill, like a disc, with no depth.
- Scoop handle (432-455, 350-367): a plain straight stick with no grip.
- Spill: there are only a few dim specks under the trough (290-530, 436-442), lost in the shadow. There is nothing on the lit floor in front, so at 1x the spill is effectively absent.

### kennels-kennels, version A (flat)
- Feed (595-975, 508-515): flat and level with the rim along the full length. A regular row of tiny dark spikes along the top edge (595-975, ~508-512) reads as a fringe or a nail row, not pellets.
- Scoop bowl (817-833, 518-525): a complete oval sitting on the flat surface, like a coin on a tray, with no sinking-in.
- Scoop handle (833-880, 480-518): a plain thin stick. Against the green bin behind it, it is readable but flat.
- Spill: one near-horizontal dotted row under the trough (600-870, 638-648) in deep shadow. It is regularly spaced and reads as a line, not a scatter. Nothing reaches the near floor or the straw in front.

### kennels-kennels, version B (heaped)
- Feed: mounded centre-right (800-900, 497-505), which is good. The left half (595-700, 508-512) is still flat with the same spike fringe as A. Pellets are uniform in size and tone.
- Scoop bowl (817-833, 518-525): sunk into the heap, but at 1x it is still a grey lozenge with a white glint and no visible hollow.
- Scoop handle (833-880, 480-518): a plain stick, the same as in A.
- Spill: there are pellets on the straw and the lit floor in front (about 595-880, 707-730). They are paler and creamier than the tan feed in the trough, so some read as straw knots or pebbles. The under-trough row (600-870, 638-645) is the same regular dotted line as in A.

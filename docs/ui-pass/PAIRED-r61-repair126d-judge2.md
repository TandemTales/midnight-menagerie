# P126d -- judge 2

Order viewed: samples (title, mainMenu, selectCompanion, selectKid), then kennels-washroom B, A, then kennels-kennels B, A. Crops are in C:/UILOOP/s22/P126d/_work2. A pixel diff puts every difference in the trough, its scoop, the spill around its trestle feet and (in kennels) the feed bin's lid. The rest of each room is pixel-identical.

kennels-washroom: B by 2 -- the trough's feed: B heaps it proud of the rim with a lit tin scoop sitting in it, while A's feed lies low with dark gaps, so the trough reads nearly empty.
kennels-kennels: A by 2 -- the trough's feed: A heaps it full and rounded above the rim with a bright tin scoop bowl, while B's feed is a thin sparse layer below the rim and its scoop bowl is a dull blue smudge.

### Per-group preferences

kennels-washroom
1. Feed in the trough: B by 2 -- a dense heap above the rim that reads as a full trough at 1x; A's sparse low layer shows dark trough floor between the pellets.
2. Scoop (bowl + handle): B by 1 -- B's bowl is a lit silver oval with a dark inside that reads as tin; A's is a dim grey lump half-sunk. The handles are identical.
3. Spilled pellets: B by 1 -- B scatters them at different depths around the feet; A sets them on one line at y~446 and puts bright caps on the trestle feet.
4. Feed bin: n/a (not in this room).

kennels-kennels
1. Feed in the trough: A by 2 -- a full rounded heap above the rim; B's layer sits below the rim, thin and gappy.
2. Scoop (bowl + handle): A by 1 -- A's bowl is a lit tin oval and reads at 1x; B's is a dull bluish-grey patch half-buried. The handles are identical.
3. Spilled pellets: A by 1 -- A has small clusters at varied depth with no caps on the feet; B lays a dotted line at y~648 with bright blobs on the trestle feet.
4. Feed bin (lid + box): A by 1 -- A's open lid reads as a grained plank board with a hasp; B's lid is a smooth green tube with one highlight stripe and reads as a pipe. The boxes are identical.

### PATTERN
The better version of each pair fills the trough: a heaped, lit mound of feed above the rim, a scoop bowl that catches light like tin, and a spill scattered at different depths. The worse version leaves the trough looking empty, its spill sits on one dotted line and it caps the trestle feet. Both versions still lose most of the spill in the near-black shadow under the trough, and the feed heap is a flat ridge of identical pellets. Three things the better versions need next: (1) shape the feed heap into a mound that rises toward the middle and slumps at the ends, with pellets of mixed size and no even row of nubs along the crest; (2) give the scoop depth, meaning a bowl tilted into the heap with a cast shadow on the feed and a handle that tapers and is lit along one edge; (3) move part of the spill out onto the lit floor in front of the trough, as uneven clumps and singles, so it reads as feed rather than as small lights.

## Per-object notes
(Pixel coordinates are in the 1280x800 frame.)

### kennels-washroom, version A
- Feed: lies below the rim, crest about y~364, x 297-515. Dark trough floor shows between pellets, so it reads as almost empty at 1x. Pellets are isolated pale dots rather than a mass.
- Scoop bowl: (418-432, 368-374), a dim grey-blue lump sunk among the pellets with no rim highlight and no visible inside. It is hard to read as a bowl.
- Scoop handle: straight stick from (432,368) to (455,350). Even width with no taper, and it ends bluntly.
- Spill: every pellet sits on one row at y~444-448 (x 290-530) and reads as a dotted line. Bright blobs at the trestle feet (305,446), (339,446) and (481,447) read as caps on the legs, not feed. Almost all of it is in the near-black shadow.

### kennels-washroom, version B
- Feed: heaped above the rim, crest y~358-362, x 297-515. Its top edge is a regular row of evenly spaced nubs, like a picket. The ridge is level from end to end with no mound, and the pellets are all one size and tone.
- Scoop bowl: (416-434, 367-375), a lit silver oval with a dark inside. It reads as tin but lies flat on the heap like a sticker, with no tilt into the feed and no shadow on it.
- Scoop handle: same straight stick as A, (432,368) to (455,350). No taper, no lit edge, and it crosses the far rim without casting a shadow.
- Spill: scattered at varied depth, e.g. (290,445), (317,442), (369,447), a cluster at (407-450,436-440), (494-501,444) and (527,441). The centre cluster still reads as a short dashed row, and most of the spill sits in deep shadow under the trough, where it is barely visible at 1x. The pellets are all one oval size and slightly glowing.

### kennels-kennels, version A
- Feed: full heap above the rim, x 590-980, crest y~503-508. The crest is a regular row of identical nubs. The heap is a level ridge with no central mound or slumped ends, and the pellet size is uniform. At the left end (590-600,510) it meets the rim with a straight hard edge.
- Scoop bowl: (815-835, 517-526), a bright tin oval with a dark inside that reads at 1x. It sits flat on top with no tilt and casts no shadow on the feed.
- Scoop handle: straight stick from (835,517) to (878,481). Uniform width with no taper or lit edge. It is drawn over the bin face and casts no shadow there.
- Spill: varied-depth clusters, e.g. (612-625,650), (640,647), (731,652), (785-800,647), (852-870,653), (990,647). The trio at (852-870,653) still reads as three beads in a row. Nearly all of it is in the black shadow under the trough, none is on the lit floor in front, and the pellets are one size and pale yellow like small lights.
- Feed bin lid: a grained plank (795-955, 405-432) that reads as wood. A black square hasp at (803-810, 430-448) reads more like a hole than hardware. The lid's front edge is ragged and dashed at y~428-432.
- Feed bin box: identical green planks, (795-945, 432-510). A bluish-grey plate at (873-897, 432-443) reads as a smudge. The bin's foot is hidden behind the heaped trough feed, which is fine but shows no contact shadow.

### kennels-kennels, version B
- Feed: a thin layer below the rim, crest y~510-514. Gaps show the trough floor, and the pellets are scattered dots. At 1x it reads as an almost-empty trough.
- Scoop bowl: (815-833, 516-524), a dull bluish-grey patch half-buried. No rim highlight, and it does not read as a bowl.
- Scoop handle: same straight stick as A, (835,517) to (878,481). No taper, no lit edge, no shadow.
- Spill: one dotted line at y~645-652 across x 565-990. Bright blobs at the trestle feet (597,648), (653,648) and the right foot (~965,650) read as leg caps. All of it is in deep shadow.
- Feed bin lid: a smooth green cylinder with one highlight stripe (795-955, 405-430) that reads as a pipe or rolled mat, not a board. Under the lid, a dotted orange row at (795-945, 428-432) reads as beads, not feed in the bin.
- Feed bin box: same as A, with the same blue-grey smudge plate at (873-897, 432-443).

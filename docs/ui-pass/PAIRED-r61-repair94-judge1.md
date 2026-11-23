# P94 -- judge 1 (rooms, paired A/B)

Method: read RUBRIC.md and the four samples (UI/title, mainMenu, selectCompanion, selectKid), then each pair at 1x. A pixel diff put every A/B difference inside one 10-50 px band at the foot of the far wall (y about 285-335). I cropped that band at 4-7x, nearest-neighbour and brightness-boosted, A above B or A left of B. Crops are in `C:/UILOOP/s22/P94/_work/`. Everything outside that band is pixel-identical in all five pairs.

crypt-catacomb: B by 1 -- the plinth course either side of the dark doorway is cut into blocks with visible vertical joints and a few chipped bites in its lit top edge in B, where A's is one continuous lit bar with almost no joints.
crypt-chapel: A by 1 -- the plinth course either side of the red altar has distinct vertical block joints and a highlight that breaks block by block in A, where B's highlight runs as one smooth bar with joints barely visible.
greenhouse-conservatory: B by 2 -- the coping along the far wall foot is a lit stone course with a warm face and block joints in B, where A has a thin bright line over a near-black slot (face luminance about 6-11 in A against 18-22 in B), and the difference shows at 1x.
greenhouse-palm: B by 1 -- the coping is a laid course with joints and a lit face that the teal iron columns stand clearly in front of in B, where A's coping is one smooth pale bar that seems to slice across the columns.
greenhouse-vine: A by 1 -- the stone coping along the brick wall's foot, centre-right and far right, shows block joints in A, where B's is smoother and brighter and reads more as one bar.

### PATTERN
In every pair the better version is the one whose wall-foot course reads as LAID STONE. That means vertical joints at block intervals, a highlight that breaks at each joint, and a lit face under the top arris rather than a black slot. The worse version is a single smooth bar, either a thin bright line over darkness or a continuous highlight with the joints washed out. Neither version wins on every screen, so whichever change this is, it helps the greenhouse's dark slot and costs joint contrast in the chapel and the vine wall. What the better versions need next: (1) joint contrast held on every wing, so the 1 px joint reads at 1x and not only at 4x; (2) chips large enough to read as chips, since at 1x they are 2-3 px notches that only add noise; (3) one colour for an object standing in front of the course from top to foot (the palm house columns shift from yellow-green to teal where they cross it).

## Per-object notes

- **Catacomb, far-wall plinth beside the doorway (x 520-800).** A has a strong continuous lit top arris that reads as a ledge with depth, but the face under it is uniform and nearly jointless. B has a slightly dimmer top, vertical joints every block, and two or three semicircular chips bitten into the arris. B reads more as stone at 2x and above. At 1x the two are almost the same; the joints are faint and the chips do not register.
- **Catacomb, doorway.** The course stops cleanly at the black arch in both. No sliver.
- **Catacomb, right altar/tomb (x 880-1060).** The difference there is under 5 levels and invisible. No change to its edges.
- **Chapel, plinth course either side of the red altar.** A shows block joints (dark 1 px verticals) and a highlight broken per block. There is also a faint lower edge line, so the course has a top, a face and a foot. In B the top highlight is one even bar and the joints are mostly gone.
- **Chapel, altar edges.** In both, the course ends 2-3 px short of each side of the altar, leaving a dark vertical strip. It reads as the altar's shadow side and not as a hole, and it is identical in A and B.
- **Chapel, right-hand lectern stand (x about 805).** Its thin pale post runs down in front of the course in both. It reads as a post, the same in A and B.
- **Conservatory, coping across the whole back (x 280-1020).** A is a bright 2 px line with an almost black band under it, a bar over a slot. B has a lit top, a warm terracotta face divided into blocks, and small chips. This is the clearest win of the five and it shows at 1x.
- **Conservatory, lamp post in front of the coping (x about 562).** Its glare blows out the course in both. B's joints resume right beside it. No sliver.
- **Palm house, coping (x 350-1135).** A is a smooth pale bar with a dark slot under it. B is a course with block joints, a lit face and a couple of chips.
- **Palm house, iron columns (x about 694, 808, 1040).** In A the pale bar crosses each column, so the column looks cut and tinted where the bar passes. In B the column runs unbroken down in front of the course and reads as the object. However, its colour changes from yellow-green above to teal over the course.
- **Vine house, stone coping at the foot of the brick wall (x 640-1000 and 1080-1280).** A has visible vertical block joints and a slightly darker, more modelled face. B is brighter, smoother and nearly jointless, so it reads closer to a single bar. Planters and ferns in front are unchanged.
- **Vine house, far right where the coping meets the right wall (x 1180-1280).** B is a little darker at the foot (y 325-332). It neither helps nor hurts.

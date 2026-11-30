# P137 -- judge 1

In every pair the two versions differ only in the runner or carpet on the floor. The difference boxes all fall on the runner, and the rest of each room is pixel-identical.

foyer-parlor: B by 2 -- the runner: B's octagonal guls, half-guls at the field edge, alternating rosette and diamond border and visible weft rows read as a woven carpet, while A repeats one flat target-ring medallion.
foyer-stair: B by 2 -- the runner beside the square rug: B's guls and cross-rosette border carry a real carpet design into the near-right floor, while A's concentric rings look printed.
foyer-gallery: B by 2 -- the runner on the right: B's guls and stars read as carpet in the mid and near floor, although its far border goes blank where A's diamonds keep reading.
heart-heart: A by 3 -- the runner: A's green vine-and-heart border, heart medallions and knotted pile are crisp and belong to this wing, while B is the generic smudgy target-ring runner.
heart-gallery: A by 1 -- the runner on the left: A's heart medallions and vine border are crisper near the candelabrum, but its far half fades almost blank where B's rings keep reading.
heart-stair: A by 3 -- the runner on the right: A's hearts, vine border and visible pile under the candle tray beat B's blurred rings and diamonds.
heart-memory: A by 2 -- the runner: A's heart medallions and vine border are rich in the near and mid floor, but its far border turns into a plain green band.
sleeping-dormitory: A by 1 -- the runner: B's kilim is the more convincing weave near the camera, but its far half falls to a blank dark band, while A's moon-and-star roundels match the toy chest and carry pattern all the way to the wall.

## Group 1: runner / carpet on the floor

- foyer-parlor: B by 2 -- the guls, half-guls and alternating border motifs with weft rows beat a single repeated ring and diamond.
- foyer-stair: B by 2 -- same: the gul design and rosette border beat the printed rings, and both runners sit cleanly under the square rug.
- foyer-gallery: B by 2 -- the near and mid pattern is far richer, but B's border blanks out at the far end.
- heart-heart: A by 3 -- the themed vine and heart border, the heart medallions and the visible knot pile beat the generic rings.
- heart-gallery: A by 1 -- crisper and themed near the camera, but it fades to plain red and green in the far half.
- heart-stair: A by 3 -- the themed medallions and border, crisp, with visible pile.
- heart-memory: A by 2 -- themed and crisp near the camera, but the far border is blank.
- sleeping-dormitory: A by 1 -- the pattern runs the full length and the theme matches the toy chest; B weaves better near the camera but its far half is blank.

## Per-object notes

foyer-parlor
- A: the medallions are flat concentric target rings (630,700), (630,595), and the field is mottled noise with no weave. At the far end the border diamonds alias into a chevron "zipper" (585,370) and (705,370), and the far rings alias into eye shapes (640,360).
- B: the far border stops carrying motifs above y~450 and becomes a blank dark band (560,400) and (720,400). The far guls smear into horizontal bars (640,375). The guls are flat and uniformly tan with no shading or wear, which reads as a decal (620,720). The half-guls at the field edge sit right against the inner guard line (480,655) and (775,655). The outer red band A has is gone, so the dark border meets the floor with only a hairline gold edge (330,770).

foyer-stair
- A: the rings look printed (930,690) and (1070,560), and the near border diamonds stretch into rectangles (505,750).
- B: the near gul is flat and unshaded (910,720). A gul partly under the square rug's corner reads as a pentagon (1050,580). The far border goes blank beyond (1000,430).

foyer-gallery
- A: the rings are flat (1190,610) and (990,545). The far section is dim but its border diamonds still read (520,390).
- B: the far border is a blank dark band from (470,365) to (590,415). A half-gul's dark fill crosses the inner guard line at (1110,640).

heart-heart
- A: the field's knot grid is a perfectly regular dotted lattice, which reads stamped (700,700). Above y~420 the far border loses its vine and becomes a plain green band (575,420) and (745,420). The medallions above y~400 vanish into dark smear (640,380). A trefoil bar (610,775) and then an end panel sit at the frame foot, cut by the frame (605,795).
- B: the target rings are generic and soft (615,685), with blurred mottled noise across the field. The far border diamonds alias into chevrons (560,400).

heart-gallery
- A: past x~400 the far half of the runner is faint, with the medallions barely visible (420-550, 430-470). The upper (far) border reads as a plain green stripe with no vine (150-350, 500-520). The red is very saturated beside the dark parquet (100,560).
- B: the rings are soft but legible to (520,440). The border diamonds are noisy (150,590).

heart-stair
- A: the flat-topped "shield" medallion reads as a diamond cut off by the trefoil bar above it (975,670), and that bar floats with no tie to the stem (1000,625). The knot grid is regular (1100,760).
- B: the rings are blurred (945,700) and (1020,580), and the border diamonds are mushy (1230,700).

heart-memory
- A: the near diamond medallion is lopsided, skewed beyond perspective (515,745). The shield medallion's heart is irregular (720,620). The far border is a plain green band beyond (1000,460), and the far medallions are barely visible (930,490).
- B: the generic rings are soft (610,690) and (745,595).

sleeping-dormitory
- A: the field is mottled noise with no weave (640,700). The cross motifs are plain plus signs (480,670) and (740,675). The far roundels alias into stacked rings (640,400). The near border zigzag is crisp (330,760).
- B: above y~440 the far half of the runner falls to a blank dark band, field and border alike (640,400). The sawtooth border is lost above (520,530). The near stepped diamonds and the weft rows are crisp and convincing (625,650). The rug is muted brown-red and reads dimmer than the floor beside it (420,700).

### PATTERN
The better runners carry a real woven design: guls, half-guls cut by the field edge, alternating border motifs, visible pile or weft, and in the Heart and the nursery a motif drawn from the wing itself (hearts and a vine, moons and stars). The worse ones repeat one flat medallion, the target ring, over mottled noise. Every new design has the same weakness: its pattern drops out in the far third of the runner, where the border goes to a plain band and the field to blank red or black, while the old ring runner kept reading. The three things the better runners most need are:
1. Keep the border motif and field medallions alive all the way back to the wall, with a MIP/LOD that thins them rather than dropping them.
2. Give the medallions some wear and shading, plus pile that varies instead of a stamped dot lattice, so they do not read as flat decals.
3. Finish the ends and edges cleanly: half-motifs should stop at the guard line rather than overlap it, and runner ends need a fringe or end border, not a trefoil bar.

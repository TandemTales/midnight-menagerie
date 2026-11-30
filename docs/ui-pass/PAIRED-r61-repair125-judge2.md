# P125 -- judge 2

Viewed B first, then A, in each room. The two versions are the same everywhere except the workbenches' back boards: the tools hung on them, and the lamps and lanterns standing on them. The room shell, floor, crates, oil cans, floor lanterns and hanging lamps are pixel-for-pixel the same.

lampworks-boiler: B by 2 -- on the near right bench (740-1180, 560-650) B's oil lamps have round, shaded brass bellies, the lanterns are caged red and green with a bail, and the coiled wick has its turns; A's are flat olive cut-outs, two identical red stickers, and a plain yellow hoop.
lampworks-reflector: A by 2 -- on the right bench (760-1150, 350-430) A's lamps are shaded brass with a lit belly, its lanterns are caged and its coil is wound, where B shows flat pale-olive silhouettes and a bare ring.
lampworks-wax: A by 1 -- the central bench (715-1010, 240-300) carries round, shaded lamps and a wound coil in A against flat pale discs and a hoop in B; it sits mid-distance, so the gap is smaller at 1x.
lampworks-lampworks: B by 2 -- on both big benches (50-480, 300-395 and 850-1245, 275-355) B's lamps, lanterns and rope coil are modelled and lit, while A's read as flat cut-out stencils pasted on the boards.

## Group preferences

### 1. Back boards and the tools hung on them (hammer, pliers, files, ring or coil)
- lampworks-boiler: B by 2 -- B's coil is a wound rope with visible turns and its files have handles; A has a flat yellow ring and bare dark bars for files.
- lampworks-reflector: A by 2 -- A has the wound coil and handled files; B has a flat ring and stick files.
- lampworks-wax: A by 1 -- A's coil has turns, B's is a hoop; the hammer and pliers are close to the same.
- lampworks-lampworks: B by 2 -- B's coils (about 415,345 and 1170,312) are wound rope; A's are plain hoops, and its files are blue-grey rods.

### 2. Lamps and lanterns standing on the benches (bodies, glass, light)
- lampworks-boiler: B by 3 -- B's brass bellies are shaded and round, its lanterns caged with a bail; A's lamp bodies are flat olive discs with a pen line through them, and its lanterns are flat red stamps.
- lampworks-reflector: A by 3 -- A's lamps are volumetric brass and its lanterns are red and green and caged; B's are flat pale silhouettes.
- lampworks-wax: A by 2 -- A's bodies are round and lit warm on one side; B's are flat pale-yellow discs.
- lampworks-lampworks: B by 3 -- B's lamps are modelled and its green lantern differs from the red one; A's two lanterns are identical red stickers, and its lamps are flat discs that the lit chimney blooms over.

## Per-object notes

Coordinates are x, y at 1280x800. "Shaded" means the version with round, lit lamps (boiler B, reflector A, wax A, lampworks B). "Flat" means the other version (boiler A, reflector B, wax B, lampworks A).

**The flat version**
- **Lamp bodies.** They are single-tone olive or pale discs on a stalk, with a dark pen ring. They read as decals, not brass.
  - boiler A: (910, 615), (985, 615), (1140, 615)
  - reflector B: (908, 400), (980, 405), (1120, 405)
  - wax B: (822, 278), (870, 278), (925, 278)
  - lampworks A: (222, 365), (298, 365), (460, 365), (992, 325), (1065, 325)
- **Pliers drawn over a lamp.** The pliers' line crosses straight over the flat lamp body, so the two flatten into one shape.
  - boiler A: (895, 610)
  - lampworks A: (985, 330), (205, 360)
- **Lanterns.** Two identical red lanterns per bench, flat and with no cage bars. They read as stamps.
  - boiler A: (832, 610), (1065, 612)
  - reflector B: (837, 400), (1050, 400)
  - lampworks A: (135, 355), (378, 355)
- **Ring.** A plain flat yellow hoop. It does not read as coiled wick or wire.
  - boiler A: (1097, 597)
  - reflector B: (1082, 385)
  - wax B: (947, 265)
  - lampworks A: (412, 340), (1170, 310)
- **Files.** Bare blue-grey bars with no handle or tang.
  - boiler A: (1015, 595)
  - lampworks A: (322, 345)

**The shaded version**
- **Lit chimneys blow out.** The lit chimney is a blown white blob that hides the lamp's collar and burner.
  - boiler B: (910, 590)
  - lampworks B: (215, 332), (992, 300)
  - reflector A: (908, 378)
- **Coil on the far left bench.** It is half hidden behind the lantern and reads as a crescent, not a coil.
  - reflector A: (347, 261)
- **Orange speck at a lamp foot.** A small orange speck of light under the middle lamp reads as a stray spark.
  - wax A: (870, 288)
- **Files stay thin.** The files are still very thin and pale, near-hairlines at 1x.
  - lampworks B: (322, 345), (1100, 318)

**Both versions**
- **Glass rings lying on the bench.** Three glass rings lie flat in a row. They are pale cyan outlines with no glass body or shadow, and read as spectacles.
  - reflector: (982, 317)
  - lampworks: (915, 337), (1210, 337)
- **Cold band on the back board.** A cold light-blue band runs along the top of the back board, like a stripe painted on the wood.
  - boiler: (250, 353)
  - reflector: (930, 283)
- **Hammer.** The head is a flat grey T bar with no claw or face.
  - wax: (858, 257)
  - boiler: (970, 585)

### PATTERN
In every room the better version is the one whose bench lamps and lanterns are modelled: round brass bellies with a lit side and a dark side, caged lanterns with a bail and a second colour, and a rope coil with turns instead of a flat hoop. The worse version pastes flat single-tone cut-outs on the board, which read as stencils even at 1x. The modelled version most needs these three things next:
1. A lit chimney that keeps its glass edges and the burner collar instead of blooming to a white blob.
2. Files and pliers with real width and a handle, so they hold up at 1x.
3. The loose glass rings given a body and a shadow, with the cold blue band on the back boards' top edge removed.

# PS30 -- judge 2 (rooms, paired)

Samples studied first: UI/title.png, UI/mainMenu.png, UI/selectCompanion.png, UI/selectKid.png. Each pair was viewed whole at 1x, then a per-pixel difference map located the changed regions, which were cropped side by side at 3-4x (crops in `_work2/`).

passages-passage: A by 1 -- the near right crate under the hall table (1015-1075, 372-442) has lit battens and a modelled front in A (mean lum 40 vs 27), where B's sits as a flat dark box; A's near book piles (30-300 / 850-1115, 545-680) are also slightly warmer.
greenhouse-conservatory: A by 2 -- A carries the mossy, lamp-lit flagstone floor with its puddles all the way to the far wall and closes it with a lit coping line (250-1020, 300-390); in B that whole band is a black void between the planters and the glass wall.
crypt-catacomb: B by 1 -- B runs a lit plinth course along the foot of the far ossuary wall and brings a warm floor strip up to it (450-900, 305-335); in A the wall stops over a black gap. B also chips the stone bases of the skull pyramid and the right gravestone ledges (395-640, 520-540; 770-1060, 470-495).
ballroom-ballroom: B by 1 -- B adds a gold-lit skirting at the far wall's foot and carries the checker floor back to meet it (190-1140, 308-334); A leaves a dark unlit strip, so the stage wall floats.
attic-attic: B by 1 -- the near trunks' ends get recessed panels and their straps get stitching in B (teal trunk 120-210, 470-630; blue trunk 910-1000, 450-590; red trunk 240-290, 380-490), so the end faces stop reading as flat dark planes. It is subtle at 1x.

### PATTERN
Every win here closes a junction or puts painted detail on a face that was flat: the floor now meets the far wall in the greenhouse, crypt and ballroom, and trunk ends and crate fronts carry panels, stitching and lit battens. The losing versions leave a black strip at the wall foot or an unlit flat face. The samples are made of surfaces that are painted all the way into their corners, and at 1x these rooms are closest to them where nothing falls to black. Next: (1) the near floors themselves still read as tiled textures rather than painted boards or flags, worst in the bathhouse, kennels and lampworks; (2) foliage and soft goods (topiary, hay, draped cloth) are flat silhouettes beside well-modelled hard props; (3) side-wall bases and corners in the darker wings (sleeping, attic, bathhouse) still drop to near-black and need the same wall-foot treatment the far walls just got.

## Weakest across the house

Looked at all 17 `S30f/SURVEY-room-*.png` at 1x.

1. **Bathhouse** -- the near floor (0-760, 630-800) is the weakest surface in the house. It is a flat grid of untextured squares in pale milky green, mud brown and slate blue, with no grout depth, wet sheen or wear. It reads as a CSS checkerboard under a colour wash, not painted tile. It also sits next to the left towel-horse group, which the frame edge cuts (0-190, 365-610), leaving a fragment whose draped sheet is a grey smear.
2. **Hedge maze** -- the near-left topiary (60-215, 440-760) is a single flat dark-green silhouette shaped like crumpled paper, on a grey stub trunk. It has no leaf clumps, no lit side and no layering, and it is the largest object in the left half of the frame. The lawn around it (0-450, 330-800) is a flat, slightly milky grey-green.
3. **Kennels** -- the two near hay bales (225-580, 450-690) are hard-edged boxes. Their straw is a smeared, blotchy brown pattern with no strands catching light, and the loose straw at their base (310-560, 675-690) is a ragged paper cut-out. The near floor below them (0-1280, 690-800) is a murky dark orange with no plank or flag definition.

## Per-object notes

- **Passages, crates (both sides, 290-1120, 265-445):** the B/A difference is lit battens and corner hardware on the near crates. A's near-right crate now reads as an object. The back-row crates around the far lamp-posts are still small grey cut-outs.
- **Passages, book piles (30-415, 550-680; 850-1230, 545-670):** strong and readable at 1x, the best near props in the pair set. Spines, labels and the open book all hold.
- **Greenhouse, back floor (250-1020, 300-390):** A's lit flags and puddles are the single largest improvement in this set. Without them the room has a black hole behind the fountain.
- **Greenhouse, front railing (0-1280, 705-800):** it still runs across the whole foot of the frame and cuts the near planters (190-600 and 745-1145, 670-710) into strips. It is the room's main fragmenting element.
- **Greenhouse, right-edge planters (1150-1280, 560-760):** cut by the frame edge into partial pots and leaves.
- **Crypt, far-wall foot (450-900, 305-335):** B's plinth course grounds the ossuary wall. Without it the archway and niches hover.
- **Crypt, skull pyramid base (395-640, 495-545):** B's chips on the base slab add wear and are visible at 3x only. The skulls themselves are clean and readable.
- **Crypt, open graves (0-360, 455-560; 750-1130, 495-660):** they read well at 1x, with crisp lit rims and painted interiors.
- **Ballroom, far-wall skirting (190-1140, 308-334):** B's gold line is narrow but makes the wall stand on the floor.
- **Ballroom, near chairs (885-1215, 445-715):** they are well modelled, but their shadows are the weakest part of the near floor. They are faint, so the chair feet barely touch.
- **Ballroom, fallen fans (340-470, 600-625; 710-820, 525-540):** grey smudges at 1x that do not read as objects.
- **Attic, trunks (0-290, 335-630; 910-1090, 390-590):** B's panelled ends and stitched straps are the right direction. The trunk lids (teal 0-200, 465-520) are still smooth gradients.
- **Attic, rolled rug (665-1235, 628-735):** it reads, but the frayed end (1195-1235, 635-725) is a flat grey zig-zag cut-out.
- **Attic, straw hat and suitcases (280-470, 440-685):** the hat reads. The suitcase stack's lower case (305-470, 590-685) is an unlit striped block.
- **Bathhouse, tubs (330-1280, 300-660):** the copper tubs are the room's best objects, with good rims and water. The far row is fine.
- **Hedge, urns on plinths (15-115, 280-475; 880-1000, 315-555; 1100-1240, 490-750):** crisp and well lit. They show what the topiary should match.
- **Kennels, doghouses (100-360, 210-470; 985-1260, 225-460):** well drawn, with plank lines, nameplates and straw inside.
- **Kennels, feeding trough (580-1005, 505-655):** reads well.
- **Sleeping, left wall (0-200, 280-480):** the beds recede into near-black. It is the darkest room overall (mean luminance 24.8).
- **Lampworks, near floor (0-1280, 660-800):** large flat grey-brown flags with dark joint lines. It is acceptable, but it has no painted wear.
- **Lampworks, hanging lamps (140-440, 0-90):** blown-out globes at the top edge, slightly hazy.
- **Foyer, heart, study, graveyard, kitchens:** the strongest rooms. In each one the floor meets the far wall, the near props have feet and shadows, and nothing important is cut by the frame.

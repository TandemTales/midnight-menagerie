# S34 — the three weakest fight rooms (judge w1)

Samples studied first: title.png, mainMenu.png, selectCompanion.png, selectKid.png.
All 17 captures in C:/UILOOP/s22/S34f looked at in full at 1x, then cropped at 2x
(crops are in C:/UILOOP/s22/S34w1/). I ignored the harness labels along the foot.

## Rough order, best to worst

1. **study / library**: crisp, dense shelves on two levels, a moonlit window, a well drawn rug, and the floor holds its dark.
2. **greenhouse / conservatory**: the most drawn detail in the house: glass ribs, ferns, urns, the fountain. Dark, but it stays dark rather than milky.
3. **heart / heart**: the portrait gallery, candle clusters and statues stage well. The urn and pedestal are plain.
4. **nursery / nursery**: the animal frieze, toy shelves, fireplace and rocking horses. The floating alphabet blocks are the weak part.
5. **hedge / hedge**: the repaired walls, path and lawns hold up. Clean night light.
6. **graveyard / yard**: the sky, moon, chapel and mansion are strong. The right half of the ground is weak (see the list below).
7. **attic / attic**: the beams, rose window and telescope are good. The hatbox stack and the small back crates are boxy.
8. **pumpkin / courtyard**: the sky and mansion are strong. The floor is flat brown flagstone, and the bales and sprigs repeat.
9. **sleeping / dormitory**: the arched window and runner work. The side walls sink into murk.
10. **foyer / parlor**: the fireplace and portraits work, but a milky blue-grey haze sits over the right half of the floor.
11. **lampworks / lampworks**: busy and warm overhead. The "LAMPS" crates are stencilled boxes on a soft, flat floor.
12. **passages / passage**: the runner is good. The walls are lined with identical small grey crate boxes.
13. **bathhouse / bathhouse**: the windows are good. The floor is a saturated flat cyan and blue checker, and the towels are flat stripes.
14. **ballroom / ballroom**: the back wall and orchestra balcony are strong. The floor is a flat checker carrying stamped petals and smeared fans.
15. **crypt / catacomb**: the walls and loculi are good. The front third is an empty, soft brown smear.
16. **kennels / kennels**: the murkiest room. Highlights top out near luma 110 (the lowest in the house), and the floor is smeared slabs with a stamped straw scribble.
17. **kitchens / kitchen**: one red-orange wash. Its focal object, the range, is a flat dark slab with white decal half-moons.

## The three weakest

### 1. Kitchens and Cellars: the range / hearth, x 465–855, y 95–320 (and the pan shelf above it, x 420–850, y 10–45)

**What it reads as now:** a dark brown box pasted on a brick wall. It has four flat cream half-moons, a bright blocky orange grille in the middle, and two empty rounded rectangles for oven doors. The "copper" on the shelf above is a row of glowing orange blobs and bars that stair-step like stamps.

**Values:** the range body is one dark value (luma about 15–30) with no iron sheen or reflected light. The only light is the grille, which jumps to near-white (p99 about 230) with no falloff onto the hearth or the iron around it. So the focal object of the room has a black hole and a hot spot, and nothing in between. The bricks around it get the same red wash as everywhere else, so the range does not separate from the wall.

**Edges:** they are all ruler lines: the hood arch, the rail and the door outlines. There is no bevel, rivet, handle, hinge or soot edge. The half-moons are hard-edged flat fills, so they read as decals.

**Light:** the fire lights nothing. No cone on the floor, no glint on the brass rail, no ember glow on the inside of the hood.

**The richer replacement:** paint it as a black-iron kitchen range set into a soot-darkened brick arch.
- The hood becomes riveted iron plate with a rolled lip catching a cold blue-grey sheen from the windows.
- The rail becomes a polished brass towel bar with a hot specular dot over the fire.
- The oven doors get embossed panels, brass latch handles and hinge straps, each with a thin warm rim light on the edge nearest the fire.
- The four half-moons become warming-oven doors with brass rims and smoked glass showing a dim amber interior.
- The firebox gets layered coals: black, then oxblood, then orange, with yellow cores. Flame tongues lick the top bar, and a fan of orange light falls onto the hearth stones and the near rug edge.
- A soot plume darkens the bricks above the hood, so the range has a near-black frame instead of sitting flat on the wash.
- On the shelf, the blobs become real copper pans and moulds: dark interiors, a curved rim highlight and a rivet at the handle, hung at slight angles.

### 2. Kennels and Animal Ward: the foreground floor, x 180–1000, y 600–800 (with the trough's shadow, x 560–1000, y 600–700, and the straw patches at x 0–90, y 680–720 and x 1100–1280, y 515–580)

**What it reads as now:** a blurred brown floor with a rectangle of orange cross-hatching stamped on it (the "straw"). There is a pure-black hole under the trough and the front bale. The straw patches left and right are the same hatch texture, cut to a shape.

**Values:** the slabs sit at one mid brown (median luma about 40, highlights under 95), and the whole room peaks at about 110. Nothing is brighter than a dull tan, and nothing between the stones and the void is properly dark. The shadow under the trough is a flat 0, with no board, bowl or floor texture inside it, so it reads as a hole rather than shade.

**Edges:** the slab joints are soft and smeared. Every straw stroke is the same length and angle, so the hatch stair-steps as a uniform pattern. The patches end in a hard cut-out outline, which is what makes them read as stamps.

**Light:** the floor carries a general orange wash, with no lantern pool, no rim light on the stones, and no light passing through the straw.

**The richer replacement:** paint loose bedding straw over worn flagstones.
- Individual stalks in three values: dark ochre underlayer, mid gold, pale cream tips. They are bent, crossed and clumped into drifts that pile against the bale feet and the trough legs, then thin to scattered single stalks over bare stone. Each drift gets its own soft contact shadow.
- The flagstones get chipped bevelled edges catching warm light, worn hollows, dark grime in the joints, and a few spilled kibble pellets and a dropped brush.
- A lantern pool of warm gold from the post lamp (around x 535, y 240) reaches into the foreground and gives the floor its brightest values, around luma 150–170.
- The trough's shadow becomes a deep warm brown, not black. Inside it, the underside planks, a tipped water bowl with a glint on its rim, and straw ends are just readable.

### 3. Crypt and Ossuary: the front floor, x 0–1280, y 560–800 (between the sunken graves and the frame foot)

**What it reads as now:** a big, empty, soft brown plane. Four or five huge flagstones with blurred dark joints are covered in a mottled cloudy noise, like a sepia photo filter. About a third of the frame has nothing on it.

**Values:** median luma is about 43 with little spread. A brown haze lifts the darks (p1 is above 3 even here), so the foot of the frame looks milky-sepia where it should deepen to an inky floor. Nothing here is lit or truly dark.

**Edges:** the joints are wide, soft, smeared strokes. There is no chisel edge, no bevel and no crack. This is the "soft, smeared" failure, which is worse than stair-stepping.

**Light:** the candles on the ledges and the altar candelabrum (around x 1160–1240, y 270–350) cast nothing onto this floor. No pools, no reflections of the lit doorway, no wax.

**The richer replacement:** paint an old ossuary pavement of engraved ledger stones.
- Crisp, chisel-cut slabs with dark, grime-packed joints. Bevelled edges catch candle-gold on the side facing the candles.
- One cracked slab with a lifted corner and a black gap.
- Two or three inset memorial stones with worn carved lettering, a skull-and-hourglass roundel, and a small brass plate with a tarnished highlight.
- Dribbled wax puddles and stub candles at the slab edges, each throwing a small warm pool onto the stone.
- A damp sheen down the centre line reflecting the lit doorway and the skull pyramid.
- Scattered bone fragments and a rib or two in the joints, with moss and nitre crust in the corners.
- The values deepen toward the frame foot through real dark stone (near-black joints and shadowed slabs), not a sepia haze.

## Other objects that read as decals, stamps, boxes or smears

- **ballroom:**
  - The rose petals (x 330–900, y 545–700) are identical red ring-ovals, all stamped flat to the floor.
  - The two dropped fans (x 340–470, y 600–625 and x 715–820, y 522–535) are grey smears with no ribs.
  - The checker squares are flat fills with no grout, wear or reflection.
- **graveyard:**
  - The orange leaves on the right-hand mud field (x 870–1280, y 450–750) are uniform oval dots, a stamp pattern.
  - The faint wavy path lines across that field are smears.
  - The headstone inscriptions are grey dash rows.
- **kitchens:**
  - The potatoes (x 320–640, y 570–625) are smooth airbrushed blobs.
  - The floor tiles (x 0–1280, y 640–800) are a soft orange smear with fuzzy joints.
- **kennels:**
  - The two front bales (x 225–580, y 450–685) are textured boxes with a straight-cut hatch.
  - The trough (x 580–1000, y 505–650) is flat untextured boards.
  - The dog bed (x 20–255, y 450–580) has a pink cushion with a flat bone decal.
- **pumpkin:**
  - The hay bales (x 170–455, y 575–700; x 95–225, y 415–470; x 1100–1250, y 445–510) are flat textured boxes.
  - The green leaf sprigs under every pumpkin are one identical decal, repeated.
- **passages:**
  - The small crates down both walls (x 290–400, y 260–380; x 870–1170, y 260–440) are identical grey boxes.
  - The book stacks (x 30–300, y 555–680; x 850–1110, y 550–665) are flat stamped spines.
- **lampworks:** the "LAMPS" crates (x 75–345, y 545–690; x 730–995, y 515–655) are stencilled boxes. The bench tops are flat.
- **attic:** the hatbox stack (x 290–470, y 490–690) is flat cylinders. The back crates (x 390–470, y 270–365) are plain boxes.
- **bathhouse:**
  - The floor checker (x 0–1280, y 560–800) is saturated flat tiles.
  - The towels on the racks (x 20–230, y 370–600) are flat striped panels.
  - The slatted mat (x 310–765, y 570–660) is a flat plane.
- **foyer:** a milky blue-grey haze lies over the right-hand floorboards (x 880–1230, y 400–700). That is a pale dark.
- **nursery:** the alphabet blocks (x 340–520, y 440–560 and x 765–925, y 580–680) float without contact shadows and read as stamped cubes.
- **sleeping and nursery:** the toy-box star-and-moon front (sleeping x 115–330, y 475–610) is a flat decal panel.
- **crypt:**
  - The skull pyramid's plinth (x 400–630, y 500–540) is a repeated beaded stamp.
  - The tombstone lettering is grey dashes.
- **heart:** the urn and pedestal (x 930–1060, y 390–665) are plain grey cylinders and boxes. The bench (x 95–395, y 455–540) is a flat slab.

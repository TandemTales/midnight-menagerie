# S35: the three weakest fight rooms

Judge: one independent read. All 17 rooms at 1280x800 were looked at in full at 1x, with the suspect regions cropped at 2x to 4x (crops are in C:/UILOOP/s22/S35w1/). The four samples were the bar. Luminance figures are 0-255 greyscale from PIL.

## Rough order, best to worst

1. Study / library: deep, sharp book walls, a crisp rug, a good wing chair. Reads as a painting.
2. Foyer / parlour: strong runner, fireplace, framed portal, warm-to-cold light split.
3. Ballroom: the gallery band and the windows are rich. Let down by its floor litter (see the list at the end).
4. Nursery: dense and detailed (frieze, shelves, horses, alphabet rug), with a good fire.
5. Greenhouse: the iron-and-glass vault is excellent. The floor puddles read as holes.
6. Hedge maze: the hedges and the path are now solid. The urns are a little plain.
7. Attic: the rafters and the moon window are strong. The near props are boxy.
8. Crypt: the vault and ossuary wall are atmospheric. The near floor is an empty tan field.
9. Graveyard: the chapel, the mansion and the stones read well. The dirt is a smear with confetti leaves.
10. Sleeping quarters: the window and runner are good. The beds at far left are murky and see-through.
11. Heart of the house: the portrait wall is good. The statues and candle clusters are lumps.
12. Bathhouse: the arched windows are lovely. The tile floor reads as a flat game grid and the props as scatter.
13. Kennels: much improved; the bales now have stalks. The trough and feed bin are still flat boards.
14. Kitchens: the props are rich, but the top shelf is glowing blobs and the lower floor is a terracotta smear.
15. Passages: the panelling and the runner are strong. The corridor is littered with soft grey crates.
16. Lampworks: the hanging lamps are lovely. The workbench faces are flat icon stickers and the floor is bare.
17. Pumpkin courtyard: the sky and mansion are good. The ground plane is a bare tiled field of cloned pumpkins on black shadow discs.

---

## 1. Pumpkin courtyard (weakest room)

**Weakest region: the near-left hay bale and the floor around it, (165,575)-(465,765).** The same problem repeats at the right bale, (1100,445)-(1250,515).

- **What it reads as now:** a smeared tan box hovering over a black oval. It does not read as a bale of straw standing on flagstones.
- **Values:** the bale face is one mid-dark tan (mean 39, sd 20) with horizontal mottled bands. Those bands read as wet planks or a cardboard carton, not straw. There is no light top and dark side, so the "top" is just a paler strip of the same smear. Under it, the shadow is a pure black ellipse (mean 0.8 of 255) with a hard bottom edge. It sits apart from the bale's foot, so the bale floats. The whole lower-left quarter around it is empty mottled flagstone (mean about 26), with nothing to look at between the bale and the frame foot.
- **Edges:** the bale's outline is soft and smeared, with no stalks breaking the silhouette. The two binding cords are faint brown lines. The flagstone joints are long, even dark strokes, which makes the floor look like a ruled grid.
- **Light:** the bale sits right beside two lit jack-o'-lanterns but takes no warm glow from them. No orange rim on the near edge, no lit stalk ends. The floor shows no candle pool either.
- **Fix, as a richer painted replacement:** paint the bale the way the kennels bales now are:
  - a lit top of crossing gold stalks;
  - a cut end-face of stalk ends: dark ochre pits, with the lit tips cream on the side toward the lanterns;
  - stray stalks breaking the outline on every side;
  - cords that bite into the straw.
  
  Seat it with a contact shadow that is deepest at the foot, plus a warm bounce from the lantern faces onto the straw. Replace the black oval with a warm-brown shadow that fades out under the near face. Fill the bare flagstone between the bale and the frame foot with fallen straw, a trailing pumpkin vine with curled tendrils and two or three cut leaves, and moss in the joints. The jack-o'-lantern glow should pool orange across the stones. That gives the foreground a finished surface instead of an empty floor.
- **Room-wide, same family:** every pumpkin carries an identical green leaf stamp beside it (for example (40,560), (440,515), (630,645), (840,740)), and every pumpkin floats on a crushed-black ellipse. Give each pumpkin a real vine stem running into the next and a shadow that touches its base.

## 2. Lampworks

**Weakest region: the face of the left workbench, (50,295)-(490,395).** The right workbench face, (850,270)-(1240,355), carries the same stickers.

- **What it reads as now:** a row of flat icon cut-outs pasted on a brown board, like a shop sign or a UI strip:
  - two red "lantern" silhouettes with flat blue glass;
  - three olive-green "oil lamp" shapes filled with one flat colour;
  - a flat blue T-shaped "hammer";
  - a flat gold ring;
  - two blue stick strokes.
  
  None of them reads as an object standing on, or hanging over, the bench.
- **Values:** each icon is one flat fill with no shading. The olive lamps are one value top to bottom, and the red lanterns show no light side or dark side. The one lit bulb blows out to 254, with a soft white halo that bleeds across the shape beside it. That halo is the only modelling in the strip. The board behind is near-black brown with no grain, so the icons float on a void (region sd 33 comes almost entirely from icon-versus-board contrast).
- **Edges:** silhouette edges are soft and even all round. Nothing overlaps or casts onto the board. The lamp bases have no feet and no ellipse, and the bench top sits flat across them.
- **Light:** a room full of lit lamps, yet nothing on this bench catches any of that light. The glass has no highlights, the brass no glints, and the wood behind is not warmed.
- **Fix, as a richer painted replacement:** paint the bench as a working pegboard and shelf:
  - a back board of visible vertical planks with grain;
  - pegs and brass hooks, with the tools hung from them by their own shadows;
  - lanterns given volume: a lit glass face, a dark back, a hot rim on the brass cap, a wire bail that catches a highlight;
  - oil lamps with a glass chimney that shows the board through it, a brass font modelled light to dark, and an elliptical foot sitting on a shelf lip;
  - the ring as a coil of copper wire with turns that catch light;
  - the hammer with a wooden haft and a steel head.
  
  Let the one lit bulb throw a warm pool across the boards and onto its neighbours.
- **Same room:** the near floor, (300,690)-(1280,800), is bare flagstone with nothing on it. Fill it with wick spools, a dropped glass chimney, oil stains and brass filings. Both crates also carry an identical "LAMPS" stencil (see the list at the end).

## 3. Secret passages

**Weakest region: the crates scattered down the corridor.** The left cluster is at (290,265)-(400,380), the right cluster at (870,260)-(1080,440), and smaller ones run back to the far door at about (470,250)-(560,315) and (735,255)-(800,300).

- **What it reads as now:** a dozen soft, grey-mauve boxes, all the same, dropped at random on the planks. They read as placeholder cubes or packing boxes, not as stored crates in a hidden passage. They break the corridor's strong one-point perspective and add nothing to the story.
- **Values:** each crate is a pale lilac-grey top edge over a dark muddy face (mean 35-40, sd 26-29), with the same mid value on every crate at every depth. The far crates are not hazier and the near ones are not deeper. The lit tops are a cold grey that belongs to no light in this warm red room.
- **Edges:** the crates are smeared. At 4x the plank lines and the X-brace go soft, and the corner posts blur into the face. Every crate wears the same X-brace stamp. The near-right crate overlaps the side table's leg with no shadow between them, and the crates have no contact shadows, so they slide on the floor.
- **Light:** the two lamp posts and the wall sconces throw warm light, but the crates take none of it: no amber on the near faces, no lit plank ends.
- **Fix, as a richer painted replacement:** turn the scatter into stacked, lived-in storage along the walls:
  - crates stacked two or three high against the panelling, so they follow the perspective lines;
  - lids nailed with visible heads;
  - a lid pried half-open with straw and a candlestick sticking out;
  - stencilled shipping marks varied crate to crate;
  - rope handles;
  - an old trunk with brass corners among them.
  
  Each stack should take amber light on the face toward the nearest sconce and drop a soft contact shadow into the floor and up the panelling. The far crates should go warmer and softer into the haze. Edges must be crisp at 1x, with plank ends and nails drawn in screen pixels.
- **Same room:** the bare plank floor, (150,430)-(430,560) and (850,440)-(1100,540), is an empty band between the runner and the walls. Give it scuffs, a dropped candle stub, wax drips and a draft-blown page.

(Kitchens was a close fourth weakest. Its top shelf of pots, (420,15)-(860,45), is a row of blown-out orange blobs with no shelf under them. Its lower floor, (0,650)-(960,800), is a flat terracotta smear, mean 55, sd 19.)

---

## Other objects that read as decals, stamps, boxes or smears

- **Ballroom, the two dropped fans, (395,600)-(485,625) and (715,522)-(820,540):** grey-pink smears with a dark stick end. They read as puddles or slugs, not folded fans with ribs.
- **Ballroom, the rose petals, (340,540)-(880,700):** one identical red ring stamp repeated about 80 times at the same size and angle, like confetti decals. Paint curled petals in varied shapes, some face-up, with a light edge.
- **Graveyard, the leaves on the dirt, (880,490)-(1280,720):** flat orange ovals all the same size on a smeared tan ground, like confetti again. The dirt itself is a soft smear.
- **Heart of the house, the two statues, (170,125)-(265,315) and (985,185)-(1040,330):** grey draped lumps with no face, hands or carved detail. They read as ghosts or sheets.
- **Heart of the house, the candle clusters, (0,565)-(145,705) and (1175,605)-(1280,735):** flat untextured cylinders with blob flames. There are no wax drips and no melted rims.
- **Kitchens, the top shelf, (420,15)-(860,45):** glowing orange blobs with no shelf. Also the copper pans on the right wall, (880,150)-(1250,195): flat orange discs with no handles turning or rims catching light.
- **Kitchens, the near crates, (60,540)-(285,650) and (965,605)-(1250,735):** plain plank boxes with a flat-shaded face.
- **Lampworks, the near crates, (75,550)-(345,690) and (730,515)-(990,650):** two identical crates, each with an identical "LAMPS" stencil, and identical floor coils, (275,680)-(345,697) and (950,640)-(1030,655), as flat spiral decals.
- **Kennels, the feed trough and bin, (585,505)-(1000,655) and (795,435)-(945,515):** flat boards with a stamped dark band and an untextured tan interior. These are the last box-like props in that room.
- **Pumpkin courtyard, the ivy on the back wall, (140,235)-(960,285):** dark flat cut-out blobs hanging at regular spacing. Also the identical leaf stamp next to every pumpkin.
- **Sleeping quarters, the beds at far left, (0,280)-(470,410):** the quilts and frames overlap with no separation and read as see-through. The patchwork is a flat triangle pattern laid over everything.
- **Greenhouse, the floor puddles, (290,365)-(560,470) and wider:** black ellipses that read as holes in the floor rather than water reflecting the glass roof.
- **Attic, the hatbox stack, (285,445)-(470,685):** three soft-edged drums without lids and seams, and the straw hat sits on them like a sticker.
- **Crypt, the bodies in the wall niches, (240,228)-(300,250) and (1195,212)-(1280,240):** tan sausage decals with no shroud folds.
- **Bathhouse, the floor, (0,600)-(1280,800):** two flat tile colours in large blocks that read as a game grid. Also the slatted mat, (310,570)-(760,660): flat orange stripes.

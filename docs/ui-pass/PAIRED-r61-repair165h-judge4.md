SURVEY-room-hedge-gate: B by 1 -- the far hedge walls seen through the gate arch have a crisp, moon-lit lip under their crowns in B, where in A the crown sinks into the dark wall face with a soft, dim edge.
SURVEY-room-hedge-walk: A by 1 -- the long back hedge wall's crown has a lit, scalloped lip in A that separates it from the shadowed face below; B's crown edge is duller and blurs into the face.
SURVEY-room-hedge-hedge: B by 1 -- the back hedge wall under the moon has a lit edge along the crown's overhang in B, so the cap reads as a solid ledge of foliage where A's melts into the near-black face.

### PATTERN
In all three rooms the two versions are pixel-identical except for a band 1-3 px wide along the lower lip of the far hedge walls' crowns. The better version lights that lip (about +10 to +15 luminance on the changed pixels, slightly more local contrast), so the crown reads as an overhanging ledge with a lit edge rather than a soft blur into the shadow. The gain is real but small; at 1280x800 you have to look for it. What these rooms most need next: (1) the hedge wall faces below the crowns are a near-black mass of identical rounded blobs, and they need drawn leaf clusters, some moonlight variation and a readable base where the wall meets the lawn; (2) the foliage everywhere (walls, topiary balls, cones) reads as soft cotton puffs with no inked edges, so it needs crisp leaf silhouettes, especially on the near side walls at the frame edges; (3) the mid-ground lawn between the path and the walls is a flat, dark, banded green that loses its shapes, so the floor needs drawn detail and contact shadows under the far urns, statue and lamp posts, which currently float lightly on it.

## Per-region notes

The only region that differs in each room is the crown's lower lip on the far and back hedge walls. Floors, path, props (benches, urns, statue, lamps, topiary), the gate's ironwork and pillars, the sky and the caption are identical between A and B in all three rooms (max per-pixel difference 0 outside the bands below).

**SURVEY-room-hedge-gate** (differences in x 377-1013, y 49-155)
- Crown lip of the far hedge walls behind and through the iron arch (both the left-centre wall at about y 70-80 and the right-centre wall at about y 95-115): **B better.** B lights the scalloped underside of the crown in a lime-green rim, so the cap separates cleanly from the shaded wall face, while A's edge is dimmer and softer.
  - Wrong with the winner: the rim has the same width and brightness along the whole crown, ignoring where the moon is, so in places it reads as a drawn outline rather than light. Much of it is also hidden behind the arch's scroll bar, so the gain barely shows at native size.
- A faint patch on the tall narrow hedge column behind the arch's centre (about x 500-520, y 40-70): no visible difference, too small to weigh.

**SURVEY-room-hedge-walk** (differences in x 478-1006, y 44-78)
- Crown lip of the long back hedge wall across the end of the walk: **A better.** A gives the overhanging crown a lit, ochre-and-green edge that defines each scallop, while B's crown edge is duller and runs into the dark face below.
  - Wrong with the winner: the rim is again even all along the wall, which looks slightly like a glow stroke. Under it the wall face is still a near-black field of blobs, so the lip is the only drawn edge on the whole wall.

**SURVEY-room-hedge-hedge** (differences in x 267-924, y 146-205)
- Crown lip of the moonlit back hedge wall (left and centre) and the start of the right-hand wall: **B better.** B's lit lip runs along the overhang and makes the crown read as a solid ledge of foliage against the shadowed face, the clearest of the three improvements.
  - Wrong with the winner: the rim is lit just as brightly on the side away from the moon as on the side facing it, and the thin vertical stems poking above the crown pick up the same rim, so they glint like scratches.

SURVEY-room-foyer-parlor: B by 1 -- the six fleur-de-lis wall hangings: B's red cloth ground sets the gold lattice and lilies apart where A's lit hangings are gold on olive-brown, tone on tone.

### PATTERN
Only one thing differs between the two versions: the field colour of the fleur-de-lis wall hangings. Everything else is pixel-identical, including the floor, runner, chairs, candelabra, cabinet, fireplace, arches and portraits. The better version gives the hangings a distinct cloth colour (red) behind the gold. On the two hangings in shadow that also lifts the ground slightly, from about L15 to L22, so the lattice reads as more than a faint outline, and the dark is still deep rather than milky. Three things the room needs next to get closer to the samples:
1. The left edge: a cut door and door frame, plus a chair cut off at the frame, read as fragments.
2. The far wall and arches are still soft and hazy next to the crisp near floor. The two blue arch openings are flat voids.
3. The upper wall needs real painted ornament and candlelight glow, not a uniform warm grime. The hangings and portraits should carry the samples' gold-frame language more boldly.

## Per-region notes

SURVEY-room-foyer-parlor (diff run with PIL, threshold max-channel > 10; changed pixels lie only in the band y 59-201):
- Two dark hangings at the far left (x 97-262). B is better. Ground mean RGB is (48,22,9)/(59,27,11) in A and (71,33,17)/(82,39,21) in B. Lattice spread (p90-p50 luminance) goes from 43/50 in A to 54/61 in B. The gold interlace and lilies read clearly in B, while in A they nearly sink into a brown-black field. Problem with the winner: the field is still very dark, and the lilies are small and low-contrast at 1280x800.
- Two lit hangings beside the fireplace (x 428-507 and 791-871). B is better. Luminance is the same in both (median about 116), but B's field is a saturated orange-red (saturation 124 vs 112 at left, 106 vs 94 at right). The gold lattice separates from it by hue, whereas A's gold on olive-tan is tone on tone and the interlace muddies. Problem with the winner: under the lamp the red leans salmon-pink and slightly loud against the warm wall, and the lattice's highlight edges are soft (a 1-2 px blur, not engraved).
- Two dark hangings at the far right (x 1039-1207). B is better, by the same mechanism as the far left: ground goes from L18-30 to L25-35 and lattice spread from 42-52 to 52-65. Problem with the winner: the right-most hanging runs into the frame edge, and a third one is a sliver cut at x 1215-1233 that reads as a fragment in both versions.
- Sliver at the top-left corner (x 48-90, y 60-78) and the right edge (x 1215-1233). These are the edges of cut-off hangings, slightly redder in B. No real difference; both are frame-cut fragments.
- Everything else (floor boards, red runner, chairs, candelabra, curio cabinet, fireplace, arches, portraits, door frame): identical in A and B.

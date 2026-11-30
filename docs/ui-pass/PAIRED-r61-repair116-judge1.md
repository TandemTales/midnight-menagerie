# P116 -- judge 1

In all three rooms the two versions differ only at the candle clusters standing on the near floor. Pixel diffs bound the change to those clusters: heart-heart (0-220, 541-775) left and (1110-1280, 580-775) right; heart-stair (0-200, 493-649) and (1010-1200, 493-640); heart-gallery (872-1050, 678-776). Everything else in each pair is pixel-identical.

heart-heart: A by 2 -- A's corner candle clusters are lit cream pillars with wicks, attached flames and a round brass tray under them, where B's are flat olive slabs with flames floating above their tops and no holder.
heart-stair: B by 2 -- B's two floor candle clusters (left foreground, and on the runner at right) are lit, wicked and seated on a brass tray, where A's are dull olive blocks with detached flames standing on nothing.
heart-gallery: B by 1 -- B's single near-floor cluster at the frame foot is lit wax on a tray, where A's is a dim olive block of floating flames; the cluster is small in this frame, so the margin is smaller.

## Candle clusters (group 1)

- heart-heart: A by 2 -- A's wax is lit cream with a lip, a wick and a flame attached to it, and the cluster stands on a round tray with a rim and shadow; B's wax is grey-olive, its flames hover above the tops in square glow boxes, and it has only a thin dark line where a holder should be.
- heart-stair: B by 2 -- the same contrast: B's wax is lit with a drip lip, its wicks and flames are attached and it sits on a tray; A's are slabs with detached flames, and some flames are painted over the bodies of nearer candles.
- heart-gallery: B by 2 -- B's tray and lit wicks seat the cluster on the floor; in A, flames from the back row sit on the bodies of front candles and the cluster has no base.

### PATTERN
The better version in every pair is the one whose floor candles read as real objects. The wax takes the candlelight, each flame grows from a wick at the candle's own top, and a brass tray with a rim and a cast shadow gives the cluster a foot on the floor. The worse version's clusters are flat matte slabs whose flames float in rectangular glows and land on the bodies of nearer candles, so the depth order breaks. Next, the better version needs three things. First, solid wax at the base: the tray's inner rim line shows through the candle feet. Second, the clusters pulled inside the frame instead of cut by its edge. Third, wax with smooth tallow and real drips running down, in place of the grainy white speckle, closer to the samples' melted candles in selectKid.png and selectCompanion.png.

## Per-object notes

Below, "tray version" means the version with brass trays: heart-heart A, heart-stair B and heart-gallery B. "Slab version" means the other one: heart-heart B, heart-stair A and heart-gallery A.

Flaws in the tray version:
- **See-through candle feet.** The tray's inner rim line shows through the lower wax of the candles, so their bases read as glass.
  - heart-heart A: left cluster around (20-140, 675); right cluster around (1180-1270, 707).
  - heart-stair B: left cluster around (0-130, 618); right cluster around (1045-1170, 598).
  - heart-gallery B: around (910-1023, 750).
- **Cut by the frame edge.**
  - heart-heart A: the left tray and its leftmost candle are cut at x=0 (0-12, 600-700), and the right cluster is cut at x=1280 (1262-1280, 655-735). Both corners read as fragments.
  - heart-stair B: the left tray and its outer candle are cut at x=0 (0-10, 545-640).
- **Grainy wax.** White specks on the wax tops read as glitter rather than tallow. It shows most in heart-gallery B (925-1000, 695-725) and on heart-stair B's right cluster (1060-1150, 515-545).
- **Crowded cluster.** In heart-gallery B (905-1025, 695-760), the candles overlap into one mass, and the back-row flames are hard to tell apart at 1x.

Flaws in the slab version:
- **Flat wax.** The wax is flat grey-olive with no light falling on it, so it reads as cardboard tubes.
  - heart-heart B: (0-145, 590-705) and (1180-1280, 630-740).
  - heart-stair A: (0-135, 530-640) and (1045-1170, 520-625).
  - heart-gallery A: (905-1025, 700-770).
- **Detached flames.** There is no wick, and the flames hover a few pixels above the candle tops.
  - heart-heart B: (23, 575) over a top at y=590, and (1200, 625).
  - heart-stair A: (100, 523) and (1070, 503).
  - heart-gallery A: (930, 695).
- **Back-row flames painted over nearer candles.** Flames sit on the bodies of nearer candles, so the depth order breaks.
  - heart-heart B: (12, 623), (123, 648) and (1198, 670).
  - heart-stair A: (13, 587), (46, 577) and (1055, 553).
  - heart-gallery A: (980, 735) and (1010, 713).
- **Square glow boxes.** The glow around each flame is a visible rectangle rather than a soft round halo. Examples: heart-heart B (1188-1212, 612-636), and heart-gallery A (925-940, 688-705).
- **No holder.** There is no holder, only a thin dark ground line, so the clusters do not sit on the floor. This shows in heart-heart B (0-160, 700) and heart-stair A (0-150, 645).
- **Cut by the frame edge.** heart-heart B's left cluster is cut at x=0 (0-10, 600-700), and its right cluster at x=1280 (1265-1280, 640-735).

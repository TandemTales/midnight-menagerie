"""Turn the authored sprite sheets and stills in `animations/` into game assets.

    python tools/prep_sprites.py            # everything but the enemy clips
    python tools/prep_sprites.py --report   # measure only, write nothing
    python tools/prep_sprites.py --enemies  # the enemy stills only
    python tools/prep_sprites.py --enemy-clips [--only butler,door-greeter]

Source (authored, never edited by this tool):
    animations/SS_<slug>_<clip>.png   a grid of animation frames
    animations/sprites/sprite_<name>.png   one still per Companion and Kid
    animations/sprites/enemies/<name>.png  one still per enemy, camelCase
    animations/sprites/enemies/animations/SS_<name>_<clip>.png   an enemy's clips

Output:
    game/assets/sprites/<slug>/<clip>.webp  one atlas per clip
    game/assets/sprites/<slug>/index.json   clips, frame rects, anchor, fps, fade
    game/assets/sprites/stills/<name>.webp  repaired stills
    game/assets/sprites/enemies/<id>.webp   enemy stills, keyed by EnemyDef id
    game/assets/sprites/enemy-clips/<id>/   an enemy's atlases and index.json
    game/assets/sprites/index.json          the manifest the runtime discovers

─────────────────────────────────────────────────────────────────────────────
WHY THIS FILE IS LONGER THAN "SLICE A GRID AND SAVE THE CELLS"

Five things in the source art are wrong in ways that are invisible in a file
browser and glaring at 60fps on a dark background. Each one is measured here
rather than assumed, because three of the five were the opposite of what the
file's appearance suggested.

1.  THE GRID IS NOT SQUARE AND NOT ALWAYS FULL. Every sheet is nine columns.
    The row count varies, cells are usually NOT square (462x360 for affection,
    624x624 for idle), and `attack` is nine-by-eight with only two frames in
    its last row -- 65 frames, not 81. Assuming 9x9 square cells shreds four of
    the nine clips. Rows are recovered by autocorrelating the alpha row
    profile, then every cell is tested for content and the empty tail dropped.

2.  THE MATTE IS CONTAMINATED, AND NOT THE SAME WAY IN EVERY FILE. Measured by
    how colour moves as alpha falls:

      the sheets      saturation collapses 0.47 -> 0.09 toward a neutral grey.
                      They were flattened against a background and cut back
                      out, so every soft edge carries that grey. `attack` is
                      the same defect against WHITE.
      most stills     RGB scales with alpha and hue is preserved: premultiplied
                      (identical, arithmetically, to being flattened on black).
      a few stills    RGB is flat across alpha: already clean, and running a
                      repair on them would only damage them.

    All three are the same equation, S = a*F + (1-a)*B, with a different B, so
    all three invert with one formula once B is known. B is fitted per file by
    weighted least squares against the nearest opaque colour. `CLEAN` files get
    B = None and are passed through untouched -- this classification is the
    whole reason the repair is safe to run over every file.

3.  THE CREATURE IS A CONSTANT SIZE IN PIXELS, NOT A CONSTANT FRACTION OF ITS
    CELL. Content height is 323-380px in every clip while the cell it sits in
    ranges 360-624. Normalising per cell -- the obvious reading -- would make
    the creature change size every time the clip changed. One global scale,
    keyed to absolute source pixels, is the correct transform, and `attack`
    stays legitimately larger because that is a lunge.

4.  THE FRAMES JITTER. Frame-to-frame content centres wander +-4px (idle) to
    +-21px (caution). Some of that is animation and some is the generator not
    placing the subject identically twice; at speed the second kind reads as
    the sprite boiling. The centre track is low-passed and each frame shifted
    onto the smoothed track, which removes the shake and leaves deliberate,
    low-frequency movement alone.

5.  EVERY DEFEAT SHEET GETS BACK UP. All 43 delivered -- 19 enemies, 16
    Companions, 8 Kids -- fall and then stand again, ending within 0.87-1.00
    silhouette IoU of the pose they started from. The clip is a beat that holds
    its last frame, so played whole a death ends with the creature upright and
    alive. Each is cut at its most defeated frame (`cut_defeat`) and holds
    there. This one IS what the files look like; what hid it is that the bug is
    in the last second of a clip nothing else plays.

And one thing is not wrong with the art at all, but with how much of it there
is: a sheet is 81 cells and a fifth of them carry the animation, so each clip
keeps TARGET_FRAMES of them and publishes a frame rate scaled to match, which
leaves every beat lasting exactly as long as it did.

A last step is prophylactic rather than corrective: transparent pixels get
their colour flooded from the nearest opaque neighbour (`_edge_extend`). Their
alpha is zero so they are invisible, but a bilinear tap or a mipmap blends
their RGB in anyway, which is where "I removed the halo and it came back when I
scaled it down" comes from.
"""

import argparse
import hashlib
import json
import os
import re
import shutil
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

Image.MAX_IMAGE_PIXELS = None

SRC_SHEETS = "animations"
SRC_KIDS = "animations/kids"
SRC_STILLS = "animations/sprites"
SRC_ENEMY_STILLS = "animations/sprites/enemies"
SRC_ENEMY_SHEETS = "animations/sprites/enemies/animations"
OUT = "game/assets/sprites"
# NOT under `enemies/`: the enemy-still build removes every file there that is
# not a current still, and would take an enemy's atlases with it.
ENEMY_CLIPS_DIR = "enemy-clips"

# The creature's height in output pixels. Source medians sit at ~330px, so this
# is a ~2.6x downscale: enough for a Companion drawn at 60-80 CSS px on a 2x
# display, which is the size of the slot in `ui/enemy.js`'s hero rig.
TARGET_CONTENT_H = 128

# A KID IS DRAWN MUCH BIGGER THAN A COMPANION and must not lose pixels by
# becoming animated. `ui/enemy.js` draws the Kid rig at `KID_RIG_H = 230` CSS px
# and their stills are built at 256, so 128 would hand an animated Kid half the
# resolution of the still it replaces. Each slug publishes its own `unit` in its
# index.json, which is what `ClipPlayer` scales by.
KID_TARGET_CONTENT_H = 256

# Where a sheet's name and the GAME's slug disagree. `ClipPlayer.clipIndex`
# looks an atlas up by the slug the game uses, so the build has to land there:
# Priya's sheets arrived under the art pass's spelling and the game has keyed
# her as `priya` since data/schema.js was written.
SLUG_ALIAS = {"prya": "priya"}

# AN ENEMY STILL IS KEYED BY ITS EnemyDef ID. The files arrived camelCase --
# `bedframeBeast.png` -- and `EnemyView` asks for `def.id`, which is kebab-case
# (`bedframe-beast`), so the name converts mechanically for nearly all of them.
# These do not: the Wardrobe's id carries its article, the Porcelain Twins
# arrived under their display names, and Spore Puff's file is one lowercase
# word. `tests/enemy-stills/check.py` fails on a file that resolves to no
# EnemyDef, so a new file with a surprising name is a red gate rather than a
# silhouette nobody notices is still a silhouette.
ENEMY_ALIAS = {
    "wardrobe": "the-wardrobe",
    "prim": "porcelain-twin-prim",
    "proper": "porcelain-twin-proper",
    "sporepuff": "spore-puff",
    # The animation sheets (2026-09-13) arrived under their silhouette names. Each
    # was matched by eye against the still of the id it maps to: the same painting.
    "conservatory": "carnivorous-conservatory",
    "rug": "red-carpet-runner",
    "suitcase": "lost-luggage",
    # 2026-09-16. `grandWardrobe` would resolve to `grand-wardrobe`, which is no
    # EnemyDef, and the house has two wardrobes. Matched by eye against both
    # stills: the sheet's idle frame IS `the-wardrobe` -- the multi-door cabinet
    # with lit eyes in every compartment, clawed arms out of three doors and its
    # drawers hanging open. `wardrobe-guest` is the other one, shut and cobwebbed.
    "grandWardrobe": "the-wardrobe",
}

# AN ENEMY IS DRAWN FAR BIGGER THAN A COMPANION, so its still keeps the
# resolution it was delivered at. The boss stage is up to 430 CSS px tall
# (`scenes/combat.css`, the boss arena) -- ~860 device px on a 2x display -- and
# the art came in at the size its tier is drawn: 256 for ordinary creatures, 512
# for the Big Scares, 1024 for two bosses. A CEILING, the way `build_still`'s
# 256 is, and today it binds nothing: the tallest content is The Butler, 1005px.
ENEMY_STILL_MAX_H = 1024

# AN ENEMY'S CLIPS REPLACE ITS STILL, so they build as close to the still as the
# sheet allows. Measured over the 17 enemies delivered 2026-09-13/14: the idle
# figure is 234-379px tall in the sheet, and a lunge widens a frame to 646px.
#   the height  the still's own height, which is its tier ("the art came in at
#               the size its tier is drawn", above): ~250 for an ordinary creature,
#               ~1000 for a boss. Never more than the sheet has, and never less
#               than ENEMY_CLIP_MIN_H while the sheet has it.
#   the frame   no frame side over ENEMY_CLIP_MAX_SIDE, clip by clip: a clip too
#               wide for it builds smaller and publishes its own `unit`. A decoded
#               atlas stays in `core/assets.js`'s cache all session, and at this
#               cap no atlas passes 3600px on a side (52 MB decoded).
ENEMY_CLIP_MIN_H = 256
ENEMY_CLIP_MAX_SIDE = 400

# THE BACKGROUND IS NOT TRANSPARENT. The production brief asks every clip for
# "a truly transparent alpha background" and the sheets do not have one: `idle`
# is only 7.4% at alpha 0 and carries 43.6% of its pixels at alpha 8-10, a flat
# wash across the entire sheet. `hurt` has it too, the rest faintly.
#
# A threshold alone cannot remove it without eating the soft edge -- Marmalade
# is a spectral cat and its fur genuinely lives at low alpha -- so the wash is
# taken out in two moves: a floor just above the wash level, then a connected
# component filter that keeps only what still touches the solid body. The wash
# is a field and the fur is attached, which is the difference that survives
# both when a threshold alone does not.
ALPHA_FLOOR = 12
SOLID_ALPHA = 96          # "definitely the creature", the seed for the filter

# Frames are packed nine to a row, matching how the sheets are authored, which
# keeps every atlas well inside a 2048px texture limit. A CEILING: an atlas that
# does not fill its last row is repacked narrower (`atlas_grid`), which costs
# nothing and takes 22 frames from 9x3 to 8x3.
ATLAS_COLS = 9

# HOW MANY OF THE 81 CELLS AN ATLAS KEEPS. Most of a sheet is not animation.
# Measured over fourteen clips, 4 to 33 of the 80 steps move the silhouette by
# under 1.5% -- `charge` 4, `idle` 5, `attack` 13, `spectral` 33 -- and what is
# left reconstructs from a fifth of the frames almost exactly.
#
# WHICH fifth is the whole question, and the three obvious answers are not the
# same. Scored as the runtime actually plays them -- one kept frame is on screen
# for the whole span until the next, so a selection's error is, over every
# SOURCE frame, how far the frame really on screen is from the one that should
# be -- over those fourteen clips at 22 frames:
#
#   medoid of the span   0.066   the frame closest to the ones it stands in for
#   nearest (linspace)   0.076   the obvious answer, and second best
#   sharpest in span     0.080   WORSE than not choosing at all
#   even in arc length   0.214   three times worse than any of them
#
# The last two are the two intuitions to distrust. `sharpest` fails for the same
# reason FADE_FLOOR exists: a focus dip times a dissolve and cannot tell one from
# a lunge's motion blur, so "pick the crispest frame" systematically throws away
# the frames where something is happening. `arc length` -- spend frames where the
# motion is -- fails because the runtime plays every frame for the same length of
# time: the source's own motion is lumpy (its busiest step carries 2.0-5.3x the
# mean) and that lumpiness IS the animation's timing, so respacing the frames
# evenly in motion respaces the beat and ruins it.
#
# 48, NOT 22 (Josh, 2026-09-23: "the animations are a bit choppy. lets extend
# them to 48 frames each using the same method used before"). 22 was chosen for
# the atlas budget, and it played a 4.05 s idle at 5.4 fps -- a still every 185
# ms, which reads as choppy however well the frames are chosen. 48 plays it at
# 11.9 fps. The method does not change: even spans, the medoid of each, both
# ends pinned. The cost: 48 frames pack 8x6 where 22 packed 8x3 (`atlas_grid`),
# the same width at twice the height, so the largest atlas goes 3120x1200 ->
# 3120x2400, ~30 MB decoded -- still under the 52 MB an 81-frame atlas decoded
# to when every sheet was built whole.
TARGET_FRAMES = 48

# AND THE BEAT STILL TAKES AS LONG AS IT DID. `fps` is what the runtime divides
# the frame count by, so keeping 22 of 81 frames at the authored rate would play
# every clip 3.7x too fast. Each clip publishes its own rate instead, scaled by
# exactly the share of frames it kept, which leaves the CLIPS table below meaning
# what it says -- how long the beat lasts -- rather than how many cells it has.
# The rates land where hand-drawn animation has always lived: an `attack` at
# 16fps, a slow `idle` breath at 5.4.

# THE OTHER WAY A GENERATOR HANDS BACK A BAD EDGE. `classify` below catches art
# FLATTENED against a background: the edge colour is dragged toward that
# background as alpha falls, and the model S = a*F + (1-a)*B inverts it.
#
# `SS_bones_idle` is the other shape. Its alpha was cut by LUMINANCE, not
# composited, so there is no B to solve for and the sheet reads CLEAN -- while
# carrying a bright ring around every silhouette that is near-constant
# [248,228,200] from alpha 0.2 all the way to 0.995, plus one more pixel of it
# at FULL alpha. Measured on the rim (opaque, within 1px of the boundary)
# against the core (opaque, deeper than 3px): bones lifts +65 luma, and all
# twelve marmalade sheets sit at -12 to -18, because a normally shaded edge is
# DARKER than the body it belongs to. 25 sits in the middle of that gap.
#
# The repair is subtractive on purpose. Recolouring the ring from the nearest
# opaque pixel fails twice over: that pixel is itself the bright rim, and where
# it is not, it is linework, so the halo comes back dark and thin detail bleeds
# outward. The ring is EXTRA PIXELS -- taking them off and rebuilding the soft
# edge behind them leaves every interior pixel untouched.
HALO_LIFT = 25.0          # rim-minus-core luma that means "there is a ring"

# AND THE PATCHES THE KEY LEFT INSIDE THE ART. Taking the ring off the edge does
# not touch the flecks of background stranded in the middle of the drawing --
# between ribs, under a jaw -- which stay fully opaque and read as holes punched
# in the creature. They cannot be found by brightness: on bones the ones a human
# erased by hand and the highlights that human deliberately KEPT are both bright
# and both opaque, and the kept ones are the brighter of the two relative to
# their surroundings (+62 vs +57 luma). Distance to the nearest transparent
# pixel does not separate them either (9.6 px vs 7.2).
#
# COLOUR DOES, because of where the pixels came from. The art was drawn on
# NEUTRAL white, so a leftover scrap of that background is neutral, while a
# highlight on a bone is painted in the bone's own warm cream. Measured on the
# source sheet: solid art at luma 210-240 runs R-B +51, and at luma 240+ it runs
# R-B +5. Against 5,086 hand-erased pixels as ground truth, R-B < 26 catches 84%
# of them and 1% of what was kept.
#
# The bar is a FRACTION of the sheet's own warmth rather than an absolute, so a
# Companion who is genuinely white or grey -- a sheet ghost, a moth -- has a
# body warmth near zero, no pixel can be much less warm than that, and the whole
# step switches itself off.
WHITE_WARM = 20.0         # body R-B below this and the sheet is not warm enough to judge
WHITE_FRAC = 0.45         # a remnant is under this fraction of the body's warmth
WHITE_SEED_LUMA = 220.0   # ...and at least this bright, to be a seed
WHITE_LUMA = 170.0        # a scrap's blended edge is dimmer than its core
WHITE_GROW = 0.85         # ...and still less warm than the body, which is what bounds the grow
WHITE_MAX_BLOB = 4000     # source px; above this it is a bone, not a blemish
WHITE_SEED_SHARE = 0.03   # a real scrap is meaningfully neutral, not one stray pixel
WHITE_MIN = 0.0005        # under this share of the art, assume there is nothing to remove

# WHAT A SCRAP IS NOT. Everything above was measured on Bones, a sheet keyed by
# LUMINANCE off white. Run over the thirteen Companions after him it erased their
# art: the glint out of nearly every eye, the gloss off Pipkin and Taffy (4.3% of
# one Pipkin frame), the lit rim of every Truffle quill, Crumbula's inner ear.
# On magenta the clips it touched carried 1-20 small holes a frame, against
# 0.0-0.6 for the clips it left alone. "Less warm than the body" cannot tell a
# scrap from any of that -- the bar is a fraction of the body's warmth, so on a
# +196 Taffy it sits at +88 and cream gloss at +74 falls under it -- and eye
# glints are neutral white by nature. What does separate them depends on what
# the sheet was cut from, which `classify` has already measured:
#
#   cut from a MEASURED background (B known): a scrap of it is that background,
#       and on these sheets that is GREY. The only real scraps found on them are
#       Brambleboo's, stuck between vines, at R-B -47..+6 and luma 182-203. The
#       gloss taken from Pipkin and Taffy ran R-B +30..+121, Truffle's quill
#       light +13..+27, and the dimmest eye glint on any of them sits at luma
#       213 (Mossbit). One false positive survives: a pale spot on a Wink leg,
#       luma 198 at R-B -4, 30px -- a spot, where the glints were holes.
#       A sheet cut from NEAR-WHITE (Truffle, B luma 222-240) has no grey to
#       strand, and everything the mask found on his was art -- quill rims, a
#       bandage's pale edge, the reflections in his eyes -- so there it takes none.
#   keyed off WHITE (CLEAN, B unknown): scraps and glints are both white, but
#       a glint sits IN an eye. Crumbula's glints and inner ear are ringed 0.77-
#       0.91 by pixels darker than luma 90, and so are Bones' own two glints
#       (0.91); everything else Bones loses -- the scrap at his neck, the flecks
#       between ribs, the reflections in his eyes -- is ringed 0.13-0.64, and
#       Mopsy's one real scrap, a gap between arm and body, 0.25.
SCRAP_RB = 12.0           # a scrap of a grey background is neutral or cool...
SCRAP_LUMA = 205.0        # ...and grey, not white
SCRAP_BG_LUMA = 200.0     # ...on a sheet cut from grey; one cut from near-white strands none
GLINT_RING = 3            # px of surroundings a white region is judged by
GLINT_DARK_LUMA = 90.0    # what counts as dark in those surroundings
GLINT_DARK_SHARE = 0.75   # this much of them dark, and it is a glint in an eye
HALO_BITE = 1.6           # px of silhouette the ring occupies
HALO_SOFT = 1.3           # px of new soft edge rebuilt behind it

# THE RING'S TAIL. `dehalo` takes HALO_BITE px and ramps a new edge in behind it,
# at depth 1.6-2.9 -- and on a sheet that was also FLATTENED against a background
# (classify: CONTAM) the ring does not stop dead at 1.6. Boggle's reads +76..+80
# luma over his core at depth 1 and still +22..+32 at depth 2, so the edge the
# bite rebuilds is coloured by what it was there to remove: measured on the
# atlas, his soft edge sat 45-135% of the way from his navy to the grey he was
# cut from. UNTAIL recolours only pixels LIGHTER than the confident interior
# behind them, and never alpha, so it cannot punch a hole, thin a shape or
# lighten a dark outline. On Boggle's affection/defeat/hurt it takes that share
# to 5/13/18%. It runs ONLY where a ring was measured on flattened art: a light
# rim can be drawn, and Marmalade's, recoloured the same way, went from -1% to
# +50% -- the wrong direction entirely.
#
# AND ONLY ON A RING, NOT A GLOSS. Taffy's sheets clear HALO_LIFT at +26..+32,
# but that brightness does not stop at 1px -- attack reads +40, +30, +30, +27
# over depths 1-4, a lit candy edge -- and recoloured as tail, four of his six
# haloed clips moved TOWARD the grey he was cut from: celebrate's edge went from
# 55% to 39% of the distance his body sits from it, trick's from 57% to 36%.
# Brambleboo's rings, at +40..+64, moved the other way (ready 26% -> 65%).
# UNTAIL_LIFT sits in that gap.
UNTAIL_RIM = 2.0          # px of opaque rim recoloured along with the soft edge
UNTAIL_DEPTH = 1.0        # px further in, where the interior colour is taken from
UNTAIL_MARGIN = 6.0       # luma a pixel must exceed that interior by to be tail
UNTAIL_LIFT = 35.0        # source lift a ring must clear to be tail, not gloss

# THE BLACK A PREMULT SHEET WAS CUT FROM. Five of Drizzle's ten sheets came back
# with the black backdrop keyed INTO the art -- a jagged opaque patch round the
# lightning, a dark line round the cloud -- where the other five are clean. It
# is measured the way it looks, as the share of the silhouette band darker than
# half the body behind it: 0.42-0.58 on those five, 0.00-0.02 on the rest. And
# it is taken out the way black-cut art composites, by brightness. "Outside" is
# transparency connected to the frame BORDER, and that is load-bearing: a pinhole
# keyed through a black pupil touches transparency too, and counting it as
# outside faded both of Drizzle's eyes.
BLACK_SHARE = 0.20        # band share darker than half its body that means keyed-in black
BLACK_BAND = 3.0          # px in from the true outside
BLACK_MAX = 110.0         # max channel under which a region touching outside is backdrop
BLACK_DECIDE = 60.0       # body luma under which "darker than the body" is not measurable

# WebP at q92 is 2.6x smaller than optimised PNG here (3.06MB -> 1.16MB for one
# atlas) and `tools/devserver.py` already serves the type. `alpha_quality=100`
# is not optional: libwebp will happily lossy-compress the alpha channel, and
# the whole point of everything above this line is the alpha channel.
ATLAS_FORMAT = "webp"
WEBP_QUALITY = 92
WEBP_METHOD = 4           # 6 is marginally smaller and ~20x slower to encode


def save_image(img, path_noext):
    """Write one atlas or still, and return the filename the runtime should ask
    for. The extension is data in index.json rather than a constant in the JS."""
    if ATLAS_FORMAT == "webp":
        p = path_noext + ".webp"
        img.save(p, "WEBP", quality=WEBP_QUALITY, method=WEBP_METHOD, alpha_quality=100)
    else:
        p = path_noext + ".png"
        img.save(p, optimize=True)
    return os.path.basename(p)

# ── the dissolve fade ───────────────────────────────────────────────────────
# Marmalade's Spectral Phase defocuses in the middle -- he shuts his eyes around
# frame 18, goes soft through 28-46, and sharpens again by 62 -- but he never
# loses opacity, so the "dissolve into a ghostlike translucent form" the brief
# asks for reads as the sprite simply going blurry.
#
# The fade is therefore applied over the top, and its TIMING is measured rather
# than typed: per-frame focus (the variance of the Laplacian inside the body)
# traces a clean U across exactly those frames, so the envelope is derived from
# it and lands on the blur by construction. That also means it generalises --
# every other Companion's dissolve clip (Hush's Shadow Phase, Boggle's Hide and
# Emerge, Taffy's Split) gets the same treatment from the same measurement with
# nothing to re-tune.
#
# WHICH clips may fade is authored too, and that was learned the hard way. The
# paragraph above was measured over Marmalade's twelve clips ALONE -- "spectral
# 0.27 and zoomies 0.39 against 0.51+ for all ten others" -- and DIP_THRESHOLD
# was set in that gap. When the other fifteen Companions and the eight Kids were
# built (2026-09-11), the same threshold caught 39 more clips, and every one of
# them was drawn at 35% opacity in the middle of its beat: Bones' attack went to
# 0.35 as he bit, Crinkle's crow spent 0.95s of its attack under 0.42, Samir
# punched at 0.35. Measured in the running game, 2026-09-15.
#
# AND THE MEASUREMENT CANNOT TELL THE TWO APART. Over all 24 slugs the dip of a
# real dissolve and of a motion-blurred lunge overlap completely: Boggle's Hide
# dips to 0.084 and Hush's Shadow Phase to 0.332, while Bones' attack dips to
# 0.424 and Samir's to 0.348 -- deeper, in the first case, than spectral's 0.266.
# There is no threshold that keeps the four and drops the 37.
#
# So the NAME is the rule, and this table is it: a clip fades only if it is named
# here, and its value is how ghostly it goes. The measurement still decides the
# TIMING, which is what it is good at. A new dissolve clip is one line here.
DIP_THRESHOLD = 0.45
#
# The four are the ones Josh's animation brief ("MM animation prompts.docx")
# asks to stop being solid. Quoted from it, because the reading is the rule:
FADE_FLOOR = {
    # "dissolve into a ghostlike translucent form" -- nearly gone
    "spectral": 0.10,
    # "a very fast playful sprint or spectral dash" -- a speed blur, not a vanishing
    "zoomies": 0.42,
    # "as though disappearing beneath an unseen bed or into a pocket of darkness"
    "hide": 0.35,
    # "melting smoothly into a dark supernatural shadow ... until almost no solid
    # body remains"
    "shadow": 0.35,
}
# NOT here, and each was checked against its own prompt: Boggle's `scare` is
# "suddenly expanding into an exaggerated frightening display", Taffy's `split`
# "divides from one candy slime body into two smaller complete blobs", and
# Crinkle's `fold` folds. Nothing in them stops being solid. A previous pass read
# all three as dissolves from their mechanics; the brief does not.

# How hard the jitter filter pulls. 1.0 would weld every frame to the smoothed
# track and kill real motion with it; 0 would disable the step. 0.75 removes
# the shake in the idle loop while leaving the lunge in `attack` intact.
STABILISE = 0.75
SMOOTH_WIN = 5          # frames in the moving average of the centre track

# THE CLIPS THAT DO NOT COME BACK. The brief writes several mechanic clips to
# END somewhere else and asks for them to be "played in reverse" for the
# return: Boggle's Hide, Hush's Shadow Phase, Taffy's Split, Crinkle's Fold.
# Handed straight back to idle, a clip that ends hidden pops back into view on
# its last frame. So each clip's first and last frames are compared, and one
# that does not end where it began plays there and back (`ping`), at
# PING_SPEED so the round trip is not twice the beat.
#
# Calibrated on the 22 clips already built for Marmalade and Bones, every one
# of which the brief says returns to idle: first-against-last silhouette IoU
# runs 0.92 to 0.99, with one outlier at 0.73 (Marmalade's attack, a lunge that
# lands a few pixels forward). 0.60 sits below all of them.
PING_IOU = 0.60
PING_SPEED = 1.6

# The eight universal clips of `MM animation prompts.docx` plus `caution`,
# which the sheets carry and the brief does not name. `loop` and `hold` come
# straight out of the brief rather than from taste:
#
#   idle       "The first and final frames must connect seamlessly."  Measured:
#              the 80->0 step is 2.22 against a 3.58 mean, so it does.
#   ready      "beginning in a relaxed neutral pose and ending in the
#              Companion's standard combat idle pose" -- a one-shot INTO idle,
#              not a loop, which is what this table said before reading it.
#   defeat     "The final frame should be a stable defeated pose and should not
#              return to idle."  Hence `hold`.
#   the rest   "Return precisely to the normal idle position", so they end and
#              hand back to idle.
#
# Rates are chosen so each clip lasts about as long as the beat it serves: ~81
# frames is a lot, and a hit reaction the brief calls "fast" cannot spend three
# seconds on it. They live in index.json so retiming is a data edit.
CLIPS = {
    "idle":      {"loop": True,  "fps": 20},
    "caution":   {"loop": True,  "fps": 20},
    "ready":     {"loop": False, "fps": 40},
    "attack":    {"loop": False, "fps": 60},
    "trick":     {"loop": False, "fps": 48},
    "hurt":      {"loop": False, "fps": 60},
    "celebrate": {"loop": False, "fps": 30},
    "affection": {"loop": False, "fps": 30},
    "defeat":    {"loop": False, "fps": 24, "hold": True},

    # Marmalade's three mechanic clips (brief, PART 2). Every one of them ends
    # back at the battlefield anchor, so they behave like the transients above.
    "spectral":  {"loop": False, "fps": 60},   # "extremely quick"
    "zoomies":   {"loop": False, "fps": 60},   # "very fast playful sprint"
    "spark":     {"loop": False, "fps": 36},

    # Bones and Pudding (PARTS 6 and 13). Bones' two were built before this
    # table named them and fell through to the 24 fps default, which made a
    # dig the brief calls "rapid alternating front paw motions" last 3.4 s.
    "dig":       {"loop": False, "fps": 48},
    "fetch":     {"loop": False, "fps": 48},

    # The other thirteen (PARTS 3-17), rated by the brief's own word for each
    # beat on the scale the universal clips already use: 60 for an attack or
    # "extremely quick", 48 for "rapid" and "sudden", 36-40 for a deliberate
    # gesture, 30 for "slow" or "gathering", 24 for "patient".
    "charge":    {"loop": False, "fps": 36},   # Wisp: gathering, compressing
    "release":   {"loop": False, "fps": 48},   # Wisp "expand sharply", Mossbit "abrupt"
    "bite":      {"loop": False, "fps": 60},   # Crumbula: "one quick bite motion"
    "mesmerize": {"loop": False, "fps": 30},   # Crumbula: "a slow hypnotic flourish"
    "hide":      {"loop": False, "fps": 48},   # Boggle: "rapidly shrinking"
    "scare":     {"loop": False, "fps": 48},   # Boggle: "suddenly expanding"
    "hop":       {"loop": False, "fps": 48},   # Pipkin: "a springy frog jump"
    "plant":     {"loop": False, "fps": 36},   # Pipkin: "deliberately interacting"
    "transformation": {"loop": False, "fps": 40},   # Pipkin: "quick magical"
    "split":     {"loop": False, "fps": 40},   # Taffy
    "stretch":   {"loop": False, "fps": 60},   # Taffy: "rapidly stretches", an attack
    "absorb":    {"loop": False, "fps": 36},   # Taffy
    "flare":     {"loop": False, "fps": 48},   # Truffle: "suddenly bristling"
    "regenerate": {"loop": False, "fps": 36},  # Truffle
    "shadow":    {"loop": False, "fps": 48},   # Hush: "quick, fluid, stealthy"
    "sneak":     {"loop": False, "fps": 60},   # Hush's Snatch: "extremely quick"
    "sew":       {"loop": False, "fps": 36},   # Mopsy
    "stuffed":   {"loop": False, "fps": 36},   # Mopsy's Stuffing Change
    "weather":   {"loop": False, "fps": 30},   # Drizzle: gathering weather
    "discharge": {"loop": False, "fps": 48},   # Drizzle: "a sudden burst"
    "focus":     {"loop": False, "fps": 30},   # Wink: "stills its body"
    "webbing":   {"loop": False, "fps": 48},   # Wink: "rapidly producing"
    "fold":      {"loop": False, "fps": 40},   # Crinkle: "rapidly folding"
    "repair":    {"loop": False, "fps": 36},   # Crinkle's Tear and Repair
    "anchor":    {"loop": False, "fps": 24},   # Mossbit: "slow, confident, patient"
    "overgrow":  {"loop": False, "fps": 30},   # Brambleboo: strain, grow
}

# AN ENEMY'S TIMING, where it differs from a Companion's. A Companion's `defeat`
# ends the run and can take 3.4s; a creature's ends one of several in a fight,
# and `EnemyView.die` puts the lights out over the last of it, so it falls at 40
# fps to the frame `defeat_hold` finds (0.3-1.4s over the 17 delivered). `cast` is the
# Butler's and the Governess's buff, debuff and summon beat, a deliberate gesture.
ENEMY_CLIPS = {
    "defeat":    {"loop": False, "fps": 40, "hold": True},
    "cast":      {"loop": False, "fps": 48},
}

# A DEFEAT THAT GETS BACK UP. EVERY defeat sheet delivered does this -- all 19
# enemies (2026-09-13/14) and all 24 Companions and Kids -- ending on its first
# pose at a last-to-first silhouette IoU of 0.87 to 1.00: the creature falls and
# then stands back up. A death holds, so `hold` on its own held the LAST frame,
# which is the creature upright and alive. The clip is cut at its most defeated
# frame and holds there instead.
#
# "Most defeated" is furthest from the standing silhouette PLUS furthest below
# its standing height, and BOTH terms are load-bearing in both directions:
#   without the height   the Dough Blob and the Dust Bunny are least like
#                        themselves rearing up before they slump, and Boggle --
#                        whose idle already lies flat -- scores highest sitting
#                        bolt upright with his mouth open, 1.88x his own height.
#   without the distance there is nothing to find on a Companion who dies without
#                        getting shorter: Wink the spider splays sideways.
# Checked by eye against all 24 built clips: every frame it picks is the creature
# collapsed. Two alternatives were built and rejected on the same 24 -- scoring
# by whole-frame appearance rather than silhouette holds Marmalade standing and
# Boggle mid-scream, and dropping the height term holds Taffy still upright.
#
# Searched from frame 8, clear of the first beat, to 72, clear of the recovery;
# every one of the 43 lands inside that at frames 9-50.
DEFEAT_SEARCH = (8, 72)


# ── the matte ───────────────────────────────────────────────────────────────

def clean_alpha(a):
    """Delete the background wash, keep the soft edge. `a` is 0..1, returns 0..1.

    Runs BEFORE classification, not after, and that ordering is the whole point:
    the wash is 43.6% of the `idle` sheet and it is background-coloured, so
    leaving it in the sample made the classifier read `idle` as premultiplied
    and four genuinely contaminated sheets as clean. It was measuring the wash.
    """
    a = np.where(a * 255.0 < ALPHA_FLOOR, 0.0, a)
    if not (a > 0).any():
        return a
    # THE SEED HAS TO ADAPT, because one clip is deliberately not solid.
    # Marmalade's Spectral Phase "dissolves into a ghostlike translucent form",
    # so its middle frames peak well below the fixed 96 this used to demand. A
    # fixed seed finds nothing solid there, and every wisp the artist drew gets
    # classed as detached wash and deleted -- the filter would eat exactly the
    # frames the clip exists for. Seeding off the frame's own peak keeps the
    # behaviour identical on an opaque frame (peak 255 -> 0.6*255 > 96) and
    # sane on a translucent one.
    peak = float(a.max()) * 255.0
    solid = (a * 255.0) >= min(SOLID_ALPHA, 0.6 * peak)
    if not solid.any():
        return a
    lab, n = ndi.label(a > 0)
    if n == 0:
        return a
    keep = np.zeros(n + 1, bool)
    keep[np.unique(lab[solid])] = True
    keep[0] = False
    return np.where(keep[lab], a, 0.0)


def _nearest_opaque(rgb, a):
    """For every pixel, the colour of the nearest confidently-opaque pixel."""
    op = a >= 0.98
    if op.sum() < 50:
        return None, None
    dist, idx = ndi.distance_transform_edt(~op, return_distances=True, return_indices=True)
    return rgb[idx[0], idx[1]], dist


def halo_lift(rgb, a):
    """How much brighter the opaque RIM is than the opaque CORE, in luma.

    Positive and large means a bright ring was painted around the silhouette.
    Negative is the normal case: an edge in shadow. Returns 0.0 when there is
    not enough of either band to ask the question.
    """
    op = a >= 0.995
    if op.sum() < 500:
        return 0.0
    d = ndi.distance_transform_edt(op)
    rim = op & (d > 0) & (d <= 1.01)
    core = op & (d > 3.0)
    if rim.sum() < 200 or core.sum() < 200:
        return 0.0
    lum = rgb.mean(axis=2)
    return float(lum[rim].mean() - lum[core].mean())


def body_warmth(rgb, a):
    """Median R-B over the sheet's mid-tone solid art: how warm this creature is."""
    lum = rgb.mean(axis=2)
    m = (a > 0.5) & (lum > 120) & (lum < 220)
    if m.sum() < 500:
        return 0.0
    return float(np.median(rgb[:, :, 0][m] - rgb[:, :, 2][m]))


def white_mask(rgb, a, warm, B=None):
    """The stranded background scraps: a confident neutral core, grown outward.

    A per-pixel colour test alone takes the middle of a scrap and leaves a ring.
    Measured on the patch at Bones' neck: its core (luma 220+) is neutral at
    R-B +0..+5 and the test catches it, but the bulk of the same patch sits at
    luma 170-205 and R-B +34..+62 -- warm, because the scrap blends into the
    bone it is lying on -- so the test walks straight past it and the patch is
    still there afterwards, only smaller. Erasing a hole in the middle of a
    blemish is not removing the blemish.

    So the neutral pixels are SEEDS, not the answer. The answer is the connected
    bright region each seed sits in, which is the scrap including its blended
    edge. The bounds are what keeps it off the drawing: grow only through pixels
    that are already less warm than the body (normal bone runs R-B ~55, the
    scrap's fringe ~34), require several seeds and a real share of the region,
    and cap the size so a seed touching a bone can never take the bone.

    `B` is what `classify` measured the sheet was cut from, None when it was
    keyed off white, and it decides the last test: which of the regions this
    finds are background and which are art. See WHAT A SCRAP IS NOT.
    """
    lum = rgb.mean(axis=2)
    solid = a > 0.5
    seed = solid & (lum > WHITE_SEED_LUMA) & ((rgb[:, :, 0] - rgb[:, :, 2]) < warm * WHITE_FRAC)
    if seed.sum() < 3:
        return np.zeros_like(solid)
    grow = solid & (lum > WHITE_LUMA) & ((rgb[:, :, 0] - rgb[:, :, 2]) < warm * WHITE_GROW)
    lab, n = ndi.label(grow)
    if n == 0:
        return np.zeros_like(solid)
    seeds = np.bincount(lab[seed], minlength=n + 1)
    sizes = np.bincount(lab.ravel(), minlength=n + 1)
    keep = (seeds >= 3) & (sizes <= WHITE_MAX_BLOB) & (seeds >= WHITE_SEED_SHARE * sizes)
    keep[0] = False
    if keep.any():
        keep &= _not_art(rgb, lum, solid, lab, n, keep, B)
    return keep[lab]


def _not_art(rgb, lum, solid, lab, n, keep, B):
    """Per candidate region: background after all, or art? WHAT A SCRAP IS NOT."""
    flat = lab.ravel()
    area = np.maximum(np.bincount(flat, minlength=n + 1).astype(np.float64), 1.0)
    if B is not None:
        if float(np.mean(B)) > SCRAP_BG_LUMA:
            return np.zeros(n + 1, bool)
        rb = np.bincount(flat, weights=(rgb[:, :, 0] - rgb[:, :, 2]).ravel(), minlength=n + 1) / area
        luma = np.bincount(flat, weights=lum.ravel(), minlength=n + 1) / area
        return (rb <= SCRAP_RB) & (luma <= SCRAP_LUMA)
    # The ring is measured around the regions still in the running, so a bright
    # neighbour that is not itself a candidate counts as surroundings.
    kept = np.where(keep[lab], lab, 0)
    yy, xx = np.mgrid[-GLINT_RING:GLINT_RING + 1, -GLINT_RING:GLINT_RING + 1]
    grown = ndi.grey_dilation(kept, footprint=(xx * xx + yy * yy) <= GLINT_RING * GLINT_RING)
    ring = (kept == 0) & (grown > 0) & solid
    owner = grown[ring]
    near = np.bincount(owner, minlength=n + 1).astype(np.float64)
    dark = np.bincount(owner, weights=(lum[ring] < GLINT_DARK_LUMA).astype(np.float64),
                       minlength=n + 1)
    return (dark / np.maximum(near, 1.0)) < GLINT_DARK_SHARE


def dewhite(rgb, a, warm, B=None):
    """Delete the stranded background scraps. Runs AFTER the hole fill in
    `dehalo`, never before: that fill treats anything the body encloses as body,
    so erasing first only invites it to put every scrap straight back."""
    return np.where(white_mask(rgb, a, warm, B), 0.0, a)


def dehalo(a):
    """Take the painted ring off one cell's alpha and rebuild the soft edge.

    Two defects, one cause -- a luminance key run over art drawn on white:

      pinholes  the key also punched through the art's own bright highlights,
                leaving speckle enclosed by the body. 80 of bones' 81 frames
                carry some; they are tiny (largest blob 7px) and sit at alpha
                0.2-0.5, which is exactly what a partially-keyed highlight
                looks like and nothing like a real gap. Anything the body
                completely encloses is body.

      the ring  everything within HALO_BITE of the old boundary goes, and a
                new HALO_SOFT edge is ramped in behind it. Note the distance is
                measured from EVERY non-solid pixel, interior gaps included, so
                a skeleton's see-through spaces keep their own clean edges.
    """
    solid = a > 0.5
    if not solid.any():
        return a
    a = np.where(ndi.binary_fill_holes(solid) & ~solid, 1.0, a)
    d = ndi.distance_transform_edt(a > 0.5)
    return np.clip((d - HALO_BITE) / HALO_SOFT, 0.0, 1.0)


def untail(rgb, a):
    """Recolour the ring's tail out of a rebuilt edge. See THE RING'S TAIL."""
    inner = a >= 0.999
    din = ndi.distance_transform_edt(inner)
    src = inner & (din > UNTAIL_RIM + UNTAIL_DEPTH)
    if src.sum() < 50:
        return rgb
    iy, ix = ndi.distance_transform_edt(~src, return_distances=False, return_indices=True)
    body = rgb[iy, ix]
    tail = (((a > 0) & (a < 0.999)) | (inner & (din <= UNTAIL_RIM))) \
        & (rgb.mean(axis=2) > body.mean(axis=2) + UNTAIL_MARGIN)
    return np.where(tail[:, :, None], body, rgb)


def _outside(a):
    """Transparency connected to the frame border -- never a pinhole in a pupil."""
    lab, n = ndi.label(a <= 0.02)
    if n == 0:
        return np.zeros(a.shape, bool)
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    return np.isin(lab, border[border > 0])


def black_share(rgb, a):
    """Share of the silhouette band darker than half the body behind it."""
    dext = ndi.distance_transform_edt(~_outside(a))
    band = (a > 0.05) & (dext <= BLACK_BAND)
    deep = (a > 0.5) & (dext > BLACK_BAND + 2.0)
    if band.sum() < 50 or deep.sum() < 50:
        return float("nan")
    iy, ix = ndi.distance_transform_edt(~deep, return_distances=False, return_indices=True)
    body = rgb[iy, ix].mean(axis=2)[band]
    w = a[band]
    dec = body >= BLACK_DECIDE
    dark = dec & (rgb.mean(axis=2)[band] < 0.5 * body)
    return float((w * dark).sum() / max(1e-6, (w * dec).sum()))


def deblack(rgb, a):
    """Take keyed-in black back out, by brightness. See THE BLACK A PREMULT SHEET WAS CUT FROM.

    Two moves. A dark region touching the outside is backdrop: its alpha scales
    with its brightness and its colour is divided back up, which turns the
    jagged patch round a spark into the glow it was painted as. Then, within
    BLACK_BAND of the outside, a pixel darker than the body behind it keeps that
    brightness ratio as its alpha -- the dark line round the cloud -- decided
    only where the body is bright enough to be darker than.
    """
    out = _outside(a)
    maxch = rgb.max(axis=2)
    dark = (a > 0) & (maxch < BLACK_MAX)
    lab, n = ndi.label(dark)
    if n:
        keep = np.zeros(n + 1, bool)
        keep[np.unique(lab[ndi.binary_dilation(out) & dark])] = True
        keep[0] = False
        m = keep[lab]
        f = np.clip(maxch / BLACK_MAX, 0.0, 1.0)
        a = np.where(m, a * f, a)
        rgb = np.where(m[:, :, None], np.clip(rgb / np.maximum(f, 1e-3)[:, :, None], 0, 255), rgb)
    dext = ndi.distance_transform_edt(~_outside(a))
    deep = (a > 0.5) & (dext > BLACK_BAND + 2.0)
    if deep.sum() >= 50:
        iy, ix = ndi.distance_transform_edt(~deep, return_distances=False, return_indices=True)
        body = rgb[iy, ix].mean(axis=2)
        k = np.clip(rgb.mean(axis=2) / np.maximum(body, 1.0), 0.0, 1.0)
        m = (a > 0) & (dext <= BLACK_BAND) & (body >= BLACK_DECIDE) & (k < 0.9)
        a = np.where(m, a * k, a)
        rgb = np.where(m[:, :, None], np.clip(rgb / np.maximum(k, 1e-3)[:, :, None], 0, 255), rgb)
    return rgb, a


def classify(rgb, a):
    """Return (kind, B). `kind` in CLEAN | PREMULT | CONTAM; B is the colour the
    art was flattened against, or None to leave the file alone.

    The discriminator is what happens to SATURATION as alpha falls. Flattening
    against a neutral background drags edge colour toward that neutral and
    saturation collapses with it. Premultiplying scales all three channels by
    the same alpha, so hue and saturation survive untouched -- which is why
    saturation separates contamination from the other two, and the magnitude of
    the scaling then separates premultiplied from clean.
    """
    F, dist = _nearest_opaque(rgb, a)
    if F is None:
        return "CLEAN", None

    # MEASURE AT THE EDGE, NOT OVER THE SHEET. Contamination is a property of
    # the boundary, and sampling the whole image instead let two things ruin the
    # reading: the background wash where any of it survives the floor still
    # connected to the body, and 80 other frames' worth of it. Restricting every
    # band to pixels within a few px of solid art is both what the question
    # actually asks and what makes the answer stable -- it moved five sheets
    # from CLEAN to CONTAM and matches the per-frame profile exactly.
    near = dist <= 8.0
    lo = near & (a >= 0.05) & (a <= 0.30)
    hi = near & (a >= 0.98)
    if lo.sum() < 40 or hi.sum() < 200:
        return "CLEAN", None

    c_lo, c_hi = rgb[lo].mean(axis=0), rgb[hi].mean(axis=0)

    def sat(c):
        return (c.max() - c.min()) / max(1.0, c.max())

    satdrop = (sat(c_lo) + 1e-6) / (sat(c_hi) + 1e-6)
    scale = (c_lo.mean() + 1e-6) / (c_hi.mean() + 1e-6)
    expect_premult = a[lo].mean()

    if satdrop < 0.55:
        kind = "CONTAM"
    elif scale < expect_premult * 2.2:
        kind = "PREMULT"
    else:
        return "CLEAN", None

    if kind == "PREMULT":
        return kind, np.zeros(3)

    # Weighted least squares for B in  S = a*F + (1-a)*B.  Weighting by (1-a)
    # is not a preference, it is the algebra: the equation carries information
    # about B in proportion to (1-a), so the low-alpha pixels that actually saw
    # the background dominate, and near-opaque pixels contribute ~nothing.
    m = (a > 0.02) & (a < 0.6) & (dist <= 6.0)
    if m.sum() < 40:
        return "CLEAN", None
    al = a[m][:, None]
    w = (1.0 - al)
    num = (w * (rgb[m] - al * F[m])).sum(axis=0)
    den = (w * w).sum(axis=0)
    B = num / np.maximum(1e-6, den)
    return kind, np.clip(B, 0, 255)


def repair(rgb, a, B):
    """Undo the flatten. `rgb` is 0..255, `a` is already cleaned 0..1."""
    rgb = rgb.copy()
    if B is not None:
        # F = (S - (1-a)B) / a, the inverse of the flatten. Only evaluated where
        # there is enough alpha to divide by; below that the division amplifies
        # whatever noise the generator left, so those pixels take the nearest
        # opaque colour instead and keep their own alpha.
        safe = a > 0.25
        F = np.empty_like(rgb)
        aa = np.maximum(a, 1e-6)[:, :, None]
        F[safe] = ((rgb - (1.0 - aa) * B[None, None, :]) / aa)[safe]
        near, _ = _nearest_opaque(rgb, a)
        if near is None:
            near = rgb
        F[~safe] = near[~safe]
        rgb = np.clip(F, 0, 255)

    return rgb


def _edge_extend(rgb, a, iters=6):
    """Flood opaque colour into transparent pixels.

    Invisible on its own -- alpha is still zero -- but every bilinear sample and
    every mipmap level averages the RGB of transparent pixels into visible ones.
    Left as black, that is a dark rim that appears only once the sprite is
    scaled, which is exactly when it is hardest to attribute.
    """
    known = a > 0.0
    if not known.any() or known.all():
        return rgb
    # One distance transform rather than N dilation passes: it fills every
    # transparent pixel with its nearest known colour in a single call, which is
    # both a better answer than an iterated neighbour average and the difference
    # between a seven-minute build and a one-minute one.
    idx = ndi.distance_transform_edt(~known, return_distances=False, return_indices=True)
    return rgb[idx[0], idx[1]]


# ── the grid ────────────────────────────────────────────────────────────────

def detect_rows(a_full):
    """Rows in the sheet, from the period of the SOLID alpha row profile.

    Counting bands of non-empty rows does not work: subjects in adjacent rows
    nearly touch, so `attack` reports a single band across its whole height.
    Autocorrelation asks the different question -- what vertical distance does
    this image repeat at -- which the gaps cannot defeat.

    SOLID, NOT MERELY NON-ZERO. `SS_boggle_celebrate` carries a faint wash over
    the whole canvas, and there the wash is one connected field touching every
    body, so `clean_alpha`'s component filter keeps all of it. The `> 0`
    profile went nearly flat -- every candidate boundary cut through about as
    much "art" as any other -- and the autocorrelation locked onto a false
    401px period: fourteen rows of shredded frames instead of nine, which the
    end-pose measurement then read as a clip that never comes back (IoU 0.00).
    The creatures are solid and the wash is not, so the grid is read off the
    creatures. Measured against all 152 sheets built before the change: that
    one moves, 14 -> 9, and no other grid changes.
    """
    H = a_full.shape[0]
    p = (a_full * 255.0 >= SOLID_ALPHA).astype(np.float64).sum(axis=1)
    s = p - p.mean()
    ac = np.correlate(s, s, "full")[len(s) - 1:]
    if ac[0] <= 0:
        return 9
    ac = ac / ac[0]
    lo, hi = max(2, H // 14), max(3, H // 2)
    k = lo + int(np.argmax(ac[lo:hi]))
    return max(1, int(round(H / k)))


def cells(rgb, a_raw, cols, rows):
    """Yield (rgb, cleaned alpha) for every cell that has art in it.

    Cleaning happens per cell, not once over the sheet, so the adaptive seed in
    `clean_alpha` sees each frame's own peak alpha instead of the most opaque
    frame on the sheet.
    """
    H, W = a_raw.shape
    cw, ch = W // cols, H // rows
    for r in range(rows):
        for c in range(cols):
            y0, y1, x0, x1 = r * ch, (r + 1) * ch, c * cw, (c + 1) * cw
            a = clean_alpha(a_raw[y0:y1, x0:x1])
            if (a > 0).mean() <= 0.004:
                continue          # empty tail of the last row
            yield rgb[y0:y1, x0:x1], a


def bbox(a):
    ys, xs = np.where(a > 0)
    if len(ys) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


# ── clips ───────────────────────────────────────────────────────────────────

def build_clip(path, cols=ATLAS_COLS):
    """Slice, repair and measure one sheet. Returns frames plus their geometry,
    still in SOURCE pixels -- scaling waits until every clip has been measured,
    because the scale has to be shared across all of them."""
    im = Image.open(path).convert("RGBA")
    arr = np.array(im)
    rgb_full = arr[:, :, :3].astype(np.float64)
    raw_a = arr[:, :, 3].astype(np.float64) / 255.0
    a_full = clean_alpha(raw_a)
    washed = float((raw_a > 0).sum() - (a_full > 0).sum()) / raw_a.size

    rows = detect_rows(a_full)
    kind, B = classify(rgb_full, a_full)
    lift = halo_lift(rgb_full, a_full)
    haloed = lift > HALO_LIFT
    warm = body_warmth(rgb_full, a_full)
    whited = (warm > WHITE_WARM
              and white_mask(rgb_full, a_full, warm, B).sum() > WHITE_MIN * (a_full > 0.5).sum())

    def clean(r, a):
        if haloed:
            a = dehalo(a)
        if whited:
            a = dewhite(r, a, warm, B)
        return a

    tailed = haloed and kind == "CONTAM" and lift > UNTAIL_LIFT

    def finish(r, a):
        ca = clean(r, a)
        rgb = repair(r, a, B)
        if tailed:
            rgb = untail(rgb, ca)
        return rgb.astype(np.float32), ca.astype(np.float32)

    # float32 once repaired. Every clip of a Companion is held until the shared
    # scale is known, and at float64 the larger sheets come to ~10 GB of frames
    # on a 16 GB machine. Nothing downstream needs the extra precision.
    frames = [finish(r, a) for r, a in cells(rgb_full, raw_a, cols, rows)]

    # Measured over the FRAMES, not the sheet: the band is a property of each
    # silhouette, and the sheet's border is no frame's outside.
    black, deblacked = None, False
    if kind == "PREMULT":
        shares = [s for s in (black_share(f.astype(np.float64), m.astype(np.float64))
                              for f, m in frames[::8]) if s == s]
        black = float(np.median(shares)) if shares else 0.0
        deblacked = black > BLACK_SHARE
        if deblacked:
            frames = [tuple(x.astype(np.float32)
                            for x in deblack(f.astype(np.float64), m.astype(np.float64)))
                      for f, m in frames]

    boxes = [bbox(a) for _, a in frames]
    keep = [(f, b) for f, b in zip(frames, boxes) if b is not None]
    frames = [f for f, _ in keep]
    boxes = [b for _, b in keep]

    centres = np.array([[(b[0] + b[2]) / 2.0, (b[1] + b[3]) / 2.0] for b in boxes])
    heights = np.array([b[3] - b[1] for b in boxes])
    return {
        "path": path, "rows": rows, "kind": kind,
        "lift": lift, "haloed": haloed, "warm": warm, "whited": whited,
        "tailed": tailed, "black": black, "deblacked": deblacked,
        "B": None if B is None else [round(float(x), 1) for x in B],
        "frames": frames, "boxes": boxes, "centres": centres,
        "median_h": float(np.median(heights)),
        "cell": (im.width // cols, im.height // rows),
        "washed": washed,
    }


def frame_focus(frame_rgba):
    """Focus of one FINAL atlas frame: variance of the Laplacian over the body.

    Measured on the output frame, not the source cell. Cells differ in size from
    360px to 624px across the clips of one Companion, and Laplacian variance
    scales with resolution, so measuring at source made the twelve clips
    incomparable and put `caution` under the dissolve threshold on nothing but
    its cell size. Body-only because the empty background would swamp the
    variance with zeros.
    """
    a = frame_rgba[:, :, 3].astype(np.float64) / 255.0
    m = a > 0.5
    if m.sum() < 50:
        return 0.0
    lum = (frame_rgba[:, :, :3].astype(np.float64) * a[:, :, None]).mean(axis=2)
    return float(ndi.laplace(lum)[m].var())


def fade_envelope(focus, floor):
    """Per-frame opacity from the focus track, or None if the clip never blurs.

    `t` is thresholded well inside the range rather than stretched across it, so
    only the genuinely defocused frames fade: a straight rescale would start
    dimming the sprite the moment it left peak sharpness, which is most of the
    clip and reads as a flicker rather than a dissolve.
    """
    mn, mx = float(focus.min()), float(focus.max())
    if mx <= 0 or (mn / mx) >= DIP_THRESHOLD:
        return None
    # A DISSOLVE DIPS IN THE MIDDLE. A clip whose softest frame is its first or
    # last has not defocused, it has ended on a soft pose, and fading that would
    # dim the handover to idle. Requiring the trough inside the clip is what
    # separates the two, and it is why `caution` -- softest at frame 0 -- is not
    # a dissolve.
    lowest = int(np.argmin(focus))
    if not (0.15 * len(focus) <= lowest <= 0.85 * len(focus)):
        return None
    norm = (focus - mn) / (mx - mn)
    lo, hi = 0.15, 0.55
    t = np.clip((norm - lo) / (hi - lo), 0.0, 1.0)
    t = t * t * (3.0 - 2.0 * t)                      # smoothstep
    return [round(float(v), 3) for v in (floor + (1.0 - floor) * t)]


def stabilise(centres):
    """Per-frame correction that puts each frame on a low-passed centre track.

    A moving average keeps deliberate motion (which is low frequency -- a lunge
    is a arc over many frames) and discards the frame-to-frame shake the
    generator introduced (which is high frequency by definition).
    """
    n = len(centres)
    if n < 3 or STABILISE <= 0:
        return np.zeros_like(centres)
    w = min(SMOOTH_WIN, n if n % 2 else n - 1)
    pad = w // 2
    padded = np.pad(centres, ((pad, pad), (0, 0)), mode="edge")
    kern = np.ones(w) / w
    smooth = np.stack([np.convolve(padded[:, i], kern, mode="valid") for i in range(2)], axis=1)
    return (smooth - centres) * STABILISE


def pick_frames(frames, n_out):
    """The `n_out` source frames that best stand in for all of them (TARGET_FRAMES).

    The output spans are EVEN, because the runtime holds each kept frame for the
    same length of time and the source's uneven motion is the beat's own timing.
    Within a span the medoid is taken -- the frame whose silhouette is closest to
    the frames it will be covering -- which is the same thing as minimising the
    error the runtime will actually show, and which drops a frame the generator
    placed off the motion path without ever having to recognise one.
    """
    n = len(frames)
    if n <= n_out:
        return list(range(n))
    edges = np.linspace(0, n, n_out + 1)
    masks = [f[1] > 0.5 for f in frames]
    out = []
    for k in range(n_out):
        lo, hi = int(round(edges[k])), max(int(round(edges[k + 1])), int(round(edges[k])) + 1)
        span = [i for i in range(lo, min(hi, n)) if masks[i].shape == masks[lo].shape]
        if not span:
            out.append(min(lo, n - 1))
            continue
        cost = {}
        for i in span:
            cost[i] = sum(1.0 - float((masks[i] & masks[j]).sum())
                          / max(1, int((masks[i] | masks[j]).sum())) for j in span)
        out.append(min(span, key=lambda i: cost[i]))
    # THE TWO ENDS ARE NOT NEGOTIABLE, whatever the medoid of their span prefers.
    # The last frame of a `defeat` is the pose the death HOLDS -- the one
    # `defeat_hold` picked the cut for -- and the first frame is the idle pose the
    # brief has every one-shot return to and a `ping` play back down to. Both are
    # inside their own span already, so this moves a frame by one or two rather
    # than reaching across the clip.
    out[0], out[-1] = 0, n - 1
    return sorted(set(out))


def reduce_clip(clip, n_out=TARGET_FRAMES):
    """Keep only `n_out` frames of a built clip, and record what it was cut from.

    THE JITTER FILTER RUNS FIRST and is carried on the clip, because `stabilise`
    low-passes the centre track over SMOOTH_WIN frames: run afterwards on the
    kept frames its five-frame window would span eighteen source frames and pull
    deliberate, low-frequency movement flat along with the shake.
    """
    clip.setdefault("sourceFrames", len(clip["frames"]))
    clip["shift"] = stabilise(clip["centres"])
    clip["timebase"] = len(clip["frames"])
    keep = pick_frames(clip["frames"], n_out)
    if len(keep) == len(clip["frames"]):
        return clip
    clip["frames"] = [clip["frames"][i] for i in keep]
    clip["boxes"] = [clip["boxes"][i] for i in keep]
    clip["centres"] = clip["centres"][keep]
    clip["shift"] = clip["shift"][keep]
    return clip


def clip_fps(fps, clip):
    """The rate that makes a reduced clip last exactly as long as the frames it
    was chosen from. 22 kept of 81 at the authored 20 is a 4.05s idle at 5.43fps,
    not a 1.10s one. Fractional on purpose: rounding 5.43 to 5 stretches that
    idle by 9%, and the runtime divides by this number rather than counting it."""
    kept = len(clip["frames"])
    return round(fps * kept / max(1, clip.get("timebase") or kept), 2)


def cut_defeat(clip):
    """Drop a defeat's recovery, so the death holds the pose it fell into.

    Every defeat sheet delivered -- all 19 enemies and all 24 Companions and
    Kids -- falls and then stands back up, ending within 0.87-1.00 silhouette IoU
    of the pose it started from. `hold` alone therefore held the creature UPRIGHT
    and alive. The clip is cut at `defeat_hold` and holds there instead.
    """
    clip["sourceFrames"] = len(clip["frames"])
    cut = defeat_hold(clip)
    clip["defeatCut"] = cut
    n = cut + 1
    clip["frames"], clip["boxes"] = clip["frames"][:n], clip["boxes"][:n]
    clip["centres"] = clip["centres"][:n]
    return clip


def clip_window(clip):
    """The stabilising shift per frame and the clip's shared box in source pixels:
    (shift, x0, y0, w, h). The union of every frame's box, after its stabilising
    shift, is the smallest window that never clips the subject."""
    boxes = clip["boxes"]
    # Already low-passed over the FULL track by `reduce_clip`, if it ran.
    shift = clip["shift"] if clip.get("shift") is not None else stabilise(clip["centres"])
    xs0 = [b[0] + shift[i][0] for i, b in enumerate(boxes)]
    ys0 = [b[1] + shift[i][1] for i, b in enumerate(boxes)]
    xs1 = [b[2] + shift[i][0] for i, b in enumerate(boxes)]
    ys1 = [b[3] + shift[i][1] for i, b in enumerate(boxes)]
    pad = 2
    ux0, uy0 = int(np.floor(min(xs0))) - pad, int(np.floor(min(ys0))) - pad
    ux1, uy1 = int(np.ceil(max(xs1))) + pad, int(np.ceil(max(ys1))) + pad
    return shift, ux0, uy0, ux1 - ux0, uy1 - uy0


def atlas_grid(n):
    """Rows and columns for `n` frames: no more than ATLAS_COLS wide, and no
    wider than the row count it settles on needs. 22 frames pack 8x3 rather than
    9x3, which is two dead cells instead of five and a narrower texture; 81 still
    packs 9x9, so nothing already built moves."""
    arows = (n + ATLAS_COLS - 1) // ATLAS_COLS
    return min(ATLAS_COLS, (n + arows - 1) // arows), arows


def render_clip(clip, scale, out_noext, name=""):
    """Crop every frame to the clip's shared box, scale, pack, save.

    A SHARED box rather than a per-frame trim is what keeps the animation
    steady: trimming each frame to its own content and drawing them all at the
    same origin re-introduces exactly the wander this tool just removed.
    """
    frames, boxes = clip["frames"], clip["boxes"]
    shift, ux0, uy0, uw, uh = clip_window(clip)

    fw, fh = max(1, int(round(uw * scale))), max(1, int(round(uh * scale)))
    n = len(frames)
    acols, arows = atlas_grid(n)
    atlas = Image.new("RGBA", (acols * fw, arows * fh), (0, 0, 0, 0))
    focus = []
    first_a = last_a = None

    for i, (rgb, a) in enumerate(frames):
        rgb = _edge_extend(rgb, a)
        h, w = a.shape
        canvas_rgb = np.zeros((uh, uw, 3), np.float64)
        canvas_a = np.zeros((uh, uw), np.float64)
        # Integer placement plus a subpixel remainder; the remainder is applied
        # by shifting the alpha and colour together so the correction does not
        # smear one against the other.
        dx, dy = shift[i]
        ox, oy = int(round(-ux0 + dx)), int(round(-uy0 + dy))
        sx0, sy0 = max(0, -ox), max(0, -oy)
        dx0, dy0 = max(0, ox), max(0, oy)
        cw = min(w - sx0, uw - dx0)
        chh = min(h - sy0, uh - dy0)
        if cw <= 0 or chh <= 0:
            focus.append(0.0)
            continue
        canvas_rgb[dy0:dy0 + chh, dx0:dx0 + cw] = rgb[sy0:sy0 + chh, sx0:sx0 + cw]
        canvas_a[dy0:dy0 + chh, dx0:dx0 + cw] = a[sy0:sy0 + chh, sx0:sx0 + cw]

        # Resample colour PREMULTIPLIED, then undo it. Resampling straight
        # colour lets fully transparent pixels vote on visible ones with their
        # own weight, which is the same dark rim `_edge_extend` guards against
        # arriving by a different road.
        pm = canvas_rgb * canvas_a[:, :, None]
        merged = np.dstack([pm, canvas_a * 255.0]).astype(np.float32)
        small = np.array(Image.fromarray(merged.astype(np.uint8), "RGBA")
                         .resize((fw, fh), Image.LANCZOS)).astype(np.float64)
        sa = np.clip(small[:, :, 3], 0, 255)
        srgb = np.where(sa[:, :, None] > 0.5,
                        small[:, :, :3] / np.maximum(sa, 1e-6)[:, :, None] * 255.0, 0.0)
        out = np.dstack([np.clip(srgb, 0, 255), sa]).astype(np.uint8)
        focus.append(frame_focus(out))
        if i == 0:
            first_a = sa > 128
        if i == n - 1:
            last_a = sa > 128
        atlas.paste(Image.fromarray(out, "RGBA"), ((i % acols) * fw, (i // acols) * fh))

    fname = save_image(atlas, out_noext)

    # The anchor is where the subject's feet sit inside the frame: median centre
    # in x, median bottom in y. Clips are aligned to each other by this point,
    # so switching from idle to attack does not make the creature hop.
    med_cx = float(np.median([(b[0] + b[2]) / 2.0 + shift[i][0] for i, b in enumerate(boxes)]))
    med_by = float(np.median([b[3] + shift[i][1] for i, b in enumerate(boxes)]))

    focus = np.array(focus)
    # Only a clip named in FADE_FLOOR may dissolve; see the table for why.
    floor = FADE_FLOOR.get(name)
    fade = fade_envelope(focus, floor) if floor is not None else None

    meta = {
        "file": fname, "frames": n, "cols": acols, "rows": arows, "fw": fw, "fh": fh,
        "anchor": [round((med_cx - ux0) * scale, 2), round((med_by - uy0) * scale, 2)],
        "source": os.path.basename(clip["path"]),
        # WHAT THE 22 FRAMES CAME FROM. `sourceFrames` is the sheet's own count and
        # `defeatCut` the frame a death was cut at, so "the recovery was dropped"
        # and "four in five frames were dropped" stay two separate, checkable facts
        # rather than one shrunken number that could mean either.
        "sourceFrames": clip.get("sourceFrames", n),
        "matte": clip["kind"], "bg": clip["B"], "grid": [ATLAS_COLS, clip["rows"]],
        # THE SOURCE MEASUREMENT, CARRIED FORWARD. The built atlas cannot answer
        # whether the ring was there: LANCZOS at 0.63 plus the premultiply round
        # trip leaves a dehaloed and a haloed bones within 0.1 luma of each other
        # (+20.8 vs +20.7, measured). The sheets are far too large to commit, so
        # the only place this fact can live is here, next to the atlas it made.
        "lift": round(clip["lift"], 1), "dehalo": bool(clip["haloed"]),
        "warm": round(clip["warm"], 1), "dewhite": bool(clip["whited"]),
        "dip": round(float(focus.min() / max(1e-6, focus.max())), 3),
        "untail": bool(clip["tailed"]), "deblack": bool(clip["deblacked"]),
    }
    if clip["black"] is not None:
        meta["black"] = round(clip["black"], 3)
    if "defeatCut" in clip:
        meta["defeatCut"] = clip["defeatCut"]
    # Measured on the atlas frames themselves, which share one box, so the two
    # silhouettes need no alignment before they are compared.
    if first_a is not None and last_a is not None:
        uni = int(np.logical_or(first_a, last_a).sum())
        meta["endIoU"] = round(float(np.logical_and(first_a, last_a).sum()) / max(1, uni), 3)
    if fade:
        meta["fade"] = fade
    return meta


# ── stills ──────────────────────────────────────────────────────────────────

def build_still(path, out_noext, target_h=256):
    im = Image.open(path).convert("RGBA")
    arr = np.array(im)
    rgb0 = arr[:, :, :3].astype(np.float64)
    a = clean_alpha(arr[:, :, 3].astype(np.float64) / 255.0)
    kind, B = classify(rgb0, a)
    rgb = repair(rgb0, a, B)
    if halo_lift(rgb0, a) > HALO_LIFT:
        a = dehalo(a)
    _w = body_warmth(rgb0, a)
    if _w > WHITE_WARM and white_mask(rgb0, a, _w, B).sum() > WHITE_MIN * (a > 0.5).sum():
        a = dewhite(rgb0, a, _w, B)
    box = bbox(a)
    if box is None:
        return None
    rgb = _edge_extend(rgb, a)
    x0, y0, x1, y1 = box
    rgb, a = rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]
    h, w = a.shape
    s = min(1.0, target_h / float(h))
    fw, fh = max(1, int(round(w * s))), max(1, int(round(h * s)))
    pm = np.dstack([rgb * a[:, :, None], a * 255.0]).astype(np.uint8)
    small = np.array(Image.fromarray(pm, "RGBA").resize((fw, fh), Image.LANCZOS)).astype(np.float64)
    sa = np.clip(small[:, :, 3], 0, 255)
    srgb = np.where(sa[:, :, None] > 0.5,
                    small[:, :, :3] / np.maximum(sa, 1e-6)[:, :, None] * 255.0, 0.0)
    fname = save_image(
        Image.fromarray(np.dstack([np.clip(srgb, 0, 255), sa]).astype(np.uint8), "RGBA"), out_noext)
    return {"file": fname, "w": fw, "h": fh, "matte": kind, "bg": None if B is None else [round(float(v), 1) for v in B]}


# ── enemy stills ────────────────────────────────────────────────────────────
#
# NONE OF THE MATTE REPAIRS RUN ON AN ENEMY, and each one was measured over all
# 31 stills before it was left out. These are painted cutouts with a real alpha
# channel, not generator output flattened against a backdrop and cut back out,
# and every repair above exists for the second kind:
#
#   clean_alpha  KEPT. It takes at most 0.31% of a still's alpha mass (the Night
#                Terror's faintest wisps, under the floor) and 29 detached pixels
#                (the Dust Bunny's motes), and it is what would stop a future
#                still that does arrive with a wash.
#   dehalo       nothing to take: rim-minus-core lift is <= 0 on all 31.
#   dewhite      ERASES ART on 22 of the 31. Its premise is a scrap of the white
#                an image was keyed off, and these have none; what it finds is
#                brass specular (the House Bell loses 5.5% of its body, the
#                Calling Bell 3.7%), the white fur of the Toy Chest's bunny, and
#                the Porcelain Doll's legs.
#   PREMULT      `classify` reads three as premultiplied. Prim and Proper are --
#                edge brightness tracks alpha in every band -- but Thing Beneath
#                is dark where it is painted dark, and dividing its edge by alpha
#                turned the mist under the bed into a light streak (23% of its
#                edge brighter by 20+ luma). No single number separates the two:
#                dark painted outlines read as premultiplied too (Door Greeter
#                sits further toward it than Thing Beneath). The error only shows
#                one way on this board: the twins' uncorrected edge is a sub-pixel
#                darkening under the stage's own 2px black outline, on a near-black
#                room, while the Thing's streak is plainly visible. So nothing is
#                divided.
#
# Re-measure before turning any of them on for a new batch: a repair that was
# right for one population of art has already been wrong for the next twice.

def build_enemy_still(path, out_noext, max_h=ENEMY_STILL_MAX_H):
    """One enemy still: floor the alpha, trim to content, keep the paint as delivered."""
    arr = np.array(Image.open(path).convert("RGBA"))
    rgb = arr[:, :, :3].astype(np.float64)
    a = clean_alpha(arr[:, :, 3].astype(np.float64) / 255.0)
    box = bbox(a)
    if box is None:
        return None
    rgb = _edge_extend(rgb, a)
    x0, y0, x1, y1 = box
    rgb, a = rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]
    h, w = a.shape
    s = min(1.0, max_h / float(h))
    if s < 1.0:
        # In premultiplied space, like `build_still`, or the colour under the
        # transparent pixels is averaged into the edge.
        w, h = max(1, int(round(w * s))), max(1, int(round(h * s)))
        pm = np.dstack([rgb * a[:, :, None], a * 255.0]).astype(np.uint8)
        small = np.array(Image.fromarray(pm, "RGBA").resize((w, h), Image.LANCZOS)).astype(np.float64)
        sa = np.clip(small[:, :, 3], 0, 255)
        rgb = np.where(sa[:, :, None] > 0.5,
                       small[:, :, :3] / np.maximum(sa, 1e-6)[:, :, None] * 255.0, 0.0)
        a = sa / 255.0
    img = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), a * 255.0]).round().astype(np.uint8), "RGBA")
    return {"file": save_image(img, out_noext), "w": w, "h": h,
            "source": os.path.basename(path)}


# ── enemy clips ─────────────────────────────────────────────────────────────
#
# THE SHEETS ARE NOT THE STILLS' KIND OF ART. The stills above are painted
# cutouts, and no repair runs on them. The enemies' animation sheets came out of
# the same generator as the Companions' and were flattened on grey and cut back
# out: 18 of their 19 idle and cast sheets read CONTAM, the Confectioner's idle
# PREMULT. So they take the Companion path whole -- `build_clip`, one scale for
# the enemy, `render_clip` -- and only the scale's rule is their own (see
# ENEMY_CLIP_MIN_H).

def enemy_sheets():
    """{EnemyDef id: {clip: path}}, and {id: [names]} wherever two names reach one id."""
    by_id, names = {}, {}
    if not os.path.isdir(SRC_ENEMY_SHEETS):
        return by_id, {}
    for fn in sorted(os.listdir(SRC_ENEMY_SHEETS)):
        m = re.match(r"SS_([A-Za-z0-9]+)_([A-Za-z0-9]+)\.png$", fn)
        if not m:
            if fn.endswith(".png"):
                print("  skip (unparsed name):", fn)
            continue
        eid = enemy_id_of_still(m.group(1))
        by_id.setdefault(eid, {})[m.group(2)] = os.path.join(SRC_ENEMY_SHEETS, fn)
        names.setdefault(eid, set()).add(m.group(1))
    return by_id, {k: sorted(v) for k, v in names.items() if len(v) > 1}


def defeat_hold(clip):
    """Index of the frame a built defeat clip holds (see DEFEAT_SEARCH): the FIRST
    frame within 5% of the most defeated one. A fall ends on a plateau -- the Door
    Greeter lies flat from frame ~24 to ~56 -- and the best-scoring frame is
    anywhere along it, which doubled that fall for the same pose."""
    frames, boxes = clip["frames"], clip["boxes"]
    first = frames[0][1] > 0.5
    h0 = float(boxes[0][3] - boxes[0][1])
    lo, hi = DEFEAT_SEARCH
    scores = {}
    for i in range(min(lo, len(frames) - 1), min(hi, len(frames) - 1) + 1):
        m = frames[i][1] > 0.5
        if m.shape != first.shape:
            continue
        iou = float((first & m).sum()) / max(1, int((first | m).sum()))
        scores[i] = (1.0 - iou) + (h0 - float(boxes[i][3] - boxes[i][1])) / max(1.0, h0)
    if not scores:
        return len(frames) - 1
    top = max(scores.values())
    return min(i for i, s in scores.items() if s >= 0.95 * top)


def file_sha1(path):
    """The first 16 hex digits of a file's SHA-1. A redelivered sheet keeps its
    name, so the built index records which bytes it was built from."""
    h = hashlib.sha1()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()[:16]


def build_enemy_clips(args, only, manifest, by_id):
    """Build the enemies' clips into `enemy-clips/<id>/`. Without --only they are
    rebuilt as a SET, the way the stills are: an enemy no sheet builds any more
    drops out of the manifest and off the disk."""
    root = os.path.join(OUT, ENEMY_CLIPS_DIR)
    section = dict(manifest.get("enemyClips") or {}) if only else {}
    for s in sorted(only - set(by_id)):
        print("  --only %s: no sheets under %s" % (s, SRC_ENEMY_SHEETS))
    print("\nenemy clips:")
    for eid, clips in sorted(by_id.items()):
        if only and eid not in only:
            continue
        built = {name: build_clip(p) for name, p in sorted(clips.items())}
        if "defeat" in built:
            cut_defeat(built["defeat"])
        # The resting figure stands in for the still, so the idle clip sets the
        # scale: switching from the painting to the animation keeps its size.
        native = (built["idle"]["median_h"] if "idle" in built
                  else float(np.median([c["median_h"] for c in built.values()])))
        still = (manifest.get("enemies") or {}).get(eid)
        target = min(native, max(ENEMY_CLIP_MIN_H, still["h"] if still else 0))
        scale = target / native
        print("\n%s: %d clips, idle figure %.0fpx, still %s -> scale %.3f (unit %.0f)" % (
            eid, len(built), native, still["h"] if still else "none", scale, native * scale))
        outdir = os.path.join(root, eid)
        entry = {"clips": {}, "scale": round(scale, 4), "unit": round(native * scale, 2)}
        for name, clip in built.items():
            cfg = {**CLIPS.get(name, {"loop": False, "fps": 24}), **ENEMY_CLIPS.get(name, {})}
            reduce_clip(clip)
            # THE CAP IS PER CLIP. One wide lunge -- the Confectioner's attack is
            # 647px across -- held to the cap by the enemy's one scale took every
            # clip down with it, a boss's idle to 218px. So each clip is scaled to
            # fit on its own and publishes its own `unit` (the figure's height in
            # its atlas), and the player draws every clip the same size by it: a
            # capped clip is softer, not smaller, and only while it plays.
            s = min(scale, ENEMY_CLIP_MAX_SIDE / float(max(clip_window(clip)[3:])))
            print("   %-8s %dx%-2d cell %-9s %-7s lift %+5.1f%s frames %d of %d%s" % (
                name, ATLAS_COLS, clip["rows"], "%dx%d" % clip["cell"], clip["kind"], clip["lift"],
                (" DEHALO" if clip["haloed"] else "") + (" DEWHITE" if clip["whited"] else "")
                + (" UNTAIL" if clip["tailed"] else "")
                + (" DEBLACK %.2f" % clip["black"] if clip["deblacked"] else ""),
                len(clip["frames"]), clip["sourceFrames"],
                "  CUT@%d (gets back up)" % clip["defeatCut"] if "defeatCut" in clip else ""))
            if args.report:
                continue
            os.makedirs(outdir, exist_ok=True)
            meta = render_clip(clip, s, os.path.join(outdir, name), name)
            meta.update(scale=round(s, 4), unit=round(native * s, 2))
            # NO DISSOLVE. `fade_envelope` reads a mid-clip loss of focus as a
            # dissolve, which Marmalade's spectral clips are; on these sheets it
            # is a lunge's motion blur, and the Door Greeter's attack faded to 35%
            # as it swung. The measurement (`dip`) stays in the index.
            meta.pop("fade", None)
            meta.update(loop=cfg["loop"], fps=clip_fps(cfg["fps"], clip),
                        hold=bool(cfg.get("hold")), sha1=file_sha1(clip["path"]))
            if (not cfg["loop"] and not cfg.get("hold")
                    and meta.get("endIoU") is not None and meta["endIoU"] < PING_IOU):
                meta["ping"] = True
                meta["fps"] = round(meta["fps"] * PING_SPEED, 2)
                print("              ^ ends elsewhere (first/last IoU %.2f): there and back at %g fps"
                      % (meta["endIoU"], meta["fps"]))
            entry["clips"][name] = meta
            print("              -> %s %dx%d atlas %dx%d" % (
                meta["file"], meta["fw"], meta["fh"], meta["cols"] * meta["fw"], meta["rows"] * meta["fh"]))
        built = None                 # this enemy's frames, before the next one's load
        if args.report:
            continue
        keep = {m["file"] for m in entry["clips"].values()} | {"index.json"}
        for stale in sorted(os.listdir(outdir)):
            if stale not in keep:
                os.remove(os.path.join(outdir, stale))
                print("   removed stale", stale)
        json.dump(entry, open(os.path.join(outdir, "index.json"), "w"), indent=1)
        section[eid] = sorted(entry["clips"])
    if args.report:
        return
    if not only and os.path.isdir(root):
        for stale in sorted(os.listdir(root)):
            if stale not in section:
                shutil.rmtree(os.path.join(root, stale))
                print("   removed stale enemy", stale)
    manifest["enemyClips"] = section


# ── driver ──────────────────────────────────────────────────────────────────

def slug_of_still(fn):
    """`sprite_countCrumbula.png` -> `countCrumbula`."""
    return re.sub(r"^sprite_", "", os.path.splitext(os.path.basename(fn))[0])


def enemy_id_of_still(fn):
    """`bedframeBeast.png` -> `bedframe-beast`, `briarRing1.png` -> `briar-ring-1`,
    and `prim.png` -> `porcelain-twin-prim`."""
    stem = os.path.splitext(os.path.basename(fn))[0]
    return ENEMY_ALIAS.get(stem, re.sub(r"(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Za-z])(?=[0-9])", "-", stem).lower())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", action="store_true", help="measure only, write nothing")
    ap.add_argument("--only", default="",
                    help="comma-separated slugs to (re)build; every other built Companion "
                         "stays in the manifest untouched")
    ap.add_argument("--stills", action="store_true",
                    help="with --only, rebuild the stills as well")
    ap.add_argument("--enemies", action="store_true",
                    help="rebuild the enemy stills; alone, touches nothing else in the manifest")
    ap.add_argument("--enemy-clips", action="store_true",
                    help="build the enemies' clips (with --only, those EnemyDef ids); "
                         "touches nothing else in the manifest")
    args = ap.parse_args()
    only = {s.strip() for s in args.only.split(",") if s.strip()}
    # `--enemies` alone is a partial build exactly the way `--only` is: it starts
    # from the manifest on disk and builds no Companion, no Kid and no still.
    # `--enemy-clips` is one too, and its `--only` names enemies, not Companions.
    partial = bool(only) or args.enemies or args.enemy_clips
    # THE FINAL ROSTER OWNS THE ENEMY ART (2026-12-12). `tools/prep_final_enemies.py` builds
    # every roster entry's still and clips from art/final-enemies, and both enemy builds here
    # rebuild their section as a SET from this file's own folders -- which would prune the 117
    # new paintings and 160 new sets as stale. So they no longer run as a set: rebuild one
    # Josh-sheet enemy with `--enemy-clips --only <id>`, everything else with that tool.
    if args.enemies or (args.enemy_clips and not only):
        print("  the enemy stills and clips are built by tools/prep_final_enemies.py; a set rebuild here"
              " would delete the final roster's art. (`--enemy-clips --only <id>` still rebuilds one.)")
        return 1
    enemy_sheet_ids = {}
    if args.enemy_clips:
        enemy_sheet_ids, clash = enemy_sheets()
        for k, v in sorted(clash.items()):
            print("  TWO NAMES FOR ONE ENEMY'S SHEETS: %s <- %s" % (k, ", ".join(v)))
        if clash:
            return 1

    # Resolved BEFORE anything is built: two files landing on one id is an
    # authoring error, and finding it after a full rebuild of the atlases would
    # leave every one of them on disk under a manifest that was never written.
    #
    # The sources are not in git, so a machine without them KEEPS the enemy
    # stills as built. Rebuilding "everything" there would otherwise rebuild the
    # section to nothing and every enemy would go back to a silhouette.
    enemies_wanted = (not only and not args.enemy_clips) or args.enemies
    if enemies_wanted:
        print("  the enemy stills stay as built: tools/prep_final_enemies.py owns them")
        enemies_wanted = False
    if enemies_wanted and not os.path.isdir(SRC_ENEMY_STILLS):
        print("  no %s here: the enemy stills stay as built" % SRC_ENEMY_STILLS)
        enemies_wanted = False
    enemy_files = {}
    if enemies_wanted:
        for fn in sorted(f for f in os.listdir(SRC_ENEMY_STILLS) if f.endswith(".png")):
            enemy_files.setdefault(enemy_id_of_still(fn), []).append(fn)
        clash = {k: v for k, v in enemy_files.items() if len(v) > 1}
        for k, v in sorted(clash.items()):
            print("  TWO FILES FOR ONE ENEMY: %s <- %s" % (k, ", ".join(v)))
        if clash:
            return 1

    # Two source folders: the Companions at the top and the Kids in their own,
    # which is how they were delivered. A Kid builds exactly like a Companion
    # apart from its height, so the only thing carried through is the slug set.
    by_slug, kid_slugs = {}, set()
    for src, is_kid in ((SRC_SHEETS, False), (SRC_KIDS, True)):
        if not os.path.isdir(src):
            continue
        for fn in sorted(f for f in os.listdir(src) if f.startswith("SS_") and f.endswith(".png")):
            m = re.match(r"SS_([A-Za-z0-9]+)_([A-Za-z0-9]+)\.png$", fn)
            if not m:
                print("  skip (unparsed name):", fn)
                continue
            slug = SLUG_ALIAS.get(m.group(1), m.group(1))
            by_slug.setdefault(slug, {})[m.group(2)] = os.path.join(src, fn)
            if is_kid:
                kid_slugs.add(slug)

    prev_path = os.path.join(OUT, "index.json")
    prev = json.load(open(prev_path)) if os.path.exists(prev_path) else {}
    # The enemy sections are carried unless they are rebuilt below, in every mode.
    manifest = {"animated": {}, "stills": {}, "enemies": prev.get("enemies") or {},
                "enemyClips": prev.get("enemyClips") or {},
                "targetContentH": TARGET_CONTENT_H, "kids": sorted(kid_slugs)}
    prev_kids = set()
    # `--only` REBUILDS SOME COMPANIONS WITHOUT REWRITING THE REST. Each run
    # starts from the manifest on disk, so a loop of single-slug runs -- one
    # process each, which is also what keeps memory bounded -- accumulates
    # instead of each run forgetting the one before it.
    if partial:
        for s in sorted(only - set(by_slug)) if not args.enemy_clips else []:
            print("  --only %s: no sheets under %s" % (s, SRC_SHEETS))
        if prev:
            for s, names in (prev.get("animated") or {}).items():
                if s not in only and os.path.exists(os.path.join(OUT, s, "index.json")):
                    manifest["animated"][s] = names
            manifest["stills"] = prev.get("stills") or {}
            # A Kid whose atlas is kept is still a Kid, whether or not her sheets
            # are on this machine to be scanned.
            prev_kids = set(prev.get("kids") or [])

    for slug, clips in sorted(by_slug.items()):
        if only and slug not in only:
            continue
        if (args.enemies and not only) or args.enemy_clips:
            continue
        built = {name: build_clip(p) for name, p in sorted(clips.items())}

        # ONE scale for every clip of this Companion. See note 3 at the top: the
        # subject is a constant size in pixels, so the reference is the median
        # content height across all clips, not anything per-cell. Measured over
        # the WHOLE sheet, before `cut_defeat` takes the recovery off the death:
        # a fall's frames are short by definition, and letting a truncated defeat
        # into this median would resize every other clip the Companion has.
        ref = float(np.median([c["median_h"] for c in built.values()]))
        if "defeat" in built:
            cut_defeat(built["defeat"])
        target = KID_TARGET_CONTENT_H if slug in kid_slugs else TARGET_CONTENT_H
        scale = target / ref

        print("\n%s: %d clips, median content %.0fpx -> scale %.3f (unit %d%s)" % (
            slug, len(built), ref, scale, target, ", kid" if slug in kid_slugs else ""))
        outdir = os.path.join(OUT, slug)
        if not args.report:
            os.makedirs(outdir, exist_ok=True)

        # `unit` is the figure's height in these atlases. It used to be one
        # global number in the manifest, which stopped being true the moment the
        # Kids built at their own size, so each slug carries its own.
        entry = {"clips": {}, "scale": round(scale, 4), "unit": target}
        for name, clip in built.items():
            cfg = CLIPS.get(name, {"loop": False, "fps": 24})
            reduce_clip(clip)
            print("   %-10s %dx%-2d cell %-9s %-7s wash %5.1f%%  bg=%-20s lift %+5.1f%s frames %d of %d%s" % (
                name, ATLAS_COLS, clip["rows"], "%dx%d" % clip["cell"], clip["kind"],
                100 * clip["washed"], str(clip["B"]), clip["lift"],
                (" DEHALO" if clip["haloed"] else "       ")
                + (" DEWHITE" if clip["whited"] else "        ")
                + (" UNTAIL" if clip["tailed"] else "")
                + (" DEBLACK %.2f" % clip["black"] if clip["deblacked"] else ""),
                len(clip["frames"]), clip["sourceFrames"],
                "  CUT@%d (gets back up)" % clip["defeatCut"] if "defeatCut" in clip else ""))
            if args.report:
                continue
            meta = render_clip(clip, scale, os.path.join(outdir, name), name)
            meta.update(loop=cfg["loop"], fps=clip_fps(cfg["fps"], clip),
                        hold=bool(cfg.get("hold")))
            if (not cfg["loop"] and not cfg.get("hold")
                    and meta.get("endIoU") is not None and meta["endIoU"] < PING_IOU):
                meta["ping"] = True
                meta["fps"] = round(meta["fps"] * PING_SPEED, 2)
                print("              ^ ends elsewhere (first/last IoU %.2f): there and back at %g fps"
                      % (meta["endIoU"], meta["fps"]))
            entry["clips"][name] = meta
            if "fade" in meta:
                f = meta["fade"]
                lowest = min(range(len(f)), key=lambda i: f[i])
                print("              ^ dissolve: dip %.2f, fade floor %.2f at frame %d"
                      % (meta["dip"], f[lowest], lowest))

        if not args.report:
            json.dump(entry, open(os.path.join(outdir, "index.json"), "w"), indent=1)
            manifest["animated"][slug] = sorted(entry["clips"].keys())

    stills = sorted(f for f in os.listdir(SRC_STILLS) if f.endswith(".png"))
    if partial and not args.stills:
        stills = []                  # kept from the manifest on disk, above
    if not args.report:
        os.makedirs(os.path.join(OUT, "stills"), exist_ok=True)
    print("\nstills:")
    counts = {}
    for fn in stills:
        name = slug_of_still(fn)
        src = os.path.join(SRC_STILLS, fn)
        if args.report:
            arr = np.array(Image.open(src).convert("RGBA"))
            kind, B = classify(arr[:, :, :3].astype(np.float64),
                               clean_alpha(arr[:, :, 3].astype(np.float64) / 255.0))
            counts[kind] = counts.get(kind, 0) + 1
            print("   %-18s %-7s bg=%s" % (name, kind, "-" if B is None else np.round(B, 1)))
            continue
        meta = build_still(src, os.path.join(OUT, "stills", name))
        if meta:
            counts[meta["matte"]] = counts.get(meta["matte"], 0) + 1
            manifest["stills"][name] = meta
            print("   %-18s %-7s %dx%d" % (name, meta["matte"], meta["w"], meta["h"]))

    print("\nmatte classes:", ", ".join("%s=%d" % kv for kv in sorted(counts.items())))

    # THE ENEMIES, rebuilt as a SET whenever they are rebuilt at all: a source
    # that was renamed or replaced (the Porcelain Twins arrived as one file and
    # were redelivered as two) must drop out of the manifest and off the disk,
    # or the game keeps drawing the old one under an id nothing builds any more.
    if enemies_wanted:
        print("\nenemy stills:")
        outdir = os.path.join(OUT, "enemies")
        built = {}
        for eid, (fn,) in sorted(enemy_files.items()):
            if args.report:
                print("   %-22s <- %s" % (eid, fn))
                continue
            os.makedirs(outdir, exist_ok=True)
            meta = build_enemy_still(os.path.join(SRC_ENEMY_STILLS, fn), os.path.join(outdir, eid))
            if meta:
                built[eid] = meta
                print("   %-22s %4dx%-4d <- %s" % (eid, meta["w"], meta["h"], fn))
        if not args.report:
            manifest["enemies"] = built
            keep = {m["file"] for m in built.values()}
            for stale in sorted(os.listdir(outdir) if os.path.isdir(outdir) else []):
                if stale not in keep:
                    os.remove(os.path.join(outdir, stale))
                    print("   removed stale", stale)

    if args.enemy_clips:
        build_enemy_clips(args, only, manifest, enemy_sheet_ids)

    if not args.report:
        # Only the Kids that are actually BUILT. Listing one whose sheets exist
        # but whose atlas does not is the same lie `animated` is careful not to
        # tell -- and `--only` means a half-built roster is the normal state.
        manifest["kids"] = sorted(s for s in kid_slugs | prev_kids if s in manifest["animated"])
        # SORTED, so what a partial build writes does not depend on which slugs it
        # rebuilt. Carried entries keep their old order and rebuilt ones land at
        # the end, which rewrote the manifest end to end -- 185 lines of reshuffle
        # for one added clip, on top of the change being reviewed.
        for k in ("animated", "stills", "enemies", "enemyClips"):
            manifest[k] = dict(sorted(manifest[k].items()))
        json.dump(manifest, open(os.path.join(OUT, "index.json"), "w"), indent=1)
        print("wrote", OUT)
    return 0


if __name__ == "__main__":
    sys.exit(main())

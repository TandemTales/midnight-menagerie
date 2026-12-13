/**
 * Authored Scuffle formations. OWNER: enemies.
 * Source of truth: docs/design/regions/*.md ("Early / Standard / Advanced Scuffles"
 * plus each region's "Encounter selection rules").
 *
 * The point of this file, in the design doc's own words: "The same six enemy designs
 * therefore produce a much larger combat pool." Formations are authored, never random
 * bags of enemies — each one exists to ask a specific question.
 *
 * Public API
 *   encountersFor(region, tier)                  → EncounterDef[]
 *   rollEncounter(region, tier, rng, history)    → EncounterDef   (no immediate repeats)
 *   buildEncounter(id, rng, hauntLevel)          → [{enemyId, hp, slot, ...}]
 */

import { getEnemy, hasEnemy, rollHp } from './enemies/index.js';

/**
 * @typedef {Object} EncounterMember
 * @property {string} enemyId
 * @property {number} [hpMul]    scale this member's rolled Courage (summon-style spawns)
 * @property {number} [hp]       absolute Courage override, wins over hpMul
 *
 * @typedef {Object} EncounterDef
 * @property {string} id
 * @property {string} region
 * @property {'early'|'standard'|'advanced'|'elite'|'boss'} tier
 * @property {string} name        the formation as the design doc names it
 * @property {EncounterMember[]} members   left-to-right board order
 * @property {string} teaches     why this formation exists
 * @property {number} [minScuffle] earliest Scuffle index (0-based) it may appear at
 * @property {boolean} [advancedOnly] excluded from any "appears earlier" relaxation
 * @property {number} [weight]    relative pick weight within its tier (default 1)
 */

const m = (enemyId, extra) => Object.assign({ enemyId }, extra || {});

// ─────────────────────────────────────────────────────────────────────────────
// The Forgotten Foyer — docs/design/regions/01-foyer.md §7–§10
// ─────────────────────────────────────────────────────────────────────────────
const FOYER = [
  // ── Early: "The earliest encounter pool should be simple." ────────────────
  {
    id: 'foyer-1', region: 'foyer', tier: 'early', name: 'Dust Bunny',
    members: [m('dust-bunny')],
    teaches: 'Introduces escalating enemy state. Poking it for 3 is sometimes better than killing it.',
  },
  {
    id: 'foyer-2', region: 'foyer', tier: 'early', name: 'Coatrack Crawler',
    members: [m('coatrack-crawler')],
    teaches: 'Introduces disruptible enemy preparation — break the Brace, shrink the Jab.',
  },
  {
    id: 'foyer-3', region: 'foyer', tier: 'early', name: 'Two Dust Bunnies',
    members: [m('dust-bunny'), m('dust-bunny')],
    teaches: 'Target prioritisation. One is Gathering while the other prepares to Tumble.',
  },
  {
    id: 'foyer-4', region: 'foyer', tier: 'early', name: 'Lost Luggage',
    members: [m('lost-luggage')],
    teaches: 'Very mild deck interference. Clutter costs a draw, not a Nerve.',
  },
  {
    /**
     * BALANCE 2026-08-20 round 3 — authored to close the free-opening gap.
     *
     * A quarter of opening Scuffles cost the player nothing. The cause is structural,
     * not numeric: only three enemies are legal in a first Scuffle, and against a fresh
     * deck a SOLO enemy is almost perfectly blockable. Measured Guard absorption is 95%
     * for one Dust Bunny and 91% for one Coatrack Crawler, versus 46-57% once two
     * enemies act on different cycles. Raising a single enemy's damage does not fix
     * that — the bot simply blocks the bigger number. Two attackers does.
     *
     * The early pool had exactly one pair (foyer-3, 40 Courage) and the next step up was
     * foyer-7 at 50, which measured 14.65 and overshot the 8-12 target once Clutter went
     * live. This sits between them at 43: a half-packed case that still runs its full
     * Pack Wrong / Baggage Bash / Snap Shut cycle and still pollutes the deck, but dies
     * early enough to land roughly one Clutter instead of two or three.
     *
     * The two cycles are deliberately coprime — the Bunny alternates on 2, the case runs
     * on 4 — so they never stack their big turns and the fight threatens without spiking.
     */
    /* FINAL ROSTER 2026-12-12: the half-packed case became a half-stacked Luggage
       Trolley (same 30 base Courage at the same 0.75, so the same 43 total), to give the
       new regular an early formation. Its cycle runs on 3, still coprime with the
       Bunny's 2. Lost Luggage keeps its own early solo formation, foyer-4. */
    id: 'foyer-4b', region: 'foyer', tier: 'early', name: 'Dust Bunny + Half-Stacked Trolley',
    members: [m('dust-bunny'), m('luggage-trolley', { hpMul: 0.75 })],
    teaches: 'Two attackers on different clocks. One turn of Guard can no longer cover '
      + 'the whole room, which is the first time that is true.',
  },

  // ── Standard: "These begin combining mechanics." ──────────────────────────
  {
    id: 'foyer-5', region: 'foyer', tier: 'standard', name: 'Dust Bunny + Portrait Greeter',
    members: [m('dust-bunny'), m('portrait-greeter')],
    teaches: 'The Portrait makes the Bunny dangerous faster than expected.',
  },
  {
    id: 'foyer-6', region: 'foyer', tier: 'standard', name: 'Coatrack Crawler + Dust Bunny',
    members: [m('coatrack-crawler'), m('dust-bunny')],
    teaches: 'Choose between disrupting Brace and preventing Dust accumulation.',
  },
  {
    /* FINAL ROSTER 2026-12-12: Lost Luggage (30) handed this slot to the Luggage
       Trolley (30), so the new regular has a standard formation; total Courage is
       unchanged. Lost Luggage still opens the region in foyer-4. */
    id: 'foyer-7', region: 'foyer', tier: 'standard', name: 'Luggage Trolley + Dust Bunny',
    members: [m('luggage-trolley'), m('dust-bunny')],
    teaches: 'A Guard wall and a thrown trunk compete with immediate escalation.',
    // BALANCE 2026-08-20 round 1 promoted this to 'early' to put a second pair
    // in the opening pool; round 2 put it back. Clutter went live in between
    // (state/run.js now registers STATUS_TRICK_DEFS, so Lost Luggage's deck
    // interference finally does something), which made this a materially harder
    // fight than the one that was promoted: opening-Scuffle cost measured 14.65
    // against an 8-12 target. The weighted roll below does the composition work
    // on its own.
  },
  {
    id: 'foyer-8', region: 'foyer', tier: 'standard', name: 'Door Greeter + Dust Bunny',
    members: [m('door-greeter'), m('dust-bunny')],
    teaches: 'Wanting to play several Tricks conflicts with the Greeter\'s rule.',
  },

  // ── Advanced: "These appear deeper in the region." ────────────────────────
  {
    id: 'foyer-9', region: 'foyer', tier: 'advanced', name: 'Coatrack Crawler + Portrait Greeter',
    members: [m('coatrack-crawler'), m('portrait-greeter')],
    teaches: 'Roused can make Umbrella Jab substantially more threatening.',
  },
  {
    id: 'foyer-10', region: 'foyer', tier: 'advanced', name: 'Lost Luggage + Door Greeter',
    members: [m('lost-luggage'), m('door-greeter')],
    teaches: 'Your hand gets less efficient while the Greeter discourages dumping it.',
  },
  {
    id: 'foyer-11', region: 'foyer', tier: 'advanced', name: 'Red Carpet Runner',
    members: [m('red-carpet-runner')],
    teaches: 'Strong enough to carry a solo encounter. The region\'s first serious telegraph.',
    minScuffle: 2,
  },
  {
    id: 'foyer-12', region: 'foyer', tier: 'advanced', name: 'Red Carpet Runner + Dust Bunny',
    members: [m('red-carpet-runner'), m('dust-bunny')],
    teaches: 'How much damage do you spend disrupting Momentum versus controlling Dust?',
    minScuffle: 2,
  },
  {
    id: 'foyer-13', region: 'foyer', tier: 'advanced', name: 'Coatrack Crawler + Lost Luggage',
    members: [m('coatrack-crawler'), m('lost-luggage')],
    teaches: 'A slower attrition fight.',
  },
  {
    id: 'foyer-14', region: 'foyer', tier: 'advanced', name: 'Door Greeter + Portrait Greeter + Dust Bunny',
    // Board order is turn order. The Portrait is placed LAST so its Roused always resolves after
    // its allies have swung — a Roused granted mid-phase would boost an attack whose
    // intent number was already on screen, and the intent must never under-report.
    members: [m('door-greeter'), m('dust-bunny'), m('portrait-greeter')],
    teaches: 'One of the region\'s hardest normal formations. The Portrait demands attention, the Greeter modifies sequencing, the Bunny punishes neglect.',
    advancedOnly: true,
  },

  // ── Big Scares ────────────────────────────────────────────────────────────
  /**
   * BALANCE 2026-08-20 (two-region round) — all three at 0.9x Courage.
   *
   * The Foyer's Big Scares were tuned when the Foyer WAS the game: at that point a
   * 78%-competent elite was the right shape, because the only thing behind it was the
   * Butler. With `RUN_LENGTH_REGIONS = 2` they are act-one elites, and act one was
   * removing 35% of all competent runs before the Nursery had been seen at all — ten of
   * sixty competent deaths were at a Foyer Big Scare and eight more were Foyer Scuffles
   * fought on the Courage those Big Scares had taken. Whole-run survival is the product
   * of every act, so an act-one elite band that was correct for a one-act game caps a
   * two-act game far below its own target.
   *
   * Swept at the real Foyer elite door, 45 fights per step (`sweep.py --tier elite`):
   *
   *   xCourage   competent   naive   turns
   *     1.00       80.0%     55.6%    9.1
   *     0.90       91.1%     73.3%    8.1     <- here
   *     0.85       95.6%     75.6%    7.8
   *     0.80      100.0%     77.8%    7.4
   *
   * 0.85 and below make them free for a competent player and stop teaching anything.
   * 0.90 keeps an 18-point skill gap and still costs 35 Courage to win.
   *
   * Applied as `hpMul` here rather than in `enemies/foyer.js` because this pass owns the
   * encounter tables, not the Foyer roster — see the note in docs/notes/.
   */
  {
    id: 'foyer-scare-coatcheck', region: 'foyer', tier: 'elite', name: 'The Grand Coatcheck',
    members: [m('grand-coatcheck', { hpMul: 0.9 })],
    teaches: 'Adaptability. Accept the current Garment or spend 18 damage in a turn to Snag it.',
  },
  {
    id: 'foyer-scare-guest', region: 'foyer', tier: 'elite', name: 'Unwelcome Guest',
    members: [m('unwelcome-guest', { hpMul: 0.9 })],
    teaches: 'Pattern breaking. It never says "do not play Skills" — only "not three of them again".',
  },
  {
    id: 'foyer-scare-bell', region: 'foyer', tier: 'elite', name: 'The House Bell',
    members: [m('house-bell', { hpMul: 0.9 })],
    teaches: 'Add management. Race the Toll, or kill its summons to push Resonance back down.',
  },

  // ── Boss ──────────────────────────────────────────────────────────────────
  {
    id: 'foyer-boss', region: 'foyer', tier: 'boss', name: 'The Butler',
    members: [m('butler')],
    teaches: 'House Rules. Breaking one is sometimes correct — three Flustered makes him Discomposed.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Forgotten Nursery — docs/design/regions/02-nursery.md §8–§11
// ─────────────────────────────────────────────────────────────────────────────
const NURSERY = [
  // ── Early ─────────────────────────────────────────────────────────────────
  {
    id: 'nursery-1', region: 'nursery', tier: 'early', name: 'Button Baby',
    members: [m('button-baby')],
    teaches: 'A support enemy with nobody to support. It still fights — and shows you what a Button is for.',
  },
  {
    id: 'nursery-2', region: 'nursery', tier: 'early', name: 'Jack in the Box',
    members: [m('jack-in-the-box')],
    teaches: 'Introduces Wound Up and Jammed. Break the Guard, unwind the POP.',
  },
  {
    id: 'nursery-3', region: 'nursery', tier: 'early', name: 'Porcelain Doll',
    members: [m('porcelain-doll')],
    teaches: 'Enemies that change at Courage thresholds. Hurting it makes it worse.',
  },
  {
    /* FINAL ROSTER 2026-12-12: the solo Patchwork Soldier (38) became the new Crib
       Curtains (34), so the new regular has an early formation. The Soldier is still
       met in the standard pool, nursery-6. */
    id: 'nursery-4', region: 'nursery', tier: 'early', name: 'Crib Curtains',
    members: [m('crib-curtains')],
    teaches: 'A plain cycle, alone: Guard, a wrap that Smothers, a snap. Read it before the room gets busy.',
  },

  // ── Standard ──────────────────────────────────────────────────────────────
  {
    id: 'nursery-5', region: 'nursery', tier: 'standard', name: 'Button Baby + Jack in the Box',
    members: [m('button-baby'), m('jack-in-the-box')],
    teaches: 'A Button can dramatically change POP!',
  },
  {
    /* FINAL ROSTER 2026-12-12: the Porcelain Doll (36) handed this slot to the Crib
       Curtains (34), so the new regular has a standard formation. The Doll still opens
       in nursery-3 and fights in nursery-10 and nursery-12. */
    id: 'nursery-6', region: 'nursery', tier: 'standard', name: 'Patchwork Soldier + Crib Curtains',
    members: [m('patchwork-soldier'), m('crib-curtains')],
    teaches: 'The Soldier patches up whatever you tore through, while the Curtains wrap you.',
  },
  {
    id: 'nursery-7', region: 'nursery', tier: 'standard', name: 'Blanket Blob + Button Baby',
    members: [m('blanket-blob'), m('button-baby')],
    teaches: 'The Blob protects the support enemy while the support enemy improves the Blob.',
  },
  {
    id: 'nursery-8', region: 'nursery', tier: 'standard', name: 'Building-Block Message + Button Baby',
    members: [m('building-block-message'), m('button-baby')],
    teaches: 'Every Button adds a Letter. Enemy mechanics visibly feeding each other.',
    minScuffle: 2,
  },

  // ── Advanced ──────────────────────────────────────────────────────────────
  {
    id: 'nursery-9', region: 'nursery', tier: 'advanced', name: 'Building-Block Message + Patchwork Soldier',
    members: [m('building-block-message'), m('patchwork-soldier')],
    teaches: 'Every repair adds a Letter. This gets dangerous surprisingly quickly.',
    minScuffle: 2,
  },
  {
    id: 'nursery-10', region: 'nursery', tier: 'advanced', name: 'Blanket Blob + Porcelain Doll',
    members: [m('blanket-blob'), m('porcelain-doll')],
    teaches: 'Cover makes it hard to push the Doll quickly through its dangerous middle state.',
  },
  {
    id: 'nursery-11', region: 'nursery', tier: 'advanced', name: 'Jack in the Box + Patchwork Soldier',
    members: [m('jack-in-the-box'), m('patchwork-soldier')],
    teaches: 'The Soldier repairs the damage you spent trying to Jam the Jack.',
  },
  {
    id: 'nursery-12', region: 'nursery', tier: 'advanced', name: 'Button Baby + Blanket Blob + Porcelain Doll',
    members: [m('button-baby'), m('blanket-blob'), m('porcelain-doll')],
    teaches: 'A target priority puzzle: the support, the protector, or the escalating Doll?',
    advancedOnly: true, requiresSeen: ['jack-in-the-box', 'porcelain-doll'],
  },
  {
    id: 'nursery-13', region: 'nursery', tier: 'advanced', name: 'Building-Block Message + Blanket Blob',
    members: [m('building-block-message'), m('blanket-blob')],
    teaches: 'Cover adds a Letter the moment it lands. The Message escalates from there.',
    minScuffle: 2,
  },
  {
    id: 'nursery-14', region: 'nursery', tier: 'advanced', name: 'Patchwork Soldier + Building-Block Message + Button Baby',
    members: [m('patchwork-soldier'), m('building-block-message'), m('button-baby')],
    teaches: 'One of the Nursery\'s hardest ordinary encounters. Every Button and every repair accelerates the Message.',
    advancedOnly: true, requiresSeen: ['jack-in-the-box', 'porcelain-doll'],
  },

  // ── Big Scares ────────────────────────────────────────────────────────────
  {
    id: 'nursery-scare-chest', region: 'nursery', tier: 'elite', name: 'The Toy Chest',
    members: [m('toy-chest')],
    teaches: 'Battlefield management. Hold the lid shut, farm the toys, or race the chest.',
  },
  {
    id: 'nursery-scare-giant', region: 'nursery', tier: 'elite', name: 'The Patchwork Giant',
    members: [m('patchwork-giant')],
    teaches: 'Progressive transformation. It loses options and gains damage as you dismantle it.',
  },
  {
    id: 'nursery-scare-twins', region: 'nursery', tier: 'elite', name: 'Prim and Proper',
    members: [m('porcelain-twin-prim'), m('porcelain-twin-proper')],
    teaches: 'Effect transfer. Split them, or push both into Shattered at the same time.',
  },

  // ── Boss ──────────────────────────────────────────────────────────────────
  {
    id: 'nursery-boss', region: 'nursery', tier: 'boss', name: 'The Governess',
    members: [m('governess'), m('favorite-doll')],
    teaches: 'Stitched Together. Tear the Doll for a window, and decide whether her repair turns are your setup time.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Sleeping Quarters — docs/design/regions/03-sleeping-quarters.md §9–§12
// ─────────────────────────────────────────────────────────────────────────────
const SQ = [
  // ── Early ─────────────────────────────────────────────────────────────────
  {
    id: 'sq-1', region: 'sleeping-quarters', tier: 'early', name: 'Sleepwalking Ghost',
    members: [m('sleepwalking-ghost')],
    teaches: 'Introduces Drowsy — a status Trick that is inefficient rather than dead.',
  },
  {
    id: 'sq-2', region: 'sleeping-quarters', tier: 'early', name: 'Slipper Skitter',
    members: [m('slipper-skitter')],
    teaches: 'Introduces temporary target inefficiency. Do not lead with your biggest Attack.',
  },
  {
    /* FINAL ROSTER 2026-12-12: the solo Blanket Creeper (39) became the new Rocking
       Chair (30), so the new regular has an early formation. The Creeper still meets
       the player in the standard pool, sq-7. */
    id: 'sq-3', region: 'sleeping-quarters', tier: 'early', name: 'Rocking Chair',
    members: [m('rocking-chair')],
    teaches: 'A plain rocking rhythm: Guard, a hard rock forward, two quick creaks. Learn to read a cycle.',
  },
  {
    id: 'sq-4', region: 'sleeping-quarters', tier: 'early', name: 'Wardrobe Guest',
    members: [m('wardrobe-guest')],
    teaches: 'Introduces Hidden. Not invulnerable — a different set of available interactions.',
  },

  // ── Standard ──────────────────────────────────────────────────────────────
  {
    id: 'sq-5', region: 'sleeping-quarters', tier: 'standard', name: 'Sleepwalking Ghost + Slipper Skitter',
    members: [m('sleepwalking-ghost'), m('slipper-skitter')],
    teaches: 'Deck interference while an evasive enemy harasses you.',
  },
  {
    /* FINAL ROSTER 2026-12-12: the Wardrobe Guest (36) handed this slot to the Rocking
       Chair (30), so the new regular has a standard formation. The Guest still opens in
       sq-4 and fights in sq-10 and sq-13. */
    id: 'sq-6', region: 'sleeping-quarters', tier: 'standard', name: 'Rocking Chair + Sleepwalking Ghost',
    members: [m('rocking-chair'), m('sleepwalking-ghost')],
    teaches: 'Drowsy clogs your hand on exactly the turns the Chair comes rocking forward.',
  },
  {
    id: 'sq-7', region: 'sleeping-quarters', tier: 'standard', name: 'Blanket Creeper + Bedsheet Apparition',
    members: [m('blanket-creeper'), m('bedsheet-apparition')],
    teaches: 'Darkness makes the Creeper worse while its Layers make killing the Apparition inconvenient.',
    minScuffle: 1,
  },
  {
    id: 'sq-8', region: 'sleeping-quarters', tier: 'standard', name: 'Alarm Clock',
    members: [m('alarm-clock')],
    teaches: 'The complete Wind-Up cycle with no distractions. Watch a 26 assemble itself.',
    minScuffle: 1,
  },

  // ── Advanced ──────────────────────────────────────────────────────────────
  {
    id: 'sq-9', region: 'sleeping-quarters', tier: 'advanced', name: 'Alarm Clock + Sleepwalking Ghost',
    members: [m('alarm-clock'), m('sleepwalking-ghost')],
    teaches: 'Drowsy interferes with exactly the turn you wanted to answer RING!',
    minScuffle: 1,
  },
  {
    id: 'sq-10', region: 'sleeping-quarters', tier: 'advanced', name: 'Wardrobe Guest + Bedsheet Apparition',
    members: [m('wardrobe-guest'), m('bedsheet-apparition')],
    teaches: 'Darkness improves the Guest\'s hiding cycle.',
    requiresSeen: ['wardrobe-guest'],
  },
  {
    id: 'sq-11', region: 'sleeping-quarters', tier: 'advanced', name: 'Blanket Creeper + Slipper Skitter',
    members: [m('blanket-creeper'), m('slipper-skitter')],
    teaches: 'One resists sustained pressure, the other resists careless opening attacks.',
  },
  {
    id: 'sq-12', region: 'sleeping-quarters', tier: 'advanced', name: 'Alarm Clock + Bedsheet Apparition',
    members: [m('alarm-clock'), m('bedsheet-apparition')],
    teaches: 'The Apparition amplifies the major scare while the Alarm Clock forces urgent target decisions.',
    minScuffle: 1,
  },
  {
    id: 'sq-13', region: 'sleeping-quarters', tier: 'advanced', name: 'Wardrobe Guest + Blanket Creeper',
    members: [m('wardrobe-guest'), m('blanket-creeper')],
    teaches: 'A slower tactical fight where targeting windows matter.',
  },
  {
    id: 'sq-14', region: 'sleeping-quarters', tier: 'advanced', name: 'Slipper Skitter + Bedsheet Apparition + Alarm Clock',
    // Apparition placed LAST: Darkness expires at the start of its turn, so from any earlier
    // slot it would strip the +2 out of an ally's already-telegraphed attack.
    members: [m('slipper-skitter'), m('alarm-clock'), m('bedsheet-apparition')],
    teaches: 'One of the region\'s hardest. The Skitter distracts, the Apparition amplifies, and the Alarm Clock looms.',
    advancedOnly: true, minScuffle: 1,
  },

  // ── Big Scares ────────────────────────────────────────────────────────────
  {
    id: 'sq-scare-terror', region: 'sleeping-quarters', tier: 'elite', name: 'The Bedside Vigil',
    members: [m('bedside-vigil')],
    teaches: 'Intent uncertainty with full agency — your first Trick picks the branch.',
  },
  {
    id: 'sq-scare-hydra', region: 'sleeping-quarters', tier: 'elite', name: 'Blanket Hydra',
    members: [
      m('blanket-hydra'), m('hydra-head-snoring'), m('hydra-head-biting'), m('hydra-head-crying'),
    ],
    teaches: 'Heads or body? Push the body below half Courage and the Heads stop coming back.',
  },
  {
    id: 'sq-scare-wardrobe', region: 'sleeping-quarters', tier: 'elite', name: 'The Grand Wardrobe',
    members: [m('the-wardrobe'), m('wardrobe-door-left'), m('wardrobe-door-right')],
    teaches: 'Break a Door to reach the body. Break both and it takes 20% more for the rest of the fight.',
  },

  // ── Boss ──────────────────────────────────────────────────────────────────
  {
    id: 'sq-boss', region: 'sleeping-quarters', tier: 'boss', name: 'The Thing Beneath',
    members: [m('thing-beneath')],
    teaches: 'Standing, Covered, Underneath. Decide when to attack and when to prepare for BOO.',
  },
];


// ─────────────────────────────────────────────────────────────────────────────
// The Kitchens and Cellars — docs/design/regions/04-kitchens-cellars.md §8–§11
// ─────────────────────────────────────────────────────────────────────────────
const KC = [
  // ── Early: one lesson each, in the order the design introduces them ───────
  {
    id: 'kc-1', region: 'kitchens-cellars', tier: 'early', name: 'Dish Stack',
    members: [m('dish-stack')],
    teaches: 'A visible, temporary modification to a familiar attack. You get a turn to plan against it.',
  },
  {
    id: 'kc-2', region: 'kitchens-cellars', tier: 'early', name: 'Jam Jar',
    members: [m('jam-jar')],
    teaches: 'Introduces Sticky — interference that costs tempo rather than hand size.',
  },
  {
    id: 'kc-3', region: 'kitchens-cellars', tier: 'early', name: 'Dough Blob',
    members: [m('dough-blob')],
    teaches: 'Introduces splitting. Killing it cleanly from above 16 is worth more than killing it efficiently.',
  },
  {
    /* FINAL ROSTER 2026-12-12: the solo Rising Batter (40) became the new Rolling Pin
       (30), so the new regular has an early formation. The Batter still meets the
       player in the standard pool, kc-8. */
    id: 'kc-4', region: 'kitchens-cellars', tier: 'early', name: 'Rolling Pin',
    members: [m('rolling-pin')],
    teaches: 'A plain cycle that ends in a puff of flour: the first Sticky can come from an attack, not only a Jar.',
  },

  // ── Standard ──────────────────────────────────────────────────────────────
  {
    id: 'kc-5', region: 'kitchens-cellars', tier: 'standard', name: 'Dish Stack + Jam Jar',
    members: [m('dish-stack'), m('jam-jar')],
    teaches: 'Simple pressure plus tempo interference.',
  },
  {
    /* FINAL ROSTER 2026-12-12: the Dish Stack (29) handed this slot to the Rolling Pin
       (30), +1 Courage, so the new regular has a standard formation. The Dish Stack
       still opens in kc-1 and fights in kc-5. */
    id: 'kc-6', region: 'kitchens-cellars', tier: 'standard', name: 'Dough Blob + Rolling Pin',
    members: [m('dough-blob'), m('rolling-pin')],
    teaches: 'The Pin pressures you and floors your deck with Sticky while the Blob threatens to multiply.',
  },
  {
    id: 'kc-7', region: 'kitchens-cellars', tier: 'standard', name: 'Candy Clump + Jam Jar',
    members: [m('candy-clump'), m('jam-jar')],
    teaches: 'Killing the Jar first improves the Clump\'s next attack. Order is the whole question.',
  },
  {
    id: 'kc-8', region: 'kitchens-cellars', tier: 'standard', name: 'Rising Batter + Jam Jar',
    members: [m('rising-batter'), m('jam-jar')],
    teaches: 'Keep touching the Batter while Sticky eats the Nerve you wanted to touch it with.',
  },

  // ── Advanced ──────────────────────────────────────────────────────────────
  {
    id: 'kc-9', region: 'kitchens-cellars', tier: 'advanced', name: 'Candy Clump + Dish Stack',
    members: [m('candy-clump'), m('dish-stack')],
    teaches: 'Killing the Dish Stack may hand its piece of crockery straight to the Clump.',
  },
  {
    id: 'kc-10', region: 'kitchens-cellars', tier: 'advanced', name: 'Dough Blob + Candy Clump',
    members: [m('dough-blob'), m('candy-clump')],
    teaches: 'If the Blob divides and the Doughlings die, the Clump eats dough repeatedly.',
  },
  {
    id: 'kc-11', region: 'kitchens-cellars', tier: 'advanced', name: 'Pantry Mimic + Jam Jar',
    members: [m('pantry-mimic'), m('jam-jar')],
    teaches: 'One useful Trick goes behind the Mimic while the Jar degrades your tempo.',
  },
  {
    id: 'kc-12', region: 'kitchens-cellars', tier: 'advanced',
    name: 'Rising Batter + Dish Stack + Jam Jar',
    members: [m('rising-batter'), m('dish-stack'), m('jam-jar')],
    teaches: 'High tempo. Pressure on the Batter, small repeated hits, and Sticky throughout.',
  },
  {
    id: 'kc-13', region: 'kitchens-cellars', tier: 'advanced', name: 'Pantry Mimic + Candy Clump',
    members: [m('pantry-mimic'), m('candy-clump')],
    teaches: 'Reveal and kill the Mimic first and the Clump takes 10 Guard off its corpse.',
  },
  {
    id: 'kc-14', region: 'kitchens-cellars', tier: 'advanced',
    name: 'Dough Blob + Candy Clump + Rising Batter',
    members: [m('dough-blob'), m('candy-clump'), m('rising-batter')],
    teaches: 'The Blob multiplies, the Clump grows on death, the Batter grows on neglect. Constant re-evaluation.',
    advancedOnly: true, minScuffle: 1,
  },

  // ── Big Scares ────────────────────────────────────────────────────────────
  {
    id: 'kc-scare-oven', region: 'kitchens-cellars', tier: 'elite', name: 'The Hungry Dumbwaiter',
    members: [m('hungry-dumbwaiter'), m('dough-blob'), m('jam-jar')],
    teaches: 'Kill the ingredients, hit the Dumbwaiter, or let it send one down the shaft and deal with what comes back.',
  },
  {
    id: 'kc-scare-golem', region: 'kitchens-cellars', tier: 'elite', name: 'The Sugar Golem',
    members: [m('sugar-golem')],
    teaches: 'Three layers, read off its Courage. The last one is soft and hits hardest.',
  },
  {
    id: 'kc-scare-poltergeist', region: 'kitchens-cellars', tier: 'elite',
    name: 'The Clockwork Mixer',
    members: [m('clockwork-mixer')],
    teaches: 'Variable but never opaque — the attachments are visible and each one is one line of rules.',
  },

  // ── Boss ──────────────────────────────────────────────────────────────────
  {
    id: 'kc-boss', region: 'kitchens-cellars', tier: 'boss', name: 'The Oven Maw',
    members: [m('oven-maw')],
    teaches: 'Read the Recipe Board. Hurt it hard enough in one turn and the last Ingredient is spilled.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Impossible Greenhouse — docs/design/regions/05-greenhouse.md §9-§15
// ─────────────────────────────────────────────────────────────────────────────
const GH = [
  // ── Early (§9): one lesson each, in the order the chapter introduces them ──
  { id: 'gh-1', region: 'greenhouse', tier: 'early', name: 'Potling',
    members: [m('potling')],
    teaches: 'Seedlings. The thing on the floor is harmless now and will not stay harmless.' },
  /* FINAL ROSTER 2026-12-12: the solo Snapping Blossom (37) became the new Garden
     Statue (34), so the new regular has an early formation. The Blossom still meets
     the player in the standard pool, gh-6. */
  { id: 'gh-2', region: 'greenhouse', tier: 'early', name: 'Garden Statue',
    members: [m('garden-statue')],
    teaches: 'A plain stone cycle: it holds still behind Guard, shoves, then moves when you blink.' },
  { id: 'gh-3', region: 'greenhouse', tier: 'early', name: 'Spore Puff',
    members: [m('spore-puff')],
    teaches: 'Delayed damage that outlives the thing that scheduled it.' },
  { id: 'gh-4', region: 'greenhouse', tier: 'early', name: 'Topiary Hare',
    members: [m('topiary-beast')],
    teaches: 'An enemy that reshapes itself around how you played last turn.' },

  // ── Standard (§10) ────────────────────────────────────────────────────────
  { id: 'gh-5', region: 'greenhouse', tier: 'standard', name: 'Potling + Creeping Ivy',
    members: [m('potling'), m('creeping-ivy')],
    teaches: 'The Ivy protects the Potling while its Seedlings come up.' },
  { id: 'gh-6', region: 'greenhouse', tier: 'standard', name: 'Snapping Blossom + Spore Puff',
    members: [m('snapping-blossom'), m('spore-puff')],
    teaches: 'Immediate Bloom pressure against damage already scheduled.' },
  { id: 'gh-7', region: 'greenhouse', tier: 'standard', name: 'Topiary Hound + Potling',
    members: [m('topiary-hound'), m('potling')],
    teaches: 'Repeated attacks into the Topiary Hound compete with pruning Seedlings.' },
  /* FINAL ROSTER 2026-12-12: the Topiary Hare (43) handed this slot to the Garden
     Statue (34), so the new regular has a standard formation. The Hare still opens in
     gh-4 and fights in gh-11 and gh-13. */
  { id: 'gh-8', region: 'greenhouse', tier: 'standard', name: 'Garden Statue + Creeping Ivy',
    members: [m('garden-statue'), m('creeping-ivy')],
    teaches: 'The Ivy holds on to a Statue that is already holding still behind its Guard.' },

  // ── Advanced (§11) ────────────────────────────────────────────────────────
  { id: 'gh-9', region: 'greenhouse', tier: 'advanced', name: 'Spore Puff + Potling',
    members: [m('spore-puff'), m('potling')],
    teaches: 'The floor fills up with future problems.' },
  { id: 'gh-10', region: 'greenhouse', tier: 'advanced', name: 'Snapping Blossom + Topiary Hound',
    members: [m('snapping-blossom'), m('topiary-hound')],
    teaches: 'The Blossom wants burst; the Topiary Hound punishes it.' },
  { id: 'gh-11', region: 'greenhouse', tier: 'advanced', name: 'Topiary Hare + Spore Puff',
    members: [m('topiary-beast'), m('spore-puff')],
    teaches: 'React to a changing form while planning around a landing Cloud.' },
  { id: 'gh-12', region: 'greenhouse', tier: 'advanced',
    name: 'Creeping Ivy + Topiary Hound + Potling',
    members: [m('creeping-ivy'), m('topiary-hound'), m('potling')],
    teaches: 'A target puzzle: Entwine, retaliation and Seeds all want different answers.' },
  { id: 'gh-13', region: 'greenhouse', tier: 'advanced', name: 'Topiary Hare + Snapping Blossom',
    members: [m('topiary-beast'), m('snapping-blossom')],
    teaches: 'Two enemies changing state on two different schedules.' },
  { id: 'gh-14', region: 'greenhouse', tier: 'advanced',
    name: 'Potling + Spore Puff + Snapping Blossom',
    members: [m('potling'), m('spore-puff'), m('snapping-blossom')],
    teaches: 'Seedlings threaten future enemies, Spores threaten future damage, Bloom threatens a major attack. You cannot solve all three.',
    advancedOnly: true, minScuffle: 1 },

  // ── Big Scares (§13-§15) ──────────────────────────────────────────────────
  { id: 'gh-scare-compost', region: 'greenhouse', tier: 'elite', name: 'The Compost Colossus',
    members: [m('compost-colossus')],
    teaches: 'Take the Nodes, race the body, or push it under half and then take the Nodes.' },
  /* The Head Gardener was the boss until 2026-09-12; the Conservatory, which
     was this Big Scare, is the boss now (Josh). */
  { id: 'gh-scare-gardener', region: 'greenhouse', tier: 'elite', name: 'The Head Gardener',
    members: [m('head-gardener')],
    teaches: 'Which plant hurts YOUR deck? And it will eat its own garden for damage if you leave one too long.' },
  { id: 'gh-scare-topiary', region: 'greenhouse', tier: 'elite', name: 'The Ancient Topiary',
    members: [m('ancient-topiary')],
    teaches: 'Four forms, and your first Trick each turn picks which one arrives.' },

  // ── Boss ──────────────────────────────────────────────────────────────────
  { id: 'gh-boss', region: 'greenhouse', tier: 'boss', name: 'The Living Conservatory',
    members: [m('carnivorous-conservatory')],
    teaches: 'A pressure gauge: ignore the room and the room becomes the fight. At half, it stops waiting to be told.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Mansion Graveyard — docs/design/regions/06-graveyard.md §9-§15
// ─────────────────────────────────────────────────────────────────────────────
const GY = [
  // ── Early (§9) ────────────────────────────────────────────────────────────
  { id: 'gy-1', region: 'graveyard', tier: 'early', name: 'Funeral Veil',
    members: [m('funeral-veil')],
    teaches: 'Countdown. What is coming, and in how many turns.' },
  { id: 'gy-2', region: 'graveyard', tier: 'early', name: 'Headstone Walker',
    members: [m('headstone-walker')],
    teaches: 'Delayed retaliation. Attack freely now; the bill arrives on a schedule.' },
  /* FINAL ROSTER 2026-12-12: the solo Epitaph Spirit (35) became the new Grave
     Lantern (30), so the new regular has an early formation. The Spirit still fights
     in gy-7, gy-11 and gy-13, and THE DOORS OPEN still sends one out. */
  { id: 'gy-3', region: 'graveyard', tier: 'early', name: 'Grave Lantern',
    members: [m('grave-lantern')],
    teaches: 'A plain cycle that lights the way, swings, then shutters its glass.' },
  { id: 'gy-4', region: 'graveyard', tier: 'early', name: 'Funeral Flowers',
    members: [m('funeral-flowers')],
    teaches: 'Killing something is not always the end of it.' },

  // ── Standard (§10) ────────────────────────────────────────────────────────
  { id: 'gy-5', region: 'graveyard', tier: 'standard', name: 'Funeral Veil + Headstone Walker',
    members: [m('funeral-veil'), m('headstone-walker')],
    teaches: 'A Mark and a Retaliation that can come due on the same turn.' },
  /* FINAL ROSTER 2026-12-12: the Mourning Candle (26) handed this slot to the Grave
     Lantern (30), so the new regular has a standard formation (53 -> 57 Courage,
     +7.5%). The Candle still fights in gy-8, gy-11 and gy-12. */
  { id: 'gy-6', region: 'graveyard', tier: 'standard', name: 'Grave Lantern + Funeral Flowers',
    members: [m('grave-lantern'), m('funeral-flowers')],
    teaches: 'The Lantern lights the way for the flowers, and the flowers come back anyway.' },
  { id: 'gy-7', region: 'graveyard', tier: 'standard', name: 'Gargoyle + Epitaph Spirit',
    members: [m('gargoyle'), m('epitaph-spirit')],
    teaches: 'You know every future attack. You also know which of your Tricks got more expensive.' },
  { id: 'gy-8', region: 'graveyard', tier: 'standard', name: 'Headstone Walker + Mourning Candle',
    members: [m('headstone-walker'), m('mourning-candle')],
    teaches: 'Killing the Walker charges the Candle on the spot.' },

  // ── Advanced (§11) ────────────────────────────────────────────────────────
  { id: 'gy-9', region: 'graveyard', tier: 'advanced', name: 'Funeral Veil + Gargoyle',
    members: [m('funeral-veil'), m('gargoyle')],
    teaches: 'Future damage and future Nerve pressure, overlapping.' },
  { id: 'gy-10', region: 'graveyard', tier: 'advanced', name: 'Funeral Flowers + Headstone Walker',
    members: [m('funeral-flowers'), m('headstone-walker')],
    teaches: 'You can time the flowers\' disappearance around Epitaph Comes Due.' },
  { id: 'gy-11', region: 'graveyard', tier: 'advanced', name: 'Epitaph Spirit + Mourning Candle',
    members: [m('epitaph-spirit'), m('mourning-candle')],
    teaches: 'Perfect information about one enemy, and kill order deciding the other.' },
  { id: 'gy-12', region: 'graveyard', tier: 'advanced',
    name: 'Funeral Veil + Funeral Flowers + Mourning Candle',
    members: [m('funeral-veil'), m('funeral-flowers'), m('mourning-candle')],
    teaches: 'Defeating either of them rewrites the timeline.' },
  { id: 'gy-13', region: 'graveyard', tier: 'advanced', name: 'Headstone Walker + Epitaph Spirit',
    members: [m('headstone-walker'), m('epitaph-spirit')],
    teaches: 'Two entirely predictable threats, and a deceptively hard defence puzzle.' },
  { id: 'gy-14', region: 'graveyard', tier: 'advanced',
    name: 'Funeral Veil + Headstone Walker + Gargoyle',
    members: [m('funeral-veil'), m('headstone-walker'), m('gargoyle')],
    teaches: 'A Mark, stored Retaliation, Forgotten Tricks and two live intents at once. Mental scheduling, not aggression.',
    advancedOnly: true, minScuffle: 1 },

  // ── Big Scares (§13-§15) ──────────────────────────────────────────────────
  { id: 'gy-scare-angel', region: 'graveyard', tier: 'elite', name: 'The Mourning Angel',
    members: [m('mourning-angel')],
    teaches: 'Prepare, endure, punish. Every point you take off it while Still is in the swing that follows.' },
  { id: 'gy-scare-choir', region: 'graveyard', tier: 'elite', name: 'The Cemetery Gate',
    members: [m('cemetery-gate-bars'), m('cemetery-gate-lock'), m('cemetery-gate-chains'), m('cemetery-gate-arch')],
    teaches: 'Four timelines, all visible. Which one do you erase first?' },
  { id: 'gy-scare-mouth', region: 'graveyard', tier: 'elite', name: 'The Mausoleum',
    members: [m('mausoleum')],
    teaches: 'One long clock, and offence is what pushes it backwards.' },

  // ── Boss ──────────────────────────────────────────────────────────────────
  { id: 'gy-boss', region: 'graveyard', tier: 'boss', name: 'The Weeping Monument',
    members: [m('weeping-monument')],
    teaches: 'Read the Inscription. Smudging everything is not the answer, because a full Inscription accelerates itself.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Withered Hedge Maze - docs/design/regions/12-hedge-maze.md §9-§12
//
// The ladder is two opposite retaliators. The Garden Bell banks what you do to
// it and the Dead Rose Trellis runs out of thorns; the Hedge Gate gets its own solo
// Scuffle before anything else meets it, because it is the one that punishes
// exactly the answer the first two taught.
// ─────────────────────────────────────────────────────────────────────────────
const HM = [
  // ── Early (§9) ----------------------------------------------------------
  { id: 'hm-1', region: 'hedge-maze', tier: 'early', name: 'Garden Bell',
    members: [m('garden-bell')],
    teaches: 'It banks every Attack you land and spends the lot at once.' },
  { id: 'hm-2', region: 'hedge-maze', tier: 'early', name: 'Garden Lantern',
    members: [m('garden-lantern')],
    teaches: 'Nothing here hits back. A plain glare on a fixed beat, so you can learn the rows before the rest of the garden bills you.' },
  { id: 'hm-3', region: 'hedge-maze', tier: 'early', name: 'Dead Rose Trellis',
    members: [m('dead-rose-trellis')],
    teaches: 'Finite retaliation. Strip the thorns and there is a window behind them.' },
  { id: 'hm-4', region: 'hedge-maze', tier: 'early', name: 'Rake Poltergeist',
    members: [m('rake-poltergeist')],
    teaches: 'It gets more dangerous the closer it is to falling over.' },

  // ── Standard (§10) ------------------------------------------------------
  { id: 'hm-5', region: 'hedge-maze', tier: 'standard', name: 'Garden Lantern + Garden Bell',
    members: [m('garden-lantern'), m('garden-bell')],
    teaches: 'The Lantern is safe to hit and the Bell banks every hit. Choose where the small swings go.' },
  { id: 'hm-6', region: 'hedge-maze', tier: 'standard', name: 'Dead Rose Trellis + Leaf Swarm',
    members: [m('dead-rose-trellis'), m('leaf-swarm')],
    teaches: 'Wounding the Trellis gives the Swarm something to eat.' },
  { id: 'hm-7', region: 'hedge-maze', tier: 'standard', name: 'Rake Poltergeist + Birdbath Spirit',
    members: [m('rake-poltergeist'), m('birdbath-spirit')],
    teaches: 'Both of them behave differently depending on how hard you swing.' },
  { id: 'hm-8', region: 'hedge-maze', tier: 'standard', name: 'Hedge Gate',
    members: [m('hedge-gate')],
    teaches: 'Retaliation that GROWS BACK. Small attacks get worse; big ones prune it.' },

  // ── Advanced (§11) ------------------------------------------------------
  { id: 'hm-9', region: 'hedge-maze', tier: 'advanced', name: 'Hedge Gate + Birdbath Spirit',
    members: [m('hedge-gate'), m('birdbath-spirit')],
    teaches: 'One wants one big swing. The other wants a big swing every single turn.' },
  { id: 'hm-10', region: 'hedge-maze', tier: 'advanced', name: 'Leaf Swarm + Rake Poltergeist',
    members: [m('leaf-swarm'), m('rake-poltergeist')],
    teaches: 'The Poltergeist hurts itself, and the Swarm is waiting for exactly that.' },
  { id: 'hm-11', region: 'hedge-maze', tier: 'advanced', name: 'Dead Rose Trellis + Garden Bell',
    members: [m('dead-rose-trellis'), m('garden-bell')],
    teaches: 'Two different bills for the same swing.' },
  { id: 'hm-12', region: 'hedge-maze', tier: 'advanced',
    name: 'Hedge Gate + Leaf Swarm + Garden Bell',
    members: [m('hedge-gate'), m('leaf-swarm'), m('garden-bell')],
    teaches: 'Everything on this board charges you for attacking it, in three different currencies.' },
  { id: 'hm-13', region: 'hedge-maze', tier: 'advanced', name: 'Birdbath Spirit + Dead Rose Trellis',
    members: [m('birdbath-spirit'), m('dead-rose-trellis')],
    teaches: 'Commit to one and the other takes everything back.' },
  { id: 'hm-14', region: 'hedge-maze', tier: 'advanced',
    name: 'Hedge Gate + Rake Poltergeist + Birdbath Spirit',
    members: [m('hedge-gate'), m('rake-poltergeist'), m('birdbath-spirit')],
    teaches: 'Prune, suppress, and finish — and you cannot do all three in one turn.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§13-§15) ----------------------------------------------
  { id: 'hm-scare-minotaur', region: 'hedge-maze', tier: 'elite', name: 'The Gardener of Rot',
    members: [m('gardener-of-rot')],
    teaches: 'Interrupt the Charge or suppress the regrowth. Probably not both.' },
  { id: 'hm-scare-idol', region: 'hedge-maze', tier: 'elite', name: 'The Briar Idol',
    members: [m('briar-idol'), m('briar-ring-1'), m('briar-ring-2'), m('briar-ring-3')],
    teaches: 'Three rings of retaliation, and breaking one makes it angrier for good.' },
  { id: 'hm-scare-carrion', region: 'hedge-maze', tier: 'elite', name: 'The Fountain Spirit',
    members: [m('fountain-spirit'), m('fountain-spirit-cherub'), m('fountain-spirit-guardian'), m('fountain-spirit-water-bearer')],
    teaches: 'Three statues that turn back — until the Spirit is under half.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'hm-boss', region: 'hedge-maze', tier: 'boss', name: 'The Dead Fountain',
    members: [m('dead-fountain')],
    teaches: 'You drive its Decay Cycle as well as its Courage, and they pull against each other.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Secret Passages - docs/design/regions/13-secret-passages.md §10-§13
//
// §10-§12's fourteen Scuffles verbatim, and the shape of the ladder is the
// region's lesson: every EARLY Scuffle is one enemy alone, because Hidden,
// Passage, stolen Nerve and moved Tricks are four different kinds of "it is
// still there" and meeting two at once teaches neither.
// ─────────────────────────────────────────────────────────────────────────────
const SP = [
  // ── Early (§10) ---------------------------------------------------------
  { id: 'sp-1', region: 'secret-passages', tier: 'early', name: 'Key Cabinet',
    members: [m('key-cabinet')],
    teaches: 'Play three Tricks in a turn and it opens. Until then your first Attack is halved.' },
  { id: 'sp-2', region: 'secret-passages', tier: 'early', name: 'Vent Whisper',
    members: [m('vent-whisper')],
    teaches: 'Hidden: Attack Tricks cannot reach it. Everything else still can.' },
  { id: 'sp-3', region: 'secret-passages', tier: 'early', name: 'Floor Hatch',
    members: [m('floor-hatch')],
    teaches: 'It moves your Tricks between piles and destroys nothing.' },
  /* Final roster (2026-12-12): the Servant Bell takes the Key Snatcher's solo
     slot (28 Courage for 32). The Snatcher is still met in STANDARD, beside the
     Peephole Watcher, before any ADVANCED formation. */
  { id: 'sp-4', region: 'secret-passages', tier: 'early', name: 'Servant Bell',
    members: [m('servant-bell')],
    teaches: 'It rings for the staff, but alone there is nobody to tell and nothing it has seen.' },

  // ── Standard (§11) ------------------------------------------------------
  /* Final roster: the Servant Bell (28) in the Key Cabinet's place (36), so the
     Bell meets the one thing that can make you Seen. */
  { id: 'sp-5', region: 'secret-passages', tier: 'standard', name: 'Peephole Watcher + Servant Bell',
    members: [m('peephole-watcher'), m('servant-bell')],
    teaches: 'Three of the SAME Trick gets you Seen, and then the Bell rings for somebody to come and hit you harder.' },
  { id: 'sp-6', region: 'secret-passages', tier: 'standard', name: 'Vent Whisper + Floor Hatch',
    members: [m('vent-whisper'), m('floor-hatch')],
    teaches: 'One disappears while the other rearranges your deck.' },
  { id: 'sp-7', region: 'secret-passages', tier: 'standard', name: 'Key Snatcher + Peephole Watcher',
    members: [m('key-snatcher'), m('peephole-watcher')],
    teaches: 'Less Nerve makes varying your turn harder, and varying it is how you stay unseen.' },
  { id: 'sp-8', region: 'secret-passages', tier: 'standard', name: 'Crawlspace Hand',
    members: [m('crawlspace-hand')],
    teaches: 'It leaves the board entirely. The grate it went through does not.' },

  // ── Advanced (§12) ------------------------------------------------------
  { id: 'sp-9', region: 'secret-passages', tier: 'advanced', name: 'Crawlspace Hand + Peephole Watcher',
    members: [m('crawlspace-hand'), m('peephole-watcher')],
    teaches: 'Four Tricks weakens the ambush. Four of a kind gets you Seen.' },
  { id: 'sp-10', region: 'secret-passages', tier: 'advanced', name: 'Key Cabinet + Key Snatcher',
    members: [m('key-cabinet'), m('key-snatcher')],
    teaches: 'The Cabinet rewards reaching your third Trick. The Snatcher makes that harder.' },
  { id: 'sp-11', region: 'secret-passages', tier: 'advanced', name: 'Vent Whisper + Peephole Watcher',
    members: [m('vent-whisper'), m('peephole-watcher')],
    teaches: 'Being Seen makes the thing you cannot reach hit harder.' },
  { id: 'sp-12', region: 'secret-passages', tier: 'advanced',
    name: 'Floor Hatch + Key Snatcher + Key Cabinet',
    members: [m('floor-hatch'), m('key-snatcher'), m('key-cabinet')],
    teaches: 'Deck order, less Nerve, and a window that only opens on your third Trick.' },
  { id: 'sp-13', region: 'secret-passages', tier: 'advanced', name: 'Crawlspace Hand + Floor Hatch',
    members: [m('crawlspace-hand'), m('floor-hatch')],
    teaches: 'The Hatch can wreck the four-Trick turn you needed before the ambush lands.' },
  { id: 'sp-14', region: 'secret-passages', tier: 'advanced',
    name: 'Peephole Watcher + Key Snatcher + Crawlspace Hand',
    members: [m('peephole-watcher'), m('key-snatcher'), m('crawlspace-hand')],
    teaches: 'Stay unseen, get your Nerve back, blunt the ambush, and still kill three things.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§14-§16) ----------------------------------------------
  { id: 'sp-scare-wall', region: 'secret-passages', tier: 'elite', name: 'Wall Shade',
    members: [m('wall-shade')],
    teaches: 'You steer where it is vulnerable with your own Attack-to-Skill mix.' },
  { id: 'sp-scare-choir', region: 'secret-passages', tier: 'elite', name: 'Listening Tube',
    members: [m('listening-tube-threatening'), m('listening-tube-nervous'), m('listening-tube-hungry'), m('listening-tube-lost')],
    teaches: 'Four mouths, four ways to be exposed. Pick the one your deck already does.' },
  { id: 'sp-scare-door', region: 'secret-passages', tier: 'elite', name: "The Door That Wasn't There",
    members: [m('the-door')],
    teaches: 'It offers you a way out, and the offer is neither a trap nor a gift.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'sp-boss', region: 'secret-passages', tier: 'boss', name: 'The Man in the Walls',
    members: [m('man-in-the-walls')],
    teaches: 'You cannot stop the Ambush. You choose which one it is.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Bathhouse and Rain Wing - docs/design/regions/14-bathhouse.md §10-§13
//
// §10-§12's fourteen Scuffles. The four EARLY ones are solo on purpose: Wet,
// Weather-dependent states, Pressure and Weather-based vulnerability are four
// different answers to the same question, and meeting two at once teaches
// neither.
// ─────────────────────────────────────────────────────────────────────────────
const BH = [
  // ── Early (§10) ---------------------------------------------------------
  { id: 'bh-1', region: 'bathhouse', tier: 'early', name: 'Towel Caddy',
    members: [m('towel-caddy')],
    teaches: 'Wet is 2 more Guard for you and a defence for it. It is not a debuff.' },
  /* Final roster (2026-12-12): Wet Footsteps take the Drain Shade's solo slot,
     29 Courage for 29. The Shade is still met in STANDARD (bh-7), beside the
     Raincoat Ghost, before any ADVANCED formation. */
  { id: 'bh-2', region: 'bathhouse', tier: 'early', name: 'Wet Footsteps',
    members: [m('wet-footsteps')],
    teaches: 'Nothing to see, only wet prints coming closer. Wet is 2 more Guard for you too.' },
  { id: 'bh-3', region: 'bathhouse', tier: 'early', name: 'Steam Kettle',
    members: [m('steam-kettle')],
    teaches: 'Stored Pressure, and venting it changes the whole room to Steam.' },
  { id: 'bh-4', region: 'bathhouse', tier: 'early', name: 'Bathrobe Shade',
    members: [m('bathrobe-shade')],
    teaches: 'Steam hides it and Rain solidifies it. Changing the Weather is the attack.' },

  // ── Standard (§11) ------------------------------------------------------
  /* Final roster: Wet Footsteps (29) in the Drain Shade's place (29). */
  { id: 'bh-5', region: 'bathhouse', tier: 'standard', name: 'Towel Caddy + Wet Footsteps',
    members: [m('towel-caddy'), m('wet-footsteps')],
    teaches: 'Both of them soak you, and only one of them is built to use it.' },
  { id: 'bh-6', region: 'bathhouse', tier: 'standard', name: 'Steam Kettle + Bathrobe Shade',
    members: [m('steam-kettle'), m('bathrobe-shade')],
    teaches: 'The Whistle makes exactly the Weather the Shade wants.' },
  { id: 'bh-7', region: 'bathhouse', tier: 'standard', name: 'Raincoat Ghost + Drain Shade',
    members: [m('raincoat-ghost'), m('drain-shade')],
    teaches: 'The Ghost keeps the Shade dry while the rain grows it anyway.' },
  { id: 'bh-8', region: 'bathhouse', tier: 'standard', name: 'Water Bucket + Towel Caddy',
    members: [m('water-bucket'), m('towel-caddy')],
    teaches: 'The flood keeps everyone Wet, and one of them is built for that.' },

  // ── Advanced (§12) ------------------------------------------------------
  { id: 'bh-9', region: 'bathhouse', tier: 'advanced', name: 'Bathrobe Shade + Raincoat Ghost',
    members: [m('bathrobe-shade'), m('raincoat-ghost')],
    teaches: 'You want Rain to expose the Bathrobe. The Raincoat wants Rain too.' },
  { id: 'bh-10', region: 'bathhouse', tier: 'advanced', name: 'Steam Kettle + Water Bucket',
    members: [m('steam-kettle'), m('water-bucket')],
    teaches: 'Pressure pulls toward Steam while the Flood pushes toward Downpour.' },
  { id: 'bh-11', region: 'bathhouse', tier: 'advanced', name: 'Drain Shade + Bathrobe Shade',
    members: [m('drain-shade'), m('bathrobe-shade')],
    teaches: 'They want opposite Weather. Helping one is hurting the other.' },
  { id: 'bh-12', region: 'bathhouse', tier: 'advanced',
    name: 'Raincoat Ghost + Water Bucket + Towel Caddy',
    members: [m('raincoat-ghost'), m('water-bucket'), m('towel-caddy')],
    teaches: 'Rain builds them a defensive network. Make the coat drop first.' },
  { id: 'bh-13', region: 'bathhouse', tier: 'advanced',
    name: 'Steam Kettle + Bathrobe Shade + Raincoat Ghost',
    members: [m('steam-kettle'), m('bathrobe-shade'), m('raincoat-ghost')],
    teaches: 'Steam protects the Bathrobe while the Raincoat waits for the next Rain.' },
  { id: 'bh-14', region: 'bathhouse', tier: 'advanced',
    name: 'Water Bucket + Drain Shade + Steam Kettle',
    members: [m('water-bucket'), m('drain-shade'), m('steam-kettle')],
    teaches: 'Flood, Pressure, Size, Wet and two Weather transitions, all at once.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§14-§16) ----------------------------------------------
  { id: 'bh-scare-boiler', region: 'bathhouse', tier: 'elite', name: 'The Boiler Bellower',
    members: [m('boiler-bellower')],
    teaches: 'A gauge where the middle is safe and both ends are dangerous, oppositely.' },
  { id: 'bh-scare-mirror', region: 'bathhouse', tier: 'elite', name: 'Bath Mirror',
    members: [m('bath-mirror')],
    teaches: 'It copies whatever you did most. Steam decides whether you get to know.' },
  { id: 'bh-scare-storm', region: 'bathhouse', tier: 'elite', name: 'Steam Attendant',
    members: [m('steam-attendant')],
    teaches: 'The whole Weather cycle on a clock, and your fourth Trick can push or hold it.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'bh-boss', region: 'bathhouse', tier: 'boss', name: 'The Grand Bath',
    members: [m('grand-bath')],
    teaches: 'There is no correct Water Level, and a quiet turn is one it counts.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Kennels and Animal Ward - docs/design/regions/15-kennels.md §10-§13
//
// §10-§12's fourteen Scuffles, and §13's "a Ward Animal appears in
// approximately one third of normal Kennels Scuffles" is the ladder itself:
// five of the fourteen carry one, and the FIRST Walking Kennel encounter always
// does, because §10 says the first thing this region teaches is that the cage
// is the target and the animal is not.
// ─────────────────────────────────────────────────────────────────────────────
const KN = [
  // ── Early (§10) ---------------------------------------------------------
  { id: 'kn-1', region: 'kennels', tier: 'early', name: 'Walking Kennel',
    members: [m('walking-kennel'), m('ward-pup')],
    teaches: 'The cage is the enemy. The animal inside it is not, and cannot be hurt.' },
  { id: 'kn-2', region: 'kennels', tier: 'early', name: 'Exam Table',
    members: [m('exam-table')],
    teaches: 'A restraint on YOU: a price for your fourth Trick, not a ban on it.' },
  { id: 'kn-3', region: 'kennels', tier: 'early', name: 'Medicine Tray + Walking Kennel',
    members: [m('medicine-tray'), m('walking-kennel')],
    teaches: 'The Tray helps whoever needs it — sometimes the kennel, sometimes the animal.' },
  /* Final roster (2026-12-12): the Water Bowl Poltergeist takes the Leash
     Hand's solo slot, 33 Courage for 34. A Leash Hand alone had nobody to put a
     lead on; it is still met in STANDARD (kn-7) beside somebody it can tether. */
  { id: 'kn-4', region: 'kennels', tier: 'early', name: 'Water Bowl Poltergeist',
    members: [m('water-bowl-poltergeist')],
    teaches: 'Nothing to free and nothing to break. Read its next move and plan around it.' },

  // ── Standard (§11) ------------------------------------------------------
  { id: 'kn-5', region: 'kennels', tier: 'standard', name: 'Walking Kennel + Recovery Bed',
    members: [m('walking-kennel'), m('recovery-bed'), m('ward-cat')],
    teaches: 'The Bed protects the kennel and calms the animal at the same time.' },
  /* Final roster: the Water Bowl Poltergeist (33) in the Exam Table's place
     (31), 64 Courage to 66. The Exam Table is still met early (kn-2). */
  { id: 'kn-6', region: 'kennels', tier: 'standard', name: 'Water Bowl Poltergeist + Medicine Tray',
    members: [m('water-bowl-poltergeist'), m('medicine-tray')],
    teaches: 'The Tray keeps the Bowl topped up. Spill the Tray first, or outlast both.' },
  { id: 'kn-7', region: 'kennels', tier: 'standard', name: 'Leash Hand + Observation Lamp',
    members: [m('leash-hand'), m('ward-orderly')],
    teaches: 'One stops it dying and the other pulls it out of reach first.' },
  { id: 'kn-8', region: 'kennels', tier: 'standard', name: 'Walking Kennel + Observation Lamp',
    members: [m('walking-kennel'), m('ward-orderly'), m('ward-bird')],
    teaches: 'The Lamp calms the animal AND makes the containment harder to dismantle.' },

  // ── Advanced (§12) ------------------------------------------------------
  { id: 'kn-9', region: 'kennels', tier: 'advanced', name: 'Recovery Bed + Medicine Tray',
    members: [m('recovery-bed'), m('medicine-tray')],
    teaches: 'The two gentlest things in the house are a surprisingly hard wall.' },
  { id: 'kn-10', region: 'kennels', tier: 'advanced', name: 'Exam Table + Leash Hand',
    members: [m('exam-table'), m('leash-hand'), m('ward-pup')],
    teaches: 'Two restraints on one animal, and you can free it without killing either.' },
  { id: 'kn-11', region: 'kennels', tier: 'advanced', name: 'Observation Lamp + Recovery Bed',
    members: [m('ward-orderly'), m('recovery-bed')],
    teaches: 'One redirects the damage and the other refuses to let anything fall.' },
  { id: 'kn-12', region: 'kennels', tier: 'advanced',
    name: 'Walking Kennel + Exam Table + Medicine Tray',
    members: [m('walking-kennel'), m('exam-table'), m('medicine-tray'), m('ward-cat')],
    teaches: 'The Tray keeps calming the animal while everything else keeps it locked in.' },
  { id: 'kn-13', region: 'kennels', tier: 'advanced',
    name: 'Leash Hand + Observation Lamp + Recovery Bed',
    members: [m('leash-hand'), m('ward-orderly'), m('recovery-bed')],
    teaches: 'Three layers of protection and not one of them is aimed at you.' },
  { id: 'kn-14', region: 'kennels', tier: 'advanced',
    name: 'Walking Kennel + Exam Table + Observation Lamp',
    members: [m('walking-kennel'), m('exam-table'), m('ward-orderly'), m('ward-bird')],
    teaches: 'Nothing here is trying to hurt the animal. The system just keeps repairing itself.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§14-§16) ----------------------------------------------
  { id: 'kn-scare-collector', region: 'kennels', tier: 'elite', name: 'The Collar Collector',
    members: [m('collar-collector')],
    teaches: 'Every rule you take off it makes it hit harder. Some rules are worth keeping.' },
  { id: 'kn-scare-rolling', region: 'kennels', tier: 'elite', name: 'The Treatment Station',
    members: [m('treatment-station')],
    teaches: 'Freeing them and beating it are the same three latches.' },
  { id: 'kn-scare-perfect', region: 'kennels', tier: 'elite', name: 'The Kennelmaster',
    members: [m('kennelmaster'), m('ward-pup')],
    teaches: 'His defence is a score for how safe the ward is, and it goes up when you leave it alone.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'kn-boss', region: 'kennels', tier: 'boss', name: 'The Restraint Frame',
    members: [m('restraint-frame')],
    teaches: 'Nothing here will hurt them. It simply will not let them go.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Moon Courtyard and Pumpkin Grounds - docs/design/regions/16-pumpkin-grounds.md §9-§12
//
// §9-§11's fourteen Scuffles. The four EARLY ones are solo because each one
// introduces a different answer to the same question - when is the right moment
// to destroy this - and two of them at once teaches neither.
// ─────────────────────────────────────────────────────────────────────────────
const PK = [
  // ── Early (§9) ----------------------------------------------------------
  { id: 'pk-1', region: 'pumpkin-grounds', tier: 'early', name: 'Pumpkin Lantern',
    members: [m('pumpkin-lantern')],
    teaches: 'It ripens after every action. Ripe hits harder AND takes 20% more.' },
  { id: 'pk-2', region: 'pumpkin-grounds', tier: 'early', name: 'Moonflower Trellis',
    members: [m('moonflower-trellis')],
    teaches: 'A free kill now, or a stronger enemy and a Trick later.' },
  { id: 'pk-3', region: 'pumpkin-grounds', tier: 'early', name: 'Garden Gate',
    members: [m('garden-gate')],
    teaches: 'Let it harden, then spring the latch with one big turn.' },
  /* Final roster (2026-12-12): the Spectral Harvester takes the Hay Bale
     Poltergeist's solo slot, 35 Courage for 40. The Bale is still met in
     STANDARD (pk-8). */
  { id: 'pk-4', region: 'pumpkin-grounds', tier: 'early', name: 'Spectral Harvester',
    members: [m('spectral-harvester')],
    teaches: 'Nothing here ripens. Read the sickle, the basket and the reap, and plan around them.' },

  // ── Standard (§10) ------------------------------------------------------
  { id: 'pk-5', region: 'pumpkin-grounds', tier: 'standard', name: 'Pumpkin Lantern + Garden Gnome Statue',
    members: [m('pumpkin-lantern'), m('garden-gnome-statue')],
    teaches: 'The Gnome wants your first Harvest as much as you do.' },
  /* Final roster: the Spectral Harvester (35) in the Garden Gate's place (43),
     73 Courage to 65. The Gate is still met early (pk-3). */
  { id: 'pk-6', region: 'pumpkin-grounds', tier: 'standard', name: 'Moonflower Trellis + Spectral Harvester',
    members: [m('moonflower-trellis'), m('spectral-harvester')],
    teaches: 'One grows toward a bloom worth waiting for. The other just keeps reaping.' },
  { id: 'pk-7', region: 'pumpkin-grounds', tier: 'standard', name: 'Field Lantern + Pumpkin Lantern',
    members: [m('field-lantern'), m('pumpkin-lantern')],
    teaches: 'Two timing windows opening at different speeds.' },
  { id: 'pk-8', region: 'pumpkin-grounds', tier: 'standard', name: 'Hay Bale Poltergeist + Garden Gnome Statue',
    members: [m('hay-bale-poltergeist'), m('garden-gnome-statue')],
    teaches: 'You want the Bale finished for the Nerve. So does the Gnome.' },

  // ── Advanced (§11) ------------------------------------------------------
  { id: 'pk-9', region: 'pumpkin-grounds', tier: 'advanced', name: 'Garden Gate + Garden Gnome Statue',
    members: [m('garden-gate'), m('garden-gnome-statue')],
    teaches: 'The Gnome digs up the maturity you were saving up to spring.' },
  { id: 'pk-10', region: 'pumpkin-grounds', tier: 'advanced', name: 'Moonflower Trellis + Field Lantern',
    members: [m('moonflower-trellis'), m('field-lantern')],
    teaches: 'A card later, or a cheaper Attack now. You cannot have both.' },
  { id: 'pk-11', region: 'pumpkin-grounds', tier: 'advanced', name: 'Pumpkin Lantern + Hay Bale Poltergeist',
    members: [m('pumpkin-lantern'), m('hay-bale-poltergeist')],
    teaches: 'They peak several turns apart and you only get one big turn.' },
  { id: 'pk-12', region: 'pumpkin-grounds', tier: 'advanced',
    name: 'Garden Gnome Statue + Moonflower Trellis + Pumpkin Lantern',
    members: [m('garden-gnome-statue'), m('moonflower-trellis'), m('pumpkin-lantern')],
    teaches: 'Two Harvests coming ripe and one very busy gnome.' },
  { id: 'pk-13', region: 'pumpkin-grounds', tier: 'advanced', name: 'Garden Gate + Field Lantern',
    members: [m('garden-gate'), m('field-lantern')],
    teaches: 'Both of them pay you for waiting for a specific window.' },
  { id: 'pk-14', region: 'pumpkin-grounds', tier: 'advanced',
    name: 'Hay Bale Poltergeist + Field Lantern + Garden Gnome Statue',
    members: [m('hay-bale-poltergeist'), m('field-lantern'), m('garden-gnome-statue')],
    teaches: 'Maturation, Glow, Harvest timing, and whether delaying a kill is still worth it.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§13-§15) ----------------------------------------------
  { id: 'pk-scare-moon', region: 'pumpkin-grounds', tier: 'elite', name: 'The Moon Scarecrow',
    members: [m('moon-scarecrow')],
    teaches: 'You can push the moon. Pushing it brings the window AND the swing.' },
  { id: 'pk-scare-knight', region: 'pumpkin-grounds', tier: 'elite', name: 'The Great Pumpkin Cart',
    members: [m('great-pumpkin-cart')],
    teaches: 'Its layers are lines on one bar. Cross one with damage to spare.' },
  { id: 'pk-scare-root', region: 'pumpkin-grounds', tier: 'elite', name: 'The Rotting Gazebo',
    members: [m('rotting-gazebo')],
    teaches: 'Three crops, both of you farming them, and rotting helps neither much.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'pk-boss', region: 'pumpkin-grounds', tier: 'boss', name: 'The Harvest Effigy',
    members: [m('harvest-effigy')],
    teaches: 'It tells you which crop it wants. Take that one first.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Crypt and Ossuary - docs/design/regions/11-crypt.md §9-§12
//
// The ladder is what gets left behind. The Hand leaves one Remains and has no
// use for it; the Grave Cloth arrives later and turns the whole floor into a
// resource. §12 keeps them in that order because the second enemy is only
// frightening once the first has taught you what it is eating.
// ─────────────────────────────────────────────────────────────────────────────
const CR = [
  // ── Early (§9) ----------------------------------------------------------
  { id: 'cr-1', region: 'crypt', tier: 'early', name: 'Ossuary Hand',
    members: [m('ossuary-hand')],
    teaches: 'Remains. Killing it leaves something on the floor, and nothing wants it yet.' },
  { id: 'cr-2', region: 'crypt', tier: 'early', name: 'Crypt Candle Stand',
    members: [m('crypt-candle-stand')],
    teaches: 'Not everything down here leaves something behind. A plain flame on a fixed beat, and a clean floor.' },
  { id: 'cr-3', region: 'crypt', tier: 'early', name: 'Bone Chimes',
    members: [m('bone-chimes')],
    teaches: 'Kill it and it falls in a tangle. Break the Fallen Chimes and it stays down.' },
  { id: 'cr-4', region: 'crypt', tier: 'early', name: 'Floating Coffin',
    members: [m('floating-coffin')],
    teaches: 'It takes the first 10 damage aimed at somebody else, and it leaves two Remains.' },

  // ── Standard (§10) ------------------------------------------------------
  { id: 'cr-5', region: 'crypt', tier: 'standard', name: 'Ossuary Hand + Grave Cloth',
    members: [m('ossuary-hand'), m('grave-cloth')],
    teaches: 'Now you see what the bones on the floor were for.' },
  { id: 'cr-6', region: 'crypt', tier: 'standard', name: 'Crypt Candle Stand + Ossuary Hand',
    members: [m('crypt-candle-stand'), m('ossuary-hand')],
    teaches: 'One of them leaves bones on the floor and one does not. Watch which pile you are making.' },
  { id: 'cr-7', region: 'crypt', tier: 'standard', name: 'Funeral Urn + Memorial Bust',
    members: [m('funeral-urn'), m('memorial-bust')],
    teaches: 'Whatever falls first is what the Urn gets to keep.' },
  { id: 'cr-8', region: 'crypt', tier: 'standard', name: 'Bone Chimes + Ossuary Hand',
    members: [m('bone-chimes'), m('ossuary-hand')],
    teaches: 'Fallen Chimes and ordinary Remains at once, and only one of them matters.' },

  // ── Advanced (§11) ------------------------------------------------------
  { id: 'cr-9', region: 'crypt', tier: 'advanced', name: 'Floating Coffin + Grave Cloth',
    members: [m('floating-coffin'), m('grave-cloth')],
    teaches: 'The Coffin makes exactly the thing the Cloth wants, and makes two of them.' },
  { id: 'cr-10', region: 'crypt', tier: 'advanced', name: 'Bone Chimes + Grave Cloth',
    members: [m('bone-chimes'), m('grave-cloth')],
    teaches: 'Ignore the Fallen Chimes or the Remains and something you already killed comes back.' },
  { id: 'cr-11', region: 'crypt', tier: 'advanced', name: 'Funeral Urn + Floating Coffin',
    members: [m('funeral-urn'), m('floating-coffin')],
    teaches: 'Break the Coffin and the Urn gets the best defensive memory in the region.' },
  { id: 'cr-12', region: 'crypt', tier: 'advanced',
    name: 'Ossuary Hand + Floating Coffin + Grave Cloth',
    members: [m('ossuary-hand'), m('floating-coffin'), m('grave-cloth')],
    teaches: 'Killing the first two feeds the third almost everything it needs.' },
  { id: 'cr-13', region: 'crypt', tier: 'advanced', name: 'Bone Chimes + Funeral Urn',
    members: [m('bone-chimes'), m('funeral-urn')],
    teaches: 'Manage the rehanging while deciding whether to hand the Urn a heal.' },
  { id: 'cr-14', region: 'crypt', tier: 'advanced',
    name: 'Bone Chimes + Floating Coffin + Grave Cloth',
    members: [m('bone-chimes'), m('floating-coffin'), m('grave-cloth')],
    teaches: 'One redirects, one rebuilds, one turns everything you killed into more of it.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§13-§15) ----------------------------------------------
  { id: 'cr-scare-knight', region: 'crypt', tier: 'elite', name: 'The Funeral Organ',
    members: [m('funeral-organ'), m('funeral-organ-bellows'), m('funeral-organ-pipes'), m('funeral-organ-stops')],
    teaches: 'Three parts you can take off it — bellows, pipes and stops — and twice, it can refit one.' },
  { id: 'cr-scare-ossuary', region: 'crypt', tier: 'elite', name: 'The Memorial Arch',
    members: [m('memorial-arch')],
    teaches: 'Every Remains anybody makes feeds it, including the ones it makes itself.' },
  { id: 'cr-scare-coffins', region: 'crypt', tier: 'elite', name: 'Weeping Shade',
    members: [m('weeping-shade')],
    teaches: 'It takes your best Trick to grieve over and gives it back if you hit hard enough.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'cr-boss', region: 'crypt', tier: 'boss', name: 'Coffin Bearers',
    members: [m('coffin-bearers')],
    teaches: 'Breaking a Mourner does not lose it. It falls out of step where the Bearers can gather it back in.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Ballroom and Velvet Suites - docs/design/regions/10-ballroom.md §9-§12
//
// The ladder is one temptation at a time. The Invitation Card opens alone because
// an Invitation has to be understood before it can be weighed against anything
// else, and the Masquerade Mask never appears alone because it has nothing of
// its own to do.
// ─────────────────────────────────────────────────────────────────────────────
const BR = [
  // ── Early (§9) ----------------------------------------------------------
  { id: 'br-1', region: 'ballroom', tier: 'early', name: 'Waltzing Shoes',
    members: [m('waltzing-shoes')],
    teaches: 'Tempo. A little pressure every turn stops it snowballing.' },
  { id: 'br-2', region: 'ballroom', tier: 'early', name: 'Invitation Card',
    members: [m('invitation-card')],
    teaches: 'Invitations. The offer is a card in your hand and the whole cost is printed on it.' },
  { id: 'br-3', region: 'ballroom', tier: 'early', name: 'Candelabra',
    members: [m('candelabra')],
    teaches: 'A plain candelabra on a fixed beat, and no bargain. Learn the floor before anything offers you anything.' },
  { id: 'br-4', region: 'ballroom', tier: 'early', name: 'Top Hat Shade',
    members: [m('top-hat-shade')],
    teaches: 'You are not forbidden from hitting the protected one. You are choosing where it lands.' },

  // ── Standard (§10) ------------------------------------------------------
  { id: 'br-5', region: 'ballroom', tier: 'standard', name: 'Candelabra + Waltzing Shoes',
    members: [m('candelabra'), m('waltzing-shoes')],
    teaches: 'Keep a little pressure on the Shoes while the Candelabra flares and twirls on its plain beat.' },
  { id: 'br-6', region: 'ballroom', tier: 'standard', name: 'Masquerade Mask + Top Hat Shade',
    members: [m('masquerade-mask'), m('top-hat-shade')],
    teaches: 'The Shade gains Guard constantly, and the Mask copies half of all of it.' },
  { id: 'br-7', region: 'ballroom', tier: 'standard', name: 'White Glove Pair + Waltzing Shoes',
    members: [m('white-glove-pair'), m('waltzing-shoes')],
    teaches: 'Spend Courage for the burst that keeps the Shoes from running away.' },
  { id: 'br-8', region: 'ballroom', tier: 'standard', name: 'Musical Instruments + Invitation Card',
    members: [m('musical-instruments'), m('invitation-card')],
    teaches: 'One tempts you while the other quietly makes somebody else dangerous.' },

  // ── Advanced (§11) ------------------------------------------------------
  { id: 'br-9', region: 'ballroom', tier: 'advanced', name: 'Masquerade Mask + Invitation Card',
    members: [m('masquerade-mask'), m('invitation-card')],
    teaches: 'Every bargain you take feeds one of them and gives the other something to copy.' },
  { id: 'br-10', region: 'ballroom', tier: 'advanced', name: 'Top Hat Shade + White Glove Pair',
    members: [m('top-hat-shade'), m('white-glove-pair')],
    teaches: 'You buy burst with Courage and the Shade decides where half of it goes.' },
  { id: 'br-11', region: 'ballroom', tier: 'advanced', name: 'Musical Instruments + Waltzing Shoes',
    members: [m('musical-instruments'), m('waltzing-shoes')],
    teaches: 'The Instruments can Encore Shoes that are already at full Tempo.' },
  { id: 'br-12', region: 'ballroom', tier: 'advanced',
    name: 'Invitation Card + Masquerade Mask + Top Hat Shade',
    members: [m('invitation-card'), m('masquerade-mask'), m('top-hat-shade')],
    teaches: 'A layered support formation: one grows on your bargains, one copies, one protects.' },
  { id: 'br-13', region: 'ballroom', tier: 'advanced', name: 'White Glove Pair + Musical Instruments',
    members: [m('white-glove-pair'), m('musical-instruments')],
    teaches: 'Trade Courage for burst while the Instruments keep changing which enemy matters.' },
  { id: 'br-14', region: 'ballroom', tier: 'advanced',
    name: 'Waltzing Shoes + Invitation Card + Musical Instruments',
    members: [m('waltzing-shoes'), m('invitation-card'), m('musical-instruments')],
    teaches: 'One escalates when ignored, one makes attractive offers, one amplifies the future. '
      + 'How much danger will you take for value now?',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§13-§15) ----------------------------------------------
  { id: 'br-scare-masque', region: 'ballroom', tier: 'elite', name: 'The Grand Masque',
    members: [m('grand-masque')],
    teaches: 'Four faces, four different dangers, and Favor survives all of them.' },
  { id: 'br-scare-dance', region: 'ballroom', tier: 'elite', name: 'The Drapery Waltz',
    members: [m('drapery-waltz')],
    teaches: 'Two great curtains dancing as one, on a three-beat clock. Break the rhythm for a turn, or tear one curtain away for good.' },
  { id: 'br-scare-host', region: 'ballroom', tier: 'elite', name: 'The Ballroom Chandelier',
    members: [m('ballroom-chandelier')],
    teaches: 'Five candles, each brighter and each costing more. Taking two and stopping is a plan.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'br-boss', region: 'ballroom', tier: 'boss', name: 'The Ballroom Gramophone',
    members: [m('ballroom-gramophone')],
    teaches: 'You set your own Revelry curve — and 25 damage in a turn takes one back off it.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Lampworks - docs/design/regions/09-lampworks.md §9-§12
//
// The ladder is Charge first, then the things that protect or steal it. The
// Light Switch Shadow arrives after the Fuse Box on purpose: Blackout's whole
// meaning is "you cannot knock the Charge loose any more", which is nothing
// until the player has learned that they could.
// ─────────────────────────────────────────────────────────────────────────────
const LW = [
  // ── Early (§9) ----------------------------------------------------------
  { id: 'lw-1', region: 'lampworks', tier: 'early', name: 'Fuse Box',
    members: [m('fuse-box')],
    teaches: 'Charge. Build, build, release — and 12 damage in a turn knocks one loose.' },
  { id: 'lw-2', region: 'lampworks', tier: 'early', name: 'Blue Flame',
    members: [m('blue-flame')],
    teaches: 'An enemy that gets more dangerous AND more fragile as it burns down.' },
  { id: 'lw-3', region: 'lampworks', tier: 'early', name: 'Gaslight Ghost',
    members: [m('gaslight-ghost')],
    teaches: 'Lit and Dim. You can swing whenever you like; one window is simply better.' },
  { id: 'lw-4', region: 'lampworks', tier: 'early', name: 'Gas Valve',
    members: [m('gas-valve')],
    teaches: 'A plain valve on a fixed beat with no Charge. Learn the room before the lights start to matter.' },

  // ── Standard (§10) ------------------------------------------------------
  { id: 'lw-5', region: 'lampworks', tier: 'standard', name: 'Fuse Box + Lantern Bearer',
    members: [m('fuse-box'), m('lantern-bearer')],
    teaches: 'The Bearer takes the Fuse Box\'s Charge and turns a future threat into a present one.' },
  { id: 'lw-6', region: 'lampworks', tier: 'standard', name: 'Blue Flame + Gaslight Ghost',
    members: [m('blue-flame'), m('gaslight-ghost')],
    teaches: 'Two enemies whose good windows are at opposite ends of the fight.' },
  { id: 'lw-7', region: 'lampworks', tier: 'standard', name: 'Wall Sconce + Gas Valve',
    members: [m('wall-sconce'), m('gas-valve')],
    teaches: 'Keep the Sconce small while the Valve hisses on its plain beat beside it.' },
  { id: 'lw-8', region: 'lampworks', tier: 'standard', name: 'Fuse Box + Light Switch Shadow',
    members: [m('fuse-box'), m('light-switch-shadow')],
    teaches: 'While the lights are out, damage will not shake the Charge loose at all.' },

  // ── Advanced (§11) ------------------------------------------------------
  { id: 'lw-9', region: 'lampworks', tier: 'advanced', name: 'Gaslight Ghost + Light Switch Shadow',
    members: [m('gaslight-ghost'), m('light-switch-shadow')],
    teaches: 'Blackout forces the Ghost Dim again and again.' },
  { id: 'lw-10', region: 'lampworks', tier: 'advanced', name: 'Fuse Box + Wall Sconce',
    members: [m('fuse-box'), m('wall-sconce')],
    teaches: 'Two stored threats on different clocks. You cannot suppress both.' },
  { id: 'lw-11', region: 'lampworks', tier: 'advanced', name: 'Blue Flame + Lantern Bearer',
    members: [m('blue-flame'), m('lantern-bearer')],
    teaches: 'Immediate pressure against a Blue Flame you would rather let burn down to 1 Fuel.' },
  { id: 'lw-12', region: 'lampworks', tier: 'advanced',
    name: 'Fuse Box + Lantern Bearer + Light Switch Shadow',
    members: [m('fuse-box'), m('lantern-bearer'), m('light-switch-shadow')],
    teaches: 'The Fuse Box builds, the Shadow protects the build, and the Bearer may take it for itself.' },
  { id: 'lw-13', region: 'lampworks', tier: 'advanced', name: 'Gaslight Ghost + Wall Sconce',
    members: [m('gaslight-ghost'), m('wall-sconce')],
    teaches: 'Two very different timing windows in one fight.' },
  { id: 'lw-14', region: 'lampworks', tier: 'advanced',
    name: 'Fuse Box + Wall Sconce + Light Switch Shadow',
    members: [m('fuse-box'), m('wall-sconce'), m('light-switch-shadow')],
    teaches: 'Charge, Flames and Blackout at once. The hardest baseline formation.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§13-§15) ----------------------------------------------
  { id: 'lw-scare-chandelier', region: 'lampworks', tier: 'elite', name: 'The Glassworks Rack',
    members: [m('glassworks-rack')],
    teaches: 'Six lights, three states each, and an Overcharged one explodes if you leave it.' },
  { id: 'lw-scare-beast', region: 'lampworks', tier: 'elite', name: 'The Main Switchboard',
    members: [m('main-switchboard')],
    teaches: 'You want the room bright. You do not want it AS bright as it goes.' },
  { id: 'lw-scare-lantern', region: 'lampworks', tier: 'elite', name: 'The Gas Manifold',
    members: [m('gas-manifold')],
    teaches: 'Forty-eight damage, four turns away, and three different ways to answer it.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'lw-boss', region: 'lampworks', tier: 'boss', name: 'The Lamplighter',
    members: [m('the-lamplighter'), m('lamp'), m('lamp'), m('lamp'), m('lamp'), m('lamp')],
    teaches: 'Five Lamps you can break, and every Charge left hanging becomes its phase-two fuel.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Moonlit Attic and Observatory - docs/design/regions/08-attic-observatory.md
// §9-§12
//
// The region ladder is "one forecast, then two that overlap". The Astrolabe
// arrives last on purpose: it can only reschedule a forecast that already
// exists, so §12 keeps it out of the pools until the player has met one.
// ─────────────────────────────────────────────────────────────────────────────
const AO = [
  // ── Early (§9) ----------------------------------------------------------
  { id: 'ao-1', region: 'attic-observatory', tier: 'early', name: 'Attic Trunk',
    members: [m('attic-trunk')],
    teaches: 'An intent you change by swinging at it. Both futures stay on screen until you pick.' },
  { id: 'ao-2', region: 'attic-observatory', tier: 'early', name: 'Moonbeam Figure',
    members: [m('moonbeam-figure')],
    teaches: 'A visible cycle. The dangerous, fragile Full Moon is three turns out and you can count.' },
  { id: 'ao-3', region: 'attic-observatory', tier: 'early', name: 'Tripod Camera',
    members: [m('tripod-camera')],
    teaches: 'A plain camera on a fixed beat with no forecast. Learn the attic on a body that predicts nothing.' },
  { id: 'ao-4', region: 'attic-observatory', tier: 'early', name: 'Telescope Eye',
    members: [m('telescope-eye')],
    teaches: 'It watches one thing about your turn and tells you which. Change, or pay for it.' },

  // ── Standard (§10) ------------------------------------------------------
  { id: 'ao-5', region: 'attic-observatory', tier: 'standard', name: 'Attic Trunk + Spectral Assistant',
    members: [m('attic-trunk'), m('spectral-assistant')],
    teaches: 'The Assistant can bless Spill Out, which is a reason to force Slide Away.' },
  { id: 'ao-6', region: 'attic-observatory', tier: 'standard', name: 'Moonbeam Figure + Hanging Sheet',
    members: [m('moonbeam-figure'), m('hanging-sheet')],
    teaches: 'Plan around the Full Moon while the Tricks you were counting on get draped.' },
  { id: 'ao-7', region: 'attic-observatory', tier: 'standard', name: 'Telescope Eye + Attic Trunk',
    members: [m('telescope-eye'), m('attic-trunk')],
    teaches: 'One reads the whole turn. The other reacts to a single hit.' },
  { id: 'ao-8', region: 'attic-observatory', tier: 'standard', name: 'Moonbeam Figure + Tripod Camera',
    members: [m('moonbeam-figure'), m('tripod-camera')],
    teaches: 'Count to the Full Moon, three turns out, while the Camera keeps flashing on its plain beat.' },

  // ── Advanced (§11) ------------------------------------------------------
  { id: 'ao-9', region: 'attic-observatory', tier: 'advanced', name: 'Astrolabe + Moonbeam Figure',
    members: [m('astrolabe'), m('moonbeam-figure')],
    teaches: 'The Astrolabe can bring the Full Moon forward.' },
  { id: 'ao-10', region: 'attic-observatory', tier: 'advanced', name: 'Telescope Eye + Spectral Assistant',
    members: [m('telescope-eye'), m('spectral-assistant')],
    teaches: 'One predicts you. The other makes the prediction hurt more.' },
  { id: 'ao-11', region: 'attic-observatory', tier: 'advanced', name: 'Hanging Sheet + Astrolabe',
    members: [m('hanging-sheet'), m('astrolabe')],
    teaches: 'Future card friction and future enemy timing, overlapping.' },
  { id: 'ao-12', region: 'attic-observatory', tier: 'advanced',
    name: 'Attic Trunk + Astrolabe + Spectral Assistant',
    members: [m('attic-trunk'), m('astrolabe'), m('spectral-assistant')],
    teaches: 'Manipulate the Trunk while the Astrolabe moves the Assistant\'s blessing somewhere worse.' },
  { id: 'ao-13', region: 'attic-observatory', tier: 'advanced', name: 'Moonbeam Figure + Telescope Eye',
    members: [m('moonbeam-figure'), m('telescope-eye')],
    teaches: 'Two predictable systems at once, and they want opposite turns from you.' },
  { id: 'ao-14', region: 'attic-observatory', tier: 'advanced',
    name: 'Telescope Eye + Astrolabe + Moonbeam Figure',
    members: [m('telescope-eye'), m('astrolabe'), m('moonbeam-figure')],
    teaches: 'Your own behaviour, the lunar cycle, and the timing of both. The hardest baseline formation.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§13-§15) ----------------------------------------------
  { id: 'ao-scare-orrery', region: 'attic-observatory', tier: 'elite', name: 'The Great Orrery',
    members: [m('great-orrery')],
    teaches: 'Four positions, all visible. Twenty damage in one turn moves the heavens.' },
  { id: 'ao-scare-seer', region: 'attic-observatory', tier: 'elite', name: 'The Grand Music Box',
    members: [m('grand-music-box')],
    teaches: 'Three dances at once. Your first Attack, Skill or Power decides which comes true.' },
  { id: 'ao-scare-lens', region: 'attic-observatory', tier: 'elite', name: 'The Grand Mirror',
    members: [m('grand-mirror')],
    teaches: 'It magnifies whatever it points at, including itself. Your third Trick decides which.' },

  // ── Boss -----------------------------------------------------------------
  { id: 'ao-boss', region: 'attic-observatory', tier: 'boss', name: 'The Watcher in the Rafters',
    members: [m('the-watcher')],
    teaches: 'Its next three actions are on screen. Your 3rd and 5th Trick each let you reorder them.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Grand Study and Library — docs/design/regions/07-study-library.md §10-§16
//
// The through-line of the region's own progression: each Scuffle pairs enemies
// that read DIFFERENT slices of the same deck, so the player ends up managing
// several simultaneous interpretations of one turn. §12's Scuffle 14 is named
// in the chapter as "the hardest baseline Library formation" for exactly that
// reason — the next draw, the last Trick and the whole turn's composition, all
// being read at once.
// ─────────────────────────────────────────────────────────────────────────────
const SL = [
  // ── Early (§10) ───────────────────────────────────────────────────────────
  { id: 'sl-1', region: 'study-library', tier: 'early', name: 'Self-Reading Chair',
    members: [m('reading-chair')],
    teaches: 'Enemies can inspect your deck. It reads your next draw and answers it.' },
  { id: 'sl-2', region: 'study-library', tier: 'early', name: 'Library Clock',
    members: [m('library-clock')],
    teaches: 'A plain clock on a fixed beat that reads nothing. Learn the wing on a body that does not answer you.' },
  { id: 'sl-3', region: 'study-library', tier: 'early', name: 'Rolling Ladder',
    members: [m('rolling-ladder')],
    teaches: 'Alternate forms. Wait it out, or force it open with one big turn.' },
  { id: 'sl-4', region: 'study-library', tier: 'early', name: 'Whispering Books',
    members: [m('whispering-books')],
    teaches: 'Markup. One Trick, and a real choice about whether to spend it.' },

  // ── Standard (§11) ────────────────────────────────────────────────────────
  { id: 'sl-5', region: 'study-library', tier: 'standard', name: 'Self-Reading Chair + Whispering Books',
    members: [m('reading-chair'), m('whispering-books')],
    teaches: 'You know your next draw while deciding whether to spend the Trick in your hand.' },
  { id: 'sl-6', region: 'study-library', tier: 'standard', name: 'Rolling Ladder + Loose Pages',
    members: [m('rolling-ladder'), m('loose-pages')],
    teaches: 'Sequencing around Corrected Tricks while trying to hit a break-loose threshold.' },
  { id: 'sl-7', region: 'study-library', tier: 'standard', name: 'Ink Spill + Self-Reading Chair',
    members: [m('ink-spill'), m('reading-chair')],
    teaches: 'One reads the Trick you just played. The other reads the one you have not drawn.' },
  { id: 'sl-8', region: 'study-library', tier: 'standard', name: 'Library Clock + Whispering Books',
    members: [m('library-clock'), m('whispering-books')],
    teaches: 'The Clock keeps plain time while the Books pressure the Trick in your hand right now.' },

  // ── Advanced (§12) ────────────────────────────────────────────────────────
  { id: 'sl-9', region: 'study-library', tier: 'advanced', name: 'Globe',
    members: [m('globe')],
    teaches: 'Classification, alone, so you can learn it. It answers the shape of your whole turn.' },
  { id: 'sl-10', region: 'study-library', tier: 'advanced', name: 'Globe + Self-Reading Chair',
    members: [m('globe'), m('reading-chair')],
    teaches: 'One reads the composition of the turn, the other reads the next card of it.' },
  { id: 'sl-11', region: 'study-library', tier: 'advanced', name: 'Rolling Ladder + Ink Spill',
    members: [m('rolling-ladder'), m('ink-spill')],
    teaches: 'You want to end on a Skill for the Ink Spill and swing Attacks to knock the Ladder loose.' },
  { id: 'sl-12', region: 'study-library', tier: 'advanced',
    name: 'Whispering Books + Loose Pages + Rolling Ladder',
    members: [m('whispering-books'), m('loose-pages'), m('rolling-ladder')],
    teaches: 'Your hand is being edited while a burst threshold sits in front of you.' },
  { id: 'sl-13', region: 'study-library', tier: 'advanced', name: 'Globe + Loose Pages',
    members: [m('globe'), m('loose-pages')],
    teaches: 'Correction interferes with the classification you were trying to produce.' },
  { id: 'sl-14', region: 'study-library', tier: 'advanced',
    name: 'Globe + Ink Spill + Self-Reading Chair',
    members: [m('globe'), m('ink-spill'), m('reading-chair')],
    teaches: 'Three readings of one deck at once: the whole turn, the last Trick, the next draw.',
    advancedOnly: true, minScuffle: 2 },

  // ── Big Scares (§14-§16) ──────────────────────────────────────────────────
  { id: 'sl-scare-wyrm', region: 'study-library', tier: 'elite', name: 'Book Cart',
    members: [m('book-cart')],
    teaches: 'It eats your best Trick and gets better at whatever that Trick was. Burst damage buys it back.' },
  { id: 'sl-scare-index', region: 'study-library', tier: 'elite', name: 'The Living Index',
    members: [m('living-index')],
    teaches: 'Three counters you can see. You decide which one trips, and a long turn trips all three.' },
  { id: 'sl-scare-oracle', region: 'study-library', tier: 'elite', name: 'The Black Ink Manuscript',
    members: [m('black-ink-manuscript')],
    teaches: 'It echoes your most EXPENSIVE Trick. The cost of your finisher is now part of its cost.' },

  // ── Boss ──────────────────────────────────────────────────────────────────
  { id: 'sl-boss', region: 'study-library', tier: 'boss', name: "The Librarian's Desk",
    members: [m('librarians-desk')],
    teaches: 'The Catalogue is a resource. A Filed tab takes no more Entries — so overloading it on purpose is the point.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// The Heart of the House — docs/design/regions/17-heart.md §12-§15
//
// "There are no truly introductory Heart encounters. The player has reached the
// final region. The first encounters should still avoid overwhelming
// combinations." (§12.) So the early tier is not a tutorial: it is four
// formations that each ask ONE of the region's questions before they start
// asking two at once.
// ─────────────────────────────────────────────────────────────────────────────
const HEART = [
  // ── Early (§12) ───────────────────────────────────────────────────────────
  {
    id: 'ht-1', region: 'heart', tier: 'early', name: 'Forever Rocker + Possessed Portrait',
    members: [m('forever-rocker'), m('possessed-portrait')],
    teaches: 'The house itself is in the fight, and it is watching what you open with.',
  },
  {
    id: 'ht-2', region: 'heart', tier: 'early', name: 'Sanctuary Door + Homing Compass',
    members: [m('sanctuary-door'), m('homing-compass')],
    teaches: 'Protection that helps its target, and a Trick of yours held hostage behind it.',
  },
  {
    id: 'ht-3', region: 'heart', tier: 'early', name: 'Constant Embrace',
    members: [m('constant-embrace')],
    teaches: 'You may play as many Tricks as you like. The room responds.',
  },
  {
    id: 'ht-4', region: 'heart', tier: 'early', name: 'Welcoming Chair + Return Chute',
    members: [m('welcoming-chair'), m('return-chute')],
    teaches: 'Two enemies being genuinely helpful, and what that costs.',
  },

  // ── Standard (§13) ────────────────────────────────────────────────────────
  {
    /* Final roster (2026-12-12): one adaptive regular left the roster, and the
       Possessed Portrait (the nearest kit, also adaptive) takes each of its places. */
    id: 'ht-5', region: 'heart', tier: 'standard', name: 'Possessed Portrait',
    members: [m('possessed-portrait')],
    teaches: 'Its face answers what you did last turn. Alone, so you can watch it change.',
  },
  {
    id: 'ht-6', region: 'heart', tier: 'standard', name: 'Forever Rocker + Sanctuary Door',
    members: [m('forever-rocker'), m('sanctuary-door')],
    teaches: 'The Pulse amplifies whoever the Warden is keeping alive.',
  },
  {
    id: 'ht-7', region: 'heart', tier: 'standard', name: 'Homing Compass + Constant Embrace',
    members: [m('homing-compass'), m('constant-embrace')],
    teaches: 'Is playing the Named Trick worth another potentially noisy action?',
  },
  {
    id: 'ht-8', region: 'heart', tier: 'standard', name: 'Welcoming Chair + Possessed Portrait',
    members: [m('welcoming-chair'), m('possessed-portrait')],
    teaches: 'Extra draw and Nerve change what the Possessed Portrait sees you do first.',
  },
  {
    id: 'ht-9', region: 'heart', tier: 'standard', name: 'Return Chute + Possessed Portrait',
    members: [m('return-chute'), m('possessed-portrait')],
    teaches: 'One rearranges your deck while the other reads the turn that comes out of it.',
  },
  {
    id: 'ht-10', region: 'heart', tier: 'standard', name: 'Sanctuary Door + Welcoming Chair',
    members: [m('sanctuary-door'), m('welcoming-chair')],
    teaches: 'Tempting tempo in front of layered defence.',
  },

  // ── Advanced (§14) ────────────────────────────────────────────────────────
  {
    id: 'ht-11', region: 'heart', tier: 'advanced', name: 'Constant Embrace + Forever Rocker',
    members: [m('constant-embrace'), m('forever-rocker')],
    teaches: 'You want a long turn to kill the Pulse. The long turn is what feeds the Room.',
  },
  {
    id: 'ht-12', region: 'heart', tier: 'advanced', name: 'Homing Compass + Possessed Portrait',
    members: [m('homing-compass'), m('possessed-portrait')],
    teaches: 'One picks out the Trick you might play; the other answers the one you did.',
  },
  {
    id: 'ht-13', region: 'heart', tier: 'advanced',
    name: 'Return Chute + Homing Compass + Sanctuary Door',
    members: [m('return-chute'), m('homing-compass'), m('sanctuary-door')],
    teaches: 'A highly controlled formation. Everything you hold is being managed.',
  },
  {
    id: 'ht-14', region: 'heart', tier: 'advanced',
    name: 'Welcoming Chair + Constant Embrace + Forever Rocker',
    members: [m('welcoming-chair'), m('constant-embrace'), m('forever-rocker')],
    teaches: 'The Welcome hands you exactly the resources that make the Room angry.',
  },
  {
    id: 'ht-15', region: 'heart', tier: 'advanced',
    name: 'Possessed Portrait + Forever Rocker + Sanctuary Door',
    members: [m('possessed-portrait'), m('forever-rocker'), m('sanctuary-door')],
    teaches: 'A final region pressure formation.',
  },
  {
    id: 'ht-16', region: 'heart', tier: 'advanced',
    name: 'Return Chute + Possessed Portrait + Homing Compass + Constant Embrace',
    members: [m('return-chute'), m('possessed-portrait'), m('homing-compass'), m('constant-embrace')],
    teaches: 'It remembers what you did, names what you might do, moves your Tricks between zones, and hushes the turn that does all of it. One of the hardest ordinary Scuffles in the game.',
    advancedOnly: true, minScuffle: 1,
  },

  // ── Big Scares (§16-§29) ──────────────────────────────────────────────────
  {
    id: 'ht-scare-names', region: 'heart', tier: 'elite', name: 'The Memory Gallery',
    members: [m('memory-gallery')],
    teaches: 'One wall of portraits, acting one portrait a turn. Push it past a line and the portrait about to act fades for good, and the rest grow stronger: you choose the order by choosing when.',
  },
  {
    id: 'ht-scare-sanctuary', region: 'heart', tier: 'elite', name: 'The Hearth Guardian',
    members: [m('hearth-guardian')],
    teaches: 'Two of its three comforts are helping you. Which ones are hurting THIS deck?',
  },
  {
    id: 'ht-scare-door', region: 'heart', tier: 'elite', name: 'Welcome Plaque',
    members: [m('welcome-plaque')],
    teaches: 'Accept and get stronger. Refuse and it gets easier to open. Both paths work.',
  },

  // ── Boss ──────────────────────────────────────────────────────────────────
  {
    id: 'ht-boss', region: 'heart', tier: 'boss', name: 'The Heart',
    members: [m('the-heart')],
    teaches: 'Break the Locks when you want the aggression. Reject the Arguments with whatever your deck is actually good at.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Per-region generation rules (design doc §10 "Encounter selection rules")
// ─────────────────────────────────────────────────────────────────────────────
export const REGION_RULES = {
  /* docs/design/regions/16-pumpkin-grounds.md §12. "Pumpkin Lantern should
     appear before Garden Gnome Statue" and "Moonflower Trellis should first appear without
     Garden Gnome Statue" are the tier ladder: both are EARLY solo and every
     Gnome pairing is STANDARD or later. "Harvest rewards trigger only once
     per enemy", "an enemy cannot become Ripe and Overripe during the same
     resolution" and "Garden Gnome Statue cannot reduce a Tasty enemy below 1
     Courage" are all enforced in the defs, where the thing happens. */
  'pumpkin-grounds': {
    /** §12 outright: two Garden Gnome Statues or two Garden Gates at Haunt 0. */
    noDuplicates: ['garden-gnome-statue', 'garden-gate', 'field-lantern', 'hay-bale-poltergeist'],
    /** The Gnome needs somebody ripening to steal from. */
    neverAlone: ['garden-gnome-statue'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/15-kennels.md §13. "Ward Animals cannot be directly
     damaged" and "Fright 3 never kills or permanently harms an animal" are
     enforced in the defs, where the damage actually arrives — see the header
     of `enemies/kennels.js` for why one flag was not enough. "No ordinary
     Scuffle can contain more than one Ward Animal" is the formation list
     above, which never places two. */
  kennels: {
    /** §13 outright: two Observation Lamps at Haunt 0. The rest is the same
        argument — a second copy of any of these support enemies makes a
        board that defends itself faster than it can be taken apart. */
    noDuplicates: ['ward-orderly', 'recovery-bed', 'walking-kennel', 'medicine-tray'],
    /** The Leash Hand and the Recovery Bed both need somebody to hold onto. */
    neverAlone: ['recovery-bed'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/14-bathhouse.md §13. "Towel Caddy should appear
     before Water Bucket" and "Bathrobe Shade should appear alone before it appears
     beside Steam Kettle" are the tier ladder: both are EARLY solo and both
     pairings are STANDARD. §13's last clause — "if several effects change
     Weather during one enemy turn, the LATEST resolved effect becomes
     active" — is free here, because every change in this region is written
     to `field.pendingWeather` and the last writer wins by construction. */
  bathhouse: {
    /** §13 outright: two Water Buckets or two Steam Kettles at Haunt 0. */
    noDuplicates: ['water-bucket', 'steam-kettle', 'raincoat-ghost', 'bathrobe-shade'],
    /** §13: the Raincoat Ghost is support and has nobody to shelter on its own. */
    neverAlone: ['raincoat-ghost'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/13-secret-passages.md §13. "Vent Whisper should
     appear alone before appearing with Peephole Watcher" and "Peephole Watcher cannot appear
     alone after the introductory pool" are both the tier ladder: the Whisper
     is EARLY solo and the pair is ADVANCED, and Peephole Watcher is never alone in
     any formation in this region. "Key Snatcher cannot reduce a player's
     starting Nerve below 1" is enforced in the def, where the Key is taken. */
  'secret-passages': {
    /** §13: the Crawlspace Hand cannot be the first thing you meet here. */
    minScuffle: { 'crawlspace-hand': 2 },
    /** §13 outright: two Snatchers or two Crawlspace Hands at Haunt 0. */
    noDuplicates: ['key-snatcher', 'crawlspace-hand', 'key-cabinet', 'peephole-watcher'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/12-hedge-maze.md §12. The Topiary [Hedge Gate] gets a solo
     STANDARD Scuffle of its own (§10, Scuffle 8) before it appears with
     anything, because it is the one enemy that punishes the answer the
     first four teach, and it should get to make that point alone. */
  'hedge-maze': {
    /** Two of anything that retaliates is two bills for one swing. */
    noDuplicates: ['hedge-gate', 'dead-rose-trellis', 'leaf-swarm'],
    /** The Swarm needs somebody to eat. */
    neverAlone: ['leaf-swarm'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/11-crypt.md §12. "Loose Tibia [Ossuary Hand] should appear before
     Crypt Fetcher [Grave Cloth]" and "Bone Heap [Bone Chimes] should appear alone before appearing with
     Crypt Fetcher" are the tier ladder: both are EARLY solo, both Cloth
     pairings are STANDARD or ADVANCED. "Ribcage Guard [Floating Coffin] cannot Cage another
     Ribcage Guard" and "Crypt Fetcher cannot restore the same enemy twice"
     are enforced in the defs, where the target is actually chosen. */
  crypt: {
    /** The Grave Cloth wants a floor with something on it. */
    minScuffle: { 'grave-cloth': 2 },
    /** Two Cloths or two Chimes at Haunt 0 are §12 outright. */
    noDuplicates: ['grave-cloth', 'bone-chimes', 'floating-coffin'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/10-ballroom.md §12. "Party Phantom [Invitation Card] should appear
     alone before being paired with Waltzing Armor [Musical Instruments]" is the tier ladder: the
     Card alone is Scuffle 2 in EARLY, the pair is Scuffle 8 in STANDARD.
     "Two Velvet Curtains [Top Hat Shades] cannot protect each other" and "Waltzing Armor
     cannot Encore another Waltzing Armor" [Musical Instruments] are enforced in the defs, where
     the target is actually chosen. */
  ballroom: {
    /** "Masquerade Mask cannot appear alone in normal Scuffles." It has no
        fight of its own — everything it does is copied from somebody. */
    neverAlone: ['masquerade-mask'],
    /** Two Invitation Cards at Haunt 0 is two Invitations a turn, which is §12. */
    noDuplicates: ['invitation-card', 'top-hat-shade', 'musical-instruments'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/09-lampworks.md §12. "Spark Sprite [Fuse Box] should appear
     before Blackout Blob [Light Switch Shadow]" and "Gaslight Ghost should appear alone before
     appearing with Blackout Blob" are both handled by the tier ladder: the
     Fuse Box and the Ghost are EARLY, every Shadow pairing is STANDARD or
     ADVANCED. */
  lampworks: {
    /** "Lamp Moth [Lantern Bearer] should not appear alone in ordinary Scuffles." It has
        nothing to drink from and no fight of its own. */
    neverAlone: ['lantern-bearer'],
    /** The Shadow wants a build to protect, so it waits for one. */
    minScuffle: { 'light-switch-shadow': 2 },
    /** Two Shadows, and two Sconces at baseline, are §12 outright. */
    noDuplicates: ['light-switch-shadow', 'wall-sconce'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/08-attic-observatory.md SS12. Every clause below is
     one line of that section. "Moon Moth [Moonbeam Figure] should be encountered alone before
     appearing with Orrery Imp [Astrolabe]" has no field to hold it and needs none: the
     Moth alone is Scuffle 2 in the EARLY tier and the pair is Scuffle 9 in
     ADVANCED, so the tier ladder already orders them. */
  'attic-observatory': {
    /** "Orrery Imp [Astrolabe] cannot appear before the player has encountered at least
        one enemy with a forecast system." It has nothing to reschedule. */
    minScuffle: { 'astrolabe': 2 },
    /** "Star Chart [Spectral Assistant] cannot appear alone in ordinary Scuffles." It marks an ALLY. */
    neverAlone: ['spectral-assistant'],
    /** Two Astrolabes at Haunt 0, and two Eyes ever, are SS12 outright. */
    noDuplicates: ['astrolabe', 'telescope-eye'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/07-study-library.md §13. Every clause below is one line
     of that section.

     "Paper Knight [Rolling Ladder] should appear alone before appearing with Quill Clerk [Loose Pages]" is the
     one rule with no field to hold it: the generator has no notion of "this
     formation must have been seen first". It is satisfied by the POOLS instead
     — the Ladder alone is Scuffle 3 in the early tier and the Ladder with the
     Pages is Scuffle 6 in standard, so the tier ladder already orders them. */
  'study-library': {
    /** "Quill Clerk [Loose Pages] cannot appear in the first Scuffle." */
    bannedFirstScuffle: ['loose-pages'],
    /** "Index Beast [Globe] cannot appear before the player has completed at least two
        Library Scuffles." */
    minScuffle: { 'globe': 2 },
    /** Two Loose Pages at Haunt 0 is four Corrections; two Globes is §13 outright. */
    noDuplicates: ['loose-pages', 'globe'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/06-graveyard.md §12. */
  graveyard: {
    minScuffle: { gargoyle: 1 },
    /** "Mourning Candle should never appear alone in a normal Scuffle." */
    neverAlone: ['mourning-candle'],
    /** Two Walkers at Haunt 0 is two overlapping bills; two Gargoyles is §12's
        "cannot mark more than two Tricks simultaneously" by another route. */
    noDuplicates: ['headstone-walker', 'gargoyle', 'funeral-flowers'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/05-greenhouse.md §12. */
  greenhouse: {
    bannedFirstScuffle: ['topiary-hound'],
    minScuffle: { 'topiary-hound': 1 },
    /** "Creeping Ivy cannot appear alone." It has no fight without a host. */
    neverAlone: ['creeping-ivy'],
    /** Two Ivies compound; two Potlings are a Haunt-level thing (§12). */
    noDuplicates: ['creeping-ivy', 'potling'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/17-heart.md §15. The Heart's list is longer than any
     other region's because it is the only one that fields four-body
     formations, and because three separate enemies here modify what a Trick
     costs — §15's last clause is a cap on how many of those may meet. */
  heart: {
    /** Two Constant Embraces double every Noise. */
    noDuplicates: ['constant-embrace'],
    /** "Forever Rocker cannot appear alone" — it amplifies a formation it has not got. */
    neverAlone: ['forever-rocker'],
    maxConsecutiveLead: 2,
  },
  /* docs/design/regions/04-kitchens-cellars.md §11. Every clause below is one
     sentence from that section, and `noDuplicates` carries two of them because
     the design bans a second Clump and a second Batter for different reasons —
     the Clump because two absorbers compound, the Batter because two escalators
     make the fight a stopwatch. */
  'kitchens-cellars': {
    bannedFirstScuffle: ['pantry-mimic', 'candy-clump'],
    minScuffle: { 'candy-clump': 1, 'pantry-mimic': 1 },
    noDuplicates: ['candy-clump', 'rising-batter'],
    maxConsecutiveLead: 2,
  },
  'sleeping-quarters': {
    bannedFirstScuffle: ['bedsheet-apparition', 'alarm-clock'],
    minScuffle: { 'alarm-clock': 1, 'bedsheet-apparition': 1 },
    /** Two of these may never share a formation at baseline difficulty. */
    noDuplicates: ['alarm-clock', 'bedsheet-apparition'],
    /** The Sleepwalking Ghost thins out as the region's real threats come online. */
    fadesLate: ['sleepwalking-ghost'],
    maxConsecutiveLead: 2,
  },
  nursery: {
    bannedFirstScuffle: ['blanket-blob', 'building-block-message'],
    minScuffle: { 'building-block-message': 2, 'blanket-blob': 1 },
    /** Button Baby appears unescorted only in the earliest pool. */
    aloneOnlyEarly: ['button-baby'],
    /** No formation may field two of these. */
    noDuplicates: ['patchwork-soldier', 'blanket-blob'],
    maxConsecutiveLead: 2,
  },
  foyer: {
    /** Enemies banned from the player's very first Scuffle in the region. */
    bannedFirstScuffle: ['door-greeter', 'portrait-greeter', 'red-carpet-runner'],
    /** enemyId → earliest 0-based Scuffle index it may appear at. */
    minScuffle: { 'red-carpet-runner': 2 },
    /** These enemies may never be the only member of a formation. */
    neverAlone: ['portrait-greeter'],
    /** Discourage the same lead enemy appearing in three consecutive Scuffles. */
    maxConsecutiveLead: 2,
  },
};

const ALL_ENCOUNTERS = [...FOYER, ...NURSERY, ...SQ, ...KC, ...GH, ...GY, ...SL, ...AO, ...LW, ...BR, ...CR, ...HM, ...SP, ...BH, ...KN, ...PK, ...HEART];

/** id → EncounterDef */
export const ENCOUNTERS = Object.freeze(
  ALL_ENCOUNTERS.reduce((acc, e) => { acc[e.id] = e; return acc; }, Object.create(null)),
);

export const ENCOUNTER_LIST = Object.freeze(ALL_ENCOUNTERS.slice());

export function encounterById(id) {
  const e = ENCOUNTERS[id];
  if (!e) throw new Error(`[encounters] unknown encounter id: ${id}`);
  return e;
}

/** Regions with authored formations. */
export const IMPLEMENTED_REGIONS = Object.freeze([...new Set(ALL_ENCOUNTERS.map(e => e.region))]);

// ─────────────────────────────────────────────────────────────────────────────
// API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Every authored formation for a region and tier.
 * @param {string} region
 * @param {'early'|'standard'|'advanced'|'elite'|'boss'} tier
 * @returns {EncounterDef[]}
 */
export function encountersFor(region, tier) {
  return ENCOUNTER_LIST.filter(e => e.region === region && (!tier || e.tier === tier));
}

/** The lead (first-listed) enemy of a formation — used for the anti-monotony rule. */
function leadOf(enc) { return enc.members[0]?.enemyId; }

/**
 * Choose a formation, honouring the region's selection rules.
 *
 * Randomness is never used to decide *whether* a rule applies — only to pick among the
 * candidates that already satisfy every rule. That keeps pacing authored and the roll
 * reproducible from the run seed.
 *
 * @param {string} region
 * @param {'early'|'standard'|'advanced'|'elite'|'boss'} tier
 * @param {import('../core/rng.js').RNG} rng
 * @param {string[]} history  encounter ids already fought in this region, oldest first
 * @returns {EncounterDef}
 */
export function rollEncounter(region, tier, rng, history = []) {
  const hist = Array.isArray(history) ? history : (history?.ids || []);
  const index = hist.length;                       // this is the (index+1)-th Scuffle
  const rules = REGION_RULES[region] || {};
  const pool = encountersFor(region, tier);
  if (!pool.length) throw new Error(`[encounters] no formations for ${region}/${tier}`);

  const prevId = hist[hist.length - 1];
  const recentLeads = hist.slice(-(rules.maxConsecutiveLead || 2))
    .map(id => ENCOUNTERS[id] && leadOf(ENCOUNTERS[id]))
    .filter(Boolean);

  // Filters, hardest first. Each returns the surviving list, or the previous list if
  // applying it would leave nothing — a soft rule must never deadlock the generator.
  const soften = (list, next) => { const r = list.filter(next); return r.length ? r : list; };

  let cand = pool;

  // Hard rule: an enemy may not appear before its earliest allowed Scuffle.
  cand = soften(cand, (e) => {
    if (e.minScuffle != null && index < e.minScuffle) return false;
    for (const mem of e.members) {
      const min = rules.minScuffle?.[mem.enemyId];
      if (min != null && index < min) return false;
    }
    return true;
  });

  // Hard rule: the region's first Scuffle excludes its more demanding enemies.
  if (index === 0 && rules.bannedFirstScuffle?.length) {
    cand = soften(cand, (e) => !e.members.some(mem => rules.bannedFirstScuffle.includes(mem.enemyId)));
  }

  // Hard rule: support enemies never open the region unescorted.
  if (rules.neverAlone?.length) {
    cand = soften(cand, (e) => !(e.members.length === 1 && rules.neverAlone.includes(leadOf(e))));
  }

  // Hard rule: some enemies may appear alone only in the earliest pool.
  if (rules.aloneOnlyEarly?.length && tier !== 'early') {
    cand = soften(cand, (e) => !(e.members.length === 1 && rules.aloneOnlyEarly.includes(leadOf(e))));
  }

  // Hard rule: a formation may require that the player has already met certain enemies.
  cand = soften(cand, (e) => {
    if (!e.requiresSeen?.length) return true;
    const seen = new Set();
    for (const id of hist) for (const mm of (ENCOUNTERS[id]?.members || [])) seen.add(mm.enemyId);
    return e.requiresSeen.some(x => seen.has(x));
  });

  // No immediate repeats.
  cand = soften(cand, (e) => e.id !== prevId);

  // Soft rule: some enemies should thin out once the region's real threats are online.
  if (rules.fadesLate?.length && tier === 'advanced') {
    cand = soften(cand, (e) => !e.members.some(mm => rules.fadesLate.includes(mm.enemyId)));
  }

  // Strongly discourage a third consecutive Scuffle led by the same enemy.
  if (recentLeads.length >= (rules.maxConsecutiveLead || 2)
      && recentLeads.every(l => l === recentLeads[0])) {
    cand = soften(cand, (e) => leadOf(e) !== recentLeads[0]);
  }

  /* Soft rule: PREFER A FORMATION THAT INTRODUCES SOMEBODY.
   *
   * `docs/design/regions/01-foyer.md` §33 states the region's teaching as an
   * OUTCOME, not an intention — "by the time they defeat The Butler, the player
   * has been taught, primarily through combat rather than pop up tutorials" —
   * and then lists ten lessons, each carried by one of the wing's six ordinary
   * enemies. §10 says the procedural system "should not treat all formations
   * equally". Uniform sampling cannot deliver §33 and the gap was measured:
   * across forty expeditions a run met 3.2 of the six, no run met more than
   * five, and the Red Carpet Runner was never met ONCE. The arithmetic is why —
   * a run fights about 4.7 times in that wing, against six enemies spread over
   * fourteen formations, so covering them by chance is not available.
   *
   * So the roller covers rather than samples: among everything still legal,
   * prefer a formation carrying a body this run has not met IN THIS REGION.
   * It is a `soften`, so the moment there is nobody left to introduce it
   * vanishes and normal weighting resumes — which is most of a long region,
   * and all of a region the player has already toured. It cannot deadlock and
   * it cannot override a hard rule, because every hard rule ran above it.
   *
   * `history` is per-region (`state/run.js` keeps one list per wing), so
   * "unmet" means unmet HERE, which is what a region teaching its own roster
   * means. */
  {
    const met = new Set();
    for (const id of hist) for (const mm of (ENCOUNTERS[id]?.members || [])) met.add(mm.enemyId);
    cand = soften(cand, (e) => e.members.some(mm => !met.has(mm.enemyId)));
  }

  // Weighted, not uniform. A formation's `weight` is how often the region wants
  // to ask that particular question; two-body formations carry 2 because a lone
  // enemy is structurally unable to out-damage one turn of Guard, so a pool of
  // solos produces free fights however much Courage the solos have. See the
  // `defaultWeight` note.
  return rng.weighted(cand.map(e => ({ e, w: e.weight != null ? e.weight : defaultWeight(e) }))).e;
}

/**
 * BALANCE 2026-08-20 — why two-body formations weigh double.
 *
 * Measured over whole-region expeditions: 22-29% of the first three Scuffles of
 * a region cost the player **zero** Courage. Not because the early enemies are
 * weak — a Dust Bunny's Tumble projects up to 19 — but because one enemy's
 * whole turn fits inside one turn of Guard, so the player simply never pays.
 * A fight that costs nothing is not a fight, and it is the pacing, not the
 * damage numbers, that is wrong: raising a lone enemy's damage to beat a turn
 * of Guard would make it lethal the moment the player draws no Guard card.
 *
 * So the fix is composition. The Foyer's early pool is now three solos and
 * one pair, and the pair is picked three times as often; the solos remain
 * because each one is the first time the player meets that enemy and that
 * introduction is worth keeping.
 */
function defaultWeight(enc) {
  return (enc.members && enc.members.length > 1) ? 3 : 1;
}

/**
 * Instantiate a formation into concrete spawn orders.
 *
 * @param {string} id            encounter id
 * @param {import('../core/rng.js').RNG} rng
 * @param {number} hauntLevel
 * @returns {{enemyId:string, hp:number, maxHp:number, slot:number, counters:Object,
 *            flags:Object, tier:string}[]}
 */
export function buildEncounter(id, rng, hauntLevel = 0) {
  const enc = encounterById(id);
  const advanced = enc.tier === 'advanced';
  const out = [];

  enc.members.forEach((mem, slot) => {
    if (!hasEnemy(mem.enemyId)) throw new Error(`[encounters] ${id} references unknown enemy '${mem.enemyId}'`);
    const def = getEnemy(mem.enemyId);
    const haunt = def.hauntScaling ? def.hauntScaling(hauntLevel) : null;

    let hp = mem.hp != null ? mem.hp : rollHp(def, rng);
    if (mem.hp == null) {
      if (haunt?.hpMul) hp = Math.round(hp * haunt.hpMul);
      if (mem.hpMul) hp = Math.round(hp * mem.hpMul);
    }
    hp = Math.max(1, hp);

    const counters = Object.assign({}, def.counters, haunt?.counters,
      advanced ? haunt?.advanced?.counters : null);
    const flags = Object.assign({}, haunt?.flags,
      advanced ? haunt?.advanced?.flags : null);

    out.push({
      enemyId: def.id,
      name: def.name,
      tier: def.tier,
      hp,
      maxHp: hp,
      slot,
      counters,
      flags,
    });
  });

  return out;
}

/**
 * Convenience for the map generator: the full authored Scuffle pool for a region,
 * in the order the doc lists it (Scuffle 1 … Scuffle 14).
 */
export function scufflePool(region) {
  return ENCOUNTER_LIST.filter(e => e.region === region
    && (e.tier === 'early' || e.tier === 'standard' || e.tier === 'advanced'));
}

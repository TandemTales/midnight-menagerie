/**
 * The Heart of the House — the three Big Scares. OWNER: enemies.
 * Source of truth: docs/design/regions/17-heart.md §16–§29.
 *
 * Separate from `heart.js` only because the Heart is the largest roster in the
 * game and one file of twenty definitions is a file nobody reads to the end.
 * Both are registered through `enemies/index.js`.
 *
 * The three ask three versions of one question (the final roster, 2026-12-12,
 * dropped a fourth that cycled familiar mechanics):
 *
 *   Memory Gallery    which part of the house's story do you erase first,
 *                       knowing that erasing one strengthens the rest?
 *   Hearth Guardian   two of these three systems are HELPING you. Which ones
 *                       are actually hurting this deck?
 *   The Door That Says  you become stronger by accepting its hospitality, and
 *   Stay                it becomes easier to kill by being refused.
 *
 * None of them is a damage check, and none of them has a right answer that is
 * the same for two different decks. That is what a Heart Big Scare is for.
 */

import { Intent } from '../schema.js';
import {
  mem, cnt, setCnt, addCnt, allies, cyc, countMoves, played,
  hitPlayer, hauntBase, flag, isAlive, phaseAt,
} from './_lib.js';
import { costRule, expireCostRules, ordinal } from './heart.js';

const REGION = 'heart';

/* ══ Big Scare 1 — the Memory Gallery (§16–§21) ═══════════════════════════════
 *
 * ONE enemy since 2026-12-13 (Josh): the wall of frames is the whole painting,
 * so the four Stones that each wore a copy of it became one body. The question
 * the chapter asks survives -- "which part of the house's story do you erase
 * first, knowing that erasing one strengthens the rest?" -- as TIMING:
 *
 *   - The Gallery acts with one portrait a turn, in turn, and the intent says
 *     which (You Belong Here Too, Already Safe, Keep Them Here, Someone Else
 *     Stayed).
 *   - Its Courage has three lines, at 3/4, 1/2 and 1/4. Knock it past a line
 *     and the portrait it was ABOUT to act with fades, there and then: that
 *     turn's effect never happens and that portrait never acts again.
 *   - Every portrait that fades gives the rest Resonance (+1 damage, +2 Guard
 *     on what they do), as a destroyed Stone did (§21).
 *
 * So the player picks the order by choosing when to push past each line.
 * The lines are shares of its Courage (`phaseAt`), so a party of four, whose
 * Gallery has 5.7 times as much, meets them at the same points in the fight.
 * Courage is the four Stones' 4 x 42. There is no "Hold the Pose" Guard any
 * more -- three Stones standing still put up about 18 Guard a turn -- so the
 * one body is easier than the four were, which is the side to err on.
 */
const GALLERY_HP = 168;
/** Authored against GALLERY_HP; read them through `galleryLines`. */
const GALLERY_LINES = [126, 84, 42];
const galleryLines = (c) => GALLERY_LINES.map(v => phaseAt(c, v, GALLERY_HP));
const PORTRAITS = {
  'already-safe': {
    who: 'The Companion’s portrait', name: 'Already Safe', intent: Intent.DEFEND, block: 9,
    tell: 'The painted Companion steps in front of the rest of the frames.',
    run(c, res) { c.block(c.self, 9 + 2 * res); },
  },
  'you-belong-here-too': {
    who: 'The Kid’s portrait', name: 'You Belong Here Too', intent: Intent.ATTACK_DEFEND, damage: 10, block: 5,
    tell: 'The painted Kid stands a fraction more like you.',
    run(c, res) { hitPlayer(c, 10 + res); c.block(c.self, 5 + 2 * res); },
  },
  'keep-them-here': {
    who: 'The Missing Pet’s portrait', name: 'Keep Them Here', intent: Intent.DEBUFF,
    tell: 'It rearranges what you were going to do next.',
    run(c) {
      costRule(c, {
        id: 'keep-them-here', name: 'Keep Them Here',
        text: 'Your first Trick next turn costs 1 additional Nerve. Your second costs 1 less.',
        steps: [[1, 1], [2, -1]],
        once: true,
        stack: true,   // or it takes the rule naming the next line off the strip
      });
    },
  },
  'someone-else-stayed': {
    who: 'The blank portrait', name: 'Someone Else Stayed', intent: Intent.SUMMON,
    tell: 'Something that used to live in the empty frame steps out and starts its old circuit again.',
    run(c, res) {
      // "Maximum one Possessed Portrait summon at a time." (§20.)
      const existing = allies(c).some(a => isAlive(a) && a.defId === 'memory-echo');
      if (existing) { c.block(c.self, 8 + 2 * res); return; }
      c.summon('memory-echo', { hp: 20 });
      c.say('Someone else stayed.', 'warn');
    },
  },
};
const PORTRAIT_ORDER = Object.keys(PORTRAITS);

function hung(c) { return mem(c).hung || PORTRAIT_ORDER; }
function resonance(c) { return cnt(c, 'resonance'); }
/** Which portrait acts next: pure, from how many portrait turns history holds. */
function nextPortrait(c) {
  const h = hung(c);
  return h[countMoves(c, PORTRAIT_ORDER) % h.length];
}

function announceGallery(c) {
  const h = hung(c);
  const line = galleryLines(c).find(v => c.self.hp > v);
  c.announceRule({
    id: `gallery:${c.self.id}`,
    stack: true,
    name: `${h.length} portrait${h.length === 1 ? '' : 's'}`,
    text: line == null
      ? `${PORTRAITS[h[0]].who} is the last one left.`
      : `Knock it below ${line} Courage and the portrait it is about to act with fades for good. The others gain Resonance.`,
  });
}

/** Past a line: the portrait in the intent fades before it can act. */
function settleLines(c) {
  const m = mem(c);
  const crossed = galleryLines(c).filter(v => c.self.hp <= v).length;
  let changed = false;
  while ((m.faded || 0) < crossed && hung(c).length > 1) {
    const gone = nextPortrait(c);
    m.hung = hung(c).filter(k => k !== gone);
    m.faded = (m.faded || 0) + 1;
    addCnt(c, 'resonance', 1, 3);
    c.applyStatus(c.self, 'resonance', 1);
    c.say(`${PORTRAITS[gone].who} fades out of its frame. The others hold on harder.`, 'good');
    changed = true;
  }
  if (changed) announceGallery(c);
}

export const memoryGallery = {
  id: 'memory-gallery',
  name: 'The Memory Gallery',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [GALLERY_HP, GALLERY_HP],
  silhouette: 'name-stone',
  palette: ['#d8c9a8', '#9c8760', '#4b3f2c'],
  shape: { body: 'tall-thin', limbs: 0, eyes: 0 },
  scale: 1.5,
  lore: 'A wall of gilded frames: the Kid, the Companion, the pet you have been calling for, and one that is empty. All of them were painted by somebody who has never met you.',

  onSpawn(c) { mem(c).hung = [...PORTRAIT_ORDER]; mem(c).faded = 0; announceGallery(c); },
  onPlayerCard(c) { settleLines(c); },
  onPlayerTurnStart(c) { settleLines(c); },
  onPlayerTurnEnd(c) { expireCostRules(c); },
  onTurnStart(c) { settleLines(c); },

  moves: Object.fromEntries(PORTRAIT_ORDER.map((id) => {
    const p = PORTRAITS[id];
    return [id, {
      id, name: p.name, intent: p.intent,
      ...(p.damage != null ? { damage: p.damage, hits: 1, damageFn: (c) => p.damage + resonance(c) } : {}),
      ...(p.block != null ? { block: p.block, blockFn: (c) => p.block + 2 * resonance(c) } : {}),
      tell: p.tell,
      effect(c) { p.run(c, resonance(c)); },
    }];
  })),

  /** PURE: the hung list changes only in settleLines, never here. */
  nextMove: (c) => nextPortrait(c),

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    return h;
  },
};

/* ══ Big Scare 3 — Hearth Guardian (§25–§26) ═══════════════════════════════
 *
 * "Two of these systems provide actual benefits to the player. Destroying them
 * is not automatically correct." (§25.)
 *
 * The three Systems are separate targetable bodies with their own Integrity,
 * because the whole encounter is the player choosing which of them to take
 * apart — and that choice does not exist if they are counters on one enemy.
 * They deal no damage and never act aggressively; each is a rule with Courage.
 */
function system({ id, name, hp, palette, lore, rule, onSpawn, onPlayerTurnStart }) {
  return {
    id, name, region: REGION, tier: 'elite', role: 'system',
    hp: [hp, hp],
    silhouette: 'system',
    palette,
    shape: { body: 'squat', limbs: 0, eyes: 0 },
    scale: 0.8,
    summonOnly: true,
    lore,
    onSpawn(c) {
      c.announceRule({ id: `system:${c.self.id}`, name, text: rule });
      if (onSpawn) onSpawn(c);
    },
    onDeath(c) { c.clearRules(`system:${c.self.id}`); c.say(`${name} goes quiet.`, 'good'); },
    ...(onPlayerTurnStart ? { onPlayerTurnStart } : {}),
    moves: {
      hum: {
        id: 'hum', name: 'Hum', intent: Intent.DEFEND, block: 3,
        tell: 'It carries on doing its job.',
        effect(c) { c.block(c.self, 3); },
      },
    },
    nextMove: () => 'hum',
    hauntScaling(level) {
      const h = hauntBase(level, 'elite');
      if (level >= 9) {
        h.counters.reinforced = 1;
        h.notes.push('Haunt 9: one System begins the fight already carrying Guard.');
      }
      return h;
    },
  };
}

export const fireGuard = system({
  id: 'safety-system', name: 'Fire Guard', hp: 22,
  palette: ['#cfd8e0', '#8a99a8', '#3c4650'],
  lore: 'A brass fire guard, very polished. It is checking that nothing gets past it.',
  rule: 'While it runs, the Hearth Guardian gains 7 Guard at the start of its turn.',
});

export const warmGlow = system({
  id: 'comfort-system', name: 'Warm Glow', hp: 20,
  palette: ['#e8d6c0', '#bd9f80', '#5b4536'],
  lore: 'Warm blue light from the hearth and a smell of clean bedding. It is genuinely nice, which is the problem.',
  rule: 'While it runs, you recover 2 Courage at the start of your turn, and your first Attack deals 3 less damage.',
  onPlayerTurnStart(c) {
    c.heal(c.player, 2);
    c.applyStatus(c.player, 'softened', 1);
  },
});

export const mantelClock = system({
  id: 'routine-system', name: 'Mantel Clock', hp: 20,
  palette: ['#d6d0e0', '#9990ab', '#453e55'],
  lore: 'A mantel clock with no numbers on it, ticking through a list of things that happen in an order.',
  rule: 'While it runs, your first Trick each turn costs 1 less Nerve and your fourth costs 1 more.',
  onSpawn(c) {
    costRule(c, {
      id: 'routine', name: 'Mantel Clock',
      text: 'Your first Trick each turn costs 1 less Nerve. Your fourth costs 1 more.',
      steps: [[1, -1], [4, 1]],
    });
  },
});

export const hearthGuardian = {
  id: 'hearth-guardian',
  name: 'The Hearth Guardian',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [195, 195],
  silhouette: 'sanctuary-room',
  palette: ['#f2ede4', '#c2b8a6', '#4d4740'],
  shape: { body: 'squat', limbs: 0, eyes: 1 },
  scale: 1.6,
  lore: 'A large ornate fireplace burning blue. Inside the flames is a translucent old caretaker, tending three comforts at once. Two of them are for you.',

  onCombatStart(c) {
    for (const id of ['safety-system', 'comfort-system', 'routine-system']) c.summon(id, {});
    c.announceRule({
      id: `sanctuary-room:${c.self.id}`,
      name: 'Everything You Need',
      text: 'Three comforts keep this hearth. Two of them are helping you. Breaking one is not automatically correct.',
    });
  },

  onTurnStart(c) {
    if (systems(c).some(s => s.defId === 'safety-system')) c.block(c.self, 7);
  },

  /**
   * THE ROOM ENDS WITH THE ROOM.
   *
   * Without this the fight could not end at all: the Systems deal no damage
   * and gain Guard every turn, so a board holding two of them after Perfect
   * Sanctuary is dead is a stalemate nobody can win or lose. Measured at 81
   * turns with the room defeated and a Warm Glow on 9 Courage, which is
   * how the run harness found it — "combat did not resolve in 80 turns" is a
   * failure this suite reports rather than a timeout it hides.
   *
   * The Wardrobe carries the same line for the same reason ("Summoned enemies
   * disappear when The Wardrobe is defeated"). Breaking a System is still a
   * real choice while the room is standing, which is the whole encounter.
   */
  onDeath(c) {
    for (const s of systems(c)) c.despawn(s);
    c.clearRules(`sanctuary-room:${c.self.id}`);
  },

  moves: {
    'lock-the-door': {
      id: 'lock-the-door', name: 'Bank the Fire', intent: Intent.DEFEND, block: 13,
      tell: 'The caretaker banks the fire, unhurried.',
      effect(c) { c.block(c.self, 13); },
    },
    'gentle-reminder': {
      id: 'gentle-reminder', name: 'Gentle Reminder', intent: Intent.ATTACK, damage: 9, hits: 1,
      damageFn: (c) => 9 + (systems(c).length >= 3 ? 4 : 0),
      tell: 'It points out, kindly, that you have everything you need.',
      effect(c) { hitPlayer(c, 9 + (systems(c).length >= 3 ? 4 : 0)); },
    },
    'everything-you-need': {
      id: 'everything-you-need', name: 'Everything You Need', intent: Intent.BUFF,
      tell: 'It tops everything up, including itself.',
      effect(c) {
        for (const s of systems(c)) c.heal(s, 6);
        c.heal(c.self, 4);
      },
    },
    'please-stop-struggling': {
      id: 'please-stop-struggling', name: 'Come Sit by the Fire',
      intent: Intent.ATTACK, damage: 5, hits: 3,
      hitsFn: (c) => (systems(c).length <= 1 ? 2 : 3),
      tell: 'Three soft, insistent pushes back towards the fire.',
      effect(c) { hitPlayer(c, 5, systems(c).length <= 1 ? 2 : 3); },
    },
  },

  nextMove: (c) => cyc(['lock-the-door', 'gentle-reminder', 'everything-you-need', 'please-stop-struggling'],
    (c.history || []).length),

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) h.notes.push('Haunt 9: one System begins the fight already carrying Guard.');
    return h;
  },
};
function systems(c) { return allies(c).filter(a => isAlive(a) && a.def?.role === 'system'); }

/* ══ Big Scare 4 — Welcome Plaque (§27–§29) ═════════════════════════
 *
 * "The player literally becomes stronger by accepting the Door's hospitality.
 * The Door becomes easier to defeat by repeatedly refusing it. Both paths are
 * viable." (§29.)
 *
 * The offer is taken the same way Welcoming Chair's chair is — by ending the turn
 * with Nerve unspent — and refused by spending everything. That is the one
 * reading of Accept/Decline that does not require stopping the fight for a
 * modal, and it makes refusing cost exactly what refusing should cost: you have
 * to actually use your turn.
 */
export const welcomePlaque = {
  id: 'welcome-plaque',
  name: 'Welcome Plaque',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [182, 182],
  silhouette: 'door',
  palette: ['#8a6236', '#d8ba7a', '#3a2a19'],
  shape: { body: 'tall-thin', limbs: 0, eyes: 0 },
  scale: 1.45,
  lore: 'A decorative house plaque floating upright. Its message keeps changing: WELCOME, STAY, SAFE, HOME.',

  onSpawn(c) {
    setCnt(c, 'stayed', flag(c, 'startStayed', 0));
    setCnt(c, 'refusal', flag(c, 'startRefusal', 0));
    announceDoor(c);
  },

  onPlayerTurnEnd(c) {
    if (!mem(c).offering) return;
    mem(c).offering = false;
    const spare = (c.player && c.player.energy) || 0;
    if (spare > 0) {
      // Accepted. Three real benefits, and the fight gets longer.
      c.heal(c.player, 6);
      c.playerDraw(3);
      addCnt(c, 'stayed', 1, 3);
      c.say('You stay a little longer.', 'warn');
    } else {
      addCnt(c, 'refusal', 1, 3);
      c.say('You do not stay.', 'good');
      if (cnt(c, 'refusal') >= 3) c.say('The Plaque reads OPEN.', 'good');
    }
    announceDoor(c);
  },

  onTurnStart(c) {
    const stayed = cnt(c, 'stayed');
    if (stayed > 0) c.block(c.self, 5 * stayed);
  },

  /**
   * Refusal is a multiplier on the enemy rather than a status, because it is
   * not a debuff anybody applied — it is the Door being less sure of itself.
   * 10 / 20 / 30 percent, and Open at 3 (§29).
   *
   * `damageTakenMul` was DEAD when this was written: the Sugar Golem's crystal
   * layer and the Wardrobe's exposed body both declared one, the Kitchens even
   * carries a comment asserting "the engine reads a MULTIPLIER here", and
   * nothing in `game/` or `tests/` read the name. It is wired in
   * `combat/damage.js` now and gated by `tests/heart/check.py`.
   */
  damageTakenMul(c) { return 1 + 0.1 * cnt(c, 'refusal'); },

  moves: {
    'stay-a-little-longer': {
      id: 'stay-a-little-longer', name: 'Stay a Little Longer?', intent: Intent.BUFF,
      tell: 'It reads WELCOME, and somewhere warm opens a crack.',
      effect(c) {
        mem(c).offering = true;
        c.announceRule({
          id: `offer:${c.self.id}`,
          name: 'Stay a Little Longer?',
          text: 'End your turn with Nerve to spare and you accept: recover 6 Courage, draw 3 Tricks, and the Plaque gains 1 Stayed. Spend everything and you refuse: the Plaque gains 1 Refusal and takes more damage.',
        });
      },
    },
    'close-hard': {
      id: 'close-hard', name: 'It Reads STAY', intent: Intent.ATTACK, damage: 12, hits: 1,
      tell: 'It reads STAY, and the whole hallway feels it.',
      effect(c) { hitPlayer(c, 12); },
    },
    bolt: {
      id: 'bolt', name: 'It Reads SAFE', intent: Intent.DEFEND, block: 14,
      tell: 'It reads SAFE, and something heavy slides across behind it.',
      effect(c) { c.block(c.self, 14); },
    },
    'hallway-lengthens': {
      id: 'hallway-lengthens', name: 'It Reads HOME', intent: Intent.ATTACK, damage: 7, hits: 1,
      tell: 'It reads HOME, and the way out gets further away.',
      effect(c) {
        hitPlayer(c, 7);
        const draw = c.cardsIn ? c.cardsIn('draw') : [];
        if (draw.length) c.moveCardTo(draw[0].uid, 'draw', { bottom: true });
      },
    },
    'you-would-be-safer-here': {
      id: 'you-would-be-safer-here', name: 'You Would Be Safer Here',
      intent: Intent.ATTACK_DEFEND, damage: 18, hits: 1, block: 10,
      tell: 'It stops being polite about it.',
      effect(c) { hitPlayer(c, 18); c.block(c.self, 10); },
    },
  },

  /**
   * "Offer. Close Hard. Bolt. Offer. Hallway Lengthens. Repeat." — with the
   * heavy swing substituted in when Stayed has earned it, and disabled entirely
   * once the Door is Open (§29: "Its strongest attack is disabled").
   */
  nextMove: (c) => {
    const seq = ['stay-a-little-longer', 'close-hard', 'bolt', 'stay-a-little-longer', 'hallway-lengthens'];
    const pick = cyc(seq, (c.history || []).length);
    const open = cnt(c, 'refusal') >= 3;
    if (!open && cnt(c, 'stayed') >= 2 && (pick === 'close-hard' || pick === 'hallway-lengthens')) {
      return 'you-would-be-safer-here';
    }
    return pick;
  },

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) {
      h.counters.stayed = 1;
      h.counters.refusal = 1;
      h.flags.startStayed = 1;
      h.flags.startRefusal = 1;
      h.notes.push('Haunt 9: the Plaque begins with 1 Stayed and 1 Refusal.');
    }
    return h;
  },
};
function announceDoor(c) {
  const r = cnt(c, 'refusal');
  const s = cnt(c, 'stayed');
  c.announceRule({
    id: `door:${c.self.id}`,
    name: r >= 3 ? 'Open' : `Stayed ${s} · Refusal ${r}`,
    text: r >= 3
      ? 'The Plaque takes 30% more damage and cannot use You Would Be Safer Here.'
      : `Each Stayed gives the Plaque 5 Guard at the start of its turn. Each Refusal makes it take 10% more damage; at 3 it reads OPEN.`,
  });
}

export const HEART_SCARES = [
  memoryGallery,
  hearthGuardian, fireGuard, warmGlow, mantelClock,
  welcomePlaque,
];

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
 *   Memory Gallery       which part of the house's story do you erase first,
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
  hitPlayer, hauntBase, flag, isAlive,
} from './_lib.js';
import { costRule, ordinal } from './heart.js';

const REGION = 'heart';

/* ══ Big Scare 1 — the Memory Gallery (§16–§21) ═══════════════════════════════
 *
 * The Hall itself is the encounter: four Stones, 42 Courage each, each running
 * a schedule on its own clock. There is no fifth body — destroying a Stone
 * removes its schedule permanently and hands RESONANCE to the survivors, so
 * dismantling the Hall simplifies the timeline and strengthens what is left.
 *
 * `stone()` builds all four because they differ only in period, effect and
 * flavour. Writing them out four times would be four places to fix a schedule
 * bug, and the schedule is the entire encounter.
 */
function resonance(c) {
  // One per Stone already destroyed, banked on the survivor by `onAllyDeath`.
  return cnt(c, 'resonance');
}

function stone({ id, name, period, palette, lore, moveId, moveName, tell, intent, damage, block, run }) {
  return {
    id,
    name,
    region: REGION,
    tier: 'elite',
    role: 'stone',
    hp: [42, 42],
    silhouette: 'name-stone',
    palette,
    shape: { body: 'tall-thin', limbs: 0, eyes: 0 },
    scale: 1.15,
    lore,

    onSpawn(c) { announceSchedule(c, name, period, moveName); },

    /**
     * "Each destroyed Stone gives surviving Stones: 1 additional damage to
     * damaging scheduled effects, 2 additional Guard to defensive scheduled
     * effects." (§21.) Banked as a counter so it is visible under the Courage
     * bar and readable by `damageFn`, which is what keeps the intent honest.
     */
    onAllyDeath(c) {
      if (!c.dead || c.dead.def?.role !== 'stone') return;
      addCnt(c, 'resonance', 1, 3);
      c.applyStatus(c.self, 'resonance', 1);
      c.say(`${c.self.name} resonates.`, 'warn');
    },

    moves: {
      [moveId]: {
        id: moveId, name: moveName, intent,
        ...(damage != null ? { damage, hits: 1, damageFn: (c) => damage + resonance(c) } : {}),
        ...(block != null ? { block, blockFn: (c) => block + 2 * resonance(c) } : {}),
        tell,
        effect(c) { run(c, resonance(c)); },
      },
      /** The turns between scheduled effects. A Stone is mostly a wall. */
      'stand-still': {
        id: 'stand-still', name: 'Hold the Pose', intent: Intent.DEFEND, block: 6,
        blockFn: (c) => 6 + 2 * resonance(c),
        tell: 'The figure in the frame holds very still. It is not that kind of enemy.',
        effect(c) { c.block(c.self, 6 + 2 * resonance(c)); },
      },
    },

    /**
     * PURE, and the schedule is derived from history rather than a tick
     * counter: `nextMove` may be called repeatedly to re-render an intent, so
     * anything that counted its own calls would drift every time the player
     * hovered a card.
     */
    nextMove: (c) => (((c.history || []).length + 1) % period === 0 ? moveId : 'stand-still'),

    hauntScaling(level) {
      const h = hauntBase(level, 'elite');
      if (level >= 1) h.notes.push('Courage +6%.');
      if (level >= 9) {
        h.flags.headStart = 1;
        h.notes.push('Haunt 9: the Gallery begins with one countdown already one turn shorter.');
      }
      return h;
    },
  };
}

function announceSchedule(c, name, period, moveName) {
  c.announceRule({
    id: `stone:${c.self.id}`,
    name,
    text: `Every ${period === 2 ? 'second' : period === 3 ? 'third' : `${period}th`} enemy turn: ${moveName}.`,
  });
}

export const kidPortrait = stone({
  id: 'memory-gallery-kid', name: 'Kid’s Portrait', period: 3,
  palette: ['#d8c9a8', '#9c8760', '#4b3f2c'],
  lore: 'A portrait of the Kid, painted by somebody who has never met them. The figure in it walks between the frames.',
  moveId: 'you-belong-here-too', moveName: 'You Belong Here Too',
  tell: 'The painted Kid stands a fraction more like you.',
  intent: Intent.ATTACK_DEFEND, damage: 10, block: 5,
  run(c, res) { hitPlayer(c, 10 + res); c.block(c.self, 5 + 2 * res); },
});

export const companionPortrait = stone({
  id: 'memory-gallery-companion', name: 'Companion’s Portrait', period: 2,
  palette: ['#c8d8cf', '#8fa79b', '#3d4f47'],
  lore: 'Your Companion, painted a very long time before you met them.',
  moveId: 'already-safe', moveName: 'Already Safe',
  tell: 'It looks at whichever of them is closest to breaking.',
  intent: Intent.DEFEND, block: 9,
  run(c, res) {
    // "The lowest Courage surviving Stone gains 9 Guard." Itself included.
    const stones = [c.self, ...allies(c)].filter(a => isAlive(a) && a.def?.role === 'stone');
    const weakest = stones.reduce((best, a) => (!best || a.hp < best.hp ? a : best), null);
    if (weakest) c.block(weakest, 9 + 2 * res);
  },
});

export const missingPetPortrait = stone({
  id: 'memory-gallery-pet', name: 'Missing Pet’s Portrait', period: 3,
  palette: ['#e0c4c4', '#b08585', '#5a3838'],
  lore: 'The pet you have been calling for since the first room, painted by somebody else.',
  moveId: 'keep-them-here', moveName: 'Keep Them Here',
  tell: 'It rearranges what you were going to do next.',
  intent: Intent.DEBUFF,
  run(c) {
    costRule(c, {
      id: 'keep-them-here', name: 'Keep Them Here',
      text: 'Your first Trick next turn costs 1 additional Nerve. Your second costs 1 less.',
      steps: [[1, 1], [2, -1]],
    });
  },
});

export const blankPortrait = stone({
  id: 'memory-gallery-blank', name: 'Blank Portrait', period: 4,
  palette: ['#bfbfc6', '#84848e', '#3a3a42'],
  lore: 'This frame is empty. The canvas is worn pale where a figure used to be.',
  moveId: 'someone-else-stayed', moveName: 'Someone Else Stayed',
  tell: 'Something that used to live in this frame steps out and starts its old circuit again.',
  intent: Intent.SUMMON,
  run(c) {
    // "Maximum one Possessed Portrait summon at a time." (§20.)
    const existing = allies(c).some(a => isAlive(a) && a.defId === 'memory-echo');
    if (existing) { c.block(c.self, 8); return; }
    c.summon('memory-echo', { hp: 20 });
    c.say('Someone else stayed.', 'warn');
  },
});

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
  kidPortrait, companionPortrait, missingPetPortrait, blankPortrait,
  hearthGuardian, fireGuard, warmGlow, mantelClock,
  welcomePlaque,
];

/**
 * The Mansion Graveyard — the three Big Scares. OWNER: enemies.
 * Source of truth: docs/design/regions/06-graveyard.md §13–§15.
 *
 *   The Mourning Angel    prepare, endure, punish. Damage while it is Still
 *                         powers the swing that ends the cycle.
 *   The Cemetery Gate     one gate, four countdowns, all visible. The question is
 *                         which one you break first.
 *   The Mausoleum         one long clock you can push backwards with offence.
 *
 * All three are §2's region identity at Big Scare size: nothing is hidden and
 * the difficulty is that several announced futures overlap.
 */

import { Intent } from '../schema.js';
import {
  mem, cnt, setCnt, addCnt, cyc, hitPlayer, hauntBase, isAlive, dmgTaken,
  flag, whenHandArrives, runHandOps,
} from './_lib.js';
import { forget } from './graveyard.js';

const REGION = 'graveyard';

/* ══ Big Scare 1 — the Mourning Angel (§13) ══════════════════════════════════ */
export const mourningAngel = {
  id: 'mourning-angel',
  name: 'The Mourning Angel',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [127, 127],
  silhouette: 'angel',
  palette: ['#b6b2a8', '#e4e0d6', '#3c3933'],
  shape: { body: 'tall-thin', limbs: 2, eyes: 0 },
  scale: 1.45,
  lore: 'A stone angel beside an empty grave, hands over its face. It does not move while you are watching it.',

  onSpawn(c) { mem(c).still = true; announceAngel(c); },

  onTurnStart(c) { if (mem(c).still) c.block(c.self, 8); },

  /**
   * "For every 10 Courage lost while Still: gain 1 Grief." Measured at the end
   * of the PLAYER turn from `damageTakenThisTurn`, so the Grief the player just
   * bought is on the plate before they decide what to do next — and before the
   * intent for Grief Unbound is drawn.
   */
  onPlayerTurnEnd(c) {
    if (!mem(c).still) return;
    const banked = (mem(c).lost = (mem(c).lost || 0) + dmgTaken(c));
    const want = Math.min(5, Math.floor(banked / 10));
    if (want > cnt(c, 'grief')) setCnt(c, 'grief', want);
    announceAngel(c);
  },

  /** The vulnerability window: the player turn right after Grief Unbound. */
  damageTakenMul(c) { return mem(c).exposed ? 1.25 : 1; },

  moves: {
    'silent-vigil': {
      id: 'silent-vigil', name: 'Silent Vigil', intent: Intent.DEFEND, block: 9,
      tell: 'It does not move. That is the entire action, and it is worse than moving.',
      effect(c) { c.block(c.self, 9); addCnt(c, 'vigil', 2, 10); announceAngel(c); },
    },
    'grief-unbound': {
      id: 'grief-unbound', name: 'Grief Unbound', intent: Intent.ATTACK_BIG, damage: 5, hits: 1,
      damageFn: (c) => 5 + 4 * cnt(c, 'grief') + cnt(c, 'vigil'),
      tell: 'The hands come away from the face.',
      effect(c) {
        hitPlayer(c, 5 + 4 * cnt(c, 'grief') + cnt(c, 'vigil'));
        setCnt(c, 'grief', 0);
        setCnt(c, 'vigil', 0);
        mem(c).lost = 0;
        mem(c).still = false;
        mem(c).exposed = true;                 // 25% more damage for one player turn
        announceAngel(c);
      },
    },
    'return-to-stone': {
      id: 'return-to-stone', name: 'Return to Stone', intent: Intent.DEFEND, block: 12,
      tell: 'It puts its hands back and stops being a thing that moves.',
      effect(c) {
        c.block(c.self, 12);
        mem(c).still = true;
        mem(c).exposed = false;
        announceAngel(c);
      },
    },
  },

  /** Still, Still, Awakened, Return. Pure: derived from history alone. */
  nextMove: (c) => {
    const h = c.history || [];
    const i = h.length % 4;
    if (i === 0 || i === 1) return 'silent-vigil';
    if (i === 2) return 'grief-unbound';
    return 'return-to-stone';
  },

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) h.notes.push('Haunt 9: it begins the fight with 1 Grief already banked.');
    if (level >= 9) h.counters.grief = 1;
    return h;
  },
};
function announceAngel(c) {
  const still = mem(c).still;
  c.announceRule({
    id: `angel:${c.self.id}`,
    name: still ? `Still · Grief ${cnt(c, 'grief')} / 5` : 'Awakened',
    text: still
      ? 'It gains 8 Guard each turn and does not attack. Every 10 Courage you take off it while Still is 1 Grief, and Grief Unbound deals 5 plus 4 per Grief.'
      : 'It has just swung. For this turn it takes 25% more damage.',
  });
}

/* ══ Big Scare 2 — the Cemetery Gate (§14's Epitaph Choir) ═══════════════════
 *
 * ONE enemy since 2026-12-24 (Josh): the painting is the whole gate, so the
 * bars, the padlock, the chains and the named arch that were four bodies are
 * four PIECES of one. Its Courage is the four's 4 x 32.
 *
 * §14's question survives -- "which timeline do you erase first?" -- as TIMING:
 *
 *   - Each piece keeps its own countdown, shown on the Gate. A piece at 1 comes
 *     due on the Gate's next turn, and the intent says exactly what lands. Then
 *     it is quiet for two turns and starts again from the top.
 *   - The Gate's Courage has three lines, at 3/4, 1/2 and 1/4. Knock it past a
 *     line and the piece closest to coming due breaks for good, there and then:
 *     hit it in time and what was about to land never does.
 *   - While all four hold, the longest countdown loses an extra step each turn
 *     (§14's Choir effect). It is taken AFTER the tick, so nothing ever lands
 *     sooner than the number the player was reading.
 *
 * The countdowns are plain numbers in `mem`, not engine timers. The region's
 * rule that a countdown outlives its source has nothing to say here: the Gate
 * is alone, so when it falls the fight is over.
 */
const GATE_HP = 128;
const GATE_QUIET = 2;
const GATE_PIECES = {
  bars: {
    name: 'Grasping Bars', turns: 2, damage: 8,
    tell: 'The hands on the bars tighten their grip, and the whole gate shudders.',
  },
  lock: {
    name: 'Padlock', turns: 3,
    tell: 'The padlock turns over by itself, and everything goes quiet.',
    /* §14 calls the card "Hush", and Hush is a Companion (CONTRACTS 55: the id
       namespace is not what the player reads), so it is a Graveside Hush. */
    adds: { id: 'status/graveside-hush', pile: 'discard' },
  },
  chains: {
    name: 'Chains', turns: 2,
    tell: 'The chains rise off the ironwork and draw tight around something of yours.',
    applies: { id: 'forgotten', stacks: 1, to: 'player' },
  },
  arch: {
    name: 'Named Arch', turns: 4, damage: 14,
    tell: 'The name in the scrollwork is finished, and the arch comes down on it.',
  },
};
const PIECE_ORDER = Object.keys(GATE_PIECES);
/** Level countdowns: the piece that hurts most is the one that breaks. */
const BREAK_ORDER = ['arch', 'bars', 'lock', 'chains'];

function standing(c) { return mem(c).standing || PIECE_ORDER; }
function clocks(c) {
  return mem(c).clocks || Object.fromEntries(PIECE_ORDER.map(k => [k, GATE_PIECES[k].turns]));
}

/** One enemy turn of every countdown. PURE: the plan reads ahead with it. */
function tickGate(now, up) {
  const next = {};
  for (const k of up) next[k] = now[k] <= 1 ? GATE_PIECES[k].turns + GATE_QUIET : now[k] - 1;
  if (up.length === PIECE_ORDER.length) {
    const live = up.filter(k => next[k] > 1 && next[k] <= GATE_PIECES[k].turns);
    const longest = live.reduce((best, k) => (best == null || next[k] > next[best] ? k : best), null);
    if (longest) next[longest] -= 1;
  }
  return next;
}

/** The pieces that come due `ahead` enemy turns from now. PURE. */
function dueIn(c, ahead = 0) {
  const up = standing(c);
  let now = clocks(c);
  for (let i = 0; i < ahead; i++) now = tickGate(now, up);
  return up.filter(k => now[k] === 1);
}

function nextToBreak(c) {
  const now = clocks(c);
  return BREAK_ORDER.filter(k => standing(c).includes(k))
    .reduce((best, k) => (best == null || now[k] < now[best] ? k : best), null);
}

const gateLine = (c, broken) => Math.floor(c.self.maxHp * (PIECE_ORDER.length - 1 - broken) / PIECE_ORDER.length);

function announceGate(c) {
  const up = standing(c);
  const now = clocks(c);
  for (const k of PIECE_ORDER) {
    // A quiet piece shows no number: it has not started counting again.
    setCnt(c, `gate-${k}`, up.includes(k) && now[k] <= GATE_PIECES[k].turns ? now[k] : 0);
  }
  const next = GATE_PIECES[nextToBreak(c)].name;
  c.announceRule({
    id: `gate:${c.self.id}`,
    name: up.length > 1 ? `Next to break: ${next}` : `Only the ${next} is left`,
    text: up.length > 1
      ? `Knock the Gate to ${gateLine(c, PIECE_ORDER.length - up.length)} Courage and the piece closest to coming due breaks for good.`
        + (up.length === PIECE_ORDER.length ? ' While all four hold, the longest countdown loses an extra step each turn.' : '')
      : 'Everything else on the Gate has broken.',
  });
}

/** Past a line: the piece closest to coming due breaks before it can land. */
function settleGate(c) {
  const m = mem(c);
  if (!isAlive(c.self)) return;
  let changed = false;
  while (standing(c).length > 1 && c.self.hp <= gateLine(c, PIECE_ORDER.length - standing(c).length)) {
    const gone = nextToBreak(c);
    m.standing = standing(c).filter(k => k !== gone);
    c.say(`${GATE_PIECES[gone].name}: broken for good.`, 'good');
    changed = true;
  }
  if (changed) announceGate(c);
}

/**
 * One move for every set of pieces that can come due together, so the name, the
 * number and the marks on the intent are what lands. A piece that broke after
 * the plan was made is left out of both halves.
 */
const gateMoveId = (due) => (due.length ? `due-${due.join('-')}` : 'waiting');
function gateMove(due) {
  const live = (c) => due.filter(k => standing(c).includes(k));
  const damage = (keys) => keys.reduce((n, k) => n + (GATE_PIECES[k].damage || 0), 0);
  const marks = (keys, field) => keys.map(k => GATE_PIECES[k][field]).filter(Boolean);
  const intent = (keys) => {
    const n = damage(keys);
    if (!keys.length) return Intent.SLEEP;
    if (!n) return Intent.DEBUFF;
    if (marks(keys, 'applies').length || marks(keys, 'adds').length) return Intent.ATTACK_DEBUFF;
    return n >= 14 ? Intent.ATTACK_BIG : Intent.ATTACK;
  };
  const total = damage(due);
  return {
    id: gateMoveId(due),
    name: due.length === 1 ? GATE_PIECES[due[0]].name : 'The Gate Slams',
    intent: intent(due),
    intentFn: (c) => intent(live(c)),
    ...(total ? { damage: total, hits: 1, damageFn: (c) => damage(live(c)) } : {}),
    appliesFn: (c) => marks(live(c), 'applies'),
    addsCardsFn: (c) => marks(live(c), 'adds'),
    tell: due.length === 1 ? GATE_PIECES[due[0]].tell : 'Everything on the gate moves at once.',
    effect(c) {
      const keys = live(c);
      if (damage(keys)) hitPlayer(c, damage(keys));
      for (const card of marks(keys, 'adds')) c.addCard(card.id, card.pile);
      /* The chains take one Trick from the hand the player picks up next: there
         is no hand during the enemy phase (see _lib.js). */
      if (keys.includes('chains')) {
        whenHandArrives(c, (k) => {
          const hand = k.cardsIn ? k.cardsIn('hand') : [];
          if (hand.length) forget(k, k.player, [hand[k.rng.int(hand.length)].uid]);
        });
      }
    },
  };
}
const GATE_MOVES = {
  waiting: {
    id: 'waiting', name: 'Waiting', intent: Intent.SLEEP,
    tell: 'Nothing on it is due yet. All of it is counting.',
    effect() { /* its turn is the countdowns moving */ },
  },
};
for (let bits = 1; bits < (1 << PIECE_ORDER.length); bits++) {
  const move = gateMove(PIECE_ORDER.filter((_, i) => bits & (1 << i)));
  GATE_MOVES[move.id] = move;
}

export const cemeteryGate = {
  id: 'cemetery-gate',
  name: 'The Cemetery Gate',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [GATE_HP, GATE_HP],
  silhouette: 'name-stone',
  palette: ['#6d6470', '#a89eab', '#2b2630'],
  shape: { body: 'tall-thin', limbs: 0, eyes: 0 },
  scale: 1.5,
  lore: 'The wrought iron gate of the family graveyard. Hands grip the bars from the wrong side, the padlock turns over by itself, the chains draw tight, and names keep appearing in the arch, one letter at a time.',
  counterMeta: Object.fromEntries(PIECE_ORDER.map(k => [`gate-${k}`, {
    // One short word: the full names stacked four deep hid the bars they name.
    label: { bars: 'Bars', lock: 'Lock', chains: 'Chains', arch: 'Arch' }[k],
    note: {
      bars: 'Turns until it deals 8 damage.',
      lock: 'Turns until a Graveside Hush goes into your discard pile.',
      chains: 'Turns until one Trick in your next hand is Forgotten.',
      arch: 'Turns until it deals 14 damage.',
    }[k],
  }])),

  onSpawn(c) {
    const m = mem(c);
    m.standing = [...PIECE_ORDER];
    m.clocks = { ...clocks(c) };
    m.clocks.arch -= flag(c, 'openArch', 0);
    announceGate(c);
  },
  onPlayerCard(c) { settleGate(c); },
  onPlayerTurnStart(c) { settleGate(c); },
  /** The chains take a Trick from the hand the player has picked up. */
  onPlayerReady(c) { runHandOps(c); },
  onTurnStart(c) { settleGate(c); },
  onTurnEnd(c) {
    mem(c).clocks = tickGate(clocks(c), standing(c));
    announceGate(c);
  },

  moves: GATE_MOVES,

  /** PURE: the countdowns move only in onTurnEnd, never here. */
  nextMove: (c) => gateMoveId(dueIn(c, c.planPosition || 0)),

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) { h.flags.openArch = 1; h.notes.push('Haunt 9: the Named Arch begins one turn closer.'); }
    return h;
  },
};

/* ══ Big Scare 3 — the Mausoleum (§15's Mausoleum Mouth) ════════════════════ */
export const mausoleum = {
  id: 'mausoleum',
  name: 'The Mausoleum',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [143, 143],
  silhouette: 'mausoleum',
  palette: ['#6f6a5e', '#a49c8a', '#2a2721'],
  shape: { body: 'squat', limbs: 0, eyes: 2 },
  scale: 1.6,
  lore: 'An old family mausoleum whose doorway is a darkness with no back to it. The doors are further apart than they were, and something is always waiting to come out.',

  onSpawn(c) { setCnt(c, 'opening', 0); announceMouth(c); },

  /** Crypt Breath marks a Trick from the hand the player has picked up. */
  onPlayerReady(c) { runHandOps(c); },

  onTurnStart(c) { if (cnt(c, 'opening') >= 2) c.block(c.self, 5); },

  onPlayerTurnEnd(c) {
    // Push the clock backwards with offence (§15). Once per turn.
    const need = mem(c).tightened ? 16 : 20;
    mem(c).tightened = false;
    if (dmgTaken(c) >= need && cnt(c, 'opening') > 0) {
      addCnt(c, 'opening', -1, 4, 0);
      c.say('The doors close a little.', 'good');
    }
    // And forward, every third player turn.
    const m = mem(c);
    m.turns = (m.turns || 0) + 1;
    if (m.turns % 3 === 0) addCnt(c, 'opening', 1, 4);
    announceMouth(c);
  },

  moves: {
    'stone-teeth': {
      id: 'stone-teeth', name: 'The Doorway Closes', intent: Intent.ATTACK, damage: 10, hits: 1,
      damageFn: (c) => 10 + (cnt(c, 'opening') >= 1 ? 2 : 0),
      hitsFn: (c) => (cnt(c, 'opening') >= 3 ? 2 : 1),
      tell: 'The dark in the doorway closes on you like a door.',
      effect(c) {
        hitPlayer(c, 10 + (cnt(c, 'opening') >= 1 ? 2 : 0), cnt(c, 'opening') >= 3 ? 2 : 1);
      },
    },
    'crypt-breath': {
      id: 'crypt-breath', name: 'Crypt Breath', intent: Intent.ATTACK_DEBUFF, damage: 6, hits: 1,
      applies: [{ id: 'forgotten', stacks: 1, to: 'player' }],
      damageFn: (c) => 6 + (cnt(c, 'opening') >= 1 ? 2 : 0),
      tell: 'Something very old comes out of it, at room temperature.',
      /* Queued for the same reason the Gargoyle's is: read from a move
         effect this found an empty hand every time and marked nothing. */
      effect(c) {
        hitPlayer(c, 6 + (cnt(c, 'opening') >= 1 ? 2 : 0));
        whenHandArrives(c, (k) => {
          const hand = k.cardsIn ? k.cardsIn('hand') : [];
          if (!hand.length) return;
          const pick = hand[k.rng.int(hand.length)];
          forget(k, k.player, [pick.uid]);
          k.announceRule({
            id: `crypt:${k.self.id}`, name: `Forgotten: ${pick.name}`,
            text: 'It costs 1 additional Nerve the first time you play it.',
          });
        });
      },
    },
    'shut-tight': {
      id: 'shut-tight', name: 'Shut Tight', intent: Intent.DEFEND, block: 15,
      tell: 'It pulls itself closed, which is not the same as being closed.',
      effect(c) { c.block(c.self, 15); mem(c).tightened = true; announceMouth(c); },
    },
    'the-doors-open': {
      id: 'the-doors-open', name: 'THE DOORS OPEN', intent: Intent.ATTACK_BIG, damage: 22, hits: 1,
      tell: 'They open all the way.',
      effect(c) {
        hitPlayer(c, 22);
        c.summon('epitaph-spirit', { hp: 18 });
        setCnt(c, 'opening', 1);
        announceMouth(c);
      },
    },
  },

  nextMove: (c) => {
    if (cnt(c, 'opening') >= 4) return 'the-doors-open';
    return cyc(['stone-teeth', 'crypt-breath', 'shut-tight'],
      (c.history || []).filter(x => x !== 'the-doors-open').length);
  },

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) { h.counters.opening = 1; h.notes.push('Haunt 9: it begins at Opening 1.'); }
    return h;
  },
};
function announceMouth(c) {
  const o = cnt(c, 'opening');
  c.announceRule({
    id: `mouth:${c.self.id}`,
    name: `Opening ${o} / 4`,
    text: '1: attacks deal 2 more. 2: 5 Guard every turn. 3: the Doorway Closes twice. 4: THE DOORS OPEN. '
      + 'It gains 1 Opening every third turn, and loses 1 for any turn you deal it 20 damage.',
  });
}

export const GRAVEYARD_SCARES = [
  mourningAngel,
  cemeteryGate,
  mausoleum,
];

/**
 * The Crypt and Ossuary — the three Big Scares. OWNER: enemies.
 * Source of truth: docs/design/regions/11-crypt.md §13–§15.
 *
 *   The Funeral Organ  three pieces of equipment you can take off it, and it
 *                       can put two of them back.
 *   The Memorial Arch every Remains anybody makes feeds it — including the
 *                       ones it makes itself.
 *   The Weeping Shade it buries your Tricks and gives them back if you hit
 *                       hard enough.
 *
 * ── COMPONENTS ARE BODIES, NOT COUNTERS ─────────────────────────────────────
 *
 * §13 gives each of the Organ's Components its own Integrity and says "the
 * player MAY ATTACK the Organ itself, or one of its Components" — so they are
 * actors, exactly as the Wardrobe's Doors and the Lamplighter's Lamps are, and
 * every lookup here is by `defId` because the engine names actors `e0`, `e1`.
 */

import { Intent } from '../schema.js';
import {
  mem, cnt, setCnt, addCnt, allies, board, cyc, hitPlayer, hauntBase, flag,
  isAlive, dmgTaken, whenHandArrives, runHandOps,
} from './_lib.js';
import { leaveRemains, remainsOn } from './crypt.js';

const REGION = 'crypt';

/* ══ Big Scare 1 — The Funeral Organ (§13) ══════════════════════════════════
 *
 * "Strip equipment first? Race the Organ? Destroy only Pipes? ALLOW IT
 * TO SPEND TURNS RECOVERING COMPONENTS instead of attacking?" (§13.)
 *
 * That last one is the interesting plan and it only exists because Recover
 * Equipment costs the Organ a whole action and is capped at two uses.
 */
function component(id, name, hp, lore, note) {
  return {
    id, name, region: REGION, tier: 'elite', role: 'bossPart', partOf: 'funeral-organ',
    hp: [hp, hp],
    silhouette: id,
    palette: ['#ddd4bd', '#94896f', '#231e17'],
    shape: { body: 'squat', limbs: 0, eyes: 0 },
    scale: 0.5,
    lore,

    onSpawn(c) { if (flag(c, 'reinforced', false)) c.block(c.self, 8); },

    /** §13: "Each destroyed Component leaves 1 special Organ Remains." */
    onDeath(c) {
      const knight = allies(c).find(a => a.defId === 'funeral-organ' && isAlive(a));
      if (knight) (knight.mem ||= {}).loose = [...((knight.mem || {}).loose || []), id];
    },

    moves: {
      worn: { id: 'worn', name: 'Fitted', intent: Intent.SLEEP, tell: note, effect() {} },
    },
    nextMove: () => 'worn',
    hauntScaling(level) {
      const h = hauntBase(level, 'elite');
      if (level >= 9) { h.flags.reinforced = true; h.notes.push('Haunt 9: it starts with 8 Guard.'); }
      return h;
    },
  };
}

export const organBellows = component(
  'funeral-organ-bellows', 'The Bellows', 24,
  'The organ\'s great leather bellows, wheezing in and out on their own.',
  'While this holds, the Organ gains 7 Guard at the start of its turn.',
);
export const organPipes = component(
  'funeral-organ-pipes', 'The Pipes', 22,
  'A rank of tall black pipes, the longest of them cracked along one side.',
  'While this holds, the Organ\'s damaging attacks deal 4 more.',
);
export const organStops = component(
  'funeral-organ-stops', 'The Stops', 20,
  'A row of ivory stops. Pull the right ones and nothing sounds wrong.',
  'While this holds, the first negative status on the Organ each turn is reduced.',
);
// Haunt 9 reinforces exactly one Component; the shield is the authored choice.
organPipes.hauntScaling = (level) => hauntBase(level, 'elite');
organStops.hauntScaling = (level) => hauntBase(level, 'elite');

/** A Component still attached. `defId`, never `id`. */
const wearing = (c, id) => allies(c).some(a => a.defId === id && isAlive(a));

export const funeralOrgan = {
  id: 'funeral-organ',
  name: 'The Funeral Organ',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [148, 148],
  silhouette: 'knight-bone',
  palette: ['#cfc6ae', '#8b8067', '#211c14'],
  shape: { body: 'tall-thin', limbs: 4, eyes: 0 },
  scale: 1.4,
  lore: 'A compact black pipe organ playing itself in slow pulses while its bellows sigh. Its bellows, its pipes and its stops all work on their own, and all of them can come away.',

  onSpawn(c) { mem(c).loose = []; mem(c).recovered = 0; announceKnight(c); },

  /** §13: the Bellows's standing effect. */
  onTurnStart(c) { if (wearing(c, 'funeral-organ-bellows')) c.block(c.self, 7); },

  onTurnEnd(c) { announceKnight(c); },

  moves: {
    'knights-strike': {
      id: 'knights-strike', name: 'Low Chord', intent: Intent.ATTACK, damage: 11, hits: 1,
      damageFn: (c) => 11 + (wearing(c, 'funeral-organ-pipes') ? 4 : 0),
      tell: 'One long, low chord that you feel in your teeth.',
      effect(c) { hitPlayer(c, 11 + (wearing(c, 'funeral-organ-pipes') ? 4 : 0)); },
    },
    brace: {
      id: 'brace', name: 'Sustain', intent: Intent.DEFEND, block: 12,
      tell: 'It holds the note.',
      effect(c) { c.block(c.self, 12); },
    },
    'bone-rush': {
      id: 'bone-rush', name: 'Toccata', intent: Intent.ATTACK, damage: 5, hits: 3,
      damageFn: (c) => 5 + (wearing(c, 'funeral-organ-pipes') ? 4 : 0),
      tell: 'Three fast runs up the keys without stopping.',
      effect(c) { hitPlayer(c, 5 + (wearing(c, 'funeral-organ-pipes') ? 4 : 0), 3); },
    },
    'recover-equipment': {
      id: 'recover-equipment', name: 'Repair the Organ', intent: Intent.SUMMON,
      tell: 'It refits a piece of itself, slightly out of tune.',
      effect(c) {
        const m = mem(c);
        const id = (m.loose || []).shift();
        if (!id) { c.block(c.self, 8); return; }
        m.recovered = (m.recovered || 0) + 1;
        const def = { 'funeral-organ-bellows': organBellows, 'funeral-organ-pipes': organPipes, 'funeral-organ-stops': organStops }[id];
        // "Restore that Component at 50 percent Integrity."
        if (def) c.summon(id, { hp: Math.max(1, Math.round(def.hp[0] * 0.5)) });
        announceKnight(c);
      },
    },
  },

  /**
   * §13: Strike, Brace, Bone Rush, "then check Recover Equipment" — and only
   * twice in the whole fight, which is what makes stripping it worth doing.
   */
  nextMove: (c) => {
    const m = mem(c);
    const beat = cyc(['knights-strike', 'brace', 'bone-rush', 'recover-equipment'],
      (c.history || []).length);
    if (beat !== 'recover-equipment') return beat;
    if ((m.loose || []).length && (m.recovered || 0) < 2) return 'recover-equipment';
    return 'knights-strike';
  },

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    return h;
  },
};

function announceKnight(c) {
  const on = ['funeral-organ-bellows', 'funeral-organ-pipes', 'funeral-organ-stops'].filter(id => wearing(c, id));
  const NICE = { 'funeral-organ-bellows': 'The Bellows', 'funeral-organ-pipes': 'The Pipes', 'funeral-organ-stops': 'The Stops' };
  c.announceRule({
    id: `knight:${c.self.id}`,
    name: on.length ? `Fitted: ${on.map(id => NICE[id]).join(' · ')}` : 'Stripped',
    text: 'Bellows: 7 Guard a turn. Pipes: +4 on every attack. Stops: it shrugs off the first status each turn. '
      + 'Each can be attacked on its own, and breaking one is permanent — except that twice in the fight it can '
      + 'spend a whole action refitting one at half Integrity. Letting it do that is a real plan.',
  });
}

/* ══ Big Scare 2 — The Memorial Arch (§14) ═════════════════════════════════
 *
 * "Remains are both physical objects and a resource meter. The player can
 * control the battlefield to control the monster." (§14.)
 *
 * Its Collection counts every Remains anybody makes, "even if the Remains is
 * immediately destroyed afterward" — which is why the count is incremented in
 * `crypt.js`'s `leaveRemains`, the one place every creation in the region goes
 * through, rather than by watching the board.
 */
const collection = (c) => cnt(c, 'collection');

export const memorialArch = {
  id: 'memorial-arch',
  name: 'The Memorial Arch',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [158, 158],
  silhouette: 'ossuary',
  palette: ['#d6cdb4', '#8a8066', '#1f1b14'],
  shape: { body: 'sprawling', limbs: 6, eyes: 0 },
  scale: 1.7,
  lore: 'A freestanding stone arch covered in names and small bone decorations. Pale figures walk through it, over and over, and every one of them leaves something behind.',

  onSpawn(c) { setCnt(c, 'collection', flag(c, 'openCollection', 0)); announceOssuary(c); },

  onPlayerTurnStart(c) { mem(c).cleared = 0; mem(c).docked = false; },

  /** §14: "at 2 Collection, gain 5 Guard at the start of each turn." */
  onTurnStart(c) { if (collection(c) >= 2) c.block(c.self, 5); },

  /**
   * §14: "Whenever the player destroys 2 Remains during one player turn, the
   * Ossuary loses 1 Collection. Once per turn."
   *
   * Counted on the board event rather than at turn end, so the Collection the
   * player just paid for is off the meter before the next intent is drawn.
   */
  onAllyDeath(c) {
    const dead = c.dead;
    if (!dead || dead.defId !== 'remains') return;
    const m = mem(c);
    m.cleared = (m.cleared || 0) + 1;
    if (m.docked || m.cleared < 2) return;
    m.docked = true;
    addCnt(c, 'collection', -1, 8, 0);
    announceOssuary(c);
  },

  moves: {
    'bone-sweep': {
      id: 'bone-sweep', name: 'Procession', intent: Intent.ATTACK, damage: 10, hits: 1,
      damageFn: (c) => 10 + (collection(c) >= 4 ? 3 : 0),
      tell: 'A file of pale figures walks through it and straight on into you.',
      effect(c) { hitPlayer(c, 10 + (collection(c) >= 4 ? 3 : 0)); },
    },
    'add-to-the-walls': {
      id: 'add-to-the-walls', name: 'Carve a Name', intent: Intent.DEFEND_BUFF, block: 8,
      tell: 'A new name cuts itself into the stone.',
      effect(c) {
        c.block(c.self, 8);
        leaveRemains(c, 1);          // which feeds its own Collection through the helper
        announceOssuary(c);
      },
    },
    'assemble-something': {
      id: 'assemble-something', name: 'Call Through', intent: Intent.DEFEND_BUFF, block: 14,
      tell: 'It calls something through from the other side, for itself.',
      effect(c) {
        addCnt(c, 'collection', -2, 8, 0);
        // §14: "choose one effect ACCORDING TO CURRENT NEED."
        if (c.self.hp < c.self.maxHp * 0.4) c.heal(c.self, 8);
        else if (collection(c) >= 4) setCnt(c, 'assembled', 6);
        else c.block(c.self, 14);
        announceOssuary(c);
      },
    },
    'everything-belongs-here': {
      id: 'everything-belongs-here', name: 'Everyone Passes Through',
      intent: Intent.ATTACK_BIG, damage: 18, hits: 1,
      damageFn: (c) => 18 + cnt(c, 'assembled'),
      tell: 'Every pale figure in the room turns toward it at once.',
      effect(c) {
        const d = 18 + cnt(c, 'assembled');
        setCnt(c, 'assembled', 0);
        setCnt(c, 'collection', 0);
        hitPlayer(c, d);
        leaveRemains(c, 3);
        announceOssuary(c);
      },
    },
  },

  nextMove: (c) => {
    if (collection(c) >= 8) return 'everything-belongs-here';
    if (collection(c) >= 6) return 'assemble-something';
    return cyc(['bone-sweep', 'add-to-the-walls'], (c.history || []).length);
  },

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) {
      h.flags.openCollection = 1;
      h.counters.collection = 1;
      h.notes.push('Haunt 9: it opens with 1 Collection.');
    }
    return h;
  },
};

function announceOssuary(c) {
  const n = collection(c);
  const marks = [];
  if (n >= 2) marks.push('2: 5 Guard every turn');
  if (n >= 4) marks.push('4: attacks deal 3 more');
  if (n >= 6) marks.push('6: it can Call Through');
  if (n >= 8) marks.push('8: EVERYONE PASSES THROUGH');
  c.announceRule({
    id: `ossuary:${c.self.id}`,
    name: `Collection ${n} / 8`,
    text: `Every Remains ANYBODY makes counts, even one you break the same turn. `
      + (marks.length ? `${marks.join('. ')}. ` : 'Thresholds at 2, 4, 6 and 8. ')
      + 'Destroy two Remains in one turn and it loses one.',
  });
}

/* ══ Big Scare 3 — The Weeping Shade (§15) ════════════════════════════════
 *
 * §15's design principle, quoted because it is the same one the Book Cart was
 * built on: "Like the Book Cart, the player chooses what is temporarily removed. The
 * game creates sacrifice decisions WITHOUT RANDOMLY DELETING the key card a
 * build depends on."
 *
 * DEVIATION, the same one and for the same reason: there is no engine surface
 * for an enemy to stop the fight and ask, and random theft is the one thing §15
 * explicitly is not. So the Shade takes the MOST EXPENSIVE Trick in hand and
 * says so on a House Rule from the moment it appears — the decision stays the
 * player's (what is in your hand when it reaches for one), and it is never a
 * surprise.
 */
const coffins = (c) => (mem(c).interred || []).length;

export const weepingShade = {
  id: 'weeping-shade',
  name: 'Weeping Shade',
  region: REGION,
  tier: 'elite',
  role: 'bigscare',
  hp: [141, 141],
  silhouette: 'coffins',
  palette: ['#4a3a2c', '#9c8a6a', '#1a130e'],
  shape: { body: 'tall-thin', limbs: 4, eyes: 0 },
  scale: 1.45,
  lore: 'A tall shadowy figure in mourning, crying without a sound. It takes the things you value most and holds them close, FOR SAFEKEEPING, until something makes it let go.',

  onSpawn(c) { mem(c).interred = []; announceCoffins(c); },

  onPlayerReady(c) { runHandOps(c); },
  onPlayerTurnStart(c) { mem(c).opened = false; },

  /**
   * §15: "Whenever the Shade loses at least 20 Courage during one player
   * turn, open the OLDEST occupied Coffin. Once per turn." Resolved as the
   * threshold is crossed, so the Trick is back before the turn is over.
   */
  onDamaged(c) {
    const m = mem(c);
    if (m.opened || dmgTaken(c) < 20 || !coffins(c)) return;
    m.opened = true;
    const back = m.interred.shift();
    if (back && c.returnToHand) c.returnToHand(back.uid);
    announceCoffins(c);
  },

  /** §15: "at 3 occupied Coffins, gain 7 Guard at the start of each turn." */
  onTurnStart(c) { if (coffins(c) >= 3) c.block(c.self, 7); },

  moves: {
    'keep-this-safe': {
      id: 'keep-this-safe', name: 'Keep This Safe', intent: Intent.DEFEND_DEBUFF, block: 5,
      tell: 'It holds out its arms for something of yours and waits.',
      effect(c) {
        c.block(c.self, 5);
        whenHandArrives(c, (k) => {
          if (coffins(k) >= 3) return;
          const hand = k.cardsIn ? k.cardsIn('hand') : [];
          if (!hand.length) return;
          let pick = hand[0];
          for (const x of hand) if ((x.cost || 0) >= (pick.cost || 0)) pick = x;
          if (k.moveCardTo) k.moveCardTo(pick.uid, 'exhaust');
          mem(k).interred.push({ uid: pick.uid, name: pick.name });
          announceCoffins(k);
        });
      },
    },
    'coffin-drag': {
      id: 'coffin-drag', name: 'Clinging Grief', intent: Intent.ATTACK, damage: 9, hits: 1,
      damageFn: (c) => 9 + 2 * coffins(c),
      tell: 'It clings to you with everything it is holding.',
      effect(c) { hitPlayer(c, 9 + 2 * coffins(c)); },
    },
    'lid-slam': {
      id: 'lid-slam', name: 'Wail', intent: Intent.ATTACK, damage: 6, hits: 2,
      tell: 'Twice, and the second one is louder.',
      effect(c) { hitPlayer(c, 6, 2); },
    },
    'check-the-locks': {
      id: 'check-the-locks', name: 'Hold Vigil', intent: Intent.DEFEND, block: 9,
      blockFn: (c) => 9 + 3 * coffins(c),
      tell: 'It keeps watch over everything it is holding.',
      effect(c) { c.block(c.self, 9 + 3 * coffins(c)); },
    },
  },

  nextMove: (c) => cyc(['keep-this-safe', 'coffin-drag', 'lid-slam', 'keep-this-safe', 'check-the-locks'],
    (c.history || []).length),

  hauntScaling(level) {
    const h = hauntBase(level, 'elite');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 9) {
      h.notes.push('Haunt 9: it arrives with its arms already open.');
    }
    return h;
  },
};

function announceCoffins(c) {
  const held = (mem(c).interred || []).map(x => x.name);
  c.announceRule({
    id: `coffin:${c.self.id}`,
    name: held.length ? `For Safekeeping: ${held.join(', ')}` : 'For Safekeeping: empty',
    text: 'It takes the MOST EXPENSIVE Trick in your hand, up to three, and each one is 2 more damage on '
      + 'Clinging Grief and 3 more Guard on Hold Vigil. Deal it 20 in one turn and it lets go of the oldest. '
      + 'Everything it is still holding comes back after the fight.',
  });
}

export const CRYPT_SCARES = [
  funeralOrgan, organBellows, organPipes, organStops,
  memorialArch, weepingShade,
];

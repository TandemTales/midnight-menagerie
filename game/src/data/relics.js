/**
 * Keepsakes — the run-defining passives.  OWNER: meta-run.
 *
 * A Keepsake is a small object a kid would put in a pocket: a chewed tennis
 * ball, a music box key, half a torch.  Mechanically they are Slay the Spire
 * relics — always on, always visible, and they change how you play rather than
 * adding +2 damage.
 *
 * Two kinds of behaviour live on a def:
 *
 *   hooks   combat behaviour, dispatched by `combat/hooks.js`.  Every hook name
 *           in that file's header works here.  Relics only ever apply to the
 *           player side.
 *   run     declarative flags the *run layer* reads: gold multipliers, shop
 *           rules, map reveals, rest-site rules.  Scenes stay dumb — they ask
 *           `relicRunFlags(run.keepsakes)` and read one plain object.
 *
 * Determinism: no hook may call Math.random.  Anything random goes through
 * `h.e.rng`.  Per-combat memory lives in `h.e.field` (which the engine deep
 * clones for previews) so hovering a card can never consume a "first time each
 * Scuffle" trigger.
 *
 *   relicById(id)                       -> RelicDef | undefined
 *   relicsOfRarity('rare')              -> RelicDef[]
 *   makeRelic(def|id)                   -> a live instance (own `counter`)
 *   starterKeepsake(companionSlug)      -> a live instance
 *   rollKeepsake(rng, { rarity, owned, pool }) -> a live instance | null
 *   relicRunFlags(list)                 -> aggregated run-layer flags
 *   RELIC_SIGILS[id]                    -> an SVG path for the chip glyph
 */
import { TERMS } from './schema.js';

// ─────────────────────────────────────────────────────────────────────────────
// hook helpers — every one of these is preview-safe
// ─────────────────────────────────────────────────────────────────────────────

/** One Kid's copy of one Keepsake. Two Kids can carry the same one, and each copy
 *  has its own "first time each Scuffle" and its own lent Nerve. */
const memKey = (h) => `${h.player?.seat ?? 0}:${h.owner?.id || h.hookId || 'anon'}`;

/** Per-combat scratch for one Keepsake. Lives in engine.field so previews fork it. */
function mem(h) {
  const e = h.e;
  if (!e.field) e.field = {};
  const all = e.field._keepsakes || (e.field._keepsakes = {});
  const id = memKey(h);
  return all[id] || (all[id] = {});
}

const EMPTY = Object.freeze({});
/** Read-only view of the scratch. Use this inside value reducers: they run on
 *  the display path (intent numbers, live card text) and must not write. */
function peek(h) {
  return h.e?.field?._keepsakes?.[memKey(h)] || EMPTY;
}

/** True exactly once per combat for `key`. Safe inside previews. */
function once(h, key = 'once') {
  const m = mem(h);
  if (m[key]) return false;
  m[key] = true;
  return true;
}

/** Bump the visible chip counter. Never during a preview clone. */
function bump(h, n = 1) {
  if (h.e.isPreview) return;
  h.owner.counter = (h.owner.counter || 0) + n;
}

/** Announce the trigger so the Keepsake bar can flash. */
function fire(h, reason = '') {
  if (h.e.isPreview) return;
  try {
    h.e._emit?.('relic:trigger', {
      relicId: h.owner?.id, name: h.owner?.name,
      counter: h.owner?.counter ?? null, reason,
    });
  } catch { /* the bar is cosmetic */ }
}

/** Trigger + counter in one call. */
function pop(h, reason) { bump(h); fire(h, reason); }

/**
 * Did something just make one of this Kid's Tricks cost more? For the Keepsakes
 * that answer it. Called from the moments a price can move: a rule landing on the
 * Kid, a Trick drawn into a dearer hand, and a Trick played ("your fourth costs
 * more" only bites after the third). Never from the cost hook, which the display
 * runs too and which, for a Keepsake, comes before anything raises the price.
 */
function dearer(h) {
  const ev = h.boardEvent;
  if (ev && (ev.type !== 'status' || !(ev.amount > 0) || ev.actor !== player(h))) return false;
  return player(h).piles.hand.some((k) => h.e.costRaised(k));
}

// The seat this Keepsake belongs to. The hook payload already resolves it
// per-seat (hooks.js _payload), so a teammate Keepsake never answers with the host.
const player = (h) => h.player || h.e.current;

/**
 * Grant extra Nerve for a turn.
 *
 * The turn pipeline refills Nerve to `energyMax` at step 6, *after* every
 * onTurnStart hook has run, so a plain `gainEnergy` at turn start is silently
 * overwritten.  Raising `energyMax` instead means the orb honestly reads 4/4
 * and the refill hands the player the right number.
 */
function lendNerve(h, n = 1) {
  const m = mem(h);
  if (m.lent) return;
  m.lent = n;
  player(h).energyMax += n;
}
function returnNerve(h) {
  const m = mem(h);
  if (!m.lent) return;
  player(h).energyMax = Math.max(1, player(h).energyMax - m.lent);
  m.lent = 0;
}

// ─────────────────────────────────────────────────────────────────────────────
// The Keepsakes
// ─────────────────────────────────────────────────────────────────────────────
/** Brass Bookmark: a Trick of yours is marked by an enemy, or made to cost more. */
const MARKS = new Set(['bookmarked', 'misfiled']);
function bookmark(h) {
  if (peek(h).bookmark) return;
  const ev = h.boardEvent;
  const marked = ev && ev.type === 'status' && ev.amount > 0 && ev.actor === player(h) && MARKS.has(ev.id);
  if (!marked && !dearer(h)) return;
  if (!once(h, 'bookmark')) return;
  h.e.drawCards(1, 'relic'); pop(h, 'marked');
}

/** Soft Leash. */
function leash(h) {
  if (peek(h).leashTurn === h.e.turn || !dearer(h)) return;
  mem(h).leashTurn = h.e.turn;
  h.e.gainBlock(player(h), 4, { reason: 'relic', source: null });
  h.e.drawCards(1, 'relic');
  pop(h, 'leash');
}

/** @type {import('./schema.js').RelicDef[]} */
export const RELICS = [

  // ── starter ───────────────────────────────────────────────────────────────
  {
    id: 'pocket-flashlight', name: 'Pocket Flashlight', rarity: 'starter', icon: 'torch',
    desc: `At the end of every ${TERMS.combat}, recover 6 ${TERMS.hp}.`,
    flavor: 'The bulb is going. You keep it anyway.',
    hooks: {
      onCombatEnd(h) {
        if (!h.victory) return;
        h.e.heal(player(h), 6, 'relic');
        pop(h, 'end');
      },
    },
  },
  {
    id: 'spare-batteries', name: 'Spare Batteries', rarity: 'starter', icon: 'battery',
    desc: `Draw 1 extra ${TERMS.card} on your first turn of every ${TERMS.combat}.`,
    flavor: 'Two AAs, warm from a coat pocket, rolling like dice.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player' || h.turn !== 1) return;
        h.e.drawCards(1, 'relic');
        pop(h, 'draw');
      },
    },
  },
  {
    id: 'friendship-bracelet', name: 'Friendship Bracelet', rarity: 'starter', icon: 'knot',
    desc: `Gain 1 ${TERMS.block} at the start of every turn for each Keepsake you carry.`,
    flavor: 'Six colours. Six kids. One knot that will not come out.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player') return;
        // MY Keepsakes, not seat 0's. `h.player` is the seat this Keepsake
        // belongs to (hooks.js resolves it per-seat), and `e.relics` throws
        // in a party.
        const n = (player(h)?.relics || []).length;
        if (n > 0) { h.e.gainBlock(player(h), n, { fromCard: false, source: 'relic' }); fire(h, 'guard'); }
      },
    },
  },

  // ── common ────────────────────────────────────────────────────────────────
  {
    id: 'welcome-mat', name: 'Welcome Mat', rarity: 'common', icon: 'mat',
    desc: `Gain 4 ${TERMS.block} at the start of every ${TERMS.combat}.`,
    flavor: 'It still says WELCOME. Nobody has changed it in ninety years.',
    hooks: {
      /* onTurnStart, not onCombatStart: `_beginPlayerTurn` wipes Guard at step 2, so Guard
         granted at combat start is gone before the player is dealt a card. */
      onTurnStart(h) {
        if (h.e.turn !== 1) return;
        h.e.gainBlock(player(h), 4, { fromCard: false, source: 'relic' }); pop(h, 'guard');
      },
    },
  },
  {
    id: 'house-slippers', name: 'House Slippers', rarity: 'common', icon: 'slipper',
    desc: `The first attack against you each ${TERMS.combat} deals 3 less damage.`,
    flavor: 'Too big. Warm anyway. The house approves of quiet feet.',
    hooks: {
      onIncomingHit(h) {
        if (h.defender !== player(h) || h.kind !== 'attack') return;
        if (!once(h, 'soft')) return;
        h.setAmount?.(Math.max(0, (h.amount || 0) - 3));
        pop(h, 'soften');
      },
    },
  },
  {
    id: 'brass-service-bell', name: 'Brass Service Bell', rarity: 'common', icon: 'bell',
    desc: `The first time each ${TERMS.combat} you end a turn with 0 ${TERMS.energy}, `
        + `draw 1 extra ${TERMS.card} next turn.`,
    flavor: 'Rung once, in 1934, by someone who did not know better.',
    hooks: {
      onTurnEnd(h) {
        if (h.side !== 'player') return;
        if (h.e.energy > 0) return;
        if (!once(h, 'rung')) return;
        h.e.drawDeltaNextTurn = (h.e.drawDeltaNextTurn || 0) + 1;
        pop(h, 'ring');
      },
    },
  },
  {
    id: 'chewed-tennis-ball', name: 'Chewed Tennis Ball', rarity: 'common', icon: 'ball',
    desc: `The first Attack you play each ${TERMS.combat} deals 8 more damage.`,
    flavor: 'Fuzz long gone. Someone loved this into a lump.',
    hooks: {
      // Pure: `modifyDamageDealt` also runs on the display path (intent numbers,
      // live card text), so it must never write anything.  The spend is recorded
      // in onAttackDealt, which only fires on a real resolution.
      modifyDamageDealt(amount, h) {
        if (h.attacker !== player(h) || h.kind !== 'attack' || !h.card) return amount;
        return peek(h).spent ? amount : amount + 8;
      },
      onAttackDealt(h) {
        const m = mem(h);
        if (m.spent) return;
        m.spent = true;
        pop(h, 'bounce');
      },
    },
  },
  {
    id: 'jar-of-fireflies', name: 'Jar of Fireflies', rarity: 'common', icon: 'jar',
    desc: `The first time your ${TERMS.block} breaks each ${TERMS.combat}, `
        + `gain 6 ${TERMS.block} and draw 1 ${TERMS.card}.`,
    flavor: 'Punched holes in the lid. They have not dimmed in decades.',
    hooks: {
      onDamaged(h) {
        if (h.defender !== player(h)) return;
        if (!(h.blocked > 0 && player(h).block === 0)) return;
        if (!once(h, 'break')) return;
        h.e.gainBlock(player(h), 6, { fromCard: false, source: 'relic' });
        h.e.drawCards(1, 'relic');
        pop(h, 'glow');
      },
    },
  },
  {
    id: 'butterfly-net', name: 'Butterfly Net', rarity: 'common', icon: 'net',
    desc: `Every 10th ${TERMS.card} you play in a ${TERMS.combat}, draw 2.`,
    flavor: 'For moths, mostly. Mr. Moth pretends not to notice it.',
    counter: 0,
    hooks: {
      onCombatStart(h) { if (!h.e.isPreview) h.owner.counter = 0; },
      onCardPlayed(h) {
        const m = mem(h);
        m.n = (m.n || 0) + 1;
        if (!h.e.isPreview) h.owner.counter = m.n % 10;
        if (m.n % 10 !== 0) return;
        h.e.drawCards(2, 'relic');
        fire(h, 'catch');
      },
    },
  },
  {
    id: 'sticky-hand', name: 'Sticky Hand', rarity: 'common', icon: 'hand',
    desc: `Whenever you Vanish a ${TERMS.card}, gain 2 ${TERMS.block}.`,
    flavor: 'Prize from a machine. Picks up dust, hair, and the occasional ghost.',
    hooks: {
      onCardExhausted(h) { h.e.gainBlock(player(h), 2, { fromCard: false, source: 'relic' }); },
    },
  },
  {
    id: 'lucky-button', name: 'Lucky Button', rarity: 'common', icon: 'button',
    desc: `Rare ${TERMS.card} rewards appear noticeably more often.`,
    flavor: 'Brass, four holes, off a coat nobody remembers. It has never once helped. You keep it.',
    run: { luck: 2 },
  },
  {
    id: 'chalk-stub', name: 'Chalk Stub', rarity: 'common', icon: 'chalk',
    desc: 'Unsurveyed rooms on the blueprint show what they really are.',
    flavor: 'You mark the doors you came through. The house rubs them out behind you.',
    run: { revealUnknown: true },
  },
  {
    id: 'thermos-of-cocoa', name: 'Thermos of Cocoa', rarity: 'common', icon: 'thermos',
    desc: `Safe Rooms restore an extra 12 ${TERMS.hp}.`,
    flavor: 'Still hot. It has been still hot for a very long time.',
    run: { restBonus: 12 },
  },

  // ── uncommon ──────────────────────────────────────────────────────────────
  {
    id: 'wind-up-mouse', name: 'Wind-Up Mouse', rarity: 'uncommon', icon: 'mouse',
    desc: `Every third ${TERMS.card} you play in a turn grants 4 ${TERMS.block}.`,
    flavor: 'Tin, painted grey, one ear missing. It runs in circles and something always watches.',
    hooks: {
      onTurnStart(h) { if (h.side === 'player') mem(h).t = 0; },
      onCardPlayed(h) {
        const m = mem(h);
        m.t = (m.t || 0) + 1;
        if (m.t % 3 !== 0) return;
        h.e.gainBlock(player(h), 4, { fromCard: false, source: 'relic' });
        fire(h, 'wind');
      },
    },
  },
  {
    id: 'moth-eaten-monocle', name: 'Moth-Eaten Monocle', rarity: 'uncommon', icon: 'monocle',
    desc: `Enemies begin every ${TERMS.combat} with 1 Vulnerable.`,
    flavor: 'Through it, everything in the house looks slightly guilty.',
    hooks: {
      onCombatStart(h) {
        for (const en of h.e.enemies) h.e.applyStatus(en, 'vulnerable', 1, { reason: 'relic' });
        pop(h, 'look');
      },
    },
  },
  {
    id: 'nightlight', name: 'Nightlight', rarity: 'uncommon', icon: 'nightlight',
    desc: 'Attacks that would deal 5 or less damage to you deal 1 instead.',
    flavor: 'A little plastic moon. It only ever kept small things away — but it kept them away.',
    hooks: {
      modifyDamageTaken(amount, h) {
        if (h.defender !== player(h) || h.kind !== 'attack') return amount;
        return amount <= 5 && amount > 0 ? 1 : amount;
      },
    },
  },
  {
    id: 'porcupine-slipper', name: 'Porcupine Slipper', rarity: 'uncommon', icon: 'quill',
    desc: `Gain 3 Bristle at the start of every ${TERMS.combat}.`,
    flavor: 'A hedgehog slept in it once. The quills stayed. So did the hedgehog, sort of.',
    hooks: {
      onCombatStart(h) { h.e.applyStatus(player(h), 'bristle', 3, { reason: 'relic' }); pop(h, 'quills'); },
    },
  },
  {
    id: 'coatcheck-ticket', name: 'Coatcheck Ticket', rarity: 'uncommon', icon: 'ticket',
    desc: `On your first turn of every ${TERMS.combat}, put your most expensive `
        + `${TERMS.card} back on the bottom of your draw pile and draw a replacement.`,
    flavor: 'No. 41. Nobody has ever come to collect No. 41.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player' || h.turn !== 1) return;
        const hand = (h.player || h.e.current)?.piles?.hand || [];
        if (hand.length < 2) return;
        let worst = null;
        for (const c of hand) {
          const cost = h.e.costOf(c);
          if (!worst || cost > worst.cost) worst = { card: c, cost };
        }
        if (!worst || worst.cost <= 0) return;
        h.e.moveCard(worst.card, 'draw', { position: 'bottom', reason: 'relic' });
        h.e.drawCards(1, 'relic');
        pop(h, 'swap');
      },
    },
  },
  {
    id: 'spare-key', name: 'Spare Key', rarity: 'uncommon', icon: 'key',
    desc: 'Curiosities show you one extra way through. The locked option is never locked to you.',
    flavor: 'Under the third flowerpot, exactly where the note said.',
    run: { unlockEvents: true },
  },
  {
    id: 'knotted-handkerchief', name: 'Knotted Handkerchief', rarity: 'uncommon', icon: 'knot2',
    desc: `The first debuff applied to you each ${TERMS.combat} is refused.`,
    flavor: 'One knot per thing you must not forget. There are a lot of knots.',
    hooks: {
      onDebuffIncoming(h) {
        if (h.actor !== player(h)) return;
        if (!once(h, 'refuse')) return;
        h.prevent?.();
        pop(h, 'refuse');
      },
    },
  },
  {
    id: 'tin-of-sardines', name: 'Tin of Sardines', rarity: 'uncommon', icon: 'tin',
    desc: `Whenever an enemy is defeated, recover 3 ${TERMS.hp}. Something always comes to eat.`,
    flavor: 'The key snapped off years ago. It opens anyway, for the right company.',
    hooks: {
      onDeath(h) {
        if (h.actor === player(h) || h.actor?.side === 'player') return;
        h.e.heal(player(h), 3, 'relic');
        pop(h, 'feed');
      },
    },
  },

  // ── rare ──────────────────────────────────────────────────────────────────
  {
    id: 'ninth-life-charm', name: 'Ninth Life Charm', rarity: 'rare', icon: 'charm',
    desc: `The first time you would run out of ${TERMS.hp} each ${TERMS.combat}, `
        + `survive at 1 instead.`,
    flavor: 'Nine notches on a bit of bone. Two are already crossed out and you did not do it.',
    hooks: {
      onLethal(h) {
        if (h.defender !== player(h)) return;
        if (!once(h, 'life')) return;
        h.setHp ? h.setHp(1) : h.prevent?.();
        pop(h, 'save');
      },
    },
  },
  {
    id: 'bag-of-preparation', name: "Night-Before Bag", rarity: 'rare', icon: 'bag',
    desc: `Draw 2 extra ${TERMS.card}s on your first turn of every ${TERMS.combat}.`,
    flavor: 'Packed the night before, twice, because the first pack was wrong.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player' || h.turn !== 1) return;
        h.e.drawCards(2, 'relic'); pop(h, 'draw');
      },
    },
  },
  {
    id: 'stopped-pocket-watch', name: 'Stopped Pocket Watch', rarity: 'rare', icon: 'watch',
    desc: `Gain 1 extra ${TERMS.energy} on each of your first three turns of a ${TERMS.combat}.`,
    flavor: 'Stopped at 11:58. In this house that is not late — it is early.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player') return;
        if (h.turn > 3) { returnNerve(h); return; }
        lendNerve(h, 1); pop(h, 'tick');
      },
      onCombatEnd(h) { returnNerve(h); },
    },
  },
  {
    id: 'mothballed-quilt', name: 'Mothballed Quilt', rarity: 'rare', icon: 'quilt',
    desc: `At the start of your turn, if you have no ${TERMS.block}, gain 8 ${TERMS.block}.`,
    flavor: 'Squares cut from clothes that belonged to people the house has stopped naming.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player') return;
        if (player(h).block > 0) return;
        h.e.gainBlock(player(h), 8, { fromCard: false, source: 'relic' });
        pop(h, 'tuck');
      },
    },
  },
  {
    id: 'hollow-birdcage', name: 'Hollow Birdcage', rarity: 'rare', icon: 'cage',
    desc: `Whenever an enemy is defeated, draw 1 ${TERMS.card} and gain 4 ${TERMS.block}.`,
    flavor: 'The door has been open the entire time.',
    hooks: {
      onDeath(h) {
        if (h.actor?.side === 'player') return;
        h.e.drawCards(1, 'relic');
        h.e.gainBlock(player(h), 4, { fromCard: false, source: 'relic' });
        pop(h, 'open');
      },
    },
  },
  {
    id: 'black-cats-shadow', name: "Black Cat's Shadow", rarity: 'rare', icon: 'shadow',
    desc: 'Powers cost 1 less.',
    flavor: 'It arrived before the cat did, and it has not left with her.',
    hooks: {
      modifyCardCost(cost, h) {
        return h.card?.type === 'power' ? Math.max(0, cost - 1) : cost;
      },
      onCardPlayed(h) { if (h.card?.type === 'power') pop(h, 'free'); },
    },
  },
  {
    id: 'the-collar', name: 'The Collar', rarity: 'rare', icon: 'collar',
    desc: 'The name on the tag is legible again. Every room you clear turns up a Clue.',
    flavor: 'You did not want to pick it up. You picked it up.',
    run: { clueOnClear: true, lostThingsMul: 1.1 },
  },


  /* ── the four regions built on 2026-08-30, each with the reward its own
        chapter asks for ────────────────────────────────────────────────────
     THE POOL RAN DRY, which is why these exist now rather than later.
     `tests/run/run.py` walks a scripted expedition to the end and asserts the
     boss drops a Keepsake; with the ladder at eleven regions there were 4 boss
     and 25 findable Keepsakes against eleven bosses plus every treasure node,
     and the last boss handed over nothing. That is a content shortfall the
     ladder creates and it gets worse with every wing — so from here a region
     ships its rewards with its roster, one boss-rarity trophy and one rare,
     both quoted from the chapter's own "themed run reward concepts". */
  {
    id: 'brass-bookmark', name: 'Brass Bookmark', rarity: 'rare', icon: 'bookmark',
    desc: `The first time each ${TERMS.combat} one of your ${TERMS.card}s is marked or made `
        + `to cost more, draw 1 ${TERMS.card}.`,
    flavor: 'Somebody kept their place in a book they never came back to.',
    hooks: {
      onBoardEvent: bookmark, onCardDrawn: bookmark, onCardPlayed: bookmark,
    },
  },
  {
    id: 'librarians-stamp', name: "The Librarian's Stamp", rarity: 'boss', icon: 'stamp',
    desc: `Whenever you play an Attack, a Skill and a Power in the same turn, gain 5 ${TERMS.block}. `
        + `Once per turn.`,
    flavor: 'APPROVED. It is not clear who approved you, or of what.',
    hooks: {
      onCardPlayed(h) {
        const played = h.e.seatPlayed(player(h));
        const kinds = new Set(played.map(p => p && p.type));
        if (!(kinds.has('attack') && kinds.has('skill') && kinds.has('power'))) return;
        const m = mem(h);
        if (m.stampedTurn === h.e.turn) return;
        m.stampedTurn = h.e.turn;
        h.e.gainBlock(player(h), 5, { fromCard: false, reason: 'relic' });
        pop(h, 'stamped');
      },
    },
  },
  {
    id: 'cracked-telescope-lens', name: 'Cracked Telescope Lens', rarity: 'rare', icon: 'lens',
    desc: 'At the start of combat, see one action further into every enemy\'s plan.',
    flavor: 'The crack runs right across the middle and somehow that is what makes it work.',
    hooks: {
      onCombatStart(h) {
        for (const en of h.e.enemies) {
          if (en.alive) en.previewDepth = Math.max(en.previewDepth || 0, 1);
        }
        pop(h, 'look');
      },
    },
  },
  {
    id: 'pocket-orrery', name: 'Pocket Orrery', rarity: 'boss', icon: 'orrery',
    desc: `Every fourth turn, draw 1 additional ${TERMS.card} and gain 1 ${TERMS.energy}.`,
    flavor: 'Brass, and warm, and turning very slightly faster than it should.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player' || h.turn % 4 !== 0) return;
        h.e.drawCards(1, 'relic');
        lendNerve(h, 1);
        pop(h, 'align');
      },
      onTurnEnd(h) { if (h.side === 'player') returnNerve(h); },
      onCombatEnd(h) { returnNerve(h); },
    },
  },
  {
    id: 'smoked-glass', name: 'Smoked Glass', rarity: 'rare', icon: 'smokedglass',
    desc: `The first time each ${TERMS.combat} you would take 15 or more damage from one hit, `
        + `reduce it by 4.`,
    flavor: 'Hold it up and the worst of anything is easier to look at.',
    hooks: {
      modifyDamageTaken(amount, h) {
        if (h.defender !== player(h) || amount < 15) return amount;
        if (h.e.isPreview) return amount - 4;
        if (!once(h, 'smoke')) return amount;
        pop(h, 'dimmed');
        return amount - 4;
      },
    },
  },
  {
    id: 'brass-wick-trimmer', name: 'Brass Wick Trimmer', rarity: 'boss', icon: 'trimmer',
    desc: `At the start of each of your turns, gain 3 ${TERMS.block}. It is never much, and it `
        + `never stops.`,
    flavor: 'Somebody went round this house every night for a very long time.',
    hooks: {
      onTurnStart(h) {
        if (h.side !== 'player') return;
        h.e.gainBlock(player(h), 3, { fromCard: false, reason: 'relic' });
        pop(h, 'trim');
      },
    },
  },
  {
    id: 'silver-dance-card', name: 'Silver Dance Card', rarity: 'rare', icon: 'dancecard',
    desc: `The first time each ${TERMS.combat} you play exactly 3 ${TERMS.card}s in one turn, `
        + `draw 1 ${TERMS.card}.`,
    flavor: 'Every line is filled in. None of the names are yours.',
    hooks: {
      onCardPlayed(h) {
        if (h.e.seatPlayed(player(h)).length !== 3) return;
        if (!once(h, 'dance')) return;
        h.e.drawCards(1, 'relic'); pop(h, 'three');
      },
    },
  },
  {
    id: 'empty-goblet', name: 'The Empty Goblet', rarity: 'boss', icon: 'goblet',
    desc: `The first time each ${TERMS.combat} you lose ${TERMS.hp} to one of your own effects, `
        + `gain 8 ${TERMS.block}.`,
    flavor: 'Whatever was in it, you did not drink it. Something did.',
    hooks: {
      onDamaged(h) {
        if (h.defender !== player(h)) return;
        // A cost you paid yourself, not something that hit you.
        if (h.attacker && h.attacker.side === 'enemy') return;
        if (!once(h, 'goblet')) return;
        h.e.gainBlock(player(h), 8, { fromCard: false, reason: 'relic' });
        pop(h, 'toast');
      },
    },
  },

  {
    id: 'spare-rib', name: 'Spare Rib', rarity: 'rare', icon: 'rib',
    desc: `The first time each ${TERMS.combat} you fall below half ${TERMS.hp}, gain 7 ${TERMS.block}.`,
    flavor: 'Everyone has a couple they are not really using.',
    hooks: {
      onDamaged(h) {
        if (h.defender !== player(h)) return;
        const p = player(h);
        if (p.hp > p.maxHp / 2) return;
        if (!once(h, 'rib')) return;
        h.e.gainBlock(p, 7, { fromCard: false, reason: 'relic' });
        pop(h, 'brace');
      },
    },
  },
  {
    id: 'crooked-bone', name: 'Crooked Bone', rarity: 'boss', icon: 'crooked',
    desc: `Whenever an enemy comes back after being defeated or removed, it returns with 4 less `
        + `${TERMS.hp}. Minimum 1.`,
    flavor: 'It was put back the wrong way round and nothing has been quite right since.',
    hooks: {
      /* The Crypt is the region this is for — Bone Chimes rehanging, a Grave
         Cloth bringing something back, a Memorial Bust turning back — but it is
         written against the engine's own spawn event rather than against those
         enemies, so it reads the whole class. */
      onSpawn(h) {
        const en = h.actor || h.enemy;
        if (!en || en.side !== 'enemy') return;
        if (!(en.summoned || (en.mem && en.mem.returned))) return;
        en.hp = Math.max(1, en.hp - 4);
        pop(h, 'crooked');
      },
    },
  },
  {
    id: 'truffle-brush', name: "Truffle's Brush", rarity: 'rare', icon: 'brush',
    desc: `The first three times each ${TERMS.combat} you take retaliation damage, reduce it by 1.`,
    flavor: 'Stiff, and full of things that used to be quills.',
    hooks: {
      modifyDamageTaken(amount, h) {
        if (h.defender !== player(h) || amount <= 0) return amount;
        // Retaliation is damage from an enemy that arrives on YOUR turn, in
        // answer to a card — the Hedge Maze's whole vocabulary.
        if (h.e.phase !== 'player' || !h.attacker || h.attacker.side !== 'enemy') return amount;
        if (h.e.isPreview) return Math.max(0, amount - 1);
        const m = mem(h);
        if ((m.brushed || 0) >= 3) return amount;
        m.brushed = (m.brushed || 0) + 1;
        pop(h, 'brush');
        return Math.max(0, amount - 1);
      },
    },
  },
  {
    id: 'bent-garden-fork', name: 'Bent Garden Fork', rarity: 'boss', icon: 'fork',
    desc: `The first time each ${TERMS.combat} an enemy recovers ${TERMS.hp}, deal 3 damage to it.`,
    flavor: 'Somebody put it through something it was not for and never straightened it.',
    hooks: {
      onBoardEvent(h) {
        const ev = h.boardEvent || h.ev;
        if (!ev || ev.type !== 'heal' || !ev.actor || ev.actor.side !== 'enemy') return;
        if (!once(h, 'fork')) return;
        h.e.dealDamage({ attacker: null, defender: ev.actor, amount: 3,
                         kind: 'hazard', cause: 'relic' });
        pop(h, 'prune');
      },
    },
  },
  {
    /* 13-secret-passages.md §54, Stolen Key. Written for the wing where two
       different enemies and the boss all take Nerve off your next turn. */
    id: 'stolen-key', name: 'Stolen Key', rarity: 'rare', icon: 'key',
    desc: `The first time each ${TERMS.combat} an enemy takes ${TERMS.energy} from you, get 1 back at the start of your next turn.`,
    flavor: 'It does not open anything you have found yet. Somebody wanted it badly enough to hide it.',
    hooks: {
      onBoardEvent(h) {
        const ev = h.boardEvent || h.ev;
        if (!ev || ev.type !== 'status') return;
        if (ev.id !== 'stolen-key' && ev.id !== 'nerve-taken') return;
        if (!ev.actor || ev.actor !== player(h)) return;
        if (!once(h, 'key')) return;
        player(h).flags.energyNextTurn = (player(h).flags.energyNextTurn || 0) + 1;
        pop(h, 'key');
      },
    },
  },
  {
    /* 14-bathhouse.md §53, Rubber Duck. The Bathhouse is a wing where the room
       itself changes four or five times a fight, and this makes the first of
       those changes something you were waiting for. */
    id: 'rubber-duck', name: 'Rubber Duck', rarity: 'rare', icon: 'duck',
    desc: `The first time each ${TERMS.combat} the Weather changes, gain 4 ${TERMS.block}.`,
    flavor: 'Faded almost white. It has been in this bath a very long time and it is still cheerful about it.',
    hooks: {
      onBoardEvent(h) {
        const ev = h.boardEvent || h.ev;
        if (!ev || ev.type !== 'status' || ev.amount <= 0) return;
        if (!String(ev.id || '').startsWith('weather-')) return;
        if (!ev.actor || ev.actor !== player(h)) return;
        if (!once(h, 'duck')) return;
        h.e.gainBlock(player(h), 4, { reason: 'relic' });
        pop(h, 'duck');
      },
    },
  },
  {
    /**
     * 15-kennels.md §55, Spare Dog Tag: "The first time each combat you gain
     * Guard from another character or allied effect, gain 3 additional Guard."
     *
     * `ev.source` is what makes that readable — it is the ACTOR the Guard came
     * from, and Guard the Kid gave itself carries itself as the source. Freeing
     * a Ward Animal is the shape it was written for, and Pudding's whole card
     * pool is the other one.
     */
    id: 'spare-dog-tag', name: 'Spare Dog Tag', rarity: 'rare', icon: 'tag',
    desc: `The first time each ${TERMS.combat} you gain ${TERMS.block} from someone other than yourself, gain 3 more.`,
    flavor: 'A blank one, on a split ring, waiting for a name that nobody ever wrote on it.',
    hooks: {
      onBoardEvent(h) {
        const ev = h.boardEvent || h.ev;
        if (!ev || ev.type !== 'block' || !ev.amount) return;
        if (!ev.actor || ev.actor !== player(h)) return;
        if (ev.source === player(h)) return;
        if (!once(h, 'tag')) return;
        h.e.gainBlock(player(h), 3, { reason: 'relic', source: null });
        pop(h, 'tag');
      },
    },
  },
  {
    /**
     * 16-pumpkin-grounds.md §55, Frog Charm: "The first time each combat you
     * play four Tricks in one turn, draw 1 Trick."
     *
     * The Pumpkin Grounds hand out three separate offers on the fourth or fifth
     * Trick of a turn, so a Keepsake that pays for reaching four is a Keepsake
     * that pays for playing the region the way it asks to be played.
     */
    id: 'frog-charm', name: 'Frog Charm', rarity: 'rare', icon: 'frog',
    desc: `The first time each ${TERMS.combat} you play four Tricks in one turn, draw 1 Trick.`,
    flavor: 'Carved out of something pale, and warm in the hand for no reason anyone has explained.',
    hooks: {
      onCardPlayed(h) {
        const n = h.e.seatPlayed(player(h)).length;
        if (n < 4 || !once(h, 'frog')) return;
        h.e._asSeat(player(h), () => h.e.drawCards(1, 'relic'));
        pop(h, 'frog');
      },
    },
  },
  // ── boss ──────────────────────────────────────────────────────────────────
  {
    /**
     * §55, Bent Sickle: "Whenever you defeat an enemy with at least 10 excess
     * damage, gain 4 Guard. Once per turn."
     *
     * The Great Pumpkin Cart's Clean Cut is the same arithmetic — §14 rewards timing a
     * big swing so it carries PAST a threshold rather than stopping on it — and
     * this is that idea as a Keepsake you take with you. `hpBefore` is the
     * overkill: what the blow had left to give after the last Courage was gone.
     */
    id: 'bent-sickle', name: 'Bent Sickle', rarity: 'boss', icon: 'sickle',
    desc: `Once each turn, when you defeat something with 10 or more damage to spare, gain 4 ${TERMS.block} and draw 1.`,
    flavor: 'The curve is wrong and it cuts better for it. Somebody bent it back on purpose.',
    hooks: {
      onAttacked(h) {
        if (!h.defender || h.defender.side === 'player' || h.defender.hp > 0) return;
        if (h.attacker !== player(h)) return;
        const spare = (h.hpLoss || 0) - (h.hpBefore ?? 0);
        if (spare < 10) return;
        const m = mem(h);
        if (m.sickleTurn === h.e.turn) return;
        m.sickleTurn = h.e.turn;
        h.e.gainBlock(player(h), 4, { reason: 'relic', source: null });
        h.e._asSeat(player(h), () => h.e.drawCards(1, 'relic'));
        pop(h, 'sickle');
      },
    },
  },
  {
    /**
     * §55, Soft Leash: "The first time each combat an enemy applies a temporary
     * Nerve increase to one of your Tricks, gain 4 Guard." Sized for a boss slot
     * by paying every turn rather than once a fight.
     *
     * It asks the engine whether a Trick's price is raised (`dearer`), which is
     * a fact about the price rather than a list of the rules that raise one. It
     * used to ask whether a status merely HOOKED the price, so a discount paid
     * it and the Heart's rules, which are not statuses, never did.
     */
    id: 'soft-leash', name: 'Soft Leash', rarity: 'boss', icon: 'leash',
    desc: `Once each turn, when something makes one of your Tricks cost more ${TERMS.energy}, gain 4 ${TERMS.block} and draw 1.`,
    flavor: 'Braided cotton, gone soft with use. Whoever wore it was walked every day.',
    hooks: {
      onBoardEvent: leash, onCardDrawn: leash, onCardPlayed: leash,
    },
  },
  {
    /**
     * §53, Bathhouse Slippers: "The first temporary increase to a Trick's Nerve
     * cost each combat is ignored."
     *
     * PER TURN, not per combat, and that is a deliberate change of shape. Cost
     * hooks are pure reducers — they run during preview as well as during play
     * — so a once-per-COMBAT version has nowhere to record that it has been
     * spent: written in the reducer it spends itself on a hover, and written in
     * `onCardPlayed` it cannot tell a raised cost from a printed one, because by
     * then the reducer has already hidden the raise. The Observatory's Webbed
     * gets away with the two-hook split only because it RAISES, and a raise is
     * still visible to the hook that consumes it.
     *
     * "Your FIRST Trick each turn ignores a raise" needs no memory at all, and
     * it lands on exactly the rules §53 wrote it for: the Bathhouse's Flood and
     * the Grand Bath's Submerged both tax the first Trick of the turn specifically.
     * It answers the Ballroom's Well Hosted the same way.
     *
     * `ignoresCostRaise`, not `modifyCardCost`: Keepsakes price a Trick before
     * the statuses and enemy rules do, so as a reducer this only ever saw the
     * printed cost and did nothing at all.
     */
    id: 'bathhouse-slippers', name: 'Bathhouse Slippers', rarity: 'boss', icon: 'slippers',
    desc: `Your first Trick each turn ignores any increase to its ${TERMS.energy} cost.`,
    flavor: 'Enormous, towelling, and warm. Nobody has ever explained whose they are.',
    hooks: {
      ignoresCostRaise(h) { return h.e.seatPlayed(player(h)).length === 0; },
    },
  },
  {
    /* §54, Black Ribbon, sized for a boss slot. The Passages are a wing where
       things leave — Hidden, Passage, Elsewhere — and §60's lesson is that
       something out of sight is not gone. This is the player's half of that:
       the first thing to hide teaches you where everything else is. */
    id: 'black-ribbon', name: 'Black Ribbon', rarity: 'boss', icon: 'ribbon',
    desc: `Once each ${TERMS.combat}, when an enemy hides or leaves the battlefield, your Attack Tricks deal 3 more damage for the rest of the fight.`,
    flavor: 'Tied around a door handle at ankle height, by somebody small who meant to come back.',
    hooks: {
      onBoardEvent(h) {
        const ev = h.boardEvent || h.ev;
        if (!ev || ev.type !== 'status' || ev.amount <= 0) return;
        if (ev.id !== 'hidden' && ev.id !== 'passage') return;
        if (!ev.actor || ev.actor.side !== 'enemy') return;
        if (!once(h, 'ribbon')) return;
        mem(h).ribbon = 3;
        pop(h, 'ribbon');
      },
      modifyDamageDealt(amount, h) {
        if (h.attacker !== player(h) || h.card?.type !== 'attack') return amount;
        return amount + (mem(h).ribbon || 0);
      },
    },
  },
  {
    id: 'butlers-white-glove', name: "The Butler's White Glove", rarity: 'boss', icon: 'glove',
    desc: `Gain 1 extra ${TERMS.energy} every turn. You can no longer rest in a Safe Room.`,
    flavor: 'Spotless. He would like you to notice that it is spotless.',
    run: { noRestHeal: true },
    hooks: {
      onCombatStart(h) { lendNerve(h, 1); pop(h, 'serve'); },
      onCombatEnd(h) { returnNerve(h); },
    },
  },
  {
    id: 'governess-hand-bell', name: "The Governess's Hand Bell", rarity: 'boss', icon: 'handbell',
    desc: `Draw 2 extra ${TERMS.card}s every turn. Your hand holds 3 fewer.`,
    flavor: 'One ring means come here. Two means you are already late.',
    hooks: {
      modifyDraw(n, h) { return h.reason === 'turnStart' ? n + 2 : n; },
      modifyHandCap(n) { return Math.max(4, n - 3); },
      onTurnStart(h) { if (h.side === 'player' && h.turn === 1) pop(h, 'ring'); },
    },
  },
  {
    id: 'bedframe-splinter', name: 'Bedframe Splinter', rarity: 'boss', icon: 'splinter',
    desc: `Gain 2 Strength at the start of every ${TERMS.combat}. `
        + `Everything in the house is 15% harder to put down.`,
    flavor: 'You pulled it out of your palm. It grew back in your pocket.',
    run: { enemyHpMul: 1.15 },
    hooks: {
      onCombatStart(h) { h.e.applyStatus(player(h), 'strength', 2, { reason: 'relic' }); pop(h, 'grip'); },
    },
  },
  {
    id: 'lantern-of-the-lamplighter', name: "Lamplighter's Wick", rarity: 'boss', icon: 'wick',
    desc: `Your first ${TERMS.card} each turn costs 1 less. You start every `
        + `${TERMS.combat} with 5 fewer ${TERMS.hp}.`,
    flavor: 'The flame burns brighter when someone feels brave.',
    hooks: {
      onCombatStart(h) {
        // Never the thing that ends a run before a turn has been taken.
        const p = player(h);
        const cost = Math.min(5, Math.max(0, p.hp - 1));
        if (cost > 0) h.e.loseHp(p, cost, 'relic');
        pop(h, 'burn');
      },
      // Pure. Before you have played anything this turn EVERY Trick shows the
      // discount, and whichever one you play first is the one that gets it —
      // so the number on the card is never a lie.
      modifyCardCost(cost, h) {
        return (h.e.seatStats(player(h)).cardsPlayedThisTurn || 0) === 0 ? Math.max(0, cost - 1) : cost;
      },
      onCardPlayed(h) { if (h.e.seatPlayed(player(h)).length === 1) pop(h, 'light'); },
    },
  },

  // ── shop ──────────────────────────────────────────────────────────────────
  {
    id: 'mr-moths-ledger', name: "Mr. Moth's Ledger", rarity: 'shop', icon: 'ledger',
    desc: `Forgetting a ${TERMS.card} at ${TERMS.shop} never gets more expensive.`,
    flavor: 'Every column adds up. None of the columns say what they are for.',
    run: { flatRemoval: true },
  },
  {
    id: 'pocketful-of-buttons', name: 'Pocketful of Buttons', rarity: 'shop', icon: 'buttons',
    desc: `You find 25% more ${TERMS.gold}.`,
    flavor: 'Bone, brass, shell, one made of tooth. You stopped counting at forty.',
    run: { lostThingsMul: 1.25 },
  },
  {
    id: 'night-vendors-lantern', name: "Night Vendor's Lantern", rarity: 'shop', icon: 'lantern',
    desc: `${TERMS.shop} always has one Rare ${TERMS.card} on the table, and everything costs 10% less.`,
    flavor: 'He hangs it out when he wants company. He wants company most nights.',
    run: { shopRare: true, shopDiscount: 0.9 },
  },

  // ── event ─────────────────────────────────────────────────────────────────
  {
    id: 'bowl-with-your-name', name: 'Bowl With Your Name On It', rarity: 'event', icon: 'bowl',
    desc: `Recover 3 ${TERMS.hp} at the start of every ${TERMS.combat}.`,
    flavor: 'Ceramic. Chipped. Your handwriting, though you have never been here.',
    hooks: {
      onCombatStart(h) { h.e.heal(player(h), 3, 'relic'); pop(h, 'fed'); },
    },
  },
  {
    id: 'photograph-of-a-cat', name: 'Photograph of a Cat', rarity: 'event', icon: 'photo',
    desc: `Whenever you free a Companion or finish a Big Scare, gain 6 maximum ${TERMS.hp}.`,
    flavor: 'Fifty years old. She is sitting on the same stair she sits on now.',
    run: { maxHpOnMilestone: 6 },
  },
  {
    id: 'wall-scratchings', name: 'Wall Scratchings', rarity: 'event', icon: 'scratch',
    desc: `The first Attack you play each ${TERMS.combat} strikes a second time for 4.`,
    flavor: 'Four lines and a fifth across. Counting days, or counting us.',
    hooks: {
      onAttackDealt(h) {
        const t = h.target;
        if (!t || !t.alive) return;
        if (!once(h, 'echo')) return;
        h.e.dealDamage({ attacker: player(h), defender: t, amount: 4, kind: 'attack', cause: 'relic' });
        pop(h, 'echo');
      },
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Chip glyphs.  24x24 paths, stroke-drawn by the consumer.
// ─────────────────────────────────────────────────────────────────────────────
export const RELIC_SIGILS = {
  torch:      'M9 3h6l-1 7h3l-8 11 2-8H8Z',
  battery:    'M6 8h11v8H6Zm11 2h2v4h-2ZM9 10v4M13 10v4',
  knot:       'M5 12c4-6 10-6 14 0-4 6-10 6-14 0Zm7-4v8',
  mat:        'M3 9h18l-2 8H5Zm4 0v8m4-8v8m4-8v8',
  slipper:    'M4 15c0-3 2-5 6-5h5c3 0 5 1 5 3s-2 3-5 3H4Zm4-5V7',
  bell:       'M12 4a5 5 0 0 1 5 5v5l2 2H5l2-2V9a5 5 0 0 1 5-5Zm-2 14a2 2 0 0 0 4 0',
  ball:       'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-6 3c4 2 4 8 0 10m12-10c-4 2-4 8 0 10',
  jar:        'M8 4h8v3l2 3v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-3Zm2 9h1m3 2h1m-3-4h1',
  net:        'M14 4l6 6-6 2-2 6-6-6Zm-4 8 6-6',
  hand:       'M9 20V9a1.5 1.5 0 0 1 3 0V4.5a1.5 1.5 0 0 1 3 0V10l3 2v5a3 3 0 0 1-3 3Z',
  button:     'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-2 6h.01M14 10h.01M10 14h.01M14 14h.01',
  chalk:      'M6 18l3-12 5 2-3 12Zm-1 2h6',
  thermos:    'M9 3h6v3l1 2v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l1-2Zm-1 7h8',
  mouse:      'M6 16a5 4 0 0 1 10 0Zm11 0h3M6 12l-2-3m14 2 2-3M9 14h.01',
  monocle:    'M9 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0Zm0 0H4m10 5v4',
  nightlight: 'M15 4a7 7 0 1 0 5 9 6 6 0 0 1-5-9Z',
  quill:      'M5 19c6-1 10-5 14-14-8 1-13 5-14 14Zm3-3 8-8',
  ticket:     'M3 8h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4Zm6 0v10',
  key:        'M14 4a5 5 0 1 1-4 8l-6 6v3h3l1-2h2v-2h2l2-2a5 5 0 0 1 0-11Zm2 4h.01',
  knot2:      'M4 8c5-4 11-4 16 0-5 8-11 8-16 0Zm8 1v9',
  tin:        'M4 9h16v9H4Zm0 0 3-4h10l3 4M9 13h6',
  charm:      'M12 3l2.5 6H21l-5 4 2 7-6-4-6 4 2-7-5-4h6.5Z',
  bag:        'M6 8h12l1 12H5Zm3 0V6a3 3 0 0 1 6 0v2',
  watch:      'M12 6a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 3v4l3 2M10 3h4',
  quilt:      'M3 6h18v12H3Zm6 0v12m6-12v12M3 12h18',
  cage:       'M12 3l7 5v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8Zm-3 6v9m3-9v9m3-9v9',
  shadow:     'M7 20c-2-4 0-9 4-11 1 3 4 4 6 3 1 4-2 8-6 8Zm2-13a3 3 0 1 1 0-.01',
  collar:     'M4 10a8 5 0 0 0 16 0M12 15v3m0 3a2 2 0 1 1 0-.01M6 9l1-2m10 2-1-2',
  glove:      'M7 20V10a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1 3 0v5a1.5 1.5 0 0 1 3 0v3l1 2v5Z',
  handbell:   'M12 3v2m-4 4a4 4 0 0 1 8 0v6l2 3H6l2-3Zm2 14a2 2 0 0 0 4 0',
  splinter:   'M4 20 20 4l-3 9-4 1-2 4Z',
  wick:       'M12 3c3 4 1 6 0 8-2-2-3-4 0-8Zm-6 9h12l-1 8H7Z',
  ledger:     'M5 4h11l3 3v13H5Zm3 5h8M8 12h8M8 15h5',
  buttons:    'M8 8a4 4 0 1 1 0 .01M16 15a4 4 0 1 1 0 .01M7 8h.01M9 8h.01M15 15h.01M17 15h.01',
  lantern:    'M9 3h6M8 6h8l1 12H7Zm4-3v3m0 15v3M10 9v6m4-6v6',
  bowl:       'M4 11h16a8 8 0 0 1-16 0Zm4-3 1-2m6 2-1-2',
  photo:      'M4 5h16v14H4Zm3 11 4-5 3 3 2-2 3 4M8 9h.01',
  scratch:    'M6 4l3 16M11 4l1 16M16 5l2 15M4 12h16',
};
export const DEFAULT_SIGIL = 'M12 3l2.5 6H21l-5 4 2 7-6-4-6 4 2-7-5-4h6.5Z';
export function relicSigil(id) { return RELIC_SIGILS[relicById(id)?.icon || id] || DEFAULT_SIGIL; }

// ─────────────────────────────────────────────────────────────────────────────
// Lookups
// ─────────────────────────────────────────────────────────────────────────────
const BY_ID = new Map(RELICS.map(r => [r.id, r]));
export function relicById(id) { return BY_ID.get(id); }
export function allRelics() { return RELICS.slice(); }
export function relicsOfRarity(rarity) { return RELICS.filter(r => r.rarity === rarity); }

/** Rarities that can turn up as a random find. */
export const FINDABLE = ['common', 'uncommon', 'rare'];

/**
 * A live instance.  Shares `hooks` (pure functions) with the def but owns its
 * own `counter`, so two runs never trample each other.
 */
export function makeRelic(defOrId) {
  const def = typeof defOrId === 'string' ? BY_ID.get(defOrId) : defOrId;
  if (!def) return null;
  const inst = Object.create(def);
  inst.counter = def.counter ?? null;
  inst.acquiredAt = null;
  return inst;
}

const STARTERS = ['pocket-flashlight', 'spare-batteries', 'friendship-bracelet'];

/** Deterministic per Companion, so a Companion always feels like itself. */
export function starterKeepsake(companionSlug = 'marmalade') {
  const map = {
    marmalade: 'pocket-flashlight',
    bones: 'friendship-bracelet',
    pipkin: 'spare-batteries',
    taffy: 'pocket-flashlight',
    wink: 'spare-batteries',
  };
  return makeRelic(map[companionSlug] || STARTERS[0]);
}

/**
 * Roll a Keepsake the player does not already own.
 * @param {import('../core/rng.js').RNG} rng
 * @param {{rarity?:string, owned?:string[]|Set<string>, pool?:string[]}} opts
 */
export function rollKeepsake(rng, opts = {}) {
  const owned = opts.owned instanceof Set ? opts.owned : new Set(opts.owned || []);
  let pool = opts.pool
    ? opts.pool.map(id => BY_ID.get(id)).filter(Boolean)
    : RELICS.filter(r => (opts.rarity ? r.rarity === opts.rarity : FINDABLE.includes(r.rarity)));
  pool = pool.filter(r => !owned.has(r.id));
  if (!pool.length) {
    // fall back to any findable Keepsake still missing, then give up honestly
    pool = RELICS.filter(r => FINDABLE.includes(r.rarity) && !owned.has(r.id));
    if (!pool.length) return null;
  }
  return makeRelic(pool[rng.int(pool.length)]);
}

/** The usual reward-rarity ladder for a random (non-boss) Keepsake. */
export function rollKeepsakeRarity(rng, luck = 0) {
  const roll = rng.next() * 100 + luck * 2;
  if (roll > 92) return 'rare';
  if (roll > 62) return 'uncommon';
  return 'common';
}

/**
 * Aggregate the declarative `run` blocks.  One plain object, so the reward /
 * shop / rest / event scenes never have to know a Keepsake by name.
 */
export function relicRunFlags(list = []) {
  const f = {
    lostThingsMul: 1, luck: 0, restBonus: 0, shopDiscount: 1,
    revealUnknown: false, unlockEvents: false, flatRemoval: false,
    shopRare: false, noRestHeal: false, clueOnClear: false,
    enemyHpMul: 1, maxHpOnMilestone: 0,
  };
  for (const r of list) {
    const run = r?.run;
    if (!run) continue;
    if (run.lostThingsMul) f.lostThingsMul *= run.lostThingsMul;
    if (run.enemyHpMul) f.enemyHpMul *= run.enemyHpMul;
    if (run.shopDiscount) f.shopDiscount *= run.shopDiscount;
    if (run.luck) f.luck += run.luck;
    if (run.restBonus) f.restBonus += run.restBonus;
    if (run.maxHpOnMilestone) f.maxHpOnMilestone += run.maxHpOnMilestone;
    for (const k of ['revealUnknown', 'unlockEvents', 'flatRemoval', 'shopRare', 'noRestHeal', 'clueOnClear']) {
      if (run[k]) f[k] = true;
    }
  }
  return f;
}

export default { RELICS, relicById, makeRelic, rollKeepsake, relicRunFlags, relicSigil };

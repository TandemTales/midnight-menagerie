/**
 * Hook dispatch. OWNER: combat-engine.
 *
 * Statuses, relics, powers, summoned entities and board objects all expose the
 * same hook names (see schema.js StatusDef.hooks / RelicDef.hooks). This module
 * is the single place that decides WHO gets asked and IN WHAT ORDER — the answer
 * has to be identical every run or determinism is gone.
 *
 * ── Provider order (deterministic, always) ──────────────────────────────────
 *   1. relics                (engine.relics, array order)
 *   2. the relevant actor's statuses  (Map insertion order)
 *   3. the relevant actor's powers    (Map insertion order)
 *   4. the relevant SEAT's hand       (hand order) — see `handHooks` below
 *   5. board objects         (engine.objects, insertion order)
 *   6. engine.addHook(...)   registrations (insertion order)
 *
 * Scoped dispatch (`actorHooks`) only asks the one actor plus relics — used for
 * modifyDamageDealt (attacker), modifyDamageTaken (defender), modifyBlockGain,
 * onTurnStart/onTurnEnd. Global dispatch (`globalHooks`) asks every actor —
 * used for card events, deaths, shuffles, status application.
 *
 * Relics only apply to the player side. An enemy relic makes no sense and an
 * enemy inheriting the player's Keepsakes would be a bug factory.
 *
 * A KEEPSAKE BELONGS TO ONE KID. Scoped dispatch asks only the Keepsakes of the
 * seat it is about, and so do the global events about somebody's Tricks
 * (`OWN_TRICK_EVENTS`): "you play", "you Vanish". Until 2026-12-24 every seat's
 * Keepsakes answered for every Kid, so one Spare Batteries dealt the whole party
 * a card and one Lamplighter's Wick priced a friend's hand. Events about the
 * BOARD (a defeat, an enemy hiding) still reach every Kid's Keepsakes. A handler
 * runs as the seat that owns it, so `h.e.drawCards` draws for its owner.
 *
 * ── handHooks: a CARD that acts while it sits in your hand ──────────────────
 * A CardDef may declare `handHooks: { … }`, and those fire while the card is in
 * a seat's HAND. This exists because a card's `effect` is invoked at exactly one
 * place in the engine — inside `_playCard`, behind a `canPlay` that refuses
 * every `unplayable` card — so nine Status and Curse cards in data/neutral.js
 * printed rules ("At the end of your turn, lose 2 Courage", "When drawn, lose 1
 * Nerve") that had never once run. Six of them are handed out by real Curiosity
 * outcomes.
 *
 * `h.owner` is the CARD, not an actor, so a hand hook must name its actor
 * explicitly — `h.loseHp(h.player, n)`, not `h.loseHp(n)`. `h.player` is the
 * seat holding the card, tagged onto the provider the way relics tag theirs.
 * The hooks are read off the DEF, so a preview fork sees the same providers as
 * the real board.
 *
 * The names below are ordinary hook names and reach hand cards through the
 * normal dispatch, with ONE addition that could not:
 *
 *   onHeldTurnEnd(h)  your turn is ending and this card is STILL IN YOUR HAND.
 *                     `onTurnEnd` cannot serve: it is step 3 of `_endTurn` and
 *                     step 1 has already discarded the hand, so a card asking
 *                     "am I still held?" would always hear no. Dispatched from
 *                     `_closeSeatHand`, per seat, before the hand resolves.
 *
 * ── Hook names ──────────────────────────────────────────────────────────────
 * Void dispatch:
 *   onCombatStart(h)  onCombatEnd(h)
 *   onTurnStart(h)    onTurnEnd(h)          h.actor, h.turn, h.side
 *   onApply(h)        onRemove(h)           h.actor, h.id, h.delta
 *   onCardPlayed(h)   h.card, h.target, h.index
 *   onCardDrawn(h)    onCardDiscarded(h)    onCardExhausted(h)   h.card, h.reason
 *   onHeldTurnEnd(h)  h.actor, h.turn, h.side — hand cards only, see above
 *   onShuffle(h)      h.pile, h.count
 *   onAttacked(h)     h.attacker, h.defender, h.hpLoss, h.blocked, h.kind
 *   onDamaged(h)      same payload, fires for every damage kind
 *   onBlockGained(h)  h.actor, h.amount
 *   onHeal(h)         h.actor, h.amount
 *   onDeath(h)        h.actor, h.killerId
 *   onStatusApplied(h) h.actor, h.id, h.delta
 *   onCounterChanged(h) h.id, h.delta, h.value
 *   onIntentChosen(h) h.enemy, h.move
 *   onAttack(h)       an ENEMY finished a damaging move.  h.attacker, h.defender, h.hpLoss
 *   onAttackDealt(h)  the PLAYER finished resolving an Attack card. h.card, h.target
 *   onIncomingHit(h)  per individual hit against h.defender, BEFORE mitigation.
 *                     Mutable: set h.amount to change it, call h.prevent() to negate.
 *   onLethal(h)       a hit is about to reduce h.defender to 0 Courage.
 *                     Call h.prevent() to survive; set h.setHp(n) to survive at n.
 *   onDebuffIncoming(h) a debuff is about to land. h.id, h.stacks, h.actor.
 *                     Call h.prevent() to refuse it.
 *   onBoardEvent(h)   a generic broadcast: h.event, h.data
 *   onSnackUsed(h)    a Snack has just resolved. h.snack, h.snackId, h.target,
 *                     h.potency (the numbers actually applied), h.results.
 *   onEnemyPhaseEnd(h) every enemy has acted and the decay buckets have run, but
 *                     intents have NOT been redrawn yet. Arm ally buffs here so
 *                     the intent the player reads afterwards is the true number.
 *
 * EVERY hook payload also carries:
 *   h.e / h.engine   the engine        h.stacks   the provider's stack count
 *   h.owner          the actor/relic that owns the hook
 *   h.actor          alias of h.owner when the owner is an actor
 *   h.player         the player actor
 *   h.remove()       strip this status from its owner (self-consuming statuses)
 *   h.consume(n)     spend n stacks of this status
 *   h.block(a, n)    grant Guard without going through a card
 *   h.damage(t,n,o)  deal attack damage from the owner
 *   h.loseHp(a, n)   direct Courage loss — ignores Guard and every modifier
 *   h.heal(a, n)
 *   h.applyStatus(a, id, n, opts)   h.removeStatus(a, id)
 *   h.count(id, a)   h.has(id, a)    stack queries, default actor = the owner
 *   h.card           the card in play, when there is one
 *
 * This list is the CONTRACT. A status that needs something not on it must get it
 * added here — reaching for `h.something?.()` and hoping is what made Haunt deal
 * zero damage for an entire build (CONTRACTS.md rule 8). `assertApi()` below is
 * exported so a module can fail at load instead of at the moment it matters, and
 * in dev the payload is Proxy-guarded (combat/strict.js) so reading a field no
 * dispatch has ever carried — `isAttack`, `fromAttack` — throws on the spot.
 *
 * Value reducers (must return a number):
 *   modifyDamageDealt(amount, h)   h.attacker, h.defender, h.card, h.kind, h.stacks
 *   modifyDamageTaken(amount, h)   same
 *   modifyBlockGain(amount, h)     h.actor, h.source
 *   modifyCardCost(cost, h)        h.card
 *
 * Yes/no, Keepsakes only:
 *   ignoresCostRaise(h)            h.card. True: nothing may raise this Trick's
 *                                  price, whichever order the raises run in.
 *                                  Discounts still count. Pure, like a reducer.
 *
 *   modifyDraw(n, h)               h.reason
 *   modifyEnergyGain(n, h)
 *   modifyCounterGain(n, h)        h.id, h.owner
 *   modifyHandCap(n, h)
 *   modifySnackPotency(n, h)       h.snack, h.field ('heal'|'block'|'energy'|
 *                                  'damageAll'|'status'). Sacred-Bark shape.
 */

import { guardFactory, HOOK_SOFT_FIELDS } from './strict.js';

const NOOP_LIST = Object.freeze([]);

/** Global events that are about ONE Kid's Tricks: only that Kid's Keepsakes hear them. */
const OWN_TRICK_EVENTS = new Set([
  'onCardPlayed', 'onCardDrawn', 'onCardsDrawn', 'onCardDiscarded', 'onCardExhausted',
  'onShuffle', 'onSnackUsed',
]);

/**
 * A rule a KID installed about its OWN Tricks, Guard or draw (`hooks.add(name,
 * fn, { owner: seat })`) is asked about nobody else: not a friend, not an enemy.
 * Two Crinkles used to discount each other's Creases, and one Mossbit's "you
 * cannot gain Guard" stopped everybody's. Hooks about being HIT are not here on
 * purpose: Mossbit and Brambleboo answer for the friend they are covering.
 */
const OWN_SEAT_HOOKS = new Set([
  ...OWN_TRICK_EVENTS, 'modifyCardCost', 'playsFree', 'vetoPlay', 'modifyBlockGain',
  'modifyDamageDealt', 'modifyDraw', 'modifyEnergyGain', 'modifyHandCap', 'modifySnackPotency',
]);

/**
 * Every key `_payload()` promises. Kept next to the builder so the two cannot
 * drift, and exported so `assertApi()` can be called at module load by anything
 * that writes hooks (CONTRACTS.md rule 8: "fail at boot, not at the moment it
 * matters").
 */
export const HOOK_PAYLOAD_API = Object.freeze([
  'e', 'engine', 'owner', 'actor', 'player', 'stacks',
  'remove', 'consume', 'block', 'damage', 'loseHp', 'heal',
  'applyStatus', 'removeStatus', 'count', 'has',
]);

/**
 * Throw if `obj` is missing any of `names`. Use it at module load rather than
 * guarding each call with `?.` — a missing method should be a loud TypeError in
 * a test, never a silent no-op in someone's run.
 */
export function assertApi(obj, names, label = 'api') {
  const missing = names.filter(n => typeof obj?.[n] !== 'function' && obj?.[n] === undefined);
  if (missing.length) throw new TypeError(`[${label}] missing: ${missing.join(', ')}`);
  return obj;
}

/**
 * The preview copy whose hook is running right now, or null.
 *
 * A Companion's hooks are closures made once, on the real fight, and a preview
 * runs the same functions. Without this they wrote to the real fight: until
 * 2026-12-24, HOVERING over a Crinkle Trick that Vanishes paid you its Paper.
 * `trackerCtx` asks here and answers with the copy.
 */
let FORK = null;
export function dispatchingFork() { return FORK; }

export class Hooks {
  constructor(engine) {
    this.e = engine;
    /** @type {{name:string, fn:Function, owner:any, source:string, id:string}[]} */
    this.extra = [];
    this._uid = 0;
    // Dev seam guard. A hook reading a field its OWN dispatch does not carry is
    // legal and gets undefined (`if (h.card)`); a field no dispatch has ever
    // carried throws. `isAttack`, `fromAttack` and `slowDissipation` were all
    // that second thing, and all three silently broke a Marmalade mechanic.
    this._guard = guardFactory(engine && engine.strictCtx, HOOK_SOFT_FIELDS);
  }

  /** Register an ad-hoc hook (used by cards that install one-combat behaviour). */
  add(name, fn, opts = {}) {
    const rec = {
      name, fn,
      owner: opts.owner ?? null,
      source: opts.source ?? 'effect',
      id: opts.id ?? `hook${++this._uid}`,
      once: !!opts.once,
    };
    this.extra.push(rec);
    return () => this.remove(rec.id);
  }

  remove(id) {
    const i = this.extra.findIndex(r => r.id === id);
    if (i >= 0) this.extra.splice(i, 1);
  }

  removeByOwner(owner) {
    for (let i = this.extra.length - 1; i >= 0; i--) {
      if (this.extra[i].owner === owner) this.extra.splice(i, 1);
    }
  }

  // ── provider collection ───────────────────────────────────────────────────

  _relicProviders(name, out, only = null) {
    // One seat's Keepsakes, or every seat's, each tagged with the seat that owns
    // it. Without the tag a teammate's Keepsake would fire against seat 0 —
    // `_payload` reads `seat` to answer `h.player` correctly.
    for (const pl of this.e.players) {
      if (only && pl !== only) continue;
      for (const r of (pl.relics || [])) {
        const fn = r?.hooks?.[name];
        if (fn) out.push({ fn, owner: r, seat: pl, source: 'relic', stacks: r.counter ?? 0, id: r.id });
      }
    }
  }

  _actorProviders(actor, name, out) {
    if (!actor) return;
    for (const [id, stacks] of actor.statuses) {
      if (stacks === 0) continue;
      const def = this.e.statusDef(id);
      const fn = def?.hooks?.[name];
      if (fn) out.push({ fn, owner: actor, source: 'status', stacks, id, def });
    }
    for (const [id, power] of actor.powers) {
      const fn = power?.hooks?.[name];
      if (fn) out.push({ fn, owner: actor, source: 'power', stacks: power.stacks ?? 1, id, def: power });
    }
  }

  _objectProviders(name, out) {
    for (const o of this.e.objects) {
      const fn = o?.hooks?.[name];
      if (fn) out.push({ fn, owner: o, source: 'object', stacks: o.stacks ?? 1, id: o.id });
    }
  }

  _extraProviders(name, out, about = null) {
    const own = OWN_SEAT_HOOKS.has(name);
    for (const r of this.extra) {
      // By id: a preview fork shares these records but has its own seats.
      if (own && r.owner?.side === 'player' && about && r.owner.id !== about.id) continue;
      if (r.name === name) out.push({ fn: r.fn, owner: r.owner, source: r.source, stacks: 1, id: r.id, rec: r });
    }
  }

  /**
   * Cards sitting in one seat's HAND.
   *
   * `seat` is tagged onto every record the way `_relicProviders` tags its own:
   * `_payload` reads it to answer `h.player`, and a card — unlike a status —
   * has no `.side` of its own to fall back on, so without the tag every hand
   * hook in a party would answer with seat 0.
   */
  _handProviders(pl, name, out) {
    const hand = pl && pl.piles && pl.piles.hand;
    if (!hand) return;
    for (const card of hand) {
      const fn = card && card.def && card.def.handHooks && card.def.handHooks[name];
      if (fn) out.push({ fn, owner: card, seat: pl, source: 'hand', stacks: 1, id: card.id, def: card.def });
    }
  }

  /** Just the hand — for dispatch sites that are about held cards and nothing else. */
  handHooks(pl, name) {
    const out = [];
    this._handProviders(pl, name, out);
    return out;
  }

  /** One Kid's Keepsakes and nothing else. */
  relicHooks(pl, name) {
    const out = [];
    if (pl) this._relicProviders(name, out, pl);
    return out;
  }

  /** This Kid's relics (player side only) + this actor's statuses/powers/hand + objects + extras. */
  actorHooks(actor, name) {
    const out = [];
    if (actor && actor.side === 'player') this._relicProviders(name, out, actor);
    this._actorProviders(actor, name, out);
    this._handProviders(actor, name, out);
    this._objectProviders(name, out);
    this._extraProviders(name, out, actor);
    return out;
  }

  /** Everybody, in slot order. */
  globalHooks(name) {
    const out = [];
    this._relicProviders(name, out, OWN_TRICK_EVENTS.has(name) ? this.e.current : null);
    // Every seat, in seat order. Dispatch order is the reason this is a loop
    // and not just seat 0: hook order has to be deterministic across a party
    // or two clients replaying the same seed diverge.
    for (const pl of this.e.players) { this._actorProviders(pl, name, out); this._handProviders(pl, name, out); }
    for (const a of this.e.allies) this._actorProviders(a, name, out);
    for (const en of this.e.enemies) this._actorProviders(en, name, out);
    this._objectProviders(name, out);
    this._extraProviders(name, out, this.e.current);
    return out;
  }

  // ── dispatch ──────────────────────────────────────────────────────────────

  /** Run one provider, known to be running on this fight if it is a preview copy. */
  _call(p, args) {
    const prev = FORK;
    FORK = this.e.isPreview ? this.e : null;
    try { return p.fn(...args); } finally { FORK = prev; }
  }

  /** Fire-and-forget. `providers` defaults to global. */
  dispatch(name, payload = {}, providers = null) {
    const list = providers || this.globalHooks(name);
    if (list === NOOP_LIST || list.length === 0) return;
    for (const p of list) {
      // As its owner: a Keepsake that draws or reads Nerve means its own Kid's,
      // whoever happened to be acting when the event went off.
      if (p.seat) this.e._asSeat(p.seat, () => this._call(p, [this._payload(p, payload)]));
      else this._call(p, [this._payload(p, payload)]);
      if (p.rec?.once) this.remove(p.id);
    }
  }

  /** Build the shared hook payload. Kept in one place so every hook gets the same tools. */
  _payload(p, payload) {
    const e = this.e;
    const owner = p.owner;
    return this._guard({
      ...payload,
      e, engine: e,
      stacks: p.stacks, owner, hookId: p.id, source: p.source, def: p.def,
      actor: payload.actor ?? (owner && owner.statuses ? owner : undefined),
      remove: () => {
        if (p.source === 'status' && owner && owner.statuses) e.removeStatus(owner, p.id, 'consumed');
        else if (p.source === 'effect') e.hooks.remove(p.id);
      },
      consume: (n = 1) => {
        if (p.source === 'status' && owner && owner.statuses) e.applyStatus(owner, p.id, -n, { reason: 'consumed', ignoreCharm: true });
      },
      block: (a, n) => e.gainBlock(a || owner, n, { fromCard: false, reason: p.id }),
      damage: (target, n, opts) => e.dealDamage({ attacker: owner, defender: target, amount: n, kind: 'attack', ...(opts || {}) }),

      // Statuses legitimately need to move Courage and stacks around. Haunt is
      // the whole reason these are here: it called `loseHp` on a payload that
      // did not have it and the optional chain ate the damage silently.
      // The seat this hook belongs to. A status on a Kid answers with that Kid;
      // anything else (a relic, an enemy status) answers with the seat currently
      // acting. Handing back seat 0 unconditionally is how a teammate Regen
      // would have healed the host instead.
      player: p.seat || ((owner && owner.side === "player") ? owner : e.current),
      loseHp: (a, n) => e.loseHp(a || owner, n, p.id),
      heal: (a, n) => e.heal(a || owner, n, p.id),
      applyStatus: (a, id, n, opts) => e.applyStatus(a || owner, id, n, { reason: p.id, ...(opts || {}) }),
      removeStatus: (a, id) => e.removeStatus(a || owner, id, p.id),
      count: (id, a) => ((a || owner) && (a || owner).status ? (a || owner).status(id) : 0),
      has: (id, a) => ((a || owner) && (a || owner).hasStatus ? (a || owner).hasStatus(id) : false),
    }, 'hook payload (' + p.source + ':' + p.id + ')');
  }

  /** Chain a number through every modifier. Always returns a finite number. */
  reduce(name, value, payload = {}, providers = null) {
    const list = providers || this.globalHooks(name);
    let v = value;
    for (const p of list) {
      const next = this._call(p, [v, this._payload(p, payload)]);
      if (typeof next === 'number' && Number.isFinite(next)) v = next;
    }
    return v;
  }

  /** True if any provider answers truthy — used for veto-style hooks. */
  any(name, payload = {}, providers = null) {
    const list = providers || this.globalHooks(name);
    for (const p of list) {
      if (this._call(p, [this._payload(p, payload)])) return true;
    }
    return false;
  }

  /**
   * `any`, but the first refuser's ANSWER comes back instead of `true`.
   *
   * A veto that returns a string gets to say why, and the one caller
   * (`canPlay`) prints it. Returning `true` still works and still lands on the
   * generic sentence — "Something is stopping you" is the right thing to say
   * about a mystery and the wrong thing to say about Lost Mitten, which knows
   * exactly what it is doing and can tell you.
   */
  veto(name, payload = {}, providers = null) {
    const list = providers || this.globalHooks(name);
    for (const p of list) {
      const answer = this._call(p, [this._payload(p, payload)]);
      if (answer) return answer;
    }
    return null;
  }

  /** Snapshot for engine cloning — extras hold live fn refs so we copy the list. */
  snapshot() { return this.extra.slice(); }
  restore(list) { this.extra = list.slice(); }
}

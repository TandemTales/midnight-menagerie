/**
 * The Grand Bath — Bathhouse boss. OWNER: enemies.
 * Source of truth: docs/design/regions/14-bathhouse.md §17–§34, §44–§50.
 *
 * "She is not presented as a drowned corpse. Her visual design should remain
 * spectral and storybook rather than horrific." Her philosophy is §17's:
 *
 *     You may leave when you are calm enough to know what is good for you.
 *
 * "That is the problem. She appoints herself the one who decides when that is."
 *
 * ── TWO PHASES, TWO METERS, AND NEITHER HAS A CORRECT SETTING ───────────────
 *
 * Phase one is WEATHER on the region's own three-state cycle, announced a full
 * turn ahead (§22), with a Drain the player can break to cancel it. Phase two
 * replaces Weather with WATER LEVEL and gives the player two valves — one that
 * raises it and one that lowers it.
 *
 * §31 is explicit that there is "deliberately no universally best Water Level",
 * and the numbers below are what make that true rather than a claim:
 *
 *   0  Drained    she takes 15% more — and Claw Foot Stamp hits for 18 instead of 15
 *   1  Ankle      nothing
 *   2  Waist      BOTH sides gain 2 more Guard — and Tidal Sweep hits for 13
 *   3  Submerged  she gains 7 Guard a turn and your first Trick costs 1 more —
 *                 but Undertow and Tidal Sweep both get weaker
 *
 * A damage deck wants 0 and has to survive Claw Foot Stamp there. A Guard deck wants 2
 * and is feeding her Guard to get it. Nobody wants 3 except the player who has
 * worked out that 3 is where her two multi-hit attacks stop hurting.
 *
 * ── CALM IS NOT A METER YOU KEEP AT ZERO ────────────────────────────────────
 *
 * §26 says so in as many words: "The player is not expected to keep Calm at
 * zero. Sometimes a setup turn that gives the Grand Bath Calm is strategically
 * correct. The mechanic asks whether the player can TOLERATE the future
 * consequence." A turn spent breaking a valve is a turn she reads as
 * cooperation, and that is the trade the fight is about.
 */

import { Intent } from '../schema.js';
/** The pool 240 and 90 were authored against. See checkPhase(). */
const BASE_HP = 425;
import {
  mem, cnt, setCnt, addCnt, allies, board, cyc, hitPlayer, hauntBase, bossDmg, flag,
  isAlive, field, lastMove, phaseAt,
} from '../enemies/_lib.js';
import {
  weather, prepareWeather, openWeather, soak, wx, announceWeather,
} from '../enemies/bathhouse.js';

const REGION = 'bathhouse';

const LEVELS = ['Drained', 'Ankle Deep', 'Waist Deep', 'Submerged'];

/* ══ the battlefield objects ════════════════════════════════════════════════ */

/**
 * §23's Drain and §29's two Valves. All three are real actors with real
 * Integrity, because all three are things the player spends a turn's damage on
 * instead of spending it on the boss — which is the decision §26 is about.
 *
 * `onDeath` writes a plain flag into the Grand Bath's mem and nothing else. `mem`
 * is JSON round-tripped, so a function stored there comes back null.
 */
function fixture(id, name, hp, lore, tell, flagKey, guarded) {
  return {
    id, name, region: REGION, tier: 'boss', role: 'bossPart', summonOnly: true,
    hp: [hp, hp],
    silhouette: id,
    palette: ['#7d8a91', '#b9c6cc', '#171d21'],
    shape: { body: 'squat', limbs: 0, eyes: 0 },
    scale: 0.4,
    lore,
    /* §23: "The Drain cannot be attacked during the turn immediately after
       repairing. This prevents constant Weather cancellation." The cooldown was
       a number the Grand Bath wrote and nothing read until this. */
    isTargetable: guarded ? (c) => {
      const matron = allies(c).find(a => a.defId === 'grand-bath' && isAlive(a));
      return !(matron && (matron.mem || {}).drainCooldown > 0);
    } : undefined,
    onDeath(c) {
      const matron = allies(c).find(a => a.defId === 'grand-bath' && isAlive(a));
      if (!matron) return;
      const m = (matron.mem ||= {});
      m[flagKey] = (m[flagKey] || 0) + 1;
    },
    moves: { hold: { id: 'hold', name: 'Fitted', intent: Intent.SLEEP, tell, effect() {} } },
    nextMove: () => 'hold',
    hauntScaling(level) { return hauntBase(level, 'boss'); },
  };
}

export const bathDrain = fixture('bath-drain', 'The Plughole', 18,
  'The brass plughole at the bottom of the tub. Everything in the room is running toward it.',
  'Break it and the Weather cancels for a turn.', 'drainBroken', true);

export const drainValve = fixture('drain-valve', 'Drain Valve', 14,
  'A wheel valve, painted blue, seized with lime.',
  'Break it and the water drops a level.', 'valveDown');

export const intakeValve = fixture('intake-valve', 'Intake Valve', 14,
  'A wheel valve, painted red, and warm to the touch.',
  'Break it and the water rises a level.', 'valveUp');

/* ══ the Grand Bath ═════════════════════════════════════════════════════════════ */
export const grandBath = {
  id: 'grand-bath',
  name: 'The Grand Bath',
  region: REGION,
  tier: 'boss',
  role: 'boss',
  hp: [425, 425],
  silhouette: 'matron',
  palette: ['#3d5560', '#9fc0cc', '#0d1417'],
  shape: { body: 'tall-thin', limbs: 2, eyes: 2 },
  /* 1.55 and not 1.7. At 1.7 beside the Drain her name plate and Courage bar
     sat behind the card hand — the screenshot showed her name and about a
     third of the bar. A boss whose Courage cannot be read is a boss whose
     phase thresholds are invisible. */
  scale: 1.55,
  lore: 'A huge claw foot bath, brimming with water that should not be there. The tub never moves. The water rises, the taps turn themselves, towels lift off the rail, steam stands up in shapes, and now and then a hand comes up through the surface.',

  onSpawn(c) {
    const m = mem(c);
    m.phase = 1;
    m.phaseStart = 0;
    m.drainBroken = 0;
    m.valveUp = 0;
    m.valveDown = 0;
    m.drainCooldown = 0;
    setCnt(c, 'calm', 0);
    setCnt(c, 'water', 1);
    field(c).weather = 'rain';
    c.applyStatus(c.player, 'weather-rain', 1, { fresh: true });
    c.summon('bath-drain');
    announceGrandBath(c);
  },

  /**
   * §25's Calm, settled HERE rather than at `onPlayerTurnEnd`.
   *
   * Calm 3 adds 2 to her attacks and Calm 4 replaces her whole next move, and
   * both of those are things the player has already been shown by the time the
   * enemy phase starts. Resolved at the end of the player's turn, Calm 4 rerouted
   * a committed Towel Snap into a heal — `tests/enemies/audit.py` scored it as
   * "promised 10 got 0" thirty-three times. Measured at the top of the turn, the
   * meter, the move and the number all agree.
   */
  onPlayerTurnStart(c) {
    const m = mem(c);
    const before = m.hpAtStart;
    const toHer = (before ?? c.self.hp) - c.self.hp;
    if (before != null) {
      if (toHer >= flag(c, 'calmBreak', 18)) addCnt(c, 'calm', -1, 4, 0);
      else if (toHer < 8) addCnt(c, 'calm', 1, 4, 0);
    }
    m.hpAtStart = c.self.hp;
    if (m.drainCooldown) m.drainCooldown -= 1;
    /* §25: "At 4, the next move becomes There, Much Better." Settled into a
       flag so the line-cut is committed with everything else. */
    m.soothe = cnt(c, 'calm') >= 4 ? 1 : 0;
    checkPhase(c);
    if (m.phase === 1) openBathWeather(c);
    else openWater(c);
    announceGrandBath(c);
  },

  onAllyDeath(c) {
    /* §23 and §29 both want the effect the MOMENT the fixture goes, and both
       are player-driven: the intent that changes is one the player just changed
       on purpose. */
    consumeFixtures(c);
    announceGrandBath(c);
  },

  onTurnStart(c) {
    soak(c);
    /* §21 Flood and §28 Submerged, the two states that hand her Guard. */
    if (mem(c).phase === 1 && weather(c) === 'flood' && !mem(c).drainage) c.block(c.self, 6);
    if (mem(c).phase >= 2 && cnt(c, 'water') >= 3) c.block(c.self, 7);
    /* §25: "Gain 4 Guard at the start of the enemy turn" at 2 Calm or more. */
    if (cnt(c, 'calm') >= 2) c.block(c.self, 4);
  },

  moves: {
    /* ── phase one (§24) ─────────────────────────────────────────────────── */
    'towel-snap': {
      id: 'towel-snap', name: 'Towel Snap', intent: Intent.ATTACK, damage: 12, hits: 1,
      damageFn: (c) => single(c, 12),
      tell: 'A wet towel lashes off the rail, very fast, exactly where it was aimed.',
      effect(c) { hitPlayer(c, single(c, 12)); },
    },
    'run-the-bath': {
      id: 'run-the-bath', name: 'Run the Bath', intent: Intent.DEFEND_BUFF, block: 7,
      tell: 'The taps turn themselves on and let it run.',
      effect(c) { c.block(c.self, 7); prepareBathWeather(c, 'rain'); },
    },
    'turn-the-hot-tap': {
      id: 'turn-the-hot-tap', name: 'Turn the Hot Tap', intent: Intent.ATTACK, damage: 6, hits: 1,
      damageFn: (c) => single(c, 6),
      tell: 'The room begins to fill with white.',
      effect(c) { hitPlayer(c, single(c, 6)); prepareBathWeather(c, 'steam'); },
    },
    'stop-splashing': {
      id: 'stop-splashing', name: 'Slop Over the Rim', intent: Intent.ATTACK, damage: 5, hits: 2,
      /* §24's rider is on the SECOND hit only, and an intent is `damage x hits`.
         The Kitchens made this call first for Cutlery Devil: a printed number
         that is true beats a design nicety that is not, so the +4 is spread
         across both hits rather than hidden in one of them. */
      damageFn: (c) => mx(c, 5 + (c.has('wet', c.player) ? 2 : 0)),
      tell: 'Twice over the rim, and harder if you are already dripping.',
      effect(c) { hitPlayer(c, mx(c, 5 + (c.has('wet', c.player) ? 2 : 0)), 2); },
    },
    'fill-it-higher': {
      id: 'fill-it-higher', name: 'Fill It Higher', intent: Intent.DEFEND_BUFF, block: 9,
      tell: 'It does not think you have had enough yet.',
      effect(c) { c.block(c.self, 9); prepareBathWeather(c, 'flood'); },
    },
    'there-much-better': {
      id: 'there-much-better', name: 'Steam Settles', intent: Intent.DEFEND_BUFF, block: 12,
      tell: 'The steam settles over the water, and so, it decides, have you.',
      effect(c) {
        c.heal(c.self, 12);
        c.block(c.self, 12);
        setCnt(c, 'calm', 1);
        mem(c).soothe = 0;
        announceGrandBath(c);
      },
    },

    /* ── the transition (§27) ────────────────────────────────────────────── */
    'this-bath-is-not-finished': {
      id: 'this-bath-is-not-finished', name: 'This Bath Is Not Finished', intent: Intent.BUFF,
      tell: 'The floor gives way beneath the bath.',
      effect(c) {
        setCnt(c, 'calm', 0);
        field(c).pendingWeather = null;
        field(c).weather = 'clear';
        for (const id of ['weather-rain', 'weather-steam', 'weather-flood',
          'weather-downpour', 'weather-drain']) c.removeStatus(c.player, id);
        for (const a of board(c)) {
          if (a && a.alive && String(a.defId || '').startsWith('bath-drain')) c.despawn(a);
        }
        setCnt(c, 'water', 1);
        waistDeep(c);
        c.summon('drain-valve');
        c.summon('intake-valve');
        c.say('The room below is much larger than the room above.', 'warn');
        announceGrandBath(c);
      },
    },

    /* ── phase two (§30) ─────────────────────────────────────────────────── */
    'bath-key': {
      id: 'bath-key', name: 'Claw Foot Stamp', intent: Intent.ATTACK_BIG, damage: 15, hits: 1,
      damageFn: (c) => mx(c, cnt(c, 'water') === 0 ? 18 : 15),
      tell: 'One cast iron claw foot lifts, and comes down.',
      effect(c) { hitPlayer(c, mx(c, cnt(c, 'water') === 0 ? 18 : 15)); },
    },
    undertow: {
      id: 'undertow', name: 'Undertow', intent: Intent.ATTACK, damage: 6, hits: 2,
      damageFn: (c) => mx(c, cnt(c, 'water') >= 3 ? 5 : 6),
      tell: 'Something takes your feet out from under you twice.',
      effect(c) { hitPlayer(c, mx(c, cnt(c, 'water') >= 3 ? 5 : 6), 2); },
    },
    'fill-the-room': {
      id: 'fill-the-room', name: 'Fill the Room', intent: Intent.DEFEND_BUFF, block: 7,
      tell: 'A tap you cannot see opens all the way.',
      effect(c) { c.block(c.self, 7); raiseWater(c, 1); },
    },
    'pull-the-plug': {
      id: 'pull-the-plug', name: 'Pull the Plug', intent: Intent.DEFEND_BUFF, block: 0,
      tell: 'It lets some of it go, and takes some of it back.',
      effect(c) {
        /* §34: "Her healing from Pull the Plug is disabled" in the last phase. */
        if (mem(c).phase < 3) c.heal(c.self, 6);
        lowerWater(c, 1);
      },
    },
    'tidal-sweep': {
      id: 'tidal-sweep', name: 'Tidal Sweep', intent: Intent.ATTACK, damage: 10, hits: 1,
      damageFn: (c) => mx(c, tidal(c)),
      tell: 'The whole room leans.',
      effect(c) {
        hitPlayer(c, mx(c, tidal(c)));
        if (cnt(c, 'water') >= 3) c.block(c.self, 8);
      },
    },

    /* ── the final escalation (§34) ──────────────────────────────────────── */
    'enough-bathing': {
      id: 'enough-bathing', name: 'Last of the Water', intent: Intent.BUFF,
      tell: 'It stops pretending this was ever about getting you clean.',
      effect(c) {
        c.say('Every valve you turn costs it now, and nothing it does heals it.', 'good');
        announceGrandBath(c);
      },
    },
  },

  /**
   * §24, §30 and §34's sequences. PURE — the engine re-calls this to re-render
   * dynamic intents, so the step is derived from the history and offset by
   * where the current phase began, never incremented here.
   */
  nextMove: (c) => {
    const m = mem(c);
    if (m.pendingTransition) return m.pendingTransition;
    /* §25's line-cut, from the flag settled at turn start — see the note there. */
    if (m.soothe) return 'there-much-better';
    const step = (c.history || []).length - (m.phaseStart || 0);
    if (m.phase >= 2) {
      return cyc(['fill-the-room', 'bath-key', 'undertow', 'pull-the-plug', 'tidal-sweep'], step);
    }
    return cyc(['run-the-bath', 'towel-snap', 'turn-the-hot-tap', 'stop-splashing',
      'fill-it-higher', 'towel-snap'], step);
  },

  onTurnEnd(c) {
    if (mem(c).pendingTransition) mem(c).pendingTransition = null;
    announceGrandBath(c);
  },

  hauntScaling(level) {
    const h = hauntBase(level, 'boss');
    if (level >= 1) h.notes.push('Courage +6%.');
    if (level >= 10) {
      h.flags.calmBreak = 24;
      h.notes.push('Haunt 10: it takes 24 damage in a turn to knock a Calm off it, not 18.');
    }
    return h;
  },
};

/* ══ the machinery ══════════════════════════════════════════════════════════ */

/** §19: "The Grand Bath's SINGLE HIT attacks deal 2 less" while it is raining. */
/**
 * `wx` plus the Grand Bath's own Haunt rider.
 *
 * `bossDmg` is the whole of boss Haunt scaling above the flat +6% Courage:
 * +1 damage a hit every third level, deliberately per-hit so a multi-hit
 * finisher scales with its own shape. `_lib.js` states the contract — "Bosses
 * must apply this in BOTH their `damageFn` and their `effect`, or the intent
 * stops telling the truth" — and this boss applied it in NEITHER, so its own
 * Haunt notes promised a number it never delivered. Added here, in the one
 * helper both halves already share, because two expressions that must agree
 * will eventually not. `tests/boss-haunt/check.py` is the gate.
 *
 * It cannot go into `wx` itself: that is the Bathhouse's shared Weather
 * multiplier and every ordinary enemy in the wing reads it, none of which is
 * a boss.
 */
function mx(c, base) { return wx(c, base) + bossDmg(c); }

function single(c, base) {
  const w = weather(c);
  return mx(c, Math.max(1, base - (w === 'rain' ? 2 : 0)));
}

/** §30's Tidal Sweep, whose whole point is that it is worst in the middle. */
function tidal(c) {
  const l = cnt(c, 'water');
  return l === 2 ? 13 : l >= 3 ? 8 : 10;
}

/** §22: every change is announced one action ahead, and lands at turn start. */
function prepareBathWeather(c, next) {
  prepareWeather(c, next, `It is preparing ${next}.`);
  announceGrandBath(c);
}

/**
 * §23's Drainage. "When the Drain is destroyed, the current Weather immediately
 * becomes Drainage until the end of the next player turn... At the end of
 * Drainage, the Drain repairs at full Integrity and the previously scheduled
 * Weather becomes active."
 */
function openBathWeather(c) {
  const m = mem(c);
  if (m.drainage) {
    m.drainage = 0;
    m.drainCooldown = 1;                       // §23: no attacking it the turn it repairs
    c.summon('bath-drain');
    c.say('The plughole seats itself again.', 'warn');
    if (m.heldWeather) { field(c).pendingWeather = m.heldWeather; m.heldWeather = null; }
  }
  openWeather(c);
}

function consumeFixtures(c) {
  const m = mem(c);
  if (m.drainBroken) {
    m.drainBroken = 0;
    m.drainage = 1;
    /* Hold whatever was scheduled; §23 gives it back when the Drain repairs. */
    m.heldWeather = field(c).pendingWeather || null;
    field(c).pendingWeather = null;
    field(c).weather = 'clear';
    for (const id of ['weather-rain', 'weather-steam', 'weather-flood',
      'weather-downpour', 'weather-drain']) c.removeStatus(c.player, id);
    c.removeStatus(c.player, 'wet');
    c.removeStatus(c.self, 'wet');
    c.say('The plughole goes. Everything runs out of the room for a turn.', 'good');
  }
  if (m.valveDown) { m.valveDown = 0; lowerWater(c, 1, true); }
  if (m.valveUp) { m.valveUp = 0; raiseWater(c, 1, true); }
}

/**
 * §32's Overflowing and §33's Empty Pipes, plus §34's tax.
 *
 * "Forcing a resource beyond its legal boundary creates a small advantage" is
 * §33's own summary, and it is why the boundaries are worth reaching: keeping
 * the room full and letting her waste Fill the Room is a real plan.
 */
function raiseWater(c, n, byPlayer) {
  if (cnt(c, 'water') >= 3) {
    c.loseHp(c.self, 8);
    repairValves(c);
    c.applyStatus(c.player, 'wet', 1, { fresh: true });
    c.say('It overflows. Every valve in the room reseats itself.', 'good');
    if (mem(c).phase >= 3) c.loseHp(c.self, 4);
  } else {
    addCnt(c, 'water', n, 3, 0);
  }
  waistDeep(c);
  if (byPlayer && mem(c).phase >= 3) c.loseHp(c.self, 4);
  announceGrandBath(c);
}

function lowerWater(c, n, byPlayer) {
  if (cnt(c, 'water') <= 0) {
    c.loseHp(c.self, 6);
    c.block(c.self, 8);
    c.say('The pipes run dry and knock. It costs the bath.', 'good');
    if (mem(c).phase >= 3) c.loseHp(c.self, 4);
  } else {
    addCnt(c, 'water', -n, 3, 0);
  }
  waistDeep(c);
  if (byPlayer && mem(c).phase >= 3) c.loseHp(c.self, 4);
  announceGrandBath(c);
}

/**
 * §28 Level 2: "BOTH SIDES gain 2 additional Guard whenever they gain Guard."
 *
 * The Water Bucket's High Water in the roster is the same idea at a different
 * number, so this reuses that status rather than adding a near-duplicate — the
 * player learns "high water means everyone Guards harder" once.
 */
function waistDeep(c) {
  const on = cnt(c, 'water') === 2 && mem(c).phase >= 2;
  for (const who of [c.player, c.self]) {
    if (on) c.applyStatus(who, 'high-water', 1);
    else c.removeStatus(who, 'high-water');
  }
}

/** §29: "Both repair after two enemy turns." */
function openWater(c) {
  const m = mem(c);
  m.valveTimer = (m.valveTimer || 0) + 1;
  if (m.valveTimer >= 2) { m.valveTimer = 0; repairValves(c); }
}

function repairValves(c) {
  for (const id of ['drain-valve', 'intake-valve']) {
    if (!board(c).some(a => a && a.alive && a.defId === id)) c.summon(id);
  }
}

/** §28's bands. Level 0 is the damage window; level 2 helps both sides. */
function damageTakenMulFor(c) { return cnt(c, 'water') === 0 && mem(c).phase >= 2 ? 1.15 : 1; }
grandBath.damageTakenMul = damageTakenMulFor;

/**
 * §27 and §34.
 *
 * THRESHOLDS SCALE WITH THE POOL, and they did not until 2026-09-02.
 * 240 and 90 are authored against her chapter's 425 Courage and were compared
 * against `hp` raw, so any multiplier on her pool moved the SHARE of the fight
 * each phase covers. Two consequences, one measured and one latent:
 *
 *   - Measured: a per-region Courage correction took her to 595 and the fight
 *     became UNWINNABLE - `tests/run/run.py` reported her twice at 595/595,
 *     full health after 200 turns, because phase one now needed 355 damage
 *     instead of 185 and her Pull the Plug healing covers the difference.
 *     Phase three is where 'nothing heals her', so she never got there.
 *   - Latent, and worse: `partyHpScale` is x5.7 at four Kids. Her phase two
 *     would have needed 2400 damage. The same fight, in co-op, all along.
 *
 * `phaseAt` is the shared helper for exactly this and the Governess and the
 * Patchwork Giant both use it. See enemies/_lib.js.
 */
function checkPhase(c) {
  const m = mem(c);
  if (m.phase === 1 && c.self.hp <= phaseAt(c, 240, BASE_HP)) {
    m.phase = 2;
    m.phaseStart = (c.history || []).length + 1;
    m.pendingTransition = 'this-bath-is-not-finished';
    return;
  }
  if (m.phase === 2 && c.self.hp <= phaseAt(c, 90, BASE_HP)) {
    m.phase = 3;
    m.phaseStart = (c.history || []).length + 1;
    m.pendingTransition = 'enough-bathing';
  }
}

function announceGrandBath(c) {
  const m = mem(c);
  const calm = cnt(c, 'calm');
  const calmLine = calm >= 4 ? 'CALM 4 — its next move heals it 12 and Guards it 12'
    : calm >= 3 ? 'Calm 3 — its attacks deal 2 more'
      : calm >= 2 ? 'Calm 2 — it gains 4 Guard every turn'
        : `Calm ${calm}`;
  if (m.phase >= 2) {
    const l = cnt(c, 'water');
    const band = l === 0 ? 'Drained: it takes 15% MORE — and Claw Foot Stamp hits for 18 instead of 15.'
      : l === 1 ? 'Ankle Deep: no modifier either way.'
        : l === 2 ? 'Waist Deep: BOTH sides gain 2 more Guard — and Tidal Sweep hits for 13.'
          : 'Submerged: it gains 7 Guard a turn and your first Trick costs 1 more, but Undertow and Tidal Sweep both get weaker.';
    c.announceRule({
      id: `grandbath:${c.self.id}`,
      name: `WATER ${l} / 3 · ${LEVELS[l].toUpperCase()}`,
      text: `${band} Break the blue valve to drop a level, the red one to raise it; both reseat after two turns. `
        + `Push past either end and it costs the bath. ${calmLine} — it gains one every turn you deal it less than 8, `
        + `and loses one every turn you deal it ${flag(c, 'calmBreak', 18)} or more.`
        + (m.phase >= 3 ? ' LAST OF THE WATER: every valve you turn costs it 4 Courage and nothing heals it.' : ''),
    });
    return;
  }
  const w = weather(c);
  const next = field(c).pendingWeather;
  c.announceRule({
    id: `grandbath:${c.self.id}`,
    name: m.drainage ? 'DRAINAGE — no Weather at all'
      : next ? `${w.toUpperCase()} → ${next.toUpperCase()} NEXT TURN` : `WEATHER · ${w.toUpperCase()}`,
    text: (m.drainage
      ? 'You broke the plughole. No Weather, no Wet, and the bath gets no Guard from it — until it reseats at the start of your next turn, and whatever it had scheduled comes back with it. '
      : 'It announces every change a full turn before it happens. Break the Plughole to cancel one — it reseats afterwards, and cannot be attacked on the turn it does. ')
      + `${calmLine} — it gains one every turn you deal it less than 8, and loses one every turn you deal it ${flag(c, 'calmBreak', 18)} or more. `
      + 'A turn spent on the Plughole is a turn it counts as cooperation.',
  });
}

export const GRAND_BATH_BOSSES = [grandBath, bathDrain, drainValve, intakeValve];

// node tests/rule-text/run.mjs [path to a checkout, default this one]
//
// Two promises the game prints and used to break (both until 2026-12-24):
//
//  1. "Your first Trick" is each Kid's own. The cost rules counted the whole
//     party's Tricks, so a friend playing first made your first your second.
//  2. A House Rule that has ended comes off the screen. A dozen enemies called
//     `c.clearRules('<rule id>')`, which clears by OWNER and so did nothing;
//     `c.clearRule(id)` is the call that takes one rule down.
//
// Real engine, real content, no browser. Prints `RESULT: n passed, m failed`.
import { registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(import.meta.dirname, '../..');
const root = pathToFileURL(dir + '/').href;
registerHooks({ resolve(s, c, n) {
  if (s === 'three') return { url: root + 'game/vendor/three.module.js', shortCircuit: true };
  if (/^\/game\//.test(s)) return { url: root + s.slice(1), shortCircuit: true };
  return n(s, c);
} });
const C = await import(root + 'game/src/combat/engine.js');
const en = await import(root + 'game/src/data/enemies/index.js');
const st = await import(root + 'game/src/combat/statuses.js');
const cards = await import(root + 'game/src/data/cards.js');
const kw = await import(root + 'game/src/data/keywords.js');
const rel = await import(root + 'game/src/data/relics.js');
const { RNG } = await import(root + 'game/src/core/rng.js');
await kw.loadContentRegistries();
st.registerStatuses(en.ENEMY_STATUSES);
console.warn = () => {};

let passed = 0, failed = 0;
const check = (ok, what, detail = '') => {
  if (ok) passed++; else failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}${ok ? '' : '  - ' + detail}`);
};
async function fight(ids, { seats = 1, seed = 9, relics = [] } = {}) {
  const e = new C.CombatEngine({ rng: new RNG(seed),
    players: Array.from({ length: seats }, (_, i) => ({ name: 'K' + i, maxHp: 9000, hp: 9000, energyMax: 99,
      deck: cards.startingDeckFor('marmalade'), relics: relics[i] || [] })),
    enemies: ids.map(id => en.getEnemy(id)) });
  e.registerCards(cards.allCards()); e.registerCards(en.STATUS_TRICK_DEFS); e.registerEnemies(en.ENEMY_LIST);
  await e.startCombat();
  return e;
}
const foe = (e) => (e.firstLivingEnemy() || {}).id ?? null;
async function play(e, kid, n = 1) {
  let done = 0;
  for (const k of [...kid.piles.hand]) {
    if (done >= n || e.over) break;
    if (!e.canPlay(k.uid, foe(e)).ok) continue;
    await e.playCard(k.uid, foe(e)); done++;
  }
  return done;
}
// Tricks this Kid has played, as the engine records them, without their effects.
const pretend = (e, kid, n) => { for (let i = 0; i < n; i++) { const r = { id: 'x', uid: 'x' + i, type: 'skill' }; e.playedThisTurn.push(r); kid.playedThisTurn.push({ ...r }); } };
const priced = (kid) => kid.piles.hand.find(k => k.baseCost >= 1);
const extra = (e, kid) => { const k = priced(kid); return e.costOf(k) - k.baseCost; };

// ── 1. each Kid's own Tricks ────────────────────────────────────────────────
for (const [id, want] of [
  ['comfortable', '0,0,1,0'], ['well-hosted', '-1,0,1,0'], ['weather-flood', '1,-1,0,0'],
  ['short-collar-rule', '0,0,0,1'], ['gentle-restraint', '0,0,0,1'], ['tight-collar', '0,0,0,1'],
]) {
  const e = await fight(['memory-gallery'], { seats: 2 });
  const [a, b] = e.players;
  e.applyStatus(a, id, 1); e.applyStatus(b, id, 1);
  const before = extra(e, b);
  const friend = []; for (let i = 0; i < 4; i++) { pretend(e, a, 1); friend.push(extra(e, b)); }
  const own = []; for (let i = 0; i < 4; i++) { own.push(extra(e, b)); pretend(e, b, 1); }
  check(friend.every(x => x === before) && own.join() === want,
    `${id}: a friend's Tricks never move your price; your own do (${want})`, JSON.stringify({ before, friend, own }));
}
{
  const e = await fight(['memory-gallery'], { seats: 2 });
  for (let i = 0; i < 3; i++) await e.endTurn();            // Keep Them Here has just acted
  const [a, b] = e.players;
  const first = [extra(e, a), extra(e, b)];
  await play(e, a, 1);
  check(first.join() === '1,1' && extra(e, a) === -1 && extra(e, b) === 1,
    "Keep Them Here: after a friend plays a Trick, YOUR first still costs 1 more and theirs is now their second",
    JSON.stringify({ first, a: extra(e, a), b: extra(e, b) }));
  const solo = await fight(['memory-gallery']);
  for (let i = 0; i < 3; i++) await solo.endTurn();
  const kid = solo.players[0], one = extra(solo, kid); await play(solo, kid, 1);
  check(one === 1 && extra(solo, kid) === -1, 'CONTROL: solo it is first +1, second -1 as printed', `${one}, ${extra(solo, kid)}`);
}
{
  const relic = (id) => rel.RELICS ? [].concat(Object.values(rel.RELICS)).flat().find(r => r && r.id === id) : null;
  const def = (id) => relic(id) || (rel.relicById && rel.relicById(id)) || (rel.getRelic && rel.getRelic(id));
  const frog = def('frog-charm');
  check(!!frog, 'the Keepsake under test exists', Object.keys(rel).join());
  for (const [mine, theirs, fires] of [[1, 3, false], [4, 0, true]]) {
    const e = await fight(['memory-gallery'], { seats: 2, relics: [[], [frog]] });
    const [a, b] = e.players; pretend(e, a, theirs); pretend(e, b, mine - 1);
    const n = b.piles.hand.length; await play(e, b, 1);
    check((b.piles.hand.length === n) === fires, `Frog Charm ${fires ? 'pays for' : 'does not pay for'} ${mine} of your own and ${theirs} of a friend's`,
      `hand ${n} -> ${b.piles.hand.length}`);
  }
}

// ── 2. a rule is on the screen only while it is true ────────────────────────
const up = (e, prefix) => e.rules.some(r => String(r.id).startsWith(prefix));
async function truthful(what, ids, prefix, active, { turns = 14, each = null, onEnd = null } = {}) {
  const e = await fight(ids);
  let shown = 0, ended = 0, was = false; const lies = [];
  const look = (when) => {
    const now = up(e, prefix), live = !!active(e);
    if (now) shown++;
    if (was && !now) { ended++; if (onEnd) onEnd(e); }
    if (now && !live) lies.push(when);
    was = now;
  };
  for (let t = 1; t <= turns && !e.over; t++) {
    look(`t${t}`);
    if (each) await each(e, t); else if (t % 2) await play(e, e.players[0], 5);
    look(`t${t} played`);
    if (e.over) break;
    await e.endTurn();
  }
  check(shown > 0 && ended > 0 && !lies.length, `${what}: its rule is up only while it is true`, JSON.stringify({ shown, ended, lies }));
}
const by = (e, id) => e.enemies.find(x => x.defId === id) || { mem: {} };
const sturdy = (e) => { for (const x of e.enemies) if (x.hp < x.maxHp) x.hp = x.maxHp; };
const poke = (id, dmg) => async (e, t) => { sturdy(e); if (t % 3 === 0) { const x = by(e, id); if (x.alive) { x.block = 0; e.dealDamage({ attacker: e.players[0], defender: x, amount: dmg, kind: 'attack' }); } } else await play(e, e.players[0], t % 2 ? 5 : 0); sturdy(e); };
await truthful('Homing Compass', ['homing-compass'], 'named:', e => by(e, 'homing-compass').mem.named, { each: poke('homing-compass', 1) });
await truthful('Welcoming Chair', ['welcoming-chair'], 'sit:', e => by(e, 'welcoming-chair').mem.offered, { each: poke('welcoming-chair', 1) });
await truthful('Whispering Books', ['whispering-books'], 'mark:', e => by(e, 'whispering-books').mem.mark, { each: poke('whispering-books', 1) });
const shade = en.ENEMY_LIST.find(d => d.moves && d.moves['draw-the-curtain']).id;
await truthful('the Shade', [shade, 'welcoming-chair'], 'curtain:', e => by(e, shade).mem.guarding, { each: poke(shade, 20) });
await truthful('Floating Coffin', ['floating-coffin', 'welcoming-chair'], 'cage:', e => by(e, 'floating-coffin').mem.caging, { each: poke('floating-coffin', 20) });
await truthful('Light Switch Shadow', ['light-switch-shadow'], 'dark:', e => e.field.blackout, { each: poke('light-switch-shadow', 1) });
await truthful('Drapery Waltz', ['drapery-waltz'], 'dance:rhythm', e => e.field.danceBroken, { each: poke('drapery-waltz', 20) });
await truthful("the Librarian's Desk", ['librarians-desk'], 'cross:', e => by(e, 'librarians-desk').mem.overwhelmed,
  { each: async (e, t) => { sturdy(e); if (t === 2) { by(e, 'librarians-desk').mem.crossPending = true; e.refreshIntents('test'); by(e, 'librarians-desk').pendingMove = by(e, 'librarians-desk').def.moves['cross-reference']; } },
    onEnd: (e) => check(e.rules.some(r => r.sourceId === by(e, 'librarians-desk').id), 'and the Desk is not left with no rule up at all', e.rules.map(r => r.id).join()) });
{
  // Two switches: one turns the lights out, the other may bring them back.
  const e = await fight(['light-switch-shadow', 'light-switch-shadow']); const lies = []; let shown = 0;
  for (let t = 1; t <= 10; t++) { sturdy(e); if (up(e, 'dark:')) { shown++; if (!e.field.blackout) lies.push(t); } await e.endTurn(); }
  check(shown > 0 && !lies.length, 'Blackout comes down whoever puts the lights back on', JSON.stringify({ shown, lies }));
}
{
  const e = await fight(['forever-rocker', 'welcoming-chair']); const r = by(e, 'forever-rocker'); const had = up(e, 'pulse:');
  e.removeEntity(r, 'despawn');
  check(had && !up(e, 'pulse:'), 'an enemy that leaves without dying takes its rule with it', e.rules.map(x => x.id).join());
}
{
  const notes = en.getEnemy('great-pumpkin-cart').hauntScaling(9).notes.join(' ');
  check(!/heals/.test(notes), 'the Pumpkin Cart does not promise a heal it never makes', notes);
}

// ── 3. and nobody writes either one again ───────────────────────────────────
const bad = [];
for (const d of ['enemies', 'bosses', '.']) {
  const p = path.join(dir, 'game/src/data', d);
  for (const f of readdirSync(p).filter(x => x.endsWith('.js'))) {
    readFileSync(path.join(p, f), 'utf8').split(/\r?\n/).forEach((l, i) => {
      if (/^\s*(\*|\/\/)/.test(l)) return;
      if (/\.clearRules\(\s*[`'"]/.test(l)) bad.push(`${f}:${i + 1} clears by owner with a rule id; use clearRule`);
      if (/\bh\.e\b[^\n]*\bplayedThisTurn\b/.test(l) && !/seatPlayed/.test(l)) bad.push(`${f}:${i + 1} counts the whole table; use ownPlays(h)`);
    });
  }
}
check(!bad.length, 'no enemy or Keepsake makes either mistake in its source', bad.join('; '));
console.log(`\nRESULT: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);

// node tests/rule-text/run.mjs [path to a checkout, default this one]
//
// Three promises the game prints and used to break (all until 2026-12-24):
//
//  1. "Your first Trick" is each Kid's own. The cost rules counted the whole
//     party's Tricks, so a friend playing first made your first your second.
//  2. A House Rule that has ended comes off the screen. A dozen enemies called
//     `c.clearRules('<rule id>')`, which clears by OWNER and so did nothing;
//     `c.clearRule(id)` is the call that takes one rule down.
//  3. A Keepsake is one Kid's. Everybody's answered for everybody: one Spare
//     Batteries dealt the whole party a card, and two Kids with the same charm
//     shared one use of it.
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
  const e = new C.CombatEngine({ rng: new RNG(seed), strictCtx: true,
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

// ── 3. a Keepsake is one Kid's ──────────────────────────────────────────────
{
  const live = rel.RELICS.filter(r => r.hooks);
  const party = (owners, id, seats = 2) => fight(['memory-gallery'], { seats,
    relics: Array.from({ length: seats }, (_, i) => (owners.includes(i) ? [rel.makeRelic(id)] : [])) });
  const state = (e, pl) => [pl.piles.hand.length, pl.energy, pl.energyMax, pl.block, pl.hp,
    pl.piles.hand.reduce((n, k) => n + e.costOf(k) - k.baseCost, 0)].join('/');
  const deal = (e, pl) => state(e, pl).split('/').slice(0, 3).join('/');
  const leaks = [], uneven = [];
  let moved = 0;
  for (const r of live) {
    const none = await party([], r.id);
    // Owned by either Kid: the turn order must not matter either.
    for (const own of [0, 1]) {
      const e = await party([own], r.id); const pal = 1 - own;
      if (state(e, e.players[pal]) !== state(none, none.players[pal])) leaks.push(`${r.id} (T1)`);
      if (state(e, e.players[own]) !== state(none, none.players[own])) moved++;
      await e.endTurn();
      if (deal(e, e.players[pal]) !== '5/99/99') leaks.push(`${r.id} (T2 ${deal(e, e.players[pal])})`);
    }
    const both = await party([0, 1], r.id), [a, b] = both.players;
    if (state(both, a) !== state(both, b)) uneven.push(`${r.id}: ${state(both, a)} vs ${state(both, b)}`);
  }
  check(live.length > 30 && moved > 15 && !leaks.length, `${live.length} Keepsakes: what one Kid carries never moves a friend's cards, Nerve or Guard`, JSON.stringify({ moved, leaks }));
  check(!uneven.length, 'two Kids with the same Keepsake each get all of it', uneven.join('; '));

  const strike = (e, pl, n) => e.dealDamage({ attacker: e.enemies[0], defender: pl, amount: n, kind: 'attack' });
  let e = await party([0, 1], 'ninth-life-charm');
  for (const pl of e.players) { pl.block = 0; strike(e, pl, 99999); }
  check(e.players.every(pl => pl.hp === 1), 'two Ninth Life Charms save two Kids', e.players.map(pl => pl.hp).join());
  e = await party([1], 'jar-of-fireflies'); e.players[1].block = 3; strike(e, e.players[1], 5);
  check(e.players.map(pl => pl.piles.hand.length).join() === '5,6', 'Jar of Fireflies draws for the Kid who carries it', e.players.map(pl => pl.piles.hand.length).join());
  e = await party([1], 'sticky-hand');
  for (const pl of [e.players[0], e.players[1]]) e._asSeat(pl, () => e.exhaustCard(pl.piles.hand[0]));
  check(e.players.map(pl => pl.block).join() === '0,2', "Sticky Hand answers your own Vanish and not a friend's", e.players.map(pl => pl.block).join());
  e = await party([1], 'brass-service-bell'); e.players[1].energy = 0; await e.endTurn();
  check(e.players.map(pl => pl.piles.hand.length).join() === '5,6', 'Brass Service Bell deals its extra card to the Kid who carries it', e.players.map(pl => pl.piles.hand.length).join());
  e = await party([1], 'friendship-bracelet', 4);
  check(e.players.map(pl => pl.block).join() === '0,1,0,0', 'Friendship Bracelet pays once a turn, not once a Kid', e.players.map(pl => pl.block).join());
}
{
  const e = await fight(['memory-gallery'], { relics: [[rel.makeRelic('bathhouse-slippers')]] }); const kid = e.players[0];
  const bare = await fight(['memory-gallery']); bare.applyStatus(bare.players[0], 'weather-flood', 1);
  e.applyStatus(kid, 'weather-flood', 1);
  const first = extra(e, kid);
  const c = priced(kid); e.modifyCardCost(c, 2, 'turn');
  const delta = e.costOf(c) - c.baseCost;
  e.hooks.add('modifyCardCost', (cost) => cost - 1);
  const off = extra(e, kid);
  pretend(e, kid, 1); const second = e.costOf(c) - c.baseCost;
  check(extra(bare, bare.players[0]) === 1 && first === 0, 'Bathhouse Slippers: your first Trick ignores the Flood', `${extra(bare, bare.players[0])}, ${first}`);
  check(delta === 0 && off === -1, 'a raise on the Trick itself too, and a discount still counts', `${delta}, ${off}`);
  check(second === 0, 'CONTROL: your second Trick pays what it says (+2 raise, Flood -1, discount -1)', String(second));
}
{
  const paid = (e) => { const orig = e._emit.bind(e); const got = []; e._emit = (t, p) => { if (t === 'relic:trigger') got.push(e.turn); return orig(t, p); }; return got; };
  const holding = async (id, foeId = 'welcoming-chair') => { const e = await fight([foeId], { relics: [[rel.makeRelic(id)]] }); return [e, e.players[0], paid(e)]; };
  for (const [id, again] of [['brass-bookmark', false], ['soft-leash', true]]) {
    const name = rel.relicById(id).name;
    let [e, kid, got] = await holding(id);
    e.applyStatus(kid, 'next-trick-discount', 1);
    check(got.length === 0, `${name}: a discount is not a raise`, String(got.length));
    let n = kid.piles.hand.length; e.applyStatus(kid, 'weather-flood', 1);
    check(got.length === 1 && kid.piles.hand.length === n + 1, `${name}: a rule that raises your Tricks draws one`, `${got.length}, hand ${n} -> ${kid.piles.hand.length}`);
    await e.endTurn();
    check((got.length === 2) === again, `${name}: ${again ? 'and once more next turn' : 'and only once a Scuffle'}`, String(got.length));
    [e, kid, got] = await holding(id); e.applyStatus(kid, 'tight-collar', 1); const early = got.length;
    pretend(e, kid, 2); await play(e, kid, 1);
    check(early === 0 && got.length === 1, `${name}: "your fourth costs more" pays when the fourth is next, not before`, `${early}, ${got.length}`);
    [e, kid, got] = await holding(id, 'memory-gallery'); for (let i = 0; i < 3; i++) await e.endTurn();
    check(got.length === 1, `${name}: an enemy's own rule counts too, not only a status`, String(got.length));
  }
  const [e, kid, got] = await holding('brass-bookmark'); e.applyStatus(kid, 'bookmarked', 1);
  check(got.length === 1, 'Brass Bookmark: a mark that costs nothing still counts as a mark', String(got.length));
}
{
  // A rule one Kid's Companion installs about its own Tricks and Guard.
  const e = await fight(['memory-gallery'], { seats: 2 }); const [a, b] = e.players;
  const at = () => [extra(e, a), extra(e, b)].join();
  e.hooks.add('modifyCardCost', (c) => c + 1, { owner: b }); const price = at();
  e.hooks.add('modifyBlockGain', () => 0, { owner: b });
  const foeActor = e.enemies[0], g = [a, b, foeActor].map(x => { const was = x.block; e.gainBlock(x, 5); return x.block - was; });
  check(price === '0,1' && g[0] === 5 && g[1] === 0 && g[2] === 5, "a Companion's rule about its own Tricks and Guard touches nobody else", JSON.stringify({ price, g }));
  const heard = []; e.hooks.add('onCardExhausted', () => heard.push('b'), { owner: b });
  e._asSeat(a, () => e.exhaustCard(a.piles.hand[0])); const friend = heard.length; e._asSeat(b, () => e.exhaustCard(b.piles.hand[0]));
  check(friend === 0 && heard.length === 1, "and it does not hear a friend's Vanish", `${friend}, ${heard.length}`);
}
{
  const said = ['hearth-guardian', 'safety-system', 'comfort-system'].map(id => en.getEnemy(id)).filter(Boolean);
  const notes = en.ENEMY_LIST.filter(d => d.hauntScaling).flatMap(d => (d.hauntScaling(9).notes || []).map(n => `${d.id}: ${n}`));
  check(said.length > 0 && !notes.some(n => /System begins the fight/.test(n)), 'the Hearth Guardian does not promise Guard no System has', notes.filter(n => /System/.test(n)).join('; '));
}

// ── 4. and nobody writes either of the first two again ──────────────────────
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

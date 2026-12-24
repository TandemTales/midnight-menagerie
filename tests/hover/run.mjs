// node tests/hover/run.mjs [path to a checkout, default this one]
//
// Hovering a Trick shows what it will do, and does nothing. Both halves were
// broken until 2026-12-24: a preview copy carried none of what a Companion
// remembers, so "for each Trick you Vanished" previewed as none; and a
// Companion's hooks wrote to the real fight, so hovering paid Crinkle Paper.
//
// Every Trick of every Companion, in fights that have been going a while: hover
// the whole hand and the fight must not change; then play one and the Guard,
// Nerve and damage must be what the hover said. Real engine, no browser. Runs
// as four processes.
import { registerHooks } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import path from 'node:path';

const dir = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(import.meta.dirname, '../..');
const PARTS = 4, part = process.argv[3] === undefined ? -1 : +process.argv[3];

// Mopsy's Patches fire from a `card:play` listener, which a preview does not
// run, so a patched Trick is shown without its Patch. Known and still open.
const KNOWN = (id) => id.startsWith('mopsy/');

if (part < 0) {
  const out = await Promise.all(Array.from({ length: PARTS }, (_, i) => new Promise((done) => {
    let s = '';
    const p = spawn(process.execPath, [fileURLToPath(import.meta.url), dir, String(i)]);
    p.stdout.on('data', d => { s += d; });
    p.stderr.on('data', d => { s += d; });
    p.on('close', () => { try { done(JSON.parse(s.trim().split('\n').pop())); } catch { done({ crash: s.slice(-600) || 'no output' }); } });
  })));
  const sum = (k) => out.reduce((n, o) => n + (o[k] || 0), 0);
  const all = (k) => Object.assign({}, ...out.map(o => o[k]));
  const crash = out.filter(o => o.crash), dirty = Object.keys(all('dirty')), wrong = all('wrong'), errs = Object.keys(all('errs'));
  const bad = Object.keys(wrong).filter(k => !KNOWN(k)), known = Object.keys(wrong).filter(KNOWN);
  let failed = 0;
  const check = (ok, what, detail) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}${ok ? '' : '  - ' + detail}`); };
  check(!crash.length && sum('hovers') > 5000 && sum('plays') > 1200, `${sum('hovers')} hovers and ${sum('plays')} plays`, crash.map(c => c.crash).join('\n'));
  check(!dirty.length, 'hovering a Trick changes nothing in the fight', dirty.join(', '));
  check(!bad.length, 'a Trick does what its hover said', bad.map(k => `${k}: ${wrong[k]}`).join(' | '));
  check(!errs.length, 'nothing threw', errs.join(' | '));
  if (known.length) console.log(`note  the hover leaves out a Patch: ${known.join(', ')}`);
  console.log(`\nRESULT: ${4 - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}

const root = pathToFileURL(dir + '/').href;
registerHooks({ resolve(s, c, n) {
  if (s === 'three') return { url: root + 'game/vendor/three.module.js', shortCircuit: true };
  if (/^\/game\//.test(s)) return { url: root + s.slice(1), shortCircuit: true };
  return n(s, c);
} });
const C = await import(root + 'game/src/combat/engine.js');
const { previewCard } = await import(root + 'game/src/combat/preview.js');
const en = await import(root + 'game/src/data/enemies/index.js');
const st = await import(root + 'game/src/combat/statuses.js');
const cards = await import(root + 'game/src/data/cards.js');
const kw = await import(root + 'game/src/data/keywords.js');
const { RNG } = await import(root + 'game/src/core/rng.js');
await kw.loadContentRegistries();
st.registerStatuses(en.ENEMY_STATUSES);
const errs = {};
console.warn = () => {};
console.error = (a, b) => { errs[`${a} ${b?.message || ''}`] = 1; };

/** Everything a fight remembers, as text. Tricks by uid, pile, meta and price. */
const SKIP = new Set(['def', 'e', 'engine', 'hooks', '_cfg', 'piles', '_listeners', 'choices', 'relics']);
function dump(top) {
  const ids = new Map();
  const f = (v, d) => {
    if (typeof v === 'function') return 'fn';
    if (!v || typeof v !== 'object') return String(JSON.stringify(v));
    if (ids.has(v)) return '#' + ids.get(v);
    if (d > 7) return '...';                                 // before it is marked as seen, or it is never written out
    ids.set(v, ids.size);
    if (v instanceof Set || v instanceof Map) return '<' + [...v].map(x => f(x, d + 1)).join() + '>';
    if (v.uid && v.def) return `${v.uid}:${v.pile}:${JSON.stringify([v.meta, v.nums, v.costTurnDelta, v.costCombatDelta, v.costOverrideTurn])}`;
    if (Array.isArray(v)) return '[' + v.map(x => f(x, d + 1)).join() + ']';
    return '{' + Object.keys(v).filter(k => !SKIP.has(k)).map(k => k + ':' + f(v[k], d + 1)).join() + '}';
  };
  return f(top, 0);
}
const state = (e) => dump([e.enemies.map(x => [x.hp, x.block, x.alive, x.statuses]), e.players.map(p => [p.hp, p.block, p.energy, p.statuses]),
  e.players, e.enemies, e.allies, e.counters, e.timers, e.objects, e.field, e.rules, e.stats,
  e.players.map(p => ['draw', 'hand', 'discard', 'exhaust', 'limbo', 'stash'].map(k => p.piles[k]))]);

// The last three count the Tricks you draw, which a hover used to feed as well.
const FOES = ['memory-gallery', 'hanging-sheet', 'collar-collector', 'bath-mirror', 'restraint-frame', 'listening-tube-lost'];
for (const id of FOES) if (!en.getEnemy(id)) throw new Error('no such enemy: ' + id);
const slugs = [...new Set(cards.allCards().map(c => c.companion))].filter(s => s && !['status', 'curse', 'neutral'].includes(s));
const dirty = {}, wrong = {};
let hovers = 0, plays = 0;
for (const [si, slug] of slugs.entries()) {
  if (si % PARTS !== part) continue;
  const pool = cards.allCards().filter(c => c.companion === slug);
  for (let i = 0; i < pool.length; i += 9) {
    const e = new C.CombatEngine({ rng: new RNG(5 + i), strictCtx: false,
      players: [{ name: 'K', companion: slug, maxHp: 900, hp: 700, energyMax: 30, deck: pool.slice(i, i + 9) }],
      enemies: [en.getEnemy(FOES[(i / 9) % FOES.length])] });
    e.registerCards(cards.allCards()); e.registerCards(en.STATUS_TRICK_DEFS); e.registerEnemies(en.ENEMY_LIST);
    await e.startCombat();
    e.drawCards(4);
    const kid = e.players[0];
    for (let step = 0; step < 14 && !e.over; step++) {
      for (const x of e.enemies) if (x.alive) x.hp = x.maxHp;
      const t = e.firstLivingEnemy()?.id ?? null;
      if (!t) { await e.endTurn(); continue; }              // nobody left standing, more on the way
      const ok = kid.piles.hand.filter(k => e.canPlay(k.uid, t).ok);
      if (!ok.length) { await e.endTurn(); continue; }
      let was = state(e);
      for (const k of ok) {
        previewCard(e, k.uid, t); hovers++;
        const now = state(e);
        if (now !== was) { dirty[k.id] = 1; was = now; }
      }
      const k = ok[step % ok.length], said = previewCard(e, k.uid, t), foe = e.actor(t);
      const block = kid.block, hp = foe.hp;
      await e.playCard(k.uid, t); plays++;
      if (said.uncertain || said.partial || e.over) continue;
      const off = [], got = kid.block - block, dealt = hp - foe.hp;
      const meant = (said.targets.find(x => x.id === t) || { hpLoss: 0 }).hpLoss;
      if (got >= 0 && said.block !== got) off.push(`Guard said ${said.block}, was ${got}`);
      if (said.energyAfter !== kid.energy) off.push(`Nerve left said ${said.energyAfter}, was ${kid.energy}`);
      if (foe.alive && meant !== dealt) off.push(`damage said ${meant}, was ${dealt}`);
      if (off.length) wrong[k.id] ??= off.join('; ');
    }
  }
}
console.log(JSON.stringify({ hovers, plays, dirty, wrong, errs }));

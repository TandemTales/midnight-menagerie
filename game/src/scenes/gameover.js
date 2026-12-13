import { boardScrollCue } from './r49-board-scroll.js';
import { presentationMs } from '../core/motion.js';
/**
 * Expedition Over — the two ends of a run.
 *
 *   #scene=gameover&result=defeat    the candle goes out
 *   #scene=gameover&result=victory   a Companion walks out of the house
 *
 * Both flavours are the same screen with a different emotional argument, laid
 * out as a memorial board in the kit's language (ui/kit.css) — the same staged
 * board the select screens are painted as:
 *
 *   top    — the headline in the wordmark's cartouche, the ribbon under it.
 *   centre — the beat, directly under the title: the Kid and the Companion in
 *            the Kid board's portrait frames side by side on one shelf, the
 *            candle between them (snuffed or burning). Gold-railed panels flank
 *            it: what you found and the pet you did not reach on one side, what
 *            you lost and how far the survey got on the other. This is the
 *            reason anyone remembers the run.
 *   below  — the ledger, one panel the width of the board with the moon on its
 *            rail: HOW FAR in lavender display type, flanked by the wing it
 *            reached and the seed on matching cartouches, every number on one
 *            engraved strip, and the
 *            Trick the run leaned on standing on a gilt plinth beside the
 *            Tricks and the Keepsakes. Everything a player wants to screenshot.
 *
 * Reads `ctx.run` when meta-run has built one; otherwise fabricates a fully
 * plausible, *deterministic* summary from the seed so the deep link is
 * reviewable standing on its own. Nothing here is a placeholder — the mock is
 * generated from the same real card data the run would have used.
 *
 * OWNER: frontend agent.
 */
import { Scene } from '../core/scenes.js';
import { bus } from '../core/bus.js';
import { Save } from '../core/save.js';
import { RNG, hashSeed } from '../core/rng.js';
import { COMPANIONS, KIDS, TERMS, REGION_ORDER, NodeType } from '../data/schema.js';
import { regionMeta, blueprintPlan, MASTER } from '../state/mapgen.js';
import { isDemoBuild } from '../state/run.js';
import {
  ensureCss, fontsReady, companionPortrait, kidPortrait, petPortrait,
  el, rovingFocus, setReduceMotion, reduceMotion, formatSeed,
  REGION_NAMES, COMPANION_BY_SLUG, KID_BY_SLUG,
} from '../ui/portrait.js';
import { kitDressMarkup } from '../ui/kitboard.js';
import { nodeSymbol } from '../ui/mapnode.js';
import { paintBackdrop } from '../ui/backdrop.js';
import { houseGallery } from '../ui/hang.js';
import { pauseStageFor } from './_stage.js';
import { fitCardToSlot } from './_cardfit.js';
import { plural, word } from '../util/plural.js';

const CSS_KIT  = new URL('../ui/portrait.css', import.meta.url).href;
const CSS_OVER = new URL('./gameover.css', import.meta.url).href;
const CSS_CARD = new URL('../ui/card.css', import.meta.url).href;

/* The seven-entry FALLBACK_KEEPSAKES table that used to sit here is GONE.
 *
 * Its own comment said it was "used only when data/relics.js has not shipped
 * yet".  relics.js shipped.  Five of its seven ids — half-a-torch, collar-tag,
 * bent-house-key, mothbitten-ribbon, jar-of-nothing — never existed in the
 * game at all, and the two that did were printed with invented rules: the
 * shelf told you Chewed Tennis Ball starts you with a Nerve (it adds 8 damage
 * to your first Attack) and that Spare Batteries recharge Gear (they draw you
 * a Trick).  Worse, it was sampled for REAL runs too — see
 * `_hydrateKeepsakes`.  The mock now comes off the real table, which is what
 * this file's header claims for everything else on the screen. */

/** How a run ends when the engine has not told us. Flavour only. */
const KILLERS = {
  'foyer': 'the Butler',
  'nursery': 'the Governess',
  'sleeping-quarters': 'the Bedframe Beast',
  'kitchens-cellars': 'the Confectioner',
  'greenhouse': 'the Carnivorous Conservatory',
  'graveyard': 'the Groundskeeper of Names',
  'study-library': "the Librarian's Desk",
  'attic-observatory': 'the Watcher in the Rafters',
  'lampworks': 'the Lamplighter',
  'ballroom': 'the Ballroom Gramophone',
  'crypt': 'the Coffin Bearers',
  'hedge-maze': 'the Gardener of Rot',
  'secret-passages': 'the Whisper Warden',
  'bathhouse': 'the Drowned Matron',
  'kennels': 'the Kennelmaster',
  'pumpkin-grounds': 'the Harvest King',
  'heart': 'the Heart of the House',
};

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap = (t) => String(t || '').charAt(0).toUpperCase() + String(t || '').slice(1);

/**
 * Normalise one deck entry to `{def, upgraded}`.
 *
 * Three shapes reach this screen and only one of them is a CardDef: `ctx.run`
 * holds instances (`{uid, id, upgraded}`), `Run.snapshot()` holds `{def, upgraded}`,
 * and the standalone mock builds real defs straight out of `data/cards.js`.
 * Anything whose id does not resolve is dropped — a run summary that prints an
 * internal id has already failed.
 */
function resolveCard(entry, cardById) {
  if (!entry) return null;
  if (entry.def) return { def: entry.def, upgraded: !!entry.upgraded };
  if (entry.name && entry.type) return { def: entry, upgraded: !!entry.upgraded };
  const def = entry.id ? cardById(entry.id) : null;
  return def ? { def, upgraded: !!entry.upgraded } : null;
}

/** The glyphs in the round enamel buttons: flat antique gold with an ink
 *  outline, as the arrow and tick on the Kid board are. Decorative. */
const GO_GLYPH = {
  home: `<svg viewBox="0 0 24 24"><path d="M12 3.2 2.6 11h2.9v9.6h5.1v-6h2.8v6h5.1V11h2.9z"/></svg>`,
  // the title: the crescent from the Kid board's mirror
  title: `<svg viewBox="0 0 24 24"><path d="M15.6 2.8a9.4 9.4 0 1 0 5.6 15.9A8 8 0 0 1 15.6 2.8z"/></svg>`,
  // straight back in: an arrow turning back on itself, towards the house
  again: `<svg viewBox="0 0 24 24"><path d="M12.4 4.2a7.8 7.8 0 1 1-7.4 10.4l2.7-1a4.9 4.9 0 1 0 4.7-6.5V10L6.8 5.7 12.4 1.4z"/></svg>`,
};

/** The engraved marks on the stat ribbon (round 5, CEDAR's idea): the map
 *  key's own room glyphs for the rooms, and these four drawn in the same ink
 *  on the same 48-unit grid (ui/mapnode.js), each set in a round enamel
 *  medallion as the map's key sets them. Decorative: the label says it. */
const STAT_GLYPH = {
  card: `<svg viewBox="0 0 48 48" aria-hidden="true"><path class="s w1" d="M18 6h16a3 3 0 0 1 3 3v24"/><path class="s w2" d="M12 11h17a3 3 0 0 1 3 3v25a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3Z"/><path class="s w1" d="M15 21h11M15 27h8"/></svg>`,
  strike: `<svg viewBox="0 0 48 48" aria-hidden="true"><path class="s w2 j" d="M28 4 11 27h12l-5 17 19-25H25Z"/></svg>`,
  button: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="s w2" cx="24" cy="24" r="17"/><circle class="s w1" cx="24" cy="24" r="11"/><circle class="f" cx="20" cy="20" r="2.4"/><circle class="f" cx="28" cy="20" r="2.4"/><circle class="f" cx="20" cy="28" r="2.4"/><circle class="f" cx="28" cy="28" r="2.4"/></svg>`,
  glass: `<svg viewBox="0 0 48 48" aria-hidden="true"><path class="s w2" d="M11 6h26M11 42h26"/><path class="s w2" d="M15 6c0 11 16 12 16 18S15 31 15 42M33 6c0 11-16 12-16 18s16 7 16 18"/><path class="f" d="M18 39c3-5 9-5 12 0Z"/></svg>`,
};

export class GameOverScene extends Scene {
  constructor(ctx) {
    super(ctx);
    this._offs = [];
    this._portraits = [];
    this._cards = [];
    this._timers = [];
  }

  /* ═══ enter ══════════════════════════════════════════════════════════════ */
  async enter(params = {}) {
    const { ctx } = this;
    await Promise.all([ensureCss(CSS_KIT), ensureCss(CSS_OVER)]);

    const settings = Save?.settings ?? {};
    setReduceMotion(!!settings.reduceMotion);
    document.documentElement.classList.toggle('mm-large-text', !!settings.largeText);

    const s = this.summary = this._summarise(params);
    this.won = s.result === 'victory';

    // The canvas measures 0.00% visible behind this screen — stop drawing it.
    // The mood and the dread grade are still set: they publish the CSS colour
    // custom properties this screen reads, and combat inherits neither.
    this._unpauseStage = pauseStageFor(ctx);

    try { ctx.atmosphere?.setMood?.(this.won ? 'clubhouse' : 'crypt'); } catch {}
    try { ctx.atmosphere?.dread?.(this.won ? 0 : 0.85, 1.2); } catch {}
    try { ctx.audio?.stinger?.(this.won ? 'sting:victory' : 'sting:defeat'); } catch {}

    const root = this.root;
    root.innerHTML = '';
    root.dataset.result = s.result;

    // The board: its painted ground (and the slot Josh's `gameover.png` drops
    // into), the dust, the dark closing in, and the select boards' candles,
    // cobwebs, vines and rule at its edges.
    const board = el('div', 'go-board kit-board');
    board.appendChild(el('div', 'go-ground kit-ground'));
    board.appendChild(this._buildMotes());
    board.appendChild(el('div', 'go-vignette'));
    board.insertAdjacentHTML('beforeend', kitDressMarkup());
    board.appendChild(this._buildHead());

    const wrap = el('div', 'go-wrap');
    wrap.appendChild(this._buildBeat());
    wrap.appendChild(this._buildLedger());
    /* ROUND 60: the memorial on the one board grid. Its three stanzas stand
       as panels of their own in the board's columns (gameover.css), and the
       route the party drew leaves "What resets" to hang under the shrine, so
       every part of the record is on the board at once. Moved, not removed. */
    const bp = wrap.querySelector('.go-stanza--lost > .go-bp');
    if (bp) bp.classList.add('go-bp--r60');
    // three stacks, each at its own pace: the two who went in and the
    // record of the expedition | the shrine and the route | the ledger
    const shrine = wrap.querySelector('.go-altar');
    if (shrine) {
      const col = (k, items) => {
        const c = el('div', `go-col go-col--${k}`);
        for (const it of items) if (it) c.appendChild(it);
        return c;
      };
      const q = (sel) => wrap.querySelector(sel);
      const pet = q('.go-stanza--pet');
      const a = col('a', [q('.go-stage'), q('.go-reach'), q('.go-stanzas')]);
      const b = col('b', [shrine, bp]);
      const c = col('c', [q('.go-ledger')]);
      // (the search stays the record's last stanza: a column of its own
      // would leave the ledger short of its Tricks)
      void pet;
      wrap.prepend(a, b, c);
      wrap.classList.add('go-wrap--r60');
    }
    const head = board.querySelector('.go-head'), rib = head?.querySelector('.go-ribbon');
    if (rib && typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => head.style.setProperty('--go-rib-w', `${rib.offsetWidth}px`));
      ro.observe(rib); this._offs.push(() => ro.disconnect());
    }
    board.appendChild(wrap);

    board.appendChild(this._buildFoot());
    root.appendChild(board);
    this._board = board;
    paintBackdrop(board, 'gameover', () => !this._dead);

    this._wire();
    this._offs.push(boardScrollCue(root, wrap, 'record'));
    /* round 60 graft: the ledger's rail is owed only while the Tricks would
       still run past it -- a rail shown during the first layout (before the
       fonts settle) gives its height back once every Trick fits */
    for (const s of root.querySelectorAll('.go-block--deck, .go-block--keep')) s.dataset.railGives = '1';
    this._offs.push(boardScrollCue(root, root.querySelector('.go-block--deck'), 'Tricks', root.querySelector('.go-ledger')));
    this._offs.push(boardScrollCue(root, root.querySelector('.go-block--keep'), 'Keepsakes', root.querySelector('.go-ledger')));
    await fontsReady();
    this._hangPictures();
    if (typeof ResizeObserver === 'function') {
      let raf = 0;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => this._hangPictures());
      });
      ro.observe(board);
      this._offs.push(() => { cancelAnimationFrame(raf); ro.disconnect(); });
    }

    // real card data is optional; upgrade the ledger the moment it resolves
    this._hydrateCards();

    root.classList.add('is-live');
    if (!reduceMotion()) {
      root.classList.add('is-entering');
      this._timers.push(setTimeout(() => root.classList.remove('is-entering'), presentationMs(3200)));
      // the candle burns just long enough to be noticed, then dies
      if (!this.won) this._timers.push(setTimeout(() => this._snuff(), presentationMs(1350)));
    } else if (!this.won) {
      this._snuff();
    }

    bus.emit('gameover:ready', { result: s.result, seed: s.seed });
  }


  /* ═══ the summary ════════════════════════════════════════════════════════
     Everything downstream reads this one normalised object, so a real run and
     the standalone mock render through exactly the same code path.
     ═══════════════════════════════════════════════════════════════════════ */
  _summarise(params) {
    const run = this.ctx.run || null;
    const hash = (k, d) => params[k] ?? d;

    const result = String(hash('result', run?.result ?? (run?.won ? 'victory' : 'defeat')))
      .toLowerCase() === 'victory' ? 'victory' : 'defeat';

    const seedRaw = Number(hash('seed', run?.seed)) || hashSeed(`mm-${result}-fallback`);
    const rng = new RNG(seedRaw);

    const companion = String(hash('companion', run?.companion) || 'marmalade');
    const kid = String(hash('kid', run?.kid) || 'maya');
    const regionId = regionMeta(hash('region', run?.region ?? run?.regionId) || (run ? 'foyer' : 'nursery')).slug;
    const meta = regionMeta(regionId);

    const mocked = !run;
    /* depth is a map-position score (regionIndex * this map's rows + row),
       not a count of rooms entered. Keep the legacy field for summary callers;
       the visible reach display uses the supported wingsThisRun count below. */
    const floor = Number(hash('floor', run?.depth)) || (mocked ? meta.index * 4 + rng.int(4) : meta.index);
    const wing  = Number(hash('wing', run?.wing)) || meta.index;

    // Real values when the run exists; deterministic, plausible ones when not.
    const scuffles   = Number(run?.stats?.scuffles   ?? run?.scufflesWon) || (mocked ? 6 + rng.int(9) : 0);
    const bigScares  = Number(run?.stats?.bigScares  ?? run?.elitesBeaten) || (mocked ? rng.int(3) : 0);
    const curiosity  = Number(run?.stats?.curiosities) || (mocked ? 1 + rng.int(4) : 0);
    const safeRooms  = Number(run?.stats?.safeRooms) || (mocked ? 1 + rng.int(3) : 0);
    const cardsPlay  = Number(run?.stats?.cardsPlayed) || (mocked ? 90 + rng.int(180) : 0);
    const damage     = Number(run?.stats?.damageDealt) || (mocked ? 700 + rng.int(1600) : 0);
    const gold       = Number(run?.gold ?? run?.lostThings) || (mocked ? 40 + rng.int(220) : 0);
    const maxHp      = Number(run?.maxHp) || 80;
    const hp         = result === 'victory' ? Math.max(1, Number(run?.hp ?? (mocked ? 8 + rng.int(40) : 1))) : 0;
    const turns      = Number(run?.stats?.turns) || (mocked ? 40 + rng.int(90) : 0);

    /* TWO NUMBERS, and this used to be one — `run.wingsMapped ?? revealed.length`,
       reading a field no version of `state/run.js` has ever written, falling
       through to a lifetime count that nothing ever added to. It printed ONE in
       both places it appears, on every save, forever.
         wingsThisRun  how far tonight got. Belongs in "What you found".
         wingsMapped   the blueprint the kids keep, across every expedition.
                       Belongs on the band, which counts against all 17.
       `state/run.js#markWingMapped` is what fills the second one in now. */
    const wingsThisRun = Number(run?.regionIndex >= 0 ? run.regionIndex + 1 : (mocked ? wing : 1)) || 1;
    const wingsMapped = Number(Save?.data?.blueprint?.revealed?.length) || 1;
    // `run.companionsFreed` is what you freed on THIS expedition (run.rescued is the
    // lifetime set). The old fallback quietly printed "1 Companion freed" naming the one you
    // brought in, so a two-wing victory that freed two undercounted to one.
    const freedThisRun = Array.isArray(run?.companionsFreed) ? run.companionsFreed.slice()
      : (mocked && result === 'victory' ? [companion] : []);
    const cluesFound = Number(run?.stats?.clues) || (mocked ? rng.int(3) : 0);
    const petHome = Save.data.petsRescued.includes(kid);

    return {
      result, seed: seedRaw, rng, mocked,
      companion, kid, regionId, meta, floor, wing,
      scuffles, bigScares, curiosity, safeRooms, cardsPlay, damage, gold,
      hp, maxHp, turns, wingsMapped, wingsThisRun, freedThisRun, cluesFound, petHome,
      storyMemory: !!run?.storyMemory,
      haunt: Number(run?.hauntLevel ?? Save?.data?.hauntLevel ?? 0) || 0,
      killedBy: run?.killedBy || KILLERS[regionId] || 'the house',
      deck: Array.isArray(run?.deck) ? run.deck : null,          // filled by _hydrateCards
      /* `&& run.relics.length` used to be here, and it is why a real run that
         ended carrying no Keepsakes had six invented for it: an empty shelf
         collapsed to `null`, which downstream could not tell apart from "there
         is no run at all". An empty array is an ANSWER — it says the pockets
         were empty — so it is passed through as one, exactly as `deck` is. */
      relics: Array.isArray(run?.relics) ? run.relics : null,
    };
  }

  /* ═══ backdrop ═══════════════════════════════════════════════════════════ */
  _buildMotes() {
    // Composited CSS only — no JS runs per frame on this screen.
    const motes = el('div', 'go-motes');
    let s = 11;
    const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) {
      const m = el('i');
      m.style.cssText =
        `left:${(r() * 100).toFixed(2)}%;--sz:${(1 + r() * 2.4).toFixed(2)}px;` +
        `--dur:${(15 + r() * 22).toFixed(1)}s;--del:-${(r() * 34).toFixed(1)}s;` +
        `--dx:${(r() * 80 - 40).toFixed(0)}px;--op:${(0.14 + r() * 0.5).toFixed(2)};` +
        `--y0:${(55 + r() * 45).toFixed(0)}vh`;
      motes.appendChild(m);
    }
    return motes;
  }

  /** The people in it: who went in, with whom, and how to say their name. */
  _cast() {
    const s = this.summary;
    const c = COMPANION_BY_SLUG[s.companion] ?? COMPANIONS[0];
    const k = KID_BY_SLUG[s.kid] ?? KIDS[0];
    const first = k.name.split(' ')[0];
    // Pronouns come from the Kid record (schema.js KIDS[].pronouns) — never inferred from a
    // name. This line used to hardcode "She" and printed it for every Kid.
    const pr = k.pronouns || { s: 'they', o: 'them', p: 'their', r: 'themselves', plural: true };
    const region = REGION_NAMES[s.regionId] ?? s.meta.name;
    /* Over a wire the way out is the party's. */
    const run = this.ctx.run;
    const friends = run?.session?.remote ? run.kids.filter(x => !x.gone).map(x => run.kidNameOf(x).split(' ')[0]) : [];
    const together = friends.length > 1
      ? `${friends.slice(0, -1).join(', ')} and ${friends[friends.length - 1]} and their Companions`
      : `${first} and ${c.name}`;
    return { c, k, first, pr, region, together };
  }

  /* ═══ top: the headline, in the cartouche ════════════════════════════════ */
  _buildHead() {
    const s = this.summary;
    const { c, first, region, together } = this._cast();

    /**
     * THE HEART IS THE ENDING, and this screen used to print the same headline
     * for it as for any other cleared wing.
     *
     * "You got one out" is the right thing to say about a Companion freed from
     * the Foyer. It is the wrong thing to say about the Keeper, because §57 of
     * the Heart chapter is explicit that the important event is not that a
     * monster died: "The house has been forced to allow a choice it was
     * designed to prevent." The Keeper does not die. It comes apart into doors,
     * blankets, keys and soft blue light, and the last exit unlocks.
     */
    const endedTheHouse = this.won && s.regionId === 'heart';
    const [kicker, title, lede] = endedTheHouse
      ? ['The Heart of the House',
         'The door opens outward.',
         `The Keeper has let go of the locks. The gate opens both ways.
            Warm beds and water remain for visitors, and nobody has to stay.`]
      : this.won && isDemoBuild()
      ? [`Wing ${s.wing} &middot; ${esc(region)}`,
         'That is the end of the demo.',
         `${esc(together)} reach the open way together. The house has twelve more
            wings. Wishlist Midnight Menagerie on Steam to walk them.`]
      : this.won
      ? [`Wing ${s.wing} &middot; ${esc(region)}`,
         'You made it out.',
         `${esc(together)} reach the open way together.`]
      : [`Wing ${s.wing} &middot; ${esc(region)}`,
         'The candle goes out.',
         `${esc(first)} and ${esc(c.name)} get out. ${esc(s.killedBy.replace(/^the /, 'The '))} keeps the room.
            Your recorded discoveries stay with you.`];

    const head = el('header', 'go-head kit-titleblock kit-titleblock--compact');
    // The Heart's lede is three sentences; it gets the full-height plaque and
    // is allowed to wrap inside it.
    if (endedTheHouse) head.classList.add('is-long');
    head.innerHTML = `
      <span class="go-ribbon kit-ribbon">${this.won ? 'Out of the house' : 'Expedition over'}</span>
      <h1 class="go-title kit-cartouche__title">${title}</h1>
      <p class="go-lede kit-cartouche__sub">${lede}</p>
      <p class="go-kicker kit-titleblock__note">${kicker}</p>`;
    return head;
  }

  /* ═══ left: the beat ═════════════════════════════════════════════════════ */
  _buildBeat() {
    const s = this.summary;
    const { c, k, first, pr } = this._cast();

    const beat = el('section', 'go-beat');
    beat.setAttribute('aria-label', this.won ? 'Expedition succeeded' : 'Expedition failed');

    /* --- the memorial: the two of them framed, the candle between -------- */
    const stage = el('div', 'go-stage');

    const kid = el('figure', 'go-portrait go-portrait--kid');
    const kidPic = el('div', 'go-portrait__pic kit-frame kit-frame--over');
    const kidArt = el('div', 'go-portrait__art');
    kidArt.appendChild(kidPortrait({ ...k, petKind: k.petKind }, { w: 360, h: 480 }));
    kidPic.appendChild(kidArt);
    kid.appendChild(kidPic);
    kid.appendChild(el('figcaption', 'go-portrait__plate go-who__txt kit-plate',
      `<b class="kit-plate__name">${esc(k.name)}</b>`
      + `<span class="kit-plate__epithet"><span>with ${esc(c.name)}</span><span>${TERMS.ascension} ${s.haunt}</span></span>`));
    stage.appendChild(kid);

    // The candle: the board's own painted one. It burns just long enough to be
    // noticed and then goes out (`_snuff`); the smoke starts at its wick.
    const flame = el('div', 'go-candle');
    flame.innerHTML = `
      <span class="go-halo" aria-hidden="true"></span>
      <i class="go-candle__prop kit-prop kit-prop--candle" aria-hidden="true"></i>
      <svg class="go-smoke" viewBox="0 0 60 220" aria-hidden="true">
        <path d="M30 214c-15-22 13-34 0-58s16-30 2-54 12-26-4-48" pathLength="100"/>
        <path d="M30 212c13-20-11-30 2-52s-12-28 3-50" pathLength="100"/>
      </svg>`;
    stage.appendChild(flame);

    // the Companion: lit and shimmering on a win, tired and cold on a loss
    const plate = el('figure', 'go-portrait go-portrait--pet go-plate' + (this.won ? '' : ' is-spent'));
    const pic = el('div', 'go-portrait__pic kit-frame kit-frame--over');
    const pf = companionPortrait({
      slug: c.slug, variant: '-card', locked: false, parallax: 0.6, shimmer: this.won,
    });
    this._portraits.push(pf);
    const art = el('div', 'go-portrait__art');
    art.appendChild(pf.el);
    pic.appendChild(art);
    plate.appendChild(pic);
    plate.appendChild(el('figcaption', 'go-plate__cap go-portrait__plate kit-plate',
      this.won
        ? `<b class="kit-plate__name">${esc(c.name)}</b><span class="kit-plate__epithet">${esc(c.title)} &mdash; out</span>`
        : `<b class="kit-plate__name">${esc(c.name)}</b><span class="kit-plate__epithet">ready for another expedition</span>`));
    stage.appendChild(plate);
    beat.appendChild(stage);

    /* --- three stanzas, on ONE gold-railed panel with the star on its rail:
           what you found, what you lost and how far the survey got, and the
           pet you did not reach, parted by engraved rules with air between
           them (round 4: three small boxes of tight bullets read as a form) */
    const stanzas = el('div', 'go-stanzas kit-panel');
    stanzas.dataset.medal = 'star';

    const found = [];
    if (s.freedThisRun.length) {
      found.push(`${plural(s.freedThisRun.length, 'Companion')} freed &mdash; ` +
        s.freedThisRun.map((sl) => esc(COMPANION_BY_SLUG[sl]?.name ?? sl)).join(', '));
    }
    found.push(`${plural(s.wingsThisRun, 'wing')} of the house explored`);
    if (s.cluesFound) found.push(`${plural(s.cluesFound, 'Clue')} found this expedition`);
    if (s.bigScares) found.push(`${plural(s.bigScares, 'Big Scare')} survived`);
    stanzas.appendChild(this._stanza('found', 'What you found', found, 'star'));

    const lost = this.won
      ? [
          `${TERMS.gold} spent and ${TERMS.potion}s eaten &mdash; worth it`,
          `Gear used up on the way in`,
          `The route stays drawn. The house cannot un-draw it.`,
        ]
      : [
          `This expedition's ${TERMS.card}s &mdash; <b class="go-num" data-deck-count>&hellip;</b>`,
          // The count arrives later (`_hydrateKeepsakes`), so the noun has to be
          // patched with it — printed flat this read "1 Keepsakes".
          `<b class="go-num" data-relic-count>&hellip;</b> <span data-relic-noun>${TERMS.relic}s</span> from this expedition`,
          `<b class="go-num">${s.gold}</b> ${TERMS.gold} from this expedition`,
          `${TERMS.potion}s and Gear uses. Gear can be packed again.`,
        ];
    const lostPanel = this._stanza('lost', this.won ? 'What it cost' : 'What resets', lost, 'shield');
    // ...and how far the survey got before it did: the blueprint band is drawn
    // along the foot of this panel.
    lostPanel.appendChild(this._buildBlueprint());
    stanzas.appendChild(lostPanel);

    const petLine = s.petHome
      ? s.storyMemory
        ? `<b>${esc(k.pet)}</b> is home. This earlier-night expedition has not changed that. The open House welcomes visits.`
        : `<b>${esc(k.pet)}</b> is home with ${esc(first)}. The open House welcomes visits.`
      : Save.data.narrative.pets[k.slug] === 'found'
        ? `<b>${esc(k.pet)}</b> is safe in the quiet animal room. ${esc(first)} found ${esc(k.pet)}; that reunion is kept. The way home is the next step.`
        : `<b>${esc(k.pet)}</b> is still missing. ${esc(first)} can keep searching on another expedition. There is no pet-loss timer.`;
    const pet = el('div', `go-stanza go-stanza--pet${s.petHome ? ' is-home' : ''}`);
    pet.innerHTML =
      `<h2 class="go-sh kit-heading">${s.petHome ? 'Home' : 'The search'}</h2>` +
      `<div class="go-pet">
         <span class="go-pet__snap"></span>
         <p class="go-pet__text">${petLine}</p>
       </div>`;
    /* The brass collar tag with a species glyph on it was a symbol standing in
       for a picture. On the one beat in the whole game that is about this
       animal specifically, the photograph goes here instead — hung in the same
       gold frame as the two who went in. */
    pet.querySelector('.go-pet__snap').appendChild(petPortrait(k.slug));
    stanzas.appendChild(pet);

    beat.appendChild(stanzas);
    // The blueprint band sits under the supported wings-explored
    // number in the ledger (_buildLedger), not in this column.
    return beat;
  }

  /**
   * The blueprint band. On a win a wing fills in and the count ticks up; on a
   * loss the same drawing shows exactly how far the kids actually got.
   * The crop rectangle comes from mapgen so this band and the map screen are
   * always looking at the same piece of paper.
   */
  _buildBlueprint() {
    const s = this.summary;
    const band = el('div', 'go-bp');
    let plan;
    try { plan = blueprintPlan(s.regionId, 3.6); } catch { plan = null; }

    const label = this.won
      ? `The blueprint fills in &mdash; ${esc(REGION_NAMES[s.regionId] ?? s.meta.name)}`
      : `As far as we got &mdash; ${esc(REGION_NAMES[s.regionId] ?? s.meta.name)}`;

    band.innerHTML = `
      <div class="go-bp__frame kit-frame kit-frame--over">
        <div class="go-bp__paper go-bp__paper--route">
          ${plan ? `<img class="go-bp__img" src="${esc(new URL('../../' + plan.url, import.meta.url).href)}"
               alt="" decoding="async" width="${MASTER.w}" height="${MASTER.h}"
               style="width:${(MASTER.w / plan.sw * 100).toFixed(3)}%;
                      transform:translate(${(-plan.sx / MASTER.w * 100).toFixed(3)}%,
                                          ${(-plan.sy / MASTER.h * 100).toFixed(3)}%)">` : ''}
          <span class="go-bp__wash"></span>
          ${routeSvg(s.wingsThisRun, this.won, s.seed)}
          <span class="go-bp__mark" aria-hidden="true"></span>
        </div>
      </div>
      <div class="go-bp__meta">
        <span class="go-bp__label">${label}</span>
        <span class="go-bp__count"><b>${s.wingsMapped}</b> / ${REGION_ORDER.length} wings drawn</span>
      </div>`;
    return band;
  }

  _stanza(kind, title, lines, medal) {
    // a section of the one panel (_buildBeat), which wears the medallion on its
    // rail; `medal` is kept for callers, and names nothing a section draws now
    void medal;
    const n = el('div', `go-stanza go-stanza--${kind}`);
    n.innerHTML = `<h2 class="go-sh kit-heading">${esc(title)}</h2><ul>${
      lines.map((l) => `<li>${l}</li>`).join('')}</ul>`;
    return n;
  }

  /* ═══ right: the ledger, and the middle of the board ═════════════════════
     Round 5 (CEDAR's triptych): the record is no longer a pile of plaques down
     the middle. The ledger panel on the right carries what you finished WITH
     — the Courage left on the fights' gauge and the seed that runs this house
     again in its head, then the final Tricks and the Keepsakes. The middle of
     the board, under the two who went in, is ONE focal point: a carved shelf
     with the Trick that worked hardest centred on its pedestal under its
     ribbon, a framed HOW FAR plaque with its large numeral to the left of it
     and the line that says why on a framed plate to the right. Under it all
     the numbers, on one gilt-rimmed plate, each with its engraved mark. */
  _buildLedger() {
    const s = this.summary;
    const { region } = this._cast();
    const out = document.createDocumentFragment();

    const led = el('section', 'go-ledger kit-panel');
    led.dataset.medal = 'moon';
    led.setAttribute('aria-label', 'Expedition record');

    /* --- its head: Courage on the fights' gauge, the seed on its brass plate */
    const hpK = Math.max(0, Math.min(1, s.hp / s.maxHp));
    const head = el('div', 'go-ledhead', `
      <div class="go-courage">
        <span class="go-lbl">${TERMS.hp}</span>
        <div class="go-courage__track kit-tube kit-tube--warm"><i class="kit-tube__fill" style="transform:scaleX(${hpK.toFixed(3)})"></i></div>
        <span class="go-courage__n">${s.hp} / ${s.maxHp}</span>
        <em class="go-courage__note">${this.won ? 'walked out with it' : 'the candle ran out'}</em>
      </div>
      <div class="go-seed">
        <span class="go-lbl">Seed</span>
        <span class="go-seed__row"><code class="go-seed__val">${formatSeed(s.seed)}</code>
        <button type="button" class="go-seed__copy kit-plate">Copy</button></span>
        <span class="go-seed__hint">Use this seed to start another expedition.</span>
      </div>`);
    led.appendChild(head);

    /* --- the numbers, on one gilt-rimmed plate, each with its engraved mark */
    const grid = el('div', 'go-stats kit-stats kit-stats--plate');
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'The numbers');
    const G = STAT_GLYPH;
    const stat = (label, value, glyph) =>
      `<div class="go-stat"><span class="go-stat__ico" aria-hidden="true">${glyph}</span>`
      + `<span class="go-lbl kit-stats__label">${esc(label)}</span>`
      + `<b class="kit-stats__value">${esc(value)}</b></div>`;
    grid.innerHTML =
      stat(`${TERMS.combat}s won`, s.scuffles, nodeSymbol(NodeType.SCUFFLE, 20)) +
      stat(`${TERMS.elite}s`, s.bigScares, nodeSymbol(NodeType.BIG_SCARE, 20)) +
      stat('Curiosities', s.curiosity, nodeSymbol(NodeType.CURIOSITY, 20)) +
      stat('Naps taken', s.safeRooms, nodeSymbol(NodeType.SAFE, 20)) +
      stat(`${TERMS.card}s played`, s.cardsPlay, G.card) +
      stat('Damage dealt', s.damage, G.strike) +
      stat(TERMS.gold, s.gold, G.button) +
      stat('Turns taken', s.turns, G.glass);

    /* --- final deck ------------------------------------------------------- */
    const deck = el('div', 'go-block go-block--deck');
    deck.innerHTML =
      `<h2 class="go-h kit-heading kit-heading--inline">Final ${TERMS.deck} <em class="go-h__n" data-deck-total></em></h2>` +
      `<div class="go-tricks" role="list"></div>`;
    led.appendChild(deck);
    this._deckHost = deck.querySelector('.go-tricks');
    this._deckTotal = deck.querySelector('[data-deck-total]');

    /* --- keepsakes carried when this expedition ended -------------------- */
    const keep = el('div', 'go-block go-block--keep');
    keep.innerHTML =
      `<h2 class="go-h kit-heading kit-heading--inline">${TERMS.relic}s <em class="go-h__n" data-keep-total></em></h2>` +
      `<div class="go-keeps" role="list"></div>`;
    led.appendChild(keep);
    this._keepHost = keep.querySelector('.go-keeps');
    this._keepTotal = keep.querySelector('[data-keep-total]');

    /* --- the two lists FOLDED, one page at a time ----------------------------
       Round 26 graft (MADDERROSE's): at the Deck's 1280 the ledger ran a
       two-column list of sixteen-odd Tricks AND the Keepsakes to its foot in
       small type -- "overpacked", both survey judges. So when there are both,
       they are two pages of one record behind the board's gilt tabs
       (ui/kit.css .kit-tabs): the Tricks open, the Keepsakes a press away,
       and whichever is open has the whole height to set its type at a size
       the Deck reads, a Keepsake's own words under its name. An empty pocket
       is one line, so with nothing kept there is nothing to fold and both
       stand as before. */
    const fold = el('nav', 'go-fold kit-tabs');
    fold.setAttribute('role', 'tablist');
    fold.setAttribute('aria-label', 'The record');
    fold.hidden = true;
    const tab = (which, label) => {
      const b = el('button', 'go-fold__tab kit-tab');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.fold = which;
      b.innerHTML = `<span class="go-fold__name">${esc(label)}</span><em class="go-fold__n"></em>`;
      b.addEventListener('click', () => this._setFold(which, true));
      b.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        this._setFold(which === 'deck' ? 'keep' : 'deck', true);
      });
      fold.appendChild(b);
      return b;
    };
    deck.id = 'go-page-deck'; keep.id = 'go-page-keep';
    const tDeck = tab('deck', `Final ${TERMS.deck}`);
    const tKeep = tab('keep', `${TERMS.relic}s`);
    tDeck.setAttribute('aria-controls', deck.id);
    tKeep.setAttribute('aria-controls', keep.id);
    led.insertBefore(fold, deck);
    this._fold = { led, fold, deck, keep, tDeck, tKeep };

    /* --- the triptych, on one carved shelf -------------------------------- */
    const altar = el('div', 'go-altar');
    const reach = el('div', 'go-reach go-tri', `
      <span class="go-tri__h">How far</span>
      <b class="go-reach__n">${s.wingsThisRun}</b>
      <span class="go-reach__unit">${word(s.wingsThisRun, 'wing')} explored</span>
      <i class="go-tri__rule" aria-hidden="true"></i>
      <span class="go-reach__where">${esc(region)}</span>
      <span class="go-reach__wing">Wing ${s.wing}</span>`);
    reach.setAttribute('role', 'group');
    reach.setAttribute('aria-label', `${plural(s.wingsThisRun, 'wing')} explored, in ${region}, wing ${s.wing}`);
    out.appendChild(reach);
    // Round 26: over each flank of the shelf, on the wall the shelf leaves
    // bare, one of the house's own pictures on its cord (ui/hang.js): the
    // mansion over HOW FAR, and over the line that says why, a portrait of one
    // of the menagerie the house still keeps. The room's own pictures hung
    // here before, painted into the wall, and were read as smears. Round 26
    // graft: both hang from the cornice -- the shelf the two who went in
    // stand on -- clear of their plaques, at one height, or neither does
    // (_hangPictures).
    /* ROUND 40 (AVENTURINE): the centre is ONE shrine -- the card on its
       pedestal in the middle of a framed niche, the line that says why under
       its plate, HOW FAR engraved along the niche's foot -- and the two
       pictures hang in the niche's own flanks beside the card, each on its
       cord from the niche's head, whole (_hangPictures). Two of the
       family, so the flanks match. No painting is named (Josh, 2026-10-21):
       no plate under either frame. */

    const mvp = el('div', 'go-block go-block--mvp');
    // A museum piece: the card in its frame on its gilt pedestal, its label on
    // the ribbon over it; what the run made of it is the plate to its right.
    mvp.innerHTML = `<div class="go-mvp"><div class="go-mvp__slot kit-cards"></div></div>
      <h2 class="go-h go-mvp__h kit-plate"><b class="kit-plate__name">From your final deck</b><span class="kit-plate__epithet go-h__n" data-mvp-n></span></h2>`;
    this._mvpSlot = mvp.querySelector('.go-mvp__slot');
    this._mvpN = mvp.querySelector('[data-mvp-n]');
    this._mvpBlock = mvp;
    mvp.hidden = true;
    altar.appendChild(mvp);

    const said = el('div', 'go-said go-tri', `<i class="go-said__mark" aria-hidden="true"></i><p class="go-mvp__note"></p><i class="go-tri__rule" aria-hidden="true"></i>`);
    said.hidden = true;
    this._mvpNote = said.querySelector('.go-mvp__note');
    this._mvpSaid = said;
    altar.appendChild(said);

    const shelf = el('i', 'go-altar__shelf kit-ledge');
    shelf.setAttribute('aria-hidden', 'true');
    altar.appendChild(shelf);
    altar.classList.add('go-shrine');
    altar.insertAdjacentHTML('beforeend', houseGallery('family', ['go-hang go-hang--l', 'go-hang go-hang--r']));

    out.appendChild(led);
    out.appendChild(altar);
    out.appendChild(grid);
    return out;
  }

  /* ═══ real card + relic data ═════════════════════════════════════════════
     Both modules belong to other agents and may not exist yet, so every hop is
     guarded and the screen is already complete before any of it resolves.
     ═══════════════════════════════════════════════════════════════════════ */
  async _hydrateCards() {
    const s = this.summary;
    let cards = null;

    // `run.deck` is a list of INSTANCES — `{uid, id, upgraded}` — not CardDefs.
    // Printing them straight is what put `bones/bite ×4` and a card face reading
    // BONES/BITE on the most emotional screen in the game, and left the closing
    // line with an empty name slot where `def.name` should have been. Resolve
    // every entry to its real definition first; anything that will not resolve
    // is dropped rather than printed as an id.
    if (Array.isArray(s.deck) && s.deck.length) {
      try {
        const { cardById } = await import('../data/cards.js');
        cards = s.deck.map((c) => resolveCard(c, cardById)).filter(Boolean);
      } catch { cards = null; }
    }

    if (!cards || !cards.length) {
      try {
        const mod = await import('../data/cards.js');
        const start = mod.startingDeckFor?.(s.companion) ?? [];
        const pool  = mod.poolFor?.(s.companion) ?? [];
        const shared = mod.sharedPool?.() ?? [];
        const rng = new RNG(hashSeed(`${s.seed}:deck`));
        const picked = [];
        const bag = [...pool, ...shared].filter(Boolean);
        const extra = bag.length ? 5 + rng.int(7) : 0;
        for (let i = 0; i < extra; i++) picked.push(bag[rng.int(bag.length)]);
        cards = [...start, ...picked].filter(Boolean)
          .map((def) => ({ def, upgraded: false }));
      } catch { cards = []; }
    }
    if (this._dead) return;

    if (cards.length) this._renderDeck(cards);
    else this._renderDeckFallback();

    await this._hydrateKeepsakes();
  }

  /** @param {{def:object, upgraded:boolean}[]} cards */
  _renderDeck(cards) {
    const host = this._deckHost;
    if (!host) return;
    // Scratch and Scratch+ are different Tricks to a player, so they are
    // different rows — keyed on the pair, not on the id alone.
    const counts = new Map();
    for (const c of cards) {
      if (!c?.def?.name) continue;
      const key = `${c.def.id}${c.upgraded ? '+' : ''}`;
      const hit = counts.get(key);
      if (hit) hit.n++; else counts.set(key, { n: 1, def: c.def, upgraded: !!c.upgraded });
    }
    const rows = [...counts.values()].sort((a, b) =>
      (b.n - a.n) || String(a.def.name).localeCompare(String(b.def.name)));

    // Each Trick on a nameplate, its cost struck as a gold coin.
    host.innerHTML = rows.map(({ n, def, upgraded }) => `
      <span class="go-trick kit-plate" role="listitem"${upgraded ? ' data-up="1"' : ''}
            data-type="${esc(def.type || 'skill')}" data-rarity="${esc(def.rarity || 'common')}">
        <i class="go-trick__cost">${def.cost < 0 ? 'X' : (def.cost ?? 1)}</i>
        <b class="go-trick__name">${esc(def.name)}${upgraded ? '<u>+</u>' : ''}</b>
        ${n > 1 ? `<em class="go-trick__n">&#215;${n}</em>` : ''}
      </span>`).join('');

    const total = rows.reduce((t, r) => t + r.n, 0);
    if (this._deckTotal) this._deckTotal.textContent = `${total} ${TERMS.deck}`;
    const el0 = this.root?.querySelector('[data-deck-count]');
    if (el0) el0.textContent = String(total);

    this._renderMvp(rows);
  }

  /** No card module at all: still show a real, readable list rather than nothing. */
  _renderDeckFallback() {
    const host = this._deckHost;
    if (!host) return;
    const rows = [
      { n: 5, def: { name: 'Scratch', type: 'attack', rarity: 'basic', cost: 1 } },
      { n: 4, def: { name: 'Curl Up', type: 'skill', rarity: 'basic', cost: 1 } },
      { n: 1, def: { name: 'Boo!', type: 'skill', rarity: 'special', cost: 1 } },
    ];
    host.innerHTML = rows.map(({ n, def }) => `
      <span class="go-trick kit-plate" role="listitem" data-type="${def.type}" data-rarity="${def.rarity}">
        <i class="go-trick__cost">${def.cost}</i><b class="go-trick__name">${def.name}</b>
        ${n > 1 ? `<em class="go-trick__n">&#215;${n}</em>` : ''}</span>`).join('');
    const total = rows.reduce((t, r) => t + r.n, 0);
    if (this._deckTotal) this._deckTotal.textContent = `${total} ${TERMS.deck}`;
    const el0 = this.root?.querySelector('[data-deck-count]');
    if (el0) el0.textContent = String(total);
  }

  /** One real CardView: the Trick the run leaned on hardest. */
  async _renderMvp(rows) {
    const pick = rows.find((r) => r.def?.id && r.def.rarity !== 'basic') || rows[0];
    if (!pick?.def?.id || !this._mvpSlot) return;
    try {
      await ensureCss(CSS_CARD);
      const { CardView } = await import('../ui/card.js');
      if (this._dead || !this._mvpSlot) return;
      const view = new CardView(pick.def, {
        uid: `go-${pick.def.id}`,
        upgraded: !!pick.upgraded,
        largeText: !!Save?.settings?.largeText,
        reduceMotion: reduceMotion(),
      });
      this._cards.push(view);
      /* The slot's height comes off `--card-w`, NOT off `--card-h`. `--card-w`
         is responsive now (`clamp(150px, min(13.5vw, 27vh), 224px)`) while
         `--card-h` is still a flat 312px, so the pair no longer describes one
         rectangle: at 1280x720 the old maths reserved a 187px-tall box for a
         144px-tall card and the MVP sat in a hole. `--card-aspect` is the
         authored ratio, so deriving the height from the width keeps the box on
         the card at every viewport. */
      // The scale is the board's to choose (gameover.css `--go-mvp-s`), so a
      // short panel can hang a smaller card instead of pushing the shelf off it.
      const S = 'var(--go-mvp-s, 0.6)';
      this._mvpSlot.style.width  = `calc(var(--card-w) * ${S})`;
      this._mvpSlot.style.height = `calc(var(--card-w) / var(--card-aspect) * ${S})`;
      this._mvpSlot.appendChild(view.el);
      // It is shown to be READ, at the reward's scale: the rules never print
      // smaller than a full-size card prints them. Re-fitted whenever the slot
      // changes size, since a stylesheet landing late restyles the board.
      const slot = this._mvpSlot;
      const fit = () => fitCardToSlot(view, slot, { legibleAt: 224, rulesPx: [12.5, 15] });
      fit();
      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(() => { if (!this._dead) fit(); });
        ro.observe(slot);
        this._offs.push(() => ro.disconnect());
      }

      /* This used to read "played 21×" off `new RNG(seed).int(38)` — a number
         invented on the spot and printed as a statistic on the screen a player
         screenshots. Neither the run nor the engine keeps a per-Trick play
         count (the ask is in docs/NOTES.md), so the chip now states the one
         thing that IS true: how many copies of it you finished the night with. */
      const name = esc(pick.def.name) + (pick.upgraded ? '+' : '');
      if (this._mvpN) {
        this._mvpN.textContent = pick.n > 1
          ? `${pick.n} copies` : String(pick.def.rarity || 'common');
      }
      if (this._mvpNote) {
        this._mvpNote.innerHTML = `<b>${name}</b> was in your final deck. You can read its rules here.`;
      }
      this._mvpBlock.hidden = false;
      if (this._mvpSaid) this._mvpSaid.hidden = false;
      requestAnimationFrame(() => this._hangPictures());
    } catch { /* card-feel's renderer is not available; the list above stands */ }
  }

  /**
   * Keepsakes come off `ctx.run.relics` — that is the seam meta-run owns.
   *
   * WHAT THIS USED TO DO, and why it mattered. `s.relics` was null both when
   * there was no run and when the run had simply kept nothing, and the `if
   * (!list)` below then sampled the fallback table in BOTH cases. So a player
   * who reached the Butler carrying nothing was shown a shelf of three to six
   * Keepsakes they had never held, five of which did not exist in the game, on
   * the one screen in the build whose whole job is to be the true account of
   * the run. The mocked flag needed for the distinction was already computed
   * one method up and simply never consulted.
   *
   * Now: a run's own list is printed, empty or not, and the mock is only ever
   * reached on the standalone deep link.
   */
  async _hydrateKeepsakes() {
    const s = this.summary;
    let list = Array.isArray(s.relics) ? s.relics : null;
    if (!list) list = s.mocked ? await this._mockKeepsakes() : [];
    // Each Keepsake is its own small painted object in the house's velvet well,
    // as it is under Mr. Moth's glass (round 19: two of them used to fall back
    // to a placeholder star). The table is optional; a blank roundel is not.
    let pic = null;
    try {
      const o = await import('../ui/objects.js');
      pic = (id) => o.objectHtml(o.keepsakeKey(id), { well: false });
    } catch { pic = null; }
    if (this._dead || !this._keepHost) return;

    if (!list.length) {
      // An empty shelf is a real outcome and gets a real sentence. It must not
      // silently look like a section that failed to load.
      this._keepHost.removeAttribute('role');
      this._keepHost.innerHTML =
        `<p class="go-keeps__none">You carried no Keepsakes when this expedition ended.</p>`;
    } else {
      this._keepHost.setAttribute('role', 'list');
      // Round 26 ("overpacked at 1280", both judges): each Keepsake is its
      // painted object and its name, two to a row; what it did is read on
      // demand -- the Keepsake's own tablet on hover or focus (ui/tooltip.js
      // data-tip-keepsake), and always to a screen reader.
      this._keepHost.innerHTML = list.map((r) => `
        <span class="go-keep" role="listitem" tabindex="0" data-rarity="${esc(r.rarity || 'common')}"${r.id ? ` data-tip-keepsake="${esc(r.id)}" data-tip-placement="left"` : ''}>
          <i class="go-keep__sigil kit-hw-well" aria-hidden="true">${pic && r.id ? pic(r.id) : ''}</i>
          <b>${esc(r.name ?? r.id)}</b>
          <em class="go-keep__desc">${esc(r.desc ?? r.text ?? '')}</em>
        </span>`).join('');
    }
    if (this._keepTotal) this._keepTotal.textContent = list.length ? `${list.length} carried` : 'none carried';
    // Both lists filled: fold them into two pages, the Tricks open.
    if (this._fold) {
      this._fold.tKeep.querySelector('.go-fold__n').textContent = this._keepTotal?.textContent || '';
      this._fold.tDeck.querySelector('.go-fold__n').textContent = this._deckTotal?.textContent || '';
      if (list.length) this._setFold(this._fold.led.dataset.fold || 'deck');
      else this._setFold(null);
    }
    const el0 = this.root?.querySelector('[data-relic-count]');
    if (el0) el0.textContent = String(list.length);
    const noun = this.root?.querySelector('[data-relic-noun]');
    if (noun) noun.textContent = word(list.length, TERMS.relic);
  }

  /** Open one page of the folded record ('deck' | 'keep'), or unfold (null). */
  _setFold(which, focus = false) {
    const F = this._fold;
    if (!F) return;
    F.fold.hidden = !which;
    if (which) F.led.dataset.fold = which; else delete F.led.dataset.fold;
    for (const [t, page, k] of [[F.tDeck, F.deck, 'deck'], [F.tKeep, F.keep, 'keep']]) {
      const on = !which || which === k;
      page.hidden = !on;
      if (which) page.setAttribute('role', 'tabpanel'); else page.removeAttribute('role');
      t.setAttribute('aria-selected', String(which === k));
      t.tabIndex = which === k ? 0 : -1;
      if (focus && which === k) t.focus({ preventScroll: true });
    }
  }

  /**
   * The two pictures over the shelf's flanks (round 26 graft; both judges:
   * the mansion "sits on top of the HOW FAR plaque", and at 1280 the portrait
   * dropped while the mansion stayed, leaving the middle lopsided). Each hangs
   * on its cord from the cornice -- the shelf the two who went in stand on --
   * its frame's foot a clear gap above its plaque, and both frames are one
   * height: the tallest the shorter of the two bays takes. When that bay is
   * too short for a picture to read (the Deck's 800), NEITHER hangs. Measured
   * in layout space (offsetTop), so the board's entrance, which slides the
   * shelf and the plaques in, never skews it.
   */
  _hangPictures() {
    const b = this._board;
    if (!b || this._dead) return;
    const altar = b.querySelector('.go-altar');
    const figs = altar ? [...altar.querySelectorAll(':scope > .go-hang')] : [];
    if (!figs.length) return;
    const mvp = this._mvpBlock;
    const said = this._mvpSaid;
    const show = (on) => { for (const f of figs) f.hidden = !on; };
    if (!mvp || mvp.hidden || !altar.offsetWidth) { show(false); return; }
    /* ROUND 40: each picture hangs in its own flank of the shrine, beside
       the card: as wide as the flank lets it and as tall as the flank is
       deep, its cord from the shrine's head, its frame clear of the line
       that says why. Measured in the shrine's own box. (No plate under it
       since 2026-10-21, so the frame takes the height the plate had.) */
    const pad = parseFloat(getComputedStyle(altar).getPropertyValue('--shrine-in')) || 22;
    const head = pad + 20;
    const floor = (said && !said.hidden ? said.offsetTop : mvp.offsetTop + mvp.offsetHeight) - 10;
    const bays = [
      [pad, mvp.offsetLeft - 8],
      [mvp.offsetLeft + mvp.offsetWidth + 8, altar.clientWidth - pad],
    ];
    const kOf = (f) => {
      const img = f.querySelector('.kit-hang__pic');
      const ar = String(getComputedStyle(img).aspectRatio || '').split('/').map(Number);
      const a = ar.length === 2 && ar[0] && ar[1] ? ar[1] / ar[0] : 1.25;
      return { a, rim: .085, k: a + 2 * .085 };
    };
    show(true);
    const CORD = 18;
    const size = (f, i) => {
      const [l, r] = bays[i % 2];
      const bayW = Math.max(0, r - l);
      const { k, rim } = kOf(f);
      let w = Math.min(bayW / (1 + 2 * rim) - 6, 240);
      // as tall as the flank is deep, its moulding's foot 10 px over the floor
      // (k is the framed height per px of width, both rims in it)
      const wh = (floor - head - CORD - 10) / k;
      if (wh < w) w = wh;
      return { f, w, l, r, rim };
    };
    const ws = figs.map((f, i) => size(f, i));
    if (Math.min(...ws.map(x => x.w)) < 60) { show(false); return; }
    /* a frame its flank's width holds shorter than the flank is deep hangs on
       a longer cord, down the bare wall where its plate used to hang: its
       middle level with the card's (the gallery's line), never lower than the
       middle of the wall it has -- both by the same drop, so the pair hang
       level. Layout space, as above. */
    const room = floor - head - CORD - 10;
    const offTop = (n) => { let y = 0; for (; n && n !== altar; n = n.offsetParent) y += n.offsetTop; return n ? y : NaN; };
    const slot = this._mvpSlot;
    const cardMid = slot && slot.offsetHeight ? offTop(slot) + slot.offsetHeight / 2 : NaN;
    const drop = Math.max(0, Math.min(...ws.map(({ f, w }) => {
      const h = w * kOf(f).k;
      const mid = (room - h) / 2;
      return Number.isFinite(cardMid) ? Math.min(mid, cardMid - (head + CORD + h / 2)) : 0;
    })));
    for (const { f, w, l, r, rim } of ws) {
      f.style.setProperty('--hang-w', `${w.toFixed(1)}px`);
      f.style.left = `${((l + r) / 2).toFixed(1)}px`;
      f.style.top = `${(head + CORD + drop + w * rim).toFixed(1)}px`;
      f.style.bottom = 'auto';
      f.style.setProperty('--go-cord', `${(CORD + drop + w * rim * .7).toFixed(1)}px`);
    }
  }

  /**
   * The shelf for a deep link with no run behind it.
   *
   * Sourced from the REAL table, deterministically from the seed — the same
   * move `_hydrateCards` makes for the deck one block up, and the same promise
   * this file's header makes about everything on the screen ("the mock is
   * generated from the same real card data the run would have used").
   *
   * The starter goes first because a real expedition always leaves with one,
   * so a mock without it is a shelf no run could produce.
   */
  async _mockKeepsakes() {
    let mod;
    try { mod = await import('../data/relics.js'); } catch { return []; }
    const s = this.summary;
    const rng = new RNG(hashSeed(`${s.seed}:keeps`));
    const start = mod.starterKeepsake?.(s.companion) || null;
    const pool = (mod.RELICS || []).filter(
      (r) => r.rarity !== 'starter' && r.id !== start?.id);
    const rest = rng.sample(pool, Math.min(2 + rng.int(4), pool.length));
    return [start, ...rest].filter(Boolean);
  }

  /* ═══ footer ═════════════════════════════════════════════════════════════ */
  /** The three ways out, as the kit's buttons: the way home is the lit
   *  cartouche with the Kid board's round button on its end, the other two
   *  the same plate unlit. */
  _buildFoot() {
    const f = el('footer', 'go-foot');
    const nav = el('nav', 'go-acts');
    nav.setAttribute('aria-label', 'What now');
    // Every way out is a cartouche with the Kid board's round enamel button
    // seated on its end: the two quiet ones on their left ends, the way home on
    // its right, as the board's back and confirm buttons sit.
    const mk = (act, cls, label, hint, glyph) => {
      const b = el('button', `go-btn ${cls}`);
      b.type = 'button';
      b.dataset.act = act;
      b.innerHTML = `<b>${label}</b><em>${hint}</em>`
        + `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${glyph}</i>`;
      return b;
    };
    const home = mk('clubhouse', 'go-btn--primary kit-btn', 'Return to the Clubhouse',
      this.won ? 'pin the photograph to the board' : 'work out what to bring next time', GO_GLYPH.home);
    nav.appendChild(mk('title', 'go-btn--ghost go-btn--title kit-btn kit-btn--quiet', 'Title', 'put the house down for now', GO_GLYPH.title));
    nav.appendChild(mk('again', 'go-btn--ghost go-btn--again kit-btn kit-btn--quiet', 'Go straight back in', 'choose a Kid and a Companion', GO_GLYPH.again));
    nav.appendChild(home);
    f.appendChild(nav);
    this._acts = nav;
    return f;
  }

  /* ═══ behaviour ══════════════════════════════════════════════════════════ */
  _wire() {
    const root = this.root;

    const unlockOnce = () => { try { this.ctx.audio?.unlock?.(); } catch {} };
    root.addEventListener('pointerdown', unlockOnce, { once: true });
    this._offs.push(() => root.removeEventListener('pointerdown', unlockOnce));

    const onAct = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      unlockOnce();
      this._activate(b.dataset.act);
    };
    this._acts.addEventListener('click', onAct);
    this._offs.push(() => this._acts.removeEventListener('click', onAct));
    this._offs.push(rovingFocus(this._acts, '.go-btn', {
      cols: 0, onActivate: (b) => this._activate(b.dataset.act),
    }));

    const copy = this.root.querySelector('.go-seed__copy');
    if (copy) {
      const onCopy = async () => {
        const txt = formatSeed(this.summary.seed);
        try { await navigator.clipboard?.writeText?.(txt); copy.textContent = 'Copied'; }
        catch { copy.textContent = txt; }
        this._timers.push(setTimeout(() => { copy.textContent = 'Copy'; }, 1600));
      };
      copy.addEventListener('click', onCopy);
      this._offs.push(() => copy.removeEventListener('click', onCopy));
    }

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); this._activate('clubhouse'); }
    };
    addEventListener('keydown', onKey);
    this._offs.push(() => removeEventListener('keydown', onKey));

    // land keyboard focus on the primary action, not on the body
    this._timers.push(setTimeout(() => {
      this._acts?.querySelector('.go-btn--primary')?.focus({ preventScroll: true });
    }, reduceMotion() ? 0 : 900));
  }

  _activate(act) {
    try { this.ctx.audio?.play?.('ui:confirm'); } catch {}
    // the run is finished either way — never let a dead run be resumed
    try { Save?.clearRun?.(); } catch {}
    try { this.ctx.run = null; } catch {}
    switch (act) {
      case 'again':  this.ctx.scenes?.go?.('select', { seed: this.summary.seed }); break;
      case 'title':  this.ctx.scenes?.go?.('title', {}); break;
      default:       this.ctx.scenes?.go?.('clubhouse', { panel: this.won ? 'menagerie' : 'board' }); break;
    }
  }

  /** Kill the flame. The single most important two seconds on the defeat screen. */
  _snuff() {
    const cand = this.root?.querySelector('.go-candle');
    if (!cand || cand.classList.contains('is-out')) return;
    cand.classList.add('is-out');
    this.root.classList.add('is-dark');
    try { this.ctx.audio?.play?.('ui:snuff'); } catch {}
  }

  update() { /* every animation here is CSS-composited; nothing runs per frame */ }

  /* ═══ teardown ═══════════════════════════════════════════════════════════ */
  async exit() {
    this._dead = true;
    this._unpauseStage?.();
    this._unpauseStage = null;
    for (const t of this._timers) clearTimeout(t);
    this._timers.length = 0;
    for (const off of this._offs) { try { off(); } catch {} }
    this._offs.length = 0;
    for (const p of this._portraits) { try { p.destroy(); } catch {} }
    this._portraits.length = 0;
    for (const c of this._cards) { try { c.destroy(); } catch {} }
    this._cards.length = 0;
    try { this.ctx.atmosphere?.dread?.(0, 0.4); } catch {}
    this._acts = this._deckHost = this._keepHost = this._board = null;
    this._mvpSlot = this._mvpNote = this._mvpN = this._mvpBlock = this._mvpSaid = null;
    this._deckTotal = this._keepTotal = null;
    this._fold = null;
    this.root.innerHTML = '';
  }
}

export default GameOverScene;

/* ROUND 46 GRAFT 5 (KUNZITE's "As far as we got" strip, in SUGILITE's ink):
   tonight's expedition as its six wings I-VI, each a small plan ruled in
   iron-gall on the blueprint's vellum, the wings crossed washed in gilt, the
   one the candle went out in ringed in red, the ones never reached a pencil
   ghost with a query -- joined by the inked line the party walked. An
   expedition is six wings; `reached` is the wing the run ended in (1-based). */
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
function routeSvg(reached, won, seed) {
  const n = Math.max(6, reached || 1);
  const W = 262, H = 72, cw = 32, ch = 36, top = 7;
  const gap = (W - n * cw) / (n + 1);
  let rs = hashSeed(String(seed ?? 'route')) >>> 0;
  const rnd = () => { rs = (rs * 1664525 + 1013904223) >>> 0; return rs / 4294967296; };
  let out = '';
  const xs = [];
  for (let i = 0; i < n; i++) xs.push(gap + i * (cw + gap));
  for (let i = 0; i + 1 < n; i++) {
    const walked = i + 1 < (won ? n : reached);
    const x0 = xs[i] + cw, x1 = xs[i + 1], y = top + ch / 2;
    out += `<path class="go-rt__walk${walked ? '' : ' is-ghost'}" d="M${(x0 + 1).toFixed(1)} ${y}C${(x0 + gap * .4).toFixed(1)} ${y - 3} ${(x1 - gap * .4).toFixed(1)} ${y + 3} ${(x1 - 1).toFixed(1)} ${y}"/>`;
  }
  for (let i = 0; i < n; i++) {
    const x = xs[i], k = i + 1;
    const state = won ? 'crossed' : k < reached ? 'crossed' : k === reached ? 'ended' : 'ghost';
    const vx = [0.3 + rnd() * 0.12, 0.62 + rnd() * 0.12];
    const hy = 0.42 + rnd() * 0.2;
    let walls = `M${(x + cw * vx[0]).toFixed(1)} ${top}V${(top + ch).toFixed(1)}`;
    walls += `M${(x + cw * vx[1]).toFixed(1)} ${(top + ch * hy).toFixed(1)}V${(top + ch).toFixed(1)}`;
    walls += `M${x} ${(top + ch * hy).toFixed(1)}H${(x + cw * vx[0]).toFixed(1)}`;
    walls += `M${(x + cw * vx[0]).toFixed(1)} ${(top + ch * (hy - .16)).toFixed(1)}H${(x + cw).toFixed(1)}`;
    out += `<g class="go-rt__wing is-${state}">`
      + `<rect class="go-rt__wash" x="${x}" y="${top}" width="${cw}" height="${ch}"/>`
      + `<path class="go-rt__walls" d="${walls}"/>`
      + `<rect class="go-rt__edge" x="${x}" y="${top}" width="${cw}" height="${ch}"/>`
      + (state === 'ghost' ? `<text class="go-rt__q" x="${x + cw / 2}" y="${top + ch / 2 + 6}">?</text>` : '')
      + (state === 'ended' ? `<ellipse class="go-rt__ring" cx="${x + cw / 2}" cy="${top + ch / 2}" rx="${cw * .68}" ry="${ch * .66}" transform="rotate(-8 ${x + cw / 2} ${top + ch / 2})"/>` : '')
      + `<text class="go-rt__n" x="${x + cw / 2}" y="${H - 5}">${ROMAN[i] || k}</text>`
      + '</g>';
  }
  return `<svg class="go-rt" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${out}</svg>`;
}

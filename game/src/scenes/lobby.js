/**
 * The Treehouse — where a networked expedition is assembled. OWNER: frontend.
 *
 * It is the KIDS' place, at night, before anybody goes in: a rope ladder, a
 * torch, and whoever knows the password. That matters for more than flavour —
 * every other screen in the game is inside the house, and this is the one
 * moment the Kids are still outside it and still in charge. Naming it after a
 * room in the mansion (it was "The Parlour" for about an hour) put the meeting
 * point inside the thing they have not entered yet, and made a lobby feel like
 * a hotel booking.
 *
 * `scenes/clubhouse.js` is already "The Menagerie" and is a different place —
 * that is the roster and the board, alone, between runs. This is the same
 * treehouse with your friends in it.
 *
 * `net/lobby.js` was written, documented and tested — 158 checks in
 * `tests/net/` exercise seats, host election, seed derivation and a late
 * joiner — and until 2026-08-30 **nothing in `game/src/` imported it.** There
 * was no host UI, no join UI and no room-code field anywhere in the game, so a
 * player had no way to reach any of it. That is the same shape as the wing
 * conditions and the audio bus (CONTRACTS 54), with one difference worth
 * keeping in mind: this one had tests, so it was not broken. It was unreachable,
 * which looks identical from the outside and is a different thing to fix.
 *
 * ── Why this exists BEFORE Steam ────────────────────────────────────────────
 *
 * The handoff called Steam P2P "the only remaining multiplayer item", which
 * quietly assumed the transport was the last piece. It was not. `SteamTransport`
 * is one file implementing five methods; without a lobby screen it would land
 * and there would still be no way for a player to start a networked game. So
 * the ordering is: lobby first, transport second, and the transport really is a
 * drop-in.
 *
 * ── It works TODAY, which is the point ──────────────────────────────────────
 *
 * `ChannelTransport` is a BroadcastChannel and reaches other TABS on this
 * machine. That is a real wire: two tabs are two Sessions, two Runs and two
 * boards computed independently from one seed, and every desync the lockstep
 * layer can have is reachable from here. Steam P2P swaps one constructor.
 *
 * Deliberately NOT a second party-assembly screen. `scenes/select.js` builds a
 * pass-and-play party on one machine and keeps doing that; this builds a party
 * out of PEOPLE, and the two never meet — `shouldHandOff()` reads
 * `run.session && run.session.remote`, so a lobby run has no veils and a
 * select run has no wire.
 */
import { Scene } from '../core/scenes.js';
import { bus } from '../core/bus.js';
import { clock } from '../core/clock.js';
import { Save } from '../core/save.js';
import { KIDS, COMPANIONS } from '../data/schema.js';
import { MAX_PARTY } from '../combat/engine.js';
import { loadoutFor } from './select.js';
import { Run, canChooseEntry, isDemoBuild } from '../state/run.js';
import { Lobby, seedFromRoom } from '../net/lobby.js';
import { Session } from '../net/session.js';
import { ACT, attachSession } from '../net/actions.js';
import { ChannelTransport, SteamTransport, canChannel, steamNet } from '../net/transport.js';
import { installNetPlate } from '../ui/netplate.js';
import {
  ensureCss, el, reduceMotion,
  availableCompanions, isStarter, warmFaces,
  companionPortrait, kidPortrait, menuArtSrc,
} from '../ui/portrait.js';
import { paintBackdrop, kitDressMarkup } from '../ui/kitboard.js';
import { pauseStageFor } from './_stage.js';

const CSS_KIT   = new URL('../ui/portrait.css', import.meta.url).href;
const CSS_LOBBY = new URL('./lobby.css', import.meta.url).href;

/**
 * The glyphs set in the board's round enamel buttons (ui/kit.css .kit-medallion):
 * flat antique gold with an ink outline, the painted arrow and tick of the Kid
 * board's two corner buttons, and a die for rolling a new password.
 */
const GLYPH = {
  back: '<svg viewBox="0 0 24 24"><path d="M20.5 9.6h-9.2V5.2L3 12l8.3 6.8v-4.4h9.2z"/></svg>',
  onward: '<svg viewBox="0 0 24 24"><path d="M3.5 9.6h9.2V5.2L21 12l-8.3 6.8v-4.4H3.5z"/></svg>',
  ready: '<svg viewBox="0 0 24 24"><path d="M2.8 12.6 6 9.4l4.2 4.2L18 5.8l3.2 3.2-11 11z"/></svg>',
  roll: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm2 3.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zm8 0a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM12 10.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zm-4 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zm8 0a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z"/></svg>',
};

/**
 * The board both states of this screen stand on, as every kit board is laid
 * (ui/kit.css; `RoomScene._shell` in scenes/reward.js is the worked example):
 * the painted room in the dark with its candle and moon light, the vignette,
 * and the select boards' rule, vines, candles and cobwebs at its edges. The
 * room's painting, `lobby.png`, drops into the ground when Josh has made it.
 */
function boardMarkup() {
  /* a string of bulbs, `n` of them, sagging between two nails on the beam */
  const bulbs = (cls, n) => `<div class="kit-bulbs kit-bulbs--candle lo-bulbs ${cls}" style="--n:${n}">`
    + Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join('') + '</div>';
  /* the wall is pushed down into the dark (kit-ground--deep) so the lanterns,
     the candle and the two windows have somewhere to pool their light */
  return '<div class="kit-ground kit-ground--hideout kit-ground--deep lo-ground" aria-hidden="true"><i class="kit-ground__warm"></i><i class="kit-ground__moon"></i></div>'
    + '<div class="lo-vig" aria-hidden="true"></div>'
    /* the treehouse's own corners: a cobweb strung where each post meets the
       roof beam (the posts are painted into hideout.webp) */
    + '<div class="lo-hall" aria-hidden="true">'
    /* the tree the treehouse is built round, whole: up through the floor
       behind the stage, its bough sawn off where the roof passes it and its
       roots out over the boards. The lantern hangs on it, the candle stands
       in front of it. */
    + '<i class="kit-bole lo-bole"></i>'
    /* the lookout, beside the framed portrait: the house itself, out there */
    + '<i class="kit-lookout lo-look"></i>'
    /* a coil of the rope ladder over a nail on the other wall */
    + '<i class="kit-prop kit-prop--rope lo-rope"></i>'
    /* ROUND 36: the floor ends in things, not in a dark band of planks
       (survey 5, both judges): the trapdoor the rope ladder comes up through,
       shut, its iron straps and ring pull; the ladder's rope coiled on the
       boards beside it; a lantern stood on the floor, its light on both */
    + '<div class="lo-floor"><i class="lo-hatch"><i class="lo-hatch__ring"></i></i>'
    + '<i class="kit-prop kit-prop--rope lo-floor__coil"></i>'
    + '<i class="kit-lantern lo-floor__lamp"></i>'
    /* round 36 graft (OBSIDIAN's): the Kids' toy chest against the trunk,
       its lid down and its brass hasp shut */
    + '<i class="lo-crate"><i class="lo-crate__lid"></i><i class="lo-crate__hasp"></i></i>'
    /* and the rope ladder itself, hung from the shelf's edge by the way up --
       pulled up short, clear of CLIMB UP, from a gilt rim on the shelf's edge */
    + '<i class="lo-floor__ladder"><i class="lo-floor__ladder-rim"></i></i></div>'
    /* two small windows high in the wall either side of the plaque, and the
       night of the title painting through them: the old tree's boughs, the moon */
    + '<i class="kit-casement lo-case lo-case--l"></i><i class="kit-casement kit-casement--moon lo-case lo-case--r"></i>'
    + '<i class="kit-web lo-hall__web lo-hall__web--l"></i><i class="kit-web kit-web--r lo-hall__web lo-hall__web--r"></i>'
    /* the Kids' own lights, warm and lavender, strung along the roof beam in
       swags from nail to nail (OCHRE's) */
    + bulbs('lo-bulbs--1', 6) + bulbs('lo-bulbs--2', 5) + bulbs('lo-bulbs--3', 5) + bulbs('lo-bulbs--4', 6)
    /* gold card stars and a moon a Kid cut out and hung from the roof beam */
    + '<i class="kit-charm lo-charm lo-charm--1"></i><i class="kit-charm kit-charm--moon lo-charm lo-charm--2"></i>'
    + '<i class="kit-charm lo-charm lo-charm--3"></i><i class="kit-charm lo-charm lo-charm--4"></i></div>'
    + kitDressMarkup().replace('<i class="kit-dress__rule"></i>',
      '<i class="kit-dress__rule"></i><i class="kit-dress__footscroll"></i>');
}

/**
 * The house, out there in the dark: Josh's own painting of it (UI/mainMenu.png)
 * hung in the Kid board's gold frame, the moon medallion on its top rail the
 * way the mirror wears one, a nameplate on its bottom rail. It is the window
 * of the treehouse the prompt for `lobby.png` asks for — the one thing every
 * Kid up here is looking at.
 */
function viewMarkup() {
  return `<figure class="lo-view" aria-hidden="true">
      <i class="kit-corbel lo-view__corbel lo-view__corbel--l"></i><i class="kit-corbel lo-view__corbel lo-view__corbel--r"></i>
      <i class="kit-plank kit-plank--ends lo-view__sill"></i>
      <div class="lo-view__pic kit-frame kit-frame--over"><span class="lo-view__art" style="background-image:url('${menuArtSrc('menu')}')"></span></div>
      <i class="lo-view__medal"></i>
      <figcaption class="lo-view__plate kit-plate"><b class="kit-plate__name">The House</b><span class="kit-plate__epithet">somewhere out there in the dark</span></figcaption>
      <i class="kit-prop kit-prop--skull lo-view__skull"></i>
      <i class="kit-prop kit-prop--candle lo-view__candle"></i>
    </figure>`;
}

/**
 * The password is WORDS, not hex.
 *
 * It is the only thing two people have to get from one head to another, usually
 * out loud, and `a3f9c2` does not survive being read down a phone. Two words a
 * ten-year-old would actually pick do — and they are the seed as well, because
 * `seedFromRoom` hashes exactly this string, so the password IS the map
 * (net/lobby.js decision 3). Say the same words, get the same house.
 *
 * AND A NUMBER, because on Steam the password is also the only thing keeping
 * strangers out. Twelve words by twelve was 144 passwords for everybody playing at
 * once: with twenty treehouses up, two of them were likelier than not to be the same
 * one, and four strangers were in it. These come to about 81,000.
 */
const ROOM_A = ['knotted', 'creaky', 'secret', 'midnight', 'tin', 'rope',
                'acorn', 'owlish', 'mossy', 'whispering', 'lantern', 'crooked',
                'dusty', 'moonlit', 'hidden', 'sleepy', 'rusty', 'foggy',
                'velvet', 'copper', 'twisty', 'pebble', 'cobweb', 'candle',
                'thistle', 'marble', 'windy', 'shadowy', 'patchwork', 'feather'];
const ROOM_B = ['ladder', 'treehouse', 'lookout', 'hideout', 'branch', 'signal',
                'torchlight', 'rooftop', 'hollow', 'den', 'camp', 'swing',
                'burrow', 'attic', 'raft', 'fort', 'tunnel', 'gate',
                'bridge', 'cellar', 'chimney', 'compass', 'whistle', 'bucket',
                'pocket', 'satchel', 'kite', 'garden', 'nest', 'stairs'];

function coinRoom() {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  return `${pick(ROOM_A)}-${pick(ROOM_B)}-${10 + Math.floor(Math.random() * 90)}`;
}

/** A friend's Steam name is their own words, and `el` reads HTML. */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/** A room code somebody typed, reduced to the form both ends will agree on. */
export function tidyRoom(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
}

const companionName = (slug) =>
  (COMPANIONS.find(c => c.slug === slug) || {}).name || slug || '—';

/**
 * Everyone this save may take in, in the roster's own order.
 *
 * `availableCompanions()` returns a SET, and a Set iterates in insertion order
 * — freed first, then the starters appended. Ordering by `COMPANIONS` instead
 * means the picker reads the same way every session and the same way as the
 * Menagerie board, rather than reshuffling as rescues accumulate.
 */
function pickableCompanions() {
  const may = availableCompanions();
  return COMPANIONS.map(c => c.slug).filter(slug => may.has(slug));
}
const kidName = (slug) =>
  (KIDS.find(k => k.slug === slug) || {}).name || slug || '—';

/**
 * HOW LONG ALONE BEFORE THE ROOM SAYS SOMETHING, in seconds.
 *
 * A password is found through Steam's lobby list, which answers with the nearest
 * few dozen rooms and no way to ask for one by name. So on a busy night, or with a
 * friend in another region, two people can type the same words and each wait in an
 * empty treehouse for ever, with nothing to tell them why. An invite always arrives.
 */
const ALONE_HINT_S = 15;

/** Which game this is, for the lobby to compare. The depot names its commit. */
const thisBuild = () => `${window.__MM_HOST__?.build || 'dev'}${isDemoBuild() ? ':demo' : ''}`;

export class LobbyScene extends Scene {
  constructor(ctx) {
    super(ctx);
    this._offs = [];
    this._lobby = null;
    this._transport = null;
    /** Set the instant the roster freezes, so `exit()` does not close the wire
     *  out from under the Session that has just taken it over. */
    this._launching = false;
    this._room = '';
    /** The Companion portraits on the roster, destroyed on every repaint. */
    this._portraits = [];
    this._dead = false;
    /** The saved expedition this player is coming back to, or null. */
    this._saved = null;
    this._failTimer = null;
  }

  _dropPortraits() {
    for (const p of this._portraits) { try { p.destroy(); } catch { /* gone */ } }
    this._portraits.length = 0;
  }

  /**
   * Lay the kit board on the root and hand back the element to build on.
   *
   * The joined room is repainted on EVERY wire message, so a repaint keeps the
   * board it already has — its painted ground, its dressing, its lights, the
   * candle flames mid-flicker — and clears only what stands on it. Rebuilding
   * the whole board restarted every flame and re-hung the painting each time
   * somebody so much as changed their Kid.
   */
  _board(cls) {
    this._dropPortraits();
    const had = this.root.querySelector(':scope > .lo-board');
    if (had && had.classList.contains(cls)) {
      for (const n of [...had.children]) if (n.dataset.loContent) n.remove();
      return had;
    }
    this.root.innerHTML = '';
    const board = el('div', `${cls} lo-board kit-board`);
    board.innerHTML = boardMarkup();
    this.root.appendChild(board);
    paintBackdrop(board, 'lobby', () => !this._dead);
    return board;
  }

  /** Stand something on the board, marked so a repaint clears only that. */
  _put(board, node) {
    node.dataset.loContent = '1';
    board.appendChild(node);
    return node;
  }

  /**
   * Which control has keyboard focus, as something that survives the control
   * being rebuilt: its `lo__` class and its place among the controls sharing
   * it (the two pickers are both `.lo__pick`).
   */
  _focusKey() {
    const a = document.activeElement;
    if (!a || a === document.body || !this.root.contains(a)) return null;
    const cls = [...a.classList].find((c) => c.startsWith('lo__'));
    if (!cls) return null;
    return { cls, i: Math.max(0, [...this.root.querySelectorAll(`.${cls}`)].indexOf(a)) };
  }

  _restoreFocus(key) {
    if (!key) return;
    const n = this.root.querySelectorAll(`.${key.cls}`)[key.i]
      || this.root.querySelector(`.${key.cls}`);
    try { n?.focus({ preventScroll: true }); } catch { /* focus is best-effort */ }
  }

  /** The title plaque both states share: the wordmark's cartouche and ribbon. */
  _head(cls = '') {
    const head = el('header', `lo-head kit-titleblock${cls ? ` ${cls}` : ''}`);
    head.appendChild(el('span', 'lo-ribbon kit-ribbon', 'Play Together'));
    head.appendChild(el('h1', 'lo__title kit-cartouche__title', 'The Treehouse'));
    return head;
  }

  async enter(params = {}) {
    await Promise.all([ensureCss(CSS_KIT), ensureCss(CSS_LOBBY)]);
    warmFaces();
    this._unpauseStage = pauseStageFor(this.ctx);

    /* `SceneManager.go` builds `this.root`, gives it `scene scene--lobby` and
       appends it to `ctx.dom` BEFORE this runs. Making another one here would
       leave an orphan the manager never removes on exit. */
    this.root.classList.add('lo');

    /**
     * The stage behind this screen is the MANSION, and this screen is not in
     * it. Every authored mood is an interior — foyer, colonnade, aisle, nook —
     * so there is no treehouse to switch to and building one is a set, not a
     * scene tweak. `terrace` is the most open of them, and `.lo::before` puts
     * a night over the top of it: what is left reads as dark shapes outdoors
     * rather than as a specific room the Kids have not entered yet.
     *
     * The panel is then the only lit thing on the screen, which is the picture
     * — a torch in a treehouse, with the house somewhere out there in the dark.
     */
    try { this.ctx.atmosphere?.setMood?.('terrace', { instant: true }); } catch { /* mood is decoration */ }

    this._room = tidyRoom(params.room) || '';
    this._saved = params.rejoin || null;
    this._renderDoor();
    if (this._room) this._open(this._room);
  }

  /* ── the door: pick a room ────────────────────────────────────────────── */

  _renderDoor() {
    const suggested = coinRoom();
    /* A kit board: the title in the cartouche, the house in its frame on the
       left, the password on an engraved plate in a gold-railed panel on the
       right, and the board's two ways out along the foot — back down on the
       left, up the ladder on the right, each with its enamel button. */
    const wrap = this._board('lo__door');

    const head = this._head();
    head.appendChild(el('p', 'lo__sub kit-cartouche__sub', 'Climb up and wait for your friends.'));
    this._put(wrap, head);

    /* The form is the body AND the foot, so "Climb up" can stand where every
       board keeps its way on (bottom right) and still submit the password. */
    const form = el('form', 'lo__form lo-body');
    const stage = el('div', 'lo-stage');
    stage.insertAdjacentHTML('beforeend', viewMarkup());

    const card = el('section', 'lo-card kit-panel');
    card.dataset.medal = 'star';
    card.setAttribute('aria-label', 'The password');
    card.appendChild(el('h2', 'lo-card__h kit-heading kit-heading--ribbon kit-heading--inline kit-heading--clasp',
      'The password <em>is the map</em>'));
    /* The rule of the place, written out by a Kid on a slip of paper and
       pinned up where the password is said: the panel's words, not a caption. */
    const slip = el('div', 'lo-slip kit-paper kit-paper--torn');
    slip.appendChild(el('span', 'kit-pin lo-slip__pin'));
    slip.firstChild.setAttribute('aria-hidden', 'true');
    slip.appendChild(el('p', 'lo__sub lo-card__lede',
      'Everyone who knows the password ends up in the same treehouse — and the '
      + 'password is the map, so the same words always draw the same house.'));
    card.appendChild(slip);
    /* A lantern on a hook either side of the panel: the light the password
       is read by. Decoration. */
    card.insertAdjacentHTML('beforeend',
      '<i class="kit-lantern lo-lantern lo-lantern--l" aria-hidden="true"></i>'
      + '<i class="kit-lantern lo-lantern lo-lantern--r" aria-hidden="true"></i>');

    if (!canChannel()) {
      /* Said plainly rather than left as a dead button. A browser without
         BroadcastChannel cannot reach the only wire that exists yet. */
      card.appendChild(el('p', 'lo__warn',
        'This browser has no BroadcastChannel, so nobody else can climb up. '
        + 'Two Kids on one screen still works from New Expedition.'));
    }
    /* In the desktop game with no Steam, the only wire left reaches this machine
       and nobody else. Waiting up here for a friend would never end, so say so. */
    const noSteam = window.__MM_HOST__?.name === 'electron' && !steamNet();
    if (noSteam) {
      card.appendChild(el('p', 'lo__warn',
        'Steam is not connected, so friends cannot reach you. Start Steam and open '
        + 'the game again. Two Kids on one screen still works from New Expedition.'));
    }

    /* The field is an engraved nameplate: the word PASSWORD cut into its top
       edge and the two words lettered across it. */
    const plate = el('label', 'lo-plate');
    plate.appendChild(el('span', 'lo-plate__k', 'Password'));
    const input = el('input', 'lo__code');
    input.type = 'text';
    input.value = suggested;
    input.spellcheck = false;
    input.autocomplete = 'off';
    input.setAttribute('aria-label', 'Password');
    input.maxLength = 40;
    plate.appendChild(input);
    card.appendChild(plate);

    /* The map those words draw, read back as they are typed: the same seed the
       room will print once everybody is up (`seedFromRoom`, a pure hash).
       ELDER's standalone gold ribbon (ui/r5-kids-a), STANDING CLEAR of the
       password's plate rather than hung off its lower rim — round 5's judges
       had it touching the plate's gilt while the panel's foot went empty. */
    const seed = el('p', 'lo-seed kit-ribbon');
    seed.setAttribute('aria-live', 'polite');
    const paintSeed = () => {
      const room = tidyRoom(input.value);
      seed.innerHTML = steamNet() && /^knock-?[0-9a-z]{7}$/.test(room) ? 'Knocks on a friend\u2019s treehouse'
        : room ? `Draws the house <b class="lo-seed__v">&#8470; ${seedFromRoom(room)}</b>`
        : 'Say two words';
    };
    paintSeed();
    input.addEventListener('input', paintSeed);
    card.appendChild(seed);
    /* ROUND 36: the words are cut in the wordmark's capitals, which run wider
       than the serif did: the longest pair steps the size down until it
       stands whole on the plate (never under 15 px), so a password is never
       scrolled out of its own field */
    const fitCode = () => {
      if (!input.isConnected) return;
      input.style.fontSize = '';
      let fs = parseFloat(getComputedStyle(input).fontSize) || 22;
      while (input.scrollWidth > input.clientWidth + 1 && fs > 15) {
        fs -= 0.5;
        input.style.fontSize = `${fs}px`;
      }
    };
    input.addEventListener('input', fitCode);
    requestAnimationFrame(fitCode);
    document.fonts?.ready?.then(() => fitCode());
    /* round 36 graft: the ladder's gilt rim sits on the shelf's visible front
       edge -- plank.webp is the plank in its upper 84 of 120 rows, its thrown
       shadow under that -- wherever the stage put the shelf at this size */
    const hangLadder = () => {
      const lad = card.ownerDocument.querySelector('.lo-floor__ladder');
      const sill = card.ownerDocument.querySelector('.lo-view__sill');
      if (!lad || !sill || !lad.isConnected) return;
      const s = sill.getBoundingClientRect(), l = lad.getBoundingClientRect();
      if (!s.height || !l.height) return;
      lad.style.setProperty('--rim-y', `${Math.round(s.top + s.height * 84 / 120 - l.top - 2)}px`);
    };
    requestAnimationFrame(hangLadder);
    document.fonts?.ready?.then(() => hangLadder());
    const onFitResize = () => { fitCode(); hangLadder(); };
    window.addEventListener('resize', onFitResize);
    (this._offs ||= []).push(() => window.removeEventListener('resize', onFitResize));

    const actions = el('div', 'lo-card__actions');
    const roll = el('button', 'lo__roll kit-btn kit-btn--quiet');
    roll.type = 'button';
    roll.innerHTML = `<i class="kit-medallion kit-btn__medal lo-knob" aria-hidden="true">${GLYPH.roll}</i><span>New password</span>`;
    roll.addEventListener('click', () => { input.value = coinRoom(); paintSeed(); input.focus(); });
    actions.appendChild(roll);
    card.appendChild(actions);

    stage.appendChild(card);
    form.appendChild(stage);

    const foot = el('div', 'lo-foot');
    const back = el('button', 'lo__back kit-btn kit-btn--quiet');
    back.type = 'button';
    back.innerHTML = `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${GLYPH.back}</i><span>Back down</span>`;
    back.addEventListener('click', () => this.ctx.scenes?.go?.('title', {}));
    foot.appendChild(back);

    const go = el('button', 'lo__enter kit-btn');
    go.type = 'submit';
    go.disabled = !canChannel() && !steamNet();
    /* the way on as a nameplate: its name over its italic epithet, the key
       set apart after them, so the three never crowd at 1280x800 */
    go.innerHTML = `<span class="lo-go__words"><span>Climb up</span><em>up the rope ladder</em></span><kbd>Enter</kbd>`
      + `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${GLYPH.onward}</i>`;
    foot.appendChild(go);
    form.appendChild(foot);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      /* A knock is a friend's treehouse by its number rather than its password. The shell
         goes there and comes back by the invite's own path, with the password. */
      if (steamNet()?.knock?.(input.value)) return;
      const room = tidyRoom(input.value);
      if (!room || (!canChannel() && !steamNet())) return;
      this._open(room);
    });

    this._put(wrap, form);
    try { input.focus(); input.select(); } catch { /* focus is best-effort */ }
  }

  /* ── the room ─────────────────────────────────────────────────────────── */

  _open(room) {
    this._room = room;
    this._openedAt = performance.now();
    /* Steam when the desktop shell has it (shell/steam.js turns the password
       into a Steam lobby), the two-tab wire otherwise. Nothing past this line
       knows which. */
    const net = this._saved?.net || null;
    this._transport = steamNet()
      ? new SteamTransport(room, { seats: MAX_PARTY, lobby: net?.lobby || null })
      /* A tab's id is its only claim on a seat, and a rejoin has to make the same
         claim. On Steam the id is the player's own account. */
      : new ChannelTransport(room, net?.id || `mm-${Math.random().toString(36).slice(2, 9)}`);
    this._lobby = new Lobby({
      transport: this._transport, room, seats: MAX_PARTY,
      back: this._saved ? { seat: net?.seat | 0, run: net?.roster?.at ?? this._saved.startedAt } : null,
      build: thisBuild(),
    });

    /* Seed the choice so the common case is "press ready". Nothing here is a
       commitment until they do. */
    const pickable = pickableCompanions();
    this._lobby.setChoice({
      companion: pickable[0] || 'marmalade',
      kid: (Save?.data?.kidsUnlocked || ['maya'])[0] || 'maya',
      /* Over Steam, the player's Steam name until they type another. */
      name: (steamNet() && steamNet().name) || '',
      /* This machine's ladder and this machine's roster, ANNOUNCED rather than
         used: seat 0's are the ones the party plays. Reading them at launch
         instead is what put two players on different Haunt levels. `MAX_PARTY`
         and not the current count, because the key must not change as people
         join and leave the room. */
      haunt: Save.hauntLevelFor(MAX_PARTY),
      freed: (Save?.data?.companionsRescued || []).slice(),
      entry: canChooseEntry(),
      /* The Clubhouse Backpack editor writes `Save.data.backpacks[kid]`, and a
         co-op run ignored it entirely: the roster carried only a Companion and
         a Kid, so every co-op Kid walked in on the default loadout while the
         same player's SOLO run used what they had packed. */
      pack: loadoutFor((Save?.data?.kidsUnlocked || ['maya'])[0] || 'maya'),
    });

    if (this._transport.onLobby) this._offs.push(this._transport.onLobby(() => { if (!this._saved) this._paintRoom(); }));
    this._offs.push(this._lobby.on('change', () => (this._saved ? this._settleWhoOpens() : this._paintRoom())));
    this._offs.push(this._lobby.on('start', (roster) => this._launch(roster)));
    this._offs.push(this._lobby.on('late', (roster) => this._onLate(roster)));
    if (this._saved) this._paintBack();
    else this._paintRoom();
  }

  /* ── an expedition already under way ──────────────────────────────────── */

  /** The board with one message on it, for every state that is not a room yet. */
  _paintNotice(text, ...buttons) {
    const wrap = this._board('lo__room');
    this._put(wrap, this._head('lo__head kit-titleblock--compact'));
    const body = el('main', 'lo-body lo-notice');
    body.appendChild(el('p', 'lo-notice__words kit-panel', text));
    this._put(wrap, body);
    if (!buttons.length) return;
    const foot = el('div', 'lo__foot lo-foot');
    foot.append(...buttons);
    this._put(wrap, foot);
  }

  _backDownButton() {
    const back = el('button', 'lo__back kit-btn kit-btn--quiet',
      `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${GLYPH.back}</i><span>Back down</span>`);
    back.type = 'button';
    back.addEventListener('click', () => this.ctx.scenes?.go?.('title', {}));
    return back;
  }

  /** The password only finds a room in nearby regions. An invite always arrives. */
  _inviteButton() {
    const invite = el('button', 'lo__invite kit-btn kit-btn--quiet', '<span>Invite a friend</span>');
    invite.type = 'button';
    invite.addEventListener('click', () => steamNet()?.invite());
    return invite;
  }

  /** Coming back from a save: nobody has answered yet. */
  _paintBack() {
    /* Nobody home is not a dead end. Whoever opens the house back up plays on,
       and anybody else can climb in behind them with the same password. */
    const open = el('button', 'lo__open lo__go kit-btn',
      `<span>Open the house back up</span><em>your friends can climb in later</em>`
      + `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${GLYPH.onward}</i>`);
    open.type = 'button';
    open.addEventListener('click', () => this._openHouseBack());
    this._paintNotice(
      `Looking for your friends with the password “${this._room}”. If they are still in the house, you will climb straight back in.`,
      ...[this._backDownButton(), steamNet()?.invite && this._inviteButton(), open].filter(Boolean));
  }

  /**
   * Two players come back to a house nobody is in, and each holds a save. Lowest
   * seat opens it, on every machine alike; the other then hears `lobby:started`
   * from that session and climbs in the ordinary way.
   */
  _settleWhoOpens() {
    if (this._launching || !this._lobby) return;
    const me = this._lobby.me.back;
    if (!me) return;
    const others = this._lobby.players
      .filter(p => p.id !== this._lobby.me.id && p.back && p.back.run === me.run);
    if (others.length && others.every(p => (p.back.seat | 0) > (me.seat | 0))) this._openHouseBack();
  }

  /** Stand the saved expedition up from this machine, with the seats as they were. */
  async _openHouseBack() {
    const saved = this._saved;
    const roster = saved?.net?.roster;
    if (this._launching || !saved || !roster) return;
    this._launching = true;
    const seat = saved.net.seat | 0;
    const run = Run.resume({ ...saved, localSeat: seat });
    if (!run) { this._launching = false; return; }
    run.attach(this.ctx);
    bus.emit('run:ready', { run });
    if (run.pendingCombat) await run.restoreInterruptedCombat();
    const session = new Session({
      transport: this._transport, seat, seats: roster.seats,
      seed: roster.seed, host: seat === 0, roster, room: this._room,
    });
    attachSession(session, run);
    installNetPlate(this.ctx, session, run);
    this._transport = null;
    this._goOn(run.resumeScene(), { region: run.region, seed: run.seed });
  }

  /**
   * Out of the treehouse because of something a FRIEND did, not a button. `scenes.go`
   * drops a move made while another is still opening, and a friend who is already up
   * here answers before this screen has finished opening: the session was live, the run
   * was standing, and the player stayed on "Looking for your friends" for good.
   */
  _goOn(name, params) {
    const scenes = this.ctx.scenes;
    if (!scenes || this._dead) return;             // they left by themselves in the meantime
    if (scenes.busy) { setTimeout(() => this._goOn(name, params), 60); return; }
    scenes.go(name, params);
  }

  /** The party has gone in. Either there is a seat with this player's name on it, or there is not. */
  _onLate(roster) {
    if (this._launching) return;
    if (roster?.build && roster.build !== thisBuild()) {
      this._letGo();
      this._paintNotice(
        'Your friends are on a different version of the game, so you cannot climb in with them yet. '
        + 'Let Steam finish updating, on whichever of you it is, and come back up.',
        this._backDownButton());
      return;
    }
    const seat = (roster?.ids || []).indexOf(this._transport?.id);
    if (seat >= 0 && roster.seed != null) this._climbBack(roster, seat);
    else this._paintTooLate();
  }

  /**
   * Out of the Steam lobby, for a player who is not going in. Reading a notice up here
   * held a place in it, and a full party's friend who dropped could not get back in.
   */
  _letGo() {
    try { this._lobby?.close?.(); } catch { /* already closed */ }
    try { this._transport?.close?.(); } catch { /* already gone */ }
  }

  _paintTooLate() {
    this._letGo();
    this._paintNotice(
      'They have already gone into the house without you, and an expedition cannot take a new '
      + 'player once it has begun. Try a new password, or wait for them to come back out.',
      this._backDownButton());
  }

  /**
   * Ask the table for the expedition and stand it up here. Inputs that arrive in
   * the meantime wait in the session, and it applies them after the answer.
   */
  _climbBack(roster, seat) {
    this._launching = true;
    this._paintNotice('Climbing back in…');

    const session = new Session({
      transport: this._transport, seat, seats: roster.seats, seed: roster.seed,
      host: seat === 0, roster, room: this._room, rejoining: true,
    });
    const giveUp = (why) => {
      console.error('[net] could not climb back in:', why);
      clearTimeout(this._failTimer);
      clearInterval(again);
      this._transport = null;
      try { session.close(); } catch { /* already gone */ }
      this._launching = false;
      this._goOn('title', {});
    };
    /* The first messages over a new connection are the ones that get lost. */
    const again = this._again = setInterval(() => session.requestState(), 6500);
    this._failTimer = setTimeout(() => giveUp('nobody answered with the expedition'), 20000);
    const off = session.on('state', async (pack) => {
      off();
      clearTimeout(this._failTimer);
      clearInterval(again);
      try {
        const run = Run.resume({ ...pack.snapshot, localSeat: seat, net: null });
        if (!run) { giveUp('the answer would not load'); return; }
        run.adoptBallot(pack.pendingVote);
        run.attach(this.ctx);
        bus.emit('run:ready', { run });
        attachSession(session, run);
        if (run.pendingCombat && (await run.restoreInterruptedCombat()) === 'failed') {
          giveUp('the fight would not replay to the same board');
          return;
        }
        session.adopt(pack);
        installNetPlate(this.ctx, session, run);
        this._transport = null;
        if (run.kids[seat]?.gone) session.input({ t: 'room', act: ACT.SEAT_BACK });
        this._goOn(run.resumeScene(), { region: run.region, seed: run.seed });
      } catch (err) { giveUp(err); }
    });
    session.requestState();
  }

  /* ── the room, before anybody has gone in ─────────────────────────────── */

  _paintRoom() {
    if (!this._lobby || this._launching) return;
    const l = this._lobby;
    const players = l.players;

    /* Focus survives the repaint: the wire repaints this on every message,
       and a player who had just tabbed to "I'm ready" is still on it. */
    const focus = this._focusKey();
    const wrap = this._board('lo__room');

    const head = this._head('lo__head kit-titleblock--compact');
    head.appendChild(el('p', 'lo__code-out kit-cartouche__sub',
      `<span>${this._room}</span>`));
    /* A note pinned under the ribbon. The number that says which house this password draws
       is the sheet's own, stamped on the note: the seed, read as something a Kid would keep. */
    const waited = (performance.now() - (this._openedAt || 0)) / 1000;
    const alone = !!steamNet() && players.length === 1;
    clearTimeout(this._aloneTimer);
    if (alone && waited < ALONE_HINT_S) {
      this._aloneTimer = setTimeout(() => this._paintRoom(), (ALONE_HINT_S - waited) * 1000 + 50);
    }
    head.appendChild(el('p', 'lo__sub kit-titleblock__note',
      (alone && waited >= ALONE_HINT_S
        ? 'Nobody yet? The password only reaches players near you on Steam. Invite a friend, or'
          + (this._transport?.knock ? ' have them type the knock under the seats in place of the password.'
            : ' have them join from your name in their friends list.')
        : `You are ${l.seat + 1} of ${players.length} up here. `
          + 'Everybody sees the same order, and it is not the order you arrived in.')
      + `<span class="lo__stamp" title="The seed this password draws">house no. ${seedFromRoom(this._room)}</span>`));
    this._put(wrap, head);
    /* The Kids' own drawing things, pinned and hung in the wall under the shelf. */
    for (const thing of ['lo-wall lo-wall--plan', 'lo-wall lo-wall--pencil', 'lo-wall lo-wall--square']) {
      const it = el('i', thing);
      it.setAttribute('aria-hidden', 'true');
      this._put(wrap, it);
    }

    const body = el('main', 'lo-body lo-body--room');

    /* ── the roster ─────────────────────────────────────────────────────────
       Four seats, as four of the Companion board's portrait tiles: the pair
       in the Kid board's gold frame, their names on the dark nameplate under
       it, the seat's number in enamel on its top rail. An empty seat is the
       same frame with nobody in it. */
    const list = el('ul', 'lo__roster');
    for (const p of players) {
      const mine = p.id === l.me.id;
      const row = el('li', `lo__seat${mine ? ' is-me' : ''}${p.ready ? ' is-ready' : ''}`);
      row.appendChild(el('span', 'lo__n kit-medallion', String(players.indexOf(p) + 1)));
      const pic = el('div', 'lo-seat__pic kit-frame kit-frame--over');
      const art = el('div', 'lo-seat__art');
      const pf = companionPortrait({ slug: p.companion || 'marmalade', variant: '@2x', parallax: 0, shimmer: false });
      this._portraits.push(pf);
      art.appendChild(pf.el);
      const face = el('span', 'lo-seat__kid');
      const kid = KIDS.find(k => k.slug === p.kid);
      if (kid) {
        const img = kidPortrait(kid, { w: 192, h: 192, variant: 'thumb' });
        img.alt = '';
        face.appendChild(img);
      }
      art.appendChild(face);
      pic.appendChild(art);
      row.appendChild(pic);
      const plate = el('div', 'lo-seat__plate kit-plate');
      plate.appendChild(el('span', 'lo__who kit-plate__name',
        `${companionName(p.companion)} <i>&amp;</i> ${kidName(p.kid)}`
        + (mine ? ' <b>(you)</b>' : '')));
      plate.appendChild(el('span', 'lo__state kit-plate__epithet',
        (p.name && !mine ? `<span class="lo__name">${esc(p.name)}</span> · ` : '')
        + ((p.build || '') !== l.me.build ? 'on a different version' : p.ready ? 'ready' : 'choosing…')));
      row.appendChild(plate);
      list.appendChild(row);
    }
    for (let i = players.length; i < MAX_PARTY; i++) {
      list.appendChild(el('li', 'lo__seat is-empty',
        `<span class="lo__n kit-medallion">${i + 1}</span>`
        + '<div class="lo-seat__pic kit-frame kit-frame--over"><div class="lo-seat__art"></div></div>'
        + '<div class="lo-seat__plate kit-plate"><span class="lo__who kit-plate__name">nobody up here yet</span></div>'));
    }
    body.appendChild(list);

    /* ── your choice ────────────────────────────────────────────────────── */
    const mineRow = el('div', 'lo__mine kit-panel');
    mineRow.dataset.medal = 'paw';
    if (this._transport?.knock && players.length < MAX_PARTY) {
      mineRow.appendChild(el('p', 'lo-knock',
        `A friend far away can type <b>${this._transport.knock}</b> in place of the password`));
    }
    mineRow.appendChild(el('h2', 'lo-mine__h kit-heading kit-heading--ribbon kit-heading--inline kit-heading--clasp',
      'Who you bring <em>up the ladder</em>'));

    const cSel = el('select', 'lo__pick');
    cSel.setAttribute('aria-label', 'Your Companion');
    for (const slug of pickableCompanions()) {
      const o = el('option', '', `${companionName(slug)}${isStarter(slug) ? ' (starter)' : ''}`);
      o.value = slug;
      if (slug === l.me.companion) o.selected = true;
      cSel.appendChild(o);
    }
    const kSel = el('select', 'lo__pick');
    kSel.setAttribute('aria-label', 'Your Kid');
    const unlocked = new Set(Save?.data?.kidsUnlocked || ['maya']);
    for (const k of KIDS) {
      if (!unlocked.has(k.slug)) continue;
      const o = el('option', '', k.name);
      o.value = k.slug;
      if (k.slug === l.me.kid) o.selected = true;
      kSel.appendChild(o);
    }
    const onPick = () => {
      this._lobby.setChoice({ companion: cSel.value, kid: kSel.value, name: l.me.name,
                              haunt: Save.hauntLevelFor(MAX_PARTY),
                              freed: (Save?.data?.companionsRescued || []).slice(),
                              entry: canChooseEntry(),
                              pack: loadoutFor(kSel.value) });
    };
    cSel.addEventListener('change', onPick);
    kSel.addEventListener('change', onPick);
    /* Each picker is a nameplate with its label engraved on its top edge, the
       same plate the password is lettered on at the door. */
    const pickPlate = (label, sel) => {
      const pl = el('label', 'lo-plate lo-plate--pick');
      pl.appendChild(el('span', 'lo-plate__k', label));
      pl.appendChild(sel);
      return pl;
    };
    mineRow.appendChild(pickPlate('Companion', cSel));
    mineRow.appendChild(pickPlate('Kid', kSel));

    /* ── ready ──────────────────────────────────────────────────────────── */
    const ready = el('button', `lo__ready kit-btn${l.me.ready ? ' is-on' : ' kit-btn--quiet'}`);
    ready.innerHTML = `<i class="kit-medallion kit-btn__medal lo-knob" aria-hidden="true">${GLYPH.ready}</i>`
      + `<span>${l.me.ready ? 'Ready' : `I'm ready`}</span>`;
    ready.type = 'button';
    ready.setAttribute('aria-pressed', String(!!l.me.ready));
    ready.addEventListener('click', () => {
      this._lobby.setReady(!l.me.ready);
      try { this.ctx.audio?.play?.('ui:confirm'); } catch { /* audio is best-effort */ }
    });
    mineRow.appendChild(ready);
    body.appendChild(mineRow);
    this._put(wrap, body);

    /* ── the ways out: back down, and in together ───────────────────────── */
    const foot = el('div', 'lo__foot lo-foot');

    const leave = el('button', 'lo__back kit-btn kit-btn--quiet');
    leave.type = 'button';
    leave.innerHTML = `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${GLYPH.back}</i><span>Back down</span>`;
    leave.addEventListener('click', () => this.ctx.scenes?.go?.('title', {}));
    foot.appendChild(leave);

    if (steamNet()?.invite) foot.appendChild(this._inviteButton());

    /**
     * ONLY THE HOST HAS THIS BUTTON, and that is not the same as the host
     * having authority. `go()` broadcasts LOBBY.GO and every client runs the
     * identical `start()` off it, computing the same seats and the same seed
     * from state it already had. Somebody has to press something; nobody
     * decides anything.
     */
    if (l.isHost) {
      const enough = players.length >= 2;
      const start = el('button', 'lo__go kit-btn');
      start.innerHTML = `<span>Go in together</span><em>${!enough ? 'waiting for somebody else'
        : l.differentBuild ? 'everyone needs the same update'
        : !l.allReady ? 'waiting for everyone to be ready' : 'down the ladder and in'}</em>`
        + `<i class="kit-medallion kit-medallion--ornate kit-btn__medal" aria-hidden="true">${GLYPH.onward}</i>`;
      start.type = 'button';
      start.disabled = !(enough && l.allReady);
      start.classList.toggle('is-ready', !start.disabled);
      start.title = !enough ? 'Waiting for somebody else to climb up'
        : l.differentBuild ? 'Somebody is on a different version of the game. Everyone needs the same update from Steam.'
        : !l.allReady ? 'Waiting for everyone to be ready'
        : 'Down the ladder and into the house';
      start.addEventListener('click', () => {
        try { this.ctx.audio?.play?.('ui:begin'); } catch { /* audio is best-effort */ }
        this._lobby.go();
      });
      foot.appendChild(start);
    } else {
      foot.appendChild(el('p', 'lo__wait kit-enamel kit-enamel--dark',
        `<i class="kit-enamel__label">${l.differentBuild
          ? 'Somebody is on a different version. Everyone needs the same update.'
          : 'Whoever is first on the list says when to go.'}</i>`));
    }

    this._put(wrap, foot);
    /* (`rovingFocus(wrap)` stood here with no selector, which bound a keydown
       handler that could never find an item: a no-op, and one that would pile
       up now that a repaint keeps its board.) */
    this._restoreFocus(focus);
  }

  /* ── the door opens ───────────────────────────────────────────────────── */

  /**
   * Every client runs this, off its own `start` event, with a roster it derived
   * rather than received. The run is built through the SAME `run:start` seam a
   * solo expedition uses, so there is no second start path to keep in step —
   * and the Session is attached to the Run the seam just created.
   */
  _launch(roster) {
    if (this._launching || !roster) return;
    this._launching = true;

    /* EVERY FIELD COMES OFF THE ROSTER. `haunt` was `Save.hauntLevelFor()` —
       each client's own ladder — which put two machines on different enemy
       scaling from the first fight. `freedRoster` is the same class of fact:
       it decides which Companion a boss frees, and each client's own lifetime
       set gave a different answer. Both are frozen at `Lobby#start()` now. */
    const payload = {
      seed: roster.seed,
      haunt: roster.haunt | 0,
      freedRoster: (roster.freed || []).slice(),
      /* THE PARTY VOTES ON THE WAY IN, and whether it may is seat 0's answer —
         the same anchor as the ladder and the roster. Read per client it would
         put one player at a fork while another walked straight into the Foyer,
         which is two machines in different wings. */
      entryUnlocked: !!roster.entryUnlocked,
      /* Named rather than read from each machine's storage, for the same reason as
         the three above: a different style draws a different wing from one seed. */
      mapStyle: 'plan',
      kids: roster.party.map(p => ({ companion: p.companion, kid: p.kid,
                                     backpack: p.backpack || undefined })),
    };

    const off = bus.on('run:ready', ({ run }) => {
      try { off(); } catch { /* already gone */ }
      if (!run) return;
      const session = new Session({
        transport: this._transport, seat: roster.seat,
        seats: roster.seats, seed: roster.seed, host: roster.host,
        roster, room: this._room,
      });
      /* `attachSession`, NOT `session.attach(run)`. The latter only sets a
         back-pointer; it registers no `on('input')` handler, so the first
         version of this screen launched a networked run in which nothing
         either player did was ever applied. Both tabs reached the map and the
         suite went green. See the note on `attachSession`. */
      attachSession(session, run);
      installNetPlate(this.ctx, session, run);
      /* The transport now belongs to the Session. `exit()` must not close it,
         which is what `_launching` is for. */
      this._transport = null;
    });

    bus.emit('run:start', payload);
    this.root.classList.add('is-leaving');
    /* The run says where it belongs: the way-in fork, or straight in. */
    const go = () => this._goOn(this.ctx.run?.openingScene?.() || 'map', payload);
    if (reduceMotion()) go();
    else clock.wait(0.32).then(go);
  }

  update() { /* every animation here is CSS-composited */ }

  async exit() {
    this._dead = true;
    clearTimeout(this._failTimer);
    clearInterval(this._again);
    clearTimeout(this._aloneTimer);
    this._dropPortraits();
    this._unpauseStage?.();
    this._unpauseStage = null;
    for (const off of this._offs) { try { off(); } catch { /* already gone */ } }
    this._offs.length = 0;
    try { this._lobby?.close?.(); } catch { /* already closed */ }
    this._lobby = null;
    // Only when we are NOT handing it to a Session. Closing a transport the
    // Session has just taken would end the expedition on its first input.
    if (!this._launching) { try { this._transport?.close?.(); } catch { /* gone */ } }
    this._transport = null;
    if (this.root) this.root.innerHTML = '';
  }
}

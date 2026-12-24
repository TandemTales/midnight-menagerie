/**
 * Steam, on the shell's side of the bridge.
 *
 * Everything that touches steamworks.js lives here, in the MAIN process. The
 * renderer never sees a bigint, a Lobby object or a Buffer: it asks over IPC
 * and hears back plain JSON (`preload.js` is the other half).
 *
 * ── HOW A ROOM BECOMES A STEAM LOBBY ────────────────────────────────────────
 *
 * The game's co-op door is a password (`scenes/lobby.js`), and the password is
 * ALSO the seed, so both ends must type the same words. Over Steam that becomes:
 *
 *   open(room)   search the app's lobbies for one tagged `mm_room = room`;
 *                join it if there is one with a free seat, else create it.
 *
 *   two people pressing "Climb up" in the same second both find nothing and
 *   both create, so a lobby that is still alone keeps looking. It moves into any
 *   twin with people in it, and of two lone ones the HIGHER id moves into the
 *   LOWER. Everybody applies the same rule and a lobby with company never moves,
 *   so nobody can swap past anybody. (Going by the id alone left the third of
 *   three friends outside, whenever theirs was the lowest and the others had
 *   already met.) An expedition under way names itself on its lobby (`mm_in`), and
 *   whoever is looking comes to it. It moves only into a lobby naming the SAME
 *   expedition, which is two of a party finding each other again: a password is
 *   not a name, and somebody else's party can be using the same one.
 *
 *   Steam "Join Game" / an accepted invite arrives as GameLobbyJoinRequested
 *   (or `+connect_lobby <id>` on the command line when the game was not
 *   running). The shell joins that lobby, reads its room, and tells the game,
 *   which opens the lobby scene on that room.
 *
 *   Lobby SEARCH answers with the nearest fifty and cannot be asked for one by
 *   name (steamworks.js exposes no filters), so a password alone will not find a
 *   friend in another region, or on a busy night. Joining by id has neither
 *   limit. An invite does that, and so does the KNOCK: the lobby's own number,
 *   short enough to say out loud (`knockFor`), typed where the password goes.
 *
 * ── WHEN STEAM ITSELF GOES AWAY ─────────────────────────────────────────────
 *
 * Losing the connection to Steam takes us out of the lobby, and coming back does
 * not put us back in: everybody else sees us leave, we see an empty room, and
 * both ends send to nobody from then on. So a reconnect goes back into the same
 * lobby, or finds or opens another if that one died with nobody left in it.
 *
 * ── THE WIRE ────────────────────────────────────────────────────────────────
 *
 * ISteamNetworking P2P, `Reliable`: ordered per sender, relayed through Valve
 * when NAT gets in the way, never delivered to its sender. That is exactly the
 * two rules in `game/src/net/transport.js`. Every packet carries its room so a
 * straggler from the lobby somebody just left cannot land in the next one.
 *
 * ── TOKENS ──────────────────────────────────────────────────────────────────
 *
 * The renderer can close one transport and open the next faster than a lobby
 * join resolves. Every open carries a token; anything that finishes under a
 * stale token is undone, and a close under a stale token is ignored. Without
 * that, the old transport's close() leaves the lobby the invite just joined.
 */
const V = '2';                         // bump when the wire changes: old builds stop matching
const POLL_MS = 8;
const MEMBERS_MS = 250;
const DEDUPE_MS = 2000;
const BUFFER_CAP = 512;
const RETRY_MS = 5000;

/* A lobby's SteamID64 is the same top half every time (public universe, chat, lobby
   flags) and a 32-bit number. The number is the whole of what a friend has to be told. */
const LOBBY_HIGH = 0x01860000n;
const KNOCK = '0123456789abcdefghjkmnpqrstvwxyz';     // Crockford's: no i, l, o or u to mishear

/** `knock-3c5v0k1` for a lobby id, or '' for an id not shaped the way lobbies are. */
function knockFor(id) {
  const n = BigInt(id);
  if ((n >> 32n) !== LOBBY_HIGH) return '';
  let v = n & 0xffffffffn, s = '';
  do { s = KNOCK[Number(v & 31n)] + s; v >>= 5n; } while (v > 0n);
  return `knock-${s.padStart(7, '0')}`;
}

/** The lobby id a knock names, or null when it is not one. */
function lobbyFromKnock(text) {
  const m = /^\s*knock[\s-]*([0-9a-z]{7})\s*$/i.exec(String(text || ''));
  if (!m) return null;
  let v = 0n;
  for (const ch of m[1].toLowerCase().replace(/o/g, '0').replace(/[il]/g, '1')) {
    const d = KNOCK.indexOf(ch);
    if (d < 0) return null;
    v = (v << 5n) | BigInt(d);
  }
  return v > 0xffffffffn ? null : (LOBBY_HIGH << 32n) | v;
}

class SteamHost {
  /**
   * @param {object} o
   * @param {number} o.appId           0 = no Steam
   * @param {(ch:string, payload:any) => void} o.send   to the renderer
   * @param {(line:string) => void} [o.log]
   * @param {object} [o.sw]            the steamworks.js module; injected by tests
   * @param {(fn:Function, ms:number) => any} [o.every]  setInterval; injected by tests
   */
  constructor(o) {
    this.appId = o.appId | 0;
    this.demo = !!o.demo;
    this.build = String(o.build || '');
    this._send = o.send;
    /* Everything Steam refuses is said here. The packaged game has no console, so `main.js`
       also writes it to shell.log, where a bug report can find it. */
    this._log = (...a) => {
      const line = a.map(x => (x && x.message) || String(x)).join(' ');
      if (o.log) o.log(line); else console.warn('[steam] ' + line);
    };
    this._sw = o.sw || null;
    this._every = o.every || setInterval;
    this.client = null;
    this.me = '';
    this.name = '';
    this.reason = this.appId ? 'not started' : 'no App ID (shell/steam_appid.txt is empty)';
    this.token = null;          // the renderer's live transport
    this.cur = null;            // { lobby, room, token, known:Set, created, buf:[] }
    this._invite = null;        // a room waiting for the renderer to be ready
    this._inviteReady = false;
    this._timers = [];
    this._handles = [];
    this._busy = false;
    /** The expedition the player is inside, or ''. No invite may pull them out of it. */
    this.playing = '';
    /** Steam dropped us and we have not got back into our lobby yet. */
    this._adrift = false;
    this._retry = o.retryMs || RETRY_MS;
    /** Sessions asked for before their sender showed up on the member list. */
    this._waitingSessions = new Set();
  }

  /* ── lifecycle ────────────────────────────────────────────────────────── */

  start() {
    if (!this.appId) { this._log(`${this.reason}`); return false; }
    try {
      const sw = this._sw || (this._sw = require('steamworks.js'));
      this.client = sw.init(this.appId);
      const id = this.client.localplayer.getSteamId();
      this.me = id.steamId64.toString();
      this.name = this.client.localplayer.getName();
      this.reason = '';
    } catch (e) {
      this.client = null;
      this.reason = `Steam did not start: ${e && e.message || e}. Is the Steam client running, and does this account have app ${this.appId}?`;
      this._log(`${this.reason}`);
      return false;
    }
    const cb = this._sw.SteamCallback || this.client.callback.SteamCallback;
    const on = (k, fn) => { try { this._handles.push(this.client.callback.register(cb[k], fn)); } catch (e) { this._log(`${k}`, e); } };
    on('P2PSessionRequest', ({ remote }) => this._onSessionRequest(remote));
    on('GameLobbyJoinRequested', ({ lobby_steam_id }) => this.joinById(lobby_steam_id));
    /* Steam gave up on a peer. The game's own beats notice the silence and tell the
       player; this is here so the reason is in the log for a bug report. */
    on('P2PSessionConnectFail', ({ remote, error }) => this._log(`P2P to ${remote} failed: error ${error}`));
    on('SteamServersDisconnected', () => { this._log('lost the connection to Steam'); this._adrift = true; });
    on('SteamServersConnected', () => { if (this._adrift) { this._adrift = false; this._backIn(); } });
    this._timers.push(this._every(() => this._pump(), POLL_MS));
    this._timers.push(this._every(() => this._members(), MEMBERS_MS));
    this._timers.push(this._every(() => this._dedupe(), DEDUPE_MS));
    this._log(`up: app ${this.appId}, ${this.name} (${this.me})`);
    return true;
  }

  get available() { return !!this.client; }

  info() {
    let deck = false;
    try { deck = !!this.client?.utils.isSteamRunningOnSteamDeck(); } catch { /* old client */ }
    return { available: this.available, appId: this.appId, me: this.me, name: this.name, deck, reason: this.reason, demo: this.demo, build: this.build };
  }

  shutdown() {
    this._leave();
    for (const t of this._timers) clearInterval(t);
    for (const h of this._handles) { try { h.disconnect(); } catch { /* gone */ } }
    this._timers = []; this._handles = [];
  }

  /* ── IPC ──────────────────────────────────────────────────────────────── */

  wire(ipc) {
    /* Asked once by every page as it loads. A page that is loading holds no transport,
       so a room the last page left open (it crashed, or was reloaded) has nobody in it. */
    ipc.on('mm:steam-info', (e) => { this._newPage(); e.returnValue = this.info(); });
    ipc.handle('mm:steam-call', (_e, op, a, b) => this.call(op, a, b));
    ipc.on('mm:net-open', (_e, o) => { this.open(o).catch(err => this._log('open', err)); });
    ipc.on('mm:net-send', (_e, o) => { this.sendAll(o.token, o.msg); });
    ipc.on('mm:net-close', (_e, o) => { this.close(o.token); });
    ipc.on('mm:net-invite', () => { this.invite(); });
    ipc.on('mm:net-knock', (_e, text) => { this.knock(text); });
    ipc.on('mm:net-playing', (_e, key) => { this.setPlaying(key); });
    ipc.on('mm:invite-ready', () => { this._inviteReady = true; this._flushInvite(); });
  }

  _newPage() {
    this._inviteReady = false;
    this.playing = '';
    if (this.cur && this.cur.token != null) { this.token = null; this._leave(); }
  }

  /** The game says when a player goes into an expedition and when they are out of it. */
  setPlaying(key) {
    this.playing = String(key || '');
    this._flagLobby();
  }

  /** Only the owner's write counts, so everybody writes and the owner's lands. */
  _flagLobby() {
    if (!this.playing || !this.cur) return;
    try { this.cur.lobby.setData('mm_in', this.playing); } catch { /* the lobby is gone */ }
  }

  /** The Steam friends picker for this lobby. Needs the overlay; see `main.js`. */
  invite() {
    try { this.cur?.lobby.openInviteDialog(); } catch (e) { this._log('invite', e); }
  }

  /** Achievements, stats and the Deck keyboard: the `steam` half of the host contract. */
  async call(op, a, b) {
    const c = this.client;
    if (!c) return op === 'showKeyboard' ? null : false;
    switch (op) {
      case 'setAchievement': return c.achievement.activate(String(a));
      case 'clearAchievement': return c.achievement.clear(String(a));
      case 'getAchievement': return c.achievement.isActivated(String(a));
      case 'setStat': return c.stats.setInt(String(a), b | 0);
      case 'storeStats': return c.stats.store();
      case 'showKeyboard': {
        const o = a || {};
        return c.utils.showGamepadTextInput(0, 0, String(o.description || ''), o.max | 0 || 40, o.text || '');
      }
      default: return false;
    }
  }

  /* ── the room ─────────────────────────────────────────────────────────── */

  async open({ room, seats, token, lobby: hint }) {
    room = String(room || '');
    this.token = token;
    if (!this.client || !room) return;

    // An invite already put us in this room: adopt it rather than search.
    if (this.cur && this.cur.room === room && this.cur.token == null) {
      this.cur.token = token;
      this._invite = null;
      this._announceLobby();
      for (const id of this.cur.known) this._emit('peer', { id, joined: true });
      for (const m of this.cur.buf.splice(0)) this._emit('msg', m);
      this._members();
      return;
    }
    this._leave();

    const cap = Math.max(2, seats | 0 || 4);
    const stale = () => this.token !== token;
    let got = null;
    for (let tries = 0; !got; tries++) {
      try {
        got = await this._find(room, cap, hint, stale);
        if (stale()) return;
      } catch (e) {
        /* Steam would not open a room: it is offline, or busy. Waiting up here with
           nothing on screen looks the same as waiting for a friend, so say it, and
           keep trying for as long as the player stays. */
        if (stale()) return;
        this._log('open', e);
        if (tries === 0) this._send('mm:notice', { text: 'Steam could not open your treehouse. It will keep trying. If this goes on, check that Steam is online.' });
        await new Promise(r => setTimeout(r, this._retry));
        if (stale()) return;
      }
    }
    this.cur = { lobby: got.lobby, room, cap, token, known: new Set(), created: got.created, buf: [] };
    this._announceLobby();
    this._members();
  }

  /**
   * Into the lobby for a room: the remembered one, else one the search finds, else a new one.
   * Null when `stale()` turned true along the way, with nothing left joined behind it.
   * Throws only when Steam would not even create one.
   */
  async _find(room, cap, hint, stale) {
    const mm = this.client.matchmaking;
    const drop = (l) => { try { l?.leave(); } catch { /* already gone */ } return null; };
    /* Coming back to an expedition: the lobby the save remembers, first. Search
       only reaches nearby regions, and the friend may be a long way off. */
    if (hint) {
      try {
        const back = await mm.joinLobby(BigInt(hint));
        if (stale()) return drop(back);
        if (this._isRoom(back, room)) return { lobby: back, created: false };
        drop(back);
      } catch { /* that lobby is gone: search below */ }
      if (stale()) return null;
    }
    try {
      const all = await mm.getLobbies();
      if (stale()) return null;
      const fits = all
        .filter(l => this._isRoom(l, room) && this._hasSeat(l) && (!this.playing || this._in(l) === this.playing))
        .sort((x, y) => (x.id < y.id ? -1 : 1));
      /* The first may have filled, or emptied, since the list was drawn up. */
      for (const fit of fits) {
        try {
          const lobby = await fit.join();
          return stale() ? drop(lobby) : { lobby, created: false };
        } catch { if (stale()) return null; }
      }
    } catch (e) { this._log('search', e); }
    if (stale()) return null;
    const lobby = await mm.createLobby(2 /* Public: the password is the way in */, cap);
    if (stale()) return drop(lobby);
    lobby.mergeFullData({ mm_room: room, mm_v: V });
    return { lobby, created: true };
  }

  /**
   * Steam is back, and it put us out of the lobby when it went. Go back in under the same
   * token, so the game's transport never knows: it sees its friends leave, then arrive.
   */
  async _backIn() {
    const c = this.cur;
    if (!this.client || !c) return;
    const gone = () => this.cur !== c;
    try {
      const got = await this._find(c.room, c.cap || 4, c.lobby.id, gone);
      if (!got || gone()) return;
      c.lobby = got.lobby;
      c.created = got.created;
      this._announceLobby();
      this._members();
    } catch (e) {
      this._log('could not get back into the lobby', e);
      if (!gone()) setTimeout(() => { if (!gone()) this._backIn(); }, this._retry);
    }
  }

  /** The lobby we are in is new to us: tell the game (a save keeps the id) and our friends list. */
  _announceLobby() {
    const id = this.cur.lobby.id;
    this._emit('lobby', { id: id.toString(), knock: knockFor(id) });
    this._presence();
    this._flagLobby();
  }

  close(token) {
    if (token !== this.token) return;     // a stale transport closing late
    this.token = null;
    if (this.cur && this.cur.token === token) this._leave();
  }

  sendAll(token, msg) {
    const c = this.cur;
    if (!this.client || !c || token !== c.token) return false;
    const buf = Buffer.from(JSON.stringify({ r: c.room, m: msg }));
    let ok = true;
    for (const id of this._memberIds()) {
      ok = this.client.networking.sendP2PPacket(BigInt(id), 2 /* Reliable */, buf) && ok;
    }
    return ok;
  }

  /** A friend's knock, typed where the password goes. */
  knock(text) {
    const id = lobbyFromKnock(text);
    if (id == null) { this._send('mm:notice', { text: 'That is not a knock. It is seven letters and numbers after the word knock.' }); return; }
    this.joinById(id);
  }

  /** Steam "Join Game", an accepted invite, a knock, or `+connect_lobby <id>`. */
  async joinById(id) {
    if (!this.client) return;
    /* Asked BEFORE anything is left. The game used to be the one to say no, after this
       had already walked out of the lobby the expedition was running over: the invite
       went nowhere and the player's own party lost them. */
    if (this.playing) {
      this._send('mm:notice', { text: 'You are in the middle of an expedition. Leave it for the title first (it is saved), then join your friend.' });
      return;
    }
    let lobby;
    try {
      lobby = await this.client.matchmaking.joinLobby(BigInt(id));
    } catch (e) {
      this._log('join', id, e);
      this._send('mm:notice', { text: 'That room could not be joined. It may be full or closed.' });
      return;
    }
    const room = lobby.getData('mm_room');
    if (!room || lobby.getData('mm_v') !== V) {
      this._log(`lobby ${id} is not a Midnight Menagerie room of this version`);
      try { lobby.leave(); } catch {}
      this._send('mm:notice', { text: 'Your friend is on a different version of the game. Both of you need the latest update.' });
      return;
    }
    if (this.cur && this.cur.lobby.id === lobby.id) return;
    if (this.playing) { try { lobby.leave(); } catch {} return; }     // they went in while Steam was answering
    this._leave();
    // No token yet: the game opens the lobby scene on this room and adopts it.
    this.token = null;
    this.cur = { lobby, room, cap: 4, token: null, known: new Set(), created: false, buf: [] };
    this._presence();
    this._members();
    this._invite = room;
    this._flushInvite();
  }

  /* ── plumbing ─────────────────────────────────────────────────────────── */

  _isRoom(l, room) {
    try { return l.getData('mm_room') === room && l.getData('mm_v') === V; } catch { return false; }
  }
  /** The expedition a lobby says is under way in it, or ''. */
  _in(l) { try { return l.getData('mm_in') || ''; } catch { return ''; } }
  _hasSeat(l) {
    try {
      const n = Number(l.getMemberCount()), cap = l.getMemberLimit();
      return n > 0 && (cap == null || n < Number(cap));
    } catch { return false; }
  }

  _memberIds() {
    if (!this.cur) return [];
    try {
      return this.cur.lobby.getMembers().map(p => p.steamId64.toString()).filter(id => id !== this.me);
    } catch { return []; }
  }

  _emit(type, body) {
    const c = this.cur;
    if (!c) return;
    if (c.token == null) {
      // Joined by invite, game not caught up yet: hold messages, re-announce peers on adopt.
      if (type === 'msg' && c.buf.length < BUFFER_CAP) c.buf.push(body);
      return;
    }
    this._send('mm:net', { token: c.token, type, ...body });
  }

  _members() {
    const c = this.cur;
    if (!c) return;
    const now = new Set(this._memberIds());
    for (const id of this._waitingSessions) {
      if (!now.has(id)) continue;
      this._waitingSessions.delete(id);
      this.client.networking.acceptP2PSession(BigInt(id));
    }
    for (const id of now) if (!c.known.has(id)) { c.known.add(id); this._emit('peer', { id, joined: true }); }
    for (const id of [...c.known]) if (!now.has(id)) { c.known.delete(id); this._emit('peer', { id, joined: false }); }
  }

  _pump() {
    if (!this.client) return;
    const net = this.client.networking;
    for (let n = net.isP2PPacketAvailable(), guard = 0; n > 0 && guard < 256; n = net.isP2PPacketAvailable(), guard++) {
      let p;
      try { p = net.readP2PPacket(n); } catch { break; }
      const c = this.cur;
      if (!c) continue;
      let env;
      try { env = JSON.parse(p.data.toString('utf8')); } catch { continue; }
      if (!env || env.r !== c.room) continue;          // a straggler from another room
      const from = p.steamId.steamId64.toString();
      if (!c.known.has(from)) {
        // A packet can beat the member list. Only a real member gets in.
        if (!this._memberIds().includes(from)) continue;
        c.known.add(from);
        this._emit('peer', { id: from, joined: true });
      }
      this._emit('msg', { from, msg: env.m });
    }
  }

  _onSessionRequest(remote) {
    const id = remote.toString();
    if (this._memberIds().includes(id)) this.client.networking.acceptP2PSession(BigInt(id));
    /* Their packet can beat the member list, and Steam only asks once. Refusing
       here would leave their first messages stuck behind a session nobody took. */
    else this._waitingSessions.add(id);
  }

  /** A lobby we created that is still alone looks for a twin and moves in: see the header. */
  async _dedupe() {
    const c = this.cur;
    if (!this.client || !c || !c.created || this._busy || c.known.size > 0) return;
    this._busy = true;
    try {
      const all = await this.client.matchmaking.getLobbies();
      if (this.cur !== c || c.known.size > 0) return;
      const playing = this.playing;
      const settled = (l) => Number(l.getMemberCount()) > 1 || (!playing && !!this._in(l));
      const twin = all
        .filter(l => l.id !== c.lobby.id && this._isRoom(l, c.room) && this._hasSeat(l)
          && (!playing || this._in(l) === playing) && (settled(l) || l.id < c.lobby.id))
        .sort((x, y) => (settled(y) - settled(x)) || (x.id < y.id ? -1 : 1))[0];
      if (!twin) return;
      const joined = await twin.join();
      /* Somebody can have walked into ours while Steam was answering. Then ours has
         company, and it is the one that stays. */
      if (this.cur !== c || this.playing !== playing || this._memberIds().length) { try { joined.leave(); } catch {} return; }
      try { c.lobby.leave(); } catch {}
      c.lobby = joined;
      c.created = false;
      this._announceLobby();       // a save that kept the old id would look for a lobby that is gone
      this._members();
    } catch (e) {
      this._log('dedupe', e);
    } finally { this._busy = false; }
  }

  /**
   * Friends in one treehouse are shown together in the Steam friends list.
   *
   * NOT the `connect` key. Being in a lobby is what gives a friend "Join Game", and that
   * arrives as GameLobbyJoinRequested, or as `+connect_lobby <id>` if their game is not
   * running. With `connect` set, a click while their game IS running can be posted as
   * GameRichPresenceJoinRequested instead, which steamworks.js cannot listen for, so
   * nothing at all would happen.
   */
  _presence() {
    try {
      const lp = this.client.localplayer;
      if (this.cur) lp.setRichPresence('steam_player_group', String(this.cur.lobby.id));
      else lp.setRichPresence('steam_player_group');
    } catch { /* presence is a nicety */ }
  }

  _leave() {
    const c = this.cur;
    if (!c) return;
    this.cur = null;
    try { c.lobby.leave(); } catch { /* already gone */ }
    this._presence();
  }

  _flushInvite() {
    if (this._invite && this._inviteReady) this._send('mm:invite', { room: this._invite });
  }
}

module.exports = { SteamHost, V, knockFor, lobbyFromKnock };

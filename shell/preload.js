/**
 * Installs `window.__MM_HOST__` before the game's first module runs.
 *
 * The `name` / `version` / `steam` members are the contract written in
 * `game/src/platform/index.js`. `net` is new, and is what
 * `SteamTransport` in `game/src/net/transport.js` is written against:
 *
 *   net.me                    this player's SteamID64, as a string
 *   net.open(room, seats, lobby) -> token; find or create the Steam lobby for
 *                             `room`, trying the remembered `lobby` id first
 *   net.invite()              Steam's friends picker for the current lobby
 *   net.knock(text)           go to the lobby a knock names, by the invite path; true if it
 *                             reads as a knock at all (`knock-3c5v0k1`)
 *   net.playing(key)          which expedition the player is inside, or '': no invite interrupts one
 *   net.send(token, msg)      a JSON-able object to every other member, reliable + ordered
 *   net.close(token)          leave; a stale token is ignored
 *   net.on(token, cb)         cb({type:'msg', from, msg} | {type:'peer', id, joined}
 *                             | {type:'lobby', id, knock}) -> off
 *   net.onNotice(cb)          cb(text) when something the player asked for failed -> off
 *   net.onInvite(cb)          cb(room) when the player joined a friend through Steam -> off
 *
 * Absent entirely when Steam did not start, so the game falls back to
 * same-machine tabs rather than offering a door that leads nowhere.
 */
const { contextBridge, ipcRenderer } = require('electron');

const info = ipcRenderer.sendSync('mm:steam-info') || {};
const call = (op, a, b) => ipcRenderer.invoke('mm:steam-call', op, a, b);

const listeners = new Map();          // token -> Set<cb>
ipcRenderer.on('mm:net', (_e, ev) => {
  const set = listeners.get(ev && ev.token);
  if (!set) return;
  for (const cb of [...set]) { try { cb(ev); } catch (err) { console.error('[host.net]', err); } }
});

const invites = new Set();
let pendingInvite = null;
ipcRenderer.on('mm:invite', (_e, ev) => {
  const room = ev && ev.room;
  if (!room) return;
  if (!invites.size) { pendingInvite = room; return; }
  for (const cb of [...invites]) { try { cb(room); } catch (err) { console.error('[host.invite]', err); } }
});

const notices = new Set();
let pendingNotice = null;             // a join that failed before the game was listening
ipcRenderer.on('mm:notice', (_e, ev) => {
  if (!notices.size) { pendingNotice = ev && ev.text; return; }
  for (const cb of [...notices]) { try { cb(ev && ev.text); } catch (err) { console.error('[host.notice]', err); } }
});

let seq = 0;

/** One call to `shell/saves.js`, as the promise the contract asks for. */
const save = (op, name, text) => {
  const r = ipcRenderer.sendSync('mm:save', op, name, text) || { error: 'no answer' };
  return r.error ? Promise.reject(new Error(r.error)) : Promise.resolve(r.value);
};

const host = {
  name: 'electron',
  version: process.versions.electron || '',
  /** A demo depot: see `DEMO_WINGS` in game/src/state/run.js. */
  demo: !!info.demo,
  /** Which commit this depot was built from; a party has to match. See `net/lobby.js`. */
  build: info.build || '',
  steam: info.available ? {
    appId: info.appId,
    available: () => true,
    isDeck: () => !!info.deck,
    setAchievement: (id) => call('setAchievement', id),
    clearAchievement: (id) => call('clearAchievement', id),
    getAchievement: (id) => call('getAchievement', id),
    setStat: (id, v) => call('setStat', id, v),
    storeStats: () => call('storeStats'),
    showKeyboard: (o) => call('showKeyboard', o || {}),
  } : undefined,
  net: info.available ? {
    me: info.me,
    name: info.name,
    open(room, seats, lobby) {
      const token = `t${++seq}-${Date.now().toString(36)}`;
      listeners.set(token, new Set());
      ipcRenderer.send('mm:net-open', { room: String(room), seats: seats | 0, token, lobby: lobby ? String(lobby) : null });
      return token;
    },
    invite() { ipcRenderer.send('mm:net-invite'); },
    knock(text) {
      if (!/^\s*knock[\s-]*[0-9a-z]{7}\s*$/i.test(String(text || ''))) return false;
      ipcRenderer.send('mm:net-knock', String(text));
      return true;
    },
    playing(key) { ipcRenderer.send('mm:net-playing', String(key || '')); },
    onNotice(cb) {
      notices.add(cb);
      if (pendingNotice) { const t = pendingNotice; pendingNotice = null; setTimeout(() => cb(t), 0); }
      return () => notices.delete(cb);
    },
    send(token, msg) { ipcRenderer.send('mm:net-send', { token, msg }); return true; },
    close(token) { listeners.delete(token); ipcRenderer.send('mm:net-close', { token }); },
    on(token, cb) {
      const set = listeners.get(token);
      if (!set) return () => {};
      set.add(cb);
      return () => set.delete(cb);
    },
    onInvite(cb) {
      invites.add(cb);
      ipcRenderer.send('mm:invite-ready');
      if (pendingInvite) { const r = pendingInvite; pendingInvite = null; setTimeout(() => cb(r), 0); }
      return () => invites.delete(cb);
    },
  } : undefined,
  /** Files, so Steam Cloud can see them. See `saves.js`. */
  storage: {
    read: (name) => save('read', String(name)),
    write: (name, text) => save('write', String(name), String(text)),
    remove: (name) => save('remove', String(name)),
    list: () => save('list'),
    dir: () => ipcRenderer.sendSync('mm:save-dir'),
  },
  /** Why Steam is not here, for the settings footer and bug reports. */
  steamReason: info.reason || '',
};

contextBridge.exposeInMainWorld('__MM_HOST__', host);

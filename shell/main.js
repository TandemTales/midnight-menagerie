/**
 * The desktop shell: Midnight Menagerie in a window, with Steam attached.
 *
 * Three jobs and nothing else:
 *
 *   1. SERVE the repo the way `tools/devserver.py` does: no-cache, correct
 *      module MIME types, Range for <audio>. The game uses absolute
 *      `/game/src/...` imports, so `file://` cannot load it. The port is FIXED
 *      because localStorage is per-origin, and a random port would hand the
 *      player an empty save every launch.
 *   2. OPEN one window on it, with `preload.js` installing `window.__MM_HOST__`
 *      (the contract in `game/src/platform/index.js`).
 *   3. RUN Steam in this process (steamworks.js is native and stays out of the
 *      renderer) and answer the bridge over IPC — see `steam.js`.
 *
 * The App ID comes from `steam_appid.txt` beside this file. Empty or missing
 * means no Steam: the game still runs, co-op falls back to two tabs on one
 * machine, and `Platform.steam.available` says false.
 *
 * Two layouts. In the REPO this file is `shell/main.js` and the game is
 * `../game`. In the PACKAGE (`tools/package_release.py`) this file is
 * `resources/app/main.js` with the game beside it in `resources/app/game`,
 * and no `steam_appid.txt` ships (Steam supplies the id when it launches the
 * depot): the id was baked into `release.json` at package time instead.
 */
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { SteamHost } = require('./steam');
const { SaveFiles } = require('./saves');

const PACKAGED = fs.existsSync(path.join(__dirname, 'game', 'index.html'));
const ROOT = PACKAGED ? __dirname : path.resolve(__dirname, '..');
const PORT = 8790;          // not 8777: the dev server and the tests own that one
const PORTS_TO_TRY = 10;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.css': 'text/css', '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

function readAppId() {
  try {
    const baked = path.join(__dirname, 'release.json');
    const src = fs.existsSync(baked)
      ? String(JSON.parse(fs.readFileSync(baked, 'utf8')).steamAppId || '')
      : fs.readFileSync(path.join(__dirname, 'steam_appid.txt'), 'utf8');
    const n = parseInt(src.trim(), 10);
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch { return 0; }
}

function serve(req, res) {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { rel = '/'; }
  const file = path.resolve(ROOT, '.' + rel);
  // Never outside the repo.
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); res.end(); return; }
    const head = {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      'Accept-Ranges': 'bytes',
    };
    const rng = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (rng) {
      const size = st.size;
      let start = rng[1] ? +rng[1] : Math.max(0, size - +rng[2]);
      let end = rng[1] && rng[2] ? Math.min(+rng[2], size - 1) : size - 1;
      if (start >= size || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${size}` }); res.end(); return;
      }
      res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
      if (req.method === 'HEAD') { res.end(); return; }
      fs.createReadStream(file, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { ...head, 'Content-Length': st.size });
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(file).pipe(res);
  });
}

function listen(port, tries) {
  return new Promise((resolve, reject) => {
    const srv = http.createServer(serve);
    srv.once('error', (e) => {
      if (e.code === 'EADDRINUSE' && tries > 1) resolve(listen(port + 1, tries - 1));
      else reject(e);
    });
    srv.listen(port, '127.0.0.1', () => resolve({ srv, port }));
  });
}

/** `+connect_lobby <id>`: how Steam launches a game the player is joining a friend in. */
function lobbyFromArgv(argv) {
  const i = argv.indexOf('+connect_lobby');
  return i >= 0 && argv[i + 1] ? argv[i + 1] : null;
}

/** `--smoke`: boot hidden, report what the game sees, quit. Used to check a shell build. */
const SMOKE = process.argv.includes('--smoke');

let win = null;
const APP_ID = readAppId();
const RELEASE = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'release.json'), 'utf8')); }
  catch { return {}; }
})();
const steam = new SteamHost({ appId: APP_ID, demo: !!RELEASE.demo, build: RELEASE.commit ? `${RELEASE.commit}${RELEASE.dirty ? '+' : ''}` : '', send: (ch, payload) => win?.webContents.send(ch, payload), log: (line) => shellLog(`[steam] ${line}`) });

/* A package launched by double-click, not through Steam, has no way to reach
   anybody: Steam restarts it properly. Never in the repo or a smoke run, where a
   restart would throw away the developer's session. */
if (PACKAGED && APP_ID && !SMOKE) {
  try {
    if (require('steamworks.js').restartAppIfNecessary(APP_ID)) app.exit(0);
  } catch (e) { console.warn('[steam] could not check how the game was launched', e); }
}

/* THE STEAM OVERLAY: Shift+Tab, and the friends picker `Invite a friend` opens.
   It has to be asked for before Electron is ready. It runs the GPU inside the main
   process (`in-process-gpu`), so a package opts out with `--no-steam-overlay`, or
   by `"overlay": false` in release.json, if a machine turns out not to like that. */
function overlayWanted() {
  if (!PACKAGED || !APP_ID || SMOKE || process.argv.includes('--no-steam-overlay')) return false;
  return RELEASE.overlay !== false;
}
if (overlayWanted()) {
  try { require('steamworks.js').electronEnableSteamOverlay(); }
  catch (e) { console.warn('[steam] overlay', e); }
}

// One window. A second launch (Steam "Join Game" while we are already up)
// hands its arguments here instead of opening another copy of the game.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', (_e, argv) => {
    const lobby = lobbyFromArgv(argv);
    if (lobby) steam.joinById(lobby);
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  app.whenReady().then(async () => {
    steam.start();
    steam.wire(ipcMain);
    new SaveFiles(path.join(app.getPath('userData'), 'saves')).wire(ipcMain);

    const { port } = await listen(PORT, PORTS_TO_TRY);
    if (port !== PORT) console.warn(`[shell] port ${PORT} busy, using ${port}: this origin has its own save`);

    win = new BrowserWindow({
      width: 1280, height: 800, minWidth: 960, minHeight: 600,
      show: !SMOKE,
      backgroundColor: '#0b0912',
      title: RELEASE.demo ? 'Midnight Menagerie Demo' : 'Midnight Menagerie',
      icon: path.join(__dirname, 'icon.ico'),
      autoHideMenuBar: true,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        autoplayPolicy: 'no-user-gesture-required',
        backgroundThrottling: false,
      },
    });
    // Links out of the game open in the real browser, never in this window.
    win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
    win.on('closed', () => { win = null; });
    watchForCrashes(win);
    await win.loadURL(`http://127.0.0.1:${port}/game/index.html`);

    if (SMOKE) { await smoke(win); return; }

    const lobby = lobbyFromArgv(process.argv);
    if (lobby) steam.joinById(lobby);
  });

  app.on('window-all-closed', () => { steam.shutdown(); app.quit(); });
}

/* ── when the GPU or the page dies ───────────────────────────────────────────
   On this machine's integrated GPU, Chromium's GPU process can die after a
   long session ("GPU state invalid after WaitForGetOffsetInRange"); Electron
   restarts it, but the page's WebGL context is gone and the window just sits
   dark. So reload the page -- the game resumes a saved expedition from the
   title -- and write down why, in <userData>/shell.log, so a dark screen
   always leaves a reason behind. At most three reloads in two minutes, so a
   GPU that keeps dying cannot loop forever. */
function shellLog(line) {
  const msg = `${new Date().toISOString()} ${line}`;
  console.warn('[shell] ' + line);
  try { fs.appendFileSync(path.join(app.getPath('userData'), 'shell.log'), msg + '\n'); } catch { /* best effort */ }
}

function watchForCrashes(w) {
  const reloads = [];
  const reload = (why) => {
    const now = Date.now();
    while (reloads.length && now - reloads[0] > 120000) reloads.shift();
    if (reloads.length >= 3) { shellLog(`not reloading again (${why}): three reloads in two minutes`); return; }
    reloads.push(now);
    setTimeout(() => { if (!w.isDestroyed()) { shellLog(`reloading the page (${why})`); w.webContents.reload(); } }, 1500);
  };
  app.on('child-process-gone', (_e, d) => {
    shellLog(`child process gone: type=${d.type} reason=${d.reason} exitCode=${d.exitCode}`);
    if (d.type === 'GPU') reload('the GPU process died');
  });
  w.webContents.on('render-process-gone', (_e, d) => {
    shellLog(`page process gone: reason=${d.reason} exitCode=${d.exitCode}`);
    if (d.reason !== 'clean-exit') reload('the page process died');
  });
  w.webContents.on('unresponsive', () => shellLog('the page stopped responding'));
  w.webContents.on('responsive', () => shellLog('the page is responding again'));
  w.webContents.on('console-message', (e) => {
    if (e.level === 'error' || /context lost|CONTEXT_LOST/i.test(e.message || '')) shellLog(`console ${e.level}: ${e.message}`);
  });
}

async function smoke(w) {
  const errors = [];
  w.webContents.on('console-message', (e) => { if (e.level === 'error') errors.push(e.message); });
  let seen = null;
  for (let i = 0; i < 100 && !seen; i++) {
    await new Promise(r => setTimeout(r, 200));
    seen = await w.webContents.executeJavaScript(`(() => {
      if (!window.MM || !window.MM.ctx || !window.MM.ctx.scenes.currentName) return null;
      return { scene: window.MM.ctx.scenes.currentName, platform: window.MM.Platform.describe(),
               net: !!(window.__MM_HOST__ && window.__MM_HOST__.net),
               reason: (window.__MM_HOST__ && window.__MM_HOST__.steamReason) || '' };
    })()`).catch(() => null);
  }
  /* `--smoke-js=FILE`: run a script in the page once the title is up (click a
     button, say), wait, and report the scene it led to. */
  const jsFile = (process.argv.find(a => a.startsWith('--smoke-js=')) || '').slice(11);
  if (jsFile && seen) {
    await new Promise(r => setTimeout(r, 4000));
    await w.webContents.executeJavaScript(fs.readFileSync(jsFile, 'utf8')).catch((e) => errors.push('smoke-js: ' + e.message));
    await new Promise(r => setTimeout(r, 8000));
    seen.after = await w.webContents.executeJavaScript(`({ scene: MM.ctx.scenes.currentName,
      dom: document.querySelector('#dom-layer').innerHTML.length,
      warm: MM.ctx.stage && MM.ctx.stage.warmStage })`).catch((e) => 'eval failed: ' + e.message);
  }
  const shot = (process.argv.find(a => a.startsWith('--smoke-shot=')) || '').slice(13);
  if (shot && seen) {
    await new Promise(r => setTimeout(r, 4000));      // let the title's room draw
    fs.writeFileSync(shot, (await w.webContents.capturePage()).toPNG());
  }
  console.log('SMOKE ' + JSON.stringify({ ok: !!seen, ...(seen || {}), steam: steam.info().available, errors }));
  steam.shutdown();
  app.exit(seen ? 0 : 1);
}

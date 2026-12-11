/**
 * THE CHURCHYARD'S FELLED YEWS: WHERE THEIR STUMPS STAND (round 61 repair
 * 171f B). 171e's judges, all four: a stump "half behind the near headstone",
 * "almost entirely hidden behind the left headstone ... a grey sliver", its
 * roots running "off the bottom edge of the frame", and at the gate the two
 * of them "mirror-image ... flanking the path look placed". The floor draws
 * them (FLOOR_FRAG, MM_R25W 4, uStump171) wherever this puts them: on OPEN
 * lawn in the room's near or middle ground, clear of every stone by at least
 * the stump's own width and never behind one on the screen, the stump and the
 * first two-thirds of each of its roots in the frame; one either side of the
 * walk where the lawn has room, the second smaller, with a root fewer, at
 * another depth and the other way about; one root at least run to a stone's
 * foot or under the walk's kerb, so the props are tied into the ground. Where
 * no open lawn takes a whole stump, one smaller one in the clearest place.
 *
 * Pure: the room's placed props, its lens and its walk in; at most two stumps
 * out, each { x, z, size, roots, mirror } in world metres. The root fan is the
 * floor's own (its headings, lengths, meander and fork), in the eye's frame.
 */

/** A stump's radius at size 1, metres; its side wall stands STUMP_H of it. */
export const STUMP_R = 0.27;
export const STUMP_H = 0.95;
const TURNS = [0, -0.2, 0.2, -0.4, 0.4];
/** The roots' headings round from the stump's right, in its mirrored frame
 *  (171g A: -8, 50, 78, 130 and 188 degrees -- none toward the eye, where
 *  171f's hung under the stump as legs; a stump of four has no third). */
export const HEADS = [-0.1396, 0.8727, 1.3614, 2.2689, 3.2812];

const fract = (x) => x - Math.floor(x);
function h11(p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }

/** The floor's root fan, in the eye's frame (x across, y ahead) from the
 *  stump's centre, at size 1: per root its polyline, its length and its
 *  fork. `t` is the stump's slot, `mr` its mirror (1 or -1), `n` its root
 *  count (4 or 5), `rot` how far the whole fan is turned (radians, toward
 *  the eye's left). */
export function rootFan(t, mr, n, rot = 0) {
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const turn = (p) => [cr * mr * p[0] - sr * p[1], sr * mr * p[0] + cr * p[1]];   // (out of its mirrored frame, then turned)
  const out = [];
  for (const fk of (n < 5 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4])) {
    const hk = h11(fk * 3.7 + t * 5.1);
    const ang = HEADS[fk] + 0.06 * (hk - 0.5);
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const nx = -dy, ny = dx;
    const L = 2.0 + 1.6 * fract(hk * 7.3);
    const ph = fk * 2.1 + t;
    const at = (a) => {
      const wg = 0.17 * Math.sin(a * 1.3 + ph) * Math.min(Math.max(a * 1.54 - 0.23, 0), 1);
      return [dx * a + nx * wg, dy * a + ny * wg];
    };
    const pts = [];
    for (let i = 0; i <= 12; i++) pts.push(turn(at(STUMP_R + (L - STUMP_R) * i / 12)));
    /* the fork, a branch 23 degrees off it from 0.42-0.54 of its length */
    const af = L * (0.42 + 0.12 * fract(hk * 11.0));
    const sg = fk === 0 ? -0.389 : (fk === 4 ? 0.389 : Math.sign(fract(hk * 13.0) - 0.5) * 0.389);   // (171g A: the outer two's toward the eye)
    const bx = 0.921 * dx + sg * nx, by = 0.921 * dy + sg * ny;
    const LB = (L - af) * 0.80;
    const p0 = at(af);
    const fork = [];
    for (let i = 0; i <= 6; i++) fork.push(turn([p0[0] + bx * LB * i / 6, p0[1] + by * LB * i / 6]));
    out.push({ pts, L, fork, fk });
  }
  return out;
}

/**
 * Where the stumps stand. `placed` the room's props (x, z, w, h, hang, y);
 * `lens` lensOf()'s camera; `walk` { x, hw } the laid walk's centre line and
 * half width (none: hw 0). `aspect` the narrowest frame it must hold in.
 */
export function placeStumps(placed, lens, walk = { x: 0, hw: 0 }, aspect = 1.6, dbg = null) {
  if (!lens) return [];
  const fl = Math.hypot(lens.fx, lens.fz) || 1;
  const fx = lens.fx / fl, fz = lens.fz / fl;     // ahead, on the ground
  const rx = -fz, rz = fx;                         // across, on the ground
  const tanV = lens.tanV, tanH = tanV * aspect;
  /* screen (0..1 across, 0..1 down) of a world point */
  const scr = (x, y, z) => {
    const dx = x - lens.ex, dy = y - lens.ey, dz = z - lens.ez;
    const dp = dx * lens.fx + dy * lens.fy + dz * lens.fz;
    if (dp < 0.3) return null;
    const sx = (dx * lens.rx + dz * lens.rz) / (dp * tanH);
    const sy = (dx * lens.ux + dy * lens.uy + dz * lens.uz) / (dp * tanV);
    return [0.5 + 0.5 * sx, 0.5 - 0.5 * sy];
  };
  const world = (c, a) => [lens.ex + c * rx + a * fx, lens.ez + c * rz + a * fz];
  /* the stones and everything else that stands on the lawn: a footprint and
     its rectangle on the screen */
  /* (a prop's quad is wider than what is drawn on it: a headstone's stone
     is about 0.72 of it, a chest tomb's plinth 0.92, a cross's arms 0.6;
     a tomb stands half a metre deep, a stone a hand) */
  const props = (placed || []).filter((p) => !p.hang && (p.y ?? 0) < 0.3 && p.w > 0.05).map((p) => {
    const hx = p.w * (p.shape === 70 ? 0.46 : (p.shape === 69 ? 0.36 : 0.30)), hz = p.shape === 70 ? 0.45 : 0.15;
    const q = [];
    for (const u of [-1, 1]) for (const v of [-1, 1]) for (const y of [0, p.h * 0.95]) q.push(scr(p.x + u * hx * rx + v * hz * fx, y, p.z + u * hx * rz + v * hz * fz));
    const box = q.every(Boolean) ? [Math.min(...q.map((v) => v[0])), Math.min(...q.map((v) => v[1])),
                                    Math.max(...q.map((v) => v[0])), Math.max(...q.map((v) => v[1]))] : null;
    return { x: p.x, z: p.z, hx, hz, box };
  });
  /* how far a world point lies outside a prop's footprint */
  const gapTo = (x, z, p) => {
    const dc = (x - p.x) * rx + (z - p.z) * rz, da = (x - p.x) * fx + (z - p.z) * fz;
    return Math.hypot(Math.max(Math.abs(dc) - p.hx, 0), Math.max(Math.abs(da) - p.hz, 0));
  };
  const inF = (s, m = 0.0) => s && s[0] > m && s[0] < 1 - m && s[1] > 0.02 && s[1] < 0.985;
  const fans = {};
  const fanOf = (t, mr, n, rot) => fans[`${t}${mr}${n}${rot}`] || (fans[`${t}${mr}${n}${rot}`] = rootFan(t, mr, n, rot));
  /* a stump of `size` at (c, a) eye metres: null where it may not stand --
     on the walk, nearer a stone than its own width, out of the frame, or
     over or behind a stone on the screen */
  const site = (c, a, size) => {
    const R = STUMP_R * size, H = STUMP_H * R;
    const [x, z] = world(c, a);
    if (walk.hw > 0 && Math.abs(x - walk.x) < walk.hw + 0.55 + R) return null;
    let clear = 9;
    for (const p of props) clear = Math.min(clear, gapTo(x, z, p) - R);
    if (clear < 2.0 * R) return null;
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
    for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      for (const y of [0, H]) {
        const s = scr(x + R * (u * rx + v * fx), y, z + R * (u * rz + v * fz));
        if (!inF(s, 0.03)) return null;
        x0 = Math.min(x0, s[0]); y0 = Math.min(y0, s[1]); x1 = Math.max(x1, s[0]); y1 = Math.max(y1, s[1]);
      }
    }
    const mx = 0.25 * (x1 - x0), my = 0.25 * (y1 - y0);
    for (const p of props) {
      const b = p.box;
      if (b && b[0] < x1 + mx && b[2] > x0 - mx && b[1] < y1 + my && b[3] > y0 - my) return null;
    }
    const s0 = scr(x, 0, z);
    const sf = scr(x - 1.25 * R * fx, 0, z - 1.25 * R * fz);   // (171g A: its flared foot's nearest point)
    return { x, z, c, a, size, clear, sx: s0[0], sy: s0[1], sw: x1 - x0, foot: sf[1], dw: walk.hw > 0 ? Math.abs(x - walk.x) : Math.abs(c) };
  };
  /* ...and its fan, turned `mr`: null if a root runs under its foot, or
     unless each root's first two-thirds is in the frame (and so its fork); how many are tied, running at their far
     end to a stone's foot or under the walk's kerb; and its score -- near or
     middle lawn -- the larger in the near lawn, the smaller the nearer
     still -- toward the frame's middle, in the open, tied */
  const fan = (st, t, mr, n, rot) => {
    const rs = fanOf(t, mr, n, rot);
    /* (171g A: no root -- its near edge, a root's width toward the eye --
       below the stump's foot within one stump width of its centre) */
    for (const r of rs) {
      for (const p of r.pts) {
        const [wx, wz] = world(st.c + p[0] * st.size, st.a + p[1] * st.size);
        const s0 = scr(wx, 0, wz);
        if (!s0 || Math.abs(s0[0] - st.sx) >= st.sw) continue;
        const [ex, ez] = world(st.c + p[0] * st.size, st.a + (p[1] - 0.13) * st.size);
        const s1 = scr(ex, 0, ez);
        if (s1 && s1[1] > st.foot) return null;
      }
    }
    for (const r of rs) {
      const k = Math.ceil(r.pts.length * 2 / 3);
      for (let i = 0; i < k; i += 2) {
        const [wx, wz] = world(st.c + r.pts[i][0] * st.size, st.a + r.pts[i][1] * st.size);
        if (!inF(scr(wx, 0, wz))) return null;
      }
    }
    if (!st.near) st.near = props.filter((p) => Math.hypot(p.x - st.x, p.z - st.z) < 3.8 * st.size + p.hx + p.hz);
    let tied = 0;
    for (const r of rs) {
      let tie = false;
      for (const pt of r.pts.slice(Math.floor(r.pts.length * 0.45)).concat(r.fork.slice(2))) {
        const [wx, wz] = world(st.c + pt[0] * st.size, st.a + pt[1] * st.size);
        if (walk.hw > 0 && Math.abs(wx - walk.x) < walk.hw + 0.30) tie = true;
        for (const p of st.near) if (!tie && gapTo(wx, wz, p) < 0.12) tie = true;
        if (tie) break;
      }
      if (tie) tied++;
    }
    const score = -6.0 * Math.abs(st.sy - (n < 5 ? 0.86 : 0.80)) - 2.0 * Math.max(Math.abs(st.sx - 0.5) - 0.32, 0) + 8.0 * st.sw
                + (tied ? 1.0 : 0) + 0.5 * Math.min(st.clear, 1.5) - 0.6 * Math.abs(rot);
    return Object.assign({}, st, { roots: n, mirror: mr, rot, t, tied, score });
  };
  /* every place it may stand on one side of the walk (of the eye's own line
     where there is none), best first */
  const all = (side, size, t, n) => {
    const out = [];
    for (let a = 2.5; a <= 12.0; a += 0.35) {
      for (let c = -7.0; c <= 7.0; c += 0.35) {
        const [x] = world(c, a);
        if ((walk.hw > 0 ? Math.sign(x - walk.x) : Math.sign(c)) !== side) continue;
        const st = site(c, a, size);
        if (!st) continue;
        /* (its fan either way about, and turned up to 0.4 rad off 171e's
           headings, so a root toward the eye need not run out of the frame) */
        let b = null;
        for (const rot of TURNS) {
          for (const mr of [1, -1]) {
            const f = fan(st, t, mr, n, rot);
            if (f && (!b || f.score > b.score)) b = f;
          }
          if (b) break;   // (171e's headings where they fit; turned only where they do not)
        }
        if (b) out.push(b);
      }
    }
    if (dbg) dbg.push(...out);
    return out.sort((p, q) => q.score - p.score);
  };
  /* the larger, five roots, on one side -- as large as the lawn there
     takes, the nearer and the larger on the screen the better; the second
     smaller with a root fewer on the other -- never its mirror: another
     depth on the screen, another way off the walk -- the pair the best
     placed together */
  const best = (side, sizes, t, n) => {
    let l = [];
    for (const size of sizes) l = l.concat(all(side, size, t, n));
    return l.sort((p, q) => q.score - p.score);
  };
  let pick = null;
  for (const s1 of [-1, 1]) {
    const As = best(s1, [1.0, 0.85], 0, 5);
    if (!As.length) continue;
    /* (0.7 of the larger wherever the lawn takes it; 0.55 only where not) */
    let Bs = best(-s1, [0.7], 1, 4);
    if (!Bs.some((b) => Math.abs(b.sy - As[0].sy) >= 0.06)) Bs = best(-s1, [0.55], 1, 4);
    for (const A of As.slice(0, 60)) {
      let sc = A.score, B = null;
      for (const b of Bs) {
        if (b.size > 0.75 * A.size || Math.abs(b.sy - A.sy) < 0.06 || Math.abs(b.dw - A.dw) < 0.35) continue;
        const v = A.score + b.score + 4 + (b.mirror === A.mirror ? 0.3 : 0);
        if (v > sc) { sc = v; B = b; }
        break;   // (sorted: the first that may stand beside it is its best)
      }
      sc += (A.tied || (B && B.tied)) ? 2 : 0;
      if (!pick || sc > pick.sc) pick = { A, B, sc };
    }
  }
  /* no open lawn takes a whole stump: one smaller, in the clearest place --
     or a smaller one nearer, where it reads the larger on the screen */
  const small = best(-1, [0.7, 0.55, 0.45], 0, 4).concat(best(1, [0.7, 0.55, 0.45], 0, 4)).sort((p, q) => q.score - p.score);
  if (small.length && (!pick || (!pick.B && small[0].score > pick.A.score + (pick.A.tied ? 2 : 0) - (small[0].tied ? 2 : 0) + 0.5))) pick = { A: small[0], B: null };
  if (!pick) return [];
  return [pick.A, pick.B].filter(Boolean).map((s) => ({ x: s.x, z: s.z, size: s.size, roots: s.roots, mirror: s.mirror, rot: s.rot, t: s.t, tied: s.tied, eye: [s.c, s.a] }));
}

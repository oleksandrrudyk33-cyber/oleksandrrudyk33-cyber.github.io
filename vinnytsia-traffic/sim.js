/* Рух на вулицях: смуги, перехрестя, світлофори, події. Без графіки, щоб можна було перевіряти окремо. */
(function (root) {
'use strict';
const LANE = 1.8, V0 = 15.5, ACC = 11, BRK = 17, GAP = 1.0, CLEAR = .5;
const TYPES = { // len, швидкість, терпіння, очки, частка
  car: { len: 6.4, v: 1, pat: 13, pts: 25 }, taxi: { len: 6.4, v: 1.12, pat: 11, pts: 30 },
  van: { len: 8.1, v: .92, pat: 14, pts: 35 }, bus: { len: 9, v: .9, pat: 14, pts: 45 },
  trolley: { len: 12.9, v: .82, pat: 17, pts: 70 }, tram: { len: 22, v: .8, pat: 19, pts: 150 },
  amb: { len: 7.8, v: 1.3, pat: 99, pts: 400 }
};
/* фази: найпряміша пара вулиць їде разом, решта окремо */
function phases(j, dir) {
  const A = j.arms, ax = {}, st = (a, b) => dir[a][0] * dir[b][0] + dir[a][1] * dir[b][1]; let best = null, bv = 9;
  if (A.length === 4) for (const [p, q] of [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]]) { const v = st(A[p[0]], A[p[1]]) + st(A[q[0]], A[q[1]]); if (v < bv) { bv = v; best = [A[p[0]], A[p[1]]]; } }
  else for (let i = 0; i < A.length; i++) for (let k = 0; k < i; k++) { const v = st(A[i], A[k]); if (v < bv) { bv = v; best = [A[i], A[k]]; } }
  for (const a of A) ax[a] = best && best.includes(a) ? 0 : 1; if (A.length === 2) ax[A[0]] = 0, ax[A[1]] = 1; return ax;
}
function radius(j, dir) { // стоп-лінія далі, коли вулиці сходяться гостро
  const an = j.arms.map(a => Math.atan2(dir[a][1], dir[a][0])).sort((a, b) => a - b); let m = 9; an.forEach((a, i) => { const d = i ? a - an[i - 1] : a + Math.PI * 2 - an[an.length - 1]; if (an.length > 1) m = Math.min(m, d); }); return Math.max(6.2, Math.min(11, 3.75 / Math.tan(Math.min(1.5, m / 2)) + 2.6));
}
function curve(pts) { // ламана з довжинами
  const n = pts.length, cum = [0]; for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { p: pts, cum, len: cum[n - 1] };
}
function at(c, s, o) { // точка й напрямок на відстані s
  const u = c.cum, n = u.length; let i = c.h || 1; if (i >= n) i = 1; while (i > 1 && u[i - 1] > s) i--; while (i < n - 1 && u[i] < s) i++; c.h = i;
  const a = c.p[i - 1], b = c.p[i], L = u[i] - u[i - 1] || 1, t = (s - u[i - 1]) / L; o.x = a[0] + (b[0] - a[0]) * t; o.z = a[1] + (b[1] - a[1]) * t; o.dx = (b[0] - a[0]) / L; o.dz = (b[1] - a[1]) / L; return o;
}
const chaikin = p => { const r = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(.25, 4 / L); if (i) r.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); if (i < p.length - 2) r.push([b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k]); } r.push(p[p.length - 1]); return r; };
function offset(p, d) { return p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / L * d, q[1] + (b[0] - a[0]) / L * d]; }); }
function trim(p, a, b) { // зрізати a на початку і b в кінці
  const c = curve(p), o = {}, r = [], s1 = c.len - b; at(c, a, o); r.push([o.x, o.z]); for (let i = 0; i < p.length; i++) if (c.cum[i] > a + .2 && c.cum[i] < s1 - .2) r.push(p[i]); at(c, s1, o); r.push([o.x, o.z]); return r;
}
function network(city) {
  const J = {}, lanes = [], byKey = {}, ports = [];
  for (const k in city.nodes) J[k] = { id: k, x: city.nodes[k][0], z: city.nodes[k][1], r: 6.2, arms: [], phase: 0, clear: 0, since: 0, burst: 0, res: [], conn: {}, y: 0 };
  for (const l of city.links) { if (J[l.a]) J[l.a].arms.push(l.b); if (J[l.b]) J[l.b].arms.push(l.a); }
  for (const k in J) { const j = J[k], dir = {}, o = {}; for (const l of city.links) if (l.a === k || l.b === k) { const c = curve(l.a === k ? l.p : l.p.slice().reverse()); at(c, Math.min(9, c.len), o); const x = o.x - j.x, z = o.z - j.z, d = Math.hypot(x, z) || 1; dir[l.a === k ? l.b : l.a] = [x / d, z / d]; } j.dir = dir; j.r = radius(j, dir); j.axis = phases(j, dir); }
  for (const l of city.links) {
    const c = chaikin(chaikin(l.p)); l.c = c;
    for (const [a, b, p] of [[l.a, l.b, c], [l.b, l.a, c.slice().reverse()]]) {
      const q = trim(offset(p, LANE), J[a] ? J[a].r : 0, J[b] ? J[b].r : 0), L = Object.assign(curve(q), { a, b, n: l.n, cars: [], id: lanes.length, heat: 0 }); lanes.push(L); byKey[a + '>' + b] = L;
      if (!J[a]) ports.push(a);
    }
  }
  const e = { }, f = { };
  for (const k in J) { const j = J[k], C = [];
    for (const a of j.arms) for (const b of j.arms) if (a !== b) {
      const i = byKey[a + '>' + k], o = byKey[k + '>' + b]; at(i, i.len, e); at(o, 0, f); const d = Math.hypot(f.x - e.x, f.z - e.z) * .42, pts = [];
      for (let q = 0; q <= 14; q++) { const t = q / 14, u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; pts.push([w[0] * e.x + w[1] * (e.x + e.dx * d) + w[2] * (f.x - f.dx * d) + w[3] * f.x, w[0] * e.z + w[1] * (e.z + e.dz * d) + w[2] * (f.z - f.dz * d) + w[3] * f.z]); }
      const c = Object.assign(curve(pts), { a, b, j, conn: true, id: C.length }); C.push(c); j.conn[a + '>' + b] = c;
    }
    for (const c of C) c.hit = C.map(d => { if (d === c || d.a === c.a) return false; let m = 9; for (const p of c.p) for (const q of d.p) m = Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])); return m < 2.5; });
  }
  return { J, lanes, byKey, ports };
}
class Sim {
  constructor(city, shift, seed) {
    Object.assign(this, network(city)); this.city = city; this.cfg = shift; this.wt = shift.ports || Object.fromEntries(this.ports.map(p => [p, 1])); this.R = rng(seed || 1); this.t = 0; this.cars = []; this.ev = []; this.nid = 1; this.jam = 0; this.score = 0; this.streak = 0; this.best = 0; this.idle = 0;
    this.power = 0; this.wave = 0; this.out = 0; this.clean = 0; this.passes = 0; this.over = 0; this.q = {}; this.acc = 0; this.angry = 0; this.saved = 0; this.towed = 0;
    for (const p of this.ports) this.q[p] = []; this.list = shift.events.map(e => ({ ...e })); this.warm = 0;
    for (const k in this.J) this.J[k].since = 9;
  }
  get mult() { return 1 + Math.min(7, Math.floor(this.streak / 8)); }
  route(a, b) { // найкоротший шлях із випадковим смаком водія
    const D = { [a]: 0 }, pr = {}, done = {}; for (;;) { let u = null; for (const k in D) if (!done[k] && (u === null || D[k] < D[u])) u = k; if (u === null) return null; if (u === b) break; done[u] = 1; if (u !== a && !this.J[u]) continue;
      for (const L of this.lanes) if (L.a === u && L.b !== pr[u]) { const w = D[u] + L.len * (.75 + this.R() * .6) + L.cars.length * 2.5; if (!(D[L.b] <= w)) { D[L.b] = w; pr[L.b] = u; } } }
    const r = [b]; while (r[0] !== a) r.unshift(pr[r[0]]); return r;
  }
  far() { let b = null, v = 0; for (let i = 0; i < 8; i++) { const p = this.ports, a = p[Math.floor(this.R() * p.length)], c = p[Math.floor(this.R() * p.length)]; if (a === c) continue; const r = this.route(a, c); if (r && r.length > v) { v = r.length; b = r; } } return b; }
  spawn(type, r) {
    const T = TYPES[type], path = []; for (let i = 0; i < r.length - 1; i++) { path.push(this.byKey[r[i] + '>' + r[i + 1]]); if (i < r.length - 2) path.push(this.J[r[i + 1]].conn[r[i] + '>' + r[i + 2]]); }
    if (path.some(p => !p)) return null;
    const c = { id: this.nid++, type, len: T.len, vf: T.v * (type === 'car' ? .93 + this.R() * .16 : 1), pat: T.pat, path, i: 0, s: 0, v: V0 * .7, wait: 0, slow: 0, col: this.R(), born: this.t, go: null, angry: 0 };
    this.q[r[0]].push(c); return c;
  }
  tap(id) { const j = this.J[id]; if (!j || this.over) return; j.phase ^= 1; j.clear = CLEAR; j.since = 0; j.burst = 0; this.ev.push({ k: 'switch', j }); }
  tow(c) { if (!c.broken || c.tow) return; c.tow = .001; this.ev.push({ k: 'tow', c }); }
  useWave() { if (this.power < 1 || this.over || this.wave > 0) return false; this.power = 0; this.wave = 6.5; for (const c of this.cars) { c.wait = 0; c.angry = 0; } this.ev.push({ k: 'wave' }); return true; }
  green(j, a) { return this.wave > 0 || (j.clear <= 0 && j.axis[a] === j.phase); }
  add(p, c) { this.score += p; this.ev.push({ k: 'pts', p, c }); }
  grant(c, L, j) {
    if (!this.green(j, L.a)) return false; const con = c.path[c.i + 1], o = c.path[c.i + 2]; let room = o.len;
    if (o.cars.length) { const z = o.cars[o.cars.length - 1]; room = z.s - z.len + z.v * .75; }
    for (const r of j.res) { if (r.con.b === con.b && r.c.path[r.c.i] !== o) room -= r.c.len + GAP; if (this.wave <= 0 && con.hit[r.con.id]) return false; }
    if (room < Math.min(c.len, o.len - 4) + 1.2) return false;
    j.res.push({ c, con }); c.go = j; return true;
  }
  step(dt) {
    if (this.over) return; this.t += dt; const cfg = this.cfg, k = this.t / cfg.dur; if (this.wave > 0) this.wave -= dt;
    for (const id in this.J) { const j = this.J[id]; if (j.clear > 0) j.clear -= dt; j.since += dt; }
    /* потік машин */
    const rate = cfg.rate[0] + (cfg.rate[1] - cfg.rate[0]) * Math.min(1, k * 1.15) + cfg.rate[2] * Math.max(0, Math.sin(this.t * .42)); this.acc += dt * rate * (this.t < 3 ? 1.6 : 1);
    while (this.acc > 1 && this.t < cfg.dur - 3) { this.acc--; if (this.cars.length > 120) continue; const P = this.wt, pick = x => { let s = 0; for (const a in P) if (a !== x) s += P[a]; s *= this.R(); for (const a in P) if (a !== x && (s -= P[a]) <= 0) return a; return this.ports[0]; }; const a = pick(), b = pick(a), r = this.route(a, b), u = this.R(); if (r) this.spawn(u < .1 ? 'taxi' : u < .2 ? 'van' : u < .27 ? 'bus' : 'car', r); }
    while (this.list.length && this.list[0].t <= this.t) { const e = this.list.shift(); if (e.k === 'tram' || e.k === 'trolley') { const L = e.k === 'tram' ? this.city.tram : this.city.trol, r = L && L.length ? L[(e.n || this.nid) % L.length].slice() : this.far(); if (r) this.spawn(L && L.length ? e.k : 'trolley', e.r ? r.reverse() : r); }
      else if (e.k === 'amb') { const r = e.a ? this.route(e.a, e.b) : this.far(), c = r && this.spawn('amb', r); if (c) { this.q[r[0]].unshift(this.q[r[0]].pop()); c.left = e.s || Math.max(20, 7 + c.path.reduce((s, p) => s + p.len, 0) / 13); this.ev.push({ k: 'amb', c }); } }
      else if (e.k === 'break') { const cs = this.cars.filter(c => (c.type === 'car' || c.type === 'taxi') && !c.path[c.i].conn && c.v > 5 && c.i > 0 && c.s > 10 && c.path[c.i].len - c.s > 14); if (cs.length) { const c = cs[Math.floor(this.R() * cs.length)]; c.broken = 1; this.ev.push({ k: 'break', c }); } else this.list.unshift({ ...e, t: this.t + 1 }); } }
    let pend = 0;
    for (const p in this.q) { const q = this.q[p]; if (!q.length) continue; const c = q[0], L = c.path[0], z = L.cars[L.cars.length - 1]; if (!z || z.s - z.len > 1.5) { q.shift(); c.s = 0; if (z) c.v = Math.min(c.v, z.v + 2); L.cars.push(c); this.cars.push(c); } for (const c of q) { c.wait += dt; if (c.wait > 5) pend++; } }
    /* машини */
    let angry = 0; for (const L of this.lanes) { let h = 0; for (const c of L.cars) if (c.v < 2) h++; L.heat += (Math.min(1, h * 7 / L.len) - L.heat) * Math.min(1, dt * 2.5); }
    for (const c of this.cars) {
      let P = c.path[c.i], v0 = V0 * c.vf * cfg.v * (this.wave > 0 ? 1.45 : 1), gap = 1e3, lv = 0; const rest = P.len - c.s;
      if (c.broken) { c.v = Math.max(0, c.v - 26 * dt); c.bt = (c.bt || 0) + dt; if (c.bt > 22) this.tow(c); if (c.tow) { c.tow += dt; if (c.tow > .9) { this.leave(c); this.towed++; this.add(60 * this.mult, c); } } }
      if (P.conn) { // у перехресті
        const o = c.path[c.i + 1]; for (const r of P.j.res) if (r.c !== c && r.con.b === P.b && r.c.path[r.c.i] === P && r.c.s > c.s) { const g = r.c.s - r.c.len - c.s; if (g < gap) { gap = g; lv = r.c.v; } else if (r.con !== P) { const g2 = (P.len - c.s) - (r.con.len - r.c.s) - r.c.len; if (g2 > -2 && g2 < gap) { gap = g2; lv = r.c.v; } } }
        const z = o.cars[o.cars.length - 1]; if (z) { const g = rest + z.s - z.len; if (g < gap) { gap = g; lv = z.v; } }
        if (this.wave <= 0) v0 *= .86;
      } else {
        const n = P.cars.indexOf(c); if (n > 0) { const z = P.cars[n - 1]; gap = z.s - z.len - c.s; lv = z.v; }
        else if (c.i < c.path.length - 1) {
          const j = P.b && this.J[P.b]; if (c.go !== j && rest < 3 + c.v * c.v / (2 * BRK) + c.v * .12) this.grant(c, P, j);
          if (c.go !== j) { gap = rest + GAP * .4; lv = 0; } else { const con = c.path[c.i + 1], o = c.path[c.i + 2]; let q = null, qs = 1e3; for (const r of j.res) if (r.c !== c && r.con === con && r.c.path[r.c.i] === con) { const g = rest + r.c.s - r.c.len; if (g < qs) { qs = g; q = r.c; } } if (q) { gap = qs; lv = q.v; } const z = o.cars[o.cars.length - 1]; if (z) { const g = rest + con.len + z.s - z.len; if (g < gap) { gap = g; lv = z.v; } } }
        }
      }
      if (!c.broken) {
        const dv = c.v - lv, ss = GAP + Math.max(0, c.v * .22 + c.v * dv / (2 * Math.sqrt(ACC * BRK))); let a = ACC * cfg.a * (1 - Math.pow(c.v / v0, 4) - Math.pow(ss / Math.max(.15, gap), 2)); a = Math.max(-40, a); c.v = Math.max(0, c.v + a * dt); if (gap < .25) c.v = 0; c.brk = a < -3 || c.v < .5;
      }
      c.s += c.v * dt;
      if (c.v < 1.2) { c.wait += dt; c.slow += dt; } else c.wait = Math.max(0, c.wait - dt * (c.v / V0) * 3.2);
      if (c.type === 'amb') { c.left -= dt; if (c.left <= 0 && !c.late) { c.late = 1; this.jam += 12; this.streak = 0; this.ev.push({ k: 'late', c }); } }
      else if (!c.broken) { const was = c.angry; c.angry = c.wait > c.pat ? 1 : c.angry && c.wait > c.pat * .6 ? 1 : 0; if (c.angry && !was) { this.streak = Math.max(0, this.streak - 12); this.ev.push({ k: 'angry', c }); } angry += c.angry; }
      if (c.s >= P.len) this.next(c, P);
    }
    if (this.dead) { this.cars = this.cars.filter(c => !c.gone); this.dead = false; }
    for (const id in this.J) { const j = this.J[id]; if (j.res.length) j.res = j.res.filter(r => { if (r.c.gone) return false; const P = r.c.path[r.c.i]; return P !== r.con ? (P.conn ? false : P === r.c.path[r.c.path.indexOf(r.con) + 1] ? r.c.s < Math.min(r.c.len, 5) * .75 : true) : true; }); }
    this.idle += dt; if (this.idle > 6 && this.streak) { this.streak = Math.max(0, this.streak - 6); this.idle = 3; }
    this.angry = angry + pend; const n = this.angry; this.jam += dt * (n ? Math.min(9, .75 + n * .62) * cfg.jam : -2.6); this.jam = Math.max(0, this.jam);
    if (this.jam >= 100) { this.jam = 100; this.over = -1; this.ev.push({ k: 'lose' }); }
    else if (this.t >= cfg.dur) { this.over = 1; const b = Math.round((100 - this.jam) * 10); this.score += b; this.calm = b; this.stars = this.score >= cfg.star[1] ? 3 : this.score >= cfg.star[0] ? 2 : 1; this.ev.push({ k: 'win' }); }
  }
  next(c, P) {
    const s = c.s - P.len; if (P.conn) { const o = c.path[c.i + 1]; c.i++; c.s = s; o.cars.push(c); c.go = null; o.cars.sort((a, b) => b.s - a.s); return; }
    P.cars.splice(P.cars.indexOf(c), 1);
    if (c.i === c.path.length - 1) { this.out++; const T = TYPES[c.type]; if (c.type === 'amb') { if (!c.late) { this.saved++; this.add(T.pts * this.mult, c); this.jam = Math.max(0, this.jam - 10); this.ev.push({ k: 'saved', c }); } } else this.add(T.pts * this.mult, c); this.leave(c); return; }
    c.i++; c.s = s; const j = this.J[P.b]; this.passes++; const ok = c.slow < .7 || this.wave > 0; c.slow = 0; j.burst++;
    if (ok) { this.clean++; const m = this.mult; this.streak++; this.best = Math.max(this.best, this.streak); this.idle = 0; this.power = Math.min(1, this.power + (this.wave > 0 ? 0 : .017)); this.score += 10 * this.mult; if (this.mult > m) this.ev.push({ k: 'mult', m: this.mult, c }); this.ev.push({ k: 'clean', c, j }); } else { this.score += 5; this.streak = Math.max(0, this.streak - 2); this.power = Math.min(1, this.power + .007); this.ev.push({ k: 'pass', c, j }); }
    const B = { 6: 60, 10: 150, 15: 300, 20: 500 }[j.burst]; if (B && this.wave <= 0) { this.score += B; this.ev.push({ k: 'burst', n: j.burst, p: B, j }); }
  }
  leave(c) { c.gone = true; this.dead = true; for (const P of c.path) if (P.cars) { const i = P.cars.indexOf(c); if (i >= 0) P.cars.splice(i, 1); } }
  pos(c, back, o) { let i = c.i, s = c.s - back; while (s < 0 && i > 0) { i--; s += c.path[i].len; } if (s < 0) { at(c.path[i], 0, o); o.x += o.dx * s; o.z += o.dz * s; return o; } return at(c.path[i], s, o); }
}
function rng(a) { a >>>= 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const E = (t, k, x) => Object.assign({ t, k }, x || {});
const SHIFTS = [
  { id: 'ranok', n: 'Ранковий пік', d: 'Місто їде на роботу. Сонце, сухо, перші трамваї.', clock: [7, 9.5], dur: 95, rate: [.95, 1.7, .25], v: 1, a: 1, jam: 1, star: [16000, 26000],
    ports: { W1: 1.2, W2: 1.2, S1: .8, S2: .9, S3: .9, N1: .4, E1: 1.3 }, events: [E(5, 'tram'), E(20, 'trolley'), E(32, 'tram', { r: 1 }), E(44, 'amb', { a: 'S3', b: 'W1', s: 27 }), E(58, 'tram'), E(66, 'break'), E(74, 'trolley', { r: 1 })] },
  { id: 'doshch', n: 'Вечір під дощем', d: 'Усі додому одразу. Мокро, гальма довші, поломки частіші.', clock: [17, 20], dur: 105, rate: [1.5, 2.3, .4], v: .97, a: .9, jam: 1.1, star: [25000, 38000],
    ports: { W1: 1, W2: 1, S1: 1.1, S2: 1, S3: 1, N1: .7, E1: 1.5 }, events: [E(4, 'tram', { r: 1 }), E(14, 'trolley'), E(24, 'break'), E(31, 'tram'), E(40, 'amb', { a: 'E1', b: 'S1', s: 27 }), E(52, 'trolley', { r: 1, n: 1 }), E(58, 'break'), E(64, 'tram', { r: 1 }), E(75, 'amb', { a: 'W2', b: 'S3', s: 27 }), E(84, 'break'), E(88, 'tram')] },
  { id: 'snih', n: 'Різдвяна ніч', d: 'Сніг, гірлянди й найбільший затор року.', clock: [20, 24], dur: 115, rate: [1.45, 2.15, .4], v: .94, a: .82, jam: 1.15, star: [34000, 50000],
    ports: { W1: 1.1, W2: 1.1, S1: 1.1, S2: 1.1, S3: 1.1, N1: .8, E1: 1.5 }, events: [E(3, 'tram'), E(12, 'break'), E(20, 'tram', { r: 1 }), E(27, 'trolley'), E(33, 'amb', { a: 'S1', b: 'E1', s: 28 }), E(45, 'break'), E(50, 'tram'), E(57, 'trolley', { r: 1 }), E(63, 'amb', { a: 'S3', b: 'W2', s: 28 }), E(72, 'break'), E(78, 'tram', { r: 1 }), E(88, 'amb', { a: 'E1', b: 'S2', s: 24 }), E(96, 'break'), E(100, 'tram')] }
];
/* складність району: множник потоку на кожну зміну й пороги зірок, підібрано пробними іграми (tools/tune.js) */
const TUNE = {
  kyivska: [[1.07,10000,21000],[0.83,20500,28000],[0.79,19500,28000]],
  tiazhyliv: [[1.11,9500,14500],[1.02,37500,47000],[0.98,32500,45500]],
  stare: [[1.04,11000,20000],[0.67,14500,26000],[0.74,17500,29000]],
  zamostia: [[1.07,14500,21500],[0.76,21500,29500],[0.74,17000,23500]],
  vyshenka: [[1.11,14500,20500],[1.1,41500,49000],[1.09,40500,57000]],
  podillia: [[1.11,16000,23000],[0.86,20500,29500],[0.84,25000,33000]]
};
function shiftOf(id, i) {
  const s = SHIFTS[i]; if (id === 'centr') return s; const t = (TUNE[id] || [])[i] || [1, s.star[0], s.star[1]];
  return Object.assign({}, s, { ports: null, rate: s.rate.map(v => v * t[0]), star: [t[1], t[2]], events: s.events.map(e => ({ t: e.t, k: e.k, r: e.r })) });
}
root.TJ = { shiftOf, TUNE, Sim, SHIFTS, TYPES, LANE, V0, at, curve, chaikin, offset, network, rng };
})(typeof window !== 'undefined' ? window : globalThis);

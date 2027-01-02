/* Рух на вулицях: смуги, перехрестя, світлофори, події. Без графіки, щоб можна було перевіряти окремо. */
(function (root) {
'use strict';
const LANE = 1.8, V0 = 15.5, ACC = 11, BRK = 17, GAP = 1.0, CLEAR = .5;
const TYPES = { // len, швидкість, терпіння, очки, частка
  car: { len: 6.4, v: 1, pat: 13, pts: 25 }, taxi: { len: 6.4, v: 1.12, pat: 11, pts: 30 },
  van: { len: 8.1, v: .92, pat: 14, pts: 35 }, bus: { len: 9, v: .9, pat: 14, pts: 45 },
  trolley: { len: 12.9, v: .82, pat: 17, pts: 70 }, tram: { len: 22, v: .8, pat: 19, pts: 150 },
  amb: { len: 7.8, v: 1.3, pat: 99, pts: 400 }, fire: { len: 9.2, v: 1.2, pat: 99, pts: 400 },
  wed: { len: 6.4, v: 1, pat: 16, pts: 60 }, bike: { len: 3.3, v: .66, pat: 22, pts: 30 }, plow: { len: 8.6, v: .55, pat: 99, pts: 200 }
};
const CROSS = { ducks: 1, geese: 1, students: 1, tourists: 1 };
/* своє в кожному районі: подія, назва й секунди появи */
const SPEC = { centr: ['chime', [38, 76]], vyshenka: ['bikes', [34, 86]], podillia: ['students', [28, 58, 90]], zamostia: ['train', [34, 74]], kyivska: ['tourists', [27, 55, 88]], stare: ['geese', [25, 50, 80]], tiazhyliv: ['match', [46]], pyrohove: ['excurs', [28, 62, 92]] };
const SOS = c => c.type === 'amb' || c.type === 'fire';
/* покращення з депо: чотири рівні, нульовий без покращення */
const UP = { tow: [22, 14, 9, 5], towT: [.9, .7, .55, .4], wave: [6.5, 7.5, 8.5, 10], pow: [1, 1.15, 1.3, 1.5], pat: [1, 1.1, 1.2, 1.32], cop: [0, 1, 2, 3] };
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
/* яку вулицю перекрити на свято: без неї всі в'їзди мають лишитися з'єднаними, а об'їзд коротким */
function closedOf(net, city) {
  const rail = {}; for (const t of (city.tram || [])) for (let i = 1; i < t.length; i++) rail[t[i - 1] + t[i]] = rail[t[i] + t[i - 1]] = 1;
  const cost = no => { let sum = 0; const P = [...new Set(net.ports)]; for (const a of P) { const D = { [a]: 0 }, done = {}; for (;;) { let u = null; for (const k in D) if (!done[k] && (u === null || D[k] < D[u])) u = k; if (u === null) break; done[u] = 1; if (u !== a && !net.J[u]) continue; for (const L of net.lanes) if (L.a === u && !(no && ((L.a === no.a && L.b === no.b) || (L.a === no.b && L.b === no.a)))) { const w = D[u] + L.len; if (!(D[L.b] <= w)) D[L.b] = w; } } for (const b of P) if (b !== a) { if (D[b] === undefined) return 1e9; sum += D[b]; } } return sum; };
  let b = null, v = 1e8; for (const l of city.links) { if (!net.J[l.a] || !net.J[l.b]) continue; const c = cost(l) + (rail[l.a + l.b] ? 4e6 : 0) + (net.byKey[l.a + '>' + l.b].len < 26 ? 2e6 : 0); if (c < v) { v = c; b = l; } } return b;
}
class Sim {
  constructor(city, shift, seed, up) {
    const u = up || {}; this.towAt = UP.tow[u.tow || 0]; this.towT = UP.towT[u.tow || 0]; this.wl = UP.wave[u.wave || 0]; this.pk = UP.pow[u.pow || 0]; this.pt = UP.pat[u.pat || 0] * (shift.pat || 1); this.cops = UP.cop[u.cop || 0]; this.cop = null; this.copD = 0; this.ducks = []; this.grip = 0; this.surge = null; this.lvl = 1; this.nextE = 9; this.weds = 0; this.ducksOk = 0; this.li = 0; this.plows = 0; this.maxB = 0; this.by = {}; this.R2 = rng((seed || 1) + 5); this.giftT = 15 + this.R2() * 8; this.gifts = 0; this.tokens = 0; this.dbl = 0; this.cool = 0; this.taps = 0; this.maxJ = 0; this.crossOk = 0; this.bikesOk = 0;
    Object.assign(this, network(city)); this.city = city; this.cfg = shift; this.wt = shift.ports || Object.fromEntries(this.ports.map(p => [p, 1])); this.R = rng(seed || 1); this.t = 0; this.cars = []; this.ev = []; this.nid = 1; this.jam = 0; this.score = 0; this.streak = 0; this.best = 0; this.idle = 0;
    this.power = 0; this.wave = 0; this.out = 0; this.clean = 0; this.passes = 0; this.over = 0; this.q = {}; this.acc = 0; this.angry = 0; this.saved = 0; this.towed = 0;
    if (shift.noauto) this.towAt = 1e3; for (const p of this.ports) this.q[p] = []; this.list = shift.events.map(e => ({ ...e })); this.warm = 0;
    for (const k in this.J) this.J[k].since = 9; this.closed = null; if (shift.close) { const l = closedOf(this, city); if (l) { this.closed = l; for (const q of [this.byKey[l.a + '>' + l.b], this.byKey[l.b + '>' + l.a]]) q.closed = true; } }
  }
  get mult() { return (1 + Math.min(7, Math.floor(this.streak / 8))) * (this.dbl > 0 ? 2 : 1); }
  /* золота машина: хто встиг торкнутися, має подарунок */
  grab(c) {
    if (!c.gift || this.over) return null; c.gift = 0; this.gifts++; let k = ['x2', 'wave', 'calm', 'tok'][Math.floor(this.R2() * 4)]; if (k === 'wave' && (this.cfg.nowave || this.power >= 1 || this.wave > 0)) k = 'x2';
    if (k === 'x2') this.dbl = 12; else if (k === 'wave') this.power = 1; else if (k === 'calm') { this.cool = 10; for (const q of this.cars) q.wait *= .3; } else this.tokens += 3; this.ev.push({ k: 'gift', g: k, c }); return k;
  }
  openUp() { const l = this.closed; if (!l) return; this.closed = null; for (const q of [this.byKey[l.a + '>' + l.b], this.byKey[l.b + '>' + l.a]]) q.closed = false; this.ev.push({ k: 'open', l }); }
  route(a, b) { // найкоротший шлях із випадковим смаком водія
    const D = { [a]: 0 }, pr = {}, done = {}; for (;;) { let u = null; for (const k in D) if (!done[k] && (u === null || D[k] < D[u])) u = k; if (u === null) return null; if (u === b) break; done[u] = 1; if (u !== a && !this.J[u]) continue;
      for (const L of this.lanes) if (L.a === u && L.b !== pr[u] && !L.closed) { const w = D[u] + L.len * (.75 + this.R() * .6) + L.cars.length * 2.5; if (!(D[L.b] <= w)) { D[L.b] = w; pr[L.b] = u; } } }
    const r = [b]; while (r[0] !== a) r.unshift(pr[r[0]]); return r;
  }
  far() { let b = null, v = 0; for (let i = 0; i < 8; i++) { const p = this.ports, a = p[Math.floor(this.R() * p.length)], c = p[Math.floor(this.R() * p.length)]; if (a === c) continue; const r = this.route(a, c); if (r && r.length > v) { v = r.length; b = r; } } return b; }
  spawn(type, r) {
    const T = TYPES[type], path = []; for (let i = 0; i < r.length - 1; i++) { path.push(this.byKey[r[i] + '>' + r[i + 1]]); if (i < r.length - 2) path.push(this.J[r[i + 1]].conn[r[i] + '>' + r[i + 2]]); }
    if (path.some(p => !p || p.closed)) return null;
    const c = { id: this.nid++, type, len: T.len, vf: T.v * (type === 'car' ? .93 + this.R() * .16 : 1), pat: T.pat, path, i: 0, s: 0, v: V0 * .7, wait: 0, slow: 0, col: this.R(), born: this.t, go: null, angry: 0 }; c.pat *= this.pt;
    this.q[r[0]].push(c); return c;
  }
  tap(id, own) { const j = this.J[id]; if (!j || this.over) return; if (!own) this.taps++; j.phase ^= 1; j.clear = CLEAR; j.since = 0; j.burst = 0; this.ev.push({ k: 'switch', j }); }
  tow(c) { if (!c.broken || c.tow) return; c.tow = .001; this.ev.push({ k: 'tow', c }); }
  useWave() { if (this.power < 1 || this.over || this.wave > 0) return false; this.power = 0; this.wave = this.wl; for (const c of this.cars) { c.wait = 0; c.angry = 0; } this.ev.push({ k: 'wave' }); return true; }
  /* регулювальник стає на найважче перехрестя й сам веде його 14 секунд */
  useCop() {
    if (this.cops < 1 || this.over || this.cop) return null; let b = null, v = -1; for (const k in this.J) { const q = this.load(this.J[k]), s = q[0] + q[1]; if (s > v) { v = s; b = this.J[k]; } }
    this.cops--; this.cop = { j: b, t: 14 }; this.copD = 0; this.ev.push({ k: 'cop', j: b }); return b;
  }
  load(j) { const q = [0, 0]; for (const a of j.arms) { const L = this.byKey[a + '>' + j.id]; for (const c of L.cars) if (L.len - c.s < 34 || c.v < 2) q[j.axis[a]] += (SOS(c) ? 12 : c.type === 'tram' ? 3 : 1) + c.wait * .25; } return q; }
  shoo(d) { if (!d.fast) { d.fast = true; this.ev.push({ k: 'quack', d }); } }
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
    if (this.cop) { const o = this.cop; o.t -= dt; this.copD -= dt; if (this.copD <= 0 && this.wave <= 0) { this.copD = .5; const q = this.load(o.j), p = o.j.phase; if (q[1 - p] > q[p] * 1.3 + .6 && o.j.since > 1.5) this.tap(o.j.id, 1); } if (o.t <= 0) { this.cop = null; this.ev.push({ k: 'copout', j: o.j }); } }
    if (this.grip > 0) this.grip -= dt; if (this.dbl > 0) this.dbl -= dt; if (this.cool > 0) this.cool -= dt;
    if ((this.giftT -= dt) < 0) { const cs = this.cars.filter(c => c.type === 'car' && !c.broken && !c.gift && !c.path[c.i].conn && (c.i ? c.i === 2 && c.path.length > 4 : c.path[0].len - c.s < 26)); if (cs.length) { const c = cs[Math.floor(this.R2() * cs.length)]; c.gift = 11; this.giftT = 22 + this.R2() * 9; this.ev.push({ k: 'gold', c }); } else this.giftT = 1; } if (this.closed && k > .62 && !cfg.shut) this.openUp();
    for (const d of this.ducks) { d.t += dt * (d.fast ? 3 : 1); if (d.t >= d.dur) { for (const L of d.L) L.duck = null; d.gone = true; if (!d.fast) { this.crossOk++; if (d.skin === 'ducks') this.ducksOk++; this.add(150 * this.mult, d); this.ev.push({ k: 'duckok', d }); } } } if (this.ducks.length) this.ducks = this.ducks.filter(d => !d.gone);
    if (cfg.endless) { const q = Math.floor(this.t / 80) % 3; if (q !== this.li) { this.li = q; this.ev.push({ k: 'look', i: q }); } const l = 1 + Math.floor(this.t / 40); if (l > this.lvl) { this.lvl = l; this.ev.push({ k: 'lvl', n: l }); } if (this.t > this.nextE) { this.nextE = this.t + Math.max(6, 13 - this.lvl * .6) * (.7 + this.R() * .6); const P = ['tram', 'trolley', 'break', 'break', 'amb', 'fire', 'ducks', 'wed', 'surge', this.li === 2 ? 'plow' : 'tram', cfg.spec, cfg.spec]; this.list.push({ t: this.t, k: P[Math.floor(this.R() * P.length)], r: this.R() < .5 ? 1 : 0 }); } }
    const rate = cfg.endless ? (cfg.rate[0] + (cfg.rate[1] - cfg.rate[0]) * Math.min(2.2, this.t / 170)) + cfg.rate[2] * Math.max(0, Math.sin(this.t * .42)) : cfg.rate[0] + (cfg.rate[1] - cfg.rate[0]) * Math.min(1, k * 1.15) + cfg.rate[2] * Math.max(0, Math.sin(this.t * .42));
    if (this.surge) { const S = this.surge; S.t -= dt; S.a += dt * (S.r || 1.5); while (S.a > 1) { S.a--; const o = this.ports.filter(x => x !== S.p), r = this.route(S.p, o[Math.floor(this.R() * o.length)]); if (r && this.cars.length < 110) this.spawn(S.type || 'car', r); } if (S.t <= 0) this.surge = null; } this.acc += dt * rate * (this.t < 3 ? 1.6 : 1);
    while (this.acc > 1 && this.t < cfg.dur - 3) { this.acc--; if (this.cars.length > 120) continue; const P = this.wt, pick = x => { let s = 0; for (const a in P) if (a !== x) s += P[a]; s *= this.R(); for (const a in P) if (a !== x && (s -= P[a]) <= 0) return a; return this.ports[0]; }; const a = pick(), b = pick(a), r = this.route(a, b), u = this.R(); if (r) this.spawn(u < (cfg.taxi || .1) ? 'taxi' : cfg.taxi ? 'car' : u < .2 ? 'van' : u < .27 ? cfg.trol ? 'trolley' : 'bus' : 'car', r); }
    while (this.list.length && this.list[0].t <= this.t) { const e = this.list.shift(); if (e.k === 'tram' || e.k === 'trolley') { const L = e.k === 'tram' ? this.city.tram : this.city.trol, r = L && L.length ? L[(e.n || this.nid) % L.length].slice() : this.far(); if (r && !this.spawn(L && L.length ? e.k : 'trolley', e.r ? r.reverse() : r)) { const q = this.far(); if (q) this.spawn('trolley', q); } }
      else if (e.k === 'wed') { const r = this.far(); if (r) { const g = { left: 4, ok: true }; for (let i = 0; i < 4; i++) { const c = this.spawn('wed', r); if (c) { c.grp = g; c.lead = i === 0; } else g.left--; } this.ev.push({ k: 'wed' }); } }
      else if (e.k === 'bikes') { const r = this.far(); if (r) { const g = { left: 8, ok: true }; for (let i = 0; i < 8; i++) { const c = this.spawn('bike', r); if (c) { c.grp = g; c.vf = .66; c.lead = i === 0; } else g.left--; } this.ev.push({ k: 'bikes' }); } }
      else if (e.k === 'chime') { for (const c of this.cars) { c.wait *= .35; if (c.wait < c.pat * .6) c.angry = 0; } this.jam = Math.max(0, this.jam - 10); this.ev.push({ k: 'chime' }); }
      else if (e.k === 'match' || e.k === 'train' || e.k === 'excurs') { const M = (this.city.marks || []).find(m => m.k === { match: 'stadium', train: 'station', excurs: 'manor' }[e.k]) || { x: 0, z: 0 }, at0 = p => { const l = this.byKey[p + '>' + (this.city.links.find(l => l.a === p) || {}).b] || this.lanes.find(L => L.a === p); return Math.hypot(l.p[0][0] - M.x, l.p[0][1] - M.z); }; const p = [...new Set(this.ports)].sort((a, b) => at0(a) - at0(b))[0]; this.surge = { p, t: e.k === 'match' ? 6 : 5, a: 0, r: 1.1, type: e.k === 'train' ? 'taxi' : e.k === 'excurs' ? 'bus' : 'car' }; if (e.k === 'excurs') this.surge.r = .6; this.ev.push({ k: e.k }); }
      else if (e.k === 'plow') { const r = this.far(); if (r) { this.spawn('plow', r); this.ev.push({ k: 'plow' }); } }
      else if (e.k === 'surge') { const p = this.ports[Math.floor(this.R() * this.ports.length)], l = this.city.links.find(l => l.a === p || l.b === p); this.surge = { p, t: 7, a: 0 }; this.ev.push({ k: 'surge', n: l && l.n }); }
      else if (CROSS[e.k]) { const Ls = this.lanes.filter(L => L.len > 44 && !L.duck && !L.closed && (this.J[L.a] || this.J[L.b])); let d = null; for (let i = 0; i < 6 && !d && Ls.length; i++) { const L = Ls[Math.floor(this.R() * Ls.length)], M = this.byKey[L.b + '>' + L.a], s = L.len * (.4 + this.R() * .2), z = M ? M.len * (1 - s / L.len) : 0, free = (Q, x) => Q.cars.every(c => c.s < x - 9 - c.v * .7 || c.s - c.len > x + 2); if (free(L, s) && (!M || free(M, z))) { d = { L: M ? [L, M] : [L], s, t: 0, dur: 9, skin: e.k }; L.duck = { s }; if (M) M.duck = { s: z }; this.ducks.push(d); this.ev.push({ k: 'ducks', d }); } } if (!d && !(e.n > 12)) { this.list.unshift({ ...e, n: (e.n || 0) + 1, t: this.t + .5 }); break; } }
      else if (e.k === 'amb' || e.k === 'fire') { const r = e.a ? this.route(e.a, e.b) : this.far(), c = r && this.spawn(e.k, r); if (c) { this.q[r[0]].unshift(this.q[r[0]].pop()); c.left = e.s || Math.max(20, 7 + c.path.reduce((s, p) => s + p.len, 0) / 13); this.ev.push({ k: 'amb', c }); } }
      else if (e.k === 'break') { const cs = this.cars.filter(c => (c.type === 'car' || c.type === 'taxi') && !c.gift && !c.path[c.i].conn && c.v > 5 && c.i > 0 && c.s > 10 && c.path[c.i].len - c.s > 14); if (cs.length) { const c = cs[Math.floor(this.R() * cs.length)]; c.broken = 1; this.ev.push({ k: 'break', c }); } else this.list.unshift({ ...e, t: this.t + 1 }); } }
    let pend = 0;
    for (const p in this.q) { const q = this.q[p]; if (!q.length) continue; const c = q[0], L = c.path[0], z = L.cars[L.cars.length - 1]; if (!z || z.s - z.len > 1.5) { q.shift(); c.s = 0; if (z) c.v = Math.min(c.v, z.v + 2); L.cars.push(c); this.cars.push(c); } for (const c of q) { c.wait += dt; if (c.wait > 5) pend++; } }
    /* машини */
    let angry = 0; for (const L of this.lanes) { let h = 0; for (const c of L.cars) if (c.v < 2) h++; L.heat += (Math.min(1, h * 7 / L.len) - L.heat) * Math.min(1, dt * 2.5); }
    for (const c of this.cars) { if (c.gift && (c.gift -= dt) <= 0) c.gift = 0;
      let P = c.path[c.i], v0 = V0 * c.vf * cfg.v * (this.wave > 0 ? 1.45 : this.grip > 0 ? 1.1 : 1), gap = 1e3, lv = 0; const rest = P.len - c.s;
      if (c.broken) { c.v = Math.max(0, c.v - 26 * dt); c.bt = (c.bt || 0) + dt; if (c.bt > this.towAt) this.tow(c); if (c.tow) { c.tow += dt * .9 / this.towT; if (c.tow > .9) { this.leave(c); this.towed++; this.add((cfg.towX || 60) * this.mult, c); } } }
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
      const K = P.duck; if (K && c.s < K.s - 1.2) { const g = K.s - 2.2 - c.s; if (g < gap) { gap = Math.max(.1, g); lv = 0; } }
      if (!c.broken) {
        const dv = c.v - lv, ss = GAP + Math.max(0, c.v * .22 + c.v * dv / (2 * Math.sqrt(ACC * BRK))); let a = ACC * cfg.a * (1 - Math.pow(c.v / v0, 4) - Math.pow(ss / Math.max(.15, gap), 2)); a = Math.max(-40, a); c.v = Math.max(0, c.v + a * dt); if (gap < .25) c.v = 0; c.brk = a < -3 || c.v < .5;
      }
      c.s += c.v * dt;
      if (c.v < 1.2) { c.wait += this.cool > 0 ? 0 : dt; c.slow += dt; } else c.wait = Math.max(0, c.wait - dt * (c.v / V0) * 3.2);
      if (SOS(c)) { c.left -= dt; if (c.left <= 0 && !c.late) { c.late = 1; this.jam += 12; this.streak = 0; this.ev.push({ k: 'late', c }); } }
      else if (!c.broken && c.type !== 'plow') { const was = c.angry; c.angry = c.wait > c.pat ? 1 : c.angry && c.wait > c.pat * .6 ? 1 : 0; if (c.angry && !was) { if (c.grp) c.grp.ok = false; this.streak = Math.max(0, this.streak - 12); this.ev.push({ k: 'angry', c }); } angry += c.angry; }
      if (c.s >= P.len) this.next(c, P, cfg);
    }
    if (this.dead) { this.cars = this.cars.filter(c => !c.gone); this.dead = false; }
    for (const id in this.J) { const j = this.J[id]; if (j.res.length) j.res = j.res.filter(r => { if (r.c.gone) return false; const P = r.c.path[r.c.i]; return P !== r.con ? (P.conn ? false : P === r.c.path[r.c.path.indexOf(r.con) + 1] ? r.c.s < Math.min(r.c.len, 5) * .75 : true) : true; }); }
    this.idle += dt; if (this.idle > 6 && this.streak) { this.streak = Math.max(0, this.streak - 6); this.idle = 3; }
    this.angry = angry + pend; const n = this.angry; this.jam += dt * (n ? Math.min(9, .75 + n * .62) * cfg.jam : -2.6); this.jam = Math.max(0, this.jam); this.maxJ = Math.max(this.maxJ, this.jam);
    if (cfg.goal) { const g = cfg.goal, v = this.goal(), s = grade(g, v); if (s !== this.gs) { if (this.gs !== undefined) this.ev.push({ k: 'goal', s, up: s > this.gs }); this.gs = s; } if (g.less ? s < 1 : s > 2) { this.stars = s; this.over = s ? 1 : -1; this.calm = 0; this.ev.push({ k: s ? 'win' : 'lose' }); return; } }
    if (this.jam >= 100) { this.jam = 100; this.over = -1; this.ev.push({ k: 'lose' }); }
    else if (cfg.goal && this.t >= cfg.dur) { this.stars = this.gs; this.over = this.gs ? 1 : -1; this.ev.push({ k: this.gs ? 'win' : 'lose' }); }
    else if (this.t >= cfg.dur) { this.over = 1; const b = Math.round((100 - this.jam) * 10); this.score += b; this.calm = b; this.stars = this.score >= cfg.star[1] ? 3 : this.score >= cfg.star[0] ? 2 : 1; this.ev.push({ k: 'win' }); }
  }
  goal() { return GOAL[this.cfg.goal.k](this); }
  next(c, P, cfg) {
    const s = c.s - P.len; if (P.conn) { const o = c.path[c.i + 1]; c.i++; c.s = s; o.cars.push(c); c.go = null; o.cars.sort((a, b) => b.s - a.s); return; }
    P.cars.splice(P.cars.indexOf(c), 1);
    if (c.i === c.path.length - 1) { this.out++; this.by[c.type] = (this.by[c.type] || 0) + 1; const T = TYPES[c.type]; if (SOS(c)) { if (!c.late) { this.saved++; this.add(T.pts * this.mult, c); this.jam = Math.max(0, this.jam - 10); this.ev.push({ k: 'saved', c }); } } else this.add(T.pts * this.mult * (cfg.trol && c.type === 'trolley' || cfg.taxi && c.type === 'taxi' ? 2 : 1), c); if (c.type === 'plow') { this.plows++; this.grip = 20; this.ev.push({ k: 'plowok', c }); } if (c.grp && --c.grp.left === 0) { if (c.grp.ok) { if (c.type === 'wed') this.weds++; else this.bikesOk++; this.add(800 * this.mult, c); } this.ev.push({ k: c.grp.ok ? 'wedok' : 'wedbad', c }); } this.leave(c); return; }
    c.i++; c.s = s; const j = this.J[P.b]; this.passes++; const ok = c.slow < .7 || this.wave > 0; c.slow = 0; j.burst++; if (this.wave <= 0 && j.burst > this.maxB) this.maxB = j.burst;
    if (ok) { this.clean++; const m = this.mult; this.streak++; this.best = Math.max(this.best, this.streak); this.idle = 0; this.power = Math.min(1, this.power + (this.wave > 0 || cfg.nowave ? 0 : .017 * this.pk)); this.score += (cfg.nowave ? 30 : 10) * this.mult; if (this.mult > m) this.ev.push({ k: 'mult', m: this.mult, c }); this.ev.push({ k: 'clean', c, j }); } else { this.score += 5; this.streak = Math.max(0, this.streak - 2); if (!cfg.nowave) this.power = Math.min(1, this.power + .007 * this.pk); this.ev.push({ k: 'pass', c, j }); }
    const B = { 6: 60, 10: 150, 15: 300, 20: 500 }[j.burst]; if (B && this.wave <= 0) { this.score += B; this.ev.push({ k: 'burst', n: j.burst, p: B, j }); }
  }
  leave(c) { c.gone = true; this.dead = true; for (const P of c.path) if (P.cars) { const i = P.cars.indexOf(c); if (i >= 0) P.cars.splice(i, 1); } }
  pos(c, back, o) { let i = c.i, s = c.s - back; while (s < 0 && i > 0) { i--; s += c.path[i].len; } if (s < 0) { at(c.path[i], 0, o); o.x += o.dx * s; o.z += o.dz * s; return o; } return at(c.path[i], s, o); }
}
function rng(a) { a >>>= 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const E = (t, k, x) => Object.assign({ t, k }, x || {});
const SHIFTS = [
  { id: 'ranok', n: 'Ранковий пік', d: 'Місто їде на роботу. Сонце, сухо, перші трамваї.', clock: [7, 9.5], dur: 95, rate: [.95, 1.7, .25], v: 1, a: 1, jam: 1, star: [16000, 26000],
    ports: { W1: 1.2, W2: 1.2, S1: .8, S2: .9, S3: .9, N1: .4, E1: 1.3 }, events: [E(5, 'tram'), E(20, 'trolley'), E(32, 'tram', { r: 1 }), E(44, 'amb', { a: 'S3', b: 'W1', s: 27 }), E(52, 'ducks'), E(58, 'tram'), E(66, 'break'), E(74, 'trolley', { r: 1 })] },
  { id: 'doshch', n: 'Вечір під дощем', d: 'Усі додому одразу. Мокро, гальма довші, поломки частіші.', clock: [17, 20], dur: 105, rate: [1.37, 2.06, .4], v: .97, a: .9, jam: 1.1, star: [25000, 38000],
    ports: { W1: 1, W2: 1, S1: 1.1, S2: 1, S3: 1, N1: .7, E1: 1.5 }, events: [E(4, 'tram', { r: 1 }), E(14, 'trolley'), E(24, 'break'), E(31, 'tram'), E(40, 'amb', { a: 'E1', b: 'S1', s: 27 }), E(46, 'wed'), E(52, 'trolley', { r: 1, n: 1 }), E(58, 'break'), E(64, 'tram', { r: 1 }), E(75, 'amb', { a: 'W2', b: 'S3', s: 27 }), E(84, 'break'), E(88, 'tram')] },
  { id: 'snih', n: 'Різдвяна ніч', d: 'Сніг, гірлянди й найбільший затор року.', clock: [20, 24], dur: 115, rate: [1.4, 2.03, .4], v: .94, a: .82, jam: 1.15, star: [34000, 50000],
    ports: { W1: 1.1, W2: 1.1, S1: 1.1, S2: 1.1, S3: 1.1, N1: .8, E1: 1.5 }, events: [E(3, 'tram'), E(12, 'break'), E(20, 'tram', { r: 1 }), E(24, 'plow'), E(27, 'trolley'), E(33, 'amb', { a: 'S1', b: 'E1', s: 28 }), E(45, 'break'), E(50, 'tram'), E(57, 'trolley', { r: 1 }), E(63, 'amb', { a: 'S3', b: 'W2', s: 28 }), E(72, 'break'), E(78, 'tram', { r: 1 }), E(82, 'wed'), E(88, 'amb', { a: 'E1', b: 'S2', s: 24 }), E(96, 'break'), E(100, 'tram')] },
  { id: 'sviato', n: 'День міста', d: 'Одну вулицю перекрили для свята. Ведіть машини в об’їзд.', clock: [18, 22], dur: 120, rate: [1.2, 1.8, .4], v: 1, a: 1, jam: 1.05, star: [46000, 66000], close: 1,
    ports: { W1: 1.1, W2: 1.1, S1: 1, S2: 1, S3: 1, N1: .7, E1: 1.4 }, events: [E(4, 'tram'), E(13, 'wed'), E(22, 'surge'), E(31, 'amb', { a: 'S1', b: 'W1', s: 30 }), E(40, 'tram', { r: 1 }), E(48, 'ducks'), E(56, 'break'), E(64, 'wed'), E(76, 'surge'), E(84, 'fire', { a: 'E1', b: 'W2', s: 30 }), E(92, 'trolley'), E(98, 'break'), E(104, 'tram')] }
];
/* після якої зміни відкривається наступна */
const NEED = [-1, 0, 1, 1];
/* складність району: множник потоку на кожну зміну й пороги зірок, підібрано пробними іграми (tools/tune.js) */
const TUNE = {
  kyivska: [[1.07,10000,21000],[0.79,20500,28000],[0.79,19500,28000],[0.71,26500,38500]],
  tiazhyliv: [[1.11,12500,21000],[0.96,31000,41000],[0.92,31500,42500],[0.96,41500,58000]],
  stare: [[1.04,11000,20000],[0.72,14500,26000],[0.78,17500,29000],[0.72,29500,39500]],
  zamostia: [[1.07,16500,24000],[0.77,22500,33500],[0.71,19500,27500],[0.77,38500,51500]],
  vyshenka: [[1.11,14500,20500],[1.11,41500,56000],[1.12,40500,57000],[1.1,53500,73500]],
  pyrohove: [[1.22,11000,18000],[1,25000,41000],[.98,24000,38000],[.62,28000,40000]],
  podillia: [[1.11,16000,23000],[0.92,25000,36000],[0.86,24000,34000],[0.86,35500,49500]]
};
function shiftOf(id, i) {
  const q = SHIFTS[i], P = SPEC[id] || ['ducks', []], s = Object.assign({}, q, { events: q.events.concat(P[1].map(t => ({ t, k: P[0] === 'bikes' && q.id === 'snih' ? 'ducks' : P[0] }))).sort((a, b) => a.t - b.t) }); if (id === 'centr') return s; const t = (TUNE[id] || [])[i] || [1, s.star[0], s.star[1]];
  return Object.assign({}, s, { ports: null, rate: s.rate.map(v => v * t[0]), star: [t[1], t[2]], events: s.events.map(e => ({ t: e.t, k: e.k, r: e.r })) });
}
/* нескінченна зміна: потік росте, події приходять самі */
function endlessOf(id) { const s = shiftOf(id, 0); return Object.assign({}, s, { endless: true, spec: (SPEC[id] || ['ducks'])[0], dur: 1e9, events: [], rate: [s.rate[0] * .85, s.rate[1] * .95, s.rate[2]] }); }
/* зміна дня: район, погода й особлива умова однакові для всіх цього дня */
const MODS = [
  { id: 'trol', n: 'Тролейбусний день', d: 'Замість автобусів їдуть тролейбуси й платять удвічі більше.', trol: 1 },
  { id: 'nowave', n: 'Без зеленої хвилі', d: 'Хвиля не заряджається, зате кожен чистий проїзд дає втричі більше.', nowave: 1 },
  { id: 'break', n: 'День поломок', d: 'Машини глухнуть одна за одною. За кожну евакуйовану потрійні очки.', towX: 180, add: ['break', 8] },
  { id: 'sos', n: 'Усі служби на виклику', d: 'Швидкі й пожежні їдуть одна за одною.', add: ['sos', 15] },
  { id: 'fast', n: 'Швидке місто', d: 'Машини їдуть на чверть швидше, але водії нетерплячі.', fast: 1.25, pat: .8 },
  { id: 'ducks', n: 'Качиний день', d: 'Качки раз у раз переходять дорогу. Дайте їм пройти.', add: ['ducks', 9] },
  { id: 'taxi', n: 'Місто таксі', d: 'Половина машин це таксі. Вони поспішають і платять удвічі більше.', taxi: .5 },
  { id: 'wed', n: 'Весільний сезон', d: 'Кортежі йдуть один за одним. Не дайте нікому розсердитися.', add: ['wed', 17] }
];
function dailyOf(key, all) {
  const ids = String(key) > '2027-01-02' ? all : all.slice(0, 7);   let h = 7; for (const c of String(key)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const R = rng(h), id = ids[Math.floor(R() * ids.length)], i = Math.floor(R() * (String(key) > '2027-01-02' ? 4 : 3)), m = MODS[Math.floor(R() * MODS.length)], s = shiftOf(id, i);
  const ev = s.events.slice(); if (m.add) for (let t = 6, n = 0; t < s.dur - 12; t += m.add[1], n++) ev.push({ t, k: m.add[0] === 'sos' ? n % 2 ? 'fire' : 'amb' : m.add[0] }); ev.sort((a, b) => a.t - b.t);
  return { id, i, m, seed: h & 0xffff, cfg: Object.assign({}, s, { events: ev, close: m.nowave || m.fast ? 0 : s.close, rate: s.rate.map(v => v * (m.nowave ? .7 : m.id === 'wed' || m.taxi ? .84 : .94)), v: s.v * (m.fast || 1), pat: m.pat || 1, trol: m.trol, nowave: m.nowave, towX: m.towX, taxi: m.taxi, daily: key }) };
}
/* завдання міста: одна мета, три пороги. less: менше краще */
const GOAL = { out: s => s.out, bus: s => (s.by.bus || 0) + (s.by.trolley || 0), tram: s => s.by.tram || 0, taxi: s => s.by.taxi || 0, sos: s => s.saved, wed: s => s.weds, bikes: s => s.bikesOk, cross: s => s.crossOk, tow: s => s.towed, best: s => s.best, jam: s => Math.ceil(s.maxJ), taps: s => s.taps };
const grade = (g, v) => { let n = 0; for (const x of g.at) if (g.less ? v <= x : v >= x) n++; return n; };
const rep = (k, a, st, b, x) => { const r = []; for (let t = a; t <= b; t += st) r.push(Object.assign({ t, k }, x)); return r; };
const MISS = [
  { d: 'centr', s: 0, n: 'Годинник не чекає', t: 'Проведіть якомога більше машин, доки вежа не пробила.', g: 'out', at: [66, 80, 94], dur: 80, mul: 1.35, ev: [rep('chime', 30, 30, 70), rep('tram', 8, 24, 70)] },
  { d: 'vyshenka', s: 0, n: 'Великий велопробіг', t: 'Гурти велосипедистів мають доїхати без сварок.', g: 'bikes', at: [1, 3, 4], dur: 100, mul: .85, ev: [rep('bikes', 5, 13, 62)] },
  { d: 'kyivska', s: 0, n: 'Зелений для швидкої', t: 'Виклик за викликом. Проведіть швидкі вчасно.', g: 'sos', at: [4, 6, 7], dur: 100, mul: 1.05, ev: [rep('amb', 5, 11, 72)] },
  { d: 'podillia', s: 0, n: 'Скупі руки', t: 'Протримайте район і якомога рідше торкайтеся світлофорів.', g: 'taps', at: [36, 26, 18], less: 1, dur: 75, mul: 1, ev: [] },
  { d: 'zamostia', s: 1, n: 'Вечірній експрес', t: 'Потяги один за одним. Розвезіть пасажирів на таксі.', g: 'taxi', at: [28, 38, 46], dur: 95, mul: .85, taxi: .3, ev: [rep('train', 6, 17, 80)] },
  { d: 'stare', s: 0, n: 'Гусячий рух', t: 'Гуси й качки йдуть самі. Не кваптеся й не торкайтеся їх.', g: 'cross', at: [5, 8, 10], dur: 100, mul: 1.15, ev: [rep('geese', 5, 18, 86), rep('ducks', 13, 18, 86)] },
  { d: 'tiazhyliv', s: 3, n: 'Фінальний свисток', t: 'Стадіон порожніє. Виведіть уболівальників із району.', g: 'out', at: [80, 94, 106], dur: 90, mul: .85, ev: [rep('match', 4, 20, 70)] },
  { d: 'centr', s: 1, n: 'Трамвайний вечір', t: 'Трамваї довгі й поспішають. Скільки проведете?', g: 'tram', at: [5, 7, 9], dur: 105, mul: .82, ev: [rep('tram', 3, 14, 80), rep('tram', 9, 14, 84, { r: 1 })] },
  { d: 'vyshenka', s: 2, n: 'Тиха ніч', t: 'Район спить. Не дайте затору вирости.', g: 'jam', at: [60, 35, 18], less: 1, dur: 90, mul: 1, ev: [rep('plow', 30, 60, 30), rep('tram', 10, 30, 80)] },
  { d: 'podillia', s: 1, n: 'Серія', t: 'Зелена хвиля не заряджається. Тримайте чисті проїзди поспіль.', g: 'best', at: [12, 20, 28], dur: 95, mul: .7, nowave: 1, ev: [rep('students', 20, 30, 80)] },
  { d: 'zamostia', s: 2, n: 'Ожеледиця', t: 'Машини глухнуть одна за одною. Торкайтеся їх, щоб забрати.', g: 'tow', at: [9, 13, 16], dur: 95, mul: 1, noauto: 1, ev: [rep('break', 5, 5.2, 88)] },
  { d: 'kyivska', s: 3, n: 'Сім весіль', t: 'Вулицю перекрито, а кортежі все їдуть. Не дайте нікому посваритися.', g: 'wed', at: [3, 5, 6], dur: 110, mul: .8, close: 1, ev: [rep('wed', 4, 12, 78)] },
  { d: 'stare', s: 1, n: 'Міст зачинено', t: 'Одну вулицю перекрито на всю зміну. Ведіть усіх в об’їзд.', g: 'out', at: [60, 74, 86], dur: 100, mul: .9, close: 1, shut: 1, ev: [rep('tram', 12, 30, 80), rep('break', 30, 30, 80)] },
  { d: 'tiazhyliv', s: 2, n: 'Пожежна ніч', t: 'Пожежні й швидкі крізь сніг. Кожна хвилина дорога.', g: 'sos', at: [4, 6, 8], dur: 110, mul: .95, ev: [rep('fire', 5, 22, 84), rep('amb', 14, 22, 84)] },
  { d: 'pyrohove', s: 0, n: 'День відкритих дверей', t: 'До садиби Пирогова їдуть екскурсії. Пропустіть автобуси.', g: 'bus', at: [12, 17, 22], dur: 100, mul: .9, ev: [rep('excurs', 4, 15, 82)] },
  { d: 'pyrohove', s: 1, n: 'Клятва лікаря', t: 'Швидкі їдуть одна за одною, а дощ не вщухає.', g: 'sos', at: [4, 6, 8], dur: 110, mul: .8, ev: [rep('amb', 4, 10.5, 88)] }
];
const MT = [];
function missOf(i) {
  const m = MISS[i], s = shiftOf(m.d, m.s), at = MT[i] || m.at;
  return Object.assign({}, s, { dur: m.dur, events: [].concat(...m.ev).sort((a, b) => a.t - b.t), rate: s.rate.map(v => v * m.mul), close: m.close || 0, shut: m.shut, taxi: m.taxi, nowave: m.nowave, noauto: m.noauto, goal: { k: m.g, at, less: m.less }, star: [1e9, 1e9] });
}
root.TJ = { MISS, missOf, grade, SPEC, NEED, closedOf, endlessOf, dailyOf, MODS, UP, shiftOf, TUNE, Sim, SHIFTS, TYPES, LANE, V0, at, curve, chaikin, offset, network, rng };
})(typeof window !== 'undefined' ? window : globalThis);

'use strict';
/* Показ стану гри у 3D: щокадру читає G із sim.js і нічого в ньому не вирішує. */
const X = x => x * K, S2W = (x, y, up = 0, out = V3()) => out.set(x * K, H(x * K, y * K) + up, y * K);
const phi = th => -th - PI / 2; // кут правил → поворот моделі, що дивиться в -z

/* ---------- машина ---------- */
const shadowOn = o => { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const tp = { z: 0, y: 0, a: 0 }, lm = new T3.Matrix4(), up0 = V3(0, 1, 0), nrm = V3(), qa = new T3.Quaternion();
class Rig {
  constructor(m, sc = 1) {
    this.m = m; this.g = new T3.Group(); this.b = new T3.Group(); this.g.add(this.b); this.b.add(new T3.Mesh(m.hull, M)); this.t = new T3.Group(); this.b.add(this.t);
    if (m.tur) this.t.add(new T3.Mesh(m.tur, M)); if (m.gun) { this.gun = new T3.Mesh(m.gun, M); this.gun.position.set(0, m.y, 0); this.gun.rotation.x = m.pitch || 0; this.t.add(this.gun); }
    shadowOn(this.g); this.g.scale.setScalar(sc); scene.add(this.g); this.dL = this.dR = 0; this.rut = 0; this.pv = 0; this.p = this.pd = 0; this.r = this.rd = 0; this.oh = null; this.rec = 0; this.n = V3(0, 1, 0);
  }
  drop() { scene.remove(this.g); for (const o of [this.m.hull, this.m.tur, this.m.gun]) if (o) o.dispose(); }
  update(x, y, hull, tur, v, dt, recoil = 0) {
    const g = this.g, wx = x * K, wz = y * K, f = phi(hull); if (this.oh === null) this.oh = hull;
    gradH(wx, wz, gr); nrm.set(-gr[0], 1, -gr[1]).normalize(); if (dt > 0) this.n.lerp(nrm, 1 - Math.exp(-7 * dt)).normalize(); else this.n.copy(nrm);
    g.position.set(wx, H(wx, wz), wz); g.quaternion.setFromUnitVectors(up0, this.n).multiply(qa.setFromAxisAngle(up0, f));
    const w = dt > 0 ? clamp(angDiff(hull, this.oh) / dt, -3, 3) : 0; this.oh = hull; const V = v * K, R = this.m.run;
    this.dL += (V + w * R.x) * dt; this.dR += (V - w * R.x) * dt;
    // підвіска: хитання від розгону, гальм і пострілу
    if (dt > 0) { const ac = clamp((V - this.pv) / dt, -40, 40); this.pv = V; this.pd += (ac * -.045 - this.p * 70 - this.pd * 9) * dt; this.p = clamp(this.p + this.pd * dt, -.12, .12); this.rd += (w * V * .012 - this.r * 60 - this.rd * 8) * dt; this.r = clamp(this.r + this.rd * dt, -.1, .1); }
    if (recoil > this.rec + .3) { const a = angDiff(tur, hull); this.pd += -Math.cos(a) * -1.1; this.rd += Math.sin(a) * 1.1; } this.rec = recoil;
    const buzz = Math.abs(V) > 1 ? .012 : .004; this.b.rotation.set(-this.p + Math.sin(clock * 31 + wx) * buzz * .3, 0, this.r); this.b.position.y = Math.sin(clock * 37 + wz) * buzz;
    this.t.rotation.y = phi(tur) - f; if (this.gun) { const q = recoil * .55; this.gun.position.z = q; }
    g.updateMatrixWorld(true);
    // гусениці й катки
    const st = R.path.len / 40, mw = g.matrixWorld; for (const s of [-1, 1]) { const d = s < 0 ? this.dL : this.dR; for (let i = 0; i < 40; i++) { R.path.at(i * st - d, tp); lm.compose(v1.set(s * R.x, tp.y, tp.z), qt.setFromEuler(eu.set(-tp.a, 0, 0)), v2.set(R.w, 1, st / .215)); put(links, lm.premultiply(mw)); } for (const z of R.wheels) { lm.compose(v1.set(s * R.x, R.wr + .08, z), qt.setFromEuler(eu.set(-d / R.wr, 0, 0)), v2.set(R.w * .7, R.wr, R.wr)); put(wheels, lm.premultiply(mw)); } }
    // сліди й пил
    this.rut += Math.abs(V) * dt + Math.abs(w) * dt * 1.2; const co = Math.cos(hull), si = Math.sin(hull);
    if (this.rut > 1.05) { this.rut = 0; for (const s of [-1, 1]) { const rx = wx - co * 2.4 - si * s * R.x, rz = wz - si * 2.4 + co * s * R.x; gradH(rx, rz, gr); ruts.ring(rx, H(rx, rz), rz, Math.atan2(-co, si), gr[0], gr[1], R.w * .52, .58, .2, .15, .1, .75); crushAt(rx, rz); } crushAt(wx + co * 2.5, wz + si * 2.5); }
    if (dt > 0 && Math.abs(V) > 3 && Math.random() < dt * Math.abs(V) * .95) { const s = Math.random() < .5 ? -1 : 1, rx = wx - co * 3.6 - si * s * R.x, rz = wz - si * 3.6 + co * s * R.x; soft.add({ x: rx, y: H(rx, rz) + .5, z: rz, vx: -co * 2 + rnd(-.8, .8), vy: rnd(.6, 1.5), vz: -si * 2 + rnd(-.8, .8), r: rnd(1, 1.9), l: rnd(1, 2), c: [.76, .65, .48], a: .34 }); }
  }
  muzzle(out) { const m = this.m; return out.set(0, m.y, -m.mz).applyMatrix4(this.t.matrixWorld); }
}

/* ---------- ефекти ---------- */
const FIRE = [1, .74, .28], SMOKE = [.2, .18, .165], DIRT = [.5, .4, .28];
function boom(x, y, z, R, c = FIRE, dirt = true) {
  const n = Math.min(20, 5 + R * 2.4 | 0); for (let i = 0; i < n; i++) { const a = rnd(0, TAU), q = Math.sqrt(Math.random()), up = Math.random(); hard.add({ x: x + Math.cos(a) * q * R * .3, y: y + rnd(0, R * .25), z: z + Math.sin(a) * q * R * .3, vx: Math.cos(a) * R * q * 2.6, vy: up * up * 3.4 * R * .8 + .5, vz: Math.sin(a) * R * q * 2.6, dr: 4, r: R * rnd(.12, .27) + .12, l: rnd(.3, .55) + R * .045, c: mixc(c, [1, .93, .62], Math.random() * .6), c1: [.3, .15, .09], gl: 1 }); }
  const m = Math.min(9, 2 + R | 0); for (let i = 0; i < m; i++) soft.add({ x: x + rnd(-R, R) * .4, y: y + rnd(.2, R * .5), z: z + rnd(-R, R) * .4, vx: rnd(-1, 1) * R * .3, vy: rnd(.8, 2) + R * .22, vz: rnd(-1, 1) * R * .3, dr: .9, r: R * rnd(.4, .7), l: rnd(1.3, 2.4) + R * .16, c: dirt && i % 2 ? [.5, .43, .34] : [.27, .25, .24], a: .62, dl: .06 });
  if (dirt) for (let i = 0; i < Math.min(14, 3 + R * 2); i++) chunk(x, y + .3, z, DIRT, 4 + R * 1.2); flash(x, y + 1, z, R * 5, c, .16); lampAt(x, y + 2.5, z, Math.min(3.4, .8 + R * .45)); }
let flashes = []; function flash(x, y, z, s, c, l) { flashes.push({ x, y, z, s, c, l, a: l }); }
function dust(x, z, R, n = 14) { for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.2, .2); soft.add({ x: x + Math.cos(a) * R * .5, y: H(x, z) + .4, z: z + Math.sin(a) * R * .5, vx: Math.cos(a) * R * 1.7, vy: rnd(.2, .8), vz: Math.sin(a) * R * 1.7, dr: 2.6, r: rnd(.7, 1.2), l: rnd(.6, 1.2), c: [.74, .64, .48], a: .42 }); } }
const altOf = (x, y) => { for (const e of G.enemies) if ((e.type === 'drone' || e.type === 'heli') && !e.dead && dist(e.x, e.y, x, y) < 16) return e._h || 4; return 1.1; };
function fxNew(f) {
  const x = X(f.x), z = X(f.y); let y;
  if (f.t === 'exp') {
    y = H(x, z); const R = f.r * K; const c = f.col;
    if (c === '#fff2a0') return;
    if (c === '#ffe0a0') { flash(x, y + 2.2, z, 4.6, [1, .8, .42], .1); lampAt(x, y + 2.6, z, 1.8); for (let i = 0; i < 3; i++) hard.add({ x: x + rnd(-.3, .3), y: y + 2.1, z: z + rnd(-.3, .3), r: rnd(.35, .6), l: .14, c: [1, .85, .45], c1: [1, .5, .15], gl: 1 }); return; }
    if (c === '#ffd080') { soft.add({ x, y: y + .7, z, vy: 1, r: 1.1, l: .8, c: DIRT, a: .5 }); for (let i = 0; i < 4; i++) chunk(x, y + .5, z, DIRT, 3); return; }
    if (c === '#aaa' || c === '#9ff') { boom(x, y + 1.6, z, R * .7, c === '#9ff' ? [.6, .95, 1] : [.8, .75, .65], false); return; }
    if (c === '#7fd0ff') { boom(x, y + 1.2, z, R * 1.1, [.6, .82, 1]); return; }
    boom(x, y + (c === '#ff9040' || c === '#ff9030' ? 1.8 : .6), z, R * (R > 6 ? .95 : 1.05), FIRE, c !== '#ff9030'); if (R > 3.6) { dust(x, z, R * .8); blastDecor(x, z, R * .72); scar(x, z, R * .55); }
  } else if (f.t === 'puff') { y = H(x, z); const c = f.col === '#8a7d5a' ? null : f.col === '#444' ? [.24, .22, .21] : rgb(f.col); if (!c) return; soft.add({ x, y: y + (f.col === '#444' ? 1 : 2), z, vx: f.vx * K * 1.3, vy: rnd(.7, 1.8), vz: f.vy * K * 1.3, dr: 1.4, r: f.r * K * (f.col === '#ddd' ? 1.1 : 1.15), l: f.life * 1.25, c, a: .5 }); }
  else if (f.t === 'ring' && f.col !== '#fc8') { flash(x, H(x, z) + 2.5, z, f.r * K * 2.4, rgb(f.col), .3); }
}
function scar(x, z, r, a = .55) { gradH(x, z, gr); scars.ring(x, H(x, z), z, rnd(0, 6), gr[0], gr[1], r * 1.25, r * 1.25, .2, .155, .11, a); }

/* ---------- синхронізація сцени ---------- */
let hero = null, heroSig = '', rigs = new Map(), foes = new Map(), lastG = null, lastObjs = null, lastDecal = new Set(), wrecks = [], fallen = [], clock = 0, broke = false, camI = false, prevInf = new Map();
const bunk = new Map(), helis = new Map();
const wreckG = () => { const o = heroModel('t64', {}); const black = g => { const c = g.attributes.color.array; for (let i = 0; i < c.length; i += 3) { const l = (c[i] + c[i + 1] + c[i + 2]) / 3; c[i] = .1 + l * .16; c[i + 1] = .085 + l * .12; c[i + 2] = .075 + l * .09; } return g; }; black(o.hull); black(o.tur); black(o.gun); return o; };
function resetView() {
  for (const r of rigs.values()) r.drop(); rigs.clear(); for (const r of foes.values()) r.drop(); foes.clear(); for (const o of bunk.values()) scene.remove(o.g); bunk.clear(); for (const o of helis.values()) scene.remove(o.g); helis.clear(); for (const w of wrecks) scene.remove(w); wrecks = []; fallen = []; prevInf.clear(); flashes = [];
  hard.clear(); soft.clear(); ruts.clear(); scars.clear(); lastDecal.clear(); buildWorld(G.loc); syncLine(); broke = false; camI = false; heroSig = '';
}
function syncHero(dt) {
  const T = G.T, u = G.up, sig = [T.kind, T.era.f, T.era.s, u.side > 0, u.net, u.kaz > 0, u.reb, u.rws, META.pt].join();
  if (sig !== heroSig) { const o = { era: T.era, cage: u.side > 0, net: u.net, kaz: u.kaz > 0, reb: u.reb, rws: u.rws }, old = hero; hero = new Rig(heroModel(T.kind, o)); if (old) { for (const k of ['dL', 'dR', 'rut', 'pv', 'p', 'pd', 'r', 'rd', 'oh']) hero[k] = old[k]; hero.n.copy(old.n); old.drop(); } hero.t.add(flag); heroSig = sig; }
  hero.g.visible = true; hero.update(T.x, T.y, T.hull, T.tur, T.v, dt, Math.max(0, T.recoil));
  if (T.recoil === 1 && dt > 0 && G.shots !== syncHero.s) { syncHero.s = G.shots; hero.muzzle(v3); const co = Math.cos(T.tur), si = Math.sin(T.tur); flash(v3.x, v3.y, v3.z, 8, [1, .82, .45], .13); lampAt(v3.x, v3.y + .6, v3.z, 3); for (let i = 0; i < 7; i++) { const s = rnd(4, 16); hard.add({ x: v3.x, y: v3.y, z: v3.z, vx: co * s + rnd(-2, 2), vy: rnd(-.5, 1.5), vz: si * s + rnd(-2, 2), dr: 7, r: rnd(.35, .75), l: rnd(.14, .3), c: [1, .88, .5], c1: [.9, .4, .12], gl: 1 }); } for (let i = 0; i < 8; i++) { const s = rnd(1, 9), q = i % 3 - 1; soft.add({ x: v3.x, y: v3.y, z: v3.z, vx: co * s - si * q * 5, vy: rnd(.3, 1.6), vz: si * s + co * q * 5, dr: 2.6, r: rnd(.7, 1.4), l: rnd(.7, 1.5), c: [.78, .74, .68], a: .5 }); } dust(v3.x, v3.z, 2.4, 10); }
  if (G.state === 'won') salute(dt);
  if (T.fire > 0) { for (let i = 0; i < 4; i++) glow(hero.g.position.x + Math.sin(clock * 9 + i * 2) * .9, hero.g.position.y + 2.2 + Math.abs(Math.sin(clock * 13 + i)) * .9, hero.g.position.z + Math.cos(clock * 7 + i * 3) * .9, 2.6, [1, .5, .15], .9); if (Math.random() < dt * 16) { const co = Math.cos(T.hull), si = Math.sin(T.hull); hard.add({ x: hero.g.position.x - co * 2 + rnd(-.7, .7), y: hero.g.position.y + 1.8, z: hero.g.position.z - si * 2 + rnd(-.7, .7), vy: rnd(2, 4), r: rnd(.4, .8), l: rnd(.4, .8), c: [1, .7, .2], c1: [.3, .1, .05], gl: 1 }); soft.add({ x: hero.g.position.x - co * 2, y: hero.g.position.y + 2.8, z: hero.g.position.z - si * 2, vy: 3, vx: .8, dr: .5, r: 1.5, l: 2, c: [.13, .12, .12], a: .6 }); } }
  else if (T.mod.engine && T.mod.engine.hp < 50 && Math.random() < dt * 5) soft.add({ x: hero.g.position.x - Math.cos(T.hull) * 2.8, y: hero.g.position.y + 1.8, z: hero.g.position.z - Math.sin(T.hull) * 2.8, vy: 1.8, r: 1, l: 1.6, c: [.3, .29, .28], a: .4 });
}
/* салют після перемоги */
let salT = 0; function salute(dt) { if ((salT -= dt) > 0) return; salT = rnd(.25, .6); const p = hero.g.position, x = p.x + rnd(-45, 45), y = p.y + rnd(18, 34), z = p.z - rnd(35, 75), c = Math.random() < .5 ? [.35, .62, 1] : [1, .84, .25]; flash(x, y, z, 26, c, .3); for (let i = 0; i < 26; i++) { const a = rnd(0, TAU), b = rnd(-1, 1), s = 13 * Math.sqrt(1 - b * b); hard.add({ x, y, z, vx: Math.cos(a) * s, vy: b * 13 + 3, vz: Math.sin(a) * s, dr: 1.3, g: 0, r: .42, r0: .4, l: rnd(1, 1.7), c, c1: c, gl: 1 }); } SFX.boom(); }
/* прапорець на антені */
const flag = (() => { const g = new T3.PlaneGeometry(1.15, .72, 10, 4), n = g.attributes.position.count, c = []; for (let i = 0; i < n; i++) { const q = g.attributes.position.getY(i) > -.01 ? [.16, .43, .82] : [1, .82, .2]; c.push(...q); } g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); g.translate(.58, 0, 0); const m = new T3.Mesh(g, wmat({ side: T3.DoubleSide, flatShading: false, emissive: 0x1a1a1a }, 'transformed.z+=sin(position.x*5.-uT*9.)*.13*position.x; transformed.y-=position.x*.06;', '', 'flag')); m.position.set(1, 3.65, 1.65); m.rotation.y = -1; m.castShadow = true; return m; })();
const mBob = (e, sp) => Math.abs(Math.sin(clock * 9 + e.id)) * (sp > 4 ? .16 : .02);
function syncFoes(dt) {
  for (const p of [infP, atgmP, droneP, ownP, hogP, mineP, crateP.ammo, crateP.fuel, crateP.repair, shellP, deadP, truckP, depotP, motoP]) p.count = 0;
  const T = G.T, now = new Map(), live = new Set();
  for (const e of G.enemies) {
    if (e.dead) continue; const x = X(e.x), z = X(e.y); if (z < X(T.y) - 175) continue; const y = H(x, z);
    if (e.type === 'inf') { const sp = Math.hypot(e.vx, e.vy); now.set(e.id, { x, y: y + (e.hold ? -.1 : 0), z, a: phi(e.tur) }); put(infP, m4.compose(v1.set(x, y + mBob(e, sp) + (e.hold ? -.1 : 0), z), qt.setFromEuler(eu.set(sp > 4 ? -.14 : 0, phi(e.tur), Math.sin(clock * 9 + e.id) * (sp > 4 ? .08 : 0))), v2.setScalar(1.3))); }
    else if (e.type === 'atgm') { put(atgmP, m4.compose(v1.set(x, y, z), qt.setFromEuler(eu.set(0, phi(e.tur), 0)), v2.setScalar(1.35))); if (e.state === 1) { const p = .5 + .5 * Math.sin(clock * 22); seg(v3.set(x, y + 1.6, z), S2W(T.x, T.y, 1.7, v4), .05, [1 * (.5 + p * .5), .12, .08]); glow(x, y + 1.6, z, 2.2, [1, .15, .1], .7 + p * .3); } }
    else if (e.type === 'drone') { const d = dist(e.x, e.y, T.x, T.y) * K, h = e._h = damp(e._h === undefined ? 8 : e._h, d < 13 ? 2.2 : 6.5, 2.4, dt), bk = Math.sin(e.ph) * .3; put(droneP, m4.compose(v1.set(x, y + h, z), qt.setFromEuler(eu.set(-.42, phi(e.tur), bk, 'YXZ')), v2.setScalar(1.35))); eu.order = 'XYZ'; glow(x, y + h - .1, z, .9 + .5 * Math.sin(clock * 20 + e.id), [1, .2, .12]); }
    else if (e.type === 'moto') { put(motoP, m4.compose(v1.set(x, y + Math.abs(Math.sin(clock * 17 + e.id)) * .06, z), qt.setFromEuler(eu.set(0, phi(e.hull), Math.sin(e.t * 2.6 + e.id) * .25, 'YXZ')), v2.setScalar(1.2))); eu.order = 'XYZ'; }
    else if (e.type === 'truck') { gradH(x, z, gr, 3); const p = Math.atan(gr[0] * Math.cos(e.hull) + gr[1] * Math.sin(e.hull)); put(truckP, m4.compose(v1.set(x, y + Math.sin(clock * 23 + e.id) * .03, z), qt.setFromEuler(eu.set(p, phi(e.hull), 0, 'YXZ')), v2.setScalar(1))); eu.order = 'XYZ'; }
    else if (e.type === 'depot') { put(depotP, m4.compose(v1.set(x, y, z), qt.identity(), v2.setScalar(1))); if (!e._n) { e._n = 1; near(x, z, 6, it => { it.st = 9; it.gone = 0; it.s = .001; decKey = null; }); } }
    else if (e.type === 'heli') {
      live.add(e.id); let o = helis.get(e.id); if (!o) { const g = new T3.Group(); g.add(new T3.Mesh(heliG, M)); const r1 = new T3.Mesh(rotorG, M), r2 = new T3.Mesh(rotorG, M); r1.position.y = 2; r2.position.y = 2.5; r1.position.z = r2.position.z = .4; g.add(r1, r2); shadowOn(g); scene.add(g); o = { g, r1, r2, p: 0, r: 0 }; helis.set(e.id, o); }
      const co = Math.cos(e.hull), si = Math.sin(e.hull), vf = (e.vx * co + e.vy * si) * K, vs = (-e.vx * si + e.vy * co) * K; o.p = damp(o.p, clamp(-vf * .012, -.34, .3), 2.5, dt); o.r = damp(o.r, clamp(-vs * .016, -.4, .4), 2.5, dt);
      const h = e._h = damp(e._h === undefined ? 22 : e._h, 7.6 + Math.sin(clock * 1.3 + e.id) * .6, 1.2, dt); o.g.position.set(x, y + h, z); o.g.rotation.set(o.p, phi(e.hull), o.r, 'YXZ'); o.r1.rotation.y += dt * 31; o.r2.rotation.y -= dt * 31; o.x = e.vx * K; o.z = e.vy * K;
      if (dt > 0 && Math.random() < dt * 14) { const a = rnd(0, TAU); soft.add({ x: x + Math.cos(a) * 3, y: y + .4, z: z + Math.sin(a) * 3, vx: Math.cos(a) * 7, vy: .4, vz: Math.sin(a) * 7, dr: 1.8, r: 1.3, l: 1, c: [.74, .66, .52], a: .24 }); } if (e.hp < e.mhp * .55 && Math.random() < dt * 9) soft.add({ x, y: y + h, z, vy: 1, r: 1.1, l: 1.8, c: [.2, .19, .19], a: .5 }); glow(x, y + h - .6, z, 1.2 + Math.sin(clock * 9) * .5, [1, .2, .12]);
    }
    else if (e.type === 'hog') put(hogP, m4.compose(v1.set(x, y, z), qt.setFromEuler(eu.set(0, e.id, 0)), v2.setScalar(1.12)));
    else if (e.type === 'bunker' || e.type === 'cp') {
      live.add(e.id); let o = bunk.get(e.id); if (!o) { const g = new T3.Group(); g.add(new T3.Mesh(e.type === 'cp' ? cpG : bunkerBase, M)); const t = e.type === 'bunker' ? new T3.Mesh(bunkerTur, M) : null; if (t) g.add(t); shadowOn(g); g.position.set(x, y, z); g.rotation.y = e.type === 'cp' ? 0 : 0; scene.add(g); o = { g, t }; bunk.set(e.id, o); near(x, z, 5, it => { it.st = 9; it.gone = 0; it.s = .001; decKey = null; }); }
      if (o.t) o.t.rotation.y = phi(e.tur); if (e.hp < e.mhp * .5 && Math.random() < dt * 5) soft.add({ x: x + rnd(-1, 1), y: y + 2, z, vy: 2.4, r: 1.3, l: 2, c: [.22, .2, .2], a: .5 });
    }
    else if (e.type === 'tank' || e.type === 'boss') { live.add(e.id); let r = foes.get(e.id); if (!r) { r = new Rig(e.type === 'boss' ? bossModel() : { hull: hullTank(VCOL.foe, 'round', { era: { f: 4, s: 3 } }), ...turTank(VCOL.foe, 'round', { era: { f: 4, s: 0 } }), run: RUN.t64 }, e.type === 'boss' ? 1.35 : 1); foes.set(e.id, r); } r.update(e.x, e.y, e.hull, e.tur, Math.hypot(e.vx, e.vy), dt, 0); }
  }
  syncTrain(dt);
  for (const [id, r] of foes) if (!live.has(id)) { r.drop(); foes.delete(id); } for (const [id, o] of bunk) if (!live.has(id)) { scene.remove(o.g); bunk.delete(id); const p = o.g.position; for (let i = 0; i < 20; i++) chunk(p.x + rnd(-2, 2), p.y + 1.5, p.z + rnd(-2, 2), [.55, .53, .47], 9); item('rubble', p.x, p.z, rnd(0, 6), 1); decKey = null; }
  for (const [id, o] of helis) if (!live.has(id)) { // збитий падає, крутиться й вибухає; той, що відлетів, просто зникає
    const g = o.g, gy = H(g.position.x, g.position.z); if (o.f === undefined) { o.f = Math.hypot(g.position.x - X(T.x), g.position.z - X(T.y)) > 115 ? 9 : 0; o.v = 2; }
    o.f += dt; o.v -= 15 * dt; g.position.x += o.x * dt; g.position.z += o.z * dt; g.position.y += o.v * dt; g.rotation.y += dt * 5.5; g.rotation.x = Math.max(-.7, g.rotation.x - dt * .5); o.r1.rotation.y += dt * 14; if (Math.random() < dt * 40) soft.add({ x: g.position.x, y: g.position.y, z: g.position.z, vy: 1, r: 1.6, l: 2.2, c: [.15, .14, .14], a: .65 }); glow(g.position.x, g.position.y, g.position.z, 5, [1, .5, .15]);
    if (g.position.y < gy + .6 || o.f > 8) { if (o.f < 8) { boom(g.position.x, gy + .6, g.position.z, 5.5); scar(g.position.x, g.position.z, 4); G.shake = Math.max(G.shake, 7); SFX.boom(); } scene.remove(g); helis.delete(id); }
  }
  // піхотинець, якого не стало, падає
  for (const [id, q] of prevInf) if (!now.has(id) && Math.abs(q.z - X(T.y)) < 110) fallen.push({ ...q, t: 0 }); prevInf = now; if (fallen.length > 24) fallen.shift();
  for (const q of fallen) { q.t += dt; const k = Math.min(1, q.t * 2.6); put(deadP, m4.compose(v1.set(q.x, q.y + .12 - sst(4, 6, q.t) * .6, q.z), qt.setFromEuler(eu.set(k * k * 1.5, q.a, 0, 'YXZ')), v2.setScalar(1.3))); eu.order = 'XYZ'; } fallen = fallen.filter(q => q.t < 6);
  for (const m of G.mines) if (!m.dead && dist(m.x, m.y, T.x, T.y) < 330) { const x = X(m.x), z = X(m.y), y = H(x, z); put(mineP, m4.compose(v1.set(x, y - .04, z), qt.identity(), v2.setScalar(1.15))); if (Math.sin(clock * 6 + m.x) > 0) glow(x, y + .4, z, 1.5, [1, .18, .1]); }
  for (const c of G.crates) { const x = X(c.x), z = X(c.y), y = H(x, z); put(crateP[c.kind], m4.compose(v1.set(x, y + .35 + Math.sin(c.t * 3) * .15, z), qt.setFromEuler(eu.set(0, c.t * .9, 0)), v2.setScalar(1.25))); const col = c.kind === 'ammo' ? [1, .8, .25] : c.kind === 'fuel' ? [1, .5, .2] : [.4, 1, .5]; seg(v3.set(x, y, z), v4.set(x, y + 9, z), .5, col.map(v => v * (.34 + .1 * Math.sin(c.t * 4))), 0); }
  for (const d of G.drones) { const x = X(d.x), z = X(d.y), tg = d.tgt, dd = tg ? dist(d.x, d.y, tg.x, tg.y) * K : 99, h = d._h = damp(d._h === undefined ? 2.5 : d._h, dd < 12 ? 1.6 : 7, 2.2, dt), y = H(x, z) + h; put(ownP, m4.compose(v1.set(x, y, z), qt.setFromEuler(eu.set(-.45, phi(d.ang), 0, 'YXZ')), v2.setScalar(1.3))); eu.order = 'XYZ'; glow(x, y, z, 1.6, [.35, .7, 1]); }
  // снаряди
  for (const p of G.proj) {
    const x = X(p.x), z = X(p.y); if (p._l === undefined) { p._l = p.life; p._x = x; p._z = z; } const k = 1 - p.life / p._l, sp = Math.hypot(p.vx, p.vy) || 1, dx = p.vx / sp, dz = p.vy / sp; let y = H(x, z) + lerp(2.15, 1.5, Math.min(1, k * 2)); if (p.k === 'he') y += 4 * k * (1 - k) * p._l * 3.2; if (p.air) y += 10 * Math.max(0, 1 - k * 1.9);
    if (p.k === 'bps' || p.k === 'ap' || p.k === 'he') { const c = p.own ? (p.k === 'he' ? [1, .66, .25] : [1, .9, .5]) : [1, .42, .22], L = p.k === 'he' ? 2 : 4.5; seg(v3.set(x, y, z), v4.set(x - dx * L, y, z - dz * L), .16, c, 0); glow(x, y, z, 1.7, c); }
    else { const w = Math.sin(clock * 14 + p.x * .01) * .12; y += w; put(shellP, m4.compose(v1.set(x, y, z), qt.setFromEuler(eu.set(0, Math.atan2(-dx, -dz), clock * 8)), v2.setScalar(p.k === 'rpg' ? 1.1 : 1.6))); if (!p.blind) glow(x - dx * .8, y, z - dz * .8, p.k === 'rpg' ? 1.8 : 2.8, p.own ? [.6, .8, 1] : [1, .5, .2]); const n = dt * (p.k === 'rpg' ? 26 : 42); for (let i = Math.floor(n + Math.random()); i > 0; i--) soft.add({ x: x - dx * rnd(.5, 3), y, z: z - dz * rnd(.5, 3), vy: .5, r: p.k === 'rpg' ? .5 : .75, l: rnd(.7, 1.3), c: [.86, .84, .8], a: .45 }); }
  }
  // те, що падає з неба
  for (const [L, c] of [[G.arty, [1, .35, .15]], [G.fires, [.55, .8, 1]]]) for (const a of L) { if (a.dead || a.t > .75) continue; const x = X(a.x), z = X(a.y), h = a.t * 105, s = L === G.fires ? .55 : -.5, y = H(x, z) + h; seg(v3.set(x, y, z), v4.set(x - s * 5, y + 11, z + 3), .18, c, 0); glow(x, y, z, 2.6, c); }
  for (const p of [infP, atgmP, droneP, ownP, hogP, mineP, crateP.ammo, crateP.fuel, crateP.repair, shellP, deadP, truckP, depotP, motoP]) p.instanceMatrix.needsUpdate = true;
}
let trainM = [];
function syncTrain(dt) {
  const R = G.train; if (!R || !R.on || R.off) { for (const o of trainM) scene.remove(o.g); trainM = []; return; }
  if (!trainM.length || trainM.R !== R) { for (const o of trainM) scene.remove(o.g); trainM = R.cars.map(e => { const g = new T3.Group(), b = new T3.Mesh(wagonG[e.sub], M), t = e.sub === 'gun' ? new T3.Mesh(wagonTur, M) : null; g.add(b); if (t) g.add(t); shadowOn(g); scene.add(g); return { g, b, t, e, d: 0 }; }); trainM.R = R; }
  for (const o of trainM) { const e = o.e; o.g.visible = !e.gone; o.g.position.set(X(e.x), RB + .1 + Math.sin(clock * 13 + e.i) * .012 * Math.min(1, Math.abs(R.v) / 40), RZ); if (o.t) o.t.rotation.y = phi(e.tur);
    if (e.dead && !o.d && !R.off) { o.d = 1; o.b.geometry = wagonD[e.sub]; if (o.t) { o.t.position.set(rnd(-1, 1), -1.1, -.7); o.t.rotation.set(.3, 2, .35); o.t = null; } boom(X(e.x), RB + 2.6, RZ, 4.5); for (let i = 0; i < 14; i++) chunk(X(e.x) + rnd(-3, 3), RB + 2, RZ + rnd(-1, 1), [.3, .3, .28], 9); }
    if (!e.gone && (e.dead || e.hp < e.mhp * .5) && Math.random() < dt * (e.dead ? 7 : 4)) soft.add({ x: X(e.x) + rnd(-2, 2), y: RB + 3, z: RZ, vy: 3, r: 1.5, l: 2.4, c: [.17, .16, .16], a: .55 });
    if (e.sub === 'loco' && !e.dead && Math.random() < dt * 9) soft.add({ x: X(e.x), y: RB + 4.7, z: RZ, vx: -R.v * K * .3, vy: 3.4, r: .9, dr: 1.2, l: 2, c: [.3, .3, .3], a: .4 }); }
}
let sosR = null, sosO = null;
function syncSos(dt) {
  const O = G.sos; if (!O || !O.on || O.dead || O.saved) { if (sosR) { sosR.drop(); sosR = null; } return; } if (sosO !== O && sosR) { sosR.drop(); sosR = null; }
  if (!sosR) { sosO = O; sosR = new Rig(ALLY_MODEL.ifv()); near(X(O.x), X(O.y), 5, it => { it.st = 9; it.gone = 0; it.s = .001; decKey = null; }); } sosR.update(O.x, O.y, O.hull, O.hull + Math.sin(clock * .8) * .7, 0, dt, 0);
  if (Math.random() < dt * 7) soft.add({ x: X(O.x), y: H(X(O.x), X(O.y)) + 2.2, z: X(O.y) + .8, vy: 2.6, r: .9, l: 2.2, c: [.16, .15, .15], a: .5 }); glow(X(O.x), H(X(O.x), X(O.y)) + 6.5, X(O.y), 2 + Math.sin(clock * 5) * .7, [.3, .65, 1]);
}
let postM = null;
function syncPost() {
  if (!G.post || G.post.dead) { if (postM) postM.visible = false; return; } const x = X(G.post.x), z = X(G.post.y); if (!postM) { postM = new T3.Mesh(postG, M); postM.castShadow = postM.receiveShadow = true; scene.add(postM); }
  postM.visible = true; postM.position.set(x, H(x, z), z); if (G.post._n !== G.loc) { G.post._n = G.loc; near(x, z, 7, it => { it.st = 9; it.gone = 0; it.s = .001; decKey = null; }); } if (G.post.hp < G.post.mhp * .5 && Math.random() < .12) soft.add({ x, y: postM.position.y + 2.6, z, vy: 2, r: 1.2, l: 1.9, c: [.2, .19, .18], a: .5 });
}
function syncAllies(dt) {
  syncPost(); syncSos(dt);
  const live = new Set(); for (const a of G.allies) { if (a.dead) continue; live.add(a.id); let r = rigs.get(a.id); if (!r) { r = new Rig(ALLY_MODEL[a.type]()); rigs.set(a.id, r); } const rc = r.cd !== undefined && a.cd > r.cd + 1 ? 1 : Math.max(0, (r.rc || 0) - dt * 4); r.cd = a.cd; r.rc = rc; r.update(a.x, a.y, a.hull, a.tur, a.v, dt, a.type === 'aa' || a.type === 'ifv' ? 0 : rc); if (a.hp < a.mhp * .5 && Math.random() < dt * 5) soft.add({ x: r.g.position.x, y: r.g.position.y + 2.4, z: r.g.position.z, vy: 2, r: 1, l: 1.7, c: [.25, .23, .22], a: .45 }); if (a.type === 'aa') r.t.children[0].rotation.y = 0; }
  for (const [id, r] of rigs) if (!live.has(id)) { r.drop(); rigs.delete(id); }
}
function syncMarks(dt) {
  for (const d of G.decals) if (!lastDecal.has(d)) { lastDecal.add(d); const x = X(d.x), z = X(d.y); if (d.k === 'wreck') { const r = new Rig(wreckG()); r.update(d.x, d.y, rnd(0, 6), rnd(0, 6), 0, 0); r.t.position.set(1.2, -.5, .6); r.t.rotation.z = .16; const g = r.g; g.userData.smoke = 1; wrecks.push(g); if (wrecks.length > 8) scene.remove(wrecks.shift()); scar(x, z, 5); } else scar(x, z, d.r * K * 1.1, .7); } if (lastDecal.size > 200) lastDecal = new Set(G.decals);
  for (const w of wrecks) { const p = w.position; if (Math.abs(p.z - X(G.T.y)) > 120) continue; if (Math.random() < dt * 4) soft.add({ x: p.x + .5, y: p.y + 2, z: p.z, vx: .7, vy: 3, dr: .3, r: 1.7, l: 3.4, c: [.14, .13, .13], a: .6 }); glow(p.x + .4, p.y + 1.9, p.z, 3 + Math.sin(clock * 11 + p.x) * .7, [1, .45, .12], .8); }
  zones.reset(); const zn = (a, r, k, c) => { const x = X(a.x), z = X(a.y); gradH(x, z, gr, 4); zones.add(x, H(x, z) + .15, z, 0, gr[0], gr[1], r * K, r * K, ...c, k); }; for (const a of G.arty) if (!a.dead) zn(a, a.r, clamp(1 - a.t / 2.5, 0, 1), [1, .22, .12]); for (const f of G.fires) if (!f.dead) zn(f, f.r, clamp(1 - f.t / 1.8, 0, 1), [.35, .7, 1]); for (const c of G.crates) zn(c, 26, .5 + .4 * Math.sin(c.t * 3), c.kind === 'ammo' ? [1, .78, .2] : c.kind === 'fuel' ? [1, .5, .2] : [.35, .9, .45]); zones.up();
  if (G.lineBroken !== broke || G.lineObjs.length !== syncMarks.n) { broke = G.lineBroken; syncMarks.n = G.lineObjs.length; syncLine(); }
}
const smokeNow = [];
function smokes() {
  smokeNow.length = 0; for (const s of G.smokes) { const x = X(s.x), z = X(s.y), k = s.age / s.life, a = (k < .8 ? 1 : 1 - (k - .8) / .2) * .72, R = s.r * K; for (let q = 0; q < 11; q++) { const an = q * 2.4 + s.age * .16, d = Math.sqrt(q / 11) * R * .86; const px = x + Math.cos(an) * d, pz = z + Math.sin(an) * d; smokeNow.push([px, H(px, pz) + 1.2 + (q % 3) * .75, pz, R * .34 + .7, [.9, .89, .86], a, q]); } }
  const z0 = X(G.T.y), Q = lk(); for (const [x, d, s, h = 0] of Q.cols) { const z = z0L() - d; if (z > z0 + 10 || z < z0 - 210) continue; for (let i = 0; i < 9; i++) { const q = (i + clock * .1 * s) % 9 / 9; smokeNow.push([x + q * q * 26, H(x, z) + 1 + h + q * 46 * s, z + q * 6, (1.4 + q * 7.5) * s, h ? [.42, .38, .4] : [.24, .22, .23], .62 * (1 - q) * sst(0, .06, q), i * 1.7]); } if (!h) glow(x, H(x, z) + 2, z, 9 + Math.sin(clock * 7 + x), [1, .45, .15], .7); }
  for (const [x, d, h] of Q.steam) { const z = z0L() - d; if (z > z0 + 10 || z < z0 - 390) continue; for (let i = 0; i < 9; i++) { const q = (i + clock * .12) % 9 / 9; smokeNow.push([x + q * 30, H(x, z) + h + q * 42, z, 8 + q * 13, [.93, .94, .95], .6 * (1 - q) * sst(0, .1, q), i * 1.7]); } }
  if (dpool.lampost.count) for (let j = Math.floor((z0 + 30) / CM); j >= Math.floor((z0 - 150) / CM); j--) { const R = rows.get(j); if (R) for (const it of R) if (it.k === 'lampost' && !it.st) glow(it.x - Math.cos(it.r) * 2.3, it.y + 8.9, it.z, Q.night ? 4.4 : 2.4, [1, .78, .45], Q.night ? .95 : .6); }
}

/* ---------- камера ---------- */
const camP = V3(), camL = V3(), wantP = V3(), wantL = V3(); let camYaw = 0, W = 1, Hh = 1, fov = 50, shopK = 0;
function camera(dt) {
  const T = G.T, tx = X(T.x), tz = X(T.y), pt = W / Hh < .85, ty = H(tx, tz); let f = pt ? 62 : 48, rate = 5;
  if (G.state === 'title') { const a = 2.42 + Math.sin(clock * .11) * .22, wide = !pt, R = wide ? 15.5 : 19; wantP.set(tx + Math.sin(a) * R, ty + 3.6, tz + Math.cos(a) * R); const o = wide ? 3.5 : 0; wantL.set(tx + Math.cos(a) * -o, ty + (wide ? 1.6 : -1.6), tz + Math.sin(a) * o - 1); f = wide ? 38 : 46; }
  else if (G.state === 'rest') { const a = 2.45 + Math.sin(clock * .13) * .1, w = !pt, n = G.allies.length, R = n ? 45 : 21, q = n ? 11 : 0; wantP.set(tx + Math.sin(a) * R, ty + R * .52, tz + q + Math.cos(a) * R); const D = Math.hypot(R, R * .52), o = w ? D * .384 * W / Hh * Math.min(560, W * .6) / W : 0; wantL.set(tx + Math.cos(a) * o, ty + (w ? 0 : -R * .34), tz + q - Math.sin(a) * o); f = w ? 42 : 60; rate = 2.4; }
  else if (G.state === 'won') { const a = clock * .12; wantP.set(tx + Math.sin(a) * 15, ty + 4, tz + Math.abs(Math.cos(a)) * 15); wantL.set(tx, ty + 7, tz - 8); f = pt ? 62 : 50; rate = 1.5; }
  else {
    const dev = T.hull + PI / 2; camYaw = damp(camYaw, G.state === 'play' ? .5 * Math.sin(dev) : camYaw, 1.7, dt); const s = Math.sin(camYaw), c = Math.cos(camYaw), back = pt ? 20.5 : 18.4, hi = pt ? 17 : 12.8, ah = pt ? 13 : 15.5, sp = clamp(T.v / 130, -.3, 1);
    const ax = clamp(tx, -78, 78); wantP.set(ax - s * (back + sp * 2), ty + hi, tz + c * (back + sp * 2)); wantL.set(ax + s * ah, ty + .6, tz - c * ah); if (G.state === 'over') { wantP.y += 3; f -= 5; }
  }
  if (scope.on) { // приціл навідника: камера над гарматою, дивиться туди, куди веде гравець
    const co = Math.cos(scope.a), si = Math.sin(scope.a), y = ty + 3.1; camP.set(tx + co * 2.2, y, tz + si * 2.2); const R = scope.r * K, gx = tx + co * R, gz = tz + si * R; camL.set(gx, lerp(H(gx, gz) + 1.4, y, .12), gz); camYaw = scope.a + PI / 2; f = pt ? 34 : 21; rate = 40; wantP.copy(camP); wantL.copy(camL); fov = damp(fov, f, 9, dt);
  }
  if (!camI) { camP.copy(wantP); camL.copy(wantL); fov = f; camI = true; camYaw = 0; } else { const k = 1 - Math.exp(-rate * dt); camP.lerp(wantP, k); camL.lerp(wantL, k); }
  fov = damp(fov, f, 3, dt); const sh = Math.min(G.shake, 14) * (calmMotion ? .004 : .028); eye.position.set(camP.x + Math.sin(clock * 71) * sh, camP.y + Math.sin(clock * 57) * sh, camP.z); const my = H(camP.x, camP.z) + 1.6; if (eye.position.y < my) eye.position.y = my; eye.lookAt(camL); eye.fov = fov; eye.updateProjectionMatrix(); eye.updateMatrixWorld(); U.uCam.value.copy(eye.position); U.uPx.value = ren.domElement.height / (2 * Math.tan(fov * PI / 360));
  // тінь, прив'язана до сітки
  const sd = v1.copy(U.uSun.value); if (sd.y < .3) { sd.y = .3; sd.normalize(); } const pr = v3.set(0, 1, 0).cross(sd).normalize(), pu = v4.crossVectors(sd, pr), foc = G.state === 'play' || G.state === 'over' ? 17 : 0; v2.set(tx + Math.sin(camYaw) * foc, ty, tz - Math.cos(camYaw) * foc); const q = 92 / sun.shadow.mapSize.x, a1 = v2.dot(pr), a2 = v2.dot(pu); v2.addScaledVector(pr, Math.round(a1 / q) * q - a1).addScaledVector(pu, Math.round(a2 / q) * q - a2); sun.target.position.copy(v2); sun.position.copy(v2).addScaledVector(sd, 120); sun.target.updateMatrixWorld();
}
/* точка на землі під курсором, у координатах правил */
const ray = new T3.Raycaster(), ndc = new T3.Vector2();
function groundAt(px, py) { ndc.set(px / W * 2 - 1, 1 - py / Hh * 2); ray.setFromCamera(ndc, eye); const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -.035) { const k = 110 / Math.hypot(d.x, d.z); return { x: (o.x + d.x * k) / K, y: (o.z + d.z * k) / K }; } let t = (o.y - H(o.x, o.z)) / -d.y; for (let i = 0; i < 4; i++) { const x = o.x + d.x * t, z = o.z + d.z * t; t += (o.y + d.y * t - H(x, z) - .8) / -d.y; } return { x: (o.x + d.x * t) / K, y: (o.z + d.z * t) / K }; }
function proj(x, y, z, out) { v1.set(x, y, z).applyMatrix4(eye.matrixWorldInverse); const b = v1.z > -.5; v1.applyMatrix4(eye.projectionMatrix); out.x = (v1.x + 1) / 2 * W; out.y = (1 - v1.y) / 2 * Hh; if (b) { out.x = W - out.x; out.y = Hh * 2; } out.b = b; out.off = b || out.x < 0 || out.x > W || out.y < 0 || out.y > Hh; return out; }

/* ---------- накладка: приціл, стрілки, смужки, написи ---------- */
const hc = $('marks'), hx = hc.getContext('2d'); let hd = 1; const p1 = {}, p2 = {}, joyRaw = { on: false, ox: 0, oy: 0, x: 0, y: 0 };
const F = (px, w = 700) => `${w} ${px}px "Oswald","Arial Narrow",Arial,sans-serif`;
function bar(x, y, w, k, c) { hx.fillStyle = 'rgba(12,14,9,.7)'; hx.fillRect(x - w / 2 - 1, y - 1, w + 2, 6); hx.fillStyle = c; hx.fillRect(x - w / 2, y, w * clamp(k, 0, 1), 4); }
function arrow(q, c, s = 1) { const cx0 = W / 2, cy0 = Hh * .5, a = Math.atan2(q.y - cy0, q.x - cx0), mx0 = W / 2 - 26, my0 = Hh / 2 - 30, k = Math.min(mx0 / Math.max(.01, Math.abs(Math.cos(a))), my0 / Math.max(.01, Math.abs(Math.sin(a)))); hx.save(); hx.translate(cx0 + Math.cos(a) * k, cy0 + Math.sin(a) * k); hx.rotate(a); hx.scale(s, s); hx.beginPath(); hx.moveTo(14, 0); hx.lineTo(-9, -10); hx.lineTo(-4, 0); hx.lineTo(-9, 10); hx.closePath(); hx.fillStyle = c; hx.strokeStyle = 'rgba(12,14,9,.75)'; hx.lineWidth = 3; hx.stroke(); hx.fill(); hx.restore(); }
function marks() {
  hx.setTransform(hd, 0, 0, hd, 0, 0); hx.clearRect(0, 0, W, Hh); if (G.state !== 'play' && G.state !== 'over') return; const T = G.T, S = G.S; hx.lineJoin = 'round';
  let nb = null, nd = 1e9;
  for (const e of G.enemies) { if (e.dead) continue; const x = X(e.x), z = X(e.y);
    if (e.type === 'bunker' || e.type === 'cp' || e.type === 'tank' || e.type === 'boss' || e.type === 'heli' || e.type === 'depot' || e.type === 'train') { proj(x, H(x, z) + (e.type === 'train' ? 5.4 : e.type === 'heli' ? (e._h || 8) + 4 : e.type === 'cp' ? 5.2 : 4), z, p1); if (!p1.off) { const big = e.obj || e.type === 'heli' || (e.type === 'train' && e.sub !== 'loco'); if (e.hp < e.mhp || big) bar(p1.x, p1.y, 44, e.hp / e.mhp, '#ff9a3c'); } }
    if (e.obj) { const d = dist(e.x, e.y, T.x, T.y); if (d < nd) { nd = d; nb = e; } proj(x, H(x, z) + (e.type === 'cp' ? 5.2 : e.type === 'atgm' ? 3.6 : 4), z, p1); if (!p1.off) { const y = p1.y - 13 + Math.sin(clock * 4) * 2; hx.beginPath(); hx.moveTo(p1.x, y - 8); hx.lineTo(p1.x + 7, y); hx.lineTo(p1.x, y + 8); hx.lineTo(p1.x - 7, y); hx.closePath(); hx.fillStyle = '#ffd23f'; hx.strokeStyle = 'rgba(12,14,9,.85)'; hx.lineWidth = 3; hx.stroke(); hx.fill(); } }
    if (e.type === 'drone' || e.type === 'heli' || (e.type === 'atgm' && e.state === 1)) { proj(x, H(x, z) + 2, z, p1); if (p1.off) arrow(p1, e.type === 'drone' ? '#ff9a40' : '#ff3b2f', e.type === 'drone' ? .85 : 1.15); }
  }
  if (nb && !G.lineBroken) { const x = X(nb.x), z = X(nb.y); proj(x, H(x, z) + 2, z, p1); if (p1.off) arrow(p1, '#ffd23f'); }
  for (const a of friends()) if (!a.dead && (a.isPost || a.hp < a.mhp)) { const x = X(a.x), z = X(a.y); proj(x, H(x, z) + 4.2, z, p1); if (!p1.off) bar(p1.x, p1.y, 36, a.hp / a.mhp, a.hp / a.mhp > .5 ? '#8fdc62' : a.hp / a.mhp > .25 ? '#ffb83d' : '#ff5a3a'); }
  if (scope.on) { // куди насправді дивиться гармата
    const x = X(T.x + Math.cos(T.tur) * scope.r), z = X(T.y + Math.sin(T.tur) * scope.r); proj(x, H(x, z) + .8, z, p1); const ok = Math.abs(angDiff(T.tur, scope.a)) < .03 && T.reload <= 0; if (!p1.b) { hx.strokeStyle = ok ? '#a4e36f' : '#ffab4a'; hx.lineWidth = 3; hx.beginPath(); hx.arc(p1.x, p1.y, 24, 0, TAU); hx.stroke(); }
    hx.fillStyle = 'rgba(12,14,9,.6)'; hx.fillRect(W / 2 - 70, Hh * .69, 140, 5); hx.fillStyle = '#ffcf4a'; hx.fillRect(W / 2 - 70, Hh * .69, 140 * scope.t / scope.max, 5);
  }
  const O = G.sos; if (O && O.on && !O.dead && !O.saved) { const x = X(O.x), z = X(O.y); proj(x, H(x, z) + 4.6, z, p1); if (p1.off) arrow(p1, '#7fd0ff', 1.15); else { hx.textAlign = 'center'; hx.textBaseline = 'middle'; hx.font = F(16); hx.lineWidth = 3; hx.strokeStyle = 'rgba(12,14,9,.85)'; const t = O.k > 0 ? 'Тримайтесь поруч' : 'Свої! Під’їдьте впритул'; const lx = clamp(p1.x, p1.y < 150 ? Math.min(300, W * .5) : 95, W - 95), ly = Math.max(p1.y - 26, 62); hx.strokeText(t, lx, ly); hx.fillStyle = '#a6e0ff'; hx.fillText(t, lx, ly); if (O.k > 0) bar(p1.x, p1.y - 12, 60, O.k / 3, '#7fd0ff'); } }
  if (G.state === 'play') {
    const rl = T.reload > 0 ? 1 - T.reload / S.reload : 1;
    if (autoGun && G.at && !G.at.e.dead && !input.fire) { const e = G.at.e, x = X(e.x), z = X(e.y), y = H(x, z) + 1.2; proj(x, y, z, p1); proj(x, y + e.r * K + .5, z, p2); if (!p1.off) { const r = clamp(Math.abs(p2.y - p1.y) * 1.25, 11, 60), q = r * .5; hx.strokeStyle = '#ffb347'; hx.lineWidth = 2.5; hx.beginPath(); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { hx.moveTo(p1.x + a * r, p1.y + b * (r - q)); hx.lineTo(p1.x + a * r, p1.y + b * r); hx.lineTo(p1.x + a * (r - q), p1.y + b * r); } hx.stroke(); } }
    if (!touchMode || input.fire || !autoGun) { const x = X(G.aim.x), z = X(G.aim.y); proj(x, H(x, z) + .8, z, p1); const a = p1.x, b = p1.y; if (!p1.b) { hx.strokeStyle = 'rgba(255,248,225,.95)'; hx.lineWidth = 2; hx.beginPath(); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { hx.moveTo(a + u * 5, b + v * 5); hx.lineTo(a + u * 13, b + v * 13); } hx.stroke(); hx.strokeStyle = rl >= 1 ? '#a4e36f' : '#ffab4a'; hx.lineWidth = 3.5; hx.beginPath(); hx.arc(a, b, 19, -PI / 2, -PI / 2 + TAU * clamp(rl, 0, 1)); hx.stroke(); } }
    if (T.reload > 0 && (touchMode || autoGun)) { proj(X(T.x), H(X(T.x), X(T.y)) + 4.6, X(T.y), p1); bar(p1.x, p1.y, 46, rl, '#ffcf5a'); }
  }
  hx.textAlign = 'center'; hx.textBaseline = 'middle'; for (const f of G.fx) if (f.t === 'txt') { const k = f.age / f.life; if (f._y === undefined) f._y = f.y + f.age * 22; const x = X(f.x), z = X(f._y); proj(x, H(x, z) + 3 + k * 2.2, z, p1); if (p1.off) continue; const big = typeof f.txt === 'string' && f.txt.length > 4; hx.globalAlpha = Math.min(1, 2.4 * (1 - k)); hx.font = F(big ? 17 : 16); hx.strokeStyle = 'rgba(12,14,9,.8)'; hx.lineWidth = 4; hx.strokeText(f.txt, p1.x, p1.y); hx.fillStyle = f.col; hx.fillText(f.txt, p1.x, p1.y); hx.globalAlpha = 1; }
  if (joyRaw.on) { const dx = joyRaw.x - joyRaw.ox, dy = joyRaw.y - joyRaw.oy, m = Math.min(50, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); hx.strokeStyle = 'rgba(255,248,225,.55)'; hx.lineWidth = 3; hx.beginPath(); hx.arc(joyRaw.ox, joyRaw.oy, 50, 0, TAU); hx.stroke(); hx.fillStyle = 'rgba(255,248,225,.5)'; hx.beginPath(); hx.arc(joyRaw.ox + Math.cos(a) * m, joyRaw.oy + Math.sin(a) * m, 23, 0, TAU); hx.fill(); }
  else if (touchMode && G.state === 'play' && G.dist < 60) { hx.strokeStyle = 'rgba(255,248,225,.5)'; hx.setLineDash([5, 7]); hx.lineWidth = 2; hx.beginPath(); hx.arc(96, Hh - 84, 42, 0, TAU); hx.stroke(); hx.setLineDash([]); }
  const q = $('cutBox').getBoundingClientRect(); hx.clearRect(q.left, q.top, q.width, q.height); // позначки не лізуть на розріз
}

/* ---------- кадр ---------- */
const DPR0 = Math.min(window.devicePixelRatio || 1, touchMode ? 1.6 : 2); let dpr = DPR0, hdMax = 1.5;
/* щаблі якості від повної до найлегшої: [частка роздільності, тінь раз на N кадрів (0 без тіні), трава, різкість позначок] */
const QL = [[1, 1, 1, 1.5], [.85, 2, 1, 1.5], [.74, 2, .7, 1.25], [.64, 2, .5, 1], [.55, 3, .4, 1], [.46, 0, .3, 1]]; let qLvl = 0, shN = 1, shI = 0;
function setQ(n) { qLvl = clamp(n, 0, QL.length - 1); const q = QL[qLvl]; dpr = Math.min(DPR0, Math.max(.7, DPR0 * q[0])); shN = q[1]; sun.castShadow = shN > 0; grassK = q[2]; tufKey = null; hdMax = q[3]; resize(); }
function resize() { W = canvas.clientWidth || innerWidth; Hh = canvas.clientHeight || innerHeight; ren.setPixelRatio(dpr); ren.setSize(W, Hh, false); eye.aspect = W / Math.max(1, Hh); eye.updateProjectionMatrix(); hd = Math.min(window.devicePixelRatio || 1, hdMax); hc.width = Math.round(W * hd); hc.height = Math.round(Hh * hd); }
const mouse = { x: 0, y: 0, seen: false };
/* приціл: сім секунд час іде вдвічі повільніше, постріли точніші й сильніші; потім перезаряджається */
const pad = {}, scope = { on: false, a: 0, r: 500, t: 0, cd: 0 }, SCT = 7, SCCD = 12;
function setScope(v) {
  if (v === scope.on || (v && (G.state !== 'play' || scope.cd > 0))) return; scope.on = G.scope = v; document.body.classList.toggle('scope', v); input.fire = false;
  if (v) { const T = G.T, e = G.at && !G.at.e.dead ? G.at.e : pickTarget()?.e; scope.a = clamp(angDiff(e ? Math.atan2(e.y - T.y, e.x - T.x) : T.tur, -PI / 2), -1.2, 1.2) - PI / 2; scope.r = e ? clamp(dist(e.x, e.y, T.x, T.y), 180, 950) : 520; scope.t = scope.max = SCT + 2 * pk('scope'); snd.ok('sc', .1) && snd.tone(700, 260, .3, .08, 'triangle'); }
  else { scope.cd = SCCD * (1 - clamp(scope.t / scope.max, 0, .8)); camYaw = clamp(camYaw, -.5, .5); mouse.seen = false; }
}
function aimScope(dx, dy) { scope.a = clamp(scope.a + dx * .0016 + PI / 2, -1.2, 1.2) - PI / 2; scope.r = clamp(scope.r * (1 - dy * .0045), 160, 960); }
function frame3(dt) {
  clock += dt; U.uT.value = clock; const T0 = G.T;
  if (scope.on && (G.state !== 'play' || !G.scope)) setScope(false); if (scope.cd > 0 && !paused) scope.cd -= dt;
  if (G.state === 'play' && !paused) {
    if (scope.on) { if ((scope.t -= dt) <= 0) setScope(false); else if (touchMode || pad.sc) { mouse.x = W / 2; mouse.y = Hh / 2; mouse.seen = true; } else { const q = clamp(mouse.x / W * 2 - 1, -1, 1), u = clamp(mouse.y / Hh * 2 - 1, -1, 1); aimScope(Math.sign(q) * Math.max(0, Math.abs(q) - .3) * dt * 900, Math.sign(u) * Math.max(0, Math.abs(u) - .45) * dt * 260); } }
    // джойстик веде відносно камери, курсор стає точкою на землі
    if (joyRaw.on) { const dx = joyRaw.x - joyRaw.ox, dy = joyRaw.y - joyRaw.oy, c = Math.cos(camYaw), s = Math.sin(camYaw); input.joy = { ox: 0, oy: 0, x: dx * c - dy * s, y: dx * s + dy * c }; } else input.joy = null;
    if (mouse.seen) { const g = groundAt(mouse.x, mouse.y); input.mx = g.x - cam.x; input.my = g.y - cam.y; } else { input.mx = T0.x + Math.cos(T0.hull) * 400 - cam.x; input.my = T0.y + Math.sin(T0.hull) * 400 - cam.y; }
    update(scope.on ? dt * .5 : dt);
  } else if (G.state !== 'title' && !paused) { updateFx(dt); for (const f of G.T.fl) f.age += dt; G.shake = Math.max(0, G.shake - dt * 18); }
  const vd = paused ? 0 : dt;
  if (G !== lastG || G.lineObjs !== lastObjs) { lastG = G; lastObjs = G.lineObjs; resetView(); }
  for (const f of G.fx) if (!f._v) { f._v = 1; fxNew(f); }
  const T = G.T, z = X(T.y), p = clamp((-T.y - G.loc * LEN) / LEN, 0, 1.1); palAt(Math.min(G.loc, LOOK.length - 1), p); applyPal(); updGround(z, Math.min(G.loc, LOOK.length - 1)); updDecor(z); updGrass(X(T.x), z);
  gn = 0; sn = 0; links.count = wheels.count = 0; syncHero(vd); syncAllies(vd); syncFoes(vd); syncMarks(vd); smokes(); if (G.state === 'over') hero.g.traverse(m => { if (m.isMesh && m.material === M) m.material = charM; });
  // дерева й паркани під гусеницями
  if (vd > 0 && G.state === 'play') { for (const v of [T, ...G.allies]) { if (v.dead || Math.abs(v.v) < 8) continue; const co = Math.cos(v.hull), si = Math.sin(v.hull); near(X(v.x) + co * 2.4, X(v.y) + si * 2.4, 1.7, it => { const w = knock(it, Math.atan2(co, si)); if (v === T && w) { G.shake = Math.max(G.shake, w === 'house' ? 7 : 2.5); if (w === 'house') SFX.boom(); else if (snd.ok('tree', .2)) snd.hiss(.35, 1900, 500, .3, 'bandpass'); } }); } }
  updFall(vd);
  for (const f of G.fx) if (f.t === 'line') { const k = 1 - f.age / f.life, c = rgb(f.col); S2W(f.x1, f.y1, 2.7, v3); S2W(f.x2, f.y2, altOf(f.x2, f.y2), v4); const own = f.w !== 2; if (own) { seg(v4, v3, .07, c.map(q => q * k * 1.1), .25); glow(v3.x, v3.y, v3.z, 1.3, c, k); glow(v4.x, v4.y, v4.z, .8, c, k * .8); } }
  for (const f of flashes) { f.a -= dt; const k = Math.max(0, f.a / f.l); glow(f.x, f.y, f.z, f.s * (1.2 - k * .3), f.c, k); } flashes = flashes.filter(f => f.a > 0); lamp.intensity = Math.max(0, lamp.intensity - dt * 11);
  hard.tick(vd); soft.tick(vd, smokeNow); links.instanceMatrix.needsUpdate = wheels.instanceMatrix.needsUpdate = true; gGeo.setDrawRange(0, gn); for (const k of ['position', 'col', 'sz']) gGeo.attributes[k].needsUpdate = true; sgG.instanceCount = sn; sA.needsUpdate = sB.needsUpdate = sC.needsUpdate = true;
  // фари вночі та в туман
  { const n = lk().night ? 1 : lk().rain ? .25 : 0; U.uHeadI.value = G.state === 'over' ? 0 : n; if (n) { const co = Math.cos(T.hull), si = Math.sin(T.hull); U.uHeadP.value.set(hero.g.position.x - co * 1, hero.g.position.y + 2.6, hero.g.position.z - si * 1); U.uHeadD.value.set(co, -.1, si).normalize(); if (lk().night) for (const s of [-1, 1]) glow(hero.g.position.x + co * 3.3 - si * s * 1.1, hero.g.position.y + 1.4, hero.g.position.z + si * 3.3 + co * s * 1.1, 2.2, [1, .9, .65], .8); } }
  if (skyline.visible) skyline.position.set(roadW(X(G.T.y) - 160) * .5 + 8, -6, X(G.T.y) - 430);
  camera(dt); if (shN) { ren.shadowMap.autoUpdate = false; if (shI++ % shN === 0) ren.shadowMap.needsUpdate = true; } ren.setViewport(0, 0, W, Hh); ren.clear(); ren.render(scene, eye);
  const box = $('cutBox'); if (!box.offsetParent) { /* сховано */ } else cut.draw(box.getBoundingClientRect(), document.body.classList.contains('big'), clock, dt);
  marks(); snd.tick(G.state === 'play' && !paused, clamp(Math.abs(T.v) / 105, 0, 1), clamp(Math.abs(T.v) / 105 + (T.v ? .1 : 0), 0, 1), (G.lineBuilt && !G.lineBroken) || (G.hold && G.hold.w % 5 === 0) ? 1 : G.hold ? .6 : G.enemies.some(e => e.type === 'heli' || e.type === 'train') ? .9 : .2, G.state === 'play' ? 'war' : G.state === 'over' ? '' : 'hq', G.loc);
  { let d = 999; for (const o of helis.values()) d = Math.min(d, o.g.position.distanceTo(eye.position)); snd.heli = d < 110 ? .34 * (1 - d / 110) : 0; }
}
const charM = wmat({ color: 0x2c2724 }, '', '', 'char');

// Рух деталей: тріщини, уламки, падіння з відскоками, купи, пил, іскри, дуга польоту.
import * as T from 'three';
import { GEO, MAT, U, pieceMaterial, detailTexture, rng } from './geo.js';
import { aabb } from './rules.js';
import { PLATE } from './world.js';
const V = T.Vector3, Q = T.Quaternion, X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1), m4 = new T.Matrix4(), c0 = new T.Color(), v1 = new V(), v2 = new V(), v3 = new V(), q1 = new Q(), zero = new T.Matrix4().makeScale(0, 0, 0);
const clampD = d => Math.min(.5, Math.max(.3, d));
const rnd = (a, b) => a + Math.random() * (b - a);
export const geos = {}; export const getGeo = n => geos[n] ||= GEO[n]();

class Pool {
  constructor(name, cap, mat, root) {
    const g = new T.InstancedBufferGeometry().copy(getGeo(name)); this.a = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.a.setUsage(T.DynamicDrawUsage); g.setAttribute('iA', this.a);
    this.m = new T.InstancedMesh(g, mat, cap); this.m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); this.m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; this.m.renderOrder = -1; this.cap = cap; this.n = 0; this.own = new Array(cap).fill(null); for (let i = 0; i < cap; i++) this.m.setMatrixAt(i, zero); root.add(this.m);
  }
  set(i, p, q, s) { m4.compose(p, q, s); this.m.setMatrixAt(i, m4); this.m.instanceMatrix.needsUpdate = true; }
  hide(i) { this.m.setMatrixAt(i, zero); this.m.instanceMatrix.needsUpdate = true; }
  color(i, c) { this.m.setColorAt(i, c); this.m.instanceColor.needsUpdate = true; }
  attr(i, dmg, hot, seed, mat) { this.a.setXYZW(i, dmg, hot, seed, mat); this.a.needsUpdate = true; }
}
const CH = { wood: ['splint', 'box'], thatch: ['splint', 'splint'], clay: ['splint', 'shard'], stone: ['shard', 'block'], metal: ['splint', 'box'], crystal: ['shard', 'crystal'], cloth: ['splint', 'splint'], lamp: ['splint', 'splint'] };

export class Stage3D {
  constructor(scene) { this.scene = scene; this.mat = pieceMaterial(); U.uDet.value = detailTexture(); this.root = new T.Group(); scene.add(this.root); this.bodies = []; this.rub = new Float32Array(32 * 26); this.lim = 1; }
  clear() { this.scene.remove(this.root); this.root.traverse(o => { if (o.isInstancedMesh) { o.geometry.dispose(); o.dispose(); } }); this.root = new T.Group(); this.scene.add(this.root); this.bodies = []; this.revs = []; this.rub.fill(0); this.active = 0; }
  load(parts, world) {
    this.clear(); this.parts = parts; this.world = world; const cnt = {}; parts.forEach(p => cnt[p.g] = (cnt[p.g] || 0) + 1);
    this.pool = {}; for (const k in cnt) this.pool[k] = new Pool(k, cnt[k], this.mat, this.root);
    this.ch = { splint: new Pool('splint', 170, this.mat, this.root), shard: new Pool('shard', 170, this.mat, this.root), box: new Pool('box', 90, this.mat, this.root), block: new Pool('block', 90, this.mat, this.root), crystal: new Pool('crystal', 70, this.mat, this.root) }; for (const k in this.ch) this.ch[k].m.count = 0; // уламків ще немає: відеочип їх не рахує
    this.P = parts.map((p, i) => { const pool = this.pool[p.g], s = pool.n++; const o = { pool, s, p: new V(...p.p), q: new Q().setFromEuler(new T.Euler(...p.r)), sc: new V(...p.s), col: new T.Color(p.c), mat: p.m, dmg: 0, hot: 0, box: aabb(p), seed: (i * .618) % 1, live: true }; pool.set(s, o.p, o.q, o.sc); pool.color(s, o.col); this.sync(o); o.inv = new T.Matrix4().compose(o.p, o.q, new V(1, 1, 1)).invert(); return o; });
  }
  sync(o) { o.pool.attr(o.s, o.dmg, o.hot, o.seed, MAT[o.mat]); }
  damage(i, d) { const o = this.P[i]; if (o.dmg !== d) { o.dmg = d; this.sync(o); } }
  frost(i) { const o = this.P[i]; if (o.ice || !o.live) return; o.ice = 1; o.col.lerp(c0.set(0xbfeaff), .62); o.pool.color(o.s, o.col); }
  hot(i, h) { const o = this.P[i]; if (o.hot !== h) { o.hot = h; this.sync(o); } }
  // промінь по видимих деталях
  pick(ro, rd) {
    let best = -1, bt = 1e9; const o = new V(), d = new V();
    for (let i = 0; i < this.P.length; i++) { const p = this.P[i]; if (!p.live) continue; o.copy(ro).applyMatrix4(p.inv); d.copy(rd).transformDirection(p.inv); let t0 = 0, t1 = 1e9; for (const k of ['x', 'y', 'z']) { const h = p.sc[k] / 2, a = (-h - o[k]) / d[k], b = (h - o[k]) / d[k]; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); } if (t0 <= t1 && t0 < bt) { bt = t0; best = i; } }
    return best < 0 ? null : { i: best, t: bt, at: ro.clone().addScaledVector(rd, bt) };
  }
  jolt(i, k = 1) { const o = this.P[i]; if (o.live) o.jolt = .16 * k; this.jolts = true; }
  // деталь падає цілою
  drop(i, vel, spin, delay = 0) { const o = this.P[i]; o.live = false; o.hot = 0; o.dmg = clampD(o.dmg); this.sync(o); o.v = vel.clone(); o.w = spin.clone(); o.delay = delay; o.rest = 0; o.whole = true; o.hits = 0; this.bodies.push(o); this.wake(); }
  // муляри повертають деталь: звідти, де лежить, або з землі перед спорудою, летить на своє місце
  revive(i, dmg) {
    const o = this.P[i], p = this.parts[i], k = this.bodies.indexOf(o), b = new V(...p.p), qb = new Q().setFromEuler(new T.Euler(...p.r)); if (k >= 0) this.bodies.splice(k, 1);
    const lies = k >= 0 && o.p.y > -3, a = lies ? o.p.clone() : new V(b.x + rnd(-.8, .8), .15, 1); if (!lies) o.q.copy(qb); o.p.copy(a); o.live = true; o.sleep = o.wet = false; o.hot = 0; o.jolt = 0; o.dmg = dmg; this.sync(o); o.rev = { t: 0, a, q: o.q.clone(), b, qb }; this.revs.push(o); this.wake();
  }
  hideNow(i) { const o = this.P[i]; o.live = false; o.pool.hide(o.s); }
  chunk(src, name, p, sc, vel, spin, dmg = .3) {
    const pool = this.ch[name], s = pool.n; if (pool.m.count <= s) pool.m.count = s + 1; pool.n = (pool.n + 1) % pool.cap; const old = pool.own[s]; if (old) old.dead = true;
    const o = { pool, s, p: p.clone(), q: new Q().setFromEuler(new T.Euler(rnd(0, 6), rnd(0, 6), rnd(0, 6))), sc, col: src.col, mat: src.mat, dmg, hot: 0, seed: Math.random(), v: vel.clone(), w: spin, rest: 0, delay: 0, hits: 0, chunk: true };
    pool.own[s] = o; c0.copy(src.col).multiplyScalar(rnd(.72, 1.02)); pool.color(s, c0); this.sync(o); pool.set(s, o.p, o.q, o.sc); this.bodies.push(o); this.wake(); return o;
  }
  // деталь розлітається на уламки
  shatter(o, dir, power, n) {
    const names = CH[o.mat], vol = Math.cbrt(o.sc.x * o.sc.y * o.sc.z), long = Math.max(o.sc.x, o.sc.y, o.sc.z) / vol; n = Math.max(2, Math.round((n || 3 + Math.min(4, vol * 7)) * this.lim));
    for (let j = 0; j < n; j++) {
      v1.set(rnd(-.42, .42) * o.sc.x, rnd(-.42, .42) * o.sc.y, rnd(-.42, .42) * o.sc.z).applyQuaternion(o.q); const p = v1.clone().add(o.p), k = vol * rnd(.32, .62), big = Math.random() < .45 ? names[1] : names[0];
      const s = o.mat === 'wood' || o.mat === 'thatch' ? new V(k * .42, k * .42, k * 1.7 * Math.min(1.6, long * .7)) : new V(k * rnd(.8, 1.25), k * rnd(.55, 1), k * rnd(.8, 1.25));
      const out = v1.normalize().multiplyScalar(rnd(.5, 1.6)).addScaledVector(dir, power * rnd(.35, 1)); out.y += rnd(.8, 2.4); this.chunk(o, big, p, s, out, new V(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)));
    }
    if (o.pool && !o.chunk) o.pool.hide(o.s);
  }
  wake() { this.active = Math.max(this.active || 0, 1); }
  rubble(x, z) { const i = Math.floor((x + 3.6) / .23), j = Math.floor((z + 4.1) / .23); return i < 0 || j < 0 || i > 31 || j > 25 ? 0 : this.rub[j * 32 + i]; }
  addRub(x, z, h) { const i = Math.floor((x + 3.6) / .23), j = Math.floor((z + 4.1) / .23); if (i < 0 || j < 0 || i > 31 || j > 25) return; const k = j * 32 + i; this.rub[k] = Math.min(.5, this.rub[k] + h); }
  step(dt, on) {
    let act = 0; const B = this.bodies, g = -11.5;
    if (this.revs.length) { act++; this.revs = this.revs.filter(o => { const r = o.rev; if (!o.live) return false; r.t = Math.min(1, r.t + dt / .62); const k = r.t * r.t * (3 - 2 * r.t); o.p.lerpVectors(r.a, r.b, k); o.p.y += Math.sin(Math.PI * k) * .55; o.q.copy(r.q).slerp(r.qb, k); if (r.t >= 1) { o.p.copy(r.b); o.q.copy(r.qb); } o.pool.set(o.s, o.p, o.q, o.sc); if (r.t >= 1) on.built(o); return r.t < 1; }); }
    if (this.jolts) { let any = false; for (const o of this.P) if (o.jolt > 0 && o.live) { o.jolt -= dt; const k = Math.max(0, o.jolt) * .22; v1.copy(o.p); v1.x += Math.sin(o.jolt * 90) * k; v1.y += Math.cos(o.jolt * 77) * k * .5; o.pool.set(o.s, o.jolt > 0 ? v1 : o.p, o.q, o.sc); any = true; } this.jolts = any; act += any ? 1 : 0; }
    for (let n = B.length - 1; n >= 0; n--) {
      const o = B[n]; if (o.dead) { B.splice(n, 1); continue; } if (o.sleep) continue; act++;
      if (o.delay > 0) { o.delay -= dt; const k = .018; v1.copy(o.p); v1.x += Math.sin(o.delay * 70 + o.seed * 9) * k; o.pool.set(o.s, v1, o.q, o.sc); continue; }
      o.v.y += g * dt; o.p.addScaledVector(o.v, dt); const wl = o.w.length(); if (wl > .01) { q1.setFromAxisAngle(v1.copy(o.w).divideScalar(wl), wl * dt); o.q.premultiply(q1); }
      // півширини по осях світу
      v1.copy(X).applyQuaternion(o.q); v2.copy(Y).applyQuaternion(o.q); v3.copy(Z).applyQuaternion(o.q); const ey = (Math.abs(v1.y) * o.sc.x + Math.abs(v2.y) * o.sc.y + Math.abs(v3.y) * o.sc.z) / 2 * (o.chunk ? .8 : 1);
      const gy = this.world.ground(o.p.x, o.p.z), on1 = gy > -.4, floor = gy + (on1 ? this.rubble(o.p.x, o.p.z) : 0);
      if (this.world.L.water && gy < this.world.L.wy && o.p.y < this.world.L.wy) { if (!o.wet) { o.wet = 1; on.splash(o.p, ey); } o.v.multiplyScalar(.9); if (o.p.y < this.world.L.wy - 1) { o.pool.hide(o.s); if (o.chunk) o.pool.own[o.s] = null; B.splice(n, 1); continue; } }
      else if (o.p.y - ey < floor) {
        const vy = -o.v.y; o.p.y = floor + ey; o.hits++;
        if (vy > 1.6) { on.land(o, vy); if (o.whole && vy > 3 && (o.mat !== 'wood' ? Math.random() < .62 : Math.random() < .22) && o.mat !== 'cloth') { this.shatter(o, v1.set(o.v.x, 0, o.v.z).normalize(), 1.4, 3); B.splice(n, 1); continue; } }
        o.v.y = vy > .7 ? vy * (o.chunk ? .3 : .2) : 0; o.v.x *= .72; o.v.z *= .72; o.w.multiplyScalar(.62);
        // лягає на найближчу грань
        const mn = Math.min(o.sc.x, o.sc.y, o.sc.z) * 1.7, F = [[v1, o.sc.x], [v2, o.sc.y], [v3, o.sc.z]].filter(a => a[1] <= mn), ax = F.reduce((a, b) => Math.abs(b[0].y) > Math.abs(a[0].y) ? b : a)[0]; // довгі деталі не лишаються сторчма if (Math.abs(ax.y) < .999) { const up = ax.y > 0 ? 1 : -1, a = ax.clone().multiplyScalar(up); q1.setFromUnitVectors(a, Y); o.q.premultiply(q1.slerp(new Q(), 1 - Math.min(1, dt * 11))); }
        // схил зсуває вниз
        if (!on1 || Math.abs(o.p.x) > PLATE.x - .2 || o.p.z > 1.1) { const e = .15, sx = this.world.ground(o.p.x - e, o.p.z) - this.world.ground(o.p.x + e, o.p.z), sz = this.world.ground(o.p.x, o.p.z - e) - this.world.ground(o.p.x, o.p.z + e); o.v.x += sx * 7 * dt * 5; o.v.z += sz * 7 * dt * 5; }
        if (o.v.lengthSq() < .06 && o.w.lengthSq() < .5) { if (++o.rest > 8) { o.sleep = true; if (on1) this.addRub(o.p.x, o.p.z, Math.min(.12, ey * .75)); } } else o.rest = Math.max(0, o.rest - 1);
      } else if (o.v.lengthSq() > .3) { // відбивається від деталей, що стоять
        const r = Math.min(o.sc.x, o.sc.y, o.sc.z) * .4; for (const p of this.P) { if (!p.live) continue; const a = p.box; if (o.p.x < a.min[0] - r || o.p.x > a.max[0] + r || o.p.y < a.min[1] - r || o.p.y > a.max[1] + r || o.p.z < a.min[2] - r || o.p.z > a.max[2] + r) continue; const d = [o.p.x - a.min[0] + r, a.max[0] + r - o.p.x, 9, a.max[1] + r - o.p.y, o.p.z - a.min[2] + r, a.max[2] + r - o.p.z], k = d.indexOf(Math.min(...d)); if (k === 0) { o.p.x -= d[0]; o.v.x = -Math.abs(o.v.x) * .4 - .3; } else if (k === 1) { o.p.x += d[1]; o.v.x = Math.abs(o.v.x) * .4 + .3; } else if (k === 3) { o.p.y += d[3]; o.v.y = Math.abs(o.v.y) * .22; o.v.z += .8; o.v.x += (o.p.x - p.p.x) * 1.4; } else if (k === 4) { o.p.z -= d[4]; o.v.z = -Math.abs(o.v.z) * .4; } else { o.p.z += d[5]; o.v.z = Math.abs(o.v.z) * .4 + .4; } o.w.multiplyScalar(.9); break; }
      }
      if (o.p.y < -14) { o.pool.hide(o.s); if (o.chunk) o.pool.own[o.s] = null; B.splice(n, 1); continue; }
      o.pool.set(o.s, o.p, o.q, o.sc);
    }
    this.active = act; return act;
  }
}

/* ---------- пил, дим, іскри, бризки ---------- */
export class Puffs {
  constructor(scene, cap = 180) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.p = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.c = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.p.setUsage(T.DynamicDrawUsage); this.c.setUsage(T.DynamicDrawUsage); g.setAttribute('ip', this.p); g.setAttribute('ic', this.c); g.instanceCount = cap;
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { s: U.uSunC }, vertexShader: 'attribute vec4 ip, ic; varying vec2 u; varying vec4 c; void main(){ u = position.xy; c = ic; vec4 v = viewMatrix * vec4(ip.xyz, 1.); v.xy += position.xy * ip.w; gl_Position = projectionMatrix * v; }', fragmentShader: 'varying vec2 u; varying vec4 c; uniform vec3 s; void main(){ float d = length(u), hard = step(1.5, c.a), a = hard > .5 ? smoothstep(1., .3, d) * (c.a - 2.) : smoothstep(1., .1, d) * c.a; if (a < .004) discard; vec3 k = hard > .5 ? c.rgb * 1.6 : c.rgb * (.7 + .3 * smoothstep(-.7, .7, u.y + u.x * .4)); gl_FragColor = vec4(k, a);\n#include <colorspace_fragment>\n}' });
    this.m = new T.Mesh(g, m); this.m.frustumCulled = false; this.m.renderOrder = 6; scene.add(this.m); this.L = Array.from({ length: cap }, () => ({ t: 9, l: 1 })); this.i = 0; this.live = 0;
  }
  add(p, v, size, grow, life, color, a = .5, hard = 0, g = 0, delay = 0) { const o = this.L[this.i]; this.i = (this.i + 1) % this.L.length; Object.assign(o, { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, s: size, grow, l: life, t: -delay, a, hard, g }); c0.set(color); o.r = c0.r; o.gr = c0.g; o.b = c0.b; this.live = 1; }
  clear() { for (const o of this.L) o.t = 99; this.live = 1; }
  update(dt) {
    if (!this.live) return; let n = 0;
    this.L.forEach((o, i) => { o.t += dt; if (o.t >= o.l || o.t < 0) { this.p.setXYZW(i, 0, 0, 0, 0); if (o.t < 0) n++; return; } n++; const k = o.t / o.l, dr = o.hard ? 1 : Math.exp(-dt * 2.4); o.vx *= dr; o.vz *= dr; o.vy = o.vy * dr - o.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; this.p.setXYZW(i, o.x, o.y, o.z, o.s + o.grow * (1 - (1 - k) * (1 - k))); const f = o.hard ? 2 + o.a * (1 - k) : o.a * Math.min(1, k * 7) * (1 - k) * (1 - k * .3); this.c.setXYZW(i, o.r, o.gr, o.b, f); });
    this.p.needsUpdate = this.c.needsUpdate = true; this.live = n; this.m.visible = n > 0;
  }
}
/* ---------- дуга польоту й приціл ---------- */
export class Aim {
  constructor(scene) {
    this.n = 26; this.dots = new T.InstancedMesh(new T.IcosahedronGeometry(.032, 1), new T.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: true, opacity: .92, depthWrite: false }), this.n); this.dots.frustumCulled = false; this.dots.renderOrder = 7; scene.add(this.dots);
    this.ring = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { t: U.uTime, c: { value: new T.Color(0xffffff) } }, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; vec4 v = modelViewMatrix * vec4(0., 0., 0., 1.); v.xy += position.xy * .72; gl_Position = projectionMatrix * v; }', fragmentShader: 'varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), a = atan(u.y, u.x) + t * .6; float w = fwidth(r) * 1.2; float ring = smoothstep(.07 + w, .07, abs(r - .74)) * step(.28, abs(sin(a * 2.))); float dot1 = smoothstep(.12 + w, .12, r); float sh = smoothstep(.16, .06, abs(r - .74)) * .4 + smoothstep(.26, .1, r) * .4; float k = max(ring, dot1); gl_FragColor = vec4(mix(vec3(.08, .06, .05), c, k), max(k, sh)); }' })); this.ring.renderOrder = 9; this.ring.frustumCulled = false; scene.add(this.ring);
  }
  show(v) { this.dots.visible = this.ring.visible = v; }
  set(fn, at, t) { const o = [0, 0, 0]; for (let i = 0; i < this.n; i++) { const k = (i + (t * 1.3) % 1) / this.n; fn(k, o); const s = .55 + .75 * k; m4.makeScale(s, s, s).setPosition(o[0], o[1], o[2]); this.dots.setMatrixAt(i, m4); } this.dots.instanceMatrix.needsUpdate = true; this.ring.position.copy(at); }
}

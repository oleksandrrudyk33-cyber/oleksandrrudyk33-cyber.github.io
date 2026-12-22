'use strict';
/* «Вище»: політ, ангар, керування, звук. */
(() => {
const $ = id => document.getElementById(id), T = window.THREE, V = window.VY, W = window.VW, R = window.VR;
if (!T || !W || !R) { $('fatal').hidden = false; return; }
const { U, V3, PI, TAU, rng } = W, { clamp, lerp, sst, kmAt, yAt } = V, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const num = (v, d = 1) => v.toFixed(d).replace('.', ',');
const alt = h => h < 1 ? Math.floor(Math.max(0, h) * 1000) + ' м' : num(h) + ' км';
const grp = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ---------- збереження ---------- */
const KEY = 'vyshche3d', blank = () => ({ v: 1, bank: 0, rec: [0, 0, 0, 0], craft: 0, ranks: [0, 1, 2, 3].map(() => Array(9).fill(0)), mods: [0, 1, 2, 3].map(() => [0, 0, 0, 0]), badges: [], flights: 0, mute: false, music: true, gfx: 0, tut: 0, job: null, jobs: 0 });
let S = blank();
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) { S = Object.assign(blank(), o); S.ranks = S.ranks.map(r => Array.from({ length: 9 }, (_, i) => clamp(r[i] | 0, 0, 8))); S.craft = clamp(S.craft | 0, 0, 3); } } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const open = i => { for (let k = 0; k < i; k++) if (S.rec[k] < V.NEXT[k]) return false; return true; };
if (!open(S.craft)) S.craft = 0;
const best = () => Math.max(...S.rec);

/* ---------- рушій ---------- */
const canvas = $('view'); let ren;
try { ren = new T.WebGLRenderer(Object.assign({ canvas, antialias: true, powerPreference: 'high-performance' }, window.__glx || {})); } catch (e) { $('fatal').hidden = false; return; }
ren.outputEncoding = T.LinearEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.shadowMap.autoUpdate = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(48, 1, .3, 1500);
const touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches), calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const sun = new T.DirectionalLight(0xffc68e, 1), hemi = new T.HemisphereLight(0x9cc4d8, 0xb07a70, .62);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); { const c = sun.shadow.camera; c.left = c.bottom = -26; c.right = c.top = 26; c.near = 1; c.far = 170; } sun.shadow.bias = -.002; sun.shadow.normalBias = .08;
const isle = W.island(), sky = W.clouds(40), fx = W.particles(520), fire = R.flames(); scene.add(sun, sun.target, hemi, W.skyMesh, isle, sky, fx);
let asp = 1, port = true, dist = 36, XL = 6, qual = 0;
const DPR = [2, 1.5, 1.15, .85];
function size() {
  const w = innerWidth, h = innerHeight; asp = w / h; port = asp < .8; const q = S.gfx === 1 ? 0 : S.gfx === 2 ? 3 : qual;
  ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR[q])); ren.setSize(w, h, false);
  cam.aspect = asp; cam.fov = port ? 50 : 44; dist = port ? clamp(17 / asp, 32, 42) : 33; XL = clamp(Math.tan(cam.fov * PI / 360) * asp * dist - 1.5, 4.6, 9); cam.updateProjectionMatrix(); U.uPx.value = h * ren.getPixelRatio() / 2 / Math.tan(cam.fov * PI / 360); fx.setLimit([1, .8, .55, .35][q]);
}

/* смуги швидкості */
const SN = 34, sp = new Float32Array(SN * 6), sc = new Float32Array(SN * 6), sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3).setUsage(T.DynamicDrawUsage)); sg.setAttribute('color', new T.BufferAttribute(sc, 3).setUsage(T.DynamicDrawUsage));
const streaks = new T.LineSegments(sg, new T.LineBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); streaks.frustumCulled = false; streaks.renderOrder = 6; scene.add(streaks);
const sl = Array.from({ length: SN }, (_, i) => ({ x: (W.hash(i, 1) * 2 - 1) * 20, y: W.hash(i, 2) * 70 - 25, z: W.hash(i, 3) * 40 - 26 }));
/* кільце-рубіж */
const hoop = c => { const g = new T.Group(), m = new T.Mesh(new T.TorusGeometry(9.5, .09, 6, 90), new T.MeshBasicMaterial({ color: c })), h = new T.Mesh(new T.CylinderGeometry(9.5, 9.5, 1.5, 60, 1, true), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .16, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); m.rotation.x = PI / 2; g.add(m, h); g.visible = false; h.renderOrder = 6; scene.add(g); return g; };
const hoopGoal = hoop('#ffd45e'), hoopRec = hoop('#eafff9');

/* ---------- звук ---------- */
let AC = null, out, eng = {}, pad = {};
function audioOn() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  try {
    AC = new C(); const cp = AC.createDynamicsCompressor(); out = AC.createGain(); out.gain.value = S.mute ? 0 : .8; out.connect(cp); cp.connect(AC.destination);
    const n = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = n.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = l * .97 + w * .03; d[i] = w * .35 + l * 4; } eng.buf = n;
    const mk = (type, f, q) => { const s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = n; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(out); s.start(); return { s, b, g }; };
    eng.lo = mk('lowpass', 150, .7); eng.hi = mk('bandpass', 620, .6); eng.wind = mk('bandpass', 900, .5);
    pad.g = AC.createGain(); pad.g.gain.value = 0; pad.f = AC.createBiquadFilter(); pad.f.type = 'lowpass'; pad.f.frequency.value = 700; pad.f.connect(pad.g); pad.g.connect(out); pad.o = [0, 1, 2, 3].map(i => { const o = AC.createOscillator(), g = AC.createGain(); o.type = i % 2 ? 'triangle' : 'sawtooth'; o.detune.value = (i - 1.5) * 5; g.gain.value = i % 2 ? .22 : .07; o.connect(g); g.connect(pad.f); o.start(); return o; }); pad.i = -1; pad.t = 0;
  } catch (e) { AC = null; }
}
function tone(f, t = .16, v = .16, type = 'triangle', to = 0, at = 0) { if (!AC || S.mute) return; const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g); g.connect(out); o.start(n); o.stop(n + t + .03); }
function burst(f, t = .4, v = .5, to = 80, type = 'lowpass') { if (!AC || S.mute) return; const s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(), n = AC.currentTime; s.buffer = eng.buf; b.type = type; b.frequency.setValueAtTime(f, n); b.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); s.connect(b); b.connect(g); g.connect(out); s.start(n, Math.random()); s.stop(n + t + .05); }
const CH = [[110, 164.8, 220, 277.2], [92.5, 138.6, 185, 277.2], [73.4, 146.8, 220, 293.7], [82.4, 123.5, 207.7, 246.9]];
function soundTick(dt) {
  if (!AC) return; const n = AC.currentTime, on = G.mode === 'fly' && G.firing ? G.spool : 0, k = U.uK.value, h = [1.14, 1, .84, .72][S.craft]; const set = (p, v, c = .08) => p.setTargetAtTime(v, n, c);
  set(eng.lo.g.gain, on * lerp(.85, .22, k)); set(eng.lo.b.frequency, lerp(130, 95, k) * h * (1 + G.heat * .5)); set(eng.hi.g.gain, on * lerp(.34, .07, k)); set(eng.hi.b.frequency, (520 + 420 * k) * h * (G.stage ? 1.2 : 1) * (1 + G.heat * .5)); set(eng.wind.g.gain, G.mode === 'fly' ? clamp(G.v / 30) * .10 * (1 - k) : .012, .3); set(eng.wind.b.frequency, 500 + G.v * 26, .3);
  pad.t -= dt; if (pad.t <= 0) { pad.i = (pad.i + 1) % 4; pad.t = 7; pad.o.forEach((o, i) => set(o.frequency, CH[pad.i][i], .5)); } set(pad.g.gain, S.music ? (G.mode === 'menu' ? .16 : G.mode === 'fly' ? .09 + .14 * k : .15) : 0, .8); set(pad.f.frequency, 420 + 900 * k + 200 * Math.sin(U.uT.value * .2), .5);
}

/* ---------- стан польоту ---------- */
const G = { mode: 'menu', y: 0, v: 0, x: 0, vx: 0, tx: 0, tilt: 0, heat: 0, stage: 0, firing: false, spool: 0, shake: 0, t: 0 };
let rk = null, f = null, p = null, ents = [], cl = [], winds = [], drops = [], live = null, hold = false, keys = {}, ptr = null, best0 = 0, T0 = 0, chute = null;
function setRocket(r) { if (rk) scene.remove(rk.root); rk = R.build(S.craft, r || S.ranks[S.craft]); scene.add(rk.root); rk.root.add(fire); fire.visible = false; rk.root.position.set(0, .95, 0); ren.shadowMap.needsUpdate = true; if (chute) { chute = null; } }

/* ---------- маршрут ---------- */
const DMG = { bird: 8, balloon: 16, probe: 13, plane: 28, storm: 15, rock: 18, sat: 20, junk: 15 }, RADI = { bird: .8, balloon: 3, probe: 1.7, plane: 2.4, storm: 3.1, rock: 1.25, sat: 2.1, junk: 1.4, gem: 1.15, fuel: 1.5, ice: 1.5, updraft: 3 };
function route(seed) {
  const Q = rng(seed), q = (a, b) => a + Q() * (b - a), pick = a => a[Math.floor(Q() * a.length)]; ents = []; cl = []; winds = []; const top = yAt(V.CEILING[S.craft] * 1.03) + 50, hard = clamp(S.craft * .16 + S.flights * .008, 0, 1);
  const add = (k, y, x, o = {}) => ents.push(Object.assign({ k, y, x: x * XL, r: RADI[k], vx: 0, vy: 0, a: q(0, 6), done: 0 }, o));
  let x0 = 0, fuelAt = 150, iceAt = 170, y = 46, side = 1;
  while (y < top) {
    const km = kmAt(y), sx = clamp(x0 + side * q(.5, 1.1), -.86, .86), n = Q() < .25 ? 6 : 4;
    /* кристали ведуть безпечною дорогою */
    if (Q() < .72) for (let i = 0; i < n; i++) add('gem', y + i * 3.1, lerp(x0, sx, sst(0, n - 1, i)));
    const free = lerp(x0, sx, .7), opp = clamp(-Math.sign(free || 1) * q(.35, .95), -.95, .95), hy = y + 9;
    if (y > 70 && Q() < .46 + hard * .34) {
      if (km < 12) { const k = km < .9 ? pick(['bird', 'bird', 'balloon']) : km < 6 ? pick(['bird', 'balloon', 'storm', 'storm']) : pick(['plane', 'storm', 'plane']);
        if (k === 'bird') { const d = Q() < .5 ? 1 : -1; for (let i = 0; i < 3 + (hard > .4); i++) add('bird', hy + Math.abs(i - 1) * 1.6, opp - d * i * .36, { vx: d * q(1, 2.4), ry: d * PI / 2 }); }
        else if (k === 'plane') { const d = Q() < .5 ? 1 : -1; add('plane', hy + 8, 0, { cross: d, vx: 0, ry: d > 0 ? 0 : PI, wait: 1 }); }
        else if (k === 'storm') add('storm', hy + 2, opp, { vx: q(-.5, .5) }); else add('balloon', hy, opp, { vx: q(-.6, .6) }); }
      else if (km < 50) { add('probe', hy, opp, { vx: q(-1, 1) }); if (hard > .45 && Q() < .3) add('probe', hy + 13, clamp(opp + (opp > 0 ? -1 : 1) * 1.1, -.9, .9), { vx: q(-1, 1) }); }
      else if (km < 85) { const m = hard > .6 ? 2 : 1; for (let i = 0; i < m; i++) { const d = Q() < .5 ? 1 : -1; add('rock', hy + i * 11, 0, { fall: d, wait: 1, tx: i ? free * XL : opp * XL }); } }
      else { add(Q() < .4 ? 'sat' : 'junk', hy, opp, { vx: q(-1.2, 1.2), sp: q(-.6, .6) }); if (Q() < .1 + hard * .35) add('junk', hy + 12, clamp(-opp * q(.5, 1), -.95, .95), { vx: q(-2, 2), sp: q(-1, 1) }); }
    }
    if (y > fuelAt) { add('fuel', y + 18, clamp(sx + side * .25, -.9, .9)); fuelAt = y + q(170, 230); }
    if (y > iceAt && km < 60) { add('ice', y + 14, clamp(-sx * .6, -.9, .9)); iceAt = y + q(130, 190); }
    if (km > .5 && km < 10 && Q() < .13) add('updraft', y + 26, clamp(sx, -.7, .7));
    if (km > 9 && km < 48 && Q() < .3 && !winds.some(w => w.b > y - 20)) winds.push({ a: y + 10, b: y + 64, w: (Q() < .5 ? -1 : 1) * q(6, 9 + hard * 4), on: 0 });
    x0 = sx; side = Q() < .75 ? -side : side; y += q(25, 33) + (km > 50 ? 13 : 0);
  }
  /* хмарні стіни */
  const y1 = yAt(13); for (let y = yAt(.3), i = 0; y < y1; y += 5.4, i++) { const s = q(1.5, 3.4), sd = i % 2 ? 1 : -1, far = Q() < .35; cl.push({ v: i, y, x: far ? q(-46, 46) : sd * (XL + 1.5 + s * 5 + q(0, 11)), z: far ? q(-95, -46) : q(-34, -5), s: far ? s * 1.7 : s, ry: q(-.5, .5) + (Q() < .5 ? PI : 0), t: [1, 1, 1] }); }
}

/* ---------- завдання ---------- */
const JOBS = [
  { t: n => `Зберіть ${n} кристалів за політ`, n: () => [22, 40, 48, 55][S.craft], v: () => G.gems },
  { t: n => `Долетіть до ${n} км без ударів`, n: () => Math.max(3, Math.round(V.forecast(S.craft, S.ranks[S.craft], S.mods[S.craft]) * .7)), v: () => G.hits ? 0 : kmAt(G.top) },
  { t: () => 'Зробіть ідеальне відділення', n: () => 1, v: () => G.perfect },
  { t: n => `Розминіться впритул ${n} рази`, n: () => 2, v: () => G.near },
  { t: n => `Долетіть до ${n} км, не перегрівшись`, n: () => Math.max(3, Math.round(V.forecast(S.craft, S.ranks[S.craft], S.mods[S.craft]) * .75)), v: () => f.maxHeat > V.HOT ? 0 : kmAt(G.top) }
];
function newJob() { const i = (S.jobs * 2 + (S.jobs > 2 ? 1 : 0)) % 5, j = JOBS[i]; S.job = { i, n: j.n(), r: Math.round(20 + .4 * V.credits(V.NAKED[S.craft])) }; }
const jobText = () => JOBS[S.job.i].t(S.job.n);

/* ---------- політ ---------- */
const GV = [1, 3, 6, 12];
function start() {
  audioOn(); if (!open(S.craft)) return; closePanel(); setRocket(); p = V.craft(S.craft, S.ranks[S.craft], S.mods[S.craft]); f = V.fresh(p); live = p.r.slice(); best0 = S.rec[S.craft];
  for (const e of ents) kill(e); for (const d of drops) scene.remove(d.o); drops = []; fx.clearAll(); route((Date.now() & 0xffffff) + S.flights * 77);
  Object.assign(G, { mode: 'fly', y: 0, v: 0, x: 0, vx: 0, tx: 0, tilt: 0, roll: 0, heat: 0, stage: 0, spool: 0, firing: false, shake: 0, t: 0, gems: 0, hits: 0, near: 0, perfect: 0, lost: 0, lostN: 0, inv: 0, gap: 0, cue: 0, top: 0, apex: 0, idle: 0, kick: 0, wind: 0, lit: false, mach: false, hint: '', hintT: 0, warnT: 0, zoom: 0 }); f.y = 0; hold = false; ptr = null;
  hoopGoal.t = hoopRec.t = 0; const nx = nextMark(best0); hoopGoal.y = nx ? yAt(nx) : 0; hoopRec.y = best0 > .5 && Math.abs(best0 - (nx || 0)) > .4 ? yAt(best0) : 0;
  body('fly'); $('gems').textContent = '0'; $('call').className = ''; rail(); tone(330, .1, .12); hud();
}
const nextMark = r => { const c = V.CEILING[S.craft], m = V.GOALS.slice(1).concat(V.NEXT[S.craft]).sort((a, b) => a - b); return m.find(k => k > r + .05 && k <= c); };
function kill(e) { if (e.o) { scene.remove(e.o); e.o = null; } }
const say = (a, b = '', ms = 2400) => { $('callA').textContent = a; $('callB').textContent = b; $('call').className = 'on'; G.callT = ms / 1000; };
function pop(t, big, x, y) { const e = document.createElement('b'); e.textContent = t; if (big) e.className = 'big'; const v = V3(x === undefined ? G.x : x, y === undefined ? 9 : y, 0).project(cam); e.style.left = clamp((v.x * .5 + .5) * 100, 16, 84) + '%'; e.style.top = clamp((-v.y * .5 + .5) * 100, 18, 80) + '%'; $('pops').appendChild(e); setTimeout(() => e.remove(), 1100); }
function sparks(x, y, z, c, n, s = 6) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, b = Math.random() * PI; fx.emit({ k: 1, x, y, z, vx: Math.cos(a) * Math.sin(b) * s, vy: Math.cos(b) * s, vz: Math.sin(a) * Math.sin(b) * s, drag: 2, life: .5 + Math.random() * .4, a: 1, s: .5, s2: .1, c }); } }
function drop(o, vx, vy) { const v = V3(); o.getWorldPosition(v); const g = new T.Group(); g.position.copy(v); o.parent.remove(o); o.position.set(0, 0, 0); g.add(o); scene.add(g); drops.push({ o: g, vx, vy, vz: (Math.random() - .5) * 2, rz: (vx > 0 ? -1 : 1) * (.5 + Math.random() * .8), rx: (Math.random() - .5) * .6, t: 0 }); }
function separate(auto) {
  if (G.mode !== 'fly' || G.stage > 1 || !G.lit) return; const pool = f.pool[G.stage], fr = pool / (p.cap * (G.stage ? 1 - .43 : .43)); const good = !auto && fr > 0 && fr <= .14;
  const st = G.stage ? rk.st2 : rk.st1; drop(st, (Math.random() < .5 ? -1 : 1) * 1.6, -2.5); const wy = (G.stage ? rk.y3 : rk.st2.position.y) + rk.root.position.y; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; fx.emit({ x: G.x + Math.cos(a) * rk.R, y: wy, z: Math.sin(a) * rk.R, vx: Math.cos(a) * 7, vy: -1, vz: Math.sin(a) * 7, drag: 2.4, life: .9, a: .5, s: .6, s2: 2.4, c: [1, .95, .9] }); } sparks(G.x, wy, 0, [1, .7, .3], 18, 9);
  f.pool[G.stage] = 0; if (good && !G.stage) f.pool[1] += pool; const extra = good && G.stage ? pool / p.cap * p.burn * 1.6 : 0; f.stage = ++G.stage; G.gap = 0; if (rk.st2.bell && G.stage === 1) rk.st2.bell.visible = true; if (G.stage === 2) rk.ship.bell.visible = true;
  burst(1400, .5, .7, 120); tone(G.stage === 1 ? 150 : 210, .3, .3, 'square', 70); G.shake = .5;
  if (good) { G.perfect++; f.boost = Math.max(f.boost, 0) + 1.15 + extra; G.kick = 1; say('Ідеально!', 'Поштовх після відділення', 1500); [523, 659, 880].forEach((n, i) => tone(n, .22, .14, 'triangle', 0, i * .07)); } else if (!auto && fr > .14) pop('Зарано: пальне втрачено'); else if (G.stage === 2) say('Тяги більше немає', 'Летимо за інерцією', 1900);
}
function losePart() { G.lostN++; const c = [[3, 4], [5, 6]][G.lostN % 2], all = c.concat(G.lostN % 2 ? [3, 4] : [5, 6]), i = all.sort((a, b) => (c.includes(b) - c.includes(a)) || live[b] - live[a]).find(k => live[k] > 0); if (i === undefined) return; live[i] = 0; drop(rk.slot[i], i % 2 ? -4 : 4, 1); if (i < 5 && G.stage < 2) { f.pool[G.stage] = Math.max(0, f.pool[G.stage] - p.cap * .08); } p.st = V.steer(live, p.m); pop('Втрачено: ' + V.PARTS[i].n.toLowerCase(), 1); burst(900, .5, .6, 90); }
function hurt(d, name) { (G.log = G.log || {})[name] = (G.log[name] || 0) + 1; if (G.inv > 0) return; G.inv = .8; G.hits++; const k = d * (1 - p.ar); f.hp -= k; f.v *= .9; G.shake = 1; $('hurt').className = ''; void $('hurt').offsetWidth; $('hurt').className = 'on'; burst(700, .6, .9, 60); tone(110, .3, .3, 'sawtooth', 50); pop('−' + Math.round(k) + ' міцності', 1); sparks(G.x, 6, .5, [1, .6, .3], 22, 10); if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) { } }
function hit(e) {
  if (e.k === 'gem') { G.gems++; $('gems').textContent = G.gems; const c = (U.uT.value - T0 < 1.2) ? Math.min(12, (G.run || 0) + 1) : 0; G.run = c; T0 = U.uT.value; tone(660 * Math.pow(1.0595, c * 2 > 12 ? c + 6 : c * 2), .16, .1, 'triangle'); sparks(e.x, e.y - f.y, 0, [1, .8, .35], 6, 5); }
  else if (e.k === 'fuel') { const a = p.cap * .018 * (p.m[1] === 1 ? 2 : 1); if (G.stage < 2) { f.pool[G.stage] = Math.min(p.cap * (G.stage ? .57 : .43), f.pool[G.stage] + a); f.burned = Math.max(0, f.burned - a * .6); pop('+ пальне'); } else { f.boost = Math.max(0, f.boost) + .5; pop('Залишок тяги'); } tone(300, .3, .2, 'triangle', 620); sparks(e.x, e.y - f.y, 0, [.4, 1, .85], 16, 8); }
  else if (e.k === 'ice') { f.heat = Math.max(0, f.heat - .5); tone(1200, .4, .1, 'sine', 500); pop('Охолоджено'); for (let i = 0; i < 10; i++) fx.emit({ x: G.x + (Math.random() - .5) * 2, y: 3 + Math.random() * 6, z: .8, vx: (Math.random() - .5) * 4, vy: 1, vz: 1, life: .9, a: .35, s: .8, s2: 2.6, c: [.8, .93, 1] }); }
  else { if (G.inv > 0) return false; if (e.k === 'storm') { G.flash = 1; burst(3000, .7, .8, 100, 'bandpass'); } hurt(DMG[e.k], e.k); if (e.k !== 'storm' && e.o) { sparks(e.x, e.y - f.y, 0, [1, .8, .6], 14, 9); if (e.k === 'balloon' || e.k === 'plane' || e.k === 'sat') { e.vy = -9; e.sp = 2; return true; } } else if (e.k === 'storm') return true; }
  kill(e); return true;
}
function control(dt) {
  if (keys.l) G.tx -= 15 * dt; if (keys.r) G.tx += 15 * dt; G.tx = clamp(G.tx, -XL, XL);
  const left = G.stage < 2 ? 1 - f.burned / p.cap : 0, bi = V.bias(live, left) * 3.2, air = Math.exp(-kmAt(f.y) / 14), au = (G.firing ? 1 : .5 + .25 * air) * p.st, amax = 30 * au, go = sst(2, 9, f.y); let w = 0; for (const z of winds) if (f.y > z.a && f.y < z.b) w = z.w * sst(z.a, z.a + 8, f.y) * sst(z.b, z.b - 8, f.y); G.wind = damp(G.wind, w, 4, dt);
  const wob = (1 - clamp(V.trim(live) * 1.3 + .15 * V.ben(live[8]))) * Math.sin(G.t * 2.1) * 1.3 * (G.firing ? 1 : .4), want = clamp((G.tx - G.x) * 9 * p.st - G.vx * 5.2 * Math.sqrt(p.st), -amax, amax);
  G.vx += (want + bi + wob + G.wind * (1 - .35 * clamp(p.st - .6))) * dt * go; G.x += G.vx * dt; if (Math.abs(G.x) > XL + .4) { G.x = Math.sign(G.x) * (XL + .4); G.vx *= -.2; }
  G.tilt = damp(G.tilt, clamp(-(want * .014 + G.vx * .012 + bi * .03 + wob * .02) * go, -.5, .5), 9, dt);
}
function fly(dt) {
  G.t += dt; const want = hold || keys.up; let on = want && G.stage < 2 && f.pool[G.stage] > 0; if (on && !G.lit) { G.lit = true; burst(500, 1.2, 1, 70); G.shake = .8; }
  G.spool = damp(G.spool, on ? 1 : 0, on ? 5 : 9, dt); if (f.y < .01 && G.spool < .82) on = false;
  control(dt); const y0 = f.y; let n = Math.max(1, Math.round(dt * 60)); for (let i = 0; i < n; i++) V.step(p, f, dt / n, on, Math.cos(G.tilt)); G.firing = want && G.stage < 2 && f.pool[G.stage] > 0; G.y = f.y; G.v = f.v; G.heat = f.heat; G.top = Math.max(G.top, f.y); G.inv -= dt; const dy = f.y - y0, km = kmAt(f.y);
  /* порожній бак */
  if (G.stage < 2 && f.pool[G.stage] <= 0) { G.gap += dt; if (G.gap > 1) separate(true); }
  const lv = Math.floor((100 - f.hp) / 26); if (lv > G.lost) { G.lost = lv; losePart(); }
  /* зустрічі */
  const bot = G.stage === 0 ? .4 : G.stage === 1 ? rk.st2.position.y : rk.y3, topY = rk.top; const magnet = p.m[3] === 2 ? 4.2 : 1.7;
  for (const e of ents) { if (e.done > 1) continue; const ry = e.y - f.y; if (ry > 78) { if (ry > 160) break; continue; } if (ry < -34) { kill(e); e.done = 2; continue; }
    if (!e.o) { e.o = e.k === 'storm' ? new T.Group() : W.entity(e.k); scene.add(e.o); if (e.ry) e.o.rotation.y = e.ry; }
    if (e.wait) { if (e.k === 'plane') { if (ry < 58) { e.wait = 0; e.vx = e.cross * (XL + 14) / 2.1 * 1.0; e.x = -e.cross * (XL + 14); G.warn = [e.cross > 0 ? 'Літак ліворуч' : 'Літак праворуч', 1.6]; } } else if (ry < 66) { e.wait = 0; const t = Math.max(.9, (ry - 6) / (G.v + 15)); e.vy = -15; e.x = e.tx - e.fall * 7.5 * t; e.vx = e.fall * 7.5; } }
    e.x += e.vx * dt; e.y += e.vy * dt; if (e.sp) e.a += e.sp * dt; const o = e.o; o.position.set(e.x, ry, e.wait ? -200 : 0);
    if (!e.done && !e.wait && (e.k === 'gem' || e.k === 'fuel' || e.k === 'ice')) { const dx = G.x - e.x, my = clamp(ry, bot, topY) - ry, d = Math.hypot(dx, my); if (d < magnet + e.r && ry < 40) { const k = Math.min(1, dt * 10); e.x += dx * k; e.y += my * k; } }
    if (e.k === 'gem') o.rotation.y = U.uT.value * 2.6 + e.a; else if (e.k === 'fuel' || e.k === 'ice') { o.rotation.y = U.uT.value * 1.3; o.rotation.z = .25; } else if (e.k === 'rock') { o.body.rotation.set(U.uT.value * 2, U.uT.value * 1.3, 0); o.rotation.z = Math.atan2(e.vx, 15); } else if (e.k === 'balloon' || e.k === 'probe') { o.rotation.z = Math.sin(U.uT.value + e.a) * .07 + (e.sp > 1 ? e.a * .4 : 0); o.rotation.y = U.uT.value * .2 + e.a; } else if (e.sp) { o.rotation.z = e.a; o.rotation.y = e.a * .6; }
    if (e.done || e.wait) continue; const cy = clamp(ry, bot + .5, topY - .8), ddx = e.x - (G.x - Math.sin(G.tilt) * (cy - topY * .4)), d = Math.hypot(ddx, ry - cy);
    if (e.k === 'updraft') { if (Math.abs(e.x - G.x) < 2.9 && Math.abs(ry - 4) < 14) { f.v += 2 * dt * (1 - sst(.85, .95, km / p.ceil)); if (!e.in) { e.in = 1; pop('Висхідний потік'); tone(420, .5, .12, 'sine', 700); } } continue; }
    if (d < e.r * .82 + rk.R * .7) { if (hit(e)) e.done = e.o && (e.sp === 2 || e.k === 'storm') ? 1 : 2; continue; }
    if (DMG[e.k] && !e.nm && ry < cy + 1 && d < e.r + rk.R + 1.1) { e.nm = 1; G.near++; pop('Впритул', 0, e.x); tone(520, .14, .1, 'sine', 780); }
  }
  /* рубежі */
  const c = V.GOALS.reduce((a, g, i) => km >= g ? i : a, 0); if (c > G.cue) { G.cue = c; const nm = ['', 'Стратосфера', 'Стратосфера', 'Мезосфера', 'Термосфера', 'Лінія Кармана', 'Відкритий космос'][c]; say(V.GOALS[c] + ' км', c === 5 ? 'Лінія Кармана. Це вже космос' : nm, c === 5 ? 4200 : 2300); (c === 5 ? [440, 554, 659, 880, 1108] : [440, 660]).forEach((n, i) => tone(n, .5, .13, 'triangle', 0, i * .12)); }
  if (!G.recd && best0 > .5 && km > best0) { G.recd = 1; pop('Новий рекорд', 1); tone(880, .3, .12, 'triangle', 1320); }
  if (!G.mach && f.v > 13.5 && km > .5) { G.mach = true; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; fx.emit({ x: G.x + Math.cos(a) * 1.5, y: 6.4, z: Math.sin(a) * 1.5, vx: Math.cos(a) * 9, vy: -f.v * .15, vz: Math.sin(a) * 9, drag: 3, life: .7, a: .42, s: 1.2, s2: 3.4, c: [1, .97, .94] }); } burst(300, .8, 1, 50); G.shake = .7; pop('Швидше за звук', 1); }
  /* кінець */
  if (f.hp <= 0) { boom(); return; }
  const dry = G.stage > 1 || (G.stage === 1 && f.pool[1] <= 0); if (G.lit && f.v <= 0) { G.idle += dt; f.v = Math.max(f.v, -3); } else G.idle = 0;
  if (G.lit && f.v <= 0 && (dry || G.idle > 2 && f.y > .5)) { G.mode = 'apex'; G.apex = 0; fire.set([[0, 0, 0, 1]], 0, 0, 0); fire.visible = false; rk.ship.bell.visible = true; hold = false; say(alt(Math.min(p.ceil, kmAt(G.top))), 'найвища точка', 2400); body('apex'); [660, 550, 440].forEach((n, i) => tone(n, .5, .1, 'sine', 0, i * .16)); if (km < 60) { chute = R.chute(S.craft); chute.position.y = rk.top + 4; chute.scale.setScalar(.01); rk.root.add(chute); } }
  return dy;
}
function boom() { G.mode = 'dead'; G.apex = 0; body('apex'); fire.visible = false; rk.root.visible = false; G.shake = 1.6; G.flash = .7; burst(1600, 1.6, 1.2, 40); for (let i = 0; i < 60; i++) { const a = Math.random() * TAU, b = Math.random() * PI, s = 4 + Math.random() * 12; fx.emit({ x: G.x, y: 4 + Math.random() * 3, z: 0, vx: Math.cos(a) * Math.sin(b) * s, vy: Math.cos(b) * s + f.v * .3, vz: Math.sin(a) * Math.sin(b) * s, drag: 1.8, life: 1 + Math.random() * 1.3, a: .9, s: 1.4, s2: 5, c: [1, .62, .25], c2: [.34, .28, .32], cr: 2.2 }); } sparks(G.x, 5, 0, [1, .8, .4], 60, 22); say('Ракету втрачено', 'Висота й кристали зараховані', 2300); }
const TIP = () => { const s = S.craft; if (kmAt(G.top) >= V.CEILING[s] - .4) return s < 3 ? 'Це стеля корпусу. Далі потрібна інша ракета.' : 'Вище вже нікуди. Ви господар неба.'; if (f.hp <= 0) return 'Краще кермо й міцніша обшивка допоможуть оминати й терпіти удари.'; if (G.hits > 1) return 'Удари крадуть швидкість. Закрилки додають жвавості.'; if (f.maxHeat > .85) return 'Двигун перегрівався. Відпускайте палець на мить або посильте теплопояс.'; if (!G.perfect) return 'Відділяйте ступінь, коли бак майже порожній: буде поштовх угору.'; return 'Чисто пройшли. Тепер вище підніме кращий двигун або бак.'; };
function finish() {
  const s = S.craft, h = Math.min(V.CEILING[s], kmAt(G.top)), first = S.flights === 0, ratio = clamp(f.burned / p.cap / .6), L = [];
  const was = open(Math.min(3, s + 1)); const base = Math.round(V.credits(h) * (.4 + .6 * ratio)); L.push(['Висота', base]); if (G.gems) L.push(['Кристали', G.gems * GV[s]]); if (G.near) L.push(['Впритул', G.near * GV[s] * 2]);
  const early = [.1, .3, 1, 2], pay = [10, 20, 30, 40]; let e = 0; early.forEach((k, i) => { if (best0 < k && h >= k) e += pay[i]; }); if (e) L.push(['Новий рубіж', e]);
  const nb = V.BADGES.map((b, i) => i).filter(i => !S.badges.includes(i) && (i < 7 ? h >= V.GOALS[i] : i === 7 ? !G.hits && f.burned / p.cap > .85 : i === 8 ? G.perfect > 1 : G.gems >= 60)); for (const i of nb) L.push(['Відзнака «' + V.BADGES[i].n + '»', V.BADGES[i].r]); S.badges.push(...nb);
  if (S.job && JOBS[S.job.i].v() >= S.job.n) { L.push(['Завдання виконано', S.job.r]); S.jobs++; S.job = null; }
  const sum = L.reduce((a, l) => a + l[1], 0), rec = h > best0 + .02 && best0 > 0; S.bank += sum; S.rec[s] = Math.max(best0, h); S.flights++; if (!S.job) newJob(); const un = s < 3 && !was && open(s + 1); if (S.tut < 3) S.tut++; save();
  $('ovH').textContent = alt(h); $('ovR').textContent = un ? 'Відкрито «' + V.HULLS[s + 1].n + '»' : rec ? 'Новий рекорд' : 'Рекорд ' + alt(S.rec[s]); $('ovR').className = un || rec ? 'hot' : ''; $('ovL').innerHTML = L.map(l => `<li><span>${esc(l[0])}</span><b>+${grp(l[1])}</b></li>`).join('') + `<li class="sum"><span>Разом</span><b>+${grp(sum)}</b></li>`; $('ovT').textContent = un ? V.HULLS[s + 1].d + ' Стеля ' + V.CEILING[s + 1] + ' км.' : TIP(); G.unlock = un; for (const e of ents) kill(e); ents = []; G.mode = 'over'; body('over'); [523, 659, 784].forEach((n, i) => tone(n, .3, .1, 'triangle', 0, i * .09));
}
function hangar() { G.mode = 'menu'; for (const e of ents) kill(e); ents = []; cl = []; winds = []; for (const d of drops) scene.remove(d.o); drops = []; fx.clearAll(); if (G.unlock) { S.craft++; G.unlock = false; save(); } if (chute) { chute.parent && chute.parent.remove(chute); chute = null; } f = null; G.y = G.v = G.x = G.tilt = G.heat = 0; G.stage = 0; hoopGoal.visible = hoopRec.visible = false; setRocket(); body('menu'); menu(); view.a = .5; }

/* ---------- інтерфейс ---------- */
const body = m => { document.body.dataset.mode = m; $('menu').hidden = m !== 'menu'; $('hud').hidden = !(m === 'fly' || m === 'apex' || m === 'pause'); $('over').hidden = m !== 'over'; $('paused').hidden = m !== 'pause'; };
function rail() { const c = yAt(V.CEILING[S.craft]); $('marks').innerHTML = V.GOALS.slice(1).filter(k => k < V.CEILING[S.craft]).map(k => `<i style="bottom:${(yAt(k) / c * 100).toFixed(1)}%">${k}</i>`).join('') + (best0 > .3 ? `<u style="bottom:${(yAt(best0) / c * 100).toFixed(1)}%"></u>` : ''); }
const last = {}; const put = (id, v) => { if (last[id] !== v) { last[id] = v; $(id).textContent = v; } }, sty = (id, k, v) => { const q = id + k; if (last[q] !== v) { last[q] = v; $(id).style[k] = v; } };
function hud() {
  if (!f) return; const h = Math.min(V.CEILING[S.craft], kmAt(G.mode === 'fly' ? f.y : G.top)), c1 = p.cap * .43, c2 = p.cap * .57; put('alt', h < 1 ? String(Math.floor(h * 1000)) : num(h)); put('unit', h < 1 ? 'м' : 'км'); let l = V.LAYERS[0][1]; for (const q of V.LAYERS) if (h >= q[0]) l = q[1]; put('layer', l);
  sty('f1', 'transform', `scaleX(${(f.pool[0] / c1).toFixed(3)})`); sty('f2', 'transform', `scaleX(${clamp(f.pool[1] / c2).toFixed(3)})`); sty('gh', 'transform', `scaleX(${f.heat.toFixed(3)})`); sty('gi', 'transform', `scaleX(${clamp(f.hp / 100).toFixed(3)})`);
  const hot = f.heat > V.HOT; if (last.hot !== hot) { last.hot = hot; $('gH').classList.toggle('hot', hot); } const low = f.hp < 40; if (last.low !== low) { last.low = low; $('gI').classList.toggle('hot', low); }
  sty('dot', 'bottom', (clamp(f.y / yAt(V.CEILING[S.craft])) * 100).toFixed(1) + '%');
  const fr = G.stage < 2 ? f.pool[G.stage] / (G.stage ? c2 : c1) : 0, st = G.stage > 1 || !G.lit ? 'off' : fr <= .14 ? 'now' : fr < .35 ? 'soon' : ''; if (last.st !== st) { last.st = st; $('stage').className = st; if (st === 'now') tone(740, .12, .12, 'square'); } sty('ring', 'strokeDashoffset', (289 * (1 - fr)).toFixed(0));
  let t = ''; if (!G.lit) t = touch ? 'Тримайте палець на екрані, щоб летіти' : 'Тримайте пробіл або ліву кнопку миші, щоб летіти'; else if (G.idle > .15 && G.stage < 2) t = 'Паливо ще є! Тримайте, щоб летіти далі'; else if (G.warn && (G.warn[1] -= 1 / 60) > 0) t = G.warn[0]; else if (Math.abs(G.wind) > 2) t = G.wind > 0 ? 'Струменева течія несе праворуч' : 'Струменева течія несе ліворуч'; else if (hot && G.firing) t = 'Перегрів! Відпустіть на мить'; else if (S.tut < 2) { if (f.y > 5 && f.y < 45) t = touch ? 'Ведіть пальцем убік: ракета повертає' : 'Стрілками або мишею повертайте ракету'; else if (f.heat > .55 && G.firing) t = 'Двигун гріється. Відпускайте на мить, щоб охолов'; else if (st === 'now') t = touch ? 'Бак порожній. Торкніться «Ступінь»' : 'Бак порожній. Натисніть Shift'; } put('hint', t);
}
const eff = (i, r, m) => { const s = S.craft, n = r.slice(); n[i]++; const a = [], d = V.forecast(s, n, m) - V.forecast(s, r, m); if (d >= .05) a.push('+' + num(d) + ' км'); if (i === 3 || i === 4) a.push('+' + Math.round(V.fuelCap(s, n, m) - V.fuelCap(s, r, m)) + ' пального'); if (i === 0 || i === 7) a.push('−' + Math.max(1, Math.round(66 * (V.shield(n, m) - V.shield(r, m)))) + '% нагріву'); if (i === 1) a.push('−' + Math.max(1, Math.round(100 * (V.armor(n, m) - V.armor(r, m)))) + '% шкоди'); if (i === 5 || i === 6 || i === 8) a.push('+' + Math.max(1, Math.round(100 * (V.steer(n, m) - V.steer(r, m)) / V.steer(r, m))) + '% керма'); return a.slice(0, 2).join(', '); };
const ICON = ['<path d="M12 3c5 5 6 10 6 17H6c0-7 1-12 6-17z"/>', '<path d="M7 3h10v18H7zM7 9h10M7 15h10"/>', '<path d="M9 3h6l3 11H6zM9 17l-1 4M12 17v5M15 17l1 4"/>', '<rect x="8" y="3" width="8" height="18" rx="4"/><path d="M8 9h8M8 15h8"/>', '<rect x="8" y="3" width="8" height="18" rx="4"/><path d="M8 9h8M8 15h8"/>', '<path d="M18 3v14L5 21c0-8 5-12 13-18z"/>', '<path d="M6 3v14l13 4c0-8-5-12-13-18z"/>', '<path d="M4 9h16v6H4zM8 9v6M12 9v6M16 9v6"/>', '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16"/>'];
function menu() {
  const s = S.craft, H = V.HULLS[s], r = S.ranks[s], m = S.mods[s], ok = open(s); if (!S.job) newJob();
  $('bank').textContent = grp(S.bank); $('hull').textContent = H.n; $('prev').disabled = s === 0; $('next').disabled = s === 3; $('go').disabled = !ok; $('parts').hidden = !ok;
  const nx = nextMark(S.rec[s]); $('info').innerHTML = ok ? `Прогноз <b>${alt(V.forecast(s, r, m))}</b>${S.rec[s] > 0 ? `, рекорд <b>${alt(S.rec[s])}</b>` : ''}` : `Відкриється, коли «${esc(V.HULLS[s - 1].n)}» підніметься на <b>${V.NEXT[s - 1]} км</b>`;
  const b = V.bias(r, .9); $('lean').textContent = ok && Math.abs(b) > .16 ? (b > 0 ? 'Тягне праворуч: посильте лівий бік' : 'Тягне ліворуч: посильте правий бік') : ''; $('job').textContent = ok ? jobText() + ', +' + grp(S.job.r) : H.d;
  $('goal').textContent = s < 3 && S.rec[s] < V.NEXT[s] ? `Ціль: ${V.NEXT[s]} км, тоді відкриється «${V.HULLS[s + 1].n}»` : nx ? `Ціль: ${nx} км` : 'Усі рубежі цієї ракети пройдено';
  let bi = -1, bv = 0; if (ok) V.PARTS.forEach((q, i) => { if (r[i] >= 8) return; const c = V.price(s, i, r, m); if (c > S.bank) return; const n = r.slice(); n[i]++; const g = (V.forecast(s, n, m) - V.forecast(s, r, m)) / c; if (g > bv) { bv = g; bi = i; } });
  const order = [2, 3, 4, 5, 6, 1, 0, 7, 8]; $('parts').innerHTML = order.map(i => { const q = V.PARTS[i], k = r[i], c = k < 8 ? V.price(s, i, r, m) : 0, can = k < 8 && c <= S.bank; return `<button class="part${can ? ' can' : ''}${i === bi ? ' tip' : ''}" data-i="${i}"${k >= 8 ? ' data-max="1"' : ''} aria-label="${q.n}, ранг ${k} з 8"><svg viewBox="0 0 24 24">${ICON[i]}</svg><strong>${q.n}</strong><em>${q.p[V.piece(k)]}</em><i class="pips">${Array.from({ length: 8 }, (_, j) => `<u${j < k ? ' class="y"' : ''}></u>`).join('')}</i><small>${k < 8 ? eff(i, r, m) : 'Найкращий'}</small><span>${k < 8 ? grp(c) : 'MAX'}</span></button>`; }).join('');
  const nm = V.MODS.some((q, i) => V.maxMod(V.groupLevel(r, i)) > (S.seen ? S.seen[s * 4 + i] || 0 : 0)); $('bMods').classList.toggle('new', ok && nm); $('go').textContent = ok ? 'Запуск' : 'Закрито';
}
const SLOTY = i => rk ? [rk.top - 1, rk.y3 + 1.6, rk.y3 - .2, rk.y3 + 1.2, rk.y3 + 1.2, rk.y3 + .4, rk.y3 + .4, rk.y3 + .6, rk.y3][i] : 6;
function buy(i, el) {
  const s = S.craft, r = S.ranks[s], c = V.price(s, i, r, S.mods[s]); if (r[i] >= 8) return; if (S.bank < c) { tone(160, .16, .16, 'square', 110); if (el) { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); } return; }
  const sx = $('parts').scrollLeft; S.bank -= c; r[i]++; save(); setRocket(); const o = rk.slot[i]; if (o) o.userData.pop = 1; view.focus = SLOTY(i); view.ft = 1.5; if (i === 3 || i === 5) view.a = damp(view.a, .1, 1, 1); menu(); $('parts').scrollLeft = sx; tone(392, .12, .16); tone(588, .2, .14, 'triangle', 0, .08); burst(2400, .22, .35, 500); sparks(o && (i === 3 || i === 5) ? -1.4 : i === 4 || i === 6 ? 1.4 : 0, .95 + SLOTY(i), 1, [1, .85, .5], 16, 5);
}
let pan = '';
function panel(k) {
  pan = k; $('panel').hidden = false; const s = S.craft, r = S.ranks[s], m = S.mods[s]; let h = '';
  if (k === 'mods') { $('pt').textContent = 'Модифікації'; S.seen = S.seen || Array(16).fill(0); h = V.MODS.map((q, i) => { const l = V.groupLevel(r, i), mx = V.maxMod(l); S.seen[s * 4 + i] = mx; return `<h3>${q.n}</h3><div class="opts">${q.o.map((o, j) => `<button class="opt${m[i] === j ? ' sel' : ''}" data-m="${i}" data-j="${j}"${j > mx ? ' disabled' : ''}><strong>${o[0]}</strong><small>${j > mx ? `Потрібно ще ${(j === 1 ? 1 : 3) - l} ${(j === 1 ? 1 : 3) - l === 1 ? 'покращення' : 'покращення'} (${V.PARTS.filter((_, a) => V.GROUP[a] === i).map(a => a.n.toLowerCase()).join(', ')})` : o[1]}</small></button>`).join('')}</div>`; }).join(''); save(); }
  if (k === 'badges') { $('pt').textContent = 'Відзнаки'; h = '<ul class="badges">' + V.BADGES.map((b, i) => `<li class="${S.badges.includes(i) ? 'y' : ''}"><strong>${b.n}</strong><small>${b.w}</small><b>${S.badges.includes(i) ? 'є' : '+' + b.r}</b></li>`).join('') + `</ul><p>Польотів: ${S.flights}. Найвище: ${alt(best())}.</p>`; }
  if (k === 'set') { $('pt').textContent = 'Налаштування'; h = `<div class="sets"><button data-a="mute">Звук: ${S.mute ? 'вимкнено' : 'увімкнено'}</button><button data-a="music">Музика: ${S.music ? 'увімкнено' : 'вимкнено'}</button><button data-a="gfx">Графіка: ${['сама підлаштовується', 'найкраща', 'найлегша'][S.gfx]}</button><button data-a="reset">${G.ask ? 'Точно стерти весь прогрес?' : 'Почати спочатку'}</button></div><p>Гра зберігається сама в цьому браузері.</p>`; }
  $('pb').innerHTML = h; G.ask = false;
}
function closePanel() { $('panel').hidden = true; pan = ''; }
$('parts').addEventListener('click', e => { const b = e.target.closest('.part'); if (b) { audioOn(); buy(+b.dataset.i, b); } });
$('pb').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; audioOn(); const d = b.dataset; if (d.m) { S.mods[S.craft][+d.m] = +d.j; save(); tone(440, .1, .12); panel('mods'); menu(); return; } if (d.a === 'mute') { S.mute = !S.mute; if (out) out.gain.value = S.mute ? 0 : .8; } if (d.a === 'music') S.music = !S.music; if (d.a === 'gfx') { S.gfx = (S.gfx + 1) % 3; size(); } if (d.a === 'reset') { if (d.ok === undefined && !b.textContent.startsWith('Точно')) { G.ask = true; panel('set'); return; } const keep = { mute: S.mute, music: S.music, gfx: S.gfx }; S = Object.assign(blank(), keep); save(); closePanel(); setRocket(); menu(); return; } save(); panel('set'); });
$('bMods').addEventListener('click', () => panel('mods')); $('bBadges').addEventListener('click', () => panel('badges')); $('bSet').addEventListener('click', () => panel('set')); $('px').addEventListener('click', () => { closePanel(); menu(); });
const swap = d => { const n = clamp(S.craft + d, 0, 3); if (n === S.craft) return; S.craft = n; S.job = null; setRocket(); menu(); if (open(n)) save(); tone(300 + n * 60, .12, .12); view.spin = d * 1.2; };
$('prev').addEventListener('click', () => swap(-1)); $('next').addEventListener('click', () => swap(1)); $('go').addEventListener('click', start); $('again').addEventListener('click', () => { if (G.unlock) hangar(); else start(); }); $('home').addEventListener('click', hangar);
const pause = () => { if (G.mode !== 'fly') return; G.mode = 'pause'; hold = false; keys = {}; ptr = null; $('paused').hidden = false; if (AC) AC.suspend(); };
const resume = () => { if (G.mode !== 'pause') return; G.mode = 'fly'; $('paused').hidden = true; if (AC) AC.resume(); };
$('pause').addEventListener('click', pause); $('resume').addEventListener('click', resume); $('quit').addEventListener('click', () => { if (AC) AC.resume(); $('paused').hidden = true; if (G.lit) { G.mode = 'fly'; finish(); } else hangar(); });
$('stage').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); separate(); });
/* дотик: тримати — тяга, вести — кермо */
const view = { a: .5, spin: 0, ft: 0, focus: 5, drag: 0, x: 0, e: 0 }; const k2u = () => 2 * (XL + 1.5) / innerWidth * (port ? 1.25 : 1.1);
canvas.addEventListener('pointerdown', e => { audioOn(); if (G.mode === 'fly') { if (ptr) return; ptr = { id: e.pointerId, x: e.clientX, tx: G.tx }; hold = true; } else if (G.mode === 'menu') ptr = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { canvas.setPointerCapture(e.pointerId); } catch (_) { } });
canvas.addEventListener('pointermove', e => { if (!ptr || ptr.id !== e.pointerId) return; if (G.mode === 'fly') { const t = ptr.tx + (e.clientX - ptr.x) * k2u(); G.tx = clamp(t, -XL, XL); if (t !== G.tx) { ptr.tx = G.tx; ptr.x = e.clientX; } } else if (G.mode === 'menu') { view.spin = -(e.clientX - ptr.x) * .012 * 12; view.a -= (e.clientX - ptr.x) * .008; ptr.x = e.clientX; view.touched = 1; } });
const up = e => { if (ptr && ptr.id === e.pointerId) { ptr = null; hold = false; } }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
const KEY2 = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'up', KeyW: 'up', Space: 'up' };
addEventListener('keydown', e => { if (e.repeat) { if (KEY2[e.code] && G.mode === 'fly') e.preventDefault(); return; } if (e.code === 'Escape' || e.code === 'KeyP') { if (pan) closePanel(); else if (G.mode === 'pause') resume(); else pause(); return; } if (G.mode === 'fly') { const k = KEY2[e.code]; if (k) { audioOn(); keys[k] = true; e.preventDefault(); } if (e.code.startsWith('Shift') || e.code === 'KeyS' || e.code === 'ArrowDown' || e.code === 'Enter') { e.preventDefault(); separate(); } } });
addEventListener('keyup', e => { const k = KEY2[e.code]; if (k) keys[k] = false; }); addEventListener('blur', () => { hold = false; keys = {}; }); addEventListener('resize', size);
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); if (AC) AC.suspend(); } else if (AC && G.mode !== 'pause') AC.resume(); });

/* ---------- кадр ---------- */
const CP = V3(), CL = V3(), M4 = new T.Matrix4(), tmp = V3(), Cc = new T.Color(), cv = { y: 3, z: 30, l: 6, x: 0, a: 0 };
function world(dt) {
  const inAir = G.mode !== 'menu', y = inAir && f ? (G.mode === 'over' || G.mode === 'apex' || G.mode === 'dead' ? G.y : f.y) : 0, km = kmAt(y); U.uT.value += dt; const t = U.uT.value;
  /* сонце й обертання світу навколо ракети */
  const az = .55 + (inAir ? 1.5 * sst(20, 900, y) : 0); const kk = U.uK.value = sst(15, 92, km); const s = U.uSun.value; s.set(Math.sin(az) * .985, .15, -Math.cos(az) * .985).normalize(); const ro = az - .55; U.uRot.value.set(Math.cos(ro), -Math.sin(ro));
  const uh = Math.max(.004, km + (cam.position.y - W.SEA) / 200 * (1 - sst(1, 6, km))); U.uH.value = uh; U.uDip.value = Math.acos(1500 / (1500 + uh)); U.uLow.value = 1 - sst(.3, 3.4, km); U.uFog.value = lerp(.0060, .0003, sst(.5, 34, km)); U.uAur.value = damp(U.uAur.value, sst(78, 92, km) * (1 - .55 * sst(125, 150, km)), 2, dt || 1);
  isle.visible = km < 1.6; isle.position.y = -km * 200; isle.rotation.y = -ro; Cc.setRGB(lerp(1, 1, kk), lerp(.79, .95, kk), lerp(.58, .88, kk)); sun.color.copy(Cc); sun.intensity = lerp(1.02, 1.25, kk); hemi.color.setRGB(lerp(.62, .20, kk), lerp(.78, .27, kk), lerp(.88, .46, kk)); hemi.groundColor.setRGB(lerp(.72, .34, kk), lerp(.48, .46, kk), lerp(.44, .72, kk)); hemi.intensity = lerp(.66, .62, kk);
  sun.position.set(s.x * 60, 22, s.z * 60 + (inAir ? 52 : 30) * (1 - .3 * kk)); sun.target.position.set(0, 4, 0); if (y > 90 && ren.shadowMap.enabled && isle.visible) { }
  /* хмари */
  sky.begin(); const lim = [1, .85, .6, .42][S.gfx === 1 ? 0 : S.gfx === 2 ? 3 : qual]; let mist = 0; if (inAir) { cl.forEach((c, i) => { const ry = c.y - y; if (ry < -52 || ry > 86 || (i * .618) % 1 > lim) return; sky.put(c.v, c.x - G.x * .0, ry, c.z, c.s, c.ry, c.t); }); for (const e of ents) if (e.k === 'storm' && e.done < 2 && e.o) { const q = .5 + (e.fl || 0) * .9; e.fl = Math.max(0, (e.fl || 0) - dt * 4); if (Math.random() < dt * .9) e.fl = 1; sky.put(1, e.x, e.y - y - 1.2, 0, .92, .3, [.30 * q + .05, .42 * q + .07, .74 * q + .12]); sky.put(2, e.x + .6, e.y - y + 1.1, -.8, .8, 1.3, [.28 * q + .05, .40 * q + .07, .72 * q + .12]); } } else for (let i = 0; i < 9; i++) sky.put(i, (i - 4) * 27 + 9 * Math.sin(i * 5), 24 + 13 * W.hash(i, 5) + (i % 3) * 6, -95 - 30 * W.hash(i, 9), 3 + 2 * W.hash(i, 4), i, [1, 1, 1]);
  sky.end(); U.uMist.value = 0; U.uFlash.value = G.flash ? (G.flash = Math.max(0, G.flash - dt * 3)) : 0;
  /* рубежі-кільця */
  for (const [h, n] of [[hoopGoal, 1], [hoopRec, 0]]) { const ry = h.y - y; h.visible = inAir && h.y > 0 && ry > -30 && ry < 90; h.position.set(0, ry + 5, 0); h.scale.setScalar(XL / 7 + (ry < -1 ? (-ry) * .03 : 0)); }
  /* смуги */
  const vv = inAir ? Math.max(0, G.v) : 0, str = clamp((vv - 7) / 26) * (G.mode === 'fly' ? 1 : .2); streaks.visible = str > .01; if (streaks.visible) { sl.forEach((q, i) => { q.y -= vv * dt * 1.6; if (q.y < -28) { q.y += 75; q.x = (Math.random() * 2 - 1) * 20; if (Math.abs(q.x) < 2.4 && q.z > -6) q.x += 5; } q.x += G.wind * dt * 2.2 || 0; const j = i * 6, L = 1 + vv * .11, a = str * (.10 + .16 * W.hash(i, 7)); sp[j] = q.x; sp[j + 1] = q.y; sp[j + 2] = q.z; sp[j + 3] = q.x - (G.wind || 0) * .16; sp[j + 4] = q.y + L; sp[j + 5] = q.z; for (let c = 0; c < 6; c++) sc[j + c] = c < 3 ? 0 : a; }); sg.attributes.position.needsUpdate = sg.attributes.color.needsUpdate = true; }
}
function smoke(dt, dy) {
  if (!G.firing || G.mode !== 'fly') return; const km = kmAt(f.y), k = U.uK.value, nz = rk.noz[G.stage], pw = G.spool; G.em = (G.em || 0) + dt * lerp(52, 16, k) * pw * [1, .8, .55, .4][qual];
  while (G.em > 1) { G.em--; const q = nz[Math.floor(Math.random() * nz.length)], r = rk.root; tmp.set(q[0], q[1] - 2.6, q[2]).applyEuler(r.rotation).add(r.position); const sp = 1.3; fx.emit({ x: tmp.x + (Math.random() - .5) * .5, y: tmp.y, z: tmp.z + (Math.random() - .5) * .5, vx: (Math.random() - .5) * sp * (1 + k * 6), vy: -9 - 5 * Math.random(), vz: (Math.random() - .5) * sp * (1 + k * 6), drag: 1.6, life: lerp(1.9, .7, k), a: lerp(.62, .12, k), s: .7, s2: lerp(4.2, 5.5, k), c: [1, .88, .66], c2: k < .5 ? [.97, .84, .82] : [.6, .68, .9], cr: 7, floor: f.y < 40 ? .3 - f.y : undefined }); if (Math.random() < .3) fx.emit({ k: 1, x: tmp.x, y: tmp.y, z: tmp.z, vx: (Math.random() - .5) * 5, vy: -16, vz: (Math.random() - .5) * 5, life: .5, a: .9, s: .32, s2: .1, c: [1, .7, .3] }); }
  if (f.y < 13) { const n = 2.4 * pw * (1 - f.y / 13); for (let i = 0; i < n; i++) { const a = Math.random() < .55 ? PI / 2 + (Math.random() - .5) * .8 : Math.random() * TAU, s = 9 + Math.random() * 13; fx.emit({ x: Math.cos(a) * 1.8, y: .6 - f.y, z: Math.sin(a) * 1.8, vx: Math.cos(a) * s, vy: 1.2 + Math.random() * 2.6, vz: Math.sin(a) * s, drag: 1.5, life: 1.8 + Math.random() * 1.4, a: .55, s: 1.6, s2: 7, c: [1, .85, .66], c2: [.93, .80, .78], cr: 3 }); } }
}
function frame(dt) {
  if (G.mode === 'pause') dt = 0; let dy = 0; if (G.mode === 'fly' && dt) { const y0 = f.y; fly(dt); dy = f.y - y0; } else if ((G.mode === 'apex' || G.mode === 'dead') && dt) { G.apex += dt; if (G.mode === 'apex') { G.x = damp(G.x, 0, 1.2, dt); G.tilt = damp(G.tilt, 0, 2, dt); G.v = 0; } else { G.v = damp(G.v, 0, 1.5, dt); G.y += G.v * dt; dy = G.v * dt; } if (G.apex > 2.5) finish(); }
  if (G.callT > 0 && dt) { G.callT -= dt; if (G.callT <= 0) $('call').className = ''; }
  world(dt); const t = U.uT.value;
  /* ракета */
  const r = rk.root; if (G.mode === 'menu') { r.position.set(0, .95, 0); r.rotation.set(0, 0, 0); } else { r.visible = G.mode !== 'dead' && !(G.mode === 'over' && f.hp <= 0); const sh = G.firing && f.y < .05 ? (Math.random() - .5) * .07 : 0; r.position.set(G.x + sh, .95 * (1 - sst(0, 6, f.y)), 0); r.rotation.set(0, G.x * .05 + (G.mode === 'fly' ? Math.sin(G.t * .5) * .12 : G.apex * .12), G.tilt + (G.mode === 'fly' ? (Math.sin(t * 3) * .006) : 0)); if (chute && chute.parent) { const k = sst(.3, 1.2, G.mode === 'over' ? 9 : G.apex); chute.scale.set(k, .3 + .7 * k, k); r.rotation.z += Math.sin(t * 1.3) * .05 * k; } if (G.inv > 0 && G.mode === 'fly') r.visible = Math.sin(G.inv * 40) > -.4; }
  for (const o of rk.slot) if (o && o.userData.pop > 0) { o.userData.pop = Math.max(0, o.userData.pop - dt * 1.7); const k = o.userData.pop; o.scale.setScalar(1 + .22 * Math.sin(k * PI) * k); if (k <= 0) { o.scale.setScalar(1); ren.shadowMap.needsUpdate = true; } }
  if (G.mode === 'fly') { fire.set(rk.noz[Math.min(2, G.stage)], G.stage < 2 && f.pool[G.stage] > 0 || G.spool > .3 && G.stage < 2 ? G.spool : f.boost > 0 ? .55 : 0, U.uK.value, t); if (f.boost > 0 && G.stage > 1) fire.set(rk.noz[2], .6, U.uK.value, t); const pw = G.spool * (.85 + .15 * Math.sin(t * 57)); U.uFlame.value.set(1.5 * pw, .78 * pw, .34 * pw).multiplyScalar(lerp(1, .35, U.uK.value)); U.uFlameP.value.set(G.x, rk.noz[Math.min(2, G.stage)][0][1] - 2.2 + r.position.y, 0); } else { U.uFlame.value.set(0, 0, 0); fire.visible = false; R.hot.value *= .97; }
  if (dt) { smoke(dt, dy); fx.tick(dt, dy); }
  drops = drops.filter(d => { d.t += dt; d.vy -= 5 * dt; const o = d.o; o.position.x += d.vx * dt; o.position.y += d.vy * dt - dy * .35; o.position.z += d.vz * dt; o.rotation.z += d.rz * dt; o.rotation.x += d.rx * dt; if (o.position.y < -60 || d.t > 7) { scene.remove(o); return false; } return true; });
  /* камера */
  const sh = G.shake = Math.max(0, (G.shake || 0) - dt * 1.7), jit = calm ? 0 : sh * sh * .9 + (G.mode === 'fly' && G.firing ? .035 * (1 - U.uK.value) + .10 * sst(16, 0, f.y) : 0);
  if (G.mode === 'menu') {
    view.a += view.spin * dt; view.spin *= Math.exp(-3 * dt); if (!view.touched && !ptr) view.a = .5 + Math.sin(t * .13) * .55; view.ft = Math.max(0, view.ft - dt); view.e = damp(view.e, view.ft > 0 ? 1 : 0, 4, dt); const e = view.e, D = port ? lerp(clamp(15.5 / asp, 28, 38), 16, e) : lerp(25, 15, e), top = rk.top + .95; const mid = lerp(top * .5, .95 + view.focus, e * .7);
    /* ракета стоїть між заголовком і аркушем покращень */ const fr = Math.tan(cam.fov * PI / 360) * D, off = port ? -fr * lerp(.34, .3, e) : -fr * .06, offx = port ? 0 : -fr * .28; const el = .11 + .06 * Math.sin(t * .1); CP.set(Math.sin(view.a) * D * Math.cos(el), mid + D * Math.sin(el) + off * .55, Math.cos(view.a) * D * Math.cos(el)); CP.y = Math.max(CP.y, .9); CL.set(0, mid + off, 0); cam.position.copy(CP); cam.lookAt(CL); cam.translateX(-offx); cv.first = 1;
  } else {
    const km = kmAt(G.y), hi = sst(5, 55, km), low = 1 - sst(0, 26, f.y), ap = G.mode === 'apex' || G.mode === 'over' ? sst(0, 2.4, G.mode === 'over' ? 9 : G.apex) : 0; const bot = G.stage === 0 ? 0 : G.stage === 1 ? 3 : 5; const D = lerp(dist, dist * (port ? .92 : .7), ap) + clamp(G.v / 40) * 2.5 - G.kick * 2.5; G.kick = damp(G.kick || 0, 0, 2, dt);
    const ty = lerp(lerp(-1.6, 12.5, hi), 2.2, low * .8) + bot * .4, tl = lerp(lerp(12.2, 6.2, hi), 7.4, low) + bot * .5; const oy = ap * (port ? -8.6 : 1); if (cv.first) { cv.y = ty; cv.l = tl; cv.z = D * 1.12; cv.x = 0; cv.a = 0; cv.first = 0; } cv.y = damp(cv.y, lerp(ty, lerp(5, 11, hi), ap), 2, dt); cv.l = damp(cv.l, lerp(tl, 7 + oy, ap), 2, dt); cv.z = damp(cv.z, D, 2.4, dt); cv.x = damp(cv.x, G.x * .42, 4, dt); cv.a = ap ? cv.a + dt * .1 : damp(cv.a, clamp(G.x / XL) * -.05, 3, dt);
    cam.position.set(cv.x + Math.sin(cv.a) * cv.z + (Math.random() - .5) * jit, cv.y + (Math.random() - .5) * jit, Math.cos(cv.a) * cv.z); if (isle.visible) cam.position.y = Math.max(cam.position.y, 1.2 - km * 200); cam.lookAt(cv.x * .9 + (Math.random() - .5) * jit * .5, cv.l, 0); cam.rotateZ(G.tilt * -.06);
  }
  cam.updateMatrixWorld(); U.uInv.value.copy(M4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)).invert(); ren.render(scene, cam); if (G.mode === 'fly' || G.mode === 'apex') hud(); soundTick(dt);
}
/* ---------- цикл і самопідлаштування графіки ---------- */
let prev = 0, acc = 0, cnt = 0; function loop(n) { requestAnimationFrame(loop); const raw = (n - prev) / 1000; prev = n; const dt = clamp(raw, 0, .05); frame(dt); if (S.gfx === 0 && raw < .25 && G.mode !== 'pause') { acc += raw; if (++cnt >= 75) { const a = acc / cnt; if (a > .0235 && qual < 3) { qual++; size(); } acc = cnt = 0; } } }
size(); setRocket(); body('menu'); menu(); for (const k of ['fuel', 'ice', 'probe', 'balloon', 'plane', 'sat', 'junk', 'rock', 'bird', 'gem', 'updraft']) { const o = W.entity(k); o.position.set(0, -500, 0); scene.add(o); G.pre = (G.pre || []).concat(o); } frame(0); ren.compile(scene, cam); G.pre.forEach(o => scene.remove(o)); document.body.classList.add('ready');
if (window.__test) window.__test({ G, S: () => S, V, frame, start, separate, finish, hangar, menu, buy, size, view, panel, pause, resume, ren, scene, cam, U, setHold: h => hold = h, f: () => f, p: () => p, ents: () => ents, winds: () => winds, route, swap, setQ: q => { qual = q; size(); }, XL: () => XL, fx, rk: () => rk, keys: () => keys }); else requestAnimationFrame(n => { prev = n; loop(n); });
})();

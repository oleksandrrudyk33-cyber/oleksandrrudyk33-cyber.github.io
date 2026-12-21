'use strict';
/* Місцевість локації: рельєф, поля, дорога, дерева, хати, лінія оборони, світло за часом доби.
   Розкладка клітинок (hs) та сама, що й на 2D-карті. Правила про рельєф не знають, він лише для очей. */
const CELL = 200, CM = CELL * K, CI0 = -8, CNI = 16;
/* вигляд локацій у 3D: щоб відкрити наступний рівень, додайте сюди запис і збільшіть READY */
const READY = 1;
const Pal = (top, hor, glow, az, el, light, li, sky, ground, ai, fog, cloud) => ({ top: rgb(top), hor: rgb(hor), glow: rgb(glow), sun: [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)], light: rgb(light), li: [li], sky: rgb(sky), ground: rgb(ground), ai: [ai], fog: [fog], cloud: [cloud] });
const LOOK = [{ // Вовчанськ: осінній степ, крейдяні схили, розбите місто на старті
  grass: [0x97924e, 0x8a8a48, 0xa99c56, 0x7f8446], chalk: .55, road: 0x8a7552,
  pal: [[0, Pal(0x6c92bd, 0xf5d3ac, 0xffb163, 1.62, .34, 0xffcf9a, 1.12, 0xbcc6e0, 0x8d7660, .62, .0056, .5)], [.42, Pal(0x4286c4, 0xe6dfc6, 0xffe2a0, 1.75, .6, 0xffecc6, 1.12, 0xbdd4ec, 0x94845f, .6, .0056, .42)], [.82, Pal(0x5f7ba6, 0xf3c188, 0xff9a48, 1.3, .32, 0xffd2a0, 1.16, 0xbcc4de, 0x92765a, .66, .0056, .55)], [1.02, Pal(0x5f80b4, 0xf8c594, 0xff9450, 1.25, .33, 0xffc692, 1.2, 0xbfc0dc, 0x947058, .68, .0056, .62)]]
}];
const pal = {}; for (const k in LOOK[0].pal[0][1]) pal[k] = LOOK[0].pal[0][1][k].slice();
function palAt(L, p) { const P = LOOK[L].pal; let i = 0; while (i + 2 < P.length && p > P[i + 1][0]) i++; const k = sst(P[i][0], P[i + 1][0], p); for (const q in pal) for (let j = 0; j < pal[q].length; j++) pal[q][j] = lerp(P[i][1][q][j], P[i + 1][1][q][j], k); }
function applyPal() {
  const s = (u, a) => u.value.fromArray(a); s(U.uTop, pal.top); s(U.uHor, pal.hor); s(U.uGlow, pal.glow); s(U.uSun, pal.sun); U.uSun.value.normalize(); U.uFogD.value = pal.fog[0]; U.uCloud.value = pal.cloud[0];
  hemi.color.setRGB(...pal.sky); hemi.groundColor.setRGB(...pal.ground); hemi.intensity = pal.ai[0]; sun.color.setRGB(...pal.light); sun.intensity = pal.li[0];
  U.uAmb.value.fromArray(pal.sky).multiplyScalar(pal.ai[0]); U.uLight.value.fromArray(pal.light).multiplyScalar(pal.li[0]);
}

/* рельєф */
const roadW = z => roadX(z / K) * K;
function H(x, z) {
  const d = Math.abs(x - roadW(z)), a = Math.abs(x);
  let y = (vn(x * .021 + 60, z * .021 + 900) - .5) * 3.4 + (vn(x * .09 + 30, z * .09 + 700) - .5) * .7 * sst(5, 13, d);
  if (a > 76) { const s = x > 0 ? 40 : 90; y += sst(76, 135, a) * (5 + 17 * vn(z * .012 + s, x * .01 + s)) + (vn(x * .07 + s, z * .07 + 500) - .5) * 2.6 * sst(80, 100, a); }
  return y;
}
const gradH = (x, z, out, e = 1.6) => { out[0] = (H(x + e, z) - H(x - e, z)) / (2 * e); out[1] = (H(x, z + e) - H(x, z - e)) / (2 * e); return out; };
const gr = [0, 0];

/* клітинки: тип поля та напрям борозен у текстурі для шейдера */
const cellType = (i, j, L) => { const b = LOCS[L], q = (j + .5) * CELL + (L + 1) * LEN; if (q > 60 && q < 640 && Math.abs(i + .5) < 4) return 0; return hs(i, j, 2) < b.field * .95 ? (hs(i, j, 3) < .36 ? 1 : hs(i, j, 3) < .7 ? 2 : 3) : 0; }; // 1 рілля, 2 стерня, 3 соняхи
const CJ1 = 6; let cellsN = 0;
function buildCells(L) {
  const j0 = -Math.ceil(LEN * (L + 1) / CELL) - 10, n = CJ1 + LEN * -L / CELL - j0; cellsN = n; const d = new Uint8Array(CNI * n * 4);
  for (let j = 0; j < n; j++) for (let i = 0; i < CNI; i++) { const k = (j * CNI + i) * 4, I = i + CI0, J = j + j0; d[k] = cellType(I, J, L) * 60; d[k + 1] = hs(I, J, 3) < .5 ? 0 : 255; d[k + 2] = hs(I, J, 1) * 255; d[k + 3] = 255; }
  if (U.uCells.value) U.uCells.value.dispose(); const t = new T3.DataTexture(d, CNI, n, T3.RGBAFormat); t.magFilter = t.minFilter = T3.NearestFilter; t.needsUpdate = true; U.uCells.value = t; U.uCells.j0 = j0;
  groundU.uC.value.set(CI0, j0, CNI, n);
}
const groundU = { uC: { value: new T3.Vector4() }, uRoad: { value: V3() }, uGate: { value: 0 } };
const MG = wmat({}, '', `
 { vec2 p=vWp.xz; float sy=p.y*8.; float rx=(70.*sin(sy/900.)+35.*sin(sy/310.+1.))*.125; float nf=texture2D(uN,p*.11).r, nm=texture2D(uN,p*.021).g, nb=texture2D(uN,p*.006).b;
  vec3 c=diffuseColor.rgb*(.78+.3*nm+.2*(nf-.5)); c=mix(c,c*vec3(1.16,1.02,.8),smoothstep(.45,.7,nb));
  vec2 cq=p/25.; cq+=(vec2(texture2D(uN,p*.03).g,texture2D(uN,p*.03+.4).g)-.5)*.05; vec2 ce=floor(cq); vec4 f=texture2D(uCells,(ce-uC.xy+.5)/uC.zw); float ty=floor(f.r*255./60.+.5); vec2 ed=min(fract(cq),1.-fract(cq)); float em=smoothstep(.0,.05,min(ed.x,ed.y))*step(abs(p.x),100.);
  if(ty>.5){ float u=(f.g>.5?p.x:p.y); float per=ty<1.5?1.5:ty<2.5?.9:1.7; float w=fwidth(u)/per; float st=mix(.5+.5*sin(u*6.2832/per),.5,smoothstep(.25,.7,w)); vec3 q=ty<1.5?mix(vec3(.29,.225,.165),vec3(.45,.36,.26),st):ty<2.5?mix(vec3(.62,.51,.28),vec3(.78,.66,.38),st):mix(vec3(.4,.34,.2),vec3(.55,.48,.27),st); q*=.86+.3*nm+.1*(f.b-.5); c=mix(c,q,em*.92); }
  float d=abs(p.x-rx)+(nm-.5)*1.7+(nf-.5)*.8; float ro=smoothstep(6.3,5.1,d); vec3 rc=uRoad*(.82+.34*nm+.22*(nf-.5)); float r1=abs(abs(p.x-rx)-2.15); rc*=1.-.3*smoothstep(1.,.35,r1+(nf-.5)*.3); rc=mix(rc,c*.95,smoothstep(.9,.3,abs(p.x-rx)+(nf-.5)*.9)*.55);
  float pud=smoothstep(.61,.66,texture2D(uN,p*.035+.3).g)*smoothstep(1.1,.5,r1); rc=mix(rc,mix(uHor,uTop,.35)*.8,pud*.8);
  c=mix(c,c*.8+vec3(.03,.02,.0),smoothstep(8.6,6.2,d)*.5); c=mix(c,rc,ro);
  float g=smoothstep(36.,14.,abs(p.y-uGate)+(nm-.5)*26.); c=mix(c,vec3(.44,.35,.24)*(.72+.45*nm+.2*(nf-.5)),g*.78*(1.-ro));
  diffuseColor.rgb=c; }`);
{ const f = MG.onBeforeCompile; MG.onBeforeCompile = sh => { f(sh); Object.assign(sh.uniforms, groundU); sh.fragmentShader = 'uniform vec4 uC; uniform vec3 uRoad; uniform float uGate;\n' + sh.fragmentShader; }; }

/* смуги землі */
const GROW = 9, GD = 3, GL = GROW * GD, GX = []; { for (let x = -84; x <= 84; x += 3) GX.push(x); for (const d of [89, 95, 103, 113, 126, 142, 165, 200]) { GX.push(d); GX.unshift(-d); } }
const strips = Array.from({ length: 10 }, () => { const n = (GX.length - 1) * GROW * 6, g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T3.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('normal', new T3.BufferAttribute(new Float32Array(n * 3), 3)); const m = new T3.Mesh(g, MG); m.frustumCulled = false; m.receiveShadow = true; scene.add(m); return { m, c: null }; });
const CHALK = rgb(0xe9e3d2);
function buildStrip(S, c, L) {
  S.c = c; const P = S.m.geometry.attributes.position.array, C = S.m.geometry.attributes.color.array, G2 = LOOK[L].grass.map(rgb), ck = LOOK[L].chalk, z0 = c * GL, n = GX.length, hh = []; let o = 0;
  for (let r = 0; r <= GROW; r++) for (let i = 0; i < n; i++) { const jx = Math.abs(GX[i]) < 84 ? (h2(i, c * GROW + r) - .5) * 1.1 : 0, z = z0 + r * GD, x = GX[i] + jx; hh.push(x, H(x, z), z); }
  const tri = (a, b, d, q) => { let ax = 0, ay = 0, az = 0; const e = [a * 3, b * 3, d * 3], x0 = hh[e[0]], y0 = hh[e[0] + 1], zz = hh[e[0] + 2]; const ux = hh[e[1]] - x0, uy = hh[e[1] + 1] - y0, uz = hh[e[1] + 2] - zz, wx = hh[e[2]] - x0, wy = hh[e[2] + 1] - y0, wz = hh[e[2] + 2] - zz; ax = uy * wz - uz * wy; ay = uz * wx - ux * wz; az = ux * wy - uy * wx; const sl = ay / Math.hypot(ax, ay, az);
    let col = G2[Math.floor(q * 4) % 4]; if (Math.abs(x0) > 78 && sl < .975 - .06 * vn(x0 * .04 + 5, zz * .03) && vn(x0 * .03 + 9, zz * .02 + 4) < ck) col = mixc(col, CHALK, sst(.985, .93, sl) * .85); const j = .94 + .12 * h2(o, c);
    for (const k of e) { P[o] = hh[k]; P[o + 1] = hh[k + 1]; P[o + 2] = hh[k + 2]; C[o] = col[0] * j; C[o + 1] = col[1] * j; C[o + 2] = col[2] * j; o += 3; } };
  for (let r = 0; r < GROW; r++) for (let i = 0; i + 1 < n; i++) { const a = r * n + i, b = a + 1, d = a + n, e = d + 1, q = h2(i, c * GROW + r + 77); if (h2(i, r + c * 9) < .5) { tri(a, d, b, q); tri(b, d, e, q); } else { tri(a, d, e, q); tri(a, e, b, q); } }
  const g = S.m.geometry; g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true;
}
function updGround(z, L) { const c0 = Math.floor((z + 34) / GL); for (let k = 0; k < strips.length; k++) { const c = c0 - k, S = strips[((c % strips.length) + strips.length) % strips.length]; if (S.c !== c) buildStrip(S, c, L); } }

/* ---------- декор: дерева, хати, стовпи ---------- */
const dpool = {}; for (const k in DECOR) { const [g, n] = DECOR[k]; dpool[k] = pool(g, k === 'tuft' || k === 'sunfl' || k === 'oak' || k === 'poplar' || k === 'bush' ? MSway : k === 'hut' || k === 'ruin' ? MD : M, n, k !== 'tuft' && !(touchMode && k === 'sunfl')); }
const pineFar = pool(DECOR.pine[0], M, 520, false), oakFar = pool(model([[Cyl(.16, .26, 2.6, 4, true), bark, TR(0, 1.3, 0)], [Ball(1.75, 1), leaf(0xc98a34, 0xb5702c, 0xd9a545), TR(.1, 3.4, 0, 0, .5, 0, 1.1, .85, 1.1)]]), M, 160, false);
let rows = new Map(), falling = [], decKey = null, tufKey = null;
const RAD = { oak: 1, poplar: .9, pine: 1, burnt: .7, bush: .9, hut: 3.2, ruin: 3.2, block: 8, bale: 1.2, pole: .6, fence: 1.6 };
function item(k, x, z, r = 0, s = 1) { const j = Math.floor(z / CM); if (!rows.has(j)) rows.set(j, []); const it = { k, x, z, r, s, y: H(x, z), st: 0, t: 0, fa: 0, m: null, i: -1 }; rows.get(j).push(it); return it; }
function buildDecor(L) {
  rows = new Map(); falling = []; decKey = tufKey = null; const b = LOCS[L], j0 = -(L + 1) * LEN / CELL, j1 = -L * LEN / CELL + 3;
  for (let j = j0 - 7; j < j1; j++) for (let i = -8; i < 8; i++) {
    const px = i * CELL, py = j * CELL, forest = Math.abs(px + CELL / 2) >= 600, far = Math.abs(px + CELL / 2) >= 800, ty = cellType(i, j, L), gate = Math.abs(py + CELL / 2 + (L + 1) * LEN - 350) < 420;
    const nt = forest ? (far ? 8 : 11) : Math.floor(hs(i, j, 4) * b.trees * 7) + (ty ? 0 : hs(i, j, 5) < .4 ? 2 : 1);
    for (let k = 0; k < nt; k++) { const tx = px + hs(i, j, 20 + k) * CELL, tz = py + hs(i, j, 40 + k) * CELL; if (!forest && (Math.abs(tx - roadX(tz)) < 85 || gate && hs(i, j, 50 + k) < .7)) continue; const q = hs(i, j, 60 + k), s = .8 + hs(i, j, 80 + k) * .55;
      item(forest ? (q < .62 ? 'pine' : q < .85 ? 'oak' : q < .93 ? 'burnt' : 'bush') : gate ? 'burnt' : q < .34 ? 'oak' : q < .5 ? 'burnt' : q < .8 ? 'bush' : 'poplar', tx * K, tz * K, q * 9, s); }
    if (!forest && hs(i, j, 6) < b.house * .8 && !gate) { const hx = px + 40 + hs(i, j, 12) * (CELL - 80), hy = py + 40 + hs(i, j, 13) * (CELL - 80); if (Math.abs(hx - roadX(hy)) > 95) { const ru = hs(i, j, 14) < .6, x = hx * K, z = hy * K, a = (hs(i, j, 15) - .5) * .8 + (x > roadW(z) ? -PI / 2 : PI / 2); item(ru ? 'ruin' : 'hut', x, z, a, 1); for (let q = 0; q < 3; q++) item('fence', x - Math.sin(a) * -4.6 + Math.cos(a) * (q - 1) * 3.7, z + Math.cos(a) * 4.6 + Math.sin(a) * (1 - q) * 3.7, a); item(hs(i, j, 16) < .5 ? 'poplar' : 'oak', x + 5, z + 3.4, 0, 1.1); } }
    if (!forest && ty === 2) for (let k = 0; k < 3; k++) { const x = (px + 20 + hs(i, j, 90 + k) * 160), z = py + 20 + hs(i, j, 94 + k) * 160; if (Math.abs(x - roadX(z)) > 80) item('bale', x * K, z * K, hs(i, j, 97 + k) * 6); }
  }
  // лісосмуги впоперек поля: ряд тополь із проломами
  for (let j = j0 + 6; j < j1 - 4; j += 5) { const z = (j + hs(j, 3, 7)) * CM, sd = hs(j, 1, 9) < .5 ? -1 : 1; for (let x = 12; x < 72; x += 3.6) { if (hs(j, Math.round(x * 5), 8) < .3) continue; const X = sd * x + roadW(z); if (Math.abs(X) < 74) item(hs(j, Math.round(x * 5), 6) < .75 ? 'poplar' : 'burnt', X, z + (hs(j, Math.round(x), 4) - .5) * 2, x, .75 + hs(j, Math.round(x * 3), 2) * .5); } }
  for (let z = j1 * CM; z > (j0 - 2) * CM; z -= 38) item('pole', roadW(z) + 8.4, z, (h2(z, 3) - .5) * .3, 1);
  if (L === 0) { // розбиті квартали Вовчанська
    for (const [x, z, r] of [[34, -26, -1.45], [-36, -44, 1.6], [52, -78, -1.7], [-48, -96, 1.4], [30, -122, -1.5], [-31, -4, 1.62], [58, -8, -1.6]]) item('block', x, z, r, 1);
    for (const [x, z, r] of [[17, 2, -1.5], [-18, -22, 1.6], [16, -58, -1.6], [-17, -72, 1.5], [18, -92, -1.4], [-19, -120, 1.7], [-17, 14, 1.5]]) { item(h2(z, x) < .7 ? 'ruin' : 'hut', x + roadW(z), z, r); for (let q = 0; q < 2; q++) item('fence', x * .66 + roadW(z), z - 1.8 + q * 3.7, PI / 2); }
  }
}
function matOf(it, out) {
  let tilt = 0, sy = it.s, sx = it.s, y = it.y - .1; const k = it.t;
  if (it.st === 1) { const e = k * k; tilt = e * 1.45; }
  if (it.st === 2) { sy = it.s * lerp(1, .16, k); sx = it.s * lerp(1, 1.18, k); }
  if (it.st === 3) { sy = it.s * lerp(1, .12, k * k); y -= k * .5; }
  if (tilt) { eu.set(Math.cos(it.fa) * tilt, 0, -Math.sin(it.fa) * tilt); qt.setFromEuler(eu); eu.set(0, it.r, 0); qt.multiply(qb.setFromEuler(eu)); } else { eu.set(0, it.r, 0); qt.setFromEuler(eu); }
  return out.compose(v1.set(it.x, y, it.z), qt, v2.set(sx, sy, sx));
}
const qb = new T3.Quaternion();
function updDecor(z) {
  const key = Math.floor(z / 12.5);
  if (key !== decKey) {
    decKey = key; for (const k in dpool) if (k !== 'tuft' && k !== 'sunfl') dpool[k].count = 0; pineFar.count = oakFar.count = 0;
    for (let j = Math.floor((z + 36) / CM); j >= Math.floor((z - 165) / CM); j--) { const R = rows.get(j); if (R) for (const it of R) { const far = Math.abs(it.x) > 84 || it.z < z - 110; const m = it.gone ? dpool.rubble : far && it.k === 'pine' ? pineFar : far && it.k === 'oak' ? oakFar : dpool[it.k]; it.m = m; it.i = m.count; if (m.count < m.instanceMatrix.count) m.setMatrixAt(m.count++, matOf(it, m4)); else it.i = -1; } }
    for (const k in dpool) if (k !== 'tuft' && k !== 'sunfl') dpool[k].instanceMatrix.needsUpdate = true; pineFar.instanceMatrix.needsUpdate = oakFar.instanceMatrix.needsUpdate = true;
  }
}
function updGrass(x, z) {
  const S = 2.7, kx = Math.round(x / 6), kz = Math.round(z / 6), key = kx * 9973 + kz; if (key === tufKey) return; tufKey = key; const t = dpool.tuft, f = dpool.sunfl; t.count = f.count = 0; const L = G.loc;
  for (let j = Math.floor((kz * 6 - 62) / S); j <= (kz * 6 + 12) / S; j++) for (let i = Math.floor((kx * 6 - 44) / S); i <= (kx * 6 + 44) / S; i++) {
    const q = h2(i, j), X = (i + h2(i, j + 5e3)) * S, Z = (j + h2(i + 5e3, j)) * S; if (Math.abs(X - roadW(Z)) < 6.6 || Math.abs(X) > 90) continue; const ty = cellType(Math.floor(X / CM), Math.floor(Z / CM), L);
    if (ty === 3 && q < .8) { if (crushed(X, Z)) continue; put(f, m4.compose(v1.set(X, H(X, Z) - .05, Z), qt.setFromEuler(eu.set(0, q * 9, 0)), v2.setScalar(.85 + q * .4))); }
    else if (ty === 0 && q < .72) put(t, m4.compose(v1.set(X, H(X, Z) - .06, Z), qt.setFromEuler(eu.set(0, q * 9, 0)), v2.set(1.2 + q, .8 + h2(i, j + 9e3) * .8, 1.2 + q)));
  }
  t.instanceMatrix.needsUpdate = f.instanceMatrix.needsUpdate = true;
}
const crush = new Map(); const crushed = (x, z) => crush.has(Math.floor(x / 2) * 7919 + Math.floor(z / 2));
function crushAt(x, z) { const L = G.loc; if (cellType(Math.floor(x / CM), Math.floor(z / CM), L) !== 3) return; let nw = false; for (const [a, b] of [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]]) { const k = Math.floor((x + a) / 2) * 7919 + Math.floor((z + b) / 2); if (!crush.has(k)) { crush.set(k, 1); nw = true; } } if (nw) tufKey = null; }
function near(x, z, r, f) { for (let j = Math.floor((z - r) / CM); j <= Math.floor((z + r) / CM); j++) { const R = rows.get(j); if (R) for (const it of R) if (!it.st) { const d = Math.hypot(it.x - x, it.z - z); if (d < r + RAD[it.k]) f(it, d); } } }
function knock(it, dir, slow) {
  it.fa = dir; it.t = 0; const w = it.k; it.st = w === 'bush' || w === 'fence' || w === 'bale' ? 2 : w === 'hut' || w === 'ruin' || w === 'block' ? 3 : 1; falling.push(it);
  if (it.st === 3) { const n = w === 'block' ? 16 : 8, R = w === 'block' ? 7 : 3; for (let i = 0; i < n; i++) soft.add({ x: it.x + rnd(-R, R), y: it.y + rnd(.5, w === 'block' ? 6 : 3), z: it.z + rnd(-R, R), vx: rnd(-3, 3), vy: rnd(.5, 2), vz: rnd(-3, 3), r: rnd(1.8, 3.2), l: rnd(1.4, 2.6), c: [.72, .66, .56], a: .6 }); for (let i = 0; i < 8; i++) chunk(it.x + rnd(-2, 2), it.y + 2, it.z + rnd(-2, 2), [.62, .5, .4], 5); return 'house'; }
  if (it.st === 1) for (let i = 0; i < 5; i++) chunk(it.x, it.y + rnd(1, 3), it.z, it.k === 'pine' ? [.3, .42, .24] : [.7, .5, .22], 3);
  return it.st === 1 ? 'tree' : '';
}
function chunk(x, y, z, c, p = 7) { hard.add({ x, y, z, vx: rnd(-p, p), vy: rnd(p * .5, p * 1.3), vz: rnd(-p, p), g: 16, fl: H(x, z) + .1, dr: .3, r: rnd(.1, .28), r0: .2, l: rnd(.8, 1.6), c, gl: 0 }); }
function blastDecor(x, z, r) { near(x, z, r, (it, d) => { if (it.k === 'block') return; if (it.k === 'pole' && d > r * .7) return; knock(it, Math.atan2(it.x - x, it.z - z)); }); }
function updFall(dt) {
  if (!falling.length) return; const touched = new Set();
  for (const it of falling) { it.t = Math.min(1, it.t + dt * (it.st === 1 ? 1.5 : it.st === 3 ? 1.3 : 4)); if (it.t >= 1 && it.st === 3 && !it.gone) { it.gone = 1; it.st = 9; it.s = it.k === 'block' ? 2.2 : 1; decKey = null; } if (it.i >= 0 && it.m && !it.gone) { it.m.setMatrixAt(it.i, matOf(it, m4)); touched.add(it.m); } }
  for (const m of touched) m.instanceMatrix.needsUpdate = true; falling = falling.filter(i => i.t < 1);
}

/* ---------- лінія оборони, межа, знаки ---------- */
let lineG = null, wireP = null; const wireSeg = model([...Array(5)].map((_, i) => [new T3.TorusGeometry(.62, .035, 3, 9), 0x9a9c93, TR(-1.6 + i * .8, .62, 0, 0, .9 + (i % 2) * 1.2)]).concat([[Cyl(.05, .06, 1.5, 5), 0x4d4438, TR(-2, .7, 0)], [Cyl(.05, .06, 1.5, 5), 0x4d4438, TR(0, .7, .5, .4)]]));
const wires = pool(wireSeg, M, 46);
const trenchG = model([[Box(17, .1, 2.4), 0x2c2218, TR(0, .02, 0)], ...[...Array(18)].flatMap((_, i) => [[Ball(1, 1), i % 2 ? 0x7d6646 : 0x8c7350, TR(-8.5 + i, .05, 1.75, 0, i, 0, .95, .62 + h2(i, 1) * .22, .85), .12], [Ball(1, 1), i % 2 ? 0x74603f : 0x86704c, TR(-8.5 + i, 0, -1.7, 0, i, 0, .95, .5 + h2(i, 2) * .2, .8), .12]]), ...[...Array(17)].map((_, i) => [Box(.92, .3, .46), 0xb39d6c, TR(-8 + i, .74 + h2(i, 3) * .08, 1.35, 0, h2(i, 4) * .3 - .15), .14]), ...[...Array(12)].map((_, i) => [Cyl(.09, .1, 1, 5), 0x5a4735, TR(-7.7 + i * 1.4, .35, .98)])]);
const trenches = pool(trenchG, M, 10);
function textBoard(t, w, h, bg, fg, brd) { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); x.fillStyle = brd || fg; x.fillRect(0, 0, 512, c.height); x.fillStyle = bg; x.fillRect(12, 12, 488, c.height - 24); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = c.height * .62; x.font = `800 ${s}px "Oswald","Arial Narrow",Arial,sans-serif`; while (x.measureText(t).width > 440) { s -= 4; x.font = `800 ${s}px "Oswald","Arial Narrow",Arial,sans-serif`; } x.fillText(t, 256, c.height * .53); const T = new T3.CanvasTexture(c); T.anisotropy = 4; const m = new T3.Mesh(new T3.PlaneGeometry(w, h), wmat({ map: T, vertexColors: false, flatShading: false, emissive: 0x595959, emissiveMap: T }, '', '', 'sign')); m.castShadow = true; return m; }
let signs = null;
function buildSigns(L) {
  if (signs) scene.remove(signs); signs = new T3.Group();
  const post = (x, z, h) => { const m = new T3.Mesh(model([[Cyl(.09, .1, h, 6), 0x8a8d84, TR(0, h / 2, 0)]]), M); m.position.set(x, H(x, z), z); m.castShadow = true; signs.add(m); return m; };
  const z = -L * LEN * K - 17, x = roadW(z) + 8.2, y = H(x, z); post(x - 1.6, z, 3.2); post(x + 1.6, z, 3); const b = textBoard(LOCS[L].n.toUpperCase(), 4.6, 1.25, '#fbfbf5', '#15171a'); b.position.set(x, y + 2.7, z + .34); b.rotation.set(0, -.12, .05); signs.add(b);
  const gz = -(L + 1) * LEN * K, gx = roadW(gz); for (const s of [-1, 1]) post(gx + s * 8, gz, 7.4); const g = textBoard(LOCS[L + 1].n.toUpperCase(), 11, 2, '#1f5c96', '#ffffff'); g.position.set(gx, H(gx, gz) + 6.6, gz + .3); signs.add(g);
  const bm = new T3.Mesh(model([[Box(16.4, .3, .3), 0x8a8d84]]), M); bm.position.set(gx, H(gx, gz) + 7.7, gz); signs.add(bm);
  for (let i = -8; i <= 8; i++) if (i) { const X = gx + i * 9, m = new T3.Mesh(model([...Array(5)].map((_, q) => [Cyl(.13, .13, .4, 7), q % 2 ? 0xf2c94c : 0x2b6fc0, TR(0, .2 + q * .4, 0)])), M); if (Math.abs(X) > 82) continue; m.position.set(X, H(X, gz), gz); m.castShadow = true; signs.add(m); }
  scene.add(signs);
}
function syncLine() {
  let t = 0; wires.count = 0; trenches.count = 0;
  for (const o of G.lineObjs) if (o.k === 'trench') { const x = o.x * K, z = o.y * K; put(trenches, m4.compose(v1.set(x, H(x, z), z), qt.identity(), v2.setScalar(1))); }
    else { const z = o.y * K; for (let i = 0; i < 41; i++) { const x = -82 + i * 4.1; if (G.lineBroken && Math.abs(x - roadW(z)) < 11) continue; put(wires, m4.compose(v1.set(x, H(x, z) - .05, z), qt.setFromEuler(eu.set(0, (h2(i, 4) - .5) * .2, 0)), v2.setScalar(1))); } }
  wires.instanceMatrix.needsUpdate = trenches.instanceMatrix.needsUpdate = true;
}
function buildWorld(L) { L = Math.min(L, LOOK.length - 1); buildCells(L); groundU.uRoad.value.fromArray(rgb(LOOK[L].road)); groundU.uGate.value = -(L + 1) * LEN * K + 42; buildDecor(L); crush.clear(); for (const s of strips) s.c = null; buildSigns(L); }

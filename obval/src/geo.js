// Форми деталей і спільний матеріал: деревина, глина, камінь, мідь, кристал. Фаски, волокна, тріщини малює шейдер.
import * as T from 'three';
export const TAU = Math.PI * 2;
export const MAT = { wood: 0, clay: 1, stone: 2, metal: 3, crystal: 4, cloth: 5, lamp: 6, thatch: 7 };
export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- збирач трикутників: плоскі грані, поправка фаски, ознаки ---------- */
class Tri {
  constructor() { this.p = []; this.n = []; this.b = []; this.x = []; }
  // v: [x,y,z, bx,by,bz]
  tri(a, b, c, nrm, x = [0, 1, 0, 0]) {
    if (!nrm) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; nrm = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; }
    const l = Math.hypot(...nrm) || 1;
    for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.b.push(q[3] || 0, q[4] || 0, q[5] || 0); this.n.push(nrm[0] / l, nrm[1] / l, nrm[2] / l); this.x.push(...x); }
  }
  quad(a, b, c, d, n, x) { this.tri(a, b, c, n, x); this.tri(a, c, d, n, x); }
  geo() {
    const g = new T.BufferGeometry(); const f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k));
    f('position', this.p, 3); f('normal', this.n, 3); f('aB', this.b, 3); f('aX', this.x, 4); return g;
  }
}
// ознаки вершини aX: [нерівність кутів, відтінок, світіння, хвиля]
function boxGeo(jit) {
  const t = new Tri(), x = [jit, 1, 0, 0], e = [jit, 1.22, 0, 0], h = .5;
  const V = (s, ax) => [s[0] * h, s[1] * h, s[2] * h, ...[0, 1, 2].map(i => i === ax ? 0 : -s[i])];
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
    const b = (a + 1) % 3, c = (a + 2) % 3, mk = (u, v) => { const q = [0, 0, 0]; q[a] = s; q[b] = u; q[c] = v; return V(q, a); }, n = [0, 0, 0]; n[a] = s;
    const q = [mk(-1, -1), mk(1, -1), mk(1, 1), mk(-1, 1)]; if (s < 0) q.reverse(); t.quad(...q, n, x);
    // ребро між гранями a і b
    for (const u of [-1, 1]) {
      const m = (v, ax) => { const w = [0, 0, 0]; w[a] = s; w[b] = u; w[c] = v; return V(w, ax); }, nn = [0, 0, 0]; nn[a] = s; nn[b] = u;
      const r = [m(-1, a), m(-1, b), m(1, b), m(1, a)]; if (s * u < 0) r.reverse(); t.quad(...r, nn, e);
    }
  }
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) { const s = [a, b, c], r = [V(s, 0), V(s, 1), V(s, 2)]; if (a * b * c < 0) r.reverse(); t.tri(...r, s, e); }
  return t.geo();
}
// тіло обертання: профіль [радіус, y, відтінок]
function lathe(prof, n, { smooth = false, off = 0, wob = 0, seed = 3 } = {}) {
  const t = new Tri(), R = rng(seed), w = Array.from({ length: n }, () => 1 + (R() - .5) * wob);
  const at = (j, i) => { const f = (i + off) / n * TAU, r = prof[j][0] * w[i % n]; return [Math.sin(f) * r, prof[j][1], Math.cos(f) * r]; };
  for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n; i++) {
    const a = at(j, i), b = at(j, i + 1), c = at(j + 1, i + 1), d = at(j + 1, i), x = [0, prof[j][2] ?? 1, prof[j][3] || 0, 0];
    if (prof[j][0] > 1e-4) t.tri(a, b, c, null, x); if (prof[j + 1][0] > 1e-4) t.tri(a, c, d, null, x);
  }
  return t.geo();
}
function rock(seed, k = .24, d = 1) {
  const g = new T.IcosahedronGeometry(.5, d), p = g.attributes.position, R = rng(seed), m = {}, t = new Tri(), v = [];
  for (let i = 0; i < p.count; i++) { const key = [p.getX(i), p.getY(i), p.getZ(i)].map(q => q.toFixed(2)).join(); const s = m[key] ||= 1 - R() * k; v.push([p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s]); }
  for (let i = 0; i < v.length; i += 3) t.tri(v[i], v[i + 1], v[i + 2]);
  return t.geo();
}
function flagGeo() {
  const t = new Tri(), n = 7;
  for (let i = 0; i < n; i++) { const a = i / n - .5, b = (i + 1) / n - .5, x = [0, 1, 0, 1]; for (const s of [1, -1]) { const q = [[a, -.5, 0], [b, -.5, 0], [b, .5, 0], [a, .5, 0]]; if (s < 0) q.reverse(); t.quad(...q, [0, 0, s], x); } }
  return t.geo();
}
export const GEO = {
  box: () => boxGeo(.016), block: () => boxGeo(.05),
  log: () => lathe([[0, -.5, 1.45], [.44, -.5, 1.3], [.5, -.485], [.5, .485], [.44, .5, 1.3], [0, .5]].map((q, i) => i === 3 ? [.5, .485, 1.3] : q), 10, { wob: .07 }),
  stake: () => lathe([[0, -.5, 1.3], [.5, -.5], [.48, .34, 1.45], [0, .5]], 9, { wob: .08 }),
  barrel: () => lathe([[0, -.5, .8], [.4, -.5], [.47, -.27, .45], [.49, -.2], [.5, 0], [.49, .2, .45], [.47, .27], [.4, .5, .55], [.36, .5, .55], [.35, .46, 1.15], [0, .46]], 12),
  keg: () => lathe([[0, -.5, .3], [.42, -.5, .3], [.47, -.34, .5], [.48, -.3, 1.5, 1], [.49, -.18, 1.5, 1], [.5, -.15, .55], [.5, .12, .5], [.49, .15, 1.5, 1], [.48, .27, 1.5, 1], [.46, .31, .45], [.4, .42, .3], [.12, .42, .3], [.1, .5, 2.2, 1], [0, .5]], 12),
  jar: () => lathe([[0, -.5, .8], [.26, -.5], [.43, -.26], [.5, .0, 1.18], [.46, .16, .8], [.36, .27], [.23, .36], [.25, .46, 1.2], [.29, .5, .5], [.19, .46, .3], [0, .3]], 13),
  cone: () => lathe([[0, -.5, .7], [.5, -.5], [.48, -.42], [.02, .5], [0, .5]], 10, { wob: .03 }),
  dome: () => lathe([[0, -.5, .8], [.5, -.5], [.49, -.2], [.43, .12], [.31, .35], [.15, .47], [0, .5]], 14),
  drum: () => lathe([[0, -.5, .8], [.5, -.5, 1.2], [.5, -.4, .7], [.47, -.38], [.47, .38, .7], [.5, .4, 1.2], [.5, .5, 1.1], [0, .5]], 18),
  hex: () => lathe([[0, -.5, .85], [.54, -.5], [.577, -.42], [.577, .4, 1.2], [.53, .5], [0, .5]], 6, { off: .5 }),
  crystal: () => lathe([[0, -.5, .8], [.3, -.44, .8], [.5, .1, 1.1], [.36, .3, 1.35], [0, .5]], 6, { wob: .22 }),
  stone: () => rock(5),
  ball: () => lathe([[0, -.5, .8], [.19, -.462, .9], [.354, -.354], [.462, -.19], [.497, -.07, .55], [.497, .07, .55], [.462, .19], [.354, .354], [.19, .462, 1.15], [.09, .5, 1.3], [0, .5]], 14),
  lamp: () => lathe([[0, -.5, .25], [.42, -.5, .25], [.42, -.4, .25], [.34, -.38, 1.5, 1], [.4, .1, 1.5, 1], [.34, .24, .25], [.5, .26, .25], [.12, .46, .25], [.1, .5, .25], [0, .5]], 8),
  flag: flagGeo,
  shard: () => rock(11, .45, 0),
  splint: () => { const t = new Tri(), a = [-.5, -.42, -.4], b = [.5, -.5, -.3], c = [.35, -.3, .5], d = [-.4, .5, .1], e = [.3, .42, -.05]; t.tri(a, c, b); t.tri(a, b, e); t.tri(a, e, d); t.tri(b, c, e); t.tri(c, a, d); t.tri(c, d, e); return t.geo(); }
};

/* ---------- текстура подробиць: волокна, крапління, тріщини, шум ---------- */
export function detailTexture(S = 256) {
  const R = rng(77), px = new Uint8Array(S * S * 4), per = (n) => { const g = Float32Array.from({ length: n * n }, () => R()); return (x, y) => { x *= n; y *= n; const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const q = (a, b) => g[((b % n) + n) % n * n + ((a % n) + n) % n]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v; }; };
  const n4 = per(4), n8 = per(8), n16 = per(16), n32 = per(32), n64 = per(64), n128 = per(128), C = 5, pts = Array.from({ length: C * C }, () => [R(), R()]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S, o = (y * S + x) * 4;
    const warp = n4(u, v) * .09, gr = .55 * n64(u * .125, v + warp) + .3 * n128(u * .125 + .3, v + warp) + .25 * n16(u * .25, v + warp); // волокна вздовж u
    const st = .4 * n8(u, v) + .3 * n32(u, v) + .35 * n128(u, v);
    let d1 = 9, d2 = 9; const cu = u * C + (n16(u, v) - .5) * .42, cv = v * C + (n16(v, u) - .5) * .42, ci = Math.floor(cu), cj = Math.floor(cv);
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = pts[((cj + j + C) % C) * C + (ci + i + C) % C], d = Math.hypot(ci + i + q[0] - cu, cj + j + q[1] - cv); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    px[o] = gr / 1.1 * 255; px[o + 1] = st / 1.05 * 255; px[o + 2] = Math.min(1, (d2 - d1) * 1.6) * 255; px[o + 3] = (.6 * n4(u + .2, v) + .4 * n8(v, u)) * 255;
  }
  const t = new T.DataTexture(px, S, S, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/* ---------- матеріал ---------- */
export const U = { uTime: { value: 0 }, uDet: { value: null }, uSkyT: { value: new T.Color() }, uSkyH: { value: new T.Color() }, uGrd: { value: new T.Color() }, uSunV: { value: new T.Vector3() }, uSunC: { value: new T.Color() }, uPulse: { value: 0 }, uHot: { value: new T.Color(0xffa030) }, uGlow: { value: 1 }, uWind: { value: 1 }, uPaint: { value: new T.Vector4(0, 0, 0, 0) }, uGilt: { value: 0 } };
// спільний хвіст: мідний полиск, кристал, світіння
const SHINE = `
vec3 oVd = normalize(vViewPosition); float oNv = saturate(dot(normal, oVd));
vec3 oRf = reflect(-oVd, normal); vec3 oRw = (vec4(oRf, 0.) * viewMatrix).xyz;
vec3 oEnv = mix(uGrd, mix(uSkyH, uSkyT, saturate(oRw.y * 1.3)), smoothstep(-.25, .15, oRw.y));
float oSp = pow(saturate(dot(oRf, uSunV)), 26.);`;
export function pieceMaterial() {
  const m = new T.MeshLambertMaterial({ color: 0xffffff });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 aB; attribute vec4 aX; attribute vec4 iA; uniform float uTime; varying vec4 vA; varying vec4 vX; varying vec2 vQ; varying float vAo;
vec3 oH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`)
      .replace('#include <begin_vertex>', `
vec3 oS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)) + 1e-4;
vec3 transformed = position + aB * min(vec3(.028), oS * .22) / oS;
transformed += (oH(sign(position) * 17.3 + iA.z * 91.7 + 40.) - .5) * aX.x * step(.05, min(oS.x, min(oS.y, oS.z))) / oS;
transformed.z += aX.w * sin(position.x * 7. - uTime * 6. + iA.z * 9.) * (position.x + .5) * .09 / oS.z;
vec3 oL = position * oS, oN = abs(normal); vec2 q; float lx = step(oS.y, oS.x) * step(oS.z, oS.x), ly = step(oS.x, oS.y) * step(oS.z, oS.y);
if (oN.y > oN.x && oN.y > oN.z) q = lx > .5 ? oL.xz : oL.zx; else if (oN.x > oN.z) q = ly > .5 ? oL.yz : oL.zy; else q = lx > .5 ? oL.xy : (ly > .5 ? oL.yx : oL.xy);
vQ = q + iA.z * vec2(7.31, 3.17); vA = iA; vX = aX;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
vAo = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D uDet; uniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC, uHot; uniform float uPulse, uTime, uGlow; varying vec4 vA; varying vec4 vX; varying vec2 vQ; varying float vAo;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float M = vA.w; vec4 dt = texture2D(uDet, vQ * .62); vec4 dc = vA.x > .005 ? texture2D(uDet, vQ * .85 + .37) : vec4(1.);
float wood = step(M, .5) + step(6.5, M), stn = step(.5, M) * step(M, 2.5), cry = step(3.5, M) * step(M, 4.5), met = step(2.5, M) * step(M, 3.5);
float k = mix(1., mix(.62, 1.3, dt.r), wood) * mix(1., mix(.74, 1.24, dt.g), stn) * mix(1., mix(.86, 1.12, dt.a), met);
diffuseColor.rgb *= k * vX.y * mix(.86, 1.1, dt.a);
diffuseColor.rgb *= mix(.68, 1., smoothstep(-.02, .45, vAo));
float dm = vA.x, zone = smoothstep(1.02 - dm, 1.22 - dm, dc.a + .25), cr = (1. - smoothstep(.03 + .05 * dm, .07 + .14 * dm, dc.b)) * zone * step(.01, dm);
diffuseColor.rgb *= mix(1., .9, dm * (1. - cry));
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * .24, vec3(1.), cry * .75), cr);`)
      .replace('#include <opaque_fragment>', SHINE + `
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .42 + base * oEnv * 1.25 + uSunC * oSp * (.55 + base) * .8, met);
outgoingLight = mix(outgoingLight, outgoingLight * .5 + base * (.2 + .5 * uGlow) + oEnv * pow(1. - oNv, 2.2) * .8 + uSunC * oSp * .7, cry);
outgoingLight += oEnv * pow(1. - oNv, 4.) * .16 * (1. - cry - met);
outgoingLight = mix(outgoingLight, base * (1.5 + .25 * sin(uTime * 3. + vA.z * 40.)) * mix(1., 2., uGlow), vX.z * step(5.5, M));
outgoingLight += uHot * vA.y * (.16 + .3 * uPulse) * (.6 + .9 * pow(1. - oNv, 1.5)) + base * uHot * vA.y * .4;
#include <opaque_fragment>`);
  };
  return m;
}
// тінь для деталей рахується з тією ж фаскою, тому окремого матеріалу не потрібно: різниця менша за піксель

// матеріал моделей (арсенал, рослини): колір у вершинах, aM = [мідь, світіння, вітер]
// matte: без полиску й віддзеркалень, для землі та рослин
export function modelMaterial(wind, paint, matte) {
  const m = new T.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aM; varying vec3 vM; uniform float uTime, uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
vM = aM;` + (wind ? `
vec3 oO = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.)).xyz; float oW = sin(uTime * 1.7 + oO.x * .7 + oO.z * .5) + .5 * sin(uTime * 3.1 + oO.x * 1.9);
transformed.x += oW * aM.z * .05 * uWind; transformed.z += oW * aM.z * .025 * uWind;` : ''));
    if (paint) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uPaint; uniform float uGilt, uTime;').replace('#include <color_fragment>', `#include <color_fragment>
float pl = dot(diffuseColor.rgb, vec3(.3, .55, .15)); vec3 pc = uGilt > 1.5 ? .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + uTime * .12 - vViewPosition.y * .35)) : uPaint.rgb;
diffuseColor.rgb = mix(diffuseColor.rgb, pc * (.25 + pl * 1.7), uPaint.a * (1. - vM.y));`);
    if (matte) { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSkyH;').replace('#include <opaque_fragment>', 'outgoingLight += uSkyH * .045;\n#include <opaque_fragment>'); return; }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSkyT, uSkyH, uGrd, uSunV, uSunC; varying vec3 vM;').replace('#include <opaque_fragment>', SHINE + `
vec3 base = diffuseColor.rgb;
outgoingLight = mix(outgoingLight, outgoingLight * .6 + (base + .05) * oEnv * 1.35 + uSunC * oSp * (.5 + base) * .9, ${paint ? 'max(vM.x, uPaint.a * min(uGilt, 1.) * .8)' : 'vM.x'});
outgoingLight += oEnv * pow(1. - oNv, 4.) * .14 * (1. - vM.x);
outgoingLight = mix(outgoingLight, base * 1.7, vM.y);
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'model' + (wind ? 1 : 0) + (paint ? 1 : 0) + (matte ? 1 : 0);
  return m;
}

/* ---------- збирач моделей: усе в одну сітку з кольором у вершинах ---------- */
const V3 = (a) => new T.Vector3(a[0], a[1], a[2]), UP = new T.Vector3(0, 1, 0);
export class Builder {
  constructor(seed = 1) { this.p = []; this.n = []; this.c = []; this.m = []; this.R = rng(seed); this.M = new T.Matrix4(); }
  put(g, mat, color, o = {}) {
    if (g.index) g = g.toNonIndexed();
    const { metal = 0, glow = 0, wind = null, flat = false, vary = .06, tint = null } = o; if (flat) { g = g.clone(); g.computeVertexNormals(); }
    const P = g.attributes.position, N = g.attributes.normal, nm = new T.Matrix3().getNormalMatrix(mat), v = new T.Vector3(), w = new T.Vector3(), col = new T.Color(color), q = new T.Color(), flip = mat.determinant() < 0;
    for (let i = 0; i < P.count; i += 3) {
      const f = 1 + (this.R() - .5) * vary * 2;
      for (const j of flip ? [0, 2, 1] : [0, 1, 2]) {
        v.fromBufferAttribute(P, i + j); const ly = v.y; v.applyMatrix4(mat); w.fromBufferAttribute(N, i + j).applyMatrix3(nm).normalize();
        this.p.push(v.x, v.y, v.z); this.n.push(w.x, w.y, w.z); q.copy(col).multiplyScalar(f * (tint ? tint(ly) : 1)); this.c.push(q.r, q.g, q.b); this.m.push(metal, glow, wind ? wind(v) : 0);
      }
    }
    return this;
  }
  at(p, s = [1, 1, 1], r = [0, 0, 0]) { return new T.Matrix4().compose(V3(p), new T.Quaternion().setFromEuler(new T.Euler(...r)), V3(s)); }
  box(p, s, c, o = {}) { const b = Math.min(.022, Math.min(...s) * .25); return this.put(bevel(s, b), this.at(p, [1, 1, 1], o.r || [0, 0, 0]), c, o); }
  ball(p, s, c, o = {}) { return this.put(new T.SphereGeometry(.5, o.n || 16, o.k || 10), this.at(p, Array.isArray(s) ? s : [s, s, s], o.r || [0, 0, 0]), c, o); }
  rock(p, s, c, o = {}) { return this.put(new T.IcosahedronGeometry(.5, o.d ?? 1), this.at(p, Array.isArray(s) ? s : [s, s, s], o.r || [0, 0, 0]), c, { flat: true, vary: .1, ...o }); }
  // циліндр або конус між двома точками
  rod(a, b, r0, c, o = {}) {
    const A = V3(a), B = V3(b), d = B.clone().sub(A), l = d.length(), r1 = o.top ?? r0, g = new T.CylinderGeometry(r1, r0, l, o.n || 12, 1, false);
    return this.put(g, new T.Matrix4().compose(A.add(B).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(UP, d.normalize()), new T.Vector3(1, 1, 1)), c, o);
  }
  beam(a, b, w, c, o = {}) { const A = V3(a), B = V3(b), d = B.clone().sub(A), l = d.length(); return this.put(bevel([w, l, o.d || w], Math.min(.018, w * .2)), new T.Matrix4().compose(A.add(B).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(UP, d.normalize()), new T.Vector3(1, 1, 1)), c, o); }
  ring(p, r, th, c, o = {}) { return this.put(new T.TorusGeometry(r, th, o.k || 8, o.n || 26), this.at(p, o.s || [1, 1, 1], o.r || [Math.PI / 2, 0, 0]), c, o); }
  turn(p, prof, c, o = {}) { return this.put(new T.LatheGeometry(prof.map(q => new T.Vector2(q[0], q[1])), o.n || 18), this.at(p, o.s || [1, 1, 1], o.r || [0, 0, 0]), c, o); }
  wheel(p, r, c, dark, o = {}) {
    this.ring(p, r, o.w || .045, dark, { r: [0, Math.PI / 2, 0], s: [1, 1, 1.5], metal: o.metal || 0 });
    this.ring(p, r + (o.w || .045) * .7, .018, 0x6f7a7c, { r: [0, Math.PI / 2, 0], s: [1, 1, 3.6], metal: 1, k: 5 });
    for (let j = 0; j < 10; j++) { const f = j / 10 * TAU; this.rod([p[0], p[1], p[2]], [p[0], p[1] + Math.cos(f) * r, p[2] + Math.sin(f) * r], .024, c, { n: 6, top: .019 }); }
    this.rod([p[0] - .085, p[1], p[2]], [p[0] + .085, p[1], p[2]], .062, 0x8c9896, { metal: 1 });
  }
  geo() { const g = new T.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k)); f('position', this.p, 3); f('normal', this.n, 3); f('color', this.c, 3); f('aM', this.m, 3); return g; }
}
const bevCache = {};
function bevel(s, b) {
  const key = s.map(v => v.toFixed(3)).join() + b.toFixed(3); if (bevCache[key]) return bevCache[key];
  const g = boxGeo(0), P = g.attributes.position, B = g.attributes.aB;
  for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) * s[0] + B.getX(i) * b, P.getY(i) * s[1] + B.getY(i) * b, P.getZ(i) * s[2] + B.getZ(i) * b);
  return bevCache[key] = g;
}

'use strict';
/* Рушій малювання: світло, небо, матеріали, збирання low-poly моделей, вибухи, дим, вогні, траси.
   Основа взята з гри «Дев'ять порогів». Світ: x праворуч, y вгору, «вперед» це -z; 1 метр = 8 одиниць правил. */
const T3 = window.THREE, K = 1 / 8, PI = Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const sst = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const h2 = (x, y = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function vn(x, y = 0) {
  const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v);
}
const rgb = h => typeof h === 'string' ? hexs(h) : [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const hexs = s => { s = s.slice(1); if (s.length === 3) s = s.replace(/./g, '$&$&'); return rgb(parseInt(s, 16)); };
const mixc = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const V3 = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z);

/* ---------- рендерер ---------- */
const LITE = touchMode; // телефон: дешевші шейдери з тим самим виглядом
const canvas = $('view'); let ren = null;
try { ren = new T3.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { $('fatal').hidden = false; throw e; }
ren.outputEncoding = T3.LinearEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T3.PCFShadowMap; ren.autoClear = false;
/* на телефоні тінь читає карту 4 рази замість 17: край так само м'який, а піксель удвічі-втричі дешевший */
if (touchMode) T3.ShaderChunk.shadowmap_pars_fragment = T3.ShaderChunk.shadowmap_pars_fragment.replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;\s*float dx0[\s\S]*?\( 1\.0 \/ 17\.0 \);/, `
 vec2 ts=vec2(1.)/shadowMapSize, sq=shadowCoord.xy*shadowMapSize-.5, sf=fract(sq), sb=(floor(sq)+.5)*ts;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(ts.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,ts.y),shadowCoord.z),texture2DCompare(shadowMap,sb+ts,shadowCoord.z),sf.x),sf.y);`);
const scene = new T3.Scene(), eye = new T3.PerspectiveCamera(50, 1, .4, 700);
const calmMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const U = { uT: { value: 0 }, uTop: { value: V3() }, uHor: { value: V3() }, uGlow: { value: V3() }, uSun: { value: V3(0, 1, 0) }, uFogD: { value: .006 }, uCam: { value: V3() }, uAmb: { value: V3() }, uLight: { value: V3() }, uN: { value: null }, uPx: { value: 800 }, uCells: { value: null }, uCloud: { value: .4 }, uSnow: { value: 0 }, uHeadP: { value: V3() }, uHeadD: { value: V3(0, 0, -1) }, uHeadI: { value: 0 } };

/* безшовний шум: r дрібний, g середній, b хмарний */
{
  const N = 256, d = new Uint8Array(N * N * 4);
  const pn = (x, y, f, sd) => { const X = x / N * f, Y = y / N * f, i = Math.floor(X), j = Math.floor(Y); let u = X - i, v = Y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const g = (a, b) => h2(a % f + sd * 91, b % f + sd * 17); return lerp(lerp(g(i, j), g(i + 1, j), u), lerp(g(i, j + 1), g(i + 1, j + 1), u), v); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4;
    d[k] = (pn(x, y, 64, 1) * .5 + pn(x, y, 128, 2) * .5) * 255; d[k + 1] = (pn(x, y, 14, 3) * .6 + pn(x, y, 31, 4) * .4) * 255; d[k + 2] = (pn(x, y, 5, 5) * .5 + pn(x, y, 11, 6) * .28 + pn(x, y, 23, 7) * .15 + pn(x, y, 47, 8) * .07) * 255; d[k + 3] = 255;
  }
  const t = new T3.DataTexture(d, N, N, T3.RGBAFormat); t.wrapS = t.wrapT = T3.RepeatWrapping; t.magFilter = T3.LinearFilter; t.minFilter = T3.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uN.value = t;
}
const SKY = `
uniform vec3 uTop,uHor,uGlow,uSun; uniform float uFogD;
vec3 skyc(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uTop,1.-exp(-h*3.)); float a=max(dot(d,uSun),0.);
 return c+uGlow*(pow(a,4.)*.2+pow(a,30.)*.3)*(1.-.5*h); }
float fogf(float d){ float q=d*uFogD; return 1.-exp(-q*q); }`;

/* ---------- небо ---------- */
{
  const m = new T3.Mesh(new T3.SphereGeometry(500, 24, 12), new T3.ShaderMaterial({
    uniforms: U, side: T3.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }`,
    fragmentShader: `${SKY} uniform sampler2D uN; uniform float uT,uCloud; varying vec3 vD;
void main(){ vec3 d=normalize(vD); vec3 c=skyc(d); float a=max(dot(d,uSun),0.); c+=uGlow*(smoothstep(.9990,.9996,a)*.9+pow(a,350.)*.5);
 if(d.y>.01){ vec2 p=d.xz/(d.y+.14); float n=texture2D(uN,p*.05+uT*.0006).b*.65+texture2D(uN,p*.13-uT*.0009).b*.35; float k=smoothstep(.62-uCloud*.22,.74,n)*smoothstep(.01,.16,d.y); vec3 cl=mix(uHor*1.05,uGlow*.5+uHor*.6,pow(a,3.)*.7); c=mix(c,cl,k*.75); }
 gl_FragColor=vec4(c,1.); }`
  })); m.frustumCulled = false; m.renderOrder = .6; scene.add(m); // небо після предметів: малюється лише там, де його видно
}

/* ---------- світло ---------- */
const hemi = new T3.HemisphereLight(0xffffff, 0x888888, 1), sun = new T3.DirectionalLight(0xffffff, 1), lamp = new T3.PointLight(0xffb45e, 0, 34, 1.4);
sun.castShadow = true; sun.shadow.mapSize.set(touchMode ? 1024 : 2048, touchMode ? 1024 : 2048);
{ const c = sun.shadow.camera; c.left = c.bottom = -46; c.right = c.top = 46; c.near = 1; c.far = 240; } sun.shadow.bias = -.0012; sun.shadow.normalBias = .12;
scene.add(hemi, sun, sun.target, lamp);
let lampT = 0; function lampAt(x, y, z, p) { if (p < lamp.intensity * .6) return; lamp.position.set(x, y, z); lamp.intensity = p; }

/* матеріал світу: ламберт + серпанок у колір неба */
function wmat(opt = {}, vert = '', frag = '', key = '') {
  const m = new T3.MeshLambertMaterial(Object.assign({ vertexColors: true, flatShading: true }, opt));
  const fogX = key === 'big' ? 'fogf(ds*mix(1.,.4,smoothstep(8.,34.,vWp.y)))' : key === 'sky' ? '.5+.45*smoothstep(75.,-5.,vWp.y)' : 'fogf(ds)';
  // на телефоні дерева біля камери стискаються у вершинному шейдері: без discard відеочип не малює те, що закрите
  if (LITE && key !== 'ground' && key !== 'cut') vert += `
 #ifdef USE_INSTANCING
 if(length(instanceMatrix[3].xz-cameraPosition.xz)<9.) transformed*=smoothstep(4.,9.,length(instanceMatrix[3].xz-cameraPosition.xz));
 #endif`;
  m.onBeforeCompile = sh => {
    for (const k of ['uTop', 'uHor', 'uGlow', 'uSun', 'uFogD', 'uT', 'uCam', 'uN', 'uCells', 'uSnow', 'uHeadP', 'uHeadD', 'uHeadI']) sh.uniforms[k] = U[k];
    sh.vertexShader = 'uniform float uT;\nvarying vec3 vWp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vert).replace('#include <project_vertex>', `#include <project_vertex>
 vec4 wpp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wpp=instanceMatrix*wpp;
 #endif
 vWp=(modelMatrix*wpp).xyz;${LITE ? `
 { vec3 dv=vWp-uCam; float ds=length(dv); dv.y=max(dv.y,0.); vFg=vec4(skyc(normalize(dv)),${fogX}); }` : ''}`);
    if (LITE) sh.vertexShader = 'uniform vec3 uCam; varying vec4 vFg;\n' + SKY + '\n' + sh.vertexShader;
    sh.fragmentShader = 'varying vec3 vWp; uniform vec3 uCam,uHeadP,uHeadD; uniform float uSnow,uHeadI; uniform float uT; uniform sampler2D uN,uCells;\n' + SKY + '\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + frag)
      .replace('#include <dithering_fragment>', `if(uHeadI>0.){ vec3 hv=vWp-uHeadP; float hd=length(hv); float cq=dot(hv/hd,uHeadD); gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.86,.6)*uHeadI*smoothstep(.8,.97,cq)*smoothstep(58.,8.,hd)*smoothstep(1.,6.,hd); }
 ${LITE ? 'gl_FragColor.rgb=mix(gl_FragColor.rgb,vFg.rgb,vFg.a);' : `vec3 dv=vWp-uCam; float ds=length(dv);${key === 'ground' ? '' : ' if(ds<11.&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>(ds-3.)/8.) discard;'} dv.y=max(dv.y,0.); gl_FragColor.rgb=mix(gl_FragColor.rgb,skyc(normalize(dv)),${fogX});`}`);
    if (LITE) sh.fragmentShader = 'varying vec4 vFg;\n' + sh.fragmentShader;
  };
  m.customProgramCacheKey = () => vert + frag + key;
  return m;
}
/* декор узимку вкривається снігом зверху */
const SNOWF = ` { vec3 sn=normalize(cross(dFdx(vWp),dFdy(vWp))); if(dot(sn,uCam-vWp)<0.) sn=-sn; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.95,.99),uSnow*smoothstep(.25,.6,sn.y)); }`;
const M = wmat(), MBIG = wmat({ side: T3.DoubleSide }, '', SNOWF, 'big'), MS = wmat({}, '', SNOWF, 'snow'), MD = wmat({ side: T3.DoubleSide }, '', SNOWF, 'snow'), MSway = wmat({ side: T3.DoubleSide }, `
 #ifdef USE_INSTANCING
 { float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2; float q=max(position.y-.2,0.); transformed.x+=sin(uT*1.6+ph)*q*q*.02; transformed.z+=cos(uT*1.2+ph)*q*q*.012; }
 #endif`, SNOWF, 'snow');

/* ---------- збирання моделей ---------- */
const m4 = new T3.Matrix4(), m5 = new T3.Matrix4(), qt = new T3.Quaternion(), eu = new T3.Euler(), v1 = V3(), v2 = V3(), v3 = V3(), v4 = V3();
const TR = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T3.Matrix4().compose(new T3.Vector3(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(rx, ry, rz)), new T3.Vector3(sx, sy, sz));
function model(parts) { // [геометрія, колір | (x,y,z,i)=>rgb у координатах моделі, матриця, розкид]
  const pos = [], col = []; let f = 0;
  for (const [g0, c, mat, jit = .05] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone(); if (mat) g.applyMatrix4(mat); const p = g.attributes.position.array, fl = mat && mat.determinant() < 0;
    const base = typeof c === 'function' ? null : rgb(c);
    for (let i = 0; i < p.length; i += 9, f++) {
      const cc = base || c((p[i] + p[i + 3] + p[i + 6]) / 3, (p[i + 1] + p[i + 4] + p[i + 7]) / 3, (p[i + 2] + p[i + 5] + p[i + 8]) / 3, f), j = 1 + (h2(f, 5) - .5) * 2 * jit;
      for (const k of fl ? [0, 6, 3] : [0, 3, 6]) { pos.push(p[i + k], p[i + k + 1], p[i + k + 2]); col.push(cc[0] * j, cc[1] * j, cc[2] * j); }
    }
  }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); g.computeBoundingSphere(); return g;
}
const Box = (x, y, z, s = 0) => s ? new T3.BoxGeometry(x, y, z, Math.max(1, Math.round(x / s)), Math.max(1, Math.round(y / s)), Math.max(1, Math.round(z / s))) : new T3.BoxGeometry(x, y, z);
const Cyl = (a, b, h, n = 6, o = false) => new T3.CylinderGeometry(a, b, h, n, 1, o), Cone = (r, h, n = 6) => new T3.ConeGeometry(r, h, n), Ball = (r, d = 1) => new T3.IcosahedronGeometry(r, d);
/* стос горизонтальних контурів: [[y, [[x,z],...]], ...] знизу вгору, контур за годинниковою стрілкою, якщо дивитись зверху */
function Stack(layers, sub = 1) {
  const p = [], den = o => { const r = []; o.forEach((a, i) => { const b = o[(i + 1) % o.length]; for (let k = 0; k < sub; k++) r.push([lerp(a[0], b[0], k / sub), lerp(a[1], b[1], k / sub)]); }); return r; };
  const L = layers.map(([y, o]) => [y, den(o)]), tri = (a, b, c) => p.push(...a, ...b, ...c), at = (l, i) => [l[1][i % l[1].length][0], l[0], l[1][i % l[1].length][1]];
  for (let q = 0; q + 1 < L.length; q++) for (let i = 0; i < L[q][1].length; i++) { const a = at(L[q], i), b = at(L[q], i + 1), c = at(L[q + 1], i + 1), d = at(L[q + 1], i); tri(a, c, b); tri(a, d, c); }
  for (const [l, up] of [[L[0], 0], [L[L.length - 1], 1]]) { const n = l[1].length, c = [0, l[0], 0]; for (const q of l[1]) { c[0] += q[0] / n; c[2] += q[1] / n; } for (let i = 0; i < n; i++) up ? tri(c, at(l, i + 1), at(l, i)) : tri(c, at(l, i), at(l, i + 1)); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); return g;
}
/* контур у двох половинах: точки правого борту спереду назад, лівий дзеркально */
const sym = r => [...r, ...r.slice().reverse().map(([x, z]) => [-x, z])].filter((q, i, a) => i === 0 || Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) > .001);
const ell = (rx, rz, z0 = 0, n = 14) => Array.from({ length: n }, (_, i) => { const a = -PI / 2 + i / n * TAU; return [Math.cos(a) * rx, z0 + Math.sin(a) * rz]; });
function pool(geo, mat, n, sh = true, rc = true) { const m = new T3.InstancedMesh(geo, mat, n); m.count = 0; m.frustumCulled = false; m.castShadow = sh; m.receiveShadow = rc; m.instanceMatrix.setUsage(T3.DynamicDrawUsage); scene.add(m); return m; }
function put(m, mat) { if (m.count < m.instanceMatrix.count) m.setMatrixAt(m.count++, mat); }

/* ---------- клуби: вибухи, пил, дим ---------- */
function blobPool(N, soft) {
  const src = Ball(1, soft ? 2 : 1), g = new T3.InstancedBufferGeometry(); g.setAttribute('position', src.attributes.position);
  const aP = new T3.InstancedBufferAttribute(new Float32Array(N * 4), 4), aC = new T3.InstancedBufferAttribute(new Float32Array(N * 4), 4), aS = new T3.InstancedBufferAttribute(new Float32Array(N), 1);
  for (const a of [aP, aC, aS]) a.setUsage(T3.DynamicDrawUsage); g.setAttribute('aP', aP); g.setAttribute('aC', aC); g.setAttribute('aS', aS);
  const m = new T3.Mesh(g, new T3.ShaderMaterial({
    uniforms: U, transparent: soft, depthWrite: !soft,
    vertexShader: `attribute vec4 aP,aC; attribute float aS; varying vec3 vW,vN; varying vec4 vC; uniform float uT;
void main(){ vC=aC; vec3 p=position; float w=1.+${soft ? '.16' : '.3'}*sin(p.x*3.1+aS*7.)*sin(p.y*2.7+aS*3.)+.12*sin(p.z*4.3+aS*11.); float c=cos(aS*5.),s=sin(aS*5.); p.xz=mat2(c,s,-s,c)*p.xz; vN=p; vW=aP.xyz+p*aP.w*w; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: `${SKY} uniform vec3 uAmb,uLight,uCam; varying vec3 vW,vN; varying vec4 vC;
void main(){ vec3 n=${soft ? 'normalize(vN)' : 'normalize(cross(dFdx(vW),dFdy(vW)))'}; vec3 v=vW-uCam; float ds=length(v); v/=ds;
 float l=max(dot(n,uSun)*.6+.4,0.); vec3 lit=uAmb*(.62+.38*n.y)+uLight*l*.8;
 ${soft ? 'float a=vC.a*smoothstep(.12,.85,abs(dot(n,v))); vec3 c=vC.rgb*lit;' : 'float a=1.; vec3 c=mix(vC.rgb*lit,vC.rgb*1.25,vC.a);'}
 v.y=max(v.y,0.); c=mix(c,skyc(normalize(v)),fogf(ds)*${soft ? '1.' : '(1.-vC.a*.6)'}); gl_FragColor=vec4(c,a); }`
  }));
  m.frustumCulled = false; m.renderOrder = soft ? 6 : 2; scene.add(m);
  const L = Array.from({ length: N }, () => ({ l: 0 })); let i = 0;
  return {
    add(o) { const b = L[i = (i + 1) % N]; b.age = 0; b.vx = b.vy = b.vz = 0; b.g = 0; b.dr = 1.5; b.c1 = o.c; b.a = 1; b.gl = 0; b.r1 = o.r; b.r0 = o.r * .4; b.pop = .15; b.dl = 0; Object.assign(b, o); b.s = Math.random() * 9; return b; },
    clear() { for (const b of L) b.l = 0; },
    tick(dt, now) { // now: разові клуби цього кадру (димові завіси)
      let n = 0; const P = aP.array, C = aC.array;
      const w = (x, y, z, r, c, a, s) => { if (n >= N) return; const k = n * 4; P[k] = x; P[k + 1] = y; P[k + 2] = z; P[k + 3] = r; C[k] = c[0]; C[k + 1] = c[1]; C[k + 2] = c[2]; C[k + 3] = a; aS.array[n++] = s; };
      if (now) for (const q of now) w(...q);
      for (const b of L) {
        if (b.l <= 0) continue; if (b.dl > 0) { b.dl -= dt; continue; } b.age += dt; if (b.age >= b.l) { b.l = 0; continue; }
        const e = Math.exp(-b.dr * dt); b.vx *= e; b.vz *= e; b.vy = b.vy * e - b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
        if (b.g && b.y < b.fl) { b.y = b.fl; b.vy *= -.3; b.vx *= .5; b.vz *= .5; }
        const k = b.age / b.l, r = lerp(b.r0, b.r1, 1 - Math.pow(1 - Math.min(k / b.pop * .5, 1), 2)) * (soft ? 1 + k * .5 : 1 - sst(.4, 1, k));
        w(b.x, b.y, b.z, r, mixc(b.c, b.c1, sst(0, .45, k)), soft ? b.a * (1 - sst(.35, 1, k)) * sst(0, .06, k) : b.gl * (1 - sst(.3, .75, k) * .85), b.s);
      }
      g.instanceCount = n; for (const a of [aP, aC, aS]) a.needsUpdate = true;
    }
  };
}
const hard = blobPool(340, false), soft = blobPool(touchMode ? 200 : 280, true);

/* ---------- вогники і траси ---------- */
const GN = 200, gP = new Float32Array(GN * 3), gC = new Float32Array(GN * 4), gS = new Float32Array(GN), gGeo = new T3.BufferGeometry(); let gn = 0;
gGeo.setAttribute('position', new T3.BufferAttribute(gP, 3).setUsage(T3.DynamicDrawUsage)); gGeo.setAttribute('col', new T3.BufferAttribute(gC, 4).setUsage(T3.DynamicDrawUsage)); gGeo.setAttribute('sz', new T3.BufferAttribute(gS, 1).setUsage(T3.DynamicDrawUsage));
{ const m = new T3.Points(gGeo, new T3.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T3.AdditiveBlending, vertexShader: `attribute vec4 col; attribute float sz; varying vec4 vC; uniform float uPx; void main(){ vC=col; vec4 p=viewMatrix*vec4(position,1.); p.xyz*=.985; gl_Position=projectionMatrix*p; gl_PointSize=min(sz*uPx/max(-p.z,.5),420.); }`, fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(1.-d,0.); gl_FragColor=vec4(vC.rgb*(a*a*.7+smoothstep(.3,.05,d)*.8)*vC.a,1.); }` })); m.frustumCulled = false; m.renderOrder = 9; scene.add(m); }
function glow(x, y, z, sz, c, a = 1) { if (gn >= GN) return; gP.set([x, y, z], gn * 3); gC.set([c[0], c[1], c[2], a], gn * 4); gS[gn++] = sz; }
const SN = 160, sgG = new T3.InstancedBufferGeometry(); let sn = 0;
sgG.setAttribute('position', new T3.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); sgG.setIndex([0, 1, 2, 0, 2, 3]);
const sA = new T3.InstancedBufferAttribute(new Float32Array(SN * 4), 4), sB = new T3.InstancedBufferAttribute(new Float32Array(SN * 4), 4), sC = new T3.InstancedBufferAttribute(new Float32Array(SN * 3), 3);
for (const [n, a] of [['a', sA], ['b', sB], ['c', sC]]) { a.setUsage(T3.DynamicDrawUsage); sgG.setAttribute('s' + n, a); }
{ const m = new T3.Mesh(sgG, new T3.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.AdditiveBlending, vertexShader: `attribute vec4 sa,sb; attribute vec3 sc; varying vec3 vC; varying vec2 vP; void main(){ vec3 d=sb.xyz-sa.xyz; vec3 p=mix(sa.xyz,sb.xyz,position.x); vec3 s=normalize(cross(d,cameraPosition-p)+vec3(1e-5)); float w=max(sa.w,length(cameraPosition-p)*.0016); vC=sc*mix(1.,sb.w,position.x); vP=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(p+s*w*position.y,1.); }`, fragmentShader: `varying vec3 vC; varying vec2 vP; void main(){ gl_FragColor=vec4(vC*(1.-vP.y*vP.y),1.); }` })); m.frustumCulled = false; m.renderOrder = 8; scene.add(m); }
function seg(a, b, w, c, tail = 1) { if (sn >= SN) return; const k = sn * 4; sA.array.set([a.x, a.y, a.z, w], k); sB.array.set([b.x, b.y, b.z, tail], k); sC.array.set(c, sn * 3); sn++; }

/* ---------- позначки на землі: кола обстрілу, кратери, сліди ---------- */
function markPool(N, frag, blend) {
  const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
  const A = [4, 4, 4].map(n => new T3.InstancedBufferAttribute(new Float32Array(N * n), n)); ['ma', 'mb', 'mc'].forEach((k, i) => { A[i].setUsage(T3.DynamicDrawUsage); g.setAttribute(k, A[i]); });
  const m = new T3.Mesh(g, new T3.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40, blending: blend || T3.NormalBlending,
    vertexShader: `attribute vec4 ma,mb,mc; varying vec2 vP; varying vec4 vB,vC; varying vec3 vW; void main(){ vP=position.xz; vB=mb; vC=mc; vec3 n=normalize(vec3(-mb.x,1.,-mb.y)); vec2 q=position.xz*vec2(mb.z,mb.w); float c=cos(ma.w),s=sin(ma.w); q=mat2(c,s,-s,c)*q; vW=ma.xyz+vec3(q.x,q.x*mb.x+q.y*mb.y+.05,q.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: `${SKY} uniform vec3 uCam; uniform float uT; uniform sampler2D uN; varying vec2 vP; varying vec4 vB,vC; varying vec3 vW; void main(){ float d=length(vP); vec4 o=vec4(0.); ${frag} float fg=fogf(length(vW-uCam)); o.a*=1.-fg; gl_FragColor=o; }` }));
  m.frustumCulled = false; m.renderOrder = 1; scene.add(m); let n = 0, i = 0;
  return { reset() { n = 0; }, clear() { n = i = 0; g.instanceCount = 0; },
    set(k, x, y, z, rot, nx, nz, sx, sz, r, gg, b, a) { A[0].array.set([x, y, z, rot], k * 4); A[1].array.set([nx, nz, sx, sz], k * 4); A[2].array.set([r, gg, b, a], k * 4); },
    add(...q) { if (n < N) this.set(n++, ...q); }, ring(...q) { this.set(i, ...q); i = (i + 1) % N; n = Math.max(n, i, n === N ? N : 0); if (i === 0) n = N; this.up(); },
    up() { g.instanceCount = n; for (const a of A) a.needsUpdate = true; } };
}
const zones = markPool(40, `float e=smoothstep(1.,.985,d); float rim=smoothstep(.93,.965,d)*e; float k=vC.a; float inn=smoothstep(k-.05,k,d)*smoothstep(k+.012,k,d); o=vec4(vC.rgb,(rim*.95+inn*.8+e*(.12+.2*(1.-k)))*(.75+.25*sin(uT*12.)));`);
const scars = markPool(120, `float n=texture2D(uN,vW.xz*.09).g; float e=smoothstep(1.,.55,d+(n-.5)*.7); o=vec4(vC.rgb*(.7+.6*n),e*vC.a);`);
const ruts = markPool(520, `float s=.55+.45*sin(vP.y*9.); o=vec4(vC.rgb,smoothstep(1.,.75,abs(vP.x))*(.25+.35*s)*vC.a);`);

/* ---------- дощ і сніг навколо камери ---------- */
const rainM = (() => {
  const n = touchMode ? 420 : 700, p = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); p.set([x, y, z, x, y, z + 2], i * 6); } const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(p, 3));
  const m = new T3.LineSegments(g, new T3.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `uniform float uT; varying float vA; void main(){ float e=step(1.5,position.z); vec3 p=vec3(position.xy,position.z-e*2.); vec3 b=vec3(52.,30.,52.),v=vec3(5.,-36.,9.); vec3 w=p*b+v*uT; w=mod(w-cameraPosition+b*.5,b)-b*.5+cameraPosition; w-=v*e*.024; vA=1.-e; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, fragmentShader: `varying float vA; void main(){ gl_FragColor=vec4(.86,.92,.96,.4*vA); }` })); m.frustumCulled = false; m.renderOrder = 10; m.visible = false; scene.add(m); return m;
})();
const snowM = (() => {
  const n = touchMode ? 600 : 1000, p = new Float32Array(n * 3).map(() => Math.random()), g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(p, 3));
  const m = new T3.Points(g, new T3.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `uniform float uT,uPx; void main(){ vec3 b=vec3(60.,32.,60.); vec3 w=position*b+vec3(1.6,-3.4,.8)*uT; w.x+=sin(uT*1.1+position.y*40.)*.7; w=mod(w-cameraPosition+b*.5,b)-b*.5+cameraPosition; vec4 q=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(.13*uPx/max(-q.z,1.),12.); }`, fragmentShader: `void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,1.,1.,smoothstep(1.,.4,d)*.85); }` })); m.frustumCulled = false; m.renderOrder = 10; m.visible = false; scene.add(m); return m;
})();

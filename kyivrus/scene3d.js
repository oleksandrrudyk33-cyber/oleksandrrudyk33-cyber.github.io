'use strict';
/* ===== «Золотий стіл» у 3D: рельєф, хати, ріка, люди й звірі зібрані кодом (three.js) =====
   Малює той самий стан гри (R, P), що й звичайна графіка: правила бою не змінює.
   G3.frame() повертає true, якщо кадр намальовано тут; інакше гра малює звичайним способом. */
const G3 = (() => {
  const T = window.THREE; if (!T) return null;
  /* ---------- математика ---------- */
  const PI = Math.PI, TAU = PI * 2, S = 1 / 20;   // 20 пікселів логіки = 1 метр
  const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const sst = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const hash = (x, y = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const noise = (x, y = 0) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
  const rgb = h => typeof h === 'string' ? rgb(parseInt(h.slice(1), 16)) : [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
  const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const V3 = (x, y, z) => new T.Vector3(x, y, z), v1 = V3(), v2 = V3(), v3 = V3();

  /* ---------- рушій ---------- */
  const cv3 = document.createElement('canvas'); cv3.id = 'cv3'; cv3.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:none';
  const cv2 = document.getElementById('cv'); cv2.parentNode.insertBefore(cv3, cv2);
  let ren; try { ren = new T.WebGLRenderer({ canvas: cv3, antialias: true, powerPreference: 'high-performance' }); } catch (e) { cv3.remove(); return null; }
  let lost = false; cv3.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  ren.outputEncoding = T.LinearEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(48, 1, .2, 700);
  const coarse = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const U = { uT: { value: 0 }, uTop: { value: V3() }, uHor: { value: V3() }, uGlow: { value: V3() }, uSun: { value: V3(0, 1, 0) }, uFogD: { value: .012 }, uDeep: { value: V3() }, uShal: { value: V3() }, uAmb: { value: V3() }, uLight: { value: V3() }, uCam: { value: V3() }, uN: { value: null }, uPx: { value: 800 }, uHero: { value: V3() } };
  {  // безшовний шум: rg — нахил, b — хмари, a — мереживо піни
    const N = 128, h = new Float32Array(N * N), d = new Uint8Array(N * N * 4);
    const pn = (x, y, f, sd) => { const X = x / N * f, Y = y / N * f, i = Math.floor(X), j = Math.floor(Y); let u = X - i, v = Y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const g = (a, b) => hash((a % f) + sd * 91, (b % f) + sd * 17); return lerp(lerp(g(i, j), g(i + 1, j), u), lerp(g(i, j + 1), g(i + 1, j + 1), u), v); };
    const F = 7, pt = []; for (let j = 0; j < F; j++) for (let i = 0; i < F; i++) pt.push([(i + .15 + .7 * hash(i, j + 77)) / F, (j + .15 + .7 * hash(i + 55, j)) / F]);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = pn(x, y, 5, 1) * .5 + pn(x, y, 11, 2) * .28 + pn(x, y, 23, 3) * .22;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = (y * N + x) * 4, gx = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], gy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]; let a = 9, b = 9; const wx = x / N, wy = y / N, ci = Math.floor(wx * F), cj = Math.floor(wy * F);
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const I = ci + i, J = cj + j, q = pt[((J % F) + F) % F * F + ((I % F) + F) % F], dd = Math.hypot(q[0] + Math.floor(I / F) - wx, q[1] + Math.floor(J / F) - wy) * F; if (dd < a) { b = a; a = dd; } else if (dd < b) b = dd; }
      d[k] = cl(.5 + gx * 3.4) * 255; d[k + 1] = cl(.5 + gy * 3.4) * 255; d[k + 2] = cl((h[y * N + x] - .22) * 1.8) * 255; d[k + 3] = cl(1 - sst(0, .42, b - a)) * 255;
    }
    const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; U.uN.value = t;
  }
  const SKY = `uniform vec3 uTop,uHor,uGlow,uSun; uniform float uFogD;
vec3 skyc(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uTop,1.-exp(-h*3.4)); float a=max(dot(d,uSun),0.); return c+uGlow*(pow(a,5.)*.2+pow(a,40.)*.32)*(1.-.5*h); }
float fogf(float d){ float q=d*uFogD; return 1.-exp(-q*q); }`;
  /* палітри дня: ранок → день → золота година → захід (разом із проходженням рівня) */
  const PALS = [
    [0, 0x4f8ccc, 0xffdcae, 0xffb468, -2.15, .42, 0xffdcaa, .92, 0xbcd0ee, 0x8d8a5c, .74, 0x1d5a6a, 0x6fb8a4, .0115],
    [.35, 0x2b7fd2, 0xd4ebee, 0xfff0c4, -1.75, .86, 0xfff2d2, .95, 0xbfdcf6, 0x93965e, .7, 0x12607c, 0x58bfae, .0095],
    [.72, 0x3f78ba, 0xffd696, 0xffb450, -1.05, .4, 0xffd590, 1.02, 0xb9c2dc, 0x94824e, .72, 0x1c566a, 0x8fb089, .0115],
    [1, 0x4a4a8e, 0xffa46a, 0xff7434, -.8, .27, 0xffb070, 1.05, 0xb9a8cc, 0x94705a, .98, 0x2a3a62, 0xc07a66, .0135]
  ].map(a => ({ p: a[0], top: rgb(a[1]), hor: rgb(a[2]), glow: rgb(a[3]), sun: [Math.cos(a[4]) * Math.cos(a[5]), Math.sin(a[5]), Math.sin(a[4]) * Math.cos(a[5])], light: rgb(a[6]), li: a[7], sky: rgb(a[8]), gr: rgb(a[9]), ai: a[10], deep: rgb(a[11]), shal: rgb(a[12]), fog: a[13] }));
  const hemi = new T.HemisphereLight(0xffffff, 0x888888, 1), sun = new T.DirectionalLight(0xffffff, 1);
  sun.castShadow = true; sun.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048); { const c = sun.shadow.camera; c.left = -13; c.right = 17; c.bottom = -14; c.top = 16; c.near = 1; c.far = 90; } sun.shadow.bias = -.0014; sun.shadow.normalBias = .035;
  scene.add(hemi, sun, sun.target);
  function setPal(p) {
    let a = PALS[0], b = PALS[0], k = 0; for (let i = 1; i < PALS.length; i++) if (p >= PALS[i - 1].p) { a = PALS[i - 1]; b = PALS[i]; k = sst(a.p, b.p, p); }
    const m = q => mix(a[q], b[q], k), n = q => lerp(a[q], b[q], k), set = (u, q) => U[u].value.fromArray(m(q));
    set('uTop', 'top'); set('uHor', 'hor'); set('uGlow', 'glow'); set('uDeep', 'deep'); set('uShal', 'shal'); U.uSun.value.fromArray(m('sun')).normalize(); U.uFogD.value = n('fog');
    sun.color.fromArray(m('light')); sun.intensity = n('li'); hemi.color.fromArray(m('sky')); hemi.groundColor.fromArray(m('gr')); hemi.intensity = n('ai');
    U.uLight.value.fromArray(m('light')).multiplyScalar(n('li')); U.uAmb.value.fromArray(m('sky')).multiplyScalar(n('ai'));
  }
  const WIND = 'attribute float aw; uniform vec3 uHero;', WINDV = `if(aw>0.){ vec3 wp=(modelMatrix*vec4(position,1.)).xyz; float ph=wp.x*.35+wp.z*.27; float g=sin(uT*1.5+ph)+.5*sin(uT*3.7+ph*2.3); transformed.x+=g*aw*.055; transformed.z+=cos(uT*1.2+ph)*aw*.035; }`;
  function wmat(opt = {}, wind = false) {
    const m = new T.MeshLambertMaterial(Object.assign({ vertexColors: true, flatShading: true }, opt));
    m.onBeforeCompile = sh => {
      for (const k of ['uTop', 'uHor', 'uGlow', 'uSun', 'uFogD', 'uT', 'uCam', 'uHero']) sh.uniforms[k] = U[k];
      sh.vertexShader = 'uniform float uT; varying vec3 vWp;' + (wind ? WIND : '') + '\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (wind ? WINDV : '')).replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wpp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwpp=instanceMatrix*wpp;\n#endif\nvWp=(modelMatrix*wpp).xyz;');
      sh.fragmentShader = 'varying vec3 vWp; uniform vec3 uCam;\n' + SKY + '\n' + sh.fragmentShader.replace('#include <dithering_fragment>', 'vec3 dv=vWp-uCam; float ds=length(dv); dv.y=max(dv.y,0.); gl_FragColor.rgb=mix(gl_FragColor.rgb,skyc(normalize(dv)),fogf(ds));');
    };
    m.customProgramCacheKey = () => 'w' + wind; return m;
  }
  const M = wmat(), MW = wmat({ side: T.DoubleSide }, true);

  /* ---------- збирання моделей ---------- */
  const TR = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V3(sx, sy, sz));
  const Box = (x, y, z) => new T.BoxGeometry(x, y, z), Cyl = (a, b, h, n = 6, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o), Cone = (r, h, n = 6) => new T.ConeGeometry(r, h, n), Ball = (r, d = 1) => new T.IcosahedronGeometry(r, d);
  /* частина: [геометрія, колір | (x,y,z,i)=>rgb, матриця, розкид кольору, гойдання на вітрі | номер кістки] */
  function raw(parts) {
    const pos = [], col = [], aux = []; let f = 0;
    for (const [g0, c, mat, jit = .05, ax = 0] of parts) {
      const g = g0.index ? g0.toNonIndexed() : g0.clone(), src = g.attributes.position.array.slice(); if (mat) g.applyMatrix4(mat); const p = g.attributes.position.array, fl = mat && mat.determinant() < 0, cr = typeof c === 'function' ? null : rgb(c);
      for (let i = 0; i < p.length; i += 9, f++) {
        const cc = cr || c((src[i] + src[i + 3] + src[i + 6]) / 3, (src[i + 1] + src[i + 4] + src[i + 7]) / 3, (src[i + 2] + src[i + 5] + src[i + 8]) / 3, f), j = 1 + (hash(f, 5) - .5) * 2 * jit;
        for (const k of fl ? [0, 6, 3] : [0, 3, 6]) { pos.push(p[i + k], p[i + k + 1], p[i + k + 2]); col.push(cc[0] * j, cc[1] * j, cc[2] * j); aux.push(typeof ax === 'function' ? ax(p[i + k], p[i + k + 1], p[i + k + 2]) : ax); }
      }
    }
    return { pos, col, aux };
  }
  function geo(r, name) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(r.pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(r.col, 3)); if (name) g.setAttribute(name, new T.Float32BufferAttribute(r.aux, 1)); g.computeVertexNormals(); return g; }
  function boulder(seed, det = 1, cuts = 8) {
    const Q = rng(seed), g = Ball(1, det), p = g.attributes.position, pl = []; for (let i = 0; i < cuts; i++) pl.push([V3(Q() * 2 - 1, Q() * 1.5 - .45, Q() * 2 - 1).normalize(), .62 + Q() * .26]);
    for (let i = 0; i < p.count; i++) { v1.fromBufferAttribute(p, i); for (const [n, d] of pl) { const k = v1.dot(n) - d; if (k > 0) v1.addScaledVector(n, -k); } p.setXYZ(i, v1.x * 1.12, v1.y, v1.z * 1.12); } return g;
  }
  const two = (a, b) => { a = rgb(a); b = rgb(b); return (x, y, z, i) => mix(a, b, hash(i, 2)); };
  const leaf = (a, b) => { a = rgb(a); b = rgb(b); return (x, y, z, i) => mix(a, b, cl(hash(i, 1) * .55 + y * .38 + .1)); };
  const bark = two(0x7a563a, 0x4c3628), straw = two(0xdcb765, 0xb58c3e), log = two(0x8f6640, 0x6c4a2e), stone = (x, y, z, i) => { let c = mix(rgb(0x9a9088), rgb(0x7d7672), hash(i, 3)); return y > .4 && hash(i, 9) > .6 ? mix(c, rgb(0x8f9a50), .55) : c; };
  const sway = (y0, k = 1) => (x, y) => Math.max(0, y - y0) * k;

  const PRO = {};   // заготовки для статичних об'єктів
  const pro = (n, parts) => PRO[n] = raw(parts);
  {
    const hut = (w, l, h, v) => {   // зруб із солом'яною стріхою
      const p = [], n = Math.round(h / .3);
      for (let i = 0; i < n; i++) { const y = .16 + i * .3; for (const s of [-1, 1]) { p.push([Cyl(.165, .165, l + .55, 5), log, TR(0, y, s * w / 2, 0, 0, PI / 2), .1], [Cyl(.165, .165, w + .55, 5), log, TR(s * l / 2, y + .15, 0, PI / 2), .1]); } }
      const rise = 1.75, sl = Math.hypot(w / 2 + .6, rise), a = Math.atan2(rise, w / 2 + .6), Y = n * .3 + .1;
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) p.push([Box(l + 1.15 - k * .06, .2, sl / 3 + .24), straw, TR(0, Y + rise * (k + .5) / 3 - .12 + k * .035, s * (w / 2 + .6) * (1 - (k + .5) / 3), s * a), .13]);
      for (const s of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([s * l / 2, Y - .15, -w / 2, s * l / 2, Y - .15, w / 2, s * l / 2, Y + rise - .3, 0, s * l / 2, Y - .15, w / 2, s * l / 2, Y - .15, -w / 2, s * l / 2, Y + rise - .3, 0], 3)); p.push([g, 0x7d5a3a, null, .06]); p.push([Box(.1, 1.05, .12), 0x5e4128, TR(s * (l / 2 + .52), Y + rise + .12, .22, -.55)], [Box(.1, 1.05, .12), 0x5e4128, TR(s * (l / 2 + .52), Y + rise + .12, -.22, .55)]); }
      p.push([Cyl(.12, .12, l + 1.2, 5), 0x6c4a2e, TR(0, Y + rise + .06, 0, 0, 0, PI / 2)]);
      p.push([Box(.95, 1.5, .16), 0x4a3222, TR(-l * .16, .85, w / 2 + .12)], [Box(.75, 1.32, .12), v ? 0x9a3b2c : 0x7a5434, TR(-l * .16, .78, w / 2 + .17)], [Box(1.2, .18, .5), 0x8a6a48, TR(-l * .16, .06, w / 2 + .4)]);
      for (const x of [l * .22, -l * .4]) p.push([Box(.62, .5, .12), 0x3a2a20, TR(x, 1.15, w / 2 + .12)], [Box(.42, .32, .14), 0xffd27a, TR(x, 1.15, w / 2 + .13), 0], [Box(.22, .52, .08), v ? 0x9a3b2c : 0x4f6f86, TR(x + .44, 1.15, w / 2 + .17)], [Box(.22, .52, .08), v ? 0x9a3b2c : 0x4f6f86, TR(x - .44, 1.15, w / 2 + .17)]);
      return p;
    };
    pro('hut', hut(3.4, 4.6, 2.1, 0)); pro('hut2', hut(3.9, 5.6, 2.4, 1)); pro('barn', hut(3, 3.6, 1.7, 0).slice(0, -12));
    pro('fence', (() => { const p = []; for (let i = 0; i < 4; i++) p.push([Cyl(.045, .055, 1.12 + hash(i, 6) * .22, 5), bark, TR(-1 + i * .66, .5, 0)]); for (let k = 0; k < 5; k++) for (let i = 0; i < 3; i++) p.push([Box(.7, .1, .05), two(0x9a7a50, 0x7a5c3a), TR(-.67 + i * .66, .16 + k * .18, (i + k) % 2 ? .05 : -.05, 0, (i + k) % 2 ? .12 : -.12), .12]); return p; })());
    pro('pots', [[Ball(.13, 1), 0xb0603a, TR(-1, 1.12, 0, 0, 0, 0, 1, 1.15, 1)], [Cyl(.07, .1, .08, 7), 0x8a4528, TR(-1, 1.27, 0)], [Ball(.12, 1), 0x9a8a78, TR(.32, 1.12, 0)]]);
    pro('stack', [[Cyl(1.2, .92, .95, 11), straw, TR(0, .46, 0), .1], [Cyl(.78, 1.24, .75, 11), straw, TR(0, 1.3, 0, 0, .3), .1], [Cone(.8, .95, 11), two(0xc9a24e, 0xa98238), TR(0, 2.12, 0, 0, .1), .08], [Cyl(.045, .055, 1, 5), bark, TR(0, 2.85, 0)]]);
    pro('sheaf', [[Cyl(.16, .24, .62, 7), straw, TR(0, .3, 0), .14], [Cyl(.26, .13, .42, 7), two(0xe8c878, 0xc79c48), TR(0, .8, 0), .14], [Cyl(.155, .155, .07, 7), 0x8a5a2a, TR(0, .58, 0)]]);
    pro('well', [...[0, 1, 2, 3].flatMap(i => [[Cyl(.1, .1, 1.35, 5), log, TR(0, .12 + i * .2, .55, 0, 0, PI / 2)], [Cyl(.1, .1, 1.35, 5), log, TR(0, .12 + i * .2, -.55, 0, 0, PI / 2)], [Cyl(.1, .1, 1.35, 5), log, TR(.55, .22 + i * .2, 0, PI / 2)], [Cyl(.1, .1, 1.35, 5), log, TR(-.55, .22 + i * .2, 0, PI / 2)]]), [Box(.95, .05, .95), 0x2e6a80, TR(0, .45, 0), 0], [Cyl(.09, .13, 3.2, 5), bark, TR(-2.1, 1.6, 0)], [Cyl(.045, .08, 5.4, 5), log, TR(-1.05, 3.3, 0, 0, 0, -PI / 2 + .34)], [Cyl(.02, .02, 2.5, 3), 0x5a4a3a, TR(1.38, 2.9, 0)], [Cyl(.15, .11, .26, 7), 0x8a6240, TR(1.38, 1.55, 0)], [boulder(5), stone, TR(-3.4, 2.38, 0, 0, 0, 0, .25)]]);
    pro('cart', [[Box(2.1, .1, 1.15), log, TR(0, .72, 0), .1], [Box(2.1, .4, .07), log, TR(0, .95, .56, .12), .1], [Box(2.1, .4, .07), log, TR(0, .95, -.56, -.12), .1], [Box(.07, .4, 1.1), log, TR(-1.03, .95, 0)], ...[[-.68, .72], [.68, .72], [-.68, -.72], [.68, -.72]].flatMap(([x, z]) => [[new T.TorusGeometry(.42, .06, 5, 12), 0x5a3d26, TR(x, .46, z)], [Box(.8, .07, .05), 0x6c4a2e, TR(x, .46, z)], [Box(.07, .8, .05), 0x6c4a2e, TR(x, .46, z)]]), [Cyl(.045, .045, 1.8, 5), log, TR(1.85, .66, .3, 0, 0, PI / 2 - .12)], [Cyl(.045, .045, 1.8, 5), log, TR(1.85, .66, -.3, 0, 0, PI / 2 - .12)], [Ball(.36, 1), 0xc9b48a, TR(-.45, 1.05, .1, 0, 0, 0, 1, .8, 1)], [Ball(.32, 1), 0xb89a6a, TR(.25, 1.02, -.15, 0, 0, 0, 1, .85, 1)], [Box(.5, .4, .45), 0x8a5a34, TR(.6, 1, .25)]]);
    pro('oak', [[Cyl(.2, .36, 1.9, 6), bark, TR(0, .9, 0)], ...[[0, 3.1, 0, 1.75, 1.4], [1.05, 2.5, .5, 1.15, .95], [-1, 2.6, -.4, 1.2, 1], [.1, 2.4, -1, 1.05, .85]].map(([x, y, z, a, b], i) => [boulder(41 + i, 1, 6), leaf(0x4c7a30, 0x9ab84a), TR(x, y, z, 0, i, 0, a, b, a), .06, sway(1.4, .5)])]);
    pro('birch', [[Cyl(.07, .14, 3.4, 6), (x, y, z, i) => hash(i, 8) > .8 ? [.18, .17, .16] : [.93, .91, .86], TR(0, 1.7, 0, 0, 0, .04), .03], ...[[-.02, 3.5, 0, .85, 1.35], [.45, 2.8, .2, .62, .8], [-.45, 2.9, -.15, .6, .85]].map(([x, y, z, a, b], i) => [boulder(61 + i, 1, 5), leaf(0x6f9a3c, 0xc4d267), TR(x, y, z, 0, i * 2, 0, a, b, a), .07, sway(1.6, .8)])]);
    pro('spruce', [[Cyl(.12, .2, 1.2, 5), bark, TR(0, .55, 0)], ...[[1.5, 1.7, 1.55], [1.22, 1.6, 2.5], [.92, 1.5, 3.4], [.55, 1.25, 4.3]].map(([r, h, y], i) => [Cone(r, h, 8), leaf(0x24502f, 0x4d8246), TR(0, y, 0, 0, i * .7, 0), .1, sway(1.5, .3)])]);
    pro('apple', [[Cyl(.1, .18, 1.1, 5), bark, TR(0, .5, 0, 0, 0, .08)], ...[[0, 1.9, 0, 1.05, .9], [.55, 1.6, .35, .7, .6], [-.5, 1.65, -.3, .72, .62]].map(([x, y, z, a, b], i) => [boulder(81 + i, 1, 6), leaf(0x4f8434, 0x9cc04e), TR(x, y, z, 0, i, 0, a, b, a), .07, sway(.9, .5)]), ...Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, r = .75 + hash(i, 3) * .3; return [Ball(.085, 0), 0xd8322a, TR(Math.cos(a) * r, 1.35 + hash(i, 5) * .75, Math.sin(a) * r), .08]; })]);
    pro('bush', [[boulder(51, 1, 6), leaf(0x54803a, 0xa6bd55), TR(0, .32, 0, 0, 0, 0, .75, .6, .7), .07, sway(.1, .7)], [boulder(52, 1, 6), leaf(0x4a7535, 0x98b24c), TR(.55, .22, .25, 0, 0, 0, .5, .42, .5), .07, sway(.1, .7)]]);
    pro('stone', [[boulder(61, 1, 9), stone, TR(0, .1, 0), .07]]); pro('stone2', [[boulder(67, 1, 7), stone, TR(0, .1, 0, 0, 0, 0, 1, .7, 1.2), .07]]);
    pro('reed', [0, 1, 2, 3, 4, 5, 6].flatMap(i => { const a = i * 2.4, r = .08 + i * .06, h = 1.2 + hash(i, 4) * .9; return [[Cyl(.012, .035, h, 3), 0x9ba951, TR(Math.cos(a) * r, h / 2, Math.sin(a) * r, Math.sin(a) * .14, 0, -Math.cos(a) * .14), .1, sway(.2, 1.2)], [Cyl(.045, .045, .26, 4), 0x6b4426, TR(Math.cos(a) * r * 1.6, h * .98, Math.sin(a) * r * 1.6), .05, sway(.2, 1.2)]]; }));
    pro('hive', [[Cyl(.24, .28, .95, 8), two(0xa07a4c, 0x7e5c38), TR(0, .5, 0)], [Cone(.42, .34, 8), straw, TR(0, 1.12, 0), .1], [Box(.16, .06, .06), 0x1e1612, TR(.26, .55, 0)]]);
    pro('wood', Array.from({ length: 12 }, (_, i) => { const r = i < 5 ? 0 : i < 9 ? 1 : 2, k = i < 5 ? i : i < 9 ? i - 5 : i - 9; return [Cyl(.13, .13, 1.1, 6), (x, y, z) => Math.abs(y) > .54 ? [.85, .69, .48] : [.47, .34, .23], TR(-.52 + r * .13 + k * .26, .13 + r * .225, 0, PI / 2), .1]; }));
    pro('boat', [[Cyl(.42, .3, 2.7, 6), log, TR(0, .1, 0, 0, 0, PI / 2, 1, 1, .9), .08], [Box(2.1, .12, .5), 0x3a2a1e, TR(0, .43, 0)], [Box(.18, .08, .62), 0xa07a50, TR(.4, .5, 0)]]);
    pro('jetty', [...[0, 1, 2, 3, 4, 5, 6].map(i => [Box(.95, .07, .42), log, TR(0, .32, -i * .47), .14]), ...[0, 1.4, 2.8].flatMap(z => [[Cyl(.08, .08, 1.9, 5), bark, TR(.45, -.35, -z)], [Cyl(.08, .08, 1.9, 5), bark, TR(-.45, -.35, -z)]])]);
    pro('idol', [[Cyl(.2, .27, 2.5, 7), log, TR(0, 1.2, 0), .08], [Ball(.26, 1), log, TR(.02, 2.3, 0, 0, 0, 0, 1, 1.25, 1)], [Cone(.33, .4, 7), 0x6c4a2e, TR(0, 2.75, 0)], [Box(.1, .06, .09), 0x201612, TR(.25, 2.38, .1)], [Box(.1, .06, .09), 0x201612, TR(.25, 2.38, -.1)], [Box(.12, .3, .16), 0x5a3d26, TR(.22, 2.08, 0)], [Box(.1, .1, .62), 0x5a3d26, TR(.2, 1.45, 0)], ...[0, 1, 2, 3, 4, 5, 6].map(i => [boulder(20 + i), stone, TR(Math.cos(i * .9) * .75, .06, Math.sin(i * .9) * .75, 0, i, 0, .17)]), [Cyl(.11, .08, .1, 7), 0xb0603a, TR(.6, .12, .28)], [Ball(.07, 0), 0xd8322a, TR(.6, .2, .28)]]);
    pro('sign', [[Cyl(.08, .1, 2.2, 6), bark, TR(0, 1.05, 0)], [Box(.06, .3, 1.15), log, TR(.05, 1.8, .42, 0, .25), .1], [Box(.06, .3, 1.15), log, TR(.05, 1.42, -.42, 0, -.25), .1], [Cone(.22, .34, 4), log, TR(.05 + .16, 1.8, 1.08, PI / 2, .25)], [Cone(.22, .34, 4), log, TR(.05 + .16, 1.42, -1.08, -PI / 2, -.25)], [boulder(9), stone, TR(.1, .05, .1, 0, 0, 0, .3)]]);
    pro('fire', [...[0, 1, 2, 3, 4, 5].map(i => [boulder(30 + i), stone, TR(Math.cos(i * 1.05) * .5, .05, Math.sin(i * 1.05) * .5, 0, i, 0, .16)]), ...[0, 1, 2].map(i => [Cyl(.06, .07, .85, 5), bark, TR(0, .16, 0, 1.25, i * 1.05, 0)]), [Cyl(.14, .14, 1.4, 6), log, TR(-.2, .16, 1.15, 0, 0, PI / 2)]]);
    pro('scare', [[Cyl(.05, .06, 1.9, 5), bark, TR(0, .95, 0)], [Cyl(.04, .04, 1.5, 5), bark, TR(0, 1.35, 0, PI / 2)], [Box(.3, .75, .7), 0xb9a888, TR(0, 1.15, 0), .08], [Box(.2, .24, .5), 0xa8967a, TR(0, 1.32, .5), .08], [Box(.2, .24, .5), 0xa8967a, TR(0, 1.32, -.5), .08], [Ball(.18, 1), straw, TR(0, 1.8, 0)], [Cone(.3, .28, 7), 0x6a4a30, TR(0, 2.02, 0, 0, 0, .15)]]);
    pro('goose', [[Ball(.2, 1), 0xf4f0e6, TR(0, .3, 0, 0, 0, .15, 1.35, .9, .85), .03], [Cyl(.035, .05, .36, 5), 0xf4f0e6, TR(.24, .52, 0, 0, 0, -.25), .02], [Ball(.065, 0), 0xf4f0e6, TR(.3, .72, 0)], [Cone(.035, .12, 4), 0xe8882a, TR(.4, .71, 0, 0, 0, -PI / 2)], [Box(.03, .16, .03), 0xe8882a, TR(0, .08, .07)], [Box(.03, .16, .03), 0xe8882a, TR(0, .08, -.07)]]);
    pro('hen', [[Ball(.13, 1), two(0x9a4a28, 0xc47a3a), TR(0, .2, 0, 0, 0, .3, 1.2, 1, .8)], [Ball(.06, 0), 0xb05a30, TR(.13, .35, 0)], [Box(.05, .05, .02), 0xd8322a, TR(.13, .42, 0)], [Cone(.02, .07, 4), 0xe8b23a, TR(.2, .34, 0, 0, 0, -PI / 2)], [Cone(.07, .2, 4), 0x5a2a1a, TR(-.17, .3, 0, 0, 0, .9)]]);
    pro('bones', [[Cyl(.035, .035, .6, 5), 0xe8e0cc, TR(0, .05, 0, PI / 2, 0, .4)], [Cyl(.03, .03, .5, 5), 0xe8e0cc, TR(.3, .05, .2, PI / 2, 0, -.7)], [Ball(.13, 1), 0xefe8d6, TR(-.25, .1, .25, 0, 0, 0, 1.3, .9, .9)], ...[0, 1, 2, 3].map(i => [new T.TorusGeometry(.2, .018, 4, 7, 2.4), 0xe8e0cc, TR(.5 + i * .11, .06, -.2, 0, PI / 2)])]);
    pro('grass', [0, 1, 2, 3, 4].map(i => { const a = i * 2.51, h = .15 + hash(i, 7) * .2, r = .05 + hash(i, 2) * .1, g = new T.BufferGeometry(), x = Math.cos(a) * r, z = Math.sin(a) * r, w = .035; g.setAttribute('position', new T.Float32BufferAttribute([x - w * Math.sin(a), 0, z + w * Math.cos(a), x + w * Math.sin(a), 0, z - w * Math.cos(a), x + Math.cos(a) * h * .45, h, z + Math.sin(a) * h * .45], 3)); return [g, two(0x6f9c36, 0xa9c552), null, .12, (X, Y) => Y * 3]; }));
    pro('wheat', [0, 1, 2, 3, 4].flatMap(i => { const a = i * 2.51, h = .75 + hash(i, 7) * .2, r = .05 + i * .035, x = Math.cos(a) * r, z = Math.sin(a) * r, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x - .015, 0, z, x + .015, 0, z, x, h, z + .03], 3)); return [[g, 0xd6b254, null, .1, (X, Y) => Y * 1.3], [Cone(.035, .22, 4), 0xeccb6c, TR(x, h, z + .03), .12, (X, Y) => Y * 1.3]]; }));
    for (const [n, c, m] of [['fl1', 0xf6f2e6, 0xf0b52a], ['fl2', 0xd8342e, 0x2a1a1a], ['fl3', 0x4a6fd8, 0x3a3a8a], ['fl4', 0xf3cc35, 0xb87a1a]]) pro(n, [0, 1, 2].flatMap(i => { const x = (hash(i, 1) - .5) * .4, z = (hash(i, 2) - .5) * .4, h = .24 + hash(i, 3) * .18; return [[Cyl(.008, .012, h, 3), 0x6a9438, TR(x, h / 2, z), 0, (X, Y) => Y * 2.2], [Cone(.06, .045, 6), c, TR(x, h, z, PI), .06, () => h * 2.2], [Ball(.022, 0), m, TR(x, h + .02, z), 0, () => h * 2.2]]; }));
  }

  /* ---------- рельєф села ---------- */
  const pz = x => .9 * Math.sin(x * .085) + .45 * Math.sin(x * .19 + 1.1), zr = x => -18 + 2.8 * Math.sin(x * .043 + 1) + 1.1 * Math.sin(x * .11), WATER = -.62, HW = 5.2;
  function land(x, z) {
    const d = z - pz(x), a = Math.abs(d); let y = (noise(x * .16 + 9, z * .16) - .5) * 1.1 * sst(2.2, 7, a) + (noise(x * .5, z * .5 + 40) - .5) * .22 * sst(1.6, 4, a) - .05 * sst(1.7, .4, a);
    const q = z - zr(x), k = sst(HW + 2.4, HW - 1.2, Math.abs(q)); y = lerp(y, -1.7, k);
    if (q < 0) y += sst(HW + 2, HW + 40, -q) * (3 + 13 * noise(x * .02 + 5, z * .02)); else y += sst(15, 60, d) * (2 + 12 * noise(x * .021 + 30, z * .02 + 7));
    return y;
  }
  const DC = [-95, -66, -50, -40, -33, -28.5, -25.5, -23, -20.5, -18, -15.6, -13.6, -11.8, -10, -8.2, -6.4, -4.8, -3.5, -2.5, -1.7, -1.05, -.35, .35, 1.05, 1.7, 2.5, 3.5, 4.8, 6.4, 8.4, 11, 14, 18, 24, 32, 44, 62, 90];
  const CH = 18; let world = null;
  const GR = [0x79a43e, 0x8bb348, 0x9cbb52, 0x6d9838].map(rgb), DRY = rgb(0xc9bd62), EARTH = [0xb88f5e, 0xa67e50, 0xc49c6a].map(rgb), SAND = rgb(0xcdb585), MUD = rgb(0x5d5140), FIELD = rgb(0xc6a24e), FOREST = rgb(0x4f7a38);

  function build(r) {
    if (world) { world.g.traverse(o => { if (o.geometry && !o.geometry.keep) o.geometry.dispose(); }); scene.remove(world.g); }
    const g = new T.Group(), LX = r.L * S, X0 = -26, X1 = LX + 62, n = Math.ceil((X1 - X0) / CH), Q = rng(r.n * 977 + 13), q = (a, b) => a + Q() * (b - a), smoke = [], ev = [], glow = [];
    const st = Array.from({ length: n }, () => ({ pos: [], col: [], aux: [] })), gs = Array.from({ length: n }, () => ({ pos: [], col: [], aux: [] }));
    const put = (name, x, z, ry = 0, sc = 1, sy = sc, y = null, fine = 0, sink = 0) => {
      const c = Math.floor((x - X0) / CH); if (c < 0 || c >= n) return; const t = (fine ? gs : st)[c], p = PRO[name], cs = Math.cos(ry), sn = Math.sin(ry), yy = (y == null ? land(x, z) : y) - sink, tone = .93 + hash(Math.round(x * 13), Math.round(z * 17)) * .14;
      for (let i = 0, v = 0; i < p.pos.length; i += 3, v++) { const a = p.pos[i] * sc, b = p.pos[i + 2] * sc; t.pos.push(x + a * cs + b * sn, yy + p.pos[i + 1] * sy, z - a * sn + b * cs); t.col.push(p.col[i] * tone, p.col[i + 1] * tone, p.col[i + 2] * tone); t.aux.push(p.aux[v]); }
    };
    const V = LX * .4, F0 = LX * .44, F1 = LX * .66, W0 = LX * .68, busy = [];   // село → поле → узлісся
    const evx = r.ev.filter(e => e.t !== 'pack' && e.t !== 'boss').map(e => e.x * S);
    const free = (x, z, rad) => { const d = Math.abs(z - pz(x)); if (d < rad + 1.9) return false; if (Math.abs(z - zr(x)) < HW + rad * .6) return false; for (const b of busy) if (Math.hypot(b[0] - x, b[1] - z) < b[2] + rad) return false; return true; };
    const place = (name, x, z, rad, ry, sc = 1, sy = sc, sink = .05) => { if (!free(x, z, rad)) return false; busy.push([x, z, rad]); put(name, x, z, ry, sc, sy, null, 0, sink); return true; };
    // рельєф
    const JX = 1.5, nx = Math.ceil(CH / JX);
    for (let c = 0; c < n; c++) {
      const pos = [], col = [], rows = [];
      for (let i = 0; i <= nx; i++) { const row = []; rows.push(row); const gx = c * nx + i; for (let j = 0; j < DC.length; j++) { const far = Math.abs(DC[j]) > 3 ? 1 : 0, e = far, x = X0 + gx * JX + e * (hash(gx, j + 9) - .5) * .9, d = DC[j] + far * (hash(gx, j * 7 + 3) - .5) * Math.min(1.5, Math.abs(DC[j]) * .12) + (far ? 0 : (hash(gx, j + 50) - .5) * .22), z = pz(x) + d; row.push([x, land(x, z), z, d]); } }
      for (let i = 0; i < nx; i++) for (let j = 0; j < DC.length - 1; j++) {
        const a = rows[i][j], b = rows[i][j + 1], e = rows[i + 1][j], f = rows[i + 1][j + 1];
        for (const t of (i + j) & 1 ? [[a, b, f], [a, f, e]] : [[a, b, e], [b, f, e]]) {
          const mx = (t[0][0] + t[1][0] + t[2][0]) / 3, my = (t[0][1] + t[1][1] + t[2][1]) / 3, mz = (t[0][2] + t[1][2] + t[2][2]) / 3, d = (t[0][3] + t[1][3] + t[2][3]) / 3, ad = Math.abs(d), h = hash(Math.round(mx * 31), Math.round(mz * 29)); let k;
          k = mix(GR[Math.floor(h * 4)], DRY, cl(noise(mx * .11, mz * .13 + 20) * 1.7 - .75) * .75);
          if (mx > W0) k = mix(k, FOREST, sst(W0, W0 + 14, mx) * .55);
          if (d > 6 && d < 34 && mx > F0 && mx < F1) k = mix(k, FIELD, .8); if (d < -36 || d > 44) k = mix(k, FOREST, .45);
          const rut = Math.abs(ad - .62) < .3 ? .1 : 0; k = mix(k, mix(EARTH[Math.floor(h * 3)], MUD, rut * 2.2), sst(1.95, 1.2, ad + (h - .5) * .5));
          if (my < .15 && Math.abs(mz - zr(mx)) < HW + 3.4) k = mix(k, SAND, sst(.05, -.45, my)); if (my < WATER) k = MUD;
          const j2 = .95 + h * .1; for (const v of t) { pos.push(v[0], v[1], v[2]); col.push(k[0] * j2, k[1] * j2, k[2] * j2); }
        }
      }
      const m = new T.Mesh(geo({ pos, col }), M); m.receiveShadow = true; g.add(m);
    }
    // хати, тини, городи
    const huts = []; for (let i = 0, x = 3; x < V + 6; i++, x += q(8.5, 11)) { const sd = i % 3 === 2 ? 1 : -1, z = pz(x) + sd * (sd > 0 ? q(12.5, 14) : q(6.3, 6.9)), nm = i % 3 === 0 ? 'hut2' : 'hut', ry = (sd > 0 ? PI : 0) + q(-.18, .18); if (place(nm, x, z, 2.9, ry, sd > 0 ? 1 : .84)) { huts.push([x, z, sd]); smoke.push(V3(x + .4, land(x, z) + 4.3, z)); } }
    for (let i = 0; i < 9; i++) { const x = q(-16, V + 10), z = pz(x) + q(17, 30); if (place(i % 2 ? 'hut' : 'hut2', x, z, 3.2, PI + q(-.5, .5), 1)) smoke.push(V3(x, land(x, z) + 4.3, z)); }
    for (let x = -14; x < V + 4; x += 2.02) { const z = pz(x) + 3.5; if (hash(Math.round(x * 3), 4) < .78 && !evx.some(e => Math.abs(e - x) < 2.6)) { const a = -Math.atan2(pz(x + 1) - pz(x - 1), 2); put('fence', x, z, a, 1, 1, null, 0, .05); if (hash(Math.round(x * 7), 9) > .78) put('pots', x, z, a, 1, 1, null, 0, .05); } }
    for (let x = -6; x < V; x += 2.02) if (Math.floor(x / 9) % 2 === 0) put('fence', x, pz(x) - 3.7, -Math.atan2(pz(x + 1) - pz(x - 1), 2), .9, .8, null, 0, .05);
    for (const [x, z, sd] of huts) { if (sd > 0) { place('wood', x + 4.1, z - 1.6, .7, q(-.3, .3)); place('apple', x - 4.4, z - .6, 1, q(0, 6), q(.9, 1.2)); } else { place('stack', x + 4.4, z + .6, 1.1, 0, .8); } if (Q() < .6) for (let k = 0; k < 3; k++) put('hen', x + q(-3, 3), pz(x) + sd * q(2.4, 3.1), q(0, 6), 1); if (Q() < .5) place('hive', x + q(-3, 3), z + sd * 3.6, .4, sd > 0 ? PI / 2 : -PI / 2, 1); }
    place('well', V * .52, pz(V * .52) - 5.4, 1.6, .3); place('cart', V * .8, pz(V * .8) + 5.4, 1.4, .5);
    for (const x of [V * .3, V * 1.25]) { const z = zr(x) + HW + .3; put('jetty', x, z, 0, 1, 1, WATER + .1); put('boat', x + 1.5, z - 2.2, .15 + PI / 2, 1, 1, WATER - .1); }
    for (let i = 0; i < 5; i++) { const x = V * .3 + 5 + i * .75 + q(-.2, .2), z = zr(x) + HW + 1.6 + q(-.7, .7); put('goose', x, z, q(-1, 1), 1); }
    // поле: пшениця, снопи, стоги, опудало
    for (let i = 0; i < 26; i++) { const x = q(F0 + 1, F1 - 1), z = pz(x) + q(5, 15); if (i < 5) place('stack', x, z + 6, 1.4, 0, q(.9, 1.25)); else { put('sheaf', x, z, q(0, 3)); if (i % 2) put('sheaf', x + .45, z + .2, 1, .95); } }
    place('scare', (F0 + F1) / 2, pz((F0 + F1) / 2) + 6.5, .6, -2.4, 1.1);
    for (let i = 0; i < 620; i++) { const x = q(F0, F1), z = pz(x) + (i % 4 ? q(3.2, 8) : q(8, 15)); put('wheat', x, z, q(0, 6), q(.9, 1.2), q(.8, 1.1), null, 1); }
    // дерева й кущі
    const tree = (nm, x, z, sc, rad) => { const d = z - pz(x); return !(d > 0 && d < 11.5) && !(d < 0 && d > -7.5 && x > LX - 9 && x < LX + 12) && place(nm, x, z, rad, q(0, TAU), sc, sc * q(.92, 1.15), .12); };
    for (let i = 0; i < 30; i++) { const x = q(-24, W0), z = pz(x) + (i % 3 ? -q(4.6, 11) : q(12, 28)); tree(Q() < .5 ? 'birch' : 'oak', x, z, q(.8, 1.25), 1.2); }
    for (let i = 0; i < 92; i++) { const x = W0 + 3 + (X1 - W0 - 4) * Math.pow(Q(), .85), sd = Q() < .45 ? -1 : 1, z = pz(x) + sd * (sd < 0 ? 3.8 + Math.pow(Q(), 1.1) * 9 : 12 + Math.pow(Q(), 1.25) * 24); tree(Q() < .62 ? 'spruce' : Q() < .5 ? 'birch' : 'oak', x, z, q(.85, 1.5), 1); }
    for (let i = 0; i < 70; i++) { const x = q(X0, X1), z = zr(x) - HW - 3 - Math.pow(Q(), 1.3) * 34; put(Q() < .4 ? 'spruce' : Q() < .5 ? 'oak' : 'birch', x, z, q(0, 6), q(.9, 1.6), q(.9, 1.7), null, 0, .2); }
    for (let i = 0; i < 46; i++) { const x = q(X0, X1), z = pz(x) + (Q() < .5 ? -1 : 1) * q(3, 13); place('bush', x, z, .7, q(0, 6), q(.6, 1.25)); }
    for (let i = 0; i < 40; i++) { const x = q(X0, X1), sd = Q() < .5 ? -1 : 1, z = i % 2 ? pz(x) + sd * q(2.4, 9) : zr(x) + HW + q(-.6, .9), k = q(.14, .5); put(Q() < .5 ? 'stone' : 'stone2', x, z, q(0, 6), k, k, null, 0, k * .2); }
    for (let i = 0; i < 95; i++) { const x = q(X0, X1), sd = i % 3 ? 1 : -1; if (noise(x * .16, 3) < .36) continue; put('reed', x, zr(x) + sd * (HW + q(-.7, .5)), q(0, 6), q(.75, 1.2), q(.8, 1.2), WATER - .15, 1); }
    // вовче лігво наприкінці
    for (let i = 0; i < 13; i++) { const a = -1.5 + i * .26, x = LX + 11.5 + Math.cos(a) * 4 + q(-.4, .4), z = pz(x) + Math.sin(a) * 7.5, k = q(1.1, 2.4); if (Math.abs(z - pz(x)) > 2) put(i % 2 ? 'stone' : 'stone2', x, z, q(0, 6), k, k * q(.9, 1.4), null, 0, k * .2); } for (let i = 0; i < 6; i++) put('bones', LX + q(1, 9), pz(LX) + (i % 2 ? 1 : -1) * q(1.6, 3.4), q(0, 6), q(.8, 1.2));
    // трава й квіти
    const GN = coarse ? 3000 : 4200; for (let i = 0; i < GN; i++) { const x = q(X0, X1), sd = Q() < .5 ? -1 : 1, d = 1.75 + Math.pow(Q(), 1.7) * 9, z = pz(x) + sd * d; if (Math.abs(z - zr(x)) < HW + .6 || sd > 0 && d > 3 && x > F0 && x < F1) continue; const k = q(.7, 1.35); put('grass', x, z, q(0, 6), k, k * q(.8, 1.3), null, 1); }
    for (let i = 0; i < 520; i++) { const x = q(X0, X1), d = 1.9 + Math.pow(Q(), 1.5) * 7, z = pz(x) + (Q() < .5 ? -1 : 1) * d; if (Math.abs(z - zr(x)) < HW + 1) continue; put('fl' + (1 + Math.floor(cl(noise(x * .2, z * .2) * 1.3 - .15, 0, .99) * 4)), x, z, q(0, 6), q(.8, 1.3), q(.8, 1.3), null, 1); }
    // об'єкти подій
    for (const e of r.ev) {
      if (e.t === 'pack' || e.t === 'boss') continue; const o = evObj(e, r); if (o) { g.add(o.g); ev.push(o); }
    }
    for (let c = 0; c < n; c++) { if (st[c].pos.length) { const m = new T.Mesh(geo(st[c], 'aw'), MW); m.castShadow = m.receiveShadow = true; g.add(m); } if (gs[c].pos.length) { const m = new T.Mesh(geo(gs[c], 'aw'), MW); m.receiveShadow = true; g.add(m); } }
    // ріка
    { const pos = [], uv = [], idx = [], nw = Math.ceil((X1 - X0) / 2), C = 8; for (let i = 0; i <= nw; i++) { const x = X0 + i * 2; for (let j = 0; j <= C; j++) { const k = j / C * 2 - 1; pos.push(x, WATER, zr(x) + k * (HW + 1.6)); uv.push(k, 0); if (i && j) { const a = i * (C + 1) + j, b = a - C - 1; idx.push(b - 1, a - 1, b, b, a - 1, a); } } }
      const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); wg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); wg.setIndex(idx); const m = new T.Mesh(wg, waterM); m.renderOrder = 2; g.add(m); }
    scene.add(g); world = { g, r, n: r.n, L: r.L, smoke, ev, glow, X0, X1 };
  }
  const waterM = new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide,
    vertexShader: 'varying vec3 vW; varying float vK; uniform float uT; void main(){ vK=uv.x; vec4 w=modelMatrix*vec4(position,1.); w.y+=.035*sin(w.x*.9+uT*1.6+sin(w.z*.7))+.02*sin(w.z*1.7-uT*1.9); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: SKY + `uniform sampler2D uN; uniform float uT; uniform vec3 uDeep,uShal,uAmb,uLight,uCam; varying vec3 vW; varying float vK;
void main(){ vec3 V=uCam-vW; float D=length(V); V/=D; vec2 p=vW.xz; vec4 a=texture2D(uN,vec2((p.x-uT*.75)*.045,p.y*.09)),b=texture2D(uN,vec2((p.x-uT*1.3)*.11+.3,p.y*.2+p.x*.02)),c=texture2D(uN,vec2((p.x-uT*.5)*.3,p.y*.42+uT*.06));
 float far=1./(1.+D*.03); vec2 g=((a.rg-.5)*.7+(b.rg-.5)*.7+(c.rg-.5)*.8*far)*mix(.25,.62,far); vec3 N=normalize(vec3(g.x,1.,g.y)); float F=.04+.96*pow(1.-max(dot(N,V),0.),4.2); vec3 R=reflect(-V,N); R.y=abs(R.y);
 vec3 rf=skyc(R); float bk=smoothstep(.3,.08,R.y+(a.b-.5)*.16)*.62; rf=mix(rf,mix(vec3(.2,.32,.17),uHor,.3)*(.5+uLight*.55),bk);
 float e=abs(vK); vec3 col=mix(mix(uDeep,uShal,smoothstep(.35,1.,e)*.85+(b.b-.5)*.35+.08),rf,clamp(F,0.,.9)); float sp=max(dot(R,uSun),0.); col+=uGlow*(pow(sp,240.)*2.2+pow(sp,28.)*.22);
 float lace=texture2D(uN,vec2((p.x-uT*.6)*.16,p.y*.24)).a*.6+c.a*.4; float sh=smoothstep(.72,.9,e+(a.b-.5)*.18+.02*sin(uT*1.1+p.x)); float k=smoothstep(1.05-sh*.75,1.2-sh*.6,lace+.18)*sh+smoothstep(.93,1.,lace)*smoothstep(.6,.9,a.b)*.35; col=mix(col,clamp(uAmb*.7+uLight*.5,0.,1.),clamp(k,0.,1.)*.8);
 vec3 dr=-V; dr.y=max(dr.y,0.); gl_FragColor=vec4(mix(col,skyc(normalize(dr)),fogf(D)),1.); }` });

  /* ---------- небо, обрій, далекий Київ ---------- */
  const sky = new T.Mesh(new T.SphereGeometry(500, 24, 16), new T.ShaderMaterial({ uniforms: U, side: T.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; gl_Position.z=p.w*.99999; }',
    fragmentShader: SKY + `uniform sampler2D uN; uniform float uT; varying vec3 vD; void main(){ vec3 d=normalize(vD); vec3 c=skyc(d); float a=max(dot(d,uSun),0.); c=mix(c,uGlow*.35+vec3(.72,.7,.62),smoothstep(.9982,.9989,a)); c+=uGlow*pow(a,300.)*.5;
 if(d.y>.01){ vec2 q=d.xz/(d.y+.18); vec2 w=vec2(uT*.0022,uT*.001); float n=texture2D(uN,q*.07+w).b*.62+texture2D(uN,q*.19-w*1.6+.4).b*.28+texture2D(uN,q*.5+w*2.).b*.12; float cv=smoothstep(.56,.86,n); float n2=texture2D(uN,(q+uSun.xz*.3)*.07+w).b; vec3 cc=mix(mix(uTop,uHor,.45)*.92,mix(uHor,vec3(1.),.5)+uGlow*.25*pow(a,3.),clamp(.6+(n-n2)*1.6,0.,1.)); c=mix(c,cc,cv*smoothstep(.02,.2,d.y)*.88); } gl_FragColor=vec4(c,1.); }` }));
  sky.frustumCulled = false; sky.renderOrder = 5; scene.add(sky);
  const farG = new T.Group(); scene.add(farG);
  for (const [R0, k, hh, sd] of [[330, .8, 30, 3], [250, .62, 17, 9]]) {
    const pos = [], idx = [], n = 120; for (let i = 0; i <= n; i++) { const a = TAU * i / n, y = hh * (.3 + .7 * noise(i * .24, sd)) + 2 * hash(i, sd); pos.push(Math.cos(a) * R0, -30, Math.sin(a) * R0, Math.cos(a) * R0, y, Math.sin(a) * R0); if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2, i * 2 + 1, i * 2 - 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: Object.assign({ k: { value: k } }, U), side: T.DoubleSide, vertexShader: 'varying vec3 vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: SKY + 'uniform float k; uniform vec3 uAmb; varying vec3 vD; void main(){ vec3 d=normalize(vec3(vD.x,max(vD.y*.4,0.),vD.z)); gl_FragColor=vec4(mix(vec3(.24,.38,.26)*(.5+uAmb*.8),skyc(d),k),1.); }' })); m.frustumCulled = false; m.renderOrder = 1; farG.add(m);
  }
  {  // Київ на горі: вали, терем, Софія із золотими банями
    const p = [[boulder(3, 2, 5), two(0x5e7f46, 0x6f8d4e), TR(0, -6, 0, 0, 0, 0, 34, 15, 26)]]; for (let i = 0; i < 26; i++) { const a = PI * .55 + i * .165; p.push([Box(3.6, 3.2, 1.2), 0x8a6a4a, TR(Math.cos(a) * 20, 7, Math.sin(a) * 15, 0, -a + PI / 2)]); if (i % 5 === 0) p.push([Box(2.8, 6.4, 2.8), 0x7c5c3e, TR(Math.cos(a) * 20, 8.4, Math.sin(a) * 15)], [Cone(2.5, 2.4, 4), 0x9a7a4a, TR(Math.cos(a) * 20, 12.6, Math.sin(a) * 15, 0, PI / 4)]); }
    p.push([Box(9, 7, 8), 0xf3ead8, TR(0, 11, 0)]); for (const [x, z, h, r] of [[0, 0, 18.6, 2.1], [-3, 2.6, 16.4, 1.3], [-3, -2.6, 16.4, 1.3], [3, 2.6, 16.4, 1.3], [3, -2.6, 16.4, 1.3]]) p.push([Cyl(r * .85, r * .85, 3.4, 8), 0xf3ead8, TR(x, h - 2.6, z)], [Ball(r, 1), 0xf0b83a, TR(x, h, z, 0, 0, 0, 1, 1.05, 1), .02], [Cone(r * .3, r * 1.1, 6), 0xffd768, TR(x, h + r * 1.4, z)]);
    for (let i = 0; i < 9; i++) { const a = i * .7, r = 9 + hash(i, 2) * 5; p.push([Box(3.4, 3, 3), log, TR(Math.cos(a) * r, 7.5, Math.sin(a) * r, 0, a)], [Cone(2.9, 2.2, 4), 0xb8924e, TR(Math.cos(a) * r, 10, Math.sin(a) * r, 0, a + PI / 4)]); }
    const m = new T.Mesh(geo(raw(p)), wmat()); m.material.onBeforeCompile = (f => sh => { f(sh); sh.fragmentShader = sh.fragmentShader.replace('fogf(ds)', '.56'); })(m.material.onBeforeCompile); m.material.customProgramCacheKey = () => 'kyiv'; m.position.set(142, 9, -128); m.scale.setScalar(1.35); m.rotation.y = .5; m.renderOrder = 2; farG.add(m);
  }

  /* ---------- люди й звірі: скелет і частини ---------- */
  function rig(joints, parts) {   // joints: [батько, x, y, z]
    const r = raw(parts), g = geo(r), n = r.aux.length, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = r.aux[i]; sw[i * 4] = 1; } g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4));
    const bones = joints.map(([p, x, y, z]) => { const b = new T.Bone(); b.position.set(x - (p < 0 ? 0 : joints[p][1]), y - (p < 0 ? 0 : joints[p][2]), z - (p < 0 ? 0 : joints[p][3])); return b; }); joints.forEach(([p], i) => { if (p >= 0) bones[p].add(bones[i]); });
    const mat = wmat({ side: T.DoubleSide }); const m = new T.SkinnedMesh(g, mat); m.add(bones[0]); m.bind(new T.Skeleton(bones)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    const root = new T.Group(); root.add(m); return { root, m, mat, b: bones, rest: bones.map(b => b.position.clone()), t: joints.map(() => [0, 0, 0]), dispose() { g.dispose(); mat.dispose(); m.skeleton.dispose(); } };
  }
  const HJ = [[-1, 0, .92, 0], [0, 0, 1, 0], [1, 0, 1.45, 0], [1, 0, 1.37, -.25], [3, 0, 1.09, -.29], [1, 0, 1.37, .25], [5, 0, 1.09, .29], [0, 0, .9, -.11], [7, 0, .49, -.11], [0, 0, .9, .11], [9, 0, .49, .11], [1, -.14, 1.4, 0]];
  const STEEL = [0x8a7a68, 0x9aa0a6, 0xb4bcc4, 0xcdd5dc, 0xf0d48a, 0xffe08a];
  function weapon(type, tier, acc) {   // уздовж +y від долоні
    const w = 0x6a472c, st = STEEL[Math.min(5, tier | 0)], a = acc ? acc : tier >= 4 ? 0xe8b53c : 0x5a4030, P = [];
    const pole = (l, r = .025, y0 = 0) => P.push([Cyl(r, r, l, 5), w, TR(0, y0 + l / 2 - .25, 0)]), blade = (l, wd, y = .12) => { P.push([Box(wd, l, .025), st, TR(0, y + l / 2, 0), .04], [Cone(wd * .72, wd * 1.6, 4), st, TR(0, y + l + wd * .6, 0, 0, PI / 4, 0, 1, 1, .35), .04]); };
    const hilt = (l = .16) => P.push([Box(.26, .05, .06), a, TR(0, .1, 0)], [Cyl(.02, .02, l, 5), w, TR(0, .02, 0)], [Ball(.04, 0), a, TR(0, -.08, 0)]);
    switch (type) {
      case 'sword': case 'royal': hilt(); blade(.78, .075); break; case 'claymore': hilt(.3); blade(1.15, .1); break; case 'shortsword': hilt(); blade(.5, .07); break; case 'dagger': hilt(.12); blade(.3, .05); break;
      case 'saber': hilt(); for (let i = 0; i < 4; i++) P.push([Box(.07, .24, .024), st, TR(.02 + i * i * .022, .22 + i * .21, 0, 0, 0, -i * .11), .04]); break;
      case 'axe': case 'handaxe': case 'axe2': { const k = type === 'axe2' ? 1.35 : type === 'handaxe' ? .8 : 1; pole(.95 * k); P.push([Box(.24 * k, .2 * k, .035), st, TR(.13 * k, .58 * k, 0), .04], [Box(.07, .36 * k, .03), st, TR(.25 * k, .57 * k, 0), .04]); if (type === 'axe2') P.push([Box(.24, .28, .035), st, TR(-.15, .78, 0)]); break; }
      case 'halberd': pole(2, .028, -.35); P.push([Box(.26, .28, .035), st, TR(.14, 1.2, 0)]); P.push([Cone(.05, .38, 4), st, TR(0, 1.55, 0)]); break;
      case 'mace': case 'flail': case 'hammer': case 'warpick': pole(.8); if (type === 'hammer') P.push([Box(.36, .18, .18), st, TR(0, .6, 0)]); else if (type === 'warpick') P.push([Cone(.05, .36, 4), st, TR(.2, .56, 0, 0, 0, -PI / 2)], [Box(.14, .1, .1), st, TR(-.06, .56, 0)]); else { P.push([Ball(.12, 1), st, TR(0, .62, 0)]); for (let i = 0; i < 6; i++) P.push([Cone(.03, .09, 4), a, TR(Math.cos(i * 1.05) * .13, .62, Math.sin(i * 1.05) * .13, 0, -i * 1.05, -PI / 2)]); } break;
      case 'spear': case 'javelin': case 'trident': case 'pitchfork': { const l = type === 'javelin' ? 1.4 : 2; pole(l, .024, -.4); const y = l - .62; if (type === 'trident' || type === 'pitchfork') { P.push([Box(.26, .03, .03), st, TR(0, y, 0)]); for (const x of [-.12, 0, .12]) P.push([Cone(.02, .3, 4), st, TR(x, y + .16, 0)]); } else P.push([Cone(.06, .34, 4), st, TR(0, y + .14, 0, 0, PI / 4, 0, 1, 1, .5)], [Cyl(.035, .035, .08, 5), a, TR(0, y - .02, 0)]); break; }
      case 'hoe': case 'scythe': pole(1.5, .024, -.3); P.push([Box(type === 'scythe' ? .6 : .26, .08, .03), st, TR(type === 'scythe' ? .28 : .12, .95, 0, 0, 0, -.25)]); break;
      case 'bow': for (let i = -3; i <= 3; i++) P.push([Box(.035, .2, .035), acc || (tier > 3 ? 0xb8863c : 0x8a5a34), TR(.18 - i * i * .02, i * .18, 0, 0, 0, i * .12)]); P.push([Box(.008, 1.12, .008), 0xe8e0cc, TR(0, 0, 0)]); break;
      case 'crossbow': P.push([Box(.06, .7, .07), w, TR(0, .15, 0)], [Box(.7, .05, .04), st, TR(0, .42, 0)], [Box(.6, .008, .008), 0xe8e0cc, TR(0, .32, 0)]); break;
      default: P.push([Cyl(.07, .035, .72, 6), two(0x8a6240, 0x6a4628), TR(0, .3, 0), .08], ...(tier >= 2 ? [0, 1, 2, 3].map(i => [Cone(.022, .08, 4), st, TR(Math.cos(i * 1.6) * .08, .5 + (i % 2) * .08, Math.sin(i * 1.6) * .08, 0, -i * 1.6, -PI / 2)]) : []));
    }
    return P;
  }
  function human(L) {
    const skin = L.skin || 0xe3b48e, hair = L.hair || 0x6b4423, sty = L.body || 'shirt', main = L.bodyMain || { shirt: 0xf0e8d6, leather: 0x7a4f30, chain: 0x8e3a34, lamellar: 0x7a2f2f, royal: 0xa8242c, rags: 0x6a5a48 }[sty] || 0xe8e0cc, trim = L.acc && L.acc.body || { shirt: 0xb8322a, leather: 0x3a261a, royal: 0xf0b83a, lamellar: 0xd9a441 }[sty] || 0x5a4030, p = [];
    const metal = 0xa9b0b8, plate = sty === 'chain' ? two(0x9aa2aa, 0x7e868e) : null, legC = sty === 'royal' ? 0x3a2a4a : sty === 'shirt' || sty === 'rags' ? 0xcbbd9e : 0x5a4a3c, bt = { lapti: 0xb89a62, shoes: 0x6a4428, boots: 0x7a2f22, iron: 0x9aa2aa, royal: 0xb8322a }[L.boots] || skin;
    // тулуб
    p.push([Cyl(.21, .2, .48, 8), plate || main, TR(0, 1.2, 0, 0, 0, 0, .82, 1, 1.12), .05, 1], [Cyl(.2, .3, .44, 8, true), plate || main, TR(0, .84, 0, 0, 0, 0, .9, 1, 1.05), .05, 0], [Cyl(.225, .225, .07, 8), sty === 'royal' ? 0xf0b83a : 0x4a3020, TR(0, .99, 0, 0, 0, 0, .86, 1, 1.12), .02, 0], [Box(.05, .08, .1), 0xd9a441, TR(.19, .99, 0), 0, 0], [Cyl(.305, .31, .055, 8, true), trim, TR(0, .64, 0, 0, 0, 0, .9, 1, 1.05), .03, 0]);
    if (plate) p.push([Cyl(.25, .32, .16, 8, true), main, TR(0, .6, 0, 0, 0, 0, .9, 1, 1.05), .05, 0]);
    if (sty === 'shirt') p.push([Box(.02, .3, .09), trim, TR(.178, 1.28, 0, 0, 0, .04), 0, 1], [Cyl(.1, .12, .05, 7), trim, TR(0, 1.44, 0), .02, 1]);
    if (sty === 'leather') p.push([Box(.06, .56, .06), 0x3a261a, TR(.17, 1.22, 0, .6), 0, 1], [Box(.06, .56, .06), 0x3a261a, TR(-.17, 1.22, 0, -.6), 0, 1]);
    if (sty === 'lamellar' || sty === 'royal') for (let k = 0; k < 4; k++) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + k * .3; p.push([Box(.03, .12, .12), sty === 'royal' ? (k % 2 ? 0xf0b83a : 0xc9d0d6) : two(0xb9c1c9, 0x8f98a2), TR(Math.cos(a) * .185, 1.02 + k * .11, Math.sin(a) * .245, 0, -a), .06, 1]); }
    // ноги
    for (const [b, z] of [[7, -.11], [9, .11]]) p.push([Cyl(.095, .075, .46, 6), legC, TR(0, .69, z), .04, b], [Cyl(.07, .062, .36, 6), L.boots === 'lapti' ? 0xd8cbb0 : bt, TR(0, .3, z), .05, b + 1], [Box(.27, .1, .13), bt, TR(.05, .06, z), .05, b + 1]);
    // руки
    const sl = plate || main, glove = sty === 'lamellar' || sty === 'royal' ? 0x9aa2aa : null;
    for (const [b, z] of [[3, -.27], [5, .27]]) { p.push([Ball(.1, 1), plate || (sty === 'lamellar' || sty === 'royal' ? metal : main), TR(0, 1.37, z), .05, b], [Cyl(.068, .062, .3, 6), sl, TR(0, 1.23, z * 1.04), .05, b], [Cyl(.062, .055, .24, 6), glove || sl, TR(0, .98, z * 1.08), .05, b + 1], [Cyl(.063, .063, .045, 6), glove ? 0xd9a441 : trim, TR(0, .88, z * 1.08), .02, b + 1], [Ball(.06, 0), L.claws ? 0x8a9a92 : skin, TR(.01, .81, z * 1.08), .03, b + 1]); if (L.claws) for (const k of [-.03, 0, .03]) p.push([Cone(.013, .13, 3), 0xe8e4d8, TR(.05, .74, z * 1.08 + k, 0, 0, 2.7), 0, b + 1]); }
    // голова
    p.push([Cyl(.06, .07, .1, 6), skin, TR(0, 1.47, 0), .02, 2], [Ball(.155, 1), skin, TR(.01, 1.64, 0, 0, 0, 0, .98, 1.1, .92), .025, 2], [Box(.05, .06, .045), skin, TR(.165, 1.62, 0), 0, 2], [Box(.02, .035, .032), L.claws ? 0xffd23a : 0x1e1612, TR(.148, 1.665, .055), 0, 2], [Box(.02, .035, .032), L.claws ? 0xffd23a : 0x1e1612, TR(.148, 1.665, -.055), 0, 2], [Box(.025, .018, .06), hair, TR(.146, 1.705, .055, .12), 0, 2], [Box(.025, .018, .06), hair, TR(.146, 1.705, -.055, -.12), 0, 2]);
    p.push([Ball(.168, 1), hair, TR(-.03, 1.69, 0, 0, 0, .25, .95, .95, 1), .08, 2]);
    if (L.beard) p.push([Cone(.115, .25, 6), hair, TR(.085, 1.49, 0, 0, 0, PI + .28, 1, 1, .95), .1, 2], [Box(.04, .03, .13), hair, TR(.155, 1.585, 0), .05, 2]); else p.push([Box(.02, .014, .055), 0x9a4a3a, TR(.152, 1.565, 0), 0, 2]);
    const hs = L.helm, ha = L.acc && L.acc.helm;
    if (hs === 'cap') p.push([Cyl(.17, .185, .09, 8), 0x6a4a30, TR(-.005, 1.75, 0), .12, 2], [Ball(.15, 1), ha || 0x9a3b2c, TR(-.01, 1.8, 0, 0, 0, 0, 1, .8, 1), .05, 2]);
    else if (hs === 'fur') p.push([Cyl(.19, .2, .12, 8), 0x4a3526, TR(-.005, 1.76, 0), .2, 2], [Cone(.15, .22, 7), 0x7a2f2a, TR(-.01, 1.9, 0), .05, 2]);
    else if (hs) { const m = hs === 'royal' ? 0xf0c04a : metal; p.push([Cyl(.18, .185, .1, 9), m, TR(-.005, 1.74, 0), .05, 2], [Cone(.182, .3, 9), m, TR(-.005, 1.93, 0), .07, 2], [Cyl(.19, .19, .03, 9), ha || 0xd9a441, TR(-.005, 1.71, 0), .02, 2], [Cyl(.012, .02, .12, 4), ha || 0xd9a441, TR(-.005, 2.12, 0), 0, 2]); if (hs === 'nasal' || hs === 'aventail') p.push([Box(.02, .15, .035), m, TR(.175, 1.65, 0), 0, 2]); if (hs === 'aventail' || hs === 'royal') p.push([new T.CylinderGeometry(.185, .24, .24, 9, 1, true, 2.2, 4.9), plate || two(0x9aa2aa, 0x7e868e), TR(-.01, 1.57, 0, 0, -PI / 2 + .02, 0), .06, 2]); if (hs === 'royal') p.push([Box(.02, .3, .02), 0xb8322a, TR(-.03, 2.2, 0, 0, 0, .5), 0, 2]); }
    if (L.amulet) p.push([Ball(.035, 0), L.acc && L.acc.amulet || 0xe8b53c, TR(.19, 1.27, 0), 0, 1]);
    // зброя, щит, плащ
    const place = (parts, mat, b) => parts.forEach(q => p.push([q[0], q[1], mat.clone().multiply(q[2] || new T.Matrix4()), q[3], b]));
    const ranged = L.wType === 'bow' || L.wType === 'crossbow';
    if (L.wType) { const w = weapon(L.wType, L.wTier || 1, L.acc && L.acc.weapon); if (L.wType === 'bow') place(w, TR(.04, .8, -.31, 0, 0, PI / 2 * 0 - PI / 2 + 1.5), 4); else if (L.wType === 'crossbow') place(w, TR(.06, .8, .31, 0, 0, -.1), 6); else place(w, TR(.02, .8, .31, 0, 0, -1.2), 6); }
    if (L.off) place(weapon(L.off.type, L.off.tier, L.acc && L.acc.off), TR(.02, .8, -.31, 0, 0, -1.2), 4);
    if (L.shield && !ranged) { const s = L.shield, ca = L.acc && L.acc.shield, Y = .98, Z = -.4; if (s === 'kite' || s === 'royal') { const c = s === 'royal' ? 0xb8322a : 0x2f5a9a; p.push([Cyl(.3, .3, .05, 10), c, TR(.04, Y + .1, Z, PI / 2), .04, 4], [Cone(.29, .62, 10), c, TR(.04, Y - .25, Z, PI, 0, 0, 1, 1, .09), .04, 4], [Box(.05, .8, .07), ca || 0xf0e4c0, TR(.04, Y, Z - .03), 0, 4], [Box(.5, .05, .07), ca || 0xf0e4c0, TR(.04, Y + .14, Z - .03), 0, 4]); } else { const c = s === 'wicker' ? two(0xb0925c, 0x8a6c3e) : s === 'rimmed' ? 0x2f5a9a : 0xb8322a; p.push([Cyl(.36, .36, .05, 14), c, TR(.04, Y, Z, PI / 2), .06, 4], [new T.TorusGeometry(.355, .025, 5, 14), s === 'wicker' ? 0x6a4a2c : metal, TR(.04, Y, Z), .03, 4], [Ball(.09, 1), ca || metal, TR(.04, Y, Z - .03), .03, 4]); if (s !== 'wicker') for (let i = 0; i < 4; i++) p.push([Box(.045, .25, .055), 0xf0e4c0, TR(.04 + Math.cos(i * PI / 2 + .78) * .2, Y + Math.sin(i * PI / 2 + .78) * .2, Z - .005, 0, 0, i * PI / 2 - .78), 0, 4]); } }
    if (L.cloak) p.push([new T.CylinderGeometry(.235, .3, .52, 7, 1, true, PI * 1.5 - 1.25, 2.5), L.cloak, TR(-.01, 1.18, 0, 0, 0, -.05), .05, 11], [new T.CylinderGeometry(.3, .4, .5, 7, 1, true, PI * 1.5 - 1.2, 2.4), L.cloak, TR(-.035, .69, 0, 0, 0, -.05), .08, 11], [Cyl(.15, .25, .1, 8), L.cloak, TR(-.01, 1.42, 0), .05, 1], [Ball(.04, 0), 0xf0b83a, TR(.13, 1.4, .1), 0, 1]);
    if (L.staff) place([[Cyl(.022, .03, 1.75, 5), 0x7a5636, TR(0, 0, 0)], [Ball(.06, 0), 0x9a7a4a, TR(0, .9, 0)]], TR(.06, .9, .33), 6);
    const r = rig(HJ, p); r.kind = 'human'; r.w = L.wType; return r;
  }
  const BP = { wolf: [0x8d8f94, 0x5d5f66, 0xc2c0ba, 0xffc83a], darkwolf: [0x454954, 0x22242c, 0x747883, 0xff4a26], lynx: [0xc49a62, 0x8a6238, 0xe8d8b8, 0x9ae04a], werewolf: [0x5a4a42, 0x2e2622, 0x8a7a6e, 0xffb02a], ashwolf: [0x6a6664, 0x3a3838, 0x9a9490, 0xff7a3a], whitewolf: [0xe4e8ec, 0xaab4be, 0xffffff, 0x6ac4ff], boar: [0x6a4a38, 0x3a2820, 0x8e6c58, 0x20140e], direboar: [0x4a3a34, 0x1e1612, 0x7a6258, 0xff5a3a], ironboar: [0x5c626c, 0x2c3038, 0x8a929c, 0xff5a3a], bear: [0x7a5238, 0x4a3022, 0xa07a5a, 0x1e1410], blackbear: [0x3a3230, 0x1c1816, 0x6a5a52, 0x1e1410], werebear: [0x6a4a4a, 0x3a2626, 0x9a7a70, 0xff5a3a], bog: [0x5f7a44, 0x36482a, 0x8aa060, 0xffe03a] };
  function beast(kind, pal, boss) {
    const c = BP[pal] || BP[kind] || BP.wolf, boar = kind === 'boar', bear = kind === 'bear' || kind === 'bog', fur = two(c[0], mixH(c[0], c[1], .45)), dk = c[1], bl = c[2], p = [];
    const H = boar ? .54 : bear ? .72 : .55, fx = boar ? .36 : .4, bx = -.42, W = boar ? .17 : bear ? .24 : .12, J = [[-1, 0, H, 0], [0, .38, H + .05, 0], [1, .62, H + (boar ? .02 : .2), 0], [2, .72, H + (boar ? -.08 : .12), 0], [0, fx, H - .06, -W], [4, fx, H * .48, -W], [0, fx, H - .06, W], [6, fx, H * .48, W], [0, bx, H - .04, -W], [8, bx - .03, H * .48, -W], [0, bx, H - .04, W], [10, bx - .03, H * .48, W], [0, -.58, H + .08, 0]];
    const lw = boar ? .062 : bear ? .11 : .05;
    if (boar) p.push([boulder(12, 1, 4), fur, TR(.02, H + .02, 0, 0, 0, 0, .6, .36, .31), .1, 0], [boulder(14, 1, 4), fur, TR(.3, H + .08, 0, 0, 0, 0, .34, .39, .31), .1, 1], [Ball(1, 1), bl, TR(0, H - .2, 0, 0, 0, 0, .45, .16, .22), .06, 0]);
    else if (bear) p.push([boulder(22, 1, 4), fur, TR(-.05, H + .1, 0, 0, 0, 0, .62, .42, .38), .1, 0], [boulder(24, 1, 4), fur, TR(.34, H + .16, 0, 0, 0, 0, .36, .4, .36), .1, 1]);
    else p.push([Ball(1, 1), fur, TR(-.2, H + .02, 0, 0, 0, .06, .44, .19, .165), .1, 0], [Ball(1, 1), fur, TR(.22, H + .05, 0, 0, 0, .12, .34, .25, .2), .1, 1], [Cyl(.11, .19, .34, 7), fur, TR(.47, H + .15, 0, 0, 0, -1), .1, 1], [Ball(1, 1), bl, TR(.02, H - .1, 0, 0, 0, 0, .42, .09, .12), .06, 0], [Cone(.13, .32, 6), bl, TR(.47, H + .01, 0, 0, 0, PI - .6), .08, 1], ...[0, 1, 2, 3, 4, 5].map(i => [Cone(.07, .24, 4), i % 2 ? dk : fur, TR(.34 - (i >> 1) * .1, H + .13 - (i >> 1) * .02, (i % 2 ? 1 : -1) * .14, (i % 2 ? 1 : -1) * 1.9, 0, .5), .12, 1]));
    // грива
    const mn = boar ? 9 : boss ? 9 : 7; for (let i = 0; i < mn; i++) { const x = .55 - i * (boar ? .11 : .085), y = H + (boar ? .38 - Math.abs(i - 3) * .025 : .27 - Math.max(0, i - 1) * .03); p.push([Cone(.055, boss || boar ? .26 : .2, 4), dk, TR(x, y - (boar || bear ? 0 : .02), (i % 2 - .5) * .05, 0, 0, .75), .15, i < 4 ? 1 : 0]); }
    // голова
    const hx = .7, hy = H + (boar ? -.01 : bear ? .24 : .27);
    if (boar) p.push([boulder(15, 1, 3), fur, TR(.68, H, 0, 0, 0, -.15, .27, .24, .2), .1, 2], [Cyl(.1, .15, .26, 7), fur, TR(.92, H - .07, 0, 0, 0, -PI / 2 - .15), .08, 2], [Cyl(.095, .1, .05, 7), 0xc08a80, TR(1.06, H - .09, 0, 0, 0, -PI / 2 - .15), .05, 2], ...[-1, 1].flatMap(s => [[Cone(.03, .2, 5), 0xf4ecd8, TR(.93, H - .03, s * .13, s * .45, 0, -.15), 0, 2], [Cone(.07, .16, 4), dk, TR(.6, H + .24, s * .12, s * .3, 0, .4), .1, 2], [Box(.03, .04, .025), c[3], TR(.84, H + .08, s * .13), 0, 2]]), [Box(.2, .05, .14), dk, TR(.9, H - .17, 0), .05, 3]);
    else { const k = bear ? 1.45 : 1; p.push([boulder(36, 1, 3), fur, TR(hx, hy, 0, 0, 0, 0, .17 * k, .155 * k, .145 * k), .1, 2], [Cyl(.045 * k, .082 * k, .28 * k, 6), fur, TR(hx + .22 * k, hy - .02, 0, 0, 0, -PI / 2 - .1), .08, 2], [Box(.05, .05, .07), 0x1a1614, TR(hx + .34 * k, hy + .01, 0), 0, 2], [Box(.2 * k, .035 * k, .085 * k), bl, TR(hx + .19 * k, hy - .09 * k, 0), .05, 3], ...[-1, 1].flatMap(s => [[bear ? Ball(.07, 0) : Cone(.055, .19, 4), dk, TR(hx - .05, hy + (bear ? .2 : .2), s * .085 * k, s * -.15, 0, .12), .1, 2], [Box(.03, .032, .028), c[3], TR(hx + .135 * k, hy + .055 * k, s * .085 * k), 0, 2], [Cone(.014, .07, 4), 0xf8f4e8, TR(hx + .27 * k, hy - .075 * k, s * .035 * k, 0, 0, PI), 0, 2], [boulder(38), fur, TR(hx - .06, hy - .06, s * .1 * k, 0, 0, 0, .1), .12, 2]])); }
    // лапи
    for (const [b, x, z] of [[4, fx, -W], [6, fx, W], [8, bx, -W], [10, bx, W]]) { const back = b > 7; p.push([Cyl(lw * (back ? 1.9 : 1.5), lw * 1.05, H * .56, 6), fur, TR(x, H * .72, z, 0, 0, back ? .12 : 0), .08, b], [Cyl(lw * 1.02, lw * .8, H * .46, 5), boar ? dk : fur, TR(x - (back ? .02 : 0), H * .25, z), .08, b + 1], [Box(lw * 2.8, .07, lw * 2.1), dk, TR(x + .03, .035, z), .05, b + 1]); }
    // хвіст
    if (boar) p.push([Cyl(.012, .02, .24, 4), dk, TR(-.62, H + .02, 0, 0, 0, .5), 0, 12]); else if (!bear) p.push([Ball(1, 1), fur, TR(-.74, H - .03, 0, 0, 0, .55, .21, .085, .08), .12, 12], [Cone(.075, .24, 6), dk, TR(-.96, H - .17, 0, 0, 0, 2.1), .1, 12]);
    const r = rig(J, p); r.kind = kind; r.H = H; return r;
  }
  function mixH(a, b, k) { const c = mix(rgb(a), rgb(b), k); return (Math.round(c[0] * 255) << 16) | (Math.round(c[1] * 255) << 8) | Math.round(c[2] * 255); }

  /* пози: t[i] = [x,y,z] кути; pose() плавно веде до цілі */
  const zero = r => { for (const a of r.t) a[0] = a[1] = a[2] = 0; };
  function apply(r, k) { for (let i = 0; i < r.b.length; i++) { const b = r.b[i].rotation, t = r.t[i]; b.x += (t[0] - b.x) * k; b.y += (t[1] - b.y) * k; b.z += (t[2] - b.z) * k; } }
  function animHuman(r, s, dt) {
    const t = r.t, T_ = U.uT.value + (r.seed || 0); zero(r); let k = 1 - Math.exp(-16 * dt), by = 0, lean = 0;
    const th = r.w === 'spear' || r.w === 'trident' || r.w === 'pitchfork' || r.w === 'javelin' || r.w === 'dagger' || r.w === 'halberd', bow = r.w === 'bow' || r.w === 'crossbow';
    t[5][2] = .35; t[6][2] = .65; t[3][2] = .2; t[4][2] = .55; t[3][0] = .1; t[5][0] = -.1;
    if (r.w === 'bow') { t[3][2] = .5; t[4][2] = .4; }
    if (s.dead != null) { const u = sst(0, 1, cl(s.dead)); t[0][2] = 1.5 * u; t[3][2] = -.8 * u; t[5][2] = -1 * u; t[7][2] = .3 * u; t[8][2] = -.5 * u; by = -.72 * u; k = 1; }
    else if (s.walk) { const f = r.ph, a = Math.sin(f), c = Math.cos(f); t[7][2] = .66 * a; t[9][2] = -.66 * a; t[8][2] = -.95 * Math.max(0, c); t[10][2] = -.95 * Math.max(0, -c); t[3][2] = .15 - .5 * a; t[4][2] = .5; if (!s.atk) { t[5][2] = .4 + .4 * a; t[6][2] = .6; } t[1][1] = .1 * a; t[1][2] = -.12; t[11][2] = -.35 - .1 * Math.sin(f * 2); by = .045 * Math.abs(c); }
    else { const b = Math.sin(T_ * 2.1); t[1][2] = -.02 + .02 * b; t[2][1] = .12 * Math.sin(T_ * .7); t[7][2] = .16; t[8][2] = -.12; t[9][2] = -.16; t[10][2] = -.08; t[3][2] += .04 * b; t[11][2] = -.06 + .03 * b; by = -.012 + .008 * b; }
    if (s.fight && !s.walk) { t[7][2] = .42; t[8][2] = -.5; t[9][2] = -.36; t[10][2] = -.28; by -= .05; t[1][2] = -.1; }
    if (s.block) { t[3][2] = 1.25; t[3][1] = -.5; t[4][2] = .75; t[1][2] = .1; lean = -.06; }
    if (s.dodge) { t[1][2] = .4; t[0][2] = .16; t[7][2] = .5; }
    if (s.atk != null) {
      const u = s.atk, w = sst(0, .5, u), h = sst(.48, .66, u), rc = sst(.75, 1, u); k = 1 - Math.exp(-34 * dt); t[7][2] = .5; t[8][2] = -.45; t[9][2] = -.42; t[10][2] = -.2;
      if (bow) { t[3][2] = 1.5; t[4][2] = .06; t[5][2] = 1.35; t[6][2] = lerp(.2, 1.7, w) * (1 - h); t[1][1] = -.35; }
      else if (s.alt) { t[5][2] = lerp(1.3, -.2, w) + h * 1.2; t[5][0] = -.9 * w + h * 1.3 - .4 * rc; t[6][2] = .9 - h * .6; t[1][1] = -.6 * w + 1.15 * h - .5 * rc; t[1][2] = -.12; }
      else if (th) { t[5][2] = lerp(.5, -.5, w) + h * 2 - rc * .9; t[6][2] = lerp(.7, 1.7, w) - h * 1.75 + rc * .5; t[1][1] = -.4 * w + .8 * h - .35 * rc; t[1][2] = -.12 - .18 * h; }
      else { t[5][2] = lerp(.4, 2.75, w) - h * 2.35 + rc * .1; t[6][2] = lerp(.6, 1.15, w) - h * .85; t[5][0] = -.25 * w + .35 * h; t[1][1] = -.4 * w + .7 * h - .3 * rc; t[1][2] = .12 * w - .38 * h; by -= .05 * h; }
      lean = -.12 * w + .34 * h * (1 - rc);
    }
    if (s.win) { t[5][2] = 2.7 + .12 * Math.sin(T_ * 6); t[6][2] = .2; t[1][2] = .08; by = .1 * Math.abs(Math.sin(T_ * 5)); }
    if (s.hurt) { t[1][2] += .3; t[2][2] += .25; lean -= .1; }
    apply(r, k); r.b[0].position.y = damp(r.b[0].position.y, r.rest[0].y + by, 20, dt); return lean;
  }
  function animBeast(r, s, dt) {
    const t = r.t, T_ = U.uT.value + (r.seed || 0); zero(r); let k = 1 - Math.exp(-18 * dt), by = 0, lean = 0;
    if (s.dead != null) { const u = sst(0, 1, cl(s.dead)); t[0][0] = 1.5 * u; for (const i of [4, 6, 8, 10]) t[i][2] = .5 * u; t[2][2] = -.4 * u; by = -(r.H - .2) * u; k = 1; }
    else if (s.walk) { const f = r.ph * 1.15, g = r.kind === 'wolf' ? 1 : .75; for (const [i, o] of [[4, 0], [6, .5], [8, 2.6], [10, 3.1]]) { t[i][2] = .75 * g * Math.sin(f + o); t[i + 1][2] = -.7 * Math.max(0, Math.cos(f + o)); } t[0][2] = .09 * Math.sin(f + .6); t[1][2] = -.08 * Math.sin(f); t[2][2] = .1 * Math.sin(f + 1); t[12][2] = .35 + .15 * Math.sin(f); by = .07 * Math.abs(Math.sin(f * .5 + .4)); }
    else { const b = Math.sin(T_ * 3); t[1][2] = -.1 + .02 * b; t[2][2] = .06 + .04 * b; t[2][1] = .15 * Math.sin(T_ * .9); t[3][2] = -.12 - .06 * b; t[12][2] = .1; t[12][1] = .3 * Math.sin(T_ * 2.3); t[4][2] = .1; t[8][2] = -.12; by = -.01; }
    if (s.atk != null) { const u = s.atk, w = sst(0, .48, u), h = sst(.46, .64, u), rc = sst(.74, 1, u); k = 1 - Math.exp(-34 * dt); t[0][2] = (-.16 * w + .5 * h) * (1 - rc); t[1][2] = .12 * h; t[2][2] = .35 * w - .5 * h; t[3][2] = -.75 * w + .7 * h; t[4][2] = -.2 * w + 1.1 * h * (1 - rc); t[6][2] = -.25 * w + .95 * h * (1 - rc); t[8][2] = .5 * w - .75 * h; t[10][2] = .45 * w - .7 * h; by = -.1 * w + .3 * h * (1 - rc); lean = -.3 * w + (r.kind === 'boar' ? .75 : .6) * h * (1 - rc); }
    if (s.wind) { t[0][2] = .3; t[2][2] = .5; t[3][2] = -.7; t[4][2] = .7 + .1 * Math.sin(T_ * 30); t[6][2] = .5; by = .12; }
    if (s.hurt) { t[2][2] += .4; lean -= .12; }
    apply(r, k); r.b[0].position.y = damp(r.b[0].position.y, r.rest[0].y + by, 22, dt); return lean;
  }

  /* ---------- об'єкти подій ---------- */
  const NPC = { volkhv: { body: 'shirt', bodyMain: 0xefeadb, boots: 'lapti', hair: 0xf2f0ea, skin: 0xd9a98a, beard: 1, staff: 1, cloak: 0xb9b0a0 }, merchant: { body: 'royal', bodyMain: 0x2f5a86, helm: 'cap', boots: 'boots', hair: 0x4a3020, beard: 1 } };
  const chestG = {}; function chestGeo(tier) { if (chestG[tier]) return chestG[tier]; const w = [0x8a5a34, 0x6a5a5a, 0x7a2a2a][tier] || 0x8a5a34, m = [0x6a6a70, 0xb4bcc4, 0xf0b83a][tier] || 0x6a6a70, a = geo(raw([[Box(.62, .36, .86), w, TR(0, .2, 0), .09], ...[-.36, 0, .36].map(z => [Box(.65, .39, .07), m, TR(0, .2, z), .04]), [Box(.66, .05, .9), m, TR(0, .04, 0)], [Box(.5, .02, .74), 0xf5c542, TR(0, .37, 0), .2]])), b = geo(raw([[Cyl(.32, .32, .86, 10, false), w, TR(-.31 + .31, 0, 0, PI / 2, 0, 0, 1, 1, .72), .09], ...[-.36, 0, .36].map(z => [Cyl(.335, .335, .07, 10), m, TR(0, 0, z, PI / 2, 0, 0, 1, 1, .72), .04]), [Box(.06, .14, .14), 0xf0b83a, TR(.32, -.02, 0), 0]])); a.keep = b.keep = true; return chestG[tier] = [a, b]; }
  const proG = {}; const proGeo = n => proG[n] || (proG[n] = geo(PRO[n], 'aw'), proG[n].keep = true, proG[n]);
  function evObj(e, r) {
    const X = e.x * S, g = new T.Group(), o = { e, g, X }; const side = -1.15;
    const mesh = (n, x, z, ry = 0, sc = 1) => { const m = new T.Mesh(proGeo(n), MW); m.position.set(x, 0, z); m.rotation.y = ry; m.scale.setScalar(sc); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    if (e.t === 'chest') { const [a, b] = chestGeo(e.tier | 0), m = new T.Mesh(a, M), l = new T.Mesh(b, M), h = new T.Group(); h.position.set(.31, .38, 0); l.position.set(-.31, 0, 0); h.add(l); m.castShadow = l.castShadow = true; const q = new T.Group(); q.add(m, h); q.rotation.y = PI + .75; q.position.set(.62, 0, -.88); g.add(q); o.lid = h; }
    else if (e.t === 'fork') mesh('sign', .2, side - .5, 0);
    else { const pr = e.ev && e.ev.prop, npc = (L, x, z, ry) => { const h = human(L); h.root.position.set(x, 0, z); h.root.rotation.y = ry; h.seed = X; g.add(h.root); (o.npc = o.npc || []).push(h); };
      if (pr === 'volkhv') npc(NPC.volkhv, .5, side * .55, PI + .25); else if (pr === 'cart') { mesh('cart', .9, side - 1, .5); npc(NPC.merchant, .4, side * .5, PI + .5); } else if (pr === 'well') mesh('well', .8, side - 1.6, .4); else if (pr === 'idol') mesh('idol', .7, side - .8, PI + .5, 1.1); else if (pr === 'campfire') { mesh('fire', .7, side - .2, 0, 1.1); o.fire = 1; npc({ body: 'leather', helm: 'cap', boots: 'shoes', beard: 1, hair: 0x3a2a1a }, 1.7, side - .9, PI + .9); } else mesh('sign', .4, side - .4); }
    g.position.set(X, land(X, pz(X)), pz(X)); return o;
  }

  /* ---------- частинки, дуги удару, кільця, здобич ---------- */
  const PN = 700, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 4), ps = new Float32Array(PN), pool = Array.from({ length: 420 }, () => ({ l: 0 })); let pi = 0;
  const pG = new T.BufferGeometry(); pG.setAttribute('position', new T.BufferAttribute(pp, 3).setUsage(T.DynamicDrawUsage)); pG.setAttribute('col', new T.BufferAttribute(pc, 4).setUsage(T.DynamicDrawUsage)); pG.setAttribute('sz', new T.BufferAttribute(ps, 1).setUsage(T.DynamicDrawUsage));
  const pts = new T.Points(pG, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 col; attribute float sz; varying vec4 vC; uniform float uPx; void main(){ vC=col; vec4 p=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(sz*uPx/max(-p.z,.5),140.); }', fragmentShader: 'varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.3,d)*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a); }' })); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts);
  const spark = (x, y, z, vx, vy, vz, l, sz, c, a = .9, gr = 9) => { const p = pool[pi = (pi + 1) % pool.length]; Object.assign(p, { x, y, z, vx, vy, vz, l, L: l, sz, c, a, gr }); };
  const rn = (a, b) => a + Math.random() * (b - a);
  const glowM = c => new T.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending });
  const arcG = new T.RingGeometry(.62, 1.05, 20, 1, -1.05, 2.1), ringG = new T.RingGeometry(.86, 1, 30), beamG = new T.CylinderGeometry(.1, .22, 1.9, 8, 1, true), coneG = new T.CylinderGeometry(.015, .06, 1.5, 5); beamG.translate(0, .95, 0); coneG.rotateZ(-PI / 2);
  const mk = (g, n) => Array.from({ length: n }, () => { const m = new T.Mesh(g, glowM(0xffffff)); m.visible = false; m.frustumCulled = false; m.renderOrder = 7; scene.add(m); return m; });
  const arcs = mk(arcG, 6), stabs = mk(coneG, 4), rings = mk(ringG, 10), beams = mk(beamG, 8), eliteR = mk(ringG, 6);
  const itemG = geo(raw([[Ball(.15, 1), 0x9a6a3c, TR(0, .15, 0, 0, 0, 0, 1, 1.05, 1), .1], [Cyl(.05, .09, .1, 6), 0x7a5030, TR(0, .32, 0)], [new T.TorusGeometry(.065, .02, 4, 8), 0xf0b83a, TR(0, .29, 0, PI / 2)]]));
  const items = Array.from({ length: 8 }, () => { const m = new T.Mesh(itemG, M); m.visible = false; m.castShadow = true; scene.add(m); return m; });

  /* ---------- дійові особи ---------- */
  let hero = null, heroKey = '', comp = null, runRef = null; const foes = new Map(), spare = {};
  const foeKey = e => (e.kind === 'human' ? 'h' + e.id + (e.boss ? 'B' : '') : e.kind + '|' + e.pal + (e.boss ? 'B' : ''));
  function getFoe(e) { let f = foes.get(e); if (!f) { const k = foeKey(e), s = spare[k]; f = s && s.pop() || (e.kind === 'human' ? human(e.look || {}) : beast(e.kind, e.pal, e.boss)); f.key = k; f.seed = e.seed; f.ph = e.seed; f.px = null; f.z = 0; f.root.visible = true; f.root.rotation.set(0, PI, 0); f.root.scale.setScalar(1); if (!f.root.parent) scene.add(f.root); foes.set(e, f); } return f; }
  function dropFoe(e, f) { f.root.visible = false; (spare[f.key] = spare[f.key] || []).push(f); foes.delete(e); }

  /* ---------- камера й кадр ---------- */
  let W = 0, H = 0, DPR = 1, cX = 0, cZ = 0, orb = 0, zoom = 1, shX = 0, lastNow = 0, quality = 0, fpsN = 0, fpsS = 0, on = false, g2d = null; const camP = V3(), camL = V3(), prj = V3();
  const maxDpr = () => Math.min(devicePixelRatio || 1, [coarse ? 1.75 : 2, 1.25, 1][Math.min(2, quality)]);
  function size() { const rc = cv2.parentNode.getBoundingClientRect(); const d = maxDpr(); if (!rc.width || (rc.width === W && rc.height === H && d === DPR)) return; W = rc.width; H = rc.height; DPR = d; ren.setPixelRatio(d); ren.setSize(W, H, false); cam.aspect = W / H; U.uPx.value = H * d / (2 * Math.tan(cam.fov * PI / 360)); cam.updateProjectionMatrix(); const o = Math.min(devicePixelRatio || 1, 2); cv2.width = Math.round(W * o); cv2.height = Math.round(H * o); }
  const supports = r => !!(r && r.def && r.def.biome === 'village');
  function toggle(v) { if (v === on) return; on = v; cv3.style.display = v ? 'block' : 'none'; document.documentElement.classList.toggle('g3', v); W = 0; if (!v) { cv2.width = 1; view = { w: 0 }; resizeView(); } }
  const lerpX = o => (o._x == null ? o.x : o._x + (o.x - o._x) * cl(typeof acc === 'number' ? acc / TICK : 1));
  function snap(r) { r.hero._x = r.hero.x; if (r.comp) r.comp._x = r.comp.x; for (const e of r.en) e._x = e.x; for (const d of r.drops) { d._x = d.x; d._y = d.y; } }
  const FL = [1, 1, 1];
  function tint(r, hit, c, k) { if (hit) r.mat.emissive.setRGB(.34, .3, .24); else if (c) { r.mat.emissive.set(c); r.mat.emissive.multiplyScalar(k); } else r.mat.emissive.setRGB(0, 0, 0); }

  function frame(r, p, now) {
    if (lost || !p.g3 || !supports(r)) { toggle(false); return false; }
    toggle(true); size(); const dt = Math.min(.05, Math.max(.001, (now - lastNow) / 1000)); lastNow = now;
    if (!world || world.r !== r) { build(r); for (const [e, f] of foes) dropFoe(e, f); runRef = r; orb = 0; camP.set(0, 0, 0); shX = r.hero.x; }
    U.uT.value += dt; const t = U.uT.value, h = r.hero, paused = !!ui.modal, sp = paused ? 0 : 1, prog = cl((h.x - 100) / (r.L - 100)); setPal(prog);
    /* герой */
    const key = JSON.stringify(looks); if (key !== heroKey) { if (hero) { scene.remove(hero.root); hero.dispose(); } hero = human(looks); hero.ph = 0; heroKey = key; scene.add(hero.root); }
    const hx = lerpX(h), HX = hx * S, HZ = pz(HX), HY = land(HX, HZ), moved = Math.abs(hx - shX); shX = hx; hero.ph += Math.min(moved, 20) * S * 3.5;
    const head = Math.atan2(pz(HX + .5) - pz(HX - .5), 1), walking = h.state === 'walk' && r.state === 'run' && !paused, dead = r.state === 'dead' ? (r.endT || 0) / .55 : null;
    if (h.atk && h.atk !== hero.la) { hero.la = h.atk; hero.alt = !hero.alt; }
    const ln = animHuman(hero, { walk: walking, fight: !!r.en.length, atk: h.atk ? h.atk.t / h.atk.dur : null, alt: hero.alt && !['spear', 'trident', 'pitchfork', 'javelin', 'bow', 'crossbow', 'dagger'].includes(hero.w), block: h.blockT > 0 && !h.atk, dodge: h.dodgeT > 0 && !h.atk, hurt: h.hurtT > 0, dead, win: r.state === 'victory' }, dt);
    hero.lean = damp(hero.lean || 0, ln, 22, dt); hero.root.position.set(HX + hero.lean, HY, HZ); hero.root.rotation.y = -head; tint(hero, h.hurtT > .13); U.uHero.value.copy(hero.root.position);
    if (walking && Math.random() < dt * 9) spark(HX - .1, HY + .06, HZ + rn(-.15, .15), rn(-.5, -.1), rn(.2, .5), rn(-.2, .2), rn(.5, .9), .3, [.78, .66, .48], .3, -.1);
    /* супутник */
    if (r.comp) { if (!comp) { comp = human(Object.assign({}, COMP_LOOK)); comp.ph = 1; scene.add(comp.root); } const c = r.comp, cx = lerpX(c) * S, z = pz(cx) - 1; comp.root.visible = true; comp.ph += Math.min(moved, 20) * S * 3.5; const l2 = animHuman(comp, { walk: c.mv && !paused, fight: !!r.en.length, atk: c.sw > 0 ? 1 - c.sw / .4 : null }, dt); comp.root.position.set(cx + l2, land(cx, z), z); comp.root.rotation.y = -head; } else if (comp) comp.root.visible = false;
    /* вороги */
    const seen = new Set(), bars = []; let ei = 0;
    const show = (e, corp) => {
      const f = getFoe(e); seen.add(e); const sc = e.kind === 'human' ? e.sc * .98 : e.sc * (e.boss ? .95 : 1.1), front = r.en[0] === e || e.boss; f.z = damp(f.z, corp ? f.z : front ? 0 : (((e.seed * 10) | 0) % 2 ? 1 : -1) * (.55 + (e.seed % 1) * .5), 3, dt);
      const x = (lerpX(e) + (e.kb || 0)) * S + (e.kind === 'human' ? .28 : e.kind === 'boar' ? .72 : .74) * sc, z = pz(x) + f.z, y = land(x, z), mv = f.px == null ? 0 : Math.abs(x - f.px); f.px = x; f.ph += Math.min(mv, .6) * 3.6 / Math.sqrt(sc);
      const st = { walk: e.moving && !paused, fight: 1, atk: !corp && e.atkT >= 0 ? e.atkT / e.dur : null, alt: 0, hurt: e.flash > .06, wind: e.mW > 0 && (e.mech === 'charge' || e.mech === 'quake'), dead: corp ? corp.t / .42 : null };
      const l = (e.kind === 'human' ? animHuman : animBeast)(f, st, dt); f.lean = damp(f.lean || 0, l, 24, dt); f.root.position.set(x - f.lean * sc, y - (corp && corp.t > .55 ? (corp.t - .55) * 2.2 : 0), z); f.root.scale.setScalar(sc); f.root.rotation.y = PI - Math.atan2(pz(x + .5) - pz(x - .5), 1);
      const mw = e.mech === 'shell' && e.mW > 0 ? 0x4aa0d0 : e.mech === 'thorns' && e.mW > 0 ? 0x4a9a3a : null; tint(f, corp ? corp.t < .08 : e.flash > .03, mw || (e.phase2 ? 0xc02a10 : e.elite ? e.elite.c : null), mw ? .5 : e.phase2 ? .16 + .07 * Math.sin(t * 6) : .13);
      if (e.elite && !corp && ei < eliteR.length) { const m = eliteR[ei++]; m.visible = true; m.position.set(x, y + .04, z); m.rotation.x = -PI / 2; m.scale.setScalar(.75 * sc); m.material.color.set(e.elite.c); m.material.opacity = .55 + .2 * Math.sin(t * 5); }
      if (e.mW > 0 && !corp && ei < eliteR.length && (e.mech === 'charge' || e.mech === 'quake')) { const m = eliteR[ei++], u = 1 - Math.min(1, e.mW / 1.1); m.visible = true; m.position.set(x - .4, y + .05, z); m.rotation.x = -PI / 2; m.scale.setScalar(.5 + u * 3); m.material.color.set(0xff4a26); m.material.opacity = .85; }
      if (e.moving && Math.random() < dt * 5 * sc) spark(x + .3, y + .05, z + rn(-.2, .2), rn(.1, .6), rn(.2, .6), rn(-.2, .2), rn(.4, .8), .3 * sc, [.76, .64, .46], .3, -.1);
      if (!corp) bars.push([e, x, y + (e.kind === 'human' ? 2.15 : e.kind === 'boar' ? 1.25 : 1.35) * sc, z]);
    };
    for (const e of r.en) if (e.x - h.x < 700) show(e, null); for (const c of r.corp || []) show(c.e, c); for (const [e, f] of foes) if (!seen.has(e)) dropFoe(e, f); for (let i = ei; i < eliteR.length; i++) eliteR[i].visible = false;
    /* події, здобич, ефекти */
    for (const o of world.ev) { const vis = o.X > HX - 14 && o.X < HX + 60; o.g.visible = vis; if (!vis) continue; if (o.lid) { const want = o.e.opened ? 1.9 : h.openEv === o.e && h.state === 'open' ? .25 + .12 * Math.sin(t * 30) : 0; o.lid.rotation.z = damp(o.lid.rotation.z, want, 12, dt); if (!o.e.opened && Math.random() < dt * 2.5) spark(o.X + rn(-.4, .5), HY + rn(.3, .8), pz(o.X) + rn(-.5, .5), 0, .5, 0, .9, .1, [1, .85, .4], .9, -.2); } if (o.npc) for (const q of o.npc) { animHuman(q, {}, dt); } if (o.fire && Math.random() < dt * 40) spark(o.X + .7 + rn(-.15, .15), HY + .25, pz(o.X) - 1.35 + rn(-.15, .15), rn(-.1, .1), rn(1, 2), rn(-.1, .1), rn(.35, .7), .42, Math.random() < .5 ? [1, .72, .25] : [1, .42, .12], .85, -1); }
    { let i = 0; for (const d of r.drops) { if (i >= items.length) break; const x = (d._x == null ? d.x : d._x + (d.x - d._x) * cl(acc / TICK)) * S + .3, z = pz(x) + .35, y = land(x, z) + Math.max(0, (GY - (d._y == null ? d.y : d._y + (d.y - d._y) * cl(acc / TICK)) - 4) * S), m = items[i], b = beams[i++]; m.visible = b.visible = true; m.position.set(x, y, z); m.rotation.y = t * 3; b.position.set(x, y, z); b.material.color.set(SPR.RAR_COL[d.it.rar]); b.material.opacity = (.2 + .06 * Math.sin(t * 7)) * (d.fly ? .4 : 1); } for (; i < items.length; i++) items[i].visible = beams[i].visible = false; }
    let n = 0; const point = (x, y, z, c, a, s) => { if (n >= PN) return; pp[n * 3] = x; pp[n * 3 + 1] = y; pp[n * 3 + 2] = z; pc[n * 4] = c[0]; pc[n * 4 + 1] = c[1]; pc[n * 4 + 2] = c[2]; pc[n * 4 + 3] = a; ps[n++] = s; };
    let ai = 0, si = 0, ri_ = 0; const txt = [];
    for (const f of r.fx) {
      const u = f.t / f.life, x = f.x * S, z0 = pz(x), y = land(x, z0) + (GY - f.y) * S;
      if (f.k === 'p') { if (f.jz == null) f.jz = rn(-.35, .35); point(x + .3, y, z0 + f.jz, f.c3 || (f.c3 = rgb(f.c)), Math.min(1, (f.life - f.t) * 5), .13); }
      else if (f.k === 'sm') { if (f.jz == null) f.jz = rn(-.4, .4); point(x + .3, y, z0 + f.jz, [.8, .77, .7], (1 - u) * .35, f.r * S * 2.6 * (1 + u)); }
      else if (f.k === 'a') { point(x, y, z0, [1, .95, .8], 1, .12); for (let i = 1; i < 6; i++) point(x - Math.sign(f.vx) * i * .1, y, z0, [.9, .8, .6], .7 - i * .11, .09); }
      else if (f.k === 'r' && ri_ < rings.length) { const m = rings[ri_++]; m.visible = true; m.position.set(x + .2, land(x, z0) + .06, z0); m.rotation.x = -PI / 2; m.scale.setScalar(.2 + f.r * S * 1.5 * u); m.material.color.set(f.c); m.material.opacity = (1 - u) * .8; }
      else if (f.k === 's' && f.ty === 'pierce' && si < stabs.length) { const m = stabs[si++]; m.visible = true; m.position.set(HX + .7 + u * .7, HY + 1.05, HZ + .2); m.rotation.set(0, -head, 0); m.scale.setScalar(f.big ? 1.3 : 1); m.material.color.set(f.c); m.material.opacity = (1 - u) * .8; }
      else if (f.k === 's' && ai < arcs.length) { const m = arcs[ai++]; m.visible = true; m.position.set(HX + .28, HY + 1.08, HZ + .1); const flat = hero.alt; m.rotation.set(flat ? -PI / 2 + .25 : 0, flat ? 0 : -head, flat ? .5 - u * 1.4 : .9 - u * 2, 'YXZ'); m.scale.setScalar((f.big ? 1.45 : 1.15) * (1 + u * .15)); m.material.color.set(f.c); m.material.opacity = (1 - u) * (f.big ? .75 : .5); }
      else if (f.k === 'text' || f.k === 'dmg' || f.k === 'gold' || f.k === 'crit') txt.push([f, x + (f.x > h.x + 3 ? .5 : 0), y + .25, z0, u]);
    }
    for (; ai < arcs.length; ai++) arcs[ai].visible = false; for (; si < stabs.length; si++) stabs[si].visible = false; for (; ri_ < rings.length; ri_++) rings[ri_].visible = false;
    for (const s of world.smoke) if (Math.abs(s.x - HX) < 45 && Math.random() < dt * 2.2) spark(s.x, s.y, s.z, rn(.15, .4), rn(.5, .8), rn(-.15, .1), rn(3, 5), 1.1, [.86, .84, .82], .28, -.05);
    if (Math.random() < dt * 5) spark(HX + rn(-3, 16), rn(.4, 2.5), HZ + rn(-6, 6), rn(-.3, .1), rn(-.1, .15), rn(-.2, .2), rn(3, 6), prog > .7 ? .09 : .06, prog > .7 ? [1, .9, .45] : [1, .98, .85], prog > .7 ? .95 : .6, 0);
    if (r.state === 'victory' && Math.random() < dt * 40) spark(HX + rn(-1.2, 1.2), HY + 3, HZ + rn(-1, 1), rn(-.4, .4), rn(-.5, 0), rn(-.4, .4), 2, .13, [[1, .8, .3], [.85, .2, .15], [1, .95, .85]][Math.random() * 3 | 0], 1, .8);
    for (const q of pool) if (q.l > 0) { q.l -= dt; q.vy -= q.gr * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const u = 1 - q.l / q.L; point(q.x, q.y, q.z, q.c, q.a * Math.min(1, u * 8) * (1 - u), q.sz * (q.sz > .25 ? .6 + u : 1)); }
    pG.setDrawRange(0, n); pG.attributes.position.needsUpdate = pG.attributes.col.needsUpdate = pG.attributes.sz.needsUpdate = true;
    /* камера */
    const boss = r.en.find(e => e.boss), port = W < H, title = !p.seen || (paused && r.t < .2); zoom = damp(zoom, title ? .84 : boss ? 1.22 : r.en.length ? .96 : 1.05, 1.8, dt); orb += dt * (r.state === 'victory' ? .5 : 0); const sway_ = calm ? 0 : Math.sin(t * .23) * .12;
    let ahead = 0; const ang = (port ? .8 : .9) + sway_ + orb + (r.state === 'dead' ? .25 * Math.min(1, r.endT || 0) : 0) + (title ? .5 : 0), dist = (port ? 7.9 : 6.7) * zoom, up = (port ? 3.5 : 2.5) * zoom; ahead = damp(frame.ah || 1, title ? .3 : r.en.length ? (port ? 1.35 : 1.8) : port ? 1 : 1.6, 2, dt); frame.ah = ahead;
    cX = HX; cZ = HZ; v1.set(cX - Math.cos(ang) * dist + ahead * .35, 0, cZ + Math.sin(ang) * dist); v1.y = Math.max(HY + up, land(v1.x, v1.z) + .8); v2.set(cX + ahead, HY + (port ? 1.35 : 1.15), cZ - (port ? .15 : .3));
    if (camP.lengthSq() === 0) { camP.copy(v1); camL.copy(v2); } else { const dx = HX - (frame.ox == null ? HX : frame.ox); if (Math.abs(dx) < 3) { camP.x += dx; camL.x += dx; } camP.lerp(v1, 1 - Math.exp(-3 * dt)); camL.lerp(v2, 1 - Math.exp(-3.5 * dt)); } frame.ox = HX;
    const sk = calm ? 0 : (r.shake || 0) * .035; cam.position.set(camP.x + rn(-sk, sk), camP.y + rn(-sk, sk), camP.z + rn(-sk, sk)); cam.lookAt(camL); U.uCam.value.copy(cam.position); farG.position.x = HX; cam.updateMatrixWorld();
    sun.position.set(HX + 2, HY, HZ).addScaledVector(U.uSun.value, 42); sun.target.position.set(HX + 2, HY, HZ); sun.target.updateMatrixWorld();
    ren.render(scene, cam); overlay(r, bars, txt, t);
    /* автопідбір якості */
    if (!paused && !document.hidden) { fpsN++; if (fpsN > 30) fpsS += dt; if (fpsN >= 150) { const a = fpsS / 120; fpsN = 0; fpsS = 0; if (a > .034 && quality < 3) { quality++; if (quality === 3) { ren.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(o => { if (o.material && o.material.needsUpdate !== undefined) o.material.needsUpdate = true; }); } if (quality >= 3 && a > .06 && typeof toast === 'function') toast('3D важкувате для цього пристрою. Звичну графіку можна повернути в меню.', 'dim'); } } }
    return true;
  }
  const proj = (x, y, z) => { prj.set(x, y, z).project(cam); return prj.z < 1 ? [(prj.x * .5 + .5) * W, (-prj.y * .5 + .5) * H] : null; };
  function overlay(r, bars, txt, t) {
    const g = g2d || (g2d = cv2.getContext('2d')), o = cv2.width / W; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv2.width, cv2.height); g.setTransform(o, 0, 0, o, 0, 0); g.textAlign = 'center'; g.lineJoin = 'round'; const F = '"Trebuchet MS",system-ui,sans-serif', k = cl(Math.min(W, H) / 400, .8, 1.5), cap = 74 * k;
    const say = (s, x, y, z_, c, a = 1, w = 800) => { g.globalAlpha = a; g.font = w + ' ' + Math.round(z_) + 'px ' + F; const hw = g.measureText(s).width / 2 + 6; x = cl(x, hw, W - hw); g.lineWidth = Math.max(3, z_ * .2); g.strokeStyle = 'rgba(28,14,8,.85)'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); g.globalAlpha = 1; };
    for (const [e, x, y, z] of bars) { const q = proj(x, y, z); if (!q || q[0] < -40 || q[0] > W + 40) continue; const yy = Math.max(cap, q[1]);
      if (e.elite) say(e.name, q[0], yy - 8 * k, 13 * k, e.elite.c, 1, 700); if (!e.boss && (e.hp < e.max || e.elite)) { const w = 44 * k; g.fillStyle = 'rgba(20,10,8,.8)'; g.fillRect(q[0] - w / 2 - 1.5, yy - 3.5, w + 3, 7); g.fillStyle = '#d8432e'; g.fillRect(q[0] - w / 2, yy - 2, w * cl(e.hp / e.max), 4); }
      if (e.mW > 0 || ((e.boss || e.elite) && e.atkT >= 0 && e.atkT < e.dur * .5)) say('!', q[0], yy - (e.elite ? 24 : 8) * k, 30 * k, (t * 10 | 0) % 2 ? '#ff5a3a' : '#ffd84a'); }
    for (const [f, x, y, z, u] of txt) { const q = proj(x, y, z); if (!q) continue; if (f.k === 'crit') { g.globalAlpha = 1 - u; g.strokeStyle = '#ffd84a'; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .785 + .2, r0 = (14 + 26 * u) * k, r1 = r0 + (i % 2 ? 8 : 15) * k; g.moveTo(q[0] + Math.cos(a) * r0, q[1] + Math.sin(a) * r0); g.lineTo(q[0] + Math.cos(a) * r1, q[1] + Math.sin(a) * r1); } g.stroke(); g.globalAlpha = 1; continue; }
      if (f.jx == null) f.jx = f.k === 'dmg' ? rn(-16, 16) : 0; const crit = f.k === 'dmg' && String(f.text).endsWith('!'), pop = 1 + .5 * Math.max(0, 1 - f.t * 7); say(f.text, q[0] + f.jx * k, Math.max(cap, q[1]), (f.k === 'text' ? 17 : crit ? 27 : 21) * k * pop, f.c, cl((f.life - f.t) * 3)); }
    if (r.streak >= 3) { const q = proj(hero.root.position.x, hero.root.position.y + 2.35, hero.root.position.z); if (q) say('Запал ×' + r.streak, q[0], q[1], 14 * k, r.streak >= 10 ? '#ff9a3a' : '#ffe27a', .95, 700); }
    if (r.hero.state === 'open') { const q = proj(hero.root.position.x, hero.root.position.y + 2.2, hero.root.position.z); if (q) { const w = 56 * k; g.fillStyle = 'rgba(20,10,8,.8)'; g.fillRect(q[0] - w / 2 - 2, q[1] - 4, w + 4, 8); g.fillStyle = '#ffd84a'; g.fillRect(q[0] - w / 2, q[1] - 2, w * cl(r.hero.open / .7), 4); } }
    const c = r.hero.chillT > 0 ? '150,200,255' : r.hero.slowT > 0 ? '110,150,90' : null; if (c) { const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .7); gr.addColorStop(0, 'rgba(' + c + ',0)'); gr.addColorStop(1, 'rgba(' + c + ',.35)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
    if (r.state === 'dead') { g.fillStyle = 'rgba(70,0,0,' + .32 * Math.min(1, r.endT || 0) + ')'; g.fillRect(0, 0, W, H); }
  }
  return { frame, snap, supports, info: () => ({ calls: ren.info.render.calls, tris: ren.info.render.triangles, quality, geos: ren.info.memory.geometries, progs: ren.info.programs.length }), get on() { return on; } };
})();

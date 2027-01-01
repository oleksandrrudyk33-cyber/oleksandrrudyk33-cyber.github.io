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
  cv3.addEventListener('webglcontextrestored', () => { lost = false; });   // телефон повернув відеопам'ять після згортання
  ren.outputEncoding = T.LinearEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(48, 1, .2, 700);
  const coarse = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const U = { uT: { value: 0 }, uTop: { value: V3() }, uHor: { value: V3() }, uGlow: { value: V3() }, uSun: { value: V3(0, 1, 0) }, uFogD: { value: .012 }, uDeep: { value: V3() }, uShal: { value: V3() }, uAmb: { value: V3() }, uLight: { value: V3() }, uCam: { value: V3() }, uN: { value: null }, uPx: { value: 800 }, uHero: { value: V3() }, uStar: { value: 0 }, uFar: { value: V3(.24, .38, .26) }, uIce: { value: 0 } };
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
  const mkPal = l => l.map(a => ({ p: a[0], top: rgb(a[1]), hor: rgb(a[2]), glow: rgb(a[3]), sun: [Math.cos(a[4]) * Math.cos(a[5]), Math.sin(a[5]), Math.sin(a[4]) * Math.cos(a[5])], light: rgb(a[6]), li: a[7], sky: rgb(a[8]), gr: rgb(a[9]), ai: a[10], deep: rgb(a[11]), shal: rgb(a[12]), fog: a[13] }));
  function lights(sc, big) {
    const hemi = new T.HemisphereLight(0xffffff, 0x888888, 1), sun = new T.DirectionalLight(0xffffff, 1), c = sun.shadow.camera, m = big ? (coarse ? 1024 : 2048) : 1024;
    sun.castShadow = true; sun.shadow.mapSize.set(m, m); c.left = -13; c.right = 17; c.bottom = -14; c.top = 16; c.near = 1; c.far = 90; sun.shadow.bias = -.0014; sun.shadow.normalBias = .035; sc.add(hemi, sun, sun.target); return { hemi, sun };
  }
  const LT = lights(scene, true), sun = LT.sun;
  function setPal(PALS, p, L) {
    let a = PALS[0], b = PALS[0], k = 0; if (PALS.length > 1) for (let i = 1; i < PALS.length; i++) if (p >= PALS[i - 1].p) { a = PALS[i - 1]; b = PALS[i]; k = sst(a.p, b.p, p); }
    const m = q => mix(a[q], b[q], k), n = q => lerp(a[q], b[q], k), set = (u, q) => U[u].value.fromArray(m(q));
    set('uTop', 'top'); set('uHor', 'hor'); set('uGlow', 'glow'); set('uDeep', 'deep'); set('uShal', 'shal'); U.uSun.value.fromArray(m('sun')).normalize(); U.uFogD.value = n('fog');
    const { sun, hemi } = L; sun.color.fromArray(m('light')); sun.intensity = n('li'); hemi.color.fromArray(m('sky')); hemi.groundColor.fromArray(m('gr')); hemi.intensity = n('ai');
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
  const M = wmat(), MW = wmat({ side: T.DoubleSide }, true), MG = wmat({ side: T.DoubleSide, flatShading: false }, true);   // MG: трава, світло падає на неї згори, без чорних зворотів
  MG.onBeforeCompile = (f => sh => { f(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 geometryNormal=normal;'); })(MG.onBeforeCompile); MG.customProgramCacheKey = () => 'grass';

  /* ---------- збирання моделей ---------- */
  const TR = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V3(sx, sy, sz));
  const Box = (x, y, z) => new T.BoxGeometry(x, y, z), Cyl = (a, b, h, n = 6, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o), Cone = (r, h, n = 6) => new T.ConeGeometry(r, h, n), Ball = (r, d = 1) => new T.IcosahedronGeometry(r, d), Tor = (r, t, a = 5, b = 12, c = TAU) => new T.TorusGeometry(r, t, a, b, c);
  const tri3 = (...a) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); return g; }, tri = (a, b, c, d, e, f) => tri3(a, b, 0, c, d, 0, e, f, 0);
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

  const PRO = {}, DEF = {};   // заготовки для статичних об'єктів, збираються за першим запитом
  const pro = (n, parts) => { DEF[n] = parts; }, pget = n => PRO[n] || (PRO[n] = raw(typeof DEF[n] === 'function' ? DEF[n]() : DEF[n]));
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

  /* ---------- місцевість ---------- */
  const BIO = window.G3Biomes({ PI, TAU, cl, lerp, hash, noise, rgb, mix, TR, Box, Cyl, Cone, Ball, Tor, tri, tri3, boulder, two, leaf, bark, straw, log, stone, sway, pro });
  let C = BIO.TH.village, HW = 5.2, ZO = -18, WATER = -.62;   // поточна місцевість: від неї залежать рельєф і вода
  const use = b => { C = BIO.TH[b] || BIO.TH.village; HW = C.hw || 5.2; ZO = C.zo || -18; WATER = C.wl || -.62; if (!C.pals) C.pals = mkPal(C.pal); return C; };
  const pz = x => .9 * Math.sin(x * .085) + .45 * Math.sin(x * .19 + 1.1), zr = x => ZO + 2.8 * Math.sin(x * .043 + 1) + 1.1 * Math.sin(x * .11);
  function land(x, z) {
    const d = z - pz(x), a = Math.abs(d); let y = (noise(x * .16 + 9, z * .16) - .5) * 1.1 * C.ro * sst(2.2, 7, a) + (noise(x * .5, z * .5 + 40) - .5) * .22 * C.ro * sst(1.6, 4, a) - .05 * sst(1.7, .4, a);
    if (C.roof) return y + 11 * sst(7.5, 10.5, -d) + 11 * sst(14, 18, d);
    if (C.river) { const q = z - zr(x), k = sst(HW + 2.4, HW - 1.2, Math.abs(q)); if (C.sea) return lerp(y + (d > 0 ? C.hr * sst(15, 60, d) * (2 + 12 * noise(x * .021 + 30, z * .02 + 7)) : 0), -2.4, sst(HW + 2.4, HW - 3, q)); y = lerp(y, -1.7, k); if (q < 0) return y + C.hl * sst(HW + 2, HW + 40, -q) * (3 + 13 * noise(x * .02 + 5, z * .02)); }
    else if (d < 0) return y + C.hl * (sst(10, 54, a) * (2 + 12 * noise(x * .021 + 5, z * .02)) + (C.hn || 0) * sst(9, 24, a) * noise(x * .06, z * .06));
    return y + C.hr * sst(15, 60, d) * (2 + 12 * noise(x * .021 + 30, z * .02 + 7));
  }
  const roofY = (x, z) => { const d = z - pz(x); return 11.5 - 8 * sst(4, 11, -d) - 5 * sst(10, 17, d) + (noise(x * .22, z * .22 + 60) - .5) * 3; };
  const DC = [-95, -66, -50, -40, -33, -28.5, -25.5, -23, -20.5, -18, -15.6, -13.6, -11.8, -10, -8.2, -6.4, -4.8, -3.5, -2.5, -1.7, -1.05, -.35, .35, 1.05, 1.7, 2.5, 3.5, 4.8, 6.4, 8.4, 11, 14, 18, 24, 32, 44, 62, 90];
  const CH = 18; let world = null;
  const FIELD = rgb(0xc6a24e), ROCK = [0x8e8a88, 0x76747a, 0x9c9690].map(rgb), WHITE = rgb(0xf4f8fc);
  const shaftG = new T.CylinderGeometry(.5, 1.7, 13, 12, 1, true); shaftG.translate(0, 6, 0); shaftG.keep = true;

  function dropWorld(w) { if (!w) return; w.g.traverse(o => { if (o.geometry && !o.geometry.keep) o.geometry.dispose(); if (o.material && o.material.own) o.material.dispose(); }); if (w.g.parent) w.g.parent.remove(w.g); }
  /* r: {n, L, ev, def:{biome,n,boss}}; повертає групу зі всім нерухомим і списки вогнів, диму, подій */
  function mkWorld(r) {
    use(r.def.biome); const TT = C, cols = a => a.map(rgb), GR = cols(C.gr), DRY = rgb(C.dry), EARTH = cols(C.earth), SAND = rgb(C.sand), MUD = rgb(C.mud), FOREST = rgb(C.wood);
    const g = new T.Group(), LX = r.L * S, X0 = -26, X1 = LX + 62, n = Math.ceil((X1 - X0) / CH), Q = rng(r.n * 977 + 13), q = (a, b) => a + Q() * (b - a), smoke = [], ev = [], fires = [], glow = [], grass = [];
    const st = Array.from({ length: n }, () => ({ pos: [], col: [], aux: [] })), gs = Array.from({ length: n }, () => ({ pos: [], col: [], aux: [] }));
    const put = (name, x, z, ry = 0, sc = 1, sy = sc, y = null, fine = 0, sink = 0) => {
      const c = Math.floor((x - X0) / CH); if (c < 0 || c >= n) return; const t = (fine ? gs : st)[c], p = pget(name), cs = Math.cos(ry), sn = Math.sin(ry), yy = (y == null ? land(x, z) : y) - sink, tone = .93 + hash(Math.round(x * 13), Math.round(z * 17)) * .14;
      for (let i = 0, v = 0; i < p.pos.length; i += 3, v++) { const a = p.pos[i] * sc, b = p.pos[i + 2] * sc; t.pos.push(x + a * cs + b * sn, yy + p.pos[i + 1] * sy, z - a * sn + b * cs); t.col.push(p.col[i] * tone, p.col[i + 1] * tone, p.col[i + 2] * tone); t.aux.push(p.aux[v]); }
    };
    const busy = [], evx = r.ev.filter(e => e.t !== 'pack' && e.t !== 'boss').map(e => e.x * S);
    const near = (x, w) => evx.some(e => Math.abs(e - x) < w), wet = (x, z, m = 0) => C.river && (C.sea ? z - zr(x) < HW + m : Math.abs(z - zr(x)) < HW + m);
    const free = (x, z, rad) => { const d = Math.abs(z - pz(x)); if (d < rad + 1.55) return false; if (d < 4.6 && near(x + .5, rad + 1.3) && z < pz(x)) return false; if (wet(x, z, rad * .6)) return false; for (const b of busy) if (Math.hypot(b[0] - x, b[1] - z) < b[2] + rad) return false; return true; };
    const place = (name, x, z, rad, ry, sc = 1, sy = sc, sink = .05) => { if (!free(x, z, rad)) return false; busy.push([x, z, rad]); put(name, x, z, ry, sc, sy, null, 0, sink); return true; };
    // рельєф
    const JX = 1.5, nx = Math.ceil(CH / JX), village = C.village, V = LX * .4, F0 = LX * .44, F1 = LX * .66, W0 = village ? LX * .68 : 1e9;   // село → поле → узлісся
    for (let c = 0; c < n; c++) {
      const pos = [], col = [], rows = [];
      for (let i = 0; i <= nx; i++) { const row = []; rows.push(row); const gx = c * nx + i; for (let j = 0; j < DC.length; j++) { const far = Math.abs(DC[j]) > 3 ? 1 : 0, x = X0 + gx * JX + far * (hash(gx, j + 9) - .5) * .9, d = DC[j] + far * (hash(gx, j * 7 + 3) - .5) * Math.min(1.5, Math.abs(DC[j]) * .12) + (far ? 0 : (hash(gx, j + 50) - .5) * .22), z = pz(x) + d; row.push([x, land(x, z), z, d]); } }
      for (let i = 0; i < nx; i++) for (let j = 0; j < DC.length - 1; j++) {
        const a = rows[i][j], b = rows[i][j + 1], e = rows[i + 1][j], f = rows[i + 1][j + 1];
        for (const t of (i + j) & 1 ? [[a, b, f], [a, f, e]] : [[a, b, e], [b, f, e]]) {
          const mx = (t[0][0] + t[1][0] + t[2][0]) / 3, my = (t[0][1] + t[1][1] + t[2][1]) / 3, mz = (t[0][2] + t[1][2] + t[2][2]) / 3, d = (t[0][3] + t[1][3] + t[2][3]) / 3, ad = Math.abs(d), h = hash(Math.round(mx * 31), Math.round(mz * 29)); let k;
          k = mix(GR[Math.floor(h * 4)], DRY, cl(noise(mx * .11, mz * .13 + 20) * 1.7 - .75) * .75);
          if (mx > W0) k = mix(k, FOREST, sst(W0, W0 + 14, mx) * .55);
          if (village && d > 6 && d < 34 && mx > F0 && mx < F1) k = mix(k, FIELD, .8); if (d < -36 || d > 44) k = mix(k, FOREST, .45);
          if (C.rock || C.roof) { const s = (Math.max(t[0][1], t[1][1], t[2][1]) - Math.min(t[0][1], t[1][1], t[2][1])) / 1.6; k = mix(k, C.roof ? mix(EARTH[Math.floor(h * 3)], ROCK[1], .35) : ROCK[Math.floor(h * 3)], sst(.7, 1.5, s) * (C.roof ? .8 : 1)); if (C.rock && my > 9) k = mix(k, WHITE, sst(9, 14, my)); }
          const rut = Math.abs(ad - .62) < .3 ? .1 : 0; k = mix(k, mix(EARTH[Math.floor(h * 3)], MUD, rut * 2.2), sst(1.95, 1.2, ad + (h - .5) * .5));
          if (C.river) { const zq = mz - zr(mx); if (my < .15 && (C.sea ? zq < HW + 5 : Math.abs(zq) < HW + 3.4)) k = mix(k, SAND, sst(.05, -.45, my)); if (my < WATER) k = MUD; }
          const j2 = .95 + h * .1; for (const v of t) { pos.push(v[0], v[1], v[2]); col.push(k[0] * j2, k[1] * j2, k[2] * j2); }
        }
      }
      const m = new T.Mesh(geo({ pos, col }), M); m.receiveShadow = true; g.add(m);
      if (C.roof) { const P = [], K = [], D = [-14, -11, -8, -5, -2, 1, 4, 7, 10, 13, 16, 19, 23], A = [], cr = rgb(0x5a4840), cq = rgb(0x40322e); for (let i = 0; i <= 6; i++) A.push(D.map((d, j) => { const x = X0 + c * CH + i * 3, z = pz(x) + d + (hash(c * 6 + i, j) - .5) * 1.4; return [x, roofY(x, z), z]; })); for (let i = 0; i < 6; i++) for (let j = 0; j < D.length - 1; j++) for (const t of [[A[i][j], A[i + 1][j], A[i][j + 1]], [A[i][j + 1], A[i + 1][j], A[i + 1][j + 1]]]) { const u = mix(cr, cq, hash(c * 60 + i * 7 + j, t[2][0] | 0)); for (const v of t) { P.push(...v); K.push(...u); } } g.add(new T.Mesh(geo({ pos: P, col: K }), M)); }
    }
    const tree = (nm, x, z, sc, rad) => { const d = z - pz(x); return !(d > 0 && d < 11.5) && !(d < 0 && d > -7.5 && x > LX - 9 && x < LX + 12) && place(nm, x, z, rad, q(0, TAU), sc, sc * q(.92, 1.15), .12); };
    const k = { Q, q, LX, X0, X1, T: C, pz, zr, land, HW, WL: WATER, river: C.river, sea: C.sea, put, place, tree, near, wet, roof: roofY,
      smoke: (x, z, h, dark) => smoke.push([x, land(x, z) + h, z, dark ? 1 : 0]), smokeAt: (u, d, h, dark) => { const x = LX * u; k.smoke(x, pz(x) + d, h, dark); },
      fire: (x, z, h, s) => { fires.push([x, land(x, z) + h, z, s]); }, glow: (x, z, h, c, s) => glow.push([x, land(x, z) + h, z, rgb(c), s]),
      shaft: (x, s_, a) => { const m = new T.Mesh(shaftG, new T.MeshBasicMaterial({ color: C.roof ? 0x9ab0d8 : 0xfff0b8, transparent: true, opacity: a * .17, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false })); m.material.own = 1; m.position.set(x, -.5, pz(x) + s_); m.rotation.z = -.2; m.renderOrder = 6; g.add(m); },
      puddle: (x, z, rad) => { const m = new T.Mesh(new T.CircleGeometry(rad, 9), waterM); const p = m.geometry.attributes.position, u = m.geometry.attributes.uv; for (let i = 0; i < p.count; i++) { const a = p.getX(i) * (1 + .3 * hash(i, x * 9 | 0)), b = p.getY(i); p.setXYZ(i, x + a, land(x, z) + .045, z - b); u.setXY(i, .2, 0); } m.renderOrder = 2; g.add(m); } };
    if (village) villageBuild(k, { V, F0, F1, W0, smoke }); else C.build(k);
    BIO.extra(r.def.n || '', k); if (r.def.boss) BIO.den(k, r.def.boss);
    // каміння, трава, квіти
    for (let i = 0; i < 44; i++) { const x = q(X0, X1), z = i % 2 || !C.river ? pz(x) + (Q() < .5 ? -1 : 1) * q(2.4, 9) : zr(x) + HW + q(-.6, .9), s = q(.14, .5); put(C.stones[i % C.stones.length], x, z, q(0, 6), s, s, null, 0, s * .2); }
    const GN = Math.round((coarse ? 2600 : 4200) * C.grass[1] * DENS[quality]); for (let i = 0; i < GN; i++) { const x = q(X0, X1), sd = Q() < .5 ? -1 : 1, d = 1.75 + Math.pow(Q(), 1.7) * 9, z = pz(x) + sd * d; if (wet(x, z, .6) || village && sd > 0 && d > 3 && x > F0 && x < F1) continue; const s = q(.7, 1.35); put(C.grass[0], x, z, q(0, 6), s, s * q(.8, 1.3), null, 1); }
    for (let i = 0; i < 520 * C.fl; i++) { const x = q(X0, X1), d = 1.9 + Math.pow(Q(), 1.5) * 7, z = pz(x) + (Q() < .5 ? -1 : 1) * d; if (wet(x, z, 1)) continue; put('fl' + (1 + Math.floor(cl(noise(x * .2, z * .2) * 1.3 - .15, 0, .99) * 4)), x, z, q(0, 6), q(.8, 1.3), q(.8, 1.3), null, 1); }
    for (const e of r.ev) { if (e.t === 'pack' || e.t === 'boss') continue; const o = evObj(e, r); if (o) { g.add(o.g); ev.push(o); } }
    for (let c = 0; c < n; c++) { if (st[c].pos.length) { const m = new T.Mesh(geo(st[c], 'aw'), MW); m.castShadow = m.receiveShadow = true; g.add(m); } if (gs[c].pos.length) { const G = geo(gs[c], 'aw'), N = G.attributes.normal; for (let i = 0; i < N.count; i++) { v1.set(N.getX(i) * .35, Math.abs(N.getY(i)) * .35 + .8, N.getZ(i) * .35).normalize(); N.setXYZ(i, v1.x, v1.y, v1.z); } const m = new T.Mesh(G, MG); m.receiveShadow = true; m.userData.n = G.attributes.position.count; grass.push(m); g.add(m); } }
    if (C.river) {   // ріка, озеро чи море
      const pos = [], uv = [], idx = [], nw = Math.ceil((X1 - X0) / 2), N = C.sea ? 12 : 8; for (let i = 0; i <= nw; i++) { const x = X0 + i * 2 + (C.sea ? (i ? i === nw ? 160 : 0 : -160) : 0); for (let j = 0; j <= N; j++) { let z, u; if (C.sea) { const w = j / N; z = zr(cl(x, X0, X1)) + HW + 1.6 - 250 * Math.pow(w, 2.6) - w * 6; u = cl(1.05 - w * 2.4, .05, 1); } else { u = j / N * 2 - 1; z = zr(x) + u * (HW + 1.6); } pos.push(x, WATER, z); uv.push(u, 0); if (i && j) { const a = i * (N + 1) + j, b = a - N - 1; idx.push(b - 1, a - 1, b, b, a - 1, a); } } }
      const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); wg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); wg.setIndex(idx); const m = new T.Mesh(wg, waterM); m.renderOrder = 2; m.frustumCulled = false; g.add(m);
    }
    return { g, r, grass, dens: DENS[quality], C: TT, n: r.n, L: r.L, smoke, ev, fires, glow, X0, X1, p0: village ? 0 : hash(r.n, 31) * .4 };
  }
  function villageBuild(k, { V, F0, F1, W0, smoke }) {
    const { Q, q, LX, X0, X1, put, place, tree, near } = k;
    // хати, тини, городи
    const huts = []; for (let i = 0, x = 3; x < V + 6; i++, x += q(8.5, 11)) { const sd = i % 3 === 2 ? 1 : -1, z = pz(x) + sd * (sd > 0 ? q(12.5, 14) : q(6.3, 6.9)), nm = i % 3 === 0 ? 'hut2' : 'hut', ry = (sd > 0 ? PI : 0) + q(-.18, .18); if (place(nm, x, z, 2.9, ry, sd > 0 ? 1 : .84)) { huts.push([x, z, sd]); k.smoke(x + .4, z, 4.3); } }
    for (let i = 0; i < 9; i++) { const x = q(-16, V + 10), z = pz(x) + q(17, 30); if (place(i % 2 ? 'hut' : 'hut2', x, z, 3.2, PI + q(-.5, .5), 1)) k.smoke(x, z, 4.3); }
    for (let x = -14; x < V + 4; x += 2.02) { const z = pz(x) + 3.5; if (hash(Math.round(x * 3), 4) < .78 && !near(x, 2.6)) { const a = -Math.atan2(pz(x + 1) - pz(x - 1), 2); put('fence', x, z, a, 1, 1, null, 0, .05); if (hash(Math.round(x * 7), 9) > .78) put('pots', x, z, a, 1, 1, null, 0, .05); } }
    for (let x = -6; x < V; x += 2.02) if (Math.floor(x / 9) % 2 === 0) put('fence', x, pz(x) - 3.7, -Math.atan2(pz(x + 1) - pz(x - 1), 2), .9, .8, null, 0, .05);
    for (const [x, z, sd] of huts) { if (sd > 0) { place('wood', x + 4.1, z - 1.6, .7, q(-.3, .3)); place('apple', x - 4.4, z - .6, 1, q(0, 6), q(.9, 1.2)); } else { place('stack', x + 4.4, z + .6, 1.1, 0, .8); } if (Q() < .6) for (let i = 0; i < 3; i++) put('hen', x + q(-3, 3), pz(x) + sd * q(2.4, 3.1), q(0, 6), 1); if (Q() < .5) place('hive', x + q(-3, 3), z + sd * 3.6, .4, sd > 0 ? PI / 2 : -PI / 2, 1); }
    place('well', V * .52, pz(V * .52) - 5.4, 1.6, .3); place('cart', V * .8, pz(V * .8) + 5.4, 1.4, .5);
    for (const x of [V * .3, V * 1.25]) { const z = zr(x) + HW + .3; put('jetty', x, z, 0, 1, 1, WATER + .1); put('boat', x + 1.5, z - 2.2, .15 + PI / 2, 1, 1, WATER - .1); }
    for (let i = 0; i < 5; i++) { const x = V * .3 + 5 + i * .75 + q(-.2, .2), z = zr(x) + HW + 1.6 + q(-.7, .7); put('goose', x, z, q(-1, 1), 1); }
    // поле: пшениця, снопи, стоги, опудало
    for (let i = 0; i < 26; i++) { const x = q(F0 + 1, F1 - 1), z = pz(x) + q(5, 15); if (i < 5) place('stack', x, z + 6, 1.4, 0, q(.9, 1.25)); else { put('sheaf', x, z, q(0, 3)); if (i % 2) put('sheaf', x + .45, z + .2, 1, .95); } }
    place('scare', (F0 + F1) / 2, pz((F0 + F1) / 2) + 6.5, .6, -2.4, 1.1);
    for (let i = 0, wn = Math.round((coarse ? 400 : 620) * DENS[quality]); i < wn; i++) { const x = q(F0, F1), z = pz(x) + (i % 4 ? q(3.2, 8) : q(8, 15)); put('wheat', x, z, q(0, 6), q(.9, 1.2), q(.8, 1.1), null, 1); }
    // дерева й кущі
    for (let i = 0; i < 30; i++) { const x = q(-24, W0), z = pz(x) + (i % 3 ? -q(4.6, 11) : q(12, 28)); tree(Q() < .5 ? 'birch' : 'oak', x, z, q(.8, 1.25), 1.2); }
    for (let i = 0; i < 92; i++) { const x = W0 + 3 + (X1 - W0 - 4) * Math.pow(Q(), .85), sd = Q() < .45 ? -1 : 1, z = pz(x) + sd * (sd < 0 ? 3.8 + Math.pow(Q(), 1.1) * 9 : 12 + Math.pow(Q(), 1.25) * 24); tree(Q() < .62 ? 'spruce' : Q() < .5 ? 'birch' : 'oak', x, z, q(.85, 1.5), 1); }
    for (let i = 0; i < 70; i++) { const x = q(X0, X1), z = zr(x) - HW - 3 - Math.pow(Q(), 1.3) * 34; put(Q() < .4 ? 'spruce' : Q() < .5 ? 'oak' : 'birch', x, z, q(0, 6), q(.9, 1.6), q(.9, 1.7), null, 0, .2); }
    for (let i = 0; i < 46; i++) { const x = q(X0, X1), z = pz(x) + (Q() < .5 ? -1 : 1) * q(3, 13); place('bush', x, z, .7, q(0, 6), q(.6, 1.25)); }
    for (let i = 0; i < 95; i++) { const x = q(X0, X1), sd = i % 3 ? 1 : -1; if (noise(x * .16, 3) < .36) continue; put('reed', x, zr(x) + sd * (HW + q(-.7, .5)), q(0, 6), q(.75, 1.2), q(.8, 1.2), WATER - .15, 1); }
  }
  const waterM = new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide,
    vertexShader: 'varying vec3 vW; varying float vK; uniform float uT,uIce; void main(){ vK=uv.x; vec4 w=modelMatrix*vec4(position,1.); w.y+=(1.-uIce)*(.035*sin(w.x*.9+uT*1.6+sin(w.z*.7))+.02*sin(w.z*1.7-uT*1.9)); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: SKY + `uniform sampler2D uN; uniform float uT; uniform vec3 uDeep,uShal,uAmb,uLight,uCam; varying vec3 vW; varying float vK;
uniform float uIce; void main(){ vec3 V=uCam-vW; float D=length(V); V/=D; vec2 p=vW.xz; if(uIce>.5){ vec4 q=texture2D(uN,p*.06),r=texture2D(uN,p*.21+.3); vec3 N=normalize(vec3((q.r-.5)*.12,1.,(q.g-.5)*.12)); float F=.08+.6*pow(1.-max(dot(N,V),0.),3.); vec3 R=reflect(-V,N); vec3 c=mix(uDeep,uShal,smoothstep(.2,.7,q.b)*.8+smoothstep(.4,1.,abs(vK))*.5); c=mix(c,vec3(1.),smoothstep(.9,.99,r.a)*.55); c*=uAmb*.62+uLight*.42; c=mix(c,skyc(R),F*.6); float sp=max(dot(R,uSun),0.); c+=uGlow*pow(sp,90.)*.5; vec3 d2=-V; d2.y=max(d2.y,0.); gl_FragColor=vec4(mix(c,skyc(normalize(d2)),fogf(D)),1.); return; } vec4 a=texture2D(uN,vec2((p.x-uT*.75)*.045,p.y*.09)),b=texture2D(uN,vec2((p.x-uT*1.3)*.11+.3,p.y*.2+p.x*.02)),c=texture2D(uN,vec2((p.x-uT*.5)*.3,p.y*.42+uT*.06));
 float far=1./(1.+D*.03); vec2 g=((a.rg-.5)*.7+(b.rg-.5)*.7+(c.rg-.5)*.8*far)*mix(.25,.62,far); vec3 N=normalize(vec3(g.x,1.,g.y)); float F=.04+.96*pow(1.-max(dot(N,V),0.),4.2); vec3 R=reflect(-V,N); R.y=abs(R.y);
 vec3 rf=skyc(R); float bk=smoothstep(.3,.08,R.y+(a.b-.5)*.16)*.62; rf=mix(rf,mix(vec3(.2,.32,.17),uHor,.3)*(.5+uLight*.55),bk);
 float e=abs(vK); vec3 col=mix(mix(uDeep,uShal,smoothstep(.35,1.,e)*.85+(b.b-.5)*.35+.08),rf,clamp(F,0.,.9)); float sp=max(dot(R,uSun),0.); col+=uGlow*(pow(sp,240.)*2.2+pow(sp,28.)*.22);
 float lace=texture2D(uN,vec2((p.x-uT*.6)*.16,p.y*.24)).a*.6+c.a*.4; float sh=smoothstep(.72,.9,e+(a.b-.5)*.18+.02*sin(uT*1.1+p.x)); float k=smoothstep(1.05-sh*.75,1.2-sh*.6,lace+.18)*sh+smoothstep(.93,1.,lace)*smoothstep(.6,.9,a.b)*.35; col=mix(col,clamp(uAmb*.7+uLight*.5,0.,1.),clamp(k,0.,1.)*.8);
 vec3 dr=-V; dr.y=max(dr.y,0.); gl_FragColor=vec4(mix(col,skyc(normalize(dr)),fogf(D)),1.); }` });

  /* ---------- небо, обрій, далекий Київ ---------- */
  const mkSky = () => new T.Mesh(new T.SphereGeometry(500, 24, 16), new T.ShaderMaterial({ uniforms: U, side: T.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; gl_Position.z=p.w*.99999; }',
    fragmentShader: SKY + `uniform sampler2D uN; uniform float uT; varying vec3 vD; uniform float uStar; void main(){ vec3 d=normalize(vD); vec3 c=skyc(d); float a=max(dot(d,uSun),0.); if(uStar>0.&&d.y>.02){ vec2 g=vec2(atan(d.z,d.x)*26.,d.y*46.); vec2 id=floor(g); float r=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5); vec2 o=fract(g)-.5-(vec2(fract(r*17.),fract(r*41.))-.5)*.6; c+=uStar*step(.62,r)*smoothstep(.13,.02,length(o))*(.55+.45*sin(uT*(1.+r*3.)+r*40.))*smoothstep(.02,.2,d.y); } c=mix(c,uGlow*.35+vec3(.72,.7,.62),smoothstep(.9982,.9989,a)); c+=uGlow*pow(a,300.)*.5;
 if(d.y>.01){ vec2 q=d.xz/(d.y+.18); vec2 w=vec2(uT*.0022,uT*.001); float n=texture2D(uN,q*.07+w).b*.62+texture2D(uN,q*.19-w*1.6+.4).b*.28+texture2D(uN,q*.5+w*2.).b*.12; float cv=smoothstep(.56,.86,n); float n2=texture2D(uN,(q+uSun.xz*.3)*.07+w).b; vec3 cc=mix(mix(uTop,uHor,.45)*.92,mix(uHor,vec3(1.),.5)+uGlow*.25*pow(a,3.),clamp(.6+(n-n2)*1.6,0.,1.)); c=mix(c,cc,cv*smoothstep(.02,.2,d.y)*.88); } gl_FragColor=vec4(c,1.); }` }));
  const sky = mkSky(); sky.frustumCulled = false; sky.renderOrder = 5; scene.add(sky);
  const farG = new T.Group(); scene.add(farG);
  for (const [R0, k, hh, sd] of [[330, .8, 30, 3], [250, .62, 17, 9]]) {
    const pos = [], idx = [], n = 120; for (let i = 0; i <= n; i++) { const a = TAU * i / n, y = hh * (.3 + .7 * noise(i * .24, sd)) + 2 * hash(i, sd); pos.push(Math.cos(a) * R0, -30, Math.sin(a) * R0, Math.cos(a) * R0, y, Math.sin(a) * R0); if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2, i * 2 + 1, i * 2 - 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: Object.assign({ k: { value: k } }, U), side: T.DoubleSide, vertexShader: 'varying vec3 vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: SKY + 'uniform float k; uniform vec3 uAmb,uFar; varying vec3 vD; void main(){ vec3 d=normalize(vec3(vD.x,max(vD.y*.4,0.),vD.z)); gl_FragColor=vec4(mix(uFar*(.5+uAmb*.8),skyc(d),k),1.); }' })); m.frustumCulled = false; m.renderOrder = 1; farG.add(m); (farG.hills = farG.hills || []).push(m);
  }
  {  // Київ на горі: вали, терем, Софія із золотими банями
    const p = [[boulder(3, 2, 5), two(0x5e7f46, 0x6f8d4e), TR(0, -6, 0, 0, 0, 0, 34, 15, 26)]]; for (let i = 0; i < 26; i++) { const a = PI * .55 + i * .165; p.push([Box(3.6, 3.2, 1.2), 0x8a6a4a, TR(Math.cos(a) * 20, 7, Math.sin(a) * 15, 0, -a + PI / 2)]); if (i % 5 === 0) p.push([Box(2.8, 6.4, 2.8), 0x7c5c3e, TR(Math.cos(a) * 20, 8.4, Math.sin(a) * 15)], [Cone(2.5, 2.4, 4), 0x9a7a4a, TR(Math.cos(a) * 20, 12.6, Math.sin(a) * 15, 0, PI / 4)]); }
    p.push([Box(9, 7, 8), 0xf3ead8, TR(0, 11, 0)]); for (const [x, z, h, r] of [[0, 0, 18.6, 2.1], [-3, 2.6, 16.4, 1.3], [-3, -2.6, 16.4, 1.3], [3, 2.6, 16.4, 1.3], [3, -2.6, 16.4, 1.3]]) p.push([Cyl(r * .85, r * .85, 3.4, 8), 0xf3ead8, TR(x, h - 2.6, z)], [Ball(r, 1), 0xf0b83a, TR(x, h, z, 0, 0, 0, 1, 1.05, 1), .02], [Cone(r * .3, r * 1.1, 6), 0xffd768, TR(x, h + r * 1.4, z)]);
    for (let i = 0; i < 9; i++) { const a = i * .7, r = 9 + hash(i, 2) * 5; p.push([Box(3.4, 3, 3), log, TR(Math.cos(a) * r, 7.5, Math.sin(a) * r, 0, a)], [Cone(2.9, 2.2, 4), 0xb8924e, TR(Math.cos(a) * r, 10, Math.sin(a) * r, 0, a + PI / 4)]); }
    const m = new T.Mesh(geo(raw(p)), wmat()); m.material.onBeforeCompile = (f => sh => { f(sh); sh.fragmentShader = sh.fragmentShader.replace('fogf(ds)', '.56'); })(m.material.onBeforeCompile); m.material.customProgramCacheKey = () => 'kyiv'; m.position.set(142, 9, -128); m.scale.setScalar(1.35); m.rotation.y = .5; m.renderOrder = 2; farG.add(m); farG.kyiv = m;
    const q = []; for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + hash(i) * .1, R0 = 270 + hash(i, 2) * 60, h = 46 + hash(i, 3) * 62; q.push([Cone(34 + hash(i, 4) * 26, h, 6), (x, y, z, f) => y > h * (.02 + .16 * hash(f, 2)) ? [.95, .97, 1] : mix([.34, .38, .48], [.46, .48, .56], hash(f, 7)), TR(Math.cos(a) * R0, h / 2 - 12, Math.sin(a) * R0, 0, i), .05]); }
    const pk = new T.Mesh(geo(raw(q)), m.material); pk.frustumCulled = false; pk.renderOrder = 1; pk.visible = false; farG.add(pk); farG.peaks = pk;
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
  const axeH = () => { const s = new T.Shape(); [[-.04, .07], [.12, .08], [.27, .23], [.33, .06], [.32, -.12], [.24, -.27], [.13, -.09], [-.04, -.07]].forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); const g = new T.ExtrudeGeometry(s, { depth: .035, bevelEnabled: false }); g.translate(0, 0, -.0175); return g; };
  function weapon(type, tier, acc) {   // уздовж +y від долоні
    const w = 0x6a472c, st = STEEL[Math.min(5, tier | 0)], a = acc ? acc : tier >= 4 ? 0xe8b53c : 0x5a4030, P = [];
    const pole = (l, r = .025, y0 = 0) => P.push([Cyl(r, r, l, 5), w, TR(0, y0 + l / 2 - .25, 0)]), blade = (l, wd, y = .12) => { P.push([Box(wd, l, .025), st, TR(0, y + l / 2, 0), .04], [Cone(wd * .72, wd * 1.6, 4), st, TR(0, y + l + wd * .6, 0, 0, PI / 4, 0, 1, 1, .35), .04]); };
    const hilt = (l = .16) => P.push([Box(.26, .05, .06), a, TR(0, .1, 0)], [Cyl(.02, .02, l, 5), w, TR(0, .02, 0)], [Ball(.04, 0), a, TR(0, -.08, 0)]);
    switch (type) {
      case 'sword': case 'varsword': case 'royal': hilt(); blade(.78, .075); break; case 'claymore': hilt(.3); blade(1.15, .1); break; case 'shortsword': hilt(); blade(.5, .07); break; case 'dagger': hilt(.12); blade(.3, .05); break;
      case 'saber': hilt(); for (let i = 0; i < 4; i++) P.push([Box(.08 - i * .008, .26, .024), st, TR(.005 + i * i * .02, .23 + i * .2, 0, 0, 0, -i * .2), .04]); P.push([Cone(.045, .16, 4), st, TR(.27, 1, 0, 0, 0, -.78, 1, 1, .4), .04]); break;
      case 'axe': case 'handaxe': case 'axe2': { const k = type === 'axe2' ? 1.35 : type === 'handaxe' ? .8 : 1; pole(.95 * k); P.push([axeH(), st, TR(.02, .6 * k, 0, 0, 0, 0, k * 1.1), .04], [Box(.1, .16, .09), a, TR(0, .6 * k, 0)]); if (type === 'axe2') P.push([axeH(), st, TR(-.02, .6 * k, 0, 0, PI, 0, k * 1.1), .04]); break; }
      case 'halberd': pole(2, .028, -.35); P.push([axeH(), st, TR(.02, 1.2, 0, 0, 0, 0, 1.1), .04]); P.push([Cone(.05, .38, 4), st, TR(0, 1.55, 0)]); break;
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
    const at = { body: [0] }; p.push([Cyl(.21, .2, .48, 8), plate || main, TR(0, 1.2, 0, 0, 0, 0, .82, 1, 1.12), .05, 1], [Cyl(.2, .3, .44, 8, true), plate || main, TR(0, .84, 0, 0, 0, 0, .9, 1, 1.05), .05, 0], [Cyl(.225, .225, .07, 8), sty === 'royal' ? 0xf0b83a : 0x4a3020, TR(0, .99, 0, 0, 0, 0, .86, 1, 1.12), .02, 0], [Box(.05, .08, .1), 0xd9a441, TR(.19, .99, 0), 0, 0], [Cyl(.305, .31, .055, 8, true), trim, TR(0, .64, 0, 0, 0, 0, .9, 1, 1.05), .03, 0]);
    if (plate) p.push([Cyl(.25, .32, .16, 8, true), main, TR(0, .6, 0, 0, 0, 0, .9, 1, 1.05), .05, 0]);
    if (sty === 'shirt') p.push([Box(.02, .3, .09), trim, TR(.178, 1.28, 0, 0, 0, .04), 0, 1], [Cyl(.1, .12, .05, 7), trim, TR(0, 1.44, 0), .02, 1]);
    if (sty === 'leather') p.push([Box(.06, .56, .06), 0x3a261a, TR(.17, 1.22, 0, .6), 0, 1], [Box(.06, .56, .06), 0x3a261a, TR(-.17, 1.22, 0, -.6), 0, 1]);
    if (sty === 'lamellar' || sty === 'royal') for (let k = 0; k < 4; k++) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + k * .3; p.push([Box(.03, .12, .12), sty === 'royal' ? (k % 2 ? 0xf0b83a : 0xc9d0d6) : two(0xb9c1c9, 0x8f98a2), TR(Math.cos(a) * .185, 1.02 + k * .11, Math.sin(a) * .245, 0, -a), .06, 1]); }
    at.body[1] = p.length; if (L.only === 'body') { p.push([Ball(.115, 1), plate || main, TR(0, 1.37, -.27), .05], [Ball(.115, 1), plate || main, TR(0, 1.37, .27), .05], [Cyl(.075, .07, .34, 6), plate || main, TR(0, 1.2, -.3, .16), .05], [Cyl(.075, .07, .34, 6), plate || main, TR(0, 1.2, .3, -.16), .05], [Cyl(.08, .08, .05, 6), trim, TR(0, 1.03, -.327, .16)], [Cyl(.08, .08, .05, 6), trim, TR(0, 1.03, .327, -.16)]); return p; }
    // ноги
    for (const [b, z] of [[7, -.11], [9, .11]]) p.push([Cyl(.095, .075, .46, 6), legC, TR(0, .69, z), .04, b], [Cyl(.07, .062, .36, 6), L.boots === 'lapti' ? 0xd8cbb0 : bt, TR(0, .3, z), .05, b + 1], [Box(.27, .1, .13), bt, TR(.05, .06, z), .05, b + 1]);
    // руки
    const sl = plate || main, glove = sty === 'lamellar' || sty === 'royal' ? 0x9aa2aa : null;
    for (const [b, z] of [[3, -.27], [5, .27]]) { p.push([Ball(.1, 1), plate || (sty === 'lamellar' || sty === 'royal' ? metal : main), TR(0, 1.37, z), .05, b], [Cyl(.068, .062, .3, 6), sl, TR(0, 1.23, z * 1.04), .05, b], [Cyl(.062, .055, .24, 6), glove || sl, TR(0, .98, z * 1.08), .05, b + 1], [Cyl(.063, .063, .045, 6), glove ? 0xd9a441 : trim, TR(0, .88, z * 1.08), .02, b + 1], [Ball(.06, 0), L.claws ? 0x8a9a92 : skin, TR(.01, .81, z * 1.08), .03, b + 1]); if (L.claws) for (const k of [-.03, 0, .03]) p.push([Cone(.013, .13, 3), 0xe8e4d8, TR(.05, .74, z * 1.08 + k, 0, 0, 2.7), 0, b + 1]); }
    // голова
    p.push([Cyl(.06, .07, .1, 6), skin, TR(0, 1.47, 0), .02, 2], [Ball(.155, 1), skin, TR(.01, 1.64, 0, 0, 0, 0, .98, 1.1, .92), .025, 2], [Box(.05, .06, .045), skin, TR(.165, 1.62, 0), 0, 2], [Box(.02, .035, .032), L.claws ? 0xffd23a : 0x1e1612, TR(.148, 1.665, .055), 0, 2], [Box(.02, .035, .032), L.claws ? 0xffd23a : 0x1e1612, TR(.148, 1.665, -.055), 0, 2], [Box(.025, .018, .06), hair, TR(.146, 1.705, .055, .12), 0, 2], [Box(.025, .018, .06), hair, TR(.146, 1.705, -.055, -.12), 0, 2]);
    p.push([Ball(.168, 1), hair, TR(-.03, 1.69, 0, 0, 0, .25, .95, .95, 1), .08, 2]);
    if (L.beard) p.push([Cone(.115, .25, 6), hair, TR(.085, 1.49, 0, 0, 0, PI + .28, 1, 1, .95), .1, 2], [Box(.04, .03, .13), hair, TR(.155, 1.585, 0), .05, 2]); else p.push([Box(.02, .014, .055), 0x9a4a3a, TR(.152, 1.565, 0), 0, 2]);
    if (L.fem) { p.push([new T.CylinderGeometry(.16, .2, .5, 7, 1, true, PI * 1.5 - 1.7, 3.4), hair, TR(-.03, 1.5, 0), .1, 2], [new T.CylinderGeometry(.2, .15, .46, 7, 1, true, PI * 1.5 - 1.4, 2.8), hair, TR(-.06, 1.06, 0), .1, 1], [Cyl(.27, .4, .56, 9, true), main, TR(0, .42, 0, 0, 0, 0, .9, 1, 1), .06, 0], ...[0, 1, 2, 3, 4, 5, 6].map(i => [Ball(.04, 0), [0xf4f0e6, 0xd8342e, 0xf3cc35][i % 3], TR(Math.cos(i * .9) * .165, 1.79, Math.sin(i * .9) * .165), 0, 2])); }
    if (L.horn) for (const q of [-1, 1]) p.push([Cyl(.018, .035, .34, 4), 0xc8b898, TR(-.02, 1.92, q * .14, q * .6), .08, 2], [Cyl(.01, .02, .22, 4), 0xc8b898, TR(.05, 2.06, q * .24, q * .2, 0, -.7), .08, 2], [boulder(38), 0x5a7a3a, TR(-.02, 1.4, q * .26, 0, q, 0, .15), .12, 1]);
    if (L.hood) p.push([Cone(.235, .5, 8), main, TR(-.05, 1.8, 0, 0, 0, .22), .07, 2], [new T.CylinderGeometry(.215, .27, .3, 9, 1, true, 2.2, 4.9), main, TR(-.02, 1.56, 0, 0, -PI / 2 + .02, 0), .07, 2]);
    const hs = L.hood ? null : L.helm, ha = L.acc && L.acc.helm; at.helm = p.length;
    if (hs === 'cap') p.push([Cyl(.17, .185, .09, 8), 0x6a4a30, TR(-.005, 1.75, 0), .12, 2], [Ball(.15, 1), ha || 0x9a3b2c, TR(-.01, 1.8, 0, 0, 0, 0, 1, .8, 1), .05, 2]);
    else if (hs === 'fur') p.push([Cyl(.19, .2, .12, 8), 0x4a3526, TR(-.005, 1.76, 0), .2, 2], [Cone(.15, .22, 7), 0x7a2f2a, TR(-.01, 1.9, 0), .05, 2]);
    else if (hs) { const m = hs === 'royal' ? 0xf0c04a : metal; p.push([Cyl(.18, .185, .1, 9), m, TR(-.005, 1.74, 0), .05, 2], [Cone(.182, .3, 9), m, TR(-.005, 1.93, 0), .07, 2], [Cyl(.19, .19, .03, 9), ha || 0xd9a441, TR(-.005, 1.71, 0), .02, 2], [Cyl(.012, .02, .12, 4), ha || 0xd9a441, TR(-.005, 2.12, 0), 0, 2]); if (hs === 'nasal' || hs === 'aventail') p.push([Box(.02, .15, .035), m, TR(.175, 1.65, 0), 0, 2]); if (hs === 'aventail' || hs === 'royal') p.push([new T.CylinderGeometry(.185, .24, .24, 9, 1, true, 2.2, 4.9), plate || two(0x9aa2aa, 0x7e868e), TR(-.01, 1.57, 0, 0, -PI / 2 + .02, 0), .06, 2]); if (hs === 'royal') p.push([Box(.02, .3, .02), 0xb8322a, TR(-.03, 2.2, 0, 0, 0, .5), 0, 2]); }
    if (L.only === 'helm') return p.slice(at.helm);
    if (L.amulet) p.push([Ball(.035, 0), L.acc && L.acc.amulet || 0xe8b53c, TR(.19, 1.27, 0), 0, 1]);
    // зброя, щит, плащ
    const place = (parts, mat, b) => parts.forEach(q => p.push([q[0], q[1], mat.clone().multiply(q[2] || new T.Matrix4()), q[3], b]));
    const ranged = L.wType === 'bow' || L.wType === 'crossbow';
    if (L.wType) { const w = weapon(L.wType, L.wTier || 1, L.acc && L.acc.weapon); if (L.wType === 'bow') place(w, TR(.04, .8, -.31, 0, 0, PI / 2 * 0 - PI / 2 + 1.5), 4); else if (L.wType === 'crossbow') place(w, TR(.06, .8, .31, 0, 0, -.1), 6); else place(w, TR(.02, .8, .31, 0, 0, -1.2), 6); }
    if (L.off) place(weapon(L.off.type, L.off.tier, L.acc && L.acc.off), TR(.02, .8, -.31, 0, 0, -1.2), 4);
    at.sh = p.length; if (L.shield && !ranged) { const s = L.shield, ca = L.acc && L.acc.shield, Y = .98, Z = -.4; if (s === 'kite' || s === 'royal') { const c = s === 'royal' ? 0xb8322a : 0x2f5a9a; p.push([Cyl(.3, .3, .05, 10), c, TR(.04, Y + .1, Z, PI / 2), .04, 4], [Cone(.29, .62, 10), c, TR(.04, Y - .25, Z, PI, 0, 0, 1, 1, .09), .04, 4], [Box(.05, .8, .07), ca || 0xf0e4c0, TR(.04, Y, Z - .03), 0, 4], [Box(.5, .05, .07), ca || 0xf0e4c0, TR(.04, Y + .14, Z - .03), 0, 4]); } else { const c = s === 'wicker' ? two(0xb0925c, 0x8a6c3e) : s === 'rimmed' ? 0x2f5a9a : 0xb8322a; p.push([Cyl(.36, .36, .05, 14), c, TR(.04, Y, Z, PI / 2), .06, 4], [new T.TorusGeometry(.355, .025, 5, 14), s === 'wicker' ? 0x6a4a2c : metal, TR(.04, Y, Z), .03, 4], [Ball(.09, 1), ca || metal, TR(.04, Y, Z - .03), .03, 4]); if (s !== 'wicker') for (let i = 0; i < 4; i++) p.push([Box(.045, .25, .055), 0xf0e4c0, TR(.04 + Math.cos(i * PI / 2 + .78) * .2, Y + Math.sin(i * PI / 2 + .78) * .2, Z - .005, 0, 0, i * PI / 2 - .78), 0, 4]); } }
    if (L.only === 'shield') return p.slice(at.sh);
    if (L.cloak) p.push([new T.CylinderGeometry(.235, .3, .52, 7, 1, true, PI * 1.5 - 1.25, 2.5), L.cloak, TR(-.01, 1.18, 0, 0, 0, -.05), .05, 11], [new T.CylinderGeometry(.3, .4, .5, 7, 1, true, PI * 1.5 - 1.2, 2.4), L.cloak, TR(-.035, .69, 0, 0, 0, -.05), .08, 11], [Cyl(.15, .25, .1, 8), L.cloak, TR(-.01, 1.42, 0), .05, 1], [Ball(.04, 0), 0xf0b83a, TR(.13, 1.4, .1), 0, 1]);
    if (L.staff) place([[Cyl(.022, .03, 1.75, 5), 0x7a5636, TR(0, 0, 0)], [Ball(.06, 0), 0x9a7a4a, TR(0, .9, 0)]], TR(.06, .9, .33), 6);
    const r = rig(HJ, p); r.kind = 'human'; r.w = L.wType; return r;
  }
  const BP = { wolf: [0x8d8f94, 0x5d5f66, 0xc2c0ba, 0xffc83a], darkwolf: [0x454954, 0x22242c, 0x747883, 0xff4a26], lynx: [0xc49a62, 0x8a6238, 0xe8d8b8, 0x9ae04a], werewolf: [0x5a4a42, 0x2e2622, 0x8a7a6e, 0xffb02a], ashwolf: [0x6a6664, 0x3a3838, 0x9a9490, 0xff7a3a], whitewolf: [0xe4e8ec, 0xaab4be, 0xffffff, 0x6ac4ff], boar: [0x6a4a38, 0x3a2820, 0x8e6c58, 0x20140e], direboar: [0x4a3a34, 0x1e1612, 0x7a6258, 0xff5a3a], ironboar: [0x5c626c, 0x2c3038, 0x8a929c, 0xff5a3a], bear: [0x7a5238, 0x4a3022, 0xa07a5a, 0x1e1410], dog: [0xb8824c, 0x6e4626, 0xf0dcb8, 0x2a1a10], blackbear: [0x3a3230, 0x1c1816, 0x6a5a52, 0x1e1410], werebear: [0x6a4a4a, 0x3a2626, 0x9a7a70, 0xff5a3a], bog: [0x5f7a44, 0x36482a, 0x8aa060, 0xffe03a], deepbog: [0x3a6a62, 0x1e3c3a, 0x6aa090, 0x8affd0], bloodwolf: [0x7a3430, 0x3e1614, 0xa8625a, 0xffd23a] };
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
    if (kind === 'bog') p.push(...[0, 1, 2, 3, 4, 5].map(i => [Cone(.03, .5 + hash(i) * .3, 3), 0x8a9a4a, TR(-.35 + i * .14, H + .62, (hash(i, 2) - .5) * .4, (hash(i, 3) - .5) * .5), .1, i > 3 ? 1 : 0]), ...[0, 1, 2].map(i => [Ball(.09, 1), 0xd8442e, TR(-.3 + i * .22, H + .5 - i * .02, (i % 2 - .5) * .42, 0, 0, 0, 1, .55, 1), .05, 0]), ...[0, 1, 2, 3].map(i => [boulder(70 + i), two(0x4a6a2c, 0x7a9a44), TR(-.4 + i * .25, H + .3, (i % 2 - .5) * .5, 0, i, 0, .26, .2, .24), .12, i > 2 ? 1 : 0]), [Box(.1, .05, .34), 0x1a1e12, TR(hx + .36, hy - .1, 0), 0, 2], ...[-1, 1].map(q => [Ball(.065, 0), c[3], TR(hx + .2, hy + .1, q * .13), 0, 2]));
    // лапи
    for (const [b, x, z] of [[4, fx, -W], [6, fx, W], [8, bx, -W], [10, bx, W]]) { const back = b > 7; p.push([Cyl(lw * (back ? 1.9 : 1.5), lw * 1.05, H * .56, 6), fur, TR(x, H * .72, z, 0, 0, back ? .12 : 0), .08, b], [Cyl(lw * 1.02, lw * .8, H * .46, 5), boar ? dk : fur, TR(x - (back ? .02 : 0), H * .25, z), .08, b + 1], [Box(lw * 2.8, .07, lw * 2.1), dk, TR(x + .03, .035, z), .05, b + 1]); }
    // хвіст
    if (boar) p.push([Cyl(.012, .02, .24, 4), dk, TR(-.62, H + .02, 0, 0, 0, .5), 0, 12]); else if (!bear) p.push([Ball(1, 1), fur, TR(-.74, H - .03, 0, 0, 0, .55, .21, .085, .08), .12, 12], [Cone(.075, .24, 6), dk, TR(-.96, H - .17, 0, 0, 0, 2.1), .1, 12]);
    const r = rig(J, p); r.kind = kind; r.H = H; return r;
  }
  function dragon(name) {   // Змій Горинич має три голови, решта зміїв по одній
    const three = !/Тугарин|Каяльськ/.test(name) && name !== 'Змій', c = /Тугарин/.test(name) ? [0x7a2a26, 0x3e1412, 0xe0a05a] : /Каяльськ/.test(name) ? [0x2a6a72, 0x143a42, 0xb8d8a0] : [0x4a7a34, 0x24421e, 0xe0c878], H = 1.2, F = two(c[0], mixH(c[0], c[1], .5)), dk = c[1], bl = c[2], p = [], J = [[-1, 0, H, 0], [0, .6, H + .12, 0]];
    const N = three ? [0, -1, 1] : [0]; N.forEach((z, i) => { const b = J.length, lo = i ? -.38 : .22, f = i ? .34 : 0; J.push([1, .9, H + .4, z * .34], [b, 1.02 + f, H + 1.3 + lo, z * .85], [b + 1, 1.62 + f, H + 1.86 + lo, z * 1.25], [b + 2, 1.74 + f, H + 1.74 + lo, z * 1.25]); });
    const w = J.length; J.push([1, .15, H + .6, -.42], [w, -.35, H + 2.1, -1.35], [1, .15, H + .6, .42], [w + 2, -.35, H + 2.1, 1.35]); const l = J.length; J.push([0, .62, H - .1, -.5], [0, .62, H - .1, .5], [0, -.6, H - .1, -.5], [0, -.6, H - .1, .5]); const t = J.length; J.push([0, -.95, H, 0], [t, -1.75, H - .25, 0], [t + 1, -2.5, H - .5, 0]);
    p.push([boulder(22, 2, 3), F, TR(-.1, H, 0, 0, 0, 0, 1.12, .66, .6), .09, 0], [boulder(24, 1, 3), F, TR(.6, H + .14, 0, 0, 0, .3, .68, .64, .58), .09, 1], [Ball(1, 1), bl, TR(.2, H - .32, 0, 0, 0, .12, .95, .4, .4), .06, 0]);
    for (let i = 0; i < 8; i++) p.push([Cone(.12, .36, 4), bl, TR(.75 - i * .24, H + .72 - Math.abs(i - 2) * .035, 0, 0, 0, .5), .08, i < 3 ? 1 : 0]);
    const seg = (a, b, r0, r1, bone, col = F) => { const A = V3(...a), B = V3(...b), d = B.clone().sub(A), m = new T.Matrix4().compose(A.clone().add(B).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()), V3(1, 1, 1)); p.push([Cyl(r1, r0, d.length() + .1, 7), col, m, .08, bone], [Ball(r1 * 1.05, 1), col, TR(b[0], b[1], b[2]), .08, bone]); };
    N.forEach((z, i) => { const b = 2 + i * 4, a = J[b].slice(1), m = J[b + 1].slice(1), h = J[b + 2].slice(1); seg(a, m, .3, .2, b); seg(m, h, .2, .15, b + 1); for (let q = 0; q < 4; q++) p.push([Cone(.06, .2, 4), bl, TR(lerp(a[0], h[0], .2 + q * .24) - .2, lerp(a[1], h[1], .2 + q * .24) + .12, lerp(a[2], h[2], .2 + q * .24), 0, 0, 1), .06, q < 2 ? b : b + 1]);
      const [x, y, zz] = h; p.push([boulder(36, 1, 3), F, TR(x + .05, y + .05, zz, 0, 0, 0, .32, .27, .27), .08, b + 2], [Tor(.02, .02), dk, TR(x, y, zz), 0, b + 2], [Cyl(.15, .25, .62, 6), F, TR(x + .44, y + .01, zz, 0, 0, -PI / 2 - .1, .82, 1, 1), .07, b + 2], [Ball(.15, 0), F, TR(x + .72, y + .02, zz, 0, 0, 0, .8, .8, 1), .07, b + 2], [Box(.62, .09, .27), bl, TR(x + .42, y - .25, zz, 0, 0, -.3), .05, b + 3], [Box(.34, .02, .1), 0xd8322a, TR(x + .44, y - .2, zz, 0, 0, -.28), 0, b + 3], [Ball(.045, 0), dk, TR(x + .76, y + .12, zz + .07), 0, b + 2], [Ball(.045, 0), dk, TR(x + .76, y + .12, zz - .07), 0, b + 2]); for (const s of [-1, 1]) p.push([Cone(.05, .42, 5), bl, TR(x - .2, y + .28, zz + s * .13, s * .3, 0, 1), .06, b + 2], [Box(.13, .09, .05), 0xffd23a, TR(x + .24, y + .15, zz + s * .235, 0, s * .2, -.15), 0, b + 2], [Box(.04, .09, .055), 0x1a0a08, TR(x + .26, y + .15, zz + s * .238, 0, s * .2, -.15), 0, b + 2], [Box(.26, .07, .12), dk, TR(x + .22, y + .23, zz + s * .2, 0, s * .2, -.3), .05, b + 2], ...[0, 1, 2].map(q => [Cone(.028, .13, 4), 0xf8f4e8, TR(x + .4 + q * .13, y - .16 - q * .005, zz + s * (.13 - q * .02), 0, 0, PI), 0, b + 2])); });
    for (const [k, s] of [[w, -1], [w + 2, 1]]) { const A = [.15, H + .6, .42 * s], B = [-.35, H + 2.1, 1.35 * s], E = [-1.1, H + 3, 3 * s]; seg(A, B, .1, .07, k, dk); seg(B, E, .07, .03, k + 1, dk); const mem = two(mixH(c[0], 0xe08040, .35), mixH(c[0], 0xc05a30, .5)); p.push([tri3(...A, ...B, -1.4, H + .5, .5 * s), mem, null, .06, k], [tri3(-1.4, H + .5, .5 * s, ...B, -1.9, H + .9, 1.5 * s), mem, null, .06, k], [tri3(...B, ...E, -2, H + 1.5, 2.5 * s), mem, null, .06, k + 1], [tri3(...B, -2, H + 1.5, 2.5 * s, -1.9, H + .9, 1.5 * s), mem, null, .06, k + 1]); }
    [[.62, -.5], [.62, .5], [-.6, -.5], [-.6, .5]].forEach(([x, z], i) => p.push([Cyl(.24, .15, .75, 7), F, TR(x, H - .38, z, 0, 0, i > 1 ? .12 : 0), .08, l + i], [Cyl(.13, .11, .5, 6), F, TR(x + .05, .28, z), .08, l + i], [Box(.42, .12, .32), dk, TR(x + .14, .06, z), .06, l + i], ...[-.1, 0, .1].map(q => [Cone(.04, .18, 4), 0xf0e8d0, TR(x + .4, .06, z + q, 0, 0, -PI / 2), 0, l + i])));
    seg([-.85, H, 0], [-1.75, H - .25, 0], .38, .25, t); seg([-1.75, H - .25, 0], [-2.5, H - .5, 0], .25, .14, t + 1); seg([-2.5, H - .5, 0], [-3.4, H - .55, 0], .14, .05, t + 2); p.push([Cone(.24, .6, 4), bl, TR(-3.6, H - .52, 0, 0, 0, PI / 2, 1, 1, .3), .05, t + 2]);
    const r = rig(J, p); r.kind = 'dragon'; r.H = H; r.nk = N.length; r.w0 = w; r.l0 = l; r.t0 = t; return r;
  }
  function animDragon(r, s, dt) {
    const t = r.t, T_ = U.uT.value + (r.seed || 0); zero(r); let k = 1 - Math.exp(-10 * dt), by = .04 * Math.sin(T_ * 1.8), lean = 0; const fl = Math.sin(T_ * (s.walk ? 5 : 2.4));
    for (const [w, q] of [[r.w0, -1], [r.w0 + 2, 1]]) { t[w][0] = q * (.15 - .32 * fl); t[w + 1][0] = q * (.2 - .4 * Math.sin(T_ * (s.walk ? 5 : 2.4) - .8)); }
    for (let i = 0; i < r.nk; i++) { const b = 2 + i * 4, o = i * 2.1; t[b][2] = .12 * Math.sin(T_ * 1.3 + o); t[b][0] = .1 * Math.sin(T_ * .9 + o); t[b + 1][2] = -.18 + .14 * Math.sin(T_ * 1.6 + o + 1); t[b + 2][2] = -.1 + .1 * Math.sin(T_ * 1.9 + o + 2); t[b + 2][1] = .2 * Math.sin(T_ * .8 + o); t[b + 3][2] = -.12 - .14 * Math.sin(T_ * 2 + o);
      if (s.atk != null) { const u = cl(s.atk * 1.25 - i * .1), w = sst(0, .45, u), h = sst(.42, .62, u), rc = sst(.8, 1, u); t[b][2] = .5 * w - 1.15 * h + .6 * rc; t[b + 1][2] = .3 * w - .5 * h; t[b + 2][2] = .3 * w + .25 * h; t[b + 3][2] = -.3 * w - .7 * h * (1 - rc); } if (s.hurt) t[b + 1][2] += .3; }
    for (let i = 0; i < 3; i++) { t[r.t0 + i][1] = .22 * Math.sin(T_ * 1.5 - i * .8); t[r.t0 + i][2] = .06 * Math.sin(T_ * 1.1 - i); }
    if (s.walk) for (let i = 0; i < 4; i++) t[r.l0 + i][2] = .45 * Math.sin(r.ph * .8 + [0, PI, PI, 0][i]);
    if (s.atk != null) { k = 1 - Math.exp(-22 * dt); lean = -.3 * sst(0, .4, s.atk) + .75 * sst(.4, .6, s.atk) * (1 - sst(.75, 1, s.atk)); by += .1 * sst(0, .4, s.atk); }
    if (s.wind) { t[0][2] = .28; by = .3; }
    if (s.dead != null) { const u = sst(0, 1, cl(s.dead)); t[0][0] = 1.1 * u; by = -.7 * u; for (let i = 0; i < r.nk; i++) t[2 + i * 4][2] = -1 * u; k = 1; }
    apply(r, k); r.b[0].position.y = damp(r.b[0].position.y, r.rest[0].y + by, 14, dt); return lean;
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
  const proG = {}; const proGeo = n => proG[n] || (proG[n] = geo(pget(n), 'aw'), proG[n].keep = true, proG[n]);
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
  const PN = 1300, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 4), ps = new Float32Array(PN), pool = Array.from({ length: 700 }, () => ({ l: 0 })); let pi = 0;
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

  /* ---------- погода, вогні, птахи, світло ліхтаря ---------- */
  const WU = { uB: { value: V3(26, 13, 24) }, uCen: { value: V3() }, uV: { value: V3() }, uC1: { value: new T.Color() }, uC2: { value: new T.Color() }, uS: { value: V3(.05, .5, 0) }, uK: { value: 0 } }, WN = coarse ? 520 : 900;
  const wxP = (() => { const a = new Float32Array(WN * 3), r = new Float32Array(WN); for (let i = 0; i < WN; i++) { a[i * 3] = Math.random(); a[i * 3 + 1] = Math.random(); a[i * 3 + 2] = Math.random(); r[i] = Math.random(); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('r', new T.BufferAttribute(r, 1));
    const m = new T.Points(g, new T.ShaderMaterial({ uniforms: Object.assign({}, U, WU), transparent: true, depthWrite: false,
      vertexShader: 'attribute float r; uniform vec3 uB,uCen,uV,uS,uC1,uC2; uniform float uT,uPx,uK; varying vec4 vC; varying float vR; void main(){ vec3 v=uV*(.7+.6*r); vec3 p=position*uB+v*uT; p.x+=sin(uT*(.6+r)+r*40.)*uS.y; p.z+=cos(uT*(.5+r*.8)+r*70.)*uS.y; p.y+=sin(uT*.7+r*50.)*uS.z; p=mod(p-uCen+uB*.5,uB)+uCen-uB*.5; p.y+=uB.y*.32; vec3 e=abs(p-uCen-vec3(0.,uB.y*.32,0.))/(uB*.5); float a=(1.-smoothstep(.8,1.,max(e.x,e.z))); if(uK>2.5&&uK<3.5) a*=pow(.5+.5*sin(uT*(1.5+r*2.)+r*60.),3.); vC=vec4(mix(uC1,uC2,step(.5,fract(r*7.))),a*uS.x); vR=r; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp((uK>3.5?.13:uK>2.5?.13:uK>1.5?.085:.05)*(.6+.8*r)*uPx/max(-q.z,.6),1.,60.); }',
      fragmentShader: 'uniform float uT,uK; varying vec4 vC; varying float vR; void main(){ vec2 d=gl_PointCoord-.5; float a; if(uK>3.5){ float t=uT*(1.5+vR*2.)+vR*30.; float c=cos(t),s=sin(t); d=mat2(c,-s,s,c)*d; d.y*=1.4+1.2*sin(t*1.7); a=1.-smoothstep(.2,.3,abs(d.x)+abs(d.y)*.9); } else a=smoothstep(.5,.1,length(d)); if(a*vC.a<.02) discard; gl_FragColor=vec4(vC.rgb,vC.a*a); }' })); m.frustumCulled = false; m.renderOrder = 9; m.visible = false; scene.add(m); return m; })();
  const rainL = (() => { const N = coarse ? 420 : 700, a = new Float32Array(N * 6), e = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); a.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('e', new T.BufferAttribute(e, 1));
    const m = new T.LineSegments(g, new T.ShaderMaterial({ uniforms: Object.assign({}, U, WU), transparent: true, depthWrite: false, vertexShader: 'attribute float e; uniform vec3 uB,uCen,uV; uniform float uT; varying float vA; void main(){ vec3 p=mod(position*uB+uV*uT*(.85+.3*position.x)-uCen+uB*.5,uB)+uCen-uB*.5; p.y+=uB.y*.32; p+=uV*.028*e; vA=(1.-e*.8)*.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'uniform vec3 uC1; varying float vA; void main(){ gl_FragColor=vec4(uC1,vA); }' })); m.frustumCulled = false; m.renderOrder = 9; m.visible = false; scene.add(m); return m; })();
  const birdG = new T.BufferGeometry(), BN = 8, birdA = new Float32Array(BN * 18); birdG.setAttribute('position', new T.BufferAttribute(birdA, 3).setUsage(T.DynamicDrawUsage));
  const birds = new T.Mesh(birdG, new T.MeshBasicMaterial({ color: 0x3a3a44, side: T.DoubleSide, fog: false })); birds.frustumCulled = false; birds.renderOrder = 6; scene.add(birds);
  const lampA = new T.PointLight(0xffc890, 0, 15, 1.3), lampB = new T.PointLight(0xff9a48, 0, 13, 1.3); lampA.visible = lampB.visible = false; scene.add(lampA, lampB);
  const WK = { mote: [1, [.3, -.03, .1], [.55, .8, .5]], snow: [2, [-.7, -1.35, .2], [.95, .5, 0]], fly: [3, [.12, .02, .05], [1, 1.2, .5]], leaf: [4, [-.9, -.75, .25], [1, .8, .2]], ash: [2, [.5, .55, .1], [.8, .7, .3]] };
  let flash = 0, nextFlash = 6;
  function theme() {
    const w = C.wx, z = w && WK[w.k]; U.uStar.value = C.star ? 1 : 0; U.uFar.value.fromArray(rgb(C.far || 0x3d613f)); U.uIce.value = C.ice ? 1 : 0; sky.visible = true; farG.visible = !C.roof; farG.kyiv.visible = !!C.kyiv; farG.peaks.visible = !!C.peaks; for (const m of farG.hills) m.visible = !C.roof;
    wxP.visible = !!z; rainL.visible = !!w && w.k === 'rain'; if (w) { WU.uC1.value.set(w.c[0]); WU.uC2.value.set(w.c[1]); } if (z) { WU.uK.value = z[0]; WU.uV.value.set(...z[1]); WU.uS.value.set(...z[2]); wxP.geometry.setDrawRange(0, Math.round(WN * ({ mote: .16, fly: .2, leaf: .32, ash: .5 }[w.k] || 1))); } else if (rainL.visible) WU.uV.value.set(-2.6, -15, .6);
    lampA.visible = lampB.visible = !!C.lamp; birds.visible = !C.roof && !C.star && !C.bolt; birds.material.color.set(C.gulls ? 0xf4f4f0 : 0x3a3a44);
  }
  function sky3d(HX, HY, HZ, t, dt) {
    WU.uCen.value.set(HX + 3, HY, HZ); if (C.lamp) { lampA.position.set(HX - .4, HY + 2.3, HZ + .9); lampA.intensity = C.roof ? .75 : .5; let b = null, bd = 16; for (const f of world.fires) { const d = Math.abs(f[0] - HX - 1.5); if (d < bd) { bd = d; b = f; } } if (b) { lampB.position.set(b[0], b[1] + .6, b[2]); lampB.intensity = (1.15 + .18 * Math.sin(t * 13) + .1 * Math.sin(t * 29)) * cl((16 - bd) / 5) * Math.min(1.4, .7 + b[3] * .4); } else lampB.intensity = 0; }
    if (C.bolt && !calm) { nextFlash -= dt; if (nextFlash < 0) { flash = 1; nextFlash = rn(5, 13); } if (flash > 0) { flash -= dt * 2.6; const a = Math.max(0, flash) * (.55 + .45 * Math.sin(flash * 34)); LT.hemi.intensity += a * .9; U.uHor.value.addScalar(a * .3); U.uTop.value.addScalar(a * .22); } }
    if (birds.visible) { for (let i = 0; i < BN; i++) { const s = C.gulls ? .5 : .34, a = t * .05 + (i % 3) * .11, u = ((t * (1.6 + (i % 3) * .3) + i * 13) % 80) - 30, x = HX + u * .9 + (i * 5 % 9), y = HY + 11 + (i * 7 % 5) + Math.sin(t * .6 + i), z = HZ - 16 - (i * 11 % 17) + 4 * Math.sin(a * 3 + i), f = .55 * Math.sin(t * 7 + i * 2), q = i * 18; birdA.set([x + .25 * s, y, z, x - .25 * s, y, z, x - .1 * s, y + f * s, z - s, x + .25 * s, y, z, x - .1 * s, y + f * s, z + s, x - .25 * s, y, z], q); } birdG.attributes.position.needsUpdate = true; }
    for (const g of world.glow) if (Math.abs(g[0] - HX) < 30 && Math.random() < dt * 1.2) spark(g[0] + rn(-.4, .4), g[1], g[2] + rn(-.4, .4), 0, rn(.2, .5), 0, rn(1, 2), .07, g[3], .9, 0);
  }
  function fires(HX, t, dt, point) {
    for (const f of world.fires) { const d = Math.abs(f[0] - HX - 3); if (d > 26) continue; const s = f[3], k = .85 + .15 * Math.sin(t * 17 + f[0]); point(f[0], f[1] + .25 * s, f[2], [1, .62, .25], .26 * k, 2.3 * s + .5); point(f[0], f[1] + .1 * s, f[2], [1, .86, .5], .55 * k, .55 * s); if (Math.random() < dt * (d < 14 ? 26 : 10) * Math.min(1.6, .6 + s * .5)) spark(f[0] + rn(-.16, .16) * s, f[1], f[2] + rn(-.16, .16) * s, rn(-.1, .12), rn(.9, 1.9) * Math.sqrt(s), rn(-.1, .1), rn(.35, .75), .42 * Math.sqrt(s), Math.random() < .5 ? [1, .74, .26] : [1, .42, .12], .85, -1); }
    for (const g of world.glow) if (Math.abs(g[0] - HX) < 34) point(g[0], g[1], g[2], g[3], .2 + .05 * Math.sin(t * 2 + g[0]), g[4]);
    if (C.wisps) for (let i = 0; i < 9; i++) { const x = Math.floor(HX / 40) * 40 + i * 9 - 10 + 1.6 * Math.sin(t * .4 + i * 3), z = pz(x) - 5 - (i % 4) * 2 + Math.cos(t * .33 + i), y = .7 + .4 * Math.sin(t * .9 + i * 2), a = .5 + .5 * Math.sin(t * 1.3 + i); point(x, y, z, [.6, 1, .75], .16 * a, 1.5); point(x, y, z, [.9, 1, .9], .8 * a, .2); }
  }

  /* ---------- дійові особи ---------- */
  let hero = null, heroKey = '', comp = null, runRef = null; const foes = new Map(), spare = {};
  const foeKey = e => (e.boss ? 'B' + e.name : e.kind === 'human' ? 'h' + e.id : e.kind + '|' + e.pal);
  const FEM = /^(rusalka|mara|kikimora|poludnytsia)$/, HOOD = /^(monk|chornyi|shaman)$/, HORN = /^(leshy|vodianyk)$/;
  const foeLook = e => { const n = e.boss ? e.name : '', o = Object.assign({}, e.look || {}); if (FEM.test(e.id) || /цариц|Мавк|Яга|Мара/.test(n)) { o.fem = 1; o.beard = 0; if (!o.helm) o.boots = null; } else if (HOOD.test(e.id) && !o.helm || /чернець|Лихо|волхв|Володар печери|Кощій/.test(n)) o.hood = 1; if (HORN.test(e.id) && !e.boss || /Лісовик|Лісовий дід|Дух дуба|Водяник|Річковий цар/.test(n)) o.horn = 1; return o; };
  const mkFoe = e => e.kind === 'human' ? human(foeLook(e)) : e.kind === 'dragon' ? dragon(e.name || '') : beast(e.kind, e.pal, e.boss);
  function getFoe(e) { let f = foes.get(e); if (!f) { const k = foeKey(e), s = spare[k]; f = s && s.pop() || mkFoe(e); f.key = k; f.seed = e.seed; f.ph = e.seed; f.px = null; f.z = 0; f.root.visible = true; f.root.rotation.set(0, PI, 0); f.root.scale.setScalar(1); if (!f.root.parent) scene.add(f.root); foes.set(e, f); } return f; }
  function dropFoe(e, f) { f.root.visible = false; (spare[f.key] = spare[f.key] || []).push(f); foes.delete(e); }

  /* ---------- камера й кадр ---------- */
  let W = 0, H = 0, DPR = 1, cX = 0, cZ = 0, orb = 0, zoom = 1, shX = 0, lastNow = 0, quality = 0, fpsN = 0, fpsS = 0, on = false, g2d = null; const camP = V3(), camL = V3(), prj = V3();
  let good = 0, tried = 0, qInit = false, shN = 0, shW = null; const DENS = [1, .7, .45, .3];
  function thin() { if (world) for (const m of world.grass) m.geometry.setDrawRange(0, Math.floor(m.userData.n * Math.min(1, DENS[quality] / world.dens) / 3) * 3); }
  function setQ(q, p) { const sh = q < 3; quality = q; if (p) { p.q3 = q; p.q3s = 1; } if (ren.shadowMap.enabled !== sh) { ren.shadowMap.enabled = sh; sun.castShadow = sh; scene.traverse(o => { if (o.material && o.material.needsUpdate !== undefined) o.material.needsUpdate = true; }); } thin(); }
  const maxDpr = () => Math.min(devicePixelRatio || 1, [coarse ? 1.75 : 2, 1.25, 1][Math.min(2, quality)]);
  function size() { const rc = cv2.parentNode.getBoundingClientRect(); const d = maxDpr(); if (!rc.width || (rc.width === W && rc.height === H && d === DPR)) return; W = rc.width; H = rc.height; DPR = d; ren.setPixelRatio(d); ren.setSize(W, H, false); cam.aspect = W / H; U.uPx.value = H * d / (2 * Math.tan(cam.fov * PI / 360)); cam.updateProjectionMatrix(); const o = Math.min(devicePixelRatio || 1, quality ? 1.5 : 2); cv2.width = Math.round(W * o); cv2.height = Math.round(H * o); }
  const supports = r => !!(r && r.def && BIO.TH[r.def.biome]);
  function toggle(v) { if (v === on) return; on = v; cv3.style.display = v ? 'block' : 'none'; document.documentElement.classList.toggle('g3', v); W = 0; if (!v) { cv2.width = 1; view = { w: 0 }; resizeView(); } }
  const lerpX = o => (o._x == null ? o.x : o._x + (o.x - o._x) * cl(typeof acc === 'number' ? acc / TICK : 1));
  function snap(r) { r.hero._x = r.hero.x; if (r.comp) r.comp._x = r.comp.x; for (const e of r.en) e._x = e.x; for (const d of r.drops) { d._x = d.x; d._y = d.y; } }
  const FL = [1, 1, 1];
  function tint(r, hit, c, k) { if (hit) r.mat.emissive.setRGB(.34, .3, .24); else if (c) { r.mat.emissive.set(c); r.mat.emissive.multiplyScalar(k); } else r.mat.emissive.setRGB(0, 0, 0); }

  function frame(r, p, now) {
    if (lost || !p.g3 || !supports(r)) { toggle(false); return false; }
    if (!qInit) { qInit = true; const q0 = Math.max(p.q3 | 0, p.gfx === 0 ? 2 : 0, coarse && !p.q3s ? 1 : 0);   // телефон починає з легшої картинки; якщо тягне, якість зросте сама
      if (q0) setQ(Math.min(3, q0), null); }
    toggle(true); size(); const dt = Math.min(.05, Math.max(.001, (now - lastNow) / 1000)); lastNow = now;
    if (!world || world.r !== r) { for (const [e, f] of foes) dropFoe(e, f); for (const k in spare) { for (const f of spare[k]) { scene.remove(f.root); f.dispose(); } delete spare[k]; } dropWorld(world); world = mkWorld(r); scene.add(world.g); theme(); orb = 0; camP.set(0, 0, 0); shX = r.hero.x; }
    use(r.def.biome);
    U.uT.value += dt; const t = U.uT.value, h = r.hero, paused = !!ui.modal, sp = paused ? 0 : 1, prog = lerp(world.p0, 1, cl((h.x - 100) / (r.L - 100))); setPal(C.pals, prog, LT);
    /* герой */
    const key = JSON.stringify(looks); if (key !== heroKey) { if (hero) { scene.remove(hero.root); hero.dispose(); } hero = human(looks); hero.ph = 0; heroKey = key; scene.add(hero.root); }
    const hx = lerpX(h), HX = hx * S, HZ = pz(HX), HY = land(HX, HZ), moved = Math.abs(hx - shX); shX = hx; hero.ph += Math.min(moved, 20) * S * 3.5;
    const head = Math.atan2(pz(HX + .5) - pz(HX - .5), 1), walking = h.state === 'walk' && r.state === 'run' && !paused, dead = r.state === 'dead' ? (r.endT || 0) / .55 : null;
    if (h.atk && h.atk !== hero.la) { hero.la = h.atk; hero.alt = !hero.alt; }
    const ln = animHuman(hero, { walk: walking, fight: !!r.en.length, atk: h.atk ? h.atk.t / h.atk.dur : null, alt: hero.alt && !['spear', 'trident', 'pitchfork', 'javelin', 'bow', 'crossbow', 'dagger'].includes(hero.w), block: h.blockT > 0 && !h.atk, dodge: h.dodgeT > 0 && !h.atk, hurt: h.hurtT > 0, dead, win: r.state === 'victory' }, dt);
    hero.lean = damp(hero.lean || 0, ln, 22, dt); hero.root.position.set(HX + hero.lean, HY, HZ); hero.root.rotation.y = -head; tint(hero, h.hurtT > .13); U.uHero.value.copy(hero.root.position); sky3d(HX, HY, HZ, t, dt);
    if (walking && Math.random() < dt * 9) spark(HX - .1, HY + .06, HZ + rn(-.15, .15), rn(-.5, -.1), rn(.2, .5), rn(-.2, .2), rn(.5, .9), .3, [.78, .66, .48], .3, -.1);
    /* супутник */
    if (r.comp) { const CQ = r.comp.q; if (!comp || comp.k !== CQ.id) { if (comp) { scene.remove(comp.root); comp.dispose(); } comp = CQ.beast ? beast(CQ.beast, CQ.pal) : human(Object.assign({}, CQ.look)); comp.k = CQ.id; comp.ph = 1; comp.seed = 3; if (CQ.beast) comp.root.scale.setScalar(CQ.sc); scene.add(comp.root); } const c = r.comp, cx = (lerpX(c) + (CQ.far ? 8 : CQ.beast ? 9 : -1)) * S, z = pz(cx) + (CQ.beast ? 1.05 : 1.2); comp.root.visible = true; comp.ph += Math.min(moved, 20) * S * 3.5; const l2 = (CQ.beast ? animBeast : animHuman)(comp, { walk: c.mv && !paused, fight: !!r.en.length, atk: c.sw > 0 ? 1 - c.sw / .4 : null }, dt); comp.root.position.set(cx + l2, land(cx, z), z); comp.root.rotation.y = -head; } else if (comp) comp.root.visible = false;
    /* вороги */
    const seen = new Set(), bars = []; let ei = 0;
    const show = (e, corp) => {
      const f = getFoe(e); seen.add(e); const sc = e.kind === 'human' ? e.sc * .98 : e.kind === 'dragon' ? (e.boss ? 1.25 : .8) * Math.min(1.25, Math.max(.8, e.sc)) : e.sc * (e.boss ? .95 : 1.1), front = r.en[0] === e || e.boss; f.z = damp(f.z, corp ? f.z : front ? 0 : (((e.seed * 10) | 0) % 2 ? 1 : -1) * (.55 + (e.seed % 1) * .5), 3, dt);
      const x = (lerpX(e) + (e.kb || 0)) * S + (e.kind === 'human' ? .28 : e.kind === 'boar' ? .72 : e.kind === 'dragon' ? 1.7 : .74) * sc, z = pz(x) + f.z, y = land(x, z), mv = f.px == null ? 0 : Math.abs(x - f.px); f.px = x; f.ph += Math.min(mv, .6) * 3.6 / Math.sqrt(sc);
      const st = { walk: e.moving && !paused, fight: 1, atk: !corp && e.atkT >= 0 ? e.atkT / e.dur : null, alt: 0, hurt: e.flash > .06, wind: e.wu > 0 || e.mW > 0 && (e.mech === 'charge' || e.mech === 'quake'), dead: corp ? corp.t / .42 : null };
      const l = (e.kind === 'human' ? animHuman : e.kind === 'dragon' ? animDragon : animBeast)(f, st, dt); if (e.kind === 'dragon' && st.atk != null && st.atk > .45 && st.atk < .85) for (let i = 0; i < 3; i++) spark(x - (1.9 + rn(0, .3)) * sc, y + rn(1.5, 2.3) * sc, z + rn(-.7, .7) * sc, rn(-7, -4), rn(-3.4, -1.4), rn(-1, 1), rn(.3, .55), .55 * sc, Math.random() < .5 ? [1, .75, .25] : [1, .4, .1], .9, -1); f.lean = damp(f.lean || 0, l, 24, dt); f.root.position.set(x - f.lean * sc, y - (corp && corp.t > .55 ? (corp.t - .55) * 2.2 : 0), z); f.root.scale.setScalar(sc); f.root.rotation.y = PI - Math.atan2(pz(x + .5) - pz(x - .5), 1);
      const mw = e.mech === 'shell' && e.mW > 0 ? 0x4aa0d0 : e.mech === 'thorns' && e.mW > 0 ? 0x4a9a3a : null; tint(f, corp ? corp.t < .08 : e.flash > .03, mw || (e.phase2 ? 0xc02a10 : e.elite ? e.elite.c : null), mw ? .5 : e.phase2 ? .16 + .07 * Math.sin(t * 6) : .13);
      if (e.elite && !corp && ei < eliteR.length) { const m = eliteR[ei++]; m.visible = true; m.position.set(x, y + .04, z); m.rotation.x = -PI / 2; m.scale.setScalar(.75 * sc); m.material.color.set(e.elite.c); m.material.opacity = .55 + .2 * Math.sin(t * 5); }
      if (!corp && ei < eliteR.length && (e.wu > 0 || e.mW > 0 && (e.mech === 'charge' || e.mech === 'quake'))) { const m = eliteR[ei++], u = 1 - Math.min(1, (e.wu > 0 ? e.wu : e.mW) / 1.1); m.visible = true; m.position.set(x - .4, y + .05, z); m.rotation.x = -PI / 2; m.scale.setScalar(.5 + u * 3); m.material.color.set(0xff4a26); m.material.opacity = .85; }
      if (e.moving && Math.random() < dt * 5 * sc) spark(x + .3, y + .05, z + rn(-.2, .2), rn(.1, .6), rn(.2, .6), rn(-.2, .2), rn(.4, .8), .3 * sc, [.76, .64, .46], .3, -.1);
      if (!corp) bars.push([e, x, y + (e.kind === 'human' ? 2.15 : e.kind === 'boar' ? 1.25 : e.kind === 'dragon' ? 3 : 1.35) * sc, z]);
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
    for (const s of world.smoke) if (Math.abs(s[0] - HX) < 45 && Math.random() < dt * (s[3] ? 3 : 2.2)) spark(s[0], s[1], s[2], rn(.15, .4), rn(.5, .8), rn(-.15, .1), rn(3, 5), s[3] ? 1.5 : 1.1, s[3] ? [.3, .27, .26] : [.86, .84, .82], s[3] ? .4 : .28, -.05);
    fires(HX, t, dt, point);
    if (C.village && Math.random() < dt * 5) spark(HX + rn(-3, 16), rn(.4, 2.5), HZ + rn(-6, 6), rn(-.3, .1), rn(-.1, .15), rn(-.2, .2), rn(3, 6), prog > .7 ? .09 : .06, prog > .7 ? [1, .9, .45] : [1, .98, .85], prog > .7 ? .95 : .6, 0);
    if (r.state === 'victory' && Math.random() < dt * 40) spark(HX + rn(-1.2, 1.2), HY + 3, HZ + rn(-1, 1), rn(-.4, .4), rn(-.5, 0), rn(-.4, .4), 2, .13, [[1, .8, .3], [.85, .2, .15], [1, .95, .85]][Math.random() * 3 | 0], 1, .8);
    for (const q of pool) if (q.l > 0) { q.l -= dt; q.vy -= q.gr * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const u = 1 - q.l / q.L; point(q.x, q.y, q.z, q.c, q.a * Math.min(1, u * 8) * (1 - u), q.sz * (q.sz > .25 ? .6 + u : 1)); }
    pG.setDrawRange(0, n); pG.attributes.position.needsUpdate = pG.attributes.col.needsUpdate = pG.attributes.sz.needsUpdate = true;
    /* камера */
    const boss = r.en.find(e => e.boss), port = W < H, title = !p.seen || (paused && r.t < .2); zoom = damp(zoom, title ? .84 : boss ? boss.kind === 'dragon' ? 1.55 : 1.22 : r.en.length ? .96 : 1.05, 1.8, dt); orb += dt * (r.state === 'victory' ? .5 : 0); const sway_ = calm ? 0 : Math.sin(t * .23) * .12;
    let ahead = 0; const ang = (port ? .8 : .9) + sway_ + orb + (r.state === 'dead' ? .25 * Math.min(1, r.endT || 0) : 0) + (title ? .5 : 0), dist = (port ? 7.9 : 6.7) * zoom, up = (port ? 3.5 : 2.5) * zoom; ahead = damp(frame.ah || 1, title ? .3 : r.en.length ? (port ? 1.35 : 1.8) : port ? 1 : 1.6, 2, dt); frame.ah = ahead;
    cX = HX; cZ = HZ; v1.set(cX - Math.cos(ang) * dist + ahead * .35, 0, cZ + Math.sin(ang) * dist); v1.y = Math.max(HY + up, land(v1.x, v1.z) + .8); v2.set(cX + ahead, HY + (port ? 1.35 : 1.15), cZ - (port ? .15 : .3));
    if (camP.lengthSq() === 0) { camP.copy(v1); camL.copy(v2); } else { const dx = HX - (frame.ox == null ? HX : frame.ox); if (Math.abs(dx) < 3) { camP.x += dx; camL.x += dx; } camP.lerp(v1, 1 - Math.exp(-3 * dt)); camL.lerp(v2, 1 - Math.exp(-3.5 * dt)); } frame.ox = HX;
    const sk = calm ? 0 : (r.shake || 0) * .035; cam.position.set(camP.x + rn(-sk, sk), camP.y + rn(-sk, sk), camP.z + rn(-sk, sk)); cam.lookAt(camL); U.uCam.value.copy(cam.position); farG.position.x = HX; cam.updateMatrixWorld();
    sun.position.set(HX + 2, HY, HZ).addScaledVector(U.uSun.value, 42); sun.target.position.set(HX + 2, HY, HZ); sun.target.updateMatrixWorld();
    if (coarse || quality > 0) { ren.shadowMap.autoUpdate = false; ren.shadowMap.needsUpdate = ++shN % 2 === 0 || shW !== world; shW = world; } else ren.shadowMap.autoUpdate = true;   // тіні через кадр: удвічі менше роботи, різниці не видно
    ren.render(scene, cam); overlay(r, bars, txt, t);
    /* автопідбір якості: рівень запам'ятовується, тож наступного разу гра одразу йде плавно */
    if (!paused && !document.hidden && dt < .049 || !paused && fpsN > 30) { fpsN++; if (fpsN > 30) fpsS += dt; if (fpsN >= 110) { const a = fpsS / 80; fpsN = 0; fpsS = 0;
      if (a > (quality < 2 ? .027 : .034) && quality < 3) { setQ(quality + 1, p); good = 0; if (tried) tried = 2; if (quality >= 3 && a > .06 && typeof toast === 'function') toast('3D важкувате для цього пристрою. Звичну графіку можна повернути в меню.', 'dim'); }
      else if (a < .0178 && quality > (p.gfx === 0 ? 2 : 0) && tried < 2) { if (++good >= 6) { good = 0; tried = 1; setQ(quality - 1, p); } } else good = 0; } }
    return true;
  }
  const proj = (x, y, z) => { prj.set(x, y, z).project(cam); return prj.z < 1 ? [(prj.x * .5 + .5) * W, (-prj.y * .5 + .5) * H] : null; };
  function overlay(r, bars, txt, t) {
    const g = g2d || (g2d = cv2.getContext('2d')), o = cv2.width / W; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv2.width, cv2.height); g.setTransform(o, 0, 0, o, 0, 0); g.textAlign = 'center'; g.lineJoin = 'round'; const F = '"Alegreya Sans","Trebuchet MS",sans-serif', k = cl(Math.min(W, H) / 400, .8, 1.5), cap = 74 * k;
    const say = (s, x, y, z_, c, a = 1, w = 800) => { g.globalAlpha = a; g.font = w + ' ' + Math.round(z_) + 'px ' + F; const hw = g.measureText(s).width / 2 + 6; x = cl(x, hw, W - hw); g.lineWidth = Math.max(3, z_ * .2); g.strokeStyle = 'rgba(28,14,8,.85)'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); g.globalAlpha = 1; };
    for (const [e, x, y, z] of bars) { const q = proj(x, y, z); if (!q || q[0] < -40 || q[0] > W + 40) continue; const yy = Math.max(cap, q[1]);
      if (e.elite) say(e.name, q[0], yy - 8 * k, 13 * k, e.elite.c, 1, 700); if (!e.boss && (e.hp < e.max || e.elite)) { const w = 44 * k; g.fillStyle = 'rgba(20,10,8,.8)'; g.fillRect(q[0] - w / 2 - 1.5, yy - 3.5, w + 3, 7); g.fillStyle = '#d8432e'; g.fillRect(q[0] - w / 2, yy - 2, w * cl(e.hp / e.max), 4); }
      if (e.wu > 0 || e.mW > 0 && (e.mech === 'charge' || e.mech === 'quake')) say('!', q[0] + (e.boss ? 0 : 74 * k), yy + (e.boss ? -8 : 34) * k, (e.boss ? 44 : 56) * k, (t * 10 | 0) % 2 ? '#ff5a3a' : '#ffd84a'); }
    for (const [f, x, y, z, u] of txt) { const q = proj(x, y, z); if (!q) continue; if (f.k === 'crit') { g.globalAlpha = 1 - u; g.strokeStyle = '#ffd84a'; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .785 + .2, r0 = (14 + 26 * u) * k, r1 = r0 + (i % 2 ? 8 : 15) * k; g.moveTo(q[0] + Math.cos(a) * r0, q[1] + Math.sin(a) * r0); g.lineTo(q[0] + Math.cos(a) * r1, q[1] + Math.sin(a) * r1); } g.stroke(); g.globalAlpha = 1; continue; }
      if (f.jx == null) f.jx = f.k === 'dmg' ? rn(-16, 16) : 0; const crit = f.k === 'dmg' && String(f.text).endsWith('!'), pop = 1 + .5 * Math.max(0, 1 - f.t * 7); say(f.text, q[0] + f.jx * k, Math.max(cap, q[1]), (f.k === 'text' ? 17 : crit ? 27 : 21) * k * pop, f.c, cl((f.life - f.t) * 3)); }
    if (r.streak >= 3) { const q = proj(hero.root.position.x, hero.root.position.y + 2.35, hero.root.position.z); if (q) say('Запал ×' + r.streak, q[0], q[1], 14 * k, r.streak >= 10 ? '#ff9a3a' : '#ffe27a', .95, 700); }
    /* щит гравця: сяйливий заслін перед героєм */
    if (r.hero.guard > 0) { const q = proj(hero.root.position.x + .55, hero.root.position.y + 1.05, hero.root.position.z), q2 = proj(hero.root.position.x + .55, hero.root.position.y + 2.05, hero.root.position.z); if (q && q2) { const R0 = Math.abs(q[1] - q2[1]) * 1.05, a0 = cl(r.hero.guard * 4), pu = 1 + .04 * Math.sin(t * 18); g.save(); g.translate(q[0] - R0 * .55, q[1]); g.scale(.62, 1); g.globalAlpha = .9 * a0; g.lineCap = 'round'; for (const [lw, c] of [[11, 'rgba(90,190,255,.35)'], [5, '#bfe8ff'], [2, '#fff']]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.arc(0, 0, R0 * pu, -1.05, 1.05); g.stroke(); } g.restore(); } }
    if (r.hero.state === 'open') { const q = proj(hero.root.position.x, hero.root.position.y + 2.2, hero.root.position.z); if (q) { const w = 56 * k; g.fillStyle = 'rgba(20,10,8,.8)'; g.fillRect(q[0] - w / 2 - 2, q[1] - 4, w + 4, 8); g.fillStyle = '#ffd84a'; g.fillRect(q[0] - w / 2, q[1] - 2, w * cl(r.hero.open / .7), 4); } }
    const c = r.hero.chillT > 0 ? '150,200,255' : r.hero.slowT > 0 ? '110,150,90' : null; if (c) { const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .7); gr.addColorStop(0, 'rgba(' + c + ',0)'); gr.addColorStop(1, 'rgba(' + c + ',.35)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
    if (r.state === 'dead') { g.fillStyle = 'rgba(70,0,0,' + .32 * Math.min(1, r.endT || 0) + ')'; g.fillRect(0, 0, W, H); }
  }
  /* ================= ДРУГЕ ПОЛОТНО: табір, сцени історії, герой у спорядженні, портрети ================= */
  let ren2 = null, r2w = 0, r2h = 0; const camS = new T.PerspectiveCamera(30, 1, .1, 900);
  const PSTUDIO = mkPal([[0, 0x2a2a34, 0x2a2a34, 0x000000, 2.35, .72, 0xfff0d8, 1.05, 0xc8d4ee, 0x8a7460, .82, 0, 0, 0]]);
  function r2(w, h) { w = Math.max(8, Math.round(w)); h = Math.max(8, Math.round(h)); if (!ren2) { const c = document.createElement('canvas'); ren2 = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true }); ren2.outputEncoding = T.LinearEncoding; ren2.shadowMap.enabled = true; ren2.shadowMap.type = T.PCFShadowMap; ren2.setClearColor(0, 0); } if (w !== r2w || h !== r2h) { ren2.setPixelRatio(1); ren2.setSize(w, h, false); r2w = w; r2h = h; } return ren2; }
  const mkScene = () => { const s = new T.Scene(); s.lt = lights(s, false); return s; };
  const studio = mkScene(); { const c = studio.lt.sun.shadow.camera; c.left = c.bottom = -3; c.right = c.top = 3; studio.lt.sun.shadow.normalBias = .01; }
  /* знімок об'єкта: вписує його в кадр; opt: {w, h, ry, rx, pad, box} */
  function shoot(o, opt = {}) {
    const w = opt.w || 128, h = opt.h || w; studio.add(o); setPal(PSTUDIO, 0, studio.lt); U.uHero.value.set(0, 0, 0); o.updateMatrixWorld(true);
    const b = opt.box || new T.Box3().setFromObject(o), c = b.getCenter(V3()), s = b.getSize(V3()), rx = opt.rx == null ? .12 : opt.rx, f = Math.tan(camS.fov * PI / 360), as = w / h, need = Math.max(s.y * .5 / f, Math.max(s.x, s.z * .8) * .5 / f / as) * (opt.pad || 1.12) + s.z * .25;
    camS.aspect = as; camS.updateProjectionMatrix(); camS.position.set(c.x, c.y + need * Math.sin(rx), c.z + need * Math.cos(rx)); camS.lookAt(c); camS.updateMatrixWorld(); U.uCam.value.copy(camS.position);
    const { sun } = studio.lt; sun.position.copy(c).addScaledVector(U.uSun.value, 20); sun.target.position.copy(c); sun.target.updateMatrixWorld(); const R2 = r2(w, h); R2.render(studio, camS); studio.remove(o); return R2.domElement;
  }
  /* постать: портрет ворога чи героя, повертає data URL */
  function figure(e) { const f = e.kind === 'dragon' ? dragon(e.name || 'Горинич') : mkFoe(e); f.ph = 0; f.seed = 1; const t = U.uT.value; for (let i = 0; i < 24; i++) (e.kind === 'human' ? animHuman : e.kind === 'dragon' ? animDragon : animBeast)(f, { fight: e.kind === 'human' }, .05); U.uT.value = t; return f; }
  const FBOX = { human: [-.62, 0, -.62, .62, 2.25, .62], dragon: [-1.6, 0, -2.1, 2.2, 3.9, 2.1], wolf: [-1, -.05, -.4, 1.05, 1.25, .4], bear: [-.85, -.05, -.45, 1.2, 1.45, .45], bog: [-.85, -.05, -.45, 1.2, 1.6, .45], boar: [-.75, -.05, -.4, 1.15, 1.1, .4] };
  function portrait3(e, w = 110, h = 120) { const f = figure(e), b = FBOX[e.kind] || FBOX.wolf, g = new T.Group(); g.add(f.root); f.root.rotation.y = e.kind === 'human' ? -PI / 2 + .55 : -.5; const c = shoot(g, { w, h, rx: .1, pad: 1.02, box: new T.Box3(V3(b[0], b[1], b[2]), V3(b[3], b[4], b[5])) }), u = c.toDataURL('image/webp', .9); f.dispose(); return u; }
  /* герой у вікні спорядження: дихає й поволі обертається */
  let pvH = null, pvK = '', pvA = -PI / 2 + .5; const pvBox = new T.Box3(V3(-.6, -.02, -.6), V3(.6, 2.42, .6)), faceBox = new T.Box3(V3(-.3, 1.2, -.3), V3(.3, 1.96, .3));
  function preview(cv, look, dt, drag, face) { const k = JSON.stringify(look); if (k !== pvK) { if (pvH) pvH.dispose(); pvH = human(look); pvH.ph = 0; pvK = k; pvH.g = new T.Group(); pvH.g.add(pvH.root); } U.uT.value += dt; animHuman(pvH, {}, dt); pvA += drag || 0; pvH.root.rotation.y = pvA + .25 * Math.sin(U.uT.value * .5); const g = cv.getContext('2d'), c = shoot(pvH.g, { w: cv.width, h: cv.height, rx: .13, pad: .98, box: face ? faceBox : pvBox }); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(c, 0, 0); }

  /* ---------- сцени історії ---------- */
  let tab = null;
  function tableau(cv, biome, cast, look, t) {
    const key = biome + cast.map(c => c.k).join(); const g = cv.getContext('2d');
    if (!tab || tab.key !== key) { dropTab(); const sc = mkScene(), w = mkWorld({ n: 40 + cast.length, L: 620, ev: [], def: { biome, n: '' } }); sc.add(w.g); const sk = mkSky(); sk.frustumCulled = false; sk.renderOrder = 5; sc.add(sk); const who = [{ look, x: 11.6, f: 1 }, ...cast.map((c, i) => ({ look: c.look, beast: c.beast, x: 13.6 + i * 1.25, f: -1 }))].map((c, i) => { const m = c.beast ? beast('wolf', 'wolf') : human(c.look); m.ph = i; m.seed = i * 2; const z = pz(c.x) + (i ? (i % 2 ? -.25 : .55) : 0); m.root.position.set(c.x, land(c.x, z), z); m.root.rotation.y = c.f > 0 ? 0 : PI; sc.add(m.root); m.bs = !!c.beast; return m; }); const L = sc.lt.sun.shadow.camera; L.left = -9; L.right = 9; L.top = 9; L.bottom = -9; tab = { key, sc, w, who, C, sky: sk }; }
    use(biome); const p = C.pals, a = calm ? 0 : t; U.uT.value += .033; setPal(p, tab.w.p0 + .15, tab.sc.lt); U.uStar.value = C.star ? 1 : 0; U.uIce.value = C.ice ? 1 : 0; for (const m of tab.who) (m.bs ? animBeast : animHuman)(m, {}, .033);
    const X = 13.2, Z = pz(X), Y = land(X, Z), an = 1.32 + .1 * Math.sin(a * .12), d = 7.6 - Math.min(1, a * .06); camS.aspect = cv.width / cv.height; camS.updateProjectionMatrix(); camS.position.set(X - Math.cos(an) * d, Y + 1.9, Z + Math.sin(an) * d); v1.set(X, Y + 1.25, Z); camS.lookAt(v1); camS.updateMatrixWorld(); U.uCam.value.copy(camS.position); U.uHero.value.set(X, Y, Z);
    const { sun } = tab.sc.lt; sun.position.set(X, Y, Z).addScaledVector(U.uSun.value, 42); sun.target.position.set(X, Y, Z); sun.target.updateMatrixWorld(); const R2 = r2(cv.width, cv.height); R2.render(tab.sc, camS); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(R2.domElement, 0, 0); if (world) { use(world.r.def.biome); theme(); }
  }
  function dropTab() { if (!tab) return; dropWorld(tab.w); tab.sky.geometry.dispose(); tab.sky.material.dispose(); for (const m of tab.who) m.dispose(); tab = null; }

  /* ---------- полювання: галявина, звірі й стріли ---------- */
  const GAME = { deer: [0xa8693c, 0x6a4022, 0xe8d8b8, 0x1a120c, 0xcdb78c], white: [0xf4f1ea, 0xd6d0c2, 0xffffff, 0x2a2a3a, 0xffd84a], hare: [0x9a8468, 0x6a5844, 0xe8e0d0, 0x1a120c] };
  function deer(k) {   // ті самі суглоби, що й у beast, тож рухає його animBeast
    const c = GAME[k], fur = two(c[0], mixH(c[0], c[1], .4)), H = .92, W = .13, fx = .34, bx = -.4, lw = .042, p = [];
    const J = [[-1, 0, H, 0], [0, .34, H + .06, 0], [1, .5, H + .18, 0], [2, .74, H + .56, 0], [0, fx, H - .06, -W], [4, fx, H * .48, -W], [0, fx, H - .06, W], [6, fx, H * .48, W], [0, bx, H - .04, -W], [8, bx - .03, H * .48, -W], [0, bx, H - .04, W], [10, bx - .03, H * .48, W], [0, -.58, H + .1, 0]];
    p.push([Ball(1, 1), fur, TR(-.14, H + .03, 0, 0, 0, .04, .5, .22, .185), .08, 0], [Ball(1, 1), fur, TR(.27, H + .05, 0, 0, 0, .2, .27, .26, .19), .08, 1], [Ball(1, 1), c[2], TR(0, H - .1, 0, 0, 0, 0, .44, .1, .13), .05, 0], [Cyl(.075, .15, .62, 7), fur, TR(.57, H + .36, 0, 0, 0, -.5), .08, 2], [Cone(.1, .34, 6), c[2], TR(.56, H + .2, 0, 0, 0, PI - .5), .06, 2],
      [boulder(36, 1, 3), fur, TR(.74, H + .68, 0, 0, 0, 0, .15, .12, .11), .06, 2], [Cyl(.04, .075, .26, 6), fur, TR(.91, H + .63, 0, 0, 0, -PI / 2 - .25), .06, 2], [Box(.05, .05, .06), 0x1a1614, TR(1.03, H + .6, 0), 0, 2], [Ball(1, 0), c[2], TR(-.62, H + .08, 0, 0, 0, .5, .05, .1, .06), .05, 12]);
    for (const s of [-1, 1]) { p.push([Cone(.045, .2, 4), fur, TR(.66, H + .76, s * .14, s * 1.1, 0, .3), .06, 2], [Box(.03, .032, .028), c[3], TR(.82, H + .7, s * .095), 0, 2]);
      const A = [[.68, H + .9, .1, .25, .1, .36], [.58, H + 1.14, .2, .5, .5, .34], [.52, H + 1.4, .3, .35, -.1, .28], [.72, H + 1.06, .15, .2, -.9, .24], [.68, H + 1.32, .27, .2, -.8, .22]]; for (const [x, y, z, rx, rz, l] of A) p.push([Cyl(.01, .022, l, 5), c[4], TR(x, y, s * z, s * rx, 0, rz), .05, 2]); }
    for (const [b, x, z] of [[4, fx, -W], [6, fx, W], [8, bx, -W], [10, bx, W]]) { const bk = b > 7; p.push([Cyl(lw * (bk ? 2.1 : 1.6), lw, H * .56, 6), fur, TR(x, H * .72, z, 0, 0, bk ? .12 : 0), .08, b], [Cyl(lw, lw * .7, H * .46, 5), fur, TR(x - (bk ? .02 : 0), H * .25, z), .08, b + 1], [Box(.09, .07, .07), 0x2a2018, TR(x + .01, .035, z), .03, b + 1]); }
    const r = rig(J, p); r.kind = 'wolf'; r.H = H; return r;
  }
  function hare() {
    const c = GAME.hare, fur = two(c[0], mixH(c[0], c[1], .4)), H = .26, W = .09, fx = .16, bx = -.14, p = [];
    const J = [[-1, 0, H, 0], [0, .1, H, 0], [1, .2, H + .1, 0], [2, .27, H + .12, 0], [0, fx, H - .04, -W], [4, fx, H * .48, -W], [0, fx, H - .04, W], [6, fx, H * .48, W], [0, bx, H - .04, -W], [8, bx, H * .48, -W], [0, bx, H - .04, W], [10, bx, H * .48, W], [0, -.3, H + .04, 0]];
    p.push([Ball(1, 1), fur, TR(-.02, H + .03, 0, 0, 0, .1, .29, .17, .15), .08, 0], [Ball(1, 1), fur, TR(-.15, H + .02, 0, 0, 0, 0, .18, .19, .17), .08, 0], [Ball(1, 1), c[2], TR(0, H - .07, 0, 0, 0, 0, .24, .09, .11), .05, 0], [Ball(1, 1), fur, TR(.28, H + .18, 0, 0, 0, -.2, .13, .11, .1), .06, 2], [Box(.03, .03, .04), 0x2a1a16, TR(.41, H + .15, 0), 0, 2], [Ball(.065, 0), 0xffffff, TR(-.33, H + .08, 0), .05, 12]);
    for (const s of [-1, 1]) p.push([Ball(1, 0), fur, TR(.19, H + .38, s * .05, s * .15, 0, .35, .035, .17, .045), .05, 2], [Box(.025, .03, .02), c[3], TR(.33, H + .22, s * .08), 0, 2]);
    for (const [b, x, z] of [[4, fx, -W], [6, fx, W], [8, bx, -W], [10, bx, W]]) p.push([Cyl(b > 7 ? .07 : .035, .03, H * .6, 5), fur, TR(x, H * .66, z), .06, b], [Box(b > 7 ? .17 : .08, .05, .06), fur, TR(x + .03, .03, z), .05, b + 1]);
    const r = rig(J, p); r.kind = 'wolf'; r.H = H; return r;
  }
  function duck() {
    const p = [[Ball(1, 1), two(0x8a7a68, 0x6e604f), TR(0, 0, 0, 0, 0, .05, .3, .13, .14), .06, 0], [Cyl(.045, .07, .24, 6), 0x1f6a3e, TR(.33, .07, 0, 0, 0, -1.1), .05, 0], [Ball(.085, 1), 0x1f6a3e, TR(.46, .13, 0), .05, 0], [Box(.14, .025, .06), 0xf0b43a, TR(.58, .11, 0), 0, 0], [Cyl(.075, .075, .03, 7), 0xffffff, TR(.25, .035, 0, 0, 0, -1.1), 0, 0], [Cone(.09, .24, 4), 0xefe6d2, TR(-.36, .02, 0, 0, 0, 1.6), .05, 0]];
    for (const s of [-1, 1]) p.push([Box(.22, .025, .34), two(0x7a6a58, 0x5e5244), TR(.02, .06, s * .26), .05, s < 0 ? 1 : 2], [Box(.14, .022, .26), 0x2f5aa8, TR(-.02, .06, s * .52), .05, s < 0 ? 1 : 2]);
    const r = rig([[-1, 0, 0, 0], [0, 0, .05, -.1], [0, 0, .05, .1]], p); r.kind = 'duck'; return r;
  }
  let hu = null; const camH = new T.PerspectiveCamera(44, 1, .1, 900), HUD = 9.5, HCY = { deer: .95, white: .95, hare: .28, duck: 0, boar: .55, bear: .75 }, HSZ = { deer: .85, white: .85, hare: .55, duck: .6, boar: .78, bear: .95 };
  function dropHunt() { if (!hu) return; dropWorld(hu.w); hu.sky.geometry.dispose(); hu.sky.material.dispose(); for (const k in hu.pool) for (const m of hu.pool[k]) m.dispose(); for (const m of hu.live.values()) m.dispose(); for (const a of hu.arr) a.traverse(o => o.geometry && o.geometry.dispose()); hu = null; }
  function hunt(cv, biome, h, dt) {
    if (!hu || hu.b !== biome) {
      dropHunt(); const sc = mkScene(), w = mkWorld({ n: 61, L: 900, ev: [], def: { biome, n: '' } }); sc.add(w.g); const sky = mkSky(); sky.frustumCulled = false; sky.renderOrder = 5; sc.add(sky);
      const arr = [0, 1, 2, 3, 4].map(() => { const g = new T.Group(); g.add(new T.Mesh(geo(raw([[Cyl(.016, .016, .9, 5), 0xd8b070, TR(0, 0, 0, PI / 2)], [Cone(.04, .14, 4), 0xdfe6ec, TR(0, 0, .5, PI / 2)], [Box(.12, .01, .2), 0xc8382c, TR(0, 0, -.36)], [Box(.01, .12, .2), 0xf4ecd8, TR(0, 0, -.36)]])), M)); g.visible = false; sc.add(g); return g; });
      const L = sc.lt.sun.shadow.camera; L.left = -12; L.right = 12; L.top = 12; L.bottom = -12; hu = { b: biome, sc, w, sky, C, arr, pool: {}, live: new Map() };
    }
    use(biome); U.uT.value += dt; setPal(C.pals, hu.w.p0 + .12, hu.sc.lt); U.uStar.value = C.star ? 1 : 0; U.uIce.value = C.ice ? 1 : 0;
    const X = 20, Z = pz(X), Y = land(X, Z), as = cv.width / cv.height, tv = Math.tan(camH.fov * PI / 360); camH.aspect = as; camH.updateProjectionMatrix(); camH.position.set(X, Y + 2.5, Z + HUD); v1.set(X, Y + 1.7, Z - 4); camH.lookAt(v1); camH.updateMatrixWorld(); U.uCam.value.copy(camH.position); U.uHero.value.set(X, Y, Z);
    const seen = new Set();
    for (const a of h.list) {
      let m = hu.live.get(a); if (!m) { const q = hu.pool[a.k]; m = q && q.pop() || (a.k === 'hare' ? hare() : a.k === 'duck' ? duck() : a.k === 'deer' || a.k === 'white' ? deer(a.k) : beast(a.k, a.k)); m.k = a.k; m.ph = 0; m.seed = a.x * 9; hu.sc.add(m.root); m.root.visible = true; hu.live.set(a, m); } seen.add(a);
      const hw = (HUD - a.d) * tv * as, x = X + a.x * hw, z = pz(x) + a.d, hop = a.k === 'hare' && a.mv ? Math.abs(Math.sin(a.ph * 7)) * .32 : 0, y = land(x, z) + (a.y || 0) + hop;
      m.ph = a.ph * (a.k === 'hare' ? 14 : a.k === 'deer' || a.k === 'white' ? 11 : 9); m.root.position.set(x, a.k === 'duck' && a.fall != null ? Math.max(land(x, z) + .15, y - a.fall * a.fall * 9) : y, z); m.root.rotation.y = a.dir > 0 ? 0 : PI; const s = a.k === 'hare' ? 1.35 : a.k === 'duck' ? 1.25 : 1.1; m.root.scale.setScalar(s);
      if (a.k === 'duck') { const f = a.fall != null ? 1 : Math.sin(a.ph * 22) * .9; m.b[1].rotation.x = -f; m.b[2].rotation.x = f; m.root.rotation.z = a.fall != null ? a.fall * 5 : .08 * Math.sin(a.ph * 3); } else animBeast(m, a.fall != null ? { dead: a.fall * 2.2 } : { walk: a.mv, hurt: a.hurt > 0 }, dt);
      m.mat.emissive.setRGB(a.hurt > 0 ? .3 : a.k === 'white' ? .1 : 0, a.k === 'white' ? .1 : 0, a.k === 'white' ? .07 : 0);
      v1.set(x, y + HCY[a.k] * s, z).project(camH); a.u = v1.x * .5 + .5; a.v = .5 - v1.y * .5; a.r = HSZ[a.k] * s / (HUD - a.d) / tv / as * .5;
    }
    for (const [a, m] of hu.live) if (!seen.has(a)) { hu.live.delete(a); m.root.visible = false; (hu.pool[m.k] = hu.pool[m.k] || []).push(m); }
    hu.arr.forEach((g, i) => { const s = h.shots[i]; g.visible = !!s; if (!s) return; const k = Math.min(1, s.t / s.T); v1.set(s.u * 2 - 1, 1 - s.v * 2, .5).unproject(camH).sub(camH.position).normalize(); const far = (HUD - s.d) / Math.max(.2, -v1.z); const ex = camH.position.x + v1.x * far, ey = camH.position.y + v1.y * far, ez = camH.position.z + v1.z * far, sx = X + .35, sy = camH.position.y - 1, sz = camH.position.z - 1.4; g.position.set(sx + (ex - sx) * k, sy + (ey - sy) * k + Math.sin(k * PI) * .35, sz + (ez - sz) * k); g.lookAt(ex, ey - (1 - k) * .1 + .01, ez - .01); });
    const { sun } = hu.sc.lt; sun.position.set(X, Y, Z - 3).addScaledVector(U.uSun.value, 42); sun.target.position.set(X, Y, Z - 3); sun.target.updateMatrixWorld(); const R2 = r2(cv.width, cv.height), g = cv.getContext('2d'); R2.render(hu.sc, camH); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(R2.domElement, 0, 0); if (world) { use(world.r.def.biome); theme(); }
  }

  /* ---------- княжий гонець: кінь, перешкоди й дорога попереду ---------- */
  function steed() {
    const fur = two(0x8a4f2a, 0x6e3c1e), dk = 0x2a1a12, H = 1.08, W = .17, fx = .44, bx = -.5, lw = .062, p = [];
    const J = [[-1, 0, H, 0], [0, .44, H + .06, 0], [1, .62, H + .2, 0], [2, 1.0, H + .66, 0], [0, fx, H - .06, -W], [4, fx, H * .48, -W], [0, fx, H - .06, W], [6, fx, H * .48, W], [0, bx, H - .04, -W], [8, bx - .03, H * .48, -W], [0, bx, H - .04, W], [10, bx - .03, H * .48, W], [0, -.74, H + .14, 0]];
    p.push([Ball(1, 1), fur, TR(-.12, H + .04, 0, 0, 0, .03, .68, .29, .25), .07, 0], [Ball(1, 1), fur, TR(-.48, H + .08, 0, 0, 0, 0, .31, .31, .27), .07, 0], [Ball(1, 1), fur, TR(.4, H + .06, 0, 0, 0, .2, .34, .32, .25), .07, 1], [Cyl(.11, .2, .76, 7), fur, TR(.8, H + .42, 0, 0, 0, -.62), .07, 2],
      [boulder(36, 1, 3), fur, TR(1.06, H + .76, 0, 0, 0, -.3, .2, .15, .13), .06, 2], [Cyl(.07, .105, .34, 7), fur, TR(1.25, H + .62, 0, 0, 0, -PI / 2 - .7), .06, 2], [Box(.09, .09, .1), 0x3a241a, TR(1.38, H + .51, 0, 0, 0, -.6), .03, 2]);
    for (let i = 0; i < 7; i++) p.push([Cone(.07, .3, 4), dk, TR(.96 - i * .085, H + .86 - i * .115, (i % 2 - .5) * .05, 0, 0, .9), .12, 2]);
    for (const s of [-1, 1]) p.push([Cone(.045, .15, 4), fur, TR(.98, H + .94, s * .07, s * .2, 0, .1), .05, 2], [Box(.035, .04, .03), 0x120c0a, TR(1.14, H + .76, s * .115), 0, 2]);
    p.push([Box(.56, .05, .54), 0xb8322a, TR(-.06, H + .31, 0), .04, 0], [Box(.5, .3, .03), 0xb8322a, TR(-.06, H + .17, -.27, .12), .04, 0], [Box(.5, .3, .03), 0xb8322a, TR(-.06, H + .17, .27, -.12), .04, 0], [Box(.5, .04, .035), 0xf0b83a, TR(-.06, H + .04, -.285, .12), 0, 0], [Box(.5, .04, .035), 0xf0b83a, TR(-.06, H + .04, .285, -.12), 0, 0], [Box(.34, .1, .3), 0x5a3420, TR(-.06, H + .37, 0), .04, 0]);
    for (const [b, x, z] of [[4, fx, -W], [6, fx, W], [8, bx, -W], [10, bx, W]]) { const bk = b > 7; p.push([Cyl(lw * (bk ? 2.1 : 1.7), lw, H * .56, 6), fur, TR(x, H * .72, z, 0, 0, bk ? .1 : 0), .07, b], [Cyl(lw, lw * .8, H * .46, 5), dk, TR(x - (bk ? .02 : 0), H * .25, z), .07, b + 1], [Cyl(.06, .08, .09, 6), 0x1a120e, TR(x + .01, .045, z), .03, b + 1]); }
    p.push([Ball(1, 1), dk, TR(-.86, H - .02, 0, 0, 0, -.45, .1, .36, .09), .1, 12], [Cone(.09, .4, 6), dk, TR(-.98, H - .38, 0, 0, 0, PI - .2), .1, 12]);
    const r = rig(J, p); r.kind = 'wolf'; r.H = H; return r;
  }
  const OBS = { log: () => [[Cyl(.24, .26, 1.1, 8), two(0x7a5636, 0x5a3c24), TR(0, .24, 0, PI / 2), .08], [Cyl(.2, .2, 1.13, 8), 0xd8b484, TR(0, .24, 0, PI / 2), .02], [Cone(.05, .3, 4), 0x6a4a2c, TR(.1, .5, .2, .3), .05]],
    beam: () => [[Cyl(.2, .22, 3.9, 8), two(0x7a5636, 0x5a3c24), TR(0, .42, 0, PI / 2), .08], ...[-1.75, 1.75].map(z => [Cyl(.1, .12, .8, 6), 0x5a3c24, TR(0, .36, z), .05]), ...[-1, 0, 1].map(z => [Box(.46, .05, .16), 0xc8382c, TR(0, .6, z * 1.1), .02])],
    rock: () => [[boulder(17, 1, 5), two(0x9a9694, 0x76747a), TR(0, .42, 0, 0, 0, 0, .58, .74, .55), .1], [boulder(19, 1, 4), two(0x8a8684, 0x66646a), TR(-.1, .14, .42, 0, 1, 0, .3, .28, .3), .1]],
    hay: () => [[Cyl(.58, .58, .95, 12), two(0xe0b84e, 0xb8903a), TR(0, .58, 0, PI / 2), .12], [Cyl(.4, .4, .97, 10), 0xc8a044, TR(0, .58, 0, PI / 2), .06], [Box(1.2, .05, .9), 0x8a6a34, TR(0, .03, 0), .05]],
    coin: () => [[Cyl(.2, .2, .05, 12), 0xffd24a, TR(0, 0, 0, 0, 0, PI / 2), 0], [Cyl(.13, .13, .07, 10), 0xf0a82a, TR(0, 0, 0, 0, 0, PI / 2), 0]] };
  let rc = null; const camR = new T.PerspectiveCamera(56, 1, .1, 900);
  function dropRace() { if (!rc) return; if (rc.w) dropWorld(rc.w); rc.sky.geometry.dispose(); rc.sky.material.dispose(); rc.horse.dispose(); rc.man.dispose(); for (const k in rc.wolves) rc.wolves[k].dispose(); for (const k in rc.g) rc.g[k].dispose(); rc = null; }
  function race(cv, h, look, dt) {
    if (!rc) {
      const sc = mkScene(), sky = mkSky(); sky.frustumCulled = false; sky.renderOrder = 5; sc.add(sky); const horse = steed(), man = human(Object.assign({}, look, { shield: null, off: null })); horse.ph = man.ph = 0; horse.seed = 1; man.seed = 1; sc.add(horse.root); horse.root.add(man.root);
      const g = {}; for (const k in OBS) g[k] = geo(raw(OBS[k]())); const L = sc.lt.sun.shadow.camera; L.left = -9; L.right = 22; L.top = 15; L.bottom = -13; rc = { sc, sky, horse, man, g, pool: {}, wolves: [], w: null, key: '' };
    }
    const key = h.bio + h.leg; if (rc.key !== key) { if (rc.w) dropWorld(rc.w); rc.w = mkWorld({ n: 200 + h.leg % 7, L: h.L * 20, ev: [], def: { biome: h.bio, n: '' } }); rc.sc.add(rc.w.g); rc.key = key; rc.cz = null; }
    use(h.bio); U.uT.value += dt; setPal(C.pals, .2 + .1 * (h.leg % 6), rc.sc.lt); U.uStar.value = C.star ? 1 : 0; U.uIce.value = C.ice ? 1 : 0;
    const x = h.x, z0 = pz(x), z = z0 + h.lz, y = Math.max(land(x, z0), land(x, z)) + h.y, ahead = Math.atan2(pz(x + 2) - z0, 2);
    rc.horse.ph = h.x * 1.55; const air = h.y > .05; animBeast(rc.horse, { walk: !air }, dt); if (air) { rc.horse.b[4].rotation.z = .9; rc.horse.b[6].rotation.z = .8; rc.horse.b[5].rotation.z = rc.horse.b[7].rotation.z = -1.1; rc.horse.b[8].rotation.z = rc.horse.b[10].rotation.z = -.7; }
    rc.horse.root.position.set(x, y, z); rc.horse.root.rotation.set(0, -ahead - h.turn * .35, (air ? Math.max(-.3, Math.min(.32, h.vy * .045)) : .03 * Math.sin(h.x * 1.55))); rc.horse.root.visible = !(h.inv > 0 && (h.inv * 12 | 0) % 2);
    animHuman(rc.man, {}, dt); const b = rc.man.b; b[7].rotation.set(.42, 0, 1.15); b[9].rotation.set(-.42, 0, 1.15); b[8].rotation.set(0, 0, -1.35); b[10].rotation.set(0, 0, -1.35); b[1].rotation.z = -.22; b[3].rotation.z = b[5].rotation.z = .75; rc.man.root.position.set(-.1, rc.horse.H - .5 + .05 * Math.sin(h.x * 3.1), 0);
    const used = {}; let wi = 0; const put = (k, px, pz_, py, ry) => { const q = rc.pool[k] || (rc.pool[k] = []), i = used[k] | 0; used[k] = i + 1; let m = q[i]; if (!m) { m = new T.Mesh(rc.g[k], M); m.castShadow = k !== 'coin'; m.receiveShadow = true; q.push(m); rc.sc.add(m); } m.visible = true; m.position.set(px, py, pz_); m.rotation.y = ry; };
    for (const o of h.obs) { if (o.x < x - 7 || o.x > x + 62) continue; const oz = pz(o.x) + (o.k === 'beam' ? 0 : (o.l - 1) * h.W), oy = land(o.x, oz); if (o.k === 'wolf') { let m = rc.wolves[wi]; if (!m) { m = beast('wolf', 'darkwolf'); m.ph = 0; m.seed = wi; rc.wolves.push(m); rc.sc.add(m.root); } wi++; m.root.visible = true; m.ph = o.x * 3; animBeast(m, { walk: true }, dt); m.root.position.set(o.x, oy, oz); m.root.rotation.y = PI; } else put(o.k, o.x, oz, oy, o.k === 'rock' ? o.x : 0); }
    for (const c of h.coin) if (!c.got && c.x > x - 5 && c.x < x + 48) { const oz = pz(c.x) + (c.l - 1) * h.W; put('coin', c.x, oz, land(c.x, oz) + .75 + c.y, U.uT.value * 3 + c.x); }
    for (const k in rc.pool) for (let i = used[k] | 0; i < rc.pool[k].length; i++) rc.pool[k][i].visible = false; for (; wi < rc.wolves.length; wi++) rc.wolves[wi].root.visible = false;
    const tz = pz(x - 1) + h.lz * .55; rc.cz = rc.cz == null ? tz : damp(rc.cz, tz, 7, dt); const cy = land(x - 5, z0), sk = h.shake > 0 ? h.shake * .25 : 0; camR.aspect = cv.width / cv.height; camR.updateProjectionMatrix(); camR.position.set(x - 5.9, Math.max(cy, y - h.y) + 4.7 + h.y * .25 + rn(-sk, sk), rc.cz + rn(-sk, sk)); v1.set(x + 7, y - h.y + .7, pz(x + 7) * .6 + rc.cz * .4); camR.lookAt(v1); camR.updateMatrixWorld(); U.uCam.value.copy(camR.position); U.uHero.value.set(x, y, z);
    const { sun } = rc.sc.lt; sun.position.set(x + 5, y, z0).addScaledVector(U.uSun.value, 42); sun.target.position.set(x + 5, y, z0); sun.target.updateMatrixWorld(); const R2 = r2(cv.width, cv.height), g = cv.getContext('2d'); R2.render(rc.sc, camR); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(R2.domElement, 0, 0); if (world) { use(world.r.def.biome); theme(); }
  }

  /* ---------- табір ---------- */
  const GOLD = 0xf0b83a, CIN = 0xb8322a, LIME = two(0xf3ead8, 0xdccfb8), SLATE = two(0x6a6a7c, 0x4c4c5e), TILE = two(0xa8442e, 0x7e2c1e), STN = two(0xb8ae9e, 0x958c80), SHNG = two(0x8a6440, 0x66472c);
  const at = (parts, x, y, z, ry = 0, s = 1) => { const m = TR(x, y, z, 0, ry, 0, s); return parts.map(p => [p[0], p[1], p[2] ? m.clone().multiply(p[2]) : m, p[3], p[4]]); };
  const def = n => typeof DEF[n] === 'function' ? DEF[n]() : DEF[n];
  function izba(w, l, h, o = {}) {   // будинок: зруб або камінь, двосхилий дах
    const p = [], n = Math.round(h / .3), W2 = w / 2, L2 = l / 2; if (o.stone) p.push([Box(l + .2, n * .3 + .1, w + .2), o.stone, TR(0, n * .15, 0), .07], ...[-1, 1].flatMap(s => [[Box(.3, n * .3 + .1, .3), LIME, TR(s * L2, n * .15, W2)], [Box(.3, n * .3 + .1, .3), LIME, TR(s * L2, n * .15, -W2)]])); else for (let i = 0; i < n; i++) for (const s of [-1, 1]) p.push([Cyl(.165, .165, l + .5, 5), log, TR(0, .16 + i * .3, s * W2, 0, 0, PI / 2), .1], [Cyl(.165, .165, w + .5, 5), log, TR(s * L2, .31 + i * .3, 0, PI / 2), .1]);
    const Y = n * .3 + .05, rise = w * .52, sl = Math.hypot(W2 + .5, rise), a = Math.atan2(rise, W2 + .5), rc = o.roof || straw; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) p.push([Box(l + 1 - k * .05, .18, sl / 3 + .2), rc, TR(0, Y + rise * (k + .5) / 3 - .1 + k * .03, s * (W2 + .5) * (1 - (k + .5) / 3), s * a), .12]); for (const s of [-1, 1]) p.push([tri3(s * L2, Y - .1, -W2, s * L2, Y - .1, W2, s * L2, Y + rise - .25, 0), 0x7d5a3a, null, .06], [tri3(s * L2, Y - .1, W2, s * L2, Y - .1, -W2, s * L2, Y + rise - .25, 0), 0x7d5a3a, null, .06]);
    p.push([Cyl(.1, .1, l + 1, 5), o.gold ? GOLD : 0x6c4a2e, TR(0, Y + rise + .04, 0, 0, 0, PI / 2)]); const dx = o.dx == null ? -l * .2 : o.dx; p.push([Box(.85, 1.35, .14), 0x3a2418, TR(dx, .72, W2 + .17)], [Box(.66, 1.2, .1), o.door || 0x9a3b2c, TR(dx, .66, W2 + .22)]); const nw = Math.max(1, Math.round(l / 1.7) - 1); for (let f = 0; f < (h > 3 ? 2 : 1); f++) for (let i = 0; i < nw + f; i++) { const x = lerp(-L2 + .7, L2 - .6, (i + 1) / (nw + f)); if (!f && Math.abs(x - dx) < .8) continue; const y = 1.15 + f * 1.7; p.push([Box(.56, .6, .1), 0x3a2a20, TR(x, y, W2 + .17)], [Box(.38, .42, .1), 0xffd27a, TR(x, y, W2 + .2), 0], [Box(.18, .58, .08), CIN, TR(x + .38, y, W2 + .2)], [Box(.18, .58, .08), CIN, TR(x - .38, y, W2 + .2)]); } return p;
  }
  const tent4 = (x, z, w, h, o = {}) => { const n = Math.round(h / .3); return [...(o.stone ? [[Box(w + .2, n * .3, w + .2), o.stone, TR(x, n * .15, z), .07]] : Array.from({ length: n }, (_, i) => [Box(w + (i % 2) * .16, .29, w + ((i + 1) % 2) * .16), log, TR(x, .15 + i * .3, z), .12])), [Box(w + .5, .16, w + .5), 0x5a3d26, TR(x, n * .3 + .05, z)], [Cone(w * .92, w * (o.k || 1.5), 4), o.roof || TILE, TR(x, n * .3 + .1 + w * (o.k || 1.5) / 2, z, 0, PI / 4), .1], [Ball(.12, 1), GOLD, TR(x, n * .3 + .15 + w * (o.k || 1.5), z)], [Box(.36, .5, .08), 0xffd27a, TR(x, n * .3 - .55, z + w / 2 + .1), 0]]; };
  const flag = (x, y, z, c = CIN) => [[Cyl(.03, .035, 1.7, 4), bark, TR(x, y + .8, z)], ...[0, 1, 2].map(i => [Box(.24, .46 - i * .1, .02), c, TR(x + .14 + i * .23, y + 1.35, z), .03, X => Math.max(0, X - x) * 1.5])];
  const plot = w => [...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => [Cyl(.04, .05, .6, 4), bark, TR(x * w, .28, z * w)]), ...[-1, 1].flatMap(s => [[Box(w * 2, .025, .025), 0xe8dcc0, TR(0, .5, s * w)], [Box(.025, .025, w * 2), 0xe8dcc0, TR(s * w, .5, 0)]]), [Box(w * 1.7, .04, w * 1.7), 0x9a7c54, TR(0, .03, 0), .12]];
  function bldg(id, l) {
    if (!l) return plot(id === 'terem' ? 1.6 : 1.1); const k = Math.min(1, l / 8), p = [];
    if (id === 'mill') { p.push(...at(def('mill'), 0, 0, 0, .5, .46 + .035 * l)); for (let i = 0; i < Math.min(6, l); i++) p.push([Ball(.24, 1), 0xd8c690, TR(1.6 + (i % 3) * .36, .18 + (i > 2 ? .28 : 0), 1.1, 0, 0, 0, 1, .85, 1)]); }
    else if (id === 'watch') p.push(...(l < 5 ? at(def('tower'), 0, 0, 0, 0, .5 + .05 * l) : at(def('stower'), 0, 0, 0, 0, .46 + .035 * l)));
    else if (id === 'hunt') { p.push(...izba(2 + k * .6, 2.4 + k * 1.2, l > 5 ? 2.1 : 1.7, { roof: l >= 5 ? two(0x55703e, 0x3a5230) : straw })); p.push([Cyl(.04, .04, 1.3, 4), bark, TR(1.9 + k, .65, .8)], [Cyl(.04, .04, 1.3, 4), bark, TR(3.3 + k, .65, .8)], [Cyl(.035, .035, 1.6, 4), bark, TR(2.6 + k, 1.25, .8, 0, 0, PI / 2)]); for (let i = 0; i < Math.min(4, l); i++) p.push([Box(.26, .75, .05), [0x9a6a3a, 0x7a7a80, 0xb08a5a, 0x6a4a2a][i], TR(2.1 + k + i * .33, .85, .8), .1]); if (l >= 4) for (const s of [-1, 1]) p.push([Cyl(.02, .05, .6, 4), 0xe8dcc0, TR(s * .2, 3.1 + k * .3, 1.3, 0, 0, -s * .6)]); }
    else if (id === 'forge') { if (l < 3) p.push(...at(def('forge'), 0, 0, 0, 0, .8)); else { p.push(...izba(2.2, 2.6 + k, 1.9, { stone: STN, roof: l >= 5 ? SLATE : SHNG })); p.push([Box(.7, 3.6 + k, .7), STN, TR(1 + k * .4, 1.8, -.7), .1]); p.push(...at(def('forge'), 2.8 + k, 0, .5, PI / 2, .62)); } }
    else if (id === 'market') { const n = Math.max(1, Math.min(4, Math.ceil(l / 2))); for (let i = 0; i < n; i++) p.push(...at(def('stall'), (i % 2) * 2.7 - (n > 1 ? 1.35 : 0), 0, i > 1 ? -2.2 : 0, 0, .95)); if (l >= 3) p.push(...at(def('barrel'), 2.9, 0, 1)); if (l >= 5) p.push(...flag(0, 1.8, -1)); if (l >= 6) p.push(...at(def('cart'), -3.2, 0, 1.6, .5, .8)); }
    else if (id === 'barracks') { if (l < 2) p.push(...at(def('tent'), 0, 0, 0, -PI / 2, 1.1), ...flag(1.4, 0, 0)); else { const s = l >= 5; p.push(...izba(2.4, 3 + k * 1.6, l >= 6 ? 2.7 : 2.1, { stone: s ? STN : null, roof: s ? SLATE : SHNG })); if (l >= 4) p.push(...tent4(-2.5 - k * .8, -.2, 1.3, 2.7 + k, { stone: s ? STN : null, roof: s ? SLATE : SHNG })); if (l >= 6) p.push(...tent4(2.5 + k * .8, -.2, 1.3, 3 + k, { stone: STN, roof: SLATE }), ...flag(2.5 + k * .8, 5.4 + k, -.2)); if (l >= 3) p.push(...flag(0, 3.4, 0)); p.push(...at(def('scare'), 1.4, 0, 2.4, -PI / 2, .85)); } }
    else if (id === 'church') { if (l < 2) p.push(...at(def('shrine'), 0, 0, 0, -PI / 2, 1.2)); else if (l < 5) { p.push(...izba(2.2, 2.2, 2.4, { roof: SHNG, dx: 0 }), [Cyl(.45, .5, .9, 8), log, TR(0, 3.9, 0), .1], [Ball(.55, 1), l >= 4 ? GOLD : 0x6a7a8a, TR(0, 4.65, 0, 0, 0, 0, 1, 1.15, 1), .04], [Cone(.16, .5, 6), l >= 4 ? GOLD : 0x6a7a8a, TR(0, 5.4, 0)], [Box(.06, .5, .06), GOLD, TR(0, 5.8, 0)], [Box(.3, .06, .06), GOLD, TR(0, 5.85, 0)]); } else p.push(...at(def('church'), 0, 0, 0, 0, .42 + .025 * l)); }
    else if (id === 'terem') { const rc = l >= 5 ? TILE : SHNG; p.push([Box(4.4 + k * 2.4, .3, 3.4 + k), STN, TR(0, .12, 0), .06]); p.push(...at(izba(2.6 + k * .4, 3.4 + k * 1.8, l > 3 ? 3.3 : 2.1, { roof: rc, gold: l >= 4, dx: 0 }), 0, .25, 0)); if (l >= 3) p.push(...at(tent4(0, 0, 1.5, 2.2 + k, { roof: rc, k: 1.7 }), 0, l > 3 ? 3.6 : 2.4, -.1)); if (l >= 5) for (const s of [-1, 1]) p.push(...tent4(s * (2.9 + k * .8), .1, 1.5, 3.1 + k, { roof: rc, k: 1.9 })); if (l >= 2) p.push(...[-1, 1].flatMap(s => [[Cyl(.07, .09, 1.6, 6), l >= 5 ? GOLD : log, TR(s * .7, .95, 2 + k * .3)]]), [Box(1.9, .12, .9), rc, TR(0, 1.8, 1.9 + k * .3, .25)], [Box(1.6, .16, .7), STN, TR(0, .1, 2.2 + k * .3)]); if (l >= 7) for (const s of [-1, 1]) p.push(...flag(s * (2.9 + k * .8), 7.2, .1, GOLD)); }
    return p;
  }
  const SITE = { hunt: [-6.4, -4.9, .35], mill: [6.6, -5.4, -.2], forge: [-7.2, .6, .5], church: [6.8, .4, -.35], terem: [0, -3.4, 0], market: [-4.9, 5.7, .3], barracks: [5.2, 5.5, -.3], watch: [9.6, 9.2, 0] }, HGT = { hunt: 3.6, mill: 4.2, forge: 3.6, church: 5.6, terem: 7, market: 3, barracks: 4.6, watch: 5.4 };
  /* славетні споруди Києва: хрестово-купольні храми з закомарами, смугами плінфи й півкруглими апсидами */
  const PLF = two(0xe2b9a0, 0xbf8f78), PLB = 0xb06a52, LEAD = two(0x8fa3a4, 0x62777c), DRK = 0x33262a;
  const cross = (x, y, z, s = 1) => [[Box(.07 * s, .7 * s, .07 * s), GOLD, TR(x, y + .35 * s, z), 0], [Box(.38 * s, .07 * s, .07 * s), GOLD, TR(x, y + .46 * s, z), 0]];
  function bania(x, y, z, r, o) {   // барабан із вікнами й баня
    const h = r * (o.dh || 1.5), c = o.dome || LEAD, p = [[Cyl(r * .92, r * .95, h, 10), o.wall, TR(x, y + h / 2, z), .05], [Cyl(r * 1.08, r * 1.02, r * .16, 10), LIME, TR(x, y + h, z)], [Ball(r * 1.1, 2), c, TR(x, y + h + r * .22, z, 0, 0, 0, 1, .92, 1), .04], [Cone(r * .16, r * .5, 6), c, TR(x, y + h + r * 1.36, z)]];
    if (r > .34) for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; p.push([Box(.07 + r * .1, h * .56, .08), DRK, TR(x + Math.sin(a) * r * .92, y + h * .5, z + Math.cos(a) * r * .92, 0, a), 0]); } return p.concat(cross(x, y + h + r * 1.54, z, .55 + r * .55));
  }
  function hram(w, l, h, nx, nz, D, o = {}) {   // w уздовж фасаду (x), l углиб (z), D: бані [x, z, r, підйом]
    o = Object.assign({ wall: PLF, roof: LEAD }, o); const p = [[Box(w + .5, .3, l + .5), STN, TR(0, .1, 0), .06], [Box(w, h, l), o.wall, TR(0, h / 2 + .2, 0), .05]], Y = h + .2, bx = w / nx, bz = l / nz;
    for (let y = .55; y < h; y += .5) p.push([Box(w + .05, .07, l + .05), PLB, TR(0, y, 0), .05]);
    for (let i = 0; i < nx; i++) { const x = -w / 2 + bx * (i + .5); p.push([Cyl(bx * .49, bx * .49, l + .04, 12), o.wall, TR(x, Y, 0, PI / 2), .04], [Cyl(bx * .53, bx * .53, l - .22, 12), o.roof, TR(x, Y, 0, PI / 2), .04]); for (const s of [-1, 1]) { if (s < 0 && o.aps !== 0) continue; p.push([Box(bx * .26, h * .34, .08), DRK, TR(x, h * .68, s * (l / 2 + .02)), 0], [Cyl(bx * .13, bx * .13, .08, 8), DRK, TR(x, h * .85, s * (l / 2 + .02), PI / 2), 0]); if (i !== (nx - 1) / 2) p.push([Box(bx * .3, h * .22, .06), o.nish || 0xcf9c84, TR(x, h * .28, s * (l / 2 + .02))]); } }
    for (let i = 0; i < nz; i++) { const z = -l / 2 + bz * (i + .5); p.push([Cyl(bz * .49, bz * .49, w + .04, 12), o.wall, TR(0, Y, z, 0, 0, PI / 2), .04], [Cyl(bz * .53, bz * .53, w - .22, 12), o.roof, TR(0, Y, z, 0, 0, PI / 2), .04]); for (const s of [-1, 1]) p.push([Box(.08, h * .34, bz * .26), DRK, TR(s * (w / 2 + .02), h * .68, z), 0], [Box(.06, h * .22, bz * .3), o.nish || 0xcf9c84, TR(s * (w / 2 + .02), h * .28, z)]); }
    for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) p.push([Box(.16, h, .16), LIME, TR(-w / 2 + bx * i, h / 2 + .2, s * l / 2)]); for (let i = 1; i < nz; i++) for (const s of [-1, 1]) p.push([Box(.16, h, .16), LIME, TR(s * w / 2, h / 2 + .2, -l / 2 + bz * i)]);
    p.push([Box(.9, 1.3, .1), LIME, TR(0, .85, l / 2 + .05)], [Box(.6, 1.1, .1), 0x5a3322, TR(0, .75, l / 2 + .1)], [Cyl(.3, .3, .1, 12), GOLD, TR(0, 1.35, l / 2 + .13, PI / 2), 0], [Box(1.5, .16, .8), STN, TR(0, .08, l / 2 + .5)]);
    if (o.aps !== 0) for (const s of o.aps || [-1, 0, 1]) { const r = s ? w * .15 : w * .2, ah = s ? h * .78 : h * .95; p.push([Cyl(r, r, ah, 10), o.wall, TR(s * w * .33, ah / 2 + .2, -l / 2), .05], [Ball(r * 1.06, 1), o.roof, TR(s * w * .33, ah + .2, -l / 2, 0, 0, 0, 1, .7, 1)], [Box(r * .4, ah * .4, .08), DRK, TR(s * w * .33, ah * .6, -l / 2 - r * .98), 0]); }
    for (const [x, z, r, up] of D) p.push(...bania(x, Y + bx * .3 + (up || 0), z, r, { wall: o.wall, dome: o.dome, dh: o.dh })); return p;
  }
  const sq = (a, z0, r, up = 0) => [[-a, z0 - a], [a, z0 - a], [-a, z0 + a], [a, z0 + a]].map(q => [...q, r, up]);
  const WON = [
    { p: [-5.6, -14.2, .05, 1.3], f: () => [...hram(4.4, 5, 3, 3, 4, [[0, -.3, 1, .25], ...sq(1.45, -.3, .5)]), ...at(hram(1.5, 4, 1.7, 1, 4, [], { aps: 0 }), -2.9, 0, .2), ...at(hram(1.5, 4, 1.7, 1, 4, [], { aps: 0 }), 2.9, 0, .2)] },
    { p: [4.6, -16.4, 0, 2.1], f: () => [...hram(7.6, 5.6, 1.9, 7, 5, [], { aps: 0 }), ...at(hram(5, 4.6, 3.3, 5, 4, [[0, -.2, 1.15, .6], ...sq(1.25, -.2, .62, .25), [-2, -1.5, .42, 0], [2, -1.5, .42, 0], [-2, 1.1, .42, 0], [2, 1.1, .42, 0], [-.75, 1.9, .4, 0], [.75, 1.9, .4, 0], [-2, -.2, .42, 0], [2, -.2, .42, 0]], { aps: [-1, 0, 1] }), 0, 0, -.2), ...[-1, 1].flatMap(s => [[Cyl(.75, .8, 4.2, 10), PLF, TR(s * 3.4, 2.1, 2.3), .05], ...bania(s * 3.4, 4.2, 2.3, .62, { wall: PLF, dh: .8 })])] },
    { p: [0, 9.6, 0, 0], f: () => [...[-1, 1].flatMap(s => [[Box(1.5, 5.2, 3), PLF, TR(s * 2.35, 2.6, 0), .06], [Box(1.9, 3.1, 2), log, TR(s * 3.9, 1.5, 0), .1]]), ...[.9, 1.7, 2.5, 3.3, 4.1, 4.9].flatMap(y => [-1, 1].map(s => [Box(1.54, .08, 3.04), PLB, TR(s * 2.35, y, 0)])), [Box(3.3, 1.1, 2.9), PLF, TR(0, 4.65, 0), .05], ...Array.from({ length: 7 }, (_, i) => { const a = PI * i / 6; return [Box(.62, .3, 3.06), LIME, TR(Math.cos(a) * 1.58, 2.75 + Math.sin(a) * 1.4, 0, 0, 0, a + PI / 2)]; }), ...[-1, 1].map(s => [Box(.1, 2.9, 1.7), GOLD, TR(s * 1.52, 1.5, .5, 0, s * .25), .05]), [Box(6.5, .3, 3.3), LIME, TR(0, 5.3, 0)], ...[-1, 1].flatMap(z => Array.from({ length: 8 }, (_, i) => [Box(.5, .5, .3), PLF, TR(-2.9 + i * .83, 5.7, z * 1.5), .07])), ...at(hram(2.3, 2.3, 1.5, 3, 3, [[0, 0, .62, 0]], { dome: GOLD }), 0, 5.35, 0)] },
    { p: [17.4, 1.4, -.5, -.6], f: () => [...at(hram(2.8, 3.6, 2.7, 3, 4, [[0, -.3, .85, .1]], {}), 0, 0, -.3), ...[[-3.4, -2.6, 3.4, -2.6], [-3.4, -2.6, -3.4, 3.2], [3.4, -2.6, 3.4, 3.2]].map(([a, b, c, d]) => [Box(Math.abs(c - a) + .3, 1, Math.abs(d - b) + .3), LIME, TR((a + c) / 2, .4, (b + d) / 2), .05]), ...[-1, 1].map(s => [Box(2.5, 1, .3), LIME, TR(s * 2.2, .4, 3.2), .05]), ...at(izba(1.3, 1.7, 1.2, { roof: SHNG }), -2.3, 0, 1.4, PI / 2), ...[-1, 1].map(s => [Cyl(.06, .07, 1.9, 5), log, TR(2.3 + s * .45, .95, 1.4)]), [Box(1.5, .16, 1), SHNG, TR(2.3, 1.95, 1.4)], [Cone(.26, .45, 8), GOLD, TR(2.3, 1.6, 1.4)]] },
    { p: [-15.2, -11.6, .5, 1], f: () => [...hram(4, 5.6, 3.9, 3, 5, [[0, -.5, 1.3, .2]], {}), ...at(hram(1.5, 1.8, 2, 1, 2, [[0, 0, .42, 0]], {}), 3, 0, 1.7)] },
    { p: [14.8, -10.2, -.5, 1.2], f: () => [...hram(4, 5.2, 3.6, 3, 4, [[0, -.4, 1.25, .2]], { dome: GOLD, wall: two(0xe9cdb6, 0xcaa48c) }), [Cyl(.72, .76, 4, 10), two(0xe9cdb6, 0xcaa48c), TR(-2.2, 2, 2.1), .05], ...bania(-2.2, 4, 2.1, .6, { wall: PLF, dome: GOLD, dh: .7 }), ...bania(2.3, 2.9, 2, .5, { wall: PLF, dome: GOLD, dh: .7 }), [Cyl(.6, .64, 3, 10), two(0xe9cdb6, 0xcaa48c), TR(2.3, 1.5, 2), .05]] },
    { p: [-10.4, 15.2, .45, -.9], f: () => hram(3, 4, 3, 3, 4, [[0, -.3, .95, .1]], { wall: two(0xd8a088, 0xb07660) }) },
    { p: [-17.6, -.6, .7, -.3], f: () => [...hram(3.4, 4.8, 3.4, 3, 4, [[0, -.5, 1.05, .15]], {}), ...at(izba(1.3, 1.8, 1.2, { roof: straw }), 3.2, 0, 1.6, .4)] }
  ];
  const ryshtuvannia = () => [[Box(4.4, .4, 5), STN, TR(0, .15, 0), .1], ...[-1, 1].flatMap(s => [-2, -.7, .7, 2].map(z => [Cyl(.06, .07, 3, 5), bark, TR(s * 2.3, 1.5, z)])), ...[1.1, 2.3].flatMap(y => [-1, 1].map(s => [Box(.5, .07, 4.6), log, TR(s * 2.3, y, 0), .1])), [Box(1.9, .9, .3), PLF, TR(-1, .8, 2.3), .07], [Box(.3, 1.3, 2.4), PLF, TR(-1.9, .9, .8), .07], [Box(.9, .5, .6), PLB, TR(1, .6, 1.2), .1], [Cyl(.07, .09, 3.8, 5), bark, TR(.9, 1.9, -1)], [Cyl(.05, .05, 2.2, 5), bark, TR(.2, 3.5, -1, 0, 0, 1.2)]];
  let cmp = null; const tierOf = T_ => T_ >= 32 ? 3 : T_ >= 20 ? 2 : T_ >= 8 ? 1 : 0;
  const camPal = mkPal([[0, 0x4a94dc, 0xffe8c4, 0xffd088, 2.2, .62, 0xffeabc, .98, 0xc0d8f4, 0x98945c, .72, 0x1a6484, 0x64c4b4, .006]]);
  function mkCamp(lv, tot) {
    const sc = cmp ? cmp.sc : mkScene(), key = JSON.stringify(lv) + tot; if (cmp) { sc.remove(cmp.g); cmp.g.traverse(o => { if (o.geometry && !o.geometry.keep) o.geometry.dispose(); }); for (const f of cmp.folk) { sc.remove(f.root); f.dispose(); } } else { const sk = mkSky(); sk.frustumCulled = false; sk.renderOrder = 5; sc.add(sk); const c = sc.lt.sun.shadow.camera; c.left = c.bottom = -17; c.right = c.top = 17; sc.sh0 = 17; c.far = 80; sc.lt.sun.shadow.mapSize.set(2048, 2048); sc.lt.sun.shadow.bias = -.002; }
    { const e = (lv.wd | 0) || lv.wo ? 25 : 17, c = sc.lt.sun.shadow.camera; if (sc.sh0 !== e) { sc.sh0 = e; c.left = c.bottom = -e; c.right = c.top = e; c.updateProjectionMatrix(); } }
    const g = new T.Group(), tier = tierOf(tot), RX = 11.2, ZB = -9, ZF = 9.6, pos = [], col = [], wn = Math.min(WON.length, lv.wd | 0), sp = WON.map((q, i) => i < wn || (i === wn && lv.wo) ? q.p : null).filter((q, i) => q && i !== 2), hl = (x, z) => { const y = hl0(x, z); let k = y; for (const q of sp) { const u = sst(7.2, 4.3, Math.hypot(x - q[0], z - q[1])); if (u > 0) k = lerp(k, Math.max(q[3], k), u); } return k; }, hl0 = (x, z) => { const d = Math.hypot(x / 1.12, z); return -4.2 * sst(14.5, 27, d) + (noise(x * .18 + 3, z * .18) - .5) * 1.4 * sst(13, 19, d) + 11 * sst(38, 90, d) * noise(x * .03 + 8, z * .03); }, N = 46, ST = 3.4, V = []; const Gr = [0x79a43e, 0x8bb348, 0x9cbb52, 0x6d9838].map(rgb), Ea = [0xb88f5e, 0xa67e50, 0xc49c6a].map(rgb);
    for (let i = 0; i <= N; i++) { V.push([]); for (let j = 0; j <= N; j++) { const w = u => { u = u / N * 2 - 1; return Math.sign(u) * (Math.abs(u) * 26 + 74 * Math.pow(Math.abs(u), 3)); }, x = w(i) + (hash(i, j) - .5) * .7, z = w(j) + (hash(j, i + 9) - .5) * .7; V[i].push([x, hl(x, z), z]); } }
    const road = (x, z) => Math.min(Math.abs(x) + (z < -1 ? 9 : 0), Math.abs(z - 1.9) + (Math.abs(x) > 7.4 ? 9 : 0), Math.max(0, Math.hypot(x, z - 1.9) - 2.3));
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (const t of (i + j) & 1 ? [[V[i][j], V[i][j + 1], V[i + 1][j + 1]], [V[i][j], V[i + 1][j + 1], V[i + 1][j]]] : [[V[i][j], V[i][j + 1], V[i + 1][j]], [V[i][j + 1], V[i + 1][j + 1], V[i + 1][j]]]) { const x = (t[0][0] + t[1][0] + t[2][0]) / 3, z = (t[0][2] + t[1][2] + t[2][2]) / 3, y = (t[0][1] + t[1][1] + t[2][1]) / 3, h = hash(x * 31 | 0, z * 29 | 0), ins = Math.abs(x) < RX && z > ZB && z < ZF; let k = mix(Gr[h * 4 | 0], rgb(0xc9bd62), cl(noise(x * .11, z * .13) * 1.6 - .7) * .7); if (ins) k = mix(k, Ea[h * 3 | 0], .22 + .07 * tier); k = mix(k, Ea[(h * 7 | 0) % 3], sst(1.15, .7, road(x, z))); if (z > ZF && Math.abs(x) < 1.3) k = Ea[h * 3 | 0]; if (y < -3.2 && y > -4.6) k = mix(k, rgb(0xcdb585), .6); for (const v of t) { pos.push(...v); col.push(...k); } }
    const gm = new T.Mesh(geo({ pos, col }), M); gm.receiveShadow = true; g.add(gm);
    const wg = new T.RingGeometry(23.5, 34, 60, 3); { const p = wg.attributes.position, u = wg.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x, y); u.setXY(i, (d - 28.7) / 5.2, 0); p.setXYZ(i, x * 1.12, -3.75, -y); } } const wm = new T.Mesh(wg, waterM); wm.renderOrder = 2; g.add(wm);
    const parts = [], add = (nm, x, z, ry = 0, s = 1) => parts.push(...at(def(nm), x, hl(x, z) - .05, z, ry, s)), Q = rng(7);
    for (const id in SITE) { const [x, z, ry] = SITE[id]; if (id === 'watch' && !lv.watch) { parts.push(...at(plot(1), x - 2.2, 0, z - 2.4)); continue; } const w = id === 'watch' ? [x - 2.2, z - 2.4] : [x, z]; parts.push(...at(bldg(id, lv[id] | 0), w[0], 0, w[1], ry)); }
    if (!tot) add('tent', 1.2, 2.6, -PI / 2, .9); add('fire', -1.4, 2.2, 0, .9); add('well', 2.9, .9, .3, .6); add('wood', -9.6, 3.4, .2, .8); if (tot >= 6) add('stack', 9.6, -1.8, 0, .7); if (tot >= 14) { add('barrel', -2.6, 3.2, 0, .9); add('barrel', 2.4, 4.3, 1, .9); }
    // огорожа за ступенем розвитку
    const side = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), a = -Math.atan2(z1 - z0, x1 - x0), st = tier === 0 ? 2.02 : tier === 1 ? 1.9 : 2.38, n = Math.max(1, Math.round(L / st)); for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = lerp(x0, x1, u), z = lerp(z0, z1, u); if (tier < 3) parts.push(...at(def(tier ? 'pal' : 'fence'), x, 0, z, a, tier === 1 ? .8 : 1)); else parts.push(...at([[Box(L / n + .05, 2.6, 1), STN, TR(0, 1.3, 0), .07], [Box(L / n + .05, .22, 1.3), 0xc8beae, TR(0, 2.65, 0)], ...[-.8, 0, .8].map(q => [Box(.5, .55, .35), STN, TR(q, 2.98, .45), .07])], x, 0, z, a)); } };
    side(-RX, ZB, RX, ZB); side(-RX, ZB, -RX, ZF); side(RX, ZB, RX, ZF); side(-RX, ZF, -2, ZF); side(2, ZF, RX, ZF);
    const zv = wn > 2; WON.forEach((q, i) => { if (i < wn) parts.push(...at(q.f(), q.p[0], q.p[3], q.p[1], q.p[2])); else if (i === wn && lv.wo && i !== 2) parts.push(...at(ryshtuvannia(), q.p[0], q.p[3], q.p[1], q.p[2])); });
    if (tier && !zv) for (const s of [-1, 1]) parts.push(...(tier < 3 ? tent4(s * 2.3, ZF, tier > 1 ? 1.5 : 1, tier > 1 ? 3.3 : 2.4, { roof: SHNG, k: 1.1 }) : at(def('stower'), s * 2.6, 0, ZF, 0, .62))); if (tier && !zv) parts.push([Box(4, .35, .5), tier > 2 ? STN : log, TR(0, tier > 1 ? 3.1 : 2.3, ZF)], ...flag(0, tier > 1 ? 3.2 : 2.4, ZF)); if (tier >= 2) for (const [x, z] of [[-RX, ZB], [RX, ZB], [-RX, ZF], [RX, ZF]]) parts.push(...(tier > 2 ? at(def('stower'), x, 0, z, 0, .7) : tent4(x, z, 1.7, 3.3, { roof: SHNG, k: 1.1 }))); if (tier >= 1) for (const s of [-1, 1]) add('torch', s * 1.5, ZF + 1.1, 0, .9);
    for (let i = 0; i < 74; i++) { const a = Q() * TAU, d = i < 26 ? 14.5 + Q() * 6 : 37 + Q() * 34, x = Math.cos(a) * d * 1.12, z = Math.sin(a) * d; if (Math.abs(x) < 3.4 && z > 0 || z > 13 && d < 22 || sp.some(q => Math.hypot(x - q[0], z - q[1]) < 5)) continue; add(['oak', 'birch', 'spruce'][Q() * 3 | 0], x, z, Q() * 6, .7 + Q() * .6); } for (let i = 0; i < 26; i++) { const a = Q() * TAU, d = 13.6 + Q() * 8; const x = Math.cos(a) * d * 1.1, z = Math.sin(a) * d; if (Math.abs(x) > 3 && !sp.some(q => Math.hypot(x - q[0], z - q[1]) < 4.4)) add(i % 2 ? 'bush' : 'stone', x, z, Q() * 6, i % 2 ? .9 : .3); }
    const bm = new T.Mesh(geo(raw(parts), 'aw'), MW); bm.castShadow = bm.receiveShadow = true; g.add(bm); sc.add(g);
    const folk = Array.from({ length: tot ? Math.min(7, 1 + Math.floor(tot / 5)) : 1 }, (_, i) => { const f = human([{ body: 'shirt', boots: 'lapti', hair: 0x6b4423, beard: 1, bodyMain: 0xe8dcc0 }, { body: 'shirt', fem: 1, hair: 0xb8863c, bodyMain: 0xb8443a }, { body: 'leather', helm: 'cap', boots: 'shoes', hair: 0x3a2a1a, beard: 1 }, { body: 'chain', helm: 'nasal', boots: 'boots', wType: 'spear', wTier: 3, hair: 0x4a3020 }, { body: 'shirt', boots: 'lapti', hair: 0xc9a43c, bodyMain: 0x4a7a9a }, { body: 'shirt', fem: 1, hair: 0x4a3020, bodyMain: 0x4a8a5a }, { body: 'lamellar', helm: 'aventail', boots: 'iron', wType: 'spear', wTier: 4, hair: 0x3a2a18 }][i]); f.ph = i; f.seed = i * 3; sc.add(f.root); return f; });
    const smoke = []; if (lv.forge) smoke.push([-7.2 + (lv.forge > 2 ? .9 : -.6), lv.forge > 2 ? 4 : 2.6, 0]); if (lv.hunt) smoke.push([-6.4, 3.2, -4.9]); if (lv.terem) smoke.push([1, 4.6, -3.8]); smoke.push([-1.4, .6, 2.2]); const fire = [[-1.4, .35, 2.2]]; if (tier) fire.push([1.5, 1.6, ZF + 1.1], [-1.5, 1.6, ZF + 1.1]);
    cmp = { sc, g, key, folk, smoke, fire, pt: cmp && cmp.pt }; if (!cmp.pt) { const n = 110, G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); G.setAttribute('col', new T.BufferAttribute(new Float32Array(n * 4), 4)); G.setAttribute('sz', new T.BufferAttribute(new Float32Array(n), 1)); const m = new T.Points(G, pts.material); m.frustumCulled = false; m.renderOrder = 8; sc.add(m); cmp.pt = m; }
  }
  /* v: {yaw, zoom}; повертає точки споруд на полотні для написів і натискань */
  function camp(cv, lv, tot, v, dt) {
    if (!cmp || cmp.key !== JSON.stringify(lv) + tot) mkCamp(lv, tot); const { sc } = cmp, t = U.uT.value += dt; setPal(camPal, 0, sc.lt); U.uStar.value = U.uIce.value = 0;
    cmp.folk.forEach((f, i) => { const sp = .5 + (i % 3) * .14, P = [[0, 8], [0, 1.9], [i % 2 ? 6.4 : -6.4, 1.9], [0, 1.9]], u = (t * sp + i * 5) % 25, segL = [6.1, 6.4, 6.4, 6.1]; let a = u, s = 0; while (a > segL[s] && s < 3) { a -= segL[s]; s++; } const A = P[s], B = P[(s + 1) % 4], q = cl(a / segL[s]), off = (i % 3 - 1) * .5, x = lerp(A[0], B[0], q) + (s % 3 ? 0 : off), z = lerp(A[1], B[1], q) + (s % 3 ? off : 0); f.ph += dt * sp * 6.5; animHuman(f, { walk: true }, dt); f.root.position.set(x, 0, z); f.root.rotation.y = Math.atan2(-(B[1] - A[1]), B[0] - A[0]); });
    { const P = cmp.pt.geometry.attributes, S_ = [], put = (x, y, z, c, a, s) => S_.push([x, y, z, ...c, a, s]); for (const [x, y, z] of cmp.smoke) for (let i = 0; i < 9; i++) { const u = (t * .16 + i / 9 + x) % 1; put(x + u * 1.6 + .2 * Math.sin(u * 9 + i), y + u * 3.4, z - u * .5, [.9, .88, .86], .34 * (1 - u) * Math.min(1, u * 8), .5 + u * 1.5); } for (const [x, y, z] of cmp.fire) for (let i = 0; i < 7; i++) { const u = (t * 1.7 + i / 7 + z) % 1; put(x + .1 * Math.sin(i * 9 + t * 5), y + u * .75, z, u < .4 ? [1, .8, .35] : [1, .45, .15], .8 * (1 - u), .42 * (1 - u * .6)); } S_.forEach((q, i) => { P.position.setXYZ(i, q[0], q[1], q[2]); P.col.setXYZW(i, q[3], q[4], q[5], q[6]); P.sz.setX(i, q[7]); }); cmp.pt.geometry.setDrawRange(0, S_.length); P.position.needsUpdate = P.col.needsUpdate = P.sz.needsUpdate = true; }
    const w = cv.width, h = cv.height, D = 45 / v.zoom * Math.max(1, .92 * h / w), el = .62, cx = (v.px || 0), cz = 0; camS.aspect = w / h; camS.updateProjectionMatrix(); camS.position.set(cx + Math.sin(v.yaw) * D * Math.cos(el), D * Math.sin(el), cz + Math.cos(v.yaw) * D * Math.cos(el)); v1.set(cx, 1.4, cz); if (v.zoom < 1) v1.y += 2.2 * (1 - v.zoom) / .45; camS.lookAt(v1); camS.updateMatrixWorld(); U.uCam.value.copy(camS.position); const px = U.uPx.value; U.uPx.value = h / (2 * Math.tan(camS.fov * PI / 360));
    const { sun } = sc.lt; sun.position.set(0, 0, 0).addScaledVector(U.uSun.value, 40); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); const R2 = r2(w, h); R2.render(sc, camS); U.uPx.value = px; const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(R2.domElement, 0, 0); if (world) theme();
    return Object.keys(SITE).map(id => { const [x, z] = id === 'watch' ? [7.4, 6.8] : SITE[id]; prj.set(x, (lv[id] ? HGT[id] * (.72 + .035 * lv[id]) : .8), z).project(camS); return [id, (prj.x * .5 + .5) * w, (-prj.y * .5 + .5) * h]; }).concat(WON.slice(0, lv.wd | 0).map((q, i) => { prj.set(q.p[0], q.p[3] + [6.6, 7.6, 9.4, 6, 8, 8, 6.6, 7.2][i], q.p[1]).project(camS); return ['w' + i, (prj.x * .5 + .5) * w, (-prj.y * .5 + .5) * h]; }));
  }
  const drop2 = () => { dropTab(); if (cmp) { cmp.g.traverse(o => { if (o.geometry && !o.geometry.keep) o.geometry.dispose(); }); for (const f of cmp.folk) f.dispose(); cmp = null; } };
  return { frame, snap, supports, portrait: portrait3, preview, tableau, hunt, dropHunt, race, dropRace, camp, drop2, kit: { T, human, beast, dragon, weapon, raw, geo, pget, shoot, TR, Box, Cyl, Cone, Ball, Tor, tri3, boulder, two, rgb, mix, hash, M, PI, TAU, def, at, izba, bldg }, info: () => ({ calls: ren.info.render.calls, tris: ren.info.render.triangles, quality, geos: ren.info.memory.geometries, progs: ren.info.programs.length }), setQuality: (q, p) => { tried = 0; good = 0; setQ(q, p); }, get on() { return on; } };
})();

// Локації кампанії. Споруди складені з деталей: g форма, m матеріал, c колір, k клас міцності (0 декор … 4 камінь),
// p центр, s розміри, r повороти, arch спільна арка. Опори між деталями рахує rules.js.
const PI = Math.PI, TAU = PI * 2;
export const NAMES = ['Застава над полониною', 'Гончарний двір', 'Брама у скелях', 'Міст у тумані', 'Піщана обсерваторія', 'Острів ліхтарів', 'Вежі бурі', 'Кришталевий сад', 'Мідний водоспад', 'Обрій світла', 'Млин на узвозі', 'Маяк у шторм', 'Кузня під горою', 'Пагода в цвіту', 'Годинник віків', 'Крижаний палац', 'Цирк під зорями', 'Болото алхіміка', 'Порт дирижаблів', 'Місячна база'];
export const ERA = ['Рання доба', 'Глина й цегла', 'Доба каменю', 'Дерев’яні переходи', 'Піщані куполи', 'Майстерні світла', 'Високі вежі', 'Кришталева доба', 'Мідна доба', 'Доба світла', 'Доба вітру', 'Доба мореплавців', 'Вогняна доба', 'Доба цвітіння', 'Доба годинників', 'Льодова доба', 'Доба розваг', 'Доба зілля', 'Повітряна доба', 'Доба зірок'];

const mix = (a, b, k) => { let o = 0; for (const s of [16, 8, 0]) { const x = a >> s & 255, y = b >> s & 255; o |= Math.round(x + (y - x) * k) << s; } return o; };
export function kit(seed) {
  let a = seed; const R = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const list = []; let nArch = 0, sec = 0, nSec = 0;
  const add = (g, m, c, k, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, extra) => {
    if (Array.isArray(c)) c = mix(c[0], c[1], R());
    const p = { g, m, c, k, p: [x, y, z], s: [sx, sy, sz], r: [rx, ry, rz] }; if (extra) Object.assign(p, extra); if (g === 'flag' || g === 'lamp') p.tie = 1; if (sec) p.sec = sec; list.push(p); return p;
  };
  const K = {
    R, list, add, arch: () => ++nArch,
    // частина споруди: коли від її ярусу лишається менше половини, усе вище валиться
    sec: on => { sec = on ? ++nSec : 0; },
    // лежачі колоди вздовж x або z, стояк
    logX: (c, x, y, z, len, d, k = 2, m = 'wood') => add('log', m, c, k, x, y, z, d, len, d, 0, 0, PI / 2),
    logZ: (c, x, y, z, len, d, k = 2, m = 'wood') => add('log', m, c, k, x, y, z, d, len, d, PI / 2, 0, 0),
    post: (c, x, y, z, h, d, k = 2, m = 'wood') => add('log', m, c, k, x, y + h / 2, z, d, h, d),
    box: (m, c, k, x, y, z, sx, sy, sz, ry = 0) => add('box', m, c, k, x, y, z, sx, sy, sz, 0, ry, 0),
    block: (c, x, y, z, sx, sy, sz, ry = 0, k = 4) => add('block', 'stone', c, k, x, y, z, sx, sy, sz, 0, ry, 0),
    // кільце цеглин: n штук, радіус R, низ y
    ring: (g, m, c, k, x, y, z, n, rad, h, t, off = 0, gap = 0, skip) => {
      for (let i = 0; i < n; i++) {
        const f = (i + off) / n * TAU; if (skip && skip(f % TAU)) continue;
        add(g, m, c, k, x + Math.sin(f) * rad, y + h / 2, z + Math.cos(f) * rad, 2 * (rad + t / 2) * Math.tan(PI / n) * (.985 - gap), h, t, 0, f, 0);
      }
    },
    // арка з клинів у площині xy, від лівої п'яти до правої
    archX: (m, c, k, x, y, z, rad, n, th, dep, id, a0 = 0) => {
      const step = (PI - 2 * a0) / n;
      for (let i = 0; i < n; i++) { const f = PI - a0 - (i + .5) * step; add('block', m, c, k, x + Math.cos(f) * rad, y + Math.sin(f) * rad, z, 2 * rad * Math.tan(step / 2) * 1.12, th, dep, 0, 0, f - PI / 2, { arch: id }); }
    },
    // двосхилий дах: n смуг на схил уздовж x
    gable: (m, c, k, x, y, z, w, d, rise, n, over = .12) => {
      const half = d / 2 + over, len = Math.hypot(half, rise), a = Math.atan2(rise, half), sw = w / n;
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) add('box', m, c, k, x + (i + .5 - n / 2) * sw, y + rise / 2, z + s * half / 2, sw * .97, .07, len, s * a, 0, 0);
    },
    jar: (c, x, y, z, r, k = 1) => add('jar', 'clay', c, k, x, y + r * .95, z, r * 2, r * 1.9, r * 2, 0, R() * 6, 0),
    barrel: (c, x, y, z, r, h) => add('barrel', 'wood', c, 0, x, y + h / 2, z, r * 2, h, r * 2, 0, R() * 6, 0),
    keg: (x, y, z, r = .17, h = .42) => add('keg', 'lamp', 0xff6a22, 0, x, y + h / 2, z, r * 2, h, r * 2, 0, 0, 0, { boom: 1 }), // іскристе барило
    // важок на ланцюгу: y верх ланцюга, n ланок
    weight: (x, y, z, n, d = .62, c = 0x4c5564) => { for (let i = 0; i < n; i++) add('box', 'metal', 0x8a94a4, 1, x, y - .09 - i * .17, z, .15, .18, .09, 0, i % 2 * PI / 2, 0, { tie: 1 }); add('ball', 'metal', c, 4, x, y - n * .17 - d / 2 + .02, z, d, d, d, 0, 0, 0, { tie: 1, heavy: 1 }); },
    // дошка, повернута на f навколо осі y й нахилена на a
    slope: (g, m, c, k, x, y, z, sx, sy, sz, f, a, extra) => { const s = Math.sin(f), q = Math.cos(f), S = Math.sin(a), C = Math.cos(a); add(g, m, c, k, x, y, z, sx, sy, sz, Math.atan2(S, q * C), Math.asin(s * C), Math.atan2(-s * S, q), extra); },
    flag: (c, x, y, z, w, h) => add('flag', 'cloth', c, 0, x + w / 2, y, z, w, h, .03)
  };
  return K;
}

const L = [];

/* 1. Дві зрубні вежі, частокіл і брама */
L[0] = K => {
  const T = [0x9a6a42, 0xb98552], D = [0x6a462e, 0x7c5436], S = [0x8d8676, 0xa59c8a], SH = [0x59483c, 0x6d5849];
  for (const s of [-1, 1]) {
    const x = s * 1.92, z = -1.5; K.sec(1);
    for (const [i, j] of [[-1, 1], [0, 1], [1, 1], [-1, -1], [0, -1], [1, -1]]) K.block(S, x + i * .52, .15, z + j * .55, .5, .3, .46);
    for (let r = 0; r < 6; r++) {
      const y = .41 + r * .22;
      for (const j of [-1, 1]) { K.logX(T, x, y, z + j * .56, 1.62, .22); K.logZ(T, x + j * .62, y + .11, z, 1.46, .22); }
    }
    for (const j of [-1, 1]) K.logX(T, x, 1.73, z + j * .56, 1.62, .22);
    for (let i = 0; i < 4; i++) K.box('wood', T, 1, x + (i - 1.5) * .46, 1.88, z, .44, .09, 1.7);
    for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, x + i * .68, 1.925, z + j * .66, .76, .14, 1);
    for (const j of [-1, 1]) K.logX(D, x, 2.2, z + j * .66, 1.4, .08, 1);
    for (const j of [-1, 1]) K.logX(D, x, 2.74, z + j * .66, 1.8, .13, 2);
    K.gable('wood', SH, 3, x, 2.76, z, 1.9, 1.5, .62, 4, .2);
    K.logX(D, x, 3.47, z, 2, .13, 2);
  }
  K.sec(0); K.post(D, -1.92, 3.53, -1.5, .66, .07, 0); K.flag(0xd8443a, -1.89, 4.02, -1.5, .58, .34);
  for (let i = 0; i < 9; i++) { if (i === 4 || i === 3 || i === 5) continue; const h = 1.5 + (i % 3) * .1; K.add('stake', 'wood', T, 2, (i - 4) * .245, h / 2, -.72, .235, h, .235); }
  K.sec(1); for (const s of [-1, 1]) K.post(D, s * .4, 0, -.95, 1.95, .2);
  for (let i = 0; i < 4; i++) K.box('wood', [0xa87446, 0xc38e58], 1, (i - 1.5) * .165, .72, -.74, .155, 1.42, .09);
  K.logX(D, 0, 2.03, -.95, 1.25, .17);
  K.box('wood', D, 0, 0, 1.78, -.8, .66, .26, .06);
  K.sec(0); for (const y of [.62, 1.12]) for (const s of [-1, 1]) K.logX(D, s * .74, y, -.56, .78, .1, 1);
  K.box('wood', T, 0, 1.18, .19, .1, .42, .38, .38, .4); K.box('wood', T, 0, 1.62, .17, .25, .36, .34, .36, -.2); K.box('wood', D, 0, 1.24, .53, .12, .32, .3, .3, .9);
  K.barrel(D, -1.25, 0, .12, .2, .48); K.barrel(T, -1.68, 0, .22, .2, .48); K.barrel(D, -1.45, 0, .55, .18, .42);
};

/* 2. Горно, сушарня з полицями, глиняна хата */
L[1] = K => {
  const B = [0xb5663f, 0xcf8052], C = [0xc98a5e, 0xdaa274], W = [0x8a5f3f, 0xa3754e], J = [0xc06a42, 0xe0a070], TH = [0xc9a35a, 0xdab870];
  // горно
  K.sec(1);
  [[11, .82], [11, .82], [11, .78], [10, .68], [8, .54], [6, .36]].forEach(([n, r], i) => K.ring('block', 'clay', B, 3, 0, i * .27, -1.75, n, r, .26, .28, i % 2 * .5, 0, i < 2 ? f => f < .3 || f > 5.98 : null));
  for (let i = 0; i < 3; i++) K.add('hex', 'clay', B, 3, 0, 1.75 + i * .24, -1.75, .52 - i * .05, .24, .52 - i * .05, 0, i, 0);
  // сушарня
  K.sec(1);
  for (const x of [-2.75, -1.95, -1.15]) for (const z of [-2.1, -1.05]) K.post(W, x, 0, z, 1.72, .13);
  for (const y of [.62, 1.2]) for (const z of [-1.86, -1.29]) K.box('wood', W, 1, -1.95, y, z, 1.76, .06, .52);
  for (const z of [-2.1, -1.05]) K.logX(W, -1.95, .55, z, 1.8, .08, 1);
  for (const z of [-2.1, -1.05]) K.logX(W, -1.95, 1.12, z, 1.8, .08, 1);
  for (let i = 0; i < 4; i++) K.jar(J, -2.55 + i * .4, .65, -1.25 - i % 2 * .4, .15 + i % 3 * .02);
  for (let i = 0; i < 4; i++) K.jar(J, -2.5 + i * .37, 1.23, -1.25 - i % 2 * .4, .14 + i % 2 * .03);
  for (const z of [-2.1, -1.05]) K.logX(W, -1.95, 1.78, z, 2.05, .13);
  K.gable('thatch', TH, 1, -1.95, 1.8, -1.575, 2.1, 1.05, .55, 5, .2);
  // хата
  K.sec(1);
  for (let r = 0; r < 5; r++) for (let j = 0; j < 4; j++) {
    const off = r % 2 * .1; if (r < 3 && j === 1) continue;
    K.block(C, 1.32 + j * .42 + off - .05, .15 + r * .29, -1.1, .41, .285, .34, 0, 3);
  }
  K.box('wood', W, 1, 1.75, .92, -1.0, .62, .09, .3);
  for (let r = 0; r < 5; r++) for (const s of [0, 1]) for (let j = 0; j < 2; j++) K.block(C, 1.22 + s * 1.38, .15 + r * .29, -1.49 - j * .43, .34, .285, .42, 0, 3);
  for (let r = 0; r < 5; r++) for (let j = 0; j < 4; j++) K.block(C, 1.28 + j * .42 + r % 2 * .06, .15 + r * .29, -2.28, .41, .285, .34, 0, 3);
  for (let i = 0; i < 3; i++) K.logX(W, 1.92, 1.51, -1.1 - i * .59, 1.95, .12);
  K.gable('clay', [0xb4543a, 0xc96a4a], 1, 1.92, 1.56, -1.69, 1.95, 1.25, .6, 5, .16);
  K.sec(0); for (let i = 0; i < 7; i++) K.jar(J, -1.2 + i * .42 + (i > 3 ? .1 : 0), 0, -.25 + Math.sin(i * 2) * .22, .16 + i % 3 * .035);
};

/* 3. Кам'яна брама з аркою, зубцями й прибудовами */
L[2] = K => {
  const S = [0x7f8a80, 0x9aa399], M = [0x6f8a5c, 0x86a06c], D = [0x626c68, 0x77827c];
  for (const s of [-1, 1]) {
    K.sec(1);
    for (let r = 0; r < 6; r++) for (let d = 0; d < 2; d++) for (let j = 0; j < 2; j++) {
      const w = r % 2 ? [.62, .42] : [.42, .62], x0 = .72, x = j ? x0 + w[0] + w[1] / 2 : x0 + w[0] / 2;
      K.block(r === 0 ? D : S, s * x, .17 + r * .335, -1.95 + d * .56, w[j] * .98, .33, .545);
    }
    // крила
    K.sec(1);
    for (let r = 0; r < 3; r++) for (let j = 0; j < 3 - (r > 1 ? 1 : 0); j++) K.block(r === 2 ? M : S, s * (2.04 + j * .5 + (r % 2 ? .06 : 0)), .17 + r * .335, -1.75, .48, .33, .5);
    K.sec(0); K.add('stone', 'stone', M, 4, s * 2.75, .22, -.95, .6, .5, .52, 0, 1, 0);
    K.post(D, s * 1.24, 0, -.95, 1.2, .1, 0); K.add('flag', 'cloth', 0x3f7d5a, 0, s * 1.24, .86, -.9, .42, .62, .03);
  }
  const id = K.arch(); K.archX('stone', D, 4, 0, 1.02, -1.67, .87, 9, .34, 1.02, id);
  for (let i = 0; i < 5; i++) K.block(S, (i - 2) * .68, 2.2, -1.67, .66, .3, 1.12);
  for (let i = 0; i < 7; i++) K.block(i % 2 ? M : S, (i - 3) * .5, 2.49, -1.28, .34, .28, .3);
  for (let i = 0; i < 5; i++) K.block(S, (i - 2) * .66, 2.49, -2.06, .4, .28, .3);
  K.block(D, 0, 2.5, -1.68, .9, .28, .42); K.block(M, 0, 2.76, -1.68, .56, .24, .38);
  for (let i = 0; i < 4; i++) K.add('stone', 'stone', D, 4, -.62 + i * .42, .14, -.3 + (i % 2) * .22, .36, .3, .34, 0, i, 0);
};

/* 4. Дерев'яний міст на кам'яних опорах із вежею */
L[3] = K => {
  const T = [0x8a6a4c, 0xa58260], D = [0x5e4938, 0x725a45], S = [0x7d8d94, 0x98a8ae], I = [0xb8dce6, 0xd8f0f4];
  const X = [-2.55, -.95, .95, 2.55];
  K.sec(0); for (const x of X) for (const z of [-2.05, -1.05]) { K.block(S, x, .16, z, .62, .32, .58); K.block(S, x, .47, z, .5, .3, .48); }
  for (const x of X) { for (const z of [-2.05, -1.05]) K.post(D, x, .62, z, .62, .19); K.logZ(D, x, 1.33, -1.55, 1.5, .18); K.add('log', 'wood', D, 1, x, .92, -1.55, .1, 1.05, .1, 1.05, 0, 0); }
  for (const z of [-2.05, -1.55, -1.05]) for (const [a, b] of [[-2.55, -.95], [-.95, .95], [.95, 2.55]]) K.logX(D, (a + b) / 2, 1.5, z, b - a - .02 + .2, .17);
  for (let i = 0; i < 17; i++) K.box('wood', T, 1, (i - 8) * .345, 1.625, -1.55, .325, .08, 1.42);
  for (const z of [-2.16, -.94]) {
    for (const x of [-2.6, -1.75, 1.75, 2.6]) K.post(D, x, 1.665, z, .48, .11, 1);
    for (const s of [-1, 1]) K.logX(T, s * 2.12, 2.18, z, 1.35, .1, 1);
  }
  // сторожова вежа посередині
  K.sec(1);
  for (const x of [-.72, .72]) for (const z of [-2.05, -1.05]) K.post(D, x, 1.665, z, 1.05, .16);
  for (const z of [-2.05, -1.05]) { K.logX(D, 0, 2.79, z, 1.75, .15); K.logX(T, 0, 2.0, z, 1.6, .1, 1); }
  for (const x of [-.72, .72]) K.logZ(D, x, 2.93, -1.55, 1.4, .14);
  K.gable('wood', [0x4f6470, 0x647a86], 3, 0, 2.89, -1.55, 1.95, 1.35, .6, 4, .2); K.logX(D, 0, 3.53, -1.55, 2.05, .12);
  for (const s of [-1, 1]) { K.add('lamp', 'lamp', 0xffc46a, 0, s * .5, 2.56, -.9, .2, .3, .2); }
  K.sec(0); for (let i = 0; i < 6; i++) K.add('stone', 'crystal', I, 1, (i - 2.5) * .78, .12, -.2 + (i % 3) * .2, .46, .24, .38, 0, i, 0);
  for (let i = 0; i < 3; i++) K.logX(T, 1.6, .1 + (i > 1 ? .18 : 0), -.35 + (i % 2) * .22 + (i > 1 ? .11 : 0), 1, .2);
};

/* 5. Обсерваторія з куполом і двома вежами */
L[4] = K => {
  const S = [0xd9a860, 0xeac285], B = [0xc48d4c, 0xd59f5c], W = [0xf0dab0, 0xf8e8c8], G = [0xd99a34, 0xf0b850];
  K.sec(1); for (let r = 0; r < 5; r++) K.ring('block', 'stone', r === 0 || r === 4 ? B : S, 4, 0, r * .3, -1.75, 12, 1.02, .295, .32, r % 2 * .5, 0, r < 3 ? f => f < .3 || f > 5.98 : null);
  K.ring('block', 'stone', W, 3, 0, 1.5, -1.75, 12, 1.02, .16, .42);
  [[11, .9], [9, .74], [7, .52]].forEach(([n, r], i) => K.ring('block', 'stone', W, 3, 0, 1.66 + i * .25, -1.75, n, r, .25, .3, i * .5));
  K.add('dome', 'metal', G, 3, 0, 2.54, -1.75, .92, .32, .92);
  K.add('log', 'metal', G, 2, 0, 2.86, -1.6, .2, .74, .2, .9, 0, 0);
  for (const s of [-1, 1]) {
    const x = s * 2.25, z = -1.35; K.sec(1);
    for (let r = 0; r < 7; r++) for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.block(r % 3 ? S : B, x + i * .24, .15 + r * .295, z + j * .24, .47, .29, .47);
    { K.block(W, x, 2.13, z, 1.1, .12, 1.1, 0, 3); K.add('dome', 'clay', [0x3f8f96, 0x57aab0], 3, x, 2.4, z, .9, .42, .9); K.add('cone', 'metal', G, 0, x, 2.78, z, .14, .36, .14); }
  }
  K.sec(0); for (let i = 0; i < 3; i++) K.block(W, 0, .08 + i * .16, -.3 - i * .24, 1.1 - i * .12, .16, .26 + 0, 0, 3);
  for (const s of [-1, 1]) { K.jar([0x3f8f96, 0xe0b070], s * 1.05, 0, -.15, .22); K.jar(G, s * 1.5, 0, .1, .17); }
};

/* 6. Хатки на палях, ліхтарі й місточки */
L[5] = K => {
  const W = [0x8a5644, 0xa66a50], D = [0x4d3a48, 0x5f4a56], R = [0xb8483e, 0xd06048], P = [0xe8d4b4, 0xf5e6cc], Y = 0xffb347;
  const house = (x, z, y, w, d, h, roof) => { K.sec(1);
    for (const i of [-1, 0, 1]) for (const j of [-1, 1]) K.post(D, x + i * w * .42, 0, z + j * d * .4, y, .15);
    for (const j of [-1, 1]) K.logX(D, x, y + .06, z + j * d * .4, w * 1.04, .13);
    for (let i = 0; i < 4; i++) K.box('wood', W, 1, x + (i - 1.5) * w * .27, y + .16, z, w * .26, .08, d * 1.12);
    for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, x + i * w * .42, y + .2, z + j * d * .38, h, .11, 2);
    for (const i of [-1, 0, 1]) if (i || h > .6) K.box('cloth', P, 1, x + i * w * .27, y + .2 + h / 2, z + d * .38, w * .24, h * .92, .05);
    for (const i of [-1, 1]) K.box('cloth', P, 1, x + i * w * .42, y + .2 + h / 2, z, .05, h * .92, d * .56);
    for (const j of [-1, 1]) K.logX(D, x, y + h + .26, z + j * d * .38, w * 1.12, .12);
    K.gable('clay', roof, 3, x, y + h + .3, z, w * 1.2, d * .8, .46, 4, .24);
    K.logX(D, x, y + h + .82, z, w * 1.3, .1, 2);
    for (const i of [-1, 1]) K.add('lamp', 'lamp', Y, 0, x + i * w * .48, y + h + .13, z + d * .5, .19, .26, .19);
  };
  house(-1.95, -1.6, .55, 1.45, 1.2, .72, R); house(.05, -2.0, 1.0, 1.5, 1.2, .8, R); house(2.05, -1.5, .5, 1.4, 1.15, .66, R);
  K.sec(0); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) K.box('wood', W, 1, s * (.95) + (i - 1) * .0, .74 + 0, -1.35 - i * .3 + .15, .62, .07, .27);
  for (const s of [-1, 1]) for (const z of [-1.2, -1.85]) K.post(D, s * .95, 0, z, .7, .13);
  for (const x of [-1.1, 0, 1.1]) { K.post(D, x, 0, -.45, 1.15, .1, 1); K.add('lamp', 'lamp', Y, 0, x, 1.32, -.45, .24, .32, .24); }
  K.barrel(W, -2.5, 0, -.35, .2, .46); K.barrel(D, 2.3, 0, -.3, .2, .46); K.box('wood', W, 0, 1.75, .17, -.2, .36, .34, .36, .5); K.barrel(W, -1.8, 0, -.2, .17, .4);
};

/* 7. Три сланцеві вежі з флюгерами та переходами */
L[6] = K => {
  const S = [0x6f7090, 0x8b8cab], D = [0x55567a, 0x65668a], P = [0xa9acc4, 0xc4c6da], G = [0xe2b04a, 0xf2c868], W = [0x5a4a52, 0x6c5a62];
  const tower = (x, z, rows, rad, n) => { K.sec(1);
    for (let r = 0; r < rows; r++) K.ring('block', 'stone', r % 4 === 0 ? D : S, 4, x, r * .33, z, n, rad * (1 - r * .012), .325, .32, r % 2 * .5);
    const y = rows * .33; K.ring('block', 'stone', P, 3, x, y, z, n, rad * 1.1, .15, .46, .5);
    K.add('cone', 'clay', [0x4a4a78, 0x5c5c8e], 3, x, y + .15 + .16, z, rad * 2.7, .32, rad * 2.7); K.add('cone', 'clay', [0x54548a, 0x6464a0], 3, x, y + .15 + .56, z, rad * 1.75, .72, rad * 1.75);
    K.post(W, x, y + .95, z, .55, .06, 0, 'metal');
    for (let i = 0; i < 3; i++) K.add('box', 'metal', G, 0, x, y + 1.32, z + .02, .54, .08, .05, 0, 0, i * PI / 3);
  };
  tower(-1.95, -1.5, 6, .52, 6); tower(0, -2.0, 8, .56, 6); tower(1.95, -1.4, 5, .52, 6);
  K.sec(0); for (const s of [-1, 1]) { for (const z of [-1.62, -1.92]) K.box('wood', W, 1, s * 1.0, 1.38, z, 1.3, .08, .28, s * .1); for (const z of [-1.77]) { K.post(D, s * 1.0, 0, z, 1.34, .2, 4, 'stone'); } }
  for (let j = 0; j < 6; j++) K.block(j % 2 ? P : S, (j - 2.5) * .62 + (j > 2 ? .15 : -.15), .17, -.55, .56, .34, .4);
  for (let j = 0; j < 4; j++) K.block(D, (j < 2 ? -1 : 1) * (j % 2 ? 1.05 : 1.65), .47, -.55, .5, .26, .36);
  for (const s of [-1, 1]) K.add('lamp', 'lamp', 0xbfd0ff, 0, s * .55, .5, -.55, .2, .3, .2);
};

/* 8. Кристали на шестигранних постаментах, кришталева арка */
L[7] = K => {
  const A = [0x9fa8ff, 0xc4b8ff], B = [0x7fd8e6, 0xa8f0f0], V = [0xb678e8, 0xd69cf6], S = [0x6a5c86, 0x82729c], P = [0xc8bcdc, 0xe0d6ee];
  const ped = (x, z, h, r, big, col) => { K.sec(1);
    for (let i = 0; i < h; i++) K.add('hex', 'stone', i % 2 ? P : S, 4, x, .16 + i * .32, z, r * (2 - i * .16), .32, r * (2 - i * .16));
    const y = h * .32, w = r * .62;
    K.add('crystal', 'crystal', col, 3, x, y + big * .48, z, w, big, w, 0, .3, 0);
    for (let i = 0; i < 3; i++) { const f = i / 3 * TAU + .5; K.add('crystal', 'crystal', col, 1, x + Math.sin(f) * r * .5, y + big * .24, z + Math.cos(f) * r * .5, w * .55, big * .52, w * .55, Math.cos(f) * .24, 0, -Math.sin(f) * .24); }
  };
  ped(-2.3, -1.2, 2, .46, 1.0, A); ped(2.3, -1.2, 2, .46, 1.05, B); ped(-1.45, -2.3, 4, .48, 1.2, V); ped(1.45, -2.3, 4, .48, 1.25, V); ped(0, -2.7, 5, .5, 1.5, A); K.sec(0);
  for (const s of [-1, 1]) for (let r = 0; r < 3; r++) K.add('hex', 'stone', r % 2 ? P : S, 4, s * 1.06, .15 + r * .3, -1.15, .62 - r * .04, .3, .62 - r * .04);
  const id = K.arch(); K.archX('crystal', B, 3, 0, .95, -1.15, 1.04, 11, .3, .36, id);
  for (let i = 0; i < 5; i++) { const f = PI * (.2 + i * .15); K.add('crystal', 'crystal', V, 1, Math.cos(f) * 1.32, .95 + Math.sin(f) * 1.36, -1.15, .17, .5, .17, 0, 0, f - PI / 2); }
  for (let i = 0; i < 9; i++) K.add('hex', 'stone', S, 4, (i - 4) * .62, .13, -.35 + (i % 2) * .28, .52, .26, .52);
  for (let i = 0; i < 9; i += 2) K.add('crystal', 'crystal', i % 4 ? A : B, 1, (i - 4) * .62, .48, -.35 + (i % 2) * .28, .22, .5, .22, 0, i, .1);
  for (let i = 0; i < 6; i++) { const x = [-2.85, -1.9, -.75, .75, 1.9, 2.85][i]; K.add('hex', 'stone', P, 4, x, .3, -1.85, .5, .6, .5); K.add('crystal', 'crystal', i % 2 ? V : B, 1, x, .93, -1.85, .24, .7, .24, 0, i, 0); }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) K.add('crystal', 'crystal', i % 2 ? A : V, 1, s * (1.7 + i * .3), .3, -.75 + (i % 2) * .2, .2, .6, .2, 0, i, s * -.12);
};

/* 9. Мідний водогін: кам'яні арки, жолоб, баки й колесо (задуманий у levels.gd, але недосяжний у 0.11) */
L[8] = K => {
  const S = [0x9a6a54, 0xb07e66], D = [0x7a5344, 0x8c6250], C = [0xc8703a, 0xe08a4c], V = [0x5fa08c, 0x78b8a2], W = [0x6a4a38, 0x7e5a45];
  const X = [-2.55, -.85, .85, 2.55];
  X.forEach((x, i) => { K.sec(1); for (let r = 0; r < 5; r++) for (const z of [-2.2, -1.75]) K.block(r === 0 ? D : S, x, .16 + r * .32, z, r === 0 ? .6 : .5, .315, .44);
    for (const z of [-2.2, -1.75]) { K.block(S, x, 1.76, z, .32, .315, .44); K.block(S, x, 2.0, z, .32, .16, .44); } });
  K.sec(0); for (let i = 0; i < 3; i++) { const id = K.arch(); K.archX('stone', D, 4, X[i] + .85, 1.24, -1.975, .7, 7, .26, .84, id, .28); }
  for (let i = 0; i < 9; i++) K.block(S, (i - 4) * .66, 2.18, -1.975, .64, .2, .96);
  for (let i = 0; i < 8; i++) { const x = (i - 3.5) * .73; K.box('metal', C, 3, x, 2.32, -1.975, .71, .07, .66); for (const z of [-2.31, -1.64]) K.box('metal', i % 3 ? C : V, 1, x, 2.47, z, .71, .24, .06); }
  for (const s of [-1, 1]) { // баки
    const x = s * 1.72; for (let i = 0; i < 2; i++) K.block(D, x + (i - .5) * .6, .12, -.75, .5, .24, .7);
    for (let i = 0; i < 3; i++) K.add('drum', 'metal', i === 1 ? V : C, 3, x, .42 + i * .36, -.75, .98, .35, .98); K.add('dome', 'metal', C, 3, x, 1.44, -.75, .96, .24, .96); K.add('log', 'metal', V, 1, x, 1.68, -.75, .16, .3, .16);
    for (let i = 0; i < 2; i++) K.add('log', 'metal', C, 1, x, .98, -1.4 - i * .0, .16, .55, .16, PI / 2, 0, 0);
  }
  for (const z of [-1.02, -.5]) for (const s of [-1, 1]) K.add('log', 'wood', W, 2, s * .3, .5, z, .13, 1.1, .13, 0, 0, s * .4);
  K.logZ(W, 0, 1.0, -.76, .85, .15); // колесо на осі
  for (let i = 0; i < 8; i++) { const f = i / 8 * TAU; K.add('box', 'wood', W, 1, Math.cos(f) * .33, 1.0 + Math.sin(f) * .33, -.76, .5, .08, .1, 0, 0, f, { tie: 1 }); }
  for (let i = 0; i < 10; i++) { const f = i / 10 * TAU; K.add('box', 'metal', C, 1, Math.cos(f) * .64, 1.0 + Math.sin(f) * .64, -.76, .12, .42, .3, 0, 0, f, { tie: 1 }); }
  for (let i = 0; i < 4; i++) K.barrel(W, [-2.75, -2.4, 2.45, 2.8][i], 0, [-.2, .12, .1, -.25][i], .18, .42);
};

/* 10. Обсерваторія світла на шестигранних терасах (задумана в levels.gd, але недосяжна у 0.11) */
L[9] = K => {
  const P = [0xe6e2ee, 0xf8f4fa], S = [0xb4b6d2, 0xc8cae2], G = [0xf0b84a, 0xffd06a], B = [0x7ee2ed, 0xb0f4f8], M = [0x8a90ba, 0x9ca2ca];
  for (let r = 0; r < 2; r++) K.ring('block', 'stone', r ? P : S, 4, 0, r * .3, -1.75, 13, 1.5 - r * .2, .295, .5, r * .5);
  K.sec(1); K.ring('block', 'stone', P, 4, 0, .0, -1.75, 8, .82, .6, .62); K.add('hex', 'stone', S, 4, 0, .3, -1.75, 1.1, .6, 1.1);
  for (let i = 0; i < 8; i++) { const f = (i + .5) / 8 * TAU, x = Math.sin(f) * 1.12, z = -1.75 + Math.cos(f) * 1.12; for (let r = 0; r < 3; r++) K.add('hex', 'stone', r === 1 ? S : P, 4, x, .8 + r * .4, z, .3, .4, .3); }
  K.ring('block', 'stone', P, 3, 0, 1.8, -1.75, 8, 1.12, .2, .46); K.ring('block', 'metal', G, 3, 0, 2.0, -1.75, 8, 1.02, .16, .4, .5);
  K.ring('block', 'stone', S, 3, 0, 2.16, -1.75, 8, .82, .24, .4); K.ring('block', 'stone', P, 3, 0, 2.4, -1.75, 6, .56, .22, .42, .5);
  K.add('dome', 'crystal', B, 3, 0, 2.84, -1.75, 1.3, .44, 1.3); K.add('crystal', 'crystal', G, 1, 0, 3.4, -1.75, .3, .8, .3);
  for (let i = 0; i < 3; i++) K.add('hex', 'crystal', B, 2, 0, .78 + i * .36, -1.75, .44, .36, .44);
  for (const s of [-1, 1]) {
    K.sec(1); for (let r = 0; r < 5; r++) K.add('hex', 'stone', r % 2 ? S : M, 4, s * 2.6, .17 + r * .34, -1.5, .62 - r * .03, .34, .62 - r * .03);
    K.block(P, s * 2.6, 1.78, -1.5, .78, .14, .78, 0, 3); K.add('crystal', 'crystal', B, 2, s * 2.6, 2.3, -1.5, .4, .95, .4);
    for (let i = 0; i < 3; i++) { const f = i / 3 * TAU + .5; K.add('box', 'metal', G, 1, s * 2.6 + Math.sin(f) * .3, 2.12, -1.5 + Math.cos(f) * .3, .08, .56, .08, Math.cos(f) * .25, 0, -Math.sin(f) * .25); }
  }
  K.sec(0); for (let i = 0; i < 4; i++) K.block(P, 0, .07 + i * .14, .35 - i * .22, 1.2 - i * .06, .14, .24, 0, 3);
  for (const s of [-1, 1]) { K.add('hex', 'stone', M, 4, s * 1.2, .2, .15, .42, .4, .42); K.add('lamp', 'lamp', 0xfff0b8, 0, s * 1.2, .58, .15, .24, .34, .24); }
};

/* 11. Вітряк, комора на палях, криниця й копиці */
L[10] = K => {
  const P = [0xefe2c8, 0xfbf2de], S = [0x8f8474, 0xa89c8a], T = [0x94643e, 0xb07c50], D = [0x5e4230, 0x72523c], TH = [0xc89a50, 0xdcb068], C = 0xf4ead4;
  const x = -1.05, z = -2.0; K.sec(1);
  for (let r = 0; r < 8; r++) K.ring('block', r < 2 ? 'stone' : 'clay', r < 2 ? S : P, r < 2 ? 4 : 3, x, r * .32, z, 9, .98 - r * .05, .315, .3, r % 2 * .5, 0, r > 0 && r < 3 ? f => f < .3 || f > 5.98 : null);
  K.ring('log', 'wood', D, 2, x, 2.56, z, 9, .6, .1, .3);
  K.add('cone', 'thatch', TH, 3, x, 2.66 + .2, z, 1.62, .4, 1.62); K.add('cone', 'thatch', TH, 3, x, 3.06 + .34, z, 1.05, .7, 1.05);
  K.logZ(D, x, 2.36, z + .78, 1.0, .16); const hz = z + 1.22; K.add('hex', 'wood', D, 2, x, 2.36, hz, .34, .16, .34, PI / 2, 0, 0, { tie: 1 });
  for (let i = 0; i < 4; i++) { const f = i * PI / 2 + .45, c = Math.cos(f), n = Math.sin(f); K.add('box', 'wood', T, 1, x + c * .82, 2.36 + n * .82, hz + .02, 1.4, .09, .08, 0, 0, f, { tie: 1 });
    for (const q of [.55, 1.0]) K.add('box', 'cloth', C, 0, x + c * (q + .05) - n * .2, 2.36 + n * (q + .05) + c * .2, hz + .02, .42, .32, .04, 0, 0, f, { tie: 1 }); }
  // комора
  const a = 1.75, b = -1.65; K.sec(1);
  for (const i of [-1, 0, 1]) for (const j of [-1, 1]) { K.block(S, a + i * .68, .1, b + j * .5, .34, .2, .34); K.post(D, a + i * .68, .2, b + j * .5, .42, .17); }
  for (const j of [-1, 1]) K.logX(D, a, .7, b + j * .5, 1.9, .16);
  for (let i = 0; i < 5; i++) K.box('wood', T, 1, a + (i - 2) * .37, .82, b, .36, .08, 1.4);
  for (let r = 0; r < 5; r++) { const y = .97 + r * .21; for (const j of [-1, 1]) K.logX(T, a, y, b + j * .56, 1.84, .21); for (const i of [-1, 1]) K.logZ(T, a + i * .74, y + .105, b, 1.3, .21); }
  for (const j of [-1, 1]) K.logX(D, a, 2.02, b + j * .56, 1.95, .21);
  K.gable('thatch', TH, 2, a, 2.12, b, 2.05, 1.25, .66, 5, .2); K.logX(D, a, 2.86, b, 2.1, .12);
  // криниця, копиці, мішки
  K.sec(0); K.ring('block', 'stone', S, 4, .35, 0, -.5, 7, .3, .34, .18); for (const s of [-1, 1]) K.post(D, .35 + s * .44, 0, -.5, 1.02, .1); K.logX(D, .35, 1.07, -.5, 1.05, .1); K.gable('wood', T, 1, .35, 1.1, -.5, 1.05, .5, .28, 2, .1);
  for (const [q, w, r] of [[-2.5, -.75, .8], [-1.75, -.3, .6], [2.5, -.25, .62]]) { K.add('drum', 'thatch', TH, 1, q, .2, w, r, .4, r); K.add('dome', 'thatch', TH, 1, q, .4 + r * .24, w, r, r * .48, r); }
  for (let i = 0; i < 3; i++) K.add('stone', 'cloth', [0xd8c49a, 0xe8d8b4], 0, 1.35 + i * .36, .15, -.35 + i % 2 * .2, .34, .32, .3, 0, i, 0);
};

/* 12. Маяк, дім доглядача, причал */
L[11] = K => {
  const W = [0xf2efe6, 0xfffdf6], V = [0xc23a34, 0xd44e42], S = [0x5f6a78, 0x788494], D = [0x4a3e3c, 0x5c4e4a], T = [0x7c6450, 0x967c64], G = [0x3f7f78, 0x549a90], Y = 0xffd070;
  const x = .95, z = -1.95;
  K.sec(1); for (let r = 0; r < 2; r++) K.ring('block', 'stone', S, 4, x, r * .28, z, 10, 1.05 - r * .1, .275, .46, r * .5); K.add('hex', 'stone', S, 4, x, .28, z, 1.05, .56, 1.05);
  for (let r = 0; r < 9; r++) K.ring('block', 'clay', (r >> 1) % 2 ? V : W, 3, x, .56 + r * .29, z, 8, .76 - r * .032, .285, .28, r % 2 * .5);
  K.ring('block', 'stone', S, 3, x, 3.17, z, 8, .62, .12, .5); K.add('hex', 'stone', S, 3, x, 3.23, z, .62, .12, .62);
  for (let i = 0; i < 6; i++) { const f = (i + .5) / 6 * TAU; K.add('log', 'metal', D, 1, x + Math.sin(f) * .42, 3.29 + .3, z + Math.cos(f) * .42, .07, .6, .07); }
  K.add('lamp', 'lamp', Y, 0, x, 3.29 + .24, z, .42, .48, .42); K.add('hex', 'metal', D, 2, x, 3.93, z, .96, .08, .96); K.add('dome', 'metal', V, 3, x, 4.13, z, .9, .32, .9); K.add('cone', 'metal', Y, 0, x, 4.4, z, .1, .24, .1);
  // дім доглядача
  K.sec(1); const a = -1.85, b = -1.6;
  for (let r = 0; r < 4; r++) for (const j of [-1, 1]) for (let i = 0; i < 4; i++) { if (j > 0 && i === 2 && r < 3) continue; K.block(r ? W : S, a + (i - 1.5) * .44 + (r % 2 ? .04 : -.04), .15 + r * .29, b + j * .52, .43, .285, .3, 0, 3); }
  for (let r = 0; r < 4; r++) for (const i of [-1, 1]) K.block(r ? W : S, a + i * .78, .15 + r * .29, b, .28, .285, .72, 0, 3);
  for (const j of [-1, 0, 1]) K.logX(D, a, 1.22, b + j * .52, 2.05, .13);
  K.gable('clay', G, 2, a, 1.28, b, 2.05, 1.3, .66, 5, .16); K.logX(D, a, 2.0, b, 2.1, .11); K.block(S, a - .5, 1.95, b - .3, .3, .6, .3, 0, 3);
  // причал
  K.sec(0); for (const q of [-2.75, -1.75, -.75]) for (const w of [-.55, .1]) K.post(D, q, 0, w, .5, .16);
  for (const w of [-.55, .1]) K.logX(D, -1.75, .57, w, 2.3, .13); for (let i = 0; i < 7; i++) K.box('wood', T, 1, -2.7 + i * .32, .67, -.22, .3, .07, .95);
  K.box('wood', T, 0, -2.4, .88, -.3, .36, .34, .36, .3); K.barrel(T, -1.2, .71, -.3, .17, .4); K.post(D, -.72, .71, -.55, .7, .08, 1); K.add('lamp', 'lamp', Y, 0, -.72, 1.56, -.55, .22, .3, .22);
  for (let i = 0; i < 7; i++) K.add('stone', 'stone', S, 4, .15 + i * .44, .2, -.35 + i % 2 * .35, .55, .42, .46, 0, i * 1.3, 0);
};

/* 13. Горно з жаром, димарі, кран із казаном */
L[12] = K => {
  const S = [0x8e8a98, 0xaaa6b4], B = [0xa85c44, 0xc4745a], M = [0xa8b4c4, 0xc4d0dc], C = [0xd07c44, 0xe89a5c], H = 0xff7a22, W = [0x8a6650, 0xa27a60];
  K.sec(1); // горно: сходами вгору, у пащі жар
  for (let r = 0; r < 5; r++) { const n = 4 - (r > 2 ? 1 : 0), w = .5; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const q = (i - (n - 1) / 2) * w; if (r < 2 && j && Math.abs(q) < .3) { if (!r) K.add('stone', 'lamp', H, 0, q, .2, -1.62, .42, .4, .4, 0, i, 0); continue; } K.block(r % 2 ? S : B, q, .17 + r * .33, -2.25 + j * .5, w - .01, .325, .49); } }
  K.add('drum', 'metal', C, 3, 0, 1.66 + .24, -2.0, 1.1, .48, 1.1); K.add('dome', 'lamp', H, 0, 0, 2.2, -2.0, .86, .12, .86);
  for (const s of [-1, 1]) { K.sec(1); for (let r = 0; r < 9; r++) K.ring('block', 'clay', r % 3 ? B : S, 3, s * 1.75, r * .31, -2.25, 6, .44 - r * .012, .305, .26, r % 2 * .5); K.ring('block', 'stone', S, 3, s * 1.75, 2.79, -2.25, 6, .42, .2, .4); K.add('stone', 'lamp', H, 0, s * 1.75, 2.9, -2.25, .36, .3, .36, 0, s, 0); }
  // кран
  K.sec(1); for (const s of [-1, 1]) { K.block(S, s * 2.55, .14, -1.05, .6, .28, .6); for (const j of [-1, 1]) K.add('log', 'metal', M, 2, s * 2.55 + j * .14, .28 + .7, -1.05, .15, 1.4, .15); K.box('metal', M, 3, s * 2.55, 1.74, -1.05, .6, .12, .5); K.add('log', 'metal', M, 2, s * 2.55, 1.8 + .4, -1.05, .2, .8, .2); }
  for (let i = 0; i < 3; i++) K.box('metal', i % 2 ? C : M, 3, (i - 1) * 1.86, 2.68, -1.05, 1.84, .16, .3).tie = 1;
  for (let i = 0; i < 3; i++) K.add('box', 'metal', M, 1, 0, 2.5 - i * .22, -1.05, .1, .2, .1, 0, i * .8, 0, { tie: 1 }); K.add('drum', 'metal', C, 2, 0, 1.76, -1.05, .7, .44, .7, 0, 0, 0, { tie: 1, heavy: 1 }); K.add('dome', 'lamp', H, 0, 0, 2.0, -1.05, .5, .08, .5, 0, 0, 0, { tie: 1 });
  K.sec(0); // двір кузні
  K.block(S, 1.1, .16, -.35, .5, .32, .4); K.box('metal', M, 3, 1.1, .44, -.35, .78, .22, .3); for (let i = 0; i < 3; i++) K.logX(W, -1.25, .1 + (i > 1 ? .18 : 0), -.5 + i % 2 * .22 + (i > 1 ? .11 : 0), 1, .2);
  for (let i = 0; i < 5; i++) K.box('metal', C, 2, -2.35 + (i % 3) * .1, .07 + i * .13, -.35, .6, .12, .3, i * .2); for (const s of [-1, 1]) { K.post(W, s * .55, 0, -.1, .7, .11, 1); K.add('lamp', 'lamp', H, 0, s * .55, .87, -.1, .26, .34, .26); } K.post(M, 2.2, 0, -.3, .6, .34, 2, 'metal');
};

/* 14. Триярусна пагода, брама-торії, кам'яні ліхтарі */
L[13] = K => {
  const V = [0xb8342c, 0xcc483a], W = [0xf2e6d2, 0xfff6e6], R = [0x2f6a68, 0x40827e], S = [0x8a8890, 0xa4a2aa], D = [0x4c3230, 0x5e403c], G = [0xe0a83c, 0xf0c058], Y = 0xffcf78;
  const tier = (x, z, y, w, d, h, n) => { // стовпи, стіни, балки, дах; повертає рівень верху
    for (let i = 0; i < n; i++) for (const j of [-1, 1]) K.post(V, x + (i / (n - 1) - .5) * w, y, z + j * d / 2, h, .13);
    for (let i = 0; i < n - 1; i++) { const q = x + ((i + .5) / (n - 1) - .5) * w, k = w / (n - 1) - .15; K.box('cloth', W, 1, q, y + h * .45, z - d / 2, k, h * .9, .05); if (n % 2 || i !== (n - 2) / 2) K.box('cloth', W, 1, q, y + h * .45, z + d / 2, k, h * .9, .05); }
    for (const j of [-1, 1]) K.logX(D, x, y + h + .06, z + j * d / 2, w * 1.16, .12);
    const rise = .34, Y0 = y + h + .1, g0 = K.list.length; K.gable('clay', R, 2, x, Y0, z, w * 1.34, d, rise, 4, .34); for (let i = g0; i < K.list.length; i++) K.list[i].tie = 1; for (const s of [-1, 1]) K.box('wood', G, 0, x, Y0 - .06, z + s * (d / 2 + .31), w * 1.4, .05, .07).tie = 1;
    K.logX(G, x, Y0 + rise + .06, z, w * 1.42, .1, 2); return Y0 + rise + .11;
  };
  K.sec(0); for (let i = 0; i < 5; i++) for (const j of [0, 1]) K.block(S, (i - 2) * .62, .12, -2.45 + j * .75, .61, .24, .74); K.block(S, 0, .07, -1.14, 1, .14, .3);
  K.sec(1); let y = tier(0, -2.07, .24, 1.9, 1.05, .74, 4); K.box('wood', D, 3, 0, y + .05, -2.07, 1.6, .1, 1.0);
  y = tier(0, -2.07, y + .1, 1.35, .8, .6, 4); K.box('wood', D, 3, 0, y + .05, -2.07, 1.1, .1, .74);
  y = tier(0, -2.07, y + .1, .85, .58, .5, 2); K.add('cone', 'metal', G, 1, 0, y + .28, -2.07, .2, .56, .2);
  for (const s of [-1, 1]) { K.sec(1); K.block(S, s * 2.4, .1, -1.75, 1.15, .2, 1.1); const q = tier(s * 2.4, -1.75, .2, .84, .74, .72, 2); K.add('dome', 'metal', G, 0, s * 2.4, q + .08, -1.75, .2, .18, .2); }
  // торії
  K.sec(1); for (const s of [-1, 1]) { K.block(S, s * .85, .09, -.5, .34, .18, .34); K.post(V, s * .85, .18, -.5, 1.42, .17, 3); } K.logX(V, 0, 1.3, -.5, 2.0, .1); K.box('wood', V, 3, 0, 1.68, -.5, 2.35, .15, .2); K.box('wood', D, 2, 0, 1.8, -.5, 2.6, .09, .3); K.box('wood', G, 0, 0, 1.49, -.5, .2, .24, .12);
  K.sec(0); for (const s of [-1, 1]) for (const [q, w] of [[1.55, -.3], [2.55, -.55]]) { K.add('hex', 'stone', S, 4, s * q, .1, w, .36, .2, .36); K.post(S, s * q, .2, w, .4, .16, 3, 'stone'); K.add('lamp', 'lamp', Y, 0, s * q, .78, w, .28, .36, .28); K.add('cone', 'stone', S, 2, s * q, 1.03, w, .46, .16, .46); }
};

/* 15. Годинникова вежа з дзвоном і великі шестерні */
L[14] = K => {
  const S = [0x6c7290, 0x868cac], P = [0xc4c6da, 0xdcdef0], M = [0x9a8a72, 0xb4a284], G = [0xd89c34, 0xf0b84c], R = [0x38406e, 0x4a5286], D = [0x3e3a50, 0x504a64], Y = 0xffdc90, B = [0x8ad8ec, 0xb4ecf8];
  const z = -2.05; K.sec(1);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { if (i === 1 && j === 1) continue; if (i === 1 && j === 2 && r < 3) continue; const c = i !== 1 && j !== 1; K.block(r === 0 || (r % 2 && c) ? P : S, (i - 1) * .5, .165 + r * .33, z + (j - 1) * .5, .49, .325, .49); }
  K.block(P, 0, 2.04, z, 1.75, .12, 1.7, 0, 3);
  for (const i of [-1, 1]) for (const j of [-1, 1]) for (let r = 0; r < 3; r++) K.block(r % 2 ? S : P, i * .6, 2.1 + .165 + r * .33, z + j * .56, .36, .325, .36); // ярус із циферблатом
  K.add('drum', 'metal', G, 3, 0, 2.62, z + .58, 1.02, .2, 1.02, PI / 2, 0, 0, { tie: 1 }); K.add('drum', 'clay', [0xfff6e0, 0xfff6e0], 1, 0, 2.62, z + .7, .84, .06, .84, PI / 2, 0, 0, { tie: 1 });
  K.add('box', 'metal', D, 0, .0, 2.62 + .14, z + .75, .06, .34, .03, 0, 0, 0, { tie: 1 }); K.add('box', 'metal', D, 0, .09, 2.62 - .04, z + .75, .05, .24, .03, 0, 0, 1.15, { tie: 1 });
  K.block(P, 0, 3.15, z, 1.72, .12, 1.6, 0, 3); for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, i * .55, 3.21, z + j * .5, .55, .13); for (const j of [-1, 1]) K.logX(D, 0, 3.82, z + j * .5, 1.4, .12);
  K.logZ(D, 0, 3.94, z, 1.3, .12); K.add('log', 'metal', D, 1, 0, 3.8, z, .07, .2, .07, 0, 0, 0, { tie: 1 }); K.add('dome', 'metal', G, 2, 0, 3.55, z, .5, .4, .5, 0, 0, 0, { tie: 1 });
  K.gable('clay', R, 3, 0, 3.96, z, 1.5, 1.1, .52, 4, .16); K.list.slice(-8).forEach(p => { p.tie = 1; }); K.add('cone', 'metal', G, 0, 0, 4.64, z, .12, .36, .12);
  // шестерні на стояках
  const gear = (x, y, w, r, n, c, a) => { for (const j of [-1, 1]) { K.block(S, x, .1, w + j * .36, .5, .2, .24); K.post(D, x, .2, w + j * .36, y - .27, .15, 2, 'metal'); } K.logZ(M, x, y, w, 1.0, .16, 2, 'metal'); K.add('drum', 'metal', c, 3, x, y, w, r * 2, .22, r * 2, PI / 2, 0, 0, { tie: 1 }); for (let i = 0; i < n; i++) { const f = i / n * TAU + a; K.add('box', 'metal', c, 1, x + Math.cos(f) * (r + .07), y + Math.sin(f) * (r + .07), w, .2, .17, .2, 0, 0, f, { tie: 1 }); } };
  K.sec(0); gear(-1.95, 1.08, -1.35, .64, 12, G, 0); gear(1.95, 1.08, -1.35, .64, 12, M, .13); gear(-.98, .55, -.75, .3, 8, M, .2); gear(.98, .55, -.75, .3, 8, G, 0);
  for (const s of [-1, 1]) { K.sec(1); for (let r = 0; r < 6; r++) K.add('hex', 'stone', r % 2 ? S : P, 4, s * 2.65, .16 + r * .32, -2.5, .66 - r * .03, .32, .66 - r * .03); K.add('crystal', 'crystal', B, 2, s * 2.65, 2.4, -2.5, .42, 1, .42); }
  K.sec(0); for (let i = 0; i < 7; i++) K.block(i % 2 ? P : S, (i - 3) * .72, .13, -.1 + (i % 2) * .1, .68, .26, .36); for (const s of [-1, 1]) { K.add('lamp', 'lamp', Y, 0, s * 1.44, .26 + .17, -.1, .24, .34, .24); }
};

/* 16. Крижані вежі, арка з важком над склепінням, сніговики */
L[15] = K => {
  const I = [0x9fdcf0, 0xc4f0fa], J = [0x6fb8e0, 0x8fd0ee], W = [0xe8f4fa, 0xffffff], S = [0x8aa0b8, 0xa4b8cc], P = [0xd8b4f0, 0xecd0fa], D = [0x6a5a68, 0x7c6a78];
  for (const s of [-1, 1]) { const x = s * 2.15, z = -1.95; K.sec(1); for (let r = 0; r < 7; r++) K.ring('block', r % 3 ? 'crystal' : 'stone', r % 3 ? (r % 2 ? I : J) : W, r % 3 ? 3 : 4, x, r * .33, z, 7, .52 - r * .012, .325, .3, r % 2 * .5); K.ring('block', 'stone', W, 3, x, 2.31, z, 7, .56, .14, .44, .5); K.add('cone', 'crystal', P, 3, x, 2.45 + .5, z, 1.3, 1, 1.3); K.add('crystal', 'crystal', I, 0, x, 3.16, z, .16, .5, .16); }
  for (const s of [-1, 1]) { K.sec(1); for (let r = 0; r < 9; r++) for (const j of [-1, 1]) K.block(r % 2 ? J : I, s * .98, .165 + r * .33, -1.75 + j * .27, .46 - r % 2 * .04, .325, .52, 0, 3).m = r % 4 ? 'crystal' : 'stone'; }
  K.sec(0); for (const j of [-1, 1]) K.box('stone', W, 3, 0, 3.07, -1.75 + j * .27, 2.5, .2, .5); for (const s of [-1, 0, 1]) K.add('crystal', 'crystal', P, 1, s * .8, 3.17 + .32, -1.75, .26, .7, .26);
  K.weight(0, 2.97, -1.62, 4, .7, 0x5a6c86);
  K.sec(1); for (let r = 0; r < 3; r++) K.ring('block', 'crystal', r % 2 ? I : J, 3, 0, r * .28, -1.75, 8, .6 - r * .1, .275, .24, r % 2 * .5, 0, r < 2 ? f => f < .3 || f > 5.98 : null); K.add('dome', 'crystal', P, 3, 0, .96, -1.75, .95, .26, .95);
  K.sec(0); for (const s of [-1, 1]) { const x = s * 1.25, z = -.25; K.add('ball', 'clay', W, 1, x, .24, z, .52, .5, .52); K.add('ball', 'clay', W, 1, x, .62, z, .38, .38, .38); K.add('ball', 'clay', W, 0, x, .9, z, .27, .27, .27); K.add('drum', 'wood', D, 0, x, 1.09, z, .24, .16, .24); }
  for (let i = 0; i < 7; i++) { if (i === 3) continue; const q = (i - 3) * .82; if (Math.abs(Math.abs(q) - 1.25) < .5 && Math.abs(q) > 1) continue; K.add('hex', 'stone', S, 4, q, .14, -.55, .46, .28, .46); K.add('crystal', 'crystal', i % 2 ? I : P, 1, q, .6, -.55, .26, .7, .26, 0, i, 0); }
};

/* 17. Шатро, карусель і силомір із важком */
L[16] = K => {
  const V = [0xd8383c, 0xe64c48], W = [0xfff2dc, 0xfffaf0], B = [0x2f6fc0, 0x4488d8], Y = [0xf0b430, 0xfac850], D = [0x6a4636, 0x7e5644], G = [0x38a078, 0x50b890], L0 = 0xffd070;
  const n = 10, z = -1.95, r = 1.42, h = 1.25; K.sec(0); K.post(D, 0, 0, z, 3.0, .17); K.sec(1);
  for (let i = 0; i < n; i++) { const f = (i + .5) / n * TAU, x = Math.sin(f) * r, w = z + Math.cos(f) * r; if (w < -3.25) continue; K.post(i % 2 ? V : Y, x, 0, w, h, .12); }
  for (let i = 0; i < n; i++) { const f = i / n * TAU, x = Math.sin(f) * r * .96, w = z + Math.cos(f) * r * .96; if (i !== 0 && w > -3.1) K.add('box', 'cloth', i % 2 ? W : V, 1, x, h * .48, w, .74, h * .92, .05, 0, f, 0);
    const y0 = h + .02, y1 = 2.62, r0 = r + .16, r1 = .1, len = Math.hypot(r0 - r1, y1 - y0), a = Math.atan2(y1 - y0, r0 - r1), m = (r0 + r1) / 2; for (const [q, sw] of [[.25, .9], [.75, .42]]) { const rr = r0 + (r1 - r0) * q, yy = y0 + (y1 - y0) * q; K.slope('box', 'cloth', i % 2 ? V : W, 1, Math.sin(f) * rr, yy, z + Math.cos(f) * rr, sw, .05, len * .51, f, a, { tie: 1 }); } }
  K.add('ball', 'metal', Y, 0, 0, 3.1, z, .24, .24, .24); K.flag(V[0], .03, 3.34, z, .5, .28); K.post(D, 0, 3.18, z, .34, .05, 0);
  // карусель
  const a = -2.35, b = -.9; K.sec(1); K.add('drum', 'wood', B, 3, a, .1, b, 1.35, .2, 1.35); K.post(Y, a, .2, b, 1.15, .16); for (let i = 0; i < 5; i++) { const f = i / 5 * TAU + .3, x = a + Math.sin(f) * .5, w = b + Math.cos(f) * .5; K.post(W, x, .2, w, 1.15, .06, 1, 'metal'); K.add('ball', 'clay', [V, B, G, Y, W][i], 0, x, .68, w, .27, .22, .34, 0, f + 1.57, 0); } K.add('drum', 'wood', V, 2, a, 1.41, b, 1.4, .12, 1.4); K.add('cone', 'cloth', Y, 2, a, 1.72, b, 1.36, .5, 1.36); K.add('ball', 'metal', V, 0, a, 2.0, b, .16, .16, .16);
  // силомір
  const c = 2.25, d = -1.05; K.sec(1); for (const s of [-1, 1]) { K.block([0x8a8690, 0xa09ca8], c + s * .52, .1, d, .34, .2, .5); for (let i = 0; i < 2; i++) K.post(i ? V : W, c + s * .52, .2 + i * 1.15, d, 1.15, .15); } K.sec(0); K.logX(D, c, 2.57, d, 1.4, .17); K.add('lamp', 'lamp', L0, 0, c - .52, 2.8, d, .2, .3, .2); K.add('lamp', 'lamp', L0, 0, c + .52, 2.8, d, .2, .3, .2);
  K.weight(c, 2.49, d, 4, .58); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) K.box('wood', [V, W, B, Y][(i + j) % 4], 1, c + (i < 3 ? (j - .5) * .4 : 0), .18 + i * .36, d, .38, .35, .4, 0);
  K.sec(0); for (let i = 0; i < 6; i++) K.add('ball', 'clay', [V, Y, B, G, W, V][i], 0, -.95 + i * .38, .16, -.1 + i % 2 * .2, .32, .32, .32); for (const s of [-1, 1]) { K.post(D, s * 1.35, 0, .1, .9, .09, 1); K.add('lamp', 'lamp', L0, 0, s * 1.35, 1.07, .1, .24, .32, .24); }
};

/* 18. Крива вежа на палях, казан під важком, гриби */
L[17] = K => {
  const T = [0x6a5a40, 0x80704e], D = [0x40382e, 0x504638], S = [0x5c6a58, 0x74826c], M = [0xa03c5c, 0xb8506c], C = [0xe0d8b8, 0xf0e8cc], I = [0x4a5058, 0x5e6670], G = 0x8cf060, V = 0xc070ff, R = [0x4a4468, 0x5c5680];
  let x = -1.35; const z = -1.9; K.sec(1); for (const i of [-1, 0, 1]) for (const j of [-1, 1]) for (let r = 0; r < 3; r++) K.block(S, x + i * .52, .135 + r * .267, z + j * .46, .42 - r * .03, .265, .42 - r * .03); for (const j of [-1, 1]) K.logX(D, x, .87, z + j * .48, 1.6, .15); for (let i = 0; i < 4; i++) K.box('wood', T, 1, x + (i - 1.5) * .4, .98, z, .39, .08, 1.35);
  for (let r = 0; r < 9; r++) { const q = x + r * .045, y = 1.13 + r * .22; for (const j of [-1, 1]) K.logX(r % 2 ? T : D, q, y, z + j * .44, 1.3, .22); for (const i of [-1, 1]) K.logZ(r % 2 ? D : T, q + i * .5, y + .02, z, .72, .2); }
  const q = x + .4, y = 3.0; for (const j of [-1, 1]) K.logX(D, q, y + .11, z + j * .44, 1.45, .2); K.box('wood', T, 2, q, y + .25, z, 1.5, .08, 1.2); K.add('cone', 'thatch', R, 3, q, y + .29 + .24, z, 1.7, .48, 1.5); K.add('cone', 'thatch', R, 3, q + .05, y + .77 + .34, z, 1.0, .68, .9); K.add('lamp', 'lamp', G, 0, x + .72, 1.33, z + .56, .2, .3, .2).tie = 1;
  // казан
  const a = 1.5, b = -1.55; K.sec(1); for (const s of [-1, 1]) { for (const j of [-1, 1]) K.post(D, a + s * .98, 0, b + j * .3, 2.5, .16); K.logZ(D, a + s * .98, 2.57, b, .9, .15); } K.sec(0); K.logX(T, a, 2.72, b, 2.4, .19); K.weight(a, 2.63, b, 3, .6, 0x5a5048);
  for (let i = 0; i < 5; i++) { const f = i / 5 * TAU; K.add('stone', 'stone', S, 4, a + Math.sin(f) * .42, .15, b + Math.cos(f) * .42, .34, .3, .34, 0, i, 0); } K.add('drum', 'metal', I, 3, a, .5, b, 1.1, .44, 1.1); K.add('drum', 'metal', I, 3, a, .84, b, 1.24, .24, 1.24); K.add('dome', 'lamp', G, 0, a, 1.01, b, 1.0, .12, 1.0);
  // полиця із зіллям
  K.sec(0); for (const s of [-1, 1]) K.post(D, .1 + s * .5, 0, -.75, 1.05, .1, 1); for (const h of [.42, .92]) { K.box('wood', T, 1, .1, h, -.75, 1.2, .06, .36); for (let i = 0; i < 3; i++) K.add('jar', i % 2 ? 'lamp' : 'clay', [V, [0x3f8f96, 0x57aab0], G, [0xd06048, 0xe07a5c]][(i * 2 + (h > .5 ? 1 : 0)) % 4], 0, .1 + (i - 1) * .36, h + .18, -.75, .24, .3, .24); }
  // гриби
  for (const [u, w, k, c] of [[-2.6, -.6, 1, M], [-2.1, -.05, .7, [0xe09a3c, 0xf0b454]], [2.65, -.45, .95, M], [1.25, -.1, .65, [0x6a58b0, 0x8070c8]], [-.85, -.25, .55, M]]) { K.post(C, u, 0, w, .62 * k, .24 * k, 2, 'clay'); K.add('dome', 'clay', c, 2, u, (.62 + .17) * k, w, .86 * k, .36 * k, .86 * k); }
};

/* 19. Дирижабль між двома щоглами, склад під ним */
L[18] = K => {
  const M = [0x9aa8b8, 0xb8c4d0], D = [0x4e5a68, 0x606e7e], C = [0xe8643c, 0xf47c50], W = [0xfff0d8, 0xfff8ea], T = [0x9a6c44, 0xb48458], S = [0xc8bca8, 0xdcd2c0], G = [0xe0a83c, 0xf0c058], R = [0x2f7f8a, 0x449aa4];
  const z = -1.95, Y0 = 3.32;
  for (const s of [-1, 1]) { const x = s * 2.1; K.sec(1); K.block(S, x, .12, z, 1.1, .24, 1.1); for (let f = 0; f < 3; f++) { const y = .24 + f * .92; for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, x + i * .36, y, z + j * .36, .84, .12, 2, 'metal'); K.box('metal', M, 3, x, y + .88, z, .98, .08, .98); for (const j of [-1, 1]) K.add('log', 'metal', M, 1, x, y + .42, z + j * .4, .07, 1.05, .07, 0, 0, (f % 2 ? 1 : -1) * .75); } K.add('cone', 'metal', C, 2, x, 3.0 + .16, z, .5, .32, .5); K.add('lamp', 'lamp', 0xffe0a0, 0, x - s * .3, 3.1, z + .42, .17, .24, .17); }
  // оболонка: барабани вздовж x, тримаються один за одного
  const P = [[-1.72, .5, .5], [-1.22, .84, .5], [-.62, 1.08, .7], [.08, 1.14, .7], [.73, 1.02, .6], [1.26, .78, .46], [1.7, .46, .42]]; K.sec(0);
  P.forEach(([x, d, l], i) => K.add('drum', 'cloth', i % 2 ? W : C, 2, x, Y0, z, d, l, d, 0, 0, PI / 2, i === 3 ? { tie: 1, heavy: 1 } : { tie: 1 }));
  K.add('box', 'cloth', R, 1, 1.72, Y0 + .42, z, .42, .46, .06, 0, 0, 0, { tie: 1 }); K.add('box', 'cloth', R, 1, 1.72, Y0, z + .34, .42, .06, .4, 0, 0, 0, { tie: 1 });
  for (const s of [-1, 1]) K.add('log', 'metal', D, 1, s * .42 + .05, Y0 - .68, z, .06, .4, .06, 0, 0, 0, { tie: 1 }); K.add('box', 'wood', T, 2, .05, Y0 - 1.0, z, 1.25, .3, .46, 0, 0, 0, { tie: 1 }); K.add('ball', 'metal', G, 0, -.68, Y0 - 1.0, z, .2, .2, .2, 0, 0, 0, { tie: 1 });
  // склад
  K.sec(1); for (let r = 0; r < 4; r++) for (const j of [-1, 1]) for (let i = 0; i < 5; i++) { if (j > 0 && i === 2 && r < 3) continue; K.block(r % 2 ? S : W, (i - 2) * .5 + (r % 2 ? .04 : -.04), .15 + r * .29, z + .1 + j * .62, .49, .285, .3, 0, 3); } for (let r = 0; r < 4; r++) for (const i of [-1, 1]) for (const j of [-1, 1]) K.block(r % 2 ? W : S, i * 1.1, .15 + r * .29, z + .1 + j * .23, .28, .285, .46, 0, 3);
  for (const j of [-1, 0, 1]) K.logX(T, 0, 1.22, z + .1 + j * .6, 2.5, .12); K.gable('metal', R, 3, 0, 1.28, z + .1, 2.45, 1.45, .46, 5, .14);
  // вантаж
  K.sec(0); for (let i = 0; i < 9; i++) K.box('wood', i % 2 ? T : G, 1, -2.35 + i % 3 * .46 + (i > 5 ? .23 : 0), .2 + (i / 3 | 0) * .39, -.25, .42, .38, .42, i * .15 % .2); for (let i = 0; i < 3; i++) K.box('wood', T, 1, 1.65 + i * .5, .17, -.3, .42, .34, .4, i * .3); K.add('drum', 'metal', M, 2, .5, .22, -.2, .46, .44, .46); K.post(D, 0, 0, -.2, 1.1, .08, 1, 'metal'); K.flag(C[0], .03, .92, -.2, .5, .3);
};

/* 20. Місячна база: ракета біля вежі, куполи, сонячні крила */
L[19] = K => {
  const W = [0xe8ecf2, 0xfafcff], M = [0x9aa4b4, 0xb4bece], D = [0x464e60, 0x586074], V = [0xe0483c, 0xee6050], B = [0x2c4ca0, 0x3c60ba], C = [0x7ee2ed, 0xb0f4f8], G = [0xf0b03c, 0xf8c860], Y = 0xaef0ff;
  const z = -2.0; K.sec(0); K.ring('block', 'stone', M, 4, 0, 0, z, 9, .78, .22, .5); K.add('hex', 'metal', D, 4, 0, .15, z, .92, .3, .92);
  // ракета
  K.sec(1); for (let i = 0; i < 4; i++) { const f = i / 4 * TAU + PI / 4; K.add('box', 'metal', V, 2, Math.sin(f) * .46, .3 + .34, z + Math.cos(f) * .46, .09, .68, .4, 0, f, 0); } K.add('cone', 'metal', D, 2, 0, .44, z, .62, .28, .62);
  for (let i = 0; i < 6; i++) K.add('drum', 'metal', i === 2 || i === 5 ? V : W, 3, 0, .58 + .2 + i * .4, z, .74 - (i > 3 ? (i - 3) * .07 : 0), .4, .74 - (i > 3 ? (i - 3) * .07 : 0)); K.add('cone', 'metal', V, 3, 0, 2.98 + .33, z, .58, .66, .58); K.add('ball', 'crystal', C, 0, 0, 2.2, z + .36, .26, .26, .12).tie = 1;
  // вежа обслуговування з важком-противагою
  const a = 1.35; K.sec(1); for (let f = 0; f < 4; f++) { for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, a + i * .26, f * .8, z + j * .26, .74, .1, 2, 'metal'); K.box('metal', G, 3, a, f * .8 + .77, z, .74, .06, .74); } K.sec(0); K.box('metal', G, 3, a + .25, 3.3, z, 2.1, .14, .24); K.weight(a + 1.0, 3.23, z, 3, .56, 0x525c70); for (const h of [1.5, 2.3]) K.box('metal', M, 1, a - .62, h + .1, z, .62, .07, .2).tie = 1;
  // куполи
  for (const [x, w, d, c] of [[-2.2, -1.75, 1.45, C], [2.35, -1.95, 1.05, G]]) { K.sec(1); for (let r = 0; r < 2; r++) K.ring('block', 'metal', r ? W : M, 3, x, r * .28, w, 9, d * .44, .275, .2, r * .5, 0, d > 1.2 ? f => f < .3 || f > 5.98 : null); K.add('hex', 'stone', M, 3, x, .25, w, d * .46, .5, d * .46); K.add('dome', d > 1.2 ? 'crystal' : 'metal', c, 3, x, .56 + d * .24, w, d, d * .48, d); K.add('lamp', 'lamp', Y, 0, x, .56 + d * .48 + .12, w, .17, .26, .17); }
  // сонячні крила, ящики, прапор
  K.sec(0); for (const [x, w] of [[-1.25, -.55], [-2.35, -.35]]) { K.post(M, x, 0, w, .62, .1, 2, 'metal'); K.add('box', 'metal', D, 2, x, .66, w, .2, .1, .5, .45, 0, 0); for (const s of [-1, 1]) K.add('box', 'crystal', B, 1, x + s * .28, .72, w, .5, .05, .62, .45, 0, 0, { tie: 1 }); }
  for (let i = 0; i < 4; i++) K.box('metal', i % 2 ? W : G, 2, 1.5 + (i % 3) * .48 - (i > 2 ? -.24 : 0), .18 + (i > 2 ? .36 : 0), -.5, .44, .35, .42); for (let i = 0; i < 5; i++) K.add('stone', 'stone', [0x8a8c96, 0xa4a6b0], 4, -.6 + i * .52, .14, .05 + i % 2 * .2, .36, .28, .34, 0, i * 1.7, 0); K.post(M, .1, 0, -.6, 1.15, .06, 1, 'metal'); K.add('box', 'cloth', 0x2f6fd0, 0, .36, 1.06, -.6, .5, .15, .03).tie = 1; K.add('box', 'cloth', 0xf8d030, 0, .36, .91, -.6, .5, .15, .03).tie = 1;
};

// Іскристі барила: де стоять у кожній споруді
const KEGS = [
  [[-1.92, 0, -.5], [1.92, 1.925, -1.3], [0, 0, -1.6]],
  [[-.3, 0, -1.72], [-1.75, .65, -1.9, .13, .36], [1.745, 0, -1.1, .15]],
  [[.5, 0, -1.5], [-2.2, 0, -1.25], [1, 2.35, -1.67], [-1, 2.35, -1.67]],
  [[-1.75, 1.665, -1.55], [1.75, 1.665, -1.55], [.95, 0, -1.55]],
  [[-.44, 0, -1.72], [1.48, 0, -1.7], [-2.25, 0, -.65]],
  [[.05, 1.2, -2], [-1.95, 0, -1.6], [.55, 0, -.45]],
  [[0, 0, -.93, .14, .38], [-1, 1.42, -1.77], [1, 1.42, -1.77]],
  [[.55, 0, -1.15], [-1.4, 0, -1.66, .14], [1.4, 0, -1.66, .14], [0, 0, -1.97]],
  [[-.34, 0, -1.975], [1.7, 2.355, -1.975], [.95, 0, -.75], [-.95, 0, -.75]],
  [[0, .6, -1.13], [-2.05, 0, -1.5], [2.05, 0, -1.5]],
  [[-1.4, 0, -2.0, .15], [1.4, 0, -1.65, .15, .38], [.33, 0, -1.15, .15]],
  [[1.53, .56, -.95, .13, .28], [-1.63, 0, -1.6], [-2.25, 0, -.22], [-.72, 0, -1.5]],
  [[0, 0, -1.13, .15], [-1.75, 0, -1.45, .14], [1.75, 0, -1.45, .14], [2.35, 1.8, -1.05, .12, .3]],
  [[0, 1.63, -2.07, .14, .34], [-2.62, .2, -1.75, .14], [2.62, .2, -1.75, .14], [0, 0, -.28, .14]],
  [[0, 2.1, -2.2], [-2.3, 0, -2.05, .13], [1.45, 0, -1.9, .15], [0, 0, -.9, .14]],
  [[0, 0, -1.72, .14, .36], [-1.3, 0, -1.05, .14], [2.15, 0, -1.05, .15], [0, 0, -.3, .15]],
  [[-.5, 0, -1.95], [-1.45, 0, -.55, .14], [1.3, 0, -.75, .15], [2.25, 0, -.62, .14]],
  [[-2.35, 0, -1.55, .15], [.45, 0, -1.55, .15], [2.12, 0, -.76, .14], [-1.35, 0, -.9, .14]],
  [[0, 0, -1.85], [-2.1, .24, -1.95, .15], [2.1, 1.16, -1.95, .15], [1.25, 0, -.75, .14]],
  [[.02, 0, -.8, .14], [1.35, 0, -2.0, .13], [-1.22, 0, -1.3, .14], [2.35, 0, -1.15, .14]]
];
export function build(i) { const K = kit(7120 + 121 * i); L[i](K); K.sec(0); KEGS[i].forEach(k => K.keg(...k)); return K.list; }

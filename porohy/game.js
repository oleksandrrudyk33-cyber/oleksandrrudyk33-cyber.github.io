'use strict';
/* Дев'ять порогів: чайка на Дніпрі. Увесь код, моделі, шейдери та звук зроблені для цієї сторінки. */
(() => {
const T = window.THREE;
const $ = id => document.getElementById(id);
if (!T) { $('fatal').hidden = false; return; }

/* ---------- математика ---------- */
const PI = Math.PI, TAU = PI * 2;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, k) => a + (b - a) * k;
const sst = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function noise(x, y = 0) {
  const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
const rgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const mixc = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

/* ---------- річка: s — шлях за течією, світова z = -s ---------- */
const cx = s => 9 * Math.sin(s * .0105) + 5 * Math.sin(s * .023 + 1.3);
let sea = 0, swell = 0; const SEA_L = 1180; // море: ширше за річку, без берегів, з довгою хвилею
const hw = s => sea === 2 ? 17 : sea ? 30 : 13.5 + 2 * Math.sin(s * .017 + .5);
const SLOPE = .012, LMAX = 12;
let ledges = [];                       // {s, drop, len, skew, pow}
function riverH(o, s) {                // o — відступ від осі річки
  let y = -SLOPE * s;
  for (const l of ledges) { if (l.s > s + 20) break; y -= l.drop * sst(0, l.len, s - l.s - l.skew * o); }
  return y;
}
function turb(s) {
  let t = 0;
  for (const l of ledges) { const d = s - l.s; if (d < -3) break; if (d < 90) t += l.pow * Math.exp(-Math.max(d, 0) / 13) * sst(-2, 2, d); }
  return Math.min(t, 1);
}
let isles = []; const IL = 13, IW = 3.3, isleW = d => Math.abs(d) < IL ? IW * Math.sqrt(1 - d * d / IL / IL) : 0; // острови ділять тихий плин: {s, f: бік бистрини}
let hell = null; // {s, o}: великий вир «Пекло» наприкінці Ненаситця
const HR = 8.6, hellY = (x, s) => { if (!hell) return 0; const d2 = ((x - cx(hell.s) - hell.o) ** 2 + (s - hell.s) ** 2) / (HR * HR * .42); return d2 > 9 ? 0 : -3.1 * Math.exp(-d2); };
function wave(x, s, t, amp) {
  return hellY(x, s) + (swell ? swell * (.6 * Math.sin(s * .13 + t * .9) + .5 * Math.sin(x * .1 + s * .05 - t * .7)) : 0) + amp * (.5 * Math.sin(s * .62 + .9 * Math.sin(x * .3 + t * .7) + t * .9) + .3 * Math.sin(x * .8 + s * .35 - t * 1.3) + .25 * Math.sin(s * 1.15 - x * .55 + t * 1.7));
}

/* ---------- дев'ять порогів ---------- */
const STAGES = [
  { n: 'Кодацький', d: 'Перший поріг. На березі стоїть фортеця Кодак.', L: 190, led: 2, drop: .8 },
  { n: 'Сурський', d: 'Біля гирла Мокрої Сури. Стережіться колод.', L: 200, led: 3, drop: .9 },
  { n: 'Лоханський', d: 'Тут крутять вири. Тримайтеся від них збоку.', L: 215, led: 3, drop: 1.05 },
  { n: 'Дзвонецький', d: 'Чути, як вода дзвенить об камінь.', L: 220, led: 4, drop: 1.1 },
  { n: 'Ненаситець', d: 'Найгрізніший, Дід. Блискавка б’є туди, де світиться коло.', L: 300, led: 9, drop: 1.6 },
  { n: 'Вовнизький', d: 'Після грози ліг туман. У глибині чатує сом-велетень.', L: 220, led: 4, drop: 1.25 },
  { n: 'Будилівський', d: 'Хто задрімав, того він розбудить. Упоперек ходять плоти.', L: 230, led: 5, drop: 1.2 },
  { n: 'Лишній', d: 'З берега летять стріли. Тікайте з червоних кіл.', L: 220, led: 4, drop: 1.1 },
  { n: 'Вільний', d: 'Останній поріг. За ним Хортиця.', L: 260, led: 7, drop: 1.4 }
];
const CALM = 72;
{ let s = 60; for (const g of STAGES) { g.s0 = s; g.s1 = s + CALM; g.s2 = g.s1 + g.L; s = g.s2; } }
const END = STAGES[8].s2 + 60;

/* палітри: небо, світло, вода, погода */
const P = (top, hor, glow, az, el, light, li, sky, ground, ai, deep, shal, foam, fog, cloud, star, rain, lamp) =>
  ({ top: rgb(top), hor: rgb(hor), glow: rgb(glow), sun: [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)], light: rgb(light), li: [li], sky: rgb(sky), ground: rgb(ground), ai: [ai], deep: rgb(deep), shal: rgb(shal), foam: rgb(foam), fog: [fog], cloud: [cloud], star: [star], rain: [rain], lamp: [lamp] });
const PAL = [
  P(0x5d86b8, 0xf6c7a4, 0xffa860, .42, .17, 0xffc48e, .95, 0xb9c4e6, 0x8a6d63, .78, 0x1f4c5c, 0x5aa39b, 0xfff0e2, .0078, .42, 0, 0, .15),
  P(0x3f86cc, 0xd9e8ea, 0xffe2a8, .75, .5, 0xffedc8, .95, 0xbcd8f2, 0x8d8468, .72, 0x12566b, 0x4fb3a6, 0xffffff, .0052, .35, 0, 0, 0),
  P(0x2472c4, 0xbfe0ee, 0xfff2cc, -.9, .85, 0xfff4da, 1.0, 0xb5d6f5, 0x8f8a6a, .7, 0x0c5a78, 0x44bfae, 0xffffff, .0042, .3, 0, 0, 0),
  P(0x3a7fb9, 0xe6dcc0, 0xffe0a0, -.6, .55, 0xffe6b4, 1.0, 0xc0d0e2, 0x94805c, .7, 0x155468, 0x59b09a, 0xfffaf0, .0052, .6, 0, 0, 0),
  P(0x27323f, 0x6f7f86, 0x9fb0b4, .3, .6, 0xa9bcc6, .42, 0x8fa3b2, 0x4b4d4c, .86, 0x14303a, 0x3f7670, 0xdfeaec, .0105, 1.0, 0, 1, .35),
  P(0x4b7fae, 0xf4d9a2, 0xffc56c, -.5, .3, 0xffd796, 1.05, 0xb7c6da, 0x8a7656, .74, 0x17505c, 0x5aa88c, 0xfff6e4, .0108, .7, 0, .0, .05),
  P(0x4a4f8c, 0xff9a5a, 0xff6a2c, .2, .1, 0xff9c5c, 1.05, 0xa492bc, 0x7a4f4c, .74, 0x2a3a5c, 0xb06a62, 0xffdcc4, .0066, .5, .1, 0, .35),
  P(0x232a5c, 0xb06a8c, 0xe07a7a, -.25, .06, 0xb894c8, .6, 0x7f7fb8, 0x4a3b54, .8, 0x1c2850, 0x5c5a8c, 0xe0cde0, .0074, .4, .6, 0, .9),
  P(0x0a1330, 0x2c4a72, 0x9fc0e8, .3, .2, 0x9db8ec, .62, 0x5b74a8, 0x25304a, .84, 0x0a1c38, 0x2c5a78, 0xcfe0f4, .0072, .32, 1, 0, 1.25),
  P(0x6a8cc0, 0xffd0a0, 0xffb060, -.3, .15, 0xffcc94, 1.0, 0xc0c4e4, 0x90705c, .8, 0x22506a, 0x68a8a0, 0xfff0e0, .0055, .45, .1, 0, .2)
];
const SEAS = ['Літо', 'Осінь', 'Зима']; let season = 0;
const pal = {}; for (const k in PAL[0]) pal[k] = PAL[0][k].slice();
const SPAL = [
  P(0x2f7fc8, 0xcfe6ee, 0xfff0c4, .5, .6, 0xfff2d4, 1.0, 0xb8d8f4, 0x6f8c98, .74, 0x0a4a6c, 0x2f9fa6, 0xffffff, .0064, .35, 0, 0, 0),
  P(0x2a3644, 0x7c8d96, 0xa8b8bc, .2, .5, 0xb4c6d0, .5, 0x95a9b8, 0x45525a, .84, 0x0e2c3c, 0x2f6a70, 0xe2ecee, .0092, 1, 0, .85, .35),
  P(0x3f4a8a, 0xffa468, 0xff7430, -.2, .11, 0xffa468, 1.05, 0xa89ac4, 0x5a5468, .76, 0x1c3460, 0x8a6470, 0xffe0c8, .0068, .5, .08, 0, .3)
];
const NPAL = [P(0x081026, 0x22385c, 0x8fb0dc, .3, .24, 0x90aee4, .55, 0x52699c, 0x222c44, .8, 0x081830, 0x244c68, 0xc4d8f0, .0070, .34, 1, 0, .4), P(0x5f7fb8, 0xffc08c, 0xffa058, .25, .08, 0xffc490, .95, 0xb6bee2, 0x6c6a78, .78, 0x1b466a, 0x5fa0a4, 0xfff0e0, .0062, .4, .12, 0, .25)];
const KPAL = [P(0x3a86cc, 0xd6e6ea, 0xffecc0, -.6, .7, 0xfff0d0, 1.0, 0xb8d6f2, 0x7a8890, .74, 0x0d5072, 0x3aa6a4, 0xffffff, .0058, .3, 0, 0, 0), P(0x4f74b0, 0xffd29a, 0xffb25c, .35, .2, 0xffd09a, 1.05, 0xbcc4e2, 0x84746c, .78, 0x1c4c70, 0x5aa09c, 0xfff2e2, .0058, .45, 0, 0, .1)];
function palAt(s) {
  if (sea > 1) { const A = sea === 2 ? NPAL : KPAL, k = sea === 2 ? sst(VL[2] - 190, VL[2] - 20, s) : hb ? sst(hb - 560, hb - 60, s) : 0; for (const key in pal) for (let i = 0; i < pal[key].length; i++) pal[key][i] = lerp(A[0][key][i], A[1][key][i], k); swell = sea === 2 ? .28 : .6; return; }
  if (sea) { const a = s < 560 ? 0 : 1, k = a ? sst(800, 960, s) : sst(330, 470, s); for (const key in pal) for (let i = 0; i < pal[key].length; i++) pal[key][i] = lerp(SPAL[a][key][i], SPAL[a + 1][key][i], k); swell = .5 + .85 * (a ? 1 - k : k); return; }
  let a = 0, b = 0, k = 0;
  if (s > END - 60) { a = 8; b = 9; k = sst(END - 60, END + 30, s); }
  else for (let i = 1; i < 9; i++) if (s >= STAGES[i].s0 - 30) { a = i - 1; b = i; k = sst(STAGES[i].s0 - 30, STAGES[i].s0 + 60, s); }
  for (const key in pal) for (let i = 0; i < pal[key].length; i++) pal[key][i] = lerp(PAL[a][key][i], PAL[b][key][i], k);
  if (twist === 1) { const k = .9 - sst(END - 60, END + 30, s) * .5; for (const key in pal) for (let i = 0; i < pal[key].length; i++) pal[key][i] = lerp(pal[key][i], NPAL[0][key][i], k); } if (twist === 3) { pal.fog[0] = Math.max(pal.fog[0] * 2, .017); pal.cloud[0] = Math.max(pal.cloud[0], .7); }
  const to = (key, c, k) => { for (let i = 0; i < 3; i++) pal[key][i] = lerp(pal[key][i], c[i], k); };
  if (season === 1) { to('hor', [1, .8, .52], .22); to('light', [1, .8, .5], .3); to('shal', [.42, .5, .36], .25); pal.fog[0] *= 1.12; }
  if (season === 2) { const nt = 1 - pal.star[0] * .7, l = .35 + .5 * nt; to('hor', [l * .92, l, l * 1.1], .5); to('top', [l * .62, l * .74, l * .95], .45); to('deep', [.07, .17, .25], .5); to('shal', [.38, .55, .63], .45); to('sky', [.8, .88, 1], .4); to('ground', [.72, .78, .88], .6); pal.fog[0] = Math.max(pal.fog[0], .0078); pal.cloud[0] = Math.max(pal.cloud[0], .62); pal.rain[0] *= .0; }
}

/* ---------- похід дня: щодня інша умова ---------- */
const TWIST = [
  ['Повінь', 'Вода несе швидше, зате кожен дукат іде за два.', 1],
  ['Місячна ніч', 'Каміння темне, дивіться на піну. Очки ×1,25.', 1.25],
  ['Кобзарський день', 'Кобза грає весь похід: дукати самі пливуть до вас.', 1],
  ['Густий туман', 'Каміння видно в останню мить. Очки ×1,25.', 1.25],
  ['Дужі руки', 'Гребці майже не втомлюються. Веслуйте щосили!', 1],
  ['Стрільці на березі', 'Стріли летять на кожному порозі. Очки ×1,25.', 1.25],
  ['Щедрі бочки', 'Бочок смоли вдвічі більше.', 1]
], dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), twistOf = (n = dayNum()) => n * 3 % 7;
let twist = -1;
function twistEnts(seed) { // домальовує умову дня в уже готовий маршрут
  const R = rng(seed + 31), add = (k, s, o, r, x) => ents.push(Object.assign({ k, s, o, r, v: ents.length, a: R() * TAU, h: 1, dead: 0 }, x));
  if (twist === 5) for (const [i, g] of STAGES.entries()) for (let j = 0, n = i < 2 ? 1 : 2; j < n; j++) { const q = g.s1 + 20 + (g.L - 40) * (j + R()) / n, o = pathAt(q); if (ledges.some(l => Math.abs(l.s - q) < 6.5) || ents.some(e => (e.k === 'whirl' || e.k === 'strike') && Math.abs(e.s - q) < 13)) continue; ents = ents.filter(e => !((e.k === 'rock' || e.k === 'log') && Math.abs(e.s - q) < 5 + e.r && Math.abs(e.o - o) < 6.2 + e.r)); add('strike', q, o, 2.5, { sub: 'arrow' }); }
  if (twist === 6) for (const g of STAGES) { const q = g.s1 + g.L * (.35 + R() * .4), o = pathAt(q); ents = ents.filter(e => !((e.k === 'rock' || e.k === 'log') && Math.abs(e.s - q) < 2 + e.r && Math.abs(e.o - o) < 1.5 + e.r)); add('keg', q, o, 1); }
  ents.sort((a, b) => a.s - b.s);
}

/* ---------- генерація маршруту ---------- */
let path = [], ents = [], lap = 0;
function pathAt(s) {
  if (s <= path[0].s) return path[0].o;
  let lo = 0, hi = path.length - 1; if (s >= path[hi].s) return path[hi].o;
  while (hi - lo > 1) { const m = lo + hi >> 1; if (path[m].s <= s) lo = m; else hi = m; }
  return lerp(path[lo].o, path[hi].o, sst(path[lo].s, path[hi].s, s));
}
const fleet = []; // кочерми: {s, o, v, hp, ...}
function buildSea(seed) {
  const R = rng(seed), r = (a, b) => a + R() * (b - a); ledges = []; isles = []; hell = null; ents = []; fleet.length = 0; path = [{ s: -60, o: 0 }, { s: 40, o: 0 }]; let s = 40, o = 0; while (s < SEA_L + 60) { s += r(34, 52); o = clamp(o + r(-11, 11), -15, 15); path.push({ s, o }); } path.push({ s: s + 200, o: 0 });
  const add = (k, s, o, r, x = {}) => ents.push(Object.assign({ k, s, o, r, v: ents.length, a: R() * TAU, h: 1, dead: 0 }, x));
  for (let q = 60; q < SEA_L - 20; q += r(46, 62)) { const k = r(-3, 3); for (let j = 0; j < 7; j++) add('coin', q + j * 2.6, pathAt(q + j * 2.6) + Math.sin(j / 6 * PI) * k, .8); }
  for (let q = 150; q < SEA_L; q += r(38, 64) - lap * 6) { const c = (R() < .5 ? pathAt(q) + (R() < .5 ? -1 : 1) * r(6, 11) : r(-24, 24)), n = 1 + (R() * 3 | 0); for (let j = 0; j < n; j++) { const oo = clamp(c + r(-3.4, 3.4), -27, 27), qq = q + r(-4, 4), rr = r(1.1, 2.4); if (Math.abs(oo - pathAt(qq)) > 3.2 + rr) add('rock', qq, oo, rr, { h: r(.6, 1.2) }); } }
  for (let q = 470; q < 860; q += r(44, 66)) { const c = pathAt(q) + r(-2, 2); ents = ents.filter(e => e.k !== 'rock' || Math.hypot(e.s - q, e.o - c) > 6 + e.r); add('strike', q, c, 2.5, { sub: 'bolt' }); }
  for (const [k, n, r0] of [['keg', 4, 1], ['man', 4, .9], ['charm', 2, 1], ['kobza', 1, 1], ['whirl', 4, 4.6]]) for (let j = 0; j < n; j++) for (let t = 0; t < 20; t++) { const q = r(140, 200) + (SEA_L - 260) * (j + R() * .7) / n, o = clamp(pathAt(q) + (R() < .5 ? -1 : 1) * (k === 'whirl' ? r(8, 12) : r(2, 7)), -25, 25); if (ents.some(e => e.k !== 'coin' && Math.hypot(e.s - q, e.o - o) < 4 + r0 + e.r)) continue; add(k, q, o, r0); break; }
  for (let i = 0, q = 130; q < SEA_L - 150; i++, q += r(74, 104) - lap * 8) { const big = i % 3 === 2, hp = big ? 4 : 2; fleet.push({ s: q, o: 0, o0: clamp(pathAt(q) + r(-8, 8), -19, 19), A: r(1.5, 4), w: r(.35, .6), ph: R() * TAU, v: r(7, 8.6) + lap, hp, max: hp, big, t: 0, cd: r(1.2, 2.4), done: 0, yaw: 0, sail: 1 }); }
  ents.sort((a, b) => a.s - b.s);
}
// походи: 1 за бранцями, 2 повз Очаків уночі, 3 на Кафу
const VL = [0, SEA_L, 980, 1e9]; let hb = 0; // hb: де гавань Кафи
const VOY = [
  { n: 'За бранцями', d: 'Кочерми, шторм і галера капудан-паші', g: 'Визволити 30 бранців', c: 'Кочерми везуть бранців. Тримайтеся за кормою: фальконет стріляє сам.' },
  { n: 'Повз Очаків', d: 'Ніч, вартові ліхтарі й гармати фортеці', g: 'Пройти непоміченими', c: 'Оминайте світло ліхтарів. «Веслуй!» чути далі.' },
  { n: 'На Кафу', d: 'Ескадра в лимані й чотири бастіони гавані', g: 'Узяти всі бастіони', c: 'Спершу розбийте ескадру, тоді прямуйте до гавані.' }
];
function seaAdd(R) { return (k, s, o, r, x = {}) => ents.push(Object.assign({ k, s, o, r, v: ents.length, a: R() * TAU, h: 1, dead: 0 }, x)); }
const ship = (q, o0, x) => Object.assign({ s: q, o: o0, o0, A: 0, w: .5, ph: 0, v: 0, hp: 2, max: 2, big: 0, t: 0, cd: 1.5, done: 0, yaw: 0, sail: 1 }, x);
function buildNight(seed) {
  const R = rng(seed), r = (a, b) => a + R() * (b - a), L = VL[2], add = seaAdd(R); ledges = []; isles = []; hell = null; ents = []; fleet.length = 0; path = [{ s: -60, o: 0 }, { s: 40, o: 0 }]; let s = 40, o = 0; while (s < L + 60) { s += r(34, 50); o = clamp(o + r(-8, 8), -8, 8); path.push({ s, o }); } path.push({ s: s + 300, o: 0 });
  for (let q = 60; q < L - 20; q += r(50, 66)) for (let j = 0; j < 6; j++) add('coin', q + j * 2.6, pathAt(q + j * 2.6), .8);
  for (let q = 120; q < L - 40; q += r(36, 58)) { const sd = R() < .5 ? -1 : 1, rr = r(1.1, 2), oo = pathAt(q) + sd * r(6.5, 11); if (Math.abs(oo) < 16) add('rock', q, oo, rr, { h: r(.5, 1) }); }
  for (let i = 0, q = 130; q < L - 90; i++, q += r(66, 84) - lap * 5 - i * 1.2) { const c = clamp(pathAt(q) + r(-3, 3), -7, 7), sd = R() < .5 ? -1 : 1; fleet.push(ship(q, clamp(c + sd * r(8, 11), -16, 16), { guard: 1, v: r(1.5, 3), A: 1, w: .4, ph: R() * TAU, c, W: r(5.5, 8.5), om: r(.75, 1.15) + lap * .12, r: 4.7 + (i > 5 ? .5 : 0), lx: 0, ls: 0 })); }
  for (const [k, n] of [['keg', 2], ['charm', 1], ['man', 3]]) for (let j = 0; j < n; j++) for (let t = 0; t < 20; t++) { const q = 170 + (L - 300) * (j + R() * .8) / n, oo = pathAt(q) + r(-5, 5); if (ents.some(e => e.k !== 'coin' && Math.hypot(e.s - q, e.o - oo) < 5 + e.r)) continue; add(k, q, oo, 1); break; }
  for (let q = 640; q < 830; q += r(26, 36) - lap * 4) { const c = clamp(pathAt(q) + r(-3.5, 3.5), -13, 13); ents = ents.filter(e => e.k !== 'rock' || Math.hypot(e.s - q, e.o - c) > 6 + e.r); add('strike', q, c, 2.4, { sub: 'ball', bx: 40, bs: 735 }); }
  castle.position.set(cx(735) + 58, riverH(0, 735), -735); castle.rotation.y = -.5; ents.sort((a, b) => a.s - b.s);
}
function buildKafa(seed) { // до гавані веде ескадра, решту додаємо після бою
  const R = rng(seed), r = (a, b) => a + R() * (b - a), add = seaAdd(R); ledges = []; isles = []; hell = null; ents = []; fleet.length = 0; hb = 0; path = [{ s: -60, o: 0 }, { s: 40, o: 0 }]; let s = 40, o = 0; while (s < 3000) { s += r(34, 52); o = clamp(o + r(-10, 10), -12, 12); path.push({ s, o }); }
  for (let j = 0; j < 12; j++) add('coin', 50 + j * 2.6, pathAt(50 + j * 2.6), .8); add('keg', 104, pathAt(104) + 3, 1);
}
function harbour() {
  const R = rng(Math.random() * 1e6), r = (a, b) => a + R() * (b - a), add = seaAdd(R), s0 = G.s + 70; hb = s0 + 640; ents = ents.filter(e => e.s < G.s + 20);
  for (let q = s0; q < hb - 30; q += r(44, 58)) for (let j = 0; j < 6; j++) add('coin', q + j * 2.6, pathAt(q + j * 2.6), .8);
  [90, 230, 370, 510].forEach((d, i) => { const sd = i % 2 ? 1 : -1; fleet.push(ship(s0 + d, clamp(pathAt(s0 + d) + sd * r(5.5, 7.5), -20, 20), { bas: 1, big: 1, hp: 3 + (lap ? 1 : 0), max: 3, cd: 1 + i * .2 })); });
  for (const d of [30, 160, 300, 440]) fleet.push(ship(s0 + d, clamp(pathAt(s0 + d) + r(-7, 7), -18, 18), { v: r(6, 7.5), A: r(1.5, 3.5), w: r(.35, .6), ph: R() * TAU })); fleet.sort((a, b) => a.s - b.s);
  for (let q = s0 + 20; q < hb - 20; q += r(40, 60)) { const oo = pathAt(q) + (R() < .5 ? -1 : 1) * r(8, 14), rr = r(1.2, 2.3); if (fleet.every(f => Math.hypot(f.s - q, f.o0 - oo) > 9)) add('rock', q, oo, rr, { h: r(.6, 1.1) }); }
  add('keg', s0 + 130, pathAt(s0 + 130) + 2, 1); add('keg', s0 + 410, pathAt(s0 + 410) - 2, 1); add('charm', s0 + 330, pathAt(s0 + 330), 1); add('man', s0 + 270, pathAt(s0 + 270) + 3, .9);
  { const gp = (R() < .5 ? -1 : 1) * r(3, 11), q = hb - 24; ents = ents.filter(e => Math.abs(e.s - q) > 16 || e.k === 'strike'); for (let o = -25; o <= 25; o += 4.6) if (Math.abs(o - gp) > 6.2) add('log', q + r(-.4, .4), o, 2.4, { a: r(-.08, .08), dr: 0, boom: 1 }); for (let j = -2; j < 5; j++) add('coin', q + j * 2.6, gp, .8); G.gap = gp; path = path.filter(p => Math.abs(p.s - q) > 20); path.push({ s: q - 10, o: gp }, { s: q + 10, o: gp }); path.sort((a, b) => a.s - b.s); }
  castle.position.set(cx(hb + 62), riverH(0, hb + 62), -hb - 62); castle.rotation.y = 0; ents.sort((a, b) => a.s - b.s); card('Кафа', 'Бастіони стережуть гавань. Збивайте їх і йдіть до міста.', 4200); snd.card();
}
function build(seed) {
  const R = rng(seed), r = (a, b) => a + R() * (b - a);
  ledges = []; ents = []; path = [{ s: -60, o: 0 }, { s: 60, o: 0 }];
  let s = 60, o = 0;
  while (s < END) {
    const st = STAGES.findIndex(g => s < g.s2), calm = st < 0 || s < STAGES[st].s1 - 20;
    const ds = r(24, 36), lim = calm ? 4.5 : hw(s + ds) - 4.6, mx = ds * .27;
    let t = r(-lim, lim); if (Math.abs(t - o) < 3) t = o + (o > 0 ? -1 : 1) * r(4, 8);
    o = clamp(clamp(t, o - mx, o + mx), -lim, lim); s += ds; path.push({ s, o });
  }
  path.push({ s: END + 100, o: 0 });
  const add = (k, s, o, r, x = {}) => { ents.push(Object.assign({ k, s, o, r, v: ents.length, a: R() * TAU, h: 1, dead: 0 }, x)); };
  STAGES.forEach((g, i) => {
    const hard = clamp(i / 8 + lap * .3, 0, 1.4), ease = lap ? 0 : [1, .6, .3][i] || 0, gap = 4.3 - .9 * hard + 1.3 * ease; // перші пороги літнього походу просторіші
    // лави — кам'яні пасма впоперек річки з уступом води
    const step = (g.L - 30) / g.led, ls = [];
    for (let j = 0; j < g.led; j++) {
      const l = { s: g.s1 + 8 + step * (j + r(.15, .5)), drop: g.drop * r(.8, 1.2), len: r(2.2, 3), skew: r(-.28, .28), pow: clamp(.45 + g.drop * .35) };
      ledges.push(l); ls.push(l.s);
      const w = hw(l.s) - .4;
      for (let q = -w + r(0, 1.5); q < w;) {
        const rr = r(1.15, 2.3), q2 = q + rr, ss = l.s + l.skew * q2 + r(-.9, .3);
        if (Math.abs(q2 - pathAt(ss)) > gap + rr * .85 && R() < .86) add('rock', ss, q2, rr, { h: r(.65, 1.15) });
        q += rr * 2 + r(.2, 2.2);
      }
    }
    // камені поміж лавами
    const row = 11.5 - 3 * hard + 4 * ease;
    for (let q = g.s1 + 4; q < g.s2 - 4; q += row * r(.8, 1.2)) {
      if (ls.some(l => Math.abs(l - q) < 5)) continue;
      const m = R() < .35 + .25 * hard ? 2 : 1;
      for (let j = 0; j < m; j++) {
        const rr = r(1.1, 2.5 + .5 * hard), w = hw(q) - .8, p = pathAt(q);
        let oo = R() < .5 ? p + (R() < .5 ? -1 : 1) * (gap * .78 + rr + r(0, 2.5)) : r(-w, w);
        if (Math.abs(oo) > w || Math.abs(oo - p) < gap * .72 + rr) continue;
        add('rock', q + r(-1, 1), oo, rr, { h: r(.6, 1.3) });
      }
    }
    if (i >= 1) for (let j = 0; j < 1 + Math.round(hard * 3); j++) { // колоди
      const q = r(g.s1 + 25, g.s2 - 15), p = pathAt(q), sd = p > 0 ? -1 : 1;
      if (ls.every(l => Math.abs(l - q) > 7)) add('log', q, clamp(p + sd * r(6.2, 9), -hw(q) + 3, hw(q) - 3), 2.4, { a: r(-.6, .6), dr: r(-.5, .5) });
    }
    if (i >= 2) for (let j = 0; j < 1 + Math.round(hard * 2); j++) { // вири
      const q = r(g.s1 + 20, g.s2 - 15), p = pathAt(q), sd = p > 0 ? -1 : 1;
      if (ls.every(l => Math.abs(l - q) > 8)) { ents = ents.filter(e => !(Math.abs(e.s - q) < 6 && Math.abs(e.o - (p + sd * 6.2)) < 5.5 && e.k !== 'coin')); add('whirl', q, p + sd * 6.2, 4.6); }
    }
    for (let q = g.s0 + 30; q < g.s2 - 12; q += r(30, 44)) for (let j = 0; j < 6; j++) add('coin', q + j * 2.6, pathAt(q + j * 2.6), .8);
    if (i >= 1) { const q = g.s0 + 58; add('keg', q, pathAt(q) + (R() < .5 ? -1 : 1) * r(2.5, 4), 1); }
  });
  // пастки, знахідки й порятунок
  const clear = (q, o, ds, r) => !ents.some(e => e.k !== 'coin' && Math.abs(e.s - q) < ds && Math.abs(e.o - o) < r + (e.r || 0));
  const spot = (g, ds, r, off) => { for (let n = 0; n < 24; n++) { const q = r2(g.s1 + 16, g.s2 - 14), o = clamp(pathAt(q) + off(), -hw(q) + 3, hw(q) - 3); if (clear(q, o, ds, r) && ledges.every(l => Math.abs(l.s - q) > 6)) return [q, o]; } return null; }, r2 = (a, b) => a + R() * (b - a);
  STAGES.forEach((g, i) => {
    const n = [0, 0, 0, 0, 5, 4, 0, 3, 5][i] + (i > 3 ? lap : 0), sub = i === 4 ? 'bolt' : i === 5 ? 'som' : 'arrow';
    for (let j = 0; j < n; j++) for (let t = 0; t < 12; t++) { const q = g.s1 + 14 + (g.L - 30) * (j + r2(.05, .95)) / n, o = clamp(pathAt(q) + r2(-1.2, 1.2), -hw(q) + 3, hw(q) - 3); if (ledges.some(l => Math.abs(l.s - q) < 6.5) || ents.some(e => e.k === 'whirl' && Math.abs(e.s - q) < 9 && Math.abs(e.o - o) < 9)) continue; ents = ents.filter(e => !((e.k === 'rock' || e.k === 'log') && Math.abs(e.s - q) < 5 + e.r && Math.abs(e.o - o) < 6.2 + e.r)); add('strike', q, o, 2.5, { sub }); break; }
    for (let j = 0; j < [0, 0, 0, 1, 0, 2, 4, 2, 2][i]; j++) for (let t = 0; t < 30; t++) { const q = r2(g.s1 + 14, g.s2 - 14); if (ents.some(e => e.k !== 'coin' && Math.abs(e.s - q) < 7 && Math.abs(e.o) < 8 + e.r)) continue; add('raft', q, 0, 2.1, { A: r2(4.5, 6.5), w: r2(.75, 1.05) * (R() < .5 ? -1 : 1), ph: R() * TAU }); break; }
    const a = spot(g, 6, 2.2, () => (R() < .5 ? -1 : 1) * r2(3, 5.5)); if (a) add('man', a[0], a[1], .9);
    if ([2, 4, 6, 8].includes(i)) { const b = spot(g, 4, 1.4, () => r2(-1.5, 1.5)); if (b) add('charm', b[0], b[1], 1); }
    if ([1, 3, 5, 7].includes(i)) { const b = spot(g, 4, 1.4, () => r2(-1.5, 1.5)); if (b) add('kobza', b[0], b[1], 1); }
  });
  { // Пекло: тримається того боку, де немає спокійного шляху
    const g = STAGES[4], q = g.s2 - 16, sd = pathAt(q) > 0 ? -1 : 1; hell = { s: q, o: sd * (hw(q) - 7.2) }; ledges = ledges.filter(l => Math.abs(l.s - q) > 15); const p0 = -sd * (hw(q) - 4.2);
    path = path.filter(p => p.s < q - 26 || p.s > q + 24); path.push({ s: q - 9, o: p0 }, { s: q + 6, o: p0 }); path.sort((a, b) => a.s - b.s);
    ents = ents.filter(e => !(Math.abs(e.s - q) < 30 && (e.k === 'coin' || Math.hypot(e.s - q, e.o - hell.o) < HR + 3 + e.r || Math.abs(e.o - pathAt(e.s)) < 3.6 + e.r)));
    for (let j = 0; j < 14; j++) { const a = -1.25 + 2.5 * j / 13; add('coin', q + Math.sin(a) * (HR - 1.2), hell.o - sd * Math.cos(a) * (HR - 1.2), .8); } add('whirl', q, hell.o, HR, { hell: 1 });
  }
  // острови: з одного боку тихо, з другого бистрина з дукатами
  isles = []; { const Q = rng(seed + 771), c = [1, 2, 3, 4, 5, 6, 7, 8]; while (c.length > 4 + Math.min(lap, 2)) c.splice(Math.floor(Q() * c.length), 1);
    for (const i of c) { const q = STAGES[i].s0 + 40, f = Q() < .5 ? -1 : 1, oc = (IW + hw(q) - .7) / 2, z = Q() < .5 ? -1 : 1; isles.push({ s: q, f, i });
      path = path.filter(p => Math.abs(p.s - q) > IL + 11); path.push({ s: q - IL + 1, o: -f * oc }, { s: q + IL - 1, o: -f * oc }); path.sort((a, b) => a.s - b.s); ents = ents.filter(e => Math.abs(e.s - q) > IL + 10);
      for (let j = 0; j < 6; j++) add('coin', q - 6.5 + j * 2.6, -f * oc, .8, { f: 1 });
      [-9, 1, 11].slice(0, i > 4 || lap ? 3 : 2).forEach((d, j) => { const k = j % 2 ? -z : z; add('rock', q + d, f * (oc + k * 2.5), 1.25 + Q() * .5, { h: .7 + Q() * .5 }); for (let n = -2; n < 3; n++) add('coin', q + d + n * 2, f * (oc - k * 1.9), .8, { f: 1 }); });
      add(i % 3 === 2 ? 'charm' : 'keg', q + IL + 6, f * oc * .8, 1); } }
  // скарб кожного порога лежить осторонь спокійного шляху
  STAGES.forEach((g, i) => { for (let t = 0; t < 60; t++) { const q = r2(g.s1 + g.L * .25, g.s1 + g.L * .85), o = pathAt(q) + (R() < .5 ? -1 : 1) * r2(4.6, 7); if (Math.abs(o) > hw(q) - 3 || (t < 50 && !clear(q, o, 4.5, 1.5)) || ledges.some(l => Math.abs(l.s - q) < 5)) continue; if (t >= 50) ents = ents.filter(e => !(['rock', 'log'].includes(e.k) && Math.abs(e.s - q) < 4 + e.r && Math.abs(e.o - o) < 2 + e.r)); add('find', q, o, 1, { i }); break; } });
  ents.sort((a, b) => a.s - b.s);
}

/* ---------- збереження, верф і накази ---------- */
const save = { v: 1, bank: 0, up: { hull: 0, oar: 0, keel: 0, luck: 0, tar: 0, gun: 0 }, max: 0, stars: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], sunk: 0, q: [0, 1, 2], qn: 3, qp: {}, qd: 0, look: 0, looks: [0], hel: 0, hels: [0], finds: [], sich: [], rec: [], seaW: 0, seaB: 0, vs: [0, 0, 0], vb: [0, 0, 0], free: 0, fail: [0, 0], seas: 0, gfx: 0, lv: -1, day: '', dayBest: 0, runs: 0, wins: 0, hint: 0 };
try { const o = JSON.parse(localStorage.getItem('porohy-save') || 'null'); if (o && o.v === 1) { const up = Object.assign({}, save.up, o.up); Object.assign(save, o); save.up = up; while (save.stars.length < 10) save.stars.push(0); if (save.seaW && !save.vs[0]) save.vs[0] = 1; if (save.seaB && !save.vb[0]) save.vb[0] = save.seaB; } } catch (e) { }
const persist = () => { try { localStorage.setItem('porohy-save', JSON.stringify(save)); } catch (e) { } };
const UP = [
  { k: 'hull', n: 'Міцніші борти', d: l => `Човен витримує ${4 + l} ${4 + l < 5 ? 'удари' : 'ударів'}`, c: [200, 500, 1000] },
  { k: 'oar', n: 'Дужі веслярі', d: l => l ? `Сили вистачає на ${Math.round((1 / (1 - .13 * l) - 1) * 100)}% довше` : 'Довше веслують щосили', c: [80, 180, 350, 600] },
  { k: 'keel', n: 'Довше стерно', d: l => l ? `Човен повертає на ${l * 8}% різкіше` : 'Човен повертає різкіше', c: [80, 180, 350, 600] },
  { k: 'luck', n: 'Сак для дукатів', d: l => l ? `Дістає на ${l * 20}% далі` : 'Дукати ловляться здалеку', c: [60, 150, 300, 500] },
  { k: 'tar', n: 'Вправні смолярі', d: l => l ? `Після удару ${(1.7 + .5 * l).toFixed(1).replace('.', ',')} с захисту` : 'Довший захист після удару', c: [120, 300, 600] },
  { k: 'gun', n: 'Влучний фальконет', d: l => l ? `Б’є галеру на ${l * 20}% частіше` : 'Частіше б’є по галері', c: [150, 350, 700] }
];
// стернові: хист змінює похід
const SICH = [ // споруди Січі: за дукати назавжди
  ['Курінь', 'Гребці висипаються: сила відновлюється на 15% швидше', 250],
  ['Кашоварня', 'Після 3-го, 6-го й 9-го порога +1 до міцності', 450],
  ['Кузня', 'Фальконет б’є на 15% частіше', 700],
  ['Церква Покрови', 'Оберіг діє на 3 секунди довше', 900],
  ['Вартова вежа', 'Перший удар у морі не шкодить', 1100],
  ['Скарбниця', 'Наприкінці походу +15% зібраних дукатів', 1400],
  ['Пристань', 'Похід починається з кобзи: дукати самі пливуть до вас', 1700],
  ['Мур і гармати', 'Ворожі галери на 10% слабші', 2000]
], has = i => save.sich.includes(i);
const HELS = [
  { n: 'Лоцман', c: 0, d: 'Раз за похід рятує човен від останнього удару', a: [0xb3203a, 0x2f4a7c] },
  { n: 'Кобзар', c: 300, d: 'Кобза дзвенить удвічі довше, дукати дістає здалеку', a: [0xf3ecdc, 0x7a2a8c] },
  { n: 'Пушкар', c: 500, d: 'Фальконет сам трощить каміння просто по носу', a: [0x3f6a4a, 0x2a2220] },
  { n: 'Характерник', c: 800, d: 'Після удару оберіг береже ще дві секунди, а знайдений діє довше', a: [0x2b2733, 0xc9c2b4] }
];
// скарби порогів: назва й правдива дрібниця про пороги або чайку
const FINDS = [
  ['Ядро з Кодака', 'Фортецю Кодак збудували 1635 року. Того ж серпня її взяли козаки Сулими.'],
  ['Лоцманська бляха', 'Біля Кодака жили лоцмани. Вони проводили судна крізь пороги під час повені.'],
  ['Грецька амфора', 'Порогами йшов шлях із варягів у греки.'],
  ['Візантійська монета', 'Імператор Костянтин Багрянородний записав назви семи порогів ще в X столітті.'],
  ['Меч дружинника', 'За легендою, на цьому порозі загинув князь Святослав.'],
  ['Мідний казан', 'Пороги тяглися майже на 90 кілометрів, аж до Запоріжжя.'],
  ['Очеретяна в’язка', 'Очерет уздовж бортів беріг чайку від куль і не давав їй потонути.'],
  ['Малий фальконет', 'Чайка брала до шести таких гармат і пів сотні козаків.'],
  ['Лоцманський ліхтар', '1932 року пороги сховала вода Дніпрогесу.']
];
// барви: поле прапора, облямівка, зоря, смуга на борту
const LOOKS = [
  { n: 'Малинова', c: 0, f: 0xb01d38, e: 0xe8b53c, s: 0xffe08a, h: 0 },
  { n: 'Синьо-жовта', c: 150, f: 0x2460b0, e: 0xffd23c, s: 0xffd23c, h: 0x2f6fc0 },
  { n: 'Біла січова', c: 300, f: 0xf4efe2, e: 0xb01d38, s: 0xb01d38, h: 0xe9e2d0 },
  { n: 'Характерницька', c: 450, f: 0x1d1b22, e: 0x7fd4c0, s: 0x9df0da, h: 0x25323a },
  { n: 'Гетьманська', c: 800, f: 0xe0a92e, e: 0xb01d38, s: 0xfff3c4, h: 0xd69a28 },
  { n: 'Скарбова', c: 0, f: 0x5a2a78, e: 0xffd24a, s: 0xffd24a, h: 0xf0c040, need: () => save.finds.length >= 9, why: 'За 9 скарбів' },
  { n: 'Морська', c: 0, f: 0x0f6f8c, e: 0xf4efe2, s: 0xfff8ea, h: 0x12a0b0, need: () => save.seaW > 0, why: 'За перемогу в морі' },
  { n: 'Зоряна', c: 0, f: 0x16224a, e: 0xc8d4f0, s: 0xffe9a0, h: 0x24386e, need: () => starSum() >= 30, why: 'За 30 зірок' }
];
// накази: k — лічильник, n — скільки, r — винагорода, one — за один похід
const QUESTS = [
  { t: 'Зберіть 60 дукатів за один похід', k: 'coin', n: 60, r: 40, one: 1 }, { t: 'Пройдіть упритул до каменя 3 рази за похід', k: 'near', n: 3, r: 40, one: 1 }, { t: 'Дійдіть до Лоханського порога', k: 'stage', n: 2, r: 50, one: 1 },
  { t: 'Стрибніть з уступу 5 разів', k: 'jump', n: 5, r: 50 }, { t: 'Пройдіть поріг без жодного удару', k: 'clean', n: 1, r: 60, one: 1 }, { t: 'Пропливіть 300 метрів, веслуючи щосили', k: 'dash', n: 300, r: 60 },
  { t: 'Зловіть 3 бочки смоли', k: 'keg', n: 3, r: 60 }, { t: 'Дійдіть до Ненаситця', k: 'stage', n: 4, r: 90, one: 1 }, { t: 'Доведіть множник до ×5', k: 'combo', n: 5, r: 80, one: 1 },
  { t: 'Зберіть 150 дукатів за похід', k: 'coin', n: 150, r: 100, one: 1 }, { t: 'Пройдіть 3 пороги без ударів за похід', k: 'clean', n: 3, r: 110, one: 1 }, { t: 'Пройдіть упритул 12 разів за похід', k: 'near', n: 12, r: 110, one: 1 },
  { t: 'Здолайте Ненаситець', k: 'stage', n: 5, r: 150, one: 1 }, { t: 'Стрибніть 12 разів за похід', k: 'jump', n: 12, r: 120, one: 1 }, { t: 'Доведіть множник до ×9', k: 'combo', n: 9, r: 140, one: 1 },
  { t: 'Дійдіть до Вільного порога', k: 'stage', n: 8, r: 180, one: 1 }, { t: 'Зберіть 1000 дукатів за всі походи', k: 'coin', n: 1000, r: 200 }, { t: 'Допливіть до Хортиці', k: 'win', n: 1, r: 300, one: 1 },
  { t: 'Пройдіть Ненаситець без жодного удару', k: 'did', n: 1, r: 260, one: 1 }, { t: 'Зберіть 300 дукатів за похід', k: 'coin', n: 300, r: 220, one: 1 }, { t: 'Пройдіть 6 порогів без ударів за похід', k: 'clean', n: 6, r: 260, one: 1 },
  { t: 'Пройдіть упритул 30 разів за похід', k: 'near', n: 30, r: 260, one: 1 }, { t: 'Зберіть 20 зірок на порогах', k: 'stars', n: 20, r: 350, one: 1 }, { t: 'Допливіть до Хортиці двічі поспіль', k: 'win', n: 2, r: 500, one: 1 }, { t: 'Зберіть 27 зірок на порогах', k: 'stars', n: 27, r: 1000, one: 1 },
  { t: 'Врятуйте козака з води', k: 'man', n: 1, r: 50, one: 1 }, { t: 'Розбийте 6 каменів під захистом оберега', k: 'smash', n: 6, r: 120 }, { t: 'Врятуйте 5 козаків за похід', k: 'man', n: 5, r: 200, one: 1 }, { t: 'Ухиліться від 10 стріл і блискавок', k: 'dodge', n: 10, r: 150 }, { t: 'Врятуйте 30 козаків за всі походи', k: 'man', n: 30, r: 300 }, { t: 'Розбийте 12 каменів за похід', k: 'smash', n: 12, r: 250, one: 1 },
  { t: 'Потопіть турецьку галеру', k: 'boss', n: 1, r: 500, one: 1 }, { t: 'Потопіть галеру без жодного удару', k: 'bossclean', n: 1, r: 700, one: 1 },
  { t: 'Знайдіть скарб порога', k: 'find', n: 1, r: 80 },
  { t: 'Ухиліться від сома-велетня 3 рази', k: 'som', n: 3, r: 120 },
  { t: 'Підніміть 5 скарбів за похід', k: 'find', n: 5, r: 260, one: 1 },
  { t: 'Пройдіть самим краєм Пекла', k: 'hell', n: 1, r: 180 },
  { t: 'Побийте власний рекорд порога 3 рази', k: 'rec', n: 3, r: 160 },
  { t: 'Визвольте в морі 20 бранців', k: 'free', n: 20, r: 250 },
  { t: 'Здолайте галеру капудан-паші', k: 'kap', n: 1, r: 800, one: 1 },
  { t: 'Прослизніть повз 8 вартових', k: 'sneak', n: 8, r: 220 },
  { t: 'Візьміть 4 бастіони Кафи за похід', k: 'bast', n: 4, r: 600, one: 1 },
  { t: 'Пройдіть цілими 3 бистрини біля островів', k: 'fork', n: 3, r: 120 },
  { t: 'Пройдіть 4 бистрини за один похід', k: 'fork', n: 4, r: 260, one: 1 },
  { t: 'Збудуйте на Січі 3 споруди', k: 'sich', n: 3, r: 250, one: 1 },
  { t: 'Збудуйте всю Січ', k: 'sich', n: 8, r: 1000, one: 1 }
];
const QORD = [0, 1, 2, 42, 33, 3, 25, 4, 5, 6, 7, 8, 26, 9, 10, 11, 12, 34, 44, 27, 36, 13, 37, 35, 14, 28, 43, 15, 16, 17, 18, 19, 20, 31, 38, 29, 21, 22, 30, 32, 39, 40, 41, 45, 23, 24];
const starSum = () => save.stars.reduce((a, b) => a + b, 0);
let run = {};
/* ---------- вигуки команди: попередження важливіші за радощі ---------- */
const SAY = {
  rock: ['Камінь по курсу!', 'Камінь! Убік!', 'Бережись каменя!'], log: ['Колода!', 'Пливе колода!'], raft: ['Пліт упоперек!'], whirl: ['Вир! Обходь!'], arrow: ['Стріли! Тікаймо!'], bolt: ['Зараз ударить!'], ball: ['Ядро летить!', 'Гармата! Убік!'], som: ['Сом під нами!'], isle: ['Острів! Звертай!'], lit: ['Нас видно! У темряву!'],
  hurt: ['Тримайтеся, хлопці!', 'Борт тріщить!', 'Вичерпуй воду!'], last: ['Ще удар, і потонемо!'], ledge: ['Поріг! Тримайтеся!'],
  near: ['Ледь розминулися!', 'Отак стерно!'], jump: ['Е-гей!', 'Летимо!'], man: ['Дякую, братці!', 'Ще одне весло!'], keg: ['Смоли не шкодуй!'], fork: ['Оце бистрина!'], free: ['Воля, братці!', 'Вільні!'], smash: ['Трощи каміння!'], sneak: ['Тихо, хлопці...'], hell: ['Саме пекло пройшли!'], find: ['Скарб! Тягни!'], bast: ['Бастіон наш!'], win: ['Слава!']
}, WARN = { rock: 3, log: 3, raft: 3, whirl: 3, arrow: 3, bolt: 3, ball: 3, som: 3, isle: 3, lit: 3, last: 4, hurt: 2, ledge: 2 }, talk = { t: 9, p: 0, k: '', n: 0, j: 0 };
function say(k) { // новий вигук перебиває лише слабший або вже сказаний
  const L = SAY[k], p = WARN[k] || 1; if (!L || G.mode !== 'play' || (talk.t < 1.5 && p <= talk.p) || (talk.t < (p > 2 ? 2.6 : 5) && p <= talk.p) || (k === talk.k && talk.t < 6)) return; talk.t = 0; talk.p = p; talk.k = k; $('say').textContent = L[talk.n++ % L.length]; $('say').className = p > 2 ? 'on hot' : 'on'; if (p < 2) cheer = 1; }
let cheer = 0; function lookout(dt) { // вперед дивиться той, хто на носі
  talk.t += dt; if (talk.t > 1.5 && talk.t - dt <= 1.5) $('say').className = ''; if ((talk.j -= dt) > 0) return; talk.j = .15; if (B || G.inv > .4) return;
  if (sea === 2 && G.al > .35) { say('lit'); return; } for (const l of ledges) { const d = l.s - G.s; if (d > 24) break; if (d > 8 && !l.y) { l.y = 1; if (l.pow > .7) say('ledge'); } }
  const tg = Math.tan(G.yaw) * .8, far = G.v * 1.5; for (const q of isles) { const d = q.s - IL - G.s; if (d > 2 && d < far && Math.abs(G.o + tg * d) < 2.2) say('isle'); }
  for (const e of ents) { const d = e.s - G.s; if (d < 5) continue; if (d > far) break; if (e.dead || e.y) continue; const k = e.k === 'strike' ? e.t === undefined ? '' : e.sub : e.k; if (!WARN[k] || (G.ch > 0 && (k === 'rock' || k === 'log'))) continue; if (Math.abs(e.o - G.o - tg * d) < (e.hell ? 9 : e.r + 1)) { e.y = 1; say(k); break; } }
}
const qVal = i => { const q = QUESTS[i]; return Math.min(q.n, save.qp[i] === -1 ? q.n : q.k === 'stars' ? starSum() : q.k === 'sich' ? save.sich.length : q.one ? run[q.k] || 0 : save.qp[i] || 0); };
function track(k, n = 1, abs) { // abs: лічильник не менший за n
  say(k); run[k] = abs ? Math.max(run[k] || 0, n) : (run[k] || 0) + n;
  for (const i of save.q) { const q = QUESTS[i]; if (q.k !== k || save.qp[i] === -1) continue; if (!q.one) save.qp[i] = (save.qp[i] || 0) + n; if (qVal(i) >= q.n) { save.qp[i] = -1; save.bank += q.r; save.qd++; pop('Наказ виконано: +' + q.r, 1); snd.keg(); persist(); } }
}
function nextQuests() { const tk = []; save.q = save.q.map(i => { if (save.qp[i] !== -1) return i; const nx = QORD.find(j => save.qp[j] !== -1 && !save.q.includes(j) && !tk.includes(j)); if (nx === undefined) return -1; tk.push(nx); return nx; }).filter(i => i >= 0); persist(); }

/* ---------- рушій ---------- */
const canvas = $('view');
let ren;
try { ren = new T.WebGLRenderer(Object.assign({ canvas, antialias: !(save.gfx === 1 || (save.gfx === 0 && save.lv > 2)), powerPreference: 'high-performance' }, window.__glx || {})); }
catch (e) { $('fatal').hidden = false; return; }
ren.outputEncoding = T.LinearEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.autoClear = false;
const touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
if (touch) { // на телефоні тінь читає карту 4 рази замість 17
  const k = T.ShaderChunk.shadowmap_pars_fragment, a = k.indexOf('shadow = (', k.indexOf('SHADOWMAP_TYPE_PCF )')), b = k.indexOf('#elif', a);
  if (a > 0 && b > a) T.ShaderChunk.shadowmap_pars_fragment = k.slice(0, a) + `vec2 sf=fract(shadowCoord.xy*shadowMapSize+.5); vec2 sb=(floor(shadowCoord.xy*shadowMapSize+.5)-.5)*texelSize;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(texelSize.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,texelSize.y),shadowCoord.z),texture2DCompare(shadowMap,sb+texelSize,shadowCoord.z),sf.x),sf.y);
` + k.slice(b);
}
const scene = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, .3, 900);
const calmMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

/* спільні уніформи */
const V3 = () => new T.Vector3(), U = {
  uT: { value: 0 }, uTop: { value: V3() }, uHor: { value: V3() }, uGlow: { value: V3() }, uSun: { value: V3() }, uFogD: { value: .006 },
  uDeep: { value: V3() }, uShal: { value: V3() }, uFoam: { value: V3() }, uLed: { value: Array.from({ length: LMAX }, () => new T.Vector4()) },
  uLedP: { value: new Float32Array(LMAX) }, uBase: { value: 0 }, uMap: { value: null }, uMapO: { value: new T.Vector2() }, uN: { value: null },
  uCloud: { value: 0 }, uStar: { value: 0 }, uFlash: { value: 0 }, uLamp: { value: V3() }, uLampP: { value: V3() }, uAmb: { value: V3() }, uLight: { value: V3() }, uBank: { value: V3() }, uPx: { value: 800 }, uRain: { value: 0 }, uLeaf: { value: new T.Vector3(1, 1, 1) }, uSnow: { value: 0 }, uHell: { value: V3() }, uSwell: { value: 0 }, uWide: { value: 0 }, uCam: { value: V3() }, uLite: { value: 0 }
};
/* безшовна текстура шуму: rg — нахил, b — хмарний шум, a — мереживо піни */
{
  const N = 256, h = new Float32Array(N * N), d = new Uint8Array(N * N * 4);
  const pn = (x, y, f, sd) => { const X = x / N * f, Y = y / N * f, i = Math.floor(X), j = Math.floor(Y); let u = X - i, v = Y - j; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); const g = (a, b) => hash((a % f) + sd * 91, (b % f) + sd * 17); return lerp(lerp(g(i, j), g(i + 1, j), u), lerp(g(i, j + 1), g(i + 1, j + 1), u), v); };
  const F = 9, pts = []; for (let j = 0; j < F; j++) for (let i = 0; i < F; i++) pts.push([(i + .15 + .7 * hash(i, j + 77)) / F, (j + .15 + .7 * hash(i + 55, j)) / F]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = pn(x, y, 6, 1) * .5 + pn(x, y, 13, 2) * .27 + pn(x, y, 29, 3) * .15 + pn(x, y, 61, 4) * .08;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4, gx = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], gy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
    const wx = x / N + (pn(x, y, 17, 6) - .5) * .06, wy = y / N + (pn(x, y, 17, 7) - .5) * .06; let a = 9, b = 9; const ci = Math.floor(wx * F), cj = Math.floor(wy * F);
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const I = ci + i, J = cj + j, q = pts[((J % F) + F) % F * F + ((I % F) + F) % F], dx = q[0] + Math.floor(I / F) - wx, dy = q[1] + Math.floor(J / F) - wy, dd = Math.hypot(dx, dy) * F; if (dd < a) { b = a; a = dd; } else if (dd < b) b = dd; }
    d[k] = clamp(.5 + gx * 6) * 255; d[k + 1] = clamp(.5 + gy * 6) * 255; d[k + 2] = clamp((h[y * N + x] - .25) * 2) * 255;
    d[k + 3] = clamp((1 - sst(0, .5, b - a)) * .75 + pn(x, y, 41, 8) * .35) * 255;
  }
  const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uN.value = t;
}
const SKY = `
uniform vec3 uTop,uHor,uGlow,uSun; uniform float uFlash,uFogD;
vec3 skyc(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uTop,1.-exp(-h*3.2)); float a=max(dot(d,uSun),0.);
 c+=uGlow*(pow(a,5.)*.18+pow(a,40.)*.3)*(1.-.5*h); return c+uFlash*.45; }
float fogf(float d){ float q=d*uFogD; return 1.-exp(-q*q); }`;
const RIV = `
#define LMAX ${LMAX}
uniform vec4 uLed[LMAX]; uniform float uLedP[LMAX]; uniform float uBase,uT;
float cxf(float s){return 9.*sin(s*.0105)+5.*sin(s*.023+1.3);} float hwf(float s){return 13.5+2.*sin(s*.017+.5);}
vec3 riv(float o,float s){ float y=uBase-${SLOPE}*s,t=0.,e=0.;
 for(int i=0;i<LMAX;i++){ vec4 l=uLed[i]; float d=s-l.x-l.w*o; float k=clamp(d/l.z,0.,1.); y-=l.y*k*k*(3.-2.*k);
  t+=uLedP[i]*exp(-max(d,0.)/13.)*smoothstep(-2.,2.,d); e+=step(.01,l.y)*smoothstep(-.6,.5,d)*exp(-max(d-.5,0.)/2.6); }
 return vec3(y,min(t,1.),min(e,1.)); }
uniform float uSwell,uWide;
float wav(float x,float s,float a){ return uSwell*(.6*sin(s*.13+uT*.9)+.5*sin(x*.1+s*.05-uT*.7))+a*(.5*sin(s*.62+.9*sin(x*.3+uT*.7)+uT*.9)+.3*sin(x*.8+s*.35-uT*1.3)+.25*sin(s*1.15-x*.55+uT*1.7)); }`;
const ampOf = t => .1 + .62 * t;

/* ---------- карта піни: каміння, вири, слід човна зверху ---------- */
const MW = 44, ML = 132, QMAX = 260;
const mapRT = new T.WebGLRenderTarget(touch ? 192 : 256, touch ? 480 : 640, { depthBuffer: false, magFilter: T.LinearFilter, minFilter: T.LinearFilter });
U.uMap.value = mapRT.texture;
const mapScene = new T.Scene(), mapCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const qGeo = new T.InstancedBufferGeometry();
qGeo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); qGeo.setIndex([0, 1, 2, 0, 2, 3]);
const qA = new T.InstancedBufferAttribute(new Float32Array(QMAX * 4), 4), qB = new T.InstancedBufferAttribute(new Float32Array(QMAX * 4), 4);
qA.setUsage(T.DynamicDrawUsage); qB.setUsage(T.DynamicDrawUsage); qGeo.setAttribute('qa', qA); qGeo.setAttribute('qb', qB);
const qMat = new T.ShaderMaterial({
  uniforms: { uMapO: U.uMapO, uT: U.uT }, depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
  vertexShader: `attribute vec4 qa,qb; varying vec2 vP; varying vec4 vB; uniform vec2 uMapO;
void main(){ vP=position.xy; vB=qb; float c=cos(qb.z),n=sin(qb.z); vec2 p=vec2(position.x*qa.z,position.y*qa.w); p=vec2(p.x*c-p.y*n,p.x*n+p.y*c)+qa.xy; gl_Position=vec4((p.x-uMapO.x)/${MW}.*2.,(p.y-uMapO.y)/${ML}.*2.-1.,0.,1.); }`,
  fragmentShader: `varying vec2 vP; varying vec4 vB; uniform float uT;
void main(){ vec4 o=vec4(0.); float k=vB.x,g=vB.y; vec2 p=vP;
 if(k<.5){ /* камінь: квадрат 3r × 5r, камінь у нижній частині */ vec2 q=vec2(p.x*3.,(p.y+.55)*5.); float d=length(q); float ring=smoothstep(1.75,1.0,d)*step(.0,1.);
  float pil=smoothstep(2.1,.9,length(q*vec2(.8,1.)+vec2(0.,.45)))*.8; float w=max(q.y,0.); float v=exp(-pow((abs(q.x)-.85-w*.22)/(.3+w*.09),2.))*smoothstep(-.2,.8,q.y)*(1.-smoothstep(2.5,7.4,w)); float in_=smoothstep(1.,.2,abs(q.x))*smoothstep(.4,1.4,q.y)*(1.-smoothstep(1.5,5.,w))*.45;
  o.r=(ring*.85+pil*.35+v*.75+in_)*g; o.g=pil*.55*g; o.a=smoothstep(2.,.7,length((q-vec2(.3,.2))*vec2(.9,1.)))*.45; }
 else if(k<1.5){ float d=length(p); float a=smoothstep(1.,.2,d); o.r=a*g; }
 else if(k<2.5){ float d=length(p); float an=atan(p.y,p.x); float sp=sin(an*3.+log(d+.05)*7.+uT*5.); float e=smoothstep(1.,.75,d); o.r=e*(smoothstep(.1,.9,sp)*.75*smoothstep(.12,.4,d)+smoothstep(.28,.1,d)*.4); o.b=smoothstep(1.,.0,d)*e; o.a=smoothstep(.55,.0,d)*.75; }
 else { float d=length(p); o.a=smoothstep(1.,.35,d)*g; }
 gl_FragColor=o; }`
});
const qMesh = new T.Mesh(qGeo, qMat); qMesh.frustumCulled = false; mapScene.add(qMesh);
let qn = 0;
function quad(x, s, w, l, kind, gain, rot = 0) { if (qn >= QMAX) return; const i = qn++ * 4, a = qA.array, b = qB.array; a[i] = x; a[i + 1] = s; a[i + 2] = w; a[i + 3] = l; b[i] = kind; b[i + 1] = gain; b[i + 2] = rot; b[i + 3] = 0; }

/* ---------- вода ---------- */
const rowsAt = []; { let z = -14; while (z < 56) { rowsAt.push(z); z += 1; } while (z < 116) { rowsAt.push(z); z += 2; } while (z < 300) { rowsAt.push(z); z += 6; } }
const water = (() => {
  const C = touch ? 28 : 34, pos = [], idx = [];
  rowsAt.forEach((z, j) => { for (let i = 0; i <= C; i++) { pos.push(i / C * 2 - 1, 0, z); if (j && i) { const a = j * (C + 1) + i, b = a - C - 1; idx.push(b - 1, b, a, b - 1, a, a - 1); } } });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new T.ShaderMaterial({
    uniforms: Object.assign({ uS: { value: 0 } }, U), side: T.DoubleSide,
    vertexShader: `${RIV}
uniform float uS; uniform vec3 uHell; uniform sampler2D uMap; uniform vec2 uMapO; varying vec3 vW,vN; varying vec4 vR;
float hgt(float o,float s,out vec3 r){ float x=cxf(s)+o; r=riv(o,s); vec2 u=vec2((x-uMapO.x)/${MW}.+.5,(s-uMapO.y)/${ML}.); vec4 m=texture2D(uMap,clamp(u,.002,.998))*step(u.y,1.)*step(0.,u.y); return r.x+wav(x,s,.1+.62*r.y)+m.g*.55-m.b*1.5-uHell.z*exp(-min(dot(vec2(x,s)-uHell.xy,vec2(x,s)-uHell.xy)*0.03219,30.)); }
void main(){ float s=position.z+uS; float w=hwf(s)*1.16; float ax=abs(position.x); float o=uWide>.5?sign(position.x)*(36.*ax+230.*ax*ax*ax*ax*ax):position.x*w; vec3 r,q; float h=hgt(o,s,r); float hx=hgt(o+.5,s,q),hs=hgt(o,s+.5,q); float dcx=(cxf(s+.5)-cxf(s))*2.; float gx=(hx-h)*2., gs=(hs-h)*2.-gx*dcx;
 vN=normalize(vec3(-gx,1.,gs)); vW=vec3(cxf(s)+o,h,-s); vR=vec4(r.y,r.z,o/hwf(s),h-r.x); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
    fragmentShader: `${SKY}
uniform sampler2D uMap,uN; uniform vec2 uMapO; uniform float uT,uRain,uLite,uWide; uniform vec3 uDeep,uShal,uFoam,uLamp,uLampP,uAmb,uLight,uBank; varying vec3 vW,vN; varying vec4 vR;
float cxf(float s){return 9.*sin(s*.0105)+5.*sin(s*.023+1.3);}
void main(){ float s=-vW.z; vec2 p=vec2(vW.x,s); vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
 vec2 u=vec2((p.x-uMapO.x)/${MW}.+.5,(s-uMapO.y)/${ML}.); vec4 m=texture2D(uMap,clamp(u,.002,.998))*smoothstep(1.,.86,u.y)*step(0.,u.y)*step(abs(u.x-.5),.5);
 float tb=vR.x, ed=vR.y; float fl=uT*(5.+tb*5.);
 vec4 a=texture2D(uN,vec2(p.x*.055,(s-uT*5.2)*.034)),b=texture2D(uN,vec2(p.x*.13+.3,(s-uT*8.5)*.075+p.x*.02)),c=vec4(.5); if(uLite<.5) c=texture2D(uN,vec2(p.x*.31-uT*.05,(s-uT*3.)*.27));
 float far=1./(1.+dist*.022); vec2 g=((a.rg-.5)*1.1+(b.rg-.5)*.9+(c.rg-.5)*.7*far)*(.55+tb*.8); g*=mix(.35,1.,far);
 vec3 N=normalize(vN+vec3(g.x,0.,-g.y)); N=normalize(mix(N,vec3(0.,1.,0.),clamp(dist*.0035,0.,.55)));
 float nv=max(dot(N,V),0.); float F=.03+.97*pow(1.-nv,4.6); vec3 R=reflect(-V,N); R.y=abs(R.y);
 vec3 rf=skyc(R); /* відбиття берегів */ float sd=sign(R.x); float edge=cxf(s+max(-R.z,0.)*18.)+sd*14.5; float tt=(edge-vW.x)/(abs(R.x)<.02?.02*sd:R.x); float by=R.y*tt; float bh=3.2+3.*texture2D(uN,vec2((s-R.z*tt)*.006+sd*.3,.37)).b; float bk=smoothstep(bh+1.4,bh-.8,by)*step(0.,tt); rf=mix(rf,mix(uBank,uHor,fogf(dist+tt)*.8),bk*.72*(1.-uWide));
 vec3 lit=uAmb*.62+uLight*.5; vec3 body=mix(uDeep,uShal,clamp(.18+vR.w*.55+ed*.45+tb*.22+(b.b-.5)*.45+m.g*.4,0.,1.)); 
 vec3 col=mix(body,rf,clamp(F,0.,.92)); 
 float sp=max(dot(R,uSun),0.); col+=uGlow*(pow(sp,260.)*2.4+pow(sp,32.)*.28)*(1.-m.a*.8);
 /* піна */ float shore=smoothstep(.86,1.01,abs(vR.z)+(a.b-.5)*.1)*(1.-uWide); float lace=texture2D(uN,vec2(p.x*.09+.1*g.x,(s-uT*6.5)*.055)).a; float lace2=b.a; if(uLite<.5) lace2=texture2D(uN,vec2(p.x*.21,(s-uT*4.)*.17)).a; float lc=mix(lace,lace2,.5)*.78+b.b*.3*a.b*1.4;
 float f=m.r+ed*(.62+.35*b.b)+tb*(.2+.55*smoothstep(.0,.55,vR.w)+.25*(a.b-.4))+shore*(.45+.4*tb)+smoothstep(.62,.95,a.b)*.12; f=clamp(f*(.72+.56*b.b),0.,1.25);
 float k=smoothstep(1.02-f,1.32-f,lc+.12); k=max(k,smoothstep(.85,1.25,f)*.7); vec3 fl2=clamp(uAmb*.75+uLight*.42,0.,1.); vec3 fc=uFoam*mix(vec3(dot(fl2,vec3(.333))),fl2,.7)*(.78+.3*max(dot(N,uSun),0.)+.34*(lace2-.35));
 col=mix(col,fc,k*.93); col*=1.-m.a*.42*(1.-k*.35);
 /* дощові кола */ if(uRain>.02){ float rr=texture2D(uN,p*.9+vec2(uT*3.1,uT*2.3)).a; col+=uFoam*smoothstep(.93,1.,rr)*.25*uRain*far; }
 /* ліхтар */ vec3 L=uLampP-vW; float ld=length(L); vec3 Hh=normalize(L/ld+V); col+=uLamp*(.55/(1.+ld*ld*.035)*(.25+k*.6)+pow(max(dot(N,Hh),0.),60.)*1.3/(1.+ld*.12));
 col+=uFlash*.12; vec3 dr=-V; dr.y=max(dr.y,0.); col=mix(col,skyc(normalize(dr)),fogf(dist)); gl_FragColor=vec4(col,1.); }`
  });
  const w = new T.Mesh(g, m); w.frustumCulled = false; w.renderOrder = 4; scene.add(w); return w;
})();

/* ---------- небо ---------- */
const sky = new T.Mesh(new T.SphereGeometry(600, 32, 20), new T.ShaderMaterial({
  uniforms: U, side: T.BackSide, depthWrite: false,
  vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; gl_Position.z=p.w*.99999; }`,
  fragmentShader: `${SKY}
uniform sampler2D uN; uniform float uT,uCloud,uStar,uLite; varying vec3 vD;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec3 d=normalize(vD); vec3 c=skyc(d); float a=dot(d,uSun); float day=1.-uStar;
 if(uStar>.02&&d.y>0.){ vec2 q=vec2(atan(d.x,-d.z)*60.,d.y*95.); vec2 id=floor(q); float r=h21(id); vec2 o=fract(q)-.5-(vec2(h21(id+7.),h21(id+19.))-.5)*.6; float tw=.65+.35*sin(uT*2.+r*90.); c+=vec3(.85,.92,1.)*step(.86,r)*smoothstep(.16*(.4+r*.6),.0,length(o))*tw*uStar*smoothstep(.02,.25,d.y)*(r-.8)*6.; }
 float disc=smoothstep(.9988,.9992,a); vec3 mo=vec3(.98,.97,.9)-.16*texture2D(uN,d.xy*3.).b; c=mix(c,mix(uGlow*.35+vec3(.72,.7,.62),mo,uStar),disc*(1.-uCloud*.75)); c+=uGlow*pow(max(a,0.),350.)*.5*(1.-uCloud*.6);
 if(d.y>.01){ vec2 q=d.xz/(d.y+.16); vec2 w=vec2(uT*.0016,uT*.0008); float n=texture2D(uN,q*.075+w).b*.62+texture2D(uN,q*.21-w*1.6+.4).b*.27+(uLite<.5?texture2D(uN,q*.55+w*2.).b:.5)*.13; float th=mix(.74,.24,uCloud); float cl=smoothstep(th,th+.3,n); float n2=texture2D(uN,(q+uSun.xz*.35)*.075+w).b; float li=clamp(.62+(n-n2)*1.5,0.,1.);
  vec3 cc=mix(mix(uTop,uHor,.38)*.8,mix(uHor,vec3(1.),.35*day)+uGlow*.22*pow(max(a,0.),3.),li); cc=mix(cc,mix(uTop,uHor,.35)*(.55+.55*li),max(uCloud-.75,0.)*3.6); c=mix(c,cc+uFlash*.6*n,cl*smoothstep(.01,.16,d.y)*.92); }
 gl_FragColor=vec4(c,1.); }`
}));
sky.frustumCulled = false; sky.renderOrder = 5; scene.add(sky);

/* далекі кручі */
const hills = [];
for (const [R0, k, hh, sd] of [[420, .82, 34, 3], [330, .66, 20, 9]]) {
  const pos = [], idx = [], n = 90; for (let i = 0; i <= n; i++) { const a = -2 + 4 * i / n, y = hh * (.35 + .65 * noise(i * .22, sd)) + 3 * hash(i, sd); pos.push(Math.sin(a) * R0, -60, -Math.cos(a) * R0, Math.sin(a) * R0, y, -Math.cos(a) * R0); if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2, i * 2 + 1, i * 2 - 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: Object.assign({ k: { value: k } }, U), side: T.DoubleSide, vertexShader: `varying vec3 vD; uniform float uBase; void main(){ vD=position; vec4 p=viewMatrix*vec4(position.x+cameraPosition.x,position.y+cameraPosition.y-9.,position.z+cameraPosition.z,1.); gl_Position=projectionMatrix*p; }`, fragmentShader: `${SKY} uniform float k; uniform vec3 uBank; varying vec3 vD; void main(){ vec3 d=normalize(vec3(vD.x,max(vD.y*.4,0.),vD.z)); gl_FragColor=vec4(mix(uBank*.8,skyc(d),k),1.); }` }));
  m.frustumCulled = false; m.renderOrder = 4.5; scene.add(m); hills.push(m);
}

/* ---------- світло і матеріал світу ---------- */
const hemi = new T.HemisphereLight(0xffffff, 0x888888, 1), sun = new T.DirectionalLight(0xffffff, 1), lamp = new T.PointLight(0xffb45e, 0, 24, 1.6);
sun.castShadow = true; sun.shadow.mapSize.set(touch ? 1024 : 2048, touch ? 1024 : 2048); { const c = sun.shadow.camera; c.left = c.bottom = -44; c.right = c.top = 44; c.near = 1; c.far = 220; } sun.shadow.bias = -.0012; sun.shadow.normalBias = .12;
scene.add(hemi, sun, sun.target, lamp);
function wmat(opt = {}, vert = '') {
  const m = new T.MeshLambertMaterial(Object.assign({ vertexColors: true, flatShading: true }, opt));
  m.onBeforeCompile = sh => {
    for (const k of ['uLeaf', 'uSnow', 'uTop', 'uHor', 'uGlow', 'uSun', 'uFlash', 'uFogD', 'uT', 'uCam']) sh.uniforms[k] = U[k];
    sh.vertexShader = 'uniform float uT,uSnow; uniform vec3 uLeaf;\nvarying vec3 vWp;\n' + (touch ? 'varying vec4 vFg; uniform vec3 uCam;\n' + SKY : '') + '\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vert).replace('#include <project_vertex>', `#include <project_vertex>
 vec4 wpp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wpp=instanceMatrix*wpp;
 #endif
 vWp=(modelMatrix*wpp).xyz;` + (touch ? ` { vec3 dv=vWp-uCam; float ds=length(dv); dv.y=max(dv.y,0.); vFg=vec4(skyc(normalize(dv)),fogf(ds)); }` : ''));
    if (touch) { sh.fragmentShader = 'varying vec4 vFg; uniform float uFlash;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', 'gl_FragColor.rgb+=gl_FragColor.rgb*uFlash*.8; gl_FragColor.rgb=mix(gl_FragColor.rgb,vFg.rgb,vFg.a);'); return; } // на телефоні туман рахуємо у вершинах
    sh.fragmentShader = 'varying vec3 vWp; uniform vec3 uCam;\n' + SKY + '\n' + sh.fragmentShader.replace('#include <dithering_fragment>', `vec3 dv=vWp-uCam; float ds=length(dv); dv.y=max(dv.y,0.); gl_FragColor.rgb+=gl_FragColor.rgb*uFlash*.8; gl_FragColor.rgb=mix(gl_FragColor.rgb,skyc(normalize(dv)),fogf(ds));`);
  };
  m.customProgramCacheKey = () => vert;
  return m;
}
const M = wmat(), MD = wmat({ side: T.DoubleSide }), MTree = wmat({}, `
 if(vColor.g>vColor.r) vColor.rgb=mix(vColor.rgb*uLeaf,vec3(.95,.97,1.),uSnow*clamp(normal.y*.9+.1,0.,.85));
 #ifdef USE_INSTANCING
 { float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2; float q=max(position.y-.6,0.); transformed.x+=sin(uT*1.3+ph)*q*q*.012; transformed.z+=cos(uT*1.1+ph)*q*q*.008; }
 #endif`);

/* ---------- збирання моделей ---------- */
const m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), v1 = V3(), v2 = V3(), v3 = V3();
const TR = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
function model(parts) { // [геометрія, колір | (x,y,z,i)=>rgb, матриця, розкид]
  const pos = [], col = []; let f = 0;
  for (const [g0, c, mat, jit = .05] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone(); const src = g.attributes.position.array.slice(); if (mat) g.applyMatrix4(mat); const p = g.attributes.position.array, fl = mat && mat.determinant() < 0;
    for (let i = 0; i < p.length; i += 9, f++) {
      const cc = typeof c === 'function' ? c((src[i] + src[i + 3] + src[i + 6]) / 3, (src[i + 1] + src[i + 4] + src[i + 7]) / 3, (src[i + 2] + src[i + 5] + src[i + 8]) / 3, f) : rgb(c), j = 1 + (hash(f, 5) - .5) * 2 * jit;
      for (const k of fl ? [0, 6, 3] : [0, 3, 6]) { pos.push(p[i + k], p[i + k + 1], p[i + k + 2]); col.push(cc[0] * j, cc[1] * j, cc[2] * j); }
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
const Box = (x, y, z) => new T.BoxGeometry(x, y, z), Cyl = (a, b, h, n = 6, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o), Cone = (r, h, n = 6) => new T.ConeGeometry(r, h, n), Ball = (r, d = 1) => new T.IcosahedronGeometry(r, d);
function boulder(seed, det = 2, cuts = 13) {
  const R = rng(seed), g = Ball(1, det), p = g.attributes.position, pl = [];
  for (let i = 0; i < cuts; i++) { const n = new T.Vector3(R() * 2 - 1, R() * 1.5 - .45, R() * 2 - 1).normalize(); pl.push([n, .62 + R() * .26]); }
  for (let i = 0; i < p.count; i++) { v1.fromBufferAttribute(p, i); for (const [n, d] of pl) { const k = v1.dot(n) - d; if (k > 0) v1.addScaledVector(n, -k); } p.setXYZ(i, v1.x * 1.12, v1.y, v1.z * 1.12); }
  return g;
}
const GR = [0xa8918a, 0x968a86, 0xb29c90, 0x877f7e].map(rgb), MOSS = rgb(0x8f9150);
const rockCol = (x, y, z, i) => { let c = GR[Math.floor(hash(i, 3) * 4)]; if (y > .45 && hash(i, 9) > .72) c = mixc(c, MOSS, .5); if (y < .17) c = mixc(c, rgb(0x3b3838), sst(.17, -.02, y) * .85); return mixc(c, [1, 1, 1], clamp(y) * .13); };
function fullN() { this.count = this.full; }
function setN(m, n, near = n) { m.full = n; m.count = m.castShadow ? near : n; m.visible = n > 0; if (m.shade) { m.shade.count = near; m.shade.full = 0; m.shade.visible = near > 0 && sun.castShadow; } } // near — скільки перших потрапляє в карту тіней
function sent(m, n) { if (n) { m.instanceMatrix.updateRange.count = n * 16; m.instanceMatrix.needsUpdate = true; } }
function shadowPool(src, geo) { // простіша подоба, яка лише кидає тінь: матриці спільні з видимою
  const m = new T.InstancedMesh(geo, src.material, 1); m.instanceMatrix = src.instanceMatrix; m.count = m.full = 0; m.onBeforeRender = fullN; m.frustumCulled = false; m.castShadow = true; m.visible = false; src.castShadow = false; src.shade = m; scene.add(m); return m;
}
function pool(geo, mat, n, sh = true) { const m = new T.InstancedMesh(geo, mat, n); m.count = m.full = 0; m.onBeforeRender = fullN; m.frustumCulled = false; m.castShadow = sh; m.receiveShadow = true; m.instanceMatrix.setUsage(T.DynamicDrawUsage); scene.add(m); return m; }
const MR = wmat(); const rockLow = [1, 2, 3, 4, 5].map(i => model([[boulder(i * 77 + 4, 1), rockCol, null, .07]])); const rocks = [1, 2, 3, 4, 5].map(i => pool(model([[boulder(i * 77 + 4), rockCol, null, .07]]), MR, 70)), rocksF = [0, 1].map(i => pool(rockLow[i], MR, 90, false)); rocks.forEach((m, i) => shadowPool(m, rockLow[i]));
const WOOD = 0x6b4a32, bark = (x, y, z, i) => mixc(rgb(0x7a563a), rgb(0x4c3628), hash(i, 2));
const logs = pool(model([[Cyl(.42, .5, 4.8, 8), bark, TR(0, .1, 0, 0, 0, PI / 2)], [Cyl(.4, .4, .06, 8), 0xd9b382, TR(2.42, .1, 0, 0, 0, PI / 2)], [Cyl(.48, .48, .06, 8), 0xd9b382, TR(-2.42, .1, 0, 0, 0, PI / 2)], [Cyl(.1, .16, .9, 5), bark, TR(.7, .65, .1, .3, 0, -.5)], [Cyl(.07, .13, .7, 5), bark, TR(-1, .55, -.1, -.4, 0, .4)]]), M, 14);
const coins = pool(model([[Cyl(.62, .62, .14, 14), 0xffc63a, TR(0, 0, 0, PI / 2), .02], [new T.TorusGeometry(.58, .09, 4, 14), 0xffe07a, null, .02], [Box(.12, .62, .2), 0xfff0b0, null, 0], [Box(.42, .12, .2), 0xfff0b0, TR(0, .1, 0), 0]]), wmat({ emissive: 0x6a4300 }), 90);
const kegs = pool(model([[new T.CylinderGeometry(.55, .55, 1.3, 10, 1), 0x9a6233, null, .1], [Cyl(.62, .62, .5, 10), 0x9a6233, null, .1], [Cyl(.63, .63, .1, 10), 0x2d2a2a, TR(0, .3, 0)], [Cyl(.63, .63, .1, 10), 0x2d2a2a, TR(0, -.3, 0)], [Cyl(.5, .5, .04, 10), 0x1c1614, TR(0, .66, 0)], [Box(.16, .03, .6), 0xffffff, TR(0, .69, 0), 0], [Box(.6, .03, .16), 0xffffff, TR(0, .69, 0), 0]]), wmat({ emissive: 0x2a1608 }), 4);

const rafts = pool(model([...[-1.5, -.9, -.3, .3, .9, 1.5].map((z, i) => [Cyl(.3, .33, 5.2, 7), bark, TR((i % 2) * .25, .12, z, 0, 0, PI / 2)]), ...[-1.6, 1.6].map(x => [Box(.16, .12, 3.7), 0xc9a06a, TR(x, .46, 0)]), [Cyl(.05, .05, 2.4, 5), WOOD, TR(-.3, 1.5, 0)], [Box(.05, .7, 1), 0xe8dcc0, TR(-.3, 2.3, .5), .02], [Box(.9, .5, .8), 0xa8743f, TR(1.2, .7, -.4)], [Cyl(.3, .3, .7, 8), 0x9a6233, TR(.6, .8, .8)]]), M, 8);
const charms = pool(model([[new T.TorusGeometry(.72, .1, 6, 20), 0xffd95a, null, .02], [Box(.17, 1.3, .14), 0xfff0b0, null, 0], [Box(1.3, .17, .14), 0xfff0b0, null, 0], ...[1, 3, 5, 7].map(k => [Box(.12, .5, .1), 0x8ff0dc, TR(Math.cos(k * PI / 4) * .42, Math.sin(k * PI / 4) * .42, 0, 0, 0, k * PI / 4 - PI / 2), 0]), [Ball(.22, 1), 0x8ff0dc, null, 0]]), wmat({ emissive: 0x7a5a10 }), 3);
const kobzas = pool(model([[Ball(.55, 2), 0xb5672c, TR(0, -.35, 0, 0, 0, 0, .95, 1.1, .5), .05], [Cyl(.5, .5, .06, 14), 0xe8b873, TR(0, -.35, .24, PI / 2), .02], [Cyl(.13, .13, .08, 8), 0x3a2014, TR(0, -.25, .27, PI / 2)], [Box(.14, 1.2, .1), 0x6a3a1c, TR(0, .65, .1)], [Box(.3, .3, .1), 0x6a3a1c, TR(0, 1.3, .06, -.3)], [Box(.03, 1.5, .03), 0xfff3cc, TR(.035, .35, .29), 0], [Box(.03, 1.5, .03), 0xfff3cc, TR(-.035, .35, .29), 0]]), wmat({ emissive: 0x3a2208 }), 3);
const arrows = pool(model([[Cyl(.03, .03, 1.5, 4), 0xd9b382, TR(0, 0, 0, PI / 2)], [Cone(.09, .3, 4), 0x8a8f96, TR(0, 0, -.85, -PI / 2)], [Box(.22, .02, .3), 0xf0e6d0, TR(0, 0, .65)], [Box(.02, .22, .3), 0xf0e6d0, TR(0, 0, .65)]]), M, 60);
const rings = new T.InstancedMesh(new T.RingGeometry(.86, 1, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .95, depthWrite: false, side: T.DoubleSide }), 16); rings.setColorAt(0, new T.Color(1, 0, 0)); rings.count = 0; rings.frustumCulled = false; rings.renderOrder = 6; scene.add(rings);
const bolt = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: 0xe8f2ff, side: T.DoubleSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); bolt.frustumCulled = false; bolt.visible = false; bolt.renderOrder = 7; scene.add(bolt); let boltT = 0;
function strikeBolt(x, y, z) { const p = []; let X = rnd(9), W = .1; const pt = []; for (let i = 0; i <= 12; i++) pt.push([X * (1 - i / 12) + (i && i < 12 ? rnd(1.7) : 0) * (1 - i / 14), 44 * (1 - i / 12)]); const seg = (a, b, w) => p.push(a[0] - w, a[1], 0, a[0] + w, a[1], 0, b[0] + w * .9, b[1], 0, a[0] - w, a[1], 0, b[0] + w * .9, b[1], 0, b[0] - w * .9, b[1], 0); for (let i = 0; i < 12; i++) { seg(pt[i], pt[i + 1], .3 - i * .012); if (i % 4 === 2) { let a = pt[i]; for (let j = 0; j < 3; j++) { const b = [a[0] + rnd(.4, 2.4) * (i % 8 === 2 ? 1 : -1), a[1] - rnd(2, 4)]; seg(a, b, .1); a = b; } } } bolt.geometry.dispose(); bolt.geometry = new T.BufferGeometry(); bolt.geometry.setAttribute('position', new T.Float32BufferAttribute(p, 3)); bolt.position.set(x, y, z); bolt.visible = true; boltT = .26; }

/* ---------- береги ---------- */
const CL = 40, SLOTS = 8, DCOL = [-3.5, -1.6, -.4, .5, 1.3, 2.3, 3.6, 5.4, 8, 11.5, 16, 22, 30, 41, 56, 80, 140], RS = 3.34;
const baseSm = s => (riverH(0, s - 12) + riverH(0, s - 4) + riverH(0, s + 4) + riverH(0, s + 12)) / 4;
const fortK = (sd, s) => sd > 0 ? 0 : Math.max(sst(34, 20, Math.abs(s - FORT[0])), sst(34, 20, Math.abs(s - FORT[1])));
const FORT = [STAGES[0].s0 + 46, END + 128];
const cliff0 = (sd, s) => 1.3 + 6.2 * Math.pow(noise(s * .021 + 7, sd * 40 + 100), 1.7) + 1.6 * noise(s * .11, sd * 9 + 50);
const cliff = (sd, s) => lerp(cliff0(sd, s), 2.6, fortK(sd, s));
function landY(sd, d, s, b = baseSm(s)) {
  const c = cliff(sd, s), k = sst(-.6, 3, d); let y = -3 + 3 * sst(-3.5, -.2, d) + c * k + (noise(s * .3, d * .7 + sd * 30) - .5) * 1.5 * k * (1 - sst(4, 12, d));
  const fk = fortK(sd, s) * (s > 400 ? 1 - sst(44, 60, d) : .8); y += sst(5, 70, d) * (1 - fk) * (4 + 15 * noise(s * .013 + 3, d * .02 + sd * 20)) + (noise(s * .08, d * .1 + sd * 70) - .5) * 1.8 * sst(3, 9, d) * (1 - (s > 400 ? fk : 0));
  return b + y;
}
const GRASS = [0x8a9a48, 0xa3a650, 0xb9ad58, 0x74893f].map(rgb), DRY = rgb(0xd2b866), CLIFF = [0xa98f86, 0x94857f, 0xb8a092, 0x857a78].map(rgb);
const AUT1 = rgb(0xc98a35), AUT2 = rgb(0xa8722e), SNOW = rgb(0xf2f6fb), SNOW2 = rgb(0xd5e0ee); const landGeo = [], decor = {};
const nR = Math.round(CL / RS), tri = nR * (DCOL.length - 1) * 2 * 2;
for (let i = 0; i < SLOTS; i++) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(tri * 9), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(tri * 9), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(tri * 9).fill(1), 3)); const m = new T.Mesh(g, MD); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = true; scene.add(m); landGeo.push({ g, m, c: null }); }
const leaf = (a, b) => (x, y, z, i) => mixc(rgb(a), rgb(b), clamp(hash(i, 1) * .6 + y * .25));
const DEC = {
  poplar: [16, MTree, [[Cyl(.16, .24, 1.6, 5), bark, TR(0, .7, 0)], [Ball(1, 1), leaf(0x4f7337, 0x86a24a), TR(0, 4.1, 0, 0, 0, 0, .95, 3.3, .95)], [Ball(1, 1), leaf(0x466a35, 0x7c9a46), TR(.25, 2.6, .1, 0, 1, 0, .8, 1.7, .8)]]],
  oak: [16, MTree, [[Cyl(.22, .36, 1.8, 6), bark, TR(0, .8, 0)], [boulder(41, 1, 6), leaf(0x5a7a35, 0x9aa94a), TR(0, 2.9, 0, 0, 0, 0, 1.7, 1.35, 1.6)], [boulder(42, 1, 6), leaf(0x4d6e33, 0x8a9d45), TR(.95, 2.4, .5, 0, 1, 0, 1.1, .95, 1.1)], [boulder(43, 1, 6), leaf(0x547435, 0x93a548), TR(-.9, 2.5, -.4, 0, 2, 0, 1.15, 1, 1.1)]]],
  bush: [26, MTree, [[boulder(51, 1, 6), leaf(0x68803a, 0xa8ad55), TR(0, .3, 0, 0, 0, 0, .9, .65, .8)], [boulder(52, 1, 6), leaf(0x5d7737, 0x9ba54c), TR(.6, .2, .3, 0, 0, 0, .55, .45, .55)]]],
  reed: [30, MTree, [0, 1, 2, 3, 4, 5, 6].flatMap(i => { const a = i * 2.4, r = .1 + i * .07, h = 1.5 + hash(i, 4) * 1.1; return [[Cyl(.015, .05, h, 3, true), 0x9aa050, TR(Math.cos(a) * r, h / 2, Math.sin(a) * r, Math.sin(a) * .16, 0, -Math.cos(a) * .16)], [Cyl(.065, .065, .34, 3, true), 0x6b4426, TR(Math.cos(a) * r * 1.6, h * .98, Math.sin(a) * r * 1.6)]]; })],
  stone: [16, MR, [[boulder(61, 1, 9), (x, y, z, i) => rockCol(x, y + .5, z, i), null, .07]]],
  hut: [2, M, [[Box(3.6, 1.7, 2.6), 0xf4eee0, TR(0, .85, 0), .02], [Box(3.7, .3, 2.7), 0x5a7fa8, TR(0, .15, 0)], [Cone(3.1, 1.9, 4), 0xc9a253, TR(0, 2.6, 0, 0, PI / 4, 0, 1, 1, .8), .09], [Box(.6, 1.15, .1), 0x4b6f8f, TR(.2, .6, 1.31)], [Box(.55, .5, .1), 0x39424c, TR(-1.05, .95, 1.31)], [Box(.55, .5, .1), 0x39424c, TR(1.2, .95, 1.31)], [Box(.4, 1, .4), 0xece4d2, TR(.8, 3, 0)]]],
  stack: [4, M, [[Ball(1, 1), 0xd8b45a, TR(0, .7, 0, 0, 0, 0, 1, 1.25, 1), .1], [Cyl(.05, .05, 1, 4), WOOD, TR(0, 2.1, 0)]]],
  baba: [1, M, [[boulder(71, 1, 3), 0x9c958c, TR(0, -.1, 0, 0, 0, 0, 1.6, .5, 1.6)], [Cyl(.36, .46, 1.7, 7), 0xb5ada2, TR(0, 1, 0)], [Ball(.33, 1), 0xb9b1a6, TR(0, 2.1, 0)], [Box(.8, .2, .3), 0xa8a096, TR(0, 1.05, .25)], [Cone(.36, .3, 7), 0xa29a90, TR(0, 2.42, 0)]]],
  tower: [1, M, [...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [Cyl(.11, .15, 5, 5), WOOD, TR(a * .85, 2.4, b * .85, b * -.09, 0, a * .09)]), [Box(2.2, .16, 2.2), 0x8a6242, TR(0, 4.7, 0)], [Box(2.2, .5, .1), 0x7b553a, TR(0, 5.1, 1.05)], [Box(2.2, .5, .1), 0x7b553a, TR(0, 5.1, -1.05)], [Box(.1, .5, 2.2), 0x7b553a, TR(1.05, 5.1, 0)], [Box(.1, .5, 2.2), 0x7b553a, TR(-1.05, 5.1, 0)], ...[[-1, -1], [1, 1], [1, -1], [-1, 1]].map(([a, b]) => [Cyl(.07, .07, 1.7, 4), WOOD, TR(a * .95, 5.6, b * .95)]), [Cone(1.9, 1.2, 4), 0xb9944c, TR(0, 7, 0, 0, PI / 4), .1]]],
  church: [1, M, [[Box(3.4, 3.2, 3.4), 0x8a623f, TR(0, 1.6, 0), .09], [Box(2.4, 2.6, 2.6), 0x80593a, TR(0, 1.3, 2.8), .09], [Box(2.4, 2.6, 2.6), 0x80593a, TR(0, 1.3, -2.8), .09], [Cone(2.7, 1.3, 4), 0x5b4431, TR(0, 3.8, 0, 0, PI / 4), .08], [Cyl(1.1, 1.3, 1.7, 8), 0x8a623f, TR(0, 5, 0), .08], [Ball(1.3, 2), 0x3f7f8f, TR(0, 6.5, 0, 0, 0, 0, 1, 1.05, 1), .05], [Cone(.4, 1.1, 8), 0x3f7f8f, TR(0, 8, 0)], ...[2.8, -2.8].flatMap(z => [[Cone(1.9, 1, 4), 0x5b4431, TR(0, 3, z, 0, PI / 4), .08], [Cyl(.65, .75, 1, 8), 0x8a623f, TR(0, 3.8, z)], [Ball(.78, 1), 0x3f7f8f, TR(0, 4.7, z)], [Cone(.25, .7, 6), 0x3f7f8f, TR(0, 5.6, z)], [Box(.07, .8, .07), 0xffd95a, TR(0, 6.2, z), 0], [Box(.45, .07, .07), 0xffd95a, TR(0, 6.3, z), 0]]), [Box(.1, 1.3, .1), 0xffd95a, TR(0, 9, 0), 0], [Box(.75, .1, .1), 0xffd95a, TR(0, 9.2, 0), 0], [Box(.8, 1.5, .1), 0x3a2a20, TR(1.72, .8, 0, 0, PI / 2)], [Box(.45, .7, .1), 0xffd98a, TR(1.72, 1.9, 1, 0, PI / 2), 0], [Box(.45, .7, .1), 0xffd98a, TR(1.72, 1.9, -1, 0, PI / 2), 0]]],
  mill: [1, M, [[Cyl(1.15, 1.7, 4.2, 8), 0x8a6a4c, TR(0, 2.1, 0), .1], [Cone(1.5, 1.5, 8), 0xb08d4d, TR(0, 4.9, 0), .1], [Box(.6, 1.2, .1), 0x4a3526, TR(0, .6, 1.62)], [Cyl(.12, .12, 1.2, 6), 0x4a3526, TR(0, 4.1, 1.5, PI / 2)]]]
};
const isleM = pool((() => { const at = (k, x, y, z, a, c) => DEC[k][2].map(([g, col, m, j]) => [g, col, TR(x, y, z, 0, a, 0, c).multiply(m || new T.Matrix4()), j]), sand = (x, y, z, i) => mixc(rgb(0xcdb78a), rgb(0xb59a70), hash(i, 2));
  return model([[Ball(1, 2), sand, TR(0, -.7, 0, 0, 0, 0, IW + .5, 1.35, IL + .5), .05], [boulder(37, 2, 9), (x, y, z, i) => mixc(rgb(0x7c9544), rgb(0xa9ad55), hash(i, 2)), TR(0, -.1, -.5, 0, 0, 0, 2.5, 1.55, 9.4), .05], ...at('oak', -.3, 1, -1.5, 1, 1.35), ...at('oak', .6, .9, -6, 2.4, 1), ...at('bush', -.9, 1, 3, 1, 1.1), ...at('bush', 1.1, .9, 1.6, 4, .9), ...at('reed', -2.4, .2, 6.6, 0, .8), ...at('reed', 2.5, .2, 5, 1, .75), ...at('reed', 1.8, .2, -9, 2, .8), [boulder(63, 1, 8), rockCol, TR(.5, .1, 11.9, 0, 0, 0, 1.5, .9, 1.5)], [boulder(64, 1, 8), rockCol, TR(-2.3, .1, 8.6, 0, 0, 0, 1, .7, 1.1)], [boulder(65, 1, 8), rockCol, TR(2.6, .1, -6.4, 0, 0, 0, 1.1, .8, 1.3)]]); })(), MTree, 3);
const isleF = pool(model([[Cyl(.07, .1, 5, 5), 0x6a4630, TR(0, 3, 10.4)], [(() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, .75, 0, 0, -.75, 0, 2.9, 0, 0], 3)); return g; })(), 0xd02a3c, TR(.05, 4.7, 10.4), 0]]), MD, 3, false);
const LOW = { // далекі дерева й тіні: учетверо менше граней
  poplar: [[Cyl(.16, .24, 1.6, 3, true), bark, TR(0, .7, 0)], [Ball(1, 0), leaf(0x4f7337, 0x86a24a), TR(0, 4.1, 0, 0, 0, 0, 1.05, 3.5, 1.05)], [Ball(1, 0), leaf(0x466a35, 0x7c9a46), TR(.25, 2.6, .1, 0, 1, 0, .9, 1.8, .9)]],
  oak: [[Cyl(.22, .36, 1.8, 3, true), bark, TR(0, .8, 0)], [boulder(41, 0, 6), leaf(0x5a7a35, 0x9aa94a), TR(0, 2.9, 0, 0, 0, 0, 1.9, 1.5, 1.8)], [boulder(42, 0, 6), leaf(0x4d6e33, 0x8a9d45), TR(.95, 2.4, .5, 0, 1, 0, 1.25, 1.1, 1.25)], [boulder(43, 0, 6), leaf(0x547435, 0x93a548), TR(-.9, 2.5, -.4, 0, 2, 0, 1.3, 1.1, 1.25)]],
  bush: [[boulder(51, 0, 6), leaf(0x68803a, 0xa8ad55), TR(0, .3, 0, 0, 0, 0, 1, .75, .9)], [boulder(52, 0, 6), leaf(0x5d7737, 0x9ba54c), TR(.6, .2, .3, 0, 0, 0, .62, .5, .62)]],
  stone: [[boulder(61, 0, 9), (x, y, z, i) => rockCol(x, y + .5, z, i), TR(0, 0, 0, 0, 0, 0, 1.08), .07]]
};
for (const k in DEC) { const [n, mat, parts] = DEC[k]; const p = pool(model(parts), mat, n * SLOTS, k !== 'reed'); decor[k] = { n, p, l: Array.from({ length: SLOTS }, () => []) }; if (LOW[k]) { const g = model(LOW[k]); decor[k].f = pool(g, mat, n * SLOTS, false); shadowPool(p, g); } }
let decoDirty = true; const ordC = []; function packDecor() {
  decoDirty = false; const o = landGeo.map((l, k) => [l.c, k]).filter(q => q[0] !== null).sort((a, b) => a[0] - b[0]); ordC.length = 0; for (const q of o) ordC.push(q[0]);
  for (const k in decor) { const D = decor[k]; let c = 0; D.cum = [0]; for (const q of o) { for (const m of D.l[q[1]]) D.p.setMatrixAt(c++, m); D.cum.push(c); } sent(D.p, c); D.all = c; if (D.f) { let i = 0; for (let j = o.length - 1; j >= 0; j--) for (const m of D.l[o[j][1]]) D.f.setMatrixAt(i++, m); sent(D.f, i); } } // далекі лежать навпаки: від найдальших
}
const chunksTo = s => { let n = 0; while (n < ordC.length && ordC[n] * CL < s) n++; return n; };
function cullDecor(S) { // далі за туман не малюємо, тінь лише від близького
  if (sea) { for (const k in decor) { setN(decor[k].p, 0); if (decor[k].f) setN(decor[k].f, 0); } setN(mills, 0); fort.visible = false; return; } setN(mills, SLOTS);
  const a = chunksTo(S + 1.5 / U.uFogD.value), n = chunksTo(S + 66), q = chunksTo(S + 62), lod = save.gfx !== 2;
  for (const k in decor) { const D = decor[k]; if (D.f) { const e = lod ? Math.min(a, q) : a; setN(D.p, D.cum[e], D.cum[n]); setN(D.f, lod ? D.all - D.cum[e] : 0); } else setN(D.p, D.cum[k === 'reed' ? Math.min(a, q + 1) : a], D.cum[n]); }
  for (const l of landGeo) l.m.castShadow = l.c * CL < S + 66; fort.visible = fortC === FORT[0] && fortC > S - 60 && fortC < S + 340; fort.castShadow = fortC < S + 110;
}
const sailGeo = model([0, 1, 2, 3].flatMap(i => { const r = i * PI / 2; return [[Box(.1, 3.1, .08), WOOD, new T.Matrix4().makeRotationZ(r).multiply(TR(0, 1.6, 0))], [Box(.62, 2.3, .03), 0xf1e6cc, new T.Matrix4().makeRotationZ(r).multiply(TR(.34, 1.9, .02, 0, .16)), .03]]; }));
const mills = pool(sailGeo, MD, SLOTS); const millAt = Array.from({ length: SLOTS }, () => null); setN(mills, SLOTS);
/* Січ на Хортиці та фортеця Кодак */
const fort = (() => {
  const parts = []; for (let i = 0; i < 34; i++) { const x = -13.6 + i * .82; parts.push([Cyl(.38, .42, 3.6, 6), bark, TR(x, 1.4, 6)], [Cone(.38, .7, 6), 0xb08a5e, TR(x, 3.5, 6)]); }
  for (let i = 0; i < 15; i++) for (const x of [-14, 13.8]) parts.push([Cyl(.38, .42, 3.6, 6), bark, TR(x, 1.4, 5.4 - i * .82)], [Cone(.38, .7, 6), 0xb08a5e, TR(x, 3.5, 5.4 - i * .82)]);
  for (const x of [-14, 0, 13.8]) parts.push([Box(3, 6, 3), 0x7c583b, TR(x, 2.6, 6), .1], [Box(3.8, 1.5, 3.8), 0x8d6644, TR(x, 6.1, 6), .1], [Cone(3.1, 2.6, 4), 0x9b7a48, TR(x, 8.1, 6, 0, PI / 4), .1], [Cyl(.06, .06, 2.2, 4), WOOD, TR(x, 10.2, 6)], [Box(1.7, .9, .05), 0xb3203a, TR(x + .9, 10.8, 6), .02], [Box(.7, .6, .1), 0x2a2220, TR(x, 6.2, 7.92)]);
  parts.push([Box(1.8, 2.8, .2), 0x3a2a20, TR(0, .9, 7.5)], [Box(5, 3, 4), 0xf3ecdc, TR(-6, 2.2, -1), .02], [Cone(4.2, 2.6, 4), 0xc6a052, TR(-6, 5, -1, 0, PI / 4), .08], [Box(3.4, 5, 3.4), 0xf6f0e2, TR(6, 3, -2), .02], [Cone(3, 1.6, 4), 0x4c7a62, TR(6, 6.2, -2, 0, PI / 4)], [Cyl(.9, .9, 1.5, 8), 0xf6f0e2, TR(6, 7.2, -2), .02], [Ball(1.15, 2), 0x4c7a62, TR(6, 8.5, -2, 0, 0, 0, 1, 1.1, 1)], [Cone(.4, 1.3, 8), 0xe5b53a, TR(6, 10, -2)]);
  const m = new T.Mesh(model(parts), M); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m;
})();
const CHURCH = [STAGES[1].s0 + 50, STAGES[3].s0 + 60, STAGES[5].s0 + 50, STAGES[7].s0 + 40, END + 260];
const fires = Array.from({ length: SLOTS }, () => []);
function* fillChunk(slot, c) { // по дрібці на кадр, щоб не було ривків
  const L = landGeo[slot]; L.c = c; const p = L.g.attributes.position.array, q = L.g.attributes.color.array; let i = 0; const s0 = c * CL;
  const rowsB = []; for (let r = 0; r <= nR; r++) rowsB.push(baseSm(s0 + r * CL / nR));
  for (const sd of [-1, 1]) {
    const V = []; for (let r = 0; r <= nR; r++) { const row = []; V.push(row); for (let j = 0; j < DCOL.length; j++) { const gs = Math.round((s0 + r * CL / nR) * 10), e = r && r < nR ? 1 : 0, big = DCOL[j] > 1 ? 1 : 0; const s = s0 + r * CL / nR + e * big * (hash(gs, j + 9) - .5) * 1.7, d = DCOL[j] + big * (hash(gs, j * 7 + sd) - .5) * Math.min(1.6, DCOL[j] * .25); row.push([cx(s) + sd * (hw(s) + d), landY(sd, d, s, rowsB[r]), -s, d]); } if (r % 3 === 2) yield; }
    for (let r = 0; r < nR; r++) for (let j = 0; j < DCOL.length - 1; j++) {
      const a = V[r][j], b = V[r][j + 1], e = V[r + 1][j], f = V[r + 1][j + 1], fl = (r + j) & 1;
      for (const t of fl ? [[a, b, f], [a, f, e]] : [[a, b, e], [b, f, e]]) {
        const [A, B, C] = t; v1.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); v2.set(C[0] - A[0], C[1] - A[1], C[2] - A[2]); v3.crossVectors(v1, v2).normalize(); const up = Math.abs(v3.y), d = (A[3] + B[3] + C[3]) / 3, h = hash(Math.round(A[2] * 7), j * 3 + (t[1] === f ? 1 : 0) + sd);
        const rel = (A[1] + B[1] + C[1]) / 3 - rowsB[r]; let g = GRASS[Math.floor(h * 4)]; g = mixc(g, DRY, clamp(noise(-A[2] * .05, d * .08 + sd * 5) * 1.5 - .45) * .85); let k = CLIFF[Math.floor(h * 4)]; k = mixc(k, rgb(0x4a4240), sst(1, -.1, rel) * .7);
        let c3; if (season === 1) { g = mixc(g, h > .5 ? AUT1 : AUT2, .62); c3 = mixc(k, g, sst(.68, .86, up) * sst(1.2, 3.2, d)); } else if (season === 2) { c3 = mixc(mixc(k, SNOW, .12), mixc(SNOW, SNOW2, h), sst(.5, .74, up) * sst(-.2, .9, rel)); } else c3 = mixc(k, g, sst(.68, .86, up) * sst(1.2, 3.2, d)); const j2 = .94 + h * .12;
        for (const v of t) { p[i] = v[0]; p[i + 1] = v[1]; p[i + 2] = v[2]; q[i] = c3[0] * j2; q[i + 1] = c3[1] * j2; q[i + 2] = c3[2] * j2; i += 3; }
      }
      if (j === DCOL.length - 2) yield;
    }
  }
  L.g.attributes.position.needsUpdate = L.g.attributes.color.needsUpdate = true;
  // декор
  const R = rng(c * 7919 + 13), r = (a, b) => a + R() * (b - a), wood = noise(c * .37, 8);
  const inFort = s => FORT.some(f => Math.abs(s - f) < 26);
  const nl = {}; const put = function* (k, f) { const l = nl[k] = []; for (let i = 0; i < decor[k].n; i++) { const m = f(i); if (m) l.push(m); if (i % 6 === 5) yield; } };
  const at = (sd, d, s, sc, sy = sc, sink = .15) => new T.Matrix4().compose(new T.Vector3(cx(s) + sd * (hw(s) + d), landY(sd, d, s) - sink, -s), new T.Quaternion().setFromEuler(new T.Euler(0, r(0, TAU), 0)), new T.Vector3(sc, sy, sc));
  const S = () => s0 + r(0, CL), side = () => R() < .5 ? -1 : 1, free = (sd, s, d) => !(sd < 0 && inFort(s) && d < 46);
  const scat = (prob, d0, d1, a, b) => () => { if (R() > prob) return null; const sd = side(), s = S(), d = d0 + (d1 - d0) * Math.pow(R(), 1.6), k = r(a, b); return free(sd, s, d) ? at(sd, d, s, k, k * r(.85, 1.2)) : null; };
  yield* put('poplar', scat(.25 + wood * .5, 9, 62, .8, 1.45)); yield* put('oak', scat(.3 + wood * .6, 7, 58, .8, 1.5)); yield* put('bush', scat(.75, 4.4, 30, .6, 1.3));
  yield* put('stone', () => { const sd = side(), s = S(), k = r(.7, 2.2); return at(sd, r(-.6, 5), s, k, k * r(.6, 1), k * .25); });
  yield* put('reed', i => { if (noise(c * .8 + 3, 2) < .38) return null; const sd = i % 3 ? 1 : -1, s = s0 + (i * 1.3 + r(0, 3)) % CL, k = r(.75, 1.25), d = r(-.5, .5); return new T.Matrix4().compose(new T.Vector3(cx(s) + sd * (hw(s) + d - .5), riverH(sd * hw(s), s) - .15, -s), new T.Quaternion().setFromEuler(new T.Euler(0, r(0, 6), 0)), new T.Vector3(k, k, k)); });
  const vill = hash(c, 31) > .72, vsd = hash(c, 5) > .5 ? 1 : -1;
  yield* put('hut', i => { const s = s0 + 10 + i * 14, d = 17 + i * 3; if (!vill || !free(vsd, s, d)) return null; const m = new T.Matrix4().compose(new T.Vector3(cx(s) + vsd * (hw(s) + d), landY(vsd, d, s) - .3, -s), new T.Quaternion().setFromEuler(new T.Euler(0, -vsd * .5 + i * .3, 0)), new T.Vector3(1.15, 1.15, 1.15)); return m; });
  yield* put('stack', () => { if (!vill && R() > .25) return null; const sd = vill ? vsd : side(), s = S(), d = r(11, 34); return free(sd, s, d) ? at(sd, d, s, r(.9, 1.4)) : null; });
  yield* put('baba', () => { if (hash(c, 77) < .78) return null; const sd = side(), s = S(), d = 6.5; if (!free(sd, s, d)) return null; const m = at(sd, d, s, 1.25); return m; });
  yield* put('tower', () => { if (hash(c, 88) < .84) return null; const sd = side(), s = s0 + 20; return free(sd, s, 8) ? at(sd, 8, s, 1, 1, .4) : null; });
  yield* put('church', () => { const i = c * CL + 20, on = CHURCH.some(q => Math.abs(q - i) <= CL / 2); if (!on) return null; const s = s0 + 20, d = 12; return new T.Matrix4().compose(new T.Vector3(cx(s) + (hw(s) + d), landY(1, d, s) - .5, -s), new T.Quaternion().setFromEuler(new T.Euler(0, PI + .25, 0)), new T.Vector3(1.25, 1.25, 1.25)); });
  millAt[slot] = null; yield* put('mill', () => { if (hash(c, 99) < .76) return null; const sd = -vsd, s = s0 + 22, d = 14; if (!free(sd, s, d)) return null; const pz = new T.Vector3(cx(s) + sd * (hw(s) + d), landY(sd, d, s) - .3, -s), a = -sd * .35; millAt[slot] = { p: pz, a }; return new T.Matrix4().compose(pz, new T.Quaternion().setFromEuler(new T.Euler(0, a, 0)), new T.Vector3(1.35, 1.35, 1.35)); });
  fires[slot] = []; if (hash(c, 12) > .4) { const s = s0 + 16, sd = vsd; fires[slot].push(new T.Vector3(cx(s) + sd * (hw(s) + 5.5), landY(sd, 5.5, s) + .5, -s)); } if (vill) for (let i = 0; i < 2; i++) { const s = s0 + 10 + i * 14, d = 17 + i * 3; fires[slot].push(new T.Vector3(cx(s) + vsd * (hw(s) + d - .3), landY(vsd, d, s) + 1.1, -s + 1.7)); }
  for (const k in nl) decor[k].l[slot] = nl[k]; decoDirty = true;
}
let fortC = null, gen = null;
function updLand(S) {
  if (sea) { gen = null; return; }
  const c0 = Math.floor((S - 26) / CL);
  if (warm) gen = null;
  for (let i = 0; gen && i < 2; i++) if (gen.next().done) gen = null;
  if (!gen) for (let c = c0; c < c0 + SLOTS; c++) { const k = ((c % SLOTS) + SLOTS) % SLOTS; if (landGeo[k].c !== c) { const g = fillChunk(k, c); if (warm) for (const _ of g); else { gen = g; break; } } } if (decoDirty && !gen) packDecor();
  const f = S < 400 ? FORT[0] : FORT[1]; if (f !== fortC) { fortC = f; const d = 15, x = cx(f) - hw(f) - d; let y = -1e9; for (const q of [-12, 0, 12]) y = Math.max(y, landY(-1, d - 6, f + q)); fort.position.set(x, y - .7, -f); fort.rotation.y = PI / 2; fort.visible = f === FORT[0]; }
}
let warm = true;

/* ---------- чайка ---------- */
let boatM, hullTris = 0; const boat = new T.Group(), hullG = new T.Group(); boat.add(hullG); scene.add(boat);
const beam = t => .98 * Math.pow(1 - Math.pow(Math.abs(t), 2.7), .62), sheer = t => .62 + .55 * Math.pow(Math.abs(t), 3.2);
{
  const L = 3.7, nl = 22, ns = 7, pos = [], pt = (t, k, inn) => { const b = beam(t) * (inn ? .86 : 1), a = k * PI / 2, y0 = -.42 + .5 * Math.pow(Math.abs(t), 4), y1 = sheer(t); return [Math.sin(a) * b, lerp(y0 + (inn ? .16 : 0), y1, 1 - Math.pow(Math.cos(a), .75)), t * L]; };
  for (const inn of [0, 1]) for (let i = 0; i < nl; i++) for (let j = -ns; j < ns; j++) { const a = pt(i / nl * 2 - 1, j / ns, inn), b = pt((i + 1) / nl * 2 - 1, j / ns, inn), c = pt((i + 1) / nl * 2 - 1, (j + 1) / ns, inn), d = pt(i / nl * 2 - 1, (j + 1) / ns, inn); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  const parts = [[hg, (x, y, z, i) => { const s = Math.floor((y + .5) * 6); return mixc(rgb(0x5a3a26), rgb(0x80573a), hash(s, 4) * .8 + (y > .4 ? .2 : 0)); }, null, .06]];
  for (const sd of [-1, 1]) { // очеретяні в'язанки вздовж бортів — прикмета чайки
    const c = []; for (let i = 0; i <= 12; i++) { const t = -.86 + 1.72 * i / 12; c.push(new T.Vector3(sd * (beam(t) + .17), sheer(t) - .2, t * L)); } const cur = new T.CatmullRomCurve3(c);
    parts.push([new T.TubeGeometry(cur, 30, .235, 7), (x, y, z, i) => mixc(rgb(0xd9b765), rgb(0xb8923f), hash(i >> 1, 6)), null, .08]);
    for (let i = 0; i < 9; i++) { const q = cur.getPoint(.06 + .11 * i); parts.push([new T.TorusGeometry(.25, .045, 5, 9), 0x5e4327, TR(q.x, q.y, q.z)]); }
  }
  for (let i = 0; i < 6; i++) { const t = -.6 + i * .235; parts.push([Box(beam(t) * 1.7, .07, .26), 0xa77a4c, TR(0, .36, t * L)]); }
  parts.push([Cyl(.07, .1, 3.9, 6), 0x7a5637, TR(0, 2.05, -.75)], [Cyl(.05, .05, 2.6, 5), 0x7a5637, TR(0, 3.15, -.72, 0, .25, PI / 2)], [Cyl(.15, .15, 2.3, 7), 0xf0e6cf, TR(0, 3.02, -.72, 0, .25, PI / 2), .05], ...[-.8, -.3, .3, .8].map(k => [Cyl(.165, .165, .07, 7), 0x8b6a45, TR(k, 3.02, -.72 - k * .25, 0, .25, PI / 2)]));
  parts.push([Cone(.16, .8, 5), 0x7a5637, TR(0, 1.42, -3.72, -.5)], [Ball(.17, 1), 0xd9a441, TR(0, 1.8, -3.93)], [Cyl(.11, .13, .8, 7), 0x3a3b40, TR(0, .98, -2.75, PI / 2 - .08), .02], [Box(.3, .25, .5), 0x5c4029, TR(0, .75, -2.6)]);
  parts.push([Cyl(.03, .03, .75, 4), 0x33302e, TR(.3, 1.5, 3.25)], [Box(.26, .34, .26), 0xffd98a, TR(.3, 1.72, 3.25), 0], [Cone(.22, .2, 4), 0x33302e, TR(.3, 1.98, 3.25, 0, PI / 4)]);
  const m = new T.Mesh(model(parts), MD); m.castShadow = m.receiveShadow = true; hullG.add(m); boatM = m; hullTris = nl * ns * 2 * 2;
}
function cossack(shirt, hat, face = 0xd9a07c) {
  const p = [[Cyl(.17, .25, .56, 7), shirt, TR(0, .3, 0), .04], [Cyl(.255, .26, .1, 7), 0xb3203a, TR(0, .08, 0)], [Ball(.17, 2), face, TR(0, .74, 0), .02], [Box(.24, .05, .06), 0x3a2618, TR(0, .7, -.165)], [Cyl(.055, .065, .42, 5), shirt, TR(.23, .42, -.18, 1.15, 0, .15), .04], [Cyl(.055, .065, .42, 5), shirt, TR(-.23, .42, -.18, 1.15, 0, -.15), .04], [Ball(.065, 0), face, TR(.2, .33, -.4)], [Ball(.065, 0), face, TR(-.2, .33, -.4)]];
  if (hat) p.push([Cyl(.17, .19, .16, 8), 0x33302f, TR(0, .87, 0), .12], [Cone(.15, .3, 7), hat, TR(.05, 1.03, .06, .5, 0, -.3)]); else p.push([Box(.07, .05, .2), 0x2b1c14, TR(0, .915, .03)], [Box(.055, .26, .05), 0x2b1c14, TR(.05, .82, .165, .2, 0, .25)]);
  return model(p);
}
const men = pool((() => { const g = cossack(0xf3ecdc, 0), h = model([[new T.CylinderGeometry(.34, .34, 1, 9), 0x9a6233, TR(0, .05, -.38, 0, 0, PI / 2), .1], [Cyl(.06, .05, .8, 5), 0xf3ecdc, TR(.34, .95, -.02, 0, 0, -.5)], [Ball(.09, 0), 0xd9a07c, TR(.54, 1.32, -.02)]]), j = new T.BufferGeometry(); for (const k of ['position', 'color', 'normal']) j.setAttribute(k, new T.Float32BufferAttribute([...g.attributes[k].array, ...h.attributes[k].array], 3)); return j; })(), M, 4);
const crew = [], oars = [];
{
  const look = [[0xf3ecdc, 0], [0xe9e2d0, 0xb3203a], [0x4e7aa6, 0], [0xf6f0e2, 0], [0xc9574a, 0x2f6b8c], [0xf0e8d6, 0], [0xe9e2d0, 0], [0x6f8f4e, 0xb3203a], [0xf6f0e2, 0x2f6b8c], [0xefe6d2, 0]];
  const oarG = model([[Cyl(.035, .045, 3, 5), 0xb98d5b, TR(1.05, 0, 0, 0, 0, PI / 2)], [Box(.7, .035, .24), 0xd3a970, TR(2.75, 0, 0)]]);
  for (let i = 0; i < 10; i++) { const t = -.5 + (i >> 1) * .235, sd = i & 1 ? 1 : -1, c = new T.Mesh(cossack(...look[i]), M); c.position.set(sd * beam(t) * .47, .38, t * 3.7 + .1); c.castShadow = true; hullG.add(c); crew.push(c); const o = new T.Mesh(oarG, M), g = new T.Group(); g.position.set(sd * (beam(t) * .8), .78, t * 3.7 - .3); if (sd < 0) g.rotation.y = PI; g.add(o); o.castShadow = true; hullG.add(g); oars.push({ o, sd }); }
}
const helmG = HELS.map(h => cossack(...h.a)), helm = new T.Mesh(helmG[0], M); helm.position.set(0, .72, 2.75); helm.scale.setScalar(1.22); helm.castShadow = true; hullG.add(helm);
const rudder = new T.Mesh(model([[Cyl(.045, .05, 3, 5), 0xb98d5b, TR(0, -.35, .95, -1.15)], [Box(.05, .3, .75), 0xd3a970, TR(0, -.98, 2.35, .42)]]), M); rudder.position.set(0, 1.25, 2.9); hullG.add(rudder);
const flagK = []; const flag = (() => { const g = new T.PlaneGeometry(2.1, .95, 28, 14).toNonIndexed(), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, e = Math.abs(y) > .39 || x < -.96, an = Math.atan2(y, x + .2), st = Math.hypot(x + .2, y) < .17 + .1 * Math.max(0, Math.cos(an * 8)); for (let k = 0; k < 3; k++) { c.push(1, 1, 1); flagK.push(e ? 1 : st ? 2 : 0); } } for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 1.05; if (x > 1.9) p.setX(i, x - (.38 - Math.abs(p.getY(i)) * .8)); else p.setX(i, x); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const m = new T.Mesh(g, wmat({ side: T.DoubleSide, flatShading: true }, 'transformed.z+=sin(position.x*3.4-uT*8.)*.16*position.x; transformed.y+=sin(position.x*2.2-uT*6.)*.06*position.x-position.x*.06;')); m.position.set(0, 3.55, -.75); m.rotation.y = -1.0; m.castShadow = true; hullG.add(m); return m; })();

function paint(l) {
  const L = LOOKS[l] || LOOKS[0], f = flag.geometry.attributes, A = rgb(L.f), E = rgb(L.e), S = rgb(L.s);
  for (let i = 0; i < f.position.count; i++) { const k = flagK[i]; f.color.setXYZ(i, ...(k === 1 ? E : k === 2 ? S : A)); } f.color.needsUpdate = true;
  const p = boatM.geometry.attributes.position, c = boatM.geometry.attributes.color; if (!boatM.base) boatM.base = c.array.slice();
  for (let t = 0; t < hullTris; t++) { const y = (p.getY(t * 3) + p.getY(t * 3 + 1) + p.getY(t * 3 + 2)) / 3, on = L.h && y > -.02; for (let k = 0; k < 3; k++) { const i = (t * 3 + k) * 3, j = .9 + hash(t, 21) * .16; if (on) { const q = rgb(L.h); c.array[i] = q[0] * j; c.array[i + 1] = q[1] * j; c.array[i + 2] = q[2] * j; } else for (let z = 0; z < 3; z++) c.array[i + z] = boatM.base[i + z]; } }
  c.needsUpdate = true;
}

/* ---------- турецька галера ---------- */
const gal = new T.Group(), galIn = new T.Group(); gal.add(galIn); gal.visible = false; scene.add(gal); const galOars = [];
{
  const L = 9, nl = 20, ns = 6, pos = [], bw = t => 2.5 * Math.pow(1 - Math.pow(Math.abs(t < 0 ? t : t * .8), 3), .55), sh = t => 1.5 + (t > 0 ? 1.5 * t * t : .9 * t * t), pt = (t, k) => { const a = k * PI / 2; return [Math.sin(a) * bw(t), lerp(-.8, sh(t), 1 - Math.pow(Math.cos(a), .8)), t * L]; };
  for (let i = 0; i < nl; i++) for (let j = -ns; j < ns; j++) { const a = pt(i / nl * 2 - 1, j / ns), b = pt((i + 1) / nl * 2 - 1, j / ns), c = pt((i + 1) / nl * 2 - 1, (j + 1) / ns), d = pt(i / nl * 2 - 1, (j + 1) / ns); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  const P = [[hg, (x, y, z, i) => y > 1.25 ? rgb(0xd9a23a) : y > .75 ? rgb(0x2f6b57) : mixc(rgb(0x6b2a22), rgb(0x8a3a2c), hash(i, 4)), null, .06], [Box(4.3, .12, 15), 0xb08a5c, TR(0, 1.15, -.5), .08]];
  // кормова надбудова, вікна, гармати до нас
  P.push([Box(4.1, 2, 3.2), 0x8a3a2c, TR(0, 2.3, 7.2), .05], [Box(4.5, .22, 3.6), 0xd9a23a, TR(0, 3.35, 7.2)], [Cyl(2.2, 2.2, 3.7, 12), 0xa8243a, TR(0, 3.3, 7.2, PI / 2, 0, 0, 1, 1, .62), .04], [Box(4.3, .18, .2), 0xd9a23a, TR(0, 1.5, 8.85)], ...[-1.35, 0, 1.35].map(x => [Box(.75, .8, .1), 0xffd98a, TR(x, 2.5, 8.84), 0]), ...[-1.1, 1.1].flatMap(x => [[Cyl(.24, .3, 1.3, 9), 0x2c2d31, TR(x, 1.25, 9, PI / 2), .02], [Cyl(.34, .34, .18, 9), 0x3c3d42, TR(x, 1.25, 9.6, PI / 2), .02]]));
  for (const sd of [-1, 1]) P.push([Cyl(.05, .07, 1.5, 5), 0x3a2a20, TR(sd * 1.9, 4.1, 8.8)], [Box(.42, .55, .42), 0xffc45a, TR(sd * 1.9, 5, 8.8), 0], [Cone(.36, .3, 4), 0xd9a23a, TR(sd * 1.9, 5.45, 8.8, 0, PI / 4)]);
  for (const [z, h] of [[2.2, 9.5], [-3.6, 8]]) P.push([Cyl(.12, .2, h, 7), 0x6a4630, TR(0, 1 + h / 2, z)], [Cyl(.08, .1, h * 1.15, 5), 0x6a4630, TR(.35, h * .8, z + .25, .1, 0, -.72)], [Ball(.2, 1), 0xffd23c, TR(0, h + 1.15, z)]);
  P.push([Cone(.3, 4, 6), 0x6a4630, TR(0, 2.2, -10.4, -PI / 2 + .15)]);
  const m = new T.Mesh(model(P), MD); m.castShadow = true; galIn.add(m);
  const sg = new T.BufferGeometry(), sp = [], sc = []; // косі вітрила з півмісяцем
  for (const [z, h, w] of [[2.2, 9.5, 5.4], [-3.6, 8, 4.6]]) { const A = [-w * .78, h * .42, z + .3], B = [w * .9, h * 1.18, z + .3], C = [w * .62, 2.6, z + .9], N = 12; const q = (a, b) => [A[0] + (B[0] - A[0]) * a + (C[0] - A[0]) * b, A[1] + (B[1] - A[1]) * a + (C[1] - A[1]) * b, A[2] + (C[2] - A[2]) * b + Math.sin(a * 3.1) * Math.sin(b * 3.1) * 1.5]; for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) for (const t of i + j < N - 1 ? [[[i, j], [i + 1, j], [i, j + 1]], [[i + 1, j], [i + 1, j + 1], [i, j + 1]]] : [[[i, j], [i + 1, j], [i, j + 1]]]) { const v = t.map(([a, b]) => q(a / N, b / N)), u = (v[0][0] + v[1][0] + v[2][0]) / 3 - w * .28, y = (v[0][1] + v[1][1] + v[2][1]) / 3 - h * .74, r = Math.hypot(u, y), r2 = Math.hypot(u - .38, y - .12), cr = r < 1.15 && r2 > .88; for (const k of v) { sp.push(...k); sc.push(...rgb(cr ? 0xf7e2a0 : (i + j) % 4 === 0 ? 0xb5283c : 0xe9dcc4)); } } }
  sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); sg.setAttribute('color', new T.Float32BufferAttribute(sc, 3)); sg.computeVertexNormals(); const sm = new T.Mesh(sg, MD); sm.castShadow = true; galIn.add(sm);
  const og = model([[Cyl(.05, .06, 5, 4), 0xa8804f, TR(2.3, 0, 0, 0, 0, PI / 2)], [Box(1, .05, .3), 0xc9a06a, TR(4.9, 0, 0)]]); for (let i = 0; i < 18; i++) { const sd = i & 1 ? 1 : -1, g = new T.Group(), o = new T.Mesh(og, M); g.position.set(sd * 2.2, 1.1, -5.5 + (i >> 1) * 1.25); if (sd < 0) g.rotation.y = PI; g.add(o); galIn.add(g); galOars.push({ o, sd }); }
  const fl = new T.Mesh((() => { const g = new T.PlaneGeometry(2.4, 1.3, 12, 6).toNonIndexed(), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, r = Math.hypot(x, y), k = r < .45 && Math.hypot(x - .17, y) > .33; for (let z = 0; z < 3; z++) c.push(...rgb(k ? 0xfff0c8 : 0x1f7a52)); } for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + 1.2); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; })(), wmat({ side: T.DoubleSide }, 'transformed.z+=sin(position.x*2.8-uT*7.)*.18*position.x;')); fl.position.set(0, 10.2, 2.2); fl.rotation.y = -.5; galIn.add(fl);
}
const balls = pool(model([[Ball(.42, 1), 0x24252a, null, .03]]), M, 24), powders = pool(model([[new T.CylinderGeometry(.55, .55, 1.25, 10, 1), 0xa8243a, null, .08], [Cyl(.62, .62, .46, 10), 0xa8243a, null, .08], [Cyl(.63, .63, .1, 10), 0xe8b53c, TR(0, .3, 0)], [Cyl(.63, .63, .1, 10), 0xe8b53c, TR(0, -.3, 0)], [Cyl(.05, .05, .5, 4), 0xf3ecdc, TR(0, .85, 0, .2)], [Ball(.13, 0), 0xffb03a, TR(.02, 1.1, .06), 0]]), wmat({ emissive: 0x3a0c08 }), 3);

/* скриня зі скарбом і сом-велетень */
const chests = pool(model([[Box(1.3, .7, .85), 0x7a4a2a, null, .08], [new T.CylinderGeometry(.43, .43, 1.3, 9, 1, false, 0, PI), 0x8a5632, TR(0, .35, 0, 0, 0, PI / 2), .08], [Box(.1, .74, .9), 0xffcf5a, TR(-.42, 0, 0), 0], [Box(.1, .74, .9), 0xffcf5a, TR(.42, 0, 0), 0], [Box(.26, .3, .1), 0xffe9a0, TR(0, .28, .46), 0]]), wmat({ emissive: 0x4a2c08 }), 3, false);
const somM = new T.Mesh(model([
  [Ball(1, 2), (x, y, z, i) => y < -.25 ? [.82, .8, .7] : mixc(rgb(0x3f4a44), rgb(0x2a3336), hash(i, 2)), TR(0, 0, 0, 0, 0, 0, 1.05, .92, 2.9), .08], [Ball(1, 2), (x, y, z, i) => y < -.2 ? [.86, .82, .72] : mixc(rgb(0x46524b), rgb(0x303a3a), hash(i, 2)), TR(0, .02, -2.1, 0, 0, 0, 1.25, .78, 1.15), .08],
  [Box(1.9, .16, .5), 0x8c2f38, TR(0, -.18, -3.06), 0], [Cone(.75, 2.2, 5), 0x2f3a3b, TR(0, 0, 3.3, PI / 2, 0, 0, .5, 1, 1.25)], [Cone(1, 1.5, 4), 0x38464a, TR(0, 0, 4.3, -PI / 2, 0, 0, .16, 1, 1.35)], [Cone(.5, 1, 4), 0x38464a, TR(0, .95, -.3, .5, 0, 0, .2, 1, 1)],
  ...[-1, 1].flatMap(d => [[Cyl(.03, .08, 2.6, 4), 0x59655c, TR(d * 1.75, .1, -2.9, 0, d * .35, d * -1.35)], [Ball(.17, 1), 0xffd35a, TR(d * .82, .42, -2.75), 0], [Ball(.08, 0), 0x101010, TR(d * .87, .45, -2.9), 0], [Cone(.5, 1.1, 4), 0x38464a, TR(d * 1.25, -.2, -.9, .4, 0, d * 1.9, 1, 1, .25)]])
]), MD); somM.frustumCulled = false; somM.visible = false; somM.castShadow = false; scene.add(somM); let som = null;

/* турецькі кочерми в морі */
const hullK = pool((() => {
  const L = 5.2, nl = 14, ns = 5, pos = [], bw = t => 1.75 * Math.pow(1 - Math.pow(Math.abs(t), 2.6), .6), pt = (t, k) => { const a = k * PI / 2; return [Math.sin(a) * bw(t), lerp(-.7, 1.05 + .95 * t * t, 1 - Math.pow(Math.cos(a), .8)), t * L]; };
  for (let i = 0; i < nl; i++) for (let j = -ns; j < ns; j++) { const a = pt(i / nl * 2 - 1, j / ns), b = pt((i + 1) / nl * 2 - 1, j / ns), c = pt((i + 1) / nl * 2 - 1, (j + 1) / ns), d = pt(i / nl * 2 - 1, (j + 1) / ns); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  return model([[hg, (x, y, z, i) => y > 1 ? rgb(0xd8b06a) : y > .6 ? rgb(0x2c6f86) : mixc(rgb(0x6a4630), rgb(0x8a6040), hash(i, 4)), null, .06], [Box(2.9, .1, 8), 0xb98d5b, TR(0, .8, 0), .08], [Box(2.5, 1.1, 1.9), 0x8a5a38, TR(0, 1.5, 3.4), .06], [Box(2.8, .14, 2.2), 0xd8b06a, TR(0, 2.1, 3.4)], [Box(.6, .5, .1), 0xffd98a, TR(.6, 1.6, 4.36), 0], [Box(.6, .5, .1), 0xffd98a, TR(-.6, 1.6, 4.36), 0], [Cyl(.1, .16, 6.4, 6), 0x6a4630, TR(0, 3.8, -.6)], [Box(.9, .6, .9), 0xa8743f, TR(.5, 1.2, 1.2)], [Box(.7, .5, .7), 0x9a6233, TR(-.6, 1.1, -2.2)], [Cone(.18, 2.2, 5), 0x6a4630, TR(0, 1.9, -5.8, -PI / 2 + .25)]]);
})(), MD, 6);
const sailK = pool((() => { const g = new T.BufferGeometry(), p = [], c = [], A = [-3.1, 2.1, -.3], Bb = [2.5, 7.6, -.3], C = [2.4, 1.7, .2], N = 8, q = (a, b) => [A[0] + (Bb[0] - A[0]) * a + (C[0] - A[0]) * b, A[1] + (Bb[1] - A[1]) * a + (C[1] - A[1]) * b, A[2] + (C[2] - A[2]) * b + Math.sin(a * 3.1) * Math.sin(b * 3.1) * 1.4];
  for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) for (const t of i + j < N - 1 ? [[[i, j], [i + 1, j], [i, j + 1]], [[i + 1, j], [i + 1, j + 1], [i, j + 1]]] : [[[i, j], [i + 1, j], [i, j + 1]]]) for (const [a, b] of t) { p.push(...q(a / N, b / N)); c.push(1, 1, 1); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g; })(), wmat({ side: T.DoubleSide, emissive: 0x1c1712 }), 6); sailK.setColorAt(0, new T.Color(1, 1, 1));

/* турецька фортеця: Очаків і Кафа; бастіони гавані; світло вартових */
const STONE = (x, y, z, i) => mixc(rgb(0xb9a890), rgb(0x94866f), hash(i, 6));
const castle = (() => {
  const tw = (x, z, a, h) => [[Cyl(a, a * 1.12, h, 9), STONE, TR(x, h / 2 + 3, z), .05], [Cyl(a * 1.18, a * 1.05, 1.3, 9), STONE, TR(x, h + 3.4, z), .05], [Cone(a * 1.1, a * 1.3, 9), 0x8a3a34, TR(x, h + 4 + a * .65, z), .06]], W = [[-17, 8, 4, 10], [17, 8, 4, 10], [-22, -10, 3.4, 9], [22, -10, 3.4, 9], [-5.5, 11, 2.6, 8], [5.5, 11, 2.6, 8]];
  const P = [[Cyl(33, 38, 7, 14), (x, y, z, i) => mixc(rgb(0x8f8268), rgb(0xa59a72), hash(i, 3)), TR(0, 0, -6, 0, 0, 0, 1, 1, .8), .06], ...W.flatMap(w => tw(...w)), [Box(23, 6.5, 2), STONE, TR(-5.6, 6, 9.4)], [Box(23, 6.5, 2), STONE, TR(5.6, 6, 9.4)], [Box(2, 6.5, 18), STONE, TR(-19.5, 6, -1, 0, -.27)], [Box(2, 6.5, 18), STONE, TR(19.5, 6, -1, 0, .27)], [Box(5, 5, 1), 0x3c2c22, TR(0, 5.4, 10.8)], [Cyl(2.5, 2.5, 1, 10), 0x3c2c22, TR(0, 7.9, 10.8, PI / 2)],
    [Box(11, 6, 10), 0xd9cdb4, TR(0, 8, -8), .03], [Ball(5, 1), 0x5d8f9a, TR(0, 11.4, -8, 0, 0, 0, 1, .8, 1), .04], [Cyl(.9, 1.1, 20, 7), 0xe2d8c0, TR(-8.5, 13, -8), .02], [Cone(1.2, 3.6, 7), 0x5d8f9a, TR(-8.5, 24.6, -8)], [Cyl(1.5, 1.2, .7, 7), 0xcfc3a8, TR(-8.5, 19.5, -8)], [Cyl(.9, 1.1, 17, 7), 0xe2d8c0, TR(9, 11.5, -10), .02], [Cone(1.2, 3.2, 7), 0x5d8f9a, TR(9, 21.5, -10)], [Cyl(1.5, 1.2, .7, 7), 0xcfc3a8, TR(9, 17, -10)]];
  for (let i = 0; i < 12; i++) { const a = hash(i, 11) * 30 - 15, z = -14 - hash(i, 12) * 12, h = 2.4 + hash(i, 13) * 2.4; P.push([Box(4.2, h, 3.6), i % 3 ? 0xd8c8a8 : 0xc4ae8c, TR(a, 3.5 + h / 2, z), .04], [Cone(3.2, 1.6, 4), 0xa5553c, TR(a, 4.3 + h, z, 0, PI / 4), .06]); }
  const m = new T.Mesh(model(P), M); m.frustumCulled = false; m.castShadow = false; m.visible = false; scene.add(m); return m;
})(), castleLights = [[-17, 11, 12], [17, 11, 12], [0, 9, 11.6], [-5, 8, 11.4], [5, 8, 11.4], [-8.5, 20, -8], [9, 17.5, -10], [-22, 10, -7], [22, 10, -7]];
const bastM = pool(model([[boulder(91, 1, 8), rockCol, TR(0, -.4, 0, 0, 0, 0, 5.2, 1.9, 5.2), .07], [Cyl(3, 3.5, 5, 9), STONE, TR(0, 3, 0), .05], [Cyl(3.5, 3.1, 1, 9), STONE, TR(0, 5.9, 0), .05], ...[0, 1, 2, 3, 4, 5].map(i => [Box(1.1, .8, .6), STONE, TR(Math.sin(i * 1.047) * 3.1, 6.7, Math.cos(i * 1.047) * 3.1, 0, i * 1.047), .05]), [Cyl(.34, .42, 2.2, 7), 0x2c2d31, TR(0, 3.4, 3.6, PI / 2), .02], [Cyl(.34, .42, 2.2, 7), 0x2c2d31, TR(1.9, 3.4, 3.1, PI / 2, 0, -.5), .02], [Cyl(.34, .42, 2.2, 7), 0x2c2d31, TR(-1.9, 3.4, 3.1, PI / 2, 0, .5), .02], [Cyl(.08, .1, 4.4, 5), 0x6a4630, TR(0, 8, 0)]]), M, 4), bastF = pool(model([[Box(2.4, 1.3, .06), 0xffffff, TR(1.25, 9.5, 0), 0]]), MD, 4); bastF.setColorAt(0, new T.Color(1, 1, 1));
const beamM = new T.InstancedMesh((() => { const g = new T.CircleGeometry(1, 26).rotateX(-PI / 2), c = []; for (let i = 0; i < g.attributes.position.count; i++) { const k = i ? .1 : .62; c.push(k, k * .8, k * .42); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; })(), new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }), 6); beamM.count = 0; beamM.frustumCulled = false; beamM.renderOrder = 6; beamM.visible = false; scene.add(beamM); const guardGlow = [];

/* птахи */
const birds = pool((() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.42, .07, 0, .3, -.07, 0, .3, 0, .02, -.22, 1.5, 0, .12, .06, .02, .1, 0, .02, -.22, -.06, .02, .1, -1.5, 0, .12], 3)); g.setAttribute('color', new T.Float32BufferAttribute(new Array(27).fill(.97), 3)); g.computeVertexNormals(); return g; })(), wmat({ side: T.DoubleSide, emissive: 0x333333 }, `
 #ifdef USE_INSTANCING
 transformed.y+=abs(position.x)*sin(uT*7.+instanceMatrix[3].y*3.)*.55;
 #endif`), 12, false);

/* ---------- бризки, іскри, дощ ---------- */
const PN = 900, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 4), ps = new Float32Array(PN), parts = Array.from({ length: PN }, () => ({ l: 0 })); let pi = 0;
const pGeo = new T.BufferGeometry(); pGeo.setAttribute('position', new T.BufferAttribute(pp, 3).setUsage(T.DynamicDrawUsage)); pGeo.setAttribute('col', new T.BufferAttribute(pc, 4).setUsage(T.DynamicDrawUsage)); pGeo.setAttribute('sz', new T.BufferAttribute(ps, 1).setUsage(T.DynamicDrawUsage));
const pVS = `attribute vec4 col; attribute float sz; varying vec4 vC; uniform float uPx; void main(){ vC=col; vec4 p=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(sz*uPx/max(-p.z,.5),160.); }`;
const pts = new T.Points(pGeo, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: pVS, fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.35,d)*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a); }` })); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts);
function spark(x, y, z, vx, vy, vz, l, sz, c, a = .9, gr = 14) { const p = parts[pi = (pi + 1) % PN]; Object.assign(p, { x, y, z, vx, vy, vz, l, L: l, sz, c, a, gr }); }
const rnd = (a = 1, b) => b === undefined ? (Math.random() * 2 - 1) * a : a + Math.random() * (b - a);
function splash(x, y, z, n, pow, vz = 0) { const f = foamC; for (let i = 0; i < n; i++) spark(x + rnd(.6), y + .1, z + rnd(.8), rnd(pow * .7), rnd(pow * .35, pow), rnd(pow * .6) + vz, rnd(.35, .9), rnd(.07, .24), f, .85); }
let foamC = [1, 1, 1];
/* вогники */
const GN = 90, gp = new Float32Array(GN * 3), gc = new Float32Array(GN * 4), gs = new Float32Array(GN), gGeo = new T.BufferGeometry(); gGeo.setAttribute('position', new T.BufferAttribute(gp, 3).setUsage(T.DynamicDrawUsage)); gGeo.setAttribute('col', new T.BufferAttribute(gc, 4).setUsage(T.DynamicDrawUsage)); gGeo.setAttribute('sz', new T.BufferAttribute(gs, 1).setUsage(T.DynamicDrawUsage));
const glow = new T.Points(gGeo, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: pVS, fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(1.-d,0.); gl_FragColor=vec4(vC.rgb*(a*a*.75+smoothstep(.22,.05,d)),vC.a); }` })); glow.frustumCulled = false; glow.renderOrder = 9; scene.add(glow);
const rain = (() => { const n = 700, p = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); p.set([x, y, z, x, y, z + 2], i * 6); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const m = new T.LineSegments(g, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `uniform float uT; varying float vA; void main(){ float e=step(1.5,position.z); vec3 p=vec3(position.xy,position.z-e*2.); vec3 b=vec3(44.,26.,44.); vec3 v=vec3(5.,-34.,9.); vec3 w=p*b+v*uT; w=mod(w-cameraPosition+b*.5,b)-b*.5+cameraPosition; w-=v*e*.022; vA=1.-e; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, fragmentShader: `uniform float uRain; uniform vec3 uFoam; varying float vA; void main(){ gl_FragColor=vec4(uFoam,uRain*.42*vA); }` })); m.frustumCulled = false; m.renderOrder = 7; scene.add(m); return m; })();

for (const m of [hullK, sailK, bastM, bastF, logs, coins, kegs, rafts, charms, kobzas, arrows, men, balls, powders, birds, ...oars.map(q => q.o), ...galOars.map(q => q.o)]) m.castShadow = false; // вода тіні не приймає, тож вони лише зайва робота

/* ---------- звук: усе синтезується на льоту ---------- */
const snd = (() => {
  let A = null, out, water, waterF, rainG, muted = false, notes = [], nx = 0, step = 0, mel = 5, bar = [];
  try { muted = localStorage.getItem('porohy-mute') === '1'; } catch (e) { }
  const SC = [0, 2, 3, 6, 7, 9, 10]; // думний лад (український дорійський)
  const hz = d => 146.83 * Math.pow(2, (SC[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7)) / 12);
  function init() {
    if (A) { if (A.state === 'suspended') A.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { build(AC); } catch (e) { A = null; console.warn("Звук недоступний", e); }
  }
  function build(AC) {
    A = new AC(); out = A.createGain(); out.gain.value = muted ? 0 : .8; const cp = A.createDynamicsCompressor(); out.connect(cp); cp.connect(A.destination);
    const sr = A.sampleRate, nb = A.createBuffer(1, sr * 3, sr), d = nb.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * .985 + (Math.random() * 2 - 1) * .1; d[i] = b; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[d.length - 4000 + i] * (1 - k); }
    const loop = (type, f, g) => { const s = A.createBufferSource(); s.buffer = nb; s.loop = true; s.loopEnd = 3 - 4000 / sr; const F = A.createBiquadFilter(); F.type = type; F.frequency.value = f; const G = A.createGain(); G.gain.value = g; s.connect(F); F.connect(G); G.connect(out); s.start(); return [G, F]; };
    [water, waterF] = loop('lowpass', 600, .3);[rainG] = loop('highpass', 2500, 0);
    for (let k = -7; k < 14; k++) { const f = hz(k), N = Math.round(22050 / f), len = Math.round(22050 * 1.7), bf = A.createBuffer(1, len, 22050), o = bf.getChannelData(0), ring = Float32Array.from({ length: N }, () => Math.random() * 2 - 1); for (let q = 0; q < 2; q++) for (let i = 0; i < N; i++) ring[i] = (ring[i] + ring[(i + 1) % N]) / 2; let j = 0; for (let i = 0; i < len; i++) { const v = ring[j], n = (j + 1) % N; ring[j] = (v + ring[n]) * .4985; o[i] = v * Math.min(1, i / 30) * (1 - i / len); j = n; } notes[k] = bf; }
    nx = A.currentTime + .1;
  }
  const pluck = (k, t, g) => { const s = A.createBufferSource(); s.buffer = notes[clamp(k, -7, 13)]; const G = A.createGain(); G.gain.value = g; s.connect(G); G.connect(out); s.start(t); };
  function tone(f0, f1, len, g, type = 'sine', t = A.currentTime) { const o = A.createOscillator(), G = A.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); G.gain.setValueAtTime(.0001, t); G.gain.linearRampToValueAtTime(g, t + .008); G.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(G); G.connect(out); o.start(t); o.stop(t + len + .02); }
  function hiss(len, f, g, q = .8, t = A.currentTime) { const n = Math.floor(A.sampleRate * len), b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(); F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; G.gain.value = g; s.buffer = b; s.connect(F); F.connect(G); G.connect(out); s.start(t); }
  const on = f => (...a) => { if (A && A.state === 'running' && !muted) f(...a); };
  return {
    init, get muted() { return muted; },
    mute(m) { muted = m; try { localStorage.setItem('porohy-mute', m ? '1' : '0'); } catch (e) { } if (A) out.gain.setTargetAtTime(m ? 0 : .8, A.currentTime, .05); },
    sleep(v) { if (A) v ? A.suspend() : A.resume(); },
    coin: on(c => { tone(hz(9 + c % 6), hz(9 + c % 6) * 1.01, .22, .16, 'triangle'); tone(hz(9 + c % 6) * 2, hz(9 + c % 6) * 2, .3, .06); }),
    near: on(() => { hiss(.35, 1500, .3); tone(hz(7), hz(11), .16, .09, 'triangle'); }),
    hit: on(() => { tone(130, 38, .4, .7); hiss(.3, 420, 1.1); hiss(.14, 1900, .5, 2); }),
    splash: on(k => { hiss(.7, 700, .45 * k, .5); tone(90, 45, .25, .3 * k); }),
    keg: on(() => { [0, 2, 4, 7].forEach((k, i) => pluck(k + 4, A.currentTime + i * .07, .5)); }),
    zap: on(() => { hiss(.25, 3200, 1.3, .6); tone(900, 60, .3, .35, 'sawtooth'); hiss(1.8, 130, 2, .4); }),
    arrows: on(() => { for (let i = 0; i < 5; i++) hiss(.16, 2400 + i * 300, .28, 4, A.currentTime + i * .05); }),
    thud: on(() => { for (let i = 0; i < 4; i++) tone(210 - i * 20, 90, .09, .3, 'triangle', A.currentTime + i * .05); }),
    charm: on(() => { [0, 4, 7, 9, 11, 14].forEach((k, i) => { tone(hz(k + 4), hz(k + 4), .5, .09, 'triangle', A.currentTime + i * .06); }); }),
    kobza: on(() => { [4, 7, 9, 11, 9, 11, 13].forEach((k, i) => pluck(k, A.currentTime + i * .085, .5)); }),
    smash: on(() => { tone(170, 45, .3, .6); hiss(.35, 900, .9, .7); }),
    gun: on(() => { tone(150, 42, .28, .5); hiss(.22, 1500, .7, .6); }),
    cannon: on(() => { tone(85, 30, .5, .55); hiss(.5, 500, .8, .5); }),
    gull: on(v => { const t = A.currentTime, n = 2 + (Math.random() * 2 | 0), f = rnd(1050, 1350); for (let i = 0; i < n; i++) tone(f * 1.25, f * .78, .24, .035 * v, 'triangle', t + i * .3); }),
    bell: on(v => { for (const [m, g, l] of [[1, .1, 2.6], [2.02, .05, 1.8], [2.76, .035, 1.2], [5.4, .012, .6]]) tone(196 * m, 195 * m, l, g * v); }),
    horn: on(() => { tone(150, 196, .9, .16, 'sawtooth'); tone(151.5, 197, .9, .1, 'sawtooth'); }),
    thunder: on(() => { hiss(2.6, 110, 2.2, .4); hiss(.4, 900, .5, .4); }),
    boom: on(() => { tone(95, 30, .6, .6); hiss(.8, 1200, .25, .4); }),
    card: on(() => { tone(82, 52, .7, .55); tone(82, 52, .7, .45, 'sine', A.currentTime + .28); [0, 4, 7].forEach((k, i) => pluck(k, A.currentTime + .1 + i * .09, .5)); }),
    win: on(() => { [0, 2, 4, 7, 9, 11, 14].forEach((k, i) => pluck(k, A.currentTime + i * .13, .6)); }),
    lose: on(() => { [7, 5, 3, 2, 0].forEach((k, i) => pluck(k, A.currentTime + .25 + i * .2, .55)); }),
    tick(tb, rn, drive) {
      if (!A || A.state !== 'running') return; const t = A.currentTime; water.gain.setTargetAtTime(.24 + tb * .75, t, .2); waterF.frequency.setTargetAtTime(420 + tb * 1500, t, .2); rainG.gain.setTargetAtTime(rn * .9, t, .4);
      if (nx < t) nx = t + .05; const e = 60 / (88 + drive * 34) / 2 * (season === 1 ? 1.1 : 1);
      while (nx < t + .25) { // кобза, бас і тулумбас
        const b = step % 8, m = (step >> 3) % 4, r0 = [0, 0, 3, 4][m];
        if (b === 0) { if ((step >> 3) % 8 < 4 || !bar.length) { if (m === 0 || m === 2) bar = Array.from({ length: 8 }, (_, i) => { mel = clamp(mel + Math.round(rnd(2.4)), 2, 11); return i % 2 && Math.random() < .42 ? null : mel; }); } }
        const sh = season === 1 ? -2 : season === 2 ? 2 : 0; const k = m === 3 && b > 5 ? (b === 6 ? 7 : null) : bar[b]; if (k != null) { pluck(k + sh, nx, .2 + .06 * (b % 4 === 0)); if (b % 4 === 0) pluck(k + sh - 2, nx + .012, .11); if (season === 2 && b % 4 === 2) tone(hz(k + 7), hz(k + 7), .5, .035, 'sine', nx); }
        if (b === 0) pluck(r0 - 7, nx, .34); if (b === 4) pluck(r0 - 3, nx, .24);
        if (drive > .15) { if (b === 0 || b === 4 || (drive > .6 && b === 3)) tone(96, 48, .24, .16 + .3 * drive, 'sine', nx); if (drive > .45 && b % 2) hiss(.05, 2600, .07, 1, nx); }
        nx += e; step++;
      }
    }
  };
})();

/* ---------- стан гри ---------- */
const G = { mode: 'title', s: 6, o: 0, y: 0, vy: 0, v: 13, st: 0, yaw: 0, roll: 0, pitch: 0, hull: 4, max: 4, pw: 1, dash: false, sh: 0, sc: 0, ch: 0, kb: 0, men: 0, inv: 0, score: 0, coins: 0, combo: 1, comboT: 0, stage: -1, t: 0, air: 0, shake: 0, near: 0, spin: 0, scrape: 0, from: 0, best: 0, slow: 0, wallT: 0, sink: 0, ghosts: 0, hits: 0 };
try { G.best = +localStorage.getItem('porohy-best') || 0; } catch (e) { }
const inp = { gx: 0, gd: 0, l: 0, r: 0, dash: 0, ax: 0, pid: null, x0: 0, bdash: 0 };
const trail = [], fish = []; let fishT = 3; const fishM = pool(model([[Ball(.3, 1), (x, y) => y < -.05 ? [.92, .93, .9] : [.45, .56, .6], TR(0, 0, 0, 0, 0, 0, 2.1, .85, .5), .05], [Cone(.3, .5, 4), 0x6f858c, TR(-.78, 0, 0, 0, 0, -PI / 2, 1, 1, .3)]]), M, 6); let trT = 0, flashT = 6, clock = 0, scroll = 0;
const ui = { score: $('score'), combo: $('combo'), hull: $('hull'), pw: $('pw'), beads: $('beads'), card: $('card'), cn: $('cardName'), cd: $('cardText'), pops: $('pops'), hud: $('hud'), title: $('title'), over: $('over'), pause: $('pause'), hurt: $('hurt') };
ui.beads.innerHTML = STAGES.map(() => '<i></i>').join(''); ui.hull.innerHTML = '<i></i>'.repeat(8);
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u202f');
let popN = 0; function pop(t, big) { const e = document.createElement('b'); e.textContent = t; if (big) e.className = 'big'; e.style.left = 50 + rnd(5) + '%'; e.style.top = 45 - (popN = (popN + 1) % 3) * 4.5 + '%'; ui.pops.appendChild(e); setTimeout(() => e.remove(), 1100); while (ui.pops.children.length > 4) ui.pops.firstChild.remove(); }
const uiMem = {}; const once = (k, v, f) => { if (uiMem[k] !== v) { uiMem[k] = v; f(v); } };
function hud() {
  once('score', Math.round(G.score), v => ui.score.textContent = fmt(v)); once('combo', G.combo, v => { ui.combo.textContent = '×' + v; ui.combo.classList.toggle('on', v > 1); });
  once('hull', G.hull + G.max * 10, () => { const v = G.hull; [...ui.hull.children].forEach((e, i) => { e.className = i < v ? '' : 'lost'; e.hidden = i >= Math.max(G.max, v); }); ui.hull.setAttribute('aria-label', 'Міцність човна: ' + v); }); 
  once('al', sea === 2 ? Math.round(G.al * 20) : -1, v => { $('alarm').hidden = v < 0; $('alarm').lastChild.style.transform = `scaleX(${Math.max(v, 0) / 20})`; $('alarm').className = v > 11 ? 'hot' : ''; });
  once('free', sea && sea !== 2 ? G.men : -1, v => { $('free').textContent = v >= 0 ? 'Бранців визволено: ' + v : ''; });
  once('pw', Math.round(G.pw * 50), v => ui.pw.style.transform = `scaleX(${v / 50})`);
  once('buff', G.ch > 0 ? 'c' + Math.ceil(G.ch * 8) : G.kb > 0 ? 'k' + (twist === 2 ? '' : Math.ceil(G.kb * 8)) : '', v => { const b = $('buff'); b.className = v ? 'on ' + v[0] : ''; if (v) { b.firstChild.textContent = v[0] === 'c' ? 'Оберіг' : 'Кобза'; b.lastChild.style.transform = `scaleX(${v[0] === 'c' ? G.ch / G.chM : G.kb / G.kbM})`; } });
  once('boss', B && !B.dead ? B.hp + ':' + B.max : '', v => { $('boss').className = v ? 'on' : ''; ui.beads.style.visibility = v ? 'hidden' : ''; if (v) $('boss').lastChild.style.setProperty('--k', Math.max(0, B.hp / B.max)); });
  const i = clamp(G.stage, 0, 8), g = STAGES[i], k = clamp((G.s - g.s0) / (g.s2 - g.s0)); once('bead', i + ':' + Math.round(k * 30), () => [...ui.beads.children].forEach((e, j) => { e.style.setProperty('--k', j < i ? 1 : j > i ? 0 : k); e.className = j === i ? 'now' : ''; }));
}
let cardTm = 0, wakeOk = false;
function card(n, d, ms = 3600) { ui.cn.textContent = n; ui.cd.textContent = d; ui.card.classList.remove('show'); void ui.card.offsetWidth; ui.card.classList.add('show'); clearTimeout(cardTm); cardTm = setTimeout(() => ui.card.classList.remove('show'), ms); }
function show(m) { G.mode = m; $('say').className = ''; talk.t = 9; if (m !== 'play' && !save.gfx) shade(LV[save.lv][1]); if (m === 'pause') $('fps').textContent = smooth(); if (wakeOk) keepAwake(m === 'play'); document.body.dataset.mode = m; ui.title.hidden = m !== 'title'; ui.over.hidden = m !== 'over' && m !== 'win'; ui.pause.hidden = m !== 'pause'; ui.hud.hidden = m !== 'play' && m !== 'pause'; }
function setSeason(k) { k = Math.min(k, 2); const c = [[1, 1, 1], [2.05, 1.08, .55], [1.9, 1.5, 2.3]][k], r = [[1, 1, 1], [1.04, .98, .92], [1.3, 1.36, 1.45]][k]; U.uLeaf.value.set(...c); U.uSnow.value = k === 2 ? 1 : 0; MR.color.setRGB(...r); if (k !== season) { season = k; for (const l of landGeo) l.c = null; } }
let stageCoins = [];
const sec = t => String(t.toFixed(1)).replace('.', ',') + ' с';
function passStage(i) { // зірки: пройдено, без ударів, 70% дукатів
  const tm = Math.round((G.t - G.ts) * 10) / 10, old = save.rec[i]; if (tm > 3 && G.ts >= 0 && (!old || tm < old)) { save.rec[i] = tm; if (old) { track('rec'); setTimeout(() => G.mode === 'play' && pop('Рекорд порога: ' + sec(tm), 1), 900); } }
  const clean = G.sh === 0, n = 1 + (clean ? 1 : 0) + (G.sc >= stageCoins[i] * .7 ? 1 : 0); G.sh = G.sc = 0; if (clean) { track('clean'); if (i === 4) track('did'); }
  if (n > save.stars[i]) { save.stars[i] = n; track('stars', 0); track('sich', 0); } save.max = Math.max(save.max, Math.min(i + 1, 8)); persist(); pop('★'.repeat(n) + '☆'.repeat(3 - n) + ' ' + STAGES[i].n, 1);
  if (has(1) && i % 3 === 2 && G.hull < G.max) { G.hull++; setTimeout(() => G.mode === 'play' && pop('Каша додала сили: +1 до міцності', 1), 600); }
}
const today = (d = new Date()) => { return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }, dayName = () => new Date().toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' });
function seaMode() { U.uWide.value = sea ? 1 : 0; castle.visible = false; guardGlow.length = 0; if (!sea) { swell = 0; fleet.length = 0; } for (const m of hills) m.visible = !sea; for (const l of landGeo) l.m.visible = !sea; document.body.classList.toggle('sea', !!sea); }
function start(stage = 0, keep = false, day = false) {
  sheet(null); if (!keep) G.day = day; twist = G.day ? twistOf() : -1;
  if (!keep) lap = day ? [...today()].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7) >>> 3 & 1 : Math.min(save.seas, 2); sea = stage > 9 ? stage - 9 : 0; hb = 0; seaMode(); setSeason(sea ? 0 : lap); [build, buildSea, buildNight, buildKafa][sea](20 + lap * 7 + (keep ? 0 : day ? 9000 + ([...today()].reduce((a, c) => a * 33 + c.charCodeAt(0) | 0, 5) >>> 1) % 90000 : Math.floor(Math.random() * 5000)));
  if (twist >= 0 && !sea) { twistEnts(dayNum()); setTimeout(() => G.mode === 'play' && G.day && G.s < 60 && card(TWIST[twist][0], TWIST[twist][1], 3200), 350); }
  const gs = stage === 9; if (gs) stage = 8; B = null; gal.visible = false; shots.length = 0; G.ks = gs; const s = sea ? 8 : gs ? END - 12 : stage ? STAGES[stage].s0 - 6 : 8;
  if (!keep) run = {}; save.runs++; stageCoins = STAGES.map(g => ents.filter(e => e.k === 'coin' && !e.f && e.s >= g.s0 && e.s < g.s2).length); G.max = 4 + save.up.hull;
  som = null; gshots.length = 0; Object.assign(G, { bm: 0, land: 0, wt: 0, al: 0, sp: 0, bs: 0, sg: 1, ts: -1, hw: 0, hh: 0, saved: 0, gt: 2, ch: 0, kb: twist === 2 ? 1e4 : has(6) ? 10 : 0, kbM: twist === 2 ? 1e4 : 10, men: 0, sh: 0, sc: 0, s, o: pathAt(s), y: riverH(0, s), vy: 0, v: 13, st: 0, yaw: 0, roll: 0, pitch: 0, hull: keep ? Math.min(G.max + 1, G.hull + 1) : G.max, pw: 1, inv: 1, combo: 1, comboT: 0, stage: gs ? 8 : stage - 1, air: 0, shake: 0, spin: 0, from: stage, slow: 0, wallT: 0, sink: 0, t: 0 });
  if (!keep) Object.assign(G, { score: 0, coins: 0, near: 0, hits: 0 });
  inp.ax = 0; inp.pid = null; trail.length = 0; camI = 0; for (const l of landGeo) l.c = null; warm = true; updLand(s); warm = false; fortC = null; for (const p of parts) p.l = 0; show('play'); { const k = sea ? 19 + sea : gs ? 9 : stage, n = !keep && !day && save.fail[0] === k ? Math.min(save.fail[1] - 1, 3) : 0; if (n > 0 && (k || save.fail[1] > 2)) { G.hull = Math.min(8, G.hull + n); setTimeout(() => G.mode === 'play' && pop(`Кошовий прислав теслярів: +${n} до міцності`, 1), 1500); } } if (sea) { card(VOY[sea - 1].n, VOY[sea - 1].c, 4600); snd.card(); }
}
function land() { // фініш: човен підходить до пристані під вашою Січчю
  const s = SITE - 64; B = null; gal.visible = false; shots.length = gshots.length = 0; for (const p of parts) p.l = 0; Object.assign(G, { land: 1, s, o: -2, y: riverH(-2, s), vy: 0, v: 9, yaw: 0, st: 0, spin: 0, slow: 0, air: 0 }); ents = ents.filter(e => e.s < s - 60); trail.length = 0; camI = 0; winT = 0; for (const l of landGeo) l.c = null; warm = true; updLand(s); warm = false; for (const q of [0, 2, 1]) setTimeout(() => G.mode === 'win' && snd.cannon(), 1500 + q * 700);
}
function finish(win) {
  if (win && !sea) land();
  if (twist >= 0) G.score = Math.round(G.score * TWIST[twist][2]);
  const rec = sea ? G.score > save.vb[sea - 1] : G.score > G.best; if (rec && !sea) { G.best = Math.round(G.score); try { localStorage.setItem('porohy-best', G.best); } catch (e) { } }
  let dayT = ''; if (G.day) { const t = today(), first = save.day !== t; let pay = 0; if (first) { const y = new Date(); y.setDate(y.getDate() - 1); save.dayRow = save.day === today(y) ? (save.dayRow || 1) + 1 : 1; pay = 75 + 25 * Math.min(save.dayRow - 1, 5); save.day = t; save.dayBest = 0; save.bank += pay; } const r = G.score > save.dayBest; if (r) save.dayBest = Math.round(G.score); dayT = `Похід дня: ${TWIST[twist][0]}. ` + (first ? `Винагорода ${pay} дукатів` + (save.dayRow > 1 ? `, ${save.dayRow}-й день поспіль. ` : '. ') : '') + (r ? 'Найкращий результат за сьогодні' : 'Найкращий за сьогодні ' + fmt(save.dayBest)); }
  if (!win && !G.day) { const k = sea ? 19 + sea : B ? 9 : G.stage; save.fail = save.fail[0] === k ? [k, save.fail[1] + 1] : [k, 1]; } else if (win) save.fail = [0, 0];
  const g = STAGES[clamp(G.stage, 0, 8)]; persist(); $('overTasks').innerHTML = questHtml(); nextQuests(); bankUi();
  let vt = ''; if (sea) { const v = sea - 1; save.vb[v] = Math.max(save.vb[v], Math.round(G.score)); save.seaB = save.vb[0]; if (win) { const sp = [G.men >= 30, !G.sp, G.bs >= 4][v], n = 1 + (G.hits <= 2 ? 1 : 0) + (sp ? 1 : 0), first = !save.vs[v], pay = first ? [0, 250, 500][v] : [0, 60, 120][v]; save.vs[v] = Math.max(save.vs[v], n); save.bank += pay; track('voy' + sea); vt = '★'.repeat(n) + '☆'.repeat(3 - n) + (pay ? `, +${pay} дукатів` : '') + '. '; bankUi(); } persist(); }
  $('overTitle').textContent = win ? sea ? ['Бранці вільні!', 'Проскочили!', 'Кафу взято!'][sea - 1] : 'Хортиця вітає!' : 'Чайку розбито';
  $('overText').textContent = sea ? (win ? vt + ['Капудан-пашу розбито, і всі бранці пливуть додому.', G.sp ? 'Очаків позаду, дорога до Січі вільна.' : 'Очаків позаду, і ніхто вас не помітив.', '1616 року козаки Петра Сагайдачного взяли Кафу й визволили бранців.'][sea - 1] : sea === 2 ? 'Варта Очакова цього разу виявилась пильнішою.' : B ? `Галера капудан-паші вистояла: у неї лишилося ${Math.max(1, Math.round(B.hp / B.max * 100))}% міцності.` : 'Море цього разу взяло гору.') : win ? 'Дев’ять порогів позаду, галера на дні. Справжні пороги на початку 1930-х сховала під воду гребля Дніпрогесу.' : B ? `Галера вистояла: у неї лишилося ${Math.max(1, Math.round(B.hp / B.max * 100))}% міцності.` : `Поріг ${g.n} виявився сильнішим.`;
  $('overScore').textContent = fmt(G.score); $('overBest').textContent = dayT ? dayT : rec ? sea ? 'Новий рекорд моря' : 'Новий рекорд' : (sea ? 'Рекорд моря ' : 'Рекорд ') + fmt(sea ? save.vb[sea - 1] : G.best); const tx = has(5) ? Math.round(G.coins * .15) : 0; if (tx) { save.bank += tx; persist(); bankUi(); } $('overCoins').textContent = fmt(G.coins) + (tx ? ' +' + tx : ''); $('overMen').textContent = fmt(G.men); $('overNear').textContent = fmt(G.near);
  $('again').textContent = sea ? 'Ще раз у море' : G.day ? 'Ще раз похід дня' : win ? ['Осінній похід, швидший', 'Зимовий похід, ще швидший', 'Ще один похід, швидший'][Math.min(lap, 2)] : 'Ще раз';
  $('cont').hidden = sea ? false : win ? false : G.stage < 1 || G.day; $('cont').textContent = sea ? 'До порогів' : win ? 'Спочатку' : B ? 'Ще раз до галери' : `Продовжити: ${g.n}`; G.won = win; G.atB = !!B;
  show(win ? 'win' : 'over');
}
function hurt(x, y, z, why) {
  if (G.ch > 0 || G.inv > 0 || G.mode !== 'play') return; if (sea && has(4) && !G.wt) { G.wt = 1; G.inv = 1.7; snd.hit(); G.shake = .5; pop('Вежа попередила вчасно', 1); return; } const sv = G.hull <= 1 && save.hel === 0 && !G.saved; if (sv) { G.saved = 1; G.hull++; } G.hull--; G.hits++; G.sh++; G.inv = 1.7 + .5 * save.up.tar + (!sea && !lap && G.stage < 2 ? .8 : 0); G.combo = 1; G.shake = 1; G.slow = 1; snd.hit(); say(G.hull === 1 ? 'last' : 'hurt'); splash(x, y + .3, z, 34, 8); for (let i = 0; i < 14; i++) spark(x, y + .8, z, rnd(5), rnd(3, 9), rnd(5), rnd(.7, 1.3), rnd(.1, .24), [.55, .38, .24], 1, 16);
  ui.hurt.classList.remove('on'); void ui.hurt.offsetWidth; ui.hurt.classList.add('on'); try { navigator.vibrate && navigator.vibrate(60); } catch (e) { }
  if (G.hull <= 0) { G.mode = 'sink'; document.body.dataset.mode = 'sink'; G.sink = 0; snd.lose(); } else { pop(sv ? 'Лоцман урятував човен!' : why, sv); if (save.hel === 3) G.ch = G.chM = 2.3; }
}
const addCombo = () => { G.combo = Math.min(G.combo + 1, 9); G.comboT = 5; track('combo', G.combo, 1); };

/* ---------- бій із галерою ---------- */
let B = null; const shots = [];
function boss() { if (G.land) return;
  const hp = Math.round(((sea === 3 ? 12 : sea ? 18 : 15) + lap * 5) * (has(7) ? .9 : 1)); G.hull = Math.max(G.hull, G.max); B = { o: 0, to: 0, d: 70, hp, max: hp, t: 0, next: 3.4, turn: 2, pw: 7, dead: 0, hits0: G.hits, n: 0, cd: 1.5 }; shots.length = 0; gal.visible = true; G.sh = G.sc = 0; ents = ents.filter(e => e.s < G.s + 20);
  save.sunk = Math.max(save.sunk, 0); save.gal = 1; persist(); $('boss').firstChild.textContent = sea === 3 ? 'Турецька ескадра' : sea ? 'Галера капудан-паші' : 'Турецька галера'; if (sea === 3) card('Ескадра в лимані', 'Розбийте її, і дорога на Кафу відкрита.'); else if (sea) { fleet.forEach(q => { if (q.s > G.s + 20) q.v = 30; }); card('Капудан-паша', 'Адмірал султанського флоту став упоперек дороги додому.'); } else card('Турецька галера', 'Тримайтеся за її кормою: фальконет стріляє сам.'); snd.card();
}
function enemyFire() {
  const ph = B.hp / B.max < .5 ? 1 : 0, T0 = 1.45, s = G.s + G.v * T0, L = hw(s) - 3, aim = clamp(G.o + Math.sin(G.yaw) * G.v * .5, -L, L), c = []; B.n++;
  const k = B.n % (ph ? 4 : 3); if (k === 1) c.push([aim, 0]); else if (k === 2) c.push([aim, 0], [aim + (aim > 0 ? -6.4 : 6.4), 1]); else if (k === 0) { const gap = Math.random() * 3 | 0; [-8.4, -2.8, 2.8, 8.4].map(o => o + (sea ? G.o : 0)).forEach((o, i) => { if (i !== gap && i !== (Math.abs(o - aim) < 2 && ph ? -1 : 3)) c.push([o, i * .6]); }); } else c.push([aim, 0], [aim, 9], [aim + (aim > 0 ? -5 : 5), 16]);
  for (const [o, ds] of c) ents.push({ k: 'strike', sub: 'ball', s: s + ds, o: clamp(o, -L, L), r: 2.4, v: ents.length, a: 0, h: 1, dead: 0, sd: 1, bx: B.o, bs: G.s + B.d - 9 }); ents.sort((a, b) => a.s - b.s);
  snd.cannon(); for (let i = 0; i < 24; i++) spark(cx(G.s + B.d - 9) + B.o + rnd(1.4), G.y + 1.8 + rnd(.4), -(G.s + B.d - 9.5), rnd(1.5), rnd(.3, 2), rnd(2, 6) - G.v, rnd(.6, 1.2), rnd(.3, .7), [.86, .84, .8], .7, -.6);
}
function fire(big) { shots.push({ t: 0, big, x: cx(G.s) + G.o, y: G.y + 1.4, o: big ? B.o : G.o }); snd.gun(); for (let i = 0; i < (big ? 22 : 12); i++) spark(cx(G.s + 3.5) + G.o + rnd(.3), G.y + 1.3, -G.s - 3.6, rnd(1.2), rnd(0, 1.5), -G.v - rnd(2, 7), rnd(.35, .8), rnd(.2, .45), [.9, .88, .84], .75, -.5); }
function bossStep(dt) {
  B.t += dt; const play = G.mode === 'play';
  if (B.dead) { B.dead += dt; B.d += dt * -3; if (Math.random() < dt * 9) { const z = G.s + B.d + rnd(8); snd.boom(); for (let i = 0; i < 40; i++) spark(cx(z) + B.o + rnd(1.6), G.y + rnd(.5, 4), -z, rnd(7), rnd(2, 12), rnd(6) - G.v * .7, rnd(.6, 1.4), rnd(.2, .6), Math.random() < .5 ? [1, .62, .2] : Math.random() < .5 ? [.3, .26, .24] : [1, .85, .45], 1, 9); } if (B.dead > 3.4 && play) { if (sea === 3) { B = null; gal.visible = false; shots.length = 0; G.inv = 1; harbour(); } else finish(true); } return; }
  B.d = damp(B.d, 27 + Math.sin(B.t * .7) * 2.5, 1.3, dt); if (!play) return;
  if ((B.turn -= dt) < 0) { B.turn = rnd(1.8, 3.2); const L = 6.8; B.to = sea ? clamp(G.o + rnd(10), -20, 20) : clamp(rnd(L), -L, L); if (!sea) if (Math.abs(B.to - B.o) < 2.5) B.to = B.to > 0 ? -L * .7 : L * .7; } B.o = damp(B.o, B.to, B.hp / B.max < .5 ? 1.25 : .9, dt);
  if (B.d < 34 && (B.next -= dt) < 0) { B.next = (B.hp / B.max < .5 ? 1.95 : 2.5) - Math.min(lap * .2, .6); enemyFire(); }
  if (B.d < 34 && (B.cd -= dt) < 0 && Math.abs(G.o - B.o) < 2.9) { B.cd = .95 / (1 + .2 * save.up.gun + (has(2) ? .15 : 0) + (save.hel === 2 ? .3 : 0)); fire(0); }
  if ((B.pw -= dt) < 0) { B.pw = 8; const s = G.s + 75, o = (sea ? G.o : 0) + (Math.random() < .5 ? -1 : 1) * rnd(3, 8), keg = G.hull < G.max && B.pk !== 'keg'; B.pk = keg ? 'keg' : 'powder'; ents.push({ k: B.pk, s, o, r: 1, v: ents.length, a: 0, h: 1, dead: 0 }); for (let j = 0; j < 6; j++) ents.push({ k: 'coin', s: s + 22 + j * 2.6, o: -o * .6, r: .8, v: 0, a: 0, h: 1, dead: 0 }); ents = ents.filter(e => e.s > G.s - 30).sort((a, b) => a.s - b.s); }
  for (const q of shots) { q.t += dt / .5; if (q.t < 1 || q.dead) continue; q.dead = 1; const z = G.s + B.d - 8.5, X = cx(z) + lerp(q.o, B.o, q.big ? 1 : .6); if (!q.big && Math.abs(q.o - B.o) > 3.6) { splash(cx(z) + q.o, G.y, -z, 16, 7, -G.v); continue; }
    const dm = q.big ? 3 : 1; B.hp -= dm; const p = 50 * dm * G.combo; G.score += p; addCombo(); pop((q.big ? 'Бочка пороху! +' : 'Влучили +') + p); snd.boom(); for (let i = 0; i < 20 * dm; i++) spark(X + rnd(1), G.y + rnd(1, 3), -z + .4, rnd(6), rnd(1, 8), rnd(1, 6) - G.v * .8, rnd(.4, 1), rnd(.12, .4), i % 3 ? [.55, .3, .2] : [1, .7, .3], 1, 14); G.shake = Math.max(G.shake, .25);
    if (B.hp <= 0) { B.dead = .001; for (const e of ents) if (e.k === 'strike') e.dead = 1; G.inv = 9; const sc = 1500 * (1 + lap); G.score += sc; save.bank += 200; if (sea === 3) { G.inv = 5; } else if (sea) { save.seaW++; save.bank += 200; track('kap'); } else { save.sunk++; save.seaMax = Math.max(save.seaMax || 0, Math.min(lap + 1, 2)); } pop('Галеру потоплено! +' + fmt(sc), 1); snd.win(); U.uFlash.value = calmMotion ? .2 : .7; const clean = G.hits === B.hits0, n = 1 + (clean ? 1 : 0) + (B.t < 45 ? 1 : 0); if (!sea) { save.stars[9] = Math.max(save.stars[9], n); track('boss'); if (clean) track('bossclean'); } track('stars', 0); track('sich', 0); persist(); break; } }
  for (let i = shots.length - 1; i >= 0; i--) if (shots[i].dead) shots.splice(i, 1);
}
const gshots = [];
function smash(e) { e.dead = e.near = 1; const X = cx(e.s) + e.o, p = 30 * G.combo; G.score += p; pop('Друзки! +' + p); track('smash'); snd.smash(); G.shake = Math.max(G.shake, .5); const wd = e.k !== 'rock'; for (let q = 0; q < 34; q++) spark(X + rnd(e.r), G.y + rnd(.2, 1.6), -e.s + rnd(e.r), rnd(8), rnd(3, 11), rnd(5) - G.v * .7, rnd(.6, 1.2), rnd(.14, .42), wd ? [.55, .38, .24] : [.62 * rnd(.7, 1.1), .56, .53], 1, 18); splash(X, G.y, -e.s, 14, 7); }
function gunner(dt) { // пушкар стріляє в камінь, що лежить по носу
  if (!B && save.hel === 2 && (G.gt -= dt) < 0) { const e = ents.find(e => (e.k === 'rock' || e.k === 'log') && !e.dead && e.s > G.s + 11 && e.s < G.s + 27 && Math.abs(e.o - G.o - (e.s - G.s) * Math.tan(G.yaw) * .8) < e.r + .9); if (e) { G.gt = 3.6; gshots.push({ t: 0, e, x: cx(G.s) + G.o, s: G.s + 3.5 }); snd.gun(); for (let i = 0; i < 12; i++) spark(cx(G.s + 3.5) + G.o + rnd(.3), G.y + 1.3, -G.s - 3.6, rnd(1.2), rnd(0, 1.5), -G.v - rnd(2, 7), rnd(.35, .8), rnd(.2, .45), [.9, .88, .84], .75, -.5); } else G.gt = .12; }
  for (let i = gshots.length - 1; i >= 0; i--) { const q = gshots[i]; if ((q.t += dt / .3) < 1) continue; if (q.ship) shipHit(q.e); else if (!q.e.dead) { smash(q.e); snd.boom(); } gshots.splice(i, 1); }
}
function surrender(q) { // кочерма спускає вітрило, бранці вільні
  q.done = .01; const n = q.big ? 4 + (Math.random() * 3 | 0) : 2 + (Math.random() * 2 | 0), p = (q.big ? 300 : 150) * G.combo, X = cx(q.s) + q.o; G.men += n; save.free += n; G.score += p; save.bank += q.big ? 40 : 20; addCombo(); track('free', n); snd.charm(); if (q.bas) { G.bs++; track('bast'); } pop(q.bas ? `Бастіон узято! Бранців: ${n}` : `Бранців визволено: ${n}`, 1); for (let j = 0; j < 40; j++) spark(X + rnd(1.5), G.y + rnd(.5, 4), -q.s + rnd(3), rnd(5), rnd(2, 9), rnd(5) - G.v * .6, rnd(.5, 1.1), rnd(.12, .3), j % 2 ? [1, .84, .38] : [.9, .88, .84], 1, 8);
  for (let j = 0; j < 6; j++) ents.push({ k: 'coin', s: q.s + 8 + j * 2.4, o: q.o + (j % 2 ? .8 : -.8), r: .8, v: 0, a: 0, h: 1, dead: 0 }); ents = ents.filter(e => e.s > G.s - 30).sort((a, b) => a.s - b.s);
}
function shipHit(q) { const X = cx(q.s) + q.o; snd.boom(); G.shake = Math.max(G.shake, .2); for (let i = 0; i < 24; i++) spark(X + rnd(1), G.y + rnd(.6, 2.4), -q.s + 4, rnd(6), rnd(1, 8), rnd(1, 6) - G.v * .8, rnd(.4, 1), rnd(.12, .36), i % 3 ? [.55, .36, .2] : [1, .7, .3], 1, 14); if (!q.done && --q.hp <= 0) surrender(q); else if (!q.done) { G.score += 50 * G.combo; pop('Влучили +' + 50 * G.combo); } }
const lightAt = (q, t) => q.c + q.W * Math.sin(q.ph + t * q.om); // куди світить ліхтар
function alarm() {
  G.sp++; G.al = .3; snd.horn(); pop('Помітили!', 1); G.shake = Math.max(G.shake, .3); const L = hw(G.s) - 2.5;
  [[0, 0], [-4.6, 5], [4.6, 10]].forEach(([d, ds]) => ents.push({ k: 'strike', sub: 'ball', s: G.s + G.v * 1.45 + ds, o: clamp(G.o + Math.sin(G.yaw) * G.v * .5 + d, -L, L), r: 2.4, v: ents.length, a: 0, h: 1, dead: 0, sd: 1, bx: 34, bs: G.s + 46 })); ents.sort((a, b) => a.s - b.s); snd.cannon();
}
function guardStep(dt) {
  const play = G.mode === 'play'; let lit = 0;
  for (const q of fleet) { const ds = q.s - G.s; if (ds > 150 || ds < -40) continue; q.t += dt; q.s += q.v * dt; q.o = q.o0 + q.A * Math.sin(q.ph + q.t * q.w); q.lx = lightAt(q, clock); q.ls = q.s - 7; if (!play) continue;
    const R = q.r + (G.dash ? 1.7 : 0); if (Math.hypot(q.lx - G.o, q.ls - G.s) < R + .6 || Math.hypot(q.lx - G.o - 2.4 * Math.sin(G.yaw), q.ls - G.s - 2.4) < R) lit = 1;
    if (Math.abs(ds) < 7.2 && Math.abs(q.o - G.o) < 2.9 && G.inv <= 0) { hurt((cx(G.s) + G.o + cx(q.s) + q.o) / 2, G.y, -G.s - 2, 'Борт об борт!'); G.o -= Math.sign(q.o - G.o || 1) * 1.6; if (G.mode === 'play') alarm(); }
    else if (!q.by && ds < -5) { q.by = 1; if (!q.lit) { const p = 80 * G.combo; G.score += p; addCombo(); track('sneak'); pop('Повз варту +' + p); } } if (lit && ds > -6 && ds < 16) q.lit = 1; }
  if (play) { G.al = clamp(G.al + (lit ? dt * 2.1 : -dt * .4)); if (G.al >= 1) alarm(); }
}
function fleetStep(dt) {
  const play = G.mode === 'play'; G.sg -= dt;
  for (const q of fleet) {
    const d0 = q.s - G.s; if (d0 > 120 || d0 < -40) continue; q.t += dt; if (q.done) { q.done += dt; if (!q.bas) q.v = damp(q.v, 2.5, 1.2, dt); q.sail = Math.max(.12, q.sail - dt * .9); } q.s += q.v * dt; const o = q.o0 + q.A * Math.sin(q.ph + q.t * q.w); q.yaw = (o - q.o) / Math.max(dt, .001) / 9; q.o = o; const ds = q.s - G.s, dO = q.o - G.o; if (!play) continue;
    if (q.bas && !q.done && !q.by && ds < -4) q.by = 1; const hx = q.bas ? 5 : 7.6, hy = q.bas ? 5.2 : 2.9; if (Math.abs(ds) < hx && Math.abs(dO) < hy && G.inv <= 0 && G.ch <= 0) { hurt((cx(G.s) + G.o + cx(q.s) + q.o) / 2, G.y, -G.s - 2, q.bas ? 'Мури бастіону!' : 'Борт об борт!'); G.o -= Math.sign(dO || 1) * 1.6; G.yaw = -Math.sign(dO || 1) * .35; }
    else if (Math.abs(ds) < hx && Math.abs(dO) < hy && G.ch > 0 && !q.done) { q.hp = 1; shipHit(q); }
    if (q.done) continue;
    if (G.sg < 0 && ds > 9 && ds < 46 && Math.abs(G.o + Math.tan(G.yaw) * ds * .5 - q.o) < (q.bas ? 5.4 : 3.6)) { G.sg = .62 / (1 + .2 * save.up.gun + (has(2) ? .15 : 0) + (save.hel === 2 ? .3 : 0)); gshots.push({ t: 0, e: q, ship: 1, x: cx(G.s) + G.o, s: G.s + 3.5 }); snd.gun(); for (let i = 0; i < 12; i++) spark(cx(G.s + 3.5) + G.o + rnd(.3), G.y + 1.3, -G.s - 3.6, rnd(1.2), rnd(0, 1.5), -G.v - rnd(2, 7), rnd(.35, .8), rnd(.2, .45), [.9, .88, .84], .75, -.5); }
    if (q.big && ds > 16 && ds < 62 && (q.cd -= dt) < 0) { q.cd = 2.6 - Math.min(lap * .3, .6); const s = G.s + G.v * 1.45, L = hw(s) - 3; ents.push({ k: 'strike', sub: 'ball', s, o: clamp(G.o + Math.sin(G.yaw) * G.v * .5 + rnd(1.5), -L, L), r: 2.4, v: ents.length, a: 0, h: 1, dead: 0, sd: 1, bx: q.o, bs: q.s + 4 }); ents.sort((a, b) => a.s - b.s); snd.cannon(); for (let i = 0; i < 16; i++) spark(cx(q.s) + q.o + rnd(1), G.y + 1.8, -q.s + 5, rnd(1.5), rnd(.3, 2), rnd(2, 6) - G.v, rnd(.6, 1.1), rnd(.25, .6), [.86, .84, .8], .7, -.6); }
  }
}
let hintT = 0;
const HINTS = [[() => G.t > .8 && G.s < 200, () => touch ? 'Ведіть пальцем ліворуч або праворуч' : 'Стрілки ліворуч і праворуч повертають човен', () => Math.abs(G.st) > .5], [() => G.s > 62, () => 'Ловіть дукати: за них верф поліпшить човен', () => G.coins > 2], [() => G.s > 105, () => touch ? 'Тримайте «Веслуй!», щоб розігнатися' : 'Тримайте пробіл, щоб розігнатися', () => G.dash], [() => G.stage > 0 && G.hull < G.max, () => 'Бочка смоли полагодить борти', () => G.hull >= G.max]];
function hints(dt) { const h = HINTS[save.hint], on = h[0](); once('hint', on ? save.hint : -1, v => { if (v >= 0) $('hint').textContent = h[1](); $('hint').classList.toggle('on', v >= 0); }); if (on && ((hintT += dt) > 7 || (hintT > 1.2 && h[2]()))) { hintT = 0; save.hint++; once('hint', -1, () => $('hint').classList.remove('on')); } }
const raftO = e => e.A * Math.sin(e.ph + e.w * clock);
function botSteer() { if (sea === 2) { let o = pathAt(G.s + 10); for (const q of fleet) { const ds = q.ls - G.s; if (ds < -6 || ds > 34) continue; const lx = lightAt(q, clock + Math.max(ds, 0) / Math.max(G.v, 8)), m = q.r + 3.2; if (Math.abs(lx - o) < m) { const a = lx + m, b = lx - m; o = a > 15 ? b : b < -15 ? a : Math.abs(a - G.o) < Math.abs(b - G.o) ? a : b; } if (Math.abs(q.o - o) < 4 && q.s - G.s < 20 && q.s > G.s - 7) o = q.o + (G.o > q.o ? 4.5 : -4.5); } for (const e of ents) { if (e.s < G.s - 2) continue; if (e.s > G.s + 18) break; if (e.dead || !(e.k === 'rock' || e.k === 'strike') || (e.k === 'strike' && e.t === undefined)) continue; const m = e.r + 2.2; if (Math.abs(e.o - o) < m) o = e.o + (G.o > e.o ? m : -m); } return clamp((o - G.o - G.yaw * G.v * .12) * .55, -1, 1); } if (sea && !B) { let o = pathAt(G.s + 12); const q = fleet.find(q => !q.done && q.s > G.s + 15 && q.s < G.s + 60); if (q) o = q.o; for (const q of fleet) if (q.s > G.s - 7 && q.s < G.s + 16 && Math.abs(q.o - o) < (q.bas ? 7 : 5)) o = q.o + (G.o > q.o ? 1 : -1) * (q.bas ? 7 : 5); for (const e of ents) { if (e.s < G.s - 2) continue; if (e.s > G.s + 20) break; if (e.dead || !(e.k === 'rock' || e.k === 'log' || e.k === 'strike' || e.k === 'whirl') || (e.k === 'strike' && e.t === undefined)) continue; const m = e.r + 2.4; if (Math.abs(e.o - o) < m) o = e.o + (G.o > e.o ? m : -m); } return clamp((o - G.o - G.yaw * G.v * .12) * .55, -1, 1); } let o = B ? sea ? B.o : clamp(B.o, -7, 7) : pathAt(G.s + G.v * .42 + 2); for (const e of ents) { if (e.s < G.s - 2) continue; if (e.s > G.s + 24) break; if (e.dead || (e.k !== 'strike' && e.k !== 'raft')) continue; if (e.k === 'strike' && e.t === undefined) continue; const eo = e.k === 'raft' ? e.A * Math.sin(e.ph + e.w * (clock + (e.s - G.s) / G.v)) : e.o, m = e.k === 'raft' ? 4.9 : 4; if (Math.abs(eo - o) < m) { const a = eo + m, b = eo - m, L = hw(e.s) - 2.2; o = b < -L || (a < L && Math.abs(a - G.o) < Math.abs(b - G.o)) ? a : b; } } return clamp((o - G.o - (G.yaw * G.v * .12)) * .55, -1, 1); }
function island(q, fast, dt) {
  const d = G.s - q.s; if (!q.h && d > -40) { q.h = 1; pop((q.f < 0 ? '← ' : '') + 'Бистрина ' + (q.f < 0 ? 'ліворуч' : 'праворуч') + (q.f > 0 ? ' →' : ''), 1); snd.kobza(); }
  let push = 0, nose = 0; for (const k of [-2.4, 0, 2.7]) { const w = isleW(d + k); if (!w) continue; const px = G.o + k * Math.sin(G.yaw), over = w + .95 - Math.abs(px); if (over > push) { push = over; nose = k > 0 && d < -IL * .45; q.sd = Math.sign(G.o + Math.sin(G.yaw) * 2.7 || 1); } }
  if (push > 0) { if (nose && push > .75 && G.inv <= 0) { hurt(cx(G.s) + G.o * .5, G.y, -G.s - 3, 'Острів!'); G.o += q.sd * 2.2; G.yaw = q.sd * .4; } else { G.o += q.sd * Math.min(push, 9 * dt); G.slow = Math.max(G.slow, .35); G.shake = Math.max(G.shake, .2); if (Math.random() < .4) splash(cx(G.s) + G.o - q.sd, G.y, -G.s + rnd(2), 2, 4); } }
  if (fast) { if (!q.in) { q.in = 1; q.hit = G.hits; G.pw = 1; snd.splash(.8); } if (Math.random() < .35) splash(cx(G.s) + G.o + rnd(3), G.y, -G.s - 3, 2, 4, -G.v * .4); }
  if (!q.out && d > IL + 2) { q.out = 1; if (q.in) { if (q.hit === G.hits) { const p = 150 * G.combo; G.score += p; save.bank += 20; addCombo(); track('fork'); pop('Бистриною! +' + p, 1); snd.charm(); } } }
}
function step(dt) {
  G.t += dt; const play = G.mode === 'play', auto = G.mode === 'title' || G.mode === 'win' || window.__bot;
  let want = auto ? botSteer() : clamp(inp.r - inp.l + inp.ax + inp.gx, -1, 1); if (G.mode === 'sink' || G.mode === 'over') want = 0; if (G.mode === 'win' && G.land) want = clamp((6.2 - hw(G.s) - G.o) * .2 - G.yaw, -.6, .6) * clamp(G.v / 3);
  G.st = damp(G.st, want, 9, dt);
  const i = sea ? -1 : STAGES.findIndex(g => G.s < g.s2), stg = sea ? 3 : i < 0 ? 8 : i, tb = turb(G.s), dashK = play && (inp.dash || inp.bdash || inp.gd || (window.__bot && window.__botDash)) && G.pw > .02;
  G.dash = dashK; G.pw = clamp(G.pw + (dashK ? -dt * (twist === 4 ? .14 : .42) * (1 - .13 * save.up.oar) : dt * .13 * (1 + .15 * save.up.oar + (has(0) ? .15 : 0))));
  G.slow = Math.max(0, G.slow - dt * .9);
  const isl = isles.find(q => Math.abs(G.s - q.s) < 46), fast = isl && Math.abs(G.s - isl.s) < IL + 3 && G.o * isl.f > 0;
  let tv = (14.4 + (twist ? 0 : 2.4) + (fast ? 4.5 : 0) + stg * .95 + lap * 3 + tb * 2.4) * (dashK ? 1.42 : 1) * (1 - G.slow * .55); if (B) tv = (15 + lap * 1.5) * (dashK ? 1.3 : 1) * (1 - G.slow * .4); if (G.mode === 'title') tv = 10; if (G.mode === 'win') tv = G.land ? clamp((SITE - 9 - G.s) * .22, 0, 9) : 7; if (G.mode === 'sink' || G.mode === 'over') tv = 1.6;
  G.v = damp(G.v, tv, dashK ? 3.2 : 2, dt);
  const kl = 1 + .08 * save.up.keel; G.yaw = damp(G.yaw, G.st * .6 * (1 + .05 * save.up.keel), 6.5 * kl, dt); let vo = Math.sin(G.yaw) * G.v * .92 + G.st * 2.6 * kl;
  // вири тягнуть до себе
  if (hell && G.s < hell.s - 16) G.hh = G.hits; if (play && hell && !G.hw && G.s > hell.s - 62 && G.s < hell.s - 40) { G.hw = 1; card('Пекло', 'Великий вир на виході з Ненаситця. Не зірвіться в середину.', 3000); snd.thunder(); }
  for (const e of ents) { if (e.s > G.s + 15) break; if (e.k !== 'whirl' || e.s < G.s - 15) continue; const dx = e.o - G.o, ds = e.s - G.s, d = Math.hypot(dx, ds); if (e.hell) { e.m = Math.min(e.m === undefined ? 99 : e.m, d); if (d < 14) { const p = (1 - d / 14) * (dashK ? .55 : 1), side = Math.sign(dx || 1); vo += side * p * 15; G.spin = Math.max(G.spin, p * .6); G.shake = Math.max(G.shake, p * .3); if (play && d < 2.6) { hurt(cx(G.s) + G.o, G.y, -G.s, 'Пекло затягло човен'); G.o -= side * 3.4; G.yaw = -side * .5; G.vy = 9; } } if (play && !e.near && ds < -4) { e.near = 1; if (e.m < 7.6 && e.m > 2.6 && G.hits === G.hh) { const q = 250 * G.combo; G.score += q; G.pw = 1; save.bank += 40; addCombo(); track('hell'); snd.charm(); pop('Краєм Пекла: +' + fmt(q), 1); } } continue; } if (d < 6.4) { const p = (1 - d / 6.4) * (dashK ? .35 : 1); vo += dx / (d + .5) * p * 9; G.spin = Math.max(G.spin, p); if (play && d < 1.5) { hurt(cx(G.s) + G.o, G.y, -G.s, 'Вир ударив об дно'); vo -= Math.sign(dx || 1) * 9; } } }
  G.spin = Math.max(0, G.spin - dt * 2);
  G.s += G.v * Math.cos(G.yaw * .7) * dt; G.o += vo * dt;
  // береги
  const lim = hw(G.s) - 1.35; if (Math.abs(G.o) > lim) { const sd = Math.sign(G.o); G.o = sd * lim; if (play && !sea) { G.slow = Math.max(G.slow, .45); G.wallT += dt; G.shake = Math.max(G.shake, .25); if (Math.random() < .5) splash(cx(G.s) + G.o + sd, G.y, -G.s + rnd(2), 2, 4); if (G.wallT > .55) { hurt(cx(G.s) + G.o + sd, G.y, -G.s, 'Мілина біля берега'); G.wallT = 0; } } } else G.wallT = Math.max(0, G.wallT - dt * .7);
  if (play) { if (isl) island(isl, fast, dt); lookout(dt); }
  G.inv = Math.max(0, G.inv - dt); G.shake = Math.max(0, G.shake - dt * 2.4); if (G.combo > 1 && (G.comboT -= dt) < 0) { G.combo = 1; }
  // вертикаль: плавучість і стрибки з уступів
  const x = cx(G.s) + G.o, at = d => { const s = G.s + d; return riverH(G.o, s) + wave(cx(s) + G.o, s, clock, ampOf(turb(s))); }, a = at(2.4), b = at(-2.4), c = at(0), wy = (a + b + c) / 3 + .12;
  G.vy -= 23 * dt; let ny = G.y + G.vy * dt; if (ny <= wy) { if (G.air > .2) { const k = clamp(-G.vy / 11, .2, 1.2); splash(x - .9, wy, -G.s - 1.5, 16 * k | 0, 7 * k, -G.v * .5); splash(x + .9, wy, -G.s - 1.5, 16 * k | 0, 7 * k, -G.v * .5); snd.splash(k); G.shake = Math.max(G.shake, .4 * k); if (play && G.air > .24) { const p = 20 * G.combo; G.score += p; pop('Стрибок +' + p); track('jump'); } } G.vy = Math.max(G.vy, damp(G.vy, (wy - G.y) / Math.max(dt, .004) * .5, 10, dt)); ny = damp(ny, wy, 16, dt); if (ny < wy - .5) ny = wy - .5; G.vy = clamp((ny - G.y) / dt, -14, 7); G.air = 0; } else if (ny > wy + .12) G.air += dt;
  G.y = ny; const pt = Math.atan2(a - b, 4.8); G.pitch = damp(G.pitch, G.air > .05 ? clamp(G.vy * .035, -.4, .2) : pt, G.air > .05 ? 3 : 9, dt);
  const rl = Math.atan2(riverH(G.o + .9, G.s) + wave(x + .9, G.s, clock, ampOf(tb)) - riverH(G.o - .9, G.s) - wave(x - .9, G.s, clock, ampOf(tb)), 1.8); G.roll = damp(G.roll, rl * .7 - G.st * .2, 7, dt);
  // зіткнення та збирання
  const sy = Math.sin(G.yaw), cy = Math.cos(G.yaw);
  for (const e of ents) {
    if (e.s > G.s + 46) break; if (e.s < G.s - 9 || (e.s > G.s + 9 && e.k !== 'strike')) continue; if (e.k === 'log' && play) e.o = clamp(e.o + e.dr * dt, -hw(e.s) + 3, hw(e.s) - 3); if (e.dead || !play) continue;
    if (e.k === 'powder') { if (B && !B.dead && Math.abs(e.s - G.s) < 3.2 && Math.abs(e.o - G.o) < 2) { e.dead = 1; fire(1); splash(cx(e.s) + e.o, G.y, -e.s, 10, 4); } continue; }
    if (e.k === 'coin' || e.k === 'keg') { if (Math.abs(e.s - G.s) < 3.2 && Math.abs(e.o - G.o - (e.s - G.s) * sy) < 1.75 * (1 + .2 * save.up.luck + (save.hel === 1 ? .35 : 0))) { e.dead = 1; const X = cx(e.s) + e.o; if (e.k === 'coin') { G.coins++; G.sc++; if (!twist) { save.bank++; G.score += 10 * G.combo; } save.bank += lap ? (lap > 1 ? 2 : 1 + G.coins % 2) : 1; track('coin'); G.score += 10 * G.combo; snd.coin(G.coins); G.comboT = Math.max(G.comboT, 3); if (G.coins % 6 === 0) addCombo(); for (let q = 0; q < 7; q++) spark(X, G.y + 1.1, -e.s, rnd(3), rnd(1, 5), rnd(3) - G.v * .6, .45, .1, [1, .82, .35], 1, 6); } else { G.hull = Math.min(G.max + 1, G.hull + 1); G.pw = 1; snd.keg(); track('keg'); pop('Просмолено: +1 до міцності', 1); splash(X, G.y, -e.s, 12, 5); } } continue; }
    if (e.k === 'find') { if (Math.abs(e.s - G.s) < 3.4 && Math.abs(e.o - G.o - (e.s - G.s) * sy) < 2.1) { e.dead = 1; const X = cx(e.s) + e.o, nw = !save.finds.includes(e.i), all = nw && save.finds.length === 8; for (let q = 0; q < 34; q++) spark(X, G.y + 1, -e.s, rnd(5), rnd(3, 9), rnd(5) - G.v * .6, rnd(.5, 1), .14, [1, .84, .38], 1, 8); if (nw) save.finds.push(e.i); save.bank += all ? 660 : nw ? 60 : 25; track('find'); addCombo(); persist(); snd.charm(); if (nw) { card(FINDS[e.i][0], FINDS[e.i][1], 5200); pop(all ? 'Усі скарби зібрано: +660' : 'Скарб порога: +60', 1); } else pop(FINDS[e.i][0] + ': +25', 1); } continue; }
    if (e.k === 'whirl') continue;
    if (e.k === 'strike') {
      if (e.t === undefined) { if ((e.s - G.s) / Math.max(G.v, 8) < 1.45) { e.t = 0; e.sd = hash(e.v, 3) > .5 ? 1 : -1; if (e.sub === 'arrow') snd.arrows(); } continue; }
      continue;
    }
    if (e.k === 'man' || e.k === 'charm' || e.k === 'kobza') {
      if (Math.abs(e.s - G.s) < 3.4 && Math.abs(e.o - G.o - (e.s - G.s) * sy) < 2.1) { e.dead = 1; const X = cx(e.s) + e.o, c = e.k === 'man' ? foamC : e.k === 'charm' ? [.6, 1, .85] : [1, .8, .4]; for (let q = 0; q < 26; q++) spark(X, G.y + 1, -e.s, rnd(5), rnd(2, 8), rnd(5) - G.v * .6, rnd(.5, .9), .13, c, 1, 8);
        if (e.k === 'man') { G.men++; save.bank += 10; const p = 60 * G.combo; G.score += p; pop('Козака врятовано +' + p); snd.keg(); track('man'); addCombo(); }
        else if (e.k === 'charm') { G.ch = G.chM = (save.hel === 3 ? 11 : 7) + (has(3) ? 3 : 0); G.inv = 0; snd.charm(); pop('Оберіг: трощіть каміння!', 1); } else { if (twist !== 2) G.kb = G.kbM = save.hel === 1 ? 18 : 9; snd.kobza(); pop('Кобза кличе дукати', 1); } }
      continue;
    }
    if (e.k === 'raft') e.o = raftO(e);
    let best = 99, bx = 0; for (const q of [-2.5, 0, 2.6]) { const px = G.o + q * sy, ps = G.s + q * cy; if (e.k === 'rock') { const d = Math.hypot(e.o - px, e.s - ps) - e.r * 1.0 - .72; if (d < best) { best = d; bx = e.o - px; } } else if (e.k === 'raft') { const d = Math.hypot(Math.max(Math.abs(e.o - px) - 2.5, 0), Math.max(Math.abs(e.s - ps) - 1.6, 0)) - .7; if (d < best) { best = d; bx = e.o - px; } } else for (const w of [-1.9, -.6, .6, 1.9]) { const d = Math.hypot(e.o + Math.cos(e.a) * w - px, e.s + Math.sin(e.a) * w - ps) - .5 - .72; if (d < best) { best = d; bx = e.o - px; } } }
    e.m = Math.min(e.m === undefined ? 99 : e.m, best);
    if (best < 0 && G.ch > 0) { smash(e); continue; }
    if (best < 0) { const ex = cx(e.s) + e.o - Math.sign(bx) * e.r * .7; hurt(ex, G.y, -(G.s + 1), e.k === 'log' ? 'Колода!' : e.k === 'raft' ? 'Пліт!' : 'Камінь!'); G.o -= Math.sign(bx || 1) * Math.min(-best, .5); G.yaw -= Math.sign(bx || 1) * .25; if (e.k === 'log') { e.dead = 1; splash(cx(e.s) + e.o, G.y, -e.s, 20, 6); } e.near = 1; }
    else if (!e.near && e.s < G.s - 1 && e.m < 1.05 && G.inv <= 0) { e.near = 1; G.near++; track('near'); const p = 25 * G.combo; G.score += p; addCombo(); snd.near(); pop('Впритул +' + p); }
  }
  if (B) bossStep(dt); if (sea === 2) guardStep(dt); else if (sea) { fleetStep(dt); } if (play && sea !== 2) gunner(dt);
  // удари з неба й берега
  for (const e of ents) { if (e.s > G.s + 46) break; if (e.k !== 'strike' || e.t === undefined || e.dead) continue; e.t += dt; if (e.sub === 'som' && e.t > .75 && !e.go) { e.go = 1; som = { s: e.s, o: e.o, t: 0, d: e.o > G.o ? -1 : 1 }; snd.splash(1.2); splash(cx(e.s) + e.o - som.d * 4, riverH(e.o, e.s), -e.s, 40, 9); } if (e.t < 1.45) continue; e.dead = 1; const X = cx(e.s) + e.o, Y = riverH(e.o, e.s), d = Math.min(...[-2.5, 0, 2.6].map(q => Math.hypot(e.o - G.o - q * sy, e.s - G.s - q * cy)));
    if (e.sub === 'bolt') { strikeBolt(X, Y, -e.s); U.uFlash.value = calmMotion ? .3 : 1; snd.zap(); splash(X, Y, -e.s, 40, 11); G.shake = Math.max(G.shake, .6); } else if (e.sub === 'som') { G.shake = Math.max(G.shake, .5); } else if (e.sub === 'ball') { snd.splash(1); splash(X, Y, -e.s, 34, 10); } else { snd.thud(); splash(X, Y, -e.s, 16, 4); }
    if (d < e.r + .5) hurt(X, G.y, -e.s, e.sub === 'bolt' ? 'Блискавка!' : e.sub === 'ball' ? 'Ядро!' : e.sub === 'som' ? 'Сом-велетень!' : 'Стріли!'); else if (play && d < 14) { track('dodge'); if (e.sub === 'som') track('som'); const p = 20 * G.combo; G.score += p; if (d < 6) pop('Ухилилися +' + p); } }
  if (season && !(G.mode === 'title' && calmMotion)) { const n = dt * (season === 2 ? 95 : 16); for (let q = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); q > 0; q--) { const a = rnd(-4, 42), X = cx(G.s + a) + rnd(17); season === 2 ? spark(X, G.y + rnd(5, 14), -G.s - a, rnd(1.5) + 1, -rnd(2.2, 3.6), rnd(1), rnd(2, 3.2), rnd(.07, .13), [.95, .97, 1], .95, 0) : spark(X, G.y + rnd(5, 11), -G.s - a, rnd(2) + 1.5, -rnd(.6, 1.6), rnd(1.5), rnd(2.5, 4), rnd(.1, .17), Math.random() < .5 ? [.86, .5, .14] : [.78, .28, .1], 1, .25); } }
  if (season < 2 && (fishT -= dt) < 0) { fishT = rnd(2.5, 7); const a = G.s + rnd(16, 40), o = (Math.random() < .5 ? -1 : 1) * rnd(3, hw(a) - 2); fish.push({ s: a, o, t: 0, d: Math.random() < .5 ? -1 : 1 }); splash(cx(a) + o, riverH(o, a), -a, 5, 3); }
  if (som && (som.t += dt / 1.25) > 1) { splash(cx(som.s) + som.o + som.d * 4, riverH(som.o, som.s), -som.s, 60, 11); snd.splash(1.2); som = null; }
  for (let i = fish.length - 1; i >= 0; i--) { const q = fish[i]; if ((q.t += dt / .95) > 1) { splash(cx(q.s) + q.o + q.d * 2.6, riverH(q.o, q.s), -q.s, 9, 4); fish.splice(i, 1); } }
  if (G.ch > 0) { G.ch -= dt; if (Math.random() < dt * 60) { const a = rnd(PI); spark(cx(G.s) + G.o + Math.cos(a) * 1.7, G.y + rnd(0, 1.6), -G.s + Math.sin(a) * 3.8, rnd(.5), rnd(1, 3), -G.v * .5, .6, .16, Math.random() < .5 ? [1, .85, .4] : [.55, 1, .85], 1, -1); } if (G.ch <= 0) { G.ch = 0; G.inv = Math.max(G.inv, 1); } }
  if (G.kb > 0) { G.kb = Math.max(0, G.kb - dt); for (const e of ents) { if (e.s > G.s + 20) break; if (e.k !== 'coin' || e.dead || e.s < G.s - 3) continue; const k = 1 - Math.exp(-dt * 7); e.o += (G.o - e.o) * k; e.s += (G.s + 1 - e.s) * k * .5; } }
  if (play) {
    G.score += G.v * dt * (dashK ? 1.5 : 1) * .6; if (dashK) track('dash', G.v * dt);
    if (stg !== G.stage && i >= 0 && G.s >= STAGES[i].s0) { if (G.stage >= G.from && G.stage < stg && G.s > STAGES[stg].s0) { G.score += 100; passStage(G.stage); } G.stage = stg; G.ts = G.s < STAGES[stg].s0 + 3 ? G.t : -1; track('stage', stg, 1); if (stg > save.max) { save.max = stg; } card(STAGES[stg].n, STAGES[stg].d); snd.card(); }
    if (sea) { if (sea === 1 && G.s > SEA_L && !B) boss(); else if (sea === 2 && G.s > VL[2]) finish(true); else if (sea === 3 && !B) { if (!hb && G.s > 120) boss(); else if (hb && G.s > hb) finish(true); } if (sea === 3 && hb && !G.bm && G.s > hb - 125) { G.bm = 1; if (G.bs >= 3) { let n = 0; for (const e of ents) if (e.boom) { e.dead = 1; n++; splash(cx(e.s) + e.o, riverH(e.o, e.s), -e.s, 12, 5); } pop('Загату розбито, шлях вільний', 1); snd.cannon(); } else { card('Загата', 'Гавань перегородили колодами. Шукайте прохід із дукатами.', 2600); snd.horn(); } } } else if (G.s > END && !B) { if (G.stage === 8 && !G.ks) { passStage(8); save.wins++; track('win'); G.score += 500 + G.hull * 100; } boss(); }
  }
  if (play && save.hint < 4 && !sea) hints(dt);
  if (G.mode === 'sink') { G.sink += dt; if (G.sink > 1.5) finish(false); }
  if ((G.mode === 'title' && G.s > END - 100)) { G.s = 8; for (const l of landGeo) l.c = null; }
  // слід за човном і бризки від носа
  if ((trT -= dt) < 0) { trT = .07; trail.push({ x: x - sy * 3, s: G.s - 3.2, a: G.air > .05 ? 0 : 1, l: 0 }); if (trail.length > 46) trail.shift(); }
  for (const q of trail) { q.l += dt; q.s += dt * 2.2; }
  if (G.air < .05 && Math.random() < dt * (G.v - 8) * (1.2 + tb * 4)) { const sd = Math.random() < .5 ? -1 : 1; spark(x + sy * 3 + sd * .5, G.y + .25, -G.s - 3.1, sd * rnd(1.5, 4), rnd(1.5, 4.2), -G.v * .55 + rnd(1), rnd(.3, .6), rnd(.06, .15), foamC, .8); }
}

/* ---------- кадр ---------- */
const camP = V3(), camL = V3(), lt = V3(), pr = V3(), pu = V3(), cM = new T.Matrix4(); let camB = 0, camI = 0, camFov = 60, camRoll = 0;
function frame(dt) {
  clock += dt; const t = clock; U.uT.value = t; if (dt > 0) { const n = Math.max(1, Math.ceil(dt / .0168)); for (let i = 0; i < n; i++) step(dt / n); }
  const S = G.s, Sv = G.land ? Math.min(S, SITE - 52) : S; updLand(Sv); palAt(S);
  // палітра
  const set = (u, a) => u.value.fromArray(a); set(U.uTop, pal.top); set(U.uHor, pal.hor); set(U.uGlow, pal.glow); set(U.uSun, pal.sun); U.uSun.value.normalize(); set(U.uDeep, pal.deep); set(U.uShal, pal.shal); set(U.uFoam, pal.foam); U.uFogD.value = pal.fog[0]; U.uCloud.value = pal.cloud[0]; U.uStar.value = pal.star[0]; U.uRain.value = pal.rain[0]; rain.visible = pal.rain[0] > .03;
  if (pal.rain[0] > .5) { if ((flashT -= dt) < 0) { flashT = rnd(3, 8); U.uFlash.value = 1; setTimeout(snd.thunder, 350); } } U.uFlash.value = Math.max(0, U.uFlash.value - dt * (U.uFlash.value > .6 ? 5 : 1.9)); if (calmMotion) U.uFlash.value *= .3;
  hemi.color.setRGB(...pal.sky); hemi.groundColor.setRGB(...pal.ground); hemi.intensity = pal.ai[0]; sun.color.setRGB(...pal.light); sun.intensity = pal.li[0];
  U.uAmb.value.set(pal.sky[0], pal.sky[1], pal.sky[2]).multiplyScalar(pal.ai[0]); U.uLight.value.set(pal.light[0], pal.light[1], pal.light[2]).multiplyScalar(pal.li[0]); const lm = mixc(pal.sky, pal.light, .45); U.uBank.value.set(lm[0] * .5, lm[1] * .47, lm[2] * .4).multiplyScalar(pal.ai[0] * .7 + pal.li[0] * .3);
  foamC = [pal.foam[0] * (.25 + .5 * pal.ai[0] + .3 * pal.li[0]), pal.foam[1] * (.25 + .5 * pal.ai[0] + .3 * pal.li[0]), pal.foam[2] * (.25 + .5 * pal.ai[0] + .3 * pal.li[0])].map(v => Math.min(v, 1));
  U.uSwell.value = swell; { let n = 0; if (sea) for (const q of fleet) { const ds = q.s - S; if (q.bas || ds < -24 || ds > 190 || n >= 6) continue; const X = cx(q.s) + q.o, w = wave(X, q.s, t, .3), e = .9; const sl = (wave(X, q.s + 3, t, .2) - wave(X, q.s - 3, t, .2)) / 6, k = q.big ? 1.25 : 1; m4.compose(v1.set(X, riverH(0, q.s) + w * .9 + .15, -q.s), qt.setFromEuler(eu.set(sl, -Math.atan((cx(q.s + 1) - cx(q.s - 1)) / 2) - q.yaw, Math.sin(t * .8 + q.ph) * .06, 'YXZ')), v2.set(k, k, k)); hullK.setMatrixAt(n, m4); m4.multiply(cM.makeScale(1, q.sail, 1)); sailK.setMatrixAt(n, m4); sailK.setColorAt(n++, tcol.set(q.done ? 0xf4f4f0 : q.guard ? 0x8a93a8 : q.big ? 0xd0463a : 0xe9d9b0)); } setN(hullK, n); sent(hullK, n); setN(sailK, n); sent(sailK, n); if (n) sailK.instanceColor.needsUpdate = true; eu.order = 'XYZ'; }
  { let n = 0; for (const q of isles) { if (n > 2 || q.s < S - 40 || q.s > S + 210) continue; const X = cx(q.s), a = Math.atan((cx(q.s + 10) - cx(q.s - 10)) / 20); m4.compose(v1.set(X, riverH(0, q.s), -q.s), qt.setFromEuler(eu.set(-SLOPE, -a, 0)), v2.set(1, 1, 1)); isleM.setMatrixAt(n, m4); m4.compose(v1, qt, v2.set(q.f, 1, 1)); isleF.setMatrixAt(n++, m4); } setN(isleM, n); sent(isleM, n); setN(isleF, n); sent(isleF, n); }
  if (sea > 1) {
    let nb = 0, n = 0; guardGlow.length = 0; for (const q of fleet) { const ds = q.s - S; if (ds < -26 || ds > 200) continue; const X = cx(q.s) + q.o;
      if (q.bas && nb < 4) { m4.compose(v1.set(X, riverH(0, q.s), -q.s), qt.identity(), v2.set(1, 1, 1)); bastM.setMatrixAt(nb, m4); bastF.setMatrixAt(nb, m4); bastF.setColorAt(nb++, tcol.set(q.done ? 0xffffff : 0xb02a34)); }
      if (q.guard && n < 6 && ds < 170) { const lx = cx(q.ls) + q.lx, y = riverH(0, q.ls) + wave(lx, q.ls, t, .1), R = q.r + (G.dash ? 1.7 : 0); m4.compose(v1.set(lx, y + .75, -q.ls), qt.identity(), v2.set(R, 1, R)); beamM.setMatrixAt(n++, m4); guardGlow.push([X, riverH(0, q.s) + 4.2, -q.s + 4, 2.6, .9], [lx, y + 1, -q.ls, 1.2, .25], [lerp(X, lx, .5), lerp(y + 4, y + 1, .5), -(q.s + q.ls) / 2 + 2, 1.6, .16]); } }
    setN(bastM, nb); sent(bastM, nb); setN(bastF, nb); sent(bastF, nb); if (nb) bastF.instanceColor.needsUpdate = true; beamM.count = n; beamM.visible = n > 0; if (n) beamM.instanceMatrix.needsUpdate = true; const cs = -castle.position.z; castle.visible = cs > S - 60 && cs < S + 300 && (sea === 2 || hb > 0);
  } else { setN(bastM, 0); setN(bastF, 0); beamM.visible = false; }
  U.uHell.value.set(hell ? cx(hell.s) + hell.o : 0, hell ? hell.s : -999, hell ? 3.1 : 0);
  // уступи у шейдер
  let k = 0, base = 0; for (const l of ledges) { if (l.s < S - 60) { base -= l.drop; continue; } if (k < LMAX) { U.uLed.value[k].set(l.s, l.drop, l.len, l.skew); U.uLedP.value[k] = l.pow; k++; } } for (; k < LMAX; k++) { U.uLed.value[k].set(99999, 0, 1, 0); U.uLedP.value[k] = 0; } U.uBase.value = base; water.material.uniforms.uS.value = Math.floor(Sv);
  // човен
  const x = cx(S) + G.o, tan = Math.atan((cx(S + 1) - cx(S - 1)) / 2); boat.position.set(x, G.y - (G.mode === 'sink' || G.mode === 'over' ? Math.min(G.sink, 3) * .5 : 0), -S); const spin = G.spin * Math.sin(t * 9) * .22; boat.rotation.set(0, 0, 0); boat.rotation.order = 'YXZ'; boat.rotation.y = -(G.yaw + tan + spin); boat.rotation.x = G.pitch; boat.rotation.z = -G.roll + (G.mode === 'sink' || G.mode === 'over' ? Math.min(G.sink, 3) * .28 : 0);
  hullG.visible = !(G.inv > 0 && G.mode === 'play' && G.t > 1.1 && Math.floor(t * 14) % 2 === 0);
  const rate = G.dash ? 11 : G.mode === 'win' ? 3 * (G.land ? clamp(G.v / 4) : 1) : 5.2 + G.v * .08; rowP += rate * dt; cheer = G.mode === 'win' ? .8 + .2 * Math.sin(t) : Math.max(0, cheer - dt); for (let i = 0; i < 10; i++) { const ph = rowP + (i >> 1) * .1, cth = Math.sin(ph), lift = Math.max(0, Math.cos(ph)); crew[i].rotation.x = -.12 - cth * .3; crew[i].position.y = .38 + (cheer > 0 ? Math.abs(Math.sin(cheer * 9 + (i >> 1) * .7)) * .22 * Math.min(cheer * 2, 1) : 0); oars[i].o.rotation.set(0, oars[i].sd * cth * .45, -.34 + lift * .42); if (lift < .05 && cth > .0 && G.air < .05 && Math.random() < dt * 5) spark(x + oars[i].sd * 2.9, G.y + .1, -S + rnd(1.5), rnd(1), rnd(1, 2.6), rnd(1), .4, .1, foamC, .7); }
  rudder.rotation.y = G.st * .5; helm.rotation.y = G.st * .3; flag.rotation.y = -1.25 + Math.sin(t * .8) * .15 + G.st * .4;
  // об'єкти на воді
  halo.length = 0; if (boltT > 0 && (boltT -= dt) <= 0) bolt.visible = false; if (bolt.visible) bolt.material.opacity = clamp(boltT * 6);
  let bn2 = 0, np = 0; if (B) { const z = S + B.d, gx = cx(z) + B.o, w = wave(gx, z, t, .25), sk = B.dead ? Math.min(B.dead, 6) : 0; gal.position.set(gx, riverH(0, z) + .1 + w - sk * sk * .32, -z); gal.rotation.set(sk * .12, -Math.atan((cx(z + 1) - cx(z - 1)) / 2) - (B.to - B.o) * .035, Math.sin(t * .9) * .03 + sk * .1); for (let i = 0; i < 18; i++) { const ph = t * 3.6 + (i >> 1) * .12, q = galOars[i]; q.o.rotation.set(0, q.sd * Math.sin(ph) * .4, -.34 + Math.max(0, Math.cos(ph)) * .3); } gal.visible = S + B.d > S - 30 && sk < 6; }
  for (const q of shots) { const z = lerp(S + 3.5, S + (B ? B.d : 30) - 8.5, q.t), X = lerp(q.x, cx(z) + (q.big && B ? B.o : q.o), q.t), r = q.big ? 1.25 : .6; m4.compose(v1.set(X, G.y + 1.5 + Math.sin(q.t * PI) * 1.6, -z), qt.identity(), v2.set(r, r, r)); if (bn2 < 24) balls.setMatrixAt(bn2++, m4); if (Math.random() < .7) spark(X, G.y + 1.5 + Math.sin(q.t * PI) * 1.6, -z, rnd(.3), rnd(.3), -G.v * .6, .4, q.big ? .3 : .16, [.9, .88, .85], .5, 0); }
  { let n = 0; for (const q of fish) { if (n >= 6) break; const a = (q.t - .5) * 2.4; m4.compose(v1.set(cx(q.s) + q.o + q.d * 2.6 * q.t, riverH(q.o, q.s) + Math.sin(q.t * PI) * 2.1, -q.s), qt.setFromEuler(eu.set(0, q.d < 0 ? PI : 0, -a)), v2.set(1.25, 1.25, 1.25)); fishM.setMatrixAt(n++, m4); } setN(fishM, n); sent(fishM, n); }
  somM.visible = !!som; if (som) { const a = (som.t - .5), y = riverH(som.o, som.s); somM.position.set(cx(som.s) + som.o + som.d * a * 9, y - 1.6 + Math.sin(som.t * PI) * 4.6, -som.s); somM.rotation.set(0, som.d > 0 ? -PI / 2 : PI / 2, 0); somM.rotateX(-a * 2.3); somM.rotateZ(Math.sin(som.t * 9) * .18); const q = 1.15; somM.scale.set(q, q, q); }
  for (const q of gshots) { m4.compose(v1.set(lerp(q.x, cx(q.e.s) + q.e.o, q.t), G.y + 1.3 + Math.sin(q.t * PI) * .7, -lerp(q.s, q.e.s, q.t)), qt.identity(), v2.set(.6, .6, .6)); if (bn2 < 24) balls.setMatrixAt(bn2++, m4); }
  let nf2 = 0; qn = 0; for (const q of isles) { const ds = q.s - S; if (ds < -40 || ds > 130) continue; const X = cx(q.s), oc = q.f * (IW + hw(q.s)) / 2; quad(X, q.s, IW + 1.6, IL + 2, 1, .8, 0); for (const [d, x, l] of [[-11, -2.6, 7], [-6, 2.4, 8], [1, -1, 8], [7, 2.8, 7], [12, -2, 7]]) quad(cx(q.s + d) + oc + x, q.s + d, 1.5, l, 0, .8); }
  if (sea) for (const q of fleet) { const ds = q.s - S; if (ds > -20 && ds < 118) { const X = cx(q.s) + q.o; if (q.bas) { quad(X, q.s, 7, 7, 1, .8); continue; } quad(X, q.s, 2.7, 6, 1, .75); quad(X, q.s - 7, 1.9, 4.5, 1, .5); quad(X, q.s, 2.4, 5.6, 3, .8); } } if (som) { quad(cx(som.s) + som.o - som.d * 4, som.s, 3, 3, 1, .9 * (1 - som.t)); } if (B && gal.visible) { const z = S + B.d, x = cx(z) + B.o; quad(x, z, 4.2, 10.5, 1, .8); quad(x, z - 12, 3, 7, 1, .55); quad(x, z, 3.6, 9.6, 3, .8); } const cnt = rocks.map(() => 0), cnN = rocks.map(() => 0), cnF = [0, 0]; let nl = 0, nc = 0, nk = 0, nr = 0, nh = 0, nz = 0, nm = 0, na = 0, ng = 0; const mo = U.uMapO.value.set(Math.round((cx(S + 26) * .5 + cx(S) * .5) * 4) / 4, S - 13);
  for (const e of ents) {
    if (e.s < S - 22) continue; if (e.s > S + 235) break; const X = cx(e.s) + e.o, Y = riverH(e.o, e.s), inMap = e.s < S + 124;
    if (e.k === 'rock') { if (e.dead) continue; const j = e.v % 5, r = e.r; if (e.s > S + 84 && save.gfx !== 2) { const q = e.v & 1; if (cnF[q] < 90) { m4.compose(v1.set(X, Y - r * .1, -e.s), qt.setFromEuler(eu.set(0, e.a, 0)), v2.set(r, r * e.h, r)); rocksF[q].setMatrixAt(cnF[q]++, m4); } } else if (cnt[j] < 70) { m4.compose(v1.set(X, Y - r * .1, -e.s), qt.setFromEuler(eu.set(0, e.a, 0)), v2.set(r, r * e.h, r)); rocks[j].setMatrixAt(cnt[j]++, m4); if (e.s < S + 66) cnN[j] = cnt[j]; } if (inMap) quad(X, e.s + r * 2.75, r * 3, r * 5, 0, .75 + turb(e.s) * .4, 0); }
    else if (e.k === 'log') { if (e.dead || nl >= 14) continue; const w = wave(X, e.s, t, ampOf(turb(e.s))); m4.compose(v1.set(X, Y + w, -e.s), qt.setFromEuler(eu.set(Math.sin(t + e.a) * .2, e.a, w * .15)), v2.set(1, 1, 1)); logs.setMatrixAt(nl++, m4); if (inMap) { quad(X, e.s, 3.1, 1.3, 1, .75, e.a); quad(X, e.s, 2.8, .9, 3, .6, e.a); } }
    else if (e.k === 'coin') { if (e.dead || nc >= 90 || e.s > S + 150) continue; m4.compose(v1.set(X, Y + 1.25 + Math.sin(t * 2.4 + e.s) * .16, -e.s), qt.setFromEuler(eu.set(0, t * 2.6 + e.s * .35, 0)), v2.set(1, 1, 1)); coins.setMatrixAt(nc++, m4); if (inMap) quad(X, e.s, .9, .9, 3, .35); }
    else if (e.k === 'keg') { if (e.dead || nk >= 4) continue; m4.compose(v1.set(X, Y + .55 + Math.sin(t * 2 + e.s) * .12, -e.s), qt.setFromEuler(eu.set(.25 + Math.sin(t * 1.6) * .15, t * .5, .2)), v2.set(1.15, 1.15, 1.15)); kegs.setMatrixAt(nk++, m4); if (inMap) { quad(X, e.s, 1.9, 1.9, 1, .6); } }
    else if (e.k === 'raft') { if (e.dead || nr >= 8) continue; const o = raftO(e), x = cx(e.s) + o, w = wave(x, e.s, t, ampOf(turb(e.s))); m4.compose(v1.set(x, riverH(o, e.s) + w * .7 + .05, -e.s), qt.setFromEuler(eu.set(Math.sin(t * 1.2 + e.ph) * .06, Math.sin(t * .5 + e.ph) * .15, w * .1)), v2.set(1, 1, 1)); rafts.setMatrixAt(nr++, m4); if (inMap) { quad(x, e.s, 3.6, 2.7, 1, .8); quad(x, e.s, 3.4, 2.4, 3, .6); } }
    else if (e.k === 'charm' || e.k === 'kobza') { const c = e.k === 'charm'; if (e.dead || (c ? nh : nz) >= 3) continue; m4.compose(v1.set(X, Y + 1.7 + Math.sin(t * 2.2 + e.s) * .2, -e.s), qt.setFromEuler(eu.set(0, t * 1.8, c ? 0 : .35)), v2.set(1.25, 1.25, 1.25)); (c ? charms : kobzas).setMatrixAt(c ? nh++ : nz++, m4); halo.push([X, Y + 1.7, -e.s, c]); if (inMap) quad(X, e.s, 2, 2, 1, .5); }
    else if (e.k === 'find') { if (e.dead || nf2 >= 3 || e.s > S + 160) continue; const w = wave(X, e.s, t, ampOf(turb(e.s))); m4.compose(v1.set(X, Y + w * .7 + .35, -e.s), qt.setFromEuler(eu.set(Math.sin(t * 1.3) * .12, Math.sin(t * .6) * .5, w * .25)), v2.set(1.15, 1.15, 1.15)); chests.setMatrixAt(nf2++, m4); halo.push([X, Y + 1.1, -e.s, 0]); if (inMap) { quad(X, e.s, 1.9, 1.6, 1, .6); quad(X, e.s, 1.6, 1.4, 3, .6); } }
    else if (e.k === 'man') { if (e.dead || nm >= 4) continue; const w = wave(X, e.s, t, ampOf(turb(e.s))); m4.compose(v1.set(X, Y + w - .4, -e.s), qt.setFromEuler(eu.set(.12 + Math.sin(t * 2) * .1, PI + Math.sin(t * .8 + e.a) * .4, Math.sin(t * 5 + e.a) * .14)), v2.set(1.5, 1.5, 1.5)); men.setMatrixAt(nm++, m4); if (inMap) quad(X, e.s, 1.8, 1.8, 1, .7); }
    else if (e.k === 'strike') { if (e.t === undefined || e.dead) { if (e.dead && e.sub === 'arrow' && inMap && e.t < 1.46 + 1) quad(X, e.s, 2, 2, 1, .4); continue; } if (e.sub === 'som' && inMap) quad(X, e.s, 3.4, 3.4, 2, .9); const k = Math.min(e.t / 1.45, 1), w = wave(X, e.s, t, ampOf(turb(e.s))); for (const q of [1, 1 - k]) if (ng < 16 && q > .03) { const r = (e.r + .3) * q; m4.compose(v1.set(X, Y + w + .55, -e.s), qt.identity(), v2.set(r, 1, r)); rings.setMatrixAt(ng, m4); rings.setColorAt(ng++, tcol.set(e.sub === 'bolt' ? 0x9fd0ff : e.sub === 'som' ? 0xffb03a : 0xff5a4a)); }
      if (e.sub === 'ball' && bn2 < 24) { const q = k, sx = cx(e.bs) + e.bx, pz = lerp(e.bs, e.s, q); m4.compose(v1.set(lerp(sx, X, q), Y + 1.8 * (1 - q) + 30 * q * (1 - q), -pz), qt.identity(), v2.set(1.35, 1.35, 1.35)); balls.setMatrixAt(bn2++, m4); }
      if (e.sub === 'arrow' && k > .35) { const q = (k - .35) / .65; for (let i = 0; i < 9 && na < 60; i++) { const ox = (hash(i, e.v) - .5) * 3.8, oz = (hash(i + 40, e.v) - .5) * 3.8, sx = X + e.sd * 24, a = (1 - q), px = lerp(sx, X + ox, q), py = Y + 9 * a + 34 * q * a, pz = -e.s + oz; const vx = X + ox - sx, vy = -9 + 34 * (1 - 2 * q); m4.compose(v1.set(px, py, pz), qt.setFromUnitVectors(v3.set(0, 0, -1), v2.set(vx, vy, 0).normalize()), v2.set(1.3, 1.3, 1.3)); arrows.setMatrixAt(na++, m4); } } }
    else if (e.k === 'powder') { if (e.dead || np >= 3) continue; m4.compose(v1.set(X, Y + .55 + Math.sin(t * 2 + e.s) * .12, -e.s), qt.setFromEuler(eu.set(.2 + Math.sin(t * 1.6) * .12, t * .5, .15)), v2.set(1.25, 1.25, 1.25)); powders.setMatrixAt(np++, m4); halo.push([X, Y + 1.6, -e.s, 0]); if (inMap) quad(X, e.s, 1.9, 1.9, 1, .6); }
    else if (e.k === 'whirl' && e.hell) { if (inMap) { quad(X, e.s, 10.4, 10.4, 2, 1); quad(X, e.s, 6, 6, 2, 1); quad(X, e.s, 4.2, 4.2, 3, 1.1); } }
    else if (e.k === 'whirl' && inMap) { quad(X, e.s, e.r * 1.35, e.r * 1.35, 2, 1); }
  }
  rocks.forEach((m, i) => { setN(m, cnt[i], cnN[i]); sent(m, cnt[i]); }); rocksF.forEach((m, i) => { setN(m, cnF[i]); sent(m, cnF[i]); });
  for (const [m, n] of [[logs, nl], [coins, nc], [kegs, nk], [rafts, nr], [charms, nh], [kobzas, nz], [men, nm], [arrows, na], [rings, ng], [balls, bn2], [powders, np], [chests, nf2]]) { setN(m, n); sent(m, n); } if (rings.instanceColor) rings.instanceColor.needsUpdate = true;
  for (const q of trail) if (q.a) { const f = Math.max(0, 1 - q.l / 3.2), w = .85 + q.l * .85; quad(q.x, q.s, w, 1.3, 1, f * .5); }
  const f3 = G.air > .05 ? .15 : 1; quad(x, S, 2.1, 4.6, 1, .55 * f3, -(G.yaw + tan)); quad(x + .35, S - .2, 1.9, 4.5, 3, .7, -(G.yaw + tan)); qGeo.instanceCount = qn; qA.needsUpdate = qB.needsUpdate = true;
  // вітряки
  for (let i = 0; i < SLOTS; i++) { const m = millAt[i]; if (m) { m4.makeRotationY(m.a).setPosition(m.p.x + Math.sin(m.a) * 3, m.p.y + 5.55, m.p.z + Math.cos(m.a) * 3); m4.multiply(cM.makeRotationZ(t * .8 + i)); m4.multiply(cM.makeScale(1.3, 1.3, 1.3)); } else m4.makeScale(0, 0, 0); mills.setMatrixAt(i, m4); } mills.instanceMatrix.needsUpdate = true;
  const bn = season === 2 || pal.rain[0] > .4 || pal.star[0] > .5 ? 0 : 12; for (let i = 0; i < bn; i++) { const a = t * .13 + i * .2 + (i % 3) * 2, R = 20 + i * 2.2, bs = S + 46 + Math.sin(a) * R; m4.compose(v1.set(cx(bs) + Math.cos(a) * R * 1.2, G.y + 11 + (i % 4) * 1.7 + Math.sin(t * .5 + i) * 1.3, -bs), qt.setFromEuler(eu.set(.1, -a + PI, .12)), v2.set(1, 1, 1)); birds.setMatrixAt(i, m4); } setN(birds, bn); sent(birds, bn);
  // частинки
  for (let i = 0; i < PN; i++) { const p = parts[i]; if (p.l > 0) { p.l -= dt; p.vy -= p.gr * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const a = clamp(p.l / p.L); pp[i * 3] = p.x; pp[i * 3 + 1] = p.y; pp[i * 3 + 2] = p.z; pc[i * 4] = p.c[0]; pc[i * 4 + 1] = p.c[1]; pc[i * 4 + 2] = p.c[2]; pc[i * 4 + 3] = p.a * Math.min(1, a * 2.2); ps[i] = p.sz * (1.5 - a * .5) * 1.5; } else if (ps[i]) { ps[i] = 0; pc[i * 4 + 3] = 0; pp[i * 3 + 1] = -9999; } } for (const k of ['position', 'col', 'sz']) pGeo.attributes[k].needsUpdate = true;
  // ліхтар, вогнища, світлячки
  const lp = pal.lamp[0], fl = 1 + Math.sin(t * 11) * .05 + Math.sin(t * 17.3) * .04; boat.updateMatrixWorld(true); lt.set(.3, 1.72, 3.25).applyMatrix4(hullG.matrixWorld); lamp.position.set(lt.x, lt.y + 1.6, lt.z - 5); lamp.intensity = lp * 1.15 * fl; U.uLampP.value.copy(lamp.position); U.uLamp.value.set(1, .62, .28).multiplyScalar(lp * fl);
  let gi = 0; const gl = (x, y, z, sz, c, a) => { if (gi >= GN) return; gp.set([x, y, z], gi * 3); gc.set([c[0] * a, c[1] * a, c[2] * a, 1], gi * 4); gs[gi++] = sz; }; if (lp > .02 && hullG.visible) gl(lt.x, lt.y, lt.z, 2.6, [1, .66, .3], Math.min(lp, 1) * .8 * fl);
  if (lp > .1) if (!sea) for (const L of fires) for (const q of L) if (-q.z > S - 10 && -q.z < S + 170) { const f = .75 + .25 * Math.sin(t * 9 + q.z) * Math.sin(t * 5.3 + q.x), fg = Math.exp(-Math.pow((-q.z - S) * U.uFogD.value, 2)); gl(q.x, q.y, q.z, 4.2, [1, .55, .2], Math.min(lp, 1) * f * fg); }
  const ff = season || sea ? 0 : clamp((pal.star[0] - .3) * 2.2) * (1 - pal.rain[0]); if (ff > .02) for (let i = 0; i < 46; i++) { const c = Math.floor((S + i * 1.9) / 87.4), s = c * 87.4 + ((87.4 - i * 1.9) % 87.4), sd = i & 1 ? 1 : -1, q = Math.max(0, Math.sin(t * 1.5 + i * 2.1)); gl(cx(s) + sd * (hw(s) - 1.5 + hash(i, 3) * 5) + Math.sin(t * .6 + i) * 1.2, baseSm(s) + 1.2 + hash(i, 8) * 3.4 + Math.sin(t * .9 + i) * .5, -s, .5, [.75, 1, .4], q * ff); }
  for (const q of guardGlow) gl(q[0], q[1], q[2], q[3], [1, .78, .4], q[4]); if (castle.visible && sea === 2) for (const [a, b, c] of castleLights) { v3.set(a, b, c).applyMatrix4(castle.matrixWorld); gl(v3.x, v3.y, v3.z, 3.4, [1, .66, .3], .8 + .15 * Math.sin(t * 7 + a)); }
  for (const q of halo) gl(q[0], q[1], q[2], 4.6, q[3] ? [.45, 1, .8] : [1, .7, .3], .5 + .12 * Math.sin(t * 4)); if (G.ch > 0) for (let i = 0; i < 5; i++) gl(x + Math.sin(t * 3 + i * 1.26) * 1.9, G.y + .9, -S + Math.cos(t * 3 + i * 1.26) * 3.9, 3.2, i % 2 ? [1, .8, .35] : [.4, 1, .8], clamp(G.ch) * .75);
  for (let i = gi; i < GN; i++) { gs[i] = 0; gp[i * 3 + 1] = -9999; } for (const k of ['position', 'col', 'sz']) gGeo.attributes[k].needsUpdate = true;
  if (G.mode === 'win') { if ((fwT -= dt) < 0) { fwT = rnd(.45, 1.1); const X = cx(S + 50) + rnd(24), Y = G.y + rnd(17, 27), Z = -S - rnd(42, 62), c = [[1, .8, .35], [1, .35, .35], [.5, .8, 1], [.75, 1, .55]][Math.random() * 4 | 0]; for (let i = 0; i < 70; i++) { const a = rnd(PI), b = Math.acos(rnd(1)), v = rnd(7, 11); spark(X, Y, Z, Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v, rnd(1, 1.9), .55, c, 1, 5); } snd.boom(); } }
  // камера
  const pt = cam.aspect < 1, ti = G.mode === 'title'; camB = damp(camB, B && !ti ? 1 : 0, 1.5, dt); let D = (pt ? 14 : 11) + camB, H = (pt ? 9 : 6.1) + camB * 1.2, ahead = (pt ? 13 : 15) + camB * 4; let tx, ty, tz, lx, ly, lz;
  if (ti) { const a = .75 + Math.sin(t * .09) * .35; tx = x + Math.sin(a) * (pt ? 15 : 11); ty = G.y + 3.1 + (pt ? 1.6 : 0); tz = -S + Math.cos(a) * (pt ? 16 : 10.5); const q = pt ? 0 : sheetOn ? -4.2 : 4.6; lx = x - Math.cos(a) * q - (pt ? 0 : 1); ly = G.y + (pt ? -2.6 : 1.9); lz = -S - 1.5 + Math.sin(a) * q; }
  else { const sb = S - D; tx = lerp(x, cx(sb) + G.o * .9, .55); ty = G.y * .6 + riverH(0, sb) * .4 + H; tz = -sb; lx = lerp(x, cx(S + ahead) + G.o * .82, .6); ly = G.y * .5 + riverH(0, S + ahead) * .5 + 1.2; lz = -S - ahead; }
  if (G.mode === 'win') { winT += dt; const w = sst(0, 5, winT); tx += w * 4; ty += w * 3.5; tz += w * 3; lx -= w * (pt ? 5 : 3); ly += w * (pt ? 2.5 : 1); if (G.land) { const q = sst(.3, 5.5, winT), c = camp.g.position, a = .62 + Math.sin(t * .11) * .1; tx = lerp(tx, c.x + SD + Math.sin(a) * (pt ? 34 : 26), q); tz = lerp(tz, c.z + Math.cos(a) * (pt ? 46 : 30), q); ty = lerp(ty, c.y + (pt ? 20 : 11.5), q); lx = lerp(lx, c.x + (pt ? 12 : 9), q); ly = lerp(ly, c.y - (pt ? 4 : 0), q); lz = lerp(lz, c.z + (pt ? 4 : 0), q); } } else winT = 0;
  if (!camI) { camP.set(tx, ty, tz); camL.set(lx, ly, lz); camI = 1; } else { camP.x = damp(camP.x, tx, 7, dt); camP.y = damp(camP.y, ty, 5, dt); camP.z = tz; camL.x = damp(camL.x, lx, 7, dt); camL.y = damp(camL.y, ly, 5, dt); camL.z = lz; }
  const sh = G.shake * G.shake * (calmMotion ? .1 : .5); cam.position.set(camP.x + Math.sin(t * 61) * sh, camP.y + Math.sin(t * 53) * sh, camP.z); const minY = baseSm(-camP.z) + 1.6; if (cam.position.y < minY) cam.position.y = minY; cam.up.set(0, 1, 0); cam.lookAt(camL); camRoll = damp(camRoll, ti || calmMotion ? 0 : -G.st * .045 - G.roll * .12, 4, dt); cam.rotateZ(camRoll);
  const fv = (pt ? 72 : 58) + clamp((G.v - 15) * .55, 0, 12) * (calmMotion ? .3 : 1); camFov = damp(camFov, ti ? (pt ? 62 : 48) : fv, 4, dt); if (dt === 0 && !camFov) camFov = fv; cam.fov = camFov; cam.updateProjectionMatrix(); U.uCam.value.copy(cam.position); U.uPx.value = ren.domElement.height / (2 * Math.tan(cam.fov * PI / 360));
  // тінь: прив'язка до сітки, щоб не мерехтіла
  const sd = v1.copy(U.uSun.value); if (sd.y < .3) { sd.y = .3; sd.normalize(); } pr.set(0, 1, 0).cross(sd).normalize(); pu.crossVectors(sd, pr); v2.set(cx(S + 20), G.y, -S - 20); const tx2 = 88 / sun.shadow.mapSize.x, a1 = v2.dot(pr), a2 = v2.dot(pu); v2.addScaledVector(pr, Math.round(a1 / tx2) * tx2 - a1).addScaledVector(pu, Math.round(a2 / tx2) * tx2 - a2); sun.target.position.copy(v2); sun.position.copy(v2).addScaledVector(sd, 110); sun.target.updateMatrixWorld(); 
  campShow(S, t);
  // малювання
  cullDecor(S);
  if (sheetOn === 'sich') { sichDraw(dt, t); if (has(3) && (bellT -= dt) < 0) { bellT = 3.2; snd.bell(.45); } snd.tick(0, 0, 0); return; }
  ren.setRenderTarget(mapRT); ren.setClearColor(0, 0); ren.clear(); ren.render(mapScene, mapCam); ren.setRenderTarget(null); ren.clear(); ren.render(scene, cam);
  if ((gullT -= dt) < 0) { gullT = sea ? rnd(3, 8) : rnd(9, 22); if (birds.count) snd.gull(sea ? 1 : .6); }
  if (!sea && (bellT -= dt) < 0) { const b = CHURCH.find(c => c > S - 25 && c < S + 75); bellT = b ? 2.3 : .5; if (b) snd.bell(1 - Math.abs(b - S - 10) / 90); }
  if (G.mode !== 'title') hud(); snd.tick(turb(S), pal.rain[0], G.mode === 'play' ? clamp(.25 + (B ? .35 : 0) + G.stage * .07 + turb(S) * .3 + (G.dash ? .2 : 0)) : 0);
}
let gullT = 4, bellT = 0, rowP = 0, fwT = 0, winT = 0; const halo = [], tcol = new T.Color();

/* ---------- Січ: окрема невелика сцена над панеллю ---------- */
let si = null, camp = null; function sichInit() {
  const sc = new T.Scene(), cm = new T.PerspectiveCamera(40, 1, 1, 400), mt = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); sc.background = new T.Color(0xf2d9ae); sc.fog = new T.Fog(0xf2d9ae, 60, 190); sc.add(new T.HemisphereLight(0xe8eefc, 0x9a8258, .72)); const L = new T.DirectionalLight(0xffdca4, .72); L.position.set(-30, 34, 26); sc.add(L);
  si = Object.assign({ sc, cm, a: 0 }, sichBuild(sc, mt, 0));
}
function sichBuild(sc, mt, bank) { // bank: стоїть на березі Хортиці, а не на острівці в панелі
  const put = (k, x, y, z, a, c) => DEC[k][2].map(([g, col, m, j]) => [g, col, TR(x, y, z, 0, a, 0, c).multiply(m || new T.Matrix4()), j]), dirt = 0xb99a68, mesh = P => { const m = new T.Mesh(model(P), mt); m.castShadow = m.receiveShadow = !!bank; sc.add(m); return m; }, plate = (x, z, a, b, c = 0x8f7a4c, ry = 0) => [Cyl(1, 1, .06, 14), c, TR(x, .05, z, 0, ry, 0, a, 1, b), .03], grassy = (x, y, z, i) => mixc(rgb(0x86a04a), rgb(0xaab45a), hash(i, 2));
  const house = (x, z, a, w, d, wall, roof) => { const m = TR(x, 0, z, 0, a), q = (g, c, t, j) => [g, c, m.clone().multiply(t), j]; return [plate(x, z, w * .68, d * .9, 0x7d6d42, a), q(Box(w, 1.7, d), wall, TR(0, .85, 0), .05), q(Cyl(d * .7, d * .7, w + .7, 3), roof, TR(0, 1.55 + d * .35, 0, 0, 0, PI / 2, 1, 1, 1).multiply(TR(0, 0, 0, 0, PI / 2)), .09), q(Box(.7, 1.2, .1), 0x4a3324, TR(0, .6, d / 2 + .03)), q(Box(.5, .45, .1), 0x3a3f46, TR(-w * .3, 1, d / 2 + .03)), q(Box(.5, .45, .1), 0x3a3f46, TR(w * .3, 1, d / 2 + .03))]; };
  const pr = (() => { const g = new T.RingGeometry(.1, 170, 30, 9).rotateX(-PI / 2); return [[g, (x, y, z) => mixc(rgb(0x2f7f93), rgb(0x8fb4a8), clamp(Math.hypot(x, z) / 120)), TR(0, -.9, 0), .012]]; })();
  mesh([...(bank ? [[Cyl(17.2, 20.5, 2.2, 22, true), grassy, TR(0, -1.1, 0), .05], [new T.RingGeometry(.05, 17.2, 22, 6).rotateX(-PI / 2), grassy, TR(0, .02, 0), .04]] : [...pr, [Cyl(18.5, 21.5, 1.6, 22), (x, y, z, i) => mixc(rgb(0xd0ba8a), rgb(0xb9a070), hash(i, 2)), TR(0, -.95, 0), .04], [Cyl(17, 18.6, 1.1, 22, true), grassy, TR(0, -.53, 0), .05], [new T.RingGeometry(.05, 17, 22, 6).rotateX(-PI / 2), (x, y, z, i) => mixc(rgb(0x7f9c47), rgb(0xb0b75c), clamp(noise(x * .22 + 9, z * .22 + 3) * .8 + hash(i, 2) * .25)), TR(0, .02, 0), .03], ...put('reed', 17.5, -.6, 7, 1, 1), ...put('reed', -17.8, -.6, 8, 1, 1.1)]), plate(0, 1, 6.2, 5.2, dirt), plate(0, 11, 1.5, 7, dirt), plate(0, -5, 1.5, 4, dirt), plate(7, 1, 5, 1.2, dirt), plate(-7, 1, 5, 1.2, dirt),
    ...put('oak', -15, 0, -5, 1, 1.3), ...put('oak', 14.5, 0, -7.5, 2, 1.2), ...put('poplar', -11.5, 0, -11.5, 0, 1.2), ...put('poplar', -8, 0, -14, 1, 1.35), ...put('poplar', 9.5, 0, -13, 2, 1.25), ...put('bush', 15.5, 0, 3, 1, 1), ...put('bush', -15.6, 0, 4.6, 3, 1.1), [Cyl(.09, .13, 7, 6), 0x6a4630, TR(0, 3.5, 1)], [Box(2.3, 1.4, .06), 0xb3203a, TR(1.2, 6.1, 1), 0], [Ball(.18, 1), 0xe8b94a, TR(0, 7.1, 1)],
    ...[[-3.2, 4.2], [3.4, 4.6], [0, -2.6]].flatMap(([x, z], i) => [[Cone(1.35, 2, 7), i % 2 ? 0xcdbd98 : 0xe0d3b2, TR(x, 1, z, 0, i), .05], plate(x, z, 1.6, 1.6, 0x8f7a4c)])]);
  const B = [
    [-10, 1, [...house(0, 0, PI / 2 - .25, 7, 3.4, 0xf1e9d8, 0xc39a4e), [Box(.6, 1.6, .6), 0xe4dac6, TR(-.6, 4.2, 1.6)]]],
    [6, 7.5, [plate(0, 0, 2.6, 2.4, 0x7d6d42), [Cyl(.07, .09, 3, 4), WOOD, TR(-.8, 1.4, 0, 0, 0, -.5)], [Cyl(.07, .09, 3, 4), WOOD, TR(.8, 1.4, 0, 0, 0, .5)], [Cyl(.06, .06, 1, 4), 0x2c2d31, TR(0, 2.1, 0)], [Ball(.85, 1), 0x2f3034, TR(0, 1.25, 0, 0, 0, 0, 1, .8, 1)], [Cyl(.68, .68, .08, 9), 0xe3c36a, TR(0, 1.78, 0)], [Cone(.5, .8, 5), 0xff8a2a, TR(0, .35, 0), .2], [Box(3, .14, .8), 0x8a6242, TR(0, .7, 2)], [Box(.2, .7, .6), WOOD, TR(-1.2, .35, 2)], [Box(.2, .7, .6), WOOD, TR(1.2, .35, 2)], [Cyl(.3, .36, .9, 7), 0x8a5a34, TR(-2, .45, .5)]]],
    [10.5, 2, [...house(0, 0, -PI / 2 + .2, 4.4, 3.2, 0x9a7a58, 0x6e5140), [Cyl(.45, .6, 3.6, 6), 0x8d837a, TR(1, 2.6, -1.4)], [Box(.9, .35, .45), 0x3a3c42, TR(-2.6, .85, 1)], [Cyl(.28, .34, .7, 6), WOOD, TR(-2.6, .35, 1)], [Cone(.32, .5, 5), 0xff7a24, TR(-2.3, .5, -.6), .2]]],
    [0, -9, put('church', 0, 0, 0, PI / 2, .92).concat([plate(0, 0, 4.6, 3.4, 0x7d6d42)])],
    [-10.5, 9, put('tower', 0, 0, 0, .5, 1.25).concat([plate(0, 0, 1.9, 1.9, 0x7d6d42)])],
    [-7.5, -7.5, [...house(0, 0, .5, 3.8, 3, 0xc9b894, 0x7c5a44), [Box(1, .7, .7), 0x8a5a34, TR(2.6, .35, 1.6, 0, .4)], [Box(1.04, .12, .74), 0xe8b94a, TR(2.6, .62, 1.6, 0, .4)], [Ball(.3, 1), 0xf0c24a, TR(2.6, .78, 1.6, 0, 0, 0, 1.4, .5, .9)]]],
    bank ? [0, 20, [[Box(13, .22, 3), 0x8a6242, TR(0, -2.4, 2.4), .1], ...[-5.8, 0, 5.8].flatMap(x => [[Cyl(.16, .16, 3, 5), WOOD, TR(x, -3, 1.2)], [Cyl(.16, .16, 3.6, 5), WOOD, TR(x, -2.8, 3.7)]]), ...[0, 1, 2, 3, 4, 5].map(i => [Box(2.4, .2, .7), 0x9a7048, TR(0, -.1 - i * .42, -2.2 + i * .62), .1])]] : [0, 20, [[Box(2.6, .2, 9), 0x8a6242, TR(0, .25, 0), .1], ...[-3.6, 0, 3.6].flatMap(z => [[Cyl(.14, .14, 2.4, 5), WOOD, TR(-1.2, -.3, z)], [Cyl(.14, .14, 2.4, 5), WOOD, TR(1.2, -.3, z)]]), [Ball(1, 2), 0x6d4528, TR(3.1, -.35, .6, 0, .1, 0, 1.05, .8, 3.9), .05], [Ball(1, 2), 0xa9793f, TR(3.1, -.12, .6, 0, .1, 0, .78, .62, 3.2), .05], [Cyl(.06, .08, 3.6, 5), WOOD, TR(3.1, 2, 0)], [Box(1.9, .25, .25), 0xefe6d2, TR(3.1, 3.3, 0)]]],
    [0, 0, (() => { const P = []; for (let i = 0; i < 64; i++) { const a = i / 64 * TAU; if (Math.abs(a - PI / 2) < .2) continue; P.push([Cyl(.34, .36, 2.5 + hash(i, 1) * .4, 5), i % 3 ? 0x7d5a3c : 0x8d6845, TR(Math.cos(a) * 16.6, 1.1, Math.sin(a) * 16.6), .06], [Cone(.36, .6, 5), 0x94714c, TR(Math.cos(a) * 16.6, 2.7 + hash(i, 1) * .2, Math.sin(a) * 16.6), .05]); } for (const a of [.35, .95, 2.2, 2.8]) { const m = TR(Math.cos(a) * 15, 0, Math.sin(a) * 15, 0, PI / 2 - a); P.push([Cyl(.2, .3, 2.4, 7), 0x2c2d31, m.clone().multiply(TR(0, 2.6, 1.6, PI / 2)), .03], [Box(1.3, 2, 2), 0x8a6242, m.clone().multiply(TR(0, 1.1, .6)), .06]); } return P; })()]
  ].map(([x, z, P], i) => { const m = mesh(P); m.position.set(x, 0, z); const g = i === 7 ? null : mesh([[Box(3, .1, .14), 0x8a6a48, TR(0, .14, 1.3)], [Box(3, .1, .14), 0x8a6a48, TR(0, .14, -1.3)], [Box(.14, .1, 2.6), 0x8a6a48, TR(1.5, .14, 0)], [Box(.14, .1, 2.6), 0x8a6a48, TR(-1.5, .14, 0)], ...[[-1.5, -1.3], [1.5, -1.3], [1.5, 1.3], [-1.5, 1.3]].map(([a, b]) => [Cyl(.07, .09, .9, 4), WOOD, TR(a, .4, b)])]); if (g) g.position.set(x, 0, i === 6 ? 17 : z); return { m, g, t: has(i) ? 9 : 0 }; });
  const men = [[0xf3ecdc, 0xb3203a], [0xe9e2d0, 0], [0x4e7aa6, 0x2f6b8c], [0xc9574a, 0]].map(q => { const m = new T.InstancedMesh(cossack(...q), mt, 4); m.frustumCulled = false; sc.add(m); return m; }); return { B, men };
}
function sichMen(men, t) { const n = 4 + save.sich.length; for (let i = 0; i < 16; i++) { const on = i < n, R = 3.6 + (i * 2.3) % 9, v = (.5 + hash(i, 4) * .35) / R * (i & 1 ? 1 : -1), q = i * 2.4 + t * v, x = Math.cos(q) * R, z = Math.sin(q) * R * .8 + 1; m4.compose(v1.set(x, .08 + Math.abs(Math.sin(t * 5 + i)) * .06, z), qt.setFromEuler(eu.set(0, -q + (v > 0 ? PI : 0), 0)), v2.setScalar(on ? 1.15 : 0)); men[i % 4].setMatrixAt(i >> 2, m4); } for (const m of men) m.instanceMatrix.needsUpdate = true; }
const SITE = FORT[1], SD = 19.5; // ваша Січ на березі Хортиці
function campInit() { const g = new T.Group(); camp = sichBuild(g, MTree, 1); camp.g = g; for (const m of camp.men) m.castShadow = false; g.position.set(cx(SITE) - hw(SITE) - SD, baseSm(SITE) + 2.95, -SITE); g.rotation.y = PI / 2 - Math.atan((cx(SITE + 8) - cx(SITE - 8)) / 16); g.visible = false; scene.add(g); }
function campShow(S, t) { const on = !sea && S > SITE - 190 && S < SITE + 50; camp.g.visible = on; if (!on) return; camp.g.position.y = baseSm(SITE) + 2.95; camp.B.forEach((b, i) => { b.m.visible = has(i); if (b.g) b.g.visible = !has(i); }); sichMen(camp.men, t); }
function sichDraw(dt, t) {
  if (!si) sichInit(); const pt = W / Hh < 1, w = pt ? W : Math.max(W - Math.min(480, W), W * .35), h = pt ? Math.round(Hh * .4) : Hh; si.a += dt; const a = .25 + Math.sin(si.a * .13) * .7, D = clamp(52 * h / w, 41, 92);
  si.B.forEach((b, i) => { const on = has(i); b.t = on ? b.t + dt : 0; b.m.visible = on; if (b.g) b.g.visible = !on; if (on) { const k = Math.min(b.t / .7, 1), e = k < 1 ? 1 - Math.pow(1 - k, 3) + Math.sin(k * PI) * .18 : 1; b.m.scale.set(1, Math.max(e, .01), 1); } });
  sichMen(si.men, t);
  si.cm.aspect = w / h; si.cm.fov = pt ? 42 : 40; si.cm.updateProjectionMatrix(); si.cm.position.set(Math.sin(a) * D, D * .52, Math.cos(a) * D); si.cm.lookAt(0, .6, 2); ren.setRenderTarget(null); ren.clear(); ren.setViewport(0, pt ? Hh - h : 0, w, h); ren.setScissor(0, pt ? Hh - h : 0, w, h); ren.setScissorTest(true); ren.render(si.sc, si.cm); ren.setScissorTest(false); ren.setViewport(0, 0, W, Hh);
}
/* ---------- верф, накази, вибір порога ---------- */
const voyOpen = i => !i || save.vs[i - 1] > 0;
let from = 0, sheetOn = null;
function questHtml() { return save.q.length ? save.q.map(i => { const q = QUESTS[i], v = qVal(i), done = save.qp[i] === -1; return `<li class="${done ? 'done' : ''}"><b>${q.t}</b><span>${done ? 'Виконано' : `${fmt(v)} з ${fmt(q.n)}`}</span><em>${q.r}</em><i style="--k:${v / q.n}"></i></li>`; }).join('') : '<li class="done"><b>Усі накази кошового виконано. Слава веслярам!</b></li>'; }
function bankUi() {
  for (const e of document.querySelectorAll('.bank')) e.textContent = fmt(save.bank);
  const t = HELS.some((h, j) => !save.hels.includes(j) && h.c <= save.bank) || UP.some(u => save.up[u.k] < u.c.length && u.c[save.up[u.k]] <= save.bank); for (const e of document.querySelectorAll('.toYard')) e.classList.toggle('dot', t);
  $('day').classList.toggle('new', save.day !== today()); $('day').hidden = $('sichBtn').hidden = save.max < 1; $('sichBtn').classList.toggle('dot', SICH.some((q, i) => !has(i) && q[2] <= save.bank)); $('pick').hidden = save.max < 1; $('sea').hidden = !(save.sunk || save.max >= 4); $('sea').classList.toggle('new', VOY.some((v, i) => voyOpen(i) && !save.vs[i])); document.body.classList.toggle('more', save.max > 0); $('keys').hidden = save.runs > 1 && save.max >= 1; const nS = save.gal ? 10 : 9; if (from !== 9 || !save.gal) from = Math.min(from, save.max);
  $('pickRow').innerHTML = [...STAGES, { n: 'Турецька галера' }].slice(0, nS).map((g, i) => `<button type="button" data-i="${i}" ${i < 9 && i > save.max ? 'disabled' : ''} class="${i === from ? 'on' : ''}" aria-label="${g.n}, зірок: ${save.stars[i]}"><b>${i < 9 ? i + 1 : 'Бій'}</b><span>${i < 9 && i > save.max ? '' : '★'.repeat(save.stars[i]) + '☆'.repeat(3 - save.stars[i])}</span></button>`).join('');
  const sm = save.seaMax || 0; $('seas').hidden = !sm; $('seas').innerHTML = SEAS.map((n, i) => `<button type="button" data-s="${i}" ${i > sm ? 'disabled' : ''} class="${i === save.seas ? 'on' : ''}">${n}${i ? `<small>дукати ×${i === 1 ? '1,5' : '2'}</small>` : '<small>спокійніше</small>'}</button>`).join('');
  $('pickName').textContent = from === 9 ? 'Бій із галерою' : `${STAGES[from].n} поріг`; $('pickBest').textContent = from < 9 && save.rec[from] ? `Найшвидше: ${sec(save.rec[from])}` : ''; $('pickStars').textContent = `★ ${starSum()} з ${nS * 3}`;
}
function sichUi() { $('sichSum').textContent = save.sich.length === 8 ? 'Уся Січ збудована. Слава козакам!' : `Збудовано ${save.sich.length} з 8`; $('sichList').innerHTML = SICH.map(([n, d, c], i) => { const on = has(i); return `<li class="${on ? 'on' : ''}"><div><b>${n}</b><span>${d}</span></div><button type="button" data-b="${i}" ${on || c > save.bank ? 'disabled' : ''} class="${on ? 'full' : ''}">${on ? 'Стоїть' : `<em>${fmt(c)}</em>`}</button></li>`; }).join(''); bankUi(); }
function yardUi() {
  $('ups').innerHTML = UP.map((u, j) => { const l = save.up[u.k], full = l >= u.c.length, c = u.c[l]; return `<li><div><b>${u.n}</b><span>${u.d(l)}</span><i>${u.c.map((_, i) => `<u class="${i < l ? 'on' : ''}"></u>`).join('')}</i></div><button type="button" data-u="${j}" ${full || c > save.bank ? 'disabled' : ''} class="${full ? 'full' : ''}">${full ? 'Готово' : `<em>${fmt(c)}</em>`}</button></li>`; }).join('');
  $('hels').innerHTML = HELS.map((h, j) => { const own = save.hels.includes(j), on = save.hel === j; return `<li class="${on ? 'on' : ''}"><div><b>${h.n}</b><span>${h.d}</span></div><button type="button" data-h="${j}" ${on || (!own && h.c > save.bank) ? 'disabled' : ''} class="${on ? 'full' : ''}">${on ? 'За стерном' : own ? 'Обрати' : `<em>${fmt(h.c)}</em>`}</button></li>`; }).join('');
  $('looks').innerHTML = LOOKS.map((L, j) => { const own = L.need ? L.need() : save.looks.includes(j), h = c => '#' + c.toString(16).padStart(6, '0'); return `<button type="button" data-l="${j}" class="${save.look === j ? 'on' : ''}" ${!own && (L.need || L.c > save.bank) ? 'disabled' : ''}><i style="background:${h(L.f)};border-color:${h(L.e)}"></i><span>${L.n}</span>${own ? `<small>${save.look === j ? 'Обрано' : 'Ваша'}</small>` : L.need ? `<small>${L.why}</small>` : `<em>${fmt(L.c)}</em>`}</button>`; }).join('');
  bankUi();
}
function sheet(id) {
  sheetOn = id; if (id === 'voy') $('voyList').innerHTML = VOY.map((v, i) => { const op = voyOpen(i); return `<li class="${op ? '' : 'shut'}"><div><b>${v.n}</b><span>${op ? v.d : `Спершу пройдіть «${VOY[i - 1].n}»`}</span>${op ? `<small>${'★'.repeat(save.vs[i])}${'☆'.repeat(3 - save.vs[i])} ${v.g}, до 2 ударів${save.vb[i] ? `. Рекорд ${fmt(save.vb[i])}` : ''}</small>` : ''}</div><button type="button" data-v="${i}" ${op ? '' : 'disabled'}>${op ? 'Вирушити' : 'Згодом'}</button></li>`; }).join('');
  for (const k of ['yard', 'tasks', 'voy', 'sich']) $(k).hidden = k !== id; document.body.classList.toggle('sheet', !!id);
  if (id === 'yard') yardUi(); if (id === 'sich') sichUi(); if (id === 'tasks') { $('taskList').innerHTML = questHtml(); $('taskSum').textContent = `Виконано ${save.qd} з ${QUESTS.length}`; $('findSum').textContent = `Скарби порогів: ${save.finds.length} з 9`; $('findList').innerHTML = FINDS.map((f, i) => save.finds.includes(i) ? `<li class="on"><b>${f[0]}</b><span>${f[1]}</span></li>` : `<li><b>${STAGES[i].n} поріг</b><span>${i > save.max ? 'Скриня чекає далі за течією' : 'Скриня гойдається осторонь від дукатів'}</span></li>`).join(''); }
}
const Q = {}; function qReset() { Object.assign(Q, { n: 0, a: 0, m: 0, slow: 0, cap: 0, stop: 0, from: save.lv }); }
const btn = (e, k) => { const b = e.target.closest ? e.target.closest('button') : null; return b && !b.disabled && b.dataset[k] !== undefined ? +b.dataset[k] : -1; };
$('ups').onclick = e => { const j = btn(e, 'u'); if (j < 0) return; const u = UP[j], l = save.up[u.k]; if (l >= u.c.length || u.c[l] > save.bank) return; save.bank -= u.c[l]; save.up[u.k]++; snd.init(); snd.keg(); persist(); yardUi(); };
$('sichBtn').onclick = () => sheet('sich'); $('sichList').onclick = e => { const j = btn(e, 'b'); if (j < 0 || has(j) || SICH[j][2] > save.bank) return; save.bank -= SICH[j][2]; save.sich.push(j); snd.init(); snd.keg(); snd.charm(); track('sich', 0); persist(); sichUi(); };
$('hels').onclick = e => { const j = btn(e, 'h'); if (j < 0) return; if (!save.hels.includes(j)) { if (HELS[j].c > save.bank) return; save.bank -= HELS[j].c; save.hels.push(j); snd.init(); snd.keg(); } save.hel = j; helm.geometry = helmG[j]; persist(); yardUi(); };
$('looks').onclick = e => { const j = btn(e, 'l'); if (j < 0) return; const L = LOOKS[j]; if (L.need ? !L.need() : !save.looks.includes(j)) { if (L.need || L.c > save.bank) return; save.bank -= LOOKS[j].c; save.looks.push(j); snd.init(); snd.keg(); } save.look = j; paint(j); persist(); yardUi(); };
$('seas').onclick = e => { const j = btn(e, 's'); if (j < 0) return; save.seas = j; persist(); setSeason(j); warm = true; updLand(G.s); warm = false; bankUi(); };
$('pickRow').onclick = e => { const j = btn(e, 'i'); if (j < 0) return; from = j; bankUi(); };
for (const e of document.querySelectorAll('.toYard')) e.onclick = () => sheet('yard'); for (const e of document.querySelectorAll('.toTasks')) e.onclick = () => sheet('tasks'); for (const e of document.querySelectorAll('.back')) e.onclick = () => sheet(null);

/* ---------- керування ---------- */
const dprMax = Math.min(window.devicePixelRatio || 1, touch ? 1.6 : 2); let dpr = dprMax, W = 0, Hh = 0;
/* сходинки графіки: чіткість, тіні, проста вода. Гра сама спускається, коли кадри запізнюються */
const LV = touch ? [[1.35, 1, 0], [1.15, 1, 1], [1, 1, 1], [1, 0, 1], [.85, 0, 1], [.7, 0, 1]] : [[2, 1, 0], [1.5, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [.75, 0, 1]];
if (!(save.lv >= 0)) save.lv = save.dpr > 0 ? (save.nosh || save.dpr <= 1 ? 2 : 1) : 0; delete save.dpr; delete save.nosh; save.lv = clamp(save.lv, 0, LV.length - 1);
const GFX = ['Графіка: сама', 'Графіка: легка', 'Графіка: повна'];
function shade(on) { if (sun.castShadow !== !!on) sun.castShadow = !!on; } // перемикання тіні перебирає шейдери, тож робимо це поза грою
function gfx(live) { const k = save.gfx, q = k === 1 ? [.85, 0, 1] : k === 2 ? [dprMax, 1, 0] : LV[save.lv]; dpr = Math.min(q[0], dprMax); U.uLite.value = q[2]; if (!live || G.mode !== 'play') shade(q[1]); $('gfx').textContent = GFX[k]; resize(); }
$('gfx').onclick = () => { save.gfx = (save.gfx + 1) % 3; if (!save.gfx) save.lv = 0; qReset(); persist(); gfx(); };
function resize() { W = canvas.clientWidth || innerWidth; Hh = canvas.clientHeight || innerHeight; ren.setPixelRatio(dpr); ren.setSize(W, Hh, false); cam.aspect = W / Math.max(Hh, 1); cam.updateProjectionMatrix(); }
const go = () => { snd.init(); start(from); };
function primary() { if (sheetOn) return; if (G.mode === 'title') go(); else if (G.mode === 'over' || (G.mode === 'win' && (G.day || sea))) { snd.init(); start(sea ? 9 + sea : 0, false, G.day); } else if (G.mode === 'win') { lap++; start(0, true); } else if (G.mode === 'pause') resume(); }
function pause() { if (G.mode !== 'play') return; persist(); show('pause'); snd.sleep(1); inp.l = inp.r = inp.dash = inp.bdash = inp.ax = 0; }
function resume() { snd.sleep(0); show('play'); }
$('go').onclick = primary; $('again').onclick = primary; $('resume').onclick = resume; $('restart').onclick = () => { snd.sleep(0); start(sea ? 9 + sea : 0, false, G.day); }; $('sea').onclick = () => sheet('voy'); $('voyList').onclick = e => { const j = btn(e, 'v'); if (j < 0) return; snd.init(); start(10 + j); }; $('day').onclick = () => { snd.init(); start(0, false, true); };
async function snapshot() { // кадр гри з написом, щоб похвалитися картинкою
  hullG.visible = true; ren.setRenderTarget(null); ren.clear(); ren.render(scene, cam); const w = canvas.width, h = canvas.height, side = Math.min(w, h), c = document.createElement('canvas'); c.width = c.height = 1080; const x = c.getContext('2d'); if (!x) return null;
  x.drawImage(canvas, (w - side) / 2, clamp((h - side) * .62, 0, h - side), side, side, 0, 0, 1080, 1080); const g = x.createLinearGradient(0, 560, 0, 1080); g.addColorStop(0, 'rgba(9,36,47,0)'); g.addColorStop(1, 'rgba(9,36,47,.94)'); x.fillStyle = g; x.fillRect(0, 560, 1080, 520);
  try { await document.fonts.load('900 90px Alegreya', 'Дев’ять'); } catch (e) { } x.fillStyle = '#fff8ea'; x.font = '900 78px Alegreya, Georgia, serif'; x.fillText(sea ? 'Похід у Чорне море' : 'Дев’ять порогів', 60, 880); x.fillStyle = '#ffcf5a'; x.font = '900 104px Alegreya, Georgia, serif'; x.fillText(fmt(G.score) + ' очок', 60, 1000);
  return new Promise(ok => c.toBlob(b => ok(b && new File([b], 'porohy.jpg', { type: 'image/jpeg' })), 'image/jpeg', .88));
}
$('share').onclick = async () => {
  const text = `${G.day ? `Похід дня, ${dayName()}` : sea ? 'Похід у Чорне море' : '«Дев’ять порогів»'}: ${fmt(G.score)} очок${sea && G.men ? `, визволено бранців: ${G.men}` : G.won ? ', галеру потоплено' : ''}. Спробуйте побити!`, url = 'https://oleksandrrudyk33-cyber.github.io/porohy/';
  try { if (navigator.share) { const d = { title: 'Дев’ять порогів', text, url }; let f = null; try { f = await snapshot(); } catch (e) { } if (f && navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: d.title, text: text + ' ' + url }); else await navigator.share(d); } else { await navigator.clipboard.writeText(text + ' ' + url); $('share').textContent = 'Скопійовано'; setTimeout(() => $('share').textContent = 'Похвалитися', 1800); } } catch (e) { }
}; $('home').onclick = () => { snd.sleep(0); persist(); nextQuests(); toTitle(); }; $('overHome').onclick = () => toTitle();
function toTitle() { twist = -1; G.land = 0; sea = 0; seaMode(); B = null; gal.visible = false; sheet(null); lap = 0; setSeason(save.seas); build(20); Object.assign(G, { s: 8, o: pathAt(8), y: riverH(0, 8), v: 10, yaw: 0, st: 0, sink: 0, inv: 0, stage: -1, slow: 0, air: 0, vy: 0 }); camI = 0; trail.length = 0; for (const l of landGeo) l.c = null; warm = true; updLand(8); warm = false; from = 0; bankUi(); show('title'); }
$('cont').onclick = () => { snd.init(); start(sea ? 0 : G.won ? 0 : G.atB ? 9 : clamp(G.stage, 0, 8)); };
$('pauseBtn').onclick = () => G.mode === 'pause' ? resume() : pause();
const muteUi = () => { $('mute').setAttribute('aria-pressed', snd.muted); $('mute').setAttribute('aria-label', snd.muted ? 'Увімкнути звук' : 'Вимкнути звук'); $('mute').classList.toggle('off', snd.muted); }; $('mute').onclick = () => { snd.mute(!snd.muted); muteUi(); }; muteUi();
addEventListener('keydown', e => {
  const k = e.code; if (['ArrowLeft', 'KeyA'].includes(k)) inp.l = 1; else if (['ArrowRight', 'KeyD'].includes(k)) inp.r = 1; else if (['Space', 'ArrowUp', 'KeyW', 'ShiftLeft', 'ShiftRight'].includes(k)) { if (k === 'Space' && G.mode !== 'play' && !e.repeat && !(e.target && e.target.tagName === 'BUTTON')) primary(); else if (G.mode === 'play') inp.dash = 1; }
  else if (k === 'Enter' && !e.repeat && !(e.target && e.target.tagName === 'BUTTON')) primary(); else if ((k === 'KeyP' || k === 'Escape') && !e.repeat) sheetOn ? sheet(null) : G.mode === 'pause' ? resume() : pause(); else if (k === 'KeyM' && !e.repeat) $('mute').onclick(); else return;
  if (G.mode === 'play' || k.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => { const k = e.code; if (['ArrowLeft', 'KeyA'].includes(k)) inp.l = 0; else if (['ArrowRight', 'KeyD'].includes(k)) inp.r = 0; else if (['Space', 'ArrowUp', 'KeyW', 'ShiftLeft', 'ShiftRight'].includes(k)) inp.dash = 0; });
canvas.addEventListener('pointerdown', e => { if (G.mode !== 'play' || inp.pid !== null) return; inp.pid = e.pointerId; inp.x0 = e.clientX; try { canvas.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); });
canvas.addEventListener('pointermove', e => { if (e.pointerId !== inp.pid) return; const r = clamp(W * .16, 46, 90); let d = e.clientX - inp.x0; if (Math.abs(d) > r) { inp.x0 = e.clientX - Math.sign(d) * r; d = Math.sign(d) * r; } inp.ax = Math.abs(d) < 3 ? 0 : d / r; });
const drop = e => { if (e.pointerId === inp.pid) { inp.pid = null; inp.ax = 0; } }; canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop); canvas.addEventListener('lostpointercapture', drop);
{ const b = $('dash'), up = () => { inp.bdash = 0; b.classList.remove('on'); }; b.addEventListener('pointerdown', e => { inp.bdash = 1; b.classList.add('on'); e.preventDefault(); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, up); b.addEventListener('contextmenu', e => e.preventDefault()); }
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); $('fatal').hidden = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); snd.sleep(1); } else if (G.mode !== 'pause') snd.sleep(0); });
addEventListener('blur', () => { inp.l = inp.r = inp.dash = 0; }); addEventListener('resize', resize);

/* ---------- запуск ---------- */
campInit(); build(20); G.o = pathAt(G.s); G.y = riverH(0, G.s); gfx(); updLand(G.s); warm = false; paint(save.look); helm.geometry = helmG[save.hel] || helmG[0]; setSeason(save.seas); warm = true; updLand(G.s); warm = false; bankUi(); show('title'); gal.visible = bolt.visible = somM.visible = true; frame(0.016); gal.visible = bolt.visible = somM.visible = false; qReset(); // перший кадр готує всі шейдери
if (!window.__test) preheat(); document.body.classList.add('ready');
/* геймпад: лівий стік або хрестовина повертають, хрестик чи R2 додають ходу, Options ставить паузу */
const pad0 = {}; function pad() {
  const g = navigator.getGamepads ? [...navigator.getGamepads()].find(q => q && q.connected) : null; if (!g) { inp.gx = inp.gd = 0; return; }
  const b = i => g.buttons[i] && g.buttons[i].value > .35, hit = i => { const v = b(i), r = v && !pad0[i]; pad0[i] = v; return r; }, x = g.axes[0] || 0;
  inp.gx = b(14) ? -1 : b(15) ? 1 : Math.abs(x) < .14 ? 0 : clamp((Math.abs(x) - .14) / .7) * Math.sign(x); inp.gd = b(0) || b(7) || b(5) ? 1 : 0;
  const ok = hit(0), esc = hit(1), opt = hit(9); if (opt && (G.mode === 'play' || G.mode === 'pause')) G.mode === 'pause' ? resume() : pause(); else if (esc && sheetOn) sheet(null); else if (ok && G.mode !== 'play' && G.mode !== 'sink') primary();
}
// екран не гасне під час походу
let wake = null; const keepAwake = async on => { try { if (on && !wake && navigator.wakeLock) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => wake = null); } else if (!on && wake) { await wake.release(); wake = null; } } catch (e) { wake = null; } };
const ring = new Float32Array(600); let rn = 0;
const smooth = () => { const n = Math.min(rn, 600); if (n < 90) return ''; let a = 0, m = 0; for (let i = 0; i < n; i++) { a += ring[i]; m = Math.max(m, ring[i]); } return `Плавність: ${Math.round(n / a)} кадрів/с, найдовша затримка ${Math.round(m * 1000)} мс`; };
function tune(raw) { // підлаштування якості під пристрій: вікна по 40 кадрів
  if (raw > .25 || !(G.mode === 'play' ? G.t > 1.5 : G.mode === 'title' && !sheetOn && clock > 2)) { Q.n = Q.a = Q.m = 0; return; } if (G.mode === 'play') ring[rn++ % 600] = raw; if (save.gfx || Q.stop) return;
  Q.a += raw; Q.m = Math.max(Q.m, raw); if (++Q.n < 40) return; const f = Q.a / 40, steady = Q.m < .037 && Math.abs(f - 1 / 30) < .001; Q.n = Q.a = Q.m = 0;
  Q.cap = steady ? Q.cap + 1 : 0; if (Q.cap > 5) { Q.stop = 1; save.lv = Q.from; persist(); gfx(1); return; } // екран сам тримає 30 кадрів (економія заряду), спрощення не допоможе
  Q.slow = f > .0195 ? Q.slow + 1 : 0; if (Q.slow < 2 || save.lv >= LV.length - 1) return;
  Q.slow = 0; save.lv = Math.min(LV.length - 1, save.lv + (f > .03 ? 2 : 1)); gfx(1); if (f > .034) shade(LV[save.lv][1]);
}
let last = 0;
function preheat() { // усе, що з'явиться згодом, малюємо раз у крихітну картинку: шейдери й моделі готові ще на заставці
  const rt = new T.WebGLRenderTarget(4, 4), hid = [], cul = []; scene.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } if (o.frustumCulled) { cul.push(o); o.frustumCulled = false; } });
  try { ren.setRenderTarget(rt); ren.render(scene, cam); } finally { for (const o of hid) o.visible = false; for (const o of cul) o.frustumCulled = true; ren.setRenderTarget(null); rt.dispose(); }
}
function loop(now) { requestAnimationFrame(loop); pad(); const raw = (now - last) / 1000; last = now; if (G.mode === 'pause' || document.hidden) return; frame(clamp(raw, .001, .05)); tune(raw); }
if (window.__test) window.__test({ scene, G, setSeason, frame, start, step, show, STAGES, END, inp, cam, ren, get ents() { return ents; }, resize, setLap: v => lap = v, save, track, sheet, get run() { return run; }, persist, toTitle, paint, pad, riverH, get B() { return B; }, boss, pathAt, primary, U, finish, hurt, FINDS, HELS, get som() { return som; }, gshots, fleet, get sea() { return sea; }, get swell() { return swell; }, SEA_L, VL, TWIST, twistOf, get twist() { return twist; }, has, SICH, get si() { return si; }, say, talk, SAY, get isles() { return isles; }, get path() { return path; }, get hb() { return hb; }, lightAt, castle, alarm, shipHit, get hell() { return hell; }, wave, tune, smooth, Q, preheat, land, get camp() { return camp; }, get landC() { return landGeo.map(l => l.c); }, get gen() { return gen; } });
else { wakeOk = true; requestAnimationFrame(n => { last = n; loop(n); }); }
})();

'use strict';
/* Моделі техніки, ворогів і декору. Перед машини дивиться в -z, метри. */

/* камуфляж: плями за шумом по гранях */
const camo = (a, b, c, s = 1.15, sd = 0) => { a = rgb(a); b = rgb(b); c = rgb(c); return (x, y, z) => { const n = vn(x * s + 40 + sd, (z + y * .8) * s + 40), m = vn(x * s * .8 + 90, (z - y) * s * .8 + 9 + sd); const q = n > .56 ? b : m > .62 ? c : a, k = .9 + .12 * clamp(y / 2.4, 0, 1); return [q[0] * k, q[1] * k, q[2] * k]; }; };
const STEEL = 0x2f322b, DARK = 0x1d1f1a, RUB = 0x24251f, SAND = 0xb59b6a, CANVAS = 0x8b7d55;
const VCOL = {
  hero: camo(0x74854a, 0xb09c62, 0x414d2e), tank: camo(0x5f7f56, 0x86885a, 0x34472f, 1.1, 5), ifv: camo(0x6f8450, 0x9c9562, 0x3c4a2c, 1.2, 9), aa: camo(0x5c7a70, 0x8f9068, 0x35463f, 1.1, 12), spg: camo(0x7d8a52, 0xa89a62, 0x46502e, 1.1, 20), eng: camo(0x968449, 0xb8a468, 0x57502f, 1.1, 30), rem: camo(0x657a86, 0x8d9484, 0x3b4a52, 1.1, 40),
  foe: camo(0x7a6048, 0x8f7a58, 0x4a3b30, 1.1, 50)
};

/* ходова: форма гусениці та катки */
function trackPath(o) {
  const p = [], arc = (z, y, r, a0, a1) => { for (let i = 0; i <= 5; i++) { const a = lerp(a0, a1, i / 5); p.push([z + Math.cos(a) * r, y + Math.sin(a) * r]); } };
  const { zf, zr, yf, yr, r, b } = o; // zf < 0 попереду
  p.push([zr - b, .05], [zf + b, .05]); arc(zf, yf, r, -PI * .72, -PI * 1.5); arc(zr, yr, r, PI * .5, -PI * .28); p.push(p[0]);
  let len = 0; const L = [0]; for (let i = 1; i < p.length; i++) { len += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); L.push(len); }
  return { len, at(s, out) { s = ((s % len) + len) % len; let i = 1; while (L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), a = p[i - 1], c = p[i]; out.z = lerp(a[0], c[0], k); out.y = lerp(a[1], c[1], k); out.a = Math.atan2(c[1] - a[1], c[0] - a[0]); return out; } };
}
const RUN = {
  std: { x: 2.02, w: 1, path: trackPath({ zf: -3.15, zr: 3.1, yf: .78, yr: .82, r: .4, b: .9 }), wheels: [-2.2, -1.32, -.44, .44, 1.32, 2.2], wr: .42 },
  t64: { x: 1.98, w: .92, path: trackPath({ zf: -3.1, zr: 3.15, yf: .74, yr: .78, r: .36, b: .95 }), wheels: [-2.25, -1.36, -.47, .42, 1.31, 2.2], wr: .34 },
  light: { x: 1.78, w: .78, path: trackPath({ zf: -2.8, zr: 2.75, yf: .74, yr: .72, r: .36, b: .85 }), wheels: [-1.95, -1.17, -.39, .39, 1.17, 1.95], wr: .38 }
};

/* корпуси */
function hullTank(col, style, o = {}) {
  const t64 = style === 'round', x = t64 ? 1.48 : 1.5, top = t64 ? 1.42 : 1.55, p = [];
  p.push([Stack([[.5, sym([[x, -2.5], [x, 3.0]])], [.95, sym([[x, -3.45], [x, 3.35]])], [top, sym([[x, t64 ? -2.15 : -2.3], [x, 3.3]])]], 4), col]);
  // надгусеничні полиці, екрани, ящики
  for (const s of [-1, 1]) {
    p.push([Box(1.02, .1, 6.9, .6), col, TR(s * 2, 1.36, 0)], [Box(.07, .5, 6.3, .5), col, TR(s * 2.52, 1.08, .05)]);
    p.push([Box(.8, .3, 1.5, .5), col, TR(s * 2.02, 1.55, 1.6)], [Box(.8, .26, 1.2, .5), col, TR(s * 2.02, 1.53, .1)], [Box(.7, .22, .8, .5), col, TR(s * 2.02, 1.5, -1.4)]);
    p.push([Box(.9, .5, .06), 0x3b3a31, TR(s * 2, .98, 3.5, .12)], [Cyl(.13, .13, .12, 8), 0xe9dfb4, TR(s * 1.1, 1.22, -3.02, PI / 2)], [Box(.05, .3, .05), STEEL, TR(s * 1.1, 1.34, -3.08)]);
  }
  p.push([Box(1.6, .08, .5), STEEL, TR(0, top + .03, 2.9)], [Box(2.3, .1, 1.1, .4), 0x4a4d3c, TR(0, top + .04, 2.0)]);
  for (let i = 0; i < 5; i++) p.push([Box(2.1, .05, .07), DARK, TR(0, top + .11, 1.6 + i * .2)]);
  p.push([Cyl(.09, .09, 2.6, 7), 0x5a4028, TR(0, 1.05, 3.52, 0, 0, PI / 2)]); // колода самовитягування
  if (t64) p.push([Box(1.5, .07, .12), STEEL, TR(0, 1.2, -2.85, -.9)], [Cyl(.26, .26, .08, 9), DARK, TR(0, top + .03, -1.75)], [Cyl(.24, .24, 1.2, 8), 0x5d6540, TR(-.75, 1.42, 3.45, 0, 0, PI / 2)], [Cyl(.24, .24, 1.2, 8), 0x5d6540, TR(.75, 1.42, 3.45, 0, 0, PI / 2)]);
  else p.push([Box(.5, .08, .5), DARK, TR(.7, top + .03, -1.9)]);
  // динамічний захист: лоб і борт
  const era = o.era || { f: 0, s: 0 };
  for (let i = 0; i < Math.min(9, era.f * 1.5); i++) { const c = i % 5, r = Math.floor(i / 5); p.push([Box(.5, .14, .34), 0xa8935a, TR(-1.15 + c * .575, 1.15 + r * .2, -3.05 + r * .42, .43), .1]); }
  for (let i = 0; i < Math.min(8, era.s); i++) for (const s of [-1, 1]) p.push([Box(.14, .42, .52), 0xa8935a, TR(s * 2.64, 1.12, -2.7 + i * .6), .1]);
  if (o.cage) for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) p.push([Box(.05, .05, 6), 0x55584a, TR(s * 2.86, .8 + i * .24, .1)]); for (let i = 0; i < 6; i++) p.push([Box(.06, .86, .06), 0x55584a, TR(s * 2.84, 1.16, -2.6 + i * 1.08)]); }
  return model(p);
}
/* башти: [геометрія башти, геометрія гармати, висота осі, зсув маски] */
const ERAC = 0xa8935a;
function gunGeo(len, r, z0, brake) { const p = [[Cyl(r * .85, r, len, 9), 0x4b5138, TR(0, 0, -z0 - len / 2, PI / 2)], [Cyl(r * 1.55, r * 1.55, len * .16, 9), 0x59613f, TR(0, 0, -z0 - len * .52, PI / 2)], [Cyl(r * 1.25, r * 1.25, .16, 9), DARK, TR(0, 0, -z0 - len + .02, PI / 2)], [Box(r * 5, r * 4.4, .5, .3), 0x4b5138, TR(0, 0, -z0)]]; if (brake) p.push([Box(r * 4, r * 2.6, .34), DARK, TR(0, 0, -z0 - len)]); return model(p); }
function turTank(col, style, o = {}) {
  const p = [], y0 = style === 'round' ? 1.42 : 1.55; let top, zg, hg;
  if (style === 'round') {
    p.push([Stack([[y0, ell(1.42, 1.62, .1)], [y0 + .3, ell(1.48, 1.66, .08)], [y0 + .62, ell(1.12, 1.25, .18)], [y0 + .78, ell(.72, .8, .25)]], 1), col]); top = y0 + .78; zg = 1.35; hg = .36;
    p.push([Box(1.9, .34, .5, .5), col, TR(0, y0 + .32, 1.85)], [Cyl(.17, .17, 2, 7), 0x5d6540, TR(0, y0 + .62, 1.75, 0, 0, PI / 2)]);
    for (const s of [-1, 1]) { p.push([Box(.34, .3, .8, .4), col, TR(s * 1.42, y0 + .3, .7, 0, s * .12)]); for (let i = 0; i < 4; i++) p.push([Cyl(.075, .075, .34, 6), DARK, TR(s * (1.08 + i * .1), y0 + .56 - i * .05, -.95 + i * .24, -1, s * -.6)]); }
    p.push([Cyl(.22, .26, .34, 8), 0x33362c, TR(.62, y0 + .66, -.95)], [Box(.3, .24, .06), 0x8fb6c9, TR(.62, y0 + .72, -1.2)]);
  } else {
    const ab = style === 'abrams', a6 = o.wedge;
    const f = ab ? [[.62, -1.95], [1.5, -1.25], [1.62, 1.2], [1.35, 2.5]] : a6 ? [[.5, -2.35], [1.45, -1.35], [1.5, 1.3], [1.3, 2.45]] : [[1.25, -1.75], [1.45, -1.55], [1.5, 1.3], [1.3, 2.45]];
    const t = f.map(([x, z], i) => [x * .86, z + (i < 2 ? .28 : 0)]); p.push([Stack([[y0, sym(f)], [y0 + .72, sym(t)]], 3), col]); top = y0 + .72; zg = ab ? 1.75 : a6 ? 2 : 1.65; hg = .36;
    p.push([Box(2.3, .3, .5, .5), CANVAS, TR(0, y0 + .4, 2.65)], [Box(.5, .3, .5), 0x33362c, TR(.7, top + .12, -.9)], [Box(.4, .2, .04), 0x8fb6c9, TR(.7, top + .14, -1.16)]);
    for (const s of [-1, 1]) { p.push([Box(.1, .4, 1.6, .4), 0x55584a, TR(s * 1.62, y0 + .34, 1.4)]); for (let i = 0; i < 4; i++) p.push([Cyl(.07, .07, .3, 6), DARK, TR(s * 1.55, y0 + .5, -.9 + i * .17, -.7, s * -.8)]); }
    p.push([Box(1.9, .05, .9), 0x3b3e33, TR(0, top + .03, 1.7)]);
  }
  p.push([Cyl(.34, .38, .18, 9), 0x4d5438, TR(-.55, top + .05, .2)], [Cyl(.27, .27, .06, 9), DARK, TR(-.55, top + .16, .2)], [Cyl(.3, .3, .08, 9), 0x3f4630, TR(.5, top + .02, .35)]);
  // дистанційний кулемет
  const rw = o.rws || 0; p.push([Box(.16, .3, .3), STEEL, TR(-.55, top + .34, .1)], [Cyl(.035, .035, 1.1, 5), DARK, TR(-.55, top + .44, -.5, PI / 2)], [Box(.22, .18, .3), 0x4d5438, TR(-.32, top + .42, .1)]); if (rw) p.push([Box(.5, .34, .08), 0x565c42, TR(-.55, top + .48, -.18)], [Box(.18, .18, .2), 0x33362c, TR(-.8, top + .5, .05)]);
  p.push([Cyl(.014, .022, 2.4, 4), DARK, TR(-1, top + 1.1, 1.2, .08)], [Cyl(.014, .022, 1.7, 4), DARK, TR(1, top + .8, 1.4, .12)]);
  const era = o.era || { f: 0, s: 0 };
  for (let i = 0; i < Math.min(8, era.f * 1.4); i++) { const a = (i % 2 ? 1 : -1) * (.38 + (i >> 1) * .3), R = style === 'round' ? 1.75 : 1.95; p.push([Box(.42, .3, .2), ERAC, TR(Math.sin(a) * R * .95, y0 + .34, -Math.cos(a) * R + .1, 0, -a), .1]); }
  if (o.net) { // антидронна сітка на стійках
    const Y = top + 1.05, n = 3 + o.net * 2, w = 3.6, l = 4.4; for (const x of [-1.4, 1.4]) for (const z of [-1.3, 2]) p.push([Box(.06, 1.1, .06), 0x4a4d40, TR(x, top + .5, z)]);
    for (let i = 0; i <= n; i++) p.push([Box(.045, .045, l), 0x6f7264, TR(-w / 2 + w * i / n, Y, .35)], [Box(w, .045, .045), 0x6f7264, TR(0, Y, .35 - l / 2 + l * i / n)]);
    for (const s of [-1, 1]) for (let i = 0; i <= n; i++) p.push([Box(.035, .8, .035), 0x6f7264, TR(s * w / 2, Y - .4, .35 - l / 2 + l * i / n)]);
  }
  if (o.kaz) for (const s of [-1, 1]) { p.push([Box(.4, .34, .5), 0x5b6a72, TR(s * 1.25, top + .06, -.5, 0, s * -.5)]); for (let i = 0; i < 3; i++) p.push([Cyl(.06, .06, .2, 6), 0x9fe8ff, TR(s * 1.42, top + .08, -.66 + i * .15, PI / 2, s * -.5)]); }
  if (o.reb) { p.push([Cyl(.16, .2, .3, 8), 0x3d4650, TR(.1, top + .16, 1.6)]); for (let i = 0; i < 1 + o.reb; i++) p.push([Cyl(.05, .07, .9 + i * .15, 6), 0xd8dfe2, TR(-.35 + i * .3, top + .6, 1.75)]); }
  return { tur: model(p), gun: gunGeo(5.5 - zg, .135, zg), y: y0 + hg, z: 0, mz: 5.5 };
}
const blankTur = { gun: null };
function turIfv(col) { const y0 = 1.95; return { tur: model([[Stack([[y0, sym([[.75, -1.1], [1.05, -.5], [1, 1.25]])], [y0 + .55, sym([[.6, -.8], [.85, -.4], [.85, 1.15]])]], 2), col], [Box(.4, .4, 1), 0x4d5438, TR(1.15, y0 + .4, .2)], [Cyl(.1, .1, 1.05, 7), DARK, TR(1.15, y0 + .4, .15, PI / 2)], [Box(.36, .3, .4), 0x33362c, TR(-.45, y0 + .7, -.2)], [Box(.28, .18, .04), 0x8fb6c9, TR(-.45, y0 + .72, -.42)], [Cyl(.26, .3, .14, 8), 0x3f4630, TR(.4, y0 + .6, .5)], [Cyl(.014, .02, 1.7, 4), DARK, TR(-.7, y0 + 1.2, 1, .1)]]), gun: model([[Cyl(.05, .07, 2.4, 7), 0x3b4032, TR(0, 0, -2.2, PI / 2)], [Box(.4, .32, .5), 0x4d5438, TR(0, 0, -.95)], [Cyl(.085, .085, .2, 7), DARK, TR(0, 0, -3.35, PI / 2)]]), y: y0 + .3, mz: 3.4 }; }
function turAa(col) { const y0 = 1.55, g = []; for (const s of [-1, 1]) g.push([Cyl(.06, .08, 2.9, 7), 0x3b4032, TR(s * 1.35, 0, -1.7, PI / 2)], [Box(.4, .5, 1.7, .4), 0x55685c, TR(s * 1.35, 0, .1)], [Cyl(.1, .1, .24, 7), DARK, TR(s * 1.35, 0, -3.1, PI / 2)]); return { tur: model([[Stack([[y0, sym([[.7, -1.3], [1.05, -.9], [1.05, 1.5]])], [y0 + .85, sym([[.55, -.9], [.85, -.6], [.85, 1.35]])]], 2), col], [Cyl(.62, .62, .16, 12), 0xcfd6cf, TR(0, y0 + .75, -1.35, PI / 2)], [Cyl(.12, .16, .7, 6), STEEL, TR(0, y0 + 1.1, 1.2)], [Box(1.7, .62, .12), 0xcfd6cf, TR(0, y0 + 1.7, 1.2, -.18)], [Box(1.5, .06, .16), STEEL, TR(0, y0 + 1.7, 1.12, -.18)]]), gun: model(g), y: y0 + .55, mz: 3.2 }; }
function turSpg(col) { const y0 = 1.6; return { tur: model([[Stack([[y0, sym([[1.25, -1.5], [1.6, -.8], [1.6, 2.7]])], [y0 + 1.15, sym([[1, -1.05], [1.35, -.6], [1.35, 2.6]])]], 3), col], [Cyl(.3, .32, .14, 8), 0x3f4630, TR(-.6, y0 + 1.2, .3)], [Box(.5, .3, .4), 0x33362c, TR(.75, y0 + 1.28, -.3)], [Box(2.4, .5, .4, .5), CANVAS, TR(0, y0 + .6, 2.95)], [Cyl(.014, .02, 2.2, 4), DARK, TR(1.1, y0 + 2, 2.2, .1)]]), gun: model([[Cyl(.13, .17, 5.6, 9), 0x59613f, TR(0, 0, -4, PI / 2)], [Box(.62, .44, .5), DARK, TR(0, 0, -6.8)], [Box(1, .8, .7, .4), 0x59613f, TR(0, 0, -1.2)], [Cyl(.26, .26, .8, 9), 0x59613f, TR(0, 0, -4.4, PI / 2)]]), y: y0 + .6, mz: 7, pitch: .32 }; }
function hullLight(col, x = 1.45, top = 1.95) {
  const p = [[Stack([[.55, sym([[x, -2.2], [x, 2.9]])], [1.0, sym([[x, -3.1], [x, 3]])], [top, sym([[x * .92, -1.35], [x * .95, 2.95]])]], 4), col]];
  for (const s of [-1, 1]) p.push([Box(.82, .5, 5.3, .5), col, TR(s * 1.78, 1.3, .15)], [Cyl(.12, .12, .1, 8), 0xe9dfb4, TR(s * 1, 1.2, -2.86, PI / 2)], [Box(.7, .4, .06), 0x3b3a31, TR(s * 1.78, .9, 3)]);
  p.push([Box(1.2, .9, .1), 0x4a4d3c, TR(0, 1.35, 3.02)], [Box(.8, .06, .7), DARK, TR(.6, top + .02, -.9)]); return model(p);
}
function hullEng(col) { // трал, стріла, ящики
  const p = []; for (let i = 0; i < 9; i++) p.push([Box(.16, .75, .5), 0xd8b43c, TR(-2.2 + i * .55, .45, -4.55, -.35), .08]); p.push([Box(5, .5, .2, .6), 0xd8b43c, TR(0, 1, -4.25, -.2)]);
  for (const s of [-1, 1]) p.push([Box(.2, .2, 1.6), 0x57502f, TR(s * 1.3, .95, -3.6)]);
  p.push([Box(2.5, .95, 2.2, .5), VCOL.eng, TR(0, 2, .9)], [Box(.36, .4, 3.8, .5), 0xd8b43c, TR(.9, 2.7, -.6, .06)], [Box(.7, .5, .7), 0x3b3a31, TR(.9, 2.5, -2.5)], [Cyl(.3, .32, .16, 8), DARK, TR(-.6, 2.55, .4)], [Box(1, .3, .1), 0x8fb6c9, TR(-.4, 2.3, -.24)], [Cyl(.014, .02, 2, 4), DARK, TR(-1, 3.4, 1.7, .1)]); return p;
}
function hullRem() {
  const p = [[Box(4.6, .7, .22, .6), 0x5a6f84, TR(0, .7, -3.95, .15)], [Box(2.1, 1.05, 2.3, .5), VCOL.rem, TR(-.35, 2.05, -.5)], [Box(1.6, .32, .06), 0x8fb6c9, TR(-.35, 2.3, -1.68)], [Cyl(.34, .4, .7, 8), 0xc9b24a, TR(1.15, 1.9, 1)], [Box(.34, .42, 4.2, .5), 0xc9b24a, TR(1.15, 2.75, -.6, .12)], [Cyl(.03, .03, 1.1, 4), DARK, TR(1.15, 2.3, -2.6)], [Box(.24, .3, .16), 0xc9b24a, TR(1.15, 1.7, -2.6)], [Box(1.9, .5, 1.2, .5), 0x3f4b57, TR(-.3, 1.8, 2)], [Box(.24, .12, .24), 0xff9a2a, TR(-.35, 2.65, -.2)], [Cyl(.014, .02, 2, 4), DARK, TR(-1.2, 3.3, .5, .1)]]; return p;
}
/* фарба командирського танка: відкривається за кількістю медалей; три кольори для плями й для зразка в меню */
const PAINT = [['Літня', 0, 0x74854a, 0xb09c62, 0x414d2e], ['Степова', 1, 0xc2a465, 0x94733f, 0xdcc78d], ['Осіння', 3, 0x8a5a2c, 0xc98a34, 0x4a4a28], ['Зимова', 5, 0xdfe5e6, 0x9fb0b8, 0xf7faf9], ['Піксель', 7, 0x6f8a52, 0x3d5237, 0xa9b384], ['Нічна', 9, 0x34507c, 0x1d2d4d, 0x5f80aa], ['Золота', 12, 0xe0ab2c, 0x8c5f14, 0xffdc70]];
const paintFn = PAINT.map((q, i) => { const c = camo(q[2], q[3], q[4], i === 4 ? 1.9 : 1.15, i * 7), r = v => Math.round(v * 2.4) / 2.4; return i === 4 ? (x, y, z) => c(r(x), r(y), r(z)) : c; });
function heroModel(kind, o) { VCOL.hero = paintFn[clamp(META.pt || 0, 0, PAINT.length - 1)]; const T = TANKS[kind], st = T.style; return { hull: hullTank(VCOL.hero, st, o), ...turTank(VCOL.hero, st, { ...o, wedge: kind === 'leo6' }), run: st === 'round' ? RUN.t64 : RUN.std }; }
const ALLY_MODEL = {
  tank: () => ({ hull: hullTank(VCOL.tank, 'angular'), ...turTank(VCOL.tank, 'angular'), run: RUN.std }),
  ifv: () => ({ hull: hullLight(VCOL.ifv), ...turIfv(VCOL.ifv), run: RUN.light }),
  aa: () => ({ hull: hullLight(VCOL.aa, 1.45, 1.55), ...turAa(VCOL.aa), run: RUN.light }),
  spg: () => ({ hull: hullLight(VCOL.spg, 1.5, 1.6), ...turSpg(VCOL.spg), run: RUN.std }),
  eng: () => { const h = hullTankParts(VCOL.eng), e = hullEng(); return { hull: mergeGeo([h, model(e)]), run: RUN.std }; },
  rem: () => ({ hull: mergeGeo([hullTankParts(VCOL.rem), model(hullRem())]), run: RUN.std })
};
const hullTankParts = c => hullTank(c, 'angular');
function mergeGeo(a) { const g = new T3.BufferGeometry(); for (const [k, n] of [['position', 3], ['color', 3], ['normal', 3]]) { const t = new Float32Array(a.reduce((s, q) => s + q.attributes[k].array.length, 0)); let o = 0; for (const q of a) { t.set(q.attributes[k].array, o); o += q.attributes[k].array.length; } g.setAttribute(k, new T3.BufferAttribute(t, n)); } g.computeBoundingSphere(); return g; }

/* ланки гусениць і катки всієї техніки малюються двома викликами */
const links = pool(model([[Box(1, .08, .2), 0x3a3b33, null, .12], [Box(.14, .1, .1), 0x55564a, TR(0, .07, 0)]]), M, 560);
const wheels = pool(model([[Cyl(1, 1, 1, 12), (x, y, z) => Math.abs(x) > .45 ? (Math.hypot(y, z) > .72 ? rgb(RUB) : Math.hypot(y, z) > .3 ? rgb(0x6c7548) : rgb(0x3d4230)) : rgb(RUB), TR(0, 0, 0, 0, 0, PI / 2)], [Box(1.06, .3, 1.3), 0x59623d], [Cyl(.24, .24, 1.12, 7), 0x3d4230, TR(0, 0, 0, 0, 0, PI / 2)]]), M, 90);

/* ---------- вороги ---------- */
function soldier(c1, c2, extra = []) {
  return model([[Box(.2, .72, .26), c2, TR(-.15, .36, -.1, .22)], [Box(.2, .72, .26), c2, TR(.15, .36, .1, -.2)], [Stack([[.68, sym([[.24, -.16], [.24, .16]])], [1.2, sym([[.32, -.19], [.32, .19]])], [1.34, sym([[.2, -.12], [.2, .12]])]]), c1], [Box(.46, .3, .18), 0x6b6748, TR(0, 1, .24)], [Ball(.16, 1), 0xc79a78, TR(0, 1.5, 0)], [Stack([[1.5, ell(.21, .23, 0, 8)], [1.64, ell(.18, .2, 0, 8)], [1.72, ell(.08, .1, 0, 8)]]), 0x7d7a55], [Box(.13, .13, .55), c1, TR(.28, 1.18, -.26, .15, .3)], [Box(.13, .13, .55), c1, TR(-.22, 1.12, -.3, .1, -.45)], ...extra]);
}
const infG = soldier(0xa39a6c, 0x827a58, [[Cyl(.05, .05, 1.3, 7), 0x4b4d38, TR(.3, 1.34, -.15, PI / 2)], [Cone(.1, .3, 7), 0x6a6f4c, TR(.3, 1.34, -.92, -PI / 2)], [Cyl(.08, .05, .2, 7), 0x3a3b2f, TR(.3, 1.34, .55, PI / 2)]]);
const infP = pool(infG, M, 60), deadP = pool(infG, M, 24);
const atgmP = pool(mergeGeo([model([[Cyl(.13, .13, 1.7, 8), 0x55593f, TR(0, 1.15, -.35, PI / 2)], [Cyl(.17, .17, .16, 8), DARK, TR(0, 1.15, -1.18, PI / 2)], [Box(.3, .34, .36), 0x33362c, TR(-.3, 1.1, -.2)], [Box(.16, .12, .03), 0xff5a3a, TR(-.3, 1.14, -.4)], ...[0, 1, 2].map(i => [Cyl(.04, .05, 1.15, 5), STEEL, TR(Math.sin(i * 2.1) * .38, .5, -.2 + Math.cos(i * 2.1) * .38, Math.cos(i * 2.1) * -.7, 0, Math.sin(i * 2.1) * .7)])]), (() => { const g = soldier(0xa39a6c, 0x827a58); g.applyMatrix4(TR(-.3, -.28, .75)); return g; })(), model([...Array(9)].map((_, i) => { const a = -PI + i / 8 * PI; return [Box(.62, .3, .36), 0xb39d6c, TR(Math.cos(a) * 1.35, .14, Math.sin(a) * 1.35, 0, -a + PI / 2), .1]; }))]), M, 8);
const droneP = pool(model([[Box(.42, .16, .62), 0x2b2c2a], [Box(1.7, .06, .1), 0x3b3c39, TR(0, .04, 0, 0, .78)], [Box(1.7, .06, .1), 0x3b3c39, TR(0, .04, 0, 0, -.78)], ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => [Cyl(.4, .4, .02, 10), 0x90958f, TR(x * .6, .16, z * .6), .3]), [Cyl(.1, .12, .7, 6), 0x8a5a34, TR(0, -.16, -.1, PI / 2)], [Cone(.12, .3, 6), 0xc0392b, TR(0, -.16, -.58, -PI / 2)], [Box(.12, .1, .06), 0xff3b30, TR(0, .02, -.34)]]), M, 40);
const ownP = pool(model([[Box(.42, .16, .62), 0x2c4a66], [Box(1.7, .06, .1), 0x3b566f, TR(0, .04, 0, 0, .78)], [Box(1.7, .06, .1), 0x3b566f, TR(0, .04, 0, 0, -.78)], ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => [Cyl(.4, .4, .02, 10), 0xcfe6f5, TR(x * .6, .16, z * .6), .2]), [Cyl(.1, .12, .7, 6), 0xf2c94c, TR(0, -.16, -.1, PI / 2)]]), M, 18);
const hogP = pool(model([[Box(.2, .2, 3), 0x6a5a4c, TR(0, .8, 0, .62, .3)], [Box(.2, .2, 3), 0x5c4f45, TR(0, .8, 0, .62, 2.4)], [Box(.2, .2, 3), 0x74604e, TR(0, .8, 0, -.62, 1.35)], [Box(.4, .4, .4), 0x4a4038, TR(0, .82, 0, .4, .4)]]), M, 40);
const mineP = pool(model([[Cyl(.62, .7, .22, 12), 0x5b5f3e, TR(0, .11, 0)], [Cyl(.3, .34, .1, 10), 0x3c3f2b, TR(0, .26, 0)]]), M, 60);
const crateP = { ammo: pool(crateG(0xe8c030, 0x5f6b38), M, 8), fuel: pool(model([[Cyl(.55, .55, 1.4, 10), 0xc4552a, TR(0, .7, 0)], [Cyl(.58, .58, .12, 10), 0x8a3a1c, TR(0, .95, 0)], [Cyl(.58, .58, .12, 10), 0x8a3a1c, TR(0, .45, 0)], [Box(.4, .5, .05), 0xffe2a0, TR(0, .7, .56)]]), M, 6), repair: pool(crateG(0x4fc060, 0x3f6b48, true), M, 6) };
function crateG(c, b, cross) { const p = [[Box(1.6, .9, 1.05, .5), b, TR(0, .45, 0)], [Box(1.68, .1, 1.12), c, TR(0, .72, 0)], [Box(1.68, .1, 1.12), c, TR(0, .2, 0)]]; if (cross) p.push([Box(.22, .05, .7), 0xffffff, TR(0, .92, 0)], [Box(.7, .05, .22), 0xffffff, TR(0, .92, 0)]); else for (let i = 0; i < 3; i++) p.push([Cyl(.1, .1, .8, 7), 0xd9b45a, TR(-.4 + i * .4, .95, 0, PI / 2)], [Cone(.1, .25, 7), 0xb5532c, TR(-.4 + i * .4, .95, -.5, -PI / 2)]); return model(p); }
const bagRing = (n, R, y, sz = 1) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [Box(.95 * sz, .34, .5), 0xb39d6c, TR(Math.cos(a) * R, y, Math.sin(a) * R, 0, -a + PI / 2), .12]; });
const HCOL = camo(0x4f5d4a, 0x6b6f52, 0x39443a, .9, 60);
/* ударний вертоліт із двома співвісними гвинтами: корпус окремо, гвинти крутяться */
const heliG = model([[Stack([[-.75, sym([[.3, -2.6], [.55, -1], [.5, 1.8]])], [-.1, sym([[.42, -3.9], [.82, -2.2], [.85, 1.6], [.5, 3]])], [.55, sym([[.25, -3.1], [.72, -1.6], [.8, 1.5], [.42, 3.2]])], [1.05, sym([[.3, -.5], [.5, 1.5], [.3, 2.9]])]], 2), HCOL], [Stack([[.25, sym([[.2, -3.3], [.5, -2.5], [.58, -1.3]])], [.95, sym([[.16, -2.5], [.36, -2], [.42, -1.1]])]]), 0x243640], [Cyl(.16, .4, 5, 7), HCOL, TR(0, .35, 5.2, PI / 2)], [Box(.12, 1.9, 1), HCOL, TR(0, .9, 7.3, -.25)], [Box(2.6, .1, .7), HCOL, TR(0, .3, 6.9)], [Box(.08, .9, .6), HCOL, TR(1.3, .5, 7)], [Box(.08, .9, .6), HCOL, TR(-1.3, .5, 7)], [Box(5, .14, .9), HCOL, TR(0, -.05, .5)], ...[-2.2, -1.5, 1.5, 2.2].flatMap(x => [[Cyl(.24, .24, 1.5, 8), 0x33382f, TR(x, -.38, .3, PI / 2)], [Cyl(.19, .19, .06, 8), 0xb5532c, TR(x, -.38, -.48, PI / 2)]]), [Cyl(.16, .2, 1.5, 7), 0x3a3f35, TR(0, 1.7, .4)], [Cyl(.05, .05, 1.5, 6), 0x22251f, TR(.35, -.75, -2.6, PI / 2)], [Box(.1, .5, .1), 0x22251f, TR(.5, -1, .8)], [Box(.1, .5, .1), 0x22251f, TR(-.5, -1, .8)], [Box(.16, .05, .5), 0xd83a2a, TR(0, 1.5, 6.9)]]);
const rotorG = model([...[0, 1, 2].map(i => [Box(.34, .05, 5.8), 0x2b2e28, TR(Math.sin(i * TAU / 3) * 3, 0, Math.cos(i * TAU / 3) * 3, 0, i * TAU / 3)]), [Cyl(.3, .3, .2, 8), 0x3a3f35]]);
/* мотоцикл із двома їздцями, дивиться в -z */
const motoP = pool(model([...[-.72, .72].map(z => [Cyl(.36, .36, .14, 9), RUB, TR(0, .36, z, 0, 0, PI / 2)]), [Box(.24, .34, 1, .5), 0x6a3a2c, TR(0, .68, .02)], [Cyl(.03, .03, .8, 4), DARK, TR(0, 1.02, -.5, 0, 0, PI / 2)], ...[[-.1, 0], [.48, 1]].flatMap(([z, j]) => [[Box(.44, .62, .3), j ? 0x6f6848 : 0x7c7452, TR(0, 1.2 + j * .08, z, -.15)], [Ball(.17, 0), 0x3f4a34, TR(0, 1.68 + j * .08, z - .06)], ...[-.2, .2].map(x => [Box(.15, .5, .18), 0x5d573e, TR(x, .78, z - .12, .7)])]), [Cyl(.05, .05, 1.2, 6), 0x3a3b2f, TR(.3, 1.6, .4, PI / 2 - .25)]]), M, 16);
const truckP = pool(model([[Box(2, .22, 6.2), 0x2d2f28, TR(0, .85, 0)], [Box(2.1, 1.3, 1.5, .6), 0x66704a, TR(0, 1.65, -2)], [Box(1.9, .62, .06), 0x8fb6c9, TR(0, 1.95, -2.78)], [Box(1.9, .7, .95, .5), 0x66704a, TR(0, 1.25, -3)], [Stack([[1, sym([[1.15, -1.1], [1.15, 3.1]])], [2.3, sym([[1.15, -1.1], [1.15, 3.1]])], [2.85, sym([[.7, -1], [.7, 3]])]], 3), (x, y, z, i) => y < 1.5 ? rgb(0x59623d) : mixc(rgb(0x7f8158), rgb(0x6a6d48), h2(i, 3))], ...[-2.4, .9, 2.2].flatMap(z => [1, -1].map(s => [Cyl(.52, .52, .36, 10), RUB, TR(s * 1, .52, z, 0, 0, PI / 2)])), [Box(.3, .2, .06), 0xffe9a8, TR(.7, 1.1, -3.5)], [Box(.3, .2, .06), 0xffe9a8, TR(-.7, 1.1, -3.5)]]), M, 8);
const depotP = pool(model([...[[0, 0, 0], [1.9, 0, .2], [-1.9, 0, -.1], [.9, 1, 0], [-.9, 1, .1], [0, 2, 0]].map(([x, y, z], i) => [Box(1.75, .95, 2.5, .7), i % 2 ? 0x5f6b38 : 0x6d5a3a, TR(x, .5 + y, z, 0, h2(i, 4) * .16 - .08)]), ...[0, 1, 2, 3].map(i => [Cyl(.2, .2, 1.9, 7), 0xa08a4a, TR(-3.6 + i * .45, .25, 1.9, PI / 2)]), ...[0, 1, 2].map(i => [Cone(.2, .5, 7), 0xb5532c, TR(-3.6 + i * .45, .25, .75, -PI / 2)]), ...[[3.9, -2.4], [-4.3, -2.4], [3.9, 2.8], [-4.3, 2.8]].map(([x, z]) => [Cyl(.08, .1, 3.9, 5), 0x6b5840, TR(x, 1.9, z)]), [Box(8.8, .08, 5.8, 1), (x, y, z, i) => mixc(rgb(0x5c6a38), rgb(0x8a8250), h2(i, 6)), TR(-.2, 3.85, .2, .05, 0, .04), .2], [Box(2, .8, .1), 0xd83a2a, TR(0, 1.5, -1.5), .05], [Box(1.5, .3, .04), 0xfff3d0, TR(0, 1.5, -1.57)], ...bagRing(18, 5.3, .1)]), M, 3);
const CONC = (x, y, z, i) => mixc(rgb(0x9b978a), rgb(0x77756b), h2(i, 8));
const bunkerBase = model([[Stack([[-.4, ell(3.7, 3.1, 0, 10)], [1.0, ell(3.3, 2.75, 0, 10)], [1.75, ell(2.5, 2, 0, 10)]]), CONC], ...bagRing(16, 4.1, .1), ...bagRing(15, 3.95, .42), [Box(5.6, .16, .3), 0x4a4a42, TR(0, 1.05, -2.6)], [Box(3, .05, 2.4), 0x6d7a48, TR(-.4, 1.78, .5), .2], [Cyl(.3, .3, .4, 7), 0x4b4a43, TR(1.5, 1.7, 1)]]);
const bunkerTur = model([[Stack([[1.6, sym([[.9, -1.1], [1.15, -.4], [1.1, 1.1]])], [2.5, sym([[.65, -.7], [.9, -.3], [.85, 1]])]], 2), 0x6f6d5d], [Cyl(.13, .16, 3.2, 8), 0x33342d, TR(0, 2.08, -2.4, PI / 2)], [Cyl(.22, .22, .3, 8), DARK, TR(0, 2.08, -3.9, PI / 2)], [Box(.7, .5, .5), 0x4a4a40, TR(0, 2.08, -1)]]);
/* колія й вагони бронепоїзда: вздовж осі x, довжина вагона 8,8 м */
const RAILX = 150, railG = model([[Box(RAILX * 2, .3, 4.2, 6), 0x6a6358, TR(0, -.05, 0), .12], ...Array.from({ length: 150 }, (_, i) => [Box(.5, .14, 3.1), 0x4a3a2a, TR(-RAILX + 1 + i * 2, .16, 0), .15]), ...[-.85, .85].map(z => [Box(RAILX * 2, .16, .12), 0x9a9c98, TR(0, .3, z)])]);
const TRC = camo(0x6d7666, 0x8a8064, 0x4c574c, .8, 33), TRD = camo(0x2a2826, 0x3a2f28, 0x191817, .8, 33);
const carBase = c => [[Box(8.6, .5, 2.5, 1.4), DARK, TR(0, .95, 0)], ...[-3.2, -2.1, 2.1, 3.2].flatMap(x => [-1.05, 1.05].map(z => [Cyl(.46, .46, .2, 9), 0x3a3c38, TR(x, .62, z, PI / 2)])), [Box(.8, .2, .3), DARK, TR(4.5, 1, 0)]];
const wagonOf = c => ({
  gun: model([...carBase(c), [Stack([[1.2, [[-4.2, -1.45], [4.2, -1.45], [4.2, 1.45], [-4.2, 1.45]].reverse()], [2.2, [[-4.2, -1.5], [4.2, -1.5], [4.2, 1.5], [-4.2, 1.5]].reverse()], [2.9, [[-3.6, -1.05], [3.6, -1.05], [3.6, 1.05], [-3.6, 1.05]].reverse()]], 3), c], ...[-2.8, 2.8].map(x => [Box(.9, .22, .1), 0x15130f, TR(x, 1.95, 1.5)])]),
  rkt: model([...carBase(c), [Box(8.4, 1, 2.9, 1.5), c, TR(0, 1.7, 0)], ...[-2.1, 0, 2.1].flatMap(x => [0, 1].map(j => [Box(1.7, .7, 3, .8), c, TR(x, 2.75 + j * .75, 0, .32)])), ...[-2.1, 0, 2.1].flatMap(x => [0, 1].flatMap(j => [-.4, .4].map(q => [Cyl(.22, .22, .1, 7), 0xa8321e, TR(x + q, 3.22 + j * .75, 1.45, PI / 2 + .32)])))]),
  loco: model([...carBase(c), [Stack([[1.2, [[-4.3, -1.45], [4.3, -1.45], [4.3, 1.45], [-4.3, 1.45]].reverse()], [3.1, [[-4, -1.45], [3.6, -1.45], [3.6, 1.45], [-4, 1.45]].reverse()], [3.8, [[-3.7, -1], [3, -1], [3, 1], [-3.7, 1]].reverse()]], 3), c], [Box(1.3, .55, .1), 0x243640, TR(2.6, 2.75, 1.47)], [Box(1.3, .55, .1), 0x243640, TR(-2.9, 2.75, 1.47)], [Cyl(.35, .42, .8, 8), DARK, TR(-.8, 4.1, 0)], [Cyl(.35, .42, .8, 8), DARK, TR(.8, 4.1, 0)], [Box(5, .25, .08), 0xb23a2a, TR(0, 1.75, 1.5)]])
});
const wagonG = wagonOf(TRC), wagonD = wagonOf(TRD), wagonTur = model([[Stack([[2.9, sym([[.9, -1.1], [1.15, -.4], [1.1, 1.1]])], [3.8, sym([[.65, -.7], [.9, -.3], [.85, 1]])]], 2), TRC], [Cyl(.14, .17, 3.4, 8), 0x33342d, TR(0, 3.4, -2.5, PI / 2)], [Cyl(.24, .24, .35, 8), DARK, TR(0, 3.4, -4.1, PI / 2)]]);
/* блокпост гравця: капонір із мішками, намет, щогла з прапором */
const postG = model([[Stack([[-.4, ell(3.9, 3.3, 0, 10)], [1.2, ell(3.5, 2.9, 0, 10)], [1.9, ell(2.5, 2, 0, 10)]]), CONC], ...bagRing(17, 4.3, .1), ...bagRing(16, 4.15, .42), ...bagRing(12, 2.5, 1.95, .8), [Box(4.4, .2, .3), 0x3b3a33, TR(0, 1.25, -2.85)], [Cyl(.07, .1, 7, 6), 0xb9bcb2, TR(1.4, 4.8, 1)], [Box(2.3, .68, .06), 0x2f74d0, TR(2.6, 7.9, 1)], [Box(2.3, .68, .06), 0xffd23c, TR(2.6, 7.22, 1)], [Cyl(.14, .14, 2.4, 6), STEEL, TR(-.6, 2.7, -1.5, PI / 2)], [Box(.5, .5, .9), 0x56634a, TR(-.6, 2.65, -.4)]]);
const cpG = model([[Stack([[-.4, sym([[5, -3.6], [5, 3.6]])], [1.4, sym([[4.2, -2.8], [4.2, 2.8]])], [2.3, sym([[3, -1.7], [3, 1.7]])]], 4), (x, y, z, i) => mixc(rgb(0x7a6a48), rgb(0x5f6b3c), h2(i, 4))], [Box(2, 1.5, .5), 0x4b3b2a, TR(0, .7, 3.3)], [Box(1.2, 1.2, .1), 0x15130f, TR(0, .6, 3.58)], ...bagRing(20, 5.2, .1), [Cyl(.07, .1, 6.5, 6), 0xb9bcb2, TR(2.4, 4.9, -.4)], [Cyl(.03, .03, 1.6, 4), 0xb9bcb2, TR(2.4, 7, -.4, 0, 0, PI / 2)], [Cyl(.03, .03, 1.1, 4), 0xb9bcb2, TR(2.4, 7.5, -.4, 0, 0, PI / 2)], [Cone(.95, .4, 12), 0xd6d8ce, TR(-1.7, 3.2, .1, 2.2, .5)], [Cyl(.07, .1, 1, 6), STEEL, TR(-1.7, 2.6, .1)], [Box(1.5, .1, 1.2), 0x3f4a30, TR(.5, 2.36, .6)], [Box(1, .8, .9), 0x4a4d3c, TR(5.2, .4, 1.6)]]);
const shellP = pool(model([[Cyl(.09, .09, .7, 7), 0x5b6048, TR(0, 0, 0, PI / 2)], [Cone(.09, .3, 7), 0xd8dccb, TR(0, 0, -.5, -PI / 2)], [Box(.5, .02, .16), 0x3a3b2f, TR(0, 0, .3)], [Box(.02, .5, .16), 0x3a3b2f, TR(0, 0, .3)]]), M, 60);

/* ---------- декор ---------- */
const bark = (x, y, z, i) => mixc(rgb(0x6d5340), rgb(0x47362c), h2(i, 2));
const leaf = (...c) => { c = c.map(rgb); return (x, y, z, i) => mixc(c[Math.floor(h2(i, 3) * c.length)], [1, 1, .8], clamp(y - 2, 0, 5) * .02); };
const DECOR = {
  oak: [model([[Cyl(.14, .28, 2.4, 6), bark, TR(0, 1.2, 0)], [Cyl(.06, .13, 1.5, 5), bark, TR(.5, 2.4, 0, 0, 0, -.8)], [Ball(1.5, 1), leaf(0xc98a34, 0xb5702c, 0xd9a545), TR(0, 3.5, 0, 0, .5, 0, 1, .85, 1)], [Ball(1.1, 1), leaf(0xd9a545, 0xbf7d2f), TR(1, 3.1, .5, 0, 1, 0, 1, .8, 1)], [Ball(1, 1), leaf(0xa9682c, 0xc98a34), TR(-.8, 2.9, -.5, 0, 2, 0, 1, .8, 1)]]), 150],
  poplar: [model([[Cyl(.12, .2, 1.4, 6), bark, TR(0, .7, 0)], [Ball(1, 1), leaf(0xb4a441, 0x97933e, 0xc9ae4a), TR(0, 4.4, 0, 0, 0, 0, .95, 3.7, .95), .1], [Ball(.7, 1), leaf(0xc9ae4a, 0xb4a441), TR(.25, 2.8, .2, 0, 1, 0, 1, 1.9, 1), .1]]), 110],
  pine: [model([[Cyl(.13, .22, 2, 6), bark, TR(0, 1, 0)], [Cone(1.6, 2.4, 8), leaf(0x4c6a3c, 0x3f5c38), TR(0, 2.8, 0), .1], [Cone(1.25, 2.2, 8), leaf(0x557544, 0x46643b), TR(0, 4.1, 0, 0, .4), .1], [Cone(.85, 2, 7), leaf(0x5f7f4a, 0x4c6a3c), TR(0, 5.4, 0, 0, .9), .1]]), 420],
  burnt: [model([[Cyl(.1, .24, 3.4, 6), 0x2c2622, TR(0, 1.7, 0)], [Cyl(.03, .1, 1.6, 5), 0x2c2622, TR(.5, 2.7, 0, 0, 0, -.9)], [Cyl(.03, .08, 1.3, 5), 0x332b26, TR(-.4, 3, .2, .4, 0, .9)], [Cone(.1, .8, 5), 0x3a302a, TR(.02, 3.7, 0)]]), 90],
  bush: [model([[Ball(.75, 1), leaf(0x8d8a44, 0xa88f42, 0x7a7c3c), TR(0, .45, 0, 0, 0, 0, 1.1, .75, 1)], [Ball(.5, 1), leaf(0xb0913f, 0x8d8a44), TR(.7, .35, .3, 0, 1, 0, 1, .8, 1)]]), 200],
  hut: [hutG(false), 40], ruin: [hutG(true), 40], rubble: [model([...Array(16)].map((_, i) => [Box(.5 + h2(i, 1) * 1.1, .25 + h2(i, 2) * .5, .5 + h2(i, 3) * .9), [0xb9ab92, 0xa35f42, 0x7d7264, 0x5a4636][i % 4], TR((h2(i, 4) - .5) * 6, .16 + h2(i, 5) * .45 * (1 - Math.abs(h2(i, 4) - .5)), (h2(i, 6) - .5) * 4.6, h2(i, 7) * .7, h2(i, 8) * 3, h2(i, 9) * .6), .12])), 60],
  block: [blockG(), 16], bale: [model([[Cyl(.85, .85, 1.3, 14), (x, y, z) => Math.abs(x) > .6 ? rgb(0xc9a75a) : rgb(0xddbd6c), TR(0, .8, 0, 0, 0, PI / 2), .1], [Cyl(.45, .45, 1.34, 10), 0xb3924c, TR(0, .8, 0, 0, 0, PI / 2)]]), 40],
  pole: [model([[Cyl(.09, .14, 7, 6), 0x6a5846, TR(0, 3.5, 0)], [Box(1.9, .13, .13), 0x5c4c3d, TR(0, 6.4, 0)], ...[-.8, 0, .8].map(x => [Cyl(.06, .08, .2, 6), 0xe8e8dc, TR(x, 6.56, 0)])]), 24],
  fence: [model([...Array(7)].map((_, i) => [Box(.34, 1.05 + h2(i, 4) * .25, .06), 0x8d7c62, TR(-1.5 + i * .5, .55, 0, h2(i, 5) * .2 - .1, 0, h2(i, 6) * .16 - .08), .18]).concat([[Box(3.6, .1, .08), 0x75644e, TR(0, .75, .06)]])), 60],
  sunfl: [model([...Array(4)].flatMap((_, i) => { const x = (h2(i, 11) - .5) * 1.5, z = (h2(i, 12) - .5) * 1.5, H = 1 + h2(i, 13) * .4; return [[Cyl(.03, .045, H, 3, true), 0x7c6d3e, TR(x, H / 2, z)], [LITE ? new T3.CircleGeometry(.24, 6) : Cyl(.21, .15, .08, 6), 0x5a4029, LITE ? TR(x, H, z - .08, -.5, i * 1.6) : TR(x, H, z - .08, 1.1, i)], [new T3.PlaneGeometry(.5, .22), 0x9a8d50, TR(x, H * .5, z, 1.2, 0, i)]]; })), 420],
  tuft: [model([...Array(6)].map((_, i) => { const a = i * 1.05; return [new T3.ConeGeometry(.07, .75 + h2(i, 3) * .35, 3, 1, true), [0xb8a65a, 0x9a9a4c, 0xcab56a][i % 3], TR(Math.cos(a) * .16, .32, Math.sin(a) * .16, Math.sin(a) * .5, 0, -Math.cos(a) * .5), .12]; })), 900]
};
function hutG(ruin, wall = 0xeee3cb, trim = 0x2f6fa8, tile = 0x8d5a3e, glass = 0x8fb6c9) {
  const p = [], W = 6, D = 4.4, H = 2.5;
  p.push([Box(W + .3, .5, D + .3), 0x8a8175, TR(0, .1, 0)]);
  const w = (x, y, z, sx, sy, sz, c = wall) => p.push([Box(sx, sy, sz, 1), c, TR(x, y, z), .06]);
  w(-W / 2 + .1, H / 2 + .3, 0, .2, H, D); w(W / 2 - .1, ruin ? .9 : H / 2 + .3, 0, .2, ruin ? 1.5 : H, D); w(0, H / 2 + .3, -D / 2 + .1, W, H, .2);
  if (ruin) { w(-1.9, H / 2 + .3, D / 2 - .1, 2.2, H, .2); w(1.6, .8, D / 2 - .1, 2.4, 1.1, .2); } else w(0, H / 2 + .3, D / 2 - .1, W, H, .2);
  for (const x of ruin ? [-2] : [-2, 2]) p.push([Box(.95, 1, .08), trim, TR(x, 1.65, D / 2 + .02)], [Box(.7, .76, .1), ruin ? 0x1b1814 : glass, TR(x, 1.65, D / 2 + .03)]);
  if (!ruin) p.push([Box(1, 1.9, .1), trim, TR(0, 1.2, D / 2 + .02)]);
  const roof = ruin ? 0x5b4a3c : tile;
  p.push([Box(W + .7, .14, D * .72, .9), roof, TR(0, H + 1.05, -D * .27, -.62), .1]); if (!ruin) p.push([Box(W + .7, .14, D * .72, .9), roof, TR(0, H + 1.05, D * .27, .62), .1], [Box(.6, 1.3, .6), 0xa35f42, TR(1.6, H + 1.8, -.5)]); else for (let i = 0; i < 5; i++) p.push([Box(.12, .12, D * .7), 0x3a2c22, TR(-W / 2 + .5 + i * 1.2, H + 1.0, D * .26, .62)]);
  for (const s of ruin ? [-1] : [-1, 1]) { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([s * (W / 2 - .02), H + .3, -D / 2, s * (W / 2 - .02), H + .3, D / 2, s * (W / 2 - .02), H + 1.7, 0].concat([s * (W / 2 - .2), H + .3, D / 2, s * (W / 2 - .2), H + .3, -D / 2, s * (W / 2 - .2), H + 1.7, 0]), 3)); if (s > 0) { const a = g.attributes.position.array; for (let i = 0; i < 18; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + k]; a[i + k] = a[i + 3 + k]; a[i + 3 + k] = t; } } p.push([g, wall]); }
  return model(p);
}
function blockG() { // розбита багатоповерхівка
  const p = [], W = 16, D = 8, F = 3, c = (x, y, z, i) => mixc(rgb(0xc9b79a), rgb(0xa99b86), h2(i, 6));
  for (let f = 0; f < F; f++) for (let i = 0; i < 8; i++) { if (f === 2 && i > 4 || f === 1 && i === 7) continue; const x = -W / 2 + 1 + i * 2, y = f * 2.9;
    p.push([Box(2, .9, .3), c, TR(x, y + .45, D / 2)], [Box(2, .7, .3), c, TR(x, y + 2.55, D / 2)], [Box(.6, 1.4, .3), c, TR(x - .7, y + 1.55, D / 2)], [Box(1.4, 1.35, .1), h2(i, f) > .3 ? 0x17140f : 0x4a3a2c, TR(x + .3, y + 1.55, D / 2 - .1)], [Box(2, 2.9, .3), c, TR(x, y + 1.45, -D / 2)]); if (i % 3 === 1) p.push([Box(1.7, .8, .9), 0x9c8c78, TR(x + .2, y + .5, D / 2 + .5)]); if (i === 0 || i === 4 && f === 2 || i === 7 || i === 6 && f === 1) p.push([Box(.3, 2.9, D), c, TR(x + (i ? 1 : -1), y + 1.45, 0)]); }
  p.push([Box(W, .3, D), 0x7d7264, TR(0, 2.9, 0)], [Box(14, .3, D), 0x7d7264, TR(-1, 5.8, 0)], [Box(10, .3, D), 0x6d6458, TR(-3, 8.7, 0)]);
  for (let i = 0; i < 14; i++) p.push([Box(1 + h2(i, 1), .5 + h2(i, 2) * .8, 1 + h2(i, 3)), [0xb9ab92, 0x7d7264, 0xa35f42][i % 3], TR(4 + h2(i, 4) * 6, .3 + h2(i, 6) * .8, -4 + h2(i, 5) * 10, h2(i, 7), h2(i, 8) * 3, h2(i, 9)), .1]);
  return model(p);
}
links.castShadow = false;

/* ---------- декор наступних локацій ---------- */
const LIT = [3.2, 2.5, 1.35], DUSK = [2.1, 1.5, .8]; // світлі вікна: колір понад одиницю світиться і вночі
const flat3 = (w, h) => new T3.PlaneGeometry(w, h);
/* фасад: вікна лише там, де їх видно, по дві грані на вікно */
function towerG(W, D, F, seed, wall, lit, band = 0) {
  const p = [], c = rgb(wall), H = F * 2.9, w2 = mixc(c, [.2, .2, .24], .35); p.push([Box(W, H, D), wall, TR(0, H / 2, 0), 0], [Box(W + .5, .7, D + .5), band || w2, TR(0, H + .3, 0)], [Box(3, 2.2, 3), 0x6b6d70, TR(W * .2, H + 1.4, 0)], [Box(W + .3, 2.6, D + .3), 0x55575c, TR(0, 1.2, 0)]);
  const n = Math.floor(W / 2.2), m = Math.floor(D / 2.4); for (let f = 1; f < F; f++) { for (let i = 0; i < n; i++) for (const s of [1, -1]) p.push([flat3(1.2, 1.45), h2(i + seed * 31, f * 7 + s) < lit ? (h2(i, f + seed) < .7 ? LIT : [2.2, 2.5, 2.7]) : [.13, .15, .2], TR(-W / 2 + (i + .5) * W / n, f * 2.9 + 1.5, s * (D / 2 + .03), 0, s > 0 ? 0 : PI), 0]); for (let i = 0; i < m; i++) for (const s of [1, -1]) p.push([flat3(1.2, 1.45), h2(i + seed * 17, f * 5 + s) < lit ? LIT : [.13, .15, .2], TR(s * (W / 2 + .03), f * 2.9 + 1.5, -D / 2 + (i + .5) * D / m, 0, s * PI / 2), 0]); if (band && f % 3 === 0) p.push([Box(W + .12, .5, D + .12), band, TR(0, f * 2.9, 0), 0]); }
  return modelC(p);
}
/* як model(), але колір можна дати трійкою, зокрема яскравішою за одиницю */
function modelC(p) { return model(p.map(([g, c, m, j]) => [g, Array.isArray(c) ? () => c : c, m, j])); }
function factoryG(lit) {
  const p = [[Box(30, 8, 15, 5), (x, y, z, i) => mixc(rgb(0x9a5a42), rgb(0x7f4a39), h2(i, 3)), TR(0, 4, 0)], [Box(30.4, .5, 15.4), 0x5b4a42, TR(0, 8, 0)]]; for (let i = 0; i < 5; i++) p.push([Stack([[8, [[-15 + i * 6, -7.5], [-9 + i * 6, -7.5], [-9 + i * 6, 7.5], [-15 + i * 6, 7.5]]], [11, [[-15 + i * 6, -7.5], [-14.6 + i * 6, -7.5], [-14.6 + i * 6, 7.5], [-15 + i * 6, 7.5]]]]), 0x6d6f70]);
  for (let i = 0; i < 9; i++) for (const s of [1, -1]) p.push([flat3(2, 3.6), h2(i, s) < lit ? DUSK : [.16, .17, .2], TR(-13 + i * 3.25, 4.4, s * 7.54, 0, s > 0 ? 0 : PI), 0]); for (const s of [1, -1]) for (let i = 0; i < 3; i++) p.push([flat3(2.4, 3.6), h2(i, s + 5) < lit ? DUSK : [.16, .17, .2], TR(s * 15.04, 4.4, -4.5 + i * 4.5, 0, s * PI / 2), 0]); p.push([Box(5, 4, 5), 0x7b7d7c, TR(-19, 2, 2)]); return modelC(p);
}
function pylonG() { const p = [], C = 0x8b9094; for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) p.push([Box(.16, 17.2, .16), C, TR(x * 1.05, 8.5, z * 1.05, z * -.1, 0, x * .1)]); for (let i = 0; i < 6; i++) { const w = 3.6 - i * .55, y = 1.6 + i * 2.6; for (const s of [-1, 1]) p.push([Box(w * 1.12, .1, .1), C, TR(0, y, s * w / 2, 0, 0, i % 2 ? .6 : -.6)], [Box(.1, .1, w * 1.12), C, TR(s * w / 2, y, 0, i % 2 ? .6 : -.6)]); } for (const [y, w] of [[12.5, 7.5], [15.3, 5.6]]) { p.push([Box(w, .16, .3), C, TR(0, y, 0)]); for (const s of [-1, 1]) p.push([Cyl(.1, .1, 1, 5), 0x6f4a3a, TR(s * w / 2, y - .55, 0)]); } return model(p); }
function birchG() { return model([[Cyl(.1, .17, 5, 6), (x, y, z, i) => h2(i, 6) < .24 ? rgb(0x3a3834) : rgb(0xefece2), TR(0, 2.5, 0)], [Cyl(.03, .07, 1.6, 4), 0xe2ded0, TR(.5, 4, 0, 0, 0, -.8)], [Ball(1, 1), leaf(0xd8b64a, 0xc7a53d, 0xe3c862), TR(0, 5.3, 0, 0, 0, 0, 1.15, 1.75, 1.15), .1], [Ball(.8, 1), leaf(0xc7a53d, 0xb9a048), TR(.75, 4.2, .3, 0, 1, 0, 1, 1.15, 1), .1]]); }
const boxG = c => model([[Box(6, 2.6, 2.5, 1.2), c, TR(0, 1.35, 0), .06], ...[...Array(9)].map((_, i) => [Box(.12, 2.4, 2.6), mixInt(c, .8), TR(-2.7 + i * .675, 1.35, 0)]), [Box(6.1, .14, 2.6), mixInt(c, .7), TR(0, 2.65, 0)]]);
function mixInt(c, k) { return ((c >> 16 & 255) * k | 0) << 16 | ((c >> 8 & 255) * k | 0) << 8 | ((c & 255) * k | 0); }
Object.assign(DECOR, {
  birch: [birchG(), 260],
  izba: [hutG(false, 0x7d5535, 0xf2efe2, 0x5f7466), 40], brick: [hutG(false, 0xa8604a, 0xefe9da, 0x6d7378), 40], izbaN: [hutG(false, 0x5f5a58, 0xb9bcc2, 0x4c525c, 0xffd27a), 20],
  shed: [model([[Box(5, 2.5, 5.4, 1.3), 0x8d8f8a, TR(0, 1.3, 0)], [Box(5.4, .2, 5.8), 0x5e6466, TR(0, 2.65, 0, .06)], [Box(2.7, 2, .1), 0x3f6f58, TR(0, 1.1, 2.75)], [Box(.1, 2, .14), 0x2e4a3e, TR(0, 1.1, 2.76)]]), 40],
  contA: [boxG(0xa8442f), 24], contB: [boxG(0x2f6d8c), 24],
  wtower: [model([[Cyl(.95, 1.05, 11, 10), 0xa9b0ae, TR(0, 5.5, 0)], [Cyl(2, 1.7, 3.4, 10), 0xb7bdba, TR(0, 12.4, 0)], [Cone(2.15, 1.4, 10), 0x8e5b44, TR(0, 14.8, 0)], [Box(.4, 11, .08), 0x6f7674, TR(0, 5.5, 1.08)]]), 14],
  silo: [model([...[0, 1, 2, 3].flatMap(i => [[Cyl(3, 3, 15, 12), 0xc9ccc6, TR(-9 + i * 6.1, 7.5, 0)], [Cone(3.2, 2, 12), 0x9da39f, TR(-9 + i * 6.1, 16, 0)], [Cyl(3.05, 3.05, .3, 12), 0x8f9592, TR(-9 + i * 6.1, 5, 0)], [Cyl(3.05, 3.05, .3, 12), 0x8f9592, TR(-9 + i * 6.1, 10, 0)]]), [Box(4.4, 23, 4.4, 4), 0xb9b4a4, TR(-14.5, 11.5, 0)], [Box(21, 1.3, 1.6), 0x7c8a86, TR(-3, 18, 0)], [Box(8, 5, 8, 3), 0xa89f8c, TR(12.5, 2.5, 3)]]), 8],
  factory: [factoryG(.35), 14], chimney: [model([[Cyl(1, 1.7, 30, 10), (x, y, z, i) => y > 25 && Math.floor(y / 1.8) % 2 ? rgb(0xe9e4da) : y > 25 ? rgb(0xc23b2c) : mixc(rgb(0x9b5640), rgb(0x84483a), h2(i, 2)), TR(0, 15, 0)], [Cyl(1.05, 1, 6, 10), (x, y) => Math.floor((y - 24) / 1.5) % 2 ? rgb(0xe9e4da) : rgb(0xc23b2c), TR(0, 27.2, 0)], [Box(5, 4, 5), 0x7f4a39, TR(0, 2, 0)]]), 14],
  cooler: [model([[Stack([[0, ell(17, 17, 0, 18)], [9, ell(14, 14, 0, 18)], [20, ell(11, 11, 0, 18)], [29, ell(10.4, 10.4, 0, 18)], [38, ell(11.6, 11.6, 0, 18)]]), (x, y, z, i) => y > 33 ? rgb(0xc65a4a) : mixc(rgb(0xc3c1b9), rgb(0xaeb0ac), h2(i, 5))], [Cyl(9.8, 9.8, .2, 18), 0x4a4c4e, TR(0, 38.05, 0)]]), 6],
  reactor: [model([[Box(34, 22, 24, 6), 0xb7b9b4, TR(0, 11, 0)], [Box(12, 12, 14, 4), 0xa3a7a4, TR(20, 6, 2)], [Cyl(1.3, 1.8, 34, 9), (x, y) => Math.floor(y / 4) % 2 ? rgb(0xeeeae0) : rgb(0xc8412f), TR(-8, 30, 0)], [Box(34.4, 2, 24.4), 0x4a86a8, TR(0, 18, 0)]]), 3],
  pylon: [pylonG(), 16],
  samovar: [model([[Box(6, 1.4, 6), 0x8a8175, TR(0, .7, 0)], [Box(4.6, .8, 4.6), 0x9c9284, TR(0, 1.7, 0)], [Stack([[2.1, ell(.9, .9, 0, 14)], [2.5, ell(.8, .8, 0, 14)], [2.9, ell(1.2, 1.2, 0, 14)], [4, ell(1.75, 1.75, 0, 14)], [5.4, ell(1.8, 1.8, 0, 14)], [6.1, ell(1.4, 1.4, 0, 14)], [6.3, ell(1.7, 1.7, 0, 14)], [6.6, ell(1.1, 1.1, 0, 14)], [7.3, ell(.6, .6, 0, 14)]]), 0xe0a93a], [Cyl(.75, .5, .8, 10), 0xc98d2a, TR(0, 7.7, 0)], [Ball(.5, 1), 0xf4efe2, TR(0, 8.4, 0)], [Cyl(.14, .14, 1.4, 6), 0xc98d2a, TR(0, 3.4, 2, PI / 2)], [Box(.7, .16, .16), 0x3b2a1c, TR(0, 3.75, 2.3)], [new T3.TorusGeometry(.6, .13, 6, 12), 0xc98d2a, TR(1.95, 5, 0)], [new T3.TorusGeometry(.6, .13, 6, 12), 0xc98d2a, TR(-1.95, 5, 0)]]), 2],
  lampost: [modelC([[Cyl(.09, .15, 9, 6), 0x8a8f95, TR(0, 4.5, 0)], [Box(2.6, .12, .14), 0x8a8f95, TR(-1.2, 9, 0, 0, 0, -.08)], [Box(1, .16, .4), 0x5b6066, TR(-2.3, 9.12, 0)], [Box(.9, .06, .34), [3.2, 2.7, 1.8], TR(-2.3, 9.0, 0), 0]]), 26],
  barrier: [model([[Stack([[0, sym([[.45, -1.9], [.45, 1.9]])], [.35, sym([[.4, -1.9], [.4, 1.9]])], [1, sym([[.14, -1.9], [.14, 1.9]])]]), 0xb9bab4], [Box(.32, .3, .5), 0xc8412f, TR(0, .75, -1)], [Box(.32, .3, .5), 0xc8412f, TR(0, .75, 1)]]), 60],
  kiosk: [modelC([[Box(5, 3, 3.4, 1.2), 0x8b9098, TR(0, 1.5, 0)], [Box(5.4, .7, 3.8), 0xb23a30, TR(0, 3.1, 0)], [flat3(4.2, 1.5), [2.3, 2.1, 1.5], TR(0, 1.7, 1.73), 0], [Box(5.2, .3, .3), 0x5a5f66, TR(0, .85, 1.75)]]), 24],
  panel: [towerG(22, 11, 9, 1, 0x8d93a0, .3, 0x5f7fa0), 26], tower: [towerG(16, 13, 16, 2, 0x9a93a0, .34, 0xa8685a), 22]
});
/* обрій Москви: силуети хмарочосів */
const skylineG = (() => { const p = []; const b = (x, w, h, t, s) => { p.push([Stack([[0, sym([[w / 2, -w / 2], [w / 2, w / 2]])], [h, sym([[w / 2 * t, -w / 2 * t], [w / 2 * t, w / 2 * t]])]]), [.2, .24, .36], TR(x, 0, 0), .05]); for (let i = 0; i < h * w / 34; i++) p.push([flat3(1.5, 1.5), h2(i, s) < .6 ? LIT : [1.6, 2.2, 3], TR(x + (h2(i, s + 1) - .5) * w * .8 * t, 4 + h2(i, s + 2) * (h - 8), w / 2 + .3), 0]); }; b(-46, 16, 78, .8, 3); b(-26, 17, 112, .55, 4); b(-4, 18, 96, .9, 5); b(17, 15, 130, .3, 6); b(37, 17, 88, .75, 7); b(56, 14, 62, 1, 8); b(-70, 16, 50, 1, 9); b(78, 18, 44, 1, 10); b(-98, 24, 34, 1, 11); b(104, 24, 38, 1, 12); return modelC(p); })();
/* Т-14: видовжений корпус, сім катків, безлюдна гранчаста башта */
RUN.boss = { x: 2.05, w: 1, path: trackPath({ zf: -3.45, zr: 3.4, yf: .78, yr: .8, r: .4, b: .9 }), wheels: [-2.7, -1.8, -.9, 0, .9, 1.8, 2.7], wr: .4 };
function bossModel() {
  const c = camo(0x6b3a46, 0x7f5a52, 0x3f252c, 1.1, 70), y0 = 1.6, p = [[Stack([[.5, sym([[1.5, -2.9], [1.5, 3.3]])], [.95, sym([[1.5, -3.8], [1.5, 3.6]])], [1.6, sym([[1.5, -2.3], [1.5, 3.55]])]], 4), c], [Box(2.4, .2, 1.2, .5), 0x3d3a3a, TR(0, 1.7, 2.7)]];
  for (const s of [-1, 1]) p.push([Box(1.06, .1, 7.4, .6), c, TR(s * 2.05, 1.42, 0)], [Box(.16, .62, 5, .6), c, TR(s * 2.6, 1.1, -.9)], [Box(.8, .4, 2.2, .6), c, TR(s * 2.05, 1.66, 1.6)], ...[...Array(5)].map((_, i) => [Box(.06, .55, .1), 0x2c2a2a, TR(s * 2.62, 1.05, 1.9 + i * .4)]), [Box(.5, .14, .1), [1.8, 1.7, 1.4], TR(s * 1.5, 1.42, -3.35), 0]);
  const t = [[Stack([[y0, sym([[.55, -2.1], [1.3, -1.5], [1.45, .8], [1.1, 2.1]])], [y0 + .85, sym([[.4, -1.6], [.95, -1.2], [1.05, .7], [.85, 1.9]])]], 3), c], [Box(.7, .5, .7), 0x3b3638, TR(.45, y0 + 1.05, .1)], [Box(.44, .3, .05), 0xd84a3c, TR(.45, y0 + 1.1, -.27)], [Cyl(.05, .05, 1.2, 5), DARK, TR(-.4, y0 + 1.15, -.5, PI / 2)], [Box(.4, .3, .6), 0x4b4042, TR(-.4, y0 + 1, .2)], [Cyl(.014, .02, 2.2, 4), DARK, TR(-.8, y0 + 1.9, 1.5, .1)]];
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) t.push([Cyl(.12, .12, .8, 7), 0x57494b, TR(s * 1.38, y0 + .28, -.9 + i * .34, PI / 2 - .2, s * -.35)]);
  return { hull: modelC(p), tur: model(t), gun: gunGeo(3.9, .15, 1.8), y: y0 + .42, mz: 5.7, run: RUN.boss };
}

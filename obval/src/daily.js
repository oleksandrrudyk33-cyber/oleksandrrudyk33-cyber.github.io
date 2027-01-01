// Споруда дня: з дати виходить та сама споруда, краєвид і метальник для всіх.
import { kit } from './levels.js';
import { aabb, supports, falling, track, force, newBoard, forecast, shoot } from './rules.js';
const TAU = Math.PI * 2;
export const key = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const before = (k, n = 1) => { const [y, m, d] = k.split('-').map(Number); return key(new Date(y, m - 1, d - n, 12)); };
const MONTH = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const title = k => { const [, m, d] = k.split('-').map(Number); return `Споруда дня, ${d} ${MONTH[m - 1]}`; };
// палітри: камінь, світлий камінь, дерево, темне дерево, дах, акцент
export const PAL = [
  [[0x8d8676, 0xa59c8a], [0xc9bda4, 0xddd2ba], [0x9a6a42, 0xb98552], [0x6a462e, 0x7c5436], [0xa8452f, 0xc05a3e], [0xf0b850, 0xf6cc70]],
  [[0xb5663f, 0xcf8052], [0xdaa274, 0xe8b98c], [0x8a5f3f, 0xa3754e], [0x5e4030, 0x70503c], [0x3f7f86, 0x549aa0], [0xf0d090, 0xf6e0ac]],
  [[0x6f7090, 0x8b8cab], [0xa9acc4, 0xc4c6da], [0x7a5a50, 0x926e60], [0x4f3d42, 0x60494e], [0x4a4a78, 0x5c5c8e], [0xe2b04a, 0xf2c868]],
  [[0xd9a860, 0xeac285], [0xf0dab0, 0xf8e8c8], [0x93663f, 0xac7c50], [0x6a482e, 0x7c583a], [0x2f8a92, 0x46a4aa], [0xd99a34, 0xf0b850]],
  [[0x7f8a80, 0x9aa399], [0xb4beb0, 0xccd4c6], [0x8a6a4c, 0xa58260], [0x5e4938, 0x725a45], [0x5a7f4a, 0x729a5e], [0xe0b070, 0xf0c48a]],
  [[0xb4b6d2, 0xc8cae2], [0xe6e2ee, 0xf8f4fa], [0x8c6a86, 0xa4809c], [0x5c4664, 0x6e5676], [0x6a5cb0, 0x8072c8], [0x7ee2ed, 0xb0f4f8]]
];
// Готові частини споруд: вежі, зруби, стовпи, верхівки. Ними користуються споруда дня й своя споруда.
export function modules(K, [S, W, T, D, F, G], int, chance) {
  const keg = (...a) => K.keg(...a);
  // верхівки: x, z, низ y, ширина w
  const cap = (x, z, y, w, t = int(0, 4)) => {
    if (t < 0) return;
    K.block(W, x, y + .07, z, w * 1.14, .14, w * 1.14, 0, 3); y += .14;
    if (t === 0) { K.add('cone', 'clay', F, 3, x, y + .42, z, w * 1.35, .84, w * 1.35); K.post(D, x, y + .8, z, .5, .06, 0); K.flag(G[0], x + .03, y + 1.16, z, .4, .24); }
    else if (t === 1) { K.add('dome', 'metal', G, 3, x, y + .26, z, w * 1.05, .52, w * 1.05); K.add('cone', 'metal', G, 0, x, y + .62, z, .13, .34, .13); }
    else if (t === 2) { for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, x + i * w * .38, y, z + j * w * .38, .52, .11, 1); for (const j of [-1, 1]) K.logX(D, x, y + .58, z + j * w * .38, w * 1.1, .12); K.gable('wood', F, 3, x, y + .62, z, w * 1.15, w * .8, .42, 3, .16); keg(x, y, z, .14, .36); }
    else if (t === 3) { for (const i of [-1, 1]) for (const j of [-1, 1]) K.block(S, x + i * w * .36, y + .13, z + j * w * .36, w * .34, .26, w * .34); K.add('crystal', 'crystal', G, 2, x, y + .5, z, w * .5, 1, w * .5); }
    else { K.add('hex', 'stone', W, 3, x, y + .13, z, w * .8, .26, w * .8); K.add('lamp', 'lamp', 0xffc46a, 0, x, y + .44, z, .3, .38, .3); }
  };
  const square = (x, z, n, w = .94, t) => { K.sec(1); for (let r = 0; r < n; r++) for (const i of [-1, 1]) for (const j of [-1, 1]) K.block(r % 3 ? S : W, x + i * w / 4, .15 + r * .295, z + j * w / 4, w / 2 - .01, .29, w / 2 - .01); cap(x, z, .005 + n * .295, w, t); return n * .295; };
  const round = (x, z, n, r = .5, t) => { K.sec(1); for (let i = 0; i < n; i++) K.ring('block', 'stone', i % 4 === 0 ? W : S, 4, x, i * .31, z, 7, r, .305, .3, i % 2 * .5); cap(x, z, n * .31, r * 1.9, t); return n * .31; };
  const logs = (x, z, n, L = 1.24, t) => { K.sec(1); for (let r = 0; r < n; r++) { const y = .11 + r * .22; for (const j of [-1, 1]) { K.logX(T, x, y, z + j * .42, L, .22); K.logZ(T, x + j * .44, y + .11, z, 1.1, .22); } } for (const j of [-1, 1]) K.logX(T, x, .11 + n * .22, z + j * .42, L, .22); cap(x, z, .215 + n * .22, .95 * L / 1.24, t); return n * .22 + .22; };
  const column = (x, z, n, t) => { K.sec(1); for (let i = 0; i < n; i++) K.add('hex', 'stone', i % 2 ? W : S, 4, x, .16 + i * .32, z, .8 - i * .03, .32, .8 - i * .03); cap(x, z, n * .32, .66, t); return n * .32; };
  const frame = (x, z, n, t) => { K.sec(1); for (let f = 0; f < n; f++) { const y = f * .78; for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, x + i * .42, y, z + j * .36, .6, .13); for (const j of [-1, 1]) K.logX(D, x, y + .66, z + j * .36, 1.1, .12); for (let i = 0; i < 3; i++) K.box('wood', T, 1, x + (i - 1) * .36, y + .75, z, .34, .06, 1); if (f < n - 1 && chance(.6)) K.jar(G, x + .18, y + .78, z, .13); } cap(x, z, n * .78, .82, t); return n * .78; };
  // кран: щогла на рамах, стріла на reach у бік (dx, dz), на кінці важок над тим, що там стоїть
  const crane = (x, z, h, dx, dz, reach) => {
    const bx = x + dx * reach, bz = z + dz * reach, top = Math.max(0, ...K.list.map(aabb).filter(b => b.min[0] < bx + .3 && b.max[0] > bx - .3 && b.min[2] < bz + .3 && b.max[2] > bz - .3).map(b => b.max[1])), H = Math.min(5.3, Math.max(h, top + .72)), n = Math.round(H / .85), s = H / n;
    K.sec(1); for (let f = 0; f < n; f++) { for (const i of [-1, 1]) for (const j of [-1, 1]) K.post(D, x + i * .17, f * s, z + j * .17, s - .07, .1, 2, 'metal'); K.box('metal', G, 3, x, (f + 1) * s - .035, z, .5, .07, .5); }
    K.sec(0); const L = reach + .6, o = reach / 2 - .18; K.box('metal', G, 3, x + dx * o, H + .07, z + dz * o, dx ? L : .2, .14, dz ? L : .2); K.block(S, x - dx * .32, H + .27, z - dz * .32, .3, .26, .3); K.weight(bx, H, bz, 1, .5); return H;
  };
  return { keg, cap, square, round, logs, column, frame, crane };
}
export function daily(k) {
  let h = 2166136261; for (const c of k + 'обвал') h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const K = kit(h), R = K.R, pick = a => a[R() * a.length | 0], chance = p => R() < p, int = (a, b) => a + (R() * (b - a + 1) | 0);
  for (let i = 0; i < 5; i++) R();
  const look = R() * (k < '2027-01-02' ? 10 : k < '2027-01-03' ? 15 : 20) | 0, item = R() * 30 | 0, [S, W, T, D, F, G] = pick(PAL);
  const { keg, square, round, logs, column, frame, crane } = modules(K, [S, W, T, D, F, G], int, chance);
  const kinds = [square, round, logs, column, frame], tall = { 0: [5, 7], 1: [4, 7], 2: [5, 8], 3: [5, 7], 4: [2, 3] };
  const put = (x, z, big) => { const t = int(0, 4), [a, b] = tall[t]; return kinds[t](x, z, Math.max(2, big ? b : int(a, b - 1))); };
  const plan = int(0, 3), same = chance(.6) ? int(0, 4) : -1; let hs = [];
  const side = (x, z) => { const t = same < 0 ? int(0, 4) : same; if (side.h === undefined || same < 0) side.h = int(...tall[t]); return kinds[t](x, z, side.h); };
  if (plan === 0) { side(-2.05, -1.5); side(2.05, -1.5); put(0, -2, true); }
  else if (plan === 1) { side(-1.3, -1.9); side(1.3, -1.9); K.sec(0); hs = [-2.6, 2.6]; for (const x of hs) column(x, -1.1, int(2, 4)); }
  else if (plan === 2) { for (const x of [-2.25, -.75, .75, 2.25]) put(x, -1.6 - (Math.abs(x) < 1 ? .5 : 0)); }
  else { // брама з аркою
    K.sec(1); for (const s of [-1, 1]) { K.sec(1); for (let r = 0; r < 4; r++) for (const d of [0, 1]) K.block(r % 2 ? S : W, s * 1.06, .165 + r * .33, -1.85 + d * .46, .62, .325, .45); } K.sec(0);
    const id = K.arch(); K.archX('stone', S, 4, 0, 1.3, -1.62, .92, 9, .3, .86, id);
    for (let i = 0; i < 5; i++) K.block(W, (i - 2) * .6, 2.44, -1.62, .59, .24, .9); for (let i = 0; i < 5; i += 2) K.block(S, (i - 2) * .6, 2.69, -1.62, .4, .26, .4); keg(.6, 2.56, -1.62); keg(.58, 0, -1.6, .15);
    side(-2.35, -1.5); side(2.35, -1.5);
  }
  if (k >= '2027-01-03' && plan < 2 && chance(.75)) { const s = chance(.5) ? 1 : -1; if (plan) crane(0, -1.9, 2.4, s, 0, 1.3); else crane(s * 1.03, -1.75, 2.4, -s, 0, 1.03); }
  K.sec(0);
  // передній ряд
  const yard = int(0, 2), z = -.35;
  if (yard === 0) for (let i = 0; i < 8; i++) { const h = .7 + i % 3 * .08; if (i === 3 || i === 4) continue; K.add('stake', 'wood', T, 2, (i - 3.5) * .3, h / 2, z, .28, h, .28); }
  else if (yard === 1) for (let j = 0; j < 7; j++) { K.block(j % 2 ? W : S, (j - 3) * .6, .16, z, .56, .32, .36); if (j % 2) K.jar(G, (j - 3) * .6, .32, z, .14); }
  else for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) K.logX(T, s * 1.3, .1 + (i > 1 ? .18 : 0), z - .11 + (i % 2) * .22 + (i > 1 ? .11 : 0), .9, .2); K.box('wood', D, 0, s * .45, .18, z, .36, .36, .36, .3); K.post(D, s * 2.3, 0, z, .8, .1, 1); K.add('lamp', 'lamp', 0xffc46a, 0, s * 2.3, .97, z, .24, .32, .24); }
  // барила під стінами: шукаємо вільне місце
  const box = K.list.map(aabb), hit = p => box.some(o => o.min[1] < .45 && p[0] + .17 > o.min[0] && p[0] - .17 < o.max[0] && p[1] + .17 > o.min[2] && p[1] - .17 < o.max[2]);
  for (let n = 0, t = 0; n < 3 && t < 60; t++) { const p = [-2.7 + R() * 5.4, -1.2 + R() * .55]; if (hit(p)) continue; keg(p[0], 0, p[1]); box.push({ min: [p[0] - .3, 0, p[1] - .3], max: [p[0] + .3, 1, p[1] + .3] }); n++; }
  // усе, що зависло, прибираємо
  let parts = K.list; for (;;) { const f = new Set(falling(supports(parts), parts.map(() => true))); if (!f.size) break; parts = parts.filter((_, i) => !f.has(i)); }
  // міцність підібрана під метальник дня
  const t = track(item), r = [3, 3, 3], pw = force(t, 3);
  const day = { key: k, parts, look, item, ranks: r, scale: pw / 8, shots: 99 }; let n; while ((n = solve(day, .95)) > 12) day.scale *= .85; day.shots = Math.max(6, n + 3); return day;
}
// Скільки пострілів треба уважному гравцеві: щоразу б'ємо туди, де впаде найбільше.
export function solve(D, goal, few) {
  const b = newBoard(D.parts, 0, D.scale), t = track(D.item), f = force(t, D.ranks[0]), n = D.parts.length;
  while (b.left > n * (1 - goal) && b.shots < 40) { let best = -1, i = 0; for (let j = 0; j < n; j++) if (b.hp[j] > 0 && (!few || D.parts[j].boom || (D.parts[j].p[1] < .7 && (j + b.shots) % 3 === 0) || (j + b.shots) % 17 === 0)) { const v = (forecast(b, j).length + 1) / Math.ceil(b.hp[j] / f); if (v > best) { best = v; i = j; } } shoot(b, i, D.parts[i].p, t, D.ranks); }
  return b.shots;
}
export const STARS = [.5, .75, .95];
export const starsOf = v => STARS.filter(s => v >= s - 1e-6).length;

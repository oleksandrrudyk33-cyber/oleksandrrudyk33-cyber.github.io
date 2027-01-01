// Своя споруда: десять місць на майданчику, у кожному частина, висота й верх. Уся споруда вміщується в короткий код посилання.
import { kit, NAMES } from './levels.js';
import { PAL, modules, solve } from './daily.js';
import { supports, falling, track, force } from './rules.js';
export const KINDS = ['Порожньо', 'Вежа', 'Башта', 'Зруб', 'Стовп', 'Риштунок', 'Арка', 'Мур', 'Барила', 'Кран'], ARMS = ['Углиб', 'Ліворуч', 'Праворуч'], TOPS = ['Без верху', 'Шпиль', 'Купол', 'Альтанка', 'Кристал', 'Ліхтар'], COLORS = ['Застава', 'Глина', 'Сланець', 'Пісок', 'Ліс', 'Перли'], MAXP = 330;
export const CELLS = Array.from({ length: 10 }, (_, i) => [(i % 5 - 2) * 1.2, i < 5 ? -2.3 : -.95]);
const ROWS = { 1: [3, 4, 6, 8], 2: [3, 4, 6, 8], 3: [3, 5, 7, 9], 4: [3, 4, 6, 8], 5: [1, 2, 3, 4] };
// стан: { look, pal, item, cells: [[вид, висота 0..3, верх]] }
export const encode = c => '1' + c.look.toString(36) + c.pal + c.item.toString(36) + c.cells.map(([k, h, t]) => (k === 9 ? 216 + h + t % 3 * 4 : k + h * 9 + t * 36).toString(36).padStart(2, '0')).join('');
export function decode(s) {
  if (typeof s !== 'string' || !/^1[0-9a-z]{23}$/.test(s)) return null; const n = (a, b) => parseInt(s.slice(a, b), 36), c = { look: n(1, 2), pal: n(2, 3), item: n(3, 4), cells: [] }; if (c.look >= NAMES.length || c.pal >= PAL.length || c.item > 29) return null;
  for (let i = 0; i < 10; i++) { const v = n(4 + i * 2, 6 + i * 2); if (v > 227) return null; c.cells.push(v > 215 ? [9, (v - 216) % 4, (v - 216) >> 2] : [v % 9, Math.floor(v / 9) % 4, Math.floor(v / 36)]); } return c;
}
export function parts(c) {
  const K = kit(4021 + c.pal * 97), R = K.R, int = (a, b) => a + (R() * (b - a + 1) | 0), P = PAL[c.pal], [S, W, , , , G] = P, M = modules(K, P, int, () => false);
  // крани останні: стріла піднімається над тим, що стоїть під нею
  c.cells.map((q, i) => [...q, i]).sort((a, b) => (a[0] === 9) - (b[0] === 9)).forEach(([k, h, t, i]) => {
    if (!k) return; const [x, z] = CELLS[i], n0 = K.list.length, n = ROWS[k] && ROWS[k][h]; t--;
    if (k === 1) M.square(x, z, n, .84, t); else if (k === 2) M.round(x, z, n, .4, t); else if (k === 3) M.logs(x, z, n, 1.1, t); else if (k === 4) M.column(x, z, n, t); else if (k === 5) M.frame(x, z, n, t);
    else if (k === 6) { K.sec(1); for (const s of [-1, 1]) for (let r = 0; r <= h + 1; r++) K.block(r % 2 ? S : W, x + s * .45, .15 + r * .3, z, .27, .295, .6); const y = .3 * (h + 2); K.sec(0); const id = K.arch(); K.archX('stone', S, 4, x, y + .04, z, .43, 7, .2, .58, id); K.block(W, x, y + .66, z, 1.14, .16, .66); K.sec(0); M.cap(x, z, y + .74, .7, t); }
    else if (k === 7) { K.sec(0); for (let r = 0; r <= h; r++) for (const s of r % 2 ? [-1, 0, 1] : [-1, 1]) K.block(r % 2 ? S : W, x + (r % 2 ? s * .385 : s * .29), .15 + r * .3, z, r % 2 ? .38 : .575, .295, .4); if (t >= 0) for (const s of [-1, 1]) K.block(G, x + s * .36, .15 + (h + 1) * .3 - .03, z, .3, .24, .4, 0, 3); }
    else if (k === 8) { K.sec(0); for (let j = 0; j <= h; j++) M.keg(x + (j % 2 ? .26 : -.26), 0, z + (j > 1 ? .26 : -.26), .17); }
    else if (k === 9) { const e = i % 5, d = t < 0 ? 0 : t === 0 ? (e ? -1 : 1) : e < 4 ? 1 : -1; if (d) M.crane(x, z, 2 + h * .5, d, 0, 1.2); else M.crane(x, z, 2 + h * .5, 0, i < 5 ? 1 : -1, 1.35); }
    K.sec(0); for (let j = n0; j < K.list.length; j++) K.list[j].cell = i;
  });
  let L = K.list; for (;;) { if (!L.length) break; const f = new Set(falling(supports(L), L.map(() => true))); if (!f.size) break; L = L.filter((_, i) => !f.has(i)); } return L;
}
// готова до гри споруда: метальник рівня 3, стільки пострілів, скільки треба уважному гравцеві, і три про запас
export function make(c, full = true) { const t = track(c.item), D = { custom: true, key: '', code: encode(c), cfg: c, parts: parts(c), look: c.look, item: c.item, ranks: [3, 3, 3], scale: force(t, 3) / 8, shots: 99 }; if (full && D.parts.length) { let n; for (let j = 0; j < 4 && (n = solve(D, .95, true)) > 13; j++) D.scale = Math.max(.25, D.scale * Math.max(.5, 11 / n)); D.shots = Math.max(5, Math.min(20, n + 3)); } return D; }
export function random(R = Math.random, a = 60, z = MAXP) { const r = n => R() * n | 0; let c; do { c = { look: r(NAMES.length), pal: r(PAL.length), item: r(30), cells: Array.from({ length: 10 }, (_, i) => R() < (i < 5 ? .85 : .5) ? [i < 5 ? 1 + r(6) : [7, 8, 7, 4, 5, 6][r(6)], i < 5 ? 1 + r(3) : r(2), r(6)] : [0, 0, 0]) }; if (R() < .6) for (let i = 0; i < 2; i++) { c.cells[4 - i] = c.cells[i].slice(); c.cells[9 - i] = c.cells[5 + i].slice(); } if (R() < .45) { const i = r(5); if (c.cells[i][0]) c.cells[5 + i] = [9, r(3), 0]; } } while (parts(c).length > z || parts(c).length < a); return c; }
export const SAMPLE = { look: 0, pal: 0, item: 5, cells: [[2, 2, 1], [7, 2, 1], [1, 3, 3], [7, 2, 1], [2, 2, 1], [8, 0, 0], [0, 0, 0], [6, 0, 5], [0, 0, 0], [8, 0, 0]] };

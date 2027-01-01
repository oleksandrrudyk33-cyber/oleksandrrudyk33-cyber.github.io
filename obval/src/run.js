// «Лавина»: споруди одна за одною, постріли спільні. Кожна складена споруда додає пострілів, щоразу скупіше.
import { random, make } from './custom.js';
import { solve } from './daily.js';
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const START = 9, CRUMBS = .1, STARS = [3, 6, 10];
// k: номер споруди від 1
export function stage(seed, k) {
  const R = rng(seed * 7919 + k * 104729), lo = Math.min(150, 55 + k * 9), D = make(random(R, lo, lo + 70), false); D.custom = false; D.code = ''; D.scale *= 1 + Math.min(.6, (k - 1) * .05);
  let n = solve(D, .88, true); if (n > 12) { D.scale *= Math.max(.5, 9 / n); n = solve(D, .88, true); } D.give = Math.max(3, Math.round(Math.min(14, n) * Math.max(.72, 1.45 - k * .045)) + (k < 3 ? 1 : 0)); return D;
}

// «Проти мулярів»: локації кампанії, де що три постріли муляри повертають кілька деталей на місце.
import { build } from './levels.js';
import { aabb, falling, newBoard, force, track } from './rules.js';
export const GOAL = 85, RANKS = [4, 4, 4];
export const itemOf = i => Math.min(29, 2 + Math.round(i * 1.42));
export const crew = i => i < 4 ? 2 : i < 11 ? 3 : 4, EVERY = 3;
// [міцність відносно сили метальника, постріли]: знято з прогонів ботів, tests/siege.mjs
export const TUNED = [[.14, 13], [.6, 12], [.19, 15], [.1, 15], [.14, 14], [.33, 14], [.1, 23], [.19, 15], [.25, 18], [.25, 17], [.6, 10], [.25, 17], [.25, 12], [.1, 18], [.19, 17], [.33, 15], [.5, 12], [.36, 15], [.3, 15], [.25, 16]];
export const stage = i => { const item = itemOf(i), f = force(track(item), RANKS[0]), [k, shots] = TUNED[i]; return { parts: build(i), look: i, item, ranks: RANKS, scale: f * k, shots, goal: GOAL, siege: i }; };
export const pay = i => 80 + 20 * i;
// муляри: найнижчі зруйновані деталі, які вже є на що покласти. Барила й важки не повертаються.
export function mend(b, n) {
  const P = b.parts, out = [], box = b.sup.box, dead = P.map((_, i) => i).filter(i => b.hp[i] <= 0 && !P[i].boom && !P[i].heavy && !P[i].arch).sort((x, y) => box[x].min[1] - box[y].min[1]);
  for (const i of dead) {
    if (out.length >= n) break; if (!b.sup.ground[i] && !b.sup.below[i].some(([j]) => b.hp[j] > 0)) continue;
    const a = b.hp.map(h => h > 0), was = falling(b.sup, a).length; a[i] = true; if (falling(b.sup, a).length > was) continue;
    b.hp[i] = Math.max(1, Math.ceil(b.max[i] * .5)); b.left++; out.push(i);
  }
  return out;
}

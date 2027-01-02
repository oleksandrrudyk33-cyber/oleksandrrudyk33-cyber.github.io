// Дуель: одна споруда, постріли по черзі. Очко за кожну деталь, що зникла після вашого пострілу.
import { random, make } from './custom.js';
import { forecast, force, track } from './rules.js';
export const EACH = 5, KINDS = [['Удвох', 'На одному телефоні, по черзі'], ['Проти комп’ютера', 'Суперник часто помиляється'], ['Проти майстра', 'Бачить лінії обвалу, нагорода більша']];
export const names = k => k ? ['Ви', k === 2 ? 'Майстер' : 'Комп’ютер'] : ['Гравець 1', 'Гравець 2'];
export function stage(kind, first, R = Math.random) { const D = make(random(R, 90, 170)); D.custom = false; D.code = ''; D.shots = EACH * 2; D.scale *= .8; D.duel = { kind, first, turn: first, pts: [0, 0] }; return D; }
export const shotsLeft = (d, shots) => EACH - (d.turn === d.first ? Math.ceil(shots / 2) : Math.floor(shots / 2));
// хід комп'ютера: майстер майже завжди бере найбільший обвал, який під силу одному пострілу
export function pick(b, D, R = Math.random) {
  const live = b.parts.map((_, i) => i).filter(i => b.hp[i] > 0), f = force(track(D.item), D.ranks[0]), smart = D.duel.kind === 2, pool = smart ? live : live.filter(() => R() < .22); let best = live[R() * live.length | 0], m = -1;
  if (R() < (smart ? .93 : .7)) for (const i of pool) { const v = b.hp[i] <= f ? forecast(b, i).length + 1 : .1 / b.hp[i]; if (v > m) { m = v; best = i; } } return best;
}

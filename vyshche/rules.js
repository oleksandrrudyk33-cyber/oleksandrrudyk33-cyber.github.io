'use strict';
/* «Вище»: правила, економіка й фізика польоту. Без графіки, тому їх можна ганяти в тестах.
   Формули прогнозу, цін і виплат перенесено з гри для Android (v0.11). */
(root => {
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, k) => a + (b - a) * k;
const sst = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };

const HULLS = [
  { n: 'Іскра', d: 'Перша ракета. Мала, легка й вперта.', c: '#e2694f', l: '#ffe0bd', k: '#7a3431' },
  { n: 'Сойка', d: 'Широкі крила, спокійний хід.', c: '#2fa39a', l: '#d2fff0', k: '#1c4a52' },
  { n: 'Комета', d: 'Товстий корпус і важке паливо.', c: '#8a70cf', l: '#efe0ff', k: '#4a3570' },
  { n: 'Дует', d: 'Збудована, щоб перетнути лінію Кармана.', c: '#e0a03c', l: '#fff0bf', k: '#744a26' }
];
const CEILING = [24, 49, 88, 155], NAKED = [7.6, 23, 47, 75], NEXT = [20, 42, 77, 100], FUEL = [34, 43, 57, 71];
const PARTS = [
  { n: 'Ковпак', w: 'захист носа', p: ['Штатний', 'Керамічний', 'Обвідний', 'Посилений', 'Ковпак обрію'] },
  { n: 'Обшивка', w: 'міцність', p: ['Штатна', 'Легка панель', 'Панцир', 'Плитки', 'Двошарова'] },
  { n: 'Двигун', w: 'тяга', p: ['Штатний', 'Оновлене сопло', 'Парний пакет', 'Три секції', 'Чотири секції'] },
  { n: 'Лівий бак', w: 'паливо', p: ['Немає', 'Малий бак', 'Округлий бак', 'Великий бак', 'Дві капсули'] },
  { n: 'Правий бак', w: 'паливо', p: ['Немає', 'Малий бак', 'Округлий бак', 'Великий бак', 'Дві капсули'] },
  { n: 'Лівий закрилок', w: 'кермо', p: ['Немає', 'Вузький', 'Профільний', 'Широкий', 'Секційний'] },
  { n: 'Правий закрилок', w: 'кермо', p: ['Немає', 'Вузький', 'Профільний', 'Широкий', 'Секційний'] },
  { n: 'Теплопояс', w: 'менше нагріву', p: ['Немає', 'Теплопояс', 'Захисні плитки', 'Подвійний пояс', 'Смуги захисту'] },
  { n: 'Балансир', w: 'рівний хід', p: ['Немає', 'Планка', 'Подвійна планка', 'Рама', 'Контур'] }
];
const MAX = 8, GROUP = [2, 2, 0, 1, 1, 3, 3, 2, 3];
const MODS = [
  { n: 'Двигун', o: [['Стандарт', 'Базова тяга.'], ['Подвійне сопло', 'Тяга більша, але гріється швидше.'], ['М’який вогонь', 'Гріється повільніше, тяга трохи менша.']] },
  { n: 'Бак', o: [['Стандарт', 'Звичайний запас.'], ['Дві капсули', 'Капсули з пальним у небі дають удвічі більше.'], ['Резерв', 'Більше палива й трохи більше висоти.']] },
  { n: 'Оболонка', o: [['Стандарт', 'Звичайний корпус.'], ['Легкі панелі', 'Летить вище, але удари болючіші.'], ['Термощит', 'Сильний захист від нагріву, трохи важчий.']] },
  { n: 'Стабілізатор', o: [['Стандарт', 'Звичайне кермо.'], ['Широкі крила', 'Ракета жвавіше слухається пальця.'], ['Кільце', 'Притягує кристали здалеку.']] }
];
const LAYERS = [[0, 'Тропосфера'], [12, 'Стратосфера'], [50, 'Мезосфера'], [85, 'Термосфера'], [100, 'Космос']];
const GOALS = [0, 12, 25, 50, 85, 100, 140];
const BADGES = [
  { n: 'Перший старт', w: 'завершіть політ', r: 30 }, { n: 'Тропопауза', w: '12 км', r: 60 }, { n: 'Стратосфера', w: '25 км', r: 84 },
  { n: 'Мезосфера', w: '50 км', r: 168 }, { n: 'Термосфера', w: '85 км', r: 240 }, { n: 'Лінія Кармана', w: '100 км', r: 320 },
  { n: '140 кілометрів', w: '140 км', r: 420 }, { n: 'Чистий підйом', w: 'політ без жодної подряпини, усе паливо спалено', r: 72 },
  { n: 'Точна робота', w: 'два ідеальні відділення за політ', r: 160 }, { n: 'Збирач', w: '60 кристалів за політ', r: 240 }
];

const CURVE = [0, .2, .36, .5, .63, .75, .86, .96, 1.07], LIFT = [.075, .08, .425, .2, .2, .075, .075, .083, .094], THERMAL = [.18, .15, 0, 0, 0, 0, 0, .28, 0];
const ben = r => CURVE[clamp(r, 0, 8)];
const thermal = r => r.reduce((s, v, i) => s + THERMAL[i] * ben(v), 0);
const supply = r => 16 * (ben(r[3]) + ben(r[4]));
const trim = r => .46 * Math.min(ben(r[5]), ben(r[6])) + .5 * ben(r[8]);
/* крен від нерівного складання: мінус тягне ліворуч, плюс праворуч */
const bias = (r, left) => (1.04 * (ben(r[6]) - ben(r[5])) + .85 * (ben(r[4]) - ben(r[3])) * (.23 + .77 * clamp(left))) * (1 - clamp(trim(r), 0, .82));
const room = s => CEILING[s] - NAKED[s];
function forecast(s, r, m) {
  let v = r.reduce((a, k, i) => a + LIFT[i] * ben(k), 0) + .105 * Math.min(ben(r[5]), ben(r[6])) + .075 * Math.min(ben(r[3]), ben(r[4]));
  const as = (s === 3 ? .85 : 0) + (m[1] === 2 ? .9 : 0) + [0, 1.1, -.6][m[2]] + [0, .03, -.02][m[0]] * room(s);
  return Math.min(CEILING[s], NAKED[s] + v * room(s) + as);
}
const pay8 = p => Math.max(1, Math.round(36 * Math.pow(Math.max(0, p) / 8, 1.58)));
/* виплати й ціни вчетверо більші, ніж у грі для Android: тут кредити дають ще й кристали */
const credits = p => 4 * pay8(p), PRICE = 5;
function price(s, i, r, m) {
  const n = r.slice(); n[i] = Math.min(MAX, n[i] + 1);
  const base = [28, 32, 25, 24][GROUP[i]], c = Math.ceil((base + r[i] * 8 + r[i] * r[i] * 1.85) * (1 + .29 * s));
  let score = 5.4 * (forecast(s, n, m) - forecast(s, r, m)) / room(s) + .07 * (supply(n) - supply(r)) + 3 * (thermal(n) - thermal(r));
  score += Math.max(0, Math.abs(bias(r, .75)) - Math.abs(bias(n, .75))) * .42 + Math.max(0, trim(n) - trim(r)) * .75;
  let p = 1.23 * c + (18 + .43 * pay8(NAKED[s])) * (.3 + score);
  if (!s && r[i] < 2) p *= r[i] ? .89 : .79;
  return Math.ceil(p * PRICE / 5) * 5;
}
const engines = r => clamp(1 + (r[2] >> 1), 1, 4);
const piece = rank => rank <= 0 ? 0 : Math.min(4, 1 + ((rank - 1) >> 1));
const groupLevel = (r, g) => r.reduce((s, v, i) => s + (GROUP[i] === g ? v : 0), 0);
const maxMod = l => l >= 3 ? 2 : l >= 1 ? 1 : 0;
const shield = (r, m) => clamp(thermal(r) + (m[2] === 2 ? .26 : 0), 0, .9);
const armor = (r, m) => clamp(.32 * ben(r[1]) + .16 * ben(r[0]) - (m[2] === 1 ? .15 : 0), -.15, .6);
const fuelCap = (s, r, m) => Math.round(FUEL[s] + supply(r) + (m[1] === 2 ? 6 : 0));
const steer = (r, m) => .62 + .3 * (ben(r[5]) + ben(r[6])) / 2 + .16 * ben(r[8]) + (m[3] === 1 ? .2 : 0);

/* ---------- висота й «шлях»: внизу метри, нагорі кілометри пролітають однаково жваво ---------- */
const A0 = 1.5, S0 = 300;
const kmAt = y => A0 * (Math.exp(Math.max(0, y) / S0) - 1), yAt = km => S0 * Math.log(1 + Math.max(0, km) / A0);

/* ---------- фізика ---------- */
const G = 2.5, LOWER = .43;
const burnTime = (s, r, m) => 25 + 2.5 * s + .3 * supply(r) + (m[1] === 2 ? 1.5 : 0);
const heatUp = (s, km, sh, m) => .083 * (1 - .66 * sh) * lerp(.4, 1, Math.exp(-km / 26)) * [1, 1.28, .74][m[0]];
const COOL = .24, HOT = .74;
const wear = (heat, sh) => Math.max(0, heat - HOT) * (46 - 24 * sh);
function craft(s, r, m) {
  const p = { s, r: r.slice(), m: m.slice(), goal: forecast(s, r, m), cap: fuelCap(s, r, m), burn: burnTime(s, r, m), sh: shield(r, m), ar: armor(r, m), st: steer(r, m), ceil: CEILING[s], n: engines(r) };
  let lo = 2.5, hi = 15; const want = yAt(p.goal) * .985;
  for (let i = 0; i < 16; i++) { p.th = (lo + hi) / 2; if (nominal(p).y < want) lo = p.th; else hi = p.th; }
  return p;
}
const fresh = p => ({ y: 0, v: 0, x: 0, vx: 0, tilt: 0, heat: 0, hp: 100, pool: [p.cap * LOWER, p.cap * (1 - LOWER)], stage: 0, burned: 0, t: 0, boost: 0, off: false, maxHeat: 0 });
/* один крок: on — подача палива, k — множник ефективності тяги (нахил) */
function step(p, f, dt, on, cos = 1) {
  const km = kmAt(f.y); f.t += dt;
  const pool = f.stage < 2 ? f.pool[f.stage] : 0, fire = on && pool > 0;
  const use = fire ? Math.min(pool, p.cap / p.burn * dt) : 0;
  if (fire) { f.pool[f.stage] -= use; f.burned += use; f.off = true; }
  const mass = 1 - .4 * clamp(f.burned / p.cap) - .07 * f.stage;
  const lid = sst(.9, 1, km / p.ceil); /* майстерність дає до третини висоти понад прогноз */ const over = sst(1.04, 1.36, km / p.goal);
  let a = -G * (1 + 4 * lid + 1.6 * over) - f.v * (lid * 2.5 + over * .8);
  if (fire) a += p.th / mass * cos;
  if (f.boost > 0) { f.boost -= dt; a += 2.1 * (1 - lid); }
  a -= .0022 * Math.exp(-km / 7) * f.v * Math.abs(f.v);
  f.v += a * dt; f.y += f.v * dt;
  if (!f.off || f.y <= 0) { f.y = Math.max(0, f.y); if (f.v < 0) f.v = 0; }
  if (fire) f.heat += heatUp(p.s, km, p.sh, p.m) * dt; else f.heat -= COOL * dt;
  f.heat = clamp(f.heat); f.maxHeat = Math.max(f.maxHeat, f.heat);
  f.hp -= wear(f.heat, p.sh) * dt;
  return fire;
}
/* звичайний акуратний пілот: паузи за нагрівом, без бонусів і без ударів */
function nominal(p, skill) {
  const f = fresh(p), dt = 1 / 30; let on = true, gap = 0;
  for (let i = 0; i < 6000; i++) {
    if (f.heat > .7) on = false; else if (f.heat < .5) on = true;
    if (f.stage < 2 && f.pool[f.stage] <= 0) { gap += dt; if (gap > .5) { f.stage++; gap = 0; } }
    step(p, f, dt, on, .985);
    if (f.off && f.v <= 0 && f.y > 1) break;
    if (f.t > 30 && f.y <= 0) break;
  }
  return f;
}
const V = { clamp, lerp, sst, HULLS, CEILING, NAKED, NEXT, PARTS, MAX, GROUP, MODS, LAYERS, GOALS, BADGES, ben, thermal, supply, trim, bias, forecast, credits, price, engines, piece, groupLevel, maxMod, shield, armor, fuelCap, steer, kmAt, yAt, A0, S0, G, HOT, craft, fresh, step, nominal, burnTime };
root.VY = V; if (typeof module !== 'undefined') module.exports = V;
})(typeof window !== 'undefined' ? window : globalThis);

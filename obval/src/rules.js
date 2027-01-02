// Правила «Лінії обвалу». Перенесено з rules.gd (версія 0.11).
// Усі числа умовні: це правила настільної гри, а не фізика справжніх споруд чи засобів.
export const LIMIT = 6, LAST = 12;
export const POWER = [3, 10, 17, 24, 31, 38, 45, 52, 59, 66, 73, 80];
export const HP = [3, 6, 8, 10, 13];
export const PTS = [1, 2, 3, 4, 5];
export const GEARS = ['Імпульс', 'Імпульс', 'Імпульс', 'Імпульс', 'Імпульс', 'Імпульс', 'Пелюстки', 'Фокус', 'Хвиля', 'Пелюстки', 'Фокус', 'Хвиля'];

export const force = (tier, impulse) => POWER[tier - 1] + impulse;
export const ranks = (buy, tier) => buy[tier] || [0, 0, 0];
export function nextTier(buy) {
  for (let t = 1; t < LAST; t++) if (Math.min(...ranks(buy, t)) < LIMIT) return t;
  return LAST;
}
// Скільки деталей поруч зачіпає удар. Керованість (була лише прикрасою) тепер додає охоплення.
export function spread(tier, power, control = 0) {
  let n;
  if (tier === 12) n = 6;
  else if (tier <= 6) n = Math.min(4, 1 + Math.floor((power - 1) / 5));
  else n = { 'Фокус': 3, 'Хвиля': 4, 'Пелюстки': 5 }[GEARS[tier - 1]];
  return n + Math.floor(control / 3);
}
const SHARES = { 'Хвиля': [1, .84, .76, .63], 'Фокус': [1, 1, .79], 'Пелюстки': [1, .72, .64, .52, .39] };
export function parcel(tier, power, slot, control = 0) {
  if (slot === 0) return power;
  const add = control * .03;
  const at = (a) => (a[slot] ?? a[a.length - 1] * .75) + add;
  if (tier === 12) return Math.max(1, Math.round(power * Math.min(1, at([1, .92, .85, .78, .68, .56]))));
  if (tier <= 6) return Math.max(1, power - slot * 4 + Math.floor(control / 2));
  return Math.max(1, Math.round(power * Math.min(1, at(SHARES[GEARS[tier - 1]]))));
}
// У 0.11 увесь арсенал відкривався вже за перші локації, тому ціни ростуть разом із рангом.
export const cost = (tier, rank) => Math.round(4 + rank * 2 + (tier - 1) * 2.4);
export function hit(old, max, amount, kind) {
  if (old <= 0 || amount <= 0) return { hp: old, stage: 0, points: 0, style: '' };
  const left = Math.max(0, old - amount);
  if (left > 0) { const light = left * 2 > max; return { hp: left, stage: light ? 1 : 2, points: 0, style: light ? 'слід' : 'тріщина' }; }
  const s = Math.max(0, amount - old);
  const style = kind >= 3 ? (s >= 3 ? 'розсип' : 'зсув') : kind === 2 ? (s >= 2 ? 'розкол' : 'зсув') : (s >= 2 ? 'розсип' : 'відрив');
  return { hp: 0, stage: 3, points: PTS[kind], style };
}
// Міцність росте від локації до локації (у 0.11 таблиця мала 8 чисел на 10 назв).
export const SCALE = [1, 3.6, 7.8, 12, 14, 21, 18, 22, 34, 34, 38, 38, 38, 36, 38, 40, 50, 50, 44, 46];
export const resistance = (kind, scale) => Math.max(1, Math.round(HP[kind] * scale));

/* ---------- опори: що на чому стоїть ---------- */
export const HALF = .5;
export const HOPS = 1; // скільки деталей убік може висіти від тієї, що спирається
const EPS = .045;
export function aabb(p) {
  const [a, b, c] = p.r || [0, 0, 0], [hx, hy, hz] = p.s.map(v => v / 2);
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  // порядок XYZ, як у three.js
  const m = [cb * cc, -cb * sc, sb, ca * sc + sa * sb * cc, ca * cc - sa * sb * sc, -sa * cb, sa * sc - ca * sb * cc, sa * cc + ca * sb * sc, ca * cb];
  const e = [0, 1, 2].map(i => Math.abs(m[i * 3]) * hx + Math.abs(m[i * 3 + 1]) * hy + Math.abs(m[i * 3 + 2]) * hz);
  return { min: p.p.map((v, i) => v - e[i]), max: p.p.map((v, i) => v + e[i]), m };
}
export function supports(parts) {
  const B = parts.map(aabb), n = parts.length;
  const below = parts.map(() => []), side = parts.map(() => []), ground = B.map(b => b.min[1] < .12);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = B[i], b = B[j]; let ok = true;
    for (let k = 0; k < 3; k++) if (a.min[k] > b.max[k] + EPS || b.min[k] > a.max[k] + EPS) { ok = false; break; }
    if (!ok) continue;
    const up = parts[i].p[1] > parts[j].p[1] ? i : j, dn = up === i ? j : i, U = B[up], D = B[dn];
    const x0 = Math.max(U.min[0], D.min[0]), x1 = Math.min(U.max[0], D.max[0]), z0 = Math.max(U.min[2], D.min[2]), z1 = Math.min(U.max[2], D.max[2]);
    const rest = U.min[1] - D.max[1] > -.4 * Math.min(U.max[1] - U.min[1], D.max[1] - D.min[1]) && x1 > x0 + .01 && z1 > z0 + .01;
    if (rest) below[up].push([dn, x0, x1, z0, z1]);
    side[i].push(j); side[j].push(i);
  }
  const arches = {};
  parts.forEach((p, i) => { if (p.arch) (arches[p.arch] ||= []).push(i); });
  // яруси частин споруди
  const secs = {}; parts.forEach((p, i) => { if (p.sec) (secs[p.sec] ||= []).push(i); });
  const cuts = [];
  for (const ids of Object.values(secs)) {
    const top = Math.max(...ids.map(i => B[i].max[1]));
    for (let y = .14; y < top - .5; y += .16) {
      const at = ids.filter(i => B[i].min[1] < y && B[i].max[1] > y).map(i => [i, (B[i].max[0] - B[i].min[0]) * (B[i].max[2] - B[i].min[2])]);
      const up = ids.filter(i => parts[i].p[1] > y && !at.some(a => a[0] === i));
      if (at.length > 1 && up.length) cuts.push({ at, up, sum: at.reduce((s, a) => s + a[1], 0) });
    }
  }
  return { box: B, below, side, ground, cuts, arches: Object.values(arches), archOf: parts.map(p => p.arch || 0), n, parts };
}
// Повертає список індексів, що втратили опору, якщо живі лише alive.
export function falling(sup, alive0) {
  const alive = alive0.slice();
  for (const c of sup.cuts) { let s = 0; for (const [i, a] of c.at) if (alive[i]) s += a; if (s < c.sum * HALF) for (const i of c.up) alive[i] = false; }
  const { n, below, side, ground, arches, archOf, parts } = sup, cost = new Array(n).fill(9);
  for (let i = 0; i < n; i++) if (alive[i] && ground[i]) cost[i] = 0;
  const archOk = arches.map(a => a.every(i => alive[i]));
  let go = true;
  while (go) {
    go = false;
    for (let i = 0; i < n; i++) {
      if (!alive[i] || cost[i] === 0) continue;
      let c = cost[i], x0 = 9e9, x1 = -9e9, z0 = 9e9, z1 = -9e9, m = 9;
      for (const [j, a, b, d, e] of below[i]) if (alive[j] && cost[j] < 9) { x0 = Math.min(x0, a); x1 = Math.max(x1, b); z0 = Math.min(z0, d); z1 = Math.max(z1, e); m = Math.min(m, cost[j]); }
      const p = parts[i].p;
      if (m < 9 && p[0] > x0 - .04 && p[0] < x1 + .04 && p[2] > z0 - .04 && p[2] < z1 + .04) c = Math.min(c, m);
      const tie = parts[i].tie; // деталі колеса тримаються одна за одну
      if (!archOf[i]) for (const j of side[i]) if (alive[j] && cost[j] < (tie ? 9 : HOPS)) c = Math.min(c, cost[j] + (tie ? 0 : 1));
      if (c < cost[i]) { cost[i] = c; go = true; }
    }
    arches.forEach((a, k) => { // арка тримається, поки цілі всі її камені й обидві п'яти
      if (!archOk[k]) return;
      const f = i => cost[i] < 9 || below[i].some(([j]) => alive[j] && cost[j] < 9 && archOf[j] !== archOf[i]) || side[i].some(j => alive[j] && cost[j] < 2 && archOf[j] !== archOf[i]);
      if (f(a[0]) && f(a[a.length - 1])) for (const i of a) if (cost[i] > 1) { cost[i] = 1; go = true; }
    });
  }
  const out = [];
  for (let i = 0; i < n; i++) if (alive0[i] && (!alive[i] || cost[i] >= 9)) out.push(i);
  return out;
}

/* ---------- один постріл ---------- */
// Наприкінці лишаються самі крихти: коли їх не більше 6%, у кампанії вони сиплються самі.
export const CRUMBS = .06;
// Могутній постріл: заряд набирається деталями, що впали обвалом.
export const MEGA = { need: 45, power: 2.5, wide: 3 };
export const newBoard = (parts, stage, scale = SCALE[stage], auto = scale === SCALE[stage]) => { const max = parts.map(p => resistance(p.k, scale)); return { parts, stage, scale, auto, max, hp: max.slice(), sup: supports(parts), left: parts.length, fell: 0, broke: 0, shots: 0, chain: 0, booms: 0, top: 0 }; };
/* Іскристе барило: зачіпає все довкола. Зблизька ламає будь-що, далі ламає дерево, а камінь лише тріскає. */
export const BLAST = [.42, .95], BLOW = [1.1, .65];
// Ланцюг: барила спрацьовують, решта падає без опори, і так по колу, доки все не вляжеться. Кроки потрібні для показу.
// Важок: падає сторч і трощить усе під собою, доки вистачає сили.
export const SMASH = 9;
function settle(b, hp, lit, loose = []) {
  const P = b.parts, box = b.sup.box, full = resistance(4, b.scale), steps = []; let q = lit, w = loose;
  const hurt = (s, i, k) => { hp[i] = Math.max(0, hp[i] - Math.round(full * k)); if (hp[i]) s.hurt.push(i); else { s.broke.push(i); if (P[i].boom) q.push(i); if (P[i].heavy) w.push(i); } };
  for (;;) {
    if (q.length) {
      const wave = q; q = [];
      for (const k of wave) {
        const s = { boom: k, broke: [], hurt: [] }, c = P[k].p;
        for (let i = 0; i < P.length; i++) {
          if (hp[i] <= 0) continue; let d = 0; for (let a = 0; a < 3; a++) d += Math.max(0, box[i].min[a] - c[a], c[a] - box[i].max[a]) ** 2;
          d = Math.sqrt(d); if (d <= BLAST[1]) hurt(s, i, BLOW[d < BLAST[0] ? 0 : 1]);
        }
        steps.push(s);
      }
      continue;
    }
    if (w.length) {
      const k = w.shift(), a = box[k], s = { smash: k, broke: [], hurt: [] }, top = P[k].p[1], m = .1;
      P.map((_, i) => i).filter(i => hp[i] > 0 && P[i].p[1] < top && box[i].max[0] > a.min[0] - m && box[i].min[0] < a.max[0] + m && box[i].max[2] > a.min[2] - m && box[i].min[2] < a.max[2] + m).sort((x, y) => box[y].max[1] - box[x].max[1]).forEach((i, n) => { if (n < SMASH) hurt(s, i, 1.1); else if (n < SMASH + 5) hurt(s, i, .65); });
      steps.push(s); continue;
    }
    const f = falling(b.sup, hp.map(h => h > 0)); if (!f.length) return steps;
    for (const i of f) { hp[i] = 0; if (P[i].boom) q.push(i); if (P[i].heavy) w.push(i); }
    steps.push({ fall: f });
  }
}
const gone = steps => steps.flatMap(s => s.fall || s.broke);
// Особливі снаряди за монети: мороз удвічі послаблює все довкола, свердло б'є наскрізь, метеор падає згори.
export const SPEC = [null, { n: 'Мороз', k: 1, r: 1.15 }, { n: 'Свердло', k: 1.4, r: .1 }, { n: 'Метеор', k: 1.8, r: .3 }];
export const SPEC_FROM = 3;
export const specCost = (k, loc) => Math.round((25 + 14 * loc) * SPEC[k].k / 5) * 5;
// деталі, які дістане снаряд: свердло по лінії вглиб, метеор стовпом згори вниз
function line(b, at, k, target) {
  const X = b.sup.box, r = SPEC[k].r, a = k === 2 ? 1 : 2, l = b.parts.map((_, i) => i).filter(i => b.hp[i] > 0 && [0, a].every(c => X[i].min[c] < at[c] + r && X[i].max[c] > at[c] - r)).sort((i, j) => k === 2 ? X[j].max[2] - X[i].max[2] : X[j].max[1] - X[i].max[1]);
  return [target, ...l.filter(i => i !== target).slice(0, 11)];
}
export function trial(b, ...a) { return shoot({ ...b, hp: b.hp.slice(), auto: false }, ...a); }
export function shoot(b, target, at, tier, r, mega, spec) {
  const res = { broken: [], hurt: [], fallen: [], rest: [], steps: [], booms: 0, points: 0 };
  b.shots++; b.top = Math.max(b.top, tier);
  if (target < 0 || b.hp[target] <= 0) return res;
  const P = b.parts, p0 = force(tier, r[0]), power = Math.round(p0 * (mega ? MEGA.power : 1)), width = spread(tier, p0, r[1]) + (mega ? MEGA.wide : 0);
  const d = i => { const p = P[i].p; return (p[0] - at[0]) ** 2 + (p[1] - at[1]) ** 2 + (p[2] - at[2]) ** 2; };
  const order = P.map((_, i) => i).filter(i => b.hp[i] > 0 && i !== target && d(i) < 1.7).sort((x, y) => d(x) - d(y));
  order.unshift(target);
  if (spec === 1) { const X = b.sup.box, R1 = SPEC[1].r; res.froze = order.concat(P.map((_, i) => i).filter(i => b.hp[i] > 0 && !order.includes(i))).filter(i => { let s = 0; for (let a = 0; a < 3; a++) s += Math.max(0, X[i].min[a] - at[a], at[a] - X[i].max[a]) ** 2; return s < R1 * R1; }); for (const i of res.froze) b.hp[i] = Math.ceil(b.hp[i] / 2); }
  // головоломка: один постріл забирає рівно одну деталь
  if (b.pure) { order.length = 1; b.hp[target] = 1; }
  const list = spec > 1 ? line(b, at, spec, target) : order, all = spec > 1 ? Math.max(power, Math.round(resistance(4, b.scale) * 1.05)) : 0;
  for (let s = 0; s < (all ? list.length : Math.min(width, list.length)); s++) {
    const i = list[s], h = hit(b.hp[i], b.max[i], all || parcel(tier, power, s, r[1]), P[i].k);
    b.hp[i] = h.hp;
    if (h.points) { res.broken.push([i, h.style]); res.points += h.points; b.left--; b.broke++; }
    else res.hurt.push([i, h.stage]);
  }
  if (res.broken.length) {
    res.steps = settle(b, b.hp, res.broken.map(x => x[0]).filter(i => P[i].boom), res.broken.map(x => x[0]).filter(i => P[i].heavy)); res.fallen = gone(res.steps); res.booms = res.steps.filter(s => s.boom !== undefined).length; res.smash = res.steps.filter(s => s.smash !== undefined && s.broke.length).length;
    b.chain = Math.max(b.chain, res.fallen.length); b.booms = Math.max(b.booms, res.booms);
    for (const i of res.fallen) { res.points += PTS[P[i].k]; b.left--; b.fell++; }
    if (b.auto && b.left && b.left <= b.parts.length * (b.crumbs || CRUMBS)) b.hp.forEach((h, i) => { if (h > 0) { b.hp[i] = 0; b.left--; res.rest.push(i); res.points += PTS[P[i].k]; } });
  }
  return res;
}
// Лінія обвалу: що зникне слідом, якщо зникне ця деталь.
export function forecast(b, i) { const hp = b.hp.slice(); hp[i] = 0; return gone(settle(b, hp, b.parts[i].boom ? [i] : [], b.parts[i].heavy ? [i] : [])); }
export const share = b => b.fell / Math.max(1, b.parts.length);
// Зірки: 1 за проходження, 2 і 3 за частку, що впала сама (межі зняті з прогонів ботів).
export const STAR = [[.6, .76], [.66, .78], [.62, .74], [.6, .72], [.66, .82], [.63, .75], [.62, .72], [.52, .64], [.66, .82], [.58, .72], [.68, .84], [.68, .82], [.62, .76], [.58, .7], [.6, .76], [.7, .79], [.7, .82], [.72, .84], [.7, .83], [.68, .75]];
export const starsFor = (stage, sh) => 1 + STAR[stage].filter(v => sh >= v).length;
export const stars = b => starsFor(b.stage, share(b));

// Завдання локацій: n постріли, c деталей одним обвалом, b барил одним пострілом, k найвищий дозволений ранг метальника.
export const GOALS = [[{ n: 12 }, { c: 50 }, { k: 1 }], [{ n: 12 }, { c: 50 }, { k: 2 }], [{ n: 18 }, { b: 2 }, { k: 3 }], [{ n: 28 }, { c: 40 }, { k: 4 }], [{ n: 20 }, { c: 70 }, { k: 4 }],
  [{ n: 22 }, { c: 36 }, { k: 5 }], [{ n: 42 }, { c: 45 }, { k: 6 }], [{ n: 26 }, { b: 3 }, { k: 6 }], [{ n: 26 }, { c: 32 }, { k: 7 }], [{ n: 26 }, { c: 60 }, { k: 8 }],
  [{ n: 16 }, { c: 70 }, { k: 8 }], [{ n: 18 }, { c: 70 }, { k: 9 }], [{ n: 22 }, { b: 2 }, { k: 9 }], [{ n: 38 }, { c: 50 }, { k: 10 }], [{ n: 28 }, { c: 40 }, { k: 10 }],
  [{ n: 22 }, { c: 40 }, { k: 10 }], [{ n: 12 }, { c: 28 }, { k: 10 }], [{ n: 14 }, { c: 45 }, { k: 11 }], [{ n: 20 }, { c: 45 }, { k: 11 }], [{ n: 30 }, { c: 40 }, { k: 11 }]];
export const reward = loc => 30 + 15 * loc;
// best: { chain, booms } за цю спробу; won: споруда складена; top: найвищий ужитий ранг
export const goalDone = (g, b, won) => g.n ? won && b.shots <= g.n : g.k ? won && b.top <= g.k : g.c ? b.chain >= g.c : b.booms >= g.b;

/* ---------- арсенал: 30 моделей на 12 рангів ---------- */
export const track = i => Math.min(12, Math.floor(i * 12 / 30) + 1);
export const first = t => { for (let i = 0; i < 30; i++) if (track(i) === t) return i; return 0; };
// Дуга польоту
export const ARC = [.83, .40, 1.24, .51, 1.06, 1.44, .77, .33, 1.1, 1.27, .66, .96];
export const CURVE = [0, .02, -.21, .24, 0, .30, -.30, -.05, .13, -.21, .16, .23];
export const FLIGHT = [.94, .64, .93, .79, 1.18, .72, .72, .69, .87, .89, .61, .76];
export function arc(a, b, t, tier, control, out) {
  const w = Math.sin(Math.PI * t), k = tier - 1;
  let lift = ARC[k] * w;
  if (k === 4) lift = 1.63 * w + .23 * Math.sin(2 * Math.PI * t) * w;
  if (k === 5) lift = .68 * w + .63 * Math.sin(Math.PI * t * t);
  out[0] = a[0] + (b[0] - a[0]) * t + CURVE[k] * w * (1 - .13 * control);
  out[1] = a[1] + (b[1] - a[1]) * t + lift * 1.35 * (1 - .05 * control);
  out[2] = a[2] + (b[2] - a[2]) * t;
  return out;
}
export const flightTime = (tier, tempo) => FLIGHT[tier - 1] * (1 - .074 * tempo);

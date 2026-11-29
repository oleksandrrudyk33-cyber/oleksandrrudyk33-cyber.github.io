/* Рушій v2 фінмоделі закупівель (логіка від 26.11): точна копія формул Excel-книги «ABC_XYZ_KLM_3_групи_v2.xlsx».
   Відмінності від engine.js: горизонт nW тижнів без обрізання 31.12; параметри по тижнях; бюджет на закупівлю
   з пріоритетом (група → ABC → XYZ → KLM); графік боргів по датах; прострочене вручну; без повернень коштів.
   Зміни 29.11: групи «1. Ядро», «2. Оборот», «3. Баласт» (старі назви приймаються); програма сама не вирішує, що не купувати
   (без перемикача «купувати Баласт»): розрахункова потреба інформативна, а в закупівлю не йде те, що користувач виключив
   у матриці «тиждень × власник × група» (P.weeks[k].excl = ['власник|1', ...]); борги сателітів окремим рядком. */
(function (root) {
  'use strict';
  const G1 = '1. Ядро', G2 = '2. Оборот', G3 = '3. Баласт';
  const GROUPS = [G1, G2, G3];
  const DAY = 86400000;
  const dnum = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / DAY);
  const fromISO = s => { const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return dnum(y, m, d); };
  const toDate = n => new Date(n * DAY);
  const iso = n => toDate(n).toISOString().slice(0, 10);
  const weekday2 = n => { const w = toDate(n).getUTCDay(); return w === 0 ? 7 : w; };
  const mod = (a, b) => ((a % b) + b) % b;
  const key = v => String(v == null ? '' : v).toLowerCase();
  const ekey = v => String(v == null ? '' : v).toLowerCase().trim();
  // група з правил: за номером на початку ('1. Ядро + Маржа' → '1. Ядро'), інакше Баласт
  const normGroup = g => { const n = String(g == null ? '' : g).trim()[0]; return n === '1' ? G1 : n === '2' ? G2 : G3; };
  const txt = v => (v == null ? '' : String(v));
  const num = v => (typeof v === 'number' && isFinite(v) ? v : 0);
  const blank = v => v == null || v === '';
  // «дд.мм.рр» -> число дня
  const parseDMY = s => { const m = /^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/.exec(String(s).trim()); if (!m) return null; const y = +m[3] < 100 ? 2000 + +m[3] : +m[3]; return dnum(y, +m[2], +m[1]); };

  function parseDefer(d) {
    if (typeof d === 'number' && isFinite(d)) return d;
    if (blank(d)) return null;
    const s = String(d);
    const part = s.slice(0, (s + '-').indexOf('-')).trim().replace(',', '.');
    if (part === '' || !/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(part)) return null;
    return Number(part);
  }
  // Пріоритет комбінації: група*1000 + ABC*100 + XYZ*10 + KLM; '---' = 3999; немає в правилах = 3998
  function prioOf(combo, rules) {
    if (combo === '---') return 3999;
    const g = rules[combo.toUpperCase()]; if (g == null) return 3998;
    return GROUPS.indexOf(normGroup(g)) * 1000 + 1000 + (combo.charCodeAt(0) - 64) * 100 + (combo.charCodeAt(1) - 87) * 10 + (combo.charCodeAt(2) - 74);
  }

  function compute(sales, deferRows, P, debts, satDebts) {
    const B3 = fromISO(P.periodStart), B4 = fromISO(P.periodEnd), B6 = fromISO(P.week1);
    const B5 = B4 - B3 + 1, B7 = Math.max(0, B6 - B4 - 1);
    const nW = P.nW;
    const W = [];
    for (let k = 1; k <= nW; k++) {
      const w = P.weeks[k - 1] || {};
      W.push({ n: k, start: B6 + 7 * (k - 1), end: B6 + 7 * k - 1, order: w.order !== false,
        norms: w.norms || [18, 14, 8], excl: new Set((w.excl || []).map(ekey)), defDefer: blank(w.defDefer) ? 14 : Number(w.defDefer),
        budget: blank(w.budget) ? null : Number(w.budget), plan: blank(w.plan) ? null : Number(w.plan),
        actual: blank(w.actual) ? null : Number(w.actual), overdue: num(Number(w.overdue) || 0), overdueSat: num(Number(w.overdueSat) || 0) });
    }
    const w0 = P.week0 || {};
    const wk0 = { plan: blank(w0.plan) ? null : Number(w0.plan), actual: blank(w0.actual) ? null : Number(w0.actual), overdue: num(Number(w0.overdue) || 0), overdueSat: num(Number(w0.overdueSat) || 0) };
    const rules = {}; for (const c in P.rules) rules[c.toUpperCase()] = normGroup(P.rules[c]);
    const normOf = (g, k) => { const w = W[k]; return g === G1 ? w.norms[0] : g === G2 ? w.norms[1] : w.norms[2]; };

    const ovr = new Map(); for (const o of P.overrides || []) if (!blank(o.owner) && !ovr.has(key(o.owner))) ovr.set(key(o.owner), o);
    const alias = new Map(); for (const a of P.aliases || []) if (!blank(a.owner) && !alias.has(key(a.owner))) alias.set(key(a.owner), txt(a.fileName));
    const defIdx = new Map(); for (const r of deferRows) { if (blank(r[0])) continue; const k = key(r[0]); if (!defIdx.has(k)) defIdx.set(k, r); }
    const contracts = [], cIdx = new Map(), items = [];
    for (const r of sales) {
      if (blank(r[0])) continue;
      const name = txt(r[0]), owner = txt(r[1]), abc = txt(r[2]), xyz = txt(r[3]), klm = txt(r[4]);
      const combo = (abc === '-' || abc === '') ? '---' : abc + xyz + ((klm === '-' || klm === '') ? 'M' : klm);
      const group = rules[combo.toUpperCase()] || G3;
      const prio = prioOf(combo, rules);
      const ok = key(owner);
      if (!cIdx.has(ok)) {
        const o = ovr.get(ok);
        const lookName = alias.has(ok) ? alias.get(ok) : owner;
        const dr = defIdx.get(key(lookName));
        let own = null;
        if (o && !blank(o.defer)) own = Number(o.defer);
        else if (dr) own = parseDefer(dr[3]);
        const buyDay = o && !blank(o.buyDay) ? Number(o.buyDay) : P.defBuyDay;
        const payDay = o && !blank(o.payDay) ? Number(o.payDay) : P.defPayDay;
        const c = { owner, own, buyDay, payDay, buy: new Array(nW).fill(0), payIdx: [], pay: new Array(nW + 2).fill(0) };
        cIdx.set(ok, c); contracts.push(c);
      }
      items.push({ name, owner, combo, group, prio, xk: ekey(owner) + '|' + (GROUPS.indexOf(group) + 1), sales: num(r[5]), stock: num(r[6]), c: cIdx.get(ok) });
    }

    // --- Потреба + алокація бюджету по тижнях (потижнево, бо база наступного тижня залежить від фактичних закупівель)
    for (const it of items) {
      const G = it.sales / B5, E = it.stock, Ep = Math.max(0, E), c = it.c;
      it.G = G; it.Y = B6 + c.buyDay - 1;
      it.H = Math.max(0, Ep - G * (it.Y - B4 - 1));
      it.Z = Math.min(Ep, G * B7); it.AA = Ep - it.Z;
      it.need = new Array(nW).fill(0); it.exc = new Array(nW).fill(0); it.want = new Array(nW).fill(0); it.buy = new Array(nW).fill(0); it.after = new Array(nW).fill(0);
      it.sold = new Array(nW).fill(0); it.lost = new Array(nW).fill(0); it.endStock = new Array(nW).fill(0);
    }
    const prios = [...new Set(items.map(i => i.prio))].sort((a, b) => a - b);
    const alloc = [];
    for (let k = 0; k < nW; k++) {
      const w = W[k], need = new Map();
      for (const it of items) {
        const base = k === 0 ? it.H : Math.max(0, it.after[k - 1] - it.G * 7);
        it.base = base;
        const I = normOf(it.group, k);
        // розрахункова потреба (інформативно); у закупівлю йде лише та, яку користувач не виключив
        it.need[k] = !w.order ? 0 : Math.max(0, it.G * I - base);
        const ex = w.excl.has(it.xk);
        it.exc[k] = ex ? it.need[k] : 0;
        it.want[k] = ex ? 0 : it.need[k];
        need.set(it.prio, (need.get(it.prio) || 0) + it.want[k]);
      }
      // частка по пріоритетах: вище пріоритетом = менше число
      const frac = new Map(); let cum = 0;
      for (const p of prios) {
        const nd = need.get(p) || 0;
        frac.set(p, w.budget == null ? 1 : (nd === 0 ? 1 : Math.max(0, Math.min(1, (w.budget - cum) / nd))));
        cum += nd;
      }
      alloc.push({ week: k + 1, need: [...need.values()].reduce((a, b) => a + b, 0), frac });
      for (const it of items) {
        const b = it.want[k] * frac.get(it.prio);
        const ab = (k === 0 ? it.H : Math.max(0, it.after[k - 1] - it.G * 7)) + b;
        it.buy[k] = b; it.after[k] = ab;
        let s = Math.min(ab, it.G * 7), l = it.G * 7 - Math.min(ab, it.G * 7);
        if (k === 0) { const pre = it.G * (it.Y - B6); s += Math.min(it.AA, pre); l += pre - Math.min(it.AA, pre); }
        it.sold[k] = s; it.lost[k] = l;
        it.endStock[k] = Math.max(0, ab - it.G * (7 - (it.Y - B6)));
      }
    }
    const fin = { w0: { sales: [0, 0, 0], stock: 0 }, weeks: W.map(() => ({ sales: [0, 0, 0], buy: [0, 0, 0], want: 0, need: 0, exc: [0, 0, 0], stock: 0, lost: 0 })) };
    for (const it of items) {
      const gi = GROUPS.indexOf(it.group);
      fin.w0.sales[gi] += it.Z; fin.w0.stock += it.AA;
      for (let k = 0; k < nW; k++) {
        const fw = fin.weeks[k]; fw.sales[gi] += it.sold[k]; fw.buy[gi] += it.buy[k]; fw.want += it.want[k]; fw.need += it.need[k]; fw.exc[gi] += it.exc[k]; fw.stock += it.endStock[k]; fw.lost += it.lost[k];
        it.c.buy[k] += it.buy[k];
      }
    }

    // --- Контракти: оплати нових закупівель (індекс тижня 1..nW, nW+1 = пізніше)
    for (const c of contracts) {
      for (let k = 0; k < nW; k++) {
        const defer = c.own != null ? c.own : W[k].defDefer;
        const due = B6 + 7 * k + c.buyDay - 1 + defer;
        const payDate = due + mod(c.payDay - weekday2(due), 7);
        const idx = Math.min(nW + 1, Math.floor((payDate - B6) / 7) + 1);
        c.payIdx.push(idx);
        c.pay[idx] += c.buy[k];
      }
    }

    // --- Борги за графіком: індекс 0 = тиждень 0, nW+1 = пізніше
    const foldDebts = list => {
      const byWeek = new Array(nW + 2).fill(0); let ovd = 0;
      for (const r of (list || [])) {
        ovd += num(r.overdue);
        for (const d of r.byDate) {
          const dd = typeof d.date === 'number' ? d.date : parseDMY(d.date);
          if (dd == null) continue;
          const idx = dd < B6 ? 0 : Math.min(nW + 1, Math.floor((dd - B6) / 7) + 1);
          byWeek[idx] += num(d.amount);
        }
      }
      return [byWeek, ovd];
    };
    const [debtByWeek, overdueTotal] = foldDebts(debts);
    // сателіти: окремий рядок графіка майбутніх платежів, те саме правило згортання по датах
    const [satByWeek, overdueSatTotal] = foldDebts(satDebts);

    // --- Фінплан
    const rows = [];
    const anyPlan = [wk0.plan, ...W.map(w => w.plan)].some(v => v != null);
    let cumPay = 0, cumPlan = 0;
    for (let j = 0; j <= nW + 1; j++) {
      const w = j === 0 ? wk0 : (j <= nW ? W[j - 1] : { plan: null, actual: null, overdue: 0, overdueSat: 0 });
      const fw = j === 0 ? null : (j <= nW ? fin.weeks[j - 1] : null);
      let payNew = 0; for (const c of contracts) payNew += c.pay[j];
      const debt = debtByWeek[j], debtSat = satByWeek[j];
      const model = payNew + debt + w.overdue + debtSat + w.overdueSat;
      const forCum = w.actual != null ? w.actual : model;
      const r = { n: j, start: j === 0 ? B4 + 1 : (j <= nW ? W[j - 1].start : null), end: j === 0 ? B6 - 1 : (j <= nW ? W[j - 1].end : null),
        payNew, debt, overdue: w.overdue, debtSat, overdueSat: w.overdueSat, model, actual: w.actual, plan: w.plan,
        sales: j === 0 ? fin.w0.sales : (fw ? fw.sales : [0, 0, 0]), buy: fw ? fw.buy : [0, 0, 0], want: fw ? fw.want : 0, need: fw ? fw.need : 0, exc: fw ? fw.exc : [0, 0, 0],
        stock: j === 0 ? fin.w0.stock : (fw ? fw.stock : 0), lost: fw ? fw.lost : 0, budget: j >= 1 && j <= nW ? W[j - 1].budget : null };
      r.buyT = r.buy[0] + r.buy[1] + r.buy[2]; r.excT = r.exc[0] + r.exc[1] + r.exc[2]; r.salesT = r.sales[0] + r.sales[1] + r.sales[2];
      if (j <= nW) {
        cumPay += forCum; cumPlan += num(w.plan);
        r.cumPay = cumPay; r.cumPlan = cumPlan; r.gap = cumPlan - cumPay;
        r.signal = !anyPlan ? 'бюджет не задано' : (cumPay > cumPlan ? 'Дефіцит бюджету' : 'ок');
        r.year = new Date(r.start * DAY).getUTCFullYear();
      }
      rows.push(r);
    }
    const sum = f => rows.reduce((a, r) => a + f(r), 0);
    const totals = { buy: [0, 1, 2].map(i => sum(r => r.buy[i])), buyT: sum(r => r.buyT), payNew: sum(r => r.payNew), debt: sum(r => r.debt),
      overdue: sum(r => r.overdue), model: sum(r => r.model), lost: sum(r => r.lost), want: sum(r => r.want), need: sum(r => r.need), exc: sum(r => r.excT),
      debtSat: sum(r => r.debtSat), overdueSat: sum(r => r.overdueSat), overdueTotal, overdueSatTotal, debtByWeek, satByWeek };
    return { items, contracts, rows, totals, alloc, prios, weeks: W, meta: { B3, B4, B5, B6, B7, nW } };
  }
  const api = { compute, GROUPS, iso, fromISO, toDate, parseDefer, parseDMY, prioOf, normGroup, ekey };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FinEngineV2 = api;
})(typeof self !== 'undefined' ? self : this);

'use strict';
/* ===== «Золотий стіл»: логіка гри ===== */
const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function wpick(list) { let t = 0; for (const e of list) t += e[1]; let r = Math.random() * t; for (const e of list) { r -= e[1]; if (r <= 0) return e[0]; } return list[list.length - 1][0]; }
const fmt = v => Math.round(v).toLocaleString('uk-UA');
const pc = (v, d = 0) => (v * 100).toFixed(d) + '%';

const GY = 160, HERO_X = 92, TICK = .05, MAXBAG = 100, MAXUP = 20;
const BAL = { hp0: 24, hpg: .85, atk0: 5.5, atkg: .85, gold0: 2, xp0: 3, rampFrom: 6, ramp: .15, rampPow: 1.3,
  thr: .48, thrPow: .33, thr2: .05, thrFrom: 42, kq: .02, regenFight: .4, lsCap: .03, late: .05, ngD: 52, ngHp: .15, ngAtk: .1, soft: .15 };
// загроза: наскільки сильніше б'ють вороги на складності d; defK — «ціна» захисту: що далі рівень, то більше захисту треба
const soft = d => d > 76 ? 76 + (d - 76) * BAL.soft : d;   // у «Новій грі+» крива складності росте рівніше
const threat = d0 => { const d = soft(d0); return 1 + BAL.thr * Math.pow(Math.max(0, d - 1), BAL.thrPow) * Math.min(1, d / 5) + BAL.thr2 * Math.max(0, d - BAL.thrFrom); };
const defK = d => 14 + 9 * d + BAL.kq * d * d;
const SAVE_KEY = 'zolotyi_stil_v1';

/* ---------- допоміжні для рівнів ---------- */
const stIdx = n => { const i = (n - 1) % STAGES.length; return P && P.ord && P.ord.length === STAGES.length ? P.ord[i] : i; };
const stageDef = n => STAGES[stIdx(n)];
const makeOrder = () => { const L = STAGES.length, pa = L / 5, o = []; for (let a = 0; a < 5; a++) { const idx = []; for (let i = 0; i < pa; i++) idx.push(a * pa + i); const fixed = a === 4 ? idx.pop() : null; const sh = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }; if (a === 0) { const easy = sh(idx.slice(0, 8)), head = easy.slice(0, 3), rest = sh(idx.filter(v => !head.includes(v))); o.push(...head, ...rest); continue; } sh(idx); if (fixed != null) idx.push(fixed); o.push(...idx); } return o; };
const validOrder = o => { const L = STAGES.length; if (!Array.isArray(o) || o.length !== L) return null; const seen = new Set(); for (const v of o) { if (!Number.isInteger(v) || v < 0 || v >= L || seen.has(v)) return null; seen.add(v); } const pa = L / 5; for (let i = 0; i < L; i++) if (Math.floor(o[i] / pa) !== Math.floor(i / pa)) return null; return o.slice(); };
const NS = STAGES.length;
const DNK = 75 / (NS - 1);   // 100 рівнів = ріст складності до «76-го» старого
const dn = n => 1 + (Math.max(1, n) - 1) * DNK;
const ngAdd = () => BAL.ngD * (P.ng | 0);   // кожне коло «Нової гри+» починається зі складності другої половини попереднього
const pdn = () => dn(Math.max(1, P.maxStage | 0)) + ngAdd();   // складність, якої гравець уже досяг: від неї рахуємо нагороди табору
const lvOfDn = d => Math.round((d - 1) / DNK + 1);
const actIdx = n => n > NS ? 4 : Math.floor((n - 1) / PER_ACT);
const lap = n => Math.floor((n - 1) / NS) + 1;
const stageName = n => stageDef(n).n + (n > NS ? ' · коло ' + lap(n) : '');
const MAXLV = 200;   // раніше було 99: на всі навички (110 очок) не вистачало рівнів
const xpNeed = lv => Math.round(28 * Math.pow(lv, 1.45));

/* ---------- предмети ---------- */
function itemName(it) {
  const b = BASE[it.base];
  if (it.set && SETBY[it.set]) return SETBY[it.set].pieces[b.slot];
  if (it.rar === 0) return b.n;
  if (it.rar === 4) return LEGEND_NAMES[b.slot][parseInt(it.uid.slice(-2), 36) % LEGEND_NAMES[b.slot].length];
  const g1 = AFFIX[it.aff[0].k].god, g2 = it.aff[1] && AFFIX[it.aff[1].k].god;
  return b.n + ' ' + g1 + (it.rar === 3 && g2 && g2 !== g1 ? ' і ' + g2 : '');
}
function rollAff(slot, ilvl, rar, have) {
  const cand = AFFIXES.filter(a => a.s.split(',').includes(slot) && !have.includes(a.k));
  const a = wpick(cand.map(c => [c, c.w]));
  let v = a.v ? a.v(ilvl) * rnd(.75, 1.25) : rnd(a.lo, a.hi); v *= 1 + .08 * rar;
  return { k: a.k, v: a.v ? Math.round(v * 10) / 10 : Math.round(v * 1000) / 1000 };
}
const rrCost = it => Math.round(30 * (it.ilvl + 6) * (1 + it.rar * .6) * (1 + (it.rr | 0) * .4) * (1 - Math.min(.5, skillMods().forge || 0)));
function mkItem(baseId, rar, ilvl, setId) {
  const b = BASE[baseId], R = RARITY[rar];
  const main = {};
  for (const k in (b.main || MAIN[b.slot])) { const [a, c] = (b.main || MAIN[b.slot])[k]; main[k] = Math.round((a + c * ilvl) * b.mod * R.mul * rnd(.95, 1.05) * 10) / 10; }
  const aff = [];
  const pool = AFFIXES.filter(a => a.s.split(',').includes(b.slot));
  for (let i = 0; i < R.aff; i++) {
    const cand = pool.filter(a => !aff.some(x => x.k === a.k));
    const a = wpick(cand.map(c => [c, c.w]));
    let v = a.v ? a.v(ilvl) * rnd(.75, 1.25) : rnd(a.lo, a.hi);
    v *= 1 + .08 * rar;
    aff.push({ k: a.k, v: a.v ? Math.round(v * 10) / 10 : Math.round(v * 1000) / 1000 });
  }
  const it = { uid: Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4), base: baseId, rar, ilvl, main, aff };
  if (rar >= 3) { const fxs = ITEM_FX.filter(f => f.s.split(',').includes(b.slot)); if (fxs.length) { const f = pick(fxs); it.fx = { k: f.id, v: Math.round((f.v[0] + (f.v[1] - f.v[0]) * (rar === 4 ? rnd(.7, 1) : rnd(0, .6))) * 100) / 100 }; } }
  if (b.slot === 'body' && Math.random() < .7) it.tint = 1 + Math.floor(Math.random() * (TINTS.length - 1));
  if (setId) it.set = setId;
  it.name = itemName(it);
  return it;
}
function eff(it) {
  const o = {}, lv = sUp(it), u = 1 + .08 * lv;
  for (const k in it.main) o[k] = it.main[k] * u;
  for (const a of it.aff) o[a.k] = (o[a.k] || 0) + a.v * (AFFIX[a.k].v ? 1 + .03 * lv : 1);
  return o;
}
const slotOf = it => BASE[it.base].slot;
const sUp = it => (P.slotUp && P.slotUp[slotOf(it)]) | 0;
const slotCap = () => P.ng ? MAXUP : Math.min(MAXUP, 5 + 4 * actIdx(P.maxStage));
const slotLv = s => (P.slotUp && P.slotUp[s]) | 0;
const upCost = sl => Math.round(25 * Math.pow(slotLv(sl) + 1, 1.75) * (1 + dn(P.maxStage) * .12) * (1 - Math.min(.5, skillMods().forge || 0)));
const sellPrice = it => Math.round((3 + it.ilvl * 2.5) * (1 + it.rar * it.rar * .8) * (1 + (skillMods().sell || 0)));

/* ---------- збереження ---------- */
function newGame() {
  const p = { lv: 1, xp: 0, gold: 0, stage: 1, maxStage: 1, kills: 0, deaths: 0, auto: true, autoSell: -1, gfx: 1, g3: 1, g3v: 2, df: 0, ask: 0, speed: 1, equip: {}, bag: [], seen: false, snd: { sfx: true, music: true }, skills: {}, slotUp: {}, sm: {}, x: {}, camp: {}, codex: {}, bestiary: {}, st: {}, ach: {}, sets: {}, v: 3 };
  p.ord = makeOrder(); p.rk = 0;
  p.equip.weapon = mkItem('club', 0, 1); p.equip.body = mkItem('shirt', 0, 1); p.equip.boots = mkItem('lapti', 0, 1);
  return p;
}
/* ---------- експорт / імпорт ---------- */
const BACKUP_KEY = 'zolotyi_stil_backup';
function encodeSave() { return 'ZS1.' + btoa(unescape(encodeURIComponent(JSON.stringify(P)))); }
function cleanItem(it, slot) {
  if (!it || typeof it !== 'object' || !BASE[it.base]) return null;
  if (slot && BASE[it.base].slot !== slot) return null;
  const num = (v, a, b, d) => typeof v === 'number' && isFinite(v) ? Math.max(a, Math.min(b, v)) : d;
  const o = { uid: String(it.uid || Math.random().toString(36).slice(2, 10)).slice(0, 24), base: it.base, rar: Math.round(num(it.rar, 0, 4, 0)), ilvl: Math.round(num(it.ilvl, 1, 999, 1)), main: {}, aff: [] };
  for (const k of ['atk', 'def', 'hp']) if (it.main && typeof it.main[k] === 'number') o.main[k] = num(it.main[k], 0, 1e7, 0);
  for (const a of (Array.isArray(it.aff) ? it.aff : [])) if (a && AFFIX[a.k] && typeof a.v === 'number' && isFinite(a.v) && o.aff.length < 6) o.aff.push({ k: a.k, v: num(a.v, 0, 1e7, 0) });
  if (it.set && SETBY[it.set]) o.set = it.set;
  if (it.fx && FXBY[it.fx.k] && typeof it.fx.v === 'number' && isFinite(it.fx.v)) o.fx = { k: it.fx.k, v: Math.max(0, Math.min(2, it.fx.v)) };
  if (Number.isInteger(it.tint) && it.tint > 0 && it.tint < TINTS.length) o.tint = it.tint;
  if (it.rr > 0) o.rr = Math.min(30, Math.round(num(it.rr, 0, 30, 0)));
  o.name = itemName(o); return o;
}
function normalizeSave(s) {
  if (!s || typeof s !== 'object' || typeof s.lv !== 'number') throw new Error('Це не збереження гри.');
  const n = newGame(), num = (v, a, b, d) => typeof v === 'number' && isFinite(v) ? Math.max(a, Math.min(b, v)) : d;
  n.lv = Math.round(num(s.lv, 1, MAXLV, 1)); n.xp = num(s.xp, 0, 1e12, 0); n.gold = Math.round(num(s.gold, 0, 1e12, 0));
  n.maxStage = Math.round(num(s.maxStage, 1, 9999, 1)); n.stage = Math.round(num(s.stage, 1, n.maxStage, 1));
  n.kills = Math.round(num(s.kills, 0, 1e9, 0)); n.deaths = Math.round(num(s.deaths, 0, 1e9, 0));
  n.auto = !!s.auto; n.autoSell = Math.round(num(s.autoSell, -1, 1, -1)); n.speed = Math.round(num(s.speed, 1, 3, 1)); n.g3 = s.g3 === 0 && s.g3v === 2 ? 0 : 1; n.g3v = 2; n.df = Math.round(num(s.df, -1, 1, 0)); n.ask = s.ask ? 1 : 0; n.sm = cleanSm(s.sm); n.seen = !!s.seen; n.gfx = Math.round(num(s.gfx, 0, 2, 1)); n.ord = validOrder(s.ord) || null; n.rk = Math.max(Math.round(num(s.rk, 0, RANKS.length - 1, 0)), s.rk == null ? rankReq(n.maxStage) : 0);
  n.ng = Math.max(0, Math.min(99, Math.round(+s.ng) || 0));
  n.look = s.look && typeof s.look === 'object' ? { s: Math.max(0, Math.min(3, Math.round(+s.look.s) || 0)), h: Math.max(0, Math.min(5, Math.round(+s.look.h) || 0)), b: s.look.b ? 1 : 0 } : { s: 0, h: 0, b: 0 };
  n.snd = { sfx: !(s.snd && s.snd.sfx === false), music: !(s.snd && s.snd.music === false), vol: Math.max(.1, Math.min(1, +(s.snd && s.snd.vol) || 1)) };
  n.equip = {}; for (const sl of SLOTS) { const it = s.equip && cleanItem(s.equip[sl], sl); if (it) n.equip[sl] = it; }
  n.bag = (Array.isArray(s.bag) ? s.bag : []).slice(0, MAXBAG).map(i => cleanItem(i)).filter(Boolean);
  n.skills = {}; let sp = 0;
  for (const id in (s.skills || {})) if (SKILL[id]) { const r = Math.round(num(s.skills[id], 0, SKILL[id].max, 0)); if (r) { n.skills[id] = r; sp += r; } }
  if (sp > n.lv - 1) n.skills = {};
  const cnt = (src, valid, mx) => { const o = {}; for (const k in (src || {})) if (valid(k)) { const v = Math.round(num(src[k], 0, mx, 0)); if (v) o[k] = v; } return o; };
  if (!s.slotUp) migrateUp(s);
  n.slotUp = cnt(s.slotUp, k => SLOTS.includes(k), MAXUP);
  n.camp = cnt(s.camp, k => BLD[k], CAMP_MAX);
  n.codex = cnt(s.codex, k => BASE[k], 31);
  n.bestiary = cnt(s.bestiary, k => /^(b\d+|[a-z]+)$/.test(k), 1e9);
  n.sets = cnt(s.sets, k => /^[a-z]+:[a-z]+$/.test(k), 1);
  n.st = cnt(s.st, k => /^[a-zA-Z]+$/.test(k), 1e12);
  n.ach = cnt(s.ach, k => ACH_BY[k], 1);
  n.x = EXT.cleanX(s.x);
  return n;
}
function decodeSave(text) {
  text = (text || '').trim().replace(/\s+/g, '');
  if (!text.startsWith('ZS1.')) throw new Error('Неправильний код: має починатися з «ZS1.».');
  let obj; try { obj = JSON.parse(decodeURIComponent(escape(atob(text.slice(4))))); } catch (e) { throw new Error('Код пошкоджено або скопійовано не повністю.'); }
  return normalizeSave(obj);
}
function applyImport(text) {
  let n; try { n = decodeSave(text); } catch (e) { alert(e.message); return; }
  const info = 'Рівень героя ' + n.lv + ', пройдено рівнів: ' + (n.maxStage - 1) + ', золото ' + fmt(n.gold) + '.\n\nЗамінити поточний прогрес цим збереженням? Поточний прогрес буде збережено як резервну копію.';
  if (!confirm(info)) return;
  try { const cur = localStorage.getItem(SAVE_KEY); if (cur) localStorage.setItem(BACKUP_KEY, cur); localStorage.setItem(SAVE_KEY, JSON.stringify(n)); } catch (e) { alert('Не вдалося записати збереження.'); return; }
  P = n; window.removeEventListener('beforeunload', save); location.reload();
}
function downloadSave() {
  const blob = new Blob([encodeSave()], { type: 'text/plain' }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'zolotyi-stil-' + new Date().toISOString().slice(0, 10) + '.txt';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
let installEv = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; });
window.addEventListener('appinstalled', () => { installEv = null; });

/* ---------- навички ---------- */
function skillRank(id) { return (P.skills && P.skills[id]) | 0; }
function skillMods() {
  const m = {};
  for (const id in SKILL) { const r = skillRank(id), s = SKILL[id]; if (r && s.m) for (const k in s.m) m[k] = (m[k] || 0) + s.m[k] * r; }
  for (const b of BUILDINGS) { const r = campLv(b.id); if (r) for (const k in b.m) m[k] = (m[k] || 0) + b.m[k] * r; }
  for (let i = 0; i < wonders(); i++) { m.atkPct = (m.atkPct || 0) + .02; m.hpPct = (m.hpPct || 0) + .02; const q = WONDERS[i].m; for (const k in q) m[k] = (m[k] || 0) + q[k]; }
  const nf = P.x && P.x.fb | 0; if (nf) m.hpPct = (m.hpPct || 0) + .01 * nf;
  const na = achCount(); if (na) { m.atkPct = (m.atkPct || 0) + .005 * na; m.hpPct = (m.hpPct || 0) + .005 * na; }
  return m;
}
/* майстерність вмінь: очки дає саме бій (застосування, відбиті удари, хвилі герцю) */
const cleanSm = s => { const o = {}; if (s && typeof s === 'object') for (const id of COMBAT_IDS) { const v = Math.max(0, Math.min(3, Math.round(+s[id]) || 0)); if (v) o[id] = v; } return o; };
const sm = id => (P.sm && P.sm[id]) | 0;
const smXp = () => (P.st.sk | 0) + 2 * (P.st.parry | 0) + (P.st.waves | 0);
const smNeed = n => Math.ceil(3.3 * n * n), smMax = COMBAT_IDS.length * 3;
const smPts = () => Math.min(smMax, Math.floor(Math.sqrt(smXp() / 3.3) + 1e-9));
const smSpent = () => COMBAT_IDS.reduce((a, id) => a + sm(id), 0);
const smFree = () => Math.max(0, smPts() - smSpent());
let smSeen = -1;
function smNote() {   // нове очко майстерності
  const n = smPts(); if (smSeen >= 0 && n > smSeen) { updateSp(); if (!(R && R.auto)) { toast('Майстерність бою росте: <b>+1 очко вмінь</b>', 'big'); EXT.hint('mastery'); } } smSeen = n;
}
const wonders = () => Math.max(0, Math.min(WONDERS.length, P.st.wd | 0));
const wonderOpen = () => campTotal() >= 40;
/* слава: що довше перемагаєш поспіль на нових рівнях, то сильніші вороги й більша нагорода */
const gloryN = () => Math.min(20, P.st.ws | 0);
function gloryDf(d) { const k = gloryN(); return k ? Object.assign({}, d, { hp: d.hp * (1 + .03 * k), atk: d.atk * (1 + .02 * k), pay: d.pay * (1 + .02 * k) }) : d; }
function glory(r, won) { if (r.hard || r.arena || r.n < P.maxStage) return; P.st.ws = won ? Math.min(20, (P.st.ws | 0) + 1) : Math.floor((P.st.ws | 0) / 2); }
const campLv = id => (P.camp && P.camp[id]) | 0;
const achCount = () => P.ach ? Object.keys(P.ach).length : 0;
const spentPts = () => Object.keys(P.skills || {}).reduce((a, k) => a + (SKILL[k] ? P.skills[k] : 0), 0);
const freePts = () => Math.max(0, P.lv - 1 - spentPts());
const BASE_PTS = SKILL_TREE.reduce((a, b) => a + b.skills.reduce((x, s) => x + (s.all ? 0 : s.max), 0), 0);   // усі звичайні навички
const basePts = () => spentPts() - skillRank('might');
const skillLocked = (s, b) => s.all ? basePts() < BASE_PTS : branchPts(b) < s.tier * TIER_PTS;
const branchPts = b => b.skills.reduce((a, s) => a + skillRank(s.id), 0);
function migrateUp(p) { if (p && !p.slotUp) { p.slotUp = {}; for (const sl of SLOTS) { const it = p.equip && p.equip[sl]; if (it && it.up) p.slotUp[sl] = Math.min(MAXUP, it.up | 0); } } if (p) { for (const sl of SLOTS) { const it = p.equip && p.equip[sl]; if (it) delete it.up; } (p.bag || []).forEach(i => delete i.up); } return p; }
function hardenSave(p) {
  if (!p || typeof p !== 'object') return p;
  p.q3 = Math.max(0, Math.min(3, Math.round(+p.q3) || 0)); p.q3s = p.q3s ? 1 : 0;
  if (p.g3v !== 2) { p.g3 = 1; p.g3v = 2; }   // збереження до v102 не мали g3, тож 3D у давніх гравців не вмикалося
  p.rk = Math.max(0, Math.min(RANKS.length - 1, Math.round(+p.rk) || 0)); if (p.maxStage != null && !(p.rk > 0) && +p.maxStage > 1) p.rk = Math.max(p.rk, Math.min(rankReq(Math.max(1, +p.maxStage | 0)), RANKS.length - 1));
  p.sm = cleanSm(p.sm);
  p.ng = Math.max(0, Math.min(99, Math.round(+p.ng) || 0)); p.df = Math.max(-1, Math.min(1, Math.round(+p.df) || 0)); p.ask = p.ask ? 1 : 0;
  if (p.snd && typeof p.snd === 'object') p.snd.vol = Math.max(.1, Math.min(1, +p.snd.vol || 1));
  if (p.look && typeof p.look === 'object') p.look = { s: Math.max(0, Math.min(3, Math.round(+p.look.s) || 0)), h: Math.max(0, Math.min(5, Math.round(+p.look.h) || 0)), b: p.look.b ? 1 : 0 }; else delete p.look;
  const okIt = it => it && typeof it === 'object' && BASE[it.base];
  if (p.equip && typeof p.equip === 'object') for (const k of Object.keys(p.equip)) if (!okIt(p.equip[k])) delete p.equip[k];
  if (Array.isArray(p.bag)) p.bag = p.bag.filter(okIt);
  return p;
}
function load() { try { const s = localStorage.getItem(SAVE_KEY); return s ? hardenSave(migrateUp(JSON.parse(s))) : null; } catch (e) { return null; } }
let P = load() || newGame(); EXT.registerPerks(); EXT.ensure();
P.skills = P.skills || {};
for (const k in P.skills) if (!SKILL[k]) delete P.skills[k];
P.snd = P.snd || { sfx: true, music: true };
for (const k of ['camp', 'codex', 'bestiary', 'st', 'ach', 'sets']) if (!P[k] || typeof P[k] !== 'object') P[k] = {};
for (const it of Object.values(P.equip).concat(P.bag)) if (it && BASE[it.base]) { P.codex[it.base] = (P.codex[it.base] || 0) | (1 << it.rar); if (it.set) P.sets[it.set + ':' + BASE[it.base].slot] = 1; }
const snd = (n, a) => SND.play(n, a);
function applySnd() { SND.vol(P.snd.vol || 1); SND.set(P.snd.sfx, P.snd.music); $('btnSnd').classList.toggle('off', !P.snd.sfx && !P.snd.music); }
function save() { try { EXT.tick(); localStorage.setItem(SAVE_KEY, JSON.stringify(P)); } catch (e) { } }

/* ---------- досягнення ---------- */
const setPiecesFound = () => Object.keys(P.sets).length;
const maxSetEq = () => Math.max(0, ...Object.values(setCounts(P.equip)));
const campTotal = () => BUILDINGS.reduce((a, b) => a + campLv(b.id), 0);
const BEST_ENEMIES = Object.keys(ENEMIES).filter(id => STAGES.some(s => id in s.pool));
const BEST_TOTAL = BEST_ENEMIES.length + STAGES.length;
const REWARD = [0, 80, 250, 800, 2500];
const ACH = [];
(function () {
  const A = (id, n, d, goal, get, tier) => ACH.push({ id, n, d, goal, get, tier });
  A('kill1', 'Мисливець', 'Переможи 100 ворогів', 100, () => P.kills, 1); A('kill2', 'Гроза вовків', 'Переможи 1 000 ворогів', 1000, () => P.kills, 2);
  A('kill3', 'Месник Русі', 'Переможи 6 000 ворогів', 6000, () => P.kills, 3); A('kill4', 'Легенда степу', 'Переможи 25 000 ворогів', 25000, () => P.kills, 4);
  A('boss1', 'Перший бій із володарем', 'Переможи 1 боса', 1, () => P.st.bosses | 0, 1); A('boss2', 'Ловець чудовиськ', 'Переможи 8 босів', 8, () => P.st.bosses | 0, 2);
  A('boss3', 'Погибель Змія', 'Переможи 30 босів', 30, () => P.st.bosses | 0, 3); A('boss4', 'Той, кого бояться боси', 'Переможи 100 босів', 100, () => P.st.bosses | 0, 4);
  A('stg1', 'У дорогу', 'Пройди 3 рівні', 3, () => P.maxStage - 1, 1); A('stg2', 'Дійшов до Києва', 'Пройди ' + NS + ' рівнів', NS, () => P.maxStage - 1, 2);
  A('stg3', 'Друге коло', 'Пройди 150 рівнів', 150, () => P.maxStage - 1, 3); A('stg4', 'Незламний', 'Пройди 250 рівнів', 250, () => P.maxStage - 1, 4);
  A('ng1', 'Нове коло', 'Почни Нову гру+', 1, () => P.ng | 0, 3); A('ng2', 'Вічний князь', 'Пройди третє коло', 2, () => P.ng | 0, 4);
  A('stq1', 'Чверть шляху', 'Пройди 25 рівнів', 25, () => P.maxStage - 1, 1); A('stq2', 'Півшляху до Києва', 'Пройди 50 рівнів', 50, () => P.maxStage - 1, 2); A('stq3', 'Три чверті', 'Пройди 75 рівнів', 75, () => P.maxStage - 1, 3);
  A('bs1', 'Звіролов', 'Переможи 25 босів', 25, () => P.st.bosses | 0, 1); A('bs2', 'Гроза ватажків', 'Переможи 60 босів', 60, () => P.st.bosses | 0, 2); A('bs3', 'Легенда боїв', 'Переможи 120 босів', 120, () => P.st.bosses | 0, 3);
  A('en1', 'Книжник', 'Відкрий 10 довідок енциклопедії', 10, () => ENCY.filter(e => P.maxStage > e.at).length, 1); A('en2', 'Літописець', 'Відкрий усі довідки енциклопедії', ENCY.length, () => ENCY.filter(e => P.maxStage > e.at).length, 3);
  A('lv1', 'Дружинник', 'Досягни 10 рівня героя', 10, () => P.lv, 1); A('lv2', 'Воєвода', 'Досягни 25 рівня', 25, () => P.lv, 2);
  A('lv3', 'Витязь', 'Досягни 40 рівня', 40, () => P.lv, 3); A('lv4', 'Богатир', 'Досягни 60 рівня', 60, () => P.lv, 4);
  A('ch1', 'Шукач скринь', 'Відкрий 25 скринь', 25, () => P.st.chests | 0, 1); A('ch2', 'Скарбошукач', 'Відкрий 120 скринь', 120, () => P.st.chests | 0, 2); A('ch3', 'Володар скарбниць', 'Відкрий 500 скринь', 500, () => P.st.chests | 0, 3);
  A('g1', 'Перша скарбниця', 'Зароби 5 000 золота', 5000, () => P.st.gold || 0, 1); A('g2', 'Багатій', 'Зароби 100 000 золота', 1e5, () => P.st.gold || 0, 2); A('g3', 'Золотий стіл', 'Зароби 2 000 000 золота', 2e6, () => P.st.gold || 0, 4);
  A('it1', 'Збирач', 'Знайди 40 предметів', 40, () => P.st.items | 0, 1); A('it2', 'Скарбник', 'Знайди 400 предметів', 400, () => P.st.items | 0, 2); A('it3', 'Гори добра', 'Знайди 1 500 предметів', 1500, () => P.st.items | 0, 3);
  A('lg1', 'Легендарна знахідка', 'Знайди легендарний предмет', 1, () => P.st.legend | 0, 2); A('lg2', 'Улюбленець долі', 'Знайди 8 легендарних предметів', 8, () => P.st.legend | 0, 4);
  A('fg1', 'Коваль', 'Прокачай слоти в кузні 30 разів', 30, () => P.st.forges | 0, 1); A('fg2', 'Майстер горна', 'Прокачай слот до +10', 10, () => P.st.maxUp | 0, 3);
  A('set1', 'Перші обладунки', 'Одягни 2 предмети одного комплекту', 2, maxSetEq, 1); A('set2', 'Чотири з шести', 'Одягни 4 предмети одного комплекту', 4, maxSetEq, 2);
  A('set3', 'Повний комплект', 'Одягни весь комплект (6 предметів)', 6, maxSetEq, 3); A('set4', 'Колекціонер комплектів', 'Знайди всі предмети всіх комплектів', SETS.length * 6, setPiecesFound, 4);
  A('cmp1', 'Хутір', 'Збудуй 6 рівнів табору', 6, campTotal, 1); A('cmp2', 'Городище', 'Збудуй 20 рівнів табору', 20, campTotal, 2);
  A('cmp3', 'Стольний град', 'Збудуй 40 рівнів табору', 40, campTotal, 3); A('cmp4', 'Досконалий град', 'Розвинь усе до максимуму', BUILDINGS.length * CAMP_MAX, campTotal, 4);
  A('dth1', 'Падіння', 'Загинь 5 разів', 5, () => P.deaths, 1); A('dth2', 'Непохитний', 'Загинь 30 разів і не здайся', 30, () => P.deaths, 2);
  A('sk1', 'Учень', 'Вклади 10 очок у навички', 10, spentPts, 1); A('sk2', 'Майстер навичок', 'Вклади 30 очок у навички', 30, spentPts, 3);
  A('bst1', 'Знавець звіринцю', 'Зустрінь усіх ворогів і босів', BEST_TOTAL, () => Object.keys(P.bestiary).filter(k => /^b\d+$/.test(k) || BEST_ENEMIES.includes(k)).length, 3);
  A('cdx1', 'Збирач скарбів', 'Знайди 20 різних видів предметів', 20, () => Object.keys(P.codex).length, 2); A('cdx2', 'Повна збірка', 'Знайди всі види предметів', BASES.length, () => Object.keys(P.codex).length, 4);
  A('prk1', 'Мудрий вибір', 'Обери 30 підсилень у дорозі', 30, () => P.st.perks | 0, 1); A('prk2', 'Сотня рішень', 'Обери 150 підсилень', 150, () => P.st.perks | 0, 3);
  A('rk1', 'Ратник', 'Досягни чину Ратника', 2, () => P.rk | 0, 1); A('rk2', 'Дружинник', 'Досягни чину Дружинника', 5, () => P.rk | 0, 2);
  A('rk3', 'Боярин', 'Досягни чину Боярина', 7, () => P.rk | 0, 3); A('rk4', 'Князь Київський', 'Досягни чину Князя', 9, () => P.rk | 0, 4);
  A('tr1', 'Випробувач', 'Пройди 5 Випробувань', 5, () => P.st.trials | 0, 1); A('tr2', 'Загартований', 'Пройди 20 Випробувань', 20, () => P.st.trials | 0, 3); A('tr3', 'Незборимий', 'Пройди 40 Випробувань', 40, () => P.st.trials | 0, 4);
  A('ar1', 'Полянин', 'Відбий 10 хвиль у герці', 10, () => P.x && P.x.ar | 0, 2); A('ar2', 'Оборонець степу', 'Відбий 16 хвиль у герці', 16, () => P.x && P.x.ar | 0, 3); A('ar3', 'Один у полі воїн', 'Відбий 25 хвиль у герці', 25, () => P.x && P.x.ar | 0, 4);
  A('hu1', 'Мисливець за здобиччю', 'Набери 30 очок за одне полювання', 30, () => P.x && P.x.hb | 0, 1); A('hu2', 'Око сокола', 'Набери 60 очок за одне полювання', 60, () => P.x && P.x.hb | 0, 3);
  A('wd1', 'Будівничий Києва', 'Зведи першу славетну споруду', 1, () => wonders(), 2); A('wd2', 'Мати міст руських', 'Зведи всі славетні споруди Києва', WONDERS.length, () => wonders(), 4);
  A('gl1', 'Слава попереду', 'Пройди 10 нових рівнів поспіль без поразки', 10, () => P.st.ws | 0, 2); A('gl2', 'Непереможний', 'Пройди 20 нових рівнів поспіль без поразки', 20, () => P.st.ws | 0, 4);
  A('fb1', 'Битий жак', 'Переможи 4 суперників у кулачному бою', 4, () => P.x && P.x.fb | 0, 2); A('fb2', 'Перший кулак Києва', 'Переможи всіх 12 суперників', 12, () => P.x && P.x.fb | 0, 5); A('fb3', 'Не зачепиш', 'Виграй кулачний бій без жодного пропущеного удару', 1, () => P.st.fc | 0, 3);
  A('tr1', 'Триборець', 'Здолай княже триборство 5 разів', 5, () => P.st.tri | 0, 3);
  A('sg1', 'Захисник стіни', 'Відбий 6 хвиль облоги за один раз', 6, () => P.x && P.x.sg | 0, 2); A('sg2', 'Щит Києва', 'Відбий 15 хвиль облоги за один раз', 15, () => P.x && P.x.sg | 0, 4);
  A('rc1', 'Швидкий гонець', 'Проскач 500 м за одні перегони', 500, () => P.x && P.x.rr | 0, 2); A('rc2', 'Вітер степу', 'Проскач 1 500 м за одні перегони', 1500, () => P.x && P.x.rr | 0, 4);
  A('pr1', 'Міцний щит', 'Відбий щитом 10 важких ударів', 10, () => P.st.parry | 0, 1); A('pr2', 'Стіна', 'Відбий щитом 60 важких ударів', 60, () => P.st.parry | 0, 2); A('pr3', 'Незрушний', 'Відбий щитом 250 важких ударів', 250, () => P.st.parry | 0, 4);
  A('ac1', 'Гаряча кров', 'Застосуй 100 вмінь у бою', 100, () => P.st.sk | 0, 1); A('ac2', 'Майстер бою', 'Застосуй 1 000 вмінь у бою', 1000, () => P.st.sk | 0, 3);
  A('ev1', 'Людина дороги', 'Розв\'яжи 15 подій у дорозі', 15, () => P.st.events | 0, 1); A('ev2', 'Мудрий мандрівник', 'Розв\'яжи 80 подій', 80, () => P.st.events | 0, 2);
  A('ev3', 'Літописець подій', 'Розв\'яжи 300 подій', 300, () => P.st.events | 0, 3);
})();
const ACH_BY = {}; ACH.forEach(a => ACH_BY[a.id] = a);
function checkAch() {
  let got = 0;
  for (const a of ACH) if (!P.ach[a.id] && a.get() >= a.goal) {
    P.ach[a.id] = 1; got++; const r = REWARD[a.tier]; P.gold += r;
    toast('🏆 <b>' + a.n + '</b> <span class="dim">+' + fmt(r) + ' золота</span>', 'big');
  }
  if (got) { snd('perk'); if (R) refreshStats(true); save(); if (ui.panel === 'journal') showJournal(); }
}

/* ---------- характеристики ---------- */
function setCounts(equip) { const c = {}; for (const s of SLOTS) { const it = equip[s]; if (it && it.set && SETBY[it.set]) c[it.set] = (c[it.set] || 0) + 1; } return c; }
function setMods(equip) { const m = {}, c = setCounts(equip); for (const id in c) for (const t of [2, 4, 6]) if (c[id] >= t) for (const k in SETBY[id].bonus[t].m) m[k] = (m[k] || 0) + SETBY[id].bonus[t].m[k]; return m; }
function rankMods(r) {
  r = Math.max(0, Math.min(RANKS.length - 1, r | 0));
  return { atkPct: .04 * r, defPct: .04 * r, hpPct: .05 * r, crit: r >= 3 ? .01 * (r - 2) : 0, goldPct: r >= 5 ? .03 * (r - 4) : 0, dmgRed: r >= 7 ? .01 * (r - 6) : 0 };
}
function rankBonusTxt(r) {
  const b = rankMods(r), o = [];
  if (b.hpPct) o.push('здоров\'я +' + Math.round(b.hpPct * 100) + '%'); if (b.atkPct) o.push('атака +' + Math.round(b.atkPct * 100) + '%'); if (b.defPct) o.push('захист +' + Math.round(b.defPct * 100) + '%');
  if (b.crit) o.push('крит +' + Math.round(b.crit * 100) + '%'); if (b.goldPct) o.push('золото +' + Math.round(b.goldPct * 100) + '%'); if (b.dmgRed) o.push('менше шкоди −' + Math.round(b.dmgRed * 100) + '%');
  return o.length ? o.join(', ') : 'без бонусів';
}
function calcStats(equip, m) {
  m = Object.assign({}, m || {}); { const rb = rankMods(P.rk); for (const k in rb) m[k] = (m[k] || 0) + rb[k]; } const sm = skillMods(); for (const k in sm) m[k] = (m[k] || 0) + sm[k];
  const sb = setMods(equip); for (const k in sb) m[k] = (m[k] || 0) + sb[k];
  const lv = P.lv;
  const f = { atk: 4 + 1.5 * lv, def: 1 + .8 * lv, hp: 60 + 14 * lv, regen: 0 };
  const pct = { atkPct: 0, defPct: 0, hpPct: 0, spd: 0, crit: .05, critDmg: 1.5, luck: 0, lifesteal: 0, dodge: 0, thorns: 0, goldPct: 0, xpPct: 0, move: 0, dmgRed: 0, drop: 0 };
  const fxs = {};
  let cd = 1.0, reach = 16;
  const wb = equip.weapon ? BASE[equip.weapon.base] : null, twoH = !!(wb && wb.hands === 2), ranged = !!(wb && wb.ranged);
  const dual = !!(equip.shield && BASE[equip.shield.base].off && wb && !twoH);
  for (const s of SLOTS) {
    if (s === 'shield' && twoH) continue;
    const it = equip[s]; if (!it) continue;
    const e = eff(it);
    f.atk += e.atk || 0; f.def += e.def || 0; f.hp += e.hp || 0; f.regen += e.regen || 0;
    for (const k in pct) if (e[k]) pct[k] += e[k];
    if (it.fx) fxs[it.fx.k] = (fxs[it.fx.k] || 0) + it.fx.v;
    if (s === 'weapon') { cd = BASE[it.base].cd; reach = BASE[it.base].reach; }
  }
  const atk = f.atk * (1 + pct.atkPct + (m.atkPct || 0)) * (1 + EXT.mastBonus(EXT.typeOf(wb)));
  const def = f.def * (1 + pct.defPct + (m.defPct || 0));
  const hp = f.hp * (1 + pct.hpPct + (m.hpPct || 0));
  const spd = pct.spd + (m.spd || 0) + (dual ? .08 : 0);
  return {
    atk, def, hp, cd: cd / (1 + spd), aps: (1 + spd) / cd, spd, reach,
    crit: Math.min(.85, pct.crit + (m.crit || 0)), critDmg: pct.critDmg + (m.critDmg || 0),
    luck: pct.luck + (m.luck || 0), lifesteal: pct.lifesteal + (m.lifesteal || 0),
    wtype: EXT.typeOf(wb), regen: f.regen + (m.regenPct || 0) * hp, move: 52 * (1 + (m.move || 0) + pct.move), fx: fxs, ranged, twoH, dual,
    goldPct: pct.goldPct + (m.goldPct || 0), xpPct: pct.xpPct + (m.xp || 0), thorns: pct.thorns + (m.thorns || 0), dodge: Math.min(.5, pct.dodge + (m.dodge || 0)), dmgRed: Math.min(.5, (m.dmgRed || 0) + pct.dmgRed), dropMul: 1 + (m.drop || 0) + pct.drop
  };
}
function rating(equip) {
  const s = calcStats(equip, {});
  const dps = s.atk * (1 + s.crit * (s.critDmg - 1)) * s.aps * (s.dual ? 1.45 : 1) * (s.ranged ? 1.12 : 1) * (1 + .18 * (s.fx.burn || 0) + .3 * s.crit * (s.fx.thunder || 0));
  const ehp = s.hp * (1 + s.def / defK(dn(P.stage) + ngAdd())) * (1 + s.lifesteal * 4);
  const nfx = Object.keys(s.fx).length;
  return Math.sqrt(dps * ehp) * (1 + .12 * (s.goldPct + s.xpPct + (s.dropMul - 1) + s.luck * .5) + .04 * nfx + .3 * (s.dodge + (s.fx.block || 0)));
}
function gearGain() {   // на скільки сильнішим зробить героя найкраще з торби
  const cfg = bestConfig(), a = rating(P.equip), b = rating(cfg); return a > 0 ? b / a - 1 : b > 0 ? 1 : 0;
}
function gearDot(on) { const b = $('gearBadge'); if (b) b.style.display = on ? 'block' : 'none'; }
function betterThanEquipped(it) {
  const s = slotOf(it), cur = P.equip[s];
  if (!cur) return true;
  return rating(Object.assign({}, P.equip, { [s]: it })) > rating(P.equip) * 1.004;
}
// найкраща конфігурація спорядження з урахуванням комплектів
function bestConfig() {
  const cand = {}; for (const s of SLOTS) cand[s] = [P.equip[s]].concat(P.bag.filter(it => slotOf(it) === s)).filter(Boolean);
  const climb = start => {
    const cur = Object.assign({}, start); let cr = rating(cur), guard = 0, again = true;
    while (again && guard++ < 12) {
      again = false;
      for (const s of SLOTS) for (const it of cand[s]) { if (it === cur[s]) continue; const t = Object.assign({}, cur, { [s]: it }), r = rating(t); if (r > cr * 1.0005) { cur[s] = it; cr = r; again = true; } }
    }
    return [cur, cr];
  };
  let [best, br] = climb(P.equip);
  for (const set of SETS) {
    const st = Object.assign({}, P.equip); let n = 0;
    for (const s of SLOTS) { const pcs = cand[s].filter(it => it.set === set.id); if (pcs.length) { pcs.sort((a, b) => rating(Object.assign({}, st, { [s]: b })) - rating(Object.assign({}, st, { [s]: a }))); st[s] = pcs[0]; n++; } }
    if (n < 2) continue;
    const [c, r] = climb(st); if (r > br * 1.002) { best = c; br = r; }
    // той самий набір, але без шансу втратити предмети комплекту
    const lock = Object.assign({}, st); let cr = rating(lock);
    for (const s of SLOTS) for (const it of cand[s]) { if (lock[s] && lock[s].set === set.id) continue; if (it.set === set.id) continue; const r2 = rating(Object.assign({}, lock, { [s]: it })); if (r2 > cr) { lock[s] = it; cr = r2; } }
    if (cr > br * 1.002) { best = lock; br = cr; }
  }
  return best;
}
function autoEquipBest() {
  const cfg = bestConfig(); let changed = false;
  for (const s of SLOTS) if (cfg[s] && cfg[s] !== P.equip[s]) { equipItem(cfg[s].uid, true); changed = true; }
  return changed;
}
function setSummary() {
  const c = setCounts(P.equip), out = [];
  for (const id in c) if (c[id] >= 2) out.push(SETBY[id].n + ' ' + c[id] + '/6');
  return out.join(', ');
}

/* ---------- бій ---------- */
let R = null;                         // поточний забіг
const ui = { modal: false, inv: false, panel: null, sel: null, speed: 1 };
let looks = null;
const SKINS = ['#e3b48e', '#f0c8a8', '#c99a68', '#8a5a3a'], HAIRS = ['#6b4423', '#2a1a10', '#c9a43c', '#a8402a', '#d8d8d0', '#3a3a44'];
function heroLook() {
  const e = P.equip, pl = P.look || {}, L = { skin: SKINS[pl.s | 0] || SKINS[0], hair: HAIRS[pl.h | 0] || HAIRS[0], acc: {} }; if (pl.b) L.beard = 1;
  const acc = it => it && it.rar >= 2 ? SPR.RAR_COL[it.rar] : null;
  if (e.body) { L.body = BASE[e.body.base].look.style; L.acc.body = acc(e.body); if (e.body.tint) L.bodyMain = TINTS[e.body.tint]; } else L.body = 'shirt';
  if (e.helm) { L.helm = BASE[e.helm.base].look.style; L.acc.helm = acc(e.helm); }
  if (e.boots) L.boots = BASE[e.boots.base].look.style; else L.boots = 'lapti';
  if (e.weapon) { const b = BASE[e.weapon.base]; L.wType = b.look.type; L.wTier = b.tier; L.acc.weapon = acc(e.weapon); if (b.hands === 2 && !b.ranged) L.twoH = 1; }
  const wb_ = e.weapon && BASE[e.weapon.base];
  if (e.shield && !(wb_ && wb_.hands === 2)) { const sb = BASE[e.shield.base]; if (sb.off) { L.off = { type: sb.look.type, tier: sb.tier }; L.acc.off = acc(e.shield); } else { L.shield = sb.look.style; L.acc.shield = acc(e.shield); } }
  if (e.amulet) { L.amulet = BASE[e.amulet.base].tier; L.acc.amulet = acc(e.amulet); }
  const rk = P.rk | 0; if (rk >= 3) L.cloak = rk >= 9 ? '#a82a30' : rk >= 7 ? '#2f4a8a' : rk >= 5 ? '#3f6a3a' : '#6a5a46';
  return L;
}
function perkMods(list) {
  const m = {}, flags = {};
  for (const id of list) { const p = PERKS.find(x => x.id === id); if (!p) continue; if (p.m) for (const k in p.m) m[k] = (m[k] || 0) + p.m[k]; if (p.flag) flags[p.flag] = (flags[p.flag] || 0) + 1; }
  return { m, flags };
}
/* друге зусилля: після двох поразок поспіль на одному рівні герой отримує запал, щоб ніхто не застряг */
const grit = n => P.st && P.st.failN === n ? Math.min(.4, .1 * Math.max(0, (P.st.failC | 0) - 1)) : 0;
function refreshStats(keepRatio) {
  const pm = perkMods(R.perks); R.flagsOn = pm.flags;
  { const g = R.hard ? 0 : grit(R.n); if (g) { pm.m.atkPct = (pm.m.atkPct || 0) + g; pm.m.hpPct = (pm.m.hpPct || 0) + g; } }
  if (skillRank('phoenix')) R.flagsOn.revive = (R.flagsOn.revive || 0) + 1;
  const old = R.stats ? R.hero.max : null;
  R.stats = calcStats(P.equip, pm.m);
  R.hero.max = R.stats.hp;
  if (old) { if (keepRatio) R.hero.hp = clamp(R.hero.hp / old * R.hero.max, 1, R.hero.max); else R.hero.hp = Math.min(R.hero.max, R.hero.hp + Math.max(0, R.hero.max - old)); }
  looks = heroLook();
}

function buildLevel(n) {
  const def = stageDef(n), L = 2000 + 50 * ((n - 1) % 3) + Math.min(250, n * 8);
  const ev = [];
  ev.push({ t: 'perk', x: L * .27, prop: null });
  ev.push({ t: 'fork', x: L * .47 });
  ev.push({ t: 'perk', x: L * .68, prop: null });
  const props = PERK_EVENTS.slice().sort(() => Math.random() - .5);
  ev.filter(e => e.t === 'perk').forEach((e, i) => { e.ev = props[i]; });
  const chestX = [L * .16, L * .57, L * .83];
  chestX.forEach(x => ev.push({ t: 'chest', x: x + rnd(-30, 30), tier: wpick([[0, 70], [1, 25], [2, 5]]) }));
  let x = 200;
  while (x < L - 260) {
    if (!ev.some(e => e.t !== 'pack' && Math.abs(e.x - x) < 60)) ev.push({ t: 'pack', x, big: x > L * .6 });
    x += rnd(100, 150);
  }
  EXT.addEvents(ev, L, n);
  ev.push({ t: 'boss', x: L });
  ev.sort((a, b) => a.x - b.x);
  return { L, def, ev };
}

function startRun(n, opts) {
  opts = opts || {}; if (R && R.arena && !R.arena.paid) arenaPay(R);   // пішов із герцю: нагорода за пройдені хвилі лишається
  const lvl = buildLevel(n);
  R = {
    n, dn: dn(n) + ngAdd(), def: lvl.def, L: lvl.L, ev: lvl.ev, ei: 0,
    t: 0, state: 'run', hero: { x: 40, hp: 1, max: 1, cd: 0, atk: null, state: 'walk', open: 0, tx: 0 },
    en: [], drops: [], fx: [], perks: [], flagsOn: {}, mod: { enemy: 1, gold: 1, drop: 1, boost: 0 },
    streak: 0, streakT: 0, om: null, omen: null, kills: 0, gold: 0, xp: 0, loot: [], lvUps: 0, revived: false, stats: null, endT: 0, boostN: 0, auto: !!opts.auto, bossSpawned: false, bossDead: false, hpRegenT: 0, sk: { s: 0, b: 0, rage: 30, arm: 0, cry: 0 }, df: gloryDf(DIFF[P.df | 0] || DIFF[0])
  };
  if (opts.hard && n < P.maxStage) { R.hard = 1; R.omen = { id: 'trial', n: 'Випробування', d: 'вороги значно сильніші, нагорода більша' }; R.om = { ehp: 2.2, eatk: 1.6, enemy: 1.35, gold: 2.0, drop: 1.5, xp: 1.5, boost: 1 }; R.mod.enemy = 1.35; R.mod.gold = 2.0; R.mod.drop = 1.5; R.mod.boost = 1; }
  else if (n >= 3 && !opts.noOmen && Math.random() < .4) { R.omen = pick(OMENS); R.om = R.omen.m; R.mod.enemy = R.om.enemy || 1; R.mod.gold = R.om.gold || 1; R.mod.drop = R.om.drop || 1; R.mod.boost = R.om.boost || 0; }
  EXT.onRunStart(); refreshStats(); R.hero.hp = R.hero.max;
  updateHud(true);
  if (R.omen && !window.__TEST) { const r0 = R; setTimeout(() => { if (R === r0) toast('Прикмета дня — <b>' + r0.omen.n + '</b>: ' + r0.omen.d, 'big'); }, 400); }
}

/* складність обирає гравець: діє з наступного рівня */
const DIFF = { '-1': { n: 'Легка', hp: .85, atk: .72, pay: .85 }, 0: { n: 'Звичайна', hp: 1, atk: 1, pay: 1 }, 1: { n: 'Сувора', hp: 1.45, atk: 1.6, pay: 1.4 } };
const evOff = ev => ev.t === 'chest' ? 22 : ev.t === 'fork' ? 16 : 30;
const BOSS_TIP = { charge: 'Б\'є страшним ривком: зустрінь його щитом', quake: 'Стрясає землю: закрийся щитом вчасно', shell: 'Ховається за щитом: бий, коли захист упаде', thorns: 'Вкривається шипами: не бий у цей час сильно', summon: 'Кличе підмогу: бережи «Клич» для неї', drain: 'П\'є твої сили: здолай його швидко' };
const BOSS_MECH = { wolf: 'charge', boar: 'quake', bear: 'quake', dragon: 'charge', berserk: 'charge', archer: 'charge', bog: 'shell', varyag: 'shell', shieldman: 'shell', leshy: 'thorns', rusalka: 'thorns', polovets: 'summon', pecheneg: 'summon', rebel: 'summon', bandit: 'summon', tat: 'summon', shaman: 'drain', upyr: 'drain' };
const MECH_N = { charge: 'готує могутні удари', shell: 'ховається за щитовою стіною', summon: 'кличе підмогу', quake: 'б\'є об землю', thorns: 'вкривається шипами', drain: 'п\'є життя' };
const ramp = n0 => { const n = soft(n0); return (n > BAL.rampFrom ? 1 + BAL.ramp * Math.pow(n - BAL.rampFrom, BAL.rampPow) : 1) + (n > 24 ? BAL.late * Math.pow(n - 24, 1.5) : 0); };
function enemyStats(id, n, boss) {
  const E = ENEMIES[id] || {}, rp = ramp(n);
  const om = (R && R.om) || {}, df = (R && R.df) || DIFF[0];
  const hp = BAL.hp0 * (1 + BAL.hpg * (n - 1)) * rp * (E.hp || 1) * (boss ? 6 : 1) * (om.ehp || 1) * df.hp * (1 + BAL.ngHp * (P.ng | 0));
  const atk = BAL.atk0 * (1 + BAL.atkg * (n - 1)) * Math.sqrt(rp) * threat(n) * (E.atk || 1) * (boss ? 1.5 : 1) * (om.eatk || 1) * df.atk * (1 + BAL.ngAtk * (P.ng | 0));
  return { hp, atk };
}
function spawnEnemy(id, n, x, boss, bdef, elite) {
  const E = ENEMIES[id] || ENEMIES[bdef.e] || ENEMIES.wolf;
  const st = enemyStats(id in ENEMIES ? id : (bdef.e || 'wolf'), n, boss);
  const kind = boss ? bdef.kind : E.kind;
  const sc = boss ? (bdef.big || 1) : 1;
  const e = {
    id, kind, x, hp: st.hp, max: st.hp, atk: st.atk, cd: (E.cd || 1.2) * (boss ? 1.1 : 1), cdT: rnd(.2, .8), spd: (E.spd || 30) * (boss ? .8 : 1) * rnd(.92, 1.08),
    rng: (E.rng || 14) + (boss ? (sc - 1) * 8 : 0), boss: !!boss, sc, look: boss ? (bdef.look || E.look) : E.look, pal: boss && bdef.pal ? bdef.pal : (E.pal || kind),
    name: boss ? bdef.n : E.n, atkT: -1, dur: .42, hitDone: true, flash: 0, seed: Math.random() * 10, spacing: (kind === 'bear' ? 24 : kind === 'dragon' ? 40 : 15) * sc
  };
  for (const k of ['ranged', 'armor', 'heal', 'enrage', 'regen', 'poison', 'dodge']) if (E[k]) e[k] = E[k];
  if (elite) {
    for (const k of ['armor', 'dodge', 'regen', 'poison']) if (elite[k]) e[k] = Math.max(e[k] || 0, elite[k]); e.elite = elite; e.hp = e.max = e.hp * elite.hp; e.atk *= elite.atk; e.spd *= elite.spd || 1; e.cd *= elite.cd || 1; e.sc = e.sc * 1.15; e.name = elite.n + ' ' + e.name; e.vamp = elite.vamp || 0;
    e.spacing *= 1.15;
  }
  if (boss) { const mm = bdef.mech || BOSS_MECH[bdef.e] || BOSS_MECH[kind]; if (mm) { e.mech = mm; e.mW = 0; if (mm === 'drain') e.vamp = .3; } }
  e.hw = (e.sc - 1) * 14;
  if (kind === 'dragon') { e.rng = 46; e.spacing = 50; e.hw = 30; }
  if (e.ranged) e.rng = E.rng;
  R.en.push(e); return e;
}
function spawnPack(ev) {
  const n = R.dn, pool = Object.entries(R.def.pool);
  let cnt = ri(1, 3) + (ev.big ? 1 : 0);
  cnt = Math.max(1, Math.round(cnt * R.mod.enemy));
  const ech = Math.min(.2, .05 + n * .004);
  for (let i = 0; i < cnt; i++) spawnEnemy(wpick(pool), n, R.hero.x + 215 + i * 24, false, null, Math.random() < ech ? pick(ELITES) : null);
}

/* ---------- видобуток ---------- */
function rollRarity(luck, boost, minR) {
  const w = RARITY.map((r, i) => i < minR ? 0 : r.w * (1 + (luck * 1.2 + boost * .6) * i * 1.1));
  return wpick(w.map((x, i) => [i, x]));
}
function genItem(n, opt) {
  opt = opt || {};
  const rar = rollRarity(R ? R.stats.luck : 0, (opt.boost || 0) + (R ? R.mod.boost * .3 : 0), opt.min || 0);
  const lv0 = lvOfDn(n), act = ACTS[actIdx(lv0)].tier;
  const tier = Math.random() < .65 ? act : Math.max(1, act - 1);
  const slot = wpick([['weapon', 1.4], ['shield', 1], ['helm', 1], ['body', 1], ['boots', 1], ['amulet', .8]]);
  const bases = BASES.filter(b => b.slot === slot && b.tier === tier);
  const base = (bases.length ? pick(bases) : pick(BASES.filter(b => b.slot === slot)));
  const ilvl = Math.max(1, Math.round(n) + (Math.random() < .3 ? -1 : 0) + (rar >= 3 ? 1 : 0));
  let setId = null;
  if (rar >= 2 && !base.off && !base.ranged && Math.random() < [0, 0, .28, .4, .55][rar]) { const av = SETS.filter(s => s.act <= actIdx(lv0)); if (av.length) setId = pick(av).id; }
  return mkItem(base.id, rar, ilvl, setId);
}
function giveItem(it, x) {
  R.drops.push({ x, y: GY - 6, vy: -70, vx: rnd(-14, 14), it, t: 0, fly: false });
}
function noteItem(it) { P.codex[it.base] = (P.codex[it.base] || 0) | (1 << it.rar); P.st.items = (P.st.items || 0) + 1; if (it.rar === 4) P.st.legend = (P.st.legend || 0) + 1; if (it.set) P.sets[it.set + ':' + slotOf(it)] = 1; }
function pickupItem(it) {
  R.loot.push(it); snd('loot', it.rar); noteItem(it); EXT.qEv('loot'); if (it.rar >= 2) EXT.qEv('rare'); EXT.hint('item');
  const col = RARITY[it.rar].color;
  toast('<b style="color:' + col + '">' + it.name + '</b> <span class="dim">' + RARITY[it.rar].name + '</span>', it.rar >= 3 ? 'big' : '');
  if (P.autoSell >= it.rar) { P.gold += sellPrice(it); R.gold += sellPrice(it); return; }
  P.bag.push(it);
  if (P.auto && (betterThanEquipped(it) || it.set) && autoEquipBest()) return;
  if (!P.auto && !(R && R.auto) && betterThanEquipped(it)) gearDot(1);
  if (P.bag.length > MAXBAG) {
    let w = null, wr = 1e9;
    for (const b of P.bag) { const v = b.rar * 1000 + sellPrice(b); if (v < wr) { wr = v; w = b; } }
    P.bag.splice(P.bag.indexOf(w), 1); P.gold += sellPrice(w); R.gold += sellPrice(w);
    toast('Сумка повна: продано «' + w.name + '»', 'dim');
  }
}
function addGold(g, x) { const v = Math.round(g * (1 + R.stats.goldPct)); P.gold += v; R.gold += v; EXT.qEv('gold', v); P.st.gold = (P.st.gold || 0) + v; return v; }
function addXp(x) {
  const v = Math.round(x * .5 * (1 + R.stats.xpPct) * ((R.om && R.om.xp) || 1)); P.xp += v; R.xp += v;
  while (P.xp >= xpNeed(P.lv) && P.lv < MAXLV) {
    P.xp -= xpNeed(P.lv); P.lv++; R.lvUps++;
    const oldMax = R.hero.max; refreshStats(); R.hero.hp = Math.min(R.hero.max, R.hero.hp + R.hero.max * .35 + (R.hero.max - oldMax));
    fx(R.hero.x, GY - 40, 'text', 'Рівень ' + P.lv + '!', '#ffe27a'); ringFx(R.hero.x, GY - 20, '#ffe27a', 30);
    toast('Новий рівень героя: <b>' + P.lv + '</b> · +1 очко навички', 'big'); snd('level'); updateSp();
  }
}
function onKill(e) {
  if (e.dead) return; e.dead = true;
  R.kills++; P.kills++; snd('kill'); addRage(e.boss ? 0 : 7); R.streak++; R.streakT = 5; (R.corp = R.corp || []).push({ e, t: 0, rot: Math.random() < .5 ? 1 : .75 }); if (e.boss || e.elite) R.hs = Math.max(R.hs || 0, e.boss ? .16 : .08); if (e.boss) shake(2.4); EXT.mastKill(R.stats.wtype);
  EXT.qEv('kill'); if (e.kind && e.kind !== 'human') EXT.qEv('beast'); if (e.elite) EXT.qEv('elite'); if (e.boss) EXT.qEv('boss');
  const bk = e.boss ? 'b' + (e.bi != null ? e.bi : stIdx(R.n)) : e.id; P.bestiary[bk] = (P.bestiary[bk] || 0) + 1; if (e.boss) P.st.bosses = (P.st.bosses || 0) + 1;
  const n = R.dn;
  const g = (BAL.gold0 + 1.5 * n) * rnd(.8, 1.2) * (1 + .25 * (P.ng | 0)) * R.mod.gold * R.df.pay * (e.boss ? 10 : 1) * (e.elite ? (e.elite.gold || 3) : 1);
  const gv = addGold(g * (1 + (R.stats.fx.greed || 0)), e.x);
  if (R.stats.fx.vamp) { const hh = R.hero; hh.hp = Math.min(hh.max, hh.hp + hh.max * R.stats.fx.vamp); }
  addXp((BAL.xp0 + 1.2 * n) * R.df.pay * (ENEMIES[e.id] ? (ENEMIES[e.id].hp || 1) : 1.5) * (e.boss ? 8 : 1) * (e.elite ? 3 : 1));
  if (e.elite) { giveItem(genItem(n, { min: 1, boost: .8 }), e.x); if (Math.random() < .3) giveItem(genItem(n, { min: 1, boost: .5 }), e.x + 10); P.st.elites = (P.st.elites | 0) + 1; }
  fx(e.x, GY - 22 * e.sc, 'gold', '+' + gv, '#ffd84a'); snd('coin'); smokeFx(e.x, GY - 10, e.boss ? 10 : 4); if (e.boss) shake(3);
  for (let i = 0; i < 8; i++) R.fx.push({ k: 'p', x: e.x, y: GY - 8, vx: rnd(-40, 40), vy: rnd(-70, -10), c: e.kind === 'bog' ? '#6fb35a' : '#b02a2a', t: 0, life: .5 });
  if (e.boss) {
    const cnt = 3, bst = R.flagsOn.rarBoost && R.boostN < R.flagsOn.rarBoost;
    if (bst) R.boostN++;
    for (let i = 0; i < cnt; i++) giveItem(genItem(n, { min: i === 0 ? 1 : 0, boost: (bst ? 1 : 0) + 1 }), e.x + i * 8);
    R.bossDead = true; R.endT = 0; if (use3d() && !R.arena) R.kc = .85;
  } else if (Math.random() < .12 * (1 + R.stats.luck * .6) * R.mod.drop * R.df.pay * R.stats.dropMul * (R.comp && R.comp.k === 'dog' ? 1.12 : 1)) giveItem(genItem(n), e.x);
}
function openChest(ev) {
  snd('chest'); P.st.chests = (P.st.chests || 0) + 1; EXT.qEv('chest');
  const bst = R.flagsOn.rarBoost && R.boostN < R.flagsOn.rarBoost;
  if (bst) R.boostN++;
  const cnt = ri(1, 2) + (ev.tier === 2 ? 1 : 0);
  for (let i = 0; i < cnt; i++) giveItem(genItem(R.dn, { min: ev.tier > 1 ? 1 : 0, boost: (bst ? 1.2 : 0) + ev.tier * .9 }), ev.x + (i - .5) * 10);
  const gv = addGold((6 + 3 * R.dn) * (1 + ev.tier) * rnd(.8, 1.2) * R.mod.gold);
  fx(ev.x, GY - 30, 'gold', '+' + gv, '#ffd84a');
  for (let i = 0; i < 14; i++) R.fx.push({ k: 'p', x: ev.x, y: GY - 12, vx: rnd(-50, 50), vy: rnd(-110, -30), c: '#ffe27a', t: 0, life: .7 });
}

/* ---------- ефекти ---------- */
function fx(x, y, k, text, color) { R.fx.push({ k, x, y, text, c: color, t: 0, life: k === 'text' ? 1.3 : .9, vy: -22 }); }
function toast(html, cls) {
  if (R && R.auto) return;
  const d = document.createElement('div'); d.className = 'toast ' + (cls || ''); d.innerHTML = html;
  const box = $('toasts'); box.appendChild(d);
  while (box.children.length > 3) box.removeChild(box.firstChild);
  setTimeout(() => d.remove(), 3800);
}

/* ---------- крок симуляції ---------- */
function step(dt) {
  const r = R; if (!r) return;
  if (r.hs > 0) { r.hs -= dt; dt *= .1; }
  r.t += dt; if (r.hero.hurtT > 0) r.hero.hurtT -= dt; if (r.hero.blockT > 0) r.hero.blockT -= dt; if (r.hero.dodgeT > 0) r.hero.dodgeT -= dt;
  tickFx(dt);
  tickDrops(dt);
  if (r.state === 'victory' || r.state === 'dead') {
    r.endT += dt;
    if (r.endT > (r.state === 'victory' ? 1.3 : 1.0) && !r.shown) { r.shown = true; r.state === 'victory' ? showVictory() : showDefeat(); }
    return;
  }
  if (r.state !== 'run') return;
  const h = r.hero, S = r.stats;
  if (h.state === 'walk') { stepT -= dt; if (stepT <= 0) { stepT = .36; snd('step'); } }
  if (r.arena) { arenaTick(r, dt); if (r.state !== 'run') return; }
  // події
  while (r.ei < r.ev.length) {
    const ev = r.ev[r.ei];
    if (ev.t === 'pack') { if (h.x >= ev.x) { spawnPack(ev); ev.done = true; r.ei++; continue; } break; }
    if (ev.t === 'boss') { if (h.x >= ev.x - 70 && !r.bossSpawned) { r.bossSpawned = true; const bd = r.def.boss; spawnEnemy(bd.e || bd.kind, r.dn, h.x + 190, true, bd); ev.done = true; r.ei++; if (use3d() && G3.on && !window.__TEST && document.visibilityState !== 'hidden') r.cine = { t: 0, T: r.n < P.maxStage ? 1.5 : 2.5, e: r.en[r.en.length - 1], n: bd.n }; else toast('<b>' + bd.n + '</b> заступає шлях!', 'big'); snd('boss'); continue; } break; }
    if (ev.done) { r.ei++; continue; }
    const near = r.en.some(e => e.x - h.x < 130);
    if (h.x >= ev.x - evOff(ev) && !near && !ev.started) { ev.started = true; startEvent(ev); if (r.state !== 'run') return; break; }
    break;
  }
  // герой
  let target = null;
  for (const e of r.en) if (e.x - h.x <= S.reach + e.hw + 1 && (!target || e.x < target.x)) target = e;
  { const hl = r.en.find(e => e.heal && !e.boss && e.hp > 0 && e.x - h.x <= S.reach + e.hw + 1); if (hl && target && target !== hl && !target.boss) target = hl; }   // лікарів б'ємо першими
  const front = r.en.length ? Math.min.apply(null, r.en.map(e => e.x)) : 1e9;
  const blockX = (() => { const ev = r.ev[r.ei]; return ev && ev.t !== 'pack' && ev.t !== 'boss' && !ev.done && !r.en.length ? ev.x - evOff(ev) : (r.bossSpawned ? r.L : 1e9); })();
  if (h.state === 'open') {
    h.open += dt;
    if (h.open > .7) { const ev = h.openEv; ev.opened = true; ev.done = true; openChest(ev); h.state = 'walk'; r.ei++; }
  } else if (target) {
    h.state = 'fight';
  } else {
    h.state = r.arena ? 'wait' : 'walk';
    if (!r.arena && h.x < blockX) { h.x += S.move * (h.slowT > 0 ? .45 : 1) * dt; r.idleT = 0; }
    else if (r.en.length) { r.idleT = (r.idleT || 0) + dt; if (r.idleT > 4) { r.idleT = 0; const f0 = r.en.reduce((a, b) => b.x < a.x ? b : a); f0.x = h.x + Math.min(f0.rng, S.reach * .6); } }
    if (!r.en.length) {   // відновлення на ходу
      r.hero.hp = Math.min(h.max, h.hp + h.max * .03 * dt);
    }
  }
  if (S.regen > 0) h.hp = Math.min(h.max, h.hp + S.regen * (r.en.length ? BAL.regenFight : 1) * dt);
  if (r.streakT > 0) { r.streakT -= dt; if (r.streakT <= 0) r.streak = 0; }
  if (h.poison) { h.poison.t -= dt; heroTake(h.poison.dps * dt, 1); if (r.state !== 'run') return; if (h.poison && h.poison.t <= 0) h.poison = null; }
  hazardTick(r, dt); if (r.state !== 'run') return;
  skillTick(r, dt, target);
  // атака героя
  h.cd -= dt * (r.sk.cry > 0 ? 1.4 : 1);
  if (h.atk) {
    h.atk.t += dt;
    if (!h.atk.hit && h.atk.t >= h.atk.dur * .55) { h.atk.hit = true; if (h.atk.pow) powerHit(h.atk.tgt && h.atk.tgt.hp > 0 ? h.atk.tgt : target); else heroHit(h.atk.tgt || target); }
    if (S.dual && !h.atk.hit2 && h.atk.t >= h.atk.dur * .72) { h.atk.hit2 = true; const t2 = (h.atk.tgt && h.atk.tgt.hp > 0) ? h.atk.tgt : target; if (t2 && t2.hp > 0 && r.state === 'run') heroHit(t2, .45); }
    if (h.atk.t >= h.atk.dur) h.atk = null;
  } else if (target && r.sk.arm && !(h.guard > 0)) {
    r.sk.arm = 0; h.cd = S.cd; h.atk = { t: 0, dur: .5, hit: false, hit2: true, tgt: target, pow: 1 }; snd('swing');
  } else if (target && h.cd <= 0 && !(h.guard > 0)) {
    h.cd = S.cd * (h.chillT > 0 ? 1.3 : 1); h.atk = { t: 0, dur: Math.min(.45, S.cd * .8), hit: false, tgt: target }; snd('swing');
  }
  const CQ = EXT.compOf();
  if (CQ && r.state === 'run') {
    const c = r.comp && r.comp.k === CQ.id ? r.comp : (r.comp = { k: CQ.id, q: CQ, x: h.x - 18, cd: .6, sw: 0 }), want = h.x - (CQ.back || 17); c.mv = Math.abs(want - c.x) > 1.5; c.x += (want - c.x) * Math.min(1, dt * 6); c.cd -= dt; if (c.sw > 0) c.sw -= dt;
    if (c.cd <= 0) {
      const t = r.en.find(e => e.hp > 0 && e.x - c.x < (CQ.far || 38) && e.x > c.x - 4);
      if (t) {
        c.cd = CQ.cd; c.sw = .4;
        if (CQ.id === 'archer') r.fx.push({ k: 'a', x: c.x + 6, y: GY - 27, vx: 420, c: '#e8d8a8', t: 0, life: Math.max(.05, Math.min(.4, (t.x - c.x) / 420)) });
        if (CQ.heal && h.hp < h.max) { const v = h.max * (CQ.heal + CQ.hl * (P.x.cm | 0)); h.hp = Math.min(h.max, h.hp + v); fx(h.x - 8, GY - 24, 'text', '+' + fmt(v), '#9ff5a0'); ringFx(h.x, GY - 20, '#9ff5a0', 12); }
        if (!t.boss && CQ.id === 'dog') t.cdT = Math.max(t.cdT || 0, .45);
        if (!t.boss && CQ.id === 'bear') { t.cdT = Math.max(t.cdT || 0, 1); t.atkT = -1; t.kb = 7; shake(.8); }
        heroHit(t, EXT.compMul(CQ)); if (r.state !== 'run') return;
      }
    }
  }
  // вороги
  r.en.sort((a, b) => a.x - b.x);
  for (let i = 0; i < r.en.length; i++) {
    const e = r.en[i];
    const minX = i === 0 ? h.x + e.rng : r.en[i - 1].x + e.spacing;
    if (e.x > minX + .5) { e.x = Math.max(minX, e.x - e.spd * dt); e.moving = true; } else e.moving = false;
    e.cdT -= dt; if (e.flash > 0) e.flash -= dt; if (e.kb) e.kb = e.kb > .08 ? e.kb * Math.max(0, 1 - 11 * dt) : 0;
    if (e.ranged && e.rng > 15) e.rng = Math.max(15, e.rng - 16 * dt);   // стрільці поступово зближуються
    if (e.regen) e.hp = Math.min(e.max, e.hp + e.max * e.regen * dt);
    if (e.bleed) { e.bleed.t -= dt; e.hp -= e.bleed.dps * dt; e.flash = Math.max(e.flash || 0, .02); if (Math.random() < dt * 6) R.fx.push({ k: 'p', x: e.x, y: GY - 14 * e.sc, vx: rnd(-8, 8), vy: rnd(-10, 10), c: '#b02a2a', t: 0, life: .35 }); if (e.bleed.t <= 0) e.bleed = null; if (e.hp <= 0) { onKill(e); continue; } }
    if (e.heal) { e.healT = (e.healT == null ? 2 : e.healT) - dt; if (e.healT <= 0) { e.healT = 4; let tt = null; for (const a of r.en) if (a.hp > 0 && !a.boss && a.hp < a.max * .85 && (!tt || a.hp / a.max < tt.hp / tt.max)) tt = a; if (tt) { const v = tt.max * .05; tt.hp = Math.min(tt.max, tt.hp + v); fx(tt.x, GY - 26 * tt.sc, 'text', '+' + fmt(v), '#7fe38a'); } } }
    if (e.enrage && !e.enr && e.hp > 0 && e.hp < e.max * .5) { e.enr = true; e.atk *= 1.5; e.spd *= 1.4; e.cd *= .75; fx(e.x, GY - 34 * e.sc, 'text', 'Лють!', '#ff6a4a'); }
    if (e.boss && !e.phase2 && e.hp > 0 && e.hp < e.max * .5) {
      e.phase2 = true; e.atk *= 1.25; shake(2.6); ringFx(e.x, GY - 20, '#ff4a3a', 34); snd('warn'); fx(e.x, GY - 38 * e.sc, 'text', 'Розлючений!', '#ff6a4a'); toast('<b>' + e.name + '</b> кличе підмогу!', 'big');
      const pl = Object.entries(r.def.pool); for (let k = 0; k < 2; k++) spawnEnemy(wpick(pl), r.dn, e.x + 26 + k * 24, false);
    }
    if (e.boss && e.mech && e.hp > 0) {
      if (e.mT == null) { e.mT = 4; toast('<b>' + e.name + '</b>: ' + MECH_N[e.mech], 'big'); }
      e.mT -= dt;
      if (e.mech === 'charge') {
        if (e.mW > 0) { e.mW -= dt; e.flash = Math.max(e.flash || 0, .05); if (e.mW <= 0) { e.mW = 0; if (e.x - h.x <= e.rng + 40) { const a0 = e.atk; e.atk *= 2.3; enemyHit(e, 1); e.atk = a0; shake(1.5); if (r.state !== 'run') return; } } }
        else if (e.mT <= 0) { e.mT = 9; e.mW = 1.1; snd('warn'); EXT.hint('block'); fx(e.x, GY - 40 * e.sc, 'text', 'Могутній удар!', '#ffb04a'); }
      } else if (e.mech === 'shell') {
        if (e.mW > 0) { e.mW -= dt; if (e.mW <= 0) { e.mW = 0; fx(e.x, GY - 40 * e.sc, 'text', 'Захист упав', '#bfe8ff'); } }
        else if (e.mT <= 0) { e.mT = 12; e.mW = 3.5; fx(e.x, GY - 40 * e.sc, 'text', 'Щитова стіна!', '#bfe8ff'); ringFx(e.x, GY - 24 * e.sc, '#bfe8ff', 18); }
      } else if (e.mech === 'quake') {
        if (e.mW > 0) { e.mW -= dt; e.flash = Math.max(e.flash || 0, .05); if (e.mW <= 0) { e.mW = 0; shake(2.2); ringFx(e.x, GY - 6, '#c9a070', 34); if (Math.abs(e.x - h.x) <= 78) { const a0 = e.atk; e.atk *= 1.6; enemyHit(e, 1); e.atk = a0; if (r.state !== 'run') return; } } }
        else if (e.mT <= 0) { e.mT = 10; e.mW = 1.2; snd('warn'); EXT.hint('block'); fx(e.x, GY - 40 * e.sc, 'text', 'Земля здригається!', '#ffb04a'); }
      } else if (e.mech === 'thorns') {
        if (e.mW > 0) { e.mW -= dt; if (e.mW <= 0) { e.mW = 0; fx(e.x, GY - 40 * e.sc, 'text', 'Шипи сховано', '#bfe8ff'); } }
        else if (e.mT <= 0) { e.mT = 11; e.mW = 3.5; fx(e.x, GY - 40 * e.sc, 'text', 'Шипи!', '#9ad86a'); ringFx(e.x, GY - 24 * e.sc, '#9ad86a', 18); }
      } else if (e.mech === 'summon') {
        e.sm = e.sm | 0;
        if ((e.hp < e.max * .75 && e.sm < 1) || (e.hp < e.max * .3 && e.sm < 2)) { e.sm++; fx(e.x, GY - 40 * e.sc, 'text', 'Підмога!', '#ffe27a'); const pl = Object.entries(r.def.pool); for (let k = 0; k < 2; k++) spawnEnemy(wpick(pl), r.dn, e.x + 26 + k * 24, false); }
      }
    }
    /* важкий замах мають і боси з іншими прийомами: кожного можна перехитрити щитом */
    if ((e.boss && e.mech !== 'charge' && e.mech !== 'quake' || e.elite && !e.ranged && (e.wu > 0 || !winding(r))) && e.hp > 0 && e.x - h.x <= e.rng + 12) {
      if (e.wu > 0) { e.wu -= dt; e.flash = Math.max(e.flash || 0, .05); if (e.wu <= 0) { e.wu = 0; e.wT = e.boss ? 11 : 5; const a0 = e.atk; e.atk *= e.boss ? 2 : 1.7; enemyHit(e, 1); e.atk = a0; shake(1.3); if (r.state !== 'run') return; } }
      else if ((e.wT = (e.wT == null ? (e.boss ? 6 : 1.2) : e.wT) - dt) <= 0 && e.atkT < 0) { e.wu = 1.1; e.cdT = Math.max(e.cdT, 1.6); snd('warn'); fx(e.x, GY - 40 * e.sc, 'text', 'Замах!', '#ffb04a'); EXT.hint('block'); }
    }
    if (e.atkT >= 0) {
      e.atkT += dt;
      if (!e.hitDone && e.atkT >= e.dur * .5) { e.hitDone = true; enemyHit(e); if (r.state !== 'run') return; }
      if (e.atkT >= e.dur) e.atkT = -1;
    } else if (e.x - h.x <= e.rng + 2 && e.cdT <= 0) { e.cdT = e.cd; e.atkT = 0; e.hitDone = false; }
  }
  r.en = r.en.filter(e => e.hp > 0);
  if (!r.arena && r.bossDead && !r.en.length && r.state === 'run') { r.state = 'victory'; r.endT = 0; glory(r, 1); }
}
function heroHit(t, mult) {
  const r = R, S = r.stats;
  if (!t || t.hp <= 0) return;
  const crit = Math.random() < S.crit;
  if (t.dodge && Math.random() < t.dodge) { fx(t.x, GY - 24 * t.sc, 'text', 'Мимо', '#bbb'); return; }
  const rage = S.fx.rage && r.hero.hp < r.hero.max * .5 ? 1 + S.fx.rage : 1;
  const tmul = EXT.typeMul(S.wtype, t.def || t); if (!mult && tmul >= 1.15 && Math.random() < .5) fx(t.x, GY - 40 * t.sc, 'text', 'Слабке місце!', '#ffb36a'); else if (!mult && tmul <= .88 && Math.random() < .3) fx(t.x, GY - 40 * t.sc, 'text', 'Міцна броня', '#9aa8c0');
  if (crit) EXT.qEv('crit');
  const dmg = S.atk * rnd(.9, 1.1) * (crit ? S.critDmg : 1) * (1 - (t.armor || 0) * (S.wtype === 'pierce' ? .5 : 1)) * (1 + Math.min(10, r.streak) * .03) * rage * (r.sk.cry > 0 ? 1.15 : 1) * (mult || 1) * tmul * (t.mech === 'shell' && t.mW > 0 ? .35 : 1);
  t.hp -= dmg;
  if (t.mech === 'thorns' && t.mW > 0 && !S.ranged) { r.hero.hp = Math.max(1, r.hero.hp - r.hero.max * .025); fx(r.hero.x, GY - 40, 'text', 'Шипи!', '#9ad86a'); }
  if (!S.ranged) slashFx(t.x - 5, GY - 26 * t.sc, crit ? '#ffe27a' : '#ffffff', crit, S.wtype); if (crit) { ringFx(t.x, GY - 24 * t.sc, '#ffd84a', 16); shake(1.1); r.hs = Math.max(r.hs || 0, t.boss ? .07 : .05); }
  t.kb = Math.min(7, (t.kb || 0) + (crit ? 4.5 : 1.8) * (t.boss ? .3 : t.sc > 1.3 ? .6 : 1) * (S.wtype === 'blunt' ? 1.5 : 1));
  if (S.wtype === 'blunt') smokeFx(t.x + 2, GY - 4, 2);
  if (S.ranged) r.fx.push({ k: 'a', x: r.hero.x + 8, y: GY - 28, vx: 380, c: '#e8d8a8', t: 0, life: Math.max(.05, Math.min(.3, (t.x - r.hero.x) / 380)) });
  if (!mult || mult < 1) {
    if (S.wtype === 'slash' && !t.bleed && Math.random() < (crit ? .5 : .2)) { t.bleed = { t: 3, dps: S.atk * .1 }; fx(t.x, GY - 36 * t.sc, 'text', 'Кровотеча', '#e05a4a'); }
    else if (S.wtype === 'blunt' && !t.boss && Math.random() < (crit ? .45 : .14)) { t.cdT = Math.max(t.cdT || 0, 1.0); t.atkT = -1; fx(t.x, GY - 36 * t.sc, 'text', 'Оглушено', '#ffe27a'); ringFx(t.x, GY - 30 * t.sc, '#ffe27a', 10); }
  }
  if (S.fx.burn && Math.random() < .18) { const b = S.atk * S.fx.burn; t.hp -= b; fx(t.x, GY - 34 * t.sc, 'dmg', fmt(b), '#ff8a3a'); for (let i = 0; i < 4; i++) r.fx.push({ k: 'p', x: t.x, y: GY - 14 * t.sc, vx: rnd(-20, 20), vy: rnd(-70, -20), c: '#ff8a3a', t: 0, life: .4 }); }
  if (crit && S.fx.thunder) { const o = r.en.find(e => e !== t && e.hp > 0); if (o) { const b = S.atk * S.fx.thunder; o.hp -= b; o.flash = .1; fx(o.x, GY - 30 * o.sc, 'dmg', fmt(b), '#9ad8ff'); if (o.hp <= 0) onKill(o); } } t.flash = .1; snd(crit ? 'crit' : 'hit');
  fx(t.x, GY - 24 * t.sc, 'dmg', fmt(dmg) + (crit ? '!' : ''), crit ? '#ffd84a' : '#fff'); if (crit) r.fx.push({ k: 'crit', x: t.x, y: GY - 40 * t.sc, t: 0, life: .5 });
  if (P.gfx > 0) { const bl = (t.def && t.def.kind === 'human') || t.kind === 'human' ? '#9a2a2a' : (t.armor > .15 ? '#ffe9a0' : '#8a2a22'); for (let i = 0, n = crit ? 5 : 2; i < n; i++) r.fx.push({ k: 'p', x: t.x, y: GY - rnd(10, 26) * t.sc, vx: rnd(15, 70) * (crit ? 1.4 : 1), vy: rnd(-70, -10), c: bl, t: 0, life: .3 }); }
  if (S.lifesteal) r.hero.hp = Math.min(r.hero.max, r.hero.hp + Math.min(dmg * S.lifesteal, r.hero.max * BAL.lsCap));
  for (let i = 0; i < 3; i++) r.fx.push({ k: 'p', x: t.x, y: GY - 12 * t.sc, vx: rnd(10, 60), vy: rnd(-50, -5), c: '#d8d2c0', t: 0, life: .25 });
  addRage(crit ? 3.5 : 2);
  if (t.hp <= 0) onKill(t);
}
/* ---------- «Герць»: хвилі ворогів на рекорд ---------- */
const ARENA_B = ['steppe', 'dusk', 'meadow', 'winter', 'burnt', 'night', 'autumn'];
const ARENA_TRIES = 3, arenaOpen = () => P.maxStage > 3;
function startArena(opts) {
  if (R && R.arena && !R.arena.paid) arenaPay(R);
  EXT.ensure(); const top = clamp(P.maxStage, 1, NS), from = Math.max(1, top - 14), pool = {};
  for (let i = from; i <= top; i++) { const p = stageDef(i).pool; for (const k in p) pool[k] = (pool[k] || 0) + p[k]; }
  const full = (P.x.tries.arena | 0) < ARENA_TRIES; P.x.tries.arena = (P.x.tries.arena | 0) + 1;
  R = {
    n: 0, dn: 1, def: { n: 'Герць', biome: pick(ARENA_B), pool, boss: null }, L: 700, ev: [], ei: 0,
    t: 0, state: 'run', hero: { x: 300, hp: 1, max: 1, cd: 0, atk: null, state: 'wait', open: 0, tx: 0 },
    en: [], drops: [], fx: [], perks: [], flagsOn: {}, mod: { enemy: 1, gold: full ? .6 : .2, drop: full ? .4 : .12, boost: 0 },
    streak: 0, streakT: 0, om: null, omen: null, kills: 0, gold: 0, xp: 0, loot: [], lvUps: 0, revived: false, stats: null, endT: 0, boostN: 0, auto: !!(opts && opts.auto), bossSpawned: false, bossDead: false, hpRegenT: 0,
    sk: { s: 0, b: 0, rage: 30, arm: 0, cry: 0 }, df: DIFF[P.df | 0] || DIFF[0],
    arena: { w: 0, t: 1.4, live: 0, size: 1, top, full, paid: 0, base: Math.max(1, pdn() * .62) }
  };
  refreshStats(); R.hero.hp = R.hero.max; updateHud(true);
  if (!R.auto) toast('Герць! Тримайся, скільки зможеш. Твій рекорд: <b>' + (P.x.ar | 0) + '</b>', 'big');
}
function arenaTick(r, dt) {
  const A = r.arena, h = r.hero;
  if (A.live && !r.en.length) {
    A.live = 0; A.t = 2; r.bossDead = false; h.hp = Math.min(h.max, h.hp + h.max * .22); h.poison = null; EXT.qEv('wave');
    const g = addGold((4 + 2 * r.dn) * r.df.pay * (A.full ? 1 : .3)); fx(h.x, GY - 46, 'text', 'Хвилю відбито!', '#9ff5a0'); fx(h.x + 14, GY - 34, 'gold', '+' + g, '#ffd84a'); snd('perk');
    if (A.w === (P.x.ar | 0) + 1 && A.w > 1 && !A.rec) { A.rec = 1; toast('<b>Новий рекорд!</b> Далі кожна хвиля в літопис', 'big'); }
    if (A.w > (P.x.ar | 0)) P.x.ar = A.w;
    if (A.w % 3 === 0) { r.state = 'event'; if (r.auto) { choosePerk(offerPerks().sort((a, b) => b.rar - a.rar)[0].id, true); } else { save(); setTimeout(() => { if (R === r) showPerkEvent({ ev: { t: 'Перепочинок після хвилі ' + A.w, d: 'Дружина подає воду й точить зброю. Обери, з чим станеш до нової хвилі.' } }); }, 650); } }
    return;
  }
  if (r.en.length || r.state !== 'run') return;
  A.t -= dt; if (A.t > 0) return;
  A.w++; A.live = 1; r.dn = A.base * (1 + .05 * (A.w - 1)) + .55 * (A.w - 1);
  const boss = A.w % 5 === 0, cnt = boss ? 1 + Math.min(2, Math.floor(A.w / 10)) : Math.min(6, 2 + Math.floor(A.w / 3) + (Math.random() < .4 ? 1 : 0)), ech = Math.min(.4, .05 + A.w * .015), pl = Object.entries(r.def.pool);
  if (boss) { const bi = stIdx(ri(Math.max(1, A.top - 20), A.top)), bd = STAGES[bi].boss, e = spawnEnemy(bd.e || bd.kind, r.dn, h.x + 190, true, bd); e.bi = bi; snd('boss'); toast('Хвиля ' + A.w + ': <b>' + bd.n + '</b>', 'big'); }
  else fx(h.x + 30, GY - 52, 'text', 'Хвиля ' + A.w, '#ffe27a');
  for (let i = 0; i < cnt; i++) spawnEnemy(wpick(pl), r.dn, h.x + 205 + (boss ? 40 : 0) + i * 24, false, null, Math.random() < ech ? pick(ELITES) : null);
  { const k = Math.pow(1.09, Math.max(0, A.w - 6)), m = k * (1 + Math.max(0, A.w - 20) * .04); for (const e of r.en) { e.hp *= k; e.max *= k; e.atk *= m; } }   // після 6 хвилі тиск росте дедалі швидше
  A.size = r.en.length;
}
const arenaDone = r => Math.max(0, r.arena.w - (r.arena.live ? 1 : 0));
function arenaPay(r) {   // нагорода за герць: повна тричі на день, потім третина
  const A = r.arena, w = arenaDone(r), out = { w, gold: 0, item: null }; A.paid = 1; if (!w) return out; EXT.triNote('arena', w);
  const k = A.full ? 1 : .3; out.gold = Math.round((10 + 7 * pdn()) * w * Math.sqrt(Math.min(w, 30)) * .4 * k * r.df.pay); P.gold += out.gold; P.st.gold = (P.st.gold || 0) + out.gold;
  if (w >= 5 && A.full) { const it = genItem(pdn() + 1, { min: w >= 20 ? 3 : w >= 10 ? 2 : 1, boost: Math.min(2.2, .4 + w * .08) }); out.item = it; if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); } else P.gold += sellPrice(it); }
  P.st.waves = (P.st.waves | 0) + w; if (w > (P.x.ar | 0)) P.x.ar = w; save(); return out;
}
function arenaEnd() {
  const r = R, old = r.arena.rec ? '<p class="gold" style="justify-content:center;width:100%">Новий рекорд: ' + arenaDone(r) + '!</p>' : '<p class="hint">Рекорд: ' + (P.x.ar | 0) + '</p>', o = arenaPay(r), left = Math.max(0, ARENA_TRIES - (P.x.tries.arena | 0));
  snd(r.arena.rec ? 'victory' : 'defeat'); checkAch();
  R.endModal = '<h2>Герць скінчено</h2><p class="flavor">Ти відбив хвиль: <b>' + o.w + '</b>. ' + (r.foe ? 'Останній удар завдав ворог «' + r.foe + '».' : '') + '</p>' + old + '<div class="sum"><div><b>' + o.w + '</b>хвиль</div><div><b>' + r.kills + '</b>ворогів</div><div><b>' + fmt(r.gold + o.gold) + '</b>золота</div><div><b>' + fmt(r.xp) + '</b>досвіду</div></div>' +
    (o.item ? '<p class="gold" style="justify-content:center;width:100%">Трофей: ' + o.item.name + '</p>' : o.w < 5 ? '<p class="hint">Відбий 5 хвиль, щоб здобути трофей.</p>' : '') + '<p class="hint">Повна нагорода ще ' + left + ' з ' + ARENA_TRIES + ' разів сьогодні, далі третина. Рекорд можна ставити завжди.</p><div class="btns"><button class="btn big" data-a="arena">Ще раз</button><button class="btn" data-a="again" data-n="' + P.stage + '">На шлях</button><button class="btn" data-a="inv">Спорядження</button></div>';
  openModal(R.endModal);
}
/* ---------- вміння гравця: удар, щит, бойовий клич ---------- */
const SK = { s: { n: 'Удар', cd: 7, ic: 'might' }, b: { n: 'Щит', cd: 6, ic: 'shield' }, c: { n: 'Клич', cd: 0, ic: 'horn' } };
const skCd = k => SK[k].cd - (k === 's' ? .8 * sm('sc') : 0), cryT = () => 6 + sm('cl');
function addRage(v) { const s = R.sk; if (s.cry > 0) return; v *= 1 + .1 * sm('cr'); const was = s.rage; s.rage = Math.min(100, s.rage + v); if (was < 100 && s.rage >= 100) { EXT.hint('cry'); } }
const heavy = e => (e.boss || e.elite) && e.hp > 0 && (e.wu > 0 || e.mW > 0 && (e.mech === 'charge' || e.mech === 'quake'));   // замах, який можна відбити щитом
const winding = r => r.en.find(heavy);
const windT = e => e.wu > 0 ? e.wu : e.mW;
const skReady = k => !!R && R.state === 'run' && R.hero.state !== 'open' && (k === 'c' ? R.sk.rage >= 100 && !(R.sk.cry > 0) : R.sk[k] <= 0 && !(k === 's' && R.sk.arm));
function useSkill(k) {
  const r = R; if (!r || ui.modal && !r.auto || !skReady(k)) return false;
  const h = r.hero;
  if (k === 's') { if (!r.en.length) return false; r.sk.arm = 1; r.sk.s = skCd('s'); if (h.atk && !h.atk.hit) h.atk = null; }
  else if (k === 'b') { h.guard = 1.2 + .2 * sm('bg'); h.atk = null; r.sk.b = SK.b.cd; snd('block'); ringFx(h.x + 6, GY - 24, '#bfe8ff', 14); }
  else { r.sk.cry = cryT(); r.sk.rage = 0; h.hp = Math.min(h.max, h.hp + h.max * (.12 + .05 * sm('ch'))); h.poison = null; snd('boss'); shake(1.2); ringFx(h.x, GY - 24, '#ffb04a', 46); fx(h.x, GY - 46, 'text', 'Слава!', '#ffd84a'); for (const e of r.en) if (!e.boss && e.x - h.x < 90) { e.kb = 7; e.cdT = Math.max(e.cdT, .9); e.atkT = -1; } }
  P.st.sk = (P.st.sk | 0) + 1; smNote(); skHud(); return true;
}
function powerHit(t) {
  const r = R; if (!t || t.hp <= 0) return; EXT.qEv('power');
  ringFx(t.x, GY - 22 * t.sc, '#ffb04a', 22); slashFx(t.x - 4, GY - 26 * t.sc, '#ffd84a', true, r.stats.wtype); smokeFx(t.x, GY - 4, 4); shake(1.8); r.hs = Math.max(r.hs || 0, .09);
  if (t.mech === 'shell' && t.mW > 0) { t.mW = 0; fx(t.x, GY - 44 * t.sc, 'text', 'Щит розбито!', '#ffb04a'); }
  const cut = t.wu > 0 && !t.boss; if (cut) { t.wu = 0; t.wT = 5; addRage(8); fx(t.x, GY - 44 * t.sc, 'text', 'Перехоплено!', '#ffd84a'); P.st.cut = (P.st.cut | 0) + 1; }   // удар зриває замах елітного ворога
  const near = r.en.filter(e => e !== t && e.hp > 0 && e.x > t.x - 6 && e.x - t.x < 46).slice(0, 2 + sm('sw'));
  heroHit(t, 2.4 * (1 + .1 * sm('sp')) * (cut ? 1.35 : 1)); if (!t.boss) { t.cdT = Math.max(t.cdT || 0, 1.2); t.atkT = -1; t.kb = 7; }
  for (const e of near) { if (r.state !== 'run') return; heroHit(e, 1.1); }
}
function parry(e, hv) {
  const r = R, h = r.hero; h.blockT = .35; snd('block'); ringFx(h.x + 8, GY - 26, '#ffe27a', hv ? 30 : 12); EXT.qEv('dodge');
  fx(h.x, GY - 34, 'text', hv ? 'Ідеальний блок!' : 'Відбив!', '#ffe27a'); addRage(hv ? (e.boss ? 30 : 14) : 6);
  if (hv) { shake(2); r.hs = Math.max(r.hs || 0, .14); P.st.parry = (P.st.parry | 0) + 1; EXT.qEv('parry'); e.cdT = Math.max(e.cdT || 0, 2); e.atkT = -1; heroHit(e, (e.boss ? 2 : 1.4) * (1 + .3 * sm('br'))); const hl = h.max * .03 * sm('bh'); if (hl && h.hp > 0) { h.hp = Math.min(h.max, h.hp + hl); fx(h.x - 8, GY - 22, 'text', '+' + fmt(hl), '#9ff5a0'); } }
}
function skillTick(r, dt, target) {
  const s = r.sk, h = r.hero; if (s.s > 0) s.s -= dt; if (s.b > 0) s.b -= dt; if (s.cry > 0) s.cry -= dt;
  if (h.guard > 0) { h.guard -= dt; h.blockT = Math.max(h.blockT || 0, .06); }
  if (r.en.length) EXT.hint('strike');
  if (!P.ask) return;   // автоматичне застосування: зручно, але не так влучно, як власноруч
  const w = winding(r); if (w) { if (windT(w) < .5 && !w.ab) { w.ab = 1; if (Math.random() < .6) useSkill('b'); } } else for (const e of r.en) e.ab = 0;
  if (target && target.hp > r.stats.atk * 1.2 && !(h.guard > 0)) useSkill('s');
  if (s.rage >= 100 && r.en.length && (r.en.some(e => e.boss) || h.hp < h.max * .6)) useSkill('c');
}
function skHud() {
  const r = R; if (!r) return; const w = winding(r), box = $('skills'); if (!box) return;
  for (const k of ['s', 'b', 'c']) {
    const b = $('sk_' + k), on = skReady(k), p = k === 'c' ? (r.sk.cry > 0 ? r.sk.cry / cryT() : 1 - r.sk.rage / 100) : clamp(r.sk[k] / skCd(k), 0, 1);
    b.style.setProperty('--cd', (p * 360).toFixed(0) + 'deg'); b.classList.toggle('rdy', on); b.classList.toggle('act', k === 's' ? !!r.sk.arm : k === 'b' ? r.hero.guard > 0 : r.sk.cry > 0); b.classList.toggle('hot', k === 'b' && !!w && on || k === 'c' && on);
  }
}
const HAZARD = {
  swamp: { n: 'Трясовина затягує ноги!', c: '#8ac47a', kind: 'slow', every: 16 },
  winter: { n: 'Хуртовина! Руки німіють', c: '#cfe8ff', kind: 'chill', every: 17 },
  mountain: { n: 'Лавина! Ухиляйся', c: '#e8eef4', kind: 'dmg', every: 19, p: .07 },
  cave: { n: 'Обвал стелі!', c: '#c9a070', kind: 'dmg', every: 20, p: .06 },
  steppe: { n: 'Степова спека виснажує', c: '#ffcf7a', kind: 'chill', every: 21 },
  coast: { n: 'Штормова хвиля!', c: '#9ad8ff', kind: 'slow', every: 18 },
  night: { n: 'Морок кличе нечисть', c: '#b8a0ff', kind: 'dmg', every: 22, p: .05 }
};
function hazardTick(r, dt) {
  const hz = HAZARD[r.def.biome]; if (!hz || r.n < 5 || r.state !== 'run') return;
  const h = r.hero;
  if (h.slowT > 0) h.slowT -= dt; if (h.chillT > 0) h.chillT -= dt;
  if (r.hzT == null) r.hzT = hz.every * (.6 + Math.random() * .5);
  r.hzT -= dt;
  if (r.hzT <= 0 && !r.en.some(e => e.boss)) {
    r.hzT = hz.every * (.8 + Math.random() * .5); snd('warn'); fx(h.x, GY - 50, 'text', hz.n, hz.c); ringFx(h.x, GY - 20, hz.c, 22);
    if (hz.kind === 'slow') h.slowT = 3; else if (hz.kind === 'chill') h.chillT = 4;
    else { r.hzHit = 1; }
  }
  if (r.hzHit > 0) { r.hzHit -= dt; if (r.hzHit <= 0) { r.hzHit = 0; shake(2); heroTake(Math.max(1, h.max * hz.p)); } }
}
function heroTake(dmg, quiet) {
  const r = R, h = r.hero;
  h.hp -= dmg; if (dmg > 0 && !quiet) { h.hurtT = .18; if (dmg > h.max * .06) ringFx(h.x, GY - 24, '#ff5a4a', 12); shake(Math.min(1.6, .3 + dmg / h.max * 6)); }
  if (h.hp <= 0 && r.state === 'run') {
    if (r.flagsOn.revive && !r.revived) { r.revived = true; snd('revive'); h.hp = h.max * .4; h.poison = null; fx(h.x, GY - 44, 'text', 'Друге дихання!', '#9ff5a0'); toast('Друге дихання: ти встав!', 'big'); }
    else { h.hp = 0; r.state = 'dead'; r.endT = 0; P.deaths++; glory(r, 0); }
  }
}
function enemyHit(e, hv) {
  const r = R, S = r.stats, h = r.hero;
  if (e.hp <= 0) return;
  if (h.guard > 0 && hv) { parry(e, 1); return; }
  if (e.ranged) { const life = Math.max(.12, (e.x - h.x) / 300); r.fx.push({ k: 'a', x: e.x - 6, y: GY - 26, vx: -(e.x - h.x - 8) / life, c: e.poison ? '#7fe0d0' : '#e8d8a8', t: 0, life }); }
  if (Math.random() < S.dodge) { EXT.qEv('dodge'); h.dodgeT = .3; snd('dodge'); fx(h.x, GY - 30, 'text', 'Ухилився', '#bfe8ff'); return; }
  if (S.fx.block && Math.random() < S.fx.block) { EXT.qEv('dodge'); h.blockT = .3; snd('block'); ringFx(h.x + 8, GY - 26, '#ffe27a', 9); fx(h.x, GY - 30, 'text', 'Відбив!', '#ffe27a'); return; }
  const K = defK(r.dn);
  const dmg = e.atk * rnd(.9, 1.1) * K / (K + S.def) * (1 - S.dmgRed) * (r.comp && r.comp.k === 'guard' ? .94 : 1) * (h.guard > 0 ? .25 : 1); if (h.guard > 0) parry(e); else addRage(3);
  snd('hurt'); r.foe = e.name; r.took = (r.took || 0) + dmg;
  if (dmg >= .5) fx(h.x, GY - 30, 'dmg', '−' + fmt(dmg), '#ff6a5a');
  if (e.vamp) e.hp = Math.min(e.max, e.hp + dmg * e.vamp);
  if (e.poison) h.poison = { t: 4, dps: dmg * .22 };
  if (S.thorns) { e.hp -= dmg * S.thorns; if (e.hp <= 0) onKill(e); }
  heroTake(dmg);
}
function slashFx(x, y, c, big, ty) { R.fx.push({ k: 's', x, y, c, big, ty, t: 0, life: ty === 'pierce' ? .14 : .2 }); }
function ringFx(x, y, c, r) { R.fx.push({ k: 'r', x, y, c, r: r || 14, t: 0, life: .32 }); }
function smokeFx(x, y, n) { for (let i = 0; i < n; i++) R.fx.push({ k: 'sm', x: x + rnd(-6, 6), y: y + rnd(-4, 3), vx: rnd(-10, 10), vy: rnd(-26, -8), r: rnd(3, 6), t: 0, life: rnd(.5, .95) }); }
function shake(a) { R.shake = Math.max(R.shake || 0, a); }
function tickFx(dt) {
  if (R.shake > 0) R.shake = Math.max(0, R.shake - dt * 3.2);
  if (R.corp) { for (const c of R.corp) c.t += dt; R.corp = R.corp.filter(c => c.t < .8); }
  for (const f of R.fx) { f.t += dt; if (f.k === 'p') { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 260 * dt; } else if (f.k === 'a') f.x += f.vx * dt; else if (f.k === 'sm') { f.x += f.vx * dt; f.y += f.vy * dt; } else if (f.k === 'text' || f.k === 'dmg' || f.k === 'gold') f.y += f.vy * dt; }
  R.fx = R.fx.filter(f => f.t < f.life);
}
function tickDrops(dt) {
  const h = R.hero;
  for (const d of R.drops) {
    d.t += dt;
    if (!d.fly) { d.vy += 300 * dt; d.y += d.vy * dt; d.x += d.vx * dt; if (d.y > GY - 4) { d.y = GY - 4; d.vy *= -.35; d.vx *= .5; } if (d.t > .3) d.fly = true; }
    else { const dx = h.x - d.x, dy = (GY - 14) - d.y; const k = Math.min(1, 22 * dt); d.x += dx * k; d.y += dy * k; if ((Math.abs(dx) < 9 && Math.abs(dy) < 9) || d.t > 1) { d.done = true; pickupItem(d.it); } }
  }
  R.drops = R.drops.filter(d => !d.done);
}

/* ---------- події в дорозі ---------- */
function startEvent(ev) {
  if (EXT.startEvent(ev)) return;
  const r = R, h = r.hero;
  if (ev.t === 'chest') { h.state = 'open'; h.open = 0; h.openEv = ev; return; }
  if (ev.t === 'perk') { r.state = 'event'; ev.done = true; r.ei++; if (r.auto) { choosePerk(offerPerks().sort((x, y) => y.rar - x.rar)[0].id, true); return; } showPerkEvent(ev); return; }
  if (ev.t === 'fork') { r.state = 'event'; ev.done = true; r.ei++; if (r.auto) { applyFork(r.hero.hp > r.hero.max * .6 ? 1 : 0); r.state = 'run'; return; } showFork(); return; }
}
function offerPerks() {
  const have = R.perks, out = [];
  const cand = PERKS.filter(p => !p.hid && !(p.flag === 'revive' && have.includes(p.id)));
  for (let g = 0; g < 3; g++) {
    const rar = wpick([[0, 60], [1, 30 + R.stats.luck * 20], [2, 10 + R.stats.luck * 15]]);
    let pool = cand.filter(p => p.rar === rar && !out.includes(p));
    if (!pool.length) pool = cand.filter(p => !out.includes(p));
    out.push(pick(pool));
  }
  return out;
}
function choosePerk(id, silent) {
  const p = PERKS.find(x => x.id === id), r = R;
  r.perks.push(id); snd('perk'); P.st.perks = (P.st.perks || 0) + 1; if (!silent) { EXT.qEv('perk'); EXT.hint('perk'); }
  refreshStats(false);
  if (p.heal) r.hero.hp = Math.min(r.hero.max, r.hero.hp + r.hero.max * p.heal);
  if (p.gold) { const g = addGold((25 + 10 * r.dn) * rnd(.9, 1.2)); fx(r.hero.x, GY - 40, 'gold', '+' + g, '#ffd84a'); }
  r.state = 'run';
  if (!silent) { closeModal(); toast('Підсилення: <b>' + p.n + '</b>', 'big'); }
  updateHud(true);
}
function applyFork(i) {
  const o = FORK_OPTIONS[i], r = R; snd('select'); P.st.forks = (P.st.forks || 0) + 1;
  const om = r.om || {}; r.mod.enemy = o.enemyMul * (om.enemy || 1); r.mod.gold = o.goldMul * (om.gold || 1); r.mod.drop = o.drop * (om.drop || 1); r.mod.boost = o.boost + (om.boost || 0);
  if (o.chests) {
    const start = r.hero.x + 150, end = r.L - 220;
    for (let k = 0; k < o.chests; k++) { const x = start + (end - start) * (k + 1) / (o.chests + 1) + rnd(-25, 25); r.ev.push({ t: 'chest', x, tier: 1 }); }
    r.ev.sort((a, b) => a.x - b.x);
    r.ei = r.ev.findIndex(e => !e.done);
  }
  if (o.heal) r.hero.hp = Math.min(r.hero.max, r.hero.hp + r.hero.max * o.heal);
  r.forkName = o.n;
}

/* ================= МАЛЮВАННЯ ================= */
const REALG = typeof SPR2 !== 'undefined' && SPR2.REAL && !/gfx=old/.test(location.search); if (REALG) document.documentElement.classList.add('real');
const cv = $('cv'), ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = REALG; ctx.imageSmoothingQuality = 'high';
// вигляд: у вертикальному режимі сцена займає весь екран (зверху додаткове небо, знизу додаткова земля)
// висока щільність пікселів: логіка світу 320×180, малюємо у K разів щільніше (K=4 → 1280×720)
const HI = typeof SPR2 !== 'undefined' && !/gfx=old/.test(location.search), K0 = HI ? 4 : 1; let K = K0;
if (HI) { SPR2.setScale(K); SPR.humanoid = SPR2.humanoid; SPR.beast = SPR2.beast; SPR.drawBg = SPR2.drawBg; SPR.chestSprite = SPR2.chestSprite; SPR.propSprite = SPR2.propSprite; SPR.drawTown = SPR2.drawTown; SPR.iconCanvas = SPR2.iconCanvas; SPR.itemIcon = SPR2.itemIcon; SPR.dropIcon = SPR2.dropIcon; }
let view = { w: 320, h: 180, x: 0, top: 0, bot: 0 }, TS = 1;
cv.width = view.w * K; cv.height = view.h * K; ctx.imageSmoothingEnabled = REALG;
function resizeView() {
  const rc = $('stage').getBoundingClientRect();
  const portrait = matchMedia('(orientation:portrait) and (max-width:900px)').matches;
  let v;
  if (!portrait || !rc.width || !rc.height) v = { w: 320, h: 180, x: 0, top: 0, bot: 0 };
  else { const w = 78, h = Math.round(w * rc.height / rc.width), ex = h - 180, top = ex >= 0 ? Math.round(ex * .55) : ex - 8, bot = ex >= 0 ? ex - top : 8; v = { w, h, x: Math.round(HERO_X - w * .3), top, bot }; }
  let kk = K0;
  if (HI && portrait && rc.width) kk = Math.max(K0, Math.min(7, Math.round(rc.width * Math.min(3, window.devicePixelRatio || 1) / v.w)));
  if (v.w === view.w && v.h === view.h && v.x === view.x && kk === K) return;
  if (kk !== K) { K = kk; SPR2.setScale(K); }
  view = v; TS = v.w < 100 ? .7 : 1; cv.width = v.w * K; cv.height = v.h * K; ctx.imageSmoothingEnabled = REALG;
}
function drawExtra(B, t, cam) {
  const x0 = view.x, w = view.w;
  if (view.top > 0) {
    if (B.cave) { const gc = ctx.createLinearGradient(0, -view.top, 0, 0); gc.addColorStop(0, '#050304'); gc.addColorStop(1, '#0e080a'); ctx.fillStyle = gc; ctx.fillRect(x0, -view.top, w, view.top + .3); for (let i = 0; i < 9; i++) { const px = x0 + (i * 71) % w, hh = 20 + (i * 37) % 60; ctx.fillStyle = '#0a0607'; ctx.beginPath(); ctx.moveTo(px - 9, -view.top); ctx.lineTo(px, -view.top + hh); ctx.lineTo(px + 9, -view.top); ctx.fill(); } }
    else if (HI) {
      SPR2.bands(ctx, x0, -view.top, w, view.top + .3, SPR.shade(B.sky[0], -38), B.sky[0], 6);
      if (B.dark) { ctx.fillStyle = 'rgba(240,245,255,.8)'; for (let i = 0; i < 26; i++) if ((i * 5 + Math.floor(t * 1.5)) % 7) ctx.fillRect(x0 + (i * 53) % w, -view.top + (i * 29) % view.top, 1, 1); }
      const gl = ctx.createRadialGradient(x0 + w * .75, -view.top * .45, 2, x0 + w * .75, -view.top * .45, w * .8); gl.addColorStop(0, B.dark ? 'rgba(255,240,200,.05)' : 'rgba(255,240,200,.32)'); gl.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gl; ctx.fillRect(x0, -view.top, w, view.top + 20);
      for (let i = 0; i < 7; i++) { const c = SPR2.cloudSpr(i), lw = 420, far = i % 3, px = (((i * 83 - (cam * .02 * (1 + far) + t * (3 + far * 2.5))) % lw) + lw) % lw - 60, sc = (.8 + far * .2) / 4; ctx.globalAlpha = (.38 + .16 * far) * (B.dark ? 1 - B.dark : 1); ctx.drawImage(c, px, -view.top + 4 + (i * 23) % Math.max(2, view.top - 10), c.width * sc, c.height * sc); } ctx.globalAlpha = 1;
      { const fh = Math.min(view.top, 26), sg = ctx.createLinearGradient(0, -fh, 0, 0), sc0 = B.sky[0]; sg.addColorStop(0, sc0 + '00'); sg.addColorStop(1, sc0); ctx.fillStyle = sg; ctx.fillRect(x0, -fh, w, fh + .3); }
    } else {
    const gr = ctx.createLinearGradient(0, -view.top, 0, 0); gr.addColorStop(0, SPR.shade(B.sky[0], -38)); gr.addColorStop(1, B.sky[0]);
    ctx.fillStyle = gr; ctx.fillRect(x0, -view.top, w, view.top);
    if (B.dark) { ctx.fillStyle = 'rgba(240,245,255,.8)'; for (let i = 0; i < 26; i++) if ((i * 5 + Math.floor(t * 1.5)) % 7) ctx.fillRect(x0 + (i * 53) % w, -view.top + (i * 29) % view.top, 1, 1); }
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    for (let i = 0; i < 6; i++) { const px = (((i * 83 - cam * .03 * (1 + i % 3 * .3) + t * 5 * (1 + i % 2)) % 420) + 420) % 420 - 40, py = -view.top + 10 + (i * 47) % Math.max(10, view.top - 16); ctx.fillRect(px, py, 30 + (i % 3) * 12, 4); ctx.fillRect(px + 5, py - 3, 18, 3); }
    }
    if (B.dark) { ctx.fillStyle = 'rgba(8,14,20,' + B.dark + ')'; ctx.fillRect(x0, -view.top, w, view.top + .3); }
  }
  if (view.bot > 0) {
    ctx.fillStyle = B.ground2; ctx.fillRect(x0, 180, w, view.bot);
    ctx.fillStyle = SPR.shade(B.ground, 14);
    for (let i = 0; i < 40; i++) { const px = (((i * 37 - cam * 1.2) % 360) + 360) % 360, py = 182 + (i * 17) % Math.max(2, view.bot - 3); ctx.fillRect(px, py, 1, 3); ctx.fillRect(px + 2, py + 1, 1, 2); }
  }
}
const silCache = new WeakMap();
function silhouette(c) { let s = silCache.get(c); if (!s) { s = document.createElement('canvas'); s.width = c.width; s.height = c.height; const g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#0a0812'; g.fillRect(0, 0, s.width, s.height); silCache.set(c, s); } return s; }
function drawSpr(s, wx, wy, flip, sc, flash, rot) {
  const cam = R.cam, x = Math.round(wx - cam);
  if (x < -90 || x > 410) return;
  if (REALG && P.gfx > 0 && !flash && s.c.width > 24 && s.sc > 1) {   // довга тінь від сонця зліва: силует лягає на землю вправо
    const q0 = sc / (s.sc || 1), m0 = s.sc || 1, dk = R && BIOMES[R.def.biome].dark;
    ctx.save(); ctx.globalAlpha *= dk ? .16 : .26; ctx.translate(x, Math.round(wy)); ctx.transform(0, .32, -.9, -.05, 0, 0); ctx.scale(flip ? -q0 : q0, q0);
    ctx.drawImage(silhouette(s.c), -s.ax * m0, -s.ay * m0); ctx.restore();
  }
  const q = sc / (s.sc || 1); ctx.save(); ctx.translate(x, Math.round(wy)); if (rot) ctx.rotate(rot); ctx.scale(flip ? -q : q, q);
  const m = s.sc || 1; ctx.drawImage(flash ? SPR.flashOf(s.c) : s.c, -s.ax * m, -s.ay * m); ctx.restore();
}
function softShadow(x, w) { ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x, GY + 1, w * .62, 2.6, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, GY + 1, w * .4, 1.8, 0, 0, 6.3); ctx.fill(); }
function shadow(wx, w) { softShadow(Math.round(wx - R.cam), w); }
function shadow0(x) { softShadow(x, 16); }
function render() {
  if (typeof G3 !== 'undefined' && G3 && G3.frame(R, P, performance.now())) return;
  ctx.setTransform(K, 0, 0, K, 0, 0);
  const B = BIOMES[R ? R.def.biome : 'village'], t = R ? R.t : performance.now() / 1000;
  ctx.save(); const sh = R && R.shake > 0 ? R.shake : 0; ctx.translate(-view.x + (sh ? (Math.random() - .5) * sh * 2 : 0), view.top + (sh ? (Math.random() - .5) * sh * 2 : 0));
  if (view.top || view.bot) drawExtra(B, t, R ? R.cam || 0 : t * 38);
  renderScene();
  if (P.gfx > 0) drawAtmos(R ? R.def.biome : 'village', B, t);
  ctx.restore();
  if (P.gfx > 0) postFx();
  if (R && R.hero && (R.hero.chillT > 0 || R.hero.slowT > 0)) {
    const W = cv.width, H = cv.height, c = R.hero.chillT > 0 ? '150,200,255' : '110,150,90'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const gr = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .7); gr.addColorStop(0, 'rgba(' + c + ',0)'); gr.addColorStop(1, 'rgba(' + c + ',.32)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
}
const WEATHER = { cave: 'mist', coast: 'dust', autumn: 'leaf', night: 'mist', forest: 'leaf', winter: 'snow', ruins: 'ember', steppe: 'dust', swamp: 'mist', mountain: 'snow' };
function drawAtmos(bk, B, t) {
  const x0 = view.x, w = view.w, y0 = -view.top, hh = view.h, cam = R ? R.cam || 0 : t * 38, wt = WEATHER[bk];
  if (!B.dark && bk !== 'ruins') {   // птахи
    ctx.strokeStyle = 'rgba(35,35,50,.75)'; ctx.lineWidth = .8; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const sp = 7 + i * 2.2, bx = x0 + ((((i * 97 + t * sp - cam * .05) % (w + 60)) + w + 60) % (w + 60)) - 30, by = y0 + 14 + (i * 31) % Math.max(20, Math.min(110, hh * .35)) + Math.sin(t * .8 + i) * 4, fl = Math.sin(t * 9 + i * 2) * 2.4; ctx.beginPath(); ctx.moveTo(bx - 4, by - fl); ctx.quadraticCurveTo(bx - 2, by - 1.5, bx, by); ctx.quadraticCurveTo(bx + 2, by - 1.5, bx + 4, by - fl); ctx.stroke(); }
  }
  if (!wt) return;
  const n = Math.ceil((wt === 'mist' ? (P.gfx > 1 ? 9 : 5) : (P.gfx > 1 ? 90 : 46)) * (view.w < 100 ? .5 : 1));
  for (let i = 0; i < n; i++) {
    if (wt === 'mist') { ctx.globalAlpha = .06; ctx.fillStyle = '#dfe9df'; const mx = x0 + ((((i * 71 - t * (4 + i) - cam * .4) % (w + 160)) + w + 160) % (w + 160)) - 80; ctx.beginPath(); ctx.ellipse(mx, GY + 5 - (i % 3) * 3, 70, 5, 0, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; continue; }
    const sx = wt === 'snow' ? 9 : wt === 'leaf' ? 16 : wt === 'dust' ? 34 : 3, sy = wt === 'snow' ? 22 : wt === 'leaf' ? 14 : wt === 'dust' ? 2 : -20;
    const px = x0 + ((((i * 53.7 + t * sx - cam * .35) % w) + w) % w) + Math.sin(t * 1.3 + i) * (wt === 'leaf' ? 5 : 2);
    const py = y0 + ((((i * 37.3 + t * sy) % hh) + hh) % hh);
    if (wt === 'snow') { ctx.fillStyle = 'rgba(255,255,255,' + (.55 + (i % 3) * .15) + ')'; ctx.beginPath(); ctx.arc(px, py, .45 + (i % 3) * .3, 0, 6.3); ctx.fill(); }
    else if (wt === 'leaf') { ctx.fillStyle = i % 2 ? 'rgba(200,138,52,.85)' : 'rgba(110,150,60,.85)'; ctx.beginPath(); ctx.ellipse(px, py, 1.5, .7, t * 2 + i, 0, 6.3); ctx.fill(); }
    else if (wt === 'ember') { ctx.globalAlpha = .55 + .4 * Math.sin(t * 5 + i); ctx.fillStyle = i % 2 ? '#ffb347' : '#ff6a3a'; ctx.beginPath(); ctx.arc(px, py, .55, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; }
    else { ctx.fillStyle = 'rgba(230,200,140,.28)'; ctx.fillRect(px, y0 + hh * .55 + (i * 13) % (hh * .4), 3, 1); }
  }
}
let gfxGrain = null;
function postFx() {
  const W = cv.width, H = cv.height; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (R && R.L) {   // вечоріє до кінця рівня
    const p = Math.max(0, Math.min(1, (R.hero.x - 100) / (R.L - 100))), a = p * p;
    if (a > .02) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(' + Math.round(255 - 18 * a) + ',' + Math.round(255 - 55 * a) + ',' + Math.round(255 - 95 * a) + ')'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  }
  if (REALG) {   // кінематографічний градинг: тепле світло зверху, холодні тіні знизу
    ctx.globalCompositeOperation = 'soft-light'; const cg = ctx.createLinearGradient(0, 0, 0, H); cg.addColorStop(0, 'rgba(255,214,160,.42)'); cg.addColorStop(.55, 'rgba(128,128,128,.0)'); cg.addColorStop(1, 'rgba(40,56,110,.45)'); ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    if (P.gfx > 1 && view.w >= 100) { if (!gfxGrain) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), d = x.createImageData(128, 128); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); gfxGrain = c; } ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = .16; ctx.fillStyle = ctx.createPattern(gfxGrain, 'repeat'); ctx.translate(Math.random() * 128 | 0, Math.random() * 128 | 0); ctx.fillRect(-128, -128, W + 256, H + 256); ctx.translate(0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.setTransform(1, 0, 0, 1, 0, 0); }
  }
  const gr = ctx.createRadialGradient(W / 2, H * .55, Math.min(W, H) * .35, W / 2, H * .55, Math.max(W, H) * .75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,6,16,.38)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
function renderScene() {
  if (!R) {
    const t = performance.now() / 1000, cam = t * 38; SPR.drawBg(ctx, BIOMES.village, cam, t);
    const lk = looks || (looks = heroLook()); shadow0(HERO_X + 0); const s = SPR.humanoid(lk, { moving: 1, walk: Math.floor(t * 9) % 4 });
    ctx.drawImage(s.c, HERO_X - s.ax, GY - s.ay, s.c.width / (s.sc || 1), s.c.height / (s.sc || 1)); return;
  }
  const r = R, h = r.hero;
  r.cam = h.x - HERO_X;
  if (view.w < 100) { ctx.save(); ctx.translate(0, GY); ctx.scale(1, 1.38); ctx.translate(0, -GY); }
  SPR.drawBg(ctx, BIOMES[r.def.biome], r.cam, r.t);
  if (view.w < 100) ctx.restore();
  // об'єкти подій
  for (const ev of r.ev) {
    if (ev.t === 'pack' || ev.t === 'boss') continue;
    if (Math.abs(ev.x - h.x) > 260) continue;
    if (ev.t === 'chest') { shadow(ev.x, 16); drawSpr(SPR.chestSprite(ev.tier, !!ev.opened), ev.x, GY, false, 1); }
    else if (ev.t === 'fork') { drawSpr(SPR.propSprite('sign'), ev.x, GY, false, 1); }
    else if (ev.ev) { if (ev.ev.prop === 'volkhv') { shadow(ev.x, 14); drawSpr(SPR.humanoid({ body: 'shirt', bodyMain: '#e8e4d8', boots: 'lapti', wType: 'club', wTier: 1, hair: '#f0f0f0', skin: '#d9a98a', beard: 1, helm: null }, { idle: Math.floor(r.t * 3) % 4 }), ev.x, GY, true, 1); } else drawSpr(SPR.propSprite(ev.ev.prop), ev.x, GY, false, 1); }
  }
  // зникаючі переможені вороги
  for (const c of r.corp || []) { const e = c.e, u = c.t / .8, fall = Math.min(1, u * 2.2), ease = fall * fall * (3 - 2 * fall); ctx.globalAlpha = u < .55 ? 1 : Math.max(0, 1 - (u - .55) / .45); const s = e.kind === 'human' ? SPR.humanoid(e.look, { idle: 0 }) : SPR.beast(e.kind, e.pal, { leg: 1, lunge: 0 }); drawSpr(s, e.x + (e.kb || 0) + ease * 9, GY + ease * 2 + (u > .55 ? (u - .55) * 5 : 0), true, e.sc, c.t < .09, ease * 1.45 * c.rot); ctx.globalAlpha = 1; }
  // вороги
  for (let i = r.en.length - 1; i >= 0; i--) {
    const e = r.en[i];
    shadow(e.x, 14 * e.sc);
    const leg = e.moving ? Math.floor((r.t + e.seed) * 9) % 4 : 1;
    let s;
    const lunge = e.atkT >= 0 && e.atkT > e.dur * .25 && e.atkT < e.dur * .75 ? 2 : 0;
    if (e.kind === 'human') s = SPR.humanoid(e.look, e.atkT >= 0 ? { atk: Math.round(e.atkT / e.dur * 8) / 8 } : e.moving ? { moving: 1, walk: leg } : { idle: Math.floor((r.t + e.seed) * 3) % 4 });
    else s = SPR.beast(e.kind, e.pal, { leg, lunge });
    if (e.elite) { ctx.fillStyle = e.elite.c; ctx.globalAlpha = .28 + .12 * Math.sin(r.t * 6); ctx.fillRect(Math.round(e.x - r.cam) - 12 * e.sc, GY - 2, 24 * e.sc, 3); ctx.globalAlpha = 1; }
    let ox = e.kb || 0, wu = 0, oy = 0, rotE = 0;
    { const id = e.id, ph = r.t + e.seed;
      if (e.moving) { if (e.kind === 'wolf' || id === 'boar') { oy = -Math.abs(Math.sin(ph * 11)) * 2.2; rotE = Math.sin(ph * 11) * .04; } else if (e.kind === 'bear') { ox += Math.sin(ph * 5) * .8; rotE = Math.sin(ph * 5) * .03; } else if (id === 'utoplenyk') { ox += Math.sin(ph * 3) * 1.2; rotE = Math.sin(ph * 3) * .06; } else if (e.kind === 'human') oy = -Math.abs(Math.sin(ph * 9)) * .8; }
      if (id === 'mara' || id === 'kikimora' || id === 'chornyi') { oy = -3 - Math.sin(ph * 2.4) * 1.6; }
      if (e.boss) { e.ph = e.phase2 ? 2 : 0; if (e.ph) { ctx.fillStyle = '#ff3a2a'; ctx.globalAlpha = .12 + .07 * Math.sin(r.t * 5); ctx.beginPath(); ctx.ellipse(Math.round(e.x - r.cam), GY, 14 * e.sc + e.ph * 3, 3 + e.ph, 0, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; } }
      if (heavy(e)) { const u = 1 - Math.min(1, windT(e) / 1.2); ctx.strokeStyle = '#ff5a3a'; ctx.globalAlpha = .55; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(Math.round(e.x - r.cam), GY, 8 + u * 30, 2 + u * 5, 0, 0, 6.3); ctx.stroke(); ctx.globalAlpha = 1; }
    } if (e.atkT >= 0) { const u = e.atkT / e.dur; ox += u < .5 ? 2.6 * Math.sin(u / .5 * 1.57) : -3 * Math.sin((u - .5) / .5 * 3.14); wu = u < .5 ? 1 : 0; }
    if (!e.atkT || e.atkT < 0) ox += Math.sin((r.t + e.seed) * 2.2) * .25;
    drawSpr(s, e.x + ox, GY + oy, true, e.sc, e.flash > 0, rotE);
    if (heavy(e)) { const wx = Math.round(e.x - r.cam), wy = GY - 50 * Math.max(1, e.sc * .75) - 6 - (r.t * 14 % 2); ctx.font = 'bold ' + (10 * TS) + 'px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#000'; ctx.fillText('!', wx + 1, wy + 1); ctx.fillStyle = (r.t * 12 | 0) % 2 ? '#ff4a3a' : '#ffd84a'; ctx.fillText('!', wx, wy); }
    if (e.elite) { ctx.font = 'bold ' + (6 * TS) + 'px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#000'; ctx.fillText(e.name, Math.round(e.x - r.cam) + 1, GY - 46 * Math.max(1, e.sc * .7) + 1); ctx.fillStyle = e.elite.c; ctx.fillText(e.name, Math.round(e.x - r.cam), GY - 46 * Math.max(1, e.sc * .7)); }
    if ((!e.boss && e.hp < e.max) || e.elite) { const bw = 16 * Math.max(TS, .75), bx = Math.round(e.x - r.cam) - bw / 2, by = GY - 36 * Math.max(1, e.sc * .7) - 2; ctx.fillStyle = 'rgba(0,0,0,.8)'; ctx.fillRect(bx - .6, by - .6, bw + 1.2, 2.4 * Math.max(TS, .8)); ctx.fillStyle = '#c0392b'; ctx.fillRect(bx, by, Math.max(.8, bw * e.hp / e.max), 1.2 * Math.max(TS, .8)); }
  }
  // супутник
  if (r.comp && r.state !== 'dead') { const c = r.comp; shadow(c.x, 15); const pz = c.sw > 0 ? { atk: Math.round((1 - c.sw / .4) * 8) / 8 } : c.mv ? { moving: 1, walk: Math.floor(r.t * 9 + 2) % 4 } : { idle: Math.floor(r.t * 3 + 1) % 4 }; if (c.q.beast) drawSpr(SPR.beast(c.q.beast, c.q.pal, { leg: c.mv ? Math.floor(r.t * 9) % 4 : 1, lunge: c.sw > .15 ? 1 : 0 }), c.x + (c.sw > 0 ? 3 : 0), GY, false, c.q.sc, false); else drawSpr(SPR.humanoid(c.q.look, pz), c.x + (c.sw > 0 ? 1.5 : 0), GY, false, 1, false); }
  // герой
  shadow(h.x, 16);
  let pose;
  if (h.atk) pose = { atk: Math.round(h.atk.t / h.atk.dur * 8) / 8 };
  else if (h.state === 'walk') pose = { moving: 1, walk: Math.floor(r.t * 9) % 4 };
  else pose = { idle: Math.floor(r.t * 3) % 4 };
  if (!h.atk) { if (h.blockT > 0) pose = { block: 1 }; else if (h.dodgeT > 0) pose = { dodge: 1 }; }
  if (r.state === 'dead') pose = { idle: 1 };
  { let hx = h.x, hy = GY, rot = 0, hf = false;
    if (h.hurtT > 0) { hx -= 2.2 * Math.min(1, h.hurtT / .18); hf = h.hurtT > .16 && !(r.hs > 0 && false); }
    if (h.dodgeT > 0 && !h.atk) hx -= 5 * Math.sin(Math.min(1, h.dodgeT / .3) * 3.14);
    if (h.blockT > 0 && !h.atk) hx -= 1.2;
    if (h.atk) { const u = h.atk.t / h.atk.dur; hx += u < .55 ? -1.2 * (u / .55) : 2.8 * Math.sin((u - .55) / .45 * 3.14); }
    if (r.state === 'dead') { const dt2 = Math.min(1, (r.endT || 0) / .6); rot = -1.5 * dt2 * dt2 * (3 - 2 * dt2); hx -= 6 * dt2; hy += 2 * dt2; }
    else if (r.state === 'victory') { const vt = (r.endT || 0); hy -= Math.abs(Math.sin(vt * 5)) * 6 * Math.max(0, 1 - vt / 2.2); }
    else if (h.state === 'walk') hy -= Math.abs(Math.sin(r.t * 9 * 1.57)) * .9;
    ctx.save(); ctx.globalAlpha = 1;
    const hg = ctx.createRadialGradient(hx - r.cam, hy - 18, 2, hx - r.cam, hy - 18, 26); hg.addColorStop(0, 'rgba(255,236,190,.22)'); hg.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = hg; ctx.fillRect(hx - r.cam - 26, hy - 46, 52, 52);
    ctx.shadowColor = 'rgba(10,6,4,.9)'; ctx.shadowBlur = 3 * K; drawSpr(SPR.humanoid(looks, pose), hx, hy, false, 1, hf, rot); ctx.restore(); }
  if (r.streak >= 3) { ctx.font = 'bold ' + (7 * TS) + 'px monospace'; ctx.textAlign = 'center'; const sx = Math.round(h.x - r.cam), sy = GY - 52, tw = ctx.measureText('Запал ×' + r.streak).width; ctx.fillStyle = 'rgba(20,10,6,.7)'; ctx.fillRect(sx - tw / 2 - 3, sy - 8 * TS, tw + 6, 11 * TS); ctx.strokeStyle = r.streak >= 10 ? '#ff9a3a' : '#c9a043'; ctx.lineWidth = .6; ctx.strokeRect(sx - tw / 2 - 3, sy - 8 * TS, tw + 6, 11 * TS); ctx.fillStyle = '#000'; ctx.fillText('Запал ×' + r.streak, sx + 1, sy + 1); ctx.fillStyle = r.streak >= 10 ? '#ff9a3a' : '#ffe27a'; ctx.fillText('Запал ×' + r.streak, sx, sy); }
  if (h.state === 'open') { ctx.fillStyle = '#000'; ctx.fillRect(Math.round(h.x - r.cam) - 10, GY - 40, 22, 4); ctx.fillStyle = '#ffd84a'; ctx.fillRect(Math.round(h.x - r.cam) - 9, GY - 39, Math.round(20 * h.open / .7), 2); }
  // здобич
  for (const d of r.drops) {
    const x = Math.round(d.x - r.cam), col = SPR.RAR_COL[d.it.rar];
    if (!d.fly) { const a = .25 + .15 * Math.sin(r.t * 8); ctx.fillStyle = col; ctx.globalAlpha = a; ctx.fillRect(x - 3, GY - 40, 6, 36); ctx.globalAlpha = 1; }
    const ic = SPR.dropIcon(d.it, BASE); ctx.drawImage(ic, x - 9, Math.round(d.y) - 15, 18, 18);
  }
  // частинки й цифри
  ctx.font = 'bold ' + (8 * TS) + 'px monospace'; ctx.textAlign = 'center';
  for (const f of r.fx) {
    const x = Math.round(f.x - r.cam), a = Math.min(1, (f.life - f.t) * 3);
    if (f.k === 's' && f.ty === 'pierce') { const u = f.t / f.life; ctx.globalAlpha = 1 - u; ctx.strokeStyle = f.c; ctx.lineCap = 'round'; ctx.lineWidth = (f.big ? 2.8 : 2) * (1 - u * .5); ctx.beginPath(); ctx.moveTo(x - 26 + u * 10, f.y); ctx.lineTo(x + 3, f.y); ctx.stroke(); ctx.lineWidth = .7; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 22 + u * 10, f.y); ctx.lineTo(x + 3, f.y); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (f.k === 's' && f.ty === 'blunt') { const u = f.t / f.life; ctx.globalAlpha = (1 - u) * .9; ctx.strokeStyle = f.c; ctx.lineWidth = 2.2 * (1 - u * .5); ctx.beginPath(); ctx.arc(x - 3, f.y, 4 + u * 11, 0, 6.3); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (f.k === 'crit') { const u = f.t / f.life; ctx.globalAlpha = 1 - u; ctx.save(); ctx.translate(x, f.y - u * 6); ctx.scale(1 + .5 * (1 - u), 1 + .5 * (1 - u)); ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .785 + .2, r0 = 5, r1 = i % 2 ? 9 : 12; ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); } ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; }
    else if (f.k === 's') { const u = f.t / f.life; ctx.globalAlpha = 1 - u; ctx.strokeStyle = f.c; ctx.lineCap = 'round'; ctx.lineWidth = (f.big ? 3.4 : 2.4) * (1 - u * .6); ctx.beginPath(); ctx.arc(x - 8, f.y, 13 + u * 6, -1.0, 1.0); ctx.stroke(); ctx.lineWidth = .8; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 8, f.y, 12 + u * 6, -.8, .8); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (f.k === 'r') { const u = f.t / f.life; ctx.globalAlpha = (1 - u) * .55; ctx.strokeStyle = f.c; ctx.lineWidth = 1.1 * (1 - u * .5); ctx.beginPath(); ctx.arc(x, f.y, 2 + f.r * u, 0, 6.3); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (f.k === 'sm') { const u = f.t / f.life; ctx.globalAlpha = (1 - u) * .2; ctx.fillStyle = '#c9c4bc'; ctx.beginPath(); ctx.arc(x, f.y, f.r * (1 + u * .8), 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; }
    else if (f.k === 'a') { ctx.fillStyle = f.c; ctx.fillRect(x, Math.round(f.y), 7, 1); ctx.fillStyle = '#fff'; ctx.fillRect(x - 1, Math.round(f.y), 2, 1); }
    else if (f.k === 'p') { ctx.globalAlpha = Math.min(1, (f.life - f.t) * 4); ctx.fillStyle = f.c; ctx.fillRect(x, Math.round(f.y), 2, 2); ctx.globalAlpha = 1; }
    else { ctx.globalAlpha = a; const y = Math.round(f.y); ctx.fillStyle = '#000'; ctx.fillText(f.text, x + 1, y + 1); ctx.fillStyle = f.c; ctx.fillText(f.text, x, y); ctx.globalAlpha = 1; }
  }
  if (r.state === 'dead') { ctx.fillStyle = 'rgba(80,0,0,.35)'; ctx.fillRect(view.x, -view.top, view.w, view.h); }
}

/* ================= ІНТЕРФЕЙС ================= */
let hudT = 0;
function updateHud(force) {
  if (!R) return;
  const now = performance.now(); if (!force && now - hudT < 90) return; hudT = now;
  const h = R.hero, ai = actIdx(P.maxStage);
  $('rankTxt').textContent = RANKS[P.rk | 0].n; $('lvN').textContent = P.lv; $('lvRing').style.setProperty('--xp', clamp(P.xp / xpNeed(P.lv) * 100, 0, 100) + '%');
  $('hpFill').style.width = clamp(h.hp / h.max * 100, 0, 100) + '%';
  $('hpTxt').textContent = fmt(h.hp) + ' / ' + fmt(h.max);
  $('xpFill').style.width = clamp(P.xp / xpNeed(P.lv) * 100, 0, 100) + '%';
  $('stageTxt').textContent = R.arena ? 'Герць · хвиля ' + Math.max(1, R.arena.w) + ' · рекорд ' + (P.x.ar | 0) : P.stage > 0 ? (P.ng ? '[Коло ' + (P.ng + 1) + '] ' : '') + R.n + '. ' + stageName(R.n) : '';
  $('progFill').style.width = clamp(R.arena ? (R.arena.live ? 1 - R.en.length / Math.max(R.arena.size, R.en.length) : 1) * 100 : h.x / R.L * 100, 0, 100) + '%';
  if (gv == null || force) { gv = P.gold; $('goldTxt').textContent = fmt(P.gold); }
  const boss = R.en.find(e => e.boss);
  $('bossBar').style.display = boss ? 'block' : 'none';
  if (boss) { $('bossName').textContent = boss.name; $('bossFill').style.width = clamp(boss.hp / boss.max * 100, 0, 100) + '%'; }
  let ph = ''; const cnt = {}; R.perks.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  for (const id in cnt) { const p = PERKS.find(x => x.id === id); ph += '<span class="pk" title="' + p.n + ': ' + p.d + '"><img src="' + iconURL(p.ic) + '">' + (cnt[id] > 1 ? '<i>' + cnt[id] + '</i>' : '') + '</span>'; }
  if ($('perkRow').dataset.k !== ph) { $('perkRow').innerHTML = ph; $('perkRow').dataset.k = ph; }
  $('spdTxt').textContent = '×' + ui.speed; skHud();
  const cb = $('cpBadge'), af = campAfford() || EXT.claimable(); if (cb.style.display !== (af ? 'flex' : 'none')) cb.style.display = af ? 'flex' : 'none';
}
const urlCache = {};
const HAS_ICO = typeof ICO !== 'undefined';
const icT = (k, c) => HAS_ICO && ICO.ui[k] ? '<img class="it ' + (c || '') + '" alt="" src="' + ICO.ui[k] + '">' : '';   // значок для кнопки чи заголовка
const use3d = () => !!(P && P.g3 && typeof G3 !== 'undefined' && G3 && G3.camp);
function iconURL(kind) { if (HAS_ICO && ICO.ui[kind]) return ICO.ui[kind]; return urlCache['i' + kind] || (urlCache['i' + kind] = SPR.iconCanvas(kind).toDataURL()); }
function itemURL(it) { if (HAS_ICO && ICO.it[it.base]) return ICO.it[it.base]; const k = 't' + it.base + it.rar; return urlCache[k] || (urlCache[k] = SPR.itemIcon(it, BASE).toDataURL()); }

let modalOut = 0;
function openModal(html, cls) {
  const m = $('modal'), bx = $('modalBox'), was = m.classList.contains('on') && !m.classList.contains('out');
  clearTimeout(modalOut); m.classList.remove('out');
  bx.className = 'box ' + (cls || ''); bx.innerHTML = html; m.classList.add('on'); ui.modal = true;
  if (was) { bx.classList.add('swap'); } else { bx.scrollTop = 0; }
  bx.querySelectorAll('.gold b').forEach(el => { const v = +String(el.textContent).replace(/\D/g, ''); if (el.textContent.trim() !== '' && /^[\d\s\u00a0.,]+$/.test(el.textContent) && ui.lastGold != null && ui.lastGold !== v && P && v === P.gold) tweenNum(el, ui.lastGold, v, 600); });
  if (P) ui.lastGold = P.gold;
}
function closeModal() {
  const wasInv = ui.inv, m = $('modal'); ui.modal = false; ui.inv = false; ui.panel = null;
  if (wasInv && R && R.endModal && (R.state === 'victory' || R.state === 'dead')) { openModal(R.endModal); return; }
  if (!m.classList.contains('on')) return;
  m.classList.add('out'); clearTimeout(modalOut); modalOut = setTimeout(() => { m.classList.remove('on', 'out'); }, 170);
}
function tweenNum(el, a, b, ms) {
  const t0 = performance.now(); el.classList.add('cnt');
  (function f(n) { const k = clamp((n - t0) / ms, 0, 1), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(a + (b - a) * e)); if (k < 1 && el.isConnected) requestAnimationFrame(f); else { el.textContent = fmt(b); el.classList.remove('cnt'); } })(t0);
}
let gv = null, goldFl = 0;
function tickGold(dt) {
  if (!P) return; const el = $('goldTxt'); if (gv == null) gv = P.gold;
  if (gv === P.gold) return;
  if (P.gold > gv) { goldFl = .5; el.parentNode.classList.add('up'); }
  gv += (P.gold - gv) * Math.min(1, dt * 7); if (Math.abs(P.gold - gv) < 1) gv = P.gold;
  el.textContent = fmt(Math.round(gv));
  if (gv === P.gold) setTimeout(() => el.parentNode.classList.remove('up'), 350);
}

function showPerkEvent(ev) {
  snd('event');
  const offers = offerPerks(); R.offers = offers;
  const cards = offers.map((p, i) => '<button class="card r' + p.rar + '" data-a="perk" data-i="' + i + '"><img src="' + iconURL(p.ic) + '"><b>' + p.n + '</b><span>' + p.d + '</span><em style="color:' + PERK_RAR[p.rar].color + '">' + PERK_RAR[p.rar].name + '</em><kbd>' + (i + 1) + '</kbd></button>').join('');
  openModal('<h2>' + ev.ev.t + '</h2><p class="flavor">' + ev.ev.d + '</p><div class="cards">' + cards + '</div><p class="hint">Підсилення діє до кінця рівня.</p>', 'wide');
}
function showFork() {
  snd('event');
  const idx = [0, 1, 2, 3, 4].sort(() => Math.random() - .5).slice(0, 3).sort((a, b) => a - b);
  const cards = idx.map((i, k) => [FORK_OPTIONS[i], i, k]).map(([o, i, k]) => '<button class="card" data-a="fork" data-i="' + i + '"><img src="' + iconURL(o.ic) + '"><b>' + o.n + '</b><span>' + o.d + '</span><kbd>' + (k + 1) + '</kbd></button>').join('');
  openModal('<h2>Розвилка на шляху</h2><p class="flavor">Дорога ділиться надвоє. Куди підеш, воїне?</p><div class="cards">' + cards + '</div>', 'wide');
}
function chronicleHtml() {
  const s = P.st || {};
  return '<h3>Літопис походу</h3><div class="sum"><div><b>' + RANKS[P.rk | 0].n + '</b>чин</div><div><b>' + P.lv + '</b>рівень героя</div><div><b>' + (s.bosses | 0) + '</b>босів</div><div><b>' + (s.chests | 0) + '</b>скринь</div></div>' +
    '<div class="sum"><div><b>' + (s.events | 0) + '</b>подій</div><div><b>' + (s.elites | 0) + '</b>ватажків</div><div><b>' + (s.items | 0) + '</b>речей</div><div><b>' + fmt(s.gold || 0) + '</b>золота за все</div></div>';
}
function showVictory() {
  save(); snd('victory'); EXT.qEv('stage'); EXT.hint(R.n >= 2 ? 'forge' : 'camp'); if (R.n >= 3) EXT.hint('type'); EXT.noteRun(R.gold, R.t);
  const n = R.n, items = R.loot.slice().sort((a, b) => b.rar - a.rar).slice(0, 8);
  const first = n === P.maxStage;
  if (first) P.maxStage = n + 1;
  P.stage = n + 1; if (!R.hard && P.st.failN === n) { P.st.failN = 0; P.st.failC = 0; }
  let trophy = '';
  if (R.hard) { P.x.hc = P.x.hc || {}; if (!P.x.hc[n]) { P.x.hc[n] = 1; P.st.trials = (P.st.trials | 0) + 1; const rw = Math.round(120 + 70 * R.dn); P.gold += rw; const ti = genItem(R.dn + 1, { min: 3, boost: 1.4 }); if (P.bag.length < MAXBAG) { P.bag.push(ti); noteItem(ti); } trophy = '<p class="gold" style="justify-content:center;width:100%">★ Випробування пройдено вперше: +' + fmt(rw) + ' золота та ' + ti.name + '</p>'; } else trophy = '<p class="hint">Випробування повторено.</p>'; checkAch(); }
  save();
  const best = items.map(it => '<img class="mini" style="--r:' + RARITY[it.rar].color + ';border-color:' + RARITY[it.rar].color + '" title="' + it.name + '" src="' + itemURL(it) + '">').join('');
  const bd = R.def.boss.n;
  let html = '<h2>Перемога!</h2><p class="flavor">«' + bd + '» переможено. Рівень «' + stageName(n) + '» пройдено.</p>' +
    '<div class="sum"><div><b>' + R.kills + '</b>ворогів</div><div><b>' + fmt(R.gold) + '</b>золота</div><div><b>' + fmt(R.xp) + '</b>досвіду</div><div><b>' + R.loot.length + '</b>предметів</div></div>' +
    (best ? '<div class="minis">' + best + '</div>' : '') + (R.lvUps ? '<p class="gold">Рівнів героя здобуто: +' + R.lvUps + ' (тепер ' + P.lv + ')</p>' : '') + trophy;
  if (first && gloryN() > 1) html += '<p class="hint">Слава: ' + gloryN() + ' нових рівнів поспіль без поразки. Далі вороги міцніші на ' + gloryN() * 3 + '%, а нагорода більша на ' + gloryN() * 2 + '%.</p>';
  const endOfAct = n <= NS && n % PER_ACT === 0;
  if (n === NS && first && (P.ng | 0) > 0) { const ti = genItem(dn(NS) + ngAdd() + 2, { min: 3, boost: 1.6 }); if (P.bag.length < MAXBAG) { P.bag.push(ti); noteItem(ti); html += '<p class="gold" style="justify-content:center;width:100%">Нагорода за коло: ' + ti.name + '</p>'; } else P.gold += sellPrice(ti); }
  if (n === NS && first) html += '<p class="story">' + FINAL_TEXT + '</p>' + chronicleHtml() + '<div class="btns"><button class="btn ib" data-a="ngask">' + icT('phoenix') + 'Нова гра+</button></div>';
  else if (endOfAct && first) html += '<p class="story"><b>Нова глава: ' + ACTS[actIdx(n + 1)].rank + '.</b> ' + ACTS[actIdx(n + 1)].story + '</p>';
  if (n < NS && rankReq(n + 1) > P.rk) html += '<p class="gold" style="justify-content:center;width:100%">Щоб іти далі, потрібен чин: ' + RANKS[rankReq(n + 1)].n + '</p>';
  else if (P.rk < RANKS.length - 1 && rankOk(P.rk + 1)) html += '<p class="gold" style="justify-content:center;width:100%">Можна отримати чин: ' + RANKS[P.rk + 1].n + '</p>';
  if (freePts() > 0) html += '<p class="gold" style="justify-content:center;width:100%">Вільних очок навичок: ' + freePts() + '</p>';
  html += '<div class="btns"><button class="btn big" data-a="next">Далі: ' + stageName(n + 1) + '</button><button class="btn" data-a="inv">Спорядження</button>' + (freePts() > 0 ? '<button class="btn" data-a="skills">Навички</button>' : '') + '<button class="btn" data-a="again" data-n="' + n + '">Повторити рівень</button></div>';
  R.endModal = html; openModal(html);
}
function showDefeat() {
  if (R.arena) { arenaEnd(); return; }
  save(); snd('defeat'); EXT.noteRun(R.gold, R.t);
  const n = R.n;
  const b_ = R.en.find(e => e.boss), bossLeft = b_ ? Math.max(1, Math.round(b_.hp / b_.max * 100)) : null;
  if (!R.hard) { P.st.failC = P.st.failN === n ? (P.st.failC | 0) + 1 : 1; P.st.failN = n; save(); }
  const gg = gearGain();
  const gr = R.hard ? 0 : grit(n), gritTxt = gr ? '<p class="gold" style="justify-content:center;width:100%">Друге зусилля: +' + Math.round(gr * 100) + '% до атаки й здоров\'я на цьому рівні</p>' : '';
  const tips = ['Відновлення здоров\'я в бою слабше, ніж у дорозі: на важкому рівні бери захист, а не лише атаку.', 'Прокачуй слоти в «Речах»: бонус лишається, навіть коли міняєш предмет. Одягай речі вищої рідкості.', 'Підбирай тип зброї під ворога: дробильна проти броні, колюча проти звірів, рубальна проти легких.', 'У таборі виконуй завдання князя: вони дають золото й речі.', 'Підсилення в дорозі бувають вирішальними. Обирай те, чого не вистачає: захист або атаку.', 'Повтори раніші рівні, щоб здобути досвід, золото й кращу здобич.', 'На розвилці обережний шлях дає менше ворогів, а ризикований — кращу здобич.'];
  R.endModal = ('<h2>Ти поліг…</h2><p class="flavor">' + (R.foe ? 'Останній удар завдав ворог «' + R.foe + '». ' : 'Дорога виявилася суворою. ') + (bossLeft != null ? 'Босові лишалося <b>' + bossLeft + '%</b> здоров\'я. ' : 'Пройдено <b>' + Math.round(clamp(R.hero.x / R.L, 0, 1) * 100) + '%</b> шляху. ') + 'Золото, досвід і здобич лишилися твоїми.</p>' + gritTxt + '<p class="hint">' + pick(tips) + '</p>' +
    (gg > .02 ? '<p class="gold" style="justify-content:center;width:100%">У торбі є кращі речі: герой стане на ' + Math.round(gg * 100) + '% сильнішим</p>' : '') + '<div class="btns">' + (gg > .02 ? '<button class="btn big" data-a="wear" data-n="' + n + '"' + (R.hard ? ' data-h="1"' : '') + '>Одягнути найкраще й знову в бій</button>' : '') + '<button class="btn' + (gg > .02 ? '' : ' big') + '" data-a="again" data-n="' + n + '"' + (R.hard ? ' data-h="1"' : '') + '>Спробувати знову</button><button class="btn" data-a="inv">Спорядження</button>' + (n > 1 ? '<button class="btn" data-a="again" data-n="' + (n - 1) + '">Попередній рівень</button>' : '') + '</div>');
  openModal(R.endModal);
}
function showMap() {
  let html = '<h2>Карта шляху</h2><p class="hint">Обери рівень. Нові відкриваються після перемоги над босом.</p><div class="btns" style="margin:0 0 6px">' + (arenaOpen() ? '<button class="btn ib" data-a="arena">' + icT('swords') + 'Герць: рекорд ' + (P.x.ar | 0) + '</button>' : '') + '<button class="btn' + (ui.hard ? ' big' : '') + '" data-a="hardtoggle">Випробування: ' + (ui.hard ? 'УВІМК.' : 'вимк.') + '</button></div>' + (ui.hard ? '<p class="hint" style="margin:0 0 6px">Пройдені рівні запускаються в посиленому режимі: сильніші вороги, більша нагорода, ★ за першу перемогу.</p>' : '') + '<div class="map">';
  const total = Math.max(NS, P.maxStage + 2);
  for (let a = 0; a * PER_ACT < Math.min(total, NS + PER_ACT); a++) {
    html += '<div class="act"><h3>' + (a < 5 ? 'Розділ ' + (a + 1) + ' · ' + ACTS[a].title : 'Нове коло') + '</h3>';
    for (let i = 1; i <= PER_ACT; i++) {
      const n = a * PER_ACT + i; if (n > Math.max(NS, P.maxStage + 1)) break;
      const lock = n > P.maxStage || !gateOk(n);
      html += '<button class="lvl' + (R && n === R.n ? ' cur' : '') + '" ' + (lock ? 'disabled' : 'data-a="again" data-n="' + n + '"' + (ui.hard && n < P.maxStage ? ' data-h="1"' : '')) + '><b>' + n + '</b> ' + stageName(n) + (n < P.maxStage ? ' <i>' + (P.x.hc && P.x.hc[n] ? '★' : '✓') + '</i>' : n <= P.maxStage + 1 && !gateOk(n) ? ' <i style="color:#e0a060">чин: ' + RANKS[rankReq(n)].n + '</i>' : '') + '</button>';
    }
    html += '</div>';
  }
  html += '</div><div class="btns"><button class="btn" data-a="close">Закрити</button></div>';
  openModal(html, 'wide');
  const cur = $('modalBox').querySelector('.lvl.cur'); if (cur) cur.scrollIntoView({ block: 'center' });
}
function showHowto() {
  const li = (t, d) => '<li style="margin:7px 0;text-align:left"><b>' + t + '</b> — ' + d + '</li>';
  openModal('<h2>Як грати</h2><ul style="list-style:none;padding:0;margin:0 0 6px">' +
    li('Бій', 'герой іде й б\'ється сам, а ти вчасно тиснеш «Удар», «Щит» і «Клич». Можна просто торкатися поля бою: герой сам обере удар або щит.') +
    li('Щит', 'коли над босом чи елітним ворогом блимає «!», він готує важкий удар. Підстав щит, і удар повернеться до нього. Замах елітного ворога можна ще й зірвати «Ударом».') +
    li('Клич', 'лють росте від ударів. Повна лють: лікує, відкидає ворогів і на 6 секунд пришвидшує атаки.') +
    li('Спорядження', 'вдягай кращі речі, прокачуй слоти в кузні, збирай комплекти — вони дають великі бонуси.') +
    li('Табір', 'будуй споруди за золото: вони дають постійні бонуси й відкривають чини.') +
    li('Чини', 'від смерда до князя. Щоб іти далі, потрібен чин: рівень, золото, табір, броня й зброя. Дивись у «Чин».') +
    li('Події', 'у дорозі зустрічаються мандрівники, святині, кургани, коваль, обоз… Вибір має наслідки.') +
    li('Здоров\'я', 'у дорозі рани гояться швидко, у бою відновлення слабше. Поліг двічі на одному рівні — отримаєш «друге зусилля»: бонус до атаки й здоров\'я.') +
    li('Небезпеки', 'у болоті, горах, холоді, печерах та степу бувають негоди й обвали: на мить сповільнюють або б\'ють.') +
    li('Боси', 'мають прийоми: могутній удар, щитова стіна, землетрус, шипи, підмога, випивання життя. Уважно стеж за написами.') +
    li('Прикмети', 'на початку рівня випадає прикмета: вона змінює умови бою.') +
    li('Слава', 'кожен новий рівень без поразки робить ворогів міцнішими, а нагороду більшою. Поразка зменшує славу вдвічі.') +
    li('Розбудова Києва', 'коли табір розвинено до 40 рівнів, зводь у ньому славетні споруди міста: вони підсилюють героя назавжди.') +
    li('Супутники', 'пес, лучник, ведмідь, дружинник і волхв. Кожен має свій хист, обирай у таборі.') +
    li('Герць', 'у таборі або на карті: хвилі ворогів без упину, кожна п\'ята з босом. Що далі тримаєшся, то краща нагорода.') +
    li('Випробування', 'у «Карті шляху» увімкни режим і повтори пройдений рівень посиленим: сильніші вороги, краща нагорода, ★ за першу перемогу.') +
    li('Досягнення', 'кожне дає назавжди невеликий бонус до атаки й здоров\'я.') +
    '</ul><div class="btns"><button class="btn" data-a="menu">Назад</button></div>');
}
const VER = ((document.querySelector('script[src*="game.js"]') || {}).src || '').split('v=')[1] || '?';
function showMenu() {
  const sellOpts = [['-1', 'нічого'], ['0', 'звичайне'], ['1', 'до добротного']].map(o => '<option value="' + o[0] + '"' + (String(P.autoSell) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const app = standalone ? '' : installEv ? '<button class="btn" data-a="install">Установити як застосунок</button>' : ios ? '<p class="hint">Щоб установити: «Поділитися» → «На початковий екран».</p>' : '';
  openModal('<h2>Меню <small class="ver">v' + VER + '</small></h2><div class="btns" style="margin-top:0"><button class="btn ib" data-a="rank">' + icT('crown') + 'Чин: ' + RANKS[P.rk | 0].n + '</button><button class="btn ib" data-a="map">' + icT('map') + 'Карта шляху</button><button class="btn ib" data-a="journal">' + icT('book') + 'Літопис</button><button class="btn ib" data-a="howto">' + icT('scroll') + 'Як грати</button>' + (P.maxStage > NS ? '<button class="btn ib" data-a="ngask">' + icT('phoenix') + 'Нова гра+</button>' : '') + '</div><h3>Вигляд героя</h3>' + lookHtml() + '<h3>Налаштування</h3><div class="set"><label><input type="checkbox" data-a="toggleSfx"' + (P.snd.sfx ? ' checked' : '') + '> Звукові ефекти</label><label><input type="checkbox" data-a="toggleMusic"' + (P.snd.music ? ' checked' : '') + '> Музика</label><label>Гучність <input type="range" min="10" max="100" step="5" value="' + Math.round((P.snd.vol || 1) * 100) + '" data-a="vol"></label><label><input type="checkbox" data-a="toggleAuto"' + (P.auto ? ' checked' : '') + '> Автоматично одягати кращі речі, що випали</label><label><input type="checkbox" data-a="ask"' + (P.ask ? ' checked' : '') + '> Вміння в бою застосовувати автоматично</label><label>Складність: <select data-a="df">' + ['0', '-1', '1'].map(k => '<option value="' + k + '"' + (String(P.df | 0) === k ? ' selected' : '') + '>' + DIFF[k].n + (k === '1' ? ': міцніші вороги, +40% нагород' : k === '-1' ? ': слабші вороги, −15% нагород' : '') + '</option>').join('') + '</select></label>' +
    '<label>Автоматично продавати: <select data-a="autoSell">' + sellOpts + '</select></label><label>Якість графіки: <select data-a="gfxQ">' + [['0', 'Звичайна'], ['1', 'Висока'], ['2', 'Ультра']].map(o => '<option value="' + o[0] + '"' + (String(P.gfx) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label><label><input type="checkbox" data-a="g3"' + (P.g3 ? ' checked' : '') + '> 3D-графіка</label></div>' +
    EXT.sceneMenu() + '<h3>Збереження прогресу</h3><p class="hint" style="margin:2px 0 8px;text-align:left">Прогрес живе в браузері й зникне, якщо очистити дані сайту. Збережи код і перенесеш гру на інший пристрій.</p>' +
    '<div class="btns" style="margin-top:0"><button class="btn" data-a="exportCopy">Скопіювати код</button><button class="btn" data-a="exportFile">Зберегти у файл</button></div>' +
    '<textarea id="impBox" rows="3" placeholder="Вставте сюди код збереження (починається з ZS1.)" spellcheck="false"></textarea>' +
    '<div class="btns" style="margin-top:6px"><button class="btn" data-a="importCode">Завантажити з коду</button><label class="btn">З файлу<input type="file" id="impFile" data-a="importFile" accept=".txt,.json,text/plain" hidden></label></div>' +
    (app ? '<h3>Застосунок</h3><div class="btns" style="margin-top:0">' + app + '</div>' : '') +
    '<p class="hint">Герой сам іде, б\'ється й підбирає здобич. Ти вирішуєш: коли вдарити чи закритися щитом, що вдягнути, які навички взяти й куди звернути.</p>' +
    '<div class="btns"><button class="btn" data-a="close">Закрити</button><button class="btn danger" data-a="reset">Почати все спочатку</button></div>');
  lookPreview();
}
/* вигляд героя: зразки кольорів і саме обличчя поруч, щоб зміну було видно відразу */
const SKIN_N = ['Природна', 'Світла', 'Засмагла', 'Темна'], HAIR_N = ['Русяве', 'Чорне', 'Біляве', 'Руде', 'Сиве', 'Воронове'];
function lookHtml() {
  const l = P.look || {}, dots = (k, cols, names, cur) => cols.map((c, i) => '<button class="sw' + (i === cur ? ' on' : '') + '" data-a="look" data-k="' + k + '" data-v="' + i + '" aria-pressed="' + (i === cur) + '" aria-label="' + names[i] + '" title="' + names[i] + '" style="--sw:' + c + '"></button>').join('');
  return '<div class="lookbox"><canvas id="lookPrev" aria-label="Обличчя героя"></canvas><div class="lookopt"><b>Шкіра</b><div class="sws">' + dots('s', SKINS, SKIN_N, l.s | 0) + '</div><b>Волосся</b><div class="sws">' + dots('h', HAIRS, HAIR_N, l.h | 0) + '</div><b>Борода</b><div class="sws">' +
    ['Без бороди', 'З бородою'].map((t, i) => '<button class="tab' + (i === (l.b ? 1 : 0) ? ' on' : '') + '" data-a="look" data-k="b" data-v="' + i + '" aria-pressed="' + (i === (l.b ? 1 : 0)) + '">' + t + '</button>').join('') + '</div></div></div>' +
    (P.equip.helm ? '<p class="hint" style="margin:8px 0 0">Тут герой без шолома, щоб було видно волосся. У бою шолом його ховає.</p>' : '');
}
/* герой без шолома й зброї, крупно до плечей */
const faceLook = () => { const L = heroLook(); for (const k of ['helm', 'wType', 'wTier', 'twoH', 'shield', 'off', 'cloak']) delete L[k]; return L; };
function lookPreview() {
  const cv = $('lookPrev'); if (!cv) return;
  if (use3d()) { heroPreview(cv, faceLook(), true); return; }
  const q = Math.min(2, devicePixelRatio || 1), w = cv.width = Math.round((cv.clientWidth || 130) * q), h = cv.height = Math.round((cv.clientHeight || 170) * q), s = SPR.humanoid(faceLook(), { idle: 0 }), k = h / 13.6, z = s.sc || 1, c = cv.getContext('2d');
  c.imageSmoothingEnabled = z > 1; c.drawImage(s.c, w / 2 - (s.ax + .5) * k, h - (s.ay - 17.4) * k, s.c.width * k / z, s.c.height * k / z);
}
let offlineMsg = '';
function showTitle() {
  const cont = P.seen;
  openModal('<div class="title"><div class="logo">ЗОЛОТИЙ СТІЛ</div><div class="sub">Шлях від смерда до князя Київського · <span class="ver">v' + VER + '</span></div></div><p class="story">' + ACTS[actIdx(P.maxStage)].story + '</p>' +
    (offlineMsg ? '<div class="offl">' + offlineMsg + '</div>' : '') + '<div class="btns"><button class="btn big" data-a="play">' + (cont ? 'Продовжити шлях' : 'Розпочати шлях') + '</button></div><p class="hint">Герой іде й б\'ється сам, а ти вчасно тиснеш «Удар», «Щит» і «Клич» та обираєш спорядження й дорогу.</p>', 'title');
}


/* --- табір --- */
const campCost = id => Math.round(BLD[id].base * 1.5 * Math.pow(2, campLv(id)));
const campOthers = id => campTotal() - campLv(id);
/* ---------- чини ---------- */
const bestTier = slot => { let t = 0; const it = P.equip[slot]; if (it) t = BASE[it.base].tier; for (const b of P.bag) if (BASE[b.base] && BASE[b.base].slot === slot) t = Math.max(t, BASE[b.base].tier); for (const id in P.codex) if (BASE[id] && BASE[id].slot === slot) t = Math.max(t, BASE[id].tier); return t; };   // зараховуємо й знайдене раніше: продана річ не блокує чин
function rankItems(r) {
  const q = RANKS[r].req || {}, out = [];
  if (q.lv) out.push(['Рівень героя ' + q.lv, P.lv >= q.lv, P.lv + ' / ' + q.lv]);
  if (q.camp) out.push(['Рівнів табору: ' + q.camp, campTotal() >= q.camp, campTotal() + ' / ' + q.camp]);
  if (q.bld) for (const id in q.bld) out.push(['«' + BLD[id].n + '» рівня ' + q.bld[id], campLv(id) >= q.bld[id], campLv(id) + ' / ' + q.bld[id]]);
  if (q.wt) out.push(['Зброя не нижче ' + q.wt + ' ступеня (у торбі чи в руках)', bestTier('weapon') >= q.wt, bestTier('weapon') + ' / ' + q.wt]);
  if (q.at) out.push(['Броня не нижче ' + q.at + ' ступеня', bestTier('body') >= q.at, bestTier('body') + ' / ' + q.at]);
  if (q.boss) out.push(['Переможених босів: ' + q.boss, (P.st.bosses | 0) >= q.boss, (P.st.bosses | 0) + ' / ' + q.boss]);
  if (q.gold) out.push(['Внесок до скарбниці: ' + fmt(q.gold) + ' золота', P.gold >= q.gold, fmt(P.gold) + ' / ' + fmt(q.gold)]);
  return out;
}
const rankOk = r => rankItems(r).every(x => x[1]);
function showRank(note) {
  const r = P.rk | 0, nx = r + 1 < RANKS.length ? r + 1 : -1;
  let html = '<h2>Чин: ' + RANKS[r].n + '</h2><p class="flavor">' + RANKS[r].d + '</p>' + (note ? '<p class="gold" style="justify-content:center;width:100%">' + note + '</p>' : '');
  if (nx >= 0) {
    html += '<h3>Щоб стати: ' + RANKS[nx].n + '</h3><p class="hint" style="text-align:left">' + RANKS[nx].d + ' Відкриває рівні з ' + (nx * 10 + 1) + '-го.</p><div class="rk">' +
      rankItems(nx).map(x => '<div class="rq' + (x[1] ? ' ok' : '') + '"><span>' + (x[1] ? '✔' : '✖') + ' ' + x[0] + '</span><i>' + x[2] + '</i></div>').join('') + '</div>' +
      '<div class="btns"><button class="btn big" data-a="promote"' + (rankOk(nx) ? '' : ' disabled') + '>Отримати чин</button><button class="btn" data-a="camp">Табір</button><button class="btn" data-a="inv">Спорядження</button></div>';
  } else html += '<p class="story">Ти досяг найвищого чину. Золотий стіл — твій.</p>';
  html += '<h3>Бонуси чину</h3><p class="gold" style="justify-content:center;width:100%;text-align:center">' + rankBonusTxt(r) + '</p>' + (nx >= 0 ? '<p class="hint">Наступний чин додасть: ' + rankBonusTxt(nx) + '</p>' : '');
  html += '<h3>Шлях</h3><div class="rl">' + RANKS.map((q, i) => '<span class="' + (i < r ? 'dn' : i === r ? 'cu' : '') + '">' + q.n + '</span>').join('<u>›</u>') + '</div>';
  html += '<div class="btns"><button class="btn" data-a="rankback">Назад</button></div>';
  openModal(html);
}
function gateOk(n) { return rankReq(n) <= (P.rk | 0); }
function campNeed(id) { return id === 'terem' ? 4 * (campLv(id) + 1) : 0; }
function campCanBuild(id) { return campLv(id) < CAMP_MAX && campOthers(id) >= campNeed(id); }
function campAfford() { return wonderOpen() && wonders() < WONDERS.length && P.gold >= WONDERS[wonders()].c || BUILDINGS.some(b => campCanBuild(b.id) && P.gold >= campCost(b.id)); }
function townName(T) { return T < 3 ? 'Хутір' : T < 10 ? 'Село' : T < 20 ? 'Городище' : T < 32 ? 'Град' : T < 48 ? 'Стольний град' : 'Золоті ворота'; }
function modText(m, mul) { return Object.keys(m).map(k => '+' + (Math.round(m[k] * mul * 1000) / 10) + '% ' + MOD_LABEL[k]).join(', '); }
let campTimer = 0;
function showCamp() {
  const sc = $('modalBox'), keep = sc.scrollTop, T = Math.round(campTotal() * .75);
  let html = '<div class="invhead"><h2>Табір · ' + townName(T) + ' <small class="ver">v' + VER + '</small></h2><div class="gold" title="Золото"><b>' + fmt(P.gold) + '</b></div><button class="x" data-a="close">✕</button></div>' +
    (use3d() ? '<div id="townWrap" class="t3"><canvas id="townCv"></canvas><div class="t3b"><button class="btn" data-a="tzoom" data-d="-1" aria-label="Далі">−</button><button class="btn" data-a="tzoom" data-d="1" aria-label="Ближче">+</button></div></div><p class="hint" style="margin:6px 0 8px">Проведи пальцем, щоб обійти табір. Торкнись споруди, щоб розвинути її.' + (wonders() ? ' Золоті позначки: славетні споруди.' : '') + '</p>' + EXT.funHtml() + '<h3>Споруди</h3><div class="bl">' :
    '<div class="tz"><button class="btn" data-a="tzoom" data-d="-1">−</button><span>Табір · ' + Math.round(tzv() * 100) + '% · щипок — масштаб</span><button class="btn" data-a="tzoom" data-d="1">+</button></div><div id="townWrap"><canvas id="townCv" style="width:' + Math.round(tzv() * 100) + '%" width="' + (TOWN.w * K) + '" height="' + (TOWN.h * K) + '"></canvas></div><p class="hint" style="margin:6px 0 8px">Вкладай золото в поселення: воно росте на очах і дає постійні бонуси героєві.</p>' + EXT.funHtml() + '<div class="bl">');
  for (const b of BUILDINGS) {
    const lv = campLv(b.id), max = lv >= CAMP_MAX, can = campCanBuild(b.id), cost = campCost(b.id);
    let pips = ''; for (let i = 0; i < CAMP_MAX; i++) pips += '<u class="' + (i < lv ? 'on' : '') + '"></u>';
    html += '<div class="bd2' + (max ? ' maxed' : '') + '" id="bd_' + b.id + '">' + icT('building_' + b.id, 'bic') + '<div class="bt"><b>' + b.n + '</b> <span class="pips">' + pips + '</span></div><div class="bdesc">' + b.d + '</div>' +
      '<div class="bnow">' + (lv ? 'Зараз: ' + modText(b.m, lv) : 'Ще не збудовано') + '</div>' +
      (max ? '<div class="bmax">Досконалість досягнуто</div>' : !can ? '<div class="need">Рівнів інших споруд треба: ' + campNeed(b.id) + ' (є ' + campOthers(b.id) + ')</div>' :
        '<button class="btn" data-a="build" data-id="' + b.id + '"' + (P.gold < cost ? ' disabled' : '') + '>' + (lv ? 'Покращити до ' + (lv + 1) : 'Збудувати') + ' · ' + fmt(cost) + ' з.</button>') + '</div>';
  }
  html += '</div>' + wonderHtml();
  openModal(html, 'invbox'); ui.inv = true; ui.panel = 'camp'; sc.scrollTop = ui.toTown && use3d() ? 0 : keep; ui.toTown = 0;
  const lvs = {}; for (const b of BUILDINGS) lvs[b.id] = campLv(b.id);
  if (use3d()) { lvs.wd = wonders(); lvs.wo = wonderOpen() ? 1 : 0; if (c3.wd == null) { c3.wd = 1; if (lvs.wd || lvs.wo) c3.zoom = lvs.wd > 2 ? .64 : .74; } clearInterval(campTimer); try { camp3d($('townCv'), lvs, T); return; } catch (e) { console.warn(e); } }
  const cv_ = $('townCv'), g2 = cv_.getContext('2d'); g2.imageSmoothingEnabled = REALG;
  { const tw = $('townWrap'); tw.scrollLeft = ui.tl == null ? 0 : ui.tl; tw.addEventListener('scroll', () => { ui.tl = tw.scrollLeft; }, { passive: true }); }
  const draw = () => SPR.drawTown(g2, lvs, performance.now() / 1000, T);
  draw(); clearInterval(campTimer); campTimer = setInterval(() => { if (ui.panel !== 'camp' || !document.body.contains(cv_)) { clearInterval(campTimer); return; } draw(); }, 160);
}
/* табір у 3D: обертання пальцем, щипок чи кнопки для масштабу, табличка з рівнем над кожною спорудою */
let c3 = { yaw: .25, zoom: 1, vy: 0 }, c3id = 0;
function camp3d(cv, lvs, T) {
  const id = ++c3id, q = Math.min(1.75, devicePixelRatio || 1), W = cv.parentNode.clientWidth, H = Math.round(Math.min(W * .92, innerHeight * .5)); cv.style.width = '100%'; cv.style.height = H + 'px'; cv.width = Math.round(W * q); cv.height = Math.round(H * q);
  const g = cv.getContext('2d'); let last = performance.now(), pts = [], drag = null, moved = 0, two = null; const P2 = new Map();
  cv.onpointerdown = e => { P2.set(e.pointerId, [e.clientX, e.clientY]); drag = e.clientX; moved = 0; if (P2.size === 2) { const [a, b] = [...P2.values()]; two = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: c3.zoom }; } try { cv.setPointerCapture(e.pointerId); } catch (x) {} };
  cv.onpointermove = e => { if (!P2.has(e.pointerId)) return; P2.set(e.pointerId, [e.clientX, e.clientY]); if (P2.size === 2 && two) { const [a, b] = [...P2.values()]; c3.zoom = clamp(two.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / two.d, .6, 2.2); moved = 99; return; } if (drag != null) { const d = e.clientX - drag; moved += Math.abs(d); c3.yaw -= d * .008; c3.vy = -d * .3; drag = e.clientX; } };
  const up = e => { P2.delete(e.pointerId); if (P2.size < 2) two = null; if (drag != null && moved < 8 && e.type === 'pointerup') { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * q, y = (e.clientY - r.top) * q; let b = null, bd = 60 * q; for (const p of pts) { const d = Math.hypot(p[1] - x, p[2] - y); if (d < bd) { bd = d; b = p; } } if (b && b[0].length === 2) { const w = WONDERS[+b[0][1]]; snd('click'); toast('<b>' + w.n + '</b>, ' + w.y); } else if (b) { const el = $('bd_' + b[0]); if (el) { snd('click'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping'); } } } if (!P2.size) drag = null; };
  cv.onpointerup = cv.onpointercancel = up;
  const draw = now => {
    const dt = Math.min(.06, (now - last) / 1000); last = now; if (drag == null) { c3.yaw += c3.vy * dt * .5; c3.vy *= Math.exp(-3 * dt); }
    pts = G3.camp(cv, lvs, T, c3, dt); g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const [k, x, y0] of pts) { if (k[0] === 'w' && k.length === 2) { const y = Math.max(8 * q, y0 - 7 * q); g.beginPath(); g.arc(x, y, 6 * q, 0, 7); g.fillStyle = '#f4c542'; g.fill(); g.lineWidth = 2 * q; g.strokeStyle = '#7a2a1c'; g.stroke(); continue; } const lv = lvs[k], can = campCanBuild(k) && P.gold >= campCost(k), t = lv ? String(lv) : '+', r = 11 * q, y = Math.max(r + 4 * q, y0 - r); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = can ? '#2f8a4a' : lv ? '#123842' : 'rgba(18,56,66,.72)'; g.fill(); g.lineWidth = 2 * q; g.strokeStyle = can ? '#fff0b0' : '#e3b34c'; g.stroke(); g.fillStyle = '#fff6de'; g.font = '800 ' + 13 * q + 'px "Alegreya Sans",sans-serif'; g.fillText(t, x, y + q); }
  };
  draw(last); (function f(now) { if (id !== c3id || !cv.isConnected || ui.panel !== 'camp') return; if (now - last > 30 && !document.hidden) draw(now); requestAnimationFrame(f); })(last);
}
const TOWN = HI ? SPR2.townSize : { w: 320, h: 112 };
function tzv() { if (ui.tz == null) ui.tz = 1; return ui.tz; }
function tzApply() {
  const w = $('townWrap'), c = $('townCv'); if (!w || !c) return;
  const old = c.getBoundingClientRect().width, cx = w.scrollLeft + w.clientWidth / 2;
  c.style.width = Math.round(ui.tz * 100) + '%'; const nw = c.getBoundingClientRect().width;
  w.scrollLeft = cx * nw / old - w.clientWidth / 2; ui.tl = w.scrollLeft;
  const sp = document.querySelector('.tz span'); if (sp) sp.textContent = 'Табір · ' + Math.round(ui.tz * 100) + '% · щипок — масштаб';
}
let pinch = null;
document.addEventListener('touchstart', e => { const w = $('townWrap'); if (w && e.touches.length === 2 && w.contains(e.target)) pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), z: tzv() }; }, { passive: true });
document.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2) { e.preventDefault(); const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); ui.tz = clamp(pinch.z * d / pinch.d, 1, 4.5); tzApply(); } }, { passive: false });
document.addEventListener('touchend', () => { pinch = null; });
function wonderHtml() {
  const n = wonders(), w = WONDERS[n]; let h = '<h3>Розбудова Києва <small>(' + n + '/' + WONDERS.length + ')</small></h3>';
  if (!wonderOpen() && !n) return h + '<p class="hint">Розвинь табір до 40 рівнів, і зможеш зводити славетні споруди Києва. Зараз: ' + campTotal() + '.</p>';
  if (w) h += '<div class="bd2">' + icT('building_church', 'bic') + '<div class="bt"><b>' + w.n + '</b> <span class="dim">' + w.y + '</span></div><div class="bdesc">' + w.t + '</div><div class="bnow">Дасть: ' + modText(Object.assign({ atkPct: .02 }, w.m, { hpPct: .02 + (w.m.hpPct || 0) }), 1) + '</div><button class="btn" data-a="wonder"' + (P.gold < w.c ? ' disabled' : '') + '>Звести · ' + fmt(w.c) + ' з.</button></div>';
  else h += '<p class="gold">Київ стоїть у всій красі. Слава тобі, княже!</p>';
  return h + (n ? '<p class="hint">Зведено: ' + WONDERS.slice(0, n).map(q => q.n).join(', ') + '.</p>' : '');
}
function buildWonder() {
  const w = WONDERS[wonders()]; if (!w || !wonderOpen() || P.gold < w.c) { snd('hurt'); return false; }
  P.gold -= w.c; P.st.wd = wonders() + 1; snd('victory'); if (R) refreshStats(true); save(); checkAch(); toast('Зведено: <b>' + w.n + '</b>', 'big'); c3.yaw = [.1, -.15, .2, .8, .5, -.5, -.5, -.8][wonders() - 1]; c3.zoom = .64; c3.vy = 0; ui.toTown = 1; return true;
}
function tryBuild(id) {
  if (!campCanBuild(id) || P.gold < campCost(id)) { snd('hurt'); return false; }
  P.gold -= campCost(id); P.camp[id] = campLv(id) + 1; snd('anvil'); if (R) refreshStats(true); save(); checkAch(); return true;
}

/* --- літопис --- */
let jtab = 'bestiary';
const portraits = {};
function portrait(key, mk, k) { if (portraits[key]) return portraits[key]; const o = mk(), s = o.c, q = o.sc || 1, c = document.createElement('canvas'); c.width = Math.round(s.width * k / q); c.height = Math.round(s.height * k / q); const x = c.getContext('2d'); x.imageSmoothingEnabled = q > 1; x.drawImage(s, 0, 0, c.width, c.height); return portraits[key] = c.toDataURL(); }
function enemyPortrait(id) {
  const E = ENEMIES[id]; if (typeof PORTR !== 'undefined' && PORTR.e[id]) return PORTR.e[id];
  return portrait('e' + id, () => E.kind === 'human' ? SPR.humanoid(E.look, { idle: 0 }) : SPR.beast(E.kind, E.pal || E.kind, { leg: 1, lunge: 0 }), E.kind === 'human' ? 3 : 2);
}
function bossPortrait(i) {
  const bd = STAGES[i].boss, E = ENEMIES[bd.e] || {}; if (typeof PORTR !== 'undefined' && PORTR.b[i]) return PORTR.b[i];
  return portrait('b' + i, () => bd.kind === 'human' ? SPR.humanoid(bd.look || E.look, { idle: 0 }) : SPR.beast(bd.kind, bd.pal || bd.kind, { leg: 1, lunge: 0 }), bd.kind === 'human' ? 3 : 1);
}
const BLANK_IMG = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
let portrLoad = 0;   // портрети важкі, тож вантажаться, коли вперше відкрито літопис
function showJournal() {
  if (HAS_ICO && typeof PORTR === 'undefined' && !portrLoad && !window.__TEST) { portrLoad = 1; const s = document.createElement('script'); s.src = 'portraits.js' + (VER === '?' ? '' : '?v=' + VER); s.onload = () => { if (ui.modal && document.querySelector('.jbody')) showJournal(); }; document.head.appendChild(s); }
  const sc = $('modalBox'), keep = sc.scrollTop, na = achCount();
  const tabs = [['bestiary', 'Звіринець'], ['items', 'Скарбниця'], ['ach', 'Досягнення'], ['ency', 'Енциклопедія'], ['chron', 'Похід']].map(t => '<button class="btn tab' + (jtab === t[0] ? ' on' : '') + '" data-a="jtab" data-t="' + t[0] + '">' + t[1] + '</button>').join('');
  let body = '';
  if (jtab === 'bestiary') {
    const seen = Object.keys(P.bestiary).filter(k => /^b\d+$/.test(k) || BEST_ENEMIES.includes(k)).length;
    body = '<p class="hint" style="margin:0 0 8px">Відкрито: <b>' + seen + ' / ' + BEST_TOTAL + '</b></p><h3>Вороги</h3><div class="jg">' +
      BEST_ENEMIES.map(id => { const k = P.bestiary[id] | 0; return '<div class="jc' + (k ? '' : ' unk') + '"><img src="' + enemyPortrait(id) + '"><b>' + (k ? ENEMIES[id].n : '???') + '</b><span>' + (k ? 'переможено: ' + fmt(k) : 'не зустрінуто') + '</span></div>'; }).join('') +
      '</div><h3>Боси</h3><div class="jg">' + STAGES.map((s, i) => { const k = P.bestiary['b' + i] | 0; return '<div class="jc' + (k ? ' boss' : ' unk') + '"><img src="' + (k ? bossPortrait(i) : BLANK_IMG) + '"><b>' + (k ? s.boss.n : '???') + '</b><span>' + (k ? s.n + ' · ×' + fmt(k) : 'не переможено') + '</span></div>'; }).join('') + '</div>';
  } else if (jtab === 'ency') {
    const open_ = ENCY.filter(e => P.maxStage > e.at);
    body = '<p class="hint" style="margin:0 0 8px">Відкрито довідок: <b>' + open_.length + ' / ' + ENCY.length + '</b>. Нові відкриваються з проходженням рівнів.</p><div class="ency">' +
      ENCY.map(e => P.maxStage > e.at ? '<div class="jc" style="text-align:left;width:100%;margin:6px 0"><b>' + e.t + '</b><span style="display:block;white-space:normal">' + e.x + '</span></div>' : '<div class="jc unk" style="text-align:left;width:100%;margin:6px 0"><b>???</b><span>Відкриється після рівня ' + (e.at + 1) + '</span></div>').join('') + '</div>';
  } else if (jtab === 'chron') {
    body = chronicleHtml() + '<p class="hint">Пройдено рівнів: <b>' + Math.max(0, P.maxStage - 1) + ' / ' + NS + '</b></p>';
  } else if (jtab === 'items') {
    const total = BASES.length, got = Object.keys(P.codex).length;
    body = '<p class="hint" style="margin:0 0 8px">Види предметів: <b>' + got + ' / ' + total + '</b> · предметів комплектів: <b>' + setPiecesFound() + ' / ' + SETS.length * 6 + '</b></p><h3>Комплекти</h3>' +
      SETS.map(S_ => {
        const cnt = setCounts(P.equip)[S_.id] || 0;
        const pcs = SLOTS.map(sl => { const f = P.sets[S_.id + ':' + sl]; return '<span class="sp' + (f ? ' on' : '') + '" style="' + (f ? 'border-color:' + S_.color : '') + '">' + (f ? S_.pieces[sl] : SLOT_NAME[sl] + ' ?') + '</span>'; }).join('');
        return '<div class="jset" style="--c:' + S_.color + '"><h4>' + S_.n + ' <span class="dim">· одягнено ' + cnt + '/6</span></h4><div class="sps">' + pcs + '</div>' + [2, 4, 6].map(t => '<div class="setb' + (cnt >= t ? ' on' : '') + '">(' + t + ') ' + S_.bonus[t].d + '</div>').join('') + '</div>';
      }).join('') + '<h3>Усі предмети</h3>' +
      SLOTS.map(sl => '<div class="jrow"><span class="jl">' + SLOT_NAME[sl] + '</span><div class="jt">' + BASES.filter(b => b.slot === sl).map(b => {
        const m = P.codex[b.id] | 0; if (!m) return '<span class="tile unk" title="???"><img src="' + itemURL({ base: b.id, rar: 0 }) + '"></span>';
        const top = 31 - Math.clz32(m);
        return '<span class="tile" style="--r:' + RARITY[top].color + ';border-color:' + RARITY[top].color + '" title="' + b.n + ' · найкраще: ' + RARITY[top].name + '"><img src="' + itemURL({ base: b.id, rar: top }) + '"></span>';
      }).join('') + '</div></div>').join('');
  } else {
    body = '<p class="hint" style="margin:0 0 8px">Здобуто: <b>' + na + ' / ' + ACH.length + '</b> · кожне досягнення дає <b>+0,5% атаки й здоров\'я</b> назавжди (зараз +' + (na * .5).toFixed(1).replace('.', ',') + '%) та золото.</p><div class="al2">' +
      ACH.slice().sort((a, b) => (!!P.ach[b.id] - !!P.ach[a.id]) * -1 || a.tier - b.tier).map(a => {
        const v = Math.min(a.goal, a.get()), done = !!P.ach[a.id];
        return '<div class="ac' + (done ? ' done' : '') + '"><div class="at"><b>' + (done ? '🏆 ' : '') + a.n + '</b><span class="dim">' + (done ? 'отримано' : '+' + fmt(REWARD[a.tier]) + ' з.') + '</span></div><div class="ad">' + a.d + '</div><div class="pb"><i style="width:' + (v / a.goal * 100) + '%"></i></div><div class="an">' + fmt(v) + ' / ' + fmt(a.goal) + '</div></div>';
      }).join('') + '</div>';
  }
  openModal('<div class="invhead"><h2>Літопис</h2><button class="x" data-a="close">✕</button></div><div class="tabs">' + tabs + '</div><div class="jbody">' + body + '</div>', 'invbox');
  ui.inv = true; ui.panel = 'journal'; $('modalBox').scrollTop = keep;
}

/* --- навички --- */
function updateSp() { const n = freePts() + smFree(), b = $('spBadge'); b.textContent = n; b.style.display = n > 0 ? 'flex' : 'none'; }
let skScroll = 0;
function combatHtml() {   // майстерність удару, щита й кличу
  const n = smPts(), fr = smFree(), xp = smXp(), a = smNeed(n), z = smNeed(n + 1);
  let h = '<div class="branch" style="--c:#ffd84a;grid-column:1/-1"><h3>Майстерність бою' + (fr ? ' <span class="dim">· вільних очок: ' + fr + '</span>' : '') + '</h3><div class="bd">Тут свої очки: їх дають удари, щит, клич і хвилі «Герцю».</div>' +
    (n < smMax ? '<div class="qp" style="margin:4px 0 8px"><div class="pb"><i style="width:' + Math.round(clamp((xp - a) / (z - a), 0, 1) * 100) + '%"></i></div><span>' + fmt(xp - a) + ' / ' + fmt(z - a) + '</span></div>' : '') + '<div class="tree">';
  for (const b of COMBAT) {
    h += '<div>'; for (const s of b.l) { const r = sm(s.id); let p = ''; for (let i = 0; i < 3; i++) p += '<u class="' + (i < r ? 'on' : '') + '"></u>';
      h += '<button class="sk' + (r >= 3 ? ' maxed' : fr ? ' can' : '') + '" data-a="csk" data-id="' + s.id + '"><img src="' + iconURL(s.ic) + '"><span class="st"><b>' + b.n + ': ' + s.n.toLowerCase() + '</b><em>' + s.d + (r ? ' · зараз ' + r + '×' : '') + '</em></span><span class="pips">' + p + '</span></button>'; }
    h += '</div>';
  }
  return h + '</div>' + (smSpent() ? '<div class="btns"><button class="btn" data-a="cskr">Перерозподілити</button></div>' : '') + '</div>';
}
function showSkills() {
  const sc = $('modalBox'); skScroll = sc.scrollTop;
  const free = freePts(), spent = spentPts(), cost = 30 * P.lv;
  let html = '<div class="invhead"><h2>Навички героя</h2><div class="gold star">Очок: <b>' + free + '</b></div><button class="x" data-a="close">✕</button></div>' +
    '<p class="hint" style="margin:0 0 8px">Одне очко за кожен новий рівень. Глибші навички відкриваються, коли вклав очки в цю гілку.</p><div class="tree">';
  html += combatHtml();
  for (const b of SKILL_TREE) {
    const pts = branchPts(b);
    html += '<div class="branch" style="--c:' + b.color + '"><h3>' + b.n + ' <span class="dim">· ' + pts + ' оч.</span></h3><div class="bd">' + b.d + '</div>';
    for (const s of b.skills) {
      const r = skillRank(s.id), need = s.tier * TIER_PTS, locked = skillLocked(s, b), maxed = r >= s.max;
      let pips = s.max > 9 ? '<b class="cntr">' + r + '</b>' : ''; if (s.max <= 9) for (let i = 0; i < s.max; i++) pips += '<u class="' + (i < r ? 'on' : '') + '"></u>';
      html += '<button class="sk' + (locked ? ' lock' : '') + (maxed ? ' maxed' : '') + (!locked && !maxed && free > 0 ? ' can' : '') + '" data-a="skill" data-id="' + s.id + '"><img src="' + iconURL(s.ic) + '"><span class="st"><b>' + s.n + '</b><em>' + s.d + (s.m && r ? ' · зараз ' + r + '×' : '') + '</em>' +
        (locked ? '<em class="need">' + (s.all ? 'Вивчено навичок: ' + basePts() + ' / ' + BASE_PTS : 'Потрібно ' + need + ' оч. у гілці «' + b.n + '»') + '</em>' : '') + '</span><span class="pips">' + pips + '</span></button>';
    }
    html += '</div>';
  }
  html += '</div><div class="btns"><button class="btn" data-a="respec"' + (spent && P.gold >= cost ? '' : ' disabled') + '>Скинути навички · ' + fmt(cost) + ' з.</button></div>';
  openModal(html, 'invbox'); ui.inv = true; ui.panel = 'skills'; $('modalBox').scrollTop = skScroll; updateSp();
}
/* --- інвентар --- */
const mitK = () => defK(dn(P.stage) + ngAdd());
function statLines(s) {
  return [['Майстерність: ' + EXT.TNAME[s.wtype], 'рів. ' + EXT.mastLv(s.wtype) + ' (+' + Math.round(EXT.mastBonus(s.wtype) * 100) + '% атаки)'], ['Атака', fmt(s.atk)], ['Захист', fmt(s.def)], ['Стримує шкоди', pc(1 - (1 - s.dmgRed) * mitK() / (mitK() + s.def))], ['Здоров\'я', fmt(s.hp)], ['Атак за секунду', s.aps.toFixed(2)], ['Шанс крит. удару', pc(s.crit)], ['Крит. шкода', pc(s.critDmg)], ['Ухилення', pc(s.dodge)], ['Удача', pc(s.luck)], ['Життєкрадіжка', pc(s.lifesteal, 1)], ['Відновлення/с', s.regen.toFixed(1) + ' (у бою ' + (s.regen * BAL.regenFight).toFixed(1) + ')']];
}
function affLine(k, v) {
  const flat = !!AFFIX[k].v;
  return '+' + (k === 'regen' ? v.toFixed(1) + '/с' : flat ? fmt(v) : (k === 'lifesteal' ? (v * 100).toFixed(1) : Math.round(v * 100)) + '%') + ' ' + STAT_LABEL[k];
}
function itemCard(it, equipped) {
  const b = BASE[it.base], R_ = RARITY[it.rar], e = eff(it);
  let h = '<div class="ic" style="border-color:' + R_.color + '"><div class="in" style="color:' + R_.color + '">' + it.name + '</div>' +
    '<div class="im">' + R_.name + ' · ' + SLOT_NAME[b.slot] + ' · рівень ' + it.ilvl + (equipped ? ' · одягнено' : '') + '</div>';
  for (const k in it.main) h += '<div class="ml">' + (k === 'atk' ? 'Атака' : k === 'def' ? 'Захист' : 'Здоров\'я') + ': <b>' + fmt(e[k] - (it.aff.filter(a => a.k === k).reduce((s, a) => s + a.v, 0))) + '</b></div>';
  if (b.slot === 'weapon') h += '<div class="ml dim">' + (b.ranged ? 'Дальній бій' : b.hands === 2 ? 'Дворучна' : 'Одноручна') + (b.hands === 2 ? ' · друга рука зайнята' : '') + '</div>';
  if (b.slot === 'weapon' || b.off) { const wt = EXT.typeOf(b); h += '<div class="ml dim">Шкода: ' + EXT.TNAME[wt] + ' — ' + EXT.TDESC[wt] + '</div>'; }
  if (b.off) h += '<div class="ml dim">Клинок у другій руці: з одноручною зброєю б’є другим ударом (45% шкоди) і дає +8% швидкості атаки</div>';
  if (b.slot === 'shield' && P.equip.weapon && BASE[P.equip.weapon.base].hands === 2) h += '<div class="ml dim" style="color:#e0907a">Не діє, поки в руках дворучна зброя</div>';
  if (b.slot === 'weapon') h += '<div class="ml dim">Швидкість: ' + (1 / b.cd).toFixed(2) + ' уд./с · досяжність ' + b.reach + '</div>';
  if (it.fx) h += '<div class="fxl"><b>' + FXBY[it.fx.k].n + ':</b> ' + FXBY[it.fx.k].d(it.fx.v) + '</div>';
  it.aff.forEach((a, ai) => { h += '<div class="al">' + affLine(a.k, a.v * (AFFIX[a.k].v ? 1 + .03 * sUp(it) : 1)) + '<button class="rr" data-a="reroll" data-u="' + it.uid + '" data-i="' + ai + '" title="Перековати властивість за ' + fmt(rrCost(it)) + ' з."' + (P.gold < rrCost(it) ? ' disabled' : '') + '>↻ ' + fmt(rrCost(it)) + '</button></div>'; });
  if (it.set && SETBY[it.set]) {
    const S_ = SETBY[it.set], have = setCounts(P.equip)[it.set] || 0;
    h += '<div class="sethd" style="color:' + S_.color + '">Комплект «' + S_.n + '» · одягнено ' + have + '/6</div>';
    for (const t of [2, 4, 6]) h += '<div class="setb' + (have >= t ? ' on' : '') + '">(' + t + ') ' + S_.bonus[t].d + '</div>';
  }
  return h + '</div>';
}
function compareHtml(it) {
  const s = slotOf(it), cur = P.equip[s];
  if (cur && cur.uid === it.uid) return '';
  const a = calcStats(P.equip, {}), b = calcStats(Object.assign({}, P.equip, { [s]: it }), {});
  const rows = [['atk', 'Атака', 0], ['def', 'Захист', 0], ['hp', 'Здоров\'я', 0], ['aps', 'Атак/с', 2], ['crit', 'Крит. шанс', 'p'], ['critDmg', 'Крит. шкода', 'p'], ['luck', 'Удача', 'p'], ['lifesteal', 'Життєкр.', 'p'], ['regen', 'Відновл./с', 1]];
  let h = '<div class="cmp"><div class="dim">Якщо одягнути:</div>';
  for (const r of rows) {
    const d = b[r[0]] - a[r[0]]; if (Math.abs(d) < (r[2] === 'p' ? .0005 : r[2] === 2 ? .005 : .05)) continue;
    const txt = r[2] === 'p' ? (d > 0 ? '+' : '') + (d * 100).toFixed(1) + '%' : (d > 0 ? '+' : '') + d.toFixed(r[2] || 0);
    h += '<span class="' + (d > 0 ? 'pos' : 'neg') + '">' + r[1] + ' ' + txt + '</span> ';
  }
  const rt = rating(Object.assign({}, P.equip, { [s]: it })) / rating(P.equip) - 1;
  return h + '<div class="' + (rt >= 0 ? 'pos' : 'neg') + '">Загальна сила: ' + (rt >= 0 ? '+' : '') + (rt * 100).toFixed(1) + '%</div></div>';
}
function findItem(uid) { for (const s of SLOTS) if (P.equip[s] && P.equip[s].uid === uid) return [P.equip[s], true]; const it = P.bag.find(i => i.uid === uid); return it ? [it, false] : [null, false]; }
let bagScroll = 0;
function renderInv() {
  const sc = $('modalBox').querySelector('.bag'); if (sc) bagScroll = sc.scrollTop;
  const S = R ? calcStats(P.equip, {}) : calcStats(P.equip, {});
  const slots = SLOTS.map(s => { const it = P.equip[s]; return '<button class="slot' + (ui.sel === (it && it.uid) && it ? ' sel' : '') + '" ' + (it ? 'data-a="sel" data-u="' + it.uid + '" style="--r:' + RARITY[it.rar].color + ';border-color:' + RARITY[it.rar].color + '"' : 'disabled') + '>' + (it ? '<img src="' + itemURL(it) + '">' : '<span>' + SLOT_NAME[s] + '</span>') + (slotLv(s) ? '<i>+' + slotLv(s) + '</i>' : '') + (it && it.set ? '<em class="sd" style="background:' + SETBY[it.set].color + '"></em>' : '') + '</button>'; }).join('');
  const bag = P.bag.slice().sort((a, b) => b.rar - a.rar || b.ilvl - a.ilvl).map(it => '<button class="tile' + (ui.sel === it.uid ? ' sel' : '') + (it.rar >= 3 ? ' hi' + it.rar : '') + '" data-a="sel" data-u="' + it.uid + '" style="--r:' + RARITY[it.rar].color + ';border-color:' + RARITY[it.rar].color + '" title="' + it.name + '"><img src="' + itemURL(it) + '">' + (betterThanEquipped(it) ? '<u>▲</u>' : '') + (it.set ? '<em class="sd" style="background:' + SETBY[it.set].color + '"></em>' : '') + '</button>').join('');
  let detail = '<p class="hint">Торкнись предмета, щоб побачити характеристики.</p>';
  const [sel, isEq] = ui.sel ? findItem(ui.sel) : [null, false];
  if (sel) {
    detail = itemCard(sel, isEq) + (isEq ? '' : compareHtml(sel)) + '<div class="btns">' +
      (isEq ? '<button class="btn" data-a="unequip" data-u="' + sel.uid + '">Зняти</button>' : '<button class="btn big" data-a="equip" data-u="' + sel.uid + '">Одягнути</button>') +
      (isEq ? '' : '<button class="btn" data-a="sell" data-u="' + sel.uid + '">Продати · ' + fmt(sellPrice(sel)) + ' з.</button>') + '</div>';
  } else ui.sel = null;
  const forge = '<div class="forgep"><div class="dim">Кузня слотів (рівень діє на будь-яку річ у слоті) · ліміт +' + slotCap() + '</div>' + SLOTS.map(sl => { const lv = slotLv(sl), full = lv >= slotCap(), c = upCost(sl); return '<button class="btn" data-a="upg" data-s="' + sl + '"' + (full || P.gold < c ? ' disabled' : '') + '>' + '<b>' + SLOT_NAME[sl] + ' +' + lv + '</b><br>' + (full ? (lv >= MAXUP ? 'макс.' : 'ліміт акту') : '→ +' + (lv + 1) + ' · ' + fmt(c) + ' з.') + '</button>'; }).join('') + '</div>';
  const html = '<div class="invhead"><h2>Спорядження</h2><div class="gold" title="Золото"><b>' + fmt(P.gold) + '</b></div><button class="x" data-a="close">✕</button></div>' +
    '<div class="inv"><div class="inv-l"><div class="eq"><canvas id="prev" width="112" height="112"></canvas><div class="slots">' + slots + '</div></div>' +
    forge + '<div class="stats">' + statLines(S).map(l => '<div><span>' + l[0] + '</span><b>' + l[1] + '</b></div>').join('') + '</div>' + setPanel() + '</div>' +
    '<div class="inv-r"><div class="tools"><button class="btn" data-a="best">Одягнути найкраще</button><button class="btn" data-a="junk">Продати непотріб</button><span class="dim">' + P.bag.length + ' / ' + MAXBAG + '</span></div>' +
    '<div class="bag">' + (bag || '<p class="hint" style="grid-column:1/-1;margin:8px 0">Сумка порожня. Бий ворогів і відкривай скрині.</p>') + '</div><div class="detail">' + detail + '</div></div></div>';
  openModal(html, 'invbox'); ui.inv = true; ui.panel = 'inv';
  const nb = $('modalBox').querySelector('.bag'); if (nb) nb.scrollTop = bagScroll;
  const pv = $('prev'); if (pv && use3d()) heroPreview(pv); else if (pv) { const g = pv.getContext('2d'); g.imageSmoothingEnabled = REALG; g.fillStyle = '#2a2230'; g.fillRect(0, 0, 112, 112); const s = SPR.humanoid(heroLook(), { idle: 0 }); g.imageSmoothingEnabled = (s.sc || 1) > 1; g.drawImage(s.c, 56 - s.ax * 3 + 4, 104 - s.ay * 3, s.c.width * 3 / (s.sc || 1), s.c.height * 3 / (s.sc || 1)); }
}
let pvT = 0, pvDrag = 0;
function heroPreview(cv, own, face) {
  const q = Math.min(2, devicePixelRatio || 1), rc = cv.getBoundingClientRect(); cv.width = Math.max(60, Math.round((cv.clientWidth || 112) * q)); cv.height = Math.max(60, Math.round((cv.clientHeight || 160) * q)); const look = own || heroLook(); let last = performance.now(), drag = null; const id = ++pvT;
  cv.onpointerdown = e => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (x) {} }; cv.onpointermove = e => { if (drag != null) { pvDrag += (e.clientX - drag) * .02; drag = e.clientX; } }; cv.onpointerup = cv.onpointercancel = () => { drag = null; };
  (function f(now) { if (id !== pvT || !cv.isConnected) return; const dt = Math.min(.06, Math.max(.001, (now - last) / 1000)); if (dt > .024 || now === last) { last = now; const d = pvDrag; pvDrag = 0; try { G3.preview(cv, look, dt, d, face); } catch (e) { return; } } requestAnimationFrame(f); })(last);
}
function setPanel() {
  const c = setCounts(P.equip), ids = Object.keys(c);
  if (!ids.length) return '<div class="setp dim">Комплекти: збери 2, 4 або 6 предметів одного комплекту для бонусів.</div>';
  return '<div class="setp">' + ids.map(id => { const S_ = SETBY[id]; return '<div style="color:' + S_.color + '"><b>' + S_.n + ' ' + c[id] + '/6</b></div>' + [2, 4, 6].map(t => '<div class="setb' + (c[id] >= t ? ' on' : '') + '">(' + t + ') ' + S_.bonus[t].d + '</div>').join(''); }).join('') + '</div>';
}
function equipItem(uid, quiet) {
  const i = P.bag.findIndex(x => x.uid === uid); if (i < 0) return;
  const it = P.bag[i], s = slotOf(it), old = P.equip[s];
  P.bag.splice(i, 1); if (old) P.bag.push(old); P.equip[s] = it;
  afterGear(); if (!quiet) { ui.sel = it.uid; snd('equip'); }
}
function afterGear() { gearDot(0); if (R) refreshStats(true); save(); }

const actions = {
  perk(d) { choosePerk(R.offers[+d.i].id); },
  fork(d) { applyFork(+d.i); closeModal(); R.state = 'run'; toast('Обрано: <b>' + FORK_OPTIONS[+d.i].n + '</b>', 'big'); },
  rank() { showRank(); },
  tzoom(d) { if (use3d()) { c3.zoom = clamp(c3.zoom * (+d.d > 0 ? 1.22 : 1 / 1.22), .6, 2.2); return; } ui.tz = clamp(tzv() * (+d.d > 0 ? 1.3 : 1 / 1.3), 1, 4.5); tzApply(); },
  rankback() { if (R && R.endModal && (R.state === 'victory' || R.state === 'dead')) openModal(R.endModal); else closeModal(); },
  promote() { const nx = (P.rk | 0) + 1; if (nx >= RANKS.length || !rankOk(nx)) return; P.gold -= (RANKS[nx].req.gold || 0); P.rk = nx; snd('revive'); toast('Новий чин: <b>' + RANKS[nx].n + '</b>', 'big'); if (R) refreshStats(true); save(); checkAch(); showRank('Вітаю! Ти тепер ' + RANKS[nx].n + '. Бонуси: ' + rankBonusTxt(nx)); },
  arena() { if (!arenaOpen()) { toast('Герць відкриється після 3 рівня', 'big'); return; } closeModal(); startArena(); },
  next() { const n = R.n; if (!gateOk(n + 1)) { showRank('Щоб іти до рівня ' + (n + 1) + ', потрібен чин: ' + RANKS[rankReq(n + 1)].n); return; } EXT.sceneFor(n, () => { closeModal(); P.stage = n + 1; startRun(P.stage); }); },
  wear(d) { autoEquipBest(); snd('equip'); actions.again(d); },
  again(d) { closeModal(); P.stage = +d.n; startRun(P.stage, d.h ? { hard: 1 } : null); },
  hardtoggle() { ui.hard = !ui.hard; showMap(); },
  inv() { renderInv(); }, close() { closeModal(); }, skills() { showSkills(); }, camp() { showCamp(); }, journal() { showJournal(); }, howto() { showHowto(); }, menu() { showMenu(); }, map() { showMap(); },
  build(d) { if (tryBuild(d.id)) showCamp(); }, wonder() { if (buildWonder()) showCamp(); },
  jtab(d) { jtab = d.t; $('modalBox').scrollTop = 0; showJournal(); },
  csk(d) { if (!COMBAT_IDS.includes(d.id) || sm(d.id) >= 3 || smFree() < 1) { snd('hurt'); return; } P.sm = P.sm || {}; P.sm[d.id] = sm(d.id) + 1; snd('select'); save(); showSkills(); },
  cskr() { P.sm = {}; snd('anvil'); save(); showSkills(); },
  skill(d) {
    const s = SKILL[d.id], b = SKILL_TREE.find(x => x.id === s.branch), r = skillRank(s.id);
    if (r >= s.max || freePts() < 1 || skillLocked(s, b)) { snd('hurt'); return; }
    P.skills[s.id] = r + 1; snd('select'); if (R) refreshStats(true); save(); showSkills();
  },
  respec() { const c = 30 * P.lv; if (!spentPts() || P.gold < c) return; P.gold -= c; P.skills = {}; if (R) refreshStats(true); save(); snd('anvil'); showSkills(); },
  play() { SND.unlock(); P.seen = true; const go = () => { closeModal(); startRun(P.stage); save(); }; if (P.stage === 1 && P.maxStage === 1) EXT.sceneFor(0, go); else go(); },
  sel(d) { ui.sel = d.u; renderInv(); const dt = document.querySelector('.detail'); if (dt && matchMedia('(orientation:portrait)').matches) dt.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
  equip(d) { equipItem(d.u); renderInv(); },
  unequip(d) { const [it] = findItem(d.u); if (!it) return; const s = slotOf(it); P.equip[s] = null; P.bag.push(it); afterGear(); renderInv(); },
  sell(d) { const [it] = findItem(d.u); if (!it) return; P.bag.splice(P.bag.indexOf(it), 1); P.gold += sellPrice(it); ui.sel = null; snd('coin'); save(); renderInv(); },
  reroll(d) { const [it] = findItem(d.u); if (!it) return; const i = +d.i, c = rrCost(it); if (!it.aff[i] || P.gold < c) return; P.gold -= c; it.aff[i] = rollAff(slotOf(it), it.ilvl, it.rar, it.aff.map(a => a.k)); it.rr = (it.rr | 0) + 1; it.name = itemName(it); snd('anvil'); afterGear(); renderInv(); },
  upg(d) { const sl = d.s; if (!SLOTS.includes(sl) || slotLv(sl) >= slotCap()) return; const c = upCost(sl); if (P.gold < c) return; P.gold -= c; P.slotUp[sl] = slotLv(sl) + 1; EXT.qEv('forge'); P.st.forges = (P.st.forges || 0) + 1; P.st.maxUp = Math.max(P.st.maxUp | 0, P.slotUp[sl]); snd('anvil'); afterGear(); renderInv(); },
  best() { const ch = autoEquipBest(), s = setSummary(); renderInv(); toast(ch ? 'Одягнено найкраще' + (s ? ' · комплект: ' + s : '') : 'Це вже найкраще з того, що є', 'dim'); snd(ch ? 'equip' : 'click'); },
  junk() {
    const cfg = bestConfig(), keep = new Set(SLOTS.map(s => cfg[s] && cfg[s].uid));
    const junk = P.bag.filter(it => !keep.has(it.uid)), gold = junk.reduce((a, it) => a + sellPrice(it), 0);
    if (!junk.length) { toast('Непотрібного немає', 'dim'); return; }
    const hi = junk.filter(it => it.rar >= 3).length;
    if (!confirm('Продати ' + junk.length + ' предм. за ' + fmt(gold) + ' золота?' + (hi ? '\nСеред них рідкісних/епічних/легендарних: ' + hi + '.' : '') + '\nЗалишаться одягнене й те, що входить у найкращий набір.')) return;
    const js = new Set(junk.map(i => i.uid)); P.bag = P.bag.filter(it => !js.has(it.uid)); P.gold += gold; ui.sel = null; save(); snd('coin'); renderInv(); toast('Продано ' + junk.length + ' предм. за ' + fmt(gold) + ' золота', 'dim');
  },
  look(d) { P.look = P.look || { s: 0, h: 0, b: 0 }; P.look[d.k] = clamp(+d.v | 0, 0, d.k === 's' ? SKINS.length - 1 : d.k === 'h' ? HAIRS.length - 1 : 1); if (R) refreshStats(true); looks = heroLook(); save();
    $('modalBox').querySelectorAll('[data-a="look"][data-k="' + d.k + '"]').forEach(b => { const on = +b.dataset.v === P.look[d.k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); lookPreview(); },
  ngask() {
    const k = (P.ng | 0) + 1;
    openModal('<h2>Нова гра+ · коло ' + (k + 1) + '</h2><p class="flavor">Шлях починається знову, але ти вже князь і воїн-ветеран.</p><p class="gold" style="justify-content:center;width:100%">Лишається: рівень героя, навички, спорядження, торба, поселення й чин.</p><p class="hint">Скидається: пройдені рівні (шлях знову від 1-го з новим порядком локацій), золото ділиться навпіл.<br>Вороги значно сильніші: рівні починаються зі складності, як у другій половині минулого кола, плюс здоров\'я +' + Math.round(BAL.ngHp * 100 * k) + '%, атака +' + Math.round(BAL.ngAtk * 100 * k) + '%. Нагорода: золото +' + Math.round(25 * k) + '%, у кінці кола — рідкісна здобич.</p><div class="btns"><button class="btn big" data-a="ngdo">Почати коло ' + (k + 1) + '</button><button class="btn" data-a="close">Ще ні</button></div>');
  },
  ngdo() {
    P.ng = (P.ng | 0) + 1; P.maxStage = 1; P.stage = 1; P.ord = makeOrder(); P.gold = Math.round(P.gold / 2); P.x = P.x || {}; P.x.hc = {};
    P.st = P.st || {}; P.st.laps = (P.st.laps | 0) + 1; save(); closeModal(); startRun(1); toast('Нова гра+: <b>коло ' + (P.ng + 1) + '</b>', 'big');
  },
  toggleAuto() { P.auto = !P.auto; save(); },
  exportCopy() {
    const code = encodeSave(), box = $('impBox');
    const fallback = () => { box.value = code; box.focus(); box.select(); toast('Код вставлено в поле: скопіюй його вручну', 'big'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(() => toast('Код збереження скопійовано', 'big'), fallback); else fallback();
  },
  exportFile() { downloadSave(); toast('Файл збереження завантажено', 'big'); },
  importCode() { applyImport($('impBox').value); },
  install() { if (installEv) { installEv.prompt(); installEv = null; closeModal(); } },
  reset() { if (confirm('Видалити весь прогрес і почати спочатку?')) { localStorage.removeItem(SAVE_KEY); P = newGame(); EXT.ensure(); closeModal(); R = null; looks = null; gv = null; $('goldTxt').textContent = '0'; ui.sel = null; applySnd(); updateSp(); showTitle(); } }
};
$('modalBox').addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled || el.tagName === 'SELECT' || el.tagName === 'INPUT') return; const a = actions[el.dataset.a]; if (a) { if (!['sell', 'upg', 'equip', 'perk', 'fork', 'reroll'].includes(el.dataset.a)) snd('click'); a(el.dataset); } });
$('modalBox').addEventListener('change', e => { const el = e.target; if (el.dataset.a === 'autoSell') { P.autoSell = +el.value; save(); } else if (el.dataset.a === 'ask') { P.ask = el.checked ? 1 : 0; save(); } else if (el.dataset.a === 'df') { P.df = +el.value; save(); toast('Складність «' + DIFF[P.df].n + '» почне діяти з наступного рівня', 'big'); } else if (el.dataset.a === 'gfxQ') { P.gfx = +el.value; P.q3 = 0; save(); if (use3d() && G3.setQuality) G3.setQuality(P.gfx === 0 ? 2 : 0, P); } else if (el.dataset.a === 'g3') { P.g3 = el.checked ? 1 : 0; save(); if (P.g3) load3d().then(() => { if (ui.modal) lookPreview(); }); else { pvT++; lookPreview(); } } else if (el.dataset.a === 'toggleAuto') { P.auto = el.checked; save(); } else if (el.dataset.a === 'importFile') { const f = el.files && el.files[0]; if (f) { const rd = new FileReader(); rd.onload = () => { $('impBox').value = String(rd.result); applyImport(String(rd.result)); }; rd.readAsText(f); } } else if (el.dataset.a === 'toggleSfx') { P.snd.sfx = el.checked; applySnd(); save(); snd('click'); } else if (el.dataset.a === 'vol') { P.snd.vol = +el.value / 100; applySnd(); save(); snd('click'); } else if (el.dataset.a === 'toggleMusic') { P.snd.music = el.checked; applySnd(); save(); } });
if (HAS_ICO) { document.querySelectorAll('[data-ic]').forEach(b => b.insertAdjacentHTML('afterbegin', icT(b.dataset.ic))); const rs = document.documentElement.style; rs.setProperty('--coin', 'url(' + ICO.ui.coin + ')'); rs.setProperty('--star', 'url(' + ICO.ui.star + ')'); rs.setProperty('--skull', 'url(' + ICO.ui.skull + ')'); }
$('btnInv').onclick = () => { snd('click'); if (ui.modal && !ui.inv) return; ui.inv && ui.panel === 'inv' ? closeModal() : renderInv(); };
$('btnSkills').onclick = () => { snd('click'); if (ui.modal && !ui.inv) return; ui.inv && ui.panel === 'skills' ? closeModal() : showSkills(); };
$('btnCamp').onclick = () => { snd('click'); if (ui.modal && !ui.inv) return; ui.inv && ui.panel === 'camp' ? closeModal() : showCamp(); };
$('btnMenu').onclick = () => { if (ui.modal) return; snd('click'); showMenu(); };
$('btnSnd').onclick = () => { const on = !(P.snd.sfx || P.snd.music); P.snd.sfx = P.snd.music = on; applySnd(); save(); snd('click'); };
$('btnSpeed').onclick = () => { snd('click'); ui.speed = ui.speed % 3 + 1; P.speed = ui.speed; save(); updateHud(true); };
{ const tap = (k, ev) => { ev.preventDefault(); if (ui.modal) return; if (!useSkill(k)) snd('click'); };
  for (const k of ['s', 'b', 'c']) $('sk_' + k).addEventListener('pointerdown', ev => tap(k, ev));
  /* дотик до поля бою: щит, якщо бос замахнувся, інакше удар */
  $('stage').addEventListener('pointerdown', ev => { if (R && R.cine && !ui.modal) { if (R.cine.t > .3) R.cine.t = Math.max(R.cine.t, R.cine.T - .2); return; } if (ui.modal || !R || R.state !== 'run' || (ev.target.closest && ev.target.closest('button,.pk'))) return; if (winding(R) && skReady('b')) useSkill('b'); else useSkill('s'); }); }
window.addEventListener('keydown', e => {
  if (EXT.craftT.f && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) EXT.craftT.fh(EXT.craftT.f); return; }
  if (EXT.fistT.f) { const k = { ArrowLeft: 'l', a: 'l', 'ф': 'l', ArrowRight: 'r', d: 'r', 'в': 'r', ArrowDown: 'b', s: 'b', 'і': 'b', ' ': 'p', Enter: 'z', ArrowUp: 'z' }[e.key]; if (k) { e.preventDefault(); if (!e.repeat) EXT.fistT.act(k); return; } }
  if (EXT.siegeT.s) { const S = EXT.siegeT.s; if (S.phase === 'pick' && '123'.includes(e.key)) { EXT.siegeT.pick(S, S.pick[e.key - 1]); return; } if (e.key === 'q' || e.key === 'й') { EXT.siegeT.vol(S); return; } if (e.key === 'e' || e.key === 'у') { EXT.siegeT.oil(S); return; } }
  if (EXT.raceT.r) { const k = { ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', ' ': 'u' }[e.key]; if (k) { e.preventDefault(); EXT.raceT.act(k); return; } }
  if (!ui.modal && R && R.state === 'run' && !e.repeat) { const k = { ' ': 's', q: 's', 'й': 's', w: 'b', 'ц': 'b', e: 'c', 'у': 'c' }[e.key.toLowerCase()]; if (k) { e.preventDefault(); useSkill(k); return; } }
  if (e.key >= '1' && e.key <= '3' && R && R.state === 'event' && ui.modal) { const b = $('modalBox').querySelectorAll('.card')[+e.key - 1]; if (b) b.click(); }
  else if (e.key === 'Escape' && ui.modal && ui.inv) closeModal();
  else if ((e.key === 'i' || e.key === 'I') && R && R.state === 'run') $('btnInv').click();
  else if ((e.key === 'k' || e.key === 'K' || e.key === 'л') && R && (R.state === 'run' || ui.inv)) $('btnSkills').click();
  else if ((e.key === 'c' || e.key === 'C') && R && (R.state === 'run' || ui.inv)) $('btnCamp').click();
  else if ((e.key === 'j' || e.key === 'J') && R && R.state === 'run' && !ui.modal) showJournal();
  else if ((e.key === 'm' || e.key === 'M') && R && R.state === 'run' && !ui.modal) showMap();
});

/* ---------- головний цикл ---------- */
let last = performance.now(), acc = 0, saveT = 0, achT = 0;
/* 3D вантажиться лише тоді, коли його ввімкнули: three.js і сцена не потрібні звичайній графіці */
let g3Load = null;
function load3d() {
  if (typeof G3 !== 'undefined' && G3) return Promise.resolve();
  if (g3Load) return g3Load; const one = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + (VER === '?' ? '' : '?v=' + VER); s.onload = ok; s.onerror = () => { s.remove(); no(new Error('net')); }; document.head.appendChild(s); });
  const get = (src, n = 0) => one(src).catch(e => { if (n > 2) throw e; return new Promise(ok => setTimeout(ok, 1500 * (n + 1))).then(() => get(src, n + 1)); });
  /* збій не чіпає вибір гравця (P.g3): 3D спробує запуститися наступного разу */
  return g3Load = get('three.min.js').then(() => get('biomes3d.js')).then(() => get('scene3d.js')).then(() => { if (typeof G3 === 'undefined' || !G3) throw new Error('webgl'); }).catch(e => { const net = e && e.message === 'net'; if (net) g3Load = null; toast(net ? '3D не завантажилося через поганий зв’язок: поки що звичайна графіка' : '3D на цьому пристрої не запустилося: лишаю звичайну графіку', 'dim'); });
}
function snapPos() { if (typeof G3 !== 'undefined' && G3 && G3.on) G3.snap(R); }
let perfN = 0, perfSum = 0, perfDone = false;
let moodT = 0, stepT = 0, idleN = 0;
function curMood() {
  if (!R) return 'camp';
  if (R.state === 'victory') return 'victory';
  const gm = EXT.gameMood(); if (gm) return gm;
  if (ui.modal || ui.panel === 'camp' || ui.panel === 'fun' || R.state === 'dead') return 'camp';
  const h = R.hero; if (!h) return 'travel';
  let near = false;
  for (const e of R.en) { if (e.hp <= 0) continue; if (e.boss) return 'boss'; if (Math.abs(e.x - h.x) < 130) near = true; }
  return near ? 'battle' : 'travel';
}
let lastDraw = 0;
function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  /* автоналаштування: якщо на пристрої вже перші секунди гри важко (<~22 кадр/с), знижуємо якість графіки */
  if (!perfDone && R && !ui.modal && !document.hidden && P.gfx > 0 && dt > 0 && !(typeof G3 !== 'undefined' && G3 && G3.on)) { perfN++; if (perfN > 40) { perfSum += dt; if (perfN === 220) { const av = perfSum / 180; perfN = 0; perfSum = 0; if (av > (P.gfx > 1 ? .036 : .046)) { P.gfx--; save(); toast('Пристрій слабкий: якість графіки знижено до «' + ['Звичайна', 'Висока'][P.gfx] + '». Змінити можна в меню.', 'dim'); if (P.gfx === 0) perfDone = true; } else perfDone = true; } } }
  if (R && R.cine && !ui.modal && !document.hidden) { R.cine.t += dt; if (R.cine.t >= R.cine.T || R.cine.e.hp <= 0) R.cine = null; }   // вихід боса: бій чекає
  else if (R && !ui.modal && !document.hidden) {
    if (R.kc > 0) { R.kc -= dt; if (R.hs > .03) R.hs = .03; }
    acc += dt * (R.kc > 0 ? .25 : ui.speed > 1 && !P.ask && skReady('b') && winding(R) ? 1 : ui.speed);   // важкий удар боса завжди йде у звичайному темпі, щоб устигнути закритися
    let g = 0; while (acc >= TICK && g++ < 12) { if (R && P.g3) snapPos(); step(TICK); acc -= TICK; }
    if (acc > TICK * 12) acc = 0;
  }
  moodT -= dt; if (moodT <= 0) { moodT = .5; try { SND.mood(curMood()); } catch (e) {} }
  saveT += dt; if (saveT > 8) { saveT = 0; save(); }
  achT += dt; if (achT > 1.5) { achT = 0; checkAch(); EXT.compNews(); }
  tickGold(dt); idleN = ui.modal ? (idleN + 1) % 5 : 0; if (!idleN && !ui.hunt && now - lastDraw > 10.5) { lastDraw = now; render(); } updateHud();   // на екранах 120 Гц малюємо 60 разів: телефон менше гріється
  requestAnimationFrame(frame);
}

/* ---------- запуск ---------- */
resizeView(); window.addEventListener('resize', resizeView); window.addEventListener('orientationchange', () => setTimeout(resizeView, 200));
if (window.ResizeObserver) new ResizeObserver(resizeView).observe($('stage'));
if (P.g3 && !window.__TEST) load3d();
ui.speed = P.speed || 1; applySnd(); updateSp();
window.addEventListener('beforeunload', save); window.addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
EXT.install(actions);
if (!window.__TEST) { offlineMsg = EXT.offline() || ''; try { window.__boot = 1; startRun(Math.max(1, P.stage), { noOmen: 1 }); } catch (e) { } window.__boot = 0; if (R) R.state = 'run'; showTitle(); requestAnimationFrame(frame); }

/* ---------- сервісне: тест балансу ---------- */
window.__G = {
  get P() { return P; }, set P(v) { P = v; }, get R() { return R; }, useSkill, skReady, winding, DIFF, startArena, arenaDone, arenaEnd, smFree, smPts, smXp, newGame, startRun, step, calcStats, rating, autoEquipBest, xpNeed, genItem, mkItem, ui, STAGE_N: () => STAGES.length,
  simStage(n, maxT) {
    startRun(n, { auto: true }); const t0 = R.t; maxT = maxT || 600;
    while (R.state === 'run' || ((R.state === 'victory' || R.state === 'dead') && !R.shown)) { step(TICK); if (R.state === 'victory' || R.state === 'dead') { R.shown = true; } if (R.t > maxT) break; }
    const won = R.state === 'victory'; if (won && n === P.maxStage) P.maxStage = n + 1;
    return { won, t: R.t - t0, kills: R.kills, gold: R.gold, lv: P.lv, perks: R.perks.length, hpLeft: R.hero.hp / R.hero.max };
  },
  setSpeed(s) { ui.speed = s; }, BAL, encodeSave, decodeSave, normalizeSave, freePts, spentPts, SKILL,
  setP(p) { P = p; }, showTitle, showVictory, showDefeat, gearGain, wonders, buildWonder, showMenu, spawnEnemy, itemCard, compareHtml, itemURL, heroLook, resizeView, render, get view() { return view; }, BASE, BASES, SLOTS, bestConfig, setCounts, setMods, checkAch, tryBuild, campCost, campLv, campTotal, ACH, SETS, showCamp, showJournal, renderInv,
  botTurn() {
    P.auto = true; P.autoSell = 0; autoEquipBest(); P.sm = P.sm || {}; for (const id of ['sp', 'sc', 'cr', 'bh', 'ch', 'sw', 'br', 'cl', 'bg']) while (smFree() > 0 && sm(id) < 3) P.sm[id] = sm(id) + 1;
    const pr = ['str', 'skin', 'vital', 'aim', 'fury', 'haste', 'recover', 'iron', 'blood', 'thorns', 'gold', 'wrath', 'phoenix', 'learn', 'lucky'];
    for (let g2 = 0; g2 < 60 && freePts() > 0; g2++) { let did = false; for (const id of pr) { const s = SKILL[id], b = SKILL_TREE.find(x => x.id === s.branch); if (skillRank(id) < s.max && branchPts(b) >= s.tier * TIER_PTS) { P.skills[id] = skillRank(id) + 1; did = true; break; } } if (!did) break; }
    { const cfg = bestConfig(), keep = new Set(SLOTS.map(s => cfg[s] && cfg[s].uid)); P.bag = P.bag.filter(it => { if (!keep.has(it.uid)) { P.gold += sellPrice(it); return false; } return true; }); }
    checkAch(); for (let k = 0; k < 40; k++) { const o = BUILDINGS.filter(b => campCanBuild(b.id)).sort((a, b) => campCost(a.id) - campCost(b.id))[0]; if (!o || P.gold < campCost(o.id) * 2.2 || !tryBuild(o.id)) break; } while (WONDERS[wonders()] && P.gold > WONDERS[wonders()].c * 1.3 && buildWonder()); EXT.ensure(); while (EXT.compOf() && (P.x.cm | 0) < 10 && P.gold > 250 * Math.pow(1.7, P.x.cm | 0) * 4) { P.gold -= 250 * Math.pow(1.7, P.x.cm | 0); P.x.cm = (P.x.cm | 0) + 1; }
    let g = 0; while (g++ < 60) {
      let best = null, bc = 1e18;
      for (const s of SLOTS) { if (slotLv(s) < slotCap() && upCost(s) <= P.gold && upCost(s) < bc) { bc = upCost(s); best = s; } }
      if (!best) break; P.gold -= upCost(best); P.slotUp[best] = slotLv(best) + 1;
    }
  },
};

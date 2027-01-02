// «Лінія обвалу»: сцена, камера, дотики, меню, збереження.
import * as T from 'three';
import { U, modelMaterial, TAU } from './geo.js';
import * as R from './rules.js';
import { build, NAMES, ERA } from './levels.js';
import { World, LOOK, LZ } from './world.js';
import { ITEMS, model, payload } from './arsenal.js';
import { Stage3D, Puffs, Aim } from './fx.js';
import * as S from './audio.js';
import * as C from './custom.js';
import * as L from './run.js';
import { MEDALS } from './medals.js';
import { PUZ, FRAGILE, openTo, pay as puzPay } from './puzzle.js';
import * as SG from './siege.js';
import * as DU from './duel.js';
import { TRAILS, PAINTS, paint, burst } from './wear.js';
import { daily, key, before, STARS, starsOf } from './daily.js';
const $ = id => document.getElementById(id), KEY = 'obval.save.v1', clamp = (v, a, b) => v < a ? a : v > b ? b : v, damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), rnd = (a, b) => a + Math.random() * (b - a);
const STAR = '<svg class="star" viewBox="0 0 24 24"><path d="m12 2.500 2.900 6.100 6.700.800-4.900 4.600 1.300 6.600L12 17.300l-6 3.300 1.300-6.600-4.900-4.600 6.700-.8z"/></svg>'.replace(/00\b/g, '');
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m > 1 && m < 5 && (h < 12 || h > 14) ? b : c; };

/* ---------- збереження ---------- */
const st = { coins: 0, buy: {}, model: 0, loc: 0, open: 0, best: [], sound: true, seen: 0, board: null, goals: [], day: null, streak: null, boom: 0, music: true, megaSeen: 0, trail: 0, paint: 0, own: [1, 1], mine: '', charge: 0, arm: true, stat: {}, medals: 0, run: null, runBest: 0, puz: [], sg: [], mv: 1, tut: 0 };
function load() {
  let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!d || typeof d !== 'object') return;
  const int = (v, a, b) => clamp(Math.floor(+v) || 0, a, b);
  st.coins = int(d.coins, 0, 1e7); if (d.buy && typeof d.buy === 'object') for (let t = 1; t <= R.LAST; t++) if (Array.isArray(d.buy[t]) && d.buy[t].length === 3) st.buy[t] = d.buy[t].map(v => int(v, 0, R.LIMIT));
  st.open = int(Math.max(+d.open || 0, Array.isArray(d.best) ? d.best.reduce((a, b, i) => b ? i + 1 : a, 0) : 0), 0, NAMES.length - 1); st.loc = int(d.loc, 0, st.open); st.model = int(d.model, 0, 29); if (R.track(st.model) > R.nextTier(st.buy)) st.model = 0;
  st.best = Array.isArray(d.best) ? NAMES.map((_, i) => d.best[i] && typeof d.best[i] === 'object' ? { s: int(d.best[i].s, 0, 3), f: int(d.best[i].f, 0, 100) } : null) : []; st.sound = d.sound !== false; st.seen = int(d.seen, 0, 9); st.board = d.board && d.board.loc === st.loc && Array.isArray(d.board.hp) ? d.board : null;
  st.goals = NAMES.map((_, i) => int(d.goals && d.goals[i], 0, 7)); st.boom = int(d.boom, 0, 1); st.music = d.music !== false; st.mine = C.decode(d.mine) ? d.mine : ''; st.charge = int(d.charge, 0, R.MEGA.need); st.megaSeen = int(d.megaSeen, 0, 1); st.specSeen = int(d.specSeen, 0, 1); st.tut = int(d.tut ?? (st.seen > 1 || st.best.some(b => b) ? 3 : 0), 0, 3); st.medals = int(d.medals, 0, 2 ** MEDALS.length - 1); st.runBest = int(d.runBest, 0, 999); st.sg = NAMES.map((_, i) => int(d.sg && d.sg[i], 0, 99)); st.puz = PUZ.map((_, i) => int(d.puz && d.puz[i], 0, 100)); for (const k of ['booms', 'fell', 'chain', 'bigBoom', 'mega', 'built', 'streak', 'smash', 'spec', 'duel']) st.stat[k] = int(d.stat && d.stat[k], 0, 1e7); if (d.run && typeof d.run === 'object') st.run = { seed: int(d.run.seed, 1, 1e6), k: int(d.run.k, 1, 999), stock: int(d.run.stock, 0, 99), score: int(d.run.score, 0, 1e6) }; st.own = [0, 1].map(k => int(d.own && d.own[k], 0, 255) | 1); st.trail = int(d.trail, 0, 7); st.paint = int(d.paint, 0, 7); if (!(st.own[0] >> st.trail & 1)) st.trail = 0; if (!(st.own[1] >> st.paint & 1)) st.paint = 0; const K = /^\d{4}-\d\d-\d\d$/; if (d.day && K.test(d.day.k)) st.day = { k: d.day.k, f: int(d.day.f, 0, 100), s: int(d.day.s, 0, 3) }; if (d.streak && K.test(d.streak.last)) st.streak = { n: int(d.streak.n, 0, 9999), last: d.streak.last };
  if (!d.mv) for (let i = 19; i < MEDALS.length; i++) if (stat(MEDALS[i][2]) < MEDALS[i][3]) st.medals &= ~(1 << i); // у версіях 10–12 номери нових медалей зсунулись
}
function save() { if (B && !day) st.board = B.left ? { loc: st.loc, hp: B.hp.slice(), shots: B.shots, fell: B.fell, broke: B.broke, chain: B.chain, booms: B.booms, top: B.top } : null; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} }

/* ---------- рендер ---------- */
let ren; try { ren = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { $('msg').textContent = 'Цей браузер не зміг увімкнути 3D. Оновіть сторінку або відкрийте гру в Chrome.'; throw e; }
ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.02; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.shadowMap.autoUpdate = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, .5, .3, 320), world = new World(scene), stage = new Stage3D(scene), puffs = new Puffs(scene), aim = new Aim(scene), mmat = modelMaterial(false, true);
const flashL = new T.PointLight(0xffb060, 0, 7, 1.6); scene.add(flashL);
// щаблі якості: щільність точок, тінь
const Q = [[2, 2048, 1], [1.6, 1024, 1], [1.3, 1024, .8], [1.1, 512, .6], [.9, 512, .45], [.75, 0, .3]]; let q = 0, qLock = false, qT = 0, qN = 0, qPrev = 0;
function setQ(n, keep) { q = clamp(n, 0, Q.length - 1); const [d, s, k] = Q[q]; world.detail(k); ren.setPixelRatio(Math.min(d, devicePixelRatio || 1)); ren.shadowMap.enabled = s > 0; if (world.sun) { world.sun.castShadow = s > 0; if (s && world.sun.shadow.mapSize.x !== s) { world.sun.shadow.mapSize.set(s, s); if (world.sun.shadow.map) { world.sun.shadow.map.dispose(); world.sun.shadow.map = null; } } } ren.shadowMap.needsUpdate = true; stage.lim = q > 2 ? .6 : 1; if (keep) try { localStorage.setItem('obval.q2', q); } catch {} size(); }
function size() { const w = innerWidth, h = innerHeight; ren.setSize(w, h, false); cam.aspect = w / h; const tan = 3.42 / 13.9; cam.fov = clamp(2 * Math.atan(tan / cam.aspect) * 180 / Math.PI, 33, 58); cam.updateProjectionMatrix(); }

/* ---------- стан ---------- */
let day = null, queue = [], B = null, gun = null, ammo = null, loadShow = null, mode = 'title', cand = 0, target = -1, at = new T.Vector3(), fly = null, reload = 0, held = false, slow = 0, shake = 0, time = 0, done = false, hotList = [], lastFell = 0;
const view = { yaw: 0, pitch: 0, zoom: 1, ty: 0, tp: 0, tz: 1, shop: 0, punch: 0 }, pos = new T.Vector3(), look = new T.Vector3(), pA = new T.Vector3(), lA = new T.Vector3();
let spec = 0; const ICON = {1:'<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.5 4 12 6.5 14.500 4M9.500 20l2.5-2.5 2.5 2.5"/>',2:'<path d="M3 9h8v6H3zM11 7.5 21 12l-10 4.5zM14 9l1 5M17 10.300l.6 3"/>',3:'<circle cx="8.500" cy="15.500" r="5"/><path d="M12.500 11 20 3.500M14.500 14.500 20.500 8.500M9 9.500 14.500 4"/>',0:'<path d="M12 3l2.300 6.700L21 12l-6.700 2.300L12 21l-2.300-6.700L3 12l6.700-2.300z"/>'}; // особливий снаряд на наступний постріл
const specOn = () => !day && st.open >= R.SPEC_FROM;
const mega = () => !day && !spec && st.arm && st.charge >= R.MEGA.need; // могутній постріл готовий і ввімкнений
const gm = () => day ? day.item : st.model, tier = () => R.track(gm()), ranks = () => day ? day.ranks : R.ranks(st.buy, tier());
// відкладені події ланцюга: барила спрацьовують одне за одним
const later = (t, fn) => t > 0 ? queue.push({ t, fn }) : fn();
let try_ = []; // приміряні, але ще не куплені слід і фарба
function setGun(i) { if (gun) { scene.remove(gun.group); gun.dispose(); } gun = model(i, mmat); gun.id = i; gun.group.position.set(0, world.ground(0, LZ) - .01, LZ); gun.group.scale.setScalar(i === 9 ? .9 : 1.12); gun.group.rotation.y = -.08; scene.add(gun.group); paint(try_[1] ?? st.paint, i < 5); if (ammo) { scene.remove(ammo); ammo.geometry.dispose(); } loadShow = payload(i, mmat); loadShow.scale.setScalar(.92); gun.socket.add(loadShow); ammo = payload(i, mmat); ammo.visible = false; ammo.scale.setScalar(1.2); if (fly) { fly = null; } scene.add(ammo); gun.ammo = ammo; gun.t = 9; ren.shadowMap.needsUpdate = true; }

function setup(parts, look, scale) { spec = 0; snapN = snapT = 0; snapC = null;
  done = false; fly = null; target = -1; hotList = []; held = false; slow = 0; queue = []; world.build(look); setQ(q); B = R.newBoard(parts, day ? 0 : st.loc, scale); stage.load(parts, world); puffs.clear(); $('pops').textContent = '';
  if (gun) gun.group.position.y = world.ground(0, LZ) - .01; S.ambience(LOOK[look].fly === 'rain' ? 'rain' : LOOK[look].sea ? 'sea' : LOOK[look].fall ? 'fall' : 'wind'); S.tune(look);
}
function front() { const P = B.parts, f = P.map((p, j) => j).filter(j => B.hp[j] > 0 && P[j].p[1] < 1.4 && !P[j].boom).sort((a, c) => (P[c].p[2] - Math.abs(P[c].p[0]) * .4) - (P[a].p[2] - Math.abs(P[a].p[0]) * .4)); aimPart(f[0] ?? nearest(at)); ren.shadowMap.needsUpdate = true; hud(); save(); }
function openMine(code) { const c = C.decode(code); if (!c) return false; day = C.make(c); if (!day.parts.length) { day = null; return false; } day.friend = code !== st.mine; setup(day.parts, day.look, day.scale); setGun(day.item); front(); return true; }
// «Лавина»
let run = null;
function runStage() { st.run = { ...run }; day = L.stage(run.seed, run.k); day.run = true; run.stock += day.give; day.shots = run.stock; setup(day.parts, day.look, day.scale); B.auto = true; B.crumbs = L.CRUMBS; setGun(day.item); front(); save(); }
function openRun(fresh) { run = !fresh && st.run ? { ...st.run } : { seed: 1 + Math.random() * 1e6 | 0, k: 1, stock: L.START, score: 0 }; runStage(); }
function runNext() { if (!day || !day.run || !done) return; if (mode !== 'play') return setTimeout(runNext, 400); run.score += B.parts.length; run.stock = day.shots - B.shots; run.k++; const had = run.stock; runStage(); toast(`Споруда ${run.k}: +${day.give} ${plural(day.give, 'постріл', 'постріли', 'пострілів')}`); S.star(Math.min(2, had >> 2)); }
// головоломка k: одна деталь за постріл, шукаємо найслабше місце
let fails = 0;
function openPuz(k, hint) { const [code, n, goal, sol] = PUZ[k]; day = C.make(C.decode(code), false); day.custom = false; day.puz = k; day.goal = goal; day.shots = n; setup(day.parts, day.look, FRAGILE); B.pure = true; B.auto = false; setGun(day.item); front(); if (hint) { aimPart(sol[0]); toast('Почніть звідси'); } }
const puzN = () => PUZ.filter((p, i) => (st.puz[i] || 0) >= p[2]).length, puzNext = () => { const o = openTo(st.puz); for (let i = 0; i < PUZ.length; i++) if ((st.puz[i] || 0) < PUZ[i][2] && i <= o) return i; return 0; };
function puzList() { const o = openTo(st.puz); $('pzN').textContent = `${puzN()} з ${PUZ.length}`; $('pzL').textContent = ''; PUZ.forEach((p, i) => { const b = document.createElement('button'), ok = (st.puz[i] || 0) >= p[2]; b.innerHTML = `${i + 1}<small>${'●'.repeat(p[1])}</small>`; b.className = ok ? 'ok' : day && day.puz === i ? 'sel' : ''; b.disabled = i > o; b.setAttribute('aria-label', `Головоломка ${i + 1}, ${ok ? 'розв’язана' : i > o ? 'закрита' : 'відкрита'}`); b.onclick = () => { fails = 0; openPuz(i); go('play'); }; $('pzL').append(b); }); }
function puzWin() {
  const k = day.puz, f = Math.floor((1 - B.left / B.parts.length) * 100 + 1e-6), ok = f >= day.goal, was = (st.puz[k] || 0) >= day.goal, all = puzN(); st.puz[k] = Math.max(st.puz[k] || 0, f); let p = 0; if (ok && !was) { p = puzPay(k); st.coins += p; } fails = ok ? 0 : fails + 1; save(); go('win'); checkMedals(); $('winS').innerHTML = ''; if (ok) S.star(2);
  const end = ok && puzN() === PUZ.length; $('winH').textContent = end && all < PUZ.length ? 'Усі головоломки розв’язано!' : ok ? 'Розв’язано!' : 'Ще ні'; $('winT').textContent = `Зруйновано ${f}%, треба ${day.goal}%.` + (p ? ` Нагорода: ◈ ${p}.` : '') + (ok ? '' : f > day.goal - 12 ? ' Зовсім близько: спробуйте іншу першу деталь.' : ' Огляньте споруду з боків: слабке місце не завжди попереду.');
  $('winG').textContent = ''; $('wNext').textContent = ok ? 'Наступна' : 'До списку'; $('share').hidden = ok || fails < 2; $('share').textContent = 'Показати перший постріл';
}
// проти мулярів: st.sg[i] найменше пострілів, за які споруду здолано
const sgN = () => st.sg.filter(v => v).length; let listOf = 'puz';
function openSiege(i) { day = SG.stage(i); setup(day.parts, day.look, day.scale); B.auto = false; setGun(day.item); front(); }
function sgList() { $('pzN').textContent = `${sgN()} з ${NAMES.length}`; $('pzL').textContent = ''; NAMES.forEach((n, i) => { const b = document.createElement('button'), ok = st.sg[i], can = st.best[i]; b.innerHTML = `${i + 1}<small class="w">${ok ? ok + ' ' + plural(ok, 'постріл', 'постріли', 'пострілів') : can ? 'Грати' : 'Закрито'}</small>`; b.className = ok ? 'ok' : day && day.siege === i ? 'sel' : ''; b.disabled = !can; b.setAttribute('aria-label', `${n}, ${ok ? 'мулярів переможено' : can ? 'відкрито' : 'закрито'}`); b.onclick = () => { openSiege(i); go('play'); if (!sgN()) toast('Муляри відбудовують що три постріли'); }; $('pzL').append(b); }); }
function masons(list) { let n = 0; list.forEach((i, j) => later(j * .15, () => { if (B.hp[i] <= 0) return; if (!n++) pop(`Муляри: +${list.length}`, new T.Vector3(0, 2.3, 0), 'big'); stage.revive(i, .35); S.hit('wood', false, .5); })); }
function sgWin() {
  const i = day.siege, v = 1 - B.left / B.parts.length, f = Math.floor(v * 100 + 1e-6), ok = f >= day.goal, was = st.sg[i]; let p = 0; if (ok) { if (!was) { p = SG.pay(i); st.coins += p; } st.sg[i] = Math.min(was || 99, B.shots); } save(); go('win'); checkMedals(); $('winS').innerHTML = ''; if (ok) S.star(2);
  $('winH').textContent = ok ? 'Муляри здалися!' : 'Муляри встояли'; $('winT').textContent = `Зруйновано ${f}%, треба ${day.goal}%.` + (p ? ` Нагорода: ◈ ${p}.` : '') + (ok ? ` Пострілів: ${B.shots}` + (was && was <= B.shots ? `, найкраще ${was}.` : '.') : ' Бийте туди, де впаде найбільше, одразу після того, як муляри пішли.'); $('winG').textContent = ''; const nx = st.best.findIndex((b, j) => b && !st.sg[j]); $('wNext').textContent = ok && nx >= 0 ? 'Наступна' : 'До списку'; $('share').hidden = true;
}
// дуель
const bot = () => day && day.duel && day.duel.kind && day.duel.turn === 1; let botT = 0, botGo = false;
function openDuel(kind, first) { day = DU.stage(kind, first); setup(day.parts, day.look, day.scale); B.auto = false; setGun(day.item); front(); botT = 1.4; }
function duelList() { $('pzN').textContent = ''; $('pzL').textContent = ''; DU.KINDS.forEach(([n, t], i) => { const b = document.createElement('button'); b.className = 'wide'; b.innerHTML = `${n}<small class="w">${t}</small>`; b.onclick = () => { openDuel(i, Math.random() < .5 ? 0 : 1); go('play'); toast(i && !day.duel.first ? 'Починаєте ви' : `Починає ${DU.names(i)[day.duel.first]}`); }; $('pzL').append(b); }); }
function duelTurn(dt) { if (!bot() || mode !== 'play' || fly || done || reload > 0 || queue.length) return; if (stage.active && botT > -4) { botT -= dt * .3; return; } if ((botT -= dt) > 0) return; if (!botGo) { const i = DU.pick(B, day); aimPart(i); botGo = true; botT = .75; return; } fire(); botGo = false; botT = .9; }
function duelWin() {
  const d = day.duel, [a, b] = d.pts, N = DU.names(d.kind), w = a === b ? -1 : a > b ? 0 : 1; let p = 0; if (d.kind && w === 0) { p = d.kind === 2 ? 60 + 10 * st.open : 25 + 4 * st.open; st.coins += p; if (d.kind === 2) st.stat.duel = (st.stat.duel || 0) + 1; } save(); go('win'); checkMedals(); $('winS').innerHTML = ''; if (w === 0 || (!d.kind && w > 0)) S.star(2);
  $('winH').textContent = w < 0 ? 'Нічия' : d.kind ? w ? `${N[1]} переміг` : 'Ви перемогли!' : `Перемога: ${N[w]}`; $('winT').textContent = `${N[0]}: ${a}, ${N[1]}: ${b}.` + (p ? ` Нагорода: ◈ ${p}.` : d.kind && w > 0 ? ' Не лишайте суперникові підпиляних веж: забирайте обвал першими.' : ''); $('winG').textContent = ''; $('wNext').textContent = 'До кампанії'; $('share').hidden = true;
}
const reopen = () => day.duel ? openDuel(day.duel.kind, 1 - day.duel.first) : day.siege !== undefined ? openSiege(day.siege) : day.puz !== undefined ? openPuz(day.puz) : day.run ? openRun(true) : day.custom ? openMine(day.code) : openDay();
function openDay() { day = daily(key()); setup(day.parts, day.look, day.scale); setGun(day.item); front(); }
function openLoc(i, fresh) {
  day = null; st.loc = i; if (fresh) st.board = null; const parts = build(i); setup(parts, i);
  const b = st.board; if (b && b.loc === i && b.hp.length === parts.length) { b.hp.forEach((h, j) => { h = clamp(Math.floor(+h) || 0, 0, B.max[j]); B.hp[j] = h; if (!h) { stage.hideNow(j); B.left--; } else if (h < B.max[j]) stage.damage(j, 1 - h / B.max[j]); }); B.shots = +b.shots || 0; B.fell = +b.fell || 0; B.broke = +b.broke || 0; for (const k of ['chain', 'booms', 'top']) B[k] = +b[k] || 0; if (!B.left) { openLoc(i, true); return; } }
  front(); if (teach() && !st.tut) { let b = -1, m = 0; B.parts.forEach((p, j) => { const n = p.boom && B.hp[j] > 0 ? R.forecast(B, j).length : 0; if (n > m) { m = n; b = j; } }); if (b >= 0) aimPart(b); } if (specOn() && !st.specSeen && st.coins >= R.specCost(1, i)) { st.specSeen = 1; setTimeout(() => toast('Нове: особливі снаряди за монети, кнопка із зіркою'), 900); }
}
// перша хвилина: барило, що валить вежу; потім власний приціл; потім майстерня
const teach = () => !day && st.loc === 0 && !st.best[0] && st.tut < 3;
function nearest(v) { let b = -1, d = 1e9; B.parts.forEach((p, i) => { if (B.hp[i] <= 0) return; const e = (p.p[0] - v.x) ** 2 + (p.p[1] - v.y) ** 2 * .8 + (p.p[2] - v.z) ** 2 * .6; if (e < d) { d = e; b = i; } }); return b; }
function aimPart(i, p) { target = i; if (i >= 0) { const o = stage.P[i]; if (p) at.copy(p); else { at.copy(o.p); const to = cam.position.clone().sub(o.p).normalize(), hit = stage.pick(o.p.clone().addScaledVector(to, 6), to.negate()); if (hit && hit.i === i) at.copy(hit.at); } } forecast(); }
// лінія обвалу: підсвітити те, що впаде разом із ціллю
function forecast() { for (const i of hotList) if (stage.P[i].live) stage.hot(i, 0); hotList = []; let n = 0; if (target >= 0 && B.hp[target] > 0) { let f; if (spec) { const r = R.trial(B, target, [at.x, at.y, at.z], tier(), ranks(), false, spec); f = [...new Set(r.broken.map(x => x[0]).concat(r.fallen))].filter(i => i !== target); } else f = R.forecast(B, target); n = f.length; for (const i of f) stage.hot(i, .75); stage.hot(target, .45); hotList = f.concat(target); } B.next = n; tip(); }
function tip(t) {
  const e = $('tip'); if (t) { e.className = ''; e.textContent = t; return; } if (!B || done) { e.textContent = ''; return; }
  const n = B.next || 0; e.className = n ? 'hot' : ''; const h = target >= 0 ? Math.ceil(B.hp[target] / (R.force(tier(), ranks()[0]) * (mega() ? R.MEGA.power : 1))) : 0;
  if (B.pure) { if (target < 0) { e.textContent = 'Тут порожньо. Наведіться на споруду.'; return; } const v = Math.floor((1 - (B.left - 1 - n) / B.parts.length) * 100 + 1e-6); e.className = v >= day.goal ? 'hot' : ''; e.textContent = `Цей постріл: ${n + 1} ${plural(n + 1, 'деталь', 'деталі', 'деталей')}, разом ${v}%`; return; }
  const lit = target >= 0 && B.parts[target].boom;
  if (teach()) { const t = st.tut === 0 && lit && n > 20 ? 'Тисніть «Запустити»: це барило тримає всю вежу' : st.tut === 1 && n < 2 ? 'Ведіть пальцем по споруді: жовтогарячим світиться те, що впаде' : st.tut === 2 && canBuy() && n < 2 ? 'Є монети: посильте метальника в «Майстерні»' : ''; if (t) { e.className = 'hot'; e.textContent = t; return; } }
  e.textContent = spec && target >= 0 ? `${R.SPEC[spec].n}: ${['', 'міцність довкола вдвічі менша', 'пробиває споруду наскрізь', 'падає згори й трощить стовпом'][spec]}` + (n ? `, ${n + 1} ${plural(n + 1, 'деталь', 'деталі', 'деталей')}` : '') : target >= 0 && B.parts[target].heavy ? `Важок розтрощить усе під собою` + (n ? `: ще ${n} ${plural(n, 'деталь', 'деталі', 'деталей')}` : '') : lit ? n ? `Іскристе барило забере ще ${n} ${plural(n, 'деталь', 'деталі', 'деталей')}` : 'Іскристе барило розкидає все поруч' : !st.boom && st.seen > 1 && B.parts.some((p, i) => p.boom && B.hp[i] > 0) && !n ? 'Влучте в жовтогаряче барило: воно іскристе' : n ? `Лінія обвалу: ${n} ${plural(n, 'деталь упаде', 'деталі впадуть', 'деталей упаде')} слідом` : target < 0 ? 'Тут порожньо. Наведіться на споруду.' : st.seen < 2 ? 'Наведіться пальцем на споруду й тисніть «Запустити»' : h > 1 ? `Міцність: ще ${h} ${plural(h, 'влучання', 'влучання', 'влучань')}` : '';
}

/* ---------- інтерфейс ---------- */
function hud() {
  const sh = day ? 1 - B.left / B.parts.length : R.share(B), lim = day ? day.duel ? [0, 0, 0] : day.goal ? [0, 0, day.goal / 100] : day.run ? [0, 0, 1 - L.CRUMBS] : STARS : [0, ...R.STAR[st.loc]], top = day ? 1 : 1.12 * lim[2]; $('num').textContent = day ? day.duel ? 'Дуель' : day.siege !== undefined ? 'Проти мулярів' : day.puz !== undefined ? `Головоломка ${day.puz + 1} з ${PUZ.length}` : day.run ? 'Лавина' : day.custom ? 'Своя споруда' : 'Споруда дня' : `Локація ${st.loc + 1} з ${NAMES.length}`; $('name').className = day && day.duel ? 'p' + day.duel.turn : ''; $('name').textContent = day ? day.duel ? day.duel.kind ? day.duel.turn ? 'Хід суперника' : 'Ваш хід' : DU.names(0)[day.duel.turn] : day.siege !== undefined ? NAMES[day.siege] : day.puz !== undefined ? `Зваліть ${day.goal}%` : day.run ? `Споруда ${run.k}` : day.custom ? day.friend ? 'Від друга' : 'Моя споруда' : dateOf(day.key) : NAMES[st.loc]; $('bar').firstElementChild.style.transform = `scaleX(${Math.min(1, sh / top)})`;
  ['s1', 's2', 's3'].forEach((id, k) => { const e = $(id); e.innerHTML ||= STAR; e.hidden = !lim[k]; e.style.left = lim[k] / top * 100 + '%'; e.className = sh >= lim[k] - 1e-6 ? 'on' : ''; });
  $('cnt').textContent = day && day.duel ? `${DU.names(day.duel.kind)[0]}: ${day.duel.pts[0]} · ${DU.names(day.duel.kind)[1]}: ${day.duel.pts[1]}` : day ? (day.siege !== undefined ? '' : 'Зруйновано ') + `${Math.floor(sh * 100)}%` + (day.siege !== undefined ? ` з ${day.goal}% · муляри за ${SG.EVERY - B.shots % SG.EVERY}` : day.run ? ` · рекорд ${st.runBest}` : '') : `Обвалом ${Math.round(sh * 100)}% · лишилось ${B.left}`; $('shopB').hidden = !!day; $('left').hidden = !day; if (day) $('leftN').textContent = day.duel ? `${DU.shotsLeft(day.duel, B.shots)} з ${DU.EACH}` : `${day.shots - B.shots} з ${day.shots}`; $('fire').disabled = !!(day && bot()); $('coins').textContent = '◈ ' + st.coins; $('shopB').classList.toggle('can', canBuy()); $('shopB').classList.toggle('puls', teach() && st.tut === 2 && canBuy()); $('fire').classList.toggle('puls', teach() && st.tut === 0); { const e = $('spec'); e.hidden = !specOn(); e.className = spec ? 'on' : ''; e.innerHTML = `<svg viewBox="0 0 24 24">${ICON[spec]}</svg>` + (spec ? `<span>${R.SPEC[spec].n}<small>◈ ${R.specCost(spec, st.loc)}</small></span>` : ''); } $('fire').textContent = mega() ? 'Могутній!' : 'Запустити'; const ch = Math.min(1, st.charge / R.MEGA.need), M = $('mega'); M.hidden = !!day; M.style.setProperty('--c', ch * 100 + '%'); M.className = 'ico' + (ch >= 1 ? st.arm ? ' rdy' : ' off' : ''); $('snd').className = 'ico' + (st.sound ? st.music ? ' mus' : '' : ' off');
}
const dateOf = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' }); };
const streak = () => st.streak && (st.streak.last === key() || st.streak.last === before(key())) ? st.streak.n : 0;
const canBuy = () => { const t = R.nextTier(st.buy), r = R.ranks(st.buy, t); return r.some(v => v < R.LIMIT && R.cost(t, v) <= st.coins); };
function pop(text, w, cls) { const v = w.clone().project(cam), b = document.createElement('b'), ox = $('pops').getBoundingClientRect().left || $('ui').getBoundingClientRect().left; b.textContent = text; b.className = cls || ''; [...$('pops').children].forEach(e => { if ((e.className === 'big') === (cls === 'big')) e.remove(); }); $('pops').append(b); const x = (v.x + 1) / 2 * innerWidth - ox, y = (1 - v.y) / 2 * innerHeight; b.style.left = clamp(x - b.offsetWidth / 2, 8, $('ui').clientWidth - b.offsetWidth - 8) + 'px'; b.style.top = clamp(y - 20, 130, innerHeight - 220) + 'px'; setTimeout(() => b.remove(), 1800); }
let toastT; function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2200); }
function go(m) {
  if (m !== 'play') $('pops').textContent = '';
  mode = m; marks.visible = m === 'build'; for (const k of ['play', 'title', 'shop', 'maps', 'win', 'build', 'medals', 'puzz', 'modes']) $(k).hidden = k !== m; $('ui').hidden = false; held = false;
  try_ = []; if (gun) paint(st.paint, gm() < 5); if (m === 'shop') { if (st.tut === 2) st.tut = 3; cand = st.model; setTab(0); } else if (gun && gun.id !== gm()) setGun(gm()); if (m === 'win') picture(); if (m === 'maps') maps(); if (m === 'build') builder(); if (m === 'medals') medals(); if (m === 'puzz' && listOf === 'duel') { $('pzH').textContent = 'Дуель'; $('pzT').textContent = 'Одна споруда, по п’ять пострілів, стріляєте по черзі. Очко за кожну деталь, що впала після вашого пострілу.'; duelList(); } else if (m === 'puzz') { const s = listOf === 'sg'; $('pzH').textContent = s ? 'Проти мулярів' : 'Головоломки'; $('pzT').textContent = s ? 'Що три постріли муляри повертають деталі на місце. Зваліть 85%, доки є снаряди. Відкрито локації, які ви вже пройшли.' : 'Один постріл забирає одну деталь. Знайдіть ту, без якої впаде все. Крапки показують, скільки є пострілів.'; s ? sgList() : puzList(); } if (m === 'title' || m === 'modes') dayBtn(); if (m === 'title') { for (const i of hotList) if (stage.P[i] && stage.P[i].live) stage.hot(i, 0); hotList = []; } if (m === 'play') { hud(); forecast(); } if (m !== 'play' && m !== 'title') S.init(); free();
}
// вільна від панелі частина екрана: туди зсувається картинка
const off = { x: 0, y: 0, f: 1, tx: 0, ty: 0, tf: 1 };
function free() { const e = ['shop', 'maps', 'win', 'build', 'medals', 'puzz', 'modes'].includes(mode) ? $(mode) : null; off.tx = off.ty = 0; off.tf = 1; if (!e) return; const w = innerWidth, h = innerHeight, r = e.getBoundingClientRect(), t = h - e.offsetHeight; if (r.width > w * .8) { off.ty = (h - t) / 2; off.tf = Math.max(.16, t / h); } else if (r.left > w * .3) off.tx = (w - r.left) / 2; }
let tab = 0, tT = 0, from = 'play'; const sheet = m => { from = mode === 'title' ? 'title' : 'play'; go(m); };
function wear() {
  [['trails', TRAILS, 0], ['paints', PAINTS, 1]].forEach(([id, L, k]) => { const cur = k ? st.paint : st.trail, sel = try_[k] ?? cur; if (!$(id).children.length) L.forEach((x, i) => { const b = document.createElement('button'); b.onclick = () => { const own = st.own[k] >> i & 1; try_ = []; if (own) { st[k ? 'paint' : 'trail'] = i; save(); } else try_[k] = i; if (k) paint(try_[1] ?? st.paint, gun.id < 5); shop(); }; $(id).append(b); }); [...$(id).children].forEach((b, i) => { const own = st.own[k] >> i & 1; b.className = (i === sel ? 'sel ' : '') + (i === cur ? 'use' : ''); b.innerHTML = `${L[i].n}<small>${own ? i === cur ? 'у грі' : 'ваш' : '◈ ' + L[i].p}</small>`; }); });
  const k = try_[1] !== undefined ? 1 : 0, i = try_[k], x = i === undefined ? null : (k ? PAINTS : TRAILS)[i], b = $('buyW'); b.hidden = !x; if (x) { b.disabled = x.p > st.coins; b.textContent = x.p > st.coins ? `Бракує ◈ ${x.p - st.coins}` : `Купити за ◈ ${x.p}`; } $('wearP').textContent = gun.id < 5 ? 'Фарба діє на метальники від шостого: людей не фарбуємо.' : 'Вигляд не змінює сили удару.';
}
$('buyW').onclick = () => { const k = try_[1] !== undefined ? 1 : 0, i = try_[k], x = (k ? PAINTS : TRAILS)[i]; if (!x || x.p > st.coins) return; st.coins -= x.p; st.own[k] |= 1 << i; st[k ? 'paint' : 'trail'] = i; try_ = []; S.unlock(); save(); shop(); checkMedals(); };
function setTab(v) { tab = v; try_ = []; if (gun) paint(st.paint, gun.id < 5); $('tabA').className = v ? '' : 'sel'; $('tabB').className = v ? 'sel' : ''; $('guns').hidden = !!v; $('wear').hidden = !v; shop(true); }
$('tabA').onclick = () => setTab(0); $('tabB').onclick = () => setTab(1);
function shop(scroll) {
  $('sc').textContent = '◈ ' + st.coins; if (tab) { wear(); free(); return; }
  const un = R.nextTier(st.buy), t = R.track(cand), it = ITEMS[cand], ok = t <= un; $('sc').textContent = '◈ ' + st.coins;
  if (!$('strip').children.length) ITEMS.forEach((_, i) => { const b = document.createElement('button'); b.textContent = i + 1; b.setAttribute('aria-label', ITEMS[i].name); b.onclick = () => { cand = i; setGun(i); shop(); }; $('strip').append(b); });
  [...$('strip').children].forEach((b, i) => { b.className = (i === cand ? 'sel ' : '') + (R.track(i) > un ? 'lock ' : '') + (i === st.model ? 'use' : ''); }); if (scroll) $('strip').children[cand].scrollIntoView({ inline: 'center', block: 'nearest' });
  $('mName').textContent = it.name; $('mInfo').textContent = `${it.era}, ранг ${t}. Снаряд: ${it.payload[0].toLowerCase() + it.payload.slice(1)}.`;
  $('take').textContent = !ok ? `Відкриється на ранзі ${t}` : cand === st.model ? 'Уже в грі' : 'Взяти в гру'; $('take').disabled = !ok; $('take').hidden = cand === st.model; free();
  const r = R.ranks(st.buy, un), last = un === R.LAST && r.every(v => v >= R.LIMIT); $('upT').textContent = last ? 'Усе вдосконалено до максимуму.' : un < R.LAST ? `Заповніть усі три, щоб відкрити ранг ${un + 1}: «${ITEMS[R.first(un + 1)].name}»` : 'Останній ранг: удосконалюйте до максимуму.';
  if (!$('ups').children.length) for (let j = 0; j < 3; j++) { const b = document.createElement('button'); b.className = 'up'; $('ups').append(b); hold(b, () => buyUp(j), 170); }
  const p = R.force(un, r[0]); const D = [['Імпульс', `Сила удару ${p}`], ['Керованість', `Зачіпає деталей: ${R.spread(un, p, r[1])}`], ['Темп', `Політ ${R.flightTime(un, r[2]).toFixed(1).replace('.', ',')} с`]];
  [...$('ups').children].forEach((b, j) => { const c = R.cost(un, r[j]), full = r[j] >= R.LIMIT; b.innerHTML = `<span>${D[j][0]} ${Array.from({ length: R.LIMIT }, (_, k) => `<i class="${k < r[j] ? 'f' : ''}"></i>`).join('')}</span><small>${D[j][1]}</small><em>${full ? 'макс.' : '◈ ' + c}</em>`; b.disabled = full || c > st.coins; });
}
function buyUp(j) {
  const t = R.nextTier(st.buy), r = R.ranks(st.buy, t).slice(), c = R.cost(t, r[j]); if (r[j] >= R.LIMIT || c > st.coins) return false; st.coins -= c; r[j]++; st.buy[t] = r; S.buy(); const n = R.nextTier(st.buy);
  if (n > t) { S.unlock(); st.model = cand = R.first(n); setGun(cand); toast('Відкрито: ' + ITEMS[cand].name); shop(true); save(); return false; }
  if (tier() < t) { st.model = cand = R.first(t); setGun(cand); } save(); shop(); return true;
}
// натиснути раз або тримати
function hold(b, fn, ms) { let t; const stop = () => { clearInterval(t); t = 0; }; b.addEventListener('pointerdown', () => { stop(); if (b.disabled) return; fn(); let n = 0; const f = U.uTime.value; t = setInterval(() => { if (++n > 3 && U.uTime.value - f > .45 && ren.info.render.frame - f0 > 12 && !fn()) stop(); }, ms); const f0 = ren.info.render.frame; }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) { b.addEventListener(e, stop); addEventListener(e, stop, true); } b.addEventListener('click', e => { if (e.detail === 0) fn(); }); }
function maps() {
  goals('mapG', st.loc); $('mapT').textContent = `Завдання: ${NAMES[st.loc]}`; dayBtn();
  $('list').textContent = ''; NAMES.forEach((n, i) => { const b = document.createElement('button'); b.disabled = i > st.open; b.className = i === st.loc && !day ? 'cur' : ''; b.style.background = card(i); const s = st.best[i] ? st.best[i].s : 0; b.innerHTML = `<span>${i + 1}. ${n}</span><span class="stars">${[0, 1, 2].map(k => `<span class="${k < s ? 'on' : ''}">${STAR}</span>`).join('')}<em>${i > st.open ? '' : bits(st.goals[i]) + '/3'}</em></span>`; b.onclick = () => { if (i !== st.loc || day) openLoc(i, i !== st.loc); go('play'); }; $('list').append(b); }); $('again').hidden = !B || !B.shots; gfxText();
}
const bits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
function goalText(g) { return g.n ? `Складіть за ${g.n} ${plural(g.n, 'постріл', 'постріли', 'пострілів')}` : g.c ? `Зваліть ${g.c} ${plural(g.c, 'деталь', 'деталі', 'деталей')} одним пострілом` : g.b ? `Підірвіть ${g.b} барила одним пострілом` : g.k > 1 ? `Пройдіть метальниками не вище рангу ${g.k}` : 'Пройдіть метальниками першого рангу'; }
function goals(id, loc, fresh = []) { $(id).innerHTML = R.GOALS[loc].map((g, k) => { const on = st.goals[loc] >> k & 1; return `<li class="${on ? 'ok' : ''}${fresh.includes(k) ? ' new' : ''}"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.500 4.500L19 7.500"/></svg><span>${goalText(g)}</span><b>${on ? '' : '◈ ' + R.reward(loc)}</b></li>`; }).join(''); }
function checkGoals(won) { const got = []; R.GOALS[st.loc].forEach((g, k) => { if (!(st.goals[st.loc] >> k & 1) && R.goalDone(g, B, won)) { st.goals[st.loc] |= 1 << k; st.coins += R.reward(st.loc); got.push(k); } }); if (got.length && !won) { toast(`Завдання виконано: ◈ ${R.reward(st.loc) * got.length}`); S.unlock(); } return got; }
function dayBtn() { const t = key(), d = st.day && st.day.k === t ? st.day : null, n = streak(), a = d ? `Сьогодні ${d.f}%` : 'Сьогодні ще не грали', e = n > 1 ? ` · ${n} ${plural(n, 'день', 'дні', 'днів')} поспіль` : ''; $('day1').textContent = d ? a : 'Нова сьогодні'; $('dayMT').textContent = dateOf(t) + (e || ', одна для всіх'); $('day2').textContent = d ? `${d.f}% ${'★'.repeat(d.s)}` : 'Нова'; $('run2').textContent = st.run && st.run.k > 1 ? `Далі ${st.run.k}-та` : st.runBest ? `Рекорд ${st.runBest}` : ''; $('sg1').textContent = st.best.some(b => b) ? `${sgN()} з ${NAMES.length}` : 'Після 1-ї локації'; $('puz2').textContent = `${puzN()} з ${PUZ.length}`; $('du1').textContent = st.stat.duel ? `Перемог: ${st.stat.duel}` : ''; $('med1').textContent = `${MEDALS.filter((_, i) => st.medals >> i & 1).length} з ${MEDALS.length}`; }
const hex = c => '#' + c.toString(16).padStart(6, '0'), card = i => { const L = LOOK[i]; return `linear-gradient(170deg,${hex(L.top)} 0%,${hex(L.fog)} 62%,${hex(L.r1)} 63%,${hex(L.g1)} 100%)`; };
Object.entries({ dayM: 2, duM: 16, puzM: 9, sgM: 12, runM: 6, mineM: 1 }).forEach(([id, i]) => { const L = LOOK[i]; $(id).style.background = `linear-gradient(100deg,${hex(L.r1)} 0%,${hex(L.top)} 70%,${hex(L.fog)} 130%)`; });
// медалі
const stat = k => k === 'won' || k === 'loc' ? st.best.filter(b => b).length : k === 'stars' ? st.best.reduce((a, b) => a + (b ? b.s : 0), 0) : k === 'goals' ? st.goals.reduce((a, v) => a + bits(v), 0) : k === 'run' ? st.runBest : k === 'puz' ? puzN() : k === 'sg' ? sgN() : k === 'wear' ? [0, 1].reduce((a, j) => a + st.own[j].toString(2).replace(/0/g, '').length - 1, 0) : k === 'streak' ? Math.max(st.stat.streak || 0, streak()) : st.stat[k] || 0;
function checkMedals() { const got = MEDALS.map((m, i) => i).filter(i => !(st.medals >> i & 1) && stat(MEDALS[i][2]) >= MEDALS[i][3]); got.forEach((i, j) => { st.medals |= 1 << i; st.coins += MEDALS[i][4]; setTimeout(() => { toast(`Медаль «${MEDALS[i][0]}»: ◈ ${MEDALS[i][4]}`); S.unlock(); }, 2300 * j + 600); }); if (got.length) save(); }
const num = v => v.toLocaleString('uk-UA');
function medals() { $('mList').innerHTML = MEDALS.map(([n, d, k, need, pay], i) => { const on = st.medals >> i & 1, v = Math.min(need, stat(k)); return `<li class="${on ? 'on' : ''}"><svg viewBox="0 0 24 24"><path class="r" d="M7 2h10l-3 7h-4z"/><circle cx="12" cy="15" r="6.500"/><path class="t" d="m12 11.500 1.100 2.300 2.500.300-1.800 1.700.500 2.500-2.300-1.200-2.300 1.200.500-2.500-1.800-1.700 2.500-.300z"/></svg><div><b>${n}</b><span>${d}</span>${on ? '' : `<i><u style="width:${v / need * 100}%"></u></i>`}</div><em>${on ? '' : `${num(v)}/${num(need)}<br>◈ ${pay}`}</em></li>`.replace(/(\.\d)00\b/g, '$1'); }).join(''); }
const winStars = s => { $('winS').innerHTML = [0, 1, 2].map(k => `<span class="${k < s ? 'on' : ''}" style="animation-delay:${k * .34 + .25}s">${STAR}</span>`).join(''); for (let k = 0; k < s; k++) S.star(k); };
function mineWin() {
  checkMedals();
  const v = 1 - B.left / B.parts.length, s = starsOf(v), f = day.best = Math.max(day.best || 0, Math.floor(v * 100 + 1e-6)); go('win'); $('winH').textContent = !B.left ? 'Складено до цеглини!' : s === 3 ? 'Майже нічого не лишилось' : s ? 'Добрий обвал' : 'Споруда встояла'; winStars(s);
  $('winT').textContent = `Зруйновано ${Math.floor(v * 100 + 1e-6)}% за ${B.shots} ${plural(B.shots, 'постріл', 'постріли', 'пострілів')}. ` + (day.friend ? 'Надішліть другові свій результат або складіть споруду у відповідь.' : 'Надішліть посилання, і друг спробує зруйнувати вашу споруду.'); $('winG').textContent = ''; $('wNext').textContent = day.friend ? 'Скласти свою' : 'Змінити'; $('share').hidden = false; $('share').textContent = 'Надіслати споруду другові';
}
/* ---------- своя споруда ---------- */
let cfg = null, cell = 2; const marks = new T.Group(); scene.add(marks); marks.visible = false;
{ const g = new T.RingGeometry(.72, .8, 4, 1, Math.PI / 4).rotateX(-Math.PI / 2); C.CELLS.forEach(([x, z]) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthTest: false, fog: false })); m.position.set(x, .05, z); m.renderOrder = 4; marks.add(m); }); }
function builder() {
  day = C.make(cfg, false); setup(day.parts, day.look, 1); if (gun.id !== cfg.item) setGun(cfg.item); ren.shadowMap.needsUpdate = true; marks.children.forEach((m, i) => { m.material.opacity = i === cell ? 1 : .42; m.material.color.set(i === cell ? 0xffa22e : 0xffffff); });
  const [k, h, t] = cfg.cells[cell]; if (!$('kinds').children.length) C.KINDS.slice(1).forEach((n, i) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => edit(c => { const q = c.cells[cell]; c.cells[cell] = q[0] === i + 1 ? [0, 0, 0] : [i + 1, q[0] ? q[1] : 1, q[0] && i < 8 && q[0] < 9 ? q[2] : 0]; }); $('kinds').append(b); });
  [...$('kinds').children].forEach((b, i) => b.className = i + 1 === k ? 'sel' : ''); const set = (id, a, v, off) => { $(id).innerHTML = `<small>${a}</small>${v}`; $(id).disabled = !!off; };
  set('bH', 'Висота', k ? h + 1 : '–', !k); set('bT', k === 9 ? 'Стріла' : 'Верх', k === 9 ? C.ARMS[t] : k && k < 7 ? C.TOPS[t] : k === 7 ? t ? 'Зубці' : 'Рівний' : '–', !k || k === 8); set('bP', 'Кольори', C.COLORS[cfg.pal]); set('bL', 'Краєвид', cfg.look + 1); set('bG', 'Метальник', cfg.item + 1); set('bX', 'Місце', k ? 'Прибрати' : 'Порожнє', !k);
  $('bN').textContent = `${B.parts.length} з ${C.MAXP}`; $('bGo').disabled = B.parts.length < 10; st.mine = C.encode(cfg); save();
}
function edit(f) { const c = structuredClone(cfg); f(c); if (C.parts(c).length > C.MAXP) { toast('Забагато деталей'); return; } cfg = c; S.hit('stone', false, .5); builder(); }
function openBuilder(code) { S.init(); cfg = C.decode(code || st.mine) || structuredClone(C.SAMPLE); if (R.track(cfg.item) > R.nextTier(st.buy)) cfg.item = st.model; view.ty = 0; view.tp = .22; view.tz = 1; go('build'); }
const nextOf = (n, v, ok = () => 1) => { do v = (v + 1) % n; while (!ok(v)); return v; };
$('spec').onclick = () => { if (fly || done) return; let k = spec; do k = (k + 1) % 4; while (k && R.specCost(k, st.loc) > st.coins); if (!k && !spec) { toast(`Особливий снаряд коштує від ◈ ${R.specCost(1, st.loc)}`); return; } spec = k; S.hit('metal', false, .4); hud(); if (target >= 0) forecast(); else tip(); };
$('mega').onclick = () => { if (st.charge < R.MEGA.need) { toast(`Заряд ${Math.round(st.charge / R.MEGA.need * 100)}%: його дають обвали`); return; } st.arm = !st.arm; toast(st.arm ? 'Могутній постріл увімкнено' : 'Могутній постріл притримано'); hud(); tip(); save(); };
$('bH').onclick = () => edit(c => { const q = c.cells[cell]; q[1] = (q[1] + 1) % 4; }); $('bT').onclick = () => edit(c => { const q = c.cells[cell]; q[2] = q[0] === 9 ? (q[2] + 1) % 3 : q[0] === 7 ? +!q[2] : (q[2] + 1) % 6; }); $('bX').onclick = () => edit(c => { c.cells[cell] = [0, 0, 0]; });
$('bP').onclick = () => edit(c => { c.pal = (c.pal + 1) % C.COLORS.length; }); $('bL').onclick = () => edit(c => { c.look = (c.look + 1) % NAMES.length; }); $('bG').onclick = () => edit(c => { c.item = nextOf(30, c.item, v => R.track(v) <= R.nextTier(st.buy)); });
$('bR').onclick = () => edit(c => { const r = C.random(); c.cells = r.cells; c.pal = r.pal; }); $('bC').onclick = () => edit(c => { c.cells = c.cells.map(() => [0, 0, 0]); });
$('bGo').onclick = () => { view.tp = 0; if (openMine(C.encode(cfg))) go('play'); }; $('bQ').onclick = () => { view.tp = 0; openLoc(st.loc); go(from); };
$('runM').onclick = () => { S.init(); openRun(); go('play'); toast(`${run.stock} ${plural(run.stock, 'постріл', 'постріли', 'пострілів')} на старт`); };
for (const id of ['puzM', 'sgM', 'duM']) $(id).onclick = () => { S.init(); listOf = id === 'sgM' ? 'sg' : id === 'duM' ? 'duel' : 'puz'; go('puzz'); }; $('pzX').onclick = () => go('modes');
$('medM').onclick = () => go('medals'); $('medX').onclick = () => go('maps');
$('mineM').onclick = () => openBuilder();
for (const id of ['goModes', 'modB']) $(id).onclick = () => { S.init(); from = mode === 'title' ? 'title' : 'play'; go('modes'); }; $('modX').onclick = () => go(from);
function pickCell(x, y) { nd.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(nd, cam); const o = ray.ray.origin, d = ray.ray.direction, h = stage.pick(o, d); let i = h ? B.parts[h.i].cell : -1; if (i < 0 && d.y < 0) { const t = -o.y / d.y, X = o.x + d.x * t, Z = o.z + d.z * t; let b = 1.2; C.CELLS.forEach((c, j) => { const e = Math.max(Math.abs(c[0] - X), Math.abs(c[1] - Z)); if (e < b) { b = e; i = j; } }); } if (i >= 0 && i !== cell) { cell = i; S.buy(); builder(); } }
function runWin() {
  const n = run.k - 1, old = st.runBest, s = L.STARS.filter(v => n >= v).length, pay = Math.round(n * 14 * (1 + .1 * st.open)); st.runBest = Math.max(old, n); st.run = null; st.coins += pay; save(); go('win'); checkMedals(); winStars(s);
  $('winH').textContent = n > old && old ? 'Новий рекорд!' : n ? 'Лавина спинилась' : 'Споруда встояла'; $('winT').textContent = `Складено ${n} ${plural(n, 'споруду', 'споруди', 'споруд')}, ${run.score} ${plural(run.score, 'деталь', 'деталі', 'деталей')}.` + (pay ? ` Нагорода: ◈ ${pay}.` : '') + ` Рекорд: ${st.runBest}.` + (s < 3 ? ` ${['Першу', 'Другу', 'Третю'][s]} зірку дають за ${L.STARS[s]} ${plural(L.STARS[s], 'споруду', 'споруди', 'споруд')}.` : ''); $('winG').textContent = ''; $('wNext').textContent = 'До кампанії'; $('share').hidden = false; $('share').textContent = 'Поділитися результатом';
}
function dayWin() {
  if (day.duel) return duelWin(); if (day.siege !== undefined) return sgWin(); if (day.puz !== undefined) return puzWin();
  if (day.run) return runWin();
  if (day.custom) return mineWin();
  const v = 1 - B.left / B.parts.length, s = starsOf(v), f = Math.floor(v * 100 + 1e-6), t = day.key, old = st.day && st.day.k === t ? st.day : { f: 0, s: 0 }, pay = Math.round(Math.max(0, f - old.f) * (1 + .12 * st.open));
  st.day = { k: t, f: Math.max(f, old.f), s: Math.max(s, old.s) }; st.coins += pay; if (s && !(st.streak && st.streak.last === t)) st.streak = { n: st.streak && st.streak.last === before(t) ? st.streak.n + 1 : 1, last: t }; const n = streak(); st.stat.streak = Math.max(st.stat.streak || 0, n); save(); go('win'); checkMedals();
  $('winH').textContent = !B.left ? 'Складено до цеглини!' : s === 3 ? 'Майже нічого не лишилось' : s ? 'Добрий обвал' : 'Споруда встояла'; winStars(s);
  $('winT').textContent = `Зруйновано ${f}% за ${B.shots} ${plural(B.shots, 'постріл', 'постріли', 'пострілів')}.` + (pay ? ` Нагорода: ◈ ${pay}.` : old.f ? ` Найкраще сьогодні: ${st.day.f}%.` : '') + (n > 1 ? ` ${n} ${plural(n, 'день', 'дні', 'днів')} поспіль.` : '') + (s < 3 ? ` ${['Першу зірку дають за 50%.', 'Другу зірку дають за 75%.', 'Третю зірку дають за 95%.'][s]}` : ' Завтра буде нова споруда.');
  $('winG').textContent = ''; $('wNext').textContent = 'До кампанії'; $('share').hidden = false; $('share').textContent = 'Поділитися результатом';
}
function win() {
  if (mode !== 'play') return setTimeout(win, 400); if (!done) return; if (day) return dayWin();
  const s = R.stars(B), f = Math.round(R.share(B) * 100), o = st.best[st.loc]; if (!o || s > o.s || (s === o.s && f > o.f)) st.best[st.loc] = { s: Math.max(s, o ? o.s : 0), f }; const nx = st.loc + 1 < NAMES.length, all = !nx && st.best.filter(b => b).length === NAMES.length; if (nx) st.open = Math.max(st.open, st.loc + 1); const got = checkGoals(true); save(); go('win'); checkMedals();
  $('winH').textContent = all ? 'Усі локації пройдено!' : 'Споруда склалася'; winStars(s); goals('winG', st.loc, got); $('share').hidden = true;
  $('winT').textContent = `Обвалом упало ${f}% деталей за ${B.shots} ${plural(B.shots, 'постріл', 'постріли', 'пострілів')}. ` + (s < 3 ? `Третю зірку дають за ${Math.round(R.STAR[st.loc][1] * 100)}%: шукайте барила й бийте в низ, доки верх не втратить опору.` : 'Чиста робота!'); $('wNext').textContent = nx ? 'Далі' : 'До локацій';
}

/* ---------- постріл ---------- */
function fire() {
  if (bot() && !botGo) return; if (mode !== 'play' || fly || reload > 0 || done || !B.left || (day && B.shots >= day.shots)) return; S.init(); if (target >= 0 && B.hp[target] <= 0) aimPart(nearest(at)); if (st.seen < 2) st.seen++;
  if (spec && R.specCost(spec, st.loc) > st.coins) { spec = 0; hud(); forecast(); }
  gun.t = 0; const d = gun.d, lead = d.from !== undefined && d.to ? .13 : 0; fly = { t: -lead, a: null, b: at.clone(), i: target, tier: tier(), r: ranks().slice(), T: R.flightTime(tier(), ranks()[2]), lead, mega: mega() && target >= 0, spec: target >= 0 ? spec : 0 }; if (fly.spec) { st.coins -= R.specCost(spec, st.loc); st.stat.spec = (st.stat.spec || 0) + 1; spec = 0; hud(); if (fly.spec === 3) fly.T = 1.15; }  if (fly.mega) { st.charge = 0; ammo.scale.setScalar(2.1); S.mega(); } else ammo.scale.setScalar(1.2); if (!lead) release(); aim.show(false);
}
const tmp = [0, 0, 0], wp = new T.Vector3();
// метеор іде вгору за хмари й падає сторч на ціль, решта летить своєю дугою
function path(k, b) {
  if (fly.spec !== 3) return R.arc(fly.a, b, k, fly.tier, fly.r[1], tmp);
  const a = fly.a, H = 10; if (k < .5) { const u = k * 2, w = u * u * (3 - 2 * u); tmp[0] = a[0] + (b[0] - a[0]) * w; tmp[2] = a[2] + (b[2] - a[2]) * w; tmp[1] = a[1] + (H - a[1]) * (1 - (1 - u) ** 2); } else { const u = k * 2 - 1; tmp[0] = b[0]; tmp[2] = b[2]; tmp[1] = H + (b[1] - H) * u * u; }
  return tmp;
}
function release() {
  gun.socket.getWorldPosition(wp); fly.a = [wp.x, wp.y, wp.z]; loadShow.visible = false; ammo.visible = true; const e = Math.floor(gm() / 5); S.launch(e); if (fly.spec === 3) S.meteor();
  if (gun.d.boom) { const dir = new T.Vector3().subVectors(fly.b, wp).normalize(); flashL.position.copy(wp); flashL.color.set(e === 5 ? 0x9fe8ff : 0xffb060); flashL.intensity = 26; for (let i = 0; i < 6; i++) puffs.add(wp, dir.clone().multiplyScalar(rnd(.6, 3.2)).add(new T.Vector3(rnd(-.4, .4), rnd(.1, .7), rnd(-.3, .3))), rnd(.08, .16), rnd(.35, .7), rnd(.6, 1.2), e === 5 ? 0xd8f0f4 : 0xe9e2d6, .5); for (let i = 0; i < 7; i++) puffs.add(wp, dir.clone().multiplyScalar(rnd(3, 7)).add(new T.Vector3(rnd(-1, 1), rnd(-.5, 1.3), rnd(-1, 1))), .025, 0, rnd(.15, .32), e === 5 ? 0x9ff0ff : 0xffc050, 1, 1, 5); shake = Math.max(shake, .05); }
  else for (let i = 0; i < 3; i++) puffs.add(new T.Vector3(rnd(-.4, .4), .08, LZ + rnd(-.3, .3)), new T.Vector3(rnd(-.4, .4), .25, rnd(-.2, .4)), .1, .3, .6, world.L.dirt, .3);
}
const DUST = { wood: 0xd8bd94, thatch: 0xe0c888, clay: 0xd89a74, stone: 0xc4c2ba, metal: 0xc8c0b4, crystal: 0xcfe0ff, cloth: 0xe0d4c0, lamp: 0xffd890 };
function dustAt(p, mat, n, k = 1) { const c = mat === 'stone' ? new T.Color(world.L.r2).lerp(new T.Color(0xe0dcd2), .5).getHex() : DUST[mat]; for (let i = 0; i < n; i++) puffs.add(new T.Vector3(p.x + rnd(-.2, .2), p.y + rnd(-.1, .15), p.z + rnd(-.1, .2)), new T.Vector3(rnd(-1, 1) * k, rnd(.15, .8) * k, rnd(-.3, 1) * k), rnd(.1, .2), rnd(.3, .75) * k, rnd(.7, 1.6), c, .55); }
const sparks = (p, c, n) => { for (let i = 0; i < n; i++) puffs.add(p, new T.Vector3(rnd(-3, 3), rnd(0, 4), rnd(-1, 3.5)), rnd(.015, .03), 0, rnd(.25, .5), c, 1, 1, 9); };
// обвал: від точки влучання вгору
function collapse(list, p, live0) {
  const n = list.length; let cx = 0, cz = 0; list.forEach(i => { cx += stage.P[i].p.x; cz += stage.P[i].p.z; }); cx /= n; cz /= n; const lean = new T.Vector3(p.x - cx, 0, p.z - cz + .35); if (lean.length() > 1) lean.normalize();
  list.forEach(i => { const o = stage.P[i], h = o.p.y; if (B.parts[i].heavy) return stage.drop(i, new T.Vector3(0, -1, 0), new T.Vector3()); stage.drop(i, new T.Vector3(lean.x * h * .55 + rnd(-.35, .35), rnd(-.4, .1), lean.z * h * .6 + rnd(-.25, .45)), new T.Vector3(lean.z * 1.6 + rnd(-1.4, 1.4), rnd(-1, 1), -lean.x * 1.6 + rnd(-1.4, 1.4)), Math.max(0, .05 + (h - p.y) * .07 + rnd(0, .06))); });
  for (let k = 0; k < Math.min(16, 3 + n * .4); k++) { const o = stage.P[list[Math.random() * n | 0]]; dustAt(new T.Vector3(o.p.x, rnd(.1, .5), o.p.z + .3), o.mat, 1, 1.5); puffs.L[(puffs.i + puffs.L.length - 1) % puffs.L.length].t = -rnd(.1, .6); }
  S.rumble(n); shake = Math.max(shake, Math.min(.34, .08 + n * .009)); if (n > 9 && live0 > n) slow = .55; view.punch = Math.max(view.punch, Math.min(1, n / 22)); if (navigator.vibrate) try { navigator.vibrate(Math.min(90, 20 + n * 3)); } catch {}
}
// важок долетів: усе під ним розлітається вбік
function smash(x) {
  const o = stage.P[x.smash], c = new T.Vector3(o.p.x, .4, o.p.z); S.smash(); shake = Math.max(shake, .3); slow = Math.max(slow, .3); view.punch = 1; dustAt(new T.Vector3(c.x, .2, c.z + .3), 'stone', 12, 2.2); if (navigator.vibrate) try { navigator.vibrate(80); } catch {}
  for (const i of x.hurt) { stage.damage(i, clamp(1 - B.hp[i] / B.max[i], .18, .95)); stage.jolt(i, 1.6); }
  for (const i of x.broke) { if (B.parts[i].boom) continue; const w = stage.P[i], v = w.p.clone().sub(c).setY(0); if (v.length() < .05) v.set(rnd(-1, 1), 0, rnd(-1, 1)); v.setLength(rnd(1.6, 3.4)); v.y = rnd(.8, 2.4); if (Math.random() < .45) stage.drop(i, v, new T.Vector3(rnd(-7, 7), rnd(-4, 4), rnd(-7, 7))); else stage.shatter(w, v.clone().normalize(), 2.2); }
}
// іскристе барило: спалах, іскри, дим, уламки навсібіч
function boom(x) {
  const o = stage.P[x.boom], c = o.p.clone(), up = new T.Vector3(0, 1, .3); o.dead = true; o.live = false; stage.shatter(o, up, 2.6, 6); S.boom(); flashL.position.copy(c).add(up.multiplyScalar(.35)); flashL.color.set(0xff9a40); flashL.intensity = 95; shake = Math.max(shake, .2);
  puffs.add(c, new T.Vector3(0, .3, .2), .35, 1.5, .28, 0xffe0a0, 1, 1); for (let i = 0; i < 5; i++) puffs.add(c, new T.Vector3(rnd(-1.4, 1.4), rnd(.2, 1.8), rnd(-.4, 1.4)), .18, .5, rnd(.25, .45), i % 2 ? 0xff8a2a : 0xffc04a, .9, 1);
  for (let i = 0; i < 6; i++) puffs.add(c, new T.Vector3(rnd(-1.3, 1.3), rnd(.5, 2), rnd(-.3, 1.2)), .2, rnd(.6, 1.1), rnd(.9, 1.7), 0x5a4c48, .5, 0, 0, rnd(.04, .14)); for (let i = 0; i < 16; i++) puffs.add(c, new T.Vector3(rnd(-5, 5), rnd(0, 6), rnd(-2, 5)), rnd(.02, .04), 0, rnd(.3, .7), i % 3 ? 0xffb040 : 0xfff0c0, 1, 1, 9);
  for (const i of x.hurt) { stage.damage(i, clamp(1 - B.hp[i] / B.max[i], .18, .95)); stage.jolt(i, 1.6); }
  for (const i of x.broke) { if (B.parts[i].boom) continue; const w = stage.P[i], v = w.p.clone().sub(c), d = v.length(); v.y += .25; v.setLength(rnd(2.6, 4.6) / (.55 + d)); v.y += rnd(1.2, 2.8); if (Math.random() < .55 || w.mat === 'cloth') stage.drop(i, v, new T.Vector3(rnd(-8, 8), rnd(-5, 5), rnd(-8, 8))); else stage.shatter(w, v.clone().normalize(), 2.6); }
  if (navigator.vibrate) try { navigator.vibrate(55); } catch {}
}
function special(k, p, r) {
  view.punch = 1; shake = Math.max(shake, [0, .06, .14, .32][k]);
  if (k === 1) { S.frost(); for (const i of r.froze) stage.frost(i); flashL.position.copy(p); flashL.color.set(0x9fe4ff); flashL.intensity = 40; for (let i = 0; i < 26; i++) { const v = new T.Vector3(rnd(-1, 1), rnd(-.7, 1), rnd(-1, 1)).setLength(rnd(1.2, 3.2)); puffs.add(p, v, i % 3 ? rnd(.03, .06) : .16, i % 3 ? 0 : .5, rnd(.5, 1), i % 3 ? 0xffffff : 0xbfeaff, i % 3 ? 1 : .5, i % 3 ? 1 : 0, 1.2); } for (const i of r.froze) if (B.hp[i] > 0) stage.damage(i, Math.max(stage.P[i].dmg, .2)); }
  if (k === 2) { S.drill(); for (let i = 0; i < 26; i++) { const z = p.z + .3 - i * .11; puffs.add(new T.Vector3(p.x + rnd(-.06, .06), p.y + rnd(-.06, .06), z), new T.Vector3(rnd(-1.6, 1.6), rnd(-1, 2), rnd(-1, .5)), i % 2 ? .03 : .1, i % 2 ? 0 : .25, rnd(.25, .6), i % 2 ? 0xffd060 : 0xe8e0d0, i % 2 ? 1 : .6, i % 2, 4); } }
  if (k === 3) { S.boom(); slow = Math.max(slow, .25); flashL.position.copy(p); flashL.color.set(0xff8030); flashL.intensity = 70; for (let i = 0; i < 24; i++) puffs.add(new T.Vector3(p.x + rnd(-.2, .2), rnd(.1, Math.max(.3, p.y)), p.z + rnd(-.2, .2)), new T.Vector3(rnd(-2.4, 2.4), rnd(.3, 2.6), rnd(-1.5, 2.4)), i % 2 ? .035 : .16, i % 2 ? 0 : .5, rnd(.4, 1), i % 2 ? 0xffc050 : 0x6a5450, i % 2 ? 1 : .5, i % 2, 2.5); if (navigator.vibrate) try { navigator.vibrate(70); } catch {} }
}
function land() {
  const f = fly, p = f.b.clone(), dir = p.clone().sub(new T.Vector3(...f.a)).setY(0).normalize(); fly = null; ammo.visible = false; reload = .26; const live0 = B.left; let wait = 0; const r = R.shoot(B, f.i, [p.x, p.y, p.z], f.tier, f.r, f.mega, f.spec); if (f.spec && f.i >= 0) special(f.spec, p, r); if (!day && st.charge < R.MEGA.need) { st.charge = Math.min(R.MEGA.need, st.charge + r.fallen.length); if (st.charge >= R.MEGA.need) { S.ready(); if (!st.megaSeen) { st.megaSeen = 1; toast('Могутній постріл готовий: цільтеся в найміцніше'); } } } if (f.mega && f.i >= 0) { shake = Math.max(shake, .22); slow = Math.max(slow, .25); view.punch = 1; flashL.position.copy(p); flashL.color.set(0xffc060); flashL.intensity = 60; sparks(p, 0xffd060, 18); }
  burst(puffs, p, st.trail); if (f.i < 0) { S.play('soil', .7); dustAt(p, 'clay', 4, .7); shake = Math.max(shake, .04); } else {
    const mat = B.parts[f.i].m; S.hit(mat, r.broken.length > 0, .75); dustAt(p, mat, r.broken.length ? 6 : 3, r.broken.length ? 1.1 : .6); if (mat === 'metal') sparks(p, 0xffd060, 12); if (mat === 'crystal') sparks(p, 0xc8f4ff, 14); if (mat === 'lamp') sparks(p, 0xffa030, 14);
    const pw = 1.2 + f.tier * .16; r.broken.forEach(([i, style], j) => { const o = stage.P[i]; if (B.parts[i].boom) { o.live = false; return; } if (B.parts[i].heavy) { stage.drop(i, new T.Vector3(0, -1, 0), new T.Vector3()); return; } const v = o.p.clone().sub(p).setLength(.8).addScaledVector(dir, pw); if (style === 'зсув' || (o.mat === 'wood' && Math.random() < .5) || o.mat === 'cloth') { v.y += rnd(1, 2.4); v.x += rnd(-.8, .8); stage.drop(i, v, new T.Vector3(rnd(-6, 2), rnd(-4, 4), rnd(-5, 5))); } else { o.live = false; stage.shatter(o, dir, pw); } if (j && j < 4) S.hit(o.mat, true, .4); });
    r.hurt.forEach(([i]) => { stage.damage(i, clamp(1 - B.hp[i] / B.max[i], .18, .95)); stage.jolt(i); });
    for (const x of r.steps) for (const i of x.fall || x.broke) stage.P[i].live = false;
    const big = r.fallen.length; for (const x of r.steps) if (x.smash !== undefined) { const h = B.parts[x.smash].p[1]; wait += Math.min(.5, Math.sqrt(h / 5.75) * .55); later(wait, () => smash(x)); wait += .2; } else if (x.fall) { later(wait, () => collapse(x.fall, p, live0)); wait += .22; } else { later(wait, () => boom(x)); wait += .15; }
    if (r.rest.length) { r.rest.forEach(i => { stage.P[i].live = false; }); wait += .3; later(wait, () => pop('Решта сиплеться', new T.Vector3(0, 1.6, p.z), 'big')); r.rest.forEach(i => { later(wait, () => { if (B.parts[i].boom) return boom({ boom: i, broke: [], hurt: [] }); const o = stage.P[i]; S.hit(o.mat, true, .6); dustAt(o.p, o.mat, 2, .9); stage.shatter(o, new T.Vector3(rnd(-.4, .4), 1, .3), 1.8); }); wait += .07; }); }
    if (big > 9 && big > snapN) { snapN = big; snapT = wait + .42; } // найбільший обвал цієї споруди йде на знімок
    if (big > 2) later(Math.max(0, wait - (r.rest.length ? .5 : .2)), () => pop(`Обвал ×${big}`, new T.Vector3(p.x * .5, 2.6, p.z), 'big')); if (r.booms) st.boom = 1;
    if (!(day && (day.custom || day.goal || day.duel))) { st.coins += r.points; const q = st.stat; q.fell = (q.fell || 0) + r.fallen.length; q.booms = (q.booms || 0) + r.booms; q.smash = (q.smash || 0) + (r.smash || 0); q.chain = Math.max(q.chain || 0, r.fallen.length); q.bigBoom = Math.max(q.bigBoom || 0, r.booms); if (f.mega) q.mega = (q.mega || 0) + 1; } if (day && day.duel) { const n = r.broken.length + r.fallen.length; day.duel.pts[day.duel.turn] += n; day.duel.turn = 1 - day.duel.turn; botT = 1; botGo = false; if (n) pop('+' + n, p); } else if (r.points && !(day && day.goal)) pop('+' + r.points, p); if (!r.points) pop('Тріщина', p, 'cr'); shake = Math.max(shake, r.broken.length ? .07 : .03);
  }
  if (!day) checkGoals(false); if (teach() && !st.tut && (r.fallen.length > 2 || B.shots > 3)) st.tut = 1;
  if (!B.left || (day && B.shots >= day.shots) || (day && day.goal && 1 - B.left / B.parts.length >= day.goal / 100 - 1e-9)) { done = true; aim.show(false); hud(); hotList = []; tip(' '); if (day && day.custom) st.stat.built = 1; save(); const b0 = B; if (day && day.run && !B.left) { setTimeout(() => B === b0 && runNext(), 1500 + wait * 1500); return; } setTimeout(() => B === b0 && win(), 1900 + wait * 1500); return; }
  if (day && day.siege !== undefined && B.shots % SG.EVERY === 0) { const back = SG.mend(B, SG.crew(day.siege)); if (back.length) later(wait + .95, () => masons(back)); }
  if (f.i >= 0 && B.hp[f.i] <= 0 && target === f.i) aimPart(nearest(p)); else forecast(); hud(); save();
}
// знімок найбільшого обвалу: вирізаємо споруду з кадру й підписуємо
let snapN = 0, snapT = 0, snapC = null;
function snapshot() {
  aim.show(false); ren.render(scene, cam); aim.show(mode === 'play' && !done && target >= 0);
  const s = ren.domElement, W = 720, H = 540, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W; c.height = H; if (!g) return;
  const v = (x, y, z) => { const p = new T.Vector3(x, y, z).project(cam); return [(p.x + 1) / 2 * s.width, (1 - p.y) / 2 * s.height]; }, l = v(-3.5, 1.5, -1.5)[0], r = v(3.5, 1.5, -1.5)[0], my = v(0, 1.55, -1.5)[1]; let w = Math.min(s.width, Math.max(60, (r - l) * 1.08)), h = w * H / W; if (h > s.height) { h = s.height; w = h * W / H; }
  const x = clamp((l + r) / 2 - w / 2, 0, s.width - w), y = clamp(my - h * .52, 0, s.height - h); g.drawImage(s, x, y, w, h, 0, 0, W, H);
  const f = g.createLinearGradient(0, H - 150, 0, H); f.addColorStop(0, 'rgba(16,20,28,0)'); f.addColorStop(1, 'rgba(16,20,28,.82)'); g.fillStyle = f; g.fillRect(0, H - 150, W, 150); g.lineJoin = 'round';
  const t = (q, px, X, Y, col, al) => { g.font = `400 ${px}px Dela, sans-serif`; g.textAlign = al; g.strokeStyle = '#1d140c'; g.lineWidth = px * .22; g.strokeText(q, X, Y); g.fillStyle = col; g.fillText(q, X, Y); }; t(`Обвал ×${snapN}`, 54, 28, H - 32, '#ffc24a', 'left'); t('Лінія обвалу', 26, W - 28, H - 34, '#fff6e6', 'right'); snapC = c;
}
function picture() { const e = $('pic'); e.hidden = !snapC; if (!snapC) return; $('picI').src = snapC.toDataURL('image/jpeg', .82); $('picT').textContent = `Найбільший обвал: ${snapN} ${plural(snapN, 'деталь', 'деталі', 'деталей')}`; }
const on = {
  built(o) { S.hit(o.mat, false, .6); dustAt(o.p, o.mat, 2, .6); },
  land(o, v) { if (v > 2.2 && (o.whole || Math.random() < .3)) { const k = Math.min(1, v / 7); S.hit(o.mat, k > .5, .28 * k + .06); dustAt(new T.Vector3(o.p.x, .1, o.p.z), o.mat, o.whole ? 2 : 1, .8); if (o.whole && v > 4) shake = Math.max(shake, .05); } },
  splash(p, s) { S.splash(); for (let i = 0; i < 7; i++) puffs.add(new T.Vector3(p.x, world.L.wy + .05, p.z), new T.Vector3(rnd(-1, 1), rnd(1.4, 3.4), rnd(-1, 1)), .04 + s * .1, .05, rnd(.4, .7), 0xeaf6fa, .8, 1, 8); }
};
world.onFlash = () => S.thunder();

/* ---------- кадр ---------- */
function frame(dt) {
  time += dt; U.uTime.value = time; U.uPulse.value = .5 + .5 * Math.sin(time * 5); slow = Math.max(0, slow - dt); const sdt = dt * (slow > 0 ? .38 : 1); reload = Math.max(0, reload - dt); shake = damp(shake, 0, 5, dt); view.punch = damp(view.punch, 0, 1.6, dt); flashL.intensity = damp(flashL.intensity, 0, 16, dt);
  // метальник: замах, відскок
  gun.t += dt; const d = gun.d, g = gun.t; let moving = g < 1.2; if (d.to) { const k = g < .13 ? Math.pow(g / .13, 1.6) : g < .4 ? 1 : 1 - clamp((g - .4) / .55, 0, 1); gun.arm.rotation.x = d.from + (d.to - d.from) * k * k * (3 - 2 * k); } else { const k = g < .05 ? g / .05 : Math.exp(-(g - .05) * 7), z = (d.kick || d.recoil || .1) * k; if (d.pivot) gun.arm.position.z = d.pivot[2] + z; else gun.body.position.z = z; gun.body.rotation.x = k * .03; if (d.spin) gun.arm.rotation.z = time * .5; }
  if (!fly && !loadShow.visible && g > .42) { loadShow.visible = true; }
  if (mode === 'shop') { if (tab && time - tT > .02) { tT = time; const a = time * 2.6, k = try_[0] ?? st.trail; wp.set(Math.cos(a) * .95, 1.25 + Math.sin(a * 1.5) * .45, LZ + Math.sin(a) * .95); TRAILS[k].f(puffs, wp, time, 3); } gun.group.rotation.y += dt * .5; moving = moving || q < 2; } else { const want = -Math.atan2(at.x, LZ - at.z) - .05; gun.group.rotation.y = damp(((gun.group.rotation.y + Math.PI) % TAU + TAU) % TAU - Math.PI, want, 7, dt); if (Math.abs(gun.group.rotation.y - want) > .004) moving = true; }
  if (fly) { fly.t += dt; if (!fly.a && fly.t >= 0) { gun.group.updateMatrixWorld(true); release(); } if (fly.a) { let k = Math.min(1, fly.t / fly.T); if (fly.tier === 5) k = k * k * (3 - 2 * k); if (fly.tier === 6) k = k * k; const b = [fly.b.x, fly.b.y, fly.b.z]; path(k, b); wp.set(...tmp); path(Math.min(1, k + .02), b); if (fly.spec) { TRAILS[[0, 4, 1, 5][fly.spec]].f(puffs, wp, time, 3); ammo.scale.setScalar([0, 1.5, 1.2, k > .5 ? 3 : 1.4][fly.spec]); } ammo.position.copy(wp); const mi = gm(), s = Math.floor(mi / 5); if ((mi > 3 && mi < 8) || s > 2) { if (k < .98) ammo.lookAt(wp.x * 2 - tmp[0], wp.y * 2 - tmp[1], wp.z * 2 - tmp[2]); if (s > 2) ammo.rotateZ(time * 6); } else ammo.rotation.set(fly.t * 7, fly.t * 4, fly.t * 3); if (fly.mega) for (let i = 0; i < 2; i++) puffs.add(wp, new T.Vector3(rnd(-.4, .4), rnd(-.3, .4), rnd(-.3, .4)), i ? .03 : .16, i ? 0 : -.1, rnd(.3, .55), i ? 0xfff0c0 : 0xffb040, .9, 1, 1); if (q < 4 || st.trail) TRAILS[st.trail].f(puffs, wp, time, s); moving = true; if (k >= 1) land(); } }
  else if (held && mode === 'play' && reload <= 0 && !bot()) fire();
  if (day && day.duel) duelTurn(dt);
  if (queue.length) { const due = []; queue = queue.filter(e => (e.t -= sdt) > 0 || (due.push(e), false)); due.forEach(e => e.fn()); moving = true; }
  const sub = Math.min(3, Math.ceil(sdt / .017)); if (stage.active || stage.jolts) for (let i = 0; i < sub; i++) stage.step(sdt / sub, on); if (stage.active || moving) shadowDue = true; if (shadowDue && (q < 1 || ++shadowN % 2 === 0)) { ren.shadowMap.needsUpdate = true; shadowDue = false; }
  puffs.update(sdt); world.update(dt);
  // камера
  view.yaw = damp(view.yaw, view.ty, 7, dt); view.pitch = damp(view.pitch, view.tp, 7, dt); view.zoom = damp(view.zoom, view.tz, 7, dt); view.shop = damp(view.shop, mode === 'shop' ? 1 : 0, 5, dt); const idle = mode === 'title' ? Math.sin(time * .22) * .2 : 0;
  cine = damp(cine, done && mode === 'play' ? 1 : 0, done ? .9 : 4, dt); const side = view.yaw > 0 ? -1 : 1; // фінал: камера повільно обходить руїни
  const yaw = view.yaw + idle + .06 + cine * .42 * side, pit = clamp(.235 + view.pitch, .06, 1.15), dist = (cam.aspect < 1 ? 13.7 : 15) * view.zoom * (1 - cine * .14) * (1 - view.punch * .06) * (mode === 'build' && cam.aspect < 1 ? 1 + 1.1 * (1 - off.f) : 1), port = cam.aspect < 1; look.set(0, port ? 1.12 : .95, port ? -.55 : -.2); if (mode === 'title') look.y = port ? 1.9 : 1.2; pos.set(Math.sin(yaw) * Math.cos(pit) * dist, Math.sin(pit) * dist, Math.cos(yaw) * Math.cos(pit) * dist).add(look);
  off.x = damp(off.x, off.tx, 6, dt); off.y = damp(off.y, off.ty, 6, dt); off.f = damp(off.f, off.tf, 6, dt); if (Math.abs(off.x) + Math.abs(off.y) > .5) cam.setViewOffset(innerWidth, innerHeight, off.x, off.y, innerWidth, innerHeight); else if (cam.view) cam.clearViewOffset();
  if (view.shop > .002) { const k = view.shop, r = clamp(1.25 / (Math.tan(cam.fov * Math.PI / 360) * off.f), 4, 11); pA.set(.36 * r, .95 + .3 * r, LZ + .88 * r); lA.set(0, .86, LZ); pos.lerp(pA, k); look.lerp(lA, k); }
  const gy = world.ground(clamp(pos.x, -20, 20), pos.z) + .7; if (pos.y < gy) pos.y = gy; if (shake > .002) { pos.x += Math.sin(time * 71) * shake * .5; pos.y += Math.sin(time * 83 + 1) * shake * .5; } cam.position.copy(pos); cam.lookAt(look);
  const show = mode === 'play' && !fly && !done && view.shop < .1; aim.show(show); if (show) { gun.socket.getWorldPosition(wp); const a = [wp.x, wp.y, wp.z], b = [at.x, at.y, at.z], r = ranks()[1], t = tier(); aim.set((k, o) => R.arc(a, b, k, t, r, o), at, time); }
  world.sky.position.copy(cam.position); ren.render(scene, cam); if (snapT > 0 && (snapT -= sdt) <= 0) snapshot();
}
let cine = 0, prev = 0, shadowDue = false, shadowN = 0, q0 = 0;
function loop(t) {
  requestAnimationFrame(loop); if (window.__manual) return; const raw = t - prev, busy = fly || stage.active || queue.length || ptr.size || held || done || Math.abs(view.yaw - view.ty) + Math.abs(view.pitch - view.tp) + Math.abs(view.zoom - view.tz) > .004, rest = okN > 1 && calm > 700; if (busy) calm = 0; if (raw < ((mode === 'play' && (busy || !rest)) || mode === 'build' || stage.active ? 9.5 : 24)) return; calm += raw; // гравець цілиться й нічого не рухається: вистачить 30 кадрів
   // на швидких екранах досить 60 кадрів, у меню 30: телефон менше гріється
   prev = t; const dt = Math.min(.05, raw / 1000); frame(dt);
  // автоспрощення: повільні кадри знижують щабель аж до найлегшого. Якщо й він не допоміг (телефон сам обмежує кадри), вертаємо середній.
  if (mode !== 'play' || raw > 300 || document.hidden || (rest && !busy)) return; qT += raw; if (++qN < (okN ? 70 : 45)) return; const ms = qT / qN; qT = qN = 0; fps = Math.round(1000 / ms); if (qLock) return;
  if (ms < 21) { slowN = 0; okN++; return; } okN = 0; if (++slowN < (qPrev ? 1 : 2)) return; if (!qPrev) { qPrev = ms; q0 = q; }
  if (q < Q.length - 1) setQ(q + (ms > 42 && q < 3 ? 2 : 1), 1); else { okN = 9; if (ms > qPrev * .9) setQ(Math.max(q0, 2), 1); qLock = true; }
}
// перший щабель за відеочипом: слабким одразу легший, щоб гра не починалася з ривків
function guess() { if (!matchMedia('(pointer:coarse)').matches) return 0; let r = ''; try { const g = ren.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); r = String(x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER)); } catch {} return /Mali-(T|4|G3|G5[127])|PowerVR|Adreno \(TM\) ([345]\d\d|6[01]\d)/.test(r) || navigator.deviceMemory <= 3 ? 3 : 1; }
let okN = 0, calm = 0, slowN = 0, fps = 0, gfx = 0; const GFX = [['авто', -1], ['найкраща', 0], ['середня', 2], ['легка', 4]];
function gfxText() { $('gfx').textContent = `Графіка: ${GFX[gfx][0]}` + (fps ? `, зараз ${fps} ${plural(fps, 'кадр', 'кадри', 'кадрів')} за секунду` : ''); }
function setGfx(v) { gfx = v; const n = GFX[v][1]; qLock = n >= 0; qPrev = slowN = okN = 0; setQ(n < 0 ? guess() : n, 1); }
$('gfx').onclick = () => { setGfx((gfx + 1) % GFX.length); fps = 0; try { localStorage.setItem('obval.gfx', gfx); } catch {} gfxText(); };


/* ---------- дотики ---------- */
const ptr = new Map(), ray = new T.Raycaster(), nd = new T.Vector2(); let two = null;
function point(x, y) { nd.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(nd, cam); const o = ray.ray.origin, d = ray.ray.direction, h = stage.pick(o, d); if (h) { if (h.i !== target) { aimPart(h.i, h.at); if (st.tut === 1 && B.next > 1) { st.tut = 2; hud(); } } else at.copy(h.at); return; } let t = 2; for (; t < 60; t += .15) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t; if (y < world.ground(x, z) + .02) break; } if (t < 40) { at.copy(o).addScaledVector(d, t); at.x = clamp(at.x, -4.5, 4.5); at.z = clamp(at.z, -5, 1.6); at.y = world.ground(at.x, at.z) + .04; target = -1; forecast(); } }
const cv = $('c');
cv.addEventListener('pointerdown', e => { if (mode === 'build' && !ptr.size && !e.button) pickCell(e.clientX, e.clientY); if (mode !== 'play' && mode !== 'build') return; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY, e.button]); two = null; if (mode === 'play' && ptr.size === 1 && !e.button && !fly && !done && !bot()) point(e.clientX, e.clientY); });
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || (mode !== 'play' && mode !== 'build')) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (ptr.size > 1 || p[2]) { const n = ptr.size; view.ty = clamp(view.ty - dx * .006 / n, -1.1, 1.1); view.tp = clamp(view.tp + dy * .004 / n, -.12, .8); if (n > 1) { const [a, b] = [...ptr.values()], l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (two) view.tz = clamp(view.tz * two / l, .55, 1.25); two = l; } } else if (mode === 'build') view.ty = clamp(view.ty - dx * .006, -1.1, 1.1); else if (!fly && !done && !bot()) point(e.clientX, e.clientY); });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); two = null; });
cv.addEventListener('contextmenu', e => e.preventDefault()); cv.addEventListener('wheel', e => { if (mode === 'play') view.tz = clamp(view.tz * (1 + e.deltaY * .0008), .55, 1.25); }, { passive: true });
const F = $('fire'); F.addEventListener('pointerdown', e => { e.preventDefault(); F.setPointerCapture && F.setPointerCapture(e.pointerId); held = true; fire(); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) F.addEventListener(n, () => { held = false; }); F.addEventListener('click', e => { if (e.detail === 0) fire(); });
let cycle = -1; $('find').onclick = () => { if (fly || done || bot()) return; const n = B.parts.length; for (let j = 1; j <= n; j++) { const i = (cycle + j + n) % n; if (B.hp[i] > 0) { cycle = i; aimPart(i); return; } } };
let camI = 0; $('cam').onclick = () => { camI = (camI + 1) % 4; [view.ty, view.tp, view.tz] = [[0, 0, 1], [.75, .12, .92], [-.75, .12, .92], [0, .62, .9]][camI]; };
$('shopB').onclick = () => { if (!fly) sheet('shop'); }; $('mapB').onclick = () => { if (!fly) sheet('maps'); }; $('snd').onclick = () => { if (!st.sound) { st.sound = st.music = true; toast('Звук і музика'); } else if (st.music) { st.music = false; toast('Без музики'); } else { st.sound = false; toast('Тиша'); } S.init(); S.mute(!st.sound); S.musicOn(st.music); hud(); save(); };
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => go(from)); $('take').onclick = () => { st.model = cand; save(); go('play'); };
$('go').onclick = () => { S.init(); go('play'); }; $('go2').onclick = () => { S.init(); sheet('maps'); }; $('again').onclick = () => { day ? reopen() : openLoc(st.loc, true); go('play'); }; for (const id of ['goDay', 'dayM']) $(id).onclick = () => { S.init(); if (!day || done || day.key !== key() || day.custom || day.goal || day.duel) openDay(); go('play'); };
$('pic').onclick = () => { const n = snapN; snapC && snapC.toBlob(async b => { const f = new File([b], 'obval.jpg', { type: 'image/jpeg' }), d = { files: [f], text: `Лінія обвалу: обвал на ${n} ${plural(n, 'деталь', 'деталі', 'деталей')}. ${location.origin + location.pathname}` }; try { if (navigator.canShare && navigator.canShare(d)) await navigator.share(d); else { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = 'obval.jpg'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); toast('Знімок збережено'); } } catch {} }, 'image/jpeg', .9); };
$('share').onclick = async () => { if (day.puz !== undefined) { openPuz(day.puz, true); go('play'); return; } const my = day.custom, t = day.run ? `Лінія обвалу, «Лавина»: ${run.k - 1} ${plural(run.k - 1, 'споруда', 'споруди', 'споруд')} поспіль. А скільки складете ви?` : my ? `Споруда в «Лінії обвалу»: мій результат ${day.best}% за ${day.shots} ${plural(day.shots, 'постріл', 'постріли', 'пострілів')}. А ваш?` : `Лінія обвалу, споруда дня ${dateOf(day.key)}: ${st.day.f}% ${'★'.repeat(st.day.s)}`, url = location.origin + location.pathname + (my ? '#s=' + day.code : ''); try { if (navigator.share) await navigator.share({ text: t, url }); else { await navigator.clipboard.writeText(`${t} ${url}`); toast('Скопійовано'); } } catch {} }; $('wAgain').onclick = () => { day ? reopen() : openLoc(st.loc, true); go('play'); }; $('wNext').onclick = () => { if (day && day.siege !== undefined) { const nx = st.best.findIndex((b, j) => b && !st.sg[j]); if (nx >= 0 && 1 - B.left / B.parts.length >= day.goal / 100 - 1e-9) { openSiege(nx); go('play'); } else { listOf = 'sg'; from = 'play'; go('puzz'); } return; } if (day && day.puz !== undefined) { if (B && Math.floor((1 - B.left / B.parts.length) * 100 + 1e-6) >= day.goal && puzN() < PUZ.length) { openPuz(puzNext()); go('play'); } else { listOf = 'puz'; from = 'play'; go('puzz'); } return; } if (day && day.custom) { const f = day.friend; from = 'play'; openBuilder(f ? '' : day.code); return; } if (day) { openLoc(st.loc); go('play'); return; } if (st.loc + 1 < NAMES.length) { openLoc(st.loc + 1, true); go('play'); } else { from = 'play'; openLoc(st.loc, true); go('maps'); } };
addEventListener('keydown', e => { if (e.key === 'Escape' && (mode === 'shop' || mode === 'maps' || mode === 'puzz' || mode === 'modes')) go(from); if (e.key === 'Escape' && mode === 'medals') go('maps'); if (e.code === 'Space' && mode === 'play' && document.activeElement !== F) { e.preventDefault(); fire(); } });
addEventListener('resize', () => { size(); free(); }); document.addEventListener('visibilitychange', () => { S.pause(document.hidden); held = false; prev = performance.now(); if (document.hidden) save(); });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); $('msg').textContent = 'Екран перезапустився. Оновіть сторінку, поступ збережено.'; document.body.classList.remove('ready'); $('ui').hidden = true; });

/* ---------- старт ---------- */
load(); S.mute(!st.sound); S.musicOn(st.music); const qs = new URLSearchParams(location.search); q = +(qs.get('q') ?? localStorage.getItem('obval.q2') ?? guess()) || 0; if (qs.has('q')) qLock = true; else { const g = +localStorage.getItem('obval.gfx') || 0; if (g > 0 && g < GFX.length) { gfx = g; qLock = true; q = GFX[g][1]; } }
openLoc(st.loc); setGun(st.model); $('go').textContent = st.best.some(b => b) || B.shots ? 'Продовжити' : 'Грати'; go('title');
// посилання на споруду друга
function friend() { const m = /^#s=(\w{24})$/.exec(location.hash), c = m && C.decode(m[1]); if (!c) return; history.replaceState(null, '', location.pathname + location.search); if (!openMine(m[1])) return; day.friend = true; go('title'); $('go').textContent = 'Прийняти виклик'; $('tText').textContent = `Вам надіслали споруду: ${B.parts.length} деталей, ${day.shots} ${plural(day.shots, 'постріл', 'постріли', 'пострілів')}. Зможете скласти її всю?`; }
if (document.fonts) document.fonts.load('400 20px Dela', '×0123456789').catch(() => {});
friend(); addEventListener('hashchange', friend); size(); frame(.016); document.body.classList.add('ready'); requestAnimationFrame(t => { prev = t; loop(t); });
window.OBVAL = { st, openDuel, DU, openSiege, SG, openPuz, PUZ, openRun, get run() { return run; }, openDay, openBuilder, C, get cfg() { return cfg; }, get cell() { return cell; }, get day() { return day; }, R, frame, openLoc, setGun, go, fire, aimPart, view, stage, setQ, ren, scene, cam, world, get B() { return B; }, get fly() { return fly; }, get done() { return done; }, get mode() { return mode; }, get target() { return target; }, get q() { return q; } };

/* ===== Золотий стіл: додаткові механіки й заняття =====
   Завантажується перед game.js. Користується глобальними P, R, actions та ін. з game.js (під час виклику). */
'use strict';
const EXT = (() => {
  /* ---------- типи шкоди: рубальна / колюча / дробильна ---------- */
  const WTYPE = { club: 'blunt', mace: 'blunt', hammer: 'blunt', flail: 'blunt', hoe: 'blunt', scythe: 'slash', sickle: 'slash',
    spear: 'pierce', halberd: 'pierce', pitchfork: 'pierce', bow: 'pierce', crossbow: 'pierce', dagger: 'pierce',
    trident: 'pierce', warpick: 'pierce', javelin: 'pierce', sword: 'slash', saber: 'slash', royal: 'slash', axe: 'slash', axe2: 'slash', handaxe: 'slash', shortsword: 'slash', claymore: 'slash' };
  const TNAME = { blunt: 'дробильна', pierce: 'колюча', slash: 'рубальна' };
  const TDESC = { blunt: 'сильна проти броні, може оглушити', pierce: 'сильна проти звірів, пробиває половину броні', slash: 'сильна проти легкоброньованих, спричиняє кровотечу' };
  /* майстерність: убивства зброєю певного типу відкривають бонус до атаки */
  const mastLv = t => Math.min(25, Math.floor(Math.sqrt(((P.x && P.x.stat && P.x.stat['m_' + t]) || 0) / 10)));
  const mastBonus = t => mastLv(t) * .008;
  function mastKill(t) {
    if (!t) return; ensure(); const s = P.x.stat, k = 'm_' + t, a = mastLv(t); s[k] = (s[k] || 0) + 1;
    if (mastLv(t) > a && typeof toast === 'function') toast('Майстерність (' + TNAME[t] + ') зросла до <b>' + mastLv(t) + '</b>', 'big');
  }
  const typeOf = b => (b && b.look && WTYPE[b.look.type]) || 'slash';
  // клас ворога: armored / beast / light
  const enemyClass = e => (e.armor > 0 || e.armored) ? 'armored' : (e.kind && e.kind !== 'human') ? 'beast' : 'light';
  const MUL = { armored: { slash: .85, pierce: .9, blunt: 1.28 }, beast: { slash: 1, pierce: 1.22, blunt: .94 }, light: { slash: 1.15, pierce: 1, blunt: .98 } };
  function typeMul(wt, e) { return (MUL[enemyClass(e)] || MUL.light)[wt] || 1; }

  /* ---------- стан ---------- */
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const weekKey = () => { const d = new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const dn = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dn); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + 'W' + Math.ceil(((t - y0) / 864e5 + 1) / 7); };
  function ensure() {
    if (!P.x || typeof P.x !== 'object') P.x = {};
    const x = P.x; if (!Array.isArray(x.sc) || x.sc.length < 6) x.sc = [-1, -1, -1, -1, -1, -1];
    x.rate = +x.rate || 0; x.last = +x.last || 0; x.fort = typeof x.fort === 'string' ? x.fort : '';
    x.tries = x.tries && typeof x.tries === 'object' ? x.tries : {}; x.tri = x.tri && typeof x.tri === 'object' ? x.tri : {};
    x.ss = x.ss && typeof x.ss === 'object' ? x.ss : {};
    x.dr = x.dr && typeof x.dr === 'object' ? x.dr : { ld: 0, n: 0 };
    x.stat = x.stat && typeof x.stat === 'object' ? x.stat : {};
    if (x.day !== dayKey()) { x.day = dayKey(); x.q = genQuests(false); x.tries = { dice: 0, arch: 0, fort: 0, anvil: 0, hunt: 0 }; x.tri = {}; x.trc = 0; }
    if (x.wk !== weekKey()) { x.wk = weekKey(); x.wq = genQuests(true); }
    return x;
  }
  function cleanX(s) {
    const o = { sc: [-1, -1, -1, -1, -1, -1] }; if (s && typeof s === 'object') {
      for (const k of ['rate', 'last']) o[k] = typeof s[k] === 'number' && isFinite(s[k]) ? Math.max(0, s[k]) : 0;
      o.fort = FORT.some(f => f.id === s.fort) ? s.fort : ''; o.day = String(s.day || '').slice(0, 12); o.wk = String(s.wk || '').slice(0, 12);
      const cq = l => (Array.isArray(l) ? l : []).slice(0, 6).map(q => (QT[q && q.t] ? { t: q.t, need: Math.max(1, Math.min(1e7, Math.round(+q.need || 1))), have: Math.max(0, Math.min(1e7, Math.round(+q.have || 0))), rw: Math.max(0, Math.min(1e9, Math.round(+q.rw || 0))), item: q.item ? 1 : 0, done: q.done ? 1 : 0 } : null)).filter(Boolean);
      o.q = cq(s.q); o.wq = cq(s.wq);
      o.tries = {}; o.ar = Math.max(0, Math.min(9999, Math.round(+s.ar || 0))); o.cw = COMPS.some(c => c.id === s.cw) ? s.cw : ''; o.tri = {}; for (const k of ['siege', 'race', 'hunt', 'arena', 'fist']) if (s.tri && s.tri[k]) o.tri[k] = 1; o.trc = s.trc ? 1 : 0; o.fb = Math.max(0, Math.min(12, Math.round(+s.fb || 0))); o.sg = Math.max(0, Math.min(999, Math.round(+s.sg || 0))); o.rr = Math.max(0, Math.min(1e6, Math.round(+s.rr || 0))); o.hb = Math.max(0, Math.min(9999, Math.round(+s.hb || 0))); for (const k of ['dice', 'arch', 'fort', 'anvil', 'hunt', 'arena', 'race', 'siege', 'fist']) o.tries[k] = Math.max(0, Math.min(999, Math.round(+(s.tries && s.tries[k]) || 0)));
      o.hc = {}; if (s.hc && typeof s.hc === 'object') { let c = 0; for (const k in s.hc) if (c++ < 200 && s.hc[k] && /^\d{1,3}$/.test(k)) o.hc[k] = 1; }
      o.dr = { ld: Math.max(0, Math.min(1e6, Math.round(+(s.dr && s.dr.ld) || 0))), n: Math.max(0, Math.min(999, Math.round(+(s.dr && s.dr.n) || 0))) };
      o.cm = Math.max(0, Math.min(10, Math.round(+s.cm || 0)));
      o.ch = { i: Math.max(0, Math.min(99, Math.round(+(s.ch && s.ch.i) || 0))), s: Math.max(0, Math.min(2, Math.round(+(s.ch && s.ch.s) || 0))), h: Math.max(0, Math.min(1e9, Math.round(+(s.ch && s.ch.h) || 0))), d: s.ch && s.ch.d ? 1 : 0 };
      o.ss = {}; if (s.ss && typeof s.ss === 'object') { let c = 0; for (const k in s.ss) if (c++ < 80 && s.ss[k]) o.ss[String(k).slice(0, 40)] = 1; }
      o.sc = []; for (let i = 0; i < 6; i++) o.sc.push(s.sc && (s.sc[i] === 0 || s.sc[i] === 1) ? s.sc[i] : -1);
      o.stat = {}; if (s.stat && typeof s.stat === 'object') for (const k in s.stat) if (/^[a-z_]+$/.test(k)) o.stat[k] = Math.max(0, Math.min(1e9, Math.round(+s.stat[k] || 0)));
    } return o;
  }

  /* ---------- завдання князя ---------- */
  const QT = {
    kill: { n: n => 'Здолай ворогів: ' + n, base: 45, sc: 1 },
    beast: { n: n => 'Здолай звірів: ' + n, base: 18, sc: 1 },
    elite: { n: n => 'Здолай елітних ворогів: ' + n, base: 3, sc: .15 },
    loot: { n: n => 'Здобудь предметів: ' + n, base: 14, sc: 1 },
    rare: { n: n => 'Знайди рідкісних речей: ' + n, base: 2, sc: .1 },
    stage: { n: n => 'Пройди рівнів: ' + n, base: 3, sc: 0 },
    chest: { n: n => 'Відкрий скринь: ' + n, base: 6, sc: 0 },
    gold: { n: n => 'Здобудь золота: ' + n, base: 400, sc: 0 },
    crit: { n: n => 'Завдай критичних ударів: ' + n, base: 25, sc: 1 },
    forge: { n: n => 'Прокачай слоти в кузні: ' + n, base: 3, sc: 0 },
    perk: { n: n => 'Обери підсилень у дорозі: ' + n, base: 4, sc: 0 },
    riddle: { n: n => 'Розгадай загадок: ' + n, base: 2, sc: 0 },
    event: { n: n => 'Зустрінь подій у дорозі: ' + n, base: 3, sc: 0 },
    boss: { n: n => 'Переможи босів: ' + n, base: 2, sc: 0 },
    dodge: { n: n => 'Ухились або відбий удари: ' + n, base: 8, sc: .3 },
    hunt: { n: n => 'Вирушай на полювання: ' + n, base: 2, sc: 0 },
    parry: { n: n => 'Відбий щитом важкі удари: ' + n, base: 3, sc: 0 },
    hpts: { n: n => 'Набери очок на полюванні: ' + n, base: 30, sc: 0 },
    rdist: { n: n => 'Проскач гінцем метрів: ' + n, base: 500, sc: 0 },
    wave: { n: n => 'Відбий хвиль у герці: ' + n, base: 7, sc: 0 },
    swave: { n: n => 'Відбий хвиль облоги: ' + n, base: 6, sc: 0 },
    power: { n: n => 'Завдай могутніх ударів: ' + n, base: 15, sc: 0 }
  };
  function genQuests(weekly) {
    const keys = Object.keys(QT).filter(k => (weekly || k !== 'boss') && (k !== 'wave' || P.maxStage > 3) && (k !== 'rdist' || raceOpen() && P.g3) && (k !== 'swave' || siegeOpen() && P.g3)); const out = [], cnt = weekly ? 3 : 3, ms = pdn();
    while (out.length < cnt) {
      const t = keys.splice(ri(0, keys.length - 1), 1)[0], d = QT[t];
      let need = Math.round((d.base + d.sc * ms * (t === 'kill' ? 1.2 : 1)) * (weekly ? 4.5 : 1) * (t === 'gold' ? (1 + ms * .35) : 1));
      if (weekly && t === 'stage') need = 12; if (weekly && t === 'boss') need = 5; if (weekly && (t === 'chest' || t === 'forge' || t === 'perk' || t === 'riddle' || t === 'event')) need = Math.round(need * .8);
      const rw = Math.round((70 + 28 * ms) * (weekly ? 4.5 : 1) * rnd(.9, 1.1));
      out.push({ t, need, have: 0, rw, item: weekly ? 1 : (Math.random() < .35 ? 1 : 0), done: 0 });
    }
    return out;
  }
  /* ---------- ланцюжки завдань: кілька кроків із сюжетом ---------- */
  const CH = [
    { n: 'Помста за село', tx: ['Старий староста просить помститися ватазі, яка спалила хутір.', 'Вистеж ватажка й здолай його.', 'Віддай викуп вдовам.'], st: [['kill', .9], ['boss', .5], ['gold', .9]] },
    { n: 'Княжий гонець', tx: ['Гонець просить розчистити шлях від розбійників.', 'Знайди для нього припаси на дорогу.', 'Доведи гінця до Києва живим.'], st: [['elite', 1], ['loot', 1], ['stage', 1]] },
    { n: 'Обоз купця', tx: ['Купець з Корсуня втратив товари на шляху.', 'Відбий його скрині у розбійників.', 'Поверни крам і візьми винагороду.'], st: [['kill', 1.1], ['chest', 1], ['gold', 1.1]] },
    { n: 'Полювання на перевертня', tx: ['Селяни бачили вовкулаку біля хутора.', 'Пройди нічні рівні й знайди слід.', 'Здолай чудовисько.'], st: [['beast', 1], ['stage', 1], ['boss', .7]] },
    { n: 'Слава дружини', tx: ['Воєвода вчить тебе приймати удари.', 'Покажи майстерність у бою.', 'Здобудь трофеї на згадку.'], st: [['dodge', 1.2], ['crit', 1], ['loot', 1.2]] },
    { n: 'Таємниця волхва', tx: ['Волхв кличе тебе до священного гаю.', 'Збери знаки доль на дорозі.', 'Розгадай останню загадку.'], st: [['event', 1], ['riddle', 1], ['perk', 1]] },
    { n: 'Залізна присяга', tx: ['Коваль бере тебе в учні.', 'Прокачай зброю й обладунки.', 'Доведи, що вмієш битися.'], st: [['forge', 1], ['elite', 1.2], ['boss', .8]] },
    { n: 'Київська змова', tx: ['Хтось шепоче про зраду при дворі.', 'Усуни зрадницьких ватажків.', 'Покажи князеві докази.'], st: [['elite', 1.3], ['boss', 1], ['stage', 1.3]] }
  ];
  const chNeed = (c, s) => { const d = CH[c].st[s], q = QT[d[0]], ms = pdn(); return Math.max(2, Math.round((q.base + q.sc * ms) * d[1] * (1 + s * .25) * (d[0] === 'gold' ? (1 + ms * .35) : 1))); };
  const chRw = (s) => Math.round((90 + 40 * pdn()) * (1 + s * .8));
  function chStep() { const x = ensure(); if (!x.ch) x.ch = { i: 0, s: 0, h: 0, d: 0 }; const c = x.ch; return c.i < CH.length ? c : null; }
  function chClaim() {
    const x = ensure(), c = chStep(); if (!c || !c.d) return; const rw = chRw(c.s); P.gold += rw; let tx = '+' + fmt(rw) + ' з.';
    if (c.s === 2) { const it = genItem(pdn(), { min: 2, boost: 1.2 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += ' і ' + it.name; } else P.gold += sellPrice(it); }
    c.d = 0; c.h = 0; c.s++; if (c.s > 2) { c.s = 0; c.i++; tx += '. Ланцюжок завершено!'; }
    snd('perk'); save(); toast('Ланцюжок завдань: <b>' + tx + '</b>', 'big'); showQuests();
  }
  function chHtml() {
    const c = chStep(); if (!c) return '<h3>Княжі справи</h3><p class="hint">Усі ланцюжки завдань завершено. Слава тобі, воїне!</p>';
    const d = CH[c.i], need = chNeed(c.i, c.s), have = Math.min(need, c.h);
    return '<h3>Княжа справа: ' + d.n + ' <small>(' + (c.s + 1) + '/3)</small></h3><p class="flavor" style="margin:2px 0 6px">' + d.tx[c.s] + '</p><div class="qrow' + (c.d ? ' dn' : '') + '"><div class="qn">' + QT[d.st[c.s][0]].n(fmt(need)) + '</div><div class="qp"><div class="pb"><i style="width:' + Math.round(have / need * 100) + '%"></i></div><span>' + fmt(have) + ' / ' + fmt(need) + '</span></div><div class="qr">' + fmt(chRw(c.s)) + ' з.' + (c.s === 2 ? ' + річ' : '') + '</div>' + (c.d ? '<button class="btn" data-a="chclaim">Забрати</button>' : '') + '</div>';
  }
  function qEv(type, amt) {
    if (!P) return; ensure(); amt = amt || 1; let hit = false;
    for (const l of [P.x.q, P.x.wq]) for (const q of l) if (q.t === type && !q.done) { q.have = Math.min(q.need, q.have + amt); if (q.have >= q.need) { q.done = 1; hit = true; } }
    { const c = chStep(); if (c && !c.d && CH[c.i].st[c.s][0] === type) { c.h += amt; if (c.h >= chNeed(c.i, c.s)) { c.d = 1; hit = true; } } }
    if (hit && typeof toast === 'function') { toast('<b style="color:#ffd84a">Завдання виконано!</b> <span class="dim">Забери нагороду в таборі</span>', 'big'); snd('perk'); }
  }
  function claimable() { ensure(); const c = chStep(); return !!(c && c.d) || [P.x.q, P.x.wq].some(l => l.some(q => q.done === 1)); }
  function claim(i, weekly) {
    const q = (weekly ? P.x.wq : P.x.q)[i]; if (!q || q.done !== 1) return; q.done = 2; P.gold += q.rw;
    let tx = '+' + fmt(q.rw) + ' з.';
    if (q.item) { const it = genItem(pdn(), { min: weekly ? 2 : 1, boost: weekly ? 1.5 : .6 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += ' + ' + it.name; } else { P.gold += sellPrice(it); tx += ' + ' + fmt(sellPrice(it)) + ' з. (торба повна)'; } }
    snd('coin'); toast('Нагорода: <b>' + tx + '</b>', 'big'); save();
  }
  function questHtml() {
    const row = (q, i, wk) => '<div class="qrow' + (q.done === 2 ? ' dn' : '') + '"><div class="qn">' + QT[q.t].n(fmt(q.need)) + '</div><div class="qp"><div class="pb"><i style="width:' + Math.round(q.have / q.need * 100) + '%"></i></div><span>' + fmt(q.have) + ' / ' + fmt(q.need) + '</span></div>' +
      '<div class="qr">' + fmt(q.rw) + ' з.' + (q.item ? ' + річ' : '') + '</div>' + (q.done === 1 ? '<button class="btn" data-a="qclaim" data-i="' + i + '" data-w="' + (wk ? 1 : 0) + '">Забрати</button>' : q.done === 2 ? '<span class="dim">Отримано</span>' : '') + '</div>';
    const x = ensure();
    return chHtml() + '<h3>Завдання князя (щодня)</h3>' + x.q.map((q, i) => row(q, i, 0)).join('') + '<h3>Княже веління (тиждень)</h3>' + x.wq.map((q, i) => row(q, i, 1)).join('');
  }

  /* ---------- повернення після відсутності ---------- */
  function noteRun(gold, t) { if (t > 20 && gold > 0) { const x = ensure(); const r = gold / t; x.rate = x.rate ? x.rate * .7 + r * .3 : r; } }
  function offline() {
    const x = ensure(), now = Date.now(); const prev = x.last; x.last = now; if (!prev || !x.rate) { save(); return; }
    const sec = Math.min(2 * 3600, (now - prev) / 1000); if (sec < 600) { save(); return; }
    const g = Math.round(sec * x.rate * .04); if (g < 10) { save(); return; }
    P.gold += g; save();
    return '<h2>З поверненням!</h2><p class="flavor">Поки тебе не було (' + (sec >= 3600 ? Math.floor(sec / 3600) + ' год ' : '') + Math.floor(sec % 3600 / 60) + ' хв), дружина стерегла рубежі й принесла здобич: <b class="gold">+' + fmt(g) + ' з.</b></p><p class="hint">Нараховується за час відсутності, але не більше ніж за 2 години.</p>';
  }
  /* підказки новачкові: кожна показується один раз */
  const HINTS = {
    item: 'Це перша здобич! Кращі речі герой одягає сам. Усе, що знайдено, лежить у «Речах».',
    perk: 'Підсилення діють до кінця рівня. Дивись на колір: золотий — найсильніший.',
    camp: 'У таборі за золото будуються споруди, там же — завдання князя й розваги з нагородами.',
    forge: 'У «Речах» можна прокачувати цілі слоти: бонус лишається, навіть коли міняєш предмет.',
    strike: 'Тисни «Удар» або просто торкайся поля бою: могутній удар б\'є кількох ворогів одразу.',
    block: 'Ворог замахнувся! Натисни «Щит» або торкнися поля бою, поки над ним «!»: удар повернеться до нього.',
    cry: 'Лють повна! «Клич» лікує, відкидає ворогів і пришвидшує атаки на 6 секунд.',
    mastery: 'Очки вмінь витрачай у «Навичках»: зверху є «Майстерність бою» для удару, щита й кличу.',
    type: 'Тип зброї важливий: дробильна — проти броні, колюча — проти звірів, рубальна — проти легких ворогів.'
  };
  function hint(id) {
    if (window.__TEST || !HINTS[id]) return; ensure(); const k = 'h_' + id; if (P.x.stat[k]) return; P.x.stat[k] = 1;
    setTimeout(() => { if (typeof toast === 'function') toast('<b>Порада:</b> ' + HINTS[id], 'big'); }, 700);
  }
  function tick() { if (P && P.x) P.x.last = Date.now(); }

  /* ---------- гадання (щоденна прикмета на наступний рівень) ---------- */
  const FORT = [
    { id: 'f_gold', n: 'Золота доля', d: '+20% золота на наступному рівні', m: { goldPct: .2 } },
    { id: 'f_xp', n: 'Мудрий день', d: '+25% досвіду на наступному рівні', m: { xp: .25 } },
    { id: 'f_atk', n: 'Грізна сила', d: '+12% атаки на наступному рівні', m: { atkPct: .12 } },
    { id: 'f_luck', n: 'Щаслива зірка', d: '+20% удачі на наступному рівні', m: { luck: .2 } },
    { id: 'f_hp', n: 'Міцне здоров\'я', d: '+15% здоров\'я на наступному рівні', m: { hpPct: .15 } }
  ];
  function registerPerks() {
    for (const f of FORT) if (!PERKS.some(p => p.id === f.id)) PERKS.push({ id: f.id, n: f.n, d: f.d, ic: 'rune', rar: 1, m: f.m, hid: 1 });
    for (const h of [{ id: 'whet', n: 'Нагострена зброя', d: '+14% до атаки', ic: 'hammer', m: { atkPct: .14 } }, { id: 'meal', n: 'Ситна вечеря', d: '+18% до здоров\'я', ic: 'honey', m: { hpPct: .18 }, heal: .3 }])
      if (!PERKS.some(p => p.id === h.id)) PERKS.push(Object.assign({ rar: 0, hid: 1 }, h));
  }
  /* ---------- сюжетні рівні: розповідь перед боєм і вибір, що впливає на рівень ---------- */
  const STORY = {
    'Млин на Ірпені': { x: 'Колесо млина крутиться само, хоч води немає. Мельник шепоче: «То водяник вернувся за боргом…»', o: [['Залишити хліб на греблі', 'f_hp'], ['Перевірити млин із мечем', 'f_atk']] },
    'Печенізьке кочовище': { x: 'Хан Куря хизується кубком, зробленим із черепа князя. Його воїни сміються, та їхні коні втомлені.', o: [['Ударити на світанку', 'f_atk'], ['Підпалити обози', 'f_gold']] },
    'Деревлянська земля': { x: 'Деревляни ховаються в лісі: пам\'ятають Ольжину помсту. Стежка вкрита ловчими ямами.', o: [['Йти слід у слід за мисливцем', 'f_luck'], ['Пустити вперед щит', 'f_hp']] },
    'Корсунь': { x: 'У портовому місті пахне ладаном і смолою. Грецький купець пропонує свій амулет за добру звістку.', o: [['Продати вістку', 'f_gold'], ['Взяти амулет', 'f_luck']] },
    'Ніч Купала': { x: 'Дівчата пускають вінки по воді, парубки скачуть через вогонь. Та в кущах щось хихоче…', o: [['Скочити через вогонь', 'f_hp'], ['Піти на сміх у кущі', 'f_xp']] },
    'Каяла': { x: 'На березі Каяли лежать стяги Ігоревого війська. Вітер доносить плач Ярославни з далекого Путивля.', o: [['Забрати стяг', 'f_atk'], ['Помолитися за полеглих', 'f_hp']] },
    'Карпатський перевал': { x: 'Пастухи кажуть, що вночі над перевалом виє щось, схоже на людину. Вівці тримаються купи.', o: [['Лишитися на нічний дозор', 'f_xp'], ['Пройти перевал до світанку', 'f_atk']] },
    'Битва на льоду': { x: 'Озеро скрипить під копитами. Попереду залізна стіна чужинців, позаду — рідна земля.', o: [['Тримати стрій', 'f_hp'], ['Ударити в обхід', 'f_atk']] },
    'Спалене городище': { x: 'Попіл ще теплий. Хтось із вцілілих тягне тебе за рукав: «У погребі є зброя, та там темно…»', o: [['Спуститись у погріб', 'f_gold'], ['Допомогти пораненим', 'f_hp']] },
    'Софійський собор': { x: 'Під золотими банями співає хор. У тіні колони стоїть чоловік, що не молиться — рахує охорону.', o: [['Стежити за ним', 'f_luck'], ['Помолитися перед боєм', 'f_hp']] },
    'Київ палає': { x: 'Заграва над Подолом. Кияни виносять із вогню дітей і ікони. Тобі кричать: «Княже, веди!»', o: [['Вести людей до води', 'f_hp'], ['Гнати підпалювачів', 'f_atk']] },
    'Змієва нора': { x: 'У глибині печери тліє вогонь, стіни вкриті лускою. Давня легенда стоїть перед тобою на повний зріст.', o: [['Вдарити першим', 'f_atk'], ['Дочекатися, поки він засне', 'f_luck']] },
    'Рідне село': { x: 'Над селом піднімається дим: вовки зарізали худобу. Староста дивиться на тебе з надією: «Ти ж не втечеш, Ярку?»', o: [['Взяти вила й піти слідами', 'whet'], ['Спершу наколоти дров для вечері', 'meal']] },
    'Дрімучий ліс': { x: 'Старий мисливець застерігає: у цьому лісі пропадають люди. Він простягає тобі оберіг із вовчого зуба.', o: [['Узяти оберіг', 'f_luck'], ['Відмовитися й іти сміливо', 'f_atk']] },
    'Болото': { x: 'Над трясовиною пливуть вогники. Кажуть, вони заводять мандрівників у багно, але й виводять до скарбів.', o: [['Піти за вогниками', 'f_gold'], ['Триматися стежки', 'f_hp']] },
    'Придніпров\'я': { x: 'Рибалки розповідають: печеніги переправляються вночі. Дозорний просить допомогти, натомість обіцяє досвід бувалого воїна.', o: [['Стати в дозор разом із ним', 'f_xp'], ['Обійти береги самому', 'f_luck']] },
    'Половецький степ': { x: 'Вітер несе запах диму й кінського поту. Попереду розкинувся табір кочівників. Хтось має зазирнути до нього першим.', o: [['Прокрастися й підслухати', 'f_luck'], ['Пробити шлях напролом', 'f_atk']] },
    'Печерний монастир': { x: 'У глибині печер чути псалми. Чернець каже: «Тут спочивають святі, але й нечисть знайшла прихисток. Благослови зброю або випий води з джерела».', o: [['Прийняти благословення', 'f_atk'], ['Випити святої води', 'f_hp']] },
    'Тмутараканський берег': { x: 'На березі море, і чутно шум чужих голосів. Купці з Візантії пропонують платню за охорону обозу.', o: [['Найнятися до купців', 'f_gold'], ['Дослухатися до розвідників', 'f_xp']] },
    'Нічний обоз': { x: 'Темрява, скрип коліс. Хтось крадеться вздовж обозу. Ватажок тіней десь поруч.', o: [['Засісти в засідці', 'f_atk'], ['Запалити смолоскипи', 'f_hp']] },
    'Облога міста': { x: 'За мурами чутно лайку воєвод. Стіни тримаються на останніх силах. Князь шле тебе до брами.', o: [['Очолити вилазку', 'f_atk'], ['Укріпити стіну', 'f_hp']] },
    'Темні землі': { x: 'Небо чорне, птахи мовчать. Кажуть, у цих землях владарює той, кого не бере залізо. Але в кожного безсмертя є слабке місце.', o: [['Шукати слабке місце', 'f_xp'], ['Покластися на силу', 'f_atk']] },
    'Київська облога': { x: 'Зрадники відчинили частину воріт. Київ у вогні, але в Софії ще б\'ють дзвони.', o: [['Бити по зрадниках першими', 'f_atk'], ['Берегти сили для боса', 'f_hp']] },
    'Шлях до Києва': { x: 'Дорога веде до стольного граду. На узбіччі стоять купці: «Не їдь сам, там розбійники». Інші сміються — мовляв, хто ж пограбує воїна?', o: [['Піти з обозом', 'f_hp'], ['Поспішити самому', 'f_gold']] },
    'Змієві вали': { x: 'Стародавні вали тягнуться до обрію. Старі кажуть: їх насипав сам Змієборець. Щось ворушиться під землею.', o: [['Торкнутися давнього каменя', 'f_atk'], ['Обережно обійти вали', 'f_luck']] },
    'Дорога на Царгород': { x: 'Купці розповідають про далекий Царгород, де золото лежить, мов пісок. Але дорога до нього довга й небезпечна.', o: [['Розпитати їх за чарку', 'f_xp'], ['Узяти їхній оберіг', 'f_hp']] },
    'Карпатські ліси': { x: 'Гори закриті хмарами. Пастух шепоче про духів полонин: вони дарують лише тим, хто чемний.', o: [['Залишити хліб на камені', 'f_luck'], ['Пройти мовчки', 'f_atk']] },
    'Поле битви': { x: 'Чорні ворони кружляють над давнім полем. Земля досі пам\'ятає мечі. Серед списів стирчить іржавий шолом.', o: [['Узяти шолом із собою', 'f_hp'], ['Вшанувати полеглих', 'f_xp']] },
    'Князівські усобиці': { x: 'Два князі сперечаються за стіл, а селяни платять кров\'ю. Тебе кличуть обидві сторони.', o: [['Стати на бік слабшого', 'f_hp'], ['Служити тому, хто платить', 'f_gold']] },
    'Вовче лігво': { x: 'У ярах густо тхне вовчим. Свіжі сліди ведуть углиб: тут живе щось більше за звичайного вовка.', o: [['Йти слідами', 'f_atk'], ['Влаштувати засідку', 'f_luck']] },
    'Зимовий шлях': { x: 'Сніг по пояс, вітер крає обличчя. Дід на санях пропонує підвезти — а натомість просить лише чарку меду.', o: [['Сісти на сани', 'f_hp'], ['Іти пішки для гарту', 'f_xp']] },
    'Руїни Вишгорода': { x: 'Колись тут стояло гарне місто. Тепер лише обвуглені балки й тиша. Щось блищить у попелі.', o: [['Розгребти попіл', 'f_gold'], ['Помолитися за загиблих', 'f_hp']] },
    'Чорний ліс': { x: 'Дерева тут майже чорні. Птахи не співають. Кажуть, що в цьому лісі живе Соловей, чий свист валить з ніг.', o: [['Заткнути вуха воском', 'f_hp'], ['Іти на звук', 'f_atk']] },
    'Дике поле': { x: 'Безкрає поле, де нікого не зустрінеш, крім вітру й вершників. Тут закон — тільки меч.', o: [['Тримати щит напоготові', 'f_hp'], ['Ховатися в траві', 'f_luck']] },
    'Золоті ворота': { x: 'Воротарі зустрічають тебе поглядами, в яких і шана, і заздрість. Ти вже не той смерд, що виходив із села.', o: [['Вклонитися воротарям', 'f_xp'], ['Пройти з піднятою головою', 'f_atk']] },
    'Київ': { x: 'Золоті ворота відчинені. Бояри чекають на площі. Останній бій за золотий стіл починається тут і зараз.', o: [['Іти з піднятою головою', 'f_xp'], ['Помолитися перед боєм', 'f_hp']] }
  };
  function showStory(name) {
    const st = STORY[name]; if (!st || !R) return false;
    R.state = 'event'; R.stOpts = st.o;
    openModal('<h2>' + name + '</h2><p class="story">' + st.x + '</p><div class="btns col">' + st.o.map((o, i) => '<button class="btn big" data-a="stc" data-i="' + i + '">' + o[0] + '</button>').join('') + '</div>');
    return true;
  }
  function onRunStart() { ensure();
    if (!window.__TEST && !window.__boot && STORY[R.def.n] && !P.x.ss[R.def.n]) { P.x.ss[R.def.n] = 1; showStory(R.def.n); } if (P.x.fort) { R.perks.push(P.x.fort); const f = FORT.find(f => f.id === P.x.fort); P.x.fort = ''; if (f && !window.__TEST) setTimeout(() => toast('Гадання збулося: <b>' + f.n + '</b>', 'big'), 1500); } }

  /* ---------- нові події в дорозі ---------- */
  const RIDDLES = [
    { q: 'Без рук, без ніг, а ворота відчиняє.', a: ['Вітер', 'Ключ', 'Сторож'], c: 0 },
    { q: 'Сидить дід у ста шубах: хто його роздягає, той сльози проливає.', a: ['Капуста', 'Цибуля', 'Сніп'], c: 1 },
    { q: 'Вдень спить, уночі літає, очима блимає, людей лякає.', a: ['Кажан', 'Сова', 'Куріпка'], c: 1 },
    { q: 'Сто одежин, і всі без застібок.', a: ['Цибуля', 'Капуста', 'Гриб'], c: 1 },
    { q: 'Золоте коло по небу котиться, а вночі ховається.', a: ['Сонце', 'Щит', 'Місяць'], c: 0 },
    { q: 'Без крил, а летить; без ніг, а біжить; без рота, а співає.', a: ['Стріла', 'Вітер', 'Річка'], c: 1 },
    { q: 'Що від води росте, а в воді гине?', a: ['Лід', 'Мох', 'Сіль'], c: 2 },
    { q: 'Не вогонь, а пече; не птах, а летить; не ворог, а болить.', a: ['Мороз', 'Куля', 'Жало'], c: 2 },
    { q: 'Дві сестри біжать і ніколи не наздоженуть одна одну.', a: ['Колеса воза', 'Річки', 'Тіні'], c: 0 },
    { q: 'Чим більше з нього береш, тим більшим воно стає.', a: ['Яма', 'Курган', 'Вогонь'], c: 0 }
  ];
  const EVT = {
    trader: { prop: 'cart', t: 'Мандрівний торговець', d: 'Купець розстелив крам просто на дорозі: «Для воїна — найкраще, але за золото».' },
    riddle: { prop: 'volkhv', t: 'Мудрець загадує загадку', d: 'Сивий мудрець сидить на пні: «Відгадаєш — не пошкодуєш. Схибиш — не журись».' },
    rest: { prop: 'campfire', t: 'Привал біля вогнища', d: 'Дружинники розвели багаття й кличуть до теплого куреня. Чим скористаєшся?' }
  };
  Object.assign(EVT, {
    shrine: { prop: 'idol', t: 'Капище на узліссі', d: 'Серед дубів стоїть дерев\'яний ідол із дарами до підніжжя. Старі кажуть: хто вшанує богів, тому й удача. А хто зневажить…' },
    barrow: { prop: 'sign', t: 'Старий курган', d: 'У схилі кургану зяє розкопана нора, з неї тягне холодом. Тут поховано воїна з мечем і скарбом. А може, не лише його.' },
    wounded: { prop: 'cart', t: 'Поранений гонець', d: 'Біля розбитого воза лежить гонець із княжою печаткою. Він ледве дихає: «Допоможи… і я не забуду».' },
    spring: { prop: 'well', t: 'Свята криниця', d: 'Біля криниці прив\'язані стрічки: люди приходять сюди по сили. Вода прохолодна й чиста.' },
    ambush: { prop: 'cart', t: 'Засідка!', d: 'З-за воза виходять озброєні люди: «Гроші або життя, воїне!»' }
  });
  const rndPerk = () => pick(PERKS.filter(p => !p.hid));
  function showChoice(key, opts, extra) {
    const r = R; r.evOpts = opts;
    openModal('<h2>' + EVT[key].t + '</h2><p class="flavor">' + EVT[key].d + '</p>' + (extra || '') + '<div class="btns col">' + opts.map((o, i) => '<button class="btn ' + (o.big ? 'big' : '') + '" data-a="evc" data-i="' + i + '"' + (o.dis ? ' disabled' : '') + '>' + o.t + '</button>').join('') + '</div>');
  }
  function resolveEv(i) {
    const o = R.evOpts && R.evOpts[+i]; if (!o || o.dis) return; R.evOpts = null; P.st.events = (P.st.events | 0) + 1; qEv('event'); closeModal(); R.state = 'run'; o.fn && o.fn();
  }
  function showNewEvent(key) {
    const r = R, n = r.dn, h = r.hero;
    if (key === 'shrine') {
      const cost = Math.round(40 + 22 * n);
      showChoice(key, [
        { t: 'Принести дар (' + cost + ' з.): підсилення', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; choosePerk(rndPerk().id, false); fx(h.x, GY - 44, 'text', 'Боги прихильні', '#ffe27a'); } },
        { t: 'Узяти дари з-під ідола', fn() { const g = addGold((60 + 25 * n) * rnd(1, 1.4)); fx(h.x, GY - 40, 'gold', '+' + g, '#ffd84a'); if (Math.random() < .5) { h.hp = Math.max(1, h.hp - h.max * .25); snd('hurt'); toast('Боги гніваються: <b>-25% здоров\'я</b>', 'dim'); } else toast('Дари взято: <b>+' + g + ' з.</b>', 'big'); } },
        { t: 'Піти далі', fn() { } }]);
    } else if (key === 'barrow') {
      showChoice(key, [
        { t: 'Розкопати курган', big: 1, fn() {
          const x = Math.random();
          if (x < .45) { giveItem(genItem(n, { min: 2, boost: 1.1 }), h.x + 10); toast('У кургані знайдено <b>скарб</b>', 'big'); }
          else if (x < .8) { toast('Курган прокинувся! <b>Вартові з-під землі</b>', 'big'); for (let i = 0; i < 3; i++) spawnEnemy('upyr', n, h.x + 120 + i * 24, false, null, i === 0 ? pick(ELITES) : null); }
          else { const g = addGold(40 + 18 * n); toast('Лише кілька монет: <b>+' + g + ' з.</b>', 'dim'); }
        } },
        { t: 'Не тривожити мертвих', fn() { choosePerk('meal', true); toast('Ти вшанував предків: <b>відновлено сили</b>', 'big'); } }]);
    } else if (key === 'wounded') {
      const cost = Math.round(20 + 9 * n);
      showChoice(key, [
        { t: 'Перев\'язати та віддати припаси (' + cost + ' з.)', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; const it = genItem(n + 1, { min: 2, boost: 1.0 }); giveItem(it, h.x + 10); addXp(30 + 10 * n); toast('Гонець дякує: <b>княжий дарунок</b>', 'big'); } },
        { t: 'Обшукати його сумку', fn() { const g = addGold((30 + 12 * n) * rnd(1, 1.5)); toast('Сумка: <b>+' + g + ' з.</b> Але сумління мучить', 'dim'); } },
        { t: 'Пройти повз', fn() { } }]);
    } else if (key === 'spring') {
      showChoice(key, [
        { t: 'Напитися: повне здоров\'я', big: 1, fn() { h.hp = h.max; snd('revive'); fx(h.x, GY - 44, 'text', 'Сили відновлено!', '#9ff5a0'); } },
        { t: 'Наповнити баклагу: підсилення', fn() { choosePerk(pick(['whet', 'meal']), false); } }]);
    } else if (key === 'gusliar') {
      const cost = Math.round(15 + 7 * n);
      showChoice(key, [
        { t: 'Кинути монети (' + cost + ' з.)', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; choosePerk('whet', false); addXp(25 + 8 * n); toast('Билина надихає: <b>+досвід, +атака</b>', 'big'); } },
        { t: 'Послухати задарма', fn() { addXp(14 + 5 * n); toast('Гарна пісня: <b>+досвід</b>', 'dim'); } }]);
    } else if (key === 'thief') {
      showChoice(key, [
        { t: 'Простити й відпустити', big: 1, fn() { if (Math.random() < .6) { giveItem(genItem(n, { min: 1, boost: .8 }), h.x + 10); toast('Злодій віддячив: <b>знайшов тобі річ</b>', 'big'); } else toast('Злодій втік, не озирнувшись', 'dim'); } },
        { t: 'Віддати на суд (нагорода від селян)', fn() { const g = addGold((35 + 12 * n) * rnd(1, 1.3)); toast('Селяни дякують: <b>+' + g + ' з.</b>', 'big'); } }]);
    } else if (key === 'ferry') {
      const cost = Math.round(10 + 5 * n);
      showChoice(key, [
        { t: 'Заплатити перевізнику (' + cost + ' з.)', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; snd('coin'); choosePerk('meal', true); toast('Переправа спокійна: <b>відпочив</b>', 'big'); } },
        { t: 'Перейти вбрід', fn() { h.hp = Math.max(1, h.hp - h.max * .15); snd('hurt'); const g = addGold(25 + 10 * n); toast('Холодна вода: <b>-15% здоров\'я</b>, знайшов <b>' + g + ' з.</b> на дні', 'dim'); } }]);
    } else if (key === 'wedding') {
      const cost = Math.round(25 + 10 * n);
      showChoice(key, [
        { t: 'Приєднатися до весілля', big: 1, fn() { choosePerk('song', false); toast('Весільна пісня: <b>сили додалося</b>', 'big'); } },
        { t: 'Подарувати молодятам (' + cost + ' з.)', dis: P.gold < cost, fn() { P.gold -= cost; snd('coin'); addXp(45 + 14 * n); giveItem(genItem(n, { min: 1, boost: .6 }), h.x + 10); toast('Молодята дякують: <b>дар і досвід</b>', 'big'); } },
        { t: 'Піти далі', fn() { } }]);
    } else if (key === 'bees') {
      showChoice(key, [
        { t: 'Забрати мед із борті', big: 1, fn() { if (Math.random() < .55) { h.hp = h.max; snd('revive'); toast('Солодкий мед: <b>повне здоров\'я</b>', 'big'); } else { h.hp = Math.max(1, h.hp - h.max * .15); snd('hurt'); toast('Бджоли розлютилися: <b>-15% здоров\'я</b>', 'dim'); } } },
        { t: 'Покликати бортника', fn() { const g = addGold(30 + 12 * n); toast('Бортник дякує: <b>+' + g + ' з.</b>', 'dim'); } }]);
    } else if (key === 'duel') {
      showChoice(key, [
        { t: 'Прийняти виклик на двобій', big: 1, fn() { const pool = Object.keys(r.def.pool); spawnEnemy(pick(pool), n, h.x + 120, false, null, pick(ELITES)); giveItem(genItem(n + 1, { min: 2, boost: 1.1 }), h.x + 10); toast('Чемпіон виходить на двобій! <b>Нагорода вже при тобі</b>', 'big'); } },
        { t: 'Відмовитись із честю', fn() { addXp(12 + 4 * n); } }]);
    } else if (key === 'smith') {
      const cost = Math.round(30 + 14 * n);
      showChoice(key, [
        { t: 'Заточити зброю (' + cost + ' з.)', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; snd('coin'); choosePerk('whet', false); toast('Коваль працює: <b>гостріша зброя</b>', 'big'); } },
        { t: 'Допомогти в кузні за хліб', fn() { addXp(20 + 7 * n); choosePerk('meal', true); toast('Допоміг коваленку: <b>+досвід, відпочинок</b>', 'dim'); } },
        { t: 'Піти далі', fn() { } }]);
    } else if (key === 'hermit') {
      showChoice(key, [
        { t: 'Попросити благословення', big: 1, fn() { choosePerk(rndPerk().id, false); fx(h.x, GY - 44, 'text', 'Благословення', '#ffe27a'); } },
        { t: 'Залишити дар зі здобичі', fn() { const g = Math.round(20 + 8 * n); if (P.gold >= g) { P.gold -= g; addXp(40 + 14 * n); toast('Старець молиться за тебе: <b>+досвід</b>', 'big'); } else toast('Нема чим віддячити', 'dim'); } }]);
    } else if (key === 'caravan') {
      showChoice(key, [
        { t: 'Відбити обоз від грабіжників', big: 1, fn() { const pool = Object.keys(r.def.pool); for (let i = 0; i < 3; i++) spawnEnemy(pick(pool), n, h.x + 110 + i * 24, false, null, i === 0 ? pick(ELITES) : null); giveItem(genItem(n + 1, { min: 2, boost: 1.1 }), h.x + 10); toast('Купці дякують: <b>нагорода</b>, але розбійники близько!', 'big'); } },
        { t: 'Узяти, що лишилося', fn() { const g = addGold((45 + 16 * n) * rnd(1, 1.4)); toast('Підібрано: <b>+' + g + ' з.</b>', 'dim'); } }]);
    } else if (key === 'chestc') {
      showChoice(key, [
        { t: 'Відкрити прокляту скриню', big: 1, fn() { const x = Math.random(); if (x < .5) { giveItem(genItem(n + 2, { min: 3, boost: 1.2 }), h.x + 10); toast('Скриня не лукавила: <b>рідкісна річ</b>', 'big'); } else { h.hp = Math.max(1, h.hp - h.max * .3); snd('hurt'); toast('Прокляття: <b>-30% здоров\'я</b>', 'dim'); } } },
        { t: 'Обійти стороною', fn() { addXp(10 + 4 * n); } }]);
    } else if (key === 'fortune') {
      const cost = Math.round(20 + 8 * n);
      showChoice(key, [
        { t: 'Ворожити на долю (' + cost + ' з.)', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; snd('coin'); const x = Math.random(); if (x < .4) { choosePerk(rndPerk().id, false); } else if (x < .75) { giveItem(genItem(n, { min: 1, boost: .9 }), h.x + 10); toast('Ворожка: <b>«Знайдеш річ»</b>', 'big'); } else toast('Ворожка мовчить і хитає головою', 'dim'); } },
        { t: 'Не вірити у вороження', fn() { addXp(10 + 4 * n); } }]);
    } else if (key === 'orphan') {
      showChoice(key, [
        { t: 'Поділитися харчем', big: 1, fn() { h.hp = Math.max(1, h.hp - h.max * .08); const g = addGold(40 + 14 * n); toast('Старший брат віддячив скарбом: <b>+' + g + ' з.</b>', 'big'); addXp(25 + 8 * n); } },
        { t: 'Показати дорогу до села', fn() { addXp(18 + 6 * n); } }]);
    } else if (key === 'wolfpack') {
      showChoice(key, [
        { t: 'Нагодувати зграю', big: 1, fn() { h.hp = Math.max(1, h.hp - h.max * .1); choosePerk('fury', false); toast('Вовки визнали тебе: <b>лють</b>', 'big'); } },
        { t: 'Відбитися', fn() { for (let i = 0; i < 3; i++) spawnEnemy('wolf', n, h.x + 110 + i * 22, false, null, null); toast('Вовки кидаються!', 'big'); } }]);
    } else if (key === 'market') {
      const cost = Math.round(35 + 12 * n);
      showChoice(key, [
        { t: 'Купити річ на ярмарку (' + cost + ' з.)', big: 1, dis: P.gold < cost, fn() { P.gold -= cost; snd('coin'); giveItem(genItem(n + 1, { min: 2, boost: 1.0 }), h.x + 10); toast('Вдала покупка: <b>цінна річ</b>', 'big'); } },
        { t: 'Продати трофеї', fn() { const g = addGold((30 + 10 * n) * rnd(1, 1.3)); toast('Продано: <b>+' + g + ' з.</b>', 'dim'); } }]);
    } else if (key === 'wellwish') {
      showChoice(key, [
        { t: 'Кинути монету в криницю', big: 1, dis: P.gold < 10, fn() { P.gold -= 10; snd('coin'); if (Math.random() < .5) choosePerk(rndPerk().id, false); else { h.hp = h.max; snd('revive'); toast('Криниця дарує сили', 'big'); } } },
        { t: 'Набрати води', fn() { h.hp = Math.min(h.max, h.hp + h.max * .35); snd('revive'); } }]);
    } else if (key === 'pilgrim') {
      showChoice(key, [
        { t: 'Вислухати оповідь прочанина', big: 1, fn() { addXp(35 + 12 * n); choosePerk('whet', false); toast('Прочанин ділиться мудрістю: <b>+досвід, +атака</b>', 'big'); } },
        { t: 'Подати милостиню (' + Math.round(12 + 5 * n) + ' з.)', dis: P.gold < Math.round(12 + 5 * n), fn() { P.gold -= Math.round(12 + 5 * n); snd('coin'); h.hp = h.max; snd('revive'); toast('Благословення прочанина: <b>повне здоров\'я</b>', 'big'); } },
        { t: 'Піти далі', fn() { } }]);
    } else if (key === 'tribute') {
      const pay = Math.round(20 + 9 * n);
      showChoice(key, [
        { t: 'Віддати данину (' + pay + ' з.)', dis: P.gold < pay, fn() { P.gold -= pay; snd('coin'); addXp(30 + 10 * n); toast('Княжі люди задоволені: <b>+досвід</b>', 'dim'); } },
        { t: 'Відмовитись і прийняти бій', big: 1, fn() { const pool = Object.keys(r.def.pool); for (let i = 0; i < 2; i++) spawnEnemy(pick(pool), n, h.x + 110 + i * 24, false, null, i === 0 ? pick(ELITES) : null); giveItem(genItem(n + 1, { min: 2, boost: 1.0 }), h.x + 10); toast('Збирачі кидаються в бій, але <b>скарб уже твій</b>!', 'big'); } }]);
    } else if (key === 'skomorokh') {
      showChoice(key, [
        { t: 'Дивитися виставу', big: 1, fn() { choosePerk('song', false); toast('Скоморохи веселять: <b>піднесений дух</b>', 'big'); } },
        { t: 'Пограти в кості зі скоморохом (15 з.)', dis: P.gold < 15, fn() { P.gold -= 15; if (Math.random() < .5) { const g = addGold(60 + 20 * n); toast('Пощастило: <b>+' + g + ' з.</b>', 'big'); } else toast('Скоморох виграв, регочучи', 'dim'); } }]);
    } else if (key === 'veche') {
      showChoice(key, [
        { t: 'Виступити на віче', big: 1, fn() { const x = Math.random(); if (x < .6) { const g = addGold(50 + 18 * n); addXp(25 + 8 * n); toast('Люд підтримав: <b>+' + g + ' з.</b>', 'big'); } else { toast('Віче загули: <b>марна промова</b>', 'dim'); } } },
        { t: 'Слухати мовчки', fn() { addXp(14 + 5 * n); } }]);
    } else if (key === 'idolfall') {
      showChoice(key, [
        { t: 'Помолитися Перунові', big: 1, fn() { choosePerk(rndPerk().id, false); fx(h.x, GY - 44, 'text', 'Грім відповів', '#ffe27a'); } },
        { t: 'Збити ідола і забрати дари', fn() { const g = addGold(40 + 14 * n); h.hp = Math.max(1, h.hp - h.max * .1); snd('hurt'); toast('Забрав дари: <b>+' + g + ' з.</b>, але небо хмуриться (−10% здоров\'я)', 'dim'); } }]);
    } else if (key === 'ambush') {
      const ransom = Math.round(Math.max(30, P.gold * .12));
      showChoice(key, [
        { t: 'Прийняти бій', big: 1, fn() { const pool = Object.keys(r.def.pool); for (let i = 0; i < 4; i++) spawnEnemy(pick(pool), n, h.x + 110 + i * 24, false, null, i < 2 ? pick(ELITES) : null); toast('Розбійники кидаються в бій!', 'big'); } },
        { t: 'Відкупитися (' + ransom + ' з.)', dis: P.gold < ransom, fn() { P.gold -= ransom; snd('coin'); } }]);
    }
  }
  Object.assign(EVT, {
    fortune: { prop: 'volkhv', t: 'Ворожка при дорозі', d: 'Стара ворожка розкидає кістки на хустині: «Сідай, воїне, розкажу, що тебе чекає».' },
    orphan: { prop: 'campfire', t: 'Двоє сиріт', d: 'Біля згаслого вогнища сидять двоє дітей. Їхнє село спалили недавно.' },
    wolfpack: { prop: 'idol', t: 'Вовча зграя', d: 'З лісу дивляться жовті очі. Вовки голодні, та не поспішають нападати.' },
    market: { prop: 'cart', t: 'Дорожній ярмарок', d: 'Купці розклали вози просто на дорозі: тканини, зброя, мед і заморські дива.' },
    wellwish: { prop: 'well', t: 'Криниця бажань', d: 'Старий зруб оповитий стрічками. Кажуть, криниця чує тих, хто кидає монету.' },
    pilgrim: { prop: 'volkhv', t: 'Прочанин', d: 'Босоногий прочанин у вовняній свиті йде до печер Києва: «Присядь, воїне, послухай, що бачив на дорогах».' },
    tribute: { prop: 'cart', t: 'Збирачі данини', d: 'Княжі збирачі полюддя зупиняють тебе: «Закон один: дай, що належить, і йди з миром».' },
    skomorokh: { prop: 'campfire', t: 'Мандрівні скоморохи', d: 'Скоморохи б\'ють у бубон і витанцьовують: «Підходь, добрий воїне, розвесели серце!»' },
    veche: { prop: 'well', t: 'Сільське віче', d: 'На майдані гуде віче: селяни сперечаються, кого слухати. Усі дивляться на тебе.' },
    idolfall: { prop: 'idol', t: 'Повалене капище', d: 'Старий ідол лежить у моху, довкола — підношення. Шепочуть, що Перун ще чує.' },
    gusliar: { prop: 'volkhv', t: 'Сліпий гусляр', d: 'На пеньку сидить сліпий гусляр і наспівує билину про давніх богатирів. Шапка біля його ніг порожня.' },
    thief: { prop: 'cart', t: 'Спійманий злодій', d: 'Селяни тримають злодія, що поцупив курку. «Суди, воїне!» — кричать вони.' },
    wedding: { prop: 'cart', t: 'Сільське весілля', d: 'Музики грають, жінки співають. Староста гукає: «Гості дорогі, до столу!»' },
    bees: { prop: 'idol', t: 'Дике бджолине дупло', d: 'У дубі гудуть бджоли, а з дупла капає золотий мед.' },
    duel: { prop: 'volkhv', t: 'Виклик на двобій', d: 'Місцевий силач виходить на дорогу: «Покажи, чи ти воїн, чи тільки носиш меч!»' },
    smith: { prop: 'campfire', t: 'Мандрівний коваль', d: 'Біля вогнища коваль гартує підкови. «Для воїна завжди знайдеться щось гостріше», — киває він на твій меч.' },
    hermit: { prop: 'volkhv', t: 'Старець-пустельник', d: 'Серед дерев сидить сивий пустельник. Він дивиться крізь тебе й шепоче: «Ти йдеш на південь, а доля — на північ…»' },
    caravan: { prop: 'cart', t: 'Розграбований обоз', d: 'Перекинутий віз, розсипане збіжжя. Купець кричить: «Розбійники втікають лісом! Допоможіть!»' },
    chestc: { prop: 'idol', t: 'Проклята скриня', d: 'Між коренями старого дуба — скриня, обвита червоним шнуром. Повітря довкола дивно холодне.' },
    ferry: { prop: 'well', t: 'Перевізник', d: 'Старий перевізник стоїть біля брода: «Переправлю за монету. А без монети — холодна вода по пояс».' }
  });
  const NEW_EVT = ['shrine', 'barrow', 'wounded', 'spring', 'ambush', 'gusliar', 'thief', 'ferry', 'smith', 'hermit', 'caravan', 'chestc', 'wedding', 'bees', 'duel', 'fortune', 'orphan', 'wolfpack', 'market', 'wellwish', 'pilgrim', 'tribute', 'skomorokh', 'veche', 'idolfall'];
  function addEvents(ev, L, n) {
    const kinds = []; if (n >= 2) kinds.push('riddle'); if (n >= 3) kinds.push('trader'); if (n >= 2) kinds.push('rest');
    if (n >= 2) kinds.push('spring'); if (n >= 3) kinds.push('shrine'); if (n >= 4) kinds.push('barrow', 'wounded'); if (n >= 5) kinds.push('ambush'); if (n >= 2) kinds.push('gusliar'); if (n >= 3) kinds.push('thief'); if (n >= 4) kinds.push('ferry'); if (n >= 3) kinds.push('smith'); if (n >= 5) kinds.push('hermit'); if (n >= 6) kinds.push('caravan', 'chestc'); if (n >= 2) kinds.push('wedding'); if (n >= 3) kinds.push('bees'); if (n >= 7) kinds.push('duel'); if (n >= 2) kinds.push('fortune', 'wellwish'); if (n >= 3) kinds.push('orphan'); if (n >= 4) kinds.push('wolfpack'); if (n >= 5) kinds.push('market'); if (n >= 2) kinds.push('pilgrim', 'skomorokh'); if (n >= 4) kinds.push('veche'); if (n >= 6) kinds.push('tribute', 'idolfall');
    if (!kinds.length) return;
    kinds.sort(() => Math.random() - .5); const spots = [.36, .6, .79].map(f => L * f + rnd(-30, 30));
    const take = Math.min(kinds.length, n >= 6 ? 3 : 2);
    const pr = kinds.filter(k => !NEW_EVT.includes(k)), nw = kinds.filter(k => NEW_EVT.includes(k)); kinds.length = 0; kinds.push(...pr.sort(() => Math.random() - .5).slice(0, 1), ...nw.sort(() => Math.random() - .5), ...pr);
    for (let i = 0; i < take; i++) { const x = spots[i]; if (ev.some(e => e.t !== 'pack' && Math.abs(e.x - x) < 70)) continue; ev.push({ t: kinds[i], x, ev: EVT[kinds[i]] }); }
  }
  function startEvent(ev) {
    if (!EVT[ev.t]) return false;
    const r = R; r.state = 'event'; ev.done = true; r.ei++; snd('event');
    if (r.auto) { autoPick(ev); return true; }
    if (ev.t === 'trader') showTrader(); else if (ev.t === 'riddle') showRiddle(); else if (NEW_EVT.includes(ev.t)) showNewEvent(ev.t); else showRest();
    return true;
  }
  function autoPick(ev) {
    const r = R;
    if (NEW_EVT.includes(ev.t)) { if (ev.t === 'spring') r.hero.hp = r.hero.max; }
    else if (ev.t === 'rest') choosePerk(r.hero.hp < r.hero.max * .6 ? 'meal' : 'whet', true);
    else if (ev.t === 'riddle') { if (Math.random() < .5) rewardRiddle(true); }
    else if (ev.t === 'trader') { for (let i = 0; i < 3; i++) { const it = genItem(r.dn, { min: i === 2 ? 2 : 1, boost: i === 2 ? 1.2 : .5 }), price = Math.round(sellPrice(it) * 3.2 + 20 * r.n); if (betterThanEquipped(it) && P.gold > price * 2.5) { P.gold -= price; giveItem(it, r.hero.x + 12); break; } } }
    r.state = 'run';
  }
  /* --- торговець --- */
  function showTrader(keep) {
    const r = R, n = r.dn; let offers = keep && r.trade;
    if (!offers) { offers = []; r.trade = offers; for (let i = 0; i < 3; i++) { const it = genItem(n, { min: i === 2 ? 2 : 1, boost: i === 2 ? 1.2 : .5 }); offers.push({ it, price: Math.round(sellPrice(it) * 3.2 + 20 * n) }); } }
    const heal = Math.round(30 + 9 * n);
    const cards = offers.map((o, i) => '<button class="card r' + Math.min(2, o.it.rar - 1) + '" data-a="tbuy" data-i="' + i + '"' + (o.sold || P.gold < o.price ? ' disabled' : '') + '><img src="' + itemURL(o.it) + '"><b style="color:' + RARITY[o.it.rar].color + '">' + o.it.name + '</b><span>' + RARITY[o.it.rar].name + ' · рів. ' + o.it.ilvl + '</span><em style="color:#ffd84a">' + fmt(o.price) + ' з.</em></button>').join('');
    openModal('<h2>' + EVT.trader.t + '</h2><p class="flavor">' + EVT.trader.d + '</p><div class="cards">' + cards + '</div><div class="btns"><button class="btn" data-a="theal"' + (P.gold < heal ? ' disabled' : '') + '>Цілюща настоянка · ' + fmt(heal) + ' з.</button><button class="btn" data-a="tleave">Піти далі</button></div><p class="hint">Золото: ' + fmt(P.gold) + '</p>', 'wide');
  }
  /* --- загадка --- */
  function showRiddle() {
    const q = pick(RIDDLES), idx = q.a.map((_, i) => i).sort(() => Math.random() - .5); R.riddle = { q, idx };
    openModal('<h2>' + EVT.riddle.t + '</h2><p class="flavor">' + EVT.riddle.d + '</p><p class="riddle">«' + q.q + '»</p><div class="btns col">' + idx.map(i => '<button class="btn big" data-a="rans" data-i="' + i + '">' + q.a[i] + '</button>').join('') + '</div>', 'wide');
  }
  function rewardRiddle(silent) {
    const r = R, g = addGold((50 + 20 * r.dn) * rnd(1, 1.4)); fx(r.hero.x, GY - 40, 'gold', '+' + g, '#ffd84a'); qEv('riddle');
    if (Math.random() < .5) giveItem(genItem(r.dn, { min: 1, boost: .7 }), r.hero.x + 8); else { choosePerk(pick(['whet', 'meal']), true); }
    if (!silent) toast('Правильно! Мудрець дякує: <b>+' + g + ' з.</b>', 'big');
  }
  /* --- привал --- */
  function showRest() {
    const cards = [['whet', 'Нагострити зброю', '+14% до атаки до кінця рівня', 'hammer'], ['meal', 'Ситна вечеря', '+18% до здоров\'я й трохи сил одразу', 'honey'], ['loot', 'Пошукати припаси', 'Золото й досвід одразу', 'coin']]
      .map((c, i) => '<button class="card" data-a="rest" data-i="' + i + '"><img src="' + iconURL(c[3]) + '"><b>' + c[1] + '</b><span>' + c[2] + '</span><kbd>' + (i + 1) + '</kbd></button>').join('');
    openModal('<h2>' + EVT.rest.t + '</h2><p class="flavor">' + EVT.rest.d + '</p><div class="cards">' + cards + '</div>', 'wide');
  }

  /* ---------- розваги в таборі ---------- */
  const DICE_BETS = [.05, .15, .35];
  const bet = f => Math.max(10, Math.round(P.gold * f));
  const triesLeft = (k, max) => Math.max(0, max - (ensure().tries[k] | 0));
  function funHtml() {
    const x = ensure(), fortCur = FORT.find(f => f.id === x.fort);
    const nxr = (P.rk | 0) + 1, canR = nxr < RANKS.length && rankOk(nxr);
    const pips = (k, m) => { const l = triesLeft(k, m); return '<span class="tp" aria-label="Повних нагород лишилось: ' + l + '">' + '<i></i>'.repeat(l) + '<i class="o"></i>'.repeat(m - l) + '</span>'; };
    const tile = (a, ic, n, k, open, lock, rec) => '<button class="btn gt' + (open ? '' : ' lk') + '" data-a="' + a + '">' + icT(ic) + '<b>' + n + '</b><small>' + (open ? rec : lock) + '</small>' + (open ? pips(k, 3) : '') + (x.tri[k] ? '<em>✓</em>' : '') + '</button>';
    const t3 = use3d(), no3 = 'Потрібне 3D', n3 = Object.keys(TRI).filter(k => x.tri[k]).length;
    return '<h3>Ігри</h3><div class="gts">' +
      tile('fsiege', 'shield', 'Облога', 'siege', siegeOpen() && t3, siegeOpen() ? no3 : 'Після 5 рівня', 'Рекорд: ' + plw(x.sg | 0)) +
      tile('ffist', 'might', 'Кулачний бій', 'fist', fistOpen() && t3, fistOpen() ? no3 : 'Після 4 рівня', 'Переможено: ' + (x.fb | 0) + ' з 12') +
      tile('frace', 'horse', 'Княжий гонець', 'race', raceOpen() && t3, raceOpen() ? no3 : 'Після 2 рівня', 'Рекорд: ' + fmt(x.rr | 0) + ' м') +
      tile('fhunt', 'bow', 'Полювання', 'hunt', 1, '', 'Рекорд: ' + (x.hb | 0) + ' очок') +
      tile('arena', 'banner', 'Герць', 'arena', P.maxStage > 3, 'Після 3 рівня', 'Рекорд: ' + plw(x.ar | 0)) + '</div>' +
      '<div class="tri"><div><b>Княже триборство ' + Math.min(3, n3) + '/3</b><small>' + (x.trc ? 'Нагороду отримано, завтра нове' : 'Виконай сьогодні три з п\'яти: ' + Object.keys(TRI).map(k => (x.tri[k] ? '<s>' : '') + TRI[k].d + (x.tri[k] ? '</s>' : '')).join(', ')) + '</small></div>' + (n3 > 2 && !x.trc ? '<button class="btn big" data-a="triget">Забрати</button>' : '') + '</div>' +
      '<h3>Справи</h3><div class="fun">' +
      '<button class="btn ib" data-a="rank">' + icT('crown') + 'Чин: ' + RANKS[P.rk | 0].n + (canR ? ' <i class="dot"></i>' : '') + '</button>' +
      '<button class="btn ib" data-a="fdr">' + icT('chest') + 'Щоденна нагорода' + (drReady() ? ' <i class="dot"></i>' : '') + '</button>' +
      '<button class="btn ib" data-a="fqu">' + icT('scroll') + 'Завдання князя' + (claimable() ? ' <i class="dot"></i>' : '') + '</button>' +
      '<button class="btn ib" data-a="fcm">' + icT('paw') + '<span>Супутники<br><small>' + (compOf() ? compOf().n : P.maxStage > 5 || P.ng ? 'обери' : 'після 5 рівня') + '</small></span></button>' +
      '<button class="btn ib" data-a="fdice">' + icT('dice') + '<span>Корчма: кості<br><small>ще ' + triesLeft('dice', 8) + ' з 8</small></span></button>' +
      '<button class="btn ib" data-a="farch">' + icT('target') + '<span>Ярмарок: стрільба<br><small>ще ' + triesLeft('arch', 3) + ' з 3</small></span></button>' +
      '<button class="btn ib" data-a="fanvil">' + icT('anvil') + '<span>Кузня: гартування<br><small>ще ' + triesLeft('anvil', 2) + ' з 2</small></span></button>' +
      '<button class="btn ib" data-a="ffort">' + icT('rune') + '<span>Гадання волхва<br><small>' + (fortCur ? fortCur.n : triesLeft('fort', 1) ? 'безкоштовно' : 'завтра') + '</small></span></button></div>';
  }
  /* княже триборство: три різні гри за день */
  const TRI = { siege: { d: 'відбий 4 хвилі облоги', m: 4 }, race: { d: 'проскач 250 м', m: 250 }, hunt: { d: 'набери 15 очок на полюванні', m: 15 }, arena: { d: 'відбий 5 хвиль герцю', m: 5 }, fist: { d: 'переможи в кулачному бою', m: 1 } };
  const plw = n => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'хвиля' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'хвилі' : 'хвиль');
  function triNote(k, v) { const x = ensure(); if (!TRI[k] || x.tri[k] || v < TRI[k].m) return; x.tri[k] = 1; const n = Object.keys(TRI).filter(q => x.tri[q]).length; if (n <= 3 && !x.trc) toast('Княже триборство: <b>' + n + ' з 3</b>' + (n === 3 ? '<br><span class="dim">Нагорода чекає в таборі</span>' : ''), n === 3 ? 'big' : ''); save(); }
  function triGet() {
    const x = ensure(); if (x.trc || Object.keys(TRI).filter(q => x.tri[q]).length < 3) return; x.trc = 1; const ms = pdn(), g = Math.round(150 + 60 * ms); P.gold += g; P.st.gold = (P.st.gold || 0) + g; P.st.tri = (P.st.tri | 0) + 1;
    const it = genItem(ms, { min: 2, boost: 1.2 }); let t = '+' + fmt(g) + ' з.'; if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); t += ' і ' + it.name; } else { P.gold += sellPrice(it); t += ', а дарунок продано: торба повна'; } snd('victory'); save(); checkAch(); toast('Триборство здолано: <b>' + t + '</b>', 'big');
  }
  const NEWS = [['race', 2, 'Княжий гонець', 1], ['arena', 3, 'Герць', 0], ['fist', 4, 'Кулачний бій', 1], ['siege', 5, 'Облога', 1]];
  function gameNews() { const x = ensure(); for (const [k, m, n, d3] of NEWS) if (!x.stat['g_' + k] && P.maxStage > m) { x.stat['g_' + k] = 1; if (P.maxStage === m + 1 && !P.ng && (!d3 || use3d())) { toast('Відкрито гру: <b>' + n + '</b><br><span class="dim">Вона чекає в таборі</span>', 'big'); snd('perk'); } } }
  function frame(title, body) { openModal('<div class="invhead"><h2>' + title + '</h2><div class="gold" title="Золото"><b>' + fmt(P.gold) + '</b></div><button class="x" data-a="camp">✕</button></div>' + body, 'invbox'); ui.inv = true; ui.panel = 'fun'; }
  function showQuests() { frame('Завдання князя', questHtml()); }
  function showFort() {
    const x = ensure(), cur = FORT.find(f => f.id === x.fort);
    frame('Гадання волхва', '<p class="flavor">Волхв кидає руни на білий рушник: «Скажу, що буде завтра — на наступному рівні».</p>' + (cur ? '<p class="gold">Тебе чекає: <b>' + cur.n + '</b> — ' + cur.d + '</p>' : '') + '<div class="btns">' + (!cur && triesLeft('fort', 1) ? '<button class="btn big" data-a="fort">Кинути руни</button>' : '') + '</div><p class="hint">Раз на день безкоштовно. Прикмета спрацює на наступному рівні.</p>');
  }
  function doFort() { const x = ensure(); if (x.fort || triesLeft('fort', 1) < 1) return; x.tries.fort = 1; x.fort = pick(FORT).id; snd('perk'); save(); showFort(); }
  /* --- кості --- */
  let diceBusy = 0;
  function showDice(msg) {
    ensure(); const left = triesLeft('dice', 8);
    const bt = DICE_BETS.map((f, i) => '<button class="btn" data-a="droll" data-i="' + i + '"' + (left < 1 || P.gold < bet(f) || diceBusy ? ' disabled' : '') + '>Ставка ' + fmt(bet(f)) + ' з.</button>').join('');
    frame('Корчма: кості', '<p class="flavor">Корчмар струшує кості в рогу: «Хто більше викине — той і при золоті. Рівно — ставка вертається».</p><div class="dice" id="diceBox"><div><small>Ти</small><b id="dY">⚀ ⚀</b></div><div><small>Корчмар</small><b id="dK">⚀ ⚀</b></div></div><p class="gold" id="diceMsg">' + (msg || '') + '</p><div class="btns">' + bt + '</div><p class="hint">Спроб на сьогодні: ' + left + ' з 8. Удача допомагає: вона трохи тягне кістки на твій бік.</p>');
  }
  const FACE = '⚀⚁⚂⚃⚄⚅';
  function doDice(i) {
    if (diceBusy) return; const x = ensure(), b = bet(DICE_BETS[i]); if (triesLeft('dice', 8) < 1 || P.gold < b) return;
    x.tries.dice++; P.gold -= b; diceBusy = 1; snd('click'); let f = 0;
    const lk = Math.max(0, Math.min(.3, ((typeof calcStats === 'function' ? calcStats(P.equip, {}).luck : 0) || 0) * .15));
    const rollMine = () => { let a = ri(0, 5), c = ri(0, 5); if (Math.random() < lk) { a = Math.max(a, ri(0, 5)); c = Math.max(c, ri(0, 5)); } return [a, c]; };
    const my = rollMine(), kp = [ri(0, 5), ri(0, 5)];
    const tm = setInterval(() => {
      const yy = $('dY'), kk = $('dK'); if (!yy || !kk) { clearInterval(tm); diceBusy = 0; return; } f++;
      if (f < 9) { yy.textContent = FACE[ri(0, 5)] + ' ' + FACE[ri(0, 5)]; kk.textContent = FACE[ri(0, 5)] + ' ' + FACE[ri(0, 5)]; snd('click'); return; }
      clearInterval(tm); diceBusy = 0; yy.textContent = FACE[my[0]] + ' ' + FACE[my[1]]; kk.textContent = FACE[kp[0]] + ' ' + FACE[kp[1]];
      const sm = my[0] + my[1], sk = kp[0] + kp[1]; let msg;
      if (sm > sk) { P.gold += b * 2; msg = 'Перемога! +' + fmt(b) + ' з.'; snd('coin'); } else if (sm === sk) { P.gold += b; msg = 'Нічия: ставку повернуто.'; } else { msg = 'Програш: −' + fmt(b) + ' з.'; snd('hurt'); }
      save(); setTimeout(() => { if (ui.panel === 'fun') showDice(msg); }, 900);
    }, 90);
  }
  /* --- стрільба --- */
  const dnum = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
  const drReady = () => ensure().dr.ld !== dnum();
  function showDaily() {
    const x = ensure(), t = dnum(), streak = x.dr.ld === t - 1 ? x.dr.n : x.dr.ld === t ? x.dr.n : 0, ready = x.dr.ld !== t, day = ready ? streak % 7 : (x.dr.n - 1 + 7) % 7;
    let row = ''; for (let i = 0; i < 7; i++) row += '<span class="pip' + '" style="display:inline-block;margin:0 3px;padding:6px 9px;border:1px solid #6a5632;border-radius:6px;' + (i < (ready ? streak % 7 : (x.dr.n % 7 || 7)) ? 'background:#7a5a1c;border-color:#e0b93b;color:#fff3c0;' : '') + (i === 6 ? 'color:#ffd84a;' : '') + '">' + (i + 1) + (i === 6 ? '★' : '') + '</span>';
    frame('Щоденна нагорода', '<p class="flavor">Князь не забуває вірних воїнів. Заходь щодня: на сьомий день — особливий дар.</p><p style="text-align:center">' + row + '</p><p class="gold" style="justify-content:center">Серія: ' + (ready ? streak : x.dr.n) + ' дн.</p><div class="btns">' + (ready ? '<button class="btn big" data-a="fdrc">Забрати нагороду (день ' + (day + 1) + ')</button>' : '<p class="hint">Сьогоднішню нагороду вже забрано. Повертайся завтра!</p>') + '<button class="btn" data-a="camp">До табору</button></div>');
  }
  function claimDaily() {
    const x = ensure(), t = dnum(); if (x.dr.ld === t) return; const streak = x.dr.ld === t - 1 ? x.dr.n : 0, day = streak % 7, ms = pdn();
    x.dr.ld = t; x.dr.n = streak + 1; const g = Math.round((60 + 25 * ms) * (1 + day * .35)); P.gold += g; let tx = '+' + fmt(g) + ' золота';
    if (day === 6 || day === 3) { const it = genItem(ms, { min: day === 6 ? 3 : 2, boost: day === 6 ? 1.5 : .8 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += ' і ' + it.name; } else P.gold += sellPrice(it); }
    snd('perk'); save(); toast('Щоденна нагорода: <b>' + tx + '</b>', 'big'); showDaily();
  }
  /* --- полювання: тридцять секунд на галявині --- */
  const GAMEK = {   // t: секунд на перехід галявини, p: очки, hp: влучань, w: вага появи
    hare: { n: 'заєць', m: 'зайці', t: 2.9, p: 3, hp: 1, w: 30 }, duck: { n: 'качка', m: 'качки', t: 3.4, p: 4, hp: 1, w: 22 }, deer: { n: 'олень', m: 'олені', t: 3.9, p: 6, hp: 1, w: 26 },
    boar: { n: 'вепр', m: 'вепри', t: 4.4, p: 9, hp: 2, w: 15 }, bear: { n: 'ведмідь', m: 'ведмеді', t: 6.5, p: 16, hp: 3, w: 5 }, white: { n: 'білий олень', m: 'білі олені', t: 4.6, p: -12, hp: 1, w: 7 }
  };
  const HBIO = ['forest', 'autumn', 'meadow', 'winter'];
  let hunt = null;
  const huntPt = () => 1.8 + .55 * pdn();
  function showHunt(res) {
    endHunt(); const x = ensure(), left = triesLeft('hunt', 3), ms = pdn(), c1 = 20 + 6 * ms, c2 = 50 + 14 * ms;
    const b = (id, t, d, c) => '<button class="btn' + (id === 'h2' ? ' big' : '') + '" data-a="hunt" data-k="' + id + '"' + (left < 1 || P.gold < c ? ' disabled' : '') + '>' + t + ' · ' + fmt(c) + ' з.<br><small>' + d + '</small></button>';
    frame('Полювання', (res || '<p class="flavor">Торкнися місця, куди полетить стріла. Звір біжить, тож цілься трохи поперед нього.</p>') + '<div class="btns">' + b('h1', 'Сам із луком', '30 секунд, 12 стріл', c1) + b('h2', 'Виїзд із псами', '40 секунд, 18 стріл, пси женуть більше звіра', c2) + '</div><p class="hint">Вепр і ведмідь падають не з першої стріли. Білого оленя не чіпай: він священний.</p><p class="hint">Спроб на сьогодні: ' + left + ' з 3. Рекорд: ' + (x.hb | 0) + '. Від 30 очок дають річ, від 55 рідкісну.</p>');
  }
  function endHunt() { if (hunt) { hunt.over = 1; hunt = null; } ui.hunt = 0; }
  function doHunt(k) {
    const x = ensure(); if (triesLeft('hunt', 3) < 1) return; const ms = pdn(), full = k === 'h2', c = full ? 50 + 14 * ms : 20 + 6 * ms; if (P.gold < c) return;
    P.gold -= c; x.tries.hunt++; qEv('hunt'); save();
    const h = hunt = { full, T: full ? 40 : 30, left: full ? 40 : 30, ar: full ? 18 : 12, list: [], shots: [], got: {}, score: 0, next: .5, cd: 0, pops: [], bio: HBIO[dnum() % HBIO.length], over: 0, hits: 0, shot: 0 };
    frame('Полювання', '<div class="huntw"><canvas id="huntCv"></canvas><div class="hunth"><span id="hT"></span><span id="hA"></span><span id="hS"></span></div></div><p class="hint" id="hMsg">Торкнися місця, куди стріляти.</p>'); ui.hunt = 1;
    const cv = $('huntCv'), rc = cv.getBoundingClientRect(), coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches, q = P.q3 >= 2 ? .9 : Math.min(coarse ? 1.4 : 2, window.devicePixelRatio || 1); cv.width = Math.max(200, Math.min(900, Math.round((rc.width || 420) * q))); cv.height = Math.round(cv.width * 1.02);
    cv.addEventListener('pointerdown', e => { e.preventDefault(); const r = cv.getBoundingClientRect(); huntShoot((e.clientX - r.left) / (r.width || 1), (e.clientY - r.top) / (r.height || 1)); });
    let last = performance.now(), bad = 0, fn = 0, fs = 0;
    const loop = now => {
      if (h.over || hunt !== h) return; if (!document.body.contains(cv)) { endHunt(); return; }
      if (now - last < 10.5) { requestAnimationFrame(loop); return; }
      const dt = Math.min(.06, Math.max(.001, (now - last) / 1000)); last = now;
      if (++fn > 12) fs += dt; if (fn === 52) { if (fs / 40 > .03 && cv.width > 260) { cv.width = Math.round(cv.width * .74); cv.height = Math.round(cv.width * 1.02); } fn = fs = 0; }   // важко телефону: зменшуємо картинку
      if (!document.hidden) { huntStep(h, dt); if (h.over) return; try { if (!bad && use3d() && G3.hunt) G3.hunt(cv, h.bio, h, dt); else huntDraw(cv, h); } catch (e) { bad = 1; console.warn(e); } }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  function huntShoot(u, v) {
    const h = hunt; if (!h || h.over || h.cd > 0 || h.ar < 1 || h.shots.length > 4) return; h.ar--; h.shot++; h.cd = .32; snd('swing');
    let d = -5, bd = .22; for (const a of h.list) if (a.fall == null && a.u != null) { const q = Math.hypot(a.u - u, a.v - v); if (q < bd) { bd = q; d = a.d; } }
    h.shots.push({ u, v, d, t: 0, T: .26 + (-d) * .012 });
  }
  function huntSpawn(h) {
    const ks = Object.keys(GAMEK).filter(k => k !== 'bear' || h.full); let tw = 0; for (const k of ks) tw += GAMEK[k].w; let r = Math.random() * tw, k = ks[0]; for (const q of ks) { r -= GAMEK[q].w; if (r <= 0) { k = q; break; } }
    const dir = Math.random() < .5 ? 1 : -1, lanes = [-.6, -2.6, -4.8, -7].filter(d => !h.list.some(a => a.d === d && a.dir !== dir && a.fall == null)), K = GAMEK[k];
    h.list.push({ k, dir, x: -1.3 * dir, d: lanes.length ? pick(lanes) : -2.6, y: k === 'duck' ? rnd(2.2, 3.6) : 0, v: 2.6 / K.t * rnd(.88, 1.12), hp: K.hp, ph: Math.random() * 3, mv: 1, stop: (k === 'deer' || k === 'white') && Math.random() < .55 ? rnd(-.5, .5) : null, wait: 0, hurt: 0 });
  }
  function huntStep(h, dt) {
    h.left -= dt; h.cd -= dt; h.next -= dt; if (h.next <= 0 && h.left > 1.5) { huntSpawn(h); h.next = (h.full ? .95 : 1.25) * rnd(.7, 1.25); }
    for (const a of h.list) {
      if (a.fall != null) { a.fall += dt; continue; } if (a.hurt > 0) a.hurt -= dt;
      if (a.wait > 0) { a.wait -= dt; a.mv = a.wait <= 0 ? 1 : 0; continue; }
      a.x += a.dir * a.v * dt; a.ph += dt; if (a.stop != null && (a.x - a.stop) * a.dir > 0) { a.stop = null; a.wait = 1; a.mv = 0; }
    }
    h.list = h.list.filter(a => a.fall != null ? a.fall < 1.1 : Math.abs(a.x) < 1.45);
    for (const s of h.shots) {
      s.t += dt; if (s.t < s.T || s.hit != null) continue; s.hit = 0; let best = null, bd = 1;
      for (const a of h.list) { if (a.fall != null || a.u == null) continue; const R = Math.max(.042, a.r), q = Math.hypot((a.u - s.u) / (R * 1.15), (a.v - s.v) / (R * .95)); if (q < (a.k === 'white' ? Math.min(bd, .7) : bd)) { bd = q; best = a; } }
      if (best) {
        s.hit = 1; h.hits++; const K = GAMEK[best.k]; best.hp--; if (best.hp > 0) { best.hurt = .35; best.v *= 1.25; best.stop = null; best.wait = 0; best.mv = 1; snd('hit'); h.pops.push({ u: best.u, v: best.v, t: 0, s: 'Ще!' }); }
        else { best.fall = 0; best.mv = 0; h.got[best.k] = (h.got[best.k] | 0) + 1; h.score = Math.max(0, h.score + K.p); h.pops.push({ u: best.u, v: best.v, t: 0, s: (K.p > 0 ? '+' : '−') + Math.abs(K.p), bad: K.p < 0 }); snd(K.p < 0 ? 'hurt' : K.p > 8 ? 'crit' : 'kill'); if (K.p < 0) { const m = $('hMsg'); if (m) m.textContent = 'Білого оленя бити гріх! Боги гніваються.'; } }
      } else snd('dodge');
    }
    h.shots = h.shots.filter(s => s.hit ? false : s.t < s.T + .45); for (const p of h.pops) p.t += dt; h.pops = h.pops.filter(p => p.t < .9);
    const set = (i, v) => { const e = $(i); if (e && e.textContent !== v) e.textContent = v; }; set('hT', 'Час ' + Math.max(0, Math.ceil(h.left))); set('hA', 'Стріл ' + h.ar); set('hS', 'Очок ' + h.score);
    const w = $('huntCv'), box = w && w.parentNode; if (box) { let e = box.querySelectorAll('.hpop'); while (e.length < h.pops.length) { const n = document.createElement('b'); n.className = 'hpop'; box.appendChild(n); e = box.querySelectorAll('.hpop'); } e.forEach((n, i) => { const p = h.pops[i]; n.style.display = p ? '' : 'none'; if (p) { n.textContent = p.s; n.style.left = p.u * 100 + '%'; n.style.top = (p.v * 100 - p.t * 14) + '%'; n.style.opacity = 1 - p.t / .9; n.style.color = p.bad ? '#ff8a6a' : '#ffe27a'; } }); }
    if (h.left <= 0 || h.ar < 1 && !h.shots.length) finishHunt(h);
  }
  function finishHunt(h) {
    h.over = 1; ui.hunt = 0; if (hunt === h) hunt = null; setTimeout(() => { if (!hunt && typeof G3 !== 'undefined' && G3 && G3.dropHunt) try { G3.dropHunt(); } catch (e) {} }, 30000); const x = ensure(), sc = h.score, ms = pdn(), g = Math.round(sc * huntPt()); P.gold += g; P.st.gold = (P.st.gold || 0) + g;
    const list = Object.keys(h.got).map(k => (h.got[k] > 1 ? GAMEK[k].m + ' ×' + h.got[k] : GAMEK[k].n)).join(', '), rec = sc > (x.hb | 0); if (rec) x.hb = sc; if (sc) qEv('hpts', sc); triNote('hunt', sc);
    let tx = '<p class="gold">' + (list ? 'Здобич: ' + list + '. ' : 'Цього разу без здобичі. ') + 'Очок: ' + sc + (g ? ', +' + fmt(g) + ' з.' : '.') + (rec && sc ? ' Новий рекорд!' : '') + '</p>';
    if (sc >= 30) { const it = genItem(ms, { min: sc >= 55 ? 2 : 1, boost: sc >= 55 ? 1.2 : .6 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += '<p class="gold">Мисливці дарують: ' + it.name + '</p>'; } else { P.gold += sellPrice(it); tx += '<p class="gold">Дарунок продано: торба повна.</p>'; } }
    snd(sc >= 30 ? 'perk' : 'coin'); save(); checkAch(); if (ui.panel === 'fun' && $('huntCv')) showHunt(tx); return sc;
  }
  function huntDraw(cv, h) {   // запасна 2D-картинка, коли 3D немає
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, t = h.T - h.left, k = W / 200; g.setTransform(k, 0, 0, k, 0, 0); g.imageSmoothingEnabled = REALG; g.save(); g.translate(-60, 20); SPR.drawBg(g, BIOMES[h.bio], 160, t); g.restore(); g.fillStyle = BIOMES[h.bio].ground; g.fillRect(0, 196, 200, 20);
    for (const a of h.list.slice().sort((p, q) => p.d - q.d)) {
      const f = 1 + a.d / 9, s = .62 + .5 * f, x = 100 + a.x * 100, y0 = 158 + f * 34, y = y0 - (a.y || 0) * 26, hop = a.k === 'hare' && a.mv ? Math.abs(Math.sin(a.ph * 7)) * 6 : 0; a.u = x / 200; const ch = { hare: 7, duck: 0, deer: 24, white: 24, boar: 13, bear: 19 }[a.k] * s, rr = { hare: 9, duck: 10, deer: 17, white: 17, boar: 17, bear: 21 }[a.k] * s; a.v = (y - ch - hop) / (H / k); a.r = rr / 200;
      g.save(); g.translate(x, y - hop + (a.k === 'duck' && a.fall != null ? Math.min(y0 - y, a.fall * a.fall * 200) : 0)); g.scale(s * a.dir, s); if (a.fall != null) { g.globalAlpha = Math.max(0, 1.1 - a.fall); g.rotate(Math.min(1.4, a.fall * 4)); }
      if (a.k === 'boar' || a.k === 'bear') { const o = SPR.beast(a.k, a.k, { leg: a.mv ? Math.floor(a.ph * 9) % 4 : 1, lunge: 0 }), q = 1 / (o.sc || 1); g.scale(q, q); g.drawImage(o.c, -o.ax * (o.sc || 1), -o.ay * (o.sc || 1)); }
      else if (a.k === 'duck') { const f2 = Math.sin(a.ph * 22) * 7; g.fillStyle = '#7a6a58'; g.beginPath(); g.ellipse(0, 0, 9, 4, 0, 0, 7); g.fill(); g.fillStyle = '#1f6a3e'; g.beginPath(); g.ellipse(10, -3, 3.4, 3, 0, 0, 7); g.fill(); g.fillStyle = '#f0b43a'; g.fillRect(13, -3.5, 4, 1.6); g.fillStyle = '#5e5244'; g.beginPath(); g.moveTo(-4, -1); g.lineTo(0, -4 - f2); g.lineTo(5, -1); g.fill(); }
      else {
        const big = a.k !== 'hare', c = a.k === 'white' ? '#f4f1ea' : big ? '#a8693c' : '#9a8468', z = big ? 1 : .42, L = a.mv ? Math.sin(a.ph * 14) * 5 : 0; g.scale(z, z); g.strokeStyle = c; g.lineWidth = 2.6; g.lineCap = 'round'; for (const [lx, q] of [[-11, L], [-8, -L], [9, -L], [12, L]]) { g.beginPath(); g.moveTo(lx, -18); g.lineTo(lx + q, 0); g.stroke(); }
        g.fillStyle = c; g.beginPath(); g.ellipse(0, -21, 16, 7.5, 0, 0, 7); g.fill(); g.lineWidth = 6; g.beginPath(); g.moveTo(12, -23); g.lineTo(18, big ? -36 : -28); g.stroke(); g.beginPath(); g.ellipse(21, big ? -38 : -30, 6, 3.8, .2, 0, 7); g.fill();
        g.lineWidth = big ? 1.4 : 3.4; if (big) g.strokeStyle = a.k === 'white' ? '#ffd84a' : '#cdb78c'; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(18, -40); g.lineTo(16 + q * 3, -50); if (big) { g.lineTo(13 + q * 6, -58); g.moveTo(16 + q * 3, -50); g.lineTo(22 + q * 3, -56); } g.stroke(); }
      }
      g.restore();
    }
    g.strokeStyle = '#f4e0b0'; g.lineWidth = 1.6; for (const s of h.shots) { const q = Math.min(1, s.t / s.T), ex = s.u * 200, ey = s.v * H / k, x = 104 + (ex - 104) * q, y = H / k + (ey - H / k) * q, dx = ex - 104, dy = ey - H / k, l = Math.hypot(dx, dy) || 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dx / l * 14, y - dy / l * 14); g.stroke(); }
  }
  /* --- княжий гонець: перегони на коні --- */
  const RBIO = ['meadow', 'forest', 'steppe', 'autumn', 'winter', 'road', 'dusk'], RACE_TRIES = 3;
  const OBH = { log: .5, beam: .62, rock: 9, hay: 9, wolf: .85 };
  let race = null;
  const raceOpen = () => P.maxStage > 2 || P.ng > 0;
  function showRace(res) {
    endRace(); const x = ensure(), left = Math.max(0, RACE_TRIES - (x.tries.race | 0));
    const can = raceOpen() && use3d() && G3.race;
    frame('Княжий гонець', (res || '<p class="flavor">Князь доручив тобі грамоту. Женися дорогою, оминай каміння, перестрибуй колоди й збирай монети.</p>') +
      (can ? '<div class="btns"><button class="btn big" data-a="race">' + (res ? 'Ще раз' : 'На коня!') + '</button><button class="btn" data-a="camp">До табору</button></div>' : '<p class="gold">' + (raceOpen() ? 'Перегони працюють лише з 3D-графікою. Увімкни її в меню.' : 'Кінь чекатиме на тебе після 2 рівня.') + '</p>') +
      '<p class="hint">Проведи пальцем убік, щоб змінити смугу, і вгору, щоб стрибнути. Можна й торкатися: краї екрана для повороту, середина для стрибка.</p><p class="hint">Повна нагорода ще ' + left + ' з ' + RACE_TRIES + ' разів сьогодні, далі третина. Рекорд: ' + fmt(x.rr | 0) + ' м. За 500 м дають річ, за 1 000 м рідкісну. Кожна застава вертає одне життя.</p>');
  }
  function endRace() { if (race) { race.over = 1; race = null; } ui.hunt = 0; }
  function raceNew() { const r = { leg: 0, bio: RBIO[0], L: 110, x: -14, from: -14, dist: 0, v: 8.5, lane: 1, lz: 0, turn: 0, y: 0, vy: 0, W: 1.15, hp: 3, inv: 0, shake: 0, obs: [], coin: [], coins: 0, t: 0, over: 0, last: 0 }; raceFill(r); return r; }
  function raceFill(r) {   // розставляє перешкоди на новому перегоні; одна смуга завжди лишається вільною або прохідною
    r.obs = []; r.coin = []; let x = r.from + (r.leg ? 20 : 26); const end = r.L - 6, hard = Math.min(1, r.leg / 6), line = (x0, l, n, arc) => { for (let i = 0; i < n; i++) r.coin.push({ x: x0 + i * 1.5, l, y: arc ? Math.sin((i + .5) / n * Math.PI) * 1.05 : 0 }); };
    while (x < end) {
      const k = Math.random(), a = ri(0, 2), b = (a + ri(1, 2)) % 3, c = 3 - a - b, dg = () => Math.random() < .5 ? 'rock' : 'hay';
      if (k < .2) { r.obs.push({ x, l: 1, k: 'beam' }); line(x - 3, a, 5, 1); }
      else if (k < .42 + hard * .2) { r.obs.push({ x, l: a, k: dg() }, { x: x + rnd(-.6, .6), l: b, k: Math.random() < .35 ? 'log' : dg() }); line(x - 2.5, c, 4); }
      else if (k < .78) { r.obs.push({ x, l: a, k: Math.random() < .5 ? 'log' : dg() }); line(x - 1, b, 5); }
      else { r.obs.push({ x: x + 6, l: a, k: 'wolf', v: rnd(2.5, 4.5) }); line(x - 2, c, 5); }
      x += r.v * (1.3 - hard * .3) + 4 + rnd(0, 4);
    }
  }
  function raceAct(k) {
    const r = race; if (!r || r.over) return;
    if (k === 'u') { if (r.y < .05) { r.vy = 6.3; r.y = .06; snd('swing'); } else r.buf = .18; }
    else { const n = Math.max(0, Math.min(2, r.lane + (k === 'l' ? -1 : 1))); if (n !== r.lane) { r.lane = n; snd('step'); } }
  }
  function raceStep(r, dt) {
    r.t += dt; if (r.inv > 0) r.inv -= dt; if (r.shake > 0) r.shake -= dt * 2; if (r.buf > 0) r.buf -= dt;
    const goal = Math.min(18, 8.5 + r.leg * 1.05 + r.t * .012); r.v += (goal - r.v) * Math.min(1, dt * 1.2); const mv = r.v * dt; r.x += mv; r.dist += mv;
    const tz = (r.lane - 1) * r.W, dz = tz - r.lz; r.lz += dz * Math.min(1, dt * 11); r.turn = Math.max(-1, Math.min(1, dz * 1.2));
    if (r.y > 0 || r.vy > 0) { r.vy -= 17.5 * dt; r.y += r.vy * dt; if (r.y <= 0) { r.y = 0; r.vy = 0; snd('step'); if (r.buf > 0) { r.buf = 0; raceAct('u'); } } }
    for (const o of r.obs) {
      if (o.k === 'wolf' && o.x - r.x < 34) o.x -= o.v * dt; if (o.hit) continue;
      if (Math.abs(o.x - r.x - .2) < .75 && (o.k === 'beam' || Math.abs((o.l - 1) * r.W - r.lz) < .72) && r.y < OBH[o.k]) {
        o.hit = 1; if (r.inv > 0) continue; r.hp--; r.inv = 1.5; r.shake = 1; r.v *= .6; snd('hurt'); if (r.hp <= 0) { r.over = 2; return; }
      }
    }
    for (const c of r.coin) if (!c.got && Math.abs(c.x - r.x - .2) < .8 && Math.abs((c.l - 1) * r.W - r.lz) < .6 && Math.abs(c.y - r.y) < .95) { c.got = 1; r.coins++; snd('coin'); }
    if (r.x > r.L) { r.leg++; r.bio = RBIO[r.leg % RBIO.length]; r.x = r.from; raceFill(r); snd('perk'); r.msg = 1.8; r.hp = Math.min(3, r.hp + 1); }
    if (r.msg > 0) r.msg -= dt;
  }
  function doRace() {
    const x = ensure(); if (!raceOpen() || !use3d() || !G3.race) { showRace(); return; }
    const full = (x.tries.race | 0) < RACE_TRIES; x.tries.race = (x.tries.race | 0) + 1; qEv('race'); save(); const r = race = raceNew(); r.full = full;
    frame('Княжий гонець', '<div class="huntw"><canvas id="huntCv"></canvas><div class="hunth"><span id="hT"></span><span id="hA"></span><span id="hS"></span></div><b class="hpop" id="rMsg" style="left:50%;top:26%;display:none"></b></div><p class="hint">Убік: змінити смугу. Угору: стрибок.</p>'); ui.hunt = 1;
    const cv = $('huntCv'), rc = cv.getBoundingClientRect(), coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches, q = P.q3 >= 2 ? .9 : Math.min(coarse ? 1.35 : 2, window.devicePixelRatio || 1), asp = Math.max(.8, Math.min(1.32, ((window.innerHeight || 800) - 210) / (rc.width || 420))); const fit = w => { cv.width = w; cv.height = Math.round(w * asp); }; fit(Math.max(200, Math.min(900, Math.round((rc.width || 420) * q))));
    let p0 = null; cv.addEventListener('pointerdown', e => { e.preventDefault(); p0 = { x: e.clientX, y: e.clientY, used: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (z) {} });
    cv.addEventListener('pointermove', e => { if (!p0) return; const dx = e.clientX - p0.x, dy = e.clientY - p0.y; if (Math.abs(dx) < 26 && Math.abs(dy) < 26) return; if (Math.abs(dx) > Math.abs(dy)) raceAct(dx < 0 ? 'l' : 'r'); else if (dy < 0) raceAct('u'); p0 = { x: e.clientX, y: e.clientY, used: 1 }; });
    cv.addEventListener('pointerup', e => { if (p0 && !p0.used) { const b = cv.getBoundingClientRect(), u = (e.clientX - b.left) / (b.width || 1); raceAct(u < .33 ? 'l' : u > .67 ? 'r' : 'u'); } p0 = null; }); cv.addEventListener('pointercancel', () => { p0 = null; });
    const look = heroLook(); let last = performance.now(), fn = 0, fs = 0, err = 0;
    const loop = now => {
      if (race !== r) return; if (!document.body.contains(cv)) { endRace(); return; } if (now - last < 10.5) { requestAnimationFrame(loop); return; }
      const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)); last = now; if (++fn > 12) fs += dt; if (fn === 52) { if (fs / 40 > .03 && cv.width > 260) fit(Math.round(cv.width * .74)); fn = fs = 0; }
      if (!document.hidden) { const lg = r.leg; raceStep(r, dt); if (r.over) { finishRace(r); return; } try { G3.race(cv, r, look, dt); } catch (e) { console.warn(e); if (++err > 3) { finishRace(r); return; } } if (r.leg !== lg) last = performance.now(); raceHud(r); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  function raceHud(r) { const set = (i, v) => { const e = $(i); if (e && e.textContent !== v) e.textContent = v; }; set('hT', Math.floor(r.dist) + ' м'); set('hA', 'Життя ' + '❤'.repeat(Math.max(0, r.hp))); set('hS', 'Монет ' + r.coins); const m = $('rMsg'); if (m) { m.style.display = r.msg > 0 ? '' : 'none'; if (r.msg > 0) m.textContent = 'Застава! +1 життя'; } }
  function finishRace(r) {
    r.over = 1; if (race === r) race = null; ui.hunt = 0; setTimeout(() => { if (!race && typeof G3 !== 'undefined' && G3 && G3.dropRace) try { G3.dropRace(); } catch (e) {} }, 30000);
    const x = ensure(), d = Math.floor(r.dist), ms = pdn(), g = Math.round((r.coins * (1.1 + .34 * ms) + d * (.05 + .016 * ms)) * (r.full ? 1 : .33)); P.gold += g; P.st.gold = (P.st.gold || 0) + g; const rec = d > (x.rr | 0); if (rec) x.rr = d; qEv('rdist', d); triNote('race', d);
    let tx = '<p class="gold">Ти проскакав ' + fmt(d) + ' м і зібрав монет: ' + r.coins + '. Нагорода: +' + fmt(g) + ' з.' + (rec ? ' Новий рекорд!' : '') + '</p>';
    if (d >= 500 && r.full) { const it = genItem(ms, { min: d >= 1000 ? 2 : 1, boost: d >= 1000 ? 1.2 : .6 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += '<p class="gold">Князь дарує: ' + it.name + '</p>'; } else { P.gold += sellPrice(it); tx += '<p class="gold">Дарунок продано: торба повна.</p>'; } }
    snd(d >= 500 ? 'perk' : 'coin'); save(); checkAch(); if (ui.panel === 'fun' && $('huntCv')) showRace(tx); return d;
  }

  /* --- облога: оборона стіни, хвилі степовиків і вибір підсилень --- */
  const SGK = {   // v: швидкість, hp: витривалість, dmg: шкода стіні за удар, per: пауза між ударами, p: очки
    foot: { v: 2.7, hp: 1, dmg: 3, per: 1.25, p: 1 }, shld: { v: 2.2, hp: 2.2, dmg: 4, per: 1.3, p: 2 }, rider: { v: 5.6, hp: 1.7, dmg: 4, per: 1.1, p: 2 },
    torch: { v: 3.5, hp: 1, dmg: 15, per: .9, p: 2 }, ram: { v: 1.35, hp: 13, dmg: 15, per: 2.2, p: 8 }, khan: { v: 2.3, hp: 15, dmg: 11, per: 1.3, p: 15 }
  };
  const SGU = [
    { id: 'dmg', n: 'Гартовані вістря', d: 'Твої стріли б\'ють на 50% сильніше', max: 9 }, { id: 'rate', n: 'Швидка рука', d: 'Стріляєш на 20% швидше', max: 5 }, { id: 'fire', n: 'Вогняні стріли', d: 'Підпалюють ворога на 3 секунди', max: 4 },
    { id: 'split', n: 'Подвійна стріла', d: 'Ще одна стріла летить у сусіда', max: 3 }, { id: 'arch', n: 'Ще один лучник', d: 'Стає поруч і стріляє сам', max: 4 }, { id: 'stake', n: 'Гострі палі', d: 'Під стіною вороги повільніші на 25%', max: 3 },
    { id: 'vol', n: 'Дружний залп', d: 'Залп сильніший і готовий швидше', max: 4 }, { id: 'oil', n: 'Великий казан', d: 'Смола палить дужче й готова швидше', max: 4 }, { id: 'wall', n: 'Товсті мури', d: 'Міцність +25, шкода стіні −10%', max: 4 }, { id: 'mend', n: 'Каменярі', d: 'Лагодять 30 зараз і по 6 щохвилі', max: 4 }
  ];
  const SIEGE_TRIES = 3; let sgS = null; const siegeOpen = () => P.maxStage > 5 || P.ng > 0;
  function showSiege(res) {
    endSiege(); const x = ensure(), left = Math.max(0, SIEGE_TRIES - (x.tries.siege | 0)), can = siegeOpen() && use3d() && G3.siege;
    frame('Облога', (res || '<p class="flavor">Степовики йдуть на місто. Ставай на стіну з луком і не дай їм зламати мур.</p>') +
      (can ? '<div class="btns"><button class="btn big" data-a="siege">' + (res ? 'Ще раз' : 'На стіну!') + '</button><button class="btn" data-a="camp">До табору</button></div>' : '<p class="gold">' + (siegeOpen() ? 'Облога працює лише з 3D-графікою. Увімкни її в меню.' : 'Степовики прийдуть після 5 рівня.') + '</p>') +
      '<p class="hint">Торкнися ворога, щоб вистрілити, або тримай палець: стрілятимеш без упину. Влучання в голову вдвічі сильніше. Щит приймає на себе половину удару, тож щитникам ціль у голову.</p><p class="hint">Після кожної хвилі обирай підсилення. Повна нагорода ще ' + left + ' з ' + SIEGE_TRIES + ' разів сьогодні, далі третина. Рекорд: ' + (x.sg | 0) + ' хвиль. За 6 хвиль дають річ, за 12 рідкісну.</p>');
  }
  function endSiege() { if (sgS) { sgS.over = 1; sgS = null; } ui.hunt = 0; }
  function siegeNew() { const S = { wv: 0, hp: 100, max: 100, es: [], q: [], shots: [], rain: [], fx: [], at: [9, 9, 9, 9], acd: [1, 1.4, .7, 1.1], up: {}, arch: 0, stake: 0, cd: 0, shotT: 9, vcd: 0, ocd: 0, oilT: 0, shake: 0, kills: 0, pts: 0, t: 0, heads: 0, over: 0, phase: 'fight', aim: null, buf: null, pops: [], msg: 0 }; siegeWave(S); return S; }
  function siegeWave(S) {
    const w = ++S.wv, n = Math.round(5 + w * 1.6), ks = [['foot', 50], ['shld', w > 2 ? 14 + w * 2 : 0], ['rider', w > 1 ? 16 + w * 2 : 0], ['torch', w > 3 ? 12 + w : 0]], tw = ks.reduce((a, k) => a + k[1], 0), gap = Math.max(.34, 1.85 - w * .11); S.q = []; let t = .8;
    for (let i = 0; i < n; i++) { let r = Math.random() * tw, k = 'foot'; for (const q of ks) { r -= q[1]; if (r <= 0) { k = q[0]; break; } } S.q.push({ t, k }); t += gap * rnd(.5, 1.5) * (i % 6 === 5 ? 2 : 1); }
    if (w % 5 === 0) S.q.push({ t: t * .5, k: 'khan' }); else if (w > 3 && w % 2 === 0) for (let i = 0; i < 1 + Math.floor(w / 10); i++) S.q.push({ t: t * (.3 + .3 * i), k: 'ram' }); S.q.sort((a, b) => a.t - b.t); S.phase = 'fight'; S.wt = 0; S.msg = 2; S.msgT = w % 5 === 0 ? 'Хвиля ' + w + ': хан!' : 'Хвиля ' + w; snd('event');
  }
  const sgU = (S, k) => S.up[k] | 0, sgDmg = S => 1 * (1 + .5 * sgU(S, 'dmg')), sgHpK = w => 1 + .1 * (w - 1) + .028 * (w - 1) * (w - 1) + .0006 * (w - 1) ** 3;
  function siegeHurt(S, e, d, o = {}) {
    if (e.fall != null) return; if (e.k === 'shld' && !o.head && !o.raw) d *= .5; e.hp -= d; e.hurt = .12; if (o.fire && e.fall == null) { e.burn = 3; e.bd = Math.max(e.bd || 0, o.fire); }
    if (e.hp <= 0) { e.fall = 0; e.burn = 0; S.kills++; S.pts += SGK[e.k].p; S.fx.push({ l: e.l, d: e.d, t: 0, T: .5, n: e.k === 'ram' ? 12 : 5, s: e.k === 'ram' ? 1.4 : .6, c: [.86, .74, .55] }); snd(e.k === 'khan' || e.k === 'ram' ? 'crit' : 'kill'); if (SGK[e.k].p > 5) S.pops.push({ u: e.u || .5, v: e.v || .4, t: 0, s: e.k === 'khan' ? 'Хана здолано!' : 'Таран розбито!' }); } else if (!o.dot) snd('hit');
  }
  const sgNear = (S, from, skip) => { let b = null, bd = 1e9; for (const e of S.es) if (e.fall == null && !skip.includes(e) && e.d < 40) { const q = Math.hypot((e.l - from.l) * 10, e.d - from.d); if (q < bd) { bd = q; b = e; } } return bd < 9 ? b : null; };
  function siegeFire(S, u, v, tgt, head) {   // tgt: ціль напряму (для перевірок), інакше шукаємо під пальцем
    let e = tgt || null; if (!e) { let bd = 1; for (const a of S.es) { if (a.fall != null || a.u == null) continue; const R = Math.max(.034, a.r), q = Math.hypot((a.u - u) / (R * 1.35), (a.v - v) / (R * 1.9)) + a.d * .002; if (q < bd) { bd = q; e = a; } } if (e) head = e.k !== 'ram' && v < e.v - e.r * .55 && Math.abs(u - e.u) < Math.max(.02, e.r * .7); }
    S.cd = .36 * Math.pow(.8, sgU(S, 'rate')); S.shotT = 0; snd('swing'); const mk = (q, hd, k) => S.shots.push({ u, v, e: q, head: hd, t: -k * .05, T: .24 + (q ? q.d : 20) * .011, a: 0, dmg: sgDmg(S), fire: sgU(S, 'fire') }); mk(e, head, 0);
    if (e) { const used = [e]; for (let i = 0; i < sgU(S, 'split'); i++) { const q = sgNear(S, e, used); if (!q) break; used.push(q); mk(q, false, i + 1); } }
  }
  function siegeVolley(S) { if (S.vcd > 0 || S.phase !== 'fight' || S.over) return; const k = sgU(S, 'vol'); S.vmax = S.vcd = 16 * Math.pow(.85, k); S.vol = .75; for (let i = 0; i < 26; i++) S.rain.push({ l: rnd(-1, 1), d: rnd(4, 38), t: -rnd(0, .3), T: .7 }); snd('event'); }
  function siegeOil(S) { if (S.ocd > 0 || S.phase !== 'fight' || S.over) return; const k = sgU(S, 'oil'); S.omax = S.ocd = 22 * Math.pow(.85, k); S.oilT = 2.6; snd('warn'); }
  function siegeStep(S, dt) {
    if (S.phase !== 'fight' || S.over) return; S.t += dt; S.wt += dt; S.cd -= dt; S.shotT += dt; if (S.vcd > 0) S.vcd -= dt; if (S.ocd > 0) S.ocd -= dt; if (S.shake > 0) S.shake -= dt * 3; if (S.msg > 0) S.msg -= dt;
    while (S.q.length && S.q[0].t < S.wt && S.es.length < 20) { const q = S.q.shift(), K = SGK[q.k], hp = K.hp * Math.pow(sgHpK(S.wv), K.p > 5 ? .78 : 1); S.es.push({ k: q.k, l: q.k === 'ram' ? rnd(-.35, .35) : rnd(-.95, .95), d: 42, sp: K.v * rnd(.9, 1.1) * (1 + Math.min(.45, S.wv * .03)), hp, max: hp, at: 0, per: K.per, stop: q.k === 'ram' ? 3.6 : q.k === 'rider' || q.k === 'khan' ? 3 : 2.5 + Math.random() * .8, hurt: 0, burn: 0 }); }
    if (S.cd <= 0 && (S.aim || S.buf)) { const a = S.aim || S.buf; S.buf = null; siegeFire(S, a.u, a.v); }
    const stk = Math.pow(.75, sgU(S, 'stake')), dk = Math.pow(.9, sgU(S, 'wall')) * (.75 + .06 * (S.wv - 1));
    if (S.vol > 0) { S.vol -= dt; if (S.vol <= 0) { S.shake = Math.max(S.shake, .5); for (const e of S.es) if (e.d < 42) siegeHurt(S, e, (1.5 + .9 * sgU(S, 'vol')) * (1 + .35 * sgU(S, 'dmg')), { raw: 1 }); } }
    if (S.oilT > 0) { S.oilT -= dt; for (const e of S.es) if (e.d < 9) siegeHurt(S, e, dt * (2.6 + 1.5 * sgU(S, 'oil')) * sgHpK(S.wv) ** .5, { raw: 1, dot: 1, fire: .4 + .25 * sgU(S, 'oil') }); }
    for (const e of S.es) {
      if (e.fall != null) { e.fall += dt; continue; } if (e.hurt > 0) e.hurt -= dt; if (e.burn > 0) { e.burn -= dt; siegeHurt(S, e, e.bd * dt, { raw: 1, dot: 1 }); if (e.fall != null) continue; }
      if (e.d > e.stop) { e.d = Math.max(e.stop, e.d - e.sp * dt * (e.d < 12 ? stk : 1)); continue; }
      e.at += dt; if (e.at >= e.per) { e.at = 0; S.hp -= SGK[e.k].dmg * dk; S.shake = Math.max(S.shake, SGK[e.k].dmg > 9 ? 1.4 : .5); snd(SGK[e.k].dmg > 9 ? 'hurt' : 'block'); if (e.k === 'torch') { e.fall = 0; S.fx.push({ l: e.l, d: e.d, t: 0, T: .7, n: 12, s: 1.5, c: [1, .55, .15] }); } if (S.hp <= 0) { S.hp = 0; S.over = 2; return; } }
    }
    for (let i = 0; i < (S.arch | 0); i++) { S.at[i] += dt; S.acd[i] -= dt; if (S.acd[i] > 0) continue; let b = null; for (const e of S.es) if (e.fall == null && e.d < 32 && (!b || e.d < b.d)) b = e; if (!b) continue; S.acd[i] = 1.25 * rnd(.9, 1.1); S.at[i] = 0; S.shots.push({ e: b, t: 0, T: .24 + b.d * .012, a: i + 1, dmg: .55 * (1 + .35 * sgU(S, 'dmg')) }); }
    for (const s of S.shots) { s.t += dt; if (s.t < s.T || s.done) continue; s.done = 1; const e = s.e; if (e && e.fall == null) { if (s.head) { S.heads++; S.pops.push({ u: e.u || .5, v: (e.v || .4) - .04, t: 0, s: 'У голову!' }); } siegeHurt(S, e, s.dmg * (s.head ? 2 : 1), { head: s.head, fire: s.fire ? .35 * s.fire * (1 + .25 * sgU(S, 'dmg')) : 0 }); } }
    S.shots = S.shots.filter(s => !s.done); for (const r of S.rain) r.t += dt; S.rain = S.rain.filter(r => r.t < r.T); for (const f of S.fx) f.t += dt; S.fx = S.fx.filter(f => f.t < f.T); for (const p of S.pops) p.t += dt; S.pops = S.pops.filter(p => p.t < .9).slice(-6); S.es = S.es.filter(e => e.fall == null || e.fall < .9);
    if (!S.q.length && !S.es.length) { S.phase = 'pick'; S.hp = Math.min(S.max, S.hp + 4 + 6 * sgU(S, 'mend')); S.done = S.wv; const pool = SGU.filter(u => sgU(S, u.id) < u.max && (u.id !== 'mend' || S.hp < S.max * .85 || sgU(S, 'mend'))); S.pick = []; while (S.pick.length < 3 && pool.length) S.pick.push(pool.splice(ri(0, pool.length - 1), 1)[0].id); S.aim = S.buf = null; snd('perk'); }
  }
  function siegePick(S, id) { if (!S || S.phase !== 'pick' || !S.pick.includes(id)) return; S.up[id] = sgU(S, id) + 1; if (id === 'wall') { S.max += 25; S.hp += 25; } if (id === 'mend') S.hp = Math.min(S.max, S.hp + 30); S.arch = sgU(S, 'arch'); S.stake = sgU(S, 'stake'); S.pick = null; siegeWave(S); }
  function doSiege() {
    const x = ensure(); if (!siegeOpen() || !use3d() || !G3.siege) { showSiege(); return; } const full = (x.tries.siege | 0) < SIEGE_TRIES; x.tries.siege = (x.tries.siege | 0) + 1; save(); const S = sgS = siegeNew(); S.full = full;
    frame('Облога', '<div class="huntw"><canvas id="huntCv"></canvas><div class="hunth"><span id="hT"></span><span id="hA"></span><span id="hS"></span></div><b class="hpop" id="rMsg" style="left:50%;top:24%;display:none"></b><div class="sgp" id="sgP" hidden></div></div><div class="btns sgb"><button class="btn" id="sgV" data-a="sgv">Залп</button><button class="btn" id="sgO" data-a="sgo">Смола</button></div>'); ui.hunt = 1;
    const cv = $('huntCv'), rc = cv.getBoundingClientRect(), coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches, q = P.q3 >= 2 ? .9 : Math.min(coarse ? 1.35 : 2, window.devicePixelRatio || 1), asp = Math.max(.8, Math.min(1.28, ((window.innerHeight || 800) - 250) / (rc.width || 420))); const fit = w => { cv.width = w; cv.height = Math.round(w * asp); }; fit(Math.max(200, Math.min(900, Math.round((rc.width || 420) * q))));
    const pt = e => { const b = cv.getBoundingClientRect(); return { u: (e.clientX - b.left) / (b.width || 1), v: (e.clientY - b.top) / (b.height || 1) }; }; let id0 = null;
    cv.addEventListener('pointerdown', e => { e.preventDefault(); id0 = e.pointerId; S.aim = S.buf = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (z) {} }); cv.addEventListener('pointermove', e => { if (S.aim && e.pointerId === id0) S.aim = pt(e); }); const up = e => { if (e.pointerId === id0) { S.aim = null; id0 = null; } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    const look = heroLook(); let last = performance.now(), fn = 0, fs = 0, err = 0;
    const loop = now => {
      if (sgS !== S) return; if (!document.body.contains(cv)) { endSiege(); return; } if (now - last < 10.5) { requestAnimationFrame(loop); return; }
      const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)); last = now; if (++fn > 12) fs += dt; if (fn === 52) { if (fs / 40 > .03 && cv.width > 260) fit(Math.round(cv.width * .74)); fn = fs = 0; }
      if (!document.hidden) { siegeStep(S, dt); if (S.over) { finishSiege(S); return; } try { G3.siege(cv, S, look, dt); } catch (e) { console.warn(e); if (++err > 3) { finishSiege(S); return; } } siegeHud(S); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  function siegeHud(S) {
    const set = (i, v) => { const e = $(i); if (e && e.textContent !== v) e.textContent = v; }; set('hT', 'Стіна ' + Math.ceil(S.hp) + '/' + S.max); set('hA', 'Хвиля ' + S.wv); set('hS', 'Ворогів ' + (S.q.length + S.es.filter(e => e.fall == null).length));
    const m = $('rMsg'); if (m) { const on = S.phase === 'fight' && S.msg > 0; m.style.display = on ? '' : 'none'; if (on && m.textContent !== S.msgT) m.textContent = S.msgT; }
    for (const [i, n, c, mx] of [['sgV', 'Залп', S.vcd, S.vmax], ['sgO', 'Смола', S.ocd, S.omax]]) { const b = $(i); if (b) { const r = c > 0; b.disabled = r || S.phase !== 'fight'; set(i, r ? n + ' · ' + Math.ceil(c) : n); } }
    const w = $('huntCv'), box = w && w.parentNode; if (box) { let e = box.querySelectorAll('.hpop:not(#rMsg)'); while (e.length < S.pops.length) { const n = document.createElement('b'); n.className = 'hpop'; box.appendChild(n); e = box.querySelectorAll('.hpop:not(#rMsg)'); } e.forEach((n, i) => { const p = S.pops[i]; n.style.display = p ? '' : 'none'; if (p) { n.textContent = p.s; n.style.left = p.u * 100 + '%'; n.style.top = (p.v * 100 - p.t * 10) + '%'; n.style.opacity = 1 - p.t / .9; n.style.color = '#ffe27a'; } }); }
    const pk = $('sgP'); if (pk) { const on = S.phase === 'pick'; if (pk.hidden === on) { pk.hidden = !on; pk.innerHTML = on ? '<b>Хвилю ' + S.wv + ' відбито! Обери підсилення</b>' + S.pick.map(i => { const u = SGU.find(q => q.id === i), l = sgU(S, i); return '<button class="btn" data-a="sgpick" data-id="' + i + '">' + u.n + (l ? ' <small>(є ' + l + ')</small>' : '') + '<br><small>' + u.d + '</small></button>'; }).join('') : ''; } }
  }
  function finishSiege(S) {
    S.over = 1; if (sgS === S) sgS = null; ui.hunt = 0; setTimeout(() => { if (!sgS && typeof G3 !== 'undefined' && G3 && G3.dropSiege) try { G3.dropSiege(); } catch (e) {} }, 30000);
    const x = ensure(), w = S.done | 0, ms = pdn(), g = Math.round((S.pts * .3 + w * 3) * (1 + .3 * ms) * (S.full ? 1 : .33)); P.gold += g; P.st.gold = (P.st.gold || 0) + g; const rec = w > (x.sg | 0); if (rec) x.sg = w; if (w) qEv('swave', w); triNote('siege', w);
    let tx = '<p class="gold">Стіна впала на хвилі ' + S.wv + '. Відбито хвиль: ' + w + ', здолано ворогів: ' + S.kills + ', у голову: ' + S.heads + '. Нагорода: +' + fmt(g) + ' з.' + (rec ? ' Новий рекорд!' : '') + '</p>';
    if (w >= 6 && S.full) { const it = genItem(ms, { min: w >= 12 ? 2 : 1, boost: w >= 12 ? 1.2 : .6 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += '<p class="gold">Кияни дарують: ' + it.name + '</p>'; } else { P.gold += sellPrice(it); tx += '<p class="gold">Дарунок продано: торба повна.</p>'; } }
    snd(w >= 6 ? 'perk' : 'coin'); save(); checkAch(); if (ui.panel === 'fun' && $('huntCv')) showSiege(tx); return w;
  }

  /* --- кулачний бій: двобій голіруч, драбина з дванадцяти суперників --- */
  /* hp: витривалість, a: шкода, wu: час замаху, gap: пауза, seq: найбільше ударів поспіль, k: види ударів, fe: шанс обману, op: вікно для відповіді */
  const FBR = [
    { n: 'Івась, учень гончара', d: 'Б\'є повільно й лише збоку.', hp: 95, a: 9, wu: 1.05, gap: 1.5, seq: 1, k: 'lr', op: 1.5, look: { body: 'shirt', bodyMain: 0xd8c8a0, boots: 'lapti', hair: 0xc9a43c }, sc: .94 },
    { n: 'Микула, пекар', d: 'Полюбляє прямий удар.', hp: 120, a: 10, wu: .98, gap: 1.4, seq: 1, k: 'lroo', op: 1.45, look: { body: 'shirt', bodyMain: 0xf4efe2, boots: 'shoes', hair: 0x8a5a2a, beard: 1 }, sc: 1.02 },
    { n: 'Дубина, лісоруб', d: 'Важкий удар згори не заблокуєш: ухиляйся.', hp: 160, a: 13, wu: 1, gap: 1.35, seq: 1, k: 'lrh', op: 1.4, look: { body: 'leather', bodyMain: 0x6a7a3a, boots: 'boots', hair: 0x4a2c16, beard: 1, helm: 'cap' }, sc: 1.12 },
    { n: 'Жданко, скоморох', d: 'Обманює: починає з одного боку, б\'є з іншого.', hp: 150, a: 10, wu: .82, gap: 1.1, seq: 2, k: 'lro', fe: .4, op: 1.3, look: { body: 'shirt', bodyMain: 0xc8503a, boots: 'boots', hair: 0xd8702a, helm: 'cap' }, sc: .96 },
    { n: 'Гнат, мірошник', d: 'Міцний: довго стоїть на ногах.', hp: 245, a: 12, wu: .88, gap: 1.25, seq: 2, k: 'lroh', op: 1.3, look: { body: 'shirt', bodyMain: 0xb8b0a0, boots: 'boots', hair: 0xd8d4cc, beard: 1 }, sc: 1.12 },
    { n: 'Путята, конюх', d: 'Швидкі удари парами.', hp: 210, a: 11, wu: .74, gap: 1.05, seq: 2, k: 'lro', fe: .12, op: 1.2, look: { body: 'leather', bodyMain: 0x8a4a2a, boots: 'boots', hair: 0x2a1c14, beard: 1 }, sc: 1.04 },
    { n: 'Людота, коваль', d: 'Кожен удар як молотом.', hp: 290, a: 17, wu: .84, gap: 1.2, seq: 2, k: 'lhoh', op: 1.2, look: { body: 'leather', bodyMain: 0x4a3a30, boots: 'boots', hair: 0x1e1612, beard: 1 }, sc: 1.14 },
    { n: 'Гримкель, варяг', d: 'Три удари поспіль, і все з розмаху.', hp: 300, a: 14, wu: .7, gap: 1.1, seq: 3, k: 'lroh', fe: .1, op: 1.15, look: { body: 'chain', bodyMain: 0x3a5a7a, boots: 'boots', hair: 0xe0b85a, beard: 1 }, sc: 1.1 },
    { n: 'Тугай, степовик', d: 'Дуже швидкий і хитрий.', hp: 280, a: 13, wu: .6, gap: .95, seq: 3, k: 'lro', fe: .3, op: 1.1, look: { body: 'leather', bodyMain: 0x9a3b2c, helm: 'fur', boots: 'boots', hair: 0x1a1210, beard: 1 }, sc: 1 },
    { n: 'Рогдай, ведмежатник', d: 'Валив ведмедів. Бережися ударів згори.', hp: 385, a: 19, wu: .7, gap: 1.05, seq: 3, k: 'hlhro', op: 1.1, look: { body: 'leather', bodyMain: 0x5a3a22, helm: 'fur', boots: 'boots', hair: 0x6b4423, beard: 1, cloak: 0x4a3526 }, sc: 1.18 },
    { n: 'Ставр, гридень', d: 'Найкращий боєць княжої дружини.', hp: 370, a: 16, wu: .56, gap: .9, seq: 4, k: 'lroh', fe: .25, op: 1.05, look: { body: 'lamellar', boots: 'iron', hair: 0x3a2a1a, beard: 1, cloak: 0xa8242c }, sc: 1.08 },
    { n: 'Кирило Кожум\'яка', d: 'Розірвав дванадцять волових шкур. Легенда Києва.', hp: 490, a: 21, wu: .54, gap: .85, seq: 4, k: 'lrohh', fe: .3, op: 1.05, look: { body: 'royal', bodyMain: 0x7a5a34, boots: 'boots', hair: 0x4a3020, beard: 1 }, sc: 1.22 }
  ];
  const FIST_TRIES = 3; let fbF = null, fbSel = -1;
  const fistOpen = () => P.maxStage > 4 || P.ng > 0;
  function showFist(res) {
    endFist(); const x = ensure(), won = x.fb | 0, left = Math.max(0, FIST_TRIES - (x.tries.fist | 0)), can = fistOpen() && use3d() && G3.fist, top = Math.min(won, FBR.length - 1); if (fbSel < 0 || fbSel > top) fbSel = top; const o = FBR[fbSel];
    frame('Кулачний бій', (res || '<p class="flavor">На торзі зібралося коло. Тут б\'ються голіруч: без мечів, без обладунків, лише вправність.</p>') +
      (can ? '<div class="fbs">' + FBR.map((f, i) => '<button class="btn' + (i === fbSel ? ' on' : '') + '" data-a="fbsel" data-i="' + i + '"' + (i > top ? ' disabled' : '') + ' aria-label="' + (i > top ? 'Закрито' : f.n) + '">' + (i < won ? '★' : i + 1) + '</button>').join('') + '</div><div class="bd2 fbo"><div class="bt"><b>' + o.n + '</b></div><div class="bdesc">' + o.d + '</div></div><div class="btns"><button class="btn big" data-a="fist">До бою!</button><button class="btn" data-a="camp">До табору</button></div>' : '<p class="gold">' + (fistOpen() ? 'Кулачний бій працює лише з 3D-графікою. Увімкни її в меню.' : 'Коло збереться після 4 рівня.') + '</p>') +
      '<p class="hint">Удар збоку: ухились у протилежний бік. Прямий: у будь-який. Важкий удар згори (червоний) блок не спинить. Після промаху суперник розкритий, тоді бий.</p><p class="hint">Кожен новий переможений суперник додає герою 1% здоров\'я назавжди. Переможено: ' + won + ' з ' + FBR.length + '. Повна нагорода ще ' + left + ' з ' + FIST_TRIES + ' разів сьогодні.</p>');
  }
  function endFist() { if (fbF) { fbF.over = 3; fbF = null; } ui.hunt = 0; }
  function fistNew(i) { const o = FBR[i]; return { i, o, hp: o.hp, max: o.hp, me: 100, st: 'idle', t: 1, wu: 1, ht: .26, a: 'l', left: 0, cnt: 0, pp: 0, pd: .24, ps: 0, dd: 0, dt: 0, dcd: 0, bl: 0, bcd: 0, ph: 0, phs: 1, fh: 0, fs: 1, fb: 0, zap: 0, combo: 0, best: 0, dodges: 0, over: 0, ot: 0, in: 1.6, shake: 0, cheer: 0, ev: [], pops: [], time: 0, hitN: 0, miss: 0, slow: 0 }; }
  const fbPop = (F, s, c, l) => { F.pops.push({ s, c: c || '#ffe27a', t: 0, l: l || 0 }); if (F.pops.length > 4) F.pops.shift(); };
  function fbWind(F, quick) { const o = F.o, k = o.k[ri(0, o.k.length - 1)]; F.a = k; F.st = 'wind'; F.wu = F.t = (k === 'h' ? 1.22 : 1) * o.wu * (quick ? .78 : rnd(.92, 1.12)); F.fe = k !== 'h' && o.fe && Math.random() < o.fe ? .5 : 0; }
  function fistAct(k) {
    const F = fbF; if (!F || F.over || F.in > 0) return;
    if (k === 'l' || k === 'r') { if (F.dd || F.dcd > 0) return; F.dd = k === 'l' ? -1 : 1; F.dt = .46; F.bl = 0; F.pp = 0; snd('dodge'); }
    else if (k === 'b') { if (F.dd || F.bcd > 0) return; F.bl = .62; F.bcd = .8; F.pp = 0; snd('step'); }
    else if (k === 'p') { if (F.dd || F.bl > .3 || F.pp > .07 || F.ph > .12) { F.buf = .16; return; } F.pp = F.pd; F.ph0 = 0; F.ps = F.ps ? 0 : 1; F.bl = 0; snd('swing'); }
    else if (k === 'z') { if (F.zap < 100 || F.dd || F.ph > .12) return; F.zap = 0; F.pp = F.pd = .34; F.big = 1; F.ph0 = 0; F.ps = 1; snd('swing'); }
  }
  function fbLand(F) {   // наш удар дійшов
    const big = F.big; F.big = 0; const open = F.st === 'open' || F.st === 'stun', fx0 = { x: 1.15, y: open ? 1.5 : 1.25, z: F.ps ? .12 : -.12, f: 1 };
    if (big) { F.hp -= 30 + (open ? 8 : 0); F.fh = .22; F.fs = F.ps ? 1 : -1; F.shake = 1.6; F.st = 'stun'; F.t = 1.1; F.cnt = 0; F.slow = .25; F.ev.push(Object.assign(fx0, { n: 26, c: [1, .85, .35], v: 2, s: .2 })); fbPop(F, 'Молодецький удар!', '#ffd84a'); snd('crit'); F.cheer = 1.5; }
    else if (open) { F.cnt++; F.combo++; F.best = Math.max(F.best, F.combo); const d = 6 + Math.min(4, F.combo * .5); F.hp -= d; F.hitN++; F.fh = .22; F.fs = F.ps ? 1 : -1; F.zap = Math.min(100, F.zap + 6); F.shake = .5; F.ev.push(Object.assign(fx0, { n: 9, c: [1, .92, .7] })); snd('hit'); if (F.combo % 5 === 0) fbPop(F, F.combo + ' поспіль!', '#ffe27a'); if (F.cnt >= 5) { F.st = 'idle'; F.t = F.o.gap * .55; F.fb = .3; } }
    else if (F.st === 'wind' && 1 - F.t / F.wu < .34 && F.a !== 'h') { F.hp -= 5; F.fh = .22; F.st = 'stun'; F.t = .75; F.cnt = 1; F.zap = Math.min(100, F.zap + 10); F.shake = .8; F.ev.push(Object.assign(fx0, { n: 12, c: [.6, .9, 1] })); fbPop(F, 'Перехопив!', '#9fe0ff'); snd('crit'); }
    else { F.combo = 0; F.hp -= .5; F.fb = .25; F.ev.push(Object.assign(fx0, { n: 4, c: [.8, .8, .8] })); snd('block'); if (F.st === 'idle' && Math.random() < .35) { F.left = 0; fbWind(F, 1); } }
    if (F.hp <= 0) { F.hp = 0; F.st = 'down'; F.t = 0; F.over = 1; F.ot = 0; F.slow = .7; F.cheer = 9; fbPop(F, 'Поклав!', '#ffd84a'); snd('victory'); }
  }
  function fbImpact(F) {   // удар суперника дійшов
    const k = F.a, u = F.dd ? .46 - F.dt : 0, ev = F.dd && u > .03 && u < .4 && (k === 'l' ? F.dd > 0 : k === 'r' ? F.dd < 0 : true), o = F.o;
    if (ev) { F.dodges++; const perf = u < .17; F.zap = Math.min(100, F.zap + (perf ? 18 : 11)); fbPop(F, perf ? 'Чисто ухилився!' : 'Мимо!', perf ? '#9ff0a0' : '#dff4ff'); if (perf) F.cheer = .8; if (F.left > 0) { F.left--; F.next = 1; } else { F.opn = o.op * (perf ? 1.2 : 1); } return; }
    if (F.bl > 0 && k !== 'h') { const q = F.bl > .44; F.me -= q ? 0 : o.a * .25; F.shake = .5; F.ev.push({ x: .5, y: 1.35, z: -.1, n: 7, c: [.75, .9, 1] }); snd('block'); fbPop(F, q ? 'Міцний блок!' : 'Блок'); F.zap = Math.min(100, F.zap + (q ? 8 : 3)); if (q) { F.opn = o.op * .55; F.left = 0; } else if (F.left > 0) { F.left--; F.next = 1; } }
    else { const d = o.a * (k === 'h' ? 1.6 : 1) * (F.dd ? 1.1 : 1) * (F.bl > 0 ? .7 : 1); F.me -= d; F.ph = .34; F.phs = k === 'l' ? -1 : 1; F.pp = 0; F.combo = 0; F.miss++; F.shake = k === 'h' ? 2.2 : 1.3; F.ev.push({ x: .15, y: 1.55, z: -.1, n: 14, c: [1, .45, .3], v: 1.3 }); snd('hurt'); if (F.left > 0 && Math.random() < .6) { F.left--; F.next = 1; } else F.left = 0; }
    if (F.me <= 0) { F.me = 0; F.over = 2; F.ot = 0; F.slow = .6; snd('defeat'); }
  }
  function fistStep(F, dt) {
    if (F.slow > 0) { F.slow -= dt; dt *= .3; } for (const p of F.pops) p.t += dt; F.pops = F.pops.filter(p => p.t < 1); if (F.shake > 0) F.shake = Math.max(0, F.shake - dt * 5); if (F.cheer > 0) F.cheer -= dt; if (F.fh > 0) F.fh -= dt; if (F.fb > 0) F.fb -= dt; if (F.ph > 0) F.ph -= dt;
    if (F.in > 0) { F.in -= dt; return; } if (F.over) { F.ot += dt; F.t += F.st === 'down' ? dt : 0; if (F.pp > 0) F.pp -= dt; return; } F.time += dt;
    if (F.dd) { F.dt -= dt; if (F.dt <= 0) { F.dd = 0; F.dcd = .07; } } else if (F.dcd > 0) F.dcd -= dt; if (F.bl > 0) F.bl -= dt; if (F.bcd > 0) F.bcd -= dt;
    if (F.buf > 0) { F.buf -= dt; if (F.pp <= .07 && !F.dd && F.bl <= 0 && F.ph <= .12) { F.buf = 0; fistAct('p'); } }
    if (F.pp > 0) { F.pp -= dt; if (!F.ph0 && F.pp < F.pd * .58) { F.ph0 = 1; fbLand(F); if (F.over) return; } if (F.pp <= 0) F.pd = .24; }
    F.t -= dt;
    if (F.st === 'wind') { if (F.fe && F.t < F.wu * F.fe) { F.fe = 0; F.a = F.a === 'l' ? 'r' : F.a === 'r' ? 'l' : Math.random() < .5 ? 'l' : 'r'; F.wu = F.t = F.o.wu * .74; fbPop(F, 'Обман!', '#ffb04a'); } else if (F.t <= 0) { F.st = 'hit'; F.t = F.ht; F.done = 0; snd('swing'); } }
    else if (F.st === 'hit') { if (!F.done && F.t < F.ht * .6) { F.done = 1; fbImpact(F); if (F.over) return; } if (F.t <= 0) { if (F.opn) { F.st = 'open'; F.t = F.opn; F.opn = 0; F.cnt = 0; } else if (F.next) { F.next = 0; fbWind(F, 1); } else { F.st = 'idle'; F.t = F.o.gap * rnd(.7, 1.1); } } }
    else if (F.st === 'open' || F.st === 'stun') { if (F.t <= 0) { F.st = 'idle'; F.t = F.o.gap * rnd(.5, .9); F.combo = 0; } }
    else if (F.t <= 0) { F.left = ri(0, F.o.seq - 1); fbWind(F); }
  }
  function doFist() {
    const x = ensure(); if (!fistOpen() || !use3d() || !G3.fist || fbSel < 0 || fbSel > (x.fb | 0)) { showFist(); return; } const full = (x.tries.fist | 0) < FIST_TRIES; save(); const F = fbF = fistNew(fbSel); F.full = full;
    frame('Кулачний бій', '<div class="huntw"><canvas id="huntCv"></canvas></div><div class="btns sgb fbb"><button class="btn" id="fbL">Ухил<br>ліворуч</button><button class="btn" id="fbB">Блок</button><button class="btn" id="fbR">Ухил<br>праворуч</button></div><div class="btns sgb"><button class="btn big" id="fbZ" disabled>Молодецький удар</button></div>'); ui.hunt = 1;
    const cv = $('huntCv'), rc = cv.getBoundingClientRect(), coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches, q = P.q3 >= 2 ? .9 : Math.min(coarse ? 1.35 : 2, window.devicePixelRatio || 1), asp = Math.max(.8, Math.min(1.2, ((window.innerHeight || 800) - 320) / (rc.width || 420))); const fit = w => { cv.width = w; cv.height = Math.round(w * asp); }; fit(Math.max(200, Math.min(900, Math.round((rc.width || 420) * q))));
    let p0 = null; cv.addEventListener('pointerdown', e => { e.preventDefault(); p0 = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (z) {} });
    cv.addEventListener('pointermove', e => { if (!p0) return; const dx = e.clientX - p0.x, dy = e.clientY - p0.y; if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return; if (Math.abs(dx) > Math.abs(dy)) fistAct(dx < 0 ? 'l' : 'r'); else if (dy > 0) fistAct('b'); else fistAct('z'); p0 = null; }); cv.addEventListener('pointerup', () => { if (p0) fistAct('p'); p0 = null; }); cv.addEventListener('pointercancel', () => { p0 = null; });
    for (const [i, k] of [['fbL', 'l'], ['fbB', 'b'], ['fbR', 'r'], ['fbZ', 'z']]) $(i).addEventListener('pointerdown', e => { e.preventDefault(); fistAct(k); });
    const look = heroLook(); let last = performance.now(), fn = 0, fs = 0, err = 0;
    const loop = now => {
      if (fbF !== F) return; if (!document.body.contains(cv)) { endFist(); return; } if (now - last < 10.5) { requestAnimationFrame(loop); return; }
      const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)); last = now; if (++fn > 12) fs += dt; if (fn === 52) { if (fs / 40 > .03 && cv.width > 260) fit(Math.round(cv.width * .74)); fn = fs = 0; }
      if (!document.hidden) { fistStep(F, dt); if (F.over && F.ot > 1.9) { finishFist(F); return; } try { G3.fist(cv, F, look, dt); fistOver(cv, F); } catch (e) { console.warn(e); if (++err > 3) { endFist(); showFist(); return; } } const z = $('fbZ'); if (z && z.disabled !== F.zap < 100) { z.disabled = F.zap < 100; z.classList.toggle('on', F.zap >= 100); } }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  function fistOver(cv, F) {   // смужки, стрілки й написи поверх картинки
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, k = W / 400, f = '"Alegreya Sans","Trebuchet MS",sans-serif'; g.setTransform(1, 0, 0, 1, 0, 0); g.textBaseline = 'middle'; g.lineJoin = 'round'; const say = (s, x, y, z, c, al) => { g.font = '800 ' + z * k + 'px ' + f; g.textAlign = al || 'center'; g.lineWidth = 4 * k; g.strokeStyle = 'rgba(10,20,26,.85)'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); };
    const bar = (x, y, w, h, u, c) => { g.fillStyle = 'rgba(8,20,26,.75)'; g.fillRect(x - 2 * k, y - 2 * k, w + 4 * k, h + 4 * k); g.fillStyle = c; g.fillRect(x, y, w * Math.max(0, u), h); };
    bar(12 * k, 30 * k, W - 24 * k, 11 * k, F.hp / F.max, '#e0503a'); say(F.o.n, 12 * k, 17 * k, 17, '#fff0c8', 'left'); bar(12 * k, H - 24 * k, W * .56, 12 * k, F.me / 100, F.me < 30 ? '#ff8a3a' : '#5cc86a'); say('Ти', 12 * k, H - 37 * k, 15, '#fff0c8', 'left'); bar(W * .64, H - 24 * k, W * .36 - 12 * k, 12 * k, F.zap / 100, F.zap >= 100 ? '#ffe27a' : '#d2a94a'); say('Запал', W * .64, H - 37 * k, 15, '#fff0c8', 'left');
    if (F.in > 0) { say(F.in > .5 ? 'Сходьтеся!' : 'Бій!', W / 2, H * .3, 34, '#ffd84a'); return; }
    if (F.st === 'wind' && !F.over) { const u = 1 - F.t / F.wu, h = F.a === 'h', s = F.a === 'l' ? -1 : F.a === 'r' ? 1 : 0, c = h ? '255,70,40' : '255,205,80'; g.globalAlpha = .25 + .75 * u; if (s) { const x = s < 0 ? 0 : W, gr = g.createLinearGradient(x, 0, x - s * W * .3, 0); gr.addColorStop(0, 'rgba(' + c + ',.75)'); gr.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = gr; g.fillRect(s < 0 ? 0 : W * .7, 0, W * .3, H); } else { const gr = g.createLinearGradient(0, 0, 0, H * .3); gr.addColorStop(0, 'rgba(' + c + ',.75)'); gr.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H * .3); } g.globalAlpha = 1;
      if (F.i < 2 || h) { const q = h ? 'Ухились!' : s ? (s < 0 ? 'Ухил праворуч →' : '← Ухил ліворуч') : 'Ухились!'; say(q, W / 2, H * .2, 21, h ? '#ff9a7a' : '#ffe9a0'); } }
    if ((F.st === 'open' || F.st === 'stun') && !F.over) say('Бий!', W / 2, H * .2, 27 + 3 * Math.sin(F.t * 20), '#9ff0a0');
    F.pops.forEach((p, i) => { g.globalAlpha = 1 - p.t; say(p.s, W / 2, H * (.34 - p.t * .08) - i * 4 * k, 22, p.c); g.globalAlpha = 1; });
    if (F.ph > .1) { g.fillStyle = 'rgba(200,20,10,' + F.ph * .7 + ')'; g.fillRect(0, 0, W, H); }
  }
  function finishFist(F) {
    if (fbF === F) fbF = null; ui.hunt = 0; setTimeout(() => { if (!fbF && typeof G3 !== 'undefined' && G3 && G3.dropFist) try { G3.dropFist(); } catch (e) {} }, 30000);
    const x = ensure(), ms = pdn(), win = F.over === 1; F.over = 3; let tx;
    if (win) {
      x.tries.fist = (x.tries.fist | 0) + 1; const first = F.i >= (x.fb | 0), g = Math.round((25 + F.i * 9) * (1 + .3 * ms) * (first ? 1.6 : 1) * (F.full || first ? 1 : .33)); P.gold += g; P.st.gold = (P.st.gold || 0) + g; qEv('fist');
      tx = '<p class="gold">' + F.o.n + ': переможено за ' + Math.round(F.time) + ' с. Нагорода: +' + fmt(g) + ' з.' + (F.miss ? '' : ' Жодного пропущеного удару!') + '</p>';
      if (first) { x.fb = F.i + 1; fbSel = Math.min(FBR.length - 1, F.i + 1); tx += '<p class="gold">+1% здоров\'я назавжди.' + (x.fb < FBR.length ? ' Наступний: ' + FBR[x.fb].n + '.' : ' У колі більше нема рівних тобі!') + '</p>'; if (R) refreshStats(true); if (F.i % 3 === 2) { const it = genItem(ms, { min: F.i > 7 ? 3 : 2, boost: 1.2 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += '<p class="gold">Коло дарує: ' + it.name + '</p>'; } else { P.gold += sellPrice(it); tx += '<p class="gold">Дарунок продано: торба повна.</p>'; } } }
      if (!F.miss) P.st.fc = (P.st.fc | 0) + 1; triNote('fist', 1); snd('perk');
    } else tx = '<p class="gold">' + F.o.n + ' цього разу сильніший. ' + (F.hp < F.max * .3 ? 'Лишалося зовсім трохи!' : 'Придивися до його замахів і спробуй ще.') + '</p>';
    save(); checkAch(); if (ui.panel === 'fun' && $('huntCv')) showFist(tx); return win;
  }

  /* ярмарок і ковальня в 3D; без 3D лишаються давні смужки з маркером */
  const mini = (cv, asp0, stepFn, drawFn, alive) => {
    const rc = cv.getBoundingClientRect(), coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches, q = P.q3 >= 2 ? .9 : Math.min(coarse ? 1.35 : 2, window.devicePixelRatio || 1), asp = Math.max(.8, Math.min(asp0, ((window.innerHeight || 800) - 230) / (rc.width || 420))); const fit = w => { cv.width = w; cv.height = Math.round(w * asp); }; fit(Math.max(200, Math.min(900, Math.round((rc.width || 420) * q)))); let last = performance.now(), fn = 0, fs = 0, err = 0; ui.hunt = 1;
    const loop = now => { if (!alive()) return; if (!document.body.contains(cv)) { ui.hunt = 0; return; } if (now - last < 10.5) { requestAnimationFrame(loop); return; } const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)); last = now; if (++fn > 12) fs += dt; if (fn === 52) { if (fs / 40 > .03 && cv.width > 260) fit(Math.round(cv.width * .74)); fn = fs = 0; } if (!document.hidden) { stepFn(dt); if (!alive()) return; try { drawFn(dt); } catch (e) { console.warn(e); if (++err > 3) { ui.hunt = 0; showCamp(); return; } } } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  };
  const gtxt = (g, W, s, x, y, z, c) => { const k = W / 400; g.font = '800 ' + z * k + 'px "Alegreya Sans","Trebuchet MS",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 4 * k; g.strokeStyle = 'rgba(10,20,26,.85)'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); };
  let rA = null, fA = null;
  function rangeNew() { const A = { shot: 0, score: 0, res: [], over: 0, end: 0, t: 0, cheer: 0 }; rangeSet(A); return A; }
  function rangeSet(A) { const i = A.shot; A.d = [14, 17, 20, 18, 22][i]; A.amp = [0, 0, 0, .5, .7][i]; A.w = i ? Math.round(rnd(-3, 3)) : 0; if (i && !A.w) A.w = Math.random() < .5 ? -1 : 1; A.bx = rnd(-.5, .5); A.by = rnd(-.25, .35); A.X = A.bx; A.Y = A.by; A.mz = 0; A.draw = 0; A.hold = null; A.arr = null; A.stuck = []; A.ready = 1; A.wait = 0; A.ph = Math.random() * 9; }
  const windZ = A => A.w * .075 * (A.d / 16);
  function rangeStep(A, dt) {
    A.t += dt; if (A.cheer > 0) A.cheer -= dt; A.mz = A.amp * Math.sin(A.t * 1.25); if (A.pop) { A.pop.t += dt; if (A.pop.t > 1.2) A.pop = null; }
    if (A.hold) { A.ht = (A.ht || 0) + dt; A.draw = Math.min(1, A.ht / .7); } else { A.ht = 0; A.draw = Math.max(0, A.draw - dt * 5); }
    const tired = Math.max(0, (A.ht || 0) - 3) * .5, sw = .17 * (A.d / 16) * (1.5 - A.draw + tired); A.X = A.bx + sw * Math.sin(A.t * 2.1 + A.ph) + sw * .4 * Math.sin(A.t * 4.7); A.Y = A.by + sw * .8 * Math.sin(A.t * 2.9 + A.ph * 2);
    if (A.arr) { A.arr.t += dt; if (A.arr.t >= A.arr.T) { const a = A.arr, z = a.wz + a.w - A.mz, y = a.y, r = Math.hypot(z, y), pt = r < .62 ? Math.max(1, Math.min(10, Math.ceil(10 * (1 - r / .62) + .35))) : 0; A.arr = null; A.stuck = [{ y: pt ? y : Math.max(-1.2, y), z, miss: !pt, r: rnd(-.05, .05), q: rnd(-.04, .04) }]; A.pf = { y, z, miss: !pt }; A.score += pt; A.res.push(pt); A.pop = { s: pt ? '+' + pt + (pt === 10 ? '! Десятка!' : '') : 'Повз', t: 0, c: pt > 7 ? '#ffe27a' : pt ? '#fff0c8' : '#ffb09a' }; if (pt > 7) A.cheer = 1.5; snd(pt > 7 ? 'crit' : pt ? 'hit' : 'dodge'); A.shot++; A.wait = 1.15; } }
    else if (A.wait > 0) { A.wait -= dt; if (A.wait <= 0) { if (A.shot >= 5) A.over = 1; else rangeSet(A); } }
  }
  function rangeLoose(A) { if (!A.hold || A.arr || A.wait > 0) return; const ok = A.ht > .3; A.hold = null; if (!ok) return; A.ready = 0; A.arr = { t: 0, T: .28 + A.d * .012, wz: A.X, w: windZ(A), y: A.Y }; snd('swing'); }
  function goRange() {
    const A = rA = rangeNew(); frame('Ярмарок: стрільба', '<div class="huntw"><canvas id="huntCv"></canvas><div class="hunth"><span id="hT"></span><span id="hA"></span><span id="hS"></span></div></div><p class="hint">Тримай палець і веди приціл, відпусти, щоб вистрілити. Вітер зносить стрілу: цілься назустріч йому.</p>'); const cv = $('huntCv');
    cv.addEventListener('pointerdown', e => { e.preventDefault(); if (A.arr || A.wait > 0) return; A.hold = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (z) {} }); cv.addEventListener('pointermove', e => { if (!A.hold) return; const b = cv.getBoundingClientRect(), s = .62 / ((A.ru || .2) * (b.width || 400)) * .62; A.bx = Math.max(-1.6, Math.min(1.6, A.bx + (e.clientX - A.hold.x) * s)); A.by = Math.max(-1.1, Math.min(1.1, A.by - (e.clientY - A.hold.y) * s)); A.hold = { x: e.clientX, y: e.clientY }; }); cv.addEventListener('pointerup', () => rangeLoose(A)); cv.addEventListener('pointercancel', () => { A.hold = null; });
    mini(cv, 1.15, dt => { rangeStep(A, dt); if (A.over) { rA = null; ui.hunt = 0; archEnd(A.score); setTimeout(() => { if (!rA && G3.dropRange) G3.dropRange(); }, 30000); } }, dt => { G3.range(cv, A, dt); rangeOver(cv, A); const set = (i, v) => { const e = $(i); if (e && e.textContent !== v) e.textContent = v; }; set('hT', 'Постріл ' + Math.min(5, A.shot + 1) + ' з 5'); set('hA', A.d + ' м'); set('hS', 'Очок ' + A.score); }, () => rA === A);
  }
  function rangeOver(cv, A) {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, k = W / 400, n = Math.abs(A.w), x0 = W / 2, y0 = 52 * k; gtxt(g, W, n ? 'Вітер ' + (A.w < 0 ? '← ' : '') + n + (A.w > 0 ? ' →' : '') : 'Безвітряно', x0, y0, 19, n > 1 ? '#bfe8ff' : '#e8f4f0');
    if (A.ready) { const x = A.u * W, y = A.v * H, r = (15 + 13 * (1 - A.draw)) * k; g.lineWidth = 2.6 * k; for (const [c, o] of [['rgba(10,20,26,.8)', 1.5 * k], [A.draw >= 1 ? '#ffe27a' : '#fff', 0]]) { g.strokeStyle = c; g.beginPath(); g.arc(x + o, y + o, r, 0, 7); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.moveTo(x + o + Math.cos(a) * r * .55, y + o + Math.sin(a) * r * .55); g.lineTo(x + o + Math.cos(a) * r * 1.45, y + o + Math.sin(a) * r * 1.45); } g.stroke(); } g.fillStyle = '#ff5a3a'; g.beginPath(); g.arc(x, y, 2.6 * k, 0, 7); g.fill(); }
    if (A.pop) { g.globalAlpha = Math.min(1, 2.4 - A.pop.t * 2); gtxt(g, W, A.pop.s, W / 2, H * (.3 - A.pop.t * .04), 32, A.pop.c); g.globalAlpha = 1; } if (!A.shot && !A.hold && A.ready) gtxt(g, W, 'Натисни й тримай', W / 2, H * .8, 20, '#ffe9a0');
  }
  function forgeNew() { return { hits: 0, score: 0, t: 0, per: 1.55, n: 0, heat: 1, sw: null, over: 0, res: [], shake: 0, wait: .7 }; }
  function forgeHit(S) { if (S.wait > 0 || S.over || S.win) return; const e = Math.abs(S.t - S.per), pt = e < .05 ? 10 : e < .11 ? 7 : e < .2 ? 4 : e < .34 ? 1 : 0; forgeMark(S, pt); }
  function forgeMark(S, pt) { S.score += pt; S.res.push(pt); S.hits += pt > 3 ? 1 : pt ? .5 : .2; S.n++; S.sw = 0; S.land = pt; S.pop = { t: 0, s: pt === 10 ? 'Іскри летять! +10' : pt === 7 ? 'Добре! +7' : pt === 4 ? '+4' : pt ? 'Слабко +1' : 'Не влучив', c: pt > 6 ? '#ffe27a' : pt ? '#fff0c8' : '#ffb09a' }; S.t = 0; S.wait = .55; S.per = Math.max(.92, S.per - .12) * rnd(.94, 1.06); S.heat = Math.max(.35, 1 - S.n * .1); }
  function forgeStep(S, dt) {
    if (S.shake > 0) S.shake -= dt * 6; if (S.pop) { S.pop.t += dt; if (S.pop.t > 1) S.pop = null; } if (S.sw != null) { const a = S.sw; S.sw += dt / .32; if (a < .5 && S.sw >= .5) { snd('anvil'); S.sp = 6 + S.land * 3; S.shake = .4 + S.land * .12; } if (S.sw >= 1) S.sw = null; }
    if (S.n >= 6) { S.end = (S.end || 0) + dt; if (S.end > .5) S.win = 1; if (S.end > 1.7) S.over = 1; return; } if (S.wait > 0) { S.wait -= dt; return; } S.t += dt; if (S.t > S.per + .36) forgeMark(S, 0);
  }
  function goForge() {
    const S = fA = forgeNew(), look = heroLook(); frame('Ковальня: гартування', '<div class="huntw"><canvas id="huntCv"></canvas><div class="hunth"><span id="hT"></span><span id="hS"></span></div></div><p class="hint">Бий, щойно кільце зійдеться з колом. Шість ударів, і щоразу швидше.</p>'); const cv = $('huntCv'); cv.addEventListener('pointerdown', e => { e.preventDefault(); forgeHit(S); });
    mini(cv, 1.1, dt => { forgeStep(S, dt); if (S.over) { fA = null; ui.hunt = 0; anvEnd(S.score); setTimeout(() => { if (!fA && G3.dropForge) G3.dropForge(); }, 30000); } }, dt => { G3.forge(cv, S, look, dt); forgeOver(cv, S); const set = (i, v) => { const e = $(i); if (e && e.textContent !== v) e.textContent = v; }; set('hT', 'Удар ' + Math.min(6, S.n + 1) + ' з 6'); set('hS', 'Очок ' + S.score); }, () => fA === S);
  }
  function forgeOver(cv, S) {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, k = W / 400, x = S.u * W, y = S.v * H, R = 34 * k; if (S.n < 6) { g.lineWidth = 4 * k; g.strokeStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); if (S.wait <= 0) { const u = S.t / S.per, r = R * Math.max(.3, 1 + 3.2 * (1 - u)), near = Math.abs(S.t - S.per) < .11; g.lineWidth = (near ? 8 : 5) * k; g.strokeStyle = near ? '#ffe27a' : '#ff8a3a'; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } }
    if (S.pop) { g.globalAlpha = Math.min(1, 2 - S.pop.t * 2); gtxt(g, W, S.pop.s, W / 2, H * (.24 - S.pop.t * .05), 28, S.pop.c); g.globalAlpha = 1; } if (S.win) gtxt(g, W, 'Готово!', W / 2, H * .24, 36, '#ffd84a');
  }

  function anvEnd(sc) {
      const ms = pdn(), mn = sc >= 50 ? 3 : sc >= 36 ? 2 : sc >= 20 ? 1 : 0;
      const it = genItem(ms, { min: mn, boost: sc / 40 }); let tx = 'Підсумок: ' + sc + ' з 60. ';
      if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += 'Виріб: ' + it.name + '!'; } else { P.gold += sellPrice(it); tx += 'Сумка повна: виріб продано за ' + fmt(sellPrice(it)) + ' з.'; }
      save(); frame('Ковальня: гартування', '<p class="gold">' + tx + '</p><div class="btns">' + (triesLeft('anvil', 2) > 0 ? '<button class="btn big" data-a="fanvil">Ще раз</button>' : '') + '<button class="btn" data-a="camp">До табору</button></div>');
  }
  function archEnd(sc) {
      const ms = pdn(), g = sc >= 15 ? Math.round(sc * (6 + 2.6 * ms)) : 0; P.gold += g;
      let tx = 'Підсумок: ' + sc + ' з 50 очок. ' + (g ? 'Приз: +' + fmt(g) + ' з.' : 'Без призу — цілься краще!');
      if (sc >= 40) { const it = genItem(ms, { min: 2, boost: 1 }); if (P.bag.length < MAXBAG) { P.bag.push(it); noteItem(it); tx += ' Скарб: ' + it.name + '!'; } else { P.gold += sellPrice(it); } }
      save(); frame('Ярмарок: стрільба', '<p class="gold">' + tx + '</p><div class="btns">' + (triesLeft('arch', 3) > 0 ? '<button class="btn big" data-a="farch">Ще раз</button>' : '') + '<button class="btn" data-a="camp">До табору</button></div>');
  }
  const cmCost = lv => Math.round(250 * Math.pow(1.7, lv));
  const compOf = () => { const x = ensure(); return COMPS.find(c => c.id === x.cw && c.ok()) || COMPS.find(c => c.id === 'guard' && c.ok()) || COMPS.find(c => c.id === 'dog' && c.ok()) || null; };
  const compMul = c => { c = c || compOf(); return c ? c.m + c.l * (ensure().cm | 0) : 0; };
  function compNews() { gameNews(); const x = ensure(); for (const c of COMPS) if (!x.stat['c_' + c.id] && c.ok()) { x.stat['c_' + c.id] = 1; toast('Новий супутник: <b>' + c.n + '</b><br><span class="dim">Обрати його можна в таборі</span>', 'big'); snd('perk'); } }
  function showComp(note) {
    const x = ensure(), lv = x.cm | 0, cur = compOf(), c = cmCost(lv), any = COMPS.some(q => q.ok());
    frame('Супутники', (note ? '<p class="gold">' + note + '</p>' : '<p class="flavor">Один супутник іде з тобою в бій. Інші чекають у таборі.</p>') + '<div class="tree" style="grid-template-columns:1fr">' + COMPS.map(q => {
      const ok = q.ok(), on = cur === q;
      return '<button class="sk' + (on ? ' maxed' : ok ? ' can' : ' lock') + '" data-a="cpick" data-id="' + q.id + '"' + (ok ? '' : ' disabled') + '><img src="' + iconURL(q.ic) + '"><span class="st"><b>' + q.n + (on ? ' · з тобою' : '') + '</b><em>' + q.d + (ok ? ' Сила: ' + Math.round(compMul(q) * 100) + '% твоєї атаки.' : '') + '</em>' + (ok ? '' : '<em class="need">' + q.need + '</em>') + '</span></button>';
    }).join('') + '</div>' + (any ? '<p class="gold">Вишкіл супутників: <b>' + lv + ' / 10</b></p><div class="btns"><button class="btn big" data-a="cmup"' + (lv >= 10 || P.gold < c ? ' disabled' : '') + '>' + (lv >= 10 ? 'Найвищий рівень' : 'Навчити всіх за ' + fmt(c) + ' з.') + '</button></div>' : ''));
  }
  function pickComp(id) { const q = COMPS.find(c => c.id === id); if (!q || !q.ok()) return; ensure().cw = id; snd('equip'); save(); showComp(q.n + ' іде з тобою.'); }
  function upComp() { const x = ensure(), lv = x.cm | 0, c = cmCost(lv); if (!compOf() || lv >= 10 || P.gold < c) return; P.gold -= c; x.cm = lv + 1; snd('perk'); save(); showComp('Супутники стали сильнішими!'); }
  let anv = null;
  function showAnvil(first) {
    ensure(); const left = triesLeft('anvil', 2);
    if (first && left < 1) { frame('Ковальня: гартування', '<p class="flavor">Горн остигає: завтра коваль знову стане до роботи.</p>'); return; }
    if (use3d() && G3.forge) { ensure().tries.anvil++; save(); goForge(); return; }
    anv = { hit: 0, score: 0, pos: 0, dir: 1, sp: 2.2 + Math.random() * .6, run: 1 };
    frame('Ковальня: гартування', '<p class="flavor">Коваль простягає тобі молот: «Бий, коли залізо найжаркіше!» Шість ударів: тисни «Бити!», коли маркер у центрі розжареної смуги.</p><div class="arch" id="aBar"><i class="z3"></i><i class="z2"></i><i class="z1"></i><b id="aMk"></b></div><p class="gold" id="aMsg">Удар 1 з 6</p><div class="btns"><button class="btn big" data-a="anhit">Бити!</button></div><p class="hint">Спроб на сьогодні: ' + left + ' з 2. Чим точніше — тим рідкісніший виріб.</p>');
    clearInterval(anv.tm); anv.tm = setInterval(() => { const mk = $('aMk'); if (!mk || !anv || ui.panel !== 'fun') { if (anv) clearInterval(anv.tm); return; } anv.pos += anv.dir * anv.sp; if (anv.pos > 100) { anv.pos = 100; anv.dir = -1; } if (anv.pos < 0) { anv.pos = 0; anv.dir = 1; } mk.style.left = anv.pos + '%'; }, 16);
    ensure().tries.anvil++; save();
  }
  function doAnvil() {
    if (!anv || !anv.run) return; const d = Math.abs(anv.pos - 50), pts = d < 4 ? 10 : d < 11 ? 7 : d < 22 ? 4 : d < 38 ? 1 : 0;
    anv.score += pts; anv.hit++; snd('anvil'); const m = $('aMsg');
    if (anv.hit >= 6) {
      anv.run = 0; clearInterval(anv.tm); anvEnd(anv.score);
    } else { if (m) m.textContent = 'Удар ' + (anv.hit + 1) + ' з 6 · очок: ' + anv.score + (pts ? ' (+' + pts + ')' : ' (повз)'); anv.sp += .22; }
  }
  let arch = null;
  function showArch(first) {
    ensure(); const left = triesLeft('arch', 3);
    if (first && left < 1) { frame('Ярмарок: стрільба', '<p class="flavor">Мішені на сьогодні вже порожні: завтра повертайся.</p>'); return; }
    if (use3d() && G3.range) { ensure().tries.arch++; save(); goRange(); return; }
    arch = { shot: 0, score: 0, pos: 0, dir: 1, sp: 1.5 + Math.random() * .6, run: 1, res: [] };
    frame('Ярмарок: стрільба', '<p class="flavor">П\'ять пострілів. Тисни «Вогонь!», коли рухомий маркер на золотому колі.</p><div class="arch" id="aBar"><i class="z3"></i><i class="z2"></i><i class="z1"></i><b id="aMk"></b></div><p class="gold" id="aMsg">Постріл 1 з 5</p><div class="btns"><button class="btn big" data-a="ashot">Вогонь!</button></div><p class="hint">Спроб на сьогодні: ' + left + ' з 3. 15+ очок — золото, 40+ — скарб.</p>');
    clearInterval(arch.tm); arch.tm = setInterval(() => { const mk = $('aMk'); if (!mk || !arch || ui.panel !== 'fun') { if (arch) clearInterval(arch.tm); return; } arch.pos += arch.dir * arch.sp; if (arch.pos > 100) { arch.pos = 100; arch.dir = -1; } if (arch.pos < 0) { arch.pos = 0; arch.dir = 1; } mk.style.left = arch.pos + '%'; }, 16);
    ensure().tries.arch++; save();
  }
  function doShot() {
    if (!arch || !arch.run) return; const d = Math.abs(arch.pos - 50), pts = d < 5 ? 10 : d < 13 ? 7 : d < 26 ? 4 : d < 42 ? 1 : 0;
    arch.score += pts; arch.shot++; snd(pts >= 7 ? 'crit' : 'hit'); const m = $('aMsg');
    if (arch.shot >= 5) {
      arch.run = 0; clearInterval(arch.tm); archEnd(arch.score);
    } else { if (m) m.textContent = 'Постріл ' + (arch.shot + 1) + ' з 5 · очок: ' + arch.score + (pts ? ' (+' + pts + ')' : ' (мимо)'); arch.sp += .25; }
  }


  /* ---------- сюжетні сцени ---------- */
  const NPC = {
    elder: { body: 'shirt', bodyMain: '#6b5a44', boots: 'lapti', skin: '#d6a07a', hair: '#cfcfcf', beard: 1 },
    militia: { body: 'leather', bodyMain: '#4a5a3a', helm: 'cap', boots: 'boots', wType: 'spear', wTier: 2, skin: '#d6a07a', hair: '#3a2a1a' },
    druz: { body: 'chain', helm: 'aventail', boots: 'iron', wType: 'sword', wTier: 3, shield: 'kite', skin: '#e3b48e', hair: '#4a3020', beard: 1 },
    prince: { body: 'lamellar', bodyMain: '#8e3030', helm: 'royal', boots: 'royal', wType: 'sword', wTier: 5, skin: '#e3b48e', hair: '#5a3a20', beard: 1 },
    boyar: { body: 'shirt', bodyMain: '#2f3f7a', helm: 'fur', boots: 'boots', skin: '#e3b48e', hair: '#3a2a1a', beard: 1 }
  };
  const SCENES = [
    { t: 'Ніч над селом', b: 'village', cast: [['elder', 150], ['wolf', 262], ['wolf', 292]], x: 'Сутінки. З лісу долинає виття, а в хатах гаснуть вогні. Старий дід Мирон хапає тебе за рукав: «Хлопче, вовки зачастили до загону. Чоловіки пішли на сінокіс, а нас — купка».',
      c: ['Взяти дрючок і піти першим', 'Підняти сусідів із вилами'], r: ['Старий дає тобі дідову калиту: ', 'Сусіди вдячні й несуть обід: '] },
    { t: 'Ополчення', b: 'road', cast: [['militia', 140], ['militia', 190], ['druz', 236]], x: 'Звістка про твою відвагу докотилась до сусідніх сіл. На шляху тебе зустрів десяцький з ополчення: «Біля Києва неспокійно. Печеніги кочують біля Дніпра. Підеш із нами — чи так і гоніш вовків?»',
      c: ['Піду з ополченням', 'Піду, але з умовою: плата наперед'], r: ['Десяцький кладе тобі в долоню на щастя: ', 'Десяцький сміється й дає завдаток: '] },
    { t: 'Княжий двір', b: 'city', cast: [['prince', 220], ['druz', 150], ['druz', 270]], x: 'Дружинники розступаються. Князь оглядає тебе з голови до ніг: «Чув про тебе. Кажуть, не відступаєш. У степу — половці, на шляху до Царгорода — варяги. Мені потрібні руки, що не тремтять».',
      c: ['«Служитиму вірно, княже»', '«Служитиму, якщо буде слава й золото»'], r: ['Князь дарує тобі з власної руки: ', 'Князь усміхається та кидає мішечок: '] },
    { t: 'Полки в твоїх руках', b: 'steppe', cast: [['druz', 140], ['druz', 180], ['boyar', 230]], x: 'Ввечері в таборі палають вогні. Дружинники чекають наказу: ти — воєвода. Бояр тривожить облога, воїни — довгі переходи. Ти вирішуєш, чим розпочати: ',
      c: ['Спершу — пайок для воїнів', 'Спершу — військова рада'], r: ['Воїни дякують, а в скарбниці знаходиться: ', 'Бояри кивають і дають на воєнні потреби: '] },
    { t: 'Золотий стіл', b: 'city', cast: [['boyar', 130], ['boyar', 170], ['prince', 260]], x: 'Бояри схиляють голови. Старий князь занедужав, а ворогів довкола лише побільшало. Поклик лунає з усіх кінців: «Хто, як не ти, тримає Руську землю?» Лишилося здолати суперників і чудовисько, що тримає Київ у страху.',
      c: ['Присягнути перед людьми', 'Присягнути перед Богом'], r: ['Люд виносить вінок і дарунки: ', 'Священик благословляє й дає у дорогу: '] },
    { t: 'Київ перепочиває', b: 'city', cast: [['boyar', 140], ['druz', 190], ['prince', 240]], x: FINAL_TEXT,
      c: ['Випити меду з дружиною', 'Помолитись у Софії'], r: ['Дружина підносить тобі: ', 'Після служби вручають: '] }
  ];
  const sceneIdx = n => n === NS ? 5 : n % PER_ACT === 0 && n < NS ? actIdx(n + 1) : -1;
  function sceneSeen(i) { ensure(); return P.x.sc[i] !== undefined && P.x.sc[i] !== null && P.x.sc[i] >= 0; }
  let sceneTimer = 0;
  function drawScene(sc) {
    const cv_ = $('sceneCv'); if (!cv_) return;
    if (use3d()) { try { const cast3 = sc.cast.map(([k]) => k === 'wolf' ? { k, beast: 1 } : { k, look: NPC[k] }), t1 = performance.now(), look = heroLook(); cv_.width = Math.min(1100, cv_.clientWidth * Math.min(2, devicePixelRatio || 1)) || 640; cv_.height = Math.round(cv_.width * .5); const d3 = () => G3.tableau(cv_, sc.b, cast3, look, (performance.now() - t1) / 1000); d3(); clearInterval(sceneTimer); sceneTimer = setInterval(() => { if (!document.body.contains(cv_)) { clearInterval(sceneTimer); return; } if (!document.hidden) d3(); }, 40); return; } catch (err) { console.warn(err); } }
    const g = cv_.getContext('2d'); g.imageSmoothingEnabled = REALG;
    const cast = sc.cast.map(([k, x]) => {
      if (k === 'wolf') return { s: SPR.beast('wolf', 'wolf', { leg: 1, lunge: 0 }), x, f: 1 };
      return { s: SPR.humanoid(NPC[k], { idle: 0 }), x, f: 1 };
    });
    const hs = SPR.humanoid(heroLook(), { idle: 0 }), t0 = performance.now();
    const draw = () => {
      const t = (performance.now() - t0) / 1000;
      g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, 320, 120);
      g.save(); g.translate(0, -60); SPR.drawBg(g, BIOMES[sc.b], 40 + t * 3, t);
      const one = (s, x, flip) => { g.save(); g.translate(x, GY + Math.sin(t * 2 + x) * 0); const q = 1 / (s.sc || 1); g.scale(flip ? -q : q, q); g.drawImage(s.c, -s.ax * (s.sc || 1), -s.ay * (s.sc || 1)); g.restore(); };
      g.fillStyle = 'rgba(0,0,0,.25)'; for (const x of [90].concat(cast.map(c => c.x))) { g.beginPath(); g.ellipse(x, GY + 1, 11, 2.4, 0, 0, 6.3); g.fill(); }
      one(hs, 90, false); for (const c of cast) one(c.s, c.x, true);
      g.restore();
      g.fillStyle = 'rgba(10,6,16,.18)'; g.fillRect(0, 0, 320, 120);
    };
    draw(); clearInterval(sceneTimer); sceneTimer = setInterval(() => { if (!document.body.contains(cv_)) { clearInterval(sceneTimer); return; } draw(); }, 120);
  }
  function showScene(i, replay) {
    ensure(); const sc = SCENES[i]; if (!sc) return;
    const seen = sceneSeen(i), pick_ = P.x.sc[i];
    let html = '<h2>' + sc.t + '</h2><div class="scene"><canvas id="sceneCv" width="' + (320 * K) + '" height="' + (120 * K) + '"></canvas></div><p class="story">' + sc.x + '</p>';
    if (!seen && !replay) html += '<div class="btns col">' + sc.c.map((c, j) => '<button class="btn big" data-a="scn" data-i="' + i + '" data-c="' + j + '">' + c + '</button>').join('') + '</div>';
    else html += '<p class="hint">Твій вибір: <b>' + (sc.c[pick_] || sc.c[0]) + '</b></p><div class="btns"><button class="btn big" data-a="scnx">Далі</button></div>';
    openModal(html, 'scenebox'); drawScene(sc);
  }
  function sceneChoose(i, c) {
    ensure(); const sc = SCENES[i]; if (!sc || sceneSeen(i)) return scenePost();
    P.x.sc[i] = c === 1 ? 1 : 0;
    const g = Math.round((40 + 60 * i * i + 12 * i) * (c === 1 ? 1.15 : 1)); P.gold += g; save(); snd('coin');
    openModal('<h2>' + sc.t + '</h2><div class="scene"><canvas id="sceneCv" width="' + (320 * K) + '" height="' + (120 * K) + '"></canvas></div><p class="story">' + sc.r[c === 1 ? 1 : 0] + '<b>' + fmt(g) + ' золота</b>.</p><div class="btns"><button class="btn big" data-a="scnx">Далі</button></div>', 'scenebox');
    drawScene(sc);
  }
  let scenePostFn = null;
  function scenePost() { clearInterval(sceneTimer); const f = scenePostFn; scenePostFn = null; if (f) f(); else closeModal(); }
  /* показує сцену, якщо вона на цьому переході ще не бачена; інакше одразу виконує after */
  function sceneFor(n, after) {
    const i = n === 0 ? 0 : sceneIdx(n);
    if (i < 0 || sceneSeen(i)) { after(); return; }
    scenePostFn = () => { closeModal(); after(); }; showScene(i);
  }
  function sceneMenu() {
    ensure(); const on = SCENES.map((s, i) => sceneSeen(i) ? '<button class="btn" data-a="scnr" data-i="' + i + '">' + s.t + '</button>' : '').join('');
    return on ? '<h3>Історія</h3><div class="btns" style="margin-top:0">' + on + '</div>' : '';
  }

  /* ---------- обробники дій ---------- */
  function install(actions) {
    Object.assign(actions, {
      scn(d) { sceneChoose(+d.i, +d.c); }, scnx() { scenePost(); }, scnr(d) { scenePostFn = () => { closeModal(); showMenu(); }; showScene(+d.i, true); },
      fqu() { showQuests(); }, fdr() { showDaily(); }, fdrc() { claimDaily(); }, fdice() { showDice(); }, farch() { showArch(true); }, fanvil() { showAnvil(true); }, fhunt() { showHunt(); }, chclaim() { chClaim(); }, fcm() { showComp(); }, frace() { showRace(); }, race() { doRace(); }, fsiege() { showSiege(); }, siege() { doSiege(); }, sgv() { if (sgS) siegeVolley(sgS); }, sgo() { if (sgS) siegeOil(sgS); }, sgpick(d) { siegePick(sgS, d.id); }, triget() { triGet(); showCamp(); }, ffist() { fbSel = -1; showFist(); }, fist() { doFist(); }, fbsel(d) { fbSel = +d.i; showFist(); }, cpick(d) { pickComp(d.id); }, cmup() { upComp(); }, hunt(d) { doHunt(d.k); }, anhit() { doAnvil(); }, ffort() { showFort(); }, fort() { doFort(); },
      qclaim(d) { claim(+d.i, d.w === '1'); showQuests(); },
      droll(d) { doDice(+d.i); }, ashot() { doShot(); },
      tbuy(d) { const o = R.trade && R.trade[+d.i]; if (!o || o.sold || P.gold < o.price) return; P.gold -= o.price; o.sold = 1; R.gold -= 0; giveItem(o.it, R.hero.x + 12); snd('coin'); showTrader(true); },
      theal() { const heal = Math.round(30 + 9 * R.dn); if (P.gold < heal) return; P.gold -= heal; R.hero.hp = R.hero.max; snd('revive'); closeModal(); R.state = 'run'; fx(R.hero.x, GY - 44, 'text', 'Сили відновлено!', '#9ff5a0'); },
      evc(d) { resolveEv(d.i); },
      stc(d) { const o = R.stOpts && R.stOpts[+d.i]; if (!o) return; R.stOpts = null; closeModal(); R.state = 'run'; const f = FORT.find(f => f.id === o[1]); R.perks.push(o[1]); refreshStats(false); toast('Вибір зроблено: <b>' + (f ? f.n : 'підсилення') + '</b>', 'big'); },
      tleave() { closeModal(); R.state = 'run'; },
      rans(d) {
        const rd = R.riddle; if (!rd) return; const ok = +d.i === rd.q.c; closeModal(); R.state = 'run'; R.riddle = null;
        if (ok) rewardRiddle(false); else { snd('hurt'); toast('Не вгадав. Мудрець усміхається: «Колись здогадаєшся».', 'dim'); }
      },
      rest(d) {
        const i = +d.i; closeModal(); R.state = 'run';
        if (i === 0) choosePerk('whet', false); else if (i === 1) choosePerk('meal', false);
        else { const g = addGold((35 + 14 * R.dn) * rnd(.9, 1.3)); addXp((20 + 6 * R.dn)); fx(R.hero.x, GY - 40, 'gold', '+' + g, '#ffd84a'); toast('Припаси знайдено: <b>+' + g + ' з.</b>', 'big'); }
      }
    });
  }
  return { gameMood: () => sgS || fbF ? 'battle' : race || hunt ? 'travel' : rA || fA ? 'fair' : '', craftT: { get a() { return rA; }, get f() { return fA; }, rn: rangeNew, rs: rangeStep, rl: rangeLoose, ro: rangeOver, fn: forgeNew, fs: forgeStep, fh: forgeHit, fo: forgeOver }, fistT: { get f() { return fbF; }, mk: fistNew, step: fistStep, act: fistAct, fin: finishFist, over: fistOver, R: FBR, set(f) { fbF = f; } }, siegeT: { get s() { return sgS; }, mk: siegeNew, step: siegeStep, fire: siegeFire, pick: siegePick, vol: siegeVolley, oil: siegeOil, fin: finishSiege, hurt: siegeHurt, hud: siegeHud, U: SGU, set(s) { sgS = s; } }, raceT: { get r() { return race; }, mk: raceNew, step: raceStep, act: raceAct, fin: finishRace, set(r) { race = r; } }, compOf, compNews, triNote, huntT: { get h() { return hunt; }, step: huntStep, shoot: huntShoot, draw: huntDraw, go: doHunt, spawn: huntSpawn }, compMul, hint, mastLv, mastBonus, mastKill, typeOf, typeMul, TNAME, TDESC, enemyClass, ensure, cleanX, qEv, claimable, noteRun, offline, tick, funHtml, registerPerks, onRunStart, addEvents, startEvent, install, EVT, sceneFor, sceneMenu };
})();

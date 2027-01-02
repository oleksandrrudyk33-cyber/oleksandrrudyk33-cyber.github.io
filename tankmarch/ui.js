'use strict';
/* Штаб, вікна, бойова панель і керування. Склад штабу й тексти ті самі, що в 2D-версії. */
function shopItems(tab){
 const T=G.T,cr=G.credits;let h='';
 if(tab===0){
  h+=`<div class="sub">У строю ${G.allies.length}/${MAXA} · командирський танк: ${TANKS[T.kind].name}</div>`;
  for(const a of G.allies)h+=`<div class="it"><div><b>${a.def.n}</b><span>У строю, стан ${Math.round(a.hp/a.mhp*100)}%</span></div><i>✓</i></div>`;
  h+=`<div class="sub">Купити техніку</div>`;
  for(const k in UNITS){const u=UNITS[k],can=cr>=u.cost&&G.allies.length<MAXA;h+=`<div class="it"><div><b>${u.n}</b><span>${u.d}</span></div><button class="buy" data-unit="${k}" ${can?'':'disabled'}>${u.cost}</button></div>`;}
 }else if(tab===1){
  h+=`<div class="sub">Засоби ураження (одноразові заряди)</div>`;
  for(const k in ABIL){const u=ABIL[k],can=cr>=u.cost&&G.ab[k]<u.max;h+=`<div class="it"><div><b>${u.n} · є ${G.ab[k]}/${u.max}</b><span>${u.d}</span></div><button class="buy" data-abil="${k}" ${can?'':'disabled'}>${u.cost}</button></div>`;}
 }else if(tab===3){
  h+=`<div class="sub">Навички: по одній на 2 і 4 рівні</div>`;
  for(const c of T.crew){const S0=SKILLS[c.role],has=c.sk||[],n=picks(c);
   h+=`<div class="man"><b>${ROLE_UA[c.role]} «${c.cs}», рівень ${c.lvl}</b><span>${has.length?has.map(k=>S0[k][0]+': '+S0[k][1]).join('<br>'):n>0?'':`Навичка з’явиться на рівні ${SKAT[0]}`}${has.length&&!n&&has.length<2?`<br>Наступна на рівні ${SKAT[has.length]}`:''}</span>${n>0?`<div class="sk">${Object.keys(S0).filter(k=>!has.includes(k)).map(k=>`<button type="button" data-sk="${c.role}:${k}"><b>${S0[k][0]}</b><span>${S0[k][1]}</span></button>`).join('')}</div>`:''}</div>`;}
 }else{
  const ev=Object.keys(EVO).filter(k=>EVO[k].tier===TIER[T.kind]+1);
  if(ev.length){h+=`<div class="sub">Пересісти на іншу машину (екіпаж і покращення залишаються)</div>`;
   for(const k of ev){const K=TANKS[k],u=EVO[k];h+=`<div class="it"><div><b>${K.name}</b><span>${K.note} Броня лоб/борт ${K.armor.f}/${K.armor.s}, перезарядка ${K.reload} с.</span></div><button class="buy" data-evo="${k}" ${cr>=u.cost?'':'disabled'}>${u.cost}</button></div>`;}}
  {const P=Object.keys(G.pk);if(P.length)h+=`<div class="sub">Трофеї: ${P.map(k=>TRO[k][0]+(G.pk[k]>1?' ×'+G.pk[k]:'')).join(', ')}</div>`;}
  h+=`<div class="sub">Покращення танка</div>`;
  for(const k in UPG){const lv=G.up[k];if(lv>=UPG[k].max)continue;if(k==='blowout'&&(TANKS[T.kind].blowout))continue;h+=`<div class="it"><div><b>${UPG[k].n} · ${lv}→${lv+1}</b><span>${UPG[k].d(lv+1)}</span></div><button class="buy" data-up="${k}" ${cr>=upCost(k)?'':'disabled'}>${upCost(k)}</button></div>`;}
 }
 return h;
}
function shopBuy(b){
 if(b.dataset.sk){const[r,k]=b.dataset.sk.split(':'),c=crewOf(r);if(c&&picks(c)>0&&!(c.sk||[]).includes(k)){c.sk=[...(c.sk||[]),k];refit(G.T);}}
 else if(b.dataset.adv)advise();else shopBuy0(b);saveGame('shop',snapshot());
}
function shopBuy0(b){
 const T=G.T;
 if(b.dataset.unit){const k=b.dataset.unit,u=UNITS[k];if(G.credits>=u.cost&&addAlly(k)){G.credits-=u.cost;formUp();}}
 else if(b.dataset.abil){const k=b.dataset.abil,u=ABIL[k];if(G.credits>=u.cost&&G.ab[k]<u.max){G.credits-=u.cost;G.ab[k]++;}}
 else if(b.dataset.evo){const k=b.dataset.evo,u=EVO[k];if(G.credits>=u.cost&&TIER[T.kind]<u.tier){G.credits-=u.cost;evolve(k);}}
 else if(b.dataset.up){const k=b.dataset.up;if(G.up[k]<UPG[k].max&&G.credits>=upCost(k)){G.credits-=upCost(k);G.up[k]++;refit(T);}}
}
const mode = m => { document.body.className = (document.body.classList.contains('ready') ? 'ready ' : '') + m; $('hud').hidden = m !== ''; };
function showOv(h, m) { const o = $('ov'); o.innerHTML = `<div class="p">${h}</div>`; o.style.display = 'flex'; mode(m); }
function hideOv() { $('ov').style.display = 'none'; $('ov').innerHTML = ''; mode(''); }
const timeTxt = () => `${Math.floor(G.t / 60)} хв ${Math.floor(G.t % 60)} с`;
function showShop(first, reset) {
  const old = document.querySelector('#ov .list'), st = old && !reset ? old.scrollTop : 0, tab = G.tab || 0;
  const notes = G.restNotes && G.restNotes.length && !first ? `<p>${G.restNotes.join('<br>')}</p>` : '';
  const np = G.T.crew.reduce((a, c) => a + Math.max(0, picks(c)), 0), tabs = ['Колона', 'Удари', 'Танк', 'Екіпаж' + (np ? ` <i>${np}</i>` : '')].map((t, i) => `<button type="button" data-tab="${i}" class="${i === tab ? 'on' : ''}">${t}</button>`).join('');
  const H = G.hold, title = H ? `Оборона: хвиля ${H.next.w}` : G.day ? `Рейд дня: ${DAYS[G.day.m].n}` : G.replay ? 'Рейд: ' + LOCS[G.nextLoc].n : first ? (G.plus ? `Виток ${G.plus + 1}: збір колони` : 'Збір колони') : 'Штаб постачання';
  showOv(`<div class="hd"><h2>${title}</h2><button type="button" id="adv" class="alt" data-adv="1">Закупити за мене</button><button type="button" class="go" id="goon">${H ? 'До бою' : first || G.replay ? 'Вирушити' : 'Вперед: ' + LOCS[G.nextLoc].n.replace(' · МКАД', '')}</button></div><div class="stats"><span>Кредити: <b>${G.credits}</b></span><span>Знищено: <b>${G.kills}</b></span></div><div class="tasks">${H ? `<span>Іде: ${[...new Set(H.next.q)].map(k => WN[k]).join(', ')}${H.next.arty ? ', арта' : ''}</span><span>Блокпост: ${Math.round(G.post.hp / G.post.mhp * 100)}%</span>` : tasksHtml(G.nextLoc)}</div>${notes}${G.offer ? `<div class="tro"><u>Трофей на вибір</u>${G.offer.map(k => `<button type="button" data-tro="${k}"><b>${TRO[k][0]}</b><span>${TRO[k][1]}</span></button>`).join('')}</div>` : canBuyTro() ? `<button type="button" id="buyTro" ${G.credits >= troCost() ? '' : 'disabled'}>Ще один трофей на вибір <b>${troCost()} кр.</b></button>` : ''}<div class="tabs">${tabs}</div><div class="list">${shopItems(tab)}</div>`, 'shop');
  const lst = document.querySelector('#ov .list'); lst.scrollTop = st;
  document.querySelectorAll('#ov [data-tab]').forEach(b => b.onclick = () => { G.tab = +b.dataset.tab; showShop(first, true); });
  lst.onclick = e => { const b = e.target.closest('[data-unit],[data-abil],[data-evo],[data-up],[data-sk]'); if (!b || b.disabled) return; shopBuy(b); SFX.buy(); showShop(first, false); };
  document.querySelectorAll('#ov [data-tro]').forEach(b => b.onclick = () => { takeTrophy(b.dataset.tro); saveGame('shop', snapshot()); SFX.win(1); showShop(first, false); });
  if ($('buyTro')) $('buyTro').onclick = () => { if (buyTrophy()) { saveGame('shop', snapshot()); SFX.buy(); showShop(first, false); } };
  $('adv').onclick = () => { shopBuy($('adv')); SFX.buy(); showShop(first, false); };
  $('goon').onclick = () => { if (G.hold) { hideOv(); holdGo(); return; } if (!G.replay) { META.max = Math.max(META.max || 0, G.nextLoc); saveMeta(); } G.cp = snapshot(); saveGame('level'); hideOv(); G.state = 'play'; enterLoc(G.nextLoc); };
}
function gameOver(reason) {
  if (G.state === 'over') return; G.state = 'over'; saveMeta(); bigBoom(G.T.x, G.T.y, 70); SFX.lose();
  setTimeout(() => {
    if (G.hold) { const w = G.hold.w - 1, b = (META.hold || {}).best || 0; showOv(`<h2>${w ? `Вистояли ${w} ${w % 10 === 1 && w % 100 !== 11 ? 'хвилю' : w % 10 > 1 && w % 10 < 5 && (w % 100 < 10 || w % 100 > 20) ? 'хвилі' : 'хвиль'}` : 'Рубіж втрачено'}</h2><p>${reason}. ${w && w >= b ? 'Це ваш найкращий результат.' : b ? `Рекорд: ${b}.` : ''}</p><div class="stats"><span>Знищено: <b>${G.kills}</b></span><span>Час: <b>${timeTxt()}</b></span></div>${medalLine()}<div class="row"><button type="button" class="go" id="again">Ще раз</button><button type="button" class="alt" id="toMap">До локацій</button></div>`, 'end'); $('again').onclick = startHold; $('toMap').onclick = showLocs; return; }
    const L = LOCS[G.loc]; showOv(`<h2>Танк втрачено</h2><p>${reason}.</p><div class="stats"><span>Дійшли до: <b>${L.n}</b></span><span>Знищено: <b>${G.kills}</b></span><span>Час: <b>${timeTxt()}</b></span></div><p>Контрольна точка: початок локації «${LOCS[G.cp ? G.cp.loc : G.loc].n}». Техніка, екіпаж, кредити й заряди повернуться такими, якими були на старті рівня.</p><div class="row"><button type="button" class="go" id="retry">Перезапустити рівень</button><button type="button" id="hq">Назад у штаб</button><button type="button" class="alt" id="again">${G.replay ? 'До локацій' : 'Нова гра'}</button></div>`, 'end');
    $('retry').onclick = restartLevel; $('hq').onclick = backToShop; $('again').onclick = G.replay ? showLocs : () => { hideOv(); startRun(); };
  }, 1900);
}
const ST = v => `<svg viewBox="0 0 24 24" class="${v ? 'y' : ''}"><path d="M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.400l-5.900 3.300 1.300-6.600L2.500 9.500l6.600-.8z"/></svg>`;
const tasksHtml = L => { const a = META.s[L] || [0, 0, 0]; return TASKS[L].map((q, i) => `<span>${ST(a[i + 1])}${q.t}</span>`).join(''); };
/* підсумок локації: зірки по черзі, час, премія */
const medalSvg = (k, on) => `<svg viewBox="0 0 48 56" class="md${on ? ' on' : ''}"><path class="r1" d="M10 0h14v20H16z"/><path class="r2" d="M24 0h14l-6 20h-8z"/><circle cx="24" cy="35" r="19"/><circle class="in" cx="24" cy="35" r="15.500"/><path class="ic" transform="translate(11.500 22.500) scale(1.040)" d="${MIC[k]}"/></svg>`;
const MIC = {sos:'M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500C21 12 19 15 12 20z',train:'M5 4h14v11H5zM8 7h8v4H8zM7 19l2-4M17 19l-2-4',hold:'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z',first:'M7 20V4l11 4-11 4',moscow:'M5 20V11l3-4 3 4v-5l2-3 2 3v5l2-2 2 2v9z',stars:'M12 4l2.300 5 5.400.600-4 3.700 1.100 5.400-4.800-2.700-4.800 2.700 1.100-5.400-4-3.700 5.400-.600z',drone:'M5 7h5M14 7h5M7.500 7l3 4h3l3-4M10.500 11v4h3v-4M8 19l2.500-4M16 19l-2.500-4',tank:'M4 15h16l-2 4H6zM7 15v-4h7v4M14 12h7',heli:'M4 6h15M11.500 6v3M6 9h8a4 4 0 014 5H10zM6 9L3 7M8 18h10',truck:'M3 8h10v8H3zM13 11h4l3 3v2h-7M6.500 18.500a1.500 1.500 0 100-.100M16.500 18.500a1.500 1.500 0 100-.100',depot:'M12 3l1.500 5L18 5l-2 4.500 5 1.500-5 1.500 2 4.500-4.500-3L12 20l-1.500-6L6 17l2-4.500L3 11l5-1.500L6 5l4.500 3z',keep:'M4 11l8-7 8 7M6 10v10h12V10M9.500 15l2 2 3.500-4',crew:'M12 4a3.500 3.500 0 110 7 3.500 3.500 0 010-7M5 20c0-5 3-7 7-7s7 2 7 7z',lap:'M19 12a7 7 0 11-2.500-5.400M17 3v4h-4',day:'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M9 15l2 2 4-4'};
const medalLine = () => newMedals().map(m => `<div class="newmd">${medalSvg(m[0], 1)}<span>Нова медаль: <b>${m[1]}</b></span></div>`).join('');
function showMedals() {
  newMedals(); const M = META.md || {}, n = MEDALS.filter(m => M[m[0]]).length;
  showOv(`<div class="hd"><h2>Медалі й фарба танка</h2><span class="sum"><b>${n}</b> з ${MEDALS.length}</span><button type="button" class="alt" id="back">Назад</button></div><div class="pnt">${PAINT.map((q, i) => { const ok = n >= q[1], hx = c => '#' + c.toString(16).padStart(6, '0'); return `<button type="button" data-p="${i}" class="${(META.pt || 0) === i ? 'on' : ''}" ${ok ? '' : 'disabled'}><i style="background:radial-gradient(circle at 25% 35%,${hx(q[3])} 0 24%,transparent 25%),radial-gradient(circle at 72% 68%,${hx(q[4])} 0 27%,transparent 28%),${hx(q[2])}"></i>${q[0]}${ok ? '' : `<small>${q[1]} мед.</small>`}</button>`; }).join('')}</div><div class="mds">${MEDALS.map(m => { const on = M[m[0]], v = Math.min(m[4], m[3]()); return `<div class="${on ? 'on' : ''}">${medalSvg(m[0], on)}<b>${m[1]}</b><span>${m[2]}${!on && m[4] > 1 ? `: ${v}\u00a0з\u00a0${m[4]}` : ''}</span></div>`; }).join('')}</div>`, 'pickl');
  $('back').onclick = showLocs; document.querySelectorAll('.pnt button').forEach(b => b.onclick = () => { META.pt = +b.dataset.p; saveMeta(); SFX.buy(); showMedals(); });
}
/* підсумок рейду дня: з чого склалися очки */
function showDay(w) {
  const d = w.day, D = DAYS[G.day.m], day = G.day; SFX.win(w.got.filter(Boolean).length);
  showOv(`<h2>${d.sum} очок</h2><p>${d.rec ? 'Новий рекорд дня!' : d.best > d.sum ? `Найкраще сьогодні: ${d.best}.` : ''} ${d.row > 1 ? `Рейд дня ${d.row} дні поспіль.`.replace(/(\d+) дні/, (_, n) => n + (n % 10 === 1 && n % 100 !== 11 ? ' день' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? ' дні' : ' днів')) : 'Завтра буде інша локація й інша умова.'}</p><dl class="pts">${d.q.map(q => `<dt>${q[0]}</dt><dd>${q[1]}</dd>`).join('')}</dl>${medalLine()}<div class="row"><button type="button" class="go" id="again">Побити рекорд</button><button type="button" class="alt" id="toMap">До локацій</button></div>`, 'end res');
  $('again').onclick = () => startRaid(day.L, day); $('toMap').onclick = showLocs;
}
function showResult(w) { if (w.day) return showDay(w); SFX.win(w.got.filter(Boolean).length);
  const q = ['Лінію прорвано', ...TASKS[w.L].map(t => t.t)], last = w.L === NLOC - 1;
  showOv(`<h2>${last && !G.replay ? 'Москву взято!' : LOCS[w.L].n + ': прорив!'}</h2><div class="big3">${w.got.map((v, i) => `<div style="--i:${i}" class="${v ? 'got' : ''}">${ST(v)}<span>${q[i]}</span></div>`).join('')}</div><div class="stats"><span>Час: <b>${Math.floor(w.t / 60)}:${String(Math.floor(w.t % 60)).padStart(2, '0')}</b>${w.rec ? ' рекорд' : ''}</span><span>Знищено: <b>${w.kills}</b></span><span>Втрати: <b>${w.lost}</b></span>${w.bonus ? `<span>Премія: <b>+${w.bonus}</b></span>` : ''}</div>${medalLine()}<div class="row">${G.replay ? '<button type="button" class="go" id="toMap">До локацій</button><button type="button" class="alt" id="again">Ще раз</button>' : last ? `<button type="button" class="go" id="plus">Виток ${G.plus + 2}: вороги сильніші</button><button type="button" class="alt" id="toMap">До локацій</button>` : '<button type="button" class="go" id="next">У штаб</button>'}</div>`, last ? 'end won' : 'end res');
  if ($('next')) $('next').onclick = () => showShop(false, true); if ($('toMap')) $('toMap').onclick = showLocs; if ($('again')) $('again').onclick = () => startRaid(w.L); if ($('plus')) $('plus').onclick = nextPlus;
}
function victory() { if (G.state !== 'play') return; const w = finishLoc(); G.state = 'won'; if (!G.replay) { META.wins = (META.wins || 0) + 1; saveMeta(); repairAll(); makeOffer(); const sn = plusSnap(); G.cp = null; G.shopSnap = sn; saveGame('shop', sn); } showResult(w); }
const plusSnap = () => Object.assign(snapshot(), { loc: 0, x: 0, y: 0, plus: G.plus + 1 });
/* новий виток: техніка, екіпаж і кредити лишаються, вороги міцніші */
function nextPlus() { restoreSnap(G.shopSnap); G.state = 'rest'; G.tab = 0; showShop(true, true); }
/* вибір локації */
function showLocs() {
  newMedals(); const m = maxLoc(), day = dayOf(), DD = META.day || {}; newGame('title'); G.replay = true;
  showOv(`<div class="hd"><h2>Локації</h2><span class="sum">${ST(1)}<b>${allStars()}</b> з ${NLOC * 3}</span><button type="button" class="alt" id="back">Назад</button></div><div class="modes"><button type="button" id="dayB"><b>Рейд дня</b><span>${LOCS[day.L].n.replace(' · МКАД', '')}, «${DAYS[day.m].n}». ${DD.k === day.k ? `Сьогодні ${DD.best} очок` : DAYS[day.m].t}</span></button><button type="button" id="holdB"><b>Оборона</b><span>${META.hold && META.hold.best ? `Тримайте блокпост. Рекорд: хвиля ${META.hold.best}` : 'Тримайте блокпост проти хвиль без кінця'}</span></button></div><div class="locs">${LOCS.map((q, i) => { const open = i <= m, a = META.s[i] || [0, 0, 0], b = META.best[i]; return `<button type="button" data-l="${i}" ${open ? '' : 'disabled'} style="--c:${LC[i]}"><b>${q.n.replace(' · МКАД', '')}</b><u>${a.map(ST).join('')}</u><span>${open ? TASKS[i].map(t => t.t).join('<br>') + (b ? `<br>Рекорд ${Math.floor(b / 60)}:${String(Math.floor(b % 60)).padStart(2, '0')}` : '') : 'Дійдіть сюди в кампанії'}</span></button>`; }).join('')}<button type="button" id="mdl"><b>Медалі</b><em>${Object.keys(META.md || {}).length} з ${MEDALS.length}</em><span>За них відкривається фарба для танка</span></button></div>`, 'pickl');
  $('back').onclick = () => { newGame('title'); showTitle(); }; $('holdB').onclick = () => { snd.init(); startHold(); }; $('mdl').onclick = showMedals; $('dayB').onclick = () => { snd.init(); startRaid(day.L, day); }; document.querySelectorAll('.locs [data-l]').forEach(b => b.onclick = () => { snd.init(); startRaid(+b.dataset.l); });
}
const LC = ['#8a7a3c', '#8f9a4a', '#4f6470', '#8f8a52', '#9a4f34', '#6f86a3', '#33406e'];
function showTitle() {
  const sv = loadSave(), sn = sv ? (sv.phase === 'shop' ? (sv.cur || sv.shopSnap) : sv.cp) : null, can = sv && sn;
  showOv(`<h1>Танковий марш</h1><p>Сім ліній оборони від Вовчанська до Москви. Ведіть колону й бережіть екіпаж. Кулемет і гармата стріляють самі, за вами маневр, дим і закупівлі у штабі.</p><div class="row">${can ? `<button type="button" class="go" id="cont">Продовжити: ${sn.credits} кр.</button><button type="button" class="alt" id="go">Нова гра</button>` : '<button type="button" class="go" id="go">Вперед на Москву</button>'}${maxLoc() > 0 || sv ? `<button type="button" class="alt" id="locs">Локації, рейд, оборона: ${allStars()}/${NLOC * 3} зірок</button>` : ''}</div><p class="keys"><span class="tch">Лівий палець веде танк, дотик праворуч б’є гарматою в це місце. Дим зриває наведення ракет.</span><span class="kbd"><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> ведуть танк, миша цілить, ліва кнопка стріляє вручну, <kbd>Q</kbd> пускає дим, <kbd>C</kbd> відкриває приціл, <kbd>G</kbd> показує мапу, <kbd>P</kbd> ставить паузу.</span></p><p id="turn">Зручніше грати, коли телефон лежить горизонтально.</p>`, 'title');
  const start = f => () => { snd.init(); if (touchMode) goFull(true); hideOv(); f(); };
  if (can) $('cont').onclick = start(() => continueRun(sv)); $('go').onclick = start(() => startRun()); if (sv) { META.max = Math.max(META.max || 0, (sv.cp || sv.shopSnap).loc || 0); } if ($('locs')) $('locs').onclick = () => { snd.init(); showLocs(); };
}

/* ---------- бойова панель ---------- */
const memo = {}, once = (k, v, f) => { if (memo[k] !== v) { memo[k] = v; f(v); } };
const CREW_BAD = { commander: 'Командир', gunner: 'Навідник', driver: 'Механік-водій', loader: 'Заряджаючий' }, MODN = { engine: 'Двигун', fuel: 'Паливний бак', ammo: 'Боєкомплект', gun: 'Гармата', auto: 'Автомат заряджання' };
/* підказки першого бою: кожна показується, доки гравець не зробить це раз */
let hintK = '', hintT = 0;
const HINTS = [
  ['go', () => G.loc === 0, () => G.T.y < -150, ['Лівий палець на екран і вперед: танк поїде', 'W або стрілка вгору: танк поїде']],
  ['lock', () => G.enemies.some(e => e.type === 'atgm' && e.state === 1 && !e.dead), () => G.smokes.length, ['Ракета наводиться! Тисніть «Дим»', 'Ракета наводиться! Тисніть Q, це дим']],
  ['mine', () => G.mines.some(m => G.T.y - m.y < 420 && m.y < G.T.y), () => hintT > 5, ['Темні диски на дорозі це міни. Об’їдьте їх']],
  ['fire', () => G.T.y < -260, () => input.fire, ['Торкніться праворуч: гармата вистрілить саме туди', 'Ліва кнопка миші: гармата вистрілить у це місце']],
  ['scope', () => G.loc < 2 && scope.cd <= 0 && G.enemies.some(e => (e.type === 'tank' || e.type === 'bunker') && !e.dead && dist(e.x, e.y, G.T.x, G.T.y) < 800), () => scope.on, ['Кнопка «Приціл» сповільнює час: влучайте точніше й сильніше', 'C відкриває приціл: час сповільнюється, постріли сильніші']],
  ['crate', () => G.crates.length, () => hintT > 5, ['Випав ящик. Наїдьте на нього: там снаряди, пальне або ремонт']],
  ['line', () => G.lineBuilt && !G.lineBroken, () => hintT > 7, ['Лінія оборони. Знищіть усі позначені укріплення']]
];
function hints(dt) {
  const H1 = META.h || (META.h = {}), q = G.state === 'play' && !big && !mapOn && HINTS.find(h => !H1[h[0]] && h[1]()), k = q ? q[0] : ''; if (k !== hintK) { hintK = k; hintT = 0; if (k) $('hint').textContent = q[3][touchMode ? 0 : q[3].length - 1]; $('hint').classList.toggle('on', !!k); }
  if (q) { hintT += dt; if (q[2]() || hintT > 14) { H1[k] = 1; saveMeta(); } }
}
let panelT = 0, lastMsg = null, msgT = 0, hitN = null;
function note() {
  const T = G.T; if (G.enemies.some(e => e.type === 'atgm' && e.state === 1 && !e.dead)) return ['Ракета! Став дим', 'bad']; if (T.fire > 0) return ['Пожежа!', 'bad'];
  const d = T.crew.find(c => !c.alive); if (T.fuel <= 0) return ['Немає палива', 'bad']; if (T.mod.gun.hp <= 0) return ['Гармату розбито', 'bad']; if (d) return [CREW_BAD[d.role] + ' вибув', 'bad'];
  let lo = null; for (const k in T.mod) if (T.mod[k].hp < 70 && (!lo || T.mod[k].hp < T.mod[lo].hp)) lo = k; if (lo) return [`${MODN[lo]} ${Math.round(T.mod[lo].hp)}%`, T.mod[lo].hp < 35 ? 'bad' : 'mid'];
  const h = T.crew.find(c => c.hp < 60); if (h) return [CREW_BAD[h.role] + (h.hp < 50 ? ': поранення' : ` ${Math.round(h.hp)}%`), 'mid']; return ['Танк справний', ''];
}
function panel(dt) {
  hints(dt);
  if (G.state !== 'play' && G.state !== 'over') return; const T = G.T;
  // банер і радіо щокадру, решта п'ять разів на секунду
  const b = G.banner, bn = $('banner'); if (b) { const k = b.t / 2.2; once('bt', b.txt + b.col, () => { bn.textContent = b.txt; bn.style.color = b.col; bn.style.marginTop = $('bossB').hidden ? '' : '26px'; }); bn.style.opacity = k < .08 ? k / .08 : k > .72 ? Math.max(0, (1 - k) / .28) : 1; bn.style.transform = `scale(${1 + .22 * Math.max(0, 1 - k / .08)})`; } else once('bt', '', () => bn.style.opacity = 0);
  const m = G.msgs[0], rd = $('radio'); if (m && m !== lastMsg && (m.cls === 'w' || msgT < 1.3 || lastMsg === null)) { lastMsg = m; msgT = 3; rd.innerHTML = `<b>${m.who}:</b> ${m.txt}`; rd.className = 'on ' + (m.cls === 'w' ? 'w' : ''); } else if (msgT > 0 && (msgT -= dt) <= 0) rd.className = '';
  const pen = T.fl.filter(f => f.res === 'pen').at(-1); if (pen && pen !== hitN) { hitN = pen; for (const [id, c] of [['hurt', 'on'], ['cutBox', 'hit']]) { const e = $(id); e.classList.remove(c); void e.offsetWidth; e.classList.add(c); } setTimeout(() => $('cutBox').classList.remove('hit'), 350); try { navigator.vibrate && navigator.vibrate(50); } catch (e) { } }
  if ((panelT -= dt) > 0) return; panelT = .2;
  const HD = G.hold, p = HD ? clamp(1 - HD.left / Math.max(1, HD.tot), 0, 1) : clamp((-T.y - G.loc * LEN) / LEN, 0, 1), left = Math.max(0, Math.round(((G.loc + 1) * LEN - 660 + T.y) * K)), done = G.objTotal - G.objLeft;
  once('gt', HD ? `Хвиля ${HD.w}` : LOCS[G.loc].n, v => $('goalTop').textContent = v); once('way', Math.round(p * 200), v => $('way').firstChild.style.transform = `scaleX(${v / 200})`);
  const TR0 = G.train && G.train.on && !G.train.done ? G.train.cars.filter(e => !e.dead && e.sub !== 'loco').length : 0; once('gx', `${TR0}|${HD ? HD.left + '|' + Math.round(G.post.hp / G.post.mhp * 100) : ''}|${G.credits}|${G.lineBroken}|${G.lineBuilt}|${done}|${left}`, () => $('goalTxt').innerHTML = (HD ? `Ворогів: <b>${HD.left}</b> · Блокпост <b>${Math.max(0, Math.round(G.post.hp / G.post.mhp * 100))}%</b>` : TR0 ? `Бронепоїзд: вагонів із гарматами <b>${TR0}</b>` : G.lineBroken ? 'Лінію прорвано, вперед' : G.lineBuilt ? `Опорні пункти: <b>${done} з ${G.objTotal}</b>` : `До лінії оборони <b>${left} м</b>`) + ` · Кредити <b>${G.credits}</b>`);
  once('gA', T.ammo[0], v => $('gA').lastChild.textContent = v); once('gH', T.ammo[1], v => $('gH').lastChild.textContent = v); once('gF', Math.round(T.fuel), v => $('gF').lastChild.textContent = v); $('gA').className = (T.shell === 0 ? 'on ' : '') + (T.ammo[0] < 4 ? 'low' : ''); $('gH').className = (T.shell === 1 ? 'on ' : '') + (T.ammo[1] < 4 ? 'low' : ''); $('gF').className = T.fuel < 20 ? 'low' : '';
  const lock = G.enemies.some(e => e.type === 'atgm' && e.state === 1 && !e.dead) || G.proj.some(q => q.k === 'atgm' && !q.blind);
  once('bs', T.smoke, v => $('bSmoke').querySelector('b').textContent = v); $('bSmoke').className = 'main' + (lock && T.smoke > 0 ? ' alarm' : T.smoke <= 0 ? ' off' : ''); once('bsh', T.shell, v => $('bShell').querySelector('span').textContent = v ? 'ОФ' : 'БПС'); once('ba', autoGun, v => { $('bAuto').querySelector('span').textContent = v ? 'Авто' : 'Вручну'; });
  once('bm', G.ab.mlrs, v => { $('bMlrs').querySelector('b').textContent = v; $('bMlrs').classList.toggle('off', !v); $('bMlrs').hidden = false; }); once('bf', G.ab.fpv, v => { $('bFpv').querySelector('b').textContent = v; $('bFpv').classList.toggle('off', !v); });
  const sq = scope.on ? 'так' : scope.cd > 0 ? Math.ceil(scope.cd) + ' с' : ''; once('bsc', sq, () => { $('bScope').querySelector('b').textContent = scope.on ? '' : sq; $('bScope').className = scope.on ? 'main' : sq ? 'off' : ''; });
  const bs = G.enemies.find(e => e.type === 'boss' && !e.dead && !e.sleep); once('boss', bs ? Math.ceil(bs.hp / bs.mhp * 100) + '|' + (bs.phase || 1) : '', () => { $('bossB').hidden = !bs; if (bs) { $('bossB').querySelector('u').style.setProperty('--k', bs.hp / bs.mhp); $('bossB').className = bs.phase === 3 ? 'mad' : ''; } });
  const [t, c] = note(); once('nt', t + c, () => { $('cutNote').textContent = t; $('cutNote').className = c; });
  once('cr', T.crew.map(q => [q.cs, q.lvl, Math.round(q.hp), q.alive]).join(), () => $('side').innerHTML = T.crew.map(q => `<div class="cr ${!q.alive ? 'dead' : q.hp < 50 ? 'hurt' : ''}"><span>${ROLE_UA[q.role]} <b>${q.cs}</b></span><i>рівень ${q.lvl}</i><u style="--k:${q.hp / 100}"></u></div>`).join(''));
  once('al', G.allies.map(a => a.type + Math.round(a.hp / a.mhp * 20)).join(), () => $('col').innerHTML = G.allies.map(a => { const k = a.hp / a.mhp; return `<span class="${k < .25 ? 'low' : k < .5 ? 'mid' : ''}" style="--k:${k}">${a.def.short}</span>`; }).join(''));
}
/* великий розріз: гра стоїть, підписи тримаються модулів */
let big = false;
function setBig(v) {
  if (v && (G.state !== 'play' || mapOn)) return; big = v; paused = v; document.body.classList.toggle('big', v); if (!v) return; const T = G.T, S = G.S, Kd = TANKS[T.kind];
  const mm = (k, n, e) => `<dt>${n}</dt><dd>${Math.round(S.arm[k])} мм${e ? `, ДЗ ×${e}` : ''}</dd>`;
  $('cutInfo').innerHTML = `<h2>${Kd.name}</h2><p>${Kd.note}</p><dl>${mm('f', 'Лоб', T.era.f)}${mm('s', 'Борт', T.era.s)}${mm('r', 'Корма')}${mm('t', 'Дах')}</dl><dl>${T.crew.map(c => `<dt>${ROLE_UA[c.role]} «${c.cs}»</dt><dd>${c.alive ? 'рівень ' + c.lvl : 'вибув'}</dd>`).join('')}</dl><button type="button" class="go" id="back">Далі в бій</button>`;
  $('back').onclick = () => setBig(false);
  // підписи в два ряди, від кожного лінія до модуля
  const row = (ks, y) => ks.filter(([k]) => T.mod[k] || crewOf(k)).map(([k, n], i, a) => { const c = crewOf(k), hp = c ? (c.alive ? c.hp : 0) : T.mod[k].hp; return `<i data-k="${k}" data-x="${(i + .5) / a.length}" data-y="${y}" class="${hp > 66 ? '' : hp > 33 ? 'mid' : 'bad'}">${n}${hp > 99 ? '' : ' ' + Math.round(hp) + '%'}</i>`; }).join('');
  $('cutTags').innerHTML = '<svg></svg>' + row([['auto', 'Автомат'], ['loader', 'Заряджаючий'], ['commander', 'Командир'], ['gunner', 'Навідник'], ['gun', 'Гармата']], .075) + row([['engine', 'Двигун'], ['fuel', 'Бак'], ['ammo', 'Снаряди'], ['driver', 'Механік']], .925);
}
function placeTags() {
  if (!big) return; const b = $('cutBox').getBoundingClientRect(), w = b.width - 4, h = b.height - 4, sv = $('cutTags').firstChild; let d = '';
  for (const e of $('cutTags').querySelectorAll('i')) { const p = cut.pos(e.dataset.k).project(cut.cam2), x = e.dataset.x * w, y = e.dataset.y * h; e.style.left = x + 'px'; e.style.top = y + 'px'; d += `M${x.toFixed(1)} ${(y + (y < h / 2 ? 11 : -11)).toFixed(1)}L${((p.x + 1) / 2 * w).toFixed(1)} ${((1 - p.y) / 2 * h).toFixed(1)}`; }
  sv.setAttribute('viewBox', `0 0 ${w} ${h}`); sv.innerHTML = `<path d="${d}"/>`;
}

/* ---------- керування ---------- */
const KEYS = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right' };
function togglePause(v) { if (G.state !== 'play') return; if (big) { setBig(false); return; } if (mapOn) { setMap(false); return; } paused = v === undefined ? !paused : v; $('stop').hidden = !paused; if (paused) { $('fpsT').textContent = fpsText(); $('stopT').innerHTML = G.hold ? `<span>Хвиля ${G.hold.w}, рекорд ${(META.hold || {}).best || 0}</span>` : TASKS[G.loc].map(q => { const o = q.ok(G.run); return `<span>${ST(o)}${q.t}${o === false ? ': не вийшло' : q.n && o === null ? ` (${q.n(G.run)})` : ''}</span>`; }).join(''); input.fire = false; joyRaw.on = false; } }
addEventListener('keydown', e => {
  const on = e.target && e.target.tagName === 'BUTTON'; if (KEYS[e.code]) { input[KEYS[e.code]] = 1; if (G.state === 'play') e.preventDefault(); return; } if (e.repeat) return;
  if (e.code === 'Space') { if (on && G.state !== 'play') return; input.fire = true; e.preventDefault(); } else if (e.code === 'KeyQ') smoke(); else if (e.code === 'Digit1') G.T.shell = 0; else if (e.code === 'Digit2') G.T.shell = 1; else if (e.code === 'KeyE') G.T.shell = 1 - G.T.shell; else if (e.code === 'KeyP' || e.code === 'Escape') togglePause(); else if (e.code === 'KeyM') $('mute').onclick(); else if (e.code === 'KeyT') autoGun = !autoGun; else if (e.code === 'KeyC') setScope(!scope.on); else if (e.code === 'KeyF') launchMlrs(); else if (e.code === 'KeyV') launchFpv(); else if (e.code === 'KeyR') setBig(!big); else if (e.code === 'KeyG') setMap(!mapOn);
});
addEventListener('keyup', e => { if (KEYS[e.code]) input[KEYS[e.code]] = 0; if (e.code === 'Space') input.fire = false; });
let joyId = null, aimId = null;
canvas.addEventListener('pointerdown', e => {
  snd.init(); if (e.pointerType === 'touch') touchMode = true; if (G.state !== 'play' || paused) return; const x = e.clientX, y = e.clientY;
  if (e.pointerType === 'touch') { if (x < W * .45 && joyId === null) { joyId = e.pointerId; Object.assign(joyRaw, { on: true, ox: clamp(x, 60, W), oy: clamp(y, 60, Hh - 60), x, y }); } else if (aimId === null) { aimId = e.pointerId; if (scope.on) { scope.x = x; scope.y = y; scope.mv = 0; scope.at = performance.now(); } else { Object.assign(mouse, { x, y, seen: true }); input.fire = true; } } }
  else { Object.assign(mouse, { x, y, seen: true }); if (e.button === 0) input.fire = true; else if (e.button === 2) smoke(); }
  try { canvas.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault();
});
canvas.addEventListener('pointermove', e => { const x = e.clientX, y = e.clientY; if (e.pointerType === 'touch') { if (e.pointerId === joyId) { joyRaw.x = x; joyRaw.y = y; const dx = x - joyRaw.ox, dy = y - joyRaw.oy, d = Math.hypot(dx, dy); if (d > 78) { joyRaw.ox += dx / d * (d - 78); joyRaw.oy += dy / d * (d - 78); } } else if (e.pointerId === aimId) { if (scope.on) { const dx = x - scope.x, dy = y - scope.y; scope.mv += Math.abs(dx) + Math.abs(dy); scope.x = x; scope.y = y; aimScope(dx, dy); } else { mouse.x = x; mouse.y = y; } } } else Object.assign(mouse, { x, y, seen: true }); });
const lift = e => { if (e.pointerId === joyId) { joyId = null; joyRaw.on = false; } else if (e.pointerId === aimId) { aimId = null; input.fire = false; } else if (e.pointerType !== 'touch') input.fire = false; };
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(n, lift);
document.addEventListener('contextmenu', e => e.preventDefault());
const tap = (id, f) => { const b = $(id); b.addEventListener('click', e => { snd.init(); f(); b.blur(); }); };
tap('bSmoke', smoke); tap('bScope', () => setScope(!scope.on)); { const b = $('bFire'), f = v => e => { e.preventDefault(); snd.init(); input.fire = v; }; b.addEventListener('pointerdown', f(true)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, f(false)); } tap('bShell', () => { G.T.shell = 1 - G.T.shell; panelT = 0; }); tap('bAuto', () => { autoGun = !autoGun; panelT = 0; say('Навідник', autoGun ? 'Гармата веде цілі сама.' : 'Гармата чекає на вашу команду.', 'y'); }); tap('bMlrs', launchMlrs); tap('bFpv', launchFpv); tap('bPause', () => togglePause()); tap('bFull', () => goFull());
$('toTitle').onclick = () => { togglePause(false); const r = G.replay; newGame('title'); r ? showLocs() : showTitle(); }; $('resume').onclick = () => togglePause(false); $('relvl').onclick = () => { togglePause(false); G.hold ? startHold() : restartLevel(); };
$('cutBox').onclick = () => { if (!big) setBig(true); }; $('cutBox').onkeydown = e => { if (e.code === 'Enter') setBig(!big); };
$('mini').onclick = () => setMap(true); $('mapBack').onclick = () => setMap(false);
const muteUi = () => $('mute').classList.toggle('off', snd.muted); $('mute').onclick = () => { snd.init(); snd.mute(!snd.muted); muteUi(); }; muteUi();
function goFull(force) { try { const d = document, el = d.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen; if (!d.fullscreenElement && f) { const r = f.call(el); if (r && r.then) r.then(() => { try { screen.orientation.lock('landscape').catch(() => { }); } catch (e) { } }).catch(() => { }); } else if (d.fullscreenElement && !force) d.exitFullscreen(); } catch (e) { } }
/* екран не гасне під час бою */
let wake = null; const awake = async () => { try { if (wake || document.hidden || !navigator.wakeLock) return; wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => wake = null); } catch (e) { wake = null; } };
/* геймпад: ліва паличка веде, права цілить (з пострілом), R2 вогонь, L2 або хрестик дим, квадрат снаряд, трикутник автовогонь, L1 і R1 удари, Options пауза; у вікнах хрестовина й хрестик */
const padV = new THREE.Vector3(), toScreen = (x, y) => { padV.set(X(x), H(X(x), X(y)) + 1.5, X(y)).project(eye); return { x: (padV.x + 1) / 2 * W, y: (1 - padV.y) / 2 * Hh }; };
Object.assign(pad, { was: [], on: false, mv: 0 });
function padTick() {
  let g = null; try { for (const p of navigator.getGamepads ? navigator.getGamepads() : []) if (p && p.connected && p.mapping === 'standard') { g = p; break; } } catch (e) { } if (!g) return;
  const b = g.buttons.map(x => x.pressed || x.value > .4), hit = i => b[i] && !pad.was[i], [lx, ly, rx, ry] = g.axes, ml = Math.hypot(lx, ly), mr = Math.hypot(rx, ry);
  if (G.state === 'play' && !paused && !big && !mapOn) {
    if (ml > .18) { Object.assign(joyRaw, { on: true, ox: W * .16, oy: Hh * .7, x: W * .16 + lx * 52, y: Hh * .7 + ly * 52 }); pad.on = true; } else if (pad.on) { joyRaw.on = false; pad.on = false; }
    if (hit(11) || hit(10)) { setScope(!scope.on); pad.sc = scope.on; } if (scope.on) { if (mr > .15) aimScope(rx * 9, ry * 5); } else if (mr > .3) { const c = toScreen(G.T.x, G.T.y); Object.assign(mouse, { x: clamp(c.x + rx * W * .36, 5, W - 5), y: clamp(c.y + ry * Hh * .55, 5, Hh - 5), seen: true }); }
    const f = b[7] || (mr > .85 && !scope.on); if (f !== pad.fire) { input.fire = f; pad.fire = f; }
    if (hit(6) || hit(0)) smoke(); if (hit(2)) { G.T.shell = 1 - G.T.shell; panelT = 0; } if (hit(3)) { autoGun = !autoGun; panelT = 0; } if (hit(4)) launchMlrs(); if (hit(5)) launchFpv(); if (hit(17) || hit(8)) setMap(true); if (hit(9)) togglePause();
  } else {
    if (pad.on) { joyRaw.on = false; pad.on = false; } pad.fire = false; if (hit(1) || hit(9)) { if (big) setBig(false); else if (mapOn) setMap(false); else if (paused) togglePause(false); else if ($('back')) $('back').click(); }
    const dir = b[13] || b[15] || ly > .6 || lx > .6 ? 1 : b[12] || b[14] || ly < -.6 || lx < -.6 ? -1 : 0, now = performance.now(), L = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled && (paused ? $('stop').contains(e) : $('ov').contains(e)));
    if (dir && L.length && (dir !== pad.dir || now > pad.mv)) { pad.mv = now + (dir !== pad.dir ? 380 : 130); let i = L.indexOf(document.activeElement); i = i < 0 ? 0 : (i + dir + L.length) % L.length; L[i].focus({ focusVisible: true }); L[i].scrollIntoView({ block: 'nearest' }); } pad.dir = dir;
    if (hit(0)) { const e = L.includes(document.activeElement) ? document.activeElement : L.find(x => x.classList.contains('go')) || L[0]; snd.init(); if (e) e.click(); }
  } pad.was = b;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.state === 'play' && !big && !mapOn) togglePause(true); snd.sleep(1); } else snd.sleep(0); });
addEventListener('blur', () => { input.up = input.down = input.left = input.right = 0; input.fire = false; });
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250)); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); $('fatal').hidden = false; });

/* ---------- запуск ---------- */
resize(); newGame('title'); showTitle(); frame3(.016); document.body.classList.add('ready');
let wakeT = 0, last = 0, prev = 0, acc = 0, nf = 0, warm = 90, qLoc = -1; const QKEY = 'tankmarch3d.q';
/* Підбір якості під пристрій. Щабель нижче, коли кадр довший за норму. Якщо кілька щаблів поспіль нічого не дали
   (телефон сам тримає 30 кадрів у режимі економії), якість повертається, бо причина не в малюванні. */
const tune = { base: 0, f0: 0, same: 0, off: false };
/* вибір гравця: сама (підлаштовується), гарна, легка */
const GKEY = 'tankmarch3d.gfx', GN3 = ['сама', 'гарна', 'легка']; let gfx = 0;
function setGfx(n, save) { gfx = n; if (n) { tune.off = true; setQ(n === 1 ? 0 : 4); } else { Object.assign(tune, { f0: 0, same: 0, off: false, base: qLvl }); warm = 30; } $('gfxB').textContent = 'Графіка: ' + GN3[n]; if (save) try { localStorage.setItem(GKEY, n); } catch (e) { } }
$('gfxB').onclick = () => { setGfx((gfx + 1) % 3, 1); frame3(0); $('fpsT').textContent = ''; fps.length = 0; };
const musT = () => $('musB').textContent = 'Музика: ' + (snd.music ? 'є' : 'немає'); $('musB').onclick = () => { snd.setMusic(!snd.music); musT(); }; musT();
const fps = []; // тривалість кадрів за останні секунди бою
function fpsText() { if (fps.length < 60) return ''; const s = fps.reduce((a, b) => a + b, 0); return `Плавність: ${Math.round(fps.length / s)} кадрів за секунду, найдовша затримка ${Math.round(Math.max(...fps) * 1000)} мс`; }
function tuneQ(f) {
  if (tune.off) return;
  if (tune.f0) { if (f > tune.f0 * .94) tune.same++; else { tune.same = 0; tune.base = qLvl; } tune.f0 = 0; }
  if (f <= (qLvl < 3 ? .0225 : .028)) return keepQ();
  if (tune.same >= 3 || qLvl === QL.length - 1) { if (tune.same >= 3) setQ(tune.base); tune.off = true; return keepQ(); }
  tune.f0 = f; setQ(qLvl + 1);
}
const keepQ = () => { try { localStorage.setItem(QKEY, qLvl); } catch (e) { } };
{ let q = null, g = 0; try { q = localStorage.getItem(QKEY); g = +localStorage.getItem(GKEY) || 0; } catch (e) { } setQ(q === null ? (touchMode ? 1 : 0) : Math.max(0, q - 1)); tune.base = qLvl; setGfx(clamp(g, 0, 2)); }
function loop(now) {
  requestAnimationFrame(loop); if (touchMode && now - prev < 10.5) return; prev = now; // на екранах 120 Гц вистачає 60 кадрів: менше гріється
  const raw = (now - last) / 1000; last = now; if (document.hidden) return; const idle = paused && !big; if (idle && $('stop').dataset.d) return; $('stop').dataset.d = idle ? '1' : '';
  const dt = clamp(raw, .001, .05); padTick(); if (G.state === 'play' && !paused) { if (!wake && now > wakeT) { wakeT = now + 5000; awake(); } } else if (wake) { wake.release().catch(() => { }); wake = null; } frame3(dt); panel(dt); placeTags(); mini.draw(dt);
  if (G.loc !== qLoc) { qLoc = G.loc; warm = 90; } // перші кадри локації не рахуються: йде завантаження
  if (raw < 1 && !paused && G.state === 'play' && warm < 60) { fps.push(raw); if (fps.length > 600) fps.shift(); }
  if (warm > 0) { warm--; acc = nf = 0; } else if (raw < .2 && !paused && G.state === 'play') { acc += raw; if (++nf >= 50) { const f = acc / nf; acc = nf = 0; tuneQ(f); } }
}
if (window.__manual) window.TANK = { setScope, aimScope, scope, padTick, showDay, showMedals, showLocs, get G() { return G; }, input, joyRaw, mouse, frame3, panel, placeTags, update, startRun, enterLoc, shopBuy, addAlly, formUp, restartLevel, ren, setBig, groundAt, hitPlayer, get paused() { return paused; }, set auto(v) { autoGun = v; } };
else requestAnimationFrame(n => { last = n; loop(n); });

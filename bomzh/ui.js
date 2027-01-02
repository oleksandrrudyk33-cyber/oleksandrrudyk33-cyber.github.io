'use strict';
/* Екрани, прогрес і хід рівня. Правила у core.js, числа у data.js, анімація поля у view.js. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=n=>Math.floor(Math.random()*n),sleep=ms=>new Promise(r=>setTimeout(r,ms/View.speed));
const KEY='bomzh_v2',OLD='bomzh_v1';
let S=fresh();
const G={B:null,L:0,raid:false,day:false,ch:0,cont:0,boosted:false,shown:{},active:false,idle:0,tut:null,earned:[0,0,0,0]};
const plural=(n,a,b,c)=>{const x=n%100,y=n%10;return x>10&&x<20?c:y===1?a:y>1&&y<5?b:c;};
function fmt(n){
  if(n<10)return String(Math.round(n*10)/10).replace('.',',');if(n<10000)return Math.floor(n).toLocaleString('uk-UA').replace(/\u00a0/g,' ');
  const u=[[1e12,'трлн'],[1e9,'млрд'],[1e6,'млн'],[1e3,'тис']];for(const[v,t]of u)if(n>=v){const x=n/v;return (x<10?Math.floor(x*100)/100:x<100?Math.floor(x*10)/10:Math.floor(x)).toString().replace('.',',')+' '+t;}
}
const uah=n=>'₴'+fmt(n);
function save(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function load(snap){
  let d=snap&&snap.v===2?snap:null,old=false;
  if(!d)try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){}
  if(!d||d.v!==2){d=null;try{const o=JSON.parse(localStorage.getItem(OLD));if(o&&typeof o.cash==='number'&&(o.wins>0||o.cash>0)){d=migrate(o);old=true;}}catch(e){}}
  if(d){const f=fresh();S=Object.assign(f,d);for(const k of['boost','stat','opt','look','till'])S[k]=Object.assign(fresh()[k],d[k]);
    for(const k of['cash','str','know','net','wins'])if(!isFinite(S[k])||S[k]===null||S[k]<0)S[k]=0;S.level=Math.max(1,Math.floor(+S.level)||1);
    const dt=Math.max(0,Math.min((Date.now()-(S.t||Date.now()))/1000,4*3600)),gain=incomeBase(S)*dt*.35;
    if(gain>=5&&dt>90){S.cash+=gain;setTimeout(()=>toast('Поки тебе не було, накрапало '+uah(gain)),900);}}
  return old;
}

/* ---------- вікна ---------- */
const tq=[];
function toast(m){tq.push(m);if(tq.length===1)nextToast();}   // по одному, щоб не закривали екран
function nextToast(){const t=document.createElement('div');t.className='toast';t.textContent=tq[0];document.body.appendChild(t);setTimeout(()=>{t.remove();tq.shift();if(tq.length)nextToast();},tq.length>2?1500:2600);}
function modal(o){
  const v=document.createElement('div');v.className='veil';
  v.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${o.top||''}${o.title?`<h2>${o.title}</h2>`:''}${o.html||''}${o.body?`<p>${o.body}</p>`:''}${o.chips?`<div class="chips">${o.chips}</div>`:''}<div class="mbtns"></div></div>`;
  const box=v.querySelector('.mbtns');let gone=false;
  (o.buttons||[{label:'Добре'}]).forEach(b=>{const el=document.createElement('button');el.className='btn '+(b.cls||'');el.innerHTML=b.label;el.disabled=!!b.off;
    el.onclick=()=>{if(gone)return;if(b.keep){b.fn();return;}gone=true;Snd.sfx('tap');v.remove();b.fn&&b.fn();};box.appendChild(el);});
  document.body.appendChild(v);if(o.ready)o.ready(v);return v;
}
const ask=o=>new Promise(r=>modal(Object.assign({},o,{buttons:o.buttons.map((b,i)=>Object.assign({},b,{fn:()=>{const x=b.fn?b.fn():0;r(b.v===undefined?i:b.v);}}))})));
const chip=(ic,t)=>`<span class="chip">${ico(ic)}${t}</span>`;
const talk=(who,name,text)=>`<div class="talk"><div class="pic">${WHO[who]}</div><div><h3>${name}</h3><p>${text}</p></div></div>`;
async function wipe(fn){const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');Snd.sfx('shuffle');await sleep(270);fn();await sleep(340);w.classList.remove('go');}

/* ---------- верхня плашка ---------- */
const HEROES={};
const heroKey=()=>tier(S)+':'+!!S.owned.partner+':'+[S.look.hat,S.look.eyes,S.look.coat].join();
const heroSvg=()=>{const k=heroKey();if(!HEROES[k])HEROES[k]=char(tier(S));return HEROES[k];};
let shownCash=0,topKey='';
function drawTop(){
  $('#top').innerHTML=`<button class="av" id="av" aria-label="Життя">${heroSvg()}</button><div><div class="rank">${TIERS[tier(S)]}</div><div class="cash"><span id="cash"></span><small id="inc"></small></div><div class="res">${['str','know','net'].map(k=>`<span title="${RES.find(r=>r.k===k).n}">${rico(k)}<i id="r-${k}" style="font-style:normal"></i></span>`).join('')}</div></div><button class="rnd" id="gear" aria-label="Налаштування"><svg viewBox="0 0 24 24"><path d="M4 7h9M18 7h2M4 17h2M11 17h9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="15.500" cy="7" r="2.800" fill="#ffc21a" stroke="currentColor" stroke-width="2.500"/><circle cx="8.500" cy="17" r="2.800" fill="#ffc21a" stroke="currentColor" stroke-width="2.500"/></svg></button>`;
  $('#gear').onclick=settings;$('#av').onclick=()=>go('life');topKey=heroKey();
}
function tickTop(){
  shownCash+=(S.cash-shownCash)*.35;if(Math.abs(S.cash-shownCash)<Math.max(1,S.cash*.002))shownCash=S.cash;
  if(topKey!==heroKey())drawTop();
  if(document.body.dataset.screen==='game'){const g=$('#gcash');const t=uah(shownCash);if(g._t!==t){g._t=t;g.innerHTML=ico(SPR.t0)+t;}return;}
  $('#cash').textContent=uah(shownCash);const b=incomeBase(S),i=$('#inc');i.textContent=b?'+'+fmt(income(S))+'/с':'';i.className=S.weakFor>0?'bad':'';$('.cash').classList.toggle('long',$('#cash').textContent.length+i.textContent.length>18);
  for(const k of['str','know','net'])$('#r-'+k).textContent=fmt(S[k]);
}

/* ---------- навігація ---------- */
const TABS=[['map','Шлях',`<svg viewBox="0 0 100 100"><path d="M50 94 Q18 58 18 38 A32 32 0 0 1 82 38 Q82 58 50 94Z" fill="#e8336d" ${st(7)}/><circle cx="50" cy="38" r="12" fill="#fff" ${st(5)}/></svg>`],
 ['quests','Справи',`<svg viewBox="0 0 100 100"><rect x="18" y="12" width="64" height="78" rx="8" fill="#fff6dd" ${st(7)}/><rect x="34" y="4" width="32" height="17" rx="6" fill="#ffc21a" ${st(5)}/><path d="M32 42 L40 50 L52 36 M32 68 L40 76 L52 62 M62 44 H70 M62 70 H70" fill="none" stroke="#0c7d70" stroke-width="7" stroke-linecap="round"/></svg>`],
 ['life','Життя',`<svg viewBox="0 0 100 100"><path d="M10 48 L50 12 L90 48 V90 H10Z" fill="#8fdcf5" ${st(7)}/><path d="M4 52 L50 10 L96 52" fill="none" ${st(9)}/><rect x="40" y="56" width="20" height="34" fill="#e8336d" ${st(5)}/></svg>`],
 ['ups','Команда',`<svg viewBox="0 0 100 100"><path d="M50 8 L88 48 H66 V90 H34 V48 H12Z" fill="#4cc36b" ${st(7)}/></svg>`],
 ['ach','Трофеї',`<svg viewBox="0 0 100 100"><path d="M26 12 H74 V40 Q74 62 50 64 Q26 62 26 40Z" fill="#ffc21a" ${st(7)}/><path d="M26 20 H10 Q10 44 28 46 M74 20 H90 Q90 44 72 46" fill="none" ${st(6)}/><path d="M50 64 V80 M30 90 H70" ${st(9)}/></svg>`]];
function drawNav(){
  const q=questBadge(),l=ITEMS.filter(i=>!S.owned[i.id]&&tierOpen(S,i.tier)&&afford(S,i.cost)).length+(newLooks().length?1:0),u=UPS.filter(x=>up(S,x.id)<x.max&&S.cash>=x.cost(up(S,x.id))).length,cur=document.body.dataset.screen;
  const html=TABS.map(([k,n,svg])=>{const d={quests:q,life:l,ups:u+(S.level>=RECMIN?recFree(S):0),ach:Math.min(9,albBadge())}[k]||0;return `<button data-go="${k}" aria-selected="${cur===k}">${ico(svg)}${n}${d?`<span class="dot">${d}</span>`:''}</button>`;}).join('');
  const el=$('#nav');if(el._h!==html){el._h=html;el.innerHTML=html;}
}
function go(k){if(document.body.dataset.screen==='game')return;document.body.dataset.screen=k;({map:drawMap,quests:drawQuests,life:drawLife,ups:drawUps,ach:drawAch})[k]();drawNav();if(k!=='map')$('#s-'+k).scrollTop=0;}

/* ---------- шлях ---------- */
const POS=[[24,775],[58,722],[82,652],[56,590],[24,540],[34,462],[68,412],[78,338],[42,286],[50,170]];
const nodeAt=L=>{const p=POS[(L-1)%PER];return{ch:Math.ceil(L/PER),x:p[0],y:p[1]};};
let mapKey='';const scUrl={};
/* краєвид малюємо один раз у canvas: так прокрутка й анімації не перемальовують SVG */
const sceneImg=ch=>scUrl[ch]||(scUrl[ch]=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(scenery(ch).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" height="860" '));}));
async function paint(c,ch,dim){const im=await sceneImg(ch);if(!im)return;const g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);if(dim){g.fillStyle='rgba(44,22,82,.68)';g.fillRect(0,0,c.width,c.height);}}
/* малюємо лише розділи поруч з екраном, і кожен один раз: готове полотно переходить у нову мапу */
const scnDone={};let scnIo=null;
function lazyScenes(){
  if(!scnIo&&window.IntersectionObserver)scnIo=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;scnIo.unobserve(e.target);const k=+e.target.dataset.sc;scnDone[k]=e.target;paint(e.target,k);}),{root:$('#s-map'),rootMargin:'420px 0px'});
  $$('.scn').forEach(c=>{const k=+c.dataset.sc;if(scnDone[k])c.replaceWith(scnDone[k]);else if(scnIo)scnIo.observe(c);else paint(c,k);});
}
function drawMap(){
  const cur=Math.min(S.level,LAST),key=S.level+':'+JSON.stringify(S.stars)+JSON.stringify(S.chest)+heroKey();
  skinNews();playbar();seasonUi();rushBtn();tripBtn();puzBtn();Snd.song=chapterOf(cur);if(key===mapKey)return;mapKey=key;
  let h='';
  for(let ch=1;ch<=NCH;ch++){
    const off=ch>chapterOf(cur);
    let pts='';POS.forEach(([x,y],i)=>{pts+=(i?'L':'M')+x*4+' '+y+' ';});
    h+=`<div class="chap ${off?'off':''}" data-ch="${ch}"><canvas class="scn" data-sc="${ch}" width="600" height="1290"></canvas><svg class="trail" viewBox="0 0 400 860" preserveAspectRatio="none"><path d="${pts}" fill="none" stroke="${INK}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="${pts}" fill="none" stroke="#fff3cf" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 20"/></svg>
      <div class="chaph"><b>${ch}. ${CHAPTERS[ch-1].n}</b><span>${CHAPTERS[ch-1].sub}</span>${ch>1&&!off?`<button data-comic="${ch}">Комікс</button>`:''}</div>`;
    for(let L=(ch-1)*PER+1;L<=ch*PER;L++){const p=nodeAt(L),b=isBoss(L),c=L===S.level?'cur':L<S.level?'done':'lock',s=S.stars[L]||0;
      h+=`<button class="node ${c} ${b?'boss':''}" data-lv="${L}" style="left:${p.x}%;top:${p.y}px" aria-label="Рівень ${L}">${b?bossFace(ch-1):L}</button>`;
      if(s)h+=`<div class="nst" style="left:${p.x}%;top:${p.y}px">${[1,2,3].map(i=>ico(i<=s?SPR.star:SPR.staroff)).join('')}</div>`;}
    if(!off){const i=chestReady(S,ch),got=CHESTS.filter((_,k)=>S.chest[ch+'-'+k]).length,n=chStars(S,ch);if(got<3)h+=`<button class="chest ${i>=0?'ready':''}" data-chest="${ch}" aria-label="Скриня розділу">${ico(CHEST)}<span>${ico(SPR.star)}<b>${n}/${CHESTS[i>=0?i:got]}</b></span></button>`;}
    h+='</div>';
  }
  $('#road').innerHTML=h;lazyScenes();const p=nodeAt(cur),me=document.createElement('div');me.className='me';me.id='me';me.innerHTML=`<i>${heroSvg()}</i>`;me.style.left=p.x+'%';me.style.top=p.y+'px';
  if(S.level<=LAST||true)$(`.chap[data-ch="${p.ch}"]`).appendChild(me);
  scrollMap(cur);
}
const CHEST=`<svg viewBox="0 0 100 90"><path d="M8 40 Q8 10 34 10 H66 Q92 10 92 40Z" fill="#c98544" ${st(6)}/><rect x="8" y="38" width="84" height="44" rx="5" fill="#a8652c" ${st(6)}/><path d="M26 12 V80 M74 12 V80" stroke="#ffc21a" stroke-width="8"/><rect x="40" y="30" width="20" height="24" rx="4" fill="#ffc21a" ${st(5)}/><circle cx="50" cy="42" r="3.500" fill="${INK}"/></svg>`;
const bossFace=i=>{const b=BOSSES[i];return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${b.bg}"/>${person(50,186,1.35,b.o)}</svg>`;};
function scrollMap(L,smooth){const n=$(`.node[data-lv="${L}"]`),s=$('#s-map');if(!n)return;const y=n.parentElement.offsetTop+nodeAt(L).y-s.clientHeight*.55;s.scrollTo({top:y,behavior:smooth?'smooth':'auto'});}
function playbar(){const el=$('#playbar');const t=S.level>LAST?'Грати вільний рівень '+S.level:isBoss(S.level)?'До бою: бос!':'Грати рівень '+S.level;const on=S.level>=DAYMIN&&S.daily&&S.daily.lv;el.innerHTML=`<button class="btn" id="play">${t}</button>`+(on?`<button class="btn dayb ${S.daily.won?'off':''}" id="dayb" aria-label="Рівень дня">${ico(DAY_ICO)}${S.daily.won?'':'<i class="dot">!</i>'}</button>`:'');el.classList.toggle('two',!!on);$('#play').onclick=()=>openLevel(S.level);if(on)$('#dayb').onclick=openDay;}
const DAY_ICO=`<svg viewBox="0 0 100 100"><rect x="10" y="18" width="80" height="72" rx="10" fill="#fff" ${st(7)}/><path d="M10 40 V28 Q10 18 20 18 H80 Q90 18 90 28 V40Z" fill="#e8336d" ${st(7)}/><path d="M30 8 V26 M70 8 V26" ${st(8)}/><polygon points="50,46 56,58 69,60 59,69 62,82 50,76 38,82 41,69 31,60 44,58" fill="#ffc21a" ${st(4)}/></svg>`;
/* герой переходить на наступну точку */
async function hop(from,to){
  mapKey='';const old=S.level;S.level=from;drawMap();S.level=old;const me=$('#me');if(!me)return;scrollMap(from);await sleep(350);
  const a=nodeAt(from),b=nodeAt(to);
  if(a.ch===b.ch){me.style.left=b.x+'%';me.style.top=b.y+'px';[0,170,340,510].forEach((t,i)=>setTimeout(()=>Snd.sfx('step',i),t));scrollMap(to,true);await sleep(760);}
  mapKey='';drawMap();if(a.ch!==b.ch){scrollMap(from);await sleep(60);scrollMap(to,true);await sleep(700);await comic(b.ch);await ask({title:'Що нового',body:NEWS[b.ch-1],buttons:[{label:'Зрозуміло'}]});}
}
const NEWS=['','Відкрились нові покупки, а на полі чекають міцні ящики й товстий лід.','Картаті сумки треба спустити донизу, а ланцюги збити матчем.','Борги на полі ростуть щоходу, якщо їх не чіпати.','З’явились сейфи: щоб відкрити, треба три удари.','Тут усе й одразу. Зате й гроші серйозні.','Попереду аудитор, острів і мільярд.','Кольорові контейнери відкриває лише фішка такого самого кольору поруч. Або добрий вибух.','Стрічка щоходу зсуває фішки на клітинку. Інколи це навіть на користь.','Місцеві коти стрибають щоходу. Лови їх матчем поруч.','Портали щоходу міняють фішки місцями. А мішень показує, куди впаде метеорит: розбере все навколо й лишить камінь.','Гравітація час від часу перевертається, і фішки падають угору. Стрілка над полем показує, скільки ходів до перевороту.'];

/* ---------- перед рівнем ---------- */
const goalChips=c=>c.goals.map(g=>{const n=g.need||c.map.join('').split('').filter(x=>({box:'bBS',ice:'iIj',chain:'cj',debt:'d',cont:'01234',cat:'kK'}[g.k]||'').includes(x)).length;return chip(GICO[g.k],n);}).join('');
async function openLevel(L,again){
  if(L>S.level)return toast('Спочатку пройди рівень '+S.level);
  const need=isBoss(L)?bossNeeds(S,L):0;
  if(need&&L===S.level){const ch=chapterOf(L);modal({top:bossArt(BOSSES[ch-1]),title:'Ще зарано',body:`${BOSSES[ch-1].n} не сприймає тебе серйозно. Купи ще ${need} ${plural(need,'річ','речі','речей')} з етапу «${TIERS[ch]}». Грошей бракує? Пройди старі рівні ще раз.`,buttons:[{label:'До покупок',fn:()=>go('life')},{label:'Назад',cls:'ghost'}]});return;}
  if(!again&&L===S.level&&L>12&&!isBoss(L)&&S.raidIn<=0&&L<=LAST)return raidOffer();
  const c=levelCfg(L);if(L<3&&!S.wins)return startLevel(L);
  const hs=Object.keys(HELPERS).filter(h=>S.helpers[h]);
  modal({title:isBoss(L)?'Бос: '+c.boss.n:'Рівень '+L,top:isBoss(L)?bossArt(c.boss):'',body:isBoss(L)?'«'+c.boss.say+'»':'',
    html:(L===S.level&&L>4?hotHtml():'')+(isBoss(L)?`<div class="chips">${chip(SPR['t'+c.boss.weak],'б’є втричі сильніше')}</div><p>${c.boss.tip}.</p>`:`<div class="chips">${goalChips(c)}</div>`)+(hs.length?`<div class="pickh">${hs.map(h=>`<button data-h="${h}" class="${S.helper===h?'on':''}" aria-label="${HELPERS[h].n}">${WHO[h]}</button>`).join('')}</div><p id="hd"></p>`:'')+recRow(S),
    buttons:[{label:'Грати',cls:'pink',fn:()=>startLevel(L)},{label:'Назад',cls:'ghost'}],
    ready:v=>{const rg=v.querySelector('[data-recgo]');if(rg)rg.onclick=()=>{v.remove();Snd.sfx('tap');go('ups');};const d=()=>{const e=v.querySelector('#hd');if(e&&S.helper)e.innerHTML=`<b>${HELPERS[S.helper].n}:</b> ${HELPERS[S.helper].desc[S.helpers[S.helper]-1].toLowerCase()}`;};d();
      v.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{S.helper=b.dataset.h;Snd.sfx(S.helper==='dog'?'bark':'tap');v.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x===b));d();save();});}});
}
function raidOffer(){
  const r=RIVALS[(S.cnt.raid||0)%RIVALS.length],pay=Math.round(reward(S.level)*.8),ok=S.cash>=pay;
  S.raidIn=6;Snd.sfx('boss');
  modal({top:bossArt(r).replace('>БОС<','>НАЇЗД<').replace('font-size="20"','font-size="14"'),title:'Наїзд на точку!',body:`${r.n} відбиває твоїх клієнтів. Переможеш за 16 ходів, забереш ${uah(reward(S.level)*1.5)}. Програєш чи злякаєшся, дохід просяде на 3 рівні.`,
    buttons:[{label:'Дати бій',cls:'pink',fn:()=>startLevel(S.level,true)},{label:`Відкупитись (${uah(pay)})`,off:!ok,fn:()=>{S.cash-=pay;S.stat.defended++;count(S,'raid');save();toast('Відкупились. Дохід у нормі.');openLevel(S.level,true);}},{label:'Перетерпіти',cls:'ghost',fn:()=>{S.weakFor=3;count(S,'raid');save();toast('Дохід просів на 3 рівні.');openLevel(S.level,true);}}]});
}

/* ---------- рівень ---------- */
const TUT={ // перше знайомство: показуємо рукою, а не текстом
 1:{t:'Склади три однакові в ряд'},2:{sp:['h','v'],t:'Чотири в ряд роблять ракету',then:'Торкнись ракети!'},3:{t:'Збирай поруч, і коробки зламаються'},
 4:{sp:['bird'],t:'Квадрат 2×2 кличе голуба',then:'Торкнись голуба!'},5:{t:'Збирай фішки просто на льоду'},6:{sp:['bomb'],t:'Кут або літера Т роблять петарду',then:'Торкнись петарди!'},
 7:{boost:'hammer',t:'Молоток розбиває все. Спробуй!'},8:{pair:1,t:'Поєднай дві спецфішки!'},9:{boost:'rocket',t:'Запусти ракету навхрест'},12:{sp:['disco'],t:'П’ять у ряд дають диско',then:'Поміняй кулю з фішкою'},
 71:{t:'Контейнер відкриє шаурма чи монета поруч, як на значку'},81:{t:'Після ходу стрічка їде на одну клітинку'},91:{t:'Кіт стрибає щоходу. Лови матчем поруч!'},95:{t:'Кіт у шоломі: спершу розбий шолом'}};
function buildBoard(cfg,L){
  const t=!G.raid&&!G.day&&!S.tut['l'+L]&&L===S.level?TUT[L]:null;G.tut=null;
  let B=new Board(cfg,G.day?rngFrom(S.daily.lv.seed):null);if(!t)return B;
  if(t.boost&&S.boost[t.boost]<1)S.boost[t.boost]=1;
  if(t.pair){for(let k=0;k<60;k++){B=new Board(cfg);const m=B.findMoves(99).find(m=>B.col(m.a)>=0&&B.col(m.b)>=0&&B.near(m.a,m.b));if(!m)continue;for(const[i,s]of[[m.a,'h'],[m.b,'bomb']]){B.t[i].sp=s;B.t[i].t=-1;}G.tut=Object.assign({m:{a:m.a,b:m.b},step:0},t);break;}return B;}
  if(t.sp){for(let k=0;k<4000;k++){B=new Board(cfg);const m=B.findMoves(99).find(m=>!m.sp&&B.tryGroups(m.a,m.b).some(g=>t.sp.includes(g.sp)));if(m){G.tut=Object.assign({m,step:0},t);return B;}}return B;}
  G.tut=Object.assign({m:t.boost?null:B.best(0),step:0},t);return B;
}
async function startLevel(L,raid,day){
  G.rush=null;G.trip=G.pz=null;$('#mv small').textContent='ходи';$('#mid').className='mid';$('#stage').classList.remove('rs');G.raid=!!raid;G.day=!!day;G.L=L;const cfg=day?dayCfg(S):raid?raidCfg(S):levelCfg(L);cfg.moves+=up(S,'moves')+(raid||day?0:mercy(S,L));cfg.start=day?cfg.dstart:startSpecials(S,L);const rs=raid||day?'':recApply(S,cfg);
  Object.assign(G,{ch:0,cont:0,boosted:false,active:false,busy:false,earned:[0,0,0,0],cfg});
  G.B=buildBoard(cfg,L);if(cfg.recLate)G.B.boss.left+=cfg.recLate;G.max=G.B.moves;G.shown={};for(const g of G.B.goals)G.shown[g.k]=0;G.hp=G.B.boss?G.B.boss.hp:0;
  await View.ready;
  await wipe(()=>{document.body.dataset.screen='game';paint($('#gbg'),chapterOf(L),1);drawHud();View.resize();});
  Snd.song=chapterOf(L);Snd.mode=G.B.boss?'boss':'game';if(G.B.boss){Snd.sfx('boss');say(raid?'Це моя точка!':'Ну все, тримайся!');}else say(rs||day&&cfg.tw.n+'!'||HI[rnd(HI.length)]);
  await View.load(G.B);if(!raid&&!day&&S.helper&&recHas(S,'chick')){G.ch=Math.ceil(helperNeed(S,S.helper)/2);charge();}G.active=true;G.idle=Date.now();tutStep();
}
const HI=['Поїхали!','Зараз усе буде','Руки пам’ятають','До роботи','Ще один крок'];
const helperSvg=()=>S.helper?WHO[S.helper]:'';
function drawHud(){
  const B=G.B;$('#glvl').textContent=G.day?'Рівень дня':G.raid?'Бій за точку':B.boss?'Бос, рівень '+G.L:'Рівень '+G.L;
  $('#hero').innerHTML=`<div class="cw0" id="cw">${heroSvg()}</div>`;
  if(B.boss){const b=B.boss;$('#mid').innerHTML=`<div class="boss"><div class="bossfig" id="bossfig"><svg viewBox="0 0 78 92"><rect width="78" height="92" fill="${b.bg}"/>${person(39,146,1.12,b.o)}</svg></div><div class="binfo"><div class="bar"><i id="bhp" style="width:100%"></i><span id="bhpt"></span></div><div>${ico(SPR['t'+b.weak])}<span>×3</span><span id="ban" style="margin-left:auto"></span></div><div id="batk"></div></div></div>`;}
  $('#mid').classList.toggle('g3',B.goals.length>2);$('#mid').classList.toggle('g5',B.goals.length>3);
  if(!B.boss)$('#mid').innerHTML=B.goals.map(g=>`<div class="goal" data-g="${g.k}">${ico(GICO[g.k])}<span></span></div>`).join('');
  tools();hud();
}
function hud(){
  gravBadge();if(G.rush)return rushHud();const B=G.B;$('#moves').textContent=B.moves;$('#mv').classList.toggle('low',B.moves<=4&&G.active!==false&&!B.done());
  if(B.boss){$('#bhp').style.width=Math.max(0,G.hp/B.boss.max*100)+'%';$('#bhpt').textContent=Math.max(0,G.hp);$('#batk').textContent='Удар через '+B.boss.left;$('#ban').innerHTML=B.boss.ban>=0?`<span class="ban ico">${SPR['t'+B.boss.ban]}</span>`:'';}
  for(const g of B.goals){const el=$(`.goal[data-g="${g.k}"]`);if(!el)continue;const left=Math.max(0,g.need-G.shown[g.k]);el.lastElementChild.textContent=left||'✓';el.classList.toggle('ok',!left);}
}
function tools(){
  $('#tools').classList.toggle('pz',!!G.pz);if(G.pz){$('#tools').innerHTML=puzTools();return;}
  const h=S.helper,need=h?helperNeed(S,h):1,p=Math.min(100,G.ch/need*100);
  $('#tools').innerHTML=(h?`<button class="help ${p>=100?'full':''}" id="help" style="--p:${p}%" aria-label="${HELPERS[h].n}">${WHO[h]}${ico(SPR['t'+COMPANION[h].t])}</button>`:'<span class="help none">?</span>')+
    (G.trip?perkStrip():BOOSTS.map(b=>`<button class="bst ${View.armed===b.id?'on':''} ${G.tut&&G.tut.boost===b.id&&!View.armed?'glow':''}" data-b="${b.id}" aria-label="${b.name}: ${S.boost[b.id]}">${BOOST_ICO[b.id]}<b class="${S.boost[b.id]?'':'z'}">${S.boost[b.id]||'+'}</b></button>`).join(''));
}
function charge(){const el=$('#help');if(!el||!S.helper)return;const p=Math.min(100,G.ch/helperNeed(S,S.helper)*100);el.style.setProperty('--p',p+'%');if(p>=100&&!el.classList.contains('full')){el.classList.add('full');Snd.sfx(S.helper==='dog'?'bark':'goal');if(!S.tut.help){S.tut.help=1;bubble(HELPERS[S.helper].n+' на готові! Торкнись');}}}
let sayT;function say(t){$$('.say').forEach(e=>e.remove());const e=document.createElement('div');e.className='say';e.textContent=t;$('#stage').appendChild(e);clearTimeout(sayT);sayT=setTimeout(()=>e.remove(),1700);}
let moodT;function mood(m){const c=$('#cw');if(!c)return;c.className='cw0';void c.offsetWidth;c.className='cw0 '+m;clearTimeout(moodT);if(m!=='sad')moodT=setTimeout(()=>c.className='cw0',1100);}
let bubT;function bubble(t,ms){const b=$('#bubble');clearTimeout(bubT);if(!t){b.hidden=true;return;}b.textContent=t;b.hidden=true;void b.offsetWidth;b.hidden=false;if(ms!==0)bubT=setTimeout(()=>b.hidden=true,ms||3200);}
/* значок гравітації над полем: куди падають фішки й за скільки ходів усе перевернеться */
function gravBadge(){let b=$('#grav');const B=G.B,on=B&&!G.rush&&(B.flip||B.boss&&B.boss.atk==='flip');if(!on){if(b)b.remove();return;}if(!b){b=document.createElement('div');b.id='grav';$('#bwrap').appendChild(b);}b.className=B.up?'up':'';b.innerHTML=`<svg viewBox="0 0 100 100"><path d="M50 94 L14 54 H34 V8 H66 V54 H86Z" fill="#8d6bff" ${st(8)}/></svg>${B.flip?`<b>${B.flip.left}</b>`:''}`;b.classList.toggle('soon',!!B.flip&&B.flip.left<2);}
const hitEl=e=>{if(!e)return;e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');};
/* реакції поля → HUD */
const flown={n:0};
function bumpGoal(k,i,img){
  const g=G.B.goals.find(x=>x.k===k),el=$(`.goal[data-g="${k}"]`);if(!g||!el||(G.sent[k]||0)>=g.need)return false;G.sent[k]=(G.sent[k]||0)+1;
  const c=View.cell(i),big=G.sent[k]>=g.need;View.fly(img,c.x,c.y,el,()=>{G.shown[k]=Math.min(g.need,G.shown[k]+1);hud();hitEl(el);if(big){Snd.sfx('goal');View.burstAt(el,'#5fd13a',16);}},{life:430+rnd(160)});return true;
}
View.hooks={
  tile(t,i,g,dmg){
    if(G.rush)return rushTile(t,i);
    const goal=bumpGoal('t'+t,i,'t'+t);
    if(S.helper&&COMPANION[S.helper].t===t){G.ch+=G.trip&&G.trip.p.whistle?2:1;const el=$('#help');if(!goal&&el&&flown.n++%2===0){const c=View.cell(i);View.fly('t'+t,c.x,c.y,el,charge,{life:420,s:View.u*.5,e:12});}else charge();}
    else if(!goal&&t===0&&flown.n++%3===0){const c=View.cell(i);View.fly('t0',c.x,c.y,$('#gcash'),()=>{hitEl($('#gcash'));Snd.sfx('coin');},{life:480,s:View.u*.5,e:14});}
    if(dmg&&G.B.boss)bossHit(dmg);
  },
  hit(k,i,gone){if(gone)bumpGoal(k,i,k==='box'?'b2':k==='ice'?'i1':k);},
  bag(i){bumpGoal('bag',i,'bag');say('Є сумка!');},
  boss(d,big){bossHit(d,big);},bossEl:()=>$('#bossfig'),powerEl:()=>$('#help')||$('#tools'),
  flip(){gravBadge();},
  cheer(n){mood('happy');if(n>=3)say(['Та ну!','Ого, пішло!','Не зупиняйся!'][rnd(3)]);View.buzz(20);},
  shuffle(){bubble('Перемішуємо!',1100);},debt(){if(!S.tut.debt){S.tut.debt=1;bubble('Борги ростуть! Збирай поруч, щоб порвати');}},
  async attack(e){const f=$('#bossfig');if(!f)return;f.classList.remove('atk');void f.offsetWidth;f.classList.add('atk');Snd.sfx('boss');bubble({box:'Бос ставить коробки!',chain:'Арешт! Збий ланцюги матчем',lure:'Переманює твої монети!',throw:'Кидок! Усе перемішалось',debt:'Нові борги!',safe:'Сховався за сейф і лікується',audit:'Колір під забороною!',cont:'Нові контейнери!',press:'Штампує ящики!',cats:'Кличе підмогу й лікується',rock:'Кидає каміння!',flip:'Перевертає гравітацію!'}[e.atk],1500);G.B.boss&&hud();if(e.heal){G.hp+=e.heal;hud();}await View.wait(330);},
  async rage(){const f=$('#bossfig');if(f){f.classList.add('mad');hitEl2(f,'hurt');View.burstAt(f,'#ff4a4a',26);}Snd.sfx('boss');View.big('ЛЮТЬ!','#ff4a4a');View.buzz(40);say('Ой-ой…');hud();await View.wait(650);if(!S.tut.rage){S.tut.rage=1;bubble('Тепер б’є частіше, зате розгубив спецфішки',4200);}},
  async power(e){const el=$('#help');G.ch=0;charge();el&&el.classList.remove('full');if(el)View.burstAt(el,'#ffc21a',20);Snd.sfx(e.kind==='dog'?'bark':'born');View.big({dog:'ГАВ!',baba:'Ану геть!',wife:'Ти зможеш!',vasya:'Свіжий товар!',tolik:'Є питання?',hacker:'Зламав!'}[e.kind],'#fff');if(e.moves)G.rush?rushTime(e.moves*2):hud();await View.wait(420);},
  finale(n){$('#moves').textContent=Math.max(0,G.left-n-1);},slow(){S.opt.lite=true;applyOpt();save();}
};
let bhT=0;function bossHit(d,big){const f=$('#bossfig');if(!f)return;G.hp=Math.max(0,G.hp-d);G.dmg=(G.dmg||0)+d;$('#bhp').style.width=G.hp/G.B.boss.max*100+'%';$('#bhpt').textContent=G.hp;if(performance.now()-bhT>130||big){bhT=performance.now();hitEl2(f,'hurt');const r=f.getBoundingClientRect();View.text('−'+G.dmg,r.left+r.width/2+rnd(20)-10,r.top+24,big?34:24,'#ff4a80');G.dmg=0;Snd.sfx('punch');}}
const hitEl2=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c);};

/* програти хід і порахувати наслідки */
async function run(ev,opt){
  if(!ev)return false;G.busy=true;G.sent=Object.assign({},G.shown);bubble();View.sel=-1;
  const B=G.B,st=B.stat,waves=B.waves||0;if(!G.rush)$('#moves').textContent=B.moves;
  if(ev.some(e=>e.e==='clear'&&e.hits.length>6))mood('throw');
  await View.play(ev);
  if(!G.rush&&!G.pz)earnTiles(S,st.tiles,waves,G.L).forEach((v,i)=>G.earned[i]+=v);if(waves>=4)count(S,'casc4');S.stat.maxCombo=Math.max(S.stat.maxCombo,waves);applyStats(S,B);
  for(const g of B.goals)if(g.k!=='boss')G.shown[g.k]=Math.max(G.shown[g.k],0);
  G.busy=false;G.idle=Date.now();if(B.boss)G.hp=B.boss.hp;
  if(G.trip&&!(opt&&opt.free))tripTurn(waves);
  await settle(opt);return true;
}
async function settle(){
  const B=G.B;if(!G.active)return;if(G.rush)return rushSettle();if(G.pz)return puzSettle();
  if(B.done()){G.active=false;await View.wait(420);for(const g of B.goals)G.shown[g.k]=g.need;hud();return win();}
  setTimeout(()=>{if(G.busy||G.B!==B)return;for(const g of B.goals)G.shown[g.k]=g.have;hud();},650);hud();charge();tools();checkAch();save();
  if(B.moves<=0){G.active=false;await View.wait(500);return lose();}
  if(B.moves===4)say('Лишилось мало!');
  tutStep(1);
}
async function win(){
  if(G.trip)return tripWin();
  const B=G.B,boss=!!B.boss&&!G.raid,left=B.moves,L=G.L;G.left=left;View.setHint(null);
  mood('happy');say(boss?'Знай наших!':'Є!');Snd.sfx('win');View.confetti(boss?200:90);
  if(B.boss){const f=$('#bossfig');f&&(f.style.transition='transform .6s',f.style.transform='translateY(120%) rotate(30deg)');}
  if(left>0){View.big('САЛЮТ!','#ff4a80');await View.wait(550);const ev=B.finale();G.sent={};await View.play(ev);const g=earnTiles(S,B.stat.tiles,2,L);g.forEach((v,i)=>G.earned[i]+=v);applyStats(S,B);}
  else await View.wait(500);
  if(G.raid){const cash=Math.round(reward(L)*1.5);S.cash+=cash;S.stat.defended++;count(S,'raid');count(S,'raidwin');save();checkAch();await ask({title:'Точка твоя!',body:'Конкурент пішов торгувати на інший ринок.',chips:chip(SPR.cash,'+'+uah(cash)),buttons:[{label:'Далі'}]});await toMap();return openLevel(S.level,true);}
  if(G.day)return wonDay();
  const r=winLevel(S,L,left,G.max,{boss,boosted:G.boosted}),toys=xmasAdd(r.first?r.st:1),gum=r.first?addGum(r.st===3?2:1):0;S.tut['l'+L]=1;if(recOn(S).length)count(S,'recwin');syncQuests(S);save();checkAch();
  [0,1,2].forEach(i=>{if(i<r.st)setTimeout(()=>{Snd.sfx('star',i);const e=$$('.stars .on')[i];if(e)View.burstAt(e,'#ffc21a',16);},430+i*350);});
  let chips=chip(SPR.cash,'+'+uah(r.cash+G.earned[0]))+chip(SPR.t1,'+'+fmt(r.res+G.earned[1]))+chip(SPR.t2,'+'+fmt(r.res+G.earned[2]))+chip(SPR.t3,'+'+fmt(r.res+G.earned[3]));
  const cnt={};r.gift.forEach(b=>cnt[b]=(cnt[b]||0)+1);for(const b in cnt)chips+=chip(BOOST_ICO[b],'+'+cnt[b]);if(gum)chips+=chip(GUM,'+'+gum);if(toys)chips+=chip(TREE_ICO(),'+'+toys);
  await ask({top:`<div class="stars">${[1,2,3].map(i=>`<span class="ico ${i<=r.st?'on':''}">${i<=r.st?SPR.star:SPR.staroff}</span>`).join('')}</div>`,title:boss?'Боса переможено!':'Рівень '+L+' пройдено!',chips,buttons:[{label:'Далі',cls:'pink'}]});
  await toMap();if(!r.first)return;
  if(L===BILL)await finale();if(L===MOON)await finale2();if(L===LAST)await finale3();
  if(S.wins%4===0&&L>3&&!boss)await event();
  if(S.level<=LAST)await hop(L,S.level);else{mapKey='';drawMap();}
  drawNav();if(S.level>=RECMIN&&!S.tut.rec&&(S.tut.md||[]).includes('puz')){S.tut.rec=1;S.tut.md=(S.tut.md||[]).concat('rec');save();if(await recNews())return;}if(await modeNews())return;if(await newQuests())return;
  if(L<3)openLevel(S.level);
}
async function lose(){
  if(G.trip)return tripLose();
  const B=G.B;mood('sad');Snd.sfx('lose');say('Ех...');
  if(G.raid){S.weakFor=3;count(S,'raid');save();await ask({title:'Точку відбили',body:'Дохід просів на 3 рівні. Нічого, ще повернемось.',buttons:[{label:'Далі'}]});await toMap();return openLevel(S.level,true);}
  const hot=!G.day&&G.L===S.level&&S.level>4&&S.hot>=3;const c=Math.round(contCost(S,G.cont)*(recHas(S,'cheese')?.5:1)),miss=B.goals.filter(g=>g.have<g.need).map(g=>g.k==='boss'?chip(SPR.heart,'ще '+(g.need-g.have)):chip(GICO[g.k],'ще '+(g.need-g.have))).join('');
  const v=await ask({title:'Ходи закінчились',body:B.goals.reduce((a,g)=>a+g.need-g.have,0)<9?'Зовсім трохи не вистачило:':'Лишилось зробити:',chips:miss+(hot?`<span class="chip hotc">Кураж ${S.hot}</span>`:''),buttons:[{label:`+5 ходів за ${uah(c)}`,cls:'pink',v:'more',off:S.cash<c},{label:'Ще раз',v:'again'},{label:'На мапу',cls:'ghost',v:'map'}]});
  if(v==='more'){S.cash-=c;G.cont++;G.boosted=true;B.moves+=5;G.active=true;G.idle=Date.now();mood('happy');Snd.sfx('buy');hud();save();return;}
  if(G.day){save();if(v==='again')return startLevel(G.L,false,true);return toMap();}
  loseLevel(S,G.L,recHas(S,'dust'));save();const m=mercy(S,G.L);if(v==='again'){if(m)toast('Друзі підтримали: +'+m+' '+plural(m,'хід','ходи','ходів'));return startLevel(G.L);}
  await toMap();
}
async function wonDay(){
  const r=winDay(S),toys=xmasAdd(3),gum=addGum(3);syncQuests(S);save();checkAch();Snd.sfx('star',2);
  await ask({top:weekHtml(r.i),title:r.i===6?'Сім із семи!':'Рівень дня пройдено!',body:r.i===6?'Уся доріжка пройдена. Тримай велику скриню, завтра почнеться нова.':'',chips:chip(SPR.cash,'+'+uah(r.cash+G.earned[0]))+Object.entries(r.b.reduce((a,b)=>(a[b]=(a[b]||0)+1,a),{})).map(([b,n])=>chip(BOOST_ICO[b],'+'+n)).join('')+chip(GUM,'+'+gum)+(toys?chip(TREE_ICO(),'+'+toys):''),buttons:[{label:'Далі',cls:'pink'}]});
  await toMap();
}
const weekHtml=done=>`<div class="week">${WEEK.map((b,i)=>`<div class="${i<done?'on':i===done?'on now':''} ${i===6?'big':''}">${ico(i===6?CHEST:BOOST_ICO[b[0]])}<b>${i<=done?'✓':i+1}</b></div>`).join('')}</div>`;
function openDay(){
  Snd.sfx('tap');if(S.daily.won)return modal({top:weekHtml((S.week||0)%7-1),title:'На сьогодні все',body:'Завтра тут буде новий рівень із новою дивиною.'});
  const c=dayCfg(S);modal({top:weekHtml((S.week||0)%7-1),title:c.tw.n,body:c.tw.t,html:`<div class="chips">${goalChips(c)}</div>`,buttons:[{label:'Грати',cls:'pink',fn:()=>startLevel(Math.min(S.level,LAST),false,true)},{label:'Потім',cls:'ghost'}]});
}
const hotHtml=()=>{const n=S.hot||0;return `<div class="hot ${n>=3?'on':''}"><b>Кураж ${n}</b>${HOT.map(h=>`<span class="${n>=h[0]?'on':''}">${ico(SPR[h[1]==='r'?'v':h[1]])}<i>${n>=h[0]?'✓':n+'/'+h[0]}</i></span>`).join('')}</div>`;};
async function recNews(){S.rec=recOn(S);const v=await ask({top:`<div style="width:170px;margin:auto">${recArt(S)}</div>`,title:'Фірмова шаурма!',body:'Баба Галя склала власний рецепт. Клади інгредієнти в «Команді», і вони допоможуть на кожному рівні. Згодом відкриються нові.',buttons:[{label:'До рецепта',cls:'pink',v:'go'},{label:'Потім',cls:'ghost'}]});if(v==='go'){go('ups');return true;}return false;}
async function toMap(){await wipe(()=>{View.stop();View.showHand(null);bubble();document.body.dataset.screen='map';Snd.mode='map';mapKey='';drawMap();drawNav();});}
$('#pause').onclick=()=>{if(!G.active||G.busy)return;Snd.sfx('tap');modal({title:'Пауза',html:optHtml(),ready:optWire,buttons:[{label:'Грати далі',cls:'pink'},{label:'Вийти на мапу',cls:'ghost',fn:async()=>{if(!G.active)return;G.active=false;if(G.rush)G.rush.over=true;if(G.B.turn>0&&!G.raid&&!G.day&&!G.rush&&!G.trip&&!G.pz)loseLevel(S,G.L,recHas(S,'dust'));if(G.raid)S.weakFor=3;save();await toMap();}}]});};

/* ---------- введення ---------- */
let sw=null;
const can=()=>G.active&&!G.busy&&!View.busy&&!$('.veil');
async function doMove(a,b){
  G.idle=Date.now();View.setHint(null);View.showHand(null);View.sel=-1;
  const B=G.B,pc=G.pz&&B.moves>0?[puzCells(),B.moves]:null;if(G.pz&&B.moves<=0)return Snd.sfx('bad');const ev=B.move(a,b);if(ev&&pc)G.pz.hist.push(pc);if(!ev){if(B.swappable(a)&&B.swappable(b)&&B.near(a,b))View.nope(a,b);else Snd.sfx('bad');return;}
  await run(ev);
}
View.cv.addEventListener('pointerdown',e=>{Snd.wake();if(!can())return;const i=View.pick(e.clientX,e.clientY);if(i<0)return;sw={i,x:e.clientX,y:e.clientY,done:false};try{View.cv.setPointerCapture(e.pointerId);}catch(_){}});
View.cv.addEventListener('pointermove',e=>{const s=sw;if(!s||s.done||View.armed||!can())return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(Math.max(Math.abs(dx),Math.abs(dy))<View.u*.3)return;s.done=true;
  const h=Math.abs(dx)>Math.abs(dy),c=s.i%W+(h?Math.sign(dx):0),r=(s.i/W|0)+(h?0:Math.sign(dy)*(View.flip?-1:1));if(c<0||r<0||c>=W||r>=H)return;doMove(s.i,r*W+c);});
View.cv.addEventListener('pointerup',()=>{
  const s=sw;sw=null;if(!s||s.done||!can())return;const i=s.i,B=G.B;
  if(View.armed)return useAt(i);
  if(View.sel>=0&&View.sel!==i&&B.near(View.sel,i)){const a=View.sel;return doMove(a,i);}
  if(View.sel===i){View.sel=-1;return;}
  const t=B.t[i];if(t&&t.sp&&View.sel<0){G.idle=Date.now();View.setHint(null);View.showHand(null);return run(B.tap(i));}
  if(B.swappable(i)){View.sel=i;Snd.sfx('tap');G.idle=Date.now();}else View.sel=-1;
});
View.cv.addEventListener('pointercancel',()=>{sw=null;});
$('#tools').addEventListener('click',e=>{
  const pz=e.target.closest('[data-pzb]');if(pz){if(G.pz&&can()&&!pz.disabled)puzBtn2(pz.dataset.pzb);return;}
  if(e.target.closest('[data-perks]')){if(can())showPerks();return;}
  Snd.wake();const h=e.target.closest('#help'),b=e.target.closest('[data-b]');if(!can())return;
  if(h){const need=helperNeed(S,S.helper);if(G.ch<need){const c=COMPANION[S.helper].t;bubble(HELPERS[S.helper].n+': збери ще '+(need-G.ch)+' '+tn(c),1800);Snd.sfx('tap');return;}
    count(S,'power');View.armed=null;return void run(G.B.power(S.helper,S.helpers[S.helper]-1),{free:1}).then(tools);}
  if(!b)return;const id=b.dataset.b,B=BOOSTS.find(x=>x.id===id);
  if(!S.boost[id]){const c=boostCost(S,B);modal({title:B.name,html:`<div class="chips">${chip(BOOST_ICO[id],'×1')}</div>`,body:B.desc,buttons:[{label:'Купити за '+uah(c),cls:'pink',off:S.cash<c,fn:()=>{S.cash-=c;S.boost[id]++;Snd.sfx('buy');save();tools();}},{label:'Назад',cls:'ghost'}]});return;}
  if(id==='hammer'||id==='rocket'){View.armed=View.armed===id?null:id;Snd.sfx('tap');View.sel=-1;tools();if(View.armed){bubble(id==='hammer'?'Куди вдарити?':'Де запустити?',0);if(G.tut&&G.tut.boost===id)View.showHand({a:bestCell(id)});}else{bubble();View.showHand(null);}return;}
  spend(id);if(id==='moves'&&G.rush){rushTime(8);tools();}else if(id==='moves'){G.B.moves+=3;Snd.sfx('buy');const r=$('#mv').getBoundingClientRect();View.text('+3',r.left+r.width/2,r.top+20,40,'#ffc21a');hitEl2($('#mv'),'x');hud();tools();}else run(G.B.shuffle()).then(tools);
});
function spend(id){S.boost[id]--;S.stat.boostUsed++;G.boosted=true;save();}
function bestCell(id){let b=0,bv=-1;for(let i=0;i<W*H;i++){if(G.B.hole[i])continue;const v=id==='hammer'?G.B.worth(i):G.B.areaWorth('h',i)+G.B.areaWorth('v',i);if(v>bv){bv=v;b=i;}}return b;}
async function useAt(i){const id=View.armed,B=G.B;if(id==='hammer'&&!B.box[i]&&!B.debt[i]&&!B.cont[i]&&!B.cat[i]&&!B.chain[i]&&!(B.t[i]&&B.t[i].t!==BAG))return Snd.sfx('bad');
  View.armed=null;spend(id);if(G.tut&&G.tut.boost)G.tut=null;View.showHand(null);tools();Snd.sfx(id==='hammer'?'punch':'rocket');await run(id==='hammer'?B.hammer(i):B.cross(i));tools();}
/* навчання */
function tutStep(after){
  const t=G.tut;if(!t)return;
  if(after){t.step++;if(t.then&&t.step===1){let i=G.B.t.findIndex(x=>x&&x.sp&&(t.sp.includes(x.sp)));if(i>=0){bubble(t.then,5000);const m=t.sp[0]==='disco'?G.B.findMoves(99).find(m=>m.a===i||m.b===i):null;View.showHand(m?{a:i,b:m.a===i?m.b:m.a}:{a:i});return;}}
    if(!t.boost||S.boost[t.boost]<1){G.tut=null;View.showHand(null);}return;}
  bubble(t.t,t.boost?0:6000);if(t.m)View.showHand(t.m);if(t.boost)tools();
}
setInterval(()=>{ // підказка, коли гравець думає довго
  if(!can()||G.pz||View.hint||View.armed||G.tut||Date.now()-G.idle<6500)return;const m=G.B.best(0);if(m)View.setHint(m);
},700);

/* ---------- фінал і події ---------- */
async function finale(){
  S.won=true;save();checkAch();View.confetti(260);Snd.sfx('win');
  await ask({top:`<div class="eart" style="height:230px;overflow:hidden">${char(6)}</div>`,title:'Ти мільярдер!',body:'Від лавки біля вокзалу до власного острова. Бублик спить на палубі, баба Галя замітає пляж, а на рахунку мільярд. А за островом видно порт, за портом ракету. Схоже, дорога не закінчилась.',buttons:[{label:'А що далі?',cls:'pink'}]});
}
async function finale2(){
  View.confetti(260);Snd.sfx('win');await ask({top:`<div class="eart" style="height:230px;overflow:hidden">${char(7)}</div>`,title:'Місяць твій!',body:'Та сама лавка, тільки тепер унизу світиться Земля. Бублик ганяє котів, баба Галя мете кратер. А на горизонті блимає щось червоне.',buttons:[{label:'Оце я дав!',cls:'pink'}]});
}
async function finale3(){
  View.confetti(300);Snd.sfx('win');await ask({top:`<div class="eart" style="height:230px;overflow:hidden">${char(8)}</div>`,title:'Галактика наїлась!',body:'Ларьки стоять біля кожної зірки, податкова отримала декларацію на трьох аркушах, а на лавці вмостились усі свої. Бублик спить. Далі відкрито вільні рівні, а на мапі можна добрати всі зірки.',buttons:[{label:'Оце дорога!',cls:'pink'}]});
}
const pct=p=>Math.floor(S.cash*p),scale=()=>(1+S.level*.35)*fat(S)*1.4,need=()=>20+S.level*3;
const EVENTS=[
 {id:'mmm',title:'Піраміда «МММ»',art:'mmm',text:'Сергій Пантелеймонович обіцяє 300% за тиждень і дивиться тобі прямо в душу.',choices:[
  {label:'Вкластись (40% грошей)',run:()=>{const a=pct(.4);if(a<20)return 'Вкладати нічого. Сергій Пантелеймонович зітхнув і пішов.';
    if(Math.random()<.35){S.cash+=a*2;return 'Пощастило! Забрав вдвічі більше: +₴'+fmt(a*2);}S.cash-=a;S.flags.mmmLost=1;return 'Піраміда впала разом із Сергієм. −₴'+fmt(a);}},
  {label:'Послати його',run:()=>{const k=Math.round(6*scale());S.know+=k;return 'Мудре рішення. +'+k+' знань.';}}]},
 {id:'sergey',once:true,req:()=>S.flags.mmmLost,title:'Сергій Пантелеймонович повернувся',art:'mmm',text:'Той самий. Каже, що в минулому була «технічна пауза», а тепер є «МММ-2».',choices:[
  {label:'Вимагати борг',run:()=>{const a=Math.round(Math.max(60,pct(.15)));S.cash+=a;S.net+=8;return 'Повернув частину, ще й вибачився. +₴'+fmt(a)+', +8 зв’язків.';}},
  {label:'Знову повірити (30% грошей)',run:()=>{const a=pct(.3);if(a<20)return 'Вкладати нічого, і Сергій пішов.';if(Math.random()<.5){S.cash+=a*2.5;return 'Цього разу спрацювало! +₴'+fmt(a*2.5);}S.cash-=a;return 'Історія повторюється. −₴'+fmt(a);}}]},
 {id:'racket',title:'Хлопці в спортивках',art:'racket',text:'Двоє міцних чоловіків біля ларька цікавляться, чи є в тебе дах.',choices:[
  {label:'Заплатити (15% грошей)',run:()=>{const a=pct(.15),k=Math.round(8*scale());S.cash-=a;S.net+=k;S.flags.dach=1;return 'Тепер ви друзі, і дах у тебе є. Конкуренти боляче відчують це. −₴'+fmt(a)+', +'+k+' зв’язків.';}},
  {get label(){return 'Покликати сусідів ('+need()+' сили)';},run:()=>{if(S.str<need())return 'Сил не вистачило. Довелося тікати.';S.str-=need();const k=Math.round(12*scale());S.net+=k;return 'Сусіди вийшли з лопатами. +'+k+' зв’язків.';}}]},
 {id:'dachfollow',once:true,req:()=>S.flags.dach,title:'Дах просить послугу',art:'racket',text:'Хлопці з даху кажуть, що треба «допомогти одному другу» з перевезенням.',choices:[
  {get label(){return 'Допомогти ('+need()+' сили)';},run:()=>{if(S.str<need())return 'Сили нема, хлопці образились. Дах лишається, але холодніший.';S.str-=need();const a=Math.round(reward(Math.min(S.level,LAST))+pct(.05));S.cash+=a;S.net+=10;return 'Перевезли без питань. +₴'+fmt(a)+', +10 зв’язків.';}},
  {label:'Відмовитись',run:()=>{S.flags.dach=0;return 'Хлопці знизали плечима й пішли. Даху в тебе більше нема.';}}]},
 {id:'vasya',title:'Дядько Вася з контейнером',art:'vasya',text:'Є партія кросівок «Адідас». Майже справжніх. Три смужки точно є.',choices:[
  {label:'Взяти (10% грошей)',run:()=>{const a=pct(.1);if(a<10)return 'Не вистачило навіть на шнурівки.';
    if(Math.random()<.7){S.cash+=a*2.2;return 'Розкупили за день! +₴'+fmt(a*1.2)+' чистими.';}S.cash-=a;return 'Усі кросівки на одну ногу. −₴'+fmt(a);}},
  {label:'Відмовитись',run:()=>'Ти не ризикуєш. Дядько Вася скривдився.'}]},
 {id:'coach',title:'Тренінг «Мільйон за 3 дні»',art:'coach',text:'Коуч у білому піджаку обіцяє, що ти станеш успішним до вівторка.',choices:[
  {label:'Піти (5% грошей)',run:()=>{const a=pct(.05),k=Math.round(14*scale());S.cash-=a;S.know+=k;return 'Нічого нового, але конспект класний. −₴'+fmt(a)+', +'+k+' знань.';}},
  {label:'Поспати',run:()=>{const k=Math.round(10*scale());S.str+=k;return 'Виспався як слід. +'+k+' сили.';}}]},
 {id:'wedding',title:'Весілля далеких родичів',art:'wedding',text:'Запросили на весілля. Там будуть усі «потрібні люди» району.',choices:[
  {label:'Піти на гулянку',run:()=>{const a=pct(.05),k=Math.round(12*scale());S.cash-=a;S.net+=k;return 'Танцював до ранку. −₴'+fmt(a)+', +'+k+' зв’язків.';}},
  {label:'Лишитись вдома',run:()=>{const k=Math.round(10*scale());S.str+=k;return 'Тихий вечір. +'+k+' сили.';}}]},
 {id:'wallet',title:'Гаманець на асфальті',art:'wallet',text:'Товстий гаманець лежить прямо під ногами. Поруч нікого.',choices:[
  {label:'Віддати власнику',run:()=>{const k=Math.round(10*scale());S.net+=k;S.flags.walletHonest=1;return 'Власник виявився директором заводу. +'+k+' зв’язків. Він точно тебе запам’ятав.';}},
  {label:'Забрати собі',run:()=>{const a=15+pct(.08);S.cash+=a;return 'Совість мовчить. +₴'+fmt(a);}}]},
 {id:'director',once:true,req:()=>S.flags.walletHonest,title:'Директор заводу дзвонить',art:'director',text:'Той самий власник гаманця. Каже, що чесних людей зараз мало, і пропонує співпрацю.',choices:[
  {label:'Консультація для заводу',run:()=>{const a=Math.round(40+incomeBase(S)*120+reward(Math.min(S.level,LAST)));S.cash+=a;S.net+=12;return 'Заплатили щедро. +₴'+fmt(a)+', +12 зв’язків.';}},
  {label:'Попросити рекомендацію',run:()=>{const k=Math.round(20*scale());S.know+=k;S.net+=k;return 'Рекомендація відчиняє двері. +'+k+' знань і зв’язків.';}}]},
 {id:'tax',title:'Податкова на порозі',art:'tax',text:'Інспекторка з теками цікавиться, звідки в тебе такі доходи.',req:()=>S.level>=6,choices:[
  {label:'Заплатити (12% грошей)',run:()=>{const a=pct(.12);S.cash-=a;return 'Усе чисто, печатка стоїть. −₴'+fmt(a);}},
  {get label(){return 'Домовитись через знайомого ('+need()+' зв’язків)';},run:()=>{if(S.net<need()){const a=pct(.2);S.cash-=a;return 'Знайомого нема, довелось платити з штрафом. −₴'+fmt(a);}S.net-=need();return 'Знайомий усе владнав. −'+need()+' зв’язків.';}}]},
 {id:'friend',title:'Однокласник-бізнесмен',art:'friend',text:'Зустрів у кафе Колю з паралельного класу. Тепер він «в бізнесі» і шукає компаньйона.',req:()=>S.level>=4,choices:[
  {label:'Взяти в долю (20% грошей)',run:()=>{const a=pct(.2);if(a<30)return 'Грошей замало для долі. Обмінялись візитками.';if(Math.random()<.7){S.cash+=a*1.9;return 'Бізнес пішов! +₴'+fmt(a*.9)+' чистими.';}S.cash-=a;return 'Коля зник разом із касою. −₴'+fmt(a);}},
  {label:'Просто поспілкуватись',run:()=>{const k=Math.round(9*scale());S.net+=k;return 'Приємна розмова й новий номер. +'+k+' зв’язків.';}}]}
].concat(EVENTS2);
function pickEvent(){
  const seen=S.seen||[],ok=EVENTS.filter(e=>(!e.req||e.req())&&!(e.once&&seen.includes(e.id))),chain=ok.filter(e=>e.chain||['sergey','dachfollow','director'].includes(e.id));
  if(chain.length&&Math.random()<.8)return chain[rnd(chain.length)];
  const rec=seen.slice(-4),base=ok.filter(e=>!chain.includes(e)),pool=base.filter(e=>!rec.includes(e.id)),l=pool.length?pool:base;return l[rnd(l.length)];
}
async function event(){
  const ev=pickEvent();S.seen.push(ev.id);let msg='';
  await ask({title:ev.title,top:ART[ev.art](),body:ev.text,buttons:ev.choices.map(c=>({label:c.label,cls:'ghost',fn:()=>{msg=c.run();}}))});
  save();checkAch();await ask({title:'І що вийшло',top:ART[ev.art](),body:msg,buttons:[{label:'Далі'}]});
}

/* ---------- справи ---------- */
const questBadge=()=>QUESTS.filter(q=>qReady(S,q)).length+(dReady(S)?1:0);
async function newQuests(){ // нові справи показуємо одним вікном, щойно вони з'явились
  const fresh_=QUESTS.filter(q=>S.q[q.id]&&!S.q[q.id].s&&!S.q[q.id].n);if(!fresh_.length)return false;
  for(const q of fresh_)S.q[q.id].n=1;save();const q=fresh_[0];
  const v=await ask({top:talk(q.who,WHON[q.who],q.text),chips:chip(qIco(q),q.n)+rewardChips(q),buttons:[{label:'Домовились',v:0},{label:'Усі справи',cls:'ghost',v:1}]});if(v)go('quests');return !!v;
}
const qIco=q=>({win:SPR.star,win3:SPR.star,boom:SPR.bomb,rocket:SPR.v,bomb:SPR.bomb,bird:SPR.bird,disco:SPR.disco,mix:UP_ICO.combo,casc4:UP_ICO.combo,clean:SPR.fist,boss7:SPR.b3,rushc:RUSH_ICO,gum:GUM,day:DAY_ICO,boss10:SPR.catK,boss12:SPR.star,port:SPR.rock,trip:TRIP_ICO,recwin:SPR.t1,power:q.who&&S.helper?WHO[S.helper]:SPR.heart}[q.k]||GICO[q.k]||SPR.star);
const qText=q=>({rushc:'Нагодуй клієнтів у «Годину пік»',gum:'Розгорни жуйок',day:'Пройди рівнів дня',t0:'Збери '+tn(0),t1:'Збери '+tn(1),t2:'Збери '+tn(2),t3:'Збери '+tn(3),t4:'Збери '+tn(4),box:'Розбий перешкод: коробок, ящиків, сейфів',rocket:'Зроби ракет',bomb:'Зроби петард',bird:'Поклич голубів',disco:'Зроби диско-куль',mix:'Поєднай дві спецфішки',win:'Пройди рівнів',win3:'Пройди рівнів на 3 зірки',casc4:'Каскадів із 4 вибухів',ice:'Розбий лід',bag:'Спусти сумок',chain:'Збий ланцюгів',debt:'Порви розписок',cont:'Відкрий контейнерів',cat:'Упіймай котів',boss10:'Переможи кота-імператора',boss12:'Переможи податкову',trip:'Проїдь зупинок у човникових ходках',recwin:'Перемагай із фірмовою шаурмою',power:'Поклич помічника',clean:'Пройди рівнів без бустерів',boom:'Підірви спецфішок',boss7:'Переможи аудитора'}[q.k]);
const rewardChips=q=>(q.rw.h?chip(WHO[q.rw.h],'у команду'):'')+(q.rw.up?chip(WHO[q.rw.up],S.helpers[q.rw.up]?'сильніше':'у команду'):'')+(q.rw.c?chip(SPR.cash,uah(reward(Math.min(S.level,LAST))*q.rw.c*.4)):'')+(q.rw.b||[]).map(b=>chip(BOOST_ICO[b],'+1')).join('');
function drawQuests(){
  syncQuests(S);syncDaily(S,new Date());const el=$('#s-quests');
  const D=S.daily,ok=dReady(S);
  let h=`<div class="hd"><h2>Справи на сьогодні</h2><span>${D.streak?'Днів поспіль: '+D.streak:''}</span></div><div class="card daily ${ok?'ready':''}">${D.list.map(q=>{const v=dHave(S,q);return `<div class="d"><b>${/^t\d$/.test(q.k)?'Збери '+q.n+' '+tn(+q.k[1]):q.t}</b><div class="bar"><i style="width:${v/q.n*100}%"></i><span>${v} / ${q.n}</span></div></div>`;}).join('')}${D.got?'<span class="tag">Скриню забрано. Завтра будуть нові.</span>':`<button class="btn sm" data-daily ${ok?'':'disabled'}>Забрати скриню</button>`}</div>`;
  const act=QUESTS.filter(q=>S.q[q.id]&&!S.q[q.id].s).sort((a,b)=>(qReady(S,b)?1:0)-(qReady(S,a)?1:0)||b.ch-a.ch),done=QUESTS.filter(q=>S.q[q.id]&&S.q[q.id].s).length;
  h+=`<div class="hd"><h2>Історії</h2><span>${done} з ${QUESTS.length}</span></div>`;
  if(!act.length)h+=`<div class="card"><p>Поки що всі справи зроблено. Нові з’являться на шляху.</p></div>`;
  for(const q of act){const v=qHave(S,q),r=qReady(S,q);h+=`<div class="card row ${r?'ready':''}"><div class="pic">${WHO[q.who]}</div><div><h3>${q.name}</h3><p>${q.text}</p></div><div class="bar"><i style="width:${v/q.n*100}%"></i><span>${qText(q)}: ${v} / ${q.n}</span></div><div class="act">${rewardChips(q)}${r?`<button class="btn sm" data-claim="${q.id}">Забрати</button>`:''}</div></div>`;}
  el.innerHTML=h;
}
$('#s-quests').addEventListener('click',async e=>{
  const c=e.target.closest('[data-claim]'),d=e.target.closest('[data-daily]');
  if(d&&dReady(S)){S.daily.got=1;S.daily.streak=(S.daily.streak||0)+1;const k=Math.min(5,S.daily.streak),cash=Math.round(reward(Math.min(S.level,LAST))*(.5+k*.15)),b=[BOOSTS[rnd(4)].id,BOOSTS[rnd(4)].id];S.cash+=cash;b.forEach(x=>S.boost[x]++);save();View.confetti(70);Snd.sfx('win');drawQuests();drawNav();modal({top:`<div style="width:130px;margin:auto">${CHEST}</div>`,title:'Скриня дня',chips:chip(SPR.cash,'+'+uah(cash))+b.map(x=>chip(BOOST_ICO[x],'+1')).join(''),buttons:[{label:'Забрати'}]});return;}
  if(!c)return;const q=QUESTS.find(x=>x.id===c.dataset.claim),was=q.rw.up?S.helpers[q.rw.up]:0,r=claimQuest(S,q);if(!r)return;save();Snd.sfx('win');View.confetti(70);checkAch();
  await ask({top:talk(q.who,WHON[q.who],q.done),chips:(r.cash?chip(SPR.cash,'+'+uah(r.cash)):'')+r.b.map(b=>chip(BOOST_ICO[b],'+1')).join('')+(r.h?chip(WHO[r.h],'у команді'):'')+(r.up?chip(WHO[r.up],was?'сильніше':'у команді'):''),body:r.h?`<b>${HELPERS[r.h].n}:</b> ${HELPERS[r.h].desc[0].toLowerCase()}. Збирай ${['монети','шаурму','книжки','пейджери','діаманти'][COMPANION[r.h].t]}, щоб покликати.`:'',buttons:[{label:'Чудово!',cls:'pink'}]});
  drawQuests();drawNav();
});

/* ---------- життя ---------- */
/* двір: прокручується вбік, над купленим збирається виручка */
const yardZones=()=>Math.min(8,Math.max(1,tier(S),...ITEMS.filter(i=>tierOpen(S,i.tier)).map(i=>i.tier)));
const tills=()=>{const now=Date.now();return ITEMS.map(i=>{if(S.owned[i.id]&&!S.till[i.id])S.till[i.id]=now-90e3;return [i,tillOf(S,i,now)];}).filter(x=>x[1]>0);};
function yardHtml(){
  const z=yardZones();return `<div class="card yardc"><div class="yardw" id="yard"><div style="position:relative;width:${z*YW*.92}px;height:${YH*.92}px">${yardSvg(S,z)}<div id="bubs"></div></div></div><div class="yardb"><button class="btn sm" id="take"></button><button class="btn sm ghost" id="ward">Гардероб${newLooks().length?`<span class="dot">${newLooks().length}</span>`:''}</button></div></div>`;
}
function drawTills(){
  const b=$('#bubs');if(!b)return;const l=tills(),sum=l.reduce((a,x)=>a+x[1],0),k=l.map(x=>x[0].id).join();
  if(b._k!==k){b._k=k;b.innerHTML=l.map(([i])=>`<button class="till" data-till="${i.id}" style="left:${YARD.P[i.id][0]*.92}px;top:${YARD.P[i.id][1]*.92}px" aria-label="Забрати виручку: ${i.name}">${ico(SPR.t0)}</button>`).join('');}
  const t=$('#take');t.disabled=!l.length;t.textContent=l.length?'Забрати '+uah(sum):'Виручка збирається';
}
function takeTill(ids){
  const now=Date.now();let sum=0;for(const i of ITEMS)if(ids.includes(i.id)){const v=tillOf(S,i,now);if(!v)continue;sum+=v;S.till[i.id]=now;const e=$(`[data-till="${i.id}"]`);if(e){const r=e.getBoundingClientRect();if(r.left>-40&&r.left<innerWidth)for(let k=0;k<3;k++)View.fly('t0',r.left+20,r.top+20,$('#cash'),()=>Snd.sfx('coin'),{life:480+k*90,s:30,e:16});}}
  if(!sum)return;S.cash+=sum;count(S,'till');Snd.sfx('buy');save();drawTills();
}
function scrollYard(x,smooth){const y=$('#yard');if(y)y.scrollTo({left:x*.92-y.clientWidth/2,behavior:smooth?'smooth':'auto'});}
/* гардероб */
const allLooks=()=>Object.entries(LOOKS).flatMap(([k,l])=>l.map(x=>[k,x]));
const newLooks=()=>allLooks().filter(([,x])=>lookOpen(S,x)&&!(S.tut.looks||[]).includes(x.id));
function wardrobe(){
  Snd.sfx('tap');const fresh_=newLooks().map(([,x])=>x.id);S.tut.looks=allLooks().filter(([,x])=>lookOpen(S,x)).map(([,x])=>x.id);save();
  const T=Math.max(1,tier(S)),thumb=(k,x)=>`<svg viewBox="${k==='coat'?'42 92 116 104':'40 -8 120 120'}">${char(T>6&&k!=='coat'?6:T,{bare:1,look:x?{[k]:x.id}:{}})}</svg>`;
  const wp=()=>`<svg viewBox="0 -18 200 242">${char(tier(S),{bare:1})}</svg>`;
  const rows=()=>Object.entries({hat:'Шапки',eyes:'Окуляри',coat:'Одяг'}).map(([k,n])=>`<b>${n}</b><div class="wrow">${[null].concat(LOOKS[k].filter(x=>!x.f||S.flags[x.f]||x.f==='album'||xmasYear())).map(x=>{const o=!x||lookOpen(S,x),on=(S.look[k]||'')===(x?x.id:'');return `<button data-k="${k}" data-l="${x?x.id:''}" class="${on?'on':''} ${o?'':'no'}" aria-label="${x?x.n:'Звичайне'}">${thumb(k,x)}${o?(x&&fresh_.includes(x.id)?'<i class="dot">!</i>':''):`<span>${x.f==='album'?ico(GUM)+ALB_N:x.f?ico(TREE_ICO())+x.t:x.w?ico(DAY_ICO)+x.w:ico(SPR.star)+x.s}</span>`}</button>`;}).join('')}</div>`).join('')+skinRow();
  modal({title:'Гардероб',html:`<div class="wprev eart">${wp()}</div><p id="wn">Нові речі відкриваються за зірки й рівні дня.</p><div class="wrows">${rows()}</div>`,buttons:[{label:'Готово',cls:'pink',fn:()=>{if(document.body.dataset.screen==='life')drawLife();drawNav();checkAch();}}],
    ready:v=>{v.querySelector('.wrows').onclick=e=>{const sk=e.target.closest('[data-skin]');if(sk){const x=SKINS.find(y=>y.id===sk.dataset.skin),n=v.querySelector('#wn');if(!x.open()){Snd.sfx('bad');n.textContent='Фішки «'+x.n+'»: '+x.why();return;}S.look.tile=x.id;Snd.sfx('goal');save();applySkin();n.textContent='Фішки: '+x.n.toLowerCase();sk.parentNode.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===sk));return;}
      const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,x=LOOKS[k].find(y=>y.id===b.dataset.l),n=v.querySelector('#wn');
      if(x&&!lookOpen(S,x)){Snd.sfx('bad');n.textContent=x.n+(x.f==='album'?`: вкладишів ${albHave()} з ${ALB_N}`:x.f?`: іграшок на ялинці ${Math.min((S.xm||{n:0}).n,x.t)} з ${x.t}`:x.w?`: пройди рівнів дня ${Math.min(S.week||0,x.w)} з ${x.w}`:`: зірок ${allStars()} з ${x.s}`);return;}
      S.look[k]=x?x.id:'';Snd.sfx('goal');save();n.textContent=x?x.n:'Як завжди';v.querySelector('.wprev').innerHTML=wp();b.parentNode.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===b));tickTop();};}});
}
const costs=c=>Object.entries(c).map(([k,v])=>`<span class="cost ${S[k]<v?'no':''}">${k==='cash'?ico(SPR.cash):rico(k)}${fmt(v)}</span>`).join('');
function drawLife(){
  const n=ITEMS.filter(i=>S.owned[i.id]).length,cur=Math.min(8,Math.max(1,...ITEMS.filter(i=>tierOpen(S,i.tier)).map(i=>i.tier)));
  const yx=$('#yard')?$('#yard').scrollLeft:-1;
  let h=`<div class="hd"><h2>Мій двір</h2><span>Куплено ${n} з ${ITEMS.length}</span></div>`+yardHtml();
  const order=[];for(let t=cur;t>=1;t--)order.push(t);for(let t=cur+1;t<=8;t++)order.push(t);
  for(const t of order){const open=tierOpen(S,t);h+=`<div class="hd"><h2 style="font-size:18px">Етап ${t}: ${TIERS[t]}</h2><span>${open?'':(t>7?'Спершу підкори Місяць':t>6?'Спершу стань мільярдером':'Переможи боса розділу '+(t-1))}</span></div>`;
    if(!open&&t>cur+1)continue;
    for(const i of ITEMS.filter(x=>x.tier===t)){const has=S.owned[i.id];h+=`<div class="card row ${has?'owned':open?'':'locked'}" data-card="${i.id}"><div class="pic">${ITEM_ICO[i.id]}</div><div><div class="r2"><h3>${i.name}</h3><span class="tag">+${fmt(i.inc)} ₴/с</span></div><p>${i.desc}</p></div>${has?'':`<div class="act">${costs(i.cost)}${open?`<button class="btn sm" data-item="${i.id}" ${afford(S,i.cost)?'':'disabled'}>Купити</button>`:''}</div>`}</div>`;}}
  $('#s-life').innerHTML=h;if(yx>=0)$('#yard').scrollLeft=yx;else scrollYard((Math.max(1,tier(S))-.5)*YW);
  $('#bubs').onclick=e=>{const b=e.target.closest('[data-till]');if(b)takeTill([b.dataset.till]);};$('#take').onclick=()=>takeTill(tills().map(x=>x[0].id));$('#ward').onclick=wardrobe;drawTills();
  yardHello();
}
$('#s-life').addEventListener('click',async e=>{
  if(e.target.closest('[data-tree]'))return openTree();
  const fg=e.target.closest('[data-fig]');if(fg)return yardTalk(fg.dataset.fig,fg);
  const y_=e.target.closest('[data-y]');if(y_){const i=ITEMS.find(x=>x.id===y_.dataset.y);if(S.owned[i.id]){hitEl2(y_,'jig');Snd.sfx('tap');toast(i.name+': +'+fmt(i.inc)+' ₴/с');}else{const c=$(`[data-card="${i.id}"]`);if(c){c.scrollIntoView({behavior:'smooth',block:'center'});hitEl2(c,'jig');}}return;}
  const b=e.target.closest('[data-item]');if(!b)return;const i=ITEMS.find(x=>x.id===b.dataset.item);if(!i||S.owned[i.id]||!afford(S,i.cost))return;const t0=tier(S),r=b.getBoundingClientRect();
  for(const[k,v]of Object.entries(i.cost))S[k]-=v;S.owned[i.id]=1;S.till[i.id]=Date.now();count(S,'buy');if(i.id==='partner'){S.helpers.wife=Math.max(1,S.helpers.wife||0);if(!S.helper)S.helper='wife';}
  Snd.sfx('buy');View.burstAt(b,'#ffc21a',26);save();checkAch();drawLife();$('#s-life').scrollTo({top:0,behavior:'smooth'});scrollYard(YARD.P[i.id][0],true);{const g=$(`[data-y="${i.id}"]`);g&&g.classList.add('grow');}drawNav();
  if(tier(S)>t0){View.confetti(130);Snd.sfx('win');await ask({top:`<div class="eart" style="height:220px;overflow:hidden">${char(tier(S))}</div>`,title:TIERS[tier(S)]+'!',body:'Новий етап життя. Подивись, який став!',buttons:[{label:'Красень!',cls:'pink'}]});}else toast(i.name+': тепер твоє');
});

/* ---------- прокачка ---------- */
function drawUps(){
  let h=`<div class="hd"><h2>Помічники</h2><span>Один іде з тобою на рівень</span></div>`;
  for(const k in HELPERS){const l=S.helpers[k]||0,H_=HELPERS[k];h+=`<div class="card row ${l?(S.helper===k?'ready':''):'locked'}"><div class="pic">${WHO[k]}</div><div><div class="r2"><h3>${H_.n}</h3><div class="steps">${[1,2,3].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</div></div><p>${l?H_.desc[l-1]:k==='wife'?'Познайся з нею у «Життя», етап 2.':'Приєднається після своєї справи.'}</p></div>${l&&S.helper!==k?`<div class="act"><button class="btn sm ghost" data-help="${k}">Взяти з собою</button></div>`:''}</div>`;}
  h+=`<div class="hd"><h2>Апгрейди</h2><span>Назавжди</span></div>`;
  for(const u of UPS){const l=up(S,u.id),m=l>=u.max,c=m?0:u.cost(l);h+=`<div class="card row ${m?'owned':''}"><div class="pic pd">${UP_ICO[u.id]}</div><div><div class="r2"><h3>${u.name}</h3><span class="tag">${m?'максимум':l+' / '+u.max}</span></div><p>${u.desc}</p></div>${m?'':`<div class="act">${costs({cash:Math.round(c)})}<button class="btn sm" data-up="${u.id}" ${S.cash>=c?'':'disabled'}>Купити</button></div>`}</div>`;}
  h+=`<div class="hd"><h2>Бустери</h2><span>На один раз</span></div>`;
  for(const b of BOOSTS){const c=boostCost(S,b);h+=`<div class="card row"><div class="pic pd">${BOOST_ICO[b.id]}</div><div><div class="r2"><h3>${b.name}</h3><span class="tag">є ${S.boost[b.id]}</span></div><p>${b.desc}</p></div><div class="act">${costs({cash:c})}<button class="btn sm" data-boost="${b.id}" ${S.cash>=c?'':'disabled'}>Купити</button></div></div>`;}
  $('#s-ups').innerHTML=recHtml(S)+h;
}
$('#s-ups').addEventListener('click',e=>{
  const u=e.target.closest('[data-up]'),b=e.target.closest('[data-boost]'),h=e.target.closest('[data-help]');
  const ig=e.target.closest('[data-ing]'),il=e.target.closest('[data-ingl]');
  if(il){Snd.sfx('tap');return toast('Відкриється з рівня '+il.dataset.ingl);}
  if(ig){recToggle(S,ig.dataset.ing);Snd.sfx(recHas(S,ig.dataset.ing)?'goal':'tap');if(recHas(S,ig.dataset.ing))View.burstAt(ig,ING.find(x=>x.id===ig.dataset.ing).c,16);S.tut.rec=1;}
  else if(h){S.helper=h.dataset.help;Snd.sfx(S.helper==='dog'?'bark':'tap');}
  else if(u){const x=UPS.find(y=>y.id===u.dataset.up),c=x.cost(up(S,x.id));if(S.cash<c||up(S,x.id)>=x.max)return;S.cash-=c;S.ups[x.id]=up(S,x.id)+1;Snd.sfx('buy');View.burstAt(u,'#5fd13a',22);}
  else if(b){const x=BOOSTS.find(y=>y.id===b.dataset.boost),c=boostCost(S,x);if(S.cash<c)return;S.cash-=c;S.boost[x.id]++;Snd.sfx('buy');View.burstAt(b,'#ffc21a',14);}
  else return;save();const y=$('#s-ups').scrollTop;drawUps();$('#s-ups').scrollTop=y;drawNav();
});

/* ---------- трофеї ---------- */
const allStars=()=>Object.values(S.stars).reduce((a,b)=>a+b,0);
const A=(id,name,desc,txt,col,test)=>({id,name,desc,badge:medal(txt,col),test});
const ACH=[
 A('k1','Перша тисяча','₴1000 на рахунку','1т','#ffc21a',()=>S.cash>=1e3),A('m1','Мільйонер','₴1 млн на рахунку','1М','#ffc21a',()=>S.cash>=1e6),A('b1','Мільярдер','Пройди весь шлях','1Б','#ffc21a',()=>S.won),
 A('t3','Підприємець','Дійди до 3 етапу життя','III','#14b8a6',()=>tier(S)>=3),A('t4','Малиновий піджак','Дійди до 4 етапу','IV','#e8336d',()=>tier(S)>=4),A('t5','Магнат','Дійди до 5 етапу','V','#6b4de0',()=>tier(S)>=5),
 A('c4','Каскад ×4','Чотири вибухи за хід','×4','#4fd1ff',()=>S.stat.maxCombo>=4),A('c7','Каскад ×7','Сім вибухів за хід','×7','#4fd1ff',()=>S.stat.maxCombo>=7),
 A('w10','Десять рівнів','Пройди 10 рівнів','10','#7acb3f',()=>S.wins>=10),A('w30','Тридцять рівнів','Пройди 30 рівнів','30','#7acb3f',()=>S.wins>=30),A('w70','Увесь шлях','Пройди 70 рівнів','70','#7acb3f',()=>S.level>BILL),A('w100','До Місяця й далі','Пройди 100 рівнів','100','#9be7ff',()=>S.level>MOON),
 A('cont','Докер','Відкрий 60 контейнерів','60','#ff7a3d',()=>(S.cnt.cont||0)>=60),A('cats','Котолов','Упіймай 25 місячних котів','МЯУ','#a9b6d3',()=>(S.cnt.cat||0)>=25),
 A('bo1','Перший бос','Переможи боса','БОС','#e8336d',()=>S.stat.bosses>=1),A('bo3','Три боси','Переможи трьох','×3','#e8336d',()=>S.stat.bosses>=3),
 A('s60','Шістдесят зірок','Збери 60 зірок','60','#ffc21a',()=>allStars()>=60),A('s150','Зоряна людина','Збери 150 зірок','150','#ffc21a',()=>allStars()>=150),
 A('dog','Друг людини','Нагодуй пса','ГАВ','#d9924f',()=>!!S.helpers.dog&&(S.cnt.t1||0)>0),A('team','Уся команда','Збери 6 помічників','6','#ff8fb0',()=>Object.keys(HELPERS).every(h=>S.helpers[h])),A('par','Не самотній','Знайди кохану дружину','♥','#ff8fb0',()=>!!S.owned.partner),
 A('tnt','Динаміт!','Зроби петарду','TNT','#ff7a3d',()=>S.stat.bombs>=1),A('rgb','Диско','Зроби диско-кулю','♪','#b69cf5',()=>S.stat.rainbows>=1),A('brd','Голубник','Поклич 50 голубів','50','#a9b6d3',()=>(S.cnt.bird||0)>=50),
 A('mix','Гримуча суміш','25 поєднань спецфішок','БУМ','#ff7a3d',()=>(S.cnt.mix||0)>=25),A('bst','Майстер бустерів','Використай 10 бустерів','10х','#14b8a6',()=>S.stat.boostUsed>=10),A('def','Дах працює','Відбийся від конкурента','ДАХ','#8fb7ff',()=>S.stat.defended>=1),
 A('mmm','Вижив після МММ','Втрать гроші в піраміді','МММ','#e08a14',()=>!!S.flags.mmmLost),A('hon','Чесна людина','Віддай знайдений гаманець','★','#ffc21a',()=>!!S.flags.walletHonest),A('inc','Тисяча на секунду','Дохід ₴1000 за секунду','1т/с','#7fe0d3',()=>incomeBase(S)>=1000),
 A('hot5','На куражі','5 нових рівнів поспіль без поразки','5','#ff7a3d',()=>(S.stat.hot||0)>=5),A('hot12','Не зупинити','12 нових рівнів поспіль','12','#ff7a3d',()=>(S.stat.hot||0)>=12),A('day7','Людина звички','Пройди 7 рівнів дня','7д','#4fd1ff',()=>(S.cnt.day||0)>=7),
 A('b12','Громадянин галактики','Переможи міжгалактичну податкову','∞','#8d6bff',()=>!!S.cnt.boss12),A('w120','Сто двадцять','Дійди до краю мапи','120','#3cc8ff',()=>S.level>120),
 A('alb1','Колекціонер','Збери одну сторінку альбому','МІЙ','#ff8fb0',()=>!!S.alb&&Object.keys(S.alb.got).length>0),A('alb6','Заздрість усієї школи','Збери весь альбом','ALL','#ffc21a',()=>!!S.flags.album),
 A('rush','Король черги','Нагодуй 24 клієнти за одну годину пік','ПІК','#4fd1ff',()=>!!S.rush&&S.rush.best>=24),A('rushall','Сто ситих','Нагодуй 100 клієнтів у години пік','100','#8fdc3c',()=>!!S.rush&&S.rush.all>=100),
 A('puz10','Шаховий погляд','Розв’яжи 10 задач','10','#5fd13a',()=>!!S.puz&&puzN()>=10),A('puzall','Термос Федора','Розв’яжи всі задачі','ФЕД','#ffc21a',()=>!!S.puz&&puzN()>=PUZZLES.length),
 A('trip4','Човник','Проїдь 4 зупинки за одну ходку','4','#3cc8ff',()=>!!S.trip&&S.trip.best>=4),A('trip13','Сім морів','Проїдь 13 зупинок за одну ходку','13','#ffc21a',()=>!!S.trip&&S.trip.best>=13),
 A('xmas','Дух свята','Забери всі подарунки під ялинкою','СВЯТО','#43bb5a',()=>!!S.flags.xdeer),
 A('look','Модник','Вдягни шапку, окуляри й обновку','ШИК','#ff8fb0',()=>!!(S.look.hat&&S.look.eyes&&S.look.coat)),A('till','Касир','Забери виручку 30 разів','₴','#4cc36b',()=>(S.cnt.till||0)>=30),
 A('q14','Своя людина','Виконай 14 справ','14','#b8e986',()=>Object.values(S.q).filter(q=>q.s).length>=14),A('q28','Легенда району','Виконай усі справи','58','#b8e986',()=>QUESTS.every(q=>S.q[q.id]&&S.q[q.id].s)),A('all','Усе куплено','Купи все в «Житті»','ВСЕ','#ffc21a',()=>ITEMS.every(i=>S.owned[i.id]))
];
function checkAch(){for(const a of ACH){if(S.ach[a.id]||!a.test())continue;S.ach[a.id]=1;const c=Math.round(reward(Math.min(S.level,LAST))*.3);S.cash+=c;toast('Трофей: '+a.name+' (+'+uah(c)+')');Snd.sfx('goal');save();}}
let achTab=0;
function drawAch(){const n=ACH.filter(a=>S.ach[a.id]).length,el=$('#s-ach');el.innerHTML=`<div class="seg"><button data-seg="0" class="${achTab?'':'on'}">Трофеї</button><button data-seg="1" class="${achTab===1?'on':''}">Альбом${albBadge()?'<span class="dot">!</span>':''}</button><button data-seg="2" class="${achTab===2?'on':''}">Рекорди</button></div>`+(achTab===2?recordsHtml():achTab?albHtml():`<div class="hd"><h2>Трофеї</h2><span>${n} з ${ACH.length}</span></div><div class="ach">`+ACH.map(a=>`<div class="card ${S.ach[a.id]?'ready':'no'}">${S.ach[a.id]?a.badge:medal('?','#d8d2e2')}<b>${a.name}</b><small>${a.desc}</small></div>`).join('')+'</div>');}
$('#s-ach').addEventListener('click',e=>{const s=e.target.closest('[data-seg]');if(s){achTab=+s.dataset.seg;Snd.sfx('tap');drawAch();$('#s-ach').scrollTop=0;return;}albClick(e);});

/* ---------- налаштування ---------- */
const optHtml=()=>['music:Музика','sfx:Звуки','vib:Вібрація','lite:Легка графіка'].map(x=>{const[k,n]=x.split(':');return `<div class="opt">${n}<button class="sw" role="switch" data-o="${k}" aria-label="${n}" aria-checked="${!!S.opt[k]}"></button></div>`;}).join('');
function optWire(v){v.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o;S.opt[k]=!S.opt[k];b.setAttribute('aria-checked',S.opt[k]);applyOpt();save();Snd.wake();Snd.sfx('tap');if(k==='vib')View.buzz(30);});}
function applyOpt(){document.body.classList.toggle('lite',!!S.opt.lite);if(View.low!==!!S.opt.lite){View.low=!!S.opt.lite;View.fxSize();if(document.body.dataset.screen==='game')View.resize();}Snd.fxOn=S.opt.sfx;View.vib=S.opt.vib;Snd.setMusic(S.opt.music);}
function settings(){Snd.sfx('tap');modal({title:'Налаштування',html:optHtml(),ready:optWire,buttons:[{label:'Готово',cls:'pink'},{label:'Почати спочатку',cls:'ghost',fn:()=>modal({title:'Почати спочатку?',body:'Увесь прогрес зникне, і ти знову опинишся на лавці.',buttons:[{label:'Лишити як є'},{label:'Так, на лавку',cls:'pink',fn:()=>{const o=S.opt;S=fresh();S.opt=o;save();shownCash=0;mapKey='';drawTop();go('map');}}]})}]});}

/* ---------- старт ---------- */
document.addEventListener('click',e=>{
  Snd.wake();const n=e.target.closest('[data-go]'),l=e.target.closest('[data-lv]'),c=e.target.closest('[data-chest]');const cm=e.target.closest('[data-comic]');if(cm){Snd.sfx('tap');comic(+cm.dataset.comic);return;}
  if(n){Snd.sfx('tap');go(n.dataset.go);}else if(l){Snd.sfx('tap');openLevel(+l.dataset.lv);}
  else if(c){const ch=+c.dataset.chest,i=chestReady(S,ch);if(i<0){toast('Збирай зірки цього розділу, щоб відкрити скриню');return;}const r=openChest(S,ch,i);save();View.confetti(80);Snd.sfx('win');mapKey='';drawMap();modal({top:`<div style="width:130px;margin:auto">${CHEST}</div>`,title:'Скриня розділу',chips:chip(SPR.cash,'+'+uah(r.cash))+r.b.map(b=>chip(BOOST_ICO[b],'+1')).join(''),buttons:[{label:'Забрати'}]});}
});
let lastT=Date.now(),saveT=0;
setInterval(()=>{const n=Date.now(),dt=Math.min((n-lastT)/1000,5);lastT=n;S.cash+=income(S)*dt;saveT+=dt;tickTop();if(saveT>4){saveT=0;checkAch();if(syncDaily(S,new Date())&&document.body.dataset.screen==='map')playbar();if(!G.busy)save();if(document.body.dataset.screen!=='game')drawNav();if(document.body.dataset.screen==='life')drawTills();}},120);
addEventListener('resize',()=>{View.fxSize();if(document.body.dataset.screen==='game')View.resize();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
async function start(snap){
  let old=false;try{old=load(snap);}catch(e){S=fresh();}
  if(S.owned.partner&&!S.helpers.wife)S.helpers.wife=1;
  try{if(old)S.opt.music=localStorage.getItem('bomzh_snd')!=='0';}catch(e){}
  applyOpt();applySkin();shownCash=S.cash;syncQuests(S);syncDaily(S,new Date());drawTop();document.body.dataset.screen='map';drawMap();drawNav();tickTop();
  if(old){save();await ask({top:`<div class="eart" style="height:190px;overflow:hidden">${char(tier(S))}</div>`,title:'Гра оновилась!',body:`Гроші, покупки й трофеї на місці, ти на рівні ${S.level}. Тепер є мапа, справи, помічники й справжні боси. Можна йти далі або пройти новий шлях від лавки.`,buttons:[{label:'Продовжити',cls:'pink'},{label:'Почати з лавки',cls:'ghost',fn:()=>{const o=S.opt;S=fresh();S.opt=o;save();shownCash=0;mapKey='';drawTop();go('map');}}]});}
  else if(S.level>BILL&&!S.tut.sky){S.tut.sky=1;if(S.level>MOON)S.tut.gal=1;save();modal({top:`<div class="eart" style="height:170px;overflow:hidden">${scenery(8)}</div>`,title:'Дорога йде далі!',body:'Після острова чекають порт, завод ракет, Місяць, Марс і край галактики. П’ятдесят рівнів і п’ять босів.',buttons:[{label:'Поїхали!',cls:'pink'}]});}
  else if(S.level>MOON&&!S.tut.gal){S.tut.gal=1;save();modal({top:`<div class="eart" style="height:190px;overflow:hidden;display:block"><div style="height:760px;margin-top:-425px">${scenery(11)}</div></div>`,title:'Далі буде Марс!',body:'Два нові розділи: Марс і край галактики. Двадцять рівнів, портали, метеорити, гравітація навпаки й двоє босів.',buttons:[{label:'Поїхали!',cls:'pink'}]});}
  else if(!S.wins&&S.level===1)modal({top:`<div class="eart" style="height:220px;overflow:hidden">${char(0)}</div>`,title:'Лавка. Зима. Нуль гривень',body:'Далі тільки вгору. До мільярда лишилось якихось 70 рівнів.',buttons:[{label:'Встати з лавки',cls:'pink',fn:()=>openLevel(1)}]});
  else modeNews();
}
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>JSON.parse(JSON.stringify(S)));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data?hot.data:{});

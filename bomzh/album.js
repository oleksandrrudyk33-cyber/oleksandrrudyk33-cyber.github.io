'use strict';
/* Альбом вкладишів: за перемоги дають жуйку, у кожній вкладиш. Зібрана сторінка дає нагороду, повторки міняють. */
const sq=f=>()=>ART[f]().replace('viewBox="0 0 400 170"','viewBox="115 0 170 170"'),ba=i=>()=>bossFace(i),wh=k=>()=>WHO[k],it=k=>()=>ITEM_ICO[k];
const ALB=[
 {n:'Наш двір',lv:1,c:[['dog','Бублик','Гавкає лише у справах.',wh('dog')],['baba','Баба Галя','Знає все. Навіть те, чого ще не було.',wh('baba')],['luda','Тітка Люда','Кіоск, петарди, поради.',wh('luda')],['kolya','Коля','Ставить на тебе. Іноді виграє.',wh('kolya')],['cop','Дільничний','Бачив багато. Мовчить про все.',wh('cop')],['vasya','Дядько Вася','Три смужки на кросівках, чотири на документах.',wh('vasya')]]},
 {n:'Перші гроші',lv:5,c:[['bottles','Пляшки','З них усе почалось.',it('bottles')],['wash','Відро й ганчірка','Найчесніший бізнес на світлофорі.',it('wash')],['room','Кут у гуртожитку','Тепло. Сусід хропе в такт.',it('room')],['market','Місце на ринку','Торг починається о п’ятій ранку.',it('market')],['wallet','Гаманець','Той самий. Віддав чи ні, знаєш лише ти.',sq('wallet')],['stall','Перший ларьок','Запах чути за два квартали.',it('stall')]]},
 {n:'Дев’яності',lv:15,c:[['mmm','Сергій Пантелеймонович','300% за тиждень. Відсоток правди не вказано.',sq('mmm')],['coach','Коуч','Успіх до вівторка. Якого саме, не сказав.',sq('coach')],['racket','Хлопці в спортивках','Цікавляться, чи є дах.',sq('racket')],['merc','«Акула»','Паркується там, де захоче.',it('merc')],['tolik','Толік','Добрий. Якщо роздивитись.',wh('tolik')],['wed','Весілля','Танцювали навіть стільці.',sq('wedding')]]},
 {n:'Вороги й друзі',lv:30,c:[['b0','Охоронець ринку','Без довідки не пройдеш.',ba(0)],['b1','Інспекторка','Рахує краще за калькулятор.',ba(1)],['b3','Дзюдоїст','Вклоняється перед кидком.',ba(3)],['b4','Банкір-крокодил','Посміхається всіма зубами.',ba(4)],['b5','Олігарх Сергійович','Мільярд із неба. Ну, майже.',ba(5)],['b6','Аудитор','Усі документи. Усі.',ba(6)]]},
 {n:'Велике життя',lv:50,c:[['mall','Торговий центр','Ескалатор працює. Буває.',it('mall')],['bank','Власний банк','Кредит собі не даєш із принципу.',it('bank')],['island','Острів','Одна пальма, нуль сусідів.',it('island')],['pic','«Голуб дивиться на гори»','Шедевр. Голуб підтверджує.',sq('auction')],['star','Зірка кліпу','Три секунди слави.',sq('clip')],['cat','Кіт у коробці','Партнер по бізнесу.',sq('catbox')]]},
 {n:'Вище неба',lv:71,c:[['port','Порт','Чайки в комплекті.',it('port')],['zoya','Зоя з порту','Накладна завжди при ній.',wh('zoya')],['robot','Робот-контролер','Брак: 0. Гордості: 100.',ba(8)],['ship','«Шаурма-1»','Перший політ із соусом.',it('ship')],['alien','Зелений клієнт','Три порції, і без цибулі.',sq('alien')],['emp','Кіт-імператор','Місяць його. Ти в гостях.',ba(9)]]}
];
ALB.forEach((s,i)=>s.c.forEach(c=>c.id=i+c[0]));
const ALB_N=ALB.reduce((a,s)=>a+s.c.length,0),SWAP=5;
const alb=()=>S.alb||(S.alb={p:Math.min(30,Math.max(0,S.level-1)),c:{},got:{},nw:{}}),albHave=()=>Object.keys(alb().c).length,albDup=()=>Object.values(alb().c).reduce((a,n)=>a+n-1,0)-(alb().sp||0);
const albPool=()=>ALB.filter(s=>S.level>=s.lv||S.level>LAST).flatMap(s=>s.c);
const addGum=n=>{alb().p+=n;return n;};
const GUM=`<svg viewBox="0 0 100 100"><path d="M12 34 L4 24 L18 26 L16 14 L28 24 H72 L84 14 L82 26 L96 24 L88 34 V68 L96 78 L82 75 L84 88 L72 77 H28 L16 88 L18 75 L4 78 L12 68Z" fill="#ff4a80" ${st(5)}/><rect x="22" y="36" width="56" height="30" rx="8" fill="#fff" ${st(4)}/>${`<text x="50" y="58" text-anchor="middle" font-family="Rubik,Arial" font-weight="900" font-size="18" fill="#2f6fe0">БОМ!</text>`}</svg>`;
const albBadge=()=>alb().p+ALB.filter((s,i)=>!alb().got[i]&&s.c.every(c=>alb().c[c.id])).length+(albDup()>=SWAP&&albMiss().length?1:0);
const albMiss=()=>albPool().filter(c=>!alb().c[c.id]);
function albHtml(){
  const a=alb(),d=albDup(),m=albMiss().length;let h=`<div class="hd"><h2>Альбом вкладишів</h2><span>${albHave()} з ${ALB_N}</span></div><div class="card gum"><div class="pic">${GUM}</div><div><h3>${a.p?`Жуйок: ${a.p}`:'Жуйки скінчились'}</h3><p>${a.p?'У кожній один вкладиш.':'Дають за нові рівні, рівень дня й «Годину пік».'}</p></div><div class="act"><button class="btn sm" data-gum ${a.p?'':'disabled'}>Розгорнути</button><button class="btn sm ghost" data-swap ${d>=SWAP&&m?'':'disabled'}>Обмін ${d}/${SWAP}</button></div></div>`;
  ALB.forEach((s,i)=>{const open=S.level>=s.lv,n=s.c.filter(c=>a.c[c.id]).length,full=n===s.c.length;
    h+=`<div class="hd"><h2 style="font-size:18px">${s.n}</h2><span>${open||n?n+' з '+s.c.length:'з рівня '+s.lv}</span></div><div class="alb">${s.c.map(c=>a.c[c.id]?`<button class="ins ${a.nw[c.id]?'nw':''}" data-ins="${c.id}"><i>${c[3]()}</i><b>${c[1]}</b>${a.c[c.id]>1?`<em>×${a.c[c.id]}</em>`:''}</button>`:`<div class="ins no"><i>?</i><b>&nbsp;</b></div>`).join('')}</div>`;
    if(full&&!a.got[i])h+=`<button class="btn" data-set="${i}">Забрати за сторінку</button>`;});
  return h;
}
const insBig=c=>`<div class="insb"><i>${c[3]()}</i><b>${c[1]}</b></div>`;
function gumOpen(swap){
  const a=alb();let c,first;
  if(swap){const m=albMiss();if(albDup()<SWAP||!m.length)return;a.sp=(a.sp||0)+SWAP;c=m[rnd(m.length)];}else{if(!a.p)return;a.p--;const l=albPool();c=l[rnd(l.length)];}
  first=!a.c[c.id];a.c[c.id]=(a.c[c.id]||0)+1;if(first)a.nw[c.id]=1;if(!swap)count(S,'gum');save();checkAch();Snd.sfx('paper');setTimeout(()=>{Snd.sfx(first?'win':'coin');if(first)View.confetti(40);},260);
  const more=!swap&&a.p>0,re=()=>{if(document.body.dataset.screen==='ach')drawAch();drawNav();};
  modal({title:first?'Новий вкладиш!':'Повторка',top:insBig(c),body:c[2]+(first?'':` Повторок для обміну: ${albDup()}.`),buttons:(more?[{label:`Ще одну (${a.p})`,cls:'pink',fn:()=>gumOpen()}]:[]).concat([{label:'До альбому',cls:more?'ghost':'pink',fn:re}])});
}
function albClick(e){
  const t=e.target.closest('[data-gum],[data-swap],[data-ins],[data-set]');if(!t)return false;const a=alb();
  if(t.dataset.gum!==undefined)gumOpen();else if(t.dataset.swap!==undefined)gumOpen(1);
  else if(t.dataset.ins){const c=ALB.flatMap(s=>s.c).find(x=>x.id===t.dataset.ins);delete a.nw[c.id];t.classList.remove('nw');save();Snd.sfx('tap');modal({top:insBig(c),body:c[2],buttons:[{label:'Гарний!'}]});}
  else{const i=+t.dataset.set;if(a.got[i]||!ALB[i].c.every(c=>a.c[c.id]))return true;a.got[i]=1;const all=ALB.every((_,k)=>a.got[k]),cash=Math.round(reward(Math.min(S.level,LAST))*3),b=['hammer','rocket','shuffle','moves'].concat(i>2?['rocket','moves']:[]);S.cash+=cash;b.forEach(x=>S.boost[x]++);if(all)S.flags.album=1;save();Snd.sfx('win');View.confetti(150);checkAch();
    modal({title:all?'Альбом зібрано!':'Сторінку зібрано!',top:`<div class="insr">${ALB[i].c.map(c=>`<i>${c[3]()}</i>`).join('')}</div>`,body:all?'Уся школа заздрить. Золоті окуляри вже в гардеробі.':'«'+ALB[i].n+'»: усі шість на місці.',chips:chip(SPR.cash,'+'+uah(cash))+Object.entries(b.reduce((o,x)=>(o[x]=(o[x]||0)+1,o),{})).map(([x,n])=>chip(BOOST_ICO[x],'+'+n)).join(''),buttons:[{label:'Клас!',cls:'pink',fn:()=>{drawAch();drawNav();}}]});}
  return true;
}

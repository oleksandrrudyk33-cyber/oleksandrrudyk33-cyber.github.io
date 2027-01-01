'use strict';
/* Комікси між розділами: три кадри, що з'являються один за одним. Тло й будівлі беремо з двору. */
const COMIC=(()=>{
  /* хто з ким: стоять на лінії землі, x рахуємо від лівого краю кадру (ширина 300) */
  const P={baba:{jacket:'#ff9a3d',pants:'#6b4de0',cap:'#e8336d'},wife:{dress:true,jacket:'#ff8fb0',hair:'#6b3f1d'},vasya:{jacket:'#2f9e44',cap:'#6b4de0',mustache:true},tolik:{jacket:'#1d1d2b',bald:true,glasses:true,chain:true},hacker:{jacket:'#4a30b5',hair:'#c4702c'},kolya:{jacket:'#2f6fe0',hair:'#3a2a1a'},zoya:{jacket:'#ff7a3d',cap:'#ffc21a',hair:'#8a3f2b'}};
  const who=(k,x,o)=>k==='dog'?YARD.FIG.dog(x):k==='cat'?`<svg x="${x-22}" y="${GY-14}" width="44" height="40" viewBox="8 8 84 84">${SPR.cat.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`:person(x,GY+26,.78,Object.assign({},typeof k==='number'?BOSSES[k].o:P[k],o));
  const hero=(x,t)=>`<svg x="${x-44}" y="${GY-72}" width="88" height="101" viewBox="0 0 200 230">${char(t,{bare:1})}</svg>`;
  /* f: {z квартал, x зсув у кварталі, it куплене, a [[хто,x]], h x героя, t вигляд, say [x,слова], k збільшення} */
  const wrapT=(s,n)=>{const o=[''];for(const w of s.split(' ')){const l=o[o.length-1];if((l+' '+w).trim().length>n)o.push(w);else o[o.length-1]=(l+' '+w).trim();}return o;};
  function frame(f){
    const x0=(f.z-1)*YW+(f.x||0),id='cm'+(f.z*1000+(f.x||0)+(f.it||[]).length);
    let s=YARD.back(f.z).replace(/yd(\d)/g,id+'$1');if(f.x>100&&f.z<7)s+=`<g transform="translate(${YW-1} 0)">${s}</g>`;
    for(const i of f.it||[])s+=YARD.P[i][2];
    s+=`<g transform="translate(${x0} 0)">`;for(const [k,x,o] of f.a||[])s+=who(k,x,o);if(f.h!==undefined)s+=hero(f.h,f.t);if(f.extra)s+=f.extra;
    if(f.say){const [x,w]=f.say,l=wrapT(w,19),W_=Math.max(...l.map(q=>q.length))*8.3+20,H_=l.length*17+13,y=f.sy||112,cx=Math.max(W_/2+6,Math.min(294-W_/2,x));
      s+=`<path d="M${x-7} ${y+H_/2-4} L${x+(f.tail||2)} ${y+H_/2+17} L${x+9} ${y+H_/2-4}Z" fill="#fff" ${st(3.5)}/><rect x="${cx-W_/2}" y="${y-H_/2}" width="${W_}" height="${H_}" rx="12" fill="#fff" ${st(3.5)}/><path d="M${x-4} ${y+H_/2-3} H${x+6}" stroke="#fff" stroke-width="6"/>${l.map((q,i)=>txt(cx,y-H_/2+20+i*17,q,14)).join('')}`;}
    return `<svg viewBox="${x0} 74 300 168" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s}</g></svg>`;
  }
  return {frame};
})();
const STORY={
 2:[{z:1,x:0,h:150,t:0,a:[['dog',220]],it:['bottles'],cap:'Охоронець більше не ганяє тебе з лавки. Тепер він вітається.'},
    {z:1,x:60,h:214,t:0,it:['wash'],a:[['dog',50]],say:[60,'Гав! Є робота!'],sy:118,cap:'Бублик знайшов на світлофорі відро й ганчірку.'},
    {z:1,x:100,h:60,t:1,it:['wash','room'],say:[66,'Мені вистачить!'],sy:116,cap:'Перша машина, перші чесні копійки. Ввечері вже є де спати.'}],
 3:[{z:2,x:0,a:[[1,214]],h:100,t:1,it:['courses'],say:[206,'Усе чисто. Дивно…'],sy:104,cap:'Інспекторка тричі перерахувала твої копійки й пішла ні з чим.'},
    {z:2,x:90,a:[['vasya',60]],h:206,t:1,it:['market'],say:[70,'Сумки бачиш? Носи!'],sy:104,cap:'На ринку дядько Вася шукав когось із міцною спиною.'},
    {z:2,x:180,h:150,t:2,a:[['wife',240]],it:['market'],say:[232,'Мені ось ту, синю'],sy:104,cap:'За місяць ти вже знав, що продається найкраще. І хто приходить щосереди.'}],
 4:[{z:3,x:0,a:[[2,80]],h:220,t:2,it:['stall'],say:[92,'Сміття, а не ларьок'],sy:104,cap:'Конкурент сміявся рівно до обіду.'},
    {z:3,x:10,a:[['baba',232],['kolya',284]],h:60,t:3,it:['stall'],say:[226,'Мені з подвійним!'],sy:104,cap:'В обід черга стояла до самого вокзалу.'},
    {z:3,x:120,a:[['tolik',200]],h:90,t:3,it:['diploma'],say:[192,'Гарне місце. Тихе?'],sy:104,cap:'А ввечері прийшов Толік. Не по шаурму.'}],
 5:[{z:3,x:200,a:[[3,90]],h:220,t:3,it:['boss'],say:[92,'Нічия. Поважаю.'],sy:104,cap:'Дзюдоїст вклонився і попросив знижку. Отримав.'},
    {z:4,x:0,a:[['hacker',212]],h:110,t:4,it:['chain'],say:[204,'Я написав програму'],sy:104,cap:'Сергійко порахував: з одного ларька можна зробити три.'},
    {z:4,x:160,h:190,t:4,a:[['wife',246]],it:['merc'],say:[238,'А це що за колір?'],sy:104,cap:'Малиновий піджак шили три дні. Помітно його за три квартали.'}],
 6:[{z:4,x:190,a:[[4,80]],h:220,t:4,it:['import'],say:[88,'Ви… все віддали?!'],sy:104,cap:'Банкір вперше бачив, щоб борг повернули раніше.'},
    {z:5,x:20,a:[['baba',230]],h:120,t:5,it:['restaurant','mall'],say:[222,'Ноги витирайте!'],sy:104,cap:'У центрі міста тебе ніхто не чекав. Крім баби Галі з мітлою.'},
    {z:5,x:90,h:210,t:5,a:[['dog',80]],it:['mall'],say:[196,'Звідси видно вокзал'],sy:104,cap:'Із даху видно вокзал. І маленьку лавку поруч.'}],
 7:[{z:5,x:110,a:[[5,90]],h:220,t:5,it:['startup'],say:[98,'Як ти це робиш?'],sy:104,cap:'Олігарх довго мовчав, а потім попросив автограф.'},
    {z:6,x:0,a:[['tolik',218],['hacker',270]],h:80,t:5,it:['bank'],say:[210,'Шеф, місця мало'],sy:104,cap:'Гроші вже не влазили в сейф. Толік носив їх відрами.'},
    {z:6,x:100,h:60,t:5,a:[['wife',116]],it:['island'],say:[112,'Оцей. Із пальмою.'],sy:104,cap:'Дружина поклала на стіл мапу й поставила палець на острів.'}],
 8:[{z:6,x:90,h:60,t:6,a:[['dog',140]],it:['island'],say:[62,'Ну, і що далі?'],sy:104,cap:'Мільярд є, острів є. На третій день стало нудно.'},
    {z:7,x:10,a:[['zoya',190]],h:96,t:6,it:['port'],say:[184,'Порт продається'],sy:104,cap:'Зоя подзвонила сама. Сказала, що чайки теж у комплекті.'},
    {z:7,x:10,a:[['vasya',236],['zoya',180]],h:96,t:6,it:['port'],say:[228,'Пенсія? Не чув.'],sy:104,cap:'Дядько Вася приїхав першим рейсом. Із сумками.'}],
 9:[{z:7,x:0,a:[[7,80]],h:210,t:6,it:['port'],say:[90,'Накладна в порядку'],sy:104,cap:'Начальниця порту вперше в житті усміхнулась. Чайки злякались.'},
    {z:7,x:90,a:[['hacker',60]],h:220,t:6,it:['factory'],say:[72,'А якщо вище?'],sy:104,cap:'Сергійко намалював на серветці ракету. З місцем для мангала.'},
    {z:7,x:120,a:[['baba',60],['tolik',240]],h:150,t:6,it:['factory','ship'],say:[72,'Тільки без пилюки!'],sy:104,cap:'Так на околиці міста з’явився завод. Дуже чистий.'}],
 10:[{z:7,x:100,a:[[8,70]],h:214,t:6,it:['factory','ship'],say:[82,'Брак: 0. Пишаюсь.'],sy:104,cap:'Робот-контролер поставив печатку. І, здається, пустив сльозу мастила.'},
    {z:7,x:100,h:60,t:7,a:[['dog',250]],it:['ship'],say:[72,'Поїхали!'],sy:112,cap:'Скафандр сів ідеально. Бублику теж купили, але він проти.'},
    {moon:1,h:90,t:7,a:[['cat',190],['cat',240]],say:[196,'Мяу?'],sy:128,cap:'На Місяці вже хтось жив. І дивився так, наче чекав на вечерю.'}],
 11:[{moon:1,h:84,t:7,a:[[9,214]],say:[206,'Мур. Домовились.'],sy:104,cap:'Кіт-імператор підписав мир. Умова одна: шаурма без цибулі.'},
    {z:8,x:0,h:210,t:7,a:[['hacker',60]],it:['mars'],say:[72,'Там помідори!'],sy:104,cap:'Сергійко знайшов на Марсі воду. І одразу посадив помідори.'},
    {z:8,x:0,h:60,t:7,a:[['baba',150],['dog',232]],it:['mars'],say:[142,'Оце так пилюка…'],sy:104,cap:'Баба Галя подивилась на Марс і мовчки дістала велику мітлу.'}],
 12:[{z:8,x:0,a:[[10,80]],h:214,t:7,it:['mars'],say:[90,'Пил… його нема!'],sy:104,cap:'Завгосп Марса шукав свій інвентарний пил. Баба Галя відвела очі.'},
    {z:8,x:100,a:[['zoya',60],['vasya',236]],h:180,t:7,it:['gate'],say:[72,'Уже доставлено!'],sy:104,cap:'Зоя налагодила портал. Тепер замовлення приходить раніше, ніж його зробили.'},
    {z:8,x:100,h:70,t:8,a:[['wife',150],['dog',236]],it:['galaxy'],say:[142,'А там що світиться?'],sy:104,cap:'Дружина показала на край галактики. Там іще не було жодного ларька.'}]
};
/* кадр на самому Місяці: свого кварталу він не має */
function moonSvg(f){
  const stars=[[20,90],[60,110],[110,84],[150,120],[210,88],[270,100],[285,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('');
  return COMIC.frame(Object.assign({z:7,x:0,extra:''},f)).replace(/(<svg viewBox="2400 74 300 168"[^>]*>)[\s\S]*?(<g transform="translate\(2400 0\)">)/,(_,a,b)=>a+`<g transform="translate(2400 0)"><rect y="70" width="300" height="180" fill="#1b1740"/>${stars}<circle cx="44" cy="120" r="24" fill="#4fb4ff" ${st(4)}/><path d="M30 112 q8 -10 16 -4 q4 10 -6 12 q-10 2 -10 -8 M50 128 q8 -4 12 2 q-4 8 -12 6Z" fill="#5fd13a"/><path d="M0 ${GY-4} Q150 ${GY-22} 300 ${GY-4} V250 H0Z" fill="#cfcbe2" ${st(4)}/><ellipse cx="140" cy="${GY+18}" rx="20" ry="6" fill="#b9b2d2"/><ellipse cx="266" cy="${GY+8}" rx="14" ry="4" fill="#b9b2d2"/></g>`+b);
}
function comic(ch){
  const l=STORY[ch];if(!l)return Promise.resolve();
  return new Promise(r=>{let n=1;const v=modal({title:CHAPTERS[ch-1].n,html:`<div class="comic">${l.map((f,i)=>`<figure class="${i?'hid':''}">${f.moon?moonSvg(f):COMIC.frame(f)}<figcaption>${f.cap}</figcaption></figure>`).join('')}</div>`,
    buttons:[{label:'Далі',cls:'pink',keep:1,fn:()=>{const fs=v.querySelectorAll('.comic figure');if(n<fs.length){fs[n].classList.remove('hid');Snd.sfx('step',n);n++;fs[n-1].scrollIntoView({block:'nearest',behavior:'smooth'});if(n===fs.length)v.querySelector('.mbtns .btn').textContent='Уперед!';return;}Snd.sfx('tap');v.remove();r();}}]});});
}

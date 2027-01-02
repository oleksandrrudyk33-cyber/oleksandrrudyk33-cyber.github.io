'use strict';
/* Човникова ходка: нескінченний забіг зупинками. Зекономлені ходи їдуть далі, після кожної зупинки одна знахідка з трьох. */
const TRIP_MIN=12,TMED=[4,8,13],TRIP_BANK=5,TRIP_K={g:.66,m:.53,h:.03,q:.01,cap:12,bh:120,bk:40,bq:20};
const CITIES=['Вінниця','Хмельницький','Тернопіль','Львів','Мостиська','Перемишль','Краків','Варшава','Берлін','Чоп','Будапешт','Белград','Софія','Стамбул','Батумі','Дубай','Делі','Бангкок','Гуанчжоу','Владивосток'];
CITIES[19]='Сеул';
const isCustoms=d=>(d+1)%5===0;
const stopName=d=>isCustoms(d)?'Митниця':CITIES[d%CITIES.length];
/* max: скільки разів можна взяти; w: як часто трапляється; min: з якої зупинки */
const PERKS=[
 {id:'bag',n:'Картата сумка',d:'+2 ходи на кожній зупинці',max:4,w:3},
 {id:'thermos',n:'Термос чаю',d:'+7 ходів просто зараз',max:99,w:3},
 {id:'rocket',n:'Ракетниця',d:'Ракета на старті кожної зупинки',max:2,w:3},
 {id:'bomb',n:'Ящик петард',d:'Петарда на старті кожної зупинки',max:2,w:3},
 {id:'bird',n:'Клітка з голубами',d:'Голуб на старті кожної зупинки',max:3,w:3},
 {id:'disco',n:'Магнітофон',d:'Диско-куля на старті через раз',max:1,w:1,min:2},
 {id:'calc',n:'Калькулятор',d:'Товару треба на 8% менше',max:4,w:3},
 {id:'cop',n:'Знайомий митник',d:'Митники на чверть слабші',max:2,w:2},
 {id:'watch',n:'Годинник «Монтана»',d:'Кожен шостий хід не рахується',max:1,w:2},
 {id:'casc',n:'Гумова резинка',d:'Каскад ×4 повертає хід',max:1,w:2},
 {id:'whistle',n:'Свисток',d:'Помічник заряджається вдвічі швидше',max:1,w:2,help:1},
 {id:'tape',n:'Скотч',d:'Зі старту зникають три перешкоди',max:2,w:2,min:3},
 {id:'money',n:'Валюта в шкарпетці',d:'+40% до виручки ходки',max:3,w:2},
 {id:'life',n:'Запасна сумка',d:'Один раз рятує: +8 ходів, коли ходи скінчились',max:2,w:1,min:2},
 {id:'t0',n:'Гаманець',d:'Монет треба вдвічі менше',max:1,w:1},
 {id:'t1',n:'Спеції зі Стамбула',d:'Шаурми треба вдвічі менше',max:1,w:1},
 {id:'t2',n:'Словник',d:'Книжок треба вдвічі менше',max:1,w:1},
 {id:'t3',n:'Антена',d:'Пейджерів треба вдвічі менше',max:1,w:1},
 {id:'gift',n:'Подарунковий набір',d:'Молоток, ракета й ходи для звичайних рівнів',max:3,w:1}
];
const CUSTOMS={n:'Митник',bg:'#b8e0ff',tip:'Шукає зайве в сумках',o:{jacket:'#2f7d3e',pants:'#24153a',cap:'#2f7d3e',mustache:true,tie:'#24153a'}};
/* налаштування зупинки; rnd зерновий, щоб повтор давав те саме поле */
function tripCfg(run,rnd,lc,maps){
  const d=run.d,p=id=>run.p[id]||0,start=[];let c;
  for(let i=0;i<p('rocket');i++)start.push('r');for(let i=0;i<p('bomb');i++)start.push('bomb');for(let i=0;i<p('bird');i++)start.push('bird');if(p('disco')&&d%2===0)start.push('disco');
  if(isCustoms(d)){const k=(d+1)/5;c={L:0,kind:'trip',map:maps.arenaR,goals:[],colors:5,moves:12,boss:Object.assign({calm:1,every:4,atk:['box','chain','debt','press','lure','rock'][(k-1)%6],weak:Math.floor(rnd()*5),hp:Math.round((TRIP_K.bh+k*TRIP_K.bk+k*k*TRIP_K.bq)*(1-.25*p('cop')))},CUSTOMS)};}
  else{
    const lo=2+d*4;let L=0,t=0;do{L=Math.max(3,Math.min(119,Math.round(lo+rnd()*9)));if(L>=119)L=70+Math.floor(rnd()*50);c=lc(L);}while((c.boss||c.goals.some(g=>g.k==='bag'))&&t++<40);
    const hard=1+d*TRIP_K.h+d*d*TRIP_K.q,txt=c.map.join('');c.kind='trip';c.goals=c.goals.map(g=>{let n=g.need;if(/^t\d/.test(g.k)){n=n*TRIP_K.g*hard*Math.pow(.92,p('calc'))*(p(g.k)?.5:1);return{k:g.k,need:Math.max(4,Math.round(n))};}
      n=txt.split('').filter(x=>({box:'bBS',ice:'iIj',chain:'cj',debt:'d',cont:'01234',cat:'kK'}[g.k]||'').includes(x)).length;if(g.need)n=Math.min(n||g.need,g.need);return{k:g.k,need:Math.max(1,Math.ceil(n*.5))};});
    c.moves=Math.round(c.moves*TRIP_K.m);
  }
  c.moves+=p('bag')*2+Math.min(TRIP_K.cap,Math.max(0,run.bank));c.start=start;return c;
}
/* скотч: прибирає кілька перешкод на старті, не чіпаючи тих, що в цілі */
function tripTape(B,n,rnd){const l=[];for(let i=0;i<W*H;i++)if(B.box[i]||B.chain[i]||B.ice[i]||B.debt[i])l.push(i);for(let k=0;k<n&&l.length;k++){const i=l.splice(Math.floor(rnd()*l.length),1)[0],g=B.box[i]?'box':B.debt[i]?'debt':B.chain[i]?'chain':'ice',was=B.box[i]||B.debt[i];B[g][i]=0;if(was&&!B.t[i])B.t[i]={id:B.uid++,t:Math.floor(rnd()*B.colors),sp:null};B.goal(g,1);}}
function tripPerks(run,rnd,helper){
  const pool=PERKS.filter(x=>(run.p[x.id]||0)<x.max&&run.d>=(x.min||0)&&(!x.help||helper)),out=[];
  while(out.length<3&&pool.length){let s=pool.reduce((a,x)=>a+x.w,0)*rnd(),i=0;while((s-=pool[i].w)>0&&i<pool.length-1)i++;out.push(pool.splice(i,1)[0].id);}
  return out;
}
function tripTake(run,id){run.p[id]=(run.p[id]||0)+1;if(id==='thermos')run.bank+=7;}
/* ходи за умовами знахідок після кожного ходу */
function tripExtra(run,waves){let n=0;run.tn=(run.tn||0)+1;if(run.p.watch&&run.tn%6===0)n++;if(run.p.casc&&waves>=4)n++;return n;}
const tripNew=()=>({d:0,bank:TRIP_BANK,p:{},seed:Math.floor(Math.random()*1e9),tries:0,cash:0,tn:0,off:null});

/* ---------- малюнки й екрани ---------- */
const TRIP_ICO=`<svg viewBox="0 0 100 100"><path d="M8 30 Q8 18 20 18 H80 Q92 18 92 30 V72 H8Z" fill="#3cc8ff" ${st(6)}/><path d="M16 28 H40 V46 H16Z M46 28 H66 V46 H46Z M72 28 H84 V60 H72Z" fill="#fff6dd" ${st(4)}/><path d="M8 54 H70 V64 H8Z" fill="#e8336d"/><path d="M28 18 V6 H72 V18Z" fill="#f4f1ff" ${st(5)}/><path d="M36 6 V18 M46 6 V18 M56 6 V18 M66 6 V18 M28 12 H72" stroke="#e8336d" stroke-width="3"/><circle cx="28" cy="76" r="12" fill="#2b2b3d" ${st(5)}/><circle cx="74" cy="76" r="12" fill="#2b2b3d" ${st(5)}/><circle cx="28" cy="76" r="4" fill="#fff"/><circle cx="74" cy="76" r="4" fill="#fff"/></svg>`;
const PICO=(()=>{const g=a=>`<svg viewBox="0 0 100 100" aria-hidden="true">${a}</svg>`,in_=(s,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100">${s.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`;
 return {bag:SPR.bag,rocket:SPR.v,bomb:SPR.bomb,bird:SPR.bird,disco:SPR.disco,t0:SPR.t0,t1:SPR.t1,t2:SPR.t2,t3:SPR.t3,
 thermos:g(`<path d="M32 30 H68 V88 Q68 94 62 94 H38 Q32 94 32 88Z" fill="#e8336d" ${st(5)}/><path d="M28 30 V14 Q28 8 34 8 H66 Q72 8 72 14 V30Z" fill="#dfe8ee" ${st(5)}/><path d="M32 48 H68 M32 62 H68 M44 30 V94 M57 30 V94" stroke="#24153a" stroke-width="3" opacity=".5"/>`),
 calc:g(`<rect x="20" y="8" width="60" height="84" rx="8" fill="#4a5568" ${st(5)}/><rect x="29" y="17" width="42" height="17" fill="#b8e986" ${st(4)}/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${29+c*15}" y="${43+r*15}" width="11" height="10" rx="2" fill="${c===2&&r===2?'#e8336d':'#fff'}" ${st(2.5)}/>`).join('')).join('')}`),
 cop:g(`<path d="M12 46 Q16 16 50 14 Q84 16 88 46 L78 58 H22Z" fill="#2f7d3e" ${st(5)}/><path d="M20 58 Q50 76 80 58 L86 70 Q50 92 14 70Z" fill="#24153a" ${st(5)}/><path d="M50 24 L55 34 L66 35 L58 43 L60 54 L50 48 L40 54 L42 43 L34 35 L45 34Z" fill="#ffc21a" ${st(3.5)}/>`),
 watch:g(`<path d="M34 6 H66 L70 30 H30Z M30 70 H70 L66 94 H34Z" fill="#2b2b3d" ${st(5)}/><rect x="18" y="26" width="64" height="48" rx="12" fill="#cfd8e6" ${st(5)}/><rect x="27" y="35" width="46" height="30" rx="4" fill="#b8e986" ${st(4)}/><path d="M36 42 V58 M48 46 V47 M48 54 V55 M56 42 H64 V50 H56 V58 H65" fill="none" ${st(4)}/>`),
 casc:g(`<rect x="12" y="34" width="76" height="40" rx="5" fill="#ff8fb0" ${st(5)} transform="rotate(-8 50 54)"/><path d="M34 32 L38 76" stroke="#24153a" stroke-width="4"/><text x="61" y="62" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="900" font-size="24" fill="#fff" stroke="#24153a" stroke-width="5" paint-order="stroke" transform="rotate(-8 61 54)">×4</text>`),
 whistle:g(`<path d="M34 36 H90 V54 H66 Q66 86 38 86 Q12 84 12 60 Q14 38 34 36Z" fill="#ffc21a" ${st(5)}/><circle cx="38" cy="61" r="12" fill="#24153a"/><path d="M58 24 V14 M72 26 L80 16 M44 26 L38 16" ${st(6)}/>`),
 tape:g(`<circle cx="46" cy="50" r="36" fill="#e6c27a" ${st(5)}/><circle cx="46" cy="50" r="17" fill="#fff6dd" ${st(5)}/><path d="M46 86 H92 V70 H76" fill="#f3dca4" ${st(5)}/>`),
 money:g(`<path d="M30 8 H62 V50 Q64 58 78 66 Q90 74 84 86 Q78 94 62 92 L34 82 Q26 78 28 66Z" fill="#fff" ${st(5)}/><path d="M30 18 H62 M30 28 H62" stroke="#e8336d" stroke-width="6"/>${in_(SPR.cash,34,44,38)}`),
 life:g(`<path d="M18 36 H82 L88 90 H12Z" fill="#8d6bff" ${st(5)}/><path d="M34 36 V24 Q34 10 50 10 Q66 10 66 24 V36" fill="none" ${st(6)}/><path d="M50 78 L32 62 Q28 50 38 48 Q46 48 50 56 Q54 48 62 48 Q72 50 68 62Z" fill="#ff4a80" ${st(4)}/>`),
 gift:g(`<rect x="14" y="42" width="72" height="48" fill="#3cc8ff" ${st(5)}/><rect x="8" y="28" width="84" height="18" fill="#8fe3ff" ${st(5)}/><path d="M50 28 V90" stroke="#e8336d" stroke-width="13"/><path d="M50 28 Q26 26 28 12 Q40 4 50 28 Q60 4 72 12 Q74 26 50 28Z" fill="#e8336d" ${st(5)}/>`)};
})();
const perk=id=>PERKS.find(x=>x.id===id);
const tripS=()=>S.trip||(S.trip={best:0,med:0,all:0,day:'',n:0,run:null});
const tripLeft=()=>{const R=tripS();return Math.max(0,3-(R.day===new Date().toDateString()?R.n:0));};
/* дорога: попередня зупинка, ця й кілька наступних */
const tripRoad=d=>{const a=Math.max(0,d-1);return `<div class="trw">${[0,1,2,3,4].map(i=>{const k=a+i;return `<div class="${k<d?'done':k===d?'now':''} ${isCustoms(k)?'cus':''}"><i>${k<d?'✓':k+1}</i><small>${stopName(k)}</small></div>`;}).join('')}</div>`;};
const perkList=r=>Object.keys(r.p).map(id=>`<div class="pkl"><span class="ico">${PICO[id]}</span><p><b>${perk(id).n}${r.p[id]>1?' ×'+r.p[id]:''}</b><br>${perkD(perk(id))}</p></div>`).join('');
function openTrip(){
  const R=tripS(),r=R.run,left=tripLeft();Snd.sfx('tap');
  if(r)return modal({title:'Ходка триває',html:tripRoad(r.d)+perkList(r),body:`Далі ${isCustoms(r.d)?'митниця':stopName(r.d)}. У запасі ${r.bank} ${plural(r.bank,'хід','ходи','ходів')}.`,buttons:[{label:'Поїхали далі',cls:'pink',fn:tripGo},{label:'Завершити ходку',cls:'ghost',fn:()=>tripEnd(true)}]});
  modal({title:'Човникова ходка',html:`<div class="meds">${TMED.map((n,i)=>`<div class="${R.med>i?'on':''}">${ico(medalSvg(R.med>i?i+1:0))}<b>${n}</b></div>`).join('')}</div>`,
body:`Ринок за ринком, поки вистачає ходів. Зекономлені їдуть далі (до ${TRIP_K.cap}), а після зупинки береш одну знахідку з трьох.${R.best?' Рекорд: '+R.best+'.':''}`,
    chips:chip(SPR.cash,left?'повна виручка: ще '+left:'виручка ×0,3 до завтра'),
    buttons:[{label:'В дорогу!',cls:'pink',fn:()=>{R.run=tripNew();save();tripGo();}},{label:'Потім',cls:'ghost'}]});
}
const TSCN=[2,3,1,4,8,5,6,9,7];
async function tripGo(){
  const r=tripS().run;if(!r)return;
  if(r.off)return tripPick();
  if(r.tries){r.bank=Math.max(0,r.bank-3);toast('Запізнились на автобус: −3 ходи');}r.tries++;save();
  const L=Math.min(S.level,LAST),rnd=rngFrom(r.seed+r.d*977+(r.tries-1)*31),cfg=tripCfg(r,rnd,levelCfg,MAPS);
  Object.assign(G,{rush:null,pz:null,raid:false,day:false,L,cont:0,ch:G.trip===r?G.ch:0,boosted:true,active:false,busy:false,earned:[0,0,0,0],tut:null,cfg,shown:{},sent:{}});G.trip=r;
  $('#mv small').textContent='ходи';$('#mid').className='mid';$('#stage').classList.remove('rs');
  const B=G.B=new Board(cfg,rnd);if(r.p.tape)tripTape(B,r.p.tape*3,rnd);G.max=B.moves;for(const g of B.goals)G.shown[g.k]=g.have;G.hp=B.boss?B.boss.hp:0;
  await View.ready;
  await wipe(()=>{document.body.dataset.screen='game';paint($('#gbg'),TSCN[r.d%TSCN.length],1);drawHud();$('#glvl').textContent=(r.d+1)+'. '+stopName(r.d);View.resize();});
  Snd.song=TSCN[r.d%TSCN.length];Snd.mode=B.boss?'boss':'game';
  if(B.boss){Snd.sfx('boss');say('Що в сумках?');}else say(['Розкладаємось!','Підходьте, не соромтесь!','Ще теплий товар!','Торг доречний!'][rnd2(4)]);
  await View.load(B);G.active=true;G.idle=Date.now();charge();
  if(!S.tut.trip){S.tut.trip=1;bubble('Що менше ходів витратиш, то легше далі',4500);}
}
const rnd2=n=>Math.floor(Math.random()*n);
/* замість бустерів у ходці видно знахідки */
const perkStrip=()=>{const p=G.trip.p,k=Object.keys(p);return `<button class="perks" data-perks aria-label="Знахідки">${k.length?k.map(id=>`<span class="ico">${PICO[id]}${p[id]>1?`<i>${p[id]}</i>`:''}</span>`).join(''):'<em>Тут будуть знахідки</em>'}</button>`;};
function showPerks(){Snd.sfx('tap');modal({title:'Твої знахідки',html:perkList(G.trip)||'<p>Поки порожньо. Перша буде після цієї зупинки.</p>',buttons:[{label:'Грати далі',cls:'pink'}]});}
function tripTurn(waves){const n=tripExtra(G.trip,waves);if(!n||G.B.done())return;G.B.moves+=n;const r=$('#mv').getBoundingClientRect();View.text('+'+n,r.left+r.width/2-6,r.top+22,32,'#ffc21a');hitEl2($('#mv'),'x');}
async function tripWin(){
  const r=G.trip,B=G.B;View.setHint(null);mood('happy');say(B.boss?'Чисто, проїжджай.':'Розпродано!');Snd.sfx('win');View.confetti(B.boss?140:60);
  if(B.boss){const f=$('#bossfig');if(f){f.style.transition='transform .6s';f.style.transform='translateY(120%) rotate(30deg)';}}
  await View.wait(900);
  r.saved=Math.min(TRIP_K.cap,B.moves);r.bank=r.saved;r.cash+=reward(Math.min(S.level,LAST))*.16*(B.boss?2:1);r.d++;r.tries=0;count(S,'trip');
  r.off=tripPerks(r,Math.random,!!S.helper);save();checkAch();await tripPick();
}
function tripPick(){
  const r=tripS().run;G.trip=r;
  return new Promise(res=>{const m=TMED.indexOf(r.d);
    const v=modal({title:m>=0?MED_N[m+1]+'!':'Зупинок позаду: '+r.d,html:tripRoad(r.d)+`<p class="tp">${r.bank?`Із собою ${r.bank} ${plural(r.bank,'хід','ходи','ходів')}. `:''}Що візьмеш у дорогу?</p><div class="pks">${r.off.map(id=>`<button data-pk="${id}"><span class="ico">${PICO[id]}</span><span><b>${perk(id).n}</b>${perkD(perk(id))}${r.p[id]?`<small>вже є ${r.p[id]}</small>`:''}</span></button>`).join('')}</div>`,buttons:[{label:'Перепочити на мапі',cls:'ghost',fn:async()=>{G.trip=null;if(document.body.dataset.screen==='game')await toMap();res();}}]});
    v.querySelectorAll('[data-pk]').forEach(b=>b.onclick=async()=>{if(!r.off)return;const id=b.dataset.pk;r.off=null;tripTake(r,id);if(id==='gift')['hammer','rocket','moves'].forEach(x=>S.boost[x]++);save();Snd.sfx('buy');View.burstAt(b,'#ffc21a',24);b.classList.add('got');await sleep(330);v.remove();res();tripGo();});});
}
async function tripLose(){
  const r=G.trip,B=G.B;
  if(r.p.life>0){r.p.life--;if(!r.p.life)delete r.p.life;B.moves+=8;save();Snd.sfx('buy');View.big('ЗАПАСНА СУМКА!','#8d6bff');mood('happy');G.active=true;G.idle=Date.now();hud();tools();return;}
  mood('sad');say('Ех...');await View.wait(500);await tripEnd();
}
async function tripEnd(quit){
  const R=tripS(),r=R.run;if(!r)return;const n=r.d,d=new Date().toDateString();if(R.day!==d){R.day=d;R.n=0;}
  const full=R.n<3;if(n)R.n++;R.all+=n;const rec=n>R.best;R.best=Math.max(R.best,n);const m=TMED.filter(x=>n>=x).length,nw=Math.max(0,m-R.med),b=[];
  for(let i=0;i<nw;i++)b.push(...[['hammer','moves'],['rocket','rocket','moves'],['hammer','hammer','rocket','moves','moves']][R.med+i]);R.med=Math.max(R.med,m);b.forEach(x=>S.boost[x]++);
  const cash=Math.round(r.cash*(1+.4*(r.p.money||0))*(full?1:.3));S.cash+=cash;const gum=full&&n?addGum(1+m):0,toys=full&&m?xmasAdd(2):0;R.run=null;G.trip=null;G.active=false;save();checkAch();
  Snd.sfx(m?'win':'lose');if(rec&&n)View.confetti(110);
  const v=await ask({top:`<div class="meds one"><div class="on">${ico(medalSvg(m))}</div></div>`,title:n?'Зупинок: '+n:'Далі автовокзалу не поїхали',body:(quit?'':`Ходи скінчились: ${isCustoms(n)?'митниця':stopName(n)}. `)+(rec&&n?'Новий рекорд!':m<3?`До нагороди «${MED_N[m+1].toLowerCase()}» треба ${TMED[m]}.`:'Рекорд: '+R.best+'.'),
    chips:(cash?chip(SPR.cash,'+'+uah(cash)):'')+Object.entries(b.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{})).map(([x,k])=>chip(BOOST_ICO[x],'+'+k)).join('')+(gum?chip(GUM,'+'+gum):'')+(toys?chip(TREE_ICO(),'+'+toys):''),buttons:[{label:'Ще одна ходка',cls:'pink',v:'again'},{label:'На мапу',cls:'ghost',v:'map'}]});
  if(v==='again'){R.run=tripNew();save();return tripGo();}if(document.body.dataset.screen==='game')await toMap();else drawNav();
}
function tripBtn(){let b=$('#tbtn');if(S.level<TRIP_MIN){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.id='tbtn';b.setAttribute('aria-label','Човникова ходка');b.onclick=openTrip;document.querySelector('.screens').appendChild(b);}const R=tripS(),dot=R.run?'…':R.best?'':'!';if(b._k!==dot+1){b._k=dot+1;b.innerHTML=ico(TRIP_ICO)+(dot?`<span class="dot">${dot}</span>`:'');}}

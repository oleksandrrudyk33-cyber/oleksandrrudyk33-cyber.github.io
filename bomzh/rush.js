'use strict';
/* Година пік: окремий режим на час. Троє клієнтів чекають замовлення, кожен виданий обід додає секунд. */
const RUSH_MIN=8,RUSH_T=60,MEDAL=[8,15,24],MED_N=['','Бронза','Срібло','Золото'],MED_C=['#cfc6dd','#e39a5b','#cfd8e6','#ffc21a'];
const RCLI=['baba','luda','kolya','vasya','wife','cop','tolik','hacker','director','banker','zoya'];
const RUSH_ICO=`<svg viewBox="0 0 100 100"><path d="M42 8 H58 M50 8 V22 M76 24 L84 16" ${st(8)}/><circle cx="50" cy="57" r="36" fill="#fff" ${st(7)}/><path d="M50 57 V34 A23 23 0 0 1 70 68Z" fill="#e8336d"/><path d="M50 57 V36 M50 57 L66 66" fill="none" ${st(6)}/></svg>`;
const rushS=()=>S.rush||(S.rush={best:0,med:0,all:0,day:'',n:0});
const medalSvg=k=>`<svg viewBox="0 0 100 100"><path d="M26 4 L50 44 L74 4Z" fill="#e8336d" ${st(5)}/><circle cx="50" cy="62" r="31" fill="${MED_C[k]}" ${st(6)}/><svg x="28" y="39" width="44" height="44" viewBox="0 0 100 100">${SPR.t1.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg></svg>`;

function openRush(){
  const R=rushS();Snd.sfx('tap');
  const left=rushLeft();
  modal({title:'Година пік',html:`<div class="meds">${MEDAL.map((n,i)=>`<div class="${R.med>i?'on':''}">${ico(medalSvg(R.med>i?i+1:0))}<b>${n}</b></div>`).join('')}</div>`,
    body:`Клієнти вже в черзі. Збирай те, що вони хочуть, поки йде час. Кожен нагодований додає секунд.${R.best?' Твій рекорд: '+R.best+'.':''}`,
    chips:chip(SPR.cash,left?'повна каса: ще '+left:'каса ×0,3 до завтра'),
    buttons:[{label:'До роботи!',cls:'pink',fn:startRush},{label:'Потім',cls:'ghost'}]});
}
const rushLeft=()=>{const R=rushS(),d=new Date().toDateString();return Math.max(0,3-(R.day===d?R.n:0));};
function newClient(){
  const q=G.rush,n=q.made++,busy=q.cl.map(c=>c&&c.who),pool=RCLI.concat(S.level>91?['cat']:[]).filter(w=>!busy.includes(w)),who=pool[rnd(pool.length)];
  const total=Math.min(15,5+Math.floor(n*.55)),two=n>1&&Math.random()<.62,wait=q.cl.flatMap(c=>c?Object.keys(c.need).map(Number):[]);
  const pick=ban=>{let l=[1,1,0,2,3,4].filter(t=>!ban.includes(t));const rare=l.filter(t=>!wait.includes(t));if(rare.length&&Math.random()<.7)l=rare;return l[rnd(l.length)];};
  const a=pick([]),need={};if(two){const b=pick([a]);need[a]=Math.ceil(total*.6);need[b]=Math.floor(total*.5);}else need[a]=total;
  return {who,need,got:{},shown:{}};
}
/* підказка й помічники орієнтуються на те, чого чекають клієнти */
function rushGoals(){const s=new Set();for(const c of G.rush.cl)if(c)for(const t in c.need)if((c.got[t]||0)<c.need[t])s.add(+t);G.B.goals=[...s].map(t=>({k:'t'+t,need:1e6,have:0}));if(!G.B.goals.length)G.B.goals=[{k:'t1',need:1e6,have:0}];}
async function startRush(){
  const L=Math.min(S.level,LAST);
  Object.assign(G,{raid:false,day:false,L,ch:0,cont:0,boosted:true,active:false,busy:false,earned:[0,0,0,0],tut:null,cfg:{},shown:{},sent:{}});
  G.trip=G.pz=null;G.rush={t:RUSH_T,n:0,made:0,cl:[null,null,null],beep:9,over:false};
  G.B=new Board({map:['.......','.......','.......','.......','.......','.......','.......','.......'],moves:9999,goals:[{k:'t1',need:1e6}],start:['r']});G.max=9999;
  for(let i=0;i<3;i++)G.rush.cl[i]=newClient();rushGoals();
  await View.ready;
  await wipe(()=>{document.body.dataset.screen='game';paint($('#gbg'),4,1);rushDraw();View.resize();});
  Snd.mode='rush';say('Черга до рогу!');await View.load(G.B);G.active=true;G.idle=Date.now();
  if(!S.tut.rush){S.tut.rush=1;bubble('Збирай те, що на картках клієнтів',5000);}
}
function rushDraw(){
  $('#hero').innerHTML=`<div class="cw0" id="cw">${heroSvg()}</div>`;$('#mv small').textContent='сек';
  $('#mid').className='mid rush';$('#stage').classList.add('rs');$('#mid').innerHTML=[0,1,2].map(i=>`<div class="cli" data-c="${i}"></div>`).join('');[0,1,2].forEach(rushCard);tools();rushHud();
}
function rushCard(i){
  const c=G.rush.cl[i],e=$(`.cli[data-c="${i}"]`);if(!e)return;e.className='cli'+(c?'':' out');if(!c)return;
  e.innerHTML=`<div class="pic">${WHO[c.who]}</div><div class="nd">${Object.keys(c.need).map(t=>`<span data-t="${t}">${ico(SPR['t'+t])}<b>${c.need[t]}</b></span>`).join('')}</div>`;void e.offsetWidth;e.classList.add('come');
}
function rushHud(){const q=G.rush,s=Math.max(0,Math.ceil(q.t));const m=$('#moves');if(m.textContent!==String(s))m.textContent=s;$('#mv').classList.toggle('low',s<=10);const h='Година пік: '+q.n;if($('#glvl').textContent!==h)$('#glvl').textContent=h;}
/* фішка зникла: віддаємо її першому, хто на неї чекає */
function rushTile(t,i){
  const q=G.rush;if(S.helper&&COMPANION[S.helper].t===t){G.ch++;charge();}
  const k=q.cl.findIndex(c=>c&&(c.got[t]||0)<(c.need[t]||0));if(k<0)return;
  const c=q.cl[k],p=View.cell(i),e=$(`.cli[data-c="${k}"] [data-t="${t}"]`);c.got[t]=(c.got[t]||0)+1;
  const full=Object.keys(c.need).every(x=>(c.got[x]||0)>=c.need[x]);
  const land=()=>{c.shown[t]=(c.shown[t]||0)+1;const left=c.need[t]-c.shown[t];if(e&&e.isConnected){e.lastElementChild.textContent=left>0?left:'✓';e.classList.toggle('ok',left<=0);hitEl(e);}
    if(Object.keys(c.need).every(x=>(c.shown[x]||0)>=c.need[x])&&!c.done){c.done=1;served(k,c);}};
  if(e)View.fly('t'+t,p.x,p.y,e,land,{life:400+rnd(120)});else land();
  if(full)rushGoals();
}
function served(k,c){
  const q=G.rush;if(!q)return;const add=Math.max(2,5-q.n*.15);q.n++;q.t+=add;count(S,'rushc');const e=$(`.cli[data-c="${k}"]`);
  Snd.sfx('goal');mood('happy');say(['Смачного!','Наступний!','Приходьте ще!','З подвійним соусом!','Без черги не можна!'][rnd(5)]);
  if(e){View.burstAt(e,'#5fd13a',20);e.classList.add('bye');}const r=$('#mv').getBoundingClientRect();View.text('+'+Math.round(add)+' с',r.left+r.width/2-6,r.top+26,28,'#ffc21a');hitEl2($('#mv'),'x');
  if(MEDAL.includes(q.n))View.big(MED_N[MEDAL.indexOf(q.n)+1]+'!',MED_C[MEDAL.indexOf(q.n)+1]);
  rushHud();setTimeout(()=>{if(G.rush!==q||q.over)return;q.cl[k]=newClient();rushGoals();rushCard(k);},420);
}
let rushAt=0;
setInterval(()=>{const now=performance.now(),dt=Math.min(300,now-rushAt)/1000;rushAt=now;const q=G.rush;if(!q||q.over||!G.active||document.hidden||document.querySelector('.veil'))return;
  q.t-=dt*View.speed;if(q.t<=8&&Math.ceil(q.t)<q.beep){q.beep=Math.ceil(q.t);Snd.sfx('tap');}if(q.t>9)q.beep=9;rushHud();if(q.t<=0&&!G.busy)rushEnd();},100);
/* +3 ходи тут означає +8 секунд */
function rushTime(n){G.rush.t+=n;const r=$('#mv').getBoundingClientRect();View.text('+'+n+' с',r.left+r.width/2-6,r.top+20,34,'#ffc21a');hitEl2($('#mv'),'x');rushHud();}
async function rushSettle(){charge();tools();checkAch();rushGoals();if(G.rush.t<=0)return rushEnd();}
async function rushEnd(){
  const q=G.rush;if(!q||q.over)return;q.over=true;G.active=false;View.setHint(null);View.armed=null;bubble();Snd.sfx(q.n>=MEDAL[0]?'win':'lose');View.big('ЧАС!','#ff4a80');await View.wait(1000);
  const R=rushS(),d=new Date().toDateString();if(R.day!==d){R.day=d;R.n=0;}const full=R.n<3;R.n++;R.all+=q.n;const rec=q.n>R.best;R.best=Math.max(R.best,q.n);
  const cash=Math.round(reward(Math.min(S.level,LAST))*q.n*.1*(full?1:.3));S.cash+=cash;count(S,'rush');const gum=full?addGum(1+m0(q.n)):0;
  const m=MEDAL.filter(x=>q.n>=x).length,nw=Math.max(0,m-R.med),b=[];for(let i=0;i<nw;i++)b.push(...[['hammer','shuffle'],['rocket','moves'],['hammer','rocket','moves','moves']][R.med+i]);R.med=Math.max(R.med,m);b.forEach(x=>S.boost[x]++);const toys=q.n>=MEDAL[0]&&full?xmasAdd(2):0;
  save();checkAch();if(rec&&q.n)View.confetti(110);
  const v=await ask({top:`<div class="meds one"><div class="on">${ico(medalSvg(m))}</div></div>`,title:q.n?'Нагодовано: '+q.n:'Ніхто не дочекався',body:rec&&q.n?'Новий рекорд!':m<3?`До нагороди «${MED_N[m+1].toLowerCase()}» треба ${MEDAL[m]}. Рекорд: ${R.best}.`:'Рекорд: '+R.best+'.',
    chips:(cash?chip(SPR.cash,'+'+uah(cash)):'')+Object.entries(b.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{})).map(([x,n])=>chip(BOOST_ICO[x],'+'+n)).join('')+(gum?chip(GUM,'+'+gum):'')+(toys?chip(TREE_ICO(),'+'+toys):''),buttons:[{label:'Ще раз',cls:'pink',v:'again'},{label:'На мапу',cls:'ghost',v:'map'}]});
  if(v==='again')return startRush();await toMap();
}
function rushBtn(){let b=$('#rbtn');if(S.level<RUSH_MIN){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.id='rbtn';b.setAttribute('aria-label','Година пік');b.onclick=openRush;document.querySelector('.screens').appendChild(b);}const k=rushS().med+''+(R0()?1:0);if(b._k!==k){b._k=k;b.innerHTML=ico(RUSH_ICO)+(R0()?'<span class="dot">!</span>':'');}}
const m0=n=>MEDAL.filter(x=>n>=x).length;
const R0=()=>!rushS().best;

'use strict';
/* Задачі дідуся Федора: нові фішки не падають, треба прибрати з поля все за задану кількість ходів.
   Чисті правила (puzStep, puzSolve) потрібні і підказці, і генератору bots/puzgen.cjs. Поле: масив 56 клітинок, −1 порожньо. */
function puzMatch(c){
  const o=new Uint8Array(56);let any=false;
  for(let r=0;r<8;r++)for(let x=0;x<7;x++){const i=r*7+x,t=c[i];if(t<0)continue;
    if(x<5&&c[i+1]===t&&c[i+2]===t){o[i]=o[i+1]=o[i+2]=1;any=true;}
    if(r<6&&c[i+7]===t&&c[i+14]===t){o[i]=o[i+7]=o[i+14]=1;any=true;}
    if(r<7&&x<6&&c[i+1]===t&&c[i+7]===t&&c[i+8]===t){o[i]=o[i+1]=o[i+7]=o[i+8]=1;any=true;}}
  return any?o:null;
}
function puzStep(c,a,b){
  if(c[a]<0||c[b]<0||c[a]===c[b])return null;const n=c.slice();n[a]=c[b];n[b]=c[a];let m=puzMatch(n);if(!m)return null;
  while(m){for(let i=0;i<56;i++)if(m[i])n[i]=-1;for(let x=0;x<7;x++){let w=7;for(let r=7;r>=0;r--){const v=n[r*7+x];if(v>=0){n[r*7+x]=-1;n[w*7+x]=v;w--;}}}m=puzMatch(n);}
  return n;
}
function puzMoves(c){const o=[];for(let i=0;i<56;i++)for(const j of[i%7<6?i+1:-1,i<49?i+7:-1])if(j>=0){const n=puzStep(c,i,j);if(n)o.push([i,j,n]);}return o;}
const puzEmpty=c=>c.every(v=>v<0);
const puzDead=c=>{const n=[0,0,0,0,0];for(const v of c)if(v>=0)n[v]++;return n.some(v=>v===1||v===2);};
/* найкоротший розв'язок не довший за k: масив ходів або null */
function puzSolve(c,k,memo){
  if(puzEmpty(c))return [];if(k<=0||puzDead(c))return null;memo=memo||new Map();const key=k+c.join('');if(memo.has(key))return memo.get(key);let best=null;
  for(const [a,b,n] of puzMoves(c)){const r=puzSolve(n,best?best.length-2:k-1,memo);if(r){best=[[a,b]].concat(r);if(best.length===1)break;}}
  memo.set(key,best);return best;
}
/* запис: рядки знизу вгору по 7 знаків, «.» порожньо */
const puzRead=s=>{const c=new Array(56).fill(-1);s.split('/').forEach((row,k)=>{for(let x=0;x<7;x++)if(row[x]&&row[x]!=='.')c[(7-k)*7+x]=+row[x];});return c;};

/* ---------- екрани ---------- */
const PUZ_MIN=10,PUZZLES=/*PUZ*/[[1,"..110../..001.."],[2,".2201../..010../....1../....2.."],[2,"..201../..012../..201.."],[2,".1131../..022../..33.../..0..../..0..../..2...."],[2,".22311./.0013../...03../....2.."],[2,".0211../.3233../.012.../.0....."],[2,".22330./...203./...10../....1../....1.."],[3,"..010../..201../..120../..200.."],[3,".30332./.01021./..0..2./.....1."],[3,"..011../..131../..30.../..23.../..02.../..2...."],[3,"..303../..321../..232../..11.../..01.../..10..."],[3,"..332../..123../..312../..010../..101.."],[3,".3300../.0232../.112.../..21.../..1..../..1...."],[3,".3133../.031.../.011.../.21..../.02..../..2...."],[3,".3022../.0332../.002.../..01.../..1..../..1...."],[4,".2013../.0212../..221../...23../...0.../...3..."],[4,"..103../...11../...10../...31../...21../...02../...23.."],[4,"..031../..200../..313../..332../..132.."],[4,".3130../.1320../..303../...23../...2.../...1..."],[4,"..310../..201../..344../..224../..140../..00.../..3...."],[4,"..223../..042../..434../..014../..0.1../..4.1../..2.3.."],[4,".4020../.1011../.4302../.43.2../..4..../..3..../..3...."],[4,"..414../..244../..423../..203../..030../...11../...3..."],[5,".1200../.0022../.3102../.132.../.3...../.0...../.2....."],[5,".0201../.2031../.321.../.011.../.31..../..0..../..0...."],[5,"..013../..331../..033../..220../..300../..012.."],[5,"..324../..224../..202../..140../..110../..012../..331.."],[5,"..004../..030../..124../..242../..114../..243../..234.."],[5,"..144../..404../..103../..440../..224../..332../..212.."],[5,"..421../..120../..202../..043../..432../..423../..123.."]]/*END*/;
const PUZ_ICO=`<svg viewBox="0 0 100 100"><path d="M8 22 H36 Q30 6 44 6 Q58 6 52 22 H78 V46 Q94 40 94 54 Q94 68 78 62 V90 H52 Q58 76 44 76 Q30 76 36 90 H8 V62 Q24 68 24 54 Q24 40 8 46Z" fill="#5fd13a" ${st(7)}/><path d="M18 32 H32" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`;
const FEDIR=['Не поспішай. Фішки не втечуть.','Дивись, що впаде після твого ходу.','Починай думати з кінця.','Іноді перший хід має бути некрасивим.','Три пальці в ряд бачиш? Отож.','Квадратик два на два теж рахується.','Нижній ряд тримає все інше.','Я це розв’язав ще у сімдесят третьому.','Якщо здається, що ніяк, то лише здається.','Кефір і спокій. Саме так.'];
const puzS=()=>S.puz||(S.puz={done:{},fail:0});
const puzN=()=>Object.keys(puzS().done).length;
/* відкрито три наступні після останньої розв'язаної поспіль, щоб одна важка не зупиняла */
const puzOpen=n=>{let miss=0;for(let i=0;i<n;i++)if(!puzS().done[i])miss++;return miss<3;};
function openPuz(){
  Snd.sfx('tap');const n=puzN();
  modal({title:'Задачі дідуся Федора',body:n>=PUZZLES.length?'Усі розв’язано. Дідусь Федір мовчки зняв кепку.':'Нові фішки не падають. Прибери з поля все за вказану кількість ходів.',
    html:`<div class="pzs">${PUZZLES.map(([k],i)=>{const d=puzS().done[i],o=puzOpen(i);return `<button data-pz="${i}" class="${d?'on':o?'':'no'}" aria-label="Задача ${i+1}, ходів ${k}"><b>${d?'✓':i+1}</b><small>${k} ${plural(k,'хід','ходи','ходів')}</small></button>`;}).join('')}</div>`,
    chips:chip(PUZ_ICO,n+' з '+PUZZLES.length),buttons:[{label:'Назад',cls:'ghost'}],
    ready:v=>v.querySelectorAll('[data-pz]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pz;if(!puzOpen(i)){Snd.sfx('bad');return toast('Спершу розв’яжи попередні');}v.remove();puzGo(i);})});
}
function puzBoard(c,k){
  const col=[0,1,2,3,4].filter(t=>c.includes(t));const all=PUZZLES[G.pz.i],c0=puzRead(all[1]);
  const B=new Board({map:[],moves:k,goals:[0,1,2,3,4].filter(t=>c0.includes(t)).map(t=>({k:'t'+t,need:c0.filter(v=>v===t).length})),puz:c});
  for(const g of B.goals)g.have=g.need-c.filter(v=>v===+g.k[1]).length;return B;
}
const puzCells=()=>G.B.t.map(x=>x?x.t:-1);
async function puzGo(i){
  Object.assign(G,{rush:null,trip:null,raid:false,day:false,L:Math.min(S.level,LAST),ch:0,cont:0,boosted:true,active:false,busy:false,earned:[0,0,0,0],tut:null,cfg:{},shown:{},sent:{}});
  const [k,s]=PUZZLES[i];G.pz={i,k,hist:[],tries:0};$('#mv small').textContent='ходи';$('#mid').className='mid';$('#stage').classList.remove('rs');
  const B=G.B=puzBoard(puzRead(s),k);G.max=k;for(const g of B.goals)G.shown[g.k]=0;
  await View.ready;await wipe(()=>{document.body.dataset.screen='game';paint($('#gbg'),1,1);drawHud();$('#glvl').textContent='Задача '+(i+1);View.resize();});
  Snd.song=2;Snd.mode='game';say(FEDIR[i%FEDIR.length]);await View.load(B);G.active=true;G.idle=Date.now();
  if(!S.tut.puz){S.tut.puz=1;bubble('Прибери все. Помилився: «Назад» або «Спочатку»',5000);}
}
const puzTools=()=>`<button class="pzb" data-pzb="undo" ${G.pz.hist.length?'':'disabled'}><svg viewBox="0 0 100 100"><path d="M36 14 L10 40 L36 66 V50 H60 Q78 50 78 68 Q78 82 60 82 H34 V94 H62 Q92 92 92 66 Q90 32 60 32 H36Z" fill="#3cc8ff" ${st(6)}/></svg>Назад</button><button class="pzb" data-pzb="again" ${G.pz.hist.length?'':'disabled'}><svg viewBox="0 0 100 100"><path d="M82 52 A33 33 0 1 1 68 25" fill="none" ${st(22)}/><path d="M82 52 A33 33 0 1 1 68 25" fill="none" stroke="#ffc21a" stroke-width="11" stroke-linecap="round"/><path d="M56 30 L88 36 L82 4Z" fill="#ffc21a" ${st(6)}/></svg>Спочатку</button><button class="pzb" data-pzb="hint"><svg viewBox="0 0 100 100"><path d="M50 6 Q82 8 82 40 Q82 56 66 68 V78 H34 V68 Q18 56 18 40 Q18 8 50 6Z" fill="#ffe27a" ${st(6)}/><path d="M36 86 H64 M42 95 H58" ${st(7)}/></svg>Підказка</button>`;
async function puzSnap(c,k){G.active=false;const B=G.B=puzBoard(c,k);for(const g of B.goals)G.shown[g.k]=g.have;hud();tools();View.setHint(null);await View.load(B,1);G.active=true;G.idle=Date.now();}
function puzBtn2(a){
  const z=G.pz;G.idle=Date.now();
  if(a==='undo'){const h=z.hist.pop();if(!h)return;Snd.sfx('swap');return void puzSnap(h[0],h[1]);}
  if(a==='again'){z.hist=[];z.tries++;Snd.sfx('shuffle');return void puzSnap(puzRead(PUZZLES[z.i][1]),z.k);}
  const r=puzSolve(puzCells(),G.B.moves);z.hint=1;
  if(!r){Snd.sfx('bad');bubble(z.hist.length?'Звідси вже ніяк. Повернись на хід назад':'Спробуй спочатку',2600);return;}
  Snd.sfx('tap');View.setHint({a:r[0][0],b:r[0][1]});say(['Ось так, синку.','Дивись сюди.','Я б пішов так.'][rnd2(3)]);
}
/* після ходу: виграш, глухий кут або далі */
async function puzSettle(){
  const B=G.B,z=G.pz;tools();
  if(puzEmpty(puzCells())){G.active=false;for(const g of B.goals)G.shown[g.k]=g.need;hud();return puzWin();}
  setTimeout(()=>{if(G.busy||G.B!==B)return;for(const g of B.goals)G.shown[g.k]=g.have;hud();},650);hud();
  if(B.moves<=0||!puzMoves(puzCells()).length){Snd.sfx('bad');mood('sad');say('Ех…');bubble(B.moves<=0?'Ходи скінчились. «Назад» або «Спочатку»':'Ходів більше немає. «Назад» або «Спочатку»',0);}
}
async function puzWin(){
  const z=G.pz,P=puzS(),first=!P.done[z.i],cl=z.hint?1:2;P.done[z.i]=Math.max(P.done[z.i]||0,cl);mood('happy');say('Оце голова!');Snd.sfx('win');View.confetti(90);await View.wait(900);
  const n=puzN();let cash=0;const b=[];if(first){cash=Math.round(reward(Math.min(S.level,LAST))*(.15+.1*z.k));S.cash+=cash;S.know+=Math.round(6*z.k*(1+S.level*.3));count(S,'puz');if(n%5===0)b.push('hammer','rocket','moves');b.forEach(x=>S.boost[x]++);}
  syncQuests(S);save();checkAch();const nx=PUZZLES.findIndex((_,i)=>i>z.i&&!P.done[i]),next=nx>=0&&puzOpen(nx)?nx:PUZZLES.findIndex((_,i)=>!P.done[i]);
  const v=await ask({title:'Розв’язано!',body:n>=PUZZLES.length?'Дідусь Федір довго мовчав, а тоді простягнув тобі свій термос. Вищої нагороди у дворі немає.':z.hint?'З підказкою теж рахується.':'Сам, без підказок. Дідусь Федір схвально кахикнув.',
    chips:(cash?chip(SPR.cash,'+'+uah(cash))+chip(SPR.t2,'+'+fmt(Math.round(6*z.k*(1+S.level*.3)))):'')+b.map(x=>chip(BOOST_ICO[x],'+1')).join('')+chip(PUZ_ICO,n+' з '+PUZZLES.length),buttons:(next>=0?[{label:'Далі',cls:'pink',v:'next'}]:[]).concat([{label:'На мапу',cls:'ghost',v:'map'}])});
  if(v==='next')return puzGo(next);G.pz=null;await toMap();
}
function puzBtn(){let b=$('#pbtn');if(S.level<PUZ_MIN){if(b)b.remove();return;}if(!b){b=document.createElement('button');b.id='pbtn';b.setAttribute('aria-label','Задачі дідуся Федора');b.onclick=openPuz;document.querySelector('.screens').appendChild(b);}const k=puzN()?'':'!';if(b._k!==k+1){b._k=k+1;b.innerHTML=ico(PUZ_ICO)+(k?'<span class="dot">!</span>':'');}}

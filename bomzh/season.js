'use strict';
/* Свята: з 15 грудня до 14 січня падає сніг, а перемоги приносять іграшки на ялинку. */
const xmasYear=(d=new Date())=>{const m=d.getMonth()+1,n=d.getDate();return m===12&&n>=15?d.getFullYear()+1:m===1&&n<=14?d.getFullYear():0;};
const XGIFT=[{n:5,b:['hammer','moves']},{n:12,b:['rocket','shuffle','moves']},{n:22,look:'xtree',ln:'Капелюх-ялинка',b:['rocket']},{n:35,b:['hammer','rocket','moves','moves'],c:3},{n:50,look:'xdeer',ln:'Светр з оленем',b:['hammer','rocket','shuffle','moves'],c:5}];
function xmasState(){const y=xmasYear();if(!y)return null;if(!S.xm||S.xm.y!==y)S.xm={y,n:0,got:0};return S.xm;}
function xmasAdd(n){const x=xmasState();if(x)x.n+=n;return x?n:0;}
const xmasReady=()=>{const x=xmasState();return !!x&&x.got<XGIFT.length&&x.n>=XGIFT[x.got].n;};

/* ялинка: іграшки з'являються одна за одною, подарунки лежать під нею */
const XSPOT=(()=>{const a=[],rows=[[76,84,116],[104,66,134],[130,70,130],[154,52,148],[182,58,142],[203,40,160]];const k=[2,4,4,6,6,8];rows.forEach(([y,x0,x1],r)=>{for(let i=0;i<k[r];i++)a.push([x0+(x1-x0)*(k[r]===1?.5:i/(k[r]-1)),y+Math.sin(i*2.1+r)*4+(i%2?4:0)]);});let s=77;for(let i=a.length-1;i>0;i--){s=(s*1103515245+12345)&0x7fffffff;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;})();
const XCOL=['#e8336d','#ffc21a','#3cc8ff','#8d6bff','#ff7a3d','#fff'];
function treeSvg(n,got,mini){
  const e=st(mini?7:4.5),g='#2f9e44',m=Math.min(XSPOT.length,n);
  let s=`<rect x="88" y="208" width="24" height="30" fill="#8a5a3b" ${e}/><path d="M100 150 L186 214 Q100 232 14 214Z" fill="#23803a" ${e}/><path d="M100 96 L168 164 Q100 180 32 164Z" fill="${g}" ${e}/><path d="M100 36 L150 114 Q100 128 50 114Z" fill="#43bb5a" ${e}/>`;
  s+=`<path d="M58 112 Q104 134 146 110 M42 160 Q110 186 160 158 M26 208 Q104 236 176 206" fill="none" stroke="#ffe27a" stroke-width="${mini?6:4}" stroke-dasharray="1 9" stroke-linecap="round"/>`;
  for(let i=0;i<m;i++){const [x,y]=XSPOT[i];
    if(!mini&&i%6===5){const k=['t1','bird','t0','t4'][(i/6|0)%4];s+=`<svg x="${x-11}" y="${y-11}" width="22" height="22" viewBox="0 0 100 100">${SPR[k].replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`;}
    else s+=`<circle cx="${x}" cy="${y}" r="${mini?9:7}" fill="${XCOL[i%6]}" ${st(mini?4:3)}/>`+(mini?'':`<circle cx="${x-2.5}" cy="${y-2.5}" r="2" fill="#fff" opacity=".9"/>`);}
  s+=`<polygon points="${[0,1,2,3,4,5,6,7,8,9].map(i=>{const r=i%2?9:20,a=-1.5708+i*.6283;return (100+Math.cos(a)*r).toFixed(1)+','+(30+Math.sin(a)*r).toFixed(1);}).join(' ')}" fill="${got>=XGIFT.length?'#ffc21a':got?'#ffe9a8':'#cfc6dd'}" ${e}/>`;
  const P=[[30,222,30,'#e8336d','#ffc21a'],[146,224,28,'#2f6fe0','#fff'],[62,228,22,'#8d6bff','#ffc21a'],[120,229,21,'#ffc21a','#e8336d'],[6,232,20,'#3cc8ff','#fff']];
  for(let i=0;i<got;i++){const [x,y,w,c,r]=P[i],h=244-y;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" ${st(mini?5:3.5)}/><path d="M${x+w/2} ${y} V${y+h}" stroke="${r}" stroke-width="5"/><path d="M${x+w/2} ${y} q-9 -11 -10 -2 q1 4 10 2 q9 -11 10 -2 q-1 4 -10 2" fill="${r}" ${st(mini?3:2.5)}/>`;}
  return s;
}
const TREE_ICO=()=>`<svg viewBox="0 4 200 244">${treeSvg(S.xm?S.xm.n:0,S.xm?S.xm.got:0,true)}</svg>`;

function openTree(){
  const x=xmasState();if(!x)return;Snd.sfx('tap');const g=XGIFT[x.got],ok=xmasReady();
  modal({title:'Ялинка у дворі',html:`<div class="xtree"><svg viewBox="-12 2 224 248">${treeSvg(x.n,x.got)}</svg></div>`+(g?`<div class="bar"><i style="width:${Math.min(100,x.n/g.n*100)}%"></i><span>Іграшок: ${x.n} / ${g.n}</span></div><div class="chips">${xChips(g)}</div><p>Іграшки дають за зірки на нових рівнях і за рівень дня. Ялинка стоїть до 14 січня.</p>`:`<p>Ялинку вбрано повністю, усі подарунки твої. Іграшок: ${x.n}. Краса!</p>`),
    buttons:ok?[{label:'Забрати подарунок',cls:'pink',fn:claimTree}]:[{label:g?'Піду по іграшки':'Гарно!'}]});
}
const xChips=g=>(g.look?`<span class="chip">${g.ln}</span>`:'')+(g.c?chip(SPR.cash,uah(reward(Math.min(S.level,LAST))*g.c)):'')+Object.entries(g.b.reduce((a,b)=>(a[b]=(a[b]||0)+1,a),{})).map(([b,n])=>chip(BOOST_ICO[b],'+'+n)).join('');
async function claimTree(){
  if(!xmasReady())return;const x=S.xm,g=XGIFT[x.got],c=xChips(g);x.got++;g.b.forEach(b=>S.boost[b]++);if(g.c)S.cash+=Math.round(reward(Math.min(S.level,LAST))*g.c);if(g.look)S.flags[g.look]=1;
  save();Snd.sfx('win');View.confetti(120);checkAch();
  await ask({top:`<div class="xtree sm"><svg viewBox="-12 2 224 248">${treeSvg(x.n,x.got)}</svg></div>`,title:x.got===XGIFT.length?'Найкраща ялинка району!':'Подарунок під ялинкою',body:g.look?'Нова річ уже в гардеробі.':'',chips:c,buttons:[{label:'Дякую, Миколаю!',cls:'pink'}]});
  seasonUi();drawNav();if(document.body.dataset.screen==='life')drawLife();
}
/* сніг і кнопка ялинки на мапі */
function seasonUi(){
  const on=!!xmasState();document.body.classList.toggle('xmas',on);let b=$('#xbtn'),w=$('#snow');
  if(!on){if(b)b.remove();if(w)w.remove();return;}
  if(!w){w=document.createElement('div');w.id='snow';w.setAttribute('aria-hidden','true');w.innerHTML=Array.from({length:22},(_,i)=>{const z=4+(i*7%5)*1.6;return `<i style="left:${(i*37+11)%100}%;width:${z}px;height:${z}px;animation-duration:${7+i*13%8}s;animation-delay:-${i*29%15}s;--dx:${(i*17%50)-25}px"></i>`;}).join('');document.querySelector('.screens').appendChild(w);}
  if(S.level<4){if(b)b.remove();return;}
  if(!b){b=document.createElement('button');b.id='xbtn';b.setAttribute('aria-label','Ялинка');b.onclick=openTree;document.querySelector('.screens').appendChild(b);}
  const k=S.xm.n+'/'+S.xm.got;if(b._k!==k){b._k=k;b.innerHTML=ico(TREE_ICO())+(xmasReady()?'<span class="dot">!</span>':'');}
}

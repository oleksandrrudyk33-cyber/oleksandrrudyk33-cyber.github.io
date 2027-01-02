/* Пробні ігри без графіки. node tools/bot.js [район] [зміна] */
const fs=require('fs'),dir=require('path').join(__dirname,'..')+'/';global.window=globalThis;eval(fs.readFileSync(dir+'sim.js','utf8'));
const load=id=>{if(!(window.CITIES||{})[id])eval(fs.readFileSync(dir+'d/'+id+'.js','utf8'));const {nodes,links,tram,trol}=window.CITIES[id];return {nodes,links:links.map(l=>({a:l.a,b:l.b,n:l.n,p:l.p})),tram,trol}};
function run(id,si,mode,seed,mul){const c=load(id);let sh=TJ.shiftOf(id,si);if(mul)sh=Object.assign({},sh,{rate:TJ.SHIFTS[si].rate.map(v=>v*mul)});const s=new TJ.Sim(c,sh,seed);let next=0,R=TJ.rng(seed+99),maxc=0,waves=0;const dt=1/60;
 while(!s.over){s.step(dt);s.ev.length=0;maxc=Math.max(maxc,s.cars.length);
  if(s.t>=next&&mode!=='none'){const iv={good:.45,ok:.9,slow:1.6,rnd:1}[mode];next=s.t+iv*(.7+R()*.6);
   const br=s.cars.find(c=>c.broken&&!c.tow&&c.bt>1.2);if(br&&mode!=='rnd'){s.tow(br);continue}
   if(s.power>=1&&(s.jam>25||s.angry>3)){s.useWave();waves++;continue}
   if(mode==='rnd'){const k=Object.keys(s.J);s.tap(k[Math.floor(R()*k.length)]);continue}
   let b=null,bv=.8;for(const k in s.J){const j=s.J[k];if(j.since<1.6)continue;const q=[0,0];for(const a of j.arms){const L=s.byKey[a+'>'+k];for(const c of L.cars)if(L.len-c.s<30||c.v<2)q[j.axis[a]]+=(c.type==='amb'?12:c.type==='tram'?3:1)+c.wait*.25}const g=q[1-j.phase]-q[j.phase]*(j.since<4?1.4:1)-.5;if(g>bv){bv=g;b=k}}
   if(b)s.tap(b);}}
 return {w:s.over,t:Math.round(s.t),score:s.score,jam:Math.round(s.jam),best:s.best,out:s.out,maxc,waves,sv:s.saved};}
module.exports={run,load};
if(require.main===module)for(const i of process.argv[3]?[+process.argv[3]]:[0,1,2,3])for(const m of['none','rnd','slow','ok','good']){const id=process.argv[2]||'centr',r=[1,2,3,4,5,6].map(q=>run(id,i,m,q));console.log(id,i,m,'win',r.filter(x=>x.w>0).length+'/6','t',r.map(x=>x.t).join(),'score',r.map(x=>x.score).join(),'jam',r.map(x=>x.jam).join(),'amb',r.map(x=>x.sv).join(''))}

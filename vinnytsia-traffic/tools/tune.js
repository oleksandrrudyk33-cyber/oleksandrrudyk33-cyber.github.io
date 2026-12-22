/* Підбирає множник потоку, щоб уважний гравець вигравав майже завжди, а повільний не завжди. node tools/tune.js район */
const {run}=require('./bot.js');const id=process.argv[2],out=[];const S=[11,12,13,14,15,16,17,18];
for(const i of [0,1,2]){const goal=[.95,.85,.72][i];let lo=.5,hi=[1.12,1.16,1.16][i],m=1;for(let k=0;k<6;k++){m=(lo+hi)/2;const r=S.map(s=>run(id,i,'ok',s,m).w>0).concat(S.map(s=>run(id,i,'slow',s+40,m).w>0));const w=r.filter(Boolean).length/16;if(w>=goal)lo=m;else hi=m;}
 m=+lo.toFixed(2);const sc=S.concat([31,32,33,34]).map(s=>run(id,i,s%2?'ok':'good',s,m)).filter(r=>r.w>0).map(r=>r.score).sort((a,b)=>a-b),q=f=>Math.round(sc[Math.floor(f*(sc.length-1))]/500)*500;const none=run(id,i,'none',3,m).t,rnd=S.slice(0,4).filter(s=>run(id,i,'rnd',s,m).w>0).length;out.push([m,q(.25),q(.75)]);console.error(id,i,'множник',m,'зірки',q(.25),q(.75),'без дотиків програш на',none,'с; навмання',rnd+'/4');}
console.log(id+': '+JSON.stringify(out)+',');

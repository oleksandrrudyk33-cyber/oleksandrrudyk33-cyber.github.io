/* Будує ../d/<район>.js і ../citymap.js зі справжніх даних OSM старої гри (../2d/index.html).
   Райони стиснуто до розміру макета: перехрестя розсунуто так, щоб у них влучав палець, будинки біля доріг відсунуто.
   Запуск: node tools/build_city.js [район ...] */
const fs=require('fs'),path0=require('path');
const SRC=process.env.SRC||path0.join(__dirname,'../2d/index.html'),OUT=path0.join(__dirname,'..');
const D={};for(const s of fs.readFileSync(SRC,'utf8').split('\n')){const m=/^const (DATA|TERRAIN|BLD|EXTRA|TRANS) = ?/.exec(s);if(m)D[m[1]]=JSON.parse(s.slice(m[0].length).trim().replace(/;$/,''));}
const KX=111320*Math.cos(49.235*Math.PI/180),KY=110574,P={};for(const k in D.DATA.nodes){const q=D.DATA.nodes[k];P[k]=[(q[0]-28.47)*KX,-(q[1]-49.235)*KY];}
const adj={};for(const w of D.DATA.ways)for(let i=1;i<w.nd.length;i++){const a=w.nd[i-1],b=w.nd[i];if(!P[a]||!P[b])continue;const l=Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1]);(adj[a]??=[]).push([b,l,w]);(adj[b]??=[]).push([a,l,w]);}
const near=(x,y)=>{let b,d=1e9;for(const k in adj){const q=Math.hypot(P[k][0]-x,P[k][1]-y);if(q<d){d=q;b=k}}return b};
function route(a,b,res){const dist={[a]:0},prev={},Q=[[0,a]],done={};const pen=w=>/trunk|primary|secondary|tertiary/.test(w.hw)?res?2.5:1:res?1:2.2;while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const [d,u]=Q.splice(m,1)[0];if(u==b)break;if(done[u])continue;done[u]=1;for(const [v,l,w] of adj[u]){const nd=d+l*pen(w);if(!(nd>=dist[v])){dist[v]=nd;prev[v]=[u,w,l];Q.push([nd,v]);}}}
 if(a!=b&&!prev[b])throw Error('нема шляху '+P[a]+' '+P[b]);const r=[P[b]],nm={};let u=b;while(u!=a){const [p,w,l]=prev[u];nm[w.name]=(nm[w.name]||0)+l;u=p;r.push(P[u]);}delete nm[''];return [r.reverse(),Object.entries(nm).sort((x,y)=>y[1]-x[1])[0]?.[0]||''];}
const seg=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));const qx=ax+dx*t,qy=ay+dy*t;return [Math.hypot(px-qx,py-qy),qx,qy]};
const simp=(p,e)=>{if(p.length<3)return p;let m=0,k=0;for(let i=1;i<p.length-1;i++){const d=seg(p[i][0],p[i][1],...p[0],...p[p.length-1])[0];if(d>m){m=d;k=i}}return m>e?[...simp(p.slice(0,k+1),e).slice(0,-1),...simp(p.slice(k),e)]:[p[0],p[p.length-1]]};
const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c}return c};
const short=n=>n.replace(/^(вулиця|проспект) | (вулиця|проспект|шосе)$/g,m=>/шосе/.test(m)?m:/проспект /.test(m)?'пр. ':'').trim();
const f2=p=>p.map(a=>a.map(v=>+v.toFixed(2)));
/* справжня річка: вісь Бугу */
const BUH=D.TERRAIN.rivers.filter(r=>r.w>=3).map(r=>{const p=[];for(let i=0;i<r.p.length;i+=2)p.push([r.p[i],r.p[i+1]]);return p});
const LAKES=D.TERRAIN.water.map(w=>{const p=[];for(let i=0;i<w[0].length;i+=2)p.push([w[0][i],w[0][i+1]]);return p});
const BLD=[];{const B=D.BLD;let i=0;while(i<B.length){const c=B[i],n=B[i+1];let x=B[i+2]/2,y=B[i+3]/2,a=[[x,y]],k=i+4;for(let j=1;j<n;j++){x+=B[k]/2;y+=B[k+1]/2;k+=2;a.push([x,y])}i=k;BLD.push([c,a])}}

/* ---------- райони ----------
 rot 0: угору екрана дивимося на схід, 1: на північ. N: перехрестя, PT: [перехрестя, точка на вулиці, що веде з району], LK: вулиці між перехрестями */
const DIST={
 centr:{n:'Центр',sub:'Соборна, вежа й Центральний міст',legacy:1},
 vyshenka:{n:'Вишенька',sub:'Келецька, проспект Юності, 600-річчя',rot:1,sb:.25,rw:12,at:[-3700,1090],
  N:{A:[-4092,574],B:[-3610,626],C:[-3229,627],D:[-4214,1022],E:[-3612,1094],F:[-3194,1095],G:[-4353,1588],H:[-3154,1733]},
  PT:{P1:['A',[-3960,60]],P2:['A',[-4700,420]],P3:['C',[-3275,80]],P4:['D',[-4990,840]],P5:['F',[-2600,1040]],P6:['G',[-4900,1330]],P7:['G',[-4443,2040]],P8:['H',[-2600,1765]]},
  LK:['AB','BC','DE','EF','GH','AD','DG','BE','CF','FH'],tram:[['P4','D','E','F','P5']],marks:[{k:'fountain',n:'Сонячна система',p:[-3611,1000],r:9}]},
 podillia:{n:'Поділля',sub:'Хмельницьке шосе, Пирогова, Келецька',rot:0,sb:.26,rw:14,at:[-1600,560],
  N:{A:[-1981,131],B:[-1420,146],C:[-890,110],D:[-1240,630],E:[-1668,1000],F:[-1911,968]},
  PT:{P1:['A',[-2700,70]],P2:['B',[-1430,-420]],P3:['C',[-450,125]],P4:['D',[-900,860]],P5:['E',[-2000,1420]],P6:['E',[-1350,1450]],P7:['F',[-2600,1030]]},
  LK:['AB','BC','CD','DE','EF','AF'],tram:[['P1','A','B','C','P3'],['P7','F','E','D','C','P3']],marks:[{k:'church',v:1,n:'Храм Воскресіння',p:[-1166,330],r:8}]},
 zamostia:{n:'Замостя',sub:'Коцюбинського, Замостянська, вокзал',rot:0,sb:.25,rw:14,at:[2150,-760],
  N:{A:[1144,-62],B:[1700,-450],C:[2226,-479],D:[2800,-485],E:[1677,-1216],F:[2181,-1251],G:[2801,-1294]},
  PT:{P1:['A',[700,90]],P2:['A',[640,-760]],P3:['A',[1800,190]],P4:['B',[1735,420]],P5:['D',[2520,170]],P6:['E',[700,-820]],P7:['E',[1667,-1700]],P8:['F',[2166,-1527]],P9:['G',[2690,-2100]]},
  LK:['AB','BC','CD','EF','FG','BE','CF','DG'],tram:[['P1','A','B','E','F','G','D','P5']],marks:[{k:'station',n:'Вокзал',p:[2985,-560],r:15}]},
 kyivska:{n:'Київська',sub:'Міст Чорновола, Київська, Янгеля',rot:0,sb:.25,rw:14,at:[620,-900],
  N:{A:[-378,-385],B:[616,-953],C:[640,-780],D:[1667,-1498],E:[1677,-1216],F:[1144,-62]},
  PT:{P1:['A',[-440,-1300]],P2:['A',[-560,390]],P3:['B',[230,-1950]],P4:['D',[2400,-1540]],P5:['E',[2500,-1270]],P6:['E',[1700,-560]],P7:['F',[700,90]],P8:['F',[1700,-440]],P9:['F',[1800,190]]},len:{P6:42,P8:46},
  LK:['AB','BC','BD','CE','DE','CF'],tram:[['P7','F','P8']],marks:[{k:'eiffel',n:'Вінницька Ейфелева вежа',p:[760,-1090],r:7},{k:'church',v:0,n:'Храм Покрови',p:[795,-224],r:7}]},
 stare:{n:'Старе місто',sub:'Староміський міст, Синьоводська, Нечая',rot:1,sb:.26,rw:15,at:[620,1500],
  N:{A:[20,620],B:[72,890],D:[628,2150],E:[1390,764],F:[1400,1165],G:[1495,2096]},
  PT:{P1:['A',[-73,226]],P2:['A',[-560,980]],P3:['A',[586,348]],P4:['E',[1640,200]],P5:['E',[2050,840]],P6:['F',[1532,1178]],P7:['D',[160,2190]],P8:['G',[1510,2700]]},
  LK:['AB','BD','BE','EF','FG','DG'],res:['P6F'],tram:[],marks:[{k:'wood',n:'Церква Святого Миколая',p:[14,1010],r:7}]},
 tiazhyliv:{n:'Тяжилів',sub:'Немирівське шосе, Мазепи, Лук’яненка',rot:1,sb:.26,rw:14,at:[4000,-150],
  N:{A:[3396,386],B:[4424,603],C:[3450,-30],D:[4543,-5],E:[3844,-850],F:[4392,-958]},
  PT:{P1:['A',[2760,520]],P2:['B',[5150,930]],P3:['B',[4250,1350]],P4:['C',[3100,-330]],P5:['E',[3560,-980]],P6:['F',[4900,-1500]],P7:['F',[4200,-1400]]},
  LK:['AB','AC','CE','EF','DF','BD','CD'],res:['CD'],tram:[],marks:[{k:'church',v:2,n:'Храм Макарія',p:[4332,324],r:8},{k:'stadium',n:'Стадіон «Інтеграл»',p:[4620,-700],r:15}]},
 pyrohove:{n:'Пирогове',sub:'Садиба Пирогова, Сабарівське шосе, Зодчих',rot:0,sb:.25,rw:13,at:[-3250,2250],
  N:{A:[-4353,1588],B:[-4460,2030],C:[-3500,2435],D:[-3022,2540],E:[-2376,1902],F:[-3154,1733]},
  PT:{P1:['A',[-4900,1330]],P2:['A',[-4267,1290]],P3:['B',[-5047,2266]],P4:['C',[-3720,3350]],P5:['D',[-2600,2960]],P6:['E',[-1300,1725]],P7:['E',[-1865,1198]],P8:['F',[-3194,1095]]},
  LK:['AB','BC','CD','DE','EF','AF'],tram:[],marks:[{k:'manor',n:'Садиба Пирогова',p:[-4437,2313],r:10}]}
};
const LEG={N:{A:[-291,169],B:[-63,229],C:[-212,-170],D:[38,-171],G:[362,-87],E:[398,177],F:[680,98]},
 PT:{W1:['A',[-640,95]],W2:['C',[-600,-255]],S1:['A',[-420,400]],S2:['B',[-20,470]],S3:['F',[640,345]],N1:['D',[80,-310]],E1:['F',[1010,-15]]},
 LK:['AB','BE','EF','CD','DG','GF','CA','GE'],rot:0,rw:17.5,at:[100,20],tram:[['W1','A','B','E','F','E1']],trol:[['W2','C','D','G','F','S3'],['W2','C','D','G','F','E1']],marks:[{k:'tower',n:'Водонапірна вежа',p:[-26.3,6.7],r:9},{k:'church',v:0,n:'Преображенський собор',p:[396,214],r:6.5},{k:'jets',n:'Рошен',p:[1134,236],r:0}]};
const MID={GE:[[362,-87],[387,119],[398,177]]};

function build(id){
  const cfg=DIST[id].legacy?Object.assign(DIST[id],LEG):DIST[id],{N,PT,LK}=cfg,leg=!!cfg.legacy;let TX,TB,SCL;
  if(leg){const S=.3,wx=x=>{const k=.68,a=-60,b=60;if(x<=a)return x;if(x>=b)return a+(b-a)*(1+k)/2+(x-b)*k;const t=(x-a)/(b-a);return a+(b-a)*(t-(1-k)*t*t/2)};TX=(x,y)=>[(wx(x)-60)*S,(y-20)*S];TB=null;SCL=S;}
  else{const R=cfg.rot?(x,y)=>[-y,x]:(x,y)=>[x,y],K=Object.keys(N),q=K.map(k=>R(...N[k])),x0=Math.min(...q.map(a=>a[0])),x1=Math.max(...q.map(a=>a[0])),y0=Math.min(...q.map(a=>a[1])),y1=Math.max(...q.map(a=>a[1]));
    const sx=210/(x1-x0),sy=112/(y1-y0),cx=(x0+x1)/2,cy=(y0+y1)/2,A=(x,y)=>{const a=R(x,y);return[(a[0]-cx)*sx,(a[1]-cy)*sy]};SCL=Math.sqrt(sx*sy);
    /* розсуваємо надто близькі перехрестя */
    const pos=K.map(k=>A(...N[k])),org=pos.map(p=>p.slice()),MIN=46;for(let it=0;it<400;it++){for(let i=0;i<K.length;i++)for(let j=0;j<i;j++){const dx=pos[i][0]-pos[j][0],dy=pos[i][1]-pos[j][1],d=Math.hypot(dx,dy)||1;if(d<MIN){const s=(MIN-d)*.12/d;pos[i][0]+=dx*s;pos[i][1]+=dy*s;pos[j][0]-=dx*s;pos[j][1]-=dy*s;}}for(const p of pos){p[0]=Math.max(-108,Math.min(112,p[0]));p[1]=Math.max(-60,Math.min(60,p[1]));}}
    const off=pos.map((p,i)=>[p[0]-org[i][0],p[1]-org[i][1]]);
    TX=(x,y)=>{const a=A(x,y);let W=.0004,u=0,v=0;for(let i=0;i<K.length;i++){const d=(a[0]-org[i][0])**2+(a[1]-org[i][1])**2,w=1/(d*d/400+d*.05+.02);W+=w;u+=w*off[i][0];v+=w*off[i][1];}return[a[0]+u/W,a[1]+v/W]};
    TB=(p,c)=>{const o=TX(...c),r=R(...c);return p.map(q=>{const z=R(...q);return[o[0]+(z[0]-r[0])*cfg.sb,o[1]+(z[1]-r[1])*cfg.sb]})};}
  const nodes={};for(const k in N)nodes[k]=TX(...N[k]);
  const links=[],mk=(a,b,pa,pb,lim)=>{let [r,nm]=MID[a+b]&&leg?[MID[a+b],'П. Могили']:route(near(...pa),near(...pb),(cfg.res||[]).includes(a+b));if(leg&&b==='F'&&a==='E1')nm='Центральний міст';
    const cut=leg?(q=>q===N.F?48:22):(()=>7/SCL);r=r.filter(p=>[N[a],N[b]].filter(Boolean).every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>cut(q)));let w=r.map(p=>TX(...p));
    if(N[a])w.unshift(nodes[a]);if(N[b])w.push(nodes[b]);if(!leg&&w.length>2)w=w.filter((p,i)=>i===0||i===w.length-1||[nodes[a],nodes[b]].filter(Boolean).every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>9));
    w=simp(w,leg?.35:.9);
    if(lim){let q=[w[w.length-1]],L=0;for(let i=w.length-2;i>=0;i--){const u=q[q.length-1],v=w[i],d=Math.hypot(u[0]-v[0],u[1]-v[1]);if(L+d>=lim){const t=(lim-L)/d;q.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]);L=lim;break}L+=d;q.push(v)}if(L<lim&&!leg){const u=q[q.length-1],v=q[q.length-2],d=Math.hypot(u[0]-v[0],u[1]-v[1])||1;q.push([u[0]+(u[0]-v[0])/d*(lim-L),u[1]+(u[1]-v[1])/d*(lim-L)])}w=q.reverse()}
    links.push({a,b,n:short(nm),p:w});};
  for(const l of LK)mk(l[0],l[1],N[l[0]],N[l[1]]);const LL={W1:62,W2:62,S1:62,S2:50,S3:62};for(const k in PT)mk(k,PT[k][0],PT[k][1],N[PT[k][0]],leg?LL[k]:cfg.len?.[k]||58);
  if(leg){const o=['A>B','B>E','E>F','C>D','D>G','G>F','C>A','G>E','W1>A','W2>C','S1>A','S2>B','S3>F','N1>D','E1>F'];links.sort((x,y)=>o.indexOf(x.a+'>'+x.b)-o.indexOf(y.a+'>'+y.b));}
  const road=[];for(const l of links)for(let i=1;i<l.p.length;i++)road.push([...l.p[i-1],...l.p[i]]);const dRoad=(x,y)=>{let b=[1e9];for(const s of road){const q=seg(x,y,...s);if(q[0]<b[0])b=q}return b};
  const X0=leg?-288:-250,X1=leg?339:300,Y0=leg?-234:-190,Y1=leg?252:200,inB=q=>q[0]>X0&&q[0]<X1&&q[1]>Y0&&q[1]<Y1;
  /* вода */
  let RV=[],lakes=[];
  if(leg){const main=[[-140,-1152],[-128,-1023],[-132,-881],[-114,-692],[-94,-619],[-21,-522],[60,-453],[209,-407],[423,-364],[540,-325],[680,-205],[800,-60],[836,40],[850,112],[850,204],[861,345],[850,396],[816,442],[719,506],[401,630],[117,752],[63,770]],br=[[853,112],[954,101],[1090,176],[1121,249],[1141,333],[987,406],[893,416],[850,396]];RV=[{w:17.5,p:main.map(p=>TX(...p))},{w:8,p:br.map(p=>TX(...p))}];}
  else{for(const r of BUH){let p=[];for(let i=1;i<r.length;i++){const n=Math.ceil(Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1])/60);for(let j=0;j<n;j++)p.push(TX(r[i-1][0]+(r[i][0]-r[i-1][0])*j/n,r[i-1][1]+(r[i][1]-r[i-1][1])*j/n))}p=p.filter(q=>q[0]>X0-60&&q[0]<X1+60&&q[1]>Y0-60&&q[1]<Y1+60);if(p.length>2)RV.push({w:cfg.rw,p:simp(p,1)})}
    for(const l of LAKES){const p=simp(l.map(q=>TX(...q)),.8);if(p.length>4&&p.some(inB)){let A=0;p.forEach((q,j)=>{const r=p[(j+1)%p.length];A+=q[0]*r[1]-r[0]*q[1]});if(Math.abs(A)/2>30&&!lakes.some(z=>Math.abs(z[0][0]-p[0][0])+Math.abs(z[0][1]-p[0][1])<.5))lakes.push(p)}}}
  const dPoly=(p,x,y)=>{let m=1e9;for(let j=0;j<p.length;j++)m=Math.min(m,seg(x,y,...p[j],...p[(j+1)%p.length])[0]);return inside(p,x,y)?-m:m};
  const dRiv=(x,y)=>{let m=1e9;for(const r of RV)for(let i=1;i<r.p.length;i++)m=Math.min(m,seg(x,y,...r.p[i-1],...r.p[i])[0]-r.w);for(const l of lakes)m=Math.min(m,dPoly(l,x,y));return m};
  /* пам'ятки: якщо стали на дорогу, відсуваємо */
  const marks=cfg.marks.map(m=>{let p=TX(...m.p);if(!leg&&m.r)for(let i=0;i<60;i++){const d=dRoad(...p),need=m.r*.85+4;if(d[0]>=need)break;const dx=p[0]-d[1],dy=p[1]-d[2],l=Math.hypot(dx,dy)||1;p=[p[0]+dx/l*.8,p[1]+dy/l*.8]}const d=dRoad(...p);return{k:m.k,v:m.v||0,n:m.n,x:+p[0].toFixed(2),z:+p[1].toFixed(2),r:m.r,a:+Math.atan2(d[2]-p[1],d[1]-p[0]).toFixed(2)}});
  /* дрібні вулиці */
  const minor=[];for(const w of D.DATA.ways){const M=/trunk|primary|secondary|tertiary/.test(w.hw);const p=w.nd.filter(n=>P[n]).map(n=>TX(...P[n]));let cur=[];const fl=()=>{if(cur.length>1){const s=simp(cur,.3);let L=0;for(let i=1;i<s.length;i++)L+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);const mid=s.map((q,i)=>i?[(q[0]+s[i-1][0])/2,(q[1]+s[i-1][1])/2]:q);if(leg||(!mid.every(q=>dRoad(...q)[0]<6)&&(M||L>9)))minor.push({w:/primary|trunk/.test(w.hw)?3:/secondary|tertiary/.test(w.hw)?2:1,p:s})}cur=[]};for(const q of p){if(inB(q))cur.push(q);else fl()}fl()}
  const mseg=[];for(const m of minor)for(let j=1;j<m.p.length;j++)mseg.push([...m.p[j-1],...m.p[j],m.w]);
  /* будинки */
  const HW=5.7,bl=[],cell=new Map(),ck=(x,y)=>Math.floor(x/12)+','+Math.floor(y/12),reg=b=>{const ks=new Set;for(const q of b.p)for(let a=-1;a<2;a++)for(let c=-1;c<2;c++)ks.add(ck(q[0]+a*12,q[1]+c*12));for(const k of ks)(cell.get(k)||cell.set(k,[]).get(k)).push(b)};
  let cand=[];for(const [c,a] of BLD){const cen=[a.reduce((s,q)=>s+q[0],0)/a.length,a.reduce((s,q)=>s+q[1],0)/a.length];if(!leg&&!inB(TX(...cen)))continue;let p=leg?a.map(q=>TX(...q)):TB(a,cen);if(!p.some(inB))continue;cand.push([c,p])}
  const clean=p=>{p=p.filter((q,j)=>{const r=p[(j+1)%p.length];return Math.hypot(q[0]-r[0],q[1]-r[1])>.12});if(p.length<3)return null;p=simp([...p,p[0]],.12).slice(0,-1);if(p.length<3)return null;let A=0;for(let j=0;j<p.length;j++){const q=p[j],r=p[(j+1)%p.length];A+=q[0]*r[1]-r[0]*q[1]}A/=2;if(Math.abs(A)<1.6)return null;if(A<0)p.reverse();return[p,Math.abs(A)]};
  cand=cand.map(([c,p])=>{const r=clean(p);return r&&{c,p:r[0],A:r[1]}}).filter(Boolean);if(!leg)cand=cand.filter(b=>b.A<700).sort((a,b)=>b.A-a.A);
  const samp=(p,st)=>{const r=[];for(let j=0;j<p.length;j++){const q=p[j],t=p[(j+1)%p.length],s=Math.max(1,Math.ceil(Math.hypot(t[0]-q[0],t[1]-q[1])/st));for(let i=0;i<s;i++)r.push([q[0]+(t[0]-q[0])*i/s,q[1]+(t[1]-q[1])*i/s])}return r};
  for(const b of cand){let p=b.p,ok=true;const cen=()=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length],c0=cen();
    if(marks.some(m=>{const d=Math.hypot(c0[0]-m.x,c0[1]-m.z);return m.r&&(leg?d<m.r:d<m.r+Math.sqrt(b.A)*.5)}))continue;
    for(let it=0;it<3&&ok;it++){let m=[1e9];for(const q of samp(p,1)){const d=dRoad(...q);if(d[0]<m[0])m=d}if(m[0]>=HW)break;const c=cen();if(inside(p,m[1],m[2])){ok=false;break}const dx=c[0]-m[1],dy=c[1]-m[2],l=Math.hypot(dx,dy)||1,s=HW-m[0]+.1;if(s>4.6||it==2){ok=false;break}p=p.map(q=>[q[0]+dx/l*s,q[1]+dy/l*s]);}
    if(!ok||p.some(q=>dRiv(...q)<1.2))continue;
    if(!leg){const c=cen(),sp=samp(p,1.2);const nb=cell.get(ck(...c))||[];for(const o of nb){const R1=Math.sqrt(b.A)*1.6+Math.sqrt(o.A)*1.6;if(Math.hypot(o.c0[0]-c[0],o.c0[1]-c[1])>R1+8)continue;if(sp.some(q=>dPoly(o.p,...q)<.75)||inside(p,...o.p[0])){ok=false;break}}if(!ok)continue;
      for(const s of mseg){const n=Math.max(1,Math.ceil(Math.hypot(s[2]-s[0],s[3]-s[1])/1.5));if(Math.min(s[0],s[2])>c[0]+20||Math.max(s[0],s[2])<c[0]-20||Math.min(s[1],s[3])>c[1]+20||Math.max(s[1],s[3])<c[1]-20)continue;for(let i=0;i<=n&&ok;i++)if(dPoly(p,s[0]+(s[2]-s[0])*i/n,s[1]+(s[3]-s[1])*i/n)<(s[4]>1?3:1.3))ok=false;if(!ok)break}if(!ok)continue;}
    const o={c:b.c,p,A:b.A,c0:cen()};bl.push(o);reg(o);}
  /* парки, дерева */
  const green=[];for(const g of D.TERRAIN.green){const r=Array.isArray(g[0])?g[0]:g;const p=[];for(let j=0;j<r.length;j+=2)p.push(TX(r[j],r[j+1]));if(p.some(inB)){const s=simp([...p,p[0]],.5).slice(0,-1);if(s.length>2)green.push(s)}}
  let sd=7;const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const free=(x,y,r)=>{for(const b of cell.get(ck(x,y))||[]){if(inside(b.p,x,y))return false;for(let j=0;j<b.p.length;j++)if(seg(x,y,...b.p[j],...b.p[(j+1)%b.p.length])[0]<r)return false}return dRiv(x,y)>1.5};
  const minorFree=(x,y)=>mseg.every(s=>seg(x,y,s[0],s[1],s[2],s[3])[0]>(s[4]==1?2.2:3.6));
  const tr=[],tc=new Map,put=(x,y,r,gap)=>{if(!inB([x,y])||tr.length>3700)return;if(dRoad(x,y)[0]<4.9||marks.some(m=>m.r&&Math.hypot(x-m.x,y-m.z)<(leg?m.r>8?5.5:6:m.r*.8)))return;if(!free(x,y,r)||!minorFree(x,y))return;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const t of tc.get(Math.floor(x/4)+a+','+(Math.floor(y/4)+b))||[])if(Math.hypot(t[0]-x,t[1]-y)<gap)return;tr.push([x,y]);const k=Math.floor(x/4)+','+Math.floor(y/4);(tc.get(k)||tc.set(k,[]).get(k)).push([x,y])};
  if(leg)for(let j=0;j<D.EXTRA.tr.length;j+=2)put(...TX(D.EXTRA.tr[j],D.EXTRA.tr[j+1]),.5,1.4);
  for(const l of links)for(let j=1;j<l.p.length;j++){const [a,b]=[l.p[j-1],l.p[j]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(let t=2;t<L;t+=4.6)for(const s of[-5.15,5.15])put(a[0]+(b[0]-a[0])*t/L+nx*s,a[1]+(b[1]-a[1])*t/L+ny*s,.35,2)}
  for(const g of green){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,A=0;g.forEach((q,j)=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);const r=g[(j+1)%g.length];A+=q[0]*r[1]-r[0]*q[1]});const n=Math.min(260,Math.abs(A)/2/13);for(let k=0;k<n*2;k++){const x=x0+R()*(x1-x0),y=y0+R()*(y1-y0);if(inside(g,x,y))put(x,y,.8,2.1)}}
  for(let k=0;k<(leg?5200:7000);k++)put(X0+R()*(X1-X0),Y0+R()*(Y1-Y0),.8,2.6);
  const q=v=>Math.round(v*20),fl=p=>{const r=[];p.forEach((a,j)=>{j?r.push(q(a[0])-q(p[j-1][0]),q(a[1])-q(p[j-1][1])):r.push(q(a[0]),q(a[1]))});return r};
  const out={id,box:[X0,Y0,X1,Y1],nodes:Object.fromEntries(Object.entries(nodes).map(([k,v])=>[k,f2([v])[0]])),links:links.map(l=>({...l,p:f2(l.p)})),river:RV.map(r=>({w:r.w,p:f2(r.p)})),lakes:lakes.map(f2),tram:cfg.tram,trol:cfg.trol||[],marks,rot:cfg.rot,b:bl.map(b=>[b.c,...fl(b.p)]),minor:minor.map(m=>[m.w,...fl(m.p)]),green:green.map(fl),trees:fl(tr)};
  const F=path0.join(OUT,'d/'+id+'.js');fs.writeFileSync(F,'/* '+cfg.n+', дані © OpenStreetMap contributors (ODbL). Створено tools/build_city.js */\n(window.CITIES=window.CITIES||{}).'+id+'='+JSON.stringify(out)+';\n');
  console.log(id,'будинків',bl.length,'з',cand.length,'дерев',tr.length,'КБ',fs.statSync(F).size>>10,'масштаб',SCL.toFixed(3),links.map(l=>l.a+l.b+':'+l.n+' '+Math.round(l.p.reduce((s,p,i)=>i?s+Math.hypot(p[0]-l.p[i-1][0],p[1]-l.p[i-1][1]):0,0))).join(', '));
}
/* ---------- уся Вінниця: огляд ---------- */
function cityMap(){
  const S=.03,T=(x,y)=>[(x-150)*S,(y+60)*S],q=v=>Math.round(v*50),bs=[];const X=[-5400,5700],Y=[-3500,3500];
  for(const [c,a] of BLD){const x=a.reduce((s,p)=>s+p[0],0)/a.length,y=a.reduce((s,p)=>s+p[1],0)/a.length;if(x<X[0]||x>X[1]||y<Y[0]||y>Y[1])continue;let A=0,m=0,k=0;for(let j=0;j<a.length;j++){const p=a[j],r=a[(j+1)%a.length],l=Math.hypot(r[0]-p[0],r[1]-p[1]);A+=p[0]*r[1]-r[0]*p[1];if(l>m){m=l;k=Math.atan2(r[1]-p[1],r[0]-p[0])}}A=Math.abs(A)/2;const lv=c%10;if(A<(lv>=3?90:130))continue;let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const p of a){const u=(p[0]-x)*Math.cos(k)+(p[1]-y)*Math.sin(k),v=-(p[0]-x)*Math.sin(k)+(p[1]-y)*Math.cos(k);u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}const f=Math.sqrt(Math.min(1,A/((u1-u0)*(v1-v0))));const o=T(x,y);bs.push([A,q(o[0]),q(o[1]),q((u1-u0)*f*S),q((v1-v0)*f*S),Math.round(k*50),lv])}
  bs.sort((a,b)=>b[0]-a[0]);const B=bs.slice(0,12000).flatMap(b=>b.slice(1));
  const rd=[];for(const w of D.DATA.ways){const m=/trunk|primary/.test(w.hw)?3:/secondary|tertiary/.test(w.hw)?2:1;const p=simp(w.nd.filter(n=>P[n]).map(n=>T(...P[n])),m>1?.12:.3);let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(p.length<2||(m===1&&L<2.5))continue;rd.push([m,...p.flatMap(a=>[q(a[0]),q(a[1])])])}
  const ring=(r,e)=>simp(r.map(p=>T(...p)),e).flatMap(a=>[q(a[0]),q(a[1])]);
  const gr=[];for(const g of D.TERRAIN.green){const r=Array.isArray(g[0])?g[0]:g,p=[];for(let j=0;j<r.length;j+=2)p.push([r[j],r[j+1]]);const s=ring(p,.25);if(s.length>6)gr.push(s)}
  const tram=[];for(const t of D.TRANS)if(t.t==='tram')for(const c of t.c){const p=[];for(let j=0;j<c.length;j+=2)p.push([c[j],c[j+1]]);tram.push(ring(p,.15))}
  const out={b:B,roads:rd,river:BUH.map(r=>ring(r,.3)),lakes:LAKES.map(l=>ring(l,.2)).filter(l=>l.length>8),green:gr,tram,d:Object.keys(DIST).map(id=>{const c=DIST[id],a=c.at||LEG.at;return{id,n:c.n,sub:c.sub,x:+T(...a)[0].toFixed(1),z:+T(...a)[1].toFixed(1)}})};
  const F=path0.join(OUT,'citymap.js');fs.writeFileSync(F,'/* Огляд Вінниці, дані © OpenStreetMap contributors (ODbL). Створено tools/build_city.js */\nwindow.CITYMAP='+JSON.stringify(out)+';\n');console.log('огляд: коробок',B.length/6,'доріг',rd.length,'КБ',fs.statSync(F).size>>10);
}
const want=process.argv.slice(2);for(const id of want.length?want.filter(w=>DIST[w]):Object.keys(DIST))build(id);if(!want.length||want.includes('map'))cityMap();

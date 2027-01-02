'use strict';
/* Правила гри без жодного малювання: поле, матчі, спецфішки, боси.
   Той самий файл працює в браузері й у Node (боти для балансу). */
const W=7,H=8,NC=5;
const BAG=9;                       // картата сумка: не збирається в ряд, має впасти донизу
const COMPANION={                  // помічники: колір, що їх заряджає, і скільки фішок треба
  dog:{t:1,need:[20,17,14]},
  baba:{t:0,need:[24,21,18]},
  wife:{t:4,need:[24,21,18]},
  vasya:{t:3,need:[22,19,16]},
  tolik:{t:1,need:[24,21,18]},
  hacker:{t:2,need:[28,24,20]}
};
function rngFrom(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

class Board{
  /* cfg: {map:[8 рядків], goals:[{k,need}], moves, boss?, start?:[sp...]} */
  constructor(cfg,rnd){
    this.rnd=rnd||Math.random;this.uid=1;this.cfg=cfg;
    const n=W*H,z=()=>new Array(n).fill(0);
    this.t=new Array(n).fill(null);this.hole=z();this.box=z();this.ice=z();this.chain=z();this.debt=z();
    this.cont=z();this.cat=z();this.belt=z();   // контейнер свого кольору (колір+1), кіт (життя), стрічка (±1)
    this.port=z();this.meteor=cfg.meteor?{every:cfg.meteor,left:cfg.meteor,i:-1}:null;this.flip=cfg.flip?{every:cfg.flip,left:cfg.flip}:null;this.up=false;   // портал, метеорити, зміна гравітації
    this.moves=cfg.moves;this.maxMoves=cfg.moves;this.turn=0;this.used=0;
    this.colors=cfg.colors||NC;
    this.stat={tiles:[0,0,0,0,0],made:{},combo:0,box:0,ice:0,chain:0,bag:0,debt:0,cont:0,cat:0,casc:0,mega:0,boom:0};
    let bagsOn=0;
    for(let r=0;r<H;r++)for(let c=0;c<W;c++){
      const i=r*W+c,ch=(cfg.map[r]||'.......')[c]||'.';
      if(ch==='#')this.hole[i]=1;else if(ch==='b')this.box[i]=1;else if(ch==='B')this.box[i]=2;else if(ch==='S')this.box[i]=3;
      else if(ch==='i')this.ice[i]=1;else if(ch==='I')this.ice[i]=2;else if(ch==='c')this.chain[i]=1;else if(ch==='d')this.debt[i]=1;
      else if(ch>='0'&&ch<='4')this.cont[i]=+ch+1;else if(ch==='k')this.cat[i]=1;else if(ch==='K')this.cat[i]=2;
      else if(ch==='o')this.port[i]=1;
      else if(ch==='>')this.belt[i]=1;else if(ch==='<')this.belt[i]=-1;
      else if(ch==='j'){this.ice[i]=1;this.chain[i]=1;}
      else if(ch==='*'){this.t[i]={id:this.uid++,t:BAG,sp:null};bagsOn++;}
    }
    this.bagsLeft=0;
    const cnt={box:this.box.filter(x=>x).length,ice:this.ice.filter(x=>x).length,chain:this.chain.filter(x=>x).length,debt:this.debt.filter(x=>x).length,cont:this.cont.filter(x=>x).length,cat:this.cat.filter(x=>x).length};
    this.goals=cfg.goals.map(g=>{const o={k:g.k,need:g.need||cnt[g.k]||0,have:0};if(g.k==='bag')this.bagsLeft=Math.max(0,o.need-bagsOn);return o;});
    this.boss=cfg.boss?Object.assign({},cfg.boss,{max:cfg.boss.hp,left:cfg.boss.every,ban:-1}):null;
    if(this.boss)this.goals.unshift({k:'boss',need:this.boss.hp,have:0});
    this.puz=cfg.puz?1:0;if(this.puz){for(let i=0;i<n;i++)this.t[i]=cfg.puz[i]<0?null:{id:this.uid++,t:cfg.puz[i],sp:null};return;}   // задача: поле дане, нові фішки не падають
    this.fill();
    for(const sp of cfg.start||[])this.putSpecial(sp);
    this.aim();
  }
  /* ---- заповнення ---- */
  plain(i){return !this.hole[i]&&!this.box[i]&&!this.debt[i]&&!this.cont[i]&&!this.cat[i];}      // тут може стояти фішка
  free(i){return this.plain(i)&&!this.chain[i];}                    // фішка тут рухається
  fill(){
    for(let tries=0;tries<400;tries++){
      for(let i=0;i<W*H;i++){
        if(!this.plain(i)||(this.t[i]&&this.t[i].t===BAG))continue;
        let k=0,t;do{t=Math.floor(this.rnd()*this.colors);this.t[i]={id:this.uid++,t,sp:null};}while(this.makesMatch(i)&&++k<30);
      }
      if(!this.findGroups().length&&this.findMoves(1).length)return;
    }
  }
  col(i){const x=this.t[i];return x&&!x.sp&&x.t<NC?x.t:-1;}
  makesMatch(i){ // перевірка лише вгору та вліво, поки поле заповнюється
    const r=i/W|0,c=i%W,t=this.t[i].t,g=(y,x)=>y>=0&&x>=0&&x<W?this.col(y*W+x):-1;
    return (g(r,c-1)===t&&g(r,c-2)===t)||(g(r-1,c)===t&&g(r-2,c)===t)||(g(r,c-1)===t&&g(r-1,c)===t&&g(r-1,c-1)===t)||(g(r-1,c)===t&&g(r-1,c+1)===t&&g(r,c+1)===t);
  }
  putSpecial(sp,ev){
    const list=[];for(let i=0;i<W*H;i++)if(this.free(i)&&this.col(i)>=0)list.push(i);
    if(!list.length)return -1;
    const i=list[Math.floor(this.rnd()*list.length)];
    this.t[i].sp=sp==='r'?(this.rnd()<.5?'h':'v'):sp;this.t[i].t=-1;
    if(ev)ev.push({i,id:this.t[i].id,sp:this.t[i].sp});
    return i;
  }
  /* ---- пошук матчів ---- */
  findGroups(){
    const n=W*H,par=new Array(n).fill(-1),runs=[];
    const find=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x;};
    const add=(cells,dir)=>{runs.push({cells,dir});for(const x of cells)if(par[x]<0)par[x]=x;for(const x of cells)par[find(x)]=find(cells[0]);};
    for(let r=0;r<H;r++)for(let c=0;c<W;){const t=this.col(r*W+c);let e=c;if(t>=0)while(e+1<W&&this.col(r*W+e+1)===t)e++;
      if(e-c>=2){const a=[];for(let x=c;x<=e;x++)a.push(r*W+x);add(a,'h');}c=e+1;}
    for(let c=0;c<W;c++)for(let r=0;r<H;){const t=this.col(r*W+c);let e=r;if(t>=0)while(e+1<H&&this.col((e+1)*W+c)===t)e++;
      if(e-r>=2){const a=[];for(let y=r;y<=e;y++)a.push(y*W+c);add(a,'v');}r=e+1;}
    for(let r=0;r<H-1;r++)for(let c=0;c<W-1;c++){const i=r*W+c,t=this.col(i);if(t>=0&&this.col(i+1)===t&&this.col(i+W)===t&&this.col(i+W+1)===t)add([i,i+1,i+W,i+W+1],'q');}
    const g=new Map();
    for(const run of runs){const k=find(run.cells[0]);if(!g.has(k))g.set(k,{cells:new Set(),h:0,v:0,q:0});const G=g.get(k);
      run.cells.forEach(x=>G.cells.add(x));G[run.dir]=Math.max(G[run.dir],run.dir==='q'?1:run.cells.length);}
    return [...g.values()].map(G=>({cells:[...G.cells],t:this.col([...G.cells][0]),
      sp:Math.max(G.h,G.v)>=5?'disco':G.h&&G.v?'bomb':G.h===4?'v':G.v===4?'h':G.q?'bird':null}));
  }
  near(a,b){const ra=a/W|0,rb=b/W|0;return Math.abs(ra-rb)+Math.abs(a%W-b%W)===1;}
  swappable(i){return this.free(i)&&!!this.t[i];}
  /* що станеться від обміну: список груп (без зміни поля) */
  tryGroups(a,b){
    const T=this.t,x=T[a];T[a]=T[b];T[b]=x;
    const t1=this.localMatch(a),t2=this.localMatch(b);
    let g=[];if(t1||t2)g=this.findGroups();
    T[b]=T[a];T[a]=x;return g;
  }
  localMatch(i){
    const t=this.col(i);if(t<0)return false;const r=i/W|0,c=i%W,g=(y,x)=>y>=0&&x>=0&&x<W&&y<H&&this.col(y*W+x)===t;
    let h=1,v=1;for(let x=c-1;g(r,x);x--)h++;for(let x=c+1;g(r,x);x++)h++;for(let y=r-1;g(y,c);y--)v++;for(let y=r+1;g(y,c);y++)v++;
    if(h>2||v>2)return true;
    for(const dy of[-1,1])for(const dx of[-1,1])if(g(r+dy,c)&&g(r,c+dx)&&g(r+dy,c+dx))return true;
    return false;
  }
  findMoves(limit){
    const out=[];
    for(let i=0;i<W*H;i++){
      if(!this.swappable(i))continue;
      for(const j of[(i%W<W-1)?i+1:-1,i+W<W*H?i+W:-1]){
        if(j<0||!this.swappable(j))continue;
        const A=this.t[i],B=this.t[j];
        if(A.sp||B.sp){out.push({a:i,b:j,sp:1});if(out.length>=limit)return out;continue;}
        if(A.t===B.t)continue;
        const T=this.t;T[i]=B;T[j]=A;const ok=this.localMatch(i)||this.localMatch(j);T[i]=A;T[j]=B;
        if(ok){out.push({a:i,b:j});if(out.length>=limit)return out;}
      }
    }
    return out;
  }
  /* ---- хід ---- */
  goal(k,n){for(const g of this.goals)if(g.k===k&&g.have<g.need){g.have=Math.min(g.need,g.have+(n||1));return true;}return false;}
  done(){return this.goals.every(g=>g.have>=g.need);}
  move(a,b){
    if(!this.near(a,b)||!this.swappable(a)||!this.swappable(b))return null;
    const A=this.t[a],B=this.t[b],ev=[];
    if(!A.sp&&!B.sp){const g=A.t===B.t?[]:this.tryGroups(a,b);if(!g.length)return null;}
    ev.push({e:'swap',a,b,ida:A.id,idb:B.id});
    this.t[a]=B;this.t[b]=A;this.moves--;this.turn++;
    let acts=[];
    if(A.sp&&B.sp){
      acts=[{combo:[A.sp,B.sp],i:b,j:a}];this.stat.mega++;
    }else if(A.sp)acts=[{i:b,sp:A.sp,with:B.t}];
    else if(B.sp)acts=[{i:a,sp:B.sp,with:A.t}];
    this.resolve(ev,acts,[b,a]);this.endTurn(ev);return ev;
  }
  tap(i){
    const x=this.t[i];if(!x||!x.sp||!this.free(i))return null;
    const ev=[];this.moves--;this.turn++;this.resolve(ev,[{i,sp:x.sp,with:-1}],[]);this.endTurn(ev);return ev;
  }
  /* бустери й помічники: не витрачають хід */
  hammer(i){if(this.hole[i])return null;const ev=[];this.resolve(ev,[{i,sp:'hit'}],[]);this.calm(ev);return ev;}
  cross(i){if(this.hole[i])return null;const ev=[];this.resolve(ev,[{i,sp:'cross'}],[]);this.calm(ev);return ev;}
  shuffle(){const ev=[];this.doShuffle(ev);this.calm(ev);return ev;}
  power(kind,lv){
    const ev=[];lv=lv||0;const pw={e:'power',kind,put:[]};ev.push(pw);
    const cells=[];for(let i=0;i<W*H;i++)if(!this.hole[i])cells.push(i);
    if(kind==='dog'){for(const s of lv>1?['bomb','r','bird']:lv?['bomb','r']:['r','bird'])this.putSpecial(s,pw.put);}
    else if(kind==='hacker'){this.putSpecial('disco',pw.put);if(lv>0)this.putSpecial('r',pw.put);if(lv>1)this.putSpecial('bomb',pw.put);}
    else if(kind==='wife'){this.moves+=3+lv;pw.moves=3+lv;}
    else if(kind==='baba'){
      const rows=[];for(let r=0;r<H;r++){let v=0;for(let c=0;c<W;c++)v+=this.worth(r*W+c);rows.push([v,r]);}
      rows.sort((a,b)=>b[0]-a[0]);const acts=rows.slice(0,2+(lv>1?1:0)).map(([,r])=>({i:r*W,sp:'row'}));pw.rows=acts.map(a=>a.i/W);
      this.resolve(ev,acts,[]);
    }else if(kind==='tolik'){
      const b=cells.map(i=>[this.box[i]||this.debt[i]||this.chain[i]||this.ice[i]||this.cont[i]||this.cat[i]?this.worth(i)+this.rnd():0,i]).filter(x=>x[0]).sort((x,y)=>y[0]-x[0]).slice(0,5+lv);
      const hits=b.map(x=>({i:x[1],sp:'hit',strong:1}));
      if(this.boss){pw.boss=14+6*lv;this.hurt(pw.boss,ev,0,-1);}
      else while(hits.length<4){hits.push({i:cells[Math.floor(this.rnd()*cells.length)],sp:'hit'});}
      this.resolve(ev,hits,[]);
    }else if(kind==='vasya'){
      const n=[0,0,0,0,0];for(const i of cells)if(this.col(i)>=0&&this.free(i))n[this.col(i)]++;
      const want=this.goals.filter(g=>/^t\d/.test(g.k)&&g.have<g.need).map(g=>+g.k[1]);
      const to=this.boss?this.boss.weak:want.length?want[Math.floor(this.rnd()*want.length)]:n.indexOf(Math.max(...n));
      const from=n.map((v,t)=>[t===to?-1:v,t]).sort((x,y)=>y[0]-x[0]).slice(0,lv>1?2:1).map(x=>x[1]);
      pw.turn=[];for(const i of cells)if(from.includes(this.col(i))&&this.free(i)){this.t[i].t=to;pw.turn.push({i,id:this.t[i].id,t:to});}
      this.resolve(ev,[],[]);
    }
    this.calm(ev);return ev;
  }
  worth(i){ // наскільки клітинка корисна для цілей
    if(this.hole[i])return 0;const un=k=>this.goals.some(g=>g.k===k&&g.have<g.need);
    if(this.box[i])return un('box')?5:2;if(this.debt[i])return un('debt')?7:4;if(this.cont[i])return un('cont')?6:3;if(this.cat[i])return un('cat')?7:3;
    let v=0;if(this.chain[i])v+=un('chain')?5:1.5;if(this.ice[i])v+=un('ice')?5:0;
    const x=this.t[i];if(x){if(x.t===BAG)return 0;const c=this.col(i);if(c>=0&&un('t'+c))v+=2.5;if(this.boss&&c===this.boss.weak)v+=2;
      for(let r=(i/W|0)-1;r>=0;r--){const y=this.t[r*W+i%W];if(y&&y.t===BAG){v+=3.5;break;}}v+=.3;}
    return v;
  }
  target(ban){let best=-1,bv=-1;for(let i=0;i<W*H;i++){if(this.hole[i]||ban.has(i))continue;const v=this.worth(i)+this.rnd()*.9;if((this.t[i]&&this.t[i].t!==BAG||this.box[i]||this.debt[i]||this.cont[i]||this.cat[i])&&v>bv){bv=v;best=i;}}return best;}
  hurt(n,ev,at,from){const b=this.boss;if(!b||b.hp<=0)return;b.hp=Math.max(0,b.hp-n);this.goal('boss',n);}
  /* розв'язання ходу: хвилі «вибух → падіння», поки щось відбувається */
  resolve(ev,acts,pivots){
    let wave=0;
    for(;;wave++){
      this.catHit=new Set();
      const groups=this.findGroups();
      if(!groups.length&&!acts.length)break;
      const p={e:'clear',wave,hits:[],fx:[],born:[],groups:groups.length};
      const queue=[],gone=new Set(),birds=new Set(),rocks=[];
      const cellHit=(i,at,src)=>{ // src: 'm' матч, 'b' вибух
        if(i<0||this.hole[i])return;
        if(this.box[i]){this.box[i]--;this.stat.box+=this.box[i]?0:1;p.hits.push({i,at,k:'box',left:this.box[i]});if(!this.box[i])p.g=this.goal('box')||p.g;return;}
        if(this.debt[i]){this.debt[i]=0;this.stat.debt++;this.debtHit=true;this.goal('debt');p.hits.push({i,at,k:'debt'});return;}
        if(this.cont[i]){const c=this.cont[i]-1;this.cont[i]=0;this.stat.cont++;this.goal('cont');p.hits.push({i,at,k:'cont',c});return;}
        if(this.cat[i]){if(this.catHit.has(i))return;this.catHit.add(i);this.cat[i]--;if(!this.cat[i]){this.stat.cat++;this.goal('cat');}p.hits.push({i,at,k:'cat',left:this.cat[i]});return;}
        const x=this.t[i];if(!x)return;
        if(x.t===BAG)return;
        if(this.chain[i]){this.chain[i]=0;this.stat.chain++;const g=this.goal('chain');p.hits.push({i,at,k:'chain',g});gone.add(i);return;}
        if(gone.has(i))return;gone.add(i);
        if(this.ice[i]){this.ice[i]--;if(!this.ice[i]){this.stat.ice++;this.goal('ice');}p.hits.push({i,at,k:'ice',left:this.ice[i]});}
        if(x.sp){queue.push({i,sp:x.sp,with:-1,at});this.t[i]=null;p.hits.push({i,at,k:'sp',id:x.id,sp:x.sp});return;}
        this.t[i]=null;this.stat.tiles[x.t]++;const g=this.goal('t'+x.t);
        const h={i,at,k:'tile',id:x.id,t:x.t,g};
        if(this.boss&&this.boss.hp>0){const d=x.t===this.boss.ban?0:x.t===this.boss.weak?3:1;if(d){h.dmg=d;this.hurt(d);}}
        p.hits.push(h);
      };
      /* матчі */
      const adj=new Map();
      for(const g of groups){
        let born=-1;
        if(g.sp&&!this.puz){const ok=g.cells.filter(i=>!this.chain[i]);born=pivots.find(x=>ok.includes(x));if(born===undefined)born=ok.length?ok[ok.length>>1]:-1;}
        for(const i of g.cells){
          cellHit(i,0,'m');
          const r=i/W|0,c=i%W;for(const[y,x]of[[r-1,c],[r+1,c],[r,c-1],[r,c+1]])if(y>=0&&x>=0&&y<H&&x<W){const j=y*W+x;if(this.box[j]||this.debt[j]||this.cat[j]||this.cont[j]===g.t+1)adj.set(j,1);}
        }
        if(born>=0){const n={id:this.uid++,t:-1,sp:g.sp};this.t[born]=n;p.born.push({i:born,id:n.id,sp:g.sp,from:g.cells,t:g.t});const k=g.sp==='h'||g.sp==='v'?'r':g.sp;this.stat.made[k]=(this.stat.made[k]||0)+1;}
      }
      for(const j of adj.keys())cellHit(j,60,'m');
      const newborn=new Set(p.born.map(b=>b.i));
      const blast=(i,at)=>{if(!newborn.has(i))cellHit(i,at,'b');};
      /* спецфішки */
      for(const a of acts)queue.push(Object.assign({at:0},a));
      acts=[];let guard=0;
      while(queue.length&&guard++<300){
        queue.sort((x,y)=>x.at-y.at);const q=queue.shift(),r=q.i/W|0,c=q.i%W,at=q.at;
        const take=i=>{const x=this.t[i];if(x&&x.sp){p.hits.push({i,at,k:'sp',id:x.id,sp:x.sp,own:1});this.t[i]=null;gone.add(i);if(this.ice[i]){this.ice[i]--;if(!this.ice[i]){this.stat.ice++;this.goal('ice');}p.hits.push({i,at,k:'ice',left:this.ice[i]});}}};
        const line=(dir,rr,cc,d0)=>{if(rr<0||cc<0||rr>=H||cc>=W)return;p.fx.push({k:'rocket',dir,r:rr,c:cc,at:d0});for(let x=0;x<(dir==='h'?W:H);x++){const d=Math.abs(x-(dir==='h'?cc:rr));blast(dir==='h'?rr*W+x:x*W+cc,d0+d*38);}};
        const boom=(R,arm,d0)=>{p.fx.push({k:'boom',r,c,R:arm,at:d0});for(let y=-arm;y<=arm;y++)for(let x=-arm;x<=arm;x++){if(r+y<0||c+x<0||r+y>=H||c+x>=W)continue;const m=Math.max(Math.abs(x),Math.abs(y));if(m<=R||(m<=arm&&(!x||!y)))blast((r+y)*W+c+x,d0+60+m*40);}};
        const fly=(sp,d0)=>{const tg=this.target(birds);if(tg<0)return;birds.add(tg);const toBoss=this.boss&&this.boss.hp>0&&!sp;p.fx.push({k:'bird',r,c,to:toBoss?-1:tg,sp:sp||null,at:d0});
          if(toBoss){this.hurt(8);p.hits.push({i:q.i,at:d0+520,k:'bossbird',dmg:8});return;}
          if(sp)queue.push({i:tg,sp,at:d0+520,land:1});else queue.push({i:tg,sp:'hit',at:d0+520});};
        if(q.combo){
          take(q.i);take(q.j);this.stat.combo++;const s=q.combo.map(x=>x==='h'||x==='v'?'r':x).sort().join('+');p.mega=s;
          if(s==='r+r'){line('h',r,c,at);line('v',r,c,at);}
          else if(s==='bomb+r'){for(const d of[-1,0,1]){line('h',r+d,c,at);line('v',r,c+d,at+90);}}
          else if(s==='bomb+bomb')boom(2,3,at);
          else if(s==='bird+bird'){for(let k=0;k<3;k++)fly(null,at+k*110);}
          else if(s==='bird+r'||s==='bird+bomb'){fly(q.combo.find(x=>x!=='bird'),at);}
          else if(s==='disco+disco'){p.fx.push({k:'nova',r,c,at});for(let i=0;i<W*H;i++)blast(i,at+120+Math.hypot((i/W|0)-r,i%W-c)*70);}
          else{ // диско + щось: усі фішки найчастішого кольору стають цим
            const sp=q.combo.find(x=>x!=='disco'),t=this.common();const list=[];for(let i=0;i<W*H;i++)if(this.col(i)===t&&this.free(i))list.push(i);
            const nb=[];p.fx.push({k:'disco',r,c,to:list,at,make:sp});
            list.slice(0,14).forEach((i,k)=>{const s2=sp==='h'||sp==='v'?(this.rnd()<.5?'h':'v'):sp;this.stat.tiles[t]++;const g=this.goal('t'+t);if(this.boss&&t!==this.boss.ban)this.hurt(t===this.boss.weak?3:1);
              nb.push({i,id:this.t[i].id,sp:s2,g,t});this.t[i].sp=s2;this.t[i].t=-1;queue.push({i,sp:s2,with:-1,at:at+500+k*70,conv:1});});
            p.conv=nb;
          }
          continue;
        }
        if(q.sp!=='hit'&&q.sp!=='cross'&&q.sp!=='row'&&q.sp!=='meteor'&&!q.land){if(this.t[q.i]&&this.t[q.i].sp)take(q.i);else if(q.conv)continue;this.stat.boom++;}
        if(q.sp==='h'||q.sp==='v')line(q.sp,r,c,at);
        else if(q.sp==='cross'){line('h',r,c,at);line('v',r,c,at);}
        else if(q.sp==='row'){p.fx.push({k:'broom',r,at});for(let x=0;x<W;x++)blast(r*W+x,at+x*70);}
        else if(q.sp==='bomb')boom(1,2,at);
        else if(q.sp==='meteor'){boom(1,1,at);rocks.push(q.i);}
        else if(q.sp==='hit'){if(q.strong){p.fx.push({k:'fist',i:q.i,at});while(this.box[q.i])cellHit(q.i,at,'b');if(this.debt[q.i]||this.chain[q.i]||this.cont[q.i]||this.cat[q.i])cellHit(q.i,at,'b');else if(this.t[q.i]&&this.ice[q.i])cellHit(q.i,at,'b');}else{gone.delete(q.i);blast(q.i,at);}}
        else if(q.sp==='bird'){for(const[y,x]of[[r-1,c],[r+1,c],[r,c-1],[r,c+1]])if(y>=0&&x>=0&&y<H&&x<W)blast(y*W+x,at);fly(null,at+40);}
        else if(q.sp==='disco'){
          const t=q.with>=0&&q.with<NC?q.with:this.common();const list=[];for(let i=0;i<W*H;i++)if(this.col(i)===t)list.push(i);
          p.fx.push({k:'disco',r,c,to:list,at});list.forEach((i,k)=>blast(i,at+260+k*32));
        }
      }
      for(const i of rocks)if(this.plain(i)&&!this.t[i]&&!this.chain[i]){this.box[i]=1;(p.rocks=p.rocks||[]).push(i);}   // метеорит лишає по собі камінь
      ev.push(p);this.stat.casc=Math.max(this.stat.casc,wave+1);
      pivots=[];this.fall(ev);
    }
    this.waves=wave;return ev;
  }
  common(){const n=[0,0,0,0,0];for(let i=0;i<W*H;i++)if(this.col(i)>=0)n[this.col(i)]++;const w=n.map((v,t)=>v+(this.goals.some(g=>g.k==='t'+t&&g.have<g.need)?4:0)+(this.boss&&t===this.boss.weak?4:0)-(v?0:99));return w.indexOf(Math.max(...w));}
  /* ---- падіння: покроково, з діагоналями повз перешкоди ---- */
  fall(ev){
    const f={e:'fall',paths:new Map(),steps:0,got:[]};
    const bottom=i=>{let r=(i/W|0)+1;const c=i%W;while(r<H){if(!this.hole[r*W+c])return false;r++;}return true;};
    for(let step=0;step<60;step++){
      let any=false;const mv=new Set();
      const go=(from,to)=>{const x=this.t[from];this.t[from]=null;this.t[to]=x;mv.add(x.id);if(!f.paths.has(x.id))f.paths.set(x.id,{id:x.id,t:x.t,sp:x.sp,from,p:[]});f.paths.get(x.id).p.push([step,to]);any=true;};
      for(let r=H-1;r>=0;r--)for(let c=0;c<W;c++){
        const i=r*W+c;if(!this.plain(i)||this.t[i]||this.chain[i])continue;
        const up=i-W;
        if(this.puz&&r===0)continue;
        if(r===0||this.hole[up]){
          if(r===0||this.topOpen(up)){
            const bag=this.bagsLeft>0&&r===0&&this.bagCount()<2&&this.rnd()<.25;if(bag)this.bagsLeft--;
            const x={id:this.uid++,t:bag?BAG:Math.floor(this.rnd()*this.colors),sp:null};
            this.t[i]=x;mv.add(x.id);f.paths.set(x.id,{id:x.id,t:x.t,sp:null,from:-1,p:[[step,i]]});any=true;continue;
          }
        }
        if(r>0&&this.t[up]&&!mv.has(this.t[up].id)&&!this.chain[up]){go(up,i);continue;}
        if(r>0&&(this.box[up]||this.debt[up]||this.chain[up]||this.hole[up]||this.cont[up]||this.cat[up])){
          for(const d of(this.rnd()<.5?[-1,1]:[1,-1])){
            const cc=c+d,j=up+d;if(cc<0||cc>=W||!this.free(j)||!this.t[j]||mv.has(this.t[j].id))continue;
            const under=j+W;if(this.plain(under)&&!this.t[under]&&!this.chain[under])continue;
            go(j,i);break;
          }
        }
      }
      for(let i=0;i<W*H;i++)if(this.t[i]&&this.t[i].t===BAG&&bottom(i)){f.got.push({i,id:this.t[i].id,step:step+1});this.t[i]=null;this.stat.bag++;this.goal('bag');any=true;}
      if(!any)break;f.steps=step+1;
    }
    f.paths=[...f.paths.values()];ev.push(f);
  }
  topOpen(i){for(;i>=0;i-=W)if(!this.hole[i])return false;return true;}
  bagCount(){let n=0;for(const x of this.t)if(x&&x.t===BAG)n++;return n;}
  /* ---- кінець ходу ---- */
  calm(ev){
    if(this.puz||this.done())return;
    for(let k=0;k<12&&!this.findMoves(1).length;k++){
      this.doShuffle(ev);if(this.findMoves(1).length)return;
      /* поле зовсім заблоковане: знімаємо кілька перешкод, щоб хід завжди був */
      const l=[];for(let i=0;i<W*H;i++)if(this.chain[i]||this.debt[i]||this.box[i]||this.cont[i]||this.cat[i])l.push(i);
      const acts=[];for(let n=0;n<4&&l.length;n++)acts.push({i:l.splice(Math.floor(this.rnd()*l.length),1)[0],sp:'hit',strong:1});
      if(!acts.length)return;this.resolve(ev,acts,[]);
    }
  }
  endTurn(ev){
    if(!this.done()){
      this.shiftBelts(ev);this.shiftPorts(ev);this.jumpCats(ev);
    }
    if(!this.done()&&this.moves>0){
      if(this.meteor&&--this.meteor.left<=0){const i=this.meteor.i;this.meteor.left=this.meteor.every;if(i>=0){ev.push({e:'meteor',i});this.resolve(ev,[{i,sp:'meteor'}],[]);}this.aim(ev);}
      if(this.flip&&--this.flip.left<=0){this.flip.left=this.flip.every;this.turnOver(ev);}
    }
    if(!this.done()){
      if(this.debt.some(x=>x)){
        if(!this.debtHit)this.spread(ev,1);
      }
      const b=this.boss;
      if(b&&!b.calm&&!b.rage&&b.hp>0&&b.hp<=b.max/2&&this.moves>0){ // друга фаза: б'є частіше, але губить по дорозі спецфішки
        b.rage=1;b.every=Math.max(2,b.every-1);b.left=Math.min(b.left,b.every)+1;const e={e:'rage',put:[]};ev.push(e);this.putSpecial('bomb',e.put);this.putSpecial('r',e.put);}
      if(this.boss&&this.boss.hp>0&&this.moves>0){this.boss.left--;if(this.boss.left<=0){this.boss.left=this.boss.every;this.attack(ev);}}
    }
    this.debtHit=false;this.calm(ev);
  }
  /* стрічка: суцільний відрізок рядка прокручується на одну клітинку */
  shiftBelts(ev){
    const mv=[];
    for(let r=0;r<H;r++)for(let c=0;c<W;){
      const d=this.belt[r*W+c];if(!d){c++;continue;}let e=c;while(e+1<W&&this.belt[r*W+e+1]===d)e++;
      const a=[];for(let x=c;x<=e;x++)a.push(r*W+x);c=e+1;
      if(a.length<2||a.some(i=>!this.free(i)||!this.t[i]))continue;
      const xs=a.map(i=>this.t[i]),n=a.length;a.forEach((i,k)=>{const q=(k+d+n)%n;this.t[a[q]]=xs[k];mv.push({id:xs[k].id,from:i,to:a[q],wrap:Math.abs(q-k)>1,d});});
    }
    if(!mv.length)return;ev.push({e:'belt',mv});this.resolve(ev,[],[]);
  }
  /* портали міняють свої фішки по колу щоходу */
  shiftPorts(ev){
    const a=[];for(let i=0;i<W*H;i++)if(this.port[i]&&this.free(i)&&this.t[i])a.push(i);if(a.length<2)return;
    const xs=a.map(i=>this.t[i]),mv=[];a.forEach((i,k)=>{const q=a[(k+1)%a.length];this.t[q]=xs[k];mv.push({id:xs[k].id,from:i,to:q});});
    ev.push({e:'port',mv});this.resolve(ev,[],[]);
  }
  /* куди впаде наступний метеорит: видно заздалегідь */
  aim(ev){if(!this.meteor)return;const l=this.pickTiles(1,i=>i>=W&&!this.port[i]&&!(this.t[i]&&this.t[i].t===BAG));this.meteor.i=l.length?l[0]:-1;if(ev)ev.push({e:'aim',i:this.meteor.i});}
  /* гравітація навпаки: рядки дзеркально міняються, а екран малює поле догори дриґом, тож фішки лишаються на місці й падають угору */
  turnOver(ev){
    const m=a=>{const b=a.slice();for(let r=0;r<H;r++)for(let c=0;c<W;c++)a[r*W+c]=b[(H-1-r)*W+c];};
    [this.t,this.hole,this.box,this.ice,this.chain,this.debt,this.cont,this.cat,this.belt,this.port].forEach(m);this.up=!this.up;
    if(this.meteor&&this.meteor.i>=0)this.meteor.i=(H-1-(this.meteor.i/W|0))*W+this.meteor.i%W;
    ev.push({e:'flip',up:this.up});this.fall(ev);this.resolve(ev,[],[]);
  }
  /* кіт щоходу перестрибує на сусідню клітинку, фішка стає на його місце */
  jumpCats(ev){
    const mv=[];
    for(const i of this.cat.map((x,k)=>x?k:-1).filter(k=>k>=0)){
      const l=[i%W?i-1:-1,i%W<W-1?i+1:-1,i-W,i+W].filter(j=>j>=0&&j<W*H&&this.free(j)&&this.col(j)>=0&&!this.belt[j]&&!this.ice[j]&&!this.port[j]);
      if(!l.length)continue;const j=l[Math.floor(this.rnd()*l.length)];
      mv.push({from:i,to:j,id:this.t[j].id,hp:this.cat[i]});this.t[i]=this.t[j];this.t[j]=null;this.cat[j]=this.cat[i];this.cat[i]=0;
    }
    if(!mv.length)return;ev.push({e:'cat',mv});this.resolve(ev,[],[]);
  }
  pickTiles(n,flt){const l=[];for(let i=0;i<W*H;i++)if(this.free(i)&&!this.belt[i]&&!this.port[i]&&this.col(i)>=0&&(!flt||flt(i)))l.push(i);const o=[];while(o.length<n&&l.length)o.push(l.splice(Math.floor(this.rnd()*l.length),1)[0]);return o;}
  spread(ev,n){
    if(this.debt.filter(x=>x).length>=14)return;
    const l=this.pickTiles(n,i=>[i-1,i+1,i-W,i+W].some(j=>j>=0&&j<W*H&&this.debt[j]&&this.near(i,j)));
    if(!l.length)return;for(const i of l){const id=this.t[i].id;this.t[i]=null;this.debt[i]=1;for(const g of this.goals)if(g.k==='debt')g.need++;ev.push({e:'debt',i,id});}
  }
  attack(ev){
    const b=this.boss,a={e:'attack',atk:b.atk,cells:[]};ev.push(a);
    const box=(n,hp)=>{if(this.box.filter(x=>x).length>12)return;for(const i of this.pickTiles(n,i=>i>=W)){a.cells.push({i,id:this.t[i].id,k:'box',hp});this.t[i]=null;this.box[i]=hp;}};
    const chain=n=>{if(this.chain.filter(x=>x).length>14)return;for(const i of this.pickTiles(n)){this.chain[i]=1;a.cells.push({i,k:'chain'});}};
    const debt=n=>{if(this.debt.filter(x=>x).length>12)return;for(const i of this.pickTiles(n)){a.cells.push({i,id:this.t[i].id,k:'debt'});this.t[i]=null;this.debt[i]=1;}};
    const heal=n=>{const h=Math.min(n,b.max-b.hp);if(h>0){b.hp+=h;const g=this.goals[0];g.have=Math.max(0,g.have-h);a.heal=h;}};
    if(b.atk==='box')box(2,1);
    else if(b.atk==='chain')chain(3);
    else if(b.atk==='lure'){a.turn=[];for(const i of this.pickTiles(5,i=>this.col(i)===b.weak)){let t;do t=Math.floor(this.rnd()*NC);while(t===b.weak);this.t[i].t=t;a.turn.push({i,id:this.t[i].id,t});}box(1,2);}
    else if(b.atk==='throw'){chain(2);this.doShuffle(ev);}
    else if(b.atk==='debt')debt(2);
    else if(b.atk==='cont'){if(this.cont.filter(x=>x).length<9)for(const i of this.pickTiles(3,i=>i>=W)){let c;do c=Math.floor(this.rnd()*NC);while(c===b.weak);a.cells.push({i,id:this.t[i].id,k:'cont',c});this.t[i]=null;this.cont[i]=c+1;}}
    else if(b.atk==='rock'){box(2,2);}
    else if(b.atk==='flip'){chain(2);this.turnOver(ev);}
    else if(b.atk==='press'){box(1,2);chain(2);}
    else if(b.atk==='cats'){if(this.cat.filter(x=>x).length<4)for(const i of this.pickTiles(1,i=>i>=W&&!this.ice[i])){a.cells.push({i,id:this.t[i].id,k:'cat'});this.t[i]=null;this.cat[i]=1;}heal(4*this.cat.filter(x=>x).length);}
    else if(b.atk==='safe'){box(1,3);heal(8);}
    else if(b.atk==='audit'){let t;do t=Math.floor(this.rnd()*NC);while(t===b.weak||t===b.ban);b.ban=t;a.ban=t;chain(2);}
    this.resolve(ev,[],[]);
  }
  doShuffle(ev){
    const l=[];for(let i=0;i<W*H;i++)if(this.free(i)&&this.t[i]&&this.t[i].t!==BAG)l.push(i);
    const xs=l.map(i=>this.t[i]);
    for(let k=0;k<300;k++){
      for(let i=xs.length-1;i>0;i--){const j=Math.floor(this.rnd()*(i+1));[xs[i],xs[j]]=[xs[j],xs[i]];}
      l.forEach((i,n)=>this.t[i]=xs[n]);
      if(k>250)for(const i of l)if(!this.t[i].sp&&this.rnd()<.5)this.t[i].t=Math.floor(this.rnd()*this.colors);
      if(!this.findGroups().length&&this.findMoves(1).length)break;
    }
    ev.push({e:'shuffle',at:l.map(i=>({i,id:this.t[i].id,t:this.t[i].t}))});
  }
  /* фінальний салют: ходи, що лишились, стають ракетами й петардами */
  finale(){
    const out=[];let n=Math.min(this.moves,12);const ev0={e:'finale',put:[]};
    this.boss=null;for(let k=0;k<n;k++)this.putSpecial(this.rnd()<.75?'r':'bomb',ev0.put);
    out.push(ev0);let guard=0;
    for(;guard<40;guard++){const acts=[];for(let i=0;i<W*H;i++)if(this.t[i]&&this.t[i].sp&&this.free(i))acts.push({i,sp:this.t[i].sp,with:-1,at:acts.length*60});if(!acts.length)break;this.resolve(out,acts.slice(0,14),[]);if(guard>5)break;}
    return out;
  }
  /* найкращий хід для підказки та ботів */
  score(m){
    const A=this.t[m.a],B=this.t[m.b];
    if(A.sp&&B.sp)return 40;
    if(A.sp||B.sp){const sp=A.sp||B.sp,at=A.sp?m.b:m.a;return this.areaWorth(sp,at,(A.sp?B:A).t);}
    let v=0;const g=this.tryGroups(m.a,m.b);const T=this.t,x=T[m.a];T[m.a]=T[m.b];T[m.b]=x;
    for(const G of g){const seen=new Set();for(const i of G.cells){v+=1+this.worth(i);const r=i/W|0,c=i%W;for(const[y,xx]of[[r-1,c],[r+1,c],[r,c-1],[r,c+1]])if(y>=0&&xx>=0&&y<H&&xx<W){const j=y*W+xx;if((this.box[j]||this.debt[j]||this.cat[j]||this.cont[j]===G.t+1)&&!seen.has(j)){seen.add(j);v+=this.worth(j);}}}
      v+={disco:16,bomb:9,h:7,v:7,bird:6}[G.sp]||0;}
    T[m.b]=T[m.a];T[m.a]=x;return v+(m.a/W|0)*.12;
  }
  areaWorth(sp,i,w){
    const r=i/W|0,c=i%W;let v=0;
    if(sp==='h')for(let x=0;x<W;x++)v+=this.worth(r*W+x)*.9;
    else if(sp==='v')for(let y=0;y<H;y++)v+=this.worth(y*W+c)*.9;
    else if(sp==='bomb')for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)if(r+y>=0&&c+x>=0&&r+y<H&&c+x<W&&(Math.max(Math.abs(x),Math.abs(y))<2||!x||!y))v+=this.worth((r+y)*W+c+x)*.9;
    if(sp==='bird')v=9;if(sp==='disco'){v=4;for(let j=0;j<W*H;j++)if(this.col(j)===w)v+=1+this.worth(j);}
    return v;
  }
  best(noise){let bv=-1,bm=null;for(const m of this.findMoves(999)){const v=this.score(m)*(1-(noise||0)*this.rnd());if(v>bv){bv=v;bm=m;}}return bm;}
}
if(typeof module!=='undefined')module.exports={Board,W,H,NC,BAG,COMPANION,rngFrom};

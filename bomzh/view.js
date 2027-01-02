'use strict';
/* Поле на canvas і шар ефектів поверх усього екрана.
   Правила рахує core.js, а тут події ходу («вибух», «падіння») програються як анімація. */
const View=(()=>{
  const cv=document.getElementById('board'),g=cv.getContext('2d'),fxc=document.getElementById('fx'),fg=fxc.getContext('2d');
  const COL=['#ffc21a','#5fd13a','#8d6bff','#ff4a80','#3cc8ff'];
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const V={B:null,u:50,w:0,h:0,dpr:1,on:false,busy:false,sel:-1,hint:null,hand:null,armed:null,speed:1,low:false,hooks:{},time:0};
  let raw={},spr={},tiles=new Map(),box=[],boxK=[],ice=[],chain=[],debt=[],cont=[],cat=[],catOff={},belt=[],port=[],mark=-1,portK=0,beltK=0,hole=[],bg=null,parts=[],anims=[],shake=0,flash=0,fxDirty=false,rect={left:0,top:0},popAt=[],ghost=[];
  /* гравітація навпаки: логічний рядок r на екрані стоїть дзеркально */
  V.flip=false;const vy=r=>V.flip?H-1-r:r;
  /* ---- картинки ---- */
  V.ready=Promise.all(Object.entries(SPR).map(([k,s])=>new Promise(r=>{const im=new Image();im.onload=im.onerror=()=>{raw[k]=im;r();};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);})));
  const load1=k=>new Promise(r=>{const im=new Image();im.onload=()=>{raw[k]=im;r();};im.onerror=()=>r();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(SPR[k]);});
  V.reskin=l=>V.ready=V.ready.then(()=>Promise.all(l.map(load1))).then(()=>{if(Object.keys(spr).length)bake();});
  function bake(){
    const px=Math.max(8,Math.round(V.u*V.dpr));spr={};
    for(const k in raw){const c=document.createElement('canvas');c.width=c.height=px;try{c.getContext('2d').drawImage(raw[k],0,0,px,px);}catch(e){}spr[k]=c;}
  }
  function fxSize(){const fd=Math.min(V.low?1:1.5,window.devicePixelRatio||1);V.fd=fd;const w=Math.round(innerWidth*fd),h=Math.round(innerHeight*fd);if(fxc.width!==w||fxc.height!==h){fxc.width=w;fxc.height=h;}}
  V.fxSize=fxSize;fxSize();
  V.resize=()=>{
    const r=cv.parentElement.getBoundingClientRect();if(!r.width||!V.B)return;
    const u=Math.floor(Math.min((r.width-8)/W,(r.height-8)/H));V.u=u;V.w=u*W;V.h=u*H;
    V.dpr=Math.min(V.low?1.4:2.5,window.devicePixelRatio||1);
    cv.style.width=V.w+8+'px';cv.style.height=V.h+8+'px';cv.width=Math.round((V.w+8)*V.dpr);cv.height=Math.round((V.h+8)*V.dpr);
    fxSize();
    bake();drawBg();rect=cv.getBoundingClientRect();
  };
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function drawBg(){
    bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;const c=bg.getContext('2d');c.scale(V.dpr,V.dpr);c.translate(4,4);const u=V.u;
    const ok=(r,q)=>r>=0&&q>=0&&r<H&&q<W&&!hole[vy(r)*W+q];
    c.fillStyle=INK;for(let r=0;r<H;r++)for(let q=0;q<W;q++)if(ok(r,q)){rr(c,q*u-4,r*u-4,u+8,u+8,u*.24);c.fill();}
    for(let r=0;r<H;r++)for(let q=0;q<W;q++)if(ok(r,q)){
      c.fillStyle='#a9dff4';const R=u*.2,L=!ok(r,q-1),T=!ok(r-1,q),Rr=!ok(r,q+1),Bt=!ok(r+1,q);
      c.beginPath();const x=q*u,y=r*u,a=(L&&T)?R:0,b=(Rr&&T)?R:0,d=(Rr&&Bt)?R:0,e=(L&&Bt)?R:0;
      c.moveTo(x+a,y);c.lineTo(x+u-b,y);c.arcTo(x+u,y,x+u,y+b,b);c.lineTo(x+u,y+u-d);c.arcTo(x+u,y+u,x+u-d,y+u,d);c.lineTo(x+e,y+u);c.arcTo(x,y+u,x,y+u-e,e);c.lineTo(x,y+a);c.arcTo(x,y,x+a,y,a);c.fill();
      c.fillStyle=(r+q)%2?'#cdeefb':'#bfe7f8';rr(c,x+1.5,y+1.5,u-3,u-3,u*.16);c.fill();
      if(port[vy(r)*W+q]){c.fillStyle=INK;rr(c,x+1,y+1,u-2,u-2,u*.2);c.fill();c.lineWidth=u*.07;['#8d6bff','#3cc8ff','#d6f7ff'].forEach((k,n)=>{c.strokeStyle=k;rr(c,x+u*(.07+n*.07),y+u*(.07+n*.07),u*(.86-n*.14),u*(.86-n*.14),u*.18);c.stroke();});}
      if(belt[vy(r)*W+q]){c.fillStyle=INK;c.fillRect(x,y+u*.06,u,u*.88);c.fillStyle='#66718c';c.fillRect(x,y+u*.12,u,u*.76);c.fillStyle='#8b96b3';for(let k=0;k<4;k++){c.beginPath();c.arc(x+u*(.125+k*.25),y+u*.12,u*.04,0,7);c.arc(x+u*(.125+k*.25),y+u*.88,u*.04,0,7);c.fill();}}
    }
  }
  V.load=(B,quick)=>{
    V.B=B;tiles.clear();parts=[];anims=[];V.sel=-1;V.hint=null;V.hand=null;V.armed=null;shake=0;ghost=[];
    hole=B.hole.slice();box=B.box.slice();boxK=B.box.slice();ice=B.ice.slice();chain=B.chain.slice();debt=B.debt.slice();cont=B.cont.slice();cat=B.cat.slice();catOff={};belt=B.belt.slice();port=B.port.slice();mark=B.meteor?B.meteor.i:-1;V.flip=B.up;beltK=0;popAt=new Array(W*H).fill(0);
    V.resize();
    for(let i=0;i<W*H;i++){const t=B.t[i];if(!t)continue;const s=mk(t.id,t.t,t.sp,i);if(quick)continue;const r=i/W|0,c=i%W;
      s.y=r-H-1;const d=(H-r)*28+c*22;tween(520,k=>{s.y=(r-H-1)+(H+1)*easeBounce(k);},null,d);}
    V.on=true;kick();return V.wait(quick?60:980);
  };
  V.stop=()=>{V.on=false;parts=[];anims=[];clearFx();};
  V.stats=()=>({tiles:tiles.size,anims:anims.length,parts:parts.length});
  function mk(id,t,sp,i){const s={id,t,sp,x:i%W,y:i/W|0,s:1,sx:1,sy:1,rot:0,a:1,z:0};tiles.set(id,s);return s;}
  const key=s=>s.sp?s.sp:s.t===BAG?'bag':'t'+s.t;
  /* ---- час ---- */
  const easeOut=k=>1-(1-k)*(1-k)*(1-k),easeBack=k=>{const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);},easeIO=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const easeBounce=k=>k<.72?Math.pow(k/.72,2):k<.88?1-.045*Math.sin((k-.72)/.16*Math.PI):1-.015*Math.sin((k-.88)/.12*Math.PI);
  function tween(dur,fn,end,delay){anims.push({t:V.time+(delay||0),dur,fn,end});kick();}
  const at=(ms,fn)=>tween(1,()=>{},fn,ms);
  V.kick=kick;V.wait=ms=>new Promise(r=>at(ms,r));V.at=at;V.tween=tween;
  let raf=0,inF=false,last=0,slow=0,frames=0;
  function kick(){if(!raf&&!inF){last=performance.now();raf=requestAnimationFrame(frame);}}
  function frame(now){
    raf=0;inF=true;const real=now-last;last=now;const dt=Math.max(0,Math.min(real,60))*V.speed;V.time+=dt;
    if(real<200){frames++;if(real>26)slow++;if(frames>=120){if(slow>70&&!V.low){V.low=true;V.resize();V.fxSize&&V.fxSize();V.hooks.slow&&V.hooks.slow();}frames=slow=0;}}
    const run=anims;anims=[];const keep=[];
    for(const a of run){if(V.time<a.t){keep.push(a);continue;}const k=Math.min(1,(V.time-a.t)/a.dur);try{a.fn(k);}catch(e){console.error(e);}if(k<1)keep.push(a);else if(a.end)try{a.end();}catch(e){console.error(e);}}
    anims=keep.concat(anims);
    try{if(V.on)draw();fx(dt);}catch(e){console.error(e);}inF=false;
    if((V.on||parts.length||anims.length)&&!V.freeze)raf=requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange',()=>{last=performance.now();});
  /* ---- поле ---- */
  function blit(k,x,y,s,sx,sy,rot,a){const im=spr[k];if(!im||a<=0)return;const u=V.u;y=vy(y);
    if(a<1)g.globalAlpha=a;
    if(!rot&&sx===1&&sy===1){const z=u*s;g.drawImage(im,x*u+(u-z)/2,y*u+(u-z)/2,z,z);}
    else{g.save();g.translate((x+.5)*u,(y+.5)*u+(1-sy)*u*(V.flip?-.42:.42));g.rotate(rot);g.scale(s*sx,s*sy);g.drawImage(im,-u/2,-u/2,u,u);g.restore();}
    if(a<1)g.globalAlpha=1;}
  function draw(){
    const u=V.u,T=V.time,d=V.dpr;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
    let ox=0,oy=0;if(shake>.2&&!still){ox=(Math.random()-.5)*shake;oy=(Math.random()-.5)*shake;shake*=.86;}
    g.setTransform(d,0,0,d,(4+ox)*d,(4+oy)*d);
    g.drawImage(bg,-4,-4,V.w+8,V.h+8);
    for(let i=0;i<W*H;i++)if(belt[i]){const d_=belt[i],x=(i%W)*u,y=vy(i/W|0)*u;g.globalAlpha=.75;const ar=sprite('ar'+d_,64,96,c=>{c.strokeStyle='#ffc21a';c.lineWidth=20;c.lineJoin='round';c.beginPath();c.moveTo(32-d_*18,12);c.lineTo(32+d_*18,48);c.lineTo(32-d_*18,84);c.stroke();});for(let k=0;k<2;k++){const f=((k*.5+.25+beltK*d_)%1+1)%1;g.drawImage(ar,x+f*u-u*.16,y+u*.26,u*.32,u*.48);}g.globalAlpha=1;}
    for(let i=0;i<W*H;i++)if(port[i]){const im=sprite('port',96,96,c=>{c.translate(48,48);c.lineCap='round';for(let n=0;n<3;n++){c.rotate(2.094);c.strokeStyle=['#3cc8ff','#ff8fe0','#fff'][n];c.lineWidth=7;c.beginPath();c.arc(0,0,41,0,1.1);c.stroke();}});const z=u*(1+Math.sin(T/260+i)*.05+portK*.3);g.save();g.translate((i%W+.5)*u,(vy(i/W|0)+.5)*u);g.rotate(T/620);g.drawImage(im,-z/2,-z/2,z,z);g.restore();}
    for(let i=0;i<W*H;i++)if(ice[i])blit(ice[i]>1?'i2':'i1',i%W,i/W|0,.99,1,1,0,1);
    if(V.sel>=0){g.fillStyle='rgba(255,255,255,.75)';rr(g,(V.sel%W)*u+2,vy(V.sel/W|0)*u+2,u-4,u-4,u*.18);g.fill();}
    g.save();if(V.busy||anims.length)clipCells();
    const h=V.hint,hk=h?Math.max(0,Math.sin((T-h.t)/150))*.13:0;
    for(const s of tiles.values()){if(s.z)continue;let x=s.x,y=s.y,sc=s.s*.9,rot=s.rot;
      if(s.sp&&!s.dead){sc*=1+Math.sin(T/210+s.id)*.045;if(s.sp==='disco')rot+=Math.sin(T/420)*.12;if(s.sp==='bird')y+=Math.sin(T/260+s.id)*.03;}
      if(h&&!V.busy){if(s.id===h.ida){x+=h.dx*hk;y+=h.dy*hk;sc*=1+hk*.7;}else if(s.id===h.idb){x-=h.dx*hk;y-=h.dy*hk;sc*=1+hk*.7;}}
      if(V.sel>=0&&V.B.t[V.sel]&&V.B.t[V.sel].id===s.id)rot+=Math.sin(T/90)*.07,sc*=1.08;
      blit(key(s),x,y,sc,s.sx,s.sy,rot,s.a);}
    for(let i=0;i<W*H;i++){const x=i%W,y=i/W|0;let k=1;if(popAt[i]>T)k=1+Math.sin((popAt[i]-T)/200*Math.PI)*.14;
      if(box[i]){const K=boxK[i],n=box[i];blit(K===4?(n>1?'rock':'rockx'):K===3?(n===3?'b3':n===2?'b3x':'b3y'):K===2?(n===2?'b2':'b2x'):'b1',x,y,.98*k,1,1,0,1);}
      else if(cont[i])blit('c'+(cont[i]-1),x,y,.99*k,1,1,0,1);
      else if(debt[i])blit('debt',x,y,.95*k,1,1,Math.sin(T/330+i*1.7)*.06,1);
      if(chain[i])blit('chain',x,y,.99*k,1,1,0,1);}
    g.restore();
    for(let i=0;i<W*H;i++)if(cat[i]){const o=catOff[i],k=popAt[i]>T?1+Math.sin((popAt[i]-T)/200*Math.PI)*.2:1;blit(cat[i]>1?'catK':'cat',i%W+(o?o.x:0),(i/W|0)+(o?o.y:0),k*(o?1.12:1),1,o?1.06:1+Math.sin(T/300+i)*.03,o?o.r:0,1);}
    for(const s of tiles.values())if(s.z)blit(key(s),s.x,s.y,s.s*.9,s.sx,s.sy,s.rot,s.a);
    if(mark>=0&&V.B&&V.B.meteor){const im=sprite('aim',96,96,c=>{c.translate(48,48);for(const[k,w]of[[INK,13],['#ff4a4a',7]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,0,34,0,6.283);for(let n=0;n<4;n++){c.moveTo(Math.cos(n*1.571)*22,Math.sin(n*1.571)*22);c.lineTo(Math.cos(n*1.571)*46,Math.sin(n*1.571)*46);}c.stroke();}}),n=V.B.meteor.left,z=u*(1.05+Math.sin(T/(n<2?70:200))*.07),x=(mark%W+.5)*u,y=(vy(mark/W|0)+.5)*u;g.drawImage(im,x-z/2,y-z/2,z,z);
      const q=sprite('n'+n,48,48,c=>{c.fillStyle=INK;c.beginPath();c.arc(24,24,23,0,7);c.fill();c.fillStyle=n<2?'#ff4a4a':'#ffc21a';c.beginPath();c.arc(24,24,18,0,7);c.fill();c.fillStyle=n<2?'#fff':INK;c.font='900 27px Rubik,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(n,24,26);});g.drawImage(q,x+u*.14,y-u*.56,u*.42,u*.42);}
    if(V.armed){g.strokeStyle='#e8336d';g.lineWidth=4;g.setLineDash([9,7]);g.lineDashOffset=-T/30;rr(g,2,2,V.w-4,V.h-4,12);g.stroke();g.setLineDash([]);}
    if(flash>.02){g.fillStyle='rgba(255,255,255,'+flash.toFixed(3)+')';g.fillRect(-4,-4,V.w+8,V.h+8);flash*=.8;}
  }
  function clipCells(){g.beginPath();for(let c=0;c<W;c++){let r=0;while(r<H){while(r<H&&hole[vy(r)*W+c])r++;const a=r;while(r<H&&!hole[vy(r)*W+c])r++;if(r>a)g.rect(c*V.u-.5,a*V.u,V.u+1,(r-a)*V.u);}}g.clip();}
  /* ---- частинки на весь екран ---- */
  const cx=i=>rect.left+4+((i%W)+.5)*V.u,cy=i=>rect.top+4+(vy(i/W|0)+.5)*V.u;
  V.cell=(i)=>({x:cx(i),y:cy(i)});
  function clearFx(){fg.setTransform(1,0,0,1,0,0);fg.clearRect(0,0,fxc.width,fxc.height);fxDirty=false;}
  const cap=()=>V.low?110:300;
  function add(p){if(parts.length<cap()||p.keep){p.t=0;parts.push(p);}}
  function burst(x,y,col,n,sp,size){if(still)n>>=2;if(V.low)n=n*.6|0;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(sp||.16)*(.4+Math.random());add({k:'shard',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.08,g:.00062,rot:Math.random()*6,vr:(Math.random()-.5)*.02,s:(size||V.u*.13)*(.6+Math.random()*.8),col,life:420+Math.random()*320});}}
  V.confetti=(n)=>{const c=['#ff4a80','#ffc21a','#5fd13a','#3cc8ff','#8d6bff','#fff'];for(let i=0;i<(V.low?60:n||140);i++)add({k:'conf',keep:1,x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.5,vx:(Math.random()-.5)*.08,vy:.16+Math.random()*.2,g:0,rot:Math.random()*6,vr:(Math.random()-.5)*.012,s:7+Math.random()*7,col:c[i%6],life:3600});kick();};
  V.burstAt=(el,col,n)=>{const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,col||'#ffc21a',n||18,.25,8);add({k:'ring',x:r.left+r.width/2,y:r.top+r.height/2,r0:10,r1:Math.max(60,r.width),col:'#fff',life:320});kick();};
  V.text=(txt,x,y,size,col,life)=>{add({k:'text',keep:1,txt,x,y,vx:0,vy:-.05,g:0,s:size,col:col||'#fff',life:life||850});kick();};
  V.big=(txt,col)=>{for(const p of parts)if(p.k==='big')p.t=Math.max(p.t,p.life*.88);add({k:'big',keep:1,txt,x:rect.left+V.w/2+4,y:rect.top+V.h*.42,vx:0,vy:0,g:0,s:Math.min(58,(V.w*1.45)/Math.max(5,txt.length)),col:col||'#ffc21a',life:1000});kick();};
  V.fly=(k,x,y,el,cb,o)=>{o=o||{};const r=el.getBoundingClientRect(),tx=r.left+r.width/2,ty=r.top+r.height/2;const im=spr[k]||raw[k];if(!im){cb&&cb();return;}
    const mx=(x+tx)/2+(Math.random()-.5)*140,my=Math.min(y,ty)-30-Math.random()*70;
    add({k:'img',keep:1,im,x,y,x0:x,y0:y,mx,my,tx,ty,s0:o.s||V.u*.8,s1:o.e||24,life:o.life||520,cb,delay:o.delay||0});kick();};
  /* готові наліпки для ефектів: малюємо раз і далі лише масштабуємо, інакше слабкий телефон смикається на вибухах */
  const stick={};let stickN=0;
  function sprite(key,w,h,draw){let c=stick[key];if(!c){if(stickN>90){for(const k in stick)delete stick[k];stickN=0;}c=stick[key]=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);draw(c.getContext('2d'));stickN++;}return c;}
  const sqr=col=>sprite('q'+col,24,24,c=>{c.fillStyle=INK;c.fillRect(0,0,24,24);c.fillStyle=col;c.fillRect(4,4,16,16);});
  const ringS=col=>sprite('o'+col,160,160,c=>{c.strokeStyle=col;c.lineWidth=12;c.beginPath();c.arc(80,80,73,0,6.283);c.stroke();});
  const discS=col=>sprite('d'+col,160,160,c=>{c.fillStyle=col;c.beginPath();c.arc(80,80,79,0,6.283);c.fill();});
  const words=document.createElement('canvas').getContext('2d');
  function wordS(t,col,s){const z=Math.min(2,V.fd*1.3)*s|0,f=`italic 900 ${z}px Rubik,'Arial Black',sans-serif`;return sprite('t'+z+col+t,(words.font=f,words.measureText(t).width)+z*.7,z*1.7,c=>{c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=Math.max(4*z/s,z*.2);const x=c.canvas.width/2,y=c.canvas.height/2;c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y);});}
  function fx(dt){
    if(!parts.length){if(fxDirty)clearFx();return;}
    fg.setTransform(1,0,0,1,0,0);fg.clearRect(0,0,fxc.width,fxc.height);fg.setTransform(V.fd,0,0,V.fd,0,0);fxDirty=true;
    const live=[],n0=parts.length;
    for(let q0=0;q0<n0;q0++){const p=parts[q0];
      if(p.delay>0){p.delay-=dt;live.push(p);continue;}
      p.t+=dt;const k=p.t/p.life;if(k>=1){if(p.cb)p.cb();continue;}live.push(p);
      if(p.vx!==undefined){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;}
      if(p.k==='shard'||p.k==='conf'){p.rot+=p.vr*dt;fg.save();fg.translate(p.x,p.y);fg.rotate(p.rot);if(p.k==='conf')fg.scale(1,Math.cos(p.t/140+p.s));fg.globalAlpha=k>.7?(1-k)/.3:1;const z=p.s*(p.k==='conf'?1:1-k*.5);fg.drawImage(sqr(p.col),-z/2-1.5,-z/2-1.5,z+3,z+3);fg.restore();}
      else if(p.k==='ring'){const r=p.r0+(p.r1-p.r0)*easeOut(k);fg.globalAlpha=(1-k)*.9;fg.drawImage(ringS(p.col),p.x-r,p.y-r,r*2,r*2);fg.globalAlpha=1;}
      else if(p.k==='glow'){fg.globalAlpha=(1-k)*.9;const r=p.r1*easeOut(Math.min(1,k*2));fg.drawImage(discS(p.col),p.x-r,p.y-r,r*2,r*2);fg.globalAlpha=1;}
      else if(p.k==='text'||p.k==='big'){let s=p.s,a=1,rot=0,y=p.y;if(p.k==='big'){s*=k<.22?easeBack(k/.22):1;rot=-.07;a=k>.75?(1-k)/.25:1;y-=k>.6?(k-.6)*60:0;}else a=k>.6?(1-k)/.4:1;
        fg.save();fg.translate(p.x,y);fg.rotate(rot);fg.globalAlpha=a;const im=p.im||(p.im=wordS(p.txt,p.col,p.s)),q=s/p.s*p.s/(Math.min(2,V.fd*1.3)*p.s|0),w=im.width*q,h=im.height*q;fg.drawImage(im,-w/2,-h/2,w,h);fg.restore();}
      else if(p.k==='img'){const q=easeIO(k),a=1-q,x=a*a*p.x0+2*a*q*p.mx+q*q*p.tx,y=a*a*p.y0+2*a*q*p.my+q*q*p.ty,s=(p.s0+(p.s1-p.s0)*q)*(k<.18?1+k*1.6:1.29-.29*q);fg.drawImage(p.im,x-s/2,y-s/2,s,s);}
      else if(p.k==='rocket'){const x=p.x0+(p.x1-p.x0)*k,y=p.y0+(p.y1-p.y0)*k,s=V.u*.95;p.x=x;p.y=y;if(Math.random()<.8)add({k:'shard',x,y,vx:(Math.random()-.5)*.06,vy:(Math.random()-.5)*.06,g:0,rot:0,vr:.01,s:V.u*.16,col:Math.random()<.5?'#ffc21a':'#ff7a3d',life:260});
        fg.save();fg.translate(x,y);fg.rotate(p.rot);fg.drawImage(spr.v,-s/2,-s/2,s,s);fg.restore();}
      else if(p.k==='beam'){fg.globalAlpha=1-k;fg.strokeStyle='#fff';fg.lineWidth=7*(1-k)+1;fg.beginPath();fg.moveTo(p.x0,p.y0);const mx=(p.x0+p.x1)/2+(Math.random()-.5)*26,my=(p.y0+p.y1)/2+(Math.random()-.5)*26;fg.quadraticCurveTo(mx,my,p.x1,p.y1);fg.stroke();fg.strokeStyle=p.col;fg.lineWidth=3*(1-k)+1;fg.stroke();fg.globalAlpha=1;}
      else if(p.k==='bird'){const q=easeIO(k),a=1-q,x=a*a*p.x0+2*a*q*p.mx+q*q*p.x1,y=a*a*p.y0+2*a*q*p.my+q*q*p.y1,s=V.u*(1+Math.sin(k*3.14)*.7),fl=p.x1<p.x0?-1:1;
        fg.save();fg.translate(x,y);fg.scale(fl,1);fg.drawImage(spr.bird,-s/2,-s/2,s,s);fg.rotate(Math.sin(p.t/38)*.8-.3);fg.drawImage(spr.wing,-s*.55,-s*.6,s*.6,s*.6);fg.restore();if(p.sp)fg.drawImage(spr[p.sp],x-s*.3,y+s*.2,s*.6,s*.6);
        if(Math.random()<.25)add({k:'shard',x,y,vx:0,vy:.03,g:.0001,rot:1,vr:.004,s:6,col:'#dfe6f7',life:500});}
      else if(p.k==='broom'){const s=V.u*1.7;fg.save();fg.translate(p.x0+(p.x1-p.x0)*k,p.y0);fg.rotate(Math.sin(p.t/60)*.35+.3);fg.drawImage(spr.broom,-s/2,-s*.75,s,s);fg.restore();}
      else if(p.k==='drop'){const q=k<.7?k/.7:1,s=p.s*(1+(1-q)*1.6);fg.globalAlpha=k>.8?(1-k)*5:1;fg.drawImage(p.im,p.x-s/2,p.y-s/2-(1-q*q)*p.h,s,s);fg.globalAlpha=1;}
    }
    parts=live.concat(parts.slice(n0));
  }
  /* рука підказки */
  let handEl=document.getElementById('hand');
  V.showHand=m=>{if(!m){handEl.hidden=true;return;}const a=V.cell(m.a),b=V.cell(m.b===undefined?m.a:m.b);handEl.hidden=false;handEl.style.setProperty('--x0',a.x+'px');handEl.style.setProperty('--y0',a.y+'px');handEl.style.setProperty('--x1',b.x+'px');handEl.style.setProperty('--y1',b.y+'px');handEl.classList.toggle('tap',m.b===undefined);};
  /* ---- програвання подій ходу ---- */
  const land=s=>tween(150,k=>{const q=Math.sin(k*Math.PI);s.sy=1-q*.17;s.sx=1+q*.12;},()=>{s.sx=s.sy=1;});
  function pop(s,delay,col){tween(190,k=>{s.s=k<.35?1+k*.75:(1.26)*(1-(k-.35)/.65);s.rot=k*.5;},()=>tiles.delete(s.id),delay);at(delay+50,()=>{burst(rect.left+4+(s.x+.5)*V.u,rect.top+4+(s.y+.5)*V.u,col,7);add({k:'ring',x:rect.left+4+(s.x+.5)*V.u,y:rect.top+4+(s.y+.5)*V.u,r0:V.u*.2,r1:V.u*.62,col:'#fff',w:5,life:240});});}
  const WORDS=[null,null,'Непогано!','Красава!','Оце так!','Шалено!','ЛЕГЕНДА!'];
  const FALL=84;
  V.play=async evs=>{
    V.busy=true;V.hint=null;V.showHand(null);rect=cv.getBoundingClientRect();let total=0;
    for(const e of evs){
      if(e.e==='swap'){const a=tiles.get(e.ida),b=tiles.get(e.idb),ax=e.a%W,ay=e.a/W|0,bx=e.b%W,by=e.b/W|0;Snd.sfx('swap');
        tween(150,k=>{const q=easeIO(k);if(a){a.x=ax+(bx-ax)*q;a.y=ay+(by-ay)*q;a.s=1+Math.sin(k*3.14)*.12;}if(b){b.x=bx+(ax-bx)*q;b.y=by+(ay-by)*q;}});await V.wait(150);}
      else if(e.e==='clear'){await clear(e);total+=e.hits.length;}
      else if(e.e==='fall')await fall(e);
      else if(e.e==='shuffle'){Snd.sfx('shuffle');const mid={x:(W-1)/2,y:(H-1)/2};for(const q of e.at){const s=tiles.get(q.id);if(!s)continue;const x0=s.x,y0=s.y,x1=q.i%W,y1=q.i/W|0;tween(460,k=>{const w=Math.sin(k*3.14);s.x=x0+(x1-x0)*easeIO(k)+(mid.x-x0)*w*.55;s.y=y0+(y1-y0)*easeIO(k)+(mid.y-y0)*w*.55;s.rot=k*6.283;s.s=1-w*.25;if(k>.5)s.t=s.sp?s.t:q.t;},()=>{s.rot=0;s.s=1;s.x=x1;s.y=y1;});}V.hooks.shuffle&&V.hooks.shuffle();await V.wait(500);}
      else if(e.e==='attack')await attack(e);
      else if(e.e==='debt'){const s=tiles.get(e.id);if(s)pop(s,0,'#f6efdc');at(120,()=>{debt[e.i]=1;popAt[e.i]=V.time+200;Snd.sfx('paper');});V.hooks.debt&&V.hooks.debt();await V.wait(300);}
      else if(e.e==='belt')await shift(e);
      else if(e.e==='cat')await cats(e);
      else if(e.e==='port')await ports(e);
      else if(e.e==='meteor')await meteor(e);
      else if(e.e==='aim'){mark=e.i;Snd.sfx('tick',2);}
      else if(e.e==='flip')await turnOver(e);
      else if(e.e==='power'||e.e==='rage')await power(e);
      else if(e.e==='finale'){e.put.forEach((q,n)=>at(n*95,()=>{const s=tiles.get(q.id);if(!s)return;s.sp=q.sp;s.t=-1;born(s,q.i);V.hooks.finale&&V.hooks.finale(n);Snd.sfx('tick',n);}));await V.wait(e.put.length*95+260);}
    }
    sync();V.busy=false;return total;
  };
  /* після ходу показане поле звіряємо з правилами */
  function sync(){const B=V.B;for(let i=0;i<W*H;i++){box[i]=B.box[i];if(box[i]&&boxK[i]<box[i])boxK[i]=box[i];if(!box[i])boxK[i]=0;ice[i]=B.ice[i];chain[i]=B.chain[i];debt[i]=B.debt[i];cont[i]=B.cont[i];cat[i]=B.cat[i];}catOff={};
    const ids=new Set();for(let i=0;i<W*H;i++){const t=B.t[i];if(!t)continue;ids.add(t.id);let s=tiles.get(t.id);if(!s){V.miss=(V.miss||0)+1;s=mk(t.id,t.t,t.sp,i);}if(s.x!==i%W||s.y!==(i/W|0)||s.t!==t.t||s.sp!==t.sp){if(Math.abs(s.x-i%W)+Math.abs(s.y-(i/W|0))>.02||s.t!==t.t||s.sp!==t.sp){V.off=(V.off||0)+1;if(V.log)V.log.push([i,s.x,s.y,s.t,s.sp,t.t,t.sp]);}}s.x=i%W;s.y=i/W|0;s.t=t.t;s.sp=t.sp;s.a=1;s.s=1;s.dead=0;}
    for(const id of[...tiles.keys()])if(!ids.has(id)){V.extra=(V.extra||0)+1;tiles.delete(id);}}
  function born(s,i){tween(260,k=>{s.s=.3+.7*easeBack(k);},()=>{s.s=1;});add({k:'ring',x:cx(i),y:cy(i),r0:V.u*.2,r1:V.u*1.15,col:'#fff',w:9,life:340});burst(cx(i),cy(i),'#ffe14d',9,.2);}
  async function clear(p){
    let end=0;const from=new Map();for(const b of p.born)for(const i of b.from)from.set(i,b);
    const casc=p.wave;if(p.groups)Snd.sfx('pop',casc);
    if(casc>=2){const w=WORDS[Math.min(6,casc)];V.big(w,casc>4?'#ff4a80':casc>3?'#5fd13a':'#ffc21a');Snd.sfx('word',casc);V.hooks.cheer&&V.hooks.cheer(casc);}
    for(const c of p.conv||[]){at(500+0,()=>{const s=tiles.get(c.id);if(s){s.sp=c.sp;s.t=-1;born(s,c.i);}});if(c.g)V.hooks.tile&&at(520,()=>V.hooks.tile(c.t,c.i,1));}
    for(const h of p.hits){
      end=Math.max(end,h.at);const i=h.i;
      if(h.k==='tile'){const s=tiles.get(h.id);if(s){s.dead=1;const b=from.get(i);
          if(b&&h.at===0){const x0=s.x,y0=s.y,bx=b.i%W,by=b.i/W|0;tween(150,k=>{const q=easeIO(k);s.x=x0+(bx-x0)*q;s.y=y0+(by-y0)*q;s.s=1-k*.45;},()=>tiles.delete(s.id));}
          else pop(s,h.at,COL[h.t]);}
        at(h.at+40,()=>V.hooks.tile&&V.hooks.tile(h.t,i,h.g,h.dmg));}
      else if(h.k==='sp'){const s=tiles.get(h.id);if(s){s.dead=1;at(h.at,()=>tiles.delete(s.id));}}
      else if(h.k==='box')at(h.at,()=>{const K=boxK[i];box[i]=h.left;popAt[i]=V.time+200;burst(cx(i),cy(i),K===3?'#9fb4c4':'#d89451',h.left?6:12,.2,V.u*.17);if(!h.left)boxK[i]=0;Snd.sfx(K===3?'metal':'wood',h.left);V.hooks.hit&&V.hooks.hit('box',i,!h.left);});
      else if(h.k==='ice')at(h.at+20,()=>{ice[i]=h.left;burst(cx(i),cy(i),'#d6f7ff',8,.17,V.u*.13);Snd.sfx('ice');V.hooks.hit&&V.hooks.hit('ice',i,!h.left);});
      else if(h.k==='chain')at(h.at,()=>{chain[i]=0;burst(cx(i),cy(i),'#c4cfda',9,.2,V.u*.13);Snd.sfx('metal',1);V.hooks.hit&&V.hooks.hit('chain',i,1);});
      else if(h.k==='debt')at(h.at,()=>{debt[i]=0;burst(cx(i),cy(i),'#f6efdc',11,.18,V.u*.16);Snd.sfx('paper');V.hooks.hit&&V.hooks.hit('debt',i,1);});
      else if(h.k==='cont')at(h.at,()=>{cont[i]=0;popAt[i]=V.time+200;burst(cx(i),cy(i),COL[h.c],14,.22,V.u*.17);burst(cx(i),cy(i),'#fff',5,.16);Snd.sfx('metal',0);Snd.sfx('wood',0);V.hooks.hit&&V.hooks.hit('cont',i,1);});
      else if(h.k==='cat')at(h.at,()=>{cat[i]=h.left;popAt[i]=V.time+200;Snd.sfx('meow');if(h.left){burst(cx(i),cy(i),'#bfeaff',12,.24,V.u*.15);Snd.sfx('ice');}else burst(cx(i),cy(i),'#aab3cc',9,.18);V.hooks.hit&&V.hooks.hit('cat',i,!h.left);});
      else if(h.k==='bossbird')at(h.at,()=>V.hooks.boss&&V.hooks.boss(h.dmg,1));
    }
    for(const b of p.born)at(135,()=>{let s=tiles.get(b.id);if(!s)s=mk(b.id,-1,b.sp,b.i);s.sp=b.sp;s.t=-1;s.x=b.i%W;s.y=b.i/W|0;s.dead=0;born(s,b.i);Snd.sfx('born');});
    for(const i of p.rocks||[])at(150,()=>{box[i]=1;boxK[i]=4;popAt[i]=V.time+200;});
    for(const f of p.fx){
      const i=f.r*W+f.c;let len=0;
      if(f.k==='rocket'){len=300;at(f.at,()=>{Snd.sfx('rocket');shake=Math.max(shake,7);V.buzz(12);const x=rect.left+4+(f.c+.5)*V.u,y=rect.top+4+(vy(f.r)+.5)*V.u;const D=f.dir==='h'?[[-1,0,-1.571],[1,0,1.571]]:[[0,-1,0],[0,1,3.142]];for(const[dx,dy,rot]of D)add({k:'rocket',keep:1,x0:x,y0:y,x1:x+dx*V.u*8.5,y1:y+dy*V.u*8.5,rot,life:330});});}
      else if(f.k==='boom'){len=260;at(f.at,()=>{Snd.sfx('boom');shake=Math.max(shake,f.R>2?22:13);flash=Math.max(flash,f.R>2?.75:.4);V.buzz(f.R>2?45:25);const x=rect.left+4+(f.c+.5)*V.u,y=rect.top+4+(vy(f.r)+.5)*V.u;add({k:'glow',keep:1,x,y,r1:V.u*(f.R+.2),col:'#fff3a0',life:200});add({k:'ring',keep:1,x,y,r0:V.u*.3,r1:V.u*(f.R+1.1),col:'#ff7a3d',w:16,life:420});add({k:'ring',keep:1,x,y,r0:V.u*.2,r1:V.u*(f.R+.5),col:'#ffc21a',w:12,life:330});burst(x,y,'#ff7a3d',14,.34);burst(x,y,'#ffc21a',12,.28);});}
      else if(f.k==='bird'){len=540;at(f.at,()=>{Snd.sfx('bird');const x0=rect.left+4+(f.c+.5)*V.u,y0=rect.top+4+(vy(f.r)+.5)*V.u;let x1,y1;if(f.to<0){const el=V.hooks.bossEl&&V.hooks.bossEl();const r=el?el.getBoundingClientRect():rect;x1=r.left+r.width/2;y1=r.top+r.height/2;}else{x1=cx(f.to);y1=cy(f.to);}add({k:'bird',keep:1,x0,y0,x1,y1,mx:(x0+x1)/2+(Math.random()-.5)*220,my:Math.min(y0,y1)-90,sp:f.sp,life:520});});if(f.to>=0)at(f.at+520,()=>{Snd.sfx('peck');burst(x_(f.to),y_(f.to),'#dfe6f7',8,.16);});}
      else if(f.k==='disco'){len=300+f.to.length*32;at(f.at,()=>{Snd.sfx('disco');flash=Math.max(flash,.3);const x0=rect.left+4+(f.c+.5)*V.u,y0=rect.top+4+(vy(f.r)+.5)*V.u;add({k:'ring',keep:1,x:x0,y:y0,r0:5,r1:V.u*2.4,col:'#ff4a80',w:12,life:500});f.to.forEach((j,n)=>at(f.make?n*26:200+n*32,()=>{add({k:'beam',keep:1,x0,y0,x1:cx(j),y1:cy(j),col:COL[n%5],life:260});Snd.sfx('tick',n);}));});}
      else if(f.k==='nova'){len=700;at(f.at,()=>{Snd.sfx('disco');Snd.sfx('boom');shake=26;flash=.9;V.buzz(70);const x=rect.left+4+(f.c+.5)*V.u,y=rect.top+4+(vy(f.r)+.5)*V.u;COL.forEach((c,n)=>add({k:'ring',keep:1,x,y,r0:5,r1:V.u*(4+n*1.5),col:c,w:18,life:500+n*90}));});}
      else if(f.k==='broom'){len=500;at(f.at,()=>{Snd.sfx('broom');const y=rect.top+4+(vy(f.r)+.7)*V.u;add({k:'broom',keep:1,x0:rect.left-20,x1:rect.left+V.w+30,y0:y,life:560});});}
      else if(f.k==='fist'){len=160;at(f.at,()=>{Snd.sfx('punch');shake=Math.max(shake,9);V.buzz(18);add({k:'drop',keep:1,im:spr.fist,x:cx(f.i),y:cy(f.i),s:V.u*1.1,h:120,life:300});});}
      end=Math.max(end,f.at+len-120);
    }
    await V.wait(end+(p.born.length?235:p.hits.length?165:40));
  }
  const x_=i=>cx(i),y_=i=>cy(i);
  async function fall(f){
    if(!f.paths.length&&!f.got.length)return;
    const inv=t=>Math.pow(t/FALL,1/.74),dur=s=>FALL*Math.pow(s,.74);let end=0;
    for(const p of f.paths){
      let s=tiles.get(p.id);const first=p.p[0];
      if(!s){s=mk(p.id,p.t,p.sp,p.p[0][1]);s.y-=1;s.a=0;}
      const x0=s.x,y0=s.y,seq=p.p,lastS=seq[seq.length-1][0]+1,T=dur(lastS),T0=dur(first[0]);end=Math.max(end,T);
      tween(Math.max(20,T-T0+1),k=>{const q=Math.min(lastS,inv(T0+(T-T0)*k));s.a=q>=first[0]?1:0;
        let px=x0,py=y0;for(const[step,i]of seq){if(q<step)break;const nx=i%W,ny=i/W|0,m=Math.min(1,q-step);if(m<1){s.x=px+(nx-px)*m;s.y=py+(ny-py)*m;return;}px=nx;py=ny;}s.x=px;s.y=py;},()=>land(s),T0);
    }
    for(const b of f.got){const T=dur(b.step);end=Math.max(end,T+60);at(T,()=>{const s=tiles.get(b.id);if(s)tiles.delete(b.id);Snd.sfx('bag');V.hooks.bag&&V.hooks.bag(b.i);});}
    at(Math.max(0,end-10),()=>Snd.sfx('land'));await V.wait(end+45);
  }
  async function shift(e){
    Snd.sfx('belt');for(const m of e.mv){const s=tiles.get(m.id);if(!s)continue;const a=m.from%W,b=m.to%W;
      if(!m.wrap)tween(250,k=>{s.x=a+(b-a)*easeIO(k);},()=>{s.x=b;});
      else tween(250,k=>{if(k<.5){s.x=a+m.d*k*1.2;s.s=1-k*2;}else{s.x=b-m.d*(1-k)*1.2;s.s=k*2-1;}},()=>{s.x=b;s.s=1;});}
    tween(250,k=>{beltK=easeIO(k);},()=>{beltK=0;});await V.wait(265);
  }
  /* портали: фішка стискається в одному кільці й виринає з наступного */
  async function ports(e){
    Snd.sfx('portal');for(const m of e.mv){const s=tiles.get(m.id);if(!s)continue;const a=m.from,b=m.to;
      tween(280,k=>{const q=k<.5?1-k*2:k*2-1;if(k>=.5){s.x=b%W;s.y=b/W|0;}s.s=Math.max(.02,q);s.rot=(1-q)*3.1;},()=>{s.x=b%W;s.y=b/W|0;s.s=1;s.rot=0;});
      add({k:'ring',x:cx(a),y:cy(a),r0:V.u*.6,r1:V.u*.1,col:'#3cc8ff',w:6,life:260});}
    tween(280,k=>{portK=Math.sin(k*3.14);},()=>{portK=0;});await V.wait(290);
  }
  async function meteor(e){
    const x=cx(e.i),y=cy(e.i);mark=-1;Snd.sfx('meteor');add({k:'img',keep:1,im:spr.rock,x,y,x0:x+V.w*.7,y0:y-V.h*1.1,mx:x+V.w*.35,my:y-V.h*.55,tx:x,ty:y,s0:V.u*1.9,s1:V.u*1.1,life:420});
    for(let n=0;n<9;n++)at(40+n*38,()=>{const k=easeIO((40+n*38)/420);burst(x+V.w*.7*(1-k),y-V.h*1.1*(1-k),n%2?'#ff7a3d':'#ffc21a',3,.08,V.u*.2);});await V.wait(400);
  }
  /* на екрані нічого не стрибає: масиви дзеркальні, показ теж дзеркальний, а далі фішки падають у другий бік */
  async function turnOver(e){
    V.flip=e.up;for(const a of[box,boxK,ice,chain,debt,cont,cat,belt,port,hole]){const b=a.slice();for(let r=0;r<H;r++)for(let c=0;c<W;c++)a[r*W+c]=b[(H-1-r)*W+c];}popAt.fill(0);if(mark>=0)mark=(H-1-(mark/W|0))*W+mark%W;
    for(const s of tiles.values()){s.y=H-1-s.y;const d=e.up?-1:1,n=s.x*26;tween(360,k=>{s.sy=1+Math.sin(k*9.4)*.16*(1-k);s.sx=2-s.sy;},()=>{s.sx=s.sy=1;},n);}
    Snd.sfx('flip');shake=Math.max(shake,10);V.buzz(25);V.big(e.up?'ВГОРУ!':'ВНИЗ!','#8d6bff');V.hooks.flip&&V.hooks.flip(e.up);await V.wait(480);
  }
  async function cats(e){
    for(const m of e.mv){const s=tiles.get(m.id),fx_=m.from%W,fy=m.from/W|0,tx=m.to%W,ty=m.to/W|0;cat[m.from]=0;cat[m.to]=m.hp;const o=catOff[m.to]={x:fx_-tx,y:fy-ty,r:0};
      tween(270,k=>{const q=easeIO(k);o.x=(fx_-tx)*(1-q);o.y=(fy-ty)*(1-q)-Math.sin(k*3.14)*.55;o.r=Math.sin(k*3.14)*.16*(tx>=fx_?1:-1);},()=>{delete catOff[m.to];});
      if(s)tween(230,k=>{const q=easeIO(k);s.x=tx+(fx_-tx)*q;s.y=ty+(fy-ty)*q;},()=>{s.x=fx_;s.y=fy;},30);}
    Snd.sfx('swap');await V.wait(285);
  }
  async function attack(e){
    if(V.hooks.attack)await V.hooks.attack(e);const el=V.hooks.bossEl&&V.hooks.bossEl();const r=el?el.getBoundingClientRect():rect,bx=r.left+r.width/2,by=r.top+r.height/2;
    e.cells.forEach((c,n)=>{const im=e.atk==='rock'?'rock':c.k==='cont'?'c'+c.c:c.k==='cat'?'cat':c.k==='box'?(c.hp===3?'b3':c.hp===2?'b2':'b1'):c.k==='debt'?'debt':'chain';
      at(n*110,()=>add({k:'img',keep:1,im:spr[im],x:bx,y:by,x0:bx,y0:by,mx:(bx+cx(c.i))/2,my:by-60,tx:cx(c.i),ty:cy(c.i),s0:18,s1:V.u,life:380,cb:()=>{if(c.id){tiles.delete(c.id);}if(c.k==='box'){box[c.i]=c.hp;boxK[c.i]=e.atk==='rock'?4:c.hp;}else if(c.k==='debt')debt[c.i]=1;else if(c.k==='cont')cont[c.i]=c.c+1;else if(c.k==='cat'){cat[c.i]=1;Snd.sfx('meow');}else chain[c.i]=1;popAt[c.i]=V.time+200;shake=Math.max(shake,8);V.buzz(15);burst(cx(c.i),cy(c.i),'#fff',6);Snd.sfx(c.k==='chain'?'metal':c.k==='debt'?'paper':'wood',1);}}));});
    for(const t of e.turn||[]){at(200,()=>{const s=tiles.get(t.id);if(s)flip(s,t.t);});}
    await V.wait(e.cells.length?e.cells.length*110+420:e.turn?460:250);
  }
  function flip(s,t){tween(260,k=>{s.sx=Math.abs(Math.cos(k*3.14159));if(k>.5)s.t=t;},()=>{s.sx=1;s.t=t;});}
  async function power(e){
    const mad=e.e==='rage';if(mad){if(V.hooks.rage)await V.hooks.rage(e);}else if(V.hooks.power)await V.hooks.power(e);
    e.put.forEach((q,n)=>{const p=(mad&&V.hooks.bossEl()||V.hooks.powerEl()).getBoundingClientRect();const k=q.sp;at(n*140,()=>add({k:'img',keep:1,im:spr[k],x:0,y:0,x0:p.left+p.width/2,y0:p.top,mx:(p.left+cx(q.i))/2,my:cy(q.i)-120,tx:cx(q.i),ty:cy(q.i),s0:26,s1:V.u,life:430,cb:()=>{const s=tiles.get(q.id);if(s){s.sp=q.sp;s.t=-1;born(s,q.i);Snd.sfx('born');}}}));});
    for(const t of e.turn||[]){const s=tiles.get(t.id);if(s)at((t.i%W)*35,()=>flip(s,t.t));}
    if(e.boss)at(200,()=>{Snd.sfx('punch');V.hooks.boss&&V.hooks.boss(e.boss,1);});
    await V.wait(e.put.length?e.put.length*140+640:e.turn?560:e.moves?500:e.boss?450:60);
  }
  V.nope=(a,b)=>{const A=V.B.t[a]&&tiles.get(V.B.t[a].id),B=V.B.t[b]&&tiles.get(V.B.t[b].id);const dx=(b%W-a%W)*.38,dy=((b/W|0)-(a/W|0))*.38,ax=a%W,ay=a/W|0,bx=b%W,by=b/W|0;V.busy=true;Snd.sfx('bad');tween(230,k=>{const q=Math.sin(k*3.14);if(A){A.x=ax+dx*q;A.y=ay+dy*q;}if(B){B.x=bx-dx*q;B.y=by-dy*q;}},()=>{V.busy=false;});};
  V.setHint=m=>{if(!m){V.hint=null;return;}const T=V.B.t;V.hint={t:V.time,ida:T[m.a].id,idb:T[m.b].id,dx:m.b%W-m.a%W,dy:(m.b/W|0)-(m.a/W|0)};};
  V.vy=vy;
  V.buzz=n=>{try{if(V.vib&&navigator.vibrate)navigator.vibrate(n);}catch(e){}};
  V.pick=(x,y)=>{rect=cv.getBoundingClientRect();const c=Math.floor((x-rect.left-4)/V.u),r=vy(Math.floor((y-rect.top-4)/V.u));return c<0||r<0||c>=W||r>=H||hole[r*W+c]?-1:r*W+c;};
  V.cv=cv;V.rect=()=>rect;
  return V;
})();

'use strict';
/* Звук без файлів: усе грає WebAudio. Музика й ефекти вимикаються окремо. */
/* мелодії розділів. c: чотири акорди [тон від ля, 1 мажор / 0 мінор], t темп, k бочка, b бас, st акцентні акорди, a перебір, m наспів, w м'якший голос */
const K4=[0,4,8,12],B4=[2,6,10,14],ST=[0,3,6,10],A1=[0,1,2,1,2,1,0,1],N_=null;
const SONGS=[
 {t:142,c:[[0,0],[-2,1],[-4,1],[-5,1]],k:K4,b:[0,2,4,6,8,10,12,14],oct:1,st:[2,6,10,14],a:[0,1,2,3,2,1,0,2],hh:1,m:[12,11,12,7, 10,9,10,5, 8,7,8,3, 7,11,11,12]},
 {t:106,c:[[0,0],[5,0],[7,0],[0,0]],k:[0,8],b:[0,6,8,14],st:[4,12],a:[0,2,1,2],sn:.6,w:'triangle',m:[0,N_,3,5, 5,N_,3,0, 7,N_,5,3, 0,N_,N_,N_]},
 {t:124,c:[[0,0],[-4,1],[3,1],[-2,1]],k:K4,b:B4,st:ST,a:A1,m:[12,7,3,7, 8,5,0,5, 7,3,7,10, 10,5,2,5]},
 {t:126,c:[[0,0],[-2,1],[-4,1],[-5,1]],k:[0,6,8,14],b:[0,4,8,12],oct:1,st:[2,6,10,14],a:[0,1,2,1],m:[0,3,7,12, 10,7,5,2, 3,0,-4,0, -1,2,5,7]},
 {t:128,c:[[5,0],[1,1],[-4,1],[3,1]],k:K4,b:B4,st:[0,3,6,9,12],a:[0,2,1,2,3,2,1,2],hh:1,m:[5,8,12,8, 5,8,10,8, 3,8,12,8, 7,10,12,10]},
 {t:132,c:[[-5,0],[3,1],[-2,1],[5,1]],k:K4,b:[0,2,4,6,8,10,12,14],oct:1,st:[2,6,10,14],a:[2,1,0,1],hh:1,m:[7,N_,10,7, 7,N_,12,10, 10,N_,5,2, 9,N_,5,9]},
 {t:118,c:[[-4,0],[4,1],[-1,1],[-6,1]],k:[0,7,8],b:[0,3,6,10,14],st:ST,a:[0,1,2,3],m:[8,7,8,11, 4,N_,8,11, 11,6,3,N_, 1,6,10,N_]},
 {t:112,c:[[3,1],[0,0],[-4,1],[-2,1]],k:[0,10],b:[0,6,10],st:[3,6,11,14],a:[0,2,1,3,2,1],sn:.5,w:'sine',m:[7,10,15,10, 12,N_,7,3, 8,12,15,12, 10,14,17,14]},
 {t:122,c:[[0,0],[3,1],[-2,1],[5,1]],k:K4,b:[0,3,6,8,11,14],st:[4,12],a:[0,0,2,1,1,2],m:[0,0,7,5, 3,3,10,7, -2,2,5,10, 9,5,9,12]},
 {t:136,c:[[0,0],[0,0],[1,1],[-5,1]],k:[0,2,4,8,10,12],b:[0,1,4,5,8,9,12,13],st:[6,14],a:[0,1,0,2],hh:1,sn:1.2,m:[0,N_,0,3, 0,N_,7,3, 1,5,8,5, -1,2,-1,N_]},
 {t:100,c:[[3,1],[-5,1],[-4,1],[-4,0]],k:[0,11],b:[0,8],st:[6],a:[0,1,2,3,4,3,2,1],sn:.3,w:'triangle',m:[15,N_,14,10, 11,N_,N_,7, 12,N_,8,3, 11,N_,8,N_]},
 {t:120,c:[[0,0],[1,1],[3,1],[1,1]],k:[0,6,8,11],b:[0,3,8,11],st:[4,7,12],a:[0,2,1,2,0,1],w:'triangle',m:[0,1,4,5, 5,8,5,1, 7,10,7,3, 8,5,1,1]},
 {t:116,c:[[-4,1],[-2,1],[0,0],[3,1]],k:[0,8,10],b:[0,4,6,8,12,14],oct:1,st:[2,6,10,14],a:[0,1,2,3,4,3,2,1],sn:.6,m:[8,N_,12,15, 14,N_,10,7, 12,N_,7,3, 10,7,15,N_]},
 {t:138,c:[[0,0],[1,0],[-2,0],[-1,0]],k:K4,b:[0,2,4,6,8,10,12,14],st:ST,a:A1,hh:1,m:[0,1,0,7, 1,2,1,8, -2,3,7,3, -1,2,6,11]}
];
const Snd={ctx:null,music:true,fxOn:true,running:false,timer:null,step:0,next:0,mode:'map',last:{},
  init(){
    if(this.ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    const c=this.ctx=new AC();this.master=c.createGain();this.master.gain.value=.75;
    const lim=c.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=6;this.master.connect(lim);lim.connect(c.destination);
    this.mus=c.createGain();this.mus.gain.value=.34;this.mus.connect(this.master);this.fx=c.createGain();this.fx.gain.value=.8;this.fx.connect(this.master);
    const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b;return true;
  },
  tone(f,t,d,type,v,to,bus){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus||this.mus);o.start(t);o.stop(t+d+.05);},
  noise(t,d,v,fr,type,to,bus){const c=this.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;f.type=type||'highpass';f.frequency.setValueAtTime(fr,t);if(to)f.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(bus||this.mus);s.start(t,Math.random()*.6);s.stop(t+d+.02);},
  song:2,
  sched(step,t){
    const boss=this.mode==='boss',map=this.mode==='map',G_=this.mode==='rush'?SONGS[0]:SONGS[boss?13:this.song]||SONGS[2];
    const bar=(step>>4)%4,s=step%16,[r,q]=G_.c[bar],hz=n=>220*Math.pow(2,n/12),lo=r>5?r-12:r,ch=[hz(lo),hz(lo+(q?4:3)),hz(lo+7)],rt=hz(lo-12),sec=(step>>6)%2;
    if(!map){if(G_.k.includes(s))this.tone(150,t,.2,'sine',.9,45);if(s===4||s===12)this.noise(t,.13,.42*(G_.sn||1),1400);if(s%4===2||(G_.hh&&s%2===1))this.noise(t,.05,.18,7500);}
    else if(s%8===4)this.noise(t,.06,.12,6000);
    if(map?s%4===2:G_.b.includes(s))this.tone(rt*(s===10||(G_.oct&&s%4===2)?2:1),t,.13,'sawtooth',map?.16:.28);
    if(G_.st.includes(s))ch.forEach(f=>this.tone(f,t,.1,map?'triangle':G_.w||'square',map?.09:(G_.w?.09:.05)));
    if(s%2===0){const i=G_.a[(s/2+bar*3)%G_.a.length];if(!map||s%4===0)this.tone(ch[i%3]*(i>2?2:1)*(bar%2&&!G_.w?4:2),t,map?.24:.15,map?'triangle':G_.w||'square',map?.11:(G_.w?.1:.055));}
    if(sec&&!map&&G_.m){const n=G_.m[(bar*4+(s>>2))%16];if(s%4===0&&n!==null&&n!==undefined)this.tone(hz(n+12),t,.26,'triangle',.13);}
  },
  tick(){const c=this.ctx;if(!c)return;const bpm=this.mode==='boss'?138:this.mode==='rush'?142:this.mode==='map'?104:(SONGS[this.song]||SONGS[2]).t;while(this.next<c.currentTime+.16){this.sched(this.step,this.next);this.step++;this.next+=60/bpm/4;}},
  wake(){if(!(this.music||this.fxOn)||!this.init())return;const go=()=>{if(this.music&&!this.running){this.running=true;this.next=this.ctx.currentTime+.08;this.timer=setInterval(()=>this.tick(),40);}};if(this.ctx.state==='running')go();else this.ctx.resume().then(go).catch(()=>{});},
  setMusic(on){this.music=on;if(!on){clearInterval(this.timer);this.running=false;}else this.wake();},
  sfx(n,x){
    const c=this.ctx;if(!this.fxOn||!c||c.state!=='running')return;
    const t=c.currentTime,f=this.fx;if(this.last[n]&&t-this.last[n]<.035)return;this.last[n]=t;x=x||0;
    const T=(a,b,d,ty,v,to)=>this.tone(a,t+b,d,ty,v,to,f),N=(b,d,v,fr,ty,to)=>this.noise(t+b,d,v,fr,ty,to,f);
    const SC=[523,587,659,784,880,1047,1175,1319,1568,1760],n_=SC[Math.min(9,x)];
    if(n==='pop'){T(n_,0,.13,'triangle',.34);T(n_*1.5,.03,.12,'sine',.2);N(0,.05,.12,3000);}
    else if(n==='swap')T(300,0,.08,'sine',.2,480);
    else if(n==='bad'){T(200,0,.12,'square',.09,130);T(150,.08,.13,'square',.08,100);}
    else if(n==='land')T(140,0,.07,'sine',.22,90);
    else if(n==='born'){T(660,0,.09,'triangle',.24);T(990,.06,.1,'triangle',.24);T(1320,.12,.16,'triangle',.22);}
    else if(n==='rocket'){N(0,.34,.4,700,'bandpass',4200);T(240,0,.3,'sawtooth',.08,1100);}
    else if(n==='boom'){T(130,0,.42,'sine',.8,34);N(0,.34,.55,1800,'lowpass',180);}
    else if(n==='disco'){[523,659,784,1047,1319,1568].forEach((q,i)=>T(q,i*.05,.2,'square',.09));}
    else if(n==='bird'){T(420,0,.12,'sine',.24,560);T(560,.12,.16,'sine',.2,400);[0,.1,.2,.3,.4].forEach(b=>N(b,.05,.12,900,'bandpass'));}
    else if(n==='peck')T(900,0,.05,'square',.14,500);
    else if(n==='tick')T(500+x*45,0,.05,'square',.08);
    else if(n==='wood'){N(0,.1,.45,900,'bandpass',400);T(180,0,.08,'triangle',.3,90);}
    else if(n==='metal'){T(1250,0,.16,'square',.07);T(1870,.01,.2,'triangle',.12);N(0,.04,.2,5000);}
    else if(n==='ice'){T(2100,0,.1,'triangle',.15,1500);T(2700,.04,.12,'sine',.12,1900);N(0,.08,.18,6000);}
    else if(n==='paper')N(0,.16,.3,2500,'bandpass',900);
    else if(n==='bag'){T(392,0,.1,'triangle',.3);T(784,.08,.2,'triangle',.3);N(0,.08,.3,500,'lowpass');}
    else if(n==='shuffle')N(0,.4,.25,600,'bandpass',2600);
    else if(n==='broom')[0,.13,.26].forEach(b=>N(b,.13,.24,1600,'bandpass',3400));
    else if(n==='punch'){T(110,0,.2,'sine',.8,40);N(0,.09,.5,1200,'lowpass');}
    else if(n==='bark'){T(320,0,.09,'sawtooth',.25,190);N(0,.07,.2,900,'bandpass');T(350,.16,.1,'sawtooth',.25,190);N(.16,.07,.2,900,'bandpass');}
    else if(n==='meow'){T(620,0,.12,'sawtooth',.1,980);T(980,.12,.22,'sawtooth',.1,520);}
    else if(n==='belt'){N(0,.26,.16,380,'bandpass',520);[0,.09,.18].forEach(b=>T(150,b,.05,'square',.05,120));}
    else if(n==='portal'){T(300,0,.16,'sine',.2,900);T(900,.13,.16,'sine',.18,420);}
    else if(n==='meteor'){N(0,.42,.35,2600,'bandpass',300);T(900,0,.42,'sawtooth',.06,120);}
    else if(n==='flip'){T(220,0,.4,'triangle',.3,660);T(330,.05,.4,'triangle',.2,990);N(0,.3,.15,500,'bandpass',2400);}
    else if(n==='coin')T(1319+Math.random()*180,0,.09,'square',.05);
    else if(n==='goal'){T(880,0,.08,'triangle',.22);T(1175,.06,.14,'triangle',.22);}
    else if(n==='word'){[0,4,7].forEach((q,i)=>T(392*Math.pow(2,(q+x*2)/12),i*.05,.2,'square',.09));}
    else if(n==='buy'){T(880,0,.1,'square',.12);T(1320,.09,.22,'square',.12);N(.02,.05,.15,5000);}
    else if(n==='star'){T(784*Math.pow(1.19,x),0,.28,'triangle',.4);T(1568*Math.pow(1.19,x),.03,.3,'sine',.2);}
    else if(n==='win')[523,659,784,1047,1319].forEach((q,i)=>T(q,i*.09,.26,'square',.13));
    else if(n==='lose')[392,330,262].forEach((q,i)=>T(q,i*.18,.32,'sawtooth',.11));
    else if(n==='boss'){T(98,0,.7,'sawtooth',.25,65);T(104,.02,.7,'sawtooth',.22,69);N(0,.5,.3,300,'lowpass');}
    else if(n==='tap')T(700,0,.05,'triangle',.18,900);
    else if(n==='step')T(330+x*60,0,.08,'triangle',.25,520+x*60);
  }
};
document.addEventListener('visibilitychange',()=>{if(!Snd.ctx)return;document.hidden?Snd.ctx.suspend():Snd.ctx.resume();});

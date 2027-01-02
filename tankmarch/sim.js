'use strict';
/* Танковий марш 3D: правила гри. Перенесено без змін із 2D-версії (../index.html): дані, баланс, ШІ, фази.
   Тут немає нічого про малювання: координати пласкі (x праворуч, y донизу, «вперед» це мінус y), 8 одиниць = 1 метр у 3D.
   view.js читає стан G, ui.js показує штаб і вікна, sound.js дає SFX. */
/* ================= утиліти ================= */
const TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a), rint=(a,b)=>Math.floor(rnd(a,b+1)), clamp=(v,a,b)=>v<a?a:v>b?b:v, pick=a=>a[Math.floor(Math.random()*a.length)];
const angDiff=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d;};
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
function hs(i,j,k){let n=(Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(k,2147483647))|0;n=Math.imul(n^(n>>>13),1274126177);n^=n>>>16;return (n>>>0)/4294967296;}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
const $=id=>document.getElementById(id);

/* ================= дані ================= */
const LEN=8000, NLOC=7;
const LOCS=[
 {n:'Вовчанськ',reg:'Харківщина',h:78,s:26,l:30,road:'#7a6a4a',paved:false,field:.5,trees:.3,house:.15,crater:.5},
 {n:'Шебекіно',reg:'Бєлгородщина',h:70,s:24,l:34,road:'#7d6e50',paved:false,field:.7,trees:.25,house:.2,crater:.25},
 {n:'Курськ',reg:'Курська область',h:62,s:22,l:33,road:'#55555a',paved:true,field:.5,trees:.4,house:.3,crater:.15},
 {n:'Орел',reg:'Орловська область',h:95,s:20,l:27,road:'#52524f',paved:true,field:.3,trees:.6,house:.3,crater:.1},
 {n:'Тула',reg:'Тульська область',h:48,s:22,l:31,road:'#4f4f4d',paved:true,field:.4,trees:.4,house:.45,crater:.1},
 {n:'Серпухів',reg:'Московська область',h:110,s:18,l:26,road:'#4a4a48',paved:true,field:.2,trees:.7,house:.5,crater:.05},
 {n:'Москва · МКАД',reg:'Московська агломерація',h:210,s:6,l:27,road:'#3c3c3e',paved:true,field:0,trees:.2,house:.9,crater:.05}
];
const TANKS={
 t64:{name:'Т-64БВ',origin:'Україна',crew:3,loader:false,speed:105,turn:1.5,reload:3.4,dmg:1,armor:{f:480,s:90,r:50,t:28},era:[0,0],ammo:[18,20],blowout:false,fuelUse:1,style:'round',
  note:'Автомат заряджання. Легкий і маневровий, але слабкий борт і карусель БК під баштою.'},
 t84:{name:'Т-84 «Оплот»',origin:'Україна',crew:3,loader:false,speed:118,turn:1.6,reload:3.0,dmg:1.05,armor:{f:580,s:115,r:60,t:30},era:[4,2],ammo:[18,20],blowout:false,fuelUse:1,style:'round',
  note:'Вбудований «Ніж»: заряди ДЗ. Швидкий, краще броньований, але БК усе ще під баштою.'},
 leo4:{name:'Leopard 2A4',origin:'Німеччина',crew:4,loader:true,speed:112,turn:1.45,reload:2.7,dmg:1.1,armor:{f:620,s:130,r:70,t:32},era:[0,0],ammo:[20,20],blowout:true,fuelUse:1.1,style:'angular',
  note:'Є заряджаючий. БК у кормовій ніші з вибивними панелями: детонація не вбиває екіпаж.'},
 m1a1:{name:'M1A1 Abrams',origin:'США',crew:4,loader:true,speed:128,turn:1.4,reload:2.5,dmg:1.15,armor:{f:700,s:150,r:80,t:35},era:[2,2],ammo:[18,16],blowout:true,fuelUse:1.6,style:'abrams',
  note:'Дуже швидкий і броньований, вибивні панелі. Газотурбінний двигун п’є паливо як не в себе.'},
 leo6:{name:'Leopard 2A6',origin:'Німеччина',crew:4,loader:true,speed:116,turn:1.45,reload:2.3,dmg:1.3,armor:{f:740,s:165,r:85,t:36},era:[0,0],ammo:[20,16],blowout:true,fuelUse:1.1,style:'angular',
  note:'Довга гармата L/55: найпотужніший постріл. Броня найкраща, швидкість середня.'}
};
const EVOLVE=[null,null,['t84','leo4'],null,['m1a1','leo6']]; // на початку локації з цим індексом
const UPG={
 front:{n:'Комбінована броня',max:3,d:l=>`+12% лобової броні (рівень ${l})`},
 side:{n:'Бортові екрани й решітки',max:3,d:l=>`+30% борту, шанс зірвати кумулятивний струмінь`},
 net:{n:'Антидронна сітка',max:3,d:l=>`Дрони підриваються на сітці: ${[0,35,60,80][l]}%`},
 era:{n:'ДЗ «Контакт-1» → «Ніж»',max:3,d:l=>`+3 заряди ДЗ на лоб і борт; сильно гасить ПТРК і РПГ`},
 kaz:{n:'КАЗ «Заслін»',max:3,d:l=>`Перехоплює ракети й гранати. Перезарядка ${[0,6.5,4.5,3][l]} с`},
 reb:{n:'Станція РЕБ',max:3,d:l=>`Дрони в радіусі ${140+50*l} м втрачають зв’язок`},
 smoke:{n:'Димові гранати',max:3,d:l=>`+1 запуск, довша завіса; зриває наведення ПТРК`},
 engine:{n:'Форсований двигун',max:3,d:l=>`+7% швидкості`},
 reload:{n:'Швидке заряджання',max:3,d:l=>`−10% часу перезарядки`},
 shells:{n:'Покращені снаряди',max:3,d:l=>`+15% шкоди гармати`},
 ammo:{n:'Додатковий БК',max:2,d:l=>`+4 снаряди кожного типу`},
 fuel:{n:'Додаткові баки',max:2,d:l=>`+25 палива`},
 fire:{n:'Автогасіння',max:1,d:l=>`Пожежа гаситься за 1 с`},
 blowout:{n:'Вибивні панелі',max:1,d:l=>`Детонація БК не знищує танк`},
 rws:{n:'Дистанційний кулемет',max:3,d:l=>`Далі, частіше, сильніше б’є піхоту й дрони`},
 optics:{n:'Стабілізатор і тепловізор',max:3,d:l=>`Швидший поворот башти, менший розкид`},
 repair:{n:'Ремкомплект',max:2,d:l=>`Танк, що стоїть, ремонтує модулі`}
};
const NAMES=[['Орест','Яструб'],['Тарас','Дуб'],['Максим','Ведмідь'],['Ірина','Сокіл'],['Андрій','Лис'],['Олеся','Мрія'],['Богдан','Грім'],['Марко','Вовк'],['Назар','Бусол'],['Юрій','Кремінь'],['Данило','Козак'],['Соломія','Зірка'],['Левко','Чорногор'],['Оксана','Калина']];
const ROLE_UA={commander:'Командир',gunner:'Навідник',driver:'Механік-водій',loader:'Заряджаючий'};
const XP_NEED=[0,30,80,160,300];
const TARGETS={
 f:{driver:30,gunner:14,commander:8,loader:8,gun:14,ammo:8,engine:8,fuel:6,auto:6},
 s:{driver:8,gunner:10,commander:8,loader:12,gun:3,ammo:22,engine:12,fuel:12,auto:12},
 r:{engine:45,fuel:30,ammo:10,loader:5,auto:10},
 t:{commander:20,gunner:18,loader:18,driver:8,gun:6,ammo:14,engine:6,auto:10},
 b:{driver:38,engine:28,fuel:14,ammo:12,auto:8}
};
const MOD_UA={engine:'двигун',fuel:'паливний бак',ammo:'боєкомплект',gun:'гармату',auto:'автомат заряджання'};
const EN={inf:{r:10,hp:18},drone:{r:9,hp:5},atgm:{r:12,hp:30},tank:{r:27,hp:150},boss:{r:34,hp:680},hog:{r:16,hp:60},bunker:{r:30,hp:200},cp:{r:36,hp:240},heli:{r:30,hp:95},truck:{r:24,hp:45},depot:{r:38,hp:110},train:{r:31,hp:250},moto:{r:15,hp:15}};
const REW={inf:5,drone:3,atgm:15,tank:40,bunker:60,cp:90,boss:250,hog:0,heli:70,truck:20,depot:30,train:30,moto:6};
const MAXA=4;
const ALLY={
 tank:{n:'Танк підтримки',r:25,hp:240,speed:100,off:[10,115],arm:.55,short:'ТАНК'},
 ifv:{n:'БМП CV90',r:22,hp:170,speed:115,off:[-90,75],arm:.85,short:'БМП'},
 aa:{n:'ЗСУ «Гепард»',r:22,hp:140,speed:110,off:[-135,0],arm:1,short:'ЗСУ'},
 spg:{n:'САУ PzH 2000',r:25,hp:160,speed:90,off:[-215,95],arm:.8,short:'САУ'},
 eng:{n:'Інженерна машина',r:22,hp:150,speed:105,off:[135,0],arm:.9,short:'ІНЖ'},
 rem:{n:'БРЕМ',r:24,hp:170,speed:100,off:[-75,-65],arm:.9,short:'БРЕМ'}
};
const UNITS={
 tank:{cost:130,n:'Танк підтримки (Leopard 2A4)',d:'Веде вогонь БПС/ОФ по танках, ДОТ і ПТРК. Міцна броня.'},
 ifv:{cost:80,n:'БМП CV90 (30 мм + ПТРК)',d:'Автогармата косить піхоту й дрони, ракета б’є танки й ДОТ.'},
 aa:{cost:90,n:'ЗСУ «Гепард»',d:'Парасолька проти дронів у радіусі 650 м.'},
 spg:{cost:120,n:'САУ PzH 2000',d:'Дальній вогонь (до 1300 м) по ДОТ, ПТРК, КП і танках.'},
 eng:{cost:70,n:'Інженерна машина',d:'Йде попереду: розміновує, ламає їжаки.'},
 rem:{cost:80,n:'БРЕМ (ремонт)',d:'Лагодить командирський танк і колону поряд, навіть у русі.'}
};
const ABIL={
 mlrs:{cost:70,max:4,n:'Залп РСЗВ (HIMARS)',d:'Заряд: 7 ракет по скупченню чи ДОТ. Клавіша F.'},
 fpv:{cost:40,max:6,n:'Свої FPV-дрони (3 шт.)',d:'Заряд: дрони-камікадзе по танках, ПТРК, ДОТ. Клавіша V.'}
};
const EVO={t84:{cost:150,tier:1},leo4:{cost:190,tier:1},m1a1:{cost:260,tier:2},leo6:{cost:280,tier:2}};
const TIER={t64:0,t84:1,leo4:1,m1a1:2,leo6:2};

/* плавніша складність за локаціями: dot множить паузу між пострілами ДОТів, arty паузу між обстрілами, n кількість снарядів у обстрілі.
   Підібрано прогонами ботів: без цього Курськ, де вперше з’являються арта й танки, був важчий за три наступні локації. */
const EASE=[{},{},{dot:1.2,arty:1.7,n:3},{arty:1.25},{},{},{dot:1.3,arty:1.15}];
const ease=(k,d)=>{const v=EASE[G.loc][k];return v===undefined?d:v;};

/* Завдання локацій: перша зірка за прорив, дві інші за ці умови. ok: true виконано, false зірвано, null ще триває */
const TK={
 time:(v)=>({t:`Прорвати лінію за ${Math.floor(v/60)}:${String(v%60).padStart(2,'0')}`,ok:r=>r.t>v?false:r.end?true:null,n:r=>`${Math.max(0,Math.ceil(v-r.t))} с`}),
 mines:()=>({t:'Не наїхати на жодну міну',ok:r=>r.mine?false:r.end?true:null}),
 crew:()=>({t:'Зберегти весь екіпаж',ok:r=>r.crew?false:r.end?true:null}),
 keep:(v)=>({t:v?`Втратити не більш як ${v} машину колони`:'Не втратити жодної машини колони',ok:r=>r.lost>v?false:r.end?true:null}),
 arty:(v)=>({t:`Не більш як ${v} влучання арти`,ok:r=>(r.hit.arty||0)>v?false:r.end?true:null,n:r=>`${r.hit.arty||0} з ${v}`}),
 kill:(k,v,w)=>({t:`${k==='drone'?'Збити':'Знищити'} ${v} ${w}`,ok:r=>(r.kill[k]||0)>=v?true:r.end?false:null,n:r=>`${Math.min(v,r.kill[k]||0)} з ${v}`})
};
const TASKS=[
 [TK.time(135),TK.mines()],
 [TK.kill('inf',12,'піхотинців'),TK.crew()],
 [TK.kill('tank',3,'танки'),TK.arty(4)],
 [TK.kill('drone',12,'дронів'),TK.keep(1)],
 [TK.time(150),TK.crew()],
 [TK.kill('tank',5,'танків'),TK.keep(1)],
 [TK.time(115),TK.crew()]
];
/* Навички екіпажу: на 2 і 4 рівні кожен обирає одну з чотирьох */
const SKILLS={
 commander:{calm:['Холодна голова','ПТРК наводиться на 0,8 с довше'],radio:['Зв’язок','Арта прилітає на 0,6 с пізніше'],eyes:['Пильні очі','Кулемет б’є на чверть далі'],host:['Господар','+15% кредитів за знищених']},
 gunner:{side:['Снайпер','+35% шкоди в борт'],fast:['Бистра рука','Башта на чверть швидша, розкид менший'],he:['Фугасник','Вибух ОФ на чверть ширший'],breach:['Проламник','+30% шкоди ДОТам і КП']},
 driver:{turn:['Віраж','Корпус повертає на чверть швидше'],gas:['Газ у підлогу','+10% швидкості'],econ:['Ощадний','Пального йде на третину менше'],mine:['Сапер','Міни шкодять удвічі менше']},
 loader:{quick:['Спритний','−10% часу перезарядки'],stock:['Запасливий','+3 снаряди кожного типу'],medic:['Санітар','Екіпаж поволі одужує, коли танк стоїть'],fix:['Ключник','Модулі лагодяться й без ремкомплекту']}
};
/* трофеї: після прориву й через хвилю в обороні пропонуються три, береться один; складаються */
const TRO={
 dmg:['Тугіший порох','+8% шкоди гармати'],rel:['Мастило для затвора','Перезарядка на 6% швидша'],arm:['Запасні плити','+7% броні з усіх боків'],
 spd:['Форсаж','+8% швидкості й повороту'],ammo:['Чужий склад','+4 снаряди кожного типу'],fuel:['Каністри','Пального йде на 15% менше'],
 smoke:['Димова шашка','+1 дим'],ally:['Дружна колона','+15% міцності техніки в колоні'],cash:['Польова пошта','+10% кредитів за знищених'],
 mg:['Довга стрічка','Кулемет б’є на 15% далі й сильніше'],scope:['Просвітлена оптика','Приціл триває на 2 с довше']
};
const pk=k=>G.pk[k]||0;
function makeOffer(){const a=Object.keys(TRO).filter(k=>pk(k)<4),r=[];while(r.length<3&&a.length)r.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);G.offer=r;}
/* зайві кредити пізньої гри: ще один вибір трофея, щоразу дорожчий */
const troCost=()=>450+250*(G.tb||0), canBuyTro=()=>!G.offer&&(G.loc>=3||G.plus>0||(G.hold&&G.hold.w>=6)||G.nextLoc>=4)&&Object.keys(TRO).some(k=>pk(k)<4);
function buyTrophy(){if(!canBuyTro()||G.credits<troCost())return false;G.credits-=troCost();G.tb=(G.tb||0)+1;makeOffer();return true;}
function takeTrophy(k){if(!G.offer||!G.offer.includes(k))return;G.pk[k]=pk(k)+1;G.offer=null;refit(G.T);formUp();}
const SKAT=[2,4], picks=c=>SKAT.filter(l=>c.lvl>=l).length-(c.sk||[]).length;
const sk=(r,k)=>{const c=G.T.crew.find(c=>c.role===r);return !!(c&&c.alive&&c.sk&&c.sk.includes(k));};
const newRun=()=>({t:0,end:false,mine:0,crew:0,lost:0,hit:{},kill:{},said:[0,0]});

/* дорога петляє однаково в правилах і в малюнку */
const roadX=y=>70*Math.sin(y/900)+35*Math.sin(y/310+1);
/* ================= стан ================= */
let G=null,uid=0;
const input={up:0,down:0,left:0,right:0,fire:false,joy:null,mx:0,my:0,hasAim:false};
let paused=false,autoGun=true,touchMode=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||("ontouchstart" in window);
const cam={x:0,y:0,z:1};
/* у 3D курсор одразу переводиться в координати землі, тому розмір екрана тут нульовий */
const MW=0,MH=0;

function newCrew(role,lvl){const used=G&&G.T?G.T.crew.map(c=>c.cs):[];const free=NAMES.filter(x=>!used.includes(x[1]));const [n,cs]=pick(free.length?free:NAMES);return{role,name:n,cs,lvl:lvl||1,sk:[],xp:0,hp:100,alive:true,fl:0};}
function newGame(state){
 G={state:state||'play',t:0,loc:0,up:{},enemies:[],proj:[],fx:[],crates:[],mines:[],smokes:[],arty:[],decals:[],msgs:[],kills:0,shots:0,shake:0,banner:null,
  spawnT:3,artyT:15,bossSpawned:false,bossDead:false,endT:0,warnT:0,minesSeen:false,aim:{x:0,y:-300},locKills:0,locStart:0,lastCall:{},S:null,dist:0,at:null,atT:0,
  allies:[],fires:[],drones:[],ab:{mlrs:0,fpv:0},credits:250,fh:-Math.PI/2,lineBuilt:false,lineBroken:false,lineObjs:[],lineEndY:-LEN+90,objTotal:0,objLeft:0,mlrsCd:0,nextLoc:0,tab:0,restNotes:[],run:newRun(),replay:false,plus:0,day:null,hold:null,post:null,train:null,wx:0,scope:false,pk:{},offer:null,sos:null};
 for(const k in UPG)G.up[k]=0;
 const T=G.T={isP:true,r:24,x:0,y:0,v:0,hull:-Math.PI/2,tur:-Math.PI/2,kind:'t64',crew:[],mod:{},ammo:[0,0],shell:0,reload:0,fuel:100,fire:0,era:{f:0,s:0},wear:{f:1,s:1,r:1,t:1},smoke:0,smokeCd:0,kazCd:0,rwsCd:0,fl:[],recoil:0,stopT:0,cap:null};
 for(const r of ['commander','gunner','driver'])T.crew.push(newCrew(r)); // у 2D позивні часом повторювались
 refit(T);
 cam.x=T.x;cam.y=T.y-80;
 G.S=stats();
}
function refit(T){
 const K=TANKS[T.kind],u=G.up;
 T.mod={engine:{hp:100,fl:0},fuel:{hp:100,fl:0},ammo:{hp:100,fl:0},gun:{hp:100,fl:0}};
 if(!K.loader)T.mod.auto={hp:100,fl:0};
 const sa=sk('loader','stock')?3:0;
 T.cap={ammo:[K.ammo[0]+4*u.ammo+sa+4*pk('ammo'),K.ammo[1]+4*u.ammo+sa+4*pk('ammo')],fuel:100+25*u.fuel,era:{f:K.era[0]+3*u.era,s:K.era[1]+3*u.era},smoke:3+u.smoke+pk('smoke')};
 T.ammo=T.cap.ammo.slice();T.fuel=T.cap.fuel;T.era={f:T.cap.era.f,s:T.cap.era.s};T.smoke=T.cap.smoke;T.wear={f:1,s:1,r:1,t:1};T.fire=0;T.reload=0;
}
const crewOf=r=>G.T.crew.find(c=>c.role===r);
const alive=r=>{const c=crewOf(r);return !!(c&&c.alive);};
const cb=r=>{const c=crewOf(r);return c&&c.alive?c.lvl*(c.hp<50?.5:1):0;};
function stats(){
 const T=G.T,K=TANKS[T.kind],u=G.up,m=T.mod,drv=alive('driver'),gn=alive('gunner');
 const eng=.35+.65*m.engine.hp/100,S={};
 S.speed=(sk('driver','gas')?1.1:1)*K.speed*(1+.07*u.engine)*(drv?1+.03*cb('driver'):.35)*eng*(T.fuel>0?1:0)*(1+.08*pk('spd'));
 S.turn=(sk('driver','turn')?1.25:1)*K.turn*(drv?1:.5)*(.7+.3*eng)*(1+.08*pk('spd'));
 S.tspd=(sk('gunner','fast')?1.25:1)*1.9*(1+.12*u.optics)*(gn?1+.05*cb('gunner'):.5);
 const lf=K.loader?(alive('loader')?1-.04*cb('loader'):2.2):(m.auto.hp<=0?2.4:1+(1-m.auto.hp/100)*.6);
 S.reload=(sk('loader','quick')?.9:1)*K.reload*(1-.1*u.reload)*lf*(1+(1-m.gun.hp/100)*.4)*Math.pow(.94,pk('rel'));
 S.spread=(sk('gunner','fast')?.75:1)*.014*(1-.08*u.optics)*(gn?1-.05*cb('gunner'):2.6);
 S.dmg=K.dmg*(1+.15*u.shells)*(1+.08*pk('dmg'));
 S.arm={f:K.armor.f*(1+.12*u.front)*T.wear.f,s:K.armor.s*(1+.3*u.side)*T.wear.s,r:K.armor.r*(1+.15*u.side)*T.wear.r,t:K.armor.t*T.wear.t,b:K.armor.t*1.3};{const q=1+.07*pk('arm');if(q>1)for(const k in S.arm)S.arm[k]*=q;}
 S.rws=(alive('commander')||gn)?(300+60*u.rws)*(sk('commander','eyes')?1.25:1)*(1+.15*pk('mg')):0;
 S.rwsDmg=3*(1+.5*u.rws)*(1+.15*pk('mg'));
 S.rebR=u.reb?140+50*u.reb:0;
 return S;
}
function say(who,txt,cls,key){
 if(key){if(G.t-(G.lastCall[key]||-9)<2.5)return;G.lastCall[key]=G.t;}
 G.msgs.unshift({who,txt,cls:cls||'',t:G.t});if(G.msgs.length>14)G.msgs.pop();G.logDirty=true;
}
const cmdr=()=>{const c=crewOf('commander');return c&&c.alive?`«${c.cs}»`:'Радіо';};
function banner(txt,col){G.banner={txt,col:col||'#f0d060',t:0};}
function addXP(role,a){const c=crewOf(role);if(!c||!c.alive||c.lvl>=5)return;c.xp+=a;while(c.lvl<5&&c.xp>=XP_NEED[c.lvl]){c.lvl++;say('Екіпаж',`${ROLE_UA[role]} «${c.cs}» → рівень ${c.lvl}`,'y');}}

/* ================= ефекти ================= */
function fxExp(x,y,r,col){G.fx.push({t:'exp',x,y,r,age:0,life:.45,col:col||'#ffb040'});}
function fxRing(x,y,r,col,life){G.fx.push({t:'ring',x,y,r,age:0,life:life||.4,col:col||'#8cf'});}
function fxPuff(x,y,vx,vy,r,life,col){G.fx.push({t:'puff',x,y,vx,vy,r,age:0,life,col:col||'#777'});}
function fxLine(x1,y1,x2,y2,col,life,w){G.fx.push({t:'line',x1,y1,x2,y2,age:0,life:life||.07,col,w:w||1.5});}
function fxTxt(x,y,txt,col,life){G.fx.push({t:'txt',x,y,txt,col:col||'#fff',age:0,life:life||1});}
function decal(x,y,r,k){G.decals.push({x,y,r,k});if(G.decals.length>70)G.decals.shift();}
function bigBoom(x,y,r){SFX.boom();fxExp(x,y,r,'#ffb040');fxExp(x,y,r*.6,'#fff2a0');for(let i=0;i<8;i++)fxPuff(x+rnd(-r,r)*.4,y+rnd(-r,r)*.4,rnd(-20,20),rnd(-20,20),rnd(12,22),rnd(1,2),'#444');}

/* ================= ворог ================= */
function spawnEnemy(type,x,y,o){
 const c=EN[type],sc=(1+(G.hold?Math.min(9,G.hold.w*.45):G.loc)*.14)*(1+.3*G.plus)*dm('hp',1);
 const e={id:++uid,type,x:clamp(x,-620,620),y,r:c.r,hp:c.hp*((type==='tank'||type==='bunker'||type==='cp'||type==='train')?sc:1+.3*G.plus),cd:rnd(1,3),t:0,hull:0,tur:0,state:0,lock:0,fl:0,dead:false,vx:0,vy:0,ph:rnd(0,TAU)};
 e.mhp=e.hp;
 if(type==='tank'||type==='boss'){e.hull=e.tur=Math.atan2(G.T.y-y,G.T.x-x);}
 if(type==='boss'){e.cd=3;e.sum=8;}
 if(o)Object.assign(e,o);
 G.enemies.push(e);return e;
}
function inSmoke(x,y){for(const s of G.smokes){if(s.age<s.life&&dist(x,y,s.x,s.y)<s.r*.9)return true;}return false;}
function killEnemy(e,by){
 if(e.dead)return;e.dead=true;G.kills++;stat(e.type);G.locKills++;G.run.kill[e.type]=(G.run.kill[e.type]||0)+1;
 {const rw=Math.round((REW[e.type]||0)*(1+.05*G.loc)*(sk('commander','host')?1.15:1)*(1+.1*pk('cash')));if(rw){G.credits+=rw;if(rw>=15)fxTxt(e.x,e.y-28,'+'+rw+' кр.','#ffe070',1);}}
 addXP('commander',e.type==='boss'?200:e.type==='tank'?14:e.type==='atgm'?8:4);
 if(by==='gunner')addXP('gunner',e.type==='boss'?200:e.type==='tank'?40:e.type==='atgm'?16:8);
 if(e.type==='tank'||e.type==='boss'){bigBoom(e.x,e.y,e.type==='boss'?70:42);decal(e.x,e.y,26,'wreck');say(cmdr(),e.type==='boss'?'Т-14 знищено! Дорога вільна!':'Ціль знищено!','g');}
 else if(e.type==='bunker'||e.type==='cp'){bigBoom(e.x,e.y,52);decal(e.x,e.y,30,'crater');say(cmdr(),e.type==='cp'?'Командний пункт знищено!':'ДОТ знищено!','g');}
 else if(e.type==='atgm'){fxExp(e.x,e.y,26);decal(e.x,e.y,14,'crater');SFX.boom();say(cmdr(),'Розрахунок ПТРК ліквідовано.','g','atgmdead');}
 else if(e.type==='hog'){fxExp(e.x,e.y,20,'#aaa');}
 else if(e.type==='heli'){bigBoom(e.x,e.y,40);say(cmdr(),'Вертоліт падає! Чиста робота!','g');banner('ВЕРТОЛІТ ЗБИТО!','#ffe070');G.heliT=rnd(34,46);}
 else if(e.type==='moto'){fxExp(e.x,e.y,20,'#ffb050');decal(e.x,e.y,9,'crater');}
 else if(e.type==='truck'){fxExp(e.x,e.y,30);SFX.boom();decal(e.x,e.y,14,'crater');say(cmdr(),'Вантажівку постачання знищено.','g','truckdead');}
 else if(e.type==='depot'){bigBoom(e.x,e.y,95);G.shake=Math.max(G.shake,11);decal(e.x,e.y,44,'crater');say(cmdr(),'Склад боєприпасів злетів у повітря!','g');banner('СКЛАД ЗНИЩЕНО!','#ffb040');
  G.fires.push({x:e.x,y:e.y,t:.12,r:210,dmg:150},{x:e.x+rnd(-70,70),y:e.y+rnd(-70,70),t:.5,r:100,dmg:60},{x:e.x+rnd(-70,70),y:e.y+rnd(-70,70),t:.85,r:100,dmg:60});}
 else if(e.type==='train'){bigBoom(e.x,e.y,48);say(cmdr(),e.sub==='loco'?'Паровоз стоїть! Тепер він нікуди не дінеться.':'Вагон горить! Б’ємо далі!','g');}
 else if(e.type==='drone'){fxExp(e.x,e.y,16);}
 else{fxExp(e.x,e.y,14,'#ffd080');}
 const ch=e.type==='tank'||e.type==='truck'?1:e.type==='atgm'?.5:e.type==='inf'?.12:0;
 if(Math.random()<ch)G.crates.push({x:e.x,y:e.y,kind:pick(['ammo','ammo','fuel','repair']),t:0});
 if(e.type==='boss')G.bossDead=true;
}
function damageEnemy(e,dmg,o){
 if(e.dead)return;o=o||{};let mul=1;
 if(e.type==='train'){mul=o.by==='gunner'&&sk('gunner','breach')?1.3:1;}
 else if(e.type==='bunker'||e.type==='cp'){mul=(o.he?.85:(o.dir!==undefined?.7:1))*(o.by==='gunner'&&sk('gunner','breach')?1.3:1);}
 else if((e.type==='tank'||e.type==='boss')&&o.dir!==undefined){
  const front=Math.abs(angDiff(o.dir+Math.PI,e.hull))<.9;
  if(front){mul=o.he?.15:(e.type==='boss'?.3:.45);fxTxt(e.x,e.y-34,'ЛОБ — рикошет','#ccd',.8);SFX.ric();}
  else{if(o.by==='gunner'&&sk('gunner','side'))mul=1.35;fxTxt(e.x,e.y-34,'БІК!','#ffd060',.8);}
 }
 const d=dmg*mul;e.hp-=d;e.fl=.15;
 if(d>=8)fxTxt(e.x+rnd(-8,8),e.y-18,Math.round(d),'#fff',.7);
 if(e.hp<=0)killEnemy(e,o.by);
}
function explodeHE(x,y,R,dmg,by){
 fxExp(x,y,R*.8,'#ffb040');fxRing(x,y,R,'#fc8',.3);SFX.boom();if(dist(x,y,G.T.x,G.T.y)<450)G.shake=Math.max(G.shake,3);
 for(const e of G.enemies){if(e.dead||e.type==='heli')continue;const d=dist(x,y,e.x,e.y);if(d<R+e.r){const f=1-.6*clamp(d/(R+e.r),0,1);damageEnemy(e,dmg*f,{he:true,by,dir:undefined});
  if(e.type==='tank'||e.type==='boss'){}}}
}

/* ================= удар по гравцю ================= */
function sectorFrom(fx,fy){const a=Math.abs(angDiff(Math.atan2(fy-G.T.y,fx-G.T.x),G.T.hull));return a<.785?'f':a<2.356?'s':'r';}
const SEC_UA={f:'лоб',s:'борт',r:'корму',t:'дах',b:'днище'};
function hitPlayer(h){
 const T=G.T,S=G.S,u=G.up,sec=h.sector||sectorFrom(h.fx,h.fy);
 const fl={age:0,sec,res:'',mod:null};T.fl.push(fl);G.hits=G.hits||{};G.hits[h.src]=(G.hits[h.src]||0)+1;G.run.hit[h.src]=(G.run.hit[h.src]||0)+1;if(h.src==='mine')G.run.mine++;if(T.fl.length>4)T.fl.shift();
 G.shake=Math.max(G.shake,h.kind==='blast'?9:6);
 if(h.src==='drone'&&u.net>0&&Math.random()<[0,.35,.6,.8][u.net]){fl.res='net';fxTxt(T.x,T.y-30,'СІТКА!','#6df',1);SFX.ric();say(cmdr(),'Дрон повис на сітці!','g','net');return;}
 let pen=h.pen*(1+.06*G.plus),era=false,cage=false;const heat=h.kind==='heat';
 if(heat&&(sec==='s'||sec==='r')&&u.side>0&&Math.random()<.25+.2*u.side){pen*=.4;cage=true;}
 if((sec==='f'||sec==='s')&&T.era[sec]>0&&h.kind!=='blast'){T.era[sec]--;pen*=heat?(h.tandem?.55:.25):.75;era=true;SFX.era();fxExp(T.x+rnd(-14,14),T.y+rnd(-14,14),16,'#ff9030');}
 const eff=S.arm[sec],ratio=pen/eff;
 if(ratio<.85){
  fl.res=era?'era':'bounce';T.wear[sec]=Math.max(.6,T.wear[sec]-.015);
  fxTxt(T.x,T.y-30,era?'ДЗ СПРАЦЮВАЛО':'РИКОШЕТ','#ffd060',1);SFX.ric();
  say(cmdr(),era?`ДЗ прийняло удар (${SEC_UA[sec]}).`:`Рикошет! Влучили в ${SEC_UA[sec]}.`,'g','bounce');
  return;
 }
 fl.res='pen';fxTxt(T.x,T.y-30,'ПРОБИТТЯ!','#ff6040',1.2);SFX.hit();
 if(cage)say('Система','Решітка частково зірвала струмінь.','y');
 const frac=ratio<1.1?.35:1;
 const dmg=h.dmg*frac*(h.falloff||1);
 say(cmdr(),`Пробито ${SEC_UA[sec]}! (${h.src==='atgm'?'ПТРК':h.src==='rpg'?'РПГ':h.src==='heli'?'вертоліт':h.src==='drone'?'дрон':h.src==='ap'?'танк':h.src==='mine'?'міна':'снаряд'})`,'w');
 internalDamage(sec,dmg,fl);
}
function internalDamage(sec,dmg,fl){
 const T=G.T,tab=TARGETS[sec],keys=[];let sum=0;
 for(const k in tab){
  if(k==='auto'){if(!T.mod.auto)continue;}
  else if(ROLE_UA[k]){if(!alive(k))continue;}
  keys.push(k);sum+=tab[k];
 }
 if(!keys.length)keys.push('engine'),sum=1;
 let r=Math.random()*sum,k=keys[0];for(const kk of keys){r-=tab[kk]||1;if(r<=0){k=kk;break;}}
 applyDamage(k,dmg,fl);
 const others=T.crew.filter(c=>c.alive);
 if(others.length&&Math.random()<.6)crewHurt(pick(others),dmg*.2,fl,true);
 checkLose();
}
function crewHurt(c,d,fl,quiet){
 c.hp-=d;c.fl=.8;if(fl&&!fl.mod)fl.mod=c.role;
 if(c.hp<=0&&c.alive){c.hp=0;c.alive=false;G.run.crew++;say('Екіпаж',`${ROLE_UA[c.role]} «${c.cs}» — виведений з ладу!`,'w');}
 else if(!quiet&&c.hp<50)say('Екіпаж',`${ROLE_UA[c.role]} «${c.cs}» поранений.`,'y','hurt'+c.role);
}
function applyDamage(k,dmg,fl){
 const T=G.T;
 if(ROLE_UA[k]){crewHurt(crewOf(k),dmg,fl);return;}
 const m=T.mod[k];m.hp=Math.max(0,m.hp-dmg*1.15);m.fl=.8;fl.mod=k;
 say('Система',`Пошкоджено: ${MOD_UA[k]} (${Math.round(m.hp)}%).`,'y','mod'+k);
 if(k==='fuel'||k==='engine'){if(Math.random()<(k==='fuel'?.7:.35)&&T.fire<=0){T.fire=G.up.fire?1.2:8;say(cmdr(),'ПОЖЕЖА!','w');banner('ПОЖЕЖА!','#ff7040');}}
 if(k==='ammo'){
  const K=TANKS[T.kind],tot=T.ammo[0]+T.ammo[1],cap=T.cap.ammo[0]+T.cap.ammo[1];
  const P=.03+.27*(tot/cap)+(K.loader?0:.06);
  if(tot>0&&Math.random()<P)detonate();
 }
}
function detonate(){
 const T=G.T,K=TANKS[T.kind];
 bigBoom(T.x,T.y,60);
 if(K.blowout||G.up.blowout){
  T.ammo=[0,0];T.mod.ammo.hp=0;for(const c of T.crew)if(c.alive)crewHurt(c,30,null,true);
  banner('ВИБИВНІ ПАНЕЛІ СПРАЦЮВАЛИ!','#7fe070');say('Система','БК здетонував, панелі вибило — екіпаж живий!','g');G.shake=18;checkLose();
 }else gameOver('Детонація боєкомплекту');
}
function checkLose(){if(G.state!=='play')return;if(G.T.crew.filter(c=>c.alive).length<=1)gameOver('Екіпаж виведено з ладу');}

/* ================= гравець ================= */
function shoot(S){
 const T=G.T;if(T.reload>0||T.mod.gun.hp<=0)return;
 const s=T.shell;
 if(T.ammo[s]<=0){if(T.ammo[1-s]>0){T.shell=1-s;}else if(G.t-(G.lastCall.nob||-9)>3){G.lastCall.nob=G.t;banner('БК ВИЧЕРПАНО!','#ff6040');}return;}
 T.ammo[s]--;T.reload=S.reload;G.shots++;
 const sc=G.scope?1.5:1,a=T.tur+(Math.random()+Math.random()-1)*S.spread*(G.scope?.5:2),co=Math.cos(a),si=Math.sin(a),mxp=T.x+Math.cos(T.tur)*44,myp=T.y+Math.sin(T.tur)*44;
 if(s===0)G.proj.push({k:'bps',own:1,x:mxp,y:myp,vx:co*950,vy:si*950,life:1.2,dmg:90*S.dmg*sc,r:4});
 else{const d=clamp(dist(G.aim.x,G.aim.y,T.x,T.y),150,950);G.proj.push({k:'he',own:1,x:mxp,y:myp,vx:co*700,vy:si*700,life:d/700,dmg:60*S.dmg*sc,r:4,splash:sk('gunner','he')?125:100});}
 fxExp(mxp,myp,14,'#ffe0a0');for(let i=0;i<4;i++)fxPuff(mxp,myp,co*40+rnd(-30,30),si*40+rnd(-30,30),rnd(5,9),.6,'#888');
 T.recoil=1;G.shake=Math.max(G.shake,2.5);SFX.shot();
 if(TANKS[T.kind].loader)addXP('loader',2);
}
function smoke(){
 const T=G.T;if(G.state!=='play'||T.smoke<=0||T.smokeCd>0)return;
 T.smoke--;T.smokeCd=1.2;G.smokes.push({x:T.x,y:T.y,r:20,age:0,life:7+2*G.up.smoke,max:100});
 for(let i=0;i<10;i++)fxPuff(T.x,T.y,rnd(-90,90),rnd(-90,90),rnd(14,26),1.2,'#ddd');
 SFX.kaz();say(cmdr(),'Димова завіса!','g');
}
function leadPoint(e,sp,f){f=f||G.T;const t=dist(f.x,f.y,e.x,e.y)/sp;return{x:e.x+(e.vx||0)*t,y:e.y+(e.vy||0)*t};}
function pickTarget(){
 const V=sight(),T=G.T;let best=null,bs=-1e9;
 for(const e of G.enemies){
  if(e.dead)continue;const d=dist(T.x,T.y,e.x,e.y);if(d>860*V||d<45)continue;
  let sc=0,shell=0;
  if(e.type==='boss'||e.type==='tank'){if(T.ammo[0]<=0)continue;sc=100;shell=0;}
  else if(e.type==='atgm'){sc=80+(e.state===1?40:0);shell=T.ammo[1]>3?1:0;}
  else if(e.type==='inf'){if(T.ammo[1]<=3)continue;sc=40;shell=1;for(const o of G.enemies)if(o!==e&&!o.dead&&o.type==='inf'&&dist(o.x,o.y,e.x,e.y)<90)sc+=10;}
  else if(e.type==='bunker'){sc=90;shell=T.ammo[1]>3?1:0;}
  else if(e.type==='moto'){if(T.ammo[1]<=3)continue;sc=48;shell=1;}
  else if(e.type==='depot'){sc=45;shell=T.ammo[1]>3?1:0;}
  else if(e.type==='truck'){if(T.ammo[1]<=3)continue;sc=50;shell=1;}
  else if(e.type==='train'){sc=e.sub==='loco'?62:92;shell=T.ammo[1]>3?1:0;}
  else if(e.type==='cp'){sc=70;shell=T.ammo[1]>3?1:0;}
  else if(e.type==='hog'){if(!(e.y<T.y&&Math.abs(e.x-T.x)<130&&d<430&&T.ammo[1]>3))continue;sc=25;shell=1;}
  else continue;
  if(T.ammo[shell]<=0)shell=1-shell;if(T.ammo[shell]<=0)continue;
  sc-=d*.05;
  if(sc>bs){bs=sc;best={e,shell,tol:clamp(Math.atan2(e.r*.8,d),.025,.12)};}
 }
 return best;
}
function updatePlayer(dt,S){
 const T=G.T,K=TANKS[T.kind];let thr=0,str=0;
 if(input.up)thr=1;else if(input.down)thr=-.5;if(input.left)str-=1;if(input.right)str+=1;
 if(input.joy){const j=input.joy,dx=j.x-j.ox,dy=j.y-j.oy,m=Math.min(1,Math.hypot(dx,dy)/50);if(m>.15){const da=angDiff(Math.atan2(dy,dx),T.hull);str=clamp(da*2.2,-1,1);thr=m*Math.max(0,1-Math.abs(da)/1.4);}}
 T.hull+=str*S.turn*dt;
 const target=thr*S.speed,acc=thr===0?260:170;T.v+=clamp(target-T.v,-acc*dt,acc*dt);
 T.x+=Math.cos(T.hull)*T.v*dt;T.y+=Math.sin(T.hull)*T.v*dt;G.dist+=Math.abs(T.v)*dt;
 if(Math.abs(T.v)>5){addXP('driver',Math.abs(T.v)*dt/90);
  if(Math.random()<dt*14){const bx=T.x-Math.cos(T.hull)*30,by=T.y-Math.sin(T.hull)*30;fxPuff(bx,by,rnd(-10,10),rnd(-10,10),rnd(6,11),.9,'#8a7d5a');}}
 const use=(Math.abs(T.v)>5?.7:.1)*K.fuelUse*(T.mod.fuel.hp<=0?4:1)*(sk('driver','econ')?.67:1)*Math.pow(.85,pk('fuel'));T.fuel=Math.max(0,T.fuel-use*dt);
 if(T.fuel<=0&&G.t-(G.lastCall.nofuel||-20)>12){G.lastCall.nofuel=G.t;banner('ПАЛИВО ВИЧЕРПАНО!','#ff6040');}
 T.x=clamp(T.x,-640,640);T.y=Math.min(T.y,G.hold?G.hold.y+230:-G.loc*LEN+150);if(G.post){const p=G.post,d=dist(T.x,T.y,p.x,p.y),m=p.def.r+24;if(d<m&&d>.1){T.x+=(T.x-p.x)/d*(m-d);T.y+=(T.y-p.y)/d*(m-d);T.v*=.6;}}
 if(!G.lineBroken)T.y=Math.max(T.y,G.lineEndY);if(G.train&&!G.train.done)T.y=Math.max(T.y,G.train.y+85);
 for(const e of G.enemies){if(e.dead)continue;if(e.type==='hog'||e.type==='tank'||e.type==='boss'||e.type==='bunker'||e.type==='cp'){const d=dist(T.x,T.y,e.x,e.y),m=e.r+22;if(d<m&&d>.1){const nx=(T.x-e.x)/d,ny=(T.y-e.y)/d;T.x+=nx*(m-d);T.y+=ny*(m-d);T.v*=.6;}}
  else if(e.type==='truck'&&Math.abs(T.v)>25&&dist(T.x,T.y,e.x,e.y)<e.r+22){killEnemy(e,'driver');G.shake=Math.max(G.shake,8);T.v*=.5;}
  else if(e.type==='depot'){const d=dist(T.x,T.y,e.x,e.y),m=e.r+20;if(d<m&&d>.1){T.x+=(T.x-e.x)/d*(m-d);T.y+=(T.y-e.y)/d*(m-d);T.v*=.6;}}
  else if((e.type==='inf'||e.type==='moto')&&Math.abs(T.v)>25&&dist(T.x,T.y,e.x,e.y)<e.r+20){killEnemy(e,'driver');addXP('driver',3);}}
 if(T.reload>0)T.reload-=dt;if(T.smokeCd>0)T.smokeCd-=dt;if(T.kazCd>0)T.kazCd-=dt;T.recoil=Math.max(0,T.recoil-dt*4);
 G.aim.x=(input.mx-MW/2)/cam.z+cam.x;G.aim.y=(input.my-MH/2)/cam.z+cam.y;
 const manual=input.fire;let auto=null;
 if(autoGun&&!manual&&!G.scope){
  G.atT-=dt;if(!G.at||G.at.e.dead||G.atT<=0){G.at=pickTarget();G.atT=.2;}
  if(G.at){auto=G.at;const p=leadPoint(auto.e,auto.shell===0?950:700);G.aim.x=p.x;G.aim.y=p.y;}
  else if(touchMode){G.aim.x=T.x+Math.cos(T.hull)*400;G.aim.y=T.y+Math.sin(T.hull)*400;}
 }else G.at=null;
 const want=Math.atan2(G.aim.y-T.y,G.aim.x-T.x),aerr=Math.abs(angDiff(want,T.tur));T.tur+=clamp(angDiff(want,T.tur),-S.tspd*dt,S.tspd*dt);
 if(manual){if(!G.scope||aerr<.03)shoot(S);}
 else if(auto&&aerr<auto.tol&&T.ammo[auto.shell]>0){T.shell=auto.shell;shoot(S);}
 // ремонт
 if(Math.abs(T.v)<8){T.stopT+=dt;if(T.stopT>1&&sk('loader','medic'))for(const c of T.crew)if(c.alive&&c.hp<100)c.hp=Math.min(100,c.hp+1.5*dt);const rp=G.up.repair+(sk('loader','fix')?1:0);if(rp&&T.stopT>1){let lo=null;for(const k in T.mod)if(T.mod[k].hp<100&&(!lo||T.mod[k].hp<T.mod[lo].hp))lo=k;if(lo)T.mod[lo].hp=Math.min(100,T.mod[lo].hp+2.2*rp*dt);}}else T.stopT=0;
 // РКС
 T.rwsCd-=dt;
 if(S.rws>0&&T.rwsCd<=0){
  let best=null,bd=1e9;
  for(const e of G.enemies){if(e.dead||(e.type!=='drone'&&e.type!=='inf'&&e.type!=='atgm'&&e.type!=='heli'&&e.type!=='moto'))continue;const d=dist(T.x,T.y,e.x,e.y);if(d>S.rws+(e.type==='heli'?90:0))continue;const sc=d-(e.type==='drone'?160:e.type==='heli'?60:0);if(sc<bd){bd=sc;best=e;}}
  if(best){T.rwsCd=.11;SFX.mg();fxLine(T.x+Math.cos(T.tur)*10,T.y+Math.sin(T.tur)*10,best.x+rnd(-8,8),best.y+rnd(-8,8),'#ffe890',.06);
   if(Math.random()<.55){damageEnemy(best,S.rwsDmg,{by:'commander'});}}
 }
 // рух камери
 const lx=Math.cos(T.tur)*60,ly=Math.sin(T.tur)*60-30;
 cam.x+=(T.x+lx-cam.x)*Math.min(1,dt*4);cam.y+=(T.y+ly-cam.y)*Math.min(1,dt*4);
}
function updateFire(dt){
 const T=G.T;if(T.fire>0){T.fire-=dt;T.mod.engine.hp=Math.max(0,T.mod.engine.hp-3.5*dt);T.mod.fuel.hp=Math.max(0,T.mod.fuel.hp-3.5*dt);
  const cs=T.crew.filter(c=>c.alive);if(cs.length&&Math.random()<dt*2)crewHurt(pick(cs),3,null,true);
  if(Math.random()<dt*10)fxPuff(T.x+rnd(-12,12),T.y+rnd(-12,12),rnd(-10,10),rnd(-30,-10),rnd(8,14),.8,'#333');
  if(T.fire<=0)say('Система','Пожежу загашено.','g');checkLose();}
 for(const k in T.mod)if(T.mod[k].fl>0)T.mod[k].fl-=dt;for(const c of T.crew)if(c.fl>0)c.fl-=dt;
 for(const f of T.fl)f.age+=dt;
}

/* ================= вороги: ШІ ================= */
function pickFriend(e){const T=G.T;let best=T,bd=dist(e.x,e.y,T.x,T.y)*.85;for(const a of G.allies){if(a.dead)continue;const d=dist(e.x,e.y,a.x,a.y);if(d<bd){bd=d;best=a;}}if(G.post&&!G.post.dead&&dist(e.x,e.y,G.post.x,G.post.y)*(e.type==='drone'||e.id%3===0?.6:1.05)<bd)best=G.post;const O=G.sos;if(O&&O.on&&!O.dead&&!O.saved&&e.sos)best=O;return best;}
function updateEnemies(dt,S){
 const V=sight(),T=G.T,smT=inSmoke(T.x,T.y);
 for(const e of G.enemies){
  if(e.dead)continue;e.t+=dt;if(e.fl>0)e.fl-=dt;const ox0=e.x,oy0=e.y;
  if(e.sleep){if(dist(e.x,e.y,T.x,T.y)<720)e.sleep=false;else continue;}
  const tg=e.type==='atgm'?T:pickFriend(e),sm=!!tg.isP&&smT,tv=tg.v||0,th=tg.hull||0;
  const dx=tg.x-e.x,dy=tg.y-e.y,d=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx);
  switch(e.type){
   case'inf':{
    if(!e.hold&&d>470){e.x+=dx/d*36*dt;e.y+=dy/d*36*dt;}
    e.tur=ang;e.cd-=dt;
    if(d<(e.hold?400:540)*V&&e.cd<=0&&!sm){e.cd=e.hold?rnd(4.5,7):rnd(3.2,5);const lead=d/330,tx=tg.x+Math.cos(th)*tv*lead*.7,ty=tg.y+Math.sin(th)*tv*lead*.7,a=Math.atan2(ty-e.y,tx-e.x)+rnd(-.07,.07);
     G.proj.push({k:'rpg',own:0,x:e.x,y:e.y,vx:Math.cos(a)*330,vy:Math.sin(a)*330,life:2.2,dmg:55,pen:520,kind:'heat',r:5,src:'rpg'});fxPuff(e.x,e.y,Math.cos(a)*30,Math.sin(a)*30,7,.6,'#aaa');say(cmdr(),'РПГ! Пускають гранату!','y','rpg');}
    break;}
   case'drone':{
    e.ph+=dt*9;const sp=200+(e.id%5)*10,wob=Math.sin(e.ph)*40;
    e.x+=(dx/d*sp+(-dy/d)*wob)*dt;e.y+=(dy/d*sp+(dx/d)*wob)*dt;e.tur=ang;
    if(S.rebR&&dist(e.x,e.y,T.x,T.y)<S.rebR&&Math.random()<dt*(.5+.5*G.up.reb)*2){e.dead=true;fxRing(e.x,e.y,22,'#6df',.4);fxTxt(e.x,e.y-12,'зв’язок втрачено','#6df',.9);G.kills++;G.run.kill.drone=(G.run.kill.drone||0)+1;SFX.ric();addXP('commander',2);break;}
    if(d<22){e.dead=true;fxExp(e.x,e.y,26,'#ff9040');SFX.boom();
     if(tg.isP){const top=Math.random()<.5;hitPlayer({src:'drone',kind:'heat',dmg:38,pen:380,fx:e.x,fy:e.y,sector:top?'t':undefined});}
     else hurtAlly(tg,38,'drone');}
    break;}
   case'atgm':{
    e.tur=ang;
    if(e.state===0){ if(d<720*V&&d>200&&!smT){e.state=1;e.lock=sk('commander','calm')?2.9:2.1;SFX.warn();say(cmdr(),'ЗАХОПЛЕННЯ ЦІЛІ! Дим!','w','lock');} }
    else if(e.state===1){
     if(smT||d>760){e.state=0;e.cd=2;fxTxt(e.x,e.y-20,'наведення втрачено','#9f9',1);say('Система','Наведення ПТРК зірвано.','g','unlock');}
     else{e.lock-=dt;if(Math.floor(e.lock*4)%2===0&&Math.random()<.2)SFX.warn();
      if(e.lock<=0){G.proj.push({k:'atgm',own:0,x:e.x,y:e.y,vx:Math.cos(ang)*340,vy:Math.sin(ang)*340,life:5.5,dmg:100,pen:900,kind:'heat',tandem:true,homing:true,turn:1.5,r:6,src:'atgm',ang});e.state=2;e.cd=6.5;SFX.shot();}}
    }else{e.cd-=dt;if(e.cd<=0)e.state=0;}
    break;}
   case'heli':{ // кружляє навколо танка, пускає залп і відходить на нове коло
    const out=e.t>32,R=e.cd<1.4?300:400;if(!out)e.ph=-Math.PI/2+Math.sin(e.t*.5*e.dir+e.p0)*1.15;
    const gx=out?e.x+(e.x>T.x?900:-900):T.x+Math.cos(e.ph)*R,gy=out?T.y-900:T.y+Math.sin(e.ph)*R*.9;
    const ax=gx-e.x,ay=gy-e.y,al=Math.hypot(ax,ay)||1,sp=Math.min(210,al*1.6);e.hvx=(e.hvx||0)+(ax/al*sp-(e.hvx||0))*Math.min(1,dt*1.6);e.hvy=(e.hvy||0)+(ay/al*sp-(e.hvy||0))*Math.min(1,dt*1.6);
    e.x+=e.hvx*dt;e.y+=e.hvy*dt;const look=out?Math.atan2(ay,ax):Math.atan2(T.y-e.y,T.x-e.x);e.hull+=clamp(angDiff(look,e.hull),-1.8*dt,1.8*dt);e.tur=e.hull;
    if(out){if(dist(e.x,e.y,T.x,T.y)>1000){e.dead=true;G.heliT=rnd(30,42);}break;}
    e.cd-=dt;const hd=dist(e.x,e.y,T.x,T.y);
    if(e.cd<=1.1&&!e.aimed){e.aimed=1;say(cmdr(),'Вертоліт заходить на удар! Їдь убік!','w','heliaim');SFX.warn();}
    if(e.cd<=0&&!e.salvo&&hd<620&&!smT){e.salvo=6;e.sc=0;}else if(e.cd<=-3){e.cd=rnd(5,6.5);e.aimed=0;}
    if(e.salvo>0&&(e.sc-=dt)<=0){e.sc=.15;e.salvo--;const ld=dist(e.x,e.y,T.x,T.y)/420,a=Math.atan2(T.y+Math.sin(T.hull)*T.v*ld*.75-e.y,T.x+Math.cos(T.hull)*T.v*ld*.75-e.x)+rnd(-.13,.13),sd=e.salvo%2?14:-14;
     G.proj.push({k:'rpg',air:1,own:0,x:e.x-Math.sin(a)*sd,y:e.y+Math.cos(a)*sd,vx:Math.cos(a)*420,vy:Math.sin(a)*420,life:1.9,dmg:32,pen:430,kind:'heat',r:5,src:'heli'});SFX.shot();
     if(!e.salvo){e.cd=rnd(5,6.5);e.aimed=0;}}
    break;}
   case'truck':{ // тікає дорогою до своїх
    const nx=roadX(e.y-90)+e.off,a=Math.atan2(-90,nx-e.x);e.hull+=clamp(angDiff(a,e.hull),-1.6*dt,1.6*dt);e.tur=e.hull;const sp=d<520?92:62;
    if(e.y>-(G.loc+1)*LEN+760){e.x+=Math.cos(e.hull)*sp*dt;e.y+=Math.sin(e.hull)*sp*dt;}
    if(Math.random()<dt*9)fxPuff(e.x-Math.cos(e.hull)*26,e.y-Math.sin(e.hull)*26,rnd(-8,8),rnd(-8,8),rnd(6,10),.9,'#8a7d5a');
    break;}
   case'depot':break;
   case'moto':{ // налітає збоку, стріляє з РПГ і відскакує на друге коло
    e.cd-=dt;const s=e.id%2?1:-1,aw=e.run>0;if(aw)e.run-=dt;const gx=aw?tg.x+s*560:tg.x+s*(150+e.id%3*40),gy=aw?tg.y-430:tg.y-120,a=Math.atan2(gy-e.y,gx-e.x)+Math.sin(e.t*2.6+e.id)*.35;
    e.hull+=clamp(angDiff(a,e.hull),-2.8*dt,2.8*dt);e.x=clamp(e.x+Math.cos(e.hull)*165*dt,-640,640);e.y+=Math.sin(e.hull)*165*dt;e.tur=ang;
    if(!aw&&d<330*V&&e.cd<=0&&!sm){e.cd=5;e.run=3.4;const q=ang+rnd(-.06,.06);G.proj.push({k:'rpg',own:0,x:e.x,y:e.y,vx:Math.cos(q)*330,vy:Math.sin(q)*330,life:1.5,dmg:36,pen:430,kind:'heat',r:5,src:'rpg'});}
    if(Math.random()<dt*7)fxPuff(e.x-Math.cos(e.hull)*12,e.y-Math.sin(e.hull)*12,rnd(-6,6),rnd(-6,6),rnd(4,8),.7,'#8a7d5a');
    break;}
   case'train':{ // рух веде trainTick; гармати й ракетний вагон б'ють самі
    e.tur+=clamp(angDiff(ang,e.tur),-1.4*dt,1.4*dt);e.cd-=dt;if(e.sub==='gun'){
     if(d<700*V&&e.cd<=0&&!sm&&Math.abs(angDiff(ang,e.tur))<.1){e.cd=G.loc===2?rnd(5.5,7.5):rnd(4.2,5.8);const t2=d/720,a=Math.atan2(dy+Math.sin(th)*tv*t2,dx+Math.cos(th)*tv*t2)+rnd(-.06,.06);
      G.proj.push({k:'ap',own:0,x:e.x+Math.cos(a)*36,y:e.y+Math.sin(a)*36,vx:Math.cos(a)*720,vy:Math.sin(a)*720,life:1.4,dmg:52,pen:400,kind:'kin',r:5,src:'ap'});fxExp(e.x+Math.cos(a)*36,e.y+Math.sin(a)*36,14,'#ffe0a0');SFX.shot();}}
    else if(e.sub==='rkt'&&e.cd<=0&&d<900){e.cd=rnd(8,10);for(let i=0;i<3;i++)G.arty.push({x:clamp(T.x+rnd(-120,120),-620,620),y:T.y+rnd(-60,130),t:2+i*.35,r:80});SFX.kaz();banner('РАКЕТИ З ПОЇЗДА!','#ff6040');say(cmdr(),'Ракетний вагон відстрілявся! Геть із червоних кіл!','w','rkt');}
    break;}
   case'bunker':{
    e.tur=ang;e.cd-=dt;
    if(d<560*V&&e.cd<=0&&!sm){e.cd=rnd(4,5.5)*ease('dot',1);const t2=d/780,a=Math.atan2(dy+Math.sin(th)*tv*t2,dx+Math.cos(th)*tv*t2)+rnd(-.05,.05);
     G.proj.push({k:'ap',own:0,x:e.x+Math.cos(a)*34,y:e.y+Math.sin(a)*34,vx:Math.cos(a)*780,vy:Math.sin(a)*780,life:1.4,dmg:55,pen:380,kind:'kin',r:5,src:'ap'});
     fxExp(e.x+Math.cos(a)*34,e.y+Math.sin(a)*34,12,'#ffe0a0');SFX.shot();say(cmdr(),'ДОТ б’є прямою наводкою!','y','dot');}
    break;}
   case'cp':{
    e.cd-=dt;
    if(e.cd<=0&&d<900){e.cd=rnd(14,18);for(let i=0;i<2;i++)G.arty.push({x:clamp(tg.x+rnd(-110,110),-620,620),y:tg.y+rnd(-110,110),t:1.8+i*.4,r:85});say(cmdr(),'КП викликає артилерію!','w','cparty');SFX.warn();}
    break;}
   case'tank':case'boss':{
    const boss=e.type==='boss';
    e.hull+=clamp(angDiff(ang,e.hull),-.8*dt,.8*dt);
    const spd=boss?(e.phase===3?66:42):55;
    if(d>400){e.x+=Math.cos(e.hull)*spd*dt;e.y+=Math.sin(e.hull)*spd*dt;}else if(d<250){e.x-=Math.cos(e.hull)*spd*.8*dt;e.y-=Math.sin(e.hull)*spd*.8*dt;}
    else{const sa=e.hull+Math.PI/2*(Math.sin(e.id)>0?1:-1);e.x+=Math.cos(sa)*spd*.5*dt;e.y+=Math.sin(sa)*spd*.5*dt;}
    e.x=clamp(e.x,-620,620);
    e.tur+=clamp(angDiff(ang,e.tur),-1.5*dt,1.5*dt);e.cd-=dt;
    if(boss){const ph=e.hp<e.mhp*.34?3:e.hp<e.mhp*.67?2:1;if(ph>(e.phase||1)){e.phase=ph;G.smokes.push({x:e.x,y:e.y,r:95,age:0,life:3.5});SFX.horn();
      if(ph===2){banner('«АРМАТА» СТАВИТЬ ДИМ!','#ff6040');say(cmdr(),'Дим і ракети, вона розізлилась. Не стій на місці!','w');const n=G.hold?(G.hold.w>=10?1:0):1+(G.plus>0?1:0);for(let i=0;i<n;i++)spawnEnemy('tank',clamp(e.x+(i?190:-190),-600,600),e.y-rnd(60,130),G.hold?{w:1}:{line:true});}
      else{banner('«АРМАТА» ЛЮТУЄ!','#ff3b1f');say(cmdr(),'Башта димить, добиваємо! Бий у борт!','w');e.sum=1;}}
     if(e.phase>=2&&(e.art=(e.art??4)-dt)<=0){e.art=e.phase===3?9:12;for(let i=0;i<(G.hold&&G.hold.w<10?1:2);i++)G.arty.push({x:clamp(T.x+rnd(-120,120),-620,620),y:T.y+rnd(-120,120),t:1.9+i*.35,r:80});say(cmdr(),'Ракети! Геть із кіл!','w','bossart');SFX.warn();}
     e.sum-=dt;if(e.sum<=0&&G.enemies.length<30){e.sum=11;for(let i=0;i<3;i++)spawnEnemy('drone',e.x+rnd(-30,30),e.y+rnd(-30,30));say(cmdr(),'«Армата» випустила дрони!','w');}}
    if(d<700*V&&e.cd<=0&&!sm&&Math.abs(angDiff(ang,e.tur))<.07){
     e.cd=boss?rnd(2.9,3.8)*(e.phase===3?.88:1):rnd(3.8,5);const t2=d/780,tx=tg.x+Math.cos(th)*tv*t2,ty=tg.y+Math.sin(th)*tv*t2,a=Math.atan2(ty-e.y,tx-e.x)+rnd(-.05,.05);
     G.proj.push({k:'ap',own:0,x:e.x+Math.cos(a)*40,y:e.y+Math.sin(a)*40,vx:Math.cos(a)*780,vy:Math.sin(a)*780,life:1.4,dmg:boss?95:80,pen:boss?740:480,kind:'kin',r:5,src:'ap'});
     fxExp(e.x+Math.cos(a)*40,e.y+Math.sin(a)*40,14,'#ffe0a0');SFX.shot();say(cmdr(),'Танк стріляє!','y','tankfire');
    }
    break;}
  }
  e.vx=(e.x-ox0)/Math.max(dt,.001);e.vy=(e.y-oy0)/Math.max(dt,.001);
 }
 G.enemies=G.enemies.filter(e=>!e.dead&&!(e.y>T.y+1200)&&!(!e.line&&e.type!=='boss'&&e.y<T.y-1700));
}

/* ================= снаряди ================= */
function updateProj(dt,S){
 const T=G.T;
 for(const p of G.proj){
  if(p.dead)continue;
  if(p.homing&&!p.blind){const tg=p.own?(p.tgt&&!p.tgt.dead?p.tgt:null):T;if(tg){const want=Math.atan2(tg.y-p.y,tg.x-p.x),cur=Math.atan2(p.vy,p.vx),na=cur+clamp(angDiff(want,cur),-p.turn*dt,p.turn*dt),sp=Math.hypot(p.vx,p.vy);p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp;}}
  const steps=Math.max(1,Math.ceil(Math.hypot(p.vx,p.vy)*dt/12)),sdt=dt/steps;
  for(let s=0;s<steps&&!p.dead;s++){
   p.x+=p.vx*sdt;p.y+=p.vy*sdt;
   if(p.own){
    for(const e of G.enemies){if(e.dead)continue;if(dist(p.x,p.y,e.x,e.y)<e.r+p.r){
      if(p.k==='he')explodeHE(p.x,p.y,p.splash,p.dmg,p.by||'gunner');else damageEnemy(e,p.dmg,{dir:Math.atan2(p.vy,p.vx),by:p.by||'gunner'});
      p.dead=true;break;}}
   }else if(dist(p.x,p.y,T.x,T.y)<22){
    p.dead=true;hitPlayer({src:p.src,kind:p.kind,dmg:p.dmg,pen:p.pen,tandem:p.tandem,fx:p.x-p.vx*.1,fy:p.y-p.vy*.1});
   }else{for(const a of friends()){if(!a.dead&&dist(p.x,p.y,a.x,a.y)<a.def.r+3){p.dead=true;fxExp(p.x,p.y,16,'#ffb050');SFX.hit();hurtAlly(a,p.dmg,p.src);break;}}}
  }
  if(p.dead)continue;
  p.life-=dt;
  if(p.k==='bps'&&Math.random()<.5)fxLine(p.x,p.y,p.x-p.vx*.02,p.y-p.vy*.02,'#ffe8a0',.08,2);
  if(p.k==='atgm'||p.k==='rpg'||p.k==='amis')if(Math.random()<dt*40)fxPuff(p.x,p.y,rnd(-8,8),rnd(-8,8),4,.5,'#bbb');
  if(!p.own){
   if((p.k==='atgm'||p.k==='rpg')){
    if(p.k==='atgm'&&!p.blind)for(const s of G.smokes){if(s.age<s.life&&dist(p.x,p.y,s.x,s.y)<s.r*.9&&Math.random()<.6){p.blind=true;fxTxt(p.x,p.y-10,'втратила ціль','#9f9',.9);}}
    if(G.up.kaz>0&&T.kazCd<=0&&dist(p.x,p.y,T.x,T.y)<150+25*G.up.kaz){
     p.dead=true;T.kazCd=[0,6.5,4.5,3][G.up.kaz]*(1-.03*cb('commander'));fxRing(p.x,p.y,40,'#7fe8ff',.5);fxExp(p.x,p.y,24,'#9ff');SFX.kaz();banner('КАЗ ПЕРЕХОПИВ!','#7fe8ff');say(cmdr(),'КАЗ перехопив ціль!','g');addXP('commander',3);continue;}
   }
  }
  if(p.life<=0){p.dead=true;if(p.k==='he')explodeHE(p.x,p.y,p.splash,p.dmg,'gunner');else if(p.k==='atgm'||p.k==='rpg')fxExp(p.x,p.y,16,'#aaa');}
 }
 G.proj=G.proj.filter(p=>!p.dead);
}
function updateMines(dt){
 const T=G.T;
 for(const m of G.mines){
  if(m.dead)continue;const d=dist(T.x,T.y,m.x,m.y);
  if(d<250&&!G.minesSeen){G.minesSeen=true;say(cmdr(),'Мінне поле попереду! Обходь!','w');banner('МІНИ!','#ffa040');}
  if(d<20){m.dead=true;bigBoom(m.x,m.y,36);decal(m.x,m.y,14,'crater');hitPlayer({src:'mine',kind:'blast',dmg:sk('driver','mine')?35:70,pen:700,fx:m.x,fy:m.y,sector:'b'});}
 }
 G.mines=G.mines.filter(m=>!m.dead&&m.y<T.y+900);
}
function updateArty(dt){
 const T=G.T;
 for(const a of G.arty){a.t-=dt;if(a.t<=0&&!a.dead){a.dead=true;bigBoom(a.x,a.y,a.r*.7);decal(a.x,a.y,a.r*.45,'crater');
  const d=dist(T.x,T.y,a.x,a.y);if(d<a.r+16)hitPlayer({src:'arty',kind:'blast',dmg:60,pen:650,sector:'t',falloff:1-.5*clamp(d/(a.r+16),0,1),fx:a.x,fy:a.y});
  else if(d<a.r*2)G.shake=Math.max(G.shake,5);
  for(const al of friends()){if(al.dead)continue;const dd=dist(al.x,al.y,a.x,a.y);if(dd<a.r+al.def.r)hurtAlly(al,60*(1-.5*clamp(dd/(a.r+al.def.r),0,1)),'arty');}}}
 G.arty=G.arty.filter(a=>!a.dead);
}
function updateCrates(dt){
 const T=G.T;
 G.resT=(G.resT||0)-dt;
 if(G.resT<=0){G.resT=20;if(T.ammo[0]+T.ammo[1]<=3&&!G.crates.some(c=>c.kind==='ammo')){G.crates.push({x:T.x+Math.cos(T.hull+Math.PI)*170,y:T.y+Math.sin(T.hull+Math.PI)*170,kind:'ammo',t:0});say('Тил','Підвіз БК: ящик позаду колони!','g');}}
 for(const c of G.crates){c.t+=dt;if(dist(T.x,T.y,c.x,c.y)<34){c.dead=true;
  if(c.kind==='ammo'){T.ammo[0]=Math.min(T.cap.ammo[0],T.ammo[0]+5);T.ammo[1]=Math.min(T.cap.ammo[1],T.ammo[1]+5);say('Тил','Підібрано боєприпаси (+5 / +5).','g');}
  else if(c.kind==='fuel'){T.fuel=Math.min(T.cap.fuel,T.fuel+30);say('Тил','Підібрано паливо (+30).','g');}
  else{let lo=null;for(const k in T.mod)if(!lo||T.mod[k].hp<T.mod[lo].hp)lo=k;T.mod[lo].hp=Math.min(100,T.mod[lo].hp+45);for(const cr of T.crew)if(cr.alive)cr.hp=Math.min(100,cr.hp+30);say('Тил','Ремкомплект і аптечка використані.','g');}
  SFX.kaz();}}
 G.crates=G.crates.filter(c=>!c.dead&&c.t<90);
}
function updateSmokes(dt){for(const s of G.smokes){s.age+=dt;s.r=Math.min(s.max,s.r+dt*110);}G.smokes=G.smokes.filter(s=>s.age<s.life+.1);}
function updateFx(dt){for(const f of G.fx){f.age+=dt;if(f.t==='puff'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.96;f.vy*=.96;}else if(f.t==='txt')f.y-=dt*22;}G.fx=G.fx.filter(f=>f.age<f.life);if(G.fx.length>400)G.fx.splice(0,G.fx.length-400);}

/* ================= лінії оборони ================= */
function buildLine(L){
 G.lineBuilt=true;const gate=-(L+1)*LEN,objs=G.lineObjs;
 objs.push({k:'wire',y:G.lineEndY});
 const nm=10+2*L;for(let i=0;i<nm;i++)G.mines.push({x:rnd(-580,580),y:gate+rnd(590,660)});
 const nh=16,g1=rint(2,nh-4),g2=rint(2,nh-4);
 for(let i=0;i<nh;i++){if(i===g1||i===g1+1||(L>=3&&i===g2))continue;spawnEnemy('hog',-600+i*(1200/nh)+20,gate+560+rnd(-6,6),{line:true});}
 const nt=2+Math.floor(L/2);
 for(let r=0;r<2;r++)for(let i=0;i<nt;i++){const tx=-520+(i+.5)*(1040/nt)+rnd(-30,30),ty=gate+(r?390:470)+rnd(-10,10);objs.push({k:'trench',x:tx,y:ty,w:130,h:16});const n=L>=3?rint(2,3):2;for(let q=0;q<n;q++)spawnEnemy('inf',tx+rnd(-55,55),ty+rnd(-4,4),{line:true,hold:true});}
 const nb=Math.min(5,2+Math.floor(L/2));for(let i=0;i<nb;i++)spawnEnemy('bunker',-440+(i+.5)*(880/nb)+rnd(-30,30),gate+rnd(250,340),{line:true,obj:true});
 const na=1+Math.floor(L/2.5);for(let i=0;i<na;i++)spawnEnemy('atgm',rnd(-400,400),gate+rnd(260,300),{line:true,obj:true});
 spawnEnemy('cp',roadX(gate+170)+rnd(-120,120),gate+170,{line:true,obj:true});
 const nr=L>=2?1+Math.floor((L-1)/2):0;for(let i=0;i<nr;i++)spawnEnemy('tank',rnd(-350,350),gate+rnd(190,250),{line:true,sleep:true});
 if(L===NLOC-1)spawnEnemy('boss',0,gate+210,{line:true,obj:true,sleep:true});
 G.objTotal=G.enemies.filter(e=>e.obj).length;G.objLeft=G.objTotal;
 banner('ЛІНІЯ ОБОРОНИ!','#ff9a3c');say(cmdr(),'Попереду лінія оборони: ДОТи, ПТРК, КП, окопи й мінні поля.','w');
}

/* ================= колона й засоби ураження ================= */
function hurtAlly(a,dmg,src){
 if(a.dead)return;const d=dmg*a.def.arm;a.hp-=d;a.fl=.2;
 if(a.isSos){if(a.hp<=0){a.dead=true;bigBoom(a.x,a.y,42);decal(a.x,a.y,26,'wreck');for(const e of G.enemies)e.sos=0;say('Колона','Не встигли. Екіпаж БМП відійшов до своїх.','y');}return;}
 if(a.isPost){if(a.hp<=0){a.dead=true;bigBoom(a.x,a.y,90);gameOver('Блокпост знищено');}else if(a.hp<a.mhp*.5)say(cmdr(),'Блокпост довго не протримається! Відтягни вогонь на себе!','w','post');return;}
 if(a.hp<=0){a.dead=true;G.run.lost++;bigBoom(a.x,a.y,42);decal(a.x,a.y,26,'wreck');say('Колона',`Втрачено: ${a.def.n}!`,'w');banner('ВТРАТА: '+a.def.short,'#ff6040');}
}
function addAlly(type){
 if(G.allies.length>=MAXA)return false;
 const def=ALLY[type],T=G.T;let sd=0;for(const a of G.allies)sd+=a.side;
 G.allies.push({id:++uid,type,def,x:T.x,y:T.y+60,hull:T.hull,tur:T.hull,hp:def.hp,mhp:def.hp,cd:rnd(0,1),mcd:3,side:sd>0?-1:1,v:0,fl:0,dead:false});
 return true;
}
function formUp(){
 const T=G.T;G.fh=T.hull;G.allies=G.allies.filter(a=>!a.dead);
 for(const a of G.allies){a.mhp=a.def.hp*(1+.15*pk('ally'));a.hp=a.mhp;const o=a.def.off;a.x=T.x+Math.cos(G.fh)*o[0]-Math.sin(G.fh)*o[1]*a.side;a.y=T.y+Math.sin(G.fh)*o[0]+Math.cos(G.fh)*o[1]*a.side;a.hull=G.fh;a.tur=G.fh;a.v=0;}
}
function nearestE(a,types,maxR,minR){let best=null,bd=1e9;for(const e of G.enemies){if(e.dead||!types.includes(e.type))continue;const d=dist(a.x,a.y,e.x,e.y);if(d>maxR||d<(minR||0))continue;if(d<bd){bd=d;best=e;}}return best;}
function aimAt(a,p,dt,spd){const w=Math.atan2(p.y-a.y,p.x-a.x);a.tur+=clamp(angDiff(w,a.tur),-spd*dt,spd*dt);return Math.abs(angDiff(w,a.tur));}
function updateAllies(dt,S){
 const T=G.T;
 if(Math.abs(T.v)>20)G.fh+=clamp(angDiff(T.hull,G.fh),-1.3*dt,1.3*dt);
 for(const a of G.allies){
  if(a.dead)continue;a.cd-=dt;a.mcd-=dt;if(a.fl>0)a.fl-=dt;
  const o=a.def.off,fx=o[0],fy=o[1]*a.side,tx=T.x+Math.cos(G.fh)*fx-Math.sin(G.fh)*fy,ty=T.y+Math.sin(G.fh)*fx+Math.cos(G.fh)*fy;
  const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy);
  if(d>8){const sp=d>420?280:Math.min(a.def.speed*1.3,d*3);a.hull+=clamp(angDiff(Math.atan2(dy,dx),a.hull),-2.2*dt,2.2*dt);a.x+=dx/d*sp*dt;a.y+=dy/d*sp*dt;a.v=sp*.9;}
  else{a.v=0;a.hull+=clamp(angDiff(G.fh,a.hull),-1.5*dt,1.5*dt);}
  a.x=clamp(a.x,-640,640);if(!G.lineBroken)a.y=Math.max(a.y,G.lineEndY);if(G.train&&!G.train.done)a.y=Math.max(a.y,G.train.y+70);
  switch(a.type){
   case'tank':{
    let tg=nearestE(a,['tank','boss'],820),shell='ap';
    if(!tg){tg=nearestE(a,['atgm','bunker','cp','train','truck','depot','inf'],820);shell='he';}
    if(tg){const sp=shell==='ap'?950:700,p=leadPoint(tg,sp,a),err=aimAt(a,p,dt,1.8);
     if(a.cd<=0&&err<.06){a.cd=shell==='ap'?3.4:3;const co=Math.cos(a.tur),si=Math.sin(a.tur),mx2=a.x+co*40,my2=a.y+si*40,dd=dist(a.x,a.y,p.x,p.y);
      G.proj.push({k:shell==='ap'?'bps':'he',own:1,by:'ally',x:mx2,y:my2,vx:co*sp,vy:si*sp,life:shell==='ap'?1.2:Math.max(.2,dd/sp),dmg:shell==='ap'?80:45,r:4,splash:85});fxExp(mx2,my2,12,'#ffe0a0');SFX.shot();}
    }else a.tur+=clamp(angDiff(a.hull,a.tur),-2*dt,2*dt);
    break;}
   case'ifv':{
    const tg=nearestE(a,['drone','inf','atgm','truck','heli'],520);
    if(tg){const err=aimAt(a,tg,dt,3);if(a.cd<=0&&err<.25){a.cd=.11;fxLine(a.x+Math.cos(a.tur)*16,a.y+Math.sin(a.tur)*16,tg.x+rnd(-6,6),tg.y+rnd(-6,6),'#ffe890',.06);SFX.mg();if(Math.random()<.55)damageEnemy(tg,3.2,{by:'ally'});}}
    const mt=nearestE(a,['tank','boss','bunker','cp','train'],800);
    if(mt&&a.mcd<=0){a.mcd=9;const an=Math.atan2(mt.y-a.y,mt.x-a.x);G.proj.push({k:'amis',own:1,by:'ally',x:a.x,y:a.y,vx:Math.cos(an)*430,vy:Math.sin(an)*430,life:3.2,dmg:115,r:6,homing:true,turn:2.6,tgt:mt});SFX.shot();fxPuff(a.x,a.y,0,0,8,.6,'#bbb');}
    if(!tg&&!mt)a.tur+=clamp(angDiff(a.hull,a.tur),-2*dt,2*dt);
    break;}
   case'aa':{
    const tg=nearestE(a,['heli'],650)||nearestE(a,['drone'],650)||nearestE(a,['inf','truck'],380);
    if(tg){const err=aimAt(a,tg,dt,4);if(a.cd<=0&&err<.3){a.cd=.07;fxLine(a.x+Math.cos(a.tur)*14,a.y+Math.sin(a.tur)*14,tg.x+rnd(-5,5),tg.y+rnd(-5,5),'#9fd8ff',.06);SFX.mg();if(Math.random()<.75)damageEnemy(tg,tg.type==='drone'?5:tg.type==='heli'?2.2:1.5,{by:'ally'});}}
    else a.tur+=clamp(angDiff(a.hull,a.tur),-2*dt,2*dt);
    break;}
   case'spg':{
    const tg=nearestE(a,['bunker','cp','atgm','tank','boss'],1300,320);
    if(tg){aimAt(a,tg,dt,1);if(a.cd<=0){a.cd=7;const lx=tg.x+(tg.vx||0)*1.8,ly=tg.y+(tg.vy||0)*1.8;G.fires.push({x:lx+rnd(-45,45),y:ly+rnd(-45,45),t:1.8,r:90,dmg:90});fxExp(a.x+Math.cos(a.tur)*40,a.y+Math.sin(a.tur)*40,16,'#ffe0a0');SFX.shot();say('САУ','Постріл по цілі!','g','spgfire');}}
    else a.tur+=clamp(angDiff(a.hull,a.tur),-1.5*dt,1.5*dt);
    break;}
   case'eng':{
    for(const m of G.mines){if(!m.dead&&dist(m.x,m.y,a.x,a.y)<120){m.dead=true;fxPuff(m.x,m.y,0,0,10,.6,'#996');fxTxt(m.x,m.y-8,'розміновано','#9f9',.8);}}
    for(const e of G.enemies){if(e.type==='hog'&&!e.dead&&dist(e.x,e.y,a.x,a.y)<56)damageEnemy(e,160*dt,{by:'ally'});}
    break;}
   case'rem':{
    if(dist(a.x,a.y,T.x,T.y)<160){let lo=null;for(const k in T.mod)if(T.mod[k].hp<100&&(!lo||T.mod[k].hp<T.mod[lo].hp))lo=k;if(lo)T.mod[lo].hp=Math.min(100,T.mod[lo].hp+3.5*dt);}
    for(const b of G.allies)if(b!==a&&!b.dead&&b.hp<b.mhp&&dist(a.x,a.y,b.x,b.y)<160)b.hp=Math.min(b.mhp,b.hp+5*dt);
    break;}
  }
 }
 G.allies=G.allies.filter(a=>!a.dead);
}
function updateFires(dt){
 for(const f of G.fires){f.t-=dt;if(f.t<=0&&!f.dead){f.dead=true;explodeHE(f.x,f.y,f.r,f.dmg,'ally');decal(f.x,f.y,f.r*.3,'crater');}}
 G.fires=G.fires.filter(f=>!f.dead);
}
function bestStrike(){
 const T=G.T;
 if(!touchMode&&!autoGun)return{x:G.aim.x,y:G.aim.y};
 let best=null,bs=-1e9;
 for(const e of G.enemies){
  if(e.dead||e.type==='drone'||e.type==='heli')continue;const d=dist(T.x,T.y,e.x,e.y);if(d>1350||d<260)continue;
  let sc=(e.obj?60:0)+(e.type==='tank'||e.type==='boss'?50:0)+(e.type==='bunker'||e.type==='train'?20:0);
  for(const o of G.enemies)if(o!==e&&!o.dead&&o.type!=='drone'&&dist(o.x,o.y,e.x,e.y)<140)sc+=15;
  sc-=d*.02;if(sc>bs){bs=sc;best=e;}
 }
 return best?{x:best.x,y:best.y}:null;
}
function launchMlrs(){
 if(G.state!=='play'||G.ab.mlrs<=0||G.mlrsCd>0)return;
 const aim=bestStrike();if(!aim){say('РСЗВ','Немає цілей у зоні ураження.','y','nomlrs');return;}
 G.ab.mlrs--;G.mlrsCd=1.5;
 for(let i=0;i<7;i++)G.fires.push({x:aim.x+rnd(-95,95),y:aim.y+rnd(-95,95),t:1.2+i*.22,r:80,dmg:75});
 banner('ЗАЛП РСЗВ!','#7fb8ff');say('РСЗВ','Залп пішов! Тримайтесь осторонь.','g');SFX.warn();
}
function launchFpv(){
 if(G.state!=='play'||G.ab.fpv<=0)return;const T=G.T,pr={tank:0,boss:0,atgm:1,bunker:2,cp:3};
 const tg=G.enemies.filter(e=>!e.dead&&pr[e.type]!==undefined&&dist(e.x,e.y,T.x,T.y)<1300).sort((a,b)=>pr[a.type]-pr[b.type]||dist(a.x,a.y,T.x,T.y)-dist(b.x,b.y,T.x,T.y));
 if(!tg.length){say('Дрони','Немає цілей для FPV.','y','nofpv');return;}
 G.ab.fpv--;for(let i=0;i<3;i++)G.drones.push({x:T.x+rnd(-20,20),y:T.y+rnd(-20,20),tgt:tg[i%tg.length],sp:270,t:0,ang:-Math.PI/2,dead:false});
 banner('СВОЇ FPV У ПОВІТРІ','#7fd0ff');say('Дрони','Три FPV пішли на цілі.','g');SFX.warn();
}
function updateDrones(dt){
 for(const d of G.drones){
  d.t+=dt;let tg=d.tgt;
  if(!tg||tg.dead)tg=d.tgt=nearestE(d,['tank','boss','atgm','train','bunker','cp','inf'],1200);
  if(!tg){d.dead=true;fxPuff(d.x,d.y,0,0,8,.5,'#9cf');continue;}
  const dx=tg.x-d.x,dy=tg.y-d.y,dd=Math.hypot(dx,dy)||1;d.x+=dx/dd*d.sp*dt;d.y+=dy/dd*d.sp*dt;d.ang=Math.atan2(dy,dx);
  if(dd<tg.r+8){d.dead=true;fxExp(d.x,d.y,24,'#7fd0ff');SFX.boom();damageEnemy(tg,95,{by:'ally'});}
  if(d.t>9)d.dead=true;
 }
 G.drones=G.drones.filter(d=>!d.dead);
}

/* ================= директор ================= */
function aheadPos(dmin,dmax,spread){const T=G.T,a=-Math.PI/2+rnd(-spread,spread),d=rnd(dmin,dmax);return{x:clamp(T.x+Math.cos(a)*d,-600,600),y:T.y+Math.sin(a)*d};}
/* порятунок: підбита БМП відбивається сама; під'їхати впритул і протриматись поруч три секунди */
function sosTick(dt){
 const O=G.sos,T=G.T;if(!O||O.dead||O.saved)return;
 if(!O.on){if(G.train&&G.train.on&&!G.train.done)return;if(-T.y<G.loc*LEN+O.at||G.lineBuilt)return;O.on=true;O.y=T.y-650;O.x=clamp(roadX(O.y)+O.s*rnd(150,230),-520,520);O.hull=-Math.PI/2+O.s*.5;
  const n=3+Math.floor(G.loc/2);for(let i=0;i<n;i++){const a=-Math.PI*(i+.5)/n,R=rnd(210,270);spawnEnemy('inf',O.x+Math.cos(a)*R,O.y+Math.sin(a)*R,{ev:1,sos:1,hold:true,cd:rnd(2,5)});}
  banner('СВОЇ ПІД ВОГНЕМ!','#7fd0ff');say('БМП «Калина»','Нас підбили, тримаємось! Хто поруч, допоможіть!','w');SFX.warn();return;}
 const d=dist(O.x,O.y,T.x,T.y);if(T.y<O.y-700){O.dead=true;for(const e of G.enemies)e.sos=0;return;}
 O.k=clamp(O.k+(d<95?dt:-dt*.5),0,3);if(d<95&&O.k>0&&O.k<.1)say(cmdr(),'Чіпляємо трос, прикрийте!','y','tow');
 if(O.k>=3){O.saved=true;for(const e of G.enemies)e.sos=0;stat('sos');G.run.sos=1;for(const c of T.crew)if(c.alive)c.hp=Math.min(100,c.hp+40);
  const full=G.allies.length>=MAXA,c=90+35*G.loc;if(full||!addAlly('ifv'))G.credits+=c;else{const a=G.allies.at(-1);a.x=O.x;a.y=O.y;a.hull=a.tur=O.hull;a.mhp*=1+.15*pk('ally');a.hp=a.mhp*.7;}
  banner(full?'СВОЇХ ВРЯТОВАНО! +'+c+' кр.':'БМП ЗНОВУ В СТРОЮ!','#9ad06a');say('БМП «Калина»',full?'Дякуємо, браття! Наші вже забирають нас.':'Дякуємо, браття! Їдемо з вами.','g');SFX.win(1);}
}
/* бронепоїзд: колія впоперек дороги в Курську й Тулі; доки стріляє хоч один вагон, далі не проїхати */
const railY=L=>L===2||L===4?-L*LEN-4300:0;
const CARS=['gun','rkt','loco','gun','gun'];
function trainTick(dt){
 const T=G.T,R=G.train;if(!R)return;
 if(!R.on){if(T.y>R.y+1000)return;R.on=true;R.x=-1150;R.v=0;R.dir=1;R.t=0;R.cars=(G.loc===2?CARS.slice(0,4):CARS).map((sub,i)=>{spawnEnemy('train',0,R.y,{ev:1,sub,cd:3+i*1.1,tur:Math.PI/2,hull:0});const e=G.enemies.at(-1);if(G.loc===2)e.hp*=.66;if(sub==='loco')e.hp*=1.25;e.cd*=G.loc===2?1.5:1;e.mhp=e.hp;e.i=i;e.x=R.x+(i-2)*76;return e;});banner('БРОНЕПОЇЗД!','#ff6040');say(cmdr(),'Бронепоїзд перекрив дорогу! Вибиваємо гармати й ракети.','w');SFX.horn();return;}
 const loco=R.cars[2];R.t+=dt;let want=0;
 if(R.done){want=loco.dead?0:190;}
 else if(!loco.dead){if(R.x<-900&&!R.in)want=260;else{R.in=1;if(R.x>190)R.dir=-1;else if(R.x<-190)R.dir=1;want=R.dir*(R.x<-260?170:44);}}
 R.v+=clamp(want-R.v,-120*dt,(want>200?300:90)*dt);R.x+=R.v*dt;for(const e of R.cars){e.x=R.x+(e.i-2)*76;e.y=R.y;}
 if(!R.done&&R.cars.every(e=>e.dead||e.sub==='loco')){R.done=true;R.t=0;const b=120+40*G.loc;G.credits+=b;stat('train');for(const k of ['repair','ammo','fuel'])G.crates.push({x:roadX(R.y+150)+rnd(-120,120),y:R.y+rnd(130,200),kind:k,t:0});banner('БРОНЕПОЇЗД РОЗБИТО! +'+b+' кр.','#9ad06a');SFX.win(0);
  if(loco.dead)say(cmdr(),'Гармати мовчать. Шлях вільний!','g');else say(cmdr(),'Паровоз тягне рештки геть. Шлях вільний!','g');}
 if(R.done&&loco.dead)for(const e of R.cars)if(!e.gone&&Math.abs(e.x-roadX(R.y))<150&&R.t>.25*(e.i+1)){e.gone=true;bigBoom(e.x,e.y,60);}
 if(R.done&&!loco.dead&&R.x>1300){loco.dead=true;R.off=true;}
}
function updateDirector(dt){
 if(G.hold){holdTick(dt);return;}
 const L=G.loc,T=G.T;
 if(!G.lineBuilt&&-T.y>=(L+1)*LEN-2200)buildLine(L);
 G.spawnT-=dt;
 sosTick(dt);trainTick(dt);if(G.train&&!G.train.done&&G.train.on)G.spawnT=Math.max(G.spawnT,2.5);
 const act=G.enemies.filter(e=>e.type!=='hog'&&!e.dead&&!e.line&&!e.ev).length;
 if(G.spawnT<=0){
  G.spawnT=(G.lineBuilt&&!G.lineBroken?1.8:1)*(Math.max(2,6.5-L*.55)*Math.max(.6,1-.1*G.plus)+rnd(0,1.5));
  if(act<9+2*L){
   const inLine=G.lineBuilt&&!G.lineBroken,w=inLine?[['drone',1]]:[['inf',5],['drone',3*dm('drone',1)],['atgm',(L>=1?2.6:dm('atgm',0)&&1.5)*dm('atgm',1)],['tank',(L>=2?2.2:dm('tank',0)&&1)*dm('tank',1)],['mines',2],['hog',1.2],['moto',L>=1?1.5:0]];
   let sum=0;for(const x of w)sum+=x[1];let r=Math.random()*sum,t='inf';for(const x of w){r-=x[1];if(r<=0){t=x[0];break;}}
   if(t==='inf'){const c=aheadPos(560,740,.9),n=rint(2,3+Math.floor(L/2));for(let i=0;i<n;i++)spawnEnemy('inf',c.x+rnd(-70,70),c.y+rnd(-50,50));}
   else if(t==='drone'){const n=rint(2,3+Math.floor(L*.7));const ba=rnd(0,TAU);for(let i=0;i<n;i++){const a=Math.random()<.7?-Math.PI/2+rnd(-1.2,1.2):ba+rnd(-.5,.5);spawnEnemy('drone',T.x+Math.cos(a)*rnd(650,800),T.y+Math.sin(a)*rnd(650,800));}
    say(cmdr(),'Дрони в повітрі! РЕБ і сітка — наша надія.','w','drones');banner('ДРОНИ!','#ff8a50');SFX.warn();}
   else if(t==='atgm'){const n=L>=3&&Math.random()<.4?2:1;for(let i=0;i<n;i++){const c=aheadPos(600,720,.7);spawnEnemy('atgm',c.x,c.y);}}
   else if(t==='tank'){const n=L>=4&&Math.random()<.5?2:1;for(let i=0;i<n;i++){const c=aheadPos(620,780,.6);spawnEnemy('tank',c.x,c.y);}say(cmdr(),'Ворожий танк на двох годинах — заходь у борт!','y','tankseen');}
   else if(t==='moto'){const c=aheadPos(620,760,1),n=rint(3,4);for(let i=0;i<n;i++)spawnEnemy('moto',c.x+i*26,c.y+rnd(-30,30),{hull:Math.PI/2,cd:rnd(0,1)});say(cmdr(),'Мотоциклісти! Кулемет, не підпускай!','w','moto');}
   else if(t==='mines'){const c=aheadPos(850,1150,.45),n=rint(4,8);for(let i=0;i<n;i++)G.mines.push({x:clamp(c.x+rnd(-100,100),-600,600),y:c.y+rnd(-70,70)});}
   else if(t==='hog'){const c=aheadPos(780,950,.3),n=rint(5,8),gap=rint(0,n-1);for(let i=0;i<n;i++){if(i===gap||i===gap+1)continue;spawnEnemy('hog',clamp(c.x+(i-n/2)*40,-620,620),c.y+rnd(-10,10));}}
  }
 }
 // події: вертоліт, колона постачання, склад боєприпасів
 if((L>=3||dm('heli',0))&&(G.heliT-=dt*dm('heli',1))<=0&&!G.enemies.some(e=>e.type==='heli')){G.heliT=30;const a=-Math.PI/2+rnd(-.9,.9),s=Math.random()<.5?-1:1;spawnEnemy('heli',T.x+Math.cos(a)*820,T.y+Math.sin(a)*820,{ev:1,p0:rnd(0,6),dir:s,cd:4,hull:-a,x:T.x+Math.cos(a)*820});banner('ВЕРТОЛІТ!','#ff6040');say(cmdr(),'Вертоліт! Зенітка й кулемет, працюйте!','w');SFX.warn();}
 if(!G.lineBuilt&&(G.truckT-=dt)<=0){G.truckT=rnd(26,38);const n=L>=3?3:2,y0=T.y-560;if(y0>-(L+1)*LEN+1500){for(let i=0;i<n;i++)spawnEnemy('truck',roadX(y0-i*85)+rnd(-8,8),y0-i*85,{ev:1,off:rnd(-10,10),hull:-Math.PI/2});say(cmdr(),'Їхня колона постачання! Не дай утекти, там кредити.','y');}}
 if(!G.depotOn&&-T.y>=L*LEN+G.depotY){G.depotOn=true;const s=Math.random()<.5?-1:1,y=T.y-720,x=roadX(y)+s*rnd(190,300);spawnEnemy('depot',x,y,{ev:1});for(let i=0;i<3;i++)spawnEnemy('inf',x+rnd(-70,70),y+rnd(30,70),{hold:true});say(cmdr(),'Бачу їхній склад боєприпасів. Рване гарно!','y');}
 if(L>=2||dm('arty',0)){G.artyT-=dt*dm('arty',1);if(G.artyT<=0){G.artyT=rnd(13,20)*ease('arty',1);const n=ease('n',3+Math.floor(L/2)),px=T.x+Math.cos(T.hull)*T.v*2,py=T.y+Math.sin(T.hull)*T.v*2;
  for(let i=0;i<n;i++)G.arty.push({x:clamp(px+rnd(-130,130),-620,620),y:py+rnd(-130,130),t:1.7+i*.35+(sk('commander','radio')?.6:0),r:85});say(cmdr(),'Арта! Вивалюймо з-під обстрілу!','w','arty');banner('АРТОБСТРІЛ!','#ff6040');SFX.warn();}}
}
function checkProgress(dt){
 const T=G.T;
 if(G.state!=='play'||G.hold)return;
 const R=G.run;if(!G.lineBroken){R.t+=dt;TASKS[G.loc].forEach((q,i)=>{const o=q.ok(R);if(o!==null&&!R.said[i]){R.said[i]=1;if(o)fxTxt(T.x,T.y-60,'★ завдання виконано','#ffe070',1.8);say('Завдання',q.t+(o?': виконано!':': не вийшло.'),o?'g':'y');}});}
 if(G.loc<NLOC-1&&G.lineBroken&&-T.y>=(G.loc+1)*LEN){openRest();}
 if(G.loc===NLOC-1&&G.lineBroken){G.endT-=dt;if(G.endT<=0)victory();}
}
function checkLine(dt){
 if(!G.lineBuilt||G.lineBroken)return;
 G.objLeft=G.enemies.filter(e=>e.obj&&!e.dead).length;
 if(G.objLeft===0){G.lineBroken=true;const b=100+60*G.loc;G.credits+=b;G.run.end=true;banner('ЛІНІЮ ПРОРВАНО! +'+b+' кр.','#9ad06a');say(cmdr(),`Лінію оборони прорвано! Премія ${b} кр.`,'g');SFX.kaz();}
}

/* ================= оновлення ================= */
function update(dt){
 G.t+=dt;const S=G.S=stats();
 updatePlayer(dt,S);updateDirector(dt);updateEnemies(dt,S);updateAllies(dt,S);updateProj(dt,S);updateMines(dt);updateArty(dt);updateFires(dt);updateDrones(dt);updateCrates(dt);updateSmokes(dt);updateFire(dt);updateFx(dt);checkLine(dt);G.mlrsCd-=dt;
 G.shake=Math.max(0,G.shake-dt*18);if(G.banner){G.banner.t+=dt;if(G.banner.t>2.2)G.banner=null;}
 checkProgress(dt);
}

/* ================= зірки: окреме збереження, переживає нову гру ================= */
const MKEY='tankmarch3d.stars.v1';
let META={s:{},best:{},cps:{},wins:0};
/* лічильники для медалей за весь час */
const stat=(k,n=1)=>{const s=META.st||(META.st={});s[k]=(s[k]||0)+n;};
/* рейд дня: локація й особлива умова однакові для всіх цього дня */
const DAYS=[
 {n:'Рій',t:'Дронів утричі більше',drone:3},
 {n:'Вогняний вал',t:'Артилерія б’є вдвічі частіше',arty:2},
 {n:'Загартований ворог',t:'Ворог на третину міцніший, кредитів у півтора раза більше',hp:1.33,cr:1.5},
 {n:'Засідка',t:'Ракетних розрахунків удвічі більше',atgm:2.2},
 {n:'Полювання згори',t:'Вертольоти прилітають удвічі частіше',heli:2},
 {n:'Танковий клин',t:'Танків удвічі більше',tank:2.2}
];
const dm=(k,d)=>G&&G.day?DAYS[G.day.m][k]||d:d;
const dayKey=(t=new Date())=>t.getFullYear()*10000+(t.getMonth()+1)*100+t.getDate();
const dayOf=(t=new Date())=>{const n=Math.round(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return{k:dayKey(t),n,L:(n*3+Math.floor(n/7))%NLOC,m:(n*5+Math.floor(n/6))%DAYS.length};};
const PTS={inf:10,drone:15,atgm:40,tank:80,truck:40,heli:150,depot:120,bunker:60,cp:100,boss:400,hog:2};
function finishDay(got){
 const R=G.run,d=G.day;let p=0;for(const k in R.kill)p+=(PTS[k]||10)*R.kill[k];
 const q=[['Знищені цілі',p],['Завдання',(got[1]+got[2])*300],['Швидкість',Math.max(0,Math.round((180-R.t)*6))],['Уціліла колона',G.allies.filter(a=>!a.dead).length*100]],sum=q.reduce((a,b)=>a+b[1],0);
 const D=META.day||(META.day={k:0,best:0,n:-9,row:0,days:0,top:0}),first=D.k!==d.k;
 if(first){D.row=D.n===d.n-1?D.row+1:1;D.days++;D.best=0;}const rec=!first&&sum>D.best;D.k=d.k;D.n=d.n;D.best=Math.max(D.best,sum);D.top=Math.max(D.top,sum);
 return{q,sum,best:D.best,rec,row:D.row};
}
const S_=k=>(META.st||{})[k]||0;
const MEDALS=[
 ['first','Перший прорив','Прорвати лінію біля Вовчанська',()=>starsOf(0)?1:0,1],
 ['moscow','Кінцева зупинка','Дійти до Москви й прорвати лінію',()=>META.wins||0,1],
 ['stars','Зоряний марш','Зібрати 21 зірку',()=>allStars(),21],
 ['drone','Чисте небо','Збити 150 дронів',()=>S_('drone'),150],
 ['tank','Бронебій','Знищити 60 танків',()=>S_('tank'),60],
 ['heli','Ловець гвинтів','Збити 10 вертольотів',()=>S_('heli'),10],
 ['truck','Порожній склад','Знищити 25 вантажівок постачання',()=>S_('truck'),25],
 ['depot','Феєрверк','Підірвати 10 складів боєприпасів',()=>S_('depot'),10],
 ['keep','Усі додому','Пройти 10 локацій без втрат у колоні',()=>S_('keep'),10],
 ['crew','Залізний екіпаж','Пройти 10 локацій, не втративши нікого з екіпажу',()=>S_('crew'),10],
 ['hold','Стояти на смерть','Відбити 10 хвиль у режимі «Оборона»',()=>(META.hold||{}).best||0,10],
 ['train','Стрілочник','Розбити бронепоїзд',()=>S_('train'),1],
 ['sos','Своїх не кидаємо','Врятувати п’ять підбитих БМП',()=>S_('sos'),5],
 ['lap','Другий виток','Пройти всі сім локацій двічі',()=>META.wins||0,2],
 ['day','Щоденна служба','Пройти рейд дня сім разів',()=>(META.day||{}).days||0,7]
];
/* нові медалі після зміни лічильників */
function newMedals(){const M=META.md||(META.md={}),r=[];for(const q of MEDALS)if(!M[q[0]]&&q[3]()>=q[4]){M[q[0]]=1;r.push(q);}if(r.length)saveMeta();return r;}
try{META=Object.assign(META,JSON.parse(localStorage.getItem(MKEY))||{});}catch(e){}
const saveMeta=()=>{try{localStorage.setItem(MKEY,JSON.stringify(META));}catch(e){}};
const starsOf=L=>{const a=META.s[L]||[0,0,0];return a[0]+a[1]+a[2];}, allStars=()=>LOCS.reduce((a,_,i)=>a+starsOf(i),0);
/* підсумок локації: зірки цього разу, нові зірки, премія */
function finishLoc(){
 const R=G.run,L=G.loc,got=[1,...TASKS[L].map(q=>q.ok(R)?1:0)];if(!R.lost&&G.allies.length)stat('keep');if(!R.crew)stat('crew');
 if(G.day){const day=finishDay(got);saveMeta();return{L,got,fresh:[0,0,0],bonus:0,t:R.t,rec:false,kills:G.locKills,lost:R.lost,day};}
 const old=META.s[L]||[0,0,0],fresh=got.map((v,i)=>v&&!old[i]?1:0);
 META.s[L]=old.map((v,i)=>v||got[i]?1:0);const b=META.best[L],rec=!b||R.t<b;if(rec)META.best[L]=Math.round(R.t*10)/10;
 const bonus=G.replay?0:(got[1]+got[2])*(20+8*L);G.credits+=bonus;saveMeta();
 return{L,got,fresh,bonus,t:R.t,rec:rec&&!!b,kills:G.locKills,lost:R.lost};
}

/* ================= етапи гри ================= */
const WXN=['','Ніч','Злива','Туман','Снігопад'],sight=()=>G.wx===1||G.wx===3?.84:1;
/* погода: перше проходження має свою, рейди й нові витки міняють її */
const wxFor=L=>{let w=G.hold?0:G.day?G.day.n%5:G.plus?(L*2+G.plus)%5:G.replay?rint(0,4):0;return(w===1&&L===6)||(w===2&&L===2)||(w===4&&L===5)?0:w;};
function enterLoc(i){
 G.wx=wxFor(i); G.loc=i;G.enemies=[];G.proj=[];G.mines=[];G.arty=[];G.smokes=[];G.crates=[];G.fires=[];G.drones=[];G.spawnT=3;G.artyT=14*ease('arty',1);G.locKills=0;G.minesSeen=false;
 G.lineBuilt=false;G.lineBroken=false;G.lineObjs=[];G.lineEndY=-(i+1)*LEN+90;G.objTotal=0;G.objLeft=0;G.endT=2.5;G.run=newRun();G.heliT=rnd(16,24);G.truckT=rnd(13,20);G.depotOn=false;G.sos=i>=1&&!G.hold?{isSos:true,def:{r:24,arm:.34,n:'БМП «Калина»',short:'SOS'},at:railY(i)?rnd(900,2300):rnd(1500,4300),s:Math.random()<.5?-1:1,x:0,y:0,hp:240,mhp:240,k:0,v:0,hull:0,on:false,dead:false,saved:false}:null;G.train=railY(i)?{y:railY(i),on:false,done:false,cars:[],x:0,v:0}:null;G.depotY=rnd(1200,3600);formUp();
 const L=LOCS[i];say('Маршрут',`${L.reg}: ${L.n}. Вперед!${G.wx?' '+WXN[G.wx]+(sight()<1?': і ми, і вони бачимо ближче.':'.'):''}`,'y');banner(`${L.n.toUpperCase()}`,'#e8f0a0');
}
function repairAll(){
 const T=G.T,notes=[];let dead=0;
 for(let i=0;i<T.crew.length;i++){const c=T.crew[i];if(!c.alive){const nc=newCrew(c.role,Math.max(1,c.lvl-1));T.crew[i]=nc;dead++;notes.push(`${ROLE_UA[c.role]} «${c.cs}» замінений: «${nc.cs}» (рів. ${nc.lvl})`);}else c.hp=100;}
 refit(T);return notes;
}
function openRest(){
 if(G.state!=='play')return;
 G.state='rest';G.T.v=0;input.fire=false;input.joy=null;
 const won=finishLoc();if(G.replay){showResult(won);return;}
 G.restNotes=repairAll();G.nextLoc=G.loc+1;G.T.y=-G.nextLoc*LEN;
 makeOffer();formUp();G.tab=0;G.shopSnap=snapshot();saveGame('shop',G.shopSnap);showResult(won);
}
function snapshot(){const T=G.T;return{loc:G.nextLoc,credits:G.credits,up:{...G.up},ab:{...G.ab},kills:G.kills,shots:G.shots,t:G.t,kind:T.kind,crew:T.crew.map(c=>({...c})),allies:G.allies.map(a=>a.type),plus:G.plus,pk:{...G.pk},offer:G.offer,tb:G.tb||0,x:T.x,y:T.y};}
function restoreSnap(snap){
 const keepCp=G.cp,keepShop=G.shopSnap,rp=G.replay,dy=G.day;
 newGame();G.cp=keepCp;G.shopSnap=keepShop;G.replay=rp;G.day=dy;G.plus=snap.plus||0;G.pk={...(snap.pk||{})};G.offer=snap.offer||null;G.tb=snap.tb||0;
 G.credits=snap.credits;G.up={...snap.up};G.ab={...snap.ab};G.kills=snap.kills;G.shots=snap.shots;G.t=snap.t;
 const T=G.T;T.kind=snap.kind;T.crew=snap.crew.map(c=>({...c,sk:c.sk||[]}));refit(T);T.x=snap.x;T.y=-snap.loc*LEN;
 for(const t of snap.allies)addAlly(t);
 G.nextLoc=snap.loc;formUp();cam.x=T.x;cam.y=T.y-80;input.fire=false;input.joy=null;
}
const SKEY='tankmarch3d.save.v1'; // окреме збереження, щоб не чіпати прогрес 2D-версії
function saveGame(phase,cur){if(G.replay)return;try{localStorage.setItem(SKEY,JSON.stringify({v:1,phase,cur:cur||null,cp:G.cp||null,shopSnap:G.shopSnap||null,auto:autoGun,t:Date.now()}));}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage.getItem(SKEY));return d&&d.v===1&&d.shopSnap&&(d.phase==='shop'||d.cp)?d:null;}catch(e){return null;}}
function clearSave(){try{localStorage.removeItem(SKEY);}catch(e){}}
function continueRun(d){
 newGame();G.cp=d.cp;G.shopSnap=d.shopSnap;autoGun=d.auto!==false;
 if(d.phase==='shop'){restoreSnap(d.cur||d.shopSnap);G.state='rest';G.tab=0;showShop(G.nextLoc===0,true);}
 else{restoreSnap(d.cp);G.state='play';enterLoc(G.nextLoc);}
}
function restartLevel(){if(!G.cp)return;hideOv();restoreSnap(G.cp);G.state='play';enterLoc(G.nextLoc);saveGame('level');}
function backToShop(){if(!G.shopSnap)return;restoreSnap(G.shopSnap);G.state='rest';G.tab=0;saveGame('shop',G.shopSnap);showShop(G.nextLoc===0,true);}
function startRun(plus){newGame();G.state='rest';G.nextLoc=0;G.tab=0;G.shopSnap=snapshot();saveGame('shop',G.shopSnap);showShop(true,true);}
function evolve(k){
 const T=G.T;T.kind=k;const K=TANKS[k];
 if(K.loader&&!T.crew.find(c=>c.role==='loader'))T.crew.push(newCrew('loader'));
 refit(T);say('Ремонтна бригада',`Нова машина: ${K.name}.`,'y');
}
const upCost=k=>45+35*G.up[k];
/* рейд: пройдена локація окремо від кампанії, з однаковим для всіх бюджетом */
const RAID=[250,650,1100,1800,2600,3600,4800];
const maxLoc=()=>{let m=META.max||0;for(const k in META.s)m=Math.max(m,+k+(META.s[k][0]?1:0));return Math.min(NLOC-1,m);};
function startRaid(L,day){
 newGame();G.replay=true;G.day=day||null;G.state='rest';G.nextLoc=L;G.T.y=-L*LEN;G.credits=Math.round(RAID[L]*dm('cr',1));for(const c of G.T.crew)c.lvl=Math.min(5,1+Math.round(L*.67));
 G.shopSnap=snapshot();restoreSnap(G.shopSnap);G.state='rest';showShop(L===0,true);
}
/* оборона: блокпост на дорозі й хвилі ворога без кінця; між хвилями штаб */
const friends=()=>{const x=G.post||G.sos;return x&&!x.dead&&!x.saved&&(x.isPost||x.on)?[...G.allies,x]:G.allies;};
const WN={inf:'піхота',drone:'дрони',atgm:'ракетні розрахунки',tank:'танки',heli:'вертоліт',boss:'«Армата»',arty:'арта'};
function makeWave(w){
 const q=[];let p=4.5+w*3+w*w*.18;if(w%5===0){q.push('boss');p*=.55;}if(w>=4&&w%5!==0&&w%2===0){q.push('heli');p-=5;}
 const W=[['inf',5,1],['drone',3+(w%3===2?5:0),.8],['atgm',w>1?2.2:0,3],['tank',w>2?2.4+(w%4===3?4:0):0,4.5]];let n=0,at=0;
 while(p>0&&n++<60){let r=Math.random()*W.reduce((a,b)=>a+b[1],0),t=W[0];for(const x of W){r-=x[1];if(r<=0){t=x;break;}}if(t[0]==='atgm'&&++at>2+w/6)continue;q.push(t[0]);p-=t[2];if(t[2]<1.1){q.push(t[0]);p-=t[2];}}
 return{w,q:q.sort(()=>Math.random()-.5),arty:w>=4?Math.max(7,17-w*.5):0};
}
function startHold(){
 newGame();const L=rint(0,maxLoc()),y=-L*LEN-LEN*.45;G.replay=true;G.nextLoc=L;G.T.y=y;G.T.x=roadX(y);enterLoc(L);G.wx=L!==5&&Math.random()<.25?4:0;G.msgs=[];G.banner=null;G.credits=420;for(const c of G.T.crew)c.lvl=2;
 G.hold={w:0,y,n:0,tot:0,left:0,t:0,cur:null,next:makeWave(1)};G.lineEndY=y-620;
 const py=y-95;G.post={isPost:true,def:{r:34,arm:1,n:'Блокпост',short:'ПОСТ'},x:roadX(py)-112,y:py,hp:800,mhp:800,dead:false,v:0,hull:0};cam.x=G.T.x;cam.y=y-80;
 G.state='rest';G.tab=0;showShop(true,true);
}
function holdGo(){const H=G.hold;H.cur=H.next;H.w=H.cur.w;H.tot=H.cur.q.length;H.t=2.5;H.art=H.cur.arty;G.run=newRun();G.state='play';banner('ХВИЛЯ '+H.w,'#e8f0a0');say(cmdr(),H.w%5===0?'Іде «Армата»! Тримаймося!':'Вони йдуть дорогою й полями. Тримаймо блокпост!','w');SFX.warn();}
function holdTick(dt){
 const H=G.hold,T=G.T,C=H.cur,live=G.enemies.filter(e=>!e.dead&&e.w).length;H.left=C.q.length+live;
 if(H.left===0&&H.t<0){H.t=0;waveDone();return;}
 if((H.t-=dt)<=0&&C.q.length&&live<10+H.w){const t=C.q.pop(),y=H.y-rnd(700,800),x=rnd(-420,420);H.t=Math.max(.55,2.6-H.w*.09);
  if(t==='heli'){const a=-Math.PI/2+rnd(-.8,.8);spawnEnemy('heli',T.x+Math.cos(a)*820,T.y+Math.sin(a)*820,{w:1,ev:1,p0:rnd(0,6),dir:Math.random()<.5?-1:1,cd:4,hull:-a});banner('ВЕРТОЛІТ!','#ff6040');SFX.warn();}
  else if(t==='atgm')spawnEnemy('atgm',x,H.y-rnd(480,610),{w:1});
  else if(t==='boss'){spawnEnemy('boss',roadX(y),y,{w:1,sum:9});const b=G.enemies.at(-1);b.hp*=.3+H.w*.045;banner('«АРМАТА»!','#ff6040');}
  else spawnEnemy(t,t==='tank'?clamp(x,-330,330):x,y+rnd(0,40),{w:1});}
 else if(!C.q.length&&H.t>-1)H.t=-.01;
 if(H.art&&(H.art-=dt)<=0){H.art=C.arty;const n=2+Math.min(3,Math.floor(H.w/5));for(let i=0;i<n;i++)G.arty.push({x:clamp(T.x+rnd(-130,130),-620,620),y:T.y+rnd(-130,130),t:1.7+i*.35,r:85});say(cmdr(),'Арта! Вивалюймо з-під обстрілу!','w','arty');banner('АРТОБСТРІЛ!','#ff6040');SFX.warn();}
}
function waveDone(){
 const H=G.hold,b=60+16*H.w,M=META.hold||(META.hold={best:0,n:0});G.credits+=b;const rec=H.w>M.best;M.best=Math.max(M.best,H.w);stat('wave');saveMeta();
 G.restNotes=[`Хвилю ${H.w} відбито${rec&&H.w>1?', це ваш рекорд':''}. Премія ${b} кр.`,...repairAll()];G.post.hp=Math.min(G.post.mhp,G.post.hp+G.post.mhp*.3);
 H.next=makeWave(H.w+1);if(H.w%2===0)makeOffer();G.state='rest';G.T.v=0;input.fire=false;input.joy=null;G.enemies=[];G.proj=[];G.arty=[];G.fires=[];G.T.x=roadX(H.y);G.T.y=H.y;G.T.hull=-Math.PI/2;formUp();SFX.win(0);G.tab=0;showShop(false,true);
}
/* порадник купує сам: спершу колона, далі захист і вогонь по черзі */
const PLAN=['unit:tank','up:net','unit:ifv','up:side','evo','up:front','up:kaz','unit:aa','up:era','abil:fpv','up:reload','unit:rem','abil:mlrs','up:shells','up:kaz','up:net','up:side','up:front','up:fire','up:smoke','up:optics','up:rws','up:engine','up:repair','up:reload','up:reb','up:ammo','up:era','up:shells','abil:fpv','abil:mlrs','up:fuel'];
function advise(){
 let n=0;for(let pass=0;pass<4;pass++)for(const p of PLAN){const[a,b]=p.split(':');
  if(a==='unit'){if(G.credits>=UNITS[b].cost&&!G.allies.some(x=>x.type===b)&&addAlly(b)){G.credits-=UNITS[b].cost;n++;}}
  else if(a==='abil'){if(G.credits>=ABIL[b].cost&&G.ab[b]<ABIL[b].max){G.credits-=ABIL[b].cost;G.ab[b]++;n++;}}
  else if(a==='evo'){const k=Object.keys(EVO).filter(k=>EVO[k].tier===TIER[G.T.kind]+1&&G.credits>=EVO[k].cost).pop();if(k){G.credits-=EVO[k].cost;evolve(k);n++;}}
  else if(G.up[b]<UPG[b].max&&G.credits>=upCost(b)&&!(b==='blowout'&&TANKS[G.T.kind].blowout)){G.credits-=upCost(b);G.up[b]++;refit(G.T);n++;}}
 formUp();return n;
}

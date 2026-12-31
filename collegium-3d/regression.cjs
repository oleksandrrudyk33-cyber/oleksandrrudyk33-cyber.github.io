// Local regression checks. Node 24, npm install --no-save @napi-rs/canvas@0.1.100
// Run node regression.cjs or select suites, e.g. node regression.cjs save stars
// The canvas tests exercise the software renderer. Story tests simulate combat damage.
// Run only against a trusted game checkout.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),{createCanvas}=require('@napi-rs/canvas')
const createGame=(storage=new Map(),file=process.env.FILE||require('path').join(__dirname,'action.html'))=>{
 const el={},buttons=[],noop=()=>{}
 function node(tag){
 const a=tag==='canvas'?createCanvas(320,180):{}
 return Object.assign(a,{style:{setProperty:noop},addEventListener:noop,classList:{toggle:noop,add:noop,remove:noop},removeAttribute:noop,setAttribute:noop,append(b){buttons.push(b);b.parentElement=a},querySelectorAll:()=>buttons,querySelector:noop,insertBefore:noop,insertAdjacentHTML:noop,setPointerCapture:noop,scrollIntoView:noop,focus:noop,click:()=>a.onclick()})
 }
 const document={body:node(),getElementById:id=>el[id]??=node(['scene','fx','world'].includes(id)?'canvas':''),createElement:node,addEventListener:noop}
 const panel=document.getElementById('panel');Object.defineProperty(panel,'innerHTML',{set(v){buttons.length=0;this.html=v}})
 let sandbox={document,innerWidth:520,innerHeight:340,navigator:{},location:{search:'?lite=1'},performance,console,assert,requestAnimationFrame:noop,setTimeout:noop,devicePixelRatio:1,matchMedia:()=>({matches:false}),localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}}
 sandbox.window=sandbox
 vm.createContext(sandbox)
 const run=s=>vm.runInContext(s,sandbox)
 run(fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0]+'\nfunction advance(n){while(n--&&!paused)move(1/90)}')
 function click(name){const b=buttons.find(a=>a.textContent.startsWith(name));assert(b,name+' '+buttons.map(b=>b.textContent));b.onclick()}
 return {run,click,el,buttons,sandbox,storage}
}

const suites={
save(){
const game=createGame,assert=require('assert')
let a=game(),b=game(a.storage)
a.run('fresh(true);p.coins=84;assert(save());paint();assert(unpack(bundle(p)));menu()')
b.run('start()');b.click('Продовжити');b.run('assert(p.coins===84);p.coins=93;assert(save())')
a.run('assert(!save());assert(readSlot(1).state.coins===93);saveCopy()')
a.click('2 ·');a.run('assert(slot===2&&readSlot(2).state.coins===84)')
b.run('localStorage.removeItem(slotKey(1));assert(!save());assert(readSlot(1).raw===null);remember(1);start()')
b.click('Відновити');b.run('assert(p.coins===84&&readSlot(1).state.coins===84)')
b.run('p.coins=37;assert(save());slotAction(1)');b.click('Попереднє');b.click('Відновити')
b.run('assert(p.coins===84&&readSlot(1).backup.coins===37)')
let c=game();c.run('localStorage.setItem=()=>{throw Error()};fresh(false);assert(paused&&storageMessage)')
console.log('PASS save conflicts, deletion, backup, export, write error')
},
craft(){
const game=createGame,h=game(),{run,click}=h
run(`fresh(true);p.coins=0;p.talk=true;p.job=2;p.track='guild';paint()
for(let kind of ['wood','herbs']){
 let a=route()[0];assert(a.kind===kind);p.x=a.x;p.z=a.z;solid(p);advance(1);assert(near===a);interact();assert(p[kind]===1);gather(a);assert(p[kind]===1)
}
assert(route()[0]===bench);go('work');p.x=station.x;p.z=station.z+1.35;orderCard(2)`)
click('Почати роботу')
for(let k=4;k<7;k++)click(run('guild[2]['+k+']'))
click('Вести до лавки')
run('leave();go("store");p.x=station.x;p.z=station.z+1.25;delivery()')
click('Віддати пакунок')
run('assert(p.coins===22&&p.seals.includes(2)&&p.wood===0&&p.herbs===0)')
const b=game(h.storage);b.click('Продовжити');b.run('assert(p.coins===22&&p.gathered===3);assert(suppliesOut[0].hidden);paint()')
console.log('PASS zero gold, gathering, order, delivery and reload')
},
field(){
const {run}=createGame()
run(`fresh(false);for(let i=0;i<13;i++){
 p.i=i;p.gathered=0;enter();p.talk=true;p.track='gather';
 for(let j=0;j<4;j++){
 const a=route()[0];assert(suppliesOut.includes(a))
 p.x=a.x;p.z=a.z;solid(p);advance(1);assert(near===a,'chapter '+i+' item '+a.j);interact()
 }
 assert(p.gathered===15&&p.track==='story');assert(unpack(bundle(p)).gathered===15)
}`)
console.log('PASS 52 field interactions')
},
map(){
const {run}=createGame()
run(`fresh(true);p.talk=true;paint()
function press(pointerType,dx=0,cancel=false){
 const {x,y}=radarArea,fx=$('fx')
 const a={pointerId:7,pointerType,button:0,clientX:x,clientY:y,timeStamp:10}
 fx.onpointerdown(a);if(dx)fx.onpointermove({...a,clientX:x+dx})
 fx.onpointerup({...a,clientX:x+dx,type:cancel?'pointercancel':'pointerup',timeStamp:210})
}
for(let t of ['touch','mouse']){
 press(t);assert(journalOpen&&paused&&!strike);resume();paint()
 press(t,30);assert(!paused&&!strike);press(t,0,true);assert(!paused)
}
settings.radar=0;paint();assert(!radarArea)
settings.radar=2;bolts=[{x:0,z:11,vx:3,vz:0,t:1}];paint();assert(radarArea)
`)
console.log('PASS mouse, touch, drag, cancel, hidden, shots')
},
iron(){
const game=createGame,h=game(),{click,run}=h
run(`fresh(true);p.talk=true;p.items=['crossbow'];p.weapon='crossbow';p.seals=[2,4];p.wood=2;p.herbs=1;go('work');p.x=station.x;p.z=station.z+1.3;interiorUse(station)`)
click('Пробій Яреми');click('Посилити');click('До гри')
run('assert(p.ironBow&&p.wood===0&&p.herbs===0);leave();assert(unpack(bundle(p)).ironBow)')
const h2=game(h.storage);h2.click('Продовжити')
h2.run(`assert(p.ironBow);p.x=p.z=0;const dummy=enemies[0],wall=crates[0];enemies=[dummy];crates=[wall];
Object.assign(dummy,{x:0,z:-6,hp:500,max:500,hidden:false,sentry:false})
Object.assign(wall,{x:0,z:-3,hidden:false});p.crateLife[0]=3
function shoot(){
fireQuarrel(dummy,6);const shot=bolts.pop();let power=shot.power;
while(shot.t>0)stepQuarrel(shot,1/90);return power}
shoot();shoot();assert(ironReady()&&!wall.hidden&&dummy.hp===500)
const n=shoot();assert(wall.hidden&&dummy.hp===500-n&&p.wood===1)
shoot();shoot();shoot();assert(dummy.hp===500-4*n-12)
`)
console.log('PASS craft, debit, reload, cover penetration, direct damage')
},
shade(){
const {run,sandbox}=createGame()
run('fresh(true);p.talk=true;p.z=8;angle=.5;paint()')
for(let [w,h,q,i] of [[390,840,1,0],[640,360,0,0],[560,310,2,7],[600,300,1,11],[500,380,2,9]]){
 sandbox.innerWidth=w;sandbox.innerHeight=h
 run('settings.quality='+q+';p.i='+i+';enter();p.talk=true;p.z=8;paint();leap();advance(20);paint()')
}
console.log("PASS day, economy, forest, night, fire, jumps, resize")
},
path(){
const {run}=createGame()
run(`fresh(true);settings.trailGuide=1;paint();assert(windGuide?.auto&&windGuide.goal===npc)
p.talk=true;p.track='gather';paint()
let steps=0
while(p.gathered!==15&&steps++<500){
 let goal=route()[0];let path=findPath(goal);let a=path[1]||goal
 let dx=a.x-p.x,dz=a.z-p.z,d=Math.max(.11,Math.hypot(dx,dz))
 joy=[dx/d,dz/d];inv=5;advance(8)
 if(near===goal){interact();paint();if(p.gathered!==15)assert(windGuide?.goal===route()[0])}
}
assert(p.gathered===15,'path at '+p.x+' '+p.z+' mask '+p.gathered);
p.done=[0,1];sites.forEach(a=>a.hidden=true);lock=null;paint();assert(!windGuide)
settings.trailGuide=2;paint();assert(windGuide?.goal.max)
settings.trailGuide=0;paint();assert(!windGuide)
guideTo(route()[0]);paint();assert(!windGuide?.auto)
`)
console.log("PASS path following, automatic reroute and combat filter")
},
wind(){
const game=createGame,h=game(),{run,click}=h
run(`fresh(true);beginLesson(8,true);assert(!training);p.lessons=[8];journal()`)
click('Поперечний');click('Вийти на')
run(`function trial(){
 paint();let n=0;while(training&&n++<3700){
 if(rangeCue(enemies[0]).includes("Стріляй!"))combat('hit')
 advance(1)
 }
 console.log(n,p.windBest,p.coins);assert(!training&&p.windBest&&p.coins===35)
}
trial()`)
click('Повторити');run('trial();assert(unpack(bundle(p)).windBest)')
click('Повторити')
run('training.shots=7;combat("hit");assert(training.shots===8);advance(140);assert(!training&&p.coins===35)')
const b=game(h.storage);b.click('Продовжити');b.run('assert(p.windBest&&p.coins===35);paint()')
console.log('PASS unlocked wind trial, guided run, retry, last bolt and persistence')
},
parry(){
const {run}=createGame()
run(`fresh(true);p.talk=true;const archer=enemies[0],box=crates[0];enemies=[archer];crates=[]
function setup(){
 p.x=0;p.z=4;angle=0;guard=.72;inv=0;p.hp=100
 Object.assign(archer,{x:0,z:-2,ranged:true,cool:10,wind:0,hidden:false,hp:100,max:100,freeze:0})
 bolts=[{x:0,z:3.35,t:2,vx:0,vz:5,owner:archer}]
}
setup();advance(1);assert(bolts[0].parried&&archer.hp===100);paint();advance(43);assert(archer.hp===86&&archer.freeze>0&&p.hp===100)
setup();advance(1);Object.assign(box,{x:0,z:1,hidden:false});crates=[box];advance(42);assert(archer.hp===100&&p.crateLife[0]===1)
setup();guard=.29;advance(1);assert(!bolts.length&&p.hp===100)
setup();bolts[0].salvo=1;advance(1);assert(!bolts.length&&archer.hp===100)
setup();guard=0;advance(1);assert(p.hp===84)
setup();archer.hidden=true;advance(1);assert(!bolts.length&&p.hp===100)`)
console.log('PASS counter delay, cover, guard, salvo, damage and faded shooter')
},
flank(){
const {run}=createGame()
run(`fresh(true);p.i=4;enter();p.talk=true;p.x=0;p.z=4;
const shooter=enemies[2],barrel=crates[0];enemies=[shooter];crates=[barrel];sites=[];
Object.assign(shooter,{x:0,z:-1,cool:0});Object.assign(barrel,{x:0,z:1.5})
assert(cover(shooter,p)===barrel)
advance(12);assert(shooter.flank.goal&&Math.abs(shooter.x)>.1&&shooter.wind===0)
for(let i=0;i<180&&!shooter.wind;i++){
 advance(1);assert(!cover(shooter,shooter))
}
assert(shooter.wind>0&&!cover(shooter,p))
const holdX=shooter.x;advance(38);assert(shooter.x===holdX);paint()
Object.assign(shooter,{x:0,z:-1,flank:null,wind:0,follow:0,cool:0});barrel.z=3
advance(210);assert(shooter.wind>0||shooter.cool>0||bolts.length>0)
`)
console.log('PASS cover sidestep, no clipping or sliding during aim, fallback')
},
stars(){
const game=createGame,h=game()
h.run('fresh(false);p.i=1;enter();p.talk=true;journal()')
h.click('Обсерваторія');h.click('Піднятися')
h.run(`assert(room==='stars');function useDial(n){
 const a=dials[n];p.x=a.x;p.z=a.z+1.36;advance(1);assert(near===a);interact()
}
useDial(0);assert(p.orbit.join('')==='210');journal()`)
h.click('Підказати')
h.run('assert(windGuide);leave();assert(!room);paint()')
const b=game(h.storage);b.click('Продовжити')
b.run('assert(p.orbit.join("")==="210");journal()');b.click('Обсерваторія');b.click('Піднятися')
b.run(`for(const n of [1,1,2]){p.x=dials[n].x;p.z=dials[n].z+1.4;advance(1);interact()}
assert(paused&&solvedSky()&&p.coins===40);turnDial(dials[2]);assert(p.coins===40)`)
b.click('Повернутися надвір');b.run('assert(!room&&unpack(bundle(p)).coins===40);journal()');b.click('✓ Обсерваторія');b.click('Піднятися')
b.run('assert(solvedSky());turnDial(dials[0]);assert(p.coins===40);paint()')
console.log('PASS astronomy enter, interact, hint, leave, restore, single payout')
},
hints(){
const {run,click}=createGame()
run('fresh(true);p.i=2;enter();p.orbit=[1,0,0];go("stars");')
for(let n=1;n<27;n++){
 run('p.orbit=['+[n%3,Math.floor(n/3)%3,Math.floor(n/9)]+']')
 for(let j=0;j<6&&!run('solvedSky()');j++){
 run('skyMenu()');click('Підказати')
 run('assert(windGuide);{const a=windGuide.goal;p.x=a.x;p.z=a.z+1.3;turnDial(a)}')
 }
 run('assert(solvedSky());resume()')
}
console.log('PASS all 26 unsolved dial states')
},
story(){
const assert=require('assert'),game=createGame
let h=game()
h.run('fresh(true)')
for(let i=0;i<13;i++){
 assert.equal(h.run('p.i'),i)
 h.run('near=npc;interact()')
 h.click(i===1?'Верба':'У дорогу')
 h.run(`assert(p.talk);while(objective()){
  let before=p.done.length;near=objective();interact();assert(p.done.length===before+1)
 }
 for(let e of targets())hurt(e,99999,2)
 assert(clear());assert(p.camp);assert(unpack(bundle(p)));menu()`)
 h=game(h.storage);h.click('Продовжити')
 h.run('assert(clear());near=gate;interact()')
 if(i===8){h.click('Віддати книгу');h.run('near=gate;interact()')}
 if(i===9&&h.run('paused'))h.click('Продовжити без порятунку')
}
const checkpoint=new Map(h.storage)
for(let i=0;i<3;i++){
 let g=game(new Map(checkpoint))
 g.click('Продовжити');g.run('near=gate;interact()')
 g.click(['Вимовити','Зберегти мовчання','Передати склади'][i])
 assert.equal(g.run('readSlot(slot).state.end'),i)
}
console.log('PASS simulated objectives, 13 chapter saves, reload and three endings')
},
}
const names=process.argv.length>2?process.argv.slice(2):Object.keys(suites)
for(const name of names){
 assert(Object.hasOwn(suites,name),'Unknown suite '+name)
 suites[name]()
}

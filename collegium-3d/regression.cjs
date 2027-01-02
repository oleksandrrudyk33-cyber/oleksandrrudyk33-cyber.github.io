// Local regression checks. Node 24, npm install --no-save @napi-rs/canvas@0.1.100
// Run node regression.cjs or select suites, e.g. node regression.cjs save stars
// The canvas tests exercise the software renderer. Story tests simulate combat damage.
// Run only against a trusted game checkout.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),{createCanvas}=require('@napi-rs/canvas')
const createGame=(storage=new Map(),file=process.env.FILE||require('path').join(__dirname,'action.html'))=>{
 const el={},buttons=[],noop=()=>{}
 function node(tag){
 const a=tag==='canvas'?createCanvas(320,180):{}
 return Object.assign(a,{style:{setProperty:noop},addEventListener:(k,fn)=>a[k]=fn,classList:{toggle:noop,add:noop,remove:noop},removeAttribute:noop,setAttribute:noop,append(b){buttons.push(b);b.parentElement=a},querySelectorAll:()=>buttons,querySelector:noop,insertBefore:noop,insertAdjacentHTML:noop,setPointerCapture:noop,scrollIntoView:noop,focus:noop,click:()=>a.onclick()})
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
breeze(){
const {run}=createGame()
run(`fresh(true);p.i=5;enter();p.talk=true;p.vault.prize=true;settings.motion=false
castGust();assert(lastBreeze)
const origin=lastBreeze
const sample=t=>driftParticle(origin.x+1,.55,origin.z,origin.t+t)
assert(sample(.04)[1]===.55)
assert(sample(.54)[0]>origin.x+1&&sample(.54)[1]>.55)
assert(sample(1.4)[1]===.55)
for(let n=0;n<205;n++)assert(snowParticle(n,ticks+.5).every(Number.isFinite))
settings.motion=true;assert(sample(.54)[1]===.55);paint()
settings.motion=false;advance(40);paint()
enter();assert(!lastBreeze)
`)
console.log('PASS gust front, drifting snow, decay, reduced motion and scene reset')

},
clearTags(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.x=sites[0].x-1.25;p.z=sites[0].z+2.6
finishSite(sites[0],false)
const widths=[],stroke=ctx.strokeText.bind(ctx)
ctx.strokeText=(s,x,y)=>{if(s==='Зібрати трави')widths.push([x-ctx.measureText(s).width*.5,y,innerWidth,innerHeight]);stroke(s,x,y)}
for(const [w,h] of [[720,405],[390,844],[844,390]]){
 innerWidth=w;innerHeight=h;paint()
}
assert(widths.length>=2)
for(const [left,y,w,h] of widths)assert(left>w/2+10||y<h*.49)
`)
console.log('PASS nearby plant label stays off hero across portrait and landscape')

},
beacons(){
for(const chapter of [0,5]){
 const {run}=createGame()
 run(`fresh(true);p.i=${chapter};p.talk=true;enter()
 const a=sites[0];assert(a.light.hidden&&!a.hidden&&a.beacon)
 const gold=p.coins;finishSite(a,false);finishSite(a,false)
 assert(a.hidden&&!a.light.hidden&&p.coins===gold+3)
 enter();const lit=sites[0];assert(lit.hidden&&!lit.light.hidden&&!sites[1].hidden)
 p.x=lit.x;p.z=lit.z+.3;solid(p);assert(dist(p,lit)>.73);paint()
 `)
}
console.log('PASS permanent lit braziers and snow lanterns, collision, rebuild and single reward')

},
incomeStart(){
const {run,click}=createGame()
run('fresh(true);journal()')
click('Дохід');click('Срібний карась');click('Показати шлях')
run('assert(!paused&&route()[0]===npc&&windGuide.goal===npc);journal()')
click('Прибрати мітку')
run('assert(!mapPin);journal()')
click('Яблука Рути');click('Показати шлях')
run('p.x=npc.x;p.z=npc.z+1;advance(4);assert(near===npc&&mapPin.work);interact()')
click('У дорогу');click('До саду')
run('assert(training.orchard&&training.origin.talk&&!mapPin);endOrchard();resume();p.i=1;p.talk=false;enter();p.x=npc.x;p.z=npc.z+1;advance(4);journal()')
click('Срібний карась');click('Поговорити');click('Верба');click('До річки')
run('assert(training.fishing&&training.origin.house==="Верба");endFish();assert(p.talk&&!mapPin)')
console.log('PASS first income route, cancel, distant and nearby mentor, house choice, selected activity')

},
journalTabs(){
const {run,el,buttons,click}=createGame()
const classes=new Set(),panel=el.panel
panel.classList={toggle(k,b){b?classes.add(k):classes.delete(k)},remove(...keys){keys.forEach(k=>classes.delete(k))},add(k){classes.add(k)}}
run('fresh(true);p.talk=true;journal()')
const count=buttons.length
const visible=s=>buttons.some(b=>!b.hidden&&b.textContent.replace('◆ ','').startsWith(s))
for(const tab of ['Бій','Дохід','Квести','Усі']){
 panel.scrollTop=740;click(tab)
 assert.strictEqual(panel.scrollTop,0)
 assert.strictEqual(classes.has('journalList'),tab!=='Усі')
 assert.strictEqual(visible('Срібний карась'),['Усі','Дохід'].includes(tab))
 assert.strictEqual(visible('Сюжет'),['Усі','Квести'].includes(tab))
 assert.strictEqual(visible('Двір двобоїв'),['Усі','Бій'].includes(tab))
 assert.strictEqual(buttons.length,count)
}
click('Дохід');click('Срібний карась')
assert(!classes.has('journalList')&&!classes.has('journal'))
console.log('PASS journal categories, scroll reset, map visibility and clean next modal')

},
riverBank(){
for(const chapter of [7,11]){
 const {run,click}=createGame()
 run(`fresh(true);p.i=${chapter};enter();p.talk=false;assert(bank.hidden)
 p.talk=true;assert(!bank.hidden);journal()
 const sheet=document.createElement('canvas');sheet.getBoundingClientRect=()=>({left:0,top:0,width:800,height:350})
 drawPlan(sheet,npc);sheet.onclick({clientX:400-(bank.z+1)*21,clientY:175+bank.x*21})`)
 click('Вудка Рути')
 run(`assert(route()[0]===bank&&windGuide.goal===bank)
 p.x=bank.x;p.z=bank.z+.31;advance(3)
 assert(near===bank&&dist(p,bank)>.6);interact()`)
 click('До річки')
 run('assert(training.fishing&&bank.hidden);trainingMenu()')
 click('Змотати вудку')
 run(`assert(!training&&p.i===${chapter}&&!bank.hidden&&dist(p,bank)<1)
 resume();p.below=true;assert(bank.hidden&&!hasBrook())`)
}
console.log('PASS river map pin, bank collision, interaction, night return, cellar isolation')

},
guardLesson(){
const {run,click}=createGame()
run(`fresh(false);p.talk=true;const origGuard=[p.coins,p.hp,p.x,p.z];trainingBook()`)
click('Зламаний щит');click('Почати вправу')
run(`function guardRound(){
 assert(training.shieldTrial&&enemies[0].sentry)
 for(let n=0;n<300&&training;n++){pressHit=true;advance(1)}
 assert(!training&&p.lessons.includes(9)&&p.coins===origGuard[0]+5)
 assert(p.hp===origGuard[1]&&p.x===origGuard[2]&&p.z===origGuard[3])
}
guardRound();assert(unpack(bundle(p)).lessons.includes(9))
resume();beginLesson(9)
const rival=enemies[0];guard=.7;shield(rival)
assert(rival.stagger>0&&!training.finished)
hurt(rival,50,1);assert(!training.finished&&rival.hp===100)
guardRound()
resume();beginLesson(9);hurt(enemies[0],40,2);advance(245)
assert(!training.finished&&enemies[0].stagger===0)
leaveLesson(false);assert(p.coins===origGuard[0]+5)`)
console.log('PASS shield lesson by holding attack, parry, wrong spell, timeout, replay and save')

},
shieldRig(){
const {run}=createGame()
run(`fresh(true);p.i=7;enter();p.talk=true;settings.motion=false
const sentry=enemies[0]
p.x=sentry.x;p.z=sentry.z+1.52;sentry.dir=Math.PI
const idle=shieldPose(sentry)
hurt(sentry,3);assert(sentry.blocks===1&&shieldPose(sentry).z>idle.z)
hurt(sentry,3);hurt(sentry,3)
assert(sentry.stagger>2.5)
let lastY=idle.y
for(let i=0;i<=260;i++){
 sentry.stagger=2.6-i/100;ticks+=.01
 const a=shieldPose(sentry),[upper,fore]=freeArm(sentry,a)
 assert(Math.abs(a.y-lastY)<.035)
 lastY=a.y
 for(let j=0;j<3;j++)assert(Math.abs(fore[j]+fore[j+3]-[a.x,a.y,a.z][j])<.0001)
 if(i===120){assert(a.y<.7);paint()}
}
assert(Math.abs(lastY-idle.y)<.001)
settings.motion=true;sentry.stagger=2.6;assert(shieldPose(sentry).y<.7)
`)
console.log('PASS guard recoil, three blocks, smooth shield lowering and recovery, reduced motion')

},
guardArmIK(){
const {run}=createGame()
run(`fresh(true)
for(const boss of [true,false])for(const ranged of [true,false]){
 const k=boss?1.55:1
 for(let n=0;n<=120;n++){
  const e={boss,ranged,wind:Math.max(0,1-n/90),total:1,follow:n>=90?.36*(120-n)/30:0}
  const attack=enemyMotion(e),[upper,fore]=guardArm(e,attack)
  for(const b of [upper,fore]){
   const l=Math.hypot(...b.slice(3,6))/k
   assert(b.every(Number.isFinite)&&l>=.411&&l<.424)
  }
  for(let j=0;j<3;j++)assert(Math.abs(upper[j]+upper[j+3]-fore[j])<.00001)
  const wrist=[(ranged?.49:.41)*k,.85*k+attack.y,-(ranged?.32:.46)*k+attack.z]
  for(let j=0;j<3;j++)assert(Math.abs(fore[j]+fore[j+3]-wrist[j])<.00001)
 }
}
`)
console.log('PASS wrist to hilt and elbow continuity over 484 melee, caster and boss poses')

},
tapFloat(){
const {run,sandbox}=createGame()
sandbox.innerWidth=390;sandbox.innerHeight=844
run(`fresh(true);p.talk=true;startFish()
function tapBob(x,y,opts={}){
 $('fx').onpointerdown({pointerType:'touch',pointerId:1,clientX:x,clientY:y,button:0,...opts})
}
advance(215);paint()
const a=training.target
assert(bite(training)&&a.x>0&&a.x<innerWidth&&a.y>0&&a.y<innerHeight)
tapBob(1,1);tapBob(a.x,a.y,{button:2});tapBob(a.x,a.y,{isPrimary:false})
assert(!training.wait&&!touches.size)
`)
sandbox.innerWidth=844;sandbox.innerHeight=390
run(`tapBob(a.x,a.y);assert(!training.wait)
paint()
const b=training.target
tapBob(b.x,b.y);tapBob(b.x,b.y)
assert(training.hits===1&&!touches.size)
advance(455);assert(bite(training));paint()
tapBob(training.target.lx,training.target.ly)
assert(training.hits===2&&!touches.size)
endFish();assert(!training)
`)
console.log('PASS projected float and label taps, rotation, secondary contacts, off-target and double tap')

},
riverCloaks(){
const h=createGame(),{run,click}=h
run(`fresh(true);p.talk=true;p.appleBest=6;p.fishBest=4;p.glideBest=5
assert(!validDye(16)&&!validDye(17)&&!validDye(18))
p.appleBest=7;p.fishBest=5;p.glideBest=4;dyes()`)
for(const [n,title] of [[16,'Перлина броду'],[17,'Спіле яблуко'],[18,'Вільний політ']]){
 click(title);run('assert(validDye(p.dye)==='+n+');paint()')
 const restored=createGame(h.storage);restored.click('Продовжити')
 restored.run('assert(p.dye==='+n+');paint()')
}
console.log('PASS fishing, orchard and moving platform embroideries, locks, wear and reload')

},
fishing(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;p.items.push('crossbow');p.weapon='crossbow';const homeFish=[p.x,p.z,p.coins,p.pots];journal()`)
click('Срібний карась');click('До річки')
run(`assert($('jump').textContent.includes('Підсікти'))
function landFish(){
 let n=0
 while(training&&n++<3500){
  if(bite(training)){
   const prev=training.hits
   $('jump').onpointerdown({preventDefault(){}})
   leap();assert(training.hits===prev+1&&!airborne)
   advance(10);assert(!training.catchModel.hidden);paint()
  }
  advance(1)
 }
 assert(!training&&p.fishBest===5&&p.weapon==='crossbow'&&p.x===homeFish[0]&&p.z===homeFish[1])
}
leap();assert(training.wait&&!training.hits);advance(145);trainingMenu()`)
click('Змотати вудку')
run('assert(!training&&p.coins===homeFish[2])')
click('Повторити');run('landFish();assert(p.coins===homeFish[2]+16&&p.pots===homeFish[3]+1)')
click('Повторити');run('settings.motion=true;landFish();assert(p.coins===homeFish[2]+22&&unpack(bundle(p)).fishBest===5)')
click('Повторити');run('advance(3600);assert(!training&&p.coins===homeFish[2]+22&&p.fishBest===5)')
console.log('PASS fishing touch, early and late misses, exit, gear, payout, repeat and save')

},
purify(){
const {run}=createGame()
run(`fresh(true);p.i=7;enter();p.talk=true;p.x=0;p.z=brookZ(0);p.mp=1
const tint=new Set(),blue=0x286a77
for(let n=0;n<3;n++){
 assert(springPower()===0)
 tint.add(brookColor(blue))
 finishSite(sites[n],false)
}
assert(tint.size===3&&!tint.has(blue)&&brookColor(blue)===blue)
assert(springPower()===18)
p.mp=1;advance(9);assert(p.mp>3.7&&p.mp<5);paint()
leap();assert(!springPower());advance(90);assert(springPower()===18)
p.z=6;assert(!springPower())
p.i=11;p.done=[];enter();p.x=0;p.z=brookZ(0);assert(springPower()===18)
p.below=true;assert(!springPower())
`)
console.log('PASS three wreaths gradually clear ford, grounded bonus, jump, exit and moonlight')

},
ford(){
const {run}=createGame()
run(`fresh(true)
for(const i of [7,11]){
 p.i=i;enter();p.talk=true
 settings.motion=false;assert(!ripples.length)
 p.x=0;p.z=brookZ(0);assert(ford(0,p.z)&&!ford(0,p.z+1.3))
 leavePrint(0,-.75,.75);assert(ripples.length===1&&!snowSteps.length)
 airborne=true;altitude=.03;rise=-7;gravity(1/90)
 assert(ripples.length===2&&ripples[1].heavy);paint()
 settings.motion=true;leavePrint(0,-.8,.8);assert(ripples.length===2)
}
p.i=5;enter();p.talk=true;assert(!ford(0,brookZ(0))&&!ripples.length)
leavePrint(0,.8,.8);assert(snowSteps.length===1)
`)
console.log('PASS day and moonlit ford, footsteps, landing ripples, reduced motion, snow')

},
posture(){
const {run}=createGame()
run(`fresh(true);startJumps()
function skeleton(v){
 airborne=true;altitude=1.6;rise=v
 const bones=limbPose(0,.4,0,false,{x:.3,y:2.65,z:0},{x:0,y:1.6,z:0},0)
 assert(bones.length===10&&bones.flat().every(Number.isFinite))
 for(let n of [2,3,7,8])assert(Math.abs(Math.hypot(...bones[n].slice(3,6))-.394)<.001)
 return bones[9][1]
}
settings.motion=false
assert(skeleton(1)>skeleton(-6)+.2)
settings.motion=true
assert(skeleton(1)===skeleton(-6))
settings.motion=false
function compress(v){
 airborne=true;rise=-v;altitude=.01;gravity(1/90)
 assert(!airborne&&landing===.19)
 landing=.095
 return -bodyDip()
}
assert(compress(10)>compress(4)+.06)
`)
console.log('PASS midair posture, thigh and shin lengths, reduced motion and impact weight')

},
deck(){
const {run}=createGame()
run(`fresh(true);startJumps(true);
function aimFrom(y){
 altitude=y;airborne=false;landing=0
 const before=deckLead()
 leap()
 assert(Math.abs(before.eta-deckLead().eta)<.0001)
 let t=0
 while(altitude>crateTop||rise>0){
  assert(Math.abs(deckLead().x-before.x)<.00001)
  assert(++t<100)
  altitude+=rise/90-10/8100;rise-=20/90;moveRails(1/90)
 }
 assert(Math.abs(crates[0].x-before.x)<.012)
}
aimFrom(0);aimFrom(crateTop)
training.finished=true;assert(!deckLead());endJumps(false);assert(!deckLead())`)
console.log('PASS launch and midair deck prediction from street and crate height')

},
rails(){
const {run,click}=createGame()
run('fresh(true);p.talk=true;journal()')
click('Стежка над двором');click('На крилах');click('На платформи')
run(`function ride(){
 for(let i=0;i<4;i++){
  const goal=route()[0]
  angle=Math.atan2(p.x-glideX(i,training.railTime+.85),p.z-goal.z)
  joy=[0,-1];advance(i?12:5);leap();assert(airborne)
  const before=goal.x
  assert(forecastJump()&&goal.x===before)
  for(let n=0;n<110&&airborne;n++){
   if(Math.abs(p.z-goal.z)<.38)joy=[0,0]
   advance(1)
  }
  assert(training.hits===i+1,'miss '+i+' '+p.x+' '+p.z)
  joy=[0,0];advance(34)
  if(i<3){
   const rel=p.x-goal.x;advance(65)
   assert(Math.abs(rel-(p.x-goal.x))<.015)
  }
 }
 assert(paused&&!training&&p.glideBest===4&&p.coins===35&&!p.jumpBest)
}
ride()`)
click('Повторити');run('ride();assert(unpack(bundle(p)).glideBest===4)')
click('Повторити');run('trainingMenu()');click('Завершити спробу')
run('assert(!training&&p.coins===35)')
console.log('PASS moving platforms, carry, forecast, four jumps, record and return')

},
beatArt(){
const {run,buttons,sandbox}=createGame()
const create=sandbox.document.createElement
sandbox.document.createElement=tag=>{
 const node=create(tag)
 if(tag==='button')node.insertBefore=c=>node.skin=c
 return node
}
run('fresh(true);playDrums(false)')
for(let i=0;i<6;i++){
 const n=run('rhythm.seq[rhythm.index]')
 const pads=buttons.slice(0,3)
 assert.deepEqual(pads.map(b=>b.skin.glowing),[0,1,2].map(k=>n===k))
 assert(pads[n].skin.getContext('2d').getImageData(120,120,1,1).data[3]>0)
 pads[(n+1)%3].click()
 assert.strictEqual(run('rhythm.index'),i)
 assert(pads[n].skin.glowing)
 pads[n].click()
}
assert(run('rhythm===null&&p.drums[0]===1'))
console.log('PASS projected pads, wrong and correct taps, practice completion')

},
handTool(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.items.push('crossbow');p.weapon='crossbow';p.job=4;p.wood=2;p.work3D=true;p.track='guild'
go('work');assert(handTool()==='empty');p.z=-4;p.x=0;advance(1);interact()
advance(60);paint();assert(handTool()==='mallet')
p.x=2;p.z=-.25;advance(1);interact()
advance(60);paint();assert(handTool()==='ladle')
settings.motion=1;station.usedTool=station.tools.rack;station.usedAt=ticks;advance(14);paint();assert.equal(station.shuttle.z,2.82)
leave();assert(p.weapon==='crossbow'&&handTool()==='crossbow')
go('store');assert(handTool()==='empty');leave();assert(p.weapon==='crossbow')`)
console.log('PASS hammer, ladle, reduced motion and returning weapon on exit')

},
floor(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;p.herbs=p.wood=15;go('work')
function approachCraft(){
 const dest=activeTool()
 assert(dest&&route()[0]===dest)
 let n=0
 for(;near!==dest&&n<850;n++){
  if(n%12===0){
   const path=findPath(dest),next=path.find(point=>dist(point,p)>.44)||dest
   angle=Math.atan2(p.x-next.x,p.z-next.z)
  }
  joy=[0,-1];advance(1)
 }
 joy=[0,0];assert(near===dest,'stuck at '+p.job+' '+p.x+','+p.z+' going to '+dest.name)
 paint();interact()
}`)
for(let j=0;j<7;j++){
 run('orderCard('+j+')');click('Виготовити в 3D')
 run(`const startStock${j}=[p.wood,p.herbs];approachCraft();assert(unpack(bundle(p)).work3D&&workDone(${j})===1)
 approachCraft();assert(workDone(${j})===2);approachCraft();assert(p.packed&&!p.work3D)
 assert(p.wood===startStock${j}[0]-guild[${j}][1]&&p.herbs===startStock${j}[1]-guild[${j}][2])`)
 click('Вести до лавки')
 run("leave();go('store');p.x=station.x;p.z=station.z+1.3;delivery()")
 click('Віддати пакунок');click('До гри');run("leave();go('work')")
}
run("assert(isMaster()&&unpack(bundle(p)).seals.length===7)")
console.log('PASS walking to 21 physical recipe steps, seven deliveries and mastery')

},
apples(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;const origApple=[p.x,p.z,p.coins,p.pots,p.herbs];journal()`)
click('Яблука Рути');click('До саду')
run(`function playFruit(fail=false,late=false){
 let n=0,bounced=false
 while(training&&n++<4500){
  const t=training,dx=t.mark.x-p.x,dz=t.mark.z-p.z,d=Math.hypot(dx,dz)
  const hold=late&&t.index===0&&!t.bounce
  if(t.bounce)bounced=true
  joy=[0,0]
  if(!fail&&!t.fruit.hidden&&d>(hold?1.43:.28))joy=[dx/d,dz/d]
  advance(1)
 }
 assert(!training&&n<4500)
 if(late)assert(bounced)
 assert.deepEqual([p.x,p.z],origApple.slice(0,2))
}
playFruit(true);assert(!p.appleBest&&p.coins===origApple[2])`)
click('Повторити')
run('playFruit(false,true);assert.equal(p.appleBest,7);assert.equal(p.coins,origApple[2]+18);assert.equal(p.pots,origApple[3]+1)')
click('Повторити');run('playFruit();assert(unpack(bundle(p)).appleBest===7&&p.coins===origApple[2]+23&&p.herbs===origApple[4]+2&&p.pots===origApple[3]+1)')
click('Повторити');run('advance(80);menu();const beforePause=training.wait;advance(120);assert.equal(beforePause,training.wait)')
click('Вийти із саду');run('assert(!training&&p.coins===origApple[2]+23&&p.herbs===origApple[4]+2)')
console.log('PASS orchard movement, missed basket, bounce capture, replay income, save, pause and exit')

},
spark(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;const startSpark=p.coins;trainingBook()`)
click('Синя іскра');click('Почати перехоплення')
run(`function roundSpark(fail){
 let n=0
 while(training&&n++<2100){
  if(training.loaded&&!fail){
   paint();assert($('hit').textContent.startsWith('Збити'))
   $('hit').onpointerdown({pointerId:1,preventDefault(){}})
  }
  advance(1)
 }
 assert(!training&&p.hp===100&&!p.windShots&&p.weapon!=='crossbow')
}
held.KeyJ=true;roundSpark(true);assert(!p.sparkWon&&p.coins===startSpark)`)
for(let i=0;i<2;i++){
 click('Повторити');run('roundSpark(false);assert(unpack(bundle(p)).sparkWon&&p.coins===startSpark+15)')
}
click('Повторити');run('menu()');click('Завершити спробу');run('assert(!training&&p.sparkWon)')
console.log('PASS live crossbow drill success, failure, touch input, replay, exit, quest isolation')

},
counterCue(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.weapon="crossbow";p.items.push('crossbow')
const shooterCue=enemies[0],obstacle=crates[0],crossing=enemies[1]
function readyBolt(){
 halt();p.x=0;p.z=4;p.mp=40;p.rot=angle=0;cd=0;inv=0;guard=0;dash=0
 enemies=[shooterCue];crates=[];sites=[];
 Object.assign(shooterCue,{x:0,z:-4,hidden:false,hp:120,cool:10,freeze:2,wind:0})
 bolts=[{x:0,z:-2,t:3,vx:0,vz:5,owner:shooterCue}]
}
readyBolt();paint();assert($('hit').textContent.includes('Збити'));assert(counterWindow()===bolts[0])
cd=.2;assert(!counterWindow());cd=0;guard=.2;assert(!counterWindow());guard=0
crates=[obstacle];Object.assign(obstacle,{x:0,z:0,hidden:false});assert(!counterWindow());crates=[]
lock=shooterCue;enemies.push(crossing);Object.assign(crossing,{x:0,z:2,hidden:false});assert(!counterWindow());lock=null
readyBolt();bolts[0].vx=2;assert(!counterWindow());bolts[0].vx=0;bolts[0].t=.16;assert(!counterWindow())
for(let rate of [30,60,90]){
 readyBolt();let score=p.windShots||0;
 assert(counterWindow());combat('hit')
 for(let j=0;j<rate*.45;j++)move(1/rate)
 assert.equal(p.windShots,score+1);assert(!bolts.length&&p.mp>=52&&p.hp===100&&shooterCue.hp===120);paint()
 assert(!$('hit').textContent.includes('Збити'))
}
`)
console.log('PASS projectile cue with cover, crossing targets, cooldown and live intercepts at 30/60/90 Hz')

},
touchTrials(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;p.lessons=[2];beginFalcon()
const actionBtn=$('hit'),tapTrial=()=>actionBtn.onpointerdown({pointerId:2,preventDefault(){},pointerType:'touch'})
assert(actionBtn.textContent.startsWith('Стрибок'));tapTrial();advance(14);paint()
assert(!pressHit&&!plunge&&airborne&&!falconReady())
advance(17);paint();assert(falconReady()&&actionBtn.textContent.startsWith('Бий зараз'))
tapTrial();advance(90);assert(!training&&p.falcon&&!pressHit)
`)
click('До гри')
run(`p.vault.prize=true;startBells();settings.hand=0;settings.autoRun=1;settings.floatPad=1
const fp=(type,y)=>$('fx')['on'+type]({pointerId:9,pointerType:'touch',type,clientX:56,clientY:y})
let activeFinger=false,passBell=-1
for(let i=0;i<3500&&training;i++){
 const b=training.bells[training.hits],x=b.bob.x
 if(Math.abs(x)>1.45&&x*b.omega>0&&p.z-b.z<1.7)passBell=training.hits
 let push=p.z-b.z>1.55||passBell===training.hits
 if(push&&!activeFinger){fp('pointerdown',240);fp('pointermove',191)}
 if(!push&&activeFinger)fp('pointerup',191)
 activeFinger=push;advance(1)
}
assert(!training&&p.bellBest===0&&!stickRun&&!joy[1])
`)
console.log('PASS two taps for Falcon and touch-only stick for clean vault route')

},
falcon(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;beginFalcon();assert(!training);p.lessons=[2];const startCoins=p.coins,startPlanks=p.wood; journal()`)
click('Сокіл над двором');click('На поміст')
run('assert(training.falcon&&support());leap();advance(2);combat("hit");advance(90);assert(!training&&!p.falcon&&p.coins===startCoins&&p.wood===startPlanks)')
for(let i=0;i<2;i++){
 click('Повторити')
 run(`leap();advance(33);paint();assert(canDiveHigh());combat("hit");advance(90);assert(!training&&p.falcon&&p.coins===startCoins+25&&p.wood===startPlanks);assert(unpack(bundle(p)).falcon)`)
}
click('Повторити');run('menu()');click('Завершити спробу');run('assert(!training&&p.falcon)')
console.log('PASS two-dummy dive, early impact, single payout, exit and saved mastery')

},
highDive(){
const {run}=createGame()
run(`fresh(true);p.talk=true;
const diveFoe=enemies[0],ledgeDive=crates[0]
enemies=[diveFoe];crates=[ledgeDive];sites=[]
function dive(high,distance,hz){
 halt();p.x=p.z=0;p.mp=100;bonus=cd=0;
 Object.assign(diveFoe,{x:0,z:-distance,hidden:false,hp:500,freeze:0,sentry:false,boss:false})
 Object.assign(ledgeDive,{x:0,z:high?0:3.8,hidden:false});p.crateLife[ledgeDive.n]=3
 altitude=high?crateTop:0;leap()
 for(let i=0;i<hz&&rise>0;i++)gravity(1/hz)
 combat('hit');assert(plunge);const expected=plungeRadius()
 for(let i=0;i<hz&&airborne;i++)gravity(1/hz)
 assert(!airborne&&wave&&expected===wave.radius&&p.mp===84)
 assert(!high||ledgeDive.hidden)
 return 500-diveFoe.hp
}
for(const hz of [30,60,90]){
 const base=dive(false,2,hz)
 assert(base>0&&wave.radius===2.65);assert.equal(dive(false,3,hz),0)
 const boosted=dive(true,3,hz)
 assert( Math.abs(boosted-base*1.3)<1&&wave.radius>3.34)
 assert.equal(dive(true,3.5,hz),0)
 assert.equal(dive(false,2,hz),base)
}
`)
console.log('PASS elevated plunge, normal jump, preview radius, crate and damage at 30/60/90 Hz')

},
samples(){
const {run}=createGame()
run(`fresh(true);p.talk=true;go("work")
assert(station.samples.every(a=>a.hidden))
for(let j=0;j<7;j++){
 p.job=j;p.packed=false;p.workSteps=guild.map((v,n)=>j===n?2:0)
 paint();assert.equal(station.samples.filter(a=>!a.hidden).length,1)
 assert(!station.samples[j].hidden&&station.name.includes("2/3"))
}
p.packed=true;paint();assert.equal(station.name,"Виріб готовий")
p.job=-1;p.packed=false;paint();assert(station.samples.every(a=>a.hidden))
leave();go("store");paint();assert(!station.samples&&station.parcel.hidden);p.job=3;p.packed=true;paint();assert(!station.parcel.hidden&&station.name.includes('13 мон.'))`)
console.log('PASS seven workshop models, progress, packed item and empty counter')

},
workshop(){
const game=createGame,h=game(),{run,click}=h
run(`fresh(true);p.talk=true;p.wood=3;p.herbs=3;go('work');p.x=station.x;p.z=station.z+1.35;orderCard(3)`)
click('Почати роботу');click('Розім’яти глину');click('Подивитися рецепт');click('Продовжити роботу · крок 2')
click('Випалити кухоль');run('assert(workDone(3)===1)')
click('Витягнути стінки');click('Відійти')
run('assert(p.wood===3);orderCard(1)');click('Почати роботу');click('Подрібнити трави')
const b=game(h.storage);b.click('Продовжити')
b.run(`assert(workDone(1)===1&&workDone(3)===2);assert(!unpack(bundle({...p,workSteps:[7]})))
if(!room)go('work');p.x=station.x;p.z=station.z+1.35;orderCard(3)`)
b.click('Продовжити роботу · крок 3');b.click('Випалити кухоль')
b.run('assert(p.wood===2&&p.packed&&workDone(3)===0&&workDone(1)===1);assert(unpack(bundle(p)).workSteps[1]===1)')
console.log('PASS recipe review, wrong step, parallel orders, resume after reload and single debit')

},
crests(){
const h=createGame(),{run,click}=h
run(`fresh(false);p.talk=true;p.vault.prize=true;p.bellBest=1;p.windBest=6;p.lessons=[8];assert(!validDye(14)&&!validDye(15))
p.bellBest=0;p.windBest=5;dyes()`)
for(const [n,title] of [[14,'Тиша бронзи'],[15,'Срібна стріла']]){
 click(title);run('assert(validDye(p.dye)==='+n+');paint()')
 const restored=createGame(h.storage);restored.click('Продовжити')
 restored.run('assert(p.dye==='+n+');paint()')
}
console.log('PASS bronze and silver embroidery, thresholds, equipment and restore')

},
stick(){
const {run}=createGame()
run(`fresh(true);p.talk=true;
const padStyle=$('pad').style;padStyle.setProperty=(k,v)=>padStyle[k]=v
function dragAt(type,x,y){let e={type,pointerId:4,pointerType:'touch',clientX:x,clientY:y};$('fx')['on'+type](e)}
for(const hand of [0,1])for(const stroke of [0,1,2])for(const floatPad of [0,1]){
 Object.assign(settings,{hand,stroke,floatPad,autoRun:1});
 let x=hand?450:70,s=stickScale();
 dragAt('pointerdown',x,200)
 dragAt('pointermove',x,195);assert.equal(Math.hypot(...joy),0)
 dragAt('pointermove',x,200-(42*s+6)/2);assert(Math.abs(joy[1]+.3875)<.001)
 dragAt('pointermove',x+57*s,200);assert.equal(padStyle['--sprint'],'180deg');assert(!stickRun&&joy[0]>.999)
 dragAt('pointermove',x+75*s,200);assert(stickRun&&padStyle['--sprint']==='360deg')
 dragAt('pointermove',x+62*s,200);assert(stickRun)
 dragAt('pointermove',x+54*s,200);assert(!stickRun)
 dragAt('pointermove',x,100);assert(stickRun)
 dragAt('pointercancel',x,100);assert(!stickRun&&!joy[0]&&!joy[1])
}
`)
console.log('PASS precise walking, sprint thresholds, both hands, floating stick and cancellation')

},
bells(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;const originalPos=[p.x,p.z],gold0=p.coins;p.vault.prize=true;p.vault.lit=[0,1];p.vault.dead=[0,1,2];journal()`)
click('Хід маятників');click('Увійти')
run(`function traverse(hit){
 let n=0,pass=-1;
 while(training&&n++<4000){
  const t=training,b=t.bells[t.hits],x=b.bob.x;
  if(p.z-b.z<1.45&&(hit?Math.abs(x)<.86&&x*b.omega<0:Math.abs(x)>1.35&&x*b.omega>0))pass=t.hits;
  joy=[0,p.z-b.z>1.43||pass===t.hits?-1:0];advance(1);
  if(hit&&t.misses){assert.equal(p.z,b.z+2.34);assert.equal(p.hp,t.origin.hp);return}
 }
 assert(!training&&!hit,'stuck '+p.z+' '+training?.misses)
}
traverse(true);menu()`)
click('Продовжити')
run('traverse(false);assert.equal(p.coins,gold0+24);assert.equal(p.bellBest,1)')
for(let k=0;k<2;k++){
 click('Повторити')
 run('traverse(false);assert.equal(p.coins,gold0+36);assert.equal(unpack(bundle(p)).bellBest,0)')
}
click('Повторити');run('menu()');click('Вийти з випробування')
run('assert.deepEqual([p.x,p.z],originalPos);assert(!training&&p.vault.prize)')
click('До гри');run('near=stairs;interact()');click('✓ Хід маятників');click('До гри');run('milestones()');click('✓ Хід маятників · 2/2');click('До маятників');click('Увійти');run('assert(training.bells)')
console.log('PASS three swinging bells, impact reset, clean bonus, replay and exit')

},
flinch(){
const {run}=createGame()
run(`fresh(true);p.talk=true;settings.motion=0
const actor=enemies[0];actor.x=p.x+2;actor.z=p.z;actor.dir=0
impulse(actor,p,7);ticks+=.08
let pose=hitPose(actor);assert(pose.x>.15&&Math.abs(pose.z)<.001&&pose.drop>0)
actor.dir=Math.PI/2;pose=hitPose(actor);assert(Math.abs(pose.x)<.001&&pose.z>.15)
const x=actor.x,z=actor.z;paint();assert(actor.x===x&&actor.z===z)
settings.motion=1;assert(!hitPose(actor));paint()
settings.motion=0;ticks+=.3;assert(!hitPose(actor))
`)
console.log('PASS directional impact, rotation, decay, stable position, reduced motion')

},
sight(){
const {run}=createGame()
run(`fresh(true);assert(!flightEstimate(enemies[0]));p.lessons=[8];beginLesson(8,true)
const e=enemies[0],steps=new Set();
for(let i=0;training&&i<4300;i++){
 const f=flightEstimate(e)
 if(f?.ready){
  paint();steps.add(training.hits);combat('hit')
  const shot=bolts.at(-1),dt=dist(e,p)/19
  assert(Math.abs(shot.x+shot.vx*dt+shot.drift*dt*dt*.5-f.impact)<.001)
  assert(Math.abs(railX(training.rail+dt)-f.target)<.001)
 }
 advance(1)
}
assert(!training&&steps.size===5&&p.windBest===5)
`)
console.log('PASS sight and physics agree, five moving targets with crosswind')

},
targeting(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.x=p.z=p.rot=0
const [a,b]=enemies,[wall,second]=crates;crates=[wall]
Object.assign(a,{x:0,z:-3.1,hidden:false});Object.assign(b,{x:4,z:0,hidden:false});Object.assign(wall,{x:0,z:-1.5,hidden:false})
combat('cast');assert(bolts.pop().to===b)
p.weapon='crossbow';combat('hit');assert(bolts.pop().vx>18)
assert(autoTarget(true,true)===a)
Object.assign(second,{x:0,z:-2.55,hidden:false});crates.push(second)
assert(autoTarget(true,true)===b)
second.z=0;altitude=crateTop;assert(autoTarget(true,true)===a);altitude=0;second.z=-2.55
lock=a;assert(autoTarget(true)===a);lock=null
a.z=-2.1;b.x=2.3;wall.z=-1;crates=[wall];p.weapon='';p.rot=cd=swing=0
combat('hit');assert(Math.abs(p.rot+Math.PI/2)<.01)
b.hidden=true;assert(autoTarget(true)===a);a.hidden=true;assert(!autoTarget(true))
`)
console.log('PASS auto aim, cover count, lock priority, spell, sword and bolt direction')

},
camp(){
const game=createGame,h=game(),{run}=h
run(`fresh(true);p.talk=true;for(const e of enemies){e.hidden=true;p.dead.push(e.n)}
p.x=0;p.z=2;angle=.7;leap();advance(12);assert(airborne)
saveOnExit();assert(p.camp&&p.camp[3]===2)
p.x=1;p.z=3;airborne=false;altitude=crateTop;menu();assert(p.camp[2]===0)
`)
const other=game(h.storage);other.click('Продовжити')
other.run(`assert(p.x===0&&p.z===2&&Math.abs(angle-.7)<.001)
p.i=1;airborne=true;recordCamp();assert(!p.camp)
p.i=0;p.below=true;p.camp=[0,0,0,2,0,0];recordCamp();assert(!p.camp)
`)
console.log('PASS jump checkpoint, page exit, crate pause, position, yaw and chapter isolation')

},
frames(){
const {run}=createGame()
run(`fresh(true);settings.adaptive=0
function pace(dt,count){for(let j=0;j<count;j++)frameBudget(dt)}
pace(.2,17);assert(pacing.factor===1&&pacing.report.ms===200&&pacing.report.fps===5)
menu();pace(.5,30);assert(pacing.report.ms===200);configure(false)
assert($("panel").html.includes("Версія "+gameVersion)&&$("panel").html.includes("200 мс"))
resume();settings.adaptive=1;pace(.05,46);assert(pacing.factor<1)
pace(1/60,370);assert(pacing.factor===1&&pacing.report.fps===60)
document.hidden=true;pace(.7,40);assert(pacing.report.fps===60)
`)
console.log('PASS frame time, real slow frames, pause exclusion and adaptation')

},
lettermap(){
const {run,click}=createGame()
run(`fresh(true);p.i=2;enter();p.talk=true;paint();journal()
const plan=document.createElement('canvas');plan.getBoundingClientRect=()=>({left:15,top:20,width:400,height:175})
drawPlan(plan,npc);plan.onclick({clientX:15+(400-(satchel.z+1)*21)/2,clientY:20+(175+satchel.x*21)/2})`)
click('Сумка листоноші')
run('assert(mapPin.goal===satchel);menu()');click('Здобутки подорожі');click('Лист без адреси');click('Показати шлях')
run('assert(!mapPin&&!paused&&p.track==="post"&&route()[0]===satchel&&windGuide.goal===satchel)')
console.log('PASS map envelope, quest pin and achievement route')

},
post(){
const create=createGame
for(const support of [true,false]){
 const h=create(),{run,click}=h
 run('fresh(true);assert(satchel.hidden);p.i=1;enter();p.talk=true;journal()')
 click('Лист без адреси')
 run(`assert(route()[0]===satchel);p.x=3.8;p.z=12;advance(1);paint();assert(near===satchel);interact()`)
 click('Віднести Луці')
 run(`assert(p.post===1&&satchel.hidden&&route()[0]===bench);go('work');p.x=keeper.x;p.z=keeper.z+1.1;advance(1);assert(near===keeper);interact()`)
 click('Передати Корнію')
 run('assert(p.post===2&&route()[0]===exitDoor);leave();assert(route()[0]===shop)')
 const b=create(h.storage);b.click('Продовжити')
 b.run(`assert(p.post===2&&route()[0]===shop);go('store');p.x=keeper.x;p.z=keeper.z+1.1;advance(1);interact()`)
 const old=b.buttons[support?1:0]
 old.onclick();old.onclick()
 b.run('assert(p.post==='+ (support?4:3)+'&&p.coins==='+ (support?22:38)+'&&p.pots==='+ (support?6:3)+'&&p.errand===0&&postEnding()&&unpack(bundle(p)).post===p.post)')
}
console.log('PASS found letter, both deliveries, reload, choices, single payout and epilogue')

},
guide(){
const {run}=createGame()
run(`fresh(true);const labelButton=$('goal')
function pressGoal(t,x=0,cancel=false){
 const a={pointerId:8,clientX:80,clientY:96,button:0,timeStamp:50}
 labelButton.onpointerdown(a)
 if(cancel){labelButton.onpointercancel(a);return}
 labelButton.onpointerup({...a,timeStamp:50+t,clientX:80+x});labelButton.onclick({detail:1})
}
pressGoal(600);assert(!paused&&windGuide.goal===npc);windGuide=null
pressGoal(510,40);assert(!windGuide&&!paused);pressGoal(500,0,true);assert(!windGuide&&!goalPress)
pressGoal(150);assert(paused&&journalOpen);resume()
onkeydown({code:"KeyG"});assert(windGuide.goal===npc)
windGuide=null;combat('hit');assert(windGuide.goal===npc)
p.talk=true;windGuide=null;pressGoal(550);assert(windGuide.goal===objective())
`)
console.log('PASS long press, drag, tap, cancel, G and pre-dialogue route')

},
loot(){
const {run}=createGame()
run(`fresh(true);p.talk=true;let victim=enemies[0];hurt(victim,500,5);hurt(victim,500,5)
assert(p.coins===14&&p.herbs===1&&p.xp===15)
assert(effects.filter(a=>a.vanish).length===1&&effects.find(a=>a.vanish).text.includes('+4 мон.'))
advance(33);paint();settings.motion=1;paint();advance(95);assert(!effects.some(a=>a.vanish))
p.plus=true;hurt(enemies[1],500,5);assert(p.coins===22&&effects.find(a=>a.vanish).text.includes('+8 мон.'))
`)
console.log('PASS visible rewards, double hit protection, NG+, reduced motion and expiry')

},
goals(){
const {run,click,buttons}=createGame()
run('fresh(true);p.talk=true;menu()')
click('Здобутки подорожі')
require('assert').equal(buttons.length,21)
for(const [title,link,begin,flag,exit] of [
 ['Перлина броду','До річки','До річки','fishing','endFish'],
 ['Спіле яблуко','До саду','До саду','orchard','endOrchard'],
 ['Вільний політ','До платформ','На платформи','glide','endJumps']
]){
 click(title);click(link);click(begin);run('assert(training.'+flag+');'+exit+'();resume();milestones()')
}
click('Хід маятників');require('assert').equal(buttons.length,2);click('Назад')
click('Крила ластівки');click('До стежки');click('Почати стрибки')
run('assert(training.course);endJumps();resume();go("work");milestones()')
click('Крила ластівки');require('assert').equal(buttons.length,2)
click('До гри');run('leave();milestones()');click('Поперечний вітер');click('На стрільбище')
run('assert($("panel").html.includes("Стрільбище"));milestones()')
click('Багряна гроза');click('Викликати Дзвінкого')
run('assert($("panel").html.includes("Дзвінкий"))')
console.log('PASS achievements, prerequisites, safe indoor state and direct links')

},
dyes(){
const h=createGame(),{run,click}=h
run(`fresh(true);dyes();assert([11,12,13].every(n=>!validDye(n)))
p.jumpBest=5;assert(!validDye(12))
p.i=1;p.orbit=[0,0,0];p.items.push('star');p.vault.prize=true
p.watchWon=p.stormWon=p.duelWon=p.mirrorWon=p.thunderWon=p.relayWon=true;p.jumpBest=4
enter();assert(save());dyes()`)
for(const [n,label] of [[11,'Полярне сяйво'],[12,'Крила ластівки'],[13,'Багряна гроза']]){
 click(label)
 run('assert(validDye(p.dye)==='+n+'&&unpack(bundle(p)).dye==='+n+');paint()')
}
const other=createGame(h.storage);other.click('Продовжити')
other.run('assert(p.dye===13&&validDye(12)===12&&validDye(11)===11);dyes()')
console.log('PASS retroactive cloak unlocks, locked states, equipment and reload')

},
help(){
const {run,click,buttons}=createGame()
click('Керування')
const sections=buttons.slice(0,-1).map(b=>b.textContent)
require('assert').equal(sections.length,8)
for(const section of sections){click(section);run('assert(paused)');click('Назад')}
click('Назад');click('Керування');click('Телефон')
run('assert($("panel").html.includes("ліворуч для руху"));settings.hand=1;help(true,1);assert($("panel").html.includes("праворуч для руху"))')
click('До початку');run('fresh(true);menu()');click('Керування');click('Геймпад');click('До гри')
run('assert(!paused)')
console.log('PASS help navigation from title and pause, mirrored touch guidance')

},
tempo(){
const {run,sandbox,click}=createGame()
let clock=0;sandbox.performance={now:()=>clock}
run(`fresh(true);rhythmMenu()`)
click('5 секунд')
clock+=60000
run(`const firstBeat=rhythm
function correct(){strikeDrum(rhythm.seq[rhythm.index],rhythm)}
correct();assert(firstBeat.index===1&&firstBeat.retries===0&&!firstBeat.waiting)
freezeBeat(true)`)
clock+=8000
run('correct();assert(firstBeat.index===1);freezeBeat(false);tickBeat(firstBeat);assert(!firstBeat.waiting)')
clock+=5050
run('correct();assert(firstBeat.retries===1&&firstBeat.index===2)')
click('Далі без таймера')
run(`assert(!firstBeat.timed&&firstBeat.index===2&&$('beatMeter').hidden)
while(rhythm)correct();assert(p.coins===18&&p.drums[0]===1)
playDrums(true,3000);correct()`)
clock+=3100
run(`tickBeat(rhythm);assert(rhythm.waiting);while(rhythm)correct();assert(p.coins===22&&p.drums[0]===3)
playDrums(false);while(rhythm)correct();assert(p.coins===22)`)
console.log('PASS first input, hidden tab, late frame, untimed switch and one-time bonuses')

},
portraits(){
for(const female of [true,false]){
 const h=createGame(),{run,click}=h
 run(`const buildNode=document.createElement
 document.createElement=(tag)=>{const b=buildNode(tag);b.prepend=c=>b.portrait=c;return b}`)
 click('Нова подорож')
 const cards=h.buttons.slice(0,2).map(b=>b.portrait)
 const a=require('assert')
 a(cards.every(c=>c&&c.width>220&&c.height>300))
 a(!cards[0].toBuffer('image/png').equals(cards[1].toBuffer('image/png')))
 click(female?'Учениця':'Учень')
 run('assert(p.f==='+female+');paint();assert(save())')
 const h2=createGame(h.storage)
 h2.click('Продовжити')
 h2.run('assert(p.f==='+female+');equipment()')
}
console.log('PASS distinct 3D portraits, both character choices, reload and wardrobe')

},
bossrun(){
const {run,click}=createGame()
run(`fresh(true);p.talk=true;p.watchWon=p.duelWon=p.thunderWon=p.stormWon=p.mirrorWon=p.vault.prize=true;p.vault.lit=[0,1];relayCard()
function clearDuel(){
 for(let f=0;f<90*90&&!paused;f++){
  const e=enemies[1],d=dist(e,p),t=training,shielded=t.thunder&&t.runes||t.mirror&&t.glass;
  const bolt=imminentLightning()
  if(t.mirror&&t.glass&&mirrorCue()==='Вітер зараз!')castGust()
  if(p.hp<43&&p.pots)combat("heal")
  if(bolt&&bolt.t<.2)combat('dodge',[1,0])
  else if(e.pulse&&!e.pulse.passed&&arrival(e.pulse)<.32)leap()
  else if(!bolt||bolt.t>.8){
   if(combatWarnings().some(a=>a.eta<.22)&&inv<=0)combat('guard')
  }
  const delta=Math.atan2(e.x-p.x,e.z-p.z)-angle;
  joy=d>1.19&&!(t.mirror&&t.glass)?[Math.sin(delta),Math.cos(delta)]:[0,0]
  if(!airborne&&!shielded&&d<2.5&&!(e.pulse&&!e.pulse.passed&&arrival(e.pulse)<.54))combat("hit")
  advance(1)
 }
 if(training)throw Error(JSON.stringify({hp:p.hp,left:enemies[1].hp,stage:training.relay.stage,runes:training.runes,glass:training.glass}))
}`)
click('Розпочати серію')
for(let i=0;i<3;i++){run('clearDuel()');if(i<2)click('Наступний бій')}
run('assert(p.relayWon&&p.coins===100)')
console.log('PASS three live boss fights, wind reflection and redirected lightning')


},
relay(){
const h=createGame(),{run,click}=h
run(`fresh(true);p.talk=true;assert(!canRelay(p))
p.watchWon=p.stormWon=p.mirrorWon=p.duelWon=p.thunderWon=p.vault.prize=true
p.vault.lit=[0,1];p.hp=63;const priorPots=p.pots;journal()`)
click('Три випробування');click('Розпочати серію')
run(`assert(training.relay.stage===0&&p.pots===2)
function beatRound(){
 advance(4);paint();enemies[1].hidden=true;watchProgress()
}
p.hp=24;p.pots=1;beatRound()`)
click('Наступний бій')
run('assert(training.mirror&&training.glass===3&&p.hp===44&&p.pots===1);beatRound()')
click('Наступний бій')
run('assert(training.thunder&&training.runes===3&&p.hp===64&&p.pots===1);beatRound();assert(!training&&p.hp===63&&p.pots===priorPots&&p.coins===100&&p.relayWon&&unpack(bundle(p)).relayWon)')
click('Ще одна серія');click('Розпочати серію')
for(let n=0;n<3;n++){run('beatRound()');if(n!==2)click('Наступний бій')}
run('assert(p.coins===100);relayCard()');click('Розпочати серію')
run('inv=0;damage(999);assert(paused)');click('Повернутися в історію')
run('assert(!training&&!paused&&p.coins===100&&p.hp===63)')
console.log('PASS simulated relay transitions, carry, reward, replay, defeat and exit')

},
escape(){
const {run}=createGame()
run(`function esc(repeat=false){onkeydown({code:'Escape',repeat,preventDefault(){}})}
fresh(true);p.talk=true;esc();assert(paused);esc(true);assert(paused);esc();assert(!paused)
journal();padMenu(n=>n===1);assert(!paused&&!journalOpen)
startJumps();esc();assert(paused);esc();assert(!paused&&training.course)
endJumps();esc();assert(!paused)
start();esc();padMenu(n=>n===1);assert(paused&&$("ui").hidden)
modal("Крок","",[['Продовжити пригоду',()=>assert.fail('story skipped')]])
esc();padMenu(n=>n===1);assert(paused)
`)
console.log('PASS Escape resume, controller back, training, repeat keys and title safety')

},
sky(){
const {run}=createGame()
run(`fresh(true);p.i=12;enter();p.z=10;p.talk=true;settings.quality=1;settings.adaptive=0
function checkMoon(yaw,tilt){
 angle=yaw;look=tilt;paint()
 const canvas=$('scene'),w=canvas.width,h=canvas.height,f=Math.min(.82*h,1.28*w)
 const y=Math.min((.39+tilt)*h,.932*h-2.76*f/followDistance)
 const d=cos(yaw)+.32*sin(yaw)
 const x=Math.round(w/2+(sin(yaw)-.32*cos(yaw))*f/d)
 const row=Math.round(y-.36*f/d)
 const pixel=canvas.getContext('2d').getImageData(x,row,1,1).data
 assert(pixel[0]===199&&pixel[1]===230&&pixel[2]===254)
}
checkMoon(0,0);checkMoon(.15,.04)
innerWidth=380;innerHeight=770;checkMoon(.3,.06)
for(let a of [-3.1,-1.6,0,1.6,3.1]){angle=a;look=-.13;paint()}
`)
console.log('PASS moon position, yaw, elevation, portrait and backward view')

},
forecast(){
const {run}=createGame()
run(`fresh(true);p.talk=true;startJumps()
function prediction(x,z,sprint){
 angle=0;p.z=4.35;p.x=0;halt();training.hits=0
 joy=[x,z];runHeld=sprint;advance(5);leap();advance(12)
 const guess=forecastJump();assert(guess)
 for(let k=0;k<105&&airborne;k++)advance(1)
 assert(!airborne&&dist(p,guess)<.001&&guess.h===altitude&&guess.onTarget===(training.hits===1))
 return guess.onTarget
}
assert(prediction(0,-1,false));assert(!prediction(.9,-.3,false))
prediction(.14,-.97,true);prediction(0,-.4,false);prediction(0,0,false)
`)
console.log('PASS jump forecasts at walking, sprinting, analog and stationary speeds')

},
jumps(){
const h=createGame(),{run,click}=h
run(`fresh(true);p.talk=true;const homePos=[p.x,p.z];journal()`)
click('Стежка над двором');click('Почати стрибки')
run(`function doCourse(){
 for(let i=0;i<4;i++){
  const goal=route()[0];assert(goal===crates[i]);angle=Math.atan2(p.x-goal.x,p.z-goal.z)
  joy=[0,-1];advance(i?11:5);leap();assert(airborne)
  for(let n=0;n<110&&airborne;n++){if(dist(p,goal)<.35)joy=[0,0];advance(1)}

  assert(training.hits===i+1);joy=[0,0];advance(25)
 }
 assert(paused&&!training&&p.jumpBest===4&&p.coins===30&&p.x===homePos[0]&&p.z===homePos[1])
}
doCourse()`)
click('Повторити');run('doCourse();assert(unpack(bundle(p)).jumpBest===4)')
click('Повторити');run('trainingMenu()');click('Завершити спробу');run('assert(p.coins===30&&!training)')
console.log('PASS four live jumps, replay, exit, saved record, no second reward')


},
ledge(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.x=0;p.z=4;p.rot=angle=0;altitude=crateTop
const ledge=crates[0],other=crates[1],foe=enemies[0]
Object.assign(ledge,{x:0,z:4});Object.assign(other,{x:4,z:4});crates=[ledge,other]
Object.assign(foe,{x:0,z:2.5,hp:200,max:200,cool:10,freeze:10});enemies=[foe]
const hpBox=p.crateLife[ledge.n];assert(cover(p,foe)===ledge&&!heroCover(foe))
combat('hit');advance(14);paint();assert(pBlade.tilt<-.6);assert(foe.hp<200&&p.crateLife[ledge.n]===hpBox)
const after=foe.hp;foe.z=1.55;foe.kx=foe.kz=0;advance(25);combat('hit');advance(14);assert(foe.hp===after)
other.x=0;other.z=2.65;assert(heroCover(foe)===other)
`)
console.log('PASS elevated melee, shorter reach, support protection and second cover')

},
shop(){
const h=createGame(),{run,click}=h
run(`fresh(true);p.talk=true;p.job=2;p.coins=25;go('store');materials()`)
click('Докупити')
run(`assert(p.coins===8&&p.wood===1&&p.herbs===1&&route()[0]===exitDoor)
p.job=1;p.coins=7;p.settlement="gift";materials()`)
click('Докупити')
run(`assert(p.coins===0&&p.herbs===2&&p.wood===1);p.job=4;materials()`)
click('Зібрати матеріали')
run(`assert(!room&&!paused&&route()[0].kind==="wood")
go('store');p.coins=20;materials();localStorage.setItem=()=>{throw Error('no space')}`)
click('Докупити')
run(`assert(paused&&storageMessage)`)
require('assert')(h.buttons.some(b=>b.textContent.startsWith("Зберегти копію")))
console.log('PASS order supplies, partial stock, discount, no money and recovery')

},
tags(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.z=10
const drawn=[],strokeOriginal=ctx.strokeText.bind(ctx)
ctx.strokeText=(s,x,y)=>{if(s==='Майстерня')drawn.push({x,y});strokeOriginal(s,x,y)}
innerWidth=720;innerHeight=405;settings.radar=1;paint()
assert(radarArea&&drawn.length===1&&drawn[0].y-15>radarArea.y+radarArea.r)
settings.radar=0;paint();assert(drawn.length===2&&drawn[1].y<drawn[0].y)
`)
console.log('PASS signed workshop outside minimap, recovery with radar off')

},
slide(){
const {run}=createGame()
run(`fresh(true);p.talk=true
speedX=4;speedZ=3;impulseX=-5;impulseZ=2;slideContact(-1,0)
assert(speedX===0&&speedZ===3&&impulseX===-5&&impulseZ===2)
speedX=3;speedZ=4;slideContact(-3,-4);assert(Math.hypot(speedX,speedZ)<1e-5)
for(const b of [bench,shop]){p.x=b.x;p.z=b.z;solid(p);assert(Math.abs(p.z-b.z)>.84)}
halt();enemies=[];sites=[];crates=[];caches=[];p.x=5.6;p.z=4;impulseX=8
steer(.71,.71,1/90);assert(p.x===5.6&&p.z>4&&!speedX&&!impulseX)
steer(-1,0,1/90);assert(p.x<5.6)
p.x=1;p.z=4;crates=[{x:2,z:4}];speedX=6;speedZ=0;steer(1,0,1/60)
assert(p.x<=1.041&&speedX===0)
`)
console.log('PASS slide, separation, impact, wall reversal and crate')

},
multitouch(){
const {run}=createGame()
run(`fresh(true);p.talk=true;settings.hand=false;paint()
const surface=$('fx'),btn=$('hit')
function finger(type,id,x,y=210){
 surface['on'+type]({pointerType:'touch',type,pointerId:id,clientX:x,clientY:y,button:0})
}
finger('pointerdown',1,70);finger('pointermove',1,106)
const startYaw=angle,initialZoom=zoom
finger('pointerdown',2,300);finger('pointerdown',3,402);finger('pointerdown',4,480)
assert(touches.size===3);finger('pointermove',3,451);assert(zoom<initialZoom&&angle===startYaw)
finger('pointercancel',3,451);finger('pointermove',2,327);assert(angle!==startYaw&&joy[0]>0)
finger('pointerup',2,327);assert(!paused);finger('pointerup',1,106);assert(!touches.size&&!joy[0])
for(const pointerId of [5,6])btn.onpointerdown({pointerId,preventDefault(){}})
btn.onpointerup({pointerId:6});assert(pressHit);btn.onlostpointercapture({pointerId:5});assert(!pressHit)
btn.onpointerdown({pointerId:7,preventDefault(){}});releaseInputs();assert(!pressHit&&!hitPointers.size)
`)
console.log('PASS pinch to pan, joystick, hold attack, release and cancellation')

},
meters(){
const {run}=createGame()
run(`fresh(true);p.talk=true;p.ironBow=true;p.weapon='crossbow';p.charm='star'
const atk=$('hit'),roll=$('dodge')
for(const el of [atk,roll]){
 el.setAttribute=(k,v)=>el[k]=String(v);el.removeAttribute=k=>delete el[k]
}
for(const [x,y] of [[0,0],[1,3],[2,6]]){
 boltCycle=x;starDelay=y;paint();assert(+atk['data-charge']===x&&+roll['data-star']===10*y)
}
assert(atk.textContent.startsWith('Пробій'))
echoCharge=1;paint();assert(!atk['data-charge']);echoCharge=0
p.weapon="";p.charm="";paint();assert(!atk['data-charge']&&!roll['data-star'])
`)
console.log('PASS combat indicators, charge, charm, echo and unequip')

},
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
 assert(!training&&p.windBest&&p.coins===35)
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
star(){
const game=createGame,h=game()
h.run('fresh(true);p.i=1;enter();p.talk=true;p.orbit=[0,0,0];skyMenu()');h.click('Забрати');h.click('Одягти')
h.run(`assert(p.charm==='star'&&unpack(bundle(p)).charm==='star')
const [first,second]=enemies,block=crates[0];crates=[block];sites=[];p.x=0;p.z=4
Object.assign(first,{x:1,z:4,hp:80,max:80})
Object.assign(second,{x:0,z:2,hp:80,max:80})
block.x=0;block.z=3
combat('dodge',[0,1]);assert(starTrap);paint();stepStar(.25);assert(first.hp===59&&second.hp===80);paint()
stepStar(.25);assert(first.hp===59);stepStar(.2);assert(!starTrap);plantStar();assert(!starTrap);stepStar(6);plantStar();assert(starTrap);stepStar(3);assert(!starTrap)
`)
console.log('PASS star unlock, export, cover, damage, cooldown, expiry')
},
reflex(){
const {run}=createGame()
run(`fresh(false);p.talk=true;p.x=0;p.z=3;inv=guard=0;crates=[];
const a=enemies[0];Object.assign(a,{x:0,z:2,wind:.32,total:.94,mark:{x:0,z:3}});
assert(reactionScale()===1);settings.reflex=1;assert(reactionScale()===.65);settings.reflex=2;paint();assert($('danger').textContent.startsWith('◷'));assert(reactionScale()===.4)
guard=.55;assert(reactionScale()===1);guard=0;a.wind=0
const arrow={x:1,z:1,vx:0,vz:5,t:3};bolts=[arrow];assert(reactionScale()===1);arrow.x=0;assert(reactionScale()===.4)
crates=[{x:0,z:2}];assert(reactionScale()===1);bolts=[]
a.lastShadow=true;a.marks=[{x:0,z:3,t:.3,r:1.6}];assert(reactionScale()===.4);inv=.7;assert(reactionScale()===1)
inv=0;a.lastShadow=false;a.pulse={x:0,z:2,wait:.1,r:0};assert(reactionScale()===.4);airborne=true;assert(reactionScale()===1)
`)
console.log('PASS reflex options, coverage, invulnerability, projectile, lightning and pulse')
},
gpu(){
const assert=require('assert'),{run,el,sandbox}=createGame()
let uploads=0
const mock=new Proxy({isContextLost:()=>false,getShaderParameter:()=>true,getProgramParameter:()=>true,getUniformLocation:()=>1,checkFramebufferStatus:()=>1,FRAMEBUFFER_COMPLETE:1,bufferData:(key,data)=>{assert(data.length>1000&&data.every(Number.isFinite));uploads++}},{get:(o,key)=>o[key]??(()=>{})})
el.world.getContext=()=>mock
sandbox.location.search=''
run('initRenderer();fresh(true);assert(gpu);p.talk=true;p.z=6;paint()')
for(let i=0;i<3;i++){
 el.world.webglcontextlost({preventDefault(){}})
 run('assert(!gpu);paint();assert(!document.getElementById("scene").hidden);go("work");paint()')
 sandbox.innerWidth=400+25*i;sandbox.innerHeight=580;run('paint();leave();paint()')
 el.world.webglcontextrestored()
 run('assert(gpu&&p.z===6);paint()')
}
assert(uploads>=6)
sandbox.innerWidth=0;run('paint()')
console.log('PASS simulated WebGL loss, software room, resize, restored mesh submissions')
},
ward(){
const {run,click}=createGame()
run('fresh(true);menu()');click('Оборона знаків');click('Увімкнути')
run(`assert(p.wardMode&&unpack(bundle(p)).wardMode)
p.talk=true;enemies.forEach(e=>e.hidden=true)
const first=objective();p.x=first.x;p.z=first.z+1.43;advance(2);interact();assert(ward);advance(181);assert(!ward&&p.hp===88&&p.done.length===0)
advance(70);interact();assert(ward);held.KeyS=true;advance(47);held={};assert(!ward)
halt();p.x=first.x;p.z=first.z+1.43;advance(1);interact();advance(140);swing=.25;paint();assert(near===first&&$("use").hidden&&!$("jump").disabled)
navigator.getGamepads=()=>[{index:0,mapping:"standard",axes:[0,0,0,0],buttons:Array.from({length:17},(_,i)=>({pressed:i===0}))}]
sampleController(1/90);assert(airborne&&!swing);advance(140)
assert(!ward&&p.done.length===1&&p.coins===18&&p.hp===88)
finishSite(first,true);assert(p.coins===18);menu()`)
click('Оборона знаків');click('Повернути звичайний')
run('assert(!p.wardMode);near=objective();interact();assert(p.coins===21&&p.done.length===2)')
console.log('PASS opt in, miss, leave circle, jump, one reward, opt out')
},
walk(){
const game=createGame,h=game(),{run,click,buttons}=h
run(`fresh(true)
function walkScene(){
 const chapter=p.i
 let prev=null,stuck=0,waypoint
 for(let step=0;step<2100&&!paused&&chapter===p.i;step++){
  const target=!p.talk?npc:objective()||find()||gate
  if(near===target&&!target.max&&!airborne&&(p.i!==10||p.mp>=30||target===gate||target===npc)){
   interact();if(paused||chapter!==p.i)break
  }
  let e=find()
  if(p.talk){
   if(p.hp<39&&p.pots)combat('heal')
   const alert=combatWarnings()[0],mark=imminentLightning()
   if(mark?.t<.23)combat('dodge')
   else if(alert?.eta<.32&&guardCD<=0)combat('guard')
   if(e&&dist(p,e)<2.42&&!(e.boss&&objective()))combat('hit')
   else if(e&&dist(p,e)<12&&!(e.boss&&objective())&&p.mp>= (p.i===10&&objective()?60:26)&&spell<=0)combat('cast')
  }
  if(prev!==target||step%5===0||!waypoint||dist(p,waypoint)<.29){
   const path=findPath(target)
   waypoint=path.find(q=>dist(q,p)>.29)||target;prev=target
  }
  const u=waypoint.x-p.x,v=waypoint.z-p.z,d=Math.max(.1,Math.hypot(u,v))
  joy=[(u*cos(angle)-v*sin(angle))/d,(u*sin(angle)+v*cos(angle))/d]
  let before={x:p.x,z:p.z}
  advance(6)
  stuck=dist(before,p)<.021?stuck+1:0
  if(stuck>12&&p.talk&&crates.some(c=>!c.hidden&&dist(c,p)<2.1))combat('hit')
  if(stuck>90||step===2099)throw Error(JSON.stringify({chapter,step,x:p.x,z:p.z,g:[target.name,target.x,target.z],h:p.hp,m:p.mp,d:p.done,waypoint,e:e&&[e.x,e.z,e.hp],near:near?.name}))
 }
 joy=[0,0]
 return [p.i,p.hp,p.pots,p.coins,Math.round(ticks)]
}`)
for(let r=0;r<60;r++){
 const state=run('walkScene()')
 if(!run('paused'))continue
 const row=buttons.find(b=>/^(Верба|У дорогу|Віддати книгу|Продовжити без|Вимовити ім|Підвестися|Повернутися до бою)/.test(b.textContent))
 if(!row)throw Error(buttons.map(b=>b.textContent))
 row.onclick()
 if(run('p.end===0')){console.log('PASS full campaign by movement');return}
}
throw Error('Did not finish')
},
}
const names=process.argv.length>2?process.argv.slice(2):Object.keys(suites)
for(const name of names){
 assert(Object.hasOwn(suites,name),'Unknown suite '+name)
 suites[name]()
}

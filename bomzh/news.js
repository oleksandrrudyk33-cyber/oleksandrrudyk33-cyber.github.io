'use strict';
/* Що відкрилось: одне коротке вікно на кожен новий режим, а для старих збережень спільний список. І сторінка рекордів. */
const MODES=[
 {k:'rush',min:RUSH_MIN,n:'Година пік',d:'Дві хвилини, черга й три медалі',ico:()=>RUSH_ICO,go:()=>openRush(),old:()=>rushS().best>0},
 {k:'puz',min:PUZ_MIN,n:'Задачі дідуся Федора',d:'Прибери все за кілька ходів, нове не падає',ico:()=>PUZ_ICO,go:()=>openPuz(),old:()=>puzN()>0},
 {k:'trip',min:TRIP_MIN,n:'Човникова ходка',d:'Зупинка за зупинкою, щоразу нова знахідка',ico:()=>TRIP_ICO,go:()=>openTrip(),old:()=>tripS().all>0||!!tripS().run},
 {k:'rec',min:RECMIN,n:'Фірмова шаурма',d:'Склади рецепт, і він допоможе на рівнях',ico:()=>SKINS[0].t[1],go:()=>go('ups'),old:()=>!!S.tut.rec}
];
/* true, якщо людина пішла пробувати */
async function modeNews(){
  const seen=S.tut.md||[],l=MODES.filter(m=>S.level>=m.min&&!seen.includes(m.k));if(!l.length)return false;
  S.tut.md=seen.concat(l.map(m=>m.k));const nw=l.filter(m=>!m.old());if(l.some(m=>m.k==='rec')&&nw.some(m=>m.k==='rec'))S.tut.rec=1;save();if(!nw.length)return false;
  const one=nw.length===1,v=await ask({top:one?`<div style="width:110px;margin:auto">${nw[0].ico()}</div>`:'',title:one?nw[0].n:'Нове у грі',body:one?nw[0].d+'. Шукай '+(nw[0].k==='rec'?'у «Команді».':'значок на мапі.'):'',
    html:one?'':`<div class="nws">${nw.map(m=>`<button data-md="${m.k}"><span class="ico">${m.ico()}</span><span><b>${m.n}</b>${m.d}</span></button>`).join('')}</div>`,
    buttons:(one?[{label:'Спробувати',cls:'pink',v:nw[0].k}]:[]).concat([{label:one?'Потім':'Піду далі шляхом',cls:'ghost',v:''}]),ready:v=>v.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{const m=MODES.find(x=>x.k===b.dataset.md);v.remove();m.go();})});
  if(v){MODES.find(x=>x.k===v).go();return true;}return false;
}
/* рекорди */
const recRows=()=>{const c=k=>S.cnt[k]||0,t=[0,1,2,3,4].reduce((a,i)=>a+c('t'+i),0);return [
 [SPR.star,'Зірок зібрано',allStars()+' з '+LAST*3],[SPR.t1,'Фішок прибрано',fmt(t)],[UP_ICO.combo,'Найдовший каскад','×'+S.stat.maxCombo],[SPR.v,'Спецфішок підірвано',fmt(c('boom'))],[UP_ICO.combo,'Вдалих поєднань',fmt(c('mix'))],
 [SPR.fist,'Босів переможено',S.stat.bosses],[SPR.bird,'Голубів покликано',fmt(c('bird'))],[SPR.b2,'Ящиків розбито',fmt(c('box'))],[SPR.heart,'Помічник виручав',fmt(c('power'))],[SPR.star,'Найдовший кураж',S.stat.hot||0],
 S.level>=RUSH_MIN&&[RUSH_ICO,'Клієнтів за годину пік',rushS().best],S.level>=TRIP_MIN&&[TRIP_ICO,'Зупинок за ходку',tripS().best],S.level>=PUZ_MIN&&[PUZ_ICO,'Задач розв’язано',puzN()+' з '+PUZZLES.length],[GUM,'Вкладишів',albHave()+' з '+ALB_N],[SPR.cash,'Дохід за секунду',uah(incomeBase(S))]].filter(Boolean);};
const recordsHtml=()=>`<div class="hd"><h2>Рекорди</h2><span>${Object.values(S.stars).filter(x=>x===3).length} рівнів на 3 зірки</span></div><div class="card recs">${recRows().map(([i,n,v])=>`<div>${ico(i)}<span>${n}</span><b>${v}</b></div>`).join('')}</div>`;

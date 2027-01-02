'use strict';
/* Двір оживає: на мешканців можна натиснути, вони жартують або підказують. Бублик раз на день приносить бустер. */
const TALKS={
 dog:()=>['Гав!','Гав-гав. (Він згоден.)','*приніс капець. Чужий*','*махає хвостом так, що віє вітер*','Ррр… а, це ти.','*дивиться на шаурму. Потім на тебе*'],
 baba:()=>{const ch=chapterOf(Math.min(S.level,LAST)),n=chStars(S,ch),nx=CHESTS.find(c=>c>n);return ['Ноги витирай.','Я цей двір замітала, ще як тебе не було.','Худий який. Їж пиріжок.',nx?`До скрині розділу бракує зірок: ${nx-n}. Я рахувала.`:'Усі зірки тут зібрав. Молодець, тепер підмети.','Цибулі в шаурму не жалій.','Не грюкай дверима, Бублик спить.'];},
 vasya:()=>['Є картата сумка. Є дві. Скільки треба?',S.level>=TRIP_MIN?(tripS().best?`Наш рекорд: ${tripS().best} ${plural(tripS().best,'зупинка','зупинки','зупинок')}. Поїхали бити!`:'Автобус під парами, а ти все ще не в ходці.'):'От підростеш, візьму тебе в ходку.','Це не контрабанда, це сувеніри.','У Стамбулі зараз плюс вісімнадцять. У сумках теж.','Оптом дешевше. Завжди.'],
 tolik:()=>{const ch=chapterOf(Math.min(S.level,LAST)),b=BOSSES[ch-1];return ['Є питання? Нема питань.','Я не сплю. Я думаю стоячи.',`${b.n}? Не переносить ${tn(b.weak)}. Запам’ятай.`,'Окуляри не знімаю. Навіть у душі.','Хтось дивився на твій ларьок. Уже не дивиться.'];},
 hacker:()=>['Я не хакер, я просто цікавлюсь.',`Двір дає ${uah(incomeBase(S))} за секунду. Я перевірив двічі.`,'Пароль від вайфаю: «бублик». Нікому не кажи.','Якщо вимкнути й увімкнути, працює навіть баба Галя.',S.level>=PUZ_MIN?`Задач у Федора розв’язано ${puzN()}. Я розв’язав би скриптом.`:'Скоро дідусь Федір принесе задачі. Бійся.'],
 me:()=>{const a=ACH.find(x=>!S.ach[x.id]);return ['Ще вчора була лавка, а тепер дивись.',a?`Цікаво, а якщо… «${a.desc}»?`:'Здається, я зробив усе. Дивне відчуття.','Головне, щоб шаурма не захолола.','Де моя шапка? А, на мені.'];}
};
const talkLast={};
function yardTalk(k,el){
  const l=TALKS[k]();let t;
  if(k==='dog'){const d=new Date().toDateString();S.pet=S.pet||{n:0};S.pet.n++;
    if(S.pet.d!==d){S.pet.d=d;const b=BOOSTS[rnd(BOOSTS.length)];S.boost[b.id]++;t='Приніс: «'+b.name+'»!';Snd.sfx('born');View.burstAt(el,'#ffc21a',20);toast('Бублик приносить щось щодня. Сьогодні «'+b.name+'»');save();}else Snd.sfx('bark');}
  else Snd.sfx('tap');
  if(!t){let i=rnd(l.length);if(i===talkLast[k])i=(i+1)%l.length;talkLast[k]=i;t=l[i];}
  hitEl2(el,'jig');yardSay(t,el);
}
function yardSay(t,el){
  const w=$('#bubs');if(!w)return;w.querySelectorAll('.ysay').forEach(x=>x.remove());
  const a=w.parentNode.getBoundingClientRect(),r=el.getBoundingClientRect(),y=$('#yard').getBoundingClientRect(),e=document.createElement('div');e.className='ysay';e.textContent=t;w.appendChild(e);
  const ww=e.offsetWidth,cx=r.left+r.width/2-a.left,min=y.left-a.left+6,max=y.right-a.left-ww-6,x=Math.max(min,Math.min(max,cx-ww/2));
  e.style.left=x+'px';e.style.top=Math.max(4,r.top-a.top-e.offsetHeight-9)+'px';e.style.setProperty('--t',Math.max(14,Math.min(ww-14,cx-x))+'px');setTimeout(()=>e.remove(),3400);
}
/* якщо Бублик сьогодні ще нічого не приніс, він сам про це нагадає */
function yardHello(){const el=$('[data-fig=dog]');if(!el||S.pet&&S.pet.d===new Date().toDateString())return;setTimeout(()=>{const r=el.getBoundingClientRect();if(el.isConnected&&document.body.dataset.screen==='life'&&!$('.veil')&&r.right>20&&r.left<innerWidth-20)yardSay('Щось несу! Торкнись мене',el);},700);}

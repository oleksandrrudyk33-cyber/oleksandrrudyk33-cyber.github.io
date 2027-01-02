/* Фірмова шаурма: до трьох інгредієнтів, кожен трохи міняє рівень. S.rec = [id,...] */
const RECMIN=16,REC_SLOTS=[16,36,66];
const ING=(()=>{
 const g=(a)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${a}</svg>`;
 return [
 {id:'onion',n:'Цибуля',L:16,d:'+1 хід',c:'#f3e6ff',i:g(`<path d="M50 10 Q56 26 76 36 Q92 48 86 68 Q78 90 50 90 Q22 90 14 68 Q8 48 24 36 Q44 26 50 10Z" fill="#c77bd6" ${st(5)}/><path d="M50 26 Q34 44 36 66 Q38 82 50 88 Q62 82 64 66 Q66 44 50 26Z" fill="#eebcf5" ${st(4)}/><path d="M26 50 Q22 62 28 74" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`)},
 {id:'hot',n:'Гострий соус',L:16,d:'Ракета на старті',c:'#e8336d',i:g(`<path d="M38 34 H62 Q74 42 74 56 V86 Q74 92 68 92 H32 Q26 92 26 86 V56 Q26 42 38 34Z" fill="#e8336d" ${st(5)}/><path d="M40 12 H60 V34 H40Z" fill="#43bb5a" ${st(5)}/><rect x="26" y="56" width="48" height="22" fill="#ffe27a" ${st(4)}/><path d="M50 58 Q60 66 50 76 Q40 68 50 58Z" fill="#ff7a3d"/>`)},
 {id:'chick',n:'Курочка',L:26,d:'Помічник стартує наполовину готовим',c:'#d98a3c',i:g(`<path d="M16 40 Q24 14 54 18 Q82 24 78 52 Q74 72 56 72 L48 64 Q20 66 16 40Z" fill="#d98a3c" ${st(5)}/><path d="M62 66 L78 82 Q90 78 88 88 Q86 96 78 92 Q68 94 72 84 L56 72Z" fill="#fff6dd" ${st(4)}/><path d="M28 38 Q36 26 50 28" fill="none" stroke="#ffd08a" stroke-width="7" stroke-linecap="round"/>`)},
 {id:'cabb',n:'Капуста',L:36,d:'+50% грошей за фішки',c:'#8fdc3c',i:g(`<circle cx="50" cy="54" r="38" fill="#8fdc3c" ${st(5)}/><path d="M50 92 Q46 56 24 36 M50 92 Q52 56 78 38 M50 92 V30" fill="none" stroke="#e9ffd0" stroke-width="6" stroke-linecap="round"/><path d="M18 42 Q30 54 30 74 M82 42 Q70 54 70 74" fill="none" stroke="#4f9e28" stroke-width="5" stroke-linecap="round"/>`)},
 {id:'garlic',n:'Часничок',L:41,d:'Бос б’є вперше на 2 ходи пізніше',c:'#fff6dd',i:g(`<path d="M50 10 Q52 28 70 38 Q90 50 84 72 Q78 90 50 90 Q22 90 16 72 Q10 50 30 38 Q48 28 50 10Z" fill="#fffaf0" ${st(5)}/><path d="M50 30 Q36 50 40 88 M50 30 Q64 50 60 88" fill="none" ${st(3.5)}/>`)},
 {id:'cheese',n:'Сир',L:51,d:'Додаткові ходи вдвічі дешевші',c:'#ffc21a',i:g(`<path d="M10 58 L66 20 Q90 28 90 58Z" fill="#ffe27a" ${st(5)}/><path d="M10 58 H90 V84 H10Z" fill="#ffc21a" ${st(5)}/><circle cx="32" cy="71" r="7" fill="#d9940f"/><circle cx="62" cy="68" r="5" fill="#d9940f"/><circle cx="76" cy="76" r="4" fill="#d9940f"/><circle cx="62" cy="42" r="6" fill="#e5b93a"/>`)},
 {id:'carrot',n:'Морква',L:61,d:'Фішок збирати на 7% менше',c:'#ff8a3d',i:g(`<path d="M18 86 Q14 82 18 74 L46 30 Q62 24 74 40 Q80 54 68 62 L28 88 Q22 90 18 86Z" fill="#ff8a3d" ${st(5)}/><path d="M62 34 Q56 12 70 10 Q72 18 74 24 Q82 12 92 20 Q90 30 80 32 Q92 34 90 44 Q78 46 70 40Z" fill="#43bb5a" ${st(4)}/><path d="M40 50 L50 58 M30 66 L40 72" ${st(3.5)}/>`)},
 {id:'pepper',n:'Гострий перець',L:71,d:'Петарда на старті',c:'#43bb5a',i:g(`<path d="M30 26 Q50 18 58 34 Q66 66 88 82 Q60 96 38 76 Q18 56 30 26Z" fill="#43bb5a" ${st(5)}/><path d="M40 26 Q36 10 24 8" fill="none" stroke="#2f7d3e" stroke-width="9" stroke-linecap="round"/><path d="M36 38 Q34 54 44 66" fill="none" stroke="#c8f7c0" stroke-width="6" stroke-linecap="round"/>`)},
 {id:'meat',n:'Подвійне м’ясо',L:81,d:'Диско-куля на старті, але −2 ходи',c:'#a5563a',i:g(`<path d="M12 44 Q16 20 44 22 Q74 20 88 40 Q94 58 76 62 Q58 58 46 66 Q16 72 12 44Z" fill="#c8664a" ${st(5)}/><path d="M12 48 Q14 78 46 80 Q62 70 78 74 Q92 70 88 46 Q90 62 74 62 Q58 58 46 66 Q18 72 12 48Z" fill="#8a3f28" ${st(5)}/><ellipse cx="44" cy="42" rx="11" ry="7" fill="#fff6dd" ${st(4)}/>`)},
 {id:'pine',n:'Ананас',L:91,d:'Щоразу сюрприз. Він такий',c:'#ffd84d',i:g(`<ellipse cx="50" cy="62" rx="27" ry="31" fill="#ffc21a" ${st(5)}/><path d="M30 46 L66 86 M26 62 L52 92 M44 34 L76 68 M70 46 L34 86 M74 62 L48 92 M56 34 L24 68" stroke="#b8780c" stroke-width="3.500"/><path d="M50 34 Q32 28 30 12 Q42 14 46 22 Q46 10 52 4 Q58 12 56 22 Q62 12 72 14 Q68 28 50 34Z" fill="#43bb5a" ${st(4)}/>`)},
 {id:'mars',n:'Синій помідор',L:101,d:'+2 ходи, але грошей за фішки вдвічі менше',c:'#2f6fe0',i:g(`<circle cx="50" cy="56" r="36" fill="#2f6fe0" ${st(5)}/><path d="M50 26 L38 14 M50 26 L62 14 M50 26 L32 30 M50 26 L68 30 M50 26 V10" stroke="#2f9e44" stroke-width="8" stroke-linecap="round"/><path d="M26 54 Q28 42 38 38" fill="none" stroke="#bcd6ff" stroke-width="7" stroke-linecap="round"/>`)},
 {id:'dust',n:'Зоряний пил',L:111,d:'Поразка гасить кураж лише наполовину',c:'#8d6bff',i:g(`<path d="M50 8 L60 38 L92 38 L66 58 L76 90 L50 70 L24 90 L34 58 L8 38 L40 38Z" fill="#b69cf5" ${st(5)}/><circle cx="50" cy="52" r="9" fill="#fff"/><circle cx="18" cy="16" r="5" fill="#ffe27a" ${st(3)}/><circle cx="86" cy="18" r="4" fill="#ffe27a" ${st(3)}/>`)}
 ];
})();
const recSlots=S=>REC_SLOTS.filter(l=>S.level>=l).length;
const recIng=S=>ING.filter(i=>S.level>=i.L);
const recOn=S=>(S.rec||[]).filter(id=>{const i=ING.find(x=>x.id===id);return i&&S.level>=i.L;}).slice(0,recSlots(S));
const recHas=(S,id)=>recOn(S).includes(id);
const recFree=S=>Math.max(0,Math.min(recSlots(S),recIng(S).length)-recOn(S).length);
/* у налаштування рівня; повертає, що сказати на старті */
function recApply(S,cfg){
  const on=recOn(S);let say='';if(!on.length)return say;const sp=[];
  for(const id of on){
    if(id==='onion')cfg.moves++;else if(id==='mars')cfg.moves+=2;
    else if(id==='hot')sp.push('r');
    else if(id==='pepper'){sp.push('bomb');}
    else if(id==='meat'){sp.push('disco');cfg.moves-=2;}
    else if(id==='carrot')cfg.goals.forEach(g=>{if(/^t\d/.test(g.k))g.need=Math.max(5,Math.round(g.need*.93));});
    else if(id==='garlic'){if(cfg.boss)cfg.recLate=2;}
    else if(id==='pine'){const k=Math.floor(Math.random()*5);if(k===4)cfg.moves+=2;else sp.push(['r','bomb','bird','bird'][k]);say=k===4?'Ананас: +2 ходи!':'Ананас: '+['ракета!','петарда!','голуб!','голуб!'][k];}
  }
  cfg.start=(cfg.start||[]).concat(sp);return say;
}
const recCash=S=>(recHas(S,'cabb')?1.5:1)*(recHas(S,'mars')?.5:1);
/* малюнок: лаваш, а в ньому шари */
function recArt(S){
  const on=recOn(S),n=recSlots(S);let s=`<svg viewBox="0 0 200 190" aria-hidden="true"><ellipse cx="100" cy="176" rx="52" ry="9" fill="${INK}" opacity=".18"/><path d="M44 62 Q44 30 100 30 Q156 30 156 62 L134 166 Q128 180 100 180 Q72 180 66 166Z" fill="#f0c98a" ${st(6)}/>`;
  on.forEach((id,i)=>{const g=ING.find(x=>x.id===id),x=[100,66,134][i],y=[30,40,40][i];s+=`<svg x="${x-29}" y="${y-29}" width="58" height="58" viewBox="0 0 100 100">${g.i.replace(/^<svg[^>]*>/,'').replace('</svg>','')}</svg>`;});
  for(let i=on.length;i<n;i++){const x=[100,66,134][i],y=[30,40,40][i];s+=`<circle cx="${x}" cy="${y}" r="21" fill="#fff" stroke="${INK}" stroke-width="4" stroke-dasharray="7 6"/><path d="M${x-9} ${y} H${x+9} M${x} ${y-9} V${y+9}" ${st(5)}/>`;}
  return s+`<path d="M47 76 Q100 96 153 76 L134 166 Q128 180 100 180 Q72 180 66 166Z" fill="#ffdf9e" ${st(6)}/><path d="M56 112 Q100 130 144 112 L134 166 Q128 180 100 180 Q72 180 66 166Z" fill="#43bb5a" ${st(6)}/><path d="M62 138 Q100 154 138 138" fill="none" stroke="#fff" stroke-width="8"/><path d="M62 92 Q60 84 64 84" fill="none" stroke="#fff6dd" stroke-width="6" stroke-linecap="round"/></svg>`;
}
function recHtml(S){
  if(S.level<RECMIN)return '';
  const on=recOn(S),n=recSlots(S),nx=REC_SLOTS[n];
  return `<div class="hd"><h2>Фірмова шаурма</h2><span>${on.length} з ${n}</span></div><div class="card rec"><div class="recart">${recArt(S)}</div><div class="rece">${on.length?on.map(id=>{const g=ING.find(x=>x.id===id);return `<p><b>${g.n}:</b> ${g.d.charAt(0).toLowerCase()+g.d.slice(1)}</p>`;}).join(''):'<p>Поклади інгредієнт, і він допоможе на кожному рівні.</p>'}${nx?`<small>Ще одне місце з рівня ${nx}</small>`:''}</div><div class="ings">${ING.map(g=>S.level>=g.L?`<button data-ing="${g.id}" class="${on.includes(g.id)?'on':''}" aria-pressed="${on.includes(g.id)}" aria-label="${g.n}: ${g.d}">${g.i}<i>${g.n}</i></button>`:`<button class="no" data-ingl="${g.L}" aria-label="Відкриється з рівня ${g.L}"><b>${g.L}</b><i>рівень</i></button>`).join('')}</div></div>`;
}
function recToggle(S,id){
  const on=recOn(S),i=on.indexOf(id);if(i>=0)on.splice(i,1);else{if(on.length>=recSlots(S))on.shift();on.push(id);}S.rec=on;
}
/* рядок перед рівнем */
const recRow=S=>S.level<RECMIN?'':`<button class="recrow" data-recgo>${recOn(S).map(id=>`<span class="ico">${ING.find(x=>x.id===id).i}</span>`).join('')}${recFree(S)?'<span class="plus">+</span>':''}<b>Фірмова шаурма</b></button>`;

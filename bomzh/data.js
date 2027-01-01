'use strict';
const HELP_T=typeof COMPANION!=='undefined'?COMPANION:require('./core.js').COMPANION;
/* Зміст гри: рівні, покупки, апгрейди, справи, події. Баланс крутиться тут. */
const TIERS=['Бомж на лавці','Вуличний трудяга','Торгаш із ринку','Підприємець із ларьком','Бізнесмен у малиновому','Магнат','Мільярдер','Космічний магнат'];
const CHAPTERS=[
 {n:'Лавка біля вокзалу',sub:'Перша зима без даху'},
 {n:'Вулиця і світлофор',sub:'Перші чесні копійки'},
 {n:'Речовий ринок',sub:'Картаті сумки й торг'},
 {n:'Свій ларьок',sub:'Братва цікавиться'},
 {n:'Малиновий піджак',sub:'Борги ростуть самі'},
 {n:'Центр міста',sub:'Сейфи й великі люди'},
 {n:'Дорога до острова',sub:'Останній ривок до мільярда'},
 {n:'Великий порт',sub:'Контейнери люблять свій колір'},
 {n:'Завод ракет',sub:'Стрічка не чекає'},
 {n:'Місяць',sub:'А тут, виявляється, коти'}
];
const NCH=10,PER=10,BILL=70,LAST=100,GOAL=1e9;   // BILL: рівень, де герой стає мільярдером
const chapterOf=L=>Math.min(NCH,Math.ceil(L/PER));          // 1..10
const isBoss=L=>L%PER===0;

/* ---------- малюнки полів: 8 рядків по 7 ----------
   . фішка  # діра  b/B/S коробка, ящик, сейф  i/I лід  c ланцюг  d борг  * картата сумка  j лід+ланцюг
   0-4 контейнер свого кольору  > < стрічка  k кіт  K кіт у шоломі */
const MAPS={
 full:['.......','.......','.......','.......','.......','.......','.......','.......'],
 round:['#.....#','.......','.......','.......','.......','.......','.......','#.....#'],
 crates:['.......','.......','.......','.......','.......','..bbb..','.bb.bb.','bb...bb'],
 bench:['.......','.......','.......','.......','bbbbbbb','.......','.......','.......'],
 ice1:['.......','.......','..iii..','..iii..','..iii..','.......','.......','.......'],
 icecross:['.......','...i...','...i...','.iiiii.','...i...','...i...','.......','.......'],
 yard:['.......','.......','b.....b','bb...bb','.......','..iii..','..iii..','.......'],
 dump:['.......','.......','.......','b.b.b.b','.b.b.b.','b.b.b.b','.......','.......'],
 icefloor:['.......','.......','.......','.......','.......','iiiiiii','iiiiiii','iiiiiii'],
 road:['##...##','##...##','.......','.......','.......','.......','##...##','##...##'],
 cross:['.......','.......','bb...bb','bb...bb','.......','iii.iii','iii.iii','.......'],
 light:['#.....#','#.....#','...B...','...B...','...B...','.......','.iiiii.','.iiiii.'],
 boxes2:['.......','.......','.......','BBB.BBB','.......','.......','BB...BB','.......'],
 garage:['.......','.......','.BBBBB.','.B...B.','.B...B.','.BBBBB.','.......','.......'],
 rink:['.......','.iiiii.','.iIIIi.','.iIIIi.','.iIIIi.','.iiiii.','.......','.......'],
 stairs:['.......','.......','b......','bb.....','bbb....','bbbb...','bbbbb..','bbbbbb.'],
 bags1:['..*.*..','.......','.......','.......','.......','.......','.......','.......'],
 bags2:['.*...*.','.......','.......','bb.b.bb','.......','.......','.......','.......'],
 bags3:['...*...','.......','.......','.cc.cc.','.......','..BBB..','.......','.......'],
 chains1:['.......','.......','c.....c','cc...cc','c.....c','.......','.......','.......'],
 chains2:['.......','.......','..ccc..','..cBc..','..ccc..','.......','.......','.......'],
 stalls:['.......','.......','B.B.B.B','.......','B.B.B.B','.......','.......','.......'],
 market:['#.....#','.......','b.b.b.b','.......','iiiiiii','.......','b.b.b.b','.......'],
 frost:['.......','.......','I.I.I.I','.I.I.I.','I.I.I.I','.......','.......','.......'],
 lock:['.......','.......','.jjjjj.','.......','.jjjjj.','.......','.......','.......'],
 cage:['.......','.......','ccccccc','.......','.......','BBB.BBB','.......','.......'],
 kiosk:['##...##','#.....#','.......','.BcccB.','.B...B.','.BBBBB.','.......','.......'],
 debt1:['.......','.......','.......','.......','.......','.......','..ddd..','.......'],
 debt2:['.......','.......','.......','d.....d','.......','.......','d.....d','.......'],
 debt3:['.......','.......','.......','bb...bb','bb...bb','.......','ddd.ddd','.......'],
 debtice:['.......','.......','..iii..','..iii..','..iii..','.......','dd...dd','.......'],
 debtbag:['...*...','.......','.......','.......','..ddd..','.......','.......','.......'],
 debtlock:['.......','.......','c.c.c.c','.......','.......','.......','d..d..d','.......'],
 safe1:['.......','.......','.......','..S.S..','.......','..S.S..','.......','.......'],
 safe2:['#.....#','.......','.......','SS...SS','.......','.......','SS...SS','#.....#'],
 vault:['.......','.......','.BBBBB.','.BIIIB.','.BIIIB.','.BBBBB.','.......','.......'],
 tower:['##...##','##...##','.......','.......','.BB.BB.','.SS.SS.','.......','.......'],
 bank:['.......','.......','cSc.cSc','.......','.......','iiiiiii','iiiiiii','.......'],
 office:['#..#..#','.......','.......','BB.B.BB','.......','IIIIIII','.......','.......'],
 gold:['.*...*.','.......','.......','SbS.SbS','.......','.......','.......','.......'],
 snake:['.......','.......','bbbbbb.','.......','.bbbbbb','.......','bbbbbb.','.......'],
 port:['..*.*..','.......','.......','.dd.dd.','.......','BBB.BBB','.......','.......'],
 deck:['##...##','.......','.......','jjj.jjj','.......','.SSSSS.','.......','.......'],
 isle:['.......','.......','.IIIII.','.IdddI.','.IIIII.','.......','.......','.......'],
 yacht:['###.###','##...##','.......','.......','.BBBBB.','.IIIII.','.......','.......'],
 maze:['.......','.......','c.B.B.c','.......','B.S.S.B','.......','c.B.B.c','.......'],
 storm:['...*...','.......','.......','I.I.I.I','.......','dd...dd','.......','.......'],
 dock1:['.......','.......','.......','1.0.0.1','.......','.......','.......','.......'],
 dock2:['.......','.......','22...22','.......','..bbb..','.......','33...33','.......'],
 dock3:['..*.*..','.......','.......','.0.1.0.','.......','.1.0.1.','.......','.......'],
 dock4:['#.....#','.......','4.iii.4','..iii..','4.iii.4','.......','22...22','#.....#'],
 dock5:['.......','.......','.33333.','.......','c.c.c.c','.......','.11111.','.......'],
 crane:['...####','...####','.......','.......','00.1.22','00.1.22','.......','.......'],
 dock6:['.......','.......','4.S.S.4','.......','4.....4','.......','.00000.','.......'],
 dock7:['.......','.......','1.1.1.1','.......','.......','d.....d','.2.2.2.','.......'],
 dock8:['##...##','.......','0123401','.......','.......','BB...BB','.......','.......'],
 belt1:['.......','.......','.......','.......','>>>>>>>','.......','.......','.......'],
 belt2:['.......','.......','>>>>>>>','.......','..BBB..','.......','<<<<<<<','.......'],
 belt3:['.......','.......','b.b.b.b','>>>>>>>','.......','<<<<<<<','b.b.b.b','.......'],
 belt4:['.*...*.','.......','.......','>>>>>>>','.......','.......','<<<<<<<','.......'],
 belt5:['#.....#','.......','.iiiii.','.......','>>>>>>>','.......','.iiiii.','#.....#'],
 belt6:['.......','.......','>>>.<<<','.......','0.1.2.3','.......','<<<.>>>','.......'],
 belt7:['.......','.......','ccc.ccc','.......','<<<<<<<','.......','ccc.ccc','.......'],
 belt8:['.......','.......','>>>>>>>','.......','.......','<<<<<<<','.......','dd...dd'],
 belt9:['##...##','.......','>>>>>>>','.S.S.S.','.......','<<<<<<<','.0.1.0.','.......'],
 cat1:['.......','.......','.......','..k.k..','.......','.......','.......','.......'],
 cat2:['#.....#','.......','.k...k.','.......','..iii..','..iii..','...k...','#.....#'],
 cat3:['.......','.......','.k.k.k.','.......','.......','44.3.44','.......','.......'],
 cat4:['.......','.......','.k...k.','.......','>>>>>>>','.......','.k...k.','.......'],
 cat5:['.......','.......','.K...K.','.......','BBB.BBB','.......','.......','.......'],
 cat6:['..*.*..','.......','.......','.k.k.k.','.......','..ccc..','.......','.......'],
 cat7:['.......','.......','..K.K..','.......','.......','.......','.d.d.d.','.......'],
 cat8:['##...##','##...##','.......','.K.K.K.','.......','S.b.b.S','.......','.......'],
 cat9:['#.....#','.......','.K.1.K.','.......','>>>>>>>','.......','.iiiii.','#.....#'],
 arena:['.......','.......','.......','.......','.......','.......','.......','.......'],
 arenaR:['#.....#','.......','.......','.......','.......','.......','.......','#.....#']
};
/* рівень: [поле, цілі, кольорів]. Ціль без числа означає «усе, що є на полі». */
const LV=[
 /* 1 */ ['round','t1:17',4],['full','t0:20 t1:20',4],['crates','box t0:11',4],['full','t2:25 t3:25'],['ice1','ice t1:36'],['yard','box ice t4:38'],['bench','box t0:37 t2:37'],['icecross','ice t4:42'],['dump','box t1:41'],['arena','B0'],
 /* 11 */ ['road','t0:24 t3:21'],['cross','box ice t1:39'],['boxes2','box t2:40'],['icefloor','ice t4:44'],['light','box ice t2:36'],['garage','box t1:33'],['full','t0:41 t2:41 t4:32'],['rink','ice t0:41'],['stairs','box t3:45'],['arena','B1'],
 /* 21 */ ['bags1','bag:4 t1:30'],['chains1','chain t0:50'],['stalls','box t1:47'],['bags2','bag:4 box t0:30'],['chains2','chain box t4:45'],['market','box ice t2:51'],['frost','ice t2:57'],['bags3','bag:3 chain t0:34'],['lock','ice chain t3:52'],['arenaR','B2'],
 /* 31 */ ['cage','chain box t2:40'],['kiosk','box chain t1:43'],['bags2','bag:4 t0:25'],['debt1','debt t3:57'],['garage','box t4:41'],['debt2','debt t2:59'],['lock','ice chain t1:52'],['debt3','debt box t1:52'],['bags3','bag:4 box t3:54'],['arena','B3'],
 /* 41 */ ['debtice','debt ice t0:51'],['snake','box t0:54'],['debtbag','bag:4 debt t2:59'],['chains2','chain t4:54 t3:41'],['debtlock','debt chain t1:58'],['safe1','box t0:55'],['vault','box ice t1:49'],['debt3','debt box t2:60'],['bags1','bag:5 t4:61'],['arenaR','B4'],
 /* 51 */ ['safe2','box t3:34'],['tower','box t1:52'],['bank','box ice chain t0:50'],['office','box ice t3:56'],['gold','bag:4 box t4:36'],['debtlock','debt chain t0:61'],['maze','box chain t0:68'],['vault','box ice t2:48'],['port','bag:3 debt t1:63'],['arena','B5'],
 /* 61 */ ['deck','ice chain box t2:45'],['isle','ice debt t4:67'],['yacht','box ice t1:58'],['storm','bag:4 ice t0:63'],['bank','box chain t4:59'],['maze','box chain t1:68'],['port','bag:4 box debt t2:59'],['safe2','box t0:53 t2:53'],['isle','ice debt t3:70'],['arenaR','B6'],
 /* 71 */ ['dock1','cont t1:64'],['dock2','cont box t2:66'],['dock3','bag:4 cont t0:66'],['dock4','cont ice t4:72'],['dock5','cont chain t3:61'],['crane','cont t0:51 t1:51'],['dock6','cont box t0:66'],['dock7','cont debt t1:72'],['dock8','cont box t2:66'],['arena','B7'],
 /* 81 */ ['belt1','t0:63 t3:63'],['belt2','box t1:83'],['belt3','box t2:89'],['belt4','bag:4 t4:91'],['belt5','ice t3:63'],['belt6','cont t0:82'],['belt7','chain t1:79'],['belt8','debt t4:85'],['belt9','box cont t0:81'],['arenaR','B8'],
 /* 91 */ ['cat1','cat t2:60'],['cat2','cat ice t1:66'],['cat3','cat cont t4:75'],['cat4','cat t3:68 t0:55'],['cat5','cat box t2:58'],['cat6','cat bag:3 t2:50'],['cat7','cat debt t0:71'],['cat8','cat box t1:54'],['cat9','cat cont t0:88'],['arenaR','B9'],
];
const BOSSES=[
 {n:'Охоронець ринку',say:'Без довідки далі не пройдеш!',bg:'#ff9d9d',weak:1,hp:330,every:4,atk:'box',tip:'Ставить коробки на поле',o:{jacket:'#1d1d2b',pants:'#1d1d2b',glasses:true,cap:'#111'}},
 {n:'Податкова інспекторка',say:'А звідки в нас такі доходи?',bg:'#b8e0ff',weak:2,hp:370,every:4,atk:'chain',tip:'Арештовує фішки ланцюгами',o:{jacket:'#6b4de0',pants:'#4a5568',hair:'#e8336d',tie:'#fff'}},
 {n:'Конкурент навпроти',say:'Мій ларьок кращий, і крапка.',bg:'#ffd27a',weak:0,hp:445,every:3,atk:'lure',tip:'Переманює твої монети',o:{jacket:'#2f9e44',pants:'#4b6584',mustache:true,cap:'#e8336d'}},
 {n:'Рекетир-дзюдоїст',say:'Поговоримо на килимі.',bg:'#d6b5ff',weak:3,hp:455,every:4,atk:'throw',tip:'Кидком перемішує все поле',o:{jacket:'#fff',pants:'#fff',bald:true,chain:true}},
 {n:'Банкір-крокодил',say:'Відсотки не обговорюються.',bg:'#a5e58a',weak:4,hp:465,every:4,atk:'debt',tip:'Підкидає борги, що ростуть',o:{jacket:'#0f8f82',pants:'#14141f',tie:'#ffc21a',glasses:true}},
 {n:'Олігарх Сергійович',say:'Мільярд з неба не падає. Ну, майже.',bg:'#ffb3c8',weak:0,hp:470,every:3,atk:'safe',tip:'Ховається за сейфами й лікується',o:{jacket:'#14141f',pants:'#14141f',tie:'#ffc21a',chain:true,glasses:true,hair:'#aaa'}},
 {n:'Міжнародний аудитор',say:'Покажіть усі документи. Усі.',bg:'#9be7ff',weak:2,hp:470,every:3,atk:'audit',tip:'Забороняє один колір і в’яже ланцюги',o:{jacket:'#8e98a8',pants:'#4a5568',glasses:true,tie:'#e8336d'}},
 {n:'Начальниця порту',say:'Без накладної навіть чайка не сяде.',bg:'#7fc6e8',weak:3,hp:530,every:3,atk:'cont',tip:'Ставить контейнери, які відкриває лише свій колір',o:{jacket:'#ff7a3d',pants:'#24406b',hair:'#8a3f2b',cap:'#ffc21a'}},
 {n:'Робот-контролер',say:'Брак. Брак. Ви теж брак.',bg:'#b9c4e6',weak:4,hp:550,every:3,atk:'press',tip:'Штампує ящики й ланцюги',o:{robot:true,jacket:'#9aa5b1',pants:'#5b6675'}},
 {n:'Кіт-імператор',say:'Мяу. У перекладі: місяць мій.',bg:'#3b3470',weak:1,hp:520,every:4,atk:'cats',tip:'Кличе котів і лікується, поки вони на полі',o:{cat:true,jacket:'#6b4de0',pants:'#4a30b5'}}
];
const RIVALS=[
 {n:'Шаурма-Король',bg:'#ffd27a',weak:1,atk:'lure',o:{jacket:'#e08a14',pants:'#2b2b3d',cap:'#111',mustache:true}},
 {n:'Конкурент Віталік',bg:'#8a7bd1',weak:3,atk:'box',o:{jacket:'#2f6fe0',pants:'#2b2b3d',hair:'#6b3f1d'}},
 {n:'Братва з сусіднього району',bg:'#d6b5ff',weak:1,atk:'chain',o:{jacket:'#c0392b',pants:'#c0392b',bald:true,chain:true}},
 {n:'Фірма «Рога й Копита»',bg:'#a5e58a',weak:2,atk:'box',o:{jacket:'#4a5568',pants:'#2b2b3d',bald:true,glasses:true,tie:'#ffc21a'}},
 {n:'Тітка Люда з кіоску навпроти',bg:'#ffb3c8',weak:0,atk:'lure',o:{jacket:'#e8336d',pants:'#4a5568',hair:'#c07a2c'}}
];
/* ходи підібрані пробними іграми бота: tools/tune.cjs */
const MOVES=/*MOVES*/[13,13,17,19,26,25,27,28,26,24,18,20,22,21,20,22,23,21,24,24,17,19,19,17,20,19,21,18,22,23,18,22,14,18,18,21,19,20,20,22,20,20,22,20,18,18,20,21,21,25,13,23,18,19,17,21,21,20,22,22,22,22,22,23,22,22,22,24,19,26,22,19,21,23,21,22,20,21,22,23,14,16,16,16,15,16,17,15,15,23,20,21,22,15,19,14,22,21,19,24]/*END*/;
function levelCfg(L){
  let n=L;if(L>LAST){n=LAST-50+((L-LAST-1)%50)+1;}
  const [map,goals,colors]=LV[n-1];const c={L,map:MAPS[map],moves:MOVES[n-1]||25,goals:[],colors:colors||5};
  if(goals[0]==='B'){const b=BOSSES[+goals[1]];c.boss=Object.assign({},b);if(L>LAST)c.boss.hp=Math.round(b.hp*1.1);c.kind='boss';}
  else{for(const g of goals.split(' ')){const[k,v]=g.split(':');c.goals.push({k,need:+v||0});}c.kind=c.goals[0].k;}
  return c;
}
function raidCfg(S){
  const ch=chapterOf(S.level),r=RIVALS[(S.cnt.raid||0)%RIVALS.length];
  return {L:S.level,kind:'raid',map:MAPS.arenaR,goals:[],colors:5,moves:16,boss:Object.assign({hp:150+ch*12,every:4,tip:'Боротьба за точку'},r)};
}

/* ---------- економіка ---------- */
const reward=L=>Math.round(25*Math.pow(1.24,Math.min(L,60)-1)*Math.pow(1.13,Math.max(0,Math.min(L,LAST+4)-60)));
const ITEMS=[
 {id:'bottles',tier:1,cat:'Підробіток',c:'',name:'Здавати пляшки',desc:'Кожна пляшка це копійка. Але копійка до копійки.',cost:{str:30},inc:0.3},
 {id:'wash',tier:1,cat:'Підробіток',c:'',name:'Мити машини на світлофорі',desc:'Ганчірка, відро і впевнений погляд.',cost:{cash:120,str:90},inc:0.4},
 {id:'room',tier:1,cat:'Побут',c:'',name:'Кут у гуртожитку',desc:'Дах над головою і сусід, що хропе.',cost:{cash:400,str:130,net:60},inc:1.2},
 {id:'courses',tier:2,cat:'Навчання',c:'edu',name:'Курси продавця',desc:'Тепер ти знаєш, що таке націнка.',cost:{cash:1000,know:240},inc:3.3},
 {id:'partner',tier:2,cat:'Соціальне',c:'soc',name:'Кохана дружина',desc:'Каже, що ти зможеш. Стає помічницею й дарує ходи.',cost:{cash:2000,net:260},inc:6},
 {id:'market',tier:2,cat:'Робота',c:'',name:'Місце на ринку',desc:'Картаті сумки, торг до п’ятої ранку.',cost:{cash:2600,str:320,net:140},inc:8},
 {id:'people',tier:2,cat:'Соціальне',c:'soc',name:'«Потрібні люди»',desc:'Номер у записнику дорожчий за золото.',cost:{cash:4400,net:380},inc:14},
 {id:'stall',tier:3,cat:'Бізнес',c:'biz',name:'Свій ларьок із шаурмою',desc:'Запах чути за два квартали.',cost:{cash:14000,str:520,know:260},inc:45},
 {id:'diploma',tier:3,cat:'Навчання',c:'edu',name:'Диплом менеджера',desc:'Папірець, який відчиняє двері.',cost:{cash:26000,know:700},inc:85},
 {id:'boss',tier:3,cat:'Робота',c:'',name:'Начальник відділу',desc:'Тепер кричиш ти, а не на тебе.',cost:{cash:45000,know:400,net:560},inc:150},
 {id:'chain',tier:4,cat:'Бізнес',c:'biz',name:'Мережа ларьків',desc:'Шаурма на кожному розі міста.',cost:{cash:130000,str:800,net:600},inc:430},
 {id:'merc',tier:4,cat:'Соціальне',c:'soc',name:'Мерседес «акула»',desc:'Малиновий піджак і золотий ланцюг у комплекті.',cost:{cash:230000,net:1100},inc:760},
 {id:'import',tier:4,cat:'Бізнес',c:'biz',name:'Імпорт-експорт',desc:'Контейнери з Туреччини. Зайвих питань не ставити.',cost:{cash:390000,know:1100,net:700},inc:1300},
 {id:'restaurant',tier:5,cat:'Бізнес',c:'biz',name:'Власний ресторан',desc:'Меню трьома мовами, обіди на тисячу.',cost:{cash:1200000,str:1400,know:900},inc:4000},
 {id:'mall',tier:5,cat:'Актив',c:'act',name:'Торговий центр',desc:'Здаєш площі й спиш спокійно.',cost:{cash:1900000,know:1300,net:1300},inc:6300},
 {id:'startup',tier:5,cat:'Бізнес',c:'biz',name:'IT-стартап',desc:'Ніхто не розуміє, що ви робите, але гроші ллються.',cost:{cash:3200000,know:2300},inc:10600},
 {id:'bank',tier:6,cat:'Актив',c:'act',name:'Власний банк',desc:'Тепер гроші працюють, а не ти.',cost:{cash:35000000,know:2400,net:2400},inc:45000},
 {id:'island',tier:6,cat:'Актив',c:'act',name:'Острів і яхта',desc:'Пасивний дохід на автопілоті. Мрія здійснилась.',cost:{cash:240000000,str:3000,net:3000},inc:180000},
 {id:'port',tier:7,cat:'Бізнес',c:'biz',name:'Власний порт',desc:'Контейнери твої, чайки теж трохи твої.',cost:{cash:2e9,str:3500,net:3500},inc:600000},
 {id:'factory',tier:7,cat:'Бізнес',c:'biz',name:'Завод ракет',desc:'У рекламі чесно: «майже не вибухають».',cost:{cash:5e9,str:4500,know:4500},inc:1500000},
 {id:'ship',tier:7,cat:'Актив',c:'act',name:'Ракета «Шаурма-1»',desc:'Перший політ із соусом на борту.',cost:{cash:11e9,know:6000,net:5000},inc:3300000},
 {id:'moon',tier:7,cat:'Актив',c:'act',name:'Ларьок на Місяці',desc:'Черги нема, зате який вид.',cost:{cash:22e9,str:7000,know:7000,net:7000},inc:7000000}
];
const UPS=[
 {id:'moves',name:'Тугі кросівки',desc:'+1 хід на кожному рівні.',max:5,cost:l=>200*Math.pow(11,l)},
 {id:'fat',name:'Жирніші фішки',desc:'+15% сили, знань і зв’язків із фішок.',max:10,cost:l=>110*Math.pow(4.1,l)},
 {id:'lever',name:'Важіль',desc:'+10% пасивного доходу.',max:8,cost:l=>350*Math.pow(5,l)},
 {id:'bonus',name:'Премія за рівень',desc:'+10% грошей за пройдений рівень.',max:6,cost:l=>260*Math.pow(8,l)},
 {id:'combo',name:'Комбо-бонус',desc:'+10% монет за кожен каскад у ході.',max:6,cost:l=>160*Math.pow(8,l)},
 {id:'bomb',name:'Петарда в кишені',desc:'Кожен рівень починається з петардою на полі.',max:1,cost:()=>4000},
 {id:'rainbow',name:'Диско-куля з клубу',desc:'На кожному третьому рівні на полі вже чекає диско-куля.',max:1,cost:()=>60000}
];
const BOOSTS=[
 {id:'hammer',name:'Молоток',desc:'Розбиває одну клітинку. Хід не витрачається.',k:.5},
 {id:'rocket',name:'Ракета',desc:'Знищує ряд і стовпчик.',k:.9},
 {id:'shuffle',name:'Перемішати',desc:'Перемішує поле, ходи не витрачаються.',k:.3},
 {id:'moves',name:'+3 ходи',desc:'Три додаткові ходи на цьому рівні.',k:1}
];
const boostCost=(S,b)=>Math.max(20,Math.round(reward(Math.min(S.level,LAST))*b.k));
const contCost=(S,n)=>Math.max(25,Math.round(reward(Math.min(S.level,LAST))*.6*(1+n)));

/* ---------- помічники ---------- */
const HELPERS={
 dog:{n:'Бублик',what:'пес',desc:['Приносить ракету й голуба','Приносить петарду й ракету','Приносить петарду, ракету й голуба']},
 baba:{n:'Баба Галя',what:'двірничиха',desc:['Замітає 2 найважливіші ряди','Замітає 2 ряди, заряджається швидше','Замітає 3 ряди']},
 wife:{n:'Кохана дружина',what:'родина',desc:['Дарує +3 ходи','Дарує +4 ходи','Дарує +5 ходів']},
 vasya:{n:'Дядько Вася',what:'торгаш',desc:['Міняє один колір на потрібний','Міняє колір, заряджається швидше','Міняє одразу два кольори']},
 tolik:{n:'Толік «Дах»',what:'охорона',desc:['Трощить 5 перешкод або б’є боса на 14','Трощить 6 перешкод або б’є на 20','Трощить 7 перешкод або б’є на 26']},
 hacker:{n:'Сергійко',what:'айтішник',desc:['Кидає на поле диско-кулю','Диско-куля і ракета','Диско-куля, ракета й петарда']}
};
/* ---------- справи (квести) ----------
   k: лічильник у S.cnt; рахуємо від моменту, коли справа з’явилась.  rw: c=премії за рівень, b=бустери, h=помічник, up=підсилення помічника */
const Q=(id,ch,who,name,text,done,k,n,rw)=>({id,ch,who,name,text,done,k,n,rw});
const QUESTS=[
 Q('q11',1,'dog','Голодний пес','Під лавкою скавчить худий пес. Здається, він любить шаурму.','Пес з’їв усе, облизав обгортку й пішов за тобою. Тепер це Бублик.','t1',35,{h:'dog'}),
 Q('q12',1,'baba','Двір сам себе не прибере','Баба Галя мете перон із шостої ранку. «Допоможи розібрати коробки, синку».','«О, руки є! Будеш мені за сина». Баба Галя йде з тобою.','box',26,{h:'baba'}),
 Q('q13',1,'luda','Перший салют','Тітка Люда з кіоску торгує піротехнікою. «Збери чотири в ряд, покажу фокус».','«Бачив? Чотири в ряд, і летить!»','rocket',6,{c:1.5,b:['rocket']}),
 Q('q14',1,'kolya','Однокласник на «Таврії»','Коля з паралельного класу не вірить, що ти піднімешся. Закрий йому рот.','«Нічого собі. А я думав, ти здався». Коля лишив візитку.','win',8,{c:2,b:['hammer','moves']}),
 Q('q21',2,'wife','Дівчина з бібліотеки','Вона читає на зупинці. Щоб було про що говорити, треба хоч щось знати.','Проговорили до останньої маршрутки. Вона записала свій номер.','t2',160,{c:2,up:'dog'}),
 Q('q22',2,'baba','Пташині клопоти','Баба Галя годує голубів. Збери фішки квадратом два на два, і вони прилетять.','Тепер тебе знає кожен голуб у районі.','bird',8,{c:2,b:['shuffle','hammer']}),
 Q('q23',2,'cop','Світлофор біля вокзалу','Дільничний каже: прибереш лід на переході, то миття машин ніхто не бачив.','«Я нічого не бачив. І ти мене теж».','ice',60,{c:2.5,b:['moves']}),
 Q('q24',2,'kolya','Коля ставить на тебе','Коля побився об заклад, що ти зробиш каскад із чотирьох вибухів. Тричі.','Коля виграв ящик мінералки. Половина твоя.','casc4',3,{c:3,b:['rocket']}),
 Q('q31',3,'vasya','Картаті сумки','Дядько Вася привіз товар, а вантажники не вийшли. Спускай сумки донизу.','«Оце я розумію, партнер!» Дядько Вася тепер у команді.','bag',7,{h:'vasya'}),
 Q('q32',3,'luda','Хто тут головний','Тітку Люду ображає конкурент. Відбий хоч один наїзд або пройди 6 рівнів, щоб усі бачили.','На ринку тепер знають, чия це точка.','win',6,{c:2.5,up:'baba'}),
 Q('q33',3,'mmm','Чоловік із парасолею','Сергій Пантелеймонович хоче подивитись на справжній вибух. Поєднай дві спецфішки.','«Оце піраміда! Тобто... видовище».','mix',5,{c:3,b:['hammer','rocket']}),
 Q('q34',3,'wife','Побачення в кафе','На побачення треба прийти з чимось блискучим. Збери діаманти.','Вона сказала, що справа не в діамантах. Але один лишила.','t4',220,{c:3,b:['moves','shuffle']}),
 Q('q41',4,'tolik','Дах для ларька','Толік каже, що ти «нормальний пацан», але замки збити треба самому.','«Все, я з тобою. Хто наїде, той від’їде».','chain',45,{h:'tolik'}),
 Q('q42',4,'vasya','Петарди з контейнера','У Васі зависла партія петард. Збери п’ять кутом і підірви.','Партію розпродано. Сусіди в захваті, вікна не дуже.','bomb',12,{c:3,up:'vasya'}),
 Q('q43',4,'dog','Бублик і конкуренти','Бублик охороняє ларьок. Клич його, хай показує зуби.','Конкуренти обходять ларьок десятою дорогою.','power',8,{c:3,b:['hammer','hammer']}),
 Q('q44',4,'director','Дзвінок із заводу','Директор шукає людину, яка вміє рахувати. Доведи, що встигаєш із запасом.','«Мені потрібні такі люди». Контракт підписано.','win3',4,{c:4,b:['moves','rocket']}),
 Q('q51',5,'hacker','Сергійко з гаража','Сергійко пише код у гаражі без світла. Йому потрібні книжки. Багато.','«Я тут зламав одну штуку... ну, корисну». Сергійко з вами.','t2',300,{h:'hacker'}),
 Q('q52',5,'banker','Розписка на серветці','Старі борги ростуть, як гриби. Порви розписки, поки їх не стало більше.','Банкір зблід. Готівкою вже давно ніхто не віддавав.','debt',45,{c:3,up:'wife'}),
 Q('q53',5,'wife','Диско дев’яностих','Дружина хоче на дискотеку. Збери п’ять в ряд, і хай сяє.','Танцювали до ранку. Ти наступив їй на ногу лише двічі.','disco',5,{c:4,b:['rocket','moves']}),
 Q('q54',5,'mmm','МММ-2','Сергій Пантелеймонович повернувся. Покажи, що гроші роблять руками.','«Невже так теж можна?» Він щось записав.','t0',320,{c:4,up:'tolik'}),
 Q('q61',6,'director','Ведмежатник на пенсії','Директор забув код від сейфа. Від усіх сейфів. Ламай.','Усередині лежав бутерброд 1987 року і контракт.','box',90,{c:4,b:['hammer','rocket','moves']}),
 Q('q62',6,'hacker','Подвійне диско','Сергійко каже, що система впаде від двох спецфішок разом. Перевір 10 разів.','Система впала. Сергійко щасливий.','mix',10,{c:4,up:'hacker'}),
 Q('q63',6,'tolik','Без сторонньої допомоги','Толік бурчить: «Справжні пацани проходять без бустерів».','«Поважаю», сказав Толік і відвернувся. Щось в око потрапило.','clean',5,{c:5,up:'dog'}),
 Q('q64',6,'baba','Баба Галя і хмарочос','Баба Галя мете перед твоїм офісом. «Гарно піднявся. Покажи клас».','«Казала ж, руки є». Баба Галя тепер директорка з чистоти.','win3',5,{c:5,up:'baba'}),
 Q('q71',7,'wife','Острів на двох','Дружина знайшла острів на карті. «Туди тільки з повною скринею діамантів».','Вона вже пакує валізи. Бублик теж.','t4',360,{c:4,up:'wife'}),
 Q('q72',7,'vasya','Останній контейнер','Дядько Вася йде на пенсію. Останній рейс, усі сумки донизу.','«Був би в мене син, хотів би, щоб як ти».','bag',10,{c:5,up:'vasya'}),
 Q('q73',7,'tolik','Великий салют','Толік хоче салют на честь мільярда. Підірви 60 спецфішок.','Місто не спало. Воно аплодувало.','boom',60,{c:5,up:'tolik'}),
 Q('q74',7,'baba','З лавки на яхту','Лишився один. Той, що з паперами. Баба Галя тримає кулаки.','Та сама лавка. Той самий пес. Тільки вид інший: море.','boss7',1,{c:8,up:'hacker'}),
 Q('q81',8,'zoya','Переплутані накладні','Зоя з порту сидить на контейнері й курить накладну. «Відкривай свій колір, чуже не чіпай».','«Чисто, швидко, нічого не втопив. Беру вас на постійно».','cont',50,{c:3,b:['hammer','rocket']}),
 Q('q82',8,'vasya','Вася повернувся','На пенсії дядько Вася витримав два тижні. Сумки знову самі себе не спустять.','«Море, контейнери, сумки... Оце відпочинок!»','bag',10,{c:3,b:['moves','moves']}),
 Q('q83',8,'dog','Бублик і чайки','Чайка вкрала в Бублика шаурму. Склич голубів, хай розберуться між собою.','Підписано мирну угоду. Шаурму ділять навпіл.','bird',20,{c:3,up:'dog'}),
 Q('q84',8,'kolya','Коля в морі','Коля купив катер і боїться на ньому плавати. Покажи, що таке кураж: три зірки шість разів.','Коля відплив на цілих п’ять метрів. Пишається.','win3',6,{c:4,b:['rocket','rocket']}),
 Q('q91',9,'hacker','Код для стрічки','Сергійко написав програму для конвеєра. Тепер він їде боком. Чотири вибухи за хід допоможуть.','Конвеєр їде куди треба. Сергійко робить вигляд, що так і задумав.','casc4',12,{c:3,up:'hacker'}),
 Q('q92',9,'director','Паливо власного рецепту','Директор каже, що ракета літає на петардах. Потрібно багато.','«Підлетіла! На два метри. Але ж підлетіла».','bomb',20,{c:3,b:['hammer','moves']}),
 Q('q93',9,'baba','Генеральне прибирання','Баба Галя побачила цех. «Це що за склад ящиків? Ану прибрати».','Цех блищить. Робот-контролер просить автограф.','box',70,{c:4,up:'baba'}),
 Q('q94',9,'tolik','Шолом для Толіка','У шолом Толік не влазить. Йому потрібен час і салют із 80 спецфішок.','Шолом розтягнули. Толік схожий на чайник і щасливий.','boom',80,{c:4,up:'tolik'}),
 Q('q101',10,'cat','Хто тут живе','За кратером хтось нявкнув. Потім ще хтось. Злови їх, вони ж голодні.','Коти погодились на переговори. Ціна питання: шаурма.','cat',16,{c:3,b:['hammer','hammer','rocket']}),
 Q('q102',10,'wife','Сніданок із видом','Дружина хоче снідати, дивлячись на Землю. До столу треба діаманти, так гарніше.','«Бачиш отам маленьку крапку? Це наша лавка».','t4',380,{c:4,up:'wife'}),
 Q('q103',10,'cat','Шаурма в невагомості','Кіт-кухар уперше в житті бачить лаваш. Неси шаурму, багато шаурми.','Соус літає по всьому Місяцю. Клієнти ловлять ротом.','t1',420,{c:4,up:'vasya'}),
 Q('q104',10,'baba','Найвища лавка','Баба Галя поставила на Місяці лавку. Бракує тільки того, хто на ній сидітиме. Домовся з імператором.','Та сама лавка, тільки внизу світиться Земля. Далі вже нікуди. Хоча...','boss10',1,{c:10,b:['hammer','rocket','shuffle','moves']})
 ,Q('q15',2,'luda','Обідня перерва','Робітники з будови прийшли всі разом. Тітка Люда не встигає. «Виручай!»','«Тепер я знаю, кому передати кіоск». Жартує. Мабуть.','rushc',10,{c:2,b:['moves','shuffle']})
 ,Q('q35',3,'kolya','Вкладиші від жуйки','Коля досі збирає вкладиші. Каже, що це інвестиція. Розгорни з ним кілька.','Коля знайшов той самий. І одразу загубив.','gum',8,{c:2,b:['hammer','hammer']})
 ,Q('q45',4,'tolik','Порядок у черзі','Толік стежить, щоб ніхто не ліз без черги. Твоя справа встигати подавати.','«Ніхто навіть не штовхався». Толік розчулився.','rushc',30,{c:3,b:['rocket','moves']})
 ,Q('q65',6,'wife','Щоранку щось нове','Дружина каже, що кожен день має бути хоч трохи дивним. Рівень дня саме такий.','«Ось бачиш, не нудно». Вона вже придумала, що буде завтра.','day',3,{c:4,b:['rocket','moves']})
 ,Q('q85',8,'zoya','Обід для докерів','Зоя обіцяла докерам гарячий обід. Докерів багато. Дуже.','Порт працює вдвічі швидше. Чайки образились, їм не дісталось.','rushc',60,{c:4,b:['rocket','rocket','moves']})
 ,Q('q105',10,'cat','Колекція кота-кухаря','Кіт-кухар обклеює стіни ларька вкладишами. Бракує ще стіни.','Тепер це найгарніша стіна на Місяці. І єдина.','gum',25,{c:5,b:['rocket','moves','moves']})
];
/* щоденні справи: три на день */
const DAILY=[
 {k:'win',n:4,t:'Пройди 4 рівні'},{k:'rocket',n:8,t:'Зроби 8 ракет'},{k:'bomb',n:4,t:'Зроби 4 петарди'},{k:'bird',n:6,t:'Поклич 6 голубів'},
 {k:'disco',n:1,t:'Зроби диско-кулю'},{k:'t1',n:120,t:'Збери 120 шаурми'},{k:'t2',n:120,t:'Збери 120 книжок'},{k:'t0',n:120,t:'Збери 120 монет'},
 {k:'box',n:30,t:'Розбий 30 ящиків'},{k:'power',n:4,t:'Поклич помічника 4 рази'},{k:'mix',n:3,t:'Поєднай спецфішки 3 рази'},{k:'win3',n:2,t:'Пройди 2 рівні на 3 зірки'},{k:'casc4',n:2,t:'Зроби 2 каскади з 4 вибухів'},
 {k:'rushc',n:8,t:'Нагодуй 8 клієнтів у «Годину пік»',lv:8},{k:'gum',n:4,t:'Розгорни 4 жуйки',lv:5}
];
/* ---------- стан і правила прогресу (без DOM) ---------- */
function fresh(){return {v:2,cash:0,str:0,know:0,net:0,owned:{},ups:{},level:1,wins:0,won:false,t:Date.now(),
  boost:{hammer:1,rocket:0,shuffle:0,moves:0},flags:{},ach:{},seen:[],stars:{},cnt:{},q:{},helpers:{},helper:null,chest:{},fails:{},tut:{},raidIn:0,weakFor:0,daily:null,look:{},till:{},
  stat:{bosses:0,maxCombo:0,boostUsed:0,bombs:0,rainbows:0,defended:0},opt:{music:true,sfx:true,vib:true}};}
/* старе збереження (bomzh_v1) → нове; сам старий запис не чіпаємо */
function migrate(d){
  const S=fresh();
  for(const k of['cash','str','know','net','wins'])if(isFinite(d[k])&&d[k]>0)S[k]=+d[k];
  for(const k of['owned','flags','ach'])S[k]=Object.assign({},d[k]);
  S.seen=(d.seen||[]).slice(-12);S.boost=Object.assign(S.boost,d.boost);S.stat=Object.assign(S.stat,d.stat);S.won=!!d.won;
  S.level=Math.max(1,Math.min(BILL+1,Math.floor(+d.level)||1));
  for(const u of UPS){const l=(d.ups||{})[u.id]||0;if(l)S.ups[u.id]=Math.min(u.max,l);}
  for(let L=1;L<S.level;L++)S.stars[L]=1;
  if(S.level>3)S.helpers.dog=1;if(S.level>10)S.helpers.baba=1;if(S.owned.partner)S.helpers.wife=1;
  S.helper=S.helpers.dog?'dog':S.helpers.wife?'wife':null;
  S.cnt.win=S.wins;S.from=1;S.t=+d.t||Date.now();return S;
}
const up=(S,id)=>S.ups[id]||0;
const incomeBase=S=>ITEMS.reduce((a,i)=>a+(S.owned[i.id]?i.inc:0),0)*(1+.1*up(S,'lever'));
/* виручка: куплене потроху відкладає гроші, поки їх не забереш (до 15 хвилин) */
const TILL_MIN=60,TILL_MAX=900;
const tillOf=(S,i,now)=>{if(!S.owned[i.id])return 0;const dt=(now-(S.till[i.id]||0))/1000;return dt<TILL_MIN?0:i.inc*(1+.1*up(S,'lever'))*Math.min(dt,TILL_MAX)*.5;};
const income=S=>incomeBase(S)*(S.weakFor>0?(S.flags.dach?.8:.6):1);
const tier=S=>ITEMS.reduce((a,i)=>S.owned[i.id]?Math.max(a,i.tier):a,0);
const ownedIn=(S,t)=>ITEMS.filter(i=>i.tier===t&&S.owned[i.id]).length;
const tierOpen=(S,t)=>(t>6?S.level>BILL:chapterOf(Math.min(S.level,LAST))>=t)||tier(S)>=t;
const afford=(S,c)=>Object.entries(c).every(([k,v])=>S[k]>=v);
const fat=S=>1+.15*up(S,'fat');
const bossNeeds=(S,L)=>{const ch=chapterOf(L);return ch>6?0:Math.max(0,(ch===6?1:2)-ownedIn(S,ch));};   // скільки ще купити перед босом
const starsFor=(left,max)=>left>=max*.3?3:left>=max*.12?2:1;
const helperNeed=(S,h)=>HELP_T[h].need[Math.min(2,(S.helpers[h]||1)-1)];
/* прибуток за фішки ходу */
function earnTiles(S,tiles,casc,L){
  const f=fat(S),g=[0,0,0,0];const per=reward(Math.min(L,LAST))/160*(1+.1*up(S,'combo')*Math.max(0,casc-1));
  g[0]=tiles[0]*per+tiles[4]*per*.4;g[1]=(tiles[1]+tiles[4]*.4)*f;g[2]=(tiles[2]+tiles[4]*.4)*f;g[3]=(tiles[3]+tiles[4]*.4)*f;
  S.cash+=g[0];S.str+=g[1];S.know+=g[2];S.net+=g[3];return g;
}
const count=(S,k,n)=>{S.cnt[k]=(S.cnt[k]||0)+(n===undefined?1:n);};
/* справи */
function syncQuests(S){for(const q of QUESTS)if(!S.q[q.id]&&q.ch<=chapterOf(Math.min(S.level,LAST))&&(q.id!=='q11'||S.level>=2)&&(q.ch>1||q.id==='q11'||S.level>=3))S.q[q.id]={b:S.cnt[q.k]||0,s:0};}
const qHave=(S,q)=>Math.max(0,Math.min(q.n,(S.cnt[q.k]||0)-S.q[q.id].b));
const qReady=(S,q)=>S.q[q.id]&&!S.q[q.id].s&&qHave(S,q)>=q.n;
function claimQuest(S,q){
  if(!qReady(S,q))return null;S.q[q.id].s=1;const r=q.rw,o={cash:0,b:r.b||[],h:null,up:null};
  if(r.c){o.cash=Math.round(reward(Math.min(S.level,LAST))*r.c*.4);S.cash+=o.cash;}
  o.b.forEach(b=>S.boost[b]++);
  if(r.h){o.h=r.h;if(!S.helpers[r.h])S.helpers[r.h]=1;if(!S.helper)S.helper=r.h;}
  if(r.up){o.up=r.up;S.helpers[r.up]=Math.min(3,(S.helpers[r.up]||0)+1);if(!S.helper)S.helper=r.up;}
  return o;
}
/* щоденні */
const dayKey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function syncDaily(S,now){
  const key=dayKey(now);if(S.daily&&S.daily.d===key){if(!S.daily.lv&&S.level>=DAYMIN)S.daily.lv=daySpec(S,key);return false;}
  const prev=S.daily,y=new Date(now);y.setDate(y.getDate()-1);
  const streak=prev&&prev.got&&prev.d===dayKey(y)?(prev.streak||0):0;
  let h=0;for(const c of key)h=h*31+c.charCodeAt(0)|0;const r=rngD(h);
  const pool=DAILY.filter(q=>!(q.k==='power'&&!S.helper)&&!((q.k==='box')&&S.level<3)&&!(q.lv&&S.level<q.lv)),pick=[];
  while(pick.length<3){const q=pool.splice(Math.floor(r()*pool.length),1)[0];pick.push({k:q.k,n:q.n,t:q.t,b:S.cnt[q.k]||0});}
  S.daily={d:key,list:pick,got:0,streak};if(S.level>=DAYMIN)S.daily.lv=daySpec(S,key);return true;
}
function rngD(s){return()=>{s=Math.imul(s^s>>>15,2246822519)+0x9E3779B9|0;return((s^s>>>13)>>>0)/4294967296;};}
const dHave=(S,q)=>Math.max(0,Math.min(q.n,(S.cnt[q.k]||0)-q.b));
const dReady=S=>S.daily&&!S.daily.got&&S.daily.list.every(q=>dHave(S,q)>=q.n);
/* підсумок рівня */
function applyStats(S,b){ // лічильники справ із поля
  const s=b.stat,d=(k,n)=>n&&count(S,k,n);
  s.tiles.forEach((n,t)=>d('t'+t,n));d('rocket',s.made.r||0);d('bomb',s.made.bomb||0);d('bird',s.made.bird||0);d('disco',s.made.disco||0);
  for(const k of['box','ice','chain','bag','debt','cont','cat','boom'])d(k,s[k]);d('mix',s.mega);
  S.stat.bombs+=s.made.bomb||0;S.stat.rainbows+=s.made.disco||0;
  b.stat={tiles:[0,0,0,0,0],made:{},combo:0,box:0,ice:0,chain:0,bag:0,debt:0,cont:0,cat:0,casc:0,mega:0,boom:0};
}
function winLevel(S,L,left,max,opt){
  const boss=opt.boss,st=boss?starsFor(left,max):starsFor(left,max),first=!S.stars[L],old=S.stars[L]||0;
  let cash=reward(Math.min(L,LAST))*(1+.1*up(S,'bonus'))*(first?1:.4)*(boss?2:1)*(1+.1*(st-1));
  cash=Math.round(cash+income(S)*12);const res=Math.round((5+L*.7)*fat(S)*(first?1:.4)*(boss?2.5:1));
  if(L===BILL&&first)cash+=Math.max(0,Math.round(GOAL-S.cash-cash));   // контрольний пакет
  S.cash+=cash;S.str+=res;S.know+=res;S.net+=res;
  S.stars[L]=Math.max(old,st);S.wins++;S.fails[L]=0;if(S.weakFor>0)S.weakFor--;if(S.raidIn>0)S.raidIn--;
  count(S,'win');if(st===3)count(S,'win3');if(!opt.boosted)count(S,'clean');
  const gift=[];if(boss){S.stat.bosses++;count(S,'boss');if(L===BILL)count(S,'boss7');if(L===LAST)count(S,'boss10');gift.push('hammer','rocket','moves');}else if(first&&L%3===0)gift.push(['hammer','shuffle','rocket','moves'][(L/3|0)%4]);
  gift.forEach(g=>S.boost[g]++);
  if(first&&L===S.level){S.level++;S.hot=(S.hot||0)+1;S.stat.hot=Math.max(S.stat.hot||0,S.hot);}
  return {st,cash,res,gift,first,better:st>old};
}
function loseLevel(S,L){S.fails[L]=(S.fails[L]||0)+1;if(L===S.level)S.hot=0;}
/* скриня розділу за 12, 20 і 28 зірок */
const CHESTS=[12,20,28];
const chStars=(S,ch)=>{let n=0;for(let L=(ch-1)*PER+1;L<=ch*PER;L++)n+=S.stars[L]||0;return n;};
const chestReady=(S,ch)=>CHESTS.findIndex((n,i)=>chStars(S,ch)>=n&&!(S.chest[ch+'-'+i]));
function openChest(S,ch,i){S.chest[ch+'-'+i]=1;const cash=Math.round(reward(ch*PER)*[.4,.7,1.2][i]),b=[['hammer','shuffle'],['rocket','moves'],['hammer','rocket','moves']][i];S.cash+=cash;b.forEach(x=>S.boost[x]++);return{cash,b};}
/* фора: після двох поразок поспіль на рівні +2 ходи, максимум +6 */
const mercy=(S,L)=>Math.min(6,Math.max(0,(S.fails[L]||0)-1)*2);
/* кураж: перемоги на нових рівнях поспіль дають фішки на старті; поразка гасить */
const HOT=[[3,'r'],[6,'bomb'],[10,'disco']];
const hotStart=(S,L)=>L===S.level&&L>4?HOT.filter(h=>(S.hot||0)>=h[0]).map(h=>h[1]):[];
const startSpecials=(S,L)=>{const a=[];if(up(S,'bomb'))a.push('bomb');if(up(S,'rainbow')&&L%3===0)a.push('disco');return a.concat(hotStart(S,L));};
/* рівень дня: поле з уже пройдених місць і одна дивина. Числа: mv зміна ходів, k множник цілей */
const TWISTS=[
 {id:'rockets',n:'Ракетний день',t:'На полі вже чекають чотири ракети.',start:['r','r','r','r'],mv:-1},
 {id:'four',n:'Пейджери вимерли',t:'Чотири кольори замість п’яти: каскади так і сиплються.',colors:4,mv:-8},
 {id:'disco',n:'Диско-ніч',t:'Дві диско-кулі на старті. Поєднай їх, якщо зможеш.',start:['disco','disco'],mv:-2},
 {id:'birds',n:'Голубина пошта',t:'П’ять голубів уже на полі й чекають доручень.',start:['bird','bird','bird','bird','bird'],mv:0},
 {id:'blitz',n:'Бліц',t:'Удвічі менше цілей і ходів. Думай швидко!',k:.5,mk:.6,mv:0},
 {id:'frost',n:'Ожеледь',t:'За ніч підмерзло: внизу лежить лід.',ice:1,mv:-1},
 {id:'bombs',n:'День піротехніка',t:'Три петарди на старті. Бережи вуха.',start:['bomb','bomb','bomb'],mv:-1}
];
const DAYMIN=5;
function daySpec(S,key){
  let h=7;for(const c of key)h=h*33+c.charCodeAt(0)|0;const r=rngD(h^0x5bd1);r();
  const top=Math.min(S.level-1,LAST),pool=[];for(let L=Math.max(3,top-24);L<=top;L++)if(!isBoss(L)&&LV[L-1][0]!=='full')pool.push(L);
  return {n:pool[Math.floor(r()*pool.length)]||3,tw:TWISTS[Math.floor(r()*TWISTS.length)].id,seed:Math.floor(r()*1e9)};
}
function dayCfg(S){
  const d=S.daily.lv,c=levelCfg(d.n),w=TWISTS.find(x=>x.id===d.tw)||TWISTS[0];c.L=S.level;c.kind='day';c.tw=w;
  if(w.colors){c.colors=w.colors;const t4=c.goals.find(g=>g.k==='t4');if(t4){c.goals=c.goals.filter(g=>g!==t4);const o=c.goals.find(g=>g.k==='t1');if(o)o.need+=Math.round(t4.need/2);else c.goals.push({k:'t1',need:t4.need});}}
  if(w.k)c.goals.forEach(g=>{if(/^t\d/.test(g.k))g.need=Math.max(5,Math.round(g.need*w.k));});
  if(w.ice){c.map=c.map.map((row,r)=>r<5?row:row.replace(/\./g,'i'));if(!c.goals.some(g=>g.k==='ice'))c.goals=c.goals.slice(0,2).concat([{k:'ice',need:0}]);c.goals.forEach(g=>{if(/^t\d/.test(g.k))g.need=Math.round(g.need*.75);});}
  c.moves=Math.max(8,Math.round(c.moves*(w.mk||1))+w.mv);c.dstart=w.start||[];return c;
}
/* доріжка на сім перемог у рівні дня; пропущені дні нічого не забирають */
const WEEK=[['hammer'],['shuffle','shuffle'],['rocket'],['moves'],['hammer','rocket'],['moves','moves'],['hammer','hammer','rocket','rocket','moves','moves']];
function winDay(S){
  const i=(S.week||0)%7,cash=Math.round(reward(Math.min(S.level,LAST))*(i===6?3:.9)),b=WEEK[i];S.week=(S.week||0)+1;S.daily.won=1;S.cash+=cash;b.forEach(x=>S.boost[x]++);count(S,'day');return {i,cash,b};
}
if(typeof module!=='undefined')module.exports={TIERS,CHAPTERS,MAPS,LV,BOSSES,MOVES,levelCfg,raidCfg,reward,ITEMS,UPS,BOOSTS,boostCost,contCost,QUESTS,DAILY,fresh,migrate,up,incomeBase,income,tier,ownedIn,tierOpen,afford,fat,bossNeeds,starsFor,helperNeed,earnTiles,count,syncQuests,qHave,qReady,claimQuest,syncDaily,dReady,applyStats,winLevel,loseLevel,mercy,startSpecials,chapterOf,isBoss,LAST,BILL,PER,GOAL,chestReady,openChest,HELPERS,HOT,hotStart,TWISTS,daySpec,dayCfg,winDay,DAYMIN};

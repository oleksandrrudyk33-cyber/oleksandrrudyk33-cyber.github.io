'use strict';
/* ===== Дані гри «Золотий стіл» ===== */
const SLOTS = ['weapon', 'shield', 'helm', 'body', 'boots', 'amulet'];
const SLOT_NAME = { weapon: 'Зброя', shield: 'Щит', helm: 'Шолом', body: 'Броня', boots: 'Взуття', amulet: 'Оберіг' };

const RARITY = [
  { id: 'common', name: 'Звичайне', color: '#b9b9b9', mul: 1.0, aff: 0, w: 60 },
  { id: 'good', name: 'Добротне', color: '#5fd35f', mul: 1.18, aff: 1, w: 27 },
  { id: 'rare', name: 'Рідкісне', color: '#4aa3ff', mul: 1.4, aff: 2, w: 9 },
  { id: 'epic', name: 'Епічне', color: '#b25cff', mul: 1.7, aff: 3, w: 2.8 },
  { id: 'legend', name: 'Легендарне', color: '#ffa526', mul: 2.1, aff: 4, w: 0.6 }
];

/* tier = акт (1..5), визначає вигляд і назву; look — вигляд на герої */
const BASES = [
  { id: 'club', slot: 'weapon', n: 'Дрючок', tier: 1, mod: 1.0, cd: 0.9, reach: 20, look: { type: 'club' } },
  { id: 'hatchet', slot: 'weapon', n: 'Сокирка', tier: 1, mod: 1.1, cd: 1.0, reach: 20, look: { type: 'axe' } },
  { id: 'spear', slot: 'weapon', n: 'Спис', tier: 2, mod: 1.0, cd: 0.9, reach: 30, look: { type: 'spear' } },
  { id: 'mace', slot: 'weapon', n: 'Булава', tier: 2, mod: 1.2, cd: 1.1, reach: 20, look: { type: 'mace' } },
  { id: 'sword', slot: 'weapon', n: 'Меч', tier: 3, mod: 1.1, cd: 0.85, reach: 24, look: { type: 'sword' } },
  { id: 'waxe', slot: 'weapon', n: 'Бойова сокира', tier: 3, mod: 1.35, cd: 1.15, reach: 22, look: { type: 'axe' } },
  { id: 'saber', slot: 'weapon', n: 'Шабля', tier: 4, mod: 1.1, cd: 0.75, reach: 24, look: { type: 'saber' } },
  { id: 'varsword', slot: 'weapon', n: 'Варязький меч', tier: 4, mod: 1.35, cd: 0.95, reach: 25, look: { type: 'sword' } },
  { id: 'royal', slot: 'weapon', n: 'Княжий меч', tier: 5, mod: 1.35, cd: 0.8, reach: 26, look: { type: 'royal' } },
  { id: 'gmace', slot: 'weapon', n: 'Золота булава', tier: 5, mod: 1.6, cd: 1.1, reach: 22, look: { type: 'mace' } },

  { id: 'wicker', slot: 'shield', n: 'Лозовий щит', tier: 1, mod: 1, look: { style: 'wicker' } },
  { id: 'round', slot: 'shield', n: 'Круглий щит', tier: 2, mod: 1, look: { style: 'round' } },
  { id: 'rimmed', slot: 'shield', n: 'Щит з умбоном', tier: 3, mod: 1, look: { style: 'rimmed' } },
  { id: 'kite', slot: 'shield', n: 'Мигдалевидний щит', tier: 4, mod: 1, look: { style: 'kite' } },
  { id: 'rshield', slot: 'shield', n: 'Княжий щит', tier: 5, mod: 1, look: { style: 'royal' } },

  { id: 'cap', slot: 'helm', n: 'Повстяна шапка', tier: 1, mod: 1, look: { style: 'cap' } },
  { id: 'cone', slot: 'helm', n: 'Шишак', tier: 2, mod: 1, look: { style: 'cone' } },
  { id: 'nasal', slot: 'helm', n: 'Шолом з наносником', tier: 3, mod: 1, look: { style: 'nasal' } },
  { id: 'aventail', slot: 'helm', n: 'Шолом з бармицею', tier: 4, mod: 1, look: { style: 'aventail' } },
  { id: 'rhelm', slot: 'helm', n: 'Княжий шолом', tier: 5, mod: 1, look: { style: 'royal' } },

  { id: 'shirt', slot: 'body', n: 'Льняна сорочка', tier: 1, mod: 1, look: { style: 'shirt' } },
  { id: 'leather', slot: 'body', n: 'Шкіряна куртка', tier: 2, mod: 1, look: { style: 'leather' } },
  { id: 'chain', slot: 'body', n: 'Кольчуга', tier: 3, mod: 1, look: { style: 'chain' } },
  { id: 'lamellar', slot: 'body', n: 'Пластинчатий панцир', tier: 4, mod: 1, look: { style: 'lamellar' } },
  { id: 'rarmor', slot: 'body', n: 'Княжа броня', tier: 5, mod: 1, look: { style: 'royal' } },

  { id: 'lapti', slot: 'boots', n: 'Лапті', tier: 1, mod: 1, look: { style: 'lapti' } },
  { id: 'shoes', slot: 'boots', n: 'Черевики', tier: 2, mod: 1, look: { style: 'shoes' } },
  { id: 'boots', slot: 'boots', n: 'Шкіряні чоботи', tier: 3, mod: 1, look: { style: 'boots' } },
  { id: 'iron', slot: 'boots', n: 'Окуті чоботи', tier: 4, mod: 1, look: { style: 'iron' } },
  { id: 'rboots', slot: 'boots', n: 'Княжі чоботи', tier: 5, mod: 1, look: { style: 'royal' } },

  { id: 'am1', slot: 'amulet', n: 'Оберіг-мотанка', tier: 1, mod: 1, look: {} },
  { id: 'am2', slot: 'amulet', n: 'Вовчий зуб', tier: 2, mod: 1, look: {} },
  { id: 'am3', slot: 'amulet', n: 'Бронзова гривна', tier: 3, mod: 1, look: {} },
  { id: 'am4', slot: 'amulet', n: 'Перунів знак', tier: 4, mod: 1, look: {} },
  { id: 'am5', slot: 'amulet', n: 'Золота гривна', tier: 5, mod: 1, look: {} }
];
const BASE = {}; BASES.forEach(b => BASE[b.id] = b);

/* основні характеристики за слотом: (a + b*ilvl) * mod * рідкість */
const MAIN = {
  weapon: { atk: [4, 3.2] },
  shield: { def: [2, 1.6], hp: [3, 2] },
  helm: { def: [1, 1.1], hp: [6, 4] },
  body: { def: [2, 2.0], hp: [8, 6] },
  boots: { def: [1, 0.9], hp: [4, 3] },
  amulet: {}
};

const ALL = 'weapon,shield,helm,body,boots,amulet';
const AFFIXES = [
  { k: 'atk', s: ALL, v: n => 1.6 + 1.0 * n, god: 'Перуна', w: 10 },
  { k: 'atkPct', s: 'weapon,amulet,body', lo: .04, hi: .09, god: 'Перуна', w: 7 },
  { k: 'def', s: ALL, v: n => 1 + .75 * n, god: 'Дажбога', w: 10 },
  { k: 'defPct', s: 'shield,body,helm,amulet', lo: .04, hi: .10, god: 'Дажбога', w: 7 },
  { k: 'hp', s: ALL, v: n => 6 + 4.5 * n, god: 'Дажбога', w: 10 },
  { k: 'hpPct', s: 'body,shield,helm,boots,amulet', lo: .04, hi: .10, god: 'Дажбога', w: 7 },
  { k: 'spd', s: 'weapon,boots,amulet,helm', lo: .03, hi: .07, god: 'Стрибога', w: 6 },
  { k: 'crit', s: 'weapon,amulet,helm', lo: .02, hi: .045, god: 'Ярила', w: 6 },
  { k: 'critDmg', s: 'weapon,amulet', lo: .08, hi: .16, god: 'Перуна', w: 5 },
  { k: 'luck', s: 'boots,amulet,helm,body,shield', lo: .05, hi: .12, god: 'Велеса', w: 5 },
  { k: 'lifesteal', s: 'weapon,amulet', lo: .01, hi: .025, god: 'Мокоші', w: 3 },
  { k: 'regen', s: 'body,shield,amulet,boots', v: n => .25 + .1 * n, god: 'Мокоші', w: 4 }
];
const AFFIX = {}; AFFIXES.forEach(a => AFFIX[a.k] = a);
const STAT_LABEL = {
  atk: 'Атака', def: 'Захист', hp: 'Здоров\'я', atkPct: 'Атака', defPct: 'Захист', hpPct: 'Здоров\'я',
  spd: 'Швидкість атаки', crit: 'Шанс крит. удару', critDmg: 'Крит. шкода', luck: 'Удача',
  lifesteal: 'Життєкрадіжка', regen: 'Відновлення здоров\'я'
};

const LEGEND_NAMES = {
  weapon: ['Кладенець Святослава', 'Булава Добрині', 'Меч Рюрика'],
  shield: ['Щит Олега', 'Щит Ярослава Мудрого'],
  helm: ['Шапка Мономаха', 'Шолом Олега Віщого'],
  body: ['Броня Іллі Муромця', 'Кольчуга Володимира'],
  boots: ['Чоботи-скороходи', 'Чоботи Святого Володимира'],
  amulet: ['Перунів Громовик', 'Гривна Рюриковичів']
};

/* ===== Підсилення в дорозі (діють до кінця рівня) ===== */
const PERKS = [
  { id: 'perun', n: 'Благословення Перуна', d: '+25% до атаки', ic: 'sword', rar: 0, m: { atkPct: .25 } },
  { id: 'dazh', n: 'Захист Дажбога', d: '+30% до захисту', ic: 'shield', rar: 0, m: { defPct: .30 } },
  { id: 'oak', n: 'Дубова міць', d: '+25% до здоров\'я', ic: 'heart', rar: 0, m: { hpPct: .25 }, heal: .25 },
  { id: 'strib', n: 'Вітер Стрибога', d: '+20% до швидкості атаки', ic: 'bolt', rar: 0, m: { spd: .20 } },
  { id: 'wolf', n: 'Вовче чуття', d: '+12% до шансу крит. удару', ic: 'star', rar: 0, m: { crit: .12 } },
  { id: 'march', n: 'Прудкий хід', d: '+30% до швидкості ходьби', ic: 'boot', rar: 0, m: { move: .30 } },
  { id: 'honey', n: 'Хмільний мед', d: 'Миттєво відновлює 50% здоров\'я', ic: 'cup', rar: 0, heal: .5 },
  { id: 'wagon', n: 'Купецька винагорода', d: 'Одразу додає золото', ic: 'coin', rar: 0, gold: 1 },
  { id: 'wisdom', n: 'Мудрість волхва', d: '+60% до досвіду', ic: 'star', rar: 0, m: { xp: .6 } },
  { id: 'veles', n: 'Дари Велеса', d: '+40% золота та +15% удачі', ic: 'clover', rar: 1, m: { goldPct: .4, luck: .15 } },
  { id: 'mokosh', n: 'Милість Мокоші', d: 'Відновлює 2% здоров\'я щосекунди', ic: 'drop', rar: 1, m: { regenPct: .02 } },
  { id: 'blood', n: 'Жага крові', d: '+8% життєкрадіжки', ic: 'heart', rar: 1, m: { lifesteal: .08 } },
  { id: 'rage', n: 'Лють берсерка', d: '+60% до крит. шкоди', ic: 'sword', rar: 1, m: { critDmg: .6 } },
  { id: 'thorn', n: 'Колючі обладунки', d: 'Повертає 30% отриманої шкоди', ic: 'shield', rar: 1, m: { thorns: .3 } },
  { id: 'song', n: 'Бойова пісня дружини', d: '+12% до атаки, захисту й здоров\'я', ic: 'star', rar: 1, m: { atkPct: .12, defPct: .12, hpPct: .12 }, heal: .12 },
  { id: 'charm', n: 'Щасливий оберіг', d: 'Наступні скриня й бос дадуть кращу здобич', ic: 'clover', rar: 1, flag: 'rarBoost' },
  { id: 'swarog', n: 'Дар Сварога', d: '+50% до атаки, +30% до захисту', ic: 'sword', rar: 2, m: { atkPct: .5, defPct: .3 } },
  { id: 'second', n: 'Друге дихання', d: 'Раз за рівень: смертельний удар лишає тебе живим і лікує 40%', ic: 'heart', rar: 2, flag: 'revive' },
  { id: 'storm', n: 'Грім і блискавка', d: '+35% до швидкості атаки, +15% до крит. шансу', ic: 'bolt', rar: 2, m: { spd: .35, crit: .15 } }
];
const PERK_RAR = [
  { name: 'Дар', color: '#d8c9a3' },
  { name: 'Рідкісний дар', color: '#4aa3ff' },
  { name: 'Священний дар', color: '#ffa526' }
];

const PERK_EVENTS = [
  { prop: 'volkhv', t: 'Волхв на узбіччі', d: 'Старий волхв кличе до вогнища: «Обери дар, воїне».' },
  { prop: 'idol', t: 'Капище в гаю', d: 'Дерев\'яний ідол дивиться з-під гілок. Принеси шану — боги відповідять.' },
  { prop: 'cart', t: 'Купецький обоз', d: 'Торгівці дякують за охорону на шляху й діляться чим можуть.' },
  { prop: 'well', t: 'Цілюще джерело', d: 'Холодна вода з джерела наповнює тіло силою.' }
];

const FORK_OPTIONS = [
  { n: 'Битий шлях', d: 'Менше ворогів. Здобич звичайна.', enemyMul: .7, goldMul: 1, drop: 1, chests: 0, boost: 0, ic: 'boot' },
  { n: 'Глуха стежка', d: 'Більше ворогів, але +60% золота й частіший лут.', enemyMul: 1.4, goldMul: 1.6, drop: 1.7, chests: 0, boost: 0, ic: 'clover' },
  { n: 'Курган зі скарбом', d: 'Дві додаткові скрині, та сторожа лютує.', enemyMul: 1.3, goldMul: 1, drop: 1, chests: 2, boost: 1, ic: 'coin' }
];

/* ===== Вороги ===== */
const ENEMIES = {
  wolf: { n: 'Вовк', kind: 'wolf', hp: .8, atk: .85, spd: 48, rng: 11, cd: 1.0 },
  boar: { n: 'Кабан', kind: 'boar', hp: 1.35, atk: 1.0, spd: 38, rng: 12, cd: 1.35 },
  dragon: { n: 'Змій', kind: 'dragon', hp: 1.6, atk: 1.3, spd: 22, rng: 46, cd: 1.5 },
  bear: { n: 'Ведмідь', kind: 'bear', hp: 2.0, atk: 1.4, spd: 28, rng: 16, cd: 1.5 },
  bog: { n: 'Болотяник', kind: 'bog', hp: 1.2, atk: .95, spd: 24, rng: 14, cd: 1.4 },
  bandit: { n: 'Розбійник', kind: 'human', hp: 1.0, atk: 1.0, spd: 32, rng: 16, cd: 1.15,
    look: { body: 'leather', bodyMain: '#5d4a38', boots: 'shoes', wType: 'club', wTier: 1, hair: '#2f2418', skin: '#d6a07a', beard: 1 } },
  pecheneg: { n: 'Печеніг', kind: 'human', hp: 1.1, atk: 1.1, spd: 34, rng: 18, cd: 1.05,
    look: { body: 'leather', bodyMain: '#7a5a2e', helm: 'fur', boots: 'shoes', wType: 'saber', wTier: 2, skin: '#c99a68', hair: '#1c1410' } },
  polovets: { n: 'Половець', kind: 'human', hp: 1.2, atk: 1.2, spd: 34, rng: 18, cd: 1.0,
    look: { body: 'lamellar', helm: 'cone', boots: 'boots', wType: 'saber', wTier: 3, shield: 'round', skin: '#c99a68', hair: '#1c1410' } },
  varyag: { n: 'Варяг', kind: 'human', hp: 1.5, atk: 1.2, spd: 28, rng: 18, cd: 1.25,
    look: { body: 'chain', helm: 'nasal', boots: 'boots', wType: 'axe', wTier: 3, shield: 'rimmed', skin: '#e8c4a0', hair: '#c9a43c', beard: 1 } },
  rebel: { n: 'Бунтівник', kind: 'human', hp: 1.4, atk: 1.3, spd: 30, rng: 18, cd: 1.1,
    look: { body: 'chain', bodyMain: '#8e5a5a', helm: 'aventail', boots: 'iron', wType: 'sword', wTier: 3, shield: 'kite', skin: '#e3b48e', hair: '#4a3020' } },
  upyr: { n: 'Упир', kind: 'human', hp: 1.0, atk: 1.4, spd: 42, rng: 14, cd: .9,
    look: { body: 'shirt', bodyMain: '#4a4350', boots: 'lapti', skin: '#b9c9c2', hair: '#1a1a22', claws: 1 } }
};

/* ===== Акти й рівні ===== */
const ACTS = [
  { rank: 'Смерд', tier: 1, title: 'Смерд', story: 'Ти — простий смерд у селі під Києвом. Часи тривожні: вовки виходять із лісу, а розбійники — на шлях. Бери дрючок і захищай рідну хату.' },
  { rank: 'Ратник', tier: 2, title: 'Ратник', story: 'Громада побачила, що ти вмієш битися. Тебе взяли в ополчення. Попереду шлях до Києва та степові набіги печенігів.' },
  { rank: 'Дружинник', tier: 3, title: 'Дружинник', story: 'Князь помітив твою відвагу й узяв до дружини. Тепер ти їздиш у походи: половецький степ, нетрі та далекі шляхи.' },
  { rank: 'Воєвода', tier: 4, title: 'Воєвода', story: 'Дружина тобі довіряє, і князь вручає тобі полки. Облоги, перевертні в горах і битви з ханами — на твоїх плечах.' },
  { rank: 'Князь', tier: 5, title: 'Князь', story: 'Бояри й дружина кличуть тебе на золотий стіл. Лишилося здолати суперників і чудовисько, що тримає Київ у страху.' }
];

const STAGES = [
  { n: 'Рідне село', biome: 'village', pool: { wolf: 3, boar: 2 }, boss: { n: 'Вожак вовків', kind: 'wolf', big: 2, pal: 'darkwolf' } },
  { n: 'Дрімучий ліс', biome: 'forest', pool: { wolf: 3, boar: 2, bandit: 2 }, boss: { n: 'Ведмідь-шатун', kind: 'bear', big: 1 } },
  { n: 'Болото', biome: 'swamp', pool: { bog: 3, bandit: 2, wolf: 1 }, boss: { n: 'Болотяник-старійшина', kind: 'bog', big: 2 } },

  { n: 'Шлях до Києва', biome: 'road', pool: { bandit: 3, wolf: 2, boar: 2 }, boss: { n: 'Ватажок розбійників', kind: 'human', big: 2, e: 'bandit', look: { body: 'leather', bodyMain: '#3d2f26', helm: 'cap', boots: 'boots', wType: 'axe', wTier: 2, shield: 'round', skin: '#d6a07a', hair: '#2f2418', beard: 1 } } },
  { n: 'Придніпров\'я', biome: 'river', pool: { pecheneg: 3, bandit: 2, wolf: 1 }, boss: { n: 'Печенізький батир', kind: 'human', big: 2, e: 'pecheneg', look: { body: 'chain', bodyMain: '#6d5530', helm: 'fur', boots: 'boots', wType: 'saber', wTier: 3, shield: 'round', skin: '#c99a68', hair: '#1c1410' } } },
  { n: 'Змієві вали', biome: 'steppe', pool: { pecheneg: 3, wolf: 2, upyr: 1 }, boss: { n: 'Вовкулака', kind: 'wolf', big: 2, pal: 'werewolf' } },

  { n: 'Половецький степ', biome: 'steppe', pool: { polovets: 3, wolf: 2, pecheneg: 1 }, boss: { n: 'Половецький хан', kind: 'human', big: 2, e: 'polovets', look: { body: 'lamellar', helm: 'royal', boots: 'iron', wType: 'saber', wTier: 4, shield: 'round', skin: '#c99a68', hair: '#1c1410' } } },
  { n: 'Дрімучі нетрі', biome: 'forest', pool: { bandit: 2, upyr: 2, bog: 2 }, boss: { n: 'Соловей-розбійник', kind: 'human', big: 2, e: 'upyr', look: { body: 'leather', bodyMain: '#2f5a3a', helm: 'cap', boots: 'boots', wType: 'mace', wTier: 3, skin: '#a9c4a0', hair: '#1c3020', beard: 1 } } },
  { n: 'Дорога на Царгород', biome: 'road', pool: { varyag: 3, polovets: 2, bandit: 1 }, boss: { n: 'Варязький ярл', kind: 'human', big: 2, e: 'varyag', look: { body: 'chain', helm: 'aventail', boots: 'iron', wType: 'axe', wTier: 4, shield: 'kite', skin: '#e8c4a0', hair: '#d9b44a', beard: 1 } } },

  { n: 'Облога міста', biome: 'city', pool: { rebel: 3, polovets: 2, varyag: 1 }, boss: { n: 'Ватажок бунтівників', kind: 'human', big: 2, e: 'rebel', look: { body: 'lamellar', bodyMain: '#8e3030', helm: 'aventail', boots: 'iron', wType: 'sword', wTier: 4, shield: 'kite', skin: '#e3b48e', hair: '#4a3020', beard: 1 } } },
  { n: 'Карпатські ліси', biome: 'mountain', pool: { wolf: 2, upyr: 2, bandit: 1, bear: 1 }, boss: { n: 'Ведмідь-перевертень', kind: 'bear', big: 2, pal: 'werebear' } },
  { n: 'Поле битви', biome: 'steppe', pool: { polovets: 3, varyag: 2, pecheneg: 2 }, boss: { n: 'Хан Кончак', kind: 'human', big: 2, e: 'polovets', look: { body: 'lamellar', bodyMain: '#c9a43c', helm: 'royal', boots: 'royal', wType: 'saber', wTier: 5, shield: 'kite', skin: '#c99a68', hair: '#1c1410', beard: 1 } } },

  { n: 'Князівські усобиці', biome: 'road', pool: { rebel: 3, varyag: 2, upyr: 1 }, boss: { n: 'Князь-суперник', kind: 'human', big: 2, e: 'rebel', look: { body: 'royal', bodyMain: '#2f6b4a', helm: 'royal', boots: 'royal', wType: 'royal', wTier: 5, shield: 'royal', skin: '#e3b48e', hair: '#6b4423', beard: 1 } } },
  { n: 'Темні землі', biome: 'swamp', pool: { bog: 2, upyr: 3, wolf: 2 }, boss: { n: 'Кощій Безсмертний', kind: 'human', big: 2, e: 'upyr', look: { body: 'rags', bodyMain: '#2a2430', helm: 'cap', boots: 'boots', wType: 'sword', wTier: 5, skin: '#cfd8d2', hair: '#e8e8e8', beard: 1 } } },
  { n: 'Київ', biome: 'city', pool: { rebel: 2, varyag: 2, polovets: 2, upyr: 1 }, boss: { n: 'Змій Горинич', kind: 'dragon', big: 1 } }
];

const FINAL_TEXT = 'Київ перепочиває. Бояри склали присягу, на лобі князя — шапка Мономаха, а під ногами — золотий стіл. Руська земля згадуватиме твоє ім\'я. Та вороги не сплять: Русь потребує тебе знову — сильніші вороги, краща здобич.';

const BIOMES = {
  village: { sky: ['#7ec8f0', '#d8f1ff'], far: '#8fbf7e', mid: '#6fae6a', ground: '#5fa04b', ground2: '#4d8a3d', path: '#b8935c', obj: 'hut', tree: 'oak' },
  forest: { sky: ['#355a4c', '#79a58c'], far: '#2a4a3e', mid: '#1f3d31', ground: '#2f5a3a', ground2: '#244a2e', path: '#6d5233', obj: 'pine', tree: 'pine', dark: .18 },
  swamp: { sky: ['#52705f', '#b2c4a8'], far: '#46614f', mid: '#3a5545', ground: '#3d5a43', ground2: '#2f4a38', path: '#5a4a35', obj: 'dead', tree: 'dead', fog: 1, dark: .1 },
  road: { sky: ['#f2b06a', '#ffe9be'], far: '#c79a58', mid: '#b3893f', ground: '#a1913f', ground2: '#8a7b33', path: '#b08650', obj: 'birch', tree: 'birch' },
  river: { sky: ['#7ec8f0', '#e3f4ff'], far: '#79a58a', mid: '#5d9a5d', ground: '#5e9d4a', ground2: '#4a8a3a', path: '#b8935c', obj: 'oak', tree: 'oak', river: 1 },
  steppe: { sky: ['#e8c27a', '#fff0c8'], far: '#d6b36a', mid: '#c9a45a', ground: '#c8a95a', ground2: '#b3944a', path: '#a98a4e', obj: 'kurgan', tree: 'kurgan' },
  mountain: { sky: ['#6b88b0', '#d2deee'], far: '#8da2bf', mid: '#5a7a60', ground: '#4e6b4a', ground2: '#3d5a3c', path: '#7a6a55', obj: 'pine', tree: 'pine', peaks: 1 },
  city: { sky: ['#f2a65a', '#ffe3ae'], far: '#c79868', mid: '#a67c52', ground: '#8a7a62', ground2: '#75664f', path: '#9b8a70', obj: 'wall', tree: 'wall' }
};

/* ===== Дерево навичок: 1 очко за кожен рівень героя ===== */
const SKILL_TREE = [
  { id: 'war', n: 'Воїн', d: 'Атака, швидкість і крит', color: '#e0504a', skills: [
    { id: 'str', n: 'Міцна рука', ic: 'sword', max: 5, tier: 0, m: { atkPct: .03 }, d: '+3% до атаки' },
    { id: 'aim', n: 'Влучний удар', ic: 'star', max: 5, tier: 0, m: { crit: .015 }, d: '+1,5% до шансу крит. удару' },
    { id: 'fury', n: 'Лють', ic: 'sword', max: 5, tier: 1, m: { critDmg: .06 }, d: '+6% до крит. шкоди' },
    { id: 'haste', n: 'Швидкі руки', ic: 'bolt', max: 5, tier: 1, m: { spd: .025 }, d: '+2,5% до швидкості атаки' },
    { id: 'blood', n: 'Кров ворога', ic: 'heart', max: 5, tier: 2, m: { lifesteal: .008 }, d: '+0,8% життєкрадіжки' },
    { id: 'wrath', n: 'Перунів гнів', ic: 'bolt', max: 3, tier: 3, m: { atkPct: .08, critDmg: .08 }, d: '+8% до атаки та крит. шкоди' }
  ] },
  { id: 'def', n: 'Захисник', d: 'Живучість і захист', color: '#4aa3ff', skills: [
    { id: 'skin', n: 'Товста шкіра', ic: 'shield', max: 5, tier: 0, m: { defPct: .03 }, d: '+3% до захисту' },
    { id: 'vital', n: 'Міцне здоров\'я', ic: 'heart', max: 5, tier: 0, m: { hpPct: .03 }, d: '+3% до здоров\'я' },
    { id: 'recover', n: 'Відновлення', ic: 'drop', max: 5, tier: 1, m: { regenPct: .003 }, d: '+0,3% здоров\'я щосекунди' },
    { id: 'thorns', n: 'Колючий щит', ic: 'shield', max: 5, tier: 1, m: { thorns: .04 }, d: 'Повертає +4% шкоди нападнику' },
    { id: 'iron', n: 'Незламність', ic: 'shield', max: 5, tier: 2, m: { dmgRed: .02 }, d: '−2% отриманої шкоди' },
    { id: 'phoenix', n: 'Друге життя', ic: 'cup', max: 1, tier: 3, flag: 'revive', d: 'Раз за рівень: смертельний удар лишає живим і лікує 40%' }
  ] },
  { id: 'loot', n: 'Здобич', d: 'Золото, досвід і лут', color: '#e0b93b', skills: [
    { id: 'gold', n: 'Золота жилка', ic: 'coin', max: 5, tier: 0, m: { goldPct: .04 }, d: '+4% золота' },
    { id: 'learn', n: 'Допитливість', ic: 'star', max: 5, tier: 0, m: { xp: .04 }, d: '+4% досвіду' },
    { id: 'lucky', n: 'Щасливчик', ic: 'clover', max: 5, tier: 1, m: { luck: .03 }, d: '+3% удачі (рідкісніший лут)' },
    { id: 'walk', n: 'Швидка хода', ic: 'boot', max: 5, tier: 1, m: { move: .03 }, d: '+3% до швидкості ходьби' },
    { id: 'trade', n: 'Торговець', ic: 'coin', max: 5, tier: 2, m: { sell: .04, forge: .03 }, d: '+4% ціни продажу, −3% вартості кування' },
    { id: 'hoard', n: 'Скарбничий', ic: 'clover', max: 3, tier: 3, m: { drop: .15 }, d: '+15% шансу, що ворог залишить предмет' }
  ] }
];
const SKILL = {}; SKILL_TREE.forEach(b => b.skills.forEach(s => { s.branch = b.id; SKILL[s.id] = s; }));
const TIER_PTS = 5; // очок у гілці на кожен рівень глибини

/* ---------- комплекти предметів ---------- */
const SETS = [
  { id: 'druzh', n: 'Дружина Святослава', color: '#e0602e', act: 0,
    pieces: { weapon: 'Спис дружинника', shield: 'Щит дружинника', helm: 'Шолом дружинника', body: 'Броня дружинника', boots: 'Чоботи дружинника', amulet: 'Гривна дружинника' },
    bonus: { 2: { m: { atkPct: .08 }, d: '+8% атаки' }, 4: { m: { crit: .08, spd: .05 }, d: '+8% крит. шансу, +5% швидкості' }, 6: { m: { atkPct: .15, critDmg: .35 }, d: '+15% атаки, +35% крит. шкоди' } } },
  { id: 'bereg', n: 'Захист Берегині', color: '#5aa0e0', act: 0,
    pieces: { weapon: 'Посох Берегині', shield: 'Щит Берегині', helm: 'Вінок Берегині', body: 'Сорочка Берегині', boots: 'Постоли Берегині', amulet: 'Оберіг Берегині' },
    bonus: { 2: { m: { defPct: .10 }, d: '+10% захисту' }, 4: { m: { hpPct: .12, regenPct: .004 }, d: '+12% здоров\'я, відновлення' }, 6: { m: { dmgRed: .10, hpPct: .12 }, d: '−10% отриманої шкоди, +12% здоров\'я' } } },
  { id: 'kupets', n: 'Скарби купця', color: '#e0c040', act: 1,
    pieces: { weapon: 'Ціпок купця', shield: 'Щит караванника', helm: 'Шапка купця', body: 'Каптан купця', boots: 'Чоботи мандрівника', amulet: 'Печатка купця' },
    bonus: { 2: { m: { goldPct: .15 }, d: '+15% золота' }, 4: { m: { drop: .15, sell: .25 }, d: '+15% здобичі, +25% ціна продажу' }, 6: { m: { luck: .2, goldPct: .25 }, d: '+20% удачі, +25% золота' } } },
  { id: 'myslyv', n: 'Мисливець нетрів', color: '#5ab85a', act: 1,
    pieces: { weapon: 'Ратище мисливця', shield: 'Щит із барсучої шкіри', helm: 'Шолом із рогами', body: 'Ведмежа шкура', boots: 'Мисливські постоли', amulet: 'Ікло вовка' },
    bonus: { 2: { m: { spd: .08 }, d: '+8% швидкості атаки' }, 4: { m: { crit: .08, move: .10 }, d: '+8% крит. шансу, +10% швидкості ходи' }, 6: { m: { lifesteal: .05, critDmg: .3 }, d: '+5% життєкрадіжки, +30% крит. шкоди' } } },
  { id: 'volkhv', n: 'Спадок волхвів', color: '#b070e0', act: 2,
    pieces: { weapon: 'Жезл волхва', shield: 'Щит Перуна', helm: 'Вінець волхва', body: 'Риза волхва', boots: 'Постоли віщуна', amulet: 'Громовий оберіг' },
    bonus: { 2: { m: { xp: .15 }, d: '+15% досвіду' }, 4: { m: { hpPct: .10, luck: .08 }, d: '+10% здоров\'я, +8% удачі' }, 6: { m: { xp: .2, atkPct: .12, regenPct: .006 }, d: '+20% досвіду, +12% атаки, відновлення' } } },
  { id: 'knyaz', n: 'Регалії князя', color: '#e04848', act: 3,
    pieces: { weapon: 'Меч князя', shield: 'Княжий щит', helm: 'Княжа шапка', body: 'Княжа броня', boots: 'Княжі чоботи', amulet: 'Княжа гривна' },
    bonus: { 2: { m: { atkPct: .06, defPct: .06 }, d: '+6% атаки й захисту' }, 4: { m: { hpPct: .12, goldPct: .12 }, d: '+12% здоров\'я, +12% золота' }, 6: { m: { atkPct: .12, dmgRed: .08, goldPct: .2, xp: .15 }, d: '+12% атаки, −8% шкоди, +20% золота, +15% досвіду' } } }
];
const SETBY = {}; SETS.forEach(s => SETBY[s.id] = s);

/* ---------- табір ---------- */
const CAMP_MAX = 8;
const BUILDINGS = [
  { id: 'forge', n: 'Кузня', base: 100, d: 'Дешевше кування, трохи більше атаки', m: { forge: .05, atkPct: .01 }, say: ['дешевше кування', '+атаки'] },
  { id: 'market', n: 'Торжище', base: 80, d: 'Більше золота, вигідніший продаж', m: { goldPct: .04, sell: .05 } },
  { id: 'barracks', n: 'Дружинна казарма', base: 140, d: 'Атака й шанс крит. удару', m: { atkPct: .03, crit: .005 } },
  { id: 'church', n: 'Церква', base: 120, d: 'Здоров\'я та відновлення', m: { hpPct: .03, regenPct: .0015 } },
  { id: 'hunt', n: 'Мисливський двір', base: 110, d: 'Більше здобичі та удачі', m: { drop: .04, luck: .02 } },
  { id: 'terem', n: 'Княжий терем', base: 200, d: 'Досвід, захист і менше шкоди. Потребує розвитку інших споруд', m: { xp: .04, defPct: .02, dmgRed: .01 } }
];
const BLD = {}; BUILDINGS.forEach(b => BLD[b.id] = b);
const MOD_LABEL = { forge: 'знижка на кування', atkPct: 'атаки', sell: 'ціна продажу', goldPct: 'золота', crit: 'крит. шансу', hpPct: 'здоров\'я', regenPct: 'відновлення', drop: 'здобичі', luck: 'удачі', xp: 'досвіду', defPct: 'захисту', dmgRed: 'менше шкоди', spd: 'швидкості атаки', critDmg: 'крит. шкоди', lifesteal: 'життєкрадіжки', move: 'швидкості ходи' };

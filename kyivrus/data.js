'use strict';
/* ===== Дані гри «Золотий стіл» ===== */
const SLOTS = ['weapon', 'shield', 'helm', 'body', 'boots', 'amulet'];
const SLOT_NAME = { weapon: 'Зброя', shield: 'Друга рука', helm: 'Шолом', body: 'Броня', boots: 'Взуття', amulet: 'Оберіг' };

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

  { id: 'shirt', slot: 'body', n: 'Лляна сорочка', tier: 1, mod: 1, look: { style: 'shirt' } },
  { id: 'leather', slot: 'body', n: 'Шкіряна куртка', tier: 2, mod: 1, look: { style: 'leather' } },
  { id: 'chain', slot: 'body', n: 'Кольчуга', tier: 3, mod: 1, look: { style: 'chain' } },
  { id: 'lamellar', slot: 'body', n: 'Пластинчастий панцир', tier: 4, mod: 1, look: { style: 'lamellar' } },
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
BASES.push(
  { id: 'tesak', slot: 'weapon', n: 'Тесак', tier: 2, mod: 1.05, cd: .8, reach: 20, look: { type: 'shortsword' } },
  { id: 'chekan', slot: 'weapon', n: 'Чекан', tier: 3, mod: 1.2, cd: .9, reach: 20, look: { type: 'handaxe' } },
  { id: 'skramasaks', slot: 'weapon', n: 'Скрамасакс', tier: 4, mod: 1.3, cd: .7, reach: 22, look: { type: 'shortsword' } },
  { id: 'shestoper', slot: 'weapon', n: 'Шестопер', tier: 4, mod: 1.5, cd: 1.15, reach: 22, look: { type: 'mace' } },
  { id: 'rogatyna', slot: 'weapon', n: 'Рогатина', tier: 1, mod: .95, cd: .95, reach: 28, look: { type: 'spear' } },
  { id: 'kisten', slot: 'weapon', n: 'Кистень', tier: 1, mod: 1.05, cd: 1.0, reach: 18, look: { type: 'mace' } },
  { id: 'topir', slot: 'weapon', n: 'Топір', tier: 2, mod: 1.15, cd: 1.05, reach: 21, look: { type: 'axe' } },
  { id: 'skram', slot: 'weapon', n: 'Скрамасакс', tier: 2, mod: .95, cd: .78, reach: 20, look: { type: 'sword' } },
  { id: 'ratyshche', slot: 'weapon', n: 'Ратище', tier: 3, mod: 1.2, cd: 1.0, reach: 32, look: { type: 'spear' } },
  { id: 'kelep', slot: 'weapon', n: 'Келеп', tier: 3, mod: 1.4, cd: 1.2, reach: 21, look: { type: 'mace' } },
  { id: 'berdysh', slot: 'weapon', n: 'Бердиш', tier: 4, mod: 1.5, cd: 1.2, reach: 26, look: { type: 'axe' } },
  { id: 'bulat', slot: 'weapon', n: 'Булатна шабля', tier: 4, mod: 1.25, cd: .8, reach: 24, look: { type: 'saber' } },
  { id: 'palash', slot: 'weapon', n: 'Палаш', tier: 5, mod: 1.5, cd: .7, reach: 26, look: { type: 'saber' } },
  { id: 'rspear', slot: 'weapon', n: 'Князівський спис', tier: 5, mod: 1.45, cd: .85, reach: 34, look: { type: 'spear' } },

  { id: 'pavesa', slot: 'shield', n: 'Павеза', tier: 1, mod: 1.1, look: { style: 'wicker' } },
  { id: 'chervl', slot: 'shield', n: 'Червлений щит', tier: 2, mod: 1.1, look: { style: 'round' } },
  { id: 'vshield', slot: 'shield', n: 'Варязький щит', tier: 3, mod: 1.12, look: { style: 'rimmed' } },
  { id: 'romb', slot: 'shield', n: 'Ромбічний щит', tier: 4, mod: 1.1, look: { style: 'kite' } },
  { id: 'gshield', slot: 'shield', n: 'Золочений щит', tier: 5, mod: 1.15, look: { style: 'royal' } },

  { id: 'kolpak', slot: 'helm', n: 'Колпак', tier: 1, mod: 1.1, look: { style: 'cap' } },
  { id: 'misyurka', slot: 'helm', n: 'Мисюрка', tier: 2, mod: 1.1, look: { style: 'cone' } },
  { id: 'nhelm', slot: 'helm', n: 'Шолом із личиною', tier: 3, mod: 1.12, look: { style: 'nasal' } },
  { id: 'ahelm', slot: 'helm', n: 'Шолом-ерихонка', tier: 4, mod: 1.1, look: { style: 'aventail' } },
  { id: 'ghelm', slot: 'helm', n: 'Золотий шолом', tier: 5, mod: 1.15, look: { style: 'royal' } },

  { id: 'kozhukh', slot: 'body', n: 'Кожух', tier: 1, mod: 1.1, look: { style: 'shirt' } },
  { id: 'kuyak', slot: 'body', n: 'Куяк', tier: 2, mod: 1.1, look: { style: 'leather' } },
  { id: 'bakhterets', slot: 'body', n: 'Бахтерець', tier: 3, mod: 1.12, look: { style: 'chain' } },
  { id: 'yushman', slot: 'body', n: 'Юшман', tier: 4, mod: 1.1, look: { style: 'lamellar' } },
  { id: 'kaftan', slot: 'body', n: 'Княжий каптан', tier: 5, mod: 1.15, look: { style: 'royal' } },

  { id: 'postoly', slot: 'boots', n: 'Постоли', tier: 1, mod: 1.1, look: { style: 'lapti' } },
  { id: 'sapyan', slot: 'boots', n: 'Сап\'янові чоботи', tier: 2, mod: 1.1, look: { style: 'shoes' } },
  { id: 'yukht', slot: 'boots', n: 'Юхтові чоботи', tier: 3, mod: 1.12, look: { style: 'boots' } },
  { id: 'cboots', slot: 'boots', n: 'Кольчужні чоботи', tier: 4, mod: 1.1, look: { style: 'iron' } },
  { id: 'gboots', slot: 'boots', n: 'Золочені чоботи', tier: 5, mod: 1.15, look: { style: 'royal' } },

  { id: 'am1b', slot: 'amulet', n: 'Мідний хрестик', tier: 1, mod: 1, look: {} },
  { id: 'am2b', slot: 'amulet', n: 'Ведмежий кіготь', tier: 2, mod: 1, look: {} },
  { id: 'am3b', slot: 'amulet', n: 'Срібна гривна', tier: 3, mod: 1, look: {} },
  { id: 'am4b', slot: 'amulet', n: 'Громовик', tier: 4, mod: 1, look: {} },
  { id: 'am5b', slot: 'amulet', n: 'Золота монета Русі', tier: 5, mod: 1, look: {} }
);
/* ===== Особливі властивості (епічні й легендарні) ===== */
const ITEM_FX = [
  { id: 'burn', n: 'Пекельний вогонь', s: 'weapon,amulet', v: [.5, .9], d: v => '18% шанс підпалити ворога: +' + Math.round(v * 100) + '% шкоди' },
  { id: 'thunder', n: 'Перунів грім', s: 'weapon,amulet', v: [.5, .9], d: v => 'Крит. удар б\'є блискавкою по сусіду: ' + Math.round(v * 100) + '% шкоди' },
  { id: 'vamp', n: 'Жага перемоги', s: 'helm,body,amulet', v: [.04, .08], d: v => 'За кожне вбивство лікує ' + Math.round(v * 100) + '% здоров\'я' },
  { id: 'greed', n: 'Золота лихоманка', s: 'boots,helm,amulet', v: [.25, .5], d: v => '+' + Math.round(v * 100) + '% золота за вбивство' },
  { id: 'block', n: 'Відсіч', s: 'shield,body', v: [.10, .20], d: v => Math.round(v * 100) + '% шанс відбити удар повністю' },
  { id: 'rage', n: 'Бойовий гнів', s: 'weapon,body,amulet', v: [.15, .30], d: v => '+' + Math.round(v * 100) + '% атаки, коли здоров\'я нижче 50%' }
];
const FXBY = {}; ITEM_FX.forEach(f => FXBY[f.id] = f);
const TINTS = [null, '#7a3a3a', '#3a5a8a', '#3a6a4a', '#6a4a7a', '#8a6a2a', '#4a4a52', '#8a3a5a'];
/* ===== Класи зброї: одноручна / дворучна / дальня / друга рука (замість щита) ===== */
BASES.push(
  // одноручні (з щитом або з другим клинком)
  { id: 'hoe', slot: 'weapon', n: 'Мотика', tier: 1, mod: .9, cd: .95, reach: 20, look: { type: 'hoe' } },
  { id: 'sickle', slot: 'weapon', n: 'Серп', tier: 1, mod: .85, cd: .72, reach: 18, look: { type: 'handaxe' } },
  { id: 'flail', slot: 'weapon', n: 'Ціп', tier: 2, mod: 1.1, cd: 1.1, reach: 22, look: { type: 'flail' } },
  { id: 'gsword', slot: 'weapon', n: 'Гладіус', tier: 3, mod: 1.05, cd: .78, reach: 22, look: { type: 'shortsword' } },
  // дворучні (друга рука зайнята — щит не діє)
  { id: 'scythe', slot: 'weapon', n: 'Коса', tier: 1, mod: 1.5, cd: 1.3, reach: 28, hands: 2, look: { type: 'scythe' } },
  { id: 'pitchfork', slot: 'weapon', n: 'Вила', tier: 1, mod: 1.35, cd: 1.15, reach: 30, hands: 2, look: { type: 'pitchfork' } },
  { id: 'greataxe', slot: 'weapon', n: 'Дворучна сокира', tier: 2, mod: 1.75, cd: 1.35, reach: 24, hands: 2, look: { type: 'axe2' } },
  { id: 'claymore', slot: 'weapon', n: 'Дворучний меч', tier: 3, mod: 1.8, cd: 1.25, reach: 28, hands: 2, look: { type: 'claymore' } },
  { id: 'halberd', slot: 'weapon', n: 'Алебарда', tier: 3, mod: 1.85, cd: 1.3, reach: 34, hands: 2, look: { type: 'halberd' } },
  { id: 'warhammer', slot: 'weapon', n: 'Бойовий молот', tier: 4, mod: 2.1, cd: 1.4, reach: 24, hands: 2, look: { type: 'hammer' } },
  { id: 'zweihand', slot: 'weapon', n: 'Цвайхандер', tier: 4, mod: 2.05, cd: 1.3, reach: 30, hands: 2, look: { type: 'claymore' } },
  { id: 'kladenets', slot: 'weapon', n: 'Кладенець-велетень', tier: 5, mod: 2.4, cd: 1.3, reach: 32, hands: 2, look: { type: 'claymore' } },
  { id: 'rhalberd', slot: 'weapon', n: 'Княжа алебарда', tier: 5, mod: 2.35, cd: 1.25, reach: 36, hands: 2, look: { type: 'halberd' } },
  // дальній бій (дві руки)
  { id: 'sbow', slot: 'weapon', n: 'Короткий лук', tier: 1, mod: .95, cd: 1.0, reach: 85, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'hbow', slot: 'weapon', n: 'Мисливський лук', tier: 2, mod: 1.15, cd: 1.0, reach: 95, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'xbow', slot: 'weapon', n: 'Арбалет', tier: 3, mod: 1.55, cd: 1.5, reach: 100, hands: 2, ranged: 1, look: { type: 'crossbow' } },
  { id: 'lbow', slot: 'weapon', n: 'Довгий лук', tier: 4, mod: 1.35, cd: .9, reach: 110, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'hxbow', slot: 'weapon', n: 'Важкий арбалет', tier: 4, mod: 2.1, cd: 1.7, reach: 108, hands: 2, ranged: 1, look: { type: 'crossbow' } },
  { id: 'rbow', slot: 'weapon', n: 'Княжий лук', tier: 5, mod: 1.8, cd: .8, reach: 115, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'gxbow', slot: 'weapon', n: 'Золотий арбалет', tier: 5, mod: 2.6, cd: 1.5, reach: 112, hands: 2, ranged: 1, look: { type: 'crossbow' } },
  // друга рука: клинок замість щита (при одноручній зброї +8% швидкості атаки)
  { id: 'knife', slot: 'shield', off: 1, n: 'Ніж', tier: 1, mod: 1, main: { atk: [2.0, 1.6] }, look: { type: 'dagger' } },
  { id: 'hatchet2', slot: 'shield', off: 1, n: 'Топірець', tier: 1, mod: 1, main: { atk: [2.3, 1.7] }, look: { type: 'handaxe' } },
  { id: 'dagger', slot: 'shield', off: 1, n: 'Кинджал', tier: 2, mod: 1, main: { atk: [2.1, 1.7] }, look: { type: 'dagger' } },
  { id: 'smallaxe', slot: 'shield', off: 1, n: 'Малий топір', tier: 2, mod: 1, main: { atk: [2.4, 1.8] }, look: { type: 'handaxe' } },
  { id: 'stiletto', slot: 'shield', off: 1, n: 'Стилет', tier: 3, mod: 1, main: { atk: [2.3, 1.9] }, look: { type: 'dagger' } },
  { id: 'shorts', slot: 'shield', off: 1, n: 'Короткий меч', tier: 3, mod: 1, main: { atk: [2.6, 2.0] }, look: { type: 'shortsword' } },
  { id: 'misericord', slot: 'shield', off: 1, n: 'Мізерикордія', tier: 4, mod: 1, main: { atk: [2.5, 2.0] }, look: { type: 'dagger' } },
  { id: 'bulatknife', slot: 'shield', off: 1, n: 'Булатний ніж', tier: 4, mod: 1, main: { atk: [2.8, 2.1] }, look: { type: 'shortsword' } },
  { id: 'rdagger', slot: 'shield', off: 1, n: 'Княжий кинджал', tier: 5, mod: 1, main: { atk: [2.8, 2.2] }, look: { type: 'dagger' } },
  { id: 'gaxe', slot: 'shield', off: 1, n: 'Золотий топірець', tier: 5, mod: 1, main: { atk: [3.0, 2.3] }, look: { type: 'handaxe' } }
);
BASES.push(
  { id: 'ostroha', slot: 'weapon', n: 'Рибальська острога', tier: 1, mod: .95, cd: .95, reach: 28, look: { type: 'trident' } },
  { id: 'nozh', slot: 'weapon', n: 'Ніж-засапіжник', tier: 1, mod: .8, cd: .6, reach: 16, look: { type: 'dagger' } },
  { id: 'sulitsa', slot: 'weapon', n: 'Сулиця', tier: 2, mod: 1.05, cd: .85, reach: 30, look: { type: 'javelin' } },
  { id: 'klevets', slot: 'weapon', n: 'Клевець', tier: 3, mod: 1.3, cd: .95, reach: 21, look: { type: 'warpick' } },
  { id: 'kinzhal', slot: 'weapon', n: 'Кинджал-ґудзик', tier: 3, mod: .95, cd: .6, reach: 17, look: { type: 'dagger' } },
  { id: 'trysub', slot: 'weapon', n: 'Тризуб', tier: 4, mod: 1.35, cd: .9, reach: 30, look: { type: 'trident' } },
  { id: 'sulitsa2', slot: 'weapon', n: 'Сулиця з жалом', tier: 4, mod: 1.25, cd: .78, reach: 32, look: { type: 'javelin' } },
  { id: 'klevets2', slot: 'weapon', n: 'Бойовий клевець', tier: 5, mod: 1.6, cd: .85, reach: 23, look: { type: 'warpick' } },
  { id: 'rtrysub', slot: 'weapon', n: 'Княжий тризуб', tier: 5, mod: 1.5, cd: .8, reach: 31, look: { type: 'trident' } },
  { id: 'rdagger', slot: 'weapon', n: 'Княжий стилет', tier: 5, mod: 1.2, cd: .55, reach: 18, look: { type: 'dagger' } }
);
BASES.push(
  { id: 'sulytsia1', slot: 'weapon', n: 'Мисливська сулиця', tier: 1, mod: 0.9, cd: 0.85, reach: 30, look: { type: 'javelin' } },
  { id: 'palytsia', slot: 'weapon', n: 'Київська паличка', tier: 1, mod: 0.95, cd: 0.9, reach: 19, look: { type: 'club' } },
  { id: 'cep2', slot: 'weapon', n: 'Молотильний ціп', tier: 1, mod: 1.1, cd: 1.1, reach: 22, look: { type: 'flail' } },
  { id: 'hatchet3', slot: 'weapon', n: 'Тесло', tier: 2, mod: 1.0, cd: 0.9, reach: 19, look: { type: 'handaxe' } },
  { id: 'mech2', slot: 'weapon', n: 'Дружинний меч', tier: 3, mod: 1.25, cd: 0.9, reach: 21, look: { type: 'sword' } },
  { id: 'shabla2', slot: 'weapon', n: 'Порубіжна шабля', tier: 3, mod: 1.2, cd: 0.8, reach: 22, look: { type: 'saber' } },
  { id: 'spys2', slot: 'weapon', n: 'Списисько', tier: 2, mod: 1.15, cd: 1.0, reach: 31, look: { type: 'spear' } },
  { id: 'pernach', slot: 'weapon', n: 'Пернач', tier: 4, mod: 1.45, cd: 1.0, reach: 21, look: { type: 'mace' } },
  { id: 'chekan2', slot: 'weapon', n: 'Дружинний чекан', tier: 4, mod: 1.4, cd: 0.85, reach: 21, look: { type: 'warpick' } },
  { id: 'sulytsia3', slot: 'weapon', n: 'Метальна сулиця', tier: 3, mod: 1.15, cd: 0.8, reach: 32, look: { type: 'javelin' } },
  { id: 'tryzub3', slot: 'weapon', n: 'Рибальський тризуб', tier: 2, mod: 1.1, cd: 0.95, reach: 29, look: { type: 'trident' } },
  { id: 'bohatyr', slot: 'weapon', n: 'Богатирський меч', tier: 5, mod: 1.7, cd: 1.0, reach: 25, look: { type: 'sword' } },
  { id: 'shabla3', slot: 'weapon', n: 'Княжа шабля', tier: 5, mod: 1.55, cd: 0.75, reach: 23, look: { type: 'saber' } },
  { id: 'kyi', slot: 'weapon', n: 'Палиця-кий', tier: 2, mod: 1.15, cd: 1.05, reach: 20, look: { type: 'club' } },
  { id: 'sokyra3', slot: 'weapon', n: 'Гридева сокира', tier: 4, mod: 1.5, cd: 0.95, reach: 22, look: { type: 'axe' } },
  { id: 'kropylo', slot: 'weapon', n: 'Кропило', tier: 3, mod: 1.3, cd: 1.1, reach: 21, look: { type: 'flail' } },
  { id: 'bulava3', slot: 'weapon', n: 'Київська булава', tier: 5, mod: 1.7, cd: 1.05, reach: 23, look: { type: 'mace' } },
  { id: 'dagger3', slot: 'weapon', n: 'Булатний кинджал', tier: 4, mod: 1.0, cd: 0.55, reach: 17, look: { type: 'dagger' } },
  { id: 'zvytyazh', slot: 'weapon', n: 'Дворучний шестопер', tier: 3, mod: 1.95, cd: 1.35, reach: 27, hands: 2, look: { type: 'hammer' } },
  { id: 'dvoruch2', slot: 'weapon', n: 'Дворучна алебарда', tier: 5, mod: 2.35, cd: 1.4, reach: 33, hands: 2, look: { type: 'halberd' } },
  { id: 'claymore3', slot: 'weapon', n: 'Бойовий дворучник', tier: 5, mod: 2.3, cd: 1.3, reach: 32, hands: 2, look: { type: 'claymore' } },
  { id: 'molot', slot: 'weapon', n: 'Довгий бойовий молот', tier: 3, mod: 1.9, cd: 1.4, reach: 26, hands: 2, look: { type: 'hammer' } },
  { id: 'lukh', slot: 'weapon', n: 'Лук із рогу', tier: 3, mod: 1.2, cd: 0.95, reach: 90, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'lukh2', slot: 'weapon', n: 'Складний лук', tier: 5, mod: 1.8, cd: 0.85, reach: 96, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'arbalet3', slot: 'weapon', n: 'Мисливський арбалет', tier: 2, mod: 1.5, cd: 1.5, reach: 98, hands: 2, ranged: 1, look: { type: 'crossbow' } },
  { id: 'lukh3', slot: 'weapon', n: 'Тисовий лук', tier: 4, mod: 1.55, cd: 0.9, reach: 94, hands: 2, ranged: 1, look: { type: 'bow' } },
  { id: 'sh_ox', slot: 'shield', n: 'Бичача шкіра', tier: 1, mod: 1, look: { style: 'wicker' } },
  { id: 'sh_birch', slot: 'shield', n: 'Березовий щит', tier: 2, mod: 1, look: { style: 'round' } },
  { id: 'sh_boyar', slot: 'shield', n: 'Боярський щит', tier: 4, mod: 1, look: { style: 'rimmed' } },
  { id: 'sh_gold', slot: 'shield', n: 'Золотий умбон', tier: 5, mod: 1, look: { style: 'rimmed' } },
  { id: 'h_fur', slot: 'helm', n: 'Хутряна шапка', tier: 2, mod: 1, look: { style: 'cap' } },
  { id: 'h_stal', slot: 'helm', n: 'Сталевий шишак', tier: 3, mod: 1, look: { style: 'cone' } },
  { id: 'h_varyag', slot: 'helm', n: 'Варязький шолом', tier: 4, mod: 1, look: { style: 'nasal' } },
  { id: 'h_boyar', slot: 'helm', n: 'Боярська мисюрка', tier: 5, mod: 1, look: { style: 'aventail' } },
  { id: 'b_kozh', slot: 'body', n: 'Кожушок', tier: 2, mod: 1, look: { style: 'leather' } },
  { id: 'b_gambeson', slot: 'body', n: 'Тягиляй', tier: 2, mod: 1, look: { style: 'leather' } },
  { id: 'b_kolch2', slot: 'body', n: 'Довга кольчуга', tier: 4, mod: 1, look: { style: 'chain' } },
  { id: 'b_dospekh', slot: 'body', n: 'Дружинний обладунок', tier: 5, mod: 1, look: { style: 'lamellar' } },
  { id: 'b_bryn', slot: 'body', n: 'Бригантина', tier: 4, mod: 1, look: { style: 'lamellar' } },
  { id: 'b_royal2', slot: 'body', n: 'Мономахова броня', tier: 5, mod: 1, look: { style: 'royal' } },
  { id: 'bt_ch', slot: 'boots', n: 'Чоботи-чоботята', tier: 2, mod: 1, look: { style: 'shoes' } },
  { id: 'bt_steel', slot: 'boots', n: 'Сталеві наголінники', tier: 4, mod: 1, look: { style: 'iron' } },
  { id: 'bt_boyar', slot: 'boots', n: 'Боярські чоботи', tier: 5, mod: 1, look: { style: 'boots' } },
  { id: 'am6', slot: 'amulet', n: 'Сонячний оберіг', tier: 2, mod: 1, look: {} },
  { id: 'am7', slot: 'amulet', n: 'Ведмежий кіготь', tier: 3, mod: 1, look: {} },
  { id: 'am8', slot: 'amulet', n: 'Срібна гривна', tier: 4, mod: 1, look: {} },
  { id: 'am9', slot: 'amulet', n: 'Перунів кремінь', tier: 5, mod: 1, look: {} },
  { id: 'am10', slot: 'amulet', n: 'Змієвик', tier: 5, mod: 1, look: {} },
  { id: 'am11', slot: 'amulet', n: 'Купальський вінок', tier: 1, mod: 1, look: {} }
);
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
  { k: 'regen', s: 'body,shield,amulet,boots', v: n => .25 + .1 * n, god: 'Мокоші', w: 4 },
  { k: 'dodge', s: 'boots,amulet,helm,body', lo: .02, hi: .05, god: 'Стрибога', w: 4 },
  { k: 'thorns', s: 'shield,body', lo: .04, hi: .10, god: 'Перуна', w: 4 },
  { k: 'goldPct', s: 'amulet,boots,helm', lo: .08, hi: .18, god: 'Велеса', w: 4 },
  { k: 'xpPct', s: 'amulet,helm,body', lo: .06, hi: .14, god: 'Велеса', w: 3 },
  { k: 'move', s: 'boots,amulet', lo: .05, hi: .12, god: 'Стрибога', w: 3 },
  { k: 'dmgRed', s: 'body,shield', lo: .02, hi: .05, god: 'Дажбога', w: 3 },
  { k: 'drop', s: 'amulet,helm,boots', lo: .06, hi: .14, god: 'Велеса', w: 3 }
];
const AFFIX = {}; AFFIXES.forEach(a => AFFIX[a.k] = a);
const STAT_LABEL = {
  atk: 'Атака', def: 'Захист', hp: 'Здоров\'я', atkPct: 'Атака', defPct: 'Захист', hpPct: 'Здоров\'я',
  spd: 'Швидкість атаки', crit: 'Шанс крит. удару', critDmg: 'Крит. шкода', luck: 'Удача',
  lifesteal: 'Життєкрадіжка', regen: 'Відновлення здоров\'я',
  dodge: 'Ухилення', thorns: 'Шипи', goldPct: 'Золото', xpPct: 'Досвід', move: 'Швидкість ходьби', dmgRed: 'Зменшення шкоди', drop: 'Шанс здобичі'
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
  { id: 'perun', n: 'Благословення Перуна', d: '+25% до атаки', ic: 'swords', rar: 0, m: { atkPct: .25 } },
  { id: 'dazh', n: 'Захист Дажбога', d: '+30% до захисту', ic: 'sun', rar: 0, m: { defPct: .30 } },
  { id: 'oak', n: 'Дубова міць', d: '+25% до здоров\'я', ic: 'tree', rar: 0, m: { hpPct: .25 }, heal: .25 },
  { id: 'strib', n: 'Вітер Стрибога', d: '+20% до швидкості атаки', ic: 'wind', rar: 0, m: { spd: .20 } },
  { id: 'wolf', n: 'Вовче чуття', d: '+12% до шансу крит. удару', ic: 'wolf', rar: 0, m: { crit: .12 } },
  { id: 'march', n: 'Прудкий хід', d: '+30% до швидкості ходьби', ic: 'boot', rar: 0, m: { move: .30 } },
  { id: 'honey', n: 'Хмільний мед', d: 'Миттєво відновлює 50% здоров\'я', ic: 'honey', rar: 0, heal: .5 },
  { id: 'wagon', n: 'Купецька винагорода', d: 'Одразу додає золото', ic: 'coins', rar: 0, gold: 1 },
  { id: 'wisdom', n: 'Мудрість волхва', d: '+60% до досвіду', ic: 'book', rar: 0, m: { xp: .6 } },
  { id: 'veles', n: 'Дари Велеса', d: '+40% золота та +15% удачі', ic: 'clover', rar: 1, m: { goldPct: .4, luck: .15 } },
  { id: 'mokosh', n: 'Милість Мокоші', d: 'Відновлює 2% здоров\'я щосекунди', ic: 'drop', rar: 1, m: { regenPct: .02 } },
  { id: 'blood', n: 'Жага крові', d: '+8% життєкрадіжки', ic: 'blood', rar: 1, m: { lifesteal: .08 } },
  { id: 'rage', n: 'Лють берсерка', d: '+60% до крит. шкоди', ic: 'rage', rar: 1, m: { critDmg: .6 } },
  { id: 'thorn', n: 'Колючі обладунки', d: 'Повертає 30% отриманої шкоди', ic: 'thorn', rar: 1, m: { thorns: .3 } },
  { id: 'song', n: 'Бойова пісня дружини', d: '+12% до атаки, захисту й здоров\'я', ic: 'horn', rar: 1, m: { atkPct: .12, defPct: .12, hpPct: .12 }, heal: .12 },
  { id: 'charm', n: 'Щасливий оберіг', d: 'Наступні скриня й бос дадуть кращу здобич', ic: 'rune', rar: 1, flag: 'rarBoost' },
  { id: 'swarog', n: 'Дар Сварога', d: '+50% до атаки, +30% до захисту', ic: 'anvil', rar: 2, m: { atkPct: .5, defPct: .3 } },
  { id: 'second', n: 'Друге дихання', d: 'Раз за рівень: смертельний удар лишає тебе живим і лікує 40%', ic: 'phoenix', rar: 2, flag: 'revive' },
  { id: 'storm', n: 'Грім і блискавка', d: '+35% до швидкості атаки, +15% до крит. шансу', ic: 'storm', rar: 2, m: { spd: .35, crit: .15 } },
  { id: 'swift', n: 'Стрімкий натиск', d: '+25% до швидкості атаки, +20% до швидкості ходьби', ic: 'swift', rar: 0, m: { spd: .25, move: .2 } },
  { id: 'vein', n: 'Золота жила', d: '+80% до здобутого золота', ic: 'vein', rar: 0, m: { goldPct: .8 } },
  { id: 'fury', n: 'Гнів предків', d: '+40% до крит. шкоди, +8% до крит. шансу', ic: 'fang', rar: 1, m: { critDmg: .4, crit: .08 } },
  { id: 'will', n: 'Залізна воля', d: '+45% до захисту, +10% до здоров\'я', ic: 'will', rar: 1, m: { defPct: .45, hpPct: .1 }, heal: .1 },
  { id: 'grip', n: 'Вовча хватка', d: '+15% до атаки, +5% життєкрадіжки', ic: 'paw', rar: 1, m: { atkPct: .15, lifesteal: .05 } },
  { id: 'chron', n: 'Книга літописця', d: '+100% до досвіду, +10% удачі', ic: 'chron', rar: 1, m: { xp: 1, luck: .1 } },
  { id: 'dragon', n: 'Дух змієборця', d: '+35% атаки, +35% крит. шкоди, +10% життєкрадіжки', ic: 'flame', rar: 2, m: { atkPct: .35, critDmg: .35, lifesteal: .1 } },
  { id: 'kin', n: 'Заступництво предків', d: '+40% здоров\'я, +20% захисту, 1% відновлення за секунду', ic: 'banner', rar: 2, m: { hpPct: .4, defPct: .2, regenPct: .01 }, heal: .4 }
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
  { n: 'Битий шлях', d: 'Менше ворогів. Здобич звичайна.', enemyMul: .7, goldMul: 1, drop: 1, chests: 0, boost: 0, ic: 'crossroad' },
  { n: 'Глуха стежка', d: 'Більше ворогів, але +60% золота й частіша здобич.', enemyMul: 1.4, goldMul: 1.6, drop: 1.7, chests: 0, boost: 0, ic: 'tree' },
  { n: 'Курган зі скарбом', d: 'Дві додаткові скрині, та сторожа лютує.', enemyMul: 1.3, goldMul: 1, drop: 1, chests: 2, boost: 1, ic: 'kurgan' },
  { n: 'Вовче лігво', d: 'Багато ворогів, але +50% золота й подвійна здобич.', enemyMul: 1.8, goldMul: 1.5, drop: 2, chests: 0, boost: 1, ic: 'wolf' },
  { n: 'Тиха переправа', d: 'Мало ворогів і відпочинок: +35% здоров\'я.', enemyMul: .55, goldMul: .8, drop: 1, chests: 0, boost: 0, heal: .35, ic: 'raft' }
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
  lynx: { n: 'Рись', kind: 'wolf', pal: 'lynx', hp: .7, atk: 1.15, spd: 58, rng: 11, cd: .85 },
  direboar: { n: 'Лютий вепр', kind: 'boar', pal: 'direboar', hp: 1.9, atk: 1.25, spd: 36, rng: 13, cd: 1.3 },
  archer: { n: 'Лучник', kind: 'human', hp: .75, atk: .95, spd: 30, rng: 92, cd: 1.5, ranged: 1,
    look: { body: 'leather', bodyMain: '#4d6a3a', helm: 'cap', boots: 'shoes', wType: 'bow', wTier: 1, skin: '#e0b088', hair: '#5a3a1a' } },
  shieldman: { n: 'Щитоносець', kind: 'human', hp: 1.7, atk: .85, spd: 26, rng: 17, cd: 1.3, armor: .45,
    look: { body: 'chain', helm: 'nasal', boots: 'boots', wType: 'spear', wTier: 2, shield: 'rimmed', skin: '#e3b48e', hair: '#4a3020' } },
  shaman: { n: 'Знахар', kind: 'human', hp: .95, atk: .55, spd: 28, rng: 18, cd: 1.4, heal: 1,
    look: { body: 'shirt', bodyMain: '#d8d4c4', boots: 'lapti', wType: 'club', wTier: 1, skin: '#d9a98a', hair: '#e8e8e8', beard: 1 } },
  berserk: { n: 'Берсерк', kind: 'human', hp: 1.3, atk: 1.3, spd: 36, rng: 17, cd: 1.0, enrage: 1,
    look: { body: 'rags', bodyMain: '#7a2a2a', boots: 'lapti', wType: 'axe', wTier: 3, skin: '#e8c4a0', hair: '#c9a43c', beard: 1 } },
  leshy: { n: 'Лісовик', kind: 'human', hp: 1.8, atk: 1.1, spd: 24, rng: 16, cd: 1.3, regen: .03,
    look: { body: 'rags', bodyMain: '#3f6a38', boots: 'lapti', wType: 'club', wTier: 2, skin: '#7aa05a', hair: '#4f8a3a', beard: 1 } },
  rusalka: { n: 'Русалка', kind: 'human', hp: .9, atk: 1.0, spd: 30, rng: 72, cd: 1.6, ranged: 1, poison: 1,
    look: { body: 'shirt', bodyMain: '#7fc9b8', boots: null, skin: '#bfe0d8', hair: '#3f9a8a' } },
  tat: { n: 'Тать', kind: 'human', hp: .8, atk: 1.5, spd: 54, rng: 14, cd: .8, dodge: .3,
    look: { body: 'leather', bodyMain: '#2f2a36', helm: 'fur', boots: 'shoes', wType: 'sword', wTier: 2, skin: '#c99a68', hair: '#111' } },
  hunter: { n: 'Мисливець', kind: 'human', hp: .8, atk: 1.05, spd: 32, rng: 98, cd: 1.45, ranged: 1,
    look: { body: 'leather', bodyMain: '#4a5a34', helm: 'fur', boots: 'shoes', wType: 'bow', wTier: 2, skin: '#d6a07a', hair: '#3a2a18', beard: 1 } },
  slinger: { n: 'Пращник', kind: 'human', hp: .7, atk: 1.15, spd: 36, rng: 84, cd: 1.3, ranged: 1,
    look: { body: 'shirt', bodyMain: '#a88a5a', helm: 'cap', boots: 'lapti', wType: 'bow', wTier: 1, skin: '#c99a68', hair: '#2a1c10' } },
  druzhyna: { n: 'Ворожий дружинник', kind: 'human', hp: 1.5, atk: 1.25, spd: 30, rng: 18, cd: 1.1, armor: .2,
    look: { body: 'chain', bodyMain: '#6a6a78', helm: 'nasal', boots: 'boots', wType: 'sword', wTier: 3, shield: 'kite', skin: '#e3b48e', hair: '#3a2a18', beard: 1 } },
  werewolf: { n: 'Вовкулака', kind: 'wolf', pal: 'werewolf', hp: 1.25, atk: 1.4, spd: 52, rng: 12, cd: .9 },
  mara: { n: 'Мара', kind: 'human', hp: .85, atk: 1.1, spd: 34, rng: 76, cd: 1.5, ranged: 1, poison: 1, dodge: .15,
    look: { body: 'shirt', bodyMain: '#3a3446', boots: null, skin: '#aab4b8', hair: '#d8d8e0' } },
  monk: { n: 'Чернець-воїн', kind: 'human', hp: 1.35, atk: 1.0, spd: 28, rng: 18, cd: 1.2, heal: 1,
    look: { body: 'rags', bodyMain: '#2a2428', boots: 'lapti', wType: 'club', wTier: 3, skin: '#d9a98a', hair: '#8a8a8a', beard: 1 } },
  luchnyk: { n: 'Степовий лучник', kind: 'human', hp: .75, atk: 1.3, spd: 40, rng: 110, cd: 1.5, ranged: 1, dodge: .1,
    look: { body: 'leather', bodyMain: '#7a5a34', helm: 'fur', boots: 'boots', wType: 'bow', wTier: 3, skin: '#c99a68', hair: '#1a1208' } },
  chornyi: { n: 'Чорний волхв', kind: 'human', hp: 1.1, atk: 1.0, spd: 26, rng: 78, cd: 1.7, ranged: 1, poison: 1, heal: 1,
    look: { body: 'rags', bodyMain: '#1e1a24', boots: null, wType: 'club', wTier: 2, skin: '#c8b8a8', hair: '#d8d8d8', beard: 1 } },
  vbogatyr: { n: 'Ворожий богатир', kind: 'human', hp: 2.6, atk: 1.6, spd: 22, rng: 22, cd: 1.5, armor: .3,
    look: { body: 'lamellar', bodyMain: '#5a5a66', helm: 'aventail', boots: 'iron', wType: 'axe', wTier: 4, skin: '#e0b090', hair: '#3a2a18', beard: 1 } },
  utoplenyk: { n: 'Втопленик', kind: 'human', hp: 1.25, atk: 1.15, spd: 26, rng: 14, cd: 1.2, poison: 1, regen: .01,
    look: { body: 'rags', bodyMain: '#4a6a58', boots: null, skin: '#9fc0b4', hair: '#2a4a40', claws: 1, beard: 1 } },
  kikimora: { n: 'Кікімора', kind: 'human', hp: .8, atk: 1.2, spd: 38, rng: 70, cd: 1.4, ranged: 1, poison: 1, dodge: .2,
    look: { body: 'rags', bodyMain: '#4a3a30', boots: null, skin: '#a8b49a', hair: '#5a6a3a', cloak: '#2a2a22' } },
  vitiaz: { n: 'Чужоземний витязь', kind: 'human', hp: 1.7, atk: 1.3, spd: 28, rng: 24, cd: 1.1, armor: .25,
    look: { gait: 'heavy',  body: 'chain', bodyMain: '#7a7a88', helm: 'aventail', boots: 'iron', wType: 'trident', wTier: 4, shield: 'kite', skin: '#e3b48e', hair: '#d8c898', beard: 1, cloak: '#1c3a7a' } },
  torchyn: { n: 'Торчин-наймит', kind: 'human', hp: .85, atk: 1.35, spd: 50, rng: 60, cd: 1.1, ranged: 1, dodge: .15,
    look: { gait: 'sneak',  body: 'leather', bodyMain: '#6a4a2a', helm: 'cone', boots: 'boots', wType: 'javelin', wTier: 3, skin: '#c99a68', hair: '#111', cloak: '#8a3a22' } },
  pickman: { n: 'Лиходій із клевцем', kind: 'human', hp: 1.2, atk: 1.45, spd: 34, rng: 20, cd: 1.0,
    look: { gait: 'heavy',  body: 'lamellar', bodyMain: '#4a4048', helm: 'nasal', boots: 'boots', wType: 'warpick', wTier: 4, skin: '#d9a98a', hair: '#2a1a10', beard: 1 } },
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


/* ===== Нові вороги для розширених 100 рівнів ===== */
Object.assign(ENEMIES, {
  derevlyanyn: { n: 'Деревлянин', kind: 'human', hp: 1.15, atk: 1.15, spd: 32, rng: 17, cd: 1.1,
    look: { body: 'leather', bodyMain: '#5a4a2e', helm: 'fur', boots: 'lapti', wType: 'club', wTier: 2, shield: 'wicker', skin: '#e0b088', hair: '#7a4a22', beard: 1, gait: 'stride' } },
  yatvyag: { n: 'Ятвяг', kind: 'human', hp: 1.25, atk: 1.2, spd: 34, rng: 26, cd: 1.15,
    look: { body: 'rags', bodyMain: '#5a5a3a', boots: 'lapti', wType: 'spear', wTier: 2, skin: '#e8c4a0', hair: '#c9a43c', beard: 1, gait: 'sneak' } },
  khozarin: { n: 'Хозарський вершник', kind: 'human', hp: 1.3, atk: 1.3, spd: 40, rng: 20, cd: 1.0, dodge: .1,
    look: { body: 'lamellar', bodyMain: '#2f5a6a', helm: 'cone', boots: 'boots', wType: 'saber', wTier: 3, shield: 'round', skin: '#c99a68', hair: '#111', cloak: '#c9a43c', gait: 'stride' } },
  bulhar: { n: 'Булгарський лучник', kind: 'human', hp: .8, atk: 1.15, spd: 34, rng: 88, cd: 1.35, ranged: 1,
    look: { body: 'leather', bodyMain: '#7a3a2a', helm: 'cone', boots: 'boots', wType: 'bow', wTier: 3, skin: '#d2a070', hair: '#2a1a10', beard: 1, gait: 'sneak' } },
  vizantiyets: { n: 'Візантійський найманець', kind: 'human', hp: 1.6, atk: 1.25, spd: 28, rng: 24, cd: 1.2, armor: .3,
    look: { body: 'lamellar', bodyMain: '#7a2a5a', helm: 'aventail', boots: 'iron', wType: 'spear', wTier: 4, shield: 'kite', skin: '#e3b48e', hair: '#2a1a10', beard: 1, cloak: '#6a2a7a', gait: 'heavy' } },
  sotnyk: { n: 'Ворожий сотник', kind: 'human', hp: 1.8, atk: 1.35, spd: 30, rng: 19, cd: 1.1, armor: .25,
    look: { body: 'chain', bodyMain: '#6a6a78', helm: 'nasal', boots: 'boots', wType: 'sword', wTier: 4, shield: 'rimmed', skin: '#e3b48e', hair: '#4a3020', beard: 1, cloak: '#8a2a2a', gait: 'heavy' } },
  vodianyk: { n: 'Водяник', kind: 'human', hp: 1.5, atk: 1.1, spd: 28, rng: 16, cd: 1.3, regen: .02,
    look: { body: 'rags', bodyMain: '#3a6a5a', boots: null, skin: '#7fb0a0', hair: '#2a5a4a', claws: 1, beard: 1 } },
  poludnytsia: { n: 'Полудниця', kind: 'human', hp: .85, atk: 1.3, spd: 44, rng: 70, cd: 1.5, ranged: 1, dodge: .25,
    look: { body: 'shirt', bodyMain: '#f0ead8', boots: null, skin: '#f0d8c8', hair: '#e8e0b0', claws: 1 } },
  lykho: { n: 'Лихо однооке', kind: 'human', hp: 2.1, atk: 1.5, spd: 26, rng: 18, cd: 1.3, enrage: 1,
    look: { body: 'rags', bodyMain: '#5a3a4a', boots: null, wType: 'club', wTier: 3, skin: '#a8b49a', hair: '#1a1a22', claws: 1, beard: 1 } },
  oprychnyk: { n: 'Князівський гридень-зрадник', kind: 'human', hp: 2.0, atk: 1.5, spd: 31, rng: 20, cd: 1.0, armor: .35,
    look: { body: 'chain', bodyMain: '#2a2a3a', helm: 'aventail', boots: 'iron', wType: 'sword', wTier: 5, shield: 'kite', skin: '#e3b48e', hair: '#d8d8c8', cloak: '#1c1c28', gait: 'heavy' } },
  ashwolf: { n: 'Попелястий вовк', kind: 'wolf', pal: 'ashwolf', hp: .95, atk: 1.0, spd: 50, rng: 11, cd: .95 },
  whitewolf: { n: 'Білий вовк', kind: 'wolf', pal: 'whitewolf', hp: 1.1, atk: 1.1, spd: 52, rng: 11, cd: .95 },
  blackbear: { n: 'Чорний ведмідь', kind: 'bear', pal: 'blackbear', hp: 2.3, atk: 1.55, spd: 28, rng: 16, cd: 1.5 },
  werebear: { n: 'Ведмедолак', kind: 'bear', pal: 'werebear', hp: 2.6, atk: 1.75, spd: 30, rng: 17, cd: 1.4 },
  ironboar: { n: 'Залізний вепр', kind: 'boar', pal: 'ironboar', hp: 1.8, atk: 1.3, spd: 38, rng: 12, cd: 1.2 }
});

const STAGES_N = [
  // --- акт ---
  {"nw":1,"n": "Пасовисько", "biome": "meadow", "pool": {"wolf": 3, "boar": 1, "hunter": 1}, "boss": {"n": "Старий вовчисько", "kind": "wolf", "big": 2, "pal": "ashwolf"}},
  {"nw":1,"n": "Вирубка", "biome": "forest", "pool": {"bandit": 2, "wolf": 2, "tat": 1}, "boss": {"n": "Дроворуб-душогуб", "kind": "human", "big": 2, "e": "bandit", "mech": "charge", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#6a3a1a", "beard": 1, "body": "leather", "bodyMain": "#5a4a30", "helm": "cap", "wType": "axe", "wTier": 2}}},
  {"nw":1,"n": "Млин на Ірпені", "biome": "river", "pool": {"utoplenyk": 2, "bandit": 1, "wolf": 1}, "boss": {"n": "Водяник із греблі", "kind": "human", "big": 2, "e": "vodianyk", "mech": "thorns", "look": {"boots": null, "skin": "#7fb0a0", "hair": "#2a5a4a", "beard": 1, "body": "rags", "bodyMain": "#3a6a5a", "claws": 1, "wType": "club", "wTier": 2}}},
  {"nw":1,"n": "Стара криниця", "biome": "village", "pool": {"boar": 2, "wolf": 2, "hunter": 1}, "boss": {"n": "Кнур-одинак", "kind": "boar", "big": 2, "pal": "ironboar", "mech": "quake"}},
  {"nw":1,"n": "Дощовий шлях", "biome": "storm", "pool": {"bandit": 3, "wolf": 1, "tat": 1}, "boss": {"n": "Ватажок злодіїв", "kind": "human", "big": 2, "e": "tat", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "leather", "bodyMain": "#2a3a4a", "helm": "cone", "wType": "shortsword", "wTier": 2, "cloak": "#2a2a2a"}}},
  {"nw":1,"n": "Хутір за пущею", "biome": "autumn", "pool": {"wolf": 2, "boar": 2, "bandit": 1}, "boss": {"n": "Бурий шатун", "kind": "bear", "big": 1, "pal": "blackbear", "mech": "quake"}},
  {"nw":1,"n": "Заплава", "biome": "lake", "pool": {"bog": 2, "utoplenyk": 2, "mara": 1}, "boss": {"n": "Болотна цариця", "kind": "bog", "big": 2, "pal": "deepbog", "mech": "shell"}},
  {"nw":1,"n": "Мисливська стежка", "biome": "forest", "pool": {"hunter": 2, "wolf": 2, "lynx": 1}, "boss": {"n": "Рись-володарка", "kind": "wolf", "big": 2, "pal": "lynx", "mech": "charge"}},
  {"nw":1,"n": "Бортницький ліс", "biome": "forest", "pool": {"bandit": 2, "boar": 2, "leshy": 1}, "boss": {"n": "Лісовий дід", "kind": "human", "big": 2, "e": "bandit", "mech": "thorns", "look": {"boots": null, "skin": "#a9c4a0", "hair": "#d8e0c8", "beard": 1, "body": "rags", "bodyMain": "#4a6a3a", "helm": null, "wType": "club", "wTier": 2}}},
  {"nw":1,"n": "Крива балка", "biome": "dusk", "pool": {"wolf": 2, "tat": 2, "bandit": 1}, "boss": {"n": "Вовчий князь", "kind": "wolf", "big": 2, "pal": "bloodwolf", "mech": "summon"}},
  {"nw":1,"n": "Громовиця", "biome": "storm", "pool": {"bandit": 2, "mara": 1, "wolf": 2}, "boss": {"n": "Грозовий ведмідь", "kind": "bear", "big": 2, "pal": "werebear", "mech": "quake"}},
  {"nw":1,"n": "Прадавній дуб", "biome": "forest", "pool": {"leshy": 2, "wolf": 2, "hunter": 1}, "boss": {"n": "Дух дуба", "kind": "human", "big": 2, "e": "leshy", "mech": "drain", "look": {"boots": null, "skin": "#8ab090", "hair": "#6a8a4a", "beard": 1, "body": "rags", "bodyMain": "#3a5a3a", "helm": null, "wType": "club", "wTier": 3, "claws": 1}}},
  // --- акт ---
  {"nw":1,"n": "Дніпровські пороги", "biome": "river", "pool": {"pecheneg": 2, "varyag": 1, "utoplenyk": 1}, "boss": {"n": "Порожистий розбійник", "kind": "human", "big": 2, "e": "pecheneg", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "leather", "bodyMain": "#4a3a2a", "helm": "fur", "wType": "axe", "wTier": 3, "shield": "round"}}},
  {"nw":1,"n": "Печенізьке кочовище", "biome": "steppe", "pool": {"pecheneg": 3, "luchnyk": 1}, "boss": {"n": "Хан Куря", "kind": "human", "big": 2, "e": "pecheneg", "mech": "charge", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "lamellar", "bodyMain": "#7a3a22", "helm": "cone", "wType": "saber", "wTier": 4, "cloak": "#8a2a20"}}},
  {"nw":1,"n": "Переправа", "biome": "river", "pool": {"khozarin": 2, "bandit": 2}, "boss": {"n": "Хозарський беклярибек", "kind": "human", "big": 2, "e": "khozarin", "mech": "shell", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "lamellar", "bodyMain": "#2f5a6a", "helm": "aventail", "wType": "saber", "wTier": 4, "shield": "kite", "cloak": "#c9a43c"}}},
  {"nw":1,"n": "Скіфський курган", "biome": "steppe", "pool": {"polovets": 2, "pecheneg": 1, "upyr": 1}, "boss": {"n": "Дух кургану", "kind": "human", "big": 2, "e": "upyr", "mech": "drain", "look": {"boots": "lapti", "skin": "#b9c9c2", "hair": "#1a1a22", "beard": 1, "body": "rags", "bodyMain": "#4a4350", "wType": "mace", "wTier": 3, "claws": 1}}},
  {"nw":1,"n": "Торговий шлях", "biome": "road", "pool": {"bulhar": 2, "bandit": 2, "torchyn": 1}, "boss": {"n": "Купець-шахрай", "kind": "human", "big": 2, "e": "bandit", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "shirt", "bodyMain": "#6a2a4a", "helm": "cap", "wType": "shortsword", "wTier": 3, "cloak": "#4a2a6a"}}},
  {"nw":1,"n": "Ятвязька пуща", "biome": "forest", "pool": {"yatvyag": 3, "wolf": 2}, "boss": {"n": "Ятвязький князь", "kind": "human", "big": 2, "e": "yatvyag", "mech": "charge", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#c9a43c", "beard": 1, "body": "leather", "bodyMain": "#4a5a3a", "helm": "fur", "wType": "spear", "wTier": 3}}},
  {"nw":1,"n": "Деревлянська земля", "biome": "forest", "pool": {"derevlyanyn": 3, "hunter": 2}, "boss": {"n": "Князь Мал", "kind": "human", "big": 2, "e": "derevlyanyn", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#7a4a22", "beard": 1, "body": "chain", "bodyMain": "#5a4a2e", "helm": "nasal", "wType": "club", "wTier": 3, "shield": "rimmed"}}},
  {"nw":1,"n": "Іскоростень", "biome": "ruins", "pool": {"derevlyanyn": 2, "rebel": 1, "mara": 1}, "boss": {"n": "Деревлянський волхв", "kind": "human", "big": 2, "e": "chornyi", "mech": "drain", "look": {"boots": null, "skin": "#d9a98a", "hair": "#e8e8e8", "beard": 1, "body": "rags", "bodyMain": "#3a2a4a", "helm": null, "wType": "club", "wTier": 3, "cloak": "#2a1a3a"}}},
  {"nw":1,"n": "Зимова переправа", "biome": "winter", "pool": {"whitewolf": 2, "wolf": 1, "bandit": 1}, "boss": {"n": "Білий вовк", "kind": "wolf", "big": 2, "pal": "whitewolf", "mech": "charge"}},
  {"nw":1,"n": "Гірський перевал", "biome": "mountain", "pool": {"bear": 2, "bandit": 2}, "boss": {"n": "Ведмідь-людожер", "kind": "bear", "big": 2, "pal": "blackbear", "mech": "quake"}},
  {"nw":1,"n": "Облога Білгорода", "biome": "city", "pool": {"pecheneg": 3, "bulhar": 2}, "boss": {"n": "Печенізький воєвода", "kind": "human", "big": 2, "e": "polovets", "mech": "summon", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#1c1410", "beard": 1, "body": "lamellar", "bodyMain": "#6a5a2a", "helm": "cone", "wType": "saber", "wTier": 4, "shield": "round"}}},
  {"nw":1,"n": "Ліс над Россю", "biome": "autumn", "pool": {"yatvyag": 2, "derevlyanyn": 2, "wolf": 1}, "boss": {"n": "Лісовий оборотень", "kind": "wolf", "big": 2, "pal": "werewolf", "mech": "summon"}},
  // --- акт ---
  {"nw":1,"n": "Половецький шлях", "biome": "steppe", "pool": {"polovets": 3, "luchnyk": 2, "torchyn": 1}, "boss": {"n": "Хан Гзак", "kind": "human", "big": 2, "e": "polovets", "mech": "charge", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "lamellar", "bodyMain": "#6a2a30", "helm": "aventail", "wType": "saber", "wTier": 5, "shield": "kite", "cloak": "#7a2a20"}}},
  {"nw":1,"n": "Тмутаракань", "biome": "coast", "pool": {"khozarin": 2, "varyag": 2, "vizantiyets": 1}, "boss": {"n": "Тмутараканський князь", "kind": "human", "big": 2, "e": "sotnyk", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "chain", "bodyMain": "#4a5a7a", "helm": "aventail", "wType": "sword", "wTier": 5, "shield": "royal", "cloak": "#2f4a8a"}}},
  {"nw":1,"n": "Корсунь", "biome": "coast", "pool": {"vizantiyets": 2, "varyag": 1, "monk": 1}, "boss": {"n": "Корсунський стратиг", "kind": "human", "big": 2, "e": "vizantiyets", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "lamellar", "bodyMain": "#7a2a5a", "helm": "aventail", "wType": "spear", "wTier": 5, "shield": "kite", "cloak": "#6a2a7a"}}},
  {"nw":1,"n": "Олешшя", "biome": "river", "pool": {"utoplenyk": 2, "pecheneg": 2, "kikimora": 1}, "boss": {"n": "Річковий цар", "kind": "human", "big": 2, "e": "vodianyk", "mech": "thorns", "look": {"boots": null, "skin": "#7fb0a0", "hair": "#2a5a4a", "beard": 1, "body": "rags", "bodyMain": "#2a5a6a", "wType": "trident", "wTier": 5, "claws": 1}}},
  {"nw":1,"n": "Хозарська фортеця", "biome": "ruins", "pool": {"khozarin": 3, "monk": 1, "chornyi": 1}, "boss": {"n": "Хозарський каган", "kind": "human", "big": 2, "e": "khozarin", "mech": "summon", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "royal", "helm": "royal", "wType": "saber", "wTier": 5, "shield": "kite", "cloak": "#c9a43c"}}},
  {"nw":1,"n": "Печера мовчання", "biome": "cave", "pool": {"upyr": 2, "mara": 2, "kikimora": 1}, "boss": {"n": "Володар печери", "kind": "human", "big": 2, "e": "lykho", "mech": "drain", "look": {"boots": null, "skin": "#a8b49a", "hair": "#1a1a22", "beard": 1, "body": "rags", "bodyMain": "#3a2a3a", "wType": "club", "wTier": 4, "claws": 1}}},
  {"nw":1,"n": "Ніч Купала", "biome": "night", "pool": {"mara": 2, "rusalka": 2, "poludnytsia": 1}, "boss": {"n": "Мавка-цариця", "kind": "human", "big": 2, "e": "poludnytsia", "mech": "thorns", "look": {"boots": null, "skin": "#d8f0e0", "hair": "#4a9a6a", "beard": 1, "body": "shirt", "bodyMain": "#e8f0e0", "claws": 1, "cloak": "#3f6a3a"}}},
  {"nw":1,"n": "Сіверський похід", "biome": "steppe", "pool": {"polovets": 2, "luchnyk": 2, "torchyn": 1}, "boss": {"n": "Ярославів воєвода-зрадник", "kind": "human", "big": 2, "e": "sotnyk", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "chain", "helm": "nasal", "wType": "sword", "wTier": 4, "shield": "round", "cloak": "#4a1a1a"}}},
  {"nw":1,"n": "Половецька рівнина", "biome": "steppe", "pool": {"luchnyk": 3, "polovets": 2}, "boss": {"n": "Хан Бонякт", "kind": "human", "big": 2, "e": "polovets", "mech": "charge", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "lamellar", "bodyMain": "#5a3a22", "helm": "cone", "wType": "saber", "wTier": 5, "cloak": "#9a4a20"}}},
  {"nw":1,"n": "Каяла", "biome": "river", "pool": {"polovets": 2, "vitiaz": 1, "utoplenyk": 2}, "boss": {"n": "Каяльський змій", "kind": "dragon", "big": 2, "mech": "charge"}},
  {"nw":1,"n": "Вечірній стан", "biome": "dusk", "pool": {"polovets": 2, "torchyn": 2, "bandit": 1}, "boss": {"n": "Сторожовий воєвода", "kind": "human", "big": 2, "e": "torchyn", "mech": "charge", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "leather", "bodyMain": "#5a3a2a", "helm": "cone", "wType": "javelin", "wTier": 4, "cloak": "#8a3a22"}}},
  {"nw":1,"n": "Берегова варта", "biome": "coast", "pool": {"varyag": 2, "vitiaz": 2, "slinger": 1}, "boss": {"n": "Морський ярл", "kind": "human", "big": 2, "e": "varyag", "mech": "quake", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#c9a43c", "beard": 1, "body": "chain", "helm": "nasal", "wType": "axe", "wTier": 5, "shield": "rimmed"}}},
  // --- акт ---
  {"nw":1,"n": "Карпатський перевал", "biome": "mountain", "pool": {"werewolf": 2, "vbogatyr": 1, "bandit": 1}, "boss": {"n": "Лютий перевертень", "kind": "wolf", "big": 2, "pal": "werewolf", "mech": "summon"}},
  {"nw":1,"n": "Галицькі гори", "biome": "mountain", "pool": {"berserk": 2, "bear": 1, "vitiaz": 1}, "boss": {"n": "Ведмедолак", "kind": "bear", "big": 2, "pal": "werebear", "mech": "quake"}},
  {"nw":1,"n": "Холодна вежа", "biome": "winter", "pool": {"whitewolf": 2, "vbogatyr": 1, "monk": 1}, "boss": {"n": "Зимовий воєвода", "kind": "human", "big": 2, "e": "sotnyk", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "chain", "bodyMain": "#8a9ab8", "helm": "aventail", "wType": "sword", "wTier": 5, "shield": "kite", "cloak": "#cfe0f0"}}},
  {"nw":1,"n": "Волинські болота", "biome": "swamp", "pool": {"kikimora": 2, "vodianyk": 2, "mara": 1}, "boss": {"n": "Болотяний воєвода", "kind": "human", "big": 2, "e": "vodianyk", "mech": "thorns", "look": {"boots": null, "skin": "#7fb0a0", "hair": "#2a5a4a", "beard": 1, "body": "rags", "bodyMain": "#3a5a4a", "wType": "trident", "wTier": 4, "claws": 1}}},
  {"nw":1,"n": "Спалене городище", "biome": "burnt", "pool": {"oprychnyk": 1, "berserk": 2, "chornyi": 1}, "boss": {"n": "Погоріле Лихо", "kind": "human", "big": 2, "e": "lykho", "mech": "quake", "look": {"boots": null, "skin": "#a89a8a", "hair": "#222", "beard": 1, "body": "rags", "bodyMain": "#5a2a2a", "wType": "club", "wTier": 5, "claws": 1}}},
  {"nw":1,"n": "Облога Чернігова", "biome": "city", "pool": {"sotnyk": 2, "bulhar": 2, "monk": 1}, "boss": {"n": "Облоговий воєвода", "kind": "human", "big": 2, "e": "sotnyk", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "lamellar", "bodyMain": "#4a4a5a", "helm": "aventail", "wType": "axe", "wTier": 5, "shield": "kite", "cloak": "#3a2a2a"}}},
  {"nw":1,"n": "Битва на льоду", "biome": "winter", "pool": {"varyag": 2, "vitiaz": 2, "whitewolf": 1}, "boss": {"n": "Лицар-хрестоносець", "kind": "human", "big": 2, "e": "vitiaz", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "chain", "bodyMain": "#d8d8e0", "helm": "aventail", "wType": "sword", "wTier": 5, "shield": "kite", "cloak": "#e8e8f0"}}},
  {"nw":1,"n": "Вовче село", "biome": "night", "pool": {"werewolf": 2, "upyr": 2, "ashwolf": 1}, "boss": {"n": "Вовчий цар", "kind": "wolf", "big": 2, "pal": "darkwolf", "mech": "summon"}},
  {"nw":1,"n": "Яр перевертнів", "biome": "cave", "pool": {"werewolf": 2, "upyr": 1, "kikimora": 1}, "boss": {"n": "Печерний ведмедолак", "kind": "bear", "big": 2, "pal": "werebear", "mech": "quake"}},
  {"nw":1,"n": "Чорний бір", "biome": "forest", "pool": {"chornyi": 2, "leshy": 2, "lykho": 1}, "boss": {"n": "Бірюк-чорнокнижник", "kind": "human", "big": 2, "e": "chornyi", "mech": "drain", "look": {"boots": null, "skin": "#b9c9c2", "hair": "#e8e8e8", "beard": 1, "body": "rags", "bodyMain": "#1a1a2a", "wType": "club", "wTier": 5, "cloak": "#1a1a28"}}},
  {"nw":1,"n": "Зруйнований детинець", "biome": "ruins", "pool": {"oprychnyk": 1, "sotnyk": 1, "chornyi": 2}, "boss": {"n": "Гридень-перевертень", "kind": "human", "big": 2, "e": "oprychnyk", "mech": "drain", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "chain", "bodyMain": "#2a2a3a", "helm": "aventail", "wType": "sword", "wTier": 5, "cloak": "#4a1a1a"}}},
  {"nw":1,"n": "Нічна варта", "biome": "night", "pool": {"mara": 2, "monk": 2, "vbogatyr": 1}, "boss": {"n": "Темний ключник", "kind": "human", "big": 2, "e": "chornyi", "mech": "summon", "look": {"boots": "boots", "skin": "#c9b9b2", "hair": "#222", "beard": 1, "body": "rags", "bodyMain": "#2a1a3a", "helm": "cone", "wType": "mace", "wTier": 5, "cloak": "#2a1a3a"}}},
  // --- акт ---
  {"nw":1,"n": "Княжий двір", "biome": "city", "pool": {"druzhyna": 2, "sotnyk": 2, "monk": 1}, "boss": {"n": "Тисяцький-інтриган", "kind": "human", "big": 2, "e": "sotnyk", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "royal", "helm": "nasal", "wType": "sword", "wTier": 5, "shield": "royal", "cloak": "#a82a30"}}},
  {"nw":1,"n": "Брама Золотих воріт", "biome": "city", "pool": {"oprychnyk": 2, "vitiaz": 2, "archer": 1}, "boss": {"n": "Воротар-зрадник", "kind": "human", "big": 2, "e": "oprychnyk", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "lamellar", "bodyMain": "#d8b04a", "helm": "royal", "wType": "axe", "wTier": 5, "shield": "kite", "cloak": "#6a1a1a"}}},
  {"nw":1,"n": "Софійський собор", "biome": "city", "pool": {"monk": 3, "druzhyna": 2}, "boss": {"n": "Єпископ-запроданець", "kind": "human", "big": 2, "e": "monk", "mech": "drain", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "royal", "bodyMain": "#4a2a6a", "helm": "royal", "wType": "mace", "wTier": 5, "cloak": "#5a2a7a"}}},
  {"nw":1,"n": "Боярська змова", "biome": "dusk", "pool": {"oprychnyk": 2, "sotnyk": 1, "tat": 2}, "boss": {"n": "Старший боярин", "kind": "human", "big": 2, "e": "oprychnyk", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "royal", "helm": "aventail", "wType": "sword", "wTier": 5, "shield": "royal", "cloak": "#3a1a4a"}}},
  {"nw":1,"n": "Київ палає", "biome": "burnt", "pool": {"berserk": 2, "oprychnyk": 2, "chornyi": 1}, "boss": {"n": "Підпалювач", "kind": "human", "big": 2, "e": "berserk", "mech": "charge", "look": {"boots": "iron", "skin": "#d9a98a", "hair": "#c9a43c", "beard": 1, "body": "rags", "bodyMain": "#8a2a1a", "wType": "axe", "wTier": 5, "cloak": "#6a1a1a"}}},
  {"nw":1,"n": "Печерська лавра", "biome": "ruins", "pool": {"monk": 2, "chornyi": 2, "upyr": 1}, "boss": {"n": "Темний чернець", "kind": "human", "big": 2, "e": "monk", "mech": "drain", "look": {"boots": "boots", "skin": "#e8d8c8", "hair": "#111", "beard": 1, "body": "rags", "bodyMain": "#1a1a1a", "helm": null, "wType": "club", "wTier": 5}}},
  {"nw":1,"n": "Лядські брами", "biome": "city", "pool": {"vbogatyr": 2, "sotnyk": 2, "bulhar": 1}, "boss": {"n": "Лядський воєвода", "kind": "human", "big": 2, "e": "sotnyk", "mech": "shell", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "lamellar", "bodyMain": "#8a2a2a", "helm": "aventail", "wType": "sword", "wTier": 5, "shield": "kite", "cloak": "#d8d8d8"}}},
  {"nw":1,"n": "Віче на Подолі", "biome": "dusk", "pool": {"rebel": 2, "druzhyna": 2, "tat": 1}, "boss": {"n": "Бунтівний тисяцький", "kind": "human", "big": 2, "e": "rebel", "mech": "summon", "look": {"boots": "boots", "skin": "#d9a98a", "hair": "#3a2a18", "beard": 1, "body": "chain", "helm": "nasal", "wType": "axe", "wTier": 5, "shield": "rimmed", "cloak": "#2f4a8a"}}},
  {"nw":1,"n": "Київські гори", "biome": "autumn", "pool": {"vbogatyr": 2, "oprychnyk": 1, "ashwolf": 2}, "boss": {"n": "Лютий вовк Київських гір", "kind": "wolf", "big": 2, "pal": "darkwolf", "mech": "summon"}},
  {"nw":1,"n": "Облога Києва", "biome": "city", "pool": {"khozarin": 2, "polovets": 2, "sotnyk": 2}, "boss": {"n": "Хан-облогник", "kind": "human", "big": 2, "e": "polovets", "mech": "charge", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "lamellar", "bodyMain": "#6a1a20", "helm": "aventail", "wType": "saber", "wTier": 5, "shield": "kite", "cloak": "#a82a30"}}},
  {"nw":1,"n": "Змієва нора", "biome": "cave", "pool": {"werewolf": 2, "upyr": 2, "lykho": 1}, "boss": {"n": "Змій Горинич", "kind": "dragon", "big": 2, "mech": "charge"}},
  {"nw":1,"n": "Вежа ханів", "biome": "steppe", "pool": {"polovets": 3, "luchnyk": 2, "vbogatyr": 1}, "boss": {"n": "Великий хан", "kind": "human", "big": 2, "e": "polovets", "mech": "shell", "look": {"boots": "boots", "skin": "#c99a68", "hair": "#111", "beard": 1, "body": "royal", "helm": "royal", "wType": "saber", "wTier": 5, "shield": "royal", "cloak": "#a82a30"}}},
];

const STAGES_A = [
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


const STAGES_B = [
  { n: 'Лісове урочище', biome: 'forest', pool: { wolf: 3, lynx: 2, leshy: 2 }, boss: { n: 'Лісовик-господар', kind: 'human', big: 2, e: 'leshy', look: { body: 'rags', bodyMain: '#2f5a2f', boots: 'lapti', wType: 'club', wTier: 2, skin: '#6a9a4a', hair: '#3f7a2f', beard: 1 } } },
  { n: 'Заплавні луки', biome: 'river', pool: { boar: 3, wolf: 2, direboar: 1 }, boss: { n: 'Вепр-велетень', kind: 'boar', big: 2, pal: 'direboar' } },
  { n: 'Вовче лігво', biome: 'forest', pool: { wolf: 3, lynx: 2, bandit: 1 }, boss: { n: 'Біла вовчиця', kind: 'wolf', big: 2, pal: 'whitewolf' } },

  { n: 'Зимовий шлях', biome: 'winter', pool: { wolf: 3, bandit: 2, archer: 1 }, boss: { n: 'Морозний ватажок', kind: 'human', big: 2, e: 'shieldman', look: { body: 'chain', bodyMain: '#8aa4c4', helm: 'nasal', boots: 'iron', wType: 'axe', wTier: 3, shield: 'round', skin: '#e8c4a0', hair: '#dfe8f0', beard: 1 } } },
  { n: 'Мавчин гай', biome: 'swamp', pool: { rusalka: 3, bog: 2, leshy: 1 }, boss: { n: 'Водяник', kind: 'bog', big: 2 } },
  { n: 'Лісова застава', biome: 'road', pool: { bandit: 2, archer: 2, shieldman: 1 }, boss: { n: 'Отаман лучників', kind: 'human', big: 2, e: 'archer', look: { body: 'leather', bodyMain: '#4a3a24', helm: 'fur', boots: 'boots', wType: 'bow', wTier: 3, skin: '#d6a07a', hair: '#2f2418', beard: 1 } } },

  { n: 'Рубіж на Росі', biome: 'river', pool: { pecheneg: 2, archer: 2, shieldman: 1 }, boss: { n: 'Печенізький хан', kind: 'human', big: 2, e: 'pecheneg', look: { body: 'lamellar', helm: 'fur', boots: 'boots', wType: 'saber', wTier: 3, shield: 'round', skin: '#c99a68', hair: '#111' } } },
  { n: 'Спалене селище', biome: 'ruins', pool: { polovets: 2, berserk: 2, tat: 1 }, boss: { n: 'Лютий берсерк', kind: 'human', big: 2, e: 'berserk', look: { body: 'rags', bodyMain: '#8a2a2a', boots: 'lapti', wType: 'axe', wTier: 4, skin: '#e8c4a0', hair: '#c9701c', beard: 1 } } },
  { n: 'Сторожова вежа', biome: 'mountain', pool: { shieldman: 2, archer: 2, varyag: 1 }, boss: { n: 'Воєвода-зрадник', kind: 'human', big: 2, e: 'rebel', look: { body: 'lamellar', bodyMain: '#6a3a3a', helm: 'aventail', boots: 'iron', wType: 'varsword', wTier: 4, shield: 'kite', skin: '#e3b48e', hair: '#2f2418' } } },

  { n: 'Зимова облога', biome: 'winter', pool: { varyag: 2, shieldman: 2, archer: 2, shaman: 1 }, boss: { n: 'Північний ярл', kind: 'human', big: 2, e: 'varyag', look: { body: 'chain', bodyMain: '#7a8aa4', helm: 'aventail', boots: 'iron', wType: 'axe', wTier: 4, shield: 'rimmed', skin: '#e8c4a0', hair: '#c9a43c', beard: 1 } } },
  { n: 'Руїни Вишгорода', biome: 'ruins', pool: { rebel: 2, berserk: 2, shaman: 2, tat: 1 }, boss: { n: 'Баба Яга', kind: 'human', big: 2, e: 'shaman', look: { body: 'rags', bodyMain: '#3a2a4a', boots: 'lapti', wType: 'club', wTier: 2, skin: '#a8b890', hair: '#dcdcdc', beard: 0 } } },
  { n: 'Дике поле', biome: 'steppe', pool: { polovets: 3, archer: 2, tat: 2 }, boss: { n: 'Кочовий беклярибек', kind: 'human', big: 2, e: 'polovets', look: { body: 'lamellar', bodyMain: '#6a4a2a', helm: 'cone', boots: 'boots', wType: 'saber', wTier: 4, shield: 'round', skin: '#c99a68', hair: '#111' } } },

  { n: 'Золоті ворота', biome: 'city', pool: { rebel: 2, shieldman: 3, archer: 2 }, boss: { n: 'Страж воріт', kind: 'human', big: 2, e: 'shieldman', look: { body: 'lamellar', bodyMain: '#a8a4b0', helm: 'aventail', boots: 'iron', wType: 'spear', wTier: 4, shield: 'kite', skin: '#e3b48e', hair: '#2f2418' } } },
  { n: 'Чорний ліс', biome: 'forest', pool: { upyr: 3, leshy: 2, rusalka: 2, shaman: 1 }, boss: { n: 'Тугарин Змій', kind: 'dragon', big: 1 } },
  { n: 'Тронна зала', biome: 'ruins', pool: { rebel: 2, berserk: 2, shaman: 2, archer: 2 }, boss: { n: 'Зрадник-воєвода', kind: 'human', big: 2, e: 'rebel', look: { body: 'royal', bodyMain: '#6a2a3a', helm: 'royal', boots: 'royal', wType: 'royal', wTier: 5, shield: 'royal', skin: '#e3b48e', hair: '#2f2418', beard: 1 } } }
];
const STAGES_C = [
  { n: 'Бортницький бір', biome: 'autumn', pool: { wolf: 2, lynx: 2, bandit: 2 }, boss: { n: 'Кудеяр-розбійник', kind: 'human', big: 2, e: 'bandit', look: { body: 'leather', bodyMain: '#3a4a2a', helm: 'cap', boots: 'shoes', wType: 'axe', wTier: 2, skin: '#d6a07a', hair: '#2f2418', beard: 1 } } },
  { n: 'Рибальське село', biome: 'autumn', pool: { boar: 2, bandit: 2, wolf: 2 }, boss: { n: 'Отаман ватаги', kind: 'human', big: 2, e: 'bandit', look: { body: 'leather', bodyMain: '#5a4a38', helm: 'cap', boots: 'shoes', wType: 'club', wTier: 2, skin: '#d6a07a', hair: '#4a3020', beard: 1 } } },
  { n: 'Печерний монастир', biome: 'cave', pool: { upyr: 3, shaman: 2, bandit: 1 }, boss: { n: 'Чорний чернець', kind: 'human', big: 2, e: 'shaman', look: { body: 'rags', bodyMain: '#1e1a22', helm: 'cap', boots: 'lapti', wType: 'club', wTier: 2, skin: '#cdbfa8', hair: '#8a8a8a', beard: 1 } } },
  { n: 'Тмутараканський берег', biome: 'coast', pool: { pecheneg: 3, archer: 2, bandit: 1 }, boss: { n: 'Хан-лучник', kind: 'human', big: 2, e: 'archer', look: { body: 'leather', bodyMain: '#7a5a2e', helm: 'fur', boots: 'shoes', wType: 'bow', wTier: 3, skin: '#c99a68', hair: '#1c1410', beard: 1 } } },
  { n: 'Туровські болота', biome: 'swamp', pool: { rusalka: 2, bog: 3, upyr: 1 }, boss: { n: 'Болотний король', kind: 'bog', big: 2 } },
  { n: 'Кам\'яна гряда', biome: 'mountain', pool: { wolf: 2, bear: 2, archer: 2 }, boss: { n: 'Гірський ведмідь', kind: 'bear', big: 2, pal: 'werebear' } },
  { n: 'Нічний обоз', biome: 'night', pool: { tat: 3, bandit: 2, archer: 2 }, boss: { n: 'Король татів', kind: 'human', big: 2, e: 'tat', look: { body: 'leather', bodyMain: '#22222c', helm: 'cap', boots: 'shoes', wType: 'sword', wTier: 4, skin: '#d9a98a', hair: '#1c1410', beard: 1 } } },
  { n: 'Ковальська слобода', biome: 'ruins', pool: { berserk: 2, rebel: 2, shieldman: 2 }, boss: { n: 'Бунтівний коваль', kind: 'human', big: 2, e: 'berserk', look: { body: 'leather', bodyMain: '#4a3a30', helm: 'cap', boots: 'boots', wType: 'axe', wTier: 4, skin: '#d6a07a', hair: '#6a3a1c', beard: 1 } } },
  { n: 'Дорога до Золотих воріт', biome: 'steppe', pool: { polovets: 3, varyag: 2, pecheneg: 2 }, boss: { n: 'Хан-вершник', kind: 'human', big: 2, e: 'polovets', look: { body: 'lamellar', bodyMain: '#8a5a2a', helm: 'cone', boots: 'boots', wType: 'saber', wTier: 4, shield: 'round', skin: '#c99a68', hair: '#1c1410', beard: 1 } } },
  { n: 'Київська облога', biome: 'city', pool: { varyag: 2, shieldman: 2, archer: 2, shaman: 1 }, boss: { n: 'Королевич-зрадник', kind: 'human', big: 2, e: 'rebel', look: { body: 'royal', bodyMain: '#3a2a6a', helm: 'royal', boots: 'royal', wType: 'sword', wTier: 5, shield: 'royal', skin: '#e3b48e', hair: '#2f2418', beard: 1 } } }
];
/* порядок рівнів: по 8 на кожен акт (3+3+2); фінал — «Київ». Порядок усередині акту різний у кожній новій грі (P.ord). */
const STAGES = [];
for (let a = 0; a < 5; a++) {
  const A = STAGES_A.slice(a * 3, a * 3 + 3), B = STAGES_B.slice(a * 3, a * 3 + 3), C = STAGES_C.slice(a * 2, a * 2 + 2), N = STAGES_N.slice(a * 12, a * 12 + 12);
  const o = a < 4 ? [A[0], B[0], C[0], A[1], B[1], B[2], C[1], A[2]] : [B[0], C[0], A[0], B[1], A[1], C[1], B[2], A[2]];
  const fin = a === 4 ? o.pop() : null;
  STAGES.push(...o, ...N); if (fin) STAGES.push(fin);
}
const PER_ACT = STAGES.length / 5;

/* ===== Прикмети дня: випадковий модифікатор рівня ===== */
const OMENS = [
  { id: 'moon', n: 'Повний місяць', d: 'Вороги сильніші, але золота більше', m: { ehp: 1.25, eatk: 1.15, gold: 1.45 } },
  { id: 'fog', n: 'Густий туман', d: 'Більше ворогів і частіша здобич', m: { enemy: 1.3, drop: 1.35 } },
  { id: 'bless', n: 'Благодатний день', d: 'Більше золота, здобичі й досвіду', m: { gold: 1.4, drop: 1.4, xp: 1.3 } },
  { id: 'bad', n: 'Недобра прикмета', d: 'Вороги міцніші, але здобич рідкісніша', m: { ehp: 1.45, boost: 1, drop: 1.5 } },
  { id: 'kupala', n: 'Ніч на Купала', d: 'Досвіду вдвічі більше', m: { xp: 2 } },
  { id: 'perun', n: 'День Перуна', d: 'Грім додає сил: вороги сильніші, але досвіду набагато більше', m: { ehp: 1.2, eatk: 1.2, xp: 1.7 } },
  { id: 'veles', n: 'Благословення Велеса', d: 'Худоба й золото: золота вдвічі більше', m: { gold: 2 } },
  { id: 'koliada', n: 'Колядки', d: 'Свято: менше ворогів, рідкісніша здобич', m: { enemy: .7, boost: .8, drop: 1.3 } },
  { id: 'storm', n: 'Негода', d: 'Злива й вітер: вороги міцніші, але здобич щедра', m: { ehp: 1.3, eatk: 1.1, drop: 1.6, boost: .5 } },
  { id: 'hunt', n: 'Вдале полювання', d: 'Багато слабших ворогів — швидкі удари', m: { enemy: 1.6, ehp: .75, gold: 1.1 } }
];
/* ===== Вожаки (елітні вороги) ===== */
const ELITES = [
  { n: 'Міцний', hp: 2.4, atk: 1.1, c: '#8fd0ff' },
  { n: 'Лютий', hp: 1.6, atk: 1.7, c: '#ff7a5a' },
  { n: 'Прудкий', hp: 1.5, atk: 1.2, spd: 1.5, cd: .65, c: '#ffe27a' },
  { n: 'Кривавий', hp: 1.8, atk: 1.3, vamp: .25, c: '#e84a7a' },
  { n: 'Золотий', hp: 2.0, atk: 1.2, gold: 4, c: '#ffd24a' },
  { n: 'Панцерний', hp: 1.9, atk: 1.15, armor: .3, c: '#b0b8c8' },
  { n: 'Невловимий', hp: 1.5, atk: 1.25, dodge: .3, spd: 1.2, c: '#a8e8c8' },
  { n: 'Живучий', hp: 1.8, atk: 1.1, regen: .015, c: '#8fe86a' },
  { n: 'Отруйний', hp: 1.6, atk: 1.3, poison: 1, c: '#9ae04a' }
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
  winter: { sky: ['#8aa4c4', '#e8f0f8'], far: '#b6c6da', mid: '#8da2b8', ground: '#e6edf4', ground2: '#cdd8e4', path: '#a9b1bc', obj: 'pine', tree: 'pine', snow: 1, peaks: 1 },
  ruins: { sky: ['#4a2a2e', '#d98a52'], far: '#4e3c3e', mid: '#3c3032', ground: '#40363a', ground2: '#2f2729', path: '#5e4c46', obj: 'wall', tree: 'wall', dark: .1, fog: 1 },
  autumn: { sky: ['#8a9ab0', '#f2d8a8'], far: '#b08a4e', mid: '#9a7a3e', ground: '#7a8a3a', ground2: '#667a30', path: '#9a7a4a', obj: 'oak', tree: 'autumn', leaf: '#c9822a' },
  night: { sky: ['#0e1a3a', '#3a4a78'], far: '#1c2a44', mid: '#16223a', ground: '#27402f', ground2: '#1c3226', path: '#4a4234', obj: 'hut', tree: 'night', dark: .55, fog: 1 },
  cave: { sky: ['#120c10', '#2e2026'], far: '#2a1e22', mid: '#1e161a', ground: '#3a2c2a', ground2: '#2a1f1e', path: '#4e3e36', obj: 'stalag', tree: 'cave', cave: 1, dark: .2, fog: 1 },
  coast: { sky: ['#6aa8d8', '#e8f2f8'], far: '#7fb0c8', mid: '#c9b27a', ground: '#d8c48a', ground2: '#c4ae74', path: '#b89a62', obj: 'kurgan', tree: 'coast', river: 1, coast: 1 },
  meadow: { sky: ['#6fc0f0', '#e6f6ff'], far: '#9fcf86', mid: '#7fbf6a', ground: '#6bb04f', ground2: '#58a040', path: '#c4a46a', obj: 'birch', tree: 'birch' },
  storm: { sky: ['#2a3446', '#6a7a90'], far: '#3e4c56', mid: '#2e3c46', ground: '#3a5238', ground2: '#2c4230', path: '#5a5040', obj: 'oak', tree: 'oak', dark: .3, fog: 1 },
  dusk: { sky: ['#5a2a56', '#f08a52'], far: '#6a3a50', mid: '#4a2c40', ground: '#5a4a3a', ground2: '#463a2e', path: '#7a5a40', obj: 'birch', tree: 'birch', dark: .2 },
  burnt: { sky: ['#3a2a28', '#b8603a'], far: '#3a2a26', mid: '#2e211e', ground: '#3a3028', ground2: '#2a221c', path: '#5a4638', obj: 'dead', tree: 'dead', dark: .2, fog: 1 },
  lake: { sky: ['#7ec8f0', '#eaf6ff'], far: '#7fb0c0', mid: '#5d9a70', ground: '#6aa858', ground2: '#548c46', path: '#b8a070', obj: 'birch', tree: 'birch', river: 1 },
  city: { sky: ['#f2a65a', '#ffe3ae'], far: '#c79868', mid: '#a67c52', ground: '#8a7a62', ground2: '#75664f', path: '#9b8a70', obj: 'wall', tree: 'wall' }
};

/* ===== Дерево навичок: 1 очко за кожен рівень героя ===== */
const SKILL_TREE = [
  { id: 'war', n: 'Воїн', d: 'Атака, швидкість і крит', color: '#e0504a', skills: [
    { id: 'str', n: 'Міцна рука', ic: 'might', max: 5, tier: 0, m: { atkPct: .03 }, d: '+3% до атаки' },
    { id: 'aim', n: 'Влучний удар', ic: 'target', max: 5, tier: 0, m: { crit: .015 }, d: '+1,5% до шансу крит. удару' },
    { id: 'fury', n: 'Лють', ic: 'rage', max: 5, tier: 1, m: { critDmg: .06 }, d: '+6% до крит. шкоди' },
    { id: 'haste', n: 'Швидкі руки', ic: 'bolt', max: 5, tier: 1, m: { spd: .025 }, d: '+2,5% до швидкості атаки' },
    { id: 'blood', n: 'Кров ворога', ic: 'blood', max: 5, tier: 2, m: { lifesteal: .008 }, d: '+0,8% життєкрадіжки' },
    { id: 'wrath', n: 'Перунів гнів', ic: 'storm', max: 3, tier: 3, m: { atkPct: .08, critDmg: .08 }, d: '+8% до атаки та крит. шкоди' }
  ] },
  { id: 'def', n: 'Захисник', d: 'Живучість і захист', color: '#4aa3ff', skills: [
    { id: 'skin', n: 'Товста шкіра', ic: 'skin', max: 5, tier: 0, m: { defPct: .03 }, d: '+3% до захисту' },
    { id: 'vital', n: 'Міцне здоров\'я', ic: 'vital', max: 5, tier: 0, m: { hpPct: .03 }, d: '+3% до здоров\'я' },
    { id: 'recover', n: 'Відновлення', ic: 'regen', max: 5, tier: 1, m: { regenPct: .003 }, d: '+0,3% здоров\'я щосекунди (у бою — менше)' },
    { id: 'thorns', n: 'Колючий щит', ic: 'thorn', max: 5, tier: 1, m: { thorns: .04 }, d: 'Повертає +4% шкоди нападнику' },
    { id: 'iron', n: 'Незламність', ic: 'will', max: 5, tier: 2, m: { dmgRed: .02 }, d: '−2% отриманої шкоди' },
    { id: 'phoenix', n: 'Друге життя', ic: 'phoenix', max: 1, tier: 3, flag: 'revive', d: 'Раз за рівень: смертельний удар лишає живим і лікує 40%' }
  ] },
  { id: 'loot', n: 'Здобич', d: 'Золото, досвід і речі', color: '#e0b93b', skills: [
    { id: 'gold', n: 'Золота жилка', ic: 'coins', max: 5, tier: 0, m: { goldPct: .04 }, d: '+4% золота' },
    { id: 'learn', n: 'Допитливість', ic: 'book', max: 5, tier: 0, m: { xp: .04 }, d: '+4% досвіду' },
    { id: 'lucky', n: 'Щасливчик', ic: 'clover', max: 5, tier: 1, m: { luck: .03 }, d: '+3% удачі (рідкісніша здобич)' },
    { id: 'walk', n: 'Швидка хода', ic: 'boot', max: 5, tier: 1, m: { move: .03 }, d: '+3% до швидкості ходьби' },
    { id: 'trade', n: 'Торговець', ic: 'trade', max: 5, tier: 2, m: { sell: .04, forge: .03 }, d: '+4% ціни продажу, −3% вартості кування' },
    { id: 'hoard', n: 'Скарбничий', ic: 'chest', max: 3, tier: 3, m: { drop: .15 }, d: '+15% шансу, що ворог залишить предмет' }
  ] },
  { id: 'hunt', n: 'Мисливець', d: 'Спритність, тінь і витривалість', color: '#5fcf7a', skills: [
    { id: 'evade', n: 'Спритність', ic: 'swift', max: 5, tier: 0, m: { dodge: .012 }, d: '+1,2% шансу ухилитися' },
    { id: 'keen', n: 'Влучне око', ic: 'eye', max: 5, tier: 0, m: { critDmg: .04, crit: .005 }, d: '+4% крит. шкоди, +0,5% крит. шансу' },
    { id: 'flask', n: 'Баклага з медом', ic: 'potion', max: 5, tier: 1, m: { regenPct: .002, hpPct: .01 }, d: '+0,2% здоров\'я щосекунди, +1% здоров\'я' },
    { id: 'wolf', n: 'Вовча прудкість', ic: 'wolf', max: 5, tier: 1, m: { spd: .02, move: .02 }, d: '+2% швидкості атаки та ходьби' },
    { id: 'trail', n: 'Слід звіра', ic: 'paw', max: 5, tier: 2, m: { luck: .02, drop: .03 }, d: '+2% удачі, +3% шансу здобичі' },
    { id: 'ghost', n: 'Привид лісу', ic: 'ghost', max: 3, tier: 3, m: { dodge: .03, crit: .03 }, d: '+3% ухилення та крит. шансу' }
  ] },
  { id: 'gart', n: 'Гарт богатиря', d: 'Відкривається, коли всі інші навички вивчено до кінця', color: '#e8a24a', skills: [
    { id: 'might', n: 'Незборима сила', ic: 'crown', max: 89, tier: 0, all: 1, m: { atkPct: .008, hpPct: .008, defPct: .008 }, d: '+0,8% до атаки, здоров\'я та захисту за кожне очко' }
  ] }
];
const SKILL = {}; SKILL_TREE.forEach(b => b.skills.forEach(s => { s.branch = b.id; SKILL[s.id] = s; }));
/* майстерність бойових вмінь: окремі очки, які дає саме застосування вмінь */
const COMBAT = [
  { k: 's', n: 'Удар', color: '#e8a24a', l: [
    { id: 'sp', n: 'Важка рука', ic: 'might', d: 'Могутній удар сильніший на 10%' },
    { id: 'sw', n: 'Широкий замах', ic: 'swords', d: 'Дістає ще одного ворога поруч' },
    { id: 'sc', n: 'Друге дихання', ic: 'bolt', d: 'Удар готовий на 0,8 с швидше' } ] },
  { k: 'b', n: 'Щит', color: '#4aa3ff', l: [
    { id: 'bg', n: 'Тверда стійка', ic: 'shield', d: 'Щит тримається на 0,2 с довше' },
    { id: 'br', n: 'Кара у відповідь', ic: 'thorn', d: 'Відбитий удар б\'є боса на 30% сильніше' },
    { id: 'bh', n: 'Загартований боєм', ic: 'vital', d: 'Ідеальний блок лікує 3% здоров\'я' } ] },
  { k: 'c', n: 'Клич', color: '#e0504a', l: [
    { id: 'cl', n: 'Голос дружини', ic: 'rage', d: 'Клич діє на 1 с довше' },
    { id: 'ch', n: 'Слово волхва', ic: 'potion', d: 'Клич лікує ще 5% здоров\'я' },
    { id: 'cr', n: 'Гаряча кров', ic: 'blood', d: 'Лють росте на 10% швидше' } ] }
];
const COMBAT_IDS = COMBAT.flatMap(b => b.l.map(x => x.id));
/* супутники: m — частка атаки героя, l — приріст за рівень вишколу, cd — секунд між діями */
const COMPS = [
  { id: 'dog', n: 'Пес Вірко', ic: 'paw', m: .1, l: .018, cd: .9, beast: 'wolf', pal: 'dog', sc: .78, d: 'Хапає ворога за ноги й сповільнює його. На 12% частіше знаходить речі.', need: 'Пройди 5 рівнів', ok: () => P.maxStage > 5 },
  { id: 'archer', n: 'Лучник Мирослав', ic: 'bow', m: .2, l: .03, cd: 1.3, far: 170, back: 34, d: 'Стріляє здалеку й дістає задні ряди.', need: 'Пройди 20 рівнів', ok: () => P.maxStage > 20,
    look: { body: 'leather', bodyMain: '#4a6a3a', helm: 'cap', boots: 'boots', wType: 'bow', wTier: 3, skin: '#d9a98a', hair: '#8a4a24', cloak: '#7a5a2e' } },
  { id: 'bear', n: 'Ведмідь Бурко', ic: 'might', m: .34, l: .05, cd: 2.4, beast: 'bear', pal: 'bear', sc: .72, d: 'Б\'є рідко, зате важко: відкидає й приголомшує.', need: 'Набери 45 очок на полюванні', ok: () => P.x && (P.x.hb | 0) >= 45 },
  { id: 'guard', n: 'Дружинник Ратибор', ic: 'shield', m: .18, l: .03, cd: 1.15, d: 'Б\'ється пліч-о-пліч і бере на себе частину ударів: −6% шкоди.', need: 'Дійди до чину «Дружинник»', ok: () => (P.rk | 0) >= 5,
    look: { body: 'chain', bodyMain: '#8a5a3a', helm: 'nasal', boots: 'boots', wType: 'sword', wTier: 2, skin: '#d9a98a', hair: '#3a2a1a', beard: 1, cloak: '#3f6a3a' } },
  { id: 'volkhv', n: 'Волхв Велимир', ic: 'regen', m: .08, l: .012, cd: 4.5, far: 170, back: 30, heal: .016, hl: .0016, d: 'Лікує тебе в бою й палить ворогів.', need: 'Пройди 60 рівнів', ok: () => P.maxStage > 60,
    look: { body: 'shirt', bodyMain: '#e8e4d8', boots: 'lapti', wType: 'club', wTier: 1, staff: 1, hair: '#f0f0f0', skin: '#d9a98a', beard: 1, cloak: '#8a93a8' } }
];
/* розбудова Києва: справжні споруди Х–ХІІ століть, велика мета для золота */
const WONDERS = [
  { n: 'Десятинна церква', y: '989–996', c: 6e4, m: { xp: .06 }, t: 'Перший кам\'яний храм Русі. Князь Володимир віддавав на нього десяту частину своїх прибутків, звідси й назва.' },
  { n: 'Софія Київська', y: 'близько 1037', c: 12e4, m: { hpPct: .03 }, t: 'Головний храм держави Ярослава Мудрого. Тут приймали послів, і тут була перша відома бібліотека Русі.' },
  { n: 'Золоті ворота', y: 'близько 1037', c: 22e4, m: { defPct: .04 }, t: 'Парадна брама міста з надбрамною церквою Благовіщення. Саме крізь неї в\'їжджали посли й переможці.' },
  { n: 'Видубицький монастир', y: '1070-ті', c: 38e4, m: { luck: .04 }, t: 'Родовий монастир Всеволода Ярославича над Дніпром. За переказом, саме тут «видибав» з води скинутий ідол Перуна.' },
  { n: 'Успенський собор', y: '1073–1078', c: 62e4, m: { regenPct: .002 }, t: 'Головний храм Печерського монастиря. Зруйнований 1941 року, відбудований 2000-го.' },
  { n: 'Михайлівський Золотоверхий', y: '1108–1113', c: 1e6, m: { goldPct: .08 }, t: 'Собор князя Святополка, чи не перший на Русі з позолоченими банями. Знищений у 1930-х, відбудований 1999 року.' },
  { n: 'Церква Богородиці Пирогощі', y: '1132–1136', c: 1.6e6, m: { crit: .02 }, t: 'Храм на Подолі. До нього, за «Словом о полку Ігоревім», їде князь Ігор після втечі з полону.' },
  { n: 'Кирилівська церква', y: 'середина XII ст.', c: 2.6e6, m: { critDmg: .1 }, t: 'Усипальниця чернігівських Ольговичів. У ній збереглося близько 800 квадратних метрів давніх фресок.' }
];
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
  { id: 'myslyv', n: 'Мисливець із нетрів', color: '#5ab85a', act: 1,
    pieces: { weapon: 'Ратище мисливця', shield: 'Щит із барсучої шкіри', helm: 'Шолом із рогами', body: 'Ведмежа шкура', boots: 'Мисливські постоли', amulet: 'Ікло вовка' },
    bonus: { 2: { m: { spd: .08 }, d: '+8% швидкості атаки' }, 4: { m: { crit: .08, move: .10 }, d: '+8% крит. шансу, +10% швидкості ходи' }, 6: { m: { lifesteal: .05, critDmg: .3 }, d: '+5% життєкрадіжки, +30% крит. шкоди' } } },
  { id: 'volkhv', n: 'Спадок волхвів', color: '#b070e0', act: 2,
    pieces: { weapon: 'Жезл волхва', shield: 'Щит Перуна', helm: 'Вінець волхва', body: 'Риза волхва', boots: 'Постоли віщуна', amulet: 'Громовий оберіг' },
    bonus: { 2: { m: { xp: .15 }, d: '+15% досвіду' }, 4: { m: { hpPct: .10, luck: .08 }, d: '+10% здоров\'я, +8% удачі' }, 6: { m: { xp: .2, atkPct: .12, regenPct: .006 }, d: '+20% досвіду, +12% атаки, відновлення' } } },
  { id: 'knyaz', n: 'Регалії князя', color: '#e04848', act: 3,
    pieces: { weapon: 'Меч князя', shield: 'Княжий щит', helm: 'Княжа шапка', body: 'Княжа броня', boots: 'Княжі чоботи', amulet: 'Княжа гривна' },
    bonus: { 2: { m: { atkPct: .06, defPct: .06 }, d: '+6% атаки й захисту' }, 4: { m: { hpPct: .12, goldPct: .12 }, d: '+12% здоров\'я, +12% золота' }, 6: { m: { atkPct: .12, dmgRed: .08, goldPct: .2, xp: .15 }, d: '+12% атаки, −8% шкоди, +20% золота, +15% досвіду' } } },
  { id: 'lisova', n: 'Лісова варта', color: '#6ad06a', act: 0,
    pieces: { weapon: 'Лук лісничого', shield: 'Щит лісничого', helm: 'Каптур лісничого', body: 'Куртка лісничого', boots: 'Постоли лісничого', amulet: 'Жолудь-оберіг' },
    bonus: { 2: { m: { dodge: .05 }, d: '+5% ухилення' }, 4: { m: { move: .12, hpPct: .08 }, d: '+12% швидкості ходьби, +8% здоров\'я' }, 6: { m: { dodge: .08, crit: .06, regenPct: .004 }, d: '+8% ухилення, +6% крит. шансу, відновлення' } } },
  { id: 'steppe', n: 'Степовий вершник', color: '#e0a050', act: 1,
    pieces: { weapon: 'Шабля вершника', shield: 'Щит вершника', helm: 'Малахай', body: 'Степовий каптан', boots: 'Чоботи вершника', amulet: 'Тавро степу' },
    bonus: { 2: { m: { spd: .07 }, d: '+7% швидкості атаки' }, 4: { m: { crit: .07, dodge: .05 }, d: '+7% крит. шансу, +5% ухилення' }, 6: { m: { spd: .1, critDmg: .4, move: .15 }, d: '+10% швидкості атаки, +40% крит. шкоди, +15% ходьби' } } },
  { id: 'varyag', n: 'Північна варта', color: '#8ab4e8', act: 2,
    pieces: { weapon: 'Секира варяга', shield: 'Щит варяга', helm: 'Шолом варяга', body: 'Кольчуга варяга', boots: 'Чоботи варяга', amulet: 'Молот Тора' },
    bonus: { 2: { m: { thorns: .12 }, d: 'Шипи: 12% шкоди назад' }, 4: { m: { defPct: .12, hpPct: .08 }, d: '+12% захисту, +8% здоров\'я' }, 6: { m: { thorns: .2, dmgRed: .1, atkPct: .12 }, d: 'Шипи 20%, −10% шкоди, +12% атаки' } } },
  { id: 'cargrad', n: 'Скарби Царгорода', color: '#e8d070', act: 3,
    pieces: { weapon: 'Візантійський меч', shield: 'Візантійський щит', helm: 'Діадема', body: 'Парчевий каптан', boots: 'Сап\'янці', amulet: 'Золотий хрест' },
    bonus: { 2: { m: { goldPct: .2, xp: .1 }, d: '+20% золота, +10% досвіду' }, 4: { m: { drop: .2, luck: .12 }, d: '+20% здобичі, +12% удачі' }, 6: { m: { goldPct: .35, xp: .25, luck: .2 }, d: '+35% золота, +25% досвіду, +20% удачі' } } },
  { id: 'bohatyr', n: 'Богатирська міць', color: '#f08040', act: 4,
    pieces: { weapon: 'Кладенець богатиря', shield: 'Щит богатиря', helm: 'Шолом богатиря', body: 'Лати богатиря', boots: 'Чоботи богатиря', amulet: 'Ілліна гривна' },
    bonus: { 2: { m: { hpPct: .12 }, d: '+12% здоров\'я' }, 4: { m: { atkPct: .15, lifesteal: .03 }, d: '+15% атаки, +3% життєкрадіжки' }, 6: { m: { atkPct: .2, hpPct: .2, dmgRed: .12, critDmg: .4 }, d: '+20% атаки, +20% здоров\'я, −12% шкоди, +40% крит. шкоди' } } }
  ,{ id: 'pechery', n: 'Печерна братія', color: '#c8b8e8', act: 2,
    pieces: { weapon: 'Чорний посох', shield: 'Щит-ікона', helm: 'Куколь', body: 'Ряса схимника', boots: 'Постоли прочанина', amulet: 'Наперсний хрест' },
    bonus: { 2: { m: { regenPct: .004 }, d: 'Відновлення здоров\'я' }, 4: { m: { hpPct: .14, defPct: .08 }, d: '+14% здоров\'я, +8% захисту' }, 6: { m: { dmgRed: .12, regenPct: .006, xp: .15 }, d: '−12% шкоди, відновлення, +15% досвіду' } } },
  { id: 'moreplav', n: 'Мореходи Тмутаракані', color: '#58c0d8', act: 3,
    pieces: { weapon: 'Абордажна шабля', shield: 'Щит мореплавця', helm: 'Шолом корабела', body: 'Просмолений панцир', boots: 'Чоботи мореплавця', amulet: 'Компас-амулет' },
    bonus: { 2: { m: { goldPct: .12, move: .08 }, d: '+12% золота, +8% ходьби' }, 4: { m: { spd: .08, dodge: .05 }, d: '+8% швидкості атаки, +5% ухилення' }, 6: { m: { goldPct: .2, critDmg: .3, spd: .08 }, d: '+20% золота, +30% крит. шкоди, +8% швидкості' } } },
  { id: 'nichna', n: 'Нічна варта', color: '#7a78c8', act: 4,
    pieces: { weapon: 'Кинджал тіней', shield: 'Темний щит', helm: 'Каптур варти', body: 'Плащ варти', boots: 'Тихі чоботи', amulet: 'Місячний знак' },
    bonus: { 2: { m: { dodge: .07 }, d: '+7% ухилення' }, 4: { m: { crit: .1, critDmg: .25 }, d: '+10% крит. шансу, +25% крит. шкоди' }, 6: { m: { dodge: .1, lifesteal: .04, atkPct: .15 }, d: '+10% ухилення, +4% життєкрадіжки, +15% атаки' } } }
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
  { id: 'mill', n: 'Вітряк', base: 90, d: 'Більше золота, здобичі й трохи відновлення', m: { goldPct: .02, drop: .02, regenPct: .0008 } },
  { id: 'watch', n: 'Сторожова вежа', base: 130, d: 'Захист, менше шкоди й крит. шанс', m: { defPct: .02, dmgRed: .008, crit: .003 } },
  { id: 'terem', n: 'Княжий терем', base: 200, d: 'Досвід, захист і менше шкоди. Потребує розвитку інших споруд', m: { xp: .04, defPct: .02, dmgRed: .01 } }
];
const BLD = {}; BUILDINGS.forEach(b => BLD[b.id] = b);
const MOD_LABEL = { forge: 'знижка на кування', atkPct: 'атаки', sell: 'ціна продажу', goldPct: 'золота', crit: 'крит. шансу', hpPct: 'здоров\'я', regenPct: 'відновлення', drop: 'здобичі', luck: 'удачі', xp: 'досвіду', defPct: 'захисту', dmgRed: 'менше шкоди', spd: 'швидкості атаки', critDmg: 'крит. шкоди', lifesteal: 'життєкрадіжки', move: 'швидкості ходи' };

/* ================= ЧИНИ: щоб іти далі, треба здобути звання ================= */
const RANKS = [
  { n: 'Смерд', d: 'Вільний хлібороб під рукою князя.' },
  { n: 'Наймит', d: 'Найнятий на службу за плату.', req: { lv: 4, gold: 80 } },
  { n: 'Ратник', d: 'Воїн громадського ополчення.', req: { lv: 7, gold: 200, bld: { forge: 1 } } },
  { n: 'Отрок', d: 'Молодший дружинник при князеві.', req: { lv: 11, gold: 450, camp: 4, wt: 2 } },
  { n: 'Гридь', d: 'Охоронець княжого двору.', req: { lv: 16, gold: 900, bld: { barracks: 2 }, at: 2, boss: 20 } },
  { n: 'Дружинник', d: 'Повноправний воїн княжої дружини.', req: { lv: 21, gold: 1800, camp: 10, bld: { church: 2 }, wt: 3, at: 3 } },
  { n: 'Тіун', d: 'Управитель княжого господарства.', req: { lv: 27, gold: 3200, camp: 16, bld: { market: 4 }, boss: 38 } },
  { n: 'Боярин', d: 'Старший дружинник із власною землею.', req: { lv: 33, gold: 6000, camp: 22, bld: { terem: 3 }, at: 3 } },
  { n: 'Воєвода', d: 'Вождь княжих полків.', req: { lv: 39, gold: 11000, camp: 30, bld: { barracks: 5 }, wt: 4, boss: 55 } },
  { n: 'Князь', d: 'Володар Києва, що сидить на золотому столі.', req: { lv: 45, gold: 20000, camp: 36, bld: { terem: 6 }, wt: 4, at: 4, boss: 70 } }
];
/* нові вороги додаються до пулів за біомом: ширше різноманіття боїв */
(() => { const add = { forest: ['hunter'], river: ['hunter', 'slinger', 'utoplenyk', 'torchyn'], swamp: ['mara', 'utoplenyk', 'kikimora'], ruins: ['mara', 'monk', 'chornyi'], road: ['druzhyna', 'slinger', 'luchnyk', 'torchyn', 'pickman'], city: ['druzhyna', 'monk', 'vbogatyr', 'vitiaz', 'pickman'], steppe: ['slinger', 'luchnyk', 'torchyn'], mountain: ['slinger', 'werewolf', 'vbogatyr'], winter: ['werewolf', 'hunter'], village: [], autumn: ['hunter'], cave: ['upyr', 'mara'], coast: ['slinger', 'varyag', 'utoplenyk', 'vitiaz'], night: ['mara', 'monk', 'druzhyna', 'chornyi', 'kikimora', 'pickman'] };
  STAGES.forEach((s, i) => { if (s.nw || (i % 20 < 2 && i < 20)) return; (add[s.biome] || []).forEach((id, k) => { if (!(id in s.pool) && (i + k) % 2 === 0) s.pool[id] = 1; }); }); })();
(() => {   // унікальні вигляд і прийоми для босів, що ділили одну модель
  const L = (o) => Object.assign({ boots: 'boots', skin: '#d9a98a', hair: '#3a2a18', beard: 1 }, o);
  const V = {
    'Отаман ватаги': { look: L({ body: 'leather', bodyMain: '#6a2a24', helm: 'fur', wType: 'sword', wTier: 2, cloak: '#3a2a20' }) },
    'Ватажок розбійників': { mech: 'charge', look: L({ body: 'leather', bodyMain: '#3f4a2e', helm: 'cone', wType: 'axe', wTier: 3, boots: 'shoes' }) },
    'Ватажок бунтівників': { mech: 'shell', look: L({ body: 'chain', bodyMain: '#6a6a78', helm: 'nasal', wType: 'sword', wTier: 3, shield: 'round', cloak: '#2f4a8a' }) },
    'Кочовий беклярибек': { mech: 'charge', look: L({ body: 'lamellar', bodyMain: '#7a5a34', helm: 'cone', wType: 'saber', wTier: 4, skin: '#c99a68', hair: '#111', cloak: '#7a2a20' }) },
    'Хан Кончак': { look: L({ body: 'lamellar', bodyMain: '#8a2a30', helm: 'aventail', wType: 'saber', wTier: 5, skin: '#c99a68', hair: '#111', cloak: '#b02a30' }) },
    'Князь-суперник': { mech: 'shell', look: L({ body: 'royal', helm: 'royal', wType: 'sword', wTier: 5, shield: 'royal', beard: 1 }) },
    'Королевич-зрадник': { mech: 'drain', look: L({ body: 'chain', bodyMain: '#2a2a3a', helm: 'aventail', wType: 'sword', wTier: 5, cloak: '#1c1c28', skin: '#e3b48e', hair: '#d8d8c8' }) },
    'Зрадник-воєвода': { mech: 'quake', look: L({ body: 'lamellar', bodyMain: '#3a3a48', helm: 'nasal', wType: 'axe', wTier: 5, shield: 'kite', cloak: '#4a1a1a' }) },
    'Бунтівний коваль': { mech: 'quake', look: L({ body: 'rags', bodyMain: '#4a3a2e', helm: null, wType: 'mace', wTier: 4, boots: 'iron', hair: '#2a1a10' }) }
  };
  STAGES.forEach(s => { const v = V[s.boss.n]; if (v) Object.assign(s.boss, v); });
})();
(g => { for (const k in g) if (ENEMIES[k] && ENEMIES[k].look) ENEMIES[k].look.gait = g[k]; })({ bandit: 'sneak', tat: 'sneak', rusalka: 'sneak', hunter: 'sneak', varyag: 'heavy', shieldman: 'heavy', leshy: 'heavy', monk: 'heavy', pecheneg: 'stride', polovets: 'stride', berserk: 'stride', rebel: 'stride' });
/* ===== Літописна енциклопедія: довідки відкриваються з прогресом ===== */
const ENCY = [
  { at: 1, t: "Смерди", x: "Смердами звали сільських землеробів Русі. Вони жили громадами й платили князеві данину; одні були вільними, інші залежними. Вчені досі сперечаються про точний їхній статус." },
  { at: 3, t: "Полюддя", x: "Щозими князь із дружиною об'їжджав землі й збирав данину медом, хутром і воском. Саме під час полюддя 945 року деревляни вбили князя Ігоря." },
  { at: 6, t: "Перун", x: "Громовержець і бог княжої дружини. Ідол Перуна стояв на пагорбі біля Києва, поки князь Володимир не звелів скинути його після хрещення." },
  { at: 9, t: "Віче", x: "Народні збори вільних городян. На віче вирішували питання війни, миру й запрошували або проганяли князів, особливо в Новгороді та Києві." },
  { at: 12, t: "Шлях із варяг у греки", x: "Торговий шлях від Балтики дніпровськими порогами до Чорного моря й Константинополя. Кияни брали мито з купців і не раз воювали за контроль над ним." },
  { at: 15, t: "Варяги", x: "Скандинави, що йшли на службу до руських князів або торгували на шляхах. Варязькі дружини часто ставали ядром княжого війська." },
  { at: 18, t: "Деревляни", x: "Східнослов'янське плем'я з Полісся, центр — Іскоростень. Після вбивства Ігоря княгиня Ольга жорстоко помстилася за чоловіка." },
  { at: 22, t: "Княгиня Ольга", x: "Правила Руссю від імені малолітнього Святослава. Близько 957 року відвідала Константинополь і прийняла християнство." },
  { at: 26, t: "Печеніги", x: "Кочовий народ степів. 968 року обложили Київ, а 972-го на порогах убили князя Святослава. Остаточно розбиті Ярославом Мудрим 1036 року під Києвом." },
  { at: 30, t: "Святослав", x: "Князь-воїн, що розгромив Хозарський каганат і ходив на Дунай. Літописець зберіг його слова: «Іду на ви»." },
  { at: 34, t: "Хозари", x: "Каганат у Нижньому Поволжі й Приазов'ї. Хозарська держава збирала данину з частини східних слов'ян, поки Святослав не зруйнував її центри близько 965 року." },
  { at: 38, t: "Хрещення Русі", x: "988 року князь Володимир охрестив Київ у водах Дніпра. Християнство стало державною вірою й зблизило Русь із Візантією." },
  { at: 42, t: "Дружина", x: "Княжа військова свита. Старша дружина — бояри, радники князя; молодша — гриді й отроки, що жили при дворі й ходили з князем у походи." },
  { at: 46, t: "Ярослав Мудрий", x: "Великий князь Київський (1019–1054). За його правління записали «Руську Правду», звели Софійський собор і Золоті ворота." },
  { at: 50, t: "Золоті ворота", x: "Парадний в'їзд до Києва, збудований близько 1037 року. Над брамою стояла церква Благовіщення з позолоченою банею." },
  { at: 54, t: "Софія Київська", x: "Головний собор Русі, закладений у 1030-х роках. Її мозаїки й фрески збереглися вже майже тисячу років." },
  { at: 58, t: "Печерська лавра", x: "Монастир, започаткований 1051 року ченцями Антонієм і Феодосієм у печерах над Дніпром. Тут писали літописи, зокрема «Повість минулих літ»." },
  { at: 62, t: "Половці", x: "Кочовий народ, що з 1060-х років нападав на Русь. Руські князі то воювали з ними, то укладали шлюбні союзи з половецькими ханами." },
  { at: 66, t: "Руська Правда", x: "Збірка законів Київської Русі, що почала складатися за Ярослава Мудрого. Визначала покарання за злочини й захищала життя та майно людини." },
  { at: 70, t: "Володимир Мономах", x: "Князь, що 1113 року став Великим князем Київським. Об'єднував князів проти половців, залишив «Повчання дітям»." },
  { at: 74, t: "Мавки й русалки", x: "У народних уявленнях — духи води й лісу. Русалки, за повір'ями, виходять на берег у Зелені свята й можуть заманити мандрівника." },
  { at: 78, t: "Бояри", x: "Старші дружинники й землевласники, радники князя. З часом бояри набували дедалі більшого впливу і не раз втручалися в престолонаслідування." },
  { at: 82, t: "Любецький з'їзд", x: "1097 року князі зібралися в Любечі й домовилися: «Кожен нехай держить отчину свою». Проте усобиці на Русі це не зупинило." },
  { at: 86, t: "Слово о полку Ігоревім", x: "Поема про невдалий похід новгород-сіверського князя Ігоря на половців 1185 року. Автор закликає князів до єдності." },
  { at: 90, t: "Золотий стіл", x: "Київський княжий стіл вважався найвищим на Русі. Боротьба за нього велася десятиліттями, а той, хто сидів у Києві, звався Великим князем." },
  { at: 95, t: "Змій Горинич", x: "У билинах — триголовий змій, що тримає в страху Київ. Добриня Микитич б'ється з ним на річці Пучай і визволяє полонених." }
];
const rankReq = n => Math.min(RANKS.length - 1, Math.floor((n - 1) / 10));   // чин, потрібний для рівня n

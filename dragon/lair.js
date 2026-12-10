const SYMBOLS = {
  dragon: 'M2 19 5 7l5 5 2-9 2 9 5-5 3 12-10 3z M8 16l2 1m6-1-2 1',
  game: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  look: 'M3 4c7 0 8 4 9 8 1-4 2-8 9-8l-2 7-3 2-1 4-3 3-3-3-1-4-3-2z',
  relics: 'M3 8l4-5h10l4 5-9 13z M3 8h18M7 3l5 18 5-18',
  achievements: 'M7 3h10v7a5 5 0 0 1-10 0z M7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v5m-5 1h10',
  skills: 'm13 2-9 12h7l-1 8 10-12h-7z',
  team: 'M15 20v-3a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v3m18 0v-3a4 4 0 0 0-3-4 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8',
  build: 'M3 21V8l4-2V3h3v3h4V3h3v3l4 2v13z M9 21v-5a3 3 0 0 1 6 0v5',
  music: 'M9 18V5l11-2v13M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0Zm11-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0Z',
  mute: 'M4 4l16 16m-11-7v5m0 0a3 2 0 1 1-6 0 3 2 0 0 1 6 0Zm3-14 8-1v10',
  lock: 'M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4',
  check: 'm4 12 5 5L20 6'
};

const symbol = name => `<svg class="symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${SYMBOLS[name]}"/></svg>`;

const assets = name => `./assets/${name}.webp`;
const artImage = (name, css, size) => `<img src="${assets(name)}" class="${css}" width="${size}" height="${size}" alt="" draggable="false">`;
const sceneImage = (name, portrait = false) => `<div class="scene-image${portrait ? ' encounter-portrait' : ''}">${artImage(name, '', 560)}</div>`;
const stageArt = (stage, small = false) => assets(`stage-${small ? 'thumb-' : ''}${stage}`);
const STAGE_COPY = [
  'Перша іскра вже жевріє. Зігрій яйце, щоб із нього вилупився дракон.',
  'Із першими крилами приходить перший голод. Нагодуй малюка й вирушай на полювання.',
  'Міцніші крила й гостріші пазурі відкривають нові можливості в пригодах.',
  'Час випробувати нові крила й спорядження в сутичках із босами.',
  'Розправ крила й збери ресурси для останньої еволюції.',
  'Могутня форма освоєна. Випробуй нові поєднання спорядження й артефактів.'
];

const GEAR_ART = {
  wing: { bat: 'wing-bat', feather: 'wing-feather', flame: 'wing-flame', crystal: 'wing-crystal' },
  horn: { small: 'horn-small', curved: 'horn-curved', tri: 'horn-tri', crown: 'horn-crown' },
  out: { scarf: 'scarf', cape: 'cape', armor: 'armor', royal: 'royal' }
};

const GEAR_LABEL = { col: 'Облік', wing: 'Крила', horn: 'Роги', out: 'Спорядження' };
const GEAR_ORDER = ['wing', 'out', 'col', 'horn'];
const gearArt = (slot, id) => assets(GEAR_ART[slot][id]);

const ACHIEVEMENTS = [
  { id: 'hatch', name: 'Перша іскра', text: 'Вилупити дракона', target: 1, count: s => s.stage, art: 'egg' },
  { id: 'win', name: 'Перший тріумф', text: 'Пройти один рівень пригоди', target: 1, count: s => s.wins, art: 'relic-ember' },
  { id: 'hunt', name: 'Мисливець', text: 'Здолати трьох супротивників', target: 3, count: s => s.stat.kills, art: 'relic-fang' },
  { id: 'boss', name: 'Гроза потвор', text: 'Здолати першого боса', target: 1, count: s => s.stat.bosses, art: 'relic-heart' },
  { id: 'growth', name: 'Міць у крилах', text: 'Досягти форми молодого дракона', target: 3, count: s => s.stage, art: 'wing-feather' },
  { id: 'wardrobe', name: 'Гардероб дракона', text: 'Придбати три нові елементи образу', target: 3, count: s => Object.keys(s.own).filter(key => s.own[key] && !fresh().own[key]).length, art: 'armor' },
  { id: 'lair', name: 'Власна фортеця', text: 'Звести чотири споруди', target: 4, count: s => Object.values(s.built).filter(Boolean).length, art: 'relic-wing' },
  { id: 'legend', name: 'Народження легенди', text: 'Досягти форми могутнього дракона', target: 5, count: s => s.stage, art: 'skin-purple' }
];

const RELICS = [
  { id: 'ember', name: 'Іскра шкаралупи', gate: 'hatch', stat: 'fire', bonus: .3, label: '+0,3× до множника шкоди жару' },
  { id: 'fang', name: 'Ікло мисливця', gate: 'hunt', stat: 'damage', bonus: .12, label: '+12 п.п. до бонусу шкоди' },
  { id: 'heart', name: 'Серце вогню', gate: 'boss', stat: 'dodge', bonus: .08, label: '+8 п.п. до ухилення' },
  { id: 'wing', name: 'Крило прадавніх', gate: 'growth', stat: 'moves', bonus: 1, label: '+1 хід на початку рівня' }
];

const achieved = a => a.count(S) >= a.target;
const relicGate = r => ACHIEVEMENTS.find(a => a.id === r.gate);
const availableRelic = r => achieved(relicGate(r));
function relicBonus(stat) {
  const relic = RELICS.find(r => r.id === S.relic && r.stat === stat);
  return relic && availableRelic(relic) ? relic.bonus : 0;
}

function equipRelic(id) {
  const relic = RELICS.find(r => r.id === id);
  if (!relic || !availableRelic(relic)) return;
  S.relic = S.relic === id ? null : id;
  save();
  Snd.sfx('swap');
  updateTop();
  renderRelics();
  renderDragon();
  const button = document.querySelector(`[data-relic="${id}"]`);
  button?.focus();
  toast(S.relic ? 'Активовано · ' + relic.name : 'Артефакт знято');
}

function renderRelics() {
  $('#p-relics').innerHTML = `<header class="page-heading"><div><h1>Артефакти</h1><p>Здобувай реліквії за віхи пригоди. Можна активувати один артефакт.</p></div></header>
    <div class="collection-grid">${RELICS.map(r => {
      const open = availableRelic(r);
      const equipped = S.relic === r.id && open;
      return `<article class="item collectible ${equipped ? 'on' : open ? '' : 'locked'}">
        <img src="${assets('relic-' + r.id)}" alt="" loading="lazy" width="300" height="300">
        <div class="collectible-copy">
          <h2>${r.name}</h2><p class="bonus">${r.label}</p>
          ${open ? `<button class="btn ${equipped ? 'ghost' : ''}" data-relic="${r.id}" aria-pressed="${equipped}">${equipped ? 'Зняти артефакт' : 'Активувати'}</button>` : `<p class="lock-note">${symbol('lock')}${relicGate(r).text}</p>`}
        </div>
      </article>`;
    }).join('')}</div>`;
}

function renderAchievements() {
  const completed = ACHIEVEMENTS.filter(achieved).length;
  $('#p-achievements').innerHTML = `<header class="page-heading"><div><h1>Здобутки</h1><p>Відкрито ${completed} з ${ACHIEVEMENTS.length}</p></div></header>
    <div class="achievement-grid">${ACHIEVEMENTS.map(a => {
      const count = Math.min(a.count(S), a.target);
      const done = count === a.target;
      const loot = RELICS.find(r => r.gate === a.id);
      return `<article class="item achievement ${done ? 'owned' : ''}">
        <img src="${assets(a.art)}" alt="" loading="lazy" width="72" height="72">
        <div><h2>${a.name}</h2><p>${a.text}</p>${loot ? `<small>Артефакт · ${loot.name}</small>` : ''}
          <div class="achievement-meter"><progress max="${a.target}" value="${count}" aria-label="${a.text}"></progress><span>${count} / ${a.target}</span></div>
        </div>
        <span class="achievement-state" aria-label="${done ? 'Здобуто' : 'У процесі'}">${symbol(done ? 'check' : 'lock')}</span>
      </article>`;
    }).join('')}</div>`;
}

function openSection(section) {
  const active = $('#subnav [aria-current="page"]');
  const target = document.querySelector(`#subnav [data-go="${section}"]`);
  if (!target) return;
  active?.removeAttribute('aria-current');
  target.setAttribute('aria-current', 'page');
  document.body.dataset.screen = section === 'game' ? 'game' : 'lair';
  if (section !== 'game') document.body.dataset.sub = section;
  if (section === 'look') renderLook();
  if (section === 'dragon') renderDragon();
  if (section === 'relics') renderRelics();
  if (section === 'achievements') renderAchievements();
  updateTop();
  window.scrollTo(0, 0);
  const heading = document.querySelector(section === 'dragon' ? '#overview h1' : section === 'game' ? '#s-game h1' : `#p-${section} h1, #p-${section} h2`);
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function renderLairPortrait() {
  const { stage, look } = S;
  const rank = STAGES[stage];
  $('#scene').innerHTML = `<div class="char-wrap"><img src="${stageArt(stage)}" alt="${stage === 0 ? 'Дракон охороняє яйце в печері' : rank}" fetchpriority="high"></div><div class="emote" id="emote"></div>`;
  $('#hero-stage').textContent = stage === 0 ? 'В очікуванні вилуплення' : 'Форма ' + stage + ' / 5';
  $('#hero-name').textContent = stage === 0 ? 'Яйце дракона' : rank;
  $('#hero-description').textContent = STAGE_COPY[stage];
  $('#hero-action').innerHTML = (stage === 0 ? 'Здобути жар' : 'У пригоду') + ' <span aria-hidden="true">→</span>';
  $('#rank').innerHTML = `${rank}<small></small>`;
  $('#progress-portrait').src = stage === 0 ? assets('egg') : stageArt(stage, true);
  $('#battle-portrait').src = stageArt(stage, true);
  $('#battle-form').textContent = rank;
  $('#gear-shortcuts').innerHTML = GEAR_ORDER.map(slot => `<button class="gear-shortcut" data-wardrobe="${slot}" data-shortcut>
    ${slot === 'col' || (slot === 'out' && look.out === 'none') ?
      skinThumbnail(Math.max(stage, 1), look.col) : `<img src="${gearArt(slot, look[slot])}" alt="" width="64" height="64">`}
    <span>${GEAR_LABEL[slot]}<small>${stage === 0 ? 'Після вилуплення' : optName(slot, slotOpt(slot, look[slot]))}</small></span>
  </button>`).join('');
}

function renderEvolution() {
  return `<div class="section-top"><h2>Шлях еволюції</h2><small>Від яйця до могутнього дракона</small></div>
    <ol class="evolution-track">${STAGES.map((name, i) => `<li class="evolution-step ${i === S.stage ? 'current' : i < S.stage ? 'complete' : 'future'}" ${i === S.stage ? 'aria-current="step"' : ''}>
      <button data-stage="${i}" aria-label="Оглянути форму: ${name}">
        <span class="evo-art"><img src="${stageArt(i, true)}" alt="" width="284" height="180">${i !== S.stage ? symbol(i < S.stage ? 'check' : 'lock') : ''}</span>
        <strong>${name}</strong><small>${i === S.stage ? 'Поточна форма' : i === 0 ? 'Початок' : 'Рівень ' + STAGE_LV[i]}</small>
      </button>
    </li>`).join('')}</ol>`;
}

let wardrobeCategory = 'wing';
let lookPreview = null;

function setWardrobeCategory(category) {
  if (!SLOTS.some(slot => slot.id === category)) return;
  wardrobeCategory = category;
  lookPreview = null;
  if (document.body.dataset.sub !== 'look' || document.body.dataset.screen !== 'lair') {
    openSection('look');
  } else {
    renderLook();
    document.querySelector(`#p-look [data-wardrobe="${category}"]`)?.focus();
  }
}

function previewOutfit(key) {
  const [slot, id] = key.split(':');
  const option = slotOpt(slot, id);
  if (!option) return;
  lookPreview = lookPreview === key ? null : key;
  renderLook();
  document.querySelector(`[data-preview="${key}"]`)?.focus();
}

function skinLayers(stage, color, layerClass) {
  const body = 'model-body-' + stage;
  return artImage(body, layerClass + ' skin-tone', 480) +
    (color === 'rainbow' ? `<span class="${layerClass} model-rainbow" style="--body-art:url('${assets(body)}')"></span>` : '');
}

function skinThumbnail(stage, color) {
  return `<span class="skin-thumb" data-color="${color}">${skinLayers(stage, color, 'skin-thumb-layer')}</span>`;
}

function wardrobeThumbnail(slot, id, stage) {
  if (slot === 'col') return `${skinThumbnail(stage, id)}<span class="swatch" style="--swatch:${PAL[id].sw}"></span>`;
  if (slot === 'out' && id === 'none') return skinThumbnail(stage, S.look.col);
  return `<span class="skin-thumb">${artImage('model-' + slot + '-' + id, 'skin-thumb-layer', 360)}</span>`;
}

function dragonModel(stage, look, label) {
  return `<div class="live-model" data-form="${stage}" data-color="${look.col}" role="img" aria-label="${label}">
    ${artImage('model-wing-' + look.wing, 'model-layer model-wings', 500)}
    ${artImage('model-horn-' + look.horn, 'model-layer model-horns horn-' + look.horn, 360)}
    ${skinLayers(stage, look.col, 'model-layer model-body')}
    ${look.out === 'none' ? '' : artImage('model-out-' + look.out, 'model-layer model-outfit outfit-' + look.out, 360)}
  </div>`;
}

function renderLook() {
  const slot = SLOTS.find(item => item.id === wardrobeCategory);
  const [previewSlot, previewId] = lookPreview ? lookPreview.split(':') : [];
  const look = lookPreview ? { ...S.look, [previewSlot]: previewId } : S.look;
  const form = Math.max(S.stage, 1);
  const previewName = lookPreview ? optName(previewSlot, slotOpt(previewSlot, previewId)) : '';
  $('#p-look').innerHTML = `<header class="page-heading"><div><h1>Образ дракона</h1>
    <p>${S.stage === 0 ? 'Приміряй образи. Спорядження відкриється після вилуплення.' : 'Приміряй крила, обліки, роги й обладунки.'}</p></div></header>
    <div class="wardrobe-layout">
      <aside class="model-panel card">
        <div class="model-image">
          <img src="${stageArt(form)}" alt="" width="720" height="720">
          ${dragonModel(form, look, previewName || 'Поточний образ дракона')}
        </div>
        <div class="model-caption"><small>${lookPreview || S.stage === 0 ? 'Примірка' : 'Поточний образ'}</small><strong>${previewName || STAGES[form]}</strong></div>
      </aside>
      <div class="wardrobe-items">
        <div class="wardrobe-tabs" aria-label="Тип спорядження">${GEAR_ORDER.map(id => `<button class="mini" data-wardrobe="${id}" aria-pressed="${id === wardrobeCategory}">${GEAR_LABEL[id]}</button>`).join('')}</div>
        <div class="wardrobe-grid">${slot.opts.map(o => {
          const key = slot.id + ':' + o.id;
          const has = !!S.own[key];
          const open = S.stage >= o.st;
          const on = open && S.look[slot.id] === o.id;
          return `<article class="item wardrobe-card ${on || lookPreview === key ? 'on' : ''}">
            <button class="preview-choice" data-preview="${key}" aria-pressed="${lookPreview === key}" aria-label="Приміряти: ${optName(slot.id, o)}">
              ${wardrobeThumbnail(slot.id, o.id, form)}
              <span>Приміряти</span>
            </button>
            <div class="wardrobe-copy">
              <h2>${optName(slot.id, o)}</h2>
              ${o.perk && o.cost && Object.keys(o.cost).length ? `<p class="bonus">${o.perk}</p>` : ''}
              ${!open ? `<p class="lock-note">${symbol('lock')}${STAGES[o.st]}</p>` : on ? '<div class="stamp">Споряджено</div>' : has ? `<button class="btn ghost" data-wear="${key}">Спорядити</button>` : `<div class="costs">${costChips(o.cost)}</div><button class="btn" data-buy-look="${key}">Придбати</button>`}
            </div>
          </article>`;
        }).join('')}</div>
      </div>
    </div>`;
  updateAfford();
}

document.addEventListener('click', e => {
  const stage = e.target.closest('[data-stage]');
  if (!stage) return;
  const index = Number(stage.dataset.stage);
  const description = index > S.stage ? `${STAGE_COPY[index]} Рівень дракона для цієї форми: ${STAGE_LV[index]}.` : STAGE_COPY[index];
  modal({
    title: STAGES[index], body: description, img: dmodal(index),
    buttons: [{ label: 'Повернутися до лігва', fn: () => stage.focus() }]
  });
});

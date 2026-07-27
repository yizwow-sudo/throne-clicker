'use strict';

/* ---------- Оригинальные SVG-иконки (геральдические значки, без кадров/арта из сериала) ---------- */

const ICONS = {
  scroll: '<svg viewBox="0 0 48 48"><path d="M10 8h22a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 16h20M14 24h20M14 32h14" stroke="currentColor" stroke-width="2"/></svg>',
  sword: '<svg viewBox="0 0 48 48"><path d="M24 4 L27 30 L21 30 Z" fill="currentColor"/><rect x="16" y="30" width="16" height="4" fill="currentColor"/><rect x="22" y="34" width="4" height="12" fill="currentColor"/></svg>',
  book: '<svg viewBox="0 0 48 48"><path d="M6 10c6-4 14-4 18 0v28c-4-4-12-4-18 0z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M42 10c-6-4-14-4-18 0v28c4-4 12-4 18 0z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  shield: '<svg viewBox="0 0 48 48"><path d="M24 4 L42 10 V24 C42 36 34 42 24 46 C14 42 6 36 6 24 V10 Z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24 14 L24 34 M16 22 L32 22" stroke="currentColor" stroke-width="2"/></svg>',
  lion: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="10" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24 4 L27 12 L24 14 L21 12 Z M44 24 L36 27 L34 24 L36 21 Z M24 44 L21 36 L24 34 L27 36 Z M4 24 L12 21 L14 24 L12 27 Z" fill="currentColor"/></svg>',
  wolf: '<svg viewBox="0 0 48 48"><path d="M8 40 L16 14 L24 24 L32 14 L40 40 L24 30 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="26" r="1.6" fill="currentColor"/><circle cx="28" cy="26" r="1.6" fill="currentColor"/></svg>',
  cloak: '<svg viewBox="0 0 48 48"><path d="M24 6 C14 6 8 14 8 24 L8 42 L24 34 L40 42 L40 24 C40 14 34 6 24 6 Z" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="24" cy="18" r="4" fill="currentColor"/></svg>',
  dragon: '<svg viewBox="0 0 48 48"><path d="M6 30 C10 20 18 10 26 8 C24 12 24 15 26 17 C32 14 40 16 42 24 C36 22 32 24 30 28 C34 30 36 34 34 40 C30 34 24 32 18 34 C20 30 20 27 16 26 C12 28 8 30 6 30 Z" fill="currentColor"/></svg>',
  crown: '<svg viewBox="0 0 48 48"><path d="M6 36 L10 16 L18 26 L24 12 L30 26 L38 16 L42 36 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><rect x="6" y="36" width="36" height="4" fill="currentColor"/></svg>',
  direwolf: '<svg viewBox="0 0 48 48"><path d="M24 6 L14 16 L10 12 L12 24 L8 34 L18 30 L24 40 L30 30 L40 34 L36 24 L38 12 L34 16 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="19" cy="22" r="1.6" fill="currentColor"/><circle cx="29" cy="22" r="1.6" fill="currentColor"/></svg>',
  lionRampant: '<svg viewBox="0 0 48 48"><path d="M18 40 C14 34 14 26 18 22 C14 20 12 14 16 8 C18 12 20 14 22 14 C24 10 28 10 30 14 C34 12 38 16 36 22 C40 24 40 30 36 32 C38 36 36 40 32 40 C30 36 28 34 26 34 L26 40 Z" fill="currentColor"/></svg>',
  dragon3: '<svg viewBox="0 0 48 48"><path d="M8 34 C10 24 16 16 20 14 C19 18 20 21 22 22 C22 16 26 10 30 10 C28 14 28 17 30 19 C32 14 38 12 40 16 C36 17 34 20 34 24 C38 24 40 28 38 32 C35 29 31 28 28 30 C29 33 28 36 25 38 C25 34 23 32 20 32 C19 35 16 37 12 36 C15 34 16 31 14 28 C11 29 9 31 8 34 Z" fill="currentColor"/></svg>',
  stag: '<svg viewBox="0 0 48 48"><path d="M24 44 L24 26" stroke="currentColor" stroke-width="2.5"/><path d="M24 26 C20 26 18 20 20 16 C16 16 14 10 16 6 C18 10 20 12 22 12 C22 8 24 4 24 4 C24 4 26 8 26 12 C28 12 30 10 32 6 C34 10 32 16 28 16 C30 20 28 26 24 26 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><rect x="14" y="40" width="20" height="4" fill="currentColor"/></svg>',
  rose: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="6" fill="currentColor"/><path d="M24 24 C24 14 16 12 12 18 C16 20 20 22 24 24 M24 24 C34 24 36 16 30 12 C28 16 26 20 24 24 M24 24 C24 34 32 36 36 30 C32 28 28 26 24 24 M24 24 C14 24 12 32 18 36 C20 32 22 28 24 24" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  kraken: '<svg viewBox="0 0 48 48"><circle cx="24" cy="18" r="10" fill="currentColor"/><path d="M16 26 C12 30 10 36 12 42 M20 28 C18 33 18 38 20 44 M24 28 L24 44 M28 28 C30 33 30 38 28 44 M32 26 C36 30 38 36 36 42" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  sunspear: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 8 L40 40 M36 40 L40 40 L40 36" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* ---------- Данные генераторов ---------- */

const GENERATORS = [
  { id: 'messenger',  name: 'Гонец',                         desc: 'Разносит вести и мелкие подати ко двору.',            baseCost: 15,        baseProd: 0.1,  owned: 0, icon: ICONS.scroll, house: null },
  { id: 'squire',     name: 'Оруженосец',                     desc: 'Помогает рыцарям и следит за порядком в казне.',       baseCost: 100,       baseProd: 1,    owned: 0, icon: ICONS.sword,  house: null },
  { id: 'maester',    name: 'Мейстер',                        desc: 'Ведёт хроники дома и даёт мудрые советы лордам.',      baseCost: 1100,      baseProd: 8,    owned: 0, icon: ICONS.book,   house: null },
  { id: 'kingsguard', name: 'Рыцарь Королевской гвардии',     desc: 'Охраняет трон и собирает дань с окрестных земель.',    baseCost: 12000,     baseProd: 47,   owned: 0, icon: ICONS.shield, house: null },
  { id: 'tyrion',     name: 'Тирион Ланнистер',               desc: 'Хитрый советник — золото Утёса Кастерли на вашей стороне.', baseCost: 130000,    baseProd: 260,  owned: 0, icon: ICONS.lion,   house: 'lannister' },
  { id: 'arya',       name: 'Арья Старк',                     desc: 'Тайные операции по всем Семи Королевствам.',           baseCost: 1400000,   baseProd: 1400, owned: 0, icon: ICONS.wolf,   house: 'stark' },
  { id: 'jon',        name: 'Джон Сноу',                      desc: 'Ночной Дозор присягает на верность и защищает Север.', baseCost: 20000000,  baseProd: 7800, owned: 0, icon: ICONS.cloak,  house: 'nightswatch' },
  { id: 'daenerys',   name: 'Дейенерис Таргариен',            desc: 'Драконье пламя куёт вашу власть над миром.',           baseCost: 330000000, baseProd: 44000, owned: 0, icon: ICONS.dragon, house: 'targaryen' }
];

const ELITE_GENERATOR_IDS = ['tyrion', 'arya', 'jon', 'daenerys'];

/* ---------- Данные указов (апгрейдов) ---------- */

const UPGRADES = [
  { id: 'sharp-swords',  name: 'Наточенные мечи',   desc: 'Удваивает силу клика по трону.',            cost: 500,        type: 'click',     target: null,       mult: 2, purchased: false, icon: ICONS.sword },
  { id: 'ravens',        name: 'Вороны-вестники',   desc: 'Удваивает доход от Мейстеров.',              cost: 11000,      type: 'generator', target: 'maester',  mult: 2, purchased: false, icon: ICONS.book },
  { id: 'valyrian-steel',name: 'Валирийская сталь', desc: 'Удваивает доход от Арьи Старк.',             cost: 14000000,   type: 'generator', target: 'arya',     mult: 2, purchased: false, icon: ICONS.wolf },
  { id: 'dragon-blood',  name: 'Кровь дракона',     desc: 'Удваивает доход от Дейенерис Таргариен.',    cost: 1650000000, type: 'generator', target: 'daenerys', mult: 2, purchased: false, icon: ICONS.dragon }
];

/* ---------- Данные Великих Домов ---------- */

const HOUSES = [
  { id: 'stark',     name: 'Старк',     tagline: '«Зима близко»',                     desc: 'Наём приближённых дешевле на 10%.',                                            bonusType: 'hireCost',        bonusValue: 0.10, icon: ICONS.direwolf,   recruited: false },
  { id: 'lannister', name: 'Ланнистер', tagline: '«Всегда платят долги»',             desc: 'Доход от приближённых +20%.',                                                  bonusType: 'income',          bonusValue: 0.20, icon: ICONS.lionRampant,recruited: false },
  { id: 'targaryen', name: 'Таргариен', tagline: '«Кровь дракона»',                   desc: 'Сила клика +20%.',                                                             bonusType: 'click',           bonusValue: 0.20, icon: ICONS.dragon3,   recruited: false },
  { id: 'baratheon', name: 'Баратеон',  tagline: '«Наш — этот шторм»',                desc: 'Указы дешевле на 15%.',                                                        bonusType: 'upgradeCost',     bonusValue: 0.15, icon: ICONS.stag,      recruited: false },
  { id: 'tyrell',    name: 'Тирелл',    tagline: '«Расти сильным»',                   desc: 'Вся получаемая Власть (клик и доход) +15%.',                                   bonusType: 'global',          bonusValue: 0.15, icon: ICONS.rose,      recruited: false },
  { id: 'greyjoy',   name: 'Грейджой',  tagline: '«Мы не сеем»',                      desc: 'Порог следующего Пробуждения ниже на 15%.',                                    bonusType: 'awakenThreshold', bonusValue: 0.15, icon: ICONS.kraken,    recruited: false },
  { id: 'martell',   name: 'Мартелл',   tagline: '«Не согнёмся, не сломаемся»',       desc: 'Доход от элитных приближённых (Тирион, Арья, Джон, Дейенерис) +25%.',          bonusType: 'eliteIncome',     bonusValue: 0.25, icon: ICONS.sunspear,  recruited: false }
];

/* ---------- Состояние игры ---------- */

const state = {
  currency: 0,
  totalEarned: 0,
  awakenings: 0
};

const SAVE_KEY = 'throneClickerSave';

/* ---------- Форматирование чисел ---------- */

function formatNumber(n) {
  if (n < 1000) {
    return n < 10 ? n.toFixed(1).replace(/\.0$/, '') : Math.floor(n).toString();
  }
  const units = [
    { value: 1e12, suffix: 'трлн' },
    { value: 1e9, suffix: 'млрд' },
    { value: 1e6, suffix: 'млн' },
    { value: 1e3, suffix: 'тыс.' }
  ];
  for (const u of units) {
    if (n >= u.value) return (n / u.value).toFixed(2) + ' ' + u.suffix;
  }
  return Math.floor(n).toString();
}

/* ---------- Бонусы Домов ---------- */

function houseMultiplier(bonusType) {
  const h = HOUSES.find(h => h.bonusType === bonusType);
  return (h && h.recruited) ? 1 + h.bonusValue : 1;
}

function houseDiscount(bonusType) {
  const h = HOUSES.find(h => h.bonusType === bonusType);
  return (h && h.recruited) ? 1 - h.bonusValue : 1;
}

function awakenThreshold() {
  return Math.ceil(50000 * Math.pow(5, state.awakenings) * houseDiscount('awakenThreshold'));
}

/* ---------- Игровая логика ---------- */

function generatorCost(gen) {
  return Math.ceil(gen.baseCost * Math.pow(1.15, gen.owned) * houseDiscount('hireCost'));
}

function upgradeCost(upg) {
  return Math.ceil(upg.cost * houseDiscount('upgradeCost'));
}

function getGeneratorMultiplier(genId) {
  let m = 1;
  for (const u of UPGRADES) {
    if (u.purchased && u.type === 'generator' && u.target === genId) m *= u.mult;
  }
  m *= houseMultiplier('income');
  m *= houseMultiplier('global');
  if (ELITE_GENERATOR_IDS.includes(genId)) m *= houseMultiplier('eliteIncome');
  return m;
}

function getClickPower() {
  let p = 1;
  for (const u of UPGRADES) {
    if (u.purchased && u.type === 'click') p *= u.mult;
  }
  p *= houseMultiplier('click');
  p *= houseMultiplier('global');
  return p;
}

function getTotalRate() {
  return GENERATORS.reduce((sum, g) => sum + g.owned * g.baseProd * getGeneratorMultiplier(g.id), 0);
}

function buyGenerator(gen) {
  const cost = generatorCost(gen);
  if (state.currency < cost) return;
  state.currency -= cost;
  gen.owned += 1;
  renderAll();
  save();
}

function buyUpgrade(upg) {
  const cost = upgradeCost(upg);
  if (upg.purchased || state.currency < cost) return;
  state.currency -= cost;
  upg.purchased = true;
  renderAll();
  save();
}

/* ---------- Рендеринг ---------- */

const currencyValueEl = document.getElementById('currency-value');
const rateValueEl = document.getElementById('rate-value');
const clickPowerValueEl = document.getElementById('click-power-value');
const generatorsListEl = document.getElementById('generators-list');
const upgradesListEl = document.getElementById('upgrades-list');
const housesListEl = document.getElementById('houses-list');
const awakenBoxEl = document.getElementById('awaken-box');
const housesCountValueEl = document.getElementById('houses-count-value');
const awakeningsValueEl = document.getElementById('awakenings-value');

function renderTopStats() {
  currencyValueEl.textContent = formatNumber(state.currency);
  rateValueEl.textContent = formatNumber(getTotalRate());
  clickPowerValueEl.textContent = formatNumber(getClickPower());
  const recruitedCount = HOUSES.filter(h => h.recruited).length;
  housesCountValueEl.textContent = recruitedCount + '/' + HOUSES.length;
  awakeningsValueEl.textContent = state.awakenings;
}

function renderGenerators() {
  generatorsListEl.innerHTML = GENERATORS.map(gen => {
    const cost = generatorCost(gen);
    const affordable = state.currency >= cost;
    const rate = gen.baseProd * getGeneratorMultiplier(gen.id);
    return `
      <div class="card${affordable ? '' : ' disabled'}" data-house="${gen.house || ''}">
        <div class="card-icon">${gen.icon}</div>
        <div class="card-body">
          <div class="card-title">
            <span>${gen.name}</span>
            <span class="owned">×${gen.owned}</span>
          </div>
          <p class="card-desc">${gen.desc}</p>
          <div class="card-footer">
            <span class="card-rate">+${formatNumber(rate)} Власти/сек за штуку</span>
            <button class="buy-btn" data-buy-generator="${gen.id}" ${affordable ? '' : 'disabled'}>
              Нанять за ${formatNumber(cost)}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderUpgrades() {
  upgradesListEl.innerHTML = UPGRADES.map(upg => {
    const cost = upgradeCost(upg);
    const affordable = state.currency >= cost;
    return `
      <div class="card${upg.purchased || affordable ? '' : ' disabled'}">
        <div class="card-icon">${upg.icon}</div>
        <div class="card-body">
          <div class="card-title">
            <span>${upg.name}</span>
          </div>
          <p class="card-desc">${upg.desc}</p>
          <div class="card-footer">
            <span class="card-rate"></span>
            <button class="buy-btn${upg.purchased ? ' purchased' : ''}" data-buy-upgrade="${upg.id}" ${upg.purchased || !affordable ? 'disabled' : ''}>
              ${upg.purchased ? 'Издан' : 'Издать за ' + formatNumber(cost)}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderHouses() {
  housesListEl.innerHTML = HOUSES.map(h => `
    <div class="card house-card${h.recruited ? ' recruited' : ' locked'}" data-house="${h.id}">
      <div class="card-icon">${h.icon}</div>
      <div class="card-body">
        <div class="card-title">
          <span>Дом ${h.name}</span>
          <span class="owned">${h.recruited ? '✓ В союзе' : '—'}</span>
        </div>
        <p class="card-desc"><em>${h.tagline}</em> — ${h.desc}</p>
      </div>
    </div>`).join('');

  const remaining = HOUSES.filter(h => !h.recruited);
  const recruitedCount = HOUSES.length - remaining.length;

  if (remaining.length === 0) {
    awakenBoxEl.innerHTML = `<p class="awaken-complete">Все Великие Дома объединены под вашей властью. Семь Королевств признают только вас.</p>`;
    return;
  }

  const threshold = awakenThreshold();
  const pct = Math.min(100, (state.totalEarned / threshold) * 100).toFixed(1);
  const canAwaken = state.totalEarned >= threshold;

  awakenBoxEl.innerHTML = `
    <p class="awaken-label">Пробуждений: ${state.awakenings} · Домов в союзе: ${recruitedCount}/${HOUSES.length}</p>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    <p class="awaken-progress">${formatNumber(state.totalEarned)} / ${formatNumber(threshold)} Власти за всё время</p>
    <button id="awaken-btn" class="seal-btn" ${canAwaken ? '' : 'disabled'}>Пробудиться и призвать новый Дом</button>
  `;

  const btn = document.getElementById('awaken-btn');
  if (btn) btn.addEventListener('click', awaken);
}

function renderAll() {
  renderTopStats();
  renderGenerators();
  renderUpgrades();
  renderHouses();
}

/* ---------- Всплывающие числа и молнии при клике ---------- */

const floatersEl = document.getElementById('floaters');

const LIGHTNING_SVG = '<svg viewBox="0 0 40 90" xmlns="http://www.w3.org/2000/svg"><path d="M22 0 L4 50 L17 50 L12 90 L37 36 L21 36 Z" fill="currentColor"/></svg>';

function spawnFloater(amount, x, y) {
  const el = document.createElement('span');
  el.className = 'floater';
  el.textContent = '+' + formatNumber(amount);
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  floatersEl.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function spawnLightning() {
  const bolt = document.createElement('div');
  bolt.className = 'lightning-bolt';
  bolt.style.left = (15 + Math.random() * 70) + '%';
  bolt.style.setProperty('--rot', (Math.random() * 18 - 9) + 'deg');
  bolt.innerHTML = LIGHTNING_SVG;
  floatersEl.appendChild(bolt);
  setTimeout(() => bolt.remove(), 400);
}

/* ---------- Оверлей выбора Дома ---------- */

const houseOverlayEl = document.getElementById('house-overlay');
const overlayTitleEl = document.getElementById('overlay-title');
const overlaySubtitleEl = document.getElementById('overlay-subtitle');
const overlayHousesListEl = document.getElementById('overlay-houses-list');

function showHouseOverlay(list, isInitial) {
  overlayTitleEl.textContent = isInitial ? 'Выберите свой первый Дом' : 'Призовите новый Дом в союз';
  overlaySubtitleEl.textContent = isInitial
    ? 'Бонус выбранного Дома будет действовать всю игру.'
    : 'Прежний забег окончен — но бонусы всех выбранных Домов остаются с вами навсегда.';
  overlayHousesListEl.innerHTML = list.map(h => `
    <button class="house-pick-card" data-house="${h.id}" data-house-pick="${h.id}">
      <div class="card-icon">${h.icon}</div>
      <div class="pick-name">Дом ${h.name}</div>
      <div class="pick-tagline">${h.tagline}</div>
      <div class="pick-desc">${h.desc}</div>
    </button>`).join('');
  houseOverlayEl.classList.remove('hidden');
}

function hideHouseOverlay() {
  houseOverlayEl.classList.add('hidden');
}

overlayHousesListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-house-pick]');
  if (!btn) return;
  const house = HOUSES.find(h => h.id === btn.dataset.housePick);
  if (!house || house.recruited) return;
  house.recruited = true;
  hideHouseOverlay();
  renderAll();
  save();
});

/* ---------- Пробуждение ---------- */

function awaken() {
  if (state.totalEarned < awakenThreshold()) return;
  const remaining = HOUSES.filter(h => !h.recruited);
  if (remaining.length === 0) return;
  state.currency = 0;
  GENERATORS.forEach(g => { g.owned = 0; });
  UPGRADES.forEach(u => { u.purchased = false; });
  state.awakenings += 1;
  save();
  renderAll();
  showHouseOverlay(remaining, false);
}

/* ---------- Обработчики событий ---------- */

const throneBtn = document.getElementById('throne-btn');

throneBtn.addEventListener('click', (e) => {
  const gain = getClickPower();
  state.currency += gain;
  state.totalEarned += gain;
  const rect = throneBtn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  spawnFloater(gain, x, y);
  spawnLightning();
  renderTopStats();
});

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

generatorsListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-buy-generator]');
  if (!btn) return;
  const gen = GENERATORS.find(g => g.id === btn.dataset.buyGenerator);
  if (gen) buyGenerator(gen);
});

upgradesListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-buy-upgrade]');
  if (!btn) return;
  const upg = UPGRADES.find(u => u.id === btn.dataset.buyUpgrade);
  if (upg) buyUpgrade(upg);
});

document.getElementById('reset-btn').addEventListener('click', () => {
  if (!confirm('Точно сбросить весь прогресс, включая все Дома и Пробуждения? Это действие необратимо.')) return;
  localStorage.removeItem(SAVE_KEY);
  state.currency = 0;
  state.totalEarned = 0;
  state.awakenings = 0;
  GENERATORS.forEach(g => { g.owned = 0; });
  UPGRADES.forEach(u => { u.purchased = false; });
  HOUSES.forEach(h => { h.recruited = false; });
  renderAll();
  showHouseOverlay(HOUSES.slice(), true);
});

/* ---------- Сохранение и загрузка ---------- */

function save() {
  const payload = {
    currency: state.currency,
    totalEarned: state.totalEarned,
    awakenings: state.awakenings,
    generators: GENERATORS.map(g => ({ id: g.id, owned: g.owned })),
    upgrades: UPGRADES.map(u => ({ id: u.id, purchased: u.purchased })),
    houses: HOUSES.map(h => ({ id: h.id, recruited: h.recruited }))
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
}

function load() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    state.currency = data.currency || 0;
    state.totalEarned = data.totalEarned || 0;
    state.awakenings = data.awakenings || 0;
    (data.generators || []).forEach(saved => {
      const gen = GENERATORS.find(g => g.id === saved.id);
      if (gen) gen.owned = saved.owned || 0;
    });
    (data.upgrades || []).forEach(saved => {
      const upg = UPGRADES.find(u => u.id === saved.id);
      if (upg) upg.purchased = !!saved.purchased;
    });
    (data.houses || []).forEach(saved => {
      const house = HOUSES.find(h => h.id === saved.id);
      if (house) house.recruited = !!saved.recruited;
    });
  } catch (err) {
    console.warn('Не удалось загрузить сохранение:', err);
  }
}

window.addEventListener('beforeunload', save);
setInterval(save, 5000);

/* ---------- Игровой цикл ---------- */

let lastTick = performance.now();

function tick(now) {
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  const rate = getTotalRate();
  if (rate > 0) {
    const gained = rate * dt;
    state.currency += gained;
    state.totalEarned += gained;
    renderTopStats();
  }
  requestAnimationFrame(tick);
}

/* ---------- Инициализация ---------- */

load();
renderAll();
if (!HOUSES.some(h => h.recruited)) {
  showHouseOverlay(HOUSES.slice(), true);
}
requestAnimationFrame(tick);

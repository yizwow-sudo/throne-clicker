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
  crown: '<svg viewBox="0 0 48 48"><path d="M6 36 L10 16 L18 26 L24 12 L30 26 L38 16 L42 36 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><rect x="6" y="36" width="36" height="4" fill="currentColor"/></svg>'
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

/* ---------- Данные указов (апгрейдов) ---------- */

const UPGRADES = [
  { id: 'sharp-swords',  name: 'Наточенные мечи',   desc: 'Удваивает силу клика по трону.',            cost: 500,        type: 'click',     target: null,       mult: 2, purchased: false, icon: ICONS.sword },
  { id: 'ravens',        name: 'Вороны-вестники',   desc: 'Удваивает доход от Мейстеров.',              cost: 11000,      type: 'generator', target: 'maester',  mult: 2, purchased: false, icon: ICONS.book },
  { id: 'valyrian-steel',name: 'Валирийская сталь', desc: 'Удваивает доход от Арьи Старк.',             cost: 14000000,   type: 'generator', target: 'arya',     mult: 2, purchased: false, icon: ICONS.wolf },
  { id: 'dragon-blood',  name: 'Кровь дракона',     desc: 'Удваивает доход от Дейенерис Таргариен.',    cost: 1650000000, type: 'generator', target: 'daenerys', mult: 2, purchased: false, icon: ICONS.dragon }
];

/* ---------- Состояние игры ---------- */

const state = {
  currency: 0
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

/* ---------- Игровая логика ---------- */

function generatorCost(gen) {
  return Math.ceil(gen.baseCost * Math.pow(1.15, gen.owned));
}

function getGeneratorMultiplier(genId) {
  let m = 1;
  for (const u of UPGRADES) {
    if (u.purchased && u.type === 'generator' && u.target === genId) m *= u.mult;
  }
  return m;
}

function getClickPower() {
  let p = 1;
  for (const u of UPGRADES) {
    if (u.purchased && u.type === 'click') p *= u.mult;
  }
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
  if (upg.purchased || state.currency < upg.cost) return;
  state.currency -= upg.cost;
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

function renderTopStats() {
  currencyValueEl.textContent = formatNumber(state.currency);
  rateValueEl.textContent = formatNumber(getTotalRate());
  clickPowerValueEl.textContent = formatNumber(getClickPower());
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
    const affordable = state.currency >= upg.cost;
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
              ${upg.purchased ? 'Издан' : 'Издать за ' + formatNumber(upg.cost)}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderAll() {
  renderTopStats();
  renderGenerators();
  renderUpgrades();
}

/* ---------- Всплывающие числа при клике ---------- */

const floatersEl = document.getElementById('floaters');

function spawnFloater(amount, x, y) {
  const el = document.createElement('span');
  el.className = 'floater';
  el.textContent = '+' + formatNumber(amount);
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  floatersEl.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

/* ---------- Обработчики событий ---------- */

const throneBtn = document.getElementById('throne-btn');

throneBtn.addEventListener('click', (e) => {
  const gain = getClickPower();
  state.currency += gain;
  const rect = throneBtn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  spawnFloater(gain, x, y);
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
  if (!confirm('Точно сбросить весь прогресс? Это действие необратимо.')) return;
  localStorage.removeItem(SAVE_KEY);
  state.currency = 0;
  GENERATORS.forEach(g => { g.owned = 0; });
  UPGRADES.forEach(u => { u.purchased = false; });
  renderAll();
});

/* ---------- Сохранение и загрузка ---------- */

function save() {
  const payload = {
    currency: state.currency,
    generators: GENERATORS.map(g => ({ id: g.id, owned: g.owned })),
    upgrades: UPGRADES.map(u => ({ id: u.id, purchased: u.purchased }))
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
}

function load() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    state.currency = data.currency || 0;
    (data.generators || []).forEach(saved => {
      const gen = GENERATORS.find(g => g.id === saved.id);
      if (gen) gen.owned = saved.owned || 0;
    });
    (data.upgrades || []).forEach(saved => {
      const upg = UPGRADES.find(u => u.id === saved.id);
      if (upg) upg.purchased = !!saved.purchased;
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
    state.currency += rate * dt;
    renderTopStats();
  }
  requestAnimationFrame(tick);
}

/* ---------- Инициализация ---------- */

load();
renderAll();
requestAnimationFrame(tick);

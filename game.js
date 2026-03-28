// ============================================================
//  CONFIG
// ============================================================
const CFG = {
  gridSize: 16,
  dayDuration: 180,      // seconds
  enemyInterval: 90,     // seconds between enemy waves
  encounterInterval: 90, // seconds between potential cryptid encounters
  encounterChance: 0.30, // probability an encounter actually happens
  wildDuration: 50,      // seconds the wild cryptid stays
  maxCryptids: 6,
  playerAtk: 12,

  crops: {
    // Seeds — some attract specific cryptids
    wheat:      { name:'Wheat',        emoji:'🌾', growTime:30,  seedCost:5,  sellPrice:10,  feedXp:10, shopAvail:true  },
    sunflower:  { name:'Sunflower',    emoji:'🌻', growTime:50,  seedCost:15, sellPrice:32,  feedXp:35, shopAvail:true  },
    corn:       { name:'Corn',         emoji:'🌽', growTime:60,  seedCost:10, sellPrice:22,  feedXp:25, shopAvail:true,  attractsCryptid:'jackalope'  },
    moonshroom: { name:'Moonshroom',   emoji:'🍄', growTime:80,  seedCost:18, sellPrice:40,  feedXp:45, shopAvail:true,  attractsCryptid:'willowisp'  },
    pumpkin:    { name:'Pumpkin',      emoji:'🎃', growTime:90,  seedCost:20, sellPrice:48,  feedXp:50, shopAvail:true  },
    mysticRoot: { name:'Mystic Root',  emoji:'🌸', growTime:120, seedCost:25, sellPrice:55,  feedXp:60, shopAvail:true,  attractsCryptid:'mothman'    },
    // -- Harvest-drop only (rare) --
    glowberry:  { name:'Glowberry',    emoji:'🫐', growTime:100, seedCost:0,  sellPrice:75,  feedXp:85,  shopAvail:false, rare:true },
    voidbloom:  { name:'Voidbloom',    emoji:'🌑', growTime:160, seedCost:0,  sellPrice:130, feedXp:140, shopAvail:false, rare:true },
    frostpetal: { name:'Frostpetal',   emoji:'❄️', growTime:220, seedCost:0,  sellPrice:220, feedXp:240, shopAvail:false, rare:true, attractsCryptid:'thunderbird' },
  },

  cryptidTypes: {
    bigfoot:     { name:'Bigfoot',             emoji:'🦶', hp:80,  atk:15, tameItem:'berries',      role:'Harvester',  roleKey:'harvester',  tameSteps:2, desc:'Auto-harvests all ready crops every few seconds.' },
    mothman:     { name:'Mothman',             emoji:'🦋', hp:50,  atk:8,  tameItem:'oldLamp',      role:'Scout',      roleKey:'scout',      tameSteps:2, desc:'Reveals enemy countdown and boosts detection.' },
    willowisp:   { name:"Will-o'-Wisp",       emoji:'💫', hp:30,  atk:5,  tameItem:'nightFlower',  role:'Grower',     roleKey:'grower',     tameSteps:2, desc:'Speeds up all crop growth by 50%.' },
    chupacabra:  { name:'Chupacabra',          emoji:'🐺', hp:70,  atk:20, tameItem:'rawMeat',      role:'Defender',   roleKey:'defender',   tameSteps:3, desc:'Fierce fighter against farm invaders.' },
    jerseyDevil: { name:'Jersey Devil',        emoji:'😈', hp:90,  atk:25, tameItem:'cursedSeed',   role:'Defender',   roleKey:'defender',   tameSteps:3, desc:'Powerful demon defender from the Pines.' },
    wendigo:     { name:'Wendigo',             emoji:'🌲', hp:100, atk:30, tameItem:'frozenBone',   role:'Defender',   roleKey:'defender',   tameSteps:4, desc:'Ancient terror. The ultimate guardian.' },
    jackalope:   { name:'Jackalope',           emoji:'🐇', hp:40,  atk:6,  tameItem:'carrot',       role:'Planter',    roleKey:'planter',    tameSteps:2, desc:'Hops around planting your selected seed in empty plots.' },
    skinwalker:  { name:'Skin-walker',         emoji:'🦊', hp:60,  atk:14, tameItem:'shadowMoss',   role:'Spy',        roleKey:'spy',        tameSteps:3, desc:'Reveals what enemies will do before you choose to fight.' },
    thunderbird: { name:'Thunderbird',         emoji:'⚡', hp:75,  atk:22, tameItem:'stormFeather', role:'Storm-caller',roleKey:'stormcaller',tameSteps:3, desc:'Passively shifts weather toward Rain, keeping enemies at bay.' },
    nightcrawler:{ name:'Fresno Nightcrawler', emoji:'🕷', hp:35,  atk:4,  tameItem:'nightDew',     role:'Tender',     roleKey:'tender',     tameSteps:2, desc:'Gently tends freshly planted crops, preventing early wilt.' },
  },

  items: {
    // Seeds
    wheat:        { name:'Wheat Seeds',        emoji:'🌾', cost:5,   category:'seed', cropKey:'wheat' },
    sunflower:    { name:'Sunflower Seeds',    emoji:'🌻', cost:15,  category:'seed', cropKey:'sunflower' },
    corn:         { name:'Corn Seeds',         emoji:'🌽', cost:10,  category:'seed', cropKey:'corn' },
    moonshroom:   { name:'Moonshroom Spores',  emoji:'🍄', cost:18,  category:'seed', cropKey:'moonshroom' },
    pumpkin:      { name:'Pumpkin Seeds',      emoji:'🎃', cost:20,  category:'seed', cropKey:'pumpkin' },
    mysticRoot:   { name:'Mystic Root Seeds',  emoji:'🌸', cost:25,  category:'seed', cropKey:'mysticRoot' },
    // Taming items (raised prices — last-ditch if you can't get a drop)
    berries:      { name:'Wild Berries',       emoji:'🫐', cost:65,  category:'tame', desc:'Lures Bigfoot — can drop from encounters' },
    oldLamp:      { name:'Old Lamp',           emoji:'🪔', cost:95,  category:'tame', desc:'Attracts Mothman — can drop from encounters' },
    nightFlower:  { name:'Night Flower',       emoji:'🌕', cost:75,  category:'tame', desc:'Calls Will-o\'-Wisp — can drop from encounters' },
    rawMeat:      { name:'Raw Meat',           emoji:'🥩', cost:85,  category:'tame', desc:'Tames Chupacabra — can drop from encounters' },
    cursedSeed:   { name:'Cursed Seed',        emoji:'🖤', cost:140, category:'tame', desc:'Binds Jersey Devil — can drop from encounters' },
    frozenBone:   { name:'Frozen Bone',        emoji:'🦴', cost:170, category:'tame', desc:'Subjugates Wendigo — can drop from encounters' },
    carrot:       { name:'Carrot',             emoji:'🥕', cost:30,  category:'tame', desc:'Tempts the Jackalope — can drop from encounters' },
    shadowMoss:   { name:'Shadow Moss',        emoji:'🌿', cost:110, category:'tame', desc:'Intrigues the Skin-walker — can drop from encounters' },
    stormFeather: { name:'Storm Feather',      emoji:'🪶', cost:130, category:'tame', desc:'Calls to the Thunderbird — can drop from encounters' },
    nightDew:     { name:'Night Dew',          emoji:'💧', cost:50,  category:'tame', desc:'Soothes the Fresno Nightcrawler — can drop from encounters' },
    // Utilities
    remedy:       { name:'Growth Remedy',      emoji:'🧪', cost:15,  category:'util', desc:'Revives 4 wilted crops' },
    cryptidTreat: { name:'Cryptid Treat',      emoji:'🍖', cost:20,  category:'util', desc:'Restores one cryptid to full HP' },
    wateringCan:  { name:'Watering Can',       emoji:'🪣', cost:12,  category:'util', desc:'Tends a freshly seeded plot +20% growth, prevents early wilt' },
    herbBundle:   { name:'Herb Bundle',        emoji:'🌿', cost:0,   category:'util', desc:'Found while foraging — give to a cryptid for a big XP boost' },
    fertilizer:   { name:'Fertilizer',        emoji:'💚', cost:18,  category:'util', desc:'Boosts seeded/growing plot +25% growth and prevents early wilt' },
    reclaimLand:  { name:'Reclaim Land',       emoji:'🛠️', cost:300, category:'util', desc:'Repairs one destroyed farm plot so you can plant again' },
  },

  enemies: {
    cropRaider:  { name:'Crop Raider',  emoji:'🗡️', hp:25, atk:8,  reward:15,  bad:'Wilts 2 random crops.' },
    shadowBeast: { name:'Shadow Beast', emoji:'🌑', hp:45, atk:18, reward:28,  bad:'Drains 1 cryptid\'s HP by half.' },
    plagueRat:   { name:'Plague Rat',   emoji:'🐀', hp:18, atk:4,  reward:10,  bad:'Wilts all seeded/growing crops.' },
    stormDemon:  { name:'Storm Demon',  emoji:'⚡', hp:70, atk:30, reward:50,  bad:'Destroys 4 crops & steals 20 gold.' },
    nightstalker:{ name:'Night Stalker',emoji:'🌙', hp:55, atk:22, reward:35,  bad:'Steals 15 gold and wilts 3 crops.' },
  },
};

// Seed drop probability table (key = cropKey planted)
const SEED_DROPS = {
  wheat:      { same:0.40, rare:[{key:'glowberry', chance:0.04}] },
  sunflower:  { same:0.38, rare:[{key:'glowberry', chance:0.05}] },
  corn:       { same:0.35, rare:[{key:'glowberry', chance:0.06},{key:'voidbloom', chance:0.02}] },
  moonshroom: { same:0.30, rare:[{key:'glowberry', chance:0.07},{key:'voidbloom', chance:0.04},{key:'frostpetal', chance:0.02}] },
  pumpkin:    { same:0.32, rare:[{key:'voidbloom', chance:0.05},{key:'frostpetal', chance:0.02}] },
  mysticRoot: { same:0.30, rare:[{key:'glowberry', chance:0.08},{key:'voidbloom', chance:0.04},{key:'frostpetal', chance:0.01}] },
  glowberry:  { same:0.25, rare:[{key:'voidbloom', chance:0.08},{key:'frostpetal', chance:0.03}] },
  voidbloom:  { same:0.20, rare:[{key:'frostpetal', chance:0.06}] },
  frostpetal: { same:0.15, rare:[] },
};

const ENEMY_POOL_BY_DAY = [
  ['cropRaider','plagueRat'],                                    // day 1-2
  ['cropRaider','plagueRat','shadowBeast'],                      // day 3
  ['cropRaider','shadowBeast','nightstalker'],                   // day 4
  ['shadowBeast','nightstalker','stormDemon'],                   // day 5-7
  ['nightstalker','stormDemon','vineBlight'],                    // day 8-12
  ['stormDemon','vineBlight','nightstalker','plotWrecker'],      // day 13-20
  ['vineBlight','plotWrecker','stormDemon','ironGolem'],         // day 21+
];

// ============================================================
//  STATE
// ============================================================
const defState = () => ({
  gold: 0,
  day: 1,
  dayTimer: CFG.dayDuration,
  enemyTimer: CFG.enemyInterval,
  encounterTimer: CFG.encounterInterval,
  plots: Array.from({length: CFG.gridSize}, () => ({
    state: 'empty', // empty | seeded | growing | ready | wilted
    cropKey: null,
    progress: 0,    // 0..100
  })),
  cryptids: [],     // { typeKey, hp, maxHp, level, xp, atkBonus }
  inventory: { wheat: 2 }, // itemKey -> qty  (start with 2 wheat seeds)
  cropBasket: {},   // cropKey -> qty of harvested crops
  selectedSeed: 'wheat',
  wildCryptid: null,  // { typeKey, timer }
  currentEnemy: null,
  log: [],
  playerLevel: 1,
  playerXp: 0,
  plotCount: 4,     // active farm plots (starts 4, purchasable up to 16)
  nextPlotCost: 100, // cost of the next plot purchase
  cryptidSlots: 3,  // starts at 3, upgradeable via level-up
  seedLuck: 0,      // each point adds +5% to all seed drop chances
  pendingLevelUp: false,
  achievements: {},
  weather: 'clear',   // clear | cloudy | rain | storm | fog
  weatherTimer: 0,    // counts down; 0 = roll new weather on next day change
  forageStamina: 3,   // forage sessions remaining this day (max 3)
  forageCooldown: 0,  // seconds until next forage allowed (set after each session)
  stats: { daysPlayed:0, cropsHarvested:0, goldEarned:0, cryptidsTamed:0, enemiesDefeated:0, enemiesFaced:0, forageSessions:0, forageLootFound:0, plotsDestroyed:0, plotsReclaimed:0 },
});

let G = loadGame();
let bigfootTick = 0;
let jackalopeTick = 0;

// ============================================================
//  SAVE / LOAD
// ============================================================
function saveGame() {
  localStorage.setItem('cryptidFarming_v7', JSON.stringify(G));
}
function loadGame() {
  try {
    const raw = localStorage.getItem('cryptidFarming_v7');
    if (raw) {
      const saved = JSON.parse(raw);
      const def = defState();
      return { ...def, ...saved, stats: { ...def.stats, ...(saved.stats || {}) } };
    }
  } catch(e) {}
  return defState();
}
function resetGame() {
  if (!confirm('HARD RESET\n\nThis will permanently erase ALL progress.\n\nAre you sure?')) return;
  G = defState();          // reset in-memory state first
  localStorage.clear();   // wipe storage
  saveGame();              // immediately write clean state so interval can't resurrect stale data
  location.reload();
}

// ============================================================
//  HELPERS
// ============================================================
function inv(key) { return G.inventory[key] || 0; }
function activePlots() { return G.plots.slice(0, G.plotCount || 4); }
function addInv(key, n = 1) { G.inventory[key] = (G.inventory[key] || 0) + n; }
function spendInv(key, n = 1) {
  if (inv(key) < n) return false;
  G.inventory[key] -= n;
  return true;
}
function hasCryptid(typeKey) { return G.cryptids.some(c => c.typeKey === typeKey); }
function getDefensePower() {
  return G.cryptids.reduce((s,c) => {
    const t = CFG.cryptidTypes[c.typeKey];
    return s + (c.hp > 0 ? t.atk + (c.atkBonus || 0) : 0);
  }, 0) + CFG.playerAtk;
}
// Crop growth multiplier — combines Will-o'-Wisp, day phase, and weather
function growthMult() {
  let m = hasCryptid('willowisp') ? 1.5 : 1.0;
  // Day phase
  const phase = getPhase();
  if (phase === 'night') m *= 0.6;
  if (phase === 'dawn')  m *= 1.1;
  // Weather
  const w = G.weather || 'clear';
  if (w === 'cloudy') m *= 0.85;
  if (w === 'rain')   m *= 1.30;
  if (w === 'storm')  m *= 1.50;
  if (w === 'fog')    m *= 0.90;
  return m;
}

// Returns 'dawn' | 'day' | 'night' based on dayTimer position
function getPhase() {
  const pct = 1 - (G.dayTimer / CFG.dayDuration); // 0=start, 1=end
  if (pct < 0.15) return 'dawn';
  if (pct < 0.80) return 'day';
  return 'night';
}

// Weather roll table (called on each new day)
const WEATHER_TABLE = [
  { key:'clear',  weight:40 },
  { key:'cloudy', weight:25 },
  { key:'rain',   weight:18 },
  { key:'storm',  weight:10 },
  { key:'fog',    weight:7  },
];
function rollWeather() {
  const total = WEATHER_TABLE.reduce((s, w) => s + w.weight, 0);
  let r = Math.random() * total;
  for (const w of WEATHER_TABLE) { r -= w.weight; if (r <= 0) return w.key; }
  return 'clear';
}
const WEATHER_EMOJI = { clear:'☀️', cloudy:'☁️', rain:'🌧️', storm:'⛈️', fog:'🌫️' };
const PHASE_EMOJI   = { dawn:'🌄', day:'🌞', night:'🌙' };
function addLog(msg, type='normal') {
  G.log.unshift({ msg, type, day: G.day });
  if (G.log.length > 60) G.log.pop();
}
function showToast(msg, type='normal', dur=2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'show ' + type;
  clearTimeout(t._tid);
  t._tid = setTimeout(() => { t.className = ''; }, dur);
}

// ============================================================
//  PLAYER LEVELING
// ============================================================
const XP_PER_LEVEL = lv => lv * 80;

function addPlayerXp(n) {
  G.playerXp = (G.playerXp || 0) + n;
  const needed = XP_PER_LEVEL(G.playerLevel || 1);
  if (G.playerXp >= needed) {
    G.playerXp -= needed;
    G.playerLevel = (G.playerLevel || 1) + 1;
    G.pendingLevelUp = true;
    addLog(`🌟 Farmer reached Level ${G.playerLevel}!`, 'event');
    showLevelUpModal();
  }
}

function showLevelUpModal() {
  document.getElementById('lu-subtitle').textContent = `You are now Farmer Lv.${G.playerLevel}!`;
  const choices = document.getElementById('lu-choices');
  choices.innerHTML = '';
  const slots = G.cryptidSlots || 3;
  const opts = [
    { icon:'🏡', title:`+1 Cryptid Slot`, sub:`Expand stable to ${slots + 1} cryptids (max 10)`,
      fn: () => { if ((G.cryptidSlots||3) < 10) G.cryptidSlots = (G.cryptidSlots||3) + 1; } },
    { icon:'🍀', title:'Seed Luck +1', sub:`+5% to all harvest seed drop chances (now ${((G.seedLuck||0)+1)*5}%)`,
      fn: () => { G.seedLuck = (G.seedLuck||0) + 1; } },
    { icon:'💰', title:'Gold Windfall', sub:'+60 gold right now',
      fn: () => { G.gold += 60; G.stats.goldEarned += 60; addLog('💰 Gold Windfall! +60💰','good'); } },
  ];
  opts.forEach(o => {
    const div = document.createElement('div');
    div.className = 'lu-choice';
    div.innerHTML = `<span class="lu-icon">${o.icon}</span>
      <div><div class="lu-title">${o.title}</div><div class="lu-sub">${o.sub}</div></div>`;
    div.addEventListener('click', () => {
      o.fn();
      G.pendingLevelUp = false;
      document.getElementById('levelup-modal').classList.add('hidden');
      checkAchievements();
      saveGame(); renderAll();
      showToast(`${o.icon} ${o.title}!`, 'event', 3000);
    });
    choices.appendChild(div);
  });
  document.getElementById('levelup-modal').classList.remove('hidden');
}

// ============================================================
//  SEED DROP ON HARVEST
// ============================================================
function rollSeedDrop(cropKey) {
  const dt = SEED_DROPS[cropKey];
  if (!dt) return;
  const luck = (G.seedLuck || 0) * 0.05;
  // Check rares first
  for (const entry of (dt.rare || [])) {
    if (Math.random() < entry.chance + luck) {
      const crop = CFG.crops[entry.key];
      addInv(entry.key, 1);
      addLog(`✨ Rare seed found: ${crop.emoji} ${crop.name}!`, 'event');
      showToast(`✨ Rare ${crop.emoji} ${crop.name} seed!`, 'event', 3500);
      return;
    }
  }
  // Same seed return
  if (Math.random() < dt.same + luck) {
    const crop = CFG.crops[cropKey];
    addInv(cropKey, 1);
    showToast(`${crop.emoji} +1 ${crop.name} seed returned!`, 'good', 1800);
  }
}

// ============================================================
//  ACHIEVEMENTS
// ============================================================
const ACHIEVEMENTS = {
  firstHarvest:  { name:'First Harvest',     emoji:'🌾', desc:'Harvest your first crop.',                      check: g => g.stats.cropsHarvested >= 1 },
  bountiful:     { name:'Bountiful Basket',  emoji:'🧺', desc:'Harvest 10 crops.',                             check: g => g.stats.cropsHarvested >= 10 },
  century:       { name:'Century Harvest',   emoji:'💯', desc:'Harvest 100 crops.',                            check: g => g.stats.cropsHarvested >= 100 },
  goldRush:      { name:'Gold Rush',         emoji:'💰', desc:'Earn 500 total gold.',                          check: g => g.stats.goldEarned >= 500 },
  richFarmer:    { name:'Rich Farmer',       emoji:'🤑', desc:'Earn 2000 total gold.',                         check: g => g.stats.goldEarned >= 2000 },
  firstCryptid:  { name:'Cryptid Whisperer', emoji:'👁', desc:'Tame your first cryptid.',                      check: g => g.stats.cryptidsTamed >= 1 },
  cryptidKeeper: { name:'Cryptid Keeper',    emoji:'🦶', desc:'Tame 3 cryptids.',                              check: g => g.cryptids.length >= 3 },
  fullBarn:      { name:'Full Barn',          emoji:'🏡', desc:'Fill all your cryptid slots.',                  check: g => g.cryptids.length >= (g.cryptidSlots||3) },
  fullHerd:      { name:'The Whole Herd',     emoji:'🐾', desc:'Own one of every cryptid type.',                check: g => Object.keys(CFG.cryptidTypes).every(k => g.cryptids.some(c => c.typeKey === k)) },
  survivor:      { name:'Survivor',          emoji:'📅', desc:'Survive 5 days.',                               check: g => g.day >= 5 },
  veteran:       { name:'Veteran Farmer',    emoji:'🌅', desc:'Survive 20 days.',                              check: g => g.day >= 20 },
  firstWin:      { name:'Defender',          emoji:'⚔️', desc:'Win your first battle.',                        check: g => g.stats.enemiesDefeated >= 1 },
  slayer:        { name:'Monster Slayer',    emoji:'🗡️', desc:'Win 10 battles.',                               check: g => g.stats.enemiesDefeated >= 10 },
  rareSeed:      { name:'Lucky Find',        emoji:'✨', desc:'Discover a rare harvest-only seed.',             check: g => ['glowberry','voidbloom','frostpetal'].some(k => (g.inventory[k]||0)+(g.cropBasket[k]||0) > 0) },
  cryptidLv3:    { name:'Beast Tamer',       emoji:'🆙', desc:'Level a cryptid to Lv.3.',                      check: g => g.cryptids.some(c => (c.level||1) >= 3) },
  farmerLv5:     { name:'Legendary Farmer',  emoji:'🌟', desc:'Reach player level 5.',                         check: g => (g.playerLevel||1) >= 5 },
  seedLucky:     { name:'Green Thumb',       emoji:'🍀', desc:'Earn 3 or more Seed Luck points via level-ups.',check: g => (g.seedLuck||0) >= 3 },
  plotMaster:    { name:'Full Farm',         emoji:'🏗',  desc:'Expand to all 16 farm plots.',                 check: g => (g.plotCount||4) >= 16 },
  firstForage:   { name:'Into the Woods',    emoji:'🌲', desc:'Complete your first forage session.',           check: g => (g.stats.forageSessions||0) >= 1 },
  hiddenCache:   { name:'Hidden Cache',      emoji:'💎', desc:'Find a hidden gold cache while foraging.',      check: g => (g.stats.forageLootFound||0) >= 1 },
  foragePro:     { name:'Seasoned Forager',  emoji:'🥾', desc:'Complete 10 forage sessions.',                  check: g => (g.stats.forageSessions||0) >= 10 },
  nightForager:  { name:'Night Forager',     emoji:'🌙', desc:'Forage during the night phase.',                check: g => (g.achievements?.nightForager) || false, hidden: true },
  survivedStorm: { name:'Storm Survivor',    emoji:'⛈️', desc:'Survive a full day of storm weather.',           check: g => (g.achievements?.survivedStorm) || false },
  lostPlot:      { name:'Scorched Earth',    emoji:'💣', desc:'Lose a farm plot to an enemy.',                  check: g => (g.stats?.plotsDestroyed||0) >= 1 },
  reclaimed:     { name:'Reclaimed',         emoji:'🛠️', desc:'Repair a destroyed farm plot.',                  check: g => (g.stats?.plotsReclaimed||0) >= 1 },
  masterDefender:{ name:'Master Defender',   emoji:'🛡️', desc:'Win 25 battles.',                               check: g => (g.stats?.enemiesDefeated||0) >= 25 },
};

function checkAchievements() {
  if (!G.achievements) G.achievements = {};
  Object.entries(ACHIEVEMENTS).forEach(([key, a]) => {
    if (!G.achievements[key] && a.check(G)) unlockAchievement(key, a);
  });
}

function unlockAchievement(key, a) {
  G.achievements[key] = true;
  addLog(`🏅 Achievement unlocked: ${a.name}`, 'event');
  setTimeout(() => showToast(`🏅 ${a.emoji} ${a.name}!`, 'event', 4000), 400);
}

// ============================================================
//  FARM ACTIONS
// ============================================================
function plantPlot(idx) {
  const plot = G.plots[idx];
  if (plot.state !== 'empty') return;
  if (!G.selectedSeed) { showToast('Select a seed first!', 'bad'); return; }
  if (!CFG.crops[G.selectedSeed]) return;
  const seedInv = G.selectedSeed; // item key == crop key
  if (!spendInv(seedInv, 1)) { showToast('No seeds! Buy some in the Shop.', 'bad'); return; }
  plot.state = 'seeded';
  plot.cropKey = G.selectedSeed;
  plot.progress = 0;
  plot.tended = hasCryptid('nightcrawler'); // Nightcrawler auto-tends fresh seeds
  plot.tendTimer = plot.tended ? 0 : 10;   // 10s vulnerability window
  showToast('🌱 Planted ' + CFG.crops[G.selectedSeed].name + (plot.tended ? ' — Nightcrawler tended it!' : ' — Tend it quickly!') + '!', 'good');
  saveGame(); renderAll();
}

function harvestPlot(idx) {
  const plot = G.plots[idx];
  if (plot.state !== 'ready') return;
  const key = plot.cropKey;
  const crop = CFG.crops[key];
  G.cropBasket[key] = (G.cropBasket[key] || 0) + 1;
  G.stats.cropsHarvested++;
  addPlayerXp(5);
  rollSeedDrop(key);
  checkAchievements();
  addLog(`Harvested ${crop.name} → basket`, 'good');
  showToast(`${crop.emoji} ${crop.name} added to basket!`, 'good');
  plot.state = 'empty'; plot.cropKey = null; plot.progress = 0;
  saveGame(); renderAll();
}

function clickPlot(idx) {
  const plot = G.plots[idx];
  if (plot.state === 'empty') { plantPlot(idx); return; }
  if (plot.state === 'ready') { harvestPlot(idx); return; }
  if (plot.state === 'wilted') { showToast('Plot is wilted! Use a Growth Remedy from the Shop.', 'bad'); return; }
  if (plot.state === 'destroyed') { showToast('This plot was destroyed! Buy Reclaim Land in the Shop (300g).', 'bad'); return; }
  // Fertilizer: boosts growth +25% and clears the tend-vulnerability window
  if ((plot.state === 'seeded' || plot.state === 'growing') && inv('fertilizer') > 0) {
    spendInv('fertilizer', 1);
    plot.progress = Math.min(plot.progress + 25, 99.9);
    plot.tended = true; // clears vulnerability window
    showToast('💚 Fertilized! +25% growth, early wilt prevented.', 'good', 2000);
    saveGame(); renderFarmGrid(); return;
  }
  // Watering can: tend a seeded/growing plot +20% growth
  if ((plot.state === 'seeded' || plot.state === 'growing') && inv('wateringCan') > 0) {
    spendInv('wateringCan', 1);
    plot.progress = Math.min(plot.progress + 20, 99.9);
    plot.tended = true;
    showToast('🪣 Watered! +20% growth, early wilt prevented.', 'good', 2000);
    saveGame(); renderFarmGrid(); return;
  }
  const crop = CFG.crops[plot.cropKey];
  // Tapping a seeded plot during its vulnerability window tends it (free action)
  if (plot.state === 'seeded' && !plot.tended) {
    plot.tended = true;
    showToast(`👋 Tended ${crop.emoji} ${crop.name} — early wilt prevented!`, 'good', 2000);
    saveGame(); renderFarmGrid(); return;
  }
  const hints = [];
  if (!plot.tended && plot.state === 'seeded') hints.push('tap to tend 👋');
  if (inv('wateringCan') > 0) hints.push('tap again to water 🪣');
  if (inv('fertilizer') > 0) hints.push('or fertilize 💚');
  const hintStr = hints.length ? ` (${hints.join(', ')})` : '';
  showToast(`${crop.emoji} ${crop.name} — ${Math.floor(plot.progress)}% grown${hintStr}`, 'normal', 1800);
}

function bigfootAutoHarvest() {
  if (!hasCryptid('bigfoot')) return;
  let count = 0;
  activePlots().forEach(plot => {
    if (plot.state === 'ready') {
      const key = plot.cropKey;
      G.cropBasket[key] = (G.cropBasket[key] || 0) + 1;
      G.stats.cropsHarvested++;
      rollSeedDrop(key);
      plot.state = 'empty'; plot.cropKey = null; plot.progress = 0;
      count++;
    }
  });
  if (count > 0) {
    addPlayerXp(count * 3);
    checkAchievements();
    addLog(`🦶 Bigfoot auto-harvested ${count} crop(s) into basket`, 'good');
  }
}

function jackalopeAutoPlant() {
  if (!hasCryptid('jackalope')) return;
  if (!G.selectedSeed || !inv(G.selectedSeed)) return;
  const emptyPlots = activePlots().filter(p => p.state === 'empty');
  if (emptyPlots.length === 0) return;
  // Plant one random empty plot
  const target = emptyPlots[Math.floor(Math.random() * emptyPlots.length)];
  if (!spendInv(G.selectedSeed, 1)) return;
  target.state   = 'seeded';
  target.cropKey = G.selectedSeed;
  target.progress = 0;
  target.tended   = true; // Jackalope tends what it plants
  target.tendTimer = 0;
  addLog(`🐇 Jackalope planted ${CFG.crops[G.selectedSeed].name}!`, 'good');
}

// ============================================================
//  CROP BASKET — sell & feed
// ============================================================
function sellCrop(key, qty) {
  if (!G.cropBasket[key] || G.cropBasket[key] < qty) qty = G.cropBasket[key] || 0;
  if (qty <= 0) return;
  const crop = CFG.crops[key];
  const earned = crop.sellPrice * qty;
  G.gold += earned;
  G.stats.goldEarned += earned;
  G.cropBasket[key] -= qty;
  addPlayerXp(Math.ceil(earned / 5));
  checkAchievements();
  addLog(`Sold ${qty}x ${crop.name} for +${earned}💰`, 'good');
  showToast(`${crop.emoji} Sold ${qty}x → +${earned}💰`, 'good');
  saveGame(); renderAll();
}

function feedCryptid(cIdx, cropKey) {
  const qty = G.cropBasket[cropKey] || 0;
  if (qty < 1) { showToast('None in basket!', 'bad'); return; }
  const c = G.cryptids[cIdx];
  if (!c) return;
  c.level   = c.level   || 1;
  c.xp      = c.xp      || 0;
  c.atkBonus= c.atkBonus|| 0;
  const crop = CFG.crops[cropKey];
  const xpGain = crop.feedXp;
  c.xp += xpGain;
  G.cropBasket[cropKey]--;
  const xpNeeded = c.level * 50;
  if (c.xp >= xpNeeded) {
    c.xp -= xpNeeded;
    c.level++;
    c.maxHp  += 20;
    c.hp      = Math.min(c.hp + 20, c.maxHp);
    c.atkBonus+= 5;
    const ct = CFG.cryptidTypes[c.typeKey];
    addLog(`🆙 ${ct.name} reached Lv.${c.level}! HP+20, ATK+5`, 'event');
    showToast(`🆙 ${ct.name} is now Lv.${c.level}! ATK=${ct.atk + c.atkBonus}`, 'event', 3500);
  } else {
    showToast(`${crop.emoji} +${xpGain} XP`, 'good', 1500);
  }
  G._feedTarget = null;
  saveGame(); renderCryptids();
}

// ============================================================
//  SHOP
// ============================================================
function buyItem(key) {
  const item = CFG.items[key];
  if (!item) return;
  if (G.gold < item.cost) { showToast('Not enough gold!', 'bad'); return; }
  if (key === 'remedy') {
    let fixed = 0;
    G.plots.forEach(p => { if (p.state === 'wilted' && fixed < 4) { p.state = 'empty'; p.cropKey = null; p.progress = 0; fixed++; } });
    if (fixed === 0) { showToast('No wilted plots to remedy!', 'bad'); return; }
    G.gold -= item.cost;
    showToast(`🧪 Revived ${fixed} plot(s)!`, 'good');
    addLog(`Used Growth Remedy on ${fixed} plot(s)`, 'good');
    saveGame(); renderAll(); return;
  }
  if (key === 'cryptidTreat') {
    const target = G.cryptids.find(c => c.hp < c.maxHp);
    if (!target) { showToast('All cryptids are healthy!', 'bad'); return; }
    G.gold -= item.cost;
    target.hp = target.maxHp;
    showToast(`🍖 ${CFG.cryptidTypes[target.typeKey].name} fully healed!`, 'good');
    addLog(`Healed ${CFG.cryptidTypes[target.typeKey].name} with Cryptid Treat`, 'good');
    saveGame(); renderAll(); return;
  }
  if (key === 'wateringCan') {
    G.gold -= item.cost;
    addInv('wateringCan', 1);
    showToast('🪣 Watering Can added to inventory! Use it on a freshly seeded plot.', 'good', 2500);
    saveGame(); renderAll(); return;
  }
  if (key === 'fertilizer') {
    G.gold -= item.cost;
    addInv('fertilizer', 1);
    showToast('💚 Fertilizer added! Tap a seeded/growing plot to apply it.', 'good', 2500);
    saveGame(); renderAll(); return;
  }
  if (key === 'reclaimLand') {
    const destroyed = G.plots.slice(0, G.plotCount || 4).find(p => p.state === 'destroyed');
    if (!destroyed) { showToast('No destroyed plots to reclaim!', 'bad'); return; }
    G.gold -= item.cost;
    destroyed.state = 'empty'; destroyed.cropKey = null; destroyed.progress = 0;
    G.stats.plotsReclaimed = (G.stats.plotsReclaimed || 0) + 1;
    checkAchievements();
    showToast('🛠️ Plot reclaimed! You can plant there again.', 'good', 3000);
    addLog('🛠️ Reclaimed a destroyed farm plot.', 'good');
    saveGame(); renderAll(); return;
  }
  G.gold -= item.cost;
  addInv(key, 1);
  showToast(`Bought ${item.name}!`, 'good');
  saveGame(); renderAll();
}

// ============================================================
//  CRYPTIDS
// ============================================================
function tryTame(itemKey) {
  if (!G.wildCryptid) return;
  const cType = CFG.cryptidTypes[G.wildCryptid.typeKey];
  if (cType.tameItem !== itemKey) {
    // Wrong item — consume it and knock progress back
    if (!spendInv(itemKey, 1)) { showToast('You don\'t have that!', 'bad'); return; }
    G.wildCryptid.tameProgress = Math.max(0, (G.wildCryptid.tameProgress || 0) - 20);
    showToast(`❌ ${cType.name} resists! Wrong offering. Progress lost.`, 'bad', 2500);
    saveGame(); renderWild(); return;
  }
  if (!spendInv(itemKey, 1)) {
    showToast('You don\'t have that item! Buy it in the Shop.', 'bad');
    return;
  }
  const steps     = cType.tameSteps || 2;
  const increment = Math.floor(100 / steps);
  G.wildCryptid.tameProgress = Math.min(100, (G.wildCryptid.tameProgress || 0) + increment);

  if (G.wildCryptid.tameProgress >= 100) {
    // TAMED
    const maxSlots = G.cryptidSlots || 3;
    if (G.cryptids.length >= maxSlots) {
      showToast(`Stable is full! (${maxSlots} slots — level up for more)`, 'bad');
      G.wildCryptid = null; setBadge('cryptids', false); setHudAlerts();
      saveGame(); renderAll(); return;
    }
    G.cryptids.push({ typeKey: G.wildCryptid.typeKey, hp: cType.hp, maxHp: cType.hp, level:1, xp:0, atkBonus:0 });
    G.stats.cryptidsTamed++;
    addPlayerXp(30);
    checkAchievements();
    addLog(`🎉 Tamed ${cType.name}! ${cType.desc}`, 'event');
    showToast(`${cType.emoji} ${cType.name} joins your farm!`, 'event', 3000);
    G.wildCryptid = null;
    setBadge('cryptids', false);
    setHudAlerts();
  } else {
    const pct = G.wildCryptid.tameProgress;
    const remaining = steps - Math.round(pct / increment);
    addLog(`${cType.emoji} ${cType.name} is warming up… (${pct}%)`, 'event');
    showToast(`${cType.emoji} Getting closer! ${pct}% — ${remaining} more offering(s) needed`, 'event', 2500);
  }
  saveGame(); renderAll();
}

function rollEncounter() {
  if (G.wildCryptid) return;
  if (Math.random() > CFG.encounterChance) return;
  // Build pool of untamed cryptids, boosted by planted attractors
  const pool = Object.keys(CFG.cryptidTypes).filter(k => !hasCryptid(k));
  if (pool.length === 0) return;
  // Weight each candidate: +50% if its attractor crop is currently growing/ready
  const growingCrops = new Set(activePlots().filter(p => ['seeded','growing','ready'].includes(p.state)).map(p => p.cropKey));
  const weights = pool.map(k => {
    let w = 1;
    Object.entries(CFG.crops).forEach(([ck, cd]) => {
      if (cd.attractsCryptid === k && growingCrops.has(ck)) w += 0.5;
    });
    return w;
  });
  const totalW = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * totalW;
  let typeKey = pool[pool.length - 1];
  for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { typeKey = pool[i]; break; } }

  G.wildCryptid = { typeKey, timer: CFG.wildDuration, tameProgress: 0 };
  addLog(`👁 A wild ${CFG.cryptidTypes[typeKey].name} appeared!`, 'event');
  showToast(`👁 A wild ${CFG.cryptidTypes[typeKey].name} is nearby!`, 'event', 3000);
  // ~22% chance: correct taming item drops nearby
  const allTameKeys = Object.keys(CFG.items).filter(k => CFG.items[k].category === 'tame');
  if (Math.random() < 0.22) {
    const dropped = allTameKeys[Math.floor(Math.random() * allTameKeys.length)];
    addInv(dropped, 1);
    const di = CFG.items[dropped];
    addLog(`✨ Something was left behind: ${di.name} ${di.emoji}`, 'event');
    setTimeout(() => showToast(`✨ Found ${di.emoji} ${di.name} on the ground!`, 'event', 3500), 3200);
  }
  setBadge('cryptids', true);
  setHudAlerts();
}

// ============================================================
//  ENEMIES
// ============================================================
function spawnEnemy() {
  // Don't spawn if the farm is completely empty
  if (activePlots().filter(p => ['seeded','growing','ready'].includes(p.state)).length === 0) { G.enemyTimer = CFG.enemyInterval; return; }
  const dayIdx = Math.min(G.day - 1, ENEMY_POOL_BY_DAY.length - 1);
  const pool = ENEMY_POOL_BY_DAY[dayIdx];
  const key = pool[Math.floor(Math.random() * pool.length)];
  const base = CFG.enemies[key];
  // Scale enemy stats by player level
  const scale = 1 + ((G.playerLevel || 1) - 1) * 0.15;
  G.currentEnemy = {
    key,
    name:   base.name,
    emoji:  base.emoji,
    bad:    base.bad,
    reward: base.reward,
    hp:     Math.round(base.hp  * scale),
    atk:    Math.round(base.atk * scale),
  };
  G.stats.enemiesFaced++;
  showEnemyModal();
  saveGame();
}

function showEnemyModal() {
  const e = G.currentEnemy;
  if (!e) return;
  document.getElementById('m-enemy-emoji').textContent = e.emoji;
  document.getElementById('m-enemy-name').textContent = e.name;
  document.getElementById('m-enemy-desc').textContent = e.bad;
  document.getElementById('m-enemy-hp').textContent = e.hp;
  document.getElementById('m-enemy-atk').textContent = e.atk;
  const def = getDefensePower();
  document.getElementById('m-defense-info').innerHTML =
    `<span class="stat-pill def">🛡 Your Power: ${def}</span>` +
    `<span class="stat-pill atk">💥 Enemy Power: ${e.atk}</span>`;
  document.getElementById('m-battle-result').style.display = 'none';
  document.getElementById('m-enemy-btns').style.display = 'flex';
  document.getElementById('m-enemy-close-row').style.display = 'none';

  // Skinwalker spy: reveal reward and effect before battle
  let spyEl = document.getElementById('m-spy-info');
  if (!spyEl) {
    spyEl = document.createElement('div');
    spyEl.id = 'm-spy-info';
    spyEl.className = 'spy-info';
    document.getElementById('m-defense-info').after(spyEl);
  }
  if (hasCryptid('skinwalker')) {
    spyEl.innerHTML = `🦊 <em>Skin-walker scouted ahead:</em> Defeating them yields <strong>${e.reward}💰</strong>. Effect if you flee: <em>${e.bad}</em>`;
    spyEl.style.display = 'block';
  } else {
    spyEl.style.display = 'none';
  }

  document.getElementById('enemy-modal').classList.remove('hidden');
  addLog(`⚠️ ${e.name} attacks the farm!`, 'bad');
}

function resolveBattle(fight) {
  const e = G.currentEnemy;
  const def = getDefensePower();
  const bonus = fight ? CFG.playerAtk : 0;
  const power = def + bonus;
  const win = power >= e.atk;
  const resultEl = document.getElementById('m-battle-result');
  resultEl.style.display = 'block';

  if (win) {
    G.gold += e.reward;
    G.stats.goldEarned += e.reward;
    G.stats.enemiesDefeated++;
    addPlayerXp(20);
    checkAchievements();
    resultEl.className = 'modal-result win';
    resultEl.innerHTML = `✅ Victory! Defeated with power ${power}.<br>+${e.reward}💰 reward! +20 Farmer XP`;
    addLog(`⚔️ Defeated ${e.name}! +${e.reward}💰`, 'good');
  } else {
    applyEnemyPenalty(e.key);
    resultEl.className = 'modal-result lose';
    resultEl.innerHTML = `💀 Defeated by ${e.name}!<br>${e.bad}<br>(Power: ${power} vs ${e.atk})`;
    addLog(`💀 Lost to ${e.name}. ${e.bad}`, 'bad');
  }

  document.getElementById('m-enemy-btns').style.display = 'none';
  document.getElementById('m-enemy-close-row').style.display = 'flex';
  G.currentEnemy = null;
  saveGame(); renderAll();
}

function applyEnemyPenalty(key) {
  // Fresno Nightcrawler protects freshly seeded plots (progress < 30) from wilt
  const hasNightcrawler = hasCryptid('nightcrawler');
  const readyOrGrowing = activePlots().filter(p => {
    if (!['seeded','growing','ready'].includes(p.state)) return false;
    if (hasNightcrawler && p.state === 'seeded') return false; // tender protects fresh seeds
    return true;
  });
  const wilt = (n) => {
    const targets = [...readyOrGrowing].sort(() => Math.random()-0.5).slice(0, n);
    targets.forEach(p => { p.state = 'wilted'; p.cropKey = null; p.progress = 0; });
  };
  switch(key) {
    case 'cropRaider':  wilt(2); break;
    case 'plagueRat':   readyOrGrowing.forEach(p => { p.state='wilted'; p.cropKey=null; p.progress=0; }); break;
    case 'shadowBeast':
      const alive = G.cryptids.filter(c => c.hp > 0);
      if (alive.length > 0) { const t = alive[Math.floor(Math.random()*alive.length)]; t.hp = Math.max(1, Math.floor(t.hp/2)); }
      break;
    case 'stormDemon':
      wilt(4);
      const loss = 20;
      G.gold = Math.max(0, G.gold - loss);
      break;
    case 'nightstalker':
      wilt(3);
      G.gold = Math.max(0, G.gold - 15);
      break;
    case 'vineBlight': {
      // Wilt all ready crops + steal 10g
      const readyPlots = activePlots().filter(p => p.state === 'ready');
      readyPlots.forEach(p => { p.state = 'wilted'; p.cropKey = null; p.progress = 0; });
      G.gold = Math.max(0, G.gold - 10);
      break;
    }
    case 'plotWrecker': {
      // Destroy 1 active plot permanently
      const active = activePlots().filter(p => p.state !== 'destroyed');
      if (active.length > 0) {
        const victim = active[Math.floor(Math.random() * active.length)];
        victim.state = 'destroyed'; victim.cropKey = null; victim.progress = 0;
        G.stats.plotsDestroyed = (G.stats.plotsDestroyed || 0) + 1;
        checkAchievements();
        addLog('💣 Plot Wrecker destroyed a farm plot! Buy Reclaim Land to restore it.', 'bad');
        showToast('🚨 A farm plot was destroyed! Shop → Reclaim Land to fix it.', 'bad', 5000);
      }
      break;
    }
    case 'ironGolem': {
      // Destroy 2 plots + wilt everything
      const activePl = activePlots().filter(p => p.state !== 'destroyed');
      activePl.sort(() => Math.random() - 0.5).slice(0, 2).forEach(p => {
        p.state = 'destroyed'; p.cropKey = null; p.progress = 0;
        G.stats.plotsDestroyed = (G.stats.plotsDestroyed || 0) + 1;
      });
      readyOrGrowing.forEach(p => { if (p.state !== 'destroyed') { p.state = 'wilted'; p.cropKey = null; p.progress = 0; } });
      checkAchievements();
      addLog('🤖 Iron Golem smashed 2 plots and ruined the harvest!', 'bad');
      showToast('🤖 Iron Golem devastated the farm!', 'bad', 5000);
      break;
    }
  }
}

// ============================================================
//  FORAGE CONFIG
// ============================================================
const FORAGE_ZONES = [
  { name:'Dense Thicket',    emoji:'🌲', lootTable:[{key:'wheat',w:30},{key:'berries',w:20},{key:'nightFlower',w:10},{key:'herbBundle',w:8},{key:'glowberry',w:4},{key:'gold_small',w:28}] },
  { name:'Mossy Hollow',     emoji:'🍄', lootTable:[{key:'moonshroom',w:25},{key:'shadowMoss',w:12},{key:'herbBundle',w:10},{key:'voidbloom',w:3},{key:'berries',w:18},{key:'gold_small',w:32}] },
  { name:'Sunlit Glade',     emoji:'🌻', lootTable:[{key:'sunflower',w:28},{key:'carrot',w:15},{key:'berries',w:20},{key:'herbBundle',w:6},{key:'gold_small',w:31}] },
  { name:'Ancient Grove',    emoji:'🌳', lootTable:[{key:'mysticRoot',w:18},{key:'stormFeather',w:8},{key:'frostpetal',w:4},{key:'herbBundle',w:12},{key:'gold_large',w:10},{key:'gold_small',w:28},{key:'hiddenCache',w:3}] },
  { name:'Marshy Lowland',   emoji:'🌾', lootTable:[{key:'corn',w:25},{key:'nightDew',w:14},{key:'berries',w:20},{key:'herbBundle',w:7},{key:'gold_small',w:34}] },
  { name:'Crumbling Ruin',   emoji:'🏚', lootTable:[{key:'cursedSeed',w:10},{key:'frozenBone',w:8},{key:'oldLamp',w:12},{key:'herbBundle',w:10},{key:'gold_large',w:12},{key:'hiddenCache',w:5},{key:'gold_small',w:22}] },
  { name:'River Bend',       emoji:'🌊', lootTable:[{key:'nightDew',w:18},{key:'berries',w:22},{key:'wateringCan',w:8},{key:'frozenBone',w:5},{key:'herbBundle',w:8},{key:'gold_small',w:39}] },
  { name:'Foggy Meadow',     emoji:'🌫', lootTable:[{key:'nightFlower',w:18},{key:'shadowMoss',w:10},{key:'voidbloom',w:5},{key:'herbBundle',w:12},{key:'gold_small',w:40},{key:'hiddenCache',w:4}] },
];
const FORAGE_HAZARDS = [
  { key:'bear',  name:'Black Bear',    emoji:'🐻', hp:35, atk:18, fleeItem:null, desc:'Blocks your path! Fight or flee.' },
  { key:'wolf',  name:'Wolf Pack',     emoji:'🐺', hp:25, atk:12, fleeItem:null, desc:'Circling wolves — risky to pass.' },
  { key:'bees',  name:'Swarm of Bees', emoji:'🐝', hp:12, atk:6,  fleeItem:null, desc:'A buzzing cloud from a hollow tree.' },
  { key:'snake', name:'Timber Rattler',emoji:'🐍', hp:18, atk:10, fleeItem:null, desc:'A coiled snake on the path.' },
];
const FORAGE_SESSIONS = 3;
const FORAGE_COOLDOWN = 30; // seconds between sessions

function rollForageLoot(zone) {
  const total = zone.lootTable.reduce((s, e) => s + e.w, 0);
  let r = Math.random() * total;
  for (const entry of zone.lootTable) { r -= entry.w; if (r <= 0) return entry.key; }
  return zone.lootTable[0].key;
}

function applyForageLoot(key) {
  if (key === 'gold_small') {
    const g = 5 + Math.floor(Math.random() * 11); // 5-15g
    G.gold += g; G.stats.goldEarned += g;
    return { label:`+${g}💰 gold`, type:'gold' };
  }
  if (key === 'gold_large') {
    const g = 20 + Math.floor(Math.random() * 31); // 20-50g
    G.gold += g; G.stats.goldEarned += g;
    return { label:`+${g}💰 gold (jackpot!)`, type:'gold' };
  }
  if (key === 'hiddenCache') {
    const g = 60 + Math.floor(Math.random() * 41); // 60-100g
    G.gold += g; G.stats.goldEarned += g;
    G.stats.forageLootFound = (G.stats.forageLootFound||0) + 1;
    checkAchievements();
    return { label:`+${g}💰 Hidden Cache found!`, type:'rare' };
  }
  // Regular item
  addInv(key, 1);
  const item = CFG.items[key]; const crop = CFG.crops[key];
  const emoji = item?.emoji ?? crop?.emoji ?? '📦';
  const name  = item?.name  ?? crop?.name  ?? key;
  G.stats.forageLootFound = (G.stats.forageLootFound||0) + 1;
  return { label:`${emoji} ${name}`, type: (item?.category === 'tame' || crop?.rare) ? 'rare' : 'item' };
}

// Active forage session state (not saved, per-visit)
let _forageSession = null; // { zones:[], step:0, results:[], hazard:null }

function startForage() {
  if ((G.forageStamina||0) <= 0) { showToast('No stamina left! Wait for a new day.', 'bad'); return; }
  if ((G.forageCooldown||0) > 0) { showToast(`Resting... ${G.forageCooldown}s until next forage.`, 'bad'); return; }
  // Draw 5 random zones
  const shuffled = [...FORAGE_ZONES].sort(() => Math.random()-.5);
  const zones = shuffled.slice(0, 5);
  // Each zone has a 30% base hazard chance
  zones.forEach(z => {
    z = Object.assign({}, z); // clone
    z.hazard = Math.random() < 0.30 ? Object.assign({}, FORAGE_HAZARDS[Math.floor(Math.random()*FORAGE_HAZARDS.length)]) : null;
  });
  _forageSession = { zones, step: 0, results: [], done: false };
  G.forageStamina = Math.max(0, (G.forageStamina||FORAGE_SESSIONS) - 1);
  G.forageCooldown = FORAGE_COOLDOWN;
  G.stats.forageSessions = (G.stats.forageSessions||0) + 1;
  // Night Forager hidden achievement
  if (getPhase() === 'night') {
    if (!G.achievements) G.achievements = {};
    G.achievements.nightForager = true;
  }
  checkAchievements();
  saveGame();
  renderForest();
}

function forageStep() {
  if (!_forageSession || _forageSession.done) return;
  const zone = _forageSession.zones[_forageSession.step];
  if (zone.hazard) {
    // Show hazard panel — handled by renderForest
    _forageSession.pendingHazard = true;
    renderForest();
    return;
  }
  _collectZone(zone);
}

function _collectZone(zone) {
  const lootKey  = rollForageLoot(zone);
  const lootInfo = applyForageLoot(lootKey);
  _forageSession.results.push({ zone: zone.name, zoneEmoji: zone.emoji, loot: lootInfo });
  _forageSession.pendingHazard = false;
  _forageSession.step++;
  if (_forageSession.step >= _forageSession.zones.length) {
    _forageSession.done = true;
    addLog('🌲 Forage complete! ' + _forageSession.results.map(r => r.loot.label).join(', '), 'good');
    checkAchievements();
  }
  saveGame();
  renderForest();
}

function resolveForageHazard(fight) {
  if (!_forageSession?.pendingHazard) return;
  const zone    = _forageSession.zones[_forageSession.step];
  const hazard  = zone.hazard;
  if (fight) {
    // Total attack power from all alive cryptids + player base
    const power = CFG.playerAtk + G.cryptids.filter(c => c.hp > 0).reduce((s, c) => s + (CFG.cryptidTypes[c.typeKey].atk + (c.atkBonus||0)), 0);
    if (power >= hazard.atk) {
      // Win
      _forageSession.results.push({ zone: zone.name, zoneEmoji: zone.emoji, loot: { label:`Defeated ${hazard.name}!`, type:'win' } });
      // Bonus loot on win
      const bonus = rollForageLoot(zone);
      const bonusInfo = applyForageLoot(bonus);
      bonusInfo.label = '⚔️ Victory! Bonus: ' + bonusInfo.label;
      _forageSession.results.push({ zone: zone.name, zoneEmoji: zone.emoji, loot: bonusInfo });
      _forageSession.pendingHazard = false;
      _forageSession.step++;
    } else {
      // Lose — take HP damage on a random live cryptid
      const alive = G.cryptids.filter(c => c.hp > 0);
      let dmgMsg = '';
      if (alive.length > 0) {
        const t = alive[Math.floor(Math.random()*alive.length)];
        const dmg = Math.ceil(hazard.atk * 0.5);
        t.hp = Math.max(1, t.hp - dmg);
        dmgMsg = ` ${CFG.cryptidTypes[t.typeKey].name} took ${dmg} damage.`;
      }
      _forageSession.results.push({ zone: zone.name, zoneEmoji: zone.emoji, loot: { label:`Fled from ${hazard.name}!${dmgMsg}`, type:'bad' } });
      _forageSession.pendingHazard = false;
      _forageSession.step++;
    }
  } else {
    // Flee — 60% success, or lose a random inventory item
    const success = Math.random() < 0.60;
    if (success) {
      _forageSession.results.push({ zone: zone.name, zoneEmoji: zone.emoji, loot: { label:`Fled safely from ${hazard.name}.`, type:'warn' } });
    } else {
      // Lost a random item
      const invKeys = Object.keys(G.inventory).filter(k => (G.inventory[k]||0) > 0);
      let loseMsg = 'Stumbled while fleeing.';
      if (invKeys.length > 0) {
        const lost = invKeys[Math.floor(Math.random()*invKeys.length)];
        G.inventory[lost]--;
        const li = CFG.items[lost]; const lc = CFG.crops[lost];
        loseMsg = `Dropped 1x ${li?.name ?? lc?.name ?? lost} while fleeing!`;
      }
      _forageSession.results.push({ zone: zone.name, zoneEmoji: zone.emoji, loot: { label:`Failed to flee from ${hazard.name}. ${loseMsg}`, type:'bad' } });
    }
    _forageSession.pendingHazard = false;
    _forageSession.step++;
  }
  if (_forageSession.step >= _forageSession.zones.length) {
    _forageSession.done = true;
    addLog('🌲 Forage complete! ' + _forageSession.results.map(r => r.loot.label).join(' | '), 'good');
    checkAchievements();
  }
  saveGame();
  renderForest();
}

function useHerbBundle(cryptidIdx) {
  if (!spendInv('herbBundle', 1)) { showToast('No Herb Bundles!', 'bad'); return; }
  const c = G.cryptids[cryptidIdx];
  if (!c) return;
  const xpGain = 40;
  c.xp = (c.xp||0) + xpGain;
  const ct = CFG.cryptidTypes[c.typeKey];
  const xpNeeded = (c.level||1) * 50;
  if (c.xp >= xpNeeded) {
    c.xp -= xpNeeded; c.level = (c.level||1) + 1; c.maxHp += 10; c.hp = c.maxHp; c.atkBonus = (c.atkBonus||0) + 3;
    addLog(`🌿 ${ct.name} leveled up to Lv.${c.level} from herb bundle!`, 'event');
    showToast(`🌿 ${ct.emoji} ${ct.name} leveled up! Lv.${c.level}`, 'event', 3000);
  } else {
    showToast(`🌿 ${ct.emoji} ${ct.name} gained ${xpGain} XP from herb bundle!`, 'event', 2500);
  }
  checkAchievements(); saveGame(); renderCryptids();
}

// ============================================================
//  RENDER FOREST
// ============================================================
function renderForest() {
  const container = document.getElementById('tab-forest');
  if (!container) return;
  const stamina = G.forageStamina ?? FORAGE_SESSIONS;
  const cooldown = G.forageCooldown ?? 0;
  const staminaHtml = '🥾'.repeat(stamina) + '🩶'.repeat(Math.max(0, FORAGE_SESSIONS - stamina));

  // If no session active or done, show start screen
  if (!_forageSession || _forageSession.done) {
    const resultSection = _forageSession?.done ? `
      <div class="forage-results">
        <div class="section-title" style="margin-bottom:8px">Your Haul</div>
        ${_forageSession.results.map(r =>
          `<div class="forage-result-row loot-${r.loot.type}">${r.zoneEmoji} <strong>${r.zone}</strong> — ${r.loot.label}</div>`
        ).join('')}
      </div>` : '';

    const canStart = stamina > 0 && cooldown === 0;
    container.innerHTML = `
      <div class="forage-header">
        <div class="section-title" style="margin-bottom:4px">🌲 Forest Foraging</div>
        <div class="forage-stamina-row">Stamina: ${staminaHtml} &nbsp;<span class="forage-stamina-count">${stamina}/${FORAGE_SESSIONS}</span></div>
        ${cooldown > 0 ? `<div class="forage-cooldown">⏳ Resting ${cooldown}s until next forage…</div>` : ''}
        <p class="forage-desc">Wander through 5 forest zones. Find seeds, taming items, herbs &amp; gold. Watch out for wild animals!</p>
      </div>
      ${resultSection}
      <button class="btn btn-go forage-start-btn" ${canStart ? '' : 'disabled'} id="forage-start-btn">
        ${stamina <= 0 ? '😓 No stamina — wait for a new day' : cooldown > 0 ? `⏳ Resting (${cooldown}s)` : '🌲 Enter the Forest'}
      </button>
      ${inv('herbBundle') > 0 ? renderHerbBundleSection() : ''}
    `;
    document.getElementById('forage-start-btn')?.addEventListener('click', startForage);
    bindHerbButtons();
    return;
  }

  // Session in progress
  const session = _forageSession;
  const progress = session.step;
  const total    = session.zones.length;
  const zone     = session.zones[progress];
  const hazard   = zone?.hazard;

  const pastResults = session.results.map(r =>
    `<div class="forage-result-row loot-${r.loot.type}">${r.zoneEmoji} <strong>${r.zone}</strong> — ${r.loot.label}</div>`
  ).join('');

  let actionHtml = '';
  if (session.pendingHazard && hazard) {
    const power = CFG.playerAtk + G.cryptids.filter(c=>c.hp>0).reduce((s,c)=>s+CFG.cryptidTypes[c.typeKey].atk+(c.atkBonus||0),0);
    actionHtml = `
      <div class="forage-hazard-card">
        <div class="forage-hazard-emoji">${hazard.emoji}</div>
        <div>
          <strong>${hazard.name}</strong><br>
          <span style="font-size:12px;color:var(--text2)">${hazard.desc}</span><br>
          <span class="stat-pill hp" style="margin-top:6px">❤️ ${hazard.hp}</span>
          <span class="stat-pill atk">⚔️ ${hazard.atk}</span>
          <span class="stat-pill def">🛡 Your Power: ${power}</span>
        </div>
      </div>
      <div class="forage-hazard-btns">
        <button class="btn btn-fight" id="forage-fight-btn">⚔️ Fight</button>
        <button class="btn btn-brace" id="forage-flee-btn">🏃 Flee (60%)</button>
      </div>`;
  } else if (!session.done) {
    actionHtml = `
      <div class="forage-zone-card">
        <span class="forage-zone-emoji">${zone.emoji}</span>
        <div>
          <strong>Zone ${progress + 1}/${total}: ${zone.name}</strong>
          <div style="font-size:12px;color:var(--text2);margin-top:2px">Search this area?</div>
        </div>
      </div>
      <button class="btn btn-go" id="forage-search-btn">🔍 Search Zone</button>`;
  }

  container.innerHTML = `
    <div class="forage-header">
      <div class="section-title" style="margin-bottom:4px">🌲 Forest Foraging</div>
      <div class="forage-stamina-row">Stamina: ${staminaHtml}&nbsp;<span class="forage-stamina-count">${stamina}/${FORAGE_SESSIONS}</span></div>
      <div class="forage-progress-row">Zone ${Math.min(progress+1,total)}/${total}</div>
    </div>
    <div class="forage-past-results">${pastResults}</div>
    ${actionHtml}
    ${inv('herbBundle') > 0 ? renderHerbBundleSection() : ''}
  `;
  document.getElementById('forage-fight-btn')?.addEventListener('click', () => resolveForageHazard(true));
  document.getElementById('forage-flee-btn')?.addEventListener('click',  () => resolveForageHazard(false));
  document.getElementById('forage-search-btn')?.addEventListener('click', forageStep);
  bindHerbButtons();
}

function renderHerbBundleSection() {
  if (G.cryptids.length === 0) return '';
  const qty = inv('herbBundle');
  if (!qty) return '';
  const cards = G.cryptids.map((c, i) => {
    const ct = CFG.cryptidTypes[c.typeKey];
    return `<button class="herb-btn" data-idx="${i}">${ct.emoji} ${ct.name} Lv.${c.level||1} (+40XP)</button>`;
  }).join('');
  return `<div class="herb-section"><div class="section-title" style="font-size:12px;margin:12px 0 6px">🌿 Use Herb Bundle (x${qty}) on a Cryptid</div><div class="herb-btn-row">${cards}</div></div>`;
}

function bindHerbButtons() {
  document.querySelectorAll('.herb-btn').forEach(btn => {
    btn.addEventListener('click', () => useHerbBundle(parseInt(btn.dataset.idx)));
  });
}
setInterval(() => {
  if (document.getElementById('enemy-modal') && !document.getElementById('enemy-modal').classList.contains('hidden')) {
    return; // pause timers during combat
  }

  // Day timer
  G.dayTimer--;
  if (G.dayTimer <= 0) {
    G.day++;
    G.dayTimer = CFG.dayDuration;
    G.stats.daysPlayed++;
    // Roll new weather each day
    if (G.weather === 'storm') {
      if (!G.achievements) G.achievements = {};
      G.achievements.survivedStorm = true;
    }
    const newWeather = rollWeather();
    G.weather = newWeather;
    const wEmoji = WEATHER_EMOJI[newWeather];
    // Reset forage stamina each new day
    G.forageStamina = FORAGE_SESSIONS;
    addLog(`🌅 Day ${G.day} begins — ${wEmoji} ${newWeather.charAt(0).toUpperCase()+newWeather.slice(1)}`, 'event');
    showToast(`🌅 Day ${G.day}! ${wEmoji} ${newWeather.charAt(0).toUpperCase()+newWeather.slice(1)}`, 'event', 3000);
  }

  // Enemy timer — rain suppresses spawns
  G.enemyTimer--;
  if (G.enemyTimer <= 0) {
    G.enemyTimer = CFG.enemyInterval + Math.floor(Math.random() * 20) - 10;
    if (G.weather !== 'rain') spawnEnemy();
  }

  // Encounter timer — fog doubles chance override
  G.encounterTimer--;
  if (G.encounterTimer <= 0) {
    G.encounterTimer = CFG.encounterInterval + Math.floor(Math.random() * 20);
    if (!G.wildCryptid) {
      const fogBoost = (G.weather === 'fog') ? 2.0 : 1.0;
      if (Math.random() < CFG.encounterChance * fogBoost) rollEncounter();
    }
  }

  // Wild cryptid countdown — steal on escape
  if (G.wildCryptid) {
    G.wildCryptid.timer--;
    if (G.wildCryptid.timer <= 0) {
      const ct = CFG.cryptidTypes[G.wildCryptid.typeKey];
      addLog(`👋 ${ct.name} disappeared...`, 'bad');
      // 20% chance to steal from basket if partially tamed (they were provoked)
      const wasProvoked = (G.wildCryptid.tameProgress || 0) > 0;
      if (wasProvoked && Math.random() < 0.20) {
        const entries = Object.entries(G.cropBasket || {}).filter(([,v]) => v > 0);
        if (entries.length > 0) {
          const [stolenKey] = entries[Math.floor(Math.random() * entries.length)];
          G.cropBasket[stolenKey]--;
          const cr = CFG.crops[stolenKey];
          addLog(`🍃 ${ct.name} stole a ${cr.name} from your basket!`, 'bad');
          showToast(`😤 ${ct.emoji} ${ct.name} stole a ${cr.emoji} ${cr.name}!`, 'bad', 3000);
        }
      } else {
        showToast(`${ct.name} disappeared!`, 'bad');
      }
      G.wildCryptid = null;
      setBadge('cryptids', false);
    }
  }

  // Crop growth
  const mult = growthMult();
  activePlots().forEach(plot => {
    if (plot.state === 'seeded' || plot.state === 'growing') {
      const crop = CFG.crops[plot.cropKey];
      const rate = (100 / crop.growTime) * mult;
      plot.progress += rate;
      if (plot.progress < 30)  plot.state = 'seeded';
      else if (plot.progress < 100) plot.state = 'growing';
      else { plot.progress = 100; plot.state = 'ready'; }
    }
  });

  // 10-second tend vulnerability window
  activePlots().forEach(plot => {
    if (plot.state === 'seeded' && !plot.tended) {
      plot.tendTimer = Math.max(0, (plot.tendTimer || 10) - 1);
      if (plot.tendTimer === 0) {
        // Window expired — 30% chance wilt
        if (Math.random() < 0.30) {
          plot.state = 'wilted'; plot.cropKey = null; plot.progress = 0;
          showToast('🥀 An untended seedling wilted! Tend or water new plants quickly.', 'bad', 3000);
        } else {
          plot.tended = true; // survived without tending
        }
      }
    }
  });

  // Storm: 8% chance per tick to wilt a ready crop
  if (G.weather === 'storm') {
    const readyPlots = activePlots().filter(p => p.state === 'ready');
    if (readyPlots.length > 0 && Math.random() < 0.08) {
      const victim = readyPlots[Math.floor(Math.random() * readyPlots.length)];
      victim.state = 'wilted'; victim.cropKey = null; victim.progress = 0;
      showToast('⛈️ Storm damaged a crop!', 'bad', 2000);
    }
  }

  // Update body phase/weather classes for CSS theming
  const phase = getPhase();
  document.body.className = `phase-${phase} weather-${G.weather || 'clear'}`;

  // Bigfoot auto-harvest every 8 ticks
  bigfootTick++;
  if (bigfootTick >= 8) { bigfootTick = 0; bigfootAutoHarvest(); }

  // Jackalope auto-plant every 12 ticks
  jackalopeTick++;
  if (jackalopeTick >= 12) { jackalopeTick = 0; jackalopeAutoPlant(); }

  // Forage cooldown tick
  if ((G.forageCooldown||0) > 0) {
    G.forageCooldown--;
    // Re-render forest tab if active to update countdown
    if (document.getElementById('tab-forest')?.classList.contains('active')) renderForest();
  }

  // Thunderbird passive: 5% chance per tick to shift weather to rain when storm/clear
  if (hasCryptid('thunderbird') && Math.random() < 0.05) {
    if (G.weather === 'storm' || G.weather === 'clear') {
      G.weather = 'rain';
      addLog('⚡ Thunderbird called the rain!', 'event');
      showToast('⚡ Thunderbird summoned rain — enemies retreat!', 'event', 3000);
    }
  }

  // Mothman — show enemy timer if tamed
  if (hasCryptid('mothman')) {
    document.getElementById('hud-enemy').classList.add('visible');
    document.getElementById('hud-enemy-time').textContent = G.enemyTimer + 's';
  } else {
    document.getElementById('hud-enemy').classList.remove('visible');
  }

  saveGame();
  renderHUD();
  renderFarmGrid();
  renderBasket();
  renderWild();
  if (document.getElementById('tab-cryptids').classList.contains('active')) renderCryptids();
  if (document.getElementById('tab-log').classList.contains('active')) renderLog();

}, 1000);

// ============================================================
//  RENDER FUNCTIONS
// ============================================================
function renderAll() {
  renderHUD();
  renderFarmGrid();
  renderSeedBar();
  renderBasket();
  renderCryptids();
  renderShop();
  renderInventory();
  renderLog();
  renderWild();
  if (document.getElementById('tab-forest')?.classList.contains('active')) renderForest();
}

function renderHUD() {
  document.getElementById('hud-gold').textContent = G.gold;
  document.getElementById('hud-day').textContent = G.day;
  const m = Math.floor(G.dayTimer / 60);
  const s = G.dayTimer % 60;
  document.getElementById('hud-time').textContent = `${m}:${String(s).padStart(2,'0')}`;
  const lvEl = document.getElementById('hud-level');
  if (lvEl) {
    lvEl.textContent = G.playerLevel || 1;
    const px = G.playerXp || 0;
    const pxNeeded = XP_PER_LEVEL(G.playerLevel || 1);
    const pxPct = Math.min(100, Math.round((px / pxNeeded) * 100));
    const fill = document.getElementById('hud-level-fill');
    if (fill) fill.style.width = pxPct + '%';
  }
  // Phase + weather HUD items
  const phaseEl = document.getElementById('hud-phase');
  if (phaseEl) {
    const phase = getPhase();
    phaseEl.querySelector('.val').textContent = PHASE_EMOJI[phase];
    phaseEl.title = phase.charAt(0).toUpperCase() + phase.slice(1);
  }
  const wxEl = document.getElementById('hud-weather');
  if (wxEl) {
    const w = G.weather || 'clear';
    wxEl.querySelector('.val').textContent = WEATHER_EMOJI[w];
    wxEl.title = w.charAt(0).toUpperCase() + w.slice(1);
  }
}

function setHudAlerts() {
  const area = document.getElementById('hud-alerts');
  area.innerHTML = '';
  if (G.wildCryptid) {
    const badge = document.createElement('div');
    badge.className = 'alert-badge mystic';
    badge.textContent = '👁 Cryptid!';
    badge.onclick = () => switchTab('cryptids');
    area.appendChild(badge);
  }
}

function setBadge(tab, show) {
  const b = document.getElementById(`${tab}-badge`);
  if (b) b.style.display = show ? '' : 'none';
}

function renderFarmGrid() {
  const grid = document.getElementById('farm-grid');
  grid.innerHTML = '';
  activePlots().forEach((plot, idx) => {
    const div = document.createElement('div');
    div.className = `plot state-${plot.state}`;
    div.dataset.idx = idx;

    let emoji = '🟫';
    let label = 'Empty';
    if (plot.state === 'seeded')    { emoji = '🌱'; label = CFG.crops[plot.cropKey].name; }
    if (plot.state === 'growing')   { emoji = CFG.crops[plot.cropKey].emoji; label = Math.floor(plot.progress) + '%'; }
    if (plot.state === 'ready')     { emoji = CFG.crops[plot.cropKey].emoji; label = '✨ Ready!'; }
    if (plot.state === 'wilted')    { emoji = '💀'; label = 'Wilted'; }
    if (plot.state === 'destroyed') { emoji = '💣'; label = 'Destroyed'; }

    const needsTend = plot.state === 'seeded' && !plot.tended && (plot.tendTimer || 0) > 0;
    if (needsTend) div.classList.add('needs-tend');

    div.innerHTML = `
      <div class="plot-emoji">${emoji}</div>
      <div class="plot-label">${label}${needsTend ? ` <span class="tend-timer">${plot.tendTimer}s</span>` : ''}</div>
      ${['seeded','growing'].includes(plot.state)
        ? `<div class="plot-progress" style="width:${plot.progress}%"></div>` : ''}
    `;
    div.addEventListener('click', () => clickPlot(idx));
    grid.appendChild(div);
  });
}

function renderBasket() {
  const container = document.getElementById('crop-basket');
  if (!container) return;
  const entries = Object.entries(G.cropBasket || {}).filter(([,v]) => v > 0);
  if (entries.length === 0) {
    container.innerHTML = '<div class="basket-empty">Basket empty — tap a ✨ Ready plot to harvest!</div>';
    return;
  }
  container.innerHTML = '';
  entries.forEach(([key, qty]) => {
    const crop = CFG.crops[key];
    if (!crop) return;
    const row = document.createElement('div');
    row.className = 'basket-row';
    row.innerHTML = `
      <span class="basket-emoji">${crop.emoji}</span>
      <span class="basket-name">${crop.name}</span>
      <span class="basket-qty">x${qty}</span>
      <span class="basket-price">💰${crop.sellPrice}/ea</span>
      <button class="btn btn-ghost basket-btn" onclick="sellCrop('${key}',1)">Sell 1</button>
      <button class="btn btn-green basket-btn" onclick="sellCrop('${key}',${qty})">Sell All (+${crop.sellPrice*qty}💰)</button>
    `;
    container.appendChild(row);
  });
}

function renderSeedBar() {
  const bar = document.getElementById('seed-bar');
  bar.innerHTML = '<div class="bar-label">🌱 Select Seed to Plant</div>';

  // None button
  const noneBtn = document.createElement('button');
  noneBtn.className = 'btn-none' + (G.selectedSeed === null ? ' selected' : '');
  noneBtn.textContent = '✋ None';
  noneBtn.addEventListener('click', () => { G.selectedSeed = null; renderSeedBar(); });
  bar.appendChild(noneBtn);

  Object.entries(CFG.crops).forEach(([key, crop]) => {
    const qty = inv(key);
    // Hide rare seeds from the bar until you actually find one
    if (crop.rare && qty === 0) return;
    const btn = document.createElement('button');
    btn.className = 'seed-btn' + (G.selectedSeed === key ? ' selected' : '');
    btn.innerHTML = `${crop.emoji} ${crop.name} <span class="qty">${qty}</span>`;
    if (crop.rare) btn.style.borderColor = 'var(--mystic)';
    btn.addEventListener('click', () => { G.selectedSeed = key; renderSeedBar(); });
    bar.appendChild(btn);
  });
}

function renderWild() {
  const card = document.getElementById('wild-encounter-card');
  const noMsg = document.getElementById('no-wild-msg');
  setHudAlerts();

  if (!G.wildCryptid) {
    card.classList.remove('visible');
    noMsg.style.display = '';
    setBadge('cryptids', false);
    return;
  }

  const cType = CFG.cryptidTypes[G.wildCryptid.typeKey];
  card.classList.add('visible');
  noMsg.style.display = 'none';
  setBadge('cryptids', true);

  document.getElementById('wild-emoji').textContent = cType.emoji;
  document.getElementById('wild-name').textContent = cType.name;
  document.getElementById('wild-desc-text').textContent = cType.desc;
  document.getElementById('wild-timer').textContent = G.wildCryptid.timer;

  const item   = CFG.items[cType.tameItem];
  const pct    = G.wildCryptid.tameProgress || 0;
  const steps  = cType.tameSteps || 2;
  const stepsUsed  = Math.round(pct / (100 / steps));
  const stepsLeft  = steps - stepsUsed;
  document.getElementById('wild-hint').innerHTML =
    `🎯 Tame with: <strong>${item?.name ?? cType.tameItem}</strong> ${item?.emoji ?? ''}<br>
     You have: <strong>${inv(cType.tameItem)}</strong> &nbsp;|&nbsp; ${stepsLeft} more offering(s) needed`;

  // Taming progress bar
  let progBar = document.getElementById('tame-progress-wrap');
  if (!progBar) {
    progBar = document.createElement('div');
    progBar.id = 'tame-progress-wrap';
    progBar.className = 'tame-progress-wrap';
    progBar.innerHTML = '<div class="tame-progress-label">Taming progress</div>'
                      + '<div class="c-hp-bar tame-bar-outer"><div class="c-hp-fill tame-bar-fill" id="tame-bar-fill"></div></div>'
                      + `<div class="tame-progress-pct" id="tame-progress-pct">${pct}%</div>`;
    const hint = document.getElementById('wild-hint');
    hint.parentNode.insertBefore(progBar, hint.nextSibling);
  }
  document.getElementById('tame-bar-fill').style.width = pct + '%';
  // colour the bar based on progress
  const fill = document.getElementById('tame-bar-fill');
  fill.style.background = pct < 40 ? '#e74c3c' : pct < 70 ? '#f39c12' : '#2ecc71';
  document.getElementById('tame-progress-pct').textContent = pct + '%';

  const row = document.getElementById('tame-action-row');
  row.innerHTML = '';
  const btn = document.createElement('button');
  btn.className = 'tame-item-btn';
  btn.innerHTML = `${item?.emoji ?? ''} Use ${item?.name ?? cType.tameItem} (${inv(cType.tameItem)})`;
  btn.disabled = inv(cType.tameItem) < 1;
  btn.addEventListener('click', () => tryTame(cType.tameItem));
  row.appendChild(btn);
}

function renderCryptids() {
  document.getElementById('tamed-count').textContent = G.cryptids.length;
  const grid = document.getElementById('tamed-grid');
  grid.innerHTML = '';

  if (G.cryptids.length === 0) {
    grid.innerHTML = '<p class="no-cryptids-msg">No cryptids tamed yet. Watch for wild encounters on the Cryptids tab!</p>';
    return;
  }

  G.cryptids.forEach((c, idx) => {
    const ct = CFG.cryptidTypes[c.typeKey];
    c.level    = c.level    || 1;
    c.xp       = c.xp       || 0;
    c.atkBonus = c.atkBonus || 0;
    const hpPct    = Math.round((c.hp / c.maxHp) * 100);
    const xpNeeded = c.level * 50;
    const xpPct    = Math.min(100, Math.round((c.xp / xpNeeded) * 100));
    const totalAtk = ct.atk + c.atkBonus;
    const isFeed   = G._feedTarget === idx;
    const card = document.createElement('div');
    card.className = 'cryptid-card' + (isFeed ? ' feed-mode' : '');

    let feedSection = '';
    if (isFeed) {
      const crops = Object.entries(G.cropBasket || {}).filter(([,v]) => v > 0);
      if (crops.length === 0) {
        feedSection = `<div style="font-size:11px;color:var(--text-dim)">Basket is empty!</div>`;
      } else {
        feedSection = `<div class="feed-crop-row">` +
          crops.map(([k, qty]) => {
            const cr = CFG.crops[k];
            return `<button class="feed-crop-btn" onclick="feedCryptid(${idx},'${k}')">${cr.emoji} +${cr.feedXp}xp <span style="opacity:.6">(${qty})</span></button>`;
          }).join('') + `</div>`;
      }
      feedSection += `<button class="btn btn-ghost basket-btn" onclick="G._feedTarget=null;renderCryptids()" style="width:100%;margin-top:4px">✖ Cancel</button>`;
    } else {
      feedSection = `<button class="btn btn-ghost basket-btn" onclick="G._feedTarget=${idx};renderCryptids()" style="width:100%;margin-top:4px">🍽 Feed</button>`;
    }

    card.innerHTML = `
      <div class="c-level-badge">Lv.${c.level}</div>
      <div class="c-emoji">${ct.emoji}</div>
      <div class="c-name">${ct.name}</div>
      <span class="c-role">${ct.role}</span>
      <div class="c-stats">❤️ ${c.hp}/${c.maxHp} &nbsp; ⚔️ ${totalAtk}</div>
      <div class="c-hp-bar"><div class="c-hp-fill ${hpPct < 30 ? 'low' : ''}" style="width:${hpPct}%"></div></div>
      <div class="c-xp-label">XP ${c.xp}/${xpNeeded}</div>
      <div class="c-hp-bar"><div class="c-hp-fill" style="width:${xpPct}%;background:var(--gold)"></div></div>
      <div class="c-desc">${ct.desc}</div>
    `;
    card.insertAdjacentHTML('beforeend', feedSection);
    grid.appendChild(card);
  });

  // Empty slots
  const slots = G.cryptidSlots || 3;
  for (let i = G.cryptids.length; i < slots; i++) {
    const slot = document.createElement('div');
    slot.className = 'empty-slot';
    slot.innerHTML = `<div style="font-size:28px">👁</div><div>Empty Slot</div>`;
    grid.appendChild(slot);
  }
}

function renderShop() {
  const grid = document.getElementById('shop-grid');
  grid.innerHTML = '';

  const addLabel = (text) => {
    const lbl = document.createElement('div');
    lbl.className = 'shop-section-label';
    lbl.textContent = text;
    grid.appendChild(lbl);
  };

  addLabel('🌾 Seeds');
  ['wheat','sunflower','corn','moonshroom','pumpkin','mysticRoot'].forEach(key => buildShopItem(key, grid));

  // Rare seeds info (not buyable, harvest-drop only)
  addLabel('✨ Rare Seeds — Harvest Drops Only');
  const rarePanel = document.createElement('div');
  rarePanel.className = 'rare-seed-panel';
  rarePanel.innerHTML = ['glowberry','voidbloom','frostpetal'].map(k => {
    const c = CFG.crops[k];
    const seedQty = inv(k);
    return `<div class="rare-seed-row">
      <span style="font-size:20px">${c.emoji}</span>
      <span style="font-weight:700;color:var(--text)">${c.name}</span>
      <span style="color:var(--text-dim)">Sell ${c.sellPrice}💰 · Feed +${c.feedXp}xp · ${c.growTime}s</span>
      <span style="margin-left:auto;color:${seedQty>0?'var(--mystic)':'var(--text-dim)'}">${seedQty} seeds</span>
    </div>`;
  }).join('');
  grid.appendChild(rarePanel);

  addLabel('🦴 Taming Items — also drop from encounters');
  ['berries','oldLamp','nightFlower','rawMeat','cursedSeed','frozenBone',
   'carrot','shadowMoss','stormFeather','nightDew'].forEach(key => buildShopItem(key, grid));

  addLabel('🧪 Utilities');
  ['remedy','cryptidTreat','wateringCan','fertilizer','reclaimLand'].forEach(key => buildShopItem(key, grid));

  // Farm plot purchasing
  addLabel('🏗 Farm Land');
  const plotCount = G.plotCount || 4;
  const nextCost  = G.nextPlotCost || 100;
  const maxed = plotCount >= 16;
  const canAfford = G.gold >= nextCost;
  const plotCard = document.createElement('div');
  plotCard.className = 'shop-item' + (!canAfford || maxed ? ' sold-out' : '');
  plotCard.innerHTML = `
    <div class="si-emoji">🏗</div>
    <div class="si-name">Buy Farm Plot</div>
    <div class="si-desc">Expand your farm (${plotCount}/16 plots)</div>
    <div class="si-price">💰 ${maxed ? 'MAXED' : nextCost}</div>
    <div class="si-qty">Owned: ${plotCount}</div>
  `;
  if (!maxed) plotCard.addEventListener('click', () => buyPlot());
  grid.appendChild(plotCard);
}

function buyPlot() {
  const cost  = G.nextPlotCost || 100;
  const count = G.plotCount   || 4;
  if (count >= 16) { showToast('Farm is fully expanded!', 'bad'); return; }
  if (G.gold < cost) { showToast('Not enough gold!', 'bad'); return; }
  G.gold -= cost;
  G.plotCount    = count + 1;
  G.nextPlotCost = cost + 150;
  checkAchievements();
  addLog(`🏗 Purchased plot ${G.plotCount}! Next costs ${G.nextPlotCost}💰`, 'good');
  showToast(`🏗 Farm expanded to ${G.plotCount} plots!`, 'good');
  saveGame(); renderAll();
}

function renderInventory() {
  const container = document.getElementById('inv-list');
  if (!container) return;
  container.innerHTML = '';

  const groups = [
    { label: '🌾 Seeds',        keys: ['wheat','sunflower','corn','moonshroom','pumpkin','mysticRoot'] },
    { label: '✨ Rare Seeds',   keys: ['glowberry','voidbloom','frostpetal'] },
    { label: '🦴 Taming Items', keys: ['berries','oldLamp','nightFlower','rawMeat','cursedSeed','frozenBone','carrot','shadowMoss','stormFeather','nightDew'] },
    { label: '🧪 Utilities',    keys: ['remedy','cryptidTreat','wateringCan','fertilizer','reclaimLand','herbBundle'] },
  ];

  groups.forEach(g => {
    const header = document.createElement('div');
    header.className = 'section-title';
    header.style.marginBottom = '8px';
    header.textContent = g.label;
    container.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'inv-grid';
    let anyShown = false;

    g.keys.forEach(k => {
      const qty = inv(k);
      const crop = CFG.crops[k];
      // Hide rare seeds and tame items with 0 qty
      if (!qty && (crop?.rare || CFG.items[k]?.category === 'tame')) return;
      anyShown = true;
      const item = CFG.items[k];
      const emoji = item?.emoji ?? crop?.emoji ?? '❓';
      const name  = item?.name  ?? crop?.name  ?? k;
      const card = document.createElement('div');
      card.className = 'inv-card' + (qty === 0 ? ' inv-empty' : '');
      card.innerHTML = `
        <div class="inv-emoji">${emoji}</div>
        <div class="inv-name">${name}</div>
        <div class="inv-qty${qty === 0 ? ' zero' : ''}">${qty}</div>
      `;
      grid.appendChild(card);
    });

    if (!anyShown) {
      const msg = document.createElement('div');
      msg.className = 'inv-empty-msg';
      msg.textContent = 'None in bag.';
      grid.appendChild(msg);
    }
    container.appendChild(grid);
  });

  // Plot summary
  const plotDiv = document.createElement('div');
  plotDiv.innerHTML = `
    <div class="section-title" style="margin-top:12px;margin-bottom:8px">🏗 Farm Plots</div>
    <div class="inv-plot-info">
      <span>Active plots: <strong>${G.plotCount || 4}</strong> / 16</span>
      <span>Next plot cost: <strong style="color:var(--gold)">💰 ${(G.plotCount||4) >= 16 ? 'MAXED' : (G.nextPlotCost||100)}</strong></span>
    </div>
  `;
  container.appendChild(plotDiv);
}

function buildShopItem(key, parent) {
  const item = CFG.items[key];
  const qty = inv(key);
  const el = document.createElement('div');
  el.className = 'shop-item' + (G.gold < item.cost ? ' sold-out' : '');
  el.innerHTML = `
    <div class="si-emoji">${item.emoji}</div>
    <div class="si-name">${item.name}</div>
    <div class="si-desc">${item.desc ?? CFG.crops[item.cropKey]?.name ?? ''}</div>
    <div class="si-price">💰 ${item.cost}</div>
    ${item.category === 'seed' || item.category === 'tame' ? `<div class="si-qty">In bag: ${qty}</div>` : ''}
  `;
  el.addEventListener('click', () => { buyItem(key); });
  parent.appendChild(el);
}

function renderLog() {
  const stats = G.stats;
  const pl = G.playerLevel || 1;
  const px = G.playerXp || 0;
  const pxNeeded = XP_PER_LEVEL(pl);
  const pxPct = Math.min(100, Math.round((px / pxNeeded) * 100));

  const stRow = document.getElementById('stats-row');
  stRow.innerHTML = [
    ['Farmer Lv.', pl],
    ['Seed Luck', (G.seedLuck||0)],
    ['Days', stats.daysPlayed],
    ['Harvests', stats.cropsHarvested],
    ['Gold Earned', stats.goldEarned + '💰'],
    ['Cryptids', stats.cryptidsTamed],
    ['Enemies', `${stats.enemiesDefeated}/${stats.enemiesFaced}`],
    ['Forages', (stats.forageSessions||0)],
    ['Loot Found', (stats.forageLootFound||0)],
    ['Plots Lost', (stats.plotsDestroyed||0)],
    ['Reclaimed', (stats.plotsReclaimed||0)],
  ].map(([l,v]) => `<div class="stat-card"><div class="sv">${v}</div><div class="sl">${l}</div></div>`).join('');

  const xpEl = document.getElementById('player-xp-section');
  if (xpEl) xpEl.innerHTML = `
    <div style="font-size:12px;color:var(--text-dim);margin-bottom:4px">⭐ Farmer XP: ${px} / ${pxNeeded} (Lv.${pl})</div>
    <div class="player-xp-bar"><div class="player-xp-fill" style="width:${pxPct}%"></div></div>`;

  // Achievements
  const achList = document.getElementById('achievements-list');
  if (achList) {
    const achs = G.achievements || {};
    const total = Object.keys(ACHIEVEMENTS).length;
    const unlocked = Object.values(achs).filter(Boolean).length;
    const achCount = document.getElementById('ach-count');
    if (achCount) achCount.textContent = `${unlocked}/${total}`;
    achList.innerHTML = '';
    Object.entries(ACHIEVEMENTS).forEach(([key, a]) => {
      const done = !!achs[key];
      const isHidden = a.hidden && !done;
      const div = document.createElement('div');
      div.className = 'achievement-card ' + (done ? 'unlocked' : 'locked');
      div.innerHTML = `
        <span class="ach-emoji">${isHidden ? '❓' : a.emoji}</span>
        <div>
          <div class="ach-name">${isHidden ? '???' : a.name}</div>
          <div class="ach-desc">${isHidden ? 'Hidden achievement — discover it yourself!' : a.desc}</div>
        </div>
        <span class="ach-check">${done ? '✅' : '🔒'}</span>`;
      achList.appendChild(div);
    });
  }

  const list = document.getElementById('log-list');
  list.innerHTML = G.log.map(e =>
    `<div class="log-entry ${e.type}"><span class="le-time">Day ${e.day}</span> ${e.msg}</div>`
  ).join('');
}

// ============================================================
//  TAB NAVIGATION
// ============================================================
function switchTab(name) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${name}`).classList.add('active');
  document.querySelector(`.nav-btn[data-tab="${name}"]`)?.classList.add('active');
  if (name === 'cryptids')  renderWild(), renderCryptids();
  if (name === 'shop')       renderShop();
  if (name === 'inventory')  renderInventory();
  if (name === 'log')        renderLog();
  if (name === 'forest')     renderForest();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// Enemy modal buttons
document.getElementById('btn-fight').addEventListener('click', () => resolveBattle(true));
document.getElementById('btn-brace').addEventListener('click', () => resolveBattle(false));
document.getElementById('btn-enemy-close').addEventListener('click', () => {
  document.getElementById('enemy-modal').classList.add('hidden');
  renderAll();
});

// ============================================================
//  INIT
// ============================================================
renderAll();
checkAchievements();
addLog('🌾 Welcome to Cryptid Farming! Plant seeds, tame cryptids, and defend your farm.', 'event');
if (G.pendingLevelUp) showLevelUpModal();

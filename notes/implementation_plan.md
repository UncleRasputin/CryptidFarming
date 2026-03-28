# Cryptid Farming v2 — Implementation Plan

## Source of truth
See `version_2.md` for full design intent. This doc tracks how we're breaking it into phases.

---

## Phase 1 — Core Baseline Fixes (FIRST, smallest scope, no new systems)
These are simple config/state changes that everything else builds on.

- [ ] **Gold starts at 0**, player starts with **2 wheat seeds** in inventory
- [ ] **Enemies only spawn if at least 1 plot is seeded/growing/ready** (not on a totally empty farm)
- [ ] **Cryptids are rarer**: lower `encounterChance` (0.65 → 0.30), increase `encounterInterval` (50s → 90s), increase `wildDuration` (35s → 50s)
- [ ] Save key bump to `cryptidFarming_v6` (clean break from v1 state shape)

---

## Phase 2 — Inventory Tab + Plot Purchasing

### Inventory Tab (new 5th nav tab)
- Shows all held seeds, taming items, and utility items with quantities
- Replaces the cluttered seed-bar (seed bar becomes just a selector, not the source of truth display)

### Plot Purchasing
- Farm starts with **4 plots** (2×2)
- Shop has a "Buy Plot" item: starts at 100g, each purchase increases cost by 150g (100, 250, 400…)
- Max 16 plots (existing grid max)
- State: `G.plotCount` (starts 4), `G.nextPlotCost` (starts 100)
- `defState` plots array still 16 long, but only first `G.plotCount` are rendered/accessible

---

## Phase 3 — Day/Night Cycle + Weather

### Day/Night
- Days have 3 phases: **Dawn** (0-25% of day), **Day** (25-75%), **Dusk/Night** (75-100%)
- Visual: CSS class on `<body>` or `#app` — `phase-dawn`, `phase-day`, `phase-night`
- Crops grow slower at night (×0.6 mult), normal during day, slightly faster at dawn (×1.1)
- HUD shows a sun/moon icon that shifts

### Weather
- Weather states: **Clear**, **Cloudy**, **Rain**, **Storm**, **Fog**
  - Clear: normal everything
  - Cloudy: crop growth ×0.85
  - Rain: crop growth ×1.3, no enemy spawns this period
  - Storm: crop growth ×1.5 but 15% chance a ready crop wilts each tick
  - Fog: cryptid encounter chance doubles, enemy stealth (no countdown visible even w/ Mothman)
- Weather changes randomly at day transitions (weighted table)
- Shown in HUD as an icon + text

---

## Phase 4 — Cryptid Taming Gauge + New Cryptids

### Multi-interaction Taming
- `G.wildCryptid` gains a `tameProgress` field (0-100) and a `tameThreshold` (varies per cryptid, 1–4 interactions)
- Each correct item use adds progress (100 / threshold per use); tame completes at 100
- Wrong item still consumes it and sets progress back slightly (punishment)
- Visual: progress bar on the wild-encounter card
- Untamed cryptids that time out have a **20% chance to steal** from basket or inventory

### Cryptid: Planter
- New role `'planter'` — auto-plants selected seed in empty plots every N seconds (like a Bigfoot mirror)
- Candidate: `Jackalope 🐇` — small, fast, low HP/ATK, tame with `carrot`

### Plant-to-cryptid attraction
- Each crop type has an optional `attractsCryptid` field
- When that crop is growing/ready, it boosts encounter chance for that cryptid type by +20%
- Examples: moonshroom attracts willowisp, mysticRoot attracts mothman

### New cryptid ideas (from version_2.md footer + brainstorm)
- **Jackalope** 🐇 — Planter role — tame with Carrot — plants seeds auto
- **Skin-walker** 🦊 — Spy role — reveals what loot enemies carry before battle
- **Thunderbird** ⚡ — Storm-caller role — can trigger Rain weather on demand, boosts storm crops
- **Fresno Nightcrawler** 🕷 — Tender role — waters/fertilizes plots, preventing the "10-second save" penalty

---

## Phase 5 — Foraging Mini-Game

### Tab: "Forest" (5th or 6th tab)
- Top-down or card-based exploration: the player "wanders" through 5 zones per session
- Each zone card has: scenery emoji, optional loot, optional hazard
- **Hazards**: Bear 🐻, Wolf 🐺, Bees 🐝 — fight or flee
  - Fight: uses equipped cryptid(s)' ATK vs hazard HP; win = loot, lose = HP damage to cryptid
  - Flee: 60% success, costs 1 random item from inventory
- **Loot table**: seeds (common), wild berries (Bigfoot taming), rare herbs (cryptid XP items), occasional taming items
- Cooldown: forage session takes 30 real-seconds, then you're back
- Stamina: 3 forage sessions per day (resets at day change), shown in HUD or Forest tab header

### Foraging and cryptid heal
- Wild Berries found while foraging can also be used to restore 20 HP to any cryptid
- Rare herbs (new item type): give large XP to a specific cryptid

---

## Phase 6 — Enemy Overhaul

### Scaling by player level (not just day)
- Enemy ATK/HP multiplied by `1 + (playerLevel - 1) * 0.15`
- New enemies at higher levels

### Plot-Destroyer Enemy
- New enemy type: **Plot Wrecker** 💣 — rare (~15% of spawns after day 5)
- On loss: permanently destroys 1 plot (sets it to state `destroyed`, can't plant)
- Repair: buy "Reclaim Land" from shop (expensive, 300g+)

### 10-Second Crop-Save Mechanic  
- When a crop is first planted (state `seeded`), a 10s vulnerability window fires
- If a `seeded` plot isn't "tended" (click it, or have Fresno Nightcrawler auto-tend) within 10s, 
  30% chance it wilts immediately
- Visual: plot pulses red during this window
- Items: `wateringCan` (prevents wilt, drops from foraging or bought cheap), `fertilizer` (also speeds growth +10%)

### Enemies don't appear on empty farms
- `spawnEnemy()` early-exits if `G.plots.filter(p => ['seeded','growing','ready'].includes(p.state)).length === 0`

---

## New Achievements to add (Phase 1-6)
- First Forage
- Survived a Storm
- Night Farmer (harvest 5 crops at night)
- Plot Millionaire (own 16 plots)
- Master Tamer (fully tame cryptid in 1 session via rare multi-gauge)
- Lost a Plot (plot destroyed by enemy)
- Reclaimed (rebuild a destroyed plot)
- Found a Hidden Cache (foraging loot RNG)
- The Whole Herd (own 1 of every cryptid type)

---

## Implementation Order / Progress

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1 | ✅ Done | gold=0, 2 wheat seeds, rarer encounters (30%/90s/50s), enemy guard on empty farm, save key v6 |
| Phase 2 | ✅ Done | Inventory tab (Bag nav), plot purchasing (start 4, +150g each, max 16), activePlots() helper, plotMaster achievement |
| Phase 3 | ✅ Done | Day phases (dawn/day/night): growth ×0.6/1.1/1.0. Weather (clear/cloudy/rain/storm/fog): growth mults, rain stops enemies, storm wilts crops, fog doubles encounter chance. CSS body classes for visual theming. Phase+weather HUD icons. |
| Phase 4 | ✅ Done | Taming gauge (multi-step, per-cryptid tameSteps, wrong item knocks back 20%). 4 new cryptids: Jackalope (Planter, auto-plants seeds), Skin-walker (Spy, reveals enemy reward), Thunderbird (Storm-caller, passive rain proc), Fresno Nightcrawler (Tender, protects fresh seeds). 4 new taming items (carrot/shadowMoss/stormFeather/nightDew). Plant-attraction encounter weighting. Steal-on-escape when partially tamed. Save key v7. |
| Phase 5 | ✅ Done | Forest tab (🌲 nav). 8 zone types, 4 hazard types (bear/wolf/bees/snake). 3 stamina/day, 30s cooldown. Fight/flee with cryptid power. Loot: seeds, taming items, herb bundles, gold, hidden caches. Herb Bundle gives +40 XP to any cryptid. Watering Can item (tends seeded plot +20% growth). 4 new achievements: Into the Woods, Hidden Cache (💎), Seasoned Forager, Night Forager (hidden). New forage stats on Log tab. Save key v7. |
| Phase 6 | ⬜ Not started | |

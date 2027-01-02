(() => {
  // ---- DOM References ----
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const toastBanner = document.getElementById('toastBanner');
  const toastTag = document.getElementById('toastTag');
  const toastText = document.getElementById('toastText');

  const hudScore = document.getElementById('hudScore');
  const hudCombo = document.getElementById('hudCombo');
  const hudBestWrap = document.getElementById('hudBestWrap');
  const hudBest = document.getElementById('hudBest');
  const hudBestGap = document.getElementById('hudBestGap');
  const hudTimer = document.getElementById('hudTimer');
  const hudZone = document.getElementById('hudZone');
  const hudBank = document.getElementById('hudBank');
  const hudBankVal = document.getElementById('hudBankVal');

  const btnTheme = document.getElementById('btnTheme');
  const iconSun = document.getElementById('iconSun');
  const iconMoon = document.getElementById('iconMoon');
  const btnMusic = document.getElementById('btnMusic');
  const iconMusicOn = document.getElementById('iconMusicOn');
  const iconMusicOff = document.getElementById('iconMusicOff');
  const btnMute = document.getElementById('btnMute');
  const iconSoundOn = document.getElementById('iconSoundOn');
  const iconSoundOff = document.getElementById('iconSoundOff');
  const btnPause = document.getElementById('btnPause');

  const btnDash = document.getElementById('btnDash');
  const dashRingProg = document.getElementById('dashRingProg');
  const dashLabel = document.getElementById('dashLabel');
  const DASH_CIRC = 2 * Math.PI * 35; // ~219.91

  const overlayTitle = document.getElementById('overlayTitle');
  const titleHint = document.getElementById('titleHint');
  const overlayHelp = document.getElementById('overlayHelp');
  const overlaySkins = document.getElementById('overlaySkins');
  const overlayMissions = document.getElementById('overlayMissions');
  const overlayStats = document.getElementById('overlayStats');
  const overlayPause = document.getElementById('overlayPause');
  const overlayGameOver = document.getElementById('overlayGameOver');

  const dailyMeta = document.getElementById('dailyMeta');
  const dailyGoalText = document.getElementById('dailyGoalText');
  const dailyStreakBadge = document.getElementById('dailyStreakBadge');

  const btnStart = document.getElementById('btnStart');
  const btnOpenHelp = document.getElementById('btnOpenHelp');
  const btnPauseHelp = document.getElementById('btnPauseHelp');
  const btnCloseHelp = document.getElementById('btnCloseHelp');
  const btnOpenSkins = document.getElementById('btnOpenSkins');
  const btnCloseSkins = document.getElementById('btnCloseSkins');
  const tabSkins = document.getElementById('tabSkins');
  const tabUpgrades = document.getElementById('tabUpgrades');
  const upgradeGrid = document.getElementById('upgradeGrid');
  const btnOpenMissions = document.getElementById('btnOpenMissions');
  const btnCloseMissions = document.getElementById('btnCloseMissions');
  const btnOpenStats = document.getElementById('btnOpenStats');
  const btnCloseStats = document.getElementById('btnCloseStats');
  const tabStats = document.getElementById('tabStats');
  const tabMedals = document.getElementById('tabMedals');
  const statsGrid = document.getElementById('statsGrid');
  const medalGrid = document.getElementById('medalGrid');
  const statsStreakPill = document.getElementById('statsStreakPill');
  const equippedDot = document.getElementById('equippedDot');
  const missionDot = document.getElementById('missionDot');
  const skinGrid = document.getElementById('skinGrid');
  const skinsBankVal = document.getElementById('skinsBankVal');
  const missionList = document.getElementById('missionList');
  const missionsBankVal = document.getElementById('missionsBankVal');

  const btnResume = document.getElementById('btnResume');
  const btnRestartPaused = document.getElementById('btnRestartPaused');
  const btnQuitToTitle = document.getElementById('btnQuitToTitle');
  const btnRetry = document.getElementById('btnRetry');
  const btnShareScore = document.getElementById('btnShareScore');
  const btnGoSkins = document.getElementById('btnGoSkins');
  const btnGoHome = document.getElementById('btnGoHome');
  const modePills = Array.from(document.querySelectorAll('.mode-pill'));

  const badgeNewBest = document.getElementById('badgeNewBest');
  const goEyebrow = document.getElementById('goEyebrow');
  const goScore = document.getElementById('goScore');
  const goBestGap = document.getElementById('goBestGap');
  const goEarned = document.getElementById('goEarned');
  const goShards = document.getElementById('goShards');
  const goGrazes = document.getElementById('goGrazes');
  const goCombo = document.getElementById('goCombo');
  const goStat4Label = document.getElementById('goStat4Label');
  const goStat4Val = document.getElementById('goStat4Val');

  const titleRankLabel = document.getElementById('titleRankLabel');
  const titleXpText = document.getElementById('titleXpText');
  const titleRankFill = document.getElementById('titleRankFill');
  const btnDailyGift = document.getElementById('btnDailyGift');
  const giftDot = document.getElementById('giftDot');
  const overlayDailyGift = document.getElementById('overlayDailyGift');
  const giftStreakBadge = document.getElementById('giftStreakBadge');
  const giftGrid = document.getElementById('giftGrid');
  const btnClaimGift = document.getElementById('btnClaimGift');
  const btnCloseGift = document.getElementById('btnCloseGift');
  const goRankLabel = document.getElementById('goRankLabel');
  const goXpGain = document.getElementById('goXpGain');
  const goRankFill = document.getElementById('goRankFill');
  const goNextGoal = document.getElementById('goNextGoal');
  const goNextGoalText = document.getElementById('goNextGoalText');
  const btnNextGoalAct = document.getElementById('btnNextGoalAct');
  const tutBanner = document.getElementById('tutBanner');
  const tutStepTag = document.getElementById('tutStepTag');
  const tutStepText = document.getElementById('tutStepText');
  const btnSkipTut = document.getElementById('btnSkipTut');
  const btnReplayTut = document.getElementById('btnReplayTut');

  // ---- Persistent Storage ----
  const STORE = {
    bestClassic: 'drift_mobile_best_classic_v1',
    bestRush: 'drift_mobile_best_rush_v1',
    bestZen: 'drift_mobile_best_zen_v1',
    bestDaily: 'drift_mobile_best_daily_v1',
    bank: 'drift_bank_shards_v1',
    unlocked: 'drift_unlocked_skins_v1',
    skin: 'drift_equipped_skin_v1',
    upgrades: 'drift_upgrades_v1',
    stats: 'drift_stats_v1',
    medals: 'drift_medals_v1',
    daily: 'drift_daily_v1',
    xp: 'drift_xp_v1',
    login: 'drift_login_v1',
    missions: 'drift_missions_v1',
    theme: 'drift_mobile_theme_v1',
    muted: 'drift_mobile_muted_v1',
    musicMuted: 'drift_music_muted_v1',
    seenGuide: 'drift_seen_guide_v1',
    seenTut: 'drift_seen_tut_v1',
  };

  function safeGet(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, String(val)); } catch (_) {}
  }

  let mode = 'classic'; // 'classic' | 'rush' | 'zen' | 'daily'
  const bestByMode = {
    classic: Math.max(0, parseInt(safeGet(STORE.bestClassic, '0'), 10) || 0),
    rush: Math.max(0, parseInt(safeGet(STORE.bestRush, '0'), 10) || 0),
    zen: Math.max(0, parseInt(safeGet(STORE.bestZen, '0'), 10) || 0),
    daily: Math.max(0, parseInt(safeGet(STORE.bestDaily, '0'), 10) || 0),
  };
  let bankShards = Math.max(0, parseInt(safeGet(STORE.bank, '0'), 10) || 0);

  // ---- Daily Challenge & Streak ----
  function getDateKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function hashDateSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  const DAILY_KEY = getDateKey(0);
  const DAILY_TARGET = 700 + (hashDateSeed(DAILY_KEY) % 5) * 150;
  const DAILY_REWARD = 100;
  let dailyRngState = 1;
  function dailyRand() {
    dailyRngState = (Math.imul(dailyRngState, 1664525) + 1013904223) >>> 0;
    return dailyRngState / 0x100000000;
  }
  let dailyState = { lastClaimed: '', streak: 0, bestStreak: 0 };
  try {
    const parsed = JSON.parse(safeGet(STORE.daily, 'null'));
    if (parsed && typeof parsed === 'object') {
      dailyState = {
        lastClaimed: typeof parsed.lastClaimed === 'string' ? parsed.lastClaimed : '',
        streak: Math.max(0, parseInt(parsed.streak, 10) || 0),
        bestStreak: Math.max(0, parseInt(parsed.bestStreak, 10) || 0),
      };
    }
  } catch (_) {}
  function saveDaily() {
    safeSet(STORE.daily, JSON.stringify(dailyState));
  }
  function getDisplayStreak() {
    if (dailyState.lastClaimed === DAILY_KEY || dailyState.lastClaimed === getDateKey(-1)) {
      return dailyState.streak;
    }
    return 0;
  }
  function syncDailyUI() {
    const claimed = dailyState.lastClaimed === DAILY_KEY;
    const streak = getDisplayStreak();
    dailyMeta.classList.toggle('hidden', mode !== 'daily');
    dailyGoalText.textContent = claimed
      ? `Done today · Target ${DAILY_TARGET} pts`
      : `Target: ${DAILY_TARGET} pts · +${DAILY_REWARD} ◆`;
    dailyStreakBadge.textContent = `🔥 ${streak}d`;
    statsStreakPill.textContent = `${streak}d streak`;
  }

  // ---- Pilot Level & Rank XP ----
  let totalXp = Math.max(0, parseInt(safeGet(STORE.xp, '0'), 10) || 0);
  function xpNeededForLevel(lvl) {
    return 300 + (lvl - 1) * 180 + Math.pow(lvl - 1, 2) * 35;
  }
  function getRankTitle(lvl) {
    if (lvl >= 15) return 'APEX';
    if (lvl >= 10) return 'ACE';
    if (lvl >= 6) return 'PHANTOM';
    if (lvl >= 3) return 'DRIFTER';
    return 'ROOKIE';
  }
  function getRankInfo(xpVal = totalXp) {
    let lvl = 1;
    let rem = Math.max(0, xpVal);
    while (rem >= xpNeededForLevel(lvl)) {
      rem -= xpNeededForLevel(lvl);
      lvl += 1;
    }
    const need = xpNeededForLevel(lvl);
    return { level: lvl, rank: getRankTitle(lvl), cur: rem, need, pct: Math.min(100, Math.round((rem / need) * 100)) };
  }
  function syncRankUI() {
    const info = getRankInfo();
    if (titleRankLabel) titleRankLabel.textContent = `LV ${info.level} · ${info.rank}`;
    if (titleXpText) titleXpText.textContent = `${info.cur} / ${info.need} XP`;
    if (titleRankFill) titleRankFill.style.width = `${info.pct}%`;
  }
  function awardRunXp(finalScore) {
    const prev = getRankInfo();
    const raw = Math.round(
      Math.min(120, finalScore * 0.015) +
      shardsCollected * 2 +
      grazes * 2 +
      gatesCleared * 8 +
      wavesCleared * 15 +
      Math.min(45, runTime * 0.5)
    );
    const gained = runTime >= 2 || finalScore > 0 ? Math.max(10, raw) : 5;
    totalXp += gained;
    safeSet(STORE.xp, totalXp);
    const next = getRankInfo();
    let levelBonus = 0;
    if (next.level > prev.level) {
      for (let l = prev.level + 1; l <= next.level; l++) {
        levelBonus += 25 + Math.min(100, (l - 1) * 10);
      }
      bankShards += levelBonus;
      runBankEarned += levelBonus;
      safeSet(STORE.bank, bankShards);
      AudioSys.fanfare();
      HapticsSys.tap('medium');
      showToast(`LEVEL ${next.level}!`, `${next.rank} · +${levelBonus} ◆ bonus`);
    }
    syncRankUI();
    return { gained, info: next, leveledUp: next.level > prev.level, levelBonus };
  }

  // ---- 7-Day Daily Login Gift ----
  const GIFT_REWARDS = [25, 40, 60, 80, 100, 125, 250];
  let loginState = { day: 0, lastClaim: '' };
  try {
    const parsed = JSON.parse(safeGet(STORE.login, 'null'));
    if (parsed && typeof parsed === 'object') {
      loginState = {
        day: Math.max(0, Math.min(7, parseInt(parsed.day, 10) || 0)),
        lastClaim: typeof parsed.lastClaim === 'string' ? parsed.lastClaim : '',
      };
    }
  } catch (_) {}
  function saveLogin() {
    safeSet(STORE.login, JSON.stringify(loginState));
  }
  function getGiftStatus() {
    if (loginState.lastClaim === DAILY_KEY) {
      const current = Math.max(1, loginState.day || 1);
      return { canClaim: false, targetDay: current, reward: GIFT_REWARDS[current - 1], claimedCount: current };
    }
    const wasYesterday = loginState.lastClaim === getDateKey(-1) && loginState.day >= 1;
    const targetDay = wasYesterday ? ((loginState.day % 7) + 1) : 1;
    return { canClaim: true, targetDay, reward: GIFT_REWARDS[targetDay - 1], claimedCount: targetDay - 1 };
  }
  function syncGiftUI() {
    const st = getGiftStatus();
    if (giftDot) giftDot.classList.toggle('hidden', !st.canClaim);
    if (btnDailyGift) btnDailyGift.classList.toggle('ready', st.canClaim);
  }
  function renderGiftSheet() {
    const st = getGiftStatus();
    if (giftStreakBadge) giftStreakBadge.textContent = `Day ${st.targetDay} / 7`;
    if (giftGrid) {
      giftGrid.innerHTML = '';
      for (let d = 1; d <= 7; d++) {
        const div = document.createElement('div');
        const isClaimed = d <= st.claimedCount;
        const isToday = st.canClaim && d === st.targetDay;
        div.className = `gift-day${d === 7 ? ' day-7' : ''}${isClaimed ? ' claimed' : ''}${isToday ? ' today' : ''}`;
        div.innerHTML = `<span class="gift-day-num">DAY ${d}</span><span class="gift-day-val">${isClaimed ? '✓ DONE' : `+${GIFT_REWARDS[d - 1]} ◆`}</span>`;
        giftGrid.appendChild(div);
      }
    }
    if (btnClaimGift) {
      btnClaimGift.disabled = !st.canClaim;
      btnClaimGift.textContent = st.canClaim ? `CLAIM +${st.reward} ◆` : 'COME BACK TOMORROW';
    }
  }
  function claimDailyGift() {
    const st = getGiftStatus();
    if (!st.canClaim) return;
    loginState = { day: st.targetDay, lastClaim: DAILY_KEY };
    saveLogin();
    bankShards += st.reward;
    safeSet(STORE.bank, bankShards);
    AudioSys.fanfare();
    HapticsSys.tap('medium');
    showToast(`DAY ${st.targetDay} GIFT`, `+${st.reward} ◆ claimed!`);
    syncBankUI();
    syncGiftUI();
    renderGiftSheet();
  }

  // ---- Permanent Upgrades Shop ----
  const UPGRADES = [
    { id: 'dash', name: 'Quick Dash', sub: 'Shorter dash cooldown (-0.06s/lv)', costs: [120, 260, 480, 820, 1300] },
    { id: 'power', name: 'Power Cell', sub: 'Longer Magnet & Slow-Mo (+0.6s/lv)', costs: [120, 260, 480, 820, 1300] },
    { id: 'overdrive', name: 'Overdrive Core', sub: 'Faster Overdrive fill (+10%/lv)', costs: [150, 320, 580, 960, 1500] },
    { id: 'shield', name: 'Start Shield', sub: 'Begin every run with a 1-hit shield', costs: [450] },
  ];
  let upgradeLevels = { dash: 0, power: 0, overdrive: 0, shield: 0 };
  try {
    const parsed = JSON.parse(safeGet(STORE.upgrades, 'null'));
    if (parsed && typeof parsed === 'object') {
      for (const u of UPGRADES) {
        upgradeLevels[u.id] = Math.max(0, Math.min(u.costs.length, parseInt(parsed[u.id], 10) || 0));
      }
    }
  } catch (_) {}
  function saveUpgrades() {
    safeSet(STORE.upgrades, JSON.stringify(upgradeLevels));
  }
  function getDashCooldownMax() {
    if (feverTimer > 0) return Math.max(0.36, 0.55 - upgradeLevels.dash * 0.038);
    return Math.max(0.62, 0.98 - upgradeLevels.dash * 0.06);
  }
  function getPowerBonus() {
    return upgradeLevels.power * 0.6;
  }
  function getOverdriveMult() {
    return 1 + upgradeLevels.overdrive * 0.10;
  }
  function hasStartShield() {
    return mode === 'zen' || upgradeLevels.shield > 0;
  }

  // ---- Lifetime Personal Records & Stats ----
  let stats = {
    games: 0, totalShards: 0, totalGrazes: 0, totalShatters: 0,
    gatesCleared: 0, wavesCleared: 0, bestZone: 1, totalSec: 0,
  };
  try {
    const parsed = JSON.parse(safeGet(STORE.stats, 'null'));
    if (parsed && typeof parsed === 'object') {
      for (const k of Object.keys(stats)) {
        stats[k] = Math.max(k === 'bestZone' ? 1 : 0, parseInt(parsed[k], 10) || (k === 'bestZone' ? 1 : 0));
      }
    }
  } catch (_) {}
  function saveStats() {
    safeSet(STORE.stats, JSON.stringify(stats));
  }

  // ---- Achievements / Medals (10 Unlockable Badges) ----
  const MEDALS = [
    { id: 'first_spark', icon: '✦', title: 'First Spark', sub: 'Collect 10 total shards', reward: 25, check: (r) => stats.totalShards + (r ? shardsCollected : 0) >= 10 },
    { id: 'shard_hunter', icon: '◆', title: 'Shard Hunter', sub: 'Collect 150 total shards', reward: 60, check: (r) => stats.totalShards + (r ? shardsCollected : 0) >= 150 },
    { id: 'close_call', icon: '⚡', title: 'Close Call', sub: 'Score 10 total grazes', reward: 30, check: (r) => stats.totalGrazes + (r ? grazes : 0) >= 10 },
    { id: 'daredevil', icon: '★', title: 'Daredevil', sub: 'Score 50 total grazes', reward: 75, check: (r) => stats.totalGrazes + (r ? grazes : 0) >= 50 },
    { id: 'combo_8', icon: '▲', title: 'Overdriver', sub: 'Reach a ×8 combo', reward: 40, check: () => maxCombo >= 8 },
    { id: 'demolition', icon: '✸', title: 'Demolition', sub: 'Shatter 10 hazards', reward: 50, check: (r) => stats.totalShatters + (r ? shatters : 0) >= 10 },
    { id: 'gate_runner', icon: '◫', title: 'Gate Runner', sub: 'Clear 10 Risk Gates', reward: 50, check: (r) => stats.gatesCleared + (r ? gatesCleared : 0) >= 10 },
    { id: 'wave_survivor', icon: '◈', title: 'Wave Survivor', sub: 'Clear 3 Swarm Waves', reward: 60, check: (r) => stats.wavesCleared + (r ? wavesCleared : 0) >= 3 },
    { id: 'zone_5', icon: '◉', title: 'Zone Explorer', sub: 'Reach Zone 5 in Classic', reward: 75, check: (r) => Math.max(stats.bestZone, (r && mode === 'classic') ? zone : 1) >= 5 },
    { id: 'dedicated', icon: '☀', title: 'Dedicated', sub: 'Reach a 3-day Daily streak', reward: 100, check: () => dailyState.bestStreak >= 3 },
  ];
  let unlockedMedals = [];
  try {
    const parsed = JSON.parse(safeGet(STORE.medals, '[]'));
    if (Array.isArray(parsed)) unlockedMedals = parsed;
  } catch (_) {}
  function saveMedals() {
    safeSet(STORE.medals, JSON.stringify(unlockedMedals));
  }
  function checkMedals(includeCurrentRun = true) {
    let anyNew = false;
    for (const m of MEDALS) {
      if (unlockedMedals.includes(m.id)) continue;
      if (m.check(includeCurrentRun)) {
        unlockedMedals.push(m.id);
        bankShards += m.reward;
        runBankEarned += m.reward;
        safeSet(STORE.bank, bankShards);
        AudioSys.fanfare();
        HapticsSys.tap('medium');
        showToast('MEDAL', `${m.title} (+${m.reward} ◆)`);
        anyNew = true;
      }
    }
    if (anyNew) {
      saveMedals();
      syncBankUI();
    }
  }

  // ---- Portal Lifecycle Hooks (ready for CrazyGames / Poki / AdMob) ----
  const PortalHooks = {
    call(name, ...args) {
      try {
        if (window.DriftHooks && typeof window.DriftHooks[name] === 'function') {
          window.DriftHooks[name](...args);
        }
      } catch (_) {}
    },
  };

  // ---- Unlockable Orb Styles ----
  const SKINS = [
    { id: 'ivory', name: 'Ivory', sub: 'Classic minimal orb', cost: 0, darkColor: '#f3f5fa', lightColor: '#1b2232', trail: null, fx: 'ribbon' },
    { id: 'ember', name: 'Ember', sub: 'Warm coral spark trail', cost: 60, darkColor: '#ff7a59', lightColor: '#e04f33', trail: '#ff9671', fx: 'sparks' },
    { id: 'mint', name: 'Mint', sub: 'Crisp seafoam ribbon', cost: 150, darkColor: '#2dd4bf', lightColor: '#0d9488', trail: '#5eead4', fx: 'ribbon' },
    { id: 'solar', name: 'Solar', sub: 'Amber diamond wake', cost: 300, darkColor: '#fbbf24', lightColor: '#d97706', trail: '#fde68a', fx: 'diamonds' },
    { id: 'ghost', name: 'Ghost', sub: 'Pulsing halo afterimages', cost: 500, darkColor: '#e2e8f0', lightColor: '#334155', trail: '#94a3b8', fx: 'halo' },
  ];

  let unlockedSkins = ['ivory'];
  try {
    const parsed = JSON.parse(safeGet(STORE.unlocked, '["ivory"]'));
    if (Array.isArray(parsed) && parsed.length) unlockedSkins = parsed;
  } catch (_) {}
  if (!unlockedSkins.includes('ivory')) unlockedSkins.push('ivory');
  let equippedSkin = safeGet(STORE.skin, 'ivory');
  if (!unlockedSkins.includes(equippedSkin)) equippedSkin = 'ivory';

  function getActiveSkin() {
    return SKINS.find(s => s.id === equippedSkin) || SKINS[0];
  }

  // ---- Rotating Mini-Missions ----
  const MISSION_POOL = [
    { id: 'sh_run_10', title: 'Collect 10 shards in one run', type: 'runShards', target: 10, reward: 30 },
    { id: 'sh_run_22', title: 'Collect 22 shards in one run', type: 'runShards', target: 22, reward: 55 },
    { id: 'gr_run_6', title: 'Score 6 grazes in one run', type: 'runGrazes', target: 6, reward: 35 },
    { id: 'gr_run_14', title: 'Score 14 grazes in one run', type: 'runGrazes', target: 14, reward: 60 },
    { id: 'combo_6', title: 'Reach a x6 combo', type: 'maxCombo', target: 6, reward: 40 },
    { id: 'combo_10', title: 'Reach max x10 combo', type: 'maxCombo', target: 10, reward: 75 },
    { id: 'overdrive_1', title: 'Ignite Overdrive once', type: 'overdrives', target: 1, reward: 35 },
    { id: 'shatter_3', title: 'Dash-shatter 3 hazards in Overdrive', type: 'shatters', target: 3, reward: 65 },
    { id: 'zone_3', title: 'Reach Zone 3 in Classic', type: 'zone', target: 3, reward: 50 },
    { id: 'score_900', title: 'Score 900 points in one run', type: 'score', target: 900, reward: 45 },
    { id: 'score_2200', title: 'Score 2,200 points in one run', type: 'score', target: 2200, reward: 70 },
    { id: 'sh_total_35', title: 'Collect 35 shards across runs', type: 'totalShards', target: 35, reward: 50 },
    { id: 'gr_total_20', title: 'Score 20 grazes across runs', type: 'totalGrazes', target: 20, reward: 50 },
  ];

  let activeMissions = [];
  function loadMissions() {
    try {
      const saved = JSON.parse(safeGet(STORE.missions, 'null'));
      if (Array.isArray(saved) && saved.length === 3) {
        activeMissions = saved;
        return;
      }
    } catch (_) {}
    activeMissions = [
      { id: 'sh_run_10', prog: 0 },
      { id: 'gr_run_6', prog: 0 },
      { id: 'overdrive_1', prog: 0 },
    ];
    saveMissions();
  }
  function saveMissions() {
    safeSet(STORE.missions, JSON.stringify(activeMissions));
  }
  function pickReplacementMission(excludeIds) {
    const candidates = MISSION_POOL.filter(m => !excludeIds.includes(m.id));
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || MISSION_POOL[0];
    return { id: chosen.id, prog: 0 };
  }
  loadMissions();

  // ---- Toast Queue ----
  let toastQueue = [];
  let toastActiveUntil = 0;
  let toastTimerId = null;
  function clearToasts() {
    toastQueue = [];
    toastActiveUntil = 0;
    if (toastTimerId !== null) {
      clearTimeout(toastTimerId);
      toastTimerId = null;
    }
    toastBanner.classList.add('hidden');
  }
  function showToast(tag, text, dur = 2100) {
    toastQueue.push({ tag, text, dur });
    drainToast();
  }
  function drainToast() {
    const now = performance.now();
    if (now < toastActiveUntil || toastQueue.length === 0) return;
    const item = toastQueue.shift();
    toastTag.textContent = item.tag;
    toastText.textContent = item.text;
    toastBanner.classList.remove('hidden');
    // Force reflow to replay animation
    void toastBanner.offsetWidth;
    toastBanner.style.animation = 'none';
    void toastBanner.offsetWidth;
    toastBanner.style.animation = '';
    toastActiveUntil = now + item.dur;
    if (toastTimerId !== null) clearTimeout(toastTimerId);
    toastTimerId = setTimeout(() => {
      toastTimerId = null;
      if (performance.now() >= toastActiveUntil - 10) {
        toastBanner.classList.add('hidden');
        drainToast();
      }
    }, item.dur + 20);
  }

  // ---- Theme ----
  let theme = safeGet(STORE.theme, 'dark');
  let palette = {};

  function applyTheme(next) {
    theme = next === 'light' ? 'light' : 'dark';
    safeSet(STORE.theme, theme);
    document.documentElement.setAttribute('data-theme', theme);
    iconSun.classList.toggle('hidden', theme === 'light');
    iconMoon.classList.toggle('hidden', theme !== 'light');

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f1ea' : '#141821');

    if (theme === 'light') {
      palette = {
        bgInner: '#fbfaf6',
        bgOuter: '#ece6da',
        dot: 'rgba(27, 34, 50, 0.08)',
        player: '#1b2232',
        playerEye: '#fbfaf6',
        trail: 'rgba(27, 34, 50, 0.18)',
        dashRing: 'rgba(27, 34, 50, 0.36)',
        gem: '#e5940c',
        gemGlow: 'rgba(245, 158, 11, 0.24)',
        gemCore: '#fef3c7',
        superGem: '#ea580c',
        hazard: '#dc4540',
        hazardSoft: 'rgba(220, 69, 64, 0.18)',
        sweeper: '#c23638',
        sweeperTele: 'rgba(220, 69, 64, 0.36)',
        seeker: '#a33a5e',
        nova: '#e11d48',
        shield: '#0d9488',
        shieldGlow: 'rgba(13, 148, 136, 0.22)',
        slow: '#2563eb',
        slowGlow: 'rgba(37, 99, 235, 0.20)',
        slowWash: 'rgba(37, 99, 235, 0.06)',
        magnet: '#d97706',
        magnetGlow: 'rgba(217, 119, 6, 0.22)',
        emp: '#7c3aed',
        empGlow: 'rgba(124, 58, 237, 0.22)',
        gold: '#b45309',
        goldGlow: 'rgba(251, 191, 36, 0.32)',
        gate: '#0284c7',
        gateSoft: 'rgba(2, 132, 199, 0.14)',
        feverWash: 'rgba(245, 158, 11, 0.09)',
        graze: '#d97706',
        ring: 'rgba(27, 34, 50, 0.14)',
        zoneTints: ['rgba(0,0,0,0)', 'rgba(99,102,241,0.045)', 'rgba(225,29,72,0.045)', 'rgba(13,148,136,0.05)', 'rgba(217,119,6,0.055)'],
      };
    } else {
      palette = {
        bgInner: '#1b202b',
        bgOuter: '#12151c',
        dot: 'rgba(243, 245, 250, 0.065)',
        player: '#f3f5fa',
        playerEye: '#141821',
        trail: 'rgba(243, 245, 250, 0.18)',
        dashRing: 'rgba(243, 245, 250, 0.44)',
        gem: '#fbbf24',
        gemGlow: 'rgba(251, 191, 36, 0.22)',
        gemCore: '#fffbeb',
        superGem: '#fb923c',
        hazard: '#ff5d5d',
        hazardSoft: 'rgba(255, 93, 93, 0.20)',
        sweeper: '#ff4d61',
        sweeperTele: 'rgba(255, 93, 93, 0.36)',
        seeker: '#f06292',
        nova: '#fb7185',
        shield: '#2dd4bf',
        shieldGlow: 'rgba(45, 212, 191, 0.24)',
        slow: '#60a5fa',
        slowGlow: 'rgba(96, 165, 250, 0.22)',
        slowWash: 'rgba(96, 165, 250, 0.08)',
        magnet: '#fbbf24',
        magnetGlow: 'rgba(251, 191, 36, 0.24)',
        emp: '#a78bfa',
        empGlow: 'rgba(167, 139, 250, 0.24)',
        gold: '#fde68a',
        goldGlow: 'rgba(253, 230, 138, 0.30)',
        gate: '#38bdf8',
        gateSoft: 'rgba(56, 189, 248, 0.14)',
        feverWash: 'rgba(251, 191, 36, 0.08)',
        graze: '#fcd34d',
        ring: 'rgba(243, 245, 250, 0.14)',
        zoneTints: ['rgba(0,0,0,0)', 'rgba(99,102,241,0.08)', 'rgba(244,63,94,0.08)', 'rgba(45,212,191,0.075)', 'rgba(251,191,36,0.08)'],
      };
    }

    syncEquippedDot();
    try {
      if (window.DriftAndroid && window.DriftAndroid.setTheme) {
        window.DriftAndroid.setTheme(theme);
      }
    } catch (_) {}
  }

  function syncEquippedDot() {
    const sk = getActiveSkin();
    equippedDot.style.background = theme === 'light' ? sk.lightColor : sk.darkColor;
  }

  // ---- Haptics ----
  const HapticsSys = {
    tap(kind = 'light') {
      try {
        if (window.DriftAndroid && window.DriftAndroid.haptic) {
          window.DriftAndroid.haptic(kind);
          return;
        }
        if (navigator.vibrate) {
          navigator.vibrate(kind === 'heavy' ? 40 : kind === 'medium' ? 18 : 8);
        }
      } catch (_) {}
    },
  };

  // ---- Procedural Web Audio Synth ----
  const AudioSys = {
    ctx: null,
    muted: safeGet(STORE.muted, '0') === '1',
    ensure() {
      if (this.muted) return null;
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
        }
        if (this.ctx.state === 'suspended') {
          const p = this.ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
        return this.ctx;
      } catch (_) {
        return null;
      }
    },
    suspend() {
      try {
        if (this.ctx && this.ctx.state === 'running' && typeof this.ctx.suspend === 'function') {
          const p = this.ctx.suspend();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (_) {}
    },
    resume() {
      if (this.muted) return;
      try {
        if (this.ctx && this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
          const p = this.ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (_) {}
    },
    tone(freq, dur, type = 'sine', vol = 0.09, slideTo = null, delay = 0) {
      try {
        const ac = this.ensure();
        if (!ac || ac.state === 'closed') return;
        const safeFreq = Math.max(40, Math.min(8000, Number(freq) || 440));
        const safeDur = Math.max(0.02, Math.min(1.5, Number(dur) || 0.1));
        const safeVol = Math.max(0.001, Math.min(0.4, Number(vol) || 0.08));
        const safeDelay = Math.max(0, Number(delay) || 0);
        const t0 = ac.currentTime + safeDelay;
        if (!Number.isFinite(t0)) return;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(safeFreq, t0);
        if (slideTo !== null) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, Math.min(8000, Number(slideTo) || safeFreq)), t0 + safeDur);
        }
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(safeVol, t0 + Math.min(0.012, safeDur * 0.4));
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + safeDur);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.onended = () => {
          try { osc.disconnect(); } catch (_) {}
          try { gain.disconnect(); } catch (_) {}
        };
        osc.start(t0);
        osc.stop(t0 + safeDur + 0.02);
      } catch (_) {}
    },
    pickup(combo, isSuper = false) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      const base = scale[Math.min(scale.length - 1, Math.max(0, combo - 1))];
      this.tone(base, 0.16, 'triangle', 0.10, base * 1.04);
      this.tone(base * 1.5, 0.12, 'sine', 0.05, null, 0.025);
      if (isSuper) this.tone(base * 2, 0.18, 'sine', 0.06, null, 0.05);
    },
    graze(chain) {
      const f = Math.min(1800, 880 + chain * 110);
      this.tone(f, 0.09, 'sine', 0.055, f * 1.38);
    },
    dash() {
      this.tone(270, 0.14, 'triangle', 0.085, 115);
      this.tone(540, 0.08, 'sine', 0.04, 240);
    },
    shatter() {
      this.tone(360, 0.15, 'sawtooth', 0.075, 140);
      this.tone(720, 0.12, 'triangle', 0.06, 1120, 0.01);
    },
    overdrive() {
      this.tone(392, 0.22, 'triangle', 0.09);
      this.tone(523.25, 0.22, 'triangle', 0.09, null, 0.055);
      this.tone(659.25, 0.25, 'triangle', 0.09, null, 0.11);
      this.tone(783.99, 0.36, 'sine', 0.1, null, 0.165);
    },
    zoneUp() {
      this.tone(440, 0.18, 'sine', 0.07);
      this.tone(659.25, 0.24, 'triangle', 0.08, null, 0.07);
    },
    fanfare() {
      this.tone(523.25, 0.16, 'triangle', 0.08);
      this.tone(659.25, 0.16, 'triangle', 0.08, null, 0.06);
      this.tone(783.99, 0.16, 'triangle', 0.08, null, 0.12);
      this.tone(1046.5, 0.34, 'sine', 0.09, null, 0.18);
    },
    powerup(kind) {
      if (kind === 'shield') {
        this.tone(440, 0.18, 'triangle', 0.08);
        this.tone(554.37, 0.18, 'triangle', 0.07, null, 0.05);
        this.tone(659.25, 0.25, 'sine', 0.08, null, 0.1);
      } else if (kind === 'magnet') {
        this.tone(587.33, 0.16, 'triangle', 0.08, 880);
        this.tone(880, 0.22, 'sine', 0.07, 1174.66, 0.06);
      } else if (kind === 'emp') {
        this.tone(520, 0.34, 'sawtooth', 0.08, 68);
        this.tone(1040, 0.24, 'triangle', 0.06, 220, 0.02);
      } else if (kind === 'gold') {
        this.tone(587.33, 0.14, 'triangle', 0.08);
        this.tone(880, 0.18, 'sine', 0.08, null, 0.05);
        this.tone(1174.66, 0.28, 'sine', 0.08, null, 0.1);
      } else {
        this.tone(659.25, 0.2, 'sine', 0.08, 392);
        this.tone(493.88, 0.28, 'triangle', 0.06, 261.63, 0.06);
      }
    },
    gate() {
      this.tone(523.25, 0.12, 'sine', 0.07);
      this.tone(783.99, 0.18, 'triangle', 0.08, 1046.5, 0.04);
    },
    wave() {
      this.tone(220, 0.25, 'sawtooth', 0.06, 330);
      this.tone(330, 0.32, 'triangle', 0.06, 440, 0.12);
    },
    shieldBreak() {
      this.tone(420, 0.22, 'sawtooth', 0.07, 110);
      this.tone(880, 0.18, 'triangle', 0.06, 220);
    },
    hit() {
      this.tone(180, 0.28, 'sawtooth', 0.10, 52);
      this.tone(110, 0.34, 'triangle', 0.12, 42, 0.02);
    },
    click() {
      this.tone(600, 0.045, 'sine', 0.04, 720);
    },
    musicMuted: safeGet(STORE.musicMuted, '0') === '1',
    musicStep: 0,
    musicTimer: 0,
    tickMusic(dt) {
      if (this.muted || this.musicMuted || state !== 'playing') return;
      const bpm = clamp(102 + (zone - 1) * 6 + (feverTimer > 0 ? 16 : 0), 96, 136);
      const stepDur = 60 / bpm / 2; // 8th-note groove
      this.musicTimer -= dt;
      if (this.musicTimer > 0) return;
      this.musicTimer = stepDur;
      const s = this.musicStep % 16;
      this.musicStep += 1;
      const bass = [130.81, 0, 130.81, 0, 146.83, 0, 164.81, 0, 110.0, 0, 110.0, 0, 130.81, 0, 146.83, 0];
      const arp = [261.63, 329.63, 392.0, 523.25, 293.66, 392.0, 440.0, 587.33, 220.0, 261.63, 329.63, 440.0, 261.63, 329.63, 392.0, 659.25];
      if (bass[s] > 0) {
        this.tone(bass[s], stepDur * 1.4, 'sine', 0.028);
      }
      if (s % 2 === 1 || feverTimer > 0) {
        this.tone(arp[s] * (feverTimer > 0 ? 1.5 : 1), stepDur * 0.72, 'triangle', feverTimer > 0 ? 0.022 : 0.014);
      }
    },
  };

  function syncMuteIcons() {
    iconSoundOn.classList.toggle('hidden', AudioSys.muted);
    iconSoundOff.classList.toggle('hidden', !AudioSys.muted);
    iconMusicOn.classList.toggle('hidden', AudioSys.musicMuted || AudioSys.muted);
    iconMusicOff.classList.toggle('hidden', !AudioSys.musicMuted && !AudioSys.muted);
  }
  syncMuteIcons();
  applyTheme(theme);

  // ---- Canvas Sizing ----
  let W = 390;
  let H = 844;
  let dpr = 1;

  let hasTouchInput = false;
  function isLandscapeDesktop() {
    // Collapse thumb zone on wide landscape desktop/portal iframes (e.g. 800x450, 1280x720)
    // unless the user is actively playing with touch input
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    return W > H && W >= 600 && !coarse && !hasTouchInput;
  }
  function useThumbZone() {
    return !isLandscapeDesktop();
  }
  function syncControlHints() {
    if (!titleHint) return;
    titleHint.textContent = useThumbZone()
      ? 'Slide in the bottom zone · Double-tap or DASH to burst'
      : 'WASD / Arrows or drag · Space / Shift to Dash';
  }

  function positionDashButton() {
    const tz = getThumbZoneHeight();
    if (tz <= 0) {
      btnDash.style.bottom = '18px';
      return;
    }
    const btnSize = 78;
    btnDash.style.bottom = `${Math.max(12, Math.round((tz - btnSize) / 2))}px`;
  }

  function resizeCanvas() {
    W = Math.max(240, Math.round(window.innerWidth));
    H = Math.max(320, Math.round(window.innerHeight));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    positionDashButton();
    syncControlHints();
    if (player) {
      player.x = clamp(player.x, player.r + 12, W - player.r - 12);
      const maxY = Math.max(player.r + 64, getArenaBottom() - player.r - 10);
      player.y = clamp(player.y, player.r + 64, maxY);
    }
  }

  // ---- Math & Seeded RNG Helpers ----
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const rng = () => (mode === 'daily' ? dailyRand() : Math.random());
  const rand = (lo, hi) => lo + rng() * (hi - lo);
  const dist = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
  const lerp = (a, b, t) => a + (b - a) * t;

  // ---- Game State ----
  let state = 'title'; // 'title' | 'playing' | 'paused' | 'gameover'
  let time = 0;
  let runTime = 0;
  let rushTimeLeft = 60;
  let score = 0;
  let displayedScore = 0;
  let scoreBumpTimer = 0;
  let shardsCollected = 0;
  let runBankEarned = 0;
  let grazes = 0;
  let grazeChain = 0;
  let grazeChainTimer = 0;
  let combo = 1;
  let maxCombo = 1;
  let comboTimer = 0;
  const COMBO_DURATION = 4.4;

  // Overdrive / Fever
  let fever = 0; // 0..100
  let feverTimer = 0;
  const FEVER_DURATION = 5.5;
  let overdrives = 0;
  let shatters = 0;

  // Zone progression
  let zone = 1;
  let beatBestLive = false;

  let shake = 0;
  let hitstop = 0;
  let impactFlash = 0;
  let slowTimer = 0;
  let magnetTimer = 0;
  let goldRushTimer = 0;
  let spawnGrace = 0;
  let gameoverAt = 0;
  let gemTimer = 0;
  let drifterTimer = 0;
  let sweeperTimer = 0;
  let seekerTimer = 0;
  let novaTimer = 0;
  let powerTimer = 0;
  let gateTimer = 0;
  let waveTimer = 0;
  let waveActiveTimer = 0;
  let gatesCleared = 0;
  let wavesCleared = 0;
  let dailyGoalDoneRun = false;

  const keys = Object.create(null);

  function getThumbZoneHeight() {
    if (!useThumbZone()) return 0;
    // Dedicated bottom steering zone so thumb never obscures incoming hazards
    return Math.round(clamp(H * 0.21, 130, 162));
  }
  function getArenaBottom() {
    return H - getThumbZoneHeight();
  }

  let pointerActive = false;
  let pointerId = null;
  let pointerType = 'mouse';
  let pointerX = 0;
  let pointerY = 0;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragCurX = 0;
  let dragCurY = 0;
  let dragLastX = 0;
  let dragLastY = 0;
  let dragVelX = 0;
  let dragVelY = 0;
  let lastTapAt = 0;
  let hasDragged = false;
  let seenGuide = safeGet(STORE.seenGuide, '0') === '1';
  let seenTut = safeGet(STORE.seenTut, '0') === '1' || seenGuide;
  let tutStep = 0; // 0 = off, 1 = move, 2 = collect shard, 3 = dash
  let tutMoveDist = 0;
  let helpStartPending = false;

  let player = {
    x: 195, y: 422, vx: 0, vy: 0, r: 13,
    lookX: 0, lookY: -1,
    dashTimer: 0, dashCooldown: 0, dashDirX: 0, dashDirY: -1,
    shield: false, invuln: 0,
    trail: [],
  };

  let gems = [];
  let hazards = [];
  let gates = [];
  let powerups = [];
  let particles = [];
  let rings = [];
  let arcs = [];
  let popups = [];
  let ambientDots = [];

  function initAmbient() {
    ambientDots = [];
    for (let i = 0; i < 22; i++) {
      ambientDots.push({
        x: rand(0, W),
        y: rand(0, H),
        vx: rand(-15, 15),
        vy: rand(-15, 15),
        r: rand(3.5, 8.5),
        kind: i % 4 === 0 ? 'gem' : 'shape',
        rot: rand(0, Math.PI * 2),
        vrot: rand(-0.6, 0.6),
      });
    }
  }

  // ---- FX Spawners ----
  const MAX_PARTICLES = 180;
  function spawnBurst(x, y, color, count, speed = 155, size = 3.2, shape = 'circle') {
    if (particles.length + count > MAX_PARTICLES) {
      const overflow = particles.length + count - MAX_PARTICLES;
      particles.splice(0, Math.min(overflow, particles.length));
    }
    const n = Math.min(count, MAX_PARTICLES);
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2);
      const s = rand(speed * 0.3, speed);
      const life = rand(0.28, 0.62);
      particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: rand(size * 0.55, size * 1.25),
        life,
        maxLife: life,
        color,
        shape,
        drag: 0.91,
      });
    }
  }

  function spawnConfetti(x, y, count = 26) {
    const colors = [palette.gem, palette.shield, palette.slow, palette.player, palette.superGem];
    for (let i = 0; i < count; i++) {
      spawnBurst(x, y, colors[i % colors.length], 1, 240, 3.8, i % 2 === 0 ? 'diamond' : 'circle');
    }
  }

  function spawnRing(x, y, r0, r1, color, dur = 0.38, width = 2.5) {
    rings.push({ x, y, r0, r1, color, life: dur, maxLife: dur, width });
  }

  function spawnArc(x1, y1, x2, y2, color) {
    arcs.push({ x1, y1, x2, y2, color, life: 0.14, maxLife: 0.14 });
  }

  function spawnPopup(x, y, text, color) {
    popups.push({
      x: clamp(x, 48, W - 48),
      y: clamp(y, 70, Math.max(90, getArenaBottom() - 20)),
      text,
      color,
      life: 0.76,
      maxLife: 0.76,
    });
  }

  // ---- Mission Progress ----
  function checkMissions(deltaShards = 0, deltaGrazes = 0) {
    let changed = false;
    for (let i = 0; i < activeMissions.length; i++) {
      const mState = activeMissions[i];
      const def = MISSION_POOL.find(m => m.id === mState.id);
      if (!def) continue;

      let val = mState.prog;
      if (def.type === 'runShards') val = shardsCollected;
      else if (def.type === 'runGrazes') val = grazes;
      else if (def.type === 'maxCombo') val = maxCombo;
      else if (def.type === 'overdrives') val = overdrives;
      else if (def.type === 'shatters') val = shatters;
      else if (def.type === 'zone') val = mode === 'classic' ? zone : mState.prog;
      else if (def.type === 'score') val = Math.floor(score);
      else if (def.type === 'totalShards' && deltaShards > 0) val += deltaShards;
      else if (def.type === 'totalGrazes' && deltaGrazes > 0) val += deltaGrazes;

      if (val !== mState.prog) {
        mState.prog = val;
        changed = true;
      }

      if (mState.prog >= def.target) {
        bankShards += def.reward;
        runBankEarned += def.reward;
        safeSet(STORE.bank, bankShards);
        AudioSys.fanfare();
        HapticsSys.tap('medium');
        showToast('MISSION', `${def.title} (+${def.reward})`);
        const exclude = activeMissions.map(x => x.id);
        activeMissions[i] = pickReplacementMission(exclude);
        changed = true;
      }
    }
    if (changed) {
      saveMissions();
      syncBankUI();
    }
  }

  function syncBankUI() {
    hudBankVal.textContent = String(bankShards);
    skinsBankVal.textContent = String(bankShards);
    missionsBankVal.textContent = String(bankShards);
    missionDot.textContent = String(activeMissions.length);
  }

  // ---- Sheets Rendering ----
  function renderSkinsSheet() {
    skinsBankVal.textContent = String(bankShards);
    skinGrid.innerHTML = '';
    for (const sk of SKINS) {
      const owned = unlockedSkins.includes(sk.id);
      const eq = equippedSkin === sk.id;
      const canBuy = !owned && bankShards >= sk.cost;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skin-item${eq ? ' equipped' : (!owned ? ' locked' : '')}`;
      const swColor = theme === 'light' ? sk.lightColor : sk.darkColor;
      const actionLabel = eq ? 'EQUIPPED' : (owned ? 'USE' : `◆ ${sk.cost}`);
      btn.innerHTML = `
        <div class="skin-left">
          <span class="skin-swatch" style="background:${swColor}"></span>
          <div>
            <div class="skin-name">${sk.name}</div>
            <div class="skin-sub">${sk.sub}</div>
          </div>
        </div>
        <span class="skin-action">${actionLabel}</span>
      `;
      btn.addEventListener('click', () => {
        if (eq) return;
        if (owned) {
          equippedSkin = sk.id;
          safeSet(STORE.skin, equippedSkin);
          AudioSys.click();
          HapticsSys.tap('light');
        } else if (canBuy) {
          bankShards -= sk.cost;
          unlockedSkins.push(sk.id);
          equippedSkin = sk.id;
          safeSet(STORE.bank, bankShards);
          safeSet(STORE.unlocked, JSON.stringify(unlockedSkins));
          safeSet(STORE.skin, equippedSkin);
          AudioSys.fanfare();
          HapticsSys.tap('medium');
          syncBankUI();
        } else {
          AudioSys.tone(220, 0.08, 'triangle', 0.05, 160);
          return;
        }
        syncEquippedDot();
        renderSkinsSheet();
      });
      skinGrid.appendChild(btn);
    }
  }

  function renderMissionsSheet() {
    missionsBankVal.textContent = String(bankShards);
    missionList.innerHTML = '';
    for (const mState of activeMissions) {
      const def = MISSION_POOL.find(m => m.id === mState.id);
      if (!def) continue;
      const cur = Math.min(def.target, mState.prog);
      const pct = Math.round((cur / def.target) * 100);
      const div = document.createElement('div');
      div.className = 'mission-item';
      div.innerHTML = `
        <div class="mission-top">
          <span class="mission-title">${def.title}</span>
          <span class="mission-reward">+${def.reward} ◆</span>
        </div>
        <div class="mission-bar"><div class="mission-bar-fill" style="width:${pct}%"></div></div>
        <span class="mission-prog-text">${cur} / ${def.target}</span>
      `;
      missionList.appendChild(div);
    }
  }

  function renderUpgradesSheet() {
    skinsBankVal.textContent = String(bankShards);
    upgradeGrid.innerHTML = '';
    for (const u of UPGRADES) {
      const lv = upgradeLevels[u.id] || 0;
      const maxLv = u.costs.length;
      const isMax = lv >= maxLv;
      const cost = isMax ? 0 : u.costs[lv];
      const canBuy = !isMax && bankShards >= cost;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skin-item${isMax ? ' maxed' : ' locked'}`;
      let pips = '';
      for (let i = 0; i < maxLv; i++) {
        pips += `<span class="upgrade-pip${i < lv ? ' filled' : ''}"></span>`;
      }
      btn.innerHTML = `
        <div class="skin-left">
          <div>
            <div class="skin-name">${u.name}</div>
            <div class="skin-sub">${u.sub}</div>
            <div class="upgrade-pips">${pips}</div>
          </div>
        </div>
        <span class="skin-action">${isMax ? 'MAX' : `◆ ${cost}`}</span>
      `;
      btn.addEventListener('click', () => {
        if (isMax) return;
        if (canBuy) {
          bankShards -= cost;
          upgradeLevels[u.id] = lv + 1;
          safeSet(STORE.bank, bankShards);
          saveUpgrades();
          AudioSys.fanfare();
          HapticsSys.tap('medium');
          syncBankUI();
          renderUpgradesSheet();
        } else {
          AudioSys.tone(220, 0.08, 'triangle', 0.05, 160);
        }
      });
      upgradeGrid.appendChild(btn);
    }
  }

  function renderStatsSheet() {
    syncDailyUI();
    statsGrid.innerHTML = '';
    const mins = Math.floor(stats.totalSec / 60);
    const items = [
      ['Best Classic', bestByMode.classic],
      ['Best Rush', bestByMode.rush],
      ['Best Daily', bestByMode.daily],
      ['Best Streak', `${dailyState.bestStreak}d`],
      ['Games Played', stats.games],
      ['Best Zone', `Z${stats.bestZone}`],
      ['Total Shards', stats.totalShards],
      ['Total Grazes', stats.totalGrazes],
      ['Shatters', stats.totalShatters],
      ['Gates Cleared', stats.gatesCleared],
      ['Waves Cleared', stats.wavesCleared],
      ['Time Played', `${mins}m`],
    ];
    for (const [label, val] of items) {
      const card = document.createElement('div');
      card.className = 'record-card';
      card.innerHTML = `<span class="record-label">${label}</span><span class="record-val">${val}</span>`;
      statsGrid.appendChild(card);
    }
  }

  function renderMedalsSheet() {
    syncDailyUI();
    medalGrid.innerHTML = '';
    for (const m of MEDALS) {
      const done = unlockedMedals.includes(m.id);
      const div = document.createElement('div');
      div.className = `medal-item${done ? ' unlocked' : ''}`;
      div.innerHTML = `
        <div class="medal-left">
          <span class="medal-icon" aria-hidden="true">${m.icon}</span>
          <div>
            <div class="medal-title">${m.title}</div>
            <div class="medal-sub">${m.sub}</div>
          </div>
        </div>
        <span class="medal-badge">${done ? 'EARNED' : `+${m.reward} ◆`}</span>
      `;
      medalGrid.appendChild(div);
    }
  }

  // ---- Entity Spawners ----
  function spawnGem(isSuper = false) {
    const padX = 36;
    const padTop = 98;
    const maxY = Math.max(padTop + 60, getArenaBottom() - 28);
    let x, y, tries = 0;
    do {
      x = rand(padX, W - padX);
      y = rand(padTop, maxY);
      tries++;
    } while (tries < 20 && dist(x, y, player.x, player.y) < 88);

    gems.push({
      x, y,
      r: isSuper ? 12 : 9.5,
      isSuper,
      age: 0,
      pulse: rand(0, Math.PI * 2),
    });
    spawnRing(x, y, 2, isSuper ? 28 : 22, isSuper ? palette.superGem : palette.gem, 0.28, 1.8);
  }

  function spawnDrifter() {
    const zen = mode === 'zen';
    const rush = mode === 'rush';
    const arenaBottom = getArenaBottom();
    const edge = Math.floor(rng() * 4);
    const speedBase = zen
      ? 72 + Math.min(72, runTime * 0.9)
      : (rush ? 115 : 98) + Math.min(180, runTime * 2.3 + (zone - 1) * 10);
    const speed = speedBase * rand(0.84, 1.22);
    const r = rand(11, 16);
    let x, y, tx, ty;
    if (edge === 0) { x = rand(28, W - 28); y = -r - 24; tx = rand(36, W - 36); ty = arenaBottom + r + 24; }
    else if (edge === 1) { x = W + r + 24; y = rand(82, arenaBottom - 24); tx = -r - 24; ty = rand(82, arenaBottom - 24); }
    else if (edge === 2) { x = rand(28, W - 28); y = arenaBottom + r + 24; tx = rand(36, W - 36); ty = -r - 24; }
    else { x = -r - 24; y = rand(82, arenaBottom - 24); tx = W + r + 24; ty = rand(82, arenaBottom - 24); }

    if (rng() < (zen ? 0.22 : 0.45)) {
      tx = clamp(player.x + rand(-65, 65), 14, W - 14);
      ty = clamp(player.y + rand(-65, 65), 76, arenaBottom - 16);
    }

    const ang = Math.atan2(ty - y, tx - x);
    hazards.push({
      type: 'drifter',
      x, y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      r,
      rot: rand(0, Math.PI),
      vrot: rand(-2.2, 2.2),
      grazed: false,
      age: 0,
    });
  }

  function spawnSweeper() {
    const zen = mode === 'zen';
    const arenaBottom = getArenaBottom();
    const horiz = rng() < 0.55;
    const speed = (zen ? 200 : 295) + Math.min(220, runTime * 2.5);
    const len = 64;
    const thick = 12;
    if (horiz) {
      const fromLeft = rng() < 0.5;
      const y = clamp(player.y + rand(-70, 70), 86, arenaBottom - 26);
      hazards.push({
        type: 'sweeper',
        horiz: true,
        x: fromLeft ? -len : W + len,
        y,
        vx: fromLeft ? speed : -speed,
        vy: 0,
        len, thick,
        telegraph: zen ? 1.15 : 0.88,
        teleMax: zen ? 1.15 : 0.88,
        grazed: false,
        age: 0,
      });
    } else {
      const fromTop = rng() < 0.5;
      const x = clamp(player.x + rand(-80, 80), 34, W - 34);
      hazards.push({
        type: 'sweeper',
        horiz: false,
        x,
        y: fromTop ? -len : arenaBottom + len,
        vx: 0,
        vy: fromTop ? speed : -speed,
        len, thick,
        telegraph: zen ? 1.15 : 0.88,
        teleMax: zen ? 1.15 : 0.88,
        grazed: false,
        age: 0,
      });
    }
  }

  function spawnSeeker() {
    const arenaBottom = getArenaBottom();
    const edge = Math.floor(rng() * 4);
    const r = 11.5;
    let x, y;
    if (edge === 0) { x = rand(28, W - 28); y = -r - 24; }
    else if (edge === 1) { x = W + r + 24; y = rand(82, arenaBottom - 24); }
    else if (edge === 2) { x = rand(28, W - 28); y = arenaBottom + r + 24; }
    else { x = -r - 24; y = rand(82, arenaBottom - 24); }

    hazards.push({
      type: 'seeker',
      x, y,
      ang: Math.atan2(player.y - y, player.x - x),
      speed: 92 + Math.min(68, runTime * 0.9),
      r,
      life: 6.5,
      grazed: false,
      age: 0,
    });
  }

  function spawnNovaBurst() {
    const arenaBottom = getArenaBottom();
    let ox, oy, tries = 0;
    do {
      ox = rand(60, W - 60);
      oy = rand(120, Math.max(160, arenaBottom - 44));
      tries++;
    } while (tries < 15 && dist(ox, oy, player.x, player.y) < 120);

    hazards.push({
      type: 'nova',
      x: ox,
      y: oy,
      telegraph: 0.95,
      teleMax: 0.95,
      r: 14,
      age: 0,
    });
  }

  function spawnGate() {
    const arenaBottom = getArenaBottom();
    const gap = clamp(92 - Math.min(20, (zone - 1) * 4), 68, 96);
    const fromLeft = (mode === 'daily' ? dailyRand() : Math.random()) < 0.5;
    const y = rand(118 + gap * 0.5, Math.max(150 + gap * 0.5, arenaBottom - 44 - gap * 0.5));
    const speed = 78 + Math.min(48, runTime * 0.7);
    gates.push({
      x: fromLeft ? -28 : W + 28,
      y,
      gap,
      vx: fromLeft ? speed : -speed,
      pillarW: 11,
      pillarH: 38,
      cleared: false,
      age: 0,
    });
  }

  function triggerEmpBlast() {
    const cleared = hazards.length;
    impactFlash = 0.24;
    shake = Math.max(shake, 13);
    spawnRing(player.x, player.y, 12, Math.max(W, H) * 0.85, palette.emp, 0.55, 4.5);
    spawnRing(player.x, player.y, 8, Math.max(W, H) * 0.65, palette.player, 0.42, 2.2);
    for (const h of hazards) {
      spawnBurst(h.x, h.y, palette.emp, 8, 160, 2.8, 'diamond');
    }
    hazards = [];
    const bonus = cleared * 25;
    if (bonus > 0) {
      score += bonus;
      spawnPopup(player.x, player.y - 26, `EMP +${bonus}`, palette.emp);
    } else {
      spawnPopup(player.x, player.y - 26, 'EMP PULSE', palette.emp);
    }
  }

  function triggerGoldRush() {
    goldRushTimer = 3.6;
    combo = Math.min(10, combo + 2);
    maxCombo = Math.max(maxCombo, combo);
    comboTimer = COMBO_DURATION;
    spawnRing(player.x, player.y, 10, 110, palette.gold, 0.44, 3);
    for (let i = 0; i < 4; i++) {
      spawnGem(true);
    }
    spawnPopup(player.x, player.y - 26, 'GOLD RUSH!', palette.gold);
  }

  function triggerBossWave() {
    waveActiveTimer = 8.0;
    AudioSys.wave();
    HapticsSys.tap('heavy');
    impactFlash = 0.2;
    shake = Math.max(shake, 9);
    showToast('SWARM WAVE', 'Survive 8s for +3 ◆ bonus!');
    spawnNovaBurst();
    spawnSweeper();
    if (zone >= 3) spawnSweeper();
  }

  function spawnPowerup() {
    if (powerups.length >= 1) return;
    const arenaBottom = getArenaBottom();
    const roll = mode === 'daily' ? dailyRand() : Math.random();
    let kind = 'slow';
    if (!player.shield && roll < 0.26) kind = 'shield';
    else if (roll < 0.48) kind = 'magnet';
    else if (roll < 0.68) kind = 'slow';
    else if (roll < 0.85) kind = 'emp';
    else kind = 'gold';
    const x = rand(48, W - 48);
    const y = rand(110, Math.max(150, arenaBottom - 34));
    powerups.push({ kind, x, y, r: 12.5, age: 0, life: 9.5 });
    const col = kind === 'shield' ? palette.shield
      : kind === 'magnet' ? palette.magnet
      : kind === 'emp' ? palette.emp
      : kind === 'gold' ? palette.gold
      : palette.slow;
    spawnRing(x, y, 2, 26, col, 0.35, 2);
  }

  // ---- Overdrive Trigger ----
  function addFever(amount) {
    if (feverTimer > 0) return false;
    fever = Math.min(100, fever + amount * getOverdriveMult());
    if (fever >= 100) {
      fever = 0;
      feverTimer = FEVER_DURATION;
      overdrives += 1;
      AudioSys.overdrive();
      HapticsSys.tap('heavy');
      shake = Math.max(shake, 10);
      impactFlash = 0.16;
      spawnRing(player.x, player.y, 12, 160, palette.gem, 0.5, 4);
      spawnRing(player.x, player.y, 6, 110, palette.player, 0.36, 2);
      spawnBurst(player.x, player.y, palette.gem, 22, 240, 3.6, 'diamond');
      if (mode === 'rush') {
        rushTimeLeft = Math.min(99, rushTimeLeft + 3);
        showToast('OVERDRIVE', '×2 SCORE · +3s · DASH TO SHATTER');
      } else {
        showToast('OVERDRIVE', '×2 SCORE · DASH TO SHATTER');
      }
      // Blast nearby hazards back for clean activation
      hazards = hazards.filter(h => {
        if (dist(h.x, h.y, player.x, player.y) < 115 && h.type !== 'nova') {
          spawnBurst(h.x, h.y, palette.gem, 8, 160, 2.8);
          return false;
        }
        return true;
      });
      checkMissions();
      return true;
    }
    return false;
  }

  // ---- HUD & Lifecycle ----
  function syncHUD() {
    if (displayedScore < score) {
      displayedScore = Math.min(score, lerp(displayedScore, score, 0.35) + 0.5);
    } else {
      displayedScore = score;
    }
    hudScore.textContent = String(Math.floor(displayedScore));
    hudBest.textContent = String(bestByMode[mode]);

    if (combo > 1 && state === 'playing') {
      const mult = feverTimer > 0 ? combo * 2 : combo;
      hudCombo.textContent = feverTimer > 0 ? `×${mult} 🔥` : `×${mult}`;
      hudCombo.classList.add('visible');
    } else if (feverTimer > 0 && state === 'playing') {
      hudCombo.textContent = '×2 🔥';
      hudCombo.classList.add('visible');
    } else {
      hudCombo.classList.remove('visible');
    }

    hudTimer.classList.toggle('hidden', !(state === 'playing' && (mode === 'rush' || mode === 'daily')));
    if (mode === 'rush' || mode === 'daily') {
      hudTimer.textContent = `${Math.max(0, rushTimeLeft).toFixed(1)}s`;
    }
    hudZone.classList.toggle('hidden', !(state === 'playing' && mode === 'classic'));
    if (mode === 'classic') {
      hudZone.textContent = `Z${zone}`;
    }
    syncDailyUI();
  }

  let sheetReturnTo = null; // 'title' | 'pause' | 'gameover' | null
  let scoreBumpTimerId = null;

  function isAnySheetOpen() {
    return (
      !overlayHelp.classList.contains('hidden') ||
      !overlaySkins.classList.contains('hidden') ||
      !overlayMissions.classList.contains('hidden') ||
      !overlayStats.classList.contains('hidden') ||
      !overlayDailyGift.classList.contains('hidden')
    );
  }

  function clearInputs() {
    for (const k of Object.keys(keys)) keys[k] = false;
    pointerActive = false;
    pointerId = null;
    dragVelX = 0;
    dragVelY = 0;
    lastTapAt = 0;
  }

  function hideAllOverlays() {
    overlayTitle.classList.add('hidden');
    overlayHelp.classList.add('hidden');
    overlaySkins.classList.add('hidden');
    overlayMissions.classList.add('hidden');
    overlayStats.classList.add('hidden');
    overlayDailyGift.classList.add('hidden');
    overlayPause.classList.add('hidden');
    overlayGameOver.classList.add('hidden');
    if (tutBanner) tutBanner.classList.add('hidden');
    btnDash.classList.remove('tut-pulse');
  }

  function openSheet(sheetEl, returnTo) {
    sheetReturnTo = returnTo || (state === 'paused' ? 'pause' : (state === 'gameover' ? 'gameover' : 'title'));
    clearInputs();
    hideAllOverlays();
    btnPause.classList.add('hidden');
    btnDash.classList.add('hidden');
    sheetEl.classList.remove('hidden');
  }

  function closeSheets(restore = true) {
    overlayHelp.classList.add('hidden');
    overlaySkins.classList.add('hidden');
    overlayMissions.classList.add('hidden');
    overlayStats.classList.add('hidden');
    overlayDailyGift.classList.add('hidden');
    helpStartPending = false;
    if (restore) {
      const target = sheetReturnTo || (state === 'paused' ? 'pause' : (state === 'gameover' ? 'gameover' : 'title'));
      sheetReturnTo = null;
      hideAllOverlays();
      btnPause.classList.add('hidden');
      btnDash.classList.add('hidden');
      if (target === 'pause' && state === 'paused') {
        overlayPause.classList.remove('hidden');
      } else if (target === 'gameover' && state === 'gameover') {
        overlayGameOver.classList.remove('hidden');
      } else {
        overlayTitle.classList.remove('hidden');
      }
    } else {
      sheetReturnTo = null;
    }
  }

  function showTitle() {
    state = 'title';
    clearInputs();
    clearToasts();
    if (scoreBumpTimerId !== null) {
      clearTimeout(scoreBumpTimerId);
      scoreBumpTimerId = null;
    }
    hudScore.classList.remove('bump');
    closeSheets(false);
    hideAllOverlays();
    overlayTitle.classList.remove('hidden');
    btnPause.classList.add('hidden');
    btnDash.classList.add('hidden');
    hudBestWrap.classList.remove('hidden');
    hudBank.classList.remove('hidden');
    syncBankUI();
    syncHUD();
  }

  function syncTutUI() {
    if (!tutBanner || !tutStepTag || !tutStepText) return;
    if (tutStep <= 0 || state !== 'playing') {
      tutBanner.classList.add('hidden');
      btnDash.classList.remove('tut-pulse');
      return;
    }
    const desktop = !useThumbZone();
    tutStepTag.textContent = `${tutStep}/3`;
    if (tutStep === 1) {
      tutStepText.textContent = desktop ? 'Use WASD, Arrows, or mouse to move' : 'Slide below line to move';
      btnDash.classList.remove('tut-pulse');
    } else if (tutStep === 2) {
      tutStepText.textContent = 'Collect the glowing shard';
      btnDash.classList.remove('tut-pulse');
    } else if (tutStep === 3) {
      tutStepText.textContent = desktop ? 'Press Space / Shift to Dash' : 'Tap DASH or double-tap';
      btnDash.classList.add('tut-pulse');
    }
    tutBanner.classList.remove('hidden');
  }

  function spawnTutShard() {
    const arenaBottom = getArenaBottom();
    const offset = Math.min(82, Math.max(54, W * 0.22));
    const tx = player.x > W * 0.55 ? player.x - offset : player.x + offset;
    const ty = clamp(player.y - 36, 108, arenaBottom - 40);
    gems = [{
      x: clamp(tx, 40, W - 40),
      y: ty,
      r: 12,
      isSuper: false,
      age: 0,
      phase: 0,
    }];
    spawnRing(gems[0].x, gems[0].y, 4, 34, palette.gem, 0.38, 2.2);
  }

  function finishTutorial(skipped = false) {
    if (tutStep === 0) return;
    tutStep = 0;
    seenTut = true;
    safeSet(STORE.seenTut, '1');
    syncTutUI();
    spawnGrace = 1.0;
    if (!skipped) {
      bankShards += 20;
      runBankEarned += 20;
      safeSet(STORE.bank, bankShards);
      syncBankUI();
      AudioSys.fanfare();
      HapticsSys.tap('medium');
      spawnConfetti(player.x, player.y, 20);
      showToast('READY!', 'Dodge red shapes · +20 ◆');
    } else {
      showToast('LIVE!', 'Dodge red shapes — GO!');
    }
    if (gems.length < 2) spawnGem(mode === 'rush');
    drifterTimer = 0.65;
  }

  function startGame(forceTutorial = false) {
    AudioSys.ensure();
    AudioSys.click();
    HapticsSys.tap('light');
    state = 'playing';
    runTime = 0;
    rushTimeLeft = mode === 'daily' ? 45 : 60;
    dailyRngState = hashDateSeed(DAILY_KEY) || 1;
    dailyGoalDoneRun = false;
    score = 0;
    displayedScore = 0;
    shardsCollected = 0;
    runBankEarned = 0;
    grazes = 0;
    grazeChain = 0;
    grazeChainTimer = 0;
    combo = 1;
    maxCombo = 1;
    comboTimer = 0;
    fever = 0;
    feverTimer = 0;
    overdrives = 0;
    shatters = 0;
    gatesCleared = 0;
    wavesCleared = 0;
    zone = 1;
    beatBestLive = false;
    shake = 0;
    hitstop = 0;
    impactFlash = 0;
    slowTimer = 0;
    magnetTimer = 0;
    goldRushTimer = 0;
    spawnGrace = 0.6;
    gemTimer = 0.35;
    drifterTimer = 0.55;
    sweeperTimer = mode === 'zen' ? 9.0 : 5.2;
    seekerTimer = 13.0;
    novaTimer = 16.0;
    powerTimer = 8.0;
    gateTimer = mode === 'zen' ? 999 : 11.5;
    waveTimer = mode === 'rush' ? 28.0 : 999;
    waveActiveTimer = 0;
    AudioSys.musicStep = 0;
    AudioSys.musicTimer = 0.1;

    gems = [];
    hazards = [];
    gates = [];
    powerups = [];
    particles = [];
    rings = [];
    arcs = [];
    popups = [];
    clearInputs();
    clearToasts();
    if (scoreBumpTimerId !== null) {
      clearTimeout(scoreBumpTimerId);
      scoreBumpTimerId = null;
    }
    hudScore.classList.remove('bump');

    const arenaBottom = getArenaBottom();
    const startY = Math.round(clamp((64 + arenaBottom) * 0.56, 90, arenaBottom - 28));
    player = {
      x: W / 2,
      y: startY,
      vx: 0,
      vy: 0,
      r: 13,
      lookX: 0,
      lookY: -1,
      dashTimer: 0,
      dashCooldown: 0,
      dashDirX: 0,
      dashDirY: -1,
      shield: hasStartShield(),
      invuln: 0.7,
      trail: [],
    };

    closeSheets(false);
    hideAllOverlays();
    hudBank.classList.add('hidden');
    btnPause.classList.remove('hidden');
    positionDashButton();
    btnDash.classList.remove('hidden');
    btnDash.classList.remove('cooling', 'fever');
    dashLabel.textContent = 'DASH';
    dashRingProg.style.strokeDashoffset = '0';

    if (forceTutorial === true) {
      tutStep = 1;
      tutMoveDist = 0;
      syncTutUI();
    } else {
      tutStep = 0;
      syncTutUI();
      spawnGem(false);
      spawnGem(mode === 'rush');
    }
    spawnRing(player.x, player.y, 14, 66, palette.player, 0.42, 2.2);
    lastNow = performance.now();
    PortalHooks.call('gameplayStart', { mode });
    syncHUD();
  }

  function togglePause() {
    if (state === 'playing') {
      state = 'paused';
      clearInputs();
      closeSheets(false);
      hideAllOverlays();
      overlayPause.classList.remove('hidden');
      btnPause.classList.add('hidden');
      btnDash.classList.add('hidden');
      AudioSys.click();
    } else if (state === 'paused') {
      state = 'playing';
      clearInputs();
      closeSheets(false);
      hideAllOverlays();
      btnPause.classList.remove('hidden');
      btnDash.classList.remove('hidden');
      syncTutUI();
      AudioSys.click();
      lastNow = performance.now();
    }
  }

  function triggerGameOver(reason = 'hit') {
    state = 'gameover';
    gameoverAt = performance.now();
    clearInputs();
    clearToasts();
    hitstop = 0.06;
    shake = reason === 'time' ? 6 : 15;
    if (reason === 'time') {
      AudioSys.fanfare();
      spawnConfetti(player.x, player.y, 32);
    } else {
      AudioSys.hit();
      HapticsSys.tap('heavy');
      spawnBurst(player.x, player.y, palette.hazard, 28, 230, 4.4);
      spawnBurst(player.x, player.y, palette.player, 18, 165, 3.2);
      spawnRing(player.x, player.y, 12, 88, palette.hazard, 0.48, 3);
    }

    const finalScore = Math.floor(score);
    const isNewBest = finalScore > bestByMode[mode];
    if (isNewBest) {
      bestByMode[mode] = finalScore;
      const storeKey = mode === 'zen' ? STORE.bestZen
        : mode === 'rush' ? STORE.bestRush
        : mode === 'daily' ? STORE.bestDaily
        : STORE.bestClassic;
      safeSet(storeKey, finalScore);
    }

    // Daily Challenge completion reward + consecutive-day streak
    let dailyBonusNote = '';
    if (mode === 'daily' && finalScore >= DAILY_TARGET && dailyState.lastClaimed !== DAILY_KEY) {
      const wasYesterday = dailyState.lastClaimed === getDateKey(-1);
      dailyState.streak = wasYesterday ? dailyState.streak + 1 : 1;
      dailyState.bestStreak = Math.max(dailyState.bestStreak, dailyState.streak);
      dailyState.lastClaimed = DAILY_KEY;
      saveDaily();
      bankShards += DAILY_REWARD;
      runBankEarned += DAILY_REWARD;
      safeSet(STORE.bank, bankShards);
      dailyBonusNote = ` · Daily +${DAILY_REWARD}`;
    }

    // Update lifetime stats & medals
    stats.games += 1;
    stats.totalShards += shardsCollected;
    stats.totalGrazes += grazes;
    stats.totalShatters += shatters;
    stats.gatesCleared += gatesCleared;
    stats.wavesCleared += wavesCleared;
    stats.bestZone = Math.max(stats.bestZone, zone);
    stats.totalSec += Math.round(runTime);
    saveStats();
    checkMedals(false);
    const xpResult = awardRunXp(finalScore);
    PortalHooks.call('gameplayStop', { mode, score: finalScore });
    if (isNewBest) PortalHooks.call('happyTime');

    badgeNewBest.classList.toggle('hidden', !isNewBest);
    if (goBestGap) {
      const gap = bestByMode[mode] - finalScore;
      const showGap = !isNewBest && bestByMode[mode] > 0 && gap > 0;
      goBestGap.classList.toggle('hidden', !showGap);
      if (showGap) goBestGap.textContent = `${gap} pts from BEST`;
    }
    goEyebrow.textContent = mode === 'daily'
      ? (finalScore >= DAILY_TARGET ? 'DAILY COMPLETE!' : "DAILY TIME'S UP")
      : (reason === 'time' ? "TIME'S UP!" : 'RUN COMPLETE');
    goScore.textContent = String(finalScore);
    goEarned.textContent = `+${runBankEarned} ◆ shards banked${dailyBonusNote}`;
    if (goRankLabel) goRankLabel.textContent = `LV ${xpResult.info.level} · ${xpResult.info.rank}`;
    if (goXpGain) goXpGain.textContent = xpResult.leveledUp ? `LV UP! +${xpResult.gained} XP` : `+${xpResult.gained} XP`;
    if (goRankFill) goRankFill.style.width = `${xpResult.info.pct}%`;
    updateNextGoalTeaser(xpResult.info);
    goShards.textContent = String(shardsCollected);
    goGrazes.textContent = String(grazes);
    goCombo.textContent = `×${maxCombo}`;
    if (btnShareScore) btnShareScore.textContent = 'Share';
    if (mode === 'rush' || mode === 'daily') {
      goStat4Label.textContent = mode === 'daily' ? 'GATES' : 'SHATTER';
      goStat4Val.textContent = String(mode === 'daily' ? gatesCleared : shatters);
    } else {
      goStat4Label.textContent = 'ZONE';
      goStat4Val.textContent = String(zone);
    }

    closeSheets(false);
    hideAllOverlays();
    btnPause.classList.add('hidden');
    btnDash.classList.add('hidden');
    hudBank.classList.remove('hidden');
    overlayGameOver.classList.remove('hidden');
    syncBankUI();
    syncHUD();
  }

  let nextGoalAction = null;
  function updateNextGoalTeaser(rankInfo) {
    if (!goNextGoal || !goNextGoalText || !btnNextGoalAct) return;
    nextGoalAction = null;
    // Priority 1: affordable or near-affordable permanent upgrade (<= 45 shards away)
    let bestUpgrade = null;
    for (const u of UPGRADES) {
      const lv = upgradeLevels[u.id] || 0;
      if (lv >= u.costs.length) continue;
      const diff = u.costs[lv] - bankShards;
      if (!bestUpgrade || diff < bestUpgrade.diff) {
        bestUpgrade = { u, lv, cost: u.costs[lv], diff };
      }
    }
    if (bestUpgrade && bestUpgrade.diff <= 45) {
      goNextGoalText.textContent = bestUpgrade.diff <= 0
        ? `Upgrade ready: ${bestUpgrade.u.name} Lv.${bestUpgrade.lv + 1}!`
        : `${bestUpgrade.diff} ◆ from ${bestUpgrade.u.name} Lv.${bestUpgrade.lv + 1}`;
      btnNextGoalAct.textContent = 'Upgrades';
      btnNextGoalAct.classList.remove('hidden');
      nextGoalAction = 'upgrades';
      goNextGoal.classList.remove('hidden');
      return;
    }

    // Priority 2: closest locked medal progress
    const medalChecks = [
      { id: 'first_spark', cur: stats.totalShards, target: 10, unit: 'shards', title: 'First Spark' },
      { id: 'close_call', cur: stats.totalGrazes, target: 10, unit: 'grazes', title: 'Close Call' },
      { id: 'demolition', cur: stats.totalShatters, target: 10, unit: 'shatters', title: 'Demolition' },
      { id: 'gate_runner', cur: stats.gatesCleared, target: 10, unit: 'gates', title: 'Gate Runner' },
      { id: 'wave_survivor', cur: stats.wavesCleared, target: 3, unit: 'waves', title: 'Wave Survivor' },
      { id: 'daredevil', cur: stats.totalGrazes, target: 50, unit: 'grazes', title: 'Daredevil' },
      { id: 'shard_hunter', cur: stats.totalShards, target: 150, unit: 'shards', title: 'Shard Hunter' },
    ];
    let bestMedal = null;
    for (const mc of medalChecks) {
      if (unlockedMedals.includes(mc.id)) continue;
      const ratio = mc.cur / mc.target;
      if (ratio >= 0.4 && (!bestMedal || ratio > bestMedal.ratio)) {
        bestMedal = { ...mc, left: Math.max(1, mc.target - mc.cur), ratio };
      }
    }
    if (bestMedal) {
      goNextGoalText.textContent = `${bestMedal.left} ${bestMedal.unit} from ${bestMedal.title} medal`;
      btnNextGoalAct.textContent = 'Medals';
      btnNextGoalAct.classList.remove('hidden');
      nextGoalAction = 'medals';
      goNextGoal.classList.remove('hidden');
      return;
    }

    // Priority 3: always show XP to next Pilot Level
    goNextGoalText.textContent = `${rankInfo.need - rankInfo.cur} XP to Level ${rankInfo.level + 1}!`;
    btnNextGoalAct.classList.add('hidden');
    goNextGoal.classList.remove('hidden');
  }

  function getShareUrl() {
    if (window.DriftAndroid) {
      return 'https://play.google.com/store/apps/details?id=com.pocketarcstudio.drift';
    }
    try {
      const loc = window.location || {};
      const proto = String(loc.protocol || '');
      const host = String(loc.hostname || '').toLowerCase();
      const ref = String((typeof document !== 'undefined' && document.referrer) || '').toLowerCase();
      if (proto === 'file:') {
        return 'https://play.google.com/store/apps/details?id=com.pocketarcstudio.drift';
      }
      if (host.includes('itch.zone') || host.includes('itch.io') || ref.includes('itch.io')) {
        return 'https://pocketarcstudio.itch.io/drift';
      }
      if (host.includes('poki') || host.includes('crazygames') || ref.includes('poki.com') || ref.includes('crazygames.com')) {
        return '';
      }
      if ((proto === 'https:' || proto === 'http:') && loc.origin && loc.pathname) {
        return `${loc.origin}${loc.pathname}`;
      }
    } catch (_) {}
    return '';
  }

  function buildShareText() {
    const modeLabel = mode === 'daily' ? 'Daily' : (mode === 'rush' ? 'Rush' : (mode === 'zen' ? 'Zen' : 'Classic'));
    const extra = mode === 'daily' ? `${gatesCleared} gates` : (mode === 'rush' ? `${shatters} shatters` : `Z${zone}`);
    const head = `DRIFT (${modeLabel}) — ${Math.floor(score)} pts · ×${maxCombo} combo · ${extra}`;
    const url = getShareUrl();
    return url ? `${head}\nPlay: ${url}` : head;
  }

  function shareScore() {
    const text = buildShareText();
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        navigator.share({ title: 'DRIFT Score', text }).catch(() => {});
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(() => {
          if (btnShareScore) btnShareScore.textContent = 'Copied!';
        }).catch(() => {});
        return;
      }
    } catch (_) {}
    if (btnShareScore) btnShareScore.textContent = 'Copied!';
    showToast('SCORE', `${Math.floor(score)} pts ready to share!`);
  }

  function triggerDash() {
    if (state !== 'playing') return;
    if (player.dashCooldown > 0 || player.dashTimer > 0) return;

    let dx = 0, dy = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;
    if (keys['ArrowUp'] || keys['KeyW']) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dy += 1;

    if (dx === 0 && dy === 0) {
      if (Math.hypot(player.vx, player.vy) > 15) {
        dx = player.vx;
        dy = player.vy;
      } else {
        dx = player.lookX;
        dy = player.lookY;
      }
    }
    const len = Math.hypot(dx, dy) || 1;
    player.dashDirX = dx / len;
    player.dashDirY = dy / len;
    player.dashTimer = 0.15;
    player.dashCooldown = feverTimer > 0 ? 0.55 : 0.98;
    player.invuln = Math.max(player.invuln, 0.22);
    AudioSys.dash();
    HapticsSys.tap('medium');
    spawnRing(player.x, player.y, 10, 38, feverTimer > 0 ? palette.gem : palette.player, 0.25, 2.4);
    spawnBurst(player.x, player.y, feverTimer > 0 ? palette.gem : palette.player, 9, 115, 2.6);
    if (tutStep === 3) finishTutorial(false);
  }

  function incrementCombo() {
    combo = Math.min(10, combo + 1);
    maxCombo = Math.max(maxCombo, combo);
    comboTimer = COMBO_DURATION;
    hudScore.classList.add('bump');
    if (scoreBumpTimerId !== null) clearTimeout(scoreBumpTimerId);
    scoreBumpTimerId = setTimeout(() => {
      scoreBumpTimerId = null;
      hudScore.classList.remove('bump');
    }, 95);
  }

  function registerGraze(hx, hy) {
    grazes += 1;
    grazeChain = grazeChainTimer > 0 ? grazeChain + 1 : 1;
    grazeChainTimer = 1.6;
    const mult = feverTimer > 0 ? 2 : 1;
    const pts = (15 + combo * 5 + Math.min(40, (grazeChain - 1) * 10)) * mult;
    score += pts;
    player.dashCooldown = Math.max(0, player.dashCooldown - 0.18);
    comboTimer = Math.min(COMBO_DURATION, comboTimer + 1.2);
    addFever(16);
    AudioSys.graze(grazeChain);
    HapticsSys.tap('light');
    spawnArc(player.x, player.y, hx, hy, palette.graze);
    spawnBurst((player.x + hx) / 2, (player.y + hy) / 2, palette.graze, 7, 115, 2.4);

    let label = `GRAZE +${pts}`;
    if (grazeChain === 2) label = `CLOSE! +${pts}`;
    else if (grazeChain === 3) label = `INSANE! +${pts}`;
    else if (grazeChain >= 4) label = `UNREAL! +${pts}`;
    spawnPopup(player.x, player.y - 24, label, palette.graze);
    checkMissions(0, 1);
  }

  function shatterHazard(index, hx, hy) {
    hazards.splice(index, 1);
    shatters += 1;
    const pts = 60 * (feverTimer > 0 ? 2 : 1);
    score += pts;
    hitstop = 0.035;
    shake = Math.max(shake, 8);
    AudioSys.shatter();
    HapticsSys.tap('medium');
    spawnBurst(hx, hy, palette.gem, 14, 190, 3.2, 'diamond');
    spawnRing(hx, hy, 8, 42, palette.gem, 0.28, 2.6);
    spawnPopup(hx, hy - 14, `SHATTER +${pts}`, palette.gem);
    checkMissions();
  }

  function handlePlayerHit(hx, hy, hazardIndex) {
    // During Overdrive dash, smash straight through hazards!
    if (feverTimer > 0 && player.dashTimer > 0 && hazardIndex >= 0) {
      shatterHazard(hazardIndex, hx, hy);
      return;
    }
    if (player.invuln > 0) return;
    if (player.shield) {
      player.shield = false;
      player.invuln = 1.25;
      hitstop = 0.045;
      shake = 10;
      AudioSys.shieldBreak();
      HapticsSys.tap('medium');
      spawnRing(player.x, player.y, 14, 118, palette.shield, 0.44, 3.6);
      spawnBurst(player.x, player.y, palette.shield, 22, 210, 3.5);
      spawnPopup(player.x, player.y - 24, 'SHIELD BREAK', palette.shield);
      hazards = hazards.filter(h => dist(h.x, h.y, player.x, player.y) > 118);
      return;
    }
    triggerGameOver('hit');
  }

  // ---- Update Loop ----
  function update(dt) {
    time += dt;

    for (const a of ambientDots) {
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      a.rot += a.vrot * dt;
      if (a.x < -20) a.x = W + 20;
      if (a.x > W + 20) a.x = -20;
      if (a.y < -20) a.y = H + 20;
      if (a.y > H + 20) a.y = -20;
    }

    if (shake > 0) shake = Math.max(0, shake - dt * 36);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy *= damp;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      rings[i].life -= dt;
      if (rings[i].life <= 0) rings.splice(i, 1);
    }

    for (let i = arcs.length - 1; i >= 0; i--) {
      arcs[i].life -= dt;
      if (arcs[i].life <= 0) arcs.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= dt * 38;
      popups[i].life -= dt;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }

    if (state !== 'playing') return;

    if (hitstop > 0) {
      hitstop = Math.max(0, hitstop - dt);
      return;
    }

    runTime += dt;
    AudioSys.tickMusic(dt);
    if (impactFlash > 0) impactFlash = Math.max(0, impactFlash - dt);
    if (spawnGrace > 0) spawnGrace = Math.max(0, spawnGrace - dt);
    if (slowTimer > 0) slowTimer = Math.max(0, slowTimer - dt);
    if (magnetTimer > 0) magnetTimer = Math.max(0, magnetTimer - dt);
    if (goldRushTimer > 0) goldRushTimer = Math.max(0, goldRushTimer - dt);
    if (feverTimer > 0) feverTimer = Math.max(0, feverTimer - dt);
    if (grazeChainTimer > 0) {
      grazeChainTimer -= dt;
      if (grazeChainTimer <= 0) grazeChain = 0;
    }

    if (waveActiveTimer > 0) {
      waveActiveTimer -= dt;
      if (waveActiveTimer <= 0) {
        waveActiveTimer = 0;
        wavesCleared += 1;
        bankShards += 3;
        runBankEarned += 3;
        safeSet(STORE.bank, bankShards);
        score += 200;
        AudioSys.fanfare();
        HapticsSys.tap('medium');
        spawnConfetti(player.x, player.y, 18);
        showToast('WAVE CLEAR', '+200 pts · +3 ◆ bonus!');
        syncBankUI();
      }
    }

    if (tutStep === 0 && (mode === 'rush' || mode === 'daily')) {
      rushTimeLeft -= dt;
      if (mode === 'daily' && !dailyGoalDoneRun && Math.floor(score) >= DAILY_TARGET) {
        dailyGoalDoneRun = true;
        AudioSys.fanfare();
        spawnConfetti(player.x, player.y, 26);
        showToast('DAILY TARGET!', 'Survive to claim +100 ◆');
      }
      if (rushTimeLeft <= 0) {
        rushTimeLeft = 0;
        triggerGameOver('time');
        return;
      }
    }

    // Classic Zone progression every 18s (+ Boss Wave on even zones!)
    if (tutStep === 0 && mode === 'classic') {
      const nextZone = 1 + Math.floor(runTime / 18);
      if (nextZone > zone) {
        zone = nextZone;
        AudioSys.zoneUp();
        HapticsSys.tap('medium');
        spawnRing(W / 2, H / 2, 20, Math.max(W, H) * 0.6, palette.shield, 0.6, 2.5);
        if (zone % 2 === 0) {
          triggerBossWave();
        } else {
          showToast(`ZONE ${zone}`, zone === 3 ? 'Nova bursts incoming!' : 'Speed rising!');
        }
        checkMissions();
      }
    } else if (mode === 'rush' && waveActiveTimer <= 0) {
      waveTimer -= dt;
      if (waveTimer <= 0) {
        waveTimer = 28.0;
        triggerBossWave();
      }
    }

    const timeScale = slowTimer > 0 ? 0.42 : 1;
    const zen = mode === 'zen';
    const rush = mode === 'rush' || mode === 'daily';
    const feverMult = feverTimer > 0 ? 2 : 1;

    if (combo > 1) {
      comboTimer -= dt;
      if (comboTimer <= 0) {
        combo = 1;
        comboTimer = 0;
      }
    }

    score += dt * (zen ? 2.5 : 4.2) * (1 + (combo - 1) * 0.16) * feverMult;

    // Live NEW BEST fanfare!
    if (!beatBestLive && bestByMode[mode] > 0 && Math.floor(score) > bestByMode[mode]) {
      beatBestLive = true;
      AudioSys.fanfare();
      HapticsSys.tap('medium');
      spawnConfetti(player.x, player.y, 24);
      showToast('NEW BEST', `${bestByMode[mode]} beaten!`);
    }

    if (player.dashCooldown > 0) player.dashCooldown = Math.max(0, player.dashCooldown - dt);
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);

    if (player.dashTimer > 0) {
      player.dashTimer = Math.max(0, player.dashTimer - dt);
      const dashSpeed = feverTimer > 0 ? 700 : 640;
      player.vx = player.dashDirX * dashSpeed;
      player.vy = player.dashDirY * dashSpeed;
      player.x += player.vx * dt;
      player.y += player.vy * dt;
    } else {
      let ix = 0, iy = 0;
      if (keys['ArrowLeft'] || keys['KeyA']) ix -= 1;
      if (keys['ArrowRight'] || keys['KeyD']) ix += 1;
      if (keys['ArrowUp'] || keys['KeyW']) iy -= 1;
      if (keys['ArrowDown'] || keys['KeyS']) iy += 1;

      const maxSpeed = 305;
      if (ix !== 0 || iy !== 0) {
        const len = Math.hypot(ix, iy);
        const accel = 1 - Math.exp(-16 * dt);
        player.vx = lerp(player.vx, (ix / len) * maxSpeed, accel);
        player.vy = lerp(player.vy, (iy / len) * maxSpeed, accel);
        player.lookX = lerp(player.lookX, ix / len, 0.35);
        player.lookY = lerp(player.lookY, iy / len, 0.35);
        player.x += player.vx * dt;
        player.y += player.vy * dt;
      } else if (pointerActive && pointerType === 'touch') {
        player.x += dragVelX;
        player.y += dragVelY;
        const speedEstimate = dt > 0 ? Math.hypot(dragVelX, dragVelY) / dt : 0;
        if (speedEstimate > 12) {
          const dlen = Math.hypot(dragVelX, dragVelY) || 1;
          player.vx = lerp(player.vx, dragVelX / Math.max(dt, 0.008), 0.55);
          player.vy = lerp(player.vy, dragVelY / Math.max(dt, 0.008), 0.55);
          player.lookX = lerp(player.lookX, dragVelX / dlen, 0.35);
          player.lookY = lerp(player.lookY, dragVelY / dlen, 0.35);
        } else {
          player.vx *= Math.exp(-14 * dt);
          player.vy *= Math.exp(-14 * dt);
        }
        dragVelX = 0;
        dragVelY = 0;
      } else if (pointerActive) {
        const dx = pointerX - player.x;
        const dy = pointerY - player.y;
        const d = Math.hypot(dx, dy);
        if (d > 4) {
          const targetSpd = Math.min(maxSpeed, d * 7.5);
          const accel = 1 - Math.exp(-18 * dt);
          player.vx = lerp(player.vx, (dx / d) * targetSpd, accel);
          player.vy = lerp(player.vy, (dy / d) * targetSpd, accel);
          player.lookX = lerp(player.lookX, dx / d, 0.35);
          player.lookY = lerp(player.lookY, dy / d, 0.35);
        } else {
          const damp = Math.exp(-14 * dt);
          player.vx *= damp;
          player.vy *= damp;
        }
        player.x += player.vx * dt;
        player.y += player.vy * dt;
      } else {
        const damp = Math.exp(-12 * dt);
        player.vx *= damp;
        player.vy *= damp;
        player.x += player.vx * dt;
        player.y += player.vy * dt;
      }
    }

    // Clamp inside safe arena bounds (strictly above bottom thumb control zone)
    const marginX = player.r + 10;
    const marginTop = player.r + 64;
    const maxY = getArenaBottom() - player.r - 10;
    if (player.x < marginX) { player.x = marginX; if (player.vx < 0) player.vx *= -0.25; }
    if (player.x > W - marginX) { player.x = W - marginX; if (player.vx > 0) player.vx *= -0.25; }
    if (player.y < marginTop) { player.y = marginTop; if (player.vy < 0) player.vy *= -0.25; }
    if (player.y > maxY) { player.y = maxY; if (player.vy > 0) player.vy *= -0.25; }

    player.trail.unshift({ x: player.x, y: player.y, dash: player.dashTimer > 0 });
    if (player.trail.length > 14) player.trail.pop();

    if (tutStep === 1 && player.trail.length >= 2) {
      tutMoveDist += Math.hypot(player.trail[0].x - player.trail[1].x, player.trail[0].y - player.trail[1].y);
      if (tutMoveDist >= 48) {
        tutStep = 2;
        AudioSys.pickup(1, false);
        HapticsSys.tap('light');
        spawnTutShard();
        syncTutUI();
      }
    }

    // Spawners (paused while interactive tutorial is active)
    if (tutStep === 0) {
      gemTimer -= dt;
      const maxGems = rush ? 6 : 4;
      if (gemTimer <= 0 && gems.length < maxGems) {
        spawnGem(rng() < (rush ? 0.28 : 0.12));
        gemTimer = rush ? rand(0.7, 1.3) : rand(1.3, 2.2);
      }

      if (spawnGrace <= 0) {
        drifterTimer -= dt * timeScale;
        if (drifterTimer <= 0) {
          spawnDrifter();
          const interval = zen
            ? Math.max(0.85, 1.85 - runTime * 0.01)
            : Math.max(0.32, (rush ? 0.92 : 1.12) - runTime * 0.015);
          drifterTimer = interval * rand(0.75, 1.16);
        }

        if (runTime > (zen ? 8.5 : 4.2)) {
          sweeperTimer -= dt * timeScale;
          if (sweeperTimer <= 0) {
            spawnSweeper();
            // Pair sweepers at Zone 4+ for adrenaline!
            if (!zen && zone >= 4 && rng() < 0.35) spawnSweeper();
            const interval = zen
              ? Math.max(5.5, 9.5 - runTime * 0.03)
              : Math.max(2.5, 6.0 - runTime * 0.055);
            sweeperTimer = interval * rand(0.85, 1.2);
          }
        }

        if (!zen && runTime > 11.5) {
          seekerTimer -= dt * timeScale;
          if (seekerTimer <= 0) {
            const activeSeekers = hazards.filter(h => h.type === 'seeker').length;
            if (activeSeekers < (zone >= 4 ? 3 : 2)) spawnSeeker();
            seekerTimer = Math.max(5.8, 11.0 - runTime * 0.06);
          }
        }

        if (!zen && (zone >= 3 || rush) && runTime > 18) {
          novaTimer -= dt * timeScale;
          if (novaTimer <= 0) {
            spawnNovaBurst();
            novaTimer = Math.max(7.0, 12.5 - zone * 0.6);
          }
        }
      }

      powerTimer -= dt;
      if (powerTimer <= 0) {
        spawnPowerup();
        powerTimer = zen ? rand(8.5, 13) : rand(10.5, 16);
      }

      if (!zen) {
        gateTimer -= dt * timeScale;
        if (gateTimer <= 0 && gates.length < 1) {
          spawnGate();
          gateTimer = Math.max(9.5, 15.5 - (zone - 1) * 0.9);
        }
      }
    }

    // Risk Gates update (fly through dashed gap for big points + Overdrive, or smash pylons during Overdrive dash!)
    for (let i = gates.length - 1; i >= 0; i--) {
      const gt = gates[i];
      gt.age += dt;
      gt.x += gt.vx * dt * timeScale;
      if (gt.x < -60 || gt.x > W + 60) {
        gates.splice(i, 1);
        continue;
      }
      const dx = Math.abs(player.x - gt.x);
      if (dx < gt.pillarW * 0.5 + player.r * 0.72) {
        const halfGap = gt.gap * 0.5;
        const dy = player.y - gt.y;
        const absDy = Math.abs(dy);
        if (absDy < halfGap - player.r * 0.25) {
          if (!gt.cleared) {
            gt.cleared = true;
            gatesCleared += 1;
            const pts = 150 * combo * feverMult;
            score += pts;
            addFever(28);
            AudioSys.gate();
            HapticsSys.tap('medium');
            spawnRing(gt.x, gt.y, 12, 68, palette.gate, 0.36, 2.8);
            spawnBurst(player.x, player.y, palette.gate, 14, 175, 3, 'diamond');
            spawnPopup(player.x, player.y - 24, `GATE +${pts}`, palette.gate);
            incrementCombo();
            checkMedals();
          }
        } else if (absDy < halfGap + gt.pillarH + player.r * 0.5) {
          if (feverTimer > 0 && player.dashTimer > 0) {
            gates.splice(i, 1);
            shatters += 1;
            const pts = 100 * feverMult;
            score += pts;
            hitstop = 0.035;
            shake = Math.max(shake, 9);
            AudioSys.shatter();
            HapticsSys.tap('medium');
            spawnBurst(gt.x, player.y, palette.gem, 16, 200, 3.4, 'diamond');
            spawnRing(gt.x, player.y, 10, 56, palette.gem, 0.32, 2.8);
            spawnPopup(gt.x, player.y - 18, `SMASH +${pts}`, palette.gem);
            checkMissions();
            checkMedals();
            continue;
          }
          handlePlayerHit(gt.x, player.y, -1);
          if (state !== 'playing') return;
        }
      }
    }

    // Gems update & pickup (huge pull during Magnet, Overdrive, or Gold Rush!)
    const pullRange = (magnetTimer > 0 || feverTimer > 0 || goldRushTimer > 0) ? Math.max(W, H) : 82;
    const pullSpeed = (magnetTimer > 0 || feverTimer > 0 || goldRushTimer > 0) ? 450 : 230;
    for (let i = gems.length - 1; i >= 0; i--) {
      const g = gems[i];
      g.age += dt;
      const d = dist(player.x, player.y, g.x, g.y);
      if (d < pullRange) {
        const pull = (pullRange > 200 ? 1 : (1 - d / pullRange)) * pullSpeed * dt;
        const ang = Math.atan2(player.y - g.y, player.x - g.x);
        g.x += Math.cos(ang) * pull;
        g.y += Math.sin(ang) * pull;
      }
      if (d < player.r + g.r + 6) {
        gems.splice(i, 1);
        const bankAdd = g.isSuper ? 3 : 1;
        shardsCollected += bankAdd;
        bankShards += bankAdd;
        runBankEarned += bankAdd;
        safeSet(STORE.bank, bankShards);

        const basePts = g.isSuper ? 75 : 25;
        const pts = basePts * combo * feverMult;
        score += pts;
        addFever(g.isSuper ? 26 : 13);
        AudioSys.pickup(combo, g.isSuper);
        HapticsSys.tap(g.isSuper ? 'medium' : 'light');
        const col = g.isSuper ? palette.superGem : palette.gem;
        spawnBurst(g.x, g.y, col, g.isSuper ? 16 : 11, g.isSuper ? 170 : 135, 3, 'diamond');
        spawnRing(g.x, g.y, 7, g.isSuper ? 38 : 28, col, 0.28, 2);
        spawnPopup(g.x, g.y - 12, g.isSuper ? `SUPER +${pts}` : `+${pts}`, col);
        incrementCombo();
        checkMissions(bankAdd, 0);
        syncBankUI();
        if (tutStep === 2) {
          tutStep = 3;
          syncTutUI();
        }
      }
    }

    // Powerups
    for (let i = powerups.length - 1; i >= 0; i--) {
      const p = powerups[i];
      p.age += dt;
      p.life -= dt;
      if (p.life <= 0) {
        powerups.splice(i, 1);
        continue;
      }
      if (dist(player.x, player.y, p.x, p.y) < player.r + p.r + 6) {
        powerups.splice(i, 1);
        const col = p.kind === 'shield' ? palette.shield
          : p.kind === 'magnet' ? palette.magnet
          : p.kind === 'emp' ? palette.emp
          : p.kind === 'gold' ? palette.gold
          : palette.slow;
        AudioSys.powerup(p.kind);
        HapticsSys.tap('medium');
        spawnBurst(p.x, p.y, col, 16, 165, 3.2);
        spawnRing(p.x, p.y, 9, 50, col, 0.36, 2.5);
        if (p.kind === 'shield') {
          player.shield = true;
          spawnPopup(p.x, p.y - 14, 'SHIELD', col);
        } else if (p.kind === 'magnet') {
          magnetTimer = 5.2 + getPowerBonus();
          spawnPopup(p.x, p.y - 14, 'MAGNET', col);
        } else if (p.kind === 'emp') {
          triggerEmpBlast();
        } else if (p.kind === 'gold') {
          triggerGoldRush();
        } else {
          slowTimer = 4.6 + getPowerBonus();
          spawnPopup(p.x, p.y - 14, 'SLOW-MO', col);
        }
      }
    }

    // Hazards
    const pHitR = player.r * 0.82;
    const pGrazeR = player.r + 20;

    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      h.age += dt;

      if (h.type === 'nova') {
        h.telegraph -= dt * timeScale;
        if (h.telegraph <= 0) {
          const ox = h.x, oy = h.y;
          hazards.splice(i, 1);
          spawnRing(ox, oy, 8, 52, palette.nova, 0.34, 2.5);
          const count = 6;
          const baseAng = rand(0, Math.PI * 2);
          const spd = 115 + Math.min(90, runTime * 1.4);
          for (let k = 0; k < count; k++) {
            const a = baseAng + (k * Math.PI * 2) / count;
            hazards.push({
              type: 'drifter',
              x: ox, y: oy,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              r: 9.5,
              rot: a,
              vrot: 3,
              grazed: false,
              age: 0,
            });
          }
        }
        continue;
      }

      const arenaBottom = getArenaBottom();
      if (h.type === 'drifter') {
        h.x += h.vx * dt * timeScale;
        h.y += h.vy * dt * timeScale;
        h.rot += h.vrot * dt * timeScale;
        if (h.x < -75 || h.x > W + 75 || h.y < -75 || h.y > H + 75) {
          hazards.splice(i, 1);
          continue;
        }
        const d = dist(player.x, player.y, h.x, h.y);
        if (d < pHitR + h.r * 0.82) {
          const prevLen = hazards.length;
          handlePlayerHit(h.x, h.y, i);
          if (state !== 'playing') return;
          if (hazards.length !== prevLen) break;
        } else if (!h.grazed && d < pGrazeR + h.r && h.x > 0 && h.x < W && h.y > 0 && h.y < arenaBottom) {
          h.grazed = true;
          registerGraze(h.x, h.y);
        }
      } else if (h.type === 'sweeper') {
        if (h.telegraph > 0) {
          h.telegraph -= dt * timeScale;
          continue;
        }
        h.x += h.vx * dt * timeScale;
        h.y += h.vy * dt * timeScale;
        if (h.x < -h.len - 50 || h.x > W + h.len + 50 || h.y < -h.len - 50 || h.y > H + h.len + 50) {
          hazards.splice(i, 1);
          continue;
        }
        const half = h.len * 0.5 - h.thick * 0.5;
        const cx = h.horiz ? clamp(player.x, h.x - half, h.x + half) : h.x;
        const cy = h.horiz ? h.y : clamp(player.y, h.y - half, h.y + half);
        const d = dist(player.x, player.y, cx, cy);
        if (d < pHitR + h.thick * 0.45) {
          const prevLen = hazards.length;
          handlePlayerHit(cx, cy, i);
          if (state !== 'playing') return;
          if (hazards.length !== prevLen) break;
        } else if (!h.grazed && d < pGrazeR + h.thick * 0.5 && cx > 0 && cx < W && cy > 0 && cy < arenaBottom) {
          h.grazed = true;
          registerGraze(cx, cy);
        }
      } else if (h.type === 'seeker') {
        h.life -= dt * timeScale;
        if (h.life <= 0) {
          spawnBurst(h.x, h.y, palette.seeker, 8, 80, 2);
          hazards.splice(i, 1);
          continue;
        }
        const targetAng = Math.atan2(player.y - h.y, player.x - h.x);
        let diff = targetAng - h.ang;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const turnRate = 1.95 * dt * timeScale;
        h.ang += clamp(diff, -turnRate, turnRate);
        h.x += Math.cos(h.ang) * h.speed * dt * timeScale;
        h.y += Math.sin(h.ang) * h.speed * dt * timeScale;

        const d = dist(player.x, player.y, h.x, h.y);
        if (d < pHitR + h.r * 0.78) {
          const prevLen = hazards.length;
          handlePlayerHit(h.x, h.y, i);
          if (state !== 'playing') return;
          if (hazards.length !== prevLen) break;
        } else if (!h.grazed && d < pGrazeR + h.r * 0.8 && h.x > 0 && h.x < W && h.y > 0 && h.y < arenaBottom) {
          h.grazed = true;
          registerGraze(h.x, h.y);
        }
      }
    }

    // Update radial dash ring button
    const maxCd = feverTimer > 0 ? 0.55 : 0.98;
    const readyFrac = player.dashCooldown > 0 ? clamp(1 - player.dashCooldown / maxCd, 0, 1) : 1;
    dashRingProg.style.strokeDashoffset = String(DASH_CIRC * (1 - readyFrac));
    btnDash.classList.toggle('cooling', player.dashCooldown > 0);
    btnDash.classList.toggle('fever', feverTimer > 0);
    dashLabel.textContent = feverTimer > 0 ? 'SMASH' : 'DASH';

    syncHUD();
  }

  // ---- Rendering ----
  function drawRoundedRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function render() {
    const skin = getActiveSkin();
    const orbColor = feverTimer > 0 ? palette.gem : (theme === 'light' ? skin.lightColor : skin.darkColor);
    const trailColor = feverTimer > 0 ? palette.gem : (skin.trail || palette.trail);

    ctx.save();

    if (shake > 0.2) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.45, 24, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
    bgGrad.addColorStop(0, palette.bgInner);
    bgGrad.addColorStop(1, palette.bgOuter);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(-20, -20, W + 40, H + 40);

    // Dynamic subtle Zone color tint shift (Classic progression)
    if (mode === 'classic' && state === 'playing' && zone > 1 && palette.zoneTints) {
      const zTint = palette.zoneTints[Math.min(palette.zoneTints.length - 1, zone - 1)];
      if (zTint) {
        ctx.fillStyle = zTint;
        ctx.fillRect(-20, -20, W + 40, H + 40);
      }
    }

    // Subtle spatial dot matrix
    ctx.fillStyle = palette.dot;
    const step = 38;
    const offsetX = (W % step) / 2;
    const offsetY = (H % step) / 2;
    for (let x = offsetX; x < W; x += step) {
      for (let y = offsetY; y < H; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.25, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Slow-mo wash
    if (slowTimer > 0 && state === 'playing') {
      ctx.fillStyle = palette.slowWash;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = palette.slow;
      ctx.globalAlpha = 0.7;
      ctx.fillRect(0, 0, W * clamp(slowTimer / (4.6 + getPowerBonus()), 0, 1), 3.5);
      ctx.globalAlpha = 1;
    }

    // Overdrive golden pulsing aura + radiating speed lines
    if (feverTimer > 0 && state === 'playing') {
      const pulse = 0.65 + Math.sin(time * 12) * 0.35;
      ctx.fillStyle = palette.feverWash;
      ctx.globalAlpha = pulse;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.strokeStyle = palette.gem;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1.6;
      const cx = W * 0.5, cy = H * 0.42;
      const maxR = Math.hypot(W, H) * 0.62;
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2 + Math.sin(time * 2 + k) * 0.04;
        const r0 = maxR * (0.48 + ((time * 2.4 + k * 0.37) % 0.28));
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
        ctx.stroke();
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    // Crisp impact flash (EMP / Overdrive / Boss Wave)
    if (impactFlash > 0 && state === 'playing') {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = clamp(impactFlash * 0.55, 0, 0.16);
      ctx.fillRect(-20, -20, W + 40, H + 40);
      ctx.restore();
    }

    // Ambient shapes on title screen
    if (state === 'title') {
      for (const a of ambientDots) {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.globalAlpha = 0.25;
        if (a.kind === 'gem') {
          ctx.fillStyle = palette.gem;
          ctx.beginPath();
          ctx.moveTo(0, -a.r);
          ctx.lineTo(a.r * 0.85, 0);
          ctx.lineTo(0, a.r);
          ctx.lineTo(-a.r * 0.85, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = palette.hazard;
          drawRoundedRect(-a.r, -a.r, a.r * 2, a.r * 2, a.r * 0.45);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    const arenaBottom = getArenaBottom();

    // Rings
    for (const r of rings) {
      const p = 1 - r.life / r.maxLife;
      const eased = 1 - Math.pow(1 - p, 2);
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = (1 - p) * 0.72;
      ctx.lineWidth = r.width * (1 - p * 0.6);
      ctx.beginPath();
      ctx.arc(r.x, r.y, lerp(r.r0, r.r1, eased), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Graze electric spark arcs
    for (const a of arcs) {
      const frac = clamp(a.life / a.maxLife, 0, 1);
      ctx.save();
      ctx.strokeStyle = a.color;
      ctx.globalAlpha = frac;
      ctx.lineWidth = 2.2 * frac;
      ctx.beginPath();
      ctx.moveTo(a.x1, a.y1);
      const mx = (a.x1 + a.x2) / 2 + rand(-6, 6);
      const my = (a.y1 + a.y2) / 2 + rand(-6, 6);
      ctx.quadraticCurveTo(mx, my, a.x2, a.y2);
      ctx.stroke();
      ctx.restore();
    }

    // Sweeper & Nova telegraphs
    for (const h of hazards) {
      if (h.type === 'sweeper' && h.telegraph > 0) {
        const p = 1 - h.telegraph / h.teleMax;
        ctx.save();
        ctx.strokeStyle = palette.sweeperTele;
        ctx.lineWidth = 1.8 + Math.sin(p * Math.PI * 6) * 0.8;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        if (h.horiz) { ctx.moveTo(0, h.y); ctx.lineTo(W, h.y); }
        else { ctx.moveTo(h.x, 0); ctx.lineTo(h.x, arenaBottom); }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = palette.sweeper;
        ctx.globalAlpha = 0.45 + 0.55 * (Math.sin(p * Math.PI * 8) * 0.5 + 0.5);
        const wx = h.horiz ? (h.vx > 0 ? 12 : W - 12) : h.x;
        const wy = h.horiz ? h.y : (h.vy > 0 ? 12 : arenaBottom - 12);
        ctx.beginPath();
        ctx.arc(wx, wy, 4.5 + p * 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (h.type === 'nova') {
        const p = 1 - h.telegraph / h.teleMax;
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.strokeStyle = palette.nova;
        ctx.globalAlpha = 0.4 + p * 0.6;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 12 + (1 - p) * 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = palette.nova;
        ctx.beginPath();
        ctx.arc(0, 0, 4 + p * 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Gems
    for (const g of gems) {
      const bob = Math.sin(time * 4.6 + g.pulse) * 2.8;
      const sc = clamp(g.age * 5, 0, 1);
      const s = Math.max(0.01, g.r * (1 + Math.sin(time * 6.4 + g.pulse) * 0.09) * sc);
      const col = g.isSuper ? palette.superGem : palette.gem;
      ctx.save();
      ctx.translate(g.x, g.y + bob);
      ctx.fillStyle = palette.gemGlow;
      ctx.beginPath();
      ctx.arc(0, 0, s * (g.isSuper ? 2.4 : 2.0), 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(Math.sin(time * 2.4 + g.pulse) * 0.16);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.18);
      ctx.lineTo(s * 0.88, 0);
      ctx.lineTo(0, s * 1.18);
      ctx.lineTo(-s * 0.88, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = palette.gemCore;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.55);
      ctx.lineTo(s * 0.36, -s * 0.05);
      ctx.lineTo(0, s * 0.25);
      ctx.lineTo(-s * 0.36, -s * 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Risk Gates
    for (const gt of gates) {
      const halfGap = gt.gap * 0.5;
      ctx.save();
      ctx.translate(gt.x, gt.y);
      // Glowing safe gap ribbon
      ctx.fillStyle = gt.cleared ? palette.shieldGlow : palette.gateSoft;
      ctx.fillRect(-gt.pillarW * 0.65, -halfGap, gt.pillarW * 1.3, gt.gap);
      ctx.strokeStyle = gt.cleared ? palette.shield : palette.gate;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(0, -halfGap + 3);
      ctx.lineTo(0, halfGap - 3);
      ctx.stroke();
      ctx.setLineDash([]);
      // Solid red top & bottom pylons
      ctx.fillStyle = palette.hazard;
      drawRoundedRect(-gt.pillarW / 2, -halfGap - gt.pillarH, gt.pillarW, gt.pillarH, 4);
      ctx.fill();
      drawRoundedRect(-gt.pillarW / 2, halfGap, gt.pillarW, gt.pillarH, 4);
      ctx.fill();
      ctx.restore();
    }

    // Powerups
    for (const p of powerups) {
      const col = p.kind === 'shield' ? palette.shield
        : p.kind === 'magnet' ? palette.magnet
        : p.kind === 'emp' ? palette.emp
        : p.kind === 'gold' ? palette.gold
        : palette.slow;
      const glow = p.kind === 'shield' ? palette.shieldGlow
        : p.kind === 'magnet' ? palette.magnetGlow
        : p.kind === 'emp' ? palette.empGlow
        : p.kind === 'gold' ? palette.goldGlow
        : palette.slowGlow;
      const pulse = 1 + Math.sin(time * 5.2) * 0.1;
      const fadeOut = p.life < 2 ? (Math.sin(time * 18) > 0 ? 1 : 0.35) : 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = fadeOut;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 2.05 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, p.r * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = col;
      if (p.kind === 'shield') {
        ctx.beginPath();
        ctx.moveTo(0, -5.5); ctx.lineTo(5, -2.8); ctx.lineTo(4, 2.8);
        ctx.lineTo(0, 6); ctx.lineTo(-4, 2.8); ctx.lineTo(-5, -2.8);
        ctx.closePath();
        ctx.fill();
      } else if (p.kind === 'magnet') {
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.arc(0, -1, 4.5, Math.PI, 0, false);
        ctx.lineTo(4.5, 5);
        ctx.moveTo(-4.5, -1);
        ctx.lineTo(-4.5, 5);
        ctx.stroke();
      } else if (p.kind === 'emp') {
        ctx.lineWidth = 2;
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'gold') {
        ctx.beginPath();
        ctx.moveTo(0, -6.5); ctx.lineTo(2, -2); ctx.lineTo(6.5, 0); ctx.lineTo(2, 2);
        ctx.lineTo(0, 6.5); ctx.lineTo(-2, 2); ctx.lineTo(-6.5, 0); ctx.lineTo(-2, -2);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(-4.5, -5); ctx.lineTo(4.5, -5); ctx.lineTo(0, 0);
        ctx.lineTo(4.5, 5); ctx.lineTo(-4.5, 5); ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Hazards
    for (const h of hazards) {
      if (h.type === 'drifter') {
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rot);
        ctx.fillStyle = palette.hazardSoft;
        drawRoundedRect(-h.r - 3.5, -h.r - 3.5, (h.r + 3.5) * 2, (h.r + 3.5) * 2, h.r * 0.55);
        ctx.fill();
        ctx.fillStyle = palette.hazard;
        drawRoundedRect(-h.r, -h.r, h.r * 2, h.r * 2, h.r * 0.42);
        ctx.fill();
        ctx.restore();
      } else if (h.type === 'sweeper' && h.telegraph <= 0) {
        ctx.save();
        ctx.translate(h.x, h.y);
        const w = h.horiz ? h.len : h.thick;
        const hh = h.horiz ? h.thick : h.len;
        ctx.fillStyle = palette.sweeper;
        drawRoundedRect(-w / 2, -hh / 2, w, hh, h.thick / 2);
        ctx.fill();
        ctx.restore();
      } else if (h.type === 'seeker') {
        const fade = h.life < 1.2 ? h.life / 1.2 : 1;
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.ang);
        ctx.globalAlpha = fade;
        ctx.fillStyle = palette.seeker;
        ctx.beginPath();
        ctx.moveTo(h.r * 1.28, 0);
        ctx.lineTo(-h.r * 0.9, -h.r * 0.85);
        ctx.lineTo(-h.r * 0.45, 0);
        ctx.lineTo(-h.r * 0.9, h.r * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Player & Skin Trail
    if (state === 'playing' || state === 'paused') {
      for (let i = 0; i < player.trail.length; i++) {
        const pt = player.trail[i];
        const frac = 1 - i / player.trail.length;
        ctx.save();
        ctx.globalAlpha = frac * (pt.dash ? 0.78 : 0.42);
        if (skin.fx === 'halo') {
          ctx.strokeStyle = trailColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, player.r * (0.45 + frac * 0.55), 0, Math.PI * 2);
          ctx.stroke();
        } else if (skin.fx === 'diamonds') {
          ctx.fillStyle = trailColor;
          const dr = player.r * (0.3 + frac * 0.45);
          ctx.translate(pt.x, pt.y);
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-dr / 2, -dr / 2, dr, dr);
        } else {
          ctx.fillStyle = trailColor;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, player.r * (0.32 + frac * 0.56), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (magnetTimer > 0 && state === 'playing') {
        ctx.save();
        ctx.strokeStyle = palette.magnet;
        ctx.globalAlpha = 0.28 + Math.sin(time * 8) * 0.12;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.r + 22 + Math.sin(time * 6) * 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (player.dashCooldown > 0) {
        const maxCd = feverTimer > 0 ? 0.55 : 0.98;
        const readyFrac = 1 - player.dashCooldown / maxCd;
        ctx.save();
        ctx.strokeStyle = palette.dashRing;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.r + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * readyFrac);
        ctx.stroke();
        ctx.restore();
      }

      if (player.shield) {
        ctx.save();
        ctx.strokeStyle = palette.shield;
        ctx.lineWidth = 2.6;
        const sr = player.r + 9 + Math.sin(time * 6) * 1.2;
        ctx.beginPath();
        ctx.arc(player.x, player.y, sr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = palette.shieldGlow;
        ctx.globalAlpha = 0.55;
        ctx.fill();
        ctx.restore();
      }

      const speed = Math.hypot(player.vx, player.vy);
      const stretch = clamp(speed / 980, 0, player.dashTimer > 0 ? 0.36 : 0.17);
      const angle = speed > 10 ? Math.atan2(player.vy, player.vx) : Math.atan2(player.lookY, player.lookX);

      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.rotate(angle);
      ctx.scale(1 + stretch, 1 - stretch * 0.65);

      if (player.invuln > 0 && player.dashTimer <= 0 && Math.floor(time * 16) % 2 === 0) {
        ctx.globalAlpha = 0.55;
      }
      if (feverTimer > 0) {
        ctx.fillStyle = palette.gemGlow;
        ctx.beginPath();
        ctx.arc(0, 0, player.r * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = orbColor;
      ctx.beginPath();
      ctx.arc(0, 0, player.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.playerEye;
      ctx.beginPath();
      ctx.arc(player.r * 0.36, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Interactive tutorial pulsing guide halo (Step 1: player, Step 2: shard)
      if (state === 'playing' && tutStep === 1) {
        const pr = player.r + 12 + Math.sin(time * 5.5) * 5;
        ctx.save();
        ctx.strokeStyle = palette.gem;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(player.x, player.y, pr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (state === 'playing' && tutStep === 2 && gems.length > 0) {
        const tg = gems[0];
        const pr = tg.r + 14 + Math.sin(time * 6.5) * 6;
        ctx.save();
        ctx.strokeStyle = palette.gem;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(tg.x, tg.y, pr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Particles
    for (const p of particles) {
      const frac = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = frac;
      const pr = p.r * (0.4 + frac * 0.6);
      if (p.shape === 'diamond') {
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-pr, -pr, pr * 2, pr * 2);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Score popups
    ctx.save();
    ctx.font = '800 13px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    for (const pop of popups) {
      const frac = clamp(pop.life / pop.maxLife, 0, 1);
      ctx.globalAlpha = Math.min(1, frac * 1.4);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
    }
    ctx.restore();

    // Dedicated Bottom Thumb Control Zone (mobile/touch) OR clean minimal bar (desktop landscape)
    if (state === 'playing' || state === 'paused') {
      ctx.save();
      if (useThumbZone()) {
        ctx.fillStyle = theme === 'light' ? '#ebe6dc' : '#0f131b';
        ctx.fillRect(-20, arenaBottom, W + 40, H - arenaBottom + 40);

        // Subtle grip dots inside pad so it feels like a real trackpad
        ctx.fillStyle = palette.dot;
        const gxStep = 24;
        for (let gx = 24; gx < W - 108; gx += gxStep) {
          for (let gy = arenaBottom + 24; gy < H - 18; gy += 22) {
            ctx.beginPath();
            ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Architectural divider line
        ctx.strokeStyle = feverTimer > 0 ? palette.gem : palette.ring;
        ctx.lineWidth = feverTimer > 0 ? 2.4 : 1.4;
        ctx.beginPath();
        ctx.moveTo(0, arenaBottom);
        ctx.lineTo(W, arenaBottom);
        ctx.stroke();

        // Integrated Overdrive & Combo progress bars right along divider
        if (feverTimer > 0) {
          ctx.fillStyle = palette.gem;
          ctx.fillRect(0, arenaBottom - 2, W * clamp(feverTimer / FEVER_DURATION, 0, 1), 4);
        } else {
          if (fever > 0) {
            ctx.fillStyle = palette.gem;
            ctx.fillRect(0, arenaBottom - 1.5, W * clamp(fever / 100, 0, 1), 3.5);
          }
          if (combo > 1) {
            const barW = Math.min(130, W * 0.36);
            ctx.fillStyle = palette.shield;
            drawRoundedRect(18, arenaBottom + 10, barW * clamp(comboTimer / COMBO_DURATION, 0, 1), 3, 2);
            ctx.fill();
          }
        }

        // First-run subtle label inside the thumb pad
        if (state === 'playing' && (!hasDragged || runTime < 6.0)) {
          const alpha = hasDragged ? clamp(1 - runTime / 6.0, 0, 1) * 0.55 : (0.62 + Math.sin(time * 3.5) * 0.22);
          const padCenterX = Math.max(88, (W - 114) * 0.5);
          const padCenterY = arenaBottom + (H - arenaBottom) * 0.5;
          ctx.globalAlpha = alpha * 0.65;
          ctx.strokeStyle = theme === 'light' ? '#1b2232' : '#f3f5fa';
          ctx.setLineDash([4, 5]);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(padCenterX, padCenterY - 12, 19, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = theme === 'light' ? '#1b2232' : '#f3f5fa';
          ctx.beginPath();
          ctx.arc(padCenterX, padCenterY - 12, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.font = '700 11px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('SLIDE HERE TO MOVE', padCenterX, padCenterY + 26);
        }

        // Virtual thumb reticle anchor while dragging with touch
        if (pointerActive && pointerType === 'touch') {
          const rx = dragStartX;
          const ry = dragStartY;
          const dx = dragCurX - rx;
          const dy = dragCurY - ry;
          const dlen = Math.hypot(dx, dy);
          const maxR = 38;
          const kx = dlen > maxR ? rx + (dx / dlen) * maxR : dragCurX;
          const ky = dlen > maxR ? ry + (dy / dlen) * maxR : dragCurY;

          ctx.globalAlpha = 0.42;
          ctx.strokeStyle = feverTimer > 0 ? palette.gem : palette.player;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(rx, ry, maxR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.globalAlpha = 0.68;
          ctx.fillStyle = feverTimer > 0 ? palette.gem : palette.player;
          ctx.beginPath();
          ctx.arc(kx, ky, 13, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Desktop landscape: clean full-height arena with slim Overdrive/Combo bar along bottom edge
        if (feverTimer > 0) {
          ctx.fillStyle = palette.gem;
          ctx.fillRect(0, H - 4, W * clamp(feverTimer / FEVER_DURATION, 0, 1), 4);
        } else {
          if (fever > 0) {
            ctx.fillStyle = palette.gem;
            ctx.fillRect(0, H - 3.5, W * clamp(fever / 100, 0, 1), 3.5);
          }
          if (combo > 1) {
            const barW = Math.min(180, W * 0.25);
            ctx.fillStyle = palette.shield;
            drawRoundedRect(18, H - 14, barW * clamp(comboTimer / COMBO_DURATION, 0, 1), 3.5, 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    // Off-screen Threat Radar Chevrons (incoming Drifters & Seekers only)
    if (state === 'playing') {
      for (const h of hazards) {
        if (h.type !== 'drifter' && h.type !== 'seeker') continue;
        const outsideTop = h.y < 14;
        const outsideBottom = h.y > arenaBottom - 6;
        const outsideLeft = h.x < 10;
        const outsideRight = h.x > W - 10;
        if (!outsideTop && !outsideBottom && !outsideLeft && !outsideRight) continue;

        const ex = clamp(h.x, 16, W - 16);
        const ey = clamp(h.y, 70, arenaBottom - 16);
        const distOut = Math.hypot(h.x - ex, h.y - ey);
        if (distOut > 190) continue;

        const hvx = h.type === 'seeker' ? Math.cos(h.ang) * h.speed : h.vx;
        const hvy = h.type === 'seeker' ? Math.sin(h.ang) * h.speed : h.vy;
        const movingInward = (ex - h.x) * hvx + (ey - h.y) * hvy > 0;
        if (!movingInward) continue;

        const prox = clamp(1 - distOut / 190, 0.25, 1);
        const ang = Math.atan2(h.y - ey, h.x - ex);
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(ang);
        ctx.fillStyle = h.type === 'seeker' ? palette.seeker : palette.hazard;
        ctx.globalAlpha = 0.48 + prox * 0.52;
        const sz = 5.5 + prox * 4.2;
        ctx.beginPath();
        ctx.moveTo(sz, 0);
        ctx.lineTo(-sz * 0.75, -sz * 0.75);
        ctx.lineTo(-sz * 0.35, 0);
        ctx.lineTo(-sz * 0.75, sz * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // ---- Main Loop ----
  let lastNow = performance.now();
  function loop(now) {
    try {
      const dt = clamp((now - lastNow) / 1000, 0, 0.05);
      lastNow = now;
      update(dt);
      render();
    } catch (_) {
      // Never let a single transient WebView/audio/canvas error permanently halt the frame loop
      lastNow = now;
      hitstop = 0;
    } finally {
      requestAnimationFrame(loop);
    }
  }

  // ---- Input Handlers ----
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }

    if (isAnySheetOpen()) {
      if (e.code === 'Escape' || e.code === 'KeyP') {
        AudioSys.click();
        closeSheets(true);
      } else if (e.code === 'KeyM') {
        toggleMute();
      }
      return;
    }

    keys[e.code] = true;

    if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      if (state === 'playing') triggerDash();
      else if (state === 'title' && e.code === 'Space') startGame();
      else if (state === 'gameover' && e.code === 'Space' && performance.now() - gameoverAt > 420) startGame();
    } else if (e.code === 'Enter') {
      if (state === 'title') startGame();
      else if (state === 'gameover' && performance.now() - gameoverAt > 420) startGame();
      else if (state === 'paused') togglePause();
    } else if (e.code === 'KeyP' || e.code === 'Escape') {
      if (state === 'playing' || state === 'paused') togglePause();
    } else if (e.code === 'KeyR') {
      if (state !== 'title') startGame();
    } else if (e.code === 'KeyM') {
      toggleMute();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return;
    // Ignore secondary touches while primary thumbstick drag is active
    if (pointerActive && pointerId !== null && e.pointerId !== pointerId) return;
    AudioSys.ensure();
    const now = performance.now();
    if (now - lastTapAt < 240) {
      triggerDash();
    }
    lastTapAt = now;

    pointerActive = true;
    pointerId = e.pointerId;
    pointerType = e.pointerType || 'mouse';
    if (pointerType === 'touch' && !hasTouchInput) {
      hasTouchInput = true;
      positionDashButton();
      syncControlHints();
    }
    pointerX = e.clientX;
    pointerY = e.clientY;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragCurX = e.clientX;
    dragCurY = e.clientY;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    dragVelX = 0;
    dragVelY = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointerActive || e.pointerId !== pointerId) return;
    if (pointerType === 'touch') {
      const dx = e.clientX - dragLastX;
      const dy = e.clientY - dragLastY;
      if (Math.hypot(dx, dy) > 1.5) hasDragged = true;
      dragVelX += dx * 1.55;
      dragVelY += dy * 1.55;
      dragLastX = e.clientX;
      dragLastY = e.clientY;
      dragCurX = e.clientX;
      dragCurY = e.clientY;
    } else {
      pointerX = e.clientX;
      pointerY = e.clientY;
    }
  });

  function endPointer(e) {
    if (pointerId !== null && (!e || e.pointerId === pointerId)) {
      pointerActive = false;
      pointerId = null;
      dragVelX = 0;
      dragVelY = 0;
    }
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);
  window.addEventListener('blur', clearInputs);

  // ---- UI Controls ----
  function toggleMute() {
    AudioSys.muted = !AudioSys.muted;
    safeSet(STORE.muted, AudioSys.muted ? '1' : '0');
    syncMuteIcons();
    if (!AudioSys.muted) AudioSys.click();
  }

  function setShopTab(tab) {
    const isUpgrades = tab === 'upgrades';
    tabSkins.classList.toggle('active', !isUpgrades);
    tabSkins.setAttribute('aria-selected', String(!isUpgrades));
    tabUpgrades.classList.toggle('active', isUpgrades);
    tabUpgrades.setAttribute('aria-selected', String(isUpgrades));
    skinGrid.classList.toggle('hidden', isUpgrades);
    upgradeGrid.classList.toggle('hidden', !isUpgrades);
    if (isUpgrades) renderUpgradesSheet();
    else renderSkinsSheet();
  }

  modePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const m = pill.dataset.mode;
      mode = (m === 'zen' || m === 'rush' || m === 'daily') ? m : 'classic';
      modePills.forEach(p => p.classList.toggle('active', p === pill));
      AudioSys.click();
      HapticsSys.tap('light');
      syncHUD();
    });
  });

  btnTheme.addEventListener('click', () => {
    applyTheme(theme === 'light' ? 'dark' : 'light');
    AudioSys.click();
    HapticsSys.tap('light');
  });
  btnMusic.addEventListener('click', () => {
    AudioSys.musicMuted = !AudioSys.musicMuted;
    safeSet(STORE.musicMuted, AudioSys.musicMuted ? '1' : '0');
    syncMuteIcons();
    AudioSys.click();
  });
  btnMute.addEventListener('click', toggleMute);
  btnPause.addEventListener('click', togglePause);
  btnStart.addEventListener('click', () => {
    if (!seenGuide) {
      AudioSys.ensure();
      AudioSys.click();
      helpStartPending = true;
      btnCloseHelp.textContent = 'GOT IT — PLAY';
      openSheet(overlayHelp, 'title');
      return;
    }
    startGame();
  });
  btnOpenHelp.addEventListener('click', () => {
    AudioSys.click();
    helpStartPending = false;
    btnCloseHelp.textContent = 'GOT IT';
    openSheet(overlayHelp, 'title');
  });
  btnPauseHelp.addEventListener('click', () => {
    AudioSys.click();
    helpStartPending = false;
    btnCloseHelp.textContent = 'BACK TO PAUSE';
    openSheet(overlayHelp, 'pause');
  });
  btnCloseHelp.addEventListener('click', () => {
    AudioSys.click();
    seenGuide = true;
    safeSet(STORE.seenGuide, '1');
    const shouldStart = helpStartPending;
    if (shouldStart) {
      closeSheets(false);
      startGame(!seenTut);
    } else {
      closeSheets(true);
    }
  });
  if (btnReplayTut) {
    btnReplayTut.addEventListener('click', () => {
      AudioSys.click();
      seenGuide = true;
      safeSet(STORE.seenGuide, '1');
      closeSheets(false);
      startGame(true);
    });
  }
  if (btnSkipTut) {
    btnSkipTut.addEventListener('click', () => {
      AudioSys.click();
      finishTutorial(true);
    });
  }
  btnResume.addEventListener('click', togglePause);
  btnRestartPaused.addEventListener('click', startGame);
  btnQuitToTitle.addEventListener('click', () => {
    AudioSys.click();
    showTitle();
  });
  btnRetry.addEventListener('click', startGame);
  btnGoHome.addEventListener('click', () => {
    AudioSys.click();
    showTitle();
  });
  tabSkins.addEventListener('click', () => {
    AudioSys.click();
    setShopTab('skins');
  });
  tabUpgrades.addEventListener('click', () => {
    AudioSys.click();
    setShopTab('upgrades');
  });
  btnOpenSkins.addEventListener('click', () => {
    AudioSys.click();
    setShopTab('skins');
    openSheet(overlaySkins, 'title');
  });
  btnGoSkins.addEventListener('click', () => {
    AudioSys.click();
    setShopTab('skins');
    openSheet(overlaySkins, 'gameover');
  });
  btnCloseSkins.addEventListener('click', () => {
    AudioSys.click();
    closeSheets(true);
  });
  btnOpenMissions.addEventListener('click', () => {
    AudioSys.click();
    renderMissionsSheet();
    openSheet(overlayMissions, 'title');
  });
  btnCloseMissions.addEventListener('click', () => {
    AudioSys.click();
    closeSheets(true);
  });
  function setStatsTab(tab) {
    const isMedals = tab === 'medals';
    tabStats.classList.toggle('active', !isMedals);
    tabStats.setAttribute('aria-selected', String(!isMedals));
    tabMedals.classList.toggle('active', isMedals);
    tabMedals.setAttribute('aria-selected', String(isMedals));
    statsGrid.classList.toggle('hidden', isMedals);
    medalGrid.classList.toggle('hidden', !isMedals);
    if (isMedals) renderMedalsSheet();
    else renderStatsSheet();
  }
  btnOpenStats.addEventListener('click', () => {
    AudioSys.click();
    setStatsTab('stats');
    openSheet(overlayStats, 'title');
  });
  tabStats.addEventListener('click', () => {
    AudioSys.click();
    setStatsTab('stats');
  });
  tabMedals.addEventListener('click', () => {
    AudioSys.click();
    setStatsTab('medals');
  });
  btnCloseStats.addEventListener('click', () => {
    AudioSys.click();
    closeSheets(true);
  });
  if (btnShareScore) {
    btnShareScore.addEventListener('click', () => {
      AudioSys.click();
      HapticsSys.tap('light');
      shareScore();
    });
  }
  if (btnDailyGift) {
    btnDailyGift.addEventListener('click', () => {
      AudioSys.click();
      renderGiftSheet();
      openSheet(overlayDailyGift, 'title');
    });
  }
  if (btnClaimGift) {
    btnClaimGift.addEventListener('click', () => {
      claimDailyGift();
    });
  }
  if (btnCloseGift) {
    btnCloseGift.addEventListener('click', () => {
      AudioSys.click();
      closeSheets(true);
    });
  }
  if (btnNextGoalAct) {
    btnNextGoalAct.addEventListener('click', () => {
      AudioSys.click();
      if (nextGoalAction === 'upgrades') {
        setShopTab('upgrades');
        openSheet(overlaySkins, 'gameover');
      } else if (nextGoalAction === 'medals') {
        setStatsTab('medals');
        openSheet(overlayStats, 'gameover');
      }
    });
  }
  [overlayHelp, overlaySkins, overlayMissions, overlayStats, overlayDailyGift].forEach((sheet) => {
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) {
        AudioSys.click();
        closeSheets(true);
      }
    });
  });
  btnDash.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    e.preventDefault();
    triggerDash();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInputs();
      AudioSys.suspend();
      if (state === 'playing') togglePause();
    } else {
      AudioSys.resume();
      lastNow = performance.now();
    }
  });

  // Native Android lifecycle & predictive back hooks
  window.__driftPause = () => {
    clearInputs();
    AudioSys.suspend();
    if (state === 'playing') togglePause();
  };
  window.__driftResume = () => {
    AudioSys.resume();
    lastNow = performance.now();
  };
  window.__driftBackPressed = () => {
    if (isAnySheetOpen()) {
      AudioSys.click();
      closeSheets(true);
      return true;
    }
    if (state === 'playing') {
      togglePause();
      return true;
    }
    if (state === 'paused' || state === 'gameover') {
      showTitle();
      return true;
    }
    return false;
  };

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  initAmbient();
  syncBankUI();
  syncRankUI();
  syncGiftUI();
  syncHUD();
  requestAnimationFrame(loop);
})();

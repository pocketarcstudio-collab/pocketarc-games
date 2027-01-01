(() => {
  'use strict';

  const W = 900, H = 500;
  const PW = 26, PH = 30;
  const MOVE_SPEED = 290;
  const JUMP_VEL = -515;
  const GRAVITY = 1520;
  const COYOTE = 0.11;
  const JUMP_BUF = 0.12;

  // --- OTA Level Pack Configuration ---
  const ENGINE_VERSION = 1;
  const REMOTE_LEVELS_URL = 'https://pocketarcstudio-collab.github.io/pocketarc-games/nope/levels.json';
  const PACK_CACHE_KEY = 'pocketarc_nope_pack_v1';
  const SAVE_KEY = 'pocketarc_nope_save_v1';
  const SUPPORTED_MODES = new Set([
    'soundSensor', 'corpseLadder', 'cfgBox', 'dragTitle', 'superJump',
    'tiltRoom', 'cloneR', 'cursorFloor', 'fakeCard', 'redBtn', 'shrinkRoom', 'finale',
  ]);

  // Bundled offline fallback (identical to www/levels.json)
  const DEFAULT_PACK = {"schemaVersion":1,"packVersion":1,"updatedAt":"2027-01-01","minEngineVersion":1,"levels":[{"id":"lv_01","minEngineVersion":1,"name":"01 · SHHH...","sys":"walking makes noise. that eye hears everything. know any way to stay quiet?","hint":"Tap the Mute button (🔊) at the top (or press M) so the Eye cannot hear you!","mode":"soundSensor","spawn":{"x":80,"y":360},"door":{"x":790,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120}],"spikes":[],"eye":{"x":470,"y":235,"radius":220}},{"id":"lv_02","minEngineVersion":1,"name":"02 · STACK YOUR MISTAKES","sys":"that ledge is way too high for one jump... maybe your past tries can help?","hint":"Hit the spike twice — your fallen selves stack into stairs right beside the wall!","mode":"corpseLadder","spawn":{"x":92,"y":360},"door":{"x":792,"y":214},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":640,"y":272,"w":260,"h":128}],"spikes":[{"x":500,"y":362,"w":32,"h":28}]},{"id":"lv_03","minEngineVersion":1,"name":"03 · SYSTEM.CFG","sys":"turn SPIKES off to pass the tunnel — wait, what happened to the bridge?","hint":"Uncheck SPIKES to slip under the spikes, stop before the gap, then turn SPIKES back ON to rebuild the bridge!","mode":"cfgBox","altLabel":"TUNNEL FLOOR","spawn":{"x":78,"y":360},"door":{"x":792,"y":332},"solids":[{"x":0,"y":390,"w":205,"h":120},{"x":205,"y":390,"w":225,"h":120,"toggleableFloor":true},{"x":220,"y":278,"w":170,"h":58},{"x":430,"y":390,"w":260,"h":28,"requiresSpikes":true},{"x":690,"y":390,"w":210,"h":120}],"spikes":[{"x":242,"y":362,"w":34,"h":28},{"x":294,"y":362,"w":34,"h":28},{"x":346,"y":362,"w":34,"h":28},{"x":544,"y":362,"w":34,"h":28}]},{"id":"lv_04","minEngineVersion":1,"name":"04 · DRAG THE TITLE","sys":"that gap is way wider than the sign. good thing you can ride it like a raft!","hint":"Drop the sign in front of the gap, hop on, then drag it sideways (while standing on it!) past the spike!","mode":"dragTitle","spawn":{"x":80,"y":360},"door":{"x":794,"y":332},"solids":[{"x":0,"y":390,"w":225,"h":120},{"x":675,"y":390,"w":225,"h":120}],"spikes":[{"x":435,"y":270,"w":32,"h":28,"inverted":true},{"x":695,"y":362,"w":32,"h":28}],"dragPlate":{"x":325,"y":120,"w":205,"h":36,"label":"04 · DRAG & RIDE ME"}},{"id":"lv_05","minEngineVersion":1,"name":"05 · SUPER JUMP","sys":"your jump got way stronger. try three light taps under the spiky ceiling.","hint":"Give Jump tiny quick taps (don’t hold!) to chain three short hops between floor and ceiling spikes.","mode":"superJump","spawn":{"x":66,"y":360},"door":{"x":804,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":180,"y":0,"w":540,"h":222}],"spikes":[{"x":240,"y":362,"w":32,"h":28},{"x":425,"y":362,"w":32,"h":28},{"x":610,"y":362,"w":32,"h":28},{"x":230,"y":222,"w":32,"h":28,"inverted":true},{"x":350,"y":222,"w":32,"h":28,"inverted":true},{"x":470,"y":222,"w":32,"h":28,"inverted":true},{"x":590,"y":222,"w":32,"h":28,"inverted":true}]},{"id":"lv_06","minEngineVersion":1,"name":"06 · TILTED ROOM","sys":"walking right tilts the whole floor downhill — and watch the gap in the middle.","hint":"Control your slide while fighting the lean, jump the gap and all three spikes!","mode":"tiltRoom","spawn":{"x":74,"y":360},"door":{"x":794,"y":332},"solids":[{"x":0,"y":390,"w":430,"h":120},{"x":525,"y":390,"w":375,"h":120}],"spikes":[{"x":245,"y":362,"w":32,"h":28},{"x":375,"y":362,"w":32,"h":28},{"x":650,"y":362,"w":32,"h":28}]},{"id":"lv_07","minEngineVersion":1,"name":"07 · PRESS R TO CLONE","sys":"one gate, TWO blue plates. guess one person isn’t enough...","hint":"Press R (or CLONE) on Plate 1, jump the spike, press R on Plate 2, then walk right out!","mode":"cloneR","spawn":{"x":74,"y":360},"door":{"x":796,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":660,"y":245,"w":28,"h":145,"isGate":true}],"plates":[{"x":205,"y":380,"w":62,"h":12},{"x":455,"y":380,"w":62,"h":12}],"spikes":[{"x":332,"y":362,"w":32,"h":28},{"x":560,"y":362,"w":32,"h":28}]},{"id":"lv_08","minEngineVersion":1,"name":"08 · PAINT YOUR FLOOR","sys":"the floor is gone AND spikes are floating in the gap. keep moving that hand!","hint":"Sweep your mouse or finger under your feet across the gap and jump cleanly over both floating spikes.","mode":"cursorFloor","spawn":{"x":72,"y":360},"door":{"x":796,"y":332},"solids":[{"x":0,"y":390,"w":185,"h":120},{"x":715,"y":390,"w":185,"h":120}],"spikes":[{"x":345,"y":362,"w":32,"h":28},{"x":540,"y":362,"w":32,"h":28}]},{"id":"lv_09","minEngineVersion":1,"name":"09 · FAKE VICTORY","sys":"congrats, you won! (also that eye is awake and there are spikes behind this card.)","hint":"1) Mute (M) to silence the Eye  2) Drag the \"YOU WON!\" card away  3) Jump both spikes to the real door!","mode":"fakeCard","spawn":{"x":74,"y":360},"door":{"x":796,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120}],"eye":{"x":470,"y":230,"radius":225},"spikes":[{"x":330,"y":362,"w":32,"h":28},{"x":560,"y":362,"w":32,"h":28}]},{"id":"lv_10","minEngineVersion":1,"name":"10 · DO NOT PRESS","sys":"okay fine, press the red button 4 times — if you can catch it!","hint":"The red button moves after every hit! Press it 4 times (quietly near the Eye!) to drop the exit gate.","mode":"redBtn","spawn":{"x":74,"y":360},"door":{"x":798,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":480,"y":322,"w":120,"h":20},{"x":710,"y":245,"w":28,"h":145,"isGate":true}],"eye":{"x":345,"y":230,"radius":200},"redButton":{"x":240,"y":368,"w":58,"h":22,"count":0,"needed":4,"cd":0,"spots":[{"x":240,"y":368},{"x":590,"y":368},{"x":511,"y":300},{"x":315,"y":368}]},"spikes":[{"x":400,"y":362,"w":32,"h":28}]},{"id":"lv_11","minEngineVersion":1,"name":"11 · SHRINKING ROOM","sys":"every jump squeezes the room tighter — three spikes and a raised exit. waste nothing!","hint":"Clear all 3 spikes and hop onto the raised ledge in as few jumps as possible before the walls close in!","mode":"shrinkRoom","spawn":{"x":96,"y":360},"door":{"x":758,"y":280},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":695,"y":338,"w":145,"h":60}],"spikes":[{"x":245,"y":362,"w":32,"h":28},{"x":425,"y":362,"w":32,"h":28},{"x":600,"y":362,"w":32,"h":28}]},{"id":"lv_12","minEngineVersion":1,"name":"12 · FINAL ESCAPE","sys":"the final test: quiet the eye, leave a clone, flip the switches, and cross the chasm!","hint":"1) Mute (M)  2) Press R on the blue plate  3) Turn SPIKES OFF through the tunnel  4) Turn SPIKES back ON to rebuild the bridge & hop out!","mode":"finale","altLabel":"GRAVITY = DOWN","spawn":{"x":64,"y":360},"door":{"x":806,"y":332},"solids":[{"x":0,"y":390,"w":560,"h":120},{"x":315,"y":245,"w":24,"h":145,"isGate":true},{"x":365,"y":278,"w":155,"h":58},{"x":560,"y":390,"w":195,"h":28,"requiresSpikes":true},{"x":755,"y":390,"w":145,"h":120}],"plates":[{"x":175,"y":380,"w":62,"h":12}],"eye":{"x":490,"y":225,"radius":220},"spikes":[{"x":385,"y":362,"w":32,"h":28},{"x":435,"y":362,"w":32,"h":28},{"x":485,"y":362,"w":32,"h":28},{"x":640,"y":362,"w":32,"h":28}]}]};

  // --- OTA Schema Validator (pure data only — zero remote code execution!) ---
  const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
  function validateLevelPack(data) {
    if (!data || typeof data !== 'object') return null;
    if (!Number.isInteger(data.packVersion) || data.packVersion < 1) return null;
    if (!Array.isArray(data.levels) || data.levels.length === 0) return null;

    const seen = new Set();
    const usable = [];
    for (const lv of data.levels) {
      if (!lv || typeof lv !== 'object') continue;
      if (!lv.id || typeof lv.id !== 'string' || seen.has(lv.id)) continue;
      if (!SUPPORTED_MODES.has(lv.mode)) continue;
      if (isNum(lv.minEngineVersion) && lv.minEngineVersion > ENGINE_VERSION) continue;
      if (!lv.name || !lv.sys || !lv.hint) continue;
      if (!lv.spawn || !isNum(lv.spawn.x) || !isNum(lv.spawn.y)) continue;
      if (!lv.door || !isNum(lv.door.x) || !isNum(lv.door.y)) continue;
      if (!Array.isArray(lv.solids) || lv.solids.length === 0) continue;
      if (!Array.isArray(lv.spikes)) continue;
      seen.add(lv.id);
      usable.push(lv);
    }
    if (usable.length === 0) return null;
    return {
      schemaVersion: data.schemaVersion || 1,
      packVersion: data.packVersion,
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : '',
      levels: usable,
    };
  }

  let currentPack = DEFAULT_PACK;
  let LEVELS = currentPack.levels;
  let otaSource = 'Bundled';

  // Load cached OTA pack if valid and at least as new as bundled fallback
  try {
    const rawPack = localStorage.getItem(PACK_CACHE_KEY);
    if (rawPack) {
      const parsed = validateLevelPack(JSON.parse(rawPack));
      if (parsed && parsed.packVersion >= DEFAULT_PACK.packVersion) {
        currentPack = parsed;
        LEVELS = parsed.levels;
        otaSource = 'Cached';
      }
    }
  } catch (_) {}

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  // --- Audio Synth ---
  let ac = null, muted = false;
  function ensureAc() {
    if (muted) return null;
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }
  function beep(f, d = 0.08, t = 'square', v = 0.05, ef = null, dl = 0) {
    const a = ensureAc(); if (!a) return;
    const now = a.currentTime + dl, o = a.createOscillator(), g = a.createGain();
    o.type = t; o.frequency.setValueAtTime(f, now);
    if (ef) o.frequency.exponentialRampToValueAtTime(Math.max(25, ef), now + d);
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(v, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + d);
    o.connect(g); g.connect(a.destination); o.start(now); o.stop(now + d + 0.02);
  }
  const sfxJump = () => beep(240, 0.09, 'triangle', 0.06, 460);
  const sfxClick = () => beep(640, 0.05, 'triangle', 0.05);
  const sfxDie = () => { beep(190, 0.14, 'sawtooth', 0.08, 65); beep(110, 0.18, 'square', 0.05, 42, 0.06); haptic(40); };
  const sfxWin = () => { [392, 523.25, 659.25, 783.99].forEach((f, i) => beep(f, 0.18, 'triangle', 0.07, null, i * 0.06)); haptic([15, 25, 30]); };
  const sfxAlarm = () => { beep(760, 0.11, 'sawtooth', 0.07, 420); beep(760, 0.11, 'sawtooth', 0.07, 420, 0.1); };
  const haptic = (p) => { try { navigator.vibrate?.(p); } catch (_) {} };

  // --- Save State (keyed by stable level ID so OTA inserts never scramble progress!) ---
  let save = { clearedIds: {}, deaths: 0, muted: false };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) save = Object.assign(save, JSON.parse(raw));
    muted = !!save.muted;
  } catch (_) {}
  const persist = () => { try { save.muted = muted; localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {} };

  // --- Runtime State ---
  let mode = 'title';
  let levelIdx = 0, time = 0, deathFreeze = 0, shake = 0, flash = 0;
  let solids = [], spikes = [], door = null, plates = [], eye = null, redBtn = null, dragPlate = null;
  let corpses = [], clones = [];
  let cursorWorld = { x: -200, y: -200, active: false };
  let draggingPlate = false, plateOffset = { x: 0, y: 0 };
  let roomShrink = 0, roomTilt = 0, eyeAlert = 0;
  let spikesOn = true, floorOn = true, gravDir = 1;
  let fakeCardOpen = false, particles = [];
  let quip = { text: '', x: 0, y: 0, life: 0 };
  let idleTime = 0, levelDeaths = 0, otaToastTimer = null;

  const p = { x: 80, y: 360, vx: 0, vy: 0, w: PW, h: PH, grounded: false, coyote: 0, jumpBuf: 0, facing: 1, squash: 0, dead: false };
  const keys = { L: false, R: false, J: false, JPressed: false };

  // --- DOM Refs ---
  const titleOverlay = document.getElementById('titleOverlay');
  const winOverlay = document.getElementById('winOverlay');
  const levelsModal = document.getElementById('levelsModal');
  const levelsHeaderEl = document.getElementById('levelsHeader');
  const otaStatusEl = document.getElementById('otaStatus');
  const otaToastEl = document.getElementById('otaToast');
  const btnPlay = document.getElementById('btnPlay');
  const lvlTitleEl = document.getElementById('lvlTitle');
  const narratorEl = document.getElementById('narrator');
  const deathCountEl = document.getElementById('deathCount');
  const btnMute = document.getElementById('btnMute');
  const sysPanel = document.getElementById('sysPanel');
  const chkSpikes = document.getElementById('chkSpikes');
  const chkFloor = document.getElementById('chkFloor');
  const chkAltLabel = document.getElementById('chkAltLabel');
  const hotfixToast = document.getElementById('hotfixToast');
  const fakeCard = document.getElementById('fakeCard');
  const padRBtn = document.getElementById('padRBtn');
  const resetHint = document.getElementById('resetHint');
  const lvlStripEl = document.getElementById('lvlStrip');
  const levelsGridEl = document.getElementById('levelsGrid');

  const say = (msg) => { narratorEl.textContent = msg; };
  function showOtaToast(msg) {
    otaToastEl.textContent = msg;
    otaToastEl.classList.remove('hidden');
    clearTimeout(otaToastTimer);
    otaToastTimer = setTimeout(() => otaToastEl.classList.add('hidden'), 3200);
  }
  function updateOtaUI() {
    btnPlay.textContent = `PLAY (${LEVELS.length})`;
    levelsHeaderEl.textContent = `${LEVELS.length} CHAMBERS`;
    otaStatusEl.textContent = `Pack v${currentPack.packVersion} · ${LEVELS.length} levels · ${otaSource}`;
  }
  const updateMuteUI = () => {
    btnMute.textContent = muted ? '🔇' : '🔊';
    btnMute.classList.toggle('btn-pulse', mode === 'play' && !muted && !!eye);
  };

  function getLevelsUrl() {
    const isWebSameOrigin = location.protocol === 'http:' || location.protocol === 'https:';
    const base = isWebSameOrigin ? './levels.json' : REMOTE_LEVELS_URL;
    return `${base}?t=${Date.now()}`;
  }

  async function syncLevelsOTA(manual = false) {
    if (manual) otaStatusEl.textContent = 'Checking for new levels...';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(getLevelsUrl(), { signal: controller.signal, cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const validated = validateLevelPack(json);
      if (!validated) throw new Error('Invalid pack schema');

      if (validated.packVersion > currentPack.packVersion) {
        const added = validated.levels.length - LEVELS.length;
        const curId = LEVELS[levelIdx]?.id;
        currentPack = validated;
        LEVELS = validated.levels;
        otaSource = 'Updated';
        try { localStorage.setItem(PACK_CACHE_KEY, JSON.stringify(validated)); } catch (_) {}
        const keepIdx = LEVELS.findIndex((lv) => lv.id === curId);
        if (keepIdx >= 0) levelIdx = keepIdx;
        renderLevels();
        updateOtaUI();
        const msg = added > 0 ? `NEW LEVELS ARRIVED! (+${added})` : `LEVELS UPDATED (v${validated.packVersion})!`;
        showOtaToast(msg);
        sfxWin();
      } else {
        otaSource = 'Up to date';
        updateOtaUI();
        if (manual) showOtaToast(`Already on latest pack (v${currentPack.packVersion})`);
      }
    } catch (_) {
      otaSource = 'Offline (local)';
      updateOtaUI();
      if (manual) showOtaToast('Offline — playing saved levels');
    } finally {
      clearTimeout(timer);
    }
  }

  function renderLevels() {
    lvlStripEl.innerHTML = ''; levelsGridEl.innerHTML = '';
    LEVELS.forEach((lv, i) => {
      const done = !!save.clearedIds[lv.id];
      const dot = document.createElement('button');
      dot.className = 'lvl-dot' + (i === levelIdx ? ' active' : '') + (done ? ' done' : '');
      dot.textContent = String(i + 1).padStart(2, '0');
      dot.addEventListener('click', () => { ensureAc(); loadLevel(i, false, true); });
      lvlStripEl.appendChild(dot);

      const card = document.createElement('button');
      card.className = 'lvl-card' + (i === levelIdx ? ' active' : done ? ' done' : '');
      const numEl = document.createElement('div');
      numEl.className = 'lvl-card-num';
      numEl.textContent = String(i + 1).padStart(2, '0');
      const nameEl = document.createElement('div');
      nameEl.className = 'lvl-card-name';
      nameEl.textContent = lv.name.replace(/^\d+\s*[·.-]\s*/, '');
      card.append(numEl, nameEl);
      card.addEventListener('click', () => { ensureAc(); levelsModal.classList.add('hidden'); loadLevel(i, false, true); });
      levelsGridEl.appendChild(card);
    });
    updateOtaUI();
  }

  function loadLevel(idx, keepTitle = false, freshLevel = false) {
    if (freshLevel || idx !== levelIdx) { corpses = []; levelDeaths = 0; }
    levelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
    const lv = LEVELS[levelIdx];
    solids = lv.solids.map((s) => ({ ...s }));
    spikes = lv.spikes.map((s) => ({ ...s }));
    door = { ...lv.door };
    plates = (lv.plates || (lv.plate ? [lv.plate] : [])).map((pl) => ({ ...pl }));
    eye = lv.eye ? { ...lv.eye } : null;
    redBtn = lv.redButton ? { ...lv.redButton, spots: lv.redButton.spots ? lv.redButton.spots.map((sp) => ({ ...sp })) : null } : null;
    dragPlate = lv.dragPlate ? { ...lv.dragPlate } : null;
    clones = []; roomShrink = 0; roomTilt = 0; eyeAlert = 0; idleTime = 0;
    draggingPlate = false; deathFreeze = 0; particles = [];

    p.x = lv.spawn.x; p.y = lv.spawn.y; p.vx = 0; p.vy = 0;
    p.grounded = false; p.coyote = 0; p.jumpBuf = 0; p.facing = 1; p.squash = 0; p.dead = false;

    spikesOn = true; floorOn = true; gravDir = 1;
    chkSpikes.checked = true; chkFloor.checked = true;
    sysPanel.classList.toggle('hidden', lv.mode !== 'cfgBox' && lv.mode !== 'finale');
    if (lv.altLabel) chkAltLabel.textContent = lv.altLabel;

    hotfixToast.classList.toggle('hidden', lv.mode !== 'superJump');

    fakeCardOpen = (lv.mode === 'fakeCard' && !keepTitle);
    fakeCard.classList.toggle('hidden', !fakeCardOpen);
    fakeCard.style.left = '50%'; fakeCard.style.top = '50%';
    fakeCard.style.transform = 'translate(-50%, -50%)';

    const isCloneLvl = lv.mode === 'cloneR' || lv.mode === 'finale';
    padRBtn.classList.toggle('hidden', !isCloneLvl);
    resetHint.textContent = isCloneLvl ? 'CLONE' : 'R';

    lvlTitleEl.textContent = lv.name;
    deathCountEl.textContent = String(save.deaths);
    say(lv.sys);

    if (!keepTitle) { mode = 'play'; titleOverlay.classList.add('hidden'); }
    winOverlay.classList.add('hidden');
    updateMuteUI();
    renderLevels();
  }

  function burst(x, y, col, n = 14, sp = 180) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (0.25 + Math.random() * 0.75) * sp;
      particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0.35 + Math.random() * 0.3, max: 0.65, s: 2.5 + Math.random() * 3.5, col });
    }
  }

  function spawnClone() {
    const lv = LEVELS[levelIdx];
    if (lv.mode !== 'cloneR' && lv.mode !== 'finale') return;
    clones.push({ x: p.x, y: p.y, w: PW, h: PH });
    if (clones.length > 2) clones.shift();
    burst(p.x + PW / 2, p.y + PH / 2, '#4A8C9B', 12, 140);
    p.x = lv.spawn.x; p.y = lv.spawn.y; p.vx = 0; p.vy = 0;
    sfxClick();
    say('cloned instead of resetting! nice move.');
  }

  function kill(reason = 'nope.') {
    if (p.dead) return;
    p.dead = true; deathFreeze = 0.24; shake = 11; flash = 0.4;
    save.deaths++; levelDeaths++; persist();
    deathCountEl.textContent = String(save.deaths);

    if (LEVELS[levelIdx].mode === 'corpseLadder') {
      const n = corpses.length;
      const slots = [
        { x: 576, y: 360 },
        { x: 606, y: 330 },
        { x: 606, y: 360 },
        { x: 546, y: 360 },
      ];
      const slot = slots[n] || { x: 606, y: Math.max(210, 360 - n * 30) };
      corpses.push({ x: slot.x, y: slot.y, w: PW, h: PH });
      if (n === 0) say('first step stacked by the wall! one more should do it...');
      else if (n === 1) say('stairs are ready! jump the spike and climb up →');
      else say(`step #${corpses.length} added to the pile.`);
    } else if (levelDeaths === 3) {
      say('stuck? tap "hint?" on the right →');
    }

    burst(p.x + p.w / 2, p.y + p.h / 2, '#2B2D42', 16, 210);
    burst(p.x + p.w / 2, p.y + p.h / 2, '#C8553D', 10, 170);
    quip = { text: reason, x: Math.max(90, Math.min(W - 90, p.x + p.w / 2)), y: Math.max(60, p.y - 18), life: 1.0 };
    sfxDie();
  }

  function winLevel() {
    save.clearedIds[LEVELS[levelIdx].id] = true; persist(); sfxWin();
    burst(door.x + 20, door.y + 28, '#D4A359', 24, 210);
    if (levelIdx === LEVELS.length - 1) {
      mode = 'win';
      const d = save.deaths;
      document.getElementById('winStats').textContent = `Total Deaths: ${d}`;
      document.getElementById('winRank').textContent = d <= 6 ? 'Source Code Reader' : d <= 15 ? 'QA Menace' : d <= 28 ? 'Suspicious Legend' : 'Certified Lab Rat';
      renderLevels(); winOverlay.classList.remove('hidden');
    } else {
      loadLevel(levelIdx + 1, false, true);
    }
  }

  const aabb = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  function singlePlateOn(pl) {
    if (aabb(p, pl)) return true;
    return clones.some((c) => aabb(c, pl));
  }
  function platePressed() {
    if (!plates.length) return false;
    return plates.every((pl) => singlePlateOn(pl));
  }

  function getColliders() {
    const lv = LEVELS[levelIdx];
    const gateOpen = (lv.mode === 'redBtn' && redBtn && redBtn.count >= redBtn.needed) ||
                     ((lv.mode === 'cloneR' || lv.mode === 'finale') && platePressed());
    const arr = [];
    for (const s of solids) {
      if (s.toggleableFloor && !floorOn) continue;
      if (s.requiresSpikes && !spikesOn) continue;
      if (s.isGate && gateOpen) continue;
      arr.push(s);
    }
    if (dragPlate) arr.push(dragPlate);
    for (const c of corpses) arr.push(c);
    if (lv.mode === 'cursorFloor' && cursorWorld.active) {
      arr.push({ x: cursorWorld.x - 85, y: 390, w: 170, h: 22, isPainted: true });
    }
    return arr;
  }

  function update(dt) {
    time += dt;
    shake = Math.max(0, shake - dt * 36);
    flash = Math.max(0, flash - dt * 2.5);
    if (quip.life > 0) quip.life -= dt;
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i]; pt.life -= dt;
      if (pt.life <= 0) { particles.splice(i, 1); continue; }
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 420 * dt;
    }

    if (mode !== 'play') return;
    if (p.dead) { deathFreeze -= dt; if (deathFreeze <= 0) loadLevel(levelIdx, false, false); return; }

    const lv = LEVELS[levelIdx];
    const movingInput = keys.L || keys.R || keys.J;
    if (!movingInput) {
      idleTime += dt;
      if (idleTime > 5 && idleTime < 5.05) say('take your time, i’m paid hourly.');
    } else idleTime = 0;

    if (lv.mode === 'tiltRoom') {
      const targetTilt = (p.x - 240) * 0.00028;
      roomTilt += (Math.max(-0.08, Math.min(0.18, targetTilt)) - roomTilt) * Math.min(1, dt * 6);
    }

    if (eye && !muted) {
      const dist = Math.hypot((p.x + p.w / 2) - eye.x, (p.y + p.h / 2) - eye.y);
      if (dist < eye.radius && (Math.abs(p.vx) > 20 || !p.grounded)) {
        eyeAlert = Math.min(1, eyeAlert + dt * 3.8);
        if (eyeAlert >= 1) { sfxAlarm(); kill('too loud! (M)'); return; }
      } else eyeAlert = Math.max(0, eyeAlert - dt * 1.4);
    } else eyeAlert = Math.max(0, eyeAlert - dt * 3);

    if (redBtn) {
      redBtn.cd = Math.max(0, redBtn.cd - dt);
      if (redBtn.cd <= 0 && aabb(p, redBtn) && p.vy >= 0) {
        redBtn.count++; redBtn.cd = 0.45; p.vy = -310; sfxClick(); shake = 5;
        burst(redBtn.x + redBtn.w / 2, redBtn.y, '#C8553D', 14, 150);
        if (redBtn.count >= redBtn.needed) {
          sfxWin(); say('FINE. the gate is open. happy now?');
          burst(710, 320, '#D4A359', 24, 180);
        } else {
          if (redBtn.spots && redBtn.spots[redBtn.count]) {
            redBtn.x = redBtn.spots[redBtn.count].x;
            redBtn.y = redBtn.spots[redBtn.count].y;
            burst(redBtn.x + redBtn.w / 2, redBtn.y, '#D4A359', 10, 110);
          }
          say(['hey. stop that.', 'nope, moved it!', 'okay seriously stop!!'][redBtn.count - 1] || 'stop pressing that!');
        }
      }
    }

    const dir = (keys.R ? 1 : 0) - (keys.L ? 1 : 0);
    if (dir !== 0) p.facing = dir;
    p.vx = dir * MOVE_SPEED + (lv.mode === 'tiltRoom' ? roomTilt * 620 : 0);

    if (keys.JPressed) { p.jumpBuf = JUMP_BUF; keys.JPressed = false; }
    else p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    if (p.grounded) p.coyote = COYOTE; else p.coyote = Math.max(0, p.coyote - dt);

    const jumpPow = lv.mode === 'superJump' ? JUMP_VEL * 1.48 : JUMP_VEL;
    if (p.jumpBuf > 0 && p.coyote > 0) {
      p.vy = jumpPow * gravDir; p.grounded = false; p.coyote = 0; p.jumpBuf = 0; p.squash = -0.24;
      sfxJump();
      burst(p.x + p.w / 2, gravDir === 1 ? p.y + p.h : p.y, '#D4A359', 5, 80);
      if (lv.mode === 'shrinkRoom') {
        roomShrink = Math.min(280, roomShrink + 42);
        shake = 5;
        say('whoa, the walls just moved closer! watch your jumps.');
      }
    }
    if (!keys.J && ((gravDir === 1 && p.vy < -170) || (gravDir === -1 && p.vy > 170))) p.vy *= 0.85;
    p.vy = Math.max(-850, Math.min(850, p.vy + GRAVITY * gravDir * dt));
    p.squash *= 0.8;

    const minX = 6 + (lv.mode === 'shrinkRoom' ? roomShrink * 0.45 : 0);
    const maxX = W - p.w - 6 - (lv.mode === 'shrinkRoom' ? roomShrink * 0.45 : 0);
    const cols = getColliders();

    p.x = Math.max(minX, Math.min(maxX, p.x + p.vx * dt));
    for (const s of cols) {
      if (aabb(p, s)) { if (p.vx > 0) p.x = s.x - p.w; else if (p.vx < 0) p.x = s.x + s.w; }
    }

    const prevG = p.grounded; p.grounded = false; p.y += p.vy * dt;
    for (const s of cols) {
      if (aabb(p, s)) {
        if (gravDir === 1) {
          if (p.vy >= 0) { p.y = s.y - p.h; p.vy = 0; p.grounded = true; if (!prevG) p.squash = 0.28; }
          else if (p.vy < 0) { p.y = s.y + s.h; p.vy = 0; }
        } else {
          if (p.vy <= 0) { p.y = s.y + s.h; p.vy = 0; p.grounded = true; if (!prevG) p.squash = 0.28; }
          else if (p.vy > 0) { p.y = s.y - p.h; p.vy = 0; }
        }
      }
    }

    if (p.y > H + 60 || p.y < -80) { kill('gravity wins.'); return; }

    if (spikesOn) {
      for (const sp of spikes) {
        if (aabb(p, { x: sp.x + 5, y: sp.y + 5, w: sp.w - 10, h: sp.h - 6 })) { kill(); return; }
      }
    }
    if (aabb(p, { x: door.x + 2, y: door.y + 2, w: 38, h: 54 })) winLevel();
  }

  // --- Rendering (Warm Clay / Terracotta) ---
  let viewScale = 1, viewX = 0, viewY = 0;
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(r.width * dpr));
    canvas.height = Math.max(1, Math.floor(r.height * dpr));
    viewScale = Math.min(canvas.width / W, canvas.height / H);
    viewX = (canvas.width - W * viewScale) / 2;
    viewY = (canvas.height - H * viewScale) / 2;
  }
  window.addEventListener('resize', resize);
  const toWorld = (cx, cy) => {
    const r = canvas.getBoundingClientRect(), dpr = canvas.width / Math.max(1, r.width);
    return { x: ((cx - r.left) * dpr - viewX) / viewScale, y: ((cy - r.top) * dpr - viewY) / viewScale };
  };

  function draw() {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#E6D7C7'; ctx.fillRect(0, 0, canvas.width, canvas.height);

    const sx = shake ? (Math.random() - 0.5) * shake : 0, sy = shake ? (Math.random() - 0.5) * shake : 0;
    ctx.translate(viewX + sx * viewScale, viewY + sy * viewScale);
    ctx.scale(viewScale, viewScale);

    const lv = LEVELS[levelIdx];
    ctx.save();
    if (lv.mode === 'tiltRoom') { ctx.translate(W / 2, H / 2); ctx.rotate(roomTilt); ctx.translate(-W / 2, -H / 2); }

    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#F7EFE6'); bgGrad.addColorStop(1, '#E7D8C7');
    ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);

    const sunG = ctx.createRadialGradient(148, 118, 10, 148, 118, 130);
    sunG.addColorStop(0, 'rgba(212, 163, 89, 0.28)'); sunG.addColorStop(1, 'rgba(212, 163, 89, 0)');
    ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(148, 118, 130, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = 'rgba(212, 163, 89, 0.26)';
    for (let i = 0; i < 14; i++) {
      const mx = (i * 157 + time * 8 * ((i % 2) ? 1 : -0.6)) % W;
      const my = 50 + ((i * 97 + Math.sin(time * 0.7 + i) * 14) % 290);
      ctx.beginPath(); ctx.arc((mx + W) % W, my, 1.8 + (i % 2), 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = 'rgba(182, 160, 139, 0.16)';
    for (const ax of [190, 480, 740]) { ctx.beginPath(); ctx.arc(ax, 390, 62, Math.PI, 0); ctx.fill(); }

    if (lv.mode === 'shrinkRoom' && roomShrink > 0) {
      const cw = roomShrink * 0.45;
      ctx.fillStyle = '#B85440'; ctx.fillRect(0, 0, cw, H); ctx.fillRect(W - cw, 0, cw, H);
      ctx.fillStyle = '#D06E58'; ctx.fillRect(cw - 8, 0, 8, H); ctx.fillRect(W - cw, 0, 8, H);
    }

    if (eye) {
      ctx.save();
      ctx.fillStyle = muted ? 'rgba(79,138,107,0.08)' : `rgba(200,85,61,${0.08 + eyeAlert * 0.22})`;
      ctx.beginPath(); ctx.arc(eye.x, eye.y, eye.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = muted ? 'rgba(79,138,107,0.45)' : 'rgba(200,85,61,0.52)';
      ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.shadowColor = muted ? 'rgba(79,138,107,0.2)' : 'rgba(200,85,61,0.26)';
      ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.fillStyle = '#FFF9F2';
      ctx.beginPath(); ctx.ellipse(eye.x, eye.y, 32, muted ? 7 : 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = muted ? '#4F8A6B' : '#C8553D'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(eye.x, eye.y, 32, muted ? 7 : 20, 0, 0, Math.PI * 2); ctx.stroke();
      if (!muted) {
        ctx.fillStyle = eyeAlert > 0.2 ? '#A93F2A' : '#C8553D';
        ctx.beginPath(); ctx.arc(eye.x + (p.x - eye.x) * 0.025, eye.y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF9F2';
        ctx.beginPath(); ctx.arc(eye.x + (p.x - eye.x) * 0.025 - 2.5, eye.y - 3, 2.2, 0, Math.PI * 2); ctx.fill();
        if (eyeAlert > 0.08) {
          ctx.strokeStyle = `rgba(200,85,61,${0.35 + eyeAlert * 0.65})`; ctx.lineWidth = 2 + eyeAlert * 5;
          ctx.beginPath(); ctx.moveTo(eye.x, eye.y); ctx.lineTo(p.x + p.w / 2, p.y + p.h / 2); ctx.stroke();
        }
      }
      ctx.fillStyle = muted ? '#4F8A6B' : '#A93F2A';
      ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(muted ? 'MUTED (SAFE)' : 'HEARS NOISE!', eye.x, eye.y + 40);
      ctx.restore();
    }

    const gateOpen = (lv.mode === 'redBtn' && redBtn && redBtn.count >= redBtn.needed) ||
                     ((lv.mode === 'cloneR' || lv.mode === 'finale') && platePressed());
    for (const s of solids) {
      if (s.toggleableFloor && !floorOn) {
        ctx.save(); ctx.strokeStyle = 'rgba(79,138,107,0.38)'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]);
        ctx.strokeRect(s.x, s.y, s.w, s.h); ctx.restore(); continue;
      }
      if (s.requiresSpikes && !spikesOn) {
        ctx.save(); ctx.strokeStyle = 'rgba(200,85,61,0.52)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, 8); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#A93F2A'; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('NEEDS SPIKES = ON', s.x + s.w / 2, s.y + s.h / 2 + 0.5); ctx.restore(); continue;
      }
      if (s.isGate && gateOpen) {
        ctx.save(); ctx.strokeStyle = 'rgba(74,140,155,0.4)'; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
        ctx.strokeRect(s.x, s.y, s.w, s.h); ctx.restore(); continue;
      }
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.14)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
      ctx.fillStyle = s.isGate ? '#4A8C9B' : (s.requiresSpikes ? '#D58F79' : (s.toggleableFloor ? '#9AB8A5' : '#C9B8A6'));
      ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, s.y >= 385 && s.h > 80 ? 0 : 10); ctx.fill(); ctx.restore();
      ctx.fillStyle = s.isGate ? '#79B1BE' : (s.requiresSpikes ? '#E4AF9D' : (s.toggleableFloor ? '#B8D0C0' : '#DED0C0'));
      ctx.fillRect(s.x + 2, s.y, s.w - 4, 8);
    }

    if (lv.mode === 'cursorFloor') {
      if (cursorWorld.active) {
        const px = cursorWorld.x - 85;
        const g = ctx.createRadialGradient(cursorWorld.x, 390, 10, cursorWorld.x, 390, 120);
        g.addColorStop(0, 'rgba(74,140,155,0.28)'); g.addColorStop(1, 'rgba(74,140,155,0)');
        ctx.fillStyle = g; ctx.fillRect(px - 30, 310, 230, 140);
        ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.14)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
        ctx.fillStyle = 'rgba(74,140,155,0.72)'; ctx.beginPath(); ctx.roundRect(px, 390, 170, 22, 9); ctx.fill(); ctx.restore();
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(px + 8, 392, 154, 4);
      } else {
        ctx.fillStyle = '#4A8C9B'; ctx.font = '700 13px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText('← sweep cursor/finger here to sculpt floor →', W / 2, 340);
      }
    }

    if (dragPlate) {
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.18)'; ctx.shadowBlur = draggingPlate ? 20 : 12; ctx.shadowOffsetY = draggingPlate ? 9 : 5;
      ctx.fillStyle = draggingPlate ? '#D4A359' : '#FFF9F2'; ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(dragPlate.x, dragPlate.y, dragPlate.w, dragPlate.h, 12); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#2B2D42'; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(dragPlate.label, dragPlate.x + dragPlate.w / 2, dragPlate.y + dragPlate.h / 2 + 0.5);
    }

    for (const pl of plates) {
      const on = singlePlateOn(pl);
      ctx.fillStyle = on ? '#4F8A6B' : '#4A8C9B';
      ctx.beginPath(); ctx.roundRect(pl.x, pl.y + (on ? 5 : 0), pl.w, pl.h - (on ? 5 : 0), 4); ctx.fill();
    }

    if (redBtn) {
      const done = redBtn.count >= redBtn.needed;
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.16)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
      ctx.fillStyle = done ? '#4F8A6B' : '#C8553D';
      ctx.beginPath(); ctx.roundRect(redBtn.x, redBtn.y, redBtn.w, redBtn.h, [10, 10, 2, 2]); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(redBtn.x + 10, redBtn.y + 4, redBtn.w - 20, 4);
      ctx.fillStyle = '#2B2D42'; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(done ? 'OPENED' : `PRESS (${redBtn.count}/${redBtn.needed})`, redBtn.x + redBtn.w / 2, redBtn.y - 10);
    }

    for (const sp of spikes) {
      ctx.save(); ctx.globalAlpha = spikesOn ? 1 : 0.2;
      ctx.fillStyle = spikesOn ? '#C8553D' : '#9C8F82';
      ctx.beginPath();
      if (sp.inverted) { ctx.moveTo(sp.x, sp.y); ctx.quadraticCurveTo(sp.x + sp.w / 2, sp.y + sp.h + 4, sp.x + sp.w, sp.y); }
      else { ctx.moveTo(sp.x, sp.y + sp.h); ctx.quadraticCurveTo(sp.x + sp.w / 2, sp.y - 4, sp.x + sp.w, sp.y + sp.h); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }

    for (const c of corpses) {
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.14)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
      ctx.fillStyle = '#8F877F'; ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#F7EFE6'; ctx.font = '900 10px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('x x', c.x + c.w / 2, c.y + 12);
    }

    for (const c of clones) {
      ctx.fillStyle = 'rgba(74,140,155,0.42)'; ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, 8); ctx.fill();
      ctx.strokeStyle = '#4A8C9B'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
    }

    const glow = ctx.createRadialGradient(door.x + 21, door.y + 30, 4, door.x + 21, door.y + 30, 54);
    glow.addColorStop(0, 'rgba(212,163,89,0.42)'); glow.addColorStop(1, 'rgba(212,163,89,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(door.x + 21, door.y + 30, 54, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.18)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#2B2D42';
    ctx.beginPath(); ctx.arc(door.x + 22, door.y + 22, 22, Math.PI, 0);
    ctx.lineTo(door.x + 44, door.y + 58); ctx.lineTo(door.x, door.y + 58); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(door.x + 22, door.y + 22, 22, Math.PI, 0);
    ctx.lineTo(door.x + 44, door.y + 58); ctx.lineTo(door.x, door.y + 58); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = '#D4A359'; ctx.beginPath(); ctx.arc(door.x + 33, door.y + 34, 3.5, 0, Math.PI * 2); ctx.fill();

    if (!p.dead) {
      if (p.grounded && gravDir === 1) {
        ctx.fillStyle = 'rgba(43,45,66,0.18)';
        ctx.beginPath(); ctx.ellipse(p.x + p.w / 2, p.y + p.h + 1, 13, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.save(); ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.scale(1 + p.squash, 1 - p.squash);
      if (gravDir === -1) ctx.scale(1, -1);
      ctx.fillStyle = lv.mode === 'superJump' ? '#3B3147' : '#2B2D42';
      ctx.beginPath(); ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 9); ctx.fill();
      if (lv.mode === 'superJump') { ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.fillStyle = '#F7EFE6'; const ex = p.facing * 4;
      ctx.beginPath(); ctx.arc(ex - 4, -3, 2.6, 0, Math.PI * 2); ctx.arc(ex + 5, -3, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.max); ctx.fillStyle = pt.col;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.s * 0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (quip.life > 0) {
      ctx.save(); ctx.globalAlpha = Math.min(1, quip.life * 2);
      ctx.fillStyle = '#C8553D'; ctx.font = '900 18px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(quip.text, quip.x, quip.y - (1.05 - quip.life) * 24); ctx.restore();
    }
    if (flash > 0) { ctx.fillStyle = `rgba(200,85,61,${flash * 0.22})`; ctx.fillRect(0, 0, W, H); }
    ctx.strokeStyle = 'rgba(43,45,66,0.08)'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, W - 2, H - 2);
    ctx.restore(); ctx.restore();
  }

  // --- Controls & Interactive UI Hooks ---
  canvas.addEventListener('pointerdown', (e) => {
    ensureAc(); const w = toWorld(e.clientX, e.clientY);
    cursorWorld = { x: w.x, y: w.y, active: true };
    if (dragPlate && w.x >= dragPlate.x - 10 && w.x <= dragPlate.x + dragPlate.w + 10 && w.y >= dragPlate.y - 10 && w.y <= dragPlate.y + dragPlate.h + 10) {
      draggingPlate = true; plateOffset.x = dragPlate.x - w.x; plateOffset.y = dragPlate.y - w.y;
      canvas.setPointerCapture(e.pointerId); sfxClick();
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    const w = toWorld(e.clientX, e.clientY);
    cursorWorld = { x: w.x, y: w.y, active: true };
    if (draggingPlate && dragPlate) {
      const oldX = dragPlate.x, oldY = dragPlate.y;
      const onRaft = p.grounded && p.x + p.w > oldX + 2 && p.x < oldX + dragPlate.w - 2 && Math.abs((p.y + p.h) - oldY) <= 8;
      dragPlate.x = Math.max(10, Math.min(W - dragPlate.w - 10, w.x + plateOffset.x));
      dragPlate.y = Math.max(20, Math.min(410, w.y + plateOffset.y));
      if (onRaft) {
        p.x = Math.max(6, Math.min(W - p.w - 6, p.x + (dragPlate.x - oldX)));
        p.y = Math.max(6, Math.min(H - p.h - 6, p.y + (dragPlate.y - oldY)));
      }
    }
  });
  canvas.addEventListener('pointerup', () => { draggingPlate = false; });

  let draggingFake = false, fcStart = { x: 0, y: 0, lx: 0, ly: 0 };
  fakeCard.addEventListener('pointerdown', (e) => {
    if (e.target.id === 'btnFakeNope') return;
    draggingFake = true; fakeCard.setPointerCapture(e.pointerId);
    const r = fakeCard.getBoundingClientRect(), pr = fakeCard.parentElement.getBoundingClientRect();
    fcStart = { x: e.clientX, y: e.clientY, lx: r.left - pr.left, ly: r.top - pr.top };
    fakeCard.style.transform = 'none'; fakeCard.style.left = fcStart.lx + 'px'; fakeCard.style.top = fcStart.ly + 'px';
  });
  fakeCard.addEventListener('pointermove', (e) => {
    if (!draggingFake) return;
    fakeCard.style.left = (fcStart.lx + (e.clientX - fcStart.x)) + 'px';
    fakeCard.style.top = (fcStart.ly + (e.clientY - fcStart.y)) + 'px';
  });
  fakeCard.addEventListener('pointerup', () => { draggingFake = false; });
  document.getElementById('btnFakeNope').addEventListener('click', () => {
    say('nice try! drag the card away instead of clicking NEXT.'); sfxDie();
  });

  chkSpikes.addEventListener('change', () => {
    ensureAc(); sfxClick();
    spikesOn = chkSpikes.checked;
    if (!spikesOn && !chkFloor.checked) { chkFloor.checked = true; floorOn = true; gravDir = 1; }
    if (LEVELS[levelIdx].mode === 'cfgBox') say(spikesOn ? 'bridge is back! (so are the spikes.)' : 'spikes gone! uh... so is the bridge.');
    else say(spikesOn ? 'spikes are back.' : 'hey! who turned off the spikes?!');
  });
  chkFloor.addEventListener('change', () => {
    ensureAc(); sfxClick();
    const lv = LEVELS[levelIdx];
    if (lv.mode === 'finale') {
      gravDir = chkFloor.checked ? 1 : -1;
      if (!chkFloor.checked && !chkSpikes.checked) { chkSpikes.checked = true; spikesOn = true; }
      say(gravDir === 1 ? 'gravity normal.' : 'gravity flipped!');
    } else {
      floorOn = chkFloor.checked;
      if (!floorOn && !chkSpikes.checked) { chkSpikes.checked = true; spikesOn = true; }
      say(floorOn ? 'floor is back.' : 'floor removed!');
    }
  });

  function bindPad(id, prop, flag = false) {
    const el = document.getElementById(id);
    const dn = (e) => { e.preventDefault(); ensureAc(); keys[prop] = true; if (flag) keys.JPressed = true; el.classList.add('held'); };
    const up = (e) => { e.preventDefault(); keys[prop] = false; el.classList.remove('held'); };
    el.addEventListener('pointerdown', dn); el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
  }
  bindPad('padL', 'L'); bindPad('padR', 'R'); bindPad('padJ', 'J', true);
  padRBtn.addEventListener('click', () => { ensureAc(); spawnClone(); });

  window.addEventListener('keydown', (e) => {
    if (e.repeat && (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W')) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.L = true; document.getElementById('padL').classList.add('held'); }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.R = true; document.getElementById('padR').classList.add('held'); }
    else if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); ensureAc(); keys.J = true; keys.JPressed = true; document.getElementById('padJ').classList.add('held'); }
    else if (e.key === 'r' || e.key === 'R') {
      ensureAc(); const lv = LEVELS[levelIdx];
      if (lv.mode === 'cloneR' || lv.mode === 'finale') spawnClone(); else loadLevel(levelIdx, false, false);
    } else if (e.key === 'm' || e.key === 'M') {
      muted = !muted; persist(); updateMuteUI();
      if (muted && eye) say('rude. fine, the eye is deaf now.');
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.L = false; document.getElementById('padL').classList.remove('held'); }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.R = false; document.getElementById('padR').classList.remove('held'); }
    else if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { keys.J = false; document.getElementById('padJ').classList.remove('held'); }
  });

  document.getElementById('btnPlay').addEventListener('click', () => { ensureAc(); loadLevel(0, false, true); });
  document.getElementById('btnReset').addEventListener('click', () => {
    ensureAc(); const lv = LEVELS[levelIdx];
    if (lv.mode === 'cloneR' || lv.mode === 'finale') spawnClone(); else loadLevel(levelIdx, false, true);
  });
  document.getElementById('btnMute').addEventListener('click', () => {
    muted = !muted; persist(); updateMuteUI();
    if (muted && eye) say('rude. fine, the eye is deaf now.');
  });
  document.getElementById('btnNudge').addEventListener('click', () => { say('HINT: ' + LEVELS[levelIdx].hint); });
  document.getElementById('btnLevels').addEventListener('click', () => { renderLevels(); levelsModal.classList.remove('hidden'); });
  document.getElementById('btnCloseLevels').addEventListener('click', () => levelsModal.classList.add('hidden'));
  document.getElementById('btnCheckUpdates').addEventListener('click', () => { ensureAc(); syncLevelsOTA(true); });
  document.getElementById('btnPlayAgain').addEventListener('click', () => { save.deaths = 0; save.clearedIds = {}; persist(); loadLevel(0, false, true); });

  resize();
  loadLevel(0, true, true);
  updateOtaUI();
  syncLevelsOTA(false); // Non-blocking background OTA check!

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now; update(dt); draw(); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

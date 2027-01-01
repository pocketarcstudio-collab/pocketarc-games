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
  const ENGINE_VERSION = 4;
  const REMOTE_LEVELS_URL = 'https://pocketarcstudio-collab.github.io/pocketarc-games/nope/levels.json';
  const PACK_CACHE_KEY = 'pocketarc_nope_pack_v1';
  const SAVE_KEY = 'pocketarc_nope_save_v1';
  const SUPPORTED_MODES = new Set([
    'tutorial', 'soundSensor', 'corpseLadder', 'cfgBox', 'dragTitle', 'superJump',
    'tiltRoom', 'cloneR', 'cursorFloor', 'fakeCard', 'redBtn', 'shrinkRoom', 'finale',
  ]);

  // --- Story Chapter Color Themes (OTA-friendly via optional lv.theme) ---
  const THEMES = {
    foyer: {
      chapter: 'WARM-UP', label: 'The Foyer', story: 'fresh paper & chalk rules', motif: 'arches',
      skyTop: '#F7EFE6', skyBot: '#E7D8C7', stage: '#E6D7C7', topbar: '#F7EFE6', narrator: '#EFE4D6',
      border: '#D8C8B6', borderSoft: '#DFD1C1', ink: '#2B2D42', inkSoft: '#6A635D', inkNarr: '#3D3C4A',
      btnBg: '#FFF9F2', btnBorder: '#D3C2B0', progEmpty: '#DAC9B7',
      clay: '#C9B8A6', clayTop: '#DED0C0', arch: 'rgba(182,160,139,0.16)',
      sun: 'rgba(212,163,89,0.28)', particle: 'rgba(212,163,89,0.28)',
      accent: '#C8553D', accentDark: '#A93F2A', accentSoft: 'rgba(200,85,61,0.12)',
      hero: '#2B2D42', heroEye: '#F7EFE6', labelColor: '#2B2D42', dark: false,
    },
    atelier: {
      chapter: 'ACT I', label: 'Sunlit Atelier', story: 'the studio plays nice... mostly', motif: 'arches',
      skyTop: '#F8ECE0', skyBot: '#E6D1BE', stage: '#E5CFC0', topbar: '#F8ECE0', narrator: '#EFE1D3',
      border: '#D8C1AE', borderSoft: '#DFCBB9', ink: '#2B2D42', inkSoft: '#6A5E56', inkNarr: '#3D3842',
      btnBg: '#FFF9F2', btnBorder: '#D3BBA6', progEmpty: '#D9C3B0',
      clay: '#C9B29E', clayTop: '#DECBC0', arch: 'rgba(186,154,132,0.18)',
      sun: 'rgba(222,160,82,0.3)', particle: 'rgba(212,155,78,0.3)',
      accent: '#C8553D', accentDark: '#A93F2A', accentSoft: 'rgba(200,85,61,0.12)',
      hero: '#2B2D42', heroEye: '#F7EFE6', labelColor: '#2B2D42', dark: false,
    },
    greenhouse: {
      chapter: 'ACT II', label: 'Mint Greenhouse', story: 'overgrown drafts & cheeky clones', motif: 'greenhouse',
      skyTop: '#ECF4EE', skyBot: '#CFE0D4', stage: '#CBE0D1', topbar: '#EEF5F0', narrator: '#E1ECE4',
      border: '#BDD1C3', borderSoft: '#C9DBC9', ink: '#23352D', inkSoft: '#526B5F', inkNarr: '#31473C',
      btnBg: '#F8FCF9', btnBorder: '#B4CBB9', progEmpty: '#BFD4C5',
      clay: '#9AB0A1', clayTop: '#B8CCBE', arch: 'rgba(92,135,112,0.14)',
      sun: 'rgba(143,196,158,0.28)', particle: 'rgba(89,148,108,0.28)',
      accent: '#3E8A75', accentDark: '#2A6655', accentSoft: 'rgba(62,138,117,0.13)',
      hero: '#263830', heroEye: '#EEF6F0', labelColor: '#23352D', dark: false,
    },
    observatory: {
      chapter: 'ACT III', label: 'Coastal Observatory', story: 'shifting tides & twin watchers', motif: 'observatory',
      skyTop: '#E9F2F5', skyBot: '#C7DCE3', stage: '#C5DAE2', topbar: '#EDF5F8', narrator: '#DEECF0',
      border: '#B8CFD8', borderSoft: '#C4D9E1', ink: '#213440', inkSoft: '#4E6775', inkNarr: '#2E4552',
      btnBg: '#F7FBFD', btnBorder: '#AFC7D2', progEmpty: '#BBD2DC',
      clay: '#98AEB9', clayTop: '#B8CBD5', arch: 'rgba(72,118,138,0.13)',
      sun: 'rgba(116,178,198,0.26)', particle: 'rgba(74,140,155,0.26)',
      accent: '#2F6F82', accentDark: '#1F5160', accentSoft: 'rgba(47,111,130,0.13)',
      hero: '#233742', heroEye: '#EDF6F8', labelColor: '#213440', dark: false,
    },
    kiln: {
      chapter: 'ACT IV', label: 'Amber Kiln', story: 'the clay gets hot & starts cracking', motif: 'kiln',
      skyTop: '#F6E8D8', skyBot: '#E2C3A3', stage: '#DFC09F', topbar: '#F6E9DA', narrator: '#EDD8C1',
      border: '#D4B494', borderSoft: '#DCC0A3', ink: '#3B2820', inkSoft: '#735648', inkNarr: '#4A342A',
      btnBg: '#FDF6EE', btnBorder: '#CEA987', progEmpty: '#D6B799',
      clay: '#B79172', clayTop: '#CFAF93', arch: 'rgba(168,108,68,0.16)',
      sun: 'rgba(222,130,62,0.3)', particle: 'rgba(204,98,42,0.34)',
      accent: '#C4472F', accentDark: '#99301C', accentSoft: 'rgba(196,71,47,0.13)',
      hero: '#36241C', heroEye: '#FAF0E4', labelColor: '#3B2820', dark: false,
    },
    vault: {
      chapter: 'ACT V', label: 'Twilight Vault', story: 'the architect’s final desk', motif: 'vault',
      skyTop: '#2E3349', skyBot: '#1E2232', stage: '#1A1E2D', topbar: '#262B3E', narrator: '#212638',
      border: '#3E4560', borderSoft: '#343A52', ink: '#F3EAE0', inkSoft: '#B9B2C4', inkNarr: '#DDD5E4',
      btnBg: '#32384F', btnBorder: '#4A5270', progEmpty: '#39405B',
      clay: '#49506B', clayTop: '#606888', arch: 'rgba(230,185,100,0.09)',
      sun: 'rgba(230,185,100,0.2)', particle: 'rgba(242,208,130,0.45)',
      accent: '#E6B964', accentDark: '#F2C97B', accentSoft: 'rgba(230,185,100,0.16)',
      hero: '#EAE0D2', heroEye: '#24293B', labelColor: '#F3EAE0', dark: true,
    },
  };
  let activeThemeKey = '';
  let activeTheme = THEMES.foyer;
  let chapterBanner = null; // { chapter, label, story, color, t }
  const getThemeKey = (lv) => (lv && THEMES[lv.theme]) ? lv.theme : 'atelier';
  const getTheme = (lv) => THEMES[getThemeKey(lv)];
  function applyTheme(th) {
    activeTheme = th;
    const rs = document.documentElement.style;
    rs.setProperty('--bg-topbar', th.topbar);
    rs.setProperty('--bg-narrator', th.narrator);
    rs.setProperty('--bg-stage', th.stage);
    rs.setProperty('--border-ui', th.border);
    rs.setProperty('--border-soft', th.borderSoft);
    rs.setProperty('--ink', th.ink);
    rs.setProperty('--ink-soft', th.inkSoft);
    rs.setProperty('--ink-narr', th.inkNarr);
    rs.setProperty('--accent', th.accent);
    rs.setProperty('--accent-dark', th.accentDark);
    rs.setProperty('--accent-soft', th.accentSoft);
    rs.setProperty('--btn-bg', th.btnBg);
    rs.setProperty('--btn-border', th.btnBorder);
    rs.setProperty('--prog-empty', th.progEmpty);
  }

  // Bundled offline fallback (identical to www/levels.json)
  const DEFAULT_PACK = {"schemaVersion":1,"packVersion":7,"updatedAt":"2027-01-01","minEngineVersion":1,"levels":[{"id":"lv_00","minEngineVersion":4,"name":"00 · WARM UP","sys":"welcome! walk right, hop the bump, reach the door.","hint":"When normal jumping stops working later, look outside the room — the top bar isn’t just decoration.","mode":"tutorial","spawn":{"x":68,"y":360},"door":{"x":794,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":310,"y":344,"w":125,"h":46}],"spikes":[{"x":545,"y":362,"w":32,"h":28}],"theme":"foyer"},{"id":"lv_01","minEngineVersion":1,"name":"01 · SHHH...","sys":"someone in here hates footsteps.","hint":"Maybe the problem isn’t inside the room. Check the top bar.","mode":"soundSensor","spawn":{"x":80,"y":360},"door":{"x":790,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120}],"spikes":[],"eye":{"x":470,"y":235,"radius":220},"theme":"atelier"},{"id":"lv_02","minEngineVersion":1,"name":"02 · HIGHER GROUND","sys":"looks a little tall for one hop.","hint":"Failure doesn’t always vanish here. Try putting it to work.","mode":"corpseLadder","spawn":{"x":92,"y":360},"door":{"x":792,"y":214},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":640,"y":272,"w":260,"h":128}],"spikes":[{"x":500,"y":362,"w":32,"h":28}],"theme":"atelier"},{"id":"lv_03","minEngineVersion":1,"name":"03 · FINE PRINT","sys":"power comes with a trade-off.","hint":"Turning trouble off helps in the tunnel — not everywhere.","mode":"cfgBox","altLabel":"TUNNEL FLOOR","spawn":{"x":78,"y":360},"door":{"x":792,"y":332},"solids":[{"x":0,"y":390,"w":205,"h":120},{"x":205,"y":390,"w":225,"h":120,"toggleableFloor":true},{"x":220,"y":278,"w":170,"h":58},{"x":430,"y":390,"w":260,"h":28,"requiresSpikes":true},{"x":690,"y":390,"w":210,"h":120}],"spikes":[{"x":242,"y":362,"w":34,"h":28},{"x":294,"y":362,"w":34,"h":28},{"x":346,"y":362,"w":34,"h":28},{"x":544,"y":362,"w":34,"h":28}],"theme":"atelier"},{"id":"lv_04","minEngineVersion":1,"name":"04 · LOOSE DECOR","sys":"nobody nailed that sign down properly.","hint":"Everything on screen counts as scenery... unless it doesn’t.","mode":"dragTitle","spawn":{"x":80,"y":360},"door":{"x":794,"y":332},"solids":[{"x":0,"y":390,"w":225,"h":120},{"x":675,"y":390,"w":225,"h":120}],"spikes":[{"x":435,"y":270,"w":32,"h":28,"inverted":true},{"x":695,"y":362,"w":32,"h":28}],"dragPlate":{"x":325,"y":120,"w":205,"h":36,"label":"04 · LOOSE DECOR"},"theme":"atelier"},{"id":"lv_05","minEngineVersion":1,"name":"05 · TOO BOUNCY","sys":"your shoes feel weirdly energetic today.","hint":"Less pressure, shorter flight.","mode":"superJump","spawn":{"x":66,"y":360},"door":{"x":804,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":180,"y":0,"w":540,"h":222}],"spikes":[{"x":240,"y":362,"w":32,"h":28},{"x":425,"y":362,"w":32,"h":28},{"x":610,"y":362,"w":32,"h":28},{"x":230,"y":222,"w":32,"h":28,"inverted":true},{"x":350,"y":222,"w":32,"h":28,"inverted":true},{"x":470,"y":222,"w":32,"h":28,"inverted":true},{"x":590,"y":222,"w":32,"h":28,"inverted":true}],"theme":"atelier"},{"id":"lv_06","minEngineVersion":3,"name":"06 · OFF BALANCE","sys":"does this room feel slightly downhill to you?","hint":"Lean against the room before it decides where you go.","mode":"tiltRoom","spawn":{"x":74,"y":360},"door":{"x":794,"y":332},"solids":[{"x":0,"y":390,"w":430,"h":120},{"x":525,"y":390,"w":375,"h":120}],"spikes":[{"x":245,"y":362,"w":32,"h":28},{"x":375,"y":362,"w":32,"h":28},{"x":670,"y":362,"w":32,"h":28,"dx":42,"speed":1.9}],"theme":"greenhouse"},{"id":"lv_07","minEngineVersion":1,"name":"07 · TWO PLACES","sys":"one door. two weights. one you.","hint":"Look at the button that usually erases your progress. It changed jobs.","mode":"cloneR","spawn":{"x":74,"y":360},"door":{"x":796,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":660,"y":245,"w":28,"h":145,"isGate":true}],"plates":[{"x":205,"y":380,"w":62,"h":12},{"x":455,"y":380,"w":62,"h":12}],"spikes":[{"x":332,"y":362,"w":32,"h":28},{"x":560,"y":362,"w":32,"h":28}],"theme":"greenhouse"},{"id":"lv_08","minEngineVersion":3,"name":"08 · MISSING FLOOR","sys":"the builders ran out of sandstone.","hint":"You’re pointing right at the solution.","mode":"cursorFloor","spawn":{"x":72,"y":360},"door":{"x":796,"y":332},"solids":[{"x":0,"y":390,"w":185,"h":120},{"x":715,"y":390,"w":185,"h":120}],"spikes":[{"x":340,"y":362,"w":32,"h":28},{"x":530,"y":362,"w":32,"h":28,"dx":44,"speed":1.9}],"theme":"greenhouse"},{"id":"lv_09","minEngineVersion":3,"name":"09 · CONGRATS!","sys":"oh, already done? really? (and yes, speakers reset.)","hint":"Move the celebration aside, hush the room again, and watch the patrol.","mode":"fakeCard","spawn":{"x":74,"y":360},"door":{"x":796,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120}],"eye":{"x":470,"y":230,"radius":225},"spikes":[{"x":330,"y":362,"w":32,"h":28},{"x":585,"y":362,"w":32,"h":28,"dx":42,"speed":2.0}],"theme":"greenhouse"},{"id":"lv_10","minEngineVersion":3,"name":"10 · DO NOT TOUCH","sys":"definitely leave that red thing alone.","hint":"It won’t stay put once you bother it. Notice the watcher changed color.","mode":"redBtn","spawn":{"x":74,"y":360},"door":{"x":798,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":480,"y":322,"w":120,"h":20},{"x":710,"y":245,"w":28,"h":145,"isGate":true}],"eye":{"x":345,"y":230,"radius":200,"needsSound":true},"redButton":{"x":240,"y":368,"w":58,"h":22,"count":0,"needed":4,"cd":0,"spots":[{"x":240,"y":368},{"x":590,"y":368},{"x":511,"y":300},{"x":315,"y":368}]},"spikes":[{"x":405,"y":362,"w":32,"h":28,"dx":24,"speed":2.0}],"theme":"greenhouse"},{"id":"lv_11","minEngineVersion":1,"name":"11 · NO WASTING","sys":"this room has personal space issues.","hint":"Every jump costs breathing room. Count before you leap.","mode":"shrinkRoom","spawn":{"x":96,"y":360},"door":{"x":758,"y":280},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":695,"y":338,"w":145,"h":60}],"spikes":[{"x":245,"y":362,"w":32,"h":28},{"x":425,"y":362,"w":32,"h":28},{"x":600,"y":362,"w":32,"h":28}],"theme":"observatory"},{"id":"lv_12","minEngineVersion":3,"name":"12 · MIDTERM EXAM","sys":"nothing new here — just old habits at once.","hint":"Silence, a spare, a switch, and a moving guard before the door.","mode":"finale","altLabel":"GRAVITY = DOWN","spawn":{"x":64,"y":360},"door":{"x":806,"y":332},"solids":[{"x":0,"y":390,"w":560,"h":120},{"x":315,"y":245,"w":24,"h":145,"isGate":true},{"x":365,"y":278,"w":155,"h":58},{"x":560,"y":390,"w":195,"h":28,"requiresSpikes":true},{"x":755,"y":390,"w":145,"h":120}],"plates":[{"x":175,"y":380,"w":62,"h":12}],"eye":{"x":490,"y":225,"radius":220},"spikes":[{"x":385,"y":362,"w":32,"h":28},{"x":435,"y":362,"w":32,"h":28},{"x":485,"y":362,"w":32,"h":28},{"x":642,"y":362,"w":32,"h":28,"dx":38,"speed":2.0}],"theme":"observatory"},{"id":"lv_13","minEngineVersion":3,"name":"13 · ALL EARS","sys":"two watchers. opposite taste.","hint":"Not every eye wants the same volume — flip the switch in the middle.","mode":"soundSensor","spawn":{"x":64,"y":360},"door":{"x":804,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120}],"eyes":[{"x":215,"y":235,"radius":195},{"x":685,"y":235,"radius":195,"needsSound":true}],"spikes":[{"x":240,"y":362,"w":32,"h":28},{"x":435,"y":362,"w":32,"h":28,"dx":45,"speed":2.1},{"x":635,"y":362,"w":32,"h":28}],"theme":"observatory"},{"id":"lv_14","minEngineVersion":3,"name":"14 · LONG WAY UP","sys":"even taller than last time. floor feels nervous too.","hint":"Wait for the sweep, then stack four careful steps.","mode":"corpseLadder","minCorpses":4,"corpseSlots":[{"x":558,"y":360},{"x":586,"y":330},{"x":614,"y":300},{"x":642,"y":270}],"spawn":{"x":64,"y":360},"door":{"x":794,"y":144},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":670,"y":202,"w":230,"h":198}],"spikes":[{"x":205,"y":362,"w":32,"h":28,"dy":14,"speed":2.4},{"x":335,"y":362,"w":32,"h":28,"dx":58,"speed":2.0},{"x":485,"y":362,"w":32,"h":28}],"theme":"observatory"},{"id":"lv_15","minEngineVersion":3,"name":"15 · NOW YOU SEE IT","sys":"one toggle fixes half a problem. the colors disagree too.","hint":"Pause after the low ceiling — reconsider both switches before crossing.","mode":"cfgBox","altLabel":"TUNNEL FLOOR","spawn":{"x":60,"y":360},"door":{"x":804,"y":332},"solids":[{"x":0,"y":390,"w":165,"h":120},{"x":165,"y":390,"w":215,"h":120,"toggleableFloor":true},{"x":180,"y":278,"w":160,"h":58},{"x":380,"y":390,"w":345,"h":28,"requiresSpikes":true},{"x":725,"y":390,"w":175,"h":120}],"spikes":[{"x":190,"y":362,"w":32,"h":28},{"x":240,"y":362,"w":32,"h":28},{"x":290,"y":362,"w":32,"h":28},{"x":465,"y":362,"w":32,"h":28,"dx":36,"speed":2.0},{"x":615,"y":362,"w":32,"h":28,"dx":36,"speed":2.0,"phase":1.5}],"eyes":[{"x":235,"y":225,"radius":190},{"x":720,"y":225,"radius":185,"needsSound":true}],"theme":"observatory"},{"id":"lv_16","minEngineVersion":3,"name":"16 · TINY FERRY","sys":"smaller ride. moving neighbors.","hint":"Quiet down, ride between the swings, and mind the landing.","mode":"dragTitle","spawn":{"x":66,"y":360},"door":{"x":802,"y":332},"solids":[{"x":0,"y":390,"w":185,"h":120},{"x":715,"y":390,"w":185,"h":120}],"eye":{"x":455,"y":220,"radius":225},"spikes":[{"x":310,"y":265,"w":32,"h":28,"inverted":true,"dy":38,"speed":2.0},{"x":465,"y":258,"w":32,"h":28,"inverted":true,"dy":34,"speed":2.2,"phase":1.2},{"x":605,"y":270,"w":32,"h":28,"inverted":true,"dx":34,"speed":1.9,"phase":0.7},{"x":736,"y":362,"w":32,"h":28}],"dragPlate":{"x":375,"y":112,"w":140,"h":34,"label":"16 · TINY FERRY"},"theme":"kiln"},{"id":"lv_17","minEngineVersion":3,"name":"17 · LOW CEILING","sys":"still bouncy. this one wants to hear you jump.","hint":"Tiny taps, steady nerves, and keep the volume alive.","mode":"superJump","spawn":{"x":56,"y":360},"door":{"x":814,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":155,"y":0,"w":590,"h":242}],"eye":{"x":450,"y":310,"radius":190,"needsSound":true},"spikes":[{"x":205,"y":362,"w":32,"h":28},{"x":365,"y":362,"w":32,"h":28,"dy":12,"speed":2.3},{"x":525,"y":362,"w":32,"h":28,"dy":12,"speed":2.3,"phase":1.6},{"x":685,"y":362,"w":32,"h":28},{"x":285,"y":242,"w":32,"h":28,"inverted":true},{"x":445,"y":242,"w":32,"h":28,"inverted":true},{"x":605,"y":242,"w":32,"h":28,"inverted":true}],"theme":"kiln"},{"id":"lv_18","minEngineVersion":3,"name":"18 · STEEP DROP","sys":"gravity holds a grudge — and the middle clay is cracked.","hint":"Don’t linger in the center. Silence early, land clean.","mode":"tiltRoom","tiltStrength":0.00037,"spawn":{"x":60,"y":360},"door":{"x":808,"y":332},"solids":[{"x":0,"y":390,"w":285,"h":120},{"x":375,"y":390,"w":215,"h":120,"crumble":true,"crumbleDelay":0.56,"respawnDelay":2.1},{"x":675,"y":390,"w":225,"h":120}],"eye":{"x":485,"y":230,"radius":220},"spikes":[{"x":205,"y":362,"w":32,"h":28},{"x":730,"y":362,"w":32,"h":28,"dx":30,"speed":2.1}],"theme":"kiln"},{"id":"lv_19","minEngineVersion":3,"name":"19 · CROWDED","sys":"two stand-ins, two opinions on noise.","hint":"Watch both colors as you carry your copies toward the gate.","mode":"cloneR","allowClone":true,"spawn":{"x":48,"y":360},"door":{"x":814,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":690,"y":245,"w":28,"h":145,"isGate":true}],"plates":[{"x":165,"y":380,"w":58,"h":12},{"x":455,"y":380,"w":58,"h":12}],"spikes":[{"x":325,"y":362,"w":32,"h":28,"dx":48,"speed":2.1},{"x":582,"y":362,"w":32,"h":28,"dx":28,"speed":2.1,"phase":1.1}],"eyes":[{"x":205,"y":230,"radius":180},{"x":695,"y":230,"radius":180,"needsSound":true}],"theme":"kiln"},{"id":"lv_20","minEngineVersion":3,"name":"20 · SKETCHBOOK","sys":"draw fast, keep the speakers alive.","hint":"The watcher likes company — just don’t let your pointer miss.","mode":"cursorFloor","spawn":{"x":62,"y":360},"door":{"x":804,"y":332},"solids":[{"x":0,"y":390,"w":165,"h":120},{"x":735,"y":390,"w":165,"h":120}],"eye":{"x":465,"y":220,"radius":220,"needsSound":true},"spikes":[{"x":270,"y":362,"w":32,"h":28,"dx":28,"speed":2.0},{"x":445,"y":362,"w":32,"h":28,"dy":30,"speed":2.1,"phase":1.0},{"x":615,"y":362,"w":32,"h":28,"dx":28,"speed":2.0,"phase":2.1},{"x":445,"y":252,"w":32,"h":28,"inverted":true,"dy":26,"speed":1.9,"phase":0.4}],"theme":"kiln"},{"id":"lv_21","minEngineVersion":3,"name":"21 · NICE TRY","sys":"it’s lying again — and that shelf looks fragile.","hint":"Clear the card, mind the blue watcher, and bounce off before it breaks.","mode":"fakeCard","spawn":{"x":64,"y":360},"door":{"x":804,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":470,"y":322,"w":110,"h":20,"crumble":true,"crumbleDelay":0.62,"respawnDelay":2.0},{"x":715,"y":245,"w":28,"h":145,"isGate":true}],"eye":{"x":385,"y":225,"radius":215,"needsSound":true},"redButton":{"x":225,"y":368,"w":58,"h":22,"count":0,"needed":3,"cd":0,"spots":[{"x":225,"y":368},{"x":496,"y":300},{"x":615,"y":368}]},"spikes":[{"x":358,"y":362,"w":32,"h":28,"dx":36,"speed":2.1},{"x":555,"y":362,"w":32,"h":28,"dy":12,"speed":2.4}],"theme":"vault"},{"id":"lv_22","minEngineVersion":3,"name":"22 · TAG","sys":"stop poking it. especially on cracked clay.","hint":"Time your hops between sweeps — those shelves won’t wait.","mode":"redBtn","spawn":{"x":60,"y":360},"door":{"x":808,"y":332},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":230,"y":322,"w":105,"h":20,"crumble":true,"crumbleDelay":0.62,"respawnDelay":2.0},{"x":505,"y":322,"w":110,"h":20,"crumble":true,"crumbleDelay":0.62,"respawnDelay":2.0},{"x":725,"y":245,"w":28,"h":145,"isGate":true}],"eye":{"x":445,"y":225,"radius":230},"redButton":{"x":155,"y":368,"w":58,"h":22,"count":0,"needed":5,"cd":0,"spots":[{"x":155,"y":368},{"x":531,"y":300},{"x":645,"y":368},{"x":253,"y":300},{"x":410,"y":368}]},"spikes":[{"x":340,"y":362,"w":32,"h":28,"dx":20,"speed":2.1},{"x":555,"y":362,"w":32,"h":28,"dx":22,"speed":2.1,"phase":1.6}],"theme":"vault"},{"id":"lv_23","minEngineVersion":3,"name":"23 · TIGHT FIT","sys":"the walls are closing — and the door ledge won’t hold.","hint":"Quiet feet, zero spare hops, and don’t hesitate at the top.","mode":"shrinkRoom","shrinkStep":36,"spawn":{"x":78,"y":360},"door":{"x":766,"y":280},"solids":[{"x":0,"y":390,"w":900,"h":120},{"x":705,"y":338,"w":135,"h":60,"crumble":true,"crumbleDelay":0.78,"respawnDelay":2.0}],"eye":{"x":455,"y":230,"radius":230},"spikes":[{"x":195,"y":362,"w":32,"h":28},{"x":345,"y":362,"w":32,"h":28,"dx":28,"speed":2.0},{"x":495,"y":362,"w":32,"h":28},{"x":630,"y":362,"w":32,"h":28,"dx":20,"speed":2.1,"phase":1.4}],"theme":"vault"},{"id":"lv_24","minEngineVersion":3,"name":"24 · THE GAUNTLET","sys":"every trick you met, now arguing with itself.","hint":"Two weights behind you, opposite watchers ahead, one bridge timing.","mode":"finale","altLabel":"TUNNEL FLOOR","spawn":{"x":44,"y":360},"door":{"x":812,"y":332},"solids":[{"x":0,"y":390,"w":545,"h":120},{"x":335,"y":245,"w":24,"h":145,"isGate":true},{"x":375,"y":278,"w":130,"h":58},{"x":545,"y":390,"w":205,"h":28,"requiresSpikes":true},{"x":750,"y":390,"w":150,"h":120}],"plates":[{"x":125,"y":380,"w":54,"h":12},{"x":240,"y":380,"w":54,"h":12}],"spikes":[{"x":384,"y":362,"w":32,"h":28},{"x":424,"y":362,"w":32,"h":28},{"x":464,"y":362,"w":32,"h":28},{"x":635,"y":362,"w":32,"h":28,"dx":36,"speed":2.1}],"eyes":[{"x":215,"y":235,"radius":195},{"x":695,"y":235,"radius":195,"needsSound":true}],"theme":"vault"},{"id":"lv_25","minEngineVersion":3,"name":"25 · GRAND FINALE","sys":"last door. no mercy. no freebies.","hint":"Copy, tap, ferry, silence, un-silence, and flip the bridge.","mode":"finale","altLabel":"GRAVITY = DOWN","spawn":{"x":30,"y":360},"door":{"x":834,"y":332},"solids":[{"x":0,"y":390,"w":225,"h":120},{"x":465,"y":390,"w":190,"h":120},{"x":475,"y":278,"w":140,"h":58},{"x":655,"y":390,"w":140,"h":28,"requiresSpikes":true},{"x":795,"y":390,"w":105,"h":120},{"x":792,"y":245,"w":22,"h":145,"isGate":true}],"plates":[{"x":96,"y":380,"w":54,"h":12}],"redButton":{"x":162,"y":368,"w":58,"h":22,"count":0,"needed":2,"cd":0,"spots":[{"x":162,"y":368},{"x":726,"y":368}]},"dragPlate":{"x":270,"y":150,"w":148,"h":34,"label":"25 · NOPE."},"spikes":[{"x":332,"y":258,"w":32,"h":28,"inverted":true,"dy":34,"speed":2.0},{"x":486,"y":362,"w":32,"h":28},{"x":528,"y":362,"w":32,"h":28},{"x":570,"y":362,"w":32,"h":28},{"x":670,"y":362,"w":32,"h":28,"dx":14,"speed":2.1}],"eyes":[{"x":215,"y":235,"radius":190},{"x":695,"y":235,"radius":190,"needsSound":true}],"theme":"vault"}]};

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

  // --- Audio Synth (100% procedural Web Audio, respects Mute) ---
  let ac = null, muted = false, noiseBuf = null;
  let bgmBus = null, bgmFilter = null, bgmTimer = 0, bgmStep = 0, tabHidden = false;
  const BGM_STEP_SEC = 0.36; // ~83 BPM gentle eighth-note pulse
  const BGM_CHORDS = [
    { bass: 87.31,  pad: [174.61, 220.00, 261.63, 329.63], arp: [261.63, 329.63, 392.00, 440.00, 523.25] }, // Fmaj7
    { bass: 73.42,  pad: [146.83, 174.61, 220.00, 261.63], arp: [329.63, 349.23, 440.00, 523.25, 587.33] }, // Dm9
    { bass: 116.54, pad: [233.08, 293.66, 349.23, 440.00], arp: [293.66, 349.23, 392.00, 440.00, 523.25] }, // Bbmaj7
    { bass: 130.81, pad: [130.81, 164.81, 196.00, 220.00], arp: [329.63, 392.00, 440.00, 523.25, 587.33] }, // C6
  ];
  function ensureBgmBus(a) {
    if (bgmBus) return bgmBus;
    bgmFilter = a.createBiquadFilter();
    bgmFilter.type = 'lowpass';
    bgmFilter.frequency.setValueAtTime(1150, a.currentTime);
    bgmFilter.Q.setValueAtTime(0.6, a.currentTime);
    bgmBus = a.createGain();
    bgmBus.gain.setValueAtTime(muted || tabHidden ? 0.0001 : 1.0, a.currentTime);
    bgmFilter.connect(bgmBus);
    bgmBus.connect(a.destination);
    return bgmBus;
  }
  function syncBgmGain() {
    if (!ac || !bgmBus) return;
    const target = (muted || tabHidden) ? 0.0001 : (mode === 'play' ? 1.0 : 0.72);
    bgmBus.gain.cancelScheduledValues(ac.currentTime);
    bgmBus.gain.setTargetAtTime(target, ac.currentTime, muted || tabHidden ? 0.06 : 0.22);
  }
  function bgmTone(f, d, type, vol, attack = 0.02, dl = 0) {
    if (!ac || muted || tabHidden) return;
    ensureBgmBus(ac);
    const now = ac.currentTime + dl;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + d);
    o.connect(g); g.connect(bgmFilter);
    o.start(now); o.stop(now + d + 0.04);
  }
  function tickBgm(dt) {
    if (!ac || ac.state !== 'running' || muted || tabHidden) return;
    bgmTimer -= dt;
    if (bgmTimer > 0) return;
    bgmTimer = BGM_STEP_SEC;
    const bar = Math.floor(bgmStep / 8) % BGM_CHORDS.length;
    const beat = bgmStep % 8;
    const ch = BGM_CHORDS[bar];
    if (beat === 0) {
      // Soft sustained warm pad + gentle root bass
      ch.pad.forEach((f, i) => bgmTone(f, BGM_STEP_SEC * 8.4, 'sine', 0.011, 0.55, i * 0.025));
      bgmTone(ch.bass, BGM_STEP_SEC * 4.5, 'triangle', 0.02, 0.08);
      if (Math.random() < 0.65) {
        const note = ch.arp[Math.floor(Math.random() * 3)];
        bgmTone(note, 0.72, 'sine', 0.019, 0.018);
      }
    } else if (beat === 4) {
      if (Math.random() < 0.45) bgmTone(ch.bass * 1.5, BGM_STEP_SEC * 3.0, 'sine', 0.012, 0.06);
      if (Math.random() < 0.62) {
        const note = ch.arp[1 + Math.floor(Math.random() * 3)];
        bgmTone(note, 0.68, 'triangle', 0.013, 0.016);
      }
    } else if ((beat === 2 && Math.random() < 0.55) || (beat === 6 && Math.random() < 0.5)) {
      const note = ch.arp[Math.floor(Math.random() * ch.arp.length)];
      bgmTone(note, 0.58, 'sine', 0.015, 0.015);
    } else if ((beat === 3 && Math.random() < 0.28) || (beat === 7 && Math.random() < 0.25)) {
      const note = ch.arp[2 + Math.floor(Math.random() * (ch.arp.length - 2))];
      bgmTone(note, 0.52, 'sine', 0.011, 0.014);
    }
    bgmStep = (bgmStep + 1) % (BGM_CHORDS.length * 8);
  }
  document.addEventListener('visibilitychange', () => {
    tabHidden = document.hidden;
    syncBgmGain();
  });
  function ensureAc() {
    if (muted) return null;
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
    if (ac) {
      ensureBgmBus(ac);
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      syncBgmGain();
    }
    return ac;
  }
  function getNoiseBuf(a) {
    if (noiseBuf) return noiseBuf;
    const len = Math.floor(a.sampleRate * 0.12);
    noiseBuf = a.createBuffer(1, len, a.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    return noiseBuf;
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
  function noisePuff(freq = 900, d = 0.035, v = 0.025, q = 2.2, dl = 0) {
    const a = ensureAc(); if (!a) return;
    const now = a.currentTime + dl;
    const src = a.createBufferSource(); src.buffer = getNoiseBuf(a);
    const flt = a.createBiquadFilter(); flt.type = 'bandpass';
    flt.frequency.setValueAtTime(freq, now); flt.Q.setValueAtTime(q, now);
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(v, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + d);
    src.connect(flt); flt.connect(g); g.connect(a.destination);
    src.start(now); src.stop(now + d + 0.015);
  }
  const sfxStep = (alt) => {
    const base = (alt ? 182 : 148) + (Math.random() - 0.5) * 18;
    beep(base, 0.042, 'triangle', 0.032, 72);
    noisePuff(alt ? 1050 : 860, 0.028, 0.018, 2.5);
  };
  const sfxJump = (isSuper = false) => {
    if (isSuper) {
      beep(220, 0.16, 'triangle', 0.065, 720);
      beep(420, 0.12, 'sine', 0.038, 860, 0.03);
    } else {
      beep(240, 0.095, 'triangle', 0.058, 490);
      noisePuff(680, 0.03, 0.016, 1.8);
    }
  };
  const sfxLand = (soft = false) => {
    const vol = soft ? 0.028 : 0.048;
    beep(soft ? 120 : 138, 0.065, 'triangle', vol, 54);
    noisePuff(520, 0.04, vol * 0.45, 1.6);
  };
  const sfxClone = () => {
    beep(420, 0.07, 'triangle', 0.05, 650);
    beep(650, 0.09, 'sine', 0.036, 480, 0.055);
  };
  const sfxFootTap = () => {
    beep(290 + Math.random() * 25, 0.03, 'triangle', 0.022, 130);
    noisePuff(1350, 0.02, 0.012, 3.2);
  };
  const sfxWave = () => {
    beep(523.25, 0.07, 'sine', 0.032, 587.33);
    beep(659.25, 0.1, 'sine', 0.032, 739.99, 0.085);
  };
  const sfxScratch = () => {
    beep(360, 0.14, 'triangle', 0.024, 520);
    noisePuff(1800, 0.032, 0.014, 4.0, 0.16);
    noisePuff(2000, 0.032, 0.014, 4.0, 0.27);
    noisePuff(1700, 0.032, 0.012, 4.0, 0.38);
  };
  const sfxDiscoBeat = (step) => {
    const notes = [261.63, 329.63, 392.0, 329.63];
    const f = notes[step % notes.length];
    beep(f, 0.09, 'triangle', 0.024, f * 0.94);
    if (step % 2 === 0) noisePuff(1500, 0.022, 0.009, 3.5);
  };
  const sfxYawn = () => {
    beep(340, 0.34, 'sine', 0.026, 520);
    beep(510, 0.52, 'sine', 0.028, 195, 0.32);
    noisePuff(720, 0.25, 0.012, 1.4, 0.34);
  };
  const sfxSnore = () => {
    beep(130, 0.35, 'sawtooth', 0.016, 170);
    noisePuff(420, 0.32, 0.014, 1.8, 0.02);
    beep(180, 0.28, 'sine', 0.016, 110, 0.48);
  };
  const sfxPeekaboo = (pop) => {
    if (pop) {
      beep(523.25, 0.08, 'triangle', 0.04, 783.99);
      beep(659.25, 0.11, 'sine', 0.032, 880, 0.04);
    } else {
      beep(380, 0.06, 'sine', 0.02, 290);
    }
  };
  const sfxJack = (up) => {
    beep(up ? 392 : 261.63, 0.07, 'triangle', 0.025, up ? 480 : 210);
    if (!up) noisePuff(680, 0.028, 0.012, 2.0);
  };
  const sfxWobble = () => {
    beep(300, 0.18, 'sine', 0.022, 410);
    beep(410, 0.2, 'sine', 0.022, 250, 0.16);
    beep(250, 0.18, 'sine', 0.02, 340, 0.34);
  };
  const sfxShrug = () => {
    beep(392, 0.12, 'triangle', 0.026, 330);
    beep(330, 0.2, 'triangle', 0.028, 493.88, 0.11);
  };
  const sfxClick = () => beep(640, 0.05, 'triangle', 0.05);
  const sfxDie = () => { beep(190, 0.14, 'sawtooth', 0.08, 65); beep(110, 0.18, 'square', 0.05, 42, 0.06); haptic(40); };
  const sfxWin = () => { [392, 523.25, 659.25, 783.99].forEach((f, i) => beep(f, 0.18, 'triangle', 0.07, null, i * 0.06)); haptic([15, 25, 30]); };
  const sfxAlarm = () => { beep(760, 0.11, 'sawtooth', 0.07, 420); beep(760, 0.11, 'sawtooth', 0.07, 420, 0.1); };
  const haptic = (p) => { try { navigator.vibrate?.(p); } catch (_) {} };

  // --- Save State (keyed by stable level ID so OTA inserts never scramble progress!) ---
  let save = { clearedIds: {}, perfectIds: {}, bestTimes: {}, deaths: 0, muted: false };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) save = Object.assign(save, JSON.parse(raw));
    if (!save.clearedIds || typeof save.clearedIds !== 'object') save.clearedIds = {};
    if (!save.perfectIds || typeof save.perfectIds !== 'object') save.perfectIds = {};
    if (!save.bestTimes || typeof save.bestTimes !== 'object') save.bestTimes = {};
    muted = !!save.muted;
  } catch (_) {}
  const persist = () => { try { save.muted = muted; localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {} };

  // --- Runtime State ---
  let mode = 'title';
  let levelIdx = 0, time = 0, deathFreeze = 0, hitStop = 0, shake = 0, flash = 0;
  let solids = [], spikes = [], door = null, plates = [], eye = null, eyes = [], redBtn = null, dragPlate = null;
  let corpses = [], clones = [];
  let cursorWorld = { x: -200, y: -200, active: false };
  let draggingPlate = false, plateOffset = { x: 0, y: 0 };
  let roomShrink = 0, roomTilt = 0, eyeAlert = 0;
  let spikesOn = true, floorOn = true, gravDir = 1;
  let fakeCardOpen = false, particles = [], jumpRings = [];
  let quip = { text: '', x: 0, y: 0, life: 0 };
  let levelTime = 0, clearAnim = 0, clearSummary = null, dustTimer = 0, btnSquash = 0, doorOpenAmt = 0, irisIn = 0;
  let lastDeathQuip = '';
  const DEATH_QUIPS = ['nope.', 'bold choice.', 'ouch.', 'pointy.', 'not quite.', 'classic.', 'close-ish.', 'oops.'];
  const LOUD_QUIPS = ['too loud.', 'shhh!', 'heard that.', 'indoor voice!'];
  const FALL_QUIPS = ['gravity wins.', 'down we go.', 'mind the gap.', 'bye!'];
  function pickQuip(pool) {
    let q = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && q === lastDeathQuip) q = pool[(pool.indexOf(q) + 1) % pool.length];
    lastDeathQuip = q;
    return q;
  }
  const GAG_COUNT = 10;
  let idleTime = 0, levelDeaths = 0, otaToastTimer = null;
  let stepTimer = 0, stepAlt = false, spawnedLanded = false;
  let currentGag = -1, lastGag = -1, gagTimer = 0, gagDuration = 0, gagCooldown = 0, gagSubTimer = 0, gagSubStep = 0;
  function pickNextGag() {
    let next = Math.floor(Math.random() * GAG_COUNT);
    if (GAG_COUNT > 1 && next === lastGag) next = (next + 1 + Math.floor(Math.random() * (GAG_COUNT - 1))) % GAG_COUNT;
    return next;
  }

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
  // --- Data-driven mechanic helpers (so OTA levels can mix tricks!) ---
  const hasSys = (lv) => !!(lv.showSys || lv.mode === 'cfgBox' || lv.mode === 'finale');
  const hasClone = (lv) => !!(lv.allowClone || lv.mode === 'cloneR' || lv.mode === 'finale');
  const hasCorpse = (lv) => !!(lv.useCorpseLadder || lv.mode === 'corpseLadder');
  const hasSuperJump = (lv) => !!(lv.superJump || lv.mode === 'superJump');
  const hasTilt = (lv) => !!(lv.tilt || lv.mode === 'tiltRoom');
  const hasCursorFloor = (lv) => !!(lv.cursorFloor || lv.mode === 'cursorFloor');
  const hasShrink = (lv) => !!(lv.shrink || lv.mode === 'shrinkRoom');
  const hasFakeCard = (lv) => !!(lv.fakeCard || lv.mode === 'fakeCard');
  const hasGravToggle = (lv) => !!(lv.gravToggle || lv.mode === 'finale');
  const isUnlocked = (i) => i === 0 || !!save.clearedIds[LEVELS[i - 1].id] || !!save.clearedIds[LEVELS[i].id];
  function nextPlayableIdx() {
    for (let i = 0; i < LEVELS.length; i++) {
      if (isUnlocked(i) && !save.clearedIds[LEVELS[i].id]) return i;
    }
    return 0;
  }
  function isGateOpen() {
    if (!plates.length && !redBtn) return true;
    const platesOk = !plates.length || platePressed();
    const btnOk = !redBtn || redBtn.count >= redBtn.needed;
    return platesOk && btnOk;
  }

  function updateOtaUI() {
    const clearedCount = LEVELS.filter((lv) => !!save.clearedIds[lv.id]).length;
    if (clearedCount > 0 && clearedCount < LEVELS.length) {
      btnPlay.textContent = `CONTINUE (${clearedCount + 1}/${LEVELS.length})`;
    } else {
      btnPlay.textContent = `PLAY (${LEVELS.length})`;
    }
    const hasTut = LEVELS.some((lv) => lv.mode === 'tutorial');
    levelsHeaderEl.textContent = hasTut
      ? `TUTORIAL + ${LEVELS.length - 1} CHAMBERS · ${clearedCount} CLEARED`
      : `${LEVELS.length} CHAMBERS · ${clearedCount} CLEARED`;
    otaStatusEl.textContent = `Pack v${currentPack.packVersion} · ${LEVELS.length} levels · ${otaSource}`;
  }
  const updateMuteUI = () => {
    btnMute.textContent = muted ? '🔇' : '🔊';
    const danger = eyes.some((e) => (e.needsSound ? muted : !muted));
    btnMute.classList.toggle('btn-pulse', mode === 'play' && danger);
    syncBgmGain();
  };

  function getLevelsUrl() {
    const h = location.hostname;
    const isLocalOrPages = h === 'pocketarcstudio-collab.github.io' || h === 'localhost' || h === '127.0.0.1';
    const base = isLocalOrPages ? './levels.json' : REMOTE_LEVELS_URL;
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
    let lastThemeKey = '';
    LEVELS.forEach((lv, i) => {
      const done = !!save.clearedIds[lv.id];
      const perfect = !!save.perfectIds[lv.id];
      const best = save.bestTimes[lv.id];
      const unlocked = isUnlocked(i);
      const tKey = getThemeKey(lv);
      const th = THEMES[tKey];
      const seg = document.createElement('span');
      seg.className = 'prog-seg' + (i === levelIdx ? ' active' : done ? ' done' : '');
      seg.style.borderBottom = `2px solid ${th.accent}55`;
      lvlStripEl.appendChild(seg);

      if (lv.mode !== 'tutorial' && tKey !== lastThemeKey) {
        const ch = document.createElement('div');
        ch.className = 'chapter-tag';
        const dot = document.createElement('span');
        dot.className = 'ch-dot'; dot.style.background = th.accent;
        const ttl = document.createElement('span');
        ttl.textContent = `${th.chapter} · ${th.label}`;
        const sub = document.createElement('span');
        sub.className = 'ch-sub'; sub.textContent = th.story;
        ch.append(dot, ttl, sub);
        levelsGridEl.appendChild(ch);
      }
      lastThemeKey = tKey;

      const card = document.createElement('button');
      card.className = 'lvl-card' + (lv.mode === 'tutorial' ? ' tutorial' : '') + (i === levelIdx ? ' active' : perfect ? ' perfect' : done ? ' done' : '') + (!unlocked ? ' locked' : '');
      const numMatch = lv.name.match(/^(\d+)/);
      const numLabel = numMatch ? numMatch[1] : String(i + 1).padStart(2, '0');
      const numEl = document.createElement('div');
      numEl.className = 'lvl-card-num';
      const sw = document.createElement('span');
      sw.className = 'lvl-theme-dot'; sw.style.background = th.accent;
      numEl.append(sw, unlocked ? numLabel + (perfect ? ' 👑' : done ? ' ✓' : '') : `🔒 ${numLabel}`);
      const nameEl = document.createElement('div');
      nameEl.className = 'lvl-card-name';
      nameEl.textContent = unlocked ? lv.name.replace(/^\d+\s*[·.-]\s*/, '') : 'Locked';
      card.append(numEl, nameEl);
      if (unlocked && isNum(best)) {
        const tEl = document.createElement('div');
        tEl.className = 'lvl-card-time';
        tEl.textContent = `${best.toFixed(1)}s`;
        card.appendChild(tEl);
      }
      if (!unlocked) {
        const prevCode = (LEVELS[i - 1]?.name || '').split('·')[0].trim() || String(i).padStart(2, '0');
        card.setAttribute('aria-disabled', 'true');
        card.addEventListener('click', () => showOtaToast(`Clear ${prevCode} to unlock!`));
      } else {
        card.addEventListener('click', () => { ensureAc(); levelsModal.classList.add('hidden'); loadLevel(i, false, true); });
      }
      levelsGridEl.appendChild(card);
    });
    updateOtaUI();
  }

  function loadLevel(idx, keepTitle = false, freshLevel = false) {
    const target = Math.max(0, Math.min(LEVELS.length - 1, idx));
    if (!keepTitle && !isUnlocked(target)) {
      const prevCode = (LEVELS[target - 1]?.name || '').split('·')[0].trim() || String(target).padStart(2, '0');
      showOtaToast(`Clear ${prevCode} to unlock!`);
      return;
    }
    const isNewLevel = target !== levelIdx;
    if (freshLevel || isNewLevel) { corpses = []; levelDeaths = 0; levelTime = 0; }
    levelIdx = target;
    const lv = LEVELS[levelIdx];
    const nextThemeKey = getThemeKey(lv);
    const nextTheme = THEMES[nextThemeKey];
    if (!keepTitle && nextThemeKey !== activeThemeKey) {
      chapterBanner = { chapter: nextTheme.chapter, label: nextTheme.label, story: nextTheme.story, accent: nextTheme.accent, t: 2.6, max: 2.6 };
    }
    activeThemeKey = nextThemeKey;
    applyTheme(nextTheme);
    solids = lv.solids.map((s) => ({ ...s, crumbleTimer: 0, goneTimer: 0, crumbling: false }));
    spikes = lv.spikes.map((s) => ({ ...s, bx: s.x, by: s.y }));
    door = { ...lv.door };
    plates = (lv.plates || (lv.plate ? [lv.plate] : [])).map((pl) => ({ ...pl }));
    eyes = (lv.eyes || (lv.eye ? [lv.eye] : [])).map((e) => ({ ...e }));
    eye = eyes[0] || null;
    redBtn = lv.redButton ? { ...lv.redButton, spots: lv.redButton.spots ? lv.redButton.spots.map((sp) => ({ ...sp })) : null } : null;
    dragPlate = lv.dragPlate ? { ...lv.dragPlate } : null;
    clones = []; roomShrink = 0; roomTilt = 0; eyeAlert = 0; idleTime = 0;
    stepTimer = 0; stepAlt = false; spawnedLanded = false;
    currentGag = -1; lastGag = -1; gagTimer = 0; gagDuration = 0; gagCooldown = 0; gagSubTimer = 0; gagSubStep = 0;
    draggingPlate = false; deathFreeze = 0; hitStop = 0; particles = []; jumpRings = [];
    clearAnim = 0; clearSummary = null; btnSquash = 0; doorOpenAmt = 0; irisIn = freshLevel ? 0.32 : 0.18; dustTimer = 0;

    p.x = lv.spawn.x; p.y = lv.spawn.y; p.vx = 0; p.vy = 0;
    p.grounded = false; p.coyote = 0; p.jumpBuf = 0; p.facing = 1; p.squash = 0; p.dead = false;

    spikesOn = true; floorOn = true; gravDir = 1;
    chkSpikes.checked = true; chkFloor.checked = true;
    sysPanel.classList.toggle('hidden', !hasSys(lv));
    if (lv.altLabel) chkAltLabel.textContent = lv.altLabel;

    hotfixToast.classList.toggle('hidden', !hasSuperJump(lv));

    fakeCardOpen = (hasFakeCard(lv) && !keepTitle);
    fakeCard.classList.toggle('hidden', !fakeCardOpen);
    fakeCard.style.left = '50%'; fakeCard.style.top = '50%';
    fakeCard.style.transform = 'translate(-50%, -50%)';

    const isCloneLvl = hasClone(lv);
    padRBtn.classList.toggle('hidden', !isCloneLvl);
    padRBtn.classList.remove('btn-pulse');
    document.getElementById('btnReset').classList.remove('btn-pulse');
    resetHint.textContent = isCloneLvl ? 'CLONE' : 'R';

    lvlTitleEl.textContent = lv.name;
    deathCountEl.textContent = String(save.deaths);
    say(lv.sys);

    if (!keepTitle && (isNewLevel || freshLevel) && eyes.some((e) => !e.needsSound) && muted) {
      muted = false; persist();
      showOtaToast('Audio reset: ON');
    }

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
  function puffDust(x, y, n = 4, dirX = 0) {
    for (let i = 0; i < n; i++) {
      particles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y - 1 - Math.random() * 3,
        vx: dirX * (28 + Math.random() * 44) + (Math.random() - 0.5) * 40,
        vy: -16 - Math.random() * 34,
        life: 0.24 + Math.random() * 0.16,
        max: 0.4,
        s: 3 + Math.random() * 3.5,
        col: '#CFC0B0',
        isDust: true,
      });
    }
  }

  function spawnClone() {
    const lv = LEVELS[levelIdx];
    if (!hasClone(lv)) return;
    const onPlate = plates.findIndex((pl) => aabb(p, pl));
    clones.push({ x: p.x, y: p.y, w: PW, h: PH });
    if (clones.length > 2) clones.shift();
    burst(p.x + PW / 2, p.y + PH / 2, '#4A8C9B', 14, 150);
    p.x = lv.spawn.x; p.y = lv.spawn.y; p.vx = 0; p.vy = 0;
    sfxClone();
    if (plates.length && onPlate === -1) {
      say('copy dropped! try leaving it on something blue.');
    } else if (platePressed()) {
      say(isGateOpen() ? 'ALL PLATES HELD! the gate is open — walk out →' : 'all plates held! now hit the red button to open the gate.');
    } else {
      const held = plates.filter((pl) => singlePlateOn(pl)).length;
      say(`copy left on plate ${onPlate + 1}! (${held}/${plates.length} held) — head to the next plate!`);
    }
  }

  function kill(reason = null) {
    if (p.dead || clearAnim > 0) return;
    const text = reason || pickQuip(DEATH_QUIPS);
    p.dead = true; hitStop = 0.045; deathFreeze = 0.28; shake = 12; flash = 0.42;
    save.deaths++; levelDeaths++; persist();
    deathCountEl.textContent = String(save.deaths);

    const lv = LEVELS[levelIdx];
    if (hasCorpse(lv)) {
      const n = corpses.length;
      const slots = lv.corpseSlots || [
        { x: 576, y: 360 },
        { x: 606, y: 330 },
        { x: 606, y: 360 },
        { x: 546, y: 360 },
      ];
      const slot = slots[n] || { x: slots[slots.length - 1].x, y: Math.max(180, slots[slots.length - 1].y - (n - slots.length + 1) * 30) };
      corpses.push({ x: slot.x, y: slot.y, w: PW, h: PH });
      const needed = lv.minCorpses || 2;
      if (n < needed - 1) say(`step ${n + 1} stacked by the wall! ${needed - n - 1} more should do it...`);
      else if (n === needed - 1) say('well, that looks climbable now.');
      else say(`step #${corpses.length} added to the pile.`);
    } else if (levelDeaths === 3) {
      say('stuck? tap "hint?" on the right →');
    }

    burst(p.x + p.w / 2, p.y + p.h / 2, '#2B2D42', 16, 210);
    burst(p.x + p.w / 2, p.y + p.h / 2, '#C8553D', 10, 170);
    quip = { text, x: Math.max(90, Math.min(W - 90, p.x + p.w / 2)), y: Math.max(60, p.y - 18), life: 1.05 };
    sfxDie();
  }

  function finishClear() {
    clearAnim = 0; clearSummary = null;
    if (levelIdx === LEVELS.length - 1) {
      mode = 'win';
      const d = save.deaths;
      const crowns = LEVELS.filter((lv) => !!save.perfectIds[lv.id]).length;
      const totalTime = LEVELS.reduce((sum, lv) => sum + (save.bestTimes[lv.id] || 0), 0);
      document.getElementById('winStats').textContent = `${LEVELS.length}/${LEVELS.length} Cleared · ${crowns} 👑 · ${d} ☠ · ${totalTime.toFixed(1)}s`;
      document.getElementById('winRank').textContent = d <= 15 ? 'Source Code Reader' : d <= 35 ? 'QA Menace' : d <= 65 ? 'Suspicious Legend' : 'Certified Lab Rat';
      const fb = document.getElementById('btnFeedback');
      if (fb) {
        const body = encodeURIComponent(`I cleared all ${LEVELS.length} levels of NOPE.! (${crowns} flawless crowns, ${d} deaths, ${totalTime.toFixed(1)}s)\n\nMy feedback / ideas for more levels:\n`);
        fb.href = `mailto:pocketarcstudio@gmail.com?subject=${encodeURIComponent('NOPE. Feedback & More Levels')}&body=${body}`;
      }
      renderLevels(); winOverlay.classList.remove('hidden');
    } else {
      loadLevel(levelIdx + 1, false, true);
    }
  }

  function winLevel() {
    if (clearAnim > 0) return;
    const lv = LEVELS[levelIdx];
    const t = Math.max(0.1, levelTime);
    const prevBest = save.bestTimes[lv.id];
    const newBest = !isNum(prevBest) || t < prevBest;
    save.clearedIds[lv.id] = true;
    if (levelDeaths === 0) save.perfectIds[lv.id] = true;
    if (newBest) save.bestTimes[lv.id] = Math.round(t * 10) / 10;
    persist();
    sfxWin();
    burst(door.x + 22, door.y + 28, '#D4A359', 26, 220);
    burst(door.x + 22, door.y + 28, '#4F8A6B', 12, 160);
    clearAnim = 0.62;
    clearSummary = {
      time: t,
      deaths: levelDeaths,
      flawless: levelDeaths === 0,
      newBest: newBest && isNum(prevBest),
    };
    renderLevels();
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
    const gateOpen = isGateOpen();
    const arr = [];
    for (const s of solids) {
      if (s.toggleableFloor && !floorOn) continue;
      if (s.requiresSpikes && !spikesOn) continue;
      if (s.crumble && s.goneTimer > 0) continue;
      if (s.isGate && gateOpen) continue;
      arr.push(s);
    }
    if (dragPlate) arr.push(dragPlate);
    for (const c of corpses) arr.push(c);
    if (hasCursorFloor(lv) && cursorWorld.active) {
      arr.push({ x: cursorWorld.x - 85, y: 390, w: 170, h: 22, isPainted: true });
    }
    return arr;
  }

  function update(dt) {
    time += dt;
    tickBgm(dt);
    shake = Math.max(0, shake - dt * 36);
    flash = Math.max(0, flash - dt * 2.5);
    irisIn = Math.max(0, irisIn - dt);
    if (chapterBanner) { chapterBanner.t -= dt; if (chapterBanner.t <= 0) chapterBanner = null; }
    btnSquash = Math.max(0, btnSquash - dt * 5.2);
    if (quip.life > 0) quip.life -= dt;
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i]; pt.life -= dt;
      if (pt.life <= 0) { particles.splice(i, 1); continue; }
      pt.x += pt.vx * dt; pt.y += pt.vy * dt;
      if (pt.isDust) { pt.vx *= 0.92; pt.vy -= 12 * dt; }
      else pt.vy += 420 * dt;
    }
    for (let i = jumpRings.length - 1; i >= 0; i--) {
      const rg = jumpRings[i]; rg.life -= dt;
      if (rg.life <= 0) jumpRings.splice(i, 1);
      else rg.r += dt * 115;
    }

    if (mode !== 'play') return;
    if (hitStop > 0) { hitStop -= dt; return; }
    if (clearAnim > 0) {
      clearAnim -= dt;
      doorOpenAmt = Math.min(1, doorOpenAmt + dt * 5.5);
      // Gently draw the hero toward the sunlit door center during clear beat
      p.x += (door.x + 9 - p.x) * Math.min(1, dt * 10);
      p.y += (door.y + 24 - p.y) * Math.min(1, dt * 8);
      if (clearAnim <= 0) finishClear();
      return;
    }
    if (p.dead) { deathFreeze -= dt; if (deathFreeze <= 0) loadLevel(levelIdx, false, false); return; }
    levelTime += dt;

    const lv = LEVELS[levelIdx];
    const movingInput = keys.L || keys.R || keys.J;
    if (!movingInput && p.grounded) {
      idleTime += dt;
      if (idleTime > 5 && idleTime < 5.05) say('take your time, i’m paid hourly.');
      if (idleTime > 1.8) {
        if (currentGag === -1) {
          gagCooldown -= dt;
          if (gagCooldown <= 0) {
            currentGag = pickNextGag();
            lastGag = currentGag;
            gagTimer = 0;
            gagSubTimer = 0;
            gagSubStep = 0;
            gagDuration = (currentGag === 5 ? 3.5 : currentGag === 6 ? 2.8 : 2.9) + Math.random() * 0.7;
            if (currentGag === 1) sfxWave();
            else if (currentGag === 2) sfxScratch();
            else if (currentGag === 4) sfxYawn();
            else if (currentGag === 5) sfxSnore();
            else if (currentGag === 6) sfxPeekaboo(false);
            else if (currentGag === 8) sfxWobble();
            else if (currentGag === 9) sfxShrug();
          }
        } else {
          gagTimer += dt;
          if (currentGag === 0) {
            gagSubTimer -= dt;
            if (gagSubTimer <= 0) { sfxFootTap(); gagSubTimer = 0.48; }
          } else if (currentGag === 3) {
            gagSubTimer -= dt;
            if (gagSubTimer <= 0) { sfxDiscoBeat(gagSubStep++); gagSubTimer = 0.285; }
          } else if (currentGag === 5 && gagTimer > 1.55 && gagSubStep === 0) {
            gagSubStep = 1; sfxSnore();
          } else if (currentGag === 6) {
            if (gagTimer > 1.15 && gagSubStep === 0) { gagSubStep = 1; sfxPeekaboo(true); }
            else if (gagTimer > 2.05 && gagSubStep === 1) { gagSubStep = 2; sfxPeekaboo(false); }
            else if (gagTimer > 2.5 && gagSubStep === 2) { gagSubStep = 3; sfxPeekaboo(true); }
          } else if (currentGag === 7) {
            gagSubTimer -= dt;
            if (gagSubTimer <= 0) { sfxJack(gagSubStep % 2 === 0); gagSubStep++; gagSubTimer = 0.34; }
          } else if (currentGag === 8 && gagTimer > 1.45 && gagSubStep === 0) {
            gagSubStep = 1; sfxWobble();
          }
          if (gagTimer >= gagDuration) {
            currentGag = -1;
            gagCooldown = 0.55 + Math.random() * 0.65;
          }
        }
      }
    } else {
      idleTime = 0; currentGag = -1; gagTimer = 0; gagCooldown = 0; gagSubTimer = 0; gagSubStep = 0;
    }

    if (hasTilt(lv)) {
      const tiltGain = lv.tiltStrength || 0.00028;
      const targetTilt = (p.x - 240) * tiltGain;
      roomTilt += (Math.max(-0.08, Math.min(0.22, targetTilt)) - roomTilt) * Math.min(1, dt * 6);
    }

    // Move patrolling / popping spikes smoothly along their rail
    for (const sp of spikes) {
      if (sp.dx || sp.dy) {
        const w = Math.sin(time * (sp.speed || 2.1) + (sp.phase || 0));
        sp.x = sp.bx + (sp.dx || 0) * w;
        sp.y = sp.by + (sp.dy || 0) * w;
      }
    }

    // Update crumbling clay platforms (0.45s warning shake -> shatter -> 2.2s respawn)
    for (const s of solids) {
      if (!s.crumble) continue;
      if (s.goneTimer > 0) {
        s.goneTimer = Math.max(0, s.goneTimer - dt);
        continue;
      }
      if (s.crumbling) {
        s.crumbleTimer += dt;
        if (s.crumbleTimer >= (s.crumbleDelay || 0.48)) {
          s.crumbling = false;
          s.crumbleTimer = 0;
          s.goneTimer = s.respawnDelay || 2.2;
          burst(s.x + s.w / 2, s.y + s.h / 2, '#B68A6E', 10, 120);
          sfxLand(false);
        }
      }
    }

    if (eyes.length > 0) {
      const movingNow = Math.abs(p.vx) > 20 || !p.grounded;
      let triggeredEye = null;
      for (const e of eyes) {
        const inRange = Math.hypot((p.x + p.w / 2) - e.x, (p.y + p.h / 2) - e.y) < e.radius;
        const hostile = e.needsSound ? muted : !muted;
        if (inRange && hostile && movingNow) { triggeredEye = e; break; }
      }
      if (triggeredEye) {
        eyeAlert = Math.min(1, eyeAlert + dt * 3.8);
        if (eyeAlert >= 1) {
          sfxAlarm();
          kill(triggeredEye.needsSound ? 'too quiet!' : pickQuip(LOUD_QUIPS));
          return;
        }
      } else {
        eyeAlert = Math.max(0, eyeAlert - dt * 1.6);
      }
    } else eyeAlert = Math.max(0, eyeAlert - dt * 3);

    if (redBtn) {
      redBtn.cd = Math.max(0, redBtn.cd - dt);
      if (redBtn.cd <= 0 && aabb(p, redBtn) && p.vy >= 0) {
        redBtn.count++; redBtn.cd = 0.45; p.vy = -310; btnSquash = 1.0; sfxClick(); shake = 5;
        burst(redBtn.x + redBtn.w / 2, redBtn.y, '#C8553D', 14, 150);
        if (redBtn.count >= redBtn.needed) {
          sfxWin(); say(isGateOpen() ? 'FINE. the gate is open. happy now?' : 'button done! now finish the blue plate too!');
          const g = solids.find((s) => s.isGate);
          burst(g ? g.x + g.w / 2 : 710, g ? g.y + g.h / 2 : 320, '#D4A359', 24, 180);
        } else {
          if (redBtn.spots && redBtn.spots[redBtn.count]) {
            redBtn.x = redBtn.spots[redBtn.count].x;
            redBtn.y = redBtn.spots[redBtn.count].y;
            burst(redBtn.x + redBtn.w / 2, redBtn.y, '#D4A359', 10, 110);
          }
          say(['hey. stop that.', 'nope, moved it!', 'okay seriously stop!!', 'are you still chasing it?!'][redBtn.count - 1] || 'stop pressing that!');
        }
      }
    }

    const dir = (keys.R ? 1 : 0) - (keys.L ? 1 : 0);
    if (dir !== 0) p.facing = dir;
    const tiltBias = hasTilt(lv) ? roomTilt * 620 : 0;
    const targetVx = dir * MOVE_SPEED + tiltBias;
    const prevVx = p.vx;
    const turning = dir !== 0 && Math.sign(prevVx - tiltBias) !== 0 && Math.sign(prevVx - tiltBias) !== dir;
    const accel = p.grounded ? (dir !== 0 ? (turning ? 4200 : 2800) : 3200) : (dir !== 0 ? 2200 : 1400);
    const dv = targetVx - p.vx;
    const maxDv = accel * dt;
    p.vx += Math.abs(dv) <= maxDv ? dv : Math.sign(dv) * maxDv;
    if (p.grounded && turning && Math.abs(prevVx) > 130) {
      puffDust(p.x + p.w / 2, gravDir === 1 ? p.y + p.h : p.y, 4, -dir);
    }

    if (keys.JPressed) { p.jumpBuf = JUMP_BUF; keys.JPressed = false; }
    else p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    if (p.grounded) p.coyote = COYOTE; else p.coyote = Math.max(0, p.coyote - dt);

    const isSuper = hasSuperJump(lv);
    const jumpPow = isSuper ? JUMP_VEL * 1.48 : JUMP_VEL;
    if (p.jumpBuf > 0 && p.coyote > 0) {
      p.vy = jumpPow * gravDir; p.grounded = false; p.coyote = 0; p.jumpBuf = 0; p.squash = -0.26;
      sfxJump(isSuper);
      const footY = gravDir === 1 ? p.y + p.h : p.y;
      puffDust(p.x + p.w / 2, footY, isSuper ? 6 : 4, -dir * 0.5);
      if (isSuper) jumpRings.push({ x: p.x + p.w / 2, y: footY, r: 8, life: 0.28, max: 0.28 });
      if (hasShrink(lv)) {
        roomShrink = Math.min(280, roomShrink + (lv.shrinkStep || 42));
        shake = 5;
        say('whoa, the walls just moved closer! watch your jumps.');
      }
    }
    if (!keys.J && ((gravDir === 1 && p.vy < -170) || (gravDir === -1 && p.vy > 170))) p.vy *= 0.85;
    p.vy = Math.max(-850, Math.min(850, p.vy + GRAVITY * gravDir * dt));
    p.squash *= 0.8;

    const minX = 6 + (hasShrink(lv) ? roomShrink * 0.45 : 0);
    const maxX = W - p.w - 6 - (hasShrink(lv) ? roomShrink * 0.45 : 0);
    const cols = getColliders();

    p.x = Math.max(minX, Math.min(maxX, p.x + p.vx * dt));
    for (const s of cols) {
      if (aabb(p, s)) { if (p.vx > 0) p.x = s.x - p.w; else if (p.vx < 0) p.x = s.x + s.w; }
    }

    const prevG = p.grounded;
    const landVel = Math.abs(p.vy);
    p.grounded = false; p.y += p.vy * dt;
    for (const s of cols) {
      if (aabb(p, s)) {
        if (gravDir === 1) {
          if (p.vy >= 0) {
            p.y = s.y - p.h; p.vy = 0; p.grounded = true;
            if (!prevG) p.squash = Math.min(0.32, 0.14 + landVel / 2200);
            if (s.crumble && s.goneTimer <= 0) s.crumbling = true;
          } else if (p.vy < 0) { p.y = s.y + s.h; p.vy = 0; }
        } else {
          if (p.vy <= 0) {
            p.y = s.y + s.h; p.vy = 0; p.grounded = true;
            if (!prevG) p.squash = Math.min(0.32, 0.14 + landVel / 2200);
            if (s.crumble && s.goneTimer <= 0) s.crumbling = true;
          } else if (p.vy > 0) { p.y = s.y - p.h; p.vy = 0; }
        }
      }
    }
    if (!prevG && p.grounded) {
      if (spawnedLanded) {
        sfxLand(landVel < 260);
        puffDust(p.x + p.w / 2, gravDir === 1 ? p.y + p.h : p.y, landVel > 420 ? 6 : 3, 0);
      }
      spawnedLanded = true;
    }

    // Footstep SFX & subtle sandstone dust synced to the run cycle (~0.21s per step)
    if (p.grounded && Math.abs(p.vx) > 20) {
      stepTimer -= dt;
      if (stepTimer <= 0) { sfxStep(stepAlt); stepAlt = !stepAlt; stepTimer = 0.21; }
      dustTimer -= dt;
      if (dustTimer <= 0 && Math.abs(p.vx) > 150) {
        puffDust(p.x + p.w / 2 - p.facing * 8, gravDir === 1 ? p.y + p.h : p.y, 1, -p.facing);
        dustTimer = 0.14;
      }
    } else {
      stepTimer = 0.06;
    }

    // Door subtly cracks open when unlocked & player gets close
    const nearDoor = isGateOpen() && Math.hypot((p.x + p.w / 2) - (door.x + 22), (p.y + p.h / 2) - (door.y + 30)) < 145;
    doorOpenAmt += ((nearDoor ? 0.52 : 0) - doorOpenAmt) * Math.min(1, dt * 8);

    if (p.y > H + 60 || p.y < -80) { kill(pickQuip(FALL_QUIPS)); return; }

    if (spikesOn) {
      for (const sp of spikes) {
        if (aabb(p, { x: sp.x + 5, y: sp.y + 5, w: sp.w - 10, h: sp.h - 6 })) { kill(); return; }
      }
    }
    if (aabb(p, { x: door.x + 2, y: door.y + 2, w: 38, h: 54 })) winLevel();

    const standingOnUnclonedPlate = hasClone(lv) && plates.some((pl) => aabb(p, pl) && !clones.some((c) => aabb(c, pl)));
    padRBtn.classList.toggle('btn-pulse', standingOnUnclonedPlate);
    document.getElementById('btnReset').classList.toggle('btn-pulse', standingOnUnclonedPlate);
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
    const th = activeTheme;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = th.stage; ctx.fillRect(0, 0, canvas.width, canvas.height);

    const sx = shake ? (Math.random() - 0.5) * shake : 0, sy = shake ? (Math.random() - 0.5) * shake : 0;
    ctx.translate(viewX + sx * viewScale, viewY + sy * viewScale);
    ctx.scale(viewScale, viewScale);

    const lv = LEVELS[levelIdx];
    ctx.save();
    if (hasTilt(lv)) { ctx.translate(W / 2, H / 2); ctx.rotate(roomTilt); ctx.translate(-W / 2, -H / 2); }

    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, th.skyTop); bgGrad.addColorStop(1, th.skyBot);
    ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);

    // Theme celestial glow (warm sun / sea halo / golden lantern moon)
    const gx = th.motif === 'vault' ? 740 : 148, gy = th.motif === 'vault' ? 96 : 118;
    const sunG = ctx.createRadialGradient(gx, gy, 10, gx, gy, 145);
    sunG.addColorStop(0, th.sun); sunG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(gx, gy, 145, 0, Math.PI * 2); ctx.fill();

    // Distinct architectural background motif per story chapter
    ctx.save();
    if (th.motif === 'greenhouse') {
      // Botanical arched conservatory panes + soft leaf fronds
      ctx.strokeStyle = th.arch; ctx.lineWidth = 3;
      for (const bx of [150, 450, 750]) {
        ctx.beginPath(); ctx.arc(bx, 220, 120, Math.PI, 0); ctx.lineTo(bx + 120, 395); ctx.moveTo(bx - 120, 220); ctx.lineTo(bx - 120, 395); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, 100); ctx.lineTo(bx, 395); ctx.moveTo(bx - 120, 250); ctx.lineTo(bx + 120, 250); ctx.stroke();
      }
      ctx.fillStyle = th.arch;
      for (const lx of [100, 445, 790]) {
        ctx.beginPath(); ctx.ellipse(lx, 360, 28, 56, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(lx + 26, 368, 22, 44, 0.42, 0, Math.PI * 2); ctx.fill();
      }
    } else if (th.motif === 'observatory') {
      // Concentric astrolabe rings & horizon ticks
      ctx.strokeStyle = th.arch; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(450, 240, 175, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(450, 240, 240, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([4, 10]);
      ctx.beginPath(); ctx.arc(450, 240, 208, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 12; i++) {
        const a = i * (Math.PI / 6);
        ctx.beginPath(); ctx.moveTo(450 + Math.cos(a) * 165, 240 + Math.sin(a) * 165);
        ctx.lineTo(450 + Math.cos(a) * 185, 240 + Math.sin(a) * 185); ctx.stroke();
      }
      ctx.fillStyle = th.arch;
      for (const px of [120, 780]) { ctx.beginPath(); ctx.arc(px, 390, 58, Math.PI, 0); ctx.fill(); }
    } else if (th.motif === 'kiln') {
      // Warm kiln rafters + recessed furnace arches
      ctx.strokeStyle = th.arch; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 110); ctx.lineTo(450, -10); ctx.lineTo(900, 110);
      ctx.moveTo(150, 0); ctx.lineTo(150, 395); ctx.moveTo(750, 0); ctx.lineTo(750, 395);
      ctx.stroke();
      ctx.fillStyle = th.arch;
      for (const ax of [260, 450, 640]) { ctx.beginPath(); ctx.arc(ax, 390, 68, Math.PI, 0); ctx.fill(); }
    } else if (th.motif === 'vault') {
      // Crescent moon + hanging brass lanterns + subtle starfield
      ctx.fillStyle = 'rgba(242,216,158,0.82)';
      ctx.beginPath(); ctx.arc(740, 96, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.skyTop;
      ctx.beginPath(); ctx.arc(750, 89, 23, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(242,216,158,0.5)';
      for (let i = 0; i < 18; i++) {
        const stx = (i * 173 + 41) % (W - 40) + 20;
        const sty = (i * 67 + 23) % 210 + 18;
        const tw = 1.1 + Math.sin(time * 2 + i * 1.7) * 0.6;
        ctx.beginPath(); ctx.arc(stx, sty, tw, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(230,185,100,0.22)'; ctx.lineWidth = 1.5;
      for (const [lx, ll] of [[180, 90], [340, 62], [560, 74]]) {
        const sw = Math.sin(time * 1.3 + lx) * 4;
        ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + sw, ll); ctx.stroke();
        ctx.fillStyle = 'rgba(230,185,100,0.45)';
        ctx.beginPath(); ctx.arc(lx + sw, ll + 6, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(230,185,100,0.12)';
        ctx.beginPath(); ctx.arc(lx + sw, ll + 6, 22, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = th.arch;
      for (const ax of [190, 480, 740]) { ctx.beginPath(); ctx.arc(ax, 390, 66, Math.PI, 0); ctx.fill(); }
    } else {
      ctx.fillStyle = th.arch;
      for (const ax of [190, 480, 740]) { ctx.beginPath(); ctx.arc(ax, 390, 62, Math.PI, 0); ctx.fill(); }
    }
    ctx.restore();

    // Ambient theme particles (embers rise in kiln; dust/pollen/mist/sparkles drift elsewhere)
    ctx.fillStyle = th.particle;
    for (let i = 0; i < 14; i++) {
      const mx = (i * 157 + time * (th.motif === 'kiln' ? 11 : 8) * ((i % 2) ? 1 : -0.6)) % W;
      const my = th.motif === 'kiln'
        ? (390 - ((i * 73 + time * (16 + (i % 4) * 5)) % 350))
        : (50 + ((i * 97 + Math.sin(time * 0.7 + i) * 14) % 290));
      ctx.beginPath(); ctx.arc((mx + W) % W, my, (th.motif === 'kiln' ? 2.1 : 1.8) + (i % 2), 0, Math.PI * 2); ctx.fill();
    }

    if (lv.mode === 'tutorial') {
      const drawKey = (kx, ky, kw, label) => {
        ctx.save();
        ctx.fillStyle = '#FFF9F2'; ctx.strokeStyle = '#C9B8A6'; ctx.lineWidth = 2;
        ctx.shadowColor = 'rgba(43,45,66,0.09)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
        ctx.beginPath(); ctx.roundRect(kx - kw / 2, ky - 15, kw, 30, 8); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
        ctx.fillStyle = '#2B2D42'; ctx.font = '800 12px ui-monospace, monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(label, kx, ky + 0.5);
        ctx.restore();
      };
      ctx.save();
      // 1) Move hint
      drawKey(78, 286, 34, '←'); drawKey(118, 286, 34, '→');
      ctx.fillStyle = '#7C7167'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('MOVE', 98, 258);

      // 2) Jump onto low step
      drawKey(265, 258, 72, 'SPACE');
      ctx.fillStyle = '#7C7167'; ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.fillText('JUMP / ↑', 265, 232);
      ctx.strokeStyle = 'rgba(200,85,61,0.45)'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 6]);
      ctx.beginPath(); ctx.moveTo(222, 376); ctx.quadraticCurveTo(278, 288, 345, 336); ctx.stroke();
      ctx.setLineDash([]);

      // 3) Hop over single friendly spike
      ctx.fillStyle = '#A93F2A'; ctx.font = '800 11px ui-monospace, monospace';
      ctx.fillText('HOP!', 561, 274);
      ctx.strokeStyle = 'rgba(200,85,61,0.45)'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 6]);
      ctx.beginPath(); ctx.moveTo(492, 372); ctx.quadraticCurveTo(561, 270, 628, 372); ctx.stroke();
      ctx.setLineDash([]);

      // 4) Secret golden rule pointing up toward the HUD bar
      const bob = Math.sin(time * 3.2) * 3;
      ctx.fillStyle = 'rgba(212,163,89,0.14)'; ctx.strokeStyle = 'rgba(212,163,89,0.72)'; ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.roundRect(545, 76, 260, 74, 14); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#7C5818'; ctx.font = '800 11px ui-monospace, monospace';
      ctx.fillText('WHEN A ROOM FEELS IMPOSSIBLE...', 675, 102);
      ctx.fillStyle = '#2B2D42'; ctx.font = '800 11.5px ui-monospace, monospace';
      ctx.fillText('CHECK THE TOP BAR  ↑', 675, 126);
      ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(745, 66 + bob); ctx.lineTo(745, 24 + bob); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(737, 34 + bob); ctx.lineTo(745, 22 + bob); ctx.lineTo(753, 34 + bob); ctx.stroke();

      // 5) Exit cue
      ctx.fillStyle = '#4F8A6B'; ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.fillText('EXIT ↓', 815, 314 + bob * 0.5);
      ctx.restore();
    }

    if (hasShrink(lv) && roomShrink > 0) {
      const cw = roomShrink * 0.45;
      ctx.fillStyle = '#B85440'; ctx.fillRect(0, 0, cw, H); ctx.fillRect(W - cw, 0, cw, H);
      ctx.fillStyle = '#D06E58'; ctx.fillRect(cw - 8, 0, 8, H); ctx.fillRect(W - cw, 0, 8, H);
    }

    for (const e of eyes) {
      const safe = e.needsSound ? !muted : muted;
      const baseRgb = e.needsSound ? '74,140,155' : '200,85,61';
      const activeCol = e.needsSound ? '#4A8C9B' : '#C8553D';
      const darkCol = e.needsSound ? '#2F6A78' : '#A93F2A';
      const inRange = Math.hypot((p.x + p.w / 2) - e.x, (p.y + p.h / 2) - e.y) < e.radius;
      ctx.save();
      ctx.fillStyle = safe ? 'rgba(79,138,107,0.08)' : `rgba(${baseRgb},${0.08 + (inRange ? eyeAlert * 0.22 : 0)})`;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = safe ? 'rgba(79,138,107,0.45)' : `rgba(${baseRgb},0.55)`;
      ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.shadowColor = safe ? 'rgba(79,138,107,0.2)' : `rgba(${baseRgb},0.26)`;
      ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.fillStyle = '#FFF9F2';
      ctx.beginPath(); ctx.ellipse(e.x, e.y, 32, safe ? 7 : 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = safe ? '#4F8A6B' : activeCol; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(e.x, e.y, 32, safe ? 7 : 20, 0, 0, Math.PI * 2); ctx.stroke();
      if (!safe) {
        ctx.fillStyle = (eyeAlert > 0.2 && inRange) ? darkCol : activeCol;
        ctx.beginPath(); ctx.arc(e.x + (p.x - e.x) * 0.025, e.y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF9F2';
        ctx.beginPath(); ctx.arc(e.x + (p.x - e.x) * 0.025 - 2.5, e.y - 3, 2.2, 0, Math.PI * 2); ctx.fill();
        if (eyeAlert > 0.08 && inRange) {
          ctx.strokeStyle = `rgba(${baseRgb},${0.35 + eyeAlert * 0.65})`; ctx.lineWidth = 2 + eyeAlert * 5;
          ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(p.x + p.w / 2, p.y + p.h / 2); ctx.stroke();
        }
      }
      ctx.fillStyle = th.dark ? (safe ? '#8FD0AE' : (e.needsSound ? '#7FD0E0' : '#FF9680')) : (safe ? '#4F8A6B' : darkCol);
      ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(safe ? 'SAFE' : (e.needsSound ? 'NOISE ONLY!' : 'LISTENING'), e.x, e.y + 40);
      ctx.restore();
    }

    const gateOpen = isGateOpen();
    for (const s of solids) {
      if (s.toggleableFloor && !floorOn) {
        ctx.save(); ctx.strokeStyle = 'rgba(79,138,107,0.38)'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]);
        ctx.strokeRect(s.x, s.y, s.w, s.h); ctx.restore(); continue;
      }
      if (s.requiresSpikes && !spikesOn) {
        ctx.save(); ctx.strokeStyle = 'rgba(200,85,61,0.52)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, 8); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#A93F2A'; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('LINKED ▲', s.x + s.w / 2, s.y + s.h / 2 + 0.5); ctx.restore(); continue;
      }
      if (s.crumble && s.goneTimer > 0) {
        ctx.save(); ctx.strokeStyle = 'rgba(182,138,110,0.42)'; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
        ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, 8); ctx.stroke(); ctx.restore(); continue;
      }
      if (s.isGate && gateOpen) {
        ctx.save(); ctx.strokeStyle = 'rgba(74,140,155,0.4)'; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
        ctx.strokeRect(s.x, s.y, s.w, s.h); ctx.restore(); continue;
      }
      const jx = (s.crumble && s.crumbling) ? Math.sin(time * 55) * 2.5 : 0;
      const jy = (s.crumble && s.crumbling) ? Math.cos(time * 48) * 1.2 : 0;
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.14)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
      ctx.fillStyle = s.isGate ? '#4A8C9B' : (s.requiresSpikes ? '#D58F79' : (s.crumble ? '#BA9075' : (s.toggleableFloor ? '#9AB8A5' : th.clay)));
      ctx.beginPath(); ctx.roundRect(s.x + jx, s.y + jy, s.w, s.h, s.y >= 385 && s.h > 80 ? 0 : 10); ctx.fill(); ctx.restore();
      ctx.fillStyle = s.isGate ? '#79B1BE' : (s.requiresSpikes ? '#E4AF9D' : (s.crumble ? '#CFA990' : (s.toggleableFloor ? '#B8D0C0' : th.clayTop)));
      ctx.fillRect(s.x + jx + 2, s.y + jy, s.w - 4, 8);
      if (s.crumble) {
        ctx.save();
        ctx.strokeStyle = 'rgba(43,45,66,0.34)'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        const cx = s.x + jx + s.w * 0.36;
        ctx.moveTo(cx, s.y + jy + 2); ctx.lineTo(cx + 6, s.y + jy + Math.min(s.h - 2, 12));
        ctx.lineTo(cx - 2, s.y + jy + Math.min(s.h - 1, 22));
        const cx2 = s.x + jx + s.w * 0.68;
        ctx.moveTo(cx2, s.y + jy + 3); ctx.lineTo(cx2 - 5, s.y + jy + Math.min(s.h - 2, 14));
        ctx.stroke();
        ctx.restore();
      }
    }

    if (hasCursorFloor(lv)) {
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
        ctx.fillText('...something is missing here', W / 2, 340);
      }
    }

    if (dragPlate) {
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.18)'; ctx.shadowBlur = draggingPlate ? 20 : 12; ctx.shadowOffsetY = draggingPlate ? 9 : 5;
      ctx.fillStyle = draggingPlate ? '#D4A359' : '#FFF9F2'; ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(dragPlate.x, dragPlate.y, dragPlate.w, dragPlate.h, 12); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#2B2D42'; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(dragPlate.label, dragPlate.x + dragPlate.w / 2, dragPlate.y + dragPlate.h / 2 + 0.5);
      // Tactile brass grip dots on left/right edges
      ctx.fillStyle = draggingPlate ? '#2B2D42' : 'rgba(212,163,89,0.75)';
      for (const gx of [dragPlate.x + 10, dragPlate.x + dragPlate.w - 10]) {
        for (const gy of [dragPlate.y + dragPlate.h / 2 - 5, dragPlate.y + dragPlate.h / 2, dragPlate.y + dragPlate.h / 2 + 5]) {
          ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    const gateSolid = solids.find((s) => s.isGate);
    for (let i = 0; i < plates.length; i++) {
      const pl = plates[i];
      const on = singlePlateOn(pl);
      const hasCopy = clones.some((c) => aabb(c, pl));
      if (gateSolid) {
        const yWire = 406 + i * 7;
        ctx.save();
        ctx.strokeStyle = on ? '#4F8A6B' : 'rgba(74,140,155,0.48)';
        ctx.lineWidth = on ? 3 : 2;
        if (!on) ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.moveTo(pl.x + pl.w / 2, pl.y + pl.h);
        ctx.lineTo(pl.x + pl.w / 2, yWire);
        ctx.lineTo(gateSolid.x + gateSolid.w / 2, yWire);
        ctx.lineTo(gateSolid.x + gateSolid.w / 2, gateSolid.y + gateSolid.h);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = on ? '#4F8A6B' : '#4A8C9B';
      ctx.beginPath(); ctx.roundRect(pl.x, pl.y + (on ? 5 : 0), pl.w, pl.h - (on ? 5 : 0), 4); ctx.fill();
      ctx.fillStyle = th.dark ? (on ? '#8FD0AE' : '#8AD0DF') : (on ? '#3A6E53' : '#2F6A78');
      ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(hasCopy ? 'HELD ✓' : on ? 'WAIT...' : `PLATE ${i + 1}`, pl.x + pl.w / 2, pl.y - 8);
    }
    if (gateSolid && plates.length > 0 && !isGateOpen()) {
      const held = plates.filter((pl) => singlePlateOn(pl)).length;
      ctx.fillStyle = th.dark ? '#8AD0DF' : '#2F6A78';
      ctx.font = '900 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`${held}/${plates.length} HELD`, gateSolid.x + gateSolid.w / 2, gateSolid.y - 8);
    }

    if (redBtn) {
      const done = redBtn.count >= redBtn.needed;
      const sq = btnSquash * 9;
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.16)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
      ctx.fillStyle = done ? '#4F8A6B' : '#C8553D';
      ctx.beginPath(); ctx.roundRect(redBtn.x, redBtn.y + sq, redBtn.w, redBtn.h - sq, [10, 10, 2, 2]); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(redBtn.x + 10, redBtn.y + sq + 4, redBtn.w - 20, Math.max(2, 4 - sq * 0.25));
      ctx.fillStyle = th.labelColor; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(done ? 'OPENED' : `PRESS (${redBtn.count}/${redBtn.needed})`, redBtn.x + redBtn.w / 2, redBtn.y - 10);
    }

    for (const sp of spikes) {
      if ((sp.dx || sp.dy) && spikesOn) {
        ctx.save();
        ctx.strokeStyle = 'rgba(200,85,61,0.32)'; ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
        ctx.beginPath();
        const my = sp.by + sp.h / 2, mx = sp.bx + sp.w / 2;
        ctx.moveTo(mx - (sp.dx || 0), my - (sp.dy || 0));
        ctx.lineTo(mx + (sp.dx || 0), my + (sp.dy || 0));
        ctx.stroke();
        ctx.restore();
      }
      ctx.save(); ctx.globalAlpha = spikesOn ? 1 : 0.2;
      ctx.fillStyle = spikesOn ? '#C8553D' : '#9C8F82';
      ctx.beginPath();
      if (sp.inverted) { ctx.moveTo(sp.x, sp.y); ctx.quadraticCurveTo(sp.x + sp.w / 2, sp.y + sp.h + 4, sp.x + sp.w, sp.y); }
      else { ctx.moveTo(sp.x, sp.y + sp.h); ctx.quadraticCurveTo(sp.x + sp.w / 2, sp.y - 4, sp.x + sp.w, sp.y + sp.h); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }

    for (const c of corpses) {
      ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.14)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
      ctx.strokeStyle = '#7D756E'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      // Limp little arms and legs tucked inside the corpse block footprint
      ctx.beginPath();
      ctx.moveTo(c.x + 4, c.y + 14); ctx.lineTo(c.x - 2, c.y + 20);
      ctx.moveTo(c.x + c.w - 4, c.y + 14); ctx.lineTo(c.x + c.w + 2, c.y + 19);
      ctx.moveTo(c.x + 8, c.y + c.h - 7); ctx.lineTo(c.x + 6, c.y + c.h - 2);
      ctx.moveTo(c.x + c.w - 8, c.y + c.h - 7); ctx.lineTo(c.x + c.w - 6, c.y + c.h - 2);
      ctx.stroke();
      ctx.fillStyle = '#8F877F'; ctx.beginPath(); ctx.roundRect(c.x + 2, c.y + 2, c.w - 4, c.h - 8, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#F7EFE6'; ctx.font = '900 9.5px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('x x', c.x + c.w / 2, c.y + 12);
    }

    for (const c of clones) {
      const onPl = plates.some((pl) => aabb(c, pl));
      const strokeCol = onPl ? '#4F8A6B' : '#4A8C9B';
      const fillCol = onPl ? 'rgba(79,138,107,0.48)' : 'rgba(74,140,155,0.45)';
      ctx.save();
      ctx.strokeStyle = strokeCol; ctx.lineWidth = 4; ctx.lineCap = 'round';
      // Little frozen legs & arms
      ctx.beginPath();
      ctx.moveTo(c.x + 8, c.y + 18); ctx.lineTo(c.x + 7, c.y + c.h - 2);
      ctx.moveTo(c.x + c.w - 8, c.y + 18); ctx.lineTo(c.x + c.w - 7, c.y + c.h - 2);
      ctx.moveTo(c.x + 3, c.y + 10); ctx.lineTo(c.x - 3, c.y + 15);
      ctx.moveTo(c.x + c.w - 3, c.y + 10); ctx.lineTo(c.x + c.w + 3, c.y + 15);
      ctx.stroke();
      ctx.fillStyle = fillCol;
      ctx.beginPath(); ctx.roundRect(c.x + 2, c.y, c.w - 4, 21, 8); ctx.fill();
      ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#FFF9F2';
      ctx.beginPath(); ctx.arc(c.x + c.w / 2 - 4, c.y + 9, 2.2, 0, Math.PI * 2); ctx.arc(c.x + c.w / 2 + 5, c.y + 9, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = onPl ? '#3A6E53' : '#2F6A78';
      ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('COPY', c.x + c.w / 2, c.y - 6);
      ctx.restore();
    }

    const glowR = 54 + doorOpenAmt * 28;
    const glow = ctx.createRadialGradient(door.x + 21, door.y + 30, 4, door.x + 21, door.y + 30, glowR);
    glow.addColorStop(0, `rgba(212,163,89,${0.42 + doorOpenAmt * 0.34})`); glow.addColorStop(1, 'rgba(212,163,89,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(door.x + 21, door.y + 30, glowR, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.shadowColor = 'rgba(43,45,66,0.18)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    // Bright sunlit doorway interior behind the door leaf
    ctx.fillStyle = doorOpenAmt > 0.04 ? '#FFF3D4' : '#2B2D42';
    ctx.beginPath(); ctx.arc(door.x + 22, door.y + 22, 22, Math.PI, 0);
    ctx.lineTo(door.x + 44, door.y + 58); ctx.lineTo(door.x, door.y + 58); ctx.closePath(); ctx.fill(); ctx.restore();
    // Swinging charcoal door leaf clipped inside the arch
    if (doorOpenAmt < 0.98) {
      ctx.save();
      ctx.beginPath(); ctx.arc(door.x + 22, door.y + 22, 22, Math.PI, 0);
      ctx.lineTo(door.x + 44, door.y + 58); ctx.lineTo(door.x, door.y + 58); ctx.closePath(); ctx.clip();
      const leafW = 44 * (1 - doorOpenAmt * 0.9);
      ctx.fillStyle = '#2B2D42';
      ctx.fillRect(door.x, door.y, leafW, 58);
      ctx.fillStyle = '#D4A359';
      ctx.beginPath(); ctx.arc(door.x + leafW - 11 * (1 - doorOpenAmt * 0.5), door.y + 34, 3.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(door.x + 22, door.y + 22, 22, Math.PI, 0);
    ctx.lineTo(door.x + 44, door.y + 58); ctx.lineTo(door.x, door.y + 58); ctx.closePath(); ctx.stroke();

    if (!p.dead) {
      const bodyCol = hasSuperJump(lv) ? '#3B3147' : th.hero;
      const moving = Math.abs(p.vx) > 18;
      const inAir = !p.grounded;
      const funnyIdle = p.grounded && !moving && currentGag !== -1;
      const gag = funnyIdle ? currentGag : -1;
      const gagT = funnyIdle ? gagTimer : 0;

      // Ground contact shadow
      if (p.grounded && gravDir === 1) {
        const shScale = gag === 3 ? 1 + Math.sin(time * 9) * 0.08 : gag === 7 ? 0.85 + Math.abs(Math.sin(gagT * 9.2)) * 0.25 : 1;
        ctx.fillStyle = 'rgba(43,45,66,0.18)';
        ctx.beginPath(); ctx.ellipse(p.x + p.w / 2, p.y + p.h + 1, 13 * shScale, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Limb & expression pose (keeping exact 26x30 hitbox; feet sit at local y = +15)
      let bob = 0, swayX = 0, tilt = 0;
      let lFootX = -5, lFootY = 12.5, rFootX = 5, rFootY = 12.5;
      let lHandX = -14.5, lHandY = 2.5, rHandX = 14.5, rHandY = 2.5;
      let lElbowX = -12, lElbowY = -1, rElbowX = 12, rElbowY = -1;
      let lookX = p.facing * 3.5, lookY = -7;
      let blink = (Math.sin(time * 1.1) > 0.985 && !inAir);
      let brows = false, doodle = '', mouth = '', handsFront = false;

      if (inAir) {
        if (p.vy * gravDir < 0) {
          // Rising jump cheer!
          bob = -1;
          lElbowX = -13; lElbowY = -10; lHandX = -14.5; lHandY = -16.5;
          rElbowX = 13; rElbowY = -10; rHandX = 14.5; rHandY = -16.5;
          lFootX = -6; lFootY = 10.5; rFootX = 6; rFootY = 13.5;
        } else {
          // Falling arm flail!
          const fl = Math.sin(time * 24) * 3.5;
          lElbowX = -13; lElbowY = -8; lHandX = -16; lHandY = -14 + fl;
          rElbowX = 13; rElbowY = -8; rHandX = 16; rHandY = -14 - fl;
          lFootX = -6 + fl * 0.4; lFootY = 13; rFootX = 6 - fl * 0.4; rFootY = 11.5;
          lookY = -5;
        }
      } else if (moving) {
        // Energetic run cycle
        const cyc = time * 15;
        const swing = Math.sin(cyc);
        bob = -Math.abs(Math.cos(cyc)) * 2.4;
        tilt = p.facing * 0.09;
        lFootX = -5 + swing * 6.5; lFootY = 12.5 - Math.max(0, Math.cos(cyc)) * 3.5;
        rFootX = 5 - swing * 6.5; rFootY = 12.5 - Math.max(0, -Math.cos(cyc)) * 3.5;
        lElbowX = -11 - swing * 2.5; lElbowY = -1 + bob;
        lHandX = -13.5 - swing * 5.5; lHandY = 3.5 + bob - Math.abs(swing) * 1.5;
        rElbowX = 11 + swing * 2.5; rElbowY = -1 + bob;
        rHandX = 13.5 + swing * 5.5; rHandY = 3.5 + bob - Math.abs(swing) * 1.5;
      } else if (funnyIdle) {
        if (gag === 0) {
          // Gag 0: Impatient foot tap + hands on hips!
          const tap = Math.abs(Math.sin(time * 13));
          bob = Math.sin(time * 4) * 0.7;
          rFootY = 12.5 - tap * 4.2;
          lElbowX = -15; lElbowY = -2; lHandX = -10.5; lHandY = 2.5;
          rElbowX = 15; rElbowY = -2; rHandX = 10.5; rHandY = 2.5;
          lookX = 0; lookY = -7; brows = true;
          doodle = tap > 0.75 ? 'tap' : '';
        } else if (gag === 1) {
          // Gag 1: Big goofy wave straight at the player!
          const wv = Math.sin(time * 14);
          bob = Math.sin(time * 6) * 1.1;
          tilt = -0.06 + wv * 0.05;
          lElbowX = -12; lElbowY = -1; lHandX = -14; lHandY = 3.5;
          rElbowX = 14; rElbowY = -9; rHandX = 16.5 + wv * 4.5; rHandY = -16.5 + Math.abs(wv) * 2;
          lookX = 0; lookY = -7.5; blink = gagT > 2.0 && gagT < 2.18;
          doodle = 'hi?';
        } else if (gag === 2) {
          // Gag 2: Suspicious look-around + scratching head!
          const sc = Math.sin(time * 16);
          lookX = Math.sin(gagT * 3.1) * 4.5;
          lookY = gagT > 1.5 ? -9.5 : -6.5;
          lElbowX = -12; lElbowY = -1; lHandX = -13.5; lHandY = 3.5;
          rElbowX = 15; rElbowY = -12; rHandX = 7 + sc * 2.5; rHandY = -16.5;
          tilt = -0.07; handsFront = true;
          doodle = '?';
        } else if (gag === 3) {
          // Gag 3: Silly disco wiggle dance!
          const d = Math.sin(time * 11);
          swayX = d * 3;
          bob = -Math.abs(Math.sin(time * 11)) * 2.5;
          tilt = d * 0.14;
          lFootX = -5 - d * 2; rFootX = 5 - d * 2;
          lElbowX = -14; lElbowY = -6 + d * 4; lHandX = -17.5; lHandY = -11 + d * 7;
          rElbowX = 14; rElbowY = -6 - d * 4; rHandX = 17.5; rHandY = -11 - d * 7;
          lookX = d * 2.5; lookY = -7.5;
          doodle = '♪';
        } else if (gag === 4) {
          // Gag 4: Big sleepy stretch & yawn!
          const st = Math.sin(Math.min(1, gagT / 0.8) * Math.PI * 0.5) * (gagT > 2.3 ? Math.max(0, 1 - (gagT - 2.3) / 0.6) : 1);
          bob = -st * 2.2;
          tilt = -st * 0.08;
          lElbowX = -12 - st * 2; lElbowY = -3 - st * 8; lHandX = -11 - st * 3; lHandY = -1 - st * 17;
          rElbowX = 12 + st * 2; rElbowY = -3 - st * 8; rHandX = 11 + st * 3; rHandY = -1 - st * 17;
          lookX = 0; lookY = -8; blink = st > 0.35;
          mouth = st > 0.45 ? 'o' : '';
          doodle = st > 0.6 ? 'yawn' : '';
        } else if (gag === 5) {
          // Gag 5: Dozing off / quick nap then startled awake!
          const wake = gagT > 2.95;
          if (!wake) {
            const nod = Math.sin(gagT * 2.8);
            bob = 1.6 + Math.max(0, nod) * 1.4;
            tilt = 0.08 + nod * 0.06;
            lElbowX = -11; lElbowY = 0; lHandX = -9; lHandY = 5;
            rElbowX = 11; rElbowY = 0; rHandX = 9; rHandY = 5;
            lookX = 1; lookY = -5.5; blink = true;
            doodle = 'zZz';
          } else {
            bob = -2.2;
            lElbowX = -14; lElbowY = -9; lHandX = -17; lHandY = -15;
            rElbowX = 14; rElbowY = -9; rHandX = 17; rHandY = -15;
            lookX = 0; lookY = -8; blink = false;
            mouth = 'o'; doodle = '!';
          }
        } else if (gag === 6) {
          // Gag 6: Peek-a-Boo! Cover eyes then pop open!
          const peek = (gagT > 1.15 && gagT < 2.05) || gagT >= 2.5;
          handsFront = true; lookX = 0; lookY = -7;
          if (!peek) {
            bob = 0.8;
            lElbowX = -13; lElbowY = -4; lHandX = -4.2; lHandY = -7;
            rElbowX = 13; rElbowY = -4; rHandX = 4.5; rHandY = -7;
            blink = true; doodle = '...';
          } else {
            bob = -1.8;
            lElbowX = -14; lElbowY = -6; lHandX = -17.5; lHandY = -11.5;
            rElbowX = 14; rElbowY = -6; rHandX = 17.5; rHandY = -11.5;
            blink = false; mouth = 'o'; doodle = 'boo!';
          }
        } else if (gag === 7) {
          // Gag 7: Tiny jumping-jack warm-up!
          const j = Math.abs(Math.sin(gagT * 9.2));
          bob = -j * 4.5;
          lFootX = -4 - j * 4.5; rFootX = 4 + j * 4.5;
          lFootY = 12.5 - j * 2.5; rFootY = 12.5 - j * 2.5;
          lElbowX = -13 - j * 2; lElbowY = -2 - j * 8; lHandX = -14 + j * 4; lHandY = 2 - j * 18;
          rElbowX = 13 + j * 2; rElbowY = -2 - j * 8; rHandX = 14 - j * 4; rHandY = 2 - j * 18;
          lookX = 0; lookY = -7.5; blink = false;
          doodle = j > 0.72 ? 'hep!' : '';
        } else if (gag === 8) {
          // Gag 8: Balancing act / tip-toe wobble!
          const w = Math.sin(gagT * 5.6);
          tilt = w * 0.24; swayX = w * 3.2; bob = -0.6;
          lFootX = -3; lFootY = 12.5;
          rFootX = 7 + w * 2; rFootY = 10 - Math.abs(w) * 2.5;
          lElbowX = -14; lElbowY = -6 - w * 4; lHandX = -18.5; lHandY = -7 - w * 6;
          rElbowX = 14; rElbowY = -6 + w * 4; rHandX = 18.5; rHandY = -7 + w * 6;
          lookX = w * 3.2; lookY = -7;
          mouth = 'o'; doodle = 'whoa';
        } else {
          // Gag 9: Deadpan sneaky shrug!
          const sh = Math.sin(Math.min(1, gagT / 0.45) * Math.PI * 0.5);
          bob = -sh * 0.8; tilt = 0.08 * Math.sin(gagT * 2.4);
          lElbowX = -15.5; lElbowY = -1 - sh * 3; lHandX = -17.5; lHandY = -6 - sh * 4;
          rElbowX = 15.5; rElbowY = -1 - sh * 3; rHandX = 17.5; rHandY = -6 - sh * 4;
          lookX = 0; lookY = -7; blink = false;
          mouth = 'flat'; doodle = 'idk';
        }
      } else {
        // Gentle relaxed breathing idle
        bob = Math.sin(time * 3.4) * 1.1;
        lHandY = 2.5 + bob * 0.8;
        rHandY = 2.5 + bob * 0.8;
      }

      const drawArms = () => {
        ctx.strokeStyle = bodyCol; ctx.lineWidth = 4.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-9.5, -4.5 + bob); ctx.lineTo(lElbowX, lElbowY); ctx.lineTo(lHandX, lHandY);
        ctx.moveTo(9.5, -4.5 + bob); ctx.lineTo(rElbowX, rElbowY); ctx.lineTo(rHandX, rHandY);
        ctx.stroke();
        ctx.fillStyle = bodyCol;
        ctx.beginPath();
        ctx.arc(lHandX, lHandY, 2.5, 0, Math.PI * 2);
        ctx.arc(rHandX, rHandY, 2.5, 0, Math.PI * 2);
        ctx.fill();
      };

      ctx.save();
      ctx.translate(p.x + p.w / 2 + swayX, p.y + p.h / 2);
      ctx.scale(1 + p.squash, 1 - p.squash);
      if (gravDir === -1) ctx.scale(1, -1);
      ctx.rotate(tilt);

      // Legs & stubby feet
      ctx.strokeStyle = bodyCol; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4.5, 4 + bob * 0.4); ctx.lineTo(lFootX, lFootY);
      ctx.moveTo(4.5, 4 + bob * 0.4); ctx.lineTo(rFootX, rFootY);
      ctx.stroke();
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.ellipse(lFootX + (moving ? p.facing * 1.5 : 0), lFootY, 3.6, 2.5, 0, 0, Math.PI * 2);
      ctx.ellipse(rFootX + (moving ? p.facing * 1.5 : 0), rFootY, 3.6, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Arms behind torso (unless gag needs hands covering face/head)
      if (!handsFront) drawArms();

      // Torso (slightly rounded clay block)
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.roundRect(-11, -15 + bob, 22, 21, 8); ctx.fill();
      if (hasSuperJump(lv)) { ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 2; ctx.stroke(); }

      // Expressive eyes + blink + impatient brows + tiny mouth
      const eyeInk = hasSuperJump(lv) ? '#F7EFE6' : th.heroEye;
      ctx.fillStyle = eyeInk;
      if (blink) {
        ctx.fillRect(lookX - 6.5, lookY, 5, 1.8);
        ctx.fillRect(lookX + 2.5, lookY, 5, 1.8);
      } else {
        ctx.beginPath();
        ctx.arc(lookX - 4, lookY, 2.4, 0, Math.PI * 2);
        ctx.arc(lookX + 4.8, lookY, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (brows) {
        ctx.strokeStyle = eyeInk; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(lookX - 6.5, lookY - 4.2); ctx.lineTo(lookX - 1.8, lookY - 2.6);
        ctx.moveTo(lookX + 7.2, lookY - 4.2); ctx.lineTo(lookX + 2.6, lookY - 2.6);
        ctx.stroke();
      }
      if (mouth === 'o') {
        ctx.fillStyle = eyeInk;
        ctx.beginPath(); ctx.ellipse(lookX + 0.4, lookY + 5.2, 2.1, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      } else if (mouth === 'flat') {
        ctx.fillStyle = eyeInk;
        ctx.fillRect(lookX - 2.5, lookY + 4.8, 6, 1.6);
      }

      if (handsFront) drawArms();
      ctx.restore();

      // Tiny playful idle doodle floating above head
      if (doodle && !inAir && !moving) {
        ctx.save();
        ctx.fillStyle = (gag === 1 || gag === 6) ? '#4F8A6B' : (gag === 4 || gag === 5) ? '#4A8C9B' : '#A93F2A';
        ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
        const dy = gravDir === 1 ? p.y - 8 - Math.sin(time * 6) * 2 : p.y + p.h + 16;
        ctx.fillText(doodle, p.x + p.w / 2 + swayX, dy);
        ctx.restore();
      }
    }

    for (const rg of jumpRings) {
      ctx.save(); ctx.globalAlpha = Math.max(0, rg.life / rg.max) * 0.65;
      ctx.strokeStyle = '#D4A359'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(rg.x, rg.y, rg.r, rg.r * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.max) * (pt.isDust ? 0.55 : 1);
      ctx.fillStyle = pt.col;
      const r = pt.isDust ? pt.s * (1.2 - (pt.life / pt.max) * 0.4) : pt.s * 0.6;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, Math.max(0.8, r), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (quip.life > 0) {
      ctx.save(); ctx.globalAlpha = Math.min(1, quip.life * 2);
      ctx.fillStyle = '#C8553D'; ctx.font = '900 18px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(quip.text, quip.x, quip.y - (1.05 - quip.life) * 24); ctx.restore();
    }
    if (clearAnim > 0 && clearSummary) {
      const k = Math.min(1, (0.62 - clearAnim) / 0.14);
      ctx.save();
      ctx.translate(W / 2, 66 - (1 - k) * 14);
      ctx.globalAlpha = k;
      const label = clearSummary.flawless
        ? `CLEAR!  ${clearSummary.time.toFixed(1)}s  ·  FLAWLESS 👑`
        : `CLEAR!  ${clearSummary.time.toFixed(1)}s  ·  ${clearSummary.deaths}☠`;
      const bw = Math.max(250, label.length * 9.5 + 32);
      ctx.shadowColor = 'rgba(43,45,66,0.18)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
      ctx.fillStyle = '#FFF9F2'; ctx.strokeStyle = clearSummary.flawless ? '#D4A359' : '#4F8A6B'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-bw / 2, -22, bw, 44, 999); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.fillStyle = clearSummary.flawless ? '#9F6F21' : '#3A6E53';
      ctx.font = '900 14px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, clearSummary.newBest ? -4 : 1);
      if (clearSummary.newBest) {
        ctx.fillStyle = '#C8553D'; ctx.font = '800 9.5px ui-monospace, monospace';
        ctx.fillText('NEW BEST TIME!', 0, 12);
      }
      ctx.restore();
    }
    if (chapterBanner && clearAnim <= 0) {
      const elapsed = chapterBanner.max - chapterBanner.t;
      const alpha = Math.min(1, elapsed / 0.28, chapterBanner.t / 0.45);
      const slideY = elapsed < 0.28 ? (1 - elapsed / 0.28) * -10 : 0;
      ctx.save();
      ctx.translate(W / 2, 34 + slideY);
      ctx.globalAlpha = Math.max(0, alpha);
      const titleTxt = `${chapterBanner.chapter}  ·  ${chapterBanner.label.toUpperCase()}`;
      const bw = Math.max(230, Math.max(titleTxt.length * 8.2, chapterBanner.story.length * 6.5) + 42);
      ctx.shadowColor = 'rgba(0,0,0,0.16)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
      ctx.fillStyle = th.dark ? '#282D42' : '#FFF9F2';
      ctx.strokeStyle = chapterBanner.accent; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-bw / 2, -20, bw, 42, 999); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.fillStyle = chapterBanner.accent;
      ctx.font = '900 11px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(titleTxt, 0, -6);
      ctx.fillStyle = th.inkSoft;
      ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(chapterBanner.story, 0, 9);
      ctx.restore();
    }
    if (irisIn > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, irisIn / 0.28) * 0.55;
      ctx.fillStyle = th.skyBot;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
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
    say('nope. that button is just for show.'); sfxDie();
    fakeCard.classList.remove('shake'); void fakeCard.offsetWidth; fakeCard.classList.add('shake');
  });

  chkSpikes.addEventListener('change', () => {
    ensureAc(); sfxClick();
    spikesOn = chkSpikes.checked;
    if (!spikesOn && !chkFloor.checked) { chkFloor.checked = true; floorOn = true; gravDir = 1; }
    if (solids.some((s) => s.requiresSpikes)) say(spikesOn ? 'bridge is back! (so are the spikes.)' : 'spikes gone! uh... so is the bridge.');
    else say(spikesOn ? 'spikes are back.' : 'hey! who turned off the spikes?!');
  });
  chkFloor.addEventListener('change', () => {
    ensureAc(); sfxClick();
    const lv = LEVELS[levelIdx];
    if (hasGravToggle(lv)) {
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
    if (clearAnim > 0 && (e.code === 'Space' || e.key === 'Enter')) { e.preventDefault(); finishClear(); return; }
    if (e.repeat && (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W')) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.L = true; document.getElementById('padL').classList.add('held'); }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.R = true; document.getElementById('padR').classList.add('held'); }
    else if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); ensureAc(); keys.J = true; keys.JPressed = true; document.getElementById('padJ').classList.add('held'); }
    else if (e.key === 'r' || e.key === 'R') {
      ensureAc(); const lv = LEVELS[levelIdx];
      if (hasClone(lv)) spawnClone(); else { sfxClick(); loadLevel(levelIdx, false, false); showOtaToast('Room reset'); }
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMute();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.L = false; document.getElementById('padL').classList.remove('held'); }
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.R = false; document.getElementById('padR').classList.remove('held'); }
    else if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { keys.J = false; document.getElementById('padJ').classList.remove('held'); }
  });

  function toggleMute() {
    muted = !muted; persist(); updateMuteUI();
    const hasRed = eyes.some((e) => !e.needsSound);
    const hasTeal = eyes.some((e) => e.needsSound);
    if (hasRed && hasTeal) say(muted ? 'red eye asleep. teal eye wide awake.' : 'teal eye happy. red eye listening.');
    else if (hasTeal) say(muted ? 'too quiet! teal eye hates silence.' : 'sound is back. teal eye relaxes.');
    else if (muted && hasRed) say('rude. fine, the eye is deaf now.');
  }

  document.getElementById('btnPlay').addEventListener('click', () => { ensureAc(); loadLevel(nextPlayableIdx(), false, true); });
  document.getElementById('btnReset').addEventListener('click', () => {
    ensureAc(); const lv = LEVELS[levelIdx];
    if (hasClone(lv)) spawnClone(); else { sfxClick(); loadLevel(levelIdx, false, true); showOtaToast('Room reset'); }
  });
  document.getElementById('btnMute').addEventListener('click', toggleMute);
  document.getElementById('btnNudge').addEventListener('click', () => { say('HINT: ' + LEVELS[levelIdx].hint); });
  const openLevels = () => { renderLevels(); levelsModal.classList.remove('hidden'); };
  document.getElementById('btnLevels').addEventListener('click', openLevels);
  lvlTitleEl.addEventListener('click', openLevels);
  lvlStripEl.addEventListener('click', openLevels);
  lvlStripEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLevels(); }
  });
  levelsModal.addEventListener('click', (e) => { if (e.target === levelsModal) levelsModal.classList.add('hidden'); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') levelsModal.classList.add('hidden'); });
  document.getElementById('btnCloseLevels').addEventListener('click', () => levelsModal.classList.add('hidden'));
  document.getElementById('btnCheckUpdates').addEventListener('click', () => { ensureAc(); syncLevelsOTA(true); });
  document.getElementById('btnPlayAgain').addEventListener('click', () => { save.deaths = 0; save.clearedIds = {}; save.perfectIds = {}; save.bestTimes = {}; persist(); loadLevel(0, false, true); });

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

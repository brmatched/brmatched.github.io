(function (globalScope) {
  'use strict';
  // ============================================================================
  // BRMATCHED BETA 8.0 — MODO TORRE DO DESTINO (SURVIVAL ARCADE)
  // • Torre Pequena (Guerreiro): 10 heróis aleatórios · 3 Continues
  // • Torre Média   (Mestre):    15 heróis aleatórios · 1 Continue
  // • Torre Grande  (Imortal):   20 heróis aleatórios · 0 Continues (Game Over!)
  // • Vida e baralho resetam a cada andar, IA escala (Fácil→Médio→Difícil)
  // • Mapa/arena sorteado aleatoriamente APÓS CADA PARTIDA entre todas as arenas
  // ============================================================================

  const STORAGE_RUN_KEY = 'brm_tower_active_run_v1';
  const STORAGE_REC_KEY = 'brm_tower_records_v1';

  const TOWER_DEFS = {
    small: {
      id: 'small',
      name: 'Torre do Guerreiro',
      tierLabel: 'TORRE PEQUENA',
      cssClass: 'tier-small',
      floors: 10,
      continues: 3,
      subtitle: '10 heróis aleatórios · 3 Continues'
    },
    medium: {
      id: 'medium',
      name: 'Torre do Mestre',
      tierLabel: 'TORRE MÉDIA',
      cssClass: 'tier-medium',
      floors: 15,
      continues: 1,
      subtitle: '15 heróis aleatórios · 1 Continue'
    },
    large: {
      id: 'large',
      name: 'Torre Imortal',
      tierLabel: 'TORRE GRANDE',
      cssClass: 'tier-hard',
      floors: 20,
      continues: 0,
      subtitle: '20 heróis aleatórios · Sem Continue (Perdeu = Game Over!)'
    }
  };

  let selectedHeroId = 'oda_nobunaga';
  let selectedTowerId = 'small';
  let previewSeeds = { small: [], medium: [], large: [] };
  let activeRun = null;
  let inTowerMatch = false;
  let savedNormalDifficulty = null;

  function shuffleCopy(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function getHeroesList() {
    return typeof HEROES_DATA !== 'undefined' && Array.isArray(HEROES_DATA) ? HEROES_DATA : [];
  }

  function getReadyArenaIds() {
    if (typeof ARENAS_DATA === 'undefined' || !ARENAS_DATA) return ['marmoreal'];
    const ids = Object.keys(ARENAS_DATA).filter(id => {
      const a = ARENAS_DATA[id];
      return a && a.ready !== false && Array.isArray(a.nodes) && a.nodes.length > 0;
    });
    return ids.length ? ids : ['marmoreal'];
  }

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_REC_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        small: parsed.small || { bestFloor: 0, clears: 0, heroesCleared: [] },
        medium: parsed.medium || { bestFloor: 0, clears: 0, heroesCleared: [] },
        large: parsed.large || { bestFloor: 0, clears: 0, heroesCleared: [] }
      };
    } catch {
      return {
        small: { bestFloor: 0, clears: 0, heroesCleared: [] },
        medium: { bestFloor: 0, clears: 0, heroesCleared: [] },
        large: { bestFloor: 0, clears: 0, heroesCleared: [] }
      };
    }
  }

  function saveRecords(rec) {
    try { localStorage.setItem(STORAGE_REC_KEY, JSON.stringify(rec)); } catch {}
  }

  function loadActiveRun() {
    try {
      const raw = localStorage.getItem(STORAGE_RUN_KEY);
      if (!raw) return null;
      const run = JSON.parse(raw);
      if (!run || !TOWER_DEFS[run.towerId] || !Array.isArray(run.opponents) || !run.opponents.length) return null;
      return run;
    } catch {
      return null;
    }
  }

  function saveActiveRun(run) {
    activeRun = run;
    try {
      if (!run) localStorage.removeItem(STORAGE_RUN_KEY);
      else localStorage.setItem(STORAGE_RUN_KEY, JSON.stringify(run));
    } catch {}
  }

  function drawRandomArena(run) {
    const allArenas = getReadyArenaIds();
    if (!run.arenaBag || !run.arenaBag.length) {
      run.arenaBag = shuffleCopy(allArenas);
      // Evita repetir exatamente a última arena jogada na virada da bolsa
      if (run.arenaBag.length > 1 && run.arenaBag[run.arenaBag.length - 1] === run.lastArenaId) {
        const tmp = run.arenaBag[0];
        run.arenaBag[0] = run.arenaBag[run.arenaBag.length - 1];
        run.arenaBag[run.arenaBag.length - 1] = tmp;
      }
    }
    const picked = run.arenaBag.pop() || allArenas[0];
    run.lastArenaId = picked;
    run.currentArenaId = picked;
    return picked;
  }

  function getDifficultyForFloor(floorIdx, totalFloors) {
    const ratio = (floorIdx + 1) / Math.max(1, totalFloors);
    if (ratio <= 0.34) return 'easy';
    if (ratio <= 0.72) return 'normal';
    return 'hard';
  }

  function difficultyLabelPt(diff) {
    if (diff === 'easy') return 'IA Fácil';
    if (diff === 'hard') return 'IA Difícil';
    return 'IA Média';
  }

  function generateOpponentsForHero(heroId, count) {
    const pool = getHeroesList().filter(h => h && h.id !== heroId).map(h => h.id);
    const result = [];
    while (result.length < count && pool.length > 0) {
      const batch = shuffleCopy(pool);
      for (const id of batch) {
        if (result.length < count) result.push(id);
      }
    }
    return result;
  }

  function rerollAllPreviews() {
    const heroes = getHeroesList();
    if (!heroes.some(h => h.id === selectedHeroId) && heroes[0]) selectedHeroId = heroes[0].id;
    previewSeeds.small = generateOpponentsForHero(selectedHeroId, TOWER_DEFS.small.floors);
    previewSeeds.medium = generateOpponentsForHero(selectedHeroId, TOWER_DEFS.medium.floors);
    previewSeeds.large = generateOpponentsForHero(selectedHeroId, TOWER_DEFS.large.floors);
  }

  function getHeroById(id) {
    return getHeroesList().find(h => h.id === id) || getHeroesList()[0] || null;
  }

  function getHeroIndexById(id) {
    const idx = getHeroesList().findIndex(h => h.id === id);
    return idx >= 0 ? idx : 0;
  }

  function bgUrl(path) {
    if (!path) return 'none';
    return `url('${encodeURI(path)}')`;
  }

  function restoreNormalDifficulty() {
    if (savedNormalDifficulty && globalScope.BRMatchedOptions?.setDifficulty) {
      try { globalScope.BRMatchedOptions.setDifficulty(savedNormalDifficulty); } catch {}
    }
    savedNormalDifficulty = null;
  }

  function updateArenaHud() {
    if (typeof document === 'undefined') return;
    let hud = document.getElementById('brm-tower-arena-hud');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'brm-tower-arena-hud';
      document.body.appendChild(hud);
    }
    if (!inTowerMatch || !activeRun) {
      hud.classList.remove('active');
      return;
    }
    const def = TOWER_DEFS[activeRun.towerId];
    const diff = getDifficultyForFloor(activeRun.floorIdx, def.floors);
    const contText = def.continues === 0
      ? '💀 SEM CONTINUE'
      : `🔥 ${activeRun.continuesLeft} CONTINUE${activeRun.continuesLeft === 1 ? '' : 'S'}`;
    hud.textContent = `🏰 ${def.name.toUpperCase()} · ANDAR ${activeRun.floorIdx + 1}/${def.floors} · ${contText} · 🤖 ${difficultyLabelPt(diff).toUpperCase()}`;
    hud.classList.add('active');
  }

  function ensureScreenDom() {
    if (typeof document === 'undefined') return null;
    let screen = document.getElementById('tower-screen');
    if (!screen) {
      screen = document.createElement('section');
      screen.id = 'tower-screen';
      screen.className = 'screen';
      screen.setAttribute('aria-label', 'Modo Torre do Destino');
      document.body.appendChild(screen);
    }
    return screen;
  }

  function showTowerScreenView(mode, outcomeBanner) {
    const screen = ensureScreenDom();
    if (!screen) return;
    if (typeof showScreen === 'function') showScreen('tower-screen');
    else {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      screen.classList.add('active');
    }
    updateArenaHud();
    if (mode === 'climb' && activeRun) renderClimbView(screen, outcomeBanner || null);
    else renderSetupView(screen);
  }

  function buildPagodaRoofHtml(tid) {
    const key = String(tid || 'small');
    const roofAccent = key.startsWith('small') ? '#15803d' : (key.startsWith('medium') ? '#d97706' : '#dc2626');
    const roofLight = key.startsWith('small') ? '#4ade80' : (key.startsWith('medium') ? '#fbbf24' : '#f87171');
    return `
      <div class="brm-pagoda-roof-wrap" aria-hidden="true">
        <div class="brm-pagoda-spire"></div>
        <svg class="brm-pagoda-roof-svg" viewBox="0 0 320 56" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pgRoof_${tid}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#334155"/>
              <stop offset="55%" stop-color="#1e293b"/>
              <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
          </defs>
          <path d="M 160 4 C 122 24, 62 36, 4 38 C 14 48, 28 52, 46 50 L 274 50 C 292 52, 306 48, 316 38 C 258 36, 198 24, 160 4 Z"
            fill="url(#pgRoof_${tid})" stroke="#facc15" stroke-width="2.5"/>
          <path d="M 28 48 L 292 48 L 284 55 L 36 55 Z" fill="${roofAccent}" stroke="#fde047" stroke-width="1.4"/>
          <path d="M 160 6 L 160 48 M 130 18 L 116 48 M 190 18 L 204 48 M 96 29 L 74 48 M 224 29 L 246 48"
            stroke="rgba(253,224,71,0.28)" stroke-width="1.2"/>
          <circle cx="160" cy="30" r="10" fill="#1c0d12" stroke="#facc15" stroke-width="2"/>
          <circle cx="160" cy="30" r="4.2" fill="${roofLight}"/>
        </svg>
      </div>
    `;
  }

  function buildTrophySvg(tier, size = 18) {
    const pal = tier === 'large'
      ? { id: 'gold', c1: '#fffbeb', c2: '#facc15', c3: '#b45309', stroke: '#fef08a', label: 'Troféu Ouro' }
      : tier === 'medium'
        ? { id: 'silver', c1: '#ffffff', c2: '#cbd5e1', c3: '#475569', stroke: '#f1f5f9', label: 'Troféu Prata' }
        : { id: 'bronze', c1: '#fed7aa', c2: '#cd7f32', c3: '#7c2d12', stroke: '#fdba74', label: 'Troféu Bronze' };
    const gid = `brmTrophy_${pal.id}_${Math.random().toString(36).slice(2, 6)}`;
    return `<svg class="brm-trophy-svg is-${pal.id}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-label="${pal.label}" role="img">
      <defs>
        <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${pal.c1}"/>
          <stop offset="52%" stop-color="${pal.c2}"/>
          <stop offset="100%" stop-color="${pal.c3}"/>
        </linearGradient>
      </defs>
      <path d="M6 4h12v4c0 3.6-2.5 6.4-6 7-3.5-.6-6-3.4-6-7V4z" fill="url(#${gid})" stroke="${pal.stroke}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M6 6H3.2c-.4 0-.7.4-.6.8.5 2.7 1.8 4.4 4.1 4.8" fill="none" stroke="${pal.stroke}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M18 6h2.8c.4 0 .7.4.6.8-.5 2.7-1.8 4.4-4.1 4.8" fill="none" stroke="${pal.stroke}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M10.2 14.8h3.6v3.2h-3.6z" fill="url(#${gid})" stroke="${pal.stroke}" stroke-width="1"/>
      <rect x="7" y="18" width="10" height="3" rx="1" fill="url(#${gid})" stroke="${pal.stroke}" stroke-width="1.1"/>
      <path d="M12 6.6l.8 1.6 1.8.2-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.2z" fill="${pal.c1}" opacity="0.92"/>
    </svg>`;
  }

  function buildSakuraLayerHtml(isChampion) {
    const count = isChampion ? 16 : 10;
    let petals = '';
    for (let i = 0; i < count; i++) {
      const left = ((i * 11 + 5) % 96) + 2;
      const delay = ((i * 0.73) % 7).toFixed(2);
      const dur = (6.2 + (i % 5) * 1.15).toFixed(2);
      const cls = isChampion && i % 2 === 0 ? 'brm-tower-petal is-gold' : 'brm-tower-petal';
      petals += `<span class="${cls}" style="left:${left}%;animation-delay:-${delay}s;animation-duration:${dur}s;"></span>`;
    }
    return `<div class="brm-tower-sakura-layer" aria-hidden="true">${petals}</div>`;
  }

  function renderSetupView(screen) {
    const heroes = getHeroesList();
    if (!heroes.some(h => h.id === selectedHeroId) && heroes[0]) selectedHeroId = heroes[0].id;
    if (!previewSeeds.small.length) rerollAllPreviews();

    const selHero = getHeroById(selectedHeroId);
    const rec = loadRecords();
    const savedRun = loadActiveRun();
    const savedHero = savedRun ? getHeroById(savedRun.heroId) : null;
    const savedDef = savedRun ? TOWER_DEFS[savedRun.towerId] : null;

    const resumeHtml = savedRun && savedHero && savedDef && savedRun.status === 'active' ? `
      <div class="brm-tower-resume-bar">
        <div class="brm-tower-resume-info">
          <div class="brm-tower-resume-avatar" style="background-image:${bgUrl(savedHero.iconImg)}"></div>
          <div>
            <div>🔥 TORRE EM ANDAMENTO — <strong>${savedDef.name}</strong> (${savedHero.name})</div>
            <div style="font-size:0.8rem;color:#fde68a;">Andar ${savedRun.floorIdx + 1}/${savedDef.floors} · Continues restantes: ${savedRun.continuesLeft} · Próximo: ${getHeroById(savedRun.opponents[savedRun.floorIdx])?.name || ''}</div>
          </div>
        </div>
        <div class="brm-tower-resume-actions">
          <button type="button" class="brm-tower-btn-reroll" id="brm-tower-btn-resume">⚔️ CONTINUAR TORRE</button>
          <button type="button" class="brm-tower-btn-back" id="brm-tower-btn-discard-run">🗑️ Descartar</button>
        </div>
      </div>
    ` : '';

    const heroChipsHtml = heroes.map(h => {
      const wonSmall = !!rec.small.heroesCleared?.includes(h.id);
      const wonMedium = !!rec.medium.heroesCleared?.includes(h.id);
      const wonLarge = !!rec.large.heroesCleared?.includes(h.id);
      const clearedTiers = [];
      const trophyBadges = [];
      if (wonSmall) {
        clearedTiers.push('Torre Pequena (Bronze)');
        trophyBadges.push(`<span class="brm-tower-hero-trophy is-bronze" title="Troféu Bronze — Concluiu Torre Pequena">${buildTrophySvg('small', 13)}</span>`);
      }
      if (wonMedium) {
        clearedTiers.push('Torre Média (Prata)');
        trophyBadges.push(`<span class="brm-tower-hero-trophy is-silver" title="Troféu Prata — Concluiu Torre Média">${buildTrophySvg('medium', 13)}</span>`);
      }
      if (wonLarge) {
        clearedTiers.push('Torre Grande (Ouro)');
        trophyBadges.push(`<span class="brm-tower-hero-trophy is-gold" title="Troféu Ouro — Concluiu Torre Grande Imortal">${buildTrophySvg('large', 13)}</span>`);
      }
      const trophyRackHtml = trophyBadges.length
        ? `<span class="brm-tower-hero-trophies">${trophyBadges.join('')}</span>`
        : '';
      const titleSuffix = clearedTiers.length ? ` · Troféus: ${clearedTiers.join(' + ')}` : '';
      return `
      <button type="button"
        class="brm-tower-hero-chip ${h.id === selectedHeroId ? 'selected' : ''} ${clearedTiers.length ? 'is-champion' : ''} ${wonLarge ? 'is-gold-champ' : (wonMedium ? 'is-silver-champ' : (wonSmall ? 'is-bronze-champ' : ''))}"
        data-hero-id="${h.id}"
        title="${h.name} (${h.hp} PV · ${h.range > 1 ? 'À Distância' : 'Corpo a Corpo'})${titleSuffix}"
      >
        <span class="brm-tower-hero-chip-art" style="background-image:${bgUrl(h.iconImg)}">${trophyRackHtml}</span>
        <span class="brm-tower-hero-chip-name">${h.name}</span>
      </button>
    `;
    }).join('');

    const selWonSmall = !!rec.small.heroesCleared?.includes(selectedHeroId);
    const selWonMedium = !!rec.medium.heroesCleared?.includes(selectedHeroId);
    const selWonLarge = !!rec.large.heroesCleared?.includes(selectedHeroId);
    const selTrophyStripHtml = `
      <div class="brm-tower-sel-trophies">
        <span class="brm-tower-sel-trophy-pill is-bronze ${selWonSmall ? 'is-earned' : ''}" title="${selWonSmall ? 'Conquistado!' : 'Vença a Torre Pequena com este herói'}">${buildTrophySvg('small', 14)} Bronze</span>
        <span class="brm-tower-sel-trophy-pill is-silver ${selWonMedium ? 'is-earned' : ''}" title="${selWonMedium ? 'Conquistado!' : 'Vença a Torre Média com este herói'}">${buildTrophySvg('medium', 14)} Prata</span>
        <span class="brm-tower-sel-trophy-pill is-gold ${selWonLarge ? 'is-earned' : ''}" title="${selWonLarge ? 'Conquistado!' : 'Vença a Torre Grande com este herói'}">${buildTrophySvg('large', 14)} Ouro</span>
      </div>
    `;

    const hasResumeBar = !!(savedRun && savedHero && savedDef && savedRun.status === 'active');
    const heroGridCols = heroes.length > 24 ? 7 : 6;

    const pillarsHtml = ['small', 'medium', 'large'].map(tid => {
      const def = TOWER_DEFS[tid];
      const oppIds = previewSeeds[tid] || [];
      // Mostra topo (Chefe Final) + degraus visíveis adaptando exatamente à altura da tela (100% proporcional sem cortar o topo!)
      const vh = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 900;
      const baseVis = vh >= 1120
        ? (tid === 'small' ? 7 : (tid === 'medium' ? 9 : 11))
        : vh >= 960
          ? (tid === 'small' ? 5 : (tid === 'medium' ? 7 : 9))
          : vh >= 820
            ? (tid === 'small' ? 4 : (tid === 'medium' ? 6 : 7))
            : (tid === 'small' ? 4 : (tid === 'medium' ? 5 : 6));
      const visibleCount = Math.max(3, baseVis - (hasResumeBar ? 1 : 0));
      const topSlice = oppIds.slice(oppIds.length - visibleCount).reverse();
      const hiddenBelow = Math.max(0, oppIds.length - visibleCount);

      const blocksHtml = topSlice.map((oid, idx) => {
        const floorNum = oppIds.length - idx;
        const opp = getHeroById(oid);
        const isBoss = floorNum === oppIds.length;
        return `
          <div class="brm-stone-block ${isBoss ? 'is-boss' : ''}">
            <span class="brm-stone-floor-num">${isBoss ? '👑' : `#${floorNum}`}</span>
            <span class="brm-stone-opp-name">${opp?.name || oid}</span>
            <div class="brm-stone-portrait" style="background-image:${bgUrl(opp?.iconImg)}"></div>
          </div>
        `;
      }).join('') + (hiddenBelow > 0 ? `<div class="brm-stone-more">▲ + ${hiddenBelow} heróis aleatórios abaixo ▲</div>` : '');

      const contChip = def.continues === 0
        ? `<span class="brm-tower-rule-chip is-danger">💀 0 Continues (Game Over)</span>`
        : `<span class="brm-tower-rule-chip">🔥 ${def.continues} Continue${def.continues > 1 ? 's' : ''}</span>`;

      const pagodaRoofSvg = buildPagodaRoofHtml(tid);
      const trophyLabel = tid === 'large' ? 'Troféu Ouro' : (tid === 'medium' ? 'Troféu Prata' : 'Troféu Bronze');
      const heroClearedThis = !!rec[tid]?.heroesCleared?.includes(selectedHeroId);

      return `
        <div class="brm-tower-card ${def.cssClass} ${selectedTowerId === tid ? 'selected' : ''}" data-tower-id="${tid}">
          ${pagodaRoofSvg}
          <div class="brm-pagoda-body">
            <div class="brm-tower-card-head">
              <div class="brm-tower-trophy-header is-${tid === 'large' ? 'gold' : (tid === 'medium' ? 'silver' : 'bronze')}">
                <span class="brm-tower-trophy-emblem">${buildTrophySvg(tid, 24)}</span>
                <span class="brm-tower-tier-badge">${def.tierLabel} · ${trophyLabel}${heroClearedThis ? ' ✓' : ''}</span>
              </div>
              <h3 class="brm-tower-card-name">${def.name}</h3>
              <div class="brm-tower-card-rules">
                <span class="brm-tower-rule-chip">⚔️ ${def.floors} Heróis</span>
                ${contChip}
              </div>
            </div>
            <div class="brm-stone-stack">${blocksHtml}</div>
            <button type="button" class="brm-tower-start-btn" data-start-tower="${tid}">
              🏯 ENCARAR ${def.tierLabel}
            </button>
          </div>
          <div class="brm-pagoda-base" aria-hidden="true"></div>
        </div>
      `;
    }).join('');

    screen.innerHTML = `
      ${buildSakuraLayerHtml(false)}
      <div class="brm-tower-topbar">
        <button type="button" class="brm-tower-btn-back" id="brm-tower-exit-menu">⬅ VOLTAR AO MENU</button>
        <div class="brm-tower-title-wrap">
          <div class="brm-tower-eyebrow">MODO OFFLINE · SURVIVAL ARCADE</div>
          <h1 class="brm-tower-title">ESCOLHA SEU DESTINO</h1>
          <p class="brm-tower-subtitle">Heróis e mapas sorteados aleatoriamente a cada luta · IA escala conforme você sobe a torre!</p>
        </div>
        <button type="button" class="brm-tower-btn-reroll" id="brm-tower-reroll-btn">🎲 RE-SORTEAR TORRES</button>
      </div>
      ${resumeHtml}
      <div class="brm-tower-setup">
        <div class="brm-tower-hero-panel">
          <div class="brm-tower-panel-head">
            <span>🦸 1. ESCOLHA SEU HERÓI</span>
            <span>${heroes.length} HERÓIS</span>
          </div>
          <div class="brm-tower-selected-hero">
            <div class="brm-tower-selected-avatar" style="background-image:${bgUrl(selHero?.iconImg)}"></div>
            <div class="brm-tower-selected-meta">
              <h3>${selHero?.name || ''}</h3>
              <div class="brm-tower-selected-stats">❤️ ${selHero?.hp || 0} PV · 👣 Mov ${selHero?.move || 2} · ${selHero?.range > 1 ? '🏹 À Distância' : '⚔️ Corpo a Corpo'}</div>
              <div class="brm-tower-selected-passive">${selHero?.passive || ''}</div>
              ${selTrophyStripHtml}
            </div>
          </div>
          <div class="brm-tower-hero-grid" style="--hero-cols:${heroGridCols};">${heroChipsHtml}</div>
          <div class="brm-tower-records-box">
            <div class="brm-tower-rec-pill"><span class="brm-rec-tier-label">${buildTrophySvg('small', 14)} Pequena</span><strong>${rec.small.bestFloor}/10 · ${rec.small.clears}×</strong></div>
            <div class="brm-tower-rec-pill"><span class="brm-rec-tier-label">${buildTrophySvg('medium', 14)} Média</span><strong>${rec.medium.bestFloor}/15 · ${rec.medium.clears}×</strong></div>
            <div class="brm-tower-rec-pill"><span class="brm-rec-tier-label">${buildTrophySvg('large', 14)} Grande</span><strong>${rec.large.bestFloor}/20 · ${rec.large.clears}×</strong></div>
          </div>
        </div>
        <div class="brm-tower-pillars">${pillarsHtml}</div>
      </div>
    `;

    screen.querySelector('#brm-tower-exit-menu')?.addEventListener('click', () => {
      if (typeof playSoundEffect === 'function') playSoundEffect('click.mp3', 420, 'sine', 0.1);
      if (typeof showScreen === 'function') showScreen('main-menu');
    });

    screen.querySelector('#brm-tower-reroll-btn')?.addEventListener('click', () => {
      if (typeof playSoundEffect === 'function') playSoundEffect('click.mp3', 520, 'triangle', 0.1);
      rerollAllPreviews();
      renderSetupView(screen);
    });

    screen.querySelector('#brm-tower-btn-resume')?.addEventListener('click', () => {
      activeRun = loadActiveRun();
      if (activeRun) showTowerScreenView('climb');
    });

    screen.querySelector('#brm-tower-btn-discard-run')?.addEventListener('click', () => {
      saveActiveRun(null);
      renderSetupView(screen);
    });

    screen.querySelectorAll('.brm-tower-hero-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const hid = btn.getAttribute('data-hero-id');
        if (!hid || hid === selectedHeroId) return;
        selectedHeroId = hid;
        if (typeof playSoundEffect === 'function') playSoundEffect('click.mp3', 520, 'sine', 0.09);
        rerollAllPreviews();
        renderSetupView(screen);
      });
    });

    screen.querySelectorAll('.brm-tower-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-start-tower]')) return;
        selectedTowerId = card.getAttribute('data-tower-id') || 'small';
        screen.querySelectorAll('.brm-tower-card').forEach(c => c.classList.toggle('selected', c === card));
      });
    });

    screen.querySelectorAll('[data-start-tower]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-start-tower') || 'small';
        startNewTower(tid, selectedHeroId);
      });
    });
  }

  function startNewTower(towerId, heroId) {
    const def = TOWER_DEFS[towerId] || TOWER_DEFS.small;
    const opponents = (previewSeeds[def.id] && previewSeeds[def.id].length === def.floors && !previewSeeds[def.id].includes(heroId))
      ? previewSeeds[def.id].slice()
      : generateOpponentsForHero(heroId, def.floors);

    const run = {
      towerId: def.id,
      heroId,
      opponents,
      floorIdx: 0,
      continuesLeft: def.continues,
      continuesUsed: 0,
      arenaBag: [],
      lastArenaId: null,
      currentArenaId: null,
      status: 'active', // 'active' | 'continue_prompt' | 'gameover' | 'champion'
      startedAt: Date.now()
    };
    drawRandomArena(run);
    saveActiveRun(run);
    if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_gong');
    showTowerScreenView('climb');
  }

  function renderClimbView(screen, outcomeBanner) {
    const run = activeRun;
    if (!run) { renderSetupView(screen); return; }
    const def = TOWER_DEFS[run.towerId];
    const hero = getHeroById(run.heroId);
    const total = def.floors;
    const isChampion = run.status === 'champion';
    const isGameOverRun = run.status === 'gameover';
    const isContinuePrompt = run.status === 'continue_prompt';
    const curFloor = Math.min(run.floorIdx, total - 1);
    const opp = getHeroById(run.opponents[curFloor]);
    const arena = (typeof ARENAS_DATA !== 'undefined' && ARENAS_DATA[run.currentArenaId]) ? ARENAS_DATA[run.currentArenaId] : ARENAS_DATA?.marmoreal;
    const diff = getDifficultyForFloor(curFloor, total);

    // Monta escada de cima (Chefe Final) para baixo (Andar 1)
    let ladderHtml = '';
    for (let i = total - 1; i >= 0; i--) {
      const fHero = getHeroById(run.opponents[i]);
      const cleared = i < run.floorIdx || isChampion;
      const current = !isChampion && i === curFloor;
      const isBoss = i === total - 1;
      const fDiff = getDifficultyForFloor(i, total);
      const statusBadge = cleared
        ? `<span class="brm-ladder-status done">✓ VENCIDO</span>`
        : current
          ? `<span class="brm-ladder-status next">${isGameOverRun ? '💀 CAIU AQUI' : '⚔️ ATUAL'}</span>`
          : `<span class="brm-ladder-status wait">${difficultyLabelPt(fDiff)}</span>`;

      ladderHtml += `
        <div class="brm-ladder-step ${cleared ? 'is-cleared' : ''} ${current ? 'is-current' : ''} ${isBoss ? 'is-boss' : ''}" data-floor="${i}">
          ${current ? `<div class="brm-ladder-player-medallion" style="background-image:${bgUrl(hero?.iconImg)}" title="${hero?.name}"></div>` : `<span style="width:38px;text-align:center;font-weight:900;color:#fde68a;">${isBoss ? '👑' : `#${i + 1}`}</span>`}
          <div class="brm-ladder-opp-avatar" style="background-image:${bgUrl(fHero?.iconImg)}"></div>
          <div class="brm-ladder-meta">
            <strong>${isBoss ? '👑 CHEFE · ' : `Andar ${i + 1} · `}${fHero?.name || ''}</strong>
            <span>❤️ ${fHero?.hp || 0} PV · ${fHero?.range > 1 ? 'À Distância' : 'Corpo a Corpo'} · ${difficultyLabelPt(fDiff)}</span>
          </div>
          ${statusBadge}
        </div>
      `;
    }

    const nextTowerId = run.towerId === 'small' ? 'medium' : (run.towerId === 'medium' ? 'large' : null);
    const nextDef = nextTowerId ? TOWER_DEFS[nextTowerId] : null;
    const usedCont = run.continuesUsed || 0;
    const continuesSummary = def.continues === 0
      ? ' sem nenhuma derrota (0 Continues!)'
      : (usedCont === 0 ? ' de forma invicta (sem usar nenhum Continue!)' : ` usando ${usedCont} Continue${usedCont > 1 ? 's' : ''}`);

    let championHeadline = `🎉 PARABÉNS! VOCÊ CONCLUIU A ${def.name.toUpperCase()}!`;
    let championTopTitle = '🏆 PARABÉNS, CAMPEÃO!';
    let championNextBox = '';
    if (run.towerId === 'small') {
      championTopTitle = '🏆 PARABÉNS, GUERREIRO CAMPEÃO!';
      championNextBox = `
        <div class="brm-tower-next-callout is-next-medium">
          <div class="brm-tower-next-callout-title">🔥 VOCÊ JÁ ESTÁ PRONTO PARA A PRÓXIMA TORRE!</div>
          <p>Você dominou a Torre Pequena com maestria. Hora de subir o nível e encarar a <strong>${nextDef.name}</strong> (<strong>${nextDef.floors} Heróis</strong> · apenas <strong>1 Continue</strong>)!</p>
        </div>
      `;
    } else if (run.towerId === 'medium') {
      championTopTitle = '🏆 PARABÉNS, MESTRE DA TORRE!';
      championNextBox = `
        <div class="brm-tower-next-callout is-next-large">
          <div class="brm-tower-next-callout-title">🔥 VOCÊ JÁ ESTÁ PRONTO PARA A TORRE FINAL!</div>
          <p>Você superou 15 batalhas intensas! O desafio supremo aguarda na <strong>${nextDef.name}</strong> (<strong>${nextDef.floors} Heróis únicos</strong> · <strong>0 Continues</strong>)!</p>
        </div>
      `;
    } else {
      championTopTitle = '👑 PARABÉNS, LENDA IMORTAL!';
      championHeadline = '👑 PARABÉNS! VOCÊ CONQUISTOU A TORRE IMORTAL!';
      championNextBox = `
        <div class="brm-tower-next-callout is-immortal-done">
          <div class="brm-tower-next-callout-title">✨ MESTRE ABSOLUTO DA TORRE DO DESTINO!</div>
          <p>Feito lendário! <strong>${hero?.name || 'Seu herói'}</strong> agora ostenta a coroa 🏆 permanente. Desafie-se a conquistar a Torre Imortal com outros heróis!</p>
        </div>
      `;
    }

    let bannerHtml = '';
    if (isChampion) {
      bannerHtml = `
        <div class="brm-tower-outcome-banner is-champion">
          <div class="brm-tower-champ-title">${championHeadline}</div>
          <div class="brm-tower-champ-sub">Você derrotou todos os <strong>${total} heróis</strong> com <strong>${hero?.name || ''}</strong>${continuesSummary}!</div>
        </div>
      `;
    } else if (isGameOverRun) {
      bannerHtml = `<div class="brm-tower-outcome-banner is-gameover">💀 GAME OVER NO ANDAR ${curFloor + 1}/${total}!<br>${opp?.name} encerrou sua escalada (${run.floorIdx} vitória${run.floorIdx === 1 ? '' : 's'}).</div>`;
    } else if (isContinuePrompt) {
      bannerHtml = `<div class="brm-tower-outcome-banner is-continue">⏳ VOCÊ CAIU NO ANDAR ${curFloor + 1}/${total}!<br>Você ainda tem <strong>${run.continuesLeft} Continue${run.continuesLeft > 1 ? 's' : ''}</strong> para tentar revanche!</div>`;
    } else if (outcomeBanner) {
      bannerHtml = `<div class="brm-tower-outcome-banner is-win">${outcomeBanner}</div>`;
    }

    let actionsHtml = '';
    if (isChampion) {
      actionsHtml = `
        ${nextDef ? `<button type="button" class="brm-tower-start-btn brm-tower-next-tier-btn" id="brm-tower-btn-next-tier">⚔️ ENCARAR PRÓXIMA TORRE — ${nextDef.tierLabel} (${nextDef.floors} HERÓIS)</button>` : `<button type="button" class="brm-tower-start-btn" id="brm-tower-btn-choose-other-primary">🏰 CONQUISTAR COM OUTRO HERÓI</button>`}
        <button type="button" class="brm-tower-btn-secondary" id="brm-tower-btn-new-same">🔄 JOGAR ${def.tierLabel} NOVAMENTE</button>
        <button type="button" class="brm-tower-btn-secondary" id="brm-tower-btn-choose-other">🏰 ESCOLHER OUTRA TORRE / HERÓI</button>
      `;
    } else if (isGameOverRun) {
      actionsHtml = `
        <button type="button" class="brm-tower-start-btn" id="brm-tower-btn-new-same">🔄 RECOMEÇAR ${def.tierLabel}</button>
        <button type="button" class="brm-tower-btn-secondary" id="brm-tower-btn-choose-other">🏰 ESCOLHER OUTRA TORRE</button>
      `;
    } else if (isContinuePrompt) {
      actionsHtml = `
        <button type="button" class="brm-tower-start-btn" id="brm-tower-btn-use-continue">🔥 USAR CONTINUE (${run.continuesLeft} RESTANTE${run.continuesLeft > 1 ? 'S' : ''}) — REVANCHE!</button>
        <button type="button" class="brm-tower-btn-secondary" id="brm-tower-btn-give-up">💀 DESISTIR (GAME OVER)</button>
      `;
    } else {
      actionsHtml = `
        <button type="button" class="brm-tower-start-btn" id="brm-tower-btn-fight">⚔️ LUTAR — ANDAR ${curFloor + 1}/${total}</button>
        <button type="button" class="brm-tower-btn-secondary" id="brm-tower-btn-pause-menu">💾 PAUSAR TORRE E VOLTAR AO MENU</button>
      `;
    }

    const isBossFloor = !isChampion && !isGameOverRun && curFloor === total - 1;
    const champTrophyTierClass = run.towerId === 'large' ? 'is-gold' : (run.towerId === 'medium' ? 'is-silver' : 'is-bronze');
    const champTrophyLabel = run.towerId === 'large' ? 'Troféu Ouro' : (run.towerId === 'medium' ? 'Troféu Prata' : 'Troféu Bronze');
    const rightCardBodyHtml = isChampion ? `
      <div class="brm-tower-champ-showcase">
        <div class="brm-tower-champ-avatar-wrap">
          <div class="brm-tower-champ-avatar" style="background-image:${bgUrl(hero?.iconImg)}"></div>
          <span class="brm-tower-champ-crown-badge ${champTrophyTierClass}" title="${champTrophyLabel}">${buildTrophySvg(run.towerId, 24)}</span>
        </div>
        <div class="brm-tower-champ-hero-name">${hero?.name || ''}</div>
        <div class="brm-tower-info-pills" style="margin-bottom:8px;">
          <span class="brm-tower-pill brm-pill-trophy-${champTrophyTierClass}">${buildTrophySvg(run.towerId, 15)} ${champTrophyLabel} Desbloqueado!</span>
          <span class="brm-tower-pill">${usedCont === 0 ? '⭐ Invicto!' : `🔥 ${usedCont} Continue${usedCont > 1 ? 's' : ''}`}</span>
        </div>
      </div>
      ${championNextBox}
    ` : `
      <div class="brm-tower-vs-row">
        <div class="brm-tower-vs-fighter">
          <div class="brm-tower-vs-avatar" style="background-image:${bgUrl(hero?.iconImg)}"></div>
          <strong>${hero?.name || ''}</strong>
        </div>
        <div class="brm-tower-vs-badge">VS</div>
        <div class="brm-tower-vs-fighter is-enemy">
          <div class="brm-tower-vs-avatar" style="background-image:${bgUrl(opp?.iconImg)}"></div>
          <strong>${opp?.name || ''}</strong>
        </div>
      </div>
      <div class="brm-tower-info-pills">
        <span class="brm-tower-pill diff-${diff}">🤖 ${difficultyLabelPt(diff)}</span>
        <span class="brm-tower-pill">🏆 Vitórias: ${run.floorIdx}/${total}</span>
      </div>
      <div class="brm-tower-arena-preview">
        <div class="brm-tower-arena-thumb" style="background-image:${bgUrl(arena?.bgImage || arena?.image)}"></div>
        <div style="font-size:0.76rem;color:#fde68a;font-weight:800;">🎲 ARENA SORTEADA: ${arena?.name || 'Marmoreal'}</div>
      </div>
    `;

    screen.innerHTML = `
      ${buildSakuraLayerHtml(isChampion)}
      <div class="brm-tower-topbar">
        <button type="button" class="brm-tower-btn-back" id="brm-tower-back-select">⬅ TORRES</button>
        <div class="brm-tower-title-wrap">
          <div class="brm-tower-eyebrow">${def.tierLabel} · ${def.name.toUpperCase()}</div>
          <h1 class="brm-tower-title">${isChampion ? championTopTitle : (isGameOverRun ? 'GAME OVER' : `ANDAR ${curFloor + 1} DE ${total}`)}</h1>
        </div>
        <div class="brm-tower-pill">${def.continues === 0 ? '💀 0 Continues' : `🔥 Continues: ${run.continuesLeft}/${def.continues}`}</div>
      </div>

      <div class="brm-tower-climb-wrap">
        <div class="brm-tower-climb-pagoda ${def.cssClass}">
          ${buildPagodaRoofHtml(run.towerId + '_climb')}
          <div class="brm-tower-ladder-box" id="brm-tower-ladder-scroll">${ladderHtml}</div>
          <div class="brm-pagoda-base" aria-hidden="true"></div>
        </div>
        <div class="brm-tower-matchup-card ${isBossFloor ? 'is-boss-matchup' : ''} ${isChampion ? 'is-champion-card' : ''}">
          ${bannerHtml}
          ${rightCardBodyHtml}
          <div class="brm-tower-action-stack">${actionsHtml}</div>
        </div>
      </div>
    `;

    // Centraliza o andar atual na barra de rolagem da torre
    setTimeout(() => {
      const curEl = screen.querySelector('.brm-ladder-step.is-current');
      if (curEl && typeof curEl.scrollIntoView === 'function') {
        curEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }, 60);

    screen.querySelector('#brm-tower-back-select')?.addEventListener('click', () => {
      if (isGameOverRun || isChampion) saveActiveRun(null);
      rerollAllPreviews();
      renderSetupView(screen);
    });

    screen.querySelector('#brm-tower-btn-pause-menu')?.addEventListener('click', () => {
      if (typeof showScreen === 'function') showScreen('main-menu');
    });

    screen.querySelector('#brm-tower-btn-fight')?.addEventListener('click', () => {
      launchCurrentFloorBattle();
    });

    screen.querySelector('#brm-tower-btn-use-continue')?.addEventListener('click', () => {
      if (!activeRun || activeRun.continuesLeft <= 0) return;
      activeRun.continuesLeft--;
      activeRun.continuesUsed = (activeRun.continuesUsed || 0) + 1;
      activeRun.status = 'active';
      // Sorteia uma nova arena aleatória para a revanche também!
      drawRandomArena(activeRun);
      saveActiveRun(activeRun);
      if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_gong');
      launchCurrentFloorBattle();
    });

    screen.querySelector('#brm-tower-btn-give-up')?.addEventListener('click', () => {
      if (!activeRun) return;
      activeRun.status = 'gameover';
      if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_gameover');
      saveActiveRun(null);
      activeRun = { ...run, status: 'gameover' };
      renderClimbView(screen);
    });

    screen.querySelector('#brm-tower-btn-next-tier')?.addEventListener('click', () => {
      if (!nextTowerId) return;
      selectedHeroId = run.heroId;
      selectedTowerId = nextTowerId;
      rerollAllPreviews();
      startNewTower(nextTowerId, run.heroId);
    });

    screen.querySelector('#brm-tower-btn-choose-other-primary')?.addEventListener('click', () => {
      saveActiveRun(null);
      rerollAllPreviews();
      renderSetupView(screen);
    });

    screen.querySelector('#brm-tower-btn-new-same')?.addEventListener('click', () => {
      selectedHeroId = run.heroId;
      selectedTowerId = run.towerId;
      rerollAllPreviews();
      startNewTower(run.towerId, run.heroId);
    });

    screen.querySelector('#brm-tower-btn-choose-other')?.addEventListener('click', () => {
      saveActiveRun(null);
      rerollAllPreviews();
      renderSetupView(screen);
    });
  }

  function launchCurrentFloorBattle() {
    if (!activeRun) return;
    const def = TOWER_DEFS[activeRun.towerId];
    const oppId = activeRun.opponents[activeRun.floorIdx];
    const diff = getDifficultyForFloor(activeRun.floorIdx, def.floors);
    if (!activeRun.currentArenaId) drawRandomArena(activeRun);

    // Salva dificuldade normal do jogador para restaurar depois
    if (savedNormalDifficulty === null && globalScope.BRMatchedOptions?.getDifficulty) {
      savedNormalDifficulty = globalScope.BRMatchedOptions.getDifficulty();
    }
    if (globalScope.BRMatchedOptions?.setDifficulty) {
      globalScope.BRMatchedOptions.setDifficulty(diff);
    }

    inTowerMatch = true;
    currentGameMode = 'solo';
    p1HeroIdx = getHeroIndexById(activeRun.heroId);
    p2HeroIdx = getHeroIndexById(oppId);
    selectedBattleArena = activeRun.currentArenaId;
    p1Confirmed = true;
    p2Confirmed = true;

    const towerScreen = document.getElementById('tower-screen');
    if (towerScreen) {
      towerScreen.classList.remove('active');
      towerScreen.style.display = 'none';
    }
    updateArenaHud();
    if (typeof launchBattle === 'function') launchBattle();
    else if (typeof startBattle === 'function') startBattle();
  }

  function onMatchEnded(isVictory) {
    if (!inTowerMatch || !activeRun) return false;
    inTowerMatch = false;
    restoreNormalDifficulty();
    updateArenaHud();

    const def = TOWER_DEFS[activeRun.towerId];
    const rec = loadRecords();
    const bucket = rec[activeRun.towerId] || { bestFloor: 0, clears: 0, heroesCleared: [] };

    if (isVictory) {
      const defeatedName = getHeroById(activeRun.opponents[activeRun.floorIdx])?.name || 'Adversário';
      activeRun.floorIdx++;
      if (activeRun.floorIdx > bucket.bestFloor) bucket.bestFloor = activeRun.floorIdx;

      if (activeRun.floorIdx >= def.floors) {
        activeRun.status = 'champion';
        bucket.clears = (bucket.clears || 0) + 1;
        if (!bucket.heroesCleared.includes(activeRun.heroId)) bucket.heroesCleared.push(activeRun.heroId);
        rec[activeRun.towerId] = bucket;
        saveRecords(rec);
        const finalRunSnapshot = { ...activeRun };
        saveActiveRun(null);
        activeRun = finalRunSnapshot;
        if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_champion');
        showTowerScreenView('climb');
        return true;
      }

      // Avança pro próximo andar e sorteia um NOVO mapa aleatório!
      drawRandomArena(activeRun);
      activeRun.status = 'active';
      rec[activeRun.towerId] = bucket;
      saveRecords(rec);
      saveActiveRun(activeRun);
      if (activeRun.floorIdx === def.floors - 1) {
        if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_boss');
        showTowerScreenView('climb', `👑 CHEFE FINAL DESBLOQUEADO! Derrote ${getHeroById(activeRun.opponents[activeRun.floorIdx])?.name || 'o Chefe'} para conquistar a ${def.name}!`);
      } else {
        if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_gong');
        showTowerScreenView('climb', `🏆 VITÓRIA SOBRE ${defeatedName.toUpperCase()}! Você subiu para o Andar ${activeRun.floorIdx + 1}/${def.floors}!`);
      }
      return true;
    }

    // Derrota ou Empate
    if (activeRun.floorIdx > bucket.bestFloor) {
      bucket.bestFloor = activeRun.floorIdx;
      rec[activeRun.towerId] = bucket;
      saveRecords(rec);
    }

    if (activeRun.continuesLeft > 0) {
      activeRun.status = 'continue_prompt';
      saveActiveRun(activeRun);
      if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_gameover');
      showTowerScreenView('climb');
      return true;
    }

    // Sem Continues (Torre Grande ou zerou continues) -> GAME OVER!
    const failedRunSnapshot = { ...activeRun, status: 'gameover' };
    saveActiveRun(null);
    activeRun = failedRunSnapshot;
    if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tower_gameover');
    showTowerScreenView('climb');
    return true;
  }

  function handleExitDuringMatch() {
    if (!inTowerMatch || !activeRun) return false;
    return onMatchEnded(false);
  }

  function open() {
    inTowerMatch = false;
    restoreNormalDifficulty();
    activeRun = loadActiveRun();
    rerollAllPreviews();
    if (typeof playSoundEffect === 'function') playSoundEffect('click.mp3', 480, 'triangle', 0.12);
    showTowerScreenView('setup');
  }

  let _resizeTimer = null;
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('resize', () => {
      const scr = document.getElementById('tower-screen');
      if (!scr || !scr.classList.contains('active')) return;
      if (!scr.querySelector('.brm-tower-setup')) return;
      clearTimeout(_resizeTimer);
      _resizeTimer = setTimeout(() => {
        const s2 = document.getElementById('tower-screen');
        if (s2 && s2.classList.contains('active') && s2.querySelector('.brm-tower-setup')) {
          renderSetupView(s2);
        }
      }, 160);
    });
  }

  globalScope.BRMatchedTower = {
    TOWER_DEFS,
    open,
    startNewTower,
    launchCurrentFloorBattle,
    onMatchEnded,
    handleExitDuringMatch,
    isMatchActive: () => inTowerMatch,
    getActiveRun: () => activeRun,
    getRecords: loadRecords,
    getDifficultyForFloor,
    generateOpponentsForHero
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

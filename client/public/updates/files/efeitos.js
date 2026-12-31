/* BRMATCHED V22 — efeitos de apresentação e ajuda. Nenhuma regra é alterada. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);

let previousMatch = null;
let discardCounts = null;
let priorFocus = null;
let lastTurnKey = '';
let lastChoiceKey = '';
let lastChoiceAt = 0;
function effectPulseElement(el, className, duration = 980) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  window.setTimeout(() => el.classList.remove(className), duration);
}
function toast(text, cls = 'brm-toast-turn', duration = 1500) {
  if (!allowed() || !text) return;
  const bubble = document.createElement('div');
  bubble.className = `brm-feedback-toast ${cls}`;
  bubble.textContent = String(text).replace(/\s+/g,' ').trim();
  document.body.appendChild(bubble);
  window.setTimeout(() => bubble.remove(), duration + 140);
}
function showValueTag(nodeId, before, after) {
  if (!allowed() || !Number.isInteger(nodeId) || before === after) return;
  const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
  const bounds = rect(cell);
  if (!bounds) return;
  const tag = document.createElement('span');
  tag.className = `brm-feedback-value ${(after||0) >= (before||0) ? 'up' : 'down'}`;
  tag.textContent = `${before}→${after}`;
  tag.style.left = `${bounds.left + bounds.width / 2}px`;
  tag.style.top = `${bounds.top + bounds.height / 2}px`;
  document.body.appendChild(tag);
  window.setTimeout(() => tag.remove(), 1050);
}

  function allowed() {
    return !!$('arena-screen')?.classList.contains('active') &&
      !document.body.classList.contains('graphics-no-motion') &&
      !document.body.classList.contains('graphics-low') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function rect(el) {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return r.width && r.height ? r : null;
  }
  function fly(fromId, toId, backPath, kind) {
    if (!allowed()) return;
    const from = rect($(fromId));
    const to = rect($(toId));
    if (!from || !to || document.hidden || typeof Element.prototype.animate !== 'function') return;
    const token = document.createElement('div');
    token.className = 'brm-flying-card ' + kind;
    // Apenas o verso conhecido do baralho — nunca revelar cartas da IA.
    if (typeof backPath === 'string' && backPath) token.style.backgroundImage = `url(${JSON.stringify(backPath)})`;
    document.body.appendChild(token);
    const sx = from.left + from.width / 2 - 28;
    const sy = from.top + from.height / 2 - 39;
    const ex = to.left + to.width / 2 - 28;
    const ey = to.top + to.height / 2 - 39;
    token.style.left = sx + 'px';
    token.style.top = sy + 'px';
    const anim = token.animate([
      { transform: 'translate(0,0) scale(.86) rotate(-8deg)', opacity: .8 },
      { transform: `translate(${(ex-sx)*.52}px,${(ey-sy)*.52-42}px) scale(1.05) rotate(4deg)`, opacity: 1, offset:.55 },
      { transform: `translate(${ex-sx}px,${ey-sy}px) scale(.7) rotate(0deg)`, opacity: 0 }
    ], { duration: 440, easing:'ease-in-out' });
    anim.addEventListener('finish', () => token.remove(), {once:true});
    anim.addEventListener('cancel', () => token.remove(), {once:true});
  }
  // Pilhas de cada jogador são fixas desde V90 (não seguem o turno ativo).
  // As animações da mão só ocorrem quando a mão está realmente visível
  // para o jogador que é dono da carta; isso protege o modo local e a IA.
  function playerSlot(fighter, p1, p2) {
    if (fighter === p1) return 1;
    if (fighter === p2) return 2;
    return 0;
  }
  function handVisibleFor(fighter, p1, p2) {
    const slot = playerSlot(fighter, p1, p2);
    if (!slot) return false;
    if (typeof currentGameMode !== 'undefined' && currentGameMode === 'solo') return slot === 1;
    if (typeof currentGameMode !== 'undefined' && currentGameMode === 'multi') {
      if (typeof localHandPendingPlayer !== 'undefined' && localHandPendingPlayer) return false;
      return typeof localHandViewer === 'function' && localHandViewer() === slot;
    }
    // Nunca presumir que a mão está visível em modos não identificados.
    return false;
  }
  function draw(fighter) {
    if (!fighter || !allowed()) return;
    const p1 = typeof fighter1 !== 'undefined' ? fighter1 : null;
    const p2 = typeof fighter2 !== 'undefined' ? fighter2 : null;
    const slot = playerSlot(fighter, p1, p2);
    if (!slot || !handVisibleFor(fighter, p1, p2)) return;
    fly(`visual-draw-pile-p${slot}`, 'cards-hand-rack', fighter.cardBack, 'brm-card-draw');
  }
  function syncDiscard(p1,p2,displayed) {
    if (!p1 || !p2) return;
    if (!previousMatch || previousMatch[0] !== p1 || previousMatch[1] !== p2) {
      previousMatch = [p1,p2];
      discardCounts = [p1.discard.length,p2.discard.length];
      return;
    }
    const next = [p1.discard.length,p2.discard.length];
    if (discardCounts) {
      for (const [index, fighter] of [p1,p2].entries()) {
        if (next[index] <= discardCounts[index]) continue;
        // O descarte do oponente é atualizado na pilha real, mas não
        // fingimos que sua carta veio do leque visível de outro jogador.
        if (displayed !== fighter || !handVisibleFor(fighter,p1,p2)) continue;
        fly('cards-hand-rack', `visual-discard-slot-p${index + 1}`,
          fighter.cardBack, 'brm-card-discard');
      }
    }
    discardCounts = next;
  }
  // Apenas um fantasma gráfico: as posições e as regras seguem no engine.js.
  // Não move ou modifica os elementos reais do tabuleiro.
  function moveUnit(unit, fromId, toId, kind = 'walk') {
    if (!allowed() || document.hidden || !unit || fromId === toId ||
        !Number.isInteger(fromId) || !Number.isInteger(toId) ||
        typeof Element.prototype.animate !== 'function') return;
    const origin = rect(document.querySelector(`#board-nodes-container .board-cell[data-id="${fromId}"]`));
    const dest = rect(document.querySelector(`#board-nodes-container .board-cell[data-id="${toId}"]`));
    if (!origin || !dest) return;
    const size = Math.min(origin.width, origin.height, 72) * .80;
    const ox = origin.left + origin.width / 2;
    const oy = origin.top + origin.height / 2;
    const tx = dest.left + dest.width / 2;
    const ty = dest.top + dest.height / 2;
    const isTeleport = kind === 'teleport';
    const ghost = document.createElement('div');
    ghost.className = `brm-move-ghost ${isTeleport ? 'brm-teleport-ghost' : ''}`;
    ghost.style.width = `${size}px`;
    ghost.style.height = `${size}px`;
    ghost.style.left = `${ox - size / 2}px`;
    ghost.style.top = `${oy - size / 2}px`;
    if (unit.iconImg) ghost.style.backgroundImage = `url(${JSON.stringify(unit.iconImg)})`;
    else ghost.textContent = unit.iconFallback || '●';
    document.body.appendChild(ghost);
    const dx = tx - ox, dy = ty - oy;
    // A animação deve seguir o caminho real do tabuleiro, não cruzar um
    // inimigo em linha reta quando o personagem está contornando-o.
    let route = null;
    if (!isTeleport && typeof getLegalMovementRoutes === 'function' &&
        typeof getFighterAt === 'function' && typeof BOARD_NODES !== 'undefined') {
      const originPiece = getFighterAt(fromId);
      if (originPiece && originPiece.obj === unit) {
        const routes = getLegalMovementRoutes(unit, BOARD_NODES.length, originPiece.player);
        route = routes.get(toId) || null;
      }
    }
    let walkFrames = [
      { transform:'translate(0,0) scale(.97)', opacity:.72 },
      { transform:`translate(${dx*.50}px,${dy*.50 - 12}px) scale(1.05)`, opacity:.80, offset:.5 },
      { transform:`translate(${dx}px,${dy}px) scale(.97)`, opacity:0 }
    ];
    if (route && route.length > 2) {
      const centers = route.map(id => {
        const bounds = rect(document.querySelector(`#board-nodes-container .board-cell[data-id="${id}"]`));
        return bounds ? [bounds.left+bounds.width/2-ox, bounds.top+bounds.height/2-oy] : null;
      });
      if (centers.every(Boolean)) walkFrames = centers.map(([x,y],i) => ({
        transform:`translate(${x}px,${y}px) scale(.97)`,
        opacity:i===centers.length-1?0:.85,
        offset:i/(centers.length-1)
      }));
    }
    const animation = ghost.animate(isTeleport ? [
      { transform:'translate(0,0) scale(.95)', opacity:.65 },
      { transform:'translate(0,0) scale(.4)', opacity:0, offset:.42 },
      { transform:`translate(${dx}px,${dy}px) scale(.4)`, opacity:0, offset:.55 },
      { transform:`translate(${dx}px,${dy}px) scale(1.1)`, opacity:.82 }
    ] : walkFrames, { duration: isTeleport ? 480 : Math.min(850, 310 + (route?.length || 2)*80), easing:'ease-out' });
    const cleanup = () => ghost.remove();
    animation.addEventListener('finish',cleanup,{once:true});
    animation.addEventListener('cancel',cleanup,{once:true});
    // Salvaguarda para abas suspensas e animações interrompidas pelo navegador.
    window.setTimeout(cleanup, 1400);
    // O destaque de destino é decorativo e não captura cliques.
    const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${toId}"]`);
    if (cell) {
      cell.classList.remove('brm-move-arrival');
      void cell.offsetWidth;
      cell.classList.add('brm-move-arrival');
      window.setTimeout(()=>cell.classList.remove('brm-move-arrival'), 540);
    }
  }
  // Efeitos presos à posição de cada casa, sem modificar peões ou coordenadas.
  // Os valores de dano já foram calculados pelo engine.js.
  const battleFxTimers = new WeakMap();
  function pulse(nodeId, kind, tag = '') {
    if (!allowed() || nodeId == null || nodeId < 0) return;
    const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
    if (!cell) return;
    const oldTimer = battleFxTimers.get(cell);
    if (oldTimer) window.clearTimeout(oldTimer);
    cell.classList.remove('brm-hit','brm-block','brm-power','brm-attack-ready');
    void cell.offsetWidth;
    const cl = kind === 'hit' ? 'brm-hit' :
      kind === 'power' ? 'brm-power' :
      kind === 'windup' ? 'brm-attack-ready' : 'brm-block';
    cell.classList.add(cl);
    const timeout = window.setTimeout(() => cell.classList.remove(cl), 780);
    battleFxTimers.set(cell, timeout);
    if (tag) showBattleTag(cell, tag, kind);
  }
  function showBattleTag(cell, tag, kind) {
    const bounds = rect(cell);
    if (!bounds) return;
    const marker = document.createElement('span');
    marker.className = `brm-combat-tag brm-combat-tag-${kind}`;
    marker.textContent = tag;
    marker.setAttribute('aria-hidden', 'true');
    marker.style.left = `${bounds.left + bounds.width / 2}px`;
    marker.style.top = `${bounds.top + bounds.height / 2}px`;
    document.body.appendChild(marker);
    const cleanup = () => marker.remove();
    if (!marker.animate) { window.setTimeout(cleanup, 720); return; }
    const animation = marker.animate([
      { opacity: 0, transform: 'translate(-50%,-50%) scale(.65)' },
      { opacity: 1, transform: 'translate(-50%,-90%) scale(1.2)', offset: .25 },
      { opacity: 0, transform: 'translate(-50%,-160%) scale(1)' }
    ], { duration: 700, easing: 'ease-out' });
    animation.addEventListener('finish', cleanup, { once: true });
    animation.addEventListener('cancel', cleanup, { once: true });
  }
  // V96.4 + Beta 3.0 + Beta 4.0 + Beta 5.0: golpes e defesas exclusivos de TODOS os 16 heróis e seus ajudantes.
  // O resultado já foi decidido em engine.js; nenhum efeito altera HP, cartas ou posições.
  const HERO_STRIKES = Object.freeze({
    arthur:          { label:'⚔',  defLabel:'🛡',  css:'arthur',          proj:'gold',    slash:false, name:'Golpe de Excalibur' },
    alice:           { label:'✦',  defLabel:'◈',  css:'alice',           proj:'magic',   slash:false, name:'Golpe de Alice' },
    medusa:          { label:'◉',  defLabel:'🐍', css:'medusa',          proj:'arrow',   slash:false, name:'Olhar da Medusa' },
    sinbad:          { label:'≈',  defLabel:'⚓', css:'sinbad',          proj:'wave',    slash:false, name:'Golpe de Sinbad' },
    robinhood:       { label:'🏹', defLabel:'🍃', css:'robinhood',       proj:'arrow',   slash:false, name:'Flecha de Robin Hood' },
    bigfoot:         { label:'🐾', defLabel:'🪨', css:'bigfoot',         proj:'wild',    slash:true,  name:'Fúria do Pé Grande' },
    sherlock:        { label:'🔎', defLabel:'◎',  css:'sherlock',        proj:'deduce',  slash:false, name:'Golpe Dedutivo de Holmes' },
    dracula:         { label:'🦇', defLabel:'🩸', css:'dracula',         proj:'crimson', slash:true,  name:'Investida Carmesim de Drácula' },
    invisible:       { label:'🌫️', defLabel:'💨', css:'invisible',       proj:'mist',    slash:false, name:'Ataque Espectral do Homem Invisível' },
    jekyll:          { label:'⚗️', defLabel:'🧪', css:'jekyll',          proj:'flask',   slash:false, name:'Alquimia de Jekyll' },
    hyde:            { label:'☣',  defLabel:'☣',  css:'hyde',            proj:'hyde',    slash:true,  name:'Fúria Brutal de Sr. Hyde' },
    beowulf:         { label:'🪓', defLabel:'🛡️', css:'beowulf',         proj:'fire',    slash:true,  name:'Machado Flamejante de Beowulf' },
    littlered:       { label:'🗡️', defLabel:'🧺', css:'littlered',       proj:'crimson', slash:true,  name:'Golpe Rubro da Chapeuzinho' },
    aquiles:         { label:'⚔️', defLabel:'🛡️', css:'aquiles',         proj:'spear',   slash:true,  name:'Lança Solar de Aquiles' },
    maria_sangrenta: { label:'🪞', defLabel:'🪞', css:'maria_sangrenta', proj:'shard',   slash:true,  name:'Estilhaços de Bloody Mary' },
    sun_wukong:      { label:'🐒', defLabel:'☁️', css:'sun_wukong',      proj:'staff',   slash:false, name:'Bastão Ruyi de Sun Wukong' },
    yennenga:        { label:'🏹', defLabel:'🛡️', css:'yennenga',        proj:'spear',   slash:false, name:'Lança Real de Yennenga' },
    houdini:         { label:'🎩', defLabel:'🃏', css:'houdini',         proj:'cards',   slash:false, name:'Ilusão de Houdini' },
    genio:           { label:'🧞', defLabel:'✨', css:'genio',           proj:'genie',   slash:false, name:'Poder Cósmico d\'O Gênio' },
    nikola_tesla:    { label:'⚡', defLabel:'⚡', css:'nikola_tesla',    proj:'tesla',   slash:false, name:'Descarga Elétrica de Nikola Tesla' },
    jill_trent:      { label:'🔬', defLabel:'🛡️', css:'jill_trent',      proj:'laser',   slash:false, name:'Tecnologia de Combate da Dra. Jill Trent' },
    annie_christmas: { label:'⚓', defLabel:'💎', css:'annie_christmas', proj:'pearl',   slash:true,  name:'Golpe Poderoso de Annie Christmas' },
    fantomas:        { label:'💀', defLabel:'🦇', css:'fantomas',        proj:'goldray', slash:true,  name:'Poder Dourado de Fantomas' },
    oda_nobunaga:    { label:'⚔️', defLabel:'🛡️', css:'oda_nobunaga',    proj:'flame',   slash:true,  name:'Katana Imperial de Oda Nobunaga' },
    tomoe_gozen:     { label:'🏹', defLabel:'🌸', css:'tomoe_gozen',     proj:'sakura',  slash:true,  name:'Flecha e Naginata de Tomoe Gozen' },
    t_rex:           { label:'🦖', defLabel:'🦴', css:'t_rex',           proj:'flame',   slash:true,  name:'Mordida Colossal da T-Rex' },
    raptors:         { label:'🦎', defLabel:'🌿', css:'raptors',         proj:'wild',    slash:true,  name:'Garras da Matilha de Raptors' },
    chefe_neandertal:{ label:'🦴', defLabel:'🛡️', css:'chefe_neandertal',proj:'arrow',   slash:false, name:'Flecha Primitiva do Chefe Neandertal' },
    mulher_lagarto:  { label:'🦎', defLabel:'🌿', css:'mulher_lagarto',  proj:'emerald', slash:true,  name:'Golpe Reptiliano da Mulher-Lagarto' }
  });
  function resolveHeroTheme(owner, piece) {
    const id = owner?.id || '';
    if (id === 'jekyll' && owner?.form === 'HYDE') return 'hyde';
    return HERO_STRIKES[id] ? id : '';
  }
  function resolveProjectileKind(state, atkTheme) {
    const unitName = String(state?.tempAttacker?.obj?.name || '').toLowerCase();
    if (unitName.includes('watson')) return 'bullet';
    if (unitName.includes('merlin')) return 'magic';
    if (unitName.includes('caçador') || unitName.includes('cacador')) return 'arrow';
    if (unitName.includes('arqueir')) return 'arrow';
    if (unitName.includes('pátroclo') || unitName.includes('patroclo')) return 'spear';
    if (unitName.includes('clone')) return 'staff';
    if (unitName.includes('wiglaf')) return 'gold';
    if (unitName.includes('bess')) return 'cards';
    if (unitName.includes('daisy')) return 'laser';
    if (unitName.includes('charlie')) return 'bullet';
    return HERO_STRIKES[atkTheme]?.proj || 'gold';
  }
  function spawnClawSlash(pt, theme) {
    const slash = document.createElement('div');
    slash.className = `brm3-claw-slash brm3-claw-${theme}`;
    slash.setAttribute('aria-hidden', 'true');
    slash.style.left = `${pt.x}px`;
    slash.style.top = `${pt.y}px`;
    slash.innerHTML = '<span></span><span></span><span></span>';
    document.body.appendChild(slash);
    const done = () => slash.remove();
    slash.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 780);
  }
  function spawnDefenseShield(pt, defTheme) {
    const spec = HERO_STRIKES[defTheme] || HERO_STRIKES.arthur;
    const shield = document.createElement('div');
    shield.className = `brm3-defense-shield brm3-def-${spec.css}`;
    shield.setAttribute('aria-hidden', 'true');
    shield.style.left = `${pt.x}px`;
    shield.style.top = `${pt.y}px`;
    const icon = document.createElement('span');
    icon.className = 'brm3-def-glyph';
    icon.textContent = spec.defLabel || '🛡';
    shield.appendChild(icon);
    document.body.appendChild(shield);
    const done = () => shield.remove();
    shield.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 920);
  }
  function combatTrajectory(state, isHit) {
    if (!allowed() || document.hidden || !state) return false;
    const from = cellCenter(state.tempAttacker?.obj?.pos);
    const to = cellCenter(state.tempTarget?.obj?.pos);
    if (!from || !to) return false;
    const atkTheme = resolveHeroTheme(state.owner, state.tempAttacker);
    if (!atkTheme) return false;
    const kind = resolveProjectileKind(state, atkTheme);
    const dx = to.x - from.x, dy = to.y - from.y;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    const proj = document.createElement('div');
    proj.className = `brm3-proj brm3-proj-${kind} brm-strike-${HERO_STRIKES[atkTheme].css}`;
    proj.setAttribute('aria-hidden', 'true');
    proj.style.left = `${from.x}px`;
    proj.style.top = `${from.y}px`;
    document.body.appendChild(proj);
    const done = () => proj.remove();
    if (proj.animate) {
      const anim = proj.animate([
        { transform: `translate(-50%,-50%) rotate(${angle}deg) scale(.65)`, opacity: 0.25 },
        { transform: `translate(calc(-50% + ${dx * 0.55}px), calc(-50% + ${dy * 0.55}px)) rotate(${angle}deg) scale(1.15)`, opacity: 1, offset: 0.5 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${angle}deg) scale(${isHit ? 1.35 : 0.7})`, opacity: 0 }
      ], { duration: kind === 'bullet' ? 280 : 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      anim.addEventListener('finish', done, { once: true });
      anim.addEventListener('cancel', done, { once: true });
    }
    window.setTimeout(done, 520);
    if (isHit && HERO_STRIKES[atkTheme]?.slash) {
      window.setTimeout(() => spawnClawSlash(to, atkTheme), 110);
    }
    if (!isHit && state.defCardUsed) {
      const defTheme = resolveHeroTheme(state.enemyOwner, state.tempTarget);
      if (defTheme) window.setTimeout(() => spawnDefenseShield(to, defTheme), 100);
    }
    return true;
  }
  function combatHeroCue(state, stage) {
    if (!allowed() || document.hidden || !state) return false;
    if (stage !== 'ready' && stage !== 'impact' && stage !== 'defended') return false;
    const isDefStage = stage === 'defended';
    const actorOwner = isDefStage ? state.enemyOwner : state.owner;
    const actorPiece = isDefStage ? state.tempTarget : state.tempAttacker;
    const theme = resolveHeroTheme(actorOwner, actorPiece);
    const spec = HERO_STRIKES[theme];
    if (!spec) return false;
    const nodeId = stage === 'ready' ? state.tempAttacker?.obj?.pos : state.tempTarget?.obj?.pos;
    if (!Number.isInteger(nodeId)) return false;
    const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
    const bounds = rect(cell);
    if (!bounds) return false;
    const unitName = String(actorPiece?.obj?.name || '').toLowerCase();
    const fx = document.createElement('div');
    const extraForm = theme === 'hyde' ? ' brm-strike-hyde' : '';
    fx.className = `brm-strike-fx brm-strike-${spec.css} brm-strike-${stage}${extraForm}`;
    fx.setAttribute('aria-hidden', 'true');
    fx.dataset.hero = actorOwner?.id || theme;
    fx.dataset.stage = stage;
    if (actorOwner?.id === 'alice' && actorOwner.size === 'BIG') fx.classList.add('brm-strike-big');
    fx.style.left = `${bounds.left + bounds.width / 2}px`;
    fx.style.top = `${bounds.top + bounds.height / 2}px`;
    const glyph = document.createElement('span');
    glyph.className = 'brm-strike-glyph';
    glyph.textContent = isDefStage
      ? (spec.defLabel || '🛡')
      : (unitName.includes('watson') ? '💥' : spec.label);
    fx.appendChild(glyph);
    document.body.appendChild(fx);
    const done = () => fx.remove();
    fx.addEventListener('animationend', e => { if (e.target === fx) done(); }, { once:true });
    window.setTimeout(done, 1000);
    return true;
  }
  function combatStart(state) {
    // Ataque declarado: destaca somente o atacante, não antecipa o resultado.
    pulse(state?.tempAttacker?.obj?.pos, 'windup');
    combatHeroCue(state, 'ready');
  }
  function combatResult(state) {
    if (!state) return;
    const nodeId = state.tempTarget?.obj?.pos;
    if (state.netDamage > 0) {
      pulse(nodeId, 'hit', '⚔');
      combatTrajectory(state, true);
      combatHeroCue(state, 'impact');
    } else if (state.defCardUsed) {
      pulse(nodeId, 'block', '🛡');
      combatTrajectory(state, false);
      combatHeroCue(state, 'defended');
    }
    // Ataque de valor zero sem carta defensiva: nenhum bloqueio visual.
  }
  function power(state) {
    if (!state) return;
    pulse(state.tempAttacker?.obj?.pos, 'power');
  }
  function openHelp() {
    // V49: toda a ajuda passa pelo mesmo tutorial completo; mantém a partida intacta.
    if (window.BRMatchedTutorial?.open) { window.BRMatchedTutorial.open('combat'); return; }
    const dialog = $('combat-help-modal');
    if (!dialog) return;
    priorFocus = document.activeElement;
    dialog.classList.add('active');
    dialog.querySelector('.btn-close-modal')?.focus();
  }
  function closeHelp() {
    $('combat-help-modal')?.classList.remove('active');
    priorFocus?.focus?.();
  }
  document.addEventListener('keydown', evt => {
    if (evt.key === 'Escape' && $('combat-help-modal')?.classList.contains('active')) {
      evt.stopPropagation();
      closeHelp();
    }
  }, true);
  // Efeitos específicos dos heróis: puramente visuais, não alteram regras.
  // Cada efeito é disparado apenas pela confirmação do evento no motor.
  const HERO_FX = Object.freeze({
    alice:     { cls: 'brm-hero-alice',     icon: '✦',  description: 'Mudança de tamanho da Alice' },
    arthur:    { cls: 'brm-hero-arthur',    icon: '⚔',  description: 'Habilidade de Rei Arthur' },
    medusa:    { cls: 'brm-hero-medusa',    icon: '◉',  description: 'Habilidade da Medusa' },
    sinbad:    { cls: 'brm-hero-sinbad',    icon: '≈',  description: 'Viagem de Sinbad' },
    robinhood: { cls: 'brm-hero-robinhood', icon: '🏹', description: 'Habilidade de Robin Hood' },
    bigfoot:   { cls: 'brm-hero-bigfoot',   icon: '🐾', description: 'Habilidade do Pé Grande' },
    sherlock:  { cls: 'brm-hero-sherlock',  icon: '🔎', description: 'Dedução de Sherlock Holmes' },
    dracula:   { cls: 'brm-hero-dracula',   icon: '🦇', description: 'Poder Sombrio de Drácula' },
    invisible: { cls: 'brm-hero-invisible', icon: '🌫️', description: 'Névoa do Homem Invisível' },
    jekyll:    { cls: 'brm-hero-jekyll',    icon: '⚗️', description: 'Alquimia de Jekyll & Hyde' },
    beowulf:         { cls: 'brm-hero-beowulf',         icon: '🔥', description: 'Fúria de Beowulf' },
    littlered:       { cls: 'brm-hero-littlered',       icon: '🧺', description: 'Cesta da Chapeuzinho Vermelho' },
    aquiles:         { cls: 'brm-hero-aquiles',         icon: '⚡', description: 'Fúria de Aquiles' },
    maria_sangrenta: { cls: 'brm-hero-maria_sangrenta', icon: '🪞', description: 'Espelho Sombrio de Bloody Mary' },
    sun_wukong:      { cls: 'brm-hero-sun_wukong',      icon: '☁️', description: 'Clones do Rei Macaco' },
    yennenga:        { cls: 'brm-hero-yennenga',        icon: '🏹', description: 'Guarda Real de Yennenga' },
    houdini:         { cls: 'brm-hero-houdini',         icon: '🎩', description: 'Ilusionismo de Houdini' },
    genio:           { cls: 'brm-hero-genio',           icon: '🧞', description: 'Poder Cósmico d\'O Gênio' },
    nikola_tesla:    { cls: 'brm-hero-nikola_tesla',    icon: '⚡', description: 'Sobrecarga Elétrica de Tesla' },
    jill_trent:      { cls: 'brm-hero-jill_trent',      icon: '🔬', description: 'Tecnologia da Dra. Jill Trent' },
    annie_christmas: { cls: 'brm-hero-annie_christmas', icon: '⚓', description: 'Colar de Pérolas de Annie' },
    fantomas:        { cls: 'brm-hero-fantomas',        icon: '💀', description: 'O Primeiro Super-Herói' },
    oda_nobunaga:    { cls: 'brm-hero-oda_nobunaga',    icon: '⚔️', description: 'Mestre Estrategista — Oda Nobunaga' },
    tomoe_gozen:     { cls: 'brm-hero-tomoe_gozen',     icon: '🏹', description: 'Ataque de Oportunidade — Tomoe Gozen' },
    t_rex:           { cls: 'brm-hero-t_rex',           icon: '🦖', description: 'Lutadora Grande — T-Rex' },
    raptors:         { cls: 'brm-hero-raptors',         icon: '🦎', description: 'Caça em Grupo — Raptors' },
    chefe_neandertal:{ cls: 'brm-hero-chefe_neandertal',icon: '🦴', description: 'Mestre das Armadilhas — Chefe Neandertal' },
    mulher_lagarto:  { cls: 'brm-hero-mulher_lagarto',  icon: '🦎', description: 'Instinto Reptiliano — Mulher-Lagarto' }
  });
  function heroAbility(hero, nodeId, abilityKind = '') {
    if (!allowed() || !Number.isInteger(nodeId)) return false;
    const style = HERO_FX[hero];
    if (!style) return false;
    const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
    if (!cell) return false;
    const r = rect(cell);
    if (!r) return false;
    const marker = document.createElement('div');
    marker.className = 'brm-hero-fx ' + style.cls;
    marker.setAttribute('aria-hidden', 'true');
    // Mantém o tipo conhecido da habilidade para um efeito visual específico.
    marker.dataset.ability = abilityKind;
    marker.style.left = (r.left + r.width / 2) + 'px';
    marker.style.top = (r.top + r.height / 2) + 'px';
    const symbol = document.createElement('span');
    symbol.className = 'brm-hero-fx-symbol';
    symbol.textContent = style.icon;
    marker.appendChild(symbol);
    document.body.appendChild(marker);
    const cleanup = () => marker.remove();
    marker.addEventListener('animationend', cleanup, { once: true });
    window.setTimeout(cleanup, 1050);
    return true;
  }

  function turnChange(playerNum, modeLabel = 'TURNO') {
    if (!allowed() || !playerNum) return false;
    const key = `${modeLabel}:${playerNum}`;
    if (lastTurnKey === key) return false;
    lastTurnKey = key;
    effectPulseElement(document.getElementById(`hero-side-p${playerNum}`), 'brm-turn-flash', 950);
    toast(modeLabel === 'PREPARAÇÃO' ? `Preparação · Jogador ${playerNum}` : `Vez do Jogador ${playerNum}`, 'brm-toast-turn');
    return true;
  }
  function choicePrompt(text = 'Escolha obrigatória', nodeIds = []) {
    if (!allowed()) return false;
    const promptKey = String(text).replace(/\s+/g,' ').trim();
    const now = Date.now();
    if (promptKey !== lastChoiceKey || now - lastChoiceAt > 2800) { toast(promptKey.slice(0,120), 'brm-toast-choice', 1650); lastChoiceKey = promptKey; lastChoiceAt = now; }
    (Array.isArray(nodeIds) ? nodeIds : []).forEach(id => {
      const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${id}"]`);
      if (cell) effectPulseElement(cell, 'brm-choice-outline', 1200);
    });
    return true;
  }
  function cancel(nodeId, text = 'Efeito cancelado') {
    if (Number.isInteger(nodeId)) {
      pulse(nodeId, 'block', '✖');
      const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
      if (cell) effectPulseElement(cell, 'brm-cancel-flash', 960);
    }
    toast(text, 'brm-toast-cancel', 1600);
    return true;
  }
  function heal(nodeId, amount = 0) {
    if (!Number.isInteger(nodeId) || !Number.isFinite(amount) || amount <= 0) return false;
    pulse(nodeId, 'power', `+${amount}`);
    const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
    if (cell) effectPulseElement(cell, 'brm-heal-flash', 980);
    toast(amount ? `Cura +${amount}` : 'Cura aplicada', 'brm-toast-heal', 1350);
    return true;
  }
  function forcedDiscard(fighter, p1, p2) {
    if (!fighter || !allowed()) return false;
    const slot = playerSlot(fighter, p1, p2);
    if (!slot || !handVisibleFor(fighter, p1, p2)) return false;
    // sincroniza contagem para não repetir o voo quando atualizar a HUD
    if (previousMatch?.[0] === p1 && previousMatch?.[1] === p2 && discardCounts) discardCounts[slot-1] = fighter.discard.length;
    fly('cards-hand-rack', `visual-discard-slot-p${slot}`, fighter.cardBack, 'brm-card-discard');
    toast(`Descarte obrigatório: ${fighter.name}`, 'brm-toast-choice', 1200);
    return true;
  }
  function exhaust(slot, nodeIds = []) {
    if (!allowed()) return false;
    const deck = document.getElementById(`visual-draw-pile-p${slot}`) || document.getElementById(`online-deck-p${slot}`);
    effectPulseElement(deck, 'brm-exhaust-flash', 1050);
    (Array.isArray(nodeIds) ? nodeIds : []).forEach(id => {
      const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${id}"]`);
      if (cell) effectPulseElement(cell, 'brm-exhaust-flash', 1050);
    });
    toast('Exaustão do baralho', 'brm-toast-exhaust', 1700);
    return true;
  }
  function combatValue(nodeId, before, after) {
    showValueTag(nodeId, before, after);
    return true;
  }
  function reinforce(nodeId, amount = 0) {
    pulse(nodeId, 'power', amount ? `+${amount}` : '+');
    return true;
  }
  function simultaneousKO(nodeIds = []) {
    if (!allowed()) return false;
    (Array.isArray(nodeIds) ? nodeIds : []).forEach(id => {
      const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${id}"]`);
      if (cell) effectPulseElement(cell, 'brm-ko-flash', 1200);
      pulse(id, 'hit', '☠');
    });
    toast('Eliminação simultânea', 'brm-toast-ko', 1650);
    return true;
  }
  function cellCenter(nodeId) {
    if (!Number.isInteger(nodeId) || nodeId < 0) return null;
    const cell = document.querySelector(`#board-nodes-container .board-cell[data-id="${nodeId}"]`);
    const b = rect(cell);
    return b ? { x: b.left + b.width / 2, y: b.top + b.height / 2, cell } : null;
  }
  // Beta 3.0 — Efeitos exclusivos dos novos heróis e mapas (puramente visuais).
  function bloodDrain(fromNodeId, toNodeId) {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId), to = cellCenter(toNodeId);
    if (!from || !to) return false;
    const dx = to.x - from.x, dy = to.y - from.y;
    for (let i = 0; i < 4; i++) {
      const orb = document.createElement('div');
      orb.className = 'brm3-fx-blood-orb';
      orb.setAttribute('aria-hidden', 'true');
      orb.style.left = `${from.x}px`;
      orb.style.top = `${from.y}px`;
      document.body.appendChild(orb);
      const spread = (i - 1.5) * 14;
      const done = () => orb.remove();
      if (orb.animate) {
        const anim = orb.animate([
          { transform: 'translate(-50%,-50%) scale(.5)', opacity: 0 },
          { transform: `translate(calc(-50% + ${dx * 0.45 + spread}px), calc(-50% + ${dy * 0.45 - 16}px)) scale(1.15)`, opacity: 0.95, offset: 0.45 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.65)`, opacity: 0 }
        ], { duration: 540 + i * 70, delay: i * 45, easing: 'ease-in-out' });
        anim.addEventListener('finish', done, { once: true });
        anim.addEventListener('cancel', done, { once: true });
      }
      window.setTimeout(done, 950);
    }
    effectPulseElement(to.cell, 'brm3-cell-blood', 850);
    return true;
  }
  function fogDrift(fromNodeId, toNodeId) {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId), to = cellCenter(toNodeId);
    if (!from || !to) return false;
    const dx = to.x - from.x, dy = to.y - from.y;
    const cloud = document.createElement('div');
    cloud.className = 'brm3-fx-fog-drift';
    cloud.setAttribute('aria-hidden', 'true');
    cloud.style.left = `${from.x}px`;
    cloud.style.top = `${from.y}px`;
    document.body.appendChild(cloud);
    const done = () => cloud.remove();
    if (cloud.animate) {
      const anim = cloud.animate([
        { transform: 'translate(-50%,-50%) scale(.85)', opacity: 0.78 },
        { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 - 10}px)) scale(1.22)`, opacity: 0.62, offset: 0.5 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.05)`, opacity: 0 }
      ], { duration: 640, easing: 'ease-out' });
      anim.addEventListener('finish', done, { once: true });
      anim.addEventListener('cancel', done, { once: true });
    }
    window.setTimeout(done, 800);
    effectPulseElement(to.cell, 'brm3-cell-fog-arrive', 900);
    return true;
  }
  function vanishFX(nodeId, appearing = false) {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (!c) return false;
    const ring = document.createElement('div');
    ring.className = `brm3-fx-vanish ${appearing ? 'appearing' : 'vanishing'}`;
    ring.setAttribute('aria-hidden', 'true');
    ring.style.left = `${c.x}px`;
    ring.style.top = `${c.y}px`;
    document.body.appendChild(ring);
    const done = () => ring.remove();
    ring.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 950);
    toast(appearing ? '🌫️ Homem Invisível reapareceu!' : '🌫️ Homem Invisível desapareceu na bruma!', 'brm-toast-choice', 1450);
    return true;
  }
  function transformFX(nodeId, form = 'JEKYLL') {
    if (!allowed() || document.hidden) return false;
    const isHyde = form === 'HYDE';
    const c = cellCenter(nodeId);
    if (c) {
      const burst = document.createElement('div');
      burst.className = `brm3-fx-transform ${isHyde ? 'to-hyde' : 'to-jekyll'}`;
      burst.setAttribute('aria-hidden', 'true');
      burst.style.left = `${c.x}px`;
      burst.style.top = `${c.y}px`;
      burst.innerHTML = `<span>${isHyde ? '☣' : '⚗'}</span>`;
      document.body.appendChild(burst);
      const done = () => burst.remove();
      burst.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1050);
      effectPulseElement(c.cell, isHyde ? 'brm3-cell-hyde' : 'brm3-cell-jekyll', 960);
    }
    toast(isHyde ? '🧪 Transformação: SR. HYDE!' : '⚗️ Transformação: DR. JEKYLL', isHyde ? 'brm-toast-cancel' : 'brm-toast-heal', 1500);
    return true;
  }
  function deduceFX(nodeId, label = 'ELEMENTAR!', kind = 'gold') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (c) {
      const lens = document.createElement('div');
      lens.className = `brm3-fx-deduce brm3-fx-deduce-${kind}`;
      lens.setAttribute('aria-hidden', 'true');
      lens.style.left = `${c.x}px`;
      lens.style.top = `${c.y}px`;
      lens.innerHTML = `<span class="brm3-deduce-icon">🔎</span><span class="brm3-deduce-tag">${String(label)}</span>`;
      document.body.appendChild(lens);
      const done = () => lens.remove();
      lens.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1200);
    }
    toast(`🔎 ${label}`, 'brm-toast-turn', 1500);
    return true;
  }
  function secretPassage(fromNodeId, toNodeId) {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId), to = cellCenter(toNodeId);
    if (!from || !to) return false;
    [from, to].forEach(pt => {
      const portal = document.createElement('div');
      portal.className = 'brm3-fx-portal';
      portal.setAttribute('aria-hidden', 'true');
      portal.style.left = `${pt.x}px`;
      portal.style.top = `${pt.y}px`;
      document.body.appendChild(portal);
      const done = () => portal.remove();
      portal.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 950);
    });
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'brm3-fx-portal-beam');
    svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
    line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
    svg.appendChild(line);
    document.body.appendChild(svg);
    window.setTimeout(() => svg.remove(), 820);
    if (typeof window.playSoundEffect === 'function') {
      try { window.playSoundEffect('teleport.mp3', 620, 'sine', 0.16); } catch {}
    }
    toast('🚪 Passagem Secreta atravessada!', 'brm-toast-turn', 1200);
    return true;
  }
  function areaBurst(nodeId, kind = 'toxic') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (!c) return false;
    const wave = document.createElement('div');
    wave.className = `brm3-fx-area brm3-fx-area-${kind}`;
    wave.setAttribute('aria-hidden', 'true');
    wave.style.left = `${c.x}px`;
    wave.style.top = `${c.y}px`;
    document.body.appendChild(wave);
    const done = () => wave.remove();
    wave.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 980);
    return true;
  }
  function rageFX(nodeId, delta = 1, total = 1) {
    if (!allowed() || document.hidden) return false;
    if (Number.isInteger(nodeId) && nodeId >= 0) {
      areaBurst(nodeId, delta > 0 ? 'crimson' : 'gold');
    }
    toast(delta > 0 ? `🔥 Beowulf +${delta} Fúria (${total}/3)` : `🔥 Beowulf gastou ${Math.abs(delta)} Fúria (${total}/3)`, 'brm-toast-turn', 1350);
    return true;
  }
  function basketFX(nodeId, iconKey = 'curinga') {
    if (!allowed() || document.hidden) return false;
    const labels = { lobo: '🐺 Lobo', flor: '🌸 Flor', laminas: '⚔️ Lâminas', curinga: '✨ Coringa' };
    if (Number.isInteger(nodeId) && nodeId >= 0) {
      heroAbility('littlered', nodeId, iconKey);
    }
    toast(`🧺 Cesta ativada: ${labels[iconKey] || iconKey}!`, 'brm-toast-turn', 1350);
    return true;
  }
  function doorFX(door, closed = true) {
    if (!allowed() || document.hidden) return false;
    // Calcula a posição exata da porta no tabuleiro usando o ponto médio das casas ligadas
    const edge = Array.isArray(door?.edges) && door.edges.length ? door.edges[0] : null;
    if (edge && edge.length >= 2) {
      const a = cellCenter(edge[0]);
      const b = cellCenter(edge[1]);
      if (a && b) {
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const burst = document.createElement('div');
        burst.className = `brm5-fx-door-burst ${closed ? 'closed' : 'open'}`;
        burst.setAttribute('aria-hidden', 'true');
        burst.style.left = `${mx}px`;
        burst.style.top = `${my}px`;
        burst.innerHTML = `<span>${closed ? '🔒' : '🔓'}</span>`;
        document.body.appendChild(burst);
        const done = () => burst.remove();
        burst.addEventListener('animationend', done, { once: true });
        window.setTimeout(done, 920);
      }
    }
    toast(closed ? `🚪 ${door?.label || 'Porta'} FECHADA!` : `🚪 ${door?.label || 'Porta'} ABERTA!`, 'brm-toast-turn', 1200);
    return true;
  }

  function highGroundFX(fromNodeId, toNodeId) {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId);
    const to = cellCenter(toNodeId);
    const pt = from && to ? { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 } : (from || to);
    if (pt) {
      const badge = document.createElement('div');
      badge.className = 'brm5-fx-highground';
      badge.setAttribute('aria-hidden', 'true');
      badge.style.left = `${pt.x}px`;
      badge.style.top = `${pt.y}px`;
      badge.textContent = '⛰️ +1 TERRENO ELEVADO!';
      document.body.appendChild(badge);
      const done = () => badge.remove();
      badge.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1150);
    }
    if (from?.cell) effectPulseElement(from.cell, 'brm5-cell-achilles-fury', 900);
    return true;
  }

  function bonusAttackFX(nodeId, cardTitle = '') {
    if (!allowed() || document.hidden) return false;
    if (Number.isInteger(nodeId) && nodeId >= 0) pulse(nodeId, 'power', '⚡');
    const banner = document.createElement('div');
    banner.className = 'brm5-fx-bonus-attack';
    banner.setAttribute('aria-hidden', 'true');
    const sub = cardTitle ? ` · ${String(cardTitle)}` : '';
    banner.textContent = `⚡ ATAQUE BÔNUS!${sub}`;
    document.body.appendChild(banner);
    const done = () => banner.remove();
    banner.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 1280);
    return true;
  }

  function goldenReflectFX(fromNodeId, toNodeId, dmg = 0) {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId);
    const to = cellCenter(toNodeId);
    if (from && to) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm5-fx-reflect-beam');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
      line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 820);
      areaBurst(toNodeId, 'gold');
      effectPulseElement(from.cell, 'brm5-cell-wukong-clone', 850);
    }
    if (dmg > 0) toast(`🛡️ Cota de Malha Dourada refletiu ${dmg} de dano!`, 'brm-toast-turn', 1500);
    return true;
  }

  function helmSwapFX(nodeA, nodeB) {
    if (!allowed() || document.hidden) return false;
    const a = cellCenter(nodeA);
    const b = cellCenter(nodeB);
    if (a && b) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm5-fx-helm-beam');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
      line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 840);
      [a, b].forEach(pt => {
        const ring = document.createElement('div');
        ring.className = 'brm5-fx-helm-ring';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${pt.x}px`;
        ring.style.top = `${pt.y}px`;
        ring.innerHTML = '<span>🛡️</span>';
        document.body.appendChild(ring);
        const done = () => ring.remove();
        ring.addEventListener('animationend', done, { once: true });
        window.setTimeout(done, 920);
      });
    }
    toast('🛡️ Sob o Elmo de Aquiles: Aquiles trocou de lugar com Pátroclo!', 'brm-toast-turn', 1500);
    return true;
  }

  // Beta 5.0 — Efeitos exclusivos de Aquiles, Bloody Mary, Sun Wukong e Yennenga (somente visuais).
  function achillesFuryFX(nodeId, message = '⚡ FÚRIA DE AQUILES DESPERTADA! (+2 ATK)') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (c) {
      const burst = document.createElement('div');
      burst.className = 'brm5-fx-achilles-fury';
      burst.setAttribute('aria-hidden', 'true');
      burst.style.left = `${c.x}px`;
      burst.style.top = `${c.y}px`;
      burst.innerHTML = '<span>⚡</span>';
      document.body.appendChild(burst);
      const done = () => burst.remove();
      burst.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1150);
      areaBurst(nodeId, 'gold');
      effectPulseElement(c.cell, 'brm5-cell-achilles-fury', 1100);
    }
    if (message) toast(message, 'brm-toast-cancel', 1750);
    return true;
  }

  function mirrorShatterFX(nodeId, message = '') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (c) {
      const ring = document.createElement('div');
      ring.className = 'brm5-fx-mirror-ring';
      ring.setAttribute('aria-hidden', 'true');
      ring.style.left = `${c.x}px`;
      ring.style.top = `${c.y}px`;
      ring.innerHTML = '<span>🪞</span>';
      document.body.appendChild(ring);
      const doneRing = () => ring.remove();
      ring.addEventListener('animationend', doneRing, { once: true });
      window.setTimeout(doneRing, 1050);

      for (let i = 0; i < 6; i++) {
        const shard = document.createElement('div');
        shard.className = 'brm5-fx-mirror-shard';
        shard.setAttribute('aria-hidden', 'true');
        shard.style.left = `${c.x}px`;
        shard.style.top = `${c.y}px`;
        document.body.appendChild(shard);
        const angle = (Math.PI * 2 * i) / 6 + (i % 2 ? 0.22 : -0.18);
        const dist = 58 + (i % 3) * 18;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const rot = Math.round((angle * 180) / Math.PI) + 45;
        const done = () => shard.remove();
        if (shard.animate) {
          const anim = shard.animate([
            { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(.4)`, opacity: 0.95 },
            { transform: `translate(calc(-50% + ${dx * 0.65}px), calc(-50% + ${dy * 0.65}px)) rotate(${rot + 65}deg) scale(1.15)`, opacity: 1, offset: 0.45 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${rot + 140}deg) scale(.55)`, opacity: 0 }
          ], { duration: 640 + i * 35, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 950);
      }
      effectPulseElement(c.cell, 'brm5-cell-mirror', 950);
    }
    if (message) toast(message, 'brm-toast-choice', 1650);
    return true;
  }

  function wukongCloneFX(fromNodeId, toNodeId, message = '☁️ Sun Wukong invocou um Clone!') {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId);
    const to = cellCenter(toNodeId);
    if (from && to) {
      const dx = to.x - from.x, dy = to.y - from.y;
      for (let i = 0; i < 5; i++) {
        const spark = document.createElement('div');
        spark.className = 'brm5-fx-wukong-spark';
        spark.setAttribute('aria-hidden', 'true');
        spark.style.left = `${from.x}px`;
        spark.style.top = `${from.y}px`;
        document.body.appendChild(spark);
        const spread = (i - 2) * 14;
        const done = () => spark.remove();
        if (spark.animate) {
          const anim = spark.animate([
            { transform: 'translate(-50%,-50%) scale(.5)', opacity: 0.2 },
            { transform: `translate(calc(-50% + ${dx * 0.5 + spread}px), calc(-50% + ${dy * 0.5 - 24}px)) scale(1.25)`, opacity: 1, offset: 0.5 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)`, opacity: 0 }
          ], { duration: 480 + i * 45, delay: i * 30, easing: 'ease-out' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 850);
      }
    }
    if (to) {
      const cloud = document.createElement('div');
      cloud.className = 'brm5-fx-wukong-cloud';
      cloud.setAttribute('aria-hidden', 'true');
      cloud.style.left = `${to.x}px`;
      cloud.style.top = `${to.y}px`;
      cloud.innerHTML = '<span>☁️</span>';
      document.body.appendChild(cloud);
      const done = () => cloud.remove();
      cloud.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 980);
      effectPulseElement(to.cell, 'brm5-cell-wukong-clone', 920);
    }
    if (message) toast(message, 'brm-toast-turn', 1450);
    return true;
  }

  function yennengaVolleyFX(fromNodeId, toNodeId, message = '🏹 Chuva de Flechas de Yennenga!') {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId);
    const to = cellCenter(toNodeId);
    if (from && to) {
      const dx = to.x - from.x, dy = to.y - from.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      for (let i = 0; i < 4; i++) {
        const arrow = document.createElement('div');
        arrow.className = 'brm3-proj brm3-proj-arrow brm-strike-yennenga';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.style.left = `${from.x + (i - 1.5) * 9}px`;
        arrow.style.top = `${from.y + (i - 1.5) * 6}px`;
        document.body.appendChild(arrow);
        const done = () => arrow.remove();
        if (arrow.animate) {
          const anim = arrow.animate([
            { transform: `translate(-50%,-50%) rotate(${angle}deg) scale(.6)`, opacity: 0.2 },
            { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 - 22}px)) rotate(${angle}deg) scale(1.15)`, opacity: 1, offset: 0.48 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${angle}deg) scale(1.25)`, opacity: 0 }
          ], { duration: 360, delay: i * 65, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 720);
      }
      window.setTimeout(() => areaBurst(toNodeId, 'gold'), 220);
    }
    if (message) toast(message, 'brm-toast-turn', 1450);
    return true;
  }

  function yennengaShieldFX(fromNodeId, toNodeId, absorbed = 1) {
    if (!allowed() || document.hidden) return false;
    const from = cellCenter(fromNodeId);
    const to = cellCenter(toNodeId);
    if (from && to) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm5-fx-shield-beam');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
      line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 760);
      effectPulseElement(to.cell, 'brm5-cell-yennenga-shield', 850);
    }
    if (absorbed > 0) toast(`🛡️ Arqueira absorveu ${absorbed} de dano por Yennenga!`, 'brm-toast-heal', 1350);
    return true;
  }

  // Beta 6.0 — Efeitos exclusivos de Houdini & Bess e O Gênio (somente visuais).
  function houdiniEscapeFX(fromNodeId, toNodeId, message = '') {
    if (!allowed() || document.hidden) return false;
    const from = Number.isInteger(fromNodeId) && fromNodeId >= 0 ? cellCenter(fromNodeId) : null;
    const to = Number.isInteger(toNodeId) && toNodeId >= 0 ? cellCenter(toNodeId) : null;
    const spawnSmoke = (pt, glyph) => {
      const smoke = document.createElement('div');
      smoke.className = 'brm6-fx-houdini-smoke';
      smoke.setAttribute('aria-hidden', 'true');
      smoke.style.left = `${pt.x}px`;
      smoke.style.top = `${pt.y}px`;
      smoke.innerHTML = `<span>${glyph}</span>`;
      document.body.appendChild(smoke);
      const done = () => smoke.remove();
      smoke.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1050);
    };
    const spawnCardBurst = (pt, count = 6) => {
      const suits = ['♠', '♥', '♦', '♣', '★', '✦'];
      for (let i = 0; i < count; i++) {
        const card = document.createElement('div');
        card.className = 'brm6-fx-houdini-card';
        card.setAttribute('aria-hidden', 'true');
        card.textContent = suits[i % suits.length];
        card.style.left = `${pt.x}px`;
        card.style.top = `${pt.y}px`;
        document.body.appendChild(card);
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const dist = 54 + (i % 2) * 18;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 10;
        const rot = (i % 2 ? 1 : -1) * (160 + i * 25);
        const done = () => card.remove();
        if (card.animate) {
          const anim = card.animate([
            { transform: 'translate(-50%,-50%) scale(.4) rotate(0deg)', opacity: 0.95 },
            { transform: `translate(calc(-50% + ${dx * 0.65}px), calc(-50% + ${dy * 0.65}px)) scale(1.12) rotate(${rot * 0.6}deg)`, opacity: 1, offset: 0.48 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.55) rotate(${rot}deg)`, opacity: 0 }
          ], { duration: 680 + i * 35, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 1000);
      }
    };
    if (from) {
      spawnSmoke(from, '💨');
      spawnCardBurst(from, 5);
    }
    if (to) {
      window.setTimeout(() => {
        spawnSmoke(to, '🎩');
        spawnCardBurst(to, 6);
        effectPulseElement(to.cell, 'brm6-cell-houdini', 980);
      }, from && to !== from ? 130 : 0);
    }
    if (from && to && fromNodeId !== toNodeId) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm6-fx-houdini-arc');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
      line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 820);
    }
    if (message) toast(message, 'brm-toast-turn', 1550);
    return true;
  }

  function houdiniReviveFX(nodeId, message = '🎩 PARTE DO ESPETÁCULO! Retornou com 4 PV!') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (c) {
      const burst = document.createElement('div');
      burst.className = 'brm6-fx-houdini-revive';
      burst.setAttribute('aria-hidden', 'true');
      burst.style.left = `${c.x}px`;
      burst.style.top = `${c.y}px`;
      burst.innerHTML = '<span>🎩</span>';
      document.body.appendChild(burst);
      const done = () => burst.remove();
      burst.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1200);
      houdiniEscapeFX(-1, nodeId, '');
      areaBurst(nodeId, 'gold');
      effectPulseElement(c.cell, 'brm6-cell-houdini', 1200);
    }
    if (message) toast(message, 'brm-toast-heal', 1800);
    return true;
  }

  function houdiniBoostFX(nodeId, message = '') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (c) {
      const suits = ['♠', '♦', '♥', '♣', '★'];
      for (let i = 0; i < 5; i++) {
        const card = document.createElement('div');
        card.className = 'brm6-fx-houdini-card';
        card.setAttribute('aria-hidden', 'true');
        card.textContent = suits[i % suits.length];
        card.style.left = `${c.x}px`;
        card.style.top = `${c.y}px`;
        document.body.appendChild(card);
        const angle = -Math.PI * 0.85 + (Math.PI * 0.7 * i) / 4;
        const dist = 48 + (i % 2) * 14;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 14;
        const done = () => card.remove();
        if (card.animate) {
          const anim = card.animate([
            { transform: 'translate(-50%,-50%) scale(.45) rotate(0deg)', opacity: 0.95 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.08) rotate(${(i - 2) * 55}deg)`, opacity: 0 }
          ], { duration: 600 + i * 35, easing: 'ease-out' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 900);
      }
      effectPulseElement(c.cell, 'brm6-cell-houdini', 780);
    }
    if (message) toast(message, 'brm-toast-turn', 1350);
    return true;
  }

  function genioWishFX(nodeId, message = '✨ PODER D\'O GÊNIO!') {
    if (!allowed() || document.hidden) return false;
    const c = cellCenter(nodeId);
    if (c) {
      const vortex = document.createElement('div');
      vortex.className = 'brm6-fx-genio-vortex';
      vortex.setAttribute('aria-hidden', 'true');
      vortex.style.left = `${c.x}px`;
      vortex.style.top = `${c.y}px`;
      vortex.innerHTML = '<span>🪔</span>';
      document.body.appendChild(vortex);
      const done = () => vortex.remove();
      vortex.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1200);

      for (let i = 0; i < 7; i++) {
        const spark = document.createElement('div');
        spark.className = 'brm6-fx-genio-spark';
        spark.setAttribute('aria-hidden', 'true');
        spark.style.left = `${c.x}px`;
        spark.style.top = `${c.y}px`;
        document.body.appendChild(spark);
        const a0 = (Math.PI * 2 * i) / 7;
        const a1 = a0 + 1.15;
        const r1 = 36 + (i % 3) * 10;
        const r2 = 66 + (i % 2) * 16;
        const doneS = () => spark.remove();
        if (spark.animate) {
          const anim = spark.animate([
            { transform: 'translate(-50%,-50%) scale(.35)', opacity: 0.25 },
            { transform: `translate(calc(-50% + ${Math.cos(a0) * r1}px), calc(-50% + ${Math.sin(a0) * r1 - 12}px)) scale(1.25)`, opacity: 1, offset: 0.45 },
            { transform: `translate(calc(-50% + ${Math.cos(a1) * r2}px), calc(-50% + ${Math.sin(a1) * r2 - 28}px)) scale(.45)`, opacity: 0 }
          ], { duration: 760 + i * 40, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.addEventListener('finish', doneS, { once: true });
          anim.addEventListener('cancel', doneS, { once: true });
        }
        window.setTimeout(doneS, 1100);
      }
      effectPulseElement(c.cell, 'brm6-cell-genio', 1100);
    }
    if (message) toast(message, 'brm-toast-choice', 1650);
    return true;
  }

  function genioFreedFX(fromNodeId, toNodeId, message = '🧞 EU ESTOU LIVRE!') {
    if (!allowed() || document.hidden) return false;
    const from = Number.isInteger(fromNodeId) && fromNodeId >= 0 ? cellCenter(fromNodeId) : null;
    const to = Number.isInteger(toNodeId) && toNodeId >= 0 ? cellCenter(toNodeId) : null;
    if (from && to && fromNodeId !== toNodeId) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm6-fx-genio-beam');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
      line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 860);
    }
    if (to) {
      const wave = document.createElement('div');
      wave.className = 'brm6-fx-genio-wave';
      wave.setAttribute('aria-hidden', 'true');
      wave.style.left = `${to.x}px`;
      wave.style.top = `${to.y}px`;
      document.body.appendChild(wave);
      const done = () => wave.remove();
      wave.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1050);
      genioWishFX(toNodeId, '');
    }
    if (message) toast(message, 'brm-toast-turn', 1650);
    return true;
  }

  // Beta 7.0 — Efeitos exclusivos de Nikola Tesla, Dra. Jill Trent, Annie Christmas e Fantomas
  function teslaCoilFX(nodeId, message = '', variant = 'charge') {
    if (typeof window.playBeta7Sfx === 'function') {
      const sfxKey = (variant === 'overload' || variant === 'storm')
        ? 'tesla_overload'
        : (variant === 'discharge' ? 'tesla_discharge' : 'tesla_charge');
      window.playBeta7Sfx(sfxKey);
    }
    if (!allowed() || document.hidden) return false;
    heroAbility('nikola_tesla', nodeId, variant || 'coil');
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm7-cell-tesla', 1020);
      // Raios/faíscas elétricas orbitais saindo da bobina
      const boltCount = (variant === 'overload' || variant === 'storm') ? 8 : 5;
      for (let i = 0; i < boltCount; i++) {
        const spark = document.createElement('div');
        spark.className = 'brm7-fx-tesla-spark';
        spark.setAttribute('aria-hidden', 'true');
        spark.textContent = i % 2 === 0 ? '⚡' : '✦';
        spark.style.left = `${c.x}px`;
        spark.style.top = `${c.y}px`;
        document.body.appendChild(spark);
        const angle = (Math.PI * 2 * i) / boltCount + (i % 2) * 0.2;
        const dist = (variant === 'overload' || variant === 'storm') ? (68 + (i % 3) * 14) : (48 + (i % 2) * 16);
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const done = () => spark.remove();
        if (spark.animate) {
          const anim = spark.animate([
            { transform: 'translate(-50%,-50%) scale(.35) rotate(0deg)', opacity: 1 },
            { transform: `translate(calc(-50% + ${dx * 0.55}px), calc(-50% + ${dy * 0.55}px)) scale(1.22) rotate(${(i % 2 ? 1 : -1) * 45}deg)`, opacity: 1, offset: 0.45 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5) rotate(${(i % 2 ? 1 : -1) * 90}deg)`, opacity: 0 }
          ], { duration: 640 + i * 32, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 980);
      }
      // Onda de choque elétrica em Sobrecarga / Tempestade / Descarga
      if (variant === 'overload' || variant === 'storm' || variant === 'discharge') {
        const ring = document.createElement('div');
        ring.className = 'brm7-fx-tesla-ring';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${c.x}px`;
        ring.style.top = `${c.y}px`;
        document.body.appendChild(ring);
        const doneR = () => ring.remove();
        ring.addEventListener('animationend', doneR, { once: true });
        window.setTimeout(doneR, 980);
        if (variant === 'overload' || variant === 'storm') {
          areaBurst(nodeId, 'blue');
          window.BRMatchedCineFX?.impact?.();
        }
      }
    }
    if (message) toast(message, 'brm-toast-choice', 1550);
    return true;
  }

  function jillGadgetFX(nodeId, message = '', variant = 'hypnoray') {
    if (typeof window.playBeta7Sfx === 'function') {
      window.playBeta7Sfx(variant === 'tonic' ? 'jill_tonic' : 'jill_hypnoray');
    }
    if (!allowed() || document.hidden) return false;
    heroAbility('jill_trent', nodeId, variant || 'gadget');
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm7-cell-jill', 980);
      if (variant === 'tonic') {
        for (let i = 0; i < 6; i++) {
          const b = document.createElement('div');
          b.className = 'brm7-fx-jill-bubble';
          b.setAttribute('aria-hidden', 'true');
          b.style.left = `${c.x + (i - 2.5) * 14}px`;
          b.style.top = `${c.y + 12}px`;
          document.body.appendChild(b);
          const done = () => b.remove();
          if (b.animate) {
            const anim = b.animate([
              { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0.25 },
              { transform: `translate(calc(-50% + ${(i % 2 ? 1 : -1) * 10}px), calc(-50% - 34px)) scale(1.15)`, opacity: 0.95, offset: 0.5 },
              { transform: `translate(calc(-50% + ${(i % 2 ? -1 : 1) * 8}px), calc(-50% - 68px)) scale(.55)`, opacity: 0 }
            ], { duration: 760 + i * 50, easing: 'ease-out' });
            anim.addEventListener('finish', done, { once: true });
            anim.addEventListener('cancel', done, { once: true });
          }
          window.setTimeout(done, 1120);
        }
      } else {
        for (let i = 0; i < 2; i++) {
          const ring = document.createElement('div');
          ring.className = 'brm7-fx-jill-ring';
          ring.setAttribute('aria-hidden', 'true');
          ring.style.left = `${c.x}px`;
          ring.style.top = `${c.y}px`;
          ring.style.animationDelay = `${i * 140}ms`;
          document.body.appendChild(ring);
          const done = () => ring.remove();
          ring.addEventListener('animationend', done, { once: true });
          window.setTimeout(done, 1150);
        }
      }
    }
    if (message) toast(message, 'brm-toast-turn', 1550);
    return true;
  }

  function anniePearlsFX(nodeId, message = '', variant = 'pearls') {
    if (typeof window.playBeta7Sfx === 'function') {
      window.playBeta7Sfx(variant === 'queen' ? 'annie_queen' : 'annie_pearls');
    }
    if (!allowed() || document.hidden) return false;
    heroAbility('annie_christmas', nodeId, variant || 'pearls');
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm7-cell-annie', 1020);
      const count = variant === 'queen' ? 8 : 6;
      for (let i = 0; i < count; i++) {
        const pearl = document.createElement('div');
        pearl.className = 'brm7-fx-annie-pearl';
        pearl.setAttribute('aria-hidden', 'true');
        pearl.style.left = `${c.x}px`;
        pearl.style.top = `${c.y}px`;
        document.body.appendChild(pearl);
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const dist = variant === 'queen' ? 66 : 52;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const done = () => pearl.remove();
        if (pearl.animate) {
          const anim = pearl.animate([
            { transform: 'translate(-50%,-50%) scale(.35)', opacity: 0.95 },
            { transform: `translate(calc(-50% + ${dx * 0.7}px), calc(-50% + ${dy * 0.7}px)) scale(1.2)`, opacity: 1, offset: 0.5 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)`, opacity: 0 }
          ], { duration: 680 + i * 35, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.addEventListener('finish', done, { once: true });
          anim.addEventListener('cancel', done, { once: true });
        }
        window.setTimeout(done, 1020);
      }
      if (variant === 'queen') {
        const shield = document.createElement('div');
        shield.className = 'brm7-fx-annie-queen';
        shield.setAttribute('aria-hidden', 'true');
        shield.style.left = `${c.x}px`;
        shield.style.top = `${c.y}px`;
        shield.innerHTML = '<span>👑</span>';
        document.body.appendChild(shield);
        const doneS = () => shield.remove();
        shield.addEventListener('animationend', doneS, { once: true });
        window.setTimeout(doneS, 1180);
        areaBurst(nodeId, 'gold');
      }
    }
    if (message) toast(message, variant === 'queen' ? 'brm-toast-heal' : 'brm-toast-choice', 1600);
    return true;
  }

  function fantomasGoldFX(nodeId, message = '', variant = 'gold') {
    if (typeof window.playBeta7Sfx === 'function') {
      const sfxKey = variant === 'quake' ? 'fantomas_quake' : (variant === 'scream' ? 'fantomas_scream' : 'fantomas_gold');
      window.playBeta7Sfx(sfxKey);
    }
    if (!allowed() || document.hidden) return false;
    heroAbility('fantomas', nodeId, variant || 'gold');
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm7-cell-fantomas', 1050);
      if (variant === 'quake') {
        const wave = document.createElement('div');
        wave.className = 'brm7-fx-fantomas-quake';
        wave.setAttribute('aria-hidden', 'true');
        wave.style.left = `${c.x}px`;
        wave.style.top = `${c.y}px`;
        document.body.appendChild(wave);
        const doneW = () => wave.remove();
        wave.addEventListener('animationend', doneW, { once: true });
        window.setTimeout(doneW, 1050);
        areaBurst(nodeId, 'gold');
        window.BRMatchedCineFX?.impact?.();
      } else if (variant === 'scream') {
        for (let i = 0; i < 2; i++) {
          const w = document.createElement('div');
          w.className = 'brm7-fx-fantomas-scream';
          w.setAttribute('aria-hidden', 'true');
          w.style.left = `${c.x}px`;
          w.style.top = `${c.y}px`;
          w.style.animationDelay = `${i * 150}ms`;
          document.body.appendChild(w);
          const doneW = () => w.remove();
          w.addEventListener('animationend', doneW, { once: true });
          window.setTimeout(doneW, 1150);
        }
      } else {
        const flare = document.createElement('div');
        flare.className = 'brm7-fx-fantomas-flare';
        flare.setAttribute('aria-hidden', 'true');
        flare.style.left = `${c.x}px`;
        flare.style.top = `${c.y}px`;
        flare.innerHTML = '<span>✦</span>';
        document.body.appendChild(flare);
        const doneF = () => flare.remove();
        flare.addEventListener('animationend', doneF, { once: true });
        window.setTimeout(doneF, 1050);
      }
    }
    if (message) toast(message, 'brm-toast-turn', 1600);
    return true;
  }

  // Beta 8.0 — Efeitos exclusivos de Oda Nobunaga & Tomoe Gozen (Tokyo Origin)
  function spawnSakuraPetals(pt, count = 8, spread = 66) {
    if (!pt) return;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.className = 'brm8-fx-sakura-petal';
      petal.setAttribute('aria-hidden', 'true');
      petal.style.left = `${pt.x}px`;
      petal.style.top = `${pt.y}px`;
      document.body.appendChild(petal);
      const angle = (Math.PI * 2 * i) / count + (i % 2) * 0.28;
      const dist = spread + (i % 3) * 16;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + 14;
      const rot = (i % 2 ? 1 : -1) * (200 + i * 35);
      const done = () => petal.remove();
      if (petal.animate) {
        const anim = petal.animate([
          { transform: 'translate(-50%,-50%) scale(.45) rotate(0deg)', opacity: 0.95 },
          { transform: `translate(calc(-50% + ${dx * 0.58}px), calc(-50% + ${dy * 0.45 - 14}px)) scale(1.18) rotate(${rot * 0.55}deg)`, opacity: 1, offset: 0.48 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.6) rotate(${rot}deg)`, opacity: 0 }
        ], { duration: 760 + i * 38, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
        anim.addEventListener('finish', done, { once: true });
        anim.addEventListener('cancel', done, { once: true });
      }
      window.setTimeout(done, 1180);
    }
  }

  function spawnOdaEmbers(pt, count = 7, symbol = '🔥') {
    if (!pt) return;
    for (let i = 0; i < count; i++) {
      const ember = document.createElement('div');
      ember.className = 'brm8-fx-ember';
      ember.setAttribute('aria-hidden', 'true');
      ember.textContent = i % 2 === 0 ? symbol : '✦';
      ember.style.left = `${pt.x}px`;
      ember.style.top = `${pt.y}px`;
      document.body.appendChild(ember);
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const dist = 54 + (i % 3) * 15;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 12;
      const done = () => ember.remove();
      if (ember.animate) {
        const anim = ember.animate([
          { transform: 'translate(-50%,-50%) scale(.35)', opacity: 1 },
          { transform: `translate(calc(-50% + ${dx * 0.6}px), calc(-50% + ${dy * 0.6}px)) scale(1.25)`, opacity: 1, offset: 0.48 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)`, opacity: 0 }
        ], { duration: 680 + i * 35, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
        anim.addEventListener('finish', done, { once: true });
        anim.addEventListener('cancel', done, { once: true });
      }
      window.setTimeout(done, 1080);
    }
  }

  function odaCommandFX(nodeId, message = '', variant = 'command') {
    if (typeof window.playBeta8Sfx === 'function') {
      window.playBeta8Sfx(variant === 'lightning' ? 'oda_lightning' : 'oda_command');
    }
    if (!allowed() || document.hidden) return false;
    heroAbility('oda_nobunaga', nodeId, variant || 'command');
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm8-cell-oda', 1020);
      const kamon = document.createElement('div');
      kamon.className = 'brm8-fx-oda-kamon' + (variant === 'lightning' ? ' is-lightning' : '');
      kamon.setAttribute('aria-hidden', 'true');
      kamon.style.left = `${c.x}px`;
      kamon.style.top = `${c.y}px`;
      kamon.innerHTML = variant === 'lightning' ? '<span>⚡</span>' : (variant === 'sun_moon' ? '<span>☀</span>' : '<span>⚔️</span>');
      document.body.appendChild(kamon);
      const done = () => kamon.remove();
      kamon.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 1150);
      spawnOdaEmbers(c, variant === 'lightning' ? 7 : 5, variant === 'lightning' ? '⚡' : '✦');
      if (variant === 'lightning' || variant === 'sun_moon') {
        areaBurst(nodeId, variant === 'lightning' ? 'blue' : 'gold');
      }
    }
    if (message) toast(message, 'brm-toast-choice', 1600);
    return true;
  }

  function odaDemonKingFX(fromNodeId, targetNodeIds = [], message = '') {
    if (typeof window.playBeta8Sfx === 'function') window.playBeta8Sfx('oda_demon_king');
    if (!allowed() || document.hidden) return false;
    heroAbility('oda_nobunaga', fromNodeId, 'demon_king');
    const nodes = [fromNodeId, ...(Array.isArray(targetNodeIds) ? targetNodeIds : [targetNodeIds])]
      .filter(n => Number.isInteger(n) && n >= 0);
    const seen = new Set();
    nodes.forEach((nid, idx) => {
      if (seen.has(nid)) return;
      seen.add(nid);
      const c = cellCenter(nid);
      if (!c) return;
      window.setTimeout(() => {
        if (c.cell) effectPulseElement(c.cell, 'brm8-cell-oda', 1120);
        const ring = document.createElement('div');
        ring.className = 'brm8-fx-oda-flame-ring';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${c.x}px`;
        ring.style.top = `${c.y}px`;
        document.body.appendChild(ring);
        const done = () => ring.remove();
        ring.addEventListener('animationend', done, { once: true });
        window.setTimeout(done, 1120);
        spawnOdaEmbers(c, 8, '🔥');
        areaBurst(nid, 'red');
      }, idx * 70);
    });
    window.BRMatchedCineFX?.impact?.();
    if (message) toast(message, 'brm-toast-choice', 1700);
    return true;
  }

  function odaTrapSwapFX(nodeA, nodeB, message = '', heroId = 'oda_nobunaga') {
    const isTomoe = heroId === 'tomoe_gozen';
    if (typeof window.playBeta8Sfx === 'function') {
      window.playBeta8Sfx(isTomoe ? 'tomoe_steel' : 'oda_command');
    }
    if (!allowed() || document.hidden) return false;
    const a = Number.isInteger(nodeA) && nodeA >= 0 ? cellCenter(nodeA) : null;
    const b = Number.isInteger(nodeB) && nodeB >= 0 ? cellCenter(nodeB) : null;
    if (a && b && nodeA !== nodeB) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm8-fx-swap-beam' + (isTomoe ? ' is-tomoe' : ''));
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
      line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 860);
    }
    [a, b].forEach(pt => {
      if (!pt) return;
      if (pt.cell) effectPulseElement(pt.cell, isTomoe ? 'brm8-cell-tomoe' : 'brm8-cell-oda', 950);
      if (isTomoe) spawnSakuraPetals(pt, 5, 48);
      else spawnOdaEmbers(pt, 5, '✦');
    });
    if (message) toast(message, 'brm-toast-turn', 1550);
    return true;
  }

  function tomoeOpportunityFX(tomoeNodeId, targetNodeId, message = '🏹 ATAQUE DE OPORTUNIDADE!') {
    if (typeof window.playBeta8Sfx === 'function') window.playBeta8Sfx('tomoe_opportunity');
    if (!allowed() || document.hidden) return false;
    heroAbility('tomoe_gozen', targetNodeId, 'opportunity');
    const from = Number.isInteger(tomoeNodeId) && tomoeNodeId >= 0 ? cellCenter(tomoeNodeId) : null;
    const to = Number.isInteger(targetNodeId) && targetNodeId >= 0 ? cellCenter(targetNodeId) : null;
    if (from && to && tomoeNodeId !== targetNodeId) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'brm8-fx-arrow-beam');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
      line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
      svg.appendChild(line);
      document.body.appendChild(svg);
      window.setTimeout(() => svg.remove(), 660);
      const dx = to.x - from.x, dy = to.y - from.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const proj = document.createElement('div');
      proj.className = 'brm3-proj brm3-proj-sakura brm-strike-tomoe_gozen';
      proj.setAttribute('aria-hidden', 'true');
      proj.style.left = `${from.x}px`;
      proj.style.top = `${from.y}px`;
      document.body.appendChild(proj);
      const doneProj = () => proj.remove();
      if (proj.animate) {
        const anim = proj.animate([
          { transform: `translate(-50%,-50%) rotate(${angle}deg) scale(.7)`, opacity: 0.35 },
          { transform: `translate(calc(-50% + ${dx * 0.55}px), calc(-50% + ${dy * 0.55}px)) rotate(${angle}deg) scale(1.18)`, opacity: 1, offset: 0.5 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${angle}deg) scale(1.3)`, opacity: 0 }
        ], { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
        anim.addEventListener('finish', doneProj, { once: true });
        anim.addEventListener('cancel', doneProj, { once: true });
      }
      window.setTimeout(doneProj, 480);
    }
    if (to) {
      window.setTimeout(() => {
        if (to.cell) effectPulseElement(to.cell, 'brm8-cell-tomoe', 980);
        spawnSakuraPetals(to, 8, 62);
      }, 95);
    }
    if (message) toast(message, 'brm-toast-choice', 1550);
    return true;
  }

  function tomoeSakuraBladeFX(nodeId, message = '', variant = 'steel') {
    if (typeof window.playBeta8Sfx === 'function') {
      window.playBeta8Sfx(variant === 'last_battle' ? 'tomoe_last_battle' : 'tomoe_steel');
    }
    if (!allowed() || document.hidden) return false;
    heroAbility('tomoe_gozen', nodeId, variant || 'steel');
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm8-cell-tomoe', 1050);
      const slash = document.createElement('div');
      slash.className = 'brm8-fx-steel-slash' + (variant === 'last_battle' ? ' is-last-battle' : '');
      slash.setAttribute('aria-hidden', 'true');
      slash.style.left = `${c.x}px`;
      slash.style.top = `${c.y}px`;
      document.body.appendChild(slash);
      const done = () => slash.remove();
      slash.addEventListener('animationend', done, { once: true });
      window.setTimeout(done, 800);
      spawnSakuraPetals(c, variant === 'last_battle' ? 12 : 7, variant === 'last_battle' ? 84 : 60);
      if (variant === 'last_battle') {
        areaBurst(nodeId, 'red');
        window.BRMatchedCineFX?.impact?.();
      }
    }
    if (message) toast(message, variant === 'last_battle' ? 'brm-toast-choice' : 'brm-toast-turn', 1650);
    return true;
  }

  // Beta 9.0 — Efeitos cinematográficos exclusivos Primal (T-Rex, Raptors, Chefe Neandertal & Mulher-Lagarto)
  function spawnPrimalDebris(pt, count = 8, kindClass = '', glyphs = ['◆', '✦', '▲', '•'], radius = 72) {
    if (!pt || !allowed() || document.hidden) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'brm9-fx-debris' + (kindClass ? ' ' + kindClass : '');
      el.setAttribute('aria-hidden', 'true');
      el.textContent = glyphs[i % glyphs.length];
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = radius * (0.55 + Math.random() * 0.65);
      el.style.left = `${pt.x}px`;
      el.style.top = `${pt.y}px`;
      el.style.setProperty('--dx', `${Math.round(Math.cos(ang) * dist)}px`);
      el.style.setProperty('--dy', `${Math.round(Math.sin(ang) * dist)}px`);
      el.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 220)}deg`);
      document.body.appendChild(el);
      window.setTimeout(() => el.remove(), 820);
    }
  }

  function triggerBoardQuake(ms = 490) {
    const bw = document.querySelector('#arena-screen .board-wrapper');
    if (!bw || !allowed()) return;
    bw.classList.remove('brm9-board-quake');
    void bw.offsetWidth;
    bw.classList.add('brm9-board-quake');
    window.setTimeout(() => bw.classList.remove('brm9-board-quake'), ms);
  }

  function spawnPrimalBeam(fromPt, toPt, isLeap = false) {
    if (!fromPt || !toPt || !allowed() || document.hidden) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'brm9-fx-pack-beam' + (isLeap ? ' is-leap' : ''));
    svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', fromPt.x); line.setAttribute('y1', fromPt.y);
    line.setAttribute('x2', toPt.x);   line.setAttribute('y2', toPt.y);
    svg.appendChild(line);
    document.body.appendChild(svg);
    window.setTimeout(() => svg.remove(), 720);
  }

  function brm9TrexFX(nodeId, variant = 'roar', message = '') {
    if (!allowed() || document.hidden) return false;
    heroAbility('t_rex', nodeId, variant);
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm9-cell-trex', 1120);
      if (variant === 'bite') {
        const jaw = document.createElement('div');
        jaw.className = 'brm9-fx-trex-jaw';
        jaw.setAttribute('aria-hidden', 'true');
        jaw.style.left = `${c.x}px`;
        jaw.style.top = `${c.y}px`;
        document.body.appendChild(jaw);
        window.setTimeout(() => jaw.remove(), 680);
        spawnPrimalDebris(c, 9, '', ['🔥', '◆', '▲', '✦'], 82);
        areaBurst(nodeId, 'red');
        triggerBoardQuake(500);
        window.BRMatchedCineFX?.impact?.();
      } else if (variant === 'stomp') {
        const ring = document.createElement('div');
        ring.className = 'brm9-fx-seismic-ring is-stomp';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${c.x}px`;
        ring.style.top = `${c.y}px`;
        document.body.appendChild(ring);
        window.setTimeout(() => ring.remove(), 620);
        spawnPrimalDebris(c, 5, '', ['◆', '•'], 48);
      } else {
        // Rugido Colossal / Tremor Sísmico
        ['', ' is-outer'].forEach(extra => {
          const ring = document.createElement('div');
          ring.className = 'brm9-fx-seismic-ring' + extra;
          ring.setAttribute('aria-hidden', 'true');
          ring.style.left = `${c.x}px`;
          ring.style.top = `${c.y}px`;
          document.body.appendChild(ring);
          window.setTimeout(() => ring.remove(), 1100);
        });
        spawnPrimalDebris(c, 10, '', ['◆', '▲', '✦', '🔥'], 92);
        areaBurst(nodeId, 'red');
        triggerBoardQuake(520);
        window.BRMatchedCineFX?.impact?.();
      }
    }
    if (message) toast(message, variant === 'stomp' ? 'brm-toast-turn' : 'brm-toast-choice', 1600);
    return true;
  }

  function brm9RaptorFX(nodeId, variant = 'pack', message = '', helperNodes = []) {
    if (!allowed() || document.hidden) return false;
    heroAbility('raptors', nodeId, variant);
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm9-cell-raptor', 960);
      const claw = document.createElement('div');
      claw.className = 'brm9-fx-raptor-claw';
      claw.setAttribute('aria-hidden', 'true');
      claw.innerHTML = '<span></span><span></span><span></span>';
      claw.style.left = `${c.x}px`;
      claw.style.top = `${c.y}px`;
      document.body.appendChild(claw);
      window.setTimeout(() => claw.remove(), 640);
      spawnPrimalDebris(c, variant === 'leap' ? 6 : 8, 'is-raptor', ['✦', '╱', '◆', '•'], 66);
      if (Array.isArray(helperNodes) && helperNodes.length) {
        helperNodes.forEach(hid => {
          if (!Number.isInteger(hid) || hid < 0 || hid === nodeId) return;
          const fromPt = cellCenter(hid);
          if (fromPt) {
            spawnPrimalBeam(fromPt, c, variant === 'leap');
            if (fromPt.cell) effectPulseElement(fromPt.cell, 'brm9-cell-raptor', 820);
          }
        });
      }
    }
    if (message) toast(message, 'brm-toast-choice', 1500);
    return true;
  }

  function brm9TrapFX(nodeId, kind = 'set', message = '') {
    if (!allowed() || document.hidden) return false;
    const c = Number.isInteger(nodeId) && nodeId >= 0 ? cellCenter(nodeId) : null;
    if (c) {
      if (c.cell) effectPulseElement(c.cell, 'brm9-cell-trap', 1020);
      if (kind === 'snap') {
        const snap = document.createElement('div');
        snap.className = 'brm9-fx-trap-snap';
        snap.setAttribute('aria-hidden', 'true');
        snap.style.left = `${c.x}px`;
        snap.style.top = `${c.y}px`;
        document.body.appendChild(snap);
        window.setTimeout(() => snap.remove(), 700);
        spawnPrimalDebris(c, 10, 'is-trap', ['💥', '▲', '◆', '✦'], 78);
        areaBurst(nodeId, 'gold');
        triggerBoardQuake(380);
        window.BRMatchedCineFX?.impact?.();
      } else if (kind === 'horn') {
        ['', ' is-second'].forEach(extra => {
          const wave = document.createElement('div');
          wave.className = 'brm9-fx-horn-wave' + extra;
          wave.setAttribute('aria-hidden', 'true');
          wave.style.left = `${c.x}px`;
          wave.style.top = `${c.y}px`;
          document.body.appendChild(wave);
          window.setTimeout(() => wave.remove(), 1120);
        });
        spawnPrimalDebris(c, 7, 'is-trap', ['✦', '◆', '•'], 74);
      } else {
        const ring = document.createElement('div');
        ring.className = 'brm9-fx-trap-ring';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${c.x}px`;
        ring.style.top = `${c.y}px`;
        document.body.appendChild(ring);
        window.setTimeout(() => ring.remove(), 740);
        spawnPrimalDebris(c, 5, 'is-trap', ['◆', '•'], 46);
      }
    }
    if (message) toast(message, kind === 'snap' ? 'brm-toast-choice' : 'brm-toast-turn', 1550);
    return true;
  }

  function brm9InsightFX(nodeId, kind = 'place', message = '', extraNodes = []) {
    if (!allowed() || document.hidden) return false;
    const targets = [];
    if (Number.isInteger(nodeId) && nodeId >= 0) targets.push(nodeId);
    if (Array.isArray(extraNodes)) {
      extraNodes.forEach(nid => { if (Number.isInteger(nid) && nid >= 0 && !targets.includes(nid)) targets.push(nid); });
    }
    targets.forEach((nid, idx) => {
      const c = cellCenter(nid);
      if (!c) return;
      if (c.cell) effectPulseElement(c.cell, 'brm9-cell-lizard', 980);
      if (kind === 'burst') {
        const burst = document.createElement('div');
        burst.className = 'brm9-fx-insight-burst';
        burst.setAttribute('aria-hidden', 'true');
        burst.style.left = `${c.x}px`;
        burst.style.top = `${c.y}px`;
        document.body.appendChild(burst);
        window.setTimeout(() => burst.remove(), 880);
        if (idx === 0) {
          spawnPrimalDebris(c, 10, 'is-lizard', ['✦', '◆', '🌿', '•'], 82);
          areaBurst(nid, 'green');
        }
      } else {
        const ring = document.createElement('div');
        ring.className = 'brm9-fx-insight-ring';
        ring.setAttribute('aria-hidden', 'true');
        ring.style.left = `${c.x}px`;
        ring.style.top = `${c.y}px`;
        document.body.appendChild(ring);
        window.setTimeout(() => ring.remove(), 800);
        spawnPrimalDebris(c, kind === 'heal' ? 7 : 5, 'is-lizard', kind === 'heal' ? ['💚', '✦', '•'] : ['✦', '•'], 54);
      }
    });
    if (message) toast(message, kind === 'burst' ? 'brm-toast-choice' : 'brm-toast-turn', 1550);
    return true;
  }

  window.BRMatchedFX = { draw, syncDiscard, combatStart, combatResult, power, moveUnit, heroAbility, openHelp, closeHelp, turnChange, choicePrompt, cancel, heal, forcedDiscard, exhaust, combatValue, reinforce, simultaneousKO, bloodDrain, fogDrift, vanishFX, transformFX, deduceFX, secretPassage, areaBurst, rageFX, basketFX, doorFX, highGroundFX, bonusAttackFX, goldenReflectFX, helmSwapFX, achillesFuryFX, mirrorShatterFX, wukongCloneFX, yennengaVolleyFX, yennengaShieldFX, houdiniEscapeFX, houdiniReviveFX, houdiniBoostFX, genioWishFX, genioFreedFX, teslaCoilFX, jillGadgetFX, anniePearlsFX, fantomasGoldFX, odaCommandFX, odaDemonKingFX, odaTrapSwapFX, tomoeOpportunityFX, tomoeSakuraBladeFX, brm9TrexFX, brm9RaptorFX, brm9TrapFX, brm9InsightFX };
})();

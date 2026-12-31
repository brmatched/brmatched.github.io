// ============================================================================
// BRMATCHED BETA 9.0 — MOTOR DOS 4 NOVOS HERÓIS (PRIMAL)
// 🦖 T-Rex (Lutadora Grande 2 espaços) • 🦎 Raptors (3 Heróis — Caça em Grupo)
// 🦴 Chefe Neandertal (8 Armadilhas) • 🦎 Mulher-Lagarto (5 Fichas de Percepção)
// Compatível com Solo vs IA, 2 Jogadores (Local), Torre do Destino e Online 24h (v9).
// ============================================================================

const BRM9_HERO_IDS = new Set(['t_rex', 'raptors', 'chefe_neandertal', 'mulher_lagarto']);

function brm9OwnerPlayer(owner) {
  if (!owner) return 1;
  if (typeof fighter1 !== 'undefined' && owner === fighter1) return 1;
  if (typeof fighter2 !== 'undefined' && owner === fighter2) return 2;
  return 1;
}

function brm9EnemyOf(owner) {
  if (typeof fighter1 === 'undefined' || typeof fighter2 === 'undefined') return null;
  return owner === fighter1 ? fighter2 : fighter1;
}

function brm9IsLargeFighter(unit) {
  const u = unit?.obj || unit;
  return Boolean(u && (u.id === 't_rex' || u.isLargeFighter));
}

function brm9IsMultiHero(owner) {
  const o = owner?.owner || owner;
  return Boolean(o && (o.id === 'raptors' || o.multiHero));
}

function brm9IsHeroUnit(piece) {
  if (!piece) return false;
  if (piece.isHero) return true;
  const o = piece.owner || piece.obj?.owner;
  return Boolean(o && o.id === 'raptors');
}

function brm9IsFighterDefeated(owner) {
  if (!owner) return false;
  if (owner.id === 'raptors') {
    const aliveHero = owner.hp > 0 && owner.pos >= 0;
    const aliveRaptors = (owner.sidekicks || []).some(s => s && s.hp > 0 && s.pos >= 0);
    return !aliveHero && !aliveRaptors;
  }
  return owner.hp <= 0;
}

function brm9GetUnitOccupiedNodes(unit) {
  const u = unit?.obj || unit;
  if (!u || u.hp <= 0 || !Number.isInteger(u.pos) || u.pos < 0) return [];
  const out = [u.pos];
  if (brm9IsLargeFighter(u) && Number.isInteger(u.tailPos) && u.tailPos >= 0 && u.tailPos !== u.pos) {
    out.push(u.tailPos);
  }
  return out;
}

function brm9AlliedUnitsOf(owner) {
  if (!owner) return [];
  const out = [];
  if (owner.hp > 0 && owner.pos >= 0) out.push(owner);
  (owner.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  return out;
}

function brm9AliveEnemiesOf(owner) {
  return brm9AlliedUnitsOf(brm9EnemyOf(owner));
}

function brm9GetNodeZones(pos) {
  if (!Number.isInteger(pos) || pos < 0 || typeof BOARD_NODES === 'undefined') return [];
  return BOARD_NODES[pos]?.zones || [];
}

function brm9GetUnitZones(unit) {
  const zones = new Set();
  brm9GetUnitOccupiedNodes(unit).forEach(p => {
    brm9GetNodeZones(p).forEach(z => zones.add(z));
  });
  return [...zones];
}

function brm9UnitSharesZoneWithNode(unit, nodeId) {
  if (!Number.isInteger(nodeId) || nodeId < 0) return false;
  const zN = brm9GetNodeZones(nodeId);
  if (!zN.length) return false;
  return brm9GetUnitZones(unit).some(z => zN.includes(z));
}

function brm9UnitSharesZoneWithUnit(uA, uB) {
  const zA = brm9GetUnitZones(uA);
  const zB = brm9GetUnitZones(uB);
  return zA.some(z => zB.includes(z));
}

function brm9DistanceBetweenUnits(uA, uB) {
  const pA = brm9GetUnitOccupiedNodes(uA);
  const pB = brm9GetUnitOccupiedNodes(uB);
  if (!pA.length || !pB.length) return 999;
  let best = 999;
  for (const a of pA) {
    for (const b of pB) {
      const d = calcDistance(a, b);
      if (d < best) best = d;
    }
  }
  return best;
}

function brm9DistanceUnitToNode(unit, nodeId) {
  const pts = brm9GetUnitOccupiedNodes(unit);
  if (!pts.length || !Number.isInteger(nodeId) || nodeId < 0) return 999;
  let best = 999;
  for (const p of pts) {
    const d = calcDistance(p, nodeId);
    if (d < best) best = d;
  }
  return best;
}

function brm9CanTraverseEdge(unit, fromId, toId) {
  const arena = typeof ARENAS_DATA !== 'undefined' && typeof activeArenaId !== 'undefined' ? ARENAS_DATA[activeArenaId] : null;
  const oneWays = arena?.oneWayEdges;
  if (!Array.isArray(oneWays) || !oneWays.length) return true;
  if (brm9IsLargeFighter(unit)) return true; // T-Rex ignora setas de sentido único!
  for (const [u, v] of oneWays) {
    // Se [u, v] é seta de sentido único u -> v, então NÃO pode andar v -> u!
    if (fromId === v && toId === u) return false;
  }
  return true;
}

function brm9IsMovementLockedGlobal() {
  const f1Lock = typeof fighter1 !== 'undefined' && fighter1?.b9NoLeaveAllTurn;
  const f2Lock = typeof fighter2 !== 'undefined' && fighter2?.b9NoLeaveAllTurn;
  return Boolean(f1Lock || f2Lock);
}

function brm9HealUnit(unit, amount, sourceLabel, pTag) {
  if (!unit || unit.hp <= 0 || amount <= 0) return 0;
  const maxHp = unit.maxHp || unit.owner?.sidekick?.hp || unit.hp;
  const before = unit.hp;
  unit.hp = Math.min(maxHp, unit.hp + amount);
  const rec = Math.max(0, unit.hp - before);
  if (rec > 0) {
    if (unit.pos >= 0) {
      if (typeof spawnFloatingText === 'function') spawnFloatingText(unit.pos, `+${rec} PV`, '#2ed573');
      if (typeof triggerCellAnimation === 'function') triggerCellAnimation(unit.pos, 'heal-anim');
      window.BRMatchedFX?.heal?.(unit.pos, rec);
    }
    if (typeof playSoundEffect === 'function') playSoundEffect('healing.mp3');
    if (sourceLabel && typeof addBattleLog === 'function') {
      addBattleLog(`💚 [${sourceLabel}]: ${unit.name} recuperou +${rec} PV (${before} → ${unit.hp}).`, pTag || 'sys');
    }
  }
  return rec;
}

// ============================================================================
// 1. INICIALIZAÇÃO & MOVIMENTO DE LUTADORA GRANDE (T-REX)
// ============================================================================
function brm9PlaceLargeFighterInitialTail(trex) {
  if (!brm9IsLargeFighter(trex) || !Number.isInteger(trex.pos) || trex.pos < 0) return;
  if (typeof ADJ_LIST === 'undefined' || !Array.isArray(ADJ_LIST[trex.pos])) {
    trex.tailPos = -1;
    return;
  }
  const adjFree = ADJ_LIST[trex.pos].filter(nid => nid !== trex.pos && !isNodeOccupied(nid));
  trex.tailPos = adjFree.length ? adjFree[0] : -1;
}

function brm9MoveLargeFighterTo(trex, destNode, route = null) {
  if (!brm9IsLargeFighter(trex) || !Number.isInteger(destNode) || destNode < 0) return;
  const prevHead = trex.pos;
  const prevTail = trex.tailPos;
  if (destNode === prevHead) return;

  let nextTail = prevHead;
  if (Array.isArray(route) && route.length >= 2) {
    const candidate = route[route.length - 2];
    if (Number.isInteger(candidate) && candidate >= 0 && candidate !== destNode) {
      const occ = getFighterAt(candidate);
      if (!occ || occ.obj === trex) nextTail = candidate;
    }
  } else if (destNode === prevTail && prevHead >= 0) {
    // Girou a cabeça para o espaço da cauda
    nextTail = prevHead;
  } else if (calcDistance(destNode, prevHead) > 1) {
    // Teleporte (ex.: Tremor Primitivo): posiciona cauda em espaço adjacente livre do destino
    const adjFree = (typeof ADJ_LIST !== 'undefined' && Array.isArray(ADJ_LIST[destNode]))
      ? ADJ_LIST[destNode].filter(n => n !== destNode && (!getFighterAt(n) || getFighterAt(n).obj === trex))
      : [];
    nextTail = adjFree.length ? adjFree[0] : -1;
  }

  trex.pos = destNode;
  trex.tailPos = (Number.isInteger(nextTail) && nextTail >= 0 && nextTail !== destNode) ? nextTail : -1;
  if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_stomp');
  window.BRMatchedFX?.brm9TrexFX?.(destNode, 'stomp');
}

// Garante integridade espacial da Lutadora Grande (T-Rex) após qualquer teleporte/troca de outro herói.
function brm9SyncLargeFighterTail(fighter) {
  if (!brm9IsLargeFighter(fighter)) return;
  if (fighter.hp <= 0 || !Number.isInteger(fighter.pos) || fighter.pos < 0) {
    fighter.tailPos = -1;
    return;
  }
  const curTail = fighter.tailPos;
  const tailOcc = (Number.isInteger(curTail) && curTail >= 0) ? getFighterAt(curTail) : null;
  const tailValid = Number.isInteger(curTail) && curTail >= 0 && curTail !== fighter.pos &&
    calcDistance(fighter.pos, curTail) === 1 && (!tailOcc || tailOcc.obj === fighter);
  if (!tailValid) {
    const adjFree = (typeof ADJ_LIST !== 'undefined' && Array.isArray(ADJ_LIST[fighter.pos]))
      ? ADJ_LIST[fighter.pos].filter(n => n !== fighter.pos && (!getFighterAt(n) || getFighterAt(n).obj === fighter))
      : [];
    fighter.tailPos = adjFree.length ? adjFree[0] : -1;
  }
}

// Limpa posição no tabuleiro quando um Raptor (Multi-Herói) ou T-Rex chega a 0 PV.
function brm9OnUnitZeroHp(unit) {
  if (!unit || unit.hp > 0) return;
  const owner = unit.owner || unit;
  if (owner.id === 'raptors' || unit.id === 'raptors') {
    const lastPos = unit.pos;
    if (lastPos >= 0) {
      window.BRMatchedFinalFX?.eliminate?.(lastPos);
      window.BRMatchedPolishFX?.sidekickKO?.(lastPos);
    }
    unit.hp = 0;
    unit.pos = -1;
  } else if (unit.id === 't_rex') {
    unit.tailPos = -1;
  }
}

function brm9InitFighter(fighter) {
  if (!fighter) return;
  fighter.b9NoLeaveAllTurn = false;
  if (fighter.id === 't_rex') {
    fighter.isLargeFighter = true;
    fighter.largeReach = 2;
    fighter.tailPos = -1;
    brm9PlaceLargeFighterInitialTail(fighter);
    fighter.startTurnPos = fighter.pos;
    fighter.startTurnTailPos = fighter.tailPos;
  } else if (fighter.id === 'raptors') {
    fighter.multiHero = true;
    fighter.dialKey = 'raptor1';
    (fighter.sidekicks || []).forEach((s, idx) => {
      if (!s) return;
      s.name = `Raptor ${idx + 2}`;
      s.dialKey = `raptor${idx + 2}`;
      s.isHero = true;
      s.iconImg = `LAYOUT/ICONES DOS HEROIS/raptor${idx + 2}.png`;
    });
  } else if (fighter.id === 'chefe_neandertal') {
    fighter.b9TrapsPool = 8;
    fighter.b9TrapNodes = [];
    (fighter.sidekicks || []).forEach((s, idx) => {
      if (!s) return;
      s.name = `Guerreiro Neandertal ${idx + 1}`;
      s.iconImg = `LAYOUT/ICONES DOS HEROIS/guerreiro${idx + 1}.png`;
    });
  } else if (fighter.id === 'mulher_lagarto') {
    fighter.b9InsightPool = 5;
    fighter.b9InsightNodes = [];
    (fighter.sidekicks || []).forEach(s => {
      if (!s) return;
      s.name = 'Homem-Lagarto';
      s.dialKey = 'homem largato';
      s.iconImg = 'LAYOUT/ICONES DOS HEROIS/homem largato.png';
    });
  }
}

// Rotas legais exclusivas para Lutadora Grande (T-Rex):
// Pode iniciar de `pos` OU `tailPos`, ignora setas de sentido único,
// NÃO usa passagens secretas e não atravessa inimigos (salvo ignoreEnemies).
function brm9GetLargeFighterRoutes(trex, maxDist, playerNum, ignoreEnemies = false) {
  const routes = new Map();
  if (!brm9IsLargeFighter(trex) || maxDist <= 0 || brm9IsMovementLockedGlobal()) return routes;
  if (typeof brm8IsUnitMovementLocked === 'function' && brm8IsUnitMovementLocked(trex)) return routes;

  const starts = brm9GetUnitOccupiedNodes(trex);
  if (!starts.length) return routes;

  const visited = new Map();
  const queue = [];
  for (const s of starts) {
    visited.set(s, 0);
    queue.push({ id: s, d: 0, path: [s] });
  }

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.d >= maxDist) continue;
    const neighbors = (typeof ADJ_LIST !== 'undefined' && Array.isArray(ADJ_LIST[cur.id])) ? ADJ_LIST[cur.id] : [];
    for (const next of neighbors) {
      const occ = getFighterAt(next);
      const isSelf = occ && occ.obj === trex;
      if (occ && !isSelf) {
        const isEnemy = occ.player !== playerNum;
        if (isEnemy && !ignoreEnemies) continue;
        if (isEnemy && ignoreEnemies === 'sidekicks' && brm9IsHeroUnit(occ)) continue;
      }
      const nd = cur.d + 1;
      if (!visited.has(next) || nd < visited.get(next)) {
        visited.set(next, nd);
        const np = cur.path.concat(next);
        queue.push({ id: next, d: nd, path: np });
        // Destino final precisa estar vazio (ou ser o próprio espaço da cauda para girar!)
        if (!occ || isSelf) {
          if (next !== trex.pos) routes.set(next, np);
        }
      }
    }
  }
  return routes;
}

// ============================================================================
// 2. ARMADILHAS (CHEFE NEANDERTAL) & FICHAS DE PERCEPÇÃO (MULHER-LAGARTO)
// ============================================================================
function brm9HasTokenAt(nodeId) {
  for (const f of [typeof fighter1 !== 'undefined' ? fighter1 : null, typeof fighter2 !== 'undefined' ? fighter2 : null]) {
    if (!f) continue;
    if (Array.isArray(f.b9TrapNodes) && f.b9TrapNodes.includes(nodeId)) return true;
    if (Array.isArray(f.fogNodes) && f.fogNodes.includes(nodeId)) return true;
  }
  return false;
}

function brm9GetValidTrapSpaces(neanderOwner) {
  if (!neanderOwner || neanderOwner.id !== 'chefe_neandertal' || neanderOwner.hp <= 0 || neanderOwner.pos < 0) return [];
  if ((neanderOwner.b9TrapsPool || 0) <= 0 || typeof BOARD_NODES === 'undefined') return [];
  return BOARD_NODES.map(n => n.id).filter(nid =>
    brm9UnitSharesZoneWithNode(neanderOwner, nid) &&
    !isNodeOccupied(nid) &&
    !brm9HasTokenAt(nid)
  );
}

function brm9PlaceTrapAt(neanderOwner, nodeId, actorPlayer) {
  if (!neanderOwner || neanderOwner.id !== 'chefe_neandertal') return false;
  if ((neanderOwner.b9TrapsPool || 0) <= 0 || !Number.isInteger(nodeId) || nodeId < 0) return false;
  if (!Array.isArray(neanderOwner.b9TrapNodes)) neanderOwner.b9TrapNodes = [];
  if (neanderOwner.b9TrapNodes.includes(nodeId) || isNodeOccupied(nodeId)) return false;
  neanderOwner.b9TrapsPool--;
  neanderOwner.b9TrapNodes.push(nodeId);
  if (typeof playBeta9Sfx === 'function') playBeta9Sfx('neander_trap_set');
  window.BRMatchedFX?.brm9TrapFX?.(nodeId, 'set');
  if (typeof addBattleLog === 'function') {
    addBattleLog(`🪤 [Mestre das Armadilhas]: Chefe Neandertal armou uma armadilha no espaço #${nodeId + 1} (restam ${neanderOwner.b9TrapsPool}).`, actorPlayer === 1 ? 'p1' : 'p2');
  }
  return true;
}

function brm9ReturnTrapToBox(neanderOwner, nodeId, actorPlayer, reason = '') {
  if (!neanderOwner || !Array.isArray(neanderOwner.b9TrapNodes)) return false;
  const idx = neanderOwner.b9TrapNodes.indexOf(nodeId);
  if (idx < 0) return false;
  neanderOwner.b9TrapNodes.splice(idx, 1);
  neanderOwner.b9TrapsPool = Math.min(8, (neanderOwner.b9TrapsPool || 0) + 1);
  // Habilidade Especial: Sempre que uma armadilha retornar para a caixa, compre 1 carta!
  if (neanderOwner.hp > 0 && typeof drawCard === 'function') {
    drawCard(neanderOwner);
    if (typeof addBattleLog === 'function') {
      addBattleLog(`🃏 [Mestre das Armadilhas]: Armadilha retornou à caixa${reason ? ' (' + reason + ')' : ''} — Chefe Neandertal comprou 1 carta!`, actorPlayer === 1 ? 'p1' : 'p2');
    }
  }
  return true;
}

// Verifica se `movedUnit` pisou numa armadilha do oponente Chefe Neandertal!
// Retorna `true` se pisou (movimento deve parar imediatamente!).
function brm9CheckTrapOnStep(movedUnit, movedOwner, stepNode) {
  if (!movedUnit || !movedOwner || !Number.isInteger(stepNode) || stepNode < 0) return false;
  if (typeof isGameOver !== 'undefined' && isGameOver) return false;
  if (typeof window !== 'undefined' && window._brmOnlineApplyingSnapshot) return false;

  const foe = brm9EnemyOf(movedOwner);
  if (!foe || foe.id !== 'chefe_neandertal' || !Array.isArray(foe.b9TrapNodes)) return false;
  if (!foe.b9TrapNodes.includes(stepNode)) return false;

  const foePlayer = brm9OwnerPlayer(foe);
  if (typeof playBeta9Sfx === 'function') playBeta9Sfx('neander_trap_snap');
  window.BRMatchedFX?.brm9TrapFX?.(stepNode, 'snap', `💥 ARMADILHA ATIVADA! ${movedUnit.name} (-1 PV · Movimento Parado)`);
  if (typeof addBattleLog === 'function') {
    addBattleLog(`💥 [ARMADILHA ATIVADA]: ${movedUnit.name} caiu na armadilha do espaço #${stepNode + 1}! Sofreu 1 de dano e seu movimento parou!`, foePlayer === 1 ? 'p1' : 'p2');
  }
  // Remove armadilha -> volta à caixa -> Chefe Neandertal compra 1 carta
  brm9ReturnTrapToBox(foe, stepNode, foePlayer, 'ativada');
  if (movedUnit.hp > 0) {
    if (typeof v59ApplyDamage === 'function') v59ApplyDamage(movedUnit, 1, 'Armadilha (Chefe Neandertal)', foePlayer);
    else { movedUnit.hp = Math.max(0, movedUnit.hp - 1); if (typeof checkGameWinner === 'function') checkGameWinner(); }
  }
  return true;
}

function brm9PlaceInsightAt(lizardOwner, nodeId, actorPlayer, silent = false) {
  if (!lizardOwner || lizardOwner.id !== 'mulher_lagarto') return false;
  if ((lizardOwner.b9InsightPool || 0) <= 0 || !Number.isInteger(nodeId) || nodeId < 0) return false;
  if (!Array.isArray(lizardOwner.b9InsightNodes)) lizardOwner.b9InsightNodes = [];
  lizardOwner.b9InsightPool--;
  lizardOwner.b9InsightNodes.push(nodeId);
  if (typeof playBeta9Sfx === 'function') playBeta9Sfx('lizard_insight');
  window.BRMatchedFX?.brm9InsightFX?.(nodeId, 'place');
  if (!silent && typeof addBattleLog === 'function') {
    addBattleLog(`🦎 [Instinto Reptiliano]: Ficha de Percepção colocada no espaço #${nodeId + 1} (${lizardOwner.b9InsightNodes.length} no mapa, ${lizardOwner.b9InsightPool} na reserva).`, actorPlayer === 1 ? 'p1' : 'p2');
  }
  return true;
}

function brm9ClearAllInsights(lizardOwner) {
  if (!lizardOwner || lizardOwner.id !== 'mulher_lagarto') return 0;
  const count = Array.isArray(lizardOwner.b9InsightNodes) ? lizardOwner.b9InsightNodes.length : 0;
  lizardOwner.b9InsightNodes = [];
  lizardOwner.b9InsightPool = 5;
  return count;
}

// Intercepta rota de movimento caso o lutador passe por cima de uma Armadilha do Chefe Neandertal!
function brm9ResolvePathTraps(movedUnit, movedOwner, destNode, route) {
  if (!movedUnit || !movedOwner || !Array.isArray(route) || route.length < 2) {
    return { finalDest: destNode, clippedRoute: route, stoppedEarly: false };
  }
  const foe = brm9EnemyOf(movedOwner);
  if (!foe || foe.id !== 'chefe_neandertal' || !Array.isArray(foe.b9TrapNodes) || !foe.b9TrapNodes.length) {
    return { finalDest: destNode, clippedRoute: route, stoppedEarly: false };
  }
  for (let i = 1; i < route.length; i++) {
    const step = route[i];
    if (foe.b9TrapNodes.includes(step)) {
      return {
        finalDest: step,
        clippedRoute: route.slice(0, i + 1),
        stoppedEarly: step !== destNode
      };
    }
  }
  return { finalDest: destNode, clippedRoute: route, stoppedEarly: false };
}

// Hook chamado sempre que QUALQUER unidade se move para `newPos` (por movimento, manobra ou efeito).
function brm9OnUnitMoved(movedUnit, movedOwner, newPos, isPlacementOnly = false) {
  if (!movedUnit || !movedOwner || !Number.isInteger(newPos) || newPos < 0) return false;
  if (typeof gamePhase !== 'undefined' && gamePhase === 'SETUP') return false;
  if (typeof window !== 'undefined' && window._brmOnlineApplyingSnapshot) return false;

  // 1) Checar Armadilha do Chefe Neandertal (só dispara em movimento; posicionamentos/colocações também ativam se pousou nela!)
  const trapped = brm9CheckTrapOnStep(movedUnit, movedOwner, newPos);

  // 2) Passiva Mulher-Lagarto: sempre que Mulher-Lagarto ou Homem-Lagarto se MOVER para um novo espaço,
  // coloca 1 ficha de percepção nesse espaço (se reserva > 0).
  if (!isPlacementOnly && movedOwner.id === 'mulher_lagarto' && movedUnit.hp > 0 && (movedOwner.b9InsightPool || 0) > 0) {
    brm9PlaceInsightAt(movedOwner, newPos, brm9OwnerPlayer(movedOwner));
  }
  return trapped;
}

// ============================================================================
// 3. INÍCIO E FIM DE TURNO BETA 9.0
// ============================================================================
function brm9OnTurnStartAuto(nextFighter) {
  [typeof fighter1 !== 'undefined' ? fighter1 : null, typeof fighter2 !== 'undefined' ? fighter2 : null].forEach(f => {
    if (!f) return;
    f.b9NoLeaveAllTurn = false;
    if (f.id === 't_rex') {
      f.startTurnPos = f.pos;
      f.startTurnTailPos = f.tailPos;
    }
  });
}

function brm9HasPendingTurnStartAbility(nextFighter) {
  if (!nextFighter || nextFighter.hp <= 0) return false;
  if (nextFighter.id === 'chefe_neandertal') {
    return brm9GetValidTrapSpaces(nextFighter).length > 0;
  }
  return false;
}

// Avalia o valor tático de gargalo (chokepoint) de um espaço do mapa para armadilhas do Chefe Neandertal.
function brm9ScoreTrapChokepoint(neanderOwner, nid) {
  const foe = brm9EnemyOf(neanderOwner);
  const foeUnits = brm9AliveEnemiesOf(neanderOwner);
  const guards = (neanderOwner.sidekicks || []).filter(s => s && s.hp > 0 && s.pos >= 0);
  const existingTraps = neanderOwner.b9TrapNodes || [];
  const isHard = (typeof window !== 'undefined' && window.BRMatchedOptions?.getDifficulty?.() === 'hard');

  const dFoeHero = foe && foe.hp > 0 && foe.pos >= 0 ? brm9DistanceUnitToNode(foe, nid) : 4;
  let score = (dFoeHero === 1 ? 86 : (dFoeHero === 2 ? 72 : Math.max(12, 52 - dFoeHero * 7)));

  // 1. Gargalo de caminho mínimo entre o herói inimigo e o Chefe Neandertal (força o oponente a pisar ou desviar!)
  if (foe && foe.hp > 0 && foe.pos >= 0 && neanderOwner.pos >= 0 && typeof calcDistance === 'function') {
    const directDist = calcDistance(foe.pos, neanderOwner.pos);
    const dToNode = calcDistance(foe.pos, nid);
    const dNodeToChief = calcDistance(nid, neanderOwner.pos);
    if (dToNode > 0 && dNodeToChief > 0 && (dToNode + dNodeToChief) === directDist) {
      score += isHard ? 44 : 22; // Diretamente na rota mais curta do inimigo!
    } else if (dToNode > 0 && dNodeToChief > 0 && (dToNode + dNodeToChief) === directDist + 1) {
      score += isHard ? 20 : 10;
    }
  }

  // 2. Centralidade / Ponte no grafo (corredor estreito onde vizinhos não se conectam diretamente)
  const adj = (typeof ADJ_LIST !== 'undefined' && Array.isArray(ADJ_LIST[nid])) ? ADJ_LIST[nid] : [];
  let bridgePairs = 0;
  for (let i = 0; i < adj.length; i++) {
    for (let j = i + 1; j < adj.length; j++) {
      const nbI = ADJ_LIST[adj[i]] || [];
      if (!nbI.includes(adj[j])) bridgePairs++;
    }
  }
  score += Math.min(28, bridgePairs * (isHard ? 6 : 3));
  if (adj.length >= 3) score += isHard ? 10 : 4;

  // 3. Espaço multi-zona (cobre 2+ zonas simultaneamente para Detonação Remota!)
  const zones = brm9GetNodeZones(nid);
  if (zones.length >= 2) score += isHard ? 14 : 6;

  // 4. Sinergia com Guerreiros & Detonação Remota (Remote Detonation) / Devem Ser Destruídos
  const inGuardZone = guards.some(g => brm9UnitSharesZoneWithNode(g, nid));
  const hasRemoteDet = (neanderOwner.hand || []).some(c => c && c.name === 'Remote Detonation');
  const hasDestroyCard = (neanderOwner.hand || []).some(c => c && c.name === 'They Should All Be Destroyed');
  if (inGuardZone) score += hasRemoteDet ? (isHard ? 28 : 14) : (isHard ? 10 : 4);
  if (dFoeHero === 1 && hasDestroyCard) score += isHard ? 22 : 10;

  // 5. Pressiona múltiplos inimigos adjacentes
  const adjFoes = foeUnits.filter(e => brm9DistanceUnitToNode(e, nid) === 1).length;
  if (adjFoes >= 2) score += 20;

  // 6. Evita desperdiçar armadilha colada em outra armadilha em beco sem saída
  const adjTraps = existingTraps.filter(tid => typeof calcDistance === 'function' && calcDistance(tid, nid) === 1).length;
  if (adjTraps > 0 && dFoeHero > 1) score -= isHard ? (adjTraps * 16) : (adjTraps * 8);

  return Math.round(score);
}

function brm9RunTurnStartAbility(nextFighter, actorPlayer, doneFn) {
  if (!nextFighter || nextFighter.id !== 'chefe_neandertal' || nextFighter.hp <= 0) {
    doneFn();
    return false;
  }
  const validNodes = brm9GetValidTrapSpaces(nextFighter);
  if (!validNodes.length) {
    doneFn();
    return false;
  }
  const scored = validNodes.map(nid => ({
    label: `🪤 Armar armadilha no espaço #${nid + 1}`,
    pos: nid,
    score: brm9ScoreTrapChokepoint(nextFighter, nid)
  }));
  scored.push({ label: '⏭️ Não colocar armadilha neste turno', pos: -1, score: 15 });

  v59Choose(scored, actorPlayer, `🦴 MESTRE DAS ARMADILHAS (restam ${nextFighter.b9TrapsPool}/8) — Colocar 1 armadilha na zona do Chefe?`, pick => {
    if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
      brm9PlaceTrapAt(nextFighter, pick.pos, actorPlayer);
      updateArenaUI();
    }
    doneFn();
  });
  return true;
}

// Habilidade Especial da T-Rex: No final do seu turno, compre 1 carta!
function brm9OnTurnEnd(endingFighter, endingPlayer) {
  if (!endingFighter || endingFighter.hp <= 0 || isGameOver) return;
  if (endingFighter.id === 't_rex') {
    drawCard(endingFighter);
    if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_stomp');
    if (typeof addBattleLog === 'function') {
      addBattleLog(`🦖 [T-Rex — Fim do Turno]: T-Rex comprou 1 carta pela sua habilidade especial!`, endingPlayer === 1 ? 'p1' : 'p2');
    }
  }
}

// ============================================================================
// 4. ESQUEMAS BETA 9.0 (Instinto Milenar, Ameaça Iminente, Tremor Primitivo,
//    Ataque Coordenado, Encontrando uma Saída, Chamado da Tribo, Armadilha Ancestral, Astúcia Reptiliana)
// ============================================================================
function brm9ResolveScheme(owner, card, actorPlayer) {
  if (!owner || !card || !BRM9_HERO_IDS.has(owner.id)) return false;
  const pTag = actorPlayer === 1 ? 'p1' : 'p2';
  const finishScheme = () => {
    updateArenaUI();
    if (!checkGameWinner()) {
      if (actionsLeft <= 0) {
        if (typeof checkHandLimitBeforeEndTurn === 'function') checkHandLimitBeforeEndTurn();
      } else if (currentGameMode === 'solo' && activePlayer === 2) {
        aiTimer = setTimeout(runAiTurn, 700);
      }
    }
  };

  // --- 🦖 T-REX: Instinto Milenar (Recupera 1 carta do descarte exceto Instinto Milenar) ---
  if (card.name === '65 Million Years of Gut Instinct') {
    const candidates = owner.discard
      .map((c, idx) => ({ c, idx }))
      .filter(x => x.c && x.c.name !== '65 Million Years of Gut Instinct');
    if (!candidates.length) {
      addBattleLog(`🦖 [Instinto Milenar]: Nenhuma outra carta elegível na pilha de descarte.`, pTag);
      finishScheme();
      return true;
    }
    const opts = candidates.map(x => ({
      label: `🃏 Recuperar [${x.c.titlePt || x.c.name}] (${x.c.type} ${x.c.val || 0})`,
      card: x.c,
      cardOwnerId: owner.id,
      idx: x.idx,
      score: (Number(x.c.val) || 0) * 14 + (Number(x.c.boost) || 0) * 8 + (x.c.name === 'Commanding Impact' ? 35 : 0)
    }));
    v59Choose(opts, actorPlayer, '🦖 INSTINTO MILENAR — Escolha 1 carta do descarte para voltar à sua mão:', pick => {
      const i = Number.isInteger(pick?.idx) ? pick.idx : candidates[0].idx;
      if (i >= 0 && i < owner.discard.length) {
        const rec = owner.discard.splice(i, 1)[0];
        owner.hand.push(rec);
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_roar');
        window.BRMatchedFX?.brm9TrexFX?.(owner.pos, 'roar');
        addBattleLog(`🦖 [Instinto Milenar]: T-Rex recuperou [${rec.titlePt || rec.name}] do descarte!`, pTag);
      }
      finishScheme();
    });
    return true;
  }

  // --- 🦖 T-REX: Ameaça Iminente (Move T-Rex até 1 espaço + Compra 1 + Ganha 1 ação) ---
  if (card.name === 'Closer Than She Appears') {
    const routes = brm9GetLargeFighterRoutes(owner, 1, actorPlayer, false);
    const validIds = [...routes.keys()];
    const afterMove = () => {
      if (!isGameOver) drawCard(owner);
      if (!isGameOver) {
        actionsLeft++;
        addBattleLog(`🦖 [Ameaça Iminente]: T-Rex comprou 1 carta e ganhou +1 ação!`, pTag);
      }
      finishScheme();
    };
    if (!validIds.length || brm9IsMovementLockedGlobal()) {
      afterMove();
      return true;
    }
    const foe = brm9EnemyOf(owner);
    const opts = validIds.map(nid => ({
      label: `🦖 Avançar T-Rex para espaço #${nid + 1}`,
      pos: nid,
      score: foe && foe.pos >= 0 ? Math.max(10, 100 - brm9DistanceUnitToNode(foe, nid) * 20) : 50
    }));
    opts.push({ label: '🛑 Permanecer no mesmo espaço', pos: -1, score: 15 });
    v59Choose(opts, actorPlayer, '🦖 AMEAÇA IMINENTE — Mova o T-Rex até 1 espaço:', pick => {
      if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
        brm9MoveLargeFighterTo(owner, pick.pos, routes.get(pick.pos));
        brm9OnUnitMoved(owner, owner, owner.pos);
        if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
      }
      afterMove();
    });
    return true;
  }

  // --- 🦖 T-REX: Tremor Primitivo (Coloca T-Rex em qualquer espaço da sua zona + oponente adjacente descarta 1 aleatória) ---
  if (card.name === 'Ripples in the Water') {
    const myZones = brm9GetUnitZones(owner);
    const validIds = (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
      .filter(n => n.zones.some(z => myZones.includes(z)) && (!getFighterAt(n.id) || getFighterAt(n.id).obj === owner))
      .map(n => n.id);
    const foe = brm9EnemyOf(owner);
    const applyDiscard = () => {
      const adjEnemies = brm9AliveEnemiesOf(owner).filter(e => brm9DistanceBetweenUnits(owner, e) === 1);
      if (adjEnemies.length > 0 && foe && foe.hand.length > 0) {
        const disc = typeof brmDiscardRandomFromVictim === 'function'
          ? brmDiscardRandomFromVictim(foe)
          : (() => { const rIdx = Math.floor(Math.random() * foe.hand.length); const c = foe.hand.splice(rIdx, 1)[0]; foe.discard.push(c); return c; })();
        window.BRMatchedFX?.forcedDiscard?.(foe, fighter1, fighter2);
        addBattleLog(`🦖 [Tremor Primitivo]: ${foe.name} estava adjacente ao T-Rex e descartou [${disc?.titlePt || disc?.name || '1 carta'}] aleatoriamente!`, pTag);
      }
      finishScheme();
    };
    if (!validIds.length || brm9IsMovementLockedGlobal()) {
      applyDiscard();
      return true;
    }
    const opts = validIds.map(nid => {
      const d = foe && foe.pos >= 0 ? brm9DistanceUnitToNode(foe, nid) : 3;
      return { label: `🦖 Colocar T-Rex no espaço #${nid + 1}`, pos: nid, score: d === 1 ? 110 : Math.max(10, 70 - d * 12) };
    });
    v59Choose(opts, actorPlayer, '🦖 TREMOR PRIMITIVO — Coloque o T-Rex em qualquer espaço da sua zona:', pick => {
      if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
        brm9MoveLargeFighterTo(owner, pick.pos, null);
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_roar');
        window.BRMatchedFX?.brm9TrexFX?.(owner.pos, 'roar', '🦖 TREMOR PRIMITIVO!');
        brm9OnUnitMoved(owner, owner, owner.pos, true);
        if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
      }
      applyDiscard();
    });
    return true;
  }

  // --- 🦎 RAPTORS: Ataque Coordenado (Escolhe 1 Raptor; coloca os outros em qualquer espaço da zona dele) ---
  if (card.name === 'Coordinated Attack Pattern') {
    const alive = brm9AlliedUnitsOf(owner);
    if (alive.length <= 1) {
      addBattleLog(`🦎 [Ataque Coordenado]: Apenas 1 Raptor vivo — nenhum outro para reposicionar.`, pTag);
      finishScheme();
      return true;
    }
    const foe = brm9EnemyOf(owner);
    const anchorOpts = alive.map(r => {
      const d = foe && foe.pos >= 0 ? brm9DistanceBetweenUnits(r, foe) : 3;
      return { label: `🦎 Escolher ${r.name} (espaço #${r.pos + 1}) como âncora`, anchor: r, score: Math.max(10, 100 - d * 15) };
    });
    v59Choose(anchorOpts, actorPlayer, '🦎 ATAQUE COORDENADO — Escolha o Raptor âncora:', anchorPick => {
      const anchor = anchorPick?.anchor || alive[0];
      const others = alive.filter(r => r !== anchor);
      const anchorZones = brm9GetUnitZones(anchor);
      let idx = 0;
      const placeNext = () => {
        if (idx >= others.length || isGameOver) {
          if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_pack');
          finishScheme();
          return;
        }
        const rap = others[idx++];
        const freeInZone = (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
          .filter(n => n.zones.some(z => anchorZones.includes(z)) && !isNodeOccupied(n.id))
          .map(n => n.id);
        if (!freeInZone.length || brm9IsMovementLockedGlobal()) { placeNext(); return; }
        const opts = freeInZone.map(nid => ({
          label: `🦎 Colocar ${rap.name} no espaço #${nid + 1}`,
          pos: nid,
          score: foe && foe.pos >= 0 ? (brm9DistanceUnitToNode(foe, nid) === 1 ? 120 : Math.max(10, 80 - brm9DistanceUnitToNode(foe, nid) * 14)) : 50
        }));
        opts.push({ label: `🛑 Manter ${rap.name} onde está`, pos: -1, score: 10 });
        v59Choose(opts, actorPlayer, `🦎 ATAQUE COORDENADO — Onde colocar ${rap.name} na zona de ${anchor.name}?`, p => {
          if (p && Number.isInteger(p.pos) && p.pos >= 0) {
            const fromPos = rap.pos;
            rap.pos = p.pos;
            if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_leap');
            window.BRMatchedFX?.brm9RaptorFX?.(rap.pos, 'leap', '🦎 ATAQUE COORDENADO!', [fromPos]);
            brm9OnUnitMoved(rap, owner, rap.pos, true);
            if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
          }
          placeNext();
        });
      };
      placeNext();
    });
    return true;
  }

  // --- 🦎 RAPTORS: Encontrando uma Saída (Move cada Raptor até 3 espaços atravessando inimigos + Ganha 1 ação) ---
  if (card.name === 'Working Things Out') {
    if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_pack');
    actionsLeft++;
    addBattleLog(`🦎 [Encontrando uma Saída]: Raptors ganharam +1 ação e podem mover cada Raptor até 3 espaços através de inimigos!`, pTag);
    brm9AlliedUnitsOf(owner).forEach(r => {
      postCombatQueue.push({
        unit: { player: actorPlayer, obj: r, isHero: true, owner },
        dist: 3,
        ignoreEnemies: true,
        controllerPlayer: actorPlayer
      });
    });
    if (postCombatQueue.length > 0) {
      processNextPostCombatMove();
    } else {
      finishScheme();
    }
    return true;
  }

  // --- 🦴 CHEFE NEANDERTAL: Chamado da Tribo (Escolha 2 de 3: até 3 armadilhas / reviver Guerreiros na zona / comprar 2) ---
  if (card.name === 'Call for Backup') {
    const deadSk = (owner.sidekicks || []).filter(s => s && s.hp <= 0);
    const canTrap = brm9GetValidTrapSpaces(owner).length > 0;
    const opts = [
      { label: '🪤 Colocar até 3 armadilhas + 🃏 Comprar 2 cartas', pair: ['traps', 'draw'], score: (canTrap ? 48 : 8) + 46 },
      { label: '🪤 Colocar até 3 armadilhas + 🏹 Reviver Guerreiros Neandertais', pair: ['traps', 'revive'], score: (canTrap ? 45 : 8) + deadSk.length * 32 },
      { label: '🏹 Reviver Guerreiros Neandertais + 🃏 Comprar 2 cartas', pair: ['revive', 'draw'], score: deadSk.length * 34 + 48 }
    ];
    v59Choose(opts, actorPlayer, '🦴 CHAMADO DA TRIBO — Escolha 2 opções diferentes:', pick => {
      const pair = pick?.pair || ['traps', 'draw'];
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('neander_horn');
      window.BRMatchedFX?.brm9TrapFX?.(owner.pos, 'horn', '🦴 CHAMADO DA TRIBO!');
      if (pair.includes('draw')) {
        drawCard(owner);
        if (!isGameOver) drawCard(owner);
        addBattleLog(`🃏 [Chamado da Tribo]: Chefe Neandertal comprou 2 cartas!`, pTag);
      }
      if (pair.includes('revive') && !isGameOver) {
        let revived = 0;
        const zoneFree = () => (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
          .filter(n => brm9UnitSharesZoneWithNode(owner, n.id) && !isNodeOccupied(n.id))
          .map(n => n.id);
        for (const sk of (owner.sidekicks || [])) {
          if (sk && sk.hp <= 0) {
            const free = zoneFree();
            if (!free.length) break;
            sk.hp = sk.maxHp || 1;
            sk.pos = free[0];
            revived++;
          }
        }
        if (revived > 0) addBattleLog(`🏹 [Chamado da Tribo]: ${revived} Guerreiro(s) Neandertal(is) retornaram à zona do Chefe!`, pTag);
      }
      if (pair.includes('traps') && !isGameOver) {
        let left = 3;
        const foe = brm9EnemyOf(owner);
        const placeOne = () => {
          const valid = brm9GetValidTrapSpaces(owner);
          if (left <= 0 || !valid.length || isGameOver) { finishScheme(); return; }
          left--;
          const tOpts = valid.map(nid => ({
            label: `🪤 Armadilha no espaço #${nid + 1}`,
            pos: nid,
            score: foe && foe.pos >= 0 ? Math.max(10, 95 - brm9DistanceUnitToNode(foe, nid) * 14) : 45
          }));
          tOpts.push({ label: '🛑 Parar de colocar armadilhas', pos: -1, score: 5 });
          v59Choose(tOpts, actorPlayer, `🦴 CHAMADO DA TRIBO — Colocar armadilha (${3 - left}/3):`, tp => {
            if (tp && Number.isInteger(tp.pos) && tp.pos >= 0) {
              brm9PlaceTrapAt(owner, tp.pos, actorPlayer);
              placeOne();
            } else {
              finishScheme();
            }
          });
        };
        placeOne();
        return;
      }
      finishScheme();
    });
    return true;
  }

  // --- 🦴 CHEFE NEANDERTAL: Armadilha Ancestral (Remote Detonation) ---
  if (card.name === 'Remote Detonation') {
    const aliveGuards = (owner.sidekicks || []).filter(s => s && s.hp > 0 && s.pos >= 0);
    const eligibleTraps = (owner.b9TrapNodes || []).filter(tid =>
      aliveGuards.some(g => brm9UnitSharesZoneWithNode(g, tid))
    );
    if (!eligibleTraps.length) {
      addBattleLog(`🪤 [Armadilha Ancestral]: Nenhuma armadilha na mesma zona de um Guerreiro Neandertal.`, pTag);
      finishScheme();
      return true;
    }
    const opts = eligibleTraps.map(tid => {
      const hits = brm9AliveEnemiesOf(owner).filter(e => brm9DistanceUnitToNode(e, tid) === 1);
      return { label: `💥 Detonar armadilha #${tid + 1} (${hits.length} inimigo(s) adjacente(s))`, tid, score: 30 + hits.length * 55 };
    });
    v59Choose(opts, actorPlayer, '🪤 ARMADILHA ANCESTRAL — Escolha uma armadilha na zona de um Guerreiro:', pick => {
      const tid = Number.isInteger(pick?.tid) ? pick.tid : eligibleTraps[0];
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('neander_trap_snap');
      window.BRMatchedFX?.brm9TrapFX?.(tid, 'snap', '💥 ARMADILHA ANCESTRAL DETONADA!');
      const victims = brm9AliveEnemiesOf(owner).filter(e => brm9DistanceUnitToNode(e, tid) === 1);
      victims.forEach(v => {
        if (v.hp > 0) v59ApplyDamage(v, 1, 'Armadilha Ancestral', actorPlayer);
      });
      brm9ReturnTrapToBox(owner, tid, actorPlayer, 'Armadilha Ancestral');
      addBattleLog(`💥 [Armadilha Ancestral]: Armadilha #${tid + 1} detonada (${victims.length} atingido(s)) e devolvida à caixa!`, pTag);
      finishScheme();
    });
    return true;
  }

  // --- 🦎 MULHER-LAGARTO: Astúcia Reptiliana (Compre 2 + Ficha no espaço do Homem-Lagarto + Ganhe 1 ação) ---
  if (card.name === 'The Future Ex-Mrs. Malcolm') {
    drawCard(owner);
    if (!isGameOver) drawCard(owner);
    const sidekick = (owner.sidekicks || []).find(s => s && s.hp > 0 && s.pos >= 0);
    if (sidekick && !isGameOver) {
      brm9PlaceInsightAt(owner, sidekick.pos, actorPlayer);
    }
    if (!isGameOver) {
      actionsLeft++;
      addBattleLog(`🦎 [Astúcia Reptiliana]: Comprou 2 cartas, deixou ficha no espaço do Homem-Lagarto e ganhou +1 ação!`, pTag);
    }
    finishScheme();
    return true;
  }

  return false;
}

// ============================================================================
// 5. ESCOLHAS INSTANTÂNEAS & EFEITOS INSTANTÂNEOS BETA 9.0
// ============================================================================
function brm9CheckImmediateChoices(card, defCardUsed, owner, enemyOwner, continueFn) {
  // 🦎 Raptors — ISCA (Decoy, Defesa): INSTANTÂNEO: Escolha outro Raptor vivo e coloque-o adjacente ao atacante!
  if (defCardUsed && defCardUsed.name === 'Decoy' && !defCardUsed._b9DecoyChecked) {
    const defUnit = tempTarget?.obj;
    const atkUnit = tempAttacker?.obj;
    const defPlayer = tempTarget?.player || (activePlayer === 1 ? 2 : 1);
    const otherRaptors = brm9AlliedUnitsOf(enemyOwner).filter(r => r !== defUnit);
    if (otherRaptors.length > 0 && atkUnit && atkUnit.pos >= 0 && !brm9IsMovementLockedGlobal()) {
      const adjFree = (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
        .filter(n => brm9DistanceUnitToNode(atkUnit, n.id) === 1 && !isNodeOccupied(n.id))
        .map(n => n.id);
      if (adjFree.length > 0) {
        // No modo Online, se o defensor (Raptors) for o jogador remoto, delega a escolha para o PC dele!
        if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && defPlayer !== onlineMySeat) {
          pendingAttackCard = card;
          pendingDefenseCard = defCardUsed;
          pendingOnlineEffect = {
            type: 'B9_RAPTOR_DECOY',
            controllerPlayer: defPlayer,
            atkName: atkUnit.name,
            adjFree
          };
          interactionState = 'ONLINE_DEFENDER_COMBAT_CHOICE';
          setBannerLog(`🦎 Isca: aguardando ${enemyOwner.name} escolher outro Raptor (Online)...`, 'sys', true);
          updateArenaUI();
          return true;
        }
        defCardUsed._b9DecoyChecked = true;
        const doChoice = () => {
          const opts = [];
          for (const r of otherRaptors) {
            for (const nid of adjFree) {
              opts.push({ label: `🦎 Colocar ${r.name} no espaço #${nid + 1} (adjacente ao atacante)`, raptor: r, pos: nid, score: 85 });
            }
          }
          opts.push({ label: '🛑 Não mover outro Raptor', raptor: null, pos: -1, score: 20 });
          v59Choose(opts, defPlayer, '🦎 ISCA (INSTANTÂNEO) — Colocar outro Raptor adjacente ao atacante?', pick => {
            if (pick?.raptor && Number.isInteger(pick.pos) && pick.pos >= 0) {
              const fromPos = pick.raptor.pos;
              pick.raptor.pos = pick.pos;
              if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_leap');
              window.BRMatchedFX?.brm9RaptorFX?.(pick.pos, 'leap', `🦎 ISCA! ${pick.raptor.name} saltou para o cerco!`, [fromPos]);
              addBattleLog(`🦎 [Isca]: ${pick.raptor.name} saltou para o espaço #${pick.pos + 1} adjacente a ${atkUnit.name}!`, defPlayer === 1 ? 'p1' : 'p2');
              brm9OnUnitMoved(pick.raptor, enemyOwner, pick.pos, true);
              if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
              updateArenaUI();
            }
            continueFn();
          });
        };
        if (typeof brmRevealCardsBeforeCombatChoice === 'function') {
          brmRevealCardsBeforeCombatChoice(card, defCardUsed, 'Isca', doChoice);
        } else doChoice();
        return true;
      }
    }
    defCardUsed._b9DecoyChecked = true;
  }
  return false;
}

function brm9ApplyPreCancel(ctx) {
  const { owner, enemyOwner, card, defCardUsed } = ctx;

  // Defensor resolve INSTANTÂNEO primeiro (se não foi cancelado):
  if (defCardUsed && !ctx.defFeinted) {
    // 🦖 T-Rex: Rugido Aterrorizante — até o fim do turno, lutadores não podem sair dos seus espaços
    if (defCardUsed.name === 'Terrifying Roar') {
      enemyOwner.b9NoLeaveAllTurn = true;
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_roar');
      window.BRMatchedFX?.brm9TrexFX?.(enemyOwner.pos, 'roar', '🦖 RUGIDO ATERRORIZANTE! Lutadores travados!');
      ctx.visualLogs.push('Defesa: Rugido Aterrorizante — nenhum lutador pode sair do espaço neste turno!');
      ctx.defEffectNotes.push('trava todos os lutadores neste turno');
    }
    // 🦎 Mulher-Lagarto: Herdeira da Terra — Compra 1, cura 1 por ficha de percepção e retira todas!
    if (defCardUsed.name === 'Woman Inherits the Earth') {
      drawCard(enemyOwner);
      const tokenNodes = [...(enemyOwner.b9InsightNodes || [])];
      const tokens = brm9ClearAllInsights(enemyOwner);
      if (tokens > 0 && enemyOwner.hp > 0) {
        brm9HealUnit(enemyOwner, tokens, 'Herdeira da Terra', brm9OwnerPlayer(enemyOwner) === 1 ? 'p1' : 'p2');
      }
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('lizard_burst');
      window.BRMatchedFX?.brm9InsightFX?.(enemyOwner.pos, 'burst', `💚 HERDEIRA DA TERRA! (+1 carta · +${tokens} PV)`, tokenNodes);
      ctx.visualLogs.push(`Defesa: Herdeira da Terra (+1 carta, +${tokens} PV, fichas devolvidas)!`);
      ctx.defEffectNotes.push(`comprou 1, curou ${tokens} PV`);
    }
  }

  // Atacante resolve INSTANTÂNEO depois (se não foi cancelado):
  if (card && !ctx.atkFeinted) {
    if (card.name === 'Terrifying Roar') {
      owner.b9NoLeaveAllTurn = true;
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_roar');
      window.BRMatchedFX?.brm9TrexFX?.(owner.pos, 'roar', '🦖 RUGIDO ATERRORIZANTE! Lutadores travados!');
      ctx.visualLogs.push('Ataque: Rugido Aterrorizante — nenhum lutador pode sair do espaço neste turno!');
      ctx.atkEffectNotes.push('trava todos os lutadores neste turno');
    }
    if (card.name === 'Woman Inherits the Earth') {
      drawCard(owner);
      const tokenNodes = [...(owner.b9InsightNodes || [])];
      const tokens = brm9ClearAllInsights(owner);
      if (tokens > 0 && owner.hp > 0) {
        brm9HealUnit(owner, tokens, 'Herdeira da Terra', brm9OwnerPlayer(owner) === 1 ? 'p1' : 'p2');
      }
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('lizard_burst');
      window.BRMatchedFX?.brm9InsightFX?.(owner.pos, 'burst', `💚 HERDEIRA DA TERRA! (+1 carta · +${tokens} PV)`, tokenNodes);
      ctx.visualLogs.push(`Ataque: Herdeira da Terra (+1 carta, +${tokens} PV, fichas devolvidas)!`);
      ctx.atkEffectNotes.push(`comprou 1, curou ${tokens} PV`);
    }
  }
}

// ============================================================================
// 6. CÁLCULO DE COMBATE (DURANTE O COMBATE + PASSIVA CAÇA EM GRUPO)
// ============================================================================
// Fase DURANTE O COMBATE — Reforço na DEFESA (T-Rex: Fúria Crescente & Devastação na defesa!)
function brm9CheckDuringCombatDefBoost(card, defCardUsed, owner, defender, defFeinted, continueFn) {
  if (!defCardUsed || !defCardUsed.canBoostDef || defFeinted || defCardUsed._b9DefBoostChecked) return false;
  if (!defender || !Array.isArray(defender.hand) || defender.hand.length === 0) return false;
  const defPlayer = brm9OwnerPlayer(defender);
  // No modo Online, se o defensor for o jogador remoto (com mão mascarada), delega a escolha para o PC dele!
  if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && defPlayer !== onlineMySeat) {
    pendingAttackCard = card;
    pendingDefenseCard = defCardUsed;
    pendingOnlineEffect = {
      type: 'B9_TREX_DEF_BOOST',
      controllerPlayer: defPlayer,
      attackVal: Number(card?.val) || 0,
      defVal: Number(defCardUsed.val) || 0,
      cardName: defCardUsed.titlePt || defCardUsed.name
    };
    interactionState = 'ONLINE_DEFENDER_COMBAT_CHOICE';
    setBannerLog(`⚡ ${defCardUsed.titlePt || defCardUsed.name}: aguardando ${defender.name} decidir reforço na defesa (Online)...`, 'sys', true);
    updateArenaUI();
    return true;
  }
  defCardUsed._b9DefBoostChecked = true;
  const doChoice = () => {
    const atkVal = Number(card?.val) || 0;
    const baseDef = Number(defCardUsed.val) || 0;
    const opts = defender.hand.map((c, idx) => {
      const bVal = Number(c.boost) || 0;
      const wouldWin = (baseDef + bVal) >= atkVal;
      const score = wouldWin ? (80 + bVal * 10 - (Number(c.val) || 0) * 5) : (bVal * 8);
      return {
        label: `⚡ Reforçar com [${c.titlePt || c.name}] (+${bVal})`,
        card: c,
        cardOwnerId: defender.id,
        idx,
        score
      };
    });
    opts.push({ label: '⏭️ Não reforçar a defesa', idx: -1, score: baseDef >= atkVal ? 95 : 22 });
    v59Choose(opts, defPlayer, `⚡ REFORÇAR DEFESA (${defCardUsed.titlePt || defCardUsed.name}) — Descartar 1 carta para somar o reforço?`, pick => {
      if (pick && Number.isInteger(pick.idx) && pick.idx >= 0 && pick.idx < defender.hand.length) {
        const bCard = defender.hand.splice(pick.idx, 1)[0];
        defender.discard.push(bCard);
        const bVal = Number(bCard.boost) || 0;
        defCardUsed._b9DefBoostVal = bVal;
        defCardUsed._b9DefBoostName = bCard.titlePt || bCard.name;
        if (typeof playSoundEffect === 'function') playSoundEffect('boost.mp3', 740, 'triangle', 0.15);
        if (typeof addBattleLog === 'function') {
          addBattleLog(`⚡ [${defCardUsed.titlePt || defCardUsed.name}]: ${defender.name} reforçou a defesa com [${bCard.titlePt || bCard.name}] (+${bVal})!`, defPlayer === 1 ? 'p1' : 'p2');
        }
        updateArenaUI();
      }
      continueFn();
    });
  };
  if (typeof brmRevealCardsBeforeCombatChoice === 'function') {
    brmRevealCardsBeforeCombatChoice(card, defCardUsed, defCardUsed.titlePt || defCardUsed.name, doChoice);
  } else doChoice();
  return true;
}

function brm9ApplyCombatCalculation(ctx) {
  const { owner, enemyOwner, card, defCardUsed, atkFeinted, defFeinted, tempAttacker: atk, tempTarget: def } = ctx;
  const atkUnit = atk?.obj;
  const defUnit = def?.obj;

  // --- DURANTE O COMBATE DO DEFENSOR ---
  if (defCardUsed && !defFeinted) {
    if (Number(defCardUsed._b9DefBoostVal) > 0) {
      const bv = Number(defCardUsed._b9DefBoostVal);
      ctx.defPower += bv;
      ctx.visualLogs.push(`Defesa: Reforço com [${defCardUsed._b9DefBoostName || 'carta'}] (+${bv})!`);
      ctx.defEffectNotes.push(`reforçado com [${defCardUsed._b9DefBoostName || 'carta'}] (+${bv})`);
    }
    // 🦖 T-Rex: Avanço Decisivo (3 -> 5 se começou turno em espaço diferente)
    if (defCardUsed.name === 'Momentous Shift' && enemyOwner.id === 't_rex') {
      if (defUnit && (defUnit.pos !== defUnit.startTurnPos || defUnit.tailPos !== defUnit.startTurnTailPos)) {
        ctx.defPower += Math.max(0, 5 - (Number(defCardUsed.val) || 0));
        ctx.visualLogs.push('Defesa: Avanço Decisivo → Valor 5!');
        ctx.defEffectNotes.push('moveu-se no turno: valor 5');
      }
    }
    // 🦎 Mulher-Lagarto: Poder da Sabedoria (valor = nº de cartas na mão!)
    if (defCardUsed.name === "I Think We're Back in Business") {
      ctx.defPower = enemyOwner.hand.length;
      ctx.visualLogs.push(`Defesa: Poder da Sabedoria → Valor ${ctx.defPower} (${enemyOwner.hand.length} cartas na mão)!`);
      ctx.defEffectNotes.push(`valor = ${ctx.defPower} cartas na mão`);
    }
    // 🦎 Mulher-Lagarto: Desafio da Matriarca (1 -> 4 contra Herói)
    if (defCardUsed.name === 'Sexism in Survival Situations' && brm9IsHeroUnit(atk)) {
      ctx.defPower += Math.max(0, 4 - (Number(defCardUsed.val) || 0));
      ctx.visualLogs.push('Defesa: Desafio da Matriarca (vs Herói) → Valor 4!');
      ctx.defEffectNotes.push('contra herói: valor 4');
    }
  }

  // --- DURANTE O COMBATE DO ATACANTE ---
  if (card && !atkFeinted) {
    // 🦖 T-Rex: Força Colossal (Ignore valor da carta do oponente!)
    if (card.name === '15000 Pounds of Muscle' && defCardUsed) {
      ctx.defPower = 0;
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_bite');
      window.BRMatchedFX?.brm9TrexFX?.(defUnit?.pos ?? atkUnit?.pos, 'bite', '🦖 FORÇA COLOSSAL! Defesa ignorada!');
      ctx.visualLogs.push('Ataque: Força Colossal — valor da carta oponente IGNORADO!');
      ctx.atkEffectNotes.push('ignorou valor da defesa');
    }
    // 🦖 T-Rex: Avanço Decisivo (3 -> 5 se começou turno em espaço diferente)
    if (card.name === 'Momentous Shift' && owner.id === 't_rex') {
      if (atkUnit && (atkUnit.pos !== atkUnit.startTurnPos || atkUnit.tailPos !== atkUnit.startTurnTailPos)) {
        ctx.atkPower += Math.max(0, 5 - (Number(card.val) || 0));
        ctx.visualLogs.push('Ataque: Avanço Decisivo → Valor 5!');
        ctx.atkEffectNotes.push('moveu-se no turno: valor 5');
      }
    }
    // 🦎 Raptors: Emboscada (Adversário descarta 1 aleatória e soma boost dela!)
    if (card.name === 'Ambush' && enemyOwner.hand.length > 0) {
      let disc = null;
      const resolved = card._onlineRandomDiscardResolved;
      if (resolved && resolved.card && Number.isInteger(resolved.index)) {
        disc = resolved.card;
        if (resolved.index >= 0 && resolved.index < enemyOwner.hand.length) enemyOwner.hand.splice(resolved.index, 1);
        else if (enemyOwner.hand.length) enemyOwner.hand.pop();
        enemyOwner.discard.push(disc);
        if (typeof brmOnlineQueueOpponentOp === 'function') {
          brmOnlineQueueOpponentOp({ type: 'discardIndex', index: resolved.index, alreadyInDiscard: true, cardName: disc.name });
        }
      } else if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && enemyOwner.hand.some(c => c && c.hidden) && typeof brmDiscardRandomFromVictim === 'function') {
        disc = brmDiscardRandomFromVictim(enemyOwner);
      } else {
        const rIdx = Math.floor(Math.random() * enemyOwner.hand.length);
        disc = enemyOwner.hand.splice(rIdx, 1)[0];
        enemyOwner.discard.push(disc);
      }
      delete card._onlineRandomDiscardResolved;
      const bVal = Number(disc?.boost) || 0;
      ctx.atkPower += bVal;
      window.BRMatchedFX?.forcedDiscard?.(enemyOwner, fighter1, fighter2);
      ctx.visualLogs.push(`Ataque: Emboscada descartou [${disc?.titlePt || disc?.name || 'carta'}] (+${bVal} reforço)!`);
      ctx.atkEffectNotes.push(`+${bVal} de [${disc?.titlePt || disc?.name || 'carta'}]`);
    }
    // 🦴 Chefe Neandertal: Flecha de Abertura (1ª ação do turno → Valor 5!)
    if (card.name === 'Shoot Her!' && (owner.b5ActionsTakenThisTurn || 0) <= 1) {
      ctx.atkPower += Math.max(0, 5 - (Number(card.val) || 0));
      ctx.visualLogs.push('Ataque: Flecha de Abertura (1ª ação) → Valor 5!');
      ctx.atkEffectNotes.push('1ª ação: valor 5');
    }
    // 🦴 Chefe Neandertal: Caçada Implacável (+1 por armadilha adjacente ao defensor)
    if (card.name === 'They Should All Be Destroyed' && defUnit) {
      const adjTraps = (owner.b9TrapNodes || []).filter(tid => brm9DistanceUnitToNode(defUnit, tid) === 1).length;
      if (adjTraps > 0) {
        ctx.atkPower += adjTraps;
        ctx.visualLogs.push(`Ataque: Caçada Implacável (+${adjTraps} por armadilha adjacente)!`);
        ctx.atkEffectNotes.push(`+${adjTraps} armadilhas adjacentes`);
      }
    }
    // 🦎 Mulher-Lagarto: Poder da Sabedoria (valor = nº de cartas na mão!)
    if (card.name === "I Think We're Back in Business") {
      ctx.atkPower = owner.hand.length;
      ctx.visualLogs.push(`Ataque: Poder da Sabedoria → Valor ${ctx.atkPower} (${owner.hand.length} cartas na mão)!`);
      ctx.atkEffectNotes.push(`valor = ${ctx.atkPower} cartas na mão`);
    }
    // 🦎 Mulher-Lagarto: Desafio da Matriarca (1 -> 4 contra Herói)
    if (card.name === 'Sexism in Survival Situations' && brm9IsHeroUnit(def)) {
      ctx.atkPower += Math.max(0, 4 - (Number(card.val) || 0));
      ctx.visualLogs.push('Ataque: Desafio da Matriarca (vs Herói) → Valor 4!');
      ctx.atkEffectNotes.push('contra herói: valor 4');
    }
    // 🦎 Mulher-Lagarto: Instinto Predador (+1 por ficha de percepção no tabuleiro, depois remove todas!)
    if (card.name === "You Never Had Control, That's the Illusion") {
      const tokenNodes = [...(owner.b9InsightNodes || [])];
      const tokens = brm9ClearAllInsights(owner);
      if (tokens > 0) {
        ctx.atkPower += tokens;
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('lizard_burst');
        window.BRMatchedFX?.brm9InsightFX?.(atkUnit?.pos, 'burst', `🦎 INSTINTO PREDADOR! (+${tokens} ATK)`, tokenNodes);
        ctx.visualLogs.push(`Ataque: Instinto Predador (+${tokens} pelas fichas de percepção)!`);
        ctx.atkEffectNotes.push(`+${tokens} fichas consumidas`);
      }
    }
  }

  // --- PASSIVA 🦎 RAPTORS: CAÇA EM GRUPO (+1 por cada OUTRO Raptor adjacente ao defensor) ---
  // Habilidade do herói (não é cancelada por Finta!)
  if (owner && owner.id === 'raptors' && atkUnit && defUnit) {
    const otherAdjUnits = brm9AlliedUnitsOf(owner).filter(r => r !== atkUnit && brm9DistanceBetweenUnits(r, defUnit) === 1);
    const otherAdj = otherAdjUnits.length;
    if (otherAdj > 0) {
      ctx.atkPower += otherAdj;
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_slash');
      window.BRMatchedFX?.brm9RaptorFX?.(defUnit.pos, 'pack', `🦎 CAÇA EM GRUPO! (+${otherAdj} ATK)`, otherAdjUnits.map(r => r.pos));
      ctx.visualLogs.push(`Passiva: Caça em Grupo (+${otherAdj} por outro(s) Raptor(s) adjacente(s))!`);
      ctx.atkEffectNotes.push(`Caça em Grupo +${otherAdj}`);
    }
  }
}

// ============================================================================
// 7. EFEITOS APÓS O COMBATE BETA 9.0
// ============================================================================
function brm9AfterCombatCard(card, state, myOwner, actorPlayer, isAttacker, queueChoices) {
  if (!card || !myOwner || !BRM9_HERO_IDS.has(myOwner.id)) return;
  const pTag = actorPlayer === 1 ? 'p1' : 'p2';
  const myPiece = isAttacker ? state.tempAttacker : state.tempTarget;
  const oppPiece = isAttacker ? state.tempTarget : state.tempAttacker;
  const myUnit = myPiece?.obj;
  const oppUnit = oppPiece?.obj;
  const oppOwner = isAttacker ? state.enemyOwner : state.owner;
  const myWon = isAttacker ? state.attackerWonCombat : state.defenderWonCombat;

  // === 🦖 T-REX ===
  if (card.name === '15000 Pounds of Muscle') {
    if (myUnit && myUnit.hp > 0) v59ApplyDamage(myUnit, 2, 'Força Colossal (recuo)', actorPlayer === 1 ? 2 : 1);
    return;
  }
  if (card.name === 'Reckless Lunge') {
    if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_bite');
    window.BRMatchedFX?.brm9TrexFX?.(oppUnit?.pos ?? myUnit?.pos, 'bite', '🦖 INVESTIDA TEMERÁRIA! (-3 PV)');
    if (oppUnit && oppUnit.hp > 0) v59ApplyDamage(oppUnit, 3, 'Investida Temerária', actorPlayer);
    if (myUnit && myUnit.hp > 0) v59ApplyDamage(myUnit, 3, 'Investida Temerária (recuo)', actorPlayer === 1 ? 2 : 1);
    return;
  }
  if (card.name === 'Thrash') {
    if (myWon && myUnit && myUnit.hp > 0) {
      const targets = brm9AliveEnemiesOf(myOwner).filter(e => brm9UnitSharesZoneWithUnit(myUnit, e));
      targets.forEach(t => { if (t.hp > 0) v59ApplyDamage(t, 1, 'Devastação', actorPlayer); });
      if (targets.length) {
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_roar');
        window.BRMatchedFX?.brm9TrexFX?.(myUnit.pos, 'roar', `🦖 DEVASTAÇÃO NA ZONA! (${targets.length} atingido(s))`);
        addBattleLog(`🦖 [Devastação]: Causou 1 de dano em ${targets.length} inimigo(s) na zona do T-Rex!`, pTag);
      }
    }
    return;
  }
  if (card.name === 'When Dinosaurs Ruled') {
    if (myWon && myUnit && myUnit.hp > 0) {
      drawCard(myOwner);
      if (isAttacker && activePlayer === actorPlayer) actionsLeft++;
      if (typeof playBeta9Sfx === 'function') playBeta9Sfx('trex_roar');
      window.BRMatchedFX?.brm9TrexFX?.(myUnit.pos, 'roar', '🦖 DOMÍNIO PRIMORDIAL! (+1 carta · +1 ação)');
      v59ApplyDamage(myUnit, 2, 'Domínio Primordial (recuo)', actorPlayer === 1 ? 2 : 1);
      addBattleLog(`🦖 [Domínio Primordial]: T-Rex comprou 1 carta, ganhou +1 ação e sofreu 2 de dano!`, pTag);
    }
    return;
  }
  if (card.name === "You're Just Making Her Angry") {
    if (myWon) {
      const dIdx = myOwner.discard.lastIndexOf(card);
      if (dIdx >= 0) {
        myOwner.discard.splice(dIdx, 1);
        myOwner.hand.push(card);
        addBattleLog(`🦖 [Fúria Crescente]: Carta devolvida à mão do T-Rex!`, pTag);
      }
    }
    return;
  }

  // === 🦎 RAPTORS ===
  if (card.name === 'Clever Girl') {
    if (oppUnit && oppUnit.hp > 0) {
      const anyAdj = brm9AlliedUnitsOf(myOwner).some(r => brm9DistanceBetweenUnits(r, oppUnit) === 1);
      if (anyAdj && isAttacker && activePlayer === actorPlayer) {
        actionsLeft++;
        addBattleLog(`🦎 [Espertinha]: Raptor adjacente ao alvo — ganhou +1 ação!`, pTag);
      }
    }
    return;
  }
  if (card.name === 'They Remember') {
    if (isAttacker && activePlayer === actorPlayer) {
      actionsLeft++;
      addBattleLog(`🦎 [Eles se Lembram]: Raptors ganharam +1 ação!`, pTag);
    }
    return;
  }
  if (card.name === 'Disengage') {
    if (myUnit && myUnit.hp > 0 && !brm9IsMovementLockedGlobal()) {
      const myZones = brm9GetUnitZones(myUnit);
      const free = (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
        .filter(n => n.id !== myUnit.pos && n.zones.some(z => myZones.includes(z)) && !isNodeOccupied(n.id))
        .map(n => n.id);
      if (free.length) {
        queueChoices.push(done => {
          const opts = free.map(nid => ({
            label: `🦎 Recuar ${myUnit.name} para espaço #${nid + 1}`,
            pos: nid,
            score: oppUnit && oppUnit.pos >= 0 ? brm9DistanceUnitToNode(oppUnit, nid) * 18 : 40
          }));
          v59Choose(opts, actorPlayer, `🦎 RECUAR — Mova ${myUnit.name} para outro espaço na zona dele:`, pick => {
            if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
              myUnit.pos = pick.pos;
              brm9OnUnitMoved(myUnit, myOwner, pick.pos);
              if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
              updateArenaUI();
            }
            done();
          });
        });
      }
    }
    return;
  }
  if (card.name === 'Eaten Alive') {
    if (myWon && myUnit && myUnit.hp > 0) {
      const adj = brm9AliveEnemiesOf(myOwner).filter(e => brm9DistanceBetweenUnits(myUnit, e) === 1);
      if (adj.length === 1) {
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_slash');
        window.BRMatchedFX?.brm9RaptorFX?.(adj[0].pos, 'pack', '🦎 DEVORADO VIVO! (-1 PV)');
        v59ApplyDamage(adj[0], 1, 'Devorado Vivo', actorPlayer);
      } else if (adj.length > 1) {
        queueChoices.push(done => {
          const opts = adj.map(e => ({ label: `💥 1 dano em ${e.name} (${e.hp} PV)`, target: e, score: (e === oppOwner ? 90 : 60) + (e.hp === 1 ? 40 : 0) }));
          v59Choose(opts, actorPlayer, '🦎 DEVORADO VIVO — Escolha lutador adjacente para 1 de dano:', p => {
            if (p?.target && p.target.hp > 0) {
              if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_slash');
              window.BRMatchedFX?.brm9RaptorFX?.(p.target.pos, 'pack', '🦎 DEVORADO VIVO! (-1 PV)');
              v59ApplyDamage(p.target, 1, 'Devorado Vivo', actorPlayer);
            }
            done();
          });
        });
      }
    }
    return;
  }
  if (card.name === 'Pack Hunters') {
    if (myWon && oppUnit && oppUnit.hp > 0) {
      const adjRaptors = brm9AlliedUnitsOf(myOwner).filter(r => brm9DistanceBetweenUnits(r, oppUnit) === 1);
      const adjCount = adjRaptors.length;
      if (adjCount > 0) {
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_slash');
        window.BRMatchedFX?.brm9RaptorFX?.(oppUnit.pos, 'pack', `🦎 CAÇADORES EM GRUPO! (-${adjCount} PV)`, adjRaptors.map(r => r.pos));
        v59ApplyDamage(oppUnit, adjCount, 'Caçadores em Grupo', actorPlayer);
        addBattleLog(`🦎 [Caçadores em Grupo]: Causou ${adjCount} de dano (${adjCount} Raptor(s) adjacente(s))!`, pTag);
      }
    }
    return;
  }

  // === 🦴 CHEFE NEANDERTAL ===
  if (card.name === 'Rending Shot') {
    if (oppUnit && oppUnit.hp > 0 && oppPiece) {
      postCombatQueue.push({
        unit: oppPiece,
        dist: 3,
        controllerPlayer: actorPlayer
      });
      addBattleLog(`🦴 [Golpe Repulsor]: Mova ${oppUnit.name} em até 3 espaços!`, pTag);
    }
    return;
  }
  if (card.name === "I've Hunted Most Things That Can Hunt You") {
    brm9AlliedUnitsOf(myOwner).forEach(u => {
      postCombatQueue.push({
        unit: { player: actorPlayer, obj: u, isHero: u === myOwner, owner: myOwner },
        dist: 5,
        ignoreEnemies: true,
        controllerPlayer: actorPlayer
      });
    });
    return;
  }
  if (card.name === 'Leap Away') {
    if (myWon) {
      const candidates = [];
      if (myUnit && myUnit.hp > 0) candidates.push({ label: `👣 Mover ${myUnit.name} (até 4 espaços)`, piece: myPiece, score: 65 });
      if (oppUnit && oppUnit.hp > 0) candidates.push({ label: `👣 Mover ${oppUnit.name} (até 4 espaços)`, piece: oppPiece, score: 80 });
      if (candidates.length) {
        candidates.push({ label: '🛑 Não mover nenhum lutador', piece: null, skip: true, score: 5 });
        queueChoices.push(done => {
          v59Choose(candidates, actorPlayer, '🦴 SALTO EVASIVO — Qual lutador do combate mover até 4 espaços?', pick => {
            if (pick?.skip) {
              addBattleLog('🦴 [Salto Evasivo]: Optou por não mover nenhum lutador.', pTag);
              done();
              return;
            }
            const target = pick?.piece || candidates[0].piece;
            if (target?.obj && target.obj.hp > 0) {
              postCombatQueue.push({ unit: target, dist: 4, controllerPlayer: actorPlayer });
            }
            done();
          });
        });
      }
    }
    return;
  }
  if (card.name === 'Tactical Advance') {
    (myOwner.sidekicks || []).filter(s => s && s.hp > 0 && s.pos >= 0).forEach(g => {
      postCombatQueue.push({
        unit: { player: actorPlayer, obj: g, isHero: false, owner: myOwner },
        dist: 2,
        controllerPlayer: actorPlayer
      });
    });
    return;
  }

  // === 🦎 MULHER-LAGARTO ===
  if (card.name === 'Chaotician') {
    if ((myOwner.b9InsightPool || 0) > 0 && typeof BOARD_NODES !== 'undefined') {
      queueChoices.push(done => {
        const opts = BOARD_NODES.map(n => ({
          label: `🦎 Colocar Ficha de Percepção no espaço #${n.id + 1}`,
          pos: n.id,
          score: oppUnit && oppUnit.pos >= 0 ? Math.max(10, 100 - brm9DistanceUnitToNode(oppUnit, n.id) * 18) : 50
        }));
        v59Choose(opts, actorPlayer, '🦎 MESTRE DOS INSTINTOS — Coloque 1 ficha de percepção em qualquer espaço:', pick => {
          if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
            brm9PlaceInsightAt(myOwner, pick.pos, actorPlayer);
            updateArenaUI();
          }
          done();
        });
      });
    }
    return;
  }
  if (card.name === 'Hey, Hey, Hey!') {
    const other = brm9AlliedUnitsOf(myOwner).find(u => u !== myUnit);
    if (other) {
      postCombatQueue.push({
        unit: { player: actorPlayer, obj: other, isHero: other === myOwner, owner: myOwner },
        dist: 4,
        controllerPlayer: actorPlayer
      });
    }
    return;
  }
  if (card.name === 'Life Finds a Way') {
    if (oppOwner && oppOwner.deck.length > 0) {
      const topCard = oppOwner.deck.pop();
      const isOnlineMasked = typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && topCard?.hidden;
      if (isOnlineMasked && typeof brmOnlineQueueOpponentOp === 'function') {
        brmOnlineQueueOpponentOp({ type: 'discardTopDeck' });
      } else {
        oppOwner.discard.push(topCard);
      }
      const healAmt = isOnlineMasked ? 2 : (Number(topCard?.boost) || 0);
      addBattleLog(`🦎 [Renovação Ancestral]: ${oppOwner.name} descartou [${isOnlineMasked ? 'carta do topo' : (topCard.titlePt || topCard.name)}] (Reforço ${healAmt}) do topo do baralho!`, pTag);
      if (healAmt > 0) {
        const allies = brm9AlliedUnitsOf(myOwner);
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('lizard_heal');
        window.BRMatchedFX?.brm9InsightFX?.(myOwner.pos, 'heal', `💚 RENOVAÇÃO ANCESTRAL! (+${healAmt} PV)`, allies.map(u => u.pos));
        allies.forEach(u => brm9HealUnit(u, healAmt, 'Renovação Ancestral', pTag));
      }
    }
    return;
  }
  if (card.name === 'Lock the Doors') {
    if (oppUnit && oppUnit.hp > 0) v59ApplyDamage(oppUnit, 2, 'Barreira Tribal', actorPlayer);
    return;
  }
  if (card.name === 'Must Go Faster') {
    if (myWon && !brm9IsMovementLockedGlobal()) {
      const allies = brm9AlliedUnitsOf(myOwner);
      allies.forEach(u => {
        queueChoices.push(done => {
          const free = (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
            .filter(n => !isNodeOccupied(n.id))
            .map(n => n.id);
          if (!free.length) { done(); return; }
          const opts = free.map(nid => ({
            label: `🦎 Posicionar ${u.name} no espaço #${nid + 1}`,
            pos: nid,
            score: oppUnit && oppUnit.pos >= 0 ? Math.max(10, 95 - brm9DistanceUnitToNode(oppUnit, nid) * 14) : 45
          }));
          opts.push({ label: `🛑 Manter ${u.name} onde está`, pos: -1, score: 10 });
          v59Choose(opts, actorPlayer, `🦎 FUGA SELVAGEM — Posicionar ${u.name} em qualquer espaço?`, pick => {
            if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
              u.pos = pick.pos;
              brm9OnUnitMoved(u, myOwner, pick.pos, true);
              if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
              updateArenaUI();
            }
            done();
          });
        });
      });
    }
    return;
  }
  if (card.name === 'Sexism in Survival Situations') {
    if (myOwner.hp > 0 && myOwner.pos >= 0) {
      postCombatQueue.push({
        unit: { player: actorPlayer, obj: myOwner, isHero: true, owner: myOwner },
        dist: 1,
        controllerPlayer: actorPlayer
      });
    }
    return;
  }
  if (card.name === 'The Concept of Attraction') {
    if (myUnit && myUnit.hp > 0 && !brm9IsMovementLockedGlobal()) {
      const uniqTokens = [...new Set(myOwner.b9InsightNodes || [])].filter(nid => !isNodeOccupied(nid));
      if (uniqTokens.length) {
        queueChoices.push(done => {
          const opts = uniqTokens.map(nid => ({
            label: `🦎 Colocar ${myUnit.name} na ficha de percepção (#${nid + 1})`,
            pos: nid,
            score: oppUnit && oppUnit.pos >= 0 ? brm9DistanceUnitToNode(oppUnit, nid) * 15 : 50
          }));
          opts.push({ label: `🛑 Manter ${myUnit.name} onde está`, pos: -1, score: 15 });
          v59Choose(opts, actorPlayer, `🦎 ELO ANCESTRAL — Colocar ${myUnit.name} em espaço com ficha de percepção?`, pick => {
            if (pick && Number.isInteger(pick.pos) && pick.pos >= 0) {
              myUnit.pos = pick.pos;
              brm9OnUnitMoved(myUnit, myOwner, pick.pos, true);
              if (typeof brm8CheckTomoeZoneExit === 'function') brm8CheckTomoeZoneExit();
              updateArenaUI();
            }
            done();
          });
        });
      }
    }
    return;
  }
  if (card.name === 'Violently, If Necessary') {
    const tokens = myOwner.b9InsightNodes || [];
    if (tokens.length > 0) {
      const victims = brm9AliveEnemiesOf(myOwner).filter(e =>
        tokens.some(tid => brm9DistanceUnitToNode(e, tid) <= 1)
      );
      victims.forEach(v => {
        if (v.hp > 0) v59ApplyDamage(v, 2, 'Fúria Territorial', actorPlayer);
      });
      if (victims.length) {
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('lizard_burst');
        window.BRMatchedFX?.brm9InsightFX?.(victims[0].pos, 'burst', `🦎 FÚRIA TERRITORIAL! (-2 PV em ${victims.length})`, [...new Set([...tokens, ...victims.map(v => v.pos)])]);
        addBattleLog(`🦎 [Fúria Territorial]: Causou 2 de dano em ${victims.length} inimigo(s) perto de fichas de percepção!`, pTag);
      }
    }
    return;
  }
}

// Handler Online no PC do DEFENSOR para escolhas de combate Beta 9.0 (Isca dos Raptors & Reforço na Defesa da T-Rex)
function brm9HandleOnlineDefenderChoice(fx, myFighter, onlineSeat, sendBack) {
  if (!fx || !fx.type) return false;
  const pTag = onlineSeat === 1 ? 'p1' : 'p2';
  if (fx.type === 'B9_RAPTOR_DECOY' && typeof pendingDefenseCard !== 'undefined' && pendingDefenseCard) {
    const defUnit = tempTarget?.obj || myFighter;
    const otherRaptors = brm9AlliedUnitsOf(myFighter).filter(r => r !== defUnit);
    const adjFree = Array.isArray(fx.adjFree) ? fx.adjFree.filter(nid => !isNodeOccupied(nid)) : [];
    const opts = [];
    for (const r of otherRaptors) {
      for (const nid of adjFree) {
        opts.push({ label: `🦎 Colocar ${r.name} no espaço #${nid + 1} (adjacente ao atacante)`, raptor: r, pos: nid, score: 85 });
      }
    }
    opts.push({ label: '🛑 Não mover outro Raptor', raptor: null, pos: -1, score: 20 });
    v59Choose(opts, onlineSeat, '🦎 ISCA (INSTANTÂNEO) — Colocar outro Raptor adjacente ao atacante?', pick => {
      pendingDefenseCard._b9DecoyChecked = true;
      if (pick?.raptor && Number.isInteger(pick.pos) && pick.pos >= 0) {
        pick.raptor.pos = pick.pos;
        if (typeof playBeta9Sfx === 'function') playBeta9Sfx('raptor_pack');
        window.BRMatchedFX?.brm9RaptorFX?.(pick.pos);
        addBattleLog(`🦎 [Isca]: ${pick.raptor.name} saltou para o espaço #${pick.pos + 1} adjacente a ${fx.atkName || 'atacante'}!`, pTag);
        brm9OnUnitMoved(pick.raptor, myFighter, pick.pos, true);
      }
      sendBack('b9-decoy-chosen');
    });
    return true;
  }
  if (fx.type === 'B9_TREX_DEF_BOOST' && typeof pendingDefenseCard !== 'undefined' && pendingDefenseCard) {
    const atkVal = Number(fx.attackVal) || 0;
    const baseDef = Number(fx.defVal) || Number(pendingDefenseCard.val) || 0;
    const opts = (myFighter.hand || []).map((c, idx) => {
      const bVal = Number(c.boost) || 0;
      const wouldWin = (baseDef + bVal) >= atkVal;
      return {
        label: `⚡ Reforçar com [${c.titlePt || c.name}] (+${bVal})`,
        card: c,
        cardOwnerId: myFighter.id,
        idx,
        score: wouldWin ? (80 + bVal * 10) : (bVal * 8)
      };
    });
    opts.push({ label: '⏭️ Não reforçar a defesa', idx: -1, score: baseDef >= atkVal ? 95 : 22 });
    v59Choose(opts, onlineSeat, `⚡ REFORÇAR DEFESA (${fx.cardName || 'Defesa'}) — Descartar 1 carta para somar o reforço?`, pick => {
      pendingDefenseCard._b9DefBoostChecked = true;
      if (pick && Number.isInteger(pick.idx) && pick.idx >= 0 && pick.idx < myFighter.hand.length) {
        const bCard = myFighter.hand.splice(pick.idx, 1)[0];
        myFighter.discard.push(bCard);
        pendingDefenseCard._b9DefBoostVal = Number(bCard.boost) || 0;
        pendingDefenseCard._b9DefBoostName = bCard.titlePt || bCard.name;
        addBattleLog(`⚡ [${fx.cardName || 'Defesa'}]: ${myFighter.name} reforçou a defesa com [${bCard.titlePt || bCard.name}] (+${pendingDefenseCard._b9DefBoostVal})!`, pTag);
      }
      sendBack('b9-def-boost-chosen');
    });
    return true;
  }
  return false;
}

function brm9CleanCardFlags(card) {
  if (!card) return;
  delete card._b9DecoyChecked;
  delete card._b9DefBoostChecked;
  delete card._b9DefBoostVal;
  delete card._b9DefBoostName;
}

// ============================================================================
// 8. IA (BOT), HUD & BADGES DE PREVIEW BETA 9.0
// ============================================================================
function brm9AiScoreScheme(ai, enemy, card) {
  if (!ai || !card || !BRM9_HERO_IDS.has(ai.id)) return null;
  if (card.name === '65 Million Years of Gut Instinct') {
    const eligible = ai.discard.filter(c => c && c.name !== '65 Million Years of Gut Instinct');
    return eligible.length >= 2 ? 78 : -10;
  }
  if (card.name === 'Closer Than She Appears') return 88;
  if (card.name === 'Ripples in the Water') {
    return enemy && enemy.hand.length > 0 ? 82 : 42;
  }
  if (card.name === 'Coordinated Attack Pattern') {
    return brm9AlliedUnitsOf(ai).length >= 2 ? 76 : -10;
  }
  if (card.name === 'Working Things Out') return 84;
  if (card.name === 'Call for Backup') {
    const dead = (ai.sidekicks || []).filter(s => s.hp <= 0).length;
    return 65 + dead * 18 + (ai.hand.length <= 4 ? 15 : 0);
  }
  if (card.name === 'Remote Detonation') {
    const guards = (ai.sidekicks || []).filter(s => s && s.hp > 0 && s.pos >= 0);
    const foes = brm9AliveEnemiesOf(ai);
    let bestHitCount = 0;
    let lethalHit = false;
    let heroHit = false;
    for (const tid of (ai.b9TrapNodes || [])) {
      if (!guards.some(g => brm9UnitSharesZoneWithNode(g, tid))) continue;
      const victims = foes.filter(e => brm9DistanceUnitToNode(e, tid) === 1);
      if (victims.length > bestHitCount) bestHitCount = victims.length;
      if (victims.some(v => v === enemy && v.hp <= 2)) lethalHit = true;
      if (victims.some(v => v === enemy)) heroHit = true;
    }
    if (bestHitCount <= 0) return -25;
    if (lethalHit) return 140;
    return 84 + bestHitCount * 18 + (heroHit ? 14 : 0);
  }
  if (card.name === 'The Future Ex-Mrs. Malcolm') {
    return (ai.sidekicks || []).some(s => s && s.hp > 0) ? 94 : -20;
  }
  return null;
}

function brm9AiAttackBonus(ai, attackerUnit, targetUnit, card) {
  if (!ai || !card || !BRM9_HERO_IDS.has(ai.id)) return 0;
  const isHard = (typeof window !== 'undefined' && window.BRMatchedOptions?.getDifficulty?.() === 'hard');
  let bonus = 0;
  if (ai.id === 'chefe_neandertal') {
    if (card.name === 'Shoot Her!') {
      const actionsTaken = ai.b5ActionsTakenThisTurn || 0;
      if (actionsTaken === 0) bonus += isHard ? 2.8 : 2.0;
      else if (isHard) bonus -= 1.4;
    }
    if (card.name === 'They Should All Be Destroyed' && targetUnit?.obj) {
      const adjTraps = (ai.b9TrapNodes || []).filter(tid => brm9DistanceUnitToNode(targetUnit.obj, tid) === 1).length;
      bonus += adjTraps * (isHard ? 1.35 : 1.0);
    }
  }
  if (ai.id === 'mulher_lagarto') {
    const tokens = (ai.b9InsightNodes || []).length;
    if (card.name === "You Never Had Control, That's the Illusion") bonus += tokens;
    if (card.name === "I Think We're Back in Business") bonus += Math.max(0, (ai.hand || []).length - 1 - (card.val || 0));
  }
  if (ai.id === 'raptors' && attackerUnit?.obj && targetUnit?.obj) {
    const packAdj = brm9AlliedUnitsOf(ai).filter(r => r !== attackerUnit.obj && brm9DistanceBetweenUnits(r, targetUnit.obj) === 1).length;
    bonus += packAdj;
  }
  return bonus;
}

function brm9GetHeroHudBadges(fighter) {
  if (!fighter || !BRM9_HERO_IDS.has(fighter.id)) return [];
  if (fighter.id === 't_rex') {
    const spaces = brm9GetUnitOccupiedNodes(fighter).length;
    return [`🦖 Grande (${spaces} esp. · Alcance 2)`, '🃏 +1 carta fim turno'];
  }
  if (fighter.id === 'raptors') {
    const alive = brm9AlliedUnitsOf(fighter).length;
    return [`🦎 Matilha: ${alive}/3 Heróis vivos`];
  }
  if (fighter.id === 'chefe_neandertal') {
    const onBoard = (fighter.b9TrapNodes || []).length;
    const pool = fighter.b9TrapsPool ?? 8;
    return [`🪤 Armadilhas: ${onBoard} no mapa · ${pool} caixa`];
  }
  if (fighter.id === 'mulher_lagarto') {
    const onBoard = (fighter.b9InsightNodes || []).length;
    const pool = fighter.b9InsightPool ?? 5;
    return [`🦎 Percepção: ${onBoard} no mapa · ${pool} reserva`];
  }
  return [];
}

function brm9GetCardPreviewBadge(card, owner) {
  if (!card || !owner || !BRM9_HERO_IDS.has(owner.id)) return '';
  if (owner.id === 'mulher_lagarto') {
    const tokens = (owner.b9InsightNodes || []).length;
    if (card.name === "You Never Had Control, That's the Illusion") return `🦎 +${tokens} ATK (${tokens} fichas)`;
    if (card.name === 'Woman Inherits the Earth') return `💚 +${tokens} PV (${tokens} fichas)`;
    if (card.name === "I Think We're Back in Business") return `🃏 Valor = ${Math.max(0, owner.hand.length - 1)} (mão)`;
  }
  if (owner.id === 'chefe_neandertal' && card.name === 'Shoot Her!') {
    return (owner.b5ActionsTakenThisTurn || 0) === 0 ? '🏹 1ª ação: ATK 5!' : '';
  }
  if (owner.id === 't_rex' && card.name === 'Momentous Shift') {
    return (owner.pos !== owner.startTurnPos || owner.tailPos !== owner.startTurnTailPos) ? '🦖 Moveu: Valor 5!' : '';
  }
  return '';
}

if (typeof globalThis !== 'undefined') {
  Object.assign(globalThis, {
    BRM9_HERO_IDS,
    brm9IsLargeFighter,
    brm9IsMultiHero,
    brm9IsHeroUnit,
    brm9IsFighterDefeated,
    brm9GetUnitOccupiedNodes,
    brm9GetUnitZones,
    brm9UnitSharesZoneWithNode,
    brm9UnitSharesZoneWithUnit,
    brm9DistanceBetweenUnits,
    brm9DistanceUnitToNode,
    brm9CanTraverseEdge,
    brm9IsMovementLockedGlobal,
    brm9InitFighter,
    brm9PlaceLargeFighterInitialTail,
    brm9MoveLargeFighterTo,
    brm9SyncLargeFighterTail,
    brm9OnUnitZeroHp,
    brm9GetLargeFighterRoutes,
    brm9CheckDuringCombatDefBoost,
    brm9HandleOnlineDefenderChoice,
    brm9GetValidTrapSpaces,
    brm9PlaceTrapAt,
    brm9ReturnTrapToBox,
    brm9CheckTrapOnStep,
    brm9PlaceInsightAt,
    brm9ClearAllInsights,
    brm9OnUnitMoved,
    brm9OnTurnStartAuto,
    brm9HasPendingTurnStartAbility,
    brm9RunTurnStartAbility,
    brm9OnTurnEnd,
    brm9ResolveScheme,
    brm9CheckImmediateChoices,
    brm9ApplyPreCancel,
    brm9ApplyCombatCalculation,
    brm9AfterCombatCard,
    brm9CleanCardFlags,
    brm9ScoreTrapChokepoint,
    brm9AiScoreScheme,
    brm9AiAttackBonus,
    brm9GetHeroHudBadges,
    brm9GetCardPreviewBadge
  });
}

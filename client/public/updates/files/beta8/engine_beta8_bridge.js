// ============================================================================
// BRMATCHED BETA 8.0 — MOTOR DOS 2 NOVOS HERÓIS (TOKYO ORIGIN)
// Oda Nobunaga & Guarda de Honra (×2) • Tomoe Gozen
// Compatível com Solo vs IA, 2 Jogadores (Local), Modo Torres e Online 24h (v8).
// ============================================================================

const BRM8_HERO_IDS = new Set(['oda_nobunaga', 'tomoe_gozen']);

function brm8OwnerPlayer(owner) {
  if (!owner) return 1;
  if (typeof fighter1 !== 'undefined' && owner === fighter1) return 1;
  if (typeof fighter2 !== 'undefined' && owner === fighter2) return 2;
  return 1;
}

function brm8EnemyOf(owner) {
  if (typeof fighter1 === 'undefined' || typeof fighter2 === 'undefined') return null;
  return owner === fighter1 ? fighter2 : fighter1;
}

function brm8AlliedUnitsOf(owner) {
  if (!owner) return [];
  const out = [];
  if (owner.hp > 0 && owner.pos >= 0) out.push(owner);
  (owner.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  return out;
}

function brm8AliveEnemiesOf(owner) {
  const foe = brm8EnemyOf(owner);
  if (!foe) return [];
  const out = [];
  if (foe.hp > 0 && foe.pos >= 0) out.push(foe);
  (foe.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  return out;
}

function brm8AllAliveUnits() {
  const out = [];
  if (typeof fighter1 !== 'undefined' && fighter1) {
    if (fighter1.hp > 0 && fighter1.pos >= 0) out.push({ unit: fighter1, owner: fighter1, player: 1, isHero: true });
    (fighter1.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push({ unit: s, owner: fighter1, player: 1, isHero: false }); });
  }
  if (typeof fighter2 !== 'undefined' && fighter2) {
    if (fighter2.hp > 0 && fighter2.pos >= 0) out.push({ unit: fighter2, owner: fighter2, player: 2, isHero: true });
    (fighter2.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push({ unit: s, owner: fighter2, player: 2, isHero: false }); });
  }
  return out;
}

function brm8GetUnitZones(pos) {
  if (!Number.isInteger(pos) || pos < 0 || typeof BOARD_NODES === 'undefined') return [];
  return BOARD_NODES[pos]?.zones || [];
}

function brm8ShareZone(posA, posB) {
  const zA = brm8GetUnitZones(posA);
  const zB = brm8GetUnitZones(posB);
  return zA.some(z => zB.includes(z));
}

function brm8HealUnit(unit, amount, sourceLabel, pTag) {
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

function brm8HydrateCardArt(card, ownerId) {
  if (!card) return card;
  if (card.img) return card;
  const heroDef = typeof HEROES_DATA !== 'undefined' ? HEROES_DATA.find(h => h.id === ownerId) : null;
  const ref = heroDef?.cards?.find(c => c.name === card.name || c.titlePt === card.titlePt);
  return ref ? Object.assign({}, card, { img: ref.img, titlePt: card.titlePt || ref.titlePt, desc: card.desc || ref.desc }) : card;
}

// ============================================================================
// 1. MECÂNICAS CENTRAIS — FLANQUEADO (ODA) & ATAQUE DE OPORTUNIDADE (TOMOE)
// ============================================================================

// Um lutador está FLANQUEADO quando está adjacente a 2 ou mais lutadores
// controlados pelo jogador adversário (flankingOwner).
function brm8IsFlanked(targetUnit, flankingOwner) {
  const unit = targetUnit?.obj || targetUnit;
  if (!unit || unit.hp <= 0 || !Number.isInteger(unit.pos) || unit.pos < 0 || !flankingOwner) return false;
  let adjCount = 0;
  for (const ally of brm8AlliedUnitsOf(flankingOwner)) {
    const dist = (typeof brm9DistanceBetweenUnits === 'function')
      ? brm9DistanceBetweenUnits(ally, unit)
      : calcDistance(ally.pos, unit.pos);
    if (ally.pos >= 0 && dist === 1) {
      adjCount++;
      if (adjCount >= 2) return true;
    }
  }
  return false;
}

// Oda Nobunaga — Mestre Estrategista: outros lutadores aliados na zona de Oda
// recebem +1 no valor das cartas de combate que jogam (Oda NÃO recebe esse bônus).
function brm8GetOdaZoneBonus(owner, fighterPiece, hasCardPlayed) {
  if (!hasCardPlayed || !owner || owner.id !== 'oda_nobunaga') return 0;
  if (owner.hp <= 0 || owner.pos < 0) return 0;
  const unit = fighterPiece?.obj || fighterPiece;
  const isHero = typeof fighterPiece?.isHero === 'boolean' ? fighterPiece.isHero : (unit === owner);
  if (isHero || !unit || unit.hp <= 0 || unit.pos < 0) return 0;
  return brm8ShareZone(owner.pos, unit.pos) ? 1 : 0;
}

function brm8InitFighter(fighter) {
  if (!fighter) return;
  fighter.b8NoLeaveSpaceTurn = false;
  fighter._b8TomoeEnemyPos = -1;
  fighter._b8TomoeEnemyInZone = false;
  if (Number.isInteger(fighter.pos)) fighter.startTurnPos = fighter.pos;
  (fighter.sidekicks || []).forEach((s, idx) => {
    if (!s) return;
    if (fighter.id === 'oda_nobunaga') {
      s.name = `Guarda de Honra ${idx + 1}`;
      s.dialKey = `guarda de honra ${idx + 1}`;
    }
    if (Number.isInteger(s.pos)) s.startTurnPos = s.pos;
  });
}

function brm8SyncTomoeTrackersSilent() {
  [typeof fighter1 !== 'undefined' ? fighter1 : null, typeof fighter2 !== 'undefined' ? fighter2 : null].forEach(f => {
    if (!f || f.id !== 'tomoe_gozen') return;
    const foe = brm8EnemyOf(f);
    if (!foe || f.pos < 0 || foe.pos < 0) {
      f._b8TomoeEnemyPos = -1;
      f._b8TomoeEnemyInZone = false;
      return;
    }
    f._b8TomoeEnemyPos = foe.pos;
    f._b8TomoeEnemyInZone = brm8ShareZone(f.pos, foe.pos);
  });
}

// Verifica se um herói oponente SAIU da zona de Tomoe Gozen (por movimento,
// empurrão, troca ou teleporte) e aplica 1 de dano imediato!
let _brm8CheckingTomoeExit = false;
function brm8CheckTomoeZoneExit() {
  if (_brm8CheckingTomoeExit) return;
  if (typeof isGameOver !== 'undefined' && isGameOver) return;
  if (typeof gamePhase !== 'undefined' && gamePhase === 'SETUP') {
    brm8SyncTomoeTrackersSilent();
    return;
  }
  if (typeof window !== 'undefined' && window._brmOnlineApplyingSnapshot) {
    brm8SyncTomoeTrackersSilent();
    return;
  }
  if (typeof fighter1 === 'undefined' || typeof fighter2 === 'undefined' || !fighter1 || !fighter2) return;

  _brm8CheckingTomoeExit = true;
  try {
    for (const [tomoe, foe, tomoePlayer] of [[fighter1, fighter2, 1], [fighter2, fighter1, 2]]) {
      if (!tomoe || tomoe.id !== 'tomoe_gozen') continue;
      if (tomoe.hp <= 0 || tomoe.pos < 0 || !foe || foe.hp <= 0 || foe.pos < 0) {
        tomoe._b8TomoeEnemyPos = foe?.pos ?? -1;
        tomoe._b8TomoeEnemyInZone = false;
        continue;
      }
      const prevEnemyPos = Number.isInteger(tomoe._b8TomoeEnemyPos) ? tomoe._b8TomoeEnemyPos : -1;
      const wasInZone = !!tomoe._b8TomoeEnemyInZone;
      const nowInZone = brm8ShareZone(tomoe.pos, foe.pos);

      // Só dispara quando o HERÓI OPONENTE efetivamente mudou de espaço e saiu da zona da Tomoe!
      // Se foi a própria Tomoe quem se moveu enquanto o herói inimigo ficou parado, NÃO dispara.
      if (prevEnemyPos >= 0 && foe.pos !== prevEnemyPos && wasInZone && !nowInZone) {
        tomoe._b8TomoeEnemyPos = foe.pos;
        tomoe._b8TomoeEnemyInZone = nowInZone;
        const pTag = tomoePlayer === 1 ? 'p1' : 'p2';
        if (window.BRMatchedFX?.tomoeOpportunityFX) {
          window.BRMatchedFX.tomoeOpportunityFX(tomoe.pos, foe.pos, `🏹 ATAQUE DE OPORTUNIDADE! ${foe.name} sofreu 1 de dano!`);
        } else {
          if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tomoe_opportunity');
          window.BRMatchedFX?.heroAbility?.('tomoe_gozen', foe.pos, 'opportunity');
        }
        if (typeof v59ApplyDamage === 'function') {
          v59ApplyDamage(foe, 1, 'Ataque de Oportunidade (Tomoe Gozen)', tomoePlayer);
        } else {
          foe.hp = Math.max(0, foe.hp - 1);
          if (typeof spawnFloatingText === 'function') spawnFloatingText(foe.pos, '-1', '#ef4444');
          if (typeof checkGameWinner === 'function') checkGameWinner();
        }
        if (typeof addBattleLog === 'function') {
          addBattleLog(`🏹 ATAQUE DE OPORTUNIDADE: ${foe.name} saiu da zona de Tomoe Gozen e sofreu 1 de dano!`, pTag);
        }
      } else {
        tomoe._b8TomoeEnemyPos = foe.pos;
        tomoe._b8TomoeEnemyInZone = nowInZone;
      }
    }
  } finally {
    _brm8CheckingTomoeExit = false;
  }
}

function brm8OnTurnStartAuto(nextFighter) {
  [typeof fighter1 !== 'undefined' ? fighter1 : null, typeof fighter2 !== 'undefined' ? fighter2 : null].forEach(f => {
    if (!f) return;
    f.b8NoLeaveSpaceTurn = false;
    if (f.pos >= 0) f.startTurnPos = f.pos;
    (f.sidekicks || []).forEach(s => { if (s && s.pos >= 0) s.startTurnPos = s.pos; });
  });
  brm8SyncTomoeTrackersSilent();
}

function brm8IsUnitMovementLocked(unit) {
  if (!unit) return false;
  if (unit.b8NoLeaveSpaceTurn) return true;
  if (unit.owner && unit.owner.id === 'tomoe_gozen' && unit === unit.owner && unit.owner.b8NoLeaveSpaceTurn) return true;
  return false;
}

function brm8CleanCardFlags(card) {
  if (!card) return;
  delete card._b8EndTurnAfter;
  delete card._b8IgnoreOppVal;
  delete card._b8CapDamage2;
  delete card._b8TrapChecked;
  delete card._b8TrapOnlineResolved;
  delete card._b8TrapSwapAllyName;
  delete card._b8FearsomeChecked;
}

// ============================================================================
// 2. ESQUEMAS BETA 8.0 (Rei Demônio do Sexto Céu, Reforço, Última Resistência)
// ============================================================================
function brm8ResolveScheme(owner, card, actorPlayer) {
  if (!owner || !card || !BRM8_HERO_IDS.has(owner.id)) return false;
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

  // --- ODA NOBUNAGA: Rei Demônio do Sexto Céu ---
  if (card.name === 'Demon King of the Sixth Heaven') {
    const flanked = brm8AliveEnemiesOf(owner).filter(e => brm8IsFlanked(e, owner));
    if (window.BRMatchedFX?.odaDemonKingFX) {
      window.BRMatchedFX.odaDemonKingFX(owner.pos, flanked.map(e => e.pos), flanked.length > 0 ? '🔥 REI DEMÔNIO DO SEXTO CÉU!' : '');
    } else {
      if (typeof playBeta8Sfx === 'function') playBeta8Sfx('oda_demon_king');
      window.BRMatchedFX?.heroAbility?.('oda_nobunaga', owner.pos, 'demon_king');
    }
    if (flanked.length > 0) {
      flanked.forEach(e => {
        if (e.hp > 0) v59ApplyDamage(e, 2, 'Rei Demônio do Sexto Céu', actorPlayer);
      });
      addBattleLog(`🔥 [Rei Demônio do Sexto Céu]: Causou 2 de dano em ${flanked.length} lutador(es) oponente(s) flanqueado(s)!`, pTag);
    } else {
      addBattleLog(`🔥 [Rei Demônio do Sexto Céu]: Nenhum lutador oponente estava flanqueado.`, pTag);
    }
    finishScheme();
    return true;
  }

  // --- ODA NOBUNAGA: Reforço (Escolha 2 efeitos diferentes entre 3) ---
  if (card.name === 'Reinforce') {
    const allies = brm8AlliedUnitsOf(owner);
    const missingHp = allies.reduce((s, u) => s + Math.max(0, (u.maxHp || u.hp) - u.hp), 0);
    const opts = [
      {
        label: '💚 Todos aliados +1 PV  +  🃏 Comprar 2 cartas',
        pair: ['heal', 'draw'],
        score: (missingHp > 0 ? 45 + missingHp * 12 : 10) + (owner.hand.length <= 4 ? 50 : 25)
      },
      {
        label: '💚 Todos aliados +1 PV  +  ⚡ Ganhar 1 ação',
        pair: ['heal', 'action'],
        score: (missingHp > 0 ? 45 + missingHp * 12 : 10) + 42
      },
      {
        label: '🃏 Comprar 2 cartas  +  ⚡ Ganhar 1 ação',
        pair: ['draw', 'action'],
        score: (owner.hand.length <= 5 ? 58 : 30) + 44
      }
    ];
    v59Choose(opts, actorPlayer, '⚔️ REFORÇO — Escolha 2 efeitos diferentes:', pick => {
      const pair = pick?.pair || ['draw', 'action'];
      if (window.BRMatchedFX?.odaCommandFX) {
        window.BRMatchedFX.odaCommandFX(owner.pos, '⚔️ REFORÇO — COMANDO IMPERIAL!', 'command');
      } else {
        if (typeof playBeta8Sfx === 'function') playBeta8Sfx('oda_command');
        window.BRMatchedFX?.heroAbility?.('oda_nobunaga', owner.pos, 'command');
      }
      if (pair.includes('heal')) {
        brm8AlliedUnitsOf(owner).forEach(u => brm8HealUnit(u, 1, 'Reforço', pTag));
      }
      if (pair.includes('draw')) {
        drawCard(owner);
        if (!isGameOver) drawCard(owner);
        addBattleLog(`🃏 [Reforço]: ${owner.name} comprou 2 cartas!`, pTag);
      }
      if (pair.includes('action')) {
        actionsLeft++;
        addBattleLog(`⚡ [Reforço]: ${owner.name} ganhou +1 ação!`, pTag);
      }
      finishScheme();
    });
    return true;
  }

  // --- TOMOE GOZEN: Última Resistência do Lorde Kiso ---
  if (card.name === "Lord Kiso's Final Stand") {
    if (window.BRMatchedFX?.tomoeSakuraBladeFX) {
      window.BRMatchedFX.tomoeSakuraBladeFX(owner.pos, '🌸 ÚLTIMA RESISTÊNCIA DO LORDE KISO!', 'kiso');
    } else {
      if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tomoe_steel');
      window.BRMatchedFX?.heroAbility?.('tomoe_gozen', owner.pos, 'kiso');
    }
    const afterMoveChoice = () => {
      if (isGameOver || owner.hp <= 0) { finishScheme(); return; }
      const missing = Math.max(0, owner.maxHp - owner.hp);
      const opts = [
        { label: '💚 Tomoe Gozen recupera 2 de vida', act: 'heal', score: missing >= 2 ? 92 : (missing === 1 ? 58 : 10) },
        { label: '⚡ Ganhar 1 ação', act: 'action', score: 78 }
      ];
      v59Choose(opts, actorPlayer, '🌸 ÚLTIMA RESISTÊNCIA DO LORDE KISO — Escolha 1 efeito:', pick => {
        if (pick?.act === 'heal') {
          brm8HealUnit(owner, 2, 'Última Resistência do Lorde Kiso', pTag);
        } else {
          actionsLeft++;
          addBattleLog(`⚡ [Última Resistência do Lorde Kiso]: Tomoe Gozen ganhou +1 ação!`, pTag);
        }
        finishScheme();
      });
    };

    if (brm8IsUnitMovementLocked(owner)) {
      addBattleLog(`🌸 [Última Resistência do Lorde Kiso]: Tomoe Gozen não pode sair de seu espaço neste turno.`, pTag);
      afterMoveChoice();
      return true;
    }

    const moves = getValidMoves(owner, 3, actorPlayer, 'sidekicks');
    if (!moves.length) {
      afterMoveChoice();
      return true;
    }

    // IA move Tomoe taticamente (até 3 espaços atravessando ajudantes)
    if (currentGameMode === 'solo' && actorPlayer === 2) {
      const foe = brm8EnemyOf(owner);
      const scored = moves.map(nodeId => {
        const d = foe && foe.pos >= 0 ? calcDistance(nodeId, foe.pos) : 2;
        const shares = foe && foe.pos >= 0 && brm8ShareZone(nodeId, foe.pos) ? 1 : 0;
        const score = shares * 14 + (d === 1 ? 8 : (d === 2 ? 12 : 4 - d));
        return { nodeId, score };
      }).sort((a, b) => b.score - a.score);
      if (scored[0]) {
        owner.pos = scored[0].nodeId;
        brm8SyncTomoeTrackersSilent();
        addBattleLog(`🌸 [Última Resistência do Lorde Kiso]: Tomoe Gozen avançou até a casa #${owner.pos + 1}.`, pTag);
      }
      afterMoveChoice();
      return true;
    }

    // Jogador humano escolhe o destino clicando no tabuleiro (ou na própria Tomoe para ficar parada)
    const startPos = owner.pos;
    v59SchemeMoveUnit(owner, actorPlayer, 3, 'sidekicks', '🌸 Última Resistência do Lorde Kiso: escolha onde mover Tomoe Gozen (até 3 espaços, atravessa ajudantes)', () => {
      brm8SyncTomoeTrackersSilent();
      if (owner.pos !== startPos) {
        addBattleLog(`🌸 [Última Resistência do Lorde Kiso]: Tomoe Gozen moveu-se para a casa #${owner.pos + 1}.`, pTag);
      } else {
        addBattleLog(`🌸 [Última Resistência do Lorde Kiso]: Tomoe Gozen permaneceu na casa #${owner.pos + 1}.`, pTag);
      }
      afterMoveChoice();
    });
    return true;
  }

  return false;
}

// Helper limpo de movimento interativo no tabuleiro para esquemas/efeitos Beta 8
function v59SchemeMoveUnit(unit, controllerPlayer, maxDist, ignoreEnemies, bannerText, onDone) {
  const routes = getLegalMovementRoutes(unit, maxDist, controllerPlayer, ignoreEnemies);
  const validIds = [...routes.keys()];
  if (!validIds.length) { onDone(); return; }

  // Verifica o container real do tabuleiro (#board-nodes-container) para permitir escolha interativa do jogador
  if (typeof window !== 'undefined' && typeof document !== 'undefined' && (document.getElementById('board-nodes-container') || document.getElementById('board-container'))) {
    window._brm8SchemeMoveCallback = {
      unit,
      controllerPlayer,
      validIds,
      onDone: (chosenNode) => {
        window._brm8SchemeMoveCallback = null;
        if (Number.isInteger(chosenNode) && chosenNode >= 0 && chosenNode !== unit.pos) {
          unit.pos = chosenNode;
          playSoundEffect('step.mp3', 320, 'sine', 0.12);
          brm8CheckTomoeZoneExit();
        }
        interactionState = 'IDLE';
        validTargets = [];
        updateArenaUI();
        onDone();
      }
    };
    interactionState = 'B8_SCHEME_MOVE';
    validTargets = [...validIds, unit.pos];
    setBannerLog(`${bannerText} (clique num espaço verde ou na própria peça para ficar parado).`, controllerPlayer === 1 ? 'p1' : 'p2', true);
    updateArenaUI();
    return;
  }
  // Fallback headless / testes automatizados
  unit.pos = validIds[0];
  onDone();
}

// ============================================================================
// 3. ESCOLHAS INSTANTÂNEAS (Trocas de Armar a Armadilha e Força Intimidadora)
// ============================================================================
function brm8CheckImmediateChoices(card, defCardUsed, owner, enemyOwner, continueFn) {
  // 1) Defensor: Armar a Armadilha (Spring the Trap) — Oda Nobunaga
  // INSTANTÂNEO: Seu lutador pode trocar de espaço com um lutador aliado adjacente.
  // Se ele fizer isso, o outro lutador agora é o defensor.
  if (defCardUsed && defCardUsed.name === 'Spring the Trap' && !defCardUsed._b8TrapChecked) {
    defCardUsed._b8TrapChecked = true;
    const defUnit = tempTarget?.obj;
    const defPlayer = tempTarget?.player || (activePlayer === 1 ? 2 : 1);
    const atkUnit = tempAttacker?.obj;
    const atkCancelsDef = Boolean(
      card && (card.isFeint || (card.name === 'Lightning and Thunder' && brm8IsFlanked(defUnit, owner)) || (card.name === 'Flash of Steel' && tempTarget?.isHero))
    );
    // Regra oficial: DEFENSOR resolve INSTANTÂNEO ANTES do atacante!
    // Portanto Armar a Armadilha sempre dispara antes de Instantâneos do atacante.
    const adjAllies = defUnit && defUnit.pos >= 0 && !brm8IsUnitMovementLocked(defUnit)
      ? brm8AlliedUnitsOf(enemyOwner).filter(u => u !== defUnit && u.pos >= 0 && calcDistance(u.pos, defUnit.pos) === 1 && !brm8IsUnitMovementLocked(u))
      : [];

    if (adjAllies.length > 0) {
      const doChoice = () => {
        const opts = adjAllies.map(ally => ({
          label: `🔄 Trocar com ${ally.name} (agora ${ally.name} defende · ${ally.hp} PV)`,
          ally,
          score: (tempTarget?.isHero && ally.hp >= 3) ? 95 : (!tempTarget?.isHero && ally === enemyOwner ? 25 : 62)
        }));
        opts.push({ label: `🛡️ Manter ${defUnit.name} como defensor`, ally: null, score: tempTarget?.isHero ? 30 : 75 });
        const promptTitle = '⚔️ ARMAR A ARMADILHA (INSTANTÂNEO) — Trocar com lutador aliado adjacente?';
        if (currentGameMode === 'online' && defPlayer !== onlineMySeat) {
          if (defCardUsed._b8TrapOnlineResolved) {
            const swapName = defCardUsed._b8TrapSwapAllyName || '';
            if (swapName) {
              const targetAlly = brm8AlliedUnitsOf(enemyOwner).find(u => u.name === swapName && u !== defUnit);
              if (targetAlly) brm8PerformTrapSwap(defUnit, targetAlly, enemyOwner, defPlayer);
            }
            if (!brm8CheckImmediateChoices(card, defCardUsed, owner, enemyOwner, continueFn)) continueFn();
            return true;
          }
          if (typeof brmHidePreCombatReveal === 'function') brmHidePreCombatReveal();
          pendingAttackCard = card;
          pendingDefenseCard = defCardUsed;
          pendingOnlineEffect = {
            type: 'B8_SPRING_TRAP',
            controllerPlayer: defPlayer,
            atkName: card?.titlePt || card?.name || ''
          };
          interactionState = 'ONLINE_DEFENDER_COMBAT_CHOICE';
          setBannerLog(`⚔️ Armar a Armadilha: aguardando ${enemyOwner.name} decidir troca de defensor (Online)...`, 'sys', true);
          updateArenaUI();
          return true;
        }
        v59Choose(opts, defPlayer, promptTitle, pick => {
          if (pick?.ally) brm8PerformTrapSwap(defUnit, pick.ally, enemyOwner, defPlayer);
          if (!brm8CheckImmediateChoices(card, defCardUsed, owner, enemyOwner, continueFn)) continueFn();
        });
      };
      if (typeof brmRevealCardsBeforeCombatChoice === 'function') {
        brmRevealCardsBeforeCombatChoice(card, defCardUsed, 'Armar a Armadilha', doChoice);
      } else doChoice();
      return true;
    }
  }

  // 2) Atacante: Força Intimidadora (Fearsome Strength) — Tomoe Gozen
  // INSTANTÂNEO: Tomoe Gozen pode trocar de espaço com um lutador adjacente.
  if (card && card.name === 'Fearsome Strength' && !card._b8FearsomeChecked) {
    card._b8FearsomeChecked = true;
    const atkUnit = tempAttacker?.obj;
    const atkPlayer = tempAttacker?.player || activePlayer;
    const defCancelsAtk = Boolean(
      defCardUsed && (
        defCardUsed.isFeint ||
        (defCardUsed.name === 'Flash of Steel' && tempAttacker?.isHero) ||
        (defCardUsed.name === 'Hypnotist' && enemyOwner?.id === 'jill_trent' && enemyOwner.jillGadget === 'hypnoray')
      )
    );
    if (!defCancelsAtk && atkUnit && atkUnit.pos >= 0 && !brm8IsUnitMovementLocked(atkUnit)) {
      const adjFighters = brm8AllAliveUnits().filter(entry =>
        entry.unit !== atkUnit &&
        entry.unit.pos >= 0 &&
        calcDistance(entry.unit.pos, atkUnit.pos) === 1 &&
        !brm8IsUnitMovementLocked(entry.unit)
      );
      if (adjFighters.length > 0) {
        const doChoice = () => {
          const opts = adjFighters.map(entry => {
            const leavesZone = entry.isHero && entry.owner !== owner && !brm8ShareZone(atkUnit.pos, entry.unit.pos);
            return {
              label: `🔄 Trocar de espaço com ${entry.unit.name} (casa #${entry.unit.pos + 1})${leavesZone ? ' · 🏹 +1 Oportunidade!' : ''}`,
              targetUnit: entry.unit,
              score: leavesZone ? 105 : 65
            };
          });
          opts.push({ label: '🛑 Não trocar de espaço', targetUnit: null, score: 50 });
          v59Choose(opts, atkPlayer, '🌸 FORÇA INTIMIDADORA (INSTANTÂNEO) — Trocar com lutador adjacente?', pick => {
            if (pick?.targetUnit) {
              const other = pick.targetUnit;
              const posA = atkUnit.pos;
              const posB = other.pos;
              atkUnit.pos = posB;
              other.pos = posA;
              if (window.BRMatchedFX?.odaTrapSwapFX) {
                window.BRMatchedFX.odaTrapSwapFX(posA, posB, '🌸 FORÇA INTIMIDADORA — TROCA!', 'tomoe_gozen');
              } else {
                if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tomoe_steel');
                window.BRMatchedFX?.heroAbility?.('tomoe_gozen', atkUnit.pos, 'swap');
              }
              addBattleLog(`🔄 [Força Intimidadora]: Tomoe Gozen trocou de espaço com ${other.name}!`, atkPlayer === 1 ? 'p1' : 'p2');
              brm8CheckTomoeZoneExit();
              updateArenaUI();
            }
            if (!brm8CheckImmediateChoices(card, defCardUsed, owner, enemyOwner, continueFn)) continueFn();
          });
        };
        if (typeof brmRevealCardsBeforeCombatChoice === 'function') {
          brmRevealCardsBeforeCombatChoice(card, defCardUsed, 'Força Intimidadora', doChoice);
        } else doChoice();
        return true;
      }
    }
  }

  return false;
}

function brm8PerformTrapSwap(defUnit, ally, enemyOwner, defPlayer) {
  const posA = defUnit.pos;
  const posB = ally.pos;
  defUnit.pos = posB;
  ally.pos = posA;
  const isNowHero = ally === enemyOwner;
  tempTarget = { player: defPlayer, obj: ally, isHero: isNowHero, owner: enemyOwner };
  if (window.BRMatchedFX?.odaTrapSwapFX) {
    window.BRMatchedFX.odaTrapSwapFX(posA, posB, '🔄 ARMAR A ARMADILHA!', 'oda_nobunaga');
  } else {
    if (typeof playBeta8Sfx === 'function') playBeta8Sfx('oda_command');
    window.BRMatchedFX?.heroAbility?.('oda_nobunaga', ally.pos, 'trap_swap');
  }
  addBattleLog(`🔄 [Armar a Armadilha]: ${defUnit.name} trocou de espaço com ${ally.name}, que agora é o DEFENSOR!`, defPlayer === 1 ? 'p1' : 'p2');
  brm8CheckTomoeZoneExit();
  updateArenaUI();
}

// ============================================================================
// 4. PRÉ-CANCELAMENTO (INSTANTÂNEO) E CÁLCULO DE COMBATE (DURANTE O COMBATE)
// ============================================================================
function brm8ApplyPreCancel(ctx) {
  const { owner, enemyOwner, card, defCardUsed, tempAttacker: atk, tempTarget: def } = ctx;
  const defUnit = def?.obj;
  const atkUnit = atk?.obj;

  // Defensor resolve Instantâneo PRIMEIRO:
  // 1) Tomoe Gozen — Clarão de Aço (Defesa): se atacante for herói, cancela carta do atacante
  if (defCardUsed && defCardUsed.name === 'Flash of Steel' && !ctx.defFeinted && atk?.isHero) {
    if (!ctx.atkUncancellable) {
      ctx.atkFeinted = true;
      ctx.visualLogs.push('Defesa: Clarão de Aço cancelou efeitos do herói atacante!');
      ctx.defEffectNotes.push('cancelou efeitos (contra herói)');
      if (window.BRMatchedFX?.tomoeSakuraBladeFX) {
        window.BRMatchedFX.tomoeSakuraBladeFX(atkUnit?.pos ?? defUnit?.pos, '🌸 CLARÃO DE AÇO!', 'steel');
      } else if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tomoe_steel');
    }
  }
  // 2) Tomoe Gozen — Recusar a Retirada (Defesa): não pode sair do seu espaço pelo restante do turno
  if (defCardUsed && defCardUsed.name === 'Refuse to Retreat' && !ctx.defFeinted) {
    enemyOwner.b8NoLeaveSpaceTurn = true;
    ctx.visualLogs.push('Defesa: Recusar a Retirada — Tomoe Gozen fixa no espaço até o fim do turno!');
    ctx.defEffectNotes.push('não pode sair do espaço neste turno');
    window.BRMatchedFX?.tomoeSakuraBladeFX?.(defUnit?.pos, '🌸 RECUSAR A RETIRADA!', 'steel');
  }

  // Atacante resolve Instantâneo DEPOIS (se não foi cancelado):
  // 3) Oda Nobunaga — Relâmpago e Trovão: se defensor estiver flanqueado, cancela efeitos da defesa
  if (card && card.name === 'Lightning and Thunder' && !ctx.atkFeinted && defCardUsed && brm8IsFlanked(defUnit, owner)) {
    if (!ctx.defUncancellable) {
      ctx.defFeinted = true;
      ctx.visualLogs.push('Ataque: Relâmpago e Trovão (Flanqueado) cancelou efeitos da defesa!');
      ctx.atkEffectNotes.push('flanqueado: cancelou efeitos da defesa');
      if (window.BRMatchedFX?.odaCommandFX) {
        window.BRMatchedFX.odaCommandFX(defUnit?.pos ?? atkUnit?.pos, '⚡ RELÂMPAGO E TROVÃO (FLANQUEADO)!', 'lightning');
      } else if (typeof playBeta8Sfx === 'function') playBeta8Sfx('oda_command');
    }
  }
  // 4) Tomoe Gozen — Clarão de Aço (Ataque): se defensor for herói, cancela efeitos da defesa
  if (card && card.name === 'Flash of Steel' && !ctx.atkFeinted && defCardUsed && def?.isHero) {
    if (!ctx.defUncancellable) {
      ctx.defFeinted = true;
      ctx.visualLogs.push('Ataque: Clarão de Aço cancelou efeitos do herói defensor!');
      ctx.atkEffectNotes.push('cancelou efeitos (contra herói)');
      if (window.BRMatchedFX?.tomoeSakuraBladeFX) {
        window.BRMatchedFX.tomoeSakuraBladeFX(defUnit?.pos ?? atkUnit?.pos, '🌸 CLARÃO DE AÇO!', 'steel');
      } else if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tomoe_steel');
    }
  }
}

function brm8ApplyCombatCalculation(ctx) {
  const { owner, enemyOwner, card, defCardUsed, atkFeinted, defFeinted, tempAttacker: atk, tempTarget: def } = ctx;
  const atkUnit = atk?.obj;
  const defUnit = def?.obj;

  // --- EFEITOS DURANTE O COMBATE DO DEFENSOR ---
  if (defCardUsed && !defFeinted) {
    // Oda: Mudança Decisiva (Versátil 3 -> 5 se começou o turno em espaço diferente)
    if (defCardUsed.name === 'Momentous Shift' && defUnit && Number.isInteger(defUnit.startTurnPos) && defUnit.pos !== defUnit.startTurnPos) {
      const diff = Math.max(0, 5 - (Number(defCardUsed.val) || 0));
      ctx.defPower += diff;
      ctx.visualLogs.push('Defesa: Mudança Decisiva → Valor 5!');
      ctx.defEffectNotes.push('moveu-se no turno: valor 5');
    }
    // Tomoe: Uma Oponente à Altura (Versátil 3 -> 5 contra Herói)
    if (defCardUsed.name === 'A Worthy Opponent' && atk?.isHero) {
      const diff = Math.max(0, 5 - (Number(defCardUsed.val) || 0));
      ctx.defPower += diff;
      ctx.visualLogs.push('Defesa: Uma Oponente à Altura (vs Herói) → Valor 5!');
      ctx.defEffectNotes.push('contra herói: valor 5');
    }
    // Tomoe: Atos de Valor (dano de combate máximo = 2)
    if (defCardUsed.name === 'Deeds of Valor') {
      ctx.maxCombatDamageToDefender = 2;
      ctx.visualLogs.push('Defesa: Atos de Valor — máximo de 2 de dano de combate!');
      ctx.defEffectNotes.push('dano de combate limitado a 2');
      window.BRMatchedFX?.tomoeSakuraBladeFX?.(defUnit?.pos, '🌸 ATOS DE VALOR (DANO MÁX. 2)!', 'valor');
    }
  }

  // --- EFEITOS DURANTE O COMBATE DO ATACANTE ---
  let defValueIgnored = false;
  if (card && !atkFeinted) {
    // Oda: Fogo e Chamas (Ataque 3 -> 5 se defensor estiver flanqueado)
    if (card.name === 'Fire and Flames' && brm8IsFlanked(defUnit, owner)) {
      const diff = Math.max(0, 5 - (Number(card.val) || 0));
      ctx.atkPower += diff;
      ctx.visualLogs.push('Ataque: Fogo e Chamas (Flanqueado) → Valor 5!');
      ctx.atkEffectNotes.push('flanqueado: valor 5');
      if (window.BRMatchedFX?.odaDemonKingFX) {
        window.BRMatchedFX.odaDemonKingFX(atkUnit?.pos ?? owner.pos, [defUnit?.pos], '🔥 FOGO E CHAMAS (FLANQUEADO → 5)!');
      } else if (typeof playBeta8Sfx === 'function') playBeta8Sfx('oda_demon_king');
    }
    // Oda: Mudança Decisiva (Versátil 3 -> 5 se começou o turno em espaço diferente)
    if (card.name === 'Momentous Shift' && atkUnit && Number.isInteger(atkUnit.startTurnPos) && atkUnit.pos !== atkUnit.startTurnPos) {
      const diff = Math.max(0, 5 - (Number(card.val) || 0));
      ctx.atkPower += diff;
      ctx.visualLogs.push('Ataque: Mudança Decisiva → Valor 5!');
      ctx.atkEffectNotes.push('moveu-se no turno: valor 5');
    }
    // Oda: Sol e Lua (Guarda de Honra): se oponente flanqueado, ignore valor da carta oponente
    if (card.name === 'Sun and Moon' && defCardUsed && brm8IsFlanked(defUnit, owner)) {
      ctx.defPower = 0;
      defValueIgnored = true;
      ctx.visualLogs.push('Ataque: Sol e Lua (Flanqueado) — valor da defesa IGNORADO!');
      ctx.atkEffectNotes.push('flanqueado: ignorou valor da defesa');
      if (window.BRMatchedFX?.odaCommandFX) {
        window.BRMatchedFX.odaCommandFX(defUnit?.pos ?? atkUnit?.pos, '☀ SOL E LUA — DEFESA IGNORADA!', 'sun_moon');
      } else if (typeof playBeta8Sfx === 'function') playBeta8Sfx('oda_command');
    }
    // Tomoe: Uma Oponente à Altura (Versátil 3 -> 5 contra Herói)
    if (card.name === 'A Worthy Opponent' && def?.isHero) {
      const diff = Math.max(0, 5 - (Number(card.val) || 0));
      ctx.atkPower += diff;
      ctx.visualLogs.push('Ataque: Uma Oponente à Altura (vs Herói) → Valor 5!');
      ctx.atkEffectNotes.push('contra herói: valor 5');
    }
  }

  // --- PASSIVA ODA NOBUNAGA: MESTRE ESTRATEGISTA (+1 para Guardas de Honra na zona do Oda) ---
  // Habilidade do herói (não é cancelada por Finta; mas não soma se valor da defesa foi ignorado).
  const odaAtkBonus = brm8GetOdaZoneBonus(owner, atk, !!card);
  if (odaAtkBonus > 0) {
    ctx.atkPower += odaAtkBonus;
    ctx.visualLogs.push('Passiva: Mestre Estrategista (+1 para Guarda na zona de Oda)');
    ctx.atkEffectNotes.push('Mestre Estrategista +1');
    window.BRMatchedFX?.odaCommandFX?.(atkUnit?.pos, '', 'command');
  }
  if (!defValueIgnored) {
    const odaDefBonus = brm8GetOdaZoneBonus(enemyOwner, def, !!defCardUsed);
    if (odaDefBonus > 0) {
      ctx.defPower += odaDefBonus;
      ctx.visualLogs.push('Passiva: Mestre Estrategista (+1 para Guarda na zona de Oda)');
      ctx.defEffectNotes.push('Mestre Estrategista +1');
      window.BRMatchedFX?.odaCommandFX?.(defUnit?.pos, '', 'command');
    }
  }
}

// ============================================================================
// 5. EFEITOS APÓS O COMBATE BETA 8.0
// ============================================================================
function brm8AfterCombatCard(card, state, myOwner, actorPlayer, isAttacker, queueChoices) {
  if (!card || !myOwner || !BRM8_HERO_IDS.has(myOwner.id)) return;
  const pTag = actorPlayer === 1 ? 'p1' : 'p2';
  const myPiece = isAttacker ? state.tempAttacker : state.tempTarget;
  const oppPiece = isAttacker ? state.tempTarget : state.tempAttacker;
  const myUnit = myPiece?.obj;
  const oppUnit = oppPiece?.obj;
  const oppOwner = isAttacker ? state.enemyOwner : state.owner;
  const oppPlayer = oppPiece?.player || (actorPlayer === 1 ? 2 : 1);
  const myWon = isAttacker ? state.attackerWonCombat : state.defenderWonCombat;
  const myLost = !myWon;

  // === ODA NOBUNAGA ===
  // 1) Manobras de Batalha: Compre 1 carta. Então, mova cada um de seus lutadores em até 2 espaços.
  if (card.name === 'Battle Maneuvers') {
    drawCard(myOwner);
    brmMarkCardEffect(state, isAttacker ? 'atk' : 'def', 'comprou 1 carta e move seus lutadores até 2 espaços');
    brm8AlliedUnitsOf(myOwner).forEach(u => {
      postCombatQueue.push({
        unit: { player: actorPlayer, obj: u, isHero: u === myOwner, owner: myOwner },
        dist: 2,
        controllerPlayer: actorPlayer
      });
    });
    return;
  }

  // 2) Paciência e Estratégia: Se o lutador oponente estiver flanqueado, o seu lutador recupera 2 de vida.
  if (card.name === 'Patience and Strategy') {
    if (myUnit && myUnit.hp > 0 && oppUnit && oppUnit.hp > 0 && brm8IsFlanked(oppUnit, myOwner)) {
      brm8HealUnit(myUnit, 2, 'Paciência e Estratégia', pTag);
      brmMarkCardEffect(state, isAttacker ? 'atk' : 'def', 'flanqueado: recuperou 2 de vida');
    }
    return;
  }

  // 3) Armar a Armadilha: APÓS O COMBATE: Cause 1 de dano ao lutador oponente.
  if (card.name === 'Spring the Trap') {
    if (oppUnit && oppUnit.hp > 0) {
      v59ApplyDamage(oppUnit, 1, 'Armar a Armadilha', actorPlayer);
      brmMarkCardEffect(state, isAttacker ? 'atk' : 'def', 'causou 1 de dano ao oponente');
    }
    return;
  }

  // 4) Discípulo da Guerra: Compre um número de cartas igual ao dano de combate causado.
  if (card.name === 'Student of War') {
    const dealt = Math.max(0, Number(state.actualDamage || 0));
    let drawn = 0;
    for (let i = 0; i < dealt; i++) {
      if (!drawCard(myOwner)) break;
      drawn++;
    }
    if (drawn > 0) {
      brmMarkCardEffect(state, 'atk', `comprou ${drawn} carta(s) pelo dano`);
      addBattleLog(`⚔️ [Discípulo da Guerra]: Oda Nobunaga comprou ${drawn} carta(s) pelo dano de combate!`, pTag);
    }
    return;
  }

  // === TOMOE GOZEN ===
  // 5) Clarão de Aço: APÓS O COMBATE: Se o lutador oponente estiver adjacente, cause 1 de dano a ele.
  if (card.name === 'Flash of Steel') {
    if (myUnit && myUnit.hp > 0 && oppUnit && oppUnit.hp > 0 && calcDistance(myUnit.pos, oppUnit.pos) === 1) {
      v59ApplyDamage(oppUnit, 1, 'Clarão de Aço', actorPlayer);
      brmMarkCardEffect(state, isAttacker ? 'atk' : 'def', 'adjacente: causou 1 de dano');
    }
    return;
  }

  // 6) Força Intimidadora: APÓS O COMBATE: Cause 1 de dano a um lutador adjacente.
  if (card.name === 'Fearsome Strength') {
    if (myUnit && myUnit.hp > 0 && myUnit.pos >= 0) {
      const adjEnemies = brm8AliveEnemiesOf(myOwner).filter(e => calcDistance(myUnit.pos, e.pos) === 1);
      if (adjEnemies.length === 1) {
        v59ApplyDamage(adjEnemies[0], 1, 'Força Intimidadora', actorPlayer);
        brmMarkCardEffect(state, 'atk', `causou 1 de dano em ${adjEnemies[0].name}`);
      } else if (adjEnemies.length > 1) {
        brmMarkCardEffect(state, 'atk', 'escolhe lutador adjacente para 1 de dano');
        queueChoices.push(done => {
          const opts = adjEnemies.map(e => ({
            label: `💥 Causar 1 de dano em ${e.name} (${e.hp} PV)`,
            target: e,
            score: (e === oppOwner ? 85 : 60) + (e.hp === 1 ? 45 : 0)
          }));
          v59Choose(opts, actorPlayer, '🌸 FORÇA INTIMIDADORA — Escolha um lutador adjacente para sofrer 1 de dano:', pick => {
            if (pick?.target && pick.target.hp > 0) v59ApplyDamage(pick.target, 1, 'Força Intimidadora', actorPlayer);
            done();
          });
        });
      }
    }
    return;
  }

  // 7) Recusar a Retirada: APÓS O COMBATE: Se o lutador oponente estiver adjacente, seu oponente descarta 1 carta.
  if (card.name === 'Refuse to Retreat') {
    if (myUnit && myUnit.hp > 0 && oppUnit && oppUnit.hp > 0 && calcDistance(myUnit.pos, oppUnit.pos) === 1 && oppOwner.hand.length > 0) {
      brmMarkCardEffect(state, isAttacker ? 'atk' : 'def', 'adjacente: oponente descarta 1 carta');
      queueChoices.push(done => v59ChooseDiscard(oppOwner, oppPlayer, 'Recusar a Retirada', done));
    }
    return;
  }

  // 8) Enfrente Qualquer Demônio ou Deus: Compre 1 carta. Se perdeu o combate, olhe a mão do oponente e escolha 1 para ele descartar.
  if (card.name === 'Confront Any Demon or God') {
    drawCard(myOwner);
    brmMarkCardEffect(state, isAttacker ? 'atk' : 'def', myLost ? 'comprou 1 carta + escolhe descarte do oponente' : 'comprou 1 carta');
    if (myLost && oppOwner.hand.length > 0) {
      queueChoices.push(done => {
        const runConfrontWithHand = (handList, isOnlineMasked) => {
          if (!Array.isArray(handList) || !handList.length) { done(); return; }
          const opts = handList.map((c, idx) => ({
            label: `Descartar ${c.titlePt || c.name} (${c.type} ${c.val || 0})`,
            card: brm8HydrateCardArt(c, oppOwner.id),
            cardOwnerId: oppOwner.id,
            tag: 'DESCARTAR',
            revealBadge: `👁️ MÃO DE ${oppOwner.name.toUpperCase()}`,
            idx,
            score: (Number(c.val) || 0) * 12 + (c.isFeint ? 25 : 0) + (c.type === 'ESQUEMA' ? 18 : 0)
          }));
          v59Choose(opts, actorPlayer, `🌸 ENFRENTE QUALQUER DEMÔNIO OU DEUS — Escolha 1 carta de ${oppOwner.name} para descartar:`, pick => {
            const i = Number.isInteger(pick?.idx) ? pick.idx : 0;
            if (isOnlineMasked) {
              const chosen = handList[i] || handList[0];
              if (chosen) {
                if (typeof brmOnlineQueueOpponentOp === 'function') {
                  brmOnlineQueueOpponentOp({ type: 'discardIndex', index: i, cardName: chosen.name, alreadyInDiscard: false });
                }
                if (i >= 0 && i < oppOwner.hand.length) oppOwner.hand.splice(i, 1);
                oppOwner.discard.push(chosen);
                window.BRMatchedFX?.forcedDiscard?.(oppOwner, fighter1, fighter2);
                addBattleLog(`👁️ [Enfrente Qualquer Demônio ou Deus]: ${oppOwner.name} descartou [${chosen.titlePt || chosen.name}]!`, pTag);
              }
            } else if (i >= 0 && i < oppOwner.hand.length) {
              const disc = oppOwner.hand.splice(i, 1)[0];
              oppOwner.discard.push(disc);
              window.BRMatchedFX?.forcedDiscard?.(oppOwner, fighter1, fighter2);
              addBattleLog(`👁️ [Enfrente Qualquer Demônio ou Deus]: ${oppOwner.name} descartou [${disc.titlePt || disc.name}]!`, pTag);
            }
            done();
          });
        };

        const proceedConfront = () => {
          // Online 24h: se o controlador é o jogador remoto (defensor), delega via ONLINE_B8_AFTER_COMBAT!
          if (currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && actorPlayer !== onlineMySeat) {
            pendingOnlineEffect = {
              type: 'B8_AFTER_CONFRONT',
              controllerPlayer: actorPlayer,
              targetName: oppOwner.name,
              targetId: oppOwner.id,
              revealedHand: oppOwner.hand.map(c => Object.assign({}, c))
            };
            interactionState = 'ONLINE_B8_AFTER_COMBAT';
            setBannerLog(`🌸 Enfrente Qualquer Demônio ou Deus: aguardando ${myOwner.name} escolher 1 carta para descartar (Online)...`, 'sys', true);
            updateArenaUI();
            return;
          }
          // Online 24h: se a mão do oponente está mascarada no meu PC, solicita revelação autorizada ao servidor!
          const isMasked = currentGameMode === 'online' && oppOwner.hand.some(c => c && c.hidden);
          if (isMasked && typeof window !== 'undefined' && typeof window.BRMatchedOnline?.peekOpponentHand === 'function') {
            window.BRMatchedOnline.peekOpponentHand('Enfrente Qualquer Demônio ou Deus').then(realHand => {
              runConfrontWithHand(Array.isArray(realHand) ? realHand : [], true);
            }).catch(() => done());
            return;
          }
          runConfrontWithHand(oppOwner.hand, false);
        };

        // Respeita carta "Um Mágico Nunca Revela Seus Segredos" do Houdini!
        if (typeof brm6CheckRevealHandCancel === 'function') {
          brm6CheckRevealHandCancel(actorPlayer, oppOwner, 'Enfrente Qualquer Demônio ou Deus', proceedConfront, done);
          return;
        }
        proceedConfront();
      });
    }
    return;
  }

  // 9) Cinco Contra Milhares: Se Tomoe estiver adjacente ao oponente, pode descartar 1 carta para retornar esta carta à mão.
  if (card.name === 'Five Against Thousands') {
    if (myUnit && myUnit.hp > 0 && oppUnit && oppUnit.hp > 0 && calcDistance(myUnit.pos, oppUnit.pos) === 1 && myOwner.hand.length > 0) {
      brmMarkCardEffect(state, 'atk', 'pode descartar 1 carta para recuperar Cinco Contra Milhares');
      queueChoices.push(done => {
        if (!myOwner.hand.length || myUnit.hp <= 0) { done(); return; }
        const opts = myOwner.hand.map((c, idx) => ({
          label: `Descartar [${c.titlePt || c.name}] (${c.type} ${c.val || 0}) → Recuperar Cinco Contra Milhares (ATK 4)`,
          card: brm8HydrateCardArt(c, myOwner.id),
          cardOwnerId: myOwner.id,
          tag: 'DESCARTAR P/ RECUPERAR',
          idx,
          score: (Number(c.val) || 0) <= 2 ? 85 - (Number(c.val) || 0) * 10 : 25
        }));
        opts.push({ label: '🛑 Não descartar (manter mão atual)', idx: -1, score: 52 });
        v59Choose(opts, actorPlayer, '🌸 CINCO CONTRA MILHARES — Descartar 1 carta para devolver esta carta à sua mão?', pick => {
          const idx = Number.isInteger(pick?.idx) ? pick.idx : -1;
          if (idx >= 0 && idx < myOwner.hand.length) {
            const sacrificed = myOwner.hand.splice(idx, 1)[0];
            myOwner.discard.push(sacrificed);
            const discIdx = myOwner.discard.lastIndexOf(card);
            if (discIdx >= 0) {
              const recovered = myOwner.discard.splice(discIdx, 1)[0];
              myOwner.hand.push(recovered);
              if (typeof playBeta8Sfx === 'function') playBeta8Sfx('tomoe_steel');
              addBattleLog(`🔄 [Cinco Contra Milhares]: Tomoe Gozen descartou [${sacrificed.titlePt || sacrificed.name}] e recuperou [Cinco Contra Milhares] para a mão!`, pTag);
            }
          }
          done();
        });
      });
    }
    return;
  }

  // 10) O Caminho da Guerreira: Mova o lutador oponente até 3 espaços. Depois, se ele for um herói, coloque Tomoe em um espaço adjacente a ele.
  if (card.name === "A Warrior's Way") {
    if (oppUnit && oppUnit.hp > 0 && oppUnit.pos >= 0) {
      brmMarkCardEffect(state, 'atk', oppPiece.isHero ? 'move oponente até 3 + posiciona Tomoe adjacente' : 'move oponente até 3 espaços');
      queueChoices.push(done => {
        const placeTomoeAdjacent = () => {
          if (!oppPiece.isHero || isGameOver || myUnit.hp <= 0 || oppUnit.hp <= 0 || oppUnit.pos < 0 || brm8IsUnitMovementLocked(myUnit)) {
            done();
            return;
          }
          const adjEmpty = (ADJ_LIST[oppUnit.pos] || []).filter(nid => !isNodeOccupied(nid));
          if (!adjEmpty.length) { done(); return; }
          const opts = adjEmpty.map(nid => ({
            label: `🏹 Colocar Tomoe Gozen na casa #${nid + 1}`,
            nid,
            score: 70 + (brm8ShareZone(nid, oppUnit.pos) ? 15 : 0)
          }));
          v59Choose(opts, actorPlayer, `🌸 O CAMINHO DA GUERREIRA — Escolha um espaço adjacente a ${oppUnit.name} para colocar Tomoe Gozen:`, pick => {
            if (Number.isInteger(pick?.nid)) {
              myUnit.pos = pick.nid;
              brm8SyncTomoeTrackersSilent();
              playSoundEffect('teleport.mp3', 420, 'sine', 0.14);
              window.BRMatchedFX?.heroAbility?.('tomoe_gozen', myUnit.pos, 'dash');
              addBattleLog(`🏹 [O Caminho da Guerreira]: Tomoe Gozen saltou para a casa #${myUnit.pos + 1} adjacente a ${oppUnit.name}!`, pTag);
              updateArenaUI();
            }
            done();
          });
        };

        // Empurrar/mover o oponente até 3 espaços
        if (brm8IsUnitMovementLocked(oppUnit)) {
          placeTomoeAdjacent();
          return;
        }
        const routes = getLegalMovementRoutes(oppUnit, 3, oppPlayer, false);
        const dests = [...routes.keys()];
        if (!dests.length) {
          placeTomoeAdjacent();
          return;
        }
        // Para IA: empurra o herói oponente PARA FORA da zona de Tomoe (dispara +1 dano de Ataque de Oportunidade!)
        if (currentGameMode === 'solo' && actorPlayer === 2) {
          const best = dests.map(nid => {
            const leavesZone = oppPiece.isHero && brm8ShareZone(myUnit.pos, oppUnit.pos) && !brm8ShareZone(myUnit.pos, nid);
            return { nid, score: (leavesZone ? 120 : 40) + calcDistance(oppUnit.pos, nid) * 6 };
          }).sort((a, b) => b.score - a.score)[0];
          if (best) {
            oppUnit.pos = best.nid;
            addBattleLog(`🏹 [O Caminho da Guerreira]: Tomoe Gozen moveu ${oppUnit.name} para a casa #${oppUnit.pos + 1}!`, pTag);
            brm8CheckTomoeZoneExit();
            updateArenaUI();
          }
          placeTomoeAdjacent();
          return;
        }
        // Jogador humano escolhe o destino no tabuleiro!
        v59SchemeMoveUnit(oppUnit, oppPlayer, 3, false, `🏹 O Caminho da Guerreira: mova ${oppUnit.name} em até 3 espaços`, () => {
          brm8CheckTomoeZoneExit();
          placeTomoeAdjacent();
        });
      });
    }
    return;
  }

  // 11) Testemunhe Minha Última Batalha: APÓS O COMBATE: Encerre o turno.
  if (card.name === 'Witness My Last Battle') {
    actionsLeft = 0;
    brmMarkCardEffect(state, 'atk', 'encerrou o turno');
    addBattleLog(`🌸 [Testemunhe Minha Última Batalha]: O turno de Tomoe Gozen foi encerrado após o golpe final!`, pTag);
    return;
  }
}

// ============================================================================
// 6. HUD, PREVIEW TÁTICO & INTELIGÊNCIA ARTIFICIAL BETA 8.0
// ============================================================================
function brm8GetHeroHudBadges(fighter) {
  if (!fighter) return [];
  if (fighter.id === 'oda_nobunaga') {
    const guardsInZone = (fighter.sidekicks || []).filter(s => s && s.hp > 0 && s.pos >= 0 && fighter.pos >= 0 && brm8ShareZone(fighter.pos, s.pos)).length;
    const flankedCount = brm8AliveEnemiesOf(fighter).filter(e => brm8IsFlanked(e, fighter)).length;
    const out = [guardsInZone > 0 ? `⚔️ Estrategista: +1 (${guardsInZone} Guarda${guardsInZone > 1 ? 's' : ''} na zona)` : '⚔️ Estrategista (+1 p/ Guardas na zona)'];
    if (flankedCount > 0) out.push(`🔥 FLANQUEADO ATIVO (${flankedCount})!`);
    return out;
  }
  if (fighter.id === 'tomoe_gozen') {
    const foe = brm8EnemyOf(fighter);
    const inZone = foe && foe.hp > 0 && foe.pos >= 0 && fighter.pos >= 0 && brm8ShareZone(fighter.pos, foe.pos);
    return [inZone ? '🏹 OPORTUNIDADE ATIVA (Herói na zona!)' : '🏹 Ataque de Oportunidade (1 dano ao sair)'];
  }
  return [];
}

function brm8GetCardPreviewBadge(card, owner) {
  if (!card || !owner) return '';
  if (owner.id === 'oda_nobunaga') {
    const hasFlanked = brm8AliveEnemiesOf(owner).some(e => brm8IsFlanked(e, owner));
    if (card.name === 'Fire and Flames' && hasFlanked) return '🔥 ALVO FLANQUEADO: VALOR 5!';
    if (card.name === 'Sun and Moon' && hasFlanked) return '☀️ ALVO FLANQUEADO: IGNORA VALOR INIMIGO!';
    if (card.name === 'Lightning and Thunder' && hasFlanked) return '⚡ ALVO FLANQUEADO: CANCELA DEFESA!';
    if (card.name === 'Demon King of the Sixth Heaven' && hasFlanked) return '🔥 ALVO FLANQUEADO: 2 DE DANO!';
    if (card.who === 'SIDEKICK') return '⚔️ GUARDA NA ZONA DE ODA: +1 VALOR';
  }
  if (owner.id === 'tomoe_gozen') {
    if (card.name === 'Witness My Last Battle') return '🌸 SÓ ADJACENTE · FACE PARA CIMA · ENCERRA TURNO';
    if (card.name === 'A Worthy Opponent') return '🏹 CONTRA HERÓI: VALOR 5!';
    if (card.name === 'Deeds of Valor') return '🛡️ MÁXIMO 2 DE DANO DE COMBATE';
  }
  return '';
}

function brm8AiScoreScheme(ai, player, card, myFighters, enemyFighters) {
  if (!ai || !card || !BRM8_HERO_IDS.has(ai.id)) return 0;
  if (card.name === 'Demon King of the Sixth Heaven') {
    const flanked = brm8AliveEnemiesOf(ai).filter(e => brm8IsFlanked(e, ai)).length;
    return flanked > 0 ? 84 + flanked * 22 : 4;
  }
  if (card.name === 'Reinforce') {
    const missing = brm8AlliedUnitsOf(ai).reduce((s, u) => s + Math.max(0, (u.maxHp || u.hp) - u.hp), 0);
    return 66 + Math.min(20, missing * 4);
  }
  if (card.name === "Lord Kiso's Final Stand") {
    return ai.hp <= 11 ? 74 : 62;
  }
  return 0;
}

function brm8AiAttackBonus(ai, atkUnit, tgtUnit, card) {
  if (!ai || !card || !BRM8_HERO_IDS.has(ai.id)) return 0;
  let bonus = 0;
  if (ai.id === 'oda_nobunaga') {
    const flanked = tgtUnit?.obj && brm8IsFlanked(tgtUnit.obj, ai);
    if (!atkUnit?.isHero && brm8GetOdaZoneBonus(ai, atkUnit, true) > 0) bonus += 1.2;
    if (card.name === 'Fire and Flames' && flanked) bonus += 2.6;
    if (card.name === 'Sun and Moon' && flanked) bonus += 3.2;
    if (card.name === 'Lightning and Thunder' && flanked) bonus += 2.2;
    if (card.name === 'Momentous Shift' && atkUnit?.obj && atkUnit.obj.pos !== atkUnit.obj.startTurnPos) bonus += 2.2;
    if (card.name === 'Student of War') bonus += 1.5;
  }
  if (ai.id === 'tomoe_gozen') {
    if (card.name === 'A Worthy Opponent' && tgtUnit?.isHero) bonus += 2.4;
    if (card.name === 'Witness My Last Battle') bonus += (actionsLeft <= 1 ? 3.5 : 1.2);
    if (card.name === 'Five Against Thousands' && atkUnit?.obj && tgtUnit?.obj && calcDistance(atkUnit.obj.pos, tgtUnit.obj.pos) === 1) bonus += 1.5;
    if (card.name === "A Warrior's Way" && tgtUnit?.isHero) bonus += 1.8;
  }
  return bonus;
}

function brm8HandleOnlineDefenderChoice(fx, myFighter, onlineSeat, sendBack) {
  if (!fx || fx.type !== 'B8_SPRING_TRAP') return false;
  const defUnit = tempTarget?.obj || myFighter;
  const adjAllies = defUnit && defUnit.pos >= 0 && !brm8IsUnitMovementLocked(defUnit)
    ? brm8AlliedUnitsOf(myFighter).filter(u => u !== defUnit && u.pos >= 0 && calcDistance(u.pos, defUnit.pos) === 1 && !brm8IsUnitMovementLocked(u))
    : [];
  const opts = adjAllies.map(ally => ({
    label: `🔄 Trocar com ${ally.name} (${ally.hp} PV)`,
    swapAllyName: ally.name,
    score: 80
  }));
  opts.push({ label: `🛡️ Manter ${defUnit?.name || myFighter.name} como defensor`, swapAllyName: '', score: 45 });
  v59Choose(opts, onlineSeat, '⚔️ ARMAR A ARMADILHA — Trocar com lutador aliado adjacente?', pick => {
    if (typeof pendingDefenseCard !== 'undefined' && pendingDefenseCard) {
      pendingDefenseCard._b8TrapOnlineResolved = true;
      pendingDefenseCard._b8TrapSwapAllyName = pick?.swapAllyName || '';
    }
    sendBack('b8-spring-trap-chosen');
  });
  return true;
}

function brm8HandleOnlineAfterCombat(fx, myFighter, onlineSeat) {
  if (!fx || !fx.type || !String(fx.type).startsWith('B8_AFTER_')) return false;
  const pTag = onlineSeat === 1 ? 'p1' : 'p2';
  const oppOwner = onlineSeat === 1 ? fighter2 : fighter1;
  const finish = (evTag) => {
    updateArenaUI();
    brmOnlineResumeAfterEffect();
    if (typeof window !== 'undefined' && window.BRMatchedOnline?.isActive?.()) {
      window.BRMatchedOnline.scheduleSync(evTag || 'b8-after-combat-resolved');
    }
  };
  if (fx.type === 'B8_AFTER_CONFRONT') {
    const handList = Array.isArray(fx.revealedHand) ? fx.revealedHand : [];
    if (!handList.length) { finish('b8-confront-empty'); return true; }
    const opts = handList.map((c, idx) => ({
      label: `Descartar ${c.titlePt || c.name} (${c.type} ${c.val || 0})`,
      card: brm8HydrateCardArt(c, fx.targetId || oppOwner?.id),
      cardOwnerId: fx.targetId || oppOwner?.id,
      tag: 'DESCARTAR',
      revealBadge: `👁️ MÃO DE ${String(fx.targetName || oppOwner?.name || 'OPONENTE').toUpperCase()}`,
      idx,
      score: (Number(c.val) || 0) * 12
    }));
    v59Choose(opts, onlineSeat, `🌸 ENFRENTE QUALQUER DEMÔNIO OU DEUS — Escolha 1 carta de ${fx.targetName || oppOwner?.name} para descartar:`, pick => {
      const i = Number.isInteger(pick?.idx) ? pick.idx : 0;
      const chosen = handList[i] || handList[0];
      if (chosen) {
        if (typeof brmOnlineQueueOpponentOp === 'function') {
          brmOnlineQueueOpponentOp({ type: 'discardIndex', index: i, cardName: chosen.name, alreadyInDiscard: false });
        }
        if (oppOwner && i >= 0 && i < oppOwner.hand.length) oppOwner.hand.splice(i, 1);
        if (oppOwner) oppOwner.discard.push(chosen);
        window.BRMatchedFX?.forcedDiscard?.(oppOwner, fighter1, fighter2);
        addBattleLog(`👁️ [Enfrente Qualquer Demônio ou Deus]: ${oppOwner?.name || 'Oponente'} descartou [${chosen.titlePt || chosen.name}]!`, pTag);
      }
      finish('b8-confront-resolved');
    });
    return true;
  }
  return false;
}

// Exposição global limpa
if (typeof globalThis !== 'undefined') {
  globalThis.brm8HandleOnlineDefenderChoice = brm8HandleOnlineDefenderChoice;
  globalThis.brm8HandleOnlineAfterCombat = brm8HandleOnlineAfterCombat;
  globalThis.BRM8_HERO_IDS = BRM8_HERO_IDS;
  globalThis.brm8IsFlanked = brm8IsFlanked;
  globalThis.brm8GetOdaZoneBonus = brm8GetOdaZoneBonus;
  globalThis.brm8InitFighter = brm8InitFighter;
  globalThis.brm8SyncTomoeTrackersSilent = brm8SyncTomoeTrackersSilent;
  globalThis.brm8CheckTomoeZoneExit = brm8CheckTomoeZoneExit;
  globalThis.brm8OnTurnStartAuto = brm8OnTurnStartAuto;
  globalThis.brm8IsUnitMovementLocked = brm8IsUnitMovementLocked;
  globalThis.brm8CleanCardFlags = brm8CleanCardFlags;
  globalThis.brm8ResolveScheme = brm8ResolveScheme;
  globalThis.brm8CheckImmediateChoices = brm8CheckImmediateChoices;
  globalThis.brm8ApplyPreCancel = brm8ApplyPreCancel;
  globalThis.brm8ApplyCombatCalculation = brm8ApplyCombatCalculation;
  globalThis.brm8AfterCombatCard = brm8AfterCombatCard;
  globalThis.brm8GetHeroHudBadges = brm8GetHeroHudBadges;
  globalThis.brm8GetCardPreviewBadge = brm8GetCardPreviewBadge;
  globalThis.brm8AiScoreScheme = brm8AiScoreScheme;
  globalThis.brm8AiAttackBonus = brm8AiAttackBonus;
}

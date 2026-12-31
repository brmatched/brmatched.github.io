// ============================================================================
// BRMATCHED BETA 7.0 — MOTOR DOS 4 NOVOS HERÓIS (TALES TO AMAZE)
// Nikola Tesla • Dra. Jill Trent & Daisy • Annie Christmas & Charlie • Fantomas
// Compatível com Solo vs IA, 2 Jogadores (Local) e Online 24h (protocolo v7).
// ============================================================================

const BRM7_HERO_IDS = new Set(['nikola_tesla', 'jill_trent', 'annie_christmas', 'fantomas']);

function brm7OwnerPlayer(owner) {
  if (!owner) return 1;
  if (typeof fighter1 !== 'undefined' && owner === fighter1) return 1;
  if (typeof fighter2 !== 'undefined' && owner === fighter2) return 2;
  return 1;
}

function brm7EnemyOf(owner) {
  if (typeof fighter1 === 'undefined' || typeof fighter2 === 'undefined') return null;
  return owner === fighter1 ? fighter2 : fighter1;
}

function brm7AllAliveUnits() {
  const out = [];
  if (typeof fighter1 !== 'undefined' && fighter1) {
    if (fighter1.hp > 0 && fighter1.pos >= 0) out.push(fighter1);
    (fighter1.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  }
  if (typeof fighter2 !== 'undefined' && fighter2) {
    if (fighter2.hp > 0 && fighter2.pos >= 0) out.push(fighter2);
    (fighter2.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  }
  return out;
}

function brm7AliveEnemiesOf(owner) {
  const foe = brm7EnemyOf(owner);
  if (!foe) return [];
  const out = [];
  if (foe.hp > 0 && foe.pos >= 0) out.push(foe);
  (foe.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  return out;
}

function brm7AlliedUnitsOf(owner) {
  if (!owner) return [];
  const out = [];
  if (owner.hp > 0 && owner.pos >= 0) out.push(owner);
  (owner.sidekicks || []).forEach(s => { if (s && s.hp > 0 && s.pos >= 0) out.push(s); });
  return out;
}

function brm7IsAiPlayer(playerNum) {
  return typeof currentGameMode !== 'undefined' && currentGameMode === 'solo' && playerNum === 2;
}

function brm7ShuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function brm7HealUnit(unit, amount, sourceLabel, pTag) {
  if (!unit || unit.hp <= 0 || amount <= 0) return 0;
  const maxHp = unit.maxHp || (unit.owner?.sidekick?.hp) || unit.hp;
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

function brm7GetUnitZones(pos) {
  if (!Number.isInteger(pos) || pos < 0 || typeof BOARD_NODES === 'undefined') return [];
  return BOARD_NODES[pos]?.zones || [];
}

function brm7ShareZone(posA, posB) {
  const zA = brm7GetUnitZones(posA);
  const zB = brm7GetUnitZones(posB);
  return zA.some(z => zB.includes(z));
}

function brm7EmptyNodesInZoneOf(pos) {
  if (!Number.isInteger(pos) || pos < 0 || typeof BOARD_NODES === 'undefined') return [];
  const zones = brm7GetUnitZones(pos);
  if (!zones.length) return [];
  return BOARD_NODES
    .filter(n => n && !isNodeOccupied(n.id) && (n.zones || []).some(z => zones.includes(z)))
    .map(n => n.id);
}

// ============================================================================
// 1. INICIALIZAÇÃO, CICLO DE TURNO E TRAVAS GLOBAIS DE MOVIMENTO / DANO
// ============================================================================
function brm7InitFighter(fighter) {
  if (!fighter) return;
  fighter.teslaCoils = fighter.id === 'nikola_tesla' ? 1 : 0;
  fighter.jillGadget = fighter.id === 'jill_trent' ? 'hypnoray' : '';
  fighter.b7ManeuveredThisTurn = false;
  fighter.b7NoLeaveSpaceTurn = false;
  fighter.b7AnnieMinHp1Turn = false;
  fighter.b7IndestructibleCombat = false;
  (fighter.sidekicks || []).forEach(s => {
    if (s) s.b7IndestructibleCombat = false;
  });
}

function brm7OnManeuverAction(fighter) {
  if (!fighter) return;
  fighter.b7ManeuveredThisTurn = true;
}

function brm7ClearCombatFlags() {
  [typeof fighter1 !== 'undefined' ? fighter1 : null, typeof fighter2 !== 'undefined' ? fighter2 : null].forEach(f => {
    if (!f) return;
    f.b7IndestructibleCombat = false;
    (f.sidekicks || []).forEach(s => { if (s) s.b7IndestructibleCombat = false; });
  });
}

function brm7OnTurnStartAuto(nextFighter) {
  [typeof fighter1 !== 'undefined' ? fighter1 : null, typeof fighter2 !== 'undefined' ? fighter2 : null].forEach(f => {
    if (!f) return;
    f.b7NoLeaveSpaceTurn = false;
    f.b7AnnieMinHp1Turn = false;
    f.b7IndestructibleCombat = false;
    (f.sidekicks || []).forEach(s => { if (s) s.b7IndestructibleCombat = false; });
  });
  if (nextFighter) {
    nextFighter.b7ManeuveredThisTurn = false;
  }
}

function brm7OnTurnEndAuto(endingFighter, playerNum) {
  if (!endingFighter || endingFighter.hp <= 0 || isGameOver) return;
  if (endingFighter.id === 'nikola_tesla') {
    const cur = Number(endingFighter.teslaCoils || 0);
    if (cur < 2) {
      endingFighter.teslaCoils = Math.min(2, cur + 1);
      const pTag = playerNum === 1 ? 'p1' : 'p2';
      if (endingFighter.pos >= 0) {
        if (typeof spawnFloatingText === 'function') spawnFloatingText(endingFighter.pos, `⚡ BOBINA ${endingFighter.teslaCoils}/2`, '#a855f7');
        window.BRMatchedFX?.teslaCoilFX?.(endingFighter.pos, `⚡ Bobina carregada (${endingFighter.teslaCoils}/2)!`);
      }
      if (typeof addBattleLog === 'function') {
        addBattleLog(`⚡ SOBRECARGA ELÉTRICA: Nikola Tesla carregou 1 bobina ao final do turno (${endingFighter.teslaCoils}/2).`, pTag);
      }
    }
  }
}

function brm7IsUnitMovementLocked(fighterObj) {
  if (!fighterObj) return false;
  const owner = fighterObj.owner || fighterObj;
  return !!(owner?.b7NoLeaveSpaceTurn || fighterObj.b7NoLeaveSpaceTurn);
}

function brm7IsIndestructibleNonCombat(target) {
  if (!target) return false;
  return !!target.b7IndestructibleCombat;
}

function brm7ClampAnnieHpAfterDamage(target, newHp) {
  if (!target || !target.isHero || target.id !== 'annie_christmas') return newHp;
  if (target.b7AnnieMinHp1Turn && newHp < 1) {
    if (target.pos >= 0) window.BRMatchedFX?.anniePearlsFX?.(target.pos, '👑 RAINHA DO MISSISSIPI! (Sobrevive com 1 PV!)', 'queen');
    return 1;
  }
  return newHp;
}

function brm7ChargeTeslaCoils(tesla, amount, sourceLabel, pTag) {
  if (!tesla || tesla.id !== 'nikola_tesla') return 0;
  const before = Number(tesla.teslaCoils || 0);
  tesla.teslaCoils = Math.min(2, before + amount);
  const gained = tesla.teslaCoils - before;
  if (gained > 0 && tesla.pos >= 0) {
    if (typeof spawnFloatingText === 'function') spawnFloatingText(tesla.pos, `⚡ +${gained} BOBINA (${tesla.teslaCoils}/2)`, '#a855f7');
    window.BRMatchedFX?.teslaCoilFX?.(tesla.pos, '');
  }
  if (sourceLabel && typeof addBattleLog === 'function') {
    addBattleLog(`⚡ [${sourceLabel}]: Nikola Tesla agora está com ${tesla.teslaCoils}/2 bobinas carregadas.`, pTag || 'sys');
  }
  return gained;
}

function brm7DischargeTeslaCoils(tesla, count, sourceLabel, pTag) {
  if (!tesla || tesla.id !== 'nikola_tesla' || count <= 0) return false;
  const cur = Number(tesla.teslaCoils || 0);
  if (cur < count) return false;
  tesla.teslaCoils = Math.max(0, cur - count);
  if (tesla.pos >= 0) {
    window.BRMatchedFX?.teslaCoilFX?.(tesla.pos, `⚡ -${count} Bobina (${tesla.teslaCoils}/2)`, 'discharge');
  }
  if (sourceLabel && typeof addBattleLog === 'function') {
    addBattleLog(`⚡ [${sourceLabel}]: Nikola Tesla descarregou ${count} bobina(s) (restam ${tesla.teslaCoils}/2).`, pTag || 'sys');
  }
  return true;
}

// ============================================================================
// 2. HABILIDADES DE INÍCIO DE TURNO (TESLA SOBRECARGA & JILL TRENT DISPOSITIVO)
// ============================================================================
function brm7HasTurnStartAbility(nextFighter) {
  if (!nextFighter || nextFighter.hp <= 0) return false;
  if (nextFighter.id === 'nikola_tesla' && Number(nextFighter.teslaCoils || 0) >= 2) {
    const adj = brm7AliveEnemiesOf(nextFighter).filter(e =>
      (typeof brm9DistanceBetweenUnits === 'function' ? brm9DistanceBetweenUnits(nextFighter, e) : calcDistance(nextFighter.pos, e.pos)) === 1
    );
    if (adj.length > 0) return true;
  }
  if (nextFighter.id === 'jill_trent') return true;
  return false;
}

function brm7RunTurnStartAbility(nextFighter, finishedFighter, playerNum, finish) {
  if (!nextFighter || nextFighter.hp <= 0) return false;
  const pTag = playerNum === 1 ? 'p1' : 'p2';

  // NIKOLA TESLA — Sobrecarga Elétrica (início do turno com 2 bobinas carregadas)
  if (nextFighter.id === 'nikola_tesla' && Number(nextFighter.teslaCoils || 0) >= 2) {
    const adjEnemies = brm7AliveEnemiesOf(nextFighter).filter(e =>
      (typeof brm9DistanceBetweenUnits === 'function' ? brm9DistanceBetweenUnits(nextFighter, e) : calcDistance(nextFighter.pos, e.pos)) === 1
    );
    if (adjEnemies.length > 0) {
      window.BRMatchedFX?.teslaCoilFX?.(nextFighter.pos, '⚡ SOBRECARGA ELÉTRICA! (-1 PV + Empurrão)', 'overload');
      window.BRMatchedFX?.areaBurst?.(nextFighter.pos, 'spectral');
      if (typeof playSoundEffect === 'function') playSoundEffect('tesla_atack.wav', 620, 'sawtooth', 0.16);
      addBattleLog(`⚡ SOBRECARGA ELÉTRICA: Ambas as bobinas de Tesla estão carregadas! ${adjEnemies.length} inimigo(s) adjacente(s) sofrem 1 de dano!`, pTag);
      adjEnemies.forEach(e => {
        if (e.hp > 0) v59ApplyDamage(e, 1, 'Sobrecarga Elétrica (Tesla)', playerNum);
      });
      if (isGameOver) { finish(); return true; }
      const surviving = adjEnemies.filter(e => e.hp > 0 && e.pos >= 0);
      if (!surviving.length) { finish(); return true; }

      // Move cada oponente adjacente em até 1 espaço (IA afasta de Tesla; humano escolhe)
      const moveNext = (i) => {
        if (i >= surviving.length || isGameOver) { updateArenaUI(); finish(); return; }
        const enemy = surviving[i];
        const emptyAdj = (getValidMoves(enemy, 1, brm7OwnerPlayer(enemy.owner || enemy)) || []);
        if (!emptyAdj.length) { moveNext(i + 1); return; }
        if (brm7IsAiPlayer(playerNum)) {
          let best = emptyAdj[0];
          let bestD = calcDistance(best, nextFighter.pos);
          emptyAdj.forEach(n => {
            const d = calcDistance(n, nextFighter.pos);
            if (d > bestD) { bestD = d; best = n; }
          });
          const from = enemy.pos;
          window.BRMatchedFX?.moveUnit?.(enemy, from, best, 'walk');
          enemy.pos = best;
          addBattleLog(`⚡ Sobrecarga Elétrica empurrou ${enemy.name} para o espaço #${best + 1}.`, pTag);
          moveNext(i + 1);
          return;
        }
        const opts = [
          ...emptyAdj.map(nid => ({ label: `Mover ${enemy.name} para casa #${nid + 1}`, pos: nid, score: calcDistance(nid, nextFighter.pos) * 10 })),
          { label: `Não mover ${enemy.name}`, pos: -1, score: 0 }
        ];
        v59Choose(opts, playerNum, `⚡ Sobrecarga Elétrica: mover ${enemy.name} até 1 espaço?`, pick => {
          if (pick && Number.isInteger(pick.pos) && pick.pos >= 0 && !isNodeOccupied(pick.pos)) {
            const from = enemy.pos;
            window.BRMatchedFX?.moveUnit?.(enemy, from, pick.pos, 'walk');
            enemy.pos = pick.pos;
            addBattleLog(`⚡ Sobrecarga Elétrica moveu ${enemy.name} para a casa #${pick.pos + 1}.`, pTag);
          }
          moveNext(i + 1);
        });
      };
      moveNext(0);
      return true;
    }
  }

  // DRA. JILL TRENT — Tecnologia de Combate (escolher dispositivo no início do turno)
  if (nextFighter.id === 'jill_trent') {
    const needHeal = nextFighter.hp < nextFighter.maxHp;
    const hasHighCards = (nextFighter.hand || []).some(c => c && (c.type === 'ATAQUE' || c.type === 'VERSATIL') && Number(c.val) >= 4);
    const hasLowCards = (nextFighter.hand || []).some(c => c && (c.type === 'ATAQUE' || c.type === 'VERSATIL') && Number(c.val) <= 3);
    const hasHypnotist = (nextFighter.hand || []).some(c => c && c.name === 'Hypnotist');
    const scoreHypno = 50 + (hasLowCards ? 18 : 0) + (hasHypnotist ? 22 : 0) + (needHeal ? 0 : 12);
    const scoreTonic = 45 + (needHeal ? 32 : 0) + (hasHighCards ? 15 : 0);

    const opts = [
      {
        label: '🔫 Disparador de Raios Hipnóticos — (Ataque com valor impresso menor: +REFORÇO do topo rival; ativa Hipnotista)',
        gadget: 'hypnoray',
        card: {
          name: 'Hypnoray Blaster',
          titlePt: 'Disparador de Raios Hipnóticos',
          type: 'ESQUEMA',
          val: 0,
          img: 'LAYOUT/ACESSÓRIOS/hypnoray blaster_acessorio jill trent.png',
          desc: 'DURANTE O COMBATE: Se o valor impresso da sua carta for menor que o do seu oponente, revele a carta do topo do baralho do oponente e aumente seu ataque pelo valor de REFORÇO dela.'
        },
        cardOwnerId: 'jill_trent',
        squareArt: true,
        tag: nextFighter.jillGadget !== 'tonic' ? '✓ ATUAL · 🔫 RAIO' : '🔫 RAIO HIPNÓTICO',
        revealBadge: '🔬 TECNOLOGIA DE COMBATE — ESCOLHA SEU DISPOSITIVO ATIVO',
        score: scoreHypno
      },
      {
        label: '🧪 Tônico Ultrabiótico — (Ataque com valor impresso maior: Jill Trent recupera +1 PV após o combate)',
        gadget: 'tonic',
        card: {
          name: 'Ultrabiotic Tonic',
          titlePt: 'Tônico Ultrabiótico',
          type: 'ESQUEMA',
          val: 0,
          img: 'LAYOUT/ACESSÓRIOS/ultrabiotic tonic_acessorio jill trent.png',
          desc: 'APÓS O COMBATE: Se o valor impresso da sua carta for maior que o do seu oponente, Dra. Jill Trent recupera 1 de vida.'
        },
        cardOwnerId: 'jill_trent',
        squareArt: true,
        tag: nextFighter.jillGadget === 'tonic' ? '✓ ATUAL · 🧪 TÔNICO' : '🧪 TÔNICO ULTRABIÓTICO',
        revealBadge: '🔬 TECNOLOGIA DE COMBATE — ESCOLHA SEU DISPOSITIVO ATIVO',
        score: scoreTonic
      }
    ];
    v59Choose(opts, playerNum, '🔬 Tecnologia de Combate: escolha o dispositivo ativo neste turno', pick => {
      const chosen = pick?.gadget === 'tonic' ? 'tonic' : 'hypnoray';
      nextFighter.jillGadget = chosen;
      const gName = chosen === 'hypnoray' ? 'Disparador de Raios Hipnóticos' : 'Tônico Ultrabiótico';
      if (nextFighter.pos >= 0) {
        if (typeof spawnFloatingText === 'function') spawnFloatingText(nextFighter.pos, chosen === 'hypnoray' ? '🔫 RAIO HIPNÓTICO' : '🧪 TÔNICO', '#22d3ee');
        window.BRMatchedFX?.jillGadgetFX?.(nextFighter.pos, `🔬 Dispositivo ativo: ${gName}`, chosen);
      }
      addBattleLog(`🔬 TECNOLOGIA DE COMBATE: Dra. Jill Trent ativou [${gName}] neste turno.`, pTag);
      updateArenaUI();
      finish();
    });
    return true;
  }

  return false;
}

// ============================================================================
// 3. ESQUEMAS DO BETA 7.0
// ============================================================================
function brm7ResolveScheme(owner, card, player) {
  if (!owner || !card || !BRM7_HERO_IDS.has(owner.id)) return false;
  const pTag = player === 1 ? 'p1' : 'p2';

  // NIKOLA TESLA — Carga Completa (Carregue ambas as bobinas. Ganhe 1 ação.)
  if (owner.id === 'nikola_tesla' && card.name === 'Fully Charged') {
    brm7ChargeTeslaCoils(owner, 2, 'Carga Completa', pTag);
    actionsLeft += 1;
    if (owner.pos >= 0) spawnFloatingText(owner.pos, '⚡ 2/2 • +1 AÇÃO!', '#a855f7');
    addBattleLog(`⚡ [Carga Completa]: Nikola Tesla carregou ambas as bobinas (2/2) e ganhou +1 ação!`, pTag);
    brmRobinResumeScheme();
    return true;
  }

  // NIKOLA TESLA — Controle Remoto (Mova todos os lutadores adversários em até 2 espaços. Ganhe 1 ação.)
  if (owner.id === 'nikola_tesla' && card.name === 'Remote Control') {
    actionsLeft += 1;
    const enemies = brm7AliveEnemiesOf(owner);
    if (owner.pos >= 0) window.BRMatchedFX?.teslaCoilFX?.(owner.pos, '⚡ Controle Remoto! (+1 Ação)');
    addBattleLog(`⚡ [Controle Remoto]: Nikola Tesla ganhou +1 ação e move cada lutador adversário em até 2 espaços!`, pTag);
    if (!enemies.length) {
      brmRobinResumeScheme();
      return true;
    }
    const enemyPlayer = player === 1 ? 2 : 1;
    enemies.forEach(e => {
      postCombatQueue.push({
        unit: { player: enemyPlayer, obj: e, isHero: !!e.isHero, owner: e.owner || brm7EnemyOf(owner) },
        dist: 2,
        controllerPlayer: player
      });
    });
    processNextPostCombatMove();
    return true;
  }

  // DRA. JILL TRENT (DAISY) — Ajudante Prestativa (Embaralhe até 3 cartas da Dra. Jill Trent do descarte no baralho. Compre 1 carta.)
  if (owner.id === 'jill_trent' && card.name === 'Helpful Assistant') {
    const isJillHeroCard = (c) => !!(c && c !== card && c.who === 'HERO' && c.name !== 'Helpful Assistant');
    const eligible = (owner.discard || []).filter(isJillHeroCard);
    const finishHelper = (pickedCards) => {
      let shuffled = 0;
      pickedCards.forEach(pc => {
        const idx = owner.discard.indexOf(pc);
        if (idx >= 0) {
          owner.deck.push(owner.discard.splice(idx, 1)[0]);
          shuffled++;
        }
      });
      if (shuffled > 0) brm7ShuffleArray(owner.deck);
      drawCard(owner);
      const daisy = (owner.sidekicks || []).find(s => s.hp > 0 && s.pos >= 0);
      if (daisy?.pos >= 0) window.BRMatchedFX?.jillGadgetFX?.(daisy.pos, `🔧 Ajudante Prestativa! (+${shuffled} no deck)`, 'tonic');
      addBattleLog(`🔧 [Ajudante Prestativa]: Daisy embaralhou ${shuffled} carta(s) da Dra. Jill Trent no baralho e comprou 1 carta!`, pTag);
      brmRobinResumeScheme();
    };
    if (!eligible.length) {
      finishHelper([]);
      return true;
    }
    if (brm7IsAiPlayer(player)) {
      const sorted = [...eligible].sort((a, b) => ((Number(b.val) || 0) + (Number(b.boost) || 0)) - ((Number(a.val) || 0) + (Number(a.boost) || 0)));
      finishHelper(sorted.slice(0, 3));
      return true;
    }
    const chosen = [];
    const pickNext = (step) => {
      const pool = (owner.discard || []).filter(c => isJillHeroCard(c) && !chosen.includes(c));
      if (step >= 3 || !pool.length) { finishHelper(chosen); return; }
      const opts = [
        ...pool.map(c => ({
          label: `↩️ Embaralhar [${c.titlePt || c.name}] (${c.type} ${c.val || 0})`,
          card: brm7HydrateCardArt(c, owner.id),
          cardOwnerId: owner.id,
          tag: '↩️ EMBARALHAR',
          revealBadge: `🔧 DESCARTE DE ${String(owner.name || 'DRA. JILL TRENT').toUpperCase()}`,
          score: (Number(c.val) || 0) * 10
        })),
        { label: `✓ Concluir (${chosen.length} selecionada(s))`, done: true, stop: true, score: -1 }
      ];
      v59Choose(opts, player, `🔧 Ajudante Prestativa: embaralhar carta ${step + 1}/3 do descarte no baralho`, pick => {
        if (!pick || pick.done || !pick.card) { finishHelper(chosen); return; }
        chosen.push(pick.card);
        pickNext(step + 1);
      });
    };
    pickNext(0);
    return true;
  }

  // ANNIE CHRISTMAS — Mais Algumas Pérolas (Cause 2 de dano a cada lutador adjacente a Annie Christmas.)
  if (owner.id === 'annie_christmas' && card.name === 'A Few More Pearls') {
    const adj = brm7AllAliveUnits().filter(u => u !== owner && calcDistance(owner.pos, u.pos) === 1);
    if (owner.pos >= 0) {
      window.BRMatchedFX?.anniePearlsFX?.(owner.pos, '⚓ Mais Algumas Pérolas! (-2 PV nos adjacentes)');
      window.BRMatchedFX?.areaBurst?.(owner.pos, 'crimson');
    }
    adj.forEach(u => v59ApplyDamage(u, 2, 'Mais Algumas Pérolas', player));
    addBattleLog(`⚓ [Mais Algumas Pérolas]: causou 2 de dano a ${adj.length} lutador(es) adjacente(s) a Annie!`, pTag);
    if (!isGameOver) brmRobinResumeScheme();
    return true;
  }

  // ANNIE CHRISTMAS — Ordens da Capitã (Coloque Annie em espaço vazio em sua zona; depois outro aliado em espaço vazio na zona de Annie. +1 ação.)
  if (owner.id === 'annie_christmas' && card.name === "Captain's Orders") {
    actionsLeft += 1;
    if (brm7IsUnitMovementLocked(owner)) {
      addBattleLog(`⚓ [Ordens da Capitã]: +1 ação! Lutadores impedidos de sair de seus espaços neste turno (Grito Aterrorizante).`, pTag);
      brmRobinResumeScheme();
      return true;
    }
    const placeCharlie = () => {
      const charlie = (owner.sidekicks || []).find(s => s.hp > 0 && s.pos >= 0);
      if (!charlie || isGameOver || brm7IsUnitMovementLocked(charlie)) { brmRobinResumeScheme(); return; }
      const cNodes = brm7EmptyNodesInZoneOf(owner.pos);
      if (!cNodes.length) { brmRobinResumeScheme(); return; }
      const foe = brm7EnemyOf(owner);
      const opts = cNodes.map(nid => ({
        label: `🎩 Colocar Charlie na casa #${nid + 1}`,
        pos: nid,
        score: (foe && foe.pos >= 0 && brm7ShareZone(nid, foe.pos) ? 40 : 10) + (calcDistance(nid, owner.pos) === 1 ? 20 : 0)
      }));
      v59Choose(opts, player, '⚓ Ordens da Capitã: coloque Charlie em um espaço vazio na zona de Annie', pick => {
        if (pick && Number.isInteger(pick.pos) && !isNodeOccupied(pick.pos)) {
          const oldP = charlie.pos;
          window.BRMatchedFX?.moveUnit?.(charlie, oldP, pick.pos, 'teleport');
          charlie.pos = pick.pos;
          addBattleLog(`🎩 [Ordens da Capitã]: Charlie reposicionado para a casa #${pick.pos + 1}!`, pTag);
        }
        brmRobinResumeScheme();
      });
    };

    const aNodes = brm7EmptyNodesInZoneOf(owner.pos);
    if (!aNodes.length) {
      addBattleLog(`⚓ [Ordens da Capitã]: +1 ação! Sem espaço vazio livre na zona de Annie.`, pTag);
      placeCharlie();
      return true;
    }
    const foe = brm7EnemyOf(owner);
    const optsA = aNodes.map(nid => ({
      label: `⚓ Colocar Annie na casa #${nid + 1}`,
      pos: nid,
      score: foe && foe.pos >= 0 ? (30 - calcDistance(nid, foe.pos) * 5) : 10
    }));
    v59Choose(optsA, player, '⚓ Ordens da Capitã (+1 Ação): coloque Annie em um espaço vazio na sua zona', pick => {
      if (pick && Number.isInteger(pick.pos) && !isNodeOccupied(pick.pos)) {
        const oldP = owner.pos;
        window.BRMatchedFX?.moveUnit?.(owner, oldP, pick.pos, 'teleport');
        owner.pos = pick.pos;
        window.BRMatchedFX?.anniePearlsFX?.(pick.pos, '⚓ Ordens da Capitã! (+1 Ação)');
        addBattleLog(`⚓ [Ordens da Capitã]: Annie foi para a casa #${pick.pos + 1} e ganhou +1 ação!`, pTag);
      }
      placeCharlie();
    });
    return true;
  }

  // FANTOMAS — Fortaleza Alpina (1 carta do descarte embaralhada no deck + compra 2 + move até 4 espaços)
  if (owner.id === 'fantomas' && card.name === 'Alpine Fortress') {
    const eligible = (owner.discard || []).filter(c => c && c !== card);
    const finishAlpine = (chosenCard) => {
      if (chosenCard) {
        const idx = owner.discard.indexOf(chosenCard);
        if (idx >= 0) {
          owner.deck.push(owner.discard.splice(idx, 1)[0]);
          brm7ShuffleArray(owner.deck);
          addBattleLog(`💀 [Fortaleza Alpina]: embaralhou [${chosenCard.titlePt || chosenCard.name}] de volta no baralho.`, pTag);
        }
      }
      drawCard(owner);
      drawCard(owner);
      if (owner.pos >= 0) window.BRMatchedFX?.fantomasGoldFX?.(owner.pos, '💀 Fortaleza Alpina! (+2 cartas, Mov. 4)');
      addBattleLog(`💀 [Fortaleza Alpina]: Fantomas comprou 2 cartas e pode mover até 4 espaços!`, pTag);
      if (!isGameOver && owner.hp > 0 && owner.pos >= 0) {
        postCombatQueue.push({ unit: { player, obj: owner, isHero: true, owner }, dist: 4, controllerPlayer: player });
        processNextPostCombatMove();
      } else {
        brmRobinResumeScheme();
      }
    };
    if (!eligible.length) {
      finishAlpine(null);
      return true;
    }
    const opts = eligible.map(c => ({
      label: `↩️ Embaralhar [${c.titlePt || c.name}] (${c.type} ${c.val || 0})`,
      card: brm7HydrateCardArt(c, owner.id),
      cardOwnerId: owner.id,
      tag: '↩️ EMBARALHAR',
      revealBadge: `💀 DESCARTE DE ${String(owner.name || 'FANTOMAS').toUpperCase()}`,
      score: (Number(c.val) || 0) * 12 + (c.name === 'Super Strength' || c.name === 'He Laughs at Your Feebleness' ? 20 : 0)
    }));
    v59Choose(opts, player, '💀 Fortaleza Alpina: escolha 1 carta do descarte para embaralhar no baralho', pick => {
      finishAlpine(pick?.card || eligible[0]);
    });
    return true;
  }

  // FANTOMAS — Chegada no Exato Momento (Coloque Fantomas em qualquer espaço vazio)
  if (owner.id === 'fantomas' && card.name === 'Arrive Just in Time') {
    if (brm7IsUnitMovementLocked(owner)) {
      addBattleLog(`💀 [Chegada no Exato Momento]: Fantomas não pode sair de seu espaço neste turno (Grito Aterrorizante).`, pTag);
      brmRobinResumeScheme();
      return true;
    }
    const emptyNodes = (typeof BOARD_NODES !== 'undefined' ? BOARD_NODES : [])
      .filter(n => n && !isNodeOccupied(n.id))
      .map(n => n.id);
    if (!emptyNodes.length) {
      brmRobinResumeScheme();
      return true;
    }
    const foe = brm7EnemyOf(owner);
    const opts = emptyNodes.map(nid => ({
      label: `💀 Colocar Fantomas na casa #${nid + 1}`,
      pos: nid,
      score: foe && foe.pos >= 0 ? (calcDistance(nid, foe.pos) === 1 ? 100 : (30 - calcDistance(nid, foe.pos) * 4)) : 10
    }));
    v59Choose(opts, player, '💀 Chegada no Exato Momento: coloque Fantomas em qualquer espaço vazio', pick => {
      if (pick && Number.isInteger(pick.pos) && !isNodeOccupied(pick.pos)) {
        const oldP = owner.pos;
        window.BRMatchedFX?.moveUnit?.(owner, oldP, pick.pos, 'teleport');
        owner.pos = pick.pos;
        window.BRMatchedFX?.fantomasGoldFX?.(pick.pos, '💀 Chegada no Exato Momento!');
        addBattleLog(`💀 [Chegada no Exato Momento]: Fantomas surgiu na casa #${pick.pos + 1}!`, pTag);
      }
      brmRobinResumeScheme();
    });
    return true;
  }

  return false;
}

// ============================================================================
// 4. ESCOLHAS PRÉ-COMBATE (INSTANTÂNEO & DURANTE O COMBATE)
// ============================================================================
function brm7CardIsUncancellable(cardObj, cardOwner) {
  if (!cardObj) return false;
  if (cardObj.uncancellable) return true;
  if (cardOwner?.id === 'sherlock' && cardObj.who !== 'ANY') return true;
  return false;
}

function brm7HydrateCardArt(cardObj, ownerId) {
  if (!cardObj || typeof cardObj !== 'object') return cardObj;
  if (typeof cardObj.img === 'string' && cardObj.img) return cardObj;
  if (typeof HEROES_DATA !== 'undefined' && Array.isArray(HEROES_DATA)) {
    const hero = HEROES_DATA.find(h => h && h.id === ownerId);
    const tpl = hero?.cards?.find(c => c && (c.name === cardObj.name || (cardObj.titlePt && c.titlePt === cardObj.titlePt)))
      || HEROES_DATA.flatMap(h => h?.cards || []).find(c => c && c.name === cardObj.name);
    if (tpl && tpl.img) {
      return Object.assign({}, tpl, cardObj, { img: tpl.img });
    }
  }
  return cardObj;
}

function brm7PeekOpponentTopCards(oppOwner, refDefCard, count = 1) {
  const realLen = oppOwner?.deck?.length || 0;
  if (realLen <= 0) return [];
  const n = Math.min(count, realLen);
  const isMasked = (oppOwner.deck || []).some(c => c && c.hidden);
  if (isMasked && Array.isArray(refDefCard?._b7OnlineDefTopCards) && refDefCard._b7OnlineDefTopCards.length > 0) {
    return refDefCard._b7OnlineDefTopCards.slice(0, n).map(c => Object.assign({}, c));
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    const c = oppOwner.deck[realLen - 1 - i];
    if (c) out.push(c);
  }
  return out;
}

function brm7CheckImmediateChoices(card, defCardUsed, owner, defender, elemCanceledAtk = false, onDone = null) {
  return brm7CheckPreCombatChoices(card, defCardUsed, owner, defender, onDone, 'IMMEDIATE', elemCanceledAtk);
}

function brm7CheckDuringCombatChoices(card, defCardUsed, owner, defender, elemCanceledAtk = false, onDone = null) {
  return brm7CheckPreCombatChoices(card, defCardUsed, owner, defender, onDone, 'DURING', elemCanceledAtk);
}

function brm7CheckPreCombatChoices(card, defCardUsed, owner, defender, onDone = null, phase = 'ALL', elemCanceledAtk = false) {
  const atkP = tempAttacker?.player || brm7OwnerPlayer(owner);
  const defP = tempTarget?.player || brm7OwnerPlayer(defender);
  const isOnline = typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined';
  const resume = () => {
    if (typeof brmHidePreCombatReveal === 'function') brmHidePreCombatReveal();
    if (typeof onDone === 'function') { onDone(); return; }
    checkAttackBoostPhase(pendingAttackCard || card, pendingDefenseCard || defCardUsed);
  };
  const revealFirst = (title, fn) => {
    if (typeof brmShowPreCombatReveal === 'function') brmShowPreCombatReveal(card, defCardUsed, title);
    fn();
  };
  const delegateToDefenderOnline = (fxObj, bannerMsg) => {
    if (typeof brmHidePreCombatReveal === 'function') brmHidePreCombatReveal();
    pendingAttackCard = card;
    pendingDefenseCard = defCardUsed;
    pendingOnlineEffect = Object.assign({
      controllerPlayer: defP,
      attackCardPreview: card ? {
        name: card.name,
        titlePt: card.titlePt || card.name,
        val: Number(card.val || 0),
        boost: Number(card.boost || 0),
        img: card.img || ''
      } : null
    }, fxObj);
    interactionState = 'ONLINE_DEFENDER_COMBAT_CHOICE';
    setBannerLog(bannerMsg, 'sys', true);
    updateArenaUI();
    return true;
  };

  // Verifica se algum lado já foi cancelado previamente (respeitando imunidade de Sherlock/Watson e uncancellable)
  const atkImmune = brm7CardIsUncancellable(card, owner);
  const defImmune = brm7CardIsUncancellable(defCardUsed, defender);
  const defHasHypnoCancel = !!(defCardUsed?.name === 'Hypnotist' && defender?.id === 'jill_trent' && defender.jillGadget === 'hypnoray');
  const atkPreFeint = !!(card && (card.isFeint || (card.name === 'Surprise Attack' && owner?.id === 'invisible') || card._b7CancelOpp) && !defImmune);
  const defPreFeint = !!(!atkImmune && (elemCanceledAtk || (defCardUsed && !atkPreFeint && (defCardUsed.isFeint || defCardUsed._b7CancelOpp || defHasHypnoCancel))));

  if (phase === 'ALL' || phase === 'IMMEDIATE') {
    // Ativa proteções e travas INSTANTÂNEAS do Defensor antes de qualquer efeito INSTANTÂNEO do Atacante (ex.: O Igual de Grendel / Voleio Surpresa)
    if (defCardUsed && !atkPreFeint) {
      if (defCardUsed.name === 'Indestructible Cloth' && tempTarget?.obj && !defCardUsed._b7ClothPreApplied) {
        defCardUsed._b7ClothPreApplied = true;
        tempTarget.obj.b7IndestructibleCombat = true;
      }
      if (defCardUsed.name === 'Mississippi Queen' && defender?.id === 'annie_christmas' && !defCardUsed._b7QueenPreApplied) {
        defCardUsed._b7QueenPreApplied = true;
        defender.b7AnnieMinHp1Turn = true;
      }
      if (defCardUsed.name === 'Terrifying Roar' && !defCardUsed._b7RoarPreApplied) {
        defCardUsed._b7RoarPreApplied = true;
        if (owner) owner.b7NoLeaveSpaceTurn = true;
        if (defender) defender.b7NoLeaveSpaceTurn = true;
      }
    }

  // --- A) DEFENSOR INSTANTÂNEO ---
  // 1. Nikola Tesla (DEF): Bobinas Polifásicas (0 / 1 / 2 bobinas)
  if (defCardUsed?.name === 'Polyphase Coils' && defender?.id === 'nikola_tesla' && !defCardUsed._b7PolyResolved && !atkPreFeint) {
    const coils = Number(defender.teslaCoils || 0);
    if (coils > 0 && card) {
      const applyPolyDef = (sp) => {
        defCardUsed._b7PolyResolved = true;
        if (sp >= 1 && brm7DischargeTeslaCoils(defender, sp, 'Bobinas Polifásicas', defP === 1 ? 'p1' : 'p2')) {
          defCardUsed._b7CancelOpp = true;
          if (sp >= 2) defCardUsed._b7IgnoreOppVal = true;
        }
        resume();
      };
      if (defCardUsed._b7OnlinePolySpend !== undefined) {
        const sp = Number(defCardUsed._b7OnlinePolySpend || 0);
        delete defCardUsed._b7OnlinePolySpend;
        applyPolyDef(sp);
        return true;
      }
      if (isOnline && defP !== onlineMySeat) {
        return delegateToDefenderOnline(
          { type: 'B7_POLY_DEF', coils, atkVal: Number(card.val || 0) },
          `⚡ Bobinas Polifásicas: aguardando ${defender.name} decidir quantas bobinas descarregar (Online)...`
        );
      }
      defCardUsed._b7PolyResolved = true;
      const opts = [];
      if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas — Cancelar efeitos E ignorar valor do ataque!', spend: 2, score: (Number(card.val) || 0) >= 4 ? 110 : 70 });
      opts.push({ label: '⚡ Descarregar 1 bobina — Cancelar todos os efeitos da carta do oponente', spend: 1, score: 80 });
      opts.push({ label: 'Não descarregar bobinas', spend: 0, score: 15 });
      revealFirst('Bobinas Polifásicas (INSTANTÂNEO)', () => {
        v59Choose(opts, defP, `⚡ Bobinas Polifásicas (${coils}/2 bobinas): descarregar?`, pick => {
          applyPolyDef(Number(pick?.spend || 0));
        });
      });
      return true;
    }
    defCardUsed._b7PolyResolved = true;
  }

  // 2. Annie Christmas (DEF): Um Par de Brinde (revelar 2 cartas de mesmo nome na mão para cancelar efeitos)
  if (defCardUsed?.name === 'Quite a Pair' && defender?.id === 'annie_christmas' && !defCardUsed._b7PairResolved && !atkPreFeint) {
    if (defCardUsed._b7OnlinePairName !== undefined) {
      const pairName = String(defCardUsed._b7OnlinePairName || '');
      delete defCardUsed._b7OnlinePairName;
      defCardUsed._b7PairResolved = true;
      if (pairName) {
        defCardUsed._b7CancelOpp = true;
        addBattleLog(`⚓ [Um Par de Brinde]: ${defender.name} revelou um par de [${pairName}] e cancelou os efeitos do oponente!`, defP === 1 ? 'p1' : 'p2');
      }
      resume();
      return true;
    }
    if (isOnline && defP !== onlineMySeat && (defender.hand?.length || 0) >= 2 && card) {
      return delegateToDefenderOnline(
        { type: 'B7_PAIR_DEF' },
        `⚓ Um Par de Brinde: aguardando ${defender.name} verificar par na mão (Online)...`
      );
    }
    defCardUsed._b7PairResolved = true;
    const pairs = brm7FindNamePairs(defender.hand);
    if (pairs.length > 0 && card) {
      const opts = [
        ...pairs.map(name => ({ label: `🃏 Revelar par de [${name}] → Cancelar efeitos do oponente!`, pairName: name, score: 95 })),
        { label: 'Não revelar par', pairName: '', score: 10 }
      ];
      revealFirst('Um Par de Brinde (INSTANTÂNEO)', () => {
        v59Choose(opts, defP, '⚓ Um Par de Brinde: revelar 2 cartas com o mesmo nome para cancelar efeitos?', pick => {
          if (pick?.pairName) {
            defCardUsed._b7CancelOpp = true;
            addBattleLog(`⚓ [Um Par de Brinde]: ${defender.name} revelou um par de [${pick.pairName}] e cancelou os efeitos do oponente!`, defP === 1 ? 'p1' : 'p2');
          }
          resume();
        }, true);
      });
      return true;
    }
  }

  // 3. Annie Christmas (DEF): Lábia Afiada (Annie e Charlie podem trocar de espaços e trocar o defensor)
  if (defCardUsed?.name === 'Slick Talker' && defender?.id === 'annie_christmas' && !defCardUsed._b7SlickResolved && !atkPreFeint) {
    const charlie = (defender.sidekicks || []).find(s => s && s.hp > 0 && s.pos >= 0);
    if (charlie && defender.hp > 0 && defender.pos >= 0 && tempTarget?.obj && !brm7IsUnitMovementLocked(defender)) {
      const otherIsCharlie = tempTarget.isHero;
      const applySlickSwap = (doSwap) => {
        defCardUsed._b7SlickResolved = true;
        if (doSwap) {
          const pA = defender.pos, pC = charlie.pos;
          window.BRMatchedFX?.moveUnit?.(defender, pA, pC, 'teleport');
          window.BRMatchedFX?.moveUnit?.(charlie, pC, pA, 'teleport');
          defender.pos = pC;
          charlie.pos = pA;
          tempTarget = otherIsCharlie
            ? { player: defP, obj: charlie, isHero: false, owner: defender }
            : { player: defP, obj: defender, isHero: true, owner: defender };
          window.BRMatchedFX?.anniePearlsFX?.(tempTarget.obj.pos, `⚓ Lábia Afiada! ${tempTarget.obj.name} defende!`);
          addBattleLog(`⚓ [Lábia Afiada]: Annie e Charlie trocaram de lugar! ${tempTarget.obj.name} agora é o defensor!`, defP === 1 ? 'p1' : 'p2');
          updateArenaUI();
        }
        resume();
      };
      if (defCardUsed._b7OnlineSlickSwap !== undefined) {
        const doSwap = !!defCardUsed._b7OnlineSlickSwap;
        delete defCardUsed._b7OnlineSlickSwap;
        applySlickSwap(doSwap);
        return true;
      }
      if (isOnline && defP !== onlineMySeat) {
        return delegateToDefenderOnline(
          { type: 'B7_SLICK_DEF', otherLabel: otherIsCharlie ? 'Charlie' : 'Annie', annieHp: defender.hp, otherIsCharlie },
          `⚓ Lábia Afiada: aguardando ${defender.name} decidir se troca Annie ↔ Charlie (Online)...`
        );
      }
      defCardUsed._b7SlickResolved = true;
      const opts = [
        { label: `🔄 Trocar Annie ↔ Charlie de lugar (${otherIsCharlie ? 'Charlie' : 'Annie'} passa a defender!)`, swap: true, score: otherIsCharlie && defender.hp <= 6 ? 90 : 30 },
        { label: 'Manter posições atuais', swap: false, score: 50 }
      ];
      revealFirst('Lábia Afiada (INSTANTÂNEO)', () => {
        v59Choose(opts, defP, '⚓ Lábia Afiada: trocar Annie e Charlie de espaços?', pick => {
          applySlickSwap(!!pick?.swap);
        });
      });
      return true;
    }
    defCardUsed._b7SlickResolved = true;
  }

  // Reavalia defPreFeint caso Bobinas Polifásicas (DEF) ou Um Par de Brinde (DEF) tenha acabado de ativar _b7CancelOpp
  const defPreFeintNow = !!(!atkImmune && (elemCanceledAtk || (defCardUsed && !atkPreFeint && (defCardUsed.isFeint || defCardUsed._b7CancelOpp || defHasHypnoCancel))));

  // Ativa trava INSTANTÂNEA de Grito Aterrorizante (ATK) se o ataque não foi cancelado pelo defensor
  if (card && !defPreFeintNow && card.name === 'Terrifying Roar' && !card._b7RoarPreApplied) {
    card._b7RoarPreApplied = true;
    if (owner) owner.b7NoLeaveSpaceTurn = true;
    if (defender) defender.b7NoLeaveSpaceTurn = true;
  }

  // --- B) ATACANTE INSTANTÂNEO ---
  // 4. Nikola Tesla (ATK): Bobinas Polifásicas
  if (card?.name === 'Polyphase Coils' && owner?.id === 'nikola_tesla' && !card._b7PolyResolved && !defPreFeintNow) {
    card._b7PolyResolved = true;
    const coils = Number(owner.teslaCoils || 0);
    if (coils > 0 && defCardUsed) {
      const opts = [];
      if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas — Cancelar efeitos E ignorar valor da defesa!', spend: 2, score: (Number(defCardUsed.val) || 0) >= 3 ? 115 : 70 });
      opts.push({ label: '⚡ Descarregar 1 bobina — Cancelar efeitos da defesa', spend: 1, score: 80 });
      opts.push({ label: 'Não descarregar bobinas', spend: 0, score: 15 });
      revealFirst('Bobinas Polifásicas (INSTANTÂNEO)', () => {
        v59Choose(opts, atkP, `⚡ Bobinas Polifásicas (${coils}/2 bobinas): descarregar?`, pick => {
          const sp = Number(pick?.spend || 0);
          if (sp >= 1 && brm7DischargeTeslaCoils(owner, sp, 'Bobinas Polifásicas', atkP === 1 ? 'p1' : 'p2')) {
            card._b7CancelOpp = true;
            if (sp >= 2) card._b7IgnoreOppVal = true;
          }
          resume();
        });
      });
      return true;
    }
  }

  // 5. Annie Christmas (ATK): Um Par de Brinde
  if (card?.name === 'Quite a Pair' && owner?.id === 'annie_christmas' && !card._b7PairResolved && !defPreFeintNow) {
    card._b7PairResolved = true;
    const pairs = brm7FindNamePairs(owner.hand);
    if (pairs.length > 0 && defCardUsed) {
      const opts = [
        ...pairs.map(name => ({ label: `🃏 Revelar par de [${name}] → Cancelar efeitos da defesa!`, pairName: name, score: 95 })),
        { label: 'Não revelar par', pairName: '', score: 10 }
      ];
      revealFirst('Um Par de Brinde (INSTANTÂNEO)', () => {
        v59Choose(opts, atkP, '⚓ Um Par de Brinde: revelar 2 cartas com o mesmo nome para cancelar efeitos?', pick => {
          if (pick?.pairName) {
            card._b7CancelOpp = true;
            addBattleLog(`⚓ [Um Par de Brinde]: ${owner.name} revelou um par de [${pick.pairName}] e cancelou os efeitos da defesa!`, atkP === 1 ? 'p1' : 'p2');
          }
          resume();
        }, true);
      });
      return true;
    }
  }

  // 6. Annie Christmas (ATK): Um Extra de Brinde (Lagniappe — até 2 dano em Annie para comprar a mesma qtd de cartas)
  if (card?.name === 'Lagniappe' && owner?.id === 'annie_christmas' && !card._b7LagniappeResolved && !defPreFeintNow) {
    card._b7LagniappeResolved = true;
    const tgtHp = Number(tempTarget?.obj?.hp || 0);
    const maxSelf = Math.min(2, Math.max(0, owner.hp - 1));
    if (maxSelf > 0) {
      const opts = [];
      if (maxSelf >= 2) opts.push({ label: '💔 Sofrer 2 de dano → Comprar 2 cartas (pode ativar Colar de Pérolas +2!)', dmg: 2, score: (owner.hp >= tgtHp && owner.hp - 2 < tgtHp) ? 115 : (owner.hp >= 6 ? 70 : 15) });
      opts.push({ label: '💔 Sofrer 1 de dano → Comprar 1 carta', dmg: 1, score: (owner.hp === tgtHp && owner.hp - 1 < tgtHp) ? 110 : 55 });
      opts.push({ label: 'Não sofrer dano (0 cartas)', dmg: 0, score: 30 });
      revealFirst('Um Extra de Brinde (INSTANTÂNEO)', () => {
        v59Choose(opts, atkP, '⚓ Um Extra de Brinde: sofrer até 2 de dano em Annie para comprar cartas?', pick => {
          const d = Number(pick?.dmg || 0);
          if (d > 0) {
            v59ApplyDamage(owner, d, 'Um Extra de Brinde', atkP);
            for (let i = 0; i < d; i++) drawCard(owner);
            window.BRMatchedFX?.anniePearlsFX?.(owner.pos, `⚓ Extra de Brinde: -${d} PV / +${d} carta(s)!`);
          }
          resume();
        });
      });
      return true;
    }
  }

  if (phase === 'IMMEDIATE') return false;
  }

  // --- C) DURANTE O COMBATE (TESLA & ANNIE) ---
  // 7. Nikola Tesla (DEF): Radiação de Raio-X (revela topo rival + descarrega 0/1/2)
  if (defCardUsed?.name === 'X-Ray Radiation' && defender?.id === 'nikola_tesla' && !defCardUsed._b7XrayResolved && !atkPreFeint) {
    if (owner.deck?.length > 0) {
      const topCard = owner.deck[owner.deck.length - 1];
      const topTitle = topCard?.titlePt || topCard?.name || 'Carta do topo';
      const topBoost = Number(topCard?.boost ?? 0);
      const coils = Number(defender.teslaCoils || 0);
      const applyXrayDef = (sp) => {
        defCardUsed._b7XrayResolved = true;
        addBattleLog(`⚡ [Radiação de Raio-X]: topo do baralho de ${owner.name} revelado → [${topTitle}] (BOOST +${topBoost})!`, defP === 1 ? 'p1' : 'p2');
        if (sp >= 1 && brm7DischargeTeslaCoils(defender, sp, 'Radiação de Raio-X', defP === 1 ? 'p1' : 'p2')) {
          const disc = owner.deck.pop();
          if (disc) owner.discard.push(disc);
          if (sp >= 2) defCardUsed._b7XrayBoost = topBoost;
        }
        resume();
      };
      if (defCardUsed._b7OnlineXraySpend !== undefined) {
        const sp = Number(defCardUsed._b7OnlineXraySpend || 0);
        delete defCardUsed._b7OnlineXraySpend;
        applyXrayDef(sp);
        return true;
      }
      if (coils > 0) {
        const spotTop = brm7HydrateCardArt(topCard, owner.id);
        if (isOnline && defP !== onlineMySeat) {
          return delegateToDefenderOnline(
            { type: 'B7_XRAY_DEF', coils, topTitle, topBoost, topCard: spotTop ? { name: spotTop.name, titlePt: spotTop.titlePt || spotTop.name, type: spotTop.type, val: Number(spotTop.val || 0), boost: Number(spotTop.boost || 0), img: spotTop.img || '', who: spotTop.who || '', desc: spotTop.desc || '' } : null, topOwnerId: owner.id },
            `⚡ Radiação de Raio-X: aguardando ${defender.name} decidir quantas bobinas descarregar (Online)...`
          );
        }
        defCardUsed._b7XrayResolved = true;
        const spotMeta = spotTop?.img ? { spotlightCard: spotTop, spotlightOwnerId: owner.id, spotlightBadge: `⚡ TOPO REVELADO DE ${String(owner.name || 'OPONENTE').toUpperCase()}` } : {};
        const opts = [];
        if (coils >= 2) opts.push({ ...spotMeta, label: `⚡⚡ Descarregar 2 bobinas → Descartar [${topTitle}] e somar +${topBoost} à defesa!`, spend: 2, score: topBoost >= 2 ? 100 : 40 });
        opts.push({ ...spotMeta, label: `⚡ Descarregar 1 bobina → Descartar [${topTitle}]`, spend: 1, score: 50 });
        opts.push({ ...spotMeta, label: 'Não descarregar bobinas', spend: 0, score: 35 });
        revealFirst('Radiação de Raio-X (DURANTE O COMBATE)', () => {
          v59Choose(opts, defP, `⚡ Raio-X revelou [${topTitle}] (Boost +${topBoost}):`, pick => {
            applyXrayDef(Number(pick?.spend || 0));
          });
        });
        return true;
      }
      defCardUsed._b7XrayResolved = true;
      addBattleLog(`⚡ [Radiação de Raio-X]: topo do baralho de ${owner.name} revelado → [${topTitle}] (BOOST +${topBoost})!`, defP === 1 ? 'p1' : 'p2');
    } else {
      defCardUsed._b7XrayResolved = true;
    }
  }

  // 8. Nikola Tesla (ATK): Raio da Morte (Death Ray — 0/1/2 bobinas → 3 / 5 / 7)
  if (card?.name === 'Death Ray' && owner?.id === 'nikola_tesla' && !card._b7DeathRayResolved && !defPreFeint) {
    card._b7DeathRayResolved = true;
    const coils = Number(owner.teslaCoils || 0);
    if (coils > 0) {
      const opts = [];
      if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas → Valor do Raio da Morte é 7!', spend: 2, score: 115 });
      opts.push({ label: '⚡ Descarregar 1 bobina → Valor do Raio da Morte é 5!', spend: 1, score: 85 });
      opts.push({ label: 'Manter valor 3 (0 bobinas)', spend: 0, score: 20 });
      revealFirst('Raio da Morte (DURANTE O COMBATE)', () => {
        v59Choose(opts, atkP, `⚡ Raio da Morte (${coils}/2 bobinas): descarregar para aumentar o valor?`, pick => {
          const sp = Number(pick?.spend || 0);
          if (sp >= 1 && brm7DischargeTeslaCoils(owner, sp, 'Raio da Morte', atkP === 1 ? 'p1' : 'p2')) {
            card._b7DeathRayVal = sp >= 2 ? 7 : 5;
          }
          resume();
        });
      });
      return true;
    }
  }

  // 9. Nikola Tesla (ATK): Radiação de Raio-X
  if (card?.name === 'X-Ray Radiation' && owner?.id === 'nikola_tesla' && !card._b7XrayResolved && !defPreFeint) {
    card._b7XrayResolved = true;
    if (defender.deck?.length > 0) {
      const peeked = brm7PeekOpponentTopCards(defender, defCardUsed, 1);
      const topCard = peeked[0] || defender.deck[defender.deck.length - 1];
      const topTitle = topCard?.hidden ? 'Carta do topo' : (topCard?.titlePt || topCard?.name || 'Carta do topo');
      const topBoost = topCard?.hidden ? 2 : Number(topCard?.boost || 0);
      const coils = Number(owner.teslaCoils || 0);
      addBattleLog(`⚡ [Radiação de Raio-X]: topo do baralho de ${defender.name} revelado → [${topTitle}] (BOOST +${topBoost})!`, atkP === 1 ? 'p1' : 'p2');
      if (coils > 0) {
        const spotTop = topCard && !topCard.hidden ? brm7HydrateCardArt(topCard, defender.id) : null;
        const spotMeta = spotTop?.img ? { spotlightCard: spotTop, spotlightOwnerId: defender.id, spotlightBadge: `⚡ TOPO REVELADO DE ${String(defender.name || 'OPONENTE').toUpperCase()}` } : {};
        const opts = [];
        if (coils >= 2) opts.push({ ...spotMeta, label: `⚡⚡ Descarregar 2 bobinas → Descartar [${topTitle}] e somar +${topBoost} ao ataque!`, spend: 2, score: topBoost >= 2 ? 105 : 40 });
        opts.push({ ...spotMeta, label: `⚡ Descarregar 1 bobina → Descartar [${topTitle}]`, spend: 1, score: 50 });
        opts.push({ ...spotMeta, label: 'Não descarregar bobinas', spend: 0, score: 30 });
        revealFirst('Radiação de Raio-X (DURANTE O COMBATE)', () => {
          v59Choose(opts, atkP, `⚡ Raio-X revelou [${topTitle}] (Boost +${topBoost}):`, pick => {
            const sp = Number(pick?.spend || 0);
            if (sp >= 1 && brm7DischargeTeslaCoils(owner, sp, 'Radiação de Raio-X', atkP === 1 ? 'p1' : 'p2')) {
              const isMaskedDefDeck = isOnline && defender.deck.some(c => c && c.hidden);
              if (isMaskedDefDeck) {
                defender.deck.pop();
                if (topCard && !topCard.hidden) {
                  const realCopy = Object.assign({}, topCard);
                  delete realCopy.hidden;
                  defender.discard.push(realCopy);
                  if (typeof brmOnlineQueueOpponentOp === 'function') brmOnlineQueueOpponentOp({ type: 'discardTopDeck', cardName: realCopy.name });
                } else if (typeof brmOnlineQueueOpponentOp === 'function') {
                  brmOnlineQueueOpponentOp({ type: 'discardTopDeck' });
                }
                if (Array.isArray(defCardUsed?._b7OnlineDefTopCards)) defCardUsed._b7OnlineDefTopCards.shift();
              } else {
                const disc = defender.deck.pop();
                if (disc) defender.discard.push(disc);
              }
              if (sp >= 2) card._b7XrayBoost = topBoost;
            }
            resume();
          });
        });
        return true;
      }
    }
  }

  // 10. Annie Christmas / Charlie (ATK): Jogo de Fundo (Bottom Dealing — revela fundo do deck, soma boost, coloca topo ou fundo)
  if (card?.name === 'Bottom Dealing' && owner?.id === 'annie_christmas' && !card._b7BottomResolved && !defPreFeint) {
    card._b7BottomResolved = true;
    if (owner.deck?.length > 0) {
      const bottomCard = owner.deck[0];
      const boostVal = Number(bottomCard.boost || 0);
      card._b7BottomBoost = boostVal;
      const spotBottom = brm7HydrateCardArt(bottomCard, owner.id);
      const spotMeta = spotBottom?.img ? { spotlightCard: spotBottom, spotlightOwnerId: owner.id, spotlightBadge: '🎩 CARTA REVELADA DO FUNDO DO BARALHO' } : {};
      const opts = [
        { ...spotMeta, label: `⬆️ Colocar [${bottomCard.titlePt || bottomCard.name}] no TOPO do baralho`, toTop: true, score: (Number(bottomCard.val) || 0) >= 4 ? 85 : 35 },
        { ...spotMeta, label: `⬇️ Manter [${bottomCard.titlePt || bottomCard.name}] no FUNDO do baralho`, toTop: false, score: 55 }
      ];
      revealFirst('Jogo de Fundo (DURANTE O COMBATE)', () => {
        v59Choose(opts, atkP, `🎩 Jogo de Fundo revelou [${bottomCard.titlePt || bottomCard.name}] (+${boostVal} ATK):`, pick => {
          if (pick?.toTop && owner.deck.length > 1) {
            const moved = owner.deck.shift();
            owner.deck.push(moved);
            addBattleLog(`🎩 [Jogo de Fundo]: +${boostVal} ATK! [${moved.titlePt || moved.name}] foi colocada no topo do baralho.`, atkP === 1 ? 'p1' : 'p2');
          } else {
            addBattleLog(`🎩 [Jogo de Fundo]: +${boostVal} ATK! [${bottomCard.titlePt || bottomCard.name}] permaneceu no fundo do baralho.`, atkP === 1 ? 'p1' : 'p2');
          }
          resume();
        });
      });
      return true;
    }
  }

  return false;
}

function brm7FindNamePairs(hand) {
  const counts = {};
  (hand || []).forEach(c => {
    if (!c || c.hidden) return;
    const key = c.titlePt || c.name;
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.keys(counts).filter(k => counts[k] >= 2);
}

function brm7HandleOnlineDefenderChoice(fx, myFighter, onlineSeat, sendBackToResolve) {
  if (!fx || !fx.type || !String(fx.type).startsWith('B7_')) return false;
  const finishSend = (tag) => {
    if (typeof brmHidePreCombatReveal === 'function') brmHidePreCombatReveal();
    sendBackToResolve(tag);
  };
  const runAfterOnlineReveal = (label, openFn) => {
    const atkPreview = fx.attackCardPreview || pendingAttackCard;
    if (atkPreview && typeof brmRevealCardsBeforeCombatChoice === 'function') {
      brmRevealCardsBeforeCombatChoice(atkPreview, pendingDefenseCard, label, openFn);
    } else {
      openFn();
    }
    return true;
  };

  if (fx.type === 'B7_POLY_DEF' && pendingDefenseCard) {
    const coils = Number(myFighter?.teslaCoils ?? fx.coils ?? 0);
    const atkVal = Number(fx.atkVal ?? pendingAttackCard?.val ?? 0);
    return runAfterOnlineReveal('Bobinas Polifásicas (INSTANTÂNEO)', () => {
      const opts = [];
      if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas — Cancelar efeitos E ignorar valor do ataque!', spend: 2, score: atkVal >= 4 ? 110 : 70 });
      if (coils >= 1) opts.push({ label: '⚡ Descarregar 1 bobina — Cancelar todos os efeitos da carta do oponente', spend: 1, score: 80 });
      opts.push({ label: 'Não descarregar bobinas', spend: 0, score: 15 });
      v59Choose(opts, onlineSeat, `⚡ Bobinas Polifásicas (${coils}/2 bobinas): descarregar?`, pick => {
        pendingDefenseCard._b7OnlinePolySpend = Number(pick?.spend || 0);
        finishSend('b7-poly-def-chosen');
      });
    });
  }

  if (fx.type === 'B7_PAIR_DEF' && pendingDefenseCard) {
    const pairs = brm7FindNamePairs(myFighter?.hand);
    if (!pairs.length) {
      pendingDefenseCard._b7OnlinePairName = '';
      finishSend('b7-pair-def-none');
      return true;
    }
    return runAfterOnlineReveal('Um Par de Brinde (INSTANTÂNEO)', () => {
      const opts = [
        ...pairs.map(name => ({ label: `🃏 Revelar par de [${name}] → Cancelar efeitos do oponente!`, pairName: name, score: 95 })),
        { label: 'Não revelar par', pairName: '', score: 10 }
      ];
      v59Choose(opts, onlineSeat, '⚓ Um Par de Brinde: revelar 2 cartas com o mesmo nome para cancelar efeitos?', pick => {
        pendingDefenseCard._b7OnlinePairName = String(pick?.pairName || '');
        finishSend('b7-pair-def-chosen');
      });
    });
  }

  if (fx.type === 'B7_SLICK_DEF' && pendingDefenseCard) {
    return runAfterOnlineReveal('Lábia Afiada (INSTANTÂNEO)', () => {
      const opts = [
        { label: `🔄 Trocar Annie ↔ Charlie de lugar (${fx.otherLabel || 'Outro'} passa a defender!)`, swap: true, score: fx.otherIsCharlie && (Number(fx.annieHp) || 10) <= 6 ? 90 : 30 },
        { label: 'Manter posições atuais', swap: false, score: 50 }
      ];
      v59Choose(opts, onlineSeat, '⚓ Lábia Afiada: trocar Annie e Charlie de espaços?', pick => {
        pendingDefenseCard._b7OnlineSlickSwap = !!pick?.swap;
        finishSend('b7-slick-def-chosen');
      });
    });
  }

  if (fx.type === 'B7_XRAY_DEF' && pendingDefenseCard) {
    const coils = Number(myFighter?.teslaCoils ?? fx.coils ?? 0);
    const topTitle = fx.topTitle || 'Carta do topo';
    const topBoost = Number(fx.topBoost || 0);
    const spotTop = fx.topCard ? brm7HydrateCardArt(fx.topCard, fx.topOwnerId) : null;
    const spotMeta = spotTop?.img ? { spotlightCard: spotTop, spotlightOwnerId: fx.topOwnerId, spotlightBadge: '⚡ CARTA REVELADA NO TOPO DO BARALHO' } : {};
    return runAfterOnlineReveal('Radiação de Raio-X (DURANTE O COMBATE)', () => {
      const opts = [];
      if (coils >= 2) opts.push({ ...spotMeta, label: `⚡⚡ Descarregar 2 bobinas → Descartar [${topTitle}] e somar +${topBoost} à defesa!`, spend: 2, score: topBoost >= 2 ? 100 : 40 });
      if (coils >= 1) opts.push({ ...spotMeta, label: `⚡ Descarregar 1 bobina → Descartar [${topTitle}]`, spend: 1, score: 50 });
      opts.push({ ...spotMeta, label: 'Não descarregar bobinas', spend: 0, score: 35 });
      v59Choose(opts, onlineSeat, `⚡ Raio-X revelou [${topTitle}] (Boost +${topBoost}):`, pick => {
        pendingDefenseCard._b7OnlineXraySpend = Number(pick?.spend || 0);
        finishSend('b7-xray-def-chosen');
      });
    });
  }

  return false;
}

// ============================================================================
// 5. CÁLCULO DE COMBATE (INSTANTÂNEO + PASSIVAS + DURANTE O COMBATE)
// ============================================================================
function brm7ApplyPreCancel(ctx) {
  if (!ctx) return;
  const { owner, enemyOwner, card, defCardUsed } = ctx;
  const atkImmune = brm7CardIsUncancellable(card, owner);
  const defImmune = brm7CardIsUncancellable(defCardUsed, enemyOwner);
  // Hipnotista (Jill Trent): se gadget ativo === hypnoray, cancela efeitos do atacante
  if (defCardUsed?.name === 'Hypnotist' && enemyOwner?.id === 'jill_trent' && enemyOwner.jillGadget === 'hypnoray' && !ctx.defFeinted && card && !atkImmune) {
    ctx.atkFeinted = true;
    ctx.defEffectNotes.push('Hipnotista (Raio Hipnótico): cancelou efeitos do ataque');
    ctx.visualLogs.push('🔬 Hipnotista cancelou os efeitos do ataque!');
  }
  // Bobinas Polifásicas / Um Par de Brinde (DEF)
  if (defCardUsed?._b7CancelOpp && !ctx.defFeinted && card && !atkImmune) {
    ctx.atkFeinted = true;
    ctx.defEffectNotes.push(`${defCardUsed.titlePt || defCardUsed.name}: cancelou efeitos do ataque`);
    ctx.visualLogs.push(`${defCardUsed.titlePt || defCardUsed.name} cancelou os efeitos do ataque!`);
  }
  // Bobinas Polifásicas / Um Par de Brinde (ATK)
  if (card?._b7CancelOpp && !ctx.atkFeinted && defCardUsed && !defImmune) {
    ctx.defFeinted = true;
    ctx.atkEffectNotes.push(`${card.titlePt || card.name}: cancelou efeitos da defesa`);
    ctx.visualLogs.push(`${card.titlePt || card.name} cancelou os efeitos da defesa!`);
  }
}

function brm7ApplyCombatCalculation(ctx) {
  if (!ctx) return;
  const { owner, enemyOwner, card, defCardUsed, atkFeinted, defFeinted, visualLogs, atkEffectNotes, defEffectNotes, tempAttacker, tempTarget } = ctx;

  // --- EFEITOS INSTANTÂNEOS DE PROTEÇÃO E TRAVA DE MOVIMENTO ---
  if (defCardUsed && !defFeinted) {
    if (defCardUsed.name === 'Indestructible Cloth' && tempTarget?.obj) {
      tempTarget.obj.b7IndestructibleCombat = true;
      defEffectNotes.push('imune a dano não-combate neste combate');
      visualLogs.push('🔬 Tecido Indestrutível: imune a dano de efeitos neste combate!');
    }
    if (defCardUsed.name === 'Mississippi Queen' && enemyOwner?.id === 'annie_christmas') {
      enemyOwner.b7AnnieMinHp1Turn = true;
      defEffectNotes.push('vida de Annie não pode cair abaixo de 1 neste turno');
      visualLogs.push('⚓ Rainha do Mississipi: vida de Annie protegida em no mínimo 1 PV!');
      if (enemyOwner.pos >= 0) window.BRMatchedFX?.anniePearlsFX?.(enemyOwner.pos, '👑 Rainha do Mississipi!', 'queen');
    }
    if (defCardUsed.name === 'Terrifying Roar') {
      if (owner) owner.b7NoLeaveSpaceTurn = true;
      if (enemyOwner) enemyOwner.b7NoLeaveSpaceTurn = true;
      defEffectNotes.push('lutadores não podem sair de seus espaços neste turno');
      visualLogs.push('💀 Grito Aterrorizante: lutadores presos em seus espaços neste turno!');
      if (tempTarget?.obj?.pos >= 0) window.BRMatchedFX?.fantomasGoldFX?.(tempTarget.obj.pos, '💀 Grito Aterrorizante!', 'scream');
    }
  }
  if (card && !atkFeinted) {
    if (card.name === 'Terrifying Roar') {
      if (owner) owner.b7NoLeaveSpaceTurn = true;
      if (enemyOwner) enemyOwner.b7NoLeaveSpaceTurn = true;
      atkEffectNotes.push('lutadores não podem sair de seus espaços neste turno');
      visualLogs.push('💀 Grito Aterrorizante: lutadores presos em seus espaços neste turno!');
      if (tempAttacker?.obj?.pos >= 0) window.BRMatchedFX?.fantomasGoldFX?.(tempAttacker.obj.pos, '💀 Grito Aterrorizante!', 'scream');
    }
  }

  const atkLockedGenio = !!(owner?.id === 'genio' && owner.genioWishesVal4);
  const defLockedGenio = !!(enemyOwner?.id === 'genio' && enemyOwner.genioWishesVal4);
  const atkBaseBeforeB7 = (() => {
    // Calcula qual é o valor base atual da carta de ataque (preservando bônus aditivos externos como Terreno Elevado +1)
    if (defCardUsed?.name === 'This Is No Parlor Trick' && enemyOwner?.id === 'genio' && !defFeinted && !atkLockedGenio) {
      return Number(card?.boost || 0);
    }
    if (defCardUsed?.name === 'Deduce Strategy' && enemyOwner?.id === 'sherlock' && defCardUsed.brm3DeduceChoice && !defFeinted) {
      return Number(card?.boost || 0);
    }
    return Number(card?.val || 0);
  })();
  const defBaseBeforeB7 = (() => {
    if (!defCardUsed) return 0;
    if (card?.name === 'This Is No Parlor Trick' && owner?.id === 'genio' && !atkFeinted && !defLockedGenio) {
      return Number(defCardUsed.boost || 0);
    }
    if (card?.name === 'Deduce Strategy' && owner?.id === 'sherlock' && card.brm3DeduceChoice && !atkFeinted) {
      return Number(defCardUsed.boost || 0);
    }
    return Number(defCardUsed.val || 0);
  })();

  // --- DURANTE O COMBATE (DEFENSOR — resolve antes do Atacante) ---
  if (defCardUsed && !defFeinted) {
    if (defCardUsed.name === 'Long Shot' && !defLockedGenio && tempAttacker?.obj && tempTarget?.obj && calcDistance(tempAttacker.obj.pos, tempTarget.obj.pos) > 1) {
      ctx.defPower += (5 - defBaseBeforeB7);
      defEffectNotes.push('Tiro à Distância (não adjacente): valor 5');
      visualLogs.push('⚓ Tiro à Distância: valor alterado para 5!');
    }
    if (defCardUsed.name === 'Like a Flash of Golden Light' && !defLockedGenio && enemyOwner?.id === 'fantomas' && Number.isInteger(enemyOwner.startTurnPos) && enemyOwner.startTurnPos >= 0 && !brm7ShareZone(enemyOwner.pos, enemyOwner.startTurnPos)) {
      ctx.defPower += (4 - defBaseBeforeB7);
      defEffectNotes.push('Flash de Luz Dourada (nova zona): valor 4');
      visualLogs.push('💀 Flash de Luz Dourada: valor alterado para 4!');
    }
    if (defCardUsed._b7XrayBoost > 0 && !defLockedGenio) {
      ctx.defPower += defCardUsed._b7XrayBoost;
      defEffectNotes.push(`Radiação de Raio-X: +${defCardUsed._b7XrayBoost}`);
      visualLogs.push(`⚡ Radiação de Raio-X: +${defCardUsed._b7XrayBoost} na defesa!`);
    }
  }

  // Se o Atacante é O Gênio com Isso Não É Truque de Salão, o efeito DURANTE O COMBATE do atacante resolve DEPOIS do defensor!
  if (card?.name === 'This Is No Parlor Trick' && owner?.id === 'genio' && !atkFeinted && defCardUsed && !defLockedGenio) {
    ctx.defPower = Number(defCardUsed.boost || 0);
  }

  // --- DURANTE O COMBATE (ATACANTE) ---
  if (card && !atkFeinted) {
    if (card._b7DeathRayVal && !atkLockedGenio) {
      ctx.atkPower += (card._b7DeathRayVal - atkBaseBeforeB7);
      atkEffectNotes.push(`Raio da Morte: valor ${card._b7DeathRayVal}`);
      visualLogs.push(`⚡ Raio da Morte carregado: valor ${card._b7DeathRayVal}!`);
    }
    if (card.name === 'Long Shot' && !atkLockedGenio && tempAttacker?.obj && tempTarget?.obj && calcDistance(tempAttacker.obj.pos, tempTarget.obj.pos) > 1) {
      ctx.atkPower += (5 - atkBaseBeforeB7);
      atkEffectNotes.push('Tiro à Distância (não adjacente): valor 5');
      visualLogs.push('⚓ Tiro à Distância: valor alterado para 5!');
    }
    if (card.name === 'Like a Flash of Golden Light' && !atkLockedGenio && owner?.id === 'fantomas' && Number.isInteger(owner.startTurnPos) && owner.startTurnPos >= 0 && !brm7ShareZone(owner.pos, owner.startTurnPos)) {
      ctx.atkPower += (4 - atkBaseBeforeB7);
      atkEffectNotes.push('Flash de Luz Dourada (nova zona): valor 4');
      visualLogs.push('💀 Flash de Luz Dourada: valor alterado para 4!');
    }
    if (card._b7XrayBoost > 0 && !atkLockedGenio) {
      ctx.atkPower += card._b7XrayBoost;
      atkEffectNotes.push(`Radiação de Raio-X: +${card._b7XrayBoost}`);
      visualLogs.push(`⚡ Radiação de Raio-X: +${card._b7XrayBoost} no ataque!`);
    }
    if (card._b7BottomBoost > 0 && !atkLockedGenio) {
      ctx.atkPower += card._b7BottomBoost;
      atkEffectNotes.push(`Jogo de Fundo: +${card._b7BottomBoost}`);
      visualLogs.push(`🎩 Jogo de Fundo: +${card._b7BottomBoost} no ataque!`);
    }
  }

  // --- PASSIVAS OFENSIVAS DO BETA 7.0 (somam sobre o valor da carta, não são sobrescritas por Flash/Long Shot!) ---
  // Annie Christmas: Colar de Pérolas (+2 ATK se Annie tem menos PV que o defensor)
  if (owner?.id === 'annie_christmas' && !atkLockedGenio && tempAttacker?.isHero && tempTarget?.obj && owner.hp < tempTarget.obj.hp) {
    ctx.atkPower += 2;
    atkEffectNotes.push('Colar de Pérolas: +2 ATK (menos PV que o defensor)');
    visualLogs.push('⚓ Colar de Pérolas: +2 de ataque!');
    window.BRMatchedFX?.anniePearlsFX?.(owner.pos, '⚓ Colar de Pérolas! (+2 ATK)');
  }
  // Fantomas: O Primeiro Super-Herói (+2 ATK se ainda não fez Manobra neste turno)
  if (owner?.id === 'fantomas' && !atkLockedGenio && tempAttacker?.isHero && !owner.b7ManeuveredThisTurn) {
    ctx.atkPower += 2;
    atkEffectNotes.push('O Primeiro Super-Herói: +2 ATK (sem Manobra no turno)');
    visualLogs.push('💀 O Primeiro Super-Herói: +2 de ataque!');
    window.BRMatchedFX?.fantomasGoldFX?.(owner.pos, '💀 Primeiro Super-Herói! (+2 ATK)');
  }

  // --- DRA. JILL TRENT — DISPARADOR DE RAIOS HIPNÓTICOS (DURANTE O COMBATE) ---
  const jillGadgetApplies = owner?.id === 'jill_trent' && !atkLockedGenio && (
    tempAttacker?.isHero ||
    (card?.name === 'Sisters in Arms' && !atkFeinted && owner.hp > 0 && owner.pos >= 0 && tempAttacker?.obj?.pos >= 0 && calcDistance(owner.pos, tempAttacker.obj.pos) === 1)
  );
  if (jillGadgetApplies && owner.jillGadget === 'hypnoray' && card && defCardUsed) {
    const printedAtk = Number(card.val || 0);
    const printedDef = Number(defCardUsed.val || 0);
    if (printedAtk < printedDef && enemyOwner?.deck?.length > 0) {
      const peeked = brm7PeekOpponentTopCards(enemyOwner, defCardUsed, 1);
      const topCard = peeked[0] || enemyOwner.deck[enemyOwner.deck.length - 1];
      const topTitle = topCard?.hidden ? 'Carta do topo' : (topCard?.titlePt || topCard?.name || 'Carta do topo');
      const bVal = topCard?.hidden ? 2 : Number(topCard?.boost || 0);
      ctx.atkPower += bVal;
      atkEffectNotes.push(`Disparador de Raios Hipnóticos: +${bVal} (topo: ${topTitle})`);
      visualLogs.push(`🔫 Raio Hipnótico revelou [${topTitle}] → +${bVal} ATK!`);
      window.BRMatchedFX?.jillGadgetFX?.(tempAttacker.obj.pos, `🔫 Raio Hipnótico: +${bVal} ATK!`);
    }
  }

  // --- DIFUSOR DE ESTASE (TRAVA VALOR DA CARTA DO OPONENTE NO VALOR IMPRESSO) ---
  if (defCardUsed?.name === 'Stasis Diffuser' && !defFeinted && card && !atkLockedGenio) {
    ctx.atkPower = Number(card.val || 0);
    defEffectNotes.push(`Difusor de Estase: ataque travado no valor impresso (${ctx.atkPower})`);
    visualLogs.push(`🔬 Difusor de Estase travou o ataque em ${ctx.atkPower}!`);
  }
  if (card?.name === 'Stasis Diffuser' && !atkFeinted && defCardUsed && !defLockedGenio) {
    ctx.defPower = Number(defCardUsed.val || 0);
    atkEffectNotes.push(`Difusor de Estase: defesa travada no valor impresso (${ctx.defPower})`);
    visualLogs.push(`🔬 Difusor de Estase travou a defesa em ${ctx.defPower}!`);
  }

  // --- BOBINAS POLIFÁSICAS (2⚡ — IGNORA O VALOR DA CARTA DO OPONENTE) ---
  if (defCardUsed && !defFeinted && defCardUsed._b7IgnoreOppVal && !atkLockedGenio) {
    ctx.atkPower = 0;
    defEffectNotes.push('Bobinas Polifásicas (2⚡): ignorou valor do ataque');
    visualLogs.push('⚡⚡ Bobinas Polifásicas: valor do ataque ignorado!');
  }
  if (card && !atkFeinted && card._b7IgnoreOppVal && !defLockedGenio) {
    ctx.defPower = 0;
    atkEffectNotes.push('Bobinas Polifásicas (2⚡): ignorou valor da defesa');
    visualLogs.push('⚡⚡ Bobinas Polifásicas: valor da defesa ignorado!');
  }
}

function brm7CleanCardFlags(c) {
  if (!c) return;
  delete c._b7PolyResolved;
  delete c._b7OnlinePolySpend;
  delete c._b7CancelOpp;
  delete c._b7IgnoreOppVal;
  delete c._b7PairResolved;
  delete c._b7OnlinePairName;
  delete c._b7SlickResolved;
  delete c._b7OnlineSlickSwap;
  delete c._b7LagniappeResolved;
  delete c._b7XrayResolved;
  delete c._b7OnlineXraySpend;
  delete c._b7XrayBoost;
  delete c._b7DeathRayResolved;
  delete c._b7DeathRayVal;
  delete c._b7BottomResolved;
  delete c._b7BottomBoost;
  delete c._b7OnlineDefTopCards;
  delete c._b7ClothPreApplied;
  delete c._b7QueenPreApplied;
  delete c._b7RoarPreApplied;
}

// ============================================================================
// 6. EFEITOS APÓS O COMBATE DO BETA 7.0
// ============================================================================
// Passiva pós-combate da Dra. Jill Trent (Tônico Ultrabiótico): habilidade de herói (NÃO é cancelada por Finta!)
function brm7ResolveJillTonicAfterCombat(state, fallbackCard = null) {
  if (!state || state._b7JillTonicHandled) return;
  state._b7JillTonicHandled = true;
  const cardOwner = state.owner;
  const card = state.card || fallbackCard;
  if (!cardOwner || cardOwner.id !== 'jill_trent' || cardOwner.jillGadget !== 'tonic' || cardOwner.hp <= 0 || !card || !state.defCardUsed) return;
  const myUnit = state.tempAttacker;
  const sistersApplies = !!(card.name === 'Sisters in Arms' && !state.atkFeinted && cardOwner.pos >= 0 && myUnit?.obj?.hp > 0 && myUnit.obj.pos >= 0 && calcDistance(cardOwner.pos, myUnit.obj.pos) === 1);
  const gadgetApplies = !!(myUnit?.isHero || sistersApplies);
  if (!gadgetApplies) return;
  const printedMine = Number(card.val || 0);
  const printedOpp = Number(state.defCardUsed.val || 0);
  if (printedMine > printedOpp) {
    const pTag = (myUnit?.player || brm7OwnerPlayer(cardOwner)) === 1 ? 'p1' : 'p2';
    if (cardOwner.pos >= 0) window.BRMatchedFX?.jillGadgetFX?.(cardOwner.pos, '🧪 Tônico Ultrabiótico (+1 PV)!', 'tonic');
    brm7HealUnit(cardOwner, 1, 'Tônico Ultrabiótico', pTag);
  }
}

function brm7AfterCombatCard(card, state, cardOwner, player, isAttacking, choices) {
  if (!card || !cardOwner) return;
  const pTag = player === 1 ? 'p1' : 'p2';
  const myUnit = isAttacking ? state.tempAttacker : state.tempTarget;
  const oppUnit = isAttacking ? state.tempTarget : state.tempAttacker;
  const oppOwner = isAttacking ? state.enemyOwner : state.owner;
  const iWon = isAttacking ? state.attackerWonCombat : state.defenderWonCombat;

  if (isAttacking && cardOwner.id === 'jill_trent') {
    brm7ResolveJillTonicAfterCombat(state, card);
  }

  // ===================== NIKOLA TESLA =====================
  if (cardOwner.id === 'nikola_tesla') {
    // 7 Hertz: descarregar 1 (+1 ação) ou 2 (+1 ação e +1 carta)
    if (card.name === '7 Hertz') {
      choices.push(done => {
        const coils = Number(cardOwner.teslaCoils || 0);
        if (coils <= 0) { done(); return; }
        const opts = [];
        if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas → +1 Ação e +1 Carta!', spend: 2, score: 100 });
        opts.push({ label: '⚡ Descarregar 1 bobina → +1 Ação!', spend: 1, score: 85 });
        opts.push({ label: 'Não descarregar', spend: 0, score: 10 });
        v59Choose(opts, player, `⚡ 7 Hertz (${coils}/2 bobinas): descarregar?`, pick => {
          const sp = Number(pick?.spend || 0);
          if (sp >= 1 && brm7DischargeTeslaCoils(cardOwner, sp, '7 Hertz', pTag)) {
            actionsLeft += 1;
            if (sp >= 2) drawCard(cardOwner);
            addBattleLog(`⚡ [7 Hertz]: Nikola Tesla ganhou +1 ação${sp >= 2 ? ' e comprou 1 carta' : ''}!`, pTag);
          }
          done();
        });
      });
    }

    // Experimentação Intensa: compre 1; ou 1⚡ → compre 2; ou 2⚡ → compre 3 e +1 PV
    if (card.name === 'Intense Experimentation') {
      choices.push(done => {
        const coils = Number(cardOwner.teslaCoils || 0);
        if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && player !== onlineMySeat && coils > 0) {
          pendingOnlineEffect = { type: 'B7_AFTER_INTENSE', controllerPlayer: player };
          interactionState = 'ONLINE_B7_AFTER_COMBAT';
          setBannerLog(`⚡ Experimentação Intensa: aguardando ${cardOwner.name} decidir quantas bobinas descarregar (Online)...`, 'sys', true);
          updateArenaUI();
          return;
        }
        const opts = [];
        if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas → Compre 3 cartas e +1 PV!', spend: 2, score: cardOwner.hp < cardOwner.maxHp ? 105 : 80 });
        if (coils >= 1) opts.push({ label: '⚡ Descarregar 1 bobina → Compre 2 cartas', spend: 1, score: 75 });
        opts.push({ label: '0 bobinas → Compre 1 carta', spend: 0, score: 45 });
        if (opts.length === 1) {
          drawCard(cardOwner);
          addBattleLog(`⚡ [Experimentação Intensa]: Nikola Tesla comprou 1 carta!`, pTag);
          done();
          return;
        }
        v59Choose(opts, player, `⚡ Experimentação Intensa (${coils}/2 bobinas):`, pick => {
          const sp = Number(pick?.spend || 0);
          if (sp >= 1) brm7DischargeTeslaCoils(cardOwner, sp, 'Experimentação Intensa', pTag);
          const toDraw = sp >= 2 ? 3 : (sp === 1 ? 2 : 1);
          for (let i = 0; i < toDraw; i++) drawCard(cardOwner);
          if (sp >= 2 && cardOwner.hp > 0) brm7HealUnit(cardOwner, 1, 'Experimentação Intensa', pTag);
          addBattleLog(`⚡ [Experimentação Intensa]: Nikola Tesla comprou ${toDraw} carta(s)${sp >= 2 ? ' e recuperou 1 PV' : ''}!`, pTag);
          done();
        });
      });
    }

    // Indução Cinética: carregue 1 bobina; se venceu, carregue ambas
    if (card.name === 'Kinetic Induction') {
      brm7ChargeTeslaCoils(cardOwner, iWon ? 2 : 1, 'Indução Cinética', pTag);
    }

    // Tempestade Elétrica: descarregue 1 (1 dano na zona) ou 2 (2 dano na zona)
    if (card.name === 'Lightning Storm' && cardOwner.hp > 0 && cardOwner.pos >= 0) {
      choices.push(done => {
        const coils = Number(cardOwner.teslaCoils || 0);
        const targets = brm7AliveEnemiesOf(cardOwner).filter(e => brm7ShareZone(cardOwner.pos, e.pos));
        if (coils <= 0 || !targets.length) { done(); return; }
        if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && player !== onlineMySeat) {
          pendingOnlineEffect = { type: 'B7_AFTER_LIGHTNING', controllerPlayer: player };
          interactionState = 'ONLINE_B7_AFTER_COMBAT';
          setBannerLog(`⚡ Tempestade Elétrica: aguardando ${cardOwner.name} decidir quantas bobinas descarregar (Online)...`, 'sys', true);
          updateArenaUI();
          return;
        }
        const opts = [];
        if (coils >= 2) opts.push({ label: `⚡⚡ Descarregar 2 bobinas → 2 de dano em ${targets.length} inimigo(s) na zona!`, spend: 2, score: 110 });
        opts.push({ label: `⚡ Descarregar 1 bobina → 1 de dano em ${targets.length} inimigo(s) na zona`, spend: 1, score: 75 });
        opts.push({ label: 'Não descarregar', spend: 0, score: 10 });
        v59Choose(opts, player, `⚡ Tempestade Elétrica (${coils}/2 bobinas):`, pick => {
          const sp = Number(pick?.spend || 0);
          if (sp >= 1 && brm7DischargeTeslaCoils(cardOwner, sp, 'Tempestade Elétrica', pTag)) {
            const dmg = sp >= 2 ? 2 : 1;
            window.BRMatchedFX?.teslaCoilFX?.(cardOwner.pos, `⚡ TEMPESTADE ELÉTRICA! (-${dmg} PV na zona)`, 'storm');
            targets.forEach(t => { if (t.hp > 0) v59ApplyDamage(t, dmg, 'Tempestade Elétrica', player); });
          }
          done();
        });
      });
    }

    // Explosão de Repulsão: move adversário até 2; 1⚡ também move Tesla 2; 2⚡ também oponente descarta 1 aleatória
    if (card.name === 'Repulsion Blast') {
      if (oppUnit?.obj?.hp > 0 && oppUnit.obj.pos >= 0) {
        postCombatQueue.push({ unit: oppUnit, dist: 2, controllerPlayer: player });
      }
      choices.push(done => {
        const coils = Number(cardOwner.teslaCoils || 0);
        if (coils <= 0) { done(); return; }
        if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && player !== onlineMySeat) {
          pendingOnlineEffect = { type: 'B7_AFTER_REPULSION', controllerPlayer: player };
          interactionState = 'ONLINE_B7_AFTER_COMBAT';
          setBannerLog(`⚡ Explosão de Repulsão: aguardando ${cardOwner.name} decidir quantas bobinas descarregar (Online)...`, 'sys', true);
          updateArenaUI();
          return;
        }
        const opts = [];
        if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas → Mover Tesla 2 + Oponente descarta 1 aleatória!', spend: 2, score: oppOwner?.hand?.length ? 105 : 65 });
        opts.push({ label: '⚡ Descarregar 1 bobina → Mover Tesla até 2 espaços', spend: 1, score: 70 });
        opts.push({ label: 'Não descarregar', spend: 0, score: 25 });
        v59Choose(opts, player, `⚡ Explosão de Repulsão (${coils}/2 bobinas):`, pick => {
          const sp = Number(pick?.spend || 0);
          if (sp >= 1 && brm7DischargeTeslaCoils(cardOwner, sp, 'Explosão de Repulsão', pTag)) {
            if (cardOwner.hp > 0 && cardOwner.pos >= 0) {
              postCombatQueue.push({ unit: myUnit, dist: 2, controllerPlayer: player });
            }
            if (sp >= 2 && oppOwner?.hand?.length > 0) {
              const disc = brmDiscardRandomFromVictim(oppOwner);
              window.BRMatchedFX?.forcedDiscard?.(oppOwner, fighter1, fighter2);
              addBattleLog(`⚡ [Explosão de Repulsão]: ${oppOwner.name} descartou aleatoriamente [${disc?.titlePt || disc?.name || '1 carta'}]!`, pTag);
            }
          }
          done();
        });
      });
    }

    // A Corrente Alternada: escolher Carregar ambas OU Descarregar ambas (+2 PV)
    if (card.name === 'The Alternating Current') {
      choices.push(done => {
        const coils = Number(cardOwner.teslaCoils || 0);
        const opts = [{ label: '⚡ Carregar ambas as bobinas (2/2)', mode: 'charge', score: coils < 2 ? 95 : 40 }];
        if (coils >= 2 && cardOwner.hp > 0) {
          opts.push({ label: '💚 Descarregar ambas as bobinas → Tesla recupera +2 PV!', mode: 'heal', score: cardOwner.hp <= cardOwner.maxHp - 2 ? 105 : 30 });
        }
        v59Choose(opts, player, '⚡ A Corrente Alternada: escolha uma opção', pick => {
          if (pick?.mode === 'heal' && brm7DischargeTeslaCoils(cardOwner, 2, 'A Corrente Alternada', pTag)) {
            brm7HealUnit(cardOwner, 2, 'A Corrente Alternada', pTag);
          } else {
            brm7ChargeTeslaCoils(cardOwner, 2, 'A Corrente Alternada', pTag);
          }
          done();
        });
      });
    }
  }

  // ===================== DRA. JILL TRENT =====================
  if (cardOwner.id === 'jill_trent') {
    // Batalha de Inteligência: revela topo de ambos; se seu BOOST > BOOST rival → 3 dano!
    if (card.name === 'Battle of Wits' && oppUnit?.obj?.hp > 0) {
      const myTop = cardOwner.deck?.length ? cardOwner.deck[cardOwner.deck.length - 1] : null;
      const oppRefCard = isAttacking ? state.defCardUsed : state.card;
      const oppPeek = brm7PeekOpponentTopCards(oppOwner, oppRefCard, 1);
      const oppTop = oppPeek[0] || (oppOwner?.deck?.length ? oppOwner.deck[oppOwner.deck.length - 1] : null);
      const myB = Number(myTop?.boost || 0);
      const oppB = oppTop?.hidden ? Number(oppRefCard?._b7OnlineAtkTopBoost ?? 2) : Number(oppTop?.boost || 0);
      const oppTitle = oppTop?.hidden ? (oppRefCard?._b7OnlineAtkTopTitle || 'Carta do topo') : (oppTop?.titlePt || oppTop?.name || 'vazio');
      addBattleLog(`🔬 [Batalha de Inteligência]: ${cardOwner.name} revelou [${myTop?.titlePt || 'vazio'}] (Boost ${myB}) × ${oppOwner?.name} revelou [${oppTitle}] (Boost ${oppB}).`, pTag);
      if (myTop && myB > oppB) {
        window.BRMatchedFX?.jillGadgetFX?.(oppUnit.obj.pos, '🔬 Batalha de Inteligência! (-3 PV)');
        v59ApplyDamage(oppUnit.obj, 3, 'Batalha de Inteligência', player);
      }
    }

    // Pego em Flagrante: oponente descarta 1 (ou 2 se venceu)
    if (card.name === 'Caught Red-Handed' && oppOwner?.hand?.length > 0) {
      const qty = Math.min(iWon ? 2 : 1, oppOwner.hand.length);
      const oppPlayer = brm7OwnerPlayer(oppOwner);
      if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && oppPlayer !== onlineMySeat) {
        choices.push(() => {
          if (!oppOwner.hand.length || isGameOver) return;
          pendingOnlineEffect = { type: 'CHOOSE_DISCARD', controllerPlayer: oppPlayer, source: 'Pego em Flagrante', count: qty };
          interactionState = 'ONLINE_CHOOSE_DISCARD';
          setBannerLog(`🔬 Pego em Flagrante: aguardando ${oppOwner.name} descartar ${qty} carta(s) (Online)...`, 'sys', true);
          updateArenaUI();
        });
      } else {
        for (let k = 0; k < qty; k++) {
          choices.push(done => {
            if (!oppOwner.hand.length || isGameOver) { done(); return; }
            v59ChooseDiscard(oppOwner, oppPlayer, `Pego em Flagrante (${k + 1}/${qty})`, done);
          });
        }
      }
    }

    // Spray Energizante: +1 ação
    if (card.name === 'Energizing Spray') {
      actionsLeft += 1;
      if (myUnit?.obj?.pos >= 0) spawnFloatingText(myUnit.obj.pos, '+1 AÇÃO!', '#22d3ee');
      addBattleLog(`🔬 [Spray Energizante]: ${cardOwner.name} ganhou +1 ação!`, pTag);
    }

    // Dedução Perspicaz: olhe 3 do topo do oponente, 1 no fundo e restante no topo em qualquer ordem
    if (card.name === 'Insightful Deduction' && oppOwner?.deck?.length > 0) {
      const oppRefCard = isAttacking ? state.defCardUsed : state.card;
      choices.push(done => {
        brm7ResolveTop3DeckManip(oppOwner, player, 'Dedução Perspicaz', true, done, oppRefCard);
      });
    }

    // Caneta a Laser: 1 de dano ao lutador oponente
    if (card.name === 'Laser Pen' && oppUnit?.obj?.hp > 0) {
      window.BRMatchedFX?.jillGadgetFX?.(oppUnit.obj.pos, '🔦 Caneta a Laser! (-1 PV)');
      v59ApplyDamage(oppUnit.obj, 1, 'Caneta a Laser', player);
    }

    // Cinto de Utilidades: escolha (+1 PV / mover 1 / comprar 1)
    if (card.name === 'Utility Belt' && cardOwner.hp > 0) {
      choices.push(done => {
        if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && player !== onlineMySeat) {
          pendingOnlineEffect = { type: 'B7_AFTER_UTILITY', controllerPlayer: player };
          interactionState = 'ONLINE_B7_AFTER_COMBAT';
          setBannerLog(`🔧 Cinto de Utilidades: aguardando ${cardOwner.name} escolher o efeito (Online)...`, 'sys', true);
          updateArenaUI();
          return;
        }
        const opts = [
          { label: '💚 Dra. Jill Trent recupera 1 de vida', act: 'heal', score: cardOwner.hp < cardOwner.maxHp ? 95 : 10 },
          { label: '👣 Mova Dra. Jill Trent 1 espaço', act: 'move', score: 50 },
          { label: '🃏 Compre 1 carta', act: 'draw', score: 80 }
        ];
        v59Choose(opts, player, '🔧 Cinto de Utilidades: escolha 1 efeito', pick => {
          if (pick?.act === 'heal') brm7HealUnit(cardOwner, 1, 'Cinto de Utilidades', pTag);
          else if (pick?.act === 'move' && cardOwner.pos >= 0) postCombatQueue.push({ unit: { player, obj: cardOwner, isHero: true, owner: cardOwner }, dist: 1, controllerPlayer: player });
          else { drawCard(cardOwner); addBattleLog(`🔧 [Cinto de Utilidades]: Dra. Jill Trent comprou 1 carta!`, pTag); }
          done();
        });
      });
    }
  }

  // ===================== ANNIE CHRISTMAS =====================
  if (cardOwner.id === 'annie_christmas') {
    // Melhor Juntos: se adjacente a um aliado, ambos recuperam 1 PV
    if (card.name === 'Better Together' && myUnit?.obj?.hp > 0 && myUnit.obj.pos >= 0) {
      const adjAllies = brm7AlliedUnitsOf(cardOwner).filter(u => u !== myUnit.obj && calcDistance(myUnit.obj.pos, u.pos) === 1);
      if (adjAllies.length > 0) {
        brm7HealUnit(myUnit.obj, 1, 'Melhor Juntos', pTag);
        adjAllies.forEach(a => brm7HealUnit(a, 1, 'Melhor Juntos', pTag));
      }
    }

    // Tire as Mãos de Mim: mova cada lutador do combate em até 2 espaços
    if (card.name === 'Keep Your Hands to Yourself') {
      if (myUnit?.obj?.hp > 0 && myUnit.obj.pos >= 0) {
        postCombatQueue.push({ unit: myUnit, dist: 2, controllerPlayer: player });
      }
      if (oppUnit?.obj?.hp > 0 && oppUnit.obj.pos >= 0) {
        postCombatQueue.push({ unit: oppUnit, dist: 2, controllerPlayer: player });
      }
    }

    // Beleza Impactante: 1 dano no oponente (2 se venceu)
    if (card.name === 'Striking Beauty' && oppUnit?.obj?.hp > 0) {
      const dmg = iWon ? 2 : 1;
      window.BRMatchedFX?.anniePearlsFX?.(oppUnit.obj.pos, `⚓ Beleza Impactante! (-${dmg} PV)`);
      v59ApplyDamage(oppUnit.obj, dmg, 'Beleza Impactante', player);
    }
  }

  // ===================== FANTOMAS =====================
  if (cardOwner.id === 'fantomas') {
    // Um Golpe Para Abalar a Terra: 1 dano em cada oponente na zona (2 se venceu)
    if (card.name === 'A Punch to Shake the Earth' && cardOwner.pos >= 0) {
      const dmg = iWon ? 2 : 1;
      const inZone = brm7AliveEnemiesOf(cardOwner).filter(e => brm7ShareZone(cardOwner.pos, e.pos));
      if (inZone.length) {
        window.BRMatchedFX?.fantomasGoldFX?.(cardOwner.pos, `💀 Golpe Para Abalar a Terra! (-${dmg} PV)`, 'quake');
        window.BRMatchedFX?.areaBurst?.(cardOwner.pos, 'crimson');
      }
      inZone.forEach(e => { if (e.hp > 0) v59ApplyDamage(e, dmg, 'Um Golpe Para Abalar a Terra', player); });
    }

    // Sabedoria dos Antigos: se venceu, devolva 1 carta aleatória do descarte para a mão
    if (card.name === 'Insight of the Ancients' && iWon && cardOwner.discard?.length > 0) {
      const pool = cardOwner.discard.filter(c => c && c !== card);
      if (pool.length > 0) {
        const picked = pool[Math.floor(Math.random() * pool.length)];
        const idx = cardOwner.discard.indexOf(picked);
        if (idx >= 0) {
          cardOwner.hand.push(cardOwner.discard.splice(idx, 1)[0]);
          window.BRMatchedFX?.fantomasGoldFX?.(cardOwner.pos, '💀 Sabedoria dos Antigos! (+1 carta)');
          addBattleLog(`💀 [Sabedoria dos Antigos]: Fantomas recuperou [${picked.titlePt || picked.name}] do descarte para a mão!`, pTag);
        }
      }
    }

    // Visão Além da Visão: olhe 3 cartas do topo do oponente e coloque de volta em qualquer ordem
    if (card.name === 'Sight Beyond Sight' && oppOwner?.deck?.length > 0) {
      const oppRefCard = isAttacking ? state.defCardUsed : state.card;
      choices.push(done => {
        brm7ResolveTop3DeckManip(oppOwner, player, 'Visão Além da Visão', false, done, oppRefCard);
      });
    }
  }
}

// Helper: olhar até 3 cartas do topo do baralho do oponente (Dedução Perspicaz / Visão Além da Visão)
function brm7ResolveTop3DeckManip(oppOwner, actorPlayer, label, putOneOnBottom, done, oppRefCard = null) {
  const n = Math.min(3, oppOwner?.deck?.length || 0);
  if (n <= 0) { done(); return; }
  const pTag = actorPlayer === 1 ? 'p1' : 'p2';
  const revealBadge = `👁️ TOPO DO BARALHO DE ${String(oppOwner?.name || 'OPONENTE').toUpperCase()}`;
  // No Online, se o ator da escolha (defensor) está no outro PC, delega com a prévia das 3 cartas reais do topo!
  if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined' && actorPlayer !== onlineMySeat) {
    const topCards = [];
    for (let i = 0; i < n; i++) {
      const c = oppOwner.deck[oppOwner.deck.length - 1 - i];
      if (c && !c.hidden) topCards.push({ name: c.name, titlePt: c.titlePt || c.name, type: c.type, val: Number(c.val || 0), boost: Number(c.boost || 0), img: c.img || '', who: c.who || '', desc: c.desc || '' });
    }
    if (!topCards.length) { done(); return; }
    pendingOnlineEffect = { type: 'B7_AFTER_TOP3', controllerPlayer: actorPlayer, label, putOneOnBottom: !!putOneOnBottom, topCards };
    interactionState = 'ONLINE_B7_AFTER_COMBAT';
    setBannerLog(`👁️ ${label}: aguardando ${actorPlayer === 1 ? fighter1.name : fighter2.name} reorganizar o topo do baralho (Online)...`, 'sys', true);
    updateArenaUI();
    return;
  }
  const isOnlineMasked = typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && (oppOwner.deck || []).some(c => c && c.hidden);
  if (isOnlineMasked) {
    const preview = brm7PeekOpponentTopCards(oppOwner, oppRefCard, n);
    if (!preview.length || preview.some(c => c && c.hidden)) {
      addBattleLog(`👁️ [${label}]: ${n} carta(s) do topo do baralho de ${oppOwner.name} verificadas.`, pTag);
      done();
      return;
    }
    const items = preview.map((c, origIdx) => ({ card: brm7HydrateCardArt(c, oppOwner.id), origIdx }));
    const finishOnlineOrder = (bottomOrigIdx, topOrigOrder) => {
      if (typeof brmOnlineQueueOpponentOp === 'function') {
        brmOnlineQueueOpponentOp({ type: 'reorderTopDeck', count: n, bottomOrigIdx, topOrigOrder });
      }
      addBattleLog(`👁️ [${label}]: ${n} carta(s) do topo de ${oppOwner.name} reorganizadas!`, pTag);
      done();
    };
    const chooseOnlineTop = (rem, bottomOrigIdx) => {
      if (rem.length <= 1) {
        finishOnlineOrder(bottomOrigIdx, rem.map(x => x.origIdx));
        return;
      }
      const opts = rem.map((it, idx) => ({
        label: `⬆️ Comprar primeiro (TOPO): [${it.card.titlePt || it.card.name}] (${it.card.type} ${it.card.val || 0}, Boost ${it.card.boost || 0})`,
        card: it.card,
        cardOwnerId: oppOwner.id,
        tag: '⬆️ 1ª (TOPO)',
        revealBadge,
        idx,
        score: 10 - (Number(it.card.val) || 0)
      }));
      v59Choose(opts, actorPlayer, `👁️ ${label}: qual carta ficará no TOPO do baralho de ${oppOwner.name}?`, pick => {
        const chosenIdx = Number.isInteger(pick?.idx) ? pick.idx : 0;
        const topOne = rem.splice(chosenIdx, 1)[0];
        if (rem.length <= 1) {
          const order = [];
          if (rem[0]) order.push(rem[0].origIdx);
          order.push(topOne.origIdx);
          finishOnlineOrder(bottomOrigIdx, order);
          return;
        }
        const opts2 = rem.map((it, i2) => ({
          label: `2ª carta a ser comprada: [${it.card.titlePt || it.card.name}] (${it.card.type} ${it.card.val || 0})`,
          card: it.card,
          cardOwnerId: oppOwner.id,
          tag: '2ª DO TOPO',
          revealBadge,
          idx: i2,
          score: 10 - (Number(it.card.val) || 0)
        }));
        v59Choose(opts2, actorPlayer, `👁️ ${label}: qual carta será a 2ª do topo?`, p2 => {
          const idx2 = Number.isInteger(p2?.idx) ? p2.idx : 0;
          const second = rem.splice(idx2, 1)[0];
          const order = [];
          if (rem[0]) order.push(rem[0].origIdx);
          order.push(second.origIdx);
          order.push(topOne.origIdx);
          finishOnlineOrder(bottomOrigIdx, order);
        });
      });
    };
    if (putOneOnBottom) {
      const optsB = items.map((it, idx) => ({
        label: `⬇️ Enviar ao FUNDO: [${it.card.titlePt || it.card.name}] (${it.card.type} ${it.card.val || 0}, Boost ${it.card.boost || 0})`,
        card: it.card,
        cardOwnerId: oppOwner.id,
        tag: '⬇️ FUNDO',
        revealBadge,
        idx,
        score: (Number(it.card.val) || 0) * 10
      }));
      v59Choose(optsB, actorPlayer, `🔬 ${label}: escolha 1 carta para o FUNDO do baralho de ${oppOwner.name}`, pick => {
        const bIdx = Number.isInteger(pick?.idx) ? pick.idx : 0;
        const bItem = items.splice(bIdx, 1)[0];
        chooseOnlineTop(items, bItem ? bItem.origIdx : -1);
      });
    } else {
      chooseOnlineTop(items, -1);
    }
    return;
  }

  // deck[length-1] é o topo do baralho
  const topCards = [];
  for (let i = 0; i < n; i++) topCards.push(oppOwner.deck.pop());

  if (brm7IsAiPlayer(actorPlayer)) {
    // IA coloca a mais forte do oponente no fundo (se putOneOnBottom) ou mais abaixo no topo
    topCards.sort((a, b) => (Number(b.val || 0) + Number(b.boost || 0)) - (Number(a.val || 0) + Number(a.boost || 0)));
    if (putOneOnBottom) {
      const strongest = topCards.shift();
      oppOwner.deck.unshift(strongest);
    }
    // Empilha restantes: a mais fraca por último (= topo do baralho)
    topCards.forEach(c => oppOwner.deck.push(c));
    addBattleLog(`👁️ [${label}]: IA inspecionou e reorganizou ${n} carta(s) do topo do baralho de ${oppOwner.name}.`, pTag);
    done();
    return;
  }

  const chooseTopOrder = (remaining) => {
    if (remaining.length <= 1) {
      if (remaining[0]) oppOwner.deck.push(remaining[0]);
      addBattleLog(`👁️ [${label}]: ${n} carta(s) do topo de ${oppOwner.name} reorganizadas!`, pTag);
      done();
      return;
    }
    // Escolhe qual fica mais ACIMA (será comprada primeiro pelo oponente -> empurrada por último)
    const opts = remaining.map((c, idx) => ({
      label: `⬆️ Comprar primeiro (TOPO): [${c.titlePt || c.name}] (${c.type} ${c.val || 0}, Boost ${c.boost || 0})`,
      card: brm7HydrateCardArt(c, oppOwner.id),
      cardOwnerId: oppOwner.id,
      tag: '⬆️ 1ª (TOPO)',
      revealBadge,
      idx,
      score: 10 - (Number(c.val) || 0)
    }));
    v59Choose(opts, actorPlayer, `👁️ ${label}: qual carta ficará no TOPO do baralho de ${oppOwner.name}?`, pick => {
      const chosenIdx = Number.isInteger(pick?.idx) ? pick.idx : 0;
      const topOne = remaining.splice(chosenIdx, 1)[0];
      // Empurra as demais abaixo e topOne por último (topo)
      const placeRest = (rest) => {
        if (rest.length <= 1) {
          if (rest[0]) oppOwner.deck.push(rest[0]);
          oppOwner.deck.push(topOne);
          addBattleLog(`👁️ [${label}]: ${n} carta(s) do topo de ${oppOwner.name} reorganizadas!`, pTag);
          done();
          return;
        }
        const opts2 = rest.map((c, i2) => ({
          label: `2ª carta a ser comprada: [${c.titlePt || c.name}] (${c.type} ${c.val || 0})`,
          card: brm7HydrateCardArt(c, oppOwner.id),
          cardOwnerId: oppOwner.id,
          tag: '2ª DO TOPO',
          revealBadge,
          idx: i2,
          score: 10 - (Number(c.val) || 0)
        }));
        v59Choose(opts2, actorPlayer, `👁️ ${label}: qual carta será a 2ª do topo?`, p2 => {
          const idx2 = Number.isInteger(p2?.idx) ? p2.idx : 0;
          const second = rest.splice(idx2, 1)[0];
          if (rest[0]) oppOwner.deck.push(rest[0]);
          oppOwner.deck.push(second);
          oppOwner.deck.push(topOne);
          addBattleLog(`👁️ [${label}]: ${n} carta(s) do topo de ${oppOwner.name} reorganizadas!`, pTag);
          done();
        });
      };
      placeRest(remaining);
    });
  };

  if (putOneOnBottom) {
    const optsB = topCards.map((c, idx) => ({
      label: `⬇️ Enviar ao FUNDO: [${c.titlePt || c.name}] (${c.type} ${c.val || 0}, Boost ${c.boost || 0})`,
      card: brm7HydrateCardArt(c, oppOwner.id),
      cardOwnerId: oppOwner.id,
      tag: '⬇️ FUNDO',
      revealBadge,
      idx,
      score: (Number(c.val) || 0) * 10
    }));
    v59Choose(optsB, actorPlayer, `🔬 ${label}: escolha 1 carta para o FUNDO do baralho de ${oppOwner.name}`, pick => {
      const bIdx = Number.isInteger(pick?.idx) ? pick.idx : 0;
      const toBottom = topCards.splice(bIdx, 1)[0];
      if (toBottom) oppOwner.deck.unshift(toBottom);
      chooseTopOrder(topCards);
    });
  } else {
    chooseTopOrder(topCards);
  }
}

function brm7HandleOnlineAfterCombat(fx, myFighter, onlineSeat) {
  if (!fx || !fx.type || !String(fx.type).startsWith('B7_AFTER_')) return false;
  const pTag = onlineSeat === 1 ? 'p1' : 'p2';
  const oppOwner = onlineSeat === 1 ? fighter2 : fighter1;
  const finish = (evTag) => {
    if (typeof brm7ClearCombatFlags === 'function') brm7ClearCombatFlags();
    updateArenaUI();
    brmOnlineResumeAfterEffect();
    if (typeof window !== 'undefined' && window.BRMatchedOnline?.isActive?.()) {
      window.BRMatchedOnline.scheduleSync(evTag || 'b7-after-combat-resolved');
    }
  };

  if (fx.type === 'B7_AFTER_INTENSE') {
    const coils = Number(myFighter?.teslaCoils || 0);
    const opts = [];
    if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas → Compre 3 cartas e +1 PV!', spend: 2, score: myFighter.hp < myFighter.maxHp ? 105 : 80 });
    if (coils >= 1) opts.push({ label: '⚡ Descarregar 1 bobina → Compre 2 cartas', spend: 1, score: 75 });
    opts.push({ label: '0 bobinas → Compre 1 carta', spend: 0, score: 45 });
    v59Choose(opts, onlineSeat, `⚡ Experimentação Intensa (${coils}/2 bobinas):`, pick => {
      const sp = Number(pick?.spend || 0);
      if (sp >= 1) brm7DischargeTeslaCoils(myFighter, sp, 'Experimentação Intensa', pTag);
      const toDraw = sp >= 2 ? 3 : (sp === 1 ? 2 : 1);
      for (let i = 0; i < toDraw; i++) drawCard(myFighter);
      if (sp >= 2 && myFighter.hp > 0) brm7HealUnit(myFighter, 1, 'Experimentação Intensa', pTag);
      addBattleLog(`⚡ [Experimentação Intensa]: Nikola Tesla comprou ${toDraw} carta(s)${sp >= 2 ? ' e recuperou 1 PV' : ''}!`, pTag);
      finish('b7-intense-resolved');
    });
    return true;
  }

  if (fx.type === 'B7_AFTER_LIGHTNING') {
    const coils = Number(myFighter?.teslaCoils || 0);
    const targets = brm7AliveEnemiesOf(myFighter).filter(e => brm7ShareZone(myFighter.pos, e.pos));
    if (coils <= 0 || !targets.length) { finish('b7-lightning-skip'); return true; }
    const opts = [];
    if (coils >= 2) opts.push({ label: `⚡⚡ Descarregar 2 bobinas → 2 de dano em ${targets.length} inimigo(s) na zona!`, spend: 2, score: 110 });
    opts.push({ label: `⚡ Descarregar 1 bobina → 1 de dano em ${targets.length} inimigo(s) na zona`, spend: 1, score: 75 });
    opts.push({ label: 'Não descarregar', spend: 0, score: 10 });
    v59Choose(opts, onlineSeat, `⚡ Tempestade Elétrica (${coils}/2 bobinas):`, pick => {
      const sp = Number(pick?.spend || 0);
      if (sp >= 1 && brm7DischargeTeslaCoils(myFighter, sp, 'Tempestade Elétrica', pTag)) {
        const dmg = sp >= 2 ? 2 : 1;
        window.BRMatchedFX?.areaBurst?.(myFighter.pos, 'spectral');
        targets.forEach(t => { if (t.hp > 0) v59ApplyDamage(t, dmg, 'Tempestade Elétrica', onlineSeat); });
      }
      finish('b7-lightning-resolved');
    });
    return true;
  }

  if (fx.type === 'B7_AFTER_REPULSION') {
    const coils = Number(myFighter?.teslaCoils || 0);
    if (coils <= 0) { finish('b7-repulsion-skip'); return true; }
    const opts = [];
    if (coils >= 2) opts.push({ label: '⚡⚡ Descarregar 2 bobinas → Mover Tesla 2 + Oponente descarta 1 aleatória!', spend: 2, score: oppOwner?.hand?.length ? 105 : 65 });
    opts.push({ label: '⚡ Descarregar 1 bobina → Mover Tesla até 2 espaços', spend: 1, score: 70 });
    opts.push({ label: 'Não descarregar', spend: 0, score: 25 });
    v59Choose(opts, onlineSeat, `⚡ Explosão de Repulsão (${coils}/2 bobinas):`, pick => {
      const sp = Number(pick?.spend || 0);
      if (sp >= 1 && brm7DischargeTeslaCoils(myFighter, sp, 'Explosão de Repulsão', pTag)) {
        if (myFighter.hp > 0 && myFighter.pos >= 0) {
          postCombatQueue.push({ unit: { player: onlineSeat, obj: myFighter, isHero: true, owner: myFighter }, dist: 2, controllerPlayer: onlineSeat });
        }
        if (sp >= 2 && oppOwner?.hand?.length > 0) {
          const disc = brmDiscardRandomFromVictim(oppOwner);
          window.BRMatchedFX?.forcedDiscard?.(oppOwner, fighter1, fighter2);
          addBattleLog(`⚡ [Explosão de Repulsão]: ${oppOwner.name} descartou aleatoriamente [${disc?.titlePt || disc?.name || '1 carta'}]!`, pTag);
        }
      }
      finish('b7-repulsion-resolved');
    });
    return true;
  }

  if (fx.type === 'B7_AFTER_UTILITY') {
    const opts = [
      { label: '💚 Dra. Jill Trent recupera 1 de vida', act: 'heal', score: myFighter.hp < myFighter.maxHp ? 95 : 10 },
      { label: '👣 Mova Dra. Jill Trent 1 espaço', act: 'move', score: 50 },
      { label: '🃏 Compre 1 carta', act: 'draw', score: 80 }
    ];
    v59Choose(opts, onlineSeat, '🔧 Cinto de Utilidades: escolha 1 efeito', pick => {
      if (pick?.act === 'heal') brm7HealUnit(myFighter, 1, 'Cinto de Utilidades', pTag);
      else if (pick?.act === 'move' && myFighter.pos >= 0) postCombatQueue.push({ unit: { player: onlineSeat, obj: myFighter, isHero: true, owner: myFighter }, dist: 1, controllerPlayer: onlineSeat });
      else { drawCard(myFighter); addBattleLog(`🔧 [Cinto de Utilidades]: Dra. Jill Trent comprou 1 carta!`, pTag); }
      finish('b7-utility-resolved');
    });
    return true;
  }

  if (fx.type === 'B7_AFTER_TOP3') {
    const fakeRef = { _b7OnlineDefTopCards: Array.isArray(fx.topCards) ? fx.topCards : [] };
    brm7ResolveTop3DeckManip(oppOwner, onlineSeat, fx.label || 'Topo do Baralho', !!fx.putOneOnBottom, () => finish('b7-top3-resolved'), fakeRef);
    return true;
  }

  return false;
}

// ============================================================================
// 7. HUD, ACESSÓRIOS VISUAIS NA FICHA LATERAL & PREVIEW DE CARTAS
// ============================================================================
function brm7GetHeroHudBadges(fighter) {
  if (!fighter) return [];
  if (fighter.id === 'nikola_tesla') {
    const c = Number(fighter.teslaCoils || 0);
    return [`⚡ Bobinas: ${c}/2${c >= 2 ? ' (SOBRECARGA!)' : ''}`];
  }
  if (fighter.id === 'jill_trent') {
    return [fighter.jillGadget === 'tonic' ? '🧪 Tônico Ultrabiótico' : '🔫 Raio Hipnótico'];
  }
  if (fighter.id === 'annie_christmas') {
    return ['⚓ Colar de Pérolas (+2 se PV < alvo)'];
  }
  if (fighter.id === 'fantomas') {
    return [fighter.b7ManeuveredThisTurn ? '💀 Manobrou neste turno' : '💀 Primeiro Super-Herói (+2 ATK ATIVO!)'];
  }
  return [];
}

function brm7GetCardPreviewBadge(card, owner) {
  if (!card || !owner) return '';
  const isAtk = card.type === 'ATAQUE' || card.type === 'VERSATIL';
  if (owner.id === 'fantomas' && isAtk && !owner.b7ManeuveredThisTurn) {
    return '💀 O PRIMEIRO SUPER-HERÓI: +2 ATK ATIVO';
  }
  if (owner.id === 'annie_christmas' && isAtk && card.who !== 'SIDEKICK') {
    const foe = brm7EnemyOf(owner);
    if (foe && owner.hp < foe.hp) return '⚓ COLAR DE PÉROLAS: +2 ATK vs HERÓI INIMIGO';
  }
  if (owner.id === 'nikola_tesla') {
    return `⚡ BOBINAS CARREGADAS: ${Number(owner.teslaCoils || 0)}/2`;
  }
  if (owner.id === 'jill_trent' && isAtk) {
    return owner.jillGadget === 'tonic' ? '🧪 DISPOSITIVO: TÔNICO ULTRABIÓTICO' : '🔫 DISPOSITIVO: RAIO HIPNÓTICO';
  }
  return '';
}

function brm7ShowAccessoryHover(imgUrlCss, caption, sideNum, isPortrait = false) {
  if (typeof document === 'undefined' || !imgUrlCss) return;
  let box = document.getElementById('brm7-acc-hover-zoom');
  if (!box) {
    box = document.createElement('div');
    box.id = 'brm7-acc-hover-zoom';
    box.innerHTML = '<div class="brm7-hz-img"></div><div class="brm7-hz-cap"></div>';
    document.body.appendChild(box);
  }
  box.classList.toggle('side-left', sideNum === 1);
  box.classList.toggle('side-right', sideNum !== 1);
  box.classList.toggle('is-portrait', !!isPortrait);
  const imgDiv = box.querySelector('.brm7-hz-img');
  const capDiv = box.querySelector('.brm7-hz-cap');
  if (imgDiv) imgDiv.style.backgroundImage = imgUrlCss;
  if (capDiv) capDiv.textContent = caption || '';
  box.classList.add('visible');
}

function brm7HideAccessoryHover() {
  if (typeof document === 'undefined') return;
  const box = document.getElementById('brm7-acc-hover-zoom');
  if (box) box.classList.remove('visible');
}

function brm7InspectAccessory(imgPath, title, desc) {
  brm7HideAccessoryHover();
  if (typeof document === 'undefined' || !imgPath) return;
  const modal = document.getElementById('ability-modal');
  const img = document.getElementById('ability-modal-img');
  if (!modal || !img) return;
  if (typeof playSoundEffect === 'function') playSoundEffect('card_open.mp3', 550, 'sine', 0.1);
  img.src = imgPath;
  const reader = document.getElementById('ability-modal-reader');
  if (reader) {
    reader.innerHTML = `<div class="reader-head"><span class="reader-title">${title}</span></div><div class="reader-body">${desc}</div>`;
    reader.hidden = false;
  }
  modal.classList.add('active');
}

function brm7RenderSideAccessories() {
  if (typeof document === 'undefined' || typeof fighter1 === 'undefined' || typeof fighter2 === 'undefined') return;
  const urlFor = (p) => {
    const primary = typeof formatCardUrl === 'function' ? formatCardUrl(p) : `url("${encodeURI(p)}")`;
    const fallback = typeof formatCardUrl === 'function'
      ? formatCardUrl(p.replace('ACESSÓRIOS', 'ACESSORIOS'))
      : `url("${encodeURI(p.replace('ACESSÓRIOS', 'ACESSORIOS'))}")`;
    return `${primary}, ${fallback}`;
  };

  let layoutChanged = false;
  for (const [sideNum, fighterObj] of [[1, fighter1], [2, fighter2]]) {
    const sideCard = document.getElementById('hero-side-p' + sideNum);
    const boardWrapper = document.querySelector('#arena-screen .board-wrapper');
    const target = sideCard || boardWrapper;

    // 1. Acessório 2 Bobinas do Nikola Tesla (bobina carregada / descarregada)
    const teslaId = `tesla-coils-marker-p${sideNum}`;
    let tMarker = document.getElementById(teslaId);
    if (fighterObj?.id === 'nikola_tesla') {
      if (!tMarker && target) {
        tMarker = document.createElement('div');
        tMarker.id = teslaId;
        tMarker.className = `brm7-side-accessory brm7-tesla-coils brm7-p${sideNum}`;
        target.appendChild(tMarker);
        layoutChanged = true;
      }
      if (tMarker) {
        if (target && tMarker.parentElement !== target) target.appendChild(tMarker);
        const wasHidden = tMarker.style.display === 'none';
        const coils = Math.max(0, Math.min(2, Number(fighterObj.teslaCoils || 0)));
        const pathOn = 'LAYOUT/ACESSÓRIOS/bobina carregada acessorio_tesla.png';
        const pathOff = 'LAYOUT/ACESSÓRIOS/bobina descarregada acessorio_tesla.png';
        tMarker.style.display = 'flex';
        tMarker.dataset.coils = String(coils);
        tMarker.classList.toggle('is-overcharged', coils >= 2);
        tMarker.title = `Nikola Tesla — ${coils}/2 bobinas carregadas (clique para ampliar)`;

        tMarker.innerHTML = '';
        const row = document.createElement('div');
        row.className = 'brm7-coils-row';
        for (let i = 0; i < 2; i++) {
          const isCharged = i < coils;
          const tok = document.createElement('div');
          const tokUrl = urlFor(isCharged ? pathOn : pathOff);
          tok.className = `brm7-coil-token ${isCharged ? 'charged' : 'empty'}`;
          tok.style.backgroundImage = tokUrl;
          tok.title = isCharged ? `Bobina ${i + 1}: CARREGADA` : `Bobina ${i + 1}: DESCARREGADA`;
          tok.onmouseenter = () => brm7ShowAccessoryHover(tokUrl, isCharged ? `⚡ BOBINA ${i + 1} — CARREGADA (${coils}/2)` : `🔌 BOBINA ${i + 1} — DESCARREGADA (${coils}/2)`, sideNum, true);
          tok.onmouseleave = () => brm7HideAccessoryHover();
          tok.onclick = (e) => {
            e.stopPropagation();
            brm7InspectAccessory(
              isCharged ? pathOn : pathOff,
              isCharged ? '⚡ BOBINA DE TESLA — CARREGADA' : '🔌 BOBINA DE TESLA — DESCARREGADA',
              `Status atual: ${coils}/2 bobinas carregadas. Nikola Tesla carrega 1 bobina ao fim de cada turno; no início do turno, com 2 bobinas carregadas, causa 1 de dano e empurra inimigos adjacentes (Sobrecarga Elétrica).`
            );
          };
          row.appendChild(tok);
        }
        const lbl = document.createElement('div');
        lbl.className = 'brm7-acc-label';
        lbl.textContent = coils >= 2 ? '⚡ SOBRECARGA 2/2' : `⚡ BOBINAS ${coils}/2`;
        tMarker.append(row, lbl);
        if (wasHidden) layoutChanged = true;
      }
    } else if (tMarker && tMarker.style.display !== 'none') {
      tMarker.style.display = 'none';
      layoutChanged = true;
    }

    // 2. Acessório Dispositivos da Dra. Jill Trent (exibe AMBAS as cartas: ativa em destaque + inativa abaixo)
    const jillId = `jill-gadget-marker-p${sideNum}`;
    let jMarker = document.getElementById(jillId);
    if (fighterObj?.id === 'jill_trent') {
      if (!jMarker && target) {
        jMarker = document.createElement('div');
        jMarker.id = jillId;
        jMarker.className = `brm7-side-accessory brm7-jill-gadget-box brm7-p${sideNum}`;
        target.appendChild(jMarker);
        layoutChanged = true;
      }
      if (jMarker) {
        if (target && jMarker.parentElement !== target) target.appendChild(jMarker);
        const wasHidden = jMarker.style.display === 'none';
        const isTonic = fighterObj.jillGadget === 'tonic';
        const gadgets = [
          {
            key: 'hypnoray',
            active: !isTonic,
            imgPath: 'LAYOUT/ACESSÓRIOS/hypnoray blaster_acessorio jill trent.png',
            shortLabel: '🔫 RAIO HIPNÓTICO',
            title: '🔫 DISPARADOR DE RAIOS HIPNÓTICOS',
            desc: 'DURANTE O COMBATE: Se o valor impresso da sua carta for menor que o do seu oponente, revele a carta do topo do baralho do oponente e aumente seu ataque pelo valor de REFORÇO dela.'
          },
          {
            key: 'tonic',
            active: isTonic,
            imgPath: 'LAYOUT/ACESSÓRIOS/ultrabiotic tonic_acessorio jill trent.png',
            shortLabel: '🧪 TÔNICO',
            title: '🧪 TÔNICO ULTRABIÓTICO',
            desc: 'APÓS O COMBATE: Se o valor impresso da sua carta for maior que o do seu oponente, Dra. Jill Trent recupera 1 de vida.'
          }
        ];
        jMarker.style.display = 'flex';
        jMarker.dataset.gadget = isTonic ? 'tonic' : 'hypnoray';
        jMarker.title = isTonic
          ? 'Dra. Jill Trent — Ativo: Tônico Ultrabiótico (clique em qualquer dispositivo para ampliar)'
          : 'Dra. Jill Trent — Ativo: Disparador de Raios Hipnóticos (clique em qualquer dispositivo para ampliar)';
        jMarker.onclick = null;
        jMarker.innerHTML = '';

        const col = document.createElement('div');
        col.className = 'brm7-jill-gadgets-col';
        for (const g of gadgets) {
          const item = document.createElement('div');
          item.className = `brm7-jill-gadget-item ${g.active ? 'is-active' : 'is-inactive'}`;
          item.dataset.gadgetKey = g.key;
          item.title = `${g.title} ${g.active ? '(ATIVO NESTE TURNO)' : '(inativo)'} — clique para ampliar`;
          const art = document.createElement('div');
          const artUrl = urlFor(g.imgPath);
          art.className = 'brm7-jill-gadget-art';
          art.style.backgroundImage = artUrl;
          if (g.active) {
            const pill = document.createElement('span');
            pill.className = 'brm7-gadget-badge';
            pill.textContent = '✓ ATIVO';
            item.appendChild(pill);
          }
          item.appendChild(art);
          item.onmouseenter = () => brm7ShowAccessoryHover(artUrl, `${g.title}${g.active ? ' · ✓ ATIVO' : ' · INATIVO'}`, sideNum, false);
          item.onmouseleave = () => brm7HideAccessoryHover();
          item.onclick = (e) => {
            e.stopPropagation();
            brm7InspectAccessory(g.imgPath, `${g.title}${g.active ? ' (ATIVO)' : ''}`, g.desc);
          };
          col.appendChild(item);
        }
        const lbl = document.createElement('div');
        lbl.className = 'brm7-acc-label';
        lbl.textContent = isTonic ? '🧪 TÔNICO ATIVO' : '🔫 RAIO ATIVO';
        jMarker.append(col, lbl);
        if (wasHidden) layoutChanged = true;
      }
    } else if (jMarker && jMarker.style.display !== 'none') {
      jMarker.style.display = 'none';
      layoutChanged = true;
    }
  }
  if (layoutChanged && typeof window !== 'undefined' && typeof window.BRMatchedGraphics?.refresh === 'function') {
    requestAnimationFrame(() => window.BRMatchedGraphics?.refresh?.());
  }
}

// ============================================================================
// 8. INTELIGÊNCIA ARTIFICIAL (BOT) PARA OS 4 HERÓIS DO BETA 7.0
// ============================================================================
function brm7AiScoreScheme(ai, player, card, myFighters, enemyFighters) {
  if (!ai || !card || !BRM7_HERO_IDS.has(ai.id)) return 0;
  if (card.name === 'Fully Charged') return Number(ai.teslaCoils || 0) < 2 ? 78 : 25;
  if (card.name === 'Remote Control') return enemyFighters.length ? 64 : 15;
  if (card.name === 'Helpful Assistant') return (ai.discard?.length || 0) >= 3 ? 66 : 25;
  if (card.name === 'A Few More Pearls') {
    const adjEnemies = brm7AliveEnemiesOf(ai).filter(e => calcDistance(ai.pos, e.pos) === 1).length;
    return adjEnemies > 0 ? 74 + adjEnemies * 18 : 5;
  }
  if (card.name === "Captain's Orders") return 62;
  if (card.name === 'Alpine Fortress') return (ai.discard?.length || 0) >= 1 ? 68 : 48;
  if (card.name === 'Arrive Just in Time') {
    const foe = brm7EnemyOf(ai);
    const dist = foe && foe.pos >= 0 ? calcDistance(ai.pos, foe.pos) : 1;
    return dist > 1 ? 76 : 18;
  }
  return 0;
}

function brm7AiAttackBonus(ai, atkUnit, tgtUnit, card) {
  if (!ai || !card) return 0;
  let bonus = 0;
  if (ai.id === 'nikola_tesla') {
    if (card.name === 'Death Ray') bonus += Number(ai.teslaCoils || 0) >= 2 ? 4 : (Number(ai.teslaCoils || 0) === 1 ? 2 : 0);
    if (card.name === '7 Hertz' && Number(ai.teslaCoils || 0) >= 1) bonus += 2.5;
    if (card.name === 'Lightning Storm' && Number(ai.teslaCoils || 0) >= 1) bonus += 2;
  }
  if (ai.id === 'jill_trent') {
    if (card.name === 'Energizing Spray') bonus += 2.5;
    if (card.name === 'Battle of Wits') bonus += 1.5;
  }
  if (ai.id === 'annie_christmas') {
    if (atkUnit?.isHero && tgtUnit?.obj && ai.hp < tgtUnit.obj.hp) bonus += 2;
    if (card.name === 'Lagniappe' && ai.hp >= 5) bonus += 1.8;
    if (card.name === 'Long Shot' && atkUnit?.obj && tgtUnit?.obj && calcDistance(atkUnit.obj.pos, tgtUnit.obj.pos) > 1) bonus += 2;
  }
  if (ai.id === 'fantomas') {
    if (atkUnit?.isHero && !ai.b7ManeuveredThisTurn) bonus += 2.6;
    if (card.name === 'A Punch to Shake the Earth') bonus += 2;
    if (card.name === 'Like a Flash of Golden Light' && Number.isInteger(ai.startTurnPos) && !brm7ShareZone(ai.pos, ai.startTurnPos)) bonus += 2;
  }
  return bonus;
}

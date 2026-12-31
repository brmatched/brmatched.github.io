/* BRMATCHED Beta 9.0 / 10.0 — Efeitos visuais + sonoros por CARTA (passada de polimento).
   Cobre as cartas dos heróis PRIMAL e Riso & Ruína que ainda não tinham efeito dedicado.
   Gatilhos: BRMatchedFX.cardPlayed(card, owner, role) (jogo local/IA) e syncDiscard (cartas do oponente no Online).
   Não altera regras; qualquer falha é silenciosa. */
(() => {
  'use strict';
  const FX = () => window.BRMatchedFX;
  const sfx9 = (k) => { try { if (typeof playBeta9Sfx === 'function') playBeta9Sfx(k); } catch {} };
  const sfx10 = (k) => { try { if (typeof playBeta10Sfx === 'function') playBeta10Sfx(k); } catch {} };

  // nome da carta -> { fx: função(nodeId, msg), sfx: função(), msg }
  const raptor = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm9RaptorFX?.(n, kind, m), sfx: () => sfx9(sfx), msg });
  const trap = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm9TrapFX?.(n, kind, m), sfx: () => sfx9(sfx), msg });
  const insight = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm9InsightFX?.(n, kind, m), sfx: () => sfx9(sfx), msg });
  const shake = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm10ShakespeareFX?.(n, kind, m), sfx: () => sfx10(sfx), msg });
  const hamlet = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm10HamletFX?.(n, kind, m), sfx: () => sfx10(sfx), msg });
  const tit = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm10TitaniaFX?.(n, kind, m), sfx: () => sfx10(sfx), msg });
  const sis = (kind, sfx, msg) => ({ fx: (n, m) => FX()?.brm10SistersFX?.(n, kind, m), sfx: () => sfx10(sfx), msg });

  const MAP = {
    // Beta 9.0 — Raptors
    'Clever Girl': raptor('pack', 'raptor_pack', '🦖 Esperta Garota! A matilha ataca'),
    'Decoy': raptor('leap', 'raptor_leap', '🦖 Isca lançada!'),
    'Disengage': raptor('leap', 'raptor_leap', '🦖 Recuo veloz!'),
    'They Remember': raptor('pack', 'raptor_pack', '🦖 Eles lembram...'),
    // Beta 9.0 — Chefe Neandertal
    "I've Hunted Most Things That Can Hunt You": trap('horn', 'neander_horn', '🪓 Caçador experiente!'),
    'Leap Away': trap('set', 'neander_trap_set', '🪓 Salto para longe!'),
    'Tactical Advance': trap('horn', 'neander_horn', '🪓 Avanço tático!'),
    // Beta 9.0 — Mulher-Lagarto
    'Chaotician': insight('burst', 'lizard_burst', '🦎 Caos calculado!'),
    'The Concept of Attraction': insight('place', 'lizard_insight', '🦎 Conceito de Atração'),
    // Beta 10.0 — Shakespeare
    'My Kingdom for a Horse': shake('kingdom', 'shakespeare_complete', '🎭 Meu reino por um cavalo!'),
    'Once More Unto the Breach': shake('breach', 'shakespeare_quill', '🎭 Mais uma vez à brecha!'),
    'Places, Places!': shake('places', 'shakespeare_quill', '🎭 Em seus lugares!'),
    'Revise': shake('revise', 'shakespeare_quill', '✒️ Revisão do roteiro'),
    // Beta 10.0 — Hamlet
    'Blood Will Have Blood': hamlet('nao_ser', 'hamlet_not_to_be', '🩸 Sangue exige sangue'),
    'Nothing Either Good or Bad': hamlet('ghost', 'hamlet_ghost', '👻 Nada é bom ou mau'),
    "The Play's the Thing": hamlet('ghost', 'hamlet_ghost', '🎭 A peça é o que importa'),
    'The Readiness Is All': hamlet('ser', 'hamlet_to_be', '💀 A prontidão é tudo'),
    // Beta 10.0 — Titânia
    'As Wise as Beautiful': tit('reveal', 'titania_glamour', '🧚 Tão sábia quanto bela'),
    'But a Dream': tit('dream', 'titania_glamour', '🌙 Foi apenas um sonho'),
    'Fairy Song': tit('song', 'titania_glamour', '🎶 Canção das fadas'),
    'Met by Moonlight': tit('moon', 'titania_glamour', '🌙 Encontro ao luar'),
    'Parting Gift': tit('gift', 'titania_discard', '🎁 Presente de despedida'),
    'Protection of the Fairy Woods': tit('shield', 'titania_glamour', '🛡️ Proteção da Floresta Feérica'),
    'The Moon Looks Down': tit('moon', 'titania_glamour', '🌙 A lua observa'),
    'Whisked Away': tit('swap', 'titania_swap', '💜 Levada embora!'),
    // Beta 10.0 — As Irmãs Perdidas
    'All-Seeing Familiar': sis('prophecy', 'sisters_prophecy', '👁️ Familiar Onividente'),
    'Curious Familiar': sis('prophecy', 'sisters_prophecy', '🐈‍⬛ Familiar Curioso'),
    'Double, Double': sis('bubble', 'sisters_bubble', '🧪 Duplo, duplo!'),
    'Fire Burn and Cauldron Bubble': sis('bubble', 'sisters_bubble', '🔥 Fogo, queima, caldeirão borbulha!'),
    'Hurly-Burly': sis('spell', 'sisters_spell', '⚡ Tumulto e Alvoroço'),
    'Something Wicked This Way Comes': sis('spell', 'sisters_spell', '🌑 Algo maligno se aproxima'),
    'The Stars Align': sis('prophecy', 'sisters_prophecy', '✨ As estrelas se alinham'),
    'Toil and Trouble': sis('bubble', 'sisters_bubble', '🧪 Labuta e Problema')
  };

  const recent = new WeakSet();
  function nodeOf(owner, fallback) {
    const p = owner && Number.isInteger(owner.pos) && owner.pos >= 0 ? owner.pos : fallback;
    return Number.isInteger(p) ? p : -1;
  }
  function cardPlayed(card, owner, role) {
    try {
      if (!card || card.hidden || typeof card !== 'object') return false;
      const def = MAP[card.name];
      if (!def) return false;
      if (recent.has(card)) return false;          // nunca dispara duas vezes para a mesma carta
      recent.add(card);
      const label = def.msg ? `${def.msg}${role === 'defense' ? ' (defesa)' : ''}` : '';
      def.sfx?.();
      def.fx?.(nodeOf(owner), label);
      return true;
    } catch (e) { return false; }
  }

  // Online: cartas jogadas pelo OPONENTE aparecem apenas via sincronização do descarte.
  function wrapSyncDiscard() {
    const f = window.BRMatchedFX;
    if (!f || f.__b910Wrapped) return !!f;
    const orig = f.syncDiscard;
    const seen = new WeakMap(); // fighter -> último tamanho observado
    f.syncDiscard = function (p1, p2, displayed) {
      try {
        if (typeof currentGameMode !== 'undefined' && currentGameMode === 'online' && typeof onlineMySeat !== 'undefined') {
          [[p1, 1], [p2, 2]].forEach(([fighter, seat]) => {
            if (!fighter || !Array.isArray(fighter.discard)) return;
            const prev = seen.get(fighter);
            const now = fighter.discard.length;
            seen.set(fighter, now);
            if (prev === undefined || now <= prev || now - prev > 2 || seat === onlineMySeat) return;
            for (let i = prev; i < now; i++) cardPlayed(fighter.discard[i], fighter, 'remote');
          });
        }
      } catch {}
      return orig ? orig.apply(this, arguments) : undefined;
    };
    f.cardPlayed = cardPlayed;
    f.__b910Wrapped = true;
    return true;
  }
  const boot = () => { if (!wrapSyncDiscard()) setTimeout(boot, 200); };
  boot();
  window.BRM_B910_CARD_FX = { cardPlayed, MAP };
})();

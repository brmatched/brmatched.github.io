(function (globalScope) {
  'use strict';
  // ============================================================================
  // BRMATCHED BETA 8.0 — EFEITOS SONOROS ASSINATURA (TOKYO ORIGIN + TORRE DO DESTINO)
  // Oda Nobunaga • Tomoe Gozen • Modo Torre do Destino
  // Sintetizador WebAudio leve, 100% offline, respeitando o mixer Master × SFX.
  // ============================================================================

  let sfxCtx = null;
  let lastKeyTime = Object.create(null);

  function getAudioCtx() {
    try {
      if (typeof globalScope.globalAudioCtx !== 'undefined' && globalScope.globalAudioCtx) {
        if (globalScope.globalAudioCtx.state === 'suspended') globalScope.globalAudioCtx.resume().catch(() => {});
        return globalScope.globalAudioCtx;
      }
      const Ctx = globalScope.AudioContext || globalScope.webkitAudioContext;
      if (!Ctx) return null;
      if (!sfxCtx) sfxCtx = new Ctx();
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
      return sfxCtx;
    } catch {
      return null;
    }
  }

  function getEffectiveVolume() {
    try {
      if (globalScope.BRMatchedAudio && typeof globalScope.BRMatchedAudio.getVolumes === 'function') {
        const v = globalScope.BRMatchedAudio.getVolumes();
        return Math.max(0, Math.min(1, Number(v.master ?? 1) * Number(v.sfx ?? 1)));
      }
      if (globalScope.audioMixer) {
        return Math.max(0, Math.min(1, Number(globalScope.audioMixer.master ?? 1) * Number(globalScope.audioMixer.sfx ?? 1)));
      }
    } catch {}
    return 0.8;
  }

  function playTone(ctx, dest, opts) {
    const t0 = opts.start;
    const dur = opts.dur || 0.24;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(25, opts.endFreq), t0 + dur);
    const peak = Math.max(0.0005, opts.gain || 0.14);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + Math.min(dur * 0.25, opts.attack || 0.018));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  const RECIPES = {
    // ⚔️ Oda Nobunaga — Tambor Taiko + Comando Estratégico (+1 / Flanqueado)
    oda_command(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.28, type: 'triangle', freq: 130, endFreq: 55, gain: 0.2, attack: 0.008 });
      playTone(ctx, out, { start: now + 0.09, dur: 0.22, type: 'sawtooth', freq: 293.66, endFreq: 440, gain: 0.1 });
      playTone(ctx, out, { start: now + 0.16, dur: 0.28, type: 'triangle', freq: 587.33, endFreq: 523.25, gain: 0.11 });
    },
    // 🔥 Oda Nobunaga — Rei Demônio do Sexto Céu (chamas + taiko grave)
    oda_demon_king(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.42, type: 'sawtooth', freq: 110, endFreq: 42, gain: 0.19, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.07, dur: 0.34, type: 'triangle', freq: 220, endFreq: 88, gain: 0.15 });
      [329.63, 392.0, 587.33].forEach((f, i) => {
        playTone(ctx, out, { start: now + 0.05 + i * 0.04, dur: 0.26, type: 'sawtooth', freq: f, endFreq: f * 0.65, gain: 0.08 });
      });
    },
    // ⚡ Oda Nobunaga — Relâmpago e Trovão / Sol e Lua (estalo elétrico + trovão)
    oda_lightning(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.16, type: 'sawtooth', freq: 1420, endFreq: 180, gain: 0.15, attack: 0.004 });
      playTone(ctx, out, { start: now + 0.05, dur: 0.36, type: 'triangle', freq: 140, endFreq: 48, gain: 0.2, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.03, dur: 0.18, type: 'square', freq: 880, endFreq: 330, gain: 0.07, attack: 0.005 });
    },
    // 🏹 Tomoe Gozen — Ataque de Oportunidade (corda de arco + corte rápido)
    tomoe_opportunity(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.14, type: 'sawtooth', freq: 980, endFreq: 310, gain: 0.14, attack: 0.006 });
      playTone(ctx, out, { start: now + 0.04, dur: 0.22, type: 'triangle', freq: 1320, endFreq: 660, gain: 0.12, attack: 0.008 });
    },
    // 🌸 Tomoe Gozen — Clarão de Aço / Última Resistência (lâmina + pentatônica japonesa)
    tomoe_steel(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.18, type: 'sawtooth', freq: 1580, endFreq: 420, gain: 0.13, attack: 0.005 });
      [440.0, 493.88, 659.25, 880.0].forEach((f, i) => {
        playTone(ctx, out, { start: now + 0.05 + i * 0.05, dur: 0.28, type: 'triangle', freq: f, endFreq: f * 1.02, gain: 0.11 });
      });
    },
    // ⚔️🌸 Tomoe Gozen — Testemunhe Minha Última Batalha (taiko + corte agudo + acorde épico)
    tomoe_last_battle(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.36, type: 'triangle', freq: 146.83, endFreq: 65.4, gain: 0.22, attack: 0.008 });
      playTone(ctx, out, { start: now + 0.06, dur: 0.22, type: 'sawtooth', freq: 1860, endFreq: 520, gain: 0.14, attack: 0.004 });
      [440.0, 587.33, 659.25, 880.0, 1174.66].forEach((f, i) => {
        playTone(ctx, out, { start: now + 0.09 + i * 0.045, dur: 0.36, type: i % 2 ? 'sine' : 'triangle', freq: f, gain: 0.1 });
      });
    },
    // 👑 Modo Torre — Chefe Final (tensão de taiko duplo)
    tower_boss(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.34, type: 'triangle', freq: 120, endFreq: 52, gain: 0.24, attack: 0.008 });
      playTone(ctx, out, { start: now + 0.22, dur: 0.56, type: 'sawtooth', freq: 110, endFreq: 48, gain: 0.2, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.24, dur: 0.45, type: 'triangle', freq: 220, endFreq: 196, gain: 0.12 });
    },
    // 🏯 Modo Torre — Gongo de Início de Torre / Subida de Andar
    tower_gong(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.72, type: 'triangle', freq: 146.83, endFreq: 98.0, gain: 0.22, attack: 0.01 });
      playTone(ctx, out, { start: now, dur: 0.58, type: 'sine', freq: 293.66, endFreq: 220.0, gain: 0.14, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.04, dur: 0.45, type: 'sawtooth', freq: 440.0, endFreq: 329.63, gain: 0.06, attack: 0.015 });
    },
    // 🏆 Modo Torre — Campeão da Torre
    tower_champion(ctx, out, now) {
      [293.66, 369.99, 440.0, 587.33, 739.99, 880.0].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.075, dur: 0.48, type: i % 2 ? 'triangle' : 'sine', freq: f, gain: 0.13 });
      });
    },
    // 💀 Modo Torre — Game Over / Continue
    tower_gameover(ctx, out, now) {
      [220.0, 196.0, 164.81, 130.81].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.13, dur: 0.34, type: 'sawtooth', freq: f, endFreq: f * 0.88, gain: 0.11 });
      });
    }
  };

  function playBeta8Sfx(key) {
    try {
      const fn = RECIPES[key];
      if (!fn) return false;
      const nowMs = Date.now();
      if (nowMs - (lastKeyTime[key] || 0) < 85) return false;
      lastKeyTime[key] = nowMs;
      const ctx = getAudioCtx();
      if (!ctx) return false;
      const vol = getEffectiveVolume();
      if (vol <= 0.005) return false;
      const master = ctx.createGain();
      master.gain.setValueAtTime(vol, ctx.currentTime);
      master.connect(ctx.destination);
      fn(ctx, master, ctx.currentTime + 0.01);
      return true;
    } catch {
      return false;
    }
  }

  globalScope.playBeta8Sfx = playBeta8Sfx;
  globalScope.BRM8_AUDIO_SFX = { playBeta8Sfx };
})(typeof globalThis !== 'undefined' ? globalThis : window);

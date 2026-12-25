(function (globalScope) {
  'use strict';
  // ============================================================================
  // BRMATCHED BETA 7.0 — EFEITOS SONOROS ASSINATURA (TALES TO AMAZE)
  // Nikola Tesla • Dra. Jill Trent • Annie Christmas • Fantomas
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
    const dur = opts.dur || 0.22;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(25, opts.endFreq), t0 + dur);
    const peak = Math.max(0.0005, opts.gain || 0.14);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + Math.min(dur * 0.25, opts.attack || 0.02));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  const RECIPES = {
    // ⚡ Nikola Tesla — Carregar Bobina (zumbido eletromagnético ascendente)
    tesla_charge(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.28, type: 'sawtooth', freq: 180, endFreq: 540, gain: 0.09 });
      playTone(ctx, out, { start: now + 0.06, dur: 0.26, type: 'triangle', freq: 440, endFreq: 880, gain: 0.12 });
    },
    // ⚡ Nikola Tesla — Descarregar Bobina / Raio da Morte (estalo elétrico)
    tesla_discharge(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.14, type: 'sawtooth', freq: 1180, endFreq: 210, gain: 0.15, attack: 0.008 });
      playTone(ctx, out, { start: now + 0.05, dur: 0.24, type: 'square', freq: 620, endFreq: 140, gain: 0.1, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.11, dur: 0.22, type: 'triangle', freq: 920, endFreq: 310, gain: 0.11 });
    },
    // ⚡ Nikola Tesla — Sobrecarga Elétrica / Tempestade Elétrica (arco voltaico + trovão)
    tesla_overload(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.38, type: 'sawtooth', freq: 140, endFreq: 52, gain: 0.16, attack: 0.015 });
      [987.77, 1318.5, 783.99, 1567.98].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.045, dur: 0.16, type: 'square', freq: f, endFreq: f * 0.45, gain: 0.09, attack: 0.006 });
      });
    },
    // 🔬 Dra. Jill Trent — Disparador de Raios Hipnóticos / Caneta a Laser (varredura sci-fi)
    jill_hypnoray(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.22, type: 'sine', freq: 920, endFreq: 420, gain: 0.13, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.09, dur: 0.22, type: 'triangle', freq: 480, endFreq: 1120, gain: 0.12 });
      playTone(ctx, out, { start: now + 0.18, dur: 0.2, type: 'sine', freq: 1120, endFreq: 640, gain: 0.1 });
    },
    // 🧪 Dra. Jill Trent — Tônico Ultrabiótico / Ajudante Prestativa (acorde cristalino curativo)
    jill_tonic(ctx, out, now) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.055, dur: 0.28, type: 'sine', freq: f, endFreq: f * 1.06, gain: 0.12 });
      });
    },
    // ⚓ Annie Christmas — Colar de Pérolas (+2 ATK) / Ordens da Capitã (brilho perolado firme)
    annie_pearls(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.18, type: 'triangle', freq: 330, endFreq: 660, gain: 0.13 });
      [659.25, 830.61, 987.77].forEach((f, i) => {
        playTone(ctx, out, { start: now + 0.05 + i * 0.045, dur: 0.25, type: 'sine', freq: f, gain: 0.12 });
      });
    },
    // 👑 Annie Christmas — Rainha do Mississipi (resiliência 1 PV!)
    annie_queen(ctx, out, now) {
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.055, dur: 0.42, type: 'triangle', freq: f, gain: 0.13 });
      });
    },
    // 💀 Fantomas — O Primeiro Super-Herói (+2 ATK) / Clarão Dourado
    fantomas_gold(ctx, out, now) {
      [392.0, 493.88, 587.33, 783.99, 1174.66].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.045, dur: 0.34, type: i % 2 ? 'sine' : 'triangle', freq: f, endFreq: f * 1.04, gain: 0.12 });
      });
    },
    // 💀 Fantomas — Grito Aterrorizante (onda sônica sombria)
    fantomas_scream(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.38, type: 'sawtooth', freq: 740, endFreq: 165, gain: 0.13, attack: 0.015 });
      playTone(ctx, out, { start: now + 0.04, dur: 0.36, type: 'triangle', freq: 520, endFreq: 120, gain: 0.12 });
    },
    // 💀 Fantomas — Um Golpe Para Abalar a Terra (tremor sísmico grave)
    fantomas_quake(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.44, type: 'sawtooth', freq: 135, endFreq: 42, gain: 0.17, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.05, dur: 0.38, type: 'triangle', freq: 240, endFreq: 68, gain: 0.14 });
      playTone(ctx, out, { start: now + 0.12, dur: 0.28, type: 'sine', freq: 587.33, endFreq: 293.66, gain: 0.1 });
    }
  };

  function playBeta7Sfx(key) {
    try {
      const fn = RECIPES[key];
      if (!fn) return false;
      const nowMs = Date.now();
      if (nowMs - (lastKeyTime[key] || 0) < 90) return false;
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

  globalScope.playBeta7Sfx = playBeta7Sfx;
  globalScope.BRM7_AUDIO_SFX = { playBeta7Sfx };
})(typeof globalThis !== 'undefined' ? globalThis : window);

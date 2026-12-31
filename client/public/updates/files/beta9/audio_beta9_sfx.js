(function (globalScope) {
  'use strict';
  // ============================================================================
  // BRMATCHED BETA 9.0 — EFEITOS SONOROS ASSINATURA (PRIMAL)
  // T-Rex • Raptors • Chefe Neandertal • Mulher-Lagarto
  // Sintetizador WebAudio leve, 100% offline, respeitando Master × SFX.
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
    g.gain.linearRampToValueAtTime(peak, t0 + Math.min(dur * 0.22, opts.attack || 0.015));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  const RECIPES = {
    // 🦖 T-Rex — Rugido Colossal + Pisada Sísmica
    trex_roar(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.56, type: 'sawtooth', freq: 118, endFreq: 42, gain: 0.22, attack: 0.02 });
      playTone(ctx, out, { start: now + 0.04, dur: 0.48, type: 'triangle', freq: 176, endFreq: 58, gain: 0.16, attack: 0.02 });
      playTone(ctx, out, { start: now + 0.1, dur: 0.36, type: 'sawtooth', freq: 240, endFreq: 86, gain: 0.09, attack: 0.015 });
    },
    trex_stomp(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.34, type: 'triangle', freq: 92, endFreq: 34, gain: 0.26, attack: 0.006 });
      playTone(ctx, out, { start: now + 0.02, dur: 0.22, type: 'sine', freq: 65, endFreq: 28, gain: 0.22, attack: 0.005 });
    },
    trex_bite(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.14, type: 'sawtooth', freq: 340, endFreq: 68, gain: 0.24, attack: 0.004 });
      playTone(ctx, out, { start: now + 0.04, dur: 0.28, type: 'triangle', freq: 112, endFreq: 36, gain: 0.24, attack: 0.006 });
      playTone(ctx, out, { start: now + 0.08, dur: 0.16, type: 'square', freq: 185, endFreq: 52, gain: 0.12, attack: 0.005 });
    },
    // 🦎 Raptors — Guincho de Caça em Grupo / Rasgo de Garra / Salto
    raptor_pack(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.16, type: 'sawtooth', freq: 920, endFreq: 1680, gain: 0.12, attack: 0.008 });
      playTone(ctx, out, { start: now + 0.08, dur: 0.18, type: 'triangle', freq: 1420, endFreq: 640, gain: 0.13, attack: 0.008 });
      playTone(ctx, out, { start: now + 0.16, dur: 0.16, type: 'sawtooth', freq: 1180, endFreq: 1860, gain: 0.1, attack: 0.008 });
    },
    raptor_slash(ctx, out, now) {
      [0, 0.05, 0.1].forEach((dt, i) => {
        playTone(ctx, out, { start: now + dt, dur: 0.12, type: 'sawtooth', freq: 1450 - i * 180, endFreq: 320, gain: 0.14, attack: 0.003 });
      });
    },
    raptor_leap(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.22, type: 'triangle', freq: 360, endFreq: 1120, gain: 0.14, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.11, dur: 0.14, type: 'sine', freq: 880, endFreq: 420, gain: 0.1, attack: 0.008 });
    },
    // 🦴 Chefe Neandertal — Colocar Armadilha / Estalo de Fosso + Chifre Tribal
    neander_trap_set(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.14, type: 'triangle', freq: 240, endFreq: 120, gain: 0.16, attack: 0.006 });
      playTone(ctx, out, { start: now + 0.08, dur: 0.18, type: 'square', freq: 380, endFreq: 210, gain: 0.09, attack: 0.006 });
    },
    neander_trap_snap(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.14, type: 'sawtooth', freq: 680, endFreq: 95, gain: 0.22, attack: 0.004 });
      playTone(ctx, out, { start: now + 0.03, dur: 0.26, type: 'triangle', freq: 150, endFreq: 48, gain: 0.2, attack: 0.006 });
    },
    neander_horn(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.42, type: 'sawtooth', freq: 174.61, endFreq: 220.0, gain: 0.14, attack: 0.04 });
      playTone(ctx, out, { start: now + 0.18, dur: 0.44, type: 'triangle', freq: 261.63, endFreq: 246.94, gain: 0.15, attack: 0.03 });
    },
    // 🦎 Mulher-Lagarto — Pulso de Percepção / Explosão Reptiliana / Cura Ancestral
    lizard_insight(ctx, out, now) {
      playTone(ctx, out, { start: now, dur: 0.22, type: 'sine', freq: 523.25, endFreq: 783.99, gain: 0.12, attack: 0.01 });
      playTone(ctx, out, { start: now + 0.08, dur: 0.24, type: 'triangle', freq: 659.25, endFreq: 1046.5, gain: 0.1, attack: 0.01 });
    },
    lizard_burst(ctx, out, now) {
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.04, dur: 0.3, type: i % 2 ? 'triangle' : 'sine', freq: f, endFreq: f * 1.12, gain: 0.11 });
      });
    },
    lizard_heal(ctx, out, now) {
      [329.63, 440.0, 554.37, 659.25].forEach((f, i) => {
        playTone(ctx, out, { start: now + i * 0.055, dur: 0.36, type: 'sine', freq: f, endFreq: f * 1.04, gain: 0.11, attack: 0.02 });
      });
    }
  };

  function playBeta9Sfx(key) {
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

  globalScope.playBeta9Sfx = playBeta9Sfx;
  globalScope.BRM9_AUDIO_SFX = { playBeta9Sfx };
})(typeof globalThis !== 'undefined' ? globalThis : window);

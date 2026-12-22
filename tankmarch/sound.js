'use strict';
/* Звук синтезується на льоту. SFX викликають правила (sim.js), решту веде view.js через snd. */
const snd = (() => {
  let A = null, out, eng, engF, engG, clank, wind, nx = 0, st = 0, muted = false, noiseB; const last = {};
  try { muted = localStorage.getItem('tankmarch3d.mute') === '1'; } catch (e) { }
  function init() { if (A) { if (A.state === 'suspended') A.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { build(AC); } catch (e) { A = null; } }
  function build(AC) {
    A = new AC(); out = A.createGain(); out.gain.value = muted ? 0 : .75; const cp = A.createDynamicsCompressor(); cp.threshold.value = -20; cp.ratio.value = 6; out.connect(cp); cp.connect(A.destination);
    const sr = A.sampleRate; noiseB = A.createBuffer(1, sr * 2, sr); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    engF = A.createBiquadFilter(); engF.type = 'lowpass'; engF.frequency.value = 170; engG = A.createGain(); engG.gain.value = 0; eng = [36, 36.7, 72.4].map((f, i) => { const o = A.createOscillator(), g = A.createGain(); o.type = i === 2 ? 'square' : 'sawtooth'; o.frequency.value = f; g.gain.value = i === 2 ? .25 : .5; o.connect(g); g.connect(engF); o.start(); return o; }); engF.connect(engG); engG.connect(out);
    const loop = (type, f, q) => { const s = A.createBufferSource(); s.buffer = noiseB; s.loop = true; const F = A.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const g = A.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(out); s.start(); return g; };
    clank = loop('bandpass', 1500, 1.2); wind = loop('lowpass', 380, .5); wind.gain.value = .05; nx = A.currentTime + .2;
  }
  const ok = (k, gap) => { if (!A || muted || A.state !== 'running') return false; const t = A.currentTime; if (t - (last[k] || -9) < gap) return false; last[k] = t; return true; };
  function tone(f0, f1, len, g, type = 'sine', t = A.currentTime) { const o = A.createOscillator(), G = A.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len); G.gain.setValueAtTime(.0001, t); G.gain.linearRampToValueAtTime(g, t + .006); G.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(G); G.connect(out); o.start(t); o.stop(t + len + .02); }
  function hiss(len, f0, f1, g, type = 'lowpass', q = .7, t = A.currentTime) { const s = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(); s.buffer = noiseB; F.type = type; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + len); G.gain.setValueAtTime(g, t); G.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(F); F.connect(G); G.connect(out); s.start(t, Math.random()); s.stop(t + len + .02); }
  const NOTE = [0, 0, 3, 0, 5, 3, -2, 0];
  return {
    init, ok, tone, hiss, get muted() { return muted; },
    mute(m) { muted = m; try { localStorage.setItem('tankmarch3d.mute', m ? '1' : '0'); } catch (e) { } if (A) out.gain.setTargetAtTime(m ? 0 : .75, A.currentTime, .05); },
    sleep(v) { if (A) v ? A.suspend() : A.resume(); },
    tick(play, sp, load, tens) { // двигун, гусениці, маршовий барабан
      if (!A || A.state !== 'running') return; const t = A.currentTime; engG.gain.setTargetAtTime(play ? .16 + .12 * load : 0, t, .15); engF.frequency.setTargetAtTime(130 + 240 * load, t, .2); eng.forEach((o, i) => o.frequency.setTargetAtTime([36, 36.7, 72.4][i] * (1 + .75 * load), t, .25)); clank.gain.setTargetAtTime(play ? sp * .05 * (.6 + .4 * Math.sin(t * 19 * (.4 + sp))) : 0, t, .03);
      if (nx < t) nx = t + .05; const e = 60 / (100 + 16 * tens) / 2;
      while (nx < t + .2) {
        const b = st % 16, acc = b % 4 === 0; if (play || tens < 0) {
          const v = play ? .5 + tens * .5 : .6; if (b === 0 || b === 6 || b === 8) tone(88, 42, .28, .2 * v, 'sine', nx);
          if (b % 2 === 0 || b === 13 || b === 15) hiss(acc ? .11 : .06, 2600, 1400, (acc ? .075 : .035) * v, 'bandpass', .8, nx);
          const n = NOTE[(st >> 2) % 8]; if (acc || (tens > .5 && b % 4 === 3)) tone(73.4 * Math.pow(2, n / 12), 73.4 * Math.pow(2, n / 12), e * 1.7, .085 * v, 'triangle', nx);
          if ((st >> 4) % 4 > 1 && acc) tone(293.7 * Math.pow(2, NOTE[((st >> 2) + 2) % 8] / 12), 293.7 * Math.pow(2, NOTE[((st >> 2) + 2) % 8] / 12), e * 3, .022 * v, 'sawtooth', nx);
        } nx += e / 2; st++;
      }
    }
  };
})();
const SFX = {
  shot() { if (!snd.ok('shot', .05)) return; snd.hiss(.5, 2600, 120, .55); snd.tone(120, 32, .42, .6); snd.hiss(1.2, 420, 90, .16); },
  boom() { if (!snd.ok('boom', .06)) return; snd.hiss(1.1, 1100, 70, .6); snd.tone(80, 26, .7, .5); },
  ric() { if (snd.ok('ric', .08)) { snd.tone(2100, 700, .16, .07, 'triangle'); snd.hiss(.1, 5200, 3000, .1, 'bandpass', 3); } },
  hit() { if (!snd.ok('hit', .08)) return; snd.tone(170, 48, .34, .5, 'square'); snd.hiss(.3, 900, 200, .6); },
  warn() { if (snd.ok('warn', .12)) { snd.tone(880, 880, .11, .05, 'square'); } },
  mg() { if (snd.ok('mg', .06)) snd.hiss(.07, 3400, 900, .13, 'bandpass', .8); },
  kaz() { if (snd.ok('kaz', .1)) { snd.tone(480, 1250, .18, .09, 'triangle'); snd.hiss(.25, 1800, 700, .12, 'bandpass'); } },
  era() { if (snd.ok('era', .1)) snd.hiss(.3, 2600, 400, .5); }
};

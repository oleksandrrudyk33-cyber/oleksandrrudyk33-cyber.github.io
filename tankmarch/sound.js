'use strict';
/* Звук синтезується на льоту. SFX викликають правила (sim.js), решту веде view.js через snd. */
const snd = (() => {
  let A = null, out, mus, chop, eng, engF, engG, clank, wind, nx = 0, st = 0, muted = false, noiseB; const last = {};
  try { muted = localStorage.getItem('tankmarch3d.mute') === '1'; } catch (e) { }
  function init() { if (A) { if (A.state === 'suspended') A.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { build(AC); } catch (e) { A = null; } }
  function build(AC) {
    A = typeof AC === 'function' ? new AC() : AC; out = A.createGain(); out.gain.value = muted ? 0 : .75; const cp = A.createDynamicsCompressor(); cp.threshold.value = -20; cp.ratio.value = 6; out.connect(cp); cp.connect(A.destination);
    const sr = A.sampleRate; noiseB = A.createBuffer(1, sr * 2, sr); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    engF = A.createBiquadFilter(); engF.type = 'lowpass'; engF.frequency.value = 170; engG = A.createGain(); engG.gain.value = 0; eng = [36, 36.7, 72.4].map((f, i) => { const o = A.createOscillator(), g = A.createGain(); o.type = i === 2 ? 'square' : 'sawtooth'; o.frequency.value = f; g.gain.value = i === 2 ? .25 : .5; o.connect(g); g.connect(engF); o.start(); return o; }); engF.connect(engG); engG.connect(out);
    const loop = (type, f, q) => { const s = A.createBufferSource(); s.buffer = noiseB; s.loop = true; const F = A.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const g = A.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(out); s.start(); return g; };
    clank = loop('bandpass', 1500, 1.2); wind = loop('lowpass', 380, .5); wind.gain.value = .05; chop = loop('bandpass', 210, .8); mus = A.createGain(); mus.gain.value = .9; mus.connect(out); nx = A.currentTime + .2;
  }
  const ok = (k, gap) => { if (!A || muted || A.state !== 'running') return false; const t = A.currentTime; if (t - (last[k] || -9) < gap) return false; last[k] = t; return true; };
  function tone(f0, f1, len, g, type = 'sine', t = A.currentTime, d = 0) { t += d; const o = A.createOscillator(), G = A.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len); G.gain.setValueAtTime(.0001, t); G.gain.linearRampToValueAtTime(g, t + .006); G.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(G); G.connect(out); o.start(t); o.stop(t + len + .02); }
  function hiss(len, f0, f1, g, type = 'lowpass', q = .7, t = A.currentTime) { const s = A.createBufferSource(), F = A.createBiquadFilter(), G = A.createGain(); s.buffer = noiseB; F.type = type; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + len); G.gain.setValueAtTime(g, t); G.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(F); F.connect(G); G.connect(out); s.start(t, Math.random()); s.stop(t + len + .02); }
  /* ---- музика: власна тема в українському дорійському ладі, у кожної локації свій тон, темп і тембр ---- */
  let heli = 0, music = true; try { music = localStorage.getItem('tankmarch3d.music') !== '0'; } catch (e) { }
  const SCALE = [0, 2, 3, 6, 7, 9, 10], N_ = null, hz = (root, d) => root * Math.pow(2, (SCALE[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7)) / 12);
  const THEME = [ // по 8 восьмих у такті, ступені ладу
    [0, N_, 2, N_, 4, N_, 4, 3], [2, N_, 3, 2, 1, N_, N_, N_], [0, N_, 2, N_, 4, N_, 5, 6], [4, N_, N_, N_, 4, N_, N_, N_],
    [7, N_, 6, 5, 4, N_, 5, 4], [3, N_, 2, 1, 2, N_, N_, N_], [1, N_, 2, 3, 2, 1, 0, -1], [0, N_, N_, N_, 0, N_, N_, N_],
    [4, 4, N_, 5, 4, N_, 2, N_], [3, 3, N_, 4, 3, N_, 1, N_], [2, N_, 4, N_, 7, N_, 6, 5], [4, N_, N_, 2, 4, N_, N_, N_],
    [7, N_, 8, N_, 9, N_, 8, 7], [6, N_, 7, 6, 4, N_, N_, N_], [5, 4, 3, 2, 1, N_, 4, N_], [0, N_, N_, N_, N_, N_, N_, N_]];
  const CH = [0, 0, 5, 4, 0, 3, 4, 0, 0, 3, 5, 4, 0, 6, 4, 0]; // бас і акорд такту
  const SONG = [{ r: 146.8, bpm: 100, w: 'sawtooth' }, { r: 164.8, bpm: 104, w: 'triangle' }, { r: 130.8, bpm: 94, w: 'sawtooth' }, { r: 155.6, bpm: 100, w: 'triangle' }, { r: 138.6, bpm: 106, w: 'square' }, { r: 174.6, bpm: 92, w: 'triangle' }, { r: 146.8, bpm: 116, w: 'sawtooth' }];
  function note(f, t, len, g, type, cut, att = .01) { const o = A.createOscillator(), F = A.createBiquadFilter(), G = A.createGain(); o.type = type; o.frequency.value = f; F.type = 'lowpass'; F.frequency.setValueAtTime(cut, t); F.frequency.exponentialRampToValueAtTime(Math.max(160, cut * .45), t + len); G.gain.setValueAtTime(.0001, t); G.gain.linearRampToValueAtTime(g, t + att); G.gain.setTargetAtTime(.0001, t + len * .6, len * .22); o.connect(F); F.connect(G); G.connect(mus); o.start(t); o.stop(t + len * 1.9); }
  const pluck = (f, t, g) => { note(f, t, .34, g, 'triangle', 3200, .004); note(f * 2.003, t, .16, g * .4, 'sine', 5000, .003); };
  function step(n, t, e, S, mode, tens) {
    const b = n % 16, bar = (n >> 4) % 16, q = CH[bar], hq = mode === 'hq', full = tens > .5, r = S.r;
    if (hq) { // штаб: тиха бандура й тягучий акорд
      if (b === 0) for (const d of [0, 2, 4]) note(hz(r / 2, q + d), t, e * 17, .02, 'triangle', 900, .5);
      if (b % 2 === 0) { const m = THEME[bar][b >> 1]; if (m !== N_) pluck(hz(r, m + 7), t, .07); else if (b % 4 === 2) pluck(hz(r, q + [0, 2, 4, 2][b >> 2]), t, .03); }
      if (b === 0 || b === 10) note(hz(r / 4, q), t, .5, .09, 'sine', 500); return;
    }
    // бій: бубон і бас завжди, мідь і дріб на лінії оборони
    if (b === 0 || b === 6 || b === 8 || (full && b === 14)) { tone(92, 40, .26, .15 + .07 * tens, 'sine', t); }
    if (b === 4 || b === 12) hiss(.12, 2400, 900, .05 + .05 * tens, 'bandpass', .7, t); if (full ? b % 2 === 0 || b === 13 || b === 15 : b % 4 === 2) hiss(.05, 5200, 3600, .018 + .016 * tens, 'bandpass', 1.1, t);
    if (b % 4 === 0 || (full && b % 4 === 3)) note(hz(r / 4, b === 12 ? q + 4 : q), t, e * 2.6, .15, 'sawtooth', 420);
    const A_ = (n >> 8) % 2, m = b % 2 === 0 ? THEME[bar][b >> 1] : N_;
    if (full) { if (m !== N_) { note(hz(r, m), t, e * 3.4, .062, S.w, 1500, .025); note(hz(r, m) * 1.006, t, e * 3.4, .04, 'sawtooth', 1100, .03); } if (b === 0 || b === 6) for (const d of [0, 2, 4]) note(hz(r / 2, q + d), t, e * 2.2, .028, 'sawtooth', 1300); }
    else if (A_ || bar > 7) { if (m !== N_) pluck(hz(r, m + 7), t, .045); } else if (b % 4 === 2) pluck(hz(r, q + [0, 2, 4, 7][b >> 2]), t, .03);
    if (!full && b === 0 && bar % 2 === 0) note(hz(r / 2, q + 4), t, e * 30, .022, 'triangle', 800, .8);
  }
  return {
    init, ok, tone, hiss, get muted() { return muted; },
    mute(m) { muted = m; try { localStorage.setItem('tankmarch3d.mute', m ? '1' : '0'); } catch (e) { } if (A) out.gain.setTargetAtTime(m ? 0 : .75, A.currentTime, .05); },
    sleep(v) { if (A) v ? A.suspend() : A.resume(); },
    get music() { return music; }, setMusic(v) { music = v; try { localStorage.setItem('tankmarch3d.music', v ? '1' : '0'); } catch (e) { } }, sting(list, root, len, soft) { const t = A.currentTime + .02; for (const [d, n] of list) soft ? pluck(hz(root, n), t + d, .09) : note(hz(root, n), t + d, len, .07, 'sawtooth', 1700, .02); }, set heli(v) { heli = v; }, _build: build, _step: (...a) => step(...a),
    tick(play, sp, load, tens, mode, loc) { // двигун, гусениці, вертоліт, музика
      if (!A || A.state !== 'running') return; const t = A.currentTime; engG.gain.setTargetAtTime(play ? .16 + .12 * load : 0, t, .15); engF.frequency.setTargetAtTime(130 + 240 * load, t, .2); eng.forEach((o, i) => o.frequency.setTargetAtTime([36, 36.7, 72.4][i] * (1 + .75 * load), t, .25)); clank.gain.setTargetAtTime(play ? sp * .05 * (.6 + .4 * Math.sin(t * 19 * (.4 + sp))) : 0, t, .03);
      chop.gain.setTargetAtTime(play ? heli * (.5 + .5 * Math.sin(t * 74)) : 0, t, .008); if (!music) return;
      if (nx < t) { nx = t + .05; } const S = SONG[Math.min(loc, SONG.length - 1)], e = 60 / (mode === 'hq' ? 82 : S.bpm + 10 * tens) / 4; while (nx < t + .22) { if (mode) step(st, nx, e, S, mode, tens); nx += e; st++; }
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
  win(n) { if (!snd.ok('win', 1)) return; snd.sting([[0, 0], [.14, 2], [.28, 4], [.42, 7], [.42, 4], [.42, 2], [.95, 9], [.95, 7], [.95, 4]], 220, .6); for (let i = 0; i < n; i++) snd.sting([[1.5 + i * .28, 11 + i * 2]], 220, .4, 1); },
  lose() { if (snd.ok('lose', 1)) snd.sting([[.5, 4], [.9, 3], [1.3, 2], [1.8, 0], [1.8, -3]], 146.8, 1); },
  buy() { if (snd.ok('buy', .06)) { snd.tone(520, 520, .07, .06, 'triangle'); snd.tone(780, 780, .16, .06, 'triangle', undefined, .07); snd.hiss(.06, 4200, 2600, .07, 'bandpass', 2); } },
  horn() { if (snd.ok('horn', 2)) for (const [t, l] of [[0, .5], [.7, 1.1]]) for (const f of [311, 370, 466]) snd.tone(f, f * .97, l, .09, 'sawtooth', undefined, t); },
  era() { if (snd.ok('era', .1)) snd.hiss(.3, 2600, 400, .5); }
};

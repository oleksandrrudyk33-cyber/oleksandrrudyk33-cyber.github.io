// Звук: записи з гри 0.11 (дерево, глина, камінь, обвал) і синтезовані постріл, вітер, дзвінок зірок.
const F = ['wood_tap_0', 'wood_tap_1', 'wood_break_0', 'wood_break_1', 'clay_tap_0', 'clay_tap_1', 'clay_break_0', 'clay_break_1', 'stone_tap_0', 'stone_tap_1', 'stone_break_0', 'stone_break_1', 'collapse', 'soil'];
let ac, out, buf = {}, amb, on = true, last = {};
export function init() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { ac = new A(); } catch { return; }
  const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = on ? 1 : 0; out.connect(c); c.connect(ac.destination);
  for (const f of F) fetch('sfx/' + f + '.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { buf[f] = b; }).catch(() => {});
  const n = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; buf.noise = n; if (amb) ambience(amb.kind);
}
export function mute(v) { on = !v; if (out) out.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .05); }
export const pause = v => { if (ac) v ? ac.suspend() : ac.resume(); };
const vary = n => n + '_' + (Math.random() < .5 ? 0 : 1);
export function play(name, vol = 1, rate = 1, delay = 0) {
  if (!ac || !on) return; const b = buf[name]; if (!b) return; const t = ac.currentTime + delay; if (last[name] > t - .035) return; last[name] = t;
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rate * (.95 + Math.random() * .1); g.gain.value = vol; s.connect(g); g.connect(out); s.start(t);
}
const KEY = { wood: 'wood', thatch: 'wood', cloth: 'wood', clay: 'clay', lamp: 'clay', stone: 'stone', metal: 'metal', crystal: 'glass' };
export function hit(mat, broken, vol = .7) {
  const k = KEY[mat] || 'stone', t = broken ? '_break' : '_tap';
  if (k === 'metal') { play(vary('stone' + t), vol * .5, 1.35); tone(broken ? 320 : 520, .5, vol * .16, 'triangle', [1, 2.76, 5.4]); }
  else if (k === 'glass') { play(vary('clay' + t), vol * .55, 1.7); tone(1400 + Math.random() * 900, .6, vol * .09, 'sine', [1, 1.5, 2.67]); }
  else play(vary(k + t), vol);
}
function tone(f, len, vol, type = 'sine', part = [1], delay = 0) { if (!ac || !on) return; const t = ac.currentTime + delay; part.forEach((p, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f * p; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol / (i + 1), t + .006); g.gain.exponentialRampToValueAtTime(1e-4, t + len / (1 + i * .5)); o.connect(g); g.connect(out); o.start(t); o.stop(t + len); }); }
function noise(len, vol, f0, f1, q = 1, delay = 0, type = 'bandpass') { if (!ac || !on || !buf.noise) return; const t = ac.currentTime + delay, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf.noise; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(1e-4, t + len); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + len); }
export function launch(era) { // своє «пух» для кожної доби
  if (era === 0) noise(.28, .3, 700, 2200, 1.4); else if (era === 1) { play('wood_tap_1', .8, .7); noise(.35, .32, 400, 1700, 1.2); tone(95, .22, .3, 'triangle'); }
  else { noise(.5, era === 2 ? .8 : .55, 900, 90, .6, 0, 'lowpass'); tone(era === 2 ? 62 : 84, .38, .55, 'sine', [1, 1.5]); if (era > 2) noise(.5, .16, 1500, 3200, 2, .04); if (era === 5) tone(660, .5, .05, 'sine', [1, 1.5]); }
}
export const thunder = () => { noise(2.6, .55, 340, 46, .5, .5, 'lowpass'); noise(1.2, .3, 900, 80, .6, .35, 'lowpass'); };
export const boom = () => { noise(.75, .75, 1500, 55, .5, 0, 'lowpass'); noise(.35, .3, 3200, 500, .8); tone(74, .5, .6, 'sine', [1, 1.5]); play('collapse', .45, 1.35, .03); };
export const splash = () => noise(.4, .22, 1800, 500, .8);
export const buy = () => tone(520, .16, .12, 'triangle', [1, 1.5]);
export const unlock = () => [523, 659, 784].forEach((f, i) => tone(f, .5, .13, 'triangle', [1, 2], i * .09));
export const star = i => tone([587, 740, 988][i], .8, .16, 'triangle', [1, 2, 3.01], i * .34 + .3);
export function rumble(k) { play('collapse', Math.min(1.1, .55 + k * .03), k > 14 ? .82 : 1, .1); noise(.9 + Math.min(1, k * .04), Math.min(.6, .16 + k * .02), 220, 45, .5, .05, 'lowpass'); }
export function ambience(kind) {
  if (amb && amb.s) { try { amb.s.stop(); amb.l && amb.l.stop(); } catch {} } amb = { kind }; if (!ac || !buf.noise) return;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); s.buffer = buf.noise; s.loop = true; f.type = kind === 'rain' ? 'highpass' : 'lowpass';
  const p = { rain: [1400, .035, .1], sea: [480, .06, .12], fall: [900, .055, .3], wind: [320, .05, .16] }[kind] || [320, .05, .16]; f.frequency.value = p[0]; g.gain.value = p[1]; l.frequency.value = p[2]; lg.gain.value = p[1] * .55; l.connect(lg); lg.connect(g.gain); s.connect(f); f.connect(g); g.connect(out); s.start(); l.start(); amb.s = s; amb.l = l;
}

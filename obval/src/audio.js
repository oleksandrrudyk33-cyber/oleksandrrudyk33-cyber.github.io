// Звук: записи з гри 0.11 (дерево, глина, камінь, обвал) і синтезовані постріл, вітер, дзвінок зірок.
const F = ['wood_tap_0', 'wood_tap_1', 'wood_break_0', 'wood_break_1', 'clay_tap_0', 'clay_tap_1', 'clay_break_0', 'clay_break_1', 'stone_tap_0', 'stone_tap_1', 'stone_break_0', 'stone_break_1', 'collapse', 'soil'];
let ac, out, buf = {}, amb, on = true, last = {};
export function init() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { ac = new A(); } catch { return; }
  const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = on ? 1 : 0; out.connect(c); c.connect(ac.destination);
  for (const f of F) fetch('sfx/' + f + '.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => { buf[f] = b; }).catch(() => {});
  const n = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; buf.noise = n; if (amb) ambience(amb.kind); startMusic();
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
export const ready = () => [392, 523, 784].forEach((f, i) => tone(f, .7, .12, 'triangle', [1, 2, 3], i * .07));
export const mega = () => { noise(.7, .6, 300, 2600, .9); tone(55, .6, .6, 'sine', [1, 1.5, 2]); };
export const frost = () => { noise(.9, .3, 5200, 1400, 2.2); [1320, 1760, 2349, 2960].forEach((f, i) => tone(f, .8, .05, 'sine', [1, 2.76], i * .05)); play('stone_tap_1', .4, 1.9, .1); };
export const drill = () => { noise(.5, .4, 700, 2600, 3); tone(110, .45, .22, 'sawtooth', [1, 2.01, 3.02]); };
export const meteor = () => { noise(1.1, .5, 2600, 180, .8); tone(190, 1, .16, 'sawtooth', [1, .5]); };
export const smash = () => { noise(.55, .9, 420, 40, .5, 0, 'lowpass'); tone(48, .5, .8, 'sine', [1, 2]); play('stone_break_0', .9, .7); play('collapse', .6, .8, .05); };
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

/* ---------- музика: тихі мелодії, які гра складає сама; у кожної локації свій лад, темп і мотив ---------- */
const SC = { dor: [0, 2, 3, 6, 7, 9, 10], min: [0, 3, 5, 7, 10], maj: [0, 2, 4, 7, 9], phr: [0, 1, 4, 5, 7, 8, 10], lyd: [0, 2, 4, 6, 7, 9, 11], hir: [0, 2, 3, 7, 8], aeo: [0, 2, 3, 5, 7, 8, 10] };
// [тон, лад, темп, тембр, ударні]
const TUNE = [[50, 'dor', 84, 0, 1], [53, 'maj', 92, 0, 1], [48, 'aeo', 72, 1, 0], [52, 'min', 70, 2, 0], [50, 'phr', 88, 0, 1], [55, 'maj', 76, 2, 0], [45, 'aeo', 66, 1, 1], [52, 'lyd', 72, 2, 0], [50, 'min', 86, 0, 1], [53, 'lyd', 74, 2, 0], [55, 'dor', 96, 0, 1], [47, 'min', 74, 1, 0], [45, 'phr', 80, 1, 1], [57, 'hir', 78, 0, 0], [48, 'dor', 80, 2, 1], [57, 'lyd', 76, 2, 0], [55, 'maj', 112, 0, 1], [46, 'phr', 72, 1, 1], [53, 'maj', 88, 0, 1], [45, 'lyd', 60, 2, 0]];
let mus = null, musOn = true, mg = null, wet = null, pad = null;
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
export function tune(loc) { const q = TUNE[loc % TUNE.length]; if (mus && mus.loc === loc) return; let a = loc * 977 + 13; const r = () => (a = a * 16807 % 2147483647) / 2147483647, n = SC[q[1]].length;
  const walk = () => { let p = n + (r() * 3 | 0); return Array.from({ length: 16 }, (_, i) => { p += [-2, -1, -1, 0, 1, 1, 2, 3][r() * 8 | 0]; p = Math.max(n - 2, Math.min(n * 2 + 3, p)); return i % 4 === 0 || r() < .46 ? p : null; }); };
  const A = walk(), B = walk(), C = A.slice(0, 10).concat(walk().slice(0, 6)); C[15] = null;
  mus = { loc, q, s: SC[q[1]], bars: [A, C, B, C], ch: [[0, 0, 3, 4], [0, 4, 3, 0], [0, 2, 3, 4]][r() * 3 | 0], step: 0, t: 0, rest: 0 }; if (mg) { mg.gain.cancelScheduledValues(ac.currentTime); mg.gain.setTargetAtTime(0, ac.currentTime, .25); mus.t = ac.currentTime + 1.4; mg.gain.setTargetAtTime(musOn ? .5 : 0, ac.currentTime + 1.3, .6); } }
export function musicOn(v) { musOn = v; if (mg) mg.gain.setTargetAtTime(v ? .5 : 0, ac.currentTime, .2); }
const deg = d => { const s = mus.s, n = s.length; return mus.q[0] + 12 * Math.floor(d / n) + s[((d % n) + n) % n]; };
function note(f, t, len, vol, type, to, det = 0, att = .006) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.detune.value = det; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(1e-4, t + len); o.connect(g); g.connect(to); o.start(t); o.stop(t + len + .02); }
function startMusic() {
  if (mg) return; mg = ac.createGain(); mg.gain.value = 0; mg.connect(out); wet = ac.createDelay(1); wet.delayTime.value = .36; const fb = ac.createGain(), wl = ac.createBiquadFilter(), wg = ac.createGain(); fb.gain.value = .34; wg.gain.value = .42; wl.type = 'lowpass'; wl.frequency.value = 2200; wet.connect(wl); wl.connect(fb); fb.connect(wet); wl.connect(wg); wg.connect(mg); pad = ac.createBiquadFilter(); pad.type = 'lowpass'; pad.frequency.value = 620; pad.connect(mg); pad.connect(wet);
  mg.gain.setTargetAtTime(musOn ? .5 : 0, ac.currentTime + .3, 1.2); if (mus) mus.t = ac.currentTime + .4; setInterval(music, 220);
}
function music() {
  if (!mus || !musOn || !on || ac.state !== 'running') { if (mus && ac) mus.t = Math.max(mus.t, ac.currentTime + .1); return; }
  const m = mus, [, , bpm, tone, dr] = m.q, e = 30 / bpm; if (m.t < ac.currentTime - .3) m.t = ac.currentTime + .05;
  while (m.t < ac.currentTime + .7) {
    const i = m.step % 16, bar = (m.step >> 4) % 4, long = (m.step >> 6) % 4, t = m.t, root = m.ch[bar] ?? 0;
    if (i % 8 === 0) { const d = i ? root + 2 : root; note(hz(deg(root) - 12), t, e * 7, .16, 'sine', mg, 0, .02); for (const [k, x] of [[0, -5], [2, 5], [4, 0]]) note(hz(deg(d + k)), t, e * 10, .035, 'sawtooth', pad, x, e * 2.2); }
    const p = long === 3 && bar < 2 ? null : m.bars[bar][i]; // інколи мелодія мовчить
    if (p !== null && p !== undefined) { const f = hz(deg(p)), v = i % 4 ? .085 : .12; for (const to of [mg, wet]) { const w = to === wet ? .5 : 1; if (tone === 0) { note(f, t, 1.1, v * w, 'triangle', to); note(f * 2, t, .35, v * .35 * w, 'sine', to); } else if (tone === 1) note(f / 2, t, 1.5, v * 1.1 * w, 'triangle', to, 0, .05); else { note(f, t, 1.9, v * .8 * w, 'sine', to); note(f * 3, t, .5, v * .16 * w, 'sine', to); } } }
    if (dr && i % 4 === 2) hush(t, .05, .035); if (dr && i % 16 === 10) hush(t, .09, .05); if (dr && i % 8 === 0) note(70, t, .2, .2, 'sine', mg);
    m.step++; m.t += e * (i % 2 ? .97 : 1.03);
  }
}
function hush(t, len, vol) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf.noise; f.type = 'highpass'; f.frequency.value = 5200; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(1e-4, t + len); s.connect(f); f.connect(g); g.connect(mg); s.start(t, Math.random()); s.stop(t + len); }

'use strict';
/* ===== Звук: усе синтезується в браузері (WebAudio), без файлів ===== */
const SND = (() => {
  let volume = 1, ac = null, master, sfx, mus, noiseBuf, sfxOn = true, musOn = true, musTimer = null, nextT = 0, step = 0, noteIdx = 4, started = false;
  const last = {};
  const PENT = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 392.0, 440.0, 523.25]; // D мінорна пентатоніка
  function init() {
    if (ac) return true;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    ac = new C();
    master = ac.createGain(); master.gain.value = volume; master.connect(ac.destination);
    sfx = ac.createGain(); sfx.gain.value = .5; sfx.connect(master);
    mus = ac.createGain(); mus.gain.value = .55; mus.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  const ok = () => ac && ac.state === 'running';
  function tone(f, dur, type, vol, slide, delay, dest) {
    const t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest || sfx); o.start(t); o.stop(t + dur + .03);
  }
  function noise(dur, vol, f0, f1, type, delay) {
    const t = ac.currentTime + (delay || 0), s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; fl.type = type || 'lowpass'; fl.frequency.setValueAtTime(f0, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(sfx); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
  }
  const arp = (notes, step, type, vol, dur) => notes.forEach((n, i) => tone(n, dur || .18, type || 'triangle', vol || .22, 0, i * step));
  const S = {
    swing() { noise(.09, .12, 2400, 500, 'bandpass'); },
    hit() { noise(.07, .3, 1800, 300); tone(150, .08, 'square', .16, .5); },
    crit() { noise(.09, .32, 3200, 400); tone(520, .1, 'square', .16, 1.6); tone(780, .14, 'triangle', .18, 1.3, .03); },
    hurt() { noise(.12, .34, 900, 150); tone(110, .16, 'sawtooth', .2, .5); },
    kill() { tone(300, .14, 'square', .14, .35); noise(.14, .14, 1200, 200); },
    coin() { tone(1320, .07, 'square', .08); tone(1760, .12, 'square', .08, 0, .05); },
    loot(r) { const base = [523.25, 587.33, 659.25, 783.99, 880][r | 0]; const seq = [[1, 1.25], [1, 1.25, 1.5], [1, 1.25, 1.5, 2], [1, 1.25, 1.5, 2, 2.5], [1, 1.25, 1.5, 2, 2.5, 3]][r | 0]; arp(seq.map(m => base * m), .06 + (r | 0) * .01, r >= 3 ? 'square' : 'triangle', .14 + r * .02, .2 + r * .05); if (r >= 4) tone(base / 2, .8, 'sawtooth', .1, 1.5); },
    chest() { tone(180, .35, 'sawtooth', .13, 1.7); noise(.3, .12, 600, 2500, 'bandpass'); arp([880, 1109, 1319, 1760], .07, 'triangle', .14, .25); },
    level() { arp([392, 523, 659, 784, 1047], .09, 'square', .13, .28); },
    perk() { arp([587, 740, 880, 1175], .07, 'triangle', .2, .3); },
    event() { arp([659, 880], .12, 'sine', .22, .5); },
    select() { tone(440, .08, 'square', .12); tone(660, .12, 'square', .12, 0, .07); },
    block() { tone(1100, .14, 'square', .12, .6); tone(1650, .1, 'square', .08, .6); noise(.06, .25, 3500, 1500, 'highpass'); },
    dodge() { noise(.14, .12, 600, 2600, 'bandpass'); },
    warn() { tone(196, .22, 'triangle', .2, .6); tone(147, .3, 'triangle', .18, .6); noise(.25, .08, 500, 120); },
    boss() { tone(98, 1.1, 'sawtooth', .22, .7); tone(147, 1.1, 'sawtooth', .16, .7); noise(.9, .12, 300, 80); },
    victory() { arp([523, 659, 784, 1047, 784, 1047, 1319], .13, 'square', .14, .35); tone(262, 1.2, 'triangle', .16, 0); },
    defeat() { arp([392, 349, 311, 262, 196], .2, 'sawtooth', .13, .4); },
    equip() { noise(.06, .2, 3000, 800, 'highpass'); tone(300, .08, 'square', .1, 1.5); },
    anvil() { tone(1500, .25, 'square', .12, .8); tone(2250, .2, 'square', .08, .8); noise(.05, .3, 4000, 2000, 'highpass'); },
    click() { tone(700, .04, 'square', .08); },
    revive() { arp([262, 392, 523, 784], .1, 'triangle', .22, .5); }
  };
  const GAP = { swing: 60, hit: 40, crit: 40, hurt: 60, kill: 50, coin: 90, click: 30, equip: 50, loot: 70 };
  function play(name, arg) {
    if (!sfxOn || !ok()) return;
    const now = performance.now(), g = GAP[name] || 0;
    if (g && last[name] && now - last[name] < g) return; last[name] = now;
    try { S[name](arg); } catch (e) { }
  }
  // --- фонова музика: повільна мелодія у D мінорній пентатоніці + бурдон ---
  function sched() {
    if (!ok() || !musOn) return;
    while (nextT < ac.currentTime + .6) {
      const t = Math.max(nextT, ac.currentTime) - ac.currentTime;
      if (step % 8 === 0) { tone(73.42, 4.6, 'sine', .11, 0, t, mus); tone(110, 4.6, 'sine', .07, 0, t, mus); tone(146.83, 4.6, 'triangle', .035, 0, t, mus); }
      if (Math.random() < .62) { noteIdx = Math.max(0, Math.min(PENT.length - 1, noteIdx + (Math.random() < .5 ? -1 : 1) * (Math.random() < .3 ? 2 : 1))); tone(PENT[noteIdx], 1.4, 'triangle', .1, 0, t, mus); if (Math.random() < .2) tone(PENT[noteIdx] * 1.5, 1.0, 'sine', .04, 0, t + .02, mus); }
      if (step % 4 === 2) tone(60, .18, 'sine', .12, .5, t, mus);
      if (step % 16 === 6) { const f = PENT[2] * 2; tone(f, 3, 'sine', .05, 0, t, mus); tone(f * 2.76, 2, 'sine', .018, 0, t, mus); tone(f * 5.4, .8, 'sine', .008, 0, t, mus); }   // далекий дзвін
      if (step % 8 === 3 && Math.random() < .7) { const b = Math.max(0, noteIdx - 2); for (let i = 0; i < 3; i++) tone(PENT[Math.min(PENT.length - 1, b + i * 2 % 5)], .55, 'triangle', .07, 0, t + i * .15, mus); }   // гусельний перебір
      if (step % 8 === 5 && Math.random() < .6) { const f = PENT[Math.min(PENT.length - 1, noteIdx + 2)] * 2; tone(f, 1.1, 'sine', .06, 0, t, mus); tone(f * 1.006, 1.1, 'sine', .035, 0, t, mus); noise(.5, .012, 3500, 3000, 'bandpass', t); }   // сопілка
      step++; nextT += .62;
    }
  }
  function startMusic() { if (musTimer || !ok()) return; nextT = ac.currentTime + .1; musTimer = setInterval(sched, 250); }
  function stopMusic() { if (musTimer) { clearInterval(musTimer); musTimer = null; } }
  function unlock() {
    if (!init()) return;
    const go = () => { if (musOn) startMusic(); };
    if (ac.state !== 'running') ac.resume().then(go).catch(() => { }); else go();
  }
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) { stopMusic(); ac.suspend(); } else { ac.resume().then(() => { if (musOn) startMusic(); }); } });
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => window.addEventListener(ev, () => { if (!started || (ac && ac.state !== 'running')) { started = true; unlock(); } }, { passive: true }));
  return {
    play, unlock,
    vol(v) { volume = v; if (master) master.gain.value = v; },
    set(sfxEnabled, musicEnabled) { sfxOn = sfxEnabled; musOn = musicEnabled; if (ac) { if (musOn) startMusic(); else stopMusic(); } },
    get state() { return ac ? ac.state : 'none'; }
  };
})();

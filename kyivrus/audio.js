'use strict';
/* ===== Звук і музика у дусі Київської Русі: усе синтезується в браузері (WebAudio) =====
   Інструменти: гуслі, сопілка, дудка-бурдон, гудок (смичковий), бубон, дзвони.
   Теми: табір, подорож, бій, бос, перемога. Динаміка згладжена компресором, теми зливаються плавно. */
const SND = (() => {
  let volume = 1, ac = null, master, comp, sfxBus, musBus, fbDelay, noiseBuf, sfxOn = true, musOn = true, timer = null, started = false;
  let cur = null, curName = '', moodSince = 0, nextT = 0, stepN = 0, wantMood = 'camp', pendingBack = null;
  const last = {};

  function init() {
    if (ac) return true;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    ac = new C();
    master = ac.createGain(); master.gain.value = volume;
    comp = ac.createDynamicsCompressor(); comp.threshold.value = -26; comp.knee.value = 22; comp.ratio.value = 5; comp.attack.value = .012; comp.release.value = .35;
    master.connect(comp); comp.connect(ac.destination);
    // звуки: м'який фільтр, щоб не різали слух
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500; lp.Q.value = .4;
    sfxBus = ac.createGain(); sfxBus.gain.value = .3; sfxBus.connect(lp); lp.connect(master);
    musBus = ac.createGain(); musBus.gain.value = .55; musBus.connect(master);
    // легка «зала»: затримка зі зворотним зв'язком і фільтром
    fbDelay = ac.createDelay(1); fbDelay.delayTime.value = .27;
    const fb = ac.createGain(), flt = ac.createBiquadFilter(), wet = ac.createGain();
    fb.gain.value = .32; flt.type = 'lowpass'; flt.frequency.value = 2200; wet.gain.value = .5;
    fbDelay.connect(flt); flt.connect(fb); fb.connect(fbDelay); flt.connect(wet); wet.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  const ok = () => ac && ac.state === 'running';
  const now = () => ac.currentTime;

  /* ---------- базові будівельні блоки ---------- */
  function env(g, t, a, hold, rel, vol) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, t + a + hold); g.gain.exponentialRampToValueAtTime(.0001, t + a + hold + rel); }
  function osc(type, f, t, dur, dest) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.start(t); o.stop(t + dur + .05); return o; }
  function nz(t, dur, ftype, f0, f1, dest, q) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(); s.buffer = noiseBuf; fl.type = ftype; fl.frequency.setValueAtTime(f0, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); if (q) fl.Q.value = q; s.connect(fl); s.start(t, Math.random() * .5); s.stop(t + dur + .03); return fl; }
  const send = (node, amt) => { const g = ac.createGain(); g.gain.value = amt; node.connect(g); g.connect(fbDelay); };

  /* ---------- інструменти (dest — вузол теми) ---------- */
  function gusli(f, t, vol, dest) {   // щипані струни
    const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + 1.4);
    const a = osc('triangle', f, t, 1.4), b = osc('sine', f * 2.003, t, 1.4), bg = ac.createGain(); bg.gain.value = .35;
    a.connect(g); b.connect(bg); bg.connect(g); g.connect(lp); lp.connect(dest); send(lp, .45);
  }
  function sopilka(f, t, dur, vol, dest) {   // флейта з диханням і вібрато
    const g = ac.createGain(), o = osc('sine', f, t, dur + .3), o2 = osc('sine', f * 2, t, dur + .3), g2 = ac.createGain(); g2.gain.value = .07;
    const lfo = osc('sine', 5.2, t, dur + .3), lg = ac.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .006, t + Math.min(.5, dur)); lfo.connect(lg); lg.connect(o.frequency);
    env(g, t, .11, Math.max(.05, dur - .2), .28, vol); o.connect(g); o2.connect(g2); g2.connect(g);
    const br = nz(t, dur + .3, 'bandpass', f * 2.2, 0, dest, 1.2), bg = ac.createGain(); env(bg, t, .08, Math.max(.05, dur - .2), .25, vol * .09); br.connect(bg); bg.connect(dest);
    g.connect(dest); send(g, .5);
  }
  function hudok(f, t, dur, vol, dest) {   // смичковий гудок
    const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = .8;
    const o = osc('sawtooth', f, t, dur + .5), o2 = osc('sawtooth', f * 1.004, t, dur + .5), og = ac.createGain(); og.gain.value = .6;
    const lfo = osc('sine', 4.6, t, dur + .5), lg = ac.createGain(); lg.gain.value = f * .005; lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    env(g, t, .22, Math.max(.05, dur - .3), .35, vol); o.connect(g); o2.connect(og); og.connect(g); g.connect(lp); lp.connect(dest); send(lp, .3);
  }
  function dudka(f, t, dur, vol, dest) {   // дудка: тривалий бурдон
    const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
    const o = osc('sawtooth', f, t, dur + 1.5), o2 = osc('sawtooth', f * 1.5, t, dur + 1.5), og = ac.createGain(); og.gain.value = .28; env(g, t, 1.4, Math.max(.1, dur - 1.4), 1.3, vol);
    o.connect(g); o2.connect(og); og.connect(g); g.connect(lp); lp.connect(dest);
  }
  function buben(t, vol, dest, deep) {   // рамковий бубон
    const g = ac.createGain(), o = osc('sine', deep ? 70 : 105, t, .3); o.frequency.exponentialRampToValueAtTime(deep ? 42 : 58, t + .22);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + (deep ? .34 : .22)); o.connect(g); g.connect(dest);
    const n = nz(t, .06, 'bandpass', 2400, 0, dest, .7), ng = ac.createGain(); ng.gain.setValueAtTime(vol * .35, t); ng.gain.exponentialRampToValueAtTime(.0001, t + .07); n.connect(ng); ng.connect(dest);
  }
  function bell(f, t, vol, dest) {   // дальній дзвін
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 4.2);
    for (const [m, a] of [[1, 1], [2.76, .35], [5.4, .12]]) { const o = osc('sine', f * m, t, 4.3), og = ac.createGain(); og.gain.value = a; o.connect(og); og.connect(g); }
    g.connect(dest); send(g, .6);
  }

  /* ---------- лад і теми ---------- */
  const N = (m) => 293.66 * Math.pow(2, m / 12);   // D4 + півтони
  const MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19];   // D еолійський (мінор)
  const MAJ = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];          // D мажорна пентатоніка
  const PH = [   // мотиви: індекси ступенів
    [0, 2, 4, 2, 3, 2, 1, 0], [4, 3, 2, 3, 4, 5, 4, 2], [0, 1, 2, 4, 3, 2, 1, 2], [2, 4, 5, 4, 2, 3, 1, 0], [4, 2, 3, 1, 2, 0, 1, 0], [0, 4, 3, 2, 4, 3, 2, 0]
  ];
  let phrase = null, phraseI = 0;
  function nextPhrase(scale) { const base = PH[Math.floor(Math.random() * PH.length)].slice(); const sh = Math.random() < .35 ? 1 : 0; phrase = base.map(d => scale[Math.min(scale.length - 1, d + sh)]); phraseI = 0; }

  const THEMES = {
    camp: { bpm: 60, vol: .8, tick(th, i, t, d) {
      if (i % 32 === 0) dudka(N(-12), t, 9, .05, d);
      if (i % 4 === 0) { const sc = MIN, deg = [0, 2, 4, 2, 3, 2, 4, 5][(i / 4) % 8 | 0]; gusli(N(sc[deg]), t, .13, d); }
      if (i % 4 === 2 && Math.random() < .6) gusli(N(MIN[[4, 2, 3, 5][i / 4 % 4 | 0]] - 12), t, .08, d);
      if (i % 16 === 8) { if (!phrase || phraseI >= phrase.length) nextPhrase(MIN); }
      if (i % 16 === 8 || i % 16 === 12) { if (phrase && phraseI < phrase.length) { sopilka(N(phrase[phraseI]) , t, 1.6, .09, d); phraseI += 2; } }
      if (i % 64 === 20) bell(N(14), t, .04, d);
    } },
    travel: { bpm: 84, vol: .85, tick(th, i, t, d) {
      if (i % 32 === 0) dudka(N(-12), t, 10, .045, d);
      if (i % 8 === 0) buben(t, .06, d, true); if (i % 8 === 4 && Math.random() < .7) buben(t, .035, d, false);
      const pat = [0, 2, 4, 2, 0, 3, 4, 3]; if (i % 2 === 0) gusli(N(MIN[pat[i / 2 % 8 | 0]] - (i % 16 < 8 ? 0 : 0)), t, .1, d);
      if (i % 8 === 0) { if (!phrase || phraseI >= phrase.length) nextPhrase(MIN); }
      if (i % 4 === 0 && phrase && phraseI < phrase.length) { if (Math.random() < .85) sopilka(N(phrase[phraseI] + 12 * (i % 64 > 40 ? 0 : 0)), t, .7, .085, d); phraseI++; }
      if (i % 64 === 30) bell(N(12), t, .035, d);
    } },
    battle: { bpm: 112, vol: .8, tick(th, i, t, d) {
      if (i % 16 === 0) dudka(N(-12), t, 6, .05, d);
      if (i % 4 === 0) buben(t, i % 16 === 0 ? .085 : .055, d, true); if (i % 4 === 2) buben(t, .03, d, false);
      if (i % 2 === 0) { const f = [0, 0, 3, 0, 5, 3, 2, 0][i / 2 % 8 | 0]; hudok(N(MIN[f] - 12), t, .45, .07, d); }
      if (i % 8 === 0 && (!phrase || phraseI >= phrase.length)) nextPhrase(MIN);
      if (i % 2 === 1 && phrase && phraseI < phrase.length) { gusli(N(phrase[phraseI] + 12), t, .08, d); phraseI++; }
      if (i % 16 === 8 && Math.random() < .5) sopilka(N(MIN[4]), t, .35, .07, d);
    } },
    boss: { bpm: 76, vol: .85, tick(th, i, t, d) {
      if (i % 32 === 0) dudka(N(-12), t, 11, .06, d), dudka(N(-5), t, 11, .03, d);
      if (i % 8 === 0) buben(t, .09, d, true); if (i % 8 === 5) buben(t, .06, d, true);
      if (i % 16 === 0) hudok(N(MIN[[0, 0, 1, 0][i / 16 % 4 | 0]] - 12), t, 2.6, .075, d);
      if (i % 16 === 8) hudok(N(MIN[[2, 3, 2, 4][i / 16 % 4 | 0]] - 12), t, 2.2, .06, d);
      if (i % 8 === 2 && Math.random() < .5) gusli(N(MIN[[0, 2, 1, 4][(i / 8) % 4 | 0]]), t, .09, d);
      if (i % 32 === 16) bell(N(2), t, .05, d); if (i % 64 === 48) bell(N(-10), t, .05, d);
      if (i % 64 === 40) sopilka(N(MIN[5]), t, 2.2, .07, d);
    } },
    fair: { bpm: 104, vol: .8, tick(th, i, t, d) {   // ярмарковий награш
      if (i % 32 === 0) dudka(N(-12), t, 8, .035, d);
      if (i % 4 === 0) buben(t, i % 8 === 0 ? .06 : .035, d, i % 8 === 0); if (i % 8 === 6) buben(t, .025, d, false);
      if (i % 2 === 0) gusli(N(MAJ[[0, 2, 4, 2, 1, 3, 4, 3][i / 2 % 8 | 0]]), t, .09, d);
      if (i % 16 === 0) nextPhrase(MAJ.slice(3)); if (i % 2 === 0 && phrase && phraseI < phrase.length && i % 64 > 15) { sopilka(N(phrase[phraseI]), t, .32, .065, d); phraseI++; }
    } },
    victory: { bpm: 96, vol: .9, once: 24, tick(th, i, t, d) {
      const mel = [0, 2, 4, 5, 4, 5, 7, 9]; if (i < 8 && i % 1 === 0) { sopilka(N(MAJ[Math.min(mel[i] % 8, MAJ.length - 1)] ), t, .5, .1, d); }
      if (i % 2 === 0 && i < 16) gusli(N(MAJ[[0, 2, 3, 2][i / 2 % 4 | 0]]), t, .11, d);
      if (i % 4 === 0 && i < 20) buben(t, .06, d, true);
      if (i === 0) { bell(N(12), t, .06, d); dudka(N(-12), t, 7, .04, d); }
      if (i === 8) sopilka(N(MAJ[5]), t, 2, .1, d);
    } }
  };

  function startTheme(name) {
    if (!ok() || !THEMES[name]) return;
    if (cur) { const old = cur; old.g.gain.cancelScheduledValues(now()); old.g.gain.setValueAtTime(old.g.gain.value, now()); old.g.gain.linearRampToValueAtTime(.0001, now() + 1.6); setTimeout(() => { try { old.g.disconnect(); } catch (e) { } }, 2200); }
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, now()); g.gain.linearRampToValueAtTime(THEMES[name].vol, now() + 1.8); g.connect(musBus);
    cur = { name, g, th: THEMES[name], started: now() }; curName = name; stepN = 0; nextT = now() + .15; phrase = null; moodSince = performance.now();
  }
  function sched() {
    if (!ok() || !musOn || !cur) return;
    const step = 30 / cur.th.bpm;   // восьма нота
    while (nextT < now() + .7) {
      const t = Math.max(nextT, now());
      try { cur.th.tick(cur.th, stepN, t, cur.g); } catch (e) { }
      stepN++; nextT += step;
      if (cur.th.once && stepN >= cur.th.once && !pendingBack) { pendingBack = true; setTimeout(() => { pendingBack = null; if (curName === 'victory') { wantMood = 'camp'; startTheme('camp'); } }, 400); }
    }
  }
  function startMusic() { if (timer || !ok()) return; if (!cur) startTheme(wantMood in THEMES ? wantMood : 'camp'); else nextT = Math.max(nextT, now() + .1); timer = setInterval(sched, 200); }
  function stopMusic() { if (timer) { clearInterval(timer); timer = null; } if (cur) { try { cur.g.gain.setTargetAtTime(.0001, now(), .2); } catch (e) { } const c = cur; setTimeout(() => { try { c.g.disconnect(); } catch (e) { } }, 900); cur = null; curName = ''; } }

  /* ---------- настрій від гри: плавно змінює тему ---------- */
  function mood(m) {
    if (m === wantMood) return; const t = performance.now();
    const quick = m === 'boss' || m === 'victory' || wantMood === 'victory';
    if (!quick && t - moodSince < 6000) return;   // не смикати музику
    wantMood = m; if (ok() && musOn && timer) startTheme(m);
  }

  /* ---------- звуки: природніші й тихіші за музику ---------- */
  function ping(f, t, vol, dur, m2) { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + dur); const o = osc('sine', f, t, dur); o.connect(g); if (m2) { const o2 = osc('sine', f * m2, t, dur), g2 = ac.createGain(); g2.gain.value = .3; o2.connect(g2); g2.connect(g); } g.connect(sfxBus); }
  function thump(f, t, vol, dur) { const g = ac.createGain(), o = osc('sine', f, t, dur); o.frequency.exponentialRampToValueAtTime(Math.max(30, f * .45), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(sfxBus); }
  function puff(t, dur, vol, type, f0, f1, q) { const n = nz(t, dur, type, f0, f1, sfxBus, q), g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, dur / 3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); n.connect(g); g.connect(sfxBus); }
  const seq = (notes, gap, vol, dur) => notes.forEach((f, i) => ping(f, now() + i * gap, vol, dur, 2.01));
  const S = {
    swing() { puff(now(), .13, .16, 'bandpass', 700, 2200, .8); },
    hit() { const t = now(); thump(150, t, .3, .1); puff(t, .07, .18, 'lowpass', 1800, 350); },
    crit() { const t = now(); thump(180, t, .34, .12); puff(t, .1, .22, 'bandpass', 3000, 900, .8); ping(880, t + .03, .12, .35, 2.76); },
    hurt() { const t = now(); thump(95, t, .34, .2); puff(t, .13, .16, 'lowpass', 900, 200); },
    kill() { const t = now(); thump(120, t, .2, .18); puff(t, .14, .1, 'lowpass', 1100, 250); },
    coin() { const t = now(); ping(1568, t, .1, .35, 2.76); ping(2093, t + .06, .08, .4, 2.76); },
    loot(r) { const base = [523.25, 587.33, 659.25, 783.99, 880][r | 0] || 523.25, k = (r | 0) + 2; const seqn = [1, 1.25, 1.5, 2, 2.5, 3].slice(0, k); seqn.forEach((m, i) => ping(base * m, now() + i * .07, .09, .45, 2.01)); },
    chest() { const t = now(); thump(110, t, .25, .3); puff(t, .3, .1, 'bandpass', 600, 2500, .8); seq([660, 880, 1109, 1320], .07, .08, .5); },
    level() { seq([392, 523, 659, 784], .1, .1, .6); },
    perk() { seq([587, 740, 880], .08, .09, .55); },
    event() { seq([659, 880], .13, .09, .7); },
    select() { const t = now(); ping(440, t, .07, .2); ping(660, t + .07, .07, .25); },
    warn() { const t = now(); thump(110, t, .2, .5); ping(196, t, .09, .8); ping(185, t + .02, .06, .8); },
    boss() { const t = now(); thump(70, t, .3, 1.2); thump(55, t + .05, .25, 1.3); puff(t, 1, .1, 'lowpass', 400, 80); },
    victory() { seq([523, 659, 784, 1047], .13, .1, .7); },
    defeat() { seq([392, 349, 311, 262], .22, .09, .8); },
    equip() { const t = now(); puff(t, .09, .12, 'highpass', 2500, 1000); thump(250, t, .1, .08); },
    anvil() { const t = now(); ping(1200, t, .1, .6, 2.76); ping(1800, t, .05, .5, 2.76); puff(t, .05, .12, 'highpass', 4000, 2000); },
    click() { ping(620, now(), .06, .08); },
    revive() { seq([262, 392, 523, 784], .1, .09, .7); },
    block() { const t = now(); ping(1100, t, .1, .22, 2.4); puff(t, .06, .14, 'highpass', 3000, 1500); },
    dodge() { puff(now(), .16, .1, 'bandpass', 500, 2400, .7); },
    step() { const t = now(); puff(t, .05, .05 + Math.random() * .02, 'lowpass', 500 + Math.random() * 200, 250); }
  };
  const GAP = { swing: 70, hit: 45, crit: 45, hurt: 60, kill: 50, coin: 90, click: 30, equip: 50, loot: 70, step: 250, block: 80, dodge: 80 };
  function play(name, arg) {
    if (!sfxOn || !ok() || !S[name]) return;
    const t0 = performance.now(), g = GAP[name] || 0;
    if (g && last[name] && t0 - last[name] < g) return; last[name] = t0;
    try { S[name](arg); } catch (e) { }
  }

  function unlock() {
    if (!init()) return;
    const go = () => { if (musOn) startMusic(); };
    if (ac.state !== 'running') ac.resume().then(go).catch(() => { }); else go();
  }
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) { if (timer) { clearInterval(timer); timer = null; } ac.suspend(); } else { ac.resume().then(() => { if (musOn) startMusic(); }); } });
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => window.addEventListener(ev, () => { if (!started || (ac && ac.state !== 'running')) { started = true; unlock(); } }, { passive: true }));
  return {
    play, unlock, mood,
    vol(v) { volume = v; if (master) master.gain.value = v; },
    set(sfxEnabled, musicEnabled) { sfxOn = sfxEnabled; musOn = musicEnabled; if (ac) { if (musOn) startMusic(); else stopMusic(); } },
    get state() { return ac ? ac.state : 'none'; }
  };
})();

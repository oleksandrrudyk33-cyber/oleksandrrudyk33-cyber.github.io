'use strict';
/* ===== Піксельний рушій: усе малюється кодом ===== */
const SPR = (() => {
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const ctxOf = c => { const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return g; };
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const cl = v => Math.max(0, Math.min(255, v));
    const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }
  function outline(src, col) {
    const w = src.width + 2, h = src.height + 2;
    const out = mk(w, h), g = ctxOf(out);
    const t = mk(w, h), tg = ctxOf(t);
    [[0, 1], [2, 1], [1, 0], [1, 2]].forEach(o => tg.drawImage(src, o[0], o[1]));
    tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col || '#17121c'; tg.fillRect(0, 0, w, h);
    g.drawImage(t, 0, 0); g.drawImage(src, 1, 1);
    return out;
  }
  const flashCache = new WeakMap();
  function flashOf(c) {
    let f = flashCache.get(c); if (f) return f;
    f = mk(c.width, c.height); const g = ctxOf(f); g.drawImage(c, 0, 0);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, 0, c.width, c.height);
    flashCache.set(c, f); return f;
  }
  const cache = new Map();
  function cached(key, fn) { let v = cache.get(key); if (!v) { v = fn(); cache.set(key, v); } return v; }

  /* ---- палітри ---- */
  const METAL = [null, '#868b93', '#a7aeb7', '#c7cfd8', '#e1e7ee', '#f3e2a0'];
  const METALD = [null, '#5d6168', '#7b828b', '#98a1ac', '#b4bec9', '#d1b45e'];
  const WOOD = '#8a5a2b', WOODD = '#5e3a1a', GOLD = '#e0b93b', GOLDD = '#a8841f';
  const BODYP = {
    shirt: { main: '#d9cdb0', dark: '#b3a583', trim: '#8b6b4a', pants: '#a99d80' },
    rags: { main: '#4a4350', dark: '#322d38', trim: '#6a6070', pants: '#3a3440' },
    leather: { main: '#8a5a34', dark: '#5e3a20', trim: '#c9a06a', pants: '#6b5a44' },
    chain: { main: '#8e97a1', dark: '#5d666f', trim: '#c4ccd4', pants: '#4f4a46' },
    lamellar: { main: '#a9b3bf', dark: '#6c7885', trim: '#d6b24a', pants: '#4a4a55' },
    royal: { main: '#2a4d9b', dark: '#1c326b', trim: '#e8c34a', pants: '#1c326b', cloak: '#a8282f' }
  };
  const BOOTP = {
    lapti: { main: '#c9b58a', dark: '#8f7a4e', h: 3 }, shoes: { main: '#6b4a30', dark: '#3f2a1a', h: 3 },
    boots: { main: '#5a3a24', dark: '#33200f', h: 5 }, iron: { main: '#8a929c', dark: '#575e66', h: 5 },
    royal: { main: '#a8282f', dark: '#701a1f', h: 6, gold: 1 }
  };

  /* ---- допоміжні фігури ---- */
  function disc(R, cx, cy, r, col) {
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .6) R(cx + x, cy + y, 1, 1, col);
  }
  function grid(R, rows, pal, ox, oy) {
    rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = row[x]; if (c !== '.' && pal[c]) R(ox + x, oy + y, 1, 1, pal[c]); } });
  }

  /* ---- зброя ---- */
  const WEAP = {
    club: { p: [[-2, 9, 0, 1, 'w'], [5, 11, -1, 2, 'wd'], [6, 10, 0, 1, 'w']], a: 8 },
    axe: { p: [[-2, 11, 0, 1, 'w'], [6, 11, 1, 4, 'm'], [8, 10, 4, 5, 'm'], [6, 11, 0, 1, 'md']], a: 9 },
    spear: { p: [[-5, 14, 0, 1, 'w'], [14, 17, -1, 2, 'm'], [17, 20, 0, 1, 'm']], a: 14 },
    mace: { p: [[-2, 9, 0, 1, 'w'], [8, 12, -1, 2, 'm'], [7, 13, 0, 1, 'md'], [10, 11, -2, 3, 'md']], a: 10 },
    sword: { p: [[-3, 0, 0, 1, 'wd'], [0, 1, -2, 3, 'md'], [1, 13, -.5, 1.5, 'm'], [13, 15, 0, 1, 'm']], a: .5 },
    saber: { p: [[-3, 0, 0, 1, 'wd'], [0, 1, -2, 3, 'md'], [1, 8, -.5, 1.5, 'm'], [8, 13, 0, 2, 'm'], [13, 14, .5, 1.5, 'm']], a: .5 },
    royal: { p: [[-3, 0, 0, 1, 'wd'], [0, 1, -3, 4, 'g'], [1, 15, -.5, 1.5, 'm'], [1, 14, 0, 1, 'md'], [15, 17, 0, 1, 'm']], a: .5 }
  };
  function weaponPart(R, type, tier, ang, hx, hy, acc) {
    const W = WEAP[type]; if (!W) return;
    const cols = { w: WOOD, wd: WOODD, m: METAL[tier] || METAL[1], md: METALD[tier] || METALD[1], g: GOLD };
    const a = ang * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
    const put = (d, w, col) => R(Math.round(hx + s * d + c * w), Math.round(hy - c * d + s * w), 1, 1, col);
    W.p.forEach(p => { for (let d = p[0]; d < p[1]; d += .5) for (let w = p[2]; w < p[3]; w += .5) put(d, w, cols[p[4]]); });
    if (acc) put(W.a, 0, acc);
  }

  /* ---- щити ---- */
  function shieldPart(R, st, tier, cx, cy, acc) {
    if (st === 'wicker') {
      disc(R, cx, cy, 5, '#a9834d'); disc(R, cx, cy, 4, '#c19a5d');
      for (let i = -4; i <= 4; i += 2) { R(cx + i, cy - 4, 1, 9, '#8a6a3a'); }
      for (let i = -3; i <= 3; i += 2) { R(cx - 4, cy + i, 9, 1, '#8a6a3a'); }
      disc(R, cx, cy, 1, '#6b4a22');
    } else if (st === 'round') {
      disc(R, cx, cy, 5, '#8a9099'); disc(R, cx, cy, 4, '#8a5a35'); R(cx, cy - 4, 1, 9, '#6b4526'); disc(R, cx, cy, 1, '#c7cfd8');
    } else if (st === 'rimmed') {
      disc(R, cx, cy, 5, '#b8bfc8'); disc(R, cx, cy, 4, '#a02c2c'); R(cx - 4, cy, 9, 1, '#f0e6c8'); disc(R, cx, cy, 2, '#d6dde4'); R(cx, cy, 1, 1, '#868b93');
    } else {
      const royal = st === 'royal';
      const rows = [8, 8, 8, 8, 7, 7, 6, 5, 4, 3, 1];
      rows.forEach((w, i) => {
        const x0 = cx - Math.floor(w / 2), y = cy - 6 + i;
        R(x0, y, w, 1, royal ? GOLD : '#b9c1ca');
        if (w > 2) R(x0 + 1, y, w - 2, 1, royal ? '#2a4d9b' : '#8e97a1');
      });
      if (royal) { R(cx, cy - 4, 1, 6, GOLD); R(cx - 2, cy - 4, 1, 3, GOLD); R(cx + 2, cy - 4, 1, 3, GOLD); R(cx - 2, cy - 2, 5, 1, GOLD); }
      else { R(cx, cy - 4, 1, 7, '#2a4d9b'); R(cx - 2, cy - 2, 5, 1, '#2a4d9b'); }
    }
    if (acc) R(cx, cy, 1, 1, acc);
  }

  /* ---- шоломи ---- */
  function helmPart(R, st, hx, hy, acc) {
    // hx,hy — верхній лівий кут голови 6x6 (x -3..2, y -24..-19)
    if (st === 'cap') {
      R(hx, hy - 1, 6, 3, '#8a6a4a'); R(hx - 1, hy + 1, 1, 3, '#8a6a4a'); R(hx, hy + 2, 6, 1, '#5e452e'); R(hx + 2, hy - 2, 2, 1, '#8a6a4a');
    } else if (st === 'fur') {
      R(hx - 1, hy - 2, 8, 4, '#5a4632'); R(hx, hy - 3, 6, 1, '#6b5540'); R(hx - 1, hy + 2, 8, 1, '#3a2c1e'); R(hx + 1, hy - 3, 1, 1, '#3a2c1e');
    } else {
      const royal = st === 'royal';
      const main = royal ? GOLD : '#9aa3ad', dark = royal ? GOLDD : '#6b747e', hi = royal ? '#fff0a0' : '#cfd6dd';
      R(hx, hy - 1, 6, 2, main); R(hx + 1, hy - 2, 4, 1, main); R(hx + 2, hy - 3, 2, 1, hi);
      R(hx - 1, hy + 1, 7, 1, dark); R(hx, hy, 1, 1, hi);
      if (st === 'nasal') R(hx + 5, hy + 1, 1, 4, main);
      if (st === 'aventail') { R(hx - 2, hy + 1, 2, 8, '#8e97a1'); for (let i = 0; i < 4; i++) R(hx - 2, hy + 2 + i * 2, 1, 1, '#c4ccd4'); R(hx + 5, hy + 1, 1, 3, main); }
      if (royal) { R(hx + 2, hy - 5, 2, 2, '#a8282f'); R(hx + 5, hy + 1, 1, 3, main); }
    }
    if (acc) R(hx + 2, hy + 1, 1, 1, acc);
  }

  /* ---- броня ---- */
  function bodyPart(R, st, x, y, main, acc) {
    const B = BODYP[st] || BODYP.shirt;
    const m = main || B.main, d = main ? shade(main, -35) : B.dark;
    R(x, y, 8, 9, m); R(x, y, 1, 9, d); R(x, y + 8, 8, 1, d);
    if (st === 'shirt') { R(x, y + 6, 8, 1, '#7a5a36'); R(x + 3, y, 2, 1, d); }
    if (st === 'rags') { R(x + 1, y + 5, 2, 1, d); R(x + 5, y + 7, 2, 2, d); R(x, y + 6, 8, 1, '#2a2430'); }
    if (st === 'leather') { R(x, y + 6, 8, 1, '#3f2a1a'); R(x + 6, y, 1, 6, d); R(x + 3, y + 6, 2, 1, B.trim); R(x - 1, y, 2, 2, B.trim); }
    if (st === 'chain') { for (let j = 0; j < 9; j++) for (let i = 0; i < 8; i++) if ((i + j) % 2) R(x + i, y + j, 1, 1, B.trim); R(x, y + 6, 8, 1, '#4a3a2a'); R(x - 1, y, 2, 2, d); }
    if (st === 'lamellar') { for (let j = 0; j < 9; j += 2) R(x, y + j, 8, 1, d); R(x, y, 8, 1, B.trim); R(x, y + 8, 8, 1, B.trim); R(x - 1, y, 2, 3, d); }
    if (st === 'royal') { R(x, y, 8, 1, B.trim); R(x, y + 8, 8, 1, B.trim); R(x + 4, y, 1, 9, B.trim); R(x + 2, y + 4, 4, 1, B.trim); R(x - 1, y, 2, 2, B.trim); }
    if (acc) R(x + 2, y + 2, 1, 1, acc);
  }

  /* ---- людина (герой і людиноподібні вороги) ---- */
  const LEG = [[2, 0], [0, 1], [-2, 0], [0, 1]]; // зсув ніг, підстрибування
  function humanoid(look, pose) {
    const key = 'h' + JSON.stringify(look) + JSON.stringify(pose);
    return cached(key, () => {
      const W = 56, H = 58, ax = 28, ay = 52;
      const c = mk(W, H), g = ctxOf(c);
      const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(ax + x, ay + y, w, h); };
      const walk = pose.walk | 0, atkT = pose.atk;
      let bob = 0, lo = 0;
      if (pose.moving) { lo = LEG[walk][0]; bob = -LEG[walk][1]; }
      else if (pose.idle) bob = pose.idle & 1 ? -1 : 0;
      let lean = 0;
      // ключові кадри атаки: [t, кут руки, кут зброї, нахил]
      let armA = 125, wpA = 35;
      if (atkT != null) {
        const K = [[0, 125, 35, 0], [.3, 40, -45, -1], [.55, 100, 108, 2], [.8, 115, 70, 1], [1, 125, 35, 0]];
        for (let i = 0; i < K.length - 1; i++) if (atkT >= K[i][0] && atkT <= K[i + 1][0]) {
          const u = (atkT - K[i][0]) / (K[i + 1][0] - K[i][0]);
          armA = K[i][1] + (K[i + 1][1] - K[i][1]) * u; wpA = K[i][2] + (K[i + 1][2] - K[i][2]) * u; lean = Math.round(K[i][3] + (K[i + 1][3] - K[i][3]) * u);
          break;
        }
        armA = Math.round(armA / 8) * 8; wpA = Math.round(wpA / 8) * 8;
      }
      const sk = look.skin || '#e3b48e', skd = shade(sk, -28), hair = look.hair || '#6b4423';
      const B = BODYP[look.body || 'shirt'] || BODYP.shirt;
      const acc = look.acc || {};
      // плащ (за спиною)
      if (B.cloak) { R(-6 + lean, -17 + bob, 3, 16, B.cloak); R(-7 + lean, -9 + bob, 2, 9, shade(B.cloak, -30)); }
      // ноги
      const bp = BOOTP[look.boots || 'lapti'] || BOOTP.lapti, pants = look.pants || B.pants;
      const leg = (x, back) => {
        R(x, -9, 3, 9 - bp.h + 1, back ? shade(pants, -25) : pants);
        R(x, -bp.h, 3, bp.h, back ? shade(bp.main, -25) : bp.main);
        R(x, -1, 4, 1, bp.dark);
        if (bp.h === 3 && look.boots !== 'shoes') { R(x, -2, 3, 1, bp.dark); }
        if (bp.gold) R(x, -bp.h, 3, 1, GOLD);
      };
      leg(-2 - lo, true);
      // заднє плече (рука без зброї)
      R(-5 + lean, -16 + bob, 2, 6, shade(look.bodyMain || B.main, -30)); R(-5 + lean, -11 + bob, 2, 2, shade(sk, -15));
      // тулуб
      bodyPart(R, look.body || 'shirt', -4 + lean, -17 + bob, look.bodyMain, acc.body);
      // оберіг
      if (look.amulet) { const col = ['', '#c9b58a', '#f0e6c8', '#b87333', '#c7cfd8', GOLD][look.amulet]; R(0 + lean, -16 + bob, 1, 2, col); R(0 + lean, -14 + bob, 2, 1, acc.amulet || col); }
      leg(-1 + lo, false);
      // голова
      const hx = -3 + lean, hy = -24 + bob;
      R(hx - 1, hy + 1, 2, 5, hair); R(hx, hy, 6, 6, sk); R(hx, hy + 5, 6, 1, skd);
      R(hx + 3, hy + 2, 1, 1, '#1a1410'); R(hx + 6, hy + 3, 1, 1, skd);
      if (look.helm) helmPart(R, look.helm, hx, hy, acc.helm);
      else { R(hx, hy - 1, 6, 2, hair); R(hx - 1, hy, 2, 3, hair); R(hx + 4, hy, 1, 1, hair); }
      if (look.beard) R(hx + 2, hy + 4, 4, 3, hair);
      // щит
      if (look.shield) shieldPart(R, look.shield, look.sTier || 1, -1 + lean, -12 + bob, acc.shield);
      // передня рука + зброя
      const sx = 2 + lean, sy = -16 + bob;
      const ar = armA * Math.PI / 180, L = 6;
      const hxp = Math.round(sx + Math.sin(ar) * L), hyp = Math.round(sy - Math.cos(ar) * L);
      const sleeve = shade(look.bodyMain || B.main, -10);
      for (let t = 0; t <= 1; t += .2) R(Math.round(sx + (hxp - sx) * t), Math.round(sy + (hyp - sy) * t), 2, 2, sleeve);
      R(hxp, hyp, 2, 2, sk);
      if (look.wType) weaponPart(R, look.wType, look.wTier || 1, wpA, hxp + 1, hyp + 1, acc.weapon);
      else if (look.claws) { R(hxp + 1, hyp, 1, 3, '#d9e2dc'); R(hxp + 3, hyp, 1, 3, '#d9e2dc'); }
      return { c: outline(c), ax: ax + 1, ay: ay + 1 };
    });
  }

  /* ---- звірі ---- */
  const PAL = {
    dog: { fur: '#b8824c', dark: '#6e4626', belly: '#f0dcb8', eye: '#3a2414' },
    wolf: { fur: '#7b7f86', dark: '#4d5158', belly: '#b9bdc2', eye: '#f2c14e' },
    darkwolf: { fur: '#4a4d55', dark: '#2a2c33', belly: '#7b7f86', eye: '#ff5a3a' },
    werewolf: { fur: '#6a3a30', dark: '#3a1d18', belly: '#a06050', eye: '#ffdd44' },
    boar: { fur: '#6b4a35', dark: '#42291b', belly: '#8f6a50', snout: '#c98b8b', eye: '#ffffff' },
    bear: { fur: '#6b4a34', dark: '#3a271a', belly: '#8a6a50', snout: '#9a7a5c', eye: '#f5d76e' },
    werebear: { fur: '#3d3844', dark: '#1e1a24', belly: '#5a5462', snout: '#6a6070', eye: '#ff4a4a' },
    bog: { fur: '#4f7a4a', dark: '#2f4f32', belly: '#7aa65f', eye: '#ffe14a' }
  };
  function drawWolf(R, p, f) {
    const lg = LEG[f.leg][0], L = f.lunge | 0;
    R(-14, -13, 4, 2, p.fur); R(-16, -15, 3, 3, p.dark);
    R(-9 + lg, -5, 2, 5, p.dark); R(-6 - lg, -5, 2, 5, p.fur);
    R(-9, -11, 14, 6, p.fur); R(-9, -11, 14, 1, p.dark); R(-8, -7, 12, 2, p.belly);
    R(2 + lg, -5, 2, 5, p.fur); R(4 - lg, -5, 2, 5, p.dark);
    R(4 + L, -14, 6, 7, p.fur); R(10 + L, -11, 3, 3, p.fur); R(12 + L, -11, 1, 1, '#111');
    R(5 + L, -17, 2, 3, p.dark); R(8 + L, -17, 2, 3, p.dark); R(8 + L, -12, 1, 1, p.eye);
    if (L) R(10 + L, -8, 3, 1, '#fff');
  }
  function drawBoar(R, p, f) {
    const lg = LEG[f.leg][0], L = f.lunge | 0;
    R(-9 + lg, -5, 3, 5, p.dark); R(-5 - lg, -5, 3, 5, p.fur);
    R(-11, -14, 19, 9, p.fur); R(-1, -17, 8, 3, p.dark); R(-10, -7, 17, 2, p.belly); R(-13, -12, 2, 2, p.dark);
    R(2 + lg, -5, 3, 5, p.fur); R(6 - lg, -5, 3, 5, p.dark);
    R(8 + L, -14, 7, 8, p.fur); R(14 + L, -11, 4, 4, p.snout); R(17 + L, -10, 1, 1, '#2a1a1a');
    R(14 + L, -7, 2, 2, '#f3ecd6'); R(9 + L, -17, 3, 3, p.dark); R(11 + L, -12, 1, 1, '#fff'); R(12 + L, -12, 1, 1, '#000');
  }
  function drawBear(R, p, f) {
    const lg = LEG[f.leg][0], L = f.lunge | 0;
    R(-11 + lg, -9, 5, 9, p.dark); R(-5 - lg, -9, 5, 9, p.fur);
    R(-12, -24, 24, 15, p.fur); R(2, -28, 10, 5, p.fur); R(-12, -24, 24, 2, p.dark); R(-10, -12, 20, 3, p.belly);
    R(3 + lg, -9, 5, 9, p.fur); R(8 - lg, -9, 5, 9, p.dark);
    for (const x of [-11 + lg, -5 - lg, 3 + lg, 8 - lg]) R(x, -1, 1, 1, '#eee'), R(x + 2, -1, 1, 1, '#eee');
    R(10 + L, -27, 10, 9, p.fur); R(18 + L, -23, 5, 5, p.snout); R(22 + L, -23, 2, 2, '#111');
    R(11 + L, -30, 3, 3, p.dark); R(15 + L, -30, 3, 3, p.dark); R(15 + L, -25, 1, 1, p.eye);
    if (L) { R(18 + L, -19, 4, 1, '#fff'); }
  }
  function drawBog(R, p, f) {
    const b = [0, -1, 0, 1][f.leg], L = f.lunge | 0;
    disc(R, 0, -10, 9, p.fur); disc(R, -2, -8, 6, p.belly);
    disc(R, 3 + L, -21 + b, 6, p.fur);
    R(1 + L, -22 + b, 2, 2, p.eye); R(5 + L, -22 + b, 2, 2, p.eye); R(2 + L, -22 + b, 1, 1, '#000'); R(6 + L, -22 + b, 1, 1, '#000');
    R(2 + L, -18 + b, 5, 1, p.dark);
    R(-13 + L, -15, 6, 2, p.fur); R(-15 + L, -14, 2, 5, p.dark); R(8 + L, -14 + b, 7, 2, p.fur); R(14 + L, -15 + b, 2, 5, p.dark);
    R(-6, -3, 2, 4, p.dark); R(4, -3, 2, 3 + (b & 1), p.dark);
    R(3, -29 + b, 1, 4, '#6b8e23'); R(5, -30 + b, 1, 5, '#6b8e23'); R(1, -28 + b, 1, 3, '#6b8e23');
    R(-4, -14, 2, 2, p.dark); R(2, -9, 3, 2, p.dark);
  }
  function drawDragon(R, p, f) {
    const b = [0, -1, 0, 1][f.leg], L = f.lunge | 0;
    // хвіст
    for (let i = 0; i < 18; i++) R(-22 - i, -10 - Math.floor(i / 3), 4, 4 - Math.floor(i / 6), '#2f6b3a');
    // крило
    for (let i = 0; i < 14; i++) R(-6 + i, -28 - i + b, 2, 14 + Math.floor(i / 2), i % 3 ? '#1f4a2a' : '#2f6b3a');
    // ноги
    R(-12, -8, 6, 8, '#1f4a2a'); R(6, -8, 6, 8, '#1f4a2a'); R(-13, -1, 8, 1, '#ddd'); R(5, -1, 8, 1, '#ddd');
    // тулуб
    R(-18, -22, 36, 15, '#3a8a4a'); R(-18, -22, 36, 2, '#2f6b3a'); R(-16, -11, 32, 4, '#cbd88a');
    for (let i = 0; i < 6; i++) R(-14 + i * 6, -24, 3, 2, '#2f6b3a');
    // три голови
    const heads = [[14, -34, 8], [20, -43, 14], [25, -33, 6]];
    heads.forEach((h, i) => {
      for (let k = 0; k < h[2]; k++) R(14 + (h[0] - 14) * k / h[2] | 0, -22 + (h[1] + 22) * k / h[2] | 0, 4, 4, '#3a8a4a');
      const hx = h[0] + L, hy = h[1] + b;
      R(hx - 1, hy - 3, 9, 6, '#3a8a4a'); R(hx + 7, hy - 1, 4, 3, '#3a8a4a'); R(hx + 3, hy - 2, 2, 2, '#ff4a2a'); R(hx, hy - 5, 2, 2, '#cbd88a'); R(hx + 4, hy - 5, 2, 2, '#cbd88a');
      if (L) { R(hx + 11, hy - 1, 4, 2, '#ffb02a'); R(hx + 15, hy - 1, 3, 1, '#ff5a2a'); }
    });
  }
  const BEAST = { wolf: [drawWolf, 'wolf', 24, 18, 20], boar: [drawBoar, 'boar', 26, 20, 22], bear: [drawBear, 'bear', 28, 32, 32], bog: [drawBog, 'bog', 24, 32, 28], dragon: [drawDragon, 'wolf', 52, 54, 72] };
  function beast(kind, palName, pose) {
    const key = 'b' + kind + palName + pose.leg + '_' + (pose.lunge | 0);
    return cached(key, () => {
      const d = BEAST[kind];
      const ax = d[2], H = d[3] + 4, W = ax + d[4] + 4, ay = H - 2;
      const c = mk(W, H), g = ctxOf(c);
      const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(ax + x, ay + y, w, h); };
      d[0](R, PAL[palName] || PAL[kind] || PAL.wolf, pose);
      return { c: outline(c), ax: ax + 1, ay: ay + 1 };
    });
  }

  /* ---- предмети світу ---- */
  function chestSprite(tier, open) {
    return cached('chest' + tier + open, () => {
      const c = mk(24, 24), g = ctxOf(c), ax = 12, ay = 22;
      const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(ax + x, ay + y, w, h); };
      const body = ['#7a4a22', '#6d5a46', '#a8841f'][tier], lid = ['#8d5a2b', '#85715c', '#e0b93b'][tier], band = ['#3f2a1a', '#a7aeb7', '#fff0a0'][tier];
      R(-7, -9, 14, 9, body); R(-7, -2, 14, 2, shade(body, -25)); R(-7, -9, 14, 1, shade(body, 20));
      if (open) { R(-7, -17, 14, 4, lid); R(-7, -17, 14, 1, shade(lid, 25)); R(-6, -11, 12, 3, '#fff2a0'); R(-3, -13, 6, 2, '#fff8d0'); }
      else { R(-7, -13, 14, 5, lid); R(-6, -14, 12, 1, lid); R(-7, -13, 14, 1, shade(lid, 25)); R(-7, -9, 14, 1, shade(lid, -25)); }
      R(-7, -9, 2, 9, band); R(5, -9, 2, 9, band); R(-1, -9, 2, 3, GOLD); R(-1, -8, 2, 1, GOLDD);
      return { c: outline(c), ax: ax + 1, ay: ay + 1 };
    });
  }
  function propSprite(kind) {
    return cached('prop' + kind, () => {
      const c = mk(40, 44), g = ctxOf(c), ax = 20, ay = 42;
      const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(ax + x, ay + y, w, h); };
      if (kind === 'idol') {
        R(-4, -26, 8, 26, '#7a5a35'); R(-5, -30, 10, 8, '#8a6a3f'); R(-3, -27, 2, 2, '#e8d9a0'); R(1, -27, 2, 2, '#e8d9a0'); R(-2, -23, 4, 1, '#3f2a1a');
        R(-4, -18, 8, 1, '#b8321f'); R(-4, -12, 8, 1, '#b8321f'); R(-6, -3, 12, 3, '#6d6d6d'); R(-9, -1, 4, 2, '#e8a03a'); R(5, -1, 4, 2, '#e8a03a');
      } else if (kind === 'cart') {
        R(-14, -14, 28, 9, '#8a5a2b'); R(-14, -14, 28, 1, '#a8733a'); R(-12, -22, 24, 8, '#d8c79a'); R(-12, -24, 24, 2, '#b8321f');
        disc(R, -8, -4, 4, '#4a3320'); disc(R, 8, -4, 4, '#4a3320'); disc(R, -8, -4, 1, '#c9a06a'); disc(R, 8, -4, 1, '#c9a06a');
        R(14, -10, 8, 2, '#5e3a1a');
      } else if (kind === 'well') {
        R(-9, -9, 18, 9, '#8d8a85'); for (let i = 0; i < 4; i++) R(-9 + i * 5, -9 + (i % 2), 4, 3, '#a9a59e'); R(-7, -11, 14, 3, '#3a7ab8');
        R(-9, -22, 2, 13, '#5e3a1a'); R(7, -22, 2, 13, '#5e3a1a'); R(-11, -25, 22, 4, '#7a5a35'); R(-1, -21, 1, 6, '#888'); R(-2, -15, 3, 3, '#6b4526');
      } else if (kind === 'sign') {
        R(-1, -30, 3, 30, '#6b4526'); R(2, -28, 12, 5, '#a8733a'); R(14, -27, 2, 3, '#a8733a'); R(-13, -20, 12, 5, '#a8733a'); R(-15, -19, 2, 3, '#a8733a');
        R(4, -26, 8, 1, '#3f2a1a'); R(-11, -18, 8, 1, '#3f2a1a');
      }
      return { c: outline(c), ax: ax + 1, ay: ay + 1 };
    });
  }

  /* ---- іконки ---- */
  const HEART = ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'];
  const BOLT = ['..yy.', '.yy..', 'yyyyy', '..yy.', '.yy..', 'y....'];
  const DROP = ['..b..', '..b..', '.bbb.', 'bbbbb', 'bbbbb', '.bbb.'];
  const STAR = ['...y...', '..yyy..', 'yyyyyyy', '.yyyyy.', '.yy.yy.', 'yy...yy'];
  const CUP = ['yyyyyyy', 'ybbbbby', 'ybbbbby', '.ybbby.', '..yyy..', '.yyyyy.'];
  function iconCanvas(kind, scale) {
    return cached('icon' + kind, () => {
      const c = mk(16, 16), g = ctxOf(c);
      const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
      if (kind === 'heart') grid(R, HEART, { r: '#e24a4a' }, 4, 5);
      else if (kind === 'bolt') grid(R, BOLT, { y: '#ffd84a' }, 5, 5);
      else if (kind === 'drop') grid(R, DROP, { b: '#4ab8e2' }, 5, 5);
      else if (kind === 'star') grid(R, STAR, { y: '#ffd84a' }, 4, 5);
      else if (kind === 'cup') grid(R, CUP, { y: '#e0b93b', b: '#e8a03a' }, 4, 5);
      else if (kind === 'coin') { disc(R, 8, 8, 5, '#e0b93b'); disc(R, 8, 8, 3, '#f6d96a'); R(8, 6, 1, 5, '#a8841f'); }
      else if (kind === 'clover') { disc(R, 6, 6, 2, '#4cc24a'); disc(R, 10, 6, 2, '#4cc24a'); disc(R, 6, 10, 2, '#4cc24a'); disc(R, 10, 10, 2, '#4cc24a'); R(8, 8, 1, 6, '#2f8a34'); }
      else if (kind === 'sword') weaponPart(R, 'sword', 4, 45, 4, 12, null);
      else if (kind === 'shield') shieldPart(R, 'kite', 4, 8, 8, null);
      else if (kind === 'boot') { R(5, 3, 4, 7, '#7a4a28'); R(5, 10, 8, 3, '#7a4a28'); R(5, 12, 8, 1, '#3f2a1a'); R(5, 3, 4, 1, '#c9a06a'); }
      return outline(c, '#1a1410');
    });
  }
  function itemIcon(it, BASEmap) {
    const b = BASEmap[it.base], r = it.rar;
    return cached('it' + it.base + '_' + r, () => {
      const out = mk(32, 32), og = ctxOf(out);
      const acc = r >= 2 ? RAR_COL[r] : null;
      if (b.slot === 'weapon') {
        const R = (x, y, w, h, col) => { og.fillStyle = col; og.fillRect(x, y, w, h); };
        weaponPart(R, b.look.type, b.tier, 45, 6, 25, acc);
      } else {
        const c = mk(16, 16), g = ctxOf(c);
        const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
        if (b.slot === 'shield') shieldPart(R, b.look.style, b.tier, 8, 8, acc);
        else if (b.slot === 'helm') helmPart(R, b.look.style, 5, 8, acc);
        else if (b.slot === 'body') { bodyPart(R, b.look.style, 4, 3, null, acc); R(4, 12, 3, 3, BODYP[b.look.style].pants); R(8, 12, 3, 3, BODYP[b.look.style].pants); }
        else if (b.slot === 'boots') { const bp = BOOTP[b.look.style]; const sh = bp.h + 3; R(4, 13 - sh, 5, sh, bp.main); R(4, 10, 9, 3, bp.main); R(4, 12, 9, 1, bp.dark); R(4, 13 - sh, 5, 1, bp.dark); if (bp.gold) R(4, 13 - sh, 5, 1, GOLD); if (acc) R(5, 11, 1, 1, acc); }
        else { const col = ['', '#c9b58a', '#f0e6c8', '#b87333', '#c7cfd8', GOLD][b.tier]; for (let i = 0; i < 6; i++) { R(2 + i, 2 + i, 1, 1, '#6b4526'); R(13 - i, 2 + i, 1, 1, '#6b4526'); } disc(R, 8, 10, 3, col); disc(R, 8, 10, 1, acc || shade(col, -50)); }
        og.drawImage(c, 0, 0, 32, 32);
      }
      return outline(out, '#1a1410');
    });
  }
  function dropIcon(it, BASEmap) {
    const b = BASEmap[it.base];
    return cached('dr' + it.base + '_' + it.rar, () => {
      const c = mk(18, 18), g = ctxOf(c);
      if (b.slot === 'weapon') { const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }; weaponPart(R, b.look.type, b.tier, 45, 3, 15, it.rar >= 2 ? RAR_COL[it.rar] : null); return outline(c, '#1a1410'); }
      g.drawImage(itemIcon(it, BASEmap), 1, 1, 17, 17);
      return c;
    });
  }
  const RAR_COL = ['#b9b9b9', '#5fd35f', '#4aa3ff', '#b25cff', '#ffa526'];

  /* ===== Фони ===== */
  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  function layer(g, cam, par, tw, seed, fn) {
    const off = cam * par, i0 = Math.floor(off / tw) - 1;
    for (let i = i0; i * tw - off < 340; i++) fn(g, i * tw - off + hash(i, seed) * tw * .6, hash(i, seed + 1), hash(i, seed + 2), i);
  }
  const rect = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  function pine(g, x, by, h, c1, c2) {
    rect(g, x - 1, by - 4, 3, 4, '#4a3322');
    for (let t = 0; t < 3; t++) { const w = 12 - t * 3, y0 = by - 4 - Math.round(h * (t + 1) / 3.2); for (let i = 0; i < h / 3; i++) { const ww = Math.round(w * (i + 1) / (h / 3)); rect(g, x - ww / 2, y0 + i * 2, ww, 2, i % 2 ? c1 : c2); } }
  }
  function birch(g, x, by, h, leaf) {
    rect(g, x, by - h, 2, h, '#e8e4d8'); for (let i = 2; i < h; i += 5) rect(g, x, by - i, 1, 1, '#222');
    const r = 7; for (let j = -r; j <= r; j += 2) for (let i = -r; i <= r; i += 2) if (i * i + j * j < r * r && hash(i + j * 7, x) > .2) rect(g, x + i - 2, by - h - 4 + j, 4, 3, hash(i, j) > .5 ? leaf : shade(leaf, -22));
  }
  function oak(g, x, by, h, leaf) {
    rect(g, x - 1, by - h, 4, h, '#5a3e24'); const r = 9; for (let j = -r; j <= r; j += 2) for (let i = -r; i <= r; i += 2) if (i * i + j * j < r * r) rect(g, x + i - 1, by - h - 5 + j, 4, 3, hash(i + 3, j) > .45 ? leaf : shade(leaf, -22));
  }
  function dead(g, x, by, h) {
    rect(g, x, by - h, 3, h, '#2a2218'); rect(g, x - 5, by - h * .7, 5, 2, '#2a2218'); rect(g, x + 3, by - h * .55, 6, 2, '#2a2218'); rect(g, x - 7, by - h * .7 - 4, 2, 5, '#2a2218'); rect(g, x + 8, by - h * .55 - 4, 2, 5, '#2a2218');
  }
  function hut(g, x, by) {
    rect(g, x, by - 14, 24, 14, '#8a6a45'); for (let i = 0; i < 14; i += 3) rect(g, x, by - 14 + i, 24, 1, '#6b4e30');
    for (let i = 0; i < 9; i++) rect(g, x - 3 + i, by - 14 - i, 30 - 2 * i, 1, i % 2 ? '#d4b05a' : '#c29c48');
    rect(g, x + 4, by - 9, 6, 9, '#3b2a1a'); rect(g, x + 14, by - 10, 5, 5, '#f2d98a'); rect(g, x + 16, by - 10, 1, 5, '#6b4e30');
  }
  function kurgan(g, x, by, r) { for (let i = 0; i < r; i++) { const w = Math.round(Math.sqrt(1 - Math.pow(1 - i / r, 2)) * r * 1.7); rect(g, x - w / 2, by - r + i, w, 1, i < 2 ? '#d9bf7a' : '#bda05a'); } }
  function wall(g, x, by, h) {
    rect(g, x, by - h, 30, h, '#a68a64'); for (let i = 0; i < 30; i += 5) rect(g, x + i, by - h - 3, 3, 3, '#a68a64');
    for (let j = 4; j < h; j += 6) rect(g, x, by - h + j, 30, 1, '#8a7050');
    rect(g, x + 12, by - 12, 6, 12, '#3b2a1a');
  }
  function church(g, x, by) {
    rect(g, x, by - 20, 14, 20, '#f2ead8'); rect(g, x + 5, by - 14, 4, 7, '#7aa0c8'); rect(g, x + 3, by - 24, 8, 4, '#f2ead8');
    for (let i = 0; i < 6; i++) rect(g, x + 7 - Math.round(Math.sqrt(36 - (i - 0) * (i - 0) * 0 - (5 - i) * (5 - i)) * 0.9), by - 30 + i, Math.round(Math.sqrt(36 - (5 - i) * (5 - i)) * 1.8), 1, '#e0b93b');
    rect(g, x + 7, by - 36, 1, 7, '#e0b93b'); rect(g, x + 5, by - 34, 5, 1, '#e0b93b');
  }
  function reeds(g, x, by) { for (let i = 0; i < 5; i++) { rect(g, x + i * 2, by - 8 - hash(i, x) * 6, 1, 14, '#5a7a3a'); rect(g, x + i * 2, by - 10 - hash(i, x) * 6, 1, 3, '#7a5a2a'); } }
  function peak(g, x, by, h, col) { for (let i = 0; i < h; i++) { const w = Math.round(i * 1.7); rect(g, x - w / 2, by - h + i, w, 1, i < h * .22 ? '#f4f7fb' : col); } }

  function drawBg(g, bi, cam, t) {
    const B = bi;
    const gr = g.createLinearGradient(0, 0, 0, 120); gr.addColorStop(0, B.sky[0]); gr.addColorStop(1, B.sky[1]);
    g.fillStyle = gr; g.fillRect(0, 0, 320, 180);
    // сонце
    const day = !B.dark;
    g.fillStyle = day ? 'rgba(255,248,200,.9)' : 'rgba(220,240,230,.35)';
    g.fillRect(236 - Math.round(cam * .01) % 400, 22, 14, 14); g.fillRect(238 - Math.round(cam * .01) % 400, 20, 10, 2); g.fillRect(238 - Math.round(cam * .01) % 400, 36, 10, 2);
    // хмари
    layer(g, cam + t * 6, .03, 120, 3, (g, x, a, b) => { const y = 14 + a * 36; rect(g, x, y, 34 + b * 20, 5, 'rgba(255,255,255,.55)'); rect(g, x + 6, y - 3, 22, 3, 'rgba(255,255,255,.55)'); });
    // далекі гори / обрис
    if (B.peaks) layer(g, cam, .06, 70, 5, (g, x, a, b) => peak(g, x, 118, 40 + a * 30, B.far));
    else layer(g, cam, .08, 60, 7, (g, x, a, b) => { const w = 60 + b * 40; for (let i = 0; i < w; i += 2) { const y = 110 - Math.round(Math.sin(i / w * Math.PI) * (14 + a * 14)); rect(g, x + i, y, 2, 124 - y, B.far); } });
    // далекі будівлі міста
    if (B.obj === 'wall') layer(g, cam, .14, 110, 9, (g, x, a) => church(g, x, 122));
    if (B.river) { rect(g, 0, 110, 320, 18, '#4a8ac8'); layer(g, cam + t * 8, .12, 14, 2, (g, x, a, b) => rect(g, x, 112 + Math.floor(a * 14), 6, 1, 'rgba(255,255,255,.5)')); }
    // середній план
    rect(g, 0, 124, 320, 20, B.mid);
    const mid = (g, x, a, b, i) => {
      const by = 134;
      if (B.obj === 'pine') pine(g, x, by, 22 + a * 16, '#2f5a3f', '#24493a');
      else if (B.obj === 'birch') birch(g, x, by, 18 + a * 8, '#c8a43c');
      else if (B.obj === 'oak') { if (b > .72 && B.obj === 'oak' && B.tree === 'oak' && !B.river) hut(g, x, by + 2); else oak(g, x, by, 10 + a * 6, '#4d8a3f'); }
      else if (B.obj === 'dead') { if (b > .6) reeds(g, x, by + 2); else dead(g, x, by + 2, 22 + a * 10); }
      else if (B.obj === 'kurgan') kurgan(g, x, by + 4, 8 + Math.round(a * 8));
      else if (B.obj === 'hut') { if (b > .55) hut(g, x, by + 2); else oak(g, x, by, 12 + a * 6, '#4d8a3f'); }
      else if (B.obj === 'wall') wall(g, x, by + 4, 22 + Math.round(a * 8));
    };
    layer(g, cam, .35, B.obj === 'hut' ? 90 : 52, 11, mid);
    // туман
    if (B.fog) { g.fillStyle = 'rgba(200,225,210,.28)'; g.fillRect(0, 118, 320, 32); layer(g, cam + t * 5, .2, 80, 4, (g, x, a) => rect(g, x, 128 + a * 14, 60, 4, 'rgba(210,230,215,.25)')); }
    // земля
    rect(g, 0, 138, 320, 42, B.ground); rect(g, 0, 138, 320, 2, shade(B.ground, 18));
    rect(g, 0, 140, 320, 10, B.ground2);
    // дорога
    rect(g, 0, 150, 320, 20, B.path); rect(g, 0, 150, 320, 1, shade(B.path, -30)); rect(g, 0, 169, 320, 1, shade(B.path, -35));
    layer(g, cam, 1, 24, 13, (g, x, a, b) => { rect(g, x, 153 + Math.floor(a * 12), 3 + Math.floor(b * 4), 1, shade(B.path, -22)); rect(g, x + 7, 154 + Math.floor(b * 11), 2, 1, shade(B.path, 18)); });
    // трава спереду
    rect(g, 0, 170, 320, 10, B.ground2);
    layer(g, cam, 1.15, 16, 15, (g, x, a, b) => { const h = 3 + Math.floor(a * 4); rect(g, x, 172 + Math.floor(b * 6) - h, 1, h, shade(B.ground, 25)); rect(g, x + 2, 173 + Math.floor(b * 5) - h + 1, 1, h, B.ground); });
    if (B.dark) { g.fillStyle = 'rgba(8,14,20,' + B.dark + ')'; g.fillRect(0, 0, 320, 180); }
  }

  /* ---------- табір: поселення, що росте ---------- */
  function drawTown(g, L, t, T) {
    const W = 320, H = 112, GY = 88;
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const night = 0;
    // небо
    const sky = ['#2f2a55', '#3d3562', '#52406c', '#6d4a70', '#8f5a72', '#b86c6a', '#d98a62', '#eaa66a'];
    for (let i = 0; i < 8; i++) R(0, i * 11, W, 12, sky[i]);
    R(250, 22, 12, 12, '#ffe9a8'); R(252, 20, 8, 16, '#ffe9a8'); R(248, 24, 16, 8, '#ffe9a8'); R(252, 24, 8, 8, '#fff6d0');
    for (let i = 0; i < 26; i++) { const sx = (i * 67) % W, sy = (i * 29) % 40; if (((i * 7 + Math.floor(t * 2)) % 5) !== 0) R(sx, sy, 1, 1, '#f0e8ff'); }
    // далекі пагорби та ліс
    for (let x = 0; x < W; x += 2) { const hh = 14 + Math.sin(x * .035) * 6 + Math.sin(x * .09) * 3; R(x, GY - 18 - hh + 14, 2, hh + 6, '#4a3a5e'); }
    for (let x = 0; x < W; x += 5) { const th = 8 + ((x * 13) % 7); R(x + 1, GY - 12 - th, 1, th, '#2d2a42'); R(x, GY - 12 - th + 3, 3, th - 3, '#2d2a42'); R(x - 1, GY - 12 - th + 6, 5, 4, '#2d2a42'); }
    // земля
    R(0, GY, W, H - GY, '#4d6a3a'); R(0, GY, W, 2, '#6a8a48'); R(0, GY + 8, W, 3, '#3e5830');
    R(0, GY + 12, W, 8, '#7a5e3c'); R(0, GY + 12, W, 1, '#8c6e48'); for (let x = 0; x < W; x += 9) R(x + (x % 3), GY + 15, 3, 1, '#5e4630');
    for (let x = 3; x < W; x += 11) R(x, GY + 3 + (x % 4), 1, 2, '#7ea455');
    // частокіл і мури залежно від розвитку
    const wallC = T >= 20 ? '#8d8a96' : '#6b4a2c';
    if (T >= 8) {
      const wh = T >= 32 ? 17 : T >= 20 ? 14 : 10;
      for (let x = 0; x < W; x += 4) { const top = GY - wh - ((x * 7) % 3 === 0 && T < 20 ? 2 : 0); R(x, top, 3, GY - top, wallC); R(x, top, 3, 1, T >= 20 ? '#b0adb8' : '#8a6238'); R(x + 3, top + 2, 1, GY - top - 2, '#2a1c10'); }
      if (T >= 20) for (let x = 0; x < W; x += 8) R(x, GY - wh - 2, 4, 2, '#a5a2ae');
    }
    const logs = (x, y, w, h, c) => { R(x, y, w, h, c); for (let yy = y + 3; yy < y + h; yy += 3) R(x, yy, w, 1, '#00000030'); R(x, y, 1, h, '#ffffff14'); };
    const stone = (x, y, w, h, c) => { R(x, y, w, h, c); for (let yy = y + 3, k = 0; yy < y + h; yy += 3, k++) { R(x, yy, w, 1, '#00000033'); for (let xx = x + (k % 2) * 3; xx < x + w; xx += 6) R(xx, yy - 3, 1, 3, '#00000026'); } };
    const roof = (cx, y, w, h, c, hi) => { for (let i = 0; i < h; i++) { const ww = Math.round(w * (i + 1) / h); R(cx - ww / 2, y + i, ww, 1, i % 3 === 2 ? (hi || c) : c); } R(cx - w / 2 - 1, y + h - 1, w + 2, 1, '#00000040'); };
    const win = (x, y, on) => { R(x, y, 3, 3, '#2a1c10'); R(x + 1, y + 1, 1, 1, on ? '#ffd070' : '#5a4a60'); if (on) R(x, y + 3, 3, 1, '#ffd07050'); };
    const door = (x, y, h) => { R(x, y, 4, h, '#2a1c10'); R(x + 3, y + h / 2, 1, 1, '#c9a043'); };
    const dome = (cx, y, r, c, hi, gold) => { for (let dy = 0; dy < r * 2; dy++) { const f = dy < r ? dy / r : 1 - (dy - r) / (r * 1.2); const hw = Math.max(0, Math.round(r * Math.sin(Math.min(1, f) * Math.PI / 2 + .02) * (dy < r ? 1 : 1))); const w = dy < r ? Math.round(r * Math.sqrt(1 - Math.pow(1 - dy / r, 2))) : Math.round(r * (1 - (dy - r) / (r * 1.0)) * .95 + .5); if (w > 0) R(cx - w, y + dy, w * 2, 1, dy % 4 === 1 ? hi : c); }
      R(cx - 1, y - 5, 1, 6, gold || '#f0d060'); R(cx - 3, y - 3, 5, 1, gold || '#f0d060'); };
    const flag = (x, y, c, ph) => { R(x, y, 1, 10, '#3a2a1a'); const w = Math.round(Math.sin(t * 5 + ph) * 1); R(x + 1, y, 6, 4, c); R(x + 6 + w, y + 1, 1, 2, c); };
    const smoke = (x, y, n) => { for (let i = 0; i < n; i++) { const k = (t * .7 + i / n) % 1; R(x + Math.sin(k * 6 + i) * 2, y - k * 18, 3 - Math.floor(k * 2), 3 - Math.floor(k * 2), 'rgba(220,215,225,' + (.55 - k * .5).toFixed(2) + ')'); } };
    const plot = (cx, name) => { R(cx - 12, GY + 3, 24, 3, '#5a4630'); for (const dx of [-12, 11]) R(cx + dx, GY - 4, 1, 7, '#8a6238'); R(cx - 12, GY - 3, 24, 1, '#b99a68'); };

    // --- мисливський двір (x=24)
    { const l = L.hunt | 0, cx = 24;
      if (!l) plot(cx, 'hunt'); else {
        const w = 14 + l * 1.5, h = 9 + Math.min(l, 6);
        logs(cx - w / 2, GY - h, w, h, '#6a4a2c'); roof(cx, GY - h - 7 - Math.floor(l / 3), w + 6, 7 + Math.floor(l / 3), l >= 5 ? '#4a6a3a' : '#8a6a3a', '#a58850'); door(cx - 2, GY - 7, 7); if (l >= 2) win(cx + w / 2 - 5, GY - h + 3, true);
        if (l >= 4) { R(cx - 6, GY - h - 9 - Math.floor(l / 3), 1, 3, '#e8dcc0'); R(cx - 8, GY - h - 10 - Math.floor(l / 3), 2, 1, '#e8dcc0'); R(cx + 5, GY - h - 9 - Math.floor(l / 3), 1, 3, '#e8dcc0'); R(cx + 6, GY - h - 10 - Math.floor(l / 3), 2, 1, '#e8dcc0'); }
        const rx = cx + w / 2 + 2; R(rx, GY - 11, 1, 11, '#5a3a1a'); R(rx + 12, GY - 11, 1, 11, '#5a3a1a'); R(rx, GY - 11, 13, 1, '#5a3a1a');
        for (let i = 0; i < Math.min(5, l); i++) R(rx + 1 + i * 2.4, GY - 10, 2, 5 + (i % 2) * 2, ['#9a6a3a', '#7a7a80', '#b08a5a', '#6a4a2a', '#c0b090'][i]);
        if (l >= 3) for (let i = -1; i < 2; i += 2) R(cx - w / 2 - 5, GY - 3, 4, 1, '#c8a850'), R(cx - w / 2 - 6, GY - 5, 1, 3, '#8a6238'), R(cx - w / 2 - 2, GY - 5, 1, 3, '#8a6238');
        if (l >= 6) { const hx = cx + w / 2 + 6 + Math.round(Math.sin(t * 2) * 1.5); R(hx, GY - 5, 6, 3, '#8a6a4a'); R(hx + 5, GY - 7, 3, 3, '#8a6a4a'); R(hx, GY - 2, 1, 2, '#6a4a2a'); R(hx + 4, GY - 2, 1, 2, '#6a4a2a'); R(hx + 6, GY - 6, 1, 1, '#000'); R(hx - 1, GY - 6 + (Math.floor(t * 6) % 2), 1, 2, '#8a6a4a'); }
        if (l >= 7) { smoke(cx - w / 2 + 3, GY - h - 8, 3); }
        if (l >= 8) { R(cx - 5, GY - h - 14, 10, 1, '#c9a043'); R(cx - 6, GY - h - 16, 1, 3, '#c9a043'); R(cx + 5, GY - h - 16, 1, 3, '#c9a043'); }
      } }
    // --- кузня (x=62)
    { const l = L.forge | 0, cx = 64;
      if (!l) plot(cx, 'forge'); else {
        const w = 16 + l * 2, h = 10 + Math.min(l * 1.2, 9);
        if (l >= 3) { stone(cx - w / 2, GY - h, w, h, '#77737f'); logs(cx - w / 2, GY - h, w, Math.floor(h / 2), '#6a4a2c'); } else logs(cx - w / 2, GY - h, w, h, '#6a4a2c');
        roof(cx, GY - h - 6, w + 4, 6, l >= 5 ? '#4c4a58' : '#5a3a22', '#6e6a7a');
        const chx = cx + w / 2 - 6, chh = 8 + Math.min(l, 6); stone(chx, GY - h - chh + 2, 5, chh, '#5a5662');
        smoke(chx + 2, GY - h - chh, 4);
        R(cx - w / 2 + 3, GY - 8, 6, 8, '#1a1018'); R(cx - w / 2 + 4, GY - 7, 4, 7, (Math.floor(t * 5) % 3 === 0) ? '#ff7a2a' : '#e0561e'); R(cx - w / 2 + 5, GY - 5, 2, 4, '#ffd060');
        const ax = cx + 2; R(ax, GY - 6, 5, 2, '#3a3a44'); R(ax + 1, GY - 4, 3, 4, '#2a2a34'); R(ax - 1, GY - 7, 2, 1, '#3a3a44');
        if (l >= 2 && Math.floor(t * 4) % 2 === 0) { R(ax + 1, GY - 9, 1, 1, '#ffe08a'); R(ax + 4, GY - 10, 1, 1, '#ffb040'); }
        if (l >= 4) { R(cx + w / 2 + 2, GY - 8, 1, 8, '#5a3a1a'); R(cx + w / 2 + 2, GY - 8, 6, 1, '#5a3a1a'); for (let i = 0; i < 3; i++) R(cx + w / 2 + 3 + i * 2, GY - 7, 1, 5, '#c8ccd8'); }
        if (l >= 6) { R(cx - w / 2 - 6, GY - 5, 5, 5, '#6a4a2c'); R(cx - w / 2 - 6, GY - 5, 5, 1, '#8a6a3c'); R(cx - w / 2 - 5, GY - 8, 3, 3, '#c8ccd8'); }
        if (l >= 8) { flag(cx - w / 2 + 1, GY - h - 14, '#c0392b', 0); }
      } }
    // --- торжище (x=106)
    { const l = L.market | 0, cx = 106;
      if (!l) plot(cx, 'market'); else {
        const n = Math.max(1, Math.min(4, Math.ceil(l / 2))), cols = [['#c0392b', '#f0e8d8'], ['#2f6bb0', '#f0e8d8'], ['#2f8a4a', '#f0e8d8'], ['#c9a043', '#f0e8d8']];
        for (let i = 0; i < n; i++) {
          const sx = cx - (n * 15) / 2 + i * 15, c = cols[i % 4];
          R(sx, GY - 12, 1, 12, '#5a3a1a'); R(sx + 12, GY - 12, 1, 12, '#5a3a1a'); R(sx, GY - 6, 13, 3, '#8a6238'); R(sx, GY - 6, 13, 1, '#a58850');
          for (let k = 0; k < 13; k += 2) R(sx + k, GY - 15, 2, 4, (k / 2) % 2 ? c[1] : c[0]); R(sx - 1, GY - 16, 15, 1, '#00000040');
          for (let k = 0; k < 3; k++) R(sx + 2 + k * 3.5, GY - 8, 2, 2, ['#e0a030', '#c05030', '#a0c040'][(i + k) % 3]);
        }
        if (l >= 3) { R(cx - 27, GY - 7, 5, 7, '#6a4a2c'); R(cx - 27, GY - 7, 5, 1, '#8a6a3c'); R(cx - 27, GY - 4, 5, 1, '#3a2a1a'); }
        if (l >= 4) { R(cx + 26, GY - 5, 5, 5, '#8a6238'); R(cx + 27, GY - 8, 3, 3, '#a58850'); }
        if (l >= 5) { R(cx - 1, GY - 28, 1, 14, '#3a2a1a'); flag(cx, GY - 28, '#e0b93b', 1); }
        if (l >= 7) { for (let i = 0; i < 4; i++) R(cx - 24 + i * 15, GY - 2, 4, 2, '#e0c040'); }
        if (l >= 8) { R(cx - 30, GY - 2, 60, 2, '#a5894a'); }
      } }
    // --- казарма (x=156)
    { const l = L.barracks | 0, cx = 156;
      if (!l) plot(cx, 'barracks'); else if (l < 2) {
        R(cx - 9, GY - 10, 1, 10, '#5a3a1a'); for (let i = 0; i < 10; i++) { const ww = 2 + i; R(cx - ww, GY - 10 + i, ww * 2, 1, '#b8ad92'); } R(cx - 2, GY - 5, 4, 5, '#3a2e22'); R(cx + 11, GY - 2, 6, 2, '#4a3a2a'); R(cx + 13, GY - 5 - (Math.floor(t * 8) % 2), 2, 3, '#ff9a3a');
      } else {
        const w = 18 + l * 2, h = 11 + Math.min(l * 1.5, 11), stoneB = l >= 5;
        (stoneB ? stone : logs)(cx - w / 2, GY - h, w, h, stoneB ? '#8a8794' : '#6e4e2e'); door(cx - 2, GY - 8, 8); win(cx - w / 2 + 3, GY - h + 3, true); win(cx + w / 2 - 6, GY - h + 3, true);
        roof(cx, GY - h - 6, w + 4, 6, stoneB ? '#5a4a68' : '#5a3a22', stoneB ? '#6e6080' : '#7a5a34');
        if (l >= 4) { const tx = cx - w / 2 - 7, th = 18 + l; (stoneB ? stone : logs)(tx, GY - th, 8, th, stoneB ? '#7e7b88' : '#6e4e2e'); roof(tx + 4, GY - th - 6, 12, 6, '#5a3a22', '#7a5a34'); R(tx + 3, GY - th + 4, 2, 3, '#1a1018'); }
        if (l >= 6) { const tx = cx + w / 2 - 1, th = 20 + l; (stoneB ? stone : logs)(tx, GY - th, 8, th, '#7e7b88'); roof(tx + 4, GY - th - 6, 12, 6, '#5a4a68', '#6e6080'); R(tx + 3, GY - th + 4, 2, 3, '#1a1018'); flag(tx + 4, GY - th - 16, '#c0392b', 2); }
        if (l >= 3) flag(cx - 1, GY - h - 16, '#c0392b', 0.5);
        if (l >= 7) { R(cx + w / 2 + 10, GY - 9, 2, 9, '#5a3a1a'); R(cx + w / 2 + 8, GY - 8, 6, 2, '#8a6238'); R(cx + w / 2 + 9, GY - 12, 4, 3, '#c9a043'); }
        if (l >= 8) { R(cx - w / 2, GY - h - 8, w, 1, '#c9a043'); }
      } }
    // --- княжий терем (x=214)
    { const l = L.terem | 0, cx = 214;
      if (!l) plot(cx, 'terem'); else {
        const w = 20 + l * 3, h = 12 + Math.min(l, 6) * 2;
        logs(cx - w / 2, GY - h, w, h, '#7a5632'); R(cx - w / 2 - 2, GY - 3, w + 4, 3, '#5a4a40');
        for (let x = cx - w / 2 + 3; x < cx + w / 2 - 4; x += 7) { win(x, GY - h + 4, true); if (h > 20) win(x, GY - h + 12, true); }
        door(cx - 2, GY - 9, 9); R(cx - 5, GY - 2, 10, 2, '#8a8070');
        roof(cx, GY - h - 8, w + 6, 8, l >= 5 ? '#b0392b' : '#8a4a2a', l >= 5 ? '#d05040' : '#a86038');
        if (l >= 2) { for (let x = cx - w / 2 - 2; x < cx + w / 2 + 3; x += 3) R(x, GY - h - 1, 2, 1, '#c9a043'); }
        if (l >= 3) { const tw = 12, tx = cx - tw / 2, th = 10 + l; logs(tx, GY - h - th, tw, th, '#82603a'); win(cx - 2, GY - h - th + 4, true); roof(cx, GY - h - th - 8, tw + 4, 8, l >= 5 ? '#b0392b' : '#8a4a2a', l >= 5 ? '#d05040' : '#a86038'); R(cx - 1, GY - h - th - 14, 1, 7, '#f0d060'); R(cx - 3, GY - h - th - 12, 5, 1, '#f0d060'); }
        if (l >= 5) { const tx = cx - w / 2 - 9; logs(tx, GY - h + 2, 9, h - 2, '#82603a'); roof(tx + 4.5, GY - h - 6, 13, 7, '#b0392b', '#d05040'); win(tx + 3, GY - h + 8, true); const tx2 = cx + w / 2; logs(tx2, GY - h + 2, 9, h - 2, '#82603a'); roof(tx2 + 4.5, GY - h - 6, 13, 7, '#b0392b', '#d05040'); win(tx2 + 3, GY - h + 8, true); }
        if (l >= 7) { flag(cx - w / 2 - 6, GY - h - 18, '#e0b93b', 0); flag(cx + w / 2 + 6, GY - h - 18, '#e0b93b', 1.5); }
        if (l >= 8) { R(cx - w / 2 - 3, GY - 1, w + 6, 1, '#e0b93b'); for (let i = 0; i < 4; i++) R(cx - 12 + i * 8, GY - 3, 2, 3, '#e0b93b'); }
      } }
    // --- церква (x=282)
    { const l = L.church | 0, cx = 282;
      if (!l) plot(cx, 'church'); else {
        const w = 14 + Math.min(l, 6) * 2, h = 12 + Math.min(l, 6) * 2, st = l >= 5;
        (st ? stone : logs)(cx - w / 2, GY - h, w, h, st ? '#e8e2d2' : '#7a5632'); if (st) { R(cx - w / 2, GY - 2, w, 2, '#b8b2a2'); }
        door(cx - 2, GY - 9, 9); if (st) R(cx - 3, GY - 11, 6, 2, '#b8b2a2'); win(cx - w / 2 + 2, GY - h + 5, true); win(cx + w / 2 - 5, GY - h + 5, true);
        const gold = l >= 7, dc = gold ? '#e8c040' : l >= 5 ? '#2f6ab0' : '#6a4a2a', dh = gold ? '#fff0a0' : l >= 5 ? '#5a90d0' : '#8a6a3a';
        if (l < 3) { roof(cx, GY - h - 7, w + 4, 7, '#5a3a22', '#7a5a34'); R(cx, GY - h - 12, 1, 6, '#f0d060'); R(cx - 2, GY - h - 10, 5, 1, '#f0d060'); }
        else {
          roof(cx, GY - h - 3, w + 2, 3, st ? '#d0c8b8' : '#5a3a22');
          const r1 = l >= 6 ? 7 : 6; dome(cx, GY - h - r1 * 2 - 3, r1, dc, dh, '#f0d060');
          if (l >= 6) for (const d of [-1, 1]) dome(cx + d * (w / 2 + 1), GY - h - 9, 3, dc, dh, '#f0d060');
          if (l >= 8) for (const d of [-1, 1]) dome(cx + d * (w / 2 + 1 - 6), GY - h - 16 + 3, 3, dc, dh, '#f0d060');
        }
        if (l >= 4) { const bx = cx + w / 2 + 4; R(bx, GY - h - 2, 5, h + 2, st ? '#d8d2c2' : '#6a4a2c'); R(bx + 1, GY - h + 1, 3, 4, '#1a1018'); if (Math.floor(t * 1.4) % 3 === 0) R(bx + 2, GY - h + 4, 1, 2, '#e0c040'); roof(bx + 2.5, GY - h - 7, 8, 5, '#5a3a22'); }
      } }
    if (T === 0) { const cx = 160; for (let i = 0; i < 12; i++) { const ww = 2 + i; R(cx - ww, GY - 12 + i, ww * 2, 1, i % 4 === 3 ? '#9a8a6a' : '#b8ad92'); } R(cx - 2, GY - 6, 4, 6, '#3a2e22'); R(cx + 18, GY - 2, 8, 2, '#4a3a2a'); R(cx + 20, GY - 6 - (Math.floor(t * 8) % 2), 4, 4, '#ff9a3a'); R(cx + 21, GY - 5, 2, 3, '#ffe08a'); R(cx - 22, GY - 3, 6, 3, '#6a4a2c'); }
    // перші кроки містян
    const folk = Math.min(9, Math.floor(T / 3));
    for (let i = 0; i < folk; i++) {
      const sp = 3 + (i % 3), x = ((i * 53 + t * sp * (i % 2 ? 1 : -1)) % 340 + 340) % 340 - 10, c = ['#c0392b', '#2f6bb0', '#6a8a3a', '#a07040', '#8a5a9a'][i % 5];
      const bob = Math.floor(t * 6 + i) % 2;
      R(x, GY + 13 - bob, 3, 3, c); R(x, GY + 11 - bob, 3, 2, '#e3b48e'); R(x, GY + 16 - bob, 1, 1, '#2a1c10'); R(x + 2, GY + 16 - bob, 1, 1, '#2a1c10');
    }
    // вежі на краях великого граду
    if (T >= 32) for (const tx of [4, 308]) { stone(tx, GY - 30, 10, 30, '#8d8a96'); R(tx - 1, GY - 32, 12, 3, '#a5a2ae'); for (let k = 0; k < 12; k += 4) R(tx - 1 + k, GY - 35, 3, 3, '#a5a2ae'); R(tx + 4, GY - 22, 2, 4, '#1a1018'); flag(tx + 4, GY - 46, T >= 48 ? '#e0b93b' : '#c0392b', tx); }
    return g;
  }

  return { drawTown, mk, ctxOf, shade, outline, flashOf, humanoid, beast, chestSprite, propSprite, iconCanvas, itemIcon, dropIcon, drawBg, disc, RAR_COL, PAL };
})();

'use strict';
/* Мінімапа в бою та велика мапа локації з маршрутом. Малює лише те, що вже є у стані гри. */
const mini = (() => {
  const cv = $('mini'), c = cv.getContext('2d'), bc = $('bigMap'), b = bc.getContext('2d'), P = .1; let bg = null, bgL = -1, y0 = 0, size = 0, dp = 1, acc = 0;
  const css = a => `rgb(${a.map(v => Math.round(clamp(v, 0, 1) * 255)).join()})`;
  /* підкладка: 10 одиниць правил на піксель, північ угорі */
  function build(L) {
    const Q = LOOK[L]; bgL = L; y0 = -(L + 1) * LEN - 1300; const h = Math.round((LEN + 1700) * P), w = 170; bg = document.createElement('canvas'); bg.width = w; bg.height = h; const g = bg.getContext('2d'), n = Q.night ? .82 : Q.snow === 1 ? .86 : 1, sn = Q.snow === 1 ? 1 : 0, C = a => css(mixc(a, [.8, .86, .94], sn * .62).map(v => v * n));
    for (let j = Math.floor(y0 / CELL); j * CELL < y0 + h / P; j++) for (let i = -5; i < 5; i++) { const fo = Math.abs(i + .5) > 3, ty = cellType(i, j, L), q = hs(i, j, 1) * .08 - .04; g.fillStyle = C(fo ? (Q.city ? [.27, .29, .38] : [.24 + q, .33 + q, .2]) : ty === 1 ? [.43, .34, .25] : ty === 2 ? [.72, .62, .37] : ty === 3 ? [.55, .47, .25] : mixc(rgb(Q.grass[Math.floor(hs(i, j, 7) * 4)]), [.4, .42, .25], .3)); g.fillRect((i * CELL + 850) * P, (j * CELL - y0) * P, CELL * P + 1, CELL * P + 1); }
    const gy = -(L + 1) * LEN; g.fillStyle = C([.42, .33, .23]); g.globalAlpha = .75; g.fillRect(200 * P, (gy + 160 - y0) * P, 1300 * P, 340 * P); g.globalAlpha = 1;
    g.strokeStyle = C(Q.city ? [.72, .72, .78] : Q.snow === 1 ? [.12, .13, .16] : Q.paved ? [.3, .31, .33] : rgb(Q.road).map(v => v * 1.12)); g.lineWidth = Q.rw * 16 * P * .8; g.beginPath(); for (let y = y0; y < y0 + h / P; y += 60) g.lineTo((roadX(y) + 850) * P, (y - y0) * P); g.stroke();
    for (const R of rows.values()) for (const it of R) { const x = (it.x / K + 850) * P, y = (it.z / K - y0) * P, s = KST[it.k]; if (s === 3) { const z = it.k === 'panel' || it.k === 'tower' || it.k === 'factory' ? 3.2 : it.k === 'block' ? 2.8 : 1.7; g.fillStyle = C([.86, .8, .7]); g.fillRect(x - z, y - z * .7, z * 2, z * 1.4); } else if (s === 1 && it.k !== 'pole' && it.k !== 'lampost') { g.fillStyle = C([.2, .3, .17]); g.fillRect(x - .8, y - .8, 1.6, 1.6); } }
    g.strokeStyle = '#ffcf4a'; g.lineWidth = 1.5; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(210 * P, (gy - y0) * P); g.lineTo(1490 * P, (gy - y0) * P); g.stroke();
  }
  /* позначки у координатах правил; r — розмір позначки в одиницях */
  function marks(g, r, far) {
    const T = G.T, dot = (x, y, s, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }, tri = (o, s, f) => { g.save(); g.translate(o.x, o.y); g.rotate(o.hull); g.beginPath(); g.moveTo(s * 1.35, 0); g.lineTo(-s, -s * .85); g.lineTo(-s * .5, 0); g.lineTo(-s, s * .85); g.closePath(); g.lineWidth = r * .38; g.strokeStyle = 'rgba(18,20,12,.9)'; g.stroke(); g.fillStyle = f; g.fill(); g.restore(); };
    for (const o of G.lineObjs) if (o.k === 'trench') { g.fillStyle = '#3a2b1c'; g.fillRect(o.x - o.w / 2, o.y - r * .3, o.w, r * .6); } else { g.strokeStyle = G.lineBroken ? 'rgba(255,255,255,.25)' : '#f3efe2'; g.lineWidth = r * .22; g.setLineDash([r * .6, r * .5]); g.beginPath(); g.moveTo(-640, o.y); g.lineTo(640, o.y); g.stroke(); g.setLineDash([]); }
    if (G.train) { g.strokeStyle = '#d8d2bd'; g.lineWidth = r * .55; g.setLineDash([r * .25, r * .35]); g.beginPath(); g.moveTo(-840, G.train.y); g.lineTo(840, G.train.y); g.stroke(); g.setLineDash([]); g.strokeStyle = '#2a261c'; g.lineWidth = r * .14; g.beginPath(); g.moveTo(-840, G.train.y); g.lineTo(840, G.train.y); g.stroke(); }
    for (const s of G.smokes) dot(s.x, s.y, s.r * .9, 'rgba(240,240,232,.45)'); for (const a of G.arty) { g.strokeStyle = '#ff3b1f'; g.lineWidth = r * .3; g.beginPath(); g.arc(a.x, a.y, a.r, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,60,30,.25)'; g.fill(); }
    for (const m of G.mines) if (!m.dead && dist(m.x, m.y, T.x, T.y) < 330) dot(m.x, m.y, r * .32, '#ff3b1f');
    for (const k of G.crates) { g.fillStyle = k.kind === 'ammo' ? '#ffd23f' : k.kind === 'fuel' ? '#ff9a3c' : '#6be07a'; g.fillRect(k.x - r * .5, k.y - r * .5, r, r); }
    for (const e of G.enemies) { if (e.dead) continue; if (e.type === 'hog') { g.fillStyle = 'rgba(30,24,18,.75)'; g.fillRect(e.x - r * .25, e.y - r * .25, r * .5, r * .5); continue; } if (e.obj) continue; if (!far && dist(e.x, e.y, T.x, T.y) > 1100) continue; if (e.type === 'tank' || e.type === 'boss' || e.type === 'heli') tri(e, r * (e.type === 'heli' ? 1.05 : .85), e.type === 'heli' ? '#ff3ba0' : '#ff4a2e'); else if (e.type === 'depot' || e.type === 'truck') { g.fillStyle = e.type === 'depot' ? '#ff8a2b' : '#ffb26b'; g.fillRect(e.x - r * .45, e.y - r * .45, r * .9, r * .9); } else dot(e.x, e.y, e.type === 'drone' ? r * .4 : r * .46, e.type === 'drone' ? '#ffa64d' : '#ff4a2e'); }
    for (const a of G.allies) if (!a.dead) tri(a, r * .62, '#6fb6ff'); if (G.post) { g.fillStyle = '#6fb6ff'; g.strokeStyle = '#12140c'; g.lineWidth = r * .15; g.fillRect(G.post.x - r * .8, G.post.y - r * .8, r * 1.6, r * 1.6); g.strokeRect(G.post.x - r * .8, G.post.y - r * .8, r * 1.6, r * 1.6); }
    if (G.sos && G.sos.on && !G.sos.dead && !G.sos.saved) { dot(G.sos.x, G.sos.y, r * .95, 'rgba(20,24,14,.9)'); dot(G.sos.x, G.sos.y, r * .7, Math.sin(Date.now() / 160) > 0 ? '#7fd0ff' : '#ffffff'); }
    for (const d of G.drones) dot(d.x, d.y, r * .35, '#a6dcff');
    tri(T, r * .95, '#fff6e0');
  }
  const diamond = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y); g.lineTo(x, y + s); g.lineTo(x - s, y); g.closePath(); g.lineWidth = 2; g.strokeStyle = 'rgba(18,20,12,.9)'; g.stroke(); g.fillStyle = '#ffd23f'; g.fill(); };
  function draw(dt) {
    if (G.state !== 'play' && G.state !== 'over') return; if ((acc -= dt) > 0) return; acc = .05; if (!cv.offsetParent) return; if (bgL !== G.loc || build.r !== rows) { build(G.loc); build.r = rows; }
    const s = cv.clientWidth, D = Math.min(window.devicePixelRatio || 1, 2); if (s !== size || D !== dp) { size = s; dp = D; cv.width = cv.height = Math.round(s * D); }
    const T = G.T, z = s / 1500, r = 11 / z * (s > 130 ? .8 : .72), cy = s * .66; c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, s, s); c.save(); c.beginPath(); c.arc(s / 2, s / 2, s / 2 - 1, 0, TAU); c.clip(); c.fillStyle = '#23271a'; c.fillRect(0, 0, s, s);
    c.translate(s / 2, cy); c.rotate(-camYaw); c.scale(z, z); c.translate(-T.x, -T.y); c.imageSmoothingEnabled = true; c.drawImage(bg, -850, y0, 1700, bg.height / P);
    c.fillStyle = 'rgba(18,20,12,.35)'; c.fillRect(-2400, T.y - 1500, 1760, 2600); c.fillRect(640, T.y - 1500, 1760, 2600);
    // куди дивиться гармата
    c.strokeStyle = 'rgba(255,246,224,.55)'; c.lineWidth = 1.5 / z; c.beginPath(); c.moveTo(T.x, T.y); c.lineTo(T.x + Math.cos(T.tur) * 420, T.y + Math.sin(T.tur) * 420); c.stroke(); marks(c, r, false); c.restore(); c.setTransform(D, 0, 0, D, 0, 0);
    // цілі прориву завжди на мапі: далекі притиснуті до краю
    const co = Math.cos(-camYaw), si = Math.sin(-camYaw), R = s / 2 - 9; for (const e of G.enemies) if (e.obj && !e.dead) { const dx = (e.x - T.x) * z, dy = (e.y - T.y) * z; let x = s / 2 + dx * co - dy * si, y = cy + dx * si + dy * co; const q = Math.hypot(x - s / 2, y - s / 2); if (q > R) { x = s / 2 + (x - s / 2) / q * R; y = s / 2 + (y - s / 2) / q * R; } diamond(c, x, y, s > 130 ? 6 : 5); }
    if (!G.hold && (!G.lineBuilt || G.lineBroken)) { const gx = roadX(-(G.loc + 1) * LEN), dx = (gx - T.x) * z, dy = (-(G.loc + 1) * LEN - T.y) * z, x = dx * co - dy * si, y = dx * si + dy * co + cy - s / 2, q = Math.hypot(x, y), k = q > R ? R / q : 1; c.save(); c.translate(s / 2 + x * k, s / 2 + y * k); c.rotate(Math.atan2(y, x)); c.beginPath(); c.moveTo(7, 0); c.lineTo(-5, -6); c.lineTo(-5, 6); c.closePath(); c.fillStyle = '#ff8a2b'; c.strokeStyle = 'rgba(18,20,12,.9)'; c.lineWidth = 2; c.stroke(); c.fill(); c.restore(); }
  }
  /* велика мапа: наступ зліва направо, як на смужці маршруту */
  function drawBig() {
    const w = bc.clientWidth, h = bc.clientHeight, D = Math.min(window.devicePixelRatio || 1, 2); bc.width = w * D; bc.height = h * D; b.setTransform(D, 0, 0, D, 0, 0); if (bgL !== G.loc || build.r !== rows) { build(G.loc); build.r = rows; }
    const L = G.loc, U0 = LEN + 500, z = w / U0; b.fillStyle = '#23271a'; b.fillRect(0, 0, w, h); b.save(); b.translate(200 * z, h / 2); b.scale(z, z); b.rotate(PI / 2); b.translate(0, L * LEN); b.drawImage(bg, -850, y0, 1700, bg.height / P); b.fillStyle = 'rgba(18,20,12,.4)'; b.fillRect(-1500, -(L + 1) * LEN - 900, 860, 8000); b.fillRect(640, -(L + 1) * LEN - 900, 860, 8000); marks(b, 11 / z, true); b.restore();
    for (const e of G.enemies) if (e.obj && !e.dead) diamond(b, 200 * z + (-e.y - L * LEN) * z, h / 2 + e.x * z, 7);
  }
  return { draw, drawBig, reset() { bgL = -1; } };
})();
let mapOn = false;
function setMap(v) {
  if (v && (G.state !== 'play' || big || paused)) return; mapOn = v; paused = v; document.body.classList.toggle('mapon', v); if (!v) return; const L = G.loc, T = G.T, left = Math.max(0, Math.round(((L + 1) * LEN + T.y) * K));
  $('mapTitle').textContent = `${LOCS[L].n}, ${LOCS[L].reg}`; $('mapTxt').innerHTML = G.hold ? `Хвиля ${G.hold.w}, лишилось ворогів: <b>${G.hold.left}</b>` : G.lineBroken ? `Лінію прорвано, до кінця локації <b>${left} м</b>` : G.lineBuilt ? `Знищено опорних пунктів: <b>${G.objTotal - G.objLeft} з ${G.objTotal}</b>` : `До кінця локації <b>${left} м</b>, лінія оборони перед самою межею`;
  $('route').innerHTML = LOCS.map((q, i) => `<li class="${i < L ? 'done' : i === L ? 'now' : ''}"><i></i><span>${q.n.replace(' · МКАД', '')}</span></li>`).join(''); mini.drawBig();
}

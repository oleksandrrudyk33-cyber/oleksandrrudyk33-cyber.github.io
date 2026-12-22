// Значок застосунку з 3D-моделі героя: node tools/appicon.mjs <open()-модуль браузера> → icon-192.png, icon-512.png, icon-maskable-512.png
import fs from 'fs'; import path from 'path'; const { open } = await import(process.argv[2]); const root = path.resolve(import.meta.dirname, '..'), o = await open(root, { w: 600, h: 600 }), { p } = o;
await p.goto(o.url); await p.waitForTimeout(300); await p.evaluate(async () => { requestAnimationFrame = () => 0; await load3d(); });
const r = await p.evaluate(() => {
  const { T, human, def, geo, shoot } = G3.kit, V = (x, y, z) => new T.Vector3(x, y, z), f = human({ skin: SKINS[0], hair: 0x5a3820, beard: 1, body: 'lamellar', helm: 'nasal', boots: 'boots', wType: 'sword', wTier: 5, shield: 'royal', cloak: 0xc2382a, acc: { helm: '#f2bc3c' } });
  const g = new T.Group(); g.add(f.root); f.root.rotation.y = -2.1;
  const hero = shoot(g, { w: 1024, h: 1024, rx: .04, pad: 1, box: new T.Box3(V(-.62, .98, -.62), V(.62, 2.12, .62)) });
  const paint = (S, bare) => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = S / 512, G = x.createRadialGradient(S * .5, S * .42, 10, S * .5, S * .5, S * .72); G.addColorStop(0, '#ffcf6a'); G.addColorStop(.42, '#e2643a'); G.addColorStop(1, '#8f1f12'); x.fillStyle = G; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 24; i += 2) { x.fillStyle = 'rgba(255,236,180,.16)'; x.beginPath(); x.moveTo(S / 2, S * .44); for (const d of [i, i + 1]) x.lineTo(S / 2 + Math.cos(d * Math.PI / 12) * S, S * .44 + Math.sin(d * Math.PI / 12) * S); x.fill(); }
    const q = bare ? .8 : .98, w = S * q; x.shadowColor = 'rgba(40,8,4,.55)'; x.shadowBlur = 22 * k; x.shadowOffsetY = 8 * k; x.drawImage(hero, (S - w) / 2, S - w + (bare ? 0 : 6 * k), w, w); x.shadowColor = 'transparent';
    if (!bare) { x.lineWidth = 30 * k; x.strokeStyle = '#0d2c35'; x.strokeRect(0, 0, S, S); x.lineWidth = 9 * k; x.strokeStyle = '#e6b64f'; x.strokeRect(17 * k, 17 * k, S - 34 * k, S - 34 * k); } return c.toDataURL('image/png').split(',')[1]; };
  return { 'icon-192.png': paint(192), 'icon-512.png': paint(512), 'icon-maskable-512.png': paint(512, 1) };
});
for (const k in r) fs.writeFileSync((process.argv[3] || root) + '/' + k, Buffer.from(r[k], 'base64')); console.log(JSON.stringify(o.errs)); await o.close();

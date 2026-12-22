// Запікає значки з 3D-моделей: node tools/bake.mjs <open()-модуль браузера> → icons.js, portraits.js
import fs from 'fs'; import path from 'path'; const { open } = await import(process.argv[2]); const root = path.resolve(import.meta.dirname, '..'), o = await open(root, { w: 600, h: 600 }), { p } = o;
await p.goto(o.url); await p.waitForTimeout(300); await p.evaluate(async () => { requestAnimationFrame = () => 0; await load3d(); }); await p.addScriptTag({ url: 'tools/icons3d.js' });
const r = await p.evaluate(() => { const I = ICONS3D(G3.kit); return { ui: I.ui(), it: I.items(BASES) }; });
fs.writeFileSync(root + '/icons.js', '/* Значки, зняті з 3D-моделей (tools/bake.mjs) */\nconst ICO = ' + JSON.stringify(r) + ';\n');
const P = await p.evaluate(() => { const e = {}, b = []; for (const id of BEST_ENEMIES) { const E = ENEMIES[id]; e[id] = G3.portrait({ id, kind: E.kind, pal: E.pal || E.kind, look: E.look, name: E.n }); } STAGES.forEach((s, i) => { const d = s.boss, E = ENEMIES[d.e] || {}; b[i] = G3.portrait({ id: d.e || d.kind, boss: 1, kind: d.kind, pal: d.pal || d.kind, look: d.look || E.look, name: d.n }); }); return { e, b }; });
fs.writeFileSync(root + '/portraits.js', '/* Портрети ворогів, зняті з 3D-моделей (tools/bake.mjs) */\nconst PORTR = ' + JSON.stringify(P) + ';\n');
console.log(Object.keys(r.ui).length, Object.keys(r.it).length, Object.keys(P.e).length, P.b.length, JSON.stringify(o.errs)); await o.close();

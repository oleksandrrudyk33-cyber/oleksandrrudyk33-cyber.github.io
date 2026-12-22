'use strict';
/* «Вище»: ракета. Кожен із дев'яти вузлів має власну модель, що росте з рангом. */
(() => {
const W = window.VW, V = window.VY; if (!W) return;
const { T, U, V3, mat, M, MF, MD, Build, box, cyl, ball, tor, lathe, PI, TAU } = W, { clamp, lerp } = V;
const RAD = [.72, .84, 1.08, .92], NOSE = [0, .1, -.35, .5];
const v3 = h => { const c = new T.Color(h); return `vec3(${c.r.toFixed(3)},${c.g.toFixed(3)},${c.b.toFixed(3)})`; };
/* малюнок на обшивці: у кожного корпусу свій */
const PAT = [
  'float q=y-vOp.x*.55; col=mix(col,LI,step(1.55,q)*step(q,1.85)+step(2.,q)*step(q,2.08)); col=mix(col,DK,step(y,.32));',
  'float q=y+abs(vOp.x)*.85; col=mix(col,LI,step(1.6,q)*step(q,1.85)+step(2.05,q)*step(q,2.2)); col=mix(col,DK,step(y,.42));',
  'float q=y; col=mix(col,LI,step(.75,q)*step(q,.95)+step(1.12,q)*step(q,1.22)+step(2.05,q)*step(q,2.13)); col=mix(col,DK,step(y,.4));',
  'float a=abs(fract(atan(vOp.z,vOp.x)/1.5708+.25)-.5); col=mix(col,LI,step(.36,a)); col=mix(col,DK,step(y,.4)+step(1.62,y)*step(y,1.72));'
];
const skins = V.HULLS.map((h, s) => mat({ shininess: 70, specular: 0x6a5a50 }, { gloss: .2, rim: .5, f: `{ float y=vOp.y; vec3 LI=${v3(h.l)},DK=${v3(h.k)}; vec3 col=diffuseColor.rgb; if(col.r+col.g+col.b<.01){ col=${v3(h.c)}; ${PAT[s]} } float ln=min(abs(fract(y*1.35+.1)-.5),1.); col*=1.-.20*smoothstep(.482,.5,ln); float an=atan(vOp.z,vOp.x)*1.2732; col*=1.-.13*smoothstep(.485,.5,abs(fract(an)-.5)); diffuseColor.rgb=col; }` }));
const metal = mat({ shininess: 90, specular: 0x99a0a8 }, { gloss: .45, rim: .5 });
const hot = { value: 0 }, bellMat = mat({ shininess: 60, specular: 0x777777, side: T.DoubleSide }, { gloss: .3, uni: { uHot: hot }, fh: 'uniform float uHot;', f: 'diffuseColor.rgb+=vec3(1.4,.42,.10)*uHot*smoothstep(.1,-.5,vOp.y);' });
const glass = mat({ shininess: 140, specular: 0xffffff }, { gloss: .75, rim: .9 });
const NOZ = [[], [[0, 0]], [[-.5, 0], [.5, 0]], [[-.52, .3], [.52, .3], [0, -.55]], [[-.5, .5], [.5, .5], [.5, -.5], [-.5, -.5]]];
function bells(n, rad, y, k) {
  const b = new Build(), p = [], s = [.62, .46, .41, .37][n - 1] * k;
  for (const [x, z] of NOZ[n]) { const X = x * rad * .92, Z = z * rad * .92; b.add(lathe([[.24, .62], [.2, .42], [.17, .3], [.26, .1], [.4, -.2], [.52, -.55], [.55, -.72]], 18), '#6d7682', { x: X, y, z: Z, s }).add(tor(.54, .035, 4, 18), '#39424e', { x: X, y: y - .7 * s, z: Z, rx: PI / 2, sx: s, sy: s, sz: s }).add(tor(.3, .03, 4, 16), '#b98a5a', { x: X, y: y + .02 * s, z: Z, rx: PI / 2, sx: s, sy: s, sz: s }); p.push([X, y - .72 * s, Z, s]); }
  const m = new T.Mesh(b.geo(), bellMat); m.castShadow = true; return [m, p];
}
const mesh = (b, m) => { const o = new T.Mesh(b.geo(), m); o.castShadow = true; return o; };
function finShape(w, h, sw) { const s = new T.Shape(); s.moveTo(0, h); s.quadraticCurveTo(w * .45, h * .72, w, h * .18 - sw); s.lineTo(w, -sw - .22); s.quadraticCurveTo(w * .55, -.02, 0, .06); s.lineTo(0, h); return new T.ExtrudeGeometry(s, { depth: .09, bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: 1, curveSegments: 6 }); }

function build(s, r) {
  const H = V.HULLS[s], R = RAD[s] + r[1] * .022, root = new T.Group(), n = V.engines(r), out = { root, R, slot: [], noz: [], s, r: r.slice() };
  const mk = (y) => { const g = new T.Group(); g.position.y = y; root.add(g); return g; };
  const RS = R * 1.04, L1 = 2.55, L2 = 1.85, y1 = .62, y2 = y1 + L1 + .12, y3 = y2 + L2 + .12;
  /* перший ступінь */
  const st1 = out.st1 = mk(y1); { const b = new Build(), rr = RS * 1.03;
    b.add(lathe([[rr * .96, 0], [rr, .06], [rr, .5]], 36), H.k).add(lathe([[rr, .5], [rr, .98]], 36), '#f4eee2').add(lathe([[rr, .98], [rr, 1.12]], 36), '#2f74c9').add(lathe([[rr, 1.12], [rr, 1.26]], 36), '#ffd447').add(lathe([[rr, 1.26], [rr, L1 - .22]], 36), '#f4eee2').add(lathe([[rr, L1 - .22], [rr * .99, L1 - .1], [RS * .98, L1]], 36), H.k).add(cyl(rr * .94, rr * .94, .04, 28), '#2b3440', { y: .02 });
    st1.add(mesh(b, skins[s])); const q = new Build().add(cyl(RS * .9, RS * .9, .3, 28), '#232c38', { y: L1 + .06 }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; q.add(box(.05, L1 - .8, .07), '#c8c2b6', { x: Math.cos(a) * rr * 1.005, y: 1.35, z: Math.sin(a) * rr * 1.005, ry: -a }); } for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; q.add(box(.42, .5, .06), H.c, { x: Math.cos(a) * (rr + .18), y: .3, z: Math.sin(a) * (rr + .18), ry: -a }); } st1.add(mesh(q, MF)); const [m, p] = bells(n, RS, -.12, 1.25); st1.add(m); out.noz[0] = p.map(q => [q[0], q[1] + y1, q[2], q[3]]); }
  /* другий ступінь */
  const st2 = out.st2 = mk(y2); { const b = new Build(); b.add(lathe([[RS * .97, 0], [RS, .06], [RS, .3]], 36), H.k).add(lathe([[RS, .3], [RS, L2 - .5]], 36), '#f4eee2').add(lathe([[RS, L2 - .5], [RS, L2 - .32]], 36), H.c).add(lathe([[RS, L2 - .32], [R * .99, L2]], 36), H.k).add(cyl(RS * .92, RS * .92, .04, 28), '#2b3440', { y: .02 }); st2.add(mesh(b, skins[s])); st2.add(mesh(new Build().add(cyl(R * .86, R * .86, .3, 28), '#232c38', { y: L2 + .06 }), MF)); const [m, p] = bells(n, RS, -.1, 1.1); m.visible = false; st2.add(m); st2.bell = m; out.noz[1] = p.map(q => [q[0], q[1] + y2, q[2], q[3]]); }
  /* сам корабель */
  const sh = out.ship = mk(y3), h = 2.75 + r[1] * .05, nl = 1.75 + NOSE[s] + r[0] * .07; out.top = y3 + h + nl; out.y3 = y3; out.mid = out.top / 2; out.len = out.top;
  { const b = new Build(), rn = [.94, 1, .95, .98, 1][V.piece(r[1])]; b.add(lathe([[R * .93, 0], [R * 1.0, .14], [R * 1.03, h * .3], [R * 1.02, h * .62], [R * .97, h * .86], [R * .9, h]], 40), '#000'); sh.add(mesh(b, skins[s])); }
  const add = (i, o) => { o.userData.slot = i; sh.add(o); out.slot[i] = o; return o; };
  /* 0 ковпак */
  { const b = new Build(), k = V.piece(r[0]), c = [H.l, '#fff6e6', H.l, '#e8edf0', '#fff6e6'][k], q = []; for (let i = 0; i <= 12; i++) { const t = i / 12; q.push([R * .9 * Math.pow(Math.max(0, 1 - Math.pow(t, 1.75)), .72), h + nl * t]); }
    b.add(lathe(q, 36), c); const rr = t => R * .9 * Math.pow(Math.max(0, 1 - Math.pow(t, 1.75)), .72); b.add(cyl(.035, .07, .5, 8), H.k, { y: h + nl + .12 }).add(ball(.07, 8, 6), '#ff6a4a', { y: h + nl + .4 });
    b.add(tor(R * .91, .05, 6, 36), H.k, { y: h + .02, rx: PI / 2 }); for (let i = 0; i < r[0]; i++) { const t = .16 + i * .088; b.add(tor(rr(t) + .006, .022, 4, 32), k >= 3 ? '#e08a4a' : H.c, { y: h + nl * t, rx: PI / 2 }); } if (k >= 2) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; b.add(box(.06, .7, .08), H.k, { x: Math.cos(a) * rr(.2) * 1.0, y: h + nl * .2, z: Math.sin(a) * rr(.2), ry: -a, rz: .12 }); }
    add(0, mesh(b, metal)); }
  /* 1 обшивка: панелі */
  { const b = new Build(), k = r[1]; for (let j = 0; j < Math.min(3, Math.ceil(k / 3)); j++) for (let i = 0; i < 8; i++) { const a = (i + (j % 2) * .5) / 8 * TAU, w = .3 + .03 * k; if (Math.abs(Math.sin(a) - 1) < .25) continue; b.add(box(.06, .5, w * R), j % 2 ? '#f0e8da' : H.l, { x: Math.cos(a) * R * 1.02, y: h * .3 + j * .62, z: Math.sin(a) * R * 1.02, ry: -a }); }
    /* ілюмінатор */ const pr = .27 + .02 * s; for (const [a, k2] of [[PI / 2, 1], [PI / 2 + 2.1, .75], [PI / 2 - 2.1, .75]]) { const m4 = new T.Matrix4().makeRotationY(-a + PI / 2).setPosition(Math.cos(a) * R * .985, h * .72, Math.sin(a) * R * .985); b.add(tor(pr * k2, .065, 8, 24), '#e9e2d2', { m: m4 }); } add(1, mesh(b, metal)); const g = new Build(); for (const [a, k2] of [[PI / 2, 1], [PI / 2 + 2.1, .75], [PI / 2 - 2.1, .75]]) g.add(ball(pr * k2, 18, 10), '#1c4d63', { x: Math.cos(a) * R * .97, y: h * .72, z: Math.sin(a) * R * .97, ry: -a + PI / 2, sz: .3 }); sh.add(mesh(g, glass)); }
  /* 2 двигун */
  { const [m, p] = bells(n, R, -.1, 1 + r[2] * .02); m.visible = false; sh.bell = m; add(2, new T.Group().add(m)); out.noz[2] = p.map(q => [q[0], q[1] + y3, q[2], q[3]]); }
  /* 3, 4 баки */
  for (const j of [0, 1]) { const k = r[3 + j], sd = j ? 1 : -1, b = new Build(); if (k > 0) { const tr = .2 + .032 * k, tl = .75 + .13 * k, dbl = k >= 7, zs = dbl ? [-.42, .42] : [0]; for (const z of zs) { const x = sd * (Math.sqrt(Math.max(.1, R * R - z * z)) + tr * .92), y = h * .42; b.add(cyl(tr, tr, tl, 18), '#f4eee2', { x, y, z }).add(ball(tr, 18, 8), H.c, { x, y: y + tl / 2, z, sy: 1.25 }).add(ball(tr, 18, 8), H.k, { x, y: y - tl / 2, z, sy: .8 }); for (let i = 0; i < Math.min(4, 1 + (k >> 1)); i++) b.add(tor(tr * 1.02, .025, 4, 18), H.c, { x, y: y - tl * .36 + i * tl * .24, z, rx: PI / 2 }); b.add(box(.34, .09, .12), H.k, { x: x - sd * tr, y: y + tl * .3, z }).add(box(.34, .09, .12), H.k, { x: x - sd * tr, y: y - tl * .3, z }).add(cyl(.05, .09, .22, 8), '#6d7682', { x, y: y - tl / 2 - tr * .8 - .08, z }); } } add(3 + j, mesh(b, M)); }
  /* 5, 6 закрилки */
  for (const j of [0, 1]) { const k = r[5 + j], sd = j ? 1 : -1, b = new Build(); if (k > 0) { const w = .6 + .15 * k, hh = 1.15 + .09 * k, sw = .28 + .05 * k, g = finShape(w, hh, sw), x = sd * R * .95; b.add(g, H.c, { x, y: .08, z: -.05, sx: sd }).add(finShape(w * .62, hh * .7, sw * .5), H.k, { x, y: .12, z: -.075, sx: sd, sz: 1.6 }).add(box(.09, .46, .16), H.l, { x: x + sd * w, y: -sw - .04 }); if (k >= 5) b.add(box(.12, .5, .22), '#f4eee2', { x: x + sd * w, y: -sw + .04 }).add(cyl(.05, .08, .5, 8), '#6d7682', { x: x + sd * w, y: -sw - .35 }); if (k >= 7) for (const z of [-1, 1]) b.add(finShape(w * .6, hh * .7, sw * .6), H.c, { x: sd * R * .7, y: .1, z: z * R * .62, ry: -sd * z * .75, sx: sd }); for (let i = 0; i < Math.min(5, k); i++) b.add(box(.03, .26, .15), H.l, { x: x + sd * w * (.28 + i * .12), y: hh * .28 - i * .13, z: 0, rz: sd * .5 }); } add(5 + j, mesh(b, M)); }
  /* 7 теплопояс */
  { const k = r[7], b = new Build(); if (k > 0) { const rows = k >= 5 ? 2 : 1, nn = 18; for (let q = 0; q < rows; q++) { b.add(cyl(R * 1.05, R * 1.05, .2 + .02 * k, 36, true), '#2b3344', { y: h * .16 + q * .34 }); if (k >= 3) for (let i = 0; i < nn; i++) { const a = i / nn * TAU; b.add(box(.05, .15 + .012 * k, R * .24), i % 2 ? '#3b465c' : '#e08a4a', { x: Math.cos(a) * R * 1.06, y: h * .16 + q * .34, z: Math.sin(a) * R * 1.06, ry: -a }); } } } add(7, mesh(b, MF)); }
  /* 8 балансир */
  { const k = r[8], b = new Build(); if (k > 0) { const rr = R * (1.12 + .035 * k); b.add(tor(rr, .05 + .004 * k, 6, 40), '#f4eee2', { y: .05, rx: PI / 2 }); if (k >= 3) b.add(tor(rr * .99, .035, 6, 40), H.c, { y: -.1, rx: PI / 2 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + PI / 8; b.add(box(rr - R + .08, .06, .06), H.k, { x: Math.cos(a) * (rr + R) / 2, y: .05, z: Math.sin(a) * (rr + R) / 2, ry: -a }); if (i < k) b.add(ball(.06, 8, 6), '#7ff0dd', { x: Math.cos(a) * (rr + .05), y: .06, z: Math.sin(a) * (rr + .05) }); } } add(8, mesh(b, M)); }
  return out;
}

/* ---------- полум'я ---------- */
const flameMat = new T.ShaderMaterial({ uniforms: { uT: U.uT, uN: U.uN, uP: { value: 1 }, uK: U.uK }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation,
  vertexShader: `varying vec2 vU; varying float vF; uniform float uT,uP,uK; void main(){ vU=uv; vec3 p=position; float t=1.-uv.y; float w=mix(.55+.75*sin(min(t*3.4,1.57))-t*1.05,.7+t*3.2,uK); p.xz*=max(w,.02)*(1.+.07*sin(t*22.-uT*46.)); vec4 q=modelViewMatrix*vec4(p,1.); vF=abs(dot(normalize(normalMatrix*vec3(normal.x,0.,normal.z)),normalize(-q.xyz))); gl_Position=projectionMatrix*q; }`,
  fragmentShader: `varying vec2 vU; varying float vF; uniform float uT,uP,uK; uniform sampler2D uN; void main(){ float t=1.-vU.y; float n=texture2D(uN,vec2(vU.x*1.,t*.55-uT*2.4)).b; float a=smoothstep(1.,.25,t+(n-.5)*.75)*smoothstep(0.,.75,vF); a*=mix(1.,.42*(1.-t),uK)*uP; float co=pow(vF,1.6)*(1.-t*.95); vec3 c=mix(vec3(1.,.34,.10),vec3(1.,.72,.30),smoothstep(.15,.6,co)); c=mix(c,vec3(1.,.97,.86),smoothstep(.5,.95,co)); c=mix(c,vec3(.52,.68,1.)+co*.5,uK*.62); float dm=.5+.5*sin(t*30.-1.); c+=vec3(.5,.35,.2)*dm*step(t,.5)*co*(1.-uK)*.6; gl_FragColor=vec4(c*a,a*.35); }` });
const flameGeo = new T.CylinderGeometry(1, 1, 1, 20, 22, true); flameGeo.translate(0, -.5, 0);
function flames() { const g = new T.Group(); g.f = []; for (let i = 0; i < 4; i++) { const m = new T.Mesh(flameGeo, flameMat); m.renderOrder = 9; m.visible = false; g.add(m); g.f.push(m); } g.h = W.halo('#ffb36a', 9, 1); g.add(g.h);
  g.set = (noz, pw, k, t) => { g.visible = pw > .01; flameMat.uniforms.uP.value = Math.min(1, pw * 1.3); let x = 0, y = 0, z = 0; g.f.forEach((m, i) => { const q = noz[i]; m.visible = !!q; if (!q) return; m.position.set(q[0], q[1] + .1, q[2]); const w = q[3] * .62; m.scale.set(w, (4.6 + 2.6 * k + Math.sin(t * 51 + i * 2) * .35) * pw * (.55 + q[3] * .6), w); x += q[0]; y += q[1]; z += q[2]; }); g.h.position.set(x / noz.length, y / noz.length - .7, z / noz.length + .4); g.h.scale.setScalar((7.5 + Math.sin(t * 43) * .5) * pw * (1 - .3 * k)); hot.value = lerp(hot.value, pw, .06); };
  return g; }
/* ---------- парашут ---------- */
function chute(s) { const H = V.HULLS[s], b = new Build(), C = [H.c, '#fff3df']; b.add(new T.SphereGeometry(2.7, 32, 10, 0, TAU, 0, PI * .46), '#fff', { y: 0, sy: .78, f: (x, y, z) => C[Math.floor((Math.atan2(z, x) / TAU + .5 + .002) * 16) % 2] }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = Math.cos(a) * 2.68, z = Math.sin(a) * 2.68, l = Math.hypot(2.68, 4.1), m4 = new T.Matrix4().makeBasis(V3(1, 0, 0), V3(-x, -4.1, -z).normalize(), V3(0, 0, 1)); b.add(cyl(.018, .018, l, 3), '#f4eee2', { x: x / 2, y: .27 - 2.05, z: z / 2, m: new T.Matrix4(), rz: Math.atan2(x, 4.1) * -1, rx: Math.atan2(z, 4.1) }); } return mesh(b, MD); }
window.VR = { build, flames, chute, hot, RAD };
})();

'use strict';
/* Місцевість локації: рельєф, поля, дорога, дерева, хати, лінія оборони, світло за часом доби.
   Розкладка клітинок (hs) та сама, що й на 2D-карті. Правила про рельєф не знають, він лише для очей. */
const CELL = 200, CM = CELL * K, CI0 = -8, CNI = 16;
/* Вигляд локацій. Правила беруть свої дані з LOCS, тут лише те, що видно:
   grass, road, chalk (частка крейди на схилах), hill (висота пагорбів обабіч), rw (півширини дороги, м), paved, snow, rain, flakes, night, city;
   forest / inner: ліс обабіч і дерева в полі [вид, вага]; houses: хати; side: стовпи; marks: [вид, x, метри від старту, поворот, розмір] поза смугою бою;
   boards: щити; cols: дими на обрії [x, метри, розмір]; steam: пара */
const Pal = (top, hor, glow, az, el, light, li, sky, ground, ai, fog, cloud) => ({ top: rgb(top), hor: rgb(hor), glow: rgb(glow), sun: [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)], light: rgb(light), li: [li], sky: rgb(sky), ground: rgb(ground), ai: [ai], fog: [fog], cloud: [cloud] });
const BASE = { chalk: 0, hill: 1, rw: 5.75, paved: 0, snow: 0, rain: 0, flakes: 0, night: 0, city: 0, belt: 'poplar', houseK: 2, treeK: 7, side: ['pole', 38, 8.4], marks: [], boards: [], cols: [], steam: [] };
const COLS = [[-118, 120, 1], [104, 205, 1.2], [-96, 330, .9], [122, 430, 1.3], [-112, 560, 1.1], [98, 690, 1.3], [-70, 800, 1.2]];
const LOOK = [
  { // Вовчанськ: осінній степ, крейдяні схили, розбите місто на старті
    grass: [0x97924e, 0x8a8a48, 0xa99c56, 0x7f8446], chalk: .55, road: 0x8a7552, cols: COLS, forest: [['pine', 62], ['oak', 23], ['burnt', 8], ['bush', 7]], inner: [['oak', 34], ['burnt', 16], ['bush', 30], ['poplar', 20]], houses: ['ruin', 'ruin', 'ruin', 'hut', 'hut'],
    pal: [[0, Pal(0x6c92bd, 0xf5d3ac, 0xffb163, 1.62, .34, 0xffcf9a, 1.12, 0xbcc6e0, 0x8d7660, .62, .0056, .5)], [.42, Pal(0x4286c4, 0xe6dfc6, 0xffe2a0, 1.75, .6, 0xffecc6, 1.12, 0xbdd4ec, 0x94845f, .6, .0056, .42)], [.82, Pal(0x5f7ba6, 0xf3c188, 0xff9a48, 1.3, .32, 0xffd2a0, 1.16, 0xbcc4de, 0x92765a, .66, .0056, .55)], [1.02, Pal(0x5f80b4, 0xf8c594, 0xff9450, 1.25, .33, 0xffc692, 1.2, 0xbfc0dc, 0x947058, .68, .0056, .62)]]
  }, { // Шебекіно: ясний полудень, високі крейдяні кручі, елеватори серед полів
    grass: [0xa3a552, 0x929c4b, 0xb5ab5c, 0x869448], chalk: 1, hill: 1.55, road: 0x9a8a68, forest: [['oak', 40], ['birch', 30], ['pine', 18], ['bush', 12]], inner: [['oak', 30], ['birch', 30], ['bush', 30], ['burnt', 10]], belt: 'birch', houses: ['brick', 'hut', 'ruin', 'shed'],
    marks: [['silo', -104, 170, 1.4, 1], ['silo', 112, 420, -1.5, 1.1], ['wtower', 86, 90, 0, 1], ['wtower', -84, 330, 0, 1], ['wtower', 84, 560, 0, 1], ['factory', -112, 520, 1.5, .8]], cols: [[-120, 260, 1], [118, 520, 1.2], [-104, 700, 1.3]],
    pal: [[0, Pal(0x4b90d2, 0xdcebec, 0xffe9b4, 1.7, .72, 0xfff0d0, 1.14, 0xc0daf4, 0x97906c, .62, .0046, .34)], [.55, Pal(0x3f86cc, 0xe4e6d2, 0xffe2a0, 1.5, .6, 0xffecc4, 1.14, 0xbcd6f0, 0x968a66, .62, .0048, .42)], [1.02, Pal(0x4f82ba, 0xf0dcb0, 0xffc46c, 1.25, .38, 0xffd8a0, 1.14, 0xbccbe4, 0x907a5a, .64, .0054, .6)]]
  }, { // Курськ: дощ, чорнозем, асфальт, градирні атомної станції на обрії
    grass: [0x7f8a48, 0x6f7e42, 0x8c8f50, 0x66743f], road: 0x5a5b60, paved: 1, rain: 1, forest: [['oak', 38], ['poplar', 24], ['pine', 24], ['bush', 14]], inner: [['oak', 30], ['poplar', 24], ['bush', 30], ['burnt', 16]], houses: ['brick', 'brick', 'hut', 'shed', 'ruin'], side: ['pole', 34, 8.8],
    marks: [['cooler', 106, 285, 0, 1.15], ['cooler', 150, 325, 0, 1.15], ['reactor', 122, 390, -1.35, 1], ['wtower', 86, 140, 0, 1], ['silo', -108, 300, 1.4, 1], ['wtower', 88, 600, 0, 1]], steam: [[106, 285, 44], [150, 325, 44]], pylons: 62, cols: [[118, 240, 1.1], [104, 560, 1.4]],
    pal: [[0, Pal(0x5c6e7c, 0xa7b2b4, 0xb8c0be, 1.6, .85, 0xd2dbdc, .62, 0xb4c1c8, 0x6f6d5e, .84, .0074, 1)], [.55, Pal(0x4d5c6b, 0x98a4a8, 0xa4aeb0, 1.5, .8, 0xc4d0d6, .55, 0xa8b6c0, 0x66645a, .86, .0084, 1)], [1.02, Pal(0x4a5768, 0xb79e8c, 0xe09a62, 1.2, .3, 0xffc794, .72, 0xa9aebc, 0x6b5f54, .82, .0078, 1)]]
  }, { // Орел: туманний світанок у березовому лісі
    grass: [0x8b9a4e, 0x7c8d47, 0x9ba355, 0x71824a], hill: .7, road: 0x5f5f5e, paved: 1, forest: [['birch', 62], ['pine', 24], ['bush', 14]], inner: [['birch', 62], ['bush', 24], ['pine', 14]], belt: 'birch', treeK: 9, houses: ['izba', 'izba', 'izba', 'brick', 'shed'], side: ['pole', 38, 8.8],
    marks: [['wtower', -85, 110, 0, 1], ['wtower', 86, 380, 0, 1], ['silo', -108, 600, 1.5, 1]], cols: [[112, 330, 1], [-108, 480, 1.1], [94, 720, 1.3]],
    pal: [[0, Pal(0x8aa3cc, 0xf6dfcb, 0xffcf98, 1.75, .24, 0xffdcb0, .98, 0xcdd4ea, 0x8f886c, .72, .0106, .4)], [.4, Pal(0x6c9ad0, 0xf0e4cc, 0xffdfa4, 1.65, .42, 0xffe6be, 1.08, 0xc8d8ee, 0x908a68, .66, .0076, .45)], [1.02, Pal(0x5689c2, 0xeedcb2, 0xffce7c, 1.35, .42, 0xffdfa8, 1.14, 0xbfcfe6, 0x90805c, .64, .0056, .6)]]
  }, { // Тула: промисловий захід сонця, цехи, труби, контейнери і великий самовар
    grass: [0x8c8650, 0x7f7a4a, 0x988c56, 0x75724a], hill: .45, road: 0x57575a, paved: 1, forest: [['oak', 44], ['poplar', 30], ['bush', 16], ['burnt', 10]], inner: [['bush', 40], ['burnt', 30], ['oak', 30]], houses: ['shed', 'contA', 'contB', 'brick', 'contA', 'shed'], houseK: 2.4, side: ['lampost', 34, 8.9],
    marks: [['samovar', 88, 40, -.5, 1.5], ...[[-106, 70], [110, 150], [-110, 250], [106, 330], [-108, 430], [112, 520], [-106, 610]].flatMap(([x, d], i) => [['factory', x, d, x > 0 ? -1.55 : 1.55, 1], ['chimney', x * .9, d + 26, 0, 1 + (i % 3) * .12], ['chimney', x * 1.06, d - 24, 0, .85]])], cols: [[-95.4, 96, 1.1, 30], [99, 176, 1.1, 30], [-99, 276, 1.1, 30], [95.4, 356, 1.1, 30], [-97, 456, 1.1, 30], [100.8, 546, 1.1, 30], [118, 700, 1.4]],
    pal: [[0, Pal(0x5a66a4, 0xffb070, 0xff7a34, 1.35, .3, 0xffb878, 1.16, 0xb4a8cc, 0x84604f, .66, .0058, .55)], [.55, Pal(0x4a4f8c, 0xff955a, 0xff6428, 1.2, .2, 0xffa262, 1.14, 0xa796c0, 0x7a5450, .7, .0062, .6)], [1.02, Pal(0x323870, 0xd4705c, 0xff5a30, 1.1, .2, 0xff9468, .92, 0x8f86b8, 0x5f4a54, .78, .0066, .6)]]
  }, { // Серпухів: перший сніг у сосновому лісі
    grass: [0x8a8c5c, 0x7c8258, 0x969466, 0x70785a], hill: 1.15, road: 0x5b5d62, paved: 1, snow: 1, flakes: 1, forest: [['pine', 80], ['birch', 14], ['burnt', 6]], inner: [['pine', 60], ['birch', 22], ['bush', 18]], belt: 'pine', treeK: 8, houses: ['izba', 'izba', 'brick', 'shed', 'izba'], side: ['pole', 36, 8.9],
    marks: [['wtower', 86, 120, 0, 1], ['wtower', -86, 440, 0, 1], ['factory', 112, 620, -1.5, .8]], cols: [[-112, 260, 1], [108, 480, 1.2], [-98, 700, 1.3]],
    pal: [[0, Pal(0x7fa8d4, 0xe6edf3, 0xffeccc, 1.6, .42, 0xfff0d8, .92, 0xcddcf0, 0x9aa2ae, .62, .006, .7)], [.55, Pal(0x7390b4, 0xd6dfe6, 0xeadfcc, 1.5, .4, 0xf2e8da, .74, 0xc2d0e2, 0x949ca8, .7, .0078, 1)], [1.02, Pal(0x6684b8, 0xf0cdb4, 0xffa468, 1.2, .26, 0xffcb9c, .95, 0xbcc6e4, 0x948c98, .64, .0066, .7)]]
  }, { // Москва · МКАД: ніч, ліхтарі, панельні квартали, хмарочоси на обрії
    grass: [0x5f6a52, 0x566049, 0x68705a, 0x4f5a48], hill: .1, road: 0x4b4d55, rw: 9.4, paved: 1, flakes: .5, snow: .28, night: 1, city: 1, forest: [['bush', 60], ['birch', 40]], inner: [['bush', 50], ['birch', 30], ['burnt', 20]], belt: null, houses: ['kiosk', 'contB', 'shed', 'izbaN', 'contA', 'kiosk'], houseK: 1.5, side: ['lampost', 27, 11.4],
    boards: [['МКАД', 60, 1], ['ЦЕНТР 14 км', 210, -1], ['ТВЕРСЬКА', 390, 1]], cols: [[112, 260, 1.2], [-110, 470, 1.3], [104, 640, 1.5]],
    pal: [[0, Pal(0x14204a, 0x4a5c94, 0x8f86b4, 1.6, .75, 0xa9beee, .72, 0x7488c0, 0x454658, .9, .0058, .55)], [.6, Pal(0x101a40, 0x54568c, 0xa88aa8, 1.5, .7, 0xa9b8ea, .7, 0x7280ba, 0x47455a, .9, .006, .6)], [1.02, Pal(0x161a3e, 0x8a5468, 0xff7a4a, 1.3, .6, 0xc6b4dc, .74, 0x7c7cb2, 0x55465a, .9, .0062, .7)]]
  }
].map(q => Object.assign({}, BASE, q));
/* погода поверх вигляду локації: 1 ніч, 2 злива, 3 туман, 4 снігопад */
function wxLook(L, w) {
  const Q = LOOK[L]; if (!w) return Q; const thick = (P, k, t) => P.map(([at, q]) => { const c = {}; for (const i in q) c[i] = q[i].slice(); c.fog[0] *= k; for (const i of ['top', 'hor', 'glow']) for (let j = 0; j < 3; j++) c[i][j] = lerp(c[i][j], t[j], .55); return [at, c]; });
  return Object.assign({}, Q, w === 1 ? { pal: LOOK[6].pal, night: 1 } : w === 2 ? { pal: LOOK[2].pal, rain: 1, flakes: 0 } : w === 3 ? { pal: thick(Q.pal, 2.1, [.78, .8, .82]) } : { pal: LOOK[5].pal, snow: 1, flakes: 1, rain: 0, grass: LOOK[5].grass });
}
/* оборона: від хвилі до хвилі минає день: вечір, ніч, світанок */
const holdLook = w => { const k = Math.max(0, w - 1) % 8; return k < 3 ? 0 : k < 5 ? LOOK[4] : k < 7 ? LOOK[6] : LOOK[3]; };
let curL = 0, curQ = LOOK[0], holdW = -1; const lk = () => curQ, z0L = () => -curL * LEN * K; // нуль метрів поточної локації
const pal = {}; for (const k in LOOK[0].pal[0][1]) pal[k] = LOOK[0].pal[0][1][k].slice();
function palAt(L, p) { if (G.hold && G.hold.w !== holdW) { holdW = G.hold.w; const h = holdLook(holdW); curQ = h ? Object.assign({}, LOOK[L], { pal: h.pal, night: h.night }) : LOOK[L]; } if (G.hold) p = .5; const P = lk().pal; let i = 0; while (i + 2 < P.length && p > P[i + 1][0]) i++; const k = sst(P[i][0], P[i + 1][0], p); for (const q in pal) for (let j = 0; j < pal[q].length; j++) pal[q][j] = lerp(P[i][1][q][j], P[i + 1][1][q][j], k); }
function applyPal() {
  const s = (u, a) => u.value.fromArray(a); s(U.uTop, pal.top); s(U.uHor, pal.hor); s(U.uGlow, pal.glow); s(U.uSun, pal.sun); U.uSun.value.normalize(); U.uFogD.value = pal.fog[0]; U.uCloud.value = pal.cloud[0];
  hemi.color.setRGB(...pal.sky); hemi.groundColor.setRGB(...pal.ground); hemi.intensity = pal.ai[0]; sun.color.setRGB(...pal.light); sun.intensity = pal.li[0];
  U.uAmb.value.fromArray(pal.sky).multiplyScalar(pal.ai[0]); U.uLight.value.fromArray(pal.light).multiplyScalar(pal.li[0]);
}

/* рельєф; RZ і RB — де лежить колія бронепоїзда і на якій висоті */
let RZ = 0, RB = 0; const railMesh = new T3.Mesh(railG, M); railMesh.receiveShadow = true; railMesh.visible = false; scene.add(railMesh);
const roadW = z => roadX(z / K) * K;
function H(x, z) {
  const d = Math.abs(x - roadW(z)), a = Math.abs(x);
  let y = (vn(x * .021 + 60, z * .021 + 900) - .5) * (lk().city ? 1.2 : 3.4) + (vn(x * .09 + 30, z * .09 + 700) - .5) * .7 * sst(lk().rw - .7, lk().rw + 7, d);
  if (a > 76) { const s = x > 0 ? 40 : 90; y += lk().hill * sst(76, 135, a) * (5 + 17 * vn(z * .012 + s, x * .01 + s)) + (vn(x * .07 + s, z * .07 + 500) - .5) * 2.6 * sst(80, 100, a) * Math.min(1, lk().hill * 1.4); }
  if (RZ) { const q = Math.abs(z - RZ); if (q < 17) y = lerp(RB, y, sst(4.5, 17, q)); }
  return y;
}
const gradH = (x, z, out, e = 1.6) => { out[0] = (H(x + e, z) - H(x - e, z)) / (2 * e); out[1] = (H(x, z + e) - H(x, z - e)) / (2 * e); return out; };
const gr = [0, 0];

/* клітинки: тип поля та напрям борозен у текстурі для шейдера */
const cellType = (i, j, L) => { const b = LOCS[L], q = (j + .5) * CELL + (L + 1) * LEN; if (q > 60 && q < 640 && Math.abs(i + .5) < 4) return 0; if (LOOK[L].city) return 0; return hs(i, j, 2) < b.field * .95 ? (hs(i, j, 3) < .36 ? 1 : hs(i, j, 3) < .7 ? 2 : 3) : 0; }; // 1 рілля, 2 стерня, 3 соняхи
const CJ1 = 6; let cellsN = 0;
function buildCells(L) {
  const j0 = -Math.ceil(LEN * (L + 1) / CELL) - 10, n = CJ1 + LEN * -L / CELL - j0; cellsN = n; const d = new Uint8Array(CNI * n * 4);
  for (let j = 0; j < n; j++) for (let i = 0; i < CNI; i++) { const k = (j * CNI + i) * 4, I = i + CI0, J = j + j0; d[k] = cellType(I, J, L) * 60; d[k + 1] = hs(I, J, 3) < .5 ? 0 : 255; d[k + 2] = hs(I, J, 1) * 255; d[k + 3] = 255; }
  if (U.uCells.value) U.uCells.value.dispose(); const t = new T3.DataTexture(d, CNI, n, T3.RGBAFormat); t.magFilter = t.minFilter = T3.NearestFilter; t.needsUpdate = true; U.uCells.value = t; U.uCells.j0 = j0;
  groundU.uC.value.set(CI0, j0, CNI, n);
}
const groundU = { uC: { value: new T3.Vector4() }, uRoad: { value: V3() }, uGate: { value: 0 }, uRW: { value: 5.75 }, uPaved: { value: 0 }, uWet: { value: 0 } };
const MG = wmat({}, '', `
 { vec2 p=vWp.xz; float sy=p.y*8.; float rx=(70.*sin(sy/900.)+35.*sin(sy/310.+1.))*.125; float nf=texture2D(uN,p*.11).r, nm=texture2D(uN,p*.021).g, nb=texture2D(uN,p*.006).b;
  vec3 c=diffuseColor.rgb*(.78+.3*nm+.2*(nf-.5)); c=mix(c,c*vec3(1.16,1.02,.8),smoothstep(.45,.7,nb));
  vec2 cq=p/25.; cq+=(vec2(texture2D(uN,p*.03).g,texture2D(uN,p*.03+.4).g)-.5)*.05; vec2 ce=floor(cq); vec4 f=texture2D(uCells,(ce-uC.xy+.5)/uC.zw); float ty=floor(f.r*255./60.+.5); vec2 ed=min(fract(cq),1.-fract(cq)); float em=smoothstep(.0,.05,min(ed.x,ed.y))*step(abs(p.x),100.);
  if(ty>.5){ float u=(f.g>.5?p.x:p.y); float per=ty<1.5?1.5:ty<2.5?.9:1.7; float w=fwidth(u)/per; float st=mix(.5+.5*sin(u*6.2832/per),.5,smoothstep(.25,.7,w)); vec3 q=ty<1.5?mix(vec3(.29,.225,.165),vec3(.45,.36,.26),st):ty<2.5?mix(vec3(.62,.51,.28),vec3(.78,.66,.38),st):mix(vec3(.4,.34,.2),vec3(.55,.48,.27),st); q*=.86+.3*nm+.1*(f.b-.5); c=mix(c,q,em*.92); }
  float ax=abs(p.x-rx); float r1=abs(ax-2.15); float ro=0.,wet=0.;
  if(ax<uRW+5.){ // далі від дороги її візерунок не рахується
  if(uPaved<.5){ float d=ax+(nm-.5)*1.7+(nf-.5)*.8; ro=smoothstep(6.3,5.1,d); vec3 rc=uRoad*(.82+.34*nm+.22*(nf-.5)); rc*=1.-.3*smoothstep(1.,.35,r1+(nf-.5)*.3); rc=mix(rc,c*.95,smoothstep(.9,.3,ax+(nf-.5)*.9)*.55);
   float pud=smoothstep(.61,.66,texture2D(uN,p*.035+.3).g)*smoothstep(1.1,.5,r1); rc=mix(rc,mix(uHor,uTop,.35)*.8,pud*.8); c=mix(c,c*.8+vec3(.03,.02,.0),smoothstep(8.6,6.2,d)*.5); c=mix(c,rc,ro); }
  else { float d=ax+(nf-.5)*.5; float sh=smoothstep(uRW+2.4,uRW+.7,d+(nm-.5)*1.4); c=mix(c,vec3(.47,.42,.35)*(.75+.4*nm+.2*(nf-.5)),sh*.9); ro=smoothstep(uRW+.25,uRW-.05,d+smoothstep(.62,.7,nm)*.7);
   float pt=smoothstep(.6,.63,texture2D(uN,p*vec2(.03,.017)+.7).g); vec3 rc=uRoad*(.86+.2*nm+.16*(nf-.5))*(1.-.16*pt); float ck=abs(texture2D(uN,p*.05+.2).g-.5); rc*=1.-.35*smoothstep(.012,.003,ck);
   float fw=fwidth(ax)+.02, ln=smoothstep(.09+fw,.09,abs(ax-(uRW-.55))); float dz=fract(p.y/6.); float ds2=step(.45,dz)*smoothstep(.09+fw,.09,ax); if(uRW>7.) ds2=max(smoothstep(.09+fw,.09,abs(ax-.28)),step(.45,dz)*smoothstep(.08+fw,.08,abs(ax-4.6))); rc=mix(rc,vec3(.86,.84,.76),max(ln,ds2)*.75*(1.-.5*smoothstep(.5,.7,nm)));
   float ho=smoothstep(.705,.72,texture2D(uN,p*.028+.11).g); rc=mix(rc,mix(vec3(.23,.19,.15),uRoad*.45,step(7.,uRW)),ho*(uRW>7.?.8:1.)); wet=uWet*smoothstep(.5,.62,texture2D(uN,p*.02+.3).g); rc=mix(rc,mix(uHor,uTop,.3)*.86,max(wet*.6,uWet*.16)); c=mix(c,rc,ro); } }
  c*=1.-.14*uWet; if(uSnow>0.){ float sn=uSnow*smoothstep(.34-uSnow*.3,.62-uSnow*.12,nm*.6+nb*.4+.12*(nf-.5)); c=mix(c,vec3(.9,.93,.98)*(.93+.1*nf),sn*(1.-ro*(.45+.4*smoothstep(1.3,.5,r1)))*.95); }
  float g=smoothstep(36.,14.,abs(p.y-uGate)+(nm-.5)*26.); c=mix(c,vec3(.44,.35,.24)*(.72+.45*nm+.2*(nf-.5)),g*.78*(1.-ro));
  diffuseColor.rgb=c; }`, 'ground');
{ const f = MG.onBeforeCompile; MG.onBeforeCompile = sh => { f(sh); Object.assign(sh.uniforms, groundU); sh.fragmentShader = 'uniform vec4 uC; uniform vec3 uRoad; uniform float uGate,uRW,uPaved,uWet;\n' + sh.fragmentShader; }; }

/* смуги землі */
const GROW = 9, GD = 3, GL = GROW * GD, GX = []; { for (let x = -84; x <= 84; x += 3) GX.push(x); for (const d of [89, 95, 103, 113, 126, 142, 165, 200]) { GX.push(d); GX.unshift(-d); } }
const strips = Array.from({ length: 10 }, () => { const n = (GX.length - 1) * GROW * 6, g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T3.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('normal', new T3.BufferAttribute(new Float32Array(n * 3), 3)); const m = new T3.Mesh(g, MG); m.frustumCulled = false; m.receiveShadow = true; m.renderOrder = .3; scene.add(m); return { m, c: null }; });
const CHALK = rgb(0xe9e3d2);
function buildStrip(S, c, L) {
  S.c = c; const P = S.m.geometry.attributes.position.array, C = S.m.geometry.attributes.color.array, G2 = LOOK[L].grass.map(rgb), ck = LOOK[L].chalk, z0 = c * GL, n = GX.length, hh = []; let o = 0;
  for (let r = 0; r <= GROW; r++) for (let i = 0; i < n; i++) { const jx = Math.abs(GX[i]) < 84 ? (h2(i, c * GROW + r) - .5) * 1.1 : 0, z = z0 + r * GD, x = GX[i] + jx; hh.push(x, H(x, z), z); }
  const tri = (a, b, d, q) => { let ax = 0, ay = 0, az = 0; const e = [a * 3, b * 3, d * 3], x0 = hh[e[0]], y0 = hh[e[0] + 1], zz = hh[e[0] + 2]; const ux = hh[e[1]] - x0, uy = hh[e[1] + 1] - y0, uz = hh[e[1] + 2] - zz, wx = hh[e[2]] - x0, wy = hh[e[2] + 1] - y0, wz = hh[e[2] + 2] - zz; ax = uy * wz - uz * wy; ay = uz * wx - ux * wz; az = ux * wy - uy * wx; const sl = ay / Math.hypot(ax, ay, az);
    let col = G2[Math.floor(q * 4) % 4]; if (Math.abs(x0) > 78 && sl < .975 - .06 * vn(x0 * .04 + 5, zz * .03) && vn(x0 * .03 + 9, zz * .02 + 4) < ck) col = mixc(col, CHALK, sst(.985, .93, sl) * .85); const j = .94 + .12 * h2(o, c);
    for (const k of e) { P[o] = hh[k]; P[o + 1] = hh[k + 1]; P[o + 2] = hh[k + 2]; C[o] = col[0] * j; C[o + 1] = col[1] * j; C[o + 2] = col[2] * j; o += 3; } };
  for (let r = 0; r < GROW; r++) for (let i = 0; i + 1 < n; i++) { const a = r * n + i, b = a + 1, d = a + n, e = d + 1, q = h2(i, c * GROW + r + 77); if (h2(i, r + c * 9) < .5) { tri(a, d, b, q); tri(b, d, e, q); } else { tri(a, d, e, q); tri(a, e, b, q); } }
  const g = S.m.geometry; g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true;
}
function updGround(z, L) { const c0 = Math.floor((z + 34) / GL); for (let k = 0; k < strips.length; k++) { const c = c0 - k, S = strips[((c % strips.length) + strips.length) % strips.length]; if (S.c !== c) buildStrip(S, c, L); } }

/* ---------- декор: дерева, хати, стовпи ---------- */
const BIGK = new Set(['wtower', 'silo', 'factory', 'chimney', 'cooler', 'reactor', 'panel', 'tower', 'pylon', 'samovar']);
const dpool = {}; for (const k in DECOR) { const [g, n] = DECOR[k]; dpool[k] = pool(g, k === 'tuft' || k === 'sunfl' || k === 'oak' || k === 'poplar' || k === 'bush' || k === 'birch' ? MSway : /hut|ruin|izba|brick/.test(k) ? MD : BIGK.has(k) ? MBIG : MS, n, k !== 'tuft' && !(LITE && (k === 'sunfl' || BIGK.has(k) && k !== 'pylon'))); }
const LC3 = (r, h, n) => new T3.ConeGeometry(r, h, n, 1, true);
const pineFar = pool(LITE ? model([[LC3(1.6, 2.5, 6), leaf(0x4c6a3c, 0x3f5c38), TR(0, 2.8, 0), .1], [LC3(1.25, 2.3, 5), leaf(0x557544, 0x46643b), TR(0, 4.1, 0, 0, .4), .1], [LC3(.85, 2, 5), leaf(0x5f7f4a, 0x4c6a3c), TR(0, 5.4, 0, 0, .9), .1]]) : DECOR.pine[0], MS, 520, false), birchFar = pool(model([[Cyl(.12, .17, 4, 4, true), 0xe6e2d6, TR(0, 2, 0)], [Ball(1.2, LITE ? 0 : 1), leaf(0xd8b64a, 0xc7a53d, 0xe3c862), TR(0, 5, 0, 0, 0, 0, 1.15, 1.6, 1.15)]]), MS, 380, false), oakFar = pool(model([[Cyl(.16, .26, 2.6, 4, true), bark, TR(0, 1.3, 0)], [Ball(1.75, LITE ? 0 : 1), leaf(0xc98a34, 0xb5702c, 0xd9a545), TR(.1, 3.4, 0, 0, .5, 0, 1.1, .85, 1.1)]]), MS, 260, false), FAR = { pine: pineFar, oak: oakFar, birch: birchFar };
const farPools = [pineFar, oakFar, birchFar]; const FARZ = LITE ? 66 : 110; // далі за цю відстань дерева прості й без тіні
if (LITE) {
  FAR.poplar = pool(model([[Cyl(.13, .2, 1.4, 4, true), bark, TR(0, .7, 0)], [Ball(1, 0), leaf(0xb4a441, 0x97933e, 0xc9ae4a), TR(0, 4.4, 0, 0, 0, 0, 1.02, 3.8, 1.02), .1]]), MS, 110, false);
  FAR.bush = pool(model([[Ball(.8, 0), leaf(0x8d8a44, 0xa88f42, 0x7a7c3c), TR(.15, .42, .05, 0, 0, 0, 1.25, .75, 1.05)]]), MS, 200, false); farPools.push(FAR.poplar, FAR.bush);
}
let rows = new Map(), falling = [], decKey = null, tufKey = null;
/* як падає: 1 валиться, 2 плющиться, 3 розсипається на друзки, 0 стоїть */
const KST = { bush: 2, fence: 2, bale: 2, barrier: 2, hut: 3, ruin: 3, block: 3, izba: 3, izbaN: 3, brick: 3, shed: 3, kiosk: 3, contA: 2, contB: 2, factory: 3, panel: 3, tower: 3, reactor: 3, cooler: 3, silo: 3 }; for (const k in DECOR) if (KST[k] === undefined) KST[k] = 1;
const RAD = { birch: .8, izba: 3.2, izbaN: 3.2, brick: 3.2, shed: 2.8, kiosk: 2.6, contA: 2.8, contB: 2.8, lampost: .6, barrier: 1.4, samovar: 5, pylon: 1.6, wtower: 1.6, silo: 12, factory: 15, chimney: 2, cooler: 17, reactor: 18, panel: 11, tower: 9, oak: 1, poplar: .9, pine: 1, burnt: .7, bush: .9, hut: 3.2, ruin: 3.2, block: 8, bale: 1.2, pole: .6, fence: 1.6 };
function item(k, x, z, r = 0, s = 1) { if (RZ && Math.abs(z - RZ) < 3.2 + Math.min(RAD[k] || 1, 7)) return { y: 0 }; const j = Math.floor(z / CM); if (!rows.has(j)) rows.set(j, []); const it = { k, x, z, r, s, y: H(x, z), st: 0, t: 0, fa: 0, m: null, i: -1 }; rows.get(j).push(it); return it; }
function buildDecor(L) {
  rows = new Map(); falling = []; decKey = tufKey = null; const b = LOCS[L], j0 = -(L + 1) * LEN / CELL, j1 = -L * LEN / CELL + 3;
  const Q = lk(), wpick = (A, q) => { let t = 0; for (const e of A) t += e[1]; q *= t; for (const e of A) if ((q -= e[1]) <= 0) return e[0]; return A[0][0]; }, RD = Q.rw * 8 + 40;
  for (let j = j0 - 7; j < j1; j++) for (let i = -8; i < 8; i++) {
    const px = i * CELL, py = j * CELL, forest = Math.abs(px + CELL / 2) >= 600, far = Math.abs(px + CELL / 2) >= 800, ty = cellType(i, j, L), gate = Math.abs(py + CELL / 2 + (L + 1) * LEN - 350) < 420;
    const nt = forest ? (Q.city ? 2 : far ? 8 : 11) : Math.floor(hs(i, j, 4) * b.trees * Q.treeK) + (ty ? 0 : hs(i, j, 5) < .4 ? 2 : 1);
    for (let k = 0; k < nt; k++) { const tx = px + hs(i, j, 20 + k) * CELL, tz = py + hs(i, j, 40 + k) * CELL; if (!forest && (Math.abs(tx - roadX(tz)) < RD || gate && hs(i, j, 50 + k) < .7)) continue; const q = hs(i, j, 60 + k), s = .8 + hs(i, j, 80 + k) * .55;
      const X = tx * K, Zz = tz * K; if (forest && Q.marks.some(m => Math.hypot(m[1] - X, z0L() - m[2] - Zz) < RAD[m[0]] * m[4] + 2)) continue; item(forest ? wpick(Q.forest, q) : gate ? (Q.snow ? 'burnt' : 'burnt') : wpick(Q.inner, q), X, Zz, q * 9, s); }
    if (Q.city && forest) { // панельні квартали впритул до смуги бою
      const near = Math.abs(px + CELL / 2) < 700; if (hs(i, j, 30) < (near ? .8 : .62)) { const sd = px < 0 ? -1 : 1; item(hs(i, j, 31) < (near ? .62 : .3) ? 'panel' : 'tower', px * K + (near ? sd > 0 ? 17 : 8 : 12.5), py * K + 12.5 + (hs(i, j, 32) - .5) * 5, sd > 0 ? -PI / 2 : PI / 2, .92 + hs(i, j, 33) * .3); } }
    if (!forest && hs(i, j, 6) < b.house * .4 * Q.houseK && !gate) { const hx = px + 40 + hs(i, j, 12) * (CELL - 80), hy = py + 40 + hs(i, j, 13) * (CELL - 80); if (Math.abs(hx - roadX(hy)) > RD + 10) { const kd = Q.houses[Math.floor(hs(i, j, 14) * Q.houses.length)], home = /hut|ruin|izba|brick/.test(kd), x = hx * K, z = hy * K, a = (hs(i, j, 15) - .5) * .8 + (x > roadW(z) ? -PI / 2 : PI / 2); item(kd, x, z, a, 1); if (home) { for (let q = 0; q < 3; q++) item('fence', x - Math.sin(a) * -4.6 + Math.cos(a) * (q - 1) * 3.7, z + Math.cos(a) * 4.6 + Math.sin(a) * (1 - q) * 3.7, a); item(wpick(Q.inner, hs(i, j, 16)), x + 5, z + 3.4, 0, 1.1); } else if (hs(i, j, 17) < .6) item(/cont/.test(kd) ? (kd === 'contA' ? 'contB' : 'contA') : 'barrier', x + 4.5, z + 4.5, a + .5, 1); } }
    if (!forest && ty === 2) for (let k = 0; k < 3; k++) { const x = (px + 20 + hs(i, j, 90 + k) * 160), z = py + 20 + hs(i, j, 94 + k) * 160; if (Math.abs(x - roadX(z)) > RD) item('bale', x * K, z * K, hs(i, j, 97 + k) * 6); }
  }
  // лісосмуги впоперек поля: ряд дерев із проломами
  if (Q.belt) for (let j = j0 + 6; j < j1 - 4; j += 5) { const z = (j + hs(j, 3, 7)) * CM, sd = hs(j, 1, 9) < .5 ? -1 : 1; for (let x = Q.rw + 6.3; x < 72; x += 3.6) { if (hs(j, Math.round(x * 5), 8) < .3) continue; const X = sd * x + roadW(z); if (Math.abs(X) < 74) item(hs(j, Math.round(x * 5), 6) < .75 ? Q.belt : 'burnt', X, z + (hs(j, Math.round(x), 4) - .5) * 2, x, .75 + hs(j, Math.round(x * 3), 2) * .5); } }
  { const [k, d, off] = Q.side; let n = 0; for (let z = j1 * CM; z > (j0 - 2) * CM; z -= d) { item(k, roadW(z) + off, z, k === 'lampost' ? 0 : (h2(z, 3) - .5) * .3, 1); if (Q.city) item(k, roadW(z - d / 2) - off, z - d / 2, PI, 1); if (Q.city && ++n % 2) for (const q of [0, 4.2]) item('barrier', roadW(z - q) + (n % 4 === 1 ? 1 : -1) * (Q.rw + 3.6), z - q, 0, 1); } }
  for (const [k, x, d, r, s] of Q.marks) item(k, x, z0L() - d, r, s).y -= RAD[k] > 5 ? .8 : .2;
  if (Q.pylons) for (let d = -20; d < 1150; d += Q.pylons) item('pylon', 47 + Math.sin(d) * 2, z0L() - d, 0, 1);
  if (L === 0) { // розбиті квартали Вовчанська
    for (const [x, z, r] of [[34, -26, -1.45], [-36, -44, 1.6], [52, -78, -1.7], [-48, -96, 1.4], [30, -122, -1.5], [-31, -4, 1.62], [58, -8, -1.6]]) item('block', x, z, r, 1);
    for (const [x, z, r] of [[17, 2, -1.5], [-18, -22, 1.6], [16, -58, -1.6], [-17, -72, 1.5], [18, -92, -1.4], [-19, -120, 1.7], [-17, 14, 1.5]]) { item(h2(z, x) < .7 ? 'ruin' : 'hut', x + roadW(z), z, r); for (let q = 0; q < 2; q++) item('fence', x * .66 + roadW(z), z - 1.8 + q * 3.7, PI / 2); }
  }
}
function matOf(it, out) {
  let tilt = 0, sy = it.s, sx = it.s, y = it.y - .1; const k = it.t;
  if (it.st === 1) { const e = k * k; tilt = e * 1.45; }
  if (it.st === 2) { sy = it.s * lerp(1, .16, k); sx = it.s * lerp(1, 1.18, k); }
  if (it.st === 3) { sy = it.s * lerp(1, .12, k * k); y -= k * .5; }
  if (tilt) { eu.set(Math.cos(it.fa) * tilt, 0, -Math.sin(it.fa) * tilt); qt.setFromEuler(eu); eu.set(0, it.r, 0); qt.multiply(qb.setFromEuler(eu)); } else { eu.set(0, it.r, 0); qt.setFromEuler(eu); }
  return out.compose(v1.set(it.x, y, it.z), qt, v2.set(sx, sy, sx));
}
const qb = new T3.Quaternion();
function updDecor(z) {
  const key = Math.floor(z / 12.5);
  if (key !== decKey) {
    decKey = key; for (const k in dpool) if (k !== 'tuft' && k !== 'sunfl') dpool[k].count = 0; for (const m of farPools) m.count = 0;
    for (let j = Math.floor((z + 36) / CM); j >= Math.floor((z - (lk().city || lk().marks.length ? 390 : 165)) / CM); j--) { const R = rows.get(j); if (R) for (const it of R) { if (it.z < z - 175 && (!BIGK.has(it.k) || it.z < z - (it.k === 'chimney' || it.k === 'cooler' ? 340 : 215))) continue; const far = Math.abs(it.x) > 84 || it.z < z - FARZ; const m = it.gone ? dpool.rubble : far && FAR[it.k] || dpool[it.k]; it.m = m; it.i = m.count; if (m.count < m.instanceMatrix.count) m.setMatrixAt(m.count++, matOf(it, m4)); else it.i = -1; } }
    for (const k in dpool) if (k !== 'tuft' && k !== 'sunfl') dpool[k].instanceMatrix.needsUpdate = true; for (const m of farPools) m.instanceMatrix.needsUpdate = true; for (const k in dpool) dpool[k].visible = dpool[k].count > 0 || k === 'tuft' || k === 'sunfl';
  }
}
let grassK = 1; // частка трави, менша на слабких телефонах
function updGrass(x, z) {
  const S = 2.7, kx = Math.round(x / 6), kz = Math.round(z / 6), key = kx * 9973 + kz; if (key === tufKey) return; tufKey = key; const t = dpool.tuft, f = dpool.sunfl; t.count = f.count = 0; const L = G.loc;
  for (let j = Math.floor((kz * 6 - 62) / S); j <= (kz * 6 + 12) / S; j++) for (let i = Math.floor((kx * 6 - 44) / S); i <= (kx * 6 + 44) / S; i++) {
    const q = h2(i, j), X = (i + h2(i, j + 5e3)) * S, Z = (j + h2(i + 5e3, j)) * S; if (Math.abs(X - roadW(Z)) < lk().rw + 1.5 || Math.abs(X) > 90) continue; const ty = cellType(Math.floor(X / CM), Math.floor(Z / CM), L);
    if (ty === 3 && q < .8) { if (crushed(X, Z)) continue; put(f, m4.compose(v1.set(X, H(X, Z) - .05, Z), qt.setFromEuler(eu.set(0, q * 9, 0)), v2.setScalar(.85 + q * .4))); }
    else if (ty === 0 && q < (lk().city ? .3 : lk().snow ? .45 : .72) * grassK) put(t, m4.compose(v1.set(X, H(X, Z) - .06, Z), qt.setFromEuler(eu.set(0, q * 9, 0)), v2.set(1.2 + q, .8 + h2(i, j + 9e3) * .8, 1.2 + q)));
  }
  t.instanceMatrix.needsUpdate = f.instanceMatrix.needsUpdate = true;
}
const crush = new Map(); const crushed = (x, z) => crush.has(Math.floor(x / 2) * 7919 + Math.floor(z / 2));
function crushAt(x, z) { const L = G.loc; if (cellType(Math.floor(x / CM), Math.floor(z / CM), L) !== 3) return; let nw = false; for (const [a, b] of [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]]) { const k = Math.floor((x + a) / 2) * 7919 + Math.floor((z + b) / 2); if (!crush.has(k)) { crush.set(k, 1); nw = true; } } if (nw) tufKey = null; }
function near(x, z, r, f) { for (let j = Math.floor((z - r) / CM); j <= Math.floor((z + r) / CM); j++) { const R = rows.get(j); if (R) for (const it of R) if (!it.st) { const d = Math.hypot(it.x - x, it.z - z); if (d < r + RAD[it.k]) f(it, d); } } }
function knock(it, dir, slow) {
  it.fa = dir; it.t = 0; const w = it.k; it.st = KST[w] || 1; falling.push(it);
  if (it.st === 3) { const n = w === 'block' ? 16 : 8, R = w === 'block' ? 7 : 3; for (let i = 0; i < n; i++) soft.add({ x: it.x + rnd(-R, R), y: it.y + rnd(.5, w === 'block' ? 6 : 3), z: it.z + rnd(-R, R), vx: rnd(-3, 3), vy: rnd(.5, 2), vz: rnd(-3, 3), r: rnd(1.8, 3.2), l: rnd(1.4, 2.6), c: [.72, .66, .56], a: .6 }); for (let i = 0; i < 8; i++) chunk(it.x + rnd(-2, 2), it.y + 2, it.z + rnd(-2, 2), [.62, .5, .4], 5); return 'house'; }
  if (it.st === 1) for (let i = 0; i < 5; i++) chunk(it.x, it.y + rnd(1, 3), it.z, it.k === 'pine' ? [.3, .42, .24] : KST[it.k] === 1 && /pole|post|pylon|tower|samovar/.test(it.k) ? [.5, .5, .5] : [.7, .5, .22], 3);
  return it.st === 1 ? 'tree' : '';
}
function chunk(x, y, z, c, p = 7) { hard.add({ x, y, z, vx: rnd(-p, p), vy: rnd(p * .5, p * 1.3), vz: rnd(-p, p), g: 16, fl: H(x, z) + .1, dr: .3, r: rnd(.1, .28), r0: .2, l: rnd(.8, 1.6), c, gl: 0 }); }
function blastDecor(x, z, r) { near(x, z, r, (it, d) => { if (RAD[it.k] > 4) return; if ((it.k === 'pole' || it.k === 'lampost' || it.k === 'pylon') && d > r * .7) return; knock(it, Math.atan2(it.x - x, it.z - z)); }); }
function updFall(dt) {
  if (!falling.length) return; const touched = new Set();
  for (const it of falling) { it.t = Math.min(1, it.t + dt * (it.st === 1 ? 1.5 : it.st === 3 ? 1.3 : 4)); if (it.t >= 1 && it.st === 3 && !it.gone) { it.gone = 1; it.st = 9; it.s = it.k === 'block' ? 2.2 : 1; decKey = null; } if (it.i >= 0 && it.m && !it.gone) { it.m.setMatrixAt(it.i, matOf(it, m4)); touched.add(it.m); } }
  for (const m of touched) m.instanceMatrix.needsUpdate = true; falling = falling.filter(i => i.t < 1);
}

/* ---------- лінія оборони, межа, знаки ---------- */
let lineG = null, wireP = null; const wireSeg = model([...Array(5)].map((_, i) => [new T3.TorusGeometry(.62, .035, 3, 9), 0x9a9c93, TR(-1.6 + i * .8, .62, 0, 0, .9 + (i % 2) * 1.2)]).concat([[Cyl(.05, .06, 1.5, 5), 0x4d4438, TR(-2, .7, 0)], [Cyl(.05, .06, 1.5, 5), 0x4d4438, TR(0, .7, .5, .4)]]));
const wires = pool(wireSeg, M, 46);
const trenchG = model([[Box(17, .1, 2.4), 0x2c2218, TR(0, .02, 0)], ...[...Array(18)].flatMap((_, i) => [[Ball(1, 1), i % 2 ? 0x7d6646 : 0x8c7350, TR(-8.5 + i, .05, 1.75, 0, i, 0, .95, .62 + h2(i, 1) * .22, .85), .12], [Ball(1, 1), i % 2 ? 0x74603f : 0x86704c, TR(-8.5 + i, 0, -1.7, 0, i, 0, .95, .5 + h2(i, 2) * .2, .8), .12]]), ...[...Array(17)].map((_, i) => [Box(.92, .3, .46), 0xb39d6c, TR(-8 + i, .74 + h2(i, 3) * .08, 1.35, 0, h2(i, 4) * .3 - .15), .14]), ...[...Array(12)].map((_, i) => [Cyl(.09, .1, 1, 5), 0x5a4735, TR(-7.7 + i * 1.4, .35, .98)])]);
const trenches = pool(trenchG, M, 10);
function textBoard(t, w, h, bg, fg, brd) { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); x.fillStyle = brd || fg; x.fillRect(0, 0, 512, c.height); x.fillStyle = bg; x.fillRect(12, 12, 488, c.height - 24); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = c.height * .62; x.font = `800 ${s}px "Oswald","Arial Narrow",Arial,sans-serif`; while (x.measureText(t).width > 440) { s -= 4; x.font = `800 ${s}px "Oswald","Arial Narrow",Arial,sans-serif`; } x.fillText(t, 256, c.height * .53); const T = new T3.CanvasTexture(c); T.anisotropy = 4; const m = new T3.Mesh(new T3.PlaneGeometry(w, h), wmat({ map: T, vertexColors: false, flatShading: false, emissive: 0x595959, emissiveMap: T }, '', '', 'sign')); m.castShadow = true; return m; }
let signs = null; const skyline = new T3.Mesh(skylineG, wmat({}, '', '', 'sky')); skyline.scale.set(1.7, 1.15, 1.7); skyline.visible = false; scene.add(skyline);
function buildSigns(L) {
  if (signs) scene.remove(signs); signs = new T3.Group();
  const post = (x, z, h) => { const m = new T3.Mesh(model([[Cyl(.09, .1, h, 6), 0x8a8d84, TR(0, h / 2, 0)]]), M); m.position.set(x, H(x, z), z); m.castShadow = true; signs.add(m); return m; };
  const z = -L * LEN * K - 17, x = roadW(z) + lk().rw + 2.6, y = H(x, z); post(x - 1.6, z, 3.2); post(x + 1.6, z, 3); const b = textBoard(LOCS[L].n.split(' · ')[0].toUpperCase(), 4.6, 1.25, '#fbfbf5', '#15171a'); b.position.set(x, y + 2.7, z + .34); b.rotation.set(0, -.12, .05); signs.add(b);
  const gz = -(L + 1) * LEN * K, gx = roadW(gz); for (const s of [-1, 1]) post(gx + s * (lk().rw + 2.2), gz, 7.4); const g = textBoard((L + 1 < NLOC ? LOCS[L + 1].n.split(' · ')[0] : 'Москва · МКАД').toUpperCase(), 11, 2, '#1f5c96', '#ffffff'); g.position.set(gx, H(gx, gz) + 6.6, gz + .3); signs.add(g);
  const bm = new T3.Mesh(model([[Box(lk().rw * 2 + 4.8, .3, .3), 0x8a8d84]]), M); bm.position.set(gx, H(gx, gz) + 7.7, gz); signs.add(bm);
  for (let i = -8; i <= 8; i++) if (i) { const X = gx + i * 9, m = new T3.Mesh(model([...Array(5)].map((_, q) => [Cyl(.13, .13, .4, 7), q % 2 ? 0xf2c94c : 0x2b6fc0, TR(0, .2 + q * .4, 0)])), M); if (Math.abs(X) > 82) continue; m.position.set(X, H(X, gz), gz); m.castShadow = true; signs.add(m); }
  for (const [t, d, sd] of lk().boards) { const Z = z0L() - d, X0 = roadW(Z) + sd * (lk().rw + 7), Y = H(X0, Z); post(X0 - 3, Z, 7); post(X0 + 3, Z, 7); const q = textBoard(t, 9, 2.6, '#1f5c96', '#ffffff'); q.position.set(X0, Y + 6.2, Z + .3); q.rotation.y = -sd * .12; signs.add(q); }
  skyline.visible = !!lk().city;
  scene.add(signs);
}
function syncLine() {
  let t = 0; wires.count = 0; trenches.count = 0;
  for (const o of G.lineObjs) if (o.k === 'trench') { const x = o.x * K, z = o.y * K; put(trenches, m4.compose(v1.set(x, H(x, z), z), qt.identity(), v2.setScalar(1))); }
    else { const z = o.y * K; for (let i = 0; i < 41; i++) { const x = -82 + i * 4.1; if (G.lineBroken && Math.abs(x - roadW(z)) < 11) continue; put(wires, m4.compose(v1.set(x, H(x, z) - .05, z), qt.setFromEuler(eu.set(0, (h2(i, 4) - .5) * .2, 0)), v2.setScalar(1))); } }
  wires.instanceMatrix.needsUpdate = trenches.instanceMatrix.needsUpdate = true;
}
function buildWorld(L) { L = curL = Math.min(L, LOOK.length - 1); curQ = wxLook(L, G.wx); holdW = -1; const Q = lk(); groundU.uRW.value = Q.rw; groundU.uPaved.value = Q.paved; groundU.uWet.value = Q.rain; U.uSnow.value = Q.snow; rainM.visible = Q.rain > 0; snowM.visible = Q.flakes > 0; snowM.geometry.setDrawRange(0, Math.round(snowM.geometry.attributes.position.count * Q.flakes)); RZ = 0; if (railY(L)) { const z = railY(L) * K; RB = H(roadW(z), z) + .15; RZ = z; } railMesh.visible = !!RZ; railMesh.position.set(0, RB, RZ); railMesh.updateMatrixWorld(); buildCells(L); groundU.uRoad.value.fromArray(rgb(LOOK[L].road)); groundU.uGate.value = -(L + 1) * LEN * K + 42; buildDecor(L); crush.clear(); for (const s of strips) s.c = null; buildSigns(L); }

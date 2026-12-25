// ===== [T] PERFORMANS MOTORU =====
// Kural: her karede yalnız görünen şeyin hesabı yapılır; görünen ışık sayısı ve gölgelendirici kümesi sabittir.
const T = GAME.T = { ready: false, js: 0, ara: 16.7, oran: 1, cizim: 0, kalabalik: null, isiklar: [], olcum: { kare: 0, takilma: 0, enUzun: 0 } };
const T_KATMAN = 31; // Bu katmandaki nesne çizilmez. visible'a dokunmadığı için oyunun kendi görünürlük mantığını bozmaz.
const T_AYAR = {
  low:    { dprEn: 1.25, dprAz: .62, uzak: 1150, sis: .00125, isik: 2, insan: 3, insanUzak: 9,  arac: 20, ufak: .013, kalabalik: 95 },
  medium: { dprEn: 1.5,  dprAz: .7,  uzak: 2600, sis: .00062, isik: 4, insan: 5, insanUzak: 14, arac: 28, ufak: .007, kalabalik: 130 },
  high:   { dprEn: 2,    dprAz: .8,  uzak: 4200, sis: .00038, isik: 4, insan: 8, insanUzak: 20, arac: 40, ufak: .004, kalabalik: 160 }
};
const tAyar = () => T_AYAR[GAME.quality] || T_AYAR.medium;

// ---------- 1. Aynı yazıyı tekrar yazmak yeniden yerleşim başlatır; değişmeyeni atla ----------
{ const d = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  Object.defineProperty(Element.prototype, 'textContent', { configurable: true, enumerable: true, get: d.get, set(v) { const f = this.firstChild; if (f && f === this.lastChild && f.nodeType === 3 && f.data === String(v ?? '')) return; d.set.call(this, v); } }); }

// ---------- 2. Sahne ağacı: gizli dallar ve sabit nesneler atlanır ----------
function tMatris(o, zorla) {
  if (o.matrixAutoUpdate) o.updateMatrix();
  if (o.matrixWorldNeedsUpdate || zorla) { if (o.parent === null) o.matrixWorld.copy(o.matrix); else o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix); o.matrixWorldNeedsUpdate = false; zorla = true; }
  const c = o.children; for (let i = 0, n = c.length; i < n; i++) if (c[i].visible) tMatris(c[i], zorla);
}
function tDondur(kok) { kok.updateMatrixWorld(true); kok.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix(); }); }

// ---------- 3. Zaman adımı: kare başına bir adım, yavaş cihazda en çok üç ----------
// Eski sabit 1/60 adım, FPS düşünce bütün dünyayı aynı karede dokuz kez hesaplayıp cihazı kilitliyordu.
Physics.advance = function (dt, fn) {
  const n = Math.min(3, Math.max(1, Math.ceil(dt * 30 - .05))), h = Math.min(1 / 24, Math.max(0, dt) / n); if (h <= 0) return;
  for (let i = 0; i < n; i++) { this.steps++; T.sonAdim = i === n - 1; fn(h); if (gameState.isDead || GAME.cut) break; }
};

// ---------- 4. Gösterge ve mini harita saniyede birkaç kez ----------
const T_HARITA = { x0: -1010, z0: -1010, x1: 2700, z1: 810, k: .6, c: null };
function tHaritaTemel() {
  const H = T_HARITA, c = document.createElement('canvas'); c.width = Math.round((H.x1 - H.x0) * H.k); c.height = Math.round((H.z1 - H.z0) * H.k); const g = c.getContext('2d'); g.scale(H.k, H.k); g.translate(-H.x0, -H.z0);
  g.fillStyle = '#1b6f8f'; g.fillRect(H.x0, H.z0, H.x1 - H.x0, H.z1 - H.z0); const kutu = (q, r, p = 0) => { g.fillStyle = r; g.fillRect(q[0] - p, q[2] - p, q[1] - q[0] + 2 * p, q[3] - q[2] + 2 * p); };
  for (const q of G.land) kutu(q, '#d9c79a', 4); for (const q of F_LAND) kutu(q, '#d9c79a', 4); for (const q of G.land) kutu(q, '#6f8f5c'); for (const q of F_LAND) kutu(q, '#b9b4a4');
  for (const k of R.parks) kutu([k.x - k.w / 2, k.x + k.w / 2, k.z - k.d / 2, k.z + k.d / 2], '#7fa364');
  g.lineJoin = 'round'; for (const c of G.curves) { g.strokeStyle = '#4b5560'; g.lineWidth = c.width; g.beginPath(); c.points.forEach((p, i) => i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z)); g.stroke(); }
  for (const q of [...G.roads, ...fRoads(), [-133, 133, -6.5, 6.5], [-45.5, -32.5, 135, 152], [32.5, 45.5, 135, 152]]) kutu(q, '#4b5560');
  for (const p of F.plots) if (!/kapı önü/.test(p.name)) { g.fillStyle = '#e9e2d0'; g.fillRect(p.x - p.w / 2, p.z - p.d / 2, p.w, p.d); g.strokeStyle = '#8f8874'; g.lineWidth = 1; g.strokeRect(p.x - p.w / 2, p.z - p.d / 2, p.w, p.d); }
  H.c = c;
}
{ const hud = updateHUD; let th = 0, tm = 0;
  updateHUD = function (zorla) { const n = performance.now(); if (zorla !== true && n - th < 140) return; th = n; hud(); };
  drawMinimap = function (zorla) {
    const n = performance.now(); if (zorla !== true && n - tm < (GAME.quality === 'low' ? 100 : 50)) return; if (!mctx || !T.ready) return; tm = n; if ((T.haritaS = (T.haritaS || 0) + 1) % 12 === 1) T.haritaGor = minimapCanvas.getClientRects().length > 0; if (!T.haritaGor) return; const H = T_HARITA; if (!H.c) tHaritaTemel();
    const B2 = 240; if (minimapCanvas.width !== B2) minimapCanvas.width = minimapCanvas.height = B2; const p = gameState.inVehicle ? gameState.inVehicle.mesh.position : osmanPos, sc = T.haritaOlcek = (T.haritaOlcek || .6) + ((gameState.inVehicle || GAME.flight ? .36 : .6) - (T.haritaOlcek || .6)) * .12, c = mctx;
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1b6f8f'; c.fillRect(0, 0, B2, B2); const w = B2 / sc; c.imageSmoothingEnabled = true; c.drawImage(H.c, (p.x - w / 2 - H.x0) * H.k, (p.z - w / 2 - H.z0) * H.k, w * H.k, w * H.k, 0, 0, B2, B2);
    const X = x => B2 / 2 + (x - p.x) * sc, Z = z => B2 / 2 + (z - p.z) * sc, nokta = (x, z, r, renk) => { const a = X(x), b = Z(z); if (a < -9 || a > B2 + 9 || b < -9 || b > B2 + 9) return; c.fillStyle = renk; c.beginPath(); c.arc(a, b, r, 0, 6.3); c.fill(); c.lineWidth = 2; c.strokeStyle = '#0b1f2c'; c.stroke(); };
    c.font = '20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const q of Object.values(B.places)) { if (q.internal || /^(f_|r_park)/.test(q.id)) continue; const a = X(q.x), b = Z(q.z); if (a > 14 && a < B2 - 14 && b > 14 && b < B2 - 14) c.fillText(q.icon, a, b); }
    for (const k of npcs) if (!k.knockedDown && (k.role === 'police' || k.role === 'keko')) nokta(k.mesh.position.x, k.mesh.position.z, 5, k.role === 'police' ? '#1b9aaa' : '#e2553a');
    if (gameState.ownedCar) nokta(gameState.ownedCar.mesh.position.x, gameState.ownedCar.mesh.position.z, 7, '#f2b84b'); if (gameState.activeJob) nokta(gameState.activeJob.x, gameState.activeJob.z, 8, '#f2b84b');
    c.save(); c.scale(2, 2); window.drawMissionBlips?.(c, B2 / 4, B2 / 4, sc / 2); c.restore();
    if (M.waypoint) { let a = X(M.waypoint.x), b = Z(M.waypoint.z); const u = Math.hypot(a - 120, b - 120); if (u > 106) { a = 120 + (a - 120) / u * 106; b = 120 + (b - 120) / u * 106; } c.fillStyle = '#e2553a'; c.beginPath(); c.arc(a, b, 9, 0, 6.3); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); }
    c.save(); c.translate(B2 / 2, B2 / 2); c.rotate(-(gameState.inVehicle ? gameState.inVehicle.heading + Math.PI : gameState.yaw)); c.beginPath(); c.moveTo(0, -15); c.lineTo(10, 11); c.lineTo(0, 5); c.lineTo(-10, 11); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#0b1f2c'; c.stroke(); c.restore();
  }; }

// ---------- 4b. Seyrek işler ----------
tNpcAdim = function (n, dt) { const d = Math.abs(n.mesh.position.x - osmanPos.x) + Math.abs(n.mesh.position.z - osmanPos.z); if (d < 55 || n.role === 'police' || n.knockedDown || n.ragdoll || GAME.missions?.active) return dt; n.tBirik = (n.tBirik || 0) + dt; n.tKare = (n.tKare ?? (T.npcSira = (T.npcSira || 0) + 1) % 3) + 1; if (n.tKare % 3) return 0; const b = Math.min(.12, n.tBirik); n.tBirik = 0; return b; };
{ const kapi = updateDoorB; updateDoorB = function (d, dt) { if (d.elapsed >= .4 && d.tSon === d.targetRot && d.tAcik === d.open) return; kapi(d, dt); if (d.elapsed >= .4) { d.tSon = d.targetRot; d.tAcik = d.open; } else d.tSon = undefined; };
  const gor = updateBVisibility; let t = 0; updateBVisibility = function () { const n = performance.now(); if (n - t < 160 && Math.hypot(osmanPos.x - (T.gx || 0), osmanPos.z - (T.gz || 0)) < 8) return; t = n; T.gx = osmanPos.x; T.gz = osmanPos.z; gor(); };
  const mo = modalOpen; modalOpen = function () { return T.karede ? (T.modal ?? (T.modal = mo())) : mo(); }; }

// ---------- 5. Kalabalık: uzaktaki bütün insanlar tek çizimde, yürüyerek ----------
function tKalabalikKur() {
  const parca = [], q = new THREE.Quaternion(), ekle = (tip, arg, x, y, z, sx, sy, sz, renk, uzuv) => parca.push({ g: cachedGeometry(tip, arg), m: new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz)), renk, uzuv });
  ekle('SphereGeometry', [1, 10, 8], 0, 1.71, 0, .125, .155, .14, 0, 0); ekle('SphereGeometry', [1, 8, 5, 0, 6.29, 0, 1.75], 0, 1.745, -.012, .14, .15, .152, 3, 0); ekle('CylinderGeometry', [.055, .065, .14, 6], 0, 1.55, 0, 1, 1, 1, 0, 0);
  ekle('CylinderGeometry', [.215, .165, .56, 8], 0, 1.2, 0, 1, 1, .62, 1, 0); ekle('SphereGeometry', [1, 8, 5], 0, 1.45, 0, .225, .09, .135, 1, 0); ekle('CylinderGeometry', [.165, .175, .16, 8], 0, .88, 0, 1, 1, .68, 2, 0);
  for (const s of [-1, 1]) { const k = s < 0 ? 1 : 2, b = s < 0 ? 3 : 4;
    ekle('CylinderGeometry', [.062, .05, .32, 6], s * .265, 1.3, 0, 1, 1, 1, 1, k); ekle('CylinderGeometry', [.045, .036, .3, 6], s * .272, 1.0, .015, 1, 1, 1, 0, k); ekle('SphereGeometry', [.05, 6, 5], s * .272, .83, .02, 1, 1.25, .8, 0, k);
    ekle('CylinderGeometry', [.09, .07, .44, 6], s * .1, .63, 0, 1, 1, 1, 2, b); ekle('CylinderGeometry', [.066, .05, .4, 6], s * .1, .24, 0, 1, 1, 1, 2, b); ekle('BoxGeometry', [.1, .075, .25], s * .1, .038, .045, 1, 1, 1, 4, b); }
  let n = 0; const ham = parca.map(p => { const g = (p.g.index ? p.g.toNonIndexed() : p.g.clone()); g.applyMatrix4(p.m); n += g.attributes.position.count; return g; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), tip = new Float32Array(n * 2); let o = 0;
  ham.forEach((g, i) => { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); for (let k = 0; k < g.attributes.position.count; k++) { tip[(o + k) * 2] = parca[i].renk; tip[(o + k) * 2 + 1] = parca[i].uzuv; } o += g.attributes.position.count; g.dispose(); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('tTip', new THREE.BufferAttribute(tip, 2));
  const EN = 160, oz = {}; for (const [ad, b] of [['tTen', 3], ['tUst', 3], ['tAlt', 3], ['tSac', 3], ['tYuru', 2]]) { oz[ad] = new THREE.InstancedBufferAttribute(new Float32Array(EN * b), b).setUsage(THREE.DynamicDrawUsage); geo.setAttribute(ad, oz[ad]); }
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .82 });
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec2 tTip;attribute vec3 tTen;attribute vec3 tUst;attribute vec3 tAlt;attribute vec3 tSac;attribute vec2 tYuru;varying vec3 tRenk;
float tAci(){float a=sin(tYuru.x)*tYuru.y;return tTip.y<.5?0.:tTip.y<1.5?a*.8:tTip.y<2.5?-a*.8:tTip.y<3.5?-a:a;}
vec3 tDon(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=tDon(objectNormal,tAci());')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
{float a=tAci();if(tTip.y>.5){float py=tTip.y<2.5?1.44:.85;transformed.y-=py;transformed=tDon(transformed,a);if(tTip.y>2.5&&position.y<.44){float d=max(0.,-a)*.9;transformed.z-=d*(.44-position.y)*.9;transformed.y+=d*.12;}transformed.y+=py;}transformed.y+=abs(cos(tYuru.x))*tYuru.y*.045;
tRenk=tTip.x<.5?tTen:tTip.x<1.5?tUst:tTip.x<2.5?tAlt:tTip.x<3.5?tSac:vec3(.09,.08,.08);}`);
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying vec3 tRenk;\nvoid main() {').replace('#include <color_fragment>', 'diffuseColor.rgb*=tRenk;\n#include <color_fragment>');
  };
  const m = new THREE.InstancedMesh(geo, mat, EN); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.userData.dynamic = true; m.count = 0; m.name = 'T kalabalık'; m.matrixAutoUpdate = false; scene.add(m);
  // Ayak ve araç altı yumuşak gölge: gerçek gölge haritası kapalıyken nesneler havada durmaz.
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.72)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const gg = new THREE.PlaneGeometry(1, 1); gg.rotateX(-Math.PI / 2);
  const golge = new THREE.InstancedMesh(gg, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: 0x05070c, transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, toneMapped: false }), 128); golge.instanceMatrix.setUsage(THREE.DynamicDrawUsage); golge.frustumCulled = false; golge.userData.dynamic = true; golge.count = 0; golge.renderOrder = 1; golge.matrixAutoUpdate = false; scene.add(golge);
  T.kalabalik = { m, oz, EN, golge, bilgi: new WeakMap() };
}
const tM4 = new THREE.Matrix4(), tV = new THREE.Vector3(), tQ = new THREE.Quaternion(), tS = new THREE.Vector3(), tFr = new THREE.Frustum(), tKure = new THREE.Sphere();
function tKisi(body) {
  let b = T.kalabalik.bilgi.get(body); if (b) return b; const u = body.userData;
  const bul = (r) => { const m = body.children.find(c => c.userData.cloth === r)?.material; return m && !Array.isArray(m) ? m.color : null; };
  b = { faz: (u.id || body.id) % 7, hiz: 0, x: body.position.x, z: body.position.z, ten: u.headGroup?.children.find(o => o.isMesh && o.material?.color && !o.userData.hair)?.material.color || new THREE.Color(0xe0ac69), ust: bul('shirt') || new THREE.Color(0x475569), alt: bul('pants') || new THREE.Color(0x1e293b), sac: u.hairParts?.[0]?.material?.color || new THREE.Color([0x1b1512, 0x3a2618, 0x14110f, 0x5a4230][body.id % 4]) };
  T.kalabalik.bilgi.set(body, b); return b;
}
function tKalabalik(dt) {
  const K = T.kalabalik; if (!K) return; const p = gameState.phase === 'menu' ? camera.position : osmanPos, uz = tAyar().kalabalik; let n = 0, g = 0;
  const golge = (o, w, l, y) => { if (g >= 128) return; tM4.makeRotationY(o.rotation.y); tM4.scale(tS.set(w, 1, l)); tM4.setPosition(o.position.x, y + .035, o.position.z); K.golge.setMatrixAt(g++, tM4); };
  for (const body of GAME.humans || []) {
    if (!body.visible || !body.parent) continue; const d = Math.hypot(body.position.x - p.x, body.position.z - p.z); if (d > uz) continue; const lod = body.userData.lod, uzak = lod?.visible;
    if (uzak && n < K.EN) {
      const b = tKisi(body); { const v = Math.min(9, Math.hypot(body.position.x - b.x, body.position.z - b.z) / Math.max(.004, dt)); b.x = body.position.x; b.z = body.position.z; b.hiz += (v - b.hiz) * Math.min(1, dt * 7); b.faz += dt * (b.hiz * 2.7); }
      tKure.center.set(body.position.x, body.position.y + .9, body.position.z); tKure.radius = 1.3; if (tFr.intersectsSphere(tKure)) {
        K.m.setMatrixAt(n, body.matrixWorld); K.oz.tTen.setXYZ(n, b.ten.r, b.ten.g, b.ten.b); K.oz.tUst.setXYZ(n, b.ust.r, b.ust.g, b.ust.b); K.oz.tAlt.setXYZ(n, b.alt.r, b.alt.g, b.alt.b); K.oz.tSac.setXYZ(n, b.sac.r, b.sac.g, b.sac.b); K.oz.tYuru.setXY(n, b.faz, Math.min(.72, b.hiz * .3)); n++; } }
    if (d < 38 && body.parent === scene && !(gameState.inVehicle && body === getActiveMesh())) golge(body, .95, .85, body === getActiveMesh() ? Math.max(groundHeight(body.position.x, body.position.z), getGroundHeightAt(osmanPos.x, osmanPos.z, osmanPos.y)) : body.position.y);
  }
  if (!renderer.shadowMap.enabled) for (const v of vehicles) { const m = v.mesh; if (!m.visible || m.position.y - groundHeight(m.position.x, m.position.z) > 2) continue; if (Math.hypot(m.position.x - p.x, m.position.z - p.z) < 70) golge(m, v.bicycle || v.pMoto ? 1 : 2.9, v.bicycle || v.pMoto ? 2.3 : 5.6, m.position.y - .02); }
  K.m.count = n; K.golge.count = g; if (n) { K.m.instanceMatrix.needsUpdate = true; for (const k in K.oz) K.oz[k].needsUpdate = true; } if (g) K.golge.instanceMatrix.needsUpdate = true;
}
// Görünmeyen kol ve bacağın pozu hesaplanmaz.
{ const eski = animateHumanBody; animateHumanBody = function (g, ...a) { if (g && g.userData && (g.userData.lod?.visible || !g.visible) && g !== getActiveMesh() && !g.userData.ragdoll) return; return eski(g, ...a); }; }
buildHumanLOD = function (body) { if (body.userData.lod) return; body.userData.detailChildren = body.children.slice(); body.userData.lod = { visible: false, isTLod: true }; };

// ---------- 6. Yakınlık taraması: insan, araç, ışık, küme (saniyede 5 kez) ----------
optimizeFrame = function (dt) {
  const p = gameState.phase === 'menu' ? camera.position : osmanPos, A = tAyar(), s = GAME.sun;
  if (s) { s.target.position.set(p.x, p.y || 0, p.z); s.position.set(p.x - 35, (p.y || 0) + 65, p.z + 30); }
  GAME.cullTimer -= dt; if (GAME.cullTimer > 0) return; GAME.cullTimer = .2;
  const uz = GAME.quality === 'low' ? 100 : 180;
  for (const o of GAME.distanceObjects || []) if (o.parent) { const w = o.parent === scene ? o.position : o.getWorldPosition(GAME.cullPoint); o.visible = Math.hypot(w.x - p.x, w.y - (p.y || 0), w.z - p.z) < uz; }
  const L = []; for (const b of GAME.humans || []) { if (b === getActiveMesh()) continue; b.tD = Math.hypot(b.position.x - p.x, b.position.z - p.z); b.visible = b.tD < A.kalabalik; buildHumanLOD(b); if (b.visible) L.push(b); }
  L.sort((a, b) => a.tD - b.tD); let ayr = 0;
  for (const b of L) { const yakin = (b.tD < A.insanUzak && ayr < A.insan) || GAME.cut?.npc?.mesh === b || b.parent !== scene; if (yakin) ayr++; const u = b.userData; if (u.lod.visible === yakin || u.tIlk === undefined) { u.tIlk = 1; for (const o of u.detailChildren) o.visible = yakin; u.lod.visible = !yakin; } }
  for (const v of vehicles) updateVehicleLOD(v, p);
  for (const b of GAME.staticBatches || []) { const k = b.geometry.boundingSphere; b.visible = Math.hypot(k.center.x - p.x, k.center.y - (p.y || 0), k.center.z - p.z) < k.radius + (GAME.quality === 'low' ? 300 : 420); }
  tKucukGizle();
};
// Ekranda birkaç piksel kalacak küçük parçayı çizme.
function tKucukListe() {
  T.kucuk = []; const gor = new Set(), ekle = m => { if (!m.isMesh || gor.has(m) || m.isInstancedMesh || m.frustumCulled === false || m === waterMesh) return; gor.add(m); if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); T.kucuk.push(m); };
  const canli = new Set([camera, waterMesh, osmanMesh, defneMesh, CHARACTERS.yusuf?.mesh, ...npcs.map(n => n.mesh), ...vehicles.map(v => v.mesh)]);
  for (const o of scene.children) if (!canli.has(o) && !o.userData.headGroup) o.traverse(ekle);
}
function tKucukGizle() {
  if (!T.kucuk || (T.kucukT = (T.kucukT || 0) + 1) % 40 === 0) tKucukListe(); const e = tAyar().ufak, c = camera.position;
  for (const m of T.kucuk) { const k = m.geometry.boundingSphere, w = m.matrixWorld.elements, x = k.center.x, y = k.center.y, z = k.center.z, dx = w[0] * x + w[4] * y + w[8] * z + w[12] - c.x, dy = w[1] * x + w[5] * y + w[9] * z + w[13] - c.y, dz = w[2] * x + w[6] * y + w[10] * z + w[14] - c.z, r = k.radius * Math.max(Math.abs(w[0]) + Math.abs(w[8]), Math.abs(w[5]), .2); m.layers.mask = r * r < e * e * (dx * dx + dy * dy + dz * dz) ? 1 << T_KATMAN : 1; }
}

// ---------- 7. Işık: görünen nokta ışık sayısı hep aynı; gölgelendirici bir daha derlenmez ----------
// Işık sayısı çizimden hemen önce sabitlenir; arada sönen bir lamba bütün malzemeleri yeniden derletiyordu.
const tIsikSabitle = function () {
  if (!R.lights || (T.isikT = (T.isikT || 0) + 1) % 240 === 0) { const eski = R.pad || []; R.lights = []; scene.traverse(o => { if (o.isPointLight && !eski.includes(o)) R.lights.push(o); }); }
  if (!R.pad || R.pad.length < 6) { R.pad = Array.from({ length: 6 }, () => { const l = new THREE.PointLight(0, 0, 1); l.position.set(0, -500, 0); l.visible = false; l.matrixAutoUpdate = false; l.updateMatrix(); scene.add(l); return l; }); }
  const en = tAyar().isik, p = camera.position, A = [];
  for (const l of R.lights) { l.layers.mask = 1 << T_KATMAN; if (l.intensity <= 0) continue; let v = true; for (let o = l; o; o = o.parent) if (!o.visible) { v = false; break; } if (!v) continue; const w = l.parent === scene ? l.position : tV.setFromMatrixPosition(l.matrixWorld); l.tD = (w.x - p.x) ** 2 + (w.y - p.y) ** 2 + (w.z - p.z) ** 2; A.push(l); }
  A.sort((a, b) => a.tD - b.tD); const c = Math.min(en, A.length); for (let i = 0; i < c; i++) A[i].layers.mask = 1; R.pad.forEach((l, i) => l.visible = i < en - c); R.lightCount = en;
};

rPadLights = function () { if (!T.ready) tIsikSabitle(); };

// ---------- 8. Kare öncesi: bütçe gizlemesi yerine tek geçiş ----------
restoreBBudget = function () {};
enforceBBudget = function () {
  window.tKareOnce?.(); tIsikSabitle(); tMatris(scene, false); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); tFr.setFromProjectionMatrix(tM4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); tKalabalik(T.dt || .016); tAgac();
  if (B.renderBudget) B.renderBudget.hidden = 0; else B.renderBudget = { estimatedCalls: 0, reserve: 0, hidden: 0, limit: 0 };
};

// ---------- 9. Sabit parçaları birleştir ----------
function tBirlestir(kok) {
  const kume = new Map(), sil = [], ters = new THREE.Matrix4().copy(kok.matrixWorld).invert(), neon = new Set((J.neon || []).map(n => n.material));
  kok.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.children.length || Array.isArray(o.material) || !o.visible) return; const m = o.material; if (m.isShaderMaterial || !o.geometry.attributes.position) return; const ayni = m.transparent || neon.has(m);
    const k = ayni ? 'u' + m.uuid + o.receiveShadow : [m.type, m.map?.uuid || '', m.emissive?.getHex() || 0, m.emissiveIntensity || 0, Math.round((m.roughness || 0) * 5), Math.round((m.metalness || 0) * 3), m.side, m.vertexColors, m.userData.rDetail || '', o.receiveShadow].join('|'); if (!kume.has(k)) kume.set(k, []); kume.get(k).push(o); });
  let n = 0; for (const l of kume.values()) { if (l.length < 2) continue; if (l[0].material.transparent || neon.has(l[0].material)) { const y = new THREE.Mesh(mergeParts(l.map(o => ({ geometry: o.geometry, matrix: new THREE.Matrix4().multiplyMatrices(ters, o.matrixWorld), color: new THREE.Color(1, 1, 1) }))), l[0].material); y.receiveShadow = l[0].receiveShadow; y.renderOrder = l[0].renderOrder; y.userData.dynamic = true; kok.add(y); sil.push(...l); n++; continue; } const m = l[0].material.clone(); m.color.setHex(0xffffff); m.vertexColors = true; m.onBeforeCompile = l[0].material.onBeforeCompile;
    const y = new THREE.Mesh(mergeParts(l.map(o => ({ geometry: o.geometry, matrix: new THREE.Matrix4().multiplyMatrices(ters, o.matrixWorld), color: o.material.color.clone() }))), m); y.castShadow = l.some(o => o.castShadow); y.receiveShadow = l[0].receiveShadow; y.userData.dynamic = true; kok.add(y); sil.push(...l); n++; }
  sil.forEach(o => o.parent.remove(o)); return sil.length - n;
}

// ---------- 9b. Ağaçlar: tür başına iki çizim (yakın model, uzak siluet), yalnız ekrandakiler ----------
function tAgacKur() {
  const eski = G.modelObjects.filter(e => e.mesh.isInstancedMesh); if (!eski.length) return; T.agac = []; const kume = new Map(), m = new THREE.Matrix4();
  for (const e of eski) { const k = e.mesh.geometry.uuid; if (!kume.has(k)) kume.set(k, { geo: e.mesh.geometry, mat: e.mesh.material, mler: [] }); for (let i = 0; i < e.mesh.count; i++) { e.mesh.getMatrixAt(i, m); kume.get(k).mler.push(m.clone()); } scene.remove(e.mesh); }
  G.modelObjects = G.modelObjects.filter(e => !e.mesh.isInstancedMesh);
  for (const k of kume.values()) {
    const g = k.geo; g.computeBoundingBox(); const b = g.boundingBox, h = b.max.y - b.min.y, r = Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2, P = g.attributes.position, C = g.attributes.color, ust = [0, 0, 0, 0], alt = [0, 0, 0, 0];
    if (C) for (let i = 0; i < P.count; i++) { const q = P.getY(i) - b.min.y > h * .45 ? ust : alt; q[0] += C.getX(i); q[1] += C.getY(i); q[2] += C.getZ(i); q[3]++; } const renk = q => q[3] ? new THREE.Color(q[0] / q[3], q[1] / q[3], q[2] / q[3]) : new THREE.Color(0x3f6b35), ince = r / h < .28;
    const parca = [], ek = (tip, arg, y, s, c) => parca.push({ geometry: cachedGeometry(tip, arg), matrix: new THREE.Matrix4().compose(new THREE.Vector3(0, y, 0), new THREE.Quaternion(), s), color: c });
    if (h > 2) ek('CylinderGeometry', [.7, 1, 1, 4, 1, true], h * .2, new THREE.Vector3(r * .09, h * .4, r * .09), renk(alt));
    if (ince) ek('ConeGeometry', [1, 1, 6, 1, true], h * .55, new THREE.Vector3(r * .95, h * .9, r * .95), renk(ust)); else if (r / h < .52 && h > 5) { ek('ConeGeometry', [1, 1, 6, 1, true], h * .42, new THREE.Vector3(r * .95, h * .5, r * .95), renk(ust)); ek('ConeGeometry', [1, 1, 6, 1, true], h * .74, new THREE.Vector3(r * .66, h * .52, r * .66), renk(ust)); } else ek('IcosahedronGeometry', [1, 1], h * (h > 2 ? .68 : .5), new THREE.Vector3(r * .82, h * (h > 2 ? .34 : .5), r * .82), renk(ust));
    const kur = (geo, n) => { const i = new THREE.InstancedMesh(geo, k.mat, n); i.instanceMatrix.setUsage(THREE.DynamicDrawUsage); i.count = 0; i.frustumCulled = false; i.userData.dynamic = true; i.matrixAutoUpdate = false; i.castShadow = true; scene.add(i); return i; };
    T.agac.push({ yakin: kur(g, 90), uzak: kur(mergeParts(parca), 500), liste: k.mler.map(m => ({ m, x: m.elements[12], y: m.elements[13] + h * .5 * m.elements[5], z: m.elements[14], r: Math.max(h * .6, r) * m.elements[5] })) });
  }
}
function tAgac() {
  if (!T.agac || (T.agacT = (T.agacT || 0) + 1) % 2) return; const c = camera.position, low = GAME.quality === 'low', y2 = (low ? 32 : 70) ** 2, u2 = (low ? 330 : 620) ** 2;
  for (const t of T.agac) { let a = 0, b = 0; for (const o of t.liste) { const d = (o.x - c.x) ** 2 + (o.z - c.z) ** 2; if (d > u2) continue; tKure.center.set(o.x, o.y, o.z); tKure.radius = o.r + 3; if (!tFr.intersectsSphere(tKure)) continue; if (d < y2 && a < 90) t.yakin.setMatrixAt(a++, o.m); else if (b < 500) t.uzak.setMatrixAt(b++, o.m); }
    t.yakin.count = a; t.uzak.count = b; if (a) t.yakin.instanceMatrix.needsUpdate = true; if (b) t.uzak.instanceMatrix.needsUpdate = true; }
}
// Büyük tek parça zemin kareler halinde bölünür; arkada kalan kare çizilmez.
function tKarele(m, boy) {
  const g = m.geometry, P = g.attributes.position, I = g.index?.array, n = I ? I.length : P.count, kume = new Map(); m.updateMatrixWorld(true);
  for (let i = 0; i < n; i += 3) { const a = I ? I[i] : i, b = I ? I[i + 1] : i + 1, c = I ? I[i + 2] : i + 2, k = Math.floor((P.getX(a) + P.getX(b) + P.getX(c)) / 3 / boy) + ',' + Math.floor((P.getZ(a) + P.getZ(b) + P.getZ(c)) / 3 / boy); let l = kume.get(k); if (!l) kume.set(k, l = []); l.push(a, b, c); }
  if (kume.size < 2) return 0; const v = new THREE.Vector3(), Dizi = P.count > 65535 ? Uint32Array : Uint16Array;
  for (const l of kume.values()) { const y = new THREE.BufferGeometry(); for (const ad in g.attributes) y.setAttribute(ad, g.attributes[ad]); y.setIndex(new THREE.BufferAttribute(new Dizi(l), 1)); const kt = new THREE.Box3(); for (const i of l) kt.expandByPoint(v.fromBufferAttribute(P, i)); y.boundingBox = kt; y.boundingSphere = kt.getBoundingSphere(new THREE.Sphere());
    const k = new THREE.Mesh(y, m.material); k.receiveShadow = m.receiveShadow; k.castShadow = false; k.userData.dynamic = true; k.position.copy(m.position); k.quaternion.copy(m.quaternion); k.scale.copy(m.scale); (m.parent || scene).add(k); tDondur(k); }
  m.parent?.remove(m); return kume.size;
}
function tDunyaToparla() {
  for (const m of G.terrain) tKarele(m, 260); for (const b of B.batches) for (const m of b.group.children.slice()) if (m.isMesh && m.geometry.attributes.position.count > 45000) tKarele(m, 140);
  // Aynı bölgedeki dokusuz sabit kümeler tek malzemede toplanır.
  const kume = new Map(); for (const m of GAME.staticBatches) { const t = m.material; if (t.map || t.bumpMap || t.normalMap || t.emissiveMap || t.transparent || t.emissive?.getHex() || t.type !== 'MeshStandardMaterial') continue; const c = m.geometry.boundingSphere.center, k = [Math.floor(c.x / 240), Math.floor(c.z / 240), t.side, JSON.stringify(t.defines || 0), (t.metalness || 0) > .4].join(); if (!kume.has(k)) kume.set(k, []); kume.get(k).push(m); }
  let az = 0; const kimlik = new THREE.Matrix4(); for (const l of kume.values()) { if (l.length < 2) continue; l.sort((a, b) => b.geometry.attributes.position.count - a.geometry.attributes.position.count); const y = new THREE.Mesh(mergeParts(l.map(m => ({ geometry: m.geometry, matrix: kimlik, color: m.material.color }))), l[0].material); y.castShadow = l.some(m => m.castShadow); y.receiveShadow = true; y.userData.staticBatch = true; scene.add(y); for (const m of l) { scene.remove(m); m.geometry.dispose(); } const s = new Set(l); GAME.staticBatches = GAME.staticBatches.filter(m => !s.has(m)); GAME.staticBatches.push(y); az += l.length - 1; }
  T.azalan = az; window.tYuzey?.();
}

// ---------- 10. Gölgelendiriciler yükleme ekranında tek tek derlenir ----------
async function tDerle() {
  renderer.debug.checkShaderErrors = false; rPadLights(); const turler = new Map();
  scene.traverse(o => { if (!(o.isMesh || o.isPoints || o.isSprite || o.isLineSegments) || !o.material || !o.geometry) return; for (const m of [].concat(o.material)) {
    const k = [o.type, !!o.isInstancedMesh, !!o.instanceColor, o.receiveShadow, m.type, !!m.map, !!m.bumpMap, !!m.normalMap, !!m.emissiveMap, !!m.alphaMap, !!m.envMap, !!m.roughnessMap, !!m.vertexColors, m.transparent, m.flatShading, m.side, m.fog, m.alphaTest > 0, m.toneMapped, m.sizeAttenuation, m.premultipliedAlpha, JSON.stringify(m.defines || 0), m.onBeforeCompile?.toString().length, m.isShaderMaterial ? m.uuid : ''].join('|'); if (!turler.has(k)) turler.set(k, [o, m]); } });
  const liste = [...turler.values()], gecici = new THREE.Scene(); gecici.fog = scene.fog; gecici.environment = scene.environment; T.tur = liste.length;
  const isik = []; scene.traverseVisible(o => { if (o.isLight && o.layers.mask === 1) isik.push(o); }); const kop = isik.map(l => { const k = l.clone(false); if (l.isDirectionalLight) { k.castShadow = l.castShadow; k.shadow.mapSize.set(64, 64); } return k; }); kop.forEach(k => gecici.add(k));
  const cam = new THREE.PerspectiveCamera(60, 1, .1, 50), nokta = new THREE.BufferGeometry(); let son = performance.now();
  const kopya = ([o, m]) => { let k; if (o.isInstancedMesh) { k = new THREE.InstancedMesh(o.geometry, m, 1); k.setMatrixAt(0, new THREE.Matrix4()); if (o.instanceColor) k.instanceColor = o.instanceColor; } else k = new o.constructor(o.isSprite ? m : o.geometry, o.isSprite ? undefined : m); k.frustumCulled = false; k.receiveShadow = o.receiveShadow; k.position.set(0, 0, -8); return k; };
  // Birinci geçiş: hepsi aynı anda, sürücüyü beklemeden derlemeye gönderilir. İkinci geçişte hazır bulunur.
  const gl = renderer.getContext(), par = gl.getExtension('KHR_parallel_shader_compile');
  if (par) { const eskiP = gl.getProgramParameter, eskiL = gl.linkProgram, prog = []; gl.linkProgram = function (p) { prog.push(p); return eskiL.call(gl, p); }; gl.getProgramParameter = function (p, q) { return q === gl.ACTIVE_UNIFORMS || q === gl.ACTIVE_ATTRIBUTES ? 0 : eskiP.call(gl, p, q); };
    const top = liste.map(kopya); top.forEach(k => gecici.add(k)); try { renderer.compile(gecici, cam); } catch (e) { console.warn('[T] toplu derleme', e); }
    gl.linkProgram = eskiL; const t0 = performance.now(); while (performance.now() - t0 < 20000) { const b = prog.filter(p => eskiP.call(gl, p, par.COMPLETION_STATUS_KHR)).length; await TY.nefes('Işıklar yakılıyor', .7 + .2 * b / Math.max(1, prog.length)); if (b === prog.length) break; }
    gl.getProgramParameter = eskiP; top.forEach(k => gecici.remove(k)); T.paralel = Math.round(performance.now() - t0); for (const m of new Set(liste.map(l => l[1]))) m.dispose(); son = performance.now(); }
  for (let i = 0; i < liste.length; i++) {
    const k = kopya(liste[i]); gecici.add(k); try { renderer.render(gecici, cam); } catch (e) { console.warn('[T] derleme', e); } gecici.remove(k);
    if (performance.now() - son > 45) { await TY.nefes('Işıklar yakılıyor', .9 + .09 * i / liste.length); son = performance.now(); }
  }
}

// ---------- 11. Çözünürlük kendini cihaza göre ayarlar ----------
function tOlcek(v) { const A = tAyar(), en = Math.min(window.devicePixelRatio || 1, A.dprEn); v = Math.max(Math.min(A.dprAz, en), Math.min(en, v)); if (Math.abs(v - T.oran) < .04 && v !== en) return; T.oran = v; renderer.setPixelRatio(v); }
function tDenetle(ara, js) {
  T.ara += (ara - T.ara) * .06; T.js += (js - T.js) * .06; const O = T.olcum; O.kare++; if (ara > 100) { O.takilma++; O.enUzun = Math.max(O.enUzun, Math.round(ara)); }
  T.say = (T.say || 0) + 1; if (T.say < 90) return; T.say = 0; if (document.hidden || gameState.phase !== 'playing') return;
  if (T.ara > 21 && T.js < T.ara * .6) { T.iyi = 0; tOlcek(T.oran * .87); } else if (T.ara < 17.8) { if (++T.iyi > 4) { T.iyi = 0; tOlcek(T.oran * 1.08); } } else T.iyi = 0;
}
updateGraphics = (eski => function (seviye) {
  eski(seviye); const A = tAyar(); camera.far = A.uzak; camera.updateProjectionMatrix(); if (scene.fog) scene.fog.density = A.sis; if (renderer) { T.oran = Math.min(window.devicePixelRatio || 1, A.dprEn); renderer.setPixelRatio(T.oran); renderer.setSize(Math.max(1, innerWidth), Math.max(1, innerHeight)); } T.isikT = 239; return seviye;
})(updateGraphics);

// ---------- 12. Ana döngü: 120 Hz ekranda 60 kareyle sınırlı, yüklenirken çizim yok ----------
gameLoop = function (now) {
  requestAnimationFrame(gameLoop); now = now || performance.now(); if (TY.acik) { lastTime = now; return; }
  const ara = now - (T.son || now - 16.7); if (ara < 14) return; T.son = now; T.dt = Math.min(.1, ara / 1000);
  const t0 = performance.now(); T.karede = true; T.modal = undefined; try { stepSimulation(now); } catch (e) { if (!T.hata) { T.hata = 1; console.error('[Boğaz 2028]', e); } } T.karede = false; const js = performance.now() - t0;
  if (ara < 1000) tDenetle(ara, js);
};
async function tBaslat() {
  while (!S.ready) { TY.goster(R.ready ? 'Sokaklar hazırlanıyor' : 'Mahalleler kuruluyor'); await new Promise(r => setTimeout(r, 30)); }
  await TY.nefes('Modeller yerleşiyor', .66); try { await Promise.race([G.loading, new Promise(r => setTimeout(r, 9000))]); } catch (e) { console.warn(e); }
  scene.updateMatrixWorld(true); T.birlesen = 0; for (const r of J.regions) if (r.group.children.length) T.birlesen += tBirlestir(r.group);
  for (const l of J.layers) if (l.object?.isGroup && !vehicles.some(v => v.mesh === l.object)) T.birlesen += tBirlestir(l.object);
  tDunyaToparla(); tAgacKur(); for (const r of J.regions) tDondur(r.group); for (const b of GAME.staticBatches) tDondur(b); for (const b of B.batches) tDondur(b.group);
  if (!T.kalabalik) tKalabalikKur(); scene.autoUpdate = false; T.eskiGuncelle = scene.updateMatrixWorld;
  updateGraphics(GAME.quality); GAME.cullTimer = 0; await tDerle(); if (window.tGorselHazir) await window.tGorselHazir();
  T.ready = true; TY.bitir(); window.dispatchEvent(new Event('bogaz-hazir'));
}
GAME.testT = { durum: () => ({ hazir: T.ready, yukleme: TY.sure, adimlar: TY.adimlar, js: +T.js.toFixed(1), ara: +T.ara.toFixed(1), oran: +T.oran.toFixed(2), tur: T.tur, paralel: T.paralel, birlesen: T.birlesen, kalabalik: T.kalabalik?.m.count, program: renderer.info.programs.length, cizim: renderer.info.render.calls, ucgen: renderer.info.render.triangles, ...T.olcum }) };
tBaslat().catch(e => { console.error('[T]', e); TY.bitir(); });

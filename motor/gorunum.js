// ===== [T] GÖRÜNÜM: GÖKYÜZÜ, GÜNEŞİN YOLU, YÜZEY DOKUSU =====
{ const im = new Image(), t = new THREE.Texture(im); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; T.doku = new Promise(r => { im.onload = () => { t.needsUpdate = true; (R.uniforms.rDoku || (R.uniforms.rDoku = { value: null })).value = t; r(true); }; im.onerror = () => r(false); }); if (window.DOKU_WEBP) im.src = window.DOKU_WEBP; }
// Birleşen sabit kümelere ve tek renk yollara da yüzey dokusu.
window.tYuzey = function () {
  // Aynı düzlemdeki pencere katmanlarında ışıklı cam öne alınır; titreme biter.
  for (const m of E.windowMaterials) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -2; }
  let n = 0; scene.traverse(o => { const m = o.material; if (!o.isMesh || o.isInstancedMesh || Array.isArray(m) || !m?.isMeshStandardMaterial || m.transparent || m.map || m.bumpMap || m.emissive.getHex() || m.defines?.R_DETAIL || m.metalness > .3) return; const c = m.color.getHexString(); if (o.userData.staticBatch && m.vertexColors || c === '1e293b' || c === '0f172a' && o.geometry.boundingSphere?.radius > 20) { o.material = rDetail(m, false); n++; } }); T.yuzey = n;
};
const TG = T.gok = { m: null, d: new THREE.Vector3(), ust: new THREE.Color(), ufuk: new THREE.Color(), t: new THREE.Color() };
const tRenk = (a, h) => { for (let i = 1; i < a.length; i++) if (h <= a[i][0]) { const k = (h - a[i - 1][0]) / (a[i][0] - a[i - 1][0]); return TG.t.setHex(a[i - 1][1]).lerp(new THREE.Color(a[i][1]), k); } return TG.t.setHex(a[a.length - 1][1]); };
const T_UST = [[0, 0x070d1f], [4.6, 0x0a1430], [6, 0x3b5f9c], [8, 0x2f7ccb], [15.5, 0x2b78cc], [17.6, 0x3d74b8], [18.8, 0x3a4f8a], [20, 0x0e1a3a], [24, 0x070d1f]], T_UFUK = [[0, 0x1a2747], [4.6, 0x26345a], [6, 0xf0a878], [8, 0xc9e2f2], [15.5, 0xc8e3f4], [17.4, 0xf3d3a4], [18.5, 0xf2935c], [19.4, 0x6a4f78], [20.4, 0x1f2d52], [24, 0x1a2747]];
function tGokKur() {
  scene.traverse(o => { if (o.isMesh && o.material?.isShaderMaterial && o.material.uniforms?.hor && o.material.uniforms.sun) TG.m = o.material; }); if (!TG.m) return;
  TG.m.uniforms.gece = { value: 0 }; TG.m.uniforms.kizil = { value: 0 }; TG.m.fragmentShader = `uniform vec3 top; uniform vec3 hor; uniform float t; uniform float day; uniform float gece; uniform float kizil; uniform vec3 sun; varying vec3 vP;
    float H(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);} float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
    float B(vec2 p){return N(p)*.52+N(p*2.07+3.1)*.26+N(p*4.2+7.7)*.14+N(p*8.6)*.08;}
    void main(){ vec3 v=normalize(vP); float h=clamp(v.y,0.,1.); vec3 c=mix(hor,top,1.-exp(-h*3.4)); float s=max(dot(v,sun),0.);
      c=mix(c,vec3(1.,.62,.32),kizil*pow(s,3.)*(1.-smoothstep(0.,.45,h))*.75); c+=vec3(1.,.9,.7)*(pow(s,1400.)*2.+pow(s,60.)*.28+pow(s,8.)*.1)*(1.-gece);
      vec2 p=v.xz/(v.y+.22)*1.15+vec2(t*.004,t*.0015); float n=B(p),ust=B(p+sun.xz*.16); float cl=smoothstep(.5,.7,n)*smoothstep(.02,.2,v.y);
      float isik=clamp(.72+(n-ust)*2.6,.35,1.); vec3 b=mix(mix(vec3(.62,.70,.80),vec3(1.),isik),vec3(1.,.80,.64)*(.62+.45*isik),kizil*.8); b=mix(b,c*1.35+.02,gece); b*=mix(1.,.5+.5*day,1.-gece);
      gl_FragColor=vec4(mix(c,b,cl*(.86-.5*gece)),1.); }`; TG.m.needsUpdate = true;
}
// Çizimden hemen önce, bütün eski ışık adımlarının üstüne yazar.
window.tKareOnce = function () {
  if (!TG.m) return; const h = gameState.timeMinutes / 60 % 24, yagmur = GAME.weather?.rain ? 1 : 0, U = TG.m.uniforms, a = (h - 5) / 14 * Math.PI, gunduz = h > 5 && h < 19, d = gunduz ? Math.sin(a) : 0, gece = 1 - bClamp(d * 3.2, 0, 1), kizil = gunduz ? bClamp(1 - Math.abs(h - (h < 12 ? 6 : 18)) / 1.7, 0, 1) : 0;
  TG.ust.copy(tRenk(T_UST, h)); TG.ufuk.copy(tRenk(T_UFUK, h)); if (yagmur) { TG.ust.lerp(TG.t.setHex(0x4b5866), .75 * (1 - gece)); TG.ufuk.lerp(TG.t.setHex(0x9aa6b0), .8 * (1 - gece)); }
  if ((GAME.weather?.flash || 0) > 0) TG.ufuk.lerp(TG.t.setHex(0xdbeafe), .6);
  U.top.value.copy(TG.ust); U.hor.value.copy(TG.ufuk); U.gece.value = gece; U.kizil.value = kizil * (1 - yagmur); U.day.value = yagmur ? .45 : 1; TG.d.set(Math.cos(a) * .82, Math.max(.05, d * .95), .42).normalize(); U.sun.value.copy(TG.d); scene.background?.copy?.(TG.ufuk); if (scene.fog) scene.fog.color.copy(TG.ufuk);
  const g = GAME.sun; if (!g || renderer.toneMappingExposure === .9) return;
  if (gunduz) { TG.d.set(Math.cos(a) * .82, Math.max(.34, d * .95), .42).normalize(); const p = g.target?.position || osmanPos, i = .0625; g.position.set(Math.round(p.x / i) * i + TG.d.x * 90, p.y + TG.d.y * 90, Math.round(p.z / i) * i + TG.d.z * 90); }
  g.intensity = (gunduz ? .35 + Math.min(1, d * 1.7) * 1.45 : .42) * (yagmur ? .4 : 1); if (gunduz) g.color.copy(tRenk([[5, 0xffa070], [7, 0xffd9b0], [9, 0xfff3e0], [15, 0xfff1dc], [17, 0xffd29a], [18.6, 0xff9a62], [19, 0xff8a5a]], h));
  for (const l of E.hemi) if (gunduz) { l.intensity = .3 + d * .22 + yagmur * .2; l.color.setHex(0xbcd8f2); l.groundColor.setHex(0x8a7a62); } renderer.toneMappingExposure = .94 + gece * .22;
};
window.tGorselHazir = async function () { await T.doku; tGokKur(); if (gameState.phase === 'menu') gameState.timeMinutes = 17 * 60 + 10; };

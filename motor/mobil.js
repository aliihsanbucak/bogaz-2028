// ===== [T] MOBİL: TEK EL DÜZENİ, BAĞLAMA GÖRE DÜĞME, TEK BAŞLANGIÇ EKRANI =====
// Eski dokunmatik katmanı gizli kalır; bütün eylemler yine Input.press / Input.pulse üzerinden gider.
const T_SIMGE = {
  vur: '<path d="M7 11V7.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V11m0-4a1.5 1.5 0 0 1 3 0v4m0-2a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-2.2a5 5 0 0 1-4.2-2.3L4.4 13a1.5 1.5 0 0 1 2.5-1.6L7 12"/>',
  ates: '<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  zipla: '<path d="M12 19V6M6 11l6-6 6 6M6 22h12"/>', blok: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>', nisan: '<circle cx="12" cy="12" r="3"/><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/>',
  silah: '<path d="M3 8h17v4h-7l-1 3H9l-1 5H4l1.5-8H3z"/>', cok: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  sarjor: '<path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6"/>', el: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16v.1"/>', nitro: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>', in: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>', korna: '<path d="M4 10v4h3l6 4V6l-6 4zM17 9a4 4 0 0 1 0 6"/>',
  yukari: '<path d="M6 14l6-6 6 6"/>', asagi: '<path d="M6 10l6 6 6-6"/>', araba: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v2M18 16v2"/>', dokun: '<path d="M9 12V5.5a1.5 1.5 0 0 1 3 0V11l5 1.2a2 2 0 0 1 1.5 2.3L17.6 20H10l-4-5.500a1.500 1.500 0 0 1 2.300-1.900z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', telefon: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', kamera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>', kisi: '<circle cx="12" cy="8" r="3.500"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>', gures: '<circle cx="7" cy="6" r="2"/><circle cx="17" cy="6" r="2"/><path d="M7 9l5 4 5-4M12 13v3l-4 5M12 16l4 5"/>',
  comel: '<circle cx="13" cy="5" r="2"/><path d="M12 8l-4 5h6l-2 7M8 13l-3 6"/>', surun: '<circle cx="19" cy="12" r="2"/><path d="M3 17h7l3-4 4 1"/>', siper: '<path d="M5 3v18M9 8h3a3 3 0 0 1 3 3v10"/>', yuvarlan: '<path d="M4 12a8 8 0 1 1 3 6M7 22v-4h4"/>', kilit: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="2"/>', jet: '<path d="M8 3h3v11H8zM13 3h3v11h-3zM9 17v4M15 17v4"/>', parasut: '<path d="M3 11a9 9 0 0 1 18 0zM3 11l9 10 9-10M12 11v10"/>', gorev: '<path d="M6 21V4h11l-2 4 2 4H6"/>', donem: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', harita: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>', kaydet: '<path d="M5 3h12l3 3v15H4V3zM8 3v5h7V3M8 21v-7h8v7"/>',
  can: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>', su: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>', yemek: '<path d="M7 3v7M4.500 3v4a2.500 2.500 0 0 0 5 0V3M7 10v11M17 3c-2 1-3 4-3 8h3zm0 8v10"/>', cevir: '<rect x="8" y="2" width="8" height="14" rx="1.500"/><path d="M4 15a9 9 0 0 0 8 6l-2-2M12 21l-2 2"/>'
};
const tSvg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${T_SIMGE[k]}</svg>`;
const TM = T.mobil = { joy: null, x: 0, y: 0, g: 0, son: 0, dugme: {}, nisan: false };
const tBtn = (id, ikon, ad, ozel = '') => `<button type="button" class="t-b" id="${id}" aria-label="${ad}" ${ozel}>${tSvg(ikon)}</button>`;
const tYazili = (id, ikon, ad, ozel = '') => `<button type="button" class="t-b" id="${id}" ${ozel}>${tSvg(ikon)}<span>${ad}</span></button>`;
{
  const el = document.createElement('div'); el.id = 't-hud';
  el.innerHTML = `<div id="t-sol"><div id="t-joy"><i></i></div></div>
  <div id="t-ust"><button type="button" id="t-harita" aria-label="Haritayı aç"></button><div id="t-durum"><div class="t-yer"></div>${[['can', 'Sağlık', '#e2553a'], ['nitro', 'Enerji', '#f2b84b'], ['su', 'Su', '#1b9aaa'], ['yemek', 'Tokluk', '#f3ede0']].map(([k, ad, r]) => `<div class="t-c" data-c="${k}" role="img" aria-label="${ad}">${tSvg(k)}<u><i style="--r:${r}"></i></u></div>`).join('')}</div></div>
  <div id="t-gorev"></div><div id="t-sagust"><span id="t-para"></span>${tBtn('t-telefon', 'telefon', 'Telefon', 'data-tp="phone"')}${tBtn('t-menu', 'menu', 'Menü')}</div><div id="t-aranma" hidden></div>
  <div class="t-sagalt" id="t-yaya">${tYazili('t-vur', 'vur', 'Vur', 'data-th="attack"')}${tBtn('t-zipla', 'zipla', 'Zıpla', 'data-th="jump"')}${tBtn('t-yan', 'blok', 'Blok')}${tBtn('t-silah', 'silah', 'Silah seç', 'data-tp="wheel"')}${tBtn('t-sarjor', 'sarjor', 'Şarjör değiştir', 'data-tp="reload"')}${tBtn('t-cok', 'cok', 'Diğer hareketler')}</div>
  <div class="t-sagalt" id="t-surus" hidden>${tYazili('t-gaz', 'yukari', 'Gaz', 'data-th="forward"')}${tYazili('t-fren', 'asagi', 'Fren', 'data-th="backward"')}${tBtn('t-el', 'el', 'El freni', 'data-th="jump"')}${tBtn('t-nitro', 'nitro', 'Nitro', 'data-th="sprint"')}${tBtn('t-in', 'in', 'Araçtan in', 'data-tp="vehicle"')}${tBtn('t-korna', 'korna', 'Korna', 'data-tp="horn"')}</div>
  <div class="t-sagalt" id="t-ucus" hidden>${tYazili('t-yuksel', 'yukari', 'Yüksel', 'data-th="jump"')}${tYazili('t-alcal', 'asagi', 'Alçal', 'data-th="sprint"')}${tBtn('t-ucates', 'ates', 'Ateş', 'data-th="attack"')}${tBtn('t-ucin', 'in', 'İn')}</div>
  <div id="t-baglam"><button type="button" class="t-h" id="t-etk" data-th="interact" hidden>${tSvg('dokun')}<b></b></button><button type="button" class="t-h t-arac" id="t-bin" data-tp="vehicle" hidden>${tSvg('araba')}<b></b></button></div>
  <div id="t-hiz" hidden><b>0</b><span>km/s</span></div>
  <div id="t-cekmece" hidden>${[['pGrab', 'gures', 'Güreş'], ['crouch', 'comel', 'Çömel'], ['prone', 'surun', 'Sürün'], ['cover', 'siper', 'Siper'], ['roll', 'yuvarlan', 'Yuvarlan'], ['lock', 'kilit', 'Kilitle'], ['jetpack', 'jet', 'Jetpack'], ['parachute', 'parasut', 'Paraşüt'], ['interact', 'dokun', 'İşlem'], ['actionI', 'gorev', 'Görevler'], ['oChar', 'kisi', 'Karakter'], ['camera', 'kamera', 'Kamera'], ['map', 'harita', 'Harita'], ['donem', 'donem', 'Dönem'], ['kaydet', 'kaydet', 'Kaydet'], ['kapat', 'asagi', 'Kapat']].map(([a, i, ad]) => tYazili('t-c-' + a, i, ad, `data-tc="${a}"`)).join('')}</div>`;
  document.body.appendChild(el);
  const cevir = document.createElement('div'); cevir.id = 't-cevir'; cevir.innerHTML = `${tSvg('cevir')}<div>Telefonu yan çevir</div><button type="button">Dikey oyna</button>`; document.body.appendChild(cevir);
  cevir.querySelector('button').onclick = () => document.body.classList.add('t-dik');
}
const tEl = id => TM.dugme[id] || (TM.dugme[id] = document.getElementById(id));

// ---------- Hareket çubuğu: parmağın değdiği yerde açılır, sonuna itince koşar ----------
function tJoyBirak() {
  if (TM.joy === null) return; TM.joy = null; TM.x = TM.y = TM.g = 0; Input.joystick.x = Input.joystick.y = 0; for (const a of ['forward', 'backward', 'left', 'right', 'sprint']) Input.press(a, false, 'joystick');
  const j = tEl('t-joy'); j.classList.remove('t-aktif', 't-kos'); j.style.left = j.style.top = ''; j.firstElementChild.style.transform = '';
}
{
  const sol = tEl('t-sol'), joy = tEl('t-joy'), top = joy.firstElementChild; let mx = 0, my = 0; const R0 = 52;
  const oyna = e => {
    if (e.pointerId !== TM.joy) return; const arac = !!gameState.inVehicle; let x = (e.clientX - mx) / R0, y = arac ? 0 : (e.clientY - my) / R0; const b = Math.hypot(x, y);
    // Parmak halkayı aşarsa halka peşinden gelir; yön değiştirmek için uzun yol gerekmez.
    if (b > 1.35 && !arac) { mx += (x - x / b * 1.35) * R0; my += (y - y / b * 1.35) * R0; joy.style.left = mx - sol._r.left + 'px'; joy.style.top = my - sol._r.top + 'px'; }
    if (b > 1) { x /= b; y /= b; } const g = Math.min(1, b), kos = !arac && b > .97 && y < .35; TM.x = Math.abs(x) < .08 ? 0 : x; TM.y = y; TM.g = g < .14 ? 0 : g; Input.joystick.x = x; Input.joystick.y = y;
    top.style.transform = `translate(${x * (arac ? 58 : 40)}px,${y * 40}px)`; joy.classList.toggle('t-kos', kos);
    const e2 = arac ? .16 : .24; Input.press('left', x < -e2, 'joystick'); Input.press('right', x > e2, 'joystick'); Input.press('forward', !arac && y < -.24, 'joystick'); Input.press('backward', !arac && y > .24, 'joystick'); Input.press('sprint', kos, 'joystick');
  };
  sol.addEventListener('pointerdown', e => { if (TM.joy !== null || !canPlay()) return; e.preventDefault(); TM.joy = e.pointerId; try { sol.setPointerCapture(e.pointerId); } catch (h) {} initAudio(); sol._r = sol.getBoundingClientRect(); mx = Math.max(sol._r.left + 60, e.clientX); my = Math.min(sol._r.bottom - 50, e.clientY); joy.style.left = mx - sol._r.left + 'px'; joy.style.top = my - sol._r.top + 'px'; joy.classList.add('t-aktif'); oyna(e); });
  sol.addEventListener('pointermove', oyna); for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) sol.addEventListener(o, e => { if (e.pointerId === TM.joy) tJoyBirak(); });
}
tAnalog = () => TM.joy !== null && TM.g ? TM : null;

// ---------- Düğmeler ----------
{
  const eskiIptal = Input.cancelPointers; Input.cancelPointers = function () { eskiIptal?.(); if (TM.joy !== null) { const j = TM.joy; tJoyBirak(); TM.joy = j; TM.joy = null; } document.querySelectorAll('#t-hud .t-bas').forEach(b => b.classList.remove('t-bas')); };
  const titre = () => { try { navigator.vibrate?.(8); } catch (e) {} };
  for (const b of document.querySelectorAll('#t-hud [data-th]')) {
    let px = 0, py = 0; const birak = e => { Input.press(b.dataset.th, false, 't' + e.pointerId); b.classList.remove('t-bas'); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); try { b.setPointerCapture(e.pointerId); } catch (h) {} b.classList.add('t-bas'); px = e.clientX; py = e.clientY; titre(); Input.press(b.dataset.th, true, 't' + e.pointerId); });
    // Ateş ederken aynı parmak kaydırılınca kamera da döner.
    if (b.dataset.th === 'attack') b.addEventListener('pointermove', e => { if (!b.classList.contains('t-bas')) return; applyCameraRotationDelta(e.clientX - px, e.clientY - py, true); px = e.clientX; py = e.clientY; });
    for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(o, birak);
  }
  const bas = (b, is) => { b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('t-bas'); titre(); }); for (const o of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(o, () => b.classList.remove('t-bas')); b.addEventListener('click', e => { e.preventDefault(); initAudio(); is(); }); };
  for (const b of document.querySelectorAll('#t-hud [data-tp]')) bas(b, () => Input.pulse(b.dataset.tp));
  const yan = tEl('t-yan'); yan.addEventListener('pointerdown', e => { e.preventDefault(); titre(); yan.classList.add('t-bas'); if (lIsGun()) { L.aim = !L.aim; if (gameState.weapons[gameState.currentWeaponIdx].id === 'sniper') dScope(L.aim); } else { try { yan.setPointerCapture(e.pointerId); } catch (h) {} Input.press('block', true, 'tyan'); } });
  for (const o of ['pointerup', 'pointercancel', 'lostpointercapture']) yan.addEventListener(o, () => { yan.classList.remove('t-bas'); Input.press('block', false, 'tyan'); });
  const cek = ac => { tEl('t-cekmece').hidden = !ac; }; bas(tEl('t-cok'), () => cek(true)); bas(tEl('t-ucin'), () => Input.pulse(I.jetActive ? 'jetpack' : 'vehicle')); bas(tEl('t-menu'), toggleDrawer); bas(tEl('t-harita'), () => Input.pulse('map'));
  for (const b of document.querySelectorAll('#t-cekmece [data-tc]')) bas(b, () => { const a = b.dataset.tc; cek(false); if (a === 'kapat') return; if (a === 'donem') document.getElementById('j-badge')?.click(); else if (a === 'kaydet') fManualSave(); else if (a === 'oChar') document.querySelector('[data-o-char]')?.click(); else if (a === 'pGrab') Input.pulse('grapple'); else if (a === 'jetpack') { Input.pulse(a); if (I.jetActive) { Input.press('jump', true, 'tkalkis'); setTimeout(() => Input.press('jump', false, 'tkalkis'), 900); } } else Input.pulse(a); });
  canvas.addEventListener('pointerdown', () => cek(false));
}

// ---------- Durum: saniyede altı kez, yalnız değişen yazılır ----------
{ const yaz = (e, v) => { if (e._v !== v) { e._v = v; e.textContent = v; } }, gor = (e, v) => { if (e.hidden === v) e.hidden = !v; };
  const enYakin = () => { let y = null, m = 4.8; for (const v of vehicles) { if (v.exploded || v.gUnavailable || v.jUnavailable || !v.mesh.visible) continue; const d = Math.hypot(osmanPos.x - v.mesh.position.x, osmanPos.z - v.mesh.position.z); if (d < m) { m = d; y = v; } } if (y) return (y.hasDriver ? 'Çal: ' : 'Bin: ') + y.name; const h = I.helis?.find(h => !h.police && iNear(h.mesh.position, 6, 5)); if (h) return 'Helikoptere bin'; if (J.ride) return 'Tramvaydan in'; if (J.year === 1950 && J.tram && dDistance(J.tram.mesh.position) < 7) return 'Tramvaya bin'; return ''; };
  const kisalt = s => (s || '').replace(/\s*[•(]?\s*\[?\b[EF]\]?\s*(tuşu|\/ ?İşlem|\/ ?Etkileşim)?\)?\s*$/i, '').replace(/^\[?E\]?\s*[:•-]\s*/, '');
  const eski = updateHUD; updateHUD = function (zorla) {
    eski(zorla); const n = performance.now(); if (zorla !== true && n - TM.son < 160) return; TM.son = n; const oyun = gameState.phase === 'playing', c = document.body.classList; if (c.contains('t-oyunda') !== oyun) c.toggle('t-oyunda', oyun); if (!oyun || !c.contains('touch-device')) return;
    if (minimapCanvas.parentElement !== tEl('t-harita')) tEl('t-harita').appendChild(minimapCanvas);
    const arac = !!gameState.inVehicle, ucus = !!(GAME.flight || I.flight || I.jetActive), gun = lIsGun(), w = gameState.weapons[gameState.currentWeaponIdx]; if (c.contains('t-aracta') !== arac) { c.toggle('t-aracta', arac); tJoyBirak(); } c.toggle('t-silahli', gun && !arac);
    if (TM.cark !== WHEEL.open) { TM.cark = WHEEL.open; c.toggle('t-cark', !!WHEEL.open); } gor(tEl('t-yaya'), !arac && !ucus); gor(tEl('t-surus'), arac && !ucus); gor(tEl('t-ucus'), ucus); gor(tEl('t-hiz'), arac); if (arac) yaz(tEl('t-hiz').firstElementChild, String(Math.round(Math.abs(gameState.inVehicle.speed || 0) * 3.6)));
    if (TM.gun !== (gun ? w.id : 0)) { TM.gun = gun ? w.id : 0; tEl('t-vur').innerHTML = `${tSvg(gun ? 'ates' : 'vur')}<span></span>`; tEl('t-yan').innerHTML = tSvg(gun ? 'nisan' : 'blok'); tEl('t-yan').setAttribute('aria-label', gun ? 'Nişan al' : 'Blok'); if (!gun && L.aim) L.aim = false; }
    yaz(tEl('t-vur').lastElementChild, gun ? `${w.mag ?? ''}${w.mag !== undefined ? ' / ' : ''}${gameState.ammoCount}` : 'Vur'); gor(tEl('t-sarjor'), gun);
    const etk = canPlay() && !arac && currentInteractable ? kisalt(currentInteractable.label) : '', bin = arac || ucus ? '' : enYakin(); gor(tEl('t-etk'), !!etk); if (etk) yaz(tEl('t-etk').lastElementChild, etk); gor(tEl('t-bin'), !!bin); if (bin) yaz(tEl('t-bin').lastElementChild, bin);
    const D2 = tEl('t-durum'); yaz(D2.firstElementChild, document.getElementById('hud-location').textContent.replace(/^\S+ • /, m => m) + '  ' + document.getElementById('hud-time').textContent);
    [gameState.hp, gameState.stamina, gameState.thirst, gameState.life.hunger].forEach((v, i) => { const e = D2.children[i + 1], y = Math.round(Math.max(0, Math.min(100, v ?? 100))); if (e._v === y) return; e._v = y; e.querySelector('i').style.transform = `scaleX(${y / 100})`; e.classList.toggle('t-az', y < 25); });
    yaz(tEl('t-para'), document.getElementById('hud-money').textContent); const a = Math.ceil(gameState.wanted || 0); gor(tEl('t-aranma'), a > 0); if (tEl('t-aranma')._v !== a) { tEl('t-aranma')._v = a; tEl('t-aranma').innerHTML = '★'.repeat(Math.min(5, a)) + '<s>' + '★'.repeat(Math.max(0, 5 - a)) + '</s>'; }
    const m = GAME.missions?.active, hedef = m ? (document.getElementById('gm-objective')?.textContent || m.def.title || '') : gameState.activeJob ? gameState.missionText : ''; yaz(tEl('t-gorev'), hedef.trim());
  }; }

// ---------- Tek başlangıç ekranı: yaş, dönem, tema ----------
const T_BASLA = document.createElement('div'); T_BASLA.id = 't-basla'; T_BASLA.hidden = true; T_BASLA.setAttribute('role', 'dialog'); T_BASLA.setAttribute('aria-labelledby', 't-basla-ad');
T_BASLA.innerHTML = `<form><h2 id="t-basla-ad">Yeni hayat</h2><div style="display:grid;gap:16px"><fieldset><legend>Kaç yaşındasın?</legend><div class="t-yas"><button type="button" data-y="-1" aria-label="Azalt">−</button><input name="yas" type="number" inputmode="numeric" min="1" max="120" required aria-label="Yaş"><button type="button" data-y="1" aria-label="Artır">+</button></div><p class="t-hata" role="alert"></p></fieldset>
<fieldset><legend>Görünüm</legend><div class="t-sec t-iki"><label><input type="radio" name="tema" value="acik"><b>Açık</b>Krem paneller</label><label><input type="radio" name="tema" value="koyu"><b>Koyu</b>Lacivert paneller</label></div></fieldset></div>
<fieldset><legend>Hangi yılda yaşayacaksın?</legend><div class="t-sec">${[[2028, 'Jetpack, akıllı telefon, bütün araçlar'], [1990, 'Tuğla telefon, eski arabalar'], [1950, 'Tramvay, PTT kulübesi, siyah beyaz film']].map(([y, d]) => `<label><input type="radio" name="yil" value="${y}"><b>${y}</b>${d}</label>`).join('')}</div></fieldset>
<div class="t-alt"><button type="submit" class="t-git">Şehre gir</button><button type="button" data-karakter>Karakterimi düzenle</button><button type="button" data-geri>Geri</button></div></form>`;
document.body.appendChild(T_BASLA);
function tTamEkran() { if (F.controls !== 'touch') return; const e = document.documentElement; try { const p = document.fullscreenElement ? null : e.requestFullscreen?.({ navigationUI: 'hide' }); Promise.resolve(p).then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); } catch (h) {} }
function tBaslaAc() {
  const f = T_BASLA.querySelector('form'), yas = readSetting('bogaz2028-age', null); f.yas.value = Number.isInteger(yas) ? yas : 14; f.tema.value = R.theme || 'koyu'; f.yil.value = String(readSetting('bogaz2028-j-year', 2028)); if (!f.yil.value) f.yil.value = '2028'; T_BASLA.querySelector('.t-hata').textContent = ''; T_BASLA.hidden = false; return true;
}
{ const f = T_BASLA.querySelector('form'); f.noValidate = true;
  f.addEventListener('click', e => { const y = e.target.closest('[data-y]'); if (y) f.yas.value = Math.max(1, Math.min(120, (Number(f.yas.value) || 14) + Number(y.dataset.y))); if (e.target.closest('[data-geri]')) T_BASLA.hidden = true; if (e.target.closest('[data-karakter]')) gir(true); });
  f.addEventListener('change', e => { if (e.target.name === 'tema') rSetTheme(e.target.value); });
  T_BASLA.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') T_BASLA.hidden = true; });
  const gir = duzenle => {
    const yas = Number(f.yas.value); if (!Number.isInteger(yas) || yas < 1 || yas > 120) { T_BASLA.querySelector('.t-hata').textContent = '1 ile 120 arasında bir sayı yaz.'; f.yas.focus(); return; }
    initAudio(); tTamEkran(); const yil = Number(f.yil.value) || 2028; rSetTheme(f.tema.value); saveSetting('bogaz2028-age', yas); saveSetting('bogaz2028-j-year', yil); jApply(yil); J.menuAccepted = false; T_BASLA.hidden = true; gameState.timeMinutes = 16 * 60 + 20;
    if (duzenle) return beginLife(yas); gameState.age = yas; gameState.life.age = yas; gameState.life.created = true; C.dead = false; cApplyProfile(); beginLife(yas); cSave();
  };
  f.addEventListener('submit', e => { e.preventDefault(); gir(false); });
}
requestPlay = function () {
  if (!GAME.ready || gameState.phase !== 'menu') return false; if (!F.pendingResume) return tBaslaAc();
  F.pendingResume = false; if (!cLoad()) { showToast('Kayıt yüklenemedi. Mevcut kayıt korundu.', 'amber'); return false; } tTamEkran(); J.menuAccepted = true; fContinuePlay(); return true;
};
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (F.controls === 'touch') e.preventDefault(); });
// Dokunmatikte klavye kısaltmaları yazılmaz.
for (const b of document.querySelectorAll('#menu-drawer button')) { b._klavye = b.innerHTML; b._dokun = b.innerHTML.replace(/\s*[([](F5|[A-Z0-9])[)\]]/g, ''); }
{ const eski = fSetControls; fSetControls = function (m, k) { const r = eski(m, k), d = F.controls === 'touch'; for (const b of document.querySelectorAll('#menu-drawer button')) { const h = d ? b._dokun : b._klavye; if (h && b.innerHTML !== h) b.innerHTML = h; } for (const p of document.querySelectorAll('#menu-drawer > :not(button):last-child')) p.style.display = d ? 'none' : ''; return r; }; fSetControls(F.controls, false); }

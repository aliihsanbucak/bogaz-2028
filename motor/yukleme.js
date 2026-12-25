// ===== [T] YÜKLEME EKRANI: dünya parça parça kurulur, ekran hiç donmuş görünmez =====
// iva.html'in başında yüklenir; oyunun kendi betiklerinden önce çalışır.
const TY = window.TY = { acik: true, t0: performance.now(), oran: 0, adimlar: [] };
TY.goster = (yazi, oran) => {
  const e = document.getElementById('t-yukleme'); if (!e) return;
  if (yazi) e.querySelector('.t-adim').textContent = yazi;
  if (oran !== undefined) { TY.oran = Math.max(TY.oran, oran); e.querySelector('.t-cubuk i').style.transform = `scaleX(${TY.oran})`; e.querySelector('.t-cubuk').setAttribute('aria-valuenow', Math.round(TY.oran * 100)); }
};
// Tarayıcıya çizim fırsatı verir. Arka plandaki sekmede rAF durduğu için zamanlayıcı da kurulur.
TY.nefes = (yazi, oran) => { TY.adimlar.push([yazi, Math.round(performance.now() - TY.t0)]); TY.goster(yazi, oran); return new Promise(r => { let b = false; const f = () => { if (!b) { b = true; r(); } }; requestAnimationFrame(() => setTimeout(f, 0)); setTimeout(f, 60); }); };
TY.bitir = () => { const e = document.getElementById('t-yukleme'); TY.acik = false; TY.sure = Math.round(performance.now() - TY.t0); if (!e) return; e.classList.add('t-bitti'); setTimeout(() => e.remove(), 450); };

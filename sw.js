// Oyun bir kez açılınca internetsiz de çalışır. Sayfa ve motor önce ağdan, model ve kütüphane önce bellekten gelir.
const AD = 'bogaz-5';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(a => a.startsWith('bogaz-') && a !== AD).map(a => caches.delete(a)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const sakla = r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); } return r; };
  if (/\/(modeller|kutuphane)\//.test(u.pathname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(sakla)));
  else e.respondWith(fetch(e.request).then(sakla).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

/* KZZ Football Live service worker — offline mode (2026-12-21).
   Shell + JSONs precached. Same-origin JSON: network-first, cache fallback
   (fresh online, last saved data offline). Static assets: stale-while-revalidate.
   ESPN/Sofascore API GETs: network-first, cache fallback, so live scores stay
   fresh online and the last fetched data shows offline. Navigation: network-first. */
const CACHE = 'kzz-v825';
/* Perf 2026-12-21: precache was 1.64MB (squads/analyses/player-photos
   alone ~685KB) competing with first paint. Shell + small JSON only;
   big JSONs are still runtime-cached network-first on first use. */
const STATICS = ['./', './index.html', './app.js?v=821', './styles.css?v=792', './manifest.json',
  './icon-192.png', './favicon.ico',
  './teams_mm.json', './team_info.json', './news.json', './transfers.json',
  './predictions.json', './scorers.json', './previews.json'];
const API_HOSTS = ['site.api.espn.com', 'site.web.api.espn.com',
  'sports.core.api.espn.com', 'www.sofascore.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(STATICS.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
function networkFirst(e) {
  return fetch(e.request).then((r) => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then((ch) => ch.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request).then((r) => r || new Response(
    JSON.stringify({ offline: true }), { status: 503, headers: { 'Content-Type': 'application/json' } })));
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) {
    if (API_HOSTS.includes(url.hostname)) e.respondWith(networkFirst(e));
    return;
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then((r) => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE).then((ch) => ch.put(e.request, c)); }
        return r;
      }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }
  if (url.pathname.endsWith('.json')) { e.respondWith(networkFirst(e)); return; }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const net = fetch(e.request).then((r) => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE).then((ch) => ch.put(e.request, c)); }
        return r;
      }).catch(() => cached);
      return cached || net;
    })
  );
});

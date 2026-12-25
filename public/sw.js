// Keeps the 3D model, the food renders, the background textures and the photos on the visitor's device, so a second visit starts at once.
// Pages, scripts and styles are never touched: a new version of the site shows straight away.
// A photo's address changes with the photo (?v=), so a stored one is always right, and the version it replaces is thrown away.
// Models, food and textures keep their address: a copy older than a day is still shown, then refreshed in the background.
// Change the number below after replacing one of those.
const CACHE = 'honk-3d-1', DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('honk-3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), photo = u.pathname.includes('/images/') && u.searchParams.has('v');
  if (q.method !== 'GET' || u.origin !== location.origin || !(photo || /\/(models|food|textures)\/[^/]+$/.test(u.pathname)) || q.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const keep = async r => { if (photo) await c.delete(q, { ignoreSearch: true, ignoreVary: true }); await c.put(q, r); };
    const hit = await c.match(q, { ignoreVary: true }), fresh = () => fetch(q).then(r => { if (r.status === 200) e.waitUntil(keep(r.clone()).catch(() => {})); return r; });
    if (!hit) return fresh();
    if (!photo && !(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(fresh().catch(() => {}));
    return hit;
  }));
});

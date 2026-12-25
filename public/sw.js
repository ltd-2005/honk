// Keeps the 3D model, the food renders and the background textures on the visitor's device, so a second visit starts at once.
// A copy older than a day is still shown, then refreshed in the background. Photos, pages, scripts and styles are never touched:
// a new photo or a new version of the site shows straight away. Change the number below after replacing a model or a food render.
const CACHE = 'honk-3d-1', DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('honk-3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !/\/(models|food|textures)\/[^/]+$/.test(u.pathname) || q.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(q, { ignoreVary: true }), fresh = () => fetch(q).then(r => { if (r.status === 200) c.put(q, r.clone()); return r; });
    if (!hit) return fresh();
    if (!(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(fresh().catch(() => {}));
    return hit;
  }));
});

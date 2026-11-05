// Network first, cache as a fallback, so the tuner still opens with no signal.
const CACHE = 'insonified-tuner-v2';
const SHELL = ['/', '/app.js', '/pitch.js', '/fonts/outfit-800.woff2', '/fonts/jetbrains-mono-500.woff2', '/favicon.svg', '/apple-touch-icon.png', '/manifest.webmanifest', '/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const fromCache = () => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('/'));
  const net = fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy))); }
    return res;
  });
  // bad signal at a gig: give the network 3 seconds, then use what's cached
  const slow = new Promise((resolve) => setTimeout(resolve, 3000)).then(fromCache).then((r) => r || net);
  e.respondWith(Promise.race([net, slow]).catch(fromCache));
});

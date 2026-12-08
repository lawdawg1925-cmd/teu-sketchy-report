// Service worker for the TEU Sketchy Report launcher.
// Caches ONLY the launcher's own files so Android Chrome treats it as installable.
// The Sketchy Report app itself (script.google.com) is never cached or touched here.
const CACHE = 'teu-sketchy-launcher-v1';
const FILES = [
  './', './index.html', './manifest.webmanifest', './favicon.ico',
  './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/favicon-32.png', './icons/ncpo_logo.png', './icons/pnp_logo.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('teu-sketchy-launcher-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Network first, fall back to the stored launcher copy when offline.
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html'))));
});

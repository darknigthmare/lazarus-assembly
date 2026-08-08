const CACHE = 'lazarus-assembly-v1';
const ASSETS = ['/', '/index.html', '/manifest.webmanifest', '/assets/icon.svg', '/src/styles.css', '/src/data.js', '/src/logic.js', '/src/audio.js', '/src/visuals.js', '/src/app.js'];
self.addEventListener('install', (event) => { event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).then((response) => { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); return response; }).catch(() => caches.match(event.request).then((response) => response || caches.match('/index.html'))));
});

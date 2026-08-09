const CACHE_PREFIX = 'lazarus-assembly-';
const CACHE_VERSION = '1.1.0';
const APP_CACHE = `${CACHE_PREFIX}${CACHE_VERSION}`;
const scopeUrl = new URL(self.registration.scope);
const appUrl = (relativePath) => new URL(relativePath, scopeUrl).href;

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './src/styles.css',
  './src/data.js',
  './src/logic.js',
  './src/audio.js',
  './src/visuals.js',
  './src/app.js'
].map(appUrl);

const PUBLIC_ASSET_PATHS = new Set(PRECACHE_URLS.slice(2).map((url) => new URL(url).pathname));
const OFFLINE_DOCUMENT = appUrl('./index.html');

function isCacheable(response) {
  return Boolean(response?.ok && ['basic', 'default'].includes(response.type));
}

async function fetchAndCache(request) {
  const response = await fetch(request);
  if (isCacheable(response)) {
    try {
      const cache = await caches.open(APP_CACHE);
      await cache.put(request, response.clone());
    } catch {
      // A cache quota or storage failure must never hide a valid network response.
    }
  }
  return response;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    await cache.addAll(PRECACHE_URLS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== APP_CACHE)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== scopeUrl.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const networkResponse = await fetchAndCache(request);
        if (networkResponse.status < 500) return networkResponse;
      } catch {}
      const cache = await caches.open(APP_CACHE);
      return (await cache.match(request))
        || (await cache.match(OFFLINE_DOCUMENT))
        || new Response('Application indisponible hors ligne.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
    })());
    return;
  }

  if (!PUBLIC_ASSET_PATHS.has(url.pathname)) return;

  const networkResponse = fetchAndCache(request).catch(() => null);
  event.waitUntil(networkResponse.then(() => undefined));
  event.respondWith((async () => {
    const cache = await caches.open(APP_CACHE);
    const cachedResponse = await cache.match(request);
    return cachedResponse
      || (await networkResponse)
      || new Response('Ressource indisponible hors ligne.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
  })());
});

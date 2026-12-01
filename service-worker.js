const CACHE_PREFIX = 'lazarus-assembly-';
const CACHE_VERSION = '1.18.0';
const APP_CACHE = `${CACHE_PREFIX}${CACHE_VERSION}`;
const scopeUrl = new URL(self.registration.scope);
const appUrl = (relativePath) => new URL(relativePath, scopeUrl).href;
const ART_ASSET_PREFIX = new URL('./assets/art/', scopeUrl).pathname;

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/art/v1/core/title-subject.jpg',
  './assets/art/v1/core/setup-capsule.jpg',
  './assets/art/v1/icons/icon-192.png',
  './assets/art/v1/icons/icon-512.png',
  './assets/art/v1/icons/icon-maskable-512.png',
  './assets/art/v3/core/assembly-stage.jpg',
  './assets/art/v3/core/surgery-stage.jpg',
  './assets/art/v3/core/habitat-standing.jpg',
  './assets/art/v3/core/habitat-resting.jpg',
  './assets/art/v3/subject/portrait.jpg',
  './assets/art/v3/branding/nex-mark.jpg',
  './assets/art/v3/tutorial/time.jpg',
  './assets/art/v3/tutorial/relationship.jpg',
  './assets/art/v3/tutorial/outside.jpg',
  './assets/art/v3/tutorial/day14.jpg',
  './assets/art/v3/textures/nex-grain.jpg',
  './assets/art/v3/icons/tabs/habitat.jpg',
  './assets/art/v3/icons/tabs/clinic.jpg',
  './assets/art/v3/icons/tabs/training.jpg',
  './assets/art/v3/icons/tabs/city.jpg',
  './assets/art/v3/icons/tabs/workshop.jpg',
  './assets/art/v3/icons/tabs/records.jpg',
  './assets/art/v3/icons/difficulty/story.jpg',
  './assets/art/v3/icons/difficulty/standard.jpg',
  './assets/art/v3/icons/difficulty/survival.jpg',
  './assets/art/v4/surfaces/screen-atmosphere.jpg',
  './assets/art/v4/surfaces/panel-surface.jpg',
  './assets/art/v4/surfaces/panel-active.jpg',
  './assets/art/v4/overlays/vignette.jpg',
  './assets/art/v4/overlays/side-shade.jpg',
  './assets/art/v4/overlays/bottom-shade.jpg',
  './assets/art/v4/effects/awakening-flare.jpg',
  './assets/art/v4/ui/calibration-scan.jpg',
  './assets/art/v4/ui/biosignal.jpg',
  './src/styles.css',
  './src/art.js',
  './src/data.js',
  './src/logic.js',
  './src/audio.js',
  './src/visuals.js',
  './src/explicit.js',
  './src/identity.js',
  './src/dialogue.js',
  './src/cinematics.js',
  './src/gamepad.js',
  './src/campaign.js',
  './src/barks.js',
  './src/twins.js',
  './src/morgue.js',
  './src/farm.js',
  './src/caisson.js',
  './src/generations.js',
  './src/excursions.js',
  './src/excursion-play.js',
  './src/meta.js',
  './src/i18n.js',
  './src/boot-locale.js',
  './src/locales/en.js',
  './src/locales/en-ui.js',
  './src/l10n-dom.js',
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

  const isNarrativeArt = url.pathname.startsWith(ART_ASSET_PREFIX);
  if (!PUBLIC_ASSET_PATHS.has(url.pathname) && !isNarrativeArt) return;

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

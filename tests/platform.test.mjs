import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import {
  createDevServer,
  DEFAULT_HOST,
  publicFileForRequest
} from '../tools/dev-server.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const APP_CACHE = 'lazarus-assembly-1.19.0-visuals-3';

async function startServer(t) {
  const server = createDevServer({ root: ROOT });
  server.listen(0, DEFAULT_HOST);
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  const { port } = server.address();
  return `http://${DEFAULT_HOST}:${port}`;
}

function cacheKey(request) {
  return typeof request === 'string' ? request : request.url;
}

class MemoryCache {
  constructor() {
    this.responses = new Map();
  }

  async addAll() {}

  async match(request) {
    const response = this.responses.get(cacheKey(request));
    return response?.clone();
  }

  async put(request, response) {
    this.responses.set(cacheKey(request), response.clone());
  }
}

async function serviceWorkerHarness() {
  const listeners = {};
  const stores = new Map();
  let fetchImplementation = async () => new Response('network', { status: 200 });
  let claimed = false;

  const cacheStorage = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new MemoryCache());
      return stores.get(name);
    },
    async keys() {
      return [...stores.keys()];
    },
    async delete(name) {
      return stores.delete(name);
    }
  };

  const self = {
    registration: { scope: 'https://example.test/' },
    clients: { async claim() { claimed = true; } },
    async skipWaiting() {},
    addEventListener(type, listener) { listeners[type] = listener; }
  };

  const source = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  vm.runInNewContext(source, {
    URL,
    Set,
    Promise,
    Response,
    self,
    caches: cacheStorage,
    fetch: (request) => fetchImplementation(request)
  }, { filename: 'service-worker.js' });

  return {
    listeners,
    stores,
    setFetch(implementation) { fetchImplementation = implementation; },
    wasClaimed() { return claimed; }
  };
}

function dispatchFetch(listener, request) {
  const lifetime = [];
  let responsePromise = null;
  listener({
    request,
    waitUntil(promise) { lifetime.push(Promise.resolve(promise)); },
    respondWith(promise) { responsePromise = Promise.resolve(promise); }
  });
  return { lifetime, responsePromise };
}

test('le serveur local reste sur la boucle locale et résout uniquement les fichiers publics', () => {
  assert.equal(DEFAULT_HOST, '127.0.0.1');
  assert.equal(publicFileForRequest('/'), 'index.html');
  assert.equal(publicFileForRequest('/src/app.js?cache=1'), 'src/app.js');
  assert.equal(publicFileForRequest('/health.json'), 'public/health.json');
  assert.equal(publicFileForRequest('/robots.txt'), 'public/robots.txt');
  assert.equal(publicFileForRequest('/sitemap.xml'), 'public/sitemap.xml');
  assert.equal(publicFileForRequest('/.well-known/security.txt'), 'public/.well-known/security.txt');
  assert.equal(publicFileForRequest('/assets/art/v1/missions/pharmacy.jpg'), 'assets/art/v1/missions/pharmacy.jpg');
  assert.equal(publicFileForRequest('/assets/art/v3/core/assembly-stage.jpg'), 'assets/art/v3/core/assembly-stage.jpg');
  assert.equal(publicFileForRequest('/assets/art/v4/ui/biosignal.jpg'), 'assets/art/v4/ui/biosignal.jpg');
  assert.equal(publicFileForRequest('/assets/art/v1/missions/inconnu.jpg'), null);
  assert.equal(publicFileForRequest('/.env.local'), null);
  assert.equal(publicFileForRequest('/.git/config'), null);
  assert.equal(publicFileForRequest('/package.json'), null);
  assert.equal(publicFileForRequest('/..%5Clazarus-assembly.zip'), null);
});

test('le serveur renvoie les ressources publiques et de vrais 404 pour les secrets', async (t) => {
  const baseUrl = await startServer(t);
  const appResponse = await fetch(`${baseUrl}/src/app.js`);
  assert.equal(appResponse.status, 200);
  assert.match(appResponse.headers.get('content-type'), /^text\/javascript/);
  assert.match(await appResponse.text(), /from '\.\/logic\.js'/);

  const artResponse = await fetch(`${baseUrl}/assets/art/v1/core/title-subject.jpg`);
  assert.equal(artResponse.status, 200);
  assert.equal(artResponse.headers.get('content-type'), 'image/jpeg');
  assert.equal(artResponse.headers.get('cache-control'), 'public, max-age=31536000, immutable');

  const v4ArtResponse = await fetch(`${baseUrl}/assets/art/v4/surfaces/panel-surface.jpg`);
  assert.equal(v4ArtResponse.status, 200);
  assert.equal(v4ArtResponse.headers.get('content-type'), 'image/jpeg');
  assert.equal(v4ArtResponse.headers.get('cache-control'), 'public, max-age=31536000, immutable');

  const healthResponse = await fetch(`${baseUrl}/health.json`);
  assert.equal(healthResponse.status, 200);
  assert.match(healthResponse.headers.get('content-type'), /^application\/json/);
  const health = await healthResponse.json();
  assert.equal(health.status, 'ok');
  assert.equal(health.version, '1.19.0');

  const securityResponse = await fetch(`${baseUrl}/.well-known/security.txt`);
  assert.equal(securityResponse.status, 200);
  assert.match(securityResponse.headers.get('content-type'), /^text\/plain/);

  for (const pathname of ['/.env.local', '/.git/config', '/.vercel/project.json', '/package.json', '/missing.js']) {
    const response = await fetch(`${baseUrl}${pathname}`);
    assert.equal(response.status, 404, pathname);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }

  const headResponse = await fetch(`${baseUrl}/index.html`, { method: 'HEAD' });
  assert.equal(headResponse.status, 200);
  assert.equal(await headResponse.text(), '');
});

test('le service worker ignore les requêtes externes et les fichiers non publics', async () => {
  const harness = await serviceWorkerHarness();
  const external = dispatchFetch(harness.listeners.fetch, {
    method: 'GET', url: 'https://cdn.example/app.js', mode: 'cors'
  });
  const secret = dispatchFetch(harness.listeners.fetch, {
    method: 'GET', url: 'https://example.test/.env.local', mode: 'cors'
  });
  assert.equal(external.responsePromise, null);
  assert.equal(secret.responsePromise, null);
  assert.equal(external.lifetime.length, 0);
  assert.equal(secret.lifetime.length, 0);
});

test('le service worker ne remplace jamais un asset sain par une réponse en erreur', async () => {
  const harness = await serviceWorkerHarness();
  const cache = await harness.stores.get(APP_CACHE) || new MemoryCache();
  harness.stores.set(APP_CACHE, cache);
  const request = { method: 'GET', url: 'https://example.test/src/app.js', mode: 'cors' };
  await cache.put(request, new Response('version-cachee', { status: 200 }));
  harness.setFetch(async () => new Response('erreur-amont', { status: 500 }));

  const dispatched = dispatchFetch(harness.listeners.fetch, request);
  const response = await dispatched.responsePromise;
  await Promise.all(dispatched.lifetime);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'version-cachee');
  assert.equal(await (await cache.match(request)).text(), 'version-cachee');
});

test('le service worker accepte et conserve les illustrations versionnées', async () => {
  const harness = await serviceWorkerHarness();
  const cache = new MemoryCache();
  harness.stores.set(APP_CACHE, cache);
  const request = { method: 'GET', url: 'https://example.test/assets/art/v4/ui/biosignal.jpg', mode: 'cors' };
  harness.setFetch(async () => new Response('illustration', { status: 200 }));

  const online = dispatchFetch(harness.listeners.fetch, request);
  const onlineResponse = await online.responsePromise;
  await Promise.all(online.lifetime);
  assert.equal(await onlineResponse.text(), 'illustration');

  harness.setFetch(async () => { throw new Error('offline'); });
  const offline = dispatchFetch(harness.listeners.fetch, request);
  const offlineResponse = await offline.responsePromise;
  assert.equal(await offlineResponse.text(), 'illustration');
});

test('la navigation utilise le réseau puis le document hors ligne en repli', async () => {
  const harness = await serviceWorkerHarness();
  const cache = new MemoryCache();
  harness.stores.set(APP_CACHE, cache);
  await cache.put('https://example.test/index.html', new Response('document-hors-ligne', { status: 200 }));
  harness.setFetch(async () => { throw new Error('offline'); });

  const dispatched = dispatchFetch(harness.listeners.fetch, {
    method: 'GET', url: 'https://example.test/dossier', mode: 'navigate'
  });
  const response = await dispatched.responsePromise;
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'document-hors-ligne');

  harness.setFetch(async () => new Response('service-amont-indisponible', { status: 503 }));
  const serverFailure = dispatchFetch(harness.listeners.fetch, {
    method: 'GET', url: 'https://example.test/laboratoire', mode: 'navigate'
  });
  const fallbackResponse = await serverFailure.responsePromise;
  assert.equal(fallbackResponse.status, 200);
  assert.equal(await fallbackResponse.text(), 'document-hors-ligne');
});

test('l’activation ne supprime que les anciennes caches Lazarus', async () => {
  const harness = await serviceWorkerHarness();
  harness.stores.set(APP_CACHE, new MemoryCache());
  harness.stores.set('lazarus-assembly-ancienne', new MemoryCache());
  harness.stores.set('autre-application', new MemoryCache());
  const lifetime = [];
  harness.listeners.activate({ waitUntil(promise) { lifetime.push(Promise.resolve(promise)); } });
  await Promise.all(lifetime);

  assert.equal(harness.stores.has(APP_CACHE), true);
  assert.equal(harness.stores.has('lazarus-assembly-ancienne'), false);
  assert.equal(harness.stores.has('autre-application'), true);
  assert.equal(harness.wasClaimed(), true);
});

test('les planches standard et explicites se chargent à la demande dans leurs packs indépendants', async () => {
  const harness = await serviceWorkerHarness();
  for (const edition of ['v5', 'x1']) {
    const request = { method: 'GET', url: `https://example.test/assets/art/${edition}/sprites/l7/idle.png`, mode: 'cors' };
    harness.setFetch(async () => new Response(edition, { status: 200 }));
    const read = dispatchFetch(harness.listeners.fetch, request);
    assert.equal(await (await read.responsePromise).text(), edition);
    await Promise.all(read.lifetime);
    const cache = harness.stores.get(`${APP_CACHE}/${edition}/act5`);
    assert.equal(await (await cache.match(request)).text(), edition);
    if (edition === 'v5') assert.equal(harness.stores.size, 1);
  }
});

import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export const DEFAULT_HOST = '127.0.0.1';

const PUBLIC_FILES = Object.freeze({
  '/': 'index.html',
  '/index.html': 'index.html',
  '/manifest.webmanifest': 'manifest.webmanifest',
  '/service-worker.js': 'service-worker.js',
  '/assets/icon.svg': 'assets/icon.svg',
  '/src/styles.css': 'src/styles.css',
  '/src/data.js': 'src/data.js',
  '/src/logic.js': 'src/logic.js',
  '/src/audio.js': 'src/audio.js',
  '/src/visuals.js': 'src/visuals.js',
  '/src/app.js': 'src/app.js'
});

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8'
});

function textResponse(res, status, message, headers = {}) {
  const body = `${message}\n`;
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers
  });
  res.end(body);
}

export function publicFileForRequest(rawUrl = '/') {
  let url;
  try {
    url = new URL(rawUrl, 'http://localhost');
  } catch {
    return null;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }

  if (pathname.includes('\\') || pathname.includes('\0')) return null;
  return Object.hasOwn(PUBLIC_FILES, pathname) ? PUBLIC_FILES[pathname] : null;
}

export function createDevServer(options = {}) {
  const root = path.resolve(options.root || process.cwd());

  return http.createServer(async (req, res) => {
    const method = req.method || 'GET';
    if (!['GET', 'HEAD'].includes(method)) {
      textResponse(res, 405, 'Méthode non autorisée.', { Allow: 'GET, HEAD' });
      return;
    }

    const publicFile = publicFileForRequest(req.url || '/');
    if (!publicFile) {
      textResponse(res, 404, 'Ressource introuvable.');
      return;
    }

    try {
      // publicFile comes exclusively from the immutable allowlist above.
      const target = path.join(root, ...publicFile.split('/'));
      const data = await readFile(target);
      const extension = path.extname(publicFile).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[extension] || 'application/octet-stream',
        'Content-Length': data.length,
        'Cache-Control': extension === '.html' ? 'no-cache' : 'public, max-age=60',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(method === 'HEAD' ? undefined : data);
    } catch (error) {
      if (error?.code === 'ENOENT' || error?.code === 'EISDIR') {
        textResponse(res, 404, 'Ressource introuvable.');
        return;
      }
      console.error('Erreur du serveur de développement.', error);
      textResponse(res, 500, 'Erreur interne du serveur.');
    }
  });
}

const entryPoint = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : '';
if (entryPoint === import.meta.url) {
  const port = Number(process.env.PORT || 4173);
  const host = process.env.HOST || DEFAULT_HOST;
  const server = createDevServer();
  server.listen(port, host, () => {
    console.log(`LAZARUS // ASSEMBLY disponible sur http://${host}:${port}`);
  });
}

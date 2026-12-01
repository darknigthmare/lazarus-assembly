import http from 'node:http';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { ART_FILE_PATHS, SPRITE_FILE_INDEX } from '../src/art.js';

const index = JSON.parse(readFileSync(new URL(SPRITE_FILE_INDEX), 'utf8'));
const spriteFiles = ['assets/art/v5/sprite-files.json', ...index.files];

export const DEFAULT_HOST = '127.0.0.1';

const PUBLIC_FILES = Object.freeze({
  '/': 'index.html',
  '/index.html': 'index.html',
  '/manifest.webmanifest': 'manifest.webmanifest',
  '/service-worker.js': 'service-worker.js',
  '/health.json': 'public/health.json',
  '/robots.txt': 'public/robots.txt',
  '/sitemap.xml': 'public/sitemap.xml',
  '/.well-known/security.txt': 'public/.well-known/security.txt',
  '/PRIVACY.md': 'PRIVACY.md',
  '/SUPPORT.md': 'SUPPORT.md',
  '/CREDITS.md': 'CREDITS.md',
  '/COMMERCIAL_RELEASE.md': 'COMMERCIAL_RELEASE.md',
  '/assets/icon.svg': 'assets/icon.svg',
  ...Object.fromEntries([...ART_FILE_PATHS, ...spriteFiles].map((file) => [`/${file}`, file])),
  '/src/styles.css': 'src/styles.css',
  '/src/art.js': 'src/art.js',
  '/src/sprite-art.js': 'src/sprite-art.js',
  '/src/module-art.js': 'src/module-art.js',
  '/src/interaction-fx.js': 'src/interaction-fx.js',
  '/src/interaction-fx.css': 'src/interaction-fx.css',
  '/src/module-art.css': 'src/module-art.css',
  '/src/act-art.js': 'src/act-art.js',
  '/src/surface-art.js': 'src/surface-art.js',
  '/src/act-art.css': 'src/act-art.css',
  '/src/ui-plate-art.js': 'src/ui-plate-art.js',
  '/src/story-art.js': 'src/story-art.js',
  '/src/scene-dressing.js': 'src/scene-dressing.js',
  '/src/tactical-art.js': 'src/tactical-art.js',
  '/src/data.js': 'src/data.js',
  '/src/logic.js': 'src/logic.js',
  '/src/audio.js': 'src/audio.js',
  '/src/visuals.js': 'src/visuals.js',
  '/src/explicit.js': 'src/explicit.js',
  '/src/identity.js': 'src/identity.js',
  '/src/dialogue.js': 'src/dialogue.js',
  '/src/cinematics.js': 'src/cinematics.js',
  '/src/gamepad.js': 'src/gamepad.js',
  '/src/campaign.js': 'src/campaign.js',
  '/src/barks.js': 'src/barks.js',
  '/src/twins.js': 'src/twins.js',
  '/src/morgue.js': 'src/morgue.js',
  '/src/farm.js': 'src/farm.js',
  '/src/caisson.js': 'src/caisson.js',
  '/src/generations.js': 'src/generations.js',
  '/src/excursions.js': 'src/excursions.js',
  '/src/excursion-play.js': 'src/excursion-play.js',
  '/src/meta.js': 'src/meta.js',
  '/src/i18n.js': 'src/i18n.js',
  '/src/boot-locale.js': 'src/boot-locale.js',
  '/src/locales/en.js': 'src/locales/en.js',
  '/src/locales/en-ui.js': 'src/locales/en-ui.js',
  '/src/l10n-dom.js': 'src/l10n-dom.js',
  '/src/app.js': 'src/app.js'
});

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.png': 'image/png'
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
      const isVersionedArt = /^assets\/art\/[vx]\d+\//.test(publicFile);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[extension] || 'application/octet-stream',
        'Content-Length': data.length,
        'Cache-Control': extension === '.html'
          ? 'no-cache'
          : isVersionedArt
            ? 'public, max-age=31536000, immutable'
            : 'public, max-age=60',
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

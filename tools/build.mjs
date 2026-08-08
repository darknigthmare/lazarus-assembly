import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const dist = path.join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const entry of ['index.html', 'manifest.webmanifest', 'service-worker.js', 'src', 'assets']) {
  await cp(path.join(root, entry), path.join(dist, entry), { recursive: true });
}
console.log('Build statique créé dans dist/.');

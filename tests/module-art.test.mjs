import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { SLOT_DEFS } from '../src/data.js';
import { moduleArt, MODULE_ART_PATHS } from '../src/module-art.js';

test('chaque emplacement jouable possède un film et un équipement distincts', () => {
  const images = SLOT_DEFS.flatMap(({ id }) => ['scan', 'equipment'].map(view => moduleArt(id, view)));
  assert.equal(new Set(images).size, SLOT_DEFS.length * 2);
  assert.equal(MODULE_ART_PATHS.length, images.length);
  for (const image of images) {
    const path = fileURLToPath(image);
    assert.ok(existsSync(path), path);
    assert.ok(MODULE_ART_PATHS.some(asset => path.endsWith('/' + asset)));
    assert.equal(readFileSync(path).readUInt16BE(0), 0xffd8);
  }
  assert.equal(moduleArt('unknown'), '');
  assert.equal(moduleArt('brain', 'unknown'), '');
});

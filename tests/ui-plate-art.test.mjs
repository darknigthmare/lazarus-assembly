import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ACHIEVEMENTS, KNOWLEDGE_NODES, PROVENANCES, TOUCH_MODES } from '../src/meta.js';
import { ROOMS_GEN } from '../src/generations.js';
import { DISGUISES } from '../src/morgue.js';
import { PLATE_ART, PLATE_FILE_PATHS } from '../src/ui-plate-art.js';

test('les gravures correspondent à toutes les entrées des écrans de campagne et de soin', () => {
  const groups = {
    knowledge: KNOWLEDGE_NODES.map(node => node.id),
    achievements: ACHIEVEMENTS.map(achievement => achievement.id),
    provenance: Object.keys(PROVENANCES),
    gestures: [...Object.keys(TOUCH_MODES), 'crisis'],
    rooms: ROOMS_GEN.map(room => room.id),
    disguises: Object.keys(DISGUISES)
  };
  const hashes = new Set();
  for (const [group, ids] of Object.entries(groups)) {
    assert.deepEqual(new Set(Object.keys(PLATE_ART[group])), new Set(ids));
    for (const id of ids) {
      const path = `assets/art/v5/icons/${group}/${id}.png`;
      const url = new URL('../' + path, import.meta.url);
      assert.equal(PLATE_ART[group][id], url.href);
      assert.ok(PLATE_FILE_PATHS.includes(path), path);
      const bytes = readFileSync(url);
      assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', path);
      assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [256, 256], path);
      assert.ok(bytes[25] === 6 || (bytes[25] === 3 && bytes.includes(Buffer.from('tRNS'))), path);
      hashes.add(createHash('sha256').update(bytes).digest('hex'));
    }
  }
  assert.equal(hashes.size, PLATE_FILE_PATHS.length);
});

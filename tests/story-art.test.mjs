import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { ART_FILE_PATHS, artFor } from '../src/art.js';
import { STORY_ART, EXPLICIT_STORY_ART } from '../src/story-art.js';
import { ENDINGS, RANDOM_EVENTS } from '../src/data.js';
import { EXCURSIONS } from '../src/excursions.js';
import { publicFileForRequest } from '../tools/dev-server.mjs';
import { endingCinematic } from '../src/cinematics.js';

test('chaque événement ajouté, fin ajoutée et nœud de sortie possède sa propre illustration', () => {
  const expected = {
    events: RANDOM_EVENTS.filter(event => event.act).map(event => event.id),
    endings: Object.keys(ENDINGS).filter(id => ENDINGS[id].act),
    excursions: EXCURSIONS.flatMap(ex => Object.keys(ex.nodes).map(id => ex.id + '-' + id))
  };
  for (const [group, ids] of Object.entries(expected)) {
    assert.deepEqual(Object.keys(STORY_ART[group]).sort(), ids.sort());
    assert.equal(new Set(Object.values(STORY_ART[group])).size, ids.length);
    for (const id of ids) {
      assert.match(artFor(group, id), new RegExp('/v5/' + group + '/' + id + '[.]jpg$'));
      if (group === 'endings') {
        for (const shot of endingCinematic(id, '', '').shots) assert.deepEqual(shot.art, [group, id]);
      }
    }
  }
});

test('les fins et les scènes de sortie explicites réservent les images x1 au réglage adulte', () => {
  const groups = {
    endings: Object.keys(ENDINGS),
    excursions: EXCURSIONS.flatMap(ex => Object.entries(ex.nodes).filter(([, node]) => node.explicit).map(([id]) => ex.id + '-' + id))
  };
  for (const [group, ids] of Object.entries(groups)) {
    assert.deepEqual(Object.keys(EXPLICIT_STORY_ART[group]).sort(), ids.sort());
    for (const id of ids) {
      assert.doesNotMatch(artFor(group, id), /\/x1\//);
      assert.ok(artFor(group, id, '', true).endsWith('/x1/' + group + '/' + id + '.jpg'));
      const file = 'assets/art/x1/' + group + '/' + id + '.jpg';
      assert.equal(publicFileForRequest('/' + file), file);
      assert.ok(statSync(file).size <= 220 * 1024);
    }
  }
});

test('la totalité des visuels à la demande reste dans le budget de chaque pack hors ligne', () => {
  const sandbox = vm.createContext({ URL, self: { registration: { scope: 'https://example.test/lazarus/' }, addEventListener() {} } });
  vm.runInContext(readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8'), sandbox);
  const atlas = JSON.parse(readFileSync(new URL('../assets/art/v5/sprite-files.json', import.meta.url), 'utf8'));
  const packs = new Map();
  for (const file of new Set([...ART_FILE_PATHS, ...atlas.files])) {
    if (!/^assets\/art\/(v5|v6|x1)\//.test(file)) continue;
    const pack = sandbox.cacheForArt('/lazarus/' + file);
    packs.set(pack, (packs.get(pack) || 0) + statSync(file).size);
    assert.equal(publicFileForRequest('/' + file), file);
  }
  for (const [id, bytes] of packs) assert.ok(bytes < 8 * 1024 ** 2, id + ' : ' + bytes);
});

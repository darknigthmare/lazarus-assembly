import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { idleSprite, propSprite, SPRITE_CATALOG, SPRITE_FILE_INDEX } from '../src/art.js';
import { publicFileForRequest } from '../tools/dev-server.mjs';

const files = JSON.parse(readFileSync(new URL(SPRITE_FILE_INDEX), 'utf8')).files;
const root = new URL('../', import.meta.url);
const animals = new Set(['stray_cat', 'farm_dog']);
const humans = [
  'subject_hoodie', 'subject_uniform', 'subject_coat', 'castor', 'pollux', 'anonyme', 'l7', 'operator',
  'ferrand', 'vasquez', 'sorel', 'nurse_night', 'guard', 'police_municipal', 'hermes_agent',
  'family', 'family_woman', ...Array.from('abcdef', (letter) => 'revenant_' + letter)
];

function dimensions(relativePath) {
  const buffer = readFileSync(new URL(relativePath, root));
  assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', relativePath);
  return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
}

test('le catalogue public sert les fichiers du pack sur le serveur de développement', () => {
  assert.equal(new Set(files).size, files.length);
  for (const file of files) {
    assert.match(file, /^assets\/art\/(v5|x1)\/[a-z0-9_./-]+$/);
    assert.ok(statSync(new URL(file, root)).size > 0, file);
    assert.equal(publicFileForRequest('/' + file), file);
  }
});

test('les personnages et animaux utilisent le nombre de directions et d’images de la bible', () => {
  for (const id of [...humans, ...animals]) {
    const actions = animals.has(id)
      ? { idle: 4, marche: 6 }
      : { idle: 4, marche: 8, course: 8, accroupi: 4, interaction: 6, panique: 6 };
    if (['castor', 'pollux'].includes(id)) actions.marche_duo = 8;
    if (['nurse_night', 'guard', 'police_municipal', 'hermes_agent', 'family', 'family_woman'].includes(id)) actions.regard = 4;
    const editions = new Set([idleSprite(id), idleSprite(id, true)]);
    for (const idle of editions) {
      const directory = new URL('.', idle);
      for (const [name, columns] of Object.entries(actions)) {
        const path = fileURLToPath(new URL(name + '.png', directory));
        const relative = path.slice(fileURLToPath(root).length);
        assert.ok(files.includes(relative), relative);
        assert.deepEqual(dimensions(relative), [columns * 128, (animals.has(id) ? 4 : 8) * 128], relative);
      }
    }
  }
});

test('seule une demande explicite peut sélectionner les variantes x1', () => {
  assert.match(idleSprite('subject_hoodie'), /\/v5\//);
  assert.match(idleSprite('subject_hoodie', true), /\/x1\//);
  assert.equal(idleSprite('sorel'), idleSprite('sorel', true));
  assert.equal(idleSprite('../inconnu', true), '');
  assert.match(propSprite('stretcher'), /\/v5\//);
  assert.match(propSprite('stretcher', true), /\/x1\//);
  assert.equal(propSprite('cooler_closed'), propSprite('cooler_closed', true));
});

test('chaque action du catalogue livre sa planche et ses calques sur la même grille', () => {
  const { actors } = JSON.parse(readFileSync(new URL(SPRITE_CATALOG), 'utf8'));
  assert.deepEqual(Object.keys(actors).sort(), [...humans, ...animals].sort());
  for (const [id, entry] of Object.entries(actors)) {
    for (const path of Object.values(entry)) {
      const meta = JSON.parse(readFileSync(new URL(path, root), 'utf8'));
      assert.deepEqual(meta.anchor, { x: 64, y: 116 });
      assert.deepEqual(meta.directions, animals.has(id) ? ['S', 'O', 'N', 'E'] : ['S', 'SO', 'O', 'NO', 'N', 'NE', 'E', 'SE']);
      for (const action of Object.values(meta.animations)) {
        assert.ok(action.fps > 0);
        const expected = [128 * action.frames, 128 * meta.directions.length];
        assert.deepEqual(dimensions(action.sheet), expected, action.sheet);
        assert.deepEqual(dimensions(action.shadow), expected, action.shadow);
        if (id === 'subject_uniform') assert.deepEqual(dimensions(action.cart), expected, action.cart);
      }
    }
  }
});

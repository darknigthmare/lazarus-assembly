import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import { actScene } from '../src/act-art.js';
import { ROOMS } from '../src/morgue.js';
import { STORY_ART } from '../src/story-art.js';
import { SURFACE_ART_FILES, surfaceRoomArt } from '../src/surface-art.js';

test('chacune des neuf salles du CHU a son propre décor, avec les trois lieux existants', () => {
  const urls = ROOMS.map(room => surfaceRoomArt(room.id));
  assert.equal(ROOMS.length, 9);
  assert.equal(new Set(urls).size, ROOMS.length);
  assert.equal(surfaceRoomArt('morgue'), actScene('morgue'));
  assert.equal(surfaceRoomArt('corridor'), actScene('corridor'));
  assert.equal(surfaceRoomArt('archives'), STORY_ART.excursions['hospital_records-start']);
  assert.equal(surfaceRoomArt('inconnu'), '');
  assert.equal(SURFACE_ART_FILES.length, 6);
  for (const url of urls) {
    const size = statSync(new URL(url)).size;
    assert.ok(size > 0 && size <= 220 * 1024, url);
  }
});

test('la version adulte de la chambre mortuaire suit le réglage de la partie', () => {
  assert.equal(surfaceRoomArt('morgue', true), actScene('morgue', true));
  assert.notEqual(surfaceRoomArt('morgue', true), surfaceRoomArt('morgue'));
  for (const room of ROOMS.filter(room => room.id !== 'morgue')) {
    assert.equal(surfaceRoomArt(room.id, true), surfaceRoomArt(room.id));
  }
});

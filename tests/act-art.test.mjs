import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { ACT_ART_FILES, ACT_EXPLICIT_ART_FILES, actScene, campaignCinematicArt, campaignSubjectPortrait, npcPortrait } from '../src/act-art.js';
import { NPC_TOPICS } from '../src/dialogue.js';

test('les fichiers des actes et leurs variantes explicites restent distincts', () => {
  const all = [...ACT_ART_FILES, ...ACT_EXPLICIT_ART_FILES];
  assert.equal(new Set(all).size, all.length);
  for (const file of all) assert.ok(existsSync(new URL('../' + file, import.meta.url)), file);
  for (const [scene, hasVariant] of [['morgue', true], ['corridor', false], ['coldroom', true], ['stasis', true]]) {
    assert.ok(actScene(scene).includes('/v6/'));
    assert.equal(actScene(scene, true).includes('/x1/'), hasVariant);
  }
  assert.equal(campaignCinematicArt('act3', 3), actScene('morgue'));
  assert.equal(campaignCinematicArt('act3', 3, true), actScene('morgue', true));
  assert.equal(campaignCinematicArt('act3', 5), '');
});

test('les quatre ouvertures livrent les vingt plans du storyboard dans les deux modes', async () => {
  const { ACT2_CINEMATIC } = await import('../src/twins.js');
  const { ACT3_CINEMATIC } = await import('../src/morgue.js');
  const { ACT4_CINEMATIC } = await import('../src/farm.js');
  const { ACT5_CINEMATIC } = await import('../src/caisson.js');
  const openings = [ACT2_CINEMATIC, ACT3_CINEMATIC, ACT4_CINEMATIC, ACT5_CINEMATIC];
  assert.deepEqual(openings.map(scene => scene.shots.length), [5, 5, 4, 6]);
  for (const scene of openings) {
    for (const explicit of [false, true]) {
      const frames = scene.shots.map((shot, i) => campaignCinematicArt(scene.id, i, explicit));
      assert.equal(new Set(frames).size, scene.shots.length);
      assert.ok(frames.every(url => url && existsSync(new URL(url))), scene.id);
      assert.ok(frames.every(url => url.includes('/acts/' + scene.id.slice(3) + '/')), scene.id);
    }
  }
});

test('les portraits suivent le corps et la personne pendant la campagne', () => {
  assert.match(campaignSubjectPortrait(2, { name: 'A', id: 'corps' }), /castor\.jpg$/);
  assert.match(campaignSubjectPortrait(2, { name: 'A', id: 'corps-b' }, true), /x1\/subjects\/pollux\.jpg$/);
  assert.match(campaignSubjectPortrait(5, { id: 'ancien' }), /v6\/subjects\/l7\.jpg$/);
  for (const id of ['ferrand', 'vasquez', 'agathe', 'anselme', 'gendre', 'sorel', 'ilse', 'elise', 'lazarus', 'delorme']) {
    assert.ok(NPC_TOPICS.some(topic => topic.npc === id), id);
    assert.ok(npcPortrait(id).includes('/npc/'));
  }
  assert.match(npcPortrait('ilse'), /halden\.jpg$/);
  assert.equal(npcPortrait('inconnu'), '');
});

test('la tenue visuelle du sujet survit à une sauvegarde et accepte les anciennes parties', async () => {
  const { createGameState, sanitizeState } = await import('../src/logic.js');
  const { SURFACE_OUTFITS } = await import('../src/morgue.js');
  const state = createGameState({ act: 3, seed: 'tenue' });
  for (const id of Object.keys(SURFACE_OUTFITS)) {
    state.ui.subjectOutfit = id;
    assert.equal(sanitizeState(state).ui.subjectOutfit, id);
  }
  delete state.ui.subjectOutfit;
  assert.equal(sanitizeState(state).ui.subjectOutfit, 'anonyme');
  state.ui.subjectOutfit = 'indisponible';
  assert.equal(sanitizeState(state).ui.subjectOutfit, 'anonyme');
});

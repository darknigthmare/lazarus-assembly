import test from 'node:test';
import assert from 'node:assert/strict';
import { actScene, campaignCinematicArt } from '../src/act-art.js';
import { artFor } from '../src/art.js';
import { PROLOGUE } from '../src/campaign.js';
import { GEN_CINEMATIC } from '../src/generations.js';

function frame(scene, index, explicit) {
  const shot = scene.shots[index];
  return campaignCinematicArt(scene.id, index, explicit) || artFor(...shot.art, '', explicit);
}

test('les quatre plans de La Main suivent le plateau canonique lors de l’impulsion et des trois notes', () => {
  for (const explicit of [false, true]) {
    const paths = PROLOGUE.cinematic.shots.map((_, i) => frame(PROLOGUE.cinematic, i, explicit));
    assert.deepEqual(paths, ['basement-proof', 'hand', 'first-impulse', 'three-notes'].map(id => actScene(id)));
    assert.equal(new Set(paths).size, 4);
    assert.equal(campaignCinematicArt('prologue-end', 0, explicit), actScene('hand'));
  }
});

test('Générations ouvre sur le registre puis retrouve la transmission de l’aîné', () => {
  for (const explicit of [false, true]) {
    assert.equal(frame(GEN_CINEMATIC, 0, explicit), actScene('community-register'));
    assert.equal(frame(GEN_CINEMATIC, 1, explicit), artFor('events', 'gen_elder', '', explicit));
    assert.match(frame(GEN_CINEMATIC, 1, explicit), /\/events\/gen_elder\.jpg$/);
  }
});

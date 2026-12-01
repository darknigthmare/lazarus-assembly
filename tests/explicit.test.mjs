import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { RANDOM_EVENTS, ENDINGS, MISSION_TEMPLATES, SURGERY_STEPS } from '../src/data.js';
import { EXPLICIT_EVENTS, EXPLICIT_ENDINGS, EXPLICIT_MISSIONS, EXPLICIT_TISSUE, EXPLICIT_SURGERY, explicitEnabled, explicitEvent, explicitText } from '../src/explicit.js';
import { createGameState, serializeState, deserializeState, tissueAssessment } from '../src/logic.js';

test('le mode Explicite est désactivé par défaut et survit à la sauvegarde', () => {
  const state = createGameState({ seed: 'explicit' });
  assert.equal(state.settings.explicit, false);
  assert.equal(explicitEnabled(state), false);
  const on = createGameState({ seed: 'explicit', settings: { explicit: true } });
  assert.equal(on.settings.explicit, true);
  assert.equal(deserializeState(serializeState(on)).settings.explicit, true);
  assert.equal(createGameState({ settings: { explicit: 'yes' } }).settings.explicit, false);
});

test('chaque événement, choix, fin, mission, étape et niveau de tissu a une variante explicite', () => {
  for (const event of RANDOM_EVENTS) {
    assert.ok(EXPLICIT_EVENTS[event.id]?.body, event.id);
    for (const choice of event.choices) assert.ok(EXPLICIT_EVENTS[event.id].choices[choice.id], event.id + '/' + choice.id);
  }
  for (const id of Object.keys(ENDINGS)) assert.ok(EXPLICIT_ENDINGS[id], id);
  for (const mission of MISSION_TEMPLATES) assert.ok(EXPLICIT_MISSIONS[mission.id], mission.id);
  for (const step of SURGERY_STEPS) assert.ok(EXPLICIT_SURGERY[step.id], step.id);
  for (const level of ['critical', 'danger', 'watch', 'stable', 'good']) assert.ok(EXPLICIT_TISSUE[level], level);
  assert.equal(Object.keys(EXPLICIT_EVENTS).length, RANDOM_EVENTS.length);
});

test('la couche explicite ne change que le texte, jamais les règles', () => {
  const settings = { explicit: true };
  for (const event of RANDOM_EVENTS) {
    const variant = explicitEvent(settings, event);
    assert.notEqual(variant.body, event.body);
    assert.deepEqual(variant.choices.map((c) => [c.id, c.effects, c.costs]), event.choices.map((c) => [c.id, c.effects, c.costs]));
    assert.equal(explicitEvent({ explicit: false }, event), event);
  }
  assert.equal(explicitText({ explicit: false }, 'endings', 'raid', 'neutre'), 'neutre');
  assert.equal(explicitText(settings, 'endings', 'raid', 'neutre'), EXPLICIT_ENDINGS.raid);
  assert.equal(explicitText(settings, 'endings', 'inconnu', 'neutre'), 'neutre');
  assert.ok(EXPLICIT_TISSUE[tissueAssessment({ needs: { tissue: 10, infection: 90 } }).level]);
});

test('le module explicite est publié hors ligne et servi localement', async () => {
  const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  const server = await readFile(new URL('../tools/dev-server.mjs', import.meta.url), 'utf8');
  assert.match(worker, /\.\/src\/explicit\.js/);
  assert.match(server, /\/src\/explicit\.js/);
});

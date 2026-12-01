import test from 'node:test';
import assert from 'node:assert/strict';
import { RANDOM_EVENTS, ENDINGS } from '../src/data.js';
import { TWIN_EVENTS, TWIN_ENDINGS, TWIN_ACTIONS } from '../src/twins.js';
import { EXPLICIT_EVENTS, EXPLICIT_ENDINGS } from '../src/explicit.js';
import { EN } from '../src/locales/en.js';
import { ACTS, actUnlocked, createCampaign, recordActResult, sanitizeCampaign } from '../src/campaign.js';
import * as L from '../src/logic.js';

function twins(seed = 'twins') {
  const s = L.createGameState({ seed, act: 2, settings: { tutorial: false } });
  L.autoSelectBalanced(s); L.commitAssembly(s);
  for (let i = 0; i < 40 && !s.surgery.complete; i += 1) L.recordSurgeryPass(s, 90, false);
  L.finalizeSurgery(s, 'Castor', 'Pollux');
  s.pendingEvent = null;
  return s;
}

test('l’acte II crée deux sujets distincts issus du même lot', () => {
  const s = twins();
  assert.equal(s.act, 2);
  assert.equal(s.creature.name, 'Castor');
  assert.equal(s.twin.other.name, 'Pollux');
  assert.notEqual(s.creature.id, s.twin.other.id);
  assert.notDeepEqual(s.creature.parts.map((p) => p.id), s.twin.other.parts.map((p) => p.id));
  assert.equal(L.twinAlive(s), true);
  const solo = L.createGameState({ seed: 'solo', settings: { tutorial: false } });
  assert.equal(solo.act, 1); assert.equal(solo.twin, null);
});

test('changer de sujet, imitation et décroissance des deux corps', () => {
  const s = twins();
  const otherCog = s.twin.other.attributes.cognition;
  const otherNutrition = s.twin.other.needs.nutrition;
  assert.equal(L.performAction(s, 'symbols').ok, true);
  assert.ok(s.twin.other.attributes.cognition > otherCog, 'imitation');
  assert.ok(s.twin.other.needs.nutrition < otherNutrition, 'décroissance du second');
  assert.equal(L.switchTwin(s).creature.name, 'Pollux');
  assert.equal(s.twin.other.name, 'Castor');
});

test('les actions à deux affectent les deux sujets et le lien', () => {
  const s = twins();
  const bond = s.twin.bond;
  const a = s.creature.needs.stress; const b = s.twin.other.needs.stress;
  s.day = 3;
  assert.equal(L.performTwinAction(s, 'duo_song').ok, true);
  assert.ok(s.twin.bond > bond);
  assert.ok(s.creature.needs.stress < a + 1 && s.twin.other.needs.stress < b + 1);
  assert.equal(L.twinActionAvailability(s, 'duo_song').available, false);
  const rivalry = s.twin.rivalry;
  assert.equal(L.performTwinAction(s, 'duo_compete').ok, true);
  assert.ok(s.twin.rivalry > rivalry);
});

test('la mort d’un jumeau laisse le survivant actif et ouvre la fin du Survivant', () => {
  const s = twins();
  s.twin.other.needs.tissue = 0;
  L.advanceTime(s, 0.5);
  assert.equal(s.phase, 'raising');
  assert.equal(L.twinAlive(s), false);
  assert.equal(s.twin.deadName, 'Pollux');
  s.day = 14;
  const options = L.campaignOptions(s);
  assert.ok(options.find((o) => o.id === 'twins_survivor').available);
  assert.ok(!options.find((o) => o.id === 'twins_inseparable').available);
  const both = twins('both');
  both.twin.other.needs.tissue = 0; both.creature.needs.tissue = 0;
  L.advanceTime(both, 0.5);
  assert.equal(both.ending.id, 'collapse');
});

test('le dilemme du stabilisant est forcé au jour 10 et les effets « other: » visent le jumeau', () => {
  const s = twins('dilemma');
  s.day = 10; s.eventsSeen = []; s.pendingEvent = null;
  const ev = L.chooseDailyEvent(s);
  assert.equal(ev.id, 'one_stabilizer');
  s.pendingEvent = ev;
  const before = s.twin.other.needs.tissue;
  L.resolveEventChoice(s, 'harvest');
  assert.ok(s.twin.other.needs.tissue < before);
  assert.ok(!L.eventIsEligible(L.createGameState({ seed: 'a1' }), TWIN_EVENTS[0]));
});

test('les jumeaux survivent à la sauvegarde ; les imports invalides retombent proprement', () => {
  const s = twins('save');
  L.performAction(s, 'symbols');
  const restored = L.deserializeState(L.serializeState(s));
  assert.equal(restored.act, 2);
  assert.equal(restored.twin.other.name, 'Pollux');
  assert.equal(restored.twin.bond, s.twin.bond);
  const dirty = JSON.parse(L.serializeState(s)); dirty.twin = { other: 'x' };
  assert.equal(L.deserializeState(JSON.stringify(dirty)).twin, null);
});

test('l’acte II se débloque après l’acte I et ses fins sont consignées', () => {
  const act2 = ACTS.find((a) => a.id === 2);
  const c = createCampaign();
  assert.equal(actUnlocked(c, act2), false);
  recordActResult(c, { createdAt: 'x', seed: 'y', act: 1, ending: { id: 'companion' }, day: 14 });
  assert.equal(actUnlocked(c, act2), true);
  recordActResult(c, { createdAt: 'x2', seed: 'y', act: 2, ending: { id: 'twins_choir' }, day: 14 });
  assert.equal(sanitizeCampaign(c).results.at(-1).act, 2);
});

test('tout le contenu des jumeaux a ses variantes explicites et anglaises', () => {
  for (const ev of TWIN_EVENTS) {
    assert.ok(RANDOM_EVENTS.includes(ev));
    assert.ok(EXPLICIT_EVENTS[ev.id]?.body, ev.id);
    assert.ok(EN.events[ev.id], ev.id);
    for (const c of ev.choices) { assert.ok(EXPLICIT_EVENTS[ev.id].choices[c.id], c.id); assert.ok(EN.events[ev.id][2][c.id], c.id); }
  }
  for (const id of Object.keys(TWIN_ENDINGS)) { assert.ok(ENDINGS[id]); assert.ok(EXPLICIT_ENDINGS[id]); assert.ok(EN.endings[id]); }
  assert.equal(TWIN_ACTIONS.length, 5);
});

test('reprendre une scène de jumeaux garde sa décision et son illustration après rechargement', () => {
  const state = twins('scene-persistante');
  state.day = 4;
  state.pendingEvent = TWIN_EVENTS.find(event => event.id === 'twin_bed');
  const restored = L.deserializeState(L.serializeState(state));
  assert.equal(restored.pendingEvent?.id, state.pendingEvent.id);
  assert.deepEqual(restored.pendingEvent.choices.map(c => c.id), state.pendingEvent.choices.map(c => c.id));
});

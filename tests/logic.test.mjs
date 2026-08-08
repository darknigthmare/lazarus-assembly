import test from 'node:test';
import assert from 'node:assert/strict';
import {
  actionAvailability,
  assemblyComplete,
  autoSelectBalanced,
  campaignOptions,
  commitAssembly,
  createGameState,
  deserializeState,
  finalizeSurgery,
  generatePartMarket,
  performAction,
  recordSurgeryPass,
  resolveMission,
  selectedCost,
  serializeState
} from '../src/logic.js';
import { SLOT_DEFS } from '../src/data.js';

function awakenedState(seed = 'test-awakening') {
  const state = createGameState({ seed, settings: { tutorial: false } });
  autoSelectBalanced(state);
  const committed = commitAssembly(state);
  assert.equal(committed.ok, true);
  for (let index = 0; index < 12; index += 1) {
    const result = recordSurgeryPass(state, 76 + (index % 4) * 4);
    assert.equal(result.ok, true);
  }
  const finalized = finalizeSurgery(state, 'Ada');
  assert.equal(finalized.ok, true);
  return state;
}

test('le marché propose des choix pour les neuf modules', () => {
  const market = generatePartMarket('market-test');
  assert.equal(Object.keys(market).length, SLOT_DEFS.length);
  for (const slot of SLOT_DEFS) {
    assert.ok(Array.isArray(market[slot.id]));
    assert.ok(market[slot.id].length >= 4, `${slot.id} devrait proposer au moins quatre options`);
    assert.ok(market[slot.id].every((part) => part.slotId === slot.id));
  }
});

test('la sélection équilibrée complète le corps sans dépasser le budget', () => {
  const state = createGameState({ seed: 'balanced-test' });
  const result = autoSelectBalanced(state);
  assert.equal(assemblyComplete(state), true);
  assert.ok(selectedCost(state) <= state.credits);
  assert.ok(result.compatibility > 0);
});

test('la chirurgie crée un sujet avec des statistiques bornées', () => {
  const state = awakenedState();
  assert.equal(state.phase, 'raising');
  assert.equal(state.creature.name, 'Ada');
  for (const group of ['needs', 'attributes', 'personality']) {
    for (const value of Object.values(state.creature[group])) {
      assert.ok(value >= 0 && value <= 100, `${group} contient ${value}`);
    }
  }
});

test('une action consomme sa ressource et avance le temps', () => {
  const state = awakenedState('action-test');
  const beforeResource = state.inventory.nutrients;
  const beforeHour = state.hour;
  const beforeNutrition = state.creature.needs.nutrition;
  const result = performAction(state, 'feed');
  assert.equal(result.ok, true);
  assert.equal(state.inventory.nutrients, beforeResource - 1);
  assert.ok(state.hour > beforeHour);
  assert.ok(state.creature.needs.nutrition >= beforeNutrition);
});

test('une action indisponible fournit une raison exploitable', () => {
  const state = awakenedState('unavailable-test');
  state.inventory.stabilizer = 0;
  const availability = actionAvailability(state, 'stabilize');
  assert.equal(availability.available, false);
  assert.match(availability.reason, /manquant/i);
});

test('une mission produit un résultat et avance le temps', () => {
  const state = awakenedState('mission-test');
  const mission = state.missions[0];
  const beforeAbsolute = state.day * 24 + state.hour;
  const result = resolveMission(state, mission.uid, 'careful');
  assert.equal(result.ok, true);
  assert.ok(['exceptional', 'success', 'partial', 'failure'].includes(result.tier));
  assert.equal(mission.completed, true);
  assert.ok(state.day * 24 + state.hour > beforeAbsolute);
});

test('une sauvegarde JSON conserve le dossier essentiel', () => {
  const state = awakenedState('save-test');
  state.creature.personality.trust = 61;
  const restored = deserializeState(serializeState(state));
  assert.equal(restored.seed, state.seed);
  assert.equal(restored.creature.name, state.creature.name);
  assert.equal(restored.creature.personality.trust, 61);
  assert.equal(restored.phase, 'raising');
});

test('les conclusions de campagne apparaissent au jour quatorze', () => {
  const state = awakenedState('ending-test');
  state.day = 14;
  state.campaignReady = true;
  state.creature.attributes.cognition = 80;
  state.creature.attributes.empathy = 75;
  state.creature.personality.trust = 78;
  state.creature.attributes.mobility = 68;
  state.ethics = 32;
  const options = campaignOptions(state);
  assert.equal(options.length, 5);
  assert.ok(options.some((option) => option.available));
});

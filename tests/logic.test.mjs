import test from 'node:test';
import assert from 'node:assert/strict';
import {
  actionAvailability,
  actionRepetitionInfo,
  advanceTime,
  assemblyComplete,
  autoSelectBalanced,
  campaignOptions,
  chooseDailyEvent,
  chooseCampaignEnding,
  commitAssembly,
  createGameState,
  deleteSave,
  deserializeState,
  eventChoiceAvailability,
  evaluateFailure,
  finalizeSurgery,
  generateDailyMissions,
  generatePartMarket,
  hasSave,
  loadSettings,
  loadState,
  missionForecast,
  performAction,
  recordSurgeryPass,
  resolveEventChoice,
  resolveMission,
  saveSettings,
  saveState,
  selectedCost,
  serializeState
} from '../src/logic.js';
import { RANDOM_EVENTS, SLOT_DEFS } from '../src/data.js';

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

function eventFixture(eventId) {
  return structuredClone(RANDOM_EVENTS.find((event) => event.id === eventId));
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

test('les répétitions quotidiennes réduisent progressivement les effets et exposent leur multiplicateur', () => {
  const state = awakenedState('daily-repetition-test');
  state.creature.personality.trust = 20;
  const multipliers = [];
  const trustGains = [];

  for (let index = 0; index < 5; index += 1) {
    const beforeTrust = state.creature.personality.trust;
    const result = performAction(state, 'talk');
    assert.equal(result.ok, true);
    multipliers.push(result.repetition.multiplier);
    trustGains.push(Number((state.creature.personality.trust - beforeTrust).toFixed(1)));
  }

  assert.deepEqual(multipliers, [1, 0.75, 0.5, 0.35, 0.25]);
  assert.deepEqual(trustGains, [8, 6, 4, 2.8, 2]);
  assert.equal(state.stats.effectiveActions, 2.85);
  assert.equal(actionAvailability(state, 'talk').repetition.multiplier, 0.25);

  state.day += 1;
  const nextDay = actionRepetitionInfo(state, 'talk');
  assert.equal(nextDay.dailyUses, 0);
  assert.equal(nextDay.multiplier, 1);
});

test('les choix narratifs payants exigent et prélèvent réellement leurs ressources', () => {
  const cases = [
    { eventId: 'neighbor', choiceId: 'explain', resource: 'credits', amount: 25 },
    { eventId: 'neighbor', choiceId: 'kind', resource: 'credits', amount: 55 },
    { eventId: 'investigation', choiceId: 'pay', resource: 'credits', amount: 180 },
    { eventId: 'investigation', choiceId: 'data', resource: 'research', amount: 8 }
  ];

  for (const scenario of cases) {
    const state = awakenedState(`event-cost-${scenario.eventId}-${scenario.choiceId}`);
    state[scenario.resource] = 0;
    state.pendingEvent = eventFixture(scenario.eventId);
    const unavailable = eventChoiceAvailability(state, scenario.eventId, scenario.choiceId);
    assert.equal(unavailable.available, false, `${scenario.eventId}/${scenario.choiceId} devrait être bloqué sans ressource`);
    assert.match(unavailable.reason, /manquant/i);

    state[scenario.resource] = scenario.amount;
    assert.equal(eventChoiceAvailability(state, scenario.eventId, scenario.choiceId).available, true);
    const resolved = resolveEventChoice(state, scenario.choiceId);
    assert.equal(resolved.ok, true);
    assert.equal(state[scenario.resource], 0);
  }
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
  performAction(state, 'talk');
  state.creature.personality.trust = 61;
  const restored = deserializeState(serializeState(state));
  assert.equal(restored.seed, state.seed);
  assert.equal(restored.creature.name, state.creature.name);
  assert.equal(restored.creature.personality.trust, 61);
  assert.equal(restored.phase, 'raising');
  assert.equal(restored.dailyActionUsage.counts.talk, 1);
  assert.equal(restored.stats.effectiveActions, 1);

  const legacy = JSON.parse(serializeState(state));
  delete legacy.dailyActionUsage;
  delete legacy.stats.effectiveActions;
  legacy.stats.actions = 7;
  const migrated = deserializeState(legacy);
  assert.deepEqual(migrated.dailyActionUsage, { day: migrated.day, counts: {} });
  assert.equal(migrated.stats.effectiveActions, 7);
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
  assert.equal(options.some((option) => option.fallback), false);
});

test('le jour quatorze garantit une orientation finale même sans seuil atteint', () => {
  const state = awakenedState('ending-fallback-test');
  state.day = 14;
  state.campaignReady = true;
  state.research = 0;
  state.ethics = 0;
  state.suspicion = 95;
  state.stats.actions = 0;
  state.stats.effectiveActions = 0;
  for (const key of Object.keys(state.creature.attributes)) state.creature.attributes[key] = 0;
  for (const key of Object.keys(state.creature.personality)) state.creature.personality[key] = 0;
  state.creature.needs.stress = 100;
  state.creature.needs.tissue = 10;

  const options = campaignOptions(state);
  const available = options.filter((option) => option.available);
  assert.equal(available.length, 1);
  assert.equal(available[0].fallback, true);
  assert.match(available[0].reason, /orientation.*aboutie/i);

  const result = chooseCampaignEnding(state, available[0].id);
  assert.equal(result.ok, true);
  assert.equal(state.phase, 'ending');
});

test('les trois difficultés modifient réellement les réserves, la dégradation et les sorties', () => {
  const storyStart = createGameState({ seed: 'difficulty-story', difficulty: 'story' });
  assert.equal(storyStart.credits, 2050);
  assert.equal(storyStart.inventory.hydrationPacks, 6);
  assert.equal(createGameState({ seed: 'difficulty-standard', difficulty: 'standard' }).credits, 1850);
  const survivalStart = createGameState({ seed: 'difficulty-survival', difficulty: 'survival' });
  assert.equal(survivalStart.credits, 1650);
  assert.equal(survivalStart.inventory.hydrationPacks, 5);

  const baseline = awakenedState('difficulty-decay');
  const story = structuredClone(baseline);
  const survival = structuredClone(baseline);
  story.difficulty = 'story';
  survival.difficulty = 'survival';
  advanceTime(story, 6);
  advanceTime(survival, 6);
  assert.ok(story.creature.needs.nutrition > survival.creature.needs.nutrition);
  assert.ok(story.creature.needs.tissue > survival.creature.needs.tissue);

  const storyForecast = missionForecast(story, story.missions[0], 'careful');
  const survivalForecast = missionForecast(survival, survival.missions[0], 'careful');
  assert.ok(storyForecast.risk < survivalForecast.risk);
  assert.ok(storyForecast.successChance >= survivalForecast.successChance);
});

test('la simulation donne le même état quel que soit le pas d’avancement demandé', () => {
  const singleStep = awakenedState('fixed-step-test');
  const repeatedSteps = structuredClone(singleStep);
  advanceTime(singleStep, 12);
  for (let index = 0; index < 12; index += 1) advanceTime(repeatedSteps, 1);
  assert.deepEqual(singleStep.creature.needs, repeatedSteps.creature.needs);
  assert.equal(singleStep.power, repeatedSteps.power);
  assert.equal(singleStep.day, repeatedSteps.day);
  assert.equal(singleStep.hour, repeatedSteps.hour);
});

test('les missions proposées deux jours consécutifs ne se répètent pas', () => {
  const state = awakenedState('mission-rotation-test');
  const firstIds = new Set(state.missions.map((mission) => mission.id));
  state.day += 1;
  const nextMissions = generateDailyMissions(state);
  assert.equal(nextMissions.length, 3);
  assert.equal(nextMissions.some((mission) => firstIds.has(mission.id)), false);
});

test('la dernière nuit déclenche toujours la crise finale au jour treize', () => {
  const state = awakenedState('final-audit-test');
  state.day = 13;
  state.pendingEvent = null;
  state.eventsSeen = [];
  const event = chooseDailyEvent(state);
  assert.equal(event?.id, 'final_audit');
  assert.equal(event.choices.length, 3);
});

test('la porte renforcée protège effectivement contre une fuite à niveau élevé', () => {
  const exposed = awakenedState('door-exposed-test');
  exposed.day = 4;
  exposed.creature.personality.aggression = 90;
  exposed.creature.needs.stress = 90;
  exposed.creature.personality.trust = 10;
  assert.equal(evaluateFailure(exposed)?.id, 'escape');

  const protectedState = awakenedState('door-protected-test');
  protectedState.day = 4;
  protectedState.upgrades.reinforcedDoor = 2;
  protectedState.creature.personality.aggression = 90;
  protectedState.creature.needs.stress = 90;
  protectedState.creature.personality.trust = 10;
  assert.equal(evaluateFailure(protectedState), null);
});

test('les améliorations de soin ne renforcent pas leurs effets indésirables', () => {
  const baseline = awakenedState('filter-baseline-test');
  baseline.creature.needs.tissue = 50;
  baseline.creature.needs.infection = 50;
  baseline.creature.needs.stress = 30;
  baseline.creature.personality.trust = 50;
  const upgraded = structuredClone(baseline);
  upgraded.upgrades.filterPump = 2;
  const baseResult = performAction(baseline, 'clean');
  const upgradedResult = performAction(upgraded, 'clean');
  assert.equal(baseResult.ok, true);
  assert.equal(upgradedResult.ok, true);
  assert.ok(upgradedResult.effects.tissue > baseResult.effects.tissue);
  assert.ok(Math.abs(upgradedResult.effects.infection) > Math.abs(baseResult.effects.infection));
  assert.equal(upgradedResult.effects.stress, baseResult.effects.stress);
  assert.equal(upgradedResult.effects.trust, baseResult.effects.trust);
});

test('l’import reconstruit les données exécutables depuis le contenu canonique', () => {
  const state = awakenedState('sanitizer-trust-test');
  const payload = JSON.parse(serializeState(state));
  payload.day = 2;
  payload.pendingEvent = {
    id: 'night_noise',
    title: '<img src=x onerror=alert(1)>',
    icon: '<svg onload=alert(1)>',
    choices: [{ id: 'evil', label: '<script>alert(1)</script>' }]
  };
  payload.missions = [{ id: '<img>', uid: '<script>', title: 'attaque' }];
  const restored = deserializeState(payload);
  assert.equal(restored.pendingEvent.id, 'night_noise');
  assert.equal(restored.pendingEvent.title, eventFixture('night_noise').title);
  assert.equal(restored.pendingEvent.choices.some((choice) => choice.id === 'evil'), false);
  assert.deepEqual(restored.missions, []);

  const malformed = deserializeState({ phase: 'raising', creature: {}, profile: {}, settings: {} });
  assert.equal(malformed.phase, 'assembly');
  assert.equal(malformed.creature, null);
});

test('les erreurs de stockage restent récupérables et n’interrompent jamais le jeu', () => {
  const storage = {
    getItem() { throw new DOMException('blocked', 'SecurityError'); },
    setItem() { throw new DOMException('full', 'QuotaExceededError'); },
    removeItem() { throw new DOMException('blocked', 'SecurityError'); }
  };
  const state = createGameState({ seed: 'storage-errors-test' });
  assert.equal(saveState(state, storage), false);
  assert.equal(loadState(storage), null);
  assert.equal(hasSave(storage), false);
  assert.equal(deleteSave(storage), false);
  assert.equal(saveSettings({ volume: 0.4 }, storage), false);
  assert.equal(loadSettings(storage).volume, 0.75);
});

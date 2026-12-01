import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDINGS, RANDOM_EVENTS } from '../src/data.js';
import { SOURCES, FARM_RULES, FARM_EVENTS, FARM_ENDINGS, FARM_TOPICS, FARM_EPILOGUES, FARM_CONSEQUENCES } from '../src/farm.js';
import { EXPLICIT_EVENTS, EXPLICIT_ENDINGS } from '../src/explicit.js';
import { EN } from '../src/locales/en.js';
import { artFor } from '../src/art.js';
import { ACTS, actUnlocked, createCampaign, recordActResult } from '../src/campaign.js';
import * as L from '../src/logic.js';

function act4(seed = 'farm') {
  const s = L.createGameState({ seed, act: 4, settings: { tutorial: false } });
  L.autoSelectBalanced(s); L.commitAssembly(s);
  for (let i = 0; i < 40 && !s.surgery.complete; i += 1) L.recordSurgeryPass(s, 90, false);
  L.finalizeSurgery(s, 'Élu');
  s.pendingEvent = null;
  return s;
}

test('l’acte IV remplace la ville par les sources et l’hiver draine l’énergie', () => {
  const s = act4();
  assert.equal(s.act, 4);
  assert.ok(s.farm);
  assert.equal(L.missionAvailability(s, s.missions[0].uid, 'careful').available, false);
  const power = s.power;
  s.hour = 23.9; L.advanceTime(s, 0.2);
  assert.ok(s.power < power, 'drain hivernal');
  assert.equal(L.woodAvailability(s).available, true);
  const before = s.power; L.chopWood(s, true);
  assert.ok(s.power > before);
  assert.equal(L.woodAvailability(s).available, false);
});

test('une source se visite une fois par jour, coûte, rapporte et peut compter un meurtre', () => {
  const s = act4('src');
  s.credits = 500; s.day = 5;
  const credits = s.credits;
  const result = L.visitSource(s, 'coop');
  assert.equal(result.ok, true);
  assert.equal(s.credits, credits - 75);
  assert.equal(L.sourceAvailability(s, 'coop').available, false);
  const ethics = s.ethics;
  s.pendingEvent = null;
  L.visitSource(s, 'roadside');
  assert.equal(s.farm.murders, 1);
  assert.ok(s.ethics <= ethics + FARM_RULES.murderEthics + 0.01);
  s.pendingEvent = null;
  L.visitSource(s, 'abattoir');
  assert.equal(s.farm.animal, 1);
  assert.ok(L.sourceForecast(s, 'hunt', { withSubject: true }).success !== undefined);
  assert.equal(SOURCES.filter((x) => x.murder).length, 1);
});

test('la demande d’Ilse est forcée au jour 11 et ouvre « Halden renaît » si acceptée', () => {
  const s = act4('ilse');
  s.day = 11; s.eventsSeen = []; s.pendingEvent = null;
  const ev = L.chooseDailyEvent(s);
  assert.equal(ev.id, 'ilse_transfer');
  s.pendingEvent = ev; L.resolveEventChoice(s, 'accept');
  assert.equal(s.flags.ilseAccepted, true);
  s.day = 14;
  assert.ok(L.campaignOptions(s).find((o) => o.id === 'farm_transfer').available);
  const r = act4('refuse'); r.day = 14;
  assert.equal(L.campaignOptions(r).find((o) => o.id === 'farm_transfer').available, false);
});

test('Élise, la bête et les gendarmes conditionnent les fins', () => {
  const s = act4('end'); s.day = 14;
  assert.equal(L.campaignOptions(s).find((o) => o.id === 'farm_elise').available, false);
  s.dialogue.relations.elise = 60;
  assert.ok(L.campaignOptions(s).find((o) => o.id === 'farm_elise').available);
  s.farm.animal = 6; s.creature.personality.aggression = 80;
  assert.ok(L.campaignOptions(s).find((o) => o.id === 'farm_beast').available);
  s.dialogue.relations.elise = -90; s.suspicion = 80;
  assert.ok(L.campaignOptions(s).find((o) => o.id === 'farm_gendarmes').available);
});

test('l’acte IV survit à la sauvegarde et se débloque après l’acte III', () => {
  const s = act4('save'); s.farm.murders = 2; s.farm.animal = 3; s.flags.ilseAccepted = true;
  const restored = L.deserializeState(L.serializeState(s));
  assert.equal(restored.act, 4); assert.equal(restored.farm.murders, 2); assert.equal(restored.flags.ilseAccepted, true);
  const c = createCampaign(); const act = ACTS.find((a) => a.id === 4);
  assert.equal(actUnlocked(c, act), false);
  recordActResult(c, { createdAt: 'a', seed: 'b', act: 3, ending: { id: 'morgue_named' } });
  assert.equal(actUnlocked(c, act), true);
});

test('tout le contenu de l’acte IV a ses variantes explicites, anglaises, illustrations et épilogues', () => {
  for (const ev of FARM_EVENTS) {
    assert.ok(RANDOM_EVENTS.includes(ev)); assert.ok(artFor('events', ev.id), ev.id);
    assert.ok(EXPLICIT_EVENTS[ev.id]?.body, ev.id); assert.ok(EN.events[ev.id], ev.id);
    for (const c of ev.choices) { assert.ok(EXPLICIT_EVENTS[ev.id].choices[c.id], ev.id + c.id); assert.ok(EN.events[ev.id][2][c.id]); }
  }
  for (const id of Object.keys(FARM_ENDINGS)) { assert.ok(ENDINGS[id]); assert.ok(EXPLICIT_ENDINGS[id]); assert.ok(EN.endings[id]); assert.ok(FARM_EPILOGUES[id]); assert.ok(FARM_CONSEQUENCES[id]); assert.ok(artFor('endings', id)); }
  assert.equal(FARM_TOPICS.length, 4);
});

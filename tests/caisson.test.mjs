import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDINGS, RANDOM_EVENTS } from '../src/data.js';
import { FACTIONS, TAPES, CAISSON_EVENTS, CAMPAIGN_ENDINGS, CAISSON_TOPICS, CAMPAIGN_EPILOGUES } from '../src/caisson.js';
import { EXPLICIT_EVENTS, EXPLICIT_ENDINGS } from '../src/explicit.js';
import { EN } from '../src/locales/en.js';
import { artFor } from '../src/art.js';
import { ACTS, actUnlocked, createCampaign, recordActResult, campaignFlags, campaignComplete } from '../src/campaign.js';
import * as L from '../src/logic.js';

function act5(seed = 'caisson', flags = {}) {
  const s = L.createGameState({ seed, act: 5, flags, settings: { tutorial: false } });
  L.autoSelectBalanced(s); L.commitAssembly(s);
  for (let i = 0; i < 40 && !s.surgery.complete; i += 1) L.recordSurgeryPass(s, 90, false);
  L.finalizeSurgery(s, 'L-7');
  s.pendingEvent = null;
  return s;
}

test('les bandes de 1996 s’écoutent une par jour et posent leurs drapeaux', () => {
  const s = act5();
  assert.equal(L.listenTape(s).tape.id, 'tape1');
  assert.equal(L.tapeAvailability(s).available, false);
  for (let d = 0; d < 4; d += 1) { s.day += 1; s.pendingEvent = null; L.listenTape(s); }
  assert.equal(s.caisson.tapes.length, TAPES.length);
  assert.ok(L.flagActive(s, 'tape4'));
  assert.match(L.tapeAvailability(s).reason, /Toutes/);
});

test('les négociations dépendent des conditions des factions et modifient les relations', () => {
  const s = act5('neg');
  assert.match(L.negotiationAvailability(s, 'revenants').reason, /n’existent pas/);
  const credits = s.credits;
  assert.equal(L.negotiate(s, 'asclepios').ok, true);
  assert.ok(s.credits > credits);
  assert.equal(L.relationOf(s, 'asclepios'), FACTIONS.asclepios.standing);
  assert.equal(L.negotiationAvailability(s, 'hermes').available, false);
  s.caisson.negotiated = false; s.ethics = -50;
  assert.match(L.negotiationAvailability(s, 'watchers').reason, /éthique/);
  const ally = act5('ally', { revenantsExist: true });
  assert.equal(L.negotiationAvailability(ally, 'revenants').available, true);
});

test('la Nuit du Caisson remplace la dernière nuit au jour 13', () => {
  const s = act5('night');
  s.day = 13; s.eventsSeen = []; s.pendingEvent = null;
  assert.equal(L.chooseDailyEvent(s).id, 'caisson_night');
  assert.equal(L.eventIsEligible(s, RANDOM_EVENTS.find((e) => e.id === 'final_audit')), false);
});

test('les fins de campagne dépendent des drapeaux de toute la campagne', () => {
  const s = act5('end'); s.day = 14;
  const by = (id) => L.campaignOptions(s).find((o) => o.id === id);
  assert.equal(by('campaign_halden').available, false);
  assert.equal(by('campaign_surgeon').available, false);
  assert.equal(by('campaign_city').available, false);
  s.flags = { haldenReborn: true, surgeon: true, revenantsExist: true };
  assert.ok(by('campaign_halden').available);
  assert.ok(by('campaign_surgeon').available);
  s.suspicion = 99; s.dialogue.relations.hermes = -80;
  assert.ok(by('campaign_valmy').available);
});

test('les drapeaux de campagne sont calculés depuis les résultats des actes', () => {
  const c = createCampaign();
  assert.deepEqual(campaignFlags(c), {});
  recordActResult(c, { createdAt: '1', seed: 'a', act: 1, ending: { id: 'release' } });
  recordActResult(c, { createdAt: '4', seed: 'd', act: 4, ending: { id: 'farm_transfer' }, farm: { murders: 3 } });
  const flags = campaignFlags(c);
  assert.equal(flags.lazarusAlly, true); assert.equal(flags.revenantsExist, true);
  assert.equal(flags.haldenReborn, true); assert.equal(flags.surgeon, true);
  assert.equal(actUnlocked(c, ACTS.find((a) => a.id === 5)), true);
  assert.equal(campaignComplete(c), null);
  recordActResult(c, { createdAt: '5', seed: 'e', act: 5, ending: { id: 'campaign_l7' } });
  assert.equal(campaignComplete(c).ending, 'campaign_l7');
});

test('l’acte V survit à la sauvegarde', () => {
  const s = act5('save', { surgeon: true }); L.listenTape(s);
  const restored = L.deserializeState(L.serializeState(s));
  assert.equal(restored.act, 5); assert.deepEqual(restored.caisson.tapes, ['tape1']); assert.equal(restored.flags.surgeon, true);
});

test('tout le contenu de l’acte V a ses variantes explicites, anglaises, illustrations et épilogues', () => {
  for (const ev of CAISSON_EVENTS) {
    assert.ok(RANDOM_EVENTS.includes(ev)); assert.ok(artFor('events', ev.id), ev.id);
    assert.ok(EXPLICIT_EVENTS[ev.id]?.body); assert.ok(EN.events[ev.id]);
    for (const c of ev.choices) { assert.ok(EXPLICIT_EVENTS[ev.id].choices[c.id], ev.id + c.id); assert.ok(EN.events[ev.id][2][c.id]); }
  }
  for (const id of Object.keys(CAMPAIGN_ENDINGS)) { assert.ok(ENDINGS[id]); assert.ok(EXPLICIT_ENDINGS[id]); assert.ok(EN.endings[id]); assert.ok(CAMPAIGN_EPILOGUES[id]); assert.ok(artFor('endings', id)); }
  assert.equal(Object.keys(CAMPAIGN_ENDINGS).length, 7);
  assert.equal(CAISSON_TOPICS.length, 3);
});

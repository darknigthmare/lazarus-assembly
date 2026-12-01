import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDINGS, RANDOM_EVENTS } from '../src/data.js';
import { ROOMS, GUARDS, MORGUE_EVENTS, MORGUE_ENDINGS, MORGUE_TOPICS, MORGUE_EPILOGUES, MORGUE_CONSEQUENCES } from '../src/morgue.js';
import { EXPLICIT_EVENTS, EXPLICIT_ENDINGS } from '../src/explicit.js';
import { EN } from '../src/locales/en.js';
import { artFor } from '../src/art.js';
import { ACTS, actUnlocked, createCampaign, recordActResult, campaignFlags } from '../src/campaign.js';
import * as L from '../src/logic.js';

function act3(seed = 'morgue', flags = {}) {
  const s = L.createGameState({ seed, act: 3, flags, settings: { tutorial: false } });
  L.autoSelectBalanced(s); L.commitAssembly(s);
  for (let i = 0; i < 40 && !s.surgery.complete; i += 1) L.recordSurgeryPass(s, 90, false);
  L.finalizeSurgery(s, 'Anonyme');
  s.pendingEvent = null;
  return s;
}

test('le plan est connexe et les rondes couvrent les 24 heures', () => {
  for (const room of ROOMS) for (const link of room.links) assert.ok(ROOMS.find((r) => r.id === link)?.links.includes(room.id), room.id + '↔' + link);
  for (const room of ROOMS) assert.ok(Number.isFinite(L.roomDistance('morgue', room.id)), room.id);
  for (let h = 0; h < 24; h += 1) assert.equal(L.guardPositions(h).length, GUARDS.length);
  assert.equal(L.guardPositions(2.5).find((g) => g.id === 'night_guard').room, 'pharmacy');
});

test('l’acte III remplace les sorties par le plan de nuit', () => {
  const s = act3();
  assert.equal(s.act, 3);
  assert.ok(s.surface);
  const m = s.missions[0];
  assert.equal(L.missionAvailability(s, m.uid, 'careful').available, false);
  assert.equal(L.surfaceAvailability(s, 'morgue').available, false);
  assert.equal(L.surfaceAvailability(s, 'laundry').available, true);
});

test('déguisements, sujet accompagné et détection modifient la prévision', () => {
  const s = act3('forecast');
  s.hour = 2.4;
  const bare = L.surfaceForecast(s, 'pharmacy', {});
  const withSubject = L.surfaceForecast(s, 'pharmacy', { withSubject: true });
  assert.ok(withSubject.detection > bare.detection);
  s.surface.disguises.uniform = 100;
  const disguised = L.surfaceForecast(s, 'pharmacy', { disguise: 'uniform' });
  assert.ok(disguised.detection < bare.detection);
  assert.equal(L.surfaceAvailability(s, 'pharmacy', { disguise: 'blouse' }).available, false);
});

test('une visite rapporte, use le déguisement, consomme la nuit et peut alerter', () => {
  const s = act3('visit');
  const before = L.absoluteHour(s);
  const result = L.surfaceVisit(s, 'laundry', {});
  assert.equal(result.ok, true);
  assert.ok(L.absoluteHour(s) > before);
  assert.equal(L.surfaceAvailability(s, 'laundry').available, false);
  if (!result.detected) assert.equal(s.surface.disguises.blouse, 100);
  s.surface.disguises.uniform = 20;
  L.surfaceVisit(s, 'chapel', { disguise: 'uniform' });
  assert.equal(s.surface.disguises.uniform, undefined);
  s.surface.alert = 95; const susp = s.suspicion;
  for (const room of ['pharmacy', 'archives', 'dock', 'palliative', 'roof', 'corridor']) { s.pendingEvent = null; L.surfaceVisit(s, room, { withSubject: true }); }
  assert.ok(s.suspicion >= susp);
});

test('les sujets de dialogue du Dr Sorel et le retour de Lazarus sont filtrés', () => {
  const s = act3('npc');
  s.day = 6;
  const ids = L.availableNpcVisits(s).map((t) => t.id);
  assert.ok(ids.includes('sorel_unclaimed'));
  assert.ok(!ids.includes('sorel_sees'), 'relation requise');
  assert.ok(!ids.includes('lazarus_returns'), 'drapeau requis');
  s.dialogue.relations.sorel = 20;
  assert.ok(L.availableNpcVisits(s).some((t) => t.id === 'sorel_sees'));
  const ally = act3('ally', { lazarusAlly: true }); ally.day = 6;
  assert.ok(L.availableNpcVisits(ally).some((t) => t.id === 'lazarus_returns'));
  assert.ok(!L.availableNpcVisits(L.createGameState({ seed: 'a1' })).some((t) => t.act === 3));
});

test('les fins de l’acte III dépendent de Sorel et de Lazarus', () => {
  const s = act3('end');
  s.day = 14;
  let options = L.campaignOptions(s);
  assert.equal(options.find((o) => o.id === 'morgue_accomplice').available, false);
  assert.equal(options.find((o) => o.id === 'morgue_revenants').available, false);
  s.dialogue.relations.sorel = 80;
  options = L.campaignOptions(s);
  assert.ok(options.find((o) => o.id === 'morgue_accomplice').available);
  s.dialogue.relations.sorel = -80;
  assert.ok(L.campaignOptions(s).find((o) => o.id === 'morgue_denounced').available);
});

test('l’acte III survit à la sauvegarde et se débloque après l’acte II', () => {
  const s = act3('save', { lazarusAlly: true });
  s.surface.disguises.blouse = 60; s.surface.alert = 35;
  const restored = L.deserializeState(L.serializeState(s));
  assert.equal(restored.act, 3);
  assert.equal(restored.surface.disguises.blouse, 60);
  assert.equal(restored.flags.lazarusAlly, true);
  const c = createCampaign();
  const act = ACTS.find((a) => a.id === 3);
  assert.equal(actUnlocked(c, act), false);
  recordActResult(c, { createdAt: 'a', seed: 'b', act: 2, ending: { id: 'twins_choir' } });
  assert.equal(actUnlocked(c, act), true);
  recordActResult(c, { createdAt: 'c', seed: 'd', act: 1, ending: { id: 'person' } });
  assert.deepEqual(campaignFlags(c), { lazarusAlly: true });
});

test('tout le contenu de l’acte III a ses variantes explicites, anglaises, illustrations et épilogues', () => {
  for (const ev of MORGUE_EVENTS) {
    assert.ok(RANDOM_EVENTS.includes(ev));
    assert.ok(artFor('events', ev.id), ev.id);
    assert.ok(EXPLICIT_EVENTS[ev.id]?.body, ev.id);
    assert.ok(EN.events[ev.id], ev.id);
    for (const c of ev.choices) { assert.ok(EXPLICIT_EVENTS[ev.id].choices[c.id]); assert.ok(EN.events[ev.id][2][c.id]); }
  }
  for (const id of Object.keys(MORGUE_ENDINGS)) { assert.ok(ENDINGS[id]); assert.ok(EXPLICIT_ENDINGS[id]); assert.ok(EN.endings[id]); assert.ok(MORGUE_EPILOGUES[id]); assert.ok(MORGUE_CONSEQUENCES[id]); assert.ok(artFor('endings', id)); }
  assert.equal(MORGUE_TOPICS.length, 4);
});

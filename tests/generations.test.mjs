import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDINGS, RANDOM_EVENTS } from '../src/data.js';
import { GEN_RULES, ROOMS_GEN, ROLES, GEN_EVENTS, GEN_ENDINGS, SEASON_OBJECTIVES } from '../src/generations.js';
import { EXPLICIT_EVENTS, EXPLICIT_ENDINGS } from '../src/explicit.js';
import { EN } from '../src/locales/en.js';
import { artFor } from '../src/art.js';
import { ACTS, actUnlocked, createCampaign, recordActResult } from '../src/campaign.js';
import * as L from '../src/logic.js';

function gen(seed = 'gen') {
  const s = L.createGameState({ seed, act: 6, settings: { tutorial: false } });
  L.autoSelectBalanced(s); L.commitAssembly(s);
  for (let i = 0; i < 40 && !s.surgery.complete; i += 1) L.recordSurgeryPass(s, 90, false);
  L.finalizeSurgery(s, 'Fondateur');
  s.pendingEvent = null;
  s.credits = 3000; s.research = 200; s.inventory.scrap = 30; s.inventory.wiring = 30; s.inventory.stabilizer = 8;
  return s;
}

test('le mode Générations ne s’arrête pas au jour 14 et suit des saisons', () => {
  const s = gen();
  assert.equal(s.act, 6); assert.ok(s.community);
  assert.equal(s.community.season.objectives.length, 3);
  s.day = 14; s.hour = 23.9; L.advanceTime(s, 0.2);
  assert.equal(s.campaignReady, false);
  assert.equal(L.chooseDailyEvent(s)?.id === 'final_audit', false);
  assert.equal(L.seasonIndex({ day: 29 }), 2);
});

test('salles, capacité, nouveaux sujets et culture transmise', () => {
  const s = gen('rooms');
  assert.match(L.newMemberAvailability(s).reason, /bloc/);
  assert.equal(L.buildRoom(s, 'surgery').ok, true);
  assert.equal(L.communityCapacity(s), GEN_RULES.baseCapacity);
  L.addCulture(s, { cognition: 4 });
  const added = L.addMember(s, 'Élève');
  assert.equal(added.ok, true);
  assert.equal(L.communityMembers(s).length, 2);
  s.pendingEvent = null;
  assert.match(L.newMemberAvailability(s).reason, /place/);
  L.buildRoom(s, 'dorm');
  assert.equal(L.communityCapacity(s), 4);
  assert.equal(s.community.season.progress.roomsBuilt, 2);
  for (const room of ROOMS_GEN) assert.ok(room.costs.length === room.max, room.id);
});

test('changer de sujet actif, rôles et effets quotidiens', () => {
  const s = gen('roles');
  L.buildRoom(s, 'surgery'); L.addMember(s, 'B'); s.pendingEvent = null;
  const other = s.community.members[0];
  assert.equal(L.setActiveMember(s, other.id).creature.name, 'B');
  assert.equal(s.community.members[0].name, 'Fondateur');
  assert.equal(L.setRole(s, other.id, 'guard').ok, true);
  assert.equal(L.setRole(s, other.id, 'pirate').ok, false);
  s.suspicion = 40; s.hour = 23.9; L.advanceTime(s, 0.2);
  assert.ok(s.suspicion < 40);
  assert.ok(Object.keys(ROLES).includes('teacher'));
});

test('vieillissement, prothèses et ossuaire', () => {
  const s = gen('age');
  s.creature.genBorn = -100; s.day = 69; s.hour = 23.9;
  L.advanceTime(s, 0.2);
  assert.ok(s.creature.maxTissue < 100);
  assert.ok(s.creature.needs.tissue <= s.creature.maxTissue);
  L.buildRoom(s, 'workshop');
  const max = s.creature.maxTissue;
  assert.equal(L.repairMember(s, s.creature.id).ok, true);
  assert.ok(s.creature.maxTissue > max);
  L.buildRoom(s, 'surgery'); L.addMember(s, 'Jeune'); s.pendingEvent = null;
  s.community.members[0].needs.tissue = 0;
  L.advanceTime(s, 0.5);
  assert.equal(s.community.memorial.length, 1);
  assert.equal(s.phase, 'raising');
});

test('fin de saison : objectifs évalués, récompenses, événements réinitialisés', () => {
  const s = gen('season');
  s.community.season.objectives = ['rich'];
  s.credits = 900; s.eventsSeen = ['gen_festival'];
  const stab = s.inventory.stabilizer;
  s.day = 28; s.hour = 23.9; L.advanceTime(s, 0.2);
  assert.equal(s.community.season.index, 2);
  assert.equal(s.inventory.stabilizer, Math.min(8, stab + 2));
  assert.deepEqual(s.eventsSeen, []);
  for (const o of SEASON_OBJECTIVES) assert.ok(o.reward);
});

test('clore la lignée, sortie dérobée et sauvegarde', () => {
  const s = gen('end');
  assert.equal(L.endLineage(s).ok, false);
  L.buildRoom(s, 'surgery'); L.addMember(s, 'B'); s.pendingEvent = null;
  L.addCulture(s, { empathy: 3 });
  const restored = L.deserializeState(L.serializeState(s));
  assert.equal(restored.community.members[0].name, 'B');
  assert.equal(restored.community.rooms.surgery, 1);
  assert.equal(restored.community.culture.empathy, 3);
  assert.equal(restored.creature.id, s.creature.id);
  const e = gen('escape'); L.buildRoom(e, 'escape'); e.suspicion = 100; L.advanceTime(e, 0.5);
  assert.equal(e.ending.id, 'generations_flight');
  s.day = 30; assert.equal(L.endLineage(s).ok, true);
  assert.equal(s.ending.id, 'generations_legacy');
});

test('Générations se débloque après une fin de campagne ; contenu complet', () => {
  const c = createCampaign();
  assert.equal(actUnlocked(c, ACTS.find((a) => a.id === 6)), false);
  recordActResult(c, { createdAt: 'x', seed: 'y', act: 5, ending: { id: 'campaign_l7' } });
  assert.equal(actUnlocked(c, ACTS.find((a) => a.id === 6)), true);
  for (const ev of GEN_EVENTS) {
    assert.ok(RANDOM_EVENTS.includes(ev)); assert.ok(artFor('events', ev.id), ev.id);
    assert.ok(EXPLICIT_EVENTS[ev.id]?.body); assert.ok(EN.events[ev.id]);
    for (const ch of ev.choices) { assert.ok(EXPLICIT_EVENTS[ev.id].choices[ch.id]); assert.ok(EN.events[ev.id][2][ch.id]); }
  }
  for (const id of Object.keys(GEN_ENDINGS)) { assert.ok(ENDINGS[id]); assert.ok(EXPLICIT_ENDINGS[id]); assert.ok(EN.endings[id]); assert.ok(artFor('endings', id)); }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { SLOT_DEFS, DIFFICULTIES } from '../src/data.js';
import { DONOR_TABLES, PROVENANCES, TOUCH_MODES, TOUCH_SLOT_REACTIONS, KNOWLEDGE_NODES, ARCHIVES, ACHIEVEMENTS, CRISIS_RULES } from '../src/meta.js';
import { createCampaign, buyKnowledge, knowledgeAvailability, evaluateAchievements, recordActResult, sanitizeCampaign } from '../src/campaign.js';
import * as L from '../src/logic.js';

function awakened(seed = 'meta', options = {}) {
  const state = L.createGameState({ seed, settings: { tutorial: false }, ...options });
  L.autoSelectBalanced(state);
  L.commitAssembly(state);
  for (let i = 0; i < 40 && !state.surgery.complete; i += 1) L.recordSurgeryPass(state, 90, false);
  L.finalizeSurgery(state, 'Lazarus');
  state.pendingEvent = null;
  state.credits = 5000;
  return state;
}

test('chaque module du marché a un donneur procédural et une provenance', () => {
  const state = L.createGameState({ seed: 'donors', settings: { tutorial: false } });
  for (const list of Object.values(state.market)) for (const part of list) {
    assert.ok(Object.hasOwn(PROVENANCES, part.provenance));
    assert.ok(DONOR_TABLES.first.includes(part.donor.first));
    assert.ok(part.donor.age >= 18 && part.donor.age < 80);
  }
});

test('toucher : une fois par zone et par jour, avec réaction propre à chaque zone', () => {
  const s = awakened('touch');
  assert.deepEqual(Object.keys(TOUCH_SLOT_REACTIONS).sort(), SLOT_DEFS.map((x) => x.id).sort());
  for (const m of Object.values(TOUCH_MODES)) assert.ok(m.text && m.explicit);
  const r = L.touchBody(s, 'leftArm', 'soothe');
  assert.equal(r.ok, true);
  assert.equal(L.touchAvailability(s, 'leftArm', 'soothe').available, false);
  assert.equal(L.touchBody(s, 'nope', 'soothe').ok, false);
});

test('crise : disponible seulement sous stress, séquence raccourcie par le savoir, issue graduée', () => {
  const s = awakened('crisis');
  s.creature.needs.stress = 10; s.creature.personality.aggression = 10;
  assert.equal(L.crisisAvailability(s).available, false);
  s.creature.needs.stress = 90;
  assert.equal(L.crisisSequence(s).length, CRISIS_RULES.steps);
  s.knowledge = ['calm_hands'];
  assert.equal(L.crisisSequence(s).length, CRISIS_RULES.steps - 1);
  const r = L.resolveCrisis(s, 4, 4);
  assert.equal(r.ok, true);
  assert.ok(s.creature.needs.stress < 90);
  assert.equal(s.stats.perfectCrisis, true);
});

test('greffe secondaire : une fois par emplacement, coûte du budget', () => {
  const s = awakened('graft');
  const offer = L.graftOffers(s, 'leftArm')[0];
  const before = s.credits;
  const r = L.graftModule(s, 'leftArm', offer.id);
  assert.equal(r.ok, true);
  assert.ok(s.credits < before);
  assert.equal(s.grafts.leftArm.grafted, true);
  assert.equal(L.graftAvailability(s, 'leftArm', offer.id).available, false);
  const restored = L.sanitizeState(JSON.parse(JSON.stringify(s)));
  assert.equal(restored.grafts.leftArm.grafted, true);
});

test('arbre de savoir : prérequis, coût et effets en partie', () => {
  const c = createCampaign();
  assert.equal(knowledgeAvailability(c, 'symmetry').available, false);
  c.meta.prp = 20;
  assert.equal(buyKnowledge(c, 'steady_hands').ok, true);
  assert.equal(buyKnowledge(c, 'steady_hands').ok, false);
  assert.equal(buyKnowledge(c, 'symmetry').ok, true);
  assert.equal(c.meta.prp, 7);
  for (const n of KNOWLEDGE_NODES) if (n.requires) assert.ok(KNOWLEDGE_NODES.some((x) => x.id === n.requires));
  const s = L.createGameState({ seed: 'k', settings: { tutorial: false }, knowledge: ['nursing', 'cover', 'bogus'] });
  assert.deepEqual(s.knowledge.sort(), ['cover', 'nursing']);
  const base = L.createGameState({ seed: 'k', settings: { tutorial: false } });
  assert.equal(s.inventory.antiseptic, base.inventory.antiseptic + 1);
  assert.ok(s.suspicion <= base.suspicion);
});

test('archives : vingt entrées uniques, trouvées sans doublon', () => {
  assert.equal(ARCHIVES.length, 20);
  assert.equal(new Set(ARCHIVES.map((a) => a.id)).size, 20);
  const s = awakened('arch');
  assert.equal(L.findArchive(s, 'a01').id, 'a01');
  assert.equal(L.findArchive(s, 'a01'), null);
  for (let i = 0; i < 25; i += 1) L.findArchive(s);
  assert.equal(new Set(s.archivesFound).size, 20);
});

test('succès et méta : absorbés à la fin d’un acte et assainis', () => {
  assert.equal(ACHIEVEMENTS.length, 30);
  const c = createCampaign();
  const s = awakened('ach');
  s.ending = { id: 'person' }; s.phase = 'ending';
  const got = evaluateAchievements(c, s);
  assert.ok(got.includes('first_wake') && got.includes('person'));
  recordActResult(c, s);
  assert.ok(c.meta.prp >= 5);
  assert.ok(c.meta.achievements.includes('person'));
  assert.ok(c.meta.codex.length > 0);
  const clean = sanitizeCampaign({ ...c, meta: { ...c.meta, nodes: ['bogus', 'quiet'], achievements: ['x'] } });
  assert.deepEqual(clean.meta.nodes, ['quiet']);
  assert.deepEqual(clean.meta.achievements, []);
});

test('difficulté Autopsie : verrouillée et sans assistance', () => {
  const autopsy = DIFFICULTIES.find((d) => d.id === 'autopsy');
  assert.ok(autopsy && autopsy.locked && autopsy.noAssist);
});

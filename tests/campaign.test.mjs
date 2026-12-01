import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDINGS } from '../src/data.js';
import { ART } from '../src/art.js';
import { ACTS, PROLOGUE, ENDING_CONSEQUENCES, createCampaign, sanitizeCampaign, loadCampaign, saveCampaign, prologueModifiers, prologueTally, recordActResult, CAMPAIGN_KEY } from '../src/campaign.js';
import * as L from '../src/logic.js';

function memoryStorage() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; }

test('la campagne déclare cinq actes, dont l’acte I jouable, et une conséquence par fin', () => {
  assert.equal(ACTS.length, 6);
  assert.equal(ACTS.filter((a) => a.playable).map((a) => a.id).join(), '1,2,3,4,5,6');
  assert.deepEqual(Object.keys(ENDING_CONSEQUENCES).sort(), Object.keys(ENDINGS).sort());
  for (const shot of PROLOGUE.cinematic.shots) assert.ok(ART[shot.art[0]]?.[shot.art[1]], shot.art.join('.'));
  for (const step of PROLOGUE.steps) assert.equal(step.choices.length, 3);
  assert.equal(PROLOGUE.outcomes.length, 3);
});

test('l’héritage du prologue modifie la nouvelle partie puis le sujet éveillé', () => {
  const campaign = createCampaign();
  campaign.prologue = { done: true, choices: [], outcome: 'study' };
  const state = L.createGameState({ seed: 'legacy', settings: { tutorial: false }, legacy: prologueModifiers(campaign) });
  assert.equal(state.research, 18);
  assert.equal(state.ethics, -5);
  const kind = L.createGameState({ seed: 'legacy2', settings: { tutorial: false }, legacy: { trust: 4, ethics: 6 } });
  L.autoSelectBalanced(kind); L.commitAssembly(kind);
  for (let i = 0; i < 40 && !kind.surgery.complete; i += 1) L.recordSurgeryPass(kind, 90, false);
  const base = L.createGameState({ seed: 'legacy2', settings: { tutorial: false } });
  L.autoSelectBalanced(base); L.commitAssembly(base);
  for (let i = 0; i < 40 && !base.surgery.complete; i += 1) L.recordSurgeryPass(base, 90, false);
  L.finalizeSurgery(kind, 'A'); L.finalizeSurgery(base, 'A');
  assert.ok(kind.creature.personality.trust > base.creature.personality.trust);
  assert.deepEqual(L.sanitizeLegacy({ research: 999, ethics: -50, hack: 3 }), { research: 30, ethics: -10 });
  assert.deepEqual(L.deserializeState(L.serializeState(kind)).legacy, kind.legacy);
});

test('les résultats d’acte sont enregistrés une seule fois et nettoyés à l’import', () => {
  const storage = memoryStorage();
  const campaign = createCampaign();
  const state = { createdAt: '2026-01-01', seed: 's', ending: { id: 'companion' }, creature: { name: 'Lazarus' }, day: 14, ethics: 12 };
  assert.equal(recordActResult(campaign, state).recorded, true);
  assert.equal(recordActResult(campaign, state).recorded, false);
  saveCampaign(campaign, storage);
  assert.equal(loadCampaign(storage).results.length, 1);
  storage.setItem(CAMPAIGN_KEY, JSON.stringify({ prologue: { outcome: 'hack', choices: [{ step: 'x' }] }, results: [{ id: 'a', ending: 'nope' }] }));
  const clean = loadCampaign(storage);
  assert.equal(clean.prologue.done, false);
  assert.equal(clean.results.length, 0);
  storage.setItem(CAMPAIGN_KEY, '{corrompu');
  assert.deepEqual(loadCampaign(storage), createCampaign());
});

test('le décompte du prologue reflète les choix', () => {
  const t = prologueTally([{ step: 'night1', choice: 'touch' }, { step: 'night2', choice: 'let' }, { step: 'night3', choice: 'search' }]);
  assert.deepEqual(t, { bond: 5, research: 1, control: 0 });
  assert.deepEqual(sanitizeCampaign({ prologue: { outcome: 'bury', choices: [{ step: 'night1', choice: 'touch' }] } }).prologue, { done: true, choices: [{ step: 'night1', choice: 'touch' }], outcome: 'bury' });
});

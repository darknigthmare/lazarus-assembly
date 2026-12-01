import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SLOT_DEFS } from '../src/data.js';
import { DONOR_FRAGMENTS, IDENTITY_RULES, IDENTITY_STANCES } from '../src/identity.js';
import * as L from '../src/logic.js';

function awakened(seed = 'identity') {
  const state = L.createGameState({ seed, settings: { tutorial: false } });
  L.autoSelectBalanced(state);
  L.commitAssembly(state);
  for (let i = 0; i < 40 && !state.surgery.complete; i += 1) L.recordSurgeryPass(state, 90, false);
  L.finalizeSurgery(state, 'Lazarus');
  state.pendingEvent = null;
  state.research = 200;
  state.power = 100;
  return state;
}

test('chaque emplacement possède un fragment complet, y compris sa variante explicite', () => {
  assert.deepEqual(Object.keys(DONOR_FRAGMENTS).sort(), SLOT_DEFS.map((s) => s.id).sort());
  for (const f of Object.values(DONOR_FRAGMENTS)) for (const k of ['title', 'life', 'memory', 'explicit']) assert.ok(f[k]);
  for (const s of Object.values(IDENTITY_STANCES)) assert.ok(s.text && s.explicit && s.effects);
});

test('l’enquête est verrouillée avant le jour 2, limitée à une par jour et payante', () => {
  const state = awakened();
  state.day = 1;
  assert.equal(L.investigationAvailability(state).available, false);
  state.day = 2;
  const research = state.research;
  const result = L.investigateDonor(state);
  assert.equal(result.ok, true);
  assert.equal(state.research, research - IDENTITY_RULES.costs.research + 0);
  assert.equal(L.investigateDonor(state).ok, false);
  assert.equal(state.identity.revealed.length, 1);
});

test('l’ordre de révélation est déterministe et couvre les neuf donneurs', () => {
  const a = awakened('graine-a');
  const b = awakened('graine-a');
  assert.deepEqual(L.identityOrder(a), L.identityOrder(b));
  for (let day = 2; day < 11; day += 1) { a.day = day; a.pendingEvent = null; a.creature.needs.tissue = 90; a.creature.needs.infection = 0; assert.equal(L.investigateDonor(a).ok, true, 'jour ' + day); }
  assert.equal(new Set(a.identity.revealed).size, SLOT_DEFS.length);
  a.day = 11; a.pendingEvent = null;
  assert.match(L.investigationAvailability(a).reason, /Tous les donneurs/);
});

test('le choix d’identité exige quatre révélations et reste irréversible', () => {
  const state = awakened();
  assert.equal(L.chooseIdentityStance(state, 'synthesis').ok, false);
  state.identity.revealed = L.identityOrder(state).slice(0, IDENTITY_RULES.stanceThreshold);
  const trust = state.creature.personality.trust;
  assert.equal(L.chooseIdentityStance(state, 'synthesis').ok, true);
  assert.ok(state.creature.personality.trust > trust);
  assert.equal(L.chooseIdentityStance(state, 'erasure').ok, false);
  assert.equal(L.chooseIdentityStance(state, 'inconnu').ok, false);
});

test('l’identité survit à la sauvegarde et les imports invalides sont nettoyés', () => {
  const state = awakened();
  state.identity = { revealed: ['brain', 'heart'], stance: 'heritage', lastDay: 3 };
  const restored = L.deserializeState(L.serializeState(state));
  assert.deepEqual(restored.identity, state.identity);
  const dirty = JSON.parse(L.serializeState(state));
  dirty.identity = { revealed: ['brain', 'tail', 'brain'], stance: 'hack', lastDay: 'x' };
  assert.deepEqual(L.deserializeState(JSON.stringify(dirty)).identity, { revealed: ['brain'], stance: null, lastDay: -1 });
  const legacy = JSON.parse(L.serializeState(state)); delete legacy.identity;
  assert.deepEqual(L.deserializeState(JSON.stringify(legacy)).identity, { revealed: [], stance: null, lastDay: -1 });
});

test('le module identité est publié hors ligne et servi localement', async () => {
  const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  const server = await readFile(new URL('../tools/dev-server.mjs', import.meta.url), 'utf8');
  assert.match(worker, /\.\/src\/identity\.js/);
  assert.match(server, /\/src\/identity\.js/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { normalizeSource, translateText } from '../src/l10n-dom.js';
import { EN_UI } from '../src/locales/en-ui.js';
import { TWIN_EVENTS, TWIN_ACTIONS } from '../src/twins.js';
import { DIALOGUE_TOPICS, NPC_TOPICS } from '../src/dialogue.js';
import { CINEMATICS } from '../src/cinematics.js';
import { PROLOGUE } from '../src/campaign.js';

const names = { name: 'Castor', name2: 'Pollux', operator: 'Dr. Moreau', lab: 'Sous-sol 17' };

test('normalisation des nombres et des noms', () => {
  assert.deepEqual(normalizeSource('Castor ouvre les yeux. Le jour 1 commence.', names), { key: '{name} ouvre les yeux. Le jour {n} commence.', numbers: ['1'] });
});

test('traduction exacte, avec jetons et par segments', () => {
  assert.equal(translateText('Paramètres', EN_UI), 'Settings');
  assert.equal(translateText('TEMPS 1 h 30 min', EN_UI), 'TIME 1 h 30 min');
  assert.equal(translateText('Parler avec Castor', EN_UI, names), 'Talk with Castor');
  assert.equal(translateText('Castor ouvre les yeux. Le jour 1 commence.', EN_UI, names), 'Castor opens his eyes. Day 1 begins.');
  assert.equal(translateText('+34 Nutrition · +3 Intégrité', EN_UI), '+34 Nutrition · +3 Integrity');
  assert.equal(translateText('Profil NEX-A · Donneur BJ-204', EN_UI), 'Profile NEX-A · Donor BJ-204');
  assert.equal(translateText('Texte inconnu sans entrée', EN_UI), null);
});

test('chaque texte narratif des modules a sa traduction anglaise', () => {
  const missing = [];
  const check = (s) => { if (s && !Object.hasOwn(EN_UI, normalizeSource(s.trim()).key)) missing.push(s); };
  for (const t of [...DIALOGUE_TOPICS, ...NPC_TOPICS]) for (const node of Object.values(t.nodes)) { Object.values(node.line).forEach(check); check(node.explicit); node.replies.forEach((r) => { check(r.text); check(r.close); }); }
  for (const c of Object.values(CINEMATICS)) for (const shot of c.shots) [...shot.lines, ...(shot.explicit || [])].forEach(check);
  for (const step of PROLOGUE.steps) { check(step.text); check(step.explicit); step.choices.forEach((c) => { check(c.label); check(c.text); }); }
  for (const a of TWIN_ACTIONS) { check(a.title); check(a.description); }
  for (const e of TWIN_EVENTS) { check(e.explicit); }
  assert.deepEqual(missing, []);
});

test('la traduction du DOM est câblée et publiée', async () => {
  const app = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.ok(app.includes('localizeDom(modalRoot)') && app.includes('localizeDom(app)'));
  const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  for (const f of ['l10n-dom.js', 'locales/en-ui.js', 'twins.js']) assert.ok(worker.includes('./src/' + f), f);
});

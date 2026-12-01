import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as D from '../src/data.js';
import { EN } from '../src/locales/en.js';
import { applyContentLocale, readLocale, writeLocale } from '../src/i18n.js';

test('le pack anglais couvre tout le contenu de data.js', () => {
  for (const d of D.DIFFICULTIES) assert.ok(EN.difficulties[d.id], d.id);
  for (const s of D.SLOT_DEFS) assert.ok(EN.slots[s.id], s.id);
  for (const [slot, list] of Object.entries(D.PART_BLUEPRINTS)) assert.equal((EN.parts[slot] || EN.parts[slot.replace('right', 'left')]).length, list.length, slot);
  for (const s of D.SURGERY_STEPS) assert.ok(EN.surgery[s.id], s.id);
  for (const a of Object.values(D.ACTIONS).flat()) assert.ok(EN.actions[a.id], a.id);
  for (const u of D.UPGRADES) assert.ok(EN.upgrades[u.id], u.id);
  for (const m of D.MISSION_TEMPLATES) assert.ok(EN.missions[m.id], m.id);
  for (const a of D.APPROACHES) assert.ok(EN.approaches[a.id], a.id);
  for (const id of Object.keys(D.ENDINGS)) assert.ok(EN.endings[id], id);
  for (const t of D.TUTORIAL_STEPS) assert.ok(EN.tutorial[t.id], t.id);
  for (const k of Object.keys(D.INVENTORY_DEFS)) assert.ok(EN.inventory[k], k);
  for (const ev of D.RANDOM_EVENTS) { assert.ok(EN.events[ev.id], ev.id); for (const c of ev.choices) assert.ok(EN.events[ev.id][2][c.id], ev.id + '/' + c.id); }
});

test('la langue est lue, écrite et appliquée sans toucher aux règles', () => {
  const m = new Map(); const storage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  assert.equal(readLocale(storage), 'fr');
  writeLocale('en', storage); assert.equal(readLocale(storage), 'en');
  writeLocale('xx', storage); assert.equal(readLocale(storage), 'fr');
  const effectsBefore = JSON.stringify(D.RANDOM_EVENTS.map((e) => e.choices.map((c) => [c.effects, c.costs])));
  assert.equal(applyContentLocale('fr'), false);
  assert.equal(applyContentLocale('en'), true);
  assert.equal(D.ENDINGS.raid.title, 'Ending — The basement opened');
  assert.equal(D.RANDOM_EVENTS[0].choices[0].label, 'Reassure them quietly');
  assert.equal(D.PART_BLUEPRINTS.rightArm[0].label, 'Powerful limb');
  assert.equal(JSON.stringify(D.RANDOM_EVENTS.map((e) => e.choices.map((c) => [c.effects, c.costs]))), effectsBefore);
});

test('les modules de langue sont publiés et chargés en premier', async () => {
  const app = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.ok(app.startsWith("import { ACTIVE_LOCALE } from './boot-locale.js';"));
  const worker = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  for (const f of ['i18n.js', 'boot-locale.js', 'locales/en.js']) assert.ok(worker.includes('./src/' + f), f);
});

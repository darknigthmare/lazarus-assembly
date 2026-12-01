import test from 'node:test';
import assert from 'node:assert/strict';
import { ART } from '../src/art.js';
import { ARCHIVES } from '../src/meta.js';
import { EXCURSIONS } from '../src/excursions.js';
import * as L from '../src/logic.js';

function awakened(seed = 'exc') {
  const state = L.createGameState({ seed, settings: { tutorial: false } });
  L.autoSelectBalanced(state);
  L.commitAssembly(state);
  for (let i = 0; i < 40 && !state.surgery.complete; i += 1) L.recordSurgeryPass(state, 90, false);
  L.finalizeSurgery(state, 'Lazarus');
  state.pendingEvent = null;
  state.day = 8;
  state.creature.needs.fatigue = 0;
  return state;
}

test('graphe des sorties : nœuds atteignables, fins présentes, archives et illustrations valides', () => {
  assert.equal(new Set(EXCURSIONS.map((e) => e.id)).size, EXCURSIONS.length);
  for (const ex of EXCURSIONS) {
    assert.ok(ex.nodes.start, ex.id);
    let ends = 0;
    for (const [id, node] of Object.entries(ex.nodes)) {
      assert.ok(ART[node.art[0]]?.[node.art[1]], ex.id + '.' + id);
      for (const c of node.choices) {
        for (const o of [c, c.fail].filter(Boolean)) {
          if (o.end) ends += 1; else assert.ok(ex.nodes[o.next || c.next], ex.id + '.' + c.id);
        }
        if (c.archive) assert.ok(ARCHIVES.some((a) => a.id === c.archive));
      }
    }
    assert.ok(ends > 0, ex.id);
  }
});

test('une sortie se joue jusqu’au bout, une seule fois, et fait avancer le temps', () => {
  const s = awakened();
  assert.equal(L.excursionAvailability(s, 'river_bridge').available, false);
  assert.equal(L.startExcursion(s, 'lucas_room').ok, true);
  assert.equal(L.excursionAvailability(s, 'night_market').available, false);
  const hour = s.day * 24 + s.hour;
  let r;
  for (let i = 0; i < 6; i += 1) {
    const ex = EXCURSIONS.find((e) => e.id === s.excursions.active.id);
    r = L.chooseExcursion(s, ex.nodes[s.excursions.active.node].choices[0].id);
    assert.equal(r.ok, true);
    if (r.ended) break;
  }
  assert.equal(r.ended, true);
  assert.ok(s.excursions.done.includes('lucas_room'));
  assert.ok(s.day * 24 + s.hour > hour);
  assert.equal(L.excursionAvailability(s, 'lucas_room').available, false);
});

test('abandon et sauvegarde d’une sortie', () => {
  const s = awakened('exc2');
  L.startExcursion(s, 'hospital_records');
  const restored = L.sanitizeState(JSON.parse(JSON.stringify(s)));
  assert.equal(restored.excursions.active?.id, 'hospital_records');
  assert.equal(L.abandonExcursion(s).ok, true);
  assert.ok(s.excursions.done.includes('hospital_records'));
});

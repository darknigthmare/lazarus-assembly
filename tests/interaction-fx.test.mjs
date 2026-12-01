import test from 'node:test';
import assert from 'node:assert/strict';
import { lockTrace, excursionCues } from '../src/interaction-fx.js';

test('Le moniteur restitue les douze verrouillages, y compris la dernière mesure nulle', () => {
  assert.equal(lockTrace([], 12), '');
  const trace = lockTrace([90.4, 71.8, 0], 12);
  assert.equal((trace.match(/<i[ >]/g) || []).length, 12);
  assert.match(trace, /precise" style="--measure:90%/);
  assert.match(trace, /stable" style="--measure:72%/);
  assert.match(trace, /weak" style="--measure:0%/);
  assert.match(trace, />0\/100</);
});

test('Bruit, alerte et fouille correspondent aux conséquences du tour', () => {
  const previous = { noise: 29, noisy: 2, alert: 12 };
  const run = { noise: 17, stats: { noisy: 2 }, alert: 4 };
  const ok = { ok: true };
  assert.deepEqual(excursionCues(previous, run, ok), []);
  run.stats.noisy += 1;
  assert.deepEqual(excursionCues(previous, run, ok), ['noise']);
  run.stats.noisy -= 1;
  run.noise = 35;
  run.alert = 34;
  assert.deepEqual(excursionCues(previous, run, { ...ok, search: {} }), ['noise', 'alert', 'search']);
  for (const result of [{ ok: false }, { ...ok, scene: 'start' }, { ...ok, ended: true }])
    assert.deepEqual(excursionCues(previous, run, result), []);
  assert.deepEqual(excursionCues(previous, null, ok), []);
});

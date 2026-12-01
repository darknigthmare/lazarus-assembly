import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { EXCURSIONS } from '../src/excursions.js';
import { createRun, searchAt, visionTiles, expandPath } from '../src/excursion-play.js';
import { TACTICAL_ART, terrainArt, guardToken, visionArt } from '../src/tactical-art.js';

test('Les plans utilisent toutes les tuiles et tous les pions, en PNG 64 × 64', async () => {
  const used = new Set();
  for (const ex of EXCURSIONS) {
    const run = createRun(ex);
    ex.map.rows.forEach((row, y) => [...row].forEach((ch, x) => {
      const search = searchAt(ex, run, x, y);
      const key = x + ',' + y;
      used.add(terrainArt(ex, run, x, y, ch, search, false));
      run.opened.push(key);
      run.searched.push(key);
      used.add(terrainArt(ex, run, x, y, ch, search, true));
    }));
    ex.map.guards.forEach((g, i) => used.add(guardToken(ex, i)));
  }
  used.add(TACTICAL_ART.tokens.player);
  used.add(TACTICAL_ART.tokens.subject);
  used.add(TACTICAL_ART.fx.vision_cone);
  const all = Object.values(TACTICAL_ART).flatMap(Object.values);
  assert.deepEqual(used, new Set(all));
  for (const path of all) {
    const file = await readFile(new URL(path));
    assert.equal(file.subarray(1, 4).toString(), 'PNG', path);
    assert.equal(file.readUInt32BE(16), 64, path);
    assert.equal(file.readUInt32BE(20), 64, path);
    if (path.includes('/tokens/') || path.includes('/fx/')) assert.equal(file[25], 6, path);
  }
});

test('Les détails explicites suivent le mode et la découverte de la glacière scellée', () => {
  for (const ex of EXCURSIONS) {
    const run = createRun(ex);
    const details = [];
    ex.map.rows.forEach((row, y) => [...row].forEach((ch, x) => {
      const search = searchAt(ex, run, x, y);
      const key = x + ',' + y;
      if (search?.item === 'name') {
        assert.equal(terrainArt(ex, run, x, y, ch, search, true), TACTICAL_ART.tiles.cooler);
      }
      run.searched.push(key);
      assert.doesNotMatch(terrainArt(ex, run, x, y, ch, search, false), /\/x1\//);
      const adult = terrainArt(ex, run, x, y, ch, search, true);
      if (adult.includes('/x1/')) details.push(adult.split('/').pop());
    }));
    const expected = { night_market: 'cooler.png', cemetery_vigil: 'grave.png', river_bridge: 'bandages.png' }[ex.id];
    assert.deepEqual(details, expected ? [expected] : []);
  }
});

test('Les faisceaux dessinent uniquement les cases calculées par le moteur', () => {
  assert.deepEqual(visionArt([], [1, 1], 3).cells, []);
  const directions = [['▲', [0, -1]], ['▶', [1, 0]], ['▼', [0, 1]], ['◀', [-1, 0]]];
  for (const [arrow, [dx, dy]] of directions) {
    // Même quand le premier point visible est décentré, le garde regarde le long de l’axe.
    const cell = `${3 + 2 * dx - dy},${3 + 2 * dy + dx}`;
    assert.equal(visionArt([cell], [3, 3], 3).arrow, arrow);
  }
  for (const ex of EXCURSIONS) {
    const run = createRun(ex);
    ex.map.guards.forEach((g, i) => {
      const cells = visionTiles(ex.map, g, run.guards[i]);
      const pos = expandPath(g.path)[run.guards[i].i];
      const art = visionArt(cells, pos, g.range);
      assert.deepEqual(art.cells.map(([k]) => k), cells);
      for (const [, style] of art.cells) assert.doesNotMatch(style, /NaN|Infinity/);
    });
  }
});

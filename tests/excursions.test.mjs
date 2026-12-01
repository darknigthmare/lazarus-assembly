import test from 'node:test';
import assert from 'node:assert/strict';
import { ART } from '../src/art.js';
import { ARCHIVES } from '../src/meta.js';
import { EXCURSIONS } from '../src/excursions.js';
import { walkable, expandPath, createRun, moveRun, waitRun, haggleAct, haggleOpen } from '../src/excursion-play.js';
import * as L from '../src/logic.js';

function awakened(seed = 'exc', act = 1) {
  const state = L.createGameState({ seed, settings: { tutorial: false } });
  L.autoSelectBalanced(state);
  L.commitAssembly(state);
  for (let i = 0; i < 40 && !state.surgery.complete; i += 1) L.recordSurgeryPass(state, 90, false);
  L.finalizeSurgery(state, 'Lazarus');
  state.pendingEvent = null;
  state.day = 8; state.act = act; state.credits = 2000; state.research = 40;
  state.creature.needs.fatigue = 0;
  for (const k of ['empathy', 'mobility', 'cognition', 'perception']) if (k in state.creature.personality) state.creature.personality[k] = 60; else if (state.creature.stats && k in state.creature.stats) state.creature.stats[k] = 60;
  state.inventory.antiseptic = 5;
  return state;
}

function bfs(map, from, to) {
  const prev = new Map([[from.join(), null]]); const q = [from];
  while (q.length) { const c = q.shift(); if (c[0] === to[0] && c[1] === to[1]) break; for (const [d, [dx, dy]] of Object.entries({ up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] })) { const n = [c[0] + dx, c[1] + dy]; if (!prev.has(n.join()) && walkable(map, n[0], n[1])) { prev.set(n.join(), [c, d]); q.push(n); } } }
  const steps = []; let k = to.join(); if (!prev.has(k)) return null;
  while (prev.get(k)) { const [c, d] = prev.get(k); steps.unshift(d); k = c.join(); }
  return steps;
}

// Anticipe un tour sur une copie du plan : la case reste-t-elle hors de vue ?
function safeAction(ex, run, dir, sneak = true) {
  const copy = JSON.parse(JSON.stringify(run));
  copy.sneak = sneak;
  const r = dir === 'wait' ? waitRun(ex, copy, {}) : moveRun(ex, copy, dir, {});
  return r.ok && !r.events.some((e) => e.type === 'seen' || e.type === 'spotted' || e.type === 'heard');
}

// Joueur automatique prudent : se faufile, attend quand la case suivante est surveillée.
function autoplay(state, maxSteps = 1500) {
  for (let n = 0; n < maxSteps; n += 1) {
    const active = state.excursions.active;
    if (!active) return 'done';
    const ex = EXCURSIONS.find((e) => e.id === active.id);
    const run = active.run;
    if (active.node) { const node = ex.nodes[active.node]; const c = node.choices.find((ch) => L.excursionChoiceAvailability(state, ch).available); assert.equal(L.chooseExcursion(state, c.id).ok, true); continue; }
    const here = [run.x, run.y];
    let goal = null;
    if (run.phase === 'exit') goal = ex.map.start;
    else {
      const sc = ex.map.scenes[run.target];
      const need = sc.requires && !run.flags.includes(sc.requires);
      if (need && sc.requires === 'greeted') {
        goal = ex.map.gesture.at;
        if (here.join() === goal.join()) { L.excursionAction(state, 'gesture-open'); L.excursionAction(state, 'gesture-ready'); for (const g of run.gestureSeq) L.excursionAction(state, 'gesture', g); continue; }
      } else if (need && sc.requires === 'safeOpen') {
        const clue = ex.map.searches.find((s) => /^d\d$/.test(s.item || '') && !run.found.includes(s.item));
        goal = clue ? clue.at : ex.map.safe.at;
        if (!clue && here.join() === goal.join()) { for (const d of ex.map.safe.code) L.excursionAction(state, 'safe', d); continue; }
        if (clue && here.join() === goal.join()) { L.excursionAction(state, 'search'); continue; }
      } else if (need) {
        const s = ex.map.searches.find((x) => x.flag === sc.requires);
        goal = s.at;
        if (here.join() === goal.join()) { L.excursionAction(state, 'search'); continue; }
      } else if (sc.subjectAt) goal = run.sub[0] === sc.subjectAt[0] && run.sub[1] === sc.subjectAt[1] ? sc.at : run.sub;
      else goal = sc.at;
    }
    const path = bfs(ex.map, here, goal);
    if (!path || !path.length) { const r = L.excursionAction(state, 'wait'); if (r.ended) return r.spotted ? 'spotted' : 'done'; continue; }
    const options = [path[0], 'wait', 'up', 'down', 'left', 'right'];
    let pick = n % 9 === 0 && run.alert < 40 ? path[0] : options.find((o) => safeAction(ex, run, o, true));
    const wantSneak = Boolean(pick);
    if (!pick) pick = options.find((o) => safeAction(ex, run, o, false)) || path[0];
    if (run.sneak !== wantSneak) L.excursionAction(state, 'sneak');
    const r = pick === 'wait' ? L.excursionAction(state, 'wait') : L.excursionAction(state, 'move', pick);
    if (r.ended) return r.spotted ? 'spotted' : 'done';
  }
  return 'timeout';
}

test('plans des sorties : lignes régulières, points atteignables, gardes et errance valides', () => {
  for (const ex of EXCURSIONS) {
    const m = ex.map;
    assert.ok(m.rows.every((r) => r.length === m.rows[0].length), ex.id);
    const pts = [...m.searches.map((s) => s.at), ...Object.values(m.scenes).filter((s) => s.at).map((s) => s.at), ...['haggle', 'gesture', 'safe'].filter((k) => m[k]).map((k) => m[k].at)];
    for (const p of pts) assert.ok(bfs(m, m.start, p), ex.id + ' ' + p);
    for (const g of m.guards) for (const p of expandPath(g.path)) assert.ok(g.kind === 'boat' || walkable(m, p[0], p[1]), ex.id + ' ' + g.name);
    if (m.wander) for (const p of expandPath(m.wander)) assert.ok(walkable(m, p[0], p[1]));
    for (const id of Object.keys(ex.nodes)) assert.ok(m.scenes[id], ex.id + ' scène ' + id);
    for (const s of m.searches) if (s.archive) assert.ok(ARCHIVES.some((a) => a.id === s.archive));
    assert.ok(ex.gameplay && ex.gameplay.length > 20);
  }
});

test('graphe narratif : nœuds atteignables, fins présentes, archives et illustrations valides', () => {
  for (const ex of EXCURSIONS) {
    let ends = 0;
    for (const [id, node] of Object.entries(ex.nodes)) {
      assert.ok(ART[node.art[0]]?.[node.art[1]], ex.id + '.' + id);
      for (const c of node.choices) {
        for (const o of [c, c.fail].filter(Boolean)) { if (o.end) ends += 1; else assert.ok(ex.nodes[o.next || c.next], ex.id + '.' + c.id); }
        if (c.archive) assert.ok(ARCHIVES.some((a) => a.id === c.archive));
      }
    }
    assert.ok(ends > 0, ex.id);
  }
});

test('chaque sortie est jouable de bout en bout par un joueur prudent', () => {
  for (const ex of EXCURSIONS) {
    const act = ex.acts[0];
    const s = awakened('auto-' + ex.id, act);
    if (ex.requiresFlag) s.flags = { ...(s.flags || {}), [ex.requiresFlag]: true };
    assert.ok(!ex.requiresFlag || L.flagActive(s, ex.requiresFlag));
    assert.equal(L.startExcursion(s, ex.id).ok, true, ex.id + ' ' + L.excursionAvailability(s, ex.id).reason);
    const result = autoplay(s);
    assert.equal(result, 'done', ex.id + ' : ' + result);
    assert.ok(s.excursions.done.includes(ex.id));
  }
});

test('détection : rester dans un cône de vision fait échouer la sortie avec de la suspicion', () => {
  const s = awakened('spot');
  L.startExcursion(s, 'hospital_records');
  L.chooseExcursion(s, 'wait');
  const before = s.suspicion;
  let r;
  const ex = EXCURSIONS.find((e) => e.id === 'hospital_records');
  for (let i = 0; i < 20; i += 1) { const run = s.excursions.active.run; const g = expandPath(ex.map.guards[0].path); const next = g[Math.min(g.length - 1, Math.max(0, run.guards[0].i + run.guards[0].d))]; run.x = next[0]; run.y = next[1]; r = L.excursionAction(s, 'wait'); if (r.ended) break; }
  assert.ok(r.ended && r.spotted);
  assert.ok(s.suspicion > before);
  assert.ok(s.excursions.done.includes('hospital_records'));
});

test('bruit : courir sur un plancher qui grince ouvre les portes des voisins', () => {
  const ex = EXCURSIONS.find((e) => e.id === 'lucas_room');
  const run = createRun(ex);
  run.target = 'room';
  moveRun(ex, run, 'right'); moveRun(ex, run, 'right'); moveRun(ex, run, 'right');
  const r = moveRun(ex, run, 'right');
  assert.ok(run.opened.length > 0 || r.events.some((e) => e.type === 'door'));
  const quiet = createRun(ex); quiet.target = 'room'; quiet.sneak = true;
  for (let i = 0; i < 4; i += 1) moveRun(ex, quiet, 'right');
  assert.equal(quiet.opened.length, 0);
});

test('marchandage : le prix baisse jusqu’au plancher et la patience s’épuise', () => {
  const ex = EXCURSIONS.find((e) => e.id === 'night_market');
  const run = createRun(ex);
  run.x = ex.map.haggle.at[0]; run.y = ex.map.haggle.at[1];
  assert.equal(haggleOpen(ex, run).ok, true);
  haggleAct(ex, run, 'low');
  assert.equal(run.haggle.price, ex.map.haggle.price - 30);
  const deal = haggleAct(ex, run, 'accept');
  assert.equal(deal.effects.credits, -(ex.map.haggle.price - 30));
});

test('coffre Halden : mauvaise combinaison bruyante, bonne combinaison ouvre la scène', () => {
  const s = awakened('safe', 4);
  L.startExcursion(s, 'halden_house');
  L.chooseExcursion(s, 'greenhouse');
  const run = s.excursions.active.run;
  run.target = 'safe';
  run.x = 17; run.y = 7;
  for (const d of '123') L.excursionAction(s, 'safe', d);
  assert.equal(run.codeTries, 1);
  let r; for (const d of '716') r = L.excursionAction(s, 'safe', d);
  assert.equal(s.excursions.active.node, 'safe');
});

test('une sortie en cours survit à la sauvegarde, plan compris', () => {
  const s = awakened('save');
  L.startExcursion(s, 'hospital_records');
  L.chooseExcursion(s, 'badge');
  L.excursionAction(s, 'move', 'down');
  const restored = L.sanitizeState(JSON.parse(JSON.stringify(s)));
  assert.equal(restored.excursions.active.id, 'hospital_records');
  assert.equal(restored.excursions.active.run.y, s.excursions.active.run.y);
  assert.equal(restored.excursions.active.run.mods.stealth, 0.8);
  assert.equal(L.abandonExcursion(s).ok, true);
});

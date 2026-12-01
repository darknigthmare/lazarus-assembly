// Sorties jouables : moteur d’infiltration sociale au tour par tour (docs/bible/04_SYSTEMS.md §4 « Surface »).
// Plan en grille, cônes de vision, jauge d’alerte locale, bruit, cachettes, fouilles.
// Aucun combat : être repéré met fin à la sortie avec de la suspicion. Pas de minuteur réel.
// Module pur : aucune dépendance à l’état de partie (l’environnement est passé en paramètre).

export const PLAY_RULES = Object.freeze({
  alertSeen: 34, alertSeenSneak: 20, alertSubjectSeen: 15, alertDecay: 8, alertMax: 100,
  noiseStep: 6, noiseCreak: 35, noiseCreakSneak: 8, noiseCarry: 10, noiseDecay: 12,
  doorNoise: 40, doorRange: 4, doorAlert: 30, guardHear: 50, guardHearRange: 5, dogHear: 25, dogHearRange: 6,
  searchTurns: 1, shelfTurns: 2, lostDistance: 4, lanternDistance: 6, batteryStart: 70, darkRadius: 3, darkRadiusLow: 1,
  spottedEffects: { suspicion: 8, stress: 10 }
});

export const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
export const GESTURES = {
  seam: { label: 'Toucher une couture', glyph: '✚' },
  palm: { label: 'Montrer la paume', glyph: '✋' },
  bow: { label: 'Incliner la tête', glyph: '◡' },
  hand: { label: 'Tendre la main', glyph: '➚' }
};

const BLOCK_MOVE = new Set(['#', 'w', 'T', 'D', '*', 'r']);
const BLOCK_SIGHT = new Set(['#', 'D']);
const key = (x, y) => x + ',' + y;
const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

export function doorsOf(map) {
  const out = [];
  map.rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === 'D') out.push([x, y]); }));
  return out;
}

export function tileAt(map, x, y) { return map.rows[y]?.[x] ?? '#'; }
export function walkable(map, x, y) { return !BLOCK_MOVE.has(tileAt(map, x, y)); }

export function expandPath(waypoints) {
  const out = [];
  for (let i = 0; i < waypoints.length; i += 1) {
    const [x, y] = waypoints[i];
    if (i === 0) { out.push([x, y]); continue; }
    let [cx, cy] = out[out.length - 1];
    while (cx !== x || cy !== y) { cx += Math.sign(x - cx); if (cx === x) cy += Math.sign(y - cy); out.push([cx, cy]); }
  }
  return out;
}

function guardPos(map, g, gs) { return expandPath(g.path)[gs.i]; }
function guardFacing(map, g, gs) {
  if (gs.look) return gs.look;
  if (g.facing) return g.facing;
  const path = expandPath(g.path);
  if (path.length < 2) return [0, 1];
  const a = path[gs.i];
  const b = path[gs.i + gs.d] || path[gs.i - gs.d];
  const dx = Math.sign(b[0] - a[0]) * (path[gs.i + gs.d] ? 1 : -1);
  const dy = Math.sign(b[1] - a[1]) * (path[gs.i + gs.d] ? 1 : -1);
  return [dx, dy];
}

function lineClear(map, a, b) {
  let [x0, y0] = a; const [x1, y1] = b;
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  while (x0 !== x1 || y0 !== y1) {
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
    if ((x0 !== x1 || y0 !== y1) && BLOCK_SIGHT.has(tileAt(map, x0, y0))) return false;
  }
  return true;
}

// Cône de vision : profondeur « range », demi-largeur floor(d/2) à la distance d.
export function visionTiles(map, g, gs) {
  if (!gs.active) return [];
  const pos = guardPos(map, g, gs);
  const [fx, fy] = guardFacing(map, g, gs);
  const px = -fy, py = fx;
  const seen = [];
  for (let d = 1; d <= g.range; d += 1) {
    const w = Math.floor(d / 2);
    for (let l = -w; l <= w; l += 1) {
      const x = pos[0] + fx * d + px * l, y = pos[1] + fy * d + py * l;
      if (x < 0 || y < 0 || y >= map.rows.length || x >= map.rows[0].length) continue;
      if (BLOCK_SIGHT.has(tileAt(map, x, y))) continue;
      if (lineClear(map, pos, [x, y])) seen.push(key(x, y));
    }
  }
  return seen;
}

export function createRun(ex, env = {}) {
  const map = ex.map;
  const random = env.random || (() => 0.5);
  const start = [...map.start];
  const run = {
    id: ex.id, x: start[0], y: start[1], turn: 0, alert: 0, noise: 0, sneak: false,
    phase: 'explore', target: 'start', flags: [], found: [], searched: [], opened: [], bonus: {}, mods: {},
    trail: [[start[0], start[1]]], sub: ex.withSubject ? [start[0], start[1]] : null,
    guards: (map.guards || []).map((g) => ({ i: 0, d: 1, look: null, active: g.from ? false : true })),
    seen: [], battery: map.dark ? PLAY_RULES.batteryStart : null, lost: 0, wander: 0, stats: { spottedTurns: 0, noisy: 0 },
    haggle: null, gesture: null, code: '', codeTries: 0, log: []
  };
  if (map.wander) run.sub = [...map.wander[0]];
  if (map.gesture) {
    const ids = Object.keys(GESTURES);
    run.gestureSeq = Array.from({ length: map.gesture.length || 4 }, (_, i) => ids[Math.floor(random('gesture:' + i) * ids.length)]);
  }
  reveal(run, map);
  return run;
}

export function sanitizeRun(ex, input, env) {
  const base = createRun(ex, env);
  if (!input || typeof input !== 'object') return base;
  const num = (v, d, lo, hi) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Number(v))) : d);
  const W = ex.map.rows[0].length, H = ex.map.rows.length;
  const x = num(input.x, base.x, 0, W - 1), y = num(input.y, base.y, 0, H - 1);
  if (walkable(ex.map, x, y)) { base.x = x; base.y = y; }
  base.turn = num(input.turn, 0, 0, 9999); base.alert = num(input.alert, 0, 0, 99); base.noise = num(input.noise, 0, 0, 100);
  base.sneak = Boolean(input.sneak);
  if (['explore', 'exit'].includes(input.phase)) base.phase = input.phase;
  if (input.target === null || (typeof input.target === 'string' && ex.nodes[input.target])) base.target = input.target;
  const strs = (v) => (Array.isArray(v) ? v.filter((s) => typeof s === 'string').slice(0, 400) : []);
  for (const k of ['flags', 'found', 'searched', 'opened', 'seen']) base[k] = strs(input[k]);
  for (const k of ['bonus', 'mods']) if (input[k] && typeof input[k] === 'object') for (const [kk, v] of Object.entries(input[k])) if (Number.isFinite(Number(v)) || typeof v === 'boolean') base[k][kk] = typeof v === 'boolean' ? v : Number(v);
  if (Array.isArray(input.sub) && base.sub) base.sub = [num(input.sub[0], base.sub[0], 0, W - 1), num(input.sub[1], base.sub[1], 0, H - 1)];
  if (Array.isArray(input.trail)) base.trail = input.trail.filter((p) => Array.isArray(p) && p.length === 2).slice(-6).map((p) => [num(p[0], 0, 0, W - 1), num(p[1], 0, 0, H - 1)]);
  if (Array.isArray(input.guards)) base.guards = base.guards.map((g, i) => { const s = input.guards[i] || {}; const len = expandPath(ex.map.guards[i].path).length; return { i: num(s.i, 0, 0, len - 1), d: s.d === -1 ? -1 : 1, look: null, active: s.active === undefined ? g.active : Boolean(s.active) }; });
  if (base.battery !== null) base.battery = num(input.battery, base.battery, 0, PLAY_RULES.batteryStart);
  base.lost = num(input.lost, 0, 0, 99); base.wander = num(input.wander, 0, 0, 999);
  base.code = typeof input.code === 'string' ? input.code.replace(/\D/g, '').slice(0, 3) : '';
  base.codeTries = num(input.codeTries, 0, 0, 99);
  if (input.haggle && typeof input.haggle === 'object') base.haggle = { price: num(input.haggle.price, 120, 0, 999), patience: num(input.haggle.patience, 3, 0, 9), done: Boolean(input.haggle.done), deal: Boolean(input.haggle.deal) };
  if (input.gesture && typeof input.gesture === 'object') base.gesture = { stage: ['show', 'input', 'done'].includes(input.gesture.stage) ? input.gesture.stage : 'show', input: strs(input.gesture.input).filter((g) => GESTURES[g]), hits: num(input.gesture.hits, 0, 0, 9) };
  base.log = strs(input.log).slice(-8);
  return base;
}

function radius(run, map) {
  if (!map.dark) return 99;
  const lantern = run.mods.lantern ? 2 : 0;
  return (run.battery > 0 ? PLAY_RULES.darkRadius : PLAY_RULES.darkRadiusLow) + lantern;
}

function reveal(run, map) {
  if (!map.dark) return;
  const r = radius(run, map);
  const set = new Set(run.seen);
  for (let y = run.y - r; y <= run.y + r; y += 1) for (let x = run.x - r; x <= run.x + r; x += 1) if (dist([x, y], [run.x, run.y]) <= r && y >= 0 && x >= 0 && y < map.rows.length && x < map.rows[0].length) set.add(key(x, y));
  run.seen = [...set];
}

export function isVisibleTile(run, map, x, y) {
  if (!map.dark) return true;
  return dist([x, y], [run.x, run.y]) <= radius(run, map);
}
export function isKnownTile(run, map, x, y) { return !map.dark || run.seen.includes(key(x, y)); }

export function sceneAt(ex, run, x, y) {
  if (run.phase !== 'explore' || !run.target) return null;
  const sc = ex.map.scenes?.[run.target];
  if (!sc || !sc.at || sc.at[0] !== x || sc.at[1] !== y) return null;
  if (sc.requires && !run.flags.includes(sc.requires)) return null;
  if (sc.subjectAt && !(run.sub && dist(run.sub, sc.subjectAt) <= 0)) return null;
  return run.target;
}

export function immediateScene(ex, run) {
  if (run.phase !== 'explore' || !run.target) return null;
  const sc = ex.map.scenes?.[run.target];
  if (sc && !sc.at && (!sc.requires || run.flags.includes(sc.requires))) return run.target;
  return null;
}

export function searchAt(ex, run, x, y) {
  return (ex.map.searches || []).find((s) => s.at[0] === x && s.at[1] === y) || null;
}
export function specialAt(ex, run, x, y) {
  const m = ex.map;
  for (const kind of ['haggle', 'gesture', 'safe']) if (m[kind] && m[kind].at[0] === x && m[kind].at[1] === y) return kind;
  return null;
}

function pushLog(run, text) { run.log.push(text); run.log = run.log.slice(-8); }

// Avance le monde d’un tour (gardes, bruit, alerte). Retourne les incidents.
function worldTick(ex, run, env, events) {
  const map = ex.map;
  run.turn += 1;
  if (run.battery !== null && run.battery > 0) { run.battery -= 1; if (run.battery === 0) { events.push({ type: 'battery', text: 'La lampe faiblit : vous n’y voyez plus qu’à un pas.' }); pushLog(run, 'Lampe à plat.'); } }
  // Shift / aube
  if (map.turnLimit && run.turn === map.turnLimit + (run.mods.extraTurns || 0)) {
    if (map.onLimit === 'spawn') { run.guards.forEach((g, i) => { if (map.guards[i].from === 'limit') g.active = true; }); events.push({ type: 'shift', text: map.limitText }); pushLog(run, map.limitText); }
    if (map.onLimit === 'dawn') { events.push({ type: 'dawn', text: map.limitText, effects: { suspicion: 3, stress: 4 } }); pushLog(run, map.limitText); run.mods.dawn = true; }
  }
  // Gardes
  run.guards.forEach((gs, i) => {
    const g = map.guards[i];
    gs.look = null;
    if (!gs.active || g.static) return;
    const path = expandPath(g.path);
    if (path.length < 2) return;
    if (!path[gs.i + gs.d]) gs.d = -gs.d;
    gs.i += gs.d;
  });
  // Errance du sujet (cimetière)
  if (map.wander && run.sub) {
    const path = expandPath(map.wander);
    const far = dist(run.sub, [run.x, run.y]);
    if (run.wander < path.length - 1 && far <= (run.mods.lantern ? PLAY_RULES.lanternDistance : PLAY_RULES.lostDistance) + 2) { run.wander += 1; run.sub = [...path[run.wander]]; }
    if (dist(run.sub, [run.x, run.y]) > (run.mods.lantern ? PLAY_RULES.lanternDistance : PLAY_RULES.lostDistance)) {
      run.lost += 1;
      if (run.lost === 3) { events.push({ type: 'lost', text: 'Vous avez perdu le sujet de vue.', effects: { stress: 6 } }); pushLog(run, 'Sujet perdu de vue.'); }
    }
  }
  // Bruit entendu
  if (run.noise >= PLAY_RULES.doorNoise) {
    for (const [dx, dy] of doorsOf(map)) {
      const k = key(dx, dy);
      if (!run.opened.includes(k) && dist([dx, dy], [run.x, run.y]) <= PLAY_RULES.doorRange) {
        run.opened.push(k); run.alert += PLAY_RULES.doorAlert;
        events.push({ type: 'door', text: map.doorText || 'Une porte s’entrouvre. Quelqu’un écoute.' }); pushLog(run, map.doorText || 'Une porte s’entrouvre.');
      }
    }
  }
  run.guards.forEach((gs, i) => {
    const g = map.guards[i];
    if (!gs.active) return;
    const pos = guardPos(map, g, gs);
    const hear = g.kind === 'dog' ? [PLAY_RULES.dogHear, PLAY_RULES.dogHearRange] : [PLAY_RULES.guardHear, PLAY_RULES.guardHearRange];
    if (run.noise >= hear[0] && dist(pos, [run.x, run.y]) <= hear[1]) {
      const dx = run.x - pos[0], dy = run.y - pos[1];
      gs.look = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
      run.alert += 10;
      events.push({ type: 'heard', text: g.name + (g.kind === 'dog' ? ' aboie dans votre direction.' : ' se retourne vers le bruit.') }); pushLog(run, g.name + ' a entendu.');
    }
  });
  // Vision
  const hidden = tileAt(map, run.x, run.y) === 'H';
  const subHidden = !run.sub || tileAt(map, run.sub[0], run.sub[1]) === 'H' || (hidden && dist(run.sub, [run.x, run.y]) <= 1);
  let gain = 0;
  run.guards.forEach((gs, i) => {
    const g = map.guards[i];
    if (!gs.active) return;
    const pos = guardPos(map, g, gs);
    if (!hidden && pos[0] === run.x && pos[1] === run.y) gain = Math.max(gain, PLAY_RULES.alertSeen * 1.5);
    const vis = visionTiles(map, g, gs);
    if (!hidden && vis.includes(key(run.x, run.y))) gain = Math.max(gain, (run.sneak ? PLAY_RULES.alertSeenSneak : PLAY_RULES.alertSeen) * (run.mods.stealth || 1) * (run.mods.dawn ? 1.5 : 1));
    if (run.sub && !subHidden && !map.wander && vis.includes(key(run.sub[0], run.sub[1]))) gain = Math.max(gain, PLAY_RULES.alertSubjectSeen * (run.mods.subjectCover || 1));
  });
  if (gain > 0) { run.alert += gain; run.stats.spottedTurns += 1; events.push({ type: 'seen', text: 'On vous voit.' }); }
  else run.alert = Math.max(0, run.alert - PLAY_RULES.alertDecay);
  run.alert = Math.min(PLAY_RULES.alertMax, Math.round(run.alert));
  run.noise = Math.max(0, run.noise - PLAY_RULES.noiseDecay);
  if (run.alert >= PLAY_RULES.alertMax) events.push({ type: 'spotted', text: map.spottedText || 'Vous êtes repéré. Il faut partir, tout de suite.', effects: { ...PLAY_RULES.spottedEffects, ...(map.spottedEffects || {}) } });
}

function busy(run) { return Boolean(run.haggle && !run.haggle.done && run.haggleOpen) || Boolean(run.gesture && run.gesture.stage !== 'done' && run.gestureOpen); }

export function moveRun(ex, run, dir, env = {}) {
  const d = DIRS[dir];
  if (!d) return { ok: false, reason: 'Direction inconnue.' };
  if (run.phase === 'scene') return { ok: false, reason: 'Une scène est en cours.' };
  const nx = run.x + d[0], ny = run.y + d[1];
  if (!walkable(ex.map, nx, ny)) return { ok: false, reason: 'Passage bloqué.' };
  run.haggleOpen = false; run.gestureOpen = false;
  const events = [];
  const tile = tileAt(ex.map, nx, ny);
  run.trail.push([run.x, run.y]); run.trail = run.trail.slice(-6);
  run.x = nx; run.y = ny;
  if (run.sub && !ex.map.wander) run.sub = [...run.trail[run.trail.length - 1]];
  let noise = run.sneak ? 0 : PLAY_RULES.noiseStep;
  if (tile === '~') noise += run.sneak ? PLAY_RULES.noiseCreakSneak : PLAY_RULES.noiseCreak;
  if (run.sub && !ex.map.wander && tileAt(ex.map, run.sub[0], run.sub[1]) === '~' && !run.mods.subjectQuiet && Number(env.stat?.('mobility') || 0) < 40) noise += PLAY_RULES.noiseCreakSneak;
  if (run.mods.carry) noise += PLAY_RULES.noiseCarry;
  if (noise >= PLAY_RULES.noiseCreak) run.stats.noisy += 1;
  run.noise = Math.min(100, run.noise + noise);
  const ticks = (run.sneak ? 2 : 1) + (run.mods.carry ? 1 : 0);
  for (let i = 0; i < ticks && !events.some((e) => e.type === 'spotted'); i += 1) worldTick(ex, run, env, events);
  reveal(run, ex.map);
  return { ok: true, events, ...arrival(ex, run) };
}

export function waitRun(ex, run, env = {}) {
  const events = [];
  worldTick(ex, run, env, events);
  reveal(run, ex.map);
  return { ok: true, events, ...arrival(ex, run) };
}

function arrival(ex, run) {
  const scene = sceneAt(ex, run, run.x, run.y) || immediateScene(ex, run);
  const exit = run.phase === 'exit' && run.x === ex.map.start[0] && run.y === ex.map.start[1];
  return { scene, exit };
}

export function searchRun(ex, run, env = {}) {
  const s = searchAt(ex, run, run.x, run.y);
  if (!s) return { ok: false, reason: 'Rien à fouiller ici.' };
  const k = key(run.x, run.y);
  if (run.searched.includes(k)) return { ok: false, reason: 'Déjà fouillé.' };
  run.searched.push(k);
  const events = [];
  const turns = s.turns || PLAY_RULES.searchTurns;
  run.noise = Math.min(100, run.noise + (s.noise || 4));
  for (let i = 0; i < turns; i += 1) worldTick(ex, run, env, events);
  if (s.item) run.found.push(s.item);
  if (s.flag) run.flags.push(s.flag);
  if (s.bonus) for (const [stat, v] of Object.entries(s.bonus)) run.bonus[stat] = (run.bonus[stat] || 0) + v;
  pushLog(run, s.label + ' : ' + (s.item ? 'trouvé.' : 'rien.'));
  return { ok: true, search: s, events, ...arrival(ex, run) };
}

export function searchHint(ex, run, s, env = {}) {
  if (!s.item) return false;
  const p = Number(env.stat?.('perception') || 0);
  return p + (run.bonus.perception || 0) >= (s.hint ?? 30);
}

// --- Marchandage (marché des quais) ---
export function haggleOpen(ex, run, env = {}) {
  const h = ex.map.haggle;
  if (!h || specialAt(ex, run, run.x, run.y) !== 'haggle') return { ok: false, reason: 'Personne avec qui marchander ici.' };
  if (!run.haggle) run.haggle = { price: h.price, patience: h.patience, done: false, deal: false };
  if (run.haggle.done) return { ok: false, reason: 'Le marchand ne veut plus vous parler.' };
  run.haggleOpen = true;
  return { ok: true };
}
export function haggleFloor(ex, run, env = {}) {
  const h = ex.map.haggle;
  return h.floor + (run.mods.haggleFloor || 0) - (Number(env.research || 0) >= 20 ? 10 : 0);
}
export function haggleAct(ex, run, action, env = {}) {
  const h = run.haggle;
  if (!h || h.done) return { ok: false, reason: 'Aucun marchandage en cours.' };
  const floor = haggleFloor(ex, run, env);
  let text = '';
  if (action === 'low') {
    if (h.price - 30 >= floor) { h.price -= 30; h.patience -= 2; text = '« Vous me saignez, docteur. » Il baisse quand même.'; }
    else { h.patience -= 1; text = 'Il rit. « Pas à ce prix-là. »'; }
  } else if (action === 'mid') {
    if (h.price - 15 >= floor) { h.price -= 15; h.patience -= 1; text = 'Il hausse les épaules et baisse un peu.'; }
    else { h.patience -= 1; text = '« C’est mon dernier prix. »'; }
  } else if (action === 'accept') {
    h.done = true; h.deal = true; run.haggleOpen = false;
    pushLog(run, 'Stabilisants achetés ' + h.price + ' crédits.');
    return { ok: true, text: 'Marché conclu à ' + h.price + ' crédits.', effects: { credits: -h.price, ...ex.map.haggle.goods } };
  } else if (action === 'leave') {
    h.done = true; run.haggleOpen = false;
    return { ok: true, text: 'Vous partez sans rien acheter.' };
  } else return { ok: false, reason: 'Geste inconnu.' };
  if (h.patience <= 0) { h.done = true; run.haggleOpen = false; run.alert = Math.min(99, run.alert + 15); pushLog(run, 'Le marchand vous congédie.'); return { ok: true, text: text + ' Puis il remballe : « Allez voir ailleurs. »' }; }
  return { ok: true, text };
}

// --- Gestes (pont de la Lys) ---
export function gestureOpen(ex, run) {
  if (specialAt(ex, run, run.x, run.y) !== 'gesture') return { ok: false, reason: 'Personne ici.' };
  if (run.gesture?.stage === 'done') return { ok: false, reason: 'Le salut a déjà été échangé.' };
  if (!run.gesture) run.gesture = { stage: 'show', input: [], hits: 0 };
  run.gestureOpen = true;
  return { ok: true };
}
export function gestureReady(run) { if (run.gesture?.stage === 'show') run.gesture.stage = 'input'; return { ok: true }; }
export function gestureInput(ex, run, g) {
  if (!run.gesture || run.gesture.stage !== 'input') return { ok: false, reason: 'Observez d’abord le salut.' };
  if (!GESTURES[g]) return { ok: false, reason: 'Geste inconnu.' };
  const i = run.gesture.input.length;
  run.gesture.input.push(g);
  const hit = run.gestureSeq[i] === g;
  if (hit) run.gesture.hits += 1;
  if (run.gesture.input.length >= run.gestureSeq.length) {
    run.gesture.stage = 'done'; run.gestureOpen = false;
    const ratio = run.gesture.hits / run.gestureSeq.length;
    run.flags.push('greeted');
    run.bonus.empathy = (run.bonus.empathy || 0) + Math.round(ratio * 15);
    pushLog(run, 'Salut rendu : ' + run.gesture.hits + '/' + run.gestureSeq.length + '.');
    return { ok: true, hit, done: true, ratio, effects: { trust: Math.round(ratio * 6), stress: Math.round((1 - ratio) * 8) - 3 } };
  }
  return { ok: true, hit, done: false };
}

// --- Coffre (maison Halden) ---
export function safeInput(ex, run, digit, env = {}) {
  const s = ex.map.safe;
  if (!s || specialAt(ex, run, run.x, run.y) !== 'safe') return { ok: false, reason: 'Aucun coffre ici.' };
  if (run.flags.includes(s.flag)) return { ok: false, reason: 'Le coffre est déjà ouvert.' };
  if (digit === 'clear') { run.code = ''; return { ok: true }; }
  if (!/^\d$/.test(String(digit))) return { ok: false, reason: 'Chiffre invalide.' };
  run.code += String(digit);
  if (run.code.length < s.code.length) return { ok: true };
  const good = run.code === s.code;
  run.code = '';
  if (good) { run.flags.push(s.flag); pushLog(run, 'Coffre ouvert.'); return { ok: true, opened: true, ...arrival(ex, run) }; }
  run.codeTries += 1;
  run.noise = Math.min(100, run.noise + 30);
  const events = [];
  worldTick(ex, run, env, events);
  pushLog(run, 'Mauvaise combinaison.');
  return { ok: true, opened: false, events, effects: { stress: 2 } };
}

export function applyPlay(run, play = {}) {
  for (const [k, v] of Object.entries(play)) {
    if (k === 'guardsOff') run.guards.forEach((g) => { g.active = false; });
    else if (k === 'guardsOn') run.guards.forEach((g) => { g.active = true; });
    else if (k === 'flag') run.flags.push(v);
    else if (k === 'noise') run.noise = Math.min(100, run.noise + v);
    else run.mods[k] = v;
  }
}

export function stealthRating(run) {
  const s = run.stats.spottedTurns * 2 + run.stats.noisy + run.opened.length * 2;
  return s === 0 ? 'Fantôme' : s <= 4 ? 'Discret' : s <= 10 ? 'Remarqué' : 'Bruyant';
}

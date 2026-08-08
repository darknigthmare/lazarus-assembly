import {
  ACTIONS,
  APPROACHES,
  CAMPAIGN_DAYS,
  ENDINGS,
  GAME_VERSION,
  INVENTORY_DEFS,
  MISSION_TEMPLATES,
  PART_BLUEPRINTS,
  RANDOM_EVENTS,
  SLOT_DEFS,
  UPGRADES
} from './data.js';

export const SAVE_KEY = 'lazarus-assembly-save-v1';
export const SETTINGS_KEY = 'lazarus-assembly-settings-v1';

const STATE_KEYS = new Set(['credits', 'research', 'suspicion', 'power', 'ethics']);
const NEED_KEYS = new Set(['nutrition', 'hydration', 'tissue', 'infection', 'stress', 'fatigue']);
const ATTRIBUTE_KEYS = new Set(['strength', 'mobility', 'cognition', 'perception', 'obedience', 'empathy']);
const PERSONALITY_KEYS = new Set(['aggression', 'curiosity', 'attachment', 'fear', 'trust']);
const INVENTORY_KEYS = new Set(Object.keys(INVENTORY_DEFS));
const UPGRADE_IDS = new Set(UPGRADES.map((upgrade) => upgrade.id));

export function clamp(value, min = 0, max = 100) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return min;
  return Math.min(max, Math.max(min, numeric));
}

export function round(value, digits = 0) {
  const factor = 10 ** digits;
  return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
}

export function hashString(value = '') {
  let hash = 2166136261;
  const input = String(value);
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Deterministic pseudo-random number in [0, 1). */
export function seededRandom(seed) {
  let value = Number.isFinite(Number(seed)) ? Number(seed) >>> 0 : hashString(seed);
  value += 0x6d2b79f5;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}

export function stateRandom(state, salt = '') {
  const counter = Number(state.rngCounter || 0);
  const number = seededRandom(hashString(`${state.seed}:${counter}:${salt}`));
  state.rngCounter = counter + 1;
  return number;
}

function clone(value) {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function donorCode(slotId, index, seed) {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const a = letters[Math.floor(seededRandom(hashString(`${seed}:${slotId}:${index}:a`)) * letters.length)];
  const b = letters[Math.floor(seededRandom(hashString(`${seed}:${slotId}:${index}:b`)) * letters.length)];
  const digits = String(100 + Math.floor(seededRandom(hashString(`${seed}:${slotId}:${index}:n`)) * 900));
  return `${a}${b}-${digits}`;
}

export function generatePartMarket(seed = Date.now()) {
  const rootSeed = hashString(seed);
  const market = {};

  SLOT_DEFS.forEach((slot, slotIndex) => {
    const blueprints = PART_BLUEPRINTS[slot.id] || [];
    market[slot.id] = blueprints.map((blueprint, index) => {
      const local = hashString(`${rootSeed}:${slot.id}:${index}`);
      const qualityShift = Math.round((seededRandom(local + 11) - 0.5) * 12);
      const integrityShift = Math.round((seededRandom(local + 29) - 0.5) * 14);
      const freshness = clamp(58 + seededRandom(local + 47) * 39, 42, 98);
      const quality = clamp(blueprint.quality + qualityShift, 35, 98);
      const integrity = clamp(blueprint.integrity + integrityShift, 35, 99);
      const priceVariation = 0.86 + seededRandom(local + 71) * 0.3;
      const price = Math.max(55, Math.round((blueprint.price * priceVariation + quality * 0.35 + freshness * 0.18) / 5) * 5);
      return {
        ...clone(blueprint),
        id: `${slot.id}-${rootSeed.toString(36)}-${index}`,
        slotId: slot.id,
        donorCode: donorCode(slot.id, index + slotIndex * 10, rootSeed),
        quality: round(quality),
        integrity: round(integrity),
        freshness: round(freshness),
        price,
        batch: `NEX/${String(slotIndex + 1).padStart(2, '0')}-${String(index + 1).padStart(2, '0')}`
      };
    });
  });

  return market;
}

function defaultSettings() {
  return {
    audio: true,
    ambient: true,
    reducedMotion: false,
    largeText: false,
    highContrast: false,
    tutorial: true
  };
}

export function createGameState(options = {}) {
  const seed = String(options.seed || `${Date.now()}-${Math.floor(Math.random() * 1e6)}`);
  const now = new Date().toISOString();
  const settings = { ...defaultSettings(), ...(options.settings || {}) };
  const upgrades = Object.fromEntries(UPGRADES.map((upgrade) => [upgrade.id, 0]));
  const selectedParts = Object.fromEntries(SLOT_DEFS.map((slot) => [slot.id, null]));

  const state = {
    version: GAME_VERSION,
    seed,
    rngCounter: 0,
    createdAt: now,
    updatedAt: now,
    profile: {
      operatorName: String(options.operatorName || 'Dr. Moreau').slice(0, 40),
      labName: String(options.labName || 'Sous-sol 17').slice(0, 50)
    },
    phase: 'assembly',
    day: 0,
    hour: 20,
    credits: 1850,
    research: 0,
    suspicion: 6,
    power: 94,
    ethics: 0,
    inventory: {
      nutrients: 4,
      hydrationPacks: 4,
      antiseptic: 3,
      stabilizer: 2,
      sedative: 2,
      scrap: 7,
      wiring: 4,
      memoryMedia: 0
    },
    upgrades,
    market: generatePartMarket(seed),
    selectedParts,
    assemblyCommitted: false,
    surgery: {
      stepIndex: 0,
      passIndex: 0,
      scores: [],
      quality: 0,
      assistanceUsed: false,
      complete: false
    },
    creature: null,
    cooldowns: {},
    missions: [],
    completedMissionIds: [],
    missionHistory: [],
    pendingEvent: null,
    eventsSeen: [],
    eventHistory: [],
    ending: null,
    campaignReady: false,
    dailySummary: null,
    milestones: [],
    settings,
    ui: {
      activeTab: 'habitat',
      selectedSlot: 'brain',
      selectedMission: null,
      tutorialIndex: 0,
      tutorialOpen: false,
      recordsSection: 'overview'
    },
    stats: {
      actions: 0,
      compassionateActions: 0,
      coerciveActions: 0,
      successfulMissions: 0,
      failedMissions: 0,
      daysStable: 0,
      maxSuspicion: 6
    },
    log: []
  };

  addLog(state, 'Protocole ouvert. Neuf modules biologiques doivent être sélectionnés.', 'system');
  return state;
}

export function getSelectedPartObjects(state) {
  return SLOT_DEFS.map((slot) => {
    const selectedId = state.selectedParts?.[slot.id];
    return (state.market?.[slot.id] || []).find((part) => part.id === selectedId) || null;
  }).filter(Boolean);
}

export function selectedCost(state) {
  return getSelectedPartObjects(state).reduce((total, part) => total + Number(part.price || 0), 0);
}

export function assemblyComplete(state) {
  return SLOT_DEFS.every((slot) => Boolean(state.selectedParts?.[slot.id]));
}

export function autoSelectBalanced(state) {
  const budget = Math.max(0, Number(state.credits || 0));
  const selections = {};
  let total = 0;

  // Begin with the most affordable viable module in every slot.
  for (const slot of SLOT_DEFS) {
    const options = [...(state.market?.[slot.id] || [])].sort((a, b) => a.price - b.price);
    const cheapest = options[0];
    if (!cheapest) continue;
    selections[slot.id] = cheapest.id;
    total += cheapest.price;
  }

  // Upgrade modules according to value while respecting the available budget.
  const candidates = [];
  for (const slot of SLOT_DEFS) {
    const options = state.market?.[slot.id] || [];
    const current = options.find((part) => part.id === selections[slot.id]);
    for (const option of options) {
      if (!current || option.id === current.id || option.price <= current.price) continue;
      const currentScore = current.quality * 0.43 + current.integrity * 0.35 + current.freshness * 0.22;
      const optionScore = option.quality * 0.43 + option.integrity * 0.35 + option.freshness * 0.22;
      const gain = optionScore - currentScore;
      const extra = option.price - current.price;
      if (gain > 0 && extra > 0) candidates.push({ slotId: slot.id, option, gain, extra, ratio: gain / extra });
    }
  }

  candidates.sort((a, b) => b.ratio - a.ratio || b.gain - a.gain);
  for (const candidate of candidates) {
    const options = state.market[candidate.slotId] || [];
    const current = options.find((part) => part.id === selections[candidate.slotId]);
    if (!current) continue;
    const actualExtra = candidate.option.price - current.price;
    if (actualExtra <= 0 || total + actualExtra > budget) continue;
    selections[candidate.slotId] = candidate.option.id;
    total += actualExtra;
  }

  state.selectedParts = { ...state.selectedParts, ...selections };
  state.updatedAt = new Date().toISOString();
  return { selections: clone(selections), cost: total, compatibility: calculateCompatibility(getSelectedPartObjects(state)) };
}

export function calculateCompatibility(parts = []) {
  const valid = parts.filter(Boolean);
  if (!valid.length) return 0;

  const avg = (key) => valid.reduce((sum, part) => sum + Number(part[key] || 0), 0) / valid.length;
  const qualityBase = avg('quality') * 0.39 + avg('integrity') * 0.35 + avg('freshness') * 0.18;
  const profileCounts = valid.reduce((map, part) => {
    map[part.profile] = (map[part.profile] || 0) + 1;
    return map;
  }, {});
  const dominantProfile = Math.max(...Object.values(profileCounts));
  const coherence = (dominantProfile / valid.length) * 8;

  const bySlot = Object.fromEntries(valid.map((part) => [part.slotId, part]));
  const limbPairs = [['leftArm', 'rightArm'], ['leftLeg', 'rightLeg']];
  let asymmetryPenalty = 0;
  for (const [left, right] of limbPairs) {
    if (!bySlot[left] || !bySlot[right]) continue;
    asymmetryPenalty += Math.abs(bySlot[left].quality - bySlot[right].quality) * 0.08;
    asymmetryPenalty += Math.abs(bySlot[left].integrity - bySlot[right].integrity) * 0.06;
    if (bySlot[left].profile !== bySlot[right].profile) asymmetryPenalty += 1.5;
  }
  const missingPenalty = Math.max(0, SLOT_DEFS.length - valid.length) * 7;
  return round(clamp(qualityBase + coherence - asymmetryPenalty - missingPenalty, 0, 100), 1);
}

export function aggregatePartMods(parts = []) {
  const mods = {};
  for (const part of parts.filter(Boolean)) {
    for (const [key, value] of Object.entries(part.mods || {})) {
      mods[key] = (mods[key] || 0) + Number(value || 0);
    }
  }
  return mods;
}

export function canCommitAssembly(state) {
  if (state.phase !== 'assembly') return { available: false, reason: 'L’assemblage n’est plus modifiable.' };
  if (!assemblyComplete(state)) return { available: false, reason: 'Les neuf modules doivent être sélectionnés.' };
  const cost = selectedCost(state);
  if (cost > state.credits) return { available: false, reason: `Budget insuffisant : ${cost - state.credits} crédits manquants.` };
  return { available: true, reason: '', cost, compatibility: calculateCompatibility(getSelectedPartObjects(state)) };
}

export function commitAssembly(state) {
  const availability = canCommitAssembly(state);
  if (!availability.available) return { ok: false, ...availability };
  state.credits -= availability.cost;
  state.assemblyCommitted = true;
  state.phase = 'surgery';
  state.surgery = {
    stepIndex: 0,
    passIndex: 0,
    scores: [],
    quality: 0,
    assistanceUsed: false,
    complete: false
  };
  addLog(state, `Assemblage engagé : compatibilité projetée ${round(availability.compatibility)} %.`, 'major');
  return { ok: true, cost: availability.cost, compatibility: availability.compatibility };
}

function surgeryTotalPasses() {
  // Kept local to avoid coupling the simulation to the rendering layer.
  return 12;
}

export function recordSurgeryPass(state, score, assisted = false) {
  if (state.phase !== 'surgery' || state.surgery.complete) {
    return { ok: false, reason: 'Le protocole chirurgical est déjà terminé.' };
  }
  const finalScore = round(clamp(assisted ? Math.min(Number(score), 74) : score, 0, 100), 1);
  state.surgery.scores.push(finalScore);
  state.surgery.assistanceUsed ||= Boolean(assisted);
  state.surgery.passIndex += 1;

  const passDistribution = [2, 2, 3, 2, 3];
  if (state.surgery.passIndex >= passDistribution[state.surgery.stepIndex]) {
    state.surgery.stepIndex += 1;
    state.surgery.passIndex = 0;
  }

  const mean = state.surgery.scores.reduce((sum, value) => sum + value, 0) / state.surgery.scores.length;
  const compatibility = calculateCompatibility(getSelectedPartObjects(state));
  state.surgery.quality = round(clamp(mean * 0.58 + compatibility * 0.42), 1);
  if (state.surgery.scores.length >= surgeryTotalPasses()) {
    state.surgery.complete = true;
    state.surgery.stepIndex = 5;
    state.surgery.passIndex = 0;
    addLog(state, `Réanimation prête. Qualité opératoire ${round(state.surgery.quality)} %.`, 'major');
  }
  return {
    ok: true,
    score: finalScore,
    complete: state.surgery.complete,
    quality: state.surgery.quality,
    completedPasses: state.surgery.scores.length,
    totalPasses: surgeryTotalPasses()
  };
}

export function createCreature(parts, compatibility, surgeryQuality, name = 'Lazarus') {
  const mods = aggregatePartMods(parts);
  const base = (key, fallback) => Number(fallback) + Number(mods[key] || 0);
  const qualityFactor = (Number(compatibility) + Number(surgeryQuality)) / 2;

  return {
    id: `subject-${hashString(`${name}:${compatibility}:${surgeryQuality}`).toString(36)}`,
    name: String(name || 'Lazarus').trim().slice(0, 28) || 'Lazarus',
    bornAt: new Date().toISOString(),
    compatibility: round(compatibility, 1),
    surgeryQuality: round(surgeryQuality, 1),
    parts: clone(parts),
    needs: {
      nutrition: clamp(base('nutrition', 72)),
      hydration: clamp(base('hydration', 75)),
      tissue: clamp(base('tissue', 38 + qualityFactor * 0.48)),
      infection: clamp(base('infection', 31 - qualityFactor * 0.19)),
      stress: clamp(base('stress', 48 - surgeryQuality * 0.22)),
      fatigue: clamp(base('fatigue', 22))
    },
    attributes: {
      strength: clamp(base('strength', 18 + qualityFactor * 0.11)),
      mobility: clamp(base('mobility', 14 + surgeryQuality * 0.12)),
      cognition: clamp(base('cognition', 12 + compatibility * 0.1)),
      perception: clamp(base('perception', 16 + compatibility * 0.08)),
      obedience: clamp(base('obedience', 20)),
      empathy: clamp(base('empathy', 10 + compatibility * 0.05))
    },
    personality: {
      aggression: clamp(base('aggression', 24 + (100 - compatibility) * 0.08)),
      curiosity: clamp(base('curiosity', 31)),
      attachment: clamp(base('attachment', 16)),
      fear: clamp(base('fear', 42 - surgeryQuality * 0.08)),
      trust: clamp(base('trust', 18 + surgeryQuality * 0.08))
    },
    metabolism: {
      nutritionDrain: clamp(2.15 + Number(mods.nutritionDrain || 0), 0.8, 5),
      hydrationDrain: clamp(2.45 + Number(mods.hydrationDrain || 0), 0.9, 5.5)
    },
    status: 'Éveil récent'
  };
}

export function finalizeSurgery(state, creatureName) {
  if (state.phase !== 'surgery') return { ok: false, reason: 'Aucune réanimation en cours.' };
  if (!state.surgery.complete) return { ok: false, reason: 'Toutes les calibrations doivent être terminées.' };
  const parts = getSelectedPartObjects(state);
  const compatibility = calculateCompatibility(parts);
  const quality = state.surgery.quality || compatibility;
  state.creature = createCreature(parts, compatibility, quality, creatureName);
  state.phase = 'raising';
  state.day = 1;
  state.hour = 6;
  state.missions = generateDailyMissions(state);
  state.dailySummary = buildDailySummary(state, 'Premier réveil');
  state.ui.tutorialOpen = Boolean(state.settings.tutorial);
  state.ui.tutorialIndex = 0;
  addLog(state, `${state.creature.name} ouvre les yeux. Le jour 1 commence.`, 'major');
  checkMilestones(state);
  return { ok: true, creature: state.creature };
}

export function getStatValue(state, key) {
  if (STATE_KEYS.has(key)) return Number(state[key] || 0);
  if (INVENTORY_KEYS.has(key)) return Number(state.inventory?.[key] || 0);
  if (NEED_KEYS.has(key)) return Number(state.creature?.needs?.[key] || 0);
  if (ATTRIBUTE_KEYS.has(key)) return Number(state.creature?.attributes?.[key] || 0);
  if (PERSONALITY_KEYS.has(key)) return Number(state.creature?.personality?.[key] || 0);
  return 0;
}

function setStatValue(state, key, value) {
  if (STATE_KEYS.has(key)) {
    if (key === 'suspicion' || key === 'power') state[key] = clamp(value);
    else state[key] = round(Math.max(key === 'ethics' ? -100 : 0, value), 1);
    return;
  }
  if (INVENTORY_KEYS.has(key)) {
    const max = INVENTORY_DEFS[key]?.max ?? 999;
    state.inventory[key] = round(clamp(value, 0, max), 1);
    return;
  }
  if (!state.creature) return;
  if (NEED_KEYS.has(key)) state.creature.needs[key] = round(clamp(value), 1);
  else if (ATTRIBUTE_KEYS.has(key)) state.creature.attributes[key] = round(clamp(value), 1);
  else if (PERSONALITY_KEYS.has(key)) state.creature.personality[key] = round(clamp(value), 1);
}

export function applyEffects(state, effects = {}, multiplier = 1) {
  const applied = {};
  for (const [key, raw] of Object.entries(effects || {})) {
    const delta = Number(raw || 0) * Number(multiplier || 1);
    const before = getStatValue(state, key);
    setStatValue(state, key, before + delta);
    const after = getStatValue(state, key);
    applied[key] = round(after - before, 1);
  }
  state.stats.maxSuspicion = Math.max(state.stats.maxSuspicion || 0, state.suspicion || 0);
  return applied;
}

export function canAfford(state, costs = {}) {
  return Object.entries(costs || {}).every(([key, amount]) => getStatValue(state, key) >= Number(amount || 0));
}

export function costReason(state, costs = {}) {
  const missing = Object.entries(costs || {})
    .filter(([key, amount]) => getStatValue(state, key) < Number(amount || 0))
    .map(([key, amount]) => `${humanizeStat(key)} : ${round(amount - getStatValue(state, key), 1)} manquant`);
  return missing.join(' · ');
}

export function payCosts(state, costs = {}) {
  if (!canAfford(state, costs)) return false;
  for (const [key, amount] of Object.entries(costs || {})) {
    setStatValue(state, key, getStatValue(state, key) - Number(amount || 0));
  }
  return true;
}

export function getActionById(actionId) {
  for (const actions of Object.values(ACTIONS)) {
    const found = actions.find((action) => action.id === actionId);
    if (found) return found;
  }
  return null;
}

export function actionAvailability(state, actionOrId) {
  const action = typeof actionOrId === 'string' ? getActionById(actionOrId) : actionOrId;
  if (!action) return { available: false, reason: 'Action inconnue.' };
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Le sujet n’est pas encore éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.campaignReady) return { available: false, reason: 'Le protocole attend votre décision finale.' };
  if (!canAfford(state, action.costs)) return { available: false, reason: costReason(state, action.costs) };
  if (action.requiresUpgrade && !state.upgrades?.[action.requiresUpgrade]) {
    const upgrade = UPGRADES.find((item) => item.id === action.requiresUpgrade);
    return { available: false, reason: `Requiert : ${upgrade?.title || action.requiresUpgrade}.` };
  }
  for (const [key, value] of Object.entries(action.min || {})) {
    if (getStatValue(state, key) < Number(value)) return { available: false, reason: `${humanizeStat(key)} doit atteindre ${value}.` };
  }
  const readyAt = Number(state.cooldowns?.[action.id] || 0);
  if (readyAt > absoluteHour(state)) {
    return { available: false, reason: `Disponible dans ${formatDuration(readyAt - absoluteHour(state))}.` };
  }
  return { available: true, reason: '' };
}

function actionMultiplier(state, action) {
  let multiplier = 1;
  const tutorLevel = state.upgrades?.neuralTutor || 0;
  if (tutorLevel && ['light', 'symbols', 'gesture', 'emotion'].includes(action.id)) multiplier += tutorLevel * 0.13;
  const filterLevel = state.upgrades?.filterPump || 0;
  if (filterLevel && ['clean', 'stabilize'].includes(action.id)) multiplier += filterLevel * 0.12;
  return multiplier;
}

export function performAction(state, actionId) {
  const action = getActionById(actionId);
  const availability = actionAvailability(state, action);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, action.costs);
  const effects = applyEffects(state, action.effects, actionMultiplier(state, action));
  if (action.cooldown) state.cooldowns[action.id] = absoluteHour(state) + Number(action.cooldown);
  state.stats.actions += 1;
  if ((action.tags || []).includes('relation') || (action.effects?.ethics || 0) > 0) state.stats.compassionateActions += 1;
  if ((action.tags || []).includes('contrôle') || (action.effects?.ethics || 0) < 0) state.stats.coerciveActions += 1;
  addLog(state, `${action.title} — ${summarizeEffects(effects) || 'aucun changement notable'}.`, 'action');
  const timeResult = advanceTime(state, Number(action.time || 0));
  checkMilestones(state);
  return { ok: true, action, effects, ...timeResult };
}

function decayCreature(state, hours) {
  if (!state.creature || hours <= 0) return;
  const creature = state.creature;
  const coldReduction = 1 - (state.upgrades?.coldUnit || 0) * 0.12;
  const filterReduction = 1 - (state.upgrades?.filterPump || 0) * 0.14;
  const lowNutrition = Math.max(0, 35 - creature.needs.nutrition) / 35;
  const lowHydration = Math.max(0, 35 - creature.needs.hydration) / 35;

  creature.needs.nutrition = clamp(creature.needs.nutrition - creature.metabolism.nutritionDrain * hours);
  creature.needs.hydration = clamp(creature.needs.hydration - creature.metabolism.hydrationDrain * hours);
  creature.needs.fatigue = clamp(creature.needs.fatigue + hours * 2.1);
  creature.needs.infection = clamp(creature.needs.infection + hours * (0.17 + lowNutrition * 0.52 + lowHydration * 0.68) * filterReduction);
  creature.needs.tissue = clamp(creature.needs.tissue - hours * (0.12 + lowNutrition * 0.75 + lowHydration * 0.85 + creature.needs.infection / 450) * coldReduction);

  const ambientStress = (creature.needs.nutrition < 20 ? 0.9 : 0)
    + (creature.needs.hydration < 20 ? 1.1 : 0)
    + (creature.needs.tissue < 35 ? 0.65 : 0)
    + (creature.needs.fatigue > 80 ? 0.4 : 0);
  const audioCalm = state.upgrades?.audioRig ? 0.08 : 0;
  creature.needs.stress = clamp(creature.needs.stress + hours * (ambientStress - audioCalm));
  state.power = clamp(state.power - hours * (0.34 + (state.upgrades?.coldUnit || 0) * 0.07));
}

export function advanceTime(state, hours = 0) {
  let remaining = Math.max(0, Number(hours || 0));
  const daysProcessed = [];
  while (remaining > 0 && state.phase === 'raising') {
    const untilMidnight = Math.max(0.001, 24 - state.hour);
    const chunk = Math.min(remaining, untilMidnight);
    decayCreature(state, chunk);
    state.hour = round(state.hour + chunk, 2);
    remaining = round(remaining - chunk, 3);

    if (state.hour >= 23.999) {
      state.hour = 0;
      state.day += 1;
      processNewDay(state);
      daysProcessed.push(state.day);
    }
    const failure = evaluateFailure(state);
    if (failure) break;
  }
  state.updatedAt = new Date().toISOString();
  return { daysProcessed, ending: state.ending };
}

export function processNewDay(state) {
  if (!state.creature || state.phase !== 'raising') return state;
  const generatorLevel = state.upgrades?.generator || 0;
  const maskingLevel = state.upgrades?.cameraBlind || 0;
  const isolationLevel = state.upgrades?.soundproofing || 0;

  state.power = clamp(state.power + 9 + generatorLevel * 12);
  state.suspicion = clamp(state.suspicion - 1.5 - maskingLevel * 2.2 - isolationLevel * 0.6);
  state.creature.needs.fatigue = clamp(state.creature.needs.fatigue - 13);
  state.creature.needs.stress = clamp(state.creature.needs.stress - (state.upgrades?.audioRig ? 3 : 1));
  state.missions = generateDailyMissions(state);
  state.dailySummary = buildDailySummary(state, `Début du jour ${state.day}`);

  const stable = state.creature.needs.tissue >= 45 && state.creature.needs.infection <= 45 && state.creature.needs.stress <= 70;
  if (stable) state.stats.daysStable += 1;

  if (state.day >= CAMPAIGN_DAYS) {
    state.campaignReady = true;
    state.pendingEvent = null;
    addLog(state, 'Le quatorzième jour est atteint. Le protocole exige une conclusion.', 'major');
  } else {
    const event = chooseDailyEvent(state);
    if (event) state.pendingEvent = event;
    addLog(state, `Jour ${state.day}. De nouvelles possibilités apparaissent à l’extérieur.`, 'day');
  }
  checkMilestones(state);
  return state;
}

export function generateDailyMissions(state) {
  const pool = [...MISSION_TEMPLATES];
  const missions = [];
  const count = Math.min(3, pool.length);
  for (let index = 0; index < count; index += 1) {
    const pick = Math.floor(stateRandom(state, `mission:${state.day}:${index}`) * pool.length);
    const template = pool.splice(pick, 1)[0];
    const dayPressure = Math.max(0, state.day - 1) * 0.9;
    const riskShift = Math.round((stateRandom(state, `mission-risk:${index}`) - 0.5) * 8 + dayPressure);
    missions.push({
      ...clone(template),
      uid: `${state.day}-${template.id}-${index}`,
      risk: clamp(template.risk + riskShift, 8, 78),
      completed: false,
      result: null
    });
  }
  return missions;
}

export function missionAvailability(state, missionOrId, approachOrId = 'careful') {
  const mission = typeof missionOrId === 'string'
    ? state.missions.find((item) => item.uid === missionOrId || item.id === missionOrId)
    : missionOrId;
  const approach = typeof approachOrId === 'string'
    ? APPROACHES.find((item) => item.id === approachOrId)
    : approachOrId;
  if (!mission) return { available: false, reason: 'Mission introuvable.' };
  if (!approach) return { available: false, reason: 'Approche inconnue.' };
  if (state.phase !== 'raising') return { available: false, reason: 'Aucune sortie n’est possible maintenant.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.campaignReady) return { available: false, reason: 'Le protocole attend sa conclusion.' };
  if (mission.completed) return { available: false, reason: 'Cette sortie a déjà été effectuée.' };
  if (!approach.operatorOnly && !state.creature) return { available: false, reason: 'Le sujet n’est pas disponible.' };
  if (!approach.operatorOnly && state.creature.needs.tissue < 18) return { available: false, reason: 'Intégrité tissulaire trop faible.' };
  if (!approach.operatorOnly && state.creature.needs.fatigue > 90) return { available: false, reason: 'Le sujet est trop épuisé.' };
  return { available: true, reason: '' };
}

function missionSkillScore(state, mission, approach) {
  if (approach.operatorOnly) return 38 + state.research * 0.08;
  const creature = state.creature;
  const skills = mission.skills || [];
  const values = skills.map((key) => getStatValue(state, key));
  const average = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 30;
  const biasBonus = (approach.skillBias || []).reduce((sum, key) => {
    if (!skills.includes(key)) return sum;
    return sum + getStatValue(state, key) * 0.08;
  }, 0);
  const condition = creature.needs.tissue * 0.08 + creature.needs.nutrition * 0.035 + creature.needs.hydration * 0.035;
  const emotional = creature.personality.trust * 0.04 + creature.attributes.obedience * 0.03 - creature.needs.stress * 0.055;
  return average + biasBonus + condition + emotional;
}

function rollReward(state, range, salt) {
  if (!Array.isArray(range)) return Number(range || 0);
  const [min, max] = range;
  return Math.round(Number(min) + stateRandom(state, salt) * (Number(max) - Number(min)));
}

export function resolveMission(state, missionId, approachId = 'careful') {
  const mission = state.missions.find((item) => item.uid === missionId || item.id === missionId);
  const approach = APPROACHES.find((item) => item.id === approachId);
  const availability = missionAvailability(state, mission, approach);
  if (!availability.available) return { ok: false, reason: availability.reason };

  const skill = missionSkillScore(state, mission, approach);
  const risk = Number(mission.risk || 0) + Number(approach.riskMod || 0);
  const randomSwing = (stateRandom(state, `mission-roll:${mission.uid}:${approach.id}`) - 0.5) * 38;
  const score = skill - risk * 0.58 + randomSwing + 27;
  let tier = 'failure';
  if (score >= 78) tier = 'exceptional';
  else if (score >= 57) tier = 'success';
  else if (score >= 39) tier = 'partial';

  const tierMultiplier = { exceptional: 1.28, success: 1, partial: 0.55, failure: 0.12 }[tier];
  const rewardMultiplier = tierMultiplier * Number(approach.rewardMod || 1);
  const rewards = {};
  for (const [key, range] of Object.entries(mission.rewards || {})) {
    const rolled = rollReward(state, range, `reward:${mission.uid}:${key}`);
    const amount = Math.max(0, Math.round(rolled * rewardMultiplier));
    if (amount) rewards[key] = amount;
  }
  applyEffects(state, rewards);

  const isolation = 1 - (state.upgrades?.soundproofing || 0) * 0.15;
  const masking = 1 - (state.upgrades?.cameraBlind || 0) * 0.16;
  const tierSuspicion = tier === 'failure' ? 1.55 : tier === 'partial' ? 1.15 : tier === 'exceptional' ? 0.72 : 1;
  const suspicionGain = Number(mission.suspicion || 0) * Number(approach.suspicionMod || 1) * tierSuspicion * isolation * masking;
  applyEffects(state, { suspicion: suspicionGain });

  if (!approach.operatorOnly) {
    const harm = tier === 'failure' ? { tissue: -12, infection: 5 } : tier === 'partial' ? { tissue: -4, infection: 2 } : tier === 'exceptional' ? { trust: 4, stress: -2 } : { trust: 2 };
    applyEffects(state, { stress: approach.stress || 0, fatigue: Number(mission.time || 0) * 4, aggression: approach.aggression || 0, ...harm });
  }

  mission.completed = true;
  mission.result = { tier, score: round(score, 1), rewards: clone(rewards), approachId };
  state.completedMissionIds.push(mission.uid);
  state.missionHistory.unshift({
    day: state.day,
    hour: state.hour,
    missionId: mission.id,
    uid: mission.uid,
    title: mission.title,
    approachId,
    tier,
    rewards: clone(rewards),
    score: round(score, 1)
  });
  if (tier === 'failure') state.stats.failedMissions += 1;
  else state.stats.successfulMissions += 1;
  addLog(state, `${mission.title} : ${humanizeStat(tier)}. ${summarizeRewards(rewards) || 'Récupération minimale'}.`, tier === 'failure' ? 'danger' : 'mission');
  const timeResult = advanceTime(state, Number(mission.time || 0));
  checkMilestones(state);
  return { ok: true, mission, approach, tier, score: round(score, 1), rewards, suspicionGain: round(suspicionGain, 1), ...timeResult };
}

export function upgradeAvailability(state, upgradeOrId) {
  const upgrade = typeof upgradeOrId === 'string' ? UPGRADES.find((item) => item.id === upgradeOrId) : upgradeOrId;
  if (!upgrade) return { available: false, reason: 'Amélioration inconnue.' };
  const level = Number(state.upgrades?.[upgrade.id] || 0);
  if (level >= upgrade.levelMax) return { available: false, reason: 'Niveau maximal atteint.', level, cost: null };
  const cost = upgrade.costs[level];
  if (!canAfford(state, cost)) return { available: false, reason: costReason(state, cost), level, cost };
  return { available: true, reason: '', level, cost };
}

export function buyUpgrade(state, upgradeId) {
  const upgrade = UPGRADES.find((item) => item.id === upgradeId);
  const availability = upgradeAvailability(state, upgrade);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, availability.cost);
  state.upgrades[upgrade.id] = availability.level + 1;
  addLog(state, `${upgrade.title} installé — niveau ${state.upgrades[upgrade.id]}.`, 'upgrade');
  return { ok: true, upgrade, level: state.upgrades[upgrade.id], cost: availability.cost };
}

export function eventIsEligible(state, event) {
  if (!event || state.eventsSeen.includes(event.id)) return false;
  if (state.day < Number(event.minDay || 1)) return false;
  if (event.minSuspicion != null && state.suspicion < Number(event.minSuspicion)) return false;
  if (event.minInfection != null && getStatValue(state, 'infection') < Number(event.minInfection)) return false;
  if (event.requiresInventory) {
    for (const [key, amount] of Object.entries(event.requiresInventory)) {
      if (getStatValue(state, key) < Number(amount)) return false;
    }
  }
  if (event.requires) {
    for (const [key, amount] of Object.entries(event.requires)) {
      if (getStatValue(state, key) < Number(amount)) return false;
    }
  }
  if (event.requiresAny) {
    const any = event.requiresAny.some((condition) => {
      const [key, amount] = Object.entries(condition).find(([entry]) => entry !== 'comparison') || [];
      const value = getStatValue(state, key);
      return condition.comparison === 'below' ? value < Number(amount) : value >= Number(amount);
    });
    if (!any) return false;
  }
  return true;
}

export function chooseDailyEvent(state) {
  if (state.phase !== 'raising' || state.pendingEvent || state.day >= CAMPAIGN_DAYS) return null;
  const eligible = RANDOM_EVENTS.filter((event) => eventIsEligible(state, event));
  if (!eligible.length) return null;
  const baseChance = state.day <= 2 ? 0.5 : 0.72;
  if (stateRandom(state, `event-chance:${state.day}`) > baseChance) return null;
  const index = Math.floor(stateRandom(state, `event-pick:${state.day}`) * eligible.length);
  return clone(eligible[index]);
}

export function eventChoiceAvailability(state, eventOrId, choiceOrId) {
  const event = typeof eventOrId === 'string'
    ? (state.pendingEvent?.id === eventOrId ? state.pendingEvent : RANDOM_EVENTS.find((item) => item.id === eventOrId))
    : eventOrId;
  const choice = typeof choiceOrId === 'string' ? event?.choices?.find((item) => item.id === choiceOrId) : choiceOrId;
  if (!event || !choice) return { available: false, reason: 'Choix introuvable.' };
  if (state.pendingEvent?.id !== event.id) return { available: false, reason: 'Cet événement n’est plus actif.' };
  if (!canAfford(state, choice.costs)) return { available: false, reason: costReason(state, choice.costs) };
  return { available: true, reason: '' };
}

export function resolveEventChoice(state, choiceId) {
  const event = state.pendingEvent;
  const choice = event?.choices?.find((item) => item.id === choiceId);
  const availability = eventChoiceAvailability(state, event, choice);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, choice.costs);
  const effects = applyEffects(state, choice.effects);
  state.eventsSeen.push(event.id);
  state.eventHistory.unshift({ day: state.day, hour: state.hour, eventId: event.id, title: event.title, choiceId, choiceLabel: choice.label, effects: clone(effects) });
  state.pendingEvent = null;
  addLog(state, `${event.title} — ${choice.label}.`, 'event');
  checkMilestones(state);
  evaluateFailure(state);
  return { ok: true, event, choice, effects };
}

export function checkMilestones(state) {
  if (!state.creature) return [];
  state.milestones ||= [];
  const candidates = [
    { id: 'walk', condition: state.creature.attributes.mobility >= 35, text: 'Marche autonome observée.', reward: 5 },
    { id: 'word', condition: state.creature.attributes.cognition >= 38 && state.creature.personality.trust >= 30, text: 'Communication intentionnelle observée.', reward: 7 },
    { id: 'empathy', condition: state.creature.attributes.empathy >= 42, text: 'Réponse empathique stable observée.', reward: 8 },
    { id: 'stable', condition: state.creature.needs.tissue >= 70 && state.creature.needs.infection <= 20, text: 'Homéostasie avancée atteinte.', reward: 9 },
    { id: 'bond', condition: state.creature.personality.trust >= 65 && state.creature.personality.attachment >= 45, text: 'Lien d’attachement réciproque établi.', reward: 8 }
  ];
  const unlocked = [];
  for (const milestone of candidates) {
    if (!milestone.condition || state.milestones.includes(milestone.id)) continue;
    state.milestones.push(milestone.id);
    state.research += milestone.reward;
    addLog(state, `${milestone.text} +${milestone.reward} recherche.`, 'milestone');
    unlocked.push(milestone);
  }
  return unlocked;
}

export function evaluateFailure(state) {
  if (state.phase !== 'raising' || !state.creature || state.ending) return state.ending;
  let endingId = null;
  if (state.creature.needs.tissue <= 0 || state.creature.needs.infection >= 100) endingId = 'collapse';
  else if (state.suspicion >= 100) endingId = 'raid';
  else if (
    state.day >= 4
    && state.creature.personality.aggression >= 82
    && state.creature.needs.stress >= 82
    && state.creature.personality.trust <= 18
  ) endingId = 'escape';

  if (endingId) {
    state.ending = { id: endingId, ...clone(ENDINGS[endingId]), day: state.day, hour: state.hour };
    state.phase = 'ending';
    state.pendingEvent = null;
    addLog(state, state.ending.title, 'danger');
  }
  return state.ending;
}

export function campaignOptions(state) {
  if (!state.creature || state.day < CAMPAIGN_DAYS) return [];
  const c = state.creature;
  const personScore = c.attributes.cognition * 0.27 + c.attributes.empathy * 0.25 + c.personality.trust * 0.22 + c.attributes.mobility * 0.12 + state.ethics * 0.14;
  const companionScore = c.personality.trust * 0.35 + c.personality.attachment * 0.28 + (100 - c.needs.stress) * 0.16 + c.needs.tissue * 0.12 + state.ethics * 0.09;
  const releaseScore = c.attributes.mobility * 0.25 + c.attributes.cognition * 0.22 + c.attributes.perception * 0.17 + c.attributes.empathy * 0.12 + c.personality.trust * 0.12 + (100 - state.suspicion) * 0.12;
  const weaponScore = c.attributes.strength * 0.27 + c.attributes.obedience * 0.31 + c.personality.fear * 0.14 + (100 - c.attributes.empathy) * 0.12 + Math.max(0, -state.ethics) * 0.16;
  const researchScore = state.research * 0.34 + c.surgeryQuality * 0.2 + c.compatibility * 0.16 + state.stats.actions * 0.15 + Math.max(0, -state.ethics) * 0.15;

  const definitions = [
    { id: 'person', score: personScore, threshold: 48, reason: 'Cognition, empathie, confiance et choix bienveillants.' },
    { id: 'companion', score: companionScore, threshold: 45, reason: 'Lien affectif, stabilité et volonté de rester.' },
    { id: 'release', score: releaseScore, threshold: 46, reason: 'Autonomie physique et mentale suffisante pour le dehors.' },
    { id: 'weapon', score: weaponScore, threshold: 43, reason: 'Force et obéissance obtenues par le conditionnement.' },
    { id: 'research', score: researchScore, threshold: 38, reason: 'Données, reproductibilité et valeur scientifique clandestine.' }
  ];
  return definitions.map((item) => ({
    ...clone(ENDINGS[item.id]),
    id: item.id,
    score: round(item.score, 1),
    available: item.score >= item.threshold,
    reason: item.score >= item.threshold ? item.reason : `${item.reason} Score requis ${item.threshold}, actuel ${round(item.score)}.`
  }));
}

export function chooseCampaignEnding(state, endingId) {
  const option = campaignOptions(state).find((item) => item.id === endingId);
  if (!option) return { ok: false, reason: 'Conclusion indisponible.' };
  if (!option.available) return { ok: false, reason: option.reason };
  state.ending = { id: option.id, title: option.title, icon: option.icon, tone: option.tone, text: option.text, day: state.day, hour: state.hour, score: option.score };
  state.phase = 'ending';
  state.campaignReady = false;
  state.pendingEvent = null;
  addLog(state, option.title, 'major');
  return { ok: true, ending: state.ending };
}

export function behaviorProfile(stateOrCreature) {
  const creature = stateOrCreature?.creature || stateOrCreature;
  if (!creature) return { id: 'none', title: 'Aucun sujet', icon: '∅', description: 'Le protocole n’a pas encore produit de sujet.' };
  const { aggression, trust, fear, attachment } = creature.personality;
  const { cognition, empathy, obedience } = creature.attributes;
  const stress = creature.needs.stress;
  if (stress >= 78 && aggression >= 62) return { id: 'volatile', title: 'Volatile', icon: '!', description: 'La peur et la douleur sont proches de déclencher une réaction violente.' };
  if (trust >= 62 && empathy >= 42) return { id: 'social', title: 'Social émergent', icon: '◡', description: 'Il recherche le contact, comprend les émotions et initie des échanges.' };
  if (cognition >= 48 && trust < 35) return { id: 'watchful', title: 'Lucide et méfiant', icon: '◉', description: 'Il comprend davantage qu’il ne vous fait confiance. Il observe les issues.' };
  if (obedience >= 60 && fear >= 50) return { id: 'conditioned', title: 'Conditionné', icon: '⌁', description: 'Les ordres sont suivis rapidement, surtout pour éviter une conséquence.' };
  if (attachment >= 52 && trust >= 45) return { id: 'attached', title: 'Attaché', icon: '∞', description: 'Votre présence constitue son principal repère de sécurité.' };
  if (fear >= 62) return { id: 'fearful', title: 'Craintif', icon: '◇', description: 'Il évite les stimuli nouveaux et surveille constamment vos gestes.' };
  if (aggression >= 58) return { id: 'defensive', title: 'Défensif', icon: '▰', description: 'La force est devenue sa première réponse à l’incertitude.' };
  if (cognition >= 35) return { id: 'learning', title: 'Apprenant', icon: '⌘', description: 'Il teste, mémorise et commence à prévoir les conséquences.' };
  return { id: 'awakening', title: 'Éveil incomplet', icon: '◌', description: 'Ses réactions sont encore fragmentaires, dominées par les besoins immédiats.' };
}

export function tissueAssessment(stateOrCreature) {
  const creature = stateOrCreature?.creature || stateOrCreature;
  if (!creature) return { level: 'none', title: 'Aucune donnée', description: 'Sujet absent.', urgency: 0 };
  const tissue = creature.needs.tissue;
  const infection = creature.needs.infection;
  if (tissue < 20 || infection > 82) return { level: 'critical', title: 'Pronostic critique', description: 'Dégradation rapide. Une intervention immédiate est indispensable.', urgency: 4 };
  if (tissue < 38 || infection > 62) return { level: 'danger', title: 'Instabilité majeure', description: 'Plusieurs jonctions perdent leur cohésion et les complications progressent.', urgency: 3 };
  if (tissue < 55 || infection > 40) return { level: 'watch', title: 'Surveillance renforcée', description: 'L’état reste récupérable, mais les réserves sont limitées.', urgency: 2 };
  if (tissue < 75 || infection > 22) return { level: 'stable', title: 'Stabilité fragile', description: 'Les tissus répondent au protocole avec une marge de sécurité modérée.', urgency: 1 };
  return { level: 'good', title: 'Homéostasie favorable', description: 'Les jonctions sont propres et la perfusion synthétique reste régulière.', urgency: 0 };
}

export function projectedSurvival(stateOrCreature) {
  const creature = stateOrCreature?.creature || stateOrCreature;
  if (!creature) return { score: 0, label: 'Indéterminé', hours: 0 };
  const n = creature.needs;
  const score = clamp(n.tissue * 0.42 + (100 - n.infection) * 0.26 + n.nutrition * 0.1 + n.hydration * 0.12 + (100 - n.stress) * 0.1);
  const label = score >= 78 ? 'Favorable' : score >= 58 ? 'Stable sous soins' : score >= 38 ? 'Précaire' : score >= 20 ? 'Critique' : 'Effondrement proche';
  const hours = Math.round(Math.max(2, score * 1.6 + n.tissue * 0.7 - n.infection * 0.45));
  return { score: round(score, 1), label, hours };
}

export function getDominantTraits(stateOrCreature, limit = 4) {
  const creature = stateOrCreature?.creature || stateOrCreature;
  if (!creature) return [];
  const entries = [
    ...Object.entries(creature.attributes).map(([key, value]) => ({ key, value, group: 'aptitude' })),
    ...Object.entries(creature.personality).map(([key, value]) => ({ key, value, group: 'personnalité' }))
  ];
  return entries.sort((a, b) => b.value - a.value).slice(0, limit).map((entry) => ({ ...entry, label: humanizeStat(entry.key) }));
}

export function buildDailySummary(state, title = '') {
  if (!state.creature) return null;
  return {
    day: state.day,
    hour: state.hour,
    title,
    behavior: behaviorProfile(state),
    tissue: tissueAssessment(state),
    survival: projectedSurvival(state),
    dominantTraits: getDominantTraits(state),
    suspicion: round(state.suspicion, 1),
    resources: Object.fromEntries(Object.keys(INVENTORY_DEFS).map((key) => [key, state.inventory[key] || 0]))
  };
}

export function sleepUntilMorning(state) {
  if (state.phase !== 'raising') return { ok: false, reason: 'Le temps ne peut pas être avancé maintenant.' };
  if (state.pendingEvent) return { ok: false, reason: 'Résolvez d’abord la situation en cours.' };
  if (state.campaignReady) return { ok: false, reason: 'Le protocole attend votre conclusion.' };
  const hours = state.hour < 6 ? 6 - state.hour : 24 - state.hour + 6;
  const result = advanceTime(state, hours);
  return { ok: true, hours, ...result };
}

export function refreshMarket(state) {
  const cost = 45;
  if (state.phase !== 'assembly') return { ok: false, reason: 'Le catalogue est fermé.' };
  if (state.credits < cost) return { ok: false, reason: `${cost - state.credits} crédits manquants.` };
  state.credits -= cost;
  state.market = generatePartMarket(`${state.seed}:refresh:${state.rngCounter}:${Date.now()}`);
  state.rngCounter += 1;
  state.selectedParts = Object.fromEntries(SLOT_DEFS.map((slot) => [slot.id, null]));
  addLog(state, 'Nouveau catalogue biologique reçu. Sélection réinitialisée.', 'system');
  return { ok: true, cost };
}

export function absoluteHour(state) {
  return Number(state.day || 0) * 24 + Number(state.hour || 0);
}

export function formatGameTime(stateOrHour) {
  const hour = typeof stateOrHour === 'number' ? stateOrHour : Number(stateOrHour?.hour || 0);
  const whole = Math.floor(hour) % 24;
  const minutes = Math.round((hour - Math.floor(hour)) * 60) % 60;
  return `${String(whole).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function formatDuration(hours) {
  const value = Math.max(0, Number(hours || 0));
  const whole = Math.floor(value);
  const minutes = Math.round((value - whole) * 60);
  if (!whole) return `${minutes} min`;
  if (!minutes) return `${whole} h`;
  return `${whole} h ${minutes} min`;
}

export function humanizeStat(key) {
  const labels = {
    credits: 'Crédits', research: 'Recherche', suspicion: 'Suspicion', power: 'Énergie', ethics: 'Éthique',
    nutrients: 'Mélanges nutritifs', hydrationPacks: 'Hydratation', antiseptic: 'Antiseptiques', stabilizer: 'Stabilisants', sedative: 'Sédatifs', scrap: 'Pièces', wiring: 'Câblage', memoryMedia: 'Archives',
    nutrition: 'Nutrition', hydration: 'Hydratation', tissue: 'Intégrité', infection: 'Complications', stress: 'Stress', fatigue: 'Fatigue',
    strength: 'Force', mobility: 'Mobilité', cognition: 'Cognition', perception: 'Perception', obedience: 'Obéissance', empathy: 'Empathie',
    aggression: 'Agressivité', curiosity: 'Curiosité', attachment: 'Attachement', fear: 'Peur', trust: 'Confiance',
    exceptional: 'réussite exceptionnelle', success: 'réussite', partial: 'résultat partiel', failure: 'échec'
  };
  return labels[key] || String(key).replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase());
}

export function summarizeEffects(effects = {}) {
  return Object.entries(effects)
    .filter(([, value]) => Math.abs(Number(value || 0)) >= 0.05)
    .map(([key, value]) => `${value > 0 ? '+' : ''}${round(value, 1)} ${humanizeStat(key)}`)
    .join(' · ');
}

export function summarizeRewards(rewards = {}) {
  return Object.entries(rewards)
    .filter(([, value]) => Number(value) > 0)
    .map(([key, value]) => `+${round(value, 1)} ${humanizeStat(key)}`)
    .join(' · ');
}

export function addLog(state, text, type = 'info') {
  state.log ||= [];
  state.log.unshift({
    id: `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e5).toString(36)}`,
    day: state.day,
    hour: state.hour,
    type,
    text: String(text),
    at: new Date().toISOString()
  });
  if (state.log.length > 160) state.log.length = 160;
  state.updatedAt = new Date().toISOString();
  return state.log[0];
}

export function serializeState(state) {
  return JSON.stringify({ ...state, version: GAME_VERSION, updatedAt: new Date().toISOString() }, null, 2);
}

export function deserializeState(serialized) {
  const parsed = typeof serialized === 'string' ? JSON.parse(serialized) : clone(serialized);
  return sanitizeState(parsed);
}

export function sanitizeState(input) {
  if (!input || typeof input !== 'object') throw new TypeError('Sauvegarde invalide.');
  const base = createGameState({
    seed: input.seed || Date.now(),
    operatorName: input.profile?.operatorName,
    labName: input.profile?.labName,
    settings: input.settings
  });
  const state = {
    ...base,
    ...clone(input),
    profile: { ...base.profile, ...(input.profile || {}) },
    settings: { ...base.settings, ...(input.settings || {}) },
    ui: { ...base.ui, ...(input.ui || {}) },
    stats: { ...base.stats, ...(input.stats || {}) },
    inventory: { ...base.inventory, ...(input.inventory || {}) },
    upgrades: { ...base.upgrades, ...(input.upgrades || {}) },
    selectedParts: { ...base.selectedParts, ...(input.selectedParts || {}) },
    surgery: { ...base.surgery, ...(input.surgery || {}) },
    cooldowns: { ...(input.cooldowns || {}) }
  };
  for (const key of Object.keys(state.upgrades)) if (!UPGRADE_IDS.has(key)) delete state.upgrades[key];
  state.day = Math.max(0, Number(state.day || 0));
  state.hour = clamp(Number(state.hour || 0), 0, 24);
  state.credits = Math.max(0, Number(state.credits || 0));
  state.research = Math.max(0, Number(state.research || 0));
  state.suspicion = clamp(state.suspicion);
  state.power = clamp(state.power);
  state.version = GAME_VERSION;
  state.updatedAt = new Date().toISOString();
  if (!state.market || typeof state.market !== 'object') state.market = generatePartMarket(state.seed);
  if (state.creature) {
    state.creature.needs = { nutrition: 50, hydration: 50, tissue: 50, infection: 20, stress: 40, fatigue: 20, ...(state.creature.needs || {}) };
    state.creature.attributes = { strength: 20, mobility: 20, cognition: 20, perception: 20, obedience: 20, empathy: 10, ...(state.creature.attributes || {}) };
    state.creature.personality = { aggression: 20, curiosity: 30, attachment: 15, fear: 40, trust: 20, ...(state.creature.personality || {}) };
    state.creature.metabolism = { nutritionDrain: 2.15, hydrationDrain: 2.45, ...(state.creature.metabolism || {}) };
  }
  return state;
}

export function saveState(state, storage = globalThis.localStorage) {
  if (!storage?.setItem) return false;
  storage.setItem(SAVE_KEY, serializeState(state));
  return true;
}

export function loadState(storage = globalThis.localStorage) {
  if (!storage?.getItem) return null;
  const raw = storage.getItem(SAVE_KEY);
  if (!raw) return null;
  try {
    return deserializeState(raw);
  } catch {
    return null;
  }
}

export function hasSave(storage = globalThis.localStorage) {
  return Boolean(storage?.getItem?.(SAVE_KEY));
}

export function deleteSave(storage = globalThis.localStorage) {
  storage?.removeItem?.(SAVE_KEY);
}

export function saveSettings(settings, storage = globalThis.localStorage) {
  if (!storage?.setItem) return false;
  storage.setItem(SETTINGS_KEY, JSON.stringify({ ...defaultSettings(), ...(settings || {}) }));
  return true;
}

export function loadSettings(storage = globalThis.localStorage) {
  if (!storage?.getItem) return defaultSettings();
  try {
    return { ...defaultSettings(), ...JSON.parse(storage.getItem(SETTINGS_KEY) || '{}') };
  } catch {
    return defaultSettings();
  }
}

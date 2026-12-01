import {
  ACTIONS,
  APPROACHES,
  CAMPAIGN_DAYS,
  DIFFICULTIES,
  ENDINGS,
  GAME_VERSION,
  INVENTORY_DEFS,
  MISSION_TEMPLATES,
  PART_BLUEPRINTS,
  RANDOM_EVENTS,
  SLOT_DEFS,
  UPGRADES
} from './data.js';
import { MORGUE_RULES, ROOMS, GUARDS, DISGUISES, SURFACE_OUTFITS } from './morgue.js';
import { FARM_RULES, SOURCES } from './farm.js';
import { CAISSON_RULES, FACTIONS, TAPES } from './caisson.js';
import { GEN_RULES, ROLES, ROOMS_GEN, SEASON_OBJECTIVES } from './generations.js';
import { DONOR_TABLES, PROVENANCES, TOUCH_MODES, TOUCH_SLOT_REACTIONS, CRISIS_RULES, CRISIS_PROMPTS, GRAFT_RULES, KNOWLEDGE_NODES, ARCHIVES } from './meta.js';
import { EXCURSIONS } from './excursions.js';
import { createRun, sanitizeRun, moveRun, waitRun, searchRun, haggleOpen, haggleAct, gestureOpen, gestureReady, gestureInput, safeInput, applyPlay, immediateScene, stealthRating } from './excursion-play.js';
import { TWIN_ACTIONS, TWIN_KEYS, TWIN_RULES } from './twins.js';
import { NPC_TOPICS, DIALOGUE_RULES, DIALOGUE_TOPICS, createDialogueState, dialogueStage, sanitizeDialogue } from './dialogue.js';
import { DONOR_FRAGMENTS, IDENTITY_RULES, IDENTITY_STANCES, createIdentityState, sanitizeIdentity } from './identity.js';

// Équilibrage 1.9.0 (npm run sim) : 1,5 → 3 par jour ; voir AUDIT.md.
export const SUSPICION_DAILY_DECAY = 3;
export const SAVE_KEY = 'lazarus-assembly-save-v1';
export const SAVE_BACKUP_KEY = 'lazarus-assembly-save-backup-v1';
export const SETTINGS_KEY = 'lazarus-assembly-settings-v1';

const STATE_KEYS = new Set(['credits', 'research', 'suspicion', 'power', 'ethics']);
const NEED_KEYS = new Set(['nutrition', 'hydration', 'tissue', 'infection', 'stress', 'fatigue']);
const ATTRIBUTE_KEYS = new Set(['strength', 'mobility', 'cognition', 'perception', 'obedience', 'empathy']);
const PERSONALITY_KEYS = new Set(['aggression', 'curiosity', 'attachment', 'fear', 'trust']);
const INVENTORY_KEYS = new Set(Object.keys(INVENTORY_DEFS));
const UPGRADE_IDS = new Set(UPGRADES.map((upgrade) => upgrade.id));
const ACTION_IDS = new Set(Object.values(ACTIONS).flat().map((action) => action.id));
const DAILY_ACTION_EFFECT_MULTIPLIERS = [1, 0.75, 0.5, 0.35, 0.25];
const GAME_PHASES = new Set(['assembly', 'surgery', 'raising', 'ending']);
const TAB_IDS = new Set(['habitat', 'clinic', 'training', 'city', 'workshop', 'records']);
const RECORD_SECTIONS = new Set(['overview', 'anatomy', 'identity', 'journal', 'saves', 'conclusion']);
const MISSION_TIERS = new Set(['exceptional', 'success', 'partial', 'failure']);
const LOG_TYPES = new Set(['info', 'system', 'major', 'action', 'event', 'milestone', 'danger', 'day', 'mission', 'upgrade']);
const MILESTONE_IDS = new Set(['walk', 'word', 'empathy', 'stable', 'bond']);
const APPROACH_IDS = new Set(APPROACHES.map((approach) => approach.id));
const EVENT_IDS = new Set(RANDOM_EVENTS.map((event) => event.id));
const DIFFICULTY_IDS = new Set(DIFFICULTIES.map((difficulty) => difficulty.id));
const SIMULATION_SUBSTEP_HOURS = 0.25;
const MAX_SERIALIZED_SAVE_LENGTH = 2_000_000;
const MAX_LOG_ENTRIES = 160;
const MAX_HISTORY_ENTRIES = 64;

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

function fitMarketToBudget(market, budget) {
  const numericBudget = Number(budget);
  if (!Number.isFinite(numericBudget)) return market;

  const maximumCost = Math.max(0, Math.floor(numericBudget));
  const cheapestParts = SLOT_DEFS.map((slot) => (market[slot.id] || []).reduce((cheapest, part) => (
    !cheapest || part.price < cheapest.price ? part : cheapest
  ), null));
  if (cheapestParts.some((part) => !part)) return market;

  const minimumCost = cheapestParts.reduce((total, part) => total + part.price, 0);
  if (minimumCost <= maximumCost) return market;

  // Apply the same deterministic rebate ratio to the cheapest module of every slot.
  // Rounding down keeps shop prices readable and guarantees that a full body fits the budget.
  const rebateRatio = maximumCost / minimumCost;
  for (const part of cheapestParts) {
    part.price = Math.max(0, Math.floor((part.price * rebateRatio) / 5) * 5);
  }
  return market;
}

export function generatePartMarket(seed = Date.now(), budget = Infinity) {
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
      const pick = (list, salt) => list[Math.floor(seededRandom(local + salt) * list.length)];
      const provenanceRoll = seededRandom(local + 97);
      const provenance = provenanceRoll < 0.3 ? 'legal' : provenanceRoll < 0.78 ? 'grey' : 'criminal';
      const donor = { first: pick(DONOR_TABLES.first, 101), age: 18 + Math.floor(seededRandom(local + 103) * 62), job: pick(DONOR_TABLES.jobs, 107), cause: pick(DONOR_TABLES.causes, 109), trait: pick(DONOR_TABLES.traits, 113) };
      const price = Math.max(55, Math.round(((blueprint.price * priceVariation + quality * 0.35 + freshness * 0.18) * PROVENANCES[provenance].priceFactor) / 5) * 5);
      return {
        ...clone(blueprint),
        id: `${slot.id}-${rootSeed.toString(36)}-${index}`,
        slotId: slot.id,
        donorCode: donorCode(slot.id, index + slotIndex * 10, rootSeed),
        quality: round(quality),
        integrity: round(integrity),
        freshness: round(freshness),
        price,
        provenance,
        donor,
        batch: `NEX/${String(slotIndex + 1).padStart(2, '0')}-${String(index + 1).padStart(2, '0')}`
      };
    });
  });

  return fitMarketToBudget(market, budget);
}

function defaultSettings() {
  return {
    audio: true,
    ambient: true,
    volume: 0.75,
    reducedMotion: false,
    largeText: false,
    highContrast: false,
    tutorial: true,
    cinematics: true,
    explicit: false
  };
}

function normalizedSettings(input = {}) {
  const defaults = defaultSettings();
  const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  for (const key of ['audio', 'ambient', 'reducedMotion', 'largeText', 'highContrast', 'tutorial', 'cinematics', 'explicit']) {
    if (typeof source[key] === 'boolean') defaults[key] = source[key];
  }
  const volume = Number(source.volume);
  if (Number.isFinite(volume)) defaults.volume = round(clamp(volume, 0, 1), 2);
  return defaults;
}

export function difficultyProfile(stateOrId = 'standard') {
  const id = typeof stateOrId === 'string' ? stateOrId : stateOrId?.difficulty;
  return DIFFICULTIES.find((difficulty) => difficulty.id === id)
    || DIFFICULTIES.find((difficulty) => difficulty.id === 'standard')
    || DIFFICULTIES[0];
}

export function createGameState(options = {}) {
  const seed = String(options.seed || `${Date.now()}-${Math.floor(Math.random() * 1e6)}`);
  const now = new Date().toISOString();
  const settings = normalizedSettings(options.settings);
  const difficulty = difficultyProfile(options.difficulty);
  const startingInventory = {
    nutrients: 4,
    hydrationPacks: 4,
    antiseptic: 3,
    stabilizer: 2,
    sedative: 2,
    scrap: 7,
    wiring: 4,
    memoryMedia: 0,
    ...(difficulty.startingInventory || {})
  };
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
    difficulty: difficulty.id,
    phase: 'assembly',
    day: 0,
    hour: 20,
    credits: difficulty.startingCredits,
    marketRefreshCount: 0,
    research: 0,
    suspicion: 6,
    power: 94,
    ethics: 0,
    inventory: Number(options.act) === 2 ? Object.fromEntries(Object.entries(startingInventory).map(([k, v]) => [k, v + (TWIN_RULES.startingBonus[k] || 0)])) : startingInventory,
    upgrades,
    market: generatePartMarket(seed, difficulty.startingCredits),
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
    identity: createIdentityState(),
    dialogue: createDialogueState(),
    legacy: sanitizeLegacy(options.legacy),
    knowledge: sanitizeKnowledge(options.knowledge),
    touch: { day: -1, done: [] },
    grafts: {},
    excursions: { done: [], active: null },
    archivesFound: [],
    act: [2, 3, 4, 5, 6].includes(Number(options.act)) ? Number(options.act) : 1,
    community: null,
    caisson: Number(options.act) === 5 ? createCaissonState() : null,
    farm: Number(options.act) === 4 ? createFarmState() : null,
    flags: sanitizeFlags(options.flags),
    surface: Number(options.act) === 3 ? createSurfaceState() : null,
    twin: null,
    settings,
    ui: {
      activeTab: 'habitat',
      subjectOutfit: 'anonyme',
      selectedSlot: 'brain',
      selectedMission: null,
      tutorialIndex: 0,
      tutorialOpen: false,
      recordsSection: 'overview'
    },
    dailyActionUsage: {
      day: 0,
      counts: {}
    },
    stats: {
      actions: 0,
      effectiveActions: 0,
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
  for (const [k, v] of Object.entries(knowledgeEffect(state, 'startInventory') || {})) state.inventory[k] = (state.inventory[k] || 0) + v;
  if (knowledgeEffect(state, 'startSuspicion')) state.suspicion = clamp(state.suspicion + knowledgeEffect(state, 'startSuspicion'));
  if (state.legacy.research) state.research = round(state.research + state.legacy.research, 1);
  if (state.legacy.ethics) state.ethics = round(state.ethics + state.legacy.ethics, 1);
  if (Object.keys(state.legacy).length) addLog(state, 'Héritage du prologue appliqué : ' + summarizeEffects(state.legacy) + '.', 'system');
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
  const provenanceFx = getSelectedPartObjects(state).reduce((acc, part) => { const pv = PROVENANCES[part.provenance]; if (pv) { acc.ethics += pv.ethics; acc.suspicion += pv.suspicion; } return acc; }, { ethics: 0, suspicion: 0 });
  if (provenanceFx.ethics || provenanceFx.suspicion) applyEffects(state, { ethics: round(provenanceFx.ethics, 1), suspicion: round(provenanceFx.suspicion, 1) });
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
  if (assisted && difficultyProfile(state).noAssist) return { ok: false, reason: 'Difficulté Autopsie : aucune assistance.' };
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

export function finalizeSurgery(state, creatureName, twinName) {
  if (state.phase !== 'surgery') return { ok: false, reason: 'Aucune réanimation en cours.' };
  if (!state.surgery.complete) return { ok: false, reason: 'Toutes les calibrations doivent être terminées.' };
  const parts = getSelectedPartObjects(state);
  const compatibility = clamp(calculateCompatibility(parts) + (knowledgeEffect(state, 'compatibility') || 0));
  const quality = clamp((state.surgery.quality || compatibility) + (knowledgeEffect(state, 'surgeryQuality') || 0));
  state.creature = createCreature(parts, compatibility, quality, creatureName);
  const knowFx = {};
  for (const key of ['trust', 'empathy']) if (knowledgeEffect(state, key)) knowFx[key] = knowledgeEffect(state, key);
  if (Object.keys(knowFx).length) applyEffects(state, knowFx);
  if (state.act === 6) {
    state.creature.genBorn = state.day;
    state.creature.maxTissue = 100;
    state.community = createCommunity(state);
    state.credits = round(state.credits + GEN_RULES.startingCredits, 1);
    addLog(state, 'Générations : la saison 1 commence. Le registre de la communauté est ouvert.', 'major');
  }
  if (state.act === 5) {
    state.credits = round(state.credits + CAISSON_RULES.awakeningGrant, 1);
    addLog(state, 'Le moniteur du Caisson affiche une nouvelle ligne : SUJET RÉPARÉ — JOUR 1.', 'system');
  }
  if (state.act === 4) {
    state.credits = round(state.credits + FARM_RULES.awakeningGrant, 1);
    addLog(state, 'Delorme encaisse le loyer de l’hiver. Il vous reste ' + Math.round(state.credits) + ' crédits.', 'system');
  }
  if (state.act === 3) {
    state.credits = round(state.credits + MORGUE_RULES.awakeningGrant, 1);
    addLog(state, 'Le Dr Sorel ne vous a pas encore remarqué. ORPHÉE verse ' + MORGUE_RULES.awakeningGrant + ' crédits pour « frais de service ».', 'system');
  }
  if (state.act === 2) {
    state.twin = createTwin(state, quality, twinName);
    state.credits = round(state.credits + TWIN_RULES.awakeningGrant, 1);
    addLog(state, 'ORPHÉE verse une avance de ' + TWIN_RULES.awakeningGrant + ' crédits pour l’entretien du second sujet.', 'system');
  }
  state.phase = 'raising';
  state.day = 1;
  state.hour = 6;
  state.dailyActionUsage = { day: state.day, counts: {} };
  state.missions = generateDailyMissions(state);
  state.dailySummary = buildDailySummary(state, 'Premier réveil');
  state.ui.tutorialOpen = Boolean(state.settings.tutorial);
  state.ui.tutorialIndex = 0;
  const bornEffects = {};
  for (const key of ['trust', 'empathy']) if (state.legacy?.[key]) bornEffects[key] = state.legacy[key];
  if (Object.keys(bornEffects).length) applyEffects(state, bornEffects);
  addLog(state, `${state.creature.name} ouvre les yeux. Le jour 1 commence.`, 'major');
  checkMilestones(state);
  return { ok: true, creature: state.creature };
}

export function getStatValue(state, key) {
  if (typeof key === 'string' && key.startsWith('other:')) return withOther(state, () => getStatValue(state, key.slice(6)), 0);
  if (TWIN_KEYS.has(key)) return Number(state.twin?.[key] || 0);
  if (STATE_KEYS.has(key)) return Number(state[key] || 0);
  if (INVENTORY_KEYS.has(key)) return Number(state.inventory?.[key] || 0);
  if (NEED_KEYS.has(key)) return Number(state.creature?.needs?.[key] || 0);
  if (ATTRIBUTE_KEYS.has(key)) return Number(state.creature?.attributes?.[key] || 0);
  if (PERSONALITY_KEYS.has(key)) return Number(state.creature?.personality?.[key] || 0);
  return 0;
}

function setStatValue(state, key, value) {
  if (typeof key === 'string' && key.startsWith('other:')) { withOther(state, () => setStatValue(state, key.slice(6), value)); return; }
  if (TWIN_KEYS.has(key)) { if (state.twin) state.twin[key] = round(clamp(value), 1); return; }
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

function ensureDailyActionUsage(state) {
  const day = Math.max(0, Math.floor(Number(state.day || 0)));
  const usage = state.dailyActionUsage;
  if (!usage || Number(usage.day) !== day || !usage.counts || typeof usage.counts !== 'object' || Array.isArray(usage.counts)) {
    state.dailyActionUsage = { day, counts: {} };
  }
  return state.dailyActionUsage;
}

function dailyActionEffectMultiplier(dailyUses) {
  const index = Math.min(
    DAILY_ACTION_EFFECT_MULTIPLIERS.length - 1,
    Math.max(0, Math.floor(Number(dailyUses || 0)))
  );
  return DAILY_ACTION_EFFECT_MULTIPLIERS[index];
}

export function actionRepetitionInfo(state, actionOrId) {
  const action = typeof actionOrId === 'string' ? getActionById(actionOrId) : actionOrId;
  const usage = ensureDailyActionUsage(state);
  const dailyUses = action ? Math.max(0, Math.floor(Number(usage.counts[action.id] || 0))) : 0;
  const multiplier = dailyActionEffectMultiplier(dailyUses);
  return {
    actionId: action?.id || null,
    day: usage.day,
    dailyUses,
    useNumber: dailyUses + 1,
    multiplier,
    reduced: multiplier < 1,
    nextMultiplier: dailyActionEffectMultiplier(dailyUses + 1)
  };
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
  return { available: true, reason: '', repetition: actionRepetitionInfo(state, action) };
}

function actionEffectUpgradeMultiplier(state, action, key, value) {
  let multiplier = 1;
  const tutorLevel = state.upgrades?.neuralTutor || 0;
  if (
    tutorLevel
    && Number(value) > 0
    && ['light', 'symbols', 'gesture', 'emotion'].includes(action.id)
    && ['cognition', 'perception', 'empathy'].includes(key)
  ) multiplier += tutorLevel * 0.13;
  const filterLevel = state.upgrades?.filterPump || 0;
  if (
    filterLevel
    && ['clean', 'stabilize'].includes(action.id)
    && ((key === 'tissue' && Number(value) > 0) || (key === 'infection' && Number(value) < 0))
  ) multiplier += filterLevel * 0.12;
  return multiplier;
}

function applyActionEffects(state, action, repetitionMultiplier) {
  const applied = {};
  let strongestMultiplier = repetitionMultiplier;
  for (const [key, amount] of Object.entries(action.effects || {})) {
    const effectMultiplier = repetitionMultiplier * actionEffectUpgradeMultiplier(state, action, key, amount);
    strongestMultiplier = Math.max(strongestMultiplier, effectMultiplier);
    const before = getStatValue(state, key);
    setStatValue(state, key, before + Number(amount || 0) * effectMultiplier);
    applied[key] = round(getStatValue(state, key) - before, 1);
  }
  state.stats.maxSuspicion = Math.max(state.stats.maxSuspicion, state.suspicion);
  return { applied, strongestMultiplier: round(strongestMultiplier, 3) };
}

export function performAction(state, actionId) {
  const action = getActionById(actionId);
  const availability = actionAvailability(state, action);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const repetition = availability.repetition || actionRepetitionInfo(state, action);
  payCosts(state, action.costs);
  const actionEffects = applyActionEffects(state, action, repetition.multiplier);
  const effects = actionEffects.applied;
  const effectMultiplier = actionEffects.strongestMultiplier;
  const usage = ensureDailyActionUsage(state);
  usage.counts[action.id] = repetition.dailyUses + 1;
  if (action.cooldown) state.cooldowns[action.id] = absoluteHour(state) + Number(action.cooldown);
  state.stats.actions += 1;
  state.stats.effectiveActions = round(Number(state.stats.effectiveActions || 0) + repetition.multiplier, 2);
  if ((action.tags || []).includes('relation') || (action.effects?.ethics || 0) > 0) state.stats.compassionateActions += 1;
  if ((action.tags || []).includes('contrôle') || (action.effects?.ethics || 0) < 0) state.stats.coerciveActions += 1;
  addLog(state, `${action.title} — ${summarizeEffects(effects) || 'aucun changement notable'}.`, 'action');
  if (twinAlive(state)) applyTwinImitation(state, effects);
  const timeResult = advanceTime(state, Number(action.time || 0));
  checkMilestones(state);
  return { ok: true, action, effects, effectMultiplier, repetition, ...timeResult };
}

function decayCreature(state, hours, options = {}) {
  if (!state.creature || hours <= 0) return;
  const creature = state.creature;
  const decayScale = difficultyProfile(state).decayMultiplier * (knowledgeEffect(state, 'decay') || 1);
  const scaledHours = hours * decayScale;
  const coldReduction = 1 - (state.upgrades?.coldUnit || 0) * 0.12;
  const filterReduction = 1 - (state.upgrades?.filterPump || 0) * 0.14;
  const lowNutrition = Math.max(0, 35 - creature.needs.nutrition) / 35;
  const lowHydration = Math.max(0, 35 - creature.needs.hydration) / 35;

  creature.needs.nutrition = clamp(creature.needs.nutrition - creature.metabolism.nutritionDrain * scaledHours);
  creature.needs.hydration = clamp(creature.needs.hydration - creature.metabolism.hydrationDrain * scaledHours);
  creature.needs.fatigue = clamp(creature.needs.fatigue + scaledHours * 2.1);
  creature.needs.infection = clamp(creature.needs.infection + scaledHours * (0.17 + lowNutrition * 0.52 + lowHydration * 0.68) * filterReduction);
  creature.needs.tissue = clamp(creature.needs.tissue - scaledHours * (0.12 + lowNutrition * 0.75 + lowHydration * 0.85 + creature.needs.infection / 450) * coldReduction);

  const ambientStress = (creature.needs.nutrition < 20 ? 0.9 : 0)
    + (creature.needs.hydration < 20 ? 1.1 : 0)
    + (creature.needs.tissue < 35 ? 0.65 : 0)
    + (creature.needs.fatigue > 80 ? 0.4 : 0);
  const audioCalm = state.upgrades?.audioRig ? 0.08 : 0;
  creature.needs.stress = clamp(creature.needs.stress + scaledHours * (ambientStress - audioCalm));
  if (!options.skipLab) state.power = clamp(state.power - scaledHours * (0.34 + (state.upgrades?.coldUnit || 0) * 0.07));
}

export function advanceTime(state, hours = 0) {
  let remaining = Math.max(0, Number(hours || 0));
  const daysProcessed = [];
  while (remaining > 0 && state.phase === 'raising') {
    const untilMidnight = Math.max(0.001, 24 - state.hour);
    const chunk = Math.min(remaining, untilMidnight, SIMULATION_SUBSTEP_HOURS);
    decayCreature(state, chunk);
    if (state.community) for (const member of state.community.members) withCreature(state, member, () => decayCreature(state, chunk, { skipLab: true }));
    if (twinAlive(state)) withOther(state, () => decayCreature(state, chunk, { skipLab: true }));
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

  state.dailyActionUsage = { day: state.day, counts: {} };
  state.power = clamp(state.power + 9 + generatorLevel * 12);
  state.suspicion = clamp(state.suspicion - SUSPICION_DAILY_DECAY - maskingLevel * 2.2 - isolationLevel * 0.6);
  state.creature.needs.fatigue = clamp(state.creature.needs.fatigue - 13);
  if (knowledgeEffect(state, 'dailySuspicion')) state.suspicion = clamp(state.suspicion + knowledgeEffect(state, 'dailySuspicion'));
  state.creature.needs.stress = clamp(state.creature.needs.stress - (state.upgrades?.audioRig ? 3 : 1));
  state.missions = generateDailyMissions(state);
  if (twinAlive(state)) processTwinDay(state);
  if (state.caisson) {
    state.caisson.negotiated = false;
    applyEffects(state, { suspicion: CAISSON_RULES.hermesDailyPressure * difficultyProfile(state).suspicionMultiplier });
  }
  if (state.farm) {
    state.farm.visited = {};
    state.farm.wood = false;
    applyEffects(state, { power: -FARM_RULES.winterPowerDrain, suspicion: FARM_RULES.dailySuspicion * difficultyProfile(state).suspicionMultiplier });
    if (state.power <= 0) { applyEffects(state, { tissue: -10, stress: 8, infection: 4 }); addLog(state, 'Plus d’énergie : le froid gagne la grange et les tissus souffrent.', 'danger'); }
  }
  if (state.surface) {
    state.surface.alert = clamp(state.surface.alert - MORGUE_RULES.alertDailyDecay);
    state.surface.visited = {};
    // Un hôpital en activité : le personnel remarque toujours un peu plus (rumeurs, registres).
    applyEffects(state, { suspicion: MORGUE_RULES.dailySuspicion * difficultyProfile(state).suspicionMultiplier });
  }
  state.dailySummary = buildDailySummary(state, `Début du jour ${state.day}`);

  const stable = state.creature.needs.tissue >= 45 && state.creature.needs.infection <= 45 && state.creature.needs.stress <= 70;
  if (stable) state.stats.daysStable += 1;

  if (state.community) processCommunityDay(state);
  if (state.day >= CAMPAIGN_DAYS && state.act !== 6) {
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
  const previousIds = new Set((state.missions || []).map((mission) => mission.id));
  const unseenSinceYesterday = MISSION_TEMPLATES.filter((mission) => !previousIds.has(mission.id));
  const pool = [...(unseenSinceYesterday.length >= 3 ? unseenSinceYesterday : MISSION_TEMPLATES)];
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
  if (state.act === 3) return { available: false, reason: 'À l’acte III, l’hôpital est votre seul terrain : utilisez le plan de nuit.' };
  if (state.act === 4) return { available: false, reason: 'À l’acte IV, il n’y a plus de ville : utilisez les sources autour de la ferme.' };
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
  const disciplined = creature.attributes.obedience >= creature.personality.trust + 15;
  // Un sujet conditionné exécute les consignes : l'obéissance compense une aptitude faible.
  const values = skills.map((key) => (disciplined ? Math.max(getStatValue(state, key), creature.attributes.obedience * 0.75) : getStatValue(state, key)));
  const average = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 30;
  const biasBonus = (approach.skillBias || []).reduce((sum, key) => {
    if (!skills.includes(key)) return sum;
    return sum + getStatValue(state, key) * 0.08;
  }, 0);
  const condition = creature.needs.tissue * 0.08 + creature.needs.nutrition * 0.035 + creature.needs.hydration * 0.035;
  // Voie coercitive (1.11.0) : un sujet conditionné réussit par la discipline plutôt que par la confiance.
  const conditioned = creature.attributes.obedience >= creature.personality.trust + 15;
  const emotional = conditioned
    ? creature.attributes.obedience * 0.075 - creature.needs.stress * 0.035
    : creature.personality.trust * 0.04 + creature.attributes.obedience * 0.03 - creature.needs.stress * 0.055;
  return average + biasBonus + condition + emotional;
}

function missionAdjustedRisk(state, mission, approach) {
  return Number(mission.risk || 0)
    + Number(approach.riskMod || 0)
    + Number(difficultyProfile(state).missionRisk || 0);
}

export function missionForecast(state, missionOrId, approachOrId = 'careful') {
  const mission = typeof missionOrId === 'string'
    ? state.missions.find((item) => item.uid === missionOrId || item.id === missionOrId)
    : missionOrId;
  const approach = typeof approachOrId === 'string'
    ? APPROACHES.find((item) => item.id === approachOrId)
    : approachOrId;
  if (!mission || !approach || !state.creature) return null;
  const risk = missionAdjustedRisk(state, mission, approach);
  const expectedScore = missionSkillScore(state, mission, approach) - risk * 0.58 + 27;
  const successChance = round(clamp(((expectedScore + 19 - 57) / 38) * 100), 0);
  const viableChance = round(clamp(((expectedScore + 19 - 39) / 38) * 100), 0);
  const outlook = viableChance >= 70
    ? { id: 'favorable', label: 'Favorable' }
    : viableChance >= 40
      ? { id: 'uncertain', label: 'Incertain' }
      : { id: 'difficult', label: 'Difficile' };
  return {
    ...outlook,
    viableChance,
    successChance,
    expectedScore: round(expectedScore, 1),
    risk: round(risk, 1),
    scoreRange: [round(expectedScore - 19, 1), round(expectedScore + 19, 1)]
  };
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
  const risk = missionAdjustedRisk(state, mission, approach);
  const randomSwing = (stateRandom(state, `mission-roll:${mission.uid}:${approach.id}`) - 0.5) * 38;
  const score = skill - risk * 0.58 + randomSwing + 27;
  let tier = 'failure';
  if (score >= 78) tier = 'exceptional';
  else if (score >= 57) tier = 'success';
  else if (score >= 39) tier = 'partial';

  const tierMultiplier = { exceptional: 1.28, success: 1, partial: 0.55, failure: 0.12 }[tier];
  // Acte II : deux paires de bras en sortie, deux corps à nourrir (TWIN_RULES.rewardMultiplier).
  const scoutBonus = state.community && !approach.operatorOnly && state.community.roles[state.creature.id] === 'scout' ? 1.2 : 1;
  const rewardMultiplier = scoutBonus * tierMultiplier * Number(approach.rewardMod || 1) * (twinAlive(state) && !approach.operatorOnly ? TWIN_RULES.rewardMultiplier : 1);
  const rewards = {};
  for (const [key, range] of Object.entries(mission.rewards || {})) {
    const rolled = rollReward(state, range, `reward:${mission.uid}:${key}`);
    const amount = Math.max(0, Math.round(rolled * rewardMultiplier));
    if (amount) rewards[key] = amount;
  }
  applyEffects(state, rewards);

  const isolation = 1 - (state.upgrades?.soundproofing || 0) * 0.15;
  const masking = 1 - (state.upgrades?.cameraBlind || 0) * 0.16;
  const tierSuspicion = tier === 'failure' ? (state.upgrades?.gpsCollar ? 1.2 : 1.55) : tier === 'partial' ? 1.15 : tier === 'exceptional' ? 0.72 : 1;
  const suspicionGain = (knowledgeEffect(state, 'missionSuspicion') || 1) * Number(mission.suspicion || 0)
    * Number(approach.suspicionMod || 1)
    * tierSuspicion
    * isolation
    * masking
    * difficultyProfile(state).suspicionMultiplier;
  applyEffects(state, { suspicion: suspicionGain });
  if (tier !== 'failure' && stateRandom(state, 'archive-drop:' + state.day) < 0.1) findArchive(state);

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
  if (upgrade.onInstall && state.creature) applyEffects(state, upgrade.onInstall);
  else if (upgrade.onInstall?.ethics) state.ethics = round(state.ethics + upgrade.onInstall.ethics, 1);
  if (upgrade.coercive) state.stats.coerciveActions += 1;
  addLog(state, `${upgrade.title} installé — niveau ${state.upgrades[upgrade.id]}.`, 'upgrade');
  return { ok: true, upgrade, level: state.upgrades[upgrade.id], cost: availability.cost };
}

export function eventIsEligible(state, event) {
  if (!event || state.eventsSeen.includes(event.id)) return false;
  if (event.act && (state.act || 1) !== event.act) return false;
  if ((state.act === 5 || state.act === 6) && event.id === 'final_audit') return false;
  if (event.requiresMemorial && !(state.community?.memorial?.length)) return false;
  if (event.requiresMembers && (state.community?.members?.length || 0) < event.requiresMembers) return false;
  if (event.act === 2 && !twinAlive(state)) return false;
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
  if (state.phase !== 'raising' || state.pendingEvent || (state.day >= CAMPAIGN_DAYS && state.act !== 6)) return null;
  const eligible = RANDOM_EVENTS.filter((event) => eventIsEligible(state, event));
  if (!eligible.length) return null;
  const forcedNight = eligible.find((event) => event.id === 'caisson_night');
  if (forcedNight) return clone(forcedNight);
  const forcedIlse = eligible.find((event) => event.id === 'ilse_transfer');
  if (forcedIlse) return clone(forcedIlse);
  const forcedDilemma = eligible.find((event) => event.id === 'one_stabilizer');
  if (forcedDilemma && state.day >= TWIN_RULES.forcedDilemmaDay) return clone(forcedDilemma);
  const finalAudit = eligible.find((event) => event.id === 'final_audit');
  if (state.day === CAMPAIGN_DAYS - 1 && finalAudit) return clone(finalAudit);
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
  if (choice.requiresRelation && !relationMet(state, choice.requiresRelation)) return { available: false, reason: 'Relation insuffisante.' };
  if (choice.requiresFlag && !flagActive(state, choice.requiresFlag)) return { available: false, reason: 'Condition non remplie.' };
  return { available: true, reason: '' };
}

export function resolveEventChoice(state, choiceId) {
  const event = state.pendingEvent;
  const choice = event?.choices?.find((item) => item.id === choiceId);
  const availability = eventChoiceAvailability(state, event, choice);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, choice.costs);
  const effects = applyEffects(state, choice.effects);
  applyRelations(state, choice.relation);
  if (state.community && choice.culture) addCulture(state, choice.culture);
  if (state.community && choice.killOldest) killOldest(state);
  if (choice.flag) { state.flags ||= {}; state.flags[choice.flag] = true; }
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
  if (state.twin) resolveTwinDeaths(state);
  if (state.community) resolveCommunityDeaths(state);
  const reinforcedDoorLevel = Math.floor(clamp(state.upgrades?.reinforcedDoor || 0, 0, 2));
  const cageLevel = Math.floor(clamp(state.upgrades?.restraintCage || 0, 0, 2));
  const escapeThreshold = 82 + reinforcedDoorLevel * 7 + cageLevel * 6 + (knowledgeEffect(state, 'escapeThreshold') || 0);
  if (state.creature.needs.tissue <= 0 || state.creature.needs.infection >= 100) endingId = 'collapse';
  else if (state.suspicion >= 100) endingId = state.community?.rooms?.escape ? 'generations_flight' : 'raid';
  else if (
    state.day >= 4
    && state.creature.personality.aggression >= escapeThreshold
    && state.creature.needs.stress >= escapeThreshold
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
  if (state.act === 2) return twinCampaignOptions(state);
  if (state.act === 3) return morgueCampaignOptions(state);
  if (state.act === 4) return farmCampaignOptions(state);
  if (state.act === 5) return caissonCampaignOptions(state);
  const c = state.creature;
  const effectiveActions = Number(state.stats.effectiveActions ?? state.stats.actions ?? 0);
  const personScore = c.attributes.cognition * 0.27 + c.attributes.empathy * 0.25 + c.personality.trust * 0.22 + c.attributes.mobility * 0.12 + state.ethics * 0.14;
  const companionScore = c.personality.trust * 0.35 + c.personality.attachment * 0.28 + (100 - c.needs.stress) * 0.16 + c.needs.tissue * 0.12 + state.ethics * 0.09;
  const releaseScore = c.attributes.mobility * 0.25 + c.attributes.cognition * 0.22 + c.attributes.perception * 0.17 + c.attributes.empathy * 0.12 + c.personality.trust * 0.12 + (100 - state.suspicion) * 0.12;
  const weaponScore = c.attributes.strength * 0.27 + c.attributes.obedience * 0.31 + c.personality.fear * 0.14 + (100 - c.attributes.empathy) * 0.12 + Math.max(0, -state.ethics) * 0.16;
  const researchScore = state.research * 0.34 + c.surgeryQuality * 0.2 + c.compatibility * 0.16 + effectiveActions * 0.15 + Math.max(0, -state.ethics) * 0.15;

  const definitions = [
    { id: 'person', score: personScore, threshold: 48, reason: 'Cognition, empathie, confiance et choix bienveillants.' },
    { id: 'companion', score: companionScore, threshold: 45, reason: 'Lien affectif, stabilité et volonté de rester.' },
    { id: 'release', score: releaseScore, threshold: 46, reason: 'Autonomie physique et mentale suffisante pour le dehors.' },
    { id: 'weapon', score: weaponScore, threshold: 43, reason: 'Force et obéissance obtenues par le conditionnement.' },
    { id: 'research', score: researchScore, threshold: 38, reason: 'Données, reproductibilité et valeur scientifique clandestine.' }
  ];
  const hasQualifiedOption = definitions.some((item) => item.score >= item.threshold);
  const fallbackId = hasQualifiedOption ? null : definitions.reduce((best, item) => {
    const ratio = Number.isFinite(item.score) ? item.score / item.threshold : -Infinity;
    const bestRatio = Number.isFinite(best.score) ? best.score / best.threshold : -Infinity;
    return ratio > bestRatio ? item : best;
  }, definitions[0]).id;
  return definitions.map((item) => ({
    ...clone(ENDINGS[item.id]),
    id: item.id,
    score: round(item.score, 1),
    available: item.score >= item.threshold || item.id === fallbackId,
    fallback: item.id === fallbackId,
    reason: item.score >= item.threshold
      ? item.reason
      : item.id === fallbackId
        ? `${item.reason} Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie du dossier.`
        : `${item.reason} Score requis ${item.threshold}, actuel ${round(item.score)}.`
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
  const refreshCount = finiteInteger(state.marketRefreshCount, 0, 0, 1000000000) + 1;
  const remainingCredits = state.credits - cost;
  state.credits = remainingCredits;
  state.marketRefreshCount = refreshCount;
  state.market = generatePartMarket(`${state.seed}:refresh:${refreshCount}`, remainingCredits);
  state.rngCounter = finiteInteger(state.rngCounter, 0, 0, 1000000000) + 1;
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
    bond: 'Lien des jumeaux', rivalry: 'Rivalité', imitation: 'Imitation',
    exceptional: 'réussite exceptionnelle', success: 'réussite', partial: 'résultat partiel', failure: 'échec'
  };
  if (String(key).startsWith('other:')) return (labels[key.slice(6)] || key.slice(6)) + ' (jumeau)';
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

function isRecord(value) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function finiteNumber(value, fallback = 0, min = -Infinity, max = Infinity) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return fallback;
  return Math.min(max, Math.max(min, numeric));
}

function finiteInteger(value, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) {
  return Math.floor(finiteNumber(value, fallback, min, max));
}

function safeText(value, fallback = '', maxLength = 160) {
  if (!['string', 'number'].includes(typeof value)) return fallback;
  const text = String(value).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
  return text || fallback;
}

function safeIdentifier(value, fallback = '', maxLength = 120) {
  const identifier = safeText(value, '', maxLength);
  return /^[a-zA-Z0-9_-]+$/.test(identifier) ? identifier : fallback;
}

function safeIsoDate(value, fallback) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toISOString() : fallback;
}

function sanitizeMarket(input, seed) {
  const source = isRecord(input) ? input : {};
  const generated = generatePartMarket(seed);
  const market = {};
  for (const slot of SLOT_DEFS) {
    const sourceParts = Array.isArray(source[slot.id]) ? source[slot.id] : [];
    const blueprints = PART_BLUEPRINTS[slot.id] || [];
    const usedIds = new Set();
    market[slot.id] = blueprints.map((blueprint, index) => {
      const fallback = generated[slot.id][index];
      const candidate = isRecord(sourceParts[index]) ? sourceParts[index] : {};
      let id = safeIdentifier(candidate.id, fallback.id);
      if (usedIds.has(id)) id = fallback.id;
      usedIds.add(id);
      return {
        ...clone(blueprint),
        id,
        slotId: slot.id,
        donorCode: /^[A-Z]{2}-\d{3}$/.test(String(candidate.donorCode || '')) ? candidate.donorCode : fallback.donorCode,
        quality: round(finiteNumber(candidate.quality, fallback.quality, 0, 100), 1),
        integrity: round(finiteNumber(candidate.integrity, fallback.integrity, 0, 100), 1),
        freshness: round(finiteNumber(candidate.freshness, fallback.freshness, 0, 100), 1),
        price: finiteInteger(candidate.price, fallback.price, 0, 100000),
        batch: fallback.batch
      };
    });
  }
  return market;
}

function sanitizeSelectedParts(input, market) {
  const source = isRecord(input) ? input : {};
  return Object.fromEntries(SLOT_DEFS.map((slot) => {
    const selectedId = safeIdentifier(source[slot.id]);
    const exists = market[slot.id].some((part) => part.id === selectedId);
    return [slot.id, exists ? selectedId : null];
  }));
}

function sanitizeSurgery(input) {
  const source = isRecord(input) ? input : {};
  const scores = (Array.isArray(source.scores) ? source.scores : [])
    .slice(0, 12)
    .map((score) => round(clamp(score), 1));
  const complete = Boolean(source.complete) && scores.length === 12;
  return {
    stepIndex: complete ? 5 : finiteInteger(source.stepIndex, 0, 0, 4),
    passIndex: complete ? 0 : finiteInteger(source.passIndex, 0, 0, 2),
    scores,
    quality: round(clamp(source.quality), 1),
    assistanceUsed: Boolean(source.assistanceUsed),
    complete
  };
}

function sanitizeStatBlock(input, defaults) {
  const source = isRecord(input) ? input : {};
  return Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => [
    key,
    round(finiteNumber(source[key], fallback, 0, 100), 1)
  ]));
}

function sanitizeCreature(input, selectedParts, market) {
  if (!isRecord(input)) return null;
  const parts = SLOT_DEFS.map((slot) => market[slot.id].find((part) => part.id === selectedParts[slot.id])).filter(Boolean);
  if (parts.length !== SLOT_DEFS.length) return null;
  const compatibility = round(finiteNumber(input.compatibility, calculateCompatibility(parts), 0, 100), 1);
  const surgeryQuality = round(finiteNumber(input.surgeryQuality, compatibility, 0, 100), 1);
  const name = safeText(input.name, 'Lazarus', 28);
  const creature = createCreature(parts, compatibility, surgeryQuality, name);
  creature.bornAt = safeIsoDate(input.bornAt, creature.bornAt);
  creature.needs = sanitizeStatBlock(input.needs, creature.needs);
  creature.attributes = sanitizeStatBlock(input.attributes, creature.attributes);
  creature.personality = sanitizeStatBlock(input.personality, creature.personality);
  creature.metabolism = {
    nutritionDrain: round(finiteNumber(input.metabolism?.nutritionDrain, creature.metabolism.nutritionDrain, 0.1, 10), 3),
    hydrationDrain: round(finiteNumber(input.metabolism?.hydrationDrain, creature.metabolism.hydrationDrain, 0.1, 10), 3)
  };
  creature.status = safeText(input.status, creature.status, 80);
  return creature;
}

function sanitizeRewards(input, allowedKeys) {
  const source = isRecord(input) ? input : {};
  const rewards = {};
  for (const key of allowedKeys) {
    const amount = finiteInteger(source[key], 0, 0, 1000000);
    if (amount) rewards[key] = amount;
  }
  return rewards;
}

function sanitizeMissionResult(input, template) {
  if (!isRecord(input) || !MISSION_TIERS.has(input.tier) || !APPROACH_IDS.has(input.approachId)) return null;
  return {
    tier: input.tier,
    score: round(finiteNumber(input.score, 0, -100, 200), 1),
    rewards: sanitizeRewards(input.rewards, Object.keys(template.rewards || {})),
    approachId: input.approachId
  };
}

function sanitizeMissions(input, day) {
  const source = Array.isArray(input) ? input.slice(0, 3) : [];
  const seen = new Set();
  const missions = [];
  for (const candidate of source) {
    if (!isRecord(candidate) || seen.has(candidate.id)) continue;
    const template = MISSION_TEMPLATES.find((mission) => mission.id === candidate.id);
    if (!template) continue;
    seen.add(template.id);
    const result = sanitizeMissionResult(candidate.result, template);
    missions.push({
      ...clone(template),
      uid: `${Math.floor(day)}-${template.id}-${missions.length}`,
      risk: round(finiteNumber(candidate.risk, template.risk, 0, 100), 1),
      completed: Boolean(candidate.completed) && Boolean(result),
      result
    });
  }
  return missions;
}

function sanitizeMissionHistory(input) {
  const source = Array.isArray(input) ? input.slice(0, MAX_HISTORY_ENTRIES) : [];
  const history = [];
  for (const candidate of source) {
    if (!isRecord(candidate)) continue;
    const template = MISSION_TEMPLATES.find((mission) => mission.id === candidate.missionId);
    if (!template || !MISSION_TIERS.has(candidate.tier) || !APPROACH_IDS.has(candidate.approachId)) continue;
    const day = finiteInteger(candidate.day, 0, 0, 10000);
    history.push({
      day,
      hour: round(finiteNumber(candidate.hour, 0, 0, 24), 2),
      missionId: template.id,
      uid: safeIdentifier(candidate.uid, `${day}-${template.id}-${history.length}`),
      title: template.title,
      approachId: candidate.approachId,
      tier: candidate.tier,
      rewards: sanitizeRewards(candidate.rewards, Object.keys(template.rewards || {})),
      score: round(finiteNumber(candidate.score, 0, -100, 200), 1)
    });
  }
  return history;
}

function sanitizePendingEvent(input) {
  if (!isRecord(input)) return null;
  const event = RANDOM_EVENTS.find((candidate) => candidate.id === input.id);
  return event ? clone(event) : null;
}

function sanitizeEffectRecord(input) {
  const source = isRecord(input) ? input : {};
  const effects = {};
  for (const [key, value] of Object.entries(source)) {
    if (![STATE_KEYS, NEED_KEYS, ATTRIBUTE_KEYS, PERSONALITY_KEYS, INVENTORY_KEYS].some((keys) => keys.has(key))) continue;
    effects[key] = round(finiteNumber(value, 0, -1000, 1000), 1);
  }
  return effects;
}

function sanitizeEventHistory(input) {
  const source = Array.isArray(input) ? input.slice(0, MAX_HISTORY_ENTRIES) : [];
  const history = [];
  for (const candidate of source) {
    if (!isRecord(candidate)) continue;
    const event = RANDOM_EVENTS.find((item) => item.id === candidate.eventId);
    const choice = event?.choices?.find((item) => item.id === candidate.choiceId);
    if (!event || !choice) continue;
    history.push({
      day: finiteInteger(candidate.day, 0, 0, 10000),
      hour: round(finiteNumber(candidate.hour, 0, 0, 24), 2),
      eventId: event.id,
      title: event.title,
      choiceId: choice.id,
      choiceLabel: choice.label,
      effects: sanitizeEffectRecord(candidate.effects)
    });
  }
  return history;
}

function sanitizeEnding(input) {
  if (!isRecord(input) || !Object.hasOwn(ENDINGS, input.id)) return null;
  const ending = {
    id: input.id,
    ...clone(ENDINGS[input.id]),
    day: finiteInteger(input.day, 0, 0, 10000),
    hour: round(finiteNumber(input.hour, 0, 0, 24), 2)
  };
  if (Number.isFinite(Number(input.score))) ending.score = round(finiteNumber(input.score, 0, -1000, 1000), 1);
  return ending;
}

function sanitizeLog(input, fallback) {
  const source = Array.isArray(input) ? input.slice(0, MAX_LOG_ENTRIES) : fallback;
  const now = new Date().toISOString();
  return source.filter(isRecord).map((entry, index) => ({
    id: safeIdentifier(entry.id, `import-${index}`),
    day: finiteInteger(entry.day, 0, 0, 10000),
    hour: round(finiteNumber(entry.hour, 0, 0, 24), 2),
    type: LOG_TYPES.has(entry.type) ? entry.type : 'info',
    text: safeText(entry.text, '', 600),
    at: safeIsoDate(entry.at, now)
  }));
}

function resolveStorage(storage) {
  if (storage !== undefined) return storage;
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

export function deserializeState(serialized) {
  if (typeof serialized === 'string' && serialized.length > MAX_SERIALIZED_SAVE_LENGTH) {
    throw new RangeError('Sauvegarde trop volumineuse.');
  }
  const parsed = typeof serialized === 'string' ? JSON.parse(serialized) : serialized;
  return sanitizeState(parsed);
}

export function sanitizeState(input) {
  if (!isRecord(input)) throw new TypeError('Sauvegarde invalide.');
  const seed = safeText(input.seed, String(Date.now()), 120);
  const settings = normalizedSettings(input.settings);
  const difficulty = DIFFICULTY_IDS.has(input.difficulty) ? input.difficulty : 'standard';
  const now = new Date().toISOString();
  const base = createGameState({
    seed,
    operatorName: safeText(input.profile?.operatorName, 'Dr. Moreau', 40),
    labName: safeText(input.profile?.labName, 'Sous-sol 17', 50),
    difficulty,
    settings
  });
  const state = base;
  state.createdAt = safeIsoDate(input.createdAt, now);
  state.updatedAt = now;
  state.rngCounter = finiteInteger(input.rngCounter, 0, 0, 1000000000);
  state.marketRefreshCount = finiteInteger(
    input.marketRefreshCount,
    input.phase === 'assembly' ? state.rngCounter : 0,
    0,
    1000000000
  );
  state.settings = settings;
  state.difficulty = difficulty;
  state.day = finiteInteger(input.day, 0, 0, 10000);
  state.hour = round(finiteNumber(input.hour, 0, 0, 24), 2);
  state.credits = round(finiteNumber(input.credits, base.credits, 0, 1000000000), 1);
  state.research = round(finiteNumber(input.research, 0, 0, 1000000), 1);
  state.suspicion = round(clamp(input.suspicion), 1);
  state.power = round(clamp(input.power), 1);
  state.ethics = round(finiteNumber(input.ethics, 0, -1000, 1000), 1);

  const inventorySource = isRecord(input.inventory) ? input.inventory : {};
  state.inventory = Object.fromEntries(Object.entries(INVENTORY_DEFS).map(([key, definition]) => [
    key,
    round(finiteNumber(inventorySource[key], base.inventory[key], 0, definition.max ?? 999), 1)
  ]));
  const upgradeSource = isRecord(input.upgrades) ? input.upgrades : {};
  state.upgrades = Object.fromEntries(UPGRADES.map((upgrade) => [
    upgrade.id,
    finiteInteger(upgradeSource[upgrade.id], 0, 0, upgrade.levelMax)
  ]));

  state.market = sanitizeMarket(input.market, seed);
  state.selectedParts = sanitizeSelectedParts(input.selectedParts, state.market);
  state.surgery = sanitizeSurgery(input.surgery);
  state.creature = sanitizeCreature(input.creature, state.selectedParts, state.market);

  let phase = GAME_PHASES.has(input.phase) ? input.phase : 'assembly';
  if (phase === 'surgery' && !assemblyComplete(state)) phase = 'assembly';
  if (['raising', 'ending'].includes(phase) && !state.creature) phase = 'assembly';
  state.ending = sanitizeEnding(input.ending);
  if (phase === 'ending' && !state.ending) phase = state.creature ? 'raising' : 'assembly';
  if (phase !== 'ending') state.ending = null;
  if (!['raising', 'ending'].includes(phase)) state.creature = null;
  state.phase = phase;
  if (state.creature && ['raising', 'ending'].includes(phase) && !state.surgery.complete) {
    state.surgery = {
      ...state.surgery,
      stepIndex: 5,
      passIndex: 0,
      scores: Array(12).fill(round(state.creature.surgeryQuality, 1)),
      quality: round(state.creature.surgeryQuality, 1),
      complete: true
    };
  }
  state.assemblyCommitted = phase !== 'assembly' && assemblyComplete(state);

  const cooldownSource = isRecord(input.cooldowns) ? input.cooldowns : {};
  state.cooldowns = Object.fromEntries(Object.entries(cooldownSource)
    .filter(([actionId]) => ACTION_IDS.has(actionId))
    .map(([actionId, readyAt]) => [actionId, round(finiteNumber(readyAt, 0, 0, 1000000), 2)]));

  const statsSource = isRecord(input.stats) ? input.stats : {};
  state.stats = {
    actions: finiteInteger(statsSource.actions, 0, 0, 1000000),
    effectiveActions: round(finiteNumber(statsSource.effectiveActions, finiteNumber(statsSource.actions, 0, 0, 1000000), 0, 1000000), 2),
    compassionateActions: finiteInteger(statsSource.compassionateActions, 0, 0, 1000000),
    coerciveActions: finiteInteger(statsSource.coerciveActions, 0, 0, 1000000),
    successfulMissions: finiteInteger(statsSource.successfulMissions, 0, 0, 1000000),
    failedMissions: finiteInteger(statsSource.failedMissions, 0, 0, 1000000),
    daysStable: finiteInteger(statsSource.daysStable, 0, 0, CAMPAIGN_DAYS),
    maxSuspicion: round(finiteNumber(statsSource.maxSuspicion, state.suspicion, 0, 100), 1)
  };

  const usageDay = finiteInteger(input.dailyActionUsage?.day, state.day, 0, 10000);
  const usageCounts = isRecord(input.dailyActionUsage?.counts)
    ? Object.fromEntries(Object.entries(input.dailyActionUsage.counts)
      .filter(([actionId]) => ACTION_IDS.has(actionId))
      .map(([actionId, count]) => [actionId, finiteInteger(count, 0, 0, 10000)]))
    : {};
  state.dailyActionUsage = usageDay === Math.floor(state.day)
    ? { day: usageDay, counts: usageCounts }
    : { day: Math.floor(state.day), counts: {} };

  state.missions = state.creature ? sanitizeMissions(input.missions, state.day) : [];
  state.missionHistory = sanitizeMissionHistory(input.missionHistory);
  const knownMissionUids = new Set([
    ...state.missions.map((mission) => mission.uid),
    ...state.missionHistory.map((mission) => mission.uid)
  ]);
  state.completedMissionIds = [...new Set((Array.isArray(input.completedMissionIds) ? input.completedMissionIds : [])
    .map((id) => safeIdentifier(id))
    .filter((id) => knownMissionUids.has(id)))]
    .slice(0, MAX_HISTORY_ENTRIES);

  state.eventsSeen = [...new Set((Array.isArray(input.eventsSeen) ? input.eventsSeen : [])
    .filter((id) => EVENT_IDS.has(id)))]
    .slice(0, EVENT_IDS.size);
  state.eventHistory = sanitizeEventHistory(input.eventHistory);
  state.milestones = [...new Set((Array.isArray(input.milestones) ? input.milestones : [])
    .filter((id) => MILESTONE_IDS.has(id)))]
    .slice(0, MILESTONE_IDS.size);

  const uiSource = isRecord(input.ui) ? input.ui : {};
  const selectedMission = safeIdentifier(uiSource.selectedMission);
  state.ui = {
    subjectOutfit: Object.hasOwn(SURFACE_OUTFITS, uiSource.subjectOutfit) ? uiSource.subjectOutfit : base.ui.subjectOutfit,
    activeTab: TAB_IDS.has(uiSource.activeTab) ? uiSource.activeTab : base.ui.activeTab,
    selectedSlot: SLOT_DEFS.some((slot) => slot.id === uiSource.selectedSlot) ? uiSource.selectedSlot : base.ui.selectedSlot,
    selectedMission: state.missions.some((mission) => mission.uid === selectedMission) ? selectedMission : null,
    tutorialIndex: finiteInteger(uiSource.tutorialIndex, 0, 0, 3),
    tutorialOpen: Boolean(uiSource.tutorialOpen),
    recordsSection: RECORD_SECTIONS.has(uiSource.recordsSection) ? uiSource.recordsSection : base.ui.recordsSection
  };
  state.dialogue = sanitizeDialogue(input.dialogue);
  state.legacy = sanitizeLegacy(input.legacy);
  state.knowledge = sanitizeKnowledge(input.knowledge);
  state.touch = { day: finiteInteger(input.touch?.day, -1, -1, 100000), done: (Array.isArray(input.touch?.done) ? input.touch.done : []).filter((id) => SLOT_DEFS.some((s) => s.id === id)) };
  state.excursions = { done: (Array.isArray(input.excursions?.done) ? input.excursions.done : []).filter((id) => EXCURSIONS.some((e) => e.id === id)), active: null };
  if (isRecord(input.excursions?.active) && EXCURSIONS.some((e) => e.id === input.excursions.active.id)) { const ex = EXCURSIONS.find((e) => e.id === input.excursions.active.id); const run = sanitizeRun(ex, input.excursions.active.run, excursionEnv(state, ex)); const node = ex.nodes[input.excursions.active.node] ? input.excursions.active.node : null; if (node) run.phase = 'scene'; else if (run.phase === 'scene') run.phase = 'explore'; state.excursions.active = { id: ex.id, node, run }; }
  state.archivesFound = (Array.isArray(input.archivesFound) ? input.archivesFound : []).filter((id) => ARCHIVES.some((a) => a.id === id));
  state.grafts = sanitizeGrafts(input.grafts);
  if (state.creature && Object.keys(state.grafts).length) state.creature.parts = state.creature.parts.map((part) => (state.grafts[part.slotId] ? { ...part, ...state.grafts[part.slotId] } : part));
  state.act = [2, 3, 4, 5, 6].includes(Number(input.act)) ? Number(input.act) : 1;
  state.caisson = state.act === 5 ? sanitizeCaisson(input.caisson) : null;
  if (state.act === 6 && state.creature) {
    copyGenFields(state.creature, input.creature);
    state.community = sanitizeCommunity(input.community, state);
  }
  state.farm = state.act === 4 ? sanitizeFarm(input.farm) : null;
  state.flags = sanitizeFlags(input.flags);
  state.surface = state.act === 3 ? sanitizeSurface(input.surface) : null;
  state.twin = state.act === 2 && state.creature ? sanitizeTwin(input.twin, state) : null;
  state.identity = sanitizeIdentity(input.identity, SLOT_DEFS.map((slot) => slot.id));
  // Eligibility uses the restored act, twin and community.
  state.campaignReady = state.phase === 'raising' && state.day >= CAMPAIGN_DAYS && state.act !== 6;
  const importedPendingEvent = state.phase === 'raising' && !state.campaignReady ? sanitizePendingEvent(input.pendingEvent) : null;
  const finalAudit = RANDOM_EVENTS.find((event) => event.id === 'final_audit');
  if (importedPendingEvent && eventIsEligible(state, importedPendingEvent)) {
    state.pendingEvent = importedPendingEvent;
  } else if (state.phase === 'raising' && state.day === CAMPAIGN_DAYS - 1 && eventIsEligible(state, finalAudit)) {
    state.pendingEvent = clone(finalAudit);
  } else {
    state.pendingEvent = null;
  }
  state.log = sanitizeLog(input.log, base.log);
  state.dailySummary = state.creature && input.dailySummary
    ? buildDailySummary(state, safeText(input.dailySummary?.title, '', 100))
    : null;
  state.version = GAME_VERSION;
  state.updatedAt = new Date().toISOString();
  return state;
}

export function saveState(state, storage) {
  try {
    const target = resolveStorage(storage);
    if (!target?.setItem) return false;
    const serialized = serializeState(state);
    if (target.getItem) {
      try {
        const previous = target.getItem(SAVE_KEY);
        if (previous) target.setItem(SAVE_BACKUP_KEY, previous);
      } catch {
        // A backup is best effort; the current save must still be attempted.
      }
    }
    target.setItem(SAVE_KEY, serialized);
    return true;
  } catch {
    return false;
  }
}

export function loadState(storage) {
  const target = resolveStorage(storage);
  if (!target?.getItem) return null;
  for (const key of [SAVE_KEY, SAVE_BACKUP_KEY]) {
    try {
      const raw = target.getItem(key);
      if (raw) return deserializeState(raw);
    } catch {
      // Try the recovery copy when the primary payload is unavailable or corrupt.
    }
  }
  return null;
}

export function hasSave(storage) {
  try {
    const target = resolveStorage(storage);
    return Boolean(target?.getItem?.(SAVE_KEY) || target?.getItem?.(SAVE_BACKUP_KEY));
  } catch {
    return false;
  }
}

export function deleteSave(storage) {
  const target = resolveStorage(storage);
  if (!target?.removeItem) return false;
  let removed = true;
  for (const key of [SAVE_KEY, SAVE_BACKUP_KEY]) {
    try {
      target.removeItem(key);
    } catch {
      removed = false;
    }
  }
  return removed;
}

export function saveSettings(settings, storage) {
  try {
    const target = resolveStorage(storage);
    if (!target?.setItem) return false;
    target.setItem(SETTINGS_KEY, JSON.stringify(normalizedSettings(settings)));
    return true;
  } catch {
    return false;
  }
}

export function loadSettings(storage) {
  try {
    const target = resolveStorage(storage);
    if (!target?.getItem) return defaultSettings();
    return normalizedSettings(JSON.parse(target.getItem(SETTINGS_KEY) || '{}'));
  } catch {
    return defaultSettings();
  }
}

// --- Extension « Identités résiduelles » -----------------------------------

export function identityOrder(state) {
  return SLOT_DEFS.map((slot) => slot.id)
    .map((id) => ({ id, weight: seededRandom(hashString(state.seed + ':identity:' + id)) }))
    .sort((a, b) => a.weight - b.weight)
    .map((entry) => entry.id);
}

export function identityFragments(state) {
  const identity = state.identity || createIdentityState();
  const parts = Object.fromEntries(getSelectedPartObjects(state).map((part) => [part.slot || part.slotId, part]));
  return identity.revealed.map((slotId) => ({
    slotId,
    slot: SLOT_DEFS.find((slot) => slot.id === slotId),
    donorCode: parts[slotId]?.donorCode || '—',
    ...DONOR_FRAGMENTS[slotId]
  }));
}

export function investigationAvailability(state) {
  state.identity ||= createIdentityState();
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.day < IDENTITY_RULES.minDay) return { available: false, reason: 'Les archives des donneurs ne sont accessibles qu’à partir du jour ' + IDENTITY_RULES.minDay + '.' };
  if (state.identity.revealed.length >= SLOT_DEFS.length) return { available: false, reason: 'Tous les donneurs ont été identifiés.' };
  if (state.identity.lastDay === state.day) return { available: false, reason: 'Une seule enquête par jour : les recoupements demandent du temps.' };
  if (!canAfford(state, IDENTITY_RULES.costs)) return { available: false, reason: costReason(state, IDENTITY_RULES.costs) };
  return { available: true, reason: '' };
}

export function investigateDonor(state) {
  const availability = investigationAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const slotId = identityOrder(state).find((id) => !state.identity.revealed.includes(id));
  payCosts(state, IDENTITY_RULES.costs);
  const conflict = 1 + state.identity.revealed.length * 0.15;
  const effects = Object.fromEntries(Object.entries(IDENTITY_RULES.effects).map(([key, value]) => [key, key === 'stress' ? value * conflict : value]));
  applyEffects(state, effects);
  state.identity.revealed.push(slotId);
  state.identity.lastDay = state.day;
  state.stats.actions += 1;
  const fragment = DONOR_FRAGMENTS[slotId];
  addLog(state, 'Identité résiduelle — ' + fragment.title + ' : ' + fragment.memory, 'event');
  const timeResult = advanceTime(state, IDENTITY_RULES.time);
  checkMilestones(state);
  return { ok: true, slotId, fragment, effects, ...timeResult };
}

export function identityStanceAvailability(state) {
  const identity = state.identity || createIdentityState();
  if (identity.stance) return { available: false, reason: 'La question de son identité a déjà été tranchée.' };
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (identity.revealed.length < IDENTITY_RULES.stanceThreshold) return { available: false, reason: 'Il faut identifier au moins ' + IDENTITY_RULES.stanceThreshold + ' donneurs (' + identity.revealed.length + '/' + IDENTITY_RULES.stanceThreshold + ').' };
  return { available: true, reason: '' };
}

export function chooseIdentityStance(state, stanceId) {
  const stance = IDENTITY_STANCES[stanceId];
  if (!stance) return { ok: false, reason: 'Orientation inconnue.' };
  const availability = identityStanceAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  applyEffects(state, stance.effects);
  state.identity.stance = stance.id;
  if ((stance.effects.ethics || 0) > 0) state.stats.compassionateActions += 1;
  if ((stance.effects.ethics || 0) < 0) state.stats.coerciveActions += 1;
  addLog(state, 'Identité — ' + stance.title + '. ' + stance.text, 'event');
  checkMilestones(state);
  return { ok: true, stance };
}

// --- Conversations ramifiées ------------------------------------------------

function topicEligible(state, topic) {
  if ((state.dialogue?.seen || []).includes(topic.id)) return false;
  if (topic.requires?.minDay && state.day < topic.requires.minDay) return false;
  for (const [key, min] of Object.entries(topic.requires || {})) {
    if (key === 'minDay') continue;
    if (getStatValue(state, key) < min) return false;
  }
  if (topic.requiresAny && !topic.requiresAny.some((req) => Object.entries(req).every(([key, min]) => getStatValue(state, key) >= min))) return false;
  if (topic.requiresIdentity && (state.identity?.revealed?.length || 0) < topic.requiresIdentity) return false;
  if (topic.act && (state.act || 1) !== topic.act) return false;
  if (topic.requiresFlag && !flagActive(state, topic.requiresFlag)) return false;
  if (topic.requiresRelation && !relationMet(state, topic.requiresRelation)) return false;
  return true;
}

export function availableDialogueTopics(state) {
  if (!state.creature) return [];
  return DIALOGUE_TOPICS.filter((topic) => topicEligible(state, topic));
}

export function availableNpcVisits(state) {
  if (!state.creature || state.phase !== 'raising') return [];
  return NPC_TOPICS.filter((topic) => topicEligible(state, topic));
}

function findTopic(id) {
  return DIALOGUE_TOPICS.find((item) => item.id === id) || NPC_TOPICS.find((item) => item.id === id);
}

export function replyAvailability(state, reply) {
  if (reply?.costs && !canAfford(state, reply.costs)) return { available: false, reason: costReason(state, reply.costs) };
  return { available: true, reason: '' };
}

export function dialogueAvailability(state) {
  state.dialogue ||= createDialogueState();
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  const wait = DIALOGUE_RULES.cooldownHours - (absoluteHour(state) - state.dialogue.lastHour);
  if (wait > 0) return { available: false, reason: 'Il a besoin de silence. Nouvelle conversation dans ' + formatDuration(wait) + '.' };
  if (!availableDialogueTopics(state).length && !availableNpcVisits(state).length) return { available: false, reason: 'Aucun nouveau sujet de conversation pour l’instant : faites-le progresser.' };
  return { available: true, reason: '' };
}

export function dialogueLine(state, node) {
  const stage = dialogueStage(getStatValue(state, 'cognition'));
  const name = state.creature?.name || 'Lazarus';
  const pick = (text) => String(text || '').replaceAll('{name}', name);
  return { stage, text: pick(node.line[stage.id] || node.line.speech), explicit: node.explicit ? pick(node.explicit) : '' };
}

export function beginDialogue(state, topicId) {
  const availability = dialogueAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const topic = [...availableDialogueTopics(state), ...availableNpcVisits(state)].find((item) => item.id === topicId);
  if (!topic) return { ok: false, reason: 'Ce sujet de conversation n’est pas disponible.' };
  state.dialogue.seen.push(topic.id);
  state.dialogue.lastHour = absoluteHour(state);
  return { ok: true, topic, nodeId: 'start' };
}

export function dialogueReply(state, topicId, nodeId, replyId) {
  const topic = findTopic(topicId);
  const node = topic?.nodes?.[nodeId];
  const reply = node?.replies?.find((item) => item.id === replyId);
  if (!reply) return { ok: false, reason: 'Réplique inconnue.' };
  if (!state.dialogue?.seen?.includes(topicId)) return { ok: false, reason: 'Conversation non ouverte.' };
  const replyCheck = replyAvailability(state, reply);
  if (!replyCheck.available) return { ok: false, reason: replyCheck.reason };
  if (reply.costs) payCosts(state, reply.costs);
  applyEffects(state, reply.effects || {});
  applyRelations(state, reply.relation);
  if ((reply.effects?.ethics || 0) > 0) state.stats.compassionateActions += 1;
  if ((reply.effects?.ethics || 0) < 0) state.stats.coerciveActions += 1;
  if (reply.next && topic.nodes[reply.next]) return { ok: true, nextNode: reply.next, reply };
  state.stats.actions += 1;
  addLog(state, 'Conversation — ' + topic.title + ' : « ' + reply.text + ' »', 'action');
  const timeResult = advanceTime(state, DIALOGUE_RULES.time);
  checkMilestones(state);
  return { ok: true, closed: true, close: reply.close || '', reply, ...timeResult };
}

const LEGACY_KEYS = { research: [0, 30], ethics: [-10, 10], trust: [0, 10], empathy: [0, 10] };
export function sanitizeLegacy(input) {
  const out = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  for (const [key, [min, max]] of Object.entries(LEGACY_KEYS)) {
    const value = Number(input[key]);
    if (Number.isFinite(value) && value !== 0) out[key] = clamp(value, min, max);
  }
  return out;
}

// --- Acte II : les Jumeaux --------------------------------------------------

export function twinAlive(state) {
  return Boolean(state?.twin?.other && !state.twin.dead);
}

function withOther(state, fn, fallback) {
  if (!state?.twin?.other) return fallback;
  const active = state.creature;
  state.creature = state.twin.other;
  try { return fn(); } finally { state.creature = active; }
}

function twinPartSelection(state) {
  return Object.fromEntries(SLOT_DEFS.map((slot) => {
    const list = state.market?.[slot.id] || [];
    const chosen = list.findIndex((part) => part.id === state.selectedParts?.[slot.id]);
    const pick = list[(chosen + 1 + list.length) % list.length] || list[0];
    return [slot.id, pick?.id || null];
  }));
}

function createTwin(state, quality, name) {
  const partIds = twinPartSelection(state);
  const parts = SLOT_DEFS.map((slot) => (state.market[slot.id] || []).find((part) => part.id === partIds[slot.id])).filter(Boolean);
  const compatibility = calculateCompatibility(parts);
  const other = createCreature(parts, compatibility, quality, String(name || '').trim() || TWIN_RULES.defaultNames[1]);
  other.id = other.id + '-b';
  addLog(state, other.name + ' s’éveille sur la seconde table. Les deux sujets se regardent avant de vous regarder.', 'major');
  return { other, partIds, bond: 30, rivalry: 10, imitation: 0, attention: {}, dead: null, deadName: '' };
}

export function switchTwin(state) {
  if (!twinAlive(state)) return { ok: false, reason: 'Aucun second sujet disponible.' };
  if (state.pendingEvent) return { ok: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  const active = state.creature;
  state.creature = state.twin.other;
  state.twin.other = active;
  return { ok: true, creature: state.creature };
}

function noteAttention(state, amount = 1) {
  if (!twinAlive(state)) return;
  const id = state.creature.id;
  state.twin.attention[id] = (state.twin.attention[id] || 0) + amount;
}

const IMITABLE = ['strength', 'mobility', 'cognition', 'perception', 'obedience', 'empathy', 'aggression'];
function applyTwinImitation(state, effects) {
  noteAttention(state, 1);
  const share = TWIN_RULES.imitationShare * (1 + (state.twin.imitation || 0) / 200);
  const copied = {};
  for (const key of IMITABLE) if ((effects?.[key] || 0) > 0) copied['other:' + key] = effects[key] * share;
  if (Object.keys(copied).length) {
    applyEffects(state, copied);
    state.twin.imitation = clamp((state.twin.imitation || 0) + 1);
  }
}

function processTwinDay(state) {
  const a = state.twin.attention[state.creature.id] || 0;
  const b = state.twin.attention[state.twin.other.id] || 0;
  const total = a + b;
  if (total >= 3) {
    const gap = Math.abs(a - b) / total;
    if (gap > TWIN_RULES.jealousyGap) {
      const neglectedIsOther = a > b;
      const prefix = neglectedIsOther ? 'other:' : '';
      applyEffects(state, { [prefix + 'stress']: 8, [prefix + 'aggression']: 3, [prefix + 'trust']: -3, rivalry: 6 });
      const name = neglectedIsOther ? state.twin.other.name : state.creature.name;
      addLog(state, name + ' a été délaissé hier. La jalousie monte entre les jumeaux.', 'danger');
    } else {
      applyEffects(state, { bond: 3, rivalry: -2 });
    }
  }
  state.twin.attention = {};
}

function creatureDead(creature) {
  return creature.needs.tissue <= 0 || creature.needs.infection >= 100;
}

function resolveTwinDeaths(state) {
  if (!twinAlive(state)) return;
  const otherDead = creatureDead(state.twin.other);
  const activeDead = creatureDead(state.creature);
  if (otherDead && activeDead) return;
  if (activeDead) switchTwin(state);
  if (activeDead || otherDead) {
    state.twin.dead = state.twin.other.id;
    state.twin.deadName = state.twin.other.name;
    addLog(state, state.twin.other.name + ' est mort. ' + state.creature.name + ' reste seul, et ne quitte plus la table vide.', 'danger');
    applyEffects(state, { stress: 25, trust: -8, attachment: 6 });
  }
}

export function twinActionAvailability(state, actionOrId) {
  const action = typeof actionOrId === 'string' ? TWIN_ACTIONS.find((item) => item.id === actionOrId) : actionOrId;
  if (!action) return { available: false, reason: 'Action inconnue.' };
  if (!state.twin || (!action.solo && !twinAlive(state))) return { available: false, reason: 'Il faut deux sujets vivants.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (action.minDay && state.day < action.minDay) return { available: false, reason: 'Disponible à partir du jour ' + action.minDay + '.' };
  const usage = ensureDailyActionUsage(state);
  if ((usage.counts[action.id] || 0) >= 1) return { available: false, reason: 'Une fois par jour.' };
  if (!canAfford(state, action.costs)) return { available: false, reason: costReason(state, action.costs) };
  return { available: true, reason: '' };
}

export function performTwinAction(state, actionId) {
  const action = TWIN_ACTIONS.find((item) => item.id === actionId);
  const availability = twinActionAvailability(state, action);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, action.costs);
  const both = {};
  for (const [key, value] of Object.entries(action.effects)) { both[key] = value; if (!action.solo && twinAlive(state)) both['other:' + key] = value; }
  const applied = applyEffects(state, { ...both, ...(action.twin || {}), ...(action.ethics ? { ethics: action.ethics } : {}) });
  ensureDailyActionUsage(state).counts[action.id] = 1;
  state.stats.actions += 1;
  if ((action.ethics || 0) < 0) state.stats.coerciveActions += 1; else state.stats.compassionateActions += 1;
  addLog(state, action.solo ? action.title + '.' : action.title + ' — ' + state.creature.name + ' et ' + state.twin.other.name + '.', 'action');
  const timeResult = advanceTime(state, action.time);
  checkMilestones(state);
  return { ok: true, action, applied, ...timeResult };
}

function avg(state, group, key) {
  const a = Number(state.creature?.[group]?.[key] || 0);
  if (!twinAlive(state)) return a;
  return (a + Number(state.twin.other[group][key] || 0)) / 2;
}

function twinCampaignOptions(state) {
  const alive = twinAlive(state);
  const t = state.twin || {};
  const ethicsPos = Math.max(0, state.ethics); const ethicsNeg = Math.max(0, -state.ethics);
  const defs = [
    { id: 'twins_inseparable', score: (t.bond || 0) * 0.4 + avg(state, 'personality', 'trust') * 0.3 + avg(state, 'needs', 'tissue') * 0.15 + ethicsPos * 0.15, threshold: 46, needsBoth: true, reason: 'Lien fort entre les jumeaux, confiance et santé.' },
    { id: 'twins_choir', score: avg(state, 'attributes', 'empathy') * 0.3 + (t.bond || 0) * 0.3 + avg(state, 'attributes', 'cognition') * 0.25 + (100 - avg(state, 'needs', 'stress')) * 0.15, threshold: 44, needsBoth: true, reason: 'Empathie, cognition et lien : ils chantent ensemble.' },
    { id: 'twins_flight', score: avg(state, 'attributes', 'mobility') * 0.3 + avg(state, 'attributes', 'cognition') * 0.2 + (t.bond || 0) * 0.2 + (100 - state.suspicion) * 0.3, threshold: 46, needsBoth: true, reason: 'Autonomie à deux et faible exposition.' },
    { id: 'twins_conditioned', score: avg(state, 'attributes', 'obedience') * 0.4 + avg(state, 'attributes', 'strength') * 0.25 + ethicsNeg * 0.2 + (t.rivalry || 0) * 0.15, threshold: 42, reason: 'Obéissance et force obtenues par le conditionnement.' },
    { id: 'twins_report', score: state.research * 0.4 + (state.creature?.surgeryQuality || 0) * 0.2 + Number(state.stats.effectiveActions || 0) * 0.15 + ethicsNeg * 0.25, threshold: 38, reason: 'Étude comparative complète, valeur pour Asclépios.' },
    { id: 'twins_survivor', score: state.creature.personality.trust * 0.4 + state.creature.personality.attachment * 0.3 + state.creature.needs.tissue * 0.3, threshold: 0, needsDeath: true, reason: 'L’un des jumeaux est mort ; l’autre reste.' }
  ];
  const usable = defs.filter((d) => (!d.needsBoth || alive) && (!d.needsDeath || !alive));
  const qualified = usable.some((d) => d.score >= d.threshold);
  const fallbackId = qualified ? null : usable.reduce((best, d) => (d.score / (d.threshold || 1) > best.score / (best.threshold || 1) ? d : best), usable[0]).id;
  return defs.map((d) => {
    const allowed = usable.includes(d);
    const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
    return {
      ...clone(ENDINGS[d.id]), id: d.id, score: round(d.score, 1), available, fallback: d.id === fallbackId,
      reason: !allowed ? (d.needsBoth ? 'Exige deux sujets vivants.' : 'Exige la mort de l’un des jumeaux.') : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + ' Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie.' : d.reason + ' Score requis ' + d.threshold + ', actuel ' + round(d.score) + '.'
    };
  });
}

function sanitizeTwin(input, state) {
  if (!isRecord(input)) return null;
  const partIds = isRecord(input.partIds) ? Object.fromEntries(SLOT_DEFS.map((slot) => [slot.id, safeIdentifier(input.partIds[slot.id])])) : twinPartSelection(state);
  const other = sanitizeCreature(input.other, partIds, state.market);
  if (!other) return null;
  other.id = safeIdentifier(input.other?.id) || other.id + '-b';
  const attention = {};
  for (const [id, value] of Object.entries(isRecord(input.attention) ? input.attention : {})) {
    if ([state.creature.id, other.id].includes(id)) attention[id] = finiteInteger(value, 0, 0, 1000);
  }
  return {
    other, partIds,
    bond: round(finiteNumber(input.bond, 30, 0, 100), 1),
    rivalry: round(finiteNumber(input.rivalry, 10, 0, 100), 1),
    imitation: round(finiteNumber(input.imitation, 0, 0, 100), 1),
    attention,
    dead: input.dead ? other.id : null,
    deadName: safeText(input.deadName, '', 28)
  };
}

// --- Relations, drapeaux de campagne -----------------------------------------

export function relationOf(state, npc) {
  return Number(state.dialogue?.relations?.[npc] || 0);
}

function relationMet(state, requirements = {}) {
  return Object.entries(requirements).every(([npc, min]) => (min >= 0 ? relationOf(state, npc) >= min : relationOf(state, npc) <= min));
}

function applyRelations(state, deltas) {
  if (!deltas) return;
  state.dialogue ||= createDialogueState();
  state.dialogue.relations ||= {};
  for (const [npc, delta] of Object.entries(deltas)) state.dialogue.relations[npc] = clamp((state.dialogue.relations[npc] || 0) + delta, -100, 100);
}

const FLAG_KEYS = ['lazarusAlly', 'ilseAccepted', 'revenantsExist', 'haldenReborn', 'surgeon'];
function sanitizeFlags(input) {
  const out = {};
  if (isRecord(input)) for (const key of FLAG_KEYS) if (input[key] === true) out[key] = true;
  return out;
}

// --- Acte III : Surface (CHU de nuit) ---------------------------------------

export function createSurfaceState() {
  return { alert: 0, disguises: {}, visited: {}, incidents: 0 };
}

function sanitizeSurface(input) {
  const base = createSurfaceState();
  if (!isRecord(input)) return base;
  base.alert = round(finiteNumber(input.alert, 0, 0, 100), 1);
  base.incidents = finiteInteger(input.incidents, 0, 0, 1000);
  for (const id of Object.keys(DISGUISES)) { const wear = Number(input.disguises?.[id]); if (Number.isFinite(wear) && wear > 0) base.disguises[id] = clamp(wear); }
  for (const room of ROOMS) if (input.visited?.[room.id] === true) base.visited[room.id] = true;
  return base;
}

export function guardPositions(hour) {
  const h = ((Number(hour) % 24) + 24) % 24;
  return GUARDS.map((guard) => {
    let room = guard.route[guard.route.length - 1][1];
    for (const [start, id] of guard.route) if (h >= start) room = id;
    return { id: guard.id, name: guard.name, room };
  });
}

export function roomDistance(from, to) {
  if (from === to) return 0;
  const seen = new Set([from]); let frontier = [from]; let depth = 0;
  while (frontier.length) {
    depth += 1;
    const next = [];
    for (const id of frontier) for (const link of ROOMS.find((r) => r.id === id)?.links || []) {
      if (link === to) return depth;
      if (!seen.has(link)) { seen.add(link); next.push(link); }
    }
    frontier = next;
  }
  return Infinity;
}

export function surfaceForecast(state, roomId, options = {}) {
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room || room.base) return null;
  const travel = 0.5 + roomDistance('morgue', roomId) * 0.25;
  const arrival = (state.hour + travel) % 24;
  const guards = guardPositions(arrival);
  let detection = Number(room.risk || 0);
  for (const g of guards) {
    if (g.room === roomId) detection += g.id === 'sorel' ? 22 : 35;
    else if ((ROOMS.find((r) => r.id === roomId)?.links || []).includes(g.room)) detection += 10;
  }
  if (options.withSubject) detection += MORGUE_RULES.subjectDetection;
  const disguise = options.disguise && (state.surface?.disguises?.[options.disguise] || 0) > 0 ? DISGUISES[options.disguise] : null;
  if (disguise) detection *= disguise.factor;
  detection *= 1 + (state.surface?.alert || 0) / 200;
  return { room, travel: round(travel * 2, 2), arrival: round(arrival, 2), guards: guards.filter((g) => g.room === roomId), detection: round(clamp(detection), 0), disguise };
}

export function surfaceAvailability(state, roomId, options = {}) {
  if (state.act !== 3 || !state.surface) return { available: false, reason: 'Le plan de nuit n’existe qu’à l’acte III.' };
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room || room.base) return { available: false, reason: 'Destination inconnue.' };
  if (state.surface.visited[roomId]) return { available: false, reason: 'Déjà fouillée cette nuit.' };
  if (options.withSubject && state.creature.needs.fatigue >= 85) return { available: false, reason: 'Le sujet est trop épuisé.' };
  if (options.disguise && !(state.surface.disguises[options.disguise] > 0)) return { available: false, reason: 'Déguisement indisponible : passez par la buanderie.' };
  return { available: true, reason: '' };
}

export function surfaceVisit(state, roomId, options = {}) {
  const availability = surfaceAvailability(state, roomId, options);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const forecast = surfaceForecast(state, roomId, options);
  const room = forecast.room;
  const detected = stateRandom(state, 'surface:' + state.day + ':' + roomId) * 100 < forecast.detection;
  const rewards = {};
  for (const [key, range] of Object.entries(room.loot || {})) {
    const [min, max] = range;
    let amount = min + Math.floor(stateRandom(state, 'loot:' + roomId + ':' + key) * (max - min + 1));
    if (options.withSubject) amount = Math.round(amount * MORGUE_RULES.subjectLootBonus);
    if (detected) amount = Math.floor(amount / 2);
    if (amount > 0) rewards[key] = amount;
  }
  applyEffects(state, rewards);
  for (const id of room.disguises || []) if (!detected) state.surface.disguises[id] = 100;
  if (options.disguise && state.surface.disguises[options.disguise]) {
    state.surface.disguises[options.disguise] = clamp(state.surface.disguises[options.disguise] - MORGUE_RULES.disguiseWear);
    if (state.surface.disguises[options.disguise] <= 0) delete state.surface.disguises[options.disguise];
  }
  let incident = false;
  if (detected) {
    state.surface.alert = clamp(state.surface.alert + MORGUE_RULES.alertPerDetection);
    applyEffects(state, { suspicion: MORGUE_RULES.detectionSuspicion * difficultyProfile(state).suspicionMultiplier });
    if (state.surface.alert >= MORGUE_RULES.incidentThreshold) {
      incident = true;
      state.surface.alert = 40;
      state.surface.incidents += 1;
      applyEffects(state, { suspicion: MORGUE_RULES.incidentSuspicion });
      addLog(state, 'Incident de sécurité au CHU : la direction ouvre une enquête interne.', 'danger');
    }
  }
  if (options.withSubject) { applyEffects(state, { stress: detected ? 10 : 4, perception: 0.8, mobility: 0.6, trust: detected ? -2 : 1 }); noteAttention(state, 1); }
  state.surface.visited[roomId] = true;
  state.stats.actions += 1;
  if (!detected) state.stats.successfulMissions += 1; else state.stats.failedMissions += 1;
  addLog(state, room.label + (detected ? ' : repéré. ' : ' : passage discret. ') + (summarizeRewards(rewards) || 'Rien de récupérable') + '.', detected ? 'danger' : 'mission');
  const timeResult = advanceTime(state, forecast.travel);
  checkMilestones(state);
  return { ok: true, room, detected, incident, rewards, forecast, ...timeResult };
}

function morgueCampaignOptions(state) {
  const c = state.creature;
  const sorel = relationOf(state, 'sorel');
  const alert = state.surface?.alert || 0;
  const revealed = state.identity?.revealed?.length || 0;
  const ethicsPos = Math.max(0, state.ethics); const ethicsNeg = Math.max(0, -state.ethics);
  const defs = [
    { id: 'morgue_named', score: revealed * 5 + ethicsPos * 0.6 + c.personality.trust * 0.25 + c.attributes.empathy * 0.15, threshold: 45, reason: 'Donneurs identifiés, éthique et confiance.' },
    { id: 'morgue_accomplice', score: Math.max(0, sorel) * 0.6 + c.personality.trust * 0.2 + (100 - state.suspicion) * 0.2, threshold: 40, needs: sorel >= 20, lock: 'Exige une relation d’au moins 20 avec le Dr Sorel.', reason: 'Le Dr Sorel vous fait confiance.' },
    { id: 'morgue_drawer', score: state.research * 0.3 + c.attributes.obedience * 0.35 + ethicsNeg * 0.35, threshold: 38, reason: 'Obéissance, recherche et méthodes froides.' },
    { id: 'morgue_roof', score: c.attributes.mobility * 0.3 + c.attributes.cognition * 0.2 + c.attributes.perception * 0.2 + (100 - alert) * 0.3, threshold: 46, reason: 'Autonomie et faible alerte dans l’hôpital.' },
    { id: 'morgue_revenants', score: c.personality.trust * 0.3 + c.attributes.empathy * 0.3 + Math.max(0, relationOf(state, 'lazarus')) * 0.8 + c.attributes.cognition * 0.1, threshold: 40, needs: Boolean(state.flags?.lazarusAlly) && relationOf(state, 'lazarus') > 0, lock: 'Exige le retour de Lazarus (fin bienveillante de l’acte I) et son alliance.', reason: 'Lazarus et les Revenants libres.' },
    { id: 'morgue_denounced', score: Math.max(0, -sorel) * 0.8 + state.suspicion * 0.3, threshold: 40, reason: 'Le Dr Sorel s’est retournée contre vous.' }
  ];
  const usable = defs.filter((d) => d.needs !== false);
  const qualified = usable.some((d) => d.score >= d.threshold && d.id !== 'morgue_denounced');
  const pool = usable.filter((d) => d.id !== 'morgue_denounced');
  const fallbackId = qualified ? null : pool.reduce((best, d) => (d.score / d.threshold > best.score / best.threshold ? d : best), pool[0]).id;
  return defs.map((d) => {
    const allowed = d.needs !== false;
    const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
    return { ...clone(ENDINGS[d.id]), id: d.id, score: round(d.score, 1), available, fallback: d.id === fallbackId,
      reason: !allowed ? d.lock : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + ' Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie.' : d.reason + ' Score requis ' + d.threshold + ', actuel ' + round(d.score) + '.' };
  });
}

// --- Acte IV : la Ferme, en hiver --------------------------------------------

export function createFarmState() {
  return { visited: {}, murders: 0, animal: 0, wood: false };
}

function sanitizeFarm(input) {
  const base = createFarmState();
  if (!isRecord(input)) return base;
  base.murders = finiteInteger(input.murders, 0, 0, 100);
  base.animal = finiteInteger(input.animal, 0, 0, 100);
  base.wood = input.wood === true;
  for (const src of SOURCES) if (input.visited?.[src.id] === true) base.visited[src.id] = true;
  return base;
}

export function sourceForecast(state, sourceId, options = {}) {
  const src = SOURCES.find((s) => s.id === sourceId);
  if (!src || !state.creature) return null;
  let success = 100 - src.risk * difficultyProfile(state).suspicionMultiplier;
  if (options.withSubject) success += (getStatValue(state, src.subjectSkill || 'strength') - 30) * 0.3 - 6;
  return { source: src, success: round(clamp(success, 5, 98), 0), time: src.time };
}

export function sourceAvailability(state, sourceId, options = {}) {
  if (state.act !== 4 || !state.farm) return { available: false, reason: 'Les sources n’existent qu’à l’acte IV.' };
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  const src = SOURCES.find((s) => s.id === sourceId);
  if (!src) return { available: false, reason: 'Source inconnue.' };
  if (src.minDay && state.day < src.minDay) return { available: false, reason: 'Disponible à partir du jour ' + src.minDay + '.' };
  if (state.farm.visited[src.id]) return { available: false, reason: 'Déjà fait aujourd’hui.' };
  if (options.withSubject && state.creature.needs.fatigue >= 85) return { available: false, reason: 'Le sujet est trop épuisé.' };
  if (!canAfford(state, src.costs)) return { available: false, reason: costReason(state, src.costs) };
  return { available: true, reason: '' };
}

export function visitSource(state, sourceId, options = {}) {
  const availability = sourceAvailability(state, sourceId, options);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const forecast = sourceForecast(state, sourceId, options);
  const src = forecast.source;
  payCosts(state, src.costs);
  const success = stateRandom(state, 'source:' + state.day + ':' + src.id) * 100 < forecast.success;
  const rewards = {};
  for (const [key, [min, max]] of Object.entries(src.rewards)) {
    let amount = min + Math.floor(stateRandom(state, 'src-loot:' + src.id + ':' + key) * (max - min + 1));
    if (options.withSubject) amount = Math.round(amount * 1.3);
    if (!success) amount = Math.floor(amount / 2);
    if (amount > 0) rewards[key] = amount;
  }
  applyEffects(state, rewards);
  const fallout = { suspicion: (src.suspicion || 0) * (success ? 1 : 1.75) * difficultyProfile(state).suspicionMultiplier };
  if (src.ethics) fallout.ethics = src.ethics;
  applyEffects(state, fallout);
  if (src.murder) { state.farm.murders += 1; state.stats.coerciveActions += 2; }
  if ((src.tags || []).includes('animal')) { state.farm.animal += 1; applyEffects(state, { aggression: 1.5 }); }
  if (options.withSubject) applyEffects(state, { stress: success ? 4 : 10, strength: 0.6, perception: 0.6, trust: success ? 1 : -2, ...(src.murder ? { aggression: 6, empathy: -3, fear: 4 } : {}) });
  state.farm.visited[src.id] = true;
  state.stats.actions += 1;
  if (success) state.stats.successfulMissions += 1; else state.stats.failedMissions += 1;
  addLog(state, src.title + (success ? ' : retour sans encombre. ' : ' : ça a mal tourné. ') + (summarizeRewards(rewards) || 'Rien de récupérable') + '.', success ? 'mission' : 'danger');
  const timeResult = advanceTime(state, src.time);
  checkMilestones(state);
  return { ok: true, source: src, success, rewards, ...timeResult };
}

export function woodAvailability(state) {
  if (state.act !== 4 || !state.farm) return { available: false, reason: 'Uniquement à l’acte IV.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.farm.wood) return { available: false, reason: 'Le bois est déjà coupé pour aujourd’hui.' };
  return { available: true, reason: '' };
}

export function chopWood(state, withSubject = false) {
  const availability = woodAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  applyEffects(state, { power: FARM_RULES.woodPower + (withSubject ? 8 : 0) });
  if (withSubject) applyEffects(state, { strength: 1, fatigue: 18, stress: -3, trust: 1 });
  state.farm.wood = true;
  addLog(state, withSubject ? 'Bois coupé avec le sujet. Il manie la hache avec une précision inquiétante.' : 'Bois coupé pour la nuit.', 'action');
  const timeResult = advanceTime(state, FARM_RULES.woodTime);
  return { ok: true, ...timeResult };
}

function farmCampaignOptions(state) {
  const c = state.creature;
  const elise = relationOf(state, 'elise');
  const farm = state.farm || createFarmState();
  const ethicsPos = Math.max(0, state.ethics); const ethicsNeg = Math.max(0, -state.ethics);
  const defs = [
    { id: 'farm_refuge', score: c.personality.trust * 0.3 + c.personality.attachment * 0.2 + (100 - state.suspicion) * 0.25 + ethicsPos * 0.25, threshold: 44, reason: 'Confiance, discrétion et méthodes bienveillantes.' },
    { id: 'farm_elise', score: Math.max(0, elise) * 0.6 + c.attributes.empathy * 0.2 + c.attributes.mobility * 0.2, threshold: 40, needs: elise >= 25, lock: 'Exige une relation d’au moins 25 avec Élise.', reason: 'Élise et le sujet se sont choisis.' },
    { id: 'farm_transfer', score: 60, threshold: 0, needs: Boolean(state.flags?.ilseAccepted), lock: 'Exige d’avoir accepté la demande d’Ilse Halden.', reason: 'Le transfert a eu lieu.' },
    { id: 'farm_beast', score: farm.animal * 6 + c.personality.aggression * 0.5 + c.attributes.strength * 0.15, threshold: 58, needs: farm.animal >= 5 && c.personality.aggression >= 45, lock: 'Exige au moins cinq apports de tissus animaux et une agressivité de 45.', reason: 'Tissus animaux et agressivité.' },
    { id: 'farm_cemetery', score: state.research * 0.3 + ethicsNeg * 0.4 + farm.murders * 15, threshold: 38, reason: 'Recherche, profanations et méthodes extrêmes.' },
    { id: 'farm_gendarmes', score: Math.max(0, -elise) * 0.7 + state.suspicion * 0.4, threshold: 45, reason: 'Élise s’est retournée contre vous, ou le canton sait.' }
  ];
  const pool = defs.filter((d) => d.needs !== false && d.id !== 'farm_gendarmes');
  const qualified = pool.some((d) => d.score >= d.threshold);
  const fallbackId = qualified ? null : pool.reduce((best, d) => (d.score / (d.threshold || 1) > best.score / (best.threshold || 1) ? d : best), pool[0]).id;
  return defs.map((d) => {
    const allowed = d.needs !== false;
    const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
    return { ...clone(ENDINGS[d.id]), id: d.id, score: round(d.score, 1), available, fallback: d.id === fallbackId,
      reason: !allowed ? d.lock : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + ' Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie.' : d.reason + ' Score requis ' + d.threshold + ', actuel ' + round(d.score) + '.' };
  });
}

// --- Acte V : le Caisson, fins de campagne -----------------------------------

export function flagActive(state, flag) {
  return Boolean(state.flags?.[flag] || state.caisson?.tapes?.includes(flag));
}

export function createCaissonState() {
  return { tapes: [], tapeDay: -1, negotiated: false };
}

function sanitizeCaisson(input) {
  const base = createCaissonState();
  if (!isRecord(input)) return base;
  const ids = TAPES.map((t) => t.id);
  base.tapes = ids.filter((id) => Array.isArray(input.tapes) && input.tapes.includes(id)).slice(0, ids.length);
  base.tapeDay = finiteInteger(input.tapeDay, -1, -1, 10000);
  base.negotiated = input.negotiated === true;
  return base;
}

export function tapeAvailability(state) {
  if (state.act !== 5 || !state.caisson) return { available: false, reason: 'Uniquement à l’acte V.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.caisson.tapes.length >= TAPES.length) return { available: false, reason: 'Toutes les bandes ont été écoutées.' };
  if (state.caisson.tapeDay === state.day) return { available: false, reason: 'Une bande par jour : L-7 a besoin de temps pour encaisser.' };
  return { available: true, reason: '' };
}

export function listenTape(state) {
  const availability = tapeAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const tape = TAPES[state.caisson.tapes.length];
  applyEffects(state, tape.effects);
  state.caisson.tapes.push(tape.id);
  if (tape.id === 'tape2') findArchive(state, 'a07');
  if (tape.id === 'tape4') findArchive(state, 'a08');
  state.caisson.tapeDay = state.day;
  state.stats.actions += 1;
  addLog(state, tape.title + ' — ' + tape.text, 'event');
  const timeResult = advanceTime(state, CAISSON_RULES.tapeTime);
  checkMilestones(state);
  return { ok: true, tape, ...timeResult };
}

export function negotiationAvailability(state, factionId) {
  if (state.act !== 5 || !state.caisson) return { available: false, reason: 'Uniquement à l’acte V.' };
  const faction = FACTIONS[factionId];
  if (!faction) return { available: false, reason: 'Faction inconnue.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.caisson.negotiated) return { available: false, reason: 'Une seule négociation par jour.' };
  if (faction.requiresFlag && !flagActive(state, faction.requiresFlag)) return { available: false, reason: 'Ces interlocuteurs n’existent pas dans votre campagne.' };
  if (faction.requiresEthics != null && state.ethics < faction.requiresEthics) return { available: false, reason: 'Ils refusent de traiter avec vous : votre éthique est trop basse.' };
  const costs = Object.fromEntries(Object.entries(faction.effects).filter(([k, v]) => v < 0 && INVENTORY_KEYS.has(k)).map(([k, v]) => [k, -v]));
  if (!canAfford(state, costs)) return { available: false, reason: costReason(state, costs) };
  return { available: true, reason: '' };
}

export function negotiate(state, factionId) {
  const availability = negotiationAvailability(state, factionId);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const faction = FACTIONS[factionId];
  applyEffects(state, faction.effects);
  applyRelations(state, { [factionId]: faction.standing });
  state.caisson.negotiated = true;
  state.stats.actions += 1;
  if ((faction.effects.ethics || 0) < 0) state.stats.coerciveActions += 1;
  if ((faction.effects.ethics || 0) > 0) state.stats.compassionateActions += 1;
  addLog(state, faction.name + ' — ' + faction.offer + '.', 'action');
  const timeResult = advanceTime(state, CAISSON_RULES.negotiationTime);
  return { ok: true, faction, ...timeResult };
}

function caissonCampaignOptions(state) {
  const c = state.creature;
  const rel = (k) => relationOf(state, k);
  const ethicsPos = Math.max(0, state.ethics); const ethicsNeg = Math.max(0, -state.ethics);
  const tapes = state.caisson?.tapes?.length || 0;
  const revealed = state.identity?.revealed?.length || 0;
  const defs = [
    { id: 'campaign_registry', score: Math.max(0, rel('watchers')) * 0.5 + ethicsPos * 0.5 + revealed * 3 + tapes * 2, threshold: 45, reason: 'Les Veilleurs, l’éthique et les noms rendus.' },
    { id: 'campaign_city', score: Math.max(0, rel('revenants')) * 0.6 + c.personality.trust * 0.3 + c.attributes.empathy * 0.1, threshold: 40, needs: flagActive(state, 'revenantsExist'), lock: 'Exige que des revenants libres existent dans votre campagne.', reason: 'Les Revenants libres vous suivent.' },
    { id: 'campaign_asclepios', score: Math.max(0, rel('asclepios')) * 0.6 + state.credits / 25 + ethicsNeg * 0.3, threshold: 45, reason: 'Asclépios, l’argent et les compromis.' },
    { id: 'campaign_halden', score: 55, threshold: 0, needs: flagActive(state, 'haldenReborn'), lock: 'Exige qu’Ilse Halden ait été transférée à l’acte IV.', reason: 'Ilse Halden vit, dans un autre corps.' },
    { id: 'campaign_l7', score: c.personality.trust * 0.35 + c.attributes.empathy * 0.25 + tapes * 6 + ethicsPos * 0.2, threshold: 50, reason: 'Confiance, empathie et mémoire retrouvée de L-7.' },
    { id: 'campaign_surgeon', score: 70, threshold: 0, needs: flagActive(state, 'surgeon'), lock: 'Exige au moins ' + CAISSON_RULES.surgeonMurders + ' meurtres au cours de la campagne.', reason: 'Vous avez tué pour obtenir des corps.' },
    { id: 'campaign_valmy', score: state.suspicion * 0.6 + Math.max(0, -rel('hermes')) * 0.4, threshold: 55, reason: 'Hermès a perdu patience.' }
  ];
  const pool = defs.filter((d) => d.needs !== false && d.id !== 'campaign_valmy');
  const qualified = pool.some((d) => d.score >= d.threshold);
  const fallbackId = qualified ? null : pool.reduce((best, d) => (d.score / (d.threshold || 1) > best.score / (best.threshold || 1) ? d : best), pool[0]).id;
  return defs.map((d) => {
    const allowed = d.needs !== false;
    const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
    return { ...clone(ENDINGS[d.id]), id: d.id, score: round(d.score, 1), available, fallback: d.id === fallbackId,
      reason: !allowed ? d.lock : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + ' Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie.' : d.reason + ' Score requis ' + d.threshold + ', actuel ' + round(d.score) + '.' };
  });
}

// --- Mode Générations (acte 6) -------------------------------------------------

function withCreature(state, creature, fn) {
  const active = state.creature;
  state.creature = creature;
  try { return fn(); } finally { state.creature = active; }
}

export function seasonIndex(state) {
  return Math.floor((Math.max(1, state.day) - 1) / GEN_RULES.seasonLength) + 1;
}

function pickObjectives(state) {
  const pool = SEASON_OBJECTIVES.map((o) => o.id);
  const picked = [];
  while (picked.length < 3 && pool.length) picked.push(pool.splice(Math.floor(stateRandom(state, 'objective:' + picked.length) * pool.length), 1)[0]);
  return picked;
}

function createCommunity(state) {
  const community = { members: [], roles: {}, rooms: { ...GEN_RULES.startingRooms }, culture: {}, memorial: [], born: 1, repairDay: -1, season: { index: 1, objectives: [], progress: { membersAdded: 0, roomsBuilt: 0, deaths: 0 } } };
  state.community = community;
  community.season.objectives = pickObjectives(state);
  return community;
}

function copyGenFields(target, input) {
  if (!target || !isRecord(input)) return;
  const id = safeIdentifier(input.id); if (id) target.id = id;
  target.genBorn = finiteInteger(input.genBorn, 1, 0, 100000);
  target.maxTissue = round(finiteNumber(input.maxTissue, 100, 10, 100), 1);
}

function sanitizeFreeCreature(input) {
  if (!isRecord(input)) return null;
  const creature = createCreature([], finiteNumber(input.compatibility, 60, 0, 100), finiteNumber(input.surgeryQuality, 60, 0, 100), safeText(input.name, 'Sujet', 28));
  creature.needs = sanitizeStatBlock(input.needs, creature.needs);
  creature.attributes = sanitizeStatBlock(input.attributes, creature.attributes);
  creature.personality = sanitizeStatBlock(input.personality, creature.personality);
  creature.metabolism = { nutritionDrain: round(finiteNumber(input.metabolism?.nutritionDrain, 2.15, 0.1, 10), 3), hydrationDrain: round(finiteNumber(input.metabolism?.hydrationDrain, 2.45, 0.1, 10), 3) };
  creature.parts = [];
  copyGenFields(creature, input);
  return creature;
}

function sanitizeCommunity(input, state) {
  const base = { members: [], roles: {}, rooms: {}, culture: {}, memorial: [], born: 1, repairDay: -1, season: { index: seasonIndex(state), objectives: [], progress: { membersAdded: 0, roomsBuilt: 0, deaths: 0 } } };
  if (!isRecord(input)) { base.season.objectives = pickObjectives(state); return base; }
  base.members = (Array.isArray(input.members) ? input.members : []).slice(0, GEN_RULES.maxMembers - 1).map(sanitizeFreeCreature).filter(Boolean);
  const ids = new Set([state.creature.id, ...base.members.map((m) => m.id)]);
  for (const [id, role] of Object.entries(isRecord(input.roles) ? input.roles : {})) if (ids.has(id) && Object.hasOwn(ROLES, role)) base.roles[id] = role;
  for (const room of ROOMS_GEN) { const lv = finiteInteger(input.rooms?.[room.id], 0, 0, room.max); if (lv) base.rooms[room.id] = lv; }
  for (const key of ['strength', 'mobility', 'cognition', 'perception', 'obedience', 'empathy']) { const v = finiteNumber(input.culture?.[key], 0, 0, GEN_RULES.cultureCap); if (v) base.culture[key] = round(v, 1); }
  base.memorial = (Array.isArray(input.memorial) ? input.memorial : []).slice(-50).filter(isRecord).map((m) => ({ name: safeText(m.name, 'Sujet', 28), day: finiteInteger(m.day, 0, 0, 100000), age: finiteInteger(m.age, 0, 0, 100000), cause: safeText(m.cause, '', 60) }));
  base.born = finiteInteger(input.born, 1, 1, 10000);
  base.repairDay = finiteInteger(input.repairDay, -1, -1, 100000);
  const season = isRecord(input.season) ? input.season : {};
  base.season.index = finiteInteger(season.index, seasonIndex(state), 1, 10000);
  base.season.objectives = (Array.isArray(season.objectives) ? season.objectives : []).filter((id) => SEASON_OBJECTIVES.some((o) => o.id === id)).slice(0, 3);
  if (!base.season.objectives.length) base.season.objectives = pickObjectives(state);
  for (const k of ['membersAdded', 'roomsBuilt', 'deaths']) base.season.progress[k] = finiteInteger(season.progress?.[k], 0, 0, 1000);
  return base;
}

export function communityMembers(state) {
  if (!state.community || !state.creature) return [];
  return [state.creature, ...state.community.members];
}

export function communityCapacity(state) {
  return Math.min(GEN_RULES.maxMembers, GEN_RULES.baseCapacity + 2 * (state.community?.rooms?.dorm || 0));
}

export function addCulture(state, delta) {
  const c = state.community; if (!c) return;
  const mult = c.rooms.classroom ? 2 : 1;
  for (const [k, v] of Object.entries(delta)) c.culture[k] = round(clamp((c.culture[k] || 0) + v * mult, 0, GEN_RULES.cultureCap), 1);
}

export function setActiveMember(state, memberId) {
  const c = state.community;
  if (!c) return { ok: false, reason: 'Uniquement en mode Générations.' };
  if (state.pendingEvent) return { ok: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  const index = c.members.findIndex((m) => m.id === memberId);
  if (index < 0) return { ok: false, reason: 'Membre introuvable.' };
  const next = c.members[index];
  c.members[index] = state.creature;
  state.creature = next;
  return { ok: true, creature: next };
}

export function setRole(state, memberId, role) {
  const c = state.community;
  if (!c || !Object.hasOwn(ROLES, role)) return { ok: false, reason: 'Rôle inconnu.' };
  if (!communityMembers(state).some((m) => m.id === memberId)) return { ok: false, reason: 'Membre introuvable.' };
  if (role === 'none') delete c.roles[memberId]; else c.roles[memberId] = role;
  return { ok: true };
}

export function roomAvailability(state, roomId) {
  const c = state.community;
  const room = ROOMS_GEN.find((x) => x.id === roomId);
  if (!c || !room) return { available: false, reason: 'Salle inconnue.' };
  const level = c.rooms[room.id] || 0;
  if (level >= room.max) return { available: false, reason: 'Niveau maximal atteint.', level };
  const cost = room.costs[level];
  if (!canAfford(state, cost)) return { available: false, reason: costReason(state, cost), level, cost };
  return { available: true, reason: '', level, cost };
}

export function buildRoom(state, roomId) {
  const availability = roomAvailability(state, roomId);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, availability.cost);
  const room = ROOMS_GEN.find((x) => x.id === roomId);
  state.community.rooms[room.id] = availability.level + 1;
  state.community.season.progress.roomsBuilt += 1;
  addLog(state, room.title + ' construite — niveau ' + state.community.rooms[room.id] + '.', 'upgrade');
  return { ok: true, room, level: state.community.rooms[room.id] };
}

export function newMemberAvailability(state) {
  const c = state.community;
  if (!c) return { available: false, reason: 'Uniquement en mode Générations.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (!c.rooms.surgery) return { available: false, reason: 'Construisez d’abord un bloc opératoire.' };
  if (communityMembers(state).length >= communityCapacity(state)) return { available: false, reason: 'Plus de place : agrandissez le dortoir.' };
  if (!canAfford(state, GEN_RULES.newSubjectCost)) return { available: false, reason: costReason(state, GEN_RULES.newSubjectCost) };
  return { available: true, reason: '' };
}

export function addMember(state, name) {
  const availability = newMemberAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, GEN_RULES.newSubjectCost);
  const c = state.community;
  c.born += 1;
  const market = generatePartMarket(state.seed + ':gen:' + c.born, Infinity);
  const parts = SLOT_DEFS.map((slot) => { const list = market[slot.id] || []; return list[Math.floor(stateRandom(state, 'gen-part:' + c.born + slot.id) * list.length)]; }).filter(Boolean);
  const compatibility = calculateCompatibility(parts);
  const quality = clamp(55 + 8 * (c.rooms.surgery || 0) + stateRandom(state, 'gen-q:' + c.born) * 15);
  const creature = createCreature(parts, compatibility, quality, String(name || '').trim() || ('Sujet ' + c.born));
  creature.id = creature.id + '-g' + c.born;
  creature.genBorn = state.day;
  creature.maxTissue = 100;
  for (const [k, v] of Object.entries(c.culture)) creature.attributes[k] = clamp((creature.attributes[k] || 0) + v);
  c.members.push(creature);
  c.season.progress.membersAdded += 1;
  state.stats.actions += 1;
  addLog(state, creature.name + ' rejoint la communauté. La culture du laboratoire lui est transmise dès l’éveil.', 'major');
  const timeResult = advanceTime(state, GEN_RULES.newSubjectTime);
  return { ok: true, creature, ...timeResult };
}

export function repairAvailability(state, memberId) {
  const c = state.community;
  if (!c?.rooms?.workshop) return { available: false, reason: 'Construisez l’atelier de prothèses.' };
  if (c.repairDay === state.day) return { available: false, reason: 'Une réparation par jour.' };
  const m = communityMembers(state).find((x) => x.id === memberId);
  if (!m) return { available: false, reason: 'Membre introuvable.' };
  if ((m.maxTissue ?? 100) >= 100) return { available: false, reason: 'Aucune usure à réparer.' };
  if (!canAfford(state, { scrap: 3, research: 5 })) return { available: false, reason: costReason(state, { scrap: 3, research: 5 }) };
  return { available: true, reason: '' };
}

export function repairMember(state, memberId) {
  const availability = repairAvailability(state, memberId);
  if (!availability.available) return { ok: false, reason: availability.reason };
  payCosts(state, { scrap: 3, research: 5 });
  const m = communityMembers(state).find((x) => x.id === memberId);
  m.maxTissue = clamp((m.maxTissue ?? 100) + 10, 10, 100);
  state.community.repairDay = state.day;
  addLog(state, m.name + ' : prothèse posée. Intégrité maximale ' + Math.round(m.maxTissue) + ' %.', 'action');
  return { ok: true, member: m };
}

function memberAge(state, m) { return Math.max(0, state.day - (m.genBorn ?? 1)); }

function processCommunityDay(state) {
  const c = state.community;
  const all = communityMembers(state);
  const rooms = c.rooms;
  const daily = {};
  if (rooms.greenhouse) daily.nutrients = rooms.greenhouse;
  if (rooms.cistern) daily.hydrationPacks = rooms.cistern;
  if (rooms.radio) daily.suspicion = -1;
  if (rooms.infirmary) daily.antiseptic = 1;
  if (Object.keys(daily).length) applyEffects(state, daily);
  for (const m of all) {
    withCreature(state, m, () => {
      const fx = {};
      if (rooms.infirmary) fx.infection = -3;
      if (rooms.music) fx.stress = -3;
      if (rooms.library) fx.cognition = 0.4;
      if (Object.keys(fx).length) applyEffects(state, fx);
      const age = memberAge(state, m);
      if (age >= GEN_RULES.agingStartDay && state.day % 7 === 0) m.maxTissue = clamp((m.maxTissue ?? 100) - GEN_RULES.agingPerWeek * (rooms.stasis ? 0.5 : 1), 10, 100);
      if (m.needs.tissue > (m.maxTissue ?? 100)) m.needs.tissue = m.maxTissue;
    });
    const role = c.roles[m.id];
    if (role === 'carer') for (const other of all) if (other !== m) withCreature(state, other, () => applyEffects(state, { tissue: 2, infection: -2 }));
    if (role === 'guard') applyEffects(state, { suspicion: -1 });
    if (role === 'scout') withCreature(state, m, () => applyEffects(state, { fatigue: 5 }));
    if (role === 'teacher') {
      const best = ['strength', 'mobility', 'cognition', 'perception', 'empathy'].reduce((a, k) => (m.attributes[k] > m.attributes[a] ? k : a), 'cognition');
      addCulture(state, { [best]: 0.5 });
    }
  }
  const index = seasonIndex(state);
  if (index > c.season.index) closeSeason(state, index);
}

function objectiveMet(state, objective) {
  const c = state.community; const all = communityMembers(state);
  const avg = (group, key) => all.reduce((s, m) => s + m[group][key], 0) / Math.max(1, all.length);
  switch (objective.test) {
    case 'membersAdded': return c.season.progress.membersAdded >= objective.target;
    case 'suspicionBelow': return state.suspicion < objective.target;
    case 'roomsBuilt': return c.season.progress.roomsBuilt >= objective.target;
    case 'avgCognition': return avg('attributes', 'cognition') >= objective.target;
    case 'avgTrust': return avg('personality', 'trust') >= objective.target;
    case 'noDeaths': return c.season.progress.deaths === 0;
    case 'cultureTotal': return Object.values(c.culture).reduce((a, b) => a + b, 0) >= objective.target;
    case 'credits': return state.credits >= objective.target;
    default: return false;
  }
}

export function seasonStatus(state) {
  const c = state.community; if (!c) return [];
  return c.season.objectives.map((id) => { const o = SEASON_OBJECTIVES.find((x) => x.id === id); return { ...o, met: objectiveMet(state, o) }; });
}

function closeSeason(state, nextIndex) {
  const c = state.community;
  const results = seasonStatus(state);
  let met = 0;
  for (const o of results) if (o.met) { met += 1; applyEffects(state, o.reward); }
  addLog(state, 'Fin de la saison ' + c.season.index + ' : ' + met + '/' + results.length + ' objectifs atteints.', met ? 'milestone' : 'day');
  // Une saison passe : la ville oublie un peu (bac à sable durable).
  applyEffects(state, { suspicion: -GEN_RULES.seasonSuspicionRelief });
  c.season = { index: nextIndex, objectives: [], progress: { membersAdded: 0, roomsBuilt: 0, deaths: 0 } };
  c.season.objectives = pickObjectives(state);
  state.eventsSeen = state.eventsSeen.filter((id) => id === 'gen_burial');
}

function buryMember(state, m, cause) {
  const c = state.community;
  c.memorial.push({ name: m.name, day: state.day, age: memberAge(state, m), cause });
  c.season.progress.deaths += 1;
  delete c.roles[m.id];
  addLog(state, m.name + ' est mort (' + cause + '). Son nom entre dans l’ossuaire.', 'danger');
}

function resolveCommunityDeaths(state) {
  const c = state.community;
  const dead = (m) => m.needs.tissue <= 0 || m.needs.infection >= 100;
  for (const m of [...c.members]) if (dead(m)) { c.members = c.members.filter((x) => x !== m); buryMember(state, m, 'effondrement'); }
  if (dead(state.creature) && c.members.length) {
    const old = state.creature;
    state.creature = c.members.shift();
    buryMember(state, old, 'effondrement');
  }
}

function killOldest(state) {
  const c = state.community;
  const all = communityMembers(state);
  if (all.length < 2) return;
  const oldest = all.reduce((a, m) => (memberAge(state, m) > memberAge(state, a) ? m : a), all[0]);
  if (oldest === state.creature) { state.creature = c.members.shift(); } else c.members = c.members.filter((x) => x !== oldest);
  buryMember(state, oldest, 'à sa demande');
}

export function endLineage(state) {
  if (!state.community) return { ok: false, reason: 'Uniquement en mode Générations.' };
  if (state.day < GEN_RULES.seasonLength) return { ok: false, reason: 'Terminez au moins une saison avant de clore la lignée.' };
  state.ending = { id: 'generations_legacy', ...clone(ENDINGS.generations_legacy), day: state.day, hour: state.hour };
  state.phase = 'ending';
  state.pendingEvent = null;
  addLog(state, ENDINGS.generations_legacy.title, 'major');
  return { ok: true, ending: state.ending };
}

// --- Arbre de savoir ------------------------------------------------------------

const KNOWLEDGE_IDS = new Set(KNOWLEDGE_NODES.map((n) => n.id));
export function sanitizeKnowledge(input) {
  return [...new Set((Array.isArray(input) ? input : []).filter((id) => KNOWLEDGE_IDS.has(id)))];
}

export function knowledgeEffect(state, key) {
  let value = null;
  for (const id of state.knowledge || []) {
    const fx = KNOWLEDGE_NODES.find((n) => n.id === id)?.effect || {};
    if (!(key in fx)) continue;
    const v = fx[key];
    if (typeof v === 'object') value = { ...(value || {}), ...v };
    else if (['decay', 'missionSuspicion', 'graftRejection'].includes(key)) value = (value ?? 1) * v;
    else value = (value ?? 0) + v;
  }
  return value;
}

// --- Archives -------------------------------------------------------------------

export function findArchive(state, id) {
  state.archivesFound ||= [];
  const candidates = ARCHIVES.map((a) => a.id).filter((a) => !state.archivesFound.includes(a));
  const target = id && !state.archivesFound.includes(id) ? id : (!id && candidates.length ? candidates[Math.floor(stateRandom(state, 'archive:' + candidates.length) * candidates.length)] : null);
  if (!target) return null;
  state.archivesFound.push(target);
  const archive = ARCHIVES.find((a) => a.id === target);
  addLog(state, 'Archive LAZARE trouvée : ' + archive.title + '.', 'milestone');
  return archive;
}

// --- Toucher ------------------------------------------------------------------------

export function touchAvailability(state, slotId, mode) {
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (!SLOT_DEFS.some((s) => s.id === slotId)) return { available: false, reason: 'Zone inconnue.' };
  const def = TOUCH_MODES[mode];
  if (!def) return { available: false, reason: 'Geste inconnu.' };
  if (state.touch?.day === state.day && state.touch.done.includes(slotId)) return { available: false, reason: 'Déjà touché aujourd’hui.' };
  if (def.costs && !canAfford(state, def.costs)) return { available: false, reason: costReason(state, def.costs) };
  return { available: true, reason: '' };
}

export function touchBody(state, slotId, mode) {
  const availability = touchAvailability(state, slotId, mode);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const def = TOUCH_MODES[mode];
  if (def.costs) payCosts(state, def.costs);
  const effects = applyEffects(state, def.effects);
  if (state.touch?.day !== state.day) state.touch = { day: state.day, done: [] };
  state.touch.done.push(slotId);
  const memory = state.identity?.revealed?.includes(slotId) ? DONOR_FRAGMENTS[slotId]?.memory : '';
  if ((def.effects.trust || 0) > 0) state.stats.compassionateActions += 1;
  const timeResult = advanceTime(state, 0.25);
  return { ok: true, mode: def, reaction: TOUCH_SLOT_REACTIONS[slotId], memory, effects, ...timeResult };
}

// --- Crises (QTE) ----------------------------------------------------------------

export function crisisAvailability(state) {
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  const c = state.creature;
  if (c.needs.stress < CRISIS_RULES.minStress && c.personality.aggression < CRISIS_RULES.minAggression) return { available: false, reason: 'Aucune crise en cours (stress ' + CRISIS_RULES.minStress + ' ou agressivité ' + CRISIS_RULES.minAggression + ' requis).' };
  return { available: true, reason: '' };
}

export function crisisSequence(state) {
  const steps = Math.max(3, CRISIS_RULES.steps + (knowledgeEffect(state, 'crisisSteps') || 0));
  return Array.from({ length: steps }, (_, i) => ({ key: CRISIS_RULES.keys[Math.floor(stateRandom(state, 'crisis-key:' + i) * CRISIS_RULES.keys.length)], prompt: CRISIS_PROMPTS[Math.floor(stateRandom(state, 'crisis-prompt:' + i) * CRISIS_PROMPTS.length)] }));
}

export function resolveCrisis(state, hits, total) {
  const availability = crisisAvailability(state);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const ratio = clamp(Number(hits) / Math.max(1, Number(total)), 0, 1);
  const effects = applyEffects(state, { stress: -(10 + ratio * 25), aggression: -ratio * 8, trust: round(ratio * 5 - (1 - ratio) * 3, 1), fear: round((1 - ratio) * 4, 1) });
  if (ratio === 1) state.stats.perfectCrisis = true;
  state.stats.actions += 1;
  addLog(state, 'Crise contenue (' + Math.round(ratio * 100) + ' % de gestes justes).', ratio >= 0.6 ? 'action' : 'danger');
  const timeResult = advanceTime(state, CRISIS_RULES.time);
  return { ok: true, ratio, effects, ...timeResult };
}

// --- Greffe secondaire ------------------------------------------------------------

const GRAFT_FIELDS = ['label', 'trait', 'description', 'quality', 'integrity', 'freshness', 'profile', 'provenance', 'donorCode'];
function sanitizeGrafts(input) {
  const out = {};
  if (!isRecord(input)) return out;
  for (const slot of SLOT_DEFS) {
    const g = input[slot.id];
    if (!isRecord(g)) continue;
    out[slot.id] = { label: safeText(g.label, 'Module greffé', 60), trait: safeText(g.trait, '', 60), quality: round(finiteNumber(g.quality, 60, 0, 100)), provenance: Object.hasOwn(PROVENANCES, g.provenance) ? g.provenance : 'grey', grafted: true };
  }
  return out;
}

export function graftOffers(state, slotId) {
  const market = generatePartMarket(state.seed + ':graft:' + state.day, Infinity);
  return (market[slotId] || []).slice(0, 3);
}

export function graftAvailability(state, slotId, partId) {
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.grafts?.[slotId]) return { available: false, reason: 'Cet emplacement a déjà été regreffé dans ce protocole.' };
  const part = graftOffers(state, slotId).find((p) => p.id === partId);
  if (!part) return { available: false, reason: 'Module indisponible aujourd’hui.' };
  if (state.creature.needs.tissue < 40) return { available: false, reason: 'Intégrité trop faible pour opérer.' };
  if (state.credits < part.price) return { available: false, reason: 'Budget insuffisant : ' + Math.ceil(part.price - state.credits) + ' crédits manquants.' };
  return { available: true, reason: '', part };
}

export function graftModule(state, slotId, partId) {
  const availability = graftAvailability(state, slotId, partId);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const part = availability.part;
  state.credits = round(state.credits - part.price, 1);
  const old = state.creature.parts.find((p) => p.slotId === slotId);
  const delta = {};
  const keys = ['strength', 'mobility', 'cognition', 'perception', 'obedience', 'empathy', 'aggression', 'curiosity', 'attachment', 'fear', 'trust'];
  for (const key of keys) { const d = Number(part.mods?.[key] || 0) - Number(old?.mods?.[key] || 0); if (d) delta[key] = d; }
  applyEffects(state, delta);
  const rejection = (GRAFT_RULES.baseRejection + (100 - part.quality) * 0.2) * (knowledgeEffect(state, 'graftRejection') || 1);
  const rejected = stateRandom(state, 'graft:' + slotId + state.day) * 100 < rejection;
  applyEffects(state, { trust: -GRAFT_RULES.trustCost, stress: GRAFT_RULES.stressCost, ...(rejected ? { infection: 20, tissue: -10 } : { tissue: 4 }) });
  const graft = { label: part.label, trait: part.trait, quality: part.quality, provenance: part.provenance, grafted: true };
  state.grafts[slotId] = graft;
  state.creature.parts = state.creature.parts.map((p) => (p.slotId === slotId ? { ...p, ...part, grafted: true } : p));
  if (state.identity?.revealed?.includes(slotId)) {
    state.identity.revealed = state.identity.revealed.filter((id) => id !== slotId);
    addLog(state, 'Le souvenir lié à l’ancien module s’efface avec lui.', 'event');
  }
  state.stats.grafts = (state.stats.grafts || 0) + 1;
  addLog(state, 'Greffe secondaire : ' + part.label + (rejected ? ' — rejet partiel.' : ' — prise réussie.'), rejected ? 'danger' : 'action');
  const timeResult = advanceTime(state, GRAFT_RULES.time);
  return { ok: true, part, rejected, rejection: round(rejection), ...timeResult };
}

// --- Sorties scénarisées --------------------------------------------------------

export function excursionAvailability(state, id) {
  const ex = EXCURSIONS.find((e) => e.id === id);
  if (!ex) return { available: false, reason: 'Sortie inconnue.' };
  if (state.phase !== 'raising' || !state.creature) return { available: false, reason: 'Aucun sujet éveillé.' };
  if (!ex.acts.includes(state.act || 1)) return { available: false, reason: 'Pas dans cet acte.' };
  if (state.excursions?.done?.includes(id)) return { available: false, reason: 'Déjà faite dans cette partie.' };
  if (state.excursions?.active) return { available: false, reason: 'Une sortie est déjà en cours.' };
  if (state.pendingEvent) return { available: false, reason: 'Une situation urgente doit d’abord être résolue.' };
  if (state.day < ex.minDay) return { available: false, reason: 'Disponible à partir du jour ' + ex.minDay + '.' };
  if (ex.requiresFlag && !flagActive(state, ex.requiresFlag)) return { available: false, reason: 'Cette piste n’existe pas dans votre campagne.' };
  if (ex.withSubject && state.creature.needs.fatigue >= 85) return { available: false, reason: 'Le sujet est trop épuisé.' };
  return { available: true, reason: '' };
}

export function availableExcursions(state) {
  return EXCURSIONS.filter((ex) => ex.acts.includes(state.act || 1));
}

export function excursionEnv(state, ex) {
  return { random: (salt) => stateRandom(state, 'exc:' + ex.id + ':' + salt), stat: (key) => (state.creature ? getStatValue(state, key) : 0), research: state.research };
}

function enterScene(state, ex, scene) {
  const active = state.excursions.active;
  active.node = scene;
  active.run.phase = 'scene';
}

export function startExcursion(state, id) {
  const availability = excursionAvailability(state, id);
  if (!availability.available) return { ok: false, reason: availability.reason };
  const ex = EXCURSIONS.find((e) => e.id === id);
  state.excursions.active = { id, node: null, run: createRun(ex, excursionEnv(state, ex)) };
  const scene = immediateScene(ex, state.excursions.active.run);
  if (scene) enterScene(state, ex, scene);
  return { ok: true, excursion: ex };
}

function completeExcursion(state, ex) {
  const run = state.excursions.active.run;
  state.excursions.done.push(ex.id);
  state.excursions.active = null;
  state.stats.actions += 1;
  if (ex.withSubject && state.creature) applyEffects(state, { fatigue: 12, perception: 1, mobility: 0.5 });
  const rating = stealthRating(run);
  if (rating === 'Fantôme') applyEffects(state, { suspicion: -2 });
  state.stats.excursionGhost = (state.stats.excursionGhost || 0) + (rating === 'Fantôme' ? 1 : 0);
  addLog(state, 'Sortie : ' + ex.title + ' — terminée (' + rating + ').', 'mission');
  const timeResult = advanceTime(state, ex.time + (run.turn > 80 ? 1 : 0));
  checkMilestones(state);
  return { rating, ...timeResult };
}

function failExcursion(state, ex, effects) {
  state.excursions.done.push(ex.id);
  state.excursions.active = null;
  applyEffects(state, effects);
  addLog(state, 'Sortie : ' + ex.title + ' — repéré, retraite précipitée.', 'danger');
  return advanceTime(state, ex.time);
}

const PLAY_EFFECT_KEYS = new Set(['credits', 'research', 'suspicion', 'ethics', 'stabilizer', 'antiseptic', 'stress', 'trust', 'empathy', 'attachment', 'fear', 'obedience']);

// Action sur le plan d’une sortie : move (arg = direction), wait, sneak, search,
// haggle-open, haggle (arg = low|mid|accept|leave), gesture-open, gesture-ready, gesture (arg), safe (arg = chiffre|clear).
export function excursionAction(state, action, arg) {
  const active = state.excursions?.active;
  if (!active) return { ok: false, reason: 'Aucune sortie en cours.' };
  const ex = EXCURSIONS.find((e) => e.id === active.id);
  const run = active.run;
  if (active.node) return { ok: false, reason: 'Une scène est en cours.' };
  const env = excursionEnv(state, ex);
  let result;
  switch (action) {
    case 'move': result = moveRun(ex, run, arg, env); break;
    case 'wait': result = waitRun(ex, run, env); break;
    case 'sneak': run.sneak = !run.sneak; return { ok: true, sneak: run.sneak };
    case 'search': result = searchRun(ex, run, env); break;
    case 'haggle-open': return haggleOpen(ex, run, env);
    case 'haggle': result = haggleAct(ex, run, arg, env); break;
    case 'gesture-open': return gestureOpen(ex, run);
    case 'gesture-ready': return gestureReady(run);
    case 'gesture': result = gestureInput(ex, run, arg); break;
    case 'safe': result = safeInput(ex, run, arg, env); break;
    default: return { ok: false, reason: 'Action inconnue.' };
  }
  if (!result.ok) return result;
  if (result.effects && action === 'haggle' && result.effects.credits && state.credits < -result.effects.credits) { run.haggle.done = false; run.haggle.deal = false; return { ok: false, reason: 'Budget insuffisant.' }; }
  const texts = [];
  if (result.text) texts.push(result.text);
  if (result.search) {
    const s = result.search;
    texts.push(s.text);
    if (s.explicit && state.settings?.explicit) texts.push(s.explicit);
    if (s.effects) applyEffects(state, s.effects);
    if (s.archive) { const a = findArchive(state, s.archive); if (a) texts.push('Archive : ' + a.title + '.'); }
    if (s.flag === 'battery' && run.battery !== null) run.battery = Math.min(70, run.battery + 40);
  }
  if (result.effects) { const fx = {}; for (const [k, v] of Object.entries(result.effects)) if (PLAY_EFFECT_KEYS.has(k)) fx[k] = v; applyEffects(state, fx); }
  for (const e of result.events || []) { if (e.text) texts.push(e.text); if (e.effects && e.type !== 'spotted') applyEffects(state, e.effects); }
  const spotted = (result.events || []).find((e) => e.type === 'spotted');
  if (spotted) { const t = failExcursion(state, ex, spotted.effects); return { ok: true, spotted: true, texts, ended: true, ...t }; }
  if (result.exit) { const t = completeExcursion(state, ex); return { ok: true, texts, ended: true, completed: true, ...t }; }
  if (result.scene) enterScene(state, ex, result.scene);
  return { ok: true, texts, scene: result.scene || null, ...result, events: undefined };
}

export function excursionChoiceAvailability(state, choice) {
  if (choice.costs && !canAfford(state, choice.costs)) return { available: false, reason: costReason(state, choice.costs) };
  return { available: true, reason: '' };
}

export function chooseExcursion(state, choiceId) {
  const active = state.excursions?.active;
  const ex = EXCURSIONS.find((e) => e.id === active?.id);
  const node = ex?.nodes[active.node];
  const choice = node?.choices.find((c) => c.id === choiceId);
  if (!choice) return { ok: false, reason: 'Choix inconnu.' };
  const check = excursionChoiceAvailability(state, choice);
  if (!check.available) return { ok: false, reason: check.reason };
  if (choice.costs) payCosts(state, choice.costs);
  const run = active.run;
  let outcome = choice;
  let passed = true;
  if (choice.check) {
    const value = (choice.check.stat === 'research' ? state.research : getStatValue(state, choice.check.stat)) + (run.bonus[choice.check.stat] || 0);
    passed = value + stateRandom(state, 'excursion:' + ex.id + choiceId) * 12 >= choice.check.min;
    if (!passed && choice.fail) outcome = choice.fail;
  }
  if (outcome.effects) applyEffects(state, outcome.effects);
  if (outcome.play) applyPlay(run, outcome.play);
  if (passed && choice.archive) findArchive(state, choice.archive);
  if (ex.withSubject && outcome === choice && (choice.effects?.trust || 0) > 0) state.stats.compassionateActions += 1;
  run.log.push(choice.label); run.log = run.log.slice(-8);
  active.node = null;
  if (outcome.end || (choice.end && !outcome.next)) { run.phase = 'exit'; run.target = null; }
  else { run.phase = 'explore'; run.target = outcome.next || choice.next; const scene = immediateScene(ex, run); if (scene) enterScene(state, ex, scene); }
  return { ok: true, text: outcome.text || '', passed, ended: false, exitPhase: run.phase === 'exit' };
}

export function abandonExcursion(state) {
  if (!state.excursions?.active) return { ok: false, reason: 'Aucune sortie en cours.' };
  const ex = EXCURSIONS.find((e) => e.id === state.excursions.active.id);
  state.excursions.done.push(ex.id);
  state.excursions.active = null;
  addLog(state, 'Sortie abandonnée : ' + ex.title + '.', 'danger');
  return { ok: true, ...advanceTime(state, Math.ceil(ex.time / 2)) };
}

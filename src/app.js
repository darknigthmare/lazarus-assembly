import { ACTIVE_LOCALE } from './boot-locale.js';
import { lockTrace, excursionCues, showExcursionCues } from './interaction-fx.js';
import { moduleArt } from './module-art.js';
import { LOCALES, writeLocale } from './i18n.js';
import { translateTree } from './l10n-dom.js';
import { EN_UI } from './locales/en-ui.js';
import { TWIN_ACTIONS, ACT2_CINEMATIC } from './twins.js';
import { ROOMS, DISGUISES, SURFACE_OUTFITS, ACT3_CINEMATIC } from './morgue.js';
import { SOURCES, ACT4_CINEMATIC, FARM_RULES } from './farm.js';
import { FACTIONS, TAPES, ACT5_CINEMATIC } from './caisson.js';
import { GEN_RULES, ROLES, ROOMS_GEN, GEN_CINEMATIC } from './generations.js';
import { PLATE_ART } from './ui-plate-art.js';
import { PROVENANCES, TOUCH_MODES, KNOWLEDGE_NODES, ARCHIVES, ACHIEVEMENTS, CRISIS_RULES } from './meta.js';
import { EXCURSIONS } from './excursions.js';
import { TACTICAL_ART, terrainArt, guardToken, visionArt } from './tactical-art.js';
import { touchAvailability, touchBody, crisisAvailability, crisisSequence, resolveCrisis, graftOffers, graftAvailability, graftModule, availableExcursions, excursionAvailability, startExcursion, chooseExcursion, excursionChoiceAvailability, abandonExcursion, excursionAction, getStatValue } from './logic.js';
import { GESTURES, tileAt, visionTiles, expandPath, isVisibleTile, isKnownTile, searchAt, specialAt, searchHint, haggleFloor, stealthRating } from './excursion-play.js';
import { knowledgeAvailability, buyKnowledge } from './campaign.js';
import { communityMembers, communityCapacity, setActiveMember, setRole, roomAvailability, buildRoom, newMemberAvailability, addMember, repairAvailability, repairMember, seasonStatus, seasonIndex, endLineage } from './logic.js';
import { tapeAvailability, listenTape, negotiationAvailability, negotiate, flagActive } from './logic.js';
import { campaignComplete } from './campaign.js';
import { sourceForecast, sourceAvailability, visitSource, woodAvailability, chopWood } from './logic.js';
import { guardPositions, surfaceForecast, surfaceAvailability, surfaceVisit, relationOf, summarizeRewards } from './logic.js';
import { campaignFlags } from './campaign.js';
import { switchTwin, twinActionAvailability, performTwinAction, twinAlive } from './logic.js';
import { actUnlocked } from './campaign.js';
import { ACTS, PROLOGUE, ENDING_CONSEQUENCES, loadCampaign, saveCampaign, prologueModifiers, prologueTally, recordActResult } from './campaign.js';
import { initGamepad, toggleFullscreen } from './gamepad.js';
import { ENDINGS } from './data.js';
import { CINEMATICS, endingCinematic } from './cinematics.js';
import { DIALOGUE_TOPICS, DIALOGUE_RULES } from './dialogue.js';
import { pickBark } from './barks.js';
import { NPCS, NPC_TOPICS } from './dialogue.js';
import { availableNpcVisits, replyAvailability, absoluteHour as gameHour } from './logic.js';
import { availableDialogueTopics, dialogueAvailability, beginDialogue, dialogueReply, dialogueLine } from './logic.js';
import { DONOR_FRAGMENTS, IDENTITY_RULES, IDENTITY_STANCES } from './identity.js';
import { investigationAvailability, investigateDonor, identityFragments, identityStanceAvailability, chooseIdentityStance } from './logic.js';
import { EXPLICIT_WARNING, explicitEnabled, explicitEvent, explicitText } from './explicit.js';
import {
  ACTIONS,
  APPROACHES,
  CAMPAIGN_DAYS,
  DIFFICULTIES,
  GAME_VERSION,
  INVENTORY_DEFS,
  SLOT_DEFS,
  SURGERY_STEPS,
  TABS,
  TUTORIAL_STEPS,
  UPGRADES
} from './data.js';
import {
  actionAvailability,
  addLog,
  assemblyComplete,
  autoSelectBalanced,
  behaviorProfile,
  buyUpgrade,
  calculateCompatibility,
  campaignOptions,
  canCommitAssembly,
  chooseCampaignEnding,
  clamp,
  commitAssembly,
  costReason,
  createGameState,
  deleteSave,
  deserializeState,
  eventChoiceAvailability,
  finalizeSurgery,
  formatDuration,
  formatGameTime,
  getDominantTraits,
  getSelectedPartObjects,
  hasSave,
  humanizeStat,
  loadSettings,
  loadState,
  missionAvailability,
  missionForecast,
  performAction,
  projectedSurvival,
  recordSurgeryPass,
  refreshMarket,
  resolveEventChoice,
  resolveMission,
  SETTINGS_KEY,
  saveSettings,
  saveState,
  selectedCost,
  serializeState,
  sleepUntilMorning,
  summarizeEffects,
  tissueAssessment,
  upgradeAvailability
} from './logic.js';
import { AudioEngine } from './audio.js';
import {
  assemblyHotspots,
  compatibilityRing,
  escapeHtml,
  radarChart
} from './visuals.js';
import { ART, artFor, idleSprite, actorMotion, propSprite } from './art.js';
import { actScene, campaignCinematicArt, campaignSubjectPortrait, npcPortrait } from './act-art.js';
import { surfaceRoomArt } from './surface-art.js';
import { BRIDGE_RESIDENTS, EVENT_DRESSING, EXCURSION_DRESSING, FARM_SOURCE_PROPS } from './scene-dressing.js';

const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modal-root');
const INTRO_SEEN_KEY = 'lazarus-assembly-intro-seen-v1';
let activeCinematic = null;
let pendingAct = 1;
let surfaceOptions = { disguise: '', withSubject: false, room: '' };
let farmWithSubject = false;
let touchSlot = 'heart';
let lastTouch = '';
let graftSlot = 'leftArm';
let activeCrisis = null;
let excursionText = '';
let excursionLines = [];
let activePrologue = null;
let campaignCache = loadCampaign();
let activeDialogue = null;
let finalNightShown = false;

function cinematicsEnabled() {
  return (state?.settings || settingsCache).cinematics !== false;
}

function playCinematic(data, { force = false } = {}) {
  if (!data || (!force && !cinematicsEnabled())) return false;
  activeCinematic = { data, index: 0 };
  playShotSound();
  return true;
}

function playShotSound() {
  const shot = activeCinematic?.data.shots[activeCinematic.index];
  const map = { heartbeat: 'heartbeat', pulse: 'heartbeat', warning: 'warning', success: 'success', click: 'click' };
  const method = map[shot?.sfx];
  if (method && typeof audio?.[method] === 'function') { try { audio[method](); } catch { /* audio optionnel */ } }
}

function cinematicText(text) {
  return String(text || '')
    .replaceAll('{name}', state?.creature?.name || 'Lazarus')
    .replaceAll('{operator}', state?.profile?.operatorName || 'Dr. Moreau')
    .replaceAll('{lab}', (state?.profile?.labName || 'Sous-sol 17').toUpperCase());
}

function advanceCinematic(skip = false) {
  if (!activeCinematic) return;
  if (!skip && activeCinematic.index < activeCinematic.data.shots.length - 1) {
    activeCinematic.index += 1;
    playShotSound();
  } else {
    if (activeCinematic.data.id === 'intro') { try { localStorage.setItem(INTRO_SEEN_KEY, '1'); } catch { /* stockage indisponible */ } }
    activeCinematic = null;
  }
  render();
}
const toastRoot = document.querySelector('#toast-root');
const routeStatus = document.querySelector('#route-status');
const saveFileInput = document.querySelector('#save-file-input');

const audio = new AudioEngine();
let state = null;
let route = 'title';
let activeModal = null;
let calibrationFrame = 0;
let calibrationPosition = 0;
let transientMissionResult = null;
let settingsCache = loadSettings();
let renderedModalKey = '';
let modalReturnFocus = null;
let announcedView = '';
let pendingEndingId = null;

function hasStoredSettings() {
  try {
    return Boolean(globalThis.localStorage?.getItem?.(SETTINGS_KEY));
  } catch {
    return false;
  }
}

if (!hasStoredSettings() && globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
  settingsCache.reducedMotion = true;
  saveSettings(settingsCache);
}

function gameArt(src, className, options = {}) {
  if (!src) return '';
  const width = Number(options.width || 1536);
  const height = Number(options.height || 1024);
  const loading = options.eager ? 'eager' : 'lazy';
  const priority = options.eager ? ' fetchpriority="high"' : '';
  return `<img class="game-art ${escapeHtml(className)}" src="${escapeHtml(src)}" alt="" aria-hidden="true" draggable="false" width="${width}" height="${height}" loading="${loading}" decoding="async"${priority} />`;
}

function uiArt(src, className = '') {
  if (!src) return '';
  return `<img class="ui-art ${escapeHtml(className)}" src="${escapeHtml(src)}" alt="" aria-hidden="true" draggable="false" width="256" height="256" loading="lazy" decoding="async" />`;
}

function plateArt(group, id) {
  return uiArt(PLATE_ART[group]?.[id], 'engraved-plate');
}

function provenanceBadge(id) {
  if (!Object.hasOwn(PROVENANCES, id)) return '';
  return `<span class="prov prov-${id}">${plateArt('provenance', id)}${escapeHtml(PROVENANCES[id].label)}</span>`;
}

function brandMark(className = '') {
  return uiArt(ART.branding.mark, `brand-mark ${className}`.trim());
}

function subjectPortrait(className = '') {
  const src = campaignSubjectPortrait(state?.act, state?.creature, explicitEnabled(state)) || ART.subject.portrait;
  return uiArt(src, `subject-portrait ${className}`.trim());
}

function actorFigure(id, action = 'idle', direction = 0) {
  const motion = actorMotion(id, action, explicitEnabled(state));
  if (!motion) return '';
  const images = motion.layers.map((url) => `url('${escapeHtml(url)}')`).join(',');
  const row = direction % motion.directions;
  return `<span aria-hidden="true" class="actor-figure" style="--actor-image:${images};--actor-rows:${motion.directions};--actor-columns:${motion.frames};--actor-duration:${motion.frames / motion.fps}s;--actor-end:${100 * motion.frames / (motion.frames - 1)}%;--actor-y:${100 * row / (motion.directions - 1)}%"></span>`;
}

function sceneProp(id, css = '') {
  if (!id) return '';
  return gameArt(propSprite(id, explicitEnabled(state)), 'scene-prop ' + css, { width: 256, height: 256 });
}

function flashlightFigure(lit) {
  return `<span class="hand-light" aria-hidden="true">${lit ? sceneProp('flashlight_cone', 'lamp-beam') : ''}${sceneProp('flashlight', 'lamp-body')}</span>`;
}

function sceneDressing(detail) {
  if (!detail) return '';
  const people = (detail.actors || []).map(id => actorFigure(id, 'regard')).join('');
  const props = (detail.props || []).map(id => sceneProp(id)).join('');
  return `<div class="scene-details" aria-hidden="true">${people}${props}${detail.light ? flashlightFigure(true) : ''}</div>`;
}

function bridgeCamp() {
  const fire = `<span class="camp-fire">${sceneProp('brazier')}<i class="brazier-frames camp-flame" style="background-image:url('${escapeHtml(propSprite('brazier_flame'))}')"></i></span>`;
  const people = BRIDGE_RESIDENTS.map((id, i) => actorFigure(id, 'idle', i < 3 ? 7 : 1));
  return `<div class="bridge-camp" aria-hidden="true">${people.slice(0, 3).join('')}${fire}${people.slice(3).join('')}</div>`;
}

// This illustration mirrors the last successful turn and never reveals hidden guards.
let excursionPose = null;
function expeditionFigure(ex, run, special) {
  const recent = excursionPose?.run === run ? excursionPose : null;
  const action = run.alert >= 80 ? 'panique' : run.sneak ? 'accroupi' : recent?.action || 'idle';
  const actor = actorFigure('operator', action, recent?.direction || 0);
  const clothing = ex.id === 'cemetery_vigil' || state.act === 4 ? 'subject_coat' : 'subject_hoodie';
  const companion = ex.withSubject ? actorFigure(clothing, action, recent?.direction || 0) : '';
  const brazier = special === 'gesture' ? `<span class="brazier-frames" style="background-image:url('${escapeHtml(propSprite('brazier_animated'))}')"></span>` : '';
  return `<div class="expedition-crew" aria-hidden="true">${actor}${companion}${run.battery !== null ? flashlightFigure(run.battery > 0) : ''}${brazier}</div>`;
}

function guardFigure(guard, room, index) {
  const spriteId = { night_guard: 'guard', nurse: 'nurse_night', sorel: 'sorel' }[guard.id];
  const x = room.x - 40 + index * 18;
  const y = room.y - 26;
  return `<g class="surface-guard ${guard.id}" pointer-events="none"><title>${escapeHtml(guard.name)}</title>
    <circle cx="${x}" cy="${y}" r="5"/>
    <svg x="${x - 18}" y="${y - 33}" width="36" height="36" viewBox="0 0 128 128" overflow="hidden" aria-hidden="true">
      <image href="${escapeHtml(idleSprite(spriteId))}" width="512" height="1024"/>
    </svg></g>`;
}

function roomProp(roomId) {
  const prop = {
    corridor: 'morgue_trolley', chapel: 'envelope', laundry: 'folded_hoodie',
    pharmacy: 'cooler_closed', archives: 'archive_box', palliative: 'stretcher',
    dock: 'cooler_pallet', roof: 'flashlight'
  }[roomId];
  return prop ? gameArt(propSprite(prop, explicitEnabled(state)), 'room-prop', { width: 256, height: 256 }) : '';
}

function tabArt(tabId, className = '') {
  return uiArt(ART.icons.tabs[tabId] || ART.branding.mark, `tab-art ${className}`.trim());
}

const RESOURCE_CODES = Object.freeze({
  credits: 'CR', research: 'RX', power: 'PW', suspicion: 'SP', ethics: 'ÉT',
  nutrients: 'NU', hydrationPacks: 'HY', tissue: 'TI', infection: 'CP', stress: 'ST', fatigue: 'FT',
  antiseptic: 'AN', stabilizer: 'SB', sedative: 'SD', scrap: 'ME', wiring: 'CB', memoryMedia: 'AR'
});

document.addEventListener('error', (event) => {
  if (event.target instanceof HTMLImageElement && event.target.matches('.game-art, .ui-art')) event.target.hidden = true;
}, true);

function applySettings() {
  const settings = state?.settings || settingsCache;
  document.documentElement.classList.toggle('large-text', Boolean(settings.largeText));
  document.documentElement.classList.toggle('high-contrast', Boolean(settings.highContrast));
  document.documentElement.classList.toggle('reduced-motion', Boolean(settings.reducedMotion));
  document.documentElement.classList.toggle('explicit-mode', explicitEnabled(settings));
  audio.setEnabled(settings.audio !== false);
  audio.setAmbientEnabled(settings.ambient !== false);
  audio.setVolume(settings.volume ?? 0.75);
}

function persist() {
  if (!state) return false;
  state.updatedAt = new Date().toISOString();
  const saved = saveState(state);
  if (!saved && !persist.storageWarningShown) {
    persist.storageWarningShown = true;
    toast('La sauvegarde locale est indisponible. Exportez le dossier avant de quitter.', 'danger');
  }
  return saved;
}
persist.storageWarningShown = false;

function toast(message, tone = 'info') {
  for (const existing of toastRoot.querySelectorAll('.toast')) {
    if (existing.dataset.message === message && existing.dataset.tone === tone) existing.remove();
  }
  while (toastRoot.childElementCount >= 4) toastRoot.firstElementChild?.remove();
  const node = document.createElement('div');
  node.className = `toast toast-${tone}`;
  node.dataset.message = message;
  node.dataset.tone = tone;
  node.setAttribute('role', tone === 'danger' ? 'alert' : 'status');
  node.innerHTML = `${uiArt(ART.branding.mark, 'toast-art')}<span>${escapeHtml(message)}</span>`;
  toastRoot.append(node);
  localizeDom(node);
  requestAnimationFrame(() => node.classList.add('is-visible'));
  window.setTimeout(() => {
    node.classList.remove('is-visible');
    window.setTimeout(() => node.remove(), 280);
  }, tone === 'danger' ? 6500 : 4200);
}

function focusToken(element = document.activeElement) {
  if (!(element instanceof HTMLElement) || !app.contains(element)) return null;
  return {
    id: element.id || '',
    action: element.dataset.action || '',
    key: element.dataset.id || element.dataset.tab || element.dataset.slot || element.dataset.section || element.dataset.mission || element.dataset.ending || ''
  };
}

function restoreFocus(token) {
  if (!token || modalRoot.firstElementChild) return;
  let target = token.id ? document.getElementById(token.id) : null;
  if (!target && token.action) {
    target = [...app.querySelectorAll(`[data-action="${token.action}"]`)].find((candidate) => {
      const key = candidate.dataset.id || candidate.dataset.tab || candidate.dataset.slot || candidate.dataset.section || candidate.dataset.mission || candidate.dataset.ending || '';
      return key === token.key;
    });
  }
  (target || app).focus({ preventScroll: true });
}

function viewAnnouncement() {
  if (!state) return route === 'setup' ? 'Initialisation d’un nouveau protocole.' : 'Écran titre.';
  if (state.phase === 'assembly') return 'Phase 1 : sélection des neuf modules corporels.';
  if (state.phase === 'surgery') return state.surgery.complete
    ? 'Réanimation terminée. Nommez le sujet.'
    : `Phase 2 : réanimation, calibration ${state.surgery.scores.length + 1} sur 12.`;
  if (state.phase === 'raising') {
    const tab = TABS.find((item) => item.id === state.ui.activeTab)?.label || 'Habitat';
    return `Jour ${state.day}, ${formatGameTime(state)}. Onglet ${tab}.`;
  }
  if (state.phase === 'ending') return `Conclusion : ${state.ending?.title || 'fin du protocole'}.`;
  return '';
}

function announceCurrentView() {
  const message = viewAnnouncement();
  if (!message || message === announcedView) return;
  announcedView = message;
  routeStatus.textContent = message;
}

function formatNumber(value) {
  return Math.round(Number(value || 0)).toLocaleString('fr-FR');
}

function statTone(key, value) {
  const adverse = ['infection', 'stress', 'fatigue', 'suspicion'];
  if (adverse.includes(key)) {
    if (value >= 75) return 'danger';
    if (value >= 48) return 'warning';
    return 'good';
  }
  if (value <= 25) return 'danger';
  if (value <= 48) return 'warning';
  return 'good';
}

function meter(label, value, key, detail = '') {
  const numeric = clamp(value);
  const tone = statTone(key, numeric);
  return `<div class="meter meter-${tone}" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(numeric)}">
    <div class="meter-head"><span><b>${RESOURCE_CODES[key] || '—'}</b>${escapeHtml(label)}</span><strong>${Math.round(numeric)}%</strong></div>
    <div class="meter-track"><span style="width:${numeric}%"></span></div>
    ${detail ? `<small>${escapeHtml(detail)}</small>` : ''}
  </div>`;
}

function resourceCost(costs = {}) {
  const entries = Object.entries(costs || {});
  if (!entries.length) return '<span class="cost-free">Sans ressource</span>';
  return entries.map(([key, value]) => `<span class="cost-token"><b>${RESOURCE_CODES[key] || '—'}</b>${formatNumber(value)} ${escapeHtml(humanizeStat(key))}</span>`).join('');
}

function disabledAttributes(availability, fallback = 'Action indisponible.') {
  if (availability?.available) return '';
  const reason = escapeHtml(availability?.reason || fallback);
  return `aria-disabled="true" data-disabled-reason="${reason}" title="${reason}"`;
}

const l10nMissing = (() => { try { return localStorage.getItem('lazarus-l10n-debug') ? new Set() : null; } catch { return null; } })();
if (l10nMissing) window.__l10nMissing = l10nMissing;
function localizeDom(...roots) {
  if (ACTIVE_LOCALE !== 'en') return;
  const names = { name: state?.creature?.name, name2: state?.twin?.other?.name, dead: state?.twin?.deadName, operator: state?.profile?.operatorName, lab: state?.profile?.labName };
  for (const root of roots) if (root) translateTree(root, EN_UI, names, l10nMissing);
}

function render() {
  if (!activeCinematic && !finalNightShown && state?.pendingEvent?.id === 'final_audit') { finalNightShown = true; playCinematic(CINEMATICS.final_night); }
  const previousFocus = focusToken();
  cancelAnimationFrame(calibrationFrame);
  calibrationFrame = 0;
  applySettings();

  if (!state) {
    app.innerHTML = route === 'setup' ? renderSetup() : route === 'campaign' ? renderCampaign() : renderTitle();
  } else if (state.phase === 'assembly') {
    app.innerHTML = renderAssembly();
  } else if (state.phase === 'surgery') {
    app.innerHTML = renderSurgery();
  } else if (state.phase === 'raising') {
    app.innerHTML = renderGame();
  } else if (state.phase === 'ending') {
    if (recordActResult(campaignCache, state).recorded) saveCampaign(campaignCache);
    app.innerHTML = renderEnding();
  } else {
    app.innerHTML = renderTitle();
  }

  renderModalLayer();
  localizeDom(app);
  announceCurrentView();
  requestAnimationFrame(() => restoreFocus(previousFocus));
  if (state?.phase === 'surgery' && !state.surgery.complete) startCalibrationLoop();
}

function renderTitle() {
  const continuation = hasSave();
  const continuationAvailability = { available: continuation, reason: 'Aucune sauvegarde locale disponible.' };
  return `<main class="title-screen">
    ${gameArt(ART.core.title, 'title-art', { eager: true, width: 1600, height: 900 })}
    <div class="title-noise" aria-hidden="true"></div>
    <header class="title-topbar">
      <span>SIMULATION NARRATIVE // PROTOCOLE FICTIF</span>
      <button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt('workshop', 'button-art')}</button>
    </header>
    <section class="title-hero">
      <div class="title-sigil" aria-hidden="true">${gameArt(ART.branding.mark, 'title-sigil-art', { eager: true, width: 512, height: 512 })}</div>
      <p class="eyebrow">UN JEU DE CRÉATION, DE SOIN ET DE RESPONSABILITÉ</p>
      <h1><span>LAZARUS</span><small>// ASSEMBLY</small></h1>
      <p class="title-pitch">Assemblez un revenant à partir de neuf modules, déclenchez son éveil, puis accompagnez quatorze jours de survie clandestine. Chaque choix façonne son corps, son intelligence et ce qu’il pense de vous.</p>
      <div class="title-actions">
        <button class="button primary large" data-action="show-setup"><span>NOUVEAU PROTOCOLE</span></button>
        <button class="button secondary large" data-action="show-campaign"><span>CAMPAGNE</span></button>
        <button class="button secondary large" data-action="continue-game" ${disabledAttributes(continuationAvailability)}><span>CONTINUER</span>${continuation ? tabArt('records', 'inline-art') : '<small class="continue-unavailable">AUCUNE SAUVEGARDE</small>'}</button>
      </div>
      <button class="text-button" data-action="open-help">Comment fonctionne le protocole ?</button>
      <button class="text-button" data-action="replay-intro">Revoir l’introduction</button>
    </section>
    <section class="title-features" aria-label="Caractéristiques du jeu">
      <article><b>09</b><span>modules corporels aux effets croisés</span></article>
      <article><b>14</b><span>jours de simulation continue</span></article>
      <article><b>08</b><span>conclusions selon votre conduite</span></article>
      <article><b>05+</b><span>axes comportementaux émergents</span></article>
    </section>
    <footer class="title-footer"><span>VERSION ${escapeHtml(GAME_VERSION)}</span><span>SAUVEGARDE LOCALE · JOUABLE HORS LIGNE</span><span>SCIENCE ENTIÈREMENT FICTIONNELLE</span></footer>
  </main>`;
}

function renderCampaign() {
  const c = campaignCache;
  const outcome = PROLOGUE.outcomes.find((o) => o.id === c.prologue.outcome);
  const mods = prologueModifiers(c);
  const actResults = (act) => c.results.filter((r) => r.act === act);
  return `<main class="campaign-screen">
    ${gameArt(ART.core.title, 'campaign-art', { eager: true, width: 1600, height: 900 })}
    <section class="campaign-panel">
      <button class="back-button" data-action="go-title">Retour</button>
      <p class="eyebrow">CAMPAGNE // LES CINQ CORPS</p>
      <h1>Le dossier ORPHÉE</h1>
      ${campaignComplete(c) ? `<p class="campaign-complete">CAMPAGNE ACHEVÉE — ${escapeHtml(ENDING_TITLE[campaignComplete(c).ending] || '')}. Rejouez n’importe quel acte pour changer l’histoire.</p>` : ''}
      <p>Chaque acte se joue en quatorze jours. Vos fins et votre héritage se transmettent d’un corps à l’autre.</p>
      <article class="campaign-card prologue panel"><div><small>PROLOGUE</small><h2>La Main</h2><p>${outcome ? escapeHtml('Choix : ' + outcome.label + '. Héritage : ' + summarizeEffects(mods) + '.') : 'Trois nuits avec une main réanimée. Votre décision fixe l’héritage de départ de la campagne.'}</p></div><button class="button ${outcome ? 'secondary' : 'primary'}" data-action="start-prologue">${outcome ? 'REJOUER' : 'JOUER LE PROLOGUE'}</button></article>
      ${renderCampaignMeta(c)}
      ${ACTS.map((act) => { const results = actResults(act.id); const last = results.at(-1); return `<article class="campaign-card panel ${act.playable ? '' : 'locked'}"><div><small>${escapeHtml(act.place.toUpperCase())}</small><h2>${escapeHtml(act.title)}</h2><p>${escapeHtml(act.pitch)}</p>${last ? `<p class="campaign-result">Dernière fin : <b>${escapeHtml((ENDING_TITLE[last.ending] || last.ending))}</b> (${escapeHtml(last.name)}, jour ${last.day}) · ${results.length} partie(s)<br><em>${escapeHtml(ENDING_CONSEQUENCES[last.ending])}</em></p>` : ''}</div>${act.playable ? (actUnlocked(c, act) ? `<button class="button primary" data-action="start-act" data-act="${act.id}">JOUER</button>` : '<span class="campaign-lock">TERMINEZ L’ACTE I</span>') : '<span class="campaign-lock">EN PRODUCTION</span>'}</article>`; }).join('')}
    </section>
  </main>`;
}

function renderPrologueModal() {
  const explicit = explicitEnabled(state || settingsCache);
  const { step, choices, lastText } = activePrologue;
  const art = gameArt(actScene('hand'), 'modal-header-art', { width: 1600, height: 900 });
  if (step < PROLOGUE.steps.length) {
    const data = PROLOGUE.steps[step];
    const content = `<header class="modal-header has-art">${art}<p class="eyebrow">PROLOGUE // ${escapeHtml(data.kicker)}</p><h2 id="modal-title">La Main</h2>${lastText ? `<p class="dialogue-close">${escapeHtml(lastText)}</p>` : ''}<p class="dialogue-line">${escapeHtml(explicit && data.explicit ? data.explicit : data.text)}</p></header><div class="dialogue-replies">${data.choices.map((choice, index) => `<button data-action="prologue-choice" data-choice="${choice.id}"><span>${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(choice.label)}</strong></div></button>`).join('')}</div>`;
    return modalFrame(content, { size: 'medium', closable: false });
  }
  const tally = prologueTally(choices);
  const lean = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
  const leanText = { bond: 'Vous l’avez traitée comme quelqu’un.', research: 'Vous l’avez traitée comme une donnée.', control: 'Vous l’avez traitée comme une menace.' }[lean];
  const content = `<header class="modal-header danger has-art">${art}<p class="eyebrow">PROLOGUE // DÉCISION</p><h2 id="modal-title">Que faire de la main ?</h2>${lastText ? `<p class="dialogue-close">${escapeHtml(lastText)}</p>` : ''}<p>${escapeHtml(leanText)} Le NEX ne tiendra plus longtemps.</p></header><div class="dialogue-replies">${PROLOGUE.outcomes.map((o, index) => `<button data-action="prologue-outcome" data-outcome="${o.id}"><span>${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(o.label)}</strong><small>Héritage : ${escapeHtml(summarizeEffects(o.modifiers))}</small></div></button>`).join('')}</div>`;
  return modalFrame(content, { size: 'medium', closable: false });
}

const ENDING_TITLE = Object.fromEntries(Object.entries(ENDINGS).map(([id, e]) => [id, e.title.replace(/^(Fin de campagne|Fin|Ending|Campaign ending) — /, '')]));

function renderSetup() {
  return `<main class="setup-screen">
    <div class="setup-visual" aria-hidden="true">
      ${gameArt(ART.core.setup, 'setup-art', { eager: true, width: 1000, height: 1250 })}
      <div class="setup-readout">SIGNAL // ABSENT<br>MODULES // 0/9<br>STATUT // EN ATTENTE</div>
    </div>
    <section class="setup-panel">
      <button class="back-button" data-action="go-title">Retour</button>
      <div class="setup-copy">
        <p class="eyebrow">OUVERTURE D’UN DOSSIER CLANDESTIN</p>
        <h1>${pendingAct === 6 ? 'Générations' : pendingAct === 5 ? 'Acte V — Le Caisson' : pendingAct === 4 ? 'Acte IV — La Ferme' : pendingAct === 3 ? 'Acte III — La Morgue' : pendingAct === 2 ? 'Acte II — Les Jumeaux' : 'Initialiser le protocole'}</h1>
        <p>Votre identité n’a qu’une fonction narrative. Le laboratoire et le sujet seront sauvegardés sur cet appareil.</p>
      </div>
      <form id="setup-form" class="setup-form" autocomplete="off">
        <label><span>Nom de l’opérateur</span><input id="operator-name" name="operator" maxlength="40" value="Dr. Moreau" required /></label>
        <label><span>Nom du laboratoire</span><input id="lab-name" name="lab" maxlength="50" value="Sous-sol 17" required /></label>
        <label><span>Graine de simulation <small>optionnelle</small></span><input id="game-seed" name="seed" maxlength="60" placeholder="Laisser vide pour une partie unique" /></label>
        <fieldset class="difficulty-selector"><legend>Intensité de la campagne</legend><div>
          ${DIFFICULTIES.filter((d) => !d.locked || campaignComplete(loadCampaign())).map((difficulty) => `<label><input type="radio" name="difficulty" value="${difficulty.id}" ${difficulty.id === 'standard' ? 'checked' : ''} />${uiArt(ART.icons.difficulty[difficulty.id], 'difficulty-art')}<span><b>${escapeHtml(difficulty.title)}</b><small>${escapeHtml(difficulty.description)}</small></span></label>`).join('')}
        </div></fieldset>
        <div class="protocol-warning"><b>NOTE NEX</b><p>Les actes biologiques montrés sont abstraits, fictifs et non reproductibles. Le jeu traite surtout de responsabilité, de santé et de relation.</p></div>
        <button type="submit" class="button primary large" data-action="start-game">Ouvrir le catalogue biologique</button>
      </form>
    </section>
  </main>`;
}

function selectedPartMap() {
  if (!state) return {};
  const map = {};
  for (const slot of SLOT_DEFS) {
    const id = state.selectedParts[slot.id];
    map[slot.id] = (state.market[slot.id] || []).find((part) => part.id === id) || null;
  }
  return map;
}

function renderAssembly() {
  const parts = selectedPartMap();
  const selectedSlot = SLOT_DEFS.find((slot) => slot.id === state.ui.selectedSlot) || SLOT_DEFS[0];
  const candidates = state.market[selectedSlot.id] || [];
  const selectedParts = getSelectedPartObjects(state);
  const compatibility = calculateCompatibility(selectedParts);
  const total = selectedCost(state);
  const complete = assemblyComplete(state);
  const commit = canCommitAssembly(state);

  return `<main class="assembly-screen">
    <header class="protocol-header">
      <div class="brand-mini">${brandMark()}<div><b>LAZARUS // ASSEMBLY</b><small>${escapeHtml(state.profile.labName)}</small></div></div>
      <div class="phase-steps"><span class="active">01 · SOURCING</span><span>02 · ASSEMBLAGE</span><span>03 · ÉVEIL</span></div>
      <div class="header-actions"><span class="currency">CR ${formatNumber(state.credits)}</span><button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt('workshop', 'button-art')}</button></div>
    </header>
    <h1 class="sr-only">Assemblage du sujet</h1>

    <section class="assembly-layout">
      <aside class="module-sidebar">
        ${state.act === 5 ? '<p class="twin-banner">LABORATOIRE LAZARE — vous reconstruisez L-7 : chaque module remplace une pièce de 1996 qui a pourri dans le caisson.</p>' : ''}${state.act === 4 ? '<p class="twin-banner">FERME DELORME — la chambre froide garde ce qu’ORPHÉE a pu faire livrer avant la neige. Ensuite, il faudra se débrouiller.</p>' : ''}${state.act === 3 ? '<p class="twin-banner">CHU SAINT-AUBERT — les modules proviennent des onze tiroirs non réclamés de la chambre mortuaire.</p>' : ''}${state.act === 2 ? '<p class="twin-banner">LOT JUMELÉ — vous assemblez le premier sujet ; le second sera composé automatiquement à partir des modules voisins du même accident.</p>' : ''}<div class="panel-heading"><p class="eyebrow">ANATOMIE MODULAIRE</p><h2>Neuf décisions</h2><span>${selectedParts.length}/9 acquis</span></div>
        <nav class="slot-list" aria-label="Modules corporels">
          ${SLOT_DEFS.map((slot, index) => {
            const part = parts[slot.id];
            return `<button class="slot-button ${slot.id === selectedSlot.id ? 'active' : ''} ${part ? 'filled' : ''}" data-action="select-slot" data-slot="${slot.id}">
              <span class="slot-index">${String(index + 1).padStart(2, '0')}</span><b class="slot-state">${part ? 'OK' : '—'}</b><span><strong>${escapeHtml(slot.short)}</strong><small>${part ? escapeHtml(part.label) : 'Non attribué'}</small></span><i>${uiArt(ART.icons.tabs[part ? 'records' : 'workshop'], 'slot-status-art')}</i>
            </button>`;
          }).join('')}
        </nav>
        <div class="assembly-tools">
          <button class="button secondary" data-action="auto-select">Sélection équilibrée</button>
          <button class="button ghost" data-action="refresh-market">Nouveau catalogue <small>−45 CR</small></button>
        </div>
      </aside>

      <section class="body-workbench panel">
        <div class="workbench-top"><div><p class="eyebrow">PROJECTION MORPHOLOGIQUE</p><h2>${complete ? 'Sujet complet' : 'Assemblage en cours'}</h2></div><div class="workbench-code">DOSSIER ${escapeHtml(String(state.seed).slice(0, 12).toUpperCase())}</div></div>
        <div class="body-stage">${gameArt(ART.core.assembly, 'assembly-art', { width: 1600, height: 900 })}${assemblyHotspots(selectedSlot.id)}<div class="body-callout"><span>${escapeHtml(selectedSlot.short)}</span><b>${escapeHtml(selectedSlot.label)}</b><small>Cliquez sur la zone éclairée du corps ou dans la liste.</small></div></div>
        <div class="assembly-summary">
          ${compatibilityRing(compatibility)}
          <div class="summary-metrics">
            <div><span>Budget engagé</span><strong>${formatNumber(total)} CR</strong><small>Disponible : ${formatNumber(state.credits)} CR</small></div>
            <div><span>Cohérence globale</span><strong>${compatibility >= 75 ? 'Haute' : compatibility >= 55 ? 'Acceptable' : 'Fragile'}</strong><small>Qualité, intégrité, fraîcheur et symétrie</small></div>
          </div>
          <button class="button primary commit-button" data-action="commit-assembly" ${disabledAttributes(commit)}><span>Valider l’assemblage</span><small>${commit.available ? `${formatNumber(total)} crédits` : escapeHtml(commit.reason)}</small></button>
        </div>
      </section>

      <section class="catalog-panel">
        <div class="catalog-heading module-heading"><div><p class="eyebrow">CATALOGUE // ${escapeHtml(selectedSlot.label.toUpperCase())}</p><h2>Choisir un module</h2></div><span>${candidates.length} profils</span>${uiArt(moduleArt(selectedSlot.id), 'module-film')}</div>
        <div class="part-cards">
          ${candidates.map((part) => {
            const chosen = state.selectedParts[selectedSlot.id] === part.id;
            const composite = Math.round(part.quality * .42 + part.integrity * .36 + part.freshness * .22);
            return `<button class="part-card ${chosen ? 'selected' : ''}" data-action="select-part" data-slot="${selectedSlot.id}" data-part="${part.id}">
              <div class="part-card-top"><span class="part-sample">${brandMark('part-sample-art')}</span><span class="part-batch">${escapeHtml(part.batch)}</span><i>${chosen ? 'SÉLECTIONNÉ' : `${formatNumber(part.price)} CR`}</i></div>
              <h3>${escapeHtml(part.label)}</h3><p>${escapeHtml(part.description)}</p>${part.donor ? `<p class="donor-line">${provenanceBadge(part.provenance)} ${escapeHtml(part.donor.first)}, ${part.donor.age} ans · ${escapeHtml(part.donor.job)} · ${escapeHtml(part.donor.cause)}</p>` : ''}
              <div class="trait-line"><b>${escapeHtml(part.trait)}</b><span>Profil ${escapeHtml(part.profile)} · Donneur ${escapeHtml(part.donorCode)}</span></div>
              <div class="part-bars">
                <span><small>Qualité</small><i><b style="width:${part.quality}%"></b></i><strong>${part.quality}</strong></span>
                <span><small>Intégrité</small><i><b style="width:${part.integrity}%"></b></i><strong>${part.integrity}</strong></span>
                <span><small>Fraîcheur</small><i><b style="width:${part.freshness}%"></b></i><strong>${part.freshness}</strong></span>
              </div>
              <footer><span>Indice composite ${composite}</span><strong>${chosen ? 'RETIRER' : 'ATTRIBUER'}</strong></footer>
            </button>`;
          }).join('')}
        </div>
      </section>
    </section>
  </main>`;
}

function surgeryProgress() {
  const completed = state.surgery.scores.length;
  return { completed, total: SURGERY_STEPS.reduce((sum, step) => sum + step.passes, 0) };
}

function currentSurgeryStep() {
  return SURGERY_STEPS[Math.min(state.surgery.stepIndex, SURGERY_STEPS.length - 1)];
}

function surgeryTarget() {
  const step = currentSurgeryStep();
  const pass = state.surgery.scores.length;
  const raw = (String(state.seed).length * 17 + pass * 31 + state.surgery.stepIndex * 13) % 61;
  const width = step?.targetWidth || 20;
  return { left: 10 + raw * 0.72, width };
}

function renderSurgery() {
  const progress = surgeryProgress();
  const compatibility = calculateCompatibility(getSelectedPartObjects(state));
  const meanScore = state.surgery.scores.length ? state.surgery.scores.reduce((sum, score) => sum + score, 0) / state.surgery.scores.length : 0;
  const complete = state.surgery.complete;
  const step = currentSurgeryStep();
  const target = surgeryTarget();

  return `<main class="surgery-screen">
    <header class="protocol-header surgery-header">
      <div class="brand-mini">${brandMark('pulse')}<div><b>PROTOCOLE NEX // RÉANIMATION</b><small>${escapeHtml(state.profile.operatorName)} · ${escapeHtml(state.profile.labName)}</small></div></div>
      <div class="surgery-vitals"><span><i></i> CIRCUIT STABLE</span><span>ÉNERGIE ${Math.round(state.power)}%</span></div>
      <button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt('workshop', 'button-art')}</button>
    </header>

    <section class="surgery-layout">
      <aside class="surgery-sequence">
        <p class="eyebrow">SÉQUENCE OPÉRATOIRE</p>
        <h2>${progress.completed}/${progress.total} calibrations</h2>
        <div class="sequence-list">
          ${SURGERY_STEPS.map((item, index) => {
            const status = index < state.surgery.stepIndex || complete ? 'done' : index === state.surgery.stepIndex ? 'active' : '';
            return `<div class="sequence-step ${status}"><span>${status === 'done' ? 'OK' : String(index + 1).padStart(2, '0')}</span><div><b>${escapeHtml(item.short)}</b><small>${item.passes} verrouillages</small></div><i></i></div>`;
          }).join('')}
        </div>
        <div class="surgery-score-block">
          <span>Compatibilité anatomique<strong>${Math.round(compatibility)}%</strong></span>
          <span>Précision manuelle<strong>${Math.round(meanScore)}%</strong></span>
          <span>Qualité projetée<strong>${Math.round(state.surgery.quality || compatibility * .42)}%</strong></span>
        </div>
      </aside>

      <section class="surgery-main">
        <div class="surgery-visual panel">
          ${gameArt(ART.core.surgery, 'surgery-art', { width: 1600, height: 900 })}
          ${lockTrace(state.surgery.scores, progress.total)}
          <div class="visual-overlay"><span>CAM 03 // TABLE NEX</span><span>ENREGISTREMENT ACTIF</span></div>
          ${complete ? '<div class="awakening-flash"><span>IMPULSION ACCEPTÉE</span></div>' : ''}
        </div>

        ${complete ? `<section class="awakening-panel panel">
          <p class="eyebrow">DERNIÈRE DÉCISION AVANT L’ÉVEIL</p>
          <h1>Donnez-lui un nom.</h1>
          <p>Ce nom sera le premier mot stable du dossier et pourra devenir son premier repère d’identité.</p>
          <label class="name-field"><span>DÉSIGNATION DU SUJET</span><input id="creature-name" maxlength="28" value="${state.act === 5 ? 'L-7' : state.act === 4 ? 'Élu' : state.act === 3 ? 'Anonyme' : state.act === 2 ? 'Castor' : 'Lazarus'}" autocomplete="off" /></label>${state.act === 2 ? '<label class="name-field"><span>SECOND SUJET</span><input id="twin-name" maxlength="28" value="Pollux" autocomplete="off" /></label>' : ''}
          <div class="awakening-stats"><span><b>${Math.round(compatibility)}%</b> compatibilité</span><span><b>${Math.round(state.surgery.quality)}%</b> qualité</span><span><b>${state.surgery.assistanceUsed ? 'OUI' : 'NON'}</b> assistance</span></div>
          <button class="button primary danger-pulse large" data-action="finalize-surgery">Déclencher l’éveil</button>
        </section>` : `<section class="calibration-panel panel">
          <div class="calibration-copy"><div><p class="eyebrow">ÉTAPE ${String(state.surgery.stepIndex + 1).padStart(2, '0')}</p><h1>${escapeHtml(step.title)}</h1></div><span>PASSAGE ${state.surgery.passIndex + 1}/${step.passes}</span></div>
          <p>${escapeHtml(step.description)}</p>${explicitEnabled(state) ? `<p class="explicit-note">${escapeHtml(explicitText(state, 'surgery', step.id))}</p>` : ''}
          <div class="calibration-scope" aria-label="Mini-jeu de calibration">
            <div class="target-zone" style="left:${target.left}%;width:${target.width}%"><span>ZONE STABLE</span></div><div id="calibration-marker" class="calibration-marker"><i></i></div>
          </div>
          <div class="calibration-actions">
            <button class="button primary large" data-action="surgery-lock" aria-keyshortcuts="Space">${state.settings.reducedMotion ? 'VALIDER LA MESURE STATIQUE' : 'VERROUILLER AU SIGNAL'}</button>
            <button class="button secondary" data-action="surgery-assist" aria-keyshortcuts="A" ${state.difficulty === 'autopsy' ? 'disabled aria-disabled="true"' : ''}>Assistance automatique <small>score plafonné à 74</small></button>
          </div>
          <small class="control-hint">Clavier : Espace pour verrouiller · A pour l’assistance${state.settings.reducedMotion ? ' · le mode statique applique le plafond d’assistance' : ''}</small>
          <small class="fiction-note">La procédure NEX est une mécanique de science-fiction abstraite, sans correspondance médicale réelle.</small>
        </section>`}
      </section>

      <aside class="surgery-monitor panel">
        <p class="eyebrow">BIO-SIGNAL SYNTHÉTIQUE</p>
        ${gameArt(ART.ui.biosignal, 'tiny-pulse', { width: 1200, height: 240 })}
        <div class="monitor-readouts"><span><small>PERFUSION</small><b>${complete ? 'ACTIVE' : 'CALIBRATION'}</b></span><span><small>INTERFACE NEURALE</small><b>${progress.completed}/${progress.total}</b></span><span><small>TEMPÉRATURE</small><b>31,4° NEX</b></span><span><small>REJET PROJETÉ</small><b>${Math.max(3, Math.round(100 - compatibility))}%</b></span></div>
        <div class="score-history"><h3>Derniers verrouillages</h3>${state.surgery.scores.slice(-6).reverse().map((score, index) => `<span><i>${String(progress.completed - index).padStart(2, '0')}</i><b style="width:${score}%"></b><strong>${Math.round(score)}</strong></span>`).join('') || '<p>Aucune mesure.</p>'}</div>
      </aside>
    </section>
  </main>`;
}

function startCalibrationLoop() {
  const marker = document.querySelector('#calibration-marker');
  if (!marker) return;
  const reduced = Boolean((state?.settings || settingsCache).reducedMotion);
  if (reduced) {
    const target = surgeryTarget();
    calibrationPosition = target.left + target.width / 2;
    marker.style.left = `${calibrationPosition}%`;
    marker.classList.add('is-static');
    return;
  }
  const offset = state.surgery.scores.length * 0.173;
  const loop = (time) => {
    const speed = 2200;
    const cycle = (time / speed + offset) % 2;
    calibrationPosition = cycle <= 1 ? cycle * 100 : (2 - cycle) * 100;
    marker.style.left = `${calibrationPosition}%`;
    calibrationFrame = requestAnimationFrame(loop);
  };
  calibrationFrame = requestAnimationFrame(loop);
}

function currentObjective() {
  const creature = state.creature;
  if (state.campaignReady) return { title: 'Choisir une conclusion', text: 'Le protocole est arrivé à son terme. Consultez les issues rendues possibles par vos décisions.', tab: 'records', section: 'conclusion' };
  if (creature.needs.tissue <= 38 || creature.needs.infection >= 52) return { title: 'Stabiliser les tissus', text: 'L’intégrité biologique devient prioritaire. Un diagnostic ou un soin évitera une cascade de complications.', tab: 'clinic' };
  if (creature.needs.hydration <= 38) return { title: 'Rétablir l’hydratation', text: 'La déshydratation accélère les complications et la perte d’intégrité.', tab: 'habitat' };
  if (creature.needs.nutrition <= 38) return { title: 'Rétablir la nutrition', text: 'Les réserves sont basses. Nourrir le sujet protège les prochaines heures.', tab: 'habitat' };
  if (state.suspicion >= 68) return { title: 'Réduire l’exposition', text: 'La couverture du laboratoire est fragile. Évitez les approches directes et améliorez le camouflage.', tab: 'workshop' };
  if (!state.missionHistory.some((entry) => entry.day === state.day)) return { title: 'Préparer une sortie', text: 'Les réserves sont stables : choisissez une mission et une approche adaptées au profil du sujet.', tab: 'city' };
  if (creature.personality.trust < 42) return { title: 'Construire la confiance', text: 'La survie est assurée pour l’instant ; la qualité de la relation déterminera les conclusions possibles.', tab: 'habitat' };
  if (creature.attributes.cognition < 38 || creature.attributes.empathy < 34) return { title: 'Développer l’autonomie', text: 'Un apprentissage mesuré ouvre des solutions au-delà du simple contrôle.', tab: 'training' };
  return { title: 'Consolider le protocole', text: 'Maintenez les besoins, diversifiez les interactions et préparez plusieurs issues avant le jour 14.', tab: 'records', section: 'overview' };
}

function campaignProgress() {
  const elapsedHours = Math.max(0, (state.day - 1) * 24 + state.hour - 6);
  if (state.community) return clamp((((state.day - 1) % GEN_RULES.seasonLength) * 24 + state.hour) / (GEN_RULES.seasonLength * 24) * 100);
  return clamp(elapsedHours / ((CAMPAIGN_DAYS - 1) * 24) * 100);
}

function renderGame() {
  const creature = state.creature;
  const profile = behaviorProfile(state);
  const difficulty = DIFFICULTIES.find((item) => item.id === state.difficulty) || DIFFICULTIES[1];
  const progress = campaignProgress();
  const objective = currentObjective();
  const resting = creature.attributes.mobility < 22 || creature.needs.fatigue >= 86;
  const critical = creature.needs.tissue < 30 || creature.needs.infection > 70;
  const location = { 2: twinAlive(state) ? 'twins' : '', 3: 'morgue', 4: 'coldroom', 5: 'caisson' }[state.act];
  const habitatArt = actScene(location, explicitEnabled(state)) || (resting ? ART.core.habitatResting : ART.core.habitatStanding);
  const compactViewport = state.ui.activeTab === 'habitat' ? '' : 'compact';
  return `<main class="game-shell">
    <header class="game-header">
      <div class="brand-mini">${brandMark()}<div><b>LAZARUS // ASSEMBLY</b><small>${escapeHtml(state.profile.labName)} · ${escapeHtml(difficulty.title)}</small></div></div>
      <div class="campaign-clock"><div>${state.community ? `<span>SAISON <b>${seasonIndex(state)}</b> · JOUR <b>${String(state.day).padStart(2, '0')}</b></span>` : `<span>JOUR <b>${String(state.day).padStart(2, '0')}</b> / ${CAMPAIGN_DAYS}</span>`}<strong>${formatGameTime(state)}</strong></div><i><b style="width:${progress}%"></b></i></div>
      <div class="header-resources"><span title="Crédits"><b>CR</b>${formatNumber(state.credits)}</span><span title="Recherche"><b>RX</b>${formatNumber(state.research)}</span><span title="Énergie"><b>PW</b>${Math.round(state.power)}%</span><span class="${statTone('suspicion', state.suspicion)}" title="Suspicion"><b>SP</b>${Math.round(state.suspicion)}%</span></div>
      <div class="header-buttons"><button class="icon-button" data-action="quick-save" aria-label="Sauvegarder">${tabArt('records', 'button-art')}</button><button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt('workshop', 'button-art')}</button></div>
    </header>
    <h1 class="sr-only">Laboratoire de ${escapeHtml(state.profile.labName)}</h1>

    <div class="mobile-resource-hud" aria-label="Ressources essentielles"><span>Crédits<strong>CR ${formatNumber(state.credits)}</strong></span><span>Recherche<strong>RX ${formatNumber(state.research)}</strong></span><span>Énergie<strong>PW ${Math.round(state.power)}%</strong></span><span>Suspicion<strong>SP ${Math.round(state.suspicion)}%</strong></span></div>

    <div class="game-layout">
      <aside class="game-nav">
        <div class="subject-mini">${subjectPortrait('mini-portrait')}<div><strong>${escapeHtml(creature.name)}</strong><small>${escapeHtml(profile.title)}</small></div><i class="${statTone('tissue', creature.needs.tissue)}"></i></div>
        <nav role="tablist" aria-label="Sections du laboratoire">${TABS.map((tab) => `<button id="lab-tab-${tab.id}" role="tab" aria-selected="${state.ui.activeTab === tab.id}" aria-controls="game-tab-panel" aria-keyshortcuts="${tab.shortcut}" tabindex="${state.ui.activeTab === tab.id ? '0' : '-1'}" class="nav-tab ${state.ui.activeTab === tab.id ? 'active' : ''}" data-action="switch-tab" data-tab="${tab.id}" title="${escapeHtml(tab.label)} (${tab.shortcut})">${tabArt(tab.id, 'nav-tab-art')}<span>${escapeHtml(tab.label)}</span><kbd>${tab.shortcut}</kbd></button>`).join('')}</nav>
        <div class="nav-bottom"><button class="button secondary compact" data-action="sleep-until-morning"><span>Passer à 06:00</span><b>REPOS</b></button><small>Les besoins continuent d’évoluer.</small></div>
      </aside>

      <section class="game-main">
        <section class="game-objective-banner" aria-labelledby="daily-objective-title">${tabArt(objective.tab, 'objective-art')}<div><small class="eyebrow">OBJECTIF PRIORITAIRE</small><strong id="daily-objective-title">${escapeHtml(objective.title)}</strong><p>${escapeHtml(objective.text)}</p></div><button class="button secondary compact" data-action="follow-objective" data-tab="${objective.tab}" data-section="${objective.section || ''}" aria-label="Voir l’objectif : ${escapeHtml(objective.title)}">VOIR</button></section>
        <div class="lab-viewport panel ${compactViewport} ${resting ? 'is-resting' : 'is-standing'} ${critical ? 'is-critical' : ''}">
          ${gameArt(habitatArt, 'habitat-art', { width: 1600, height: 900 })}
          <div class="lab-viewport-top"><span>CAMÉRA // HABITAT PRINCIPAL</span><div><i class="live-dot"></i>EN DIRECT</div></div>
          <div class="subject-caption"><div><p class="eyebrow">SUJET ${escapeHtml(creature.id.slice(-6).toUpperCase())}</p><h2>${escapeHtml(creature.name)}</h2></div><span>${subjectPortrait('caption-portrait')}<b>${escapeHtml(profile.title)}</b></span></div>
        </div>
        <div id="game-tab-panel" class="tab-view" role="tabpanel" aria-labelledby="lab-tab-${state.ui.activeTab}" tabindex="0">${renderActiveTab()}</div>
      </section>

      <aside class="status-rail">
        ${state.twin ? renderTwinCard() : ''}
        <section class="status-section"><div class="status-title"><h3>État biologique</h3><span>${escapeHtml(tissueAssessment(state).title)}</span></div>${meter('Nutrition', creature.needs.nutrition, 'nutrition')}${meter('Hydratation', creature.needs.hydration, 'hydration')}${meter('Intégrité', creature.needs.tissue, 'tissue')}${meter('Complications', creature.needs.infection, 'infection')}${meter('Stress', creature.needs.stress, 'stress')}${meter('Fatigue', creature.needs.fatigue, 'fatigue')}</section>
        <section class="status-section inventory-section"><div class="status-title"><h3>Réserves</h3><span>${Object.values(state.inventory).reduce((a, b) => a + b, 0)} unités</span></div><div class="inventory-grid">${Object.entries(INVENTORY_DEFS).map(([key, def]) => `<div title="${escapeHtml(def.label)}"><b>${RESOURCE_CODES[key] || '—'}</b><span>${formatNumber(state.inventory[key])}</span><small>${escapeHtml(def.label)}</small></div>`).join('')}</div></section>
        <section class="status-section behavior-brief"><div class="status-title"><h3>Lecture comportementale</h3>${subjectPortrait('status-portrait')}</div><strong>${escapeHtml(profile.title)}</strong><p>${escapeHtml(profile.description)}</p><div class="trait-chips">${getDominantTraits(state, 3).map((trait) => `<span>${escapeHtml(trait.label)} ${Math.round(trait.value)}</span>`).join('')}</div></section>
      </aside>
    </div>
  </main>`;
}

function tabHeading(kicker, title, description, aside = '') {
  return `<header class="tab-heading"><div><p class="eyebrow">${escapeHtml(kicker)}</p><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div>${aside}</header>`;
}

function renderActiveTab() {
  switch (state.ui.activeTab) {
    case 'clinic': return renderClinicTab();
    case 'training': return renderTrainingTab();
    case 'city': return renderCityTab();
    case 'workshop': return renderWorkshopTab();
    case 'records': return renderRecordsTab();
    case 'habitat':
    default: return renderHabitatTab();
  }
}

function renderActionCards(section) {
  return `<div class="action-grid">${(ACTIONS[section] || []).map((action) => {
    const availability = actionAvailability(state, action);
    const repetitionNote = availability.repetition?.reduced ? `<small class="repetition-note">Rendement aujourd’hui : ${Math.round(availability.repetition.multiplier * 100)}% · variez les interactions</small>` : '';
    return `<button class="action-card" data-action="perform-action" data-id="${action.id}" ${disabledAttributes(availability)}>
      <span class="action-icon">${tabArt(section, 'action-art')}</span><div class="action-copy"><h3>${escapeHtml(action.title)}</h3><p>${escapeHtml(action.description)}</p><div class="action-meta"><span>TEMPS ${formatDuration(action.time)}</span>${resourceCost(action.costs)}</div>${repetitionNote}${availability.available ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</div>
    </button>`;
  }).join('')}</div>`;
}

function renderHabitatTab() {
  const profile = behaviorProfile(state);
  const survival = projectedSurvival(state);
  return `${tabHeading('HABITAT // RELATION ET BESOINS', 'Vivre avec ce que vous avez créé', 'Les gestes ordinaires modifient autant le sujet que les interventions techniques.', `<div class="tab-score"><span>Projection</span><b>${escapeHtml(survival.label)}</b><small>${survival.hours} h sans prise en charge</small></div>`)}
    <div class="insight-strip"><span class="insight-icon">${subjectPortrait('insight-portrait')}</span><div><strong>${escapeHtml(profile.title)}</strong><p>${escapeHtml(profile.description)}</p></div><div class="insight-values"><span>Confiance <b>${Math.round(state.creature.personality.trust)}</b></span><span>Attachement <b>${Math.round(state.creature.personality.attachment)}</b></span><span>Agressivité <b>${Math.round(state.creature.personality.aggression)}</b></span></div></div>
    ${state.community ? renderCommunityPanel() : ''}
    ${renderTouchPanel()}
    ${renderConversationPanel()}
    ${renderTwinActions()}
    ${renderActionCards('habitat')}`;
}

function renderClinicTab() {
  const assessment = tissueAssessment(state);
  const survival = projectedSurvival(state);
  return `${tabHeading('CLINIQUE NEX // ENTRETIEN FICTIONNEL', 'Maintenir une biologie impossible', 'Surveillez les jonctions, les complications et les réserves. Les traitements NEX n’existent que dans cet univers.', `<div class="tab-score ${assessment.level}"><span>Pronostic</span><b>${escapeHtml(assessment.title)}</b><small>${survival.score}% de stabilité</small></div>`)}
    <div class="clinic-dashboard">
      <section class="diagnostic-card"><div><p class="eyebrow">SYNTHÈSE</p><h2>${escapeHtml(assessment.title)}</h2><p>${escapeHtml(assessment.description)}</p>${explicitEnabled(state) ? `<p class="explicit-note">${escapeHtml(explicitText(state, 'tissue', assessment.level))}</p>` : ''}</div>${gameArt(ART.ui.biosignal, 'tiny-pulse', { width: 1200, height: 240 })}<footer><span>Intégrité <b>${Math.round(state.creature.needs.tissue)}%</b></span><span>Complications <b>${Math.round(state.creature.needs.infection)}%</b></span><span>Qualité initiale <b>${Math.round(state.creature.surgeryQuality)}%</b></span></footer></section>
      <section class="survival-card"><span class="survival-number">${Math.round(survival.score)}</span><div><strong>${escapeHtml(survival.label)}</strong><p>Projection algorithmique interne, sans valeur médicale réelle.</p></div></section>
    </div>
    ${renderGraftPanel()}
    ${renderActionCards('clinic')}`;
}

function renderTrainingTab() {
  const creature = state.creature;
  return `${tabHeading('ÉDUCATION // APPRENTISSAGE ÉMERGENT', 'Une créature n’est pas un objet programmable', 'Enseignez des compétences, construisez une relation ou imposez l’obéissance. Les résultats ne racontent pas la même histoire.', `<div class="tab-score"><span>Actions</span><b>${state.stats.compassionateActions} relationnelles</b><small>${state.stats.coerciveActions} coercitives</small></div>`)}
    <div class="training-dashboard"><section class="radar-panel">${radarChart(creature.attributes)}<div><p class="eyebrow">APTITUDES DOMINANTES</p>${getDominantTraits(state, 5).map((trait) => `<span><b>${escapeHtml(trait.label)}</b><i><u style="width:${trait.value}%"></u></i><strong>${Math.round(trait.value)}</strong></span>`).join('')}</div></section><section class="ethics-panel ${state.ethics >= 0 ? 'positive' : 'negative'}"><span>${tabArt('records', 'ethics-art')}</span><div><small>ORIENTATION ÉTHIQUE</small><strong>${state.ethics >= 15 ? 'Protectrice' : state.ethics <= -15 ? 'Instrumentale' : 'Ambivalente'}</strong><p>Indice interne : ${Math.round(state.ethics)}. Il influence les conclusions possibles.</p></div></section></div>
    ${renderActionCards('training')}`;
}

function selectedMission() {
  let mission = state.missions.find((item) => item.uid === state.ui.selectedMission);
  if (!mission) mission = state.missions.find((item) => !item.completed) || state.missions[0];
  if (mission) state.ui.selectedMission = mission.uid;
  return mission;
}

function renderMissionCard(item, selected) {
  return `<button class="mission-card ${item.uid === selected?.uid ? 'selected' : ''} ${item.completed ? 'completed' : ''}" data-action="select-mission" data-mission="${item.uid}"><span class="mission-icon">${uiArt(artFor('missions', item.id, ART.icons.tabs.city), 'mission-card-art')}</span><div><small>${escapeHtml(item.district)}</small><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(explicitText(state, 'missions', item.id, item.description))}</p><footer><span>TEMPS ${item.time} h</span><span>Risque ${Math.round(item.risk)}%</span><span>${item.completed ? escapeHtml(humanizeStat(item.result?.tier || 'success')) : 'Disponible'}</span></footer></div></button>`;
}

function renderApproachCard(mission, approach) {
  const availability = missionAvailability(state, mission, approach);
  const forecast = missionForecast(state, mission, approach);
  const detail = availability.available && forecast
    ? `${forecast.label} · issue utile ${forecast.viableChance}% · succès franc ${forecast.successChance}% · risque ${Math.round(forecast.risk)}`
    : availability.reason;
  return `<button class="approach-card forecast-${availability.available ? forecast?.id || 'uncertain' : 'locked'}" data-action="resolve-mission" data-mission="${mission.uid}" data-approach="${approach.id}" ${disabledAttributes(availability)}><span>${tabArt('city', 'approach-art')}</span><div><strong>${escapeHtml(approach.title)}</strong><p>${escapeHtml(approach.description)}</p><small>${escapeHtml(detail)}</small></div></button>`;
}

function renderCityTab() {
  const base = state.act === 5 ? renderCaissonTab() + renderCityMissions() : state.act === 3 ? renderSurfaceTab() : state.act === 4 ? renderFarmTab() : renderCityMissions();
  return base + renderExcursionsPanel();
}

function renderCityMissions() {
  const mission = selectedMission();
  const exposure = state.suspicion < 35 ? 'Couverture crédible' : state.suspicion < 70 ? 'Anomalies remarquées' : 'Enquête probable';
  const missionPlan = mission
    ? `<section class="mission-plan panel">
        <div class="mission-plan-art">${gameArt(artFor('missions', mission.id), 'mission-image', { width: 1200, height: 800 })}<span>${escapeHtml(mission.district)}</span></div>
        <div class="mission-plan-head"><span>${tabArt('city', 'mission-plan-icon')}</span><div><p class="eyebrow">PLANIFICATION</p><h2>${escapeHtml(mission.title)}</h2><small>${escapeHtml(mission.district)} · ${mission.time} h</small></div></div>
        <p>${escapeHtml(explicitText(state, 'missions', mission.id, mission.description))}</p>
        <div class="expected-rewards"><small>RÉCUPÉRATION POSSIBLE</small><div>${Object.entries(mission.rewards).map(([key, range]) => `<span><b>${RESOURCE_CODES[key] || '—'}</b>${escapeHtml(humanizeStat(key))} ${Array.isArray(range) ? `${range[0]}–${range[1]}` : range}</span>`).join('')}</div></div>
        <h3>Choisir une approche</h3><div class="approach-list">${APPROACHES.map((approach) => renderApproachCard(mission, approach)).join('')}</div>
      </section>`
    : '<section class="mission-plan empty-state">Aucune mission disponible.</section>';
  return `${tabHeading('EXTÉRIEUR // VILLE CONTEMPORAINE', 'Sortir sans révéler l’impossible', 'Récupérez de quoi maintenir le laboratoire. La réussite dépend du corps assemblé, de l’éducation et de votre discrétion.', `<div class="tab-score ${statTone('suspicion', state.suspicion)}"><span>Exposition publique</span><b>${Math.round(state.suspicion)}% suspicion</b><small>${exposure}</small></div>`)}
    <div class="mission-layout"><div class="mission-list">${state.missions.map((item) => renderMissionCard(item, mission)).join('')}</div>${missionPlan}</div>`;
}

function renderWorkshopTab() {
  return `${tabHeading('ATELIER // INFRASTRUCTURE CLANDESTINE', 'Transformer un sous-sol en refuge', 'Les installations réduisent les risques ou améliorent l’apprentissage. Chaque dépense ferme d’autres possibilités.', `<div class="tab-score"><span>Infrastructure</span><b>${Object.values(state.upgrades).reduce((sum, level) => sum + level, 0)} niveaux</b><small>${formatNumber(state.credits)} crédits disponibles</small></div>`)}
    ${state.community ? renderRoomsPanel() : ''}
    <div class="upgrade-grid">${UPGRADES.map((upgrade) => {
      const availability = upgradeAvailability(state, upgrade);
      const level = state.upgrades[upgrade.id] || 0;
      return `<article class="upgrade-card ${level >= upgrade.levelMax ? 'maxed' : ''}"><div class="upgrade-top"><span>${tabArt('workshop', 'upgrade-art')}</span><div><small>NIVEAU ${level}/${upgrade.levelMax}</small><h3>${escapeHtml(upgrade.title)}</h3></div></div><p>${escapeHtml(upgrade.description)}</p><div class="level-pips">${Array.from({ length: upgrade.levelMax }, (_, index) => `<i class="${index < level ? 'filled' : ''}"></i>`).join('')}</div><footer><div>${availability.cost ? resourceCost(availability.cost) : '<span class="cost-free">Installation complète</span>'}</div><button class="button ${availability.available ? 'primary' : 'secondary'} compact" data-action="buy-upgrade" data-id="${upgrade.id}" ${disabledAttributes(availability)}>${level >= upgrade.levelMax ? 'MAXIMUM' : 'INSTALLER'}</button></footer>${!availability.available && level < upgrade.levelMax ? `<small class="unavailable">${escapeHtml(availability.reason)}</small>` : ''}</article>`;
    }).join('')}</div>`;
}

function renderRecordsTab() {
  const sections = [
    ['overview', 'Vue générale'], ['anatomy', 'Anatomie'], ['identity', 'Identités'], ['journal', 'Journal'], ['saves', 'Sauvegardes'], ['conclusion', 'Conclusion']
  ];
  return `${tabHeading('DOSSIER LAZARUS // ARCHIVES', 'Tout ce que le laboratoire sait', 'Anatomie, décisions, incidents et possibilités de sortie sont consignés ici.', '')}
    <nav class="records-nav" aria-label="Sections du dossier">${sections.map(([id, label]) => `<button aria-current="${state.ui.recordsSection === id ? 'page' : 'false'}" class="${state.ui.recordsSection === id ? 'active' : ''}" data-action="records-section" data-section="${id}">${escapeHtml(label)}</button>`).join('')}</nav>
    <div class="records-content">${renderRecordsSection()}</div>`;
}

function renderIdentitySection() {
  const explicit = explicitEnabled(state);
  const availability = investigationAvailability(state);
  const fragments = identityFragments(state);
  const total = Object.keys(DONOR_FRAGMENTS).length;
  const stanceAvailability = identityStanceAvailability(state);
  const chosen = state.identity?.stance ? IDENTITY_STANCES[state.identity.stance] : null;
  const fragmentCards = fragments.map((fragment) => `<article class="identity-fragment panel"><header><small>${escapeHtml(fragment.slot?.label || '')} · DONNEUR ${escapeHtml(fragment.donorCode)}</small><h3>${escapeHtml(fragment.title)}</h3></header><p>${escapeHtml(fragment.life)}</p><p class="identity-memory">${escapeHtml(fragment.memory)}</p>${explicit ? `<p class="explicit-note">${escapeHtml(fragment.explicit)}</p>` : ''}</article>`).join('');
  const stances = chosen
    ? `<section class="identity-stance chosen panel"><p class="eyebrow">IDENTITÉ TRANCHÉE</p><h2>${escapeHtml(chosen.title)}</h2><p>${escapeHtml(explicit ? chosen.explicit : chosen.text)}</p></section>`
    : `<section class="identity-stances"><header><p class="eyebrow">À QUI APPARTIENT CE CORPS ?</p><h2>Décider de son identité</h2><p>${escapeHtml(stanceAvailability.available ? 'Décision irréversible. Elle oriente durablement sa personnalité.' : stanceAvailability.reason)}</p></header><div class="identity-stance-grid">${Object.values(IDENTITY_STANCES).map((stance) => `<button class="identity-stance panel" data-action="identity-stance" data-stance="${stance.id}" ${disabledAttributes(stanceAvailability)}><strong>${escapeHtml(stance.title)}</strong><p>${escapeHtml(explicit ? stance.explicit : stance.text)}</p><small>${escapeHtml(summarizeEffects(stance.effects))}</small></button>`).join('')}</div></section>`;
  return `<div class="identity-record"><section class="identity-intro panel"><div><p class="eyebrow">IDENTITÉS RÉSIDUELLES // ${fragments.length}/${total} DONNEURS</p><h2>Les morts qui l’habitent</h2><p>Recoupez registres, avis de décès et dossiers de prélèvement pour découvrir qui étaient les donneurs. Chaque révélation éveille des souvenirs qui ne lui appartiennent pas.</p></div><div class="identity-action"><span>TEMPS ${formatDuration(IDENTITY_RULES.time)}</span>${resourceCost(IDENTITY_RULES.costs)}<button class="button primary" data-action="investigate-donor" ${disabledAttributes(availability)}>ENQUÊTER SUR UN DONNEUR</button>${availability.available ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</div></section>${fragmentCards ? `<div class="identity-fragments">${fragmentCards}</div>` : '<p class="identity-empty">Aucun donneur identifié pour l’instant.</p>'}${stances}</div>`;
}

function renderRecordsSection() {
  const creature = state.creature;
  switch (state.ui.recordsSection) {
    case 'anatomy':
      return `<div class="anatomy-record"><section class="anatomy-figure panel">${gameArt(ART.core.assembly, 'anatomy-assembly-art', { width: 1600, height: 900 })}<div>${compatibilityRing(creature.compatibility, 'Compatibilité')}</div></section><section class="anatomy-table panel"><header><h2>Origine des modules</h2><span>Qualité opératoire ${Math.round(creature.surgeryQuality)}%</span></header>${creature.parts.map((part) => { const slot = SLOT_DEFS.find((item) => item.id === part.slotId); return `<article><span class="module-code">${uiArt(moduleArt(part.slotId), 'module-film module-record-art') || escapeHtml(slot?.short || 'NEX')}</span><div><strong>${escapeHtml(slot?.label || part.slotId)}</strong><p>${escapeHtml(part.label)} · ${escapeHtml(part.trait)}</p><small>Donneur ${escapeHtml(part.donorCode)} · Profil ${escapeHtml(part.profile)}</small></div><div class="part-quality"><b>${Math.round(part.quality)}</b><small>qualité</small></div></article>`; }).join('')}</section></div>`;
    case 'identity':
      return renderIdentitySection();
    case 'journal': {
      const summary = state.dailySummary;
      const milestoneLabels = { walk: 'Marche autonome', word: 'Communication intentionnelle', empathy: 'Réponse empathique', stable: 'Homéostasie avancée', bond: 'Lien réciproque' };
      return `<div class="journal-stack">
        ${summary ? `<section class="protocol-snapshot panel"><header><div><p class="eyebrow">BILAN ACTUEL // JOUR ${summary.day}</p><h2>${escapeHtml(summary.title || 'État du protocole')}</h2></div>${subjectPortrait('snapshot-portrait')}</header><div><span><small>Comportement</small><b>${escapeHtml(summary.behavior.title)}</b></span><span><small>Biologie</small><b>${escapeHtml(summary.tissue.title)}</b></span><span><small>Projection</small><b>${escapeHtml(summary.survival.label)}</b></span><span><small>Suspicion</small><b>${Math.round(summary.suspicion)}%</b></span></div></section>` : ''}
        <section class="history-cards"><article class="panel"><header>${tabArt('city', 'history-art')}<div><small>SORTIES</small><strong>${state.missionHistory.length}</strong></div></header>${state.missionHistory.slice(0, 3).map((entry) => `<p><b>J${entry.day}</b> ${escapeHtml(entry.title)} <small>${escapeHtml(humanizeStat(entry.tier))} · ${Math.round(entry.score)}</small></p>`).join('') || '<p>Aucune sortie consignée.</p>'}</article><article class="panel"><header>${tabArt('records', 'history-art')}<div><small>DÉCISIONS</small><strong>${state.eventHistory.length}</strong></div></header>${state.eventHistory.slice(0, 3).map((entry) => `<p><b>J${entry.day}</b> ${escapeHtml(entry.title)} <small>${escapeHtml(entry.choiceLabel)}</small></p>`).join('') || '<p>Aucune décision critique consignée.</p>'}</article><article class="panel"><header>${brandMark('history-art')}<div><small>JALONS</small><strong>${state.milestones.length}</strong></div></header>${state.milestones.map((id) => `<p>${escapeHtml(milestoneLabels[id] || id)}</p>`).join('') || '<p>Aucun jalon atteint.</p>'}</article></section>
        <section class="journal panel"><header><div><h2>Journal chronologique</h2><p>${state.log.length} entrées conservées localement.</p></div><span>J${state.day} · ${formatGameTime(state)}</span></header><div class="journal-list">${state.log.map((entry) => `<article class="log-${entry.type}"><time>J${entry.day} · ${formatGameTime(entry.hour)}</time><i></i><p>${escapeHtml(entry.text)}</p></article>`).join('')}</div></section>
      </div>`;
    }
    case 'saves':
      return `<section class="save-center panel"><div class="save-hero">${tabArt('records', 'save-art')}<div><p class="eyebrow">DONNÉES LOCALES</p><h2>Votre laboratoire vous appartient</h2><p>La sauvegarde automatique reste dans ce navigateur. L’export JSON permet de la déplacer vers un autre appareil.</p></div></div><div class="save-actions"><button class="button primary" data-action="quick-save">Sauvegarder maintenant</button><button class="button secondary" data-action="export-save">Exporter en JSON</button><button class="button secondary" data-action="import-save">Importer un fichier</button><button class="button danger" data-action="confirm-delete-save">Effacer la sauvegarde</button></div><div class="save-meta"><span>Créée le <b>${new Date(state.createdAt).toLocaleString('fr-FR')}</b></span><span>Dernière modification <b>${new Date(state.updatedAt).toLocaleString('fr-FR')}</b></span><span>Version <b>${escapeHtml(state.version)}</b></span></div></section>`;
    case 'conclusion':
      return renderConclusionRecord();
    case 'overview':
    default: {
      const profile = behaviorProfile(state);
      const assessment = tissueAssessment(state);
      return `<div class="record-overview"><section class="subject-record panel"><div class="record-id">${subjectPortrait('record-portrait')}<div><p class="eyebrow">SUJET ${escapeHtml(creature.id.slice(-6).toUpperCase())}</p><h2>${escapeHtml(creature.name)}</h2><small>Éveillé le ${new Date(creature.bornAt).toLocaleString('fr-FR')}</small></div></div><div class="record-status"><span><small>Comportement</small><b>${escapeHtml(profile.title)}</b></span><span><small>Biologie</small><b>${escapeHtml(assessment.title)}</b></span><span><small>Éthique opérateur</small><b>${Math.round(state.ethics)}</b></span></div></section><section class="record-metrics panel"><div><span>${Math.round(creature.compatibility)}%</span><small>Compatibilité</small></div><div><span>${state.stats.daysStable}</span><small>Jours stables</small></div><div><span>${state.stats.successfulMissions}</span><small>Sorties réussies</small></div><div><span>${state.milestones.length}</span><small>Jalons</small></div><div><span>${state.stats.actions}</span><small>Interactions</small></div><div><span>${Math.round(state.stats.maxSuspicion)}%</span><small>Suspicion max.</small></div></section><section class="record-traits panel"><header><h2>Profil actuel</h2>${subjectPortrait('trait-portrait')}</header><p>${escapeHtml(profile.description)}</p>${getDominantTraits(state, 6).map((trait) => `<div><span>${escapeHtml(trait.label)}</span><i><b style="width:${trait.value}%"></b></i><strong>${Math.round(trait.value)}</strong></div>`).join('')}</section><section class="record-radar panel">${radarChart(creature.attributes, 290)}</section></div>`;
    }
  }
}

function renderConclusionRecord() {
  if (state.day < CAMPAIGN_DAYS) {
    const percent = campaignProgress();
    return `<section class="conclusion-locked panel"><span class="lock-sigil">${CAMPAIGN_DAYS - state.day + 1}</span><div><p class="eyebrow">PROTOCOLE EN COURS</p><h2>La conclusion s’ouvrira au jour ${CAMPAIGN_DAYS}</h2><p>Il reste environ ${Math.max(0, CAMPAIGN_DAYS - state.day)} jours pour stabiliser le corps, développer son autonomie et décider quelle relation vous construisez.</p><i><b style="width:${percent}%"></b></i><small>${Math.round(percent)}% du protocole écoulé</small></div></section>`;
  }
  const options = campaignOptions(state);
  return `<section class="ending-options"><header><p class="eyebrow">JOUR ${CAMPAIGN_DAYS} // DÉCISION IRRÉVERSIBLE</p><h2>Que devient ${escapeHtml(state.creature.name)} ?</h2><p>Les possibilités reflètent son état réel et vos méthodes. Une conclusion verrouillée peut être comprise, mais pas choisie.</p></header><div class="ending-option-grid">${options.map((option) => `<article class="ending-option ${option.available ? '' : 'locked'}">${uiArt(artFor('endings', option.id, ART.branding.mark, explicitEnabled(state)), 'ending-option-art')}<div><small>SCORE ${Math.round(option.score)}</small><h3>${escapeHtml(option.title.replace(/^Fin — /, ''))}</h3><p>${escapeHtml(explicitText(state, 'endings', option.id, option.text))}</p><em>${escapeHtml(option.reason)}</em></div><button class="button ${option.available ? 'primary' : 'secondary'}" data-action="choose-ending" data-ending="${option.id}" ${disabledAttributes(option)}>${option.available ? 'CHOISIR CETTE FIN' : 'CONDITION INSUFFISANTE'}</button></article>`).join('')}</div></section>`;
}

function renderEnding() {
  const ending = state.ending;
  const creature = state.creature;
  const profile = creature ? behaviorProfile(state) : null;
  return `<main class="ending-screen ending-${escapeHtml(ending?.tone || 'ambiguous')}">
    <div class="ending-background">${gameArt(artFor('endings', ending?.id, '', explicitEnabled(state)), 'ending-art', { eager: true, width: 1600, height: 900 })}<i></i></div>
    <header><div class="brand-mini">${brandMark()}<div><b>LAZARUS // ASSEMBLY</b><small>DOSSIER CLOS</small></div></div><button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt('workshop', 'button-art')}</button></header>
    <section class="ending-story">
      <span class="ending-icon">${brandMark('ending-mark')}</span>
      <p class="eyebrow">CONCLUSION // JOUR ${state.day} · ${formatGameTime(state)}</p>
      <h1>${escapeHtml((ending?.title || 'Fin du protocole').replace(/^Fin — /, ''))}</h1>
      <p class="ending-text">${escapeHtml(explicitText(state, 'endings', ending?.id, ending?.text || ''))}</p>
      ${creature ? `<div class="ending-subject">${subjectPortrait('ending-portrait')}<div><strong>${escapeHtml(creature.name)}</strong><small>${escapeHtml(profile.title)} · intégrité ${Math.round(creature.needs.tissue)}% · confiance ${Math.round(creature.personality.trust)}%</small></div></div>` : ''}
      <div class="ending-stats"><span><b>${state.stats.actions}</b> interactions</span><span><b>${state.stats.daysStable}</b> jours stables</span><span><b>${state.stats.successfulMissions}</b> sorties réussies</span><span><b>${Math.round(state.ethics)}</b> indice éthique</span><span><b>${Math.round(state.stats.maxSuspicion)}%</b> suspicion max.</span></div>
      <div class="ending-actions"><button class="button primary large" data-action="new-protocol">Nouveau protocole</button><button class="button secondary large" data-action="export-save">Exporter ce dossier</button><button class="text-button" data-action="go-title">Retour au titre</button></div>
    </section>
  </main>`;
}

function modalFrame(content, options = {}) {
  const size = options.size || 'medium';
  return `<div class="modal-backdrop" data-modal-backdrop="true"><section class="modal modal-${size}" role="dialog" aria-modal="true" aria-labelledby="modal-title">${options.closable === false ? '' : `<button class="modal-close" data-action="close-modal" aria-label="Fermer">${brandMark('modal-close-art')}</button>`}${content}</section></div>`;
}

function renderModalLayer() {
  let markup = '';
  let modalKey = '';
  if (activeCinematic) markup = renderCinematic();
  else if (activePrologue) markup = renderPrologueModal();
  else if (activeCrisis) markup = renderCrisisModal();
  else if (state?.excursions?.active) markup = renderExcursionModal();
  else if (activeDialogue) markup = renderDialogueModal();
  else if (activeModal === 'settings') markup = renderSettingsModal();
  else if (activeModal === 'help') markup = renderHelpModal();
  else if (activeModal === 'new-game') markup = renderNewGameModal();
  else if (activeModal === 'delete') markup = renderDeleteModal();
  else if (activeModal === 'assembly-confirm') markup = renderAssemblyConfirmModal();
  else if (activeModal === 'ending-confirm') markup = renderEndingConfirmModal();
  else if (transientMissionResult) markup = renderMissionResultModal();
  else if (state?.pendingEvent) markup = renderEventModal();
  else if (state?.ui?.tutorialOpen) markup = renderTutorialModal();

  if (!activeCinematic && activePrologue) modalKey = `prologue:${activePrologue.step}`;
  else if (!activeCinematic && activeCrisis) modalKey = `crisis:${activeCrisis.index}`;
  else if (!activeCinematic && state?.excursions?.active) modalKey = `excursion:${state.excursions.active.id}:${state.excursions.active.node}`;
  else if (activeCinematic) modalKey = `cine:${activeCinematic.data.id}:${activeCinematic.index}`;
  else if (activeDialogue) modalKey = `dlg:${activeDialogue.topicId}:${activeDialogue.nodeId}:${activeDialogue.closeText ? 'end' : 'open'}`;
  else if (activeModal) modalKey = activeModal;
  else if (transientMissionResult) modalKey = `mission:${transientMissionResult.mission.uid}`;
  else if (state?.pendingEvent) modalKey = `event:${state.pendingEvent.id}`;
  else if (state?.ui?.tutorialOpen) modalKey = `tutorial:${state.ui.tutorialIndex}`;

  const wasOpen = Boolean(renderedModalKey);
  const opening = Boolean(modalKey && modalKey !== renderedModalKey);
  if (opening && !wasOpen) modalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modalRoot.innerHTML = markup;
  localizeDom(modalRoot);

  if (markup) {
    if (opening) {
      const initialFocus = modalRoot.querySelector('[autofocus], input:not([type="hidden"]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      initialFocus?.focus({ preventScroll: true });
    }
    app.inert = true;
    app.setAttribute('aria-hidden', 'true');
  } else {
    app.inert = false;
    app.removeAttribute('aria-hidden');
    if (wasOpen) {
      const returnTarget = modalReturnFocus?.isConnected ? modalReturnFocus : app;
      requestAnimationFrame(() => returnTarget.focus({ preventScroll: true }));
      modalReturnFocus = null;
    }
  }
  renderedModalKey = modalKey;
}

function renderSettingsModal() {
  const settings = state?.settings || settingsCache;
  const volume = Math.round((settings.volume ?? 0.75) * 100);
  const content = `<header class="modal-header"><p class="eyebrow">SYSTÈME</p><h2 id="modal-title">Paramètres</h2><p>Les options d’accessibilité sont appliquées immédiatement.</p></header><div class="settings-list">
    ${[
      ['audio', 'Effets sonores', 'Signaux procéduraux de l’interface.'],
      ['ambient', 'Ambiance du laboratoire', 'Bourdonnement continu généré dans le navigateur.'],
      ['reducedMotion', 'Réduire les mouvements', 'Ralentit ou supprime les animations décoratives.'],
      ['largeText', 'Texte agrandi', 'Augmente la taille des informations importantes.'],
      ['highContrast', 'Contraste renforcé', 'Accentue les contours et les niveaux de gris.'],
      ['tutorial', 'Tutoriel au réveil', 'Affiche quatre écrans d’aide lors d’une nouvelle partie.'],
      ['cinematics', 'Cinématiques', 'Séquences d’introduction, d’éveil, de dernière nuit et d’épilogue. Toujours passables avec Échap.'],
      ['explicit', 'Mode Explicite (18+)', EXPLICIT_WARNING]
    ].map(([key, label, text]) => `<label class="setting-row"><span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(text)}</small></span><input type="checkbox" data-setting="${key}" ${settings[key] ? 'checked' : ''}/><i></i></label>`).join('')}
    <label class="volume-setting"><span><strong>Langue / Language</strong><small>Le contenu de jeu est traduit ; l’interface anglaise est en cours (bêta). Rechargement automatique.</small></span><select data-locale aria-label="Langue">${LOCALES.map((l) => `<option value="${l.id}" ${l.id === ACTIVE_LOCALE ? 'selected' : ''}>${escapeHtml(l.label)}</option>`).join('')}</select></label>
    <label class="volume-setting"><span><strong>Volume général</strong><small>Règle les signaux et l’ambiance sans modifier leur équilibre.</small></span><input type="range" min="0" max="1" step="0.05" value="${volume / 100}" data-setting="volume" aria-label="Volume général"/><output data-volume-output>${volume}%</output></label>
  </div><footer class="modal-footer settings-footer">${state ? '<button class="button secondary" data-action="open-help">Aide et commandes</button><button class="button secondary" data-action="save-go-title">Sauvegarder et revenir au titre</button>' : ''}<button class="button secondary" data-action="toggle-fullscreen">Plein écran (F)</button><a class="text-button" href="./PRIVACY.md" target="_blank" rel="noopener">Confidentialité</a><button class="button primary" data-action="close-modal">Terminé</button></footer>`;
  return modalFrame(content, { size: 'small' });
}

function renderHelpModal() {
  const content = `<header class="modal-header"><p class="eyebrow">DOSSIER D’ORIENTATION</p><h2 id="modal-title">Créer, éveiller, élever</h2><p>LAZARUS // ASSEMBLY est une simulation narrative solo. Elle ne cherche pas à enseigner une procédure réelle.</p></header><div class="help-grid"><article><span>01</span><div><h3>Assembler</h3><p>Choisissez un encéphale, une tête, un tronc, deux organes et quatre membres. Prix, qualité, profil et symétrie déterminent la compatibilité.</p></div></article><article><span>02</span><div><h3>Réanimer</h3><p>Verrouillez douze calibrations. Votre précision se combine à la compatibilité pour créer l’état de départ du sujet.</p></div></article><article><span>03</span><div><h3>Élever</h3><p>Nourrissez, soignez, dialoguez et enseignez. Besoins, aptitudes et personnalité évoluent en continu.</p></div></article><article><span>04</span><div><h3>Rester caché</h3><p>Les ressources viennent de sorties en ville. Plus elles sont directes, plus la suspicion et le danger augmentent.</p></div></article><article><span>05</span><div><h3>Assumer</h3><p>Au jour 14, les fins disponibles dépendent de l’autonomie, du lien, des méthodes et de la santé du sujet.</p></div></article><article><span>06</span><div><h3>Commandes</h3><p>Souris, tactile, clavier ou manette. Touches 1 à 6 ou LB/RB : onglets. Échap ou B : fermer. F ou Select : plein écran. Espace : faire avancer une cinématique.</p></div></article></div><div class="fiction-banner"><b>Science-fiction responsable</b><p>Le fluide NEX, les greffes, la réanimation et leurs instruments sont volontairement abstraits et impossibles à reproduire.</p></div><footer class="modal-footer"><button class="button primary" data-action="close-modal">Compris</button></footer>`;
  return modalFrame(content, { size: 'large' });
}

function renderNewGameModal() {
  const content = `<header class="modal-header danger"><p class="eyebrow">SAUVEGARDE EXISTANTE</p><h2 id="modal-title">Ouvrir un nouveau protocole ?</h2><p>Le nouveau dossier remplacera la sauvegarde automatique actuelle lorsque vous validerez le formulaire. Exportez d’abord le dossier depuis l’onglet Sauvegardes si vous souhaitez le conserver.</p></header><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Conserver le dossier actuel</button><button class="button danger" data-action="confirm-new-protocol">Préparer un nouveau dossier</button></footer>`;
  return modalFrame(content, { size: 'small', closable: false });
}

function renderDeleteModal() {
  const content = `<header class="modal-header danger"><p class="eyebrow">OPÉRATION IRRÉVERSIBLE</p><h2 id="modal-title">Effacer la sauvegarde ?</h2><p>Le fichier local de ce navigateur sera supprimé. Un export JSON déjà téléchargé restera intact.</p></header><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Annuler</button><button class="button danger" data-action="delete-save">Effacer définitivement</button></footer>`;
  return modalFrame(content, { size: 'small' });
}

function renderAssemblyConfirmModal() {
  const selectedParts = getSelectedPartObjects(state);
  const compatibility = calculateCompatibility(selectedParts);
  const total = selectedCost(state);
  const commit = canCommitAssembly(state);
  const content = `<header class="modal-header has-brand-art">${brandMark('confirm-art')}<p class="eyebrow">POINT DE NON-RETOUR</p><h2 id="modal-title">Engager cet assemblage ?</h2><p>Les neuf modules seront achetés et scellés. Le catalogue ne sera plus accessible pendant ce protocole.</p></header><div class="confirmation-summary"><span><small>Modules</small><b>${selectedParts.length}/9</b></span><span><small>Compatibilité</small><b>${Math.round(compatibility)}%</b></span><span><small>Coût</small><b>${formatNumber(total)} CR</b></span><span><small>Reste</small><b>${formatNumber(state.credits - total)} CR</b></span></div><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Revoir les modules</button><button class="button primary" data-action="confirm-commit-assembly" ${disabledAttributes(commit)}>Confirmer l’assemblage</button></footer>`;
  return modalFrame(content, { size: 'small', closable: false });
}

function renderEndingConfirmModal() {
  const option = campaignOptions(state).find((item) => item.id === pendingEndingId);
  if (!option) return modalFrame('<header class="modal-header danger"><h2 id="modal-title">Conclusion indisponible</h2><p>Cette issue ne correspond plus à l’état courant du dossier.</p></header><footer class="modal-footer"><button class="button primary" data-action="close-modal">Retour</button></footer>', { size: 'small' });
  const content = `<header class="modal-header has-brand-art">${brandMark('confirm-art')}<p class="eyebrow">DÉCISION IRRÉVERSIBLE</p><h2 id="modal-title">${escapeHtml(option.title.replace(/^Fin — /, ''))}</h2><p>${escapeHtml(explicitText(state, 'endings', option.id, option.text))}</p></header><div class="ending-confirm-score"><span>Score d’issue</span><strong>${Math.round(option.score)}</strong><p>${escapeHtml(option.reason)}</p></div><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Comparer les issues</button><button class="button primary" data-action="confirm-ending" data-ending="${option.id}" ${disabledAttributes(option)}>Clore le dossier</button></footer>`;
  return modalFrame(content, { size: 'small', closable: false });
}

function renderMissionResultModal() {
  const result = transientMissionResult;
  const titles = { exceptional: 'Récupération exceptionnelle', success: 'Sortie réussie', partial: 'Retour difficile', failure: 'Sortie compromise' };
  const tone = result.tier === 'failure' ? 'danger' : result.tier === 'partial' ? 'warning' : 'success';
  const content = `<header class="modal-header has-art result-${tone}">${gameArt(artFor('missions', result.mission.id), 'modal-header-art', { width: 1200, height: 800 })}${uiArt(artFor('missions', result.mission.id, ART.icons.tabs.city), 'result-icon')}<p class="eyebrow">COMPTE RENDU EXTÉRIEUR</p><h2 id="modal-title">${escapeHtml(titles[result.tier])}</h2><p>${escapeHtml(result.mission.title)} · approche ${escapeHtml(result.approach.title.toLowerCase())}</p></header><div class="result-score"><span><small>SCORE D’ISSUE</small><b>${Math.round(result.score)}</b></span><i><b style="width:${clamp(result.score)}%"></b></i></div><div class="result-rewards"><h3>Ressources récupérées</h3>${Object.keys(result.rewards).length ? Object.entries(result.rewards).map(([key, value]) => `<span><b>${RESOURCE_CODES[key] || '—'}</b><strong>+${formatNumber(value)}</strong><small>${escapeHtml(humanizeStat(key))}</small></span>`).join('') : '<p>Aucune ressource exploitable n’a été ramenée.</p>'}</div><p class="result-consequence">Suspicion : +${Math.round(result.suspicionGain)}. Le temps et l’état du sujet ont continué d’évoluer pendant la sortie.</p><footer class="modal-footer"><button class="button primary" data-action="close-mission-result">Fermer le rapport</button></footer>`;
  return modalFrame(content, { size: 'medium', closable: false });
}

function renderCinematic() {
  const { data, index } = activeCinematic;
  const shot = data.shots[index];
  const explicit = explicitEnabled(state || settingsCache);
  const lines = (explicit && shot.explicit) ? shot.explicit : shot.lines;
  const src = campaignCinematicArt(data.id, index, explicit) || artFor(shot.art[0], shot.art[1], ART.core.title, explicit);
  const last = index >= data.shots.length - 1;
  return `<div class="cinematic-layer" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">
    ${gameArt(src, 'cinematic-art', { eager: true, width: 1600, height: 900 })}<i class="cinematic-shade" aria-hidden="true"></i>
    <div class="cinematic-bars" aria-hidden="true"><span></span><span></span></div>
    <section class="cinematic-copy" aria-live="polite">
      ${shot.kicker ? `<p class="eyebrow cinematic-kicker">${escapeHtml(cinematicText(shot.kicker))}</p>` : ''}
      <h2 id="modal-title" class="cinematic-title">${escapeHtml(data.title)}</h2>
      ${lines.map((line, lineIndex) => `<p class="cinematic-line" style="--line:${lineIndex}">${escapeHtml(cinematicText(line))}</p>`).join('')}
    </section>
    <footer class="cinematic-controls"><span class="cinematic-progress">${index + 1}/${data.shots.length}</span><button class="button primary" data-action="cinematic-next">${last ? 'CONTINUER' : 'SUITE'}</button><button class="text-button" data-action="cinematic-skip">Passer (Échap)</button></footer>
  </div>`;
}

function renderDialogueModal() {
  const topic = DIALOGUE_TOPICS.find((item) => item.id === activeDialogue.topicId) || NPC_TOPICS.find((item) => item.id === activeDialogue.topicId);
  const npc = topic.npc ? NPCS[topic.npc] : null;
  const node = topic.nodes[activeDialogue.nodeId];
  const line = dialogueLine(state, node);
  const explicit = explicitEnabled(state) && line.explicit;
  const body = activeDialogue.closeText
    ? `<div class="dialogue-close"><p>${escapeHtml(activeDialogue.closeText)}</p></div><footer class="modal-footer"><button class="button primary" data-action="dialogue-end">Terminer la conversation</button></footer>`
    : `<div class="dialogue-replies">${node.replies.map((reply, replyIndex) => `<button data-action="dialogue-reply" data-reply="${escapeHtml(reply.id)}" ${disabledAttributes(replyAvailability(state, reply))}><span>${String(replyIndex + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(reply.text)}</strong>${reply.costs ? resourceCost(reply.costs) : ''}${reply.effects ? `<small>${escapeHtml(summarizeEffects(reply.effects))}</small>` : ''}</div></button>`).join('')}</div>`;
  const content = `<header class="modal-header dialogue-header">${npc ? uiArt(npcPortrait(topic.npc), 'dialogue-portrait npc-portrait') || actorFigure(topic.npc === 'lazarus' ? 'subject_hoodie' : topic.npc) || brandMark('dialogue-portrait') : subjectPortrait('dialogue-portrait')}<p class="eyebrow">${npc ? escapeHtml(('Visite // ' + npc.role).toUpperCase()) : `CONVERSATION // ${escapeHtml(topic.title.toUpperCase())} · ${escapeHtml(line.stage.label.toUpperCase())}`}</p><h2 id="modal-title">${escapeHtml(npc ? npc.name : state.creature.name)}</h2><p class="dialogue-line">${escapeHtml(line.text)}</p>${explicit ? `<p class="explicit-note">${escapeHtml(line.explicit)}</p>` : ''}</header>${body}`;
  return modalFrame(content, { size: 'medium', closable: false });
}

function renderTouchPanel() {
  const crisis = crisisAvailability(state);
  const options = SLOT_DEFS.map((slot) => `<option value="${slot.id}" ${touchSlot === slot.id ? 'selected' : ''}>${escapeHtml(slot.label)}</option>`).join('');
  const modes = Object.entries(TOUCH_MODES).map(([id, m]) => { const a = touchAvailability(state, touchSlot, id); return `<button class="button secondary compact" data-action="touch" data-mode="${id}" ${disabledAttributes(a)}>${plateArt('gestures', id)}${escapeHtml(m.label)}</button>`; }).join('');
  return `<section class="touch-panel panel" aria-labelledby="touch-title"><div><p class="eyebrow">CONTACT</p><h3 id="touch-title">Toucher le corps</h3><label class="member-role">Zone <select data-touch-slot>${options}</select></label><div class="member-actions">${modes}</div>${lastTouch ? `<p class="touch-reaction">${escapeHtml(lastTouch)}</p>` : ''}</div>
    <div class="crisis-box"><h4>${plateArt('gestures', 'crisis')}Crise</h4><p>Quand le stress ou l’agressivité débordent, une séquence de gestes rapides (touches 1 à 4) permet de le contenir. Une erreur n’est jamais fatale.</p><button class="button danger compact" data-action="crisis-start" ${disabledAttributes(crisis)}>CONTENIR LA CRISE</button>${crisis.available ? '' : `<small class="unavailable">${escapeHtml(crisis.reason)}</small>`}</div></section>`;
}

function renderGraftPanel() {
  const offers = graftOffers(state, graftSlot);
  const current = state.creature.parts.find((p) => p.slotId === graftSlot);
  return `<section class="graft-panel panel" aria-labelledby="graft-title"><p class="eyebrow">CHIRURGIE // GREFFE SECONDAIRE</p><h3 id="graft-title">Remplacer un module</h3><p>${formatDuration(6)} d’opération. Le sujet perd de la confiance, le souvenir du donneur retiré s’efface, et un rejet partiel reste possible.</p>
    <label class="member-role">Emplacement <select data-graft-slot>${SLOT_DEFS.map((slot) => `<option value="${slot.id}" ${graftSlot === slot.id ? 'selected' : ''}>${escapeHtml(slot.label)}</option>`).join('')}</select></label>
    <div class="graft-current">${uiArt(moduleArt(graftSlot, 'equipment'), 'module-equipment')}<p class="member-stats">Actuel : ${escapeHtml(current?.label || '—')}${current?.grafted ? ' (déjà regreffé)' : ''}</p></div>
    <div class="source-grid">${offers.map((part) => { const a = graftAvailability(state, graftSlot, part.id); return `<article class="source-card panel"><header><h3>${escapeHtml(part.label)}</h3><span>Q ${Math.round(part.quality)}</span></header><p>${escapeHtml(part.trait)}</p>${part.donor ? `<p class="donor-line">${provenanceBadge(part.provenance)} ${escapeHtml(part.donor.first)}, ${part.donor.age} ans</p>` : ''}<button class="button primary compact" data-action="graft" data-id="${part.id}" ${disabledAttributes(a)}>GREFFER (${part.price} CR)</button>${a.available ? '' : `<small class="unavailable">${escapeHtml(a.reason)}</small>`}</article>`; }).join('')}</div></section>`;
}

function renderExcursionsPanel() {
  const list = availableExcursions(state);
  if (!list.length) return '';
  return `<section class="excursions-panel" aria-labelledby="excursions-title"><h3 id="excursions-title">Sorties jouables</h3><p class="member-stats">Des missions d’infiltration au tour par tour hors du laboratoire, une fois par partie chacune. Être repéré n’est jamais mortel : la sortie s’arrête et la suspicion monte.</p><div class="source-grid">${list.map((ex) => { const a = excursionAvailability(state, ex.id); const done = state.excursions.done.includes(ex.id); return `<article class="source-card panel ${done ? 'locked' : ''}"><header><h3>${escapeHtml(ex.title)}</h3><span>${formatDuration(ex.time)}</span></header><p class="faction-leader">${escapeHtml(ex.place)}</p><p>${escapeHtml(ex.summary)}</p><p class="member-stats">${escapeHtml(ex.gameplay)}</p><small>${ex.withSubject ? 'Avec le sujet' : 'Seul'}</small><button class="button primary compact" data-action="excursion-start" data-id="${ex.id}" ${disabledAttributes(a)}>${done ? 'TERMINÉE' : 'PARTIR'}</button>${a.available || done ? '' : `<small class="unavailable">${escapeHtml(a.reason)}</small>`}</article>`; }).join('')}</div></section>`;
}

function renderExcursionModal() {
  const active = state.excursions.active;
  const ex = EXCURSIONS.find((e) => e.id === active.id);
  if (!active.node) return renderExcursionMap(ex, active.run);
  const node = ex.nodes[active.node];
  const explicit = explicitEnabled(state) && node.explicit;
  const src = artFor('excursions', ex.id + '-' + active.node, artFor(...node.art), Boolean(explicit));
  const detail = ex.id === 'river_bridge' ? bridgeCamp() : sceneDressing(EXCURSION_DRESSING[ex.id]?.[active.node]);
  const content = `<header class="modal-header event-header has-art">${gameArt(src, 'modal-header-art', { width: 1200, height: 675 })}<p class="eyebrow">SORTIE // ${escapeHtml(ex.place.toUpperCase())}</p><h2 id="modal-title">${escapeHtml(ex.title)}</h2>${excursionLines.length ? `<p class="dialogue-close">${escapeHtml(excursionLines.join(' '))}</p>` : ''}${excursionText ? `<p class="dialogue-close">${escapeHtml(excursionText)}</p>` : ''}<p>${escapeHtml(node.text)}</p>${explicit ? `<p class="explicit-note">${escapeHtml(node.explicit)}</p>` : ''}</header>
    ${detail}<div class="event-choices">${node.choices.map((choice, index) => { const a = excursionChoiceAvailability(state, choice); return `<button data-action="excursion-choice" data-choice="${choice.id}" ${disabledAttributes(a)}><span>${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(choice.label)}</strong>${choice.check ? `<small>Test : ${escapeHtml(humanizeStat(choice.check.stat))} ${choice.check.min}${active.run.bonus[choice.check.stat] ? `, bonus du terrain +${active.run.bonus[choice.check.stat]}` : ''}</small>` : ''}${choice.costs ? resourceCost(choice.costs) : ''}</div></button>`; }).join('')}</div>
    <footer class="modal-footer"><button class="text-button" data-action="excursion-abandon">Abandonner la sortie</button></footer>`;
  return modalFrame(content, { size: 'medium', closable: false });
}

const TILE_CLASS = { '#': 'wall', '.': 'floor', '~': 'creak', H: 'hide', w: 'water', T: 'tomb', D: 'door', '*': 'decor', r: 'revenant' };
const TILE_LABEL = { wall: 'mur', floor: 'sol', creak: 'plancher qui grince', hide: 'cachette', water: 'eau', tomb: 'tombe', door: 'porte de voisin', decor: 'plantes mortes', revenant: 'revenant' };
const OBJECTIVE_HINTS = { lazare: 'Fouillez les étagères pour trouver le carton LAZARE.', greeted: 'Rendez le salut des revenants, près du feu.', safeOpen: 'Trouvez la combinaison du coffre dans les pièces.' };

function excursionObjective(ex, run) {
  if (run.phase === 'exit') return 'Regagnez la sortie (⇱) sans vous faire repérer.';
  const sc = ex.map.scenes[run.target];
  if (!sc) return '';
  if (sc.requires && !run.flags.includes(sc.requires)) return OBJECTIVE_HINTS[sc.requires] || 'Explorez les lieux.';
  if (sc.subjectAt) return 'Suivez le sujet (◎) sans le perdre de vue.';
  return 'Rejoignez le point marqué ✦.';
}

function renderExcursionMap(ex, run) {
  const map = ex.map;
  const explicit = explicitEnabled(state);
  const vision = new Map();
  const guardAt = new Map();
  run.guards.forEach((gs, i) => {
    if (!gs.active) return;
    const g = map.guards[i];
    const p = expandPath(g.path)[gs.i];
    const cone = visionArt(visionTiles(map, g, gs), p, g.range);
    for (const [k, style] of cone.cells) vision.set(k, style);
    guardAt.set(p.join(','), { g, arrow: cone.arrow, rotation: cone.rotation, token: guardToken(ex, i) });
  });
  const target = run.phase === 'explore' ? map.scenes[run.target] : null;
  const targetAt = target?.at && (!target.requires || run.flags.includes(target.requires)) ? target.at.join(',') : '';
  const rows = map.rows.map((row, y) => [...row].map((ch, x) => {
    const k = x + ',' + y;
    const known = isKnownTile(run, map, x, y);
    const lit = isVisibleTile(run, map, x, y);
    if (!known) return '<span class="xt unknown" aria-hidden="true"></span>';
    let cls = 'xt ' + (TILE_CLASS[ch] || 'floor');
    let glyph = '';
    let token;
    let rotation = 0;
    let label = TILE_LABEL[TILE_CLASS[ch] || 'floor'];
    if (ch === 'D' && run.opened.includes(k)) { cls += ' open'; label = 'porte entrouverte'; }
    if (!lit) cls += ' dim';
    if (lit && vision.has(k)) cls += ' seen';
    const search = searchAt(ex, run, x, y);
    if (search && !run.searched.includes(k) && lit) { glyph = searchHint(ex, run, search, envForUi()) ? '?' : '·'; cls += ' search'; label = search.label; }
    const special = specialAt(ex, run, x, y);
    if (special && lit) { glyph = special === 'haggle' ? '€' : special === 'gesture' ? '♨' : '▤'; cls += ' special'; label = special === 'haggle' ? map.haggle.label : special === 'gesture' ? 'le feu des revenants' : 'coffre mural'; }
    if (k === targetAt) { glyph = '✦'; cls += ' target'; label = 'objectif'; }
    if (run.phase === 'exit' && x === map.start[0] && y === map.start[1]) { glyph = '⇱'; cls += ' target'; label = 'sortie'; }
    else if (x === map.start[0] && y === map.start[1] && !glyph) glyph = '⇱';
    const guard = guardAt.get(k);
    if (guard && lit) {
      glyph = guard.arrow || '●'; cls += ' guard'; label = guard.g.name;
      token = guard.token; rotation = guard.rotation;
    }
    if (run.sub && run.sub[0] === x && run.sub[1] === y && !(run.x === x && run.y === y)) {
      glyph = '◎'; cls += ' subject'; label = 'le sujet'; token = TACTICAL_ART.tokens.subject; rotation = 0;
    }
    if (run.x === x && run.y === y) {
      glyph = '◉'; cls += ' player'; label = 'vous'; token = TACTICAL_ART.tokens.player; rotation = 0;
    }
    const terrain = terrainArt(ex, run, x, y, ch, search, explicit);
    const layers = terrain ? `<i class="xterrain" style="background-image:url('${escapeHtml(terrain)}')"></i>` : '';
    const cone = lit && vision.has(k) ? `<i class="xvision" style="${vision.get(k)}"></i>` : '';
    const actor = token ? `<i class="xtoken" style="background-image:url('${escapeHtml(token)}');transform:rotate(${rotation}deg)"></i>` : '';
    return `<span class="${cls}" aria-hidden="true" title="${escapeHtml(label)}">${layers}${cone}${actor}${glyph ? '<b class="xglyph">' + glyph + '</b>' : ''}</span>`;
  }).join('')).join('');
  const here = searchAt(ex, run, run.x, run.y);
  const canSearch = here && !run.searched.includes(run.x + ',' + run.y);
  const special = specialAt(ex, run, run.x, run.y);
  const env = envForUi();
  const threats = run.guards.map((gs, i) => { if (!gs.active) return ''; const p = expandPath(map.guards[i].path)[gs.i]; if (!isVisibleTile(run, map, p[0], p[1])) return ''; const dx = p[0] - run.x, dy = p[1] - run.y; return map.guards[i].name + ' : ' + (Math.abs(dx) + Math.abs(dy)) + ' cases' + (dy < 0 ? ' au nord' : dy > 0 ? ' au sud' : '') + (dx < 0 ? ' à l’ouest' : dx > 0 ? ' à l’est' : ''); }).filter(Boolean);
  const meter = (label, value, cls) => '<div class="xmeter ' + cls + '"><span>' + label + '</span><div class="xbar" role="meter" aria-label="' + label + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(value) + '"><i style="width:' + Math.round(value) + '%"></i></div><b>' + Math.round(value) + '</b></div>';
  let panel = '';
  if (special === 'haggle' && run.haggleOpen && run.haggle && !run.haggle.done) {
    const floor = haggleFloor(ex, run, env);
    panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">${escapeHtml(map.haggle.label)}</h3><p>Deux ampoules de stabilisant. Prix demandé : <strong>${run.haggle.price} crédits</strong>. Patience : ${'●'.repeat(Math.max(0, run.haggle.patience))}${'○'.repeat(Math.max(0, map.haggle.patience - run.haggle.patience))}.</p>${state.research >= 20 ? `<p class="member-stats">Votre expérience vous souffle sa vraie valeur : environ ${floor} crédits.</p>` : ''}<div class="xactions"><button class="button compact" data-action="excursion-play" data-op="haggle" data-arg="low">Offre basse (−30)</button><button class="button compact" data-action="excursion-play" data-op="haggle" data-arg="mid">Offre raisonnable (−15)</button><button class="button primary compact" data-action="excursion-play" data-op="haggle" data-arg="accept" ${state.credits < run.haggle.price ? 'disabled' : ''}>Accepter</button><button class="text-button" data-action="excursion-play" data-op="haggle" data-arg="leave">Partir</button></div></section>`;
  } else if (special === 'gesture' && run.gestureOpen && run.gesture && run.gesture.stage !== 'done') {
    if (run.gesture.stage === 'show') panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">Le salut des revenants</h3><p>L’un d’eux vous montre leur salut, lentement. Retenez l’ordre des gestes :</p><ol class="xgestures">${run.gestureSeq.map((g) => `<li><span aria-hidden="true">${GESTURES[g].glyph}</span> ${escapeHtml(GESTURES[g].label)}</li>`).join('')}</ol><button class="button primary compact" data-action="excursion-play" data-op="gesture-ready">J’ai retenu</button></section>`;
    else panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">Rendre le salut</h3><p>Geste ${run.gesture.input.length + 1} sur ${run.gestureSeq.length}. Ils attendent.</p><div class="xactions">${Object.entries(GESTURES).map(([id, g]) => `<button class="button compact" data-action="excursion-play" data-op="gesture" data-arg="${id}"><span aria-hidden="true">${g.glyph}</span> ${escapeHtml(g.label)}</button>`).join('')}</div></section>`;
  } else if (special === 'safe' && !run.flags.includes(map.safe.flag)) {
    const clues = map.searches.filter((s) => s.item && run.found.includes(s.item) && /^d\d$|^note$/.test(s.item));
    panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">Coffre mural</h3><p>Combinaison à trois chiffres : <strong class="xcode">${escapeHtml((run.code + '___').slice(0, 3))}</strong>${run.codeTries ? ` — ${run.codeTries} essai(s) manqué(s)` : ''}</p>${clues.length ? `<ul class="xclues">${clues.map((c) => `<li>${escapeHtml(c.text)}</li>`).join('')}</ul>` : '<p class="member-stats">Aucun indice pour l’instant. Fouillez les pièces.</p>'}<div class="xkeypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => `<button class="button compact" data-action="excursion-play" data-op="safe" data-arg="${d}">${d}</button>`).join('')}<button class="text-button" data-action="excursion-play" data-op="safe" data-arg="clear">Effacer</button></div></section>`;
  }
  const specialLabel = special === 'haggle' ? 'Marchander' : special === 'gesture' ? 'Approcher du feu' : '';
  const specialOp = special === 'haggle' ? 'haggle-open' : special === 'gesture' ? 'gesture-open' : '';
  const content = `<header class="modal-header xheader"><p class="eyebrow">SORTIE // ${escapeHtml(ex.place.toUpperCase())}</p><h2 id="modal-title">${escapeHtml(ex.title)}</h2><p class="xobjective"><strong>Objectif :</strong> ${escapeHtml(excursionObjective(ex, run))}</p></header>
    <div class="xlayout">
      <div class="xmap-wrap"><div class="xmap" role="img" aria-label="${escapeHtml('Plan : vous êtes en colonne ' + (run.x + 1) + ', ligne ' + (run.y + 1) + '. ' + excursionObjective(ex, run))}" style="grid-template-columns:repeat(${map.rows[0].length}, var(--xt));--vision-art:url('${escapeHtml(TACTICAL_ART.fx.vision_cone)}')">${rows}</div>
        <p class="xlegend" aria-hidden="true">◉ vous · ◎ sujet · ▲▶▼◀ regard d’un garde (cases rouges : vu) · ▣ cachette · ≈ plancher qui grince · ? à fouiller · ✦ objectif · ⇱ sortie</p></div>
      <aside class="xside">
        ${expeditionFigure(ex, run, special)}
        ${meter('Alerte', run.alert, run.alert >= 60 ? 'danger' : 'alert')}
        ${meter('Bruit', run.noise, 'noise')}
        ${run.battery !== null ? meter('Lampe', run.battery / 0.7, 'battery') : ''}
        <p class="member-stats">Tour ${run.turn} · ${run.sneak ? 'Se faufiler (2 tours par case, presque sans bruit)' : 'Marcher'}${map.wander ? ' · Perdu de vue : ' + run.lost : ''} · Discrétion : ${stealthRating(run)}</p>
        <div class="xpad" role="group" aria-label="Déplacements">
          <button class="button compact xup" data-action="excursion-play" data-op="move" data-arg="up" aria-label="Haut">↑</button>
          <button class="button compact xleft" data-action="excursion-play" data-op="move" data-arg="left" aria-label="Gauche">←</button>
          <button class="button compact xwait" data-action="excursion-play" data-op="wait">Attendre</button>
          <button class="button compact xright" data-action="excursion-play" data-op="move" data-arg="right" aria-label="Droite">→</button>
          <button class="button compact xdown" data-action="excursion-play" data-op="move" data-arg="down" aria-label="Bas">↓</button>
        </div>
        <div class="xactions">
          <button class="button compact" data-action="excursion-play" data-op="sneak" aria-pressed="${run.sneak}">${run.sneak ? 'Marcher' : 'Se faufiler'}</button>
          <button class="button compact" data-action="excursion-play" data-op="search" ${canSearch ? '' : 'disabled'}>Fouiller${canSearch ? ' : ' + escapeHtml(here.label) : ''}</button>
          ${specialOp ? `<button class="button primary compact" data-action="excursion-play" data-op="${specialOp}">${specialLabel}</button>` : ''}
        </div>
        <p class="member-stats xkeys">Clavier : flèches, ZQSD ou WASD · Espace : attendre · C : se faufiler · E : fouiller ou interagir</p>
        ${threats.length ? `<ul class="xthreats" aria-label="Menaces visibles">${threats.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
      </aside>
    </div>
    ${panel}
    <div class="xlog" aria-live="polite">${excursionLines.map((l) => `<p>${escapeHtml(l)}</p>`).join('')}</div>
    <footer class="modal-footer"><button class="text-button" data-action="excursion-abandon">Abandonner la sortie</button></footer>`;
  return modalFrame(content, { size: 'large', closable: false });
}

function envForUi() {
  return { stat: (k) => (state?.creature ? Number(getStatValue(state, k)) : 0), research: state?.research || 0 };
}

function excursionPlay(op, arg) {
  const before = state.excursions.active?.run;
  const previous = before && { noise: before.noise, alert: before.alert, noisy: before.stats.noisy };
  const result = excursionAction(state, op, arg);
  if (!result.ok) { audio.error(); excursionLines = [result.reason]; render(); return; }
  const run = state.excursions.active?.run;
  if (run) {
    const previous = excursionPose?.run === run ? excursionPose.direction : 0;
    const direction = { down: 0, left: 2, up: 4, right: 6 }[arg] ?? previous;
    const action = op === 'move' ? 'marche' : op === 'wait' || op === 'sneak' ? 'idle' : 'interaction';
    excursionPose = { run, action, direction };
  }
  excursionLines = result.texts || [];
  if (op === 'move' || op === 'wait') audio.click?.();
  persist(); render();
  showExcursionCues(modalRoot, excursionCues(previous, run, result));
  if (result.ended) {
    excursionLines = [];
    if (result.spotted) toast('Repéré : la sortie s’arrête là.', 'danger');
    else toast('Sortie terminée — discrétion : ' + result.rating + '.', 'success');
  }
  const again = modalRoot.querySelector('[data-op="' + op + '"]' + (arg && op === 'move' ? '[data-arg="' + arg + '"]' : ''));
  again?.focus({ preventScroll: true });
}

function renderCrisisModal() {
  const { sequence, index, hits, deadline } = activeCrisis;
  const step = sequence[index];
  const timed = !(state.settings.reducedMotion);
  const content = `<header class="modal-header danger crisis-step">${plateArt('gestures', 'crisis')}<p class="eyebrow">CRISE // ÉTAPE ${index + 1}/${sequence.length} · ${hits} RÉUSSITE(S)</p><h2 id="modal-title">${escapeHtml(step.prompt)}</h2><p>Appuyez sur la touche <b class="crisis-key">${step.key}</b> ou cliquez sur le bon geste${timed ? ' avant la fin du compte à rebours' : ' (mode statique : pas de minuteur)'}.</p>${timed ? `<div class="crisis-timer"><i style="animation-duration:${CRISIS_RULES.windowMs}ms"></i></div>` : ''}</header>
    <div class="crisis-keys">${CRISIS_RULES.keys.map((k) => `<button class="button ${k === step.key ? 'primary' : 'secondary'}" data-action="crisis-key" data-key="${k}">${k}</button>`).join('')}</div>`;
  return modalFrame(content, { size: 'small', closable: false });
}

function crisisInput(key) {
  if (!activeCrisis) return;
  clearTimeout(activeCrisis.timer);
  const step = activeCrisis.sequence[activeCrisis.index];
  if (key === step.key) { activeCrisis.hits += 1; audio.click(); } else audio.error();
  activeCrisis.index += 1;
  if (activeCrisis.index >= activeCrisis.sequence.length) {
    const { hits, sequence } = activeCrisis;
    activeCrisis = null;
    const result = resolveCrisis(state, hits, sequence.length);
    persist(); render();
    if (result.ok) toast('Crise contenue : ' + Math.round(result.ratio * 100) + ' % de gestes justes.', result.ratio >= 0.6 ? 'success' : 'danger');
    return;
  }
  scheduleCrisis();
  render();
}

function scheduleCrisis() {
  if (!activeCrisis || state.settings.reducedMotion) return;
  activeCrisis.timer = setTimeout(() => crisisInput(null), CRISIS_RULES.windowMs);
}

function renderCampaignMeta(c) {
  const m = c.meta;
  const branches = [...new Set(KNOWLEDGE_NODES.map((n) => n.branch))];
  return `<section class="campaign-meta panel"><h2>Savoir, archives et succès</h2>
    <p>Points de savoir : <b>${m.prp}</b> (gagnés à chaque fin d’acte). Les nœuds acquis s’appliquent à toutes les nouvelles parties.</p>
    <div class="knowledge-grid">${branches.map((b) => `<div><h3>${escapeHtml(b)}</h3>${KNOWLEDGE_NODES.filter((n) => n.branch === b).map((n) => { const owned = m.nodes.includes(n.id); const a = knowledgeAvailability(c, n.id); return `<article class="knowledge-node ${owned ? 'owned' : ''}">${plateArt('knowledge', n.id)}<strong>${escapeHtml(n.title)}</strong><small>${escapeHtml(n.description)}</small>${owned ? '<em>ACQUIS</em>' : `<button class="button secondary compact" data-action="knowledge-buy" data-id="${n.id}" ${disabledAttributes(a)}>${n.cost} PTS</button>`}</article>`; }).join('')}</div>`).join('')}</div>
    <details><summary>Succès (${m.achievements.length}/${ACHIEVEMENTS.length})</summary><ul class="achievement-list">${ACHIEVEMENTS.map((a) => `<li class="${m.achievements.includes(a.id) ? 'met' : ''}">${plateArt('achievements', a.id)}<span><b>${escapeHtml(a.title)}</b> — ${escapeHtml(a.description)}</span></li>`).join('')}</ul></details>
    <details><summary>Archives LAZARE (${m.archives.length}/${ARCHIVES.length})</summary><ul class="archive-list">${ARCHIVES.map((a) => m.archives.includes(a.id) ? `<li><b>${escapeHtml(a.title)}</b><p>${escapeHtml(a.text)}</p></li>` : '<li class="missing">???</li>').join('')}</ul></details>
    <details><summary>Codex des donneurs (${m.codex.length})</summary><ul class="archive-list">${m.codex.slice().reverse().map((d) => `<li><b>${escapeHtml(d.name)}</b> · ${escapeHtml(d.job)} · ${escapeHtml(d.cause)} · ${provenanceBadge(d.provenance)}</li>`).join('') || '<li class="missing">Aucun donneur consigné pour l’instant.</li>'}</ul></details>
  </section>`;
}

function renderCommunityPanel() {
  const c = state.community;
  const members = communityMembers(state);
  const season = seasonStatus(state);
  const dayInSeason = ((state.day - 1) % GEN_RULES.seasonLength) + 1;
  const add = newMemberAvailability(state);
  const card = (m, active) => {
    const age = Math.max(0, state.day - (m.genBorn ?? 1));
    const repair = repairAvailability(state, m.id);
    return `<article class="member-card panel ${active ? 'active' : ''}"><header><h4>${escapeHtml(m.name)}</h4><span>${active ? 'ACTIF' : ''}</span></header>
      <p class="member-stats">Âge ${age} j · intégrité ${Math.round(m.needs.tissue)} / ${Math.round(m.maxTissue ?? 100)} · nutrition ${Math.round(m.needs.nutrition)} % · stress ${Math.round(m.needs.stress)} %</p>
      <label class="member-role">Rôle <select data-role="${escapeHtml(m.id)}">${Object.entries(ROLES).map(([id, role]) => `<option value="${id}" ${(c.roles[m.id] || 'none') === id ? 'selected' : ''}>${escapeHtml(role.label)}</option>`).join('')}</select></label>
      <div class="member-actions">${active ? '' : `<button class="button secondary compact" data-action="gen-switch" data-id="${escapeHtml(m.id)}">S’OCCUPER DE LUI</button>`}${c.rooms.workshop ? `<button class="button secondary compact" data-action="gen-repair" data-id="${escapeHtml(m.id)}" ${disabledAttributes(repair)}>PROTHÈSE</button>` : ''}</div></article>`;
  };
  return `<section class="community-panel panel" aria-labelledby="community-title">
    <header class="community-head"><div><p class="eyebrow">GÉNÉRATIONS // SAISON ${seasonIndex(state)} · JOUR ${dayInSeason}/${GEN_RULES.seasonLength}</p><h3 id="community-title">La communauté (${members.length}/${communityCapacity(state)})</h3></div>
      <div class="season-goals"><b>Objectifs de saison</b><ul>${season.map((o) => `<li class="${o.met ? 'met' : ''}"><span aria-hidden="true">${o.met ? '✓' : '○'}</span> <span>${escapeHtml(o.title)}</span></li>`).join('')}</ul></div></header>
    <div class="member-grid">${card(state.creature, true)}${c.members.map((m) => card(m, false)).join('')}</div>
    <div class="community-foot"><label class="name-field compact-name"><span>NOUVEAU SUJET</span><input id="gen-name" maxlength="28" placeholder="Sujet ${c.born + 1}" autocomplete="off"/></label><button class="button primary compact" data-action="gen-add" ${disabledAttributes(add)}>ASSEMBLER (${GEN_RULES.newSubjectCost.credits} CR, 1 STABILISANT)</button>${add.available ? '' : `<small class="unavailable">${escapeHtml(add.reason)}</small>`}
      <span class="culture">Culture : ${escapeHtml(Object.entries(c.culture).map(([k, v]) => humanizeStat(k) + ' +' + v).join(' · ') || 'aucune pour l’instant')}</span>
      <button class="text-button" data-action="gen-end">Clore la lignée</button></div>
    ${c.memorial.length ? `<details class="ossuary"><summary>Ossuaire (${c.memorial.length})</summary><ul>${c.memorial.map((m) => `<li>${escapeHtml(m.name)} — mort au jour ${m.day}, à ${m.age} jours (${escapeHtml(m.cause)})</li>`).join('')}</ul></details>` : ''}
  </section>`;
}

function renderRoomsPanel() {
  const c = state.community;
  return `<section class="rooms-panel"><h3>Salles du laboratoire</h3><div class="source-grid">${ROOMS_GEN.map((room) => { const level = c.rooms[room.id] || 0; const availability = roomAvailability(state, room.id); return `<article class="source-card panel"><header class="room-card-heading">${plateArt('rooms', room.id)}<h3>${escapeHtml(room.title)}</h3><span>NIV. ${level}/${room.max}</span></header><p>${escapeHtml(room.description)}</p><div class="action-meta">${availability.cost ? resourceCost(availability.cost) : ''}</div><button class="button primary compact" data-action="gen-build" data-id="${room.id}" ${disabledAttributes(availability)}>${level >= room.max ? 'MAXIMUM' : 'CONSTRUIRE'}</button>${availability.available || level >= room.max ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</article>`; }).join('')}</div></section>`;
}

function renderCaissonTab() {
  const explicit = explicitEnabled(state);
  const tape = tapeAvailability(state);
  const heard = state.caisson.tapes.map((id) => TAPES.find((t) => t.id === id)).filter(Boolean);
  const factions = Object.entries(FACTIONS).map(([id, f]) => {
    const availability = negotiationAvailability(state, id);
    const absent = f.requiresFlag && !flagActive(state, f.requiresFlag);
    return `<article class="source-card panel ${absent ? 'locked' : ''}"><header><h3>${escapeHtml(f.name)}</h3><span>Relation ${relationOf(state, id)}</span></header><p>${escapeHtml(f.description)}</p><p class="faction-leader">Interlocuteur : ${escapeHtml(f.leader)}</p><div class="action-meta"><span>TEMPS ${formatDuration(2)}</span><small>${escapeHtml(f.offer)} : ${escapeHtml(summarizeEffects(f.effects))}</small></div><button class="button primary compact" data-action="caisson-negotiate" data-id="${id}" ${disabledAttributes(availability)}>NÉGOCIER</button>${availability.available ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</article>`;
  }).join('');
  return `${tabHeading('LABORATOIRE LAZARE // CONVERGENCE', 'Tout le monde veut le premier revenant', 'Une négociation par jour, une bande de 1996 par jour. Hermès resserre l’étau chaque nuit. Au jour 13, toutes les factions frappent à la porte.', `<div class="tab-score"><span>Bandes</span><b>${heard.length}/${TAPES.length}</b><small>Hermès ${relationOf(state, 'hermes')} · Veilleurs ${relationOf(state, 'watchers')}</small></div>`)}
    <section class="farm-wood panel tapes-panel">${actorFigure('l7')}<div><h3>Bandes de 1996</h3><p>Écouter avec L-7 réveille sa mémoire, au prix de son calme.</p></div><button class="button secondary compact" data-action="caisson-tape" ${disabledAttributes(tape)}>ÉCOUTER LA SUIVANTE</button>${tape.available ? '' : `<small class="unavailable">${escapeHtml(tape.reason)}</small>`}
      ${heard.length ? `<ol class="tape-list">${heard.map((t) => `<li><b>${escapeHtml(t.title)}</b><p>${escapeHtml(t.text)}</p>${explicit && t.explicit ? `<p class="explicit-note">${escapeHtml(t.explicit)}</p>` : ''}</li>`).join('')}</ol>` : ''}</section>
    <div class="source-grid">${factions}</div>`;
}

function renderFarmTab() {
  const explicit = explicitEnabled(state);
  const wood = woodAvailability(state);
  const cards = SOURCES.map((src) => {
    const forecast = sourceForecast(state, src.id, { withSubject: farmWithSubject });
    const availability = sourceAvailability(state, src.id, { withSubject: farmWithSubject });
    return `<article class="source-card panel ${src.murder ? 'murder' : ''}"><header><h3>${escapeHtml(src.title)}</h3><span>Réussite ${forecast.success} %</span></header><p>${sceneProp(FARM_SOURCE_PROPS[src.id], 'farm-source-prop')}${escapeHtml(src.description)}</p>${explicit && src.explicit ? `<p class="explicit-note">${escapeHtml(src.explicit)}</p>` : ''}
      <div class="action-meta"><span>TEMPS ${formatDuration(src.time)}</span>${resourceCost(src.costs)}<small>Butin : ${escapeHtml(Object.keys(src.rewards).map((k) => humanizeStat(k)).join(', '))}</small>${src.ethics ? `<small class="ethics-cost">Éthique ${src.ethics}</small>` : ''}</div>
      <button class="button ${src.murder ? 'danger' : 'primary'} compact" data-action="farm-source" data-id="${src.id}" ${disabledAttributes(availability)}>${src.murder ? 'S’ARRÊTER' : 'PARTIR'}</button>${availability.available ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</article>`;
  }).join('');
  return `${tabHeading('FERME DELORME // HIVER', 'Trouver soi-même ses morts', 'Plus de ville, plus de marché. Chaque source se visite une fois par jour. L’hiver consomme l’énergie : coupez du bois, ou le froid entrera dans la grange.', `<div class="tab-score"><span>Énergie</span><b>${Math.round(state.power)} %</b><small>-${FARM_RULES.winterPowerDrain} par nuit · Élise ${relationOf(state, 'elise')}</small></div>`)}
    <section class="farm-wood panel"><div class="farm-detail-pair" aria-hidden="true">${sceneProp('hay_bale')}${actorFigure('farm_dog')}</div><div><h3>Couper du bois</h3><p>${formatDuration(FARM_RULES.woodTime)} · +${FARM_RULES.woodPower} énergie (+8 avec le sujet).</p></div><label class="surface-check"><input type="checkbox" data-farm="withSubject" ${farmWithSubject ? 'checked' : ''}/> Emmener ${escapeHtml(state.creature.name)} (sources : butin ×1,3)</label><button class="button secondary compact" data-action="farm-wood" ${disabledAttributes(wood)}>COUPER</button>${wood.available ? '' : `<small class="unavailable">${escapeHtml(wood.reason)}</small>`}</section>
    <div class="source-grid">${cards}</div>`;
}

function renderSurfaceTab() {
  const s = state.surface;
  const guards = guardPositions(state.hour);
  const roomById = Object.fromEntries(ROOMS.map((room) => [room.id, room]));
  const edges = [];
  for (const room of ROOMS) for (const link of room.links) if (room.id < link) edges.push([room, roomById[link]]);
  const roomInView = roomById[surfaceOptions.room] || roomById.morgue;
  const selected = roomInView.base ? null : roomInView;
  const explicit = explicitEnabled(state);
  const backdrop = gameArt(surfaceRoomArt(roomInView.id, explicit), 'surface-room-art', { width: 1600, height: 900 });
  const plan = `<svg class="surface-plan" viewBox="-10 0 690 400" role="img" aria-label="Plan de nuit du CHU : salles, couloirs et positions du personnel à ${formatGameTime(state)}">
    ${edges.map(([a, b]) => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="surface-edge"/>`).join('')}
    ${ROOMS.map((room) => { const visited = s.visited[room.id]; const watched = guards.some((g) => g.room === room.id); return `<g class="surface-room ${room.base ? 'base' : ''} ${visited ? 'visited' : ''} ${watched ? 'watched' : ''} ${roomInView.id === room.id ? 'selected' : ''}" data-action="surface-room" data-room="${room.id}"><rect x="${room.x - 60}" y="${room.y - 22}" width="120" height="44" rx="4"/><text x="${room.x}" y="${room.y + 4}">${escapeHtml(room.label)}</text></g>`; }).join('')}
    ${guards.map((g, i) => guardFigure(g, roomById[g.room], i)).join('')}
  </svg>`;
  const disguiseChoices = [['', 'Aucun']].concat(Object.entries(DISGUISES).filter(([id]) => s.disguises[id] > 0).map(([id, d]) => [id, d.label + ' (' + Math.round(s.disguises[id]) + ' %)']));
  const outfits = Object.entries(SURFACE_OUTFITS);
  const subjectOutfitPicker = surfaceOptions.withSubject
    ? `<label>Apparence du sujet <select data-surface="subjectOutfit">${outfits.map(([id, label]) => `<option value="${id}" ${id === state.ui.subjectOutfit ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('')}</select></label>` : '';
  const forecast = selected ? surfaceForecast(state, selected.id, surfaceOptions) : null;
  const availability = selected ? surfaceAvailability(state, selected.id, surfaceOptions) : { available: false, reason: 'Choisissez une salle sur le plan.' };
  const detail = selected ? `<section class="surface-detail panel">${backdrop}<div class="surface-crew" aria-hidden="true">${actorFigure('operator')}${surfaceOptions.withSubject ? actorFigure(state.ui.subjectOutfit) : ''}${roomProp(selected.id)}${selected.id === 'chapel' ? actorFigure('family', 'regard') : ''}${sceneProp({ corridor: 'hospital_vending_machine', laundry: 'hospital_bin' }[selected.id])}</div><p class="eyebrow">DESTINATION</p><h3>${escapeHtml(selected.label)}</h3><p>${escapeHtml(selected.description)}</p>${explicit && selected.explicit ? `<p class="explicit-note">${escapeHtml(selected.explicit)}</p>` : ''}
      <div class="surface-stats"><span>Trajet <b>${formatDuration(forecast.travel)}</b></span><span>Arrivée <b>${formatGameTime(state.day * 24 + forecast.arrival)}</b></span><span>Détection <b>${forecast.detection} %</b></span><span>Présents <b>${forecast.guards.length ? escapeHtml(forecast.guards.map((g) => g.name).join(', ')) : 'personne'}</b></span></div>
      <p class="surface-loot">Butin possible : ${escapeHtml(Object.keys(selected.loot || {}).map((k) => humanizeStat(k)).join(', ') || 'rien')}${selected.disguises ? ' · déguisements' : ''}</p>
      <div class="surface-options"><label class="disguise-picker">Déguisement <span class="disguise-selection">${s.disguises[surfaceOptions.disguise] > 0 ? plateArt('disguises', surfaceOptions.disguise) : ''}<select data-surface="disguise">${disguiseChoices.map(([id, label]) => `<option value="${id}" ${surfaceOptions.disguise === id ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('')}</select></span></label><label class="surface-check"><input type="checkbox" data-surface="withSubject" ${surfaceOptions.withSubject ? 'checked' : ''}/> Emmener ${escapeHtml(state.creature.name)} (butin ×1,4, détection +15)</label>${subjectOutfitPicker}</div>
      <button class="button primary" data-action="surface-go" ${disabledAttributes(availability)}>Y ALLER</button>${availability.available ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</section>` : `<section class="surface-detail panel">${backdrop}<h3>${escapeHtml(roomInView.label)}</h3><p>${escapeHtml(explicit && roomInView.explicit ? roomInView.explicit : roomInView.description)}</p><p>Choisissez une salle sur le plan. Les points indiquent le personnel de nuit à l’heure actuelle ; ses rondes changent d’heure en heure.</p></section>`;
  return `${tabHeading('CHU SAINT-AUBERT // NUIT', 'Se déplacer sans être vu', 'Chaque salle se fouille une fois par nuit. Les rondes suivent un horaire : attendez le bon moment, déguisez-vous, ou passez seul.', `<div class="tab-score"><span>Alerte</span><b>${Math.round(s.alert)} %</b><small>${s.incidents} incident(s) · Sorel ${relationOf(state, 'sorel')}</small></div>`)}
    <div class="surface-layout"><section class="surface-map panel">${plan}<div class="surface-room-list">${ROOMS.map((room) => `<button class="button secondary compact ${roomInView.id === room.id ? 'active' : ''}" data-action="surface-room" data-room="${room.id}" aria-pressed="${roomInView.id === room.id}">${escapeHtml(room.label)}${guards.some((g) => g.room === room.id) ? ' •' : ''}</button>`).join('')}</div><ul class="surface-legend"><li><i class="dot night_guard"></i>Agent de sécurité</li><li><i class="dot nurse"></i>Infirmière de nuit</li><li><i class="dot sorel"></i>Dr Sorel</li></ul></section>${detail}</div>`;
}

function renderTwinCard() {
  const t = state.twin;
  if (!twinAlive(state)) return `<section class="status-section twin-card"><div class="status-title"><h3>Jumeaux</h3><span>Seul</span></div><p>${escapeHtml(t.deadName || 'Son jumeau')} est mort. ${escapeHtml(state.creature.name)} reste seul.</p></section>`;
  const o = t.other;
  return `<section class="status-section twin-card" aria-label="Jumeaux"><div class="status-title"><h3>Jumeaux</h3><span>Actif : ${escapeHtml(state.creature.name)}</span></div>
    <div class="twin-figures">${actorFigure('castor', 'marche_duo', 7)}${actorFigure('pollux', 'marche_duo', 7)}</div>
    ${meter('Lien', t.bond, 'bond')}${meter('Rivalité', t.rivalry, 'rivalry')}
    <p class="twin-other">${uiArt(campaignSubjectPortrait(2, o, explicitEnabled(state)), 'twin-portrait')}<b>${escapeHtml(o.name)}</b> · intégrité ${Math.round(o.needs.tissue)} % · nutrition ${Math.round(o.needs.nutrition)} % · stress ${Math.round(o.needs.stress)} %</p>
    <button class="button secondary compact" data-action="switch-twin">S’occuper de ${escapeHtml(o.name)}</button></section>`;
}

function renderTwinActions() {
  if (!state.twin) return '';
  return `<section class="duo-actions" aria-labelledby="duo-title"><h3 id="duo-title">À deux</h3><div class="action-grid">${TWIN_ACTIONS.map((action) => { const availability = twinActionAvailability(state, action); return `<button class="action-card" data-action="twin-action" data-id="${action.id}" ${disabledAttributes(availability)}><span class="action-icon">${tabArt("habitat", "action-art")}</span><div class="action-copy"><h3>${escapeHtml(action.title)}</h3><p>${escapeHtml(action.description)}</p><div class="action-meta"><span>TEMPS ${formatDuration(action.time)}</span>${resourceCost(action.costs)}</div>${availability.available ? '' : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</div></button>`; }).join('')}</div></section>`;
}

function renderConversationPanel() {
  const availability = dialogueAvailability(state);
  const topics = availableDialogueTopics(state);
  const visits = availableNpcVisits(state);
  const stage = dialogueLine(state, { line: {} }).stage;
  const bark = pickBark(state.creature, stage.id, gameHour(state), explicitEnabled(state));
  return `<section class="conversation-panel panel" aria-labelledby="conversation-title"><div><p class="eyebrow">DIALOGUE // ${escapeHtml(stage.label.toUpperCase())}</p><h3 id="conversation-title">Parler avec ${escapeHtml(state.creature.name)}</h3><p class="bark">${escapeHtml(bark)}</p><p>Une conversation dure ${formatDuration(DIALOGUE_RULES.time)}. Ses réponses dépendent de son langage, de sa confiance et de ce que vous lui avez déjà dit.</p></div>${availability.available ? `<div class="conversation-topics">${visits.map((topic) => `<button class="button primary compact" data-action="start-dialogue" data-topic="${topic.id}">${escapeHtml(topic.title)} · ${escapeHtml(NPCS[topic.npc].name)}</button>`).join('')}${topics.map((topic) => `<button class="button secondary compact" data-action="start-dialogue" data-topic="${topic.id}">${escapeHtml(topic.title)}</button>`).join('')}</div>` : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</section>`;
}

function renderEventModal() {
  const event = explicitEvent(state, state.pendingEvent);
  const content = `<header class="modal-header event-header has-art">${gameArt(artFor('events', event.id), 'modal-header-art', { width: 1200, height: 675 })}${uiArt(artFor('events', event.id, ART.icons.tabs.records), 'event-icon')}<p class="eyebrow">ÉVÉNEMENT // JOUR ${state.day}</p><h2 id="modal-title">${escapeHtml(event.title)}</h2><p>${escapeHtml(event.body)}</p></header>${sceneDressing(EVENT_DRESSING[event.id])}<div class="event-choices">${event.choices.map((choice, index) => { const availability = eventChoiceAvailability(state, event, choice); return `<button data-action="event-choice" data-choice="${escapeHtml(choice.id)}" ${disabledAttributes(availability)}><span>${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(choice.label)}</strong><p>${escapeHtml(choice.text)}</p><footer>${resourceCost(choice.costs)}${choice.effects ? `<small>${escapeHtml(summarizeEffects(choice.effects))}</small>` : ''}</footer>${availability.available ? '' : `<em>${escapeHtml(availability.reason)}</em>`}</div></button>`; }).join('')}</div>`;
  return modalFrame(content, { size: 'medium', closable: false });
}

function renderTutorialModal() {
  const index = clamp(state.ui.tutorialIndex || 0, 0, TUTORIAL_STEPS.length - 1);
  const step = TUTORIAL_STEPS[index];
  const content = `<header class="modal-header tutorial-header"><span class="tutorial-count">${index + 1}/${TUTORIAL_STEPS.length}</span><p class="eyebrow">PRISE EN MAIN</p><h2 id="modal-title">${escapeHtml(step.title)}</h2><p>${escapeHtml(step.text)}</p></header><div class="tutorial-visual tutorial-${step.id}">${gameArt(ART.tutorial[step.id], 'tutorial-art', { width: 1200, height: 400 })}</div><footer class="modal-footer split"><button class="text-button" data-action="close-tutorial">Ignorer</button><button class="button primary" data-action="next-tutorial">${index >= TUTORIAL_STEPS.length - 1 ? 'Commencer' : 'Suivant'}</button></footer>`;
  return modalFrame(content, { size: 'small', closable: false });
}

function closeModal() {
  if (activeModal === 'ending-confirm') pendingEndingId = null;
  activeModal = null;
  renderModalLayer();
}

function initializeAudio() {
  audio.init().catch(() => {});
}

async function handleAction(element, event) {
  const action = element.dataset.action;
  initializeAudio();
  audio.click();

  switch (action) {
    case 'show-setup':
      pendingAct = 1;
    case 'new-protocol':
      if (hasSave()) {
        activeModal = 'new-game';
        renderModalLayer();
        break;
      }
      state = null;
      route = 'setup';
      activeModal = null;
      render();
      break;
    case 'confirm-new-protocol':
      state = null;
      route = 'setup';
      activeModal = null;
      transientMissionResult = null;
      render();
      break;
    case 'go-title':
      state = null;
      route = 'title';
      activeModal = null;
      render();
      break;
    case 'continue-game': {
      const loaded = loadState();
      if (!loaded) return toast('Aucune sauvegarde valide trouvée.', 'danger');
      state = loaded;
      settingsCache = { ...settingsCache, ...state.settings };
      render();
      audio.success();
      break;
    }
    case 'start-game': {
      event.preventDefault();
      const form = document.querySelector('#setup-form');
      if (!form?.reportValidity()) return;
      const operator = document.querySelector('#operator-name')?.value.trim();
      const lab = document.querySelector('#lab-name')?.value.trim();
      const seed = document.querySelector('#game-seed')?.value.trim();
      const difficulty = form.querySelector('[name="difficulty"]:checked')?.value || 'standard';
      if (!operator || !lab) return toast('Renseignez l’opérateur et le laboratoire.', 'danger');
      state = createGameState({ operatorName: operator, labName: lab, seed: seed || undefined, difficulty, settings: settingsCache, legacy: prologueModifiers(loadCampaign()), act: pendingAct, flags: campaignFlags(loadCampaign()), knowledge: loadCampaign().meta?.nodes || [] });
      pendingAct = 1;
      persist();
      playCinematic(state.act === 6 ? GEN_CINEMATIC : state.act === 5 ? ACT5_CINEMATIC : state.act === 4 ? ACT4_CINEMATIC : state.act === 3 ? ACT3_CINEMATIC : state.act === 2 ? ACT2_CINEMATIC : CINEMATICS.assembly);
      render();
      audio.success();
      break;
    }
    case 'open-settings':
      activeModal = 'settings';
      renderModalLayer();
      break;
    case 'open-help':
      activeModal = 'help';
      renderModalLayer();
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'select-slot':
      state.ui.selectedSlot = element.dataset.slot;
      render();
      break;
    case 'select-part': {
      const slotId = element.dataset.slot;
      const partId = element.dataset.part;
      state.selectedParts[slotId] = state.selectedParts[slotId] === partId ? null : partId;
      state.ui.selectedSlot = slotId;
      persist();
      render();
      break;
    }
    case 'auto-select': {
      const result = autoSelectBalanced(state);
      persist();
      render();
      toast(`Assemblage équilibré : ${Math.round(result.compatibility)}% de compatibilité.`, 'success');
      audio.success();
      break;
    }
    case 'refresh-market': {
      const result = refreshMarket(state);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      toast('Catalogue renouvelé. Les anciens choix ont été libérés.', 'info');
      break;
    }
    case 'commit-assembly': {
      activeModal = 'assembly-confirm';
      renderModalLayer();
      break;
    }
    case 'confirm-commit-assembly': {
      const result = commitAssembly(state);
      if (!result.ok) return toast(result.reason, 'danger');
      activeModal = null;
      persist();
      render();
      audio.heartbeat();
      break;
    }
    case 'surgery-lock': {
      const target = surgeryTarget();
      const center = target.left + target.width / 2;
      const distance = Math.abs(calibrationPosition - center);
      const score = clamp(100 - distance * 2.05 - Math.max(0, distance - target.width / 2) * 1.4);
      const staticMode = Boolean(state.settings.reducedMotion);
      const result = recordSurgeryPass(state, staticMode ? 72 : score, staticMode);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      if (result.score >= 80) { audio.success(); toast(`Verrouillage précis : ${Math.round(result.score)}.`, 'success'); }
      else if (result.score < 45) { audio.warning(); toast(`Signal instable : ${Math.round(result.score)}.`, 'danger'); }
      render();
      app.querySelector('.nex-trace')?.classList.add('capture');
      break;
    }
    case 'surgery-assist': {
      const result = recordSurgeryPass(state, 72, true);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      app.querySelector('.nex-trace')?.classList.add('capture');
      toast('Assistance appliquée : mesure sécurisée mais plafonnée.', 'info');
      break;
    }
    case 'finalize-surgery': {
      const name = document.querySelector('#creature-name')?.value.trim();
      const twinName = document.querySelector('#twin-name')?.value.trim();
      const result = finalizeSurgery(state, name || (state.act === 2 ? 'Castor' : 'Lazarus'), twinName);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      playCinematic(CINEMATICS.awakening);
      audio.heartbeat();
      window.setTimeout(() => audio.success(), 350);
      render();
      break;
    }
    case 'switch-tab':
      state.ui.activeTab = element.dataset.tab;
      persist();
      render();
      break;
    case 'follow-objective':
      state.ui.activeTab = element.dataset.tab || 'habitat';
      if (element.dataset.section) state.ui.recordsSection = element.dataset.section;
      persist();
      render();
      break;
    case 'perform-action': {
      const result = performAction(state, element.dataset.id);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist();
      render();
      toast(result.repetition?.reduced ? `${result.action.title} terminé · rendement ${Math.round(result.repetition.multiplier * 100)}% aujourd’hui.` : `${result.action.title} terminé.`, 'success');
      if (state.ending) audio.warning();
      break;
    }
    case 'sleep-until-morning': {
      const result = sleepUntilMorning(state);
      if (!result.ok) return toast(result.reason, 'danger');
      addLog(state, `Cycle nocturne de ${formatDuration(result.hours)} terminé.`, 'day');
      persist();
      render();
      break;
    }
    case 'select-mission':
      state.ui.selectedMission = element.dataset.mission;
      persist();
      render();
      break;
    case 'resolve-mission': {
      const result = resolveMission(state, element.dataset.mission, element.dataset.approach);
      if (!result.ok) return toast(result.reason, 'danger');
      transientMissionResult = result;
      persist();
      render();
      result.tier === 'failure' ? audio.error() : audio.success();
      break;
    }
    case 'close-mission-result':
      transientMissionResult = null;
      render();
      break;
    case 'buy-upgrade': {
      const result = buyUpgrade(state, element.dataset.id);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      toast(`${result.upgrade.title} installé.`, 'success');
      audio.success();
      break;
    }
    case 'investigate-donor': {
      const result = investigateDonor(state);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist();
      render();
      toast(`Donneur identifié : ${result.fragment.title}.`, 'success');
      break;
    }
    case 'identity-stance': {
      const result = chooseIdentityStance(state, element.dataset.stance);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist();
      render();
      toast(`Identité : ${result.stance.title}.`, 'success');
      audio.success();
      break;
    }
    case 'start-act':
      pendingAct = [2, 3, 4, 5, 6].includes(Number(element.dataset.act)) ? Number(element.dataset.act) : 1;
      route = 'setup';
      render();
      break;
    case 'show-campaign':
      campaignCache = loadCampaign();
      route = 'campaign';
      render();
      break;
    case 'start-prologue':
      activePrologue = { step: 0, choices: [], lastText: '' };
      playCinematic(PROLOGUE.cinematic, { force: true });
      render();
      break;
    case 'prologue-choice': {
      if (!activePrologue) return;
      const data = PROLOGUE.steps[activePrologue.step];
      const choice = data?.choices.find((c) => c.id === element.dataset.choice);
      if (!choice) return;
      activePrologue.choices.push({ step: data.id, choice: choice.id });
      activePrologue.lastText = choice.text;
      activePrologue.step += 1;
      audio.click();
      render();
      break;
    }
    case 'prologue-outcome': {
      if (!activePrologue) return;
      const outcome = PROLOGUE.outcomes.find((o) => o.id === element.dataset.outcome);
      if (!outcome) return;
      campaignCache.prologue = { done: true, choices: activePrologue.choices, outcome: outcome.id };
      saveCampaign(campaignCache);
      activePrologue = null;
      const explicit = explicitEnabled(state || settingsCache);
      playCinematic({ id: 'prologue-end', title: 'Prologue — Fin', shots: [{ art: ['core', 'setup'], kicker: 'PROLOGUE // FIN', lines: [explicit && outcome.explicit ? outcome.explicit : outcome.text, 'Héritage de campagne : ' + summarizeEffects(outcome.modifiers) + '.'], sfx: 'success' }] }, { force: true });
      render();
      break;
    }
    case 'touch': {
      const result = touchBody(state, touchSlot, element.dataset.mode);
      if (!result.ok) return toast(result.reason, 'danger');
      lastTouch = result.reaction + (result.memory ? ' ' + result.memory : '') + ' ' + (explicitEnabled(state) && result.mode.explicit ? result.mode.explicit : result.mode.text);
      persist(); render();
      break;
    }
    case 'crisis-start': {
      const a = crisisAvailability(state);
      if (!a.available) return toast(a.reason, 'danger');
      activeCrisis = { sequence: crisisSequence(state), index: 0, hits: 0 };
      scheduleCrisis();
      render();
      break;
    }
    case 'crisis-key':
      crisisInput(element.dataset.key);
      break;
    case 'graft': {
      if (!window.confirm('Greffe secondaire : opération de 6 heures, irréversible. Continuer ?')) return;
      const result = graftModule(state, graftSlot, element.dataset.id);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist(); render();
      toast(result.rejected ? 'Rejet partiel : complications en hausse.' : 'Greffe réussie.', result.rejected ? 'danger' : 'success');
      break;
    }
    case 'excursion-start': {
      const result = startExcursion(state, element.dataset.id);
      if (!result.ok) return toast(result.reason, 'danger');
      excursionText = '';
      excursionLines = [];
      persist(); render();
      break;
    }
    case 'excursion-choice': {
      const result = chooseExcursion(state, element.dataset.choice);
      if (!result.ok) return toast(result.reason, 'danger');
      excursionText = '';
      excursionLines = result.text ? [result.text] : [];
      persist(); render();
      break;
    }
    case 'excursion-play': {
      excursionPlay(element.dataset.op, element.dataset.arg);
      break;
    }
    case 'excursion-abandon': {
      const result = abandonExcursion(state);
      if (!result.ok) return toast(result.reason, 'danger');
      excursionText = '';
      persist(); render();
      break;
    }
    case 'knowledge-buy': {
      const c = loadCampaign();
      const result = buyKnowledge(c, element.dataset.id);
      if (!result.ok) return toast(result.reason, 'danger');
      saveCampaign(c); campaignCache = c;
      render();
      toast('Savoir acquis : ' + result.node.title + '.', 'success');
      break;
    }
    case 'gen-switch': {
      const result = setActiveMember(state, element.dataset.id);
      if (!result.ok) return toast(result.reason, 'danger');
      persist(); render();
      toast('Vous vous occupez maintenant de ' + result.creature.name + '.', 'info');
      break;
    }
    case 'gen-add': {
      const result = addMember(state, document.querySelector('#gen-name')?.value);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist(); render(); audio.heartbeat();
      toast(result.creature.name + ' rejoint la communauté.', 'success');
      break;
    }
    case 'gen-build': {
      const result = buildRoom(state, element.dataset.id);
      if (!result.ok) return toast(result.reason, 'danger');
      persist(); render();
      toast(result.room.title + ' construite.', 'success');
      break;
    }
    case 'gen-repair': {
      const result = repairMember(state, element.dataset.id);
      if (!result.ok) return toast(result.reason, 'danger');
      persist(); render();
      toast('Prothèse posée sur ' + result.member.name + '.', 'success');
      break;
    }
    case 'gen-end': {
      if (!window.confirm('Clore la lignée ? La partie Générations se terminera et sera consignée dans la campagne.')) return;
      const result = endLineage(state);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      playCinematic(endingCinematic(state.ending.id, state.ending.title, explicitText(state, 'endings', state.ending.id, state.ending.text)));
      render();
      break;
    }
    case 'caisson-tape': {
      const result = listenTape(state);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      toast(result.tape.title, 'info');
      break;
    }
    case 'caisson-negotiate': {
      const result = negotiate(state, element.dataset.id);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist();
      render();
      toast(result.faction.name + ' — ' + result.faction.offer + '.', 'success');
      break;
    }
    case 'farm-source': {
      const src = SOURCES.find((s) => s.id === element.dataset.id);
      if (src?.murder && !window.confirm(src.title + ' — ' + src.description + '\n\nCe choix est irréversible et lourd de conséquences. Continuer ?')) return;
      const result = visitSource(state, element.dataset.id, { withSubject: farmWithSubject });
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      if (result.success) audio.success(); else audio.warning();
      persist();
      render();
      toast(result.source.title + (result.success ? ' : retour sans encombre.' : ' : ça a mal tourné.'), result.success ? 'success' : 'danger');
      break;
    }
    case 'farm-wood': {
      const result = chopWood(state, farmWithSubject);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      toast('Bois coupé.', 'success');
      break;
    }
    case 'surface-room':
      surfaceOptions.room = element.dataset.room;
      render();
      break;
    case 'surface-go': {
      const result = surfaceVisit(state, surfaceOptions.room, surfaceOptions);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      if (result.detected) audio.warning(); else audio.success();
      persist();
      render();
      toast(result.room.label + (result.detected ? ' : repéré.' : ' : passage discret.') + (Object.keys(result.rewards).length ? ' ' + summarizeRewards(result.rewards) + '.' : ''), result.detected ? 'danger' : 'success');
      break;
    }
    case 'switch-twin': {
      const result = switchTwin(state);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      toast('Vous vous occupez maintenant de ' + result.creature.name + '.', 'info');
      break;
    }
    case 'twin-action': {
      const result = performTwinAction(state, element.dataset.id);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      persist();
      render();
      toast(result.action.title + ' terminé.', 'success');
      break;
    }
    case 'toggle-fullscreen':
      toggleFullscreen();
      break;
    case 'cinematic-next':
      advanceCinematic(false);
      break;
    case 'cinematic-skip':
      advanceCinematic(true);
      break;
    case 'replay-intro':
      playCinematic(CINEMATICS.intro, { force: true });
      render();
      break;
    case 'start-dialogue': {
      const result = beginDialogue(state, element.dataset.topic);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      activeDialogue = { topicId: result.topic.id, nodeId: result.nodeId, closeText: '' };
      persist();
      render();
      break;
    }
    case 'dialogue-reply': {
      if (!activeDialogue) return;
      const result = dialogueReply(state, activeDialogue.topicId, activeDialogue.nodeId, element.dataset.reply);
      if (!result.ok) { audio.error(); return toast(result.reason, 'danger'); }
      if (result.nextNode) activeDialogue.nodeId = result.nextNode;
      else activeDialogue.closeText = result.close || 'Le silence retombe.';
      persist();
      render();
      break;
    }
    case 'dialogue-end':
      activeDialogue = null;
      render();
      break;
    case 'records-section':
      state.ui.recordsSection = element.dataset.section;
      persist();
      render();
      break;
    case 'quick-save':
      if (persist()) {
        toast('Dossier sauvegardé localement.', 'success');
        audio.success();
      }
      break;
    case 'save-go-title':
      persist();
      state = null;
      route = 'title';
      activeModal = null;
      render();
      toast('Dossier sauvegardé. Retour au titre.', 'success');
      break;
    case 'export-save':
      if (!state) return;
      exportSave();
      break;
    case 'import-save':
      saveFileInput.click();
      break;
    case 'confirm-delete-save':
      activeModal = 'delete';
      renderModalLayer();
      break;
    case 'delete-save':
      if (!deleteSave()) return toast('La sauvegarde locale n’a pas pu être effacée sur cet appareil.', 'danger');
      state = null;
      route = 'title';
      activeModal = null;
      render();
      toast('Sauvegarde locale effacée.', 'info');
      break;
    case 'event-choice': {
      const result = resolveEventChoice(state, element.dataset.choice);
      if (!result.ok) return toast(result.reason, 'danger');
      persist();
      render();
      toast(result.choice.label, 'info');
      break;
    }
    case 'next-tutorial':
      if (state.ui.tutorialIndex >= TUTORIAL_STEPS.length - 1) state.ui.tutorialOpen = false;
      else state.ui.tutorialIndex += 1;
      persist();
      renderModalLayer();
      break;
    case 'close-tutorial':
      state.ui.tutorialOpen = false;
      persist();
      renderModalLayer();
      break;
    case 'choose-ending': {
      pendingEndingId = element.dataset.ending;
      activeModal = 'ending-confirm';
      renderModalLayer();
      break;
    }
    case 'confirm-ending': {
      const result = chooseCampaignEnding(state, element.dataset.ending || pendingEndingId);
      if (!result.ok) return toast(result.reason, 'danger');
      pendingEndingId = null;
      activeModal = null;
      persist();
      if (state.ending) playCinematic(endingCinematic(state.ending.id, state.ending.title, explicitText(state, 'endings', state.ending.id, state.ending.text)));
      render();
      audio.heartbeat();
      break;
    }
    default:
      break;
  }
}

function exportSave() {
  try {
    const blob = new Blob([serializeState(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (state.creature?.name || 'dossier').replace(/[^a-z0-9_-]/gi, '-').toLowerCase();
    link.href = url;
    link.download = `lazarus-${safeName}-jour-${state.day}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast('Dossier JSON exporté.', 'success');
  } catch {
    toast('L’export a échoué sur cet appareil.', 'danger');
  }
}

app.addEventListener('click', (event) => {
  const slotNode = event.target.closest('[data-slot]:not([data-action])');
  if (slotNode && state?.phase === 'assembly') {
    state.ui.selectedSlot = slotNode.dataset.slot;
    render();
    return;
  }
  const element = event.target.closest('[data-action]');
  if (!element || element.disabled) return;
  if (element.getAttribute('aria-disabled') === 'true') {
    toast(element.dataset.disabledReason || 'Cette action est indisponible.', 'info');
    return;
  }
  handleAction(element, event).catch((error) => {
    console.error(error);
    toast('Une erreur inattendue a interrompu cette action.', 'danger');
  });
});

app.addEventListener('submit', (event) => {
  if (event.target.matches('#setup-form')) {
    event.preventDefault();
    const button = event.target.querySelector('[data-action="start-game"]');
    if (button) handleAction(button, event);
  }
});

modalRoot.addEventListener('click', (event) => {
  // Backdrop closing is deliberately exact-target only: clicks inside a modal never leak through.
  if (event.target.matches('[data-modal-backdrop]') && activeModal && !['delete', 'new-game'].includes(activeModal)) {
    closeModal();
    return;
  }
  const element = event.target.closest('[data-action]');
  if (!element || element.disabled) return;
  if (element.getAttribute('aria-disabled') === 'true') {
    toast(element.dataset.disabledReason || 'Cette action est indisponible.', 'info');
    return;
  }
  handleAction(element, event).catch((error) => {
    console.error(error);
    toast('Impossible d’appliquer ce choix.', 'danger');
  });
});

app.addEventListener('change', (event) => {
  const touchSel = event.target.closest('[data-touch-slot]');
  if (touchSel) { touchSlot = touchSel.value; render(); return; }
  const graftSel = event.target.closest('[data-graft-slot]');
  if (graftSel) { graftSlot = graftSel.value; render(); return; }
  const roleSelect = event.target.closest('[data-role]');
  if (roleSelect && state?.community) { setRole(state, roleSelect.dataset.role, roleSelect.value); persist(); render(); return; }
  const farmToggle = event.target.closest('[data-farm]');
  if (farmToggle) { farmWithSubject = farmToggle.checked; render(); return; }
  const control = event.target.closest('[data-surface]');
  if (!control) return;
  if (control.dataset.surface === 'disguise') surfaceOptions.disguise = control.value;
  if (control.dataset.surface === 'subjectOutfit' && Object.hasOwn(SURFACE_OUTFITS, control.value)) {
    state.ui.subjectOutfit = control.value;
    persist();
  }
  if (control.dataset.surface === 'withSubject') surfaceOptions.withSubject = control.checked;
  render();
});

modalRoot.addEventListener('change', (event) => {
  const select = event.target.closest('[data-locale]');
  if (!select) return;
  writeLocale(select.value);
  if (state) persist();
  location.reload();
});

modalRoot.addEventListener('input', (event) => {
  const input = event.target.closest('[data-setting]');
  if (!input) return;
  const key = input.dataset.setting;
  const target = state?.settings || settingsCache;
  const value = input.type === 'checkbox' ? input.checked : Number(input.value);
  if (key === 'explicit' && value && !window.confirm(`Mode Explicite — ${EXPLICIT_WARNING}\n\nConfirmez-vous avoir 18 ans ou plus et vouloir l’activer ?`)) {
    input.checked = false;
    return;
  }
  target[key] = value;
  settingsCache = { ...settingsCache, [key]: value };
  if (key === 'volume') {
    const output = modalRoot.querySelector('[data-volume-output]');
    if (output) output.textContent = `${Math.round(value * 100)}%`;
  }
  saveSettings(settingsCache);
  if (state) persist();
  applySettings();
});

saveFileInput.addEventListener('change', async () => {
  const file = saveFileInput.files?.[0];
  saveFileInput.value = '';
  if (!file) return;
  try {
    if (file.size > 1_500_000) throw new RangeError('Fichier trop volumineux.');
    const imported = deserializeState(await file.text());
    const previousState = state;
    const previousSettings = settingsCache;
    state = imported;
    settingsCache = { ...settingsCache, ...state.settings };
    activeModal = null;
    transientMissionResult = null;
    try {
      render();
      if (!persist()) throw new Error('Stockage local indisponible.');
    } catch (error) {
      state = previousState;
      settingsCache = previousSettings;
      render();
      throw error;
    }
    toast('Dossier importé avec succès.', 'success');
    audio.success();
  } catch {
    toast('Import refusé : le fichier est invalide, incomplet ou trop volumineux.', 'danger');
    audio.error();
  }
});

function modalFocusableElements() {
  return [...modalRoot.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
    .filter((element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true');
}

const EXCURSION_KEYS = { ArrowUp: ['move', 'up'], ArrowDown: ['move', 'down'], ArrowLeft: ['move', 'left'], ArrowRight: ['move', 'right'], z: ['move', 'up'], w: ['move', 'up'], s: ['move', 'down'], q: ['move', 'left'], a: ['move', 'left'], d: ['move', 'right'], ' ': ['wait'], c: ['sneak'], e: ['interact'] };
function excursionKey(event) {
  const active = state?.excursions?.active;
  if (!active || active.node || activeCinematic || activeCrisis || event.ctrlKey || event.metaKey || event.altKey) return false;
  const k = EXCURSION_KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
  if (!k) return false;
  if (event.key === ' ' && event.target instanceof HTMLButtonElement) return false;
  event.preventDefault();
  if (k[0] === 'interact') {
    const run = active.run;
    const ex = EXCURSIONS.find((e) => e.id === active.id);
    const sp = specialAt(ex, run, run.x, run.y);
    if (sp === 'haggle') return excursionPlay('haggle-open'), true;
    if (sp === 'gesture') return excursionPlay('gesture-open'), true;
    excursionPlay('search');
    return true;
  }
  excursionPlay(k[0], k[1]);
  return true;
}

document.addEventListener('keydown', (event) => {
  if (activeCrisis && CRISIS_RULES.keys.includes(event.key)) { event.preventDefault(); crisisInput(event.key); return; }
  if (excursionKey(event)) return;
  if (activeCinematic) {
    if (event.key === 'Escape') { event.preventDefault(); advanceCinematic(true); return; }
    if ([' ', 'ArrowRight'].includes(event.key) || (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement))) { event.preventDefault(); advanceCinematic(false); return; }
  }
  const dialog = modalRoot.querySelector('[role="dialog"]');
  if (dialog) {
    if (event.key === 'Escape' && activeModal) {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key === 'Tab') {
      const focusable = modalFocusableElements();
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    return;
  }

  const editing = event.target instanceof HTMLElement && event.target.matches('input, textarea, select, [contenteditable="true"]');
  if (!editing && state?.phase === 'surgery' && !state.surgery.complete) {
    if (event.code === 'Space') {
      event.preventDefault();
      document.querySelector('[data-action="surgery-lock"]')?.click();
      return;
    }
    if (event.key.toLowerCase() === 'a') {
      event.preventDefault();
      document.querySelector('[data-action="surgery-assist"]')?.click();
      return;
    }
  }

  if (state?.phase !== 'raising' || state.pendingEvent || editing) return;
  const focusedTab = event.target instanceof HTMLElement ? event.target.closest('[role="tab"]') : null;
  if (focusedTab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    const currentIndex = TABS.findIndex((item) => item.id === focusedTab.dataset.tab);
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? TABS.length - 1 : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    state.ui.activeTab = TABS[nextIndex].id;
    persist();
    render();
    requestAnimationFrame(() => document.querySelector(`[data-tab="${TABS[nextIndex].id}"]`)?.focus());
    return;
  }
  const tab = TABS.find((item) => item.shortcut === event.key);
  if (tab) {
    state.ui.activeTab = tab.id;
    persist();
    render();
    requestAnimationFrame(() => document.querySelector(`[data-tab="${tab.id}"]`)?.focus());
  }
});

window.addEventListener('beforeunload', () => persist());

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    persist();
    audio.suspend().catch(() => {});
  } else {
    audio.resume().catch(() => {});
  }
});

window.addEventListener('offline', () => toast('Mode hors ligne actif · la campagne reste jouable.', 'info'));
window.addEventListener('online', () => toast('Connexion rétablie.', 'success'));

if ('serviceWorker' in navigator && ['http:', 'https:'].includes(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}

initGamepad({
  onTab(direction) {
    if (state?.phase !== 'raising' || activeCinematic || activeDialogue || activeModal || state.pendingEvent) return;
    const index = TABS.findIndex((item) => item.id === state.ui.activeTab);
    state.ui.activeTab = TABS[(index + direction + TABS.length) % TABS.length].id;
    persist();
    render();
  },
  onSettings() { if (!activeCinematic) { activeModal = 'settings'; render(); } },
  onFullscreen: toggleFullscreen
});
document.addEventListener('keydown', (event) => {
  const editing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;
  if (!editing && (event.key === 'f' || event.key === 'F') && !event.ctrlKey && !event.metaKey && !event.altKey) toggleFullscreen();
});
try {
  if (!state && cinematicsEnabled() && !localStorage.getItem(INTRO_SEEN_KEY)) playCinematic(CINEMATICS.intro);
} catch { /* stockage indisponible : pas d’introduction automatique */ }
render();

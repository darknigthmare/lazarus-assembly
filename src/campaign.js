import { TWIN_CONSEQUENCES } from './twins.js';
import { MORGUE_CONSEQUENCES } from './morgue.js';
import { FARM_CONSEQUENCES } from './farm.js';
import { CAMPAIGN_EPILOGUES, CAISSON_RULES } from './caisson.js';
import { GEN_EPILOGUES } from './generations.js';
// Méta-progression de campagne « Les Cinq Corps » (docs/bible/02_STORY.md, 04_SYSTEMS.md §1).
// Stockage séparé de la sauvegarde de partie : il survit aux nouveaux protocoles.

export const CAMPAIGN_KEY = 'lazarus-assembly-campaign-v1';

export const ACTS = [
  { id: 1, title: 'Acte I — Lazarus', place: 'Sous-sol 17', pitch: 'Assembler, éveiller et protéger un premier revenant pendant quatorze jours.', playable: true },
  { id: 2, title: 'Acte II — Les Jumeaux', place: 'Sous-sol 17 réaménagé', pitch: 'Deux sujets issus du même accident, qui partagent les mêmes souvenirs. Débloqué après une fin de l’acte I.', playable: true, requiresAct: 1 },
  { id: 3, title: 'Acte III — La Morgue', place: 'CHU Saint-Aubert', pitch: 'Un sujet fait de corps que personne n’a réclamés, au cœur d’un hôpital en activité. Débloqué après une fin de l’acte II.', playable: true, requiresAct: 2 },
  { id: 4, title: 'Acte IV — La Ferme', place: 'Ferme Delorme', pitch: 'Plus de marché. Trouver soi-même ses morts, en plein hiver. Débloqué après une fin de l’acte III.', playable: true, requiresAct: 3 },
  { id: 5, title: 'Acte V — Le Caisson', place: 'Laboratoire LAZARE', pitch: 'Réparer le premier revenant, conservé depuis 1996. Toutes les factions convergent. Débloqué après une fin de l’acte IV.', playable: true, requiresAct: 4 },
  { id: 6, title: 'Générations', place: 'Le laboratoire, après', pitch: 'Bac à sable sans fin : saisons, vieillissement, salles, communauté de six sujets et culture transmise. Débloqué après une fin de campagne.', playable: true, requiresAct: 5 }
];

// Prologue « La Main » : trois nuits d'observation, puis une décision.
export const PROLOGUE = {
  cinematic: { id: 'prologue', title: 'Prologue — La Main', shots: [
    { art: ['core', 'setup'], kicker: 'SOUS-SOL 17 // 02:13', lines: ['Avant le corps entier, ORPHÉE exige une preuve.', 'Une seule pièce. Un seul réveil.'], sfx: 'ambient' },
    { art: ['core', 'surgery'], kicker: 'GLACIÈRE N° 1', lines: ['Une main droite. Les ongles propres.', 'Une alliance que personne n’a pensé à retirer.'], explicit: ['Une main droite, tranchée net au poignet, l’os blanc au centre d’un anneau de chair sombre.', 'Une alliance que personne n’a pensé à retirer.'], sfx: 'click' },
    { art: ['effects', 'awakening'], kicker: 'IMPULSION', lines: ['Les doigts se replient un par un, comme sur un clavier.'], explicit: ['Les tendons se contractent sous la peau grise ; les doigts se replient un par un, comme sur un clavier.'], sfx: 'heartbeat' },
    { art: ['events', 'old_song'], kicker: '', lines: ['Elle joue. Trois notes. Toujours les mêmes.'], sfx: 'success' }
  ]},
  steps: [
    { id: 'night1', kicker: 'NUIT 1', text: 'La main tapote le plateau d’acier : trois notes, une pause, trois notes. Le rythme ne change pas quand vous approchez.', explicit: 'La main tapote le plateau d’acier ; à chaque note, un peu de liquide rosé perle à la coupe du poignet.', choices: [
      { id: 'touch', label: 'Poser un doigt sur sa paume', text: 'Les doigts se referment sur le vôtre, sans serrer.', effects: { bond: 2 } },
      { id: 'measure', label: 'Brancher les capteurs', text: 'Le rythme correspond à une mélodie : un réflexe moteur appris pendant des années.', effects: { research: 2 } },
      { id: 'strap', label: 'La sangler au plateau', text: 'La main se débat une minute, puis s’immobilise. Le rythme reprend, plus faible.', effects: { control: 2 } }
    ]},
    { id: 'night2', kicker: 'NUIT 2', text: 'Vous mettez un vieux disque de piano. La main s’arrête, puis suit la musique avec un temps de retard, comme si elle reconnaissait l’air.', choices: [
      { id: 'let', label: 'Laisser jouer jusqu’au bout', text: 'Au dernier accord, la main reste ouverte, paume vers le haut.', effects: { bond: 2 } },
      { id: 'test', label: 'Changer de morceau toutes les trente secondes', text: 'Elle ne réagit qu’à une seule pièce. Vous notez le titre.', effects: { research: 2 } },
      { id: 'cut', label: 'Couper la musique net', text: 'Les doigts se crispent et grattent l’acier.', effects: { control: 1 } }
    ]},
    { id: 'night3', kicker: 'NUIT 3', text: 'L’alliance est gravée : « Pour R., toujours ». La main se dégrade déjà : sans corps, le NEX ne tiendra pas une semaine.', explicit: 'L’alliance est gravée : « Pour R., toujours ». La peau du dos de la main se marbre de vert et l’odeur commence à monter.', choices: [
      { id: 'search', label: 'Chercher qui était « R. »', text: 'Un avis de décès : un pianiste de bar, mort d’un AVC à cinquante-huit ans. Personne n’a réclamé le corps.', effects: { bond: 1, research: 1 } },
      { id: 'sample', label: 'Prélever le NEX restant', text: 'Vous récupérez quelques millilitres de gel encore actif.', effects: { research: 2 } },
      { id: 'ignore', label: 'Ne rien chercher', text: 'Ce n’est qu’un échantillon. Il ne doit pas avoir de nom.', effects: { control: 1 } }
    ]}
  ],
  outcomes: [
    { id: 'bury', label: 'L’enterrer avec son alliance', text: 'Vous l’enterrez sous un arbre du square, à quatre heures du matin. Vous savez au moins ce que vous ne voulez pas devenir.', modifiers: { ethics: 6, trust: 4 } },
    { id: 'keep', label: 'La garder en stase', text: 'Elle restera dans le caisson, battant sa mesure. Le premier sujet l’entendra peut-être.', modifiers: { research: 8, empathy: 3 } },
    { id: 'study', label: 'La disséquer pour comprendre', text: 'Vous apprenez tout ce qu’une main peut enseigner sur le NEX. Le rythme s’arrête sous la lame.', explicit: 'Vous l’ouvrez de la paume au poignet et suivez le NEX jusque dans les gaines des tendons. Le rythme s’arrête sous la lame, à la deuxième note.', modifiers: { research: 18, ethics: -5 } }
  ]
};

export const ENDING_CONSEQUENCES = {
  collapse: 'L’échec reste dans les archives : ORPHÉE réduira votre budget au prochain acte.',
  raid: 'La Cellule Hermès ouvre un dossier à votre nom. La pression administrative de départ augmentera.',
  escape: 'Un revenant erre dans Varenne. Il pourrait rejoindre les Revenants libres à l’acte III.',
  person: 'Lazarus reviendra comme allié à l’acte III. Mme Ferrand apprend peut-être la vérité.',
  companion: 'Lazarus restera à vos côtés et pourra aider aux soins de l’acte II.',
  weapon: 'ORPHÉE est satisfait. La Fondation Asclépios s’intéresse désormais à vous.',
  release: 'Un revenant vit libre sous une fausse identité. Les Veilleurs s’en souviendront.',
  research: 'Le protocole circule. Asclépios a une avance et vous doit une faveur.',
  ...TWIN_CONSEQUENCES,
  ...MORGUE_CONSEQUENCES,
  ...FARM_CONSEQUENCES,
  ...Object.fromEntries(Object.entries(CAMPAIGN_EPILOGUES).map(([id, lines]) => [id, lines.join(' ')])),
  ...Object.fromEntries(Object.entries(GEN_EPILOGUES).map(([id, lines]) => [id, lines.join(' ')]))
};

export function createCampaign() {
  return { version: 1, prologue: { done: false, choices: [], outcome: null }, results: [] };
}

export function sanitizeCampaign(input) {
  const base = createCampaign();
  if (!input || typeof input !== 'object') return base;
  const stepIds = PROLOGUE.steps.map((step) => step.id);
  const p = input.prologue || {};
  base.prologue.choices = (Array.isArray(p.choices) ? p.choices : []).filter((entry, index) => entry && entry.step === stepIds[index] && PROLOGUE.steps[index].choices.some((c) => c.id === entry.choice)).map((e) => ({ step: e.step, choice: e.choice }));
  base.prologue.outcome = PROLOGUE.outcomes.some((o) => o.id === p.outcome) ? p.outcome : null;
  base.prologue.done = Boolean(base.prologue.outcome);
  base.results = (Array.isArray(input.results) ? input.results : []).filter((r) => r && typeof r.id === 'string' && typeof r.ending === 'string' && Object.hasOwn(ENDING_CONSEQUENCES, r.ending)).slice(-50).map((r) => ({
    id: r.id.slice(0, 80), act: [2, 3, 4, 5, 6].includes(Number(r.act)) ? Number(r.act) : 1, murders: Math.max(0, Math.min(99, Number(r.murders) || 0)), ending: r.ending, name: String(r.name || '').slice(0, 28), day: Math.max(0, Math.min(99, Number(r.day) || 0)), ethics: Math.max(-100, Math.min(100, Number(r.ethics) || 0))
  }));
  return base;
}

export function loadCampaign(storage = globalThis.localStorage) {
  try { return sanitizeCampaign(JSON.parse(storage?.getItem(CAMPAIGN_KEY) || 'null')); } catch { return createCampaign(); }
}

export function saveCampaign(campaign, storage = globalThis.localStorage) {
  try { storage?.setItem(CAMPAIGN_KEY, JSON.stringify(sanitizeCampaign(campaign))); return true; } catch { return false; }
}

export function prologueModifiers(campaign) {
  const outcome = PROLOGUE.outcomes.find((o) => o.id === campaign?.prologue?.outcome);
  return outcome ? { ...outcome.modifiers } : {};
}

export function prologueTally(choices = []) {
  const tally = { bond: 0, research: 0, control: 0 };
  choices.forEach((entry, index) => {
    const choice = PROLOGUE.steps[index]?.choices.find((c) => c.id === entry.choice);
    for (const [k, v] of Object.entries(choice?.effects || {})) tally[k] += v;
  });
  return tally;
}

export function recordActResult(campaign, state) {
  if (!state?.ending?.id || !Object.hasOwn(ENDING_CONSEQUENCES, state.ending.id)) return { recorded: false, campaign };
  const id = String(state.createdAt || '') + ':' + String(state.seed || '');
  if (campaign.results.some((r) => r.id === id)) return { recorded: false, campaign };
  campaign.results.push({ id, act: [2, 3, 4, 5, 6].includes(state.act) ? state.act : 1, murders: Number(state.farm?.murders || 0), ending: state.ending.id, name: state.creature?.name || '', day: state.day, ethics: Math.round(state.ethics || 0) });
  return { recorded: true, campaign };
}

export function actUnlocked(campaign, act) {
  if (!act.playable) return false;
  if (!act.requiresAct) return true;
  return campaign.results.some((r) => r.act === act.requiresAct);
}

const BENEVOLENT_ACT1 = new Set(['person', 'companion', 'escape', 'release']);
const FREE_REVENANT_ENDINGS = new Set(['escape', 'release', 'twins_flight', 'morgue_roof', 'morgue_revenants', 'farm_elise', 'farm_beast']);
export function campaignFlags(campaign) {
  const flags = {};
  const last = (act) => campaign.results.filter((r) => r.act === act).at(-1);
  const act1 = last(1);
  if (act1 && BENEVOLENT_ACT1.has(act1.ending)) flags.lazarusAlly = true;
  if ([1, 2, 3, 4].some((act) => FREE_REVENANT_ENDINGS.has(last(act)?.ending))) flags.revenantsExist = true;
  if (last(4)?.ending === 'farm_transfer') flags.haldenReborn = true;
  const murders = [1, 2, 3, 4].reduce((sum, act) => sum + (last(act)?.murders || 0), 0);
  if (murders >= CAISSON_RULES.surgeonMurders) flags.surgeon = true;
  return flags;
}

export function campaignComplete(campaign) {
  return campaign.results.filter((r) => r.act === 5).at(-1) || null;
}

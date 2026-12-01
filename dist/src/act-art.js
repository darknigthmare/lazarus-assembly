// Illustrations des lieux et des identités persistantes de la campagne.
const SCENES = Object.freeze({
  hand: 'core/prologue-hand',
  'basement-proof': 'prologue/basement-proof',
  'first-impulse': 'prologue/first-impulse',
  'three-notes': 'prologue/three-notes',
  'community-register': 'acts/6/community-register',
  'choir-bulletin': 'acts/2/choir-bulletin',
  'vasquez-coolers': 'acts/2/vasquez-coolers',
  'double-tables': 'acts/2/double-tables',
  'paired-awakening': 'acts/2/paired-awakening',
  'recognition': 'acts/2/recognition',
  'basement-fire': 'acts/3/basement-fire',
  'hospital-badge': 'acts/3/hospital-badge',
  'sorel-register': 'acts/3/sorel-register',
  'elise-gate': 'acts/4/elise-gate',
  'orphee-message': 'acts/4/orphee-message',
  'valmy-perimeter': 'acts/5/valmy-perimeter',
  'service-stairs': 'acts/5/service-stairs',
  'crt-bank': 'acts/5/crt-bank',
  'speaker': 'acts/5/speaker',
  'l7-monitor': 'acts/5/l7-monitor',
  twins: 'acts/2/twin-habitat',
  morgue: 'acts/3/morgue',
  corridor: 'acts/3/hospital-corridor',
  farm: 'acts/4/farm-exterior',
  coldroom: 'acts/4/coldroom',
  caisson: 'acts/5/caisson',
  stasis: 'acts/5/l7-stasis'
});
const NPCS = Object.freeze({
  ferrand: 'ferrand', vasquez: 'vasquez', sorel: 'sorel', gendre: 'gendre',
  agathe: 'agathe', elise: 'elise', anselme: 'anselme', ilse: 'halden',
  delorme: 'delorme', lazarus: 'lazarus'
});
const subjects = ['castor', 'pollux', 'anonyme', 'l7'];
const explicitKeys = new Set([
  SCENES.morgue, SCENES.coldroom, SCENES.stasis, ...subjects.map(id => 'subjects/' + id)
]);
const keys = [
  ...Object.values(SCENES), ...Object.values(NPCS).map(id => 'npc/' + id),
  ...subjects.map(id => 'subjects/' + id)
];

const pathFor = (key, explicit) => 'assets/art/' + (explicit && explicitKeys.has(key) ? 'x1' : 'v6') + '/' + key + '.jpg';
const urlFor = (key, explicit) => key ? new URL('../' + pathFor(key, explicit), import.meta.url).href : '';

export const ACT_ART_FILES = Object.freeze(keys.map(key => pathFor(key, false)));
export const ACT_EXPLICIT_ART_FILES = Object.freeze([...explicitKeys].map(key => pathFor(key, true)));

export function actScene(scene, explicit = false) {
  return urlFor(SCENES[scene], explicit);
}

export function npcPortrait(npc) {
  return Object.hasOwn(NPCS, npc) ? urlFor('npc/' + NPCS[npc], false) : '';
}

export function campaignSubjectPortrait(act, creature, explicit = false) {
  if (!creature) return '';
  // Les noms sont personnalisables. Le second corps conserve le suffixe -b après un échange.
  const subject = act === 2 ? (creature.id.endsWith('-b') ? 'pollux' : 'castor')
    : act === 3 ? 'anonyme' : act === 5 ? 'l7' : '';
  return subject ? urlFor('subjects/' + subject, explicit) : '';
}

const cinematicScenes = {
  prologue: ['basement-proof', 'hand', 'first-impulse', 'three-notes'],
  generations: { 0: 'community-register' },
  'prologue-end': { 0: 'hand' },
  act2: ['choir-bulletin', 'vasquez-coolers', 'double-tables', 'paired-awakening', 'recognition'],
  act3: ['basement-fire', 'hospital-badge', 'corridor', 'morgue', 'sorel-register'],
  act4: ['farm', 'elise-gate', 'coldroom', 'orphee-message'],
  act5: ['valmy-perimeter', 'service-stairs', 'crt-bank', 'stasis', 'speaker', 'l7-monitor']
};

export function campaignCinematicArt(cinematic, index, explicit = false) {
  return actScene(cinematicScenes[cinematic]?.[index], explicit);
}

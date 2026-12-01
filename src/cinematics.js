import { GEN_EPILOGUES } from './generations.js';
import { CAMPAIGN_EPILOGUES } from './caisson.js';
import { FARM_EPILOGUES } from './farm.js';
import { MORGUE_EPILOGUES } from './morgue.js';
import { ART_ALIASES } from './art.js';
// Séquences cinématiques jouables (GAME_DESIGN.md §18) : plans illustrés,
// texte révélé ligne à ligne, avance au clic / Espace / Entrée, Échap pour passer.
// Chaque plan référence une illustration existante via [groupe, clé].

export const CINEMATICS = {
  intro: { id: 'intro', title: 'Introduction', shots: [
    { art: ['core', 'title'], kicker: 'VARENNE-SUR-LYS // 2031 // 02:47', lines: ['La ville dort mal.', 'Sous un immeuble des années soixante, un sous-sol que plus personne ne visite.'], sfx: 'ambient' },
    { art: ['core', 'setup'], kicker: 'COLIS SANS EXPÉDITEUR', lines: ['Une clé. Une carte prépayée. Une clé USB marquée d’un seul mot : ORPHÉE.', 'Et une adresse : Sous-sol 17.'], sfx: 'click' },
    { art: ['events', 'memory_fragment'], kicker: 'ENREGISTREMENT // 14 MARS 1996 // PROJET LAZARE', lines: ['Une voix rauque, enregistrée il y a trente-cinq ans :', '« Est-ce que je suis quelqu’un ? »'], explicit: ['Sur l’image, des points noirs ferment une bouche qui n’était pas faite pour ce visage.', '« Est-ce que je suis quelqu’un ? »'], sfx: 'warning' },
    { art: ['core', 'assembly'], kicker: 'MESSAGE ORPHÉE // CHIFFRÉ', lines: ['« Vous avez été radié pour une erreur qui n’était pas la vôtre. »', '« Je vous offre la seule opération qui ne peut pas échouer deux fois. »'], sfx: 'click' },
    { art: ['core', 'surgery'], kicker: 'PROTOCOLE NEX', lines: ['Neuf modules. Neuf morts.', 'Un seul corps à réveiller.'], explicit: ['Neuf morts, découpés, étiquetés, conservés au froid.', 'Un seul corps à coudre et à réveiller.'], sfx: 'heartbeat' },
    { art: ['effects', 'awakening'], kicker: '', lines: ['Ce que vous allez créer apprendra de vous.', 'Tout ce que vous ferez, il s’en souviendra.'], sfx: 'pulse' }
  ]},
  assembly: { id: 'assembly', title: 'Ouverture du protocole', shots: [
    { art: ['core', 'setup'], kicker: '{lab} // JOUR 0', lines: ['Le compresseur démarre. L’air sent le formol et la poussière chaude.', '{operator} ouvre le catalogue de Vasquez. Chaque fiche est une personne qui n’a pas choisi d’être là.'], explicit: ['Le compresseur démarre. L’air sent le formol, le sang vieux et la chair froide.', '{operator} ouvre le catalogue de Vasquez : photos de membres sur papier glacé, prix au kilo.'], sfx: 'ambient' },
    { art: ['core', 'assembly'], kicker: 'TABLE NEX', lines: ['Choisissez avec soin : la compatibilité ne pardonne rien.', 'Un mauvais assemblage ne meurt pas tout de suite. Il souffre d’abord.'], sfx: 'click' }
  ]},
  awakening: { id: 'awakening', title: 'L’éveil', shots: [
    { art: ['core', 'surgery'], kicker: 'IMPULSION // T+00:00', lines: ['Le NEX remplit les veines greffées. Rien.', 'Trois secondes. Cinq. Dix.'], explicit: ['Le NEX chasse les caillots hors des jonctions, en filets sombres sur l’acier.', 'Trois secondes. Cinq. Dix. Rien.'], sfx: 'pulse' },
    { art: ['effects', 'awakening'], kicker: 'T+00:12', lines: ['Un spasme. Le cœur d’un inconnu frappe une fois, deux fois, puis trouve son rythme.', 'Les doigts se referment sur le drap.'], explicit: ['Un spasme arque tout le corps ; une couture du flanc cède et se referme sous la pression.', 'Le cœur d’un inconnu frappe une fois, deux fois, puis trouve son rythme.'], sfx: 'heartbeat' },
    { art: ['subject', 'portrait'], kicker: 'T+00:40', lines: ['Les paupières s’ouvrent sur des yeux qui n’ont pas la même couleur.', 'Ils vous trouvent. Ils ne vous quittent plus.'], sfx: 'heartbeat' },
    { art: ['core', 'habitatResting'], kicker: '{name} // JOUR 1', lines: ['Vous lui avez donné un nom. Il ne sait pas encore ce que c’est.', 'Quatorze jours avant que le monde ne frappe à la porte.'], sfx: 'success' }
  ]},
  final_night: { id: 'final_night', title: 'La dernière nuit', shots: [
    { art: ['events', 'final_audit'], kicker: 'JOUR 13 // 22:10', lines: ['Une enveloppe sous la porte : inspection du bâtiment à l’aube.', 'Il a vu l’enveloppe. Il a compris avant vous.'], sfx: 'warning' },
    { art: ['core', 'habitatStanding'], kicker: 'JOUR 13 // 23:58', lines: ['{name} se tient debout au milieu du laboratoire.', 'Il attend votre décision. Cette fois, il pourrait ne pas obéir.'], explicit: ['{name} se tient debout au milieu du laboratoire, les bandages tachés de brun.', 'Il attend votre décision. Cette fois, il pourrait ne pas obéir.'], sfx: 'heartbeat' }
  ]}
};

export const ENDING_EPILOGUES = {
  collapse: ['Vous restez assis à côté de la table jusqu’au matin.', 'Personne ne viendra réclamer ce corps. Pas même vous.'],
  raid: ['Les gyrophares éclairent le soupirail en bleu.', 'Dans le fourgon, il cherche votre visage parmi les uniformes.'],
  escape: ['La ville avale sa silhouette en trois rues.', 'Pendant des semaines, vous lirez les faits divers en tremblant.'],
  person: ['Il apprend à lacer ses chaussures. Il apprend à rire.', 'Un jour, il vous demande de lui raconter le jour de sa naissance.'],
  companion: ['Le sous-sol devient une maison : des livres, une plante, deux tasses.', 'Le monde ne saura jamais. C’est le prix, et c’est le cadeau.'],
  weapon: ['Il attend dans le noir, debout, immobile, depuis des heures.', 'Vous n’osez plus éteindre la lumière.'],
  release: ['Il se retourne une seule fois au coin de la rue.', 'Puis il marche, comme quelqu’un qui sait où il va.'],
  research: ['Le virement arrive à 9 h 02.', 'Dans le caisson de transport, il frappe encore contre la paroi.']
};

Object.assign(ENDING_EPILOGUES, {
  twins_inseparable: ['Ils dorment dos à dos, chacun réglant sa respiration sur l’autre.', 'Vous n’avez jamais su lequel des deux avait parlé en premier.'],
  twins_choir: ['Le chant traverse le plafond. La voisine du dessus ne se plaint plus : elle écoute.', 'Un soir, elle laisse un bouquet devant la porte.'],
  twins_flight: ['Le soupirail est ouvert, le grillage plié vers l’extérieur.', 'Sur la table, un dessin : deux silhouettes et une porte.'],
  twins_conditioned: ['Ils attendent, debout, parfaitement symétriques.', 'Vous n’arrivez plus à savoir lequel vous regarde.'],
  twins_report: ['Deux caissons, deux bordereaux, deux destinations.', 'Les deux frappent contre la paroi au même rythme.'],
  twins_survivor: ['Il garde la seconde couchette intacte.', 'Chaque nuit, il chante, en laissant un silence à la place de l’autre voix.']
});

Object.assign(ENDING_EPILOGUES, MORGUE_EPILOGUES, FARM_EPILOGUES, CAMPAIGN_EPILOGUES, GEN_EPILOGUES);

export const ENDING_EPILOGUES_EXPLICIT = {
  collapse: ['Au matin, la peau a glissé des os par plaques et l’odeur a traversé le plafond.', 'Vous découpez ce qui reste pour l’incinérateur, sans pouvoir arrêter vos mains de trembler.'],
  raid: ['Les agents vomissent dans la cage d’escalier en découvrant les bacs.', 'Dans le fourgon, il saigne des poignets là où les menottes ont ouvert les sutures.'],
  research: ['Le virement arrive à 9 h 02.', 'La vidéo de la dissection, jointe au rapport, dure quarante minutes. Il est conscient pendant trente.'],
  weapon: ['Il revient à l’aube, du sang d’un autre jusqu’aux coudes, et attend l’ordre suivant.', 'Vous n’osez plus éteindre la lumière.']
};

export function endingCinematic(endingId, title, text) {
  const artId = ART_ALIASES.endings[endingId] || endingId;
  return { id: 'ending:' + endingId, title, shots: [
    { art: ['endings', artId], kicker: 'CONCLUSION', lines: [title.replace(/^Fin — /, ''), text], sfx: 'warning' },
    { art: ['endings', artId], kicker: 'ÉPILOGUE', lines: ENDING_EPILOGUES[endingId] || [], explicit: ENDING_EPILOGUES_EXPLICIT[endingId] || null, sfx: 'ambient' }
  ]};
}

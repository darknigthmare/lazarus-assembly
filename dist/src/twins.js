// Acte II « Les Jumeaux » : deux sujets issus du même accident
// (docs/bible/02_STORY.md, 04_SYSTEMS.md §3). Données pures.

export const TWIN_RULES = Object.freeze({
  imitationShare: 0.3,
  jealousyGap: 0.4,
  forcedDilemmaDay: 10,
  rewardMultiplier: 1.5,
  awakeningGrant: 320,
  startingBonus: Object.freeze({ nutrients: 5, hydrationPacks: 5, antiseptic: 3, stabilizer: 2 }),
  defaultNames: ['Castor', 'Pollux']
});

export const TWIN_KEYS = new Set(['bond', 'rivalry', 'imitation']);

export const TWIN_ACTIONS = [
  { id: 'duo_teach', title: 'Enseignement mutuel', time: 1.5, description: 'L’un montre à l’autre ce qu’il a appris. Les deux progressent, et leur lien se renforce.', costs: {}, effects: { cognition: 1.4, perception: 0.6 }, twin: { bond: 5, rivalry: -2 } },
  { id: 'duo_care', title: 'Soin mutuel', time: 1, description: 'Ils nettoient ensemble leurs jonctions sous votre contrôle.', costs: { antiseptic: 1 }, effects: { tissue: 5, infection: -8, stress: -3 }, twin: { bond: 4 } },
  { id: 'duo_song', title: 'Chant à deux', time: 1, minDay: 2, description: 'Deux voix qui ne leur appartiennent pas, sur le même chant de chorale.', costs: {}, effects: { stress: -9, empathy: 1.2 }, twin: { bond: 6, rivalry: -3 } },
  { id: 'supply_order', solo: true, title: 'Commande à Vasquez', time: 0.5, description: 'Deux corps, deux fois plus de vivres : une glacière livrée par coursier. Discret, mais pas invisible.', costs: { credits: 80 }, effects: { nutrients: 4, hydrationPacks: 4, antiseptic: 1, suspicion: 2 } },
  { id: 'duo_compete', title: 'Mise en compétition', time: 1, description: 'Vous récompensez le plus rapide. Les résultats montent, la rivalité aussi.', costs: {}, effects: { strength: 1.2, mobility: 1.2, obedience: 1, stress: 5 }, twin: { rivalry: 9, bond: -3 }, ethics: -1 }
];

export const TWIN_EVENTS = [
  { id: 'twin_song', act: 2, art: 'old_song', minDay: 2, title: 'Le même chant', body: 'À trois heures du matin, ils chantent ensemble, à voix basse, un chant de chorale que ni l’un ni l’autre n’a appris ici.', choices: [
    { id: 'join', label: 'Les écouter jusqu’au bout', text: 'Le chant les apaise tous les deux. Pendant une minute, ce sont deux lycéens dans un car.', effects: { stress: -10, empathy: 2, 'other:stress': -10, bond: 8, ethics: 1 } },
    { id: 'record', label: 'Enregistrer pour l’analyse', text: 'La synchronie de leurs voix est parfaite à la milliseconde. Ils s’arrêtent en voyant le micro.', effects: { research: 10, bond: 2, stress: 3 } },
    { id: 'stop', label: 'Les faire taire', text: 'Quelqu’un pourrait entendre. Ils se taisent, et se tournent le dos.', effects: { suspicion: -3, bond: -4, rivalry: 3, stress: 4 } }
  ]},
  { id: 'twin_bed', act: 2, art: 'night_noise', minDay: 3, title: 'Une seule couchette', body: 'La seconde couchette s’est effondrée. Il n’en reste qu’une, et ils la fixent tous les deux.', choices: [
    { id: 'share', label: 'Les laisser la partager', text: 'Ils dorment serrés, front contre front. Le matin, leurs coutures ont laissé des marques sur la peau de l’autre.', effects: { bond: 7, 'other:fatigue': -10, fatigue: -10 } },
    { id: 'turns', label: 'Instaurer des tours', text: 'Une règle juste, appliquée froidement. Ils comptent les nuits.', effects: { rivalry: 4, obedience: 1, 'other:obedience': 1 } },
    { id: 'reward', label: 'Donner le lit au plus obéissant', text: 'Celui qui dort par terre vous regarde toute la nuit.', effects: { obedience: 3, rivalry: 10, bond: -5, 'other:stress': 8, ethics: -1 } }
  ]},
  { id: 'twin_mirror', act: 2, art: 'mirror', minDay: 4, requires: { perception: 20 }, title: 'Le miroir partagé', body: 'Ils se regardent dans la plaque d’acier, côte à côte, et comparent leurs coutures. L’un touche la cicatrice de l’autre comme si c’était la sienne.', choices: [
    { id: 'explain', label: 'Leur dire qu’ils viennent du même accident', text: 'Ils comprennent qu’ils se sont peut-être connus. Ils ne se lâchent plus la main.', effects: { bond: 9, cognition: 2, 'other:cognition': 2, stress: 6, ethics: 2 } },
    { id: 'separate', label: 'Les séparer', text: 'Chacun dans son coin, chacun avec ses questions.', effects: { bond: -5, stress: 3 } },
    { id: 'study', label: 'Noter les différences', text: 'Les données sont précieuses ; ils se sentent comparés.', effects: { research: 8, rivalry: 6 } }
  ]},
  { id: 'twin_violence', act: 2, art: 'door_test', minDay: 5, requiresAny: [{ aggression: 45 }, { rivalry: 35 }], title: 'Imitation de la violence', body: 'L’un frappe la porte du poing. L’autre le regarde, puis frappe à son tour, exactement de la même façon.', explicit: 'L’un frappe la porte jusqu’à fendre la peau des phalanges. L’autre regarde le sang, puis frappe à son tour, au même endroit, de la même façon.', choices: [
    { id: 'calm_both', label: 'Les calmer ensemble', text: 'Vous parlez lentement aux deux. Les poings se desserrent l’un après l’autre.', effects: { aggression: -4, 'other:aggression': -4, trust: 3, 'other:trust': 3, imitation: 3 } },
    { id: 'punish', label: 'Punir le premier', text: 'Le second a compris la leçon. Le premier a compris autre chose.', effects: { obedience: 3, aggression: 4, rivalry: 8, ethics: -2 } },
    { id: 'sedate_both', label: 'Sédation des deux', text: 'Le silence revient, chimique.', costs: { sedative: 2 }, effects: { stress: -20, 'other:stress': -20, trust: -5, 'other:trust': -5, ethics: -1 } }
  ]},
  { id: 'twin_quarrel', act: 2, art: 'gift', minDay: 6, requires: { rivalry: 30 }, title: 'La querelle', body: 'Une rondelle métallique polie, un seul objet, et deux mains qui ne veulent pas lâcher.', choices: [
    { id: 'second', label: 'Trouver un second objet', text: 'Vous fabriquez une rondelle identique. Ils comparent, puis échangent.', costs: { scrap: 1 }, effects: { rivalry: -10, bond: 4 } },
    { id: 'judge', label: 'Trancher en faveur de l’un', text: 'L’objet change de main. Le regard de l’autre aussi.', effects: { rivalry: 10, 'other:trust': -6, trust: 3 } },
    { id: 'confiscate', label: 'Confisquer', text: 'Personne ne l’aura. Ils se liguent contre vous, au moins.', effects: { bond: 5, rivalry: -4, trust: -4, 'other:trust': -4 } }
  ]},
  { id: 'one_stabilizer', act: 2, art: 'fever', minDay: 10, once: true, title: 'Un seul stabilisant', body: 'Vasquez a coupé l’approvisionnement. Il reste une dose de NEX actif, et les deux sujets se dégradent. Ils savent tous les deux compter.', explicit: 'Vasquez a coupé l’approvisionnement. Les jonctions des deux sujets suintent ; la chair du flanc de l’un a commencé à noircir. Il reste une dose.', choices: [
    { id: 'active', label: 'La donner à celui que vous soignez', text: 'Il se rétablit. L’autre vous regarde injecter la dose sans un mot.', effects: { tissue: 28, infection: -18, 'other:tissue': -18, 'other:trust': -10, rivalry: 12 } },
    { id: 'split', label: 'Diviser la dose', text: 'Une demi-mesure pour deux. Aucun n’est sauvé, aucun n’est sacrifié.', effects: { tissue: 8, 'other:tissue': 8, infection: 6, 'other:infection': 6, bond: 6, ethics: 2 } },
    { id: 'harvest', label: 'Prélever les tissus de l’un pour l’autre', text: 'Vous gagnez du temps pour l’un en prenant à l’autre.', explicit: 'Vous prélevez sur l’autre, encore conscient, assez de tissu pour réparer le premier. Il ne crie pas. Il fixe son jumeau.', effects: { tissue: 40, infection: -20, 'other:tissue': -45, 'other:trust': -25, bond: -15, ethics: -6 } }
  ]}
];

export const TWIN_ENDINGS = {
  twins_inseparable: { act: 2, title: 'Fin — Les Inséparables', icon: '∞', tone: 'hopeful', text: 'Ils ne s’éloignent jamais de plus de quelques pas. Deux corps, une seule histoire : celle d’un car, d’un chant et de vous.' },
  twins_choir: { act: 2, title: 'Fin — Le Chœur', icon: '♫', tone: 'hopeful', text: 'Ils chantent chaque soir, et vous finissez par chanter avec eux. Sœur Agathe aurait reconnu l’air.' },
  twins_flight: { act: 2, title: 'Fin — La Fugue à deux', icon: '↝', tone: 'ambiguous', text: 'Une nuit, ils partent ensemble, main dans la main, par le soupirail. Ils vous ont laissé un dessin : deux silhouettes et une porte.' },
  twins_conditioned: { act: 2, title: 'Fin — Le Duo conditionné', icon: '!', tone: 'dark', text: 'Ils obéissent en miroir, au même geste, à la même seconde. ORPHÉE est enthousiaste. Vous ne dormez plus.' },
  twins_report: { act: 2, title: 'Fin — Le Rapport', icon: '⌁', tone: 'dark', text: 'Deux sujets, une étude comparative complète. Asclépios paie le double, et les sépare dès la livraison.' },
  twins_survivor: { act: 2, title: 'Fin — Le Survivant', icon: '◡', tone: 'tragic', text: 'Il reste seul. Il continue de chanter, en laissant un silence là où l’autre voix devrait être.' }
};

export const TWIN_ENDING_EXPLICIT = {
  twins_survivor: 'Il garde près de sa couchette une main de son jumeau, que vous n’avez pas eu le courage de lui retirer.',
  twins_report: 'La séparation se fait à la scie, sur la table où ils sont nés. Le rapport précise : « réaction de détresse bilatérale ».',
  twins_conditioned: 'Ils brisent les doigts d’un intrus en miroir, chacun une main, à la même seconde, puis attendent l’ordre suivant.'
};

export const TWIN_CONSEQUENCES = {
  twins_inseparable: 'Les jumeaux pourront rejoindre les Revenants libres à l’acte III.',
  twins_choir: 'Sœur Agathe et les Veilleurs vous font confiance : alliés à l’acte III.',
  twins_flight: 'Deux revenants errent dans Varenne. La Cellule Hermès ouvre une enquête.',
  twins_conditioned: 'ORPHÉE vous confie le budget de l’acte III. Asclépios veut une démonstration.',
  twins_report: 'Le protocole de réplication circule. Asclépios a de l’avance.',
  twins_survivor: 'Le survivant vous suivra à l’acte III, ou vous en voudra.'
};

export const ACT2_CINEMATIC = { id: 'act2', title: 'Acte II — Les Jumeaux', shots: [
  { art: ['missions', 'sorting'], kicker: 'JOURNAL TÉLÉVISÉ // MUET', lines: ['Un car renversé sur l’A26. Quatorze lycéens, chorale Saint-Michel.'], sfx: 'warning' },
  { art: ['missions', 'market'], kicker: 'QUAIS // 03:20', lines: ['Vasquez ouvre deux glacières identiques.', '« Lot jumelé. Même accident, même groupe sanguin. Prix d’ami. »'], explicit: ['Vasquez ouvre deux glacières identiques : deux torses du même âge, les mêmes éclats de verre dans la peau.', '« Lot jumelé. Même accident, même groupe sanguin. Prix d’ami. »'], sfx: 'click' },
  { art: ['core', 'assembly'], kicker: 'SOUS-SOL 17 // RÉAMÉNAGÉ', lines: ['Deux tables NEX, côte à côte.', 'Vous assemblez le premier. Le lot fournit le second.'], sfx: 'ambient' },
  { art: ['core', 'surgery'], kicker: '', lines: ['Les deux sujets ouvrent les yeux en même temps. Chacun tourne la tête vers l’autre.'], sfx: 'heartbeat' },
  { art: ['core', 'habitatStanding'], kicker: '', lines: ['Ils se sont reconnus. Pas vous.'], sfx: 'heartbeat' }
]};

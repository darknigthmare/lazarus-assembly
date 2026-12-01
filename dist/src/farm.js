// Acte IV « La Ferme » — exploitation Delorme, en hiver (docs/bible/02_STORY.md).
// Plus de marché urbain : on se procure soi-même vivres et tissus. L'hiver dévore l'énergie.

export const FARM_RULES = Object.freeze({
  winterPowerDrain: 12,
  woodPower: 24,
  woodTime: 2,
  awakeningGrant: 120,
  murderEthics: -15,
  dailySuspicion: 1
});

// Sources : expéditions autour de la ferme (une fois par jour chacune).
export const SOURCES = [
  { id: 'coop', title: 'Coopérative agricole', time: 2, risk: 8, costs: { credits: 75 }, rewards: { nutrients: [1, 3], hydrationPacks: [1, 2], antiseptic: [0, 1] }, suspicion: 4, description: 'On paie, on charge le pick-up, on ne parle pas. Les gens du village regardent quand même.' },
  { id: 'hunt', title: 'Chasse en lisière', time: 3, risk: 14, rewards: { nutrients: [1, 2], scrap: [0, 1] }, suspicion: 3, subjectSkill: 'perception', description: 'Un fusil prêté par Delorme et la neige fraîche pour suivre les traces.', explicit: 'Vous dépecez le chevreuil sur place ; le sujet plonge les mains dans la cavité encore chaude et ne veut plus les retirer.' },
  { id: 'abattoir', title: 'Abattoir de la vallée', time: 2.5, risk: 18, rewards: { hydrationPacks: [1, 2], nutrients: [0, 2], research: [2, 4] }, suspicion: 5, tags: ['animal'], description: 'Sang, abats, tissus animaux : de quoi nourrir et réparer, à condition d’accepter ce qu’on greffe.', explicit: 'Des bacs de sang de porc encore tiède, des carcasses qui se balancent. Vous remplissez des jerricans en retenant votre souffle.' },
  { id: 'cemetery', title: 'Cimetière communal', time: 3, risk: 22, rewards: { stabilizer: [1, 2], research: [4, 8], memoryMedia: [0, 1] }, suspicion: 7, ethics: -3, description: 'Les tombes récentes du canton. Le sol est gelé, le gardien dort mal.', explicit: 'La pioche rebondit sur la terre gelée. Le cercueil cède ; l’odeur monte malgré le froid, et vous prélevez à la lampe frontale.' },
  { id: 'roadside', title: 'L’auto-stoppeur de la départementale', time: 2, risk: 30, rewards: { stabilizer: [2, 3], research: [10, 16], nutrients: [1, 2] }, suspicion: 12, ethics: -15, murder: true, minDay: 4, description: 'Un homme seul au bord de la route, la nuit, sous la neige. Personne ne sait qu’il est là. Rien ne vous oblige à vous arrêter.', explicit: 'Vous vous arrêtez. Il monte. Quand vous redémarrez, vous savez déjà que vous ne le déposerez nulle part. Le reste, vous ne le racontez à personne.' }
];

export const FARM_EVENTS = [
  { id: 'farm_storm', act: 4, art: 'power_drop', minDay: 2, title: 'La tempête', body: 'La neige tombe depuis douze heures. La ligne électrique a cédé ; le groupe électrogène tousse.', explicit: 'La tempête coupe tout. Dans la chambre froide qui se réchauffe, les tissus de réserve commencent à suinter dans leurs sacs.', choices: [
    { id: 'wood', label: 'Alimenter le poêle toute la nuit', text: 'Vous ne dormez pas. Le sujet vous tend les bûches une par une.', effects: { power: 12, fatigue: 15, trust: 3 } },
    { id: 'fuel', label: 'Brûler le gasoil de Delorme', text: 'Le groupe repart. Delorme comptera ses bidons demain.', effects: { power: 25 }, relation: { delorme: -8 } },
    { id: 'cold', label: 'Laisser le froid entrer', text: 'Le sujet passe la nuit à trembler. Ses doigts virent au blanc.', effects: { tissue: -8, stress: 8, power: 5 } }
  ]},
  { id: 'village_cemetery', act: 4, art: 'investigation', minDay: 4, title: 'La tombe ouverte', body: 'Au village, on parle d’une tombe retrouvée ouverte. Le maire réunit le conseil municipal.', choices: [
    { id: 'attend', label: 'Assister au conseil, l’air consterné', text: 'Vous proposez même de financer une caméra. On vous remercie.', costs: { credits: 30 }, effects: { suspicion: -8 } },
    { id: 'blame', label: 'Accuser des rôdeurs', text: 'Deux jeunes du village sont soupçonnés à votre place.', effects: { suspicion: -6, ethics: -3 } },
    { id: 'stay', label: 'Rester à la ferme', text: 'Votre absence est remarquée.', effects: { suspicion: 5 } }
  ]},
  { id: 'farm_dog', act: 4, art: 'night_noise', minDay: 3, title: 'Le chien de la ferme', body: 'Le vieux chien de Delorme grogne contre le sujet depuis son arrivée. Ce soir, il s’est approché et l’a reniflé longuement.', explicit: 'Le vieux chien renifle les coutures du sujet, puis lèche une jonction qui suinte. Le sujet le laisse faire, fasciné.', choices: [
    { id: 'pet', label: 'Laisser le sujet le caresser', text: 'Le chien se couche contre lui. Il ne le quitte plus.', effects: { empathy: 3, stress: -8, trust: 2, attachment: 2 } },
    { id: 'chase', label: 'Éloigner le chien', text: 'Le sujet le regarde partir longtemps.', effects: { stress: 3 } },
    { id: 'test', label: 'Observer sa réaction de prédateur', text: 'Une seconde de trop, et ses mains se ferment. Vous notez tout.', effects: { research: 6, aggression: 3, ethics: -1 } }
  ]},
  { id: 'elise_secret', act: 4, art: 'gift', minDay: 5, title: 'Élise sait', body: 'Élise a vu le sujet par la fenêtre de la grange. Elle n’a rien dit à son père. Elle vous attend près du tracteur.', choices: [
    { id: 'trust', label: 'Lui dire la vérité', text: 'Elle écoute sans vous interrompre. « Je peux le voir ? »', effects: { suspicion: 2, ethics: 2 }, relation: { elise: 15 } },
    { id: 'lie', label: 'Lui parler d’un patient contagieux', text: 'Elle fait semblant de vous croire. Elle reviendra.', relation: { elise: -6 } },
    { id: 'threaten', label: 'La menacer de tout dire à son père', text: 'Elle pâlit. Elle se taira, et vous déteste.', effects: { suspicion: -4, ethics: -3 }, relation: { elise: -20 } }
  ]},
  { id: 'gendarmes', act: 4, art: 'neighbor', minDay: 7, minSuspicion: 30, title: 'Les gendarmes', body: 'Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions dans le canton.', choices: [
    { id: 'coffee', label: 'Les recevoir avec un café', text: 'Vous parlez de la neige, des routes, de Delorme. Ils repartent.', effects: { suspicion: -5 } },
    { id: 'elise_cover', label: 'Laisser Élise répondre', text: 'Elle ment pour vous, mal mais avec conviction.', effects: { suspicion: -10 }, relation: { elise: 5 }, requiresRelation: { elise: 20 } },
    { id: 'hide', label: 'Ne pas ouvrir', text: 'Ils notent la plaque du pick-up.', effects: { suspicion: 9 } }
  ]},
  { id: 'coldroom_failure', act: 4, art: 'fever', minDay: 6, title: 'La chambre froide tombe en panne', body: 'Le compresseur de la chambre froide s’est arrêté. Les réserves de tissus vont tourner.', explicit: 'Le compresseur s’est arrêté. Dans les sacs, les tissus de réserve virent au vert, et des mouches d’hiver, engourdies, s’y posent déjà.', choices: [
    { id: 'repair', label: 'Réparer avec les pièces du tracteur', text: 'Trois heures sous la machine. Delorme ne remarquera rien.', costs: { scrap: 2, wiring: 1 }, effects: { fatigue: 10 } },
    { id: 'salvage', label: 'Utiliser les tissus tout de suite', text: 'Une séance de soins intensive, avant qu’il ne soit trop tard.', effects: { tissue: 10, infection: 8 } },
    { id: 'burn', label: 'Tout brûler', text: 'La fumée noire se voit de la route.', effects: { suspicion: 6, ethics: 1 } }
  ]},
  { id: 'ilse_transfer', act: 4, art: 'final_audit', minDay: 11, once: true, title: 'La demande d’Ilse', body: 'ORPHÉE n’est plus une voix chiffrée : Ilse Halden, 74 ans, arrive en ambulance privée. « Mon cerveau est encore vivant. Mettez-le dans le sien. »', explicit: 'Ilse Halden arrive en ambulance privée, sous oxygène. Elle pose un scalpel sur la table : « Retirez le sien. Mettez le mien. Je vous paierai ce que vous voudrez. »', choices: [
    { id: 'accept', label: 'Accepter le transfert', text: 'Vous préparez la table. Le sujet comprend avant vous ce qu’on va lui retirer.', effects: { research: 20, ethics: -10, trust: -20, stress: 20 }, flag: 'ilseAccepted' },
    { id: 'refuse', label: 'Refuser', text: 'Elle vous regarde longtemps, puis rit. « Alors vous valez mieux que moi. » L’ambulance repart.', effects: { ethics: 6, trust: 6 } },
    { id: 'subject_choice', label: 'Laisser le sujet décider', text: 'Il regarde la vieille femme, puis vous. Il secoue la tête. Elle comprend.', effects: { ethics: 4, trust: 8, cognition: 2, obedience: -3 } }
  ]}
];

export const FARM_TOPICS = [
  { id: 'elise_meet', npc: 'elise', act: 4, title: 'Élise à la grange', requires: { minDay: 2 }, nodes: {
    start: { line: { gestural: '« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »', fragments: '« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »', speech: '« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »' }, replies: [
      { id: 'doctor', text: '« Médecin. Enfin, je l’étais. »', relation: { elise: 6 }, next: 'why' },
      { id: 'vet', text: '« Oui. Pour les bêtes de ton père. »', relation: { elise: 1 }, close: 'Elle hoche la tête et vous regarde soigner une vache qui n’en a pas besoin.' },
      { id: 'cold', text: '« Ton père a raison. »', relation: { elise: -6 }, close: 'Elle remonte sur le tracteur sans dire au revoir.' }
    ]},
    why: { line: { gestural: '« Et pourquoi on vient se cacher ici, quand on est médecin ? »', fragments: '« Et pourquoi on vient se cacher ici, quand on est médecin ? »', speech: '« Et pourquoi on vient se cacher ici, quand on est médecin ? »' }, replies: [
      { id: 'mistake', text: '« Pour réparer une erreur. »', relation: { elise: 6 }, close: '« Moi aussi, j’aimerais réparer des trucs. » Elle n’en dit pas plus.' },
      { id: 'secret', text: '« C’est un secret. »', relation: { elise: 2 }, effects: { suspicion: 1 }, close: 'Ses yeux brillent. Un secret, ici, c’est déjà une aventure.' }
    ]}
  }},
  { id: 'elise_confides', npc: 'elise', act: 4, title: 'Élise et le sujet', requires: { minDay: 7 }, requiresRelation: { elise: 15 }, nodes: {
    start: { line: { gestural: '« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »', fragments: '« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »', speech: '« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »' }, explicit: '« Il m’a souri, hier. Sa lèvre a saigné un peu, je l’ai essuyée avec ma manche. Personne ne me regarde comme ça, ici. »', replies: [
      { id: 'encourage', text: '« Un jour, peut-être. Avec moi. »', effects: { trust: 3, stress: -3 }, relation: { elise: 10 }, close: 'Elle sourit. Elle commence à dessiner une carte de la côte.' },
      { id: 'warn', text: '« Il est dangereux, Élise. »', relation: { elise: -5 }, effects: { aggression: -1 }, close: '« Vous dites ça de tout ce que vous ne contrôlez pas. »' }
    ]}
  }},
  { id: 'delorme_debt', npc: 'delorme', act: 4, title: 'Delorme et ses dettes', requires: { minDay: 3 }, nodes: {
    start: { line: { gestural: '« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »', fragments: '« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »', speech: '« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »' }, replies: [
      { id: 'pay', text: 'Payer un supplément. 80 crédits.', costs: { credits: 80 }, effects: { suspicion: -8 }, relation: { delorme: 10 }, close: 'Il compte les billets deux fois. « J’ai rien vu. »' },
      { id: 'refuse', text: '« Le loyer, c’est tout. »', relation: { delorme: -5 }, close: 'Il crache par terre et retourne à ses vaches.' }
    ]}
  }},
  { id: 'ilse_call', npc: 'ilse', act: 4, title: 'ORPHÉE démasquée', requires: { minDay: 8 }, nodes: {
    start: { line: { gestural: '« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en 1987. Je vais mourir avant le printemps. »', fragments: '« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en 1987. Je vais mourir avant le printemps. »', speech: '« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en 1987. Je vais mourir avant le printemps. »' }, replies: [
      { id: 'why', text: '« Qu’est-ce que vous attendez de moi ? »', relation: { ilse: 4 }, close: '« Un corps, docteur. Vous le savez depuis le premier jour. » Elle raccroche.' },
      { id: 'refuse', text: '« Je ne travaille plus pour vous. »', relation: { ilse: -10 }, effects: { ethics: 2 }, close: '« Personne ne travaille pour moi. On travaille pour ce qu’on a fait. »' }
    ]}
  }}
];

export const FARM_ENDINGS = {
  farm_refuge: { act: 4, title: 'Fin — La Ferme refuge', icon: '⌂', tone: 'hopeful', text: 'Au printemps, Delorme garde sa ferme et vous gardez la grange. Le sujet apprend à traire, à réparer, à attendre le dégel.' },
  farm_elise: { act: 4, title: 'Fin — Élise et lui', icon: '↝', tone: 'ambiguous', text: 'Un matin, le pick-up a disparu. Sur le pare-brise de votre voiture, une carte de la côte et un mot : « Il voulait voir la mer. »' },
  farm_transfer: { act: 4, title: 'Fin — Halden renaît', icon: '◎', tone: 'dark', text: 'Ilse Halden se réveille dans un corps qui n’était pas fait pour elle. Elle vous remercie avec une voix qui appartenait à quelqu’un d’autre.' },
  farm_beast: { act: 4, title: 'Fin — La Bête', icon: '▰', tone: 'tragic', text: 'Les tissus animaux ont pris le dessus. Il rôde dans les bois autour de la ferme, et les chiens du canton n’aboient plus la nuit.' },
  farm_cemetery: { act: 4, title: 'Fin — Le Cimetière', icon: '✝', tone: 'dark', text: 'Vos données sont complètes, vos mains ne tremblent plus. Le cimetière du village a moins de morts qu’il ne le croit.' },
  farm_gendarmes: { act: 4, title: 'Fin — Les Gendarmes', icon: '!', tone: 'tragic', text: 'Élise a parlé. Les gyrophares bleuissent la neige. Le sujet sort de la grange les mains en l’air, comme il l’a vu à la télévision.' }
};

export const FARM_ENDING_EXPLICIT = {
  farm_refuge: 'Au dégel, vous enterrez derrière la grange tout ce que l’hiver a pourri dans la chambre froide. Le sujet plante des pommes de terre par-dessus.',
  farm_elise: 'Sur la banquette arrière du pick-up abandonné, des bandages ensanglantés et le fil de suture d’Élise, maladroit, sur une plaie fraîche.',
  farm_transfer: 'Le crâne du sujet, rouvert, reçoit le cerveau d’Ilse encore palpitant. L’ancien encéphale finit dans un sac, à côté de la porte.',
  farm_beast: 'On retrouve des moutons éventrés dans trois fermes. Les empreintes dans la neige sont à moitié humaines.',
  farm_cemetery: 'Dans la chambre froide, des pièces étiquetées par tombe et par date. Certaines n’ont jamais été enterrées.',
  farm_gendarmes: 'Les gendarmes ouvrent la chambre froide. L’un d’eux s’effondre en voyant ce qui pend aux crochets.'
};

export const FARM_EPILOGUES = {
  farm_refuge: ['Le dégel fait couler la gouttière de la grange.', 'Le sujet compte les gouttes, comme on compte les jours.'],
  farm_elise: ['La radio du village parle d’un pick-up retrouvé près de Dieppe.', 'Personne n’a vu personne.'],
  farm_transfer: ['Elle fait trois pas, tombe, et rit.', 'Vous ne savez plus qui vous regarde.'],
  farm_beast: ['Les gens du village barricadent leurs poulaillers.', 'Vous laissez la porte de la grange entrouverte, au cas où.'],
  farm_cemetery: ['La neige recouvre les tombes que vous avez rouvertes.', 'Au printemps, l’herbe repoussera par-dessus.'],
  farm_gendarmes: ['La ferme Delorme est mise sous scellés.', 'Élise ne vous regarde pas quand on vous emmène.']
};

export const FARM_CONSEQUENCES = {
  farm_refuge: 'La ferme reste un refuge : base arrière pour l’acte V.',
  farm_elise: 'Élise et le sujet sont en cavale : un allié imprévisible pour l’acte V.',
  farm_transfer: 'Ilse Halden vit dans un corps composite : la fin « Halden renaît » est ouverte pour la campagne.',
  farm_beast: 'Un revenant sauvage hante le canton. Hermès arrive à l’acte V.',
  farm_cemetery: 'Votre méthode est devenue routine. La fin « Le Chirurgien » se rapproche.',
  farm_gendarmes: 'Arrêté puis relâché faute de preuves : l’acte V commence sous surveillance.'
};

export const ACT4_CINEMATIC = { id: 'act4', title: 'Acte IV — La Ferme', shots: [
  { art: ['missions', 'stormdrain'], kicker: 'ROUTE DÉPARTEMENTALE // 18:40', lines: ['Une route sous la neige, des phares, et une ferme isolée.', 'La dernière lumière du canton.'], sfx: 'ambient' },
  { art: ['missions', 'greenhouse'], kicker: 'FERME DELORME', lines: ['Élise ouvre le portail.', '« Mon père a dit : pas de questions. »'], sfx: 'click' },
  { art: ['missions', 'coldstore'], kicker: 'CHAMBRE FROIDE', lines: ['Des carcasses suspendues, une table libre au centre.'], explicit: ['Des carcasses de bœuf suspendues, le sol collant de sang gelé, une table libre au centre.'], sfx: 'heartbeat' },
  { art: ['events', 'investigation'], kicker: 'MESSAGE ORPHÉE', lines: ['« Il n’y a plus de marché.', 'À vous de trouver vos morts. »'], sfx: 'warning' }
]};

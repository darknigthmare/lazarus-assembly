// Mode « Générations » (acte 6 interne) : bac à sable sans fin après la campagne
// (docs/bible/04_SYSTEMS.md §5). Saisons de 28 jours, vieillissement, salles,
// communauté de 6 sujets, rôles, culture transmise, objectifs de saison, ossuaire.

export const GEN_RULES = Object.freeze({
  seasonLength: 28,
  agingStartDay: 60,
  agingPerWeek: 1,
  baseCapacity: 2,
  maxMembers: 6,
  newSubjectCost: { credits: 260, stabilizer: 1 },
  newSubjectTime: 6,
  startingCredits: 400,
  cultureCap: 15,
  seasonSuspicionRelief: 30,
  // Le laboratoire hérité de la campagne : serre, citerne et radio déjà installées.
  startingRooms: Object.freeze({ greenhouse: 1, cistern: 1, radio: 1 })
});

export const ROLES = {
  none: { label: 'Sans rôle', description: 'Vit au rythme du laboratoire.' },
  carer: { label: 'Soigneur', description: 'Chaque matin, +2 intégrité et -2 complications aux autres membres.' },
  scout: { label: 'Éclaireur', description: 'Les sorties rapportent 20 % de plus. Il s’use plus vite (+5 fatigue par jour).' },
  guard: { label: 'Gardien', description: '-1 suspicion par jour ; repousse une fuite.' },
  teacher: { label: 'Enseignant', description: 'Transmet sa meilleure aptitude à la culture du laboratoire (+0,5 par jour).' }
};

export const ROOMS_GEN = [
  { id: 'dorm', title: 'Dortoir', max: 2, costs: [{ credits: 200, scrap: 6 }, { credits: 380, scrap: 10 }], description: '+2 places par niveau dans la communauté.' },
  { id: 'surgery', title: 'Bloc opératoire', max: 2, costs: [{ credits: 240, wiring: 4 }, { credits: 420, wiring: 8, research: 15 }], description: 'Permet d’assembler un nouveau sujet ; +8 de qualité chirurgicale par niveau.' },
  { id: 'greenhouse', title: 'Serre hydroponique', max: 2, costs: [{ credits: 180, wiring: 3 }, { credits: 320, wiring: 5 }], description: '+1 mélange nutritif par jour et par niveau.' },
  { id: 'cistern', title: 'Citerne filtrée', max: 2, costs: [{ credits: 160, scrap: 5 }, { credits: 300, scrap: 8 }], description: '+1 poche d’hydratation par jour et par niveau.' },
  { id: 'infirmary', title: 'Infirmerie', max: 1, costs: [{ credits: 260, wiring: 4, research: 10 }], description: '-3 complications par jour pour tous et +1 kit antiseptique par jour.' },
  { id: 'classroom', title: 'Salle de classe', max: 1, costs: [{ credits: 220, research: 12 }], description: 'La culture du laboratoire progresse deux fois plus vite.' },
  { id: 'music', title: 'Salle de musique', max: 1, costs: [{ credits: 140, wiring: 2 }], description: '-3 stress par jour pour tous.' },
  { id: 'library', title: 'Bibliothèque', max: 1, costs: [{ credits: 180, research: 8 }], description: '+0,4 cognition par jour pour tous.' },
  { id: 'stasis', title: 'Caisson de stase', max: 1, costs: [{ credits: 320, wiring: 6, research: 20 }], description: 'Ralentit le vieillissement de moitié.' },
  { id: 'radio', title: 'Poste radio', max: 1, costs: [{ credits: 150, wiring: 4 }], description: 'Écoute les fréquences de police : -1 suspicion par jour.' },
  { id: 'workshop', title: 'Atelier de prothèses', max: 1, costs: [{ credits: 260, scrap: 10, wiring: 4 }], description: 'Débloque la réparation : rend 10 points d’intégrité maximale à un sujet vieillissant.' },
  { id: 'escape', title: 'Sortie dérobée', max: 1, costs: [{ credits: 300, scrap: 12 }], description: 'Une fois : transforme un raid en fuite de toute la communauté.' }
];

export const SEASON_OBJECTIVES = [
  { id: 'grow', title: 'Accueillir un nouveau sujet', test: 'membersAdded', target: 1, reward: { research: 15, credits: 100 } },
  { id: 'quiet', title: 'Terminer la saison sous 50 % de suspicion', test: 'suspicionBelow', target: 50, reward: { credits: 150 } },
  { id: 'build', title: 'Construire deux salles', test: 'roomsBuilt', target: 2, reward: { research: 12, scrap: 4 } },
  { id: 'mind', title: 'Cognition moyenne de 45', test: 'avgCognition', target: 45, reward: { research: 20 } },
  { id: 'heart', title: 'Confiance moyenne de 55', test: 'avgTrust', target: 55, reward: { credits: 120, stabilizer: 1 } },
  { id: 'nobody', title: 'Aucun mort pendant la saison', test: 'noDeaths', target: 0, reward: { research: 10, credits: 80 } },
  { id: 'culture', title: 'Culture du laboratoire à 5 points', test: 'cultureTotal', target: 5, reward: { research: 18 } },
  { id: 'rich', title: 'Réunir 600 crédits', test: 'credits', target: 600, reward: { stabilizer: 2 } }
];

export const GEN_EVENTS = [
  { id: 'gen_burial', act: 6, art: 'fever', requiresMemorial: true, title: 'Le premier enterrement', body: 'Pour la première fois, la communauté perd l’un des siens. Ils attendent de voir ce que vous faites du corps.', explicit: 'Le corps se défait déjà sur la table, les coutures ouvertes une à une. Les autres regardent les morceaux qu’ils connaissent.', choices: [
    { id: 'bury', label: 'L’enterrer, tous ensemble', text: 'Ils creusent à mains nues. L’un d’eux chante.', effects: { empathy: 3, trust: 4, stress: -4, ethics: 2 } },
    { id: 'reuse', label: 'Récupérer ses modules', text: 'Rien ne se perd. Ils vous regardent démonter leur ami.', effects: { stabilizer: 1, research: 10, trust: -10, fear: 8, ethics: -4 } },
    { id: 'burn', label: 'L’incinérer en silence', text: 'Une fumée grise. Personne ne parle pendant deux jours.', effects: { stress: 6, suspicion: 3 } }
  ]},
  { id: 'gen_culture', act: 6, art: 'old_song', minDay: 10, title: 'Naissance d’une culture', body: 'Les sujets ont inventé un geste de salut : deux doigts sur une couture. Ils le font à chaque fois que l’un d’eux revient.', choices: [
    { id: 'adopt', label: 'Le faire avec eux', text: 'Leurs visages s’éclairent. Vous êtes des leurs, un peu.', effects: { trust: 6, attachment: 4, ethics: 1 }, culture: { empathy: 2 } },
    { id: 'observe', label: 'L’étudier', text: 'Un comportement émergent, documenté au millimètre.', effects: { research: 12 } },
    { id: 'forbid', label: 'L’interdire', text: 'Ils continuent, mais en cachette.', effects: { obedience: 3, trust: -6 }, culture: { obedience: 1 } }
  ]},
  { id: 'gen_runaway', act: 6, art: 'door_test', minDay: 15, requiresMembers: 2, title: 'Une fugue', body: 'Au matin, un lit est vide. La fenêtre de la réserve est forcée.', choices: [
    { id: 'search', label: 'Partir le chercher', text: 'Vous le retrouvez sous un pont, gelé, qui attendait que quelqu’un vienne.', effects: { trust: 8, fatigue: 20, suspicion: 4 } },
    { id: 'wait', label: 'Attendre qu’il revienne', text: 'Il revient trois jours plus tard, avec un chat.', effects: { stress: 6, empathy: 2 } },
    { id: 'lock', label: 'Verrouiller toutes les issues', text: 'Plus personne ne fugue. Plus personne ne chante non plus.', effects: { obedience: 4, trust: -6, stress: 8 } }
  ]},
  { id: 'gen_elder', act: 6, art: 'memory_fragment', minDay: 20, title: 'L’aîné enseigne', body: 'Le plus ancien des sujets a réuni les autres autour de lui. Il leur apprend à nouer un fil de suture.', explicit: 'Le plus ancien recoud la plaie d’un plus jeune, à vif, en lui expliquant chaque point. Le jeune ne crie pas : il apprend.', choices: [
    { id: 'let', label: 'Le laisser faire', text: 'Ils apprennent plus vite de lui que de vous.', effects: { cognition: 2, trust: 3 }, culture: { cognition: 2 } },
    { id: 'help', label: 'Corriger ses gestes', text: 'Il accepte vos corrections, puis les transmet à sa façon.', effects: { cognition: 1, obedience: 1 }, culture: { cognition: 1, obedience: 1 } },
    { id: 'stop', label: 'Reprendre la main', text: 'Il se tait. La transmission s’arrête là.', effects: { obedience: 2, stress: 4 } }
  ]},
  { id: 'gen_aging', act: 6, art: 'mirror', minDay: 60, title: 'La vieillesse', body: 'Les coutures des plus anciens ne se referment plus. Leur peau s’amincit comme du papier.', explicit: 'Les coutures des plus anciens ne tiennent plus ; la peau se détache par lambeaux au moindre frottement, et le NEX suinte noir.', choices: [
    { id: 'graft', label: 'Planifier des greffes secondaires', text: 'Chaque module remplacé emporte un souvenir.', effects: { tissue: 12, cognition: -2, research: 6 } },
    { id: 'accept', label: 'Accepter leur déclin', text: 'Vous leur parlez de la fin. Ils écoutent, calmes.', effects: { stress: -6, trust: 6, ethics: 2 } },
    { id: 'stasis', label: 'Les placer en stase la nuit', text: 'Ils dorment dans le froid et se réveillent un peu moins vieux.', effects: { power: -15, tissue: 5 } }
  ]},
  { id: 'gen_journalist', act: 6, art: 'investigation', minDay: 30, minSuspicion: 35, title: 'Le journaliste', body: 'Une journaliste d’investigation a remonté la piste du Caisson. Elle propose un marché : une interview contre son silence sur l’adresse.', choices: [
    { id: 'interview', label: 'Accepter l’interview anonyme', text: 'Le papier fait la une. Personne ne trouve l’adresse.', effects: { suspicion: -10, ethics: 2, research: 4 } },
    { id: 'bribe', label: 'Payer son silence', text: 'Elle prend l’argent. Elle garde ses notes.', costs: { credits: 200 }, effects: { suspicion: -15 } },
    { id: 'refuse', label: 'Refuser', text: 'L’article sort quand même, sans votre version.', effects: { suspicion: 15 } }
  ]},
  { id: 'gen_festival', act: 6, art: 'gift', minDay: 25, title: 'La fête', body: 'Les sujets ont décoré le laboratoire avec des fils de suture colorés et des étiquettes d’orteil. Ils fêtent un an de communauté.', explicit: 'Les décorations sont faites de chutes : des guirlandes de fils, des étiquettes d’orteil, un crâne de 1996 en centre de table.', choices: [
    { id: 'join', label: 'Faire la fête avec eux', text: 'Vous dansez mal. Ils rient, avec des voix qui ne sont pas les leurs.', effects: { stress: -15, trust: 8, attachment: 4, fatigue: 10 } },
    { id: 'gift', label: 'Leur offrir un vrai cadeau', text: 'Un tourne-disque. Ils l’écoutent jusqu’au matin.', costs: { credits: 60 }, effects: { stress: -10, empathy: 3 } },
    { id: 'work', label: 'Les remettre au travail', text: 'La fête s’arrête. La rancune commence.', effects: { obedience: 3, trust: -5, stress: 6 } }
  ]},
  { id: 'gen_request_end', act: 6, art: 'first_word', minDay: 90, title: 'Un sujet demande à mourir', body: 'Le plus vieux des sujets vous tend un papier : « J’ai assez vécu deux fois. Laissez-moi partir. »', explicit: 'Le plus vieux des sujets vous montre ses mains, qui se décollent aux jointures. « J’ai assez vécu deux fois. Laissez-moi partir. »', choices: [
    { id: 'grant', label: 'Accepter', text: 'Il s’endort entouré des autres. Ils restent jusqu’au matin.', effects: { ethics: 4, trust: 6, stress: 4 }, killOldest: true },
    { id: 'refuse', label: 'Refuser', text: 'Il hoche la tête et ne vous demande plus jamais rien.', effects: { trust: -8, stress: 6 } },
    { id: 'delay', label: 'Lui demander une dernière saison', text: 'Il accepte. Il passe la saison à enseigner.', effects: { cognition: 2, trust: 2 }, culture: { cognition: 2, empathy: 1 } }
  ]}
];

export const GEN_ENDINGS = {
  generations_legacy: { act: 6, title: 'Fin — La lignée', icon: '∞', tone: 'hopeful', text: 'Vous refermez le registre de la communauté. Ce qui a commencé avec une main réanimée est devenu un peuple.' },
  generations_flight: { act: 6, title: 'Fin — La sortie dérobée', icon: '↝', tone: 'ambiguous', text: 'Quand le raid arrive, la communauté est déjà partie par le tunnel. Vous restez pour fermer la porte.' }
};

export const GEN_ENDING_EXPLICIT = {
  generations_legacy: 'Dans l’ossuaire, chaque mort a son étiquette, son nom et ses modules. Les vivants viennent y recoudre leurs souvenirs.',
  generations_flight: 'Les agents ne trouvent que les tables, les bacs et le sang séché. Et vous, assis au milieu, les mains propres pour une fois.'
};

export const GEN_EPILOGUES = {
  generations_legacy: ['Quelqu’un a gravé tous les noms sur la porte du laboratoire.', 'Le vôtre est en bas, en plus petit.'],
  generations_flight: ['Des mois plus tard, une carte postale sans signature : une plage, et des silhouettes cousues dans l’eau.', 'Ils ont vu la mer.']
};

export const GEN_CINEMATIC = { id: 'generations', title: 'Générations', shots: [
  { art: ['core', 'habitatStanding'], kicker: 'APRÈS LA CAMPAGNE', lines: ['La campagne est finie. La vie, non.', 'Un laboratoire, des places vides, et un registre à remplir.'], sfx: 'ambient' },
  { art: ['events', 'gen_elder'], kicker: 'GÉNÉRATIONS', lines: ['Chaque saison dure vingt-huit jours.', 'Les corps vieillissent. Ce qu’ils apprennent, eux, se transmet.'], explicit: ['Chaque saison dure vingt-huit jours.', 'Les corps pourrissent lentement. Ce qu’ils apprennent, eux, se transmet.'], sfx: 'heartbeat' }
]};

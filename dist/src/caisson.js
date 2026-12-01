// Acte V « Le Caisson » — laboratoire LAZARE sous la caserne Valmy (docs/bible/02_STORY.md).
// Convergence des factions, bandes de 1996, réparation de L-7, fins de campagne.

export const CAISSON_RULES = Object.freeze({
  negotiationTime: 2,
  tapeTime: 1.5,
  hermesDailyPressure: 3.5,
  awakeningGrant: 100,
  surgeonMurders: 3
});

export const FACTIONS = {
  hermes: { name: 'Cellule Hermès', leader: 'Commandant Gendre', description: 'Veut récupérer les archives LAZARE et refermer l’affaire.', offer: 'Livrer une partie des archives', effects: { suspicion: -12, research: -8 }, standing: 15 },
  asclepios: { name: 'Fondation Asclépios', leader: 'Victor Anselme', description: 'Veut industrialiser le NEX pour sa clientèle privée.', offer: 'Vendre des données', effects: { credits: 220, stabilizer: 1, ethics: -4, suspicion: 3 }, standing: 15 },
  watchers: { name: 'Les Veilleurs', leader: 'Sœur Agathe', description: 'Veulent rendre les corps et les noms aux familles.', offer: 'Rendre une identité', effects: { ethics: 4, suspicion: -1, trust: 3, nutrients: 1, hydrationPacks: 1 }, standing: 15, requiresEthics: -10 },
  revenants: { name: 'Les Revenants libres', leader: 'Lazarus', description: 'Veulent une place dans le monde pour ceux qui reviennent.', offer: 'Partager vos soins', effects: { stabilizer: -1, empathy: 3, trust: 4 }, standing: 18, requiresFlag: 'revenantsExist' }
};

export const TAPES = [
  { id: 'tape1', title: 'Bande 1 — 14 mars 1996', text: 'Une voix rauque : « Est-ce que je suis quelqu’un ? » Puis la voix d’une jeune Ilse Halden : « Tu es le sujet L-7. »', explicit: 'On voit la table : un corps cousu de fil noir, la cage thoracique encore ouverte. Il parle quand même.', effects: { research: 4, cognition: 2 } },
  { id: 'tape2', title: 'Bande 2 — 19 mars 1996', text: 'L-7 récite un matricule militaire. Celui du sergent Karl Wendt, mort en manœuvre deux semaines plus tôt.', effects: { research: 4, cognition: 1, empathy: 2 } },
  { id: 'tape3', title: 'Bande 3 — 27 mars 1996', text: 'L-7 demande une photo de sa fille, Anna. Personne ne lui répond.', explicit: 'Il gratte la couture de son crâne jusqu’à ce qu’un technicien l’attache. Sur la bande, on l’entend pleurer sous le bâillon.', effects: { empathy: 3, stress: 4 } },
  { id: 'tape4', title: 'Bande 4 — 12 avril 1996', text: 'Le technicien Marc Ferral s’approche trop près. Un cri, une chute. « C’était un accident. Il a crié, j’ai eu peur. »', explicit: 'Le technicien tombe, la nuque brisée contre le caisson. L-7 le tient dans ses bras en répétant « pardon » jusqu’à la fin de la bande.', effects: { research: 6, stress: 6, trust: 2 } },
  { id: 'tape5', title: 'Bande 5 — 15 avril 1996', text: 'Ilse Halden, seule : « On ferme. Mettez-le en stase. On ne détruit rien. Un jour, quelqu’un saura quoi faire de lui. »', effects: { research: 5, cognition: 2, ethics: 1 } }
];

export const CAISSON_EVENTS = [
  { id: 'l7_speaks', act: 5, art: 'first_word', minDay: 2, title: 'L-7 parle', body: 'Entre deux grésillements du haut-parleur, la voix de 1996 et celle d’aujourd’hui se superposent : « Combien de temps j’ai dormi ? »', explicit: 'Sa mâchoire, tenue par du fil de fer, claque à chaque syllabe. « Combien de temps j’ai dormi ? »', choices: [
    { id: 'truth', label: '« Trente-cinq ans. »', text: 'Il compte sur ses doigts, s’arrête, recommence. « Anna a quarante ans, alors. »', effects: { cognition: 3, stress: 8, trust: 4, ethics: 1 } },
    { id: 'soft', label: '« Longtemps. Tu es en sécurité. »', text: 'Il hoche la tête. Il ne vous croit qu’à moitié.', effects: { stress: -4, trust: 2 } },
    { id: 'silence', label: 'Noter sa réaction', text: 'Il attend une réponse qui ne vient pas, comme en 1996.', effects: { research: 6, trust: -4 } }
  ]},
  { id: 'gendre_alone', act: 5, art: 'investigation', minDay: 4, title: 'Gendre, seul, sans arme', body: 'Le Commandant Gendre descend l’escalier de service, les mains visibles. « J’ai porté le cercueil de Marc Ferral. Je veux voir celui qui l’a tué. »', choices: [
    { id: 'show', label: 'Le laisser voir L-7', text: 'Gendre reste longtemps devant le caisson. « Il a l’air plus vieux que moi. » Il repart sans rien dire.', effects: { suspicion: -6, ethics: 2 }, relation: { hermes: 15 } },
    { id: 'tapes', label: 'Lui faire écouter la bande 4', text: '« C’était un accident », répète-t-il après la bande. Sa voix tremble.', effects: { suspicion: -10 }, relation: { hermes: 25 }, requiresFlag: 'tape4' },
    { id: 'refuse', label: 'Le renvoyer', text: '« Alors je reviendrai avec d’autres. »', effects: { suspicion: 12 }, relation: { hermes: -20 } }
  ]},
  { id: 'asclepios_offer', act: 5, art: 'old_song', minDay: 5, title: 'L’offre d’Asclépios', body: 'Victor Anselme pose une mallette sur la paillasse. « Le protocole, L-7 et vos archives. Vous ne travaillerez plus jamais dans un sous-sol. »', choices: [
    { id: 'accept', label: 'Accepter une avance', text: 'La mallette est lourde. Anselme sourit comme on signe un contrat.', effects: { credits: 400, ethics: -6 }, relation: { asclepios: 30 } },
    { id: 'stall', label: 'Gagner du temps', text: '« Prenez votre temps, docteur. Nous, nous en avons. »', effects: { suspicion: 2 }, relation: { asclepios: 5 } },
    { id: 'refuse', label: 'Refuser', text: 'Il referme la mallette. « Vous le regretterez, et lui aussi. »', effects: { ethics: 3 }, relation: { asclepios: -25 } }
  ]},
  { id: 'watchers_gate', act: 5, art: 'neighbor', minDay: 6, title: 'Les Veilleurs au portail', body: 'Une vingtaine de personnes, des bougies, des photos de disparus. Sœur Agathe frappe au grillage de la caserne.', choices: [
    { id: 'open', label: 'Aller leur parler', text: 'Vous reconnaissez trois visages sur les photos. Vous le dites. Agathe vous prend la main.', effects: { ethics: 4, suspicion: 4, stress: 3 }, relation: { watchers: 25 } },
    { id: 'names', label: 'Leur faire passer une liste de noms', text: 'Une liste anonyme, glissée dans le grillage. Quelqu’un se met à pleurer.', effects: { ethics: 3, suspicion: -2 }, relation: { watchers: 15 } },
    { id: 'ignore', label: 'Les ignorer', text: 'Les bougies brûlent jusqu’au matin.', effects: { suspicion: 3 }, relation: { watchers: -10 } }
  ]},
  { id: 'wendt_family', act: 5, art: 'old_song', minDay: 8, requires: { cognition: 30 }, title: 'Le sergent Wendt', body: 'Les archives donnent une adresse : Anna Wendt, 40 ans, institutrice à Varenne. L-7 vous regarde lire.', explicit: 'Les archives donnent une adresse et une photo d’autopsie de 1996 : le visage de Karl Wendt, avant qu’on le découpe. L-7 vous regarde lire.', choices: [
    { id: 'letter', label: 'Lui écrire une lettre pour sa fille', text: 'Il dicte trois lignes, efface, recommence. La lettre fait une page. Il la signe « Papa ».', effects: { empathy: 5, trust: 6, stress: -4, ethics: 2 } },
    { id: 'visit', label: 'Organiser une rencontre', text: 'Anna vient, de nuit. Elle reconnaît la façon dont il tient sa tasse. Elle reste deux heures.', effects: { empathy: 6, trust: 8, suspicion: 8, ethics: 3 }, relation: { watchers: 10 } },
    { id: 'hide', label: 'Cacher l’adresse', text: 'Il sait que vous savez. Il ne vous le pardonnera pas.', effects: { trust: -10, stress: 6, obedience: 2 } }
  ]},
  { id: 'caisson_night', act: 5, art: 'final_audit', minDay: 13, once: true, title: 'La Nuit du Caisson', body: 'Hermès encercle la caserne. Asclépios a un camion au portail. Les Veilleurs chantent derrière le grillage. Sous le pont, les Revenants attendent un signal. L-7 vous regarde : « À qui tu me donnes ? »', explicit: 'Les projecteurs d’Hermès traversent les soupiraux. Dans le caisson, le liquide ambré a viré au brun. L-7 arrache sa perfusion : « À qui tu me donnes ? »', choices: [
    { id: 'open_gates', label: 'Ouvrir les portes à tout le monde', text: 'Les Veilleurs entrent les premiers, puis Gendre, puis les caméras. Il n’y a plus de secret.', effects: { ethics: 6, suspicion: 10 }, relation: { watchers: 20, hermes: 10 } },
    { id: 'revenants_signal', label: 'Envoyer le signal aux Revenants', text: 'Une lampe allumée trois fois. Sous le pont, six silhouettes se mettent en marche.', effects: { trust: 8 }, relation: { revenants: 25 }, requiresFlag: 'revenantsExist' },
    { id: 'asclepios_truck', label: 'Charger le camion d’Asclépios', text: 'L-7 monte sans résister. Il vous regarde jusqu’à ce que les portes se ferment.', effects: { credits: 300, ethics: -8, trust: -15 }, relation: { asclepios: 30 } }
  ]}
];

export const CAISSON_TOPICS = [
  { id: 'anselme_pitch', npc: 'anselme', act: 5, title: 'Victor Anselme', requires: { minDay: 3 }, nodes: {
    start: { line: { gestural: '« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »', fragments: '« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »', speech: '« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »' }, replies: [
      { id: 'agree', text: '« Combien ? »', relation: { asclepios: 12 }, effects: { ethics: -2 }, close: 'Il écrit un chiffre sur une carte de visite. Il y a beaucoup de zéros.' },
      { id: 'challenge', text: '« Et les donneurs ? Qui paie pour eux ? »', relation: { asclepios: -6 }, effects: { ethics: 2 }, close: '« Les morts ne paient pas, docteur. C’est ce qui les rend si pratiques. »' }
    ]}
  }},
  { id: 'agathe_names', npc: 'agathe', act: 5, title: 'Sœur Agathe', requires: { minDay: 4 }, nodes: {
    start: { line: { gestural: '« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »', fragments: '« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »', speech: '« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »' }, explicit: '« Je ne vous demande pas de vous rendre. Je vous demande les noms. Une mère a reconnu la main de son fils sur une vidéo. Elle a le droit de savoir. »', replies: [
      { id: 'give', text: 'Lui donner les noms que vous connaissez.', relation: { watchers: 18 }, effects: { ethics: 3, suspicion: 3 }, close: 'Elle les lit à voix basse, un par un, comme une prière.' },
      { id: 'later', text: '« Après. Quand il sera en sécurité. »', relation: { watchers: 4 }, close: '« Après, c’est souvent jamais. Mais je vous crois. »' }
    ]}
  }},
  { id: 'gendre_deal', npc: 'gendre', act: 5, title: 'Le marché de Gendre', requires: { minDay: 7 }, requiresRelation: { hermes: 10 }, nodes: {
    start: { line: { gestural: '« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »', fragments: '« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »', speech: '« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »' }, replies: [
      { id: 'deal', text: 'Accepter pour vous seul.', relation: { hermes: 20 }, effects: { suspicion: -15, trust: -8, ethics: -2 }, close: 'Il range les bandes dans une sacoche. L-7 a tout entendu.' },
      { id: 'both', text: '« Lui aussi, ou rien. »', relation: { hermes: 5 }, effects: { trust: 5 }, close: '« Je ferai ce que je peux. Ce n’est pas beaucoup. »' }
    ]}
  }}
];

export const CAMPAIGN_ENDINGS = {
  campaign_registry: { act: 5, title: 'Fin de campagne — Le Registre des noms', icon: '◡', tone: 'hopeful', text: 'Les corps sont rendus et nommés. Les revenants vivants témoignent devant les caméras. Le NEX devient une affaire de droits, pas de laboratoires.' },
  campaign_city: { act: 5, title: 'Fin de campagne — La Cité dessous', icon: '∞', tone: 'hopeful', text: 'Sous Varenne, dans les anciens collecteurs, une communauté de revenants s’organise. Vous êtes leur médecin, et leur gardien.' },
  campaign_asclepios: { act: 5, title: 'Fin de campagne — Asclépios', icon: '◈', tone: 'dark', text: 'Des cliniques de luxe ouvrent à Genève et à Dubaï. Les riches achètent des corps. Vous êtes directeur scientifique, et vous ne descendez plus jamais dans un sous-sol.' },
  campaign_halden: { act: 5, title: 'Fin de campagne — Halden renaît', icon: '◎', tone: 'ambiguous', text: 'Ilse Halden vit dans un corps composite et dirige le Caisson. Le monde ne sait rien. Elle vous appelle « mon fils ».' },
  campaign_valmy: { act: 5, title: 'Fin de campagne — Opération Valmy', icon: '!', tone: 'tragic', text: 'Hermès rase le Caisson. L-7 brûle avec ses bandes. Vous disparaissez dans un centre « hors registre ».' },
  campaign_l7: { act: 5, title: 'Fin de campagne — L-7', icon: '☼', tone: 'hopeful', text: 'Après trente-cinq ans, le premier revenant meurt dans la dignité, la main de sa fille dans la sienne, en entendant enfin son nom : Karl.' },
  campaign_surgeon: { act: 5, title: 'Fin de campagne — Le Chirurgien', icon: '✂', tone: 'dark', text: 'Vous êtes devenu ce que vous craigniez. Le dernier chapitre est écrit du point de vue d’un sujet, penché sur votre table, un scalpel à la main.' }
};

export const CAMPAIGN_ENDING_EXPLICIT = {
  campaign_registry: 'Dans un gymnase, des tables, des draps, des noms sur des étiquettes. Les familles soulèvent les draps une par une, et certaines reconnaissent une main, un tatouage, une cicatrice.',
  campaign_city: 'Dans les collecteurs, vous recousez à la lampe torche, sur des tables de fortune ; l’eau sale coule entre les pieds de vos patients.',
  campaign_asclepios: 'Dans les sous-sols de la clinique, des rangées de corps sans tête attendent leurs clients, sous perfusion, étiquetés par groupe sanguin.',
  campaign_halden: 'Ilse vous montre ses nouvelles mains, celles de L-7, avec les coutures de 1996. Elle rit en les faisant craquer.',
  campaign_valmy: 'Le lance-flammes vide le caisson. Le corps de L-7 se tord dans le liquide ambré qui bout, et vous devez regarder.',
  campaign_l7: 'Quand son cœur s’arrête, les fils de fer de sa mâchoire se relâchent. Pour la première fois, il sourit.',
  campaign_surgeon: 'Le sujet vous ouvre de la gorge au pubis, avec vos propres gestes, votre propre précision. Il note tout. Il a appris de vous.'
};

export const CAMPAIGN_EPILOGUES = {
  campaign_registry: ['Une commission parlementaire porte le nom de Lucas Ferrand.', 'Mme Ferrand vient, chaque année, déposer des fleurs au Caisson.'],
  campaign_city: ['On entend parfois chanter, la nuit, sous les grilles de la ville.', 'Les passants pensent à des enfants.'],
  campaign_asclepios: ['Votre nom est sur une plaque dorée, dans un hall immaculé.', 'Personne ne demande d’où viennent les corps.'],
  campaign_halden: ['Elle vous offre un bureau au-dessus du Caisson.', 'Par la fenêtre, on voit la caserne, et la ville qui ne sait rien.'],
  campaign_valmy: ['Le dossier est classé secret défense.', 'Il n’existe aucune trace de vous, sauf dans une bande que Gendre a gardée.'],
  campaign_l7: ['Anna dépose une photo dans le caisson vide.', 'Le premier revenant est enterré sous son vrai nom.'],
  campaign_surgeon: ['La table est propre, les instruments rangés.', 'Le cycle recommence.']
};

export const ACT5_CINEMATIC = { id: 'act5', title: 'Acte V — Le Caisson', shots: [
  { art: ['missions', 'substation'], kicker: 'CASERNE VALMY // 02:10', lines: ['La caserne Valmy, murée depuis 1997.', 'Un passage dans le grillage.'], sfx: 'ambient' },
  { art: ['missions', 'basement'], kicker: '', lines: ['L’escalier de service sent l’eau stagnante.'], sfx: 'ambient' },
  { art: ['missions', 'relay'], kicker: 'LABORATOIRE LAZARE', lines: ['Des écrans cathodiques se rallument un par un.'], sfx: 'click' },
  { art: ['events', 'memory_fragment'], kicker: 'CAISSON N° 7', lines: ['Une silhouette dans le liquide ambré.'], explicit: ['Une silhouette à moitié décomposée dans le liquide ambré, la mâchoire tenue par du fil de fer.'], sfx: 'heartbeat' },
  { art: ['missions', 'relay'], kicker: '', lines: ['Un haut-parleur grésille : « … est-ce que je suis quelqu’un ? »'], sfx: 'warning' },
  { art: ['effects', 'awakening'], kicker: 'MONITEUR', lines: ['SUJET L-7 — ACTIF — 12 847 JOURS.'], sfx: 'warning' }
]};

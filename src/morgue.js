// Acte III « La Morgue » — CHU Saint-Aubert, la nuit (docs/bible/02_STORY.md, 04_SYSTEMS.md §4).
// Système « Surface » : plan de l'hôpital, rondes horaires, déguisements, détection.
// Les rondes déterminent les positions des sprites sur le plan du CHU.

export const MORGUE_RULES = Object.freeze({
  alertPerDetection: 30,
  alertDailyDecay: 20,
  incidentThreshold: 100,
  incidentSuspicion: 15,
  detectionSuspicion: 6,
  dailySuspicion: 1,
  subjectDetection: 15,
  subjectLootBonus: 1.4,
  disguiseWear: 20,
  awakeningGrant: 150
});

export const ROOMS = [
  { id: 'morgue', label: 'Chambre mortuaire', x: 60, y: 160, links: ['corridor'], base: true, description: 'Votre laboratoire : quarante-huit tiroirs, dont onze non réclamés.', explicit: 'Votre laboratoire : quarante-huit tiroirs, l’odeur de formol, et les sacs que vous n’avez pas encore rendus.' },
  { id: 'corridor', label: 'Couloir B', x: 200, y: 160, links: ['morgue', 'chapel', 'laundry', 'pharmacy', 'dock'], description: 'Veilleuses vertes, chariots abandonnés. Tout le monde y passe.', loot: { scrap: [0, 1], nutrients: [0, 1] }, risk: 18 },
  { id: 'chapel', label: 'Chapelle', x: 200, y: 60, links: ['corridor', 'palliative'], description: 'Les familles y veillent. On y laisse des objets pour les morts.', explicit: 'Un cercueil ouvert attend la levée du corps ; la famille a laissé une photo sur la poitrine.', loot: { memoryMedia: [0, 1], credits: [5, 25] }, risk: 10 },
  { id: 'laundry', label: 'Buanderie', x: 340, y: 260, links: ['corridor', 'dock'], description: 'Blouses, uniformes d’entretien, draps. De quoi passer inaperçu.', loot: { antiseptic: [0, 1] }, risk: 10, disguises: ['blouse', 'uniform'] },
  { id: 'pharmacy', label: 'Pharmacie centrale', x: 340, y: 160, links: ['corridor', 'archives', 'palliative'], description: 'Antiseptiques, sédatifs, et parfois des stabilisants détournés.', loot: { antiseptic: [0, 2], sedative: [0, 1], stabilizer: [0, 1] }, risk: 26 },
  { id: 'archives', label: 'Archives médicales', x: 480, y: 160, links: ['pharmacy', 'roof'], description: 'Dossiers des décès non réclamés : de quoi identifier vos donneurs.', loot: { research: [4, 8], memoryMedia: [0, 1] }, risk: 16 },
  { id: 'palliative', label: 'Soins palliatifs', x: 340, y: 60, links: ['chapel', 'pharmacy'], description: 'Un service silencieux. Des poches d’hydratation, et des patients qui ne dorment pas.', explicit: 'Un patient vous regarde passer avec un sac mortuaire vide sous le bras. Il ne dit rien. Il sait.', loot: { hydrationPacks: [1, 2], nutrients: [0, 1] }, risk: 20 },
  { id: 'dock', label: 'Quai de livraison', x: 340, y: 340, links: ['corridor', 'laundry'], description: 'Les livraisons de nuit : vivres, pièces, et le coursier de Vasquez.', loot: { nutrients: [1, 2], scrap: [0, 2], wiring: [0, 1], credits: [0, 20] }, risk: 22 },
  { id: 'roof', label: 'Toit technique', x: 600, y: 160, links: ['archives'], description: 'La seule sortie que personne ne surveille. Le vent, la ville, et le vide.', loot: { wiring: [0, 2], scrap: [0, 1], hydrationPacks: [0, 1] }, risk: 12 }
];

// Rondes : [heure de début, salle]. La position vaut jusqu'au créneau suivant (cycle de 24 h).
export const GUARDS = [
  { id: 'night_guard', name: 'Agent de sécurité', route: [[0, 'corridor'], [2, 'pharmacy'], [3, 'archives'], [5, 'dock'], [7, 'corridor'], [12, 'dock'], [18, 'corridor'], [22, 'pharmacy']] },
  { id: 'nurse', name: 'Infirmière de nuit', route: [[0, 'palliative'], [1, 'pharmacy'], [2, 'palliative'], [4, 'chapel'], [5, 'palliative'], [8, 'pharmacy'], [20, 'palliative']] },
  { id: 'sorel', name: 'Dr Nadia Sorel', route: [[0, 'archives'], [3, 'morgue'], [4, 'corridor'], [6, 'archives'], [9, 'morgue'], [11, 'archives'], [23, 'morgue']] }
];

export const SURFACE_OUTFITS = {
  anonyme: 'Tenue du laboratoire',
  subject_hoodie: 'Sweat à capuche',
  subject_coat: 'Manteau et écharpe',
  subject_uniform: 'Tenue d’entretien avec chariot'
};

export const DISGUISES = {
  blouse: { label: 'Blouse de médecin', factor: 0.6, description: 'Un médecin dans un couloir n’étonne personne.' },
  uniform: { label: 'Uniforme d’entretien', factor: 0.5, description: 'Personne ne regarde ceux qui nettoient.' }
};

export const MORGUE_EVENTS = [
  { id: 'night_round', act: 3, art: 'night_noise', minDay: 2, title: 'La ronde de trois heures', body: 'Une lampe torche balaie la porte vitrée de la chambre mortuaire. Le sujet est debout entre deux tiroirs ouverts.', explicit: 'Une lampe torche balaie la porte vitrée. Le sujet est debout entre deux tiroirs ouverts, un sac mortuaire déchiré à ses pieds.', choices: [
    { id: 'drawer', label: 'Le cacher dans un tiroir', text: 'Il entre dans le froid sans protester. Vous refermez. Il frappe une fois, doucement.', effects: { suspicion: -4, fear: 6, trust: -3, stress: 6 } },
    { id: 'sheet', label: 'Le coucher sous un drap', text: 'Un corps de plus sur un brancard. Il retient sa respiration plus longtemps que vous ne l’auriez cru possible.', effects: { obedience: 2, stress: 4 } },
    { id: 'talk', label: 'Sortir parler au gardien', text: 'Vous parlez d’une levée de corps tardive. Il hausse les épaules, mais note l’heure.', effects: { suspicion: 4, trust: 2 } }
  ]},
  { id: 'grieving_family', act: 3, art: 'neighbor', minDay: 3, title: 'La famille en larmes', body: 'Une femme demande à voir son frère, mort mardi. Le tiroir 22 est vide : son bras gauche est sur votre sujet.', explicit: 'Une femme demande à voir son frère, mort mardi. Le tiroir 22 contient ce qui reste de lui, sans le bras gauche, que porte votre sujet.', choices: [
    { id: 'lie', label: 'Dire que le corps a été transféré', text: 'Elle signe un formulaire sans le lire. Vous gardez le stylo dans votre poche toute la nuit.', effects: { suspicion: 2, ethics: -2 } },
    { id: 'show', label: 'Lui montrer le corps, apprêté', text: 'Vous drapez le corps pour cacher l’absence. Elle pleure, lui parle, et repart apaisée.', effects: { ethics: 1, stress: 3, research: 2 } },
    { id: 'subject', label: 'Laisser le sujet la voir de loin', text: 'Il la regarde à travers la vitre. Sa main gauche se lève toute seule, comme pour saluer.', effects: { empathy: 4, cognition: 2, stress: 8, suspicion: 4, ethics: 1 } }
  ]},
  { id: 'sorel_drawer', act: 3, art: 'investigation', minDay: 4, title: 'Sorel ouvre le tiroir', body: 'Le Dr Sorel tire le tiroir 31. Vide. « Il y avait un homme dedans hier. Vous savez où il est ? »', choices: [
    { id: 'truth', label: '« Il est vivant, Nadia. »', text: 'Elle reste longtemps immobile. Puis : « Montrez-moi. » Elle ne prévient personne. Pas encore.', effects: { suspicion: 3, ethics: 2 }, relation: { sorel: 15 } },
    { id: 'cover', label: '« Une erreur de registre. »', text: 'Elle vérifie le registre devant vous. L’erreur est trop propre pour être vraie.', effects: { suspicion: 6 }, relation: { sorel: -8 } },
    { id: 'threat', label: '« Aidez-moi, ou je dis que c’est vous. »', text: 'Son visage se décompose. Elle signera ce qu’il faudra. Elle ne vous le pardonnera jamais.', effects: { suspicion: -6, ethics: -4 }, relation: { sorel: -30 } }
  ]},
  { id: 'residual_waking', act: 3, art: 'fever', minDay: 5, title: 'Un corps se réveille', body: 'Dans le tiroir 9, un corps non réclamé bouge les doigts. Les traces de NEX que vous avez laissées dans le système de froid ont suffi.', explicit: 'Dans le tiroir 9, un corps non réclamé ouvre la mâchoire et la referme, encore et encore. Les traces de NEX dans le système de froid ont suffi à réveiller des nerfs morts.', choices: [
    { id: 'end', label: 'Arrêter ce réveil', text: 'Vous coupez le circuit et attendez que les doigts s’immobilisent. Le sujet a tout regardé.', effects: { stress: 6, trust: -2, ethics: 1 } },
    { id: 'study', label: 'Observer et mesurer', text: 'Vingt minutes de données exceptionnelles. Le sujet tape contre la vitre pour que vous arrêtiez.', effects: { research: 12, stress: 8, trust: -4, ethics: -2 } },
    { id: 'subject_calm', label: 'Laisser le sujet tenir sa main', text: 'Le sujet prend la main froide jusqu’à ce qu’elle s’arrête. Il ne lâche qu’après.', effects: { empathy: 4, attachment: 3, stress: 4, ethics: 2 } }
  ]},
  { id: 'curious_intern', act: 3, art: 'memory_fragment', minDay: 6, minSuspicion: 20, title: 'L’interne curieux', body: 'Un interne vous a vu sortir de la pharmacie avec un sac. Il pose des questions faussement anodines à la cafétéria.', choices: [
    { id: 'friend', label: 'Lui offrir un café et une histoire', text: 'Une histoire de protocole de conservation. Il est impressionné, et un peu jaloux.', costs: { credits: 15 }, effects: { suspicion: -6 } },
    { id: 'report', label: 'Le signaler pour vol à votre place', text: 'Il est suspendu. Personne ne le croira plus.', effects: { suspicion: -10, ethics: -4 } },
    { id: 'ignore', label: 'Ne rien faire', text: 'Il continue de poser ses questions.', effects: { suspicion: 6 } }
  ]},
  { id: 'badge_revoked', act: 3, art: 'final_audit', minDay: 9, minSuspicion: 45, once: true, title: 'Le badge révoqué', body: 'Votre badge clignote rouge au portique. La sécurité a ouvert une enquête interne.', choices: [
    { id: 'sorel_badge', label: 'Utiliser le badge du Dr Sorel', text: 'Elle vous l’a laissé « par erreur ». Si elle tombe, elle tombe avec vous.', effects: { suspicion: -12 }, relation: { sorel: 5 }, requiresRelation: { sorel: 20 } },
    { id: 'roof_route', label: 'Passer désormais par le toit', text: 'Plus long, plus froid, plus discret.', effects: { suspicion: -6, fatigue: 10, mobility: 1 } },
    { id: 'forge', label: 'Fabriquer un faux badge', text: 'Du câblage, une imprimante et deux heures de travail.', costs: { wiring: 2 }, effects: { suspicion: -9 } }
  ]}
];

export const MORGUE_TOPICS = [
  { id: 'sorel_unclaimed', npc: 'sorel', act: 3, title: 'Le Dr Sorel au café', requires: { minDay: 2 }, nodes: {
    start: { line: { gestural: '« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »', fragments: '« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »', speech: '« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »' }, replies: [
      { id: 'listen', text: 'Écouter, sans rien promettre.', effects: { stress: -2 }, relation: { sorel: 6 }, next: 'names' },
      { id: 'cynic', text: '« Au moins, ils servent à quelque chose. »', effects: { ethics: -2 }, relation: { sorel: -10 }, close: 'Elle pose son gobelet et s’en va sans finir sa phrase.' },
      { id: 'deflect', text: 'Parler d’autre chose.', relation: { sorel: -1 }, close: 'Vous parlez des gardes, des plannings, du distributeur en panne. Elle n’est pas dupe.' }
    ]},
    names: { line: { gestural: '« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »', fragments: '« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »', speech: '« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »' }, explicit: '« Un tatouage, une alliance, un plombage en or. Le reste, on le brûle. Je ne veux pas qu’on oublie qu’ils avaient des dents. »', replies: [
      { id: 'notebook', text: 'Lui demander de voir le carnet.', effects: { research: 4, ethics: 1 }, relation: { sorel: 8 }, close: 'Elle vous le tend. Trois de vos donneurs y sont. Vous ne dites rien.' },
      { id: 'thanks', text: '« Quelqu’un devrait le faire. Merci. »', relation: { sorel: 5 }, close: 'Elle sourit pour la première fois depuis que vous la connaissez.' }
    ]}
  }},
  { id: 'sorel_sees', npc: 'sorel', act: 3, title: 'Sorel a vu le sujet', requires: { minDay: 6 }, requiresRelation: { sorel: 15 }, nodes: {
    start: { line: { gestural: '« Je l’ai vu. Le 31. Il m’a regardée. Dites-moi que je suis folle. »', fragments: '« Je l’ai vu. Le 31. Il m’a regardée. Dites-moi que je suis folle. »', speech: '« Je l’ai vu. Le 31. Il m’a regardée. Dites-moi que je suis folle. »' }, explicit: '« Je l’ai vu. Le 31. Avec les coutures que j’ai faites moi-même à l’autopsie. Il m’a regardée. »', replies: [
      { id: 'introduce', text: 'Lui présenter le sujet.', effects: { trust: 3, stress: 6, suspicion: 2, ethics: 2 }, relation: { sorel: 18 }, close: 'Elle s’agenouille devant lui et lui prend le pouls par réflexe. Il se laisse faire. Elle pleure.' },
      { id: 'deny', text: '« Vous êtes épuisée, Nadia. »', relation: { sorel: -15 }, effects: { suspicion: 5 }, close: 'Elle recule. Elle va chercher des preuves, maintenant.' }
    ]}
  }},
  { id: 'gendre_visit', npc: 'gendre', act: 3, title: 'Un visiteur poli', requires: { minDay: 8, suspicion: 35 }, nodes: {
    start: { line: { gestural: '« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »', fragments: '« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »', speech: '« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »' }, replies: [
      { id: 'calm', text: 'Répondre calmement, sans rien donner.', effects: { suspicion: -4 }, relation: { gendre: 2 }, next: 'lazare' },
      { id: 'lawyer', text: '« Je ne parle qu’en présence d’un avocat. »', effects: { suspicion: 6 }, relation: { gendre: -4 }, close: '« Bien sûr. » Il sourit et laisse sa carte sur le tiroir 31.' }
    ]},
    lazare: { line: { gestural: '« Le Projet LAZARE a coûté la vie à un technicien en 1996. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »', fragments: '« Le Projet LAZARE a coûté la vie à un technicien en 1996. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »', speech: '« Le Projet LAZARE a coûté la vie à un technicien en 1996. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »' }, replies: [
      { id: 'orpheus', text: 'Lui parler d’ORPHÉE.', effects: { suspicion: -8, research: -4 }, relation: { gendre: 10 }, close: 'Il note un seul mot dans son carnet. « Merci, docteur. Vous venez de gagner du temps. »' },
      { id: 'silence', text: 'Ne rien dire de plus.', relation: { gendre: -2 }, close: 'Il part. Sa voiture reste garée devant l’hôpital jusqu’au matin.' }
    ]}
  }},
  { id: 'lazarus_returns', npc: 'lazarus', act: 3, title: 'Une silhouette sur le quai', requires: { minDay: 5 }, requiresFlag: 'lazarusAlly', nodes: {
    start: { line: { gestural: 'Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus.', fragments: 'Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus.', speech: 'Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus.' }, explicit: 'Lazarus vous attend sur le quai. Ses coutures du cou ont été refaites, maladroitement, par quelqu’un d’autre que vous.', replies: [
      { id: 'ally', text: '« Aide-moi. Il y en a un autre, maintenant. »', effects: { trust: 4, stress: -4, research: 4 }, relation: { lazarus: 15 }, close: '« Je sais. Nous sommes plusieurs, dehors. » Il vous laisse une adresse, sous le pont de la Lys.' },
      { id: 'away', text: '« Tu ne devrais pas être ici. »', relation: { lazarus: -6 }, close: 'Il hoche la tête et disparaît entre les camions. Il reviendra.' }
    ]}
  }}
];

export const MORGUE_ENDINGS = {
  morgue_named: { act: 3, title: 'Fin — Les Noms rendus', icon: '◡', tone: 'hopeful', text: 'Vous rendez à chaque tiroir un nom, et au sujet le droit de les porter. Le carnet du Dr Sorel devient un registre public.' },
  morgue_accomplice: { act: 3, title: 'Fin — La Complice', icon: '∞', tone: 'ambiguous', text: 'Nadia Sorel signe désormais les certificats en connaissance de cause. Vous êtes deux à porter ce secret, et le sujet a deux gardiens.' },
  morgue_drawer: { act: 3, title: 'Fin — Le Tiroir', icon: '▤', tone: 'dark', text: 'Le sujet vit dans le tiroir 31, sorti la nuit, rangé le jour. Il est votre meilleure donnée et votre pire secret.' },
  morgue_roof: { act: 3, title: 'Fin — Par les toits', icon: '↝', tone: 'ambiguous', text: 'Une nuit, il monte sur le toit technique et ne redescend pas. On retrouve une blouse pliée près du garde-corps.' },
  morgue_revenants: { act: 3, title: 'Fin — Les Revenants', icon: '◎', tone: 'hopeful', text: 'Lazarus vient le chercher. Sous le pont de la Lys, ils sont six à l’attendre. Vous n’êtes plus le seul à décider de ce qu’ils deviennent.' },
  morgue_denounced: { act: 3, title: 'Fin — La Légiste parle', icon: '!', tone: 'tragic', text: 'Le Dr Sorel a tout raconté. La sécurité trouve le tiroir 31 ouvert, le sujet assis à l’intérieur, qui vous attendait.' }
};

export const MORGUE_ENDING_EXPLICIT = {
  morgue_named: 'Vous rendez les corps un par un, recousus, apprêtés, avec leurs noms. Le sujet porte sur lui ce qui ne peut pas être rendu.',
  morgue_accomplice: 'Elle refait ses coutures avec ses propres instruments d’autopsie, la nuit, en lui parlant comme à un patient vivant.',
  morgue_drawer: 'Le jour, il dort dans le tiroir réfrigéré ; sa peau marbre de froid, ses ongles noircissent. La nuit, vous le dégelez sur la table.',
  morgue_roof: 'On retrouve, près du garde-corps, une blouse pliée et deux doigts arrachés à la grille. Rien en bas.',
  morgue_revenants: 'Sous le pont, six corps cousus de toutes les teintes. L’un d’eux porte encore une étiquette d’orteil.',
  morgue_denounced: 'La sécurité le sort du tiroir à la barre à mine. Une couture du ventre lâche sur le carrelage, devant elle.'
};

export const MORGUE_EPILOGUES = {
  morgue_named: ['Une femme dépose des fleurs devant le tiroir 22.', 'Le sujet les regarde longtemps. Son bras gauche tremble.'],
  morgue_accomplice: ['Deux tasses sur la paillasse, chaque nuit à trois heures.', 'Elle ne parle jamais de vous comme d’un criminel. Pas devant lui.'],
  morgue_drawer: ['Le tiroir 31 est le seul qui reste fermé à clé.', 'Parfois, la nuit, on entend frapper doucement de l’intérieur.'],
  morgue_roof: ['Le vent fait claquer la porte du toit.', 'Vous laissez la blouse là où elle est.'],
  morgue_revenants: ['Lazarus vous fait un signe depuis l’autre rive.', 'Pour la première fois, vous êtes celui qu’on observe.'],
  morgue_denounced: ['Les néons du couloir B se rallument un par un.', 'Il ne résiste pas. Il vous cherche du regard.']
};

export const MORGUE_CONSEQUENCES = {
  morgue_named: 'Les Veilleurs deviennent vos alliés : les familles vous aideront à l’acte IV.',
  morgue_accomplice: 'Le Dr Sorel vous suivra à l’acte IV avec ses instruments.',
  morgue_drawer: 'Vos données sont uniques. Asclépios vous propose la ferme de l’acte IV.',
  morgue_roof: 'Un revenant de plus dans Varenne. Hermès élargit son enquête.',
  morgue_revenants: 'Les Revenants libres existent. Ils pèseront sur la fin de la campagne.',
  morgue_denounced: 'Votre nom est dans le rapport Hermès : départ de l’acte IV sous forte pression.'
};

export const ACT3_CINEMATIC = { id: 'act3', title: 'Acte III — La Morgue', shots: [
  { art: ['core', 'title'], kicker: 'SOUS-SOL 17 // INCENDIE', lines: ['Le Sous-sol 17 brûle. Vous regardez les flammes depuis l’autre trottoir.', 'ORPHÉE avait tout prévu, même ça.'], sfx: 'warning' },
  { art: ['missions', 'basement'], kicker: 'CHU SAINT-AUBERT // 23:40', lines: ['Un badge plastifié : « Technicien de chambre mortuaire ».'], sfx: 'click' },
  { art: ['missions', 'basement'], kicker: '', lines: ['Le couloir aux veilleuses vertes ; vos pas résonnent.'], sfx: 'ambient' },
  { art: ['missions', 'coldstore'], kicker: 'CHAMBRE MORTUAIRE', lines: ['Quarante-huit tiroirs. Onze non réclamés.', 'Personne ne viendra les chercher. Vous, si.'], explicit: ['Quarante-huit tiroirs. Onze non réclamés. Vous les ouvrez un par un et choisissez sur pièce.', 'Personne ne viendra les chercher. Vous, si.'], sfx: 'click' },
  { art: ['events', 'investigation'], kicker: '', lines: ['Une femme en blouse, de dos, signe un registre.', '« Vous êtes nouveau ? »'], sfx: 'heartbeat' }
]};

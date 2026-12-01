// Systèmes transverses (docs/bible/04_SYSTEMS.md, 05_CONTENT_CATALOG.md) :
// donneurs procéduraux, toucher, crises (QTE), greffe secondaire, arbre de savoir,
// succès, archives LAZARE, codex, difficulté Autopsie.

// --- Donneurs procéduraux ---------------------------------------------------
export const DONOR_TABLES = {
  first: ['Hélène', 'Karim', 'Sofia', 'Marek', 'Aminata', 'Jules', 'Lucie', 'Tiago', 'Nadia', 'Bastien', 'Ines', 'Youssef', 'Claire', 'Dariusz', 'Fatou', 'Hugo', 'Maëlle', 'Rui', 'Anouk', 'Samir', 'Léa', 'Oumar', 'Zoé', 'Pavel', 'Camille', 'Noah', 'Salomé', 'Idriss', 'Margaux', 'Andrei'],
  jobs: ['correctrice', 'docker', 'infirmière', 'livreur', 'boulangère', 'étudiant', 'retraité SNCF', 'aide-soignante', 'chauffeur VTC', 'couvreur', 'caissière', 'professeur de piano', 'militaire', 'sans emploi', 'pêcheur', 'vigile', 'danseuse', 'ouvrier agricole', 'serveuse', 'électricien'],
  causes: ['accident de la route', 'arrêt cardiaque', 'noyade', 'hypothermie', 'overdose', 'chute de chantier', 'AVC', 'maladie longue', 'agression', 'incendie'],
  traits: ['chantonne en dormant', 'compte les marches', 'gaucherie tenace', 'peur de l’eau', 'tic de langage', 'connaît une recette par cœur', 'murmure une prière', 'protège son visage', 'insomnie', 'aime les chiens']
};

export const PROVENANCES = {
  legal: { label: 'Légale', description: 'Don du corps à la science, détourné d’un registre.', priceFactor: 1.15, ethics: 0, suspicion: 0 },
  grey: { label: 'Grise', description: 'Corps non réclamé, papiers « égarés ».', priceFactor: 1, ethics: -0.5, suspicion: 0.5 },
  criminal: { label: 'Criminelle', description: 'Personne ne doit savoir comment ce corps est arrivé là.', priceFactor: 0.8, ethics: -2, suspicion: 1.5 }
};

// --- Toucher -------------------------------------------------------------------
export const TOUCH_MODES = {
  examine: { label: 'Examiner', effects: { research: 1, stress: 2 }, text: 'Vous palpez la jonction. Il vous laisse faire, attentif à vos doigts.', explicit: 'Sous vos doigts, la couture cède un peu et laisse perler un liquide tiède.' },
  soothe: { label: 'Rassurer', effects: { trust: 2, stress: -4, attachment: 1 }, text: 'Votre main reste posée. Sa respiration ralentit.', explicit: 'Votre paume se colle à la peau humide de la jonction. Il ferme les yeux.' },
  treat: { label: 'Soigner localement', costs: { antiseptic: 1 }, effects: { tissue: 4, infection: -6, stress: 1 }, text: 'Un nettoyage précis, point par point.', explicit: 'Vous videz une petite poche de pus et refermez deux points à vif.' }
};
export const TOUCH_SLOT_REACTIONS = {
  brain: 'Il incline la tête vers votre main, comme si la cicatrice circulaire se souvenait d’autres mains.',
  head: 'Il ferme les yeux. Les deux teintes de peau de son visage frémissent différemment.',
  torso: 'Sa cage thoracique se soulève sous votre paume, avec le rythme d’un autre.',
  heart: 'Vous sentez battre un cœur qui a déjà aimé quelqu’un d’autre.',
  lungs: 'Il retient son souffle, puis souffle doucement sur votre poignet.',
  leftArm: 'Sa main gauche se referme sur la vôtre avec une habitude qui ne vient pas de lui.',
  rightArm: 'Son bras droit se tend, prêt à frapper, puis se relâche.',
  leftLeg: 'Son pied gauche se cambre, comme sur une pointe de danse.',
  rightLeg: 'Sa jambe droite tressaille, prête à fuir.'
};

// --- Crises (QTE non punitives) --------------------------------------------
export const CRISIS_RULES = Object.freeze({ steps: 5, windowMs: 1600, keys: ['1', '2', '3', '4'], minStress: 75, minAggression: 70, time: 1 });
export const CRISIS_PROMPTS = ['Bloquer son bras', 'Lui parler à l’oreille', 'Écarter les instruments', 'Tenir sa tête', 'Respirer avec lui', 'Desserrer les sangles', 'Couvrir la lumière', 'Prononcer son nom'];

// --- Greffe secondaire ---------------------------------------------------------
export const GRAFT_RULES = Object.freeze({ time: 6, baseRejection: 18, trustCost: 8, stressCost: 15 });

// --- Arbre de savoir (points de recherche persistants) -----------------------
export const KNOWLEDGE_NODES = [
  { id: 'steady_hands', branch: 'Chirurgie', title: 'Mains sûres', cost: 5, description: '+5 de qualité chirurgicale à chaque éveil.', effect: { surgeryQuality: 5 } },
  { id: 'symmetry', branch: 'Chirurgie', title: 'Sens de la symétrie', cost: 8, requires: 'steady_hands', description: '+3 de compatibilité à l’assemblage.', effect: { compatibility: 3 } },
  { id: 'graft_master', branch: 'Chirurgie', title: 'Maître greffeur', cost: 12, requires: 'symmetry', description: 'Risque de rejet des greffes secondaires divisé par deux.', effect: { graftRejection: 0.5 } },
  { id: 'cold_chain', branch: 'Chirurgie', title: 'Chaîne du froid', cost: 10, requires: 'steady_hands', description: 'Dégradation des tissus -5 %.', effect: { decay: 0.95 } },
  { id: 'nursing', branch: 'Soin', title: 'Soins infirmiers', cost: 5, description: '+1 kit antiseptique et +1 stabilisant au départ.', effect: { startInventory: { antiseptic: 1, stabilizer: 1 } } },
  { id: 'empath', branch: 'Soin', title: 'Présence', cost: 6, requires: 'nursing', description: '+6 de confiance du sujet à l’éveil.', effect: { trust: 6 } },
  { id: 'reader', branch: 'Soin', title: 'Lire les visages', cost: 9, requires: 'empath', description: '+4 d’empathie du sujet à l’éveil.', effect: { empathy: 4 } },
  { id: 'calm_hands', branch: 'Soin', title: 'Mains calmes', cost: 12, requires: 'reader', description: 'Les crises sont plus courtes : une étape de moins.', effect: { crisisSteps: -1 } },
  { id: 'quiet', branch: 'Clandestinité', title: 'Pas feutrés', cost: 6, description: 'Suspicion des sorties -10 %.', effect: { missionSuspicion: 0.9 } },
  { id: 'cover', branch: 'Clandestinité', title: 'Couverture', cost: 6, requires: 'quiet', description: 'Suspicion de départ -5.', effect: { startSuspicion: -5 } },
  { id: 'informants', branch: 'Clandestinité', title: 'Informateurs', cost: 10, requires: 'cover', description: 'Suspicion -0,5 par jour.', effect: { dailySuspicion: -0.5 } },
  { id: 'escape_routes', branch: 'Clandestinité', title: 'Issues de secours', cost: 12, requires: 'informants', description: 'Seuil de fuite +5.', effect: { escapeThreshold: 5 } }
];

// --- Archives LAZARE à collectionner ------------------------------------------
export const ARCHIVES = [
  { id: 'a01', title: 'Rapport Halden n° 1 (1987)', text: 'Phase gélifiée anormale dans le liquide interstitiel post mortem. Mémoire de forme des réseaux cellulaires. Proposition de nom : NEX.' },
  { id: 'a02', title: 'Rapport Halden n° 4 (1989)', text: 'Les tissus NEX réagissent aux stimuli électriques jusqu’à 96 h après le décès.' },
  { id: 'a03', title: 'Note de financement (1991)', text: 'Contrat de défense signé. Nom de code : LAZARE. Budget non audité.' },
  { id: 'a04', title: 'Protocole main isolée (1992)', text: 'Une main réanimée tapote un rythme pendant six jours. Le rythme correspond à une marche militaire.' },
  { id: 'a05', title: 'Lettre d’Ilse à sa sœur (1993)', text: '« Je crois que nous ne réveillons pas les morts. Je crois que nous réveillons ce qu’ils ont appris. »' },
  { id: 'a06', title: 'Registre des sujets L-1 à L-6', text: 'Six échecs. Durées de survie : 2 h, 9 h, 1 j, 3 j, 6 j, 11 j.' },
  { id: 'a07', title: 'Dossier Wendt (1996)', text: 'Sergent Karl Wendt, 38 ans, décédé en manœuvre. Encéphale « exceptionnellement préservé ».' },
  { id: 'a08', title: 'Procès-verbal Ferral (1996)', text: 'Technicien Marc Ferral. Fracture cervicale. Conclusion : chute accidentelle. Le sujet L-7 n’est pas mentionné.' },
  { id: 'a09', title: 'Ordre de fermeture (1996)', text: 'Arrêt immédiat. Archives à détruire. Une annotation manuscrite : « Ne rien détruire. I.H. »' },
  { id: 'a10', title: 'Affaire des Chambres froides (2004)', text: 'Trafic de corps à Varenne. Trois condamnations. Un nom absent du procès : Vasquez.' },
  { id: 'a11', title: 'Brochure Asclépios', text: '« La médecine de demain ne guérit pas. Elle remplace. »' },
  { id: 'a12', title: 'Note de la Cellule Hermès', text: 'Surveiller toute consommation électrique anormale de nuit dans un rayon de 20 km autour de Valmy.' },
  { id: 'a13', title: 'Carnet du Dr Sorel', text: 'Liste de non réclamés : une alliance, un tatouage d’ancre, des chaussures rouges, un plombage en or.' },
  { id: 'a14', title: 'Lettre de Mme Ferrand', text: '« Si quelqu’un lit ceci et sait où est Lucas, dites-lui que sa mère a gardé sa chambre. »' },
  { id: 'a15', title: 'Fiche d’inventaire Vasquez', text: 'Lot 44 : bras gauche, femme, ~70 ans, « dextérité ». Prix au kilo barré, remplacé par « à débattre ».' },
  { id: 'a16', title: 'Message ORPHÉE non envoyé', text: '« Si je meurs avant la fin, continuez. Pas pour moi. Pour savoir. »' },
  { id: 'a17', title: 'Dessin d’un revenant', text: 'Une porte, deux silhouettes, et une mer. Au dos : « pour le docteur ».' },
  { id: 'a18', title: 'Bulletin météo de la Ferme', text: '-14 °C. Routes coupées. Une ligne au crayon : « Elle voulait voir la mer. »' },
  { id: 'a19', title: 'Rapport d’autopsie de Lucas Ferrand', text: 'Sujet non retrouvé. Un vélo, aucun sang. Dossier classé.' },
  { id: 'a20', title: 'Dernière page du registre', text: 'Une liste de noms, de toutes les écritures. La dernière ligne est vide.' }
];

// --- Succès -------------------------------------------------------------------
export const ACHIEVEMENTS = [
  { id: 'first_wake', title: 'Premier éveil', description: 'Réveiller un sujet.' },
  { id: 'day14', title: 'Quatorze jours', description: 'Atteindre le jour 14.' },
  { id: 'person', title: 'Une personne', description: 'Obtenir la fin « Une personne incomplète ».' },
  { id: 'companion', title: 'Pacte', description: 'Obtenir la fin « Le pacte clandestin ».' },
  { id: 'weapon', title: 'Arme', description: 'Obtenir la fin « Conditionné ».' },
  { id: 'twins', title: 'Inséparables', description: 'Obtenir une fin de l’acte II avec deux jumeaux vivants.' },
  { id: 'morgue', title: 'Les noms', description: 'Obtenir « Les Noms rendus ».' },
  { id: 'farm_refuge', title: 'Le dégel', description: 'Obtenir « La Ferme refuge ».' },
  { id: 'campaign', title: 'Les Cinq Corps', description: 'Terminer la campagne.' },
  { id: 'l7', title: 'Karl', description: 'Obtenir la fin de campagne « L-7 ».' },
  { id: 'surgeon', title: 'Le Chirurgien', description: 'Obtenir la fin de campagne « Le Chirurgien ».' },
  { id: 'all_endings_act1', title: 'Toutes les portes', description: 'Obtenir 5 fins différentes de l’acte I.' },
  { id: 'symmetry', title: 'Symétrie parfaite', description: 'Assembler un sujet à 85 % de compatibilité ou plus.' },
  { id: 'nine_names', title: 'Neuf noms', description: 'Identifier les neuf donneurs d’un sujet.' },
  { id: 'pacifist', title: 'Main ouverte', description: 'Finir un acte sans aucune action coercitive.' },
  { id: 'saint', title: 'Éthique exemplaire', description: 'Finir un acte avec une éthique d’au moins 40.' },
  { id: 'monster', title: 'Sans scrupules', description: 'Finir un acte avec une éthique de -40 ou moins.' },
  { id: 'ghost', title: 'Fantôme', description: 'Finir un acte sans dépasser 20 % de suspicion.' },
  { id: 'talker', title: 'Conversations', description: 'Avoir 8 conversations avec un même sujet.' },
  { id: 'all_tapes', title: 'Archiviste de 1996', description: 'Écouter les cinq bandes.' },
  { id: 'excursion', title: 'Dehors', description: 'Terminer une sortie scénarisée.' },
  { id: 'all_excursions', title: 'Arpenteur', description: 'Terminer toutes les sorties scénarisées.' },
  { id: 'graft', title: 'Seconde peau', description: 'Réussir une greffe secondaire.' },
  { id: 'crisis', title: 'Mains calmes', description: 'Contenir une crise sans erreur.' },
  { id: 'archives10', title: 'Mémoire LAZARE', description: 'Trouver 10 archives.' },
  { id: 'archives20', title: 'Tout le dossier', description: 'Trouver les 20 archives.' },
  { id: 'knowledge', title: 'Savoir', description: 'Débloquer 6 nœuds de l’arbre de savoir.' },
  { id: 'season4', title: 'Quatre saisons', description: 'Atteindre la saison 4 en mode Générations.' },
  { id: 'six', title: 'Communauté', description: 'Réunir six sujets en mode Générations.' },
  { id: 'autopsy', title: 'Autopsie', description: 'Finir un acte en difficulté Autopsie.' }
];

// --- Difficulté Autopsie (Nouvelle partie+) -----------------------------------
export const AUTOPSY_DIFFICULTY = { id: 'autopsy', title: 'Autopsie', icon: '✂', description: 'Nouvelle partie+ : une seule sauvegarde, réanimation sans assistance, dégradation ×1,3. Débloquée après une fin de campagne.', startingCredits: 1650, startingInventory: { hydrationPacks: 3 }, decayMultiplier: 1.3, missionRisk: 8, suspicionMultiplier: 1.2, noAssist: true, locked: true };

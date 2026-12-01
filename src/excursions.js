// Sorties jouables hors du laboratoire (docs/bible/04_SYSTEMS.md §4, GAME_DESIGN.md §28-29).
// Chaque sortie combine un plan d’infiltration au tour par tour (src/excursion-play.js) et
// des scènes narratives déclenchées sur le plan. Une seule fois par partie chacune.
// map : rows (# mur, . sol, ~ plancher qui grince, H cachette, w eau, T tombe, D porte de voisin,
//       * décor, r revenant), start, guards {name, kind, path, range, from?, facing?},
//       searches {at, label, item?, text, explicit?, effects?, archive?, bonus?, flag?, hint?, turns?},
//       scenes {nœud: {at|null, requires?, subjectAt?}}, haggle | gesture | safe, wander, dark, turnLimit.
// Choix des scènes : check {stat, min} (+ bonus du plan), fail, effects, archive, play (modifie le plan),
//       next (nœud suivant) ou end (retour à la sortie du plan).

export const EXCURSIONS = [
  { id: 'lucas_room', title: 'La chambre de Lucas', place: 'Immeuble du Sous-sol 17, 3e étage', acts: [1], minDay: 5, time: 3, withSubject: true,
    summary: 'Mme Ferrand est chez sa sœur pour la nuit. Il faut monter trois étages de vieux parquet sans réveiller les voisins.',
    gameplay: 'Infiltration silencieuse : les marches grincent, les voisins écoutent derrière leurs portes, le concierge fait sa ronde.',
    map: {
      rows: [
        '####D#####D######D#',
        '#...~~...H...~~~..#',
        '##############~####',
        '#.~~...H...~~~~...#',
        '#~#H#D###H#D#######',
        '#~~~~...H.~~~.....#',
        '##########D#####~##',
        '#....~......~..~..#',
        '###################'
      ],
      start: [1, 1],
      doorText: 'Une porte s’entrouvre sur le palier. Quelqu’un écoute.',
      spottedText: 'Une voisine allume le palier et vous dévisage. Vous redescendez en hâte.',
      guards: [{ name: 'Le concierge', kind: 'guard', path: [[4, 3], [9, 3]], range: 2 }],
      searches: [
        { at: [17, 7], label: 'Le skate', text: 'Sous les roues, un autocollant de club et un prénom gravé : Lucas.', bonus: { empathy: 5 }, item: 'skate' },
        { at: [10, 7], label: 'Le bureau', text: 'Dans un tiroir, une lettre de sa mère, jamais postée.', archive: 'a14', item: 'letter', effects: { research: 3 }, hint: 25 },
        { at: [6, 7], label: 'La table de nuit', text: 'Une boîte de médicaments contre l’asthme, à moitié pleine.', item: 'inhaler', bonus: { perception: 5 } },
        { at: [3, 7], label: 'L’armoire', text: 'Des vêtements trop bien pliés. Rien d’autre.' }
      ],
      scenes: { start: { at: [3, 1] }, room: { at: [14, 7] }, letter: { at: [8, 7] } }
    },
    nodes: {
      start: { art: ['events', 'neighbor'], text: 'L’escalier sent la cire et le chou. Le sujet monte derrière vous, une marche à la fois, la main sur la rampe comme quelqu’un qui connaît chaque marche.', choices: [
        { id: 'hood', label: 'Lui faire remonter sa capuche', text: 'Il rentre la tête dans les épaules. Dans la pénombre, on ne voit plus ses coutures.', play: { subjectCover: 0.4 }, next: 'room' },
        { id: 'hand', label: 'Lui tenir la main', text: 'Il serre votre main et pose ses pieds exactement où vous posez les vôtres.', effects: { trust: 2 }, play: { subjectQuiet: true }, next: 'room' }
      ]},
      room: { art: ['events', 'memory_fragment'], text: 'Posters, un skate contre le mur, un lit fait au carré par une mère qui attend. Le sujet s’assied sur le lit et ne bouge plus.', explicit: 'Le sujet s’assied sur le lit. Sa jambe droite, celle de Lucas, se met à trembler toute seule contre le cadre.', choices: [
        { id: 'photos', label: 'Regarder les photos avec lui', check: { stat: 'empathy', min: 30 }, text: 'Il pose le doigt sur un garçon qui rit, puis sur son propre visage.', effects: { empathy: 4, stress: 6, trust: 3 }, next: 'letter', fail: { text: 'Il regarde les photos sans rien y voir, puis détourne la tête.', effects: { stress: 4 }, next: 'letter' } },
        { id: 'sit', label: 'S’asseoir à côté de lui', text: 'Le matelas s’enfonce sous vous deux. Il pose la tête sur votre épaule.', effects: { trust: 3, stress: -6 }, next: 'letter' }
      ]},
      letter: { art: ['events', 'old_song'], text: 'Le sujet prend un vieux sweat sur la chaise et le serre contre lui. Il vous regarde : il veut l’emporter.', choices: [
        { id: 'take', label: 'Le laisser l’emporter', text: 'Mme Ferrand remarquera peut-être. Lui, il ne le quittera plus.', effects: { trust: 6, attachment: 5, suspicion: 3, ethics: 1 }, end: true },
        { id: 'leave', label: 'Remettre le sweat en place', text: 'Il le replie avec soin, comme quelqu’un qui l’a déjà fait cent fois.', effects: { trust: -2, stress: 4, obedience: 2 }, end: true }
      ]}
    }
  },
  { id: 'night_market', title: 'Le marché des quais', place: 'Quais de la Lys, 3 h du matin', acts: [1, 2, 3], minDay: 3, time: 4, withSubject: false,
    summary: 'Vasquez vous a donné rendez-vous en personne. Il y a toujours un prix, et rarement celui qu’on croit.',
    gameplay: 'Marché noir : marchander avec un revendeur, fouiller les glacières sans vous faire voir par les guetteurs, puis rejoindre Vasquez.',
    map: {
      rows: [
        '###################',
        '#...........#wwwww#',
        '#.###.###.#.#wwwww#',
        '#.#H..#...#.......#',
        '#.###.#.###.###.H.#',
        '#.....#.....#.....#',
        '#.#####.#.#.#.###.#',
        '#...H.....#.......#',
        '###################'
      ],
      start: [1, 1],
      spottedText: 'Un guetteur siffle. Trois hommes se tournent vers vous. Vous quittez les quais sans vous retourner.',
      spottedEffects: { suspicion: 6, stress: 8, credits: -20 },
      guards: [
        { name: 'Un guetteur', kind: 'guard', path: [[1, 5], [5, 5]], range: 3 },
        { name: 'Un revendeur', kind: 'guard', path: [[11, 3], [11, 7]], range: 3 },
        { name: 'Un docker', kind: 'guard', path: [[7, 5], [7, 7]], range: 2 }
      ],
      searches: [
        { at: [9, 3], label: 'Glacière bleue', text: 'Une fiche d’inventaire froissée, au nom de Vasquez.', archive: 'a15', item: 'sheet', effects: { research: 4 }, hint: 20 },
        { at: [2, 7], label: 'Glacière sans couvercle', text: 'Deux ampoules de stabilisant oubliées dans la glace. Personne ne les comptera.', effects: { stabilizer: 1, ethics: -1 }, item: 'stabilizer' },
        { at: [15, 7], label: 'Glacière scellée', text: 'Une étiquette : un prénom, une date d’hier. Vous refermez.', explicit: 'Sous le couvercle, une main de femme, l’alliance encore au doigt, posée sur la glace pilée.', item: 'name', bonus: { research: 5 } },
        { at: [5, 1], label: 'Palette', text: 'Des cartons vides. Rien.' }
      ],
      haggle: { at: [14, 3], price: 130, floor: 70, patience: 4, goods: { stabilizer: 2 }, label: 'Revendeur de stabilisants' },
      scenes: { start: { at: [3, 1] }, offer: { at: [17, 5] } }
    },
    nodes: {
      start: { art: ['missions', 'market'], text: 'Des conteneurs ouverts, des glacières sur des palettes, des hommes qui ne se regardent pas. Vasquez fume sous un lampadaire mort, au bout des quais.', choices: [
        { id: 'hood', label: 'Rabattre votre capuche', text: 'Une silhouette de plus, sans visage. Les guetteurs glissent sur vous.', play: { stealth: 0.7 }, next: 'offer' },
        { id: 'cash', label: 'Montrer vos billets', text: 'Les regards changent : on vous prend pour un client sérieux. Les prix aussi changent.', effects: { suspicion: 2 }, play: { haggleFloor: -20 }, next: 'offer' }
      ]},
      offer: { art: ['missions', 'coldstore'], text: 'Vasquez ouvre une glacière à part. « Celle-là, je ne la vends pas à n’importe qui. Fraîche de cette nuit. »', explicit: 'Vasquez ouvre une glacière à part : une main encore tiède, l’alliance encore au doigt, le sang pas encore figé.', choices: [
        { id: 'buy', label: 'Acheter sans poser de questions', costs: { credits: 90 }, text: 'Vous repartez avec une glacière lourde et une question que vous ne poserez jamais.', effects: { stabilizer: 2, research: 8, ethics: -4, suspicion: 3 }, play: { carry: true }, end: true },
        { id: 'ask', label: 'Demander d’où elle vient', check: { stat: 'research', min: 15 }, text: 'Vous reconnaissez le protocole de conservation : il vient de l’hôpital. Vasquez a un complice au CHU.', effects: { research: 6, ethics: 1 }, end: true, fail: { text: '« La curiosité, docteur, c’est mauvais pour les affaires. » Il referme la glacière et siffle ses hommes.', effects: { suspicion: 2 }, play: { guardsOn: true, stealth: 1.3 }, end: true } },
        { id: 'leave', label: 'Partir', text: 'Il hausse les épaules. « Vous reviendrez. Tout le monde revient. »', effects: { ethics: 1 }, end: true }
      ]}
    }
  },
  { id: 'cemetery_vigil', title: 'Veillée au cimetière', place: 'Cimetière de l’Est', acts: [1, 2, 3, 4, 5], minDay: 6, time: 4, withSubject: true,
    summary: 'Le sujet veut voir « où dorment les autres ». Il insiste depuis trois jours.',
    gameplay: 'Filature dans le noir : le sujet avance seul entre les tombes, il faut rester près de lui sans entrer dans la lampe du gardien.',
    map: {
      rows: [
        '###################',
        '#.....T...T....T..#',
        '#.T.T...T...T.T...#',
        '#.....T...H...T.T.#',
        '#.T.T...T...T.....#',
        '#...H.T...T...T.T.#',
        '#.T.....T...H.....#',
        '#...T.T...T.T.T...#',
        '#.T.....T.......T.#',
        '###################'
      ],
      start: [1, 1], dark: true,
      wander: [[2, 1], [5, 1], [5, 2], [7, 2], [7, 3], [9, 3], [9, 6], [11, 6], [11, 8], [13, 8]],
      turnLimit: 60, onLimit: 'dawn', limitText: 'L’aube pâlit au-dessus du mur. On vous verra de plus loin.',
      spottedText: 'La lampe du gardien vous trouve. Il crie. Vous courez vers la grille avec le sujet.',
      guards: [{ name: 'Le gardien', kind: 'guard', path: [[17, 1], [17, 8]], range: 4 }],
      searches: [
        { at: [3, 4], label: 'Tombe fleurie', text: 'Des chrysanthèmes frais et une carte : « À Hélène, qui chantait en dormant ».', bonus: { empathy: 4 }, item: 'card' },
        { at: [13, 4], label: 'Caveau ouvert', text: 'Une pelle, un registre de concessions mouillé.', effects: { research: 4 }, item: 'register', hint: 25 },
        { at: [16, 6], label: 'Banc', text: 'Une lampe tempête oubliée, encore chargée.', item: 'battery', flag: 'battery' }
      ],
      scenes: { start: { at: null }, grave: { at: [13, 7], subjectAt: [13, 8] }, guard: { at: null } }
    },
    nodes: {
      start: { art: ['events', 'mirror'], text: 'La grille est basse. Le sujet la franchit avant vous, en silence, et part entre les tombes comme dans une rue connue.', choices: [
        { id: 'lantern', label: 'Allumer la lanterne', text: 'Le halo vous permet de le suivre de plus loin, mais il se voit aussi de plus loin.', play: { lantern: true, stealth: 1.3 }, next: 'grave' },
        { id: 'dark', label: 'Rester dans le noir', text: 'Vous n’y voyez qu’à trois pas. Il ne faut pas le perdre.', play: { stealth: 0.8 }, next: 'grave' }
      ]},
      grave: { art: ['events', 'memory_fragment'], text: 'Il s’arrête devant une tombe récente, sans fleurs. Le nom sur la plaque correspond à l’un des codes de donneur du dossier. Le sujet trace les lettres du doigt.', explicit: 'La terre est fraîchement retournée. Le sujet gratte, et la terre noircit sous ses ongles avant que vous l’arrêtiez.', choices: [
        { id: 'pray', label: 'Rester en silence avec lui', text: 'Il pose son front contre la pierre froide. Le temps passe.', effects: { empathy: 4, stress: -6, ethics: 2 }, next: 'guard' },
        { id: 'note', label: 'Noter le nom pour l’enquête', text: 'Un nom de plus dans le carnet. Il vous regarde écrire.', effects: { research: 6 }, archive: 'a19', next: 'guard' }
      ]},
      guard: { art: ['events', 'night_noise'], text: 'Une lampe torche s’allume près de la loge. Le gardien a entendu quelque chose et vient par ici. Il faut regagner la grille.', choices: [
        { id: 'hide', label: 'Se faufiler jusqu’à la grille', check: { stat: 'mobility', min: 28 }, text: 'Le sujet se colle à vous. Il faudra passer entre les tombes, hors de la lampe.', play: { stealth: 0.9 }, end: true, fail: { text: 'Le sujet trébuche sur une bordure. Le gardien presse le pas.', effects: { stress: 4 }, play: { stealth: 1.4 }, end: true } },
        { id: 'talk', label: 'Aller lui parler', text: 'Un deuil, une insomnie : il comprend. Il ne regarde pas trop le sujet, resté dans l’ombre, et retourne à sa loge.', effects: { suspicion: 2 }, play: { guardsOff: true }, end: true }
      ]}
    }
  },
  { id: 'hospital_records', title: 'Les archives de l’hôpital', place: 'CHU Saint-Aubert, sous-sol B', acts: [1, 2, 3, 4], minDay: 7, time: 5, withSubject: false,
    summary: 'Un badge emprunté, une nuit de garde réduite : les dossiers de l’affaire des Chambres froides dorment au sous-sol.',
    gameplay: 'Fouille sous pression : chaque étagère prend du temps, le vigile tourne, et la relève de 2 h ajoute un second agent.',
    map: {
      rows: [
        '###################',
        '#...#.....#.......#',
        '#...#.....#.......#',
        '#...#.....#.......#',
        '#.......H.....H...#',
        '#...#.....#.......#',
        '#...#.....#.......#',
        '#..H#.....#.......#',
        '###################'
      ],
      start: [1, 1], turnLimit: 45, onLimit: 'spawn', limitText: 'Relève de 2 h : un second agent descend au sous-sol.',
      spottedText: 'Le faisceau d’une lampe vous fige. « Vous, là ! » Vous remontez par l’escalier de secours.',
      spottedEffects: { suspicion: 10, stress: 8 },
      guards: [
        { name: 'Le vigile', kind: 'guard', path: [[2, 4], [17, 4]], range: 4 },
        { name: 'L’agent de relève', kind: 'guard', path: [[12, 1], [17, 1], [17, 7], [12, 7]], range: 3, from: 'limit' }
      ],
      searches: [
        { at: [6, 2], label: 'Étagère 1987-1990', text: 'Des dossiers de radiologie. Rien d’utile.', turns: 2 },
        { at: [8, 2], label: 'Étagère 2004', text: 'Le carton des Chambres froides : trois condamnations, un nom absent.', archive: 'a10', item: 'cold', effects: { research: 5 }, turns: 2, hint: 20 },
        { at: [6, 6], label: 'Étagère des décès', text: 'Des certificats de décès de non réclamés. Vous en photographiez quelques-uns.', effects: { research: 4 }, item: 'certs', turns: 2 },
        { at: [8, 6], label: 'Étagère vide', text: 'De la poussière et des crottes de souris.', turns: 2 },
        { at: [13, 2], label: 'Armoire grillagée', text: 'Un vieux carton, « LAZARE — NE PAS DÉTRUIRE ».', item: 'lazare', flag: 'lazare', turns: 2, hint: 15 },
        { at: [16, 2], label: 'Étagère comptable', text: 'Des factures d’électricité de 1996. Une ligne surlignée.', effects: { research: 3 }, item: 'bills', turns: 2 },
        { at: [13, 6], label: 'Bac de destruction', text: 'Des feuillets à broyer : un badge de stagiaire encore valide.', item: 'badge', bonus: { cognition: 5 }, turns: 2 },
        { at: [16, 6], label: 'Étagère médicale', text: 'Rien qui vous concerne.', turns: 2 }
      ],
      scenes: { start: { at: null }, deep: { at: [13, 2], requires: 'lazare' }, exit: { at: null } }
    },
    nodes: {
      start: { art: ['missions', 'archives'], text: 'Des étagères jusqu’au plafond, la poussière, un néon qui grésille. Quelque part, des pas réguliers.', choices: [
        { id: 'badge', label: 'Badger par l’entrée du personnel', text: 'Le lecteur bipe vert. On vous prendra pour quelqu’un d’ici, si l’on ne vous regarde pas de trop près.', effects: { suspicion: 1 }, play: { stealth: 0.8 }, next: 'deep' },
        { id: 'wait', label: 'Attendre que le vigile prenne son café', text: 'Vingt minutes dans un placard à balais. La relève viendra plus tard.', effects: { stress: 3 }, play: { extraTurns: 15 }, next: 'deep' }
      ]},
      deep: { art: ['missions', 'basement'], text: 'Sous le grillage, un carton plus ancien : « LAZARE — NE PAS DÉTRUIRE ». Il est lourd.', choices: [
        { id: 'open', label: 'L’ouvrir sur place', text: 'Des rapports jaunis, signés I. H. Vous photographiez ce que vous pouvez.', archive: 'a02', effects: { research: 10 }, next: 'exit' },
        { id: 'take', label: 'Emporter tout le carton', text: 'Lourd, voyant, mais complet. Vous avancerez lentement.', archive: 'a06', effects: { research: 14, suspicion: 3 }, play: { carry: true }, next: 'exit' }
      ]},
      exit: { art: ['events', 'investigation'], text: 'Des pas dans l’escalier. Le vigile revient vers les archives.', choices: [
        { id: 'bluff', label: 'Jouer le technicien pressé', check: { stat: 'cognition', min: 20 }, text: '« Inventaire. » Il hoche la tête et repart à son poste.', play: { guardsOff: true }, end: true, fail: { text: 'Il fronce les sourcils, note votre visage, et reprend sa ronde en vous surveillant.', effects: { suspicion: 3 }, end: true } },
        { id: 'hide', label: 'Regagner la sortie dans le noir', text: 'Il faudra passer derrière lui.', end: true }
      ]}
    }
  },
  { id: 'river_bridge', title: 'Sous le pont de la Lys', place: 'Berges de la Lys', acts: [3, 4, 5, 6], minDay: 4, time: 4, withSubject: true, requiresFlag: 'revenantsExist',
    summary: 'Une rumeur : des silhouettes recousues se réunissent sous le pont. Le sujet veut les voir.',
    gameplay: 'Rencontre : approcher le feu sans être pris dans le projecteur de la vedette fluviale, puis rendre le salut des revenants, geste pour geste.',
    map: {
      rows: [
        '###################',
        '#.......#.........#',
        '#.......#....H....#',
        '#..H..........F...#',
        '#.......#....rrr..#',
        '#....H..#.........#',
        '#wwwwwwwwwwwwwwwww#',
        '###################'
      ],
      start: [1, 1],
      spottedText: 'Le projecteur de la vedette s’arrête sur vous. Un haut-parleur grésille. Les revenants se dispersent.',
      spottedEffects: { suspicion: 7, stress: 8 },
      guards: [{ name: 'La vedette fluviale', kind: 'boat', path: [[1, 6], [17, 6]], range: 4, facing: [0, -1] }],
      searches: [
        { at: [10, 1], label: 'Sac de couchage', text: 'Un dessin plié en quatre : une porte, deux silhouettes, et une mer.', archive: 'a17', item: 'drawing', hint: 20 },
        { at: [3, 5], label: 'Caddie renversé', text: 'Des compresses usagées, lavées et remises à sécher.', explicit: 'Des compresses brunes de vieux sang, lavées dans la rivière et remises à sécher.', bonus: { empathy: 3 }, item: 'bandages' }
      ],
      gesture: { at: [14, 3], length: 4 },
      scenes: { start: { at: [6, 3] }, talk: { at: [14, 3], requires: 'greeted' } }
    },
    nodes: {
      start: { art: ['missions', 'stormdrain'], text: 'Un feu dans un bidon, six ombres autour. L’une se lève : c’est un revenant que vous n’avez jamais vu.', explicit: 'Un feu dans un bidon. Six ombres autour, recousues de toutes les teintes ; l’une porte encore une étiquette d’orteil.', choices: [
        { id: 'greet', label: 'Laisser le sujet s’approcher seul', check: { stat: 'empathy', min: 25 }, text: 'Ils se touchent les coutures, comme un salut. Quelqu’un rit. Ils vous font signe d’approcher du feu.', effects: { empathy: 4, trust: 4, stress: -6 }, next: 'talk', fail: { text: 'Le sujet hésite, recule. Les autres le regardent avec méfiance : il faudra gagner leur salut.', effects: { stress: 6 }, next: 'talk' } },
        { id: 'approach', label: 'S’avancer en premier', text: '« Le docteur », dit l’un d’eux. Ils savent qui vous êtes. Ils attendent votre salut.', effects: { suspicion: 1 }, next: 'talk' }
      ]},
      talk: { art: ['events', 'gift'], text: 'Ils parlent de l’hiver, des soins qui manquent, d’un dessin d’une porte et d’une mer qu’ils se passent de main en main.', choices: [
        { id: 'help', label: 'Leur laisser des soins', costs: { antiseptic: 1 }, text: 'Ils vous remercient d’un geste : deux doigts sur une couture.', effects: { ethics: 3, trust: 3 }, archive: 'a17', end: true },
        { id: 'study', label: 'Les examiner un par un', text: 'Des données précieuses. Ils vous laissent faire, sans rien dire.', effects: { research: 12, trust: -3 }, end: true },
        { id: 'stay', label: 'Rester au feu avec eux', check: { stat: 'empathy', min: 35 }, text: 'Le sujet s’endort contre l’épaule d’un inconnu recousu. Pour une heure, il n’est pas seul de son espèce.', effects: { stress: -12, attachment: 3, empathy: 3 }, end: true, fail: { text: 'Le silence s’installe. Vous repartez avant l’aube.', end: true } }
      ]}
    }
  },
  { id: 'halden_house', title: 'La maison d’Ilse Halden', place: 'Villa aux volets clos, quartier de la gare', acts: [4, 5, 6], minDay: 5, time: 5, withSubject: false,
    summary: 'L’adresse d’ORPHÉE a fini par vous parvenir. La maison semble vide, mais le chien des voisins ne dort jamais.',
    gameplay: 'Enquête dans le noir : une lampe qui s’épuise, des indices à recouper dans les pièces, et un coffre à combinaison.',
    map: {
      rows: [
        '###################',
        '#.....#......#....#',
        '#.**..#......#....#',
        '#.**.........#....#',
        '#.....#......#....#',
        '###.###......##.###',
        '#.....#...........#',
        '#..H..#......#....#',
        '###################'
      ],
      start: [1, 1], dark: true,
      spottedText: 'Le chien aboie à s’en étrangler. Des lumières s’allument chez les voisins. Vous sortez par la serre.',
      spottedEffects: { suspicion: 8, stress: 6 },
      guards: [{ name: 'Le chien des voisins', kind: 'dog', path: [[1, 6], [5, 6]], range: 2 }],
      searches: [
        { at: [10, 1], label: 'Le bureau', text: 'Le rapport n° 1 de 1987. Dans la marge, un 7 entouré au crayon.', item: 'd7', archive: 'a01' },
        { at: [16, 3], label: 'La bibliothèque', text: 'La note de financement de 1991. Le 1 de la date est entouré.', item: 'd1', archive: 'a03' },
        { at: [2, 7], label: 'La chambre', text: 'L’ordre de fermeture de 1996, annoté à la main. Le 6 est entouré.', item: 'd6', archive: 'a09' },
        { at: [12, 6], label: 'Le couloir', text: 'Un post-it sur le miroir : « Dans l’ordre où tout est arrivé. »', item: 'note' },
        { at: [4, 1], label: 'Les étagères de la serre', text: 'Des piles neuves pour la lampe.', item: 'battery', flag: 'battery' }
      ],
      safe: { at: [17, 7], code: '716', flag: 'safeOpen' },
      scenes: { start: { at: null }, study: { at: [9, 3] }, safe: { at: [17, 7], requires: 'safeOpen' } }
    },
    nodes: {
      start: { art: ['missions', 'relay'], text: 'Une serre morte, des volets clos, une porte de service mal fermée. De l’autre côté de la haie, un chien grogne en dormant.', choices: [
        { id: 'greenhouse', label: 'Entrer par la serre', text: 'Des plantes sèches, une odeur de papier et de désinfectant. Votre lampe a une heure d’autonomie, peut-être moins.', next: 'study' },
        { id: 'force', label: 'Forcer la porte de service', text: 'Le pêne cède avec un claquement sec. De l’autre côté de la haie, le chien se réveille.', play: { noise: 60 }, effects: { stress: 2 }, next: 'study' }
      ]},
      study: { art: ['events', 'memory_fragment'], text: 'Un bureau couvert de dossiers. Une photo d’une jeune femme en blouse devant un caisson : Ilse, 1991. Au fond du couloir, un coffre mural à trois chiffres.', choices: [
        { id: 'letters', label: 'Lire les lettres', text: 'Des lettres à une sœur, jamais envoyées.', archive: 'a05', effects: { research: 6 }, next: 'safe' },
        { id: 'photos', label: 'Examiner la photo', check: { stat: 'research', min: 20 }, text: 'Derrière le cadre, trois dates au crayon : 1987, 1991, 1996.', effects: { research: 3 }, play: { flag: 'dates' }, next: 'safe', fail: { text: 'Une photo, rien de plus.', next: 'safe' } }
      ]},
      safe: { art: ['events', 'final_audit'], text: 'Le coffre s’ouvre. Dedans, un seul feuillet, et une enveloppe à votre nom.', choices: [
        { id: 'read', label: 'Ouvrir l’enveloppe', text: '« Si je meurs avant la fin, continuez. Pas pour moi. Pour savoir. »', archive: 'a16', effects: { research: 6, stress: 4 }, end: true },
        { id: 'burn', label: 'Brûler l’enveloppe sans la lire', text: 'Vous ne saurez jamais. C’est peut-être mieux.', effects: { ethics: 2, stress: -4 }, end: true }
      ]}
    }
  }
];

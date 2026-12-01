// Sorties scénarisées : des séquences jouables hors du laboratoire, en plusieurs
// étapes, avec tests d’aptitude du sujet. Une seule fois par partie chacune.
// Champs : check { stat, min } (aptitude du sujet), fail { text, effects, next|end },
// archive (id d’archive LAZARE trouvée), effects, next (nœud suivant) ou end.

export const EXCURSIONS = [
  { id: 'lucas_room', title: 'La chambre de Lucas', place: 'Immeuble du Sous-sol 17, 3e étage', acts: [1], minDay: 5, time: 3, withSubject: true, summary: 'Mme Ferrand est chez sa sœur pour la nuit. La porte de la chambre de Lucas n’est pas fermée à clé.', nodes: {
    start: { art: ['events', 'neighbor'], text: 'L’escalier sent la cire et le chou. Le sujet monte derrière vous, une marche à la fois, la main sur la rampe comme quelqu’un qui connaît chaque marche.', choices: [
      { id: 'quiet', label: 'Monter sans bruit', check: { stat: 'mobility', min: 30 }, text: 'Pas un craquement. La porte s’ouvre sur une chambre figée.', next: 'room', fail: { text: 'Une marche grince. Une porte s’entrouvre au deuxième, puis se referme.', effects: { suspicion: 4 }, next: 'room' } },
      { id: 'lead', label: 'Le laisser passer devant', text: 'Il s’arrête au troisième sans hésiter, devant la bonne porte.', effects: { cognition: 1, stress: 3 }, next: 'room' }
    ]},
    room: { art: ['events', 'memory_fragment'], text: 'Posters, un skate contre le mur, un lit fait au carré par une mère qui attend. Le sujet s’assied sur le lit et ne bouge plus.', explicit: 'Le sujet s’assied sur le lit. Sa jambe droite, celle de Lucas, se met à trembler toute seule contre le cadre.', choices: [
      { id: 'photos', label: 'Regarder les photos avec lui', text: 'Il pose le doigt sur un garçon qui rit, puis sur son propre visage.', effects: { empathy: 4, stress: 6, trust: 3 }, next: 'letter' },
      { id: 'search', label: 'Fouiller le bureau', check: { stat: 'perception', min: 28 }, text: 'Dans un tiroir, une lettre de sa mère jamais postée.', archive: 'a14', effects: { research: 4 }, next: 'letter', fail: { text: 'Rien qu’un désordre d’adolescent.', next: 'letter' } }
    ]},
    letter: { art: ['events', 'old_song'], text: 'Le sujet prend un vieux sweat sur la chaise et le serre contre lui. Il vous regarde : il veut l’emporter.', choices: [
      { id: 'take', label: 'Le laisser l’emporter', text: 'Mme Ferrand remarquera peut-être. Lui, il ne le quittera plus.', effects: { trust: 6, attachment: 5, suspicion: 3, ethics: 1 }, end: true },
      { id: 'leave', label: 'Remettre le sweat en place', text: 'Il le replie avec soin, comme quelqu’un qui l’a déjà fait cent fois.', effects: { trust: -2, stress: 4, obedience: 2 }, end: true }
    ]}
  }},
  { id: 'night_market', title: 'Le marché des quais', place: 'Quais de la Lys, 3 h du matin', acts: [1, 2, 3], minDay: 3, time: 4, withSubject: false, summary: 'Vasquez vous a donné rendez-vous en personne. Il y a toujours un prix, et rarement celui qu’on croit.', nodes: {
    start: { art: ['missions', 'market'], text: 'Des conteneurs ouverts, des glacières sur des palettes, des hommes qui ne se regardent pas. Vasquez fume sous un lampadaire mort.', choices: [
      { id: 'haggle', label: 'Marchander des stabilisants', text: '« Pour vous, docteur, prix d’ami. » Ce n’est jamais un prix d’ami.', effects: { credits: -60, stabilizer: 2 }, next: 'offer' },
      { id: 'look', label: 'Faire le tour des glacières', text: 'Des étiquettes, des dates, un prénom griffonné sur un couvercle.', archive: 'a15', next: 'offer' }
    ]},
    offer: { art: ['missions', 'coldstore'], text: 'Vasquez ouvre une glacière à part. « Celle-là, je ne la vends pas à n’importe qui. Fraîche de cette nuit. »', explicit: 'Vasquez ouvre une glacière à part : une main encore tiède, l’alliance encore au doigt, le sang pas encore figé.', choices: [
      { id: 'buy', label: 'Acheter sans poser de questions', text: 'Vous repartez avec une glacière lourde et une question que vous ne poserez jamais.', effects: { credits: -90, stabilizer: 2, research: 8, ethics: -4, suspicion: 3 }, end: true },
      { id: 'ask', label: 'Demander d’où elle vient', check: { stat: 'research', min: 15 }, text: 'Vous reconnaissez le protocole de conservation : il vient de l’hôpital. Vasquez a un complice au CHU.', effects: { research: 6, ethics: 1 }, end: true, fail: { text: '« La curiosité, docteur, c’est mauvais pour les affaires. » Il referme la glacière.', effects: { suspicion: 2 }, end: true } },
      { id: 'leave', label: 'Partir', text: 'Il hausse les épaules. « Vous reviendrez. Tout le monde revient. »', effects: { ethics: 1 }, end: true }
    ]}
  }},
  { id: 'cemetery_vigil', title: 'Veillée au cimetière', place: 'Cimetière de l’Est', acts: [1, 2, 3, 4, 5], minDay: 6, time: 4, withSubject: true, summary: 'Le sujet veut voir « où dorment les autres ». Il insiste depuis trois jours.', nodes: {
    start: { art: ['events', 'mirror'], text: 'La grille est basse. Le sujet la franchit avant vous, en silence, et marche entre les tombes comme dans une rue connue.', choices: [
      { id: 'follow', label: 'Le suivre', check: { stat: 'perception', min: 25 }, text: 'Il s’arrête devant une tombe récente, sans fleurs.', next: 'grave', fail: { text: 'Vous le perdez de vue dix minutes. Vous le retrouvez à genoux devant une tombe récente.', effects: { stress: 6 }, next: 'grave' } },
      { id: 'call', label: 'Le rappeler à voix basse', text: 'Il revient vers vous, puis vous prend la main pour vous guider.', effects: { trust: 3 }, next: 'grave' }
    ]},
    grave: { art: ['events', 'memory_fragment'], text: 'Le nom sur la plaque correspond à l’un des codes de donneur du dossier. Le sujet trace les lettres du doigt.', explicit: 'La terre est fraîchement retournée. Le sujet gratte, et la terre noircit sous ses ongles avant que vous l’arrêtiez.', choices: [
      { id: 'pray', label: 'Rester en silence avec lui', text: 'Il pose son front contre la pierre froide. Vous restez jusqu’à l’aube.', effects: { empathy: 4, stress: -6, ethics: 2 }, next: 'guard' },
      { id: 'note', label: 'Noter le nom pour l’enquête', text: 'Un nom de plus dans le carnet. Il vous regarde écrire.', effects: { research: 6 }, archive: 'a19', next: 'guard' }
    ]},
    guard: { art: ['events', 'night_noise'], text: 'Une lampe torche, au loin. Le gardien fait sa ronde.', choices: [
      { id: 'hide', label: 'Se cacher derrière un caveau', check: { stat: 'mobility', min: 32 }, text: 'Le faisceau passe sur vous sans s’arrêter.', end: true, fail: { text: 'Le gardien vous voit de loin et crie. Vous courez.', effects: { suspicion: 7, stress: 8 }, end: true } },
      { id: 'talk', label: 'Aller lui parler', text: 'Un deuil, une insomnie : il comprend. Il ne regarde pas trop le sujet, resté dans l’ombre.', effects: { suspicion: 2 }, end: true }
    ]}
  }},
  { id: 'hospital_records', title: 'Les archives de l’hôpital', place: 'CHU Saint-Aubert, sous-sol B', acts: [1, 2, 3, 4], minDay: 7, time: 5, withSubject: false, summary: 'Un badge emprunté, une nuit de garde réduite : les dossiers de l’affaire des Chambres froides sont dans un carton.', nodes: {
    start: { art: ['missions', 'archives'], text: 'Des étagères jusqu’au plafond, la poussière, un néon qui grésille.', choices: [
      { id: 'method', label: 'Chercher méthodiquement', text: 'Deux heures, et le bon carton.', archive: 'a10', next: 'deep' },
      { id: 'fast', label: 'Aller vite', text: 'Vous trouvez un carton, pas forcément le bon.', next: 'deep' }
    ]},
    deep: { art: ['missions', 'basement'], text: 'Sous le carton des Chambres froides, un autre, plus ancien : « LAZARE — NE PAS DÉTRUIRE ».', choices: [
      { id: 'open', label: 'L’ouvrir', text: 'Des rapports jaunis, signés I. H.', archive: 'a02', effects: { research: 10 }, next: 'exit' },
      { id: 'take', label: 'Emporter tout le carton', text: 'Lourd, voyant, mais complet.', archive: 'a06', effects: { research: 14, suspicion: 5 }, next: 'exit' }
    ]},
    exit: { art: ['events', 'investigation'], text: 'Des pas dans l’escalier. Un vigile.', choices: [
      { id: 'bluff', label: 'Jouer le technicien pressé', text: '« Inventaire. » Il hoche la tête et repart.', end: true },
      { id: 'wait', label: 'Attendre dans le noir', text: 'Vingt minutes immobile. Il ne descend pas.', end: true }
    ]}
  }},
  { id: 'river_bridge', title: 'Sous le pont de la Lys', place: 'Berges de la Lys', acts: [3, 4, 5, 6], minDay: 4, time: 4, withSubject: true, requiresFlag: 'revenantsExist', summary: 'Une rumeur : des silhouettes recousues se réunissent sous le pont. Le sujet veut les voir.', nodes: {
    start: { art: ['missions', 'stormdrain'], text: 'Un feu dans un bidon, six ombres autour. L’une se lève : c’est un revenant que vous n’avez jamais vu.', explicit: 'Un feu dans un bidon. Six ombres autour, recousues de toutes les teintes ; l’une porte encore une étiquette d’orteil.', choices: [
      { id: 'greet', label: 'Laisser le sujet s’approcher seul', check: { stat: 'empathy', min: 25 }, text: 'Ils se touchent les coutures, comme un salut. Quelqu’un rit.', effects: { empathy: 4, trust: 4, stress: -6 }, next: 'talk', fail: { text: 'Le sujet hésite, recule. Les autres le regardent avec méfiance.', effects: { stress: 6 }, next: 'talk' } },
      { id: 'approach', label: 'S’avancer en premier', text: '« Le docteur », dit l’un d’eux. Ils savent qui vous êtes.', effects: { suspicion: 1 }, next: 'talk' }
    ]},
    talk: { art: ['events', 'gift'], text: 'Ils parlent de l’hiver, des soins qui manquent, d’un dessin d’une porte et d’une mer qu’ils se passent de main en main.', choices: [
      { id: 'help', label: 'Leur laisser des soins', costs: { antiseptic: 1 }, text: 'Ils vous remercient d’un geste : deux doigts sur une couture.', effects: { ethics: 3, trust: 3 }, archive: 'a17', end: true },
      { id: 'study', label: 'Les examiner un par un', text: 'Des données précieuses. Ils vous laissent faire, sans rien dire.', effects: { research: 12, trust: -3 }, end: true }
    ]}
  }},
  { id: 'halden_house', title: 'La maison d’Ilse Halden', place: 'Villa aux volets clos, quartier de la gare', acts: [4, 5, 6], minDay: 5, time: 5, withSubject: false, summary: 'L’adresse d’ORPHÉE a fini par vous parvenir. La maison semble vide.', nodes: {
    start: { art: ['missions', 'relay'], text: 'Une serre morte, des volets clos, une porte de service mal fermée.', choices: [
      { id: 'enter', label: 'Entrer par la serre', text: 'Des plantes sèches, une odeur de papier et de désinfectant.', next: 'study' }
    ]},
    study: { art: ['events', 'memory_fragment'], text: 'Un bureau couvert de dossiers. Une photo d’une jeune femme en blouse devant un caisson : Ilse, 1991.', choices: [
      { id: 'letters', label: 'Lire les lettres', text: 'Des lettres à une sœur, jamais envoyées.', archive: 'a05', effects: { research: 6 }, next: 'safe' },
      { id: 'orders', label: 'Fouiller les tiroirs', text: 'Un ordre de fermeture, annoté à la main.', archive: 'a09', effects: { research: 8 }, next: 'safe' }
    ]},
    safe: { art: ['events', 'final_audit'], text: 'Un coffre ouvert. Dedans, un seul feuillet, et une enveloppe à votre nom.', choices: [
      { id: 'read', label: 'Ouvrir l’enveloppe', text: '« Si je meurs avant la fin, continuez. Pas pour moi. Pour savoir. »', archive: 'a16', effects: { research: 6, stress: 4 }, end: true },
      { id: 'burn', label: 'Brûler l’enveloppe sans la lire', text: 'Vous ne saurez jamais. C’est peut-être mieux.', effects: { ethics: 2, stress: -4 }, end: true }
    ]}
  }}
];

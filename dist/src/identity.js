// Extension « Identités résiduelles » — enquêtes sur les donneurs, souvenirs
// contradictoires et choix sur la propriété de l'identité (GAME_DESIGN.md §15).
// Données pures : la logique vit dans logic.js.

export const IDENTITY_RULES = Object.freeze({
  time: 2,
  costs: Object.freeze({ research: 6, power: 2 }),
  minDay: 2,
  stanceThreshold: 4,
  effects: Object.freeze({ cognition: 1.2, empathy: 0.8, stress: 6, trust: 1 })
});

// Un fragment par emplacement corporel. Le nom du donneur reste anonymisé
// (code donneur du marché) ; seuls des éléments de vie fictifs émergent.
export const DONOR_FRAGMENTS = Object.freeze({
  brain: { title: 'La correctrice', life: 'Une correctrice de nuit dans une imprimerie, morte d’un anévrisme à son poste.', memory: 'Le sujet aligne les objets au millimètre et corrige les étiquettes mal orthographiées du laboratoire.', explicit: 'On l’a retrouvée face contre les épreuves, le sang de l’oreille séché sur le papier. Le sujet passe le doigt sur son propre conduit auditif, encore et encore.' },
  head: { title: 'Le visage prêté', life: 'Un jeune homme sans papiers, identifié seulement par une photo d’hôpital.', memory: 'Le sujet sourit d’une manière qui ne lui appartient pas, puis se couvre la bouche, gêné.', explicit: 'Le dossier mentionne une mâchoire fracturée par une portière. Les points sous le menton s’ouvrent quand le sujet tente ce sourire.' },
  torso: { title: 'Le docker', life: 'Un docker des quais, quarante ans de charges lourdes, mort d’un arrêt cardiaque dans un conteneur.', memory: 'Le sujet se cambre pour soulever des poids imaginaires et grimace aux mêmes endroits du dos.', explicit: 'Trois jours dans un conteneur en plein été : le tronc portait déjà les marbrures vertes du ventre quand il a été prélevé.' },
  heart: { title: 'La coureuse', life: 'Une coureuse de fond fauchée à l’aube par un chauffard.', memory: 'Au lever du jour, le rythme cardiaque du sujet accélère sans effort, comme pour un départ.', explicit: 'Le cœur est le seul organe intact ; le reste du corps avait été traîné sur quarante mètres.' },
  lungs: { title: 'Le chanteur', life: 'Un chanteur de bar, fumeur, mort d’une overdose dans une loge.', memory: 'Le sujet fredonne des intervalles justes sur une respiration rauque et sifflante.', explicit: 'Les poumons gardent la suie de trente ans de tabac ; le sujet tousse parfois une glaire noire qu’il regarde avec curiosité.' },
  leftArm: { title: 'L’horlogère', life: 'Une horlogère gauchère, retraitée, morte de vieillesse.', memory: 'La main gauche du sujet démonte et remonte les petits mécanismes avec une précision qu’il ne comprend pas.', explicit: 'La peau du bras, plus vieille de cinquante ans que le reste, se fripe et se déchire au moindre frottement des sangles.' },
  rightArm: { title: 'Le boxeur', life: 'Un boxeur amateur mort après un combat clandestin.', memory: 'Le poing droit se serre tout seul quand quelqu’un élève la voix.', explicit: 'Les phalanges sont soudées par d’anciennes fractures ; l’ongle du majeur a été arraché pendant le dernier combat et n’a jamais repoussé.' },
  leftLeg: { title: 'La danseuse', life: 'Une danseuse de ballet, suicidée après une blessure qui avait mis fin à sa carrière.', memory: 'Le sujet se met sur la pointe du pied gauche quand il croit que personne ne regarde.', explicit: 'La cicatrice chirurgicale du genou, celle qui l’a brisée, croise maintenant votre propre suture en une croix boursouflée.' },
  rightLeg: { title: 'Le fugitif', life: 'Un homme recherché, mort de froid sous un pont en fuyant la police.', memory: 'La jambe droite tressaille au bruit des sirènes, prête à courir.', explicit: 'Les orteils étaient noirs de gelure : vous en avez amputé deux avant la greffe. Le sujet compte encore jusqu’à cinq en les touchant.' }
});

export const IDENTITY_STANCES = Object.freeze({
  synthesis: { id: 'synthesis', title: 'Une mosaïque reconnue', text: 'Vous lui racontez chaque donneur et l’aidez à faire de ces fragments une histoire qui est la sienne.', explicit: 'Vous posez sa main sur chaque couture en nommant la personne morte de l’autre côté du fil. Il apprend la carte de son corps comme on apprend un cimetière.', effects: { trust: 10, empathy: 4, cognition: 3, stress: 8, attachment: 4, ethics: 3 } },
  heritage: { id: 'heritage', title: 'Rendre un nom', text: 'Vous désignez la donneuse de l’encéphale comme son identité « véritable » et l’orientez vers sa vie passée.', explicit: 'Vous lui montrez la photo de la correctrice et répétez son nom. Il le répète, en caressant la cicatrice circulaire de son crâne, puis pleure avec les yeux d’un autre.', effects: { cognition: 5, research: 10, stress: 12, trust: 2, attachment: -3, ethics: -1 } },
  erasure: { id: 'erasure', title: 'Effacer les fantômes', text: 'Vous détruisez les dossiers et conditionnez le sujet à ignorer les souvenirs intrusifs.', explicit: 'Les dossiers brûlent. Chaque fois qu’un geste étranger revient, vous claquez des doigts jusqu’à ce qu’il se fige. Les gestes disparaissent ; quelque chose d’autre aussi.', effects: { obedience: 6, cognition: -2, empathy: -3, trust: -7, stress: -6, ethics: -3 } }
});

export function createIdentityState() {
  return { revealed: [], stance: null, lastDay: -1 };
}

export function sanitizeIdentity(input, slotIds) {
  const base = createIdentityState();
  if (!input || typeof input !== 'object' || Array.isArray(input)) return base;
  const known = new Set(slotIds);
  base.revealed = [...new Set((Array.isArray(input.revealed) ? input.revealed : []).filter((id) => known.has(id)))];
  base.stance = Object.hasOwn(IDENTITY_STANCES, input.stance) ? input.stance : null;
  const lastDay = Number(input.lastDay);
  base.lastDay = Number.isInteger(lastDay) && lastDay >= -1 && lastDay <= 10000 ? lastDay : -1;
  return base;
}

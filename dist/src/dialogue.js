// Conversations ramifiées avec le sujet (GAME_DESIGN.md §17).
// Le sujet s'exprime selon son stade cognitif : gestes, fragments, parole.
// Données pures ; la logique vit dans logic.js.

export const DIALOGUE_RULES = Object.freeze({ time: 0.75, cooldownHours: 5 });

export const DIALOGUE_STAGES = Object.freeze([
  { id: 'gestural', label: 'Gestes', max: 25 },
  { id: 'fragments', label: 'Fragments', max: 45 },
  { id: 'speech', label: 'Parole', max: Infinity }
]);

// Chaque nœud : line = { gestural, fragments, speech } (réplique du sujet selon son stade),
// explicit (variante crue optionnelle), replies = [{ id, text, effects, next? , close }].
export const DIALOGUE_TOPICS = [
  { id: 'first_contact', title: 'Premier contact', requires: {}, nodes: {
    start: { line: { gestural: 'Il suit votre main des yeux. Quand vous parlez, il incline la tête, comme pour isoler votre voix du bourdonnement.', fragments: '« Toi… ici. Toujours ici ? »', speech: '« Vous êtes là chaque fois que j’ouvre les yeux. Pourquoi ? »' }, explicit: 'Il tend la main vers votre visage ; un fil de suture pend de son poignet et laisse une trace humide sur votre joue.', replies: [
      { id: 'stay', text: 'Je reste. Tu n’es pas seul.', effects: { trust: 6, attachment: 3, stress: -4, ethics: 1 }, next: 'stay' },
      { id: 'work', text: 'Je dois te surveiller. C’est mon travail.', effects: { obedience: 2, trust: 1 }, next: 'work' },
      { id: 'silence', text: 'Ne rien dire et noter sa réaction.', effects: { research: 3, stress: 3, trust: -2 }, close: 'Il attend une réponse qui ne vient pas, puis détourne les yeux.' }
    ]},
    stay: { line: { gestural: 'Il pose sa paume à plat sur la vôtre. Elle est froide et ne tremble pas.', fragments: '« Pas seul. » Il répète le mot deux fois, pour le garder.', speech: '« Alors je n’ai pas besoin d’avoir peur quand la lumière s’éteint. »' }, replies: [
      { id: 'promise', text: 'Promis.', effects: { trust: 4, attachment: 2 }, close: 'Il ferme les yeux, et pour la première fois s’endort sans sursauter.' },
      { id: 'honest', text: 'Je ne peux pas tout promettre.', effects: { cognition: 1, trust: 2, empathy: 1 }, close: 'Il hoche la tête lentement. Il préfère la vérité à une promesse.' }
    ]},
    work: { line: { gestural: 'Il regarde vos instruments, puis vous. Il imite votre geste de prise de notes.', fragments: '« Travail. Moi… travail ? »', speech: '« Je suis votre travail. Est-ce que je suis aussi autre chose ? »' }, replies: [
      { id: 'more', text: 'Tu es beaucoup plus que ça.', effects: { trust: 4, empathy: 1, ethics: 1 }, close: 'Il ne comprend pas tout, mais il retient le ton.' },
      { id: 'yes', text: 'Pour l’instant, oui.', effects: { obedience: 3, trust: -3, stress: 3, ethics: -1 }, close: 'Il se rallonge sans un geste de plus.' }
    ]}
  }},
  { id: 'name', title: 'Son nom', requires: { cognition: 18 }, nodes: {
    start: { line: { gestural: 'Quand vous prononcez son nom, il touche sa poitrine, puis la vôtre, interrogatif.', fragments: '« {name}… c’est moi ? Qui a dit ? »', speech: '« {name}. Vous l’avez choisi. Est-ce qu’il était à quelqu’un d’autre avant moi ? »' }, replies: [
      { id: 'yours', text: 'Il est à toi. Seulement à toi.', effects: { trust: 5, attachment: 3, cognition: 1 }, close: 'Il le répète à voix basse, en entier, comme on essaie un vêtement neuf.' },
      { id: 'choose', text: 'Tu pourras en choisir un autre un jour.', effects: { cognition: 2, empathy: 1, obedience: -1, ethics: 2 }, close: 'Il réfléchit longtemps. Puis : « Pas maintenant. Celui-là d’abord. »' },
      { id: 'label', text: 'C’est une désignation de protocole.', effects: { obedience: 2, trust: -4, stress: 4, ethics: -1 }, close: 'Il ne prononce plus son nom de la journée.' }
    ]}
  }},
  { id: 'pain', title: 'La douleur', requires: { minDay: 2 }, nodes: {
    start: { line: { gestural: 'Il appuie sur une jonction de l’épaule et grimace, puis vous montre l’endroit.', fragments: '« Ça… tire. Ici. Pourquoi ça tire ? »', speech: '« Les coutures me font mal quand il fait froid. Est-ce que ça s’arrêtera ? »' }, explicit: 'Sous la pression de ses doigts, la jonction laisse perler un liquide clair et rosé ; il le goûte, perplexe.', replies: [
      { id: 'explain', text: 'Ce sont les endroits où ton corps se soude. Je vais t’aider.', effects: { trust: 4, cognition: 1, stress: -3 }, close: 'Il vous laisse examiner l’épaule sans se raidir.' },
      { id: 'endure', text: 'Tu dois apprendre à le supporter.', effects: { obedience: 3, stress: 4, fear: 2 }, close: 'Il serre les dents. Il ne vous montrera plus ses douleurs.' },
      { id: 'sedate', text: 'Je peux t’endormir quand ça arrive.', effects: { stress: -6, trust: 1, cognition: -0.5 }, close: 'Il accepte. Il vous regarde préparer la seringue avec une confiance qui vous gêne.' }
    ]}
  }},
  { id: 'outside', title: 'Le dehors', requires: { minDay: 3, perception: 22 }, nodes: {
    start: { line: { gestural: 'Il fixe le soupirail. Un rai de lumière orange traverse la poussière ; il tend la main pour l’attraper.', fragments: '« Là-haut… bruit. Gens ? »', speech: '« J’entends des voix au-dessus. Des enfants. Est-ce que je peux les voir ? »' }, replies: [
      { id: 'describe', text: 'Lui décrire la rue, les gens, la ville.', effects: { cognition: 2, perception: 1, trust: 3, stress: -2 }, next: 'dream' },
      { id: 'danger', text: 'Dehors, on te ferait du mal.', effects: { fear: 5, obedience: 2, stress: 4 }, close: 'Il s’éloigne du soupirail et n’y retourne plus.' },
      { id: 'someday', text: 'Un jour. Quand tu seras prêt.', effects: { trust: 4, attachment: 2 }, close: 'Il garde la main levée vers la lumière jusqu’à ce qu’elle disparaisse.' }
    ]},
    dream: { line: { gestural: 'Il ferme les yeux et bouge les doigts, comme s’il marchait dans la rue avec eux.', fragments: '« Ville. Grande. Moi… dedans ? »', speech: '« Si je mettais un manteau, est-ce qu’ils verraient que je suis cousu ? »' }, replies: [
      { id: 'truth', text: 'Oui, sans doute. C’est pour ça qu’il faut attendre.', effects: { cognition: 1, trust: 3, stress: 2 }, close: 'Il hoche la tête, grave. Il comprend le prix du dehors.' },
      { id: 'lie', text: 'Non, personne ne verrait rien.', effects: { trust: 2, stress: -3, ethics: -1 }, close: 'Il sourit. Vous savez que vous devrez un jour corriger ce mensonge.' }
    ]}
  }},
  { id: 'donors', title: 'Les autres', requiresIdentity: 1, nodes: {
    start: { line: { gestural: 'Il touche successivement son bras, sa jambe, son visage, puis compte sur ses doigts.', fragments: '« Pas seulement moi. D’autres… dedans. »', speech: '« Il y a des gens à l’intérieur de moi. Je les sens quand je dors. Est-ce qu’ils sont morts ? »' }, explicit: 'Il gratte la couture de son avant-bras jusqu’à l’ouvrir d’un centimètre, comme pour regarder qui est dessous.', replies: [
      { id: 'yes', text: 'Oui. Ils sont morts, et une part d’eux vit en toi.', effects: { cognition: 2, empathy: 3, stress: 6, trust: 4, ethics: 2 }, next: 'grief' },
      { id: 'soft', text: 'Ce sont des souvenirs, rien de plus.', effects: { stress: -2, cognition: 1 }, close: 'Il n’insiste pas, mais il ne vous croit pas tout à fait.' },
      { id: 'deny', text: 'Il n’y a que toi.', effects: { trust: -4, stress: 3, ethics: -2 }, close: 'Il vous regarde longtemps, puis retourne compter ses doigts.' }
    ]},
    grief: { line: { gestural: 'Il se recroqueville et se balance doucement.', fragments: '« Triste… pour eux. »', speech: '« Alors je dois vivre pour eux aussi. C’est lourd. »' }, replies: [
      { id: 'share', text: 'On portera ça ensemble.', effects: { attachment: 4, trust: 4, stress: -4 }, close: 'Il appuie son front contre votre épaule. Il est froid, et il pleure sans larmes.' },
      { id: 'free', text: 'Tu ne leur dois rien.', effects: { cognition: 1, obedience: -1, stress: -2 }, close: 'Il réfléchit. « Je leur dois au moins de m’en souvenir. »' }
    ]}
  }},
  { id: 'fear_of_you', title: 'La peur', requiresAny: [{ fear: 45 }, { aggression: 45 }], nodes: {
    start: { line: { gestural: 'Il recule dès que vous approchez. Ses épaules se lèvent et ses mains se ferment.', fragments: '« Toi… fais mal ? »', speech: '« Quand vous prenez les sangles, est-ce que c’est pour me punir ? »' }, replies: [
      { id: 'apologize', text: 'Je te demande pardon.', effects: { trust: 7, fear: -5, aggression: -3, ethics: 2 }, close: 'Il ne s’approche pas, mais il arrête de reculer.' },
      { id: 'rules', text: 'Seulement si tu désobéis.', effects: { obedience: 4, fear: 4, aggression: 3, ethics: -2 }, close: 'Il baisse les yeux. Vous avez gagné un sujet docile et perdu quelque chose.' },
      { id: 'kneel', text: 'S’asseoir par terre, à sa hauteur, sans parler.', effects: { fear: -4, trust: 4, stress: -3 }, close: 'Au bout d’une heure, il vient s’asseoir à deux mètres de vous.' }
    ]}
  }},
  { id: 'music', title: 'La musique', requires: { minDay: 4, empathy: 20 }, nodes: {
    start: { line: { gestural: 'Il tapote un rythme régulier sur le bord de la couchette, toujours le même.', fragments: '« Ça… dans la tête. Tam, tam-tam. »', speech: '« Il y a un air que je connais sans l’avoir jamais entendu. Vous pouvez le chanter ? »' }, replies: [
      { id: 'hum', text: 'Fredonner avec lui.', effects: { empathy: 2, trust: 4, stress: -6, attachment: 2 }, close: 'Vous trouvez l’air ensemble. Il chante faux, avec une gorge qui n’est pas la sienne, et sourit.' },
      { id: 'record', text: 'Enregistrer le rythme pour l’analyser.', effects: { research: 6, cognition: 1 }, close: 'Il s’arrête dès qu’il voit le micro.' }
    ]}
  }},
  { id: 'death', title: 'La mort', requires: { minDay: 6, cognition: 35 }, nodes: {
    start: { line: { gestural: 'Il observe une mouche morte sur le rebord, la pousse du doigt, puis vous regarde.', fragments: '« Elle… finie. Moi aussi, un jour ? »', speech: '« Je suis fait de morts. Est-ce que je suis vivant, ou juste moins mort qu’eux ? »' }, replies: [
      { id: 'alive', text: 'Tu respires, tu choisis, tu ressens. Tu es vivant.', effects: { trust: 4, cognition: 2, stress: -3, ethics: 1 }, next: 'end' },
      { id: 'unknown', text: 'Je ne sais pas. Personne ne sait.', effects: { cognition: 3, empathy: 1, stress: 3 }, next: 'end' },
      { id: 'tool', text: 'Tu fonctionnes. C’est tout ce qui compte.', effects: { obedience: 3, trust: -5, ethics: -2 }, close: 'Il range la mouche dans sa main fermée et ne la rouvre plus.' }
    ]},
    end: { line: { gestural: 'Il pose la main sur son cœur greffé et compte les battements.', fragments: '« Combien… de temps ? »', speech: '« Si je me dégrade, vous me laisserez partir, ou vous me recoudrez encore ? »' }, explicit: '« Si je pourris, vous me couperez en morceaux pour en faire un autre ? » Il désigne les bacs de chutes au fond de la pièce.', replies: [
      { id: 'choice', text: 'Ce sera ton choix.', effects: { trust: 6, cognition: 1, obedience: -2, ethics: 3 }, close: 'Il hoche la tête. C’est la réponse qu’il attendait.' },
      { id: 'repair', text: 'Je te réparerai toujours.', effects: { attachment: 4, trust: 2, stress: -2 }, close: '« Même si ce n’est plus moi ? » Vous n’avez pas de réponse.' }
    ]}
  }},
  { id: 'operator', title: 'Votre passé', requires: { minDay: 7, trust: 45 }, nodes: {
    start: { line: { gestural: 'Il vous tend vos propres lunettes, oubliées, et attend.', fragments: '« Toi… avant ? Avant moi ? »', speech: '« Vous connaissez tout de moi. Moi, je ne sais rien de vous. Qui étiez-vous avant ? »' }, replies: [
      { id: 'confess', text: 'J’étais chirurgien. J’ai tué un patient par erreur.', effects: { trust: 8, empathy: 3, attachment: 3, stress: 3, ethics: 2 }, close: 'Il réfléchit, puis pose sa main recousue sur la vôtre. « Moi, vous ne m’avez pas tué. »' },
      { id: 'deflect', text: 'Ça n’a pas d’importance.', effects: { trust: -2 }, close: 'Il range les lunettes dans votre poche, sans insister.' }
    ]}
  }},
  { id: 'future', title: 'Après', requires: { minDay: 10, cognition: 40 }, nodes: {
    start: { line: { gestural: 'Il dessine une porte sur le sol poussiéreux, puis un chemin derrière.', fragments: '« Après… quoi ? Après ici ? »', speech: '« Les inspecteurs vont venir, n’est-ce pas ? Qu’est-ce qu’on devient, vous et moi ? »' }, replies: [
      { id: 'together', text: 'On partira ensemble.', effects: { attachment: 5, trust: 5, stress: -3 }, close: 'Il efface la porte et en dessine deux.' },
      { id: 'his', text: 'Ce sera à toi de décider.', effects: { cognition: 2, obedience: -2, trust: 4, ethics: 2 }, close: 'Il regarde son dessin longtemps, comme une carte.' },
      { id: 'orders', text: 'Tu feras ce que je dirai.', effects: { obedience: 5, trust: -5, aggression: 2, ethics: -2 }, close: 'Il efface la porte avec son pied.' }
    ]}
  }}
];

// Visites de PNJ : même moteur, interlocuteur différent, réplique unique (pas de stade).
import { MORGUE_TOPICS } from './morgue.js';
import { FARM_TOPICS } from './farm.js';
import { CAISSON_TOPICS } from './caisson.js';

export const NPCS = {
  sorel: { name: 'Dr Nadia Sorel', role: 'Médecin légiste, CHU Saint-Aubert' },
  gendre: { name: 'Commandant Gendre', role: 'Cellule Hermès' },
  lazarus: { name: 'Lazarus', role: 'Revenant libre' },
  elise: { name: 'Élise Delorme', role: 'Fille des fermiers' },
  delorme: { name: 'Jean Delorme', role: 'Propriétaire de la ferme' },
  ilse: { name: 'Ilse Halden', role: 'ORPHÉE' },
  anselme: { name: 'Victor Anselme', role: 'Fondation Asclépios' },
  agathe: { name: 'Sœur Agathe', role: 'Les Veilleurs' },
  ferrand: { name: 'Mme Ferrand', role: 'Voisine du rez-de-chaussée' },
  vasquez: { name: 'Vasquez', role: 'Receleur des quais' }
};

const say = (text) => ({ gestural: text, fragments: text, speech: text });

export const NPC_TOPICS = [
  { id: 'ferrand_visit', npc: 'ferrand', title: 'On frappe à la porte', requires: { minDay: 3, suspicion: 25 }, nodes: {
    start: { line: say('« Bonsoir docteur. Excusez-moi… vous travaillez la nuit ? J’entends des machines. Et parfois… une voix. »'), replies: [
      { id: 'freezer', text: 'Un vieux congélateur et la radio, madame Ferrand.', effects: { suspicion: -4 }, relation: { ferrand: -2 }, close: 'Elle hoche la tête, pas tout à fait convaincue, et redescend.' },
      { id: 'research', text: 'Je fais des recherches. Rien de dangereux.', effects: { suspicion: 2 }, relation: { ferrand: 4 }, next: 'lucas' },
      { id: 'gaslight', text: 'Vous entendez des choses, madame Ferrand.', effects: { suspicion: 6, ethics: -1 }, relation: { ferrand: -8 }, close: 'Son visage se ferme. Le lendemain, elle parle au gardien.' }
    ]},
    lucas: { line: say('« Mon fils Lucas a disparu il y a trois semaines. La police dit qu’il est majeur, qu’il reviendra. Si vous voyez quelque chose… n’importe quoi… »'), explicit: '« On a retrouvé son vélo près des quais. Ils ont dit qu’il n’y avait pas de sang. Comme si c’était une bonne nouvelle. »', replies: [
      { id: 'promise', text: 'Je vous préviendrai. Promis.', effects: { ethics: -1, stress: 2 }, relation: { ferrand: 6 }, close: 'Elle vous serre la main. Derrière la porte, quelqu’un respire très doucement.' },
      { id: 'tea', text: 'Entrez boire un thé… à l’étage, chez vous.', effects: { suspicion: -6 }, relation: { ferrand: 8 }, close: 'Vous l’écoutez parler de Lucas pendant une heure. Vous retenez tout.' },
      { id: 'close', text: 'Je suis désolé. Bonne nuit.', relation: { ferrand: -4 }, close: 'Vous refermez. Vous restez longtemps le front contre la porte.' }
    ]}
  }},
  { id: 'vasquez_offer', npc: 'vasquez', title: 'Appel de Vasquez', requires: { minDay: 2 }, nodes: {
    start: { line: say('« Docteur ! Arrivage frais ce matin. Ne me demandez pas d’où, je ne vous demande pas pourquoi. Deux stabilisants, prix d’ami. »'), replies: [
      { id: 'buy', text: 'J’achète. 90 crédits.', costs: { credits: 90 }, effects: { stabilizer: 2, suspicion: 3 }, relation: { vasquez: 4 }, close: 'Un coursier dépose une glacière une heure plus tard. Elle est encore froide.' },
      { id: 'where', text: 'D’où viennent-ils, exactement ?', effects: { ethics: 1 }, relation: { vasquez: -3 }, next: 'source' },
      { id: 'refuse', text: 'Pas aujourd’hui.', relation: { vasquez: -1 }, close: '« Comme vous voulez. Les prix montent, docteur. Toujours. »' }
    ]},
    source: { line: say('« Une clinique qui ferme, des familles qui ne réclament pas. Tout le monde y gagne. Sauf ceux qui sont déjà morts, et ils ne se plaignent pas. »'), explicit: '« Une clinique qui ferme. Un incendie de squat. Un type sur les quais qui ne s’est pas relevé. Je ne tue personne, docteur, je ramasse. »', replies: [
      { id: 'buy', text: 'J’achète quand même.', costs: { credits: 90 }, effects: { stabilizer: 2, suspicion: 3, ethics: -1 }, relation: { vasquez: 2 }, close: 'Vous payez. Vous évitez de regarder l’étiquette sur la glacière.' },
      { id: 'leave', text: 'Raccrocher.', effects: { ethics: 1 }, relation: { vasquez: -4 }, close: 'Il rappelle deux fois. Vous ne décrochez pas.' }
    ]}
  }}
];

NPC_TOPICS.push(...MORGUE_TOPICS, ...FARM_TOPICS, ...CAISSON_TOPICS);

export const DIALOGUE_TOPIC_IDS = new Set([...DIALOGUE_TOPICS, ...NPC_TOPICS].map((topic) => topic.id));

export function dialogueStage(cognition = 0) {
  return DIALOGUE_STAGES.find((stage) => cognition < stage.max) || DIALOGUE_STAGES.at(-1);
}

export function createDialogueState() {
  return { seen: [], lastHour: -100, relations: {} };
}

export function sanitizeDialogue(input) {
  const base = createDialogueState();
  if (!input || typeof input !== 'object' || Array.isArray(input)) return base;
  base.seen = [...new Set((Array.isArray(input.seen) ? input.seen : []).filter((id) => DIALOGUE_TOPIC_IDS.has(id)))];
  const lastHour = Number(input.lastHour);
  base.lastHour = Number.isFinite(lastHour) && lastHour >= -100 && lastHour <= 1e6 ? lastHour : -100;
  for (const id of Object.keys(NPCS)) {
    const value = Number(input.relations?.[id]);
    if (Number.isFinite(value)) base.relations[id] = Math.max(-100, Math.min(100, Math.round(value)));
  }
  return base;
}

// Répliques courtes contextuelles (« barks ») affichées dans l'habitat
// (docs/bible/09_DIALOGUES_CINEMATICS.md §B4). Choix déterministe par heure de jeu.

export const BARKS = {
  hunger: { gestural: ['Il porte la main à sa bouche, puis à son ventre.', 'Il fixe le placard des mélanges nutritifs.'], fragments: ['« Faim. Encore. »', '« Ventre… vide. »'], speech: ['« J’ai le ventre vide d’un autre. »', '« Est-ce que la faim, c’est la mienne ou la sienne ? »'] },
  thirst: { gestural: ['Il passe sa langue sur des lèvres craquelées.'], fragments: ['« Gorge… colle. »'], speech: ['« J’ai la gorge en papier de verre. »'] },
  pain: { gestural: ['Il presse une couture et ferme les yeux.'], fragments: ['« Ça brûle. Là. »'], speech: ['« Les coutures brûlent quand je bouge. »'] },
  stress: { gestural: ['Il se balance d’avant en arrière, les mains sur les oreilles.'], fragments: ['« Trop. Trop de bruit. »'], speech: ['« Trop de lumière. Trop de bruit. Faites que ça s’arrête. »'] },
  fear: { gestural: ['Il recule contre le mur quand vous passez près des sangles.'], fragments: ['« Pas les sangles. »'], speech: ['« Ne prenez pas les sangles. S’il vous plaît. »'] },
  tired: { gestural: ['Ses paupières tombent ; il lutte pour les garder ouvertes.'], fragments: ['« Dormir… peur de dormir. »'], speech: ['« Qui dort à ma place quand je dors ? »'] },
  trust: { gestural: ['Il vous suit des yeux, détendu, et tapote la place à côté de lui.'], fragments: ['« Reste. Encore un peu. »'], speech: ['« Restez encore un peu. Je préfère quand vous êtes là. »', '« Vous avez l’air fatigué. Vous devriez dormir, vous aussi. »'] },
  idle: { gestural: ['Il observe ses mains, l’une après l’autre, comme deux inconnues.', 'Il suit une mouche du regard, fasciné.'], fragments: ['« Mains… pas pareilles. »', '« Bruit dehors. Pluie ? »'], speech: ['« Ma main gauche est plus vieille que moi. »', '« Il pleut. J’aime le bruit, je ne sais pas pourquoi. »', '« Je rêve d’un endroit où je ne suis jamais allé. »'] }
};

export const BARKS_EXPLICIT = {
  pain: ['« Quelque chose coule de mon épaule. Ça sent mauvais. »', 'Il arrache un fil de suture desséché et le regarde, perplexe.'],
  hunger: ['Il ronge le bord de ses propres doigts jusqu’à ce que vous l’arrêtiez.']
};

export function barkContext(creature) {
  const n = creature.needs; const p = creature.personality;
  if (n.nutrition < 30) return 'hunger';
  if (n.hydration < 30) return 'thirst';
  if (n.tissue < 45 || n.infection > 45) return 'pain';
  if (n.stress > 70) return 'stress';
  if (p.fear > 55) return 'fear';
  if (n.fatigue > 75) return 'tired';
  if (p.trust > 60) return 'trust';
  return 'idle';
}

export function pickBark(creature, stageId, hourIndex = 0, explicit = false) {
  if (!creature) return '';
  const context = barkContext(creature);
  const pool = [...(BARKS[context]?.[stageId] || BARKS.idle.speech), ...(explicit ? BARKS_EXPLICIT[context] || [] : [])];
  return pool[Math.abs(Math.floor(hourIndex)) % pool.length].replaceAll('{name}', creature.name || '');
}

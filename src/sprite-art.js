// Les grands atlas restent sous assets/art et ne sont lus que dans les scènes qui les utilisent.
export const SPRITE_CATALOG = new URL('../assets/art/v5/sprites/catalog.json', import.meta.url).href;
export const SPRITE_FILE_INDEX = new URL('../assets/art/v5/sprite-files.json', import.meta.url).href;

const actors = new Set([
  'subject_hoodie', 'subject_uniform', 'subject_coat', 'castor', 'pollux', 'anonyme', 'l7',
  'operator', 'ferrand', 'vasquez', 'sorel', 'nurse_night', 'guard', 'police_municipal',
  'hermes_agent', 'family', 'family_woman', 'revenant_a', 'revenant_b', 'revenant_c',
  'revenant_d', 'revenant_e', 'revenant_f', 'stray_cat', 'farm_dog'
]);
const explicitActors = new Set([
  'subject_hoodie', 'subject_uniform', 'subject_coat', 'castor', 'pollux', 'anonyme', 'l7',
  'vasquez', 'revenant_a', 'revenant_b', 'revenant_c', 'revenant_d', 'revenant_e', 'revenant_f'
]);
const explicitProps = new Set(['body_bag', 'cooler_open', 'stretcher']);

export function idleSprite(actor, explicit = false) {
  if (!actors.has(actor)) return '';
  const edition = explicit && explicitActors.has(actor) ? 'x1' : 'v5';
  return new URL(`../assets/art/${edition}/sprites/${actor}/idle.png`, import.meta.url).href;
}

const actions = Object.freeze({
  idle: [4, 6], marche: [8, 10], course: [8, 14], accroupi: [4, 6],
  interaction: [6, 8], panique: [6, 12], marche_duo: [8, 10], regard: [4, 6]
});
const watchActors = new Set(['guard', 'nurse_night', 'family', 'family_woman', 'police_municipal', 'hermes_agent']);

export function actorMotion(actor, action = 'idle', explicit = false) {
  const idle = idleSprite(actor, explicit);
  if (!idle) return null;
  const animal = actor === 'farm_dog' || actor === 'stray_cat';
  if (!Object.hasOwn(actions, action) || (animal && action !== 'marche') ||
      (action === 'marche_duo' && actor !== 'castor' && actor !== 'pollux') ||
      (action === 'regard' && !watchActors.has(actor))) action = 'idle';
  const [frames, fps] = animal && action === 'marche' ? [6, 10] : actions[action];
  const group = animal ? actor : 'humanoid';
  const layers = [
    new URL(action + '.png', idle).href,
    new URL(`../assets/art/v5/sprites/_shadows/${group}/${action}.png`, import.meta.url).href
  ];
  if (actor === 'subject_uniform') layers.unshift(new URL(`../assets/art/v5/sprites/_cart/${action}.png`, import.meta.url).href);
  return { layers, frames, fps, directions: animal ? 4 : 8 };
}

export function idleLayers(actor, explicit = false) {
  return actorMotion(actor, 'idle', explicit)?.layers || [];
}

export function propSprite(prop, explicit = false) {
  const edition = explicit && explicitProps.has(prop) ? 'x1' : 'v5';
  return new URL(`../assets/art/${edition}/props/${prop}.png`, import.meta.url).href;
}

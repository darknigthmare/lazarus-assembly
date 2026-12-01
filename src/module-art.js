// Each anatomical slot has a diagnostic film and a photograph of its matching equipment.
const slots = ['brain', 'head', 'torso', 'heart', 'lungs', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
const directory = 'assets/art/v5/modules';
const assets = new Map(slots.map(slot => [slot, {
  scan: directory + '/' + slot + '-scan.jpg',
  equipment: directory + '/' + slot + '-equipment.jpg'
}]));

export const MODULE_ART_PATHS = Object.freeze([...assets.values()].flatMap(paths => Object.values(paths)));

export function moduleArt(slot, view = 'scan') {
  const pair = assets.get(slot);
  if (!pair || (view !== 'scan' && view !== 'equipment')) return '';
  return new URL('../' + pair[view], import.meta.url).href;
}

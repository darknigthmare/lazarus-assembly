import { actScene } from './act-art.js';
import { STORY_ART } from './story-art.js';

const rooms = ['chapel', 'laundry', 'pharmacy', 'palliative', 'dock', 'roof'];
const scenes = new Map(rooms.map(room => [room, 'assets/art/v6/acts/3/' + room + '.jpg']));

export const SURFACE_ART_FILES = Object.freeze([...scenes.values()]);

export function surfaceRoomArt(room, explicit = false) {
  if (room === 'morgue' || room === 'corridor') return actScene(room, explicit);
  if (room === 'archives') return STORY_ART.excursions['hospital_records-start'];
  const path = scenes.get(room);
  return path ? new URL('../' + path, import.meta.url).href : '';
}

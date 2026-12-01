// Les illustrations du plan n’interviennent ni dans la visibilité, ni dans les collisions.
const tilesByMission = {
  lucas_room: ['floor_parquet', 'wall_plaster'],
  night_market: ['floor_dock', 'wall_steel'],
  cemetery_vigil: ['floor_grass', 'wall_stone'],
  hospital_records: ['floor_lino', 'wall_concrete'],
  river_bridge: ['floor_dock', 'wall_bridge'],
  halden_house: ['floor_villa', 'wall_villa']
};
const terrainByCode = { '~': 'floor_creak', H: 'hide', w: 'water', T: 'tomb', '*': 'plant' };
const guardTokens = {
  lucas_room: ['guard_concierge'],
  night_market: ['guard_lookout', 'guard_dealer', 'guard_docker'],
  cemetery_vigil: ['guard_keeper'],
  hospital_records: ['guard_security', 'guard_relief'],
  river_bridge: ['boat'],
  halden_house: ['dog']
};
const tiles = [...new Set([...Object.values(tilesByMission).flat(), ...Object.values(terrainByCode), 'door_open', 'door_closed', 'shelf', 'cooler', 'bandages', 'grave'])];
const tokens = ['player', 'subject', ...Object.values(guardTokens).flat()];
function artTable(version, directory, ids) {
  return Object.freeze(Object.fromEntries(ids.map((id) => [
    id, new URL(`../assets/art/${version}/${directory}/${id}.png`, import.meta.url).href
  ])));
}
export const TACTICAL_ART = Object.freeze({
  tiles: artTable('v5', 'tiles', tiles),
  tokens: artTable('v5', 'tokens', tokens),
  fx: artTable('v5', 'fx', ['vision_cone']),
  explicitTiles: artTable('x1', 'tiles', ['cooler', 'grave', 'bandages'])
});

export function terrainArt(ex, run, x, y, ch, search, explicit) {
  const theme = tilesByMission[ex.id];
  if (!theme) return null;
  const key = x + ',' + y;
  const tiles = TACTICAL_ART.tiles;
  if (ch === '#') return tiles[theme[1]];
  if (ch === 'D') return run.opened.includes(key) ? tiles.door_open : tiles.door_closed;
  if (ex.id === 'cemetery_vigil' && ch === 'T' && x === ex.map.scenes.grave.at[0] + 1 && y === ex.map.scenes.grave.at[1]) {
    return explicit ? TACTICAL_ART.explicitTiles.grave : tiles.grave;
  }
  if (ex.id === 'night_market' && search?.item === 'name') {
    return explicit && run.searched.includes(key) ? TACTICAL_ART.explicitTiles.cooler : tiles.cooler;
  }
  if (ex.id === 'river_bridge' && search?.item === 'bandages') {
    return explicit ? TACTICAL_ART.explicitTiles.bandages : tiles.bandages;
  }
  if (ex.id === 'hospital_records' && search?.turns === 2) return tiles.shelf;
  return tiles[terrainByCode[ch] || theme[0]];
}

export function guardToken(ex, index) {
  return TACTICAL_ART.tokens[guardTokens[ex.id]?.[index]];
}

// Les coordonnées viennent exclusivement du cône calculé par le moteur. Un même
// faisceau occupe plusieurs cases ; les murs et le brouillard masquent ses pixels.
export function visionArt(visible, origin, range) {
  if (!visible.length) return { arrow: '', rotation: 0, cells: [] };
  const [firstX, firstY] = visible[0].split(',').map(Number);
  const dx = firstX - origin[0], dy = firstY - origin[1];
  const horizontal = Math.abs(dx) > Math.abs(dy);
  const fx = horizontal ? Math.sign(dx) : 0;
  const fy = horizontal ? 0 : Math.sign(dy);
  const rotation = fx === 1 ? 90 : fx === -1 ? 270 : fy === 1 ? 180 : 0;
  const arrow = ['▲', '▶', '▼', '◀'][rotation / 90];
  const half = Math.floor(range / 2);
  const width = 2 * half + 1;
  const cells = visible.map((key) => {
    const [x, y] = key.split(',').map(Number);
    const offsetX = x - origin[0], offsetY = y - origin[1];
    const column = half - offsetX * fy + offsetY * fx;
    const row = range - offsetX * fx - offsetY * fy;
    const left = half ? column / (width - 1) * 100 : 50;
    const top = range > 1 ? row / (range - 1) * 100 : 50;
    const style = `background-size:${width * 100}% ${range * 100}%;background-position:${left}% ${top}%;transform:rotate(${rotation}deg)`;
    return [key, style];
  });
  return { arrow, rotation, cells };
}

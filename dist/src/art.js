const artUrl = (relativePath) => new URL(`../assets/art/v1/${relativePath}.jpg`, import.meta.url).href;

const mapArt = (category, ids) => Object.freeze(Object.fromEntries(
  ids.map((id) => [id, artUrl(`${category}/${id}`)])
));

export const ART_IDS = Object.freeze({
  core: Object.freeze(['title-subject', 'setup-capsule', 'assembly-stage', 'surgery-stage', 'lab-habitat']),
  missions: Object.freeze(['pharmacy', 'coldstore', 'scrapyard', 'archives', 'basement', 'market', 'substation', 'waterworks', 'greenhouse', 'relay', 'stormdrain', 'sorting']),
  events: Object.freeze(['night_noise', 'memory_fragment', 'power_drop', 'mirror', 'door_test', 'old_song', 'neighbor', 'fever', 'first_word', 'investigation', 'gift', 'final_audit']),
  endings: Object.freeze(['collapse', 'raid', 'escape', 'person', 'companion', 'weapon', 'release', 'research'])
});

export const ART = Object.freeze({
  core: Object.freeze({
    title: artUrl('core/title-subject'),
    setup: artUrl('core/setup-capsule'),
    assembly: artUrl('core/assembly-stage'),
    surgery: artUrl('core/surgery-stage'),
    habitat: artUrl('core/lab-habitat')
  }),
  missions: mapArt('missions', ART_IDS.missions),
  events: mapArt('events', ART_IDS.events),
  endings: mapArt('endings', ART_IDS.endings)
});

export const ART_FILE_PATHS = Object.freeze([
  ...ART_IDS.core.map((id) => `assets/art/v1/core/${id}.jpg`),
  ...ART_IDS.missions.map((id) => `assets/art/v1/missions/${id}.jpg`),
  ...ART_IDS.events.map((id) => `assets/art/v1/events/${id}.jpg`),
  ...ART_IDS.endings.map((id) => `assets/art/v1/endings/${id}.jpg`),
  'assets/art/v1/social/og-cover.jpg',
  'assets/art/v1/icons/icon-192.png',
  'assets/art/v1/icons/icon-512.png',
  'assets/art/v1/icons/icon-maskable-512.png',
  'assets/art/v1/icons/apple-touch-icon.png',
  'assets/art/v1/screenshots/desktop-title.png',
  'assets/art/v1/screenshots/mobile-title.png'
]);

export function artFor(group, id, fallback = '') {
  return ART[group]?.[id] || fallback;
}

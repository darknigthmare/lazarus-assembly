const artUrl = (relativePath) => new URL(`../assets/art/v1/${relativePath}.jpg`, import.meta.url).href;
const artV2Url = (relativePath) => new URL(`../assets/art/v2/${relativePath}.jpg`, import.meta.url).href;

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
    assembly: artV2Url('core/assembly-stage'),
    surgery: artV2Url('core/surgery-stage'),
    habitatStanding: artV2Url('core/habitat-standing'),
    habitatResting: artV2Url('core/habitat-resting')
  }),
  branding: Object.freeze({ mark: artV2Url('branding/nex-mark') }),
  subject: Object.freeze({ portrait: artV2Url('subject/portrait') }),
  tutorial: Object.freeze({
    hud: artV2Url('tutorial/time'),
    relationship: artV2Url('tutorial/relationship'),
    outside: artV2Url('tutorial/outside'),
    goal: artV2Url('tutorial/day14')
  }),
  icons: Object.freeze({
    tabs: Object.freeze({
      habitat: artV2Url('icons/tabs/habitat'),
      clinic: artV2Url('icons/tabs/clinic'),
      training: artV2Url('icons/tabs/training'),
      city: artV2Url('icons/tabs/city'),
      workshop: artV2Url('icons/tabs/workshop'),
      records: artV2Url('icons/tabs/records')
    }),
    difficulty: Object.freeze({
      story: artV2Url('icons/difficulty/story'),
      standard: artV2Url('icons/difficulty/standard'),
      survival: artV2Url('icons/difficulty/survival')
    })
  }),
  textures: Object.freeze({ grain: artV2Url('textures/nex-grain') }),
  missions: mapArt('missions', ART_IDS.missions),
  events: mapArt('events', ART_IDS.events),
  endings: mapArt('endings', ART_IDS.endings)
});

export const ART_FILE_PATHS = Object.freeze([
  ...ART_IDS.core.map((id) => `assets/art/v1/core/${id}.jpg`),
  ...ART_IDS.missions.map((id) => `assets/art/v1/missions/${id}.jpg`),
  ...ART_IDS.events.map((id) => `assets/art/v1/events/${id}.jpg`),
  ...ART_IDS.endings.map((id) => `assets/art/v1/endings/${id}.jpg`),
  'assets/art/v2/core/assembly-stage.jpg',
  'assets/art/v2/core/surgery-stage.jpg',
  'assets/art/v2/core/habitat-standing.jpg',
  'assets/art/v2/core/habitat-resting.jpg',
  'assets/art/v2/subject/portrait.jpg',
  'assets/art/v2/branding/nex-mark.jpg',
  'assets/art/v2/tutorial/time.jpg',
  'assets/art/v2/tutorial/relationship.jpg',
  'assets/art/v2/tutorial/outside.jpg',
  'assets/art/v2/tutorial/day14.jpg',
  'assets/art/v2/textures/nex-grain.jpg',
  'assets/art/v2/icons/tabs/habitat.jpg',
  'assets/art/v2/icons/tabs/clinic.jpg',
  'assets/art/v2/icons/tabs/training.jpg',
  'assets/art/v2/icons/tabs/city.jpg',
  'assets/art/v2/icons/tabs/workshop.jpg',
  'assets/art/v2/icons/tabs/records.jpg',
  'assets/art/v2/icons/difficulty/story.jpg',
  'assets/art/v2/icons/difficulty/standard.jpg',
  'assets/art/v2/icons/difficulty/survival.jpg',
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

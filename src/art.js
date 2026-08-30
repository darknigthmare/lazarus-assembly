const artUrl = (relativePath) => new URL(`../assets/art/v1/${relativePath}.jpg`, import.meta.url).href;
const artV3Url = (relativePath) => new URL(`../assets/art/v3/${relativePath}.jpg`, import.meta.url).href;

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
    assembly: artV3Url('core/assembly-stage'),
    surgery: artV3Url('core/surgery-stage'),
    habitatStanding: artV3Url('core/habitat-standing'),
    habitatResting: artV3Url('core/habitat-resting')
  }),
  branding: Object.freeze({ mark: artV3Url('branding/nex-mark') }),
  subject: Object.freeze({ portrait: artV3Url('subject/portrait') }),
  tutorial: Object.freeze({
    hud: artV3Url('tutorial/time'),
    relationship: artV3Url('tutorial/relationship'),
    outside: artV3Url('tutorial/outside'),
    goal: artV3Url('tutorial/day14')
  }),
  icons: Object.freeze({
    tabs: Object.freeze({
      habitat: artV3Url('icons/tabs/habitat'),
      clinic: artV3Url('icons/tabs/clinic'),
      training: artV3Url('icons/tabs/training'),
      city: artV3Url('icons/tabs/city'),
      workshop: artV3Url('icons/tabs/workshop'),
      records: artV3Url('icons/tabs/records')
    }),
    difficulty: Object.freeze({
      story: artV3Url('icons/difficulty/story'),
      standard: artV3Url('icons/difficulty/standard'),
      survival: artV3Url('icons/difficulty/survival')
    })
  }),
  textures: Object.freeze({ grain: artV3Url('textures/nex-grain') }),
  missions: mapArt('missions', ART_IDS.missions),
  events: mapArt('events', ART_IDS.events),
  endings: mapArt('endings', ART_IDS.endings)
});

export const ART_FILE_PATHS = Object.freeze([
  ...ART_IDS.core.map((id) => `assets/art/v1/core/${id}.jpg`),
  ...ART_IDS.missions.map((id) => `assets/art/v1/missions/${id}.jpg`),
  ...ART_IDS.events.map((id) => `assets/art/v1/events/${id}.jpg`),
  ...ART_IDS.endings.map((id) => `assets/art/v1/endings/${id}.jpg`),
  'assets/art/v3/core/assembly-stage.jpg',
  'assets/art/v3/core/surgery-stage.jpg',
  'assets/art/v3/core/habitat-standing.jpg',
  'assets/art/v3/core/habitat-resting.jpg',
  'assets/art/v3/subject/portrait.jpg',
  'assets/art/v3/branding/nex-mark.jpg',
  'assets/art/v3/tutorial/time.jpg',
  'assets/art/v3/tutorial/relationship.jpg',
  'assets/art/v3/tutorial/outside.jpg',
  'assets/art/v3/tutorial/day14.jpg',
  'assets/art/v3/textures/nex-grain.jpg',
  'assets/art/v3/icons/tabs/habitat.jpg',
  'assets/art/v3/icons/tabs/clinic.jpg',
  'assets/art/v3/icons/tabs/training.jpg',
  'assets/art/v3/icons/tabs/city.jpg',
  'assets/art/v3/icons/tabs/workshop.jpg',
  'assets/art/v3/icons/tabs/records.jpg',
  'assets/art/v3/icons/difficulty/story.jpg',
  'assets/art/v3/icons/difficulty/standard.jpg',
  'assets/art/v3/icons/difficulty/survival.jpg',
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

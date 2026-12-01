// Files correspond to the canonical content IDs in meta.js.
const plates = {
  knowledge: [
    'steady_hands', 'symmetry', 'graft_master', 'cold_chain', 'nursing', 'empath',
    'reader', 'calm_hands', 'quiet', 'cover', 'informants', 'escape_routes'
  ],
  achievements: [
    'first_wake', 'day14', 'person', 'companion', 'weapon', 'twins', 'morgue',
    'farm_refuge', 'campaign', 'l7', 'surgeon', 'all_endings_act1', 'symmetry',
    'nine_names', 'pacifist', 'saint', 'monster', 'ghost', 'talker', 'all_tapes',
    'excursion', 'all_excursions', 'graft', 'crisis', 'archives10', 'archives20',
    'knowledge', 'season4', 'six', 'autopsy'
  ],
  provenance: ['legal', 'grey', 'criminal'],
  gestures: ['examine', 'soothe', 'treat', 'crisis'],
  rooms: [
    'dorm', 'surgery', 'greenhouse', 'cistern', 'infirmary', 'classroom', 'music',
    'library', 'stasis', 'radio', 'workshop', 'escape'
  ],
  disguises: ['blouse', 'uniform']
};

function platePath(group, id) {
  return `assets/art/v5/icons/${group}/${id}.png`;
}

export const PLATE_FILE_PATHS = Object.freeze(
  Object.entries(plates).flatMap(([group, ids]) => ids.map(id => platePath(group, id)))
);

export const PLATE_ART = Object.freeze(Object.fromEntries(
  Object.entries(plates).map(([group, ids]) => [
    group,
    Object.freeze(Object.fromEntries(ids.map((id) => [
      id, new URL(`../${platePath(group, id)}`, import.meta.url).href
    ])))
  ])
));

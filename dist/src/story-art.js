// Index des images narratives livrées. Chaque nœud garde une clé stable dans les sauvegardes.
const standard = {
  events: ["asclepios_offer", "badge_revoked", "caisson_night", "coldroom_failure", "curious_intern", "elise_secret", "farm_dog", "farm_storm", "gen_aging", "gen_burial", "gen_culture", "gen_elder", "gen_festival", "gen_journalist", "gen_request_end", "gen_runaway", "gendarmes", "gendre_alone", "grieving_family", "ilse_transfer", "l7_speaks", "night_round", "one_stabilizer", "residual_waking", "sorel_drawer", "twin_bed", "twin_mirror", "twin_quarrel", "twin_song", "twin_violence", "village_cemetery", "watchers_gate", "wendt_family"],
  endings: ["campaign_asclepios", "campaign_city", "campaign_halden", "campaign_l7", "campaign_registry", "campaign_surgeon", "campaign_valmy", "farm_beast", "farm_cemetery", "farm_elise", "farm_gendarmes", "farm_refuge", "farm_transfer", "generations_flight", "generations_legacy", "morgue_accomplice", "morgue_denounced", "morgue_drawer", "morgue_named", "morgue_revenants", "morgue_roof", "twins_choir", "twins_conditioned", "twins_flight", "twins_inseparable", "twins_report", "twins_survivor"],
  excursions: ["cemetery_vigil-grave", "cemetery_vigil-guard", "cemetery_vigil-start", "halden_house-safe", "halden_house-start", "halden_house-study", "hospital_records-deep", "hospital_records-exit", "hospital_records-start", "lucas_room-letter", "lucas_room-room", "lucas_room-start", "night_market-offer", "night_market-start", "river_bridge-start", "river_bridge-talk"],
};

const explicit = {
  events: [],
  endings: ["campaign_asclepios", "campaign_city", "campaign_halden", "campaign_l7", "campaign_registry", "campaign_surgeon", "campaign_valmy", "collapse", "companion", "escape", "farm_beast", "farm_cemetery", "farm_elise", "farm_gendarmes", "farm_refuge", "farm_transfer", "generations_flight", "generations_legacy", "morgue_accomplice", "morgue_denounced", "morgue_drawer", "morgue_named", "morgue_revenants", "morgue_roof", "person", "raid", "release", "research", "twins_choir", "twins_conditioned", "twins_flight", "twins_inseparable", "twins_report", "twins_survivor", "weapon"],
  excursions: ["cemetery_vigil-grave", "lucas_room-room", "night_market-offer", "river_bridge-start"],
};

function catalog(version, groups) {
  return Object.freeze(Object.fromEntries(Object.entries(groups).map(([group, ids]) => [
    group, Object.freeze(Object.fromEntries(ids.map(id => [
      id, new URL(`../assets/art/${version}/${group}/${id}.jpg`, import.meta.url).href
    ])))
  ])));
}

export const STORY_ART = catalog('v5', standard);
export const EXPLICIT_STORY_ART = catalog('x1', explicit);
export const STORY_FILE_PATHS = Object.freeze(
  [[standard, 'v5'], [explicit, 'x1']].flatMap(([groups, version]) =>
    Object.entries(groups).flatMap(([group, ids]) => ids.map(id => `assets/art/${version}/${group}/${id}.jpg`)))
);

// Vignettes rattachées aux situations écrites. Rien ici ne change les règles du jeu.
export const EVENT_DRESSING = {
  neighbor: { actors: ['ferrand'] },
  night_round: { actors: ['guard'], light: true },
  grieving_family: { actors: ['family_woman'], props: ['morgue_drawer_closed'] },
  sorel_drawer: { actors: ['sorel'], props: ['morgue_drawer_open'] },
  residual_waking: { props: ['body_bag', 'stretcher'] },
  village_cemetery: { actors: ['police_municipal'], props: ['fresh_gravestone'] },
  coldroom_failure: { props: ['nex_table', 'cooler_closed'] },
  caisson_night: { actors: ['hermes_agent'], props: ['stasis_chamber'] }
};

export const EXCURSION_DRESSING = {
  lucas_room: { letter: { props: ['folded_hoodie'] } },
  night_market: {
    start: { actors: ['stray_cat'], props: ['cooler_pallet'] },
    offer: { actors: ['vasquez'], props: ['cooler_open'] }
  },
  cemetery_vigil: { grave: { props: ['fresh_gravestone'] } },
  hospital_records: { deep: { props: ['archive_box'] } },
  halden_house: { safe: { props: ['open_safe', 'envelope'] } }
};

export const FARM_SOURCE_PROPS = {
  coop: 'rototiller', abattoir: 'utility_van', cemetery: 'fresh_gravestone', roadside: 'dead_streetlamp'
};

export const BRIDGE_RESIDENTS = Object.freeze([
  'revenant_a', 'revenant_b', 'revenant_c', 'revenant_d', 'revenant_e', 'revenant_f'
]);

// English content pack (v1 — game data). Keys mirror src/data.js ids.
// UI chrome strings are migrated progressively (see docs/LOCALIZATION.md).

export const EN = {
  difficulties: {
    story: ['Story', 'Larger reserves and softer risks, to put narrative choices first.'],
    standard: ['Protocol', 'The intended balance between care, resources, exposure and progress.'],
    survival: ['Survival', 'An expert simulation: fast-moving needs, risky outings and fragile cover.']
  },
  slots: {
    brain: ['Encephalon', 'Brain'], head: ['Cranio-facial block', 'Head'], torso: ['Trunk', 'Torso'], heart: ['Cardiac pump', 'Heart'], lungs: ['Respiratory block', 'Lungs'],
    leftArm: ['Left arm', 'L. arm'], rightArm: ['Right arm', 'R. arm'], leftLeg: ['Left leg', 'L. leg'], rightLeg: ['Right leg', 'R. leg']
  },
  parts: {
    brain: [
      ['Mnemonic subject', 'Autobiographical echoes', 'Remarkably preserved memory networks. May trigger intrusive memories.'],
      ['Analytical subject', 'Logical processing', 'Stable executive functions, slower emotional responses.'],
      ['Protective subject', 'Attachment reflex', 'Strong social and defensive responses. Bonds quickly, copes badly with abandonment.'],
      ['Instinctive subject', 'Survival first', 'Resilient motor circuits, incomplete inhibitory control.'],
      ['Placid subject', 'Low reactivity', 'Little early agitation; slower but steady learning.']
    ],
    head: [
      ['Intact sensory block', 'Precise gaze', 'Binocular vision and hearing usable after calibration.'],
      ['Preserved vocal block', 'Speech possible', 'Larynx and articulation suited to rudimentary language.'],
      ['Traumatised facial block', 'Reduced field of view', 'Sturdy but barely expressive. Lateral perception stays limited.'],
      ['Expressive block', 'Micro-expressions', 'Well-preserved facial muscles, useful for social interaction.'],
      ['Robust block', 'Impact resistance', 'Average sensors, exceptionally stable bone structure.']
    ],
    torso: [
      ['Athletic trunk', 'Muscle reserve', 'Good mechanical stability and high energy expenditure.'],
      ['Compact trunk', 'Low consumption', 'Less powerful but easier to maintain day to day.'],
      ['Scarred trunk', 'Rejection tolerance', 'Already remodelled tissue, adapts well to mixed grafts.'],
      ['Slender trunk', 'Fine motor control', 'Light frame, suited to motor learning.'],
      ['Enduring trunk', 'Slow homeostasis', 'Recovers gradually and copes better with long rest periods.']
    ],
    heart: [
      ['High-pressure pump', 'Powerful perfusion', 'Fast response, but produces more systemic stress.'],
      ['Steady pump', 'Regular rhythm', 'Average performance, excellent consistency.'],
      ['Economical pump', 'Low consumption', 'Limited output but simpler daily upkeep.'],
      ['Reactive pump', 'Emotional response', 'Rhythm swings strongly with fear and attachment.']
    ],
    lungs: [
      ['Filtering block', 'Good oxygenation', 'Helps recovery and limits environmental complications.'],
      ['Enduring block', 'Sustained effort', 'High capacity, suited to physical outings.'],
      ['Weakened block', 'Audible breathing', 'Cheap, but increases noise and fatigue.'],
      ['Slow block', 'Calm metabolism', 'Less efficient, but steadies panic attacks.']
    ],
    leftArm: [
      ['Powerful limb', 'Brute strength', 'Heavy muscle mass, reduced precision.'],
      ['Precise limb', 'Dexterity', 'Tendons and joints suited to fine tasks.'],
      ['Robust limb', 'Low upkeep', 'Average mobility but sutures hold very well.'],
      ['Light limb', 'Quick gestures', 'Responsive and energy-cheap, less resistant.'],
      ['Damaged limb', 'Unpredictable response', 'Budget option. May cause tremors and frustration.']
    ],
    leftLeg: [
      ['Athletic locomotor limb', 'Propulsion', 'Excellent walking power, high consumption.'],
      ['Stable locomotor limb', 'Balance', 'Average range, reliable postural control.'],
      ['Long locomotor limb', 'Long stride', 'Fast in a straight line, less at ease in tight spaces.'],
      ['Compact locomotor limb', 'Low expenditure', 'Not fast, but easy to maintain.'],
      ['Stiffened locomotor limb', 'Solid footing', 'Limited joint range, very good impact resistance.']
    ]
  },
  surgery: {
    framework: ['Musculoskeletal assembly', 'Structure', 'Stabilise the nine body modules without creating excessive tension.'],
    vascular: ['Synthetic perfusion loop', 'Perfusion', 'Calibrate the flow of NEX fluid. The protocol is entirely fictional.'],
    neural: ['Neuro-electric bridge', 'Neural', 'Synchronise the motor interfaces before the first pulse.'],
    seal: ['Closure and protection', 'Closure', 'Reduce rejection zones and heat loss.'],
    pulse: ['Reanimation pulse', 'Pulse', 'Trigger the charge when the three curves converge.']
  },
  tabs: { habitat: 'Habitat', clinic: 'Clinic', training: 'Education', city: 'Outside', workshop: 'Workshop', records: 'File' },
  inventory: { nutrients: 'Nutrient blends', hydrationPacks: 'Hydration packs', antiseptic: 'Antiseptic kits', stabilizer: 'NEX stabilisers', sedative: 'Safety sedatives', scrap: 'Mechanical parts', wiring: 'Insulated wiring', memoryMedia: 'Personal archives' },
  actions: {
    feed: ['Serve a nutrient blend', 'Restores reserves and supports the tissue.'],
    hydrate: ['Hydrate the subject', 'Quickly reduces the fluid deficit.'],
    talk: ['Speak calmly', 'Builds attachment, language and emotional regulation.'],
    music: ['Sound session', 'A slow soundtrack helps measure reactions and memories.'],
    roam: ['Allow a free walk', 'Builds trust and mobility, at the risk of noise.'],
    observe: ['Silent observation', 'Reveals emotional state and yields some research.'],
    sleep: ['Controlled rest cycle', 'Lets the subject recover. Needs keep declining.'],
    clean: ['Clean the junction zones', 'Reduces complications and improves tissue integrity.'],
    stabilize: ['Apply a NEX stabiliser', 'Fictional whole-body stabilisation treatment.'],
    reinforce: ['Reinforce a joint', 'Temporarily improves motor function and mechanical integrity.'],
    sedate: ['Safety sedation', 'Calms a crisis, but harms trust and learning.'],
    diagnostic: ['Full diagnostic', 'Analyses compatibility and generates research data.'],
    light: ['Light tracking', 'Trains visual attention and coordination.'],
    balance: ['Balance course', 'Develops walking without encouraging brute force.'],
    symbols: ['Blocks and symbols', 'Links objects, sounds and intentions.'],
    gesture: ['Sign language', 'Teaches simple requests without coercion.'],
    weights: ['Progressive load', 'Builds strength. A stressed subject may grow more aggressive.'],
    emotion: ['Emotion recognition', 'Images, intonation and kind responses develop empathy.'],
    command: ['Strict conditioning', 'Fast results on obedience, at the cost of the relationship.']
  },
  upgrades: {
    coldUnit: ['Reinforced thermal unit', 'Slows tissue degradation by 12% per level.'],
    soundproofing: ['Acoustic insulation', 'Reduces noise and suspicion gains by 15% per level.'],
    filterPump: ['Closed-loop filtration', 'Slows complications and improves care.'],
    reinforcedDoor: ['Reinforced door', 'Lowers escape risk and secures crisis periods.'],
    neuralTutor: ['Neuro-cognitive tutor', 'Increases cognition, perception and empathy gains.'],
    audioRig: ['Low-frequency audio rig', 'Unlocks sound sessions and reduces ambient stress.'],
    generator: ['Backup generator', 'Automatically restores some power every morning.'],
    cameraBlind: ['Administrative masking', 'Reduces daily suspicion and the fallout of outings.'],
    restraintCage: ['Restraint cage', 'Bars sealed into the concrete. Reduces escape risk (+6 threshold per level). Moral cost on installation.'],
    gpsCollar: ['GPS outing collar', 'The subject stays tracked and recallable: a failed outing draws far less attention (failure penalty 1.55 → 1.2).']
  },
  missions: {
    pharmacy: ['Closed pharmacy annex', 'Hospital district', 'A former storeroom is due to be cleared before renovation. Access is watched from a distance.'],
    coldstore: ['Cold-storage warehouse', 'Logistics outskirts', 'Unclaimed supplies remain in a cold room soon to be dismantled.'],
    scrapyard: ['Maintenance depot', 'Railway yards', 'Electrical and mechanical parts can be salvaged from a batch bound for scrap.'],
    archives: ['Municipal archives', 'Administrative centre', 'A file linked to one of the donors might explain some residual memories.'],
    basement: ['Abandoned clinic basement', 'Old medical quarter', 'An incomplete inventory mentions experimental NEX equipment.'],
    market: ['Clandestine night market', 'Docks', 'A middleman trades supplies for components or data.'],
    substation: ['Disused substation', 'Industrial belt', 'Intact batteries could power the lab for several days.'],
    waterworks: ['Secondary pumping station', 'Underground network', 'A sealed-off bypass still holds treatment packs, filters and small pumps under seal.'],
    greenhouse: ['Automated municipal greenhouse', 'Rooftop plant', 'Nutrient crops and their irrigation reserves are to be destroyed now the programme has ended.'],
    relay: ['Experimental data relay', 'University quarter', 'An isolated server holds obsolete NEX readings and transmission hardware bound for recycling.'],
    stormdrain: ['Condemned flood gallery', 'North collector', 'A work crew left braces, waterproof cables and technical containers behind an unstable zone.'],
    sorting: ['Night sorting centre', 'Commercial ring', 'Unclaimed parcels will be scattered across several depots at dawn. A false reassignment can still divert them.']
  },
  approaches: {
    silent: ['Stealth approach', 'Low exposure. Favours perception, cognition and mobility.'],
    careful: ['Methodical approach', 'Slower, balanced and safe if the subject obeys.'],
    force: ['Direct approach', 'Fast and profitable, but noisy. Favours strength and mobility.'],
    operator: ['Go without the subject', 'You go alone. No stress for them, lower yield.']
  },
  endings: {
    collapse: ['Ending — Biological collapse', 'The tissue no longer responds. The lab falls silent again, heavy with every decision that came before.'],
    raid: ['Ending — The basement opened', 'The authorities come in before dawn. The subject is taken away as evidence, and your file becomes the official story.'],
    escape: ['Ending — The door in the night', 'The door gives way. The subject vanishes into a city that does not yet know what it has just taken in.'],
    person: ['Ending — An incomplete person', 'They know their name, make their own choices and understand your fear. You did not bring back the dead: you raised a new person.'],
    companion: ['Ending — The clandestine pact', 'They will never have an ordinary life, but they choose to stay. The lab becomes a shared refuge rather than a cage.'],
    weapon: ['Ending — Conditioned', 'They carry out every order with perfect precision. You gained control and lost everything that could have answered freely.'],
    release: ['Ending — Outside', 'You erase the traces, prepare an identity and open the door. Their first step outside belongs to them alone.'],
    twins_inseparable: ['Ending — The Inseparables', 'They never stray more than a few steps apart. Two bodies, one story: a coach, a song and you.'],
    twins_choir: ['Ending — The Choir', 'They sing every evening, and in the end you sing with them. Sister Agathe would have known the tune.'],
    twins_flight: ['Ending — Flight for two', 'One night they leave together, hand in hand, through the basement window. They left you a drawing: two figures and a door.'],
    twins_conditioned: ['Ending — The conditioned pair', 'They obey in mirror image, the same gesture at the same second. ORPHÉE is delighted. You no longer sleep.'],
    twins_report: ['Ending — The Report', 'Two subjects, a complete comparative study. Asclépios pays double, and separates them on delivery.'],
    twins_survivor: ['Ending — The Survivor', 'He is alone now. He keeps singing, leaving a silence where the other voice should be.'],
    morgue_named: ['Ending — Names returned', 'You give every drawer back a name, and the subject the right to carry them. Dr Sorel’s notebook becomes a public register.'],
    morgue_accomplice: ['Ending — The Accomplice', 'Nadia Sorel now signs the certificates knowing the truth. Two of you carry this secret, and the subject has two guardians.'],
    morgue_drawer: ['Ending — The Drawer', 'The subject lives in drawer 31, out at night, stored by day. He is your best data and your worst secret.'],
    morgue_roof: ['Ending — Over the rooftops', 'One night he climbs onto the plant roof and never comes down. A folded white coat is found by the railing.'],
    morgue_revenants: ['Ending — The Revenants', 'Lazarus comes for him. Under the Lys bridge, six of them are waiting. You are no longer the only one deciding what they become.'],
    morgue_denounced: ['Ending — The pathologist talks', 'Dr Sorel has told everything. Security finds drawer 31 open, the subject sitting inside it, waiting for you.'],
    farm_refuge: ['Ending — The farm as refuge', 'In spring, Delorme keeps his farm and you keep the barn. The subject learns to milk, to mend, to wait for the thaw.'],
    farm_elise: ['Ending — Élise and him', 'One morning the pick-up is gone. On your windscreen, a map of the coast and a note: “He wanted to see the sea.”'],
    farm_transfer: ['Ending — Halden reborn', 'Ilse Halden wakes in a body that was not made for her. She thanks you in a voice that belonged to someone else.'],
    farm_beast: ['Ending — The Beast', 'The animal tissue has taken over. He prowls the woods around the farm, and the district’s dogs no longer bark at night.'],
    farm_cemetery: ['Ending — The Cemetery', 'Your data is complete, your hands no longer shake. The village cemetery holds fewer dead than it believes.'],
    farm_gendarmes: ['Ending — The Gendarmes', 'Élise has talked. Blue lights stain the snow. The subject walks out of the barn with his hands up, as he saw on television.'],
    campaign_registry: ['Campaign ending — The Register of Names', 'The bodies are returned and named. The living revenants testify on camera. NEX becomes a matter of rights, not laboratories.'],
    campaign_city: ['Campaign ending — The City Below', 'Under Varenne, in the old sewers, a community of revenants organises itself. You are their doctor, and their guardian.'],
    campaign_asclepios: ['Campaign ending — Asclépios', 'Luxury clinics open in Geneva and Dubai. The rich buy bodies. You are scientific director, and you never go down into a basement again.'],
    campaign_halden: ['Campaign ending — Halden reborn', 'Ilse Halden lives in a composite body and runs the Caisson. The world knows nothing. She calls you “my son”.'],
    campaign_valmy: ['Campaign ending — Operation Valmy', 'Hermès razes the Caisson. L-7 burns with his tapes. You disappear into an “unregistered” facility.'],
    campaign_l7: ['Campaign ending — L-7', 'After thirty-five years, the first revenant dies with dignity, his daughter’s hand in his, finally hearing his name: Karl.'],
    campaign_surgeon: ['Campaign ending — The Surgeon', 'You have become what you feared. The last chapter is told from a subject’s point of view, leaning over your table, scalpel in hand.'],
    research: ['Ending — Lazarus Protocol', 'The data is complete, reproducible and saleable. The subject understands too late that they were never the purpose of the experiment.']
  },
  tutorial: {
    hud: ['Time matters', 'Every action moves the clock forward. Nutrition, hydration and tissue change continuously.'],
    relationship: ['Emergent behaviour', 'Trust, fear, aggression and attachment shift with the way you raise them.'],
    outside: ['The world is watching', 'Outings bring resources but raise suspicion. The lab must stay credible.'],
    goal: ['Fourteen days', 'Keep the subject stable until day 14. The ending depends on their health, their autonomy and your choices.']
  },
  twinEvents: true,
  events: {
    l7_speaks: ['L-7 speaks', 'Between two crackles of the speaker, the voice from 1996 and today’s overlap: “How long did I sleep?”', { truth: ['“Thirty-five years.”', 'He counts on his fingers, stops, starts again. “Anna is forty, then.”'], soft: ['“A long time. You’re safe.”', 'He nods. He only half believes you.'], silence: ['Note his reaction', 'He waits for an answer that does not come, as in 1996.'] }],
    gendre_alone: ['Gendre, alone and unarmed', 'Commander Gendre comes down the service stairs, hands visible. “I carried Marc Ferral’s coffin. I want to see the one who killed him.”', { show: ['Let him see L-7', 'Gendre stands in front of the caisson for a long time. “He looks older than me.” He leaves without a word.'], tapes: ['Play him tape 4', '“It was an accident,” he repeats after the tape. His voice shakes.'], refuse: ['Send him away', '“Then I’ll come back with others.”'] }],
    asclepios_offer: ['The Asclépios offer', 'Victor Anselme sets a briefcase on the bench. “The protocol, L-7 and your archives. You will never work in a basement again.”', { accept: ['Accept an advance', 'The briefcase is heavy. Anselme smiles the way people sign contracts.'], stall: ['Play for time', '“Take your time, doctor. We have plenty.”'], refuse: ['Refuse', 'He closes the briefcase. “You will regret it, and so will he.”'] }],
    watchers_gate: ['The Watchers at the gate', 'Twenty or so people, candles, photos of the missing. Sister Agathe knocks on the barracks fence.', { open: ['Go and talk to them', 'You recognise three faces in the photos. You say so. Agathe takes your hand.'], names: ['Pass them a list of names', 'An anonymous list slipped through the fence. Someone starts to cry.'], ignore: ['Ignore them', 'The candles burn until morning.'] }],
    wendt_family: ['Sergeant Wendt', 'The archives give an address: Anna Wendt, 40, a primary-school teacher in Varenne. L-7 watches you read.', { letter: ['Write a letter to his daughter with him', 'He dictates three lines, rubs them out, starts again. The letter fills a page. He signs it “Dad”.'], visit: ['Arrange a meeting', 'Anna comes at night. She recognises the way he holds his cup. She stays two hours.'], hide: ['Hide the address', 'He knows you know. He will not forgive you.'] }],
    caisson_night: ['The Night of the Caisson', 'Hermès surrounds the barracks. Asclépios has a lorry at the gate. The Watchers are singing behind the fence. Under the bridge, the Revenants wait for a signal. L-7 looks at you: “Who are you giving me to?”', { open_gates: ['Open the gates to everyone', 'The Watchers come in first, then Gendre, then the cameras. There are no secrets left.'], revenants_signal: ['Signal the Revenants', 'A lamp switched on three times. Under the bridge, six figures start walking.'], asclepios_truck: ['Load the Asclépios lorry', 'L-7 climbs in without resisting. He watches you until the doors close.'] }],
    farm_storm: ['The storm', 'It has been snowing for twelve hours. The power line has given way; the generator is coughing.', { wood: ['Feed the stove all night', 'You don’t sleep. The subject hands you the logs one by one.'], fuel: ['Burn Delorme’s diesel', 'The generator restarts. Delorme will count his cans tomorrow.'], cold: ['Let the cold in', 'The subject spends the night shivering. His fingers turn white.'] }],
    village_cemetery: ['The opened grave', 'In the village, people talk about a grave found open. The mayor calls the council together.', { attend: ['Attend the council, looking appalled', 'You even offer to pay for a camera. They thank you.'], blame: ['Blame prowlers', 'Two village youths are suspected in your place.'], stay: ['Stay at the farm', 'Your absence is noticed.'] }],
    farm_dog: ['The farm dog', 'Delorme’s old dog has growled at the subject since he arrived. Tonight it came close and sniffed him for a long time.', { pet: ['Let the subject stroke it', 'The dog lies down against him. It never leaves his side again.'], chase: ['Send the dog away', 'The subject watches it go for a long time.'], test: ['Observe his predator response', 'A second too long, and his hands close. You note everything.'] }],
    elise_secret: ['Élise knows', 'Élise saw the subject through the barn window. She said nothing to her father. She is waiting for you by the tractor.', { trust: ['Tell her the truth', 'She listens without interrupting. “Can I see him?”'], lie: ['Talk about a contagious patient', 'She pretends to believe you. She will be back.'], threaten: ['Threaten to tell her father everything', 'She goes pale. She will keep quiet, and hate you.'] }],
    gendarmes: ['The gendarmes', 'A gendarmerie car comes up the track. They are investigating disappearances in the district.', { coffee: ['Welcome them with coffee', 'You talk about the snow, the roads, Delorme. They leave.'], elise_cover: ['Let Élise answer', 'She lies for you, badly but with conviction.'], hide: ['Don’t open the door', 'They write down the pick-up’s number plate.'] }],
    coldroom_failure: ['The cold room breaks down', 'The cold-room compressor has stopped. The tissue reserves are going to turn.', { repair: ['Repair it with tractor parts', 'Three hours under the machine. Delorme won’t notice a thing.'], salvage: ['Use the tissue straight away', 'An intensive care session, before it’s too late.'], burn: ['Burn it all', 'The black smoke can be seen from the road.'] }],
    ilse_transfer: ['Ilse’s request', 'ORPHÉE is no longer an encrypted voice: Ilse Halden, 74, arrives by private ambulance. “My brain is still alive. Put it in his.”', { accept: ['Accept the transfer', 'You prepare the table. The subject understands before you do what is about to be taken from him.'], refuse: ['Refuse', 'She looks at you for a long time, then laughs. “Then you are better than me.” The ambulance leaves.'], subject_choice: ['Let the subject decide', 'He looks at the old woman, then at you. He shakes his head. She understands.'] }],
    night_round: ['The three o’clock round', 'A torch beam sweeps the glass door of the mortuary. The subject is standing between two open drawers.', { drawer: ['Hide him in a drawer', 'He steps into the cold without protest. You close it. He knocks once, softly.'], sheet: ['Lay him under a sheet', 'One more body on a trolley. He holds his breath longer than you would have thought possible.'], talk: ['Go out and talk to the guard', 'You mention a late body collection. He shrugs, but notes the time.'] }],
    grieving_family: ['The grieving family', 'A woman asks to see her brother, who died on Tuesday. Drawer 22 is empty: his left arm is on your subject.', { lie: ['Say the body was transferred', 'She signs a form without reading it. You keep the pen in your pocket all night.'], show: ['Show her the body, prepared', 'You drape the body to hide what is missing. She cries, talks to him, and leaves at peace.'], subject: ['Let the subject see her from afar', 'He watches her through the glass. His left hand rises by itself, as if to wave.'] }],
    sorel_drawer: ['Sorel opens the drawer', 'Dr Sorel pulls out drawer 31. Empty. “There was a man in here yesterday. Do you know where he is?”', { truth: ['“He’s alive, Nadia.”', 'She stands still for a long time. Then: “Show me.” She tells no one. Not yet.'], cover: ['“A register error.”', 'She checks the register in front of you. The error is too neat to be true.'], threat: ['“Help me, or I’ll say it was you.”', 'Her face falls apart. She will sign whatever is needed. She will never forgive you.'] }],
    residual_waking: ['A body wakes', 'In drawer 9, an unclaimed body moves its fingers. The traces of NEX you left in the cooling system were enough.', { end: ['Stop this waking', 'You cut the circuit and wait for the fingers to go still. The subject watched it all.'], study: ['Observe and measure', 'Twenty minutes of exceptional data. The subject bangs on the glass for you to stop.'], subject_calm: ['Let the subject hold its hand', 'The subject holds the cold hand until it stops. He only lets go afterwards.'] }],
    curious_intern: ['The curious junior doctor', 'A junior doctor saw you leave the pharmacy with a bag. He asks casual-sounding questions in the canteen.', { friend: ['Buy him a coffee and a story', 'A story about a preservation protocol. He is impressed, and a little jealous.'], report: ['Report him for theft in your place', 'He is suspended. Nobody will believe him any more.'], ignore: ['Do nothing', 'He keeps asking his questions.'] }],
    badge_revoked: ['The revoked badge', 'Your badge flashes red at the gate. Security has opened an internal inquiry.', { sorel_badge: ['Use Dr Sorel’s badge', 'She left it with you “by mistake”. If she falls, she falls with you.'], roof_route: ['Go via the roof from now on', 'Longer, colder, more discreet.'], forge: ['Forge a badge', 'Some wiring, a printer and two hours’ work.'] }],
    twin_song: ['The same song', 'At three in the morning they sing together, softly, a choir song neither of them learned here.', { join: ['Listen to the end', 'The song soothes them both. For a minute they are two teenagers on a coach.'], record: ['Record it for analysis', 'Their voices are synchronised to the millisecond. They stop when they see the microphone.'], stop: ['Make them stop', 'Someone might hear. They fall silent and turn their backs on each other.'] }],
    twin_bed: ['A single bunk', 'The second bunk has collapsed. Only one is left, and they are both staring at it.', { share: ['Let them share it', 'They sleep pressed together, forehead to forehead. By morning their stitches have marked each other’s skin.'], turns: ['Set up turns', 'A fair rule, coldly applied. They count the nights.'], reward: ['Give the bed to the more obedient', 'The one on the floor watches you all night.'] }],
    twin_mirror: ['The shared mirror', 'Side by side at the steel plate, they compare their seams. One touches the other’s scar as if it were his own.', { explain: ['Tell them they came from the same accident', 'They realise they may have known each other. They will not let go of each other’s hand.'], separate: ['Separate them', 'Each in his corner, each with his questions.'], study: ['Note the differences', 'The data is precious; they feel compared.'] }],
    twin_violence: ['Imitating violence', 'One punches the door. The other watches, then punches it too, exactly the same way.', { calm_both: ['Calm them together', 'You speak slowly to both. One fist unclenches, then the other.'], punish: ['Punish the first', 'The second has learned the lesson. The first has learned something else.'], sedate_both: ['Sedate them both', 'Silence returns, chemically.'] }],
    twin_quarrel: ['The quarrel', 'One polished washer, a single object, and two hands that will not let go.', { second: ['Make a second one', 'You make an identical washer. They compare, then swap.'], judge: ['Rule in favour of one', 'The object changes hands. So does the other’s look.'], confiscate: ['Confiscate it', 'Nobody gets it. At least they team up against you.'] }],
    one_stabilizer: ['A single stabiliser', 'Vasquez has cut off supplies. One dose of active NEX is left, and both subjects are deteriorating. They can both count.', { active: ['Give it to the one in your care', 'He recovers. The other watches you inject the dose without a word.'], split: ['Split the dose', 'Half a measure for two. Nobody saved, nobody sacrificed.'], harvest: ['Harvest one to repair the other', 'You buy time for one by taking from the other.'] }],
    night_noise: ['Noise in the stairwell', 'Footsteps stop outside the basement door. The subject freezes and watches you.', { calm: ['Reassure them quietly', 'A patient presence is worth more than an order.'], hide: ['Kill everything and wait', 'Silence protects the lab, but deepens their fear.'], restrain: ['Strap them in, just in case', 'Immediate safety damages the relationship.'] }],
    memory_fragment: ['Memory fragment', 'The subject traces the same shape over and over in the fogged glass. It is not a random gesture.', { listen: ['Encourage them to go on', 'You let the memory surface without steering it.'], record: ['Switch on every sensor', 'The data is precious; the devices’ attention unsettles them.'], erase: ['Cut the stimulus', 'You choose stability over their identity.'] }],
    power_drop: ['Power drop', 'The neighbourhood grid flickers. The lab’s thermal regulation switches to critical mode.', { battery: ['Use the reserves', 'You keep every system running.'], manual: ['Manual regulation', 'You work for hours by torchlight.'], shutdown: ['Cut non-vital systems', 'The lab turns cold and silent.'] }],
    mirror: ['The reflection', 'For the first time, the subject notices their reflection in a polished steel plate. They touch every junction of their face.', { truth: ['Explain what you did', 'Simple words, no lies.'], cover: ['Cover the reflection', 'You avoid the crisis but put off the question.'], object: ['Treat it as a test', 'You note every reaction without answering.'] }],
    door_test: ['Testing the door', 'The subject puts a hand on the handle and waits. They do not pull yet. They look at you first.', { open: ['Open it yourself', 'You show them the way out is not taboo.'], command: ['Order them back', 'They obey, but remember the boundary.'], lock: ['Engage the locks', 'The threat goes away; the wish to leave does not.'] }],
    old_song: ['Recording found', 'A personal archive holds a song the brain donor knew. The subject reacts from the first seconds.', { play: ['Listen to the end', 'A recognisable emotion crosses their face.'], sample: ['Use only an excerpt', 'You get data without fully opening the memory.'], store: ['Keep the archive', 'You wait for a more stable moment.'] }],
    neighbor: ['A neighbour insists', 'The ground-floor neighbour asks why deliveries keep coming at night. She says she heard a hoarse voice.', { explain: ['Improvise a credible story', 'Your cover holds, for now.'], kind: ['Help her with a real problem', 'Social trust draws her attention elsewhere.'], threat: ['Brush her off curtly', 'She leaves, but she does not forget.'] }],
    fever: ['Inflammatory flare', 'The junctions are heating up. The subject shivers and refuses contact.', { treat: ['Use a stabiliser', 'The crisis recedes quickly.'], clean: ['Deep clean', 'Less effective, but possible with what you have.'], wait: ['Watch without intervening', 'You save resources and take a risk.'] }],
    first_word: ['First word', 'Between two breaths, the subject utters a clear sound. They repeat the name you gave them.', { answer: ['Answer with their name', 'The word becomes a relationship, not just a test.'], question: ['Ask who they were', 'The question stirs memory and visible distress.'], record: ['Repeat the exercise', 'Performance improves; the human moment closes.'] }],
    investigation: ['Administrative call', 'An officer wants to check an anomaly in power consumption linked to the basement.', { pay: ['Have the file regularised', 'A costly intervention clears several inconsistencies.'], data: ['Falsify the readings', 'Your skills are enough, but the digital trace remains.'], deny: ['Refuse access', 'You buy time and draw attention.'] }],
    gift: ['A gift', 'The subject sets down a small polished metal washer in front of you. They have kept it for days.', { accept: ['Accept and thank them', 'They understand their intention was received.'], study: ['Ask why', 'They search for words, then point at your hand.'], return: ['Give it back without a word', 'They take the object back and walk away.'] }],
    final_audit: ['The last night', 'At dawn, a building inspection will make the lab untenable. The subject understands this is the last night here and waits for your decision.', { confess: ['Tell them the whole truth', 'You lay out the donors, the protocol and the risks. They will decide knowing everything.'], erase: ['Erase the protocol’s traces', 'You sacrifice the data and some of their trust to loosen the administrative grip.'], prepare: ['Prepare a shared exit', 'You turn the crisis into a rehearsal and give them an active role.'] }]
  }
};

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
    research: ['Ending — Lazarus Protocol', 'The data is complete, reproducible and saleable. The subject understands too late that they were never the purpose of the experiment.']
  },
  tutorial: {
    hud: ['Time matters', 'Every action moves the clock forward. Nutrition, hydration and tissue change continuously.'],
    relationship: ['Emergent behaviour', 'Trust, fear, aggression and attachment shift with the way you raise them.'],
    outside: ['The world is watching', 'Outings bring resources but raise suspicion. The lab must stay credible.'],
    goal: ['Fourteen days', 'Keep the subject stable until day 14. The ending depends on their health, their autonomy and your choices.']
  },
  events: {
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

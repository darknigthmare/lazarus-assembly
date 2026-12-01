import { TWIN_EVENTS, TWIN_ENDINGS } from './twins.js';
import { MORGUE_EVENTS, MORGUE_ENDINGS } from './morgue.js';
import { FARM_EVENTS, FARM_ENDINGS } from './farm.js';
import { CAISSON_EVENTS, CAMPAIGN_ENDINGS } from './caisson.js';
import { GEN_EVENTS, GEN_ENDINGS } from './generations.js';
import { AUTOPSY_DIFFICULTY } from './meta.js';
export const GAME_VERSION = '1.19.0';
export const CAMPAIGN_DAYS = 14;

export const DIFFICULTIES = [
  { id: 'story', title: 'Récit', icon: '◇', description: 'Des réserves plus larges et des risques atténués pour privilégier les choix narratifs.', startingCredits: 2050, startingInventory: { nutrients: 6, hydrationPacks: 6, antiseptic: 4, stabilizer: 3, sedative: 3 }, decayMultiplier: 0.82, missionRisk: -6, suspicionMultiplier: 0.8 },
  { id: 'standard', title: 'Protocole', icon: '◈', description: 'L’équilibre prévu entre soins, ressources, exposition et progression.', startingCredits: 1850, startingInventory: {}, decayMultiplier: 1, missionRisk: 0, suspicionMultiplier: 1 },
  { id: 'survival', title: 'Survie', icon: '◆', description: 'Une simulation experte : besoins rapides, sorties risquées et couverture fragile.', startingCredits: 1650, startingInventory: { hydrationPacks: 5 }, decayMultiplier: 1.1, missionRisk: 5, suspicionMultiplier: 1.15 }
];

export const SLOT_DEFS = [
  { id: 'brain', label: 'Encéphale', short: 'Cerveau', icon: '◉', vital: true, organ: true },
  { id: 'head', label: 'Bloc cranio-facial', short: 'Tête', icon: '⬡', vital: true },
  { id: 'torso', label: 'Tronc', short: 'Torse', icon: '▰', vital: true },
  { id: 'heart', label: 'Pompe cardiaque', short: 'Cœur', icon: '♥', vital: true, organ: true },
  { id: 'lungs', label: 'Bloc respiratoire', short: 'Poumons', icon: '∞', vital: true, organ: true },
  { id: 'leftArm', label: 'Bras gauche', short: 'Bras G.', icon: '╱', vital: false },
  { id: 'rightArm', label: 'Bras droit', short: 'Bras D.', icon: '╲', vital: false },
  { id: 'leftLeg', label: 'Jambe gauche', short: 'Jambe G.', icon: '⟋', vital: false },
  { id: 'rightLeg', label: 'Jambe droite', short: 'Jambe D.', icon: '⟍', vital: false }
];

export const PART_BLUEPRINTS = {
  brain: [
    { label: 'Sujet mnésique', trait: 'Échos autobiographiques', description: 'Réseaux de mémoire étonnamment préservés. Peut provoquer des souvenirs intrusifs.', quality: 78, integrity: 74, price: 285, profile: 'NEX-A', tone: '#8a7b73', mods: { cognition: 16, empathy: 8, perception: 3, aggression: -4, trust: 2 } },
    { label: 'Sujet analytique', trait: 'Traitement logique', description: 'Fonctions exécutives stables, réponses émotionnelles plus lentes.', quality: 84, integrity: 80, price: 330, profile: 'NEX-B', tone: '#81746e', mods: { cognition: 20, empathy: -4, obedience: 4, fear: -3 } },
    { label: 'Sujet protecteur', trait: 'Réflexe d’attachement', description: 'Réponses sociales et défensives marquées. S’attache vite, supporte mal l’abandon.', quality: 73, integrity: 77, price: 260, profile: 'NEX-A', tone: '#927e77', mods: { empathy: 15, attachment: 14, aggression: 5, cognition: 5 } },
    { label: 'Sujet instinctif', trait: 'Survie prioritaire', description: 'Circuits moteurs résistants, contrôle inhibiteur incomplet.', quality: 69, integrity: 85, price: 220, profile: 'NEX-C', tone: '#796f6b', mods: { strength: 8, perception: 10, aggression: 16, cognition: -8, fear: -4 } },
    { label: 'Sujet apaisé', trait: 'Réactivité faible', description: 'Peu d’agitation initiale, apprentissage plus lent mais stable.', quality: 64, integrity: 71, price: 180, profile: 'NEX-B', tone: '#85736e', mods: { obedience: 12, aggression: -12, cognition: -4, trust: 6 } }
  ],
  head: [
    { label: 'Bloc sensoriel intact', trait: 'Regard précis', description: 'Vision binoculaire et audition utilisables après calibration.', quality: 82, integrity: 79, price: 235, profile: 'NEX-A', tone: '#9c8276', mods: { perception: 15, cognition: 3, stress: -2 } },
    { label: 'Bloc vocal préservé', trait: 'Phonation possible', description: 'Larynx et articulation favorables à un langage rudimentaire.', quality: 75, integrity: 76, price: 215, profile: 'NEX-B', tone: '#826f69', mods: { cognition: 7, empathy: 5, obedience: 3 } },
    { label: 'Bloc facial traumatisé', trait: 'Champ visuel réduit', description: 'Solide mais peu expressif. La perception latérale reste limitée.', quality: 59, integrity: 84, price: 135, profile: 'NEX-C', tone: '#6f6863', mods: { strength: 4, perception: -9, fear: 5 } },
    { label: 'Bloc expressif', trait: 'Micro-expressions', description: 'Musculature faciale bien conservée, utile pour les interactions sociales.', quality: 79, integrity: 70, price: 225, profile: 'NEX-A', tone: '#a48677', mods: { empathy: 11, trust: 5, aggression: -3 } },
    { label: 'Bloc robuste', trait: 'Résistance aux chocs', description: 'Capteurs moyens, ossature exceptionnellement stable.', quality: 68, integrity: 91, price: 205, profile: 'NEX-B', tone: '#786c65', mods: { tissue: 8, strength: 5, perception: -3 } }
  ],
  torso: [
    { label: 'Tronc athlétique', trait: 'Réserve musculaire', description: 'Bonne stabilité mécanique et grande dépense énergétique.', quality: 80, integrity: 88, price: 315, profile: 'NEX-A', tone: '#967a6e', mods: { strength: 18, mobility: 5, nutritionDrain: 0.7 } },
    { label: 'Tronc compact', trait: 'Faible consommation', description: 'Moins puissant mais plus facile à maintenir au quotidien.', quality: 72, integrity: 76, price: 235, profile: 'NEX-B', tone: '#7e7069', mods: { strength: 5, tissue: 8, nutritionDrain: -0.45 } },
    { label: 'Tronc cicatriciel', trait: 'Tolérance au rejet', description: 'Tissus déjà remodelés, bonne adaptation aux greffes hétérogènes.', quality: 66, integrity: 81, price: 215, profile: 'NEX-C', tone: '#756b66', mods: { tissue: 14, infection: -6, empathy: -2 } },
    { label: 'Tronc gracile', trait: 'Motricité fine', description: 'Structure légère, adaptée à l’apprentissage moteur.', quality: 77, integrity: 70, price: 245, profile: 'NEX-A', tone: '#a18477', mods: { mobility: 13, strength: -4, cognition: 2 } },
    { label: 'Tronc endurant', trait: 'Homéostasie lente', description: 'Récupère progressivement et supporte mieux les longues périodes de repos.', quality: 74, integrity: 83, price: 280, profile: 'NEX-B', tone: '#88736a', mods: { tissue: 10, stress: -4, hydrationDrain: -0.3 } }
  ],
  heart: [
    { label: 'Pompe haute pression', trait: 'Perfusion puissante', description: 'Réponse rapide, mais génère davantage de stress systémique.', quality: 83, integrity: 81, price: 230, profile: 'NEX-A', tone: '#754347', mods: { strength: 8, mobility: 6, stress: 5 } },
    { label: 'Pompe stable', trait: 'Rythme régulier', description: 'Performances moyennes, excellente constance.', quality: 78, integrity: 88, price: 245, profile: 'NEX-B', tone: '#6c4145', mods: { tissue: 12, stress: -4 } },
    { label: 'Pompe économique', trait: 'Faible consommation', description: 'Débit limité mais entretien quotidien simplifié.', quality: 69, integrity: 75, price: 170, profile: 'NEX-C', tone: '#684247', mods: { strength: -4, nutritionDrain: -0.35, hydrationDrain: -0.25 } },
    { label: 'Pompe réactive', trait: 'Réponse émotionnelle', description: 'Le rythme varie fortement avec la peur et l’attachement.', quality: 75, integrity: 72, price: 190, profile: 'NEX-A', tone: '#7b474b', mods: { empathy: 7, attachment: 8, fear: 4 } }
  ],
  lungs: [
    { label: 'Bloc filtrant', trait: 'Bonne oxygénation', description: 'Aide la récupération et limite les complications environnementales.', quality: 84, integrity: 82, price: 225, profile: 'NEX-A', tone: '#8a5f63', mods: { mobility: 8, tissue: 8, infection: -4 } },
    { label: 'Bloc endurant', trait: 'Effort prolongé', description: 'Capacité élevée, adapté aux missions physiques.', quality: 79, integrity: 85, price: 235, profile: 'NEX-B', tone: '#7c575b', mods: { mobility: 12, strength: 4, nutritionDrain: 0.25 } },
    { label: 'Bloc fragilisé', trait: 'Respiration audible', description: 'Bon marché, mais augmente le bruit et la fatigue.', quality: 57, integrity: 66, price: 120, profile: 'NEX-C', tone: '#6b5558', mods: { mobility: -7, stress: 4, suspicion: 3 } },
    { label: 'Bloc lent', trait: 'Métabolisme calme', description: 'Moins performant, mais stabilise les crises de panique.', quality: 68, integrity: 78, price: 165, profile: 'NEX-A', tone: '#826064', mods: { stress: -8, fear: -5, mobility: -2 } }
  ],
  leftArm: [], rightArm: [], leftLeg: [], rightLeg: []
};

const ARM_BLUEPRINTS = [
  { label: 'Membre puissant', trait: 'Force brute', description: 'Masse musculaire importante, précision réduite.', quality: 77, integrity: 86, price: 195, profile: 'NEX-A', tone: '#94776c', mods: { strength: 13, cognition: -1, obedience: -1 } },
  { label: 'Membre précis', trait: 'Dextérité', description: 'Tendons et articulations favorables aux tâches fines.', quality: 81, integrity: 74, price: 205, profile: 'NEX-B', tone: '#a18174', mods: { cognition: 4, perception: 3, strength: 3 } },
  { label: 'Membre robuste', trait: 'Faible entretien', description: 'Mobilité moyenne mais très bonne tenue des sutures.', quality: 69, integrity: 91, price: 180, profile: 'NEX-C', tone: '#756b65', mods: { tissue: 7, strength: 7, mobility: -1 } },
  { label: 'Membre léger', trait: 'Gestes rapides', description: 'Réactif et peu coûteux en énergie, moins résistant.', quality: 74, integrity: 68, price: 160, profile: 'NEX-A', tone: '#8f7369', mods: { mobility: 7, perception: 3, strength: -3 } },
  { label: 'Membre endommagé', trait: 'Réponse imprévisible', description: 'Option économique. Peut provoquer tremblements et frustrations.', quality: 52, integrity: 61, price: 85, profile: 'NEX-B', tone: '#6f625d', mods: { strength: 2, stress: 5, obedience: -4 } }
];
const LEG_BLUEPRINTS = [
  { label: 'Membre locomoteur sportif', trait: 'Propulsion', description: 'Excellente puissance de marche, forte consommation.', quality: 82, integrity: 84, price: 215, profile: 'NEX-A', tone: '#95776b', mods: { mobility: 14, strength: 6, nutritionDrain: 0.25 } },
  { label: 'Membre locomoteur stable', trait: 'Équilibre', description: 'Amplitude moyenne, contrôle postural fiable.', quality: 76, integrity: 87, price: 205, profile: 'NEX-B', tone: '#836f67', mods: { mobility: 10, obedience: 3, tissue: 3 } },
  { label: 'Membre locomoteur long', trait: 'Grande foulée', description: 'Rapide en ligne droite, moins à l’aise dans les espaces étroits.', quality: 72, integrity: 78, price: 175, profile: 'NEX-C', tone: '#a08073', mods: { mobility: 11, perception: -1, stress: 2 } },
  { label: 'Membre locomoteur compact', trait: 'Faible dépense', description: 'Peu rapide, mais facile à maintenir.', quality: 68, integrity: 80, price: 155, profile: 'NEX-A', tone: '#776963', mods: { mobility: 5, nutritionDrain: -0.2, tissue: 4 } },
  { label: 'Membre locomoteur rigidifié', trait: 'Appui solide', description: 'Articulation limitée, très bonne résistance aux chocs.', quality: 57, integrity: 92, price: 125, profile: 'NEX-B', tone: '#6c625d', mods: { strength: 7, mobility: -5, tissue: 6 } }
];
PART_BLUEPRINTS.leftArm = ARM_BLUEPRINTS;
PART_BLUEPRINTS.rightArm = ARM_BLUEPRINTS;
PART_BLUEPRINTS.leftLeg = LEG_BLUEPRINTS;
PART_BLUEPRINTS.rightLeg = LEG_BLUEPRINTS;

export const SURGERY_STEPS = [
  { id: 'framework', title: 'Assemblage musculo-squelettique', short: 'Structure', description: 'Stabilisez les neuf modules corporels sans créer de tension excessive.', targetWidth: 24, passes: 2 },
  { id: 'vascular', title: 'Boucle de perfusion synthétique', short: 'Perfusion', description: 'Calibrez la circulation du fluide NEX. Le protocole est entièrement fictif.', targetWidth: 21, passes: 2 },
  { id: 'neural', title: 'Pontage neuro-électrique', short: 'Neural', description: 'Synchronisez les interfaces motrices avant la première impulsion.', targetWidth: 18, passes: 3 },
  { id: 'seal', title: 'Fermeture et protection', short: 'Fermeture', description: 'Réduisez les zones de rejet et les pertes thermiques.', targetWidth: 22, passes: 2 },
  { id: 'pulse', title: 'Impulsion de réanimation', short: 'Impulsion', description: 'Déclenchez la charge au moment où les trois courbes convergent.', targetWidth: 16, passes: 3 }
];

export const TABS = [
  { id: 'habitat', label: 'Habitat', icon: '⌂', shortcut: '1' },
  { id: 'clinic', label: 'Clinique', icon: '✚', shortcut: '2' },
  { id: 'training', label: 'Éducation', icon: '⌁', shortcut: '3' },
  { id: 'city', label: 'Extérieur', icon: '▦', shortcut: '4' },
  { id: 'workshop', label: 'Atelier', icon: '⚙', shortcut: '5' },
  { id: 'records', label: 'Dossier', icon: '▤', shortcut: '6' }
];

export const ACTIONS = {
  habitat: [
    { id: 'feed', title: 'Servir un mélange nutritif', icon: '◒', time: 1, description: 'Restaure les réserves et soutient les tissus.', costs: { nutrients: 1 }, effects: { nutrition: 34, tissue: 3, trust: 1, stress: -2 }, tags: ['soin'] },
    { id: 'hydrate', title: 'Hydrater le sujet', icon: '◇', time: 0.5, description: 'Réduit rapidement le déficit hydrique.', costs: { hydrationPacks: 1 }, effects: { hydration: 38, tissue: 1 }, tags: ['soin'] },
    { id: 'talk', title: 'Parler calmement', icon: '“', time: 1, description: 'Développe l’attachement, le langage et la régulation émotionnelle.', costs: {}, effects: { trust: 8, stress: -9, cognition: 1.8, empathy: 1.2, attachment: 3, ethics: 1 }, tags: ['relation'] },
    { id: 'music', title: 'Séance sonore', icon: '♫', time: 1, description: 'Une bande sonore lente aide à mesurer les réactions et les souvenirs.', costs: { power: 2 }, effects: { stress: -12, cognition: 1.2, empathy: 0.8, fear: -2 }, requiresUpgrade: 'audioRig', tags: ['relation'] },
    { id: 'roam', title: 'Autoriser une marche libre', icon: '↝', time: 1.5, description: 'Renforce la confiance et la mobilité, avec un risque de bruit.', costs: {}, effects: { mobility: 2.2, trust: 6, stress: -5, suspicion: 3, attachment: 1 }, min: { mobility: 18 }, tags: ['relation', 'risque'] },
    { id: 'observe', title: 'Observation silencieuse', icon: '◉', time: 0.5, description: 'Révèle l’état émotionnel et fournit un peu de recherche.', costs: {}, effects: { research: 2, stress: 1 }, tags: ['analyse'] },
    { id: 'sleep', title: 'Cycle de repos contrôlé', icon: '☾', time: 4, description: 'Laisse le sujet récupérer. Les besoins continuent de diminuer.', costs: { power: 3 }, effects: { stress: -18, tissue: 5, fatigue: -45 }, tags: ['repos'] }
  ],
  clinic: [
    { id: 'clean', title: 'Nettoyer les zones de jonction', icon: '✣', time: 1, description: 'Réduit les complications et améliore l’intégrité des tissus.', costs: { antiseptic: 1 }, effects: { infection: -18, tissue: 13, stress: 5, trust: -1 }, tags: ['médical'] },
    { id: 'stabilize', title: 'Appliquer un stabilisant NEX', icon: '⊕', time: 1, description: 'Traitement fictif de stabilisation globale.', costs: { stabilizer: 1 }, effects: { tissue: 24, infection: -8, stress: 2 }, tags: ['médical'] },
    { id: 'reinforce', title: 'Renforcer une articulation', icon: '⌇', time: 1.5, description: 'Améliore temporairement la motricité et l’intégrité mécanique.', costs: { scrap: 2, wiring: 1 }, effects: { mobility: 1.8, tissue: 8, stress: 7 }, tags: ['médical'] },
    { id: 'sedate', title: 'Sédation de sécurité', icon: '▽', time: 1, description: 'Calme une crise, mais nuit à la confiance et à l’apprentissage.', costs: { sedative: 1 }, effects: { stress: -28, aggression: -8, trust: -6, cognition: -0.6, ethics: -1 }, tags: ['contrôle'] },
    { id: 'diagnostic', title: 'Diagnostic complet', icon: '⌁', time: 1, description: 'Analyse la compatibilité et génère des données de recherche.', costs: { power: 4 }, effects: { research: 8, stress: 4 }, cooldown: 8, tags: ['analyse'] }
  ],
  training: [
    { id: 'light', title: 'Suivi de lumière', icon: '✦', time: 1, description: 'Travaille l’attention visuelle et la coordination.', costs: { power: 1 }, effects: { perception: 2.4, cognition: 0.8, stress: 3, trust: 1 }, tags: ['apprentissage'] },
    { id: 'balance', title: 'Parcours d’équilibre', icon: '≋', time: 1.5, description: 'Développe la marche sans encourager la force brute.', costs: {}, effects: { mobility: 2.8, obedience: 0.7, stress: 6, fatigue: 16 }, min: { tissue: 35 }, tags: ['apprentissage'] },
    { id: 'symbols', title: 'Blocs et symboles', icon: '▧', time: 1.5, description: 'Associe objets, sons et intentions.', costs: {}, effects: { cognition: 2.9, perception: 0.7, stress: 4, trust: 1 }, tags: ['apprentissage'] },
    { id: 'gesture', title: 'Langage gestuel', icon: '⌘', time: 1.5, description: 'Enseigne des demandes simples sans coercition.', costs: {}, effects: { cognition: 1.6, empathy: 1.6, obedience: 1.4, trust: 2, ethics: 1 }, tags: ['apprentissage', 'relation'] },
    { id: 'weights', title: 'Charge progressive', icon: '▰', time: 1.5, description: 'Augmente la force. Un sujet stressé peut devenir plus agressif.', costs: {}, effects: { strength: 3, aggression: 1.5, stress: 7, fatigue: 20 }, min: { nutrition: 35 }, tags: ['apprentissage'] },
    { id: 'emotion', title: 'Reconnaissance émotionnelle', icon: '◡', time: 1.5, description: 'Images, intonations et réponses bienveillantes développent l’empathie.', costs: {}, effects: { empathy: 2.8, aggression: -1.5, fear: -1.5, trust: 3, ethics: 1 }, min: { cognition: 18 }, tags: ['apprentissage', 'relation'] },
    { id: 'command', title: 'Conditionnement strict', icon: '!', time: 1, description: 'Résultats rapides sur l’obéissance, au prix de la relation.', costs: {}, effects: { obedience: 3.2, fear: 4, trust: -5, stress: 10, aggression: 2, ethics: -2 }, tags: ['contrôle'] }
  ]
};

export const INVENTORY_DEFS = {
  nutrients: { label: 'Mélanges nutritifs', icon: '◒', max: 12 }, hydrationPacks: { label: 'Poches d’hydratation', icon: '◇', max: 12 }, antiseptic: { label: 'Kits antiseptiques', icon: '✣', max: 10 }, stabilizer: { label: 'Stabilisants NEX', icon: '⊕', max: 8 }, sedative: { label: 'Sédatifs de sécurité', icon: '▽', max: 8 }, scrap: { label: 'Pièces mécaniques', icon: '⚙', max: 30 }, wiring: { label: 'Câblage isolé', icon: '⌇', max: 20 }, memoryMedia: { label: 'Archives personnelles', icon: '▤', max: 6 }
};

export const UPGRADES = [
  { id: 'coldUnit', title: 'Unité thermique renforcée', icon: '❄', levelMax: 3, description: 'Ralentit la dégradation des tissus de 12 % par niveau.', costs: [{ credits: 180, scrap: 4 }, { credits: 320, scrap: 7 }, { credits: 520, scrap: 10, research: 12 }] },
  { id: 'soundproofing', title: 'Isolation acoustique', icon: '◌', levelMax: 3, description: 'Réduit le bruit et les gains de suspicion de 15 % par niveau.', costs: [{ credits: 150, scrap: 5 }, { credits: 280, scrap: 8 }, { credits: 450, scrap: 12 }] },
  { id: 'filterPump', title: 'Filtration en circuit fermé', icon: '≈', levelMax: 2, description: 'Réduit la progression des complications et améliore les soins.', costs: [{ credits: 240, wiring: 3, research: 8 }, { credits: 460, wiring: 6, research: 18 }] },
  { id: 'reinforcedDoor', title: 'Porte renforcée', icon: '▥', levelMax: 2, description: 'Diminue les risques de fuite et sécurise les périodes de crise.', costs: [{ credits: 210, scrap: 7 }, { credits: 390, scrap: 11 }] },
  { id: 'neuralTutor', title: 'Tuteur neuro-cognitif', icon: '⌘', levelMax: 2, description: 'Augmente les gains de cognition, perception et empathie.', costs: [{ credits: 260, wiring: 5, research: 10 }, { credits: 480, wiring: 8, research: 22 }] },
  { id: 'audioRig', title: 'Système audio basse fréquence', icon: '♫', levelMax: 1, description: 'Débloque les séances sonores et réduit le stress ambiant.', costs: [{ credits: 120, wiring: 2 }] },
  { id: 'generator', title: 'Générateur de secours', icon: 'ϟ', levelMax: 2, description: 'Restaure automatiquement une partie de l’énergie chaque matin.', costs: [{ credits: 230, scrap: 4, wiring: 4 }, { credits: 420, scrap: 8, wiring: 6 }] },
  { id: 'cameraBlind', title: 'Masquage administratif', icon: '◎', levelMax: 2, description: 'Réduit la suspicion quotidienne et les conséquences des sorties.', costs: [{ credits: 300, research: 9 }, { credits: 520, research: 20 }] },
  { id: 'restraintCage', title: 'Cage de contention', icon: '▦', levelMax: 2, coercive: true, description: 'Barreaux scellés au béton. Réduit le risque de fuite (+6 au seuil par niveau). Coût moral à l’installation.', costs: [{ credits: 190, scrap: 8 }, { credits: 340, scrap: 12 }], onInstall: { ethics: -3, trust: -4, fear: 4 } },
  { id: 'gpsCollar', title: 'Collier GPS de sortie', icon: '◉', levelMax: 1, coercive: true, description: 'Le sujet reste localisé et rappelable : une sortie ratée attire beaucoup moins l’attention (malus d’échec réduit de 1,55 à 1,2).', costs: [{ credits: 260, wiring: 4, research: 6 }], onInstall: { ethics: -3, trust: -3, obedience: 2 } }
];

export const MISSION_TEMPLATES = [
  { id: 'pharmacy', title: 'Annexe pharmaceutique fermée', district: 'Zone hospitalière', icon: '✚', description: 'Un ancien local de stockage doit être vidé avant rénovation. Les accès sont surveillés de loin.', time: 4, risk: 28, suspicion: 8, rewards: { antiseptic: [1, 3], hydrationPacks: [1, 2], credits: [40, 100] }, skills: ['perception', 'cognition', 'mobility'] },
  { id: 'coldstore', title: 'Entrepôt frigorifique', district: 'Périphérie logistique', icon: '❄', description: 'Des consommables non réclamés restent dans une chambre froide bientôt démantelée.', time: 5, risk: 34, suspicion: 10, rewards: { nutrients: [2, 4], stabilizer: [0, 2], credits: [50, 120] }, skills: ['strength', 'mobility', 'obedience'] },
  { id: 'scrapyard', title: 'Dépôt de maintenance', district: 'Voies ferrées', icon: '⚙', description: 'Des pièces électriques et mécaniques peuvent être récupérées dans un lot destiné au rebut.', time: 4, risk: 24, suspicion: 6, rewards: { scrap: [4, 9], wiring: [2, 5], credits: [20, 70] }, skills: ['strength', 'perception', 'cognition'] },
  { id: 'archives', title: 'Archives municipales', district: 'Centre administratif', icon: '▤', description: 'Un dossier lié à l’un des donneurs pourrait expliquer certains souvenirs résiduels.', time: 5, risk: 42, suspicion: 15, rewards: { memoryMedia: [1, 1], research: [8, 16], credits: [0, 50] }, skills: ['cognition', 'perception', 'empathy'] },
  { id: 'basement', title: 'Sous-sol d’une clinique abandonnée', district: 'Ancien quartier médical', icon: '⌂', description: 'Un inventaire incomplet mentionne du matériel NEX expérimental.', time: 6, risk: 48, suspicion: 13, rewards: { stabilizer: [1, 3], sedative: [1, 2], research: [5, 12] }, skills: ['perception', 'strength', 'obedience'] },
  { id: 'market', title: 'Marché nocturne clandestin', district: 'Quais', icon: '◈', description: 'Un intermédiaire échange des fournitures contre des composants ou des données.', time: 3, risk: 20, suspicion: 5, rewards: { nutrients: [1, 3], antiseptic: [1, 2], credits: [70, 160] }, skills: ['empathy', 'cognition', 'perception'] },
  { id: 'substation', title: 'Poste électrique désaffecté', district: 'Ceinture industrielle', icon: 'ϟ', description: 'Des batteries intactes pourraient alimenter le laboratoire plusieurs jours.', time: 5, risk: 38, suspicion: 9, rewards: { power: [20, 45], wiring: [2, 6], scrap: [2, 5] }, skills: ['cognition', 'strength', 'mobility'] },
  { id: 'waterworks', title: 'Station de pompage secondaire', district: 'Réseau souterrain', icon: '≈', description: 'Une dérivation condamnée contient encore des poches de traitement, des filtres et de petites pompes sous scellés.', time: 4, risk: 26, suspicion: 6, rewards: { hydrationPacks: [2, 4], scrap: [1, 4], power: [4, 12] }, skills: ['cognition', 'perception', 'strength'] },
  { id: 'greenhouse', title: 'Serre municipale automatisée', district: 'Toits techniques', icon: '☼', description: 'Des cultures nutritives et leurs réserves d’irrigation doivent être détruites après l’arrêt du programme qui les entretenait.', time: 5, risk: 31, suspicion: 9, rewards: { nutrients: [2, 5], hydrationPacks: [1, 3], research: [2, 7] }, skills: ['empathy', 'cognition', 'mobility'] },
  { id: 'relay', title: 'Relais de données expérimental', district: 'Quartier universitaire', icon: '⌁', description: 'Un serveur isolé conserve des mesures NEX obsolètes et du matériel de transmission promis au recyclage.', time: 6, risk: 45, suspicion: 14, rewards: { research: [12, 24], wiring: [2, 5], credits: [30, 90] }, skills: ['cognition', 'perception', 'obedience'] },
  { id: 'stormdrain', title: 'Galerie de crue condamnée', district: 'Collecteur nord', icon: '≋', description: 'Une équipe de chantier a abandonné des renforts, des câbles étanches et plusieurs conteneurs techniques derrière une zone instable.', time: 7, risk: 56, suspicion: 7, rewards: { scrap: [7, 13], wiring: [3, 7], stabilizer: [0, 2] }, skills: ['strength', 'mobility', 'perception'] },
  { id: 'sorting', title: 'Centre de tri nocturne', district: 'Couronne commerciale', icon: '▦', description: 'Des colis non réclamés vont être dispersés entre plusieurs dépôts à l’aube. Une fausse réaffectation peut encore les détourner.', time: 3, risk: 32, suspicion: 12, rewards: { credits: [100, 210], nutrients: [1, 3], antiseptic: [0, 2] }, skills: ['empathy', 'obedience', 'cognition'] }
];

export const RANDOM_EVENTS = [
  { id: 'night_noise', minDay: 2, title: 'Bruit dans la cage d’escalier', icon: '◌', body: 'Des pas s’arrêtent devant la porte du sous-sol. Le sujet se fige et vous observe.', choices: [
    { id: 'calm', label: 'Le rassurer à voix basse', text: 'Une présence patiente vaut mieux qu’un ordre.', effects: { trust: 6, stress: -8, suspicion: 1, ethics: 1 } },
    { id: 'hide', label: 'Couper tout et attendre', text: 'Le silence protège le laboratoire, mais renforce sa peur.', effects: { fear: 5, stress: 5, suspicion: -4 } },
    { id: 'restrain', label: 'Le sangler préventivement', text: 'La sécurité immédiate détériore la relation.', effects: { obedience: 3, trust: -7, stress: 10, ethics: -2 } }
  ]},
  { id: 'memory_fragment', minDay: 3, requires: { cognition: 22 }, title: 'Fragment de mémoire', icon: '▤', body: 'Le sujet trace plusieurs fois la même forme sur la buée de la vitre. Ce n’est pas un geste aléatoire.', choices: [
    { id: 'listen', label: 'L’encourager à continuer', text: 'Vous laissez le souvenir émerger sans l’orienter.', effects: { cognition: 2.5, empathy: 2, trust: 5, research: 3, ethics: 1 } },
    { id: 'record', label: 'Lancer tous les capteurs', text: 'Les données sont précieuses, l’attention des appareils le trouble.', effects: { research: 11, stress: 6, trust: -1 } },
    { id: 'erase', label: 'Interrompre le stimulus', text: 'Vous privilégiez la stabilité au détriment de son identité.', effects: { stress: -4, cognition: -1, obedience: 2, ethics: -1 } }
  ]},
  { id: 'power_drop', minDay: 4, title: 'Chute de tension', icon: 'ϟ', body: 'Le réseau du quartier vacille. La régulation thermique du laboratoire passe en mode critique.', choices: [
    { id: 'battery', label: 'Utiliser les réserves', text: 'Vous maintenez tous les systèmes.', costs: { power: 12 }, effects: { tissue: 3, stress: -3 } },
    { id: 'manual', label: 'Régulation manuelle', text: 'Vous travaillez plusieurs heures à la lampe portative.', effects: { tissue: -5, stress: 5, trust: 4, fatigue: 12 } },
    { id: 'shutdown', label: 'Couper les systèmes non vitaux', text: 'Le laboratoire devient froid et silencieux.', effects: { tissue: -9, stress: 9, suspicion: -2 } }
  ]},
  { id: 'mirror', minDay: 5, requires: { perception: 20 }, title: 'Le reflet', icon: '◇', body: 'Pour la première fois, le sujet remarque son reflet dans une plaque d’acier poli. Il touche chaque jonction de son visage.', choices: [
    { id: 'truth', label: 'Expliquer ce que vous avez fait', text: 'Des mots simples, sans mensonge.', effects: { cognition: 2, trust: 7, stress: 7, empathy: 2, ethics: 2 } },
    { id: 'cover', label: 'Couvrir le reflet', text: 'Vous évitez la crise, mais repoussez la question.', effects: { stress: -4, fear: 3, trust: -2 } },
    { id: 'object', label: 'Le traiter comme un test', text: 'Vous notez chaque réaction sans répondre.', effects: { research: 8, stress: 11, aggression: 3, ethics: -2 } }
  ]},
  { id: 'door_test', minDay: 6, requiresAny: [{ aggression: 55 }, { trust: 28, comparison: 'below' }], title: 'Test de la porte', icon: '▥', body: 'Le sujet pose sa main sur la poignée et attend. Il ne tire pas encore. Il regarde d’abord dans votre direction.', choices: [
    { id: 'open', label: 'Ouvrir vous-même', text: 'Vous lui montrez que la sortie n’est pas un tabou.', effects: { trust: 11, stress: -8, obedience: -1, suspicion: 4, ethics: 2 } },
    { id: 'command', label: 'Ordonner de reculer', text: 'Il obéit, mais mémorise la frontière.', effects: { obedience: 4, trust: -4, aggression: 3 } },
    { id: 'lock', label: 'Activer les verrous', text: 'La menace disparaît, pas le désir de partir.', effects: { stress: 8, fear: 4, aggression: 5, ethics: -2 } }
  ]},
  { id: 'old_song', minDay: 7, requiresInventory: { memoryMedia: 1 }, title: 'Enregistrement retrouvé', icon: '♫', body: 'Une archive personnelle contient une chanson familière au donneur de l’encéphale. Le sujet réagit dès les premières secondes.', choices: [
    { id: 'play', label: 'Écouter jusqu’au bout', text: 'Une émotion reconnaissable traverse son visage.', costs: { memoryMedia: 1 }, effects: { empathy: 4, cognition: 3, trust: 8, stress: -6, attachment: 4, ethics: 2 } },
    { id: 'sample', label: 'N’utiliser qu’un extrait', text: 'Vous obtenez des données sans ouvrir complètement la mémoire.', effects: { research: 8, cognition: 1, stress: 2 } },
    { id: 'store', label: 'Conserver l’archive', text: 'Vous attendez un moment plus stable.', effects: { stress: -1 } }
  ]},
  { id: 'neighbor', minDay: 8, minSuspicion: 32, title: 'Une voisine insiste', icon: '⌂', body: 'La voisine du rez-de-chaussée demande pourquoi les livraisons continuent la nuit. Elle dit avoir entendu une voix rauque.', choices: [
    { id: 'explain', label: 'Improviser une explication crédible', text: 'Votre couverture tient, pour l’instant.', costs: { credits: 25 }, effects: { suspicion: -9 } },
    { id: 'kind', label: 'L’aider sur un problème concret', text: 'La confiance sociale détourne son attention.', costs: { credits: 55 }, effects: { suspicion: -6, ethics: 1 } },
    { id: 'threat', label: 'La décourager sèchement', text: 'Elle part, mais n’oublie pas.', effects: { suspicion: 8, aggression: 1, ethics: -2 } }
  ]},
  { id: 'fever', minDay: 5, minInfection: 28, title: 'Poussée inflammatoire', icon: '✚', body: 'La température des jonctions augmente. Le sujet tremble et refuse le contact.', choices: [
    { id: 'treat', label: 'Utiliser un stabilisant', text: 'La crise recule rapidement.', costs: { stabilizer: 1 }, effects: { infection: -20, tissue: 13, trust: 2 } },
    { id: 'clean', label: 'Nettoyage approfondi', text: 'Moins efficace, mais possible avec les moyens disponibles.', costs: { antiseptic: 1 }, effects: { infection: -12, tissue: 6, stress: 7 } },
    { id: 'wait', label: 'Surveiller sans intervenir', text: 'Vous économisez les ressources et prenez un risque.', effects: { infection: 9, tissue: -11, stress: 8 } }
  ]},
  { id: 'first_word', minDay: 6, requires: { cognition: 34, trust: 38 }, once: true, title: 'Premier mot', icon: '“', body: 'Entre deux respirations, le sujet prononce un son clair. Il répète le nom que vous lui avez donné.', choices: [
    { id: 'answer', label: 'Répondre par son nom', text: 'Le mot devient une relation, pas un simple test.', effects: { trust: 12, empathy: 5, cognition: 3, stress: -10, ethics: 2 } },
    { id: 'question', label: 'Demander qui il était', text: 'La question stimule la mémoire et provoque une détresse visible.', effects: { cognition: 5, research: 8, stress: 12, trust: -2 } },
    { id: 'record', label: 'Répéter l’exercice', text: 'La performance progresse, l’instant humain se referme.', effects: { cognition: 4, obedience: 3, trust: -3, ethics: -1 } }
  ]},
  { id: 'investigation', minDay: 10, minSuspicion: 58, title: 'Appel administratif', icon: '◎', body: 'Un agent demande à vérifier une anomalie de consommation électrique liée au sous-sol.', choices: [
    { id: 'pay', label: 'Faire régulariser le dossier', text: 'Une intervention coûteuse efface plusieurs incohérences.', costs: { credits: 180 }, effects: { suspicion: -20 } },
    { id: 'data', label: 'Falsifier les relevés', text: 'Vos compétences suffisent, mais la trace numérique subsiste.', costs: { research: 8 }, effects: { suspicion: -11 } },
    { id: 'deny', label: 'Refuser l’accès', text: 'Vous gagnez du temps et attirez l’attention.', effects: { suspicion: 18, stress: 4 } }
  ]},
  { id: 'gift', minDay: 9, requires: { empathy: 30 }, title: 'Un objet offert', icon: '◈', body: 'Le sujet dépose devant vous une petite rondelle métallique polie. Il l’a gardée pendant plusieurs jours.', choices: [
    { id: 'accept', label: 'Accepter et le remercier', text: 'Il comprend que son intention a été reçue.', effects: { trust: 10, empathy: 4, attachment: 5, stress: -7, ethics: 1 } },
    { id: 'study', label: 'Demander pourquoi', text: 'Il cherche ses mots, puis désigne votre main.', effects: { cognition: 3, empathy: 2, trust: 4, research: 3 } },
    { id: 'return', label: 'Le rendre sans commentaire', text: 'Il reprend l’objet et s’éloigne.', effects: { trust: -5, stress: 4 } }
  ]},
  { id: 'final_audit', minDay: 13, once: true, title: 'La dernière nuit', icon: '⌛', body: 'À l’aube, une inspection du bâtiment rendra le laboratoire intenable. Le sujet comprend que cette nuit est la dernière ici et attend votre décision.', choices: [
    { id: 'confess', label: 'Lui dire toute la vérité', text: 'Vous exposez les donneurs, le protocole et les risques. Il décidera en connaissance de cause.', effects: { cognition: 4, empathy: 3, trust: 9, stress: 7, suspicion: 5, ethics: 3 } },
    { id: 'erase', label: 'Effacer les traces du protocole', text: 'Vous sacrifiez les données et une part de sa confiance pour réduire l’étau administratif.', costs: { research: 10 }, effects: { suspicion: -18, trust: -6, fear: 4, ethics: -2 } },
    { id: 'prepare', label: 'Préparer une sortie commune', text: 'Vous transformez la crise en répétition générale et lui confiez un rôle actif.', effects: { mobility: 3, perception: 3, trust: 5, attachment: 3, stress: 4, suspicion: 8, ethics: 2 } }
  ]}
];

export const APPROACHES = [
  { id: 'silent', title: 'Approche discrète', icon: '◌', description: 'Faible exposition. Favorise perception, cognition et mobilité.', skillBias: ['perception', 'cognition', 'mobility'], riskMod: -5, rewardMod: 0.92, suspicionMod: 0.65, stress: 6 },
  { id: 'careful', title: 'Approche méthodique', icon: '⌁', description: 'Plus lente, équilibrée et sûre si le sujet obéit.', skillBias: ['obedience', 'cognition', 'perception'], riskMod: -2, rewardMod: 1, suspicionMod: 0.85, stress: 8 },
  { id: 'force', title: 'Approche directe', icon: '▰', description: 'Rapide et rentable, mais bruyante. Favorise force et mobilité.', skillBias: ['strength', 'mobility', 'obedience'], riskMod: 7, rewardMod: 1.18, suspicionMod: 1.35, stress: 14, aggression: 2 },
  { id: 'operator', title: 'Sortie sans le sujet', icon: '◇', description: 'Vous partez seul. Aucun stress pour lui, rendement plus faible.', skillBias: [], riskMod: 4, rewardMod: 0.72, suspicionMod: 0.8, stress: 0, operatorOnly: true }
];

export const ENDINGS = {
  collapse: { title: 'Fin — Effondrement biologique', icon: '∅', tone: 'tragic', text: 'Les tissus ne répondent plus. Le laboratoire retrouve son silence, chargé de toutes les décisions qui ont précédé.' },
  raid: { title: 'Fin — Le sous-sol ouvert', icon: '◎', tone: 'tragic', text: 'Les autorités entrent avant l’aube. Le sujet est emporté comme une preuve, et votre dossier devient l’histoire officielle.' },
  escape: { title: 'Fin — La porte dans la nuit', icon: '↝', tone: 'ambiguous', text: 'La porte cède. Le sujet disparaît dans une ville qui ignore encore ce qu’elle vient d’accueillir.' },
  person: { title: 'Fin — Une personne incomplète', icon: '◡', tone: 'hopeful', text: 'Il connaît son nom, formule ses choix et comprend votre peur. Vous n’avez pas recréé les morts : vous avez accompagné une nouvelle personne.' },
  companion: { title: 'Fin — Le pacte clandestin', icon: '∞', tone: 'hopeful', text: 'Il ne retrouvera jamais une vie ordinaire, mais il choisit de rester. Le laboratoire devient un refuge partagé plutôt qu’une cage.' },
  weapon: { title: 'Fin — Conditionné', icon: '!', tone: 'dark', text: 'Il exécute chaque ordre avec une précision parfaite. Vous avez gagné le contrôle et perdu tout ce qui aurait pu répondre librement.' },
  release: { title: 'Fin — Le dehors', icon: '☼', tone: 'ambiguous', text: 'Vous effacez les traces, préparez une identité et ouvrez la porte. Son premier pas dehors n’appartient qu’à lui.' },
  research: { title: 'Fin — Protocole Lazarus', icon: '⌁', tone: 'dark', text: 'Les données sont complètes, reproductibles et vendables. Le sujet comprend trop tard qu’il n’était jamais la finalité de l’expérience.' }
};

export const TUTORIAL_STEPS = [
  { id: 'hud', title: 'Le temps compte', text: 'Chaque action fait avancer l’horloge. Nutrition, hydratation et tissus évoluent en continu.' },
  { id: 'relationship', title: 'Un comportement émergent', text: 'Confiance, peur, agressivité et attachement changent selon votre manière de l’élever.' },
  { id: 'outside', title: 'Le monde observe', text: 'Les sorties rapportent des ressources mais augmentent la suspicion. Le laboratoire doit rester crédible.' },
  { id: 'goal', title: 'Quatorze jours', text: 'Stabilisez le sujet jusqu’au jour 14. La conclusion dépendra de sa santé, de son autonomie et de vos choix.' }
];

// Acte II : événements et fins des Jumeaux (src/twins.js), filtrés par state.act.
RANDOM_EVENTS.push(...TWIN_EVENTS, ...MORGUE_EVENTS, ...FARM_EVENTS, ...CAISSON_EVENTS, ...GEN_EVENTS);
Object.assign(ENDINGS, TWIN_ENDINGS, MORGUE_ENDINGS, FARM_ENDINGS, CAMPAIGN_ENDINGS, GEN_ENDINGS);

// Nouvelle partie+ : difficulté Autopsie (verrouillée tant que la campagne n’est pas achevée).
DIFFICULTIES.push(AUTOPSY_DIFFICULTY);

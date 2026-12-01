# 06 — Prompts artistiques

Ces prompts sont des **spécifications de production**. Aucune image n'est générée ni livrée par ce document. Chaque ressource produite doit être inspectée, normalisée, inscrite dans src/art.js et tracée dans ART_PROVENANCE.md (mode de production, prompt, date, rejets).

Pour les sprites de la Surface (2.5D), utiliser **SpriteCast** si le plugin est réellement installé (.agents/skills/spritecast/SKILL.md) : vérification de la rotation neutre, 8 directions, cohérence des frames. Sinon, suivre le flux d'images actuel.

## 0. Bases de prompt

### Base STANDARD (canon actuel, non gore)
> Asset bitmap original pour LAZARUS // ASSEMBLY, jeu narratif biopunk clinique, réaliste et adulte. Europe occidentale contemporaine, béton humide, acier brossé, verre embué. Palette charbon #060809 #101617 #1b2425, sauge désaturée #c7d9c5 #8fa390, ambre rare #c4aa72, rouge sourd #ba6f68. Réalisme cinématographique légèrement pictural, grain 35 mm discret, lumière contenue. Sujets composites : peau de donneurs de teintes légèrement différentes, coutures biologiques fermées. Aucun texte, logo, HUD, watermark, franchise reconnaissable, zombie caricatural, savant fou ; ressemblance à Frankenstein exclue.

### Base EXPLICITE (Mode Explicite 18+, jeu de variantes séparé : assets/art/x1/)
> Même base que la version STANDARD, en horreur corporelle réaliste et adulte : coutures épaisses partiellement ouvertes, suintements, ecchymoses post-mortem, marbrures, sang séché sombre, zones de nécrose localisées, agrafes et broches visibles. Réalisme médico-légal, jamais caricatural ni grotesque, sans exagération cartoon. Ni procédure chirurgicale lisible, ni organe isolé en gros plan, ni contenu sexuel, ni mineur reconnaissable. Aucun texte, logo ni watermark.

Règle d'intégration : la variante explicite d'une image n'est chargée que si settings.explicit vaut true ; sinon on retombe sur l'image standard. La variante doit garder **exactement le même cadrage** que l'image standard, pour que les zones interactives restent valables.

## 1. Scènes de lieu (1600×900, JPEG)

| Fichier | Prompt spécifique |
|---|---|
| core/prologue-hand.jpg | Une main humaine isolée sur un plateau d'acier, reliée à de fins tubes ambrés, sous une lampe de bureau, sous-sol nocturne. |
| acts/2/twin-habitat.jpg | Deux sujets composites assis dos à dos sur deux couchettes, même sous-sol réaménagé, lumière divisée en deux zones. |
| acts/3/morgue.jpg | Aile de morgue hospitalière désaffectée, rangées de tiroirs réfrigérés, néons à moitié éteints, carrelage blanc fêlé. |
| acts/3/hospital-corridor.jpg | Couloir d'hôpital la nuit, chariot abandonné, porte battante, veilleuses vertes. |
| acts/4/farm-exterior.jpg | Ferme isolée sous la neige au crépuscule, grange, chambre froide industrielle accolée, une seule fenêtre éclairée. |
| acts/4/coldroom.jpg | Chambre froide agricole transformée en laboratoire, carcasses de bœuf écartées sur des rails, table NEX au centre. |
| acts/5/caisson.jpg | Laboratoire militaire des années 1990 abandonné, caisson de stase vitré central, écrans cathodiques morts, poussière. |
| acts/5/l7-stasis.jpg | Silhouette humaine composite flottant dans un caisson de liquide ambré trouble, perçue à travers la vitre rayée. |

Variantes explicites (même cadrage) : morgue avec tiroirs entrouverts et sacs mortuaires tachés ; chambre froide avec sang animal au sol ; L-7 avec une décomposition partielle visible à travers le liquide.

## 2. Portraits de personnages (512×512, JPEG, cadrage épaules)

| Fichier | Prompt |
|---|---|
| npc/ferrand.jpg | Femme de 68 ans, cardigan, regard inquiet et doux, palier d'immeuble mal éclairé. |
| npc/vasquez.jpg | Homme de 50 ans, ventre, tablier de boucher propre, sourire commercial, quai nocturne derrière. |
| npc/sorel.jpg | Femme de 38 ans, blouse de légiste, cernes, cheveux attachés, lumière de néon froide. |
| npc/gendre.jpg | Homme de 52 ans, costume sobre, imperméable, expression polie et attentive, couloir administratif. |
| npc/agathe.jpg | Femme de 60 ans, cheveux gris courts, châle, petite croix discrète, église vide. |
| npc/elise.jpg | Jeune femme de 19 ans (adulte, traits clairement adultes), parka, cheveux en bataille, grange en arrière-plan. |
| npc/anselme.jpg | Homme de 41 ans, costume sur mesure, lunettes fines, hall de clinique privée lumineux. |
| npc/halden.jpg | Femme de 74 ans, très maigre, oxygène nasal, regard perçant, bureau couvert d'archives. |
| subjects/castor.jpg, subjects/pollux.jpg | Deux sujets composites aux traits jeunes adultes, même coupe rasée, coutures de teintes différentes, un regard confiant et un regard méfiant. |
| subjects/anonyme.jpg | Sujet composite aux neuf teintes de peau, visage asymétrique, regard calme. |
| subjects/l7.jpg | Sujet composite ancien, coutures de fil chirurgical noir des années 1990, peau parcheminée, uniforme militaire déchiré. |

Variantes explicites des sujets : mêmes portraits, avec des coutures fraîches suintantes, des ecchymoses et une décomposition légère (L-7 : décomposition marquée, mâchoire maintenue par du fil de fer).

## 3. Sprites de la Surface (2.5D isométrique, 8 directions)

- Caméra : isométrique 2:1, 30°, vue de 3/4 haute. Taille de personnage : 96 px de haut dans une case de 128×128, en PNG avec alpha.
- Animations par personnage : idle (4 frames), marche (8), course (8), accroupi (4), interaction (6), panique (6).

| Sprite | Prompt de base |
|---|---|
| sprites/subject_hoodie | Sujet composite canon en sweat à capuche anthracite et gants, capuche relevée, posture voûtée. |
| sprites/subject_uniform | Même sujet en tenue d'agent d'entretien hospitalier, chariot. |
| sprites/subject_coat | Même sujet en long manteau et écharpe couvrant le cou. |
| sprites/operator | Homme de 45 ans, parka sombre, sac médical en bandoulière. |
| sprites/nurse_night | Infirmière de nuit, gilet, lampe de poche. |
| sprites/guard | Agent de sécurité, uniforme, radio, lampe. |
| sprites/family | Proche en deuil (variantes homme et femme), manteau, tête basse. |
| sprites/police_municipal | Policier municipal, uniforme français générique sans insigne réel. |
| sprites/hermes_agent | Agent en civil, imperméable, oreillette. |
| sprites/stray_cat, sprites/farm_dog | Animaux, 4 directions suffisent. |

Props isométriques (128×128 à 256×256) : chariot de morgue, brancard, tiroir de morgue ouvert ou fermé, distributeur, poubelle hospitalière, sac mortuaire, glacière, table NEX, caisson de stase, botte de foin, motoculteur, voiture utilitaire.

Version explicite des props : sac mortuaire taché, brancard ensanglanté, glacière ouverte contenant des sachets d'organes flous et non lisibles.

## 4. Illustrations d'événements et de missions (1200×675 ou 1600×900)

Une image par nouvel événement et par nouvelle mission (05_CONTENT_CATALOG.md §3 et §4). Gabarit :
> [Base STANDARD]. Scène : <lieu>, <moment>. Action figée juste avant la décision : <description en une phrase>. Le sujet, s'il est présent, reste lisible au centre-gauche ; zone sombre à droite pour l'interface.

Exemples :
- events/lucas_photo.jpg : cage d'escalier, avis de recherche avec la photo floue d'un jeune homme collé au mur, le sujet immobile devant, la main levée vers l'affiche.
- events/same_song.jpg : deux sujets debout côte à côte, bouches entrouvertes, lumière ambrée unique.
- events/drawer_open.jpg : la légiste tire un tiroir de morgue vide, vue depuis l'intérieur du tiroir.
- events/hitchhiker.jpg : route départementale enneigée la nuit, silhouette d'auto-stoppeur dans les phares (aucune violence montrée).

## 5. Fins (1600×900)

Une illustration par fin d'acte et par fin de campagne : 39 images, plus leurs 39 variantes explicites.

## 6. Icônes et interface (256×256 PNG)

Arbre de savoir (30 icônes), succès (60 médaillons de style plaque de morgue gravée sans texte), salles des Générations (12), déguisements (8), provenances (légale, grise, criminelle, vétérinaire, vivante).

## 7. Budget et format

- Budget actuel : plafond de 8 Mio. L'édition complète demande un **chargement par acte** : un pack par acte, chargé à la demande et mis en cache hors ligne séparément, avec un plafond de 8 Mio par pack.
- Volume estimé : environ 420 ressources standard et 160 variantes explicites.

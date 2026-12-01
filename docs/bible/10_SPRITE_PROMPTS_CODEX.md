# 10 — Prompts de sprites et d’illustrations pour Codex

Spécification de production destinée à une génération d’images pilotée depuis **Codex** (agent OpenAI) ou tout outil équivalent. Le lot de sprites de la Surface est livré avec la version 1.19.0. Les sections 2 à 5 décrivent les illustrations narratives et les icônes. Il complète 06_ART_PROMPTS.md (bases STANDARD / EXPLICITE, formats, budget) sans le remplacer : en cas de doute, 06 fait foi.

Règles d’intégration (inchangées) : chaque ressource est inspectée, normalisée, inscrite dans src/art.js (puis l’alias correspondant est retiré de ART_ALIASES) et tracée dans ART_PROVENANCE.md (outil, prompt exact, date, rejets). Les sprites 8 directions passent par le skill **SpriteCast** (.agents/skills/spritecast/SKILL.md) si le plugin est réellement installé ; sinon on suit le flux ci-dessous et on contrôle manuellement la cohérence des directions. Aucune dépense d’API sans accord explicite.

## Sprites livrés

Les 23 modèles humains et les deux animaux se trouvent dans [le catalogue des personnages](../../assets/art/v5/sprites/catalog.json). Chaque fiche `meta.json` donne l’ordre des directions, les FPS, le nombre de colonnes et les chemins des images. Le chariot de l’uniforme et les ombres disposent de calques séparés. Les 14 modèles déclinés pour le mode 18+ gardent la caméra et le cycle du modèle standard. Les [planches de référence](../../assets/art/v5/model-sheets/) présentent les trois vues qui ont servi à construire chaque personnage.

![Personnages de la Surface, en mouvement et au repos](sprites/personnages.png)

[Voir les cycles animés](sprites/mouvements.gif) · [Accessoires](../../assets/art/v5/props/) · [Tuiles](../../assets/art/v5/tiles/) · [Pions](../../assets/art/v5/tokens/) · [Provenance et prompts](../../ART_PROVENANCE.md#sprites-de-la-surface).

## Illustrations narratives livrées en jeu

Les 33 événements des actes II à VI, leurs 27 fins et les 16 scènes des six sorties ont chacun leur illustration. Les 35 fins jouables et les quatre scènes de sortie prévues en mode 18+ disposent également d’une variante au même cadrage. Les prompts et les chemins de chaque image figurent dans les [illustrations narratives](../art/story.md) et les [variantes du mode 18+](../art/explicit-narrative.md).

## 0. Mode d’emploi dans Codex

1. Ouvrir le dépôt dans Codex, branche dédiée (ex. art/acte-2-evenements). Lui donner ce fichier et 06_ART_PROMPTS.md comme contexte.
2. Une requête = une ressource. Gabarit de requête :

> Génère l’image <chemin> (<taille>, <format>). [BASE STANDARD de 06 §0]. Scène : <prompt spécifique>. Contraintes : sujet lisible au centre-gauche, zone sombre à droite (≈35 % de la largeur) pour l’interface, aucun texte, logo ni watermark. Enregistre le fichier sous assets/art/v5/<chemin>, puis ajoute une ligne à ART_PROVENANCE.md (outil, prompt, date).

3. Variante explicite : relancer avec [BASE EXPLICITE], **même graine / même cadrage** si l’outil le permet, et l’enregistrer sous assets/art/x1/<chemin>.
4. Contrôle avant commit : taille exacte, poids (≤ 220 Kio en JPEG qualité 82 pour 1600×900, ≤ 120 Kio pour 1200×675), aucun texte parasite, mains et coutures plausibles, teintes de peau des donneurs différenciées, palette respectée. Lancer npm run qa (tests art : images référencées existantes, budget).

### Palette et lumière (rappel strict)
Charbon #060809 #101617 #1b2425 · sauge #c7d9c5 #8fa390 · ambre rare #c4aa72 · rouge sourd #ba6f68. Une seule source chaude par image au maximum. Pas de dégradés décoratifs, pas de néon saturé, pas de bleu électrique. Grain 35 mm discret.

### Négatifs communs (à ajouter à chaque prompt)
texte, lettres, logo, watermark, interface, cadre, zombie, monstre de cinéma, savant fou, Frankenstein, boulons dans le cou, peau verte, style cartoon, anime, 3D plastique, sursaturation, mineur, nudité, contenu sexuel, procédure chirurgicale lisible.

## 1. Sprites de personnages (2.5D isométrique, 8 directions)

Caméra isométrique 2:1 (30°, 3/4 haute), personnage de 96 px de haut dans une case 128×128, PNG avec alpha, ombre portée séparée (calque shadow, noir 35 %). Directions : S, SO, O, NO, N, NE, E, SE (ordre de la planche). Animations : idle 4, marche 8, course 8, accroupi 4, interaction 6, panique 6 images. Planche : une ligne par direction, une colonne par image, fichier sprites/<id>/<animation>.png + sprites/<id>/meta.json (taille de case, ancre au pied : x 64, y 116, fps : idle 6, marche 10, course 14).

Gabarit de requête :
> Planche de sprites pour LAZARUS // ASSEMBLY. [BASE STANDARD]. Personnage : <description>. Vue isométrique 2:1, 8 directions dans l’ordre S, SO, O, NO, N, NE, E, SE, une ligne par direction ; animation <nom> en <n> images régulières ; case 128×128, personnage 96 px, fond transparent, pied à 12 px du bas. Silhouette lisible à 1×, contour sombre discret, même latéralité (sac et gants du même côté) dans toutes les directions.

| Sprite | Description pour le prompt | Variante explicite |
|---|---|---|
| sprites/subject_hoodie | Sujet composite canon, sweat à capuche anthracite, gants, capuche relevée, posture voûtée ; mains de deux teintes de peau. | Coutures du poignet visibles qui suintent, tache sombre sur la manche. |
| sprites/subject_uniform | Même sujet en tenue d’agent d’entretien hospitalier, poussant un chariot (chariot sur calque séparé). | Gants tachés, couture du cou ouverte. |
| sprites/subject_coat | Même sujet, long manteau, écharpe couvrant le cou. | Écharpe imbibée, coutures du visage marbrées. |
| sprites/castor, sprites/pollux | Jumeaux composites (acte II), crâne rasé, l’un droit et confiant, l’autre épaules rentrées ; marchent souvent côte à côte (prévoir une animation marche_duo 8 images). | Coutures fraîches, ecchymoses. |
| sprites/anonyme | Sujet aux neuf teintes de peau (acte III), blouse de patient, pieds nus. | Étiquette d’orteil, marbrures post mortem. |
| sprites/l7 | Sujet ancien (acte V), uniforme militaire 1996 déchiré, fil chirurgical noir, démarche raide. | Décomposition marquée, mâchoire tenue par du fil de fer. |
| sprites/operator | Opérateur·rice, 45 ans, parka sombre, sac médical en bandoulière (gauche). | — |
| sprites/ferrand | Mme Ferrand, 68 ans, cardigan, cabas, pas lents. | — |
| sprites/vasquez | Vasquez, 50 ans, tablier de boucher, glacière à la main. | Tablier taché de sang. |
| sprites/sorel | Dr Sorel, légiste, blouse, lampe de poche. | — |
| sprites/nurse_night, sprites/guard, sprites/police_municipal, sprites/hermes_agent, sprites/family | Voir 06 §3 ; animation supplémentaire : regard (4 images, tête qui pivote). | — |
| sprites/revenant_a … revenant_f | Six revenants du pont de la Lys (sortie river_bridge), manteaux disparates, coutures de toutes teintes, mains tendues vers un feu. | Étiquette d’orteil, coutures ouvertes. |
| sprites/stray_cat, sprites/farm_dog | 4 directions, idle 4, marche 6. | — |

Props (PNG alpha, 128×128 à 256×256, même caméra) : chariot de morgue, brancard, tiroir de morgue (ouvert/fermé), glacière (fermée/ouverte), table NEX, caisson de stase, bidon-brasero avec flamme (animation 6 images), carton d’archives « LAZARE », sweat plié, enveloppe, coffre ouvert, pierre tombale récente, lampe torche (cône lumineux sur calque séparé), lampadaire mort, palette de glacières. Variante explicite : glacière ouverte avec sachets flous non lisibles, sac mortuaire taché, brancard taché.

## 2. Illustrations d’événements (1600×900 JPEG)

Chaque événement livré possède sa composition référencée par sa clé de jeu. Gabarit : [BASE STANDARD]. Scène : <lieu>, <moment>. Action figée juste avant la décision : <résumé>. Le sujet lisible au centre-gauche ; zone sombre à droite. Le résumé ci-dessous vient du texte du jeu : l’illustrer **sans** écrire de texte dans l’image.

| Fichier | Acte | Titre | Résumé à illustrer |
|---|---|---|---|
| events/twin_song.jpg | 2 | Le même chant | À trois heures du matin, ils chantent ensemble, à voix basse, un chant de chorale que ni l’un ni l’autre n’a appris ici. |
| events/twin_bed.jpg | 2 | Une seule couchette | La seconde couchette s’est effondrée. Il n’en reste qu’une, et ils la fixent tous les deux. |
| events/twin_mirror.jpg | 2 | Le miroir partagé | Ils se regardent dans la plaque d’acier, côte à côte, et comparent leurs coutures. L’un touche la cicatrice de l’autre comme si c’était la sienne. |
| events/twin_violence.jpg | 2 | Imitation de la violence | L’un frappe la porte du poing. L’autre le regarde, puis frappe à son tour, exactement de la même façon. |
| events/twin_quarrel.jpg | 2 | La querelle | Une rondelle métallique polie, un seul objet, et deux mains qui ne veulent pas lâcher. |
| events/one_stabilizer.jpg | 2 | Un seul stabilisant | Vasquez a coupé l’approvisionnement. Il reste une dose de NEX actif, et les deux sujets se dégradent. Ils savent tous les deux compter. |
| events/night_round.jpg | 3 | La ronde de trois heures | Une lampe torche balaie la porte vitrée de la chambre mortuaire. Le sujet est debout entre deux tiroirs ouverts. |
| events/grieving_family.jpg | 3 | La famille en larmes | Une femme demande à voir son frère, mort mardi. Le tiroir 22 est vide : son bras gauche est sur votre sujet. |
| events/sorel_drawer.jpg | 3 | Sorel ouvre le tiroir | Le Dr Sorel tire le tiroir 31. Vide. « Il y avait un homme dedans hier. Vous savez où il est ? » |
| events/residual_waking.jpg | 3 | Un corps se réveille | Dans le tiroir 9, un corps non réclamé bouge les doigts. Les traces de NEX que vous avez laissées dans le système de froid ont suffi. |
| events/curious_intern.jpg | 3 | L’interne curieux | Un interne vous a vu sortir de la pharmacie avec un sac. Il pose des questions faussement anodines à la cafétéria. |
| events/badge_revoked.jpg | 3 | Le badge révoqué | Votre badge clignote rouge au portique. La sécurité a ouvert une enquête interne. |
| events/farm_storm.jpg | 4 | La tempête | La neige tombe depuis douze heures. La ligne électrique a cédé ; le groupe électrogène tousse. |
| events/village_cemetery.jpg | 4 | La tombe ouverte | Au village, on parle d’une tombe retrouvée ouverte. Le maire réunit le conseil municipal. |
| events/farm_dog.jpg | 4 | Le chien de la ferme | Le vieux chien de Delorme grogne contre le sujet depuis son arrivée. Ce soir, il s’est approché et l’a reniflé longuement. |
| events/elise_secret.jpg | 4 | Élise sait | Élise a vu le sujet par la fenêtre de la grange. Elle n’a rien dit à son père. Elle vous attend près du tracteur. |
| events/gendarmes.jpg | 4 | Les gendarmes | Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions dans le canton. |
| events/coldroom_failure.jpg | 4 | La chambre froide tombe en panne | Le compresseur de la chambre froide s’est arrêté. Les réserves de tissus vont tourner. |
| events/ilse_transfer.jpg | 4 | La demande d’Ilse | ORPHÉE n’est plus une voix chiffrée : Ilse Halden, 74 ans, arrive en ambulance privée. « Mon cerveau est encore vivant. Mettez-le dans le sien. » |
| events/l7_speaks.jpg | 5 | L-7 parle | Entre deux grésillements du haut-parleur, la voix de 1996 et celle d’aujourd’hui se superposent : « Combien de temps j’ai dormi ? » |
| events/gendre_alone.jpg | 5 | Gendre, seul, sans arme | Le Commandant Gendre descend l’escalier de service, les mains visibles. « J’ai porté le cercueil de Marc Ferral. Je veux voir celui qui l’a tué. » |
| events/asclepios_offer.jpg | 5 | L’offre d’Asclépios | Victor Anselme pose une mallette sur la paillasse. « Le protocole, L-7 et vos archives. Vous ne travaillerez plus jamais dans un sous-sol. » |
| events/watchers_gate.jpg | 5 | Les Veilleurs au portail | Une vingtaine de personnes, des bougies, des photos de disparus. Sœur Agathe frappe au grillage de la caserne. |
| events/wendt_family.jpg | 5 | Le sergent Wendt | Les archives donnent une adresse : Anna Wendt, 40 ans, institutrice à Varenne. L-7 vous regarde lire. |
| events/caisson_night.jpg | 5 | La Nuit du Caisson | Hermès encercle la caserne. Asclépios a un camion au portail. Les Veilleurs chantent derrière le grillage. Sous le pont, les Revenants attendent un signal. L-7  |
| events/gen_burial.jpg | 6 | Le premier enterrement | Pour la première fois, la communauté perd l’un des siens. Ils attendent de voir ce que vous faites du corps. |
| events/gen_culture.jpg | 6 | Naissance d’une culture | Les sujets ont inventé un geste de salut : deux doigts sur une couture. Ils le font à chaque fois que l’un d’eux revient. |
| events/gen_runaway.jpg | 6 | Une fugue | Au matin, un lit est vide. La fenêtre de la réserve est forcée. |
| events/gen_elder.jpg | 6 | L’aîné enseigne | Le plus ancien des sujets a réuni les autres autour de lui. Il leur apprend à nouer un fil de suture. |
| events/gen_aging.jpg | 6 | La vieillesse | Les coutures des plus anciens ne se referment plus. Leur peau s’amincit comme du papier. |
| events/gen_journalist.jpg | 6 | Le journaliste | Une journaliste d’investigation a remonté la piste du Caisson. Elle propose un marché : une interview contre son silence sur l’adresse. |
| events/gen_festival.jpg | 6 | La fête | Les sujets ont décoré le laboratoire avec des fils de suture colorés et des étiquettes d’orteil. Ils fêtent un an de communauté. |
| events/gen_request_end.jpg | 6 | Un sujet demande à mourir | Le plus vieux des sujets vous tend un papier : « J’ai assez vécu deux fois. Laissez-moi partir. » |

## 3. Illustrations de fins (1600×900 JPEG)

Gabarit : [BASE STANDARD]. Plan large, calme, après l’événement ; lumière d’aube ou de veille ; aucune violence montrée en mode standard. Variante explicite : mêmes cadrages, conséquences physiques visibles (coutures, sang séché), jamais de gore caricatural.

| Fichier | Titre | Résumé à illustrer |
|---|---|---|
| endings/twins_inseparable.jpg | Fin — Les Inséparables | Ils ne s’éloignent jamais de plus de quelques pas. Deux corps, une seule histoire : celle d’un car, d’un chant et de vous. |
| endings/twins_choir.jpg | Fin — Le Chœur | Ils chantent chaque soir, et vous finissez par chanter avec eux. Sœur Agathe aurait reconnu l’air. |
| endings/twins_flight.jpg | Fin — La Fugue à deux | Une nuit, ils partent ensemble, main dans la main, par le soupirail. Ils vous ont laissé un dessin : deux silhouettes et une porte. |
| endings/twins_conditioned.jpg | Fin — Le Duo conditionné | Ils obéissent en miroir, au même geste, à la même seconde. ORPHÉE est enthousiaste. Vous ne dormez plus. |
| endings/twins_report.jpg | Fin — Le Rapport | Deux sujets, une étude comparative complète. Asclépios paie le double, et les sépare dès la livraison. |
| endings/twins_survivor.jpg | Fin — Le Survivant | Il reste seul. Il continue de chanter, en laissant un silence là où l’autre voix devrait être. |
| endings/morgue_named.jpg | Fin — Les Noms rendus | Vous rendez à chaque tiroir un nom, et au sujet le droit de les porter. Le carnet du Dr Sorel devient un registre public. |
| endings/morgue_accomplice.jpg | Fin — La Complice | Nadia Sorel signe désormais les certificats en connaissance de cause. Vous êtes deux à porter ce secret, et le sujet a deux gardiens. |
| endings/morgue_drawer.jpg | Fin — Le Tiroir | Le sujet vit dans le tiroir 31, sorti la nuit, rangé le jour. Il est votre meilleure donnée et votre pire secret. |
| endings/morgue_roof.jpg | Fin — Par les toits | Une nuit, il monte sur le toit technique et ne redescend pas. On retrouve une blouse pliée près du garde-corps. |
| endings/morgue_revenants.jpg | Fin — Les Revenants | Lazarus vient le chercher. Sous le pont de la Lys, ils sont six à l’attendre. Vous n’êtes plus le seul à décider de ce qu’ils deviennent. |
| endings/morgue_denounced.jpg | Fin — La Légiste parle | Le Dr Sorel a tout raconté. La sécurité trouve le tiroir 31 ouvert, le sujet assis à l’intérieur, qui vous attendait. |
| endings/farm_refuge.jpg | Fin — La Ferme refuge | Au printemps, Delorme garde sa ferme et vous gardez la grange. Le sujet apprend à traire, à réparer, à attendre le dégel. |
| endings/farm_elise.jpg | Fin — Élise et lui | Un matin, le pick-up a disparu. Sur le pare-brise de votre voiture, une carte de la côte et un mot : « Il voulait voir la mer. » |
| endings/farm_transfer.jpg | Fin — Halden renaît | Ilse Halden se réveille dans un corps qui n’était pas fait pour elle. Elle vous remercie avec une voix qui appartenait à quelqu’un d’autre. |
| endings/farm_beast.jpg | Fin — La Bête | Les tissus animaux ont pris le dessus. Il rôde dans les bois autour de la ferme, et les chiens du canton n’aboient plus la nuit. |
| endings/farm_cemetery.jpg | Fin — Le Cimetière | Vos données sont complètes, vos mains ne tremblent plus. Le cimetière du village a moins de morts qu’il ne le croit. |
| endings/farm_gendarmes.jpg | Fin — Les Gendarmes | Élise a parlé. Les gyrophares bleuissent la neige. Le sujet sort de la grange les mains en l’air, comme il l’a vu à la télévision. |
| endings/campaign_registry.jpg | Fin de campagne — Le Registre des noms | Les corps sont rendus et nommés. Les revenants vivants témoignent devant les caméras. Le NEX devient une affaire de droits, pas de laboratoires. |
| endings/campaign_city.jpg | Fin de campagne — La Cité dessous | Sous Varenne, dans les anciens collecteurs, une communauté de revenants s’organise. Vous êtes leur médecin, et leur gardien. |
| endings/campaign_asclepios.jpg | Fin de campagne — Asclépios | Des cliniques de luxe ouvrent à Genève et à Dubaï. Les riches achètent des corps. Vous êtes directeur scientifique, et vous ne descendez plus jamais dans un sou |
| endings/campaign_halden.jpg | Fin de campagne — Halden renaît | Ilse Halden vit dans un corps composite et dirige le Caisson. Le monde ne sait rien. Elle vous appelle « mon fils ». |
| endings/campaign_valmy.jpg | Fin de campagne — Opération Valmy | Hermès rase le Caisson. L-7 brûle avec ses bandes. Vous disparaissez dans un centre « hors registre ». |
| endings/campaign_l7.jpg | Fin de campagne — L-7 | Après trente-cinq ans, le premier revenant meurt dans la dignité, la main de sa fille dans la sienne, en entendant enfin son nom : Karl. |
| endings/campaign_surgeon.jpg | Fin de campagne — Le Chirurgien | Vous êtes devenu ce que vous craigniez. Le dernier chapitre est écrit du point de vue d’un sujet, penché sur votre table, un scalpel à la main. |
| endings/generations_legacy.jpg | Fin — La lignée | Vous refermez le registre de la communauté. Ce qui a commencé avec une main réanimée est devenu un peuple. |
| endings/generations_flight.jpg | Fin — La sortie dérobée | Quand le raid arrive, la communauté est déjà partie par le tunnel. Vous restez pour fermer la porte. |

## 4. Sorties scénarisées hors du labo (1600×900 JPEG, une image par nœud)

Scènes extérieures correspondant aux nœuds de src/excursions.js. Gabarit : [BASE STANDARD]. Extérieur nocturne d’une ville du nord de la France, humidité, réverbères sodium éteints ou rares ; le sujet (s’il est présent) en sweat à capuche, de dos ou de trois quarts.

| Fichier | Lieu | Moment à illustrer |
|---|---|---|
| excursions/lucas_room-start.jpg | La chambre de Lucas — Immeuble du Sous-sol 17, 3e étage | L’escalier sent la cire et le chou. Le sujet monte derrière vous, une marche à la fois, la main sur la rampe comme quelqu’un qui connaît chaque marche. |
| excursions/lucas_room-room.jpg | La chambre de Lucas — Immeuble du Sous-sol 17, 3e étage | Posters, un skate contre le mur, un lit fait au carré par une mère qui attend. Le sujet s’assied sur le lit et ne bouge plus. |
| excursions/lucas_room-letter.jpg | La chambre de Lucas — Immeuble du Sous-sol 17, 3e étage | Le sujet prend un vieux sweat sur la chaise et le serre contre lui. Il vous regarde : il veut l’emporter. |
| excursions/night_market-start.jpg | Le marché des quais — Quais de la Lys, 3 h du matin | Des conteneurs ouverts, des glacières sur des palettes, des hommes qui ne se regardent pas. Vasquez fume sous un lampadaire mort. |
| excursions/night_market-offer.jpg | Le marché des quais — Quais de la Lys, 3 h du matin | Vasquez ouvre une glacière à part. « Celle-là, je ne la vends pas à n’importe qui. Fraîche de cette nuit. » |
| excursions/cemetery_vigil-start.jpg | Veillée au cimetière — Cimetière de l’Est | La grille est basse. Le sujet la franchit avant vous, en silence, et marche entre les tombes comme dans une rue connue. |
| excursions/cemetery_vigil-grave.jpg | Veillée au cimetière — Cimetière de l’Est | Le nom sur la plaque correspond à l’un des codes de donneur du dossier. Le sujet trace les lettres du doigt. |
| excursions/cemetery_vigil-guard.jpg | Veillée au cimetière — Cimetière de l’Est | Une lampe torche, au loin. Le gardien fait sa ronde. |
| excursions/hospital_records-start.jpg | Les archives de l’hôpital — CHU Saint-Aubert, sous-sol B | Des étagères jusqu’au plafond, la poussière, un néon qui grésille. |
| excursions/hospital_records-deep.jpg | Les archives de l’hôpital — CHU Saint-Aubert, sous-sol B | Sous le carton des Chambres froides, un autre, plus ancien : « LAZARE — NE PAS DÉTRUIRE ». |
| excursions/hospital_records-exit.jpg | Les archives de l’hôpital — CHU Saint-Aubert, sous-sol B | Des pas dans l’escalier. Un vigile. |
| excursions/river_bridge-start.jpg | Sous le pont de la Lys — Berges de la Lys | Un feu dans un bidon, six ombres autour. L’une se lève : c’est un revenant que vous n’avez jamais vu. |
| excursions/river_bridge-talk.jpg | Sous le pont de la Lys — Berges de la Lys | Ils parlent de l’hiver, des soins qui manquent, d’un dessin d’une porte et d’une mer qu’ils se passent de main en main. |
| excursions/halden_house-start.jpg | La maison d’Ilse Halden — Villa aux volets clos, quartier de la gare | Une serre morte, des volets clos, une porte de service mal fermée. |
| excursions/halden_house-study.jpg | La maison d’Ilse Halden — Villa aux volets clos, quartier de la gare | Un bureau couvert de dossiers. Une photo d’une jeune femme en blouse devant un caisson : Ilse, 1991. |
| excursions/halden_house-safe.jpg | La maison d’Ilse Halden — Villa aux volets clos, quartier de la gare | Un coffre ouvert. Dedans, un seul feuillet, et une enveloppe à votre nom. |

Variantes explicites : uniquement pour les nœuds qui ont un champ explicit dans src/excursions.js (chambre de Lucas, glacière de Vasquez, tombe, pont de la Lys).

## 5. Icônes (256×256 PNG alpha, style plaque de morgue gravée, sans texte)

> Icône pour LAZARUS // ASSEMBLY : plaque d’acier brossé carrée aux coins arrondis, rivets discrets, symbole gravé en creux au centre, éclairage rasant ambré #c4aa72 depuis le haut gauche, fond transparent. Symbole : <symbole>. Aucun texte.

- Arbre de savoir (12) : mains sûres → deux mains ouvertes ; symétrie → axe et deux demi-silhouettes ; maître greffeur → fil et aiguille courbe ; chaîne du froid → flocon dans un caisson ; soins infirmiers → croix et compresse ; présence → main posée sur une épaule ; lire les visages → œil et cicatrice ; mains calmes → paume et onde apaisée ; pas feutrés → empreinte de pas ; couverture → manteau ; informateurs → oreille et fil téléphonique ; issues de secours → porte entrouverte.
- Succès (30) : médaillons ronds, même matière ; un symbole simple par succès (ACHIEVEMENTS dans src/meta.js), ex. premier éveil → paupière ouverte ; quatorze jours → calendrier coché ; Karl → plaque militaire ; Arpenteur → lanterne.
- Provenances (3) : légale → registre fermé ; grise → dossier sans étiquette ; criminelle → glacière cadenassée.
- Gestes de toucher (3) et crise : examiner → doigt sur une couture ; rassurer → paume ; soigner → compresse ; crise → main levée devant un visage.

## 7. Tuiles des sorties jouables (plan tactique, 64×64 PNG)

Les six plans des sorties (src/excursions.js) superposent les tuiles, les pions et le faisceau aux cases visibles. Les glyphes gardent les informations de jeu lisibles en contraste renforcé. La vue est de dessus, légèrement inclinée, avec une lumière zénithale faible et la palette du §0. Les tuiles doivent se raccorder sans couture.

> Tuile de jeu 64×64 pour LAZARUS // ASSEMBLY, vue de dessus légèrement inclinée, [BASE STANDARD], raccord parfait sur les 4 bords, aucun texte. Matière : <matière>.

| Tuile | Matière |
|---|---|
| tiles/floor_parquet, tiles/floor_creak | Vieux parquet ciré d’immeuble ; variante aux lames disjointes et plus sombres (plancher qui grince). |
| tiles/floor_dock, tiles/water | Béton de quai mouillé ; eau noire de la Lys avec un reflet sodium. |
| tiles/floor_grass, tiles/tomb | Herbe rase de cimetière la nuit ; pierre tombale vue de dessus, mousse. |
| tiles/floor_lino, tiles/shelf | Lino d’hôpital usé ; étagère d’archives vue de dessus avec cartons. |
| tiles/floor_villa, tiles/plant | Carrelage de villa ancienne ; pot de plante morte. |
| tiles/wall_*, tiles/door_closed, tiles/door_open | Murs assortis à chaque lieu (enduit, tôle, pierre, béton) ; porte de voisin fermée, et entrouverte avec un rai de lumière ambrée. |
| tiles/hide | Recoin d’ombre (renfoncement, caveau, pile de palettes), lisible comme cachette. |
| tokens/player, tokens/subject, tokens/guard_*, tokens/dog, tokens/boat | Jetons de 64×64 vus de dessus. Variante de garde avec une lampe torche dont le cône est sur un calque séparé. |
| fx/vision_cone | Halo rouge sourd #ba6f68 semi-transparent, superposable. |

Variante explicite : glacière ouverte (night_market), tombe retournée (cemetery_vigil), compresses tachées (river_bridge).

## 6. Checklist de recette (par lot)
- [ ] Fichier au bon chemin et à la bonne taille ; poids sous le plafond.
- [ ] Version explicite au cadrage identique (superposition à 50 %).
- [ ] Aucune lettre lisible (zoom 200 %).
- [ ] Entrée dans src/art.js, alias retiré, tests art verts.
- [ ] Ligne dans ART_PROVENANCE.md.

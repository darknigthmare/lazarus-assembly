# Plaques de l’interface

Lot produit le 1er décembre 2026 pour les chapitres 06, section 6, et 10, section 5. Les 63 fichiers PNG de 256 × 256 pixels conservent la transparence autour de la pièce métallique. Le registre `src/ui-plate-art.js` associe chaque fichier à l’identifiant utilisé par le jeu.

## Fabrication

La matière d’acier brossé provient d’une texture originale générée avec OpenAI ImageGen. Chaque motif a été dessiné pour son action, son savoir ou son succès, rasterisé avec Inkscape puis gravé sur un prélèvement de la matière. Le rendu en relief, les rivets et la découpe des bords ont été réalisés avec NumPy, SciPy et Pillow. Les succès sont frappés sur un disque, les gestes, les provenances, les savoirs, les salles et les tenues sur une plaque à quatre rivets. Texte du prompt de matière employé intégralement en anglais :

> Asset type: game UI material source texture for LAZARUS // ASSEMBLY engraved morgue labels. Orthographic straight-on macro material scan filling the entire square image edge to edge with a flat sheet of fine horizontal brushed, worn gunmetal stainless steel. Quiet, tiny scratches occasionally cross the grain, realistic early 1990s medical instrument surface, cool charcoal gray and desaturated sage, extremely subtle warm amber grazing reflection in the upper left. Broad and even illumination suitable for engraving legible game pictograms over the texture. The whole image is only metal, completely blank, no obvious pattern, no objects, text, symbols, numbers, logos, borders, rivets, or camera perspective. Square material texture.

## Motifs livrés

Les chemins sont relatifs à `assets/art/v5/icons/`.

| Fichier PNG | Gravure |
| --- | --- |
| `knowledge/steady_hands.png` | Deux paumes ouvertes |
| `knowledge/symmetry.png` | Deux profils et leur axe |
| `knowledge/graft_master.png` | Aiguille courbe et fil |
| `knowledge/cold_chain.png` | Caisson frigorifique au flocon |
| `knowledge/nursing.png` | Croix médicale sur compresse |
| `knowledge/empath.png` | Main posée sur une épaule |
| `knowledge/reader.png` | Œil et suture verticale |
| `knowledge/calm_hands.png` | Paume et onde calme |
| `knowledge/quiet.png` | Empreintes de semelles |
| `knowledge/cover.png` | Manteau à revers |
| `knowledge/informants.png` | Oreille avec fil téléphonique |
| `knowledge/escape_routes.png` | Porte de secours entrouverte |
| `achievements/first_wake.png` | Paupière ouverte et lueur |
| `achievements/day14.png` | Calendrier coché |
| `achievements/person.png` | Buste à couture fermée |
| `achievements/companion.png` | Deux maillons entrelacés |
| `achievements/weapon.png` | Réticule de conditionnement |
| `achievements/twins.png` | Profils jumeaux côte à côte |
| `achievements/morgue.png` | Tiroir et étiquette restituée |
| `achievements/farm_refuge.png` | Bourgeon émergeant du sol |
| `achievements/campaign.png` | Cinq fiches de sujets disposées en éventail |
| `achievements/l7.png` | Plaque militaire fixée à sa chaînette |
| `achievements/surgeon.png` | Instrument et moniteur cardiaque |
| `achievements/all_endings_act1.png` | Trousseau de cinq clefs |
| `achievements/symmetry.png` | Balance à plateaux égaux |
| `achievements/nine_names.png` | Neuf étiquettes de donneurs |
| `achievements/pacifist.png` | Paume ouverte portant un rameau |
| `achievements/saint.png` | Halo et cœur |
| `achievements/monster.png` | Masque fendu |
| `achievements/ghost.png` | Silhouette sous un drap |
| `achievements/talker.png` | Deux bulles de dialogue |
| `achievements/all_tapes.png` | Cassette à deux bobines |
| `achievements/excursion.png` | Pas franchissant un seuil |
| `achievements/all_excursions.png` | Lanterne de terrain |
| `achievements/graft.png` | Pièce de peau découpée et suturée |
| `achievements/crisis.png` | Onde cardiaque apaisée |
| `achievements/archives10.png` | Boîte d’archives et fiche sortie |
| `achievements/archives20.png` | Dossier complet sanglé |
| `achievements/knowledge.png` | Livre ouvert avec une pousse |
| `achievements/season4.png` | Roue des quatre saisons |
| `achievements/six.png` | Six personnes réunies |
| `achievements/autopsy.png` | Ciseaux de dissection |
| `provenance/legal.png` | Registre relié fermé |
| `provenance/grey.png` | Dossier sans étiquette |
| `provenance/criminal.png` | Glacière cadenassée |
| `gestures/examine.png` | Doigt sur une couture |
| `gestures/soothe.png` | Paume accueillante |
| `gestures/treat.png` | Compresse tissée repliée |
| `gestures/crisis.png` | Main dressée devant un visage |
| `rooms/dorm.png` | Deux couchettes superposées et une échelle |
| `rooms/surgery.png` | Scialytique au-dessus d’une table |
| `rooms/greenhouse.png` | Serre vitrée et plant hydroponique |
| `rooms/cistern.png` | Cuve filtrante et conduite basse |
| `rooms/infirmary.png` | Lit de soins et potence de perfusion |
| `rooms/classroom.png` | Tableau et deux pupitres |
| `rooms/music.png` | Clavier et notes suspendues |
| `rooms/library.png` | Trois livres reliés et un volume incliné |
| `rooms/stasis.png` | Capsule verticale et niveau de liquide |
| `rooms/radio.png` | Récepteur radio, antenne et haut-parleur |
| `rooms/workshop.png` | Avant-bras mécanique articulé sur un établi |
| `rooms/escape.png` | Trappe intérieure et échelle descendante |
| `disguises/blouse.png` | Blouse médicale à revers et stéthoscope |
| `disguises/uniform.png` | Combinaison de travail et balai-brosse |

Le panneau de campagne affiche les savoirs et les succès. Les fiches de donneurs, les achats de modules et les offres de greffe affichent la provenance. Les trois boutons de contact, le panneau de crise et son écran de résolution affichent les gestes. Dans Générations, chaque carte de salle porte son pictogramme. Sur le plan de la Surface, la tenue portée apparaît au sélecteur de déguisement. Les libellés textuels restent accessibles aux lecteurs d’écran.

# Changelog

## 1.19.0 — Illustrations de campagne et retours visuels

- Les 25 personnages et animaux de la Surface, leurs accessoires, les pions et les faisceaux accompagnent les déplacements, les événements et les six sorties tactiques.
- Le catalogue d’assemblage et l’écran de greffe affichent les vues des neuf emplacements. Les visiteurs, les sujets, les salles de Générations, les savoirs et les succès disposent de leurs illustrations.
- Chaque événement et chacune des 35 fins jouables possède une illustration attitrée. Les 35 fins et quatre nœuds de sortie disposent également de leur variante adulte.
- L’introduction comporte six plans dans chaque édition. Au CHU Saint-Aubert, sélectionner une salle sur le plan affiche son décor.
- Les mesures NEX, le bruit, les fouilles et la progression de l’alerte disposent de retours visibles, y compris en mode de mouvement réduit.

[État de la couverture de la bible](docs/art/couverture.md)

## 1.18.0 — Sorties jouables

- les 6 sorties deviennent des **missions d’infiltration au tour par tour** sur un plan : rondes, cônes de vision, jauge d’alerte, bruit, planchers qui grincent, portes de voisins, cachettes, fouilles, et sujet qui vous suit ;
- une **mécanique propre à chaque sortie** : marchandage avec un revendeur, filature dans le noir, relève de garde, salut des revenants à reproduire, lampe qui s’épuise et coffre à combinaison ;
- scènes narratives réécrites pour s’emboîter avec le plan (choix qui changent la discrétion, le bruit, les gardes) ; bilan de discrétion ;
- clavier, manette et lecteur d’écran ; anglais ; axe sans violation ; 118 tests, dont un joueur automatique qui termine chaque sortie.

## 1.17.0 — Systèmes transverses et sorties hors du labo

- **donneurs procéduraux** (prénom, âge, métier, cause, trait) et **provenance** légale, grise ou criminelle, avec effets sur le prix, l’éthique et la suspicion ;
- **toucher** (examiner, rassurer, soigner localement) zone par zone ; **crises** sous forme de séquences de gestes non punitives (touches 1 à 4, sans minuteur en mouvement réduit) ;
- **greffe secondaire** au cabinet : un remplacement par emplacement, avec risque de rejet ;
- **méta-progression** : arbre de savoir (12 nœuds), 20 archives LAZARE, 30 succès, codex des donneurs, écran Campagne enrichi ; difficulté **Autopsie** (Nouvelle partie+) ;
- **6 sorties scénarisées** jouables hors du laboratoire (chambre de Lucas, marché des quais, cimetière, archives de l’hôpital, pont de la Lys, maison Halden) ;
- variantes explicites et anglaises ; 113 tests ;
- docs/bible/10 (prompts de sprites et d’illustrations pour Codex) et 11 (prompts musicaux pour Google Flow Music).

## 1.16.0 — Mode Générations

- **bac à sable sans fin**, débloqué après une fin de campagne : saisons de 28 jours avec 3 objectifs (parmi 8) et récompenses ; événements renouvelés et suspicion allégée à chaque saison ;
- **communauté** de 2 à 6 sujets : changement de sujet actif, besoins simulés pour tous, nouveaux sujets assemblés au bloc avec la culture du laboratoire ;
- **rôles** (soigneur, éclaireur, gardien, enseignant) et **culture transmise** ;
- **12 salles** (dortoir, bloc, serre, citerne, infirmerie, classe, musique, bibliothèque, stase, radio, atelier de prothèses, sortie dérobée) ; laboratoire hérité de la campagne (serre, citerne et radio) ;
- **vieillissement** dès 60 jours et prothèses ; **ossuaire** ; 8 événements de saison ; 2 fins (La lignée, La sortie dérobée) ;
- en-tête « Saison » ; variantes explicites et anglaises complètes ; outil tools/simulate-generations.mjs ; 102 tests ; axe sans violation ;
- docs/GAME_SUMMARY.md : résumé complet du jeu et liste de ce qui manque.

## 1.15.0 — Acte V « Le Caisson » et fins de campagne

- **acte V jouable**, débloqué après une fin de l’acte IV : reconstruction de L-7, le premier revenant de 1996 ; cinématique d’ouverture (la caserne Valmy, les écrans cathodiques, le caisson n° 7) ;
- **convergence des factions** : une négociation par jour avec la Cellule Hermès, la Fondation Asclépios, les Veilleurs (selon votre éthique) ou les Revenants libres (s’ils existent dans votre campagne) ; relations et effets propres ; Hermès resserre l’étau chaque nuit ;
- **bandes de 1996** : 5 enregistrements à écouter avec L-7 (une par jour) ; elles révèlent Karl Wendt, sa fille Anna et la mort du technicien Ferral ;
- 6 événements, dont **la Nuit du Caisson**, forcée au jour 13 (elle remplace la dernière nuit) ; visites d’Anselme, de Sœur Agathe et de Gendre ;
- **7 fins de campagne** : Le Registre des noms, La Cité dessous, Asclépios, Halden renaît, Opération Valmy, L-7, Le Chirurgien. Elles dépendent des **drapeaux de toute la campagne** : retour de Lazarus, revenants libres, transfert d’Ilse, total des meurtres ;
- l’écran Campagne signale la campagne achevée et invite à rejouer les actes ;
- variantes explicites et anglaises complètes ; 95 tests ; axe sans violation ; Chrome sur ordinateur et mobile, FR et EN.

## 1.14.0 — Acte IV « La Ferme »

- **acte IV jouable**, débloqué après une fin de l’acte III ; cinématique d’ouverture (la route enneigée, Élise au portail, la chambre froide, « À vous de trouver vos morts ») ;
- **sources autour de la ferme** à la place de la ville : coopérative (payante), chasse, abattoir (tissus animaux : agressivité), cimetière communal (profanation), et **l’auto-stoppeur** (meurtre possible mais jamais requis, confirmation explicite, éthique -15) ; une visite par jour et par source, prévision de réussite, sujet accompagné (butin ×1,3) ;
- **hiver** : -12 d’énergie par nuit et rumeurs du canton ; couper du bois (+24, +8 avec le sujet) ; sans énergie, le froid abîme les tissus ;
- **personnages** : Élise (2 scènes et une relation), Jean Delorme (sa dette), Ilse Halden enfin démasquée ;
- 7 événements, dont **la demande d’Ilse**, forcée au jour 11 (transfert de son cerveau dans le sujet) ; 6 fins (La Ferme refuge, Élise et lui, Halden renaît, La Bête, Le Cimetière, Les Gendarmes), avec variantes explicites, anglaises, épilogues et conséquences ;
- 88 tests ; axe sans violation ; Chrome sur ordinateur et mobile, FR et EN ; traduction améliorée des listes et des ratios.

## 1.13.0 — Acte III « La Morgue »

- **acte III jouable**, débloqué après une fin de l’acte II ; cinématique d’ouverture (l’incendie du Sous-sol 17, le badge, les 48 tiroirs) ;
- **système Surface** : plan de nuit du CHU (9 salles reliées), rondes horaires de 3 membres du personnel (agent de sécurité, infirmière de nuit, Dr Sorel), prévision de détection, déguisements récupérés à la buanderie (blouse, uniforme d’entretien, usure à l’emploi), sujet accompagné (butin ×1,4, détection +15), jauge d’alerte et incidents de sécurité. Les sorties en ville sont remplacées par l’hôpital ;
- le plan est un graphique de données calculé (SVG), doublé d’une liste de boutons accessible ; aucun nouvel asset bitmap ;
- **personnages** : Dr Nadia Sorel (2 scènes et une jauge de relation), Commandant Gendre (Cellule Hermès), et **retour de Lazarus** si l’acte I s’est terminé avec bienveillance ;
- 6 événements (la ronde de trois heures, la famille en larmes, Sorel ouvre le tiroir, un corps se réveille, l’interne curieux, le badge révoqué) et 6 fins (Les Noms rendus, La Complice, Le Tiroir, Par les toits, Les Revenants, La Légiste parle), toutes avec leurs variantes explicites, anglaises, épilogues et conséquences ;
- équilibrage par simulation (ACT=3) ; 82 tests ; axe sans violation ; Chrome sur ordinateur et mobile, FR et EN.

## 1.12.0 — Acte II « Les Jumeaux » et anglais complet

### Acte II jouable
- débloqué dans l’écran Campagne après une fin de l’acte I ; cinématique d’ouverture en 4 plans ;
- **lot jumelé** : vous assemblez le premier sujet, le second est composé à partir des modules voisins du même accident ; deux noms à l’éveil ;
- deux corps qui se dégradent en parallèle ; **changement de sujet actif** ; **imitation** (30 % des gains d’aptitude se transmettent, violence comprise) ; **jalousie** quand l’attention est trop inégale ; jauges **Lien** et **Rivalité** ;
- 5 actions dédiées (enseignement mutuel, soin mutuel, chant à deux, mise en compétition, commande à Vasquez) ;
- 6 événements propres (le même chant, une seule couchette, le miroir partagé, l’imitation de la violence, la querelle, **un seul stabilisant**, forcé au jour 10) avec leurs variantes explicites ;
- mort d’un jumeau sans fin de partie ; 6 fins propres (Inséparables, Chœur, Fugue à deux, Duo conditionné, Rapport, Survivant), avec épilogues et conséquences de campagne ;
- équilibrage par simulation : avance d’ORPHÉE, kit de départ, sorties à deux (récompenses ×1,5) ; aucun nouvel asset (alias d’illustrations).

### Anglais
- traduction de toute l’interface et de tous les textes narratifs (dialogues, visites, barks, cinématiques, prologue, identités, Mode Explicite, journal) par une table de 1 260 chaînes appliquée au DOM ; nombres et noms normalisés, repli par segments ;
- outils de maintenance tools/l10n/ (collecte par navigation automatisée et extraction statique).

### Qualité
- 74 tests ; contrôle Chrome sur ordinateur et mobile (FR et EN) ; axe WCAG A/AA sans violation.

## 1.11.0 — Voie coercitive et anglais (bêta)

- **voie coercitive viable** : un sujet conditionné réussit ses sorties grâce à son obéissance ; nouvelles améliorations Cage de contention et Collier GPS, avec un coût moral. Fins « Conditionné » en Protocole : 8 % → 22 % ;
- **anglais (bêta)** : tout le contenu de data.js est traduit (modules, actions, missions, événements, fins, tutoriel…), avec un sélecteur de langue dans les Paramètres et une reconstruction des sauvegardes dans la langue active ;
- docs/LOCALIZATION.md : état et étapes suivantes ; 62 tests.

## 1.10.0 — Campagne, prologue, visites et barks

- écran **Campagne « Les Cinq Corps »** : prologue, acte I jouable, actes II à V annoncés ; dernière fin, nombre de parties et conséquence narrative de chaque acte ;
- **prologue « La Main »** jouable : cinématique de 4 plans, 3 nuits de choix, 3 décisions finales qui fixent un héritage appliqué aux nouvelles parties ;
- méta-sauvegarde séparée (lazarus-assembly-campaign-v1), nettoyée à l’import ;
- **visites de PNJ** : Mme Ferrand (2 nœuds, révélation sur Lucas) et Vasquez (offre payante, provenance) ; jauges de relation sauvegardées ; réponses payantes vérifiées ;
- **barks** : répliques courtes selon 8 contextes et 3 stades d’expression, variantes explicites ;
- 58 tests et parcours Chrome sur ordinateur et mobile.

## 1.9.0 — Audit et finition

- audit complet (AUDIT.md) : 540 campagnes simulées, axe-core WCAG A/AA sur 10 écrans (0 violation), Chrome sur ordinateur et mobile, poids de chargement ;
- **équilibrage** : la décroissance quotidienne de la suspicion passe de 1,5 à 3. En Protocole, un joueur attentif atteint le jour 14 dans 90 % des cas (20 % avant) ;
- outil d’équilibrage npm run sim ;
- prise en charge manette (focus, validation, retour, onglets, paramètres) et plein écran (F) ;
- aide des commandes mise à jour ; 52 tests.

## 1.8.0 — Dialogues et cinématiques

- introduction cinématique au premier lancement (6 plans), rejouable depuis l’écran titre ;
- cinématiques d’ouverture du protocole, d’éveil, de dernière nuit et d’épilogue pour les 8 fins, avec variantes explicites ;
- conversations ramifiées : 10 sujets, 3 stades d’expression, 15 nœuds, effets et conclusions écrites ;
- réglage « Cinématiques », navigation clavier (Espace, flèche droite, Entrée, Échap) et mouvement réduit ;
- 6 nouveaux tests (51 au total) et contrôle Chrome sur ordinateur et mobile ;
- bible : docs/bible/09_DIALOGUES_CINEMATICS.md (scripts des actes II à V, dialogues des PNJ, barks, interactions, séquences à QTE).

## Non publié — Bible étendue

- ajout de docs/bible/ (9 documents) : lore du NEX, campagne « Les Cinq Corps » en 5 actes, 10 PNJ, systèmes de méta-progression, Deuxième sujet, Surface, Générations, catalogue de contenu (40 modules, 68 événements, 28 missions, 22 améliorations, 60 succès), prompts artistiques standard et explicites, audio, jalons M1 à M10.

## 1.7.0 — Identités résiduelles

- nouvelle section Dossier → Identités : enquête quotidienne sur les neuf donneurs, ordre déterministe par graine, coûts et durée réels ;
- neuf fragments de vie et souvenirs résiduels, stress croissant à chaque souvenir contradictoire ;
- décision irréversible sur la propriété de l’identité (mosaïque, nom rendu, effacement) après quatre donneurs ;
- variantes Mode Explicite pour chaque fragment et orientation ;
- sauvegarde, migration des anciennes sauvegardes et nettoyage des imports ; cache hors ligne 1.7.0 ;
- 6 nouveaux tests (45 au total) et parcours Chrome desktop/mobile sans erreur ni débordement ;
- pré-analyse de classification d’âge (AGE_RATING.md).

## 1.6.0 — Mode Explicite optionnel (18+)

- nouveau réglage « Mode Explicite (18+) », désactivé par défaut, avec confirmation d’âge à l’activation et persistance dans les paramètres et sauvegardes ;
- variantes crues pour les 12 événements et 36 choix, les 12 missions, les 8 conclusions, les 5 étapes de réanimation et les 5 niveaux de lecture tissulaire ;
- règles, coûts et équilibrage strictement inchangés ; filtre colorimétrique sur les illustrations existantes, sans nouvel asset ni dégradé CSS ;
- module src/explicit.js ajouté au cache hors ligne 1.6.0 et au serveur local ;
- 4 nouveaux tests (39 au total) : valeur par défaut, couverture complète, invariance des règles, publication ;
- bible mise à jour (section 14) et suivi PROGRESS.xlsx ajouté.

## 1.5.0 — Surfaces OpenAI et zéro décor CSS procédural

- ajout de neuf bitmaps OpenAI modulaires sous `assets/art/v4` : atmosphère d’écran, panneau neutre, panneau actif, vignette, cache latéral, cache inférieur, impulsion d’éveil, calibration et biosignal ;
- remplacement des 22 fonctions de dégradé restantes par ces surfaces versionnées, avec replis solides dédiés au contraste renforcé ;
- retrait du faux biosignal SVG et réemploi des illustrations canoniques de mission, événement et conclusion dans leurs cartes et modales ;
- correction du portrait du rail d’état et du mode de fusion du titre découverts pendant l’inspection visuelle ;
- registre porté à 73 ressources, cache hors ligne `1.5.0`, en-têtes immuables v4 et test empêchant tout retour de dégradé procédural ;
- parcours Chrome vérifié sur 22 états desktop/mobile, y compris assemblage, chirurgie, campagne, événement et conclusion.

## 1.4.0 — Passe de fidélité OpenAI v3

- régénération et inspection de 20 assets modulaires : assemblage, chirurgie, deux états d’habitat, portrait, marque NEX, quatre tutoriels, texture, six onglets et trois difficultés ;
- cadrages renforcés pour les vraies zones interactives, le viewport compact et les panneaux d’aide ;
- maintien des chemins v2 pour compatibilité, nouveaux chemins immuables assets/art/v3 et cache hors-ligne 1.4.0 pour garantir la mise à jour chez tous les joueurs ;
- réexécution de la barrière commerciale 1.3 : solvabilité déterministe, confirmations irréversibles, historique, sauvegarde de secours, accessibilité, CI et documentation.

## 1.3.0 — Interface OpenAI modulaire et barrière commerciale

### Direction artistique

- remplacement des silhouettes d’assemblage, de chirurgie et d’habitat dessinées en code par quatre scènes OpenAI bitmap dédiées ;
- ajout d’un portrait sujet, d’une marque NEX, de quatre tutoriels illustrés, de six icônes d’onglets, de trois cartes de difficulté et d’une texture de grain originale ;
- retrait des capsules, grilles, câbles, anneaux et autres ornements CSS/SVG utilisés comme faux assets ;
- zones corporelles interactives superposées à l’image d’assemblage, utilisables à la souris, au clavier et au tactile ;
- scènes de laboratoire adaptées à l’état debout, au repos et aux alertes critiques, avec viewport compact hors habitat.

### Jeu et expérience

- garantie mathématique que les neuf modules les moins chers restent achetables au lancement et après chaque renouvellement ;
- génération de marché reproductible par graine et compteur persistant, sans dépendance à l’horloge système ;
- sauvegarde locale doublée d’une copie précédente récupérable après corruption du dossier principal ;
- confirmations explicites avant l’assemblage et le choix final ;
- journal enrichi par les bilans, sorties, décisions et jalons ;
- aide accessible pendant la campagne, sauvegarde-retour au titre et meilleure lisibilité des petits textes et cibles tactiles.

### Publication

- passage à 64 ressources visuelles sous un plafond vérifié de 8 Mio et nouveau cache hors-ligne `1.3.0` ;
- politique de confidentialité, assistance, crédits, checklist commerciale, healthcheck, robots, sitemap et contact sécurité ;
- workflow GitHub Actions Node 20, verrouillage Node 20–24/npm 11.12.1 et cache immuable séparé pour `assets/art/v2`.

## 1.2.0 — Édition visuelle OpenAI

### Direction artistique

- cinq décors de phase originaux pour le titre, l’initialisation, l’assemblage, la réanimation et l’habitat ;
- douze lieux de mission, douze événements narratifs et huit conclusions avec une illustration distincte ;
- icône d’application originale, variantes PWA 192/512/maskable, icône Apple et couverture Open Graph ;
- bible visuelle biopunk clinique cohérente, non gore, sans texte intégré ni asset tiers protégé ;
- silhouettes anatomiques, créature, radars et signaux conservés en SVG dynamique au-dessus des décors.

### Intégration et performance

- registre statique fermé reliant chaque ID canonique à son illustration ;
- JPEG optimisés et PNG d’icônes pour un budget total inférieur à 6 Mio ;
- chargement différé des scènes narratives, préchargement du titre et fallback CSS en cas d’échec ;
- contraste élevé renforcé, images décoratives ignorées par les technologies d’assistance et responsive mobile ;
- serveur local et service worker étendus aux assets versionnés avec cache hors ligne à la demande ;
- cache navigateur immuable d’un an pour le répertoire visuel versionné sur Vercel.

### Qualité

- tests dédiés à la couverture des 37 scènes, aux 44 fichiers publiés, aux dimensions, au budget et aux métadonnées PWA/sociales ;
- contrôle serveur du type MIME et du cache immuable des images versionnées.

## 1.1.0 — Édition publiable

### Jeu

- trois intensités de campagne avec économie, dégradation, risque et suspicion réellement différenciés ;
- douze familles de missions, rotation sans répétition d’un jour à l’autre et prévision lisible des chances de réussite ;
- crise narrative garantie au jour 13 et orientation finale de secours au jour 14 pour supprimer tout blocage ;
- rendements décroissants sur les actions répétées dans une même journée ;
- coûts narratifs payants effectivement vérifiés et prélevés ;
- porte renforcée reliée au risque de fuite et améliorations appliquées seulement aux effets qu’elles décrivent ;
- simulation temporelle intégrée par sous-pas fixes.

### Expérience et accessibilité

- objectif quotidien contextuel et ressources essentielles visibles sur mobile ;
- écran titre et parcours de configuration corrigés pour les petits écrans et les zones sûres ;
- navigation d’onglets au clavier, raccourcis de réanimation, raisons de blocage accessibles et indicateurs de progression ;
- annonces ciblées, conservation du focus et modales avec focus initial, piège de focus et restauration ;
- réglage du volume, préférence système de réduction des mouvements et contraste du texte secondaire renforcé ;
- remplacement de partie existante confirmé avant écrasement et import transactionnel avec retour arrière.

### Fiabilité et publication

- sauvegardes importées reconstruites depuis les définitions canoniques et historiques bornés ;
- erreurs ou quotas de stockage local rendus non bloquants ;
- serveur de développement limité à la boucle locale et à une liste de fichiers publics ;
- service worker limité à l’origine, stratégie réseau/cache résiliente et nettoyage de cache ciblé ;
- en-têtes CSP, anti-framing et isolation d’origine sur Vercel ;
- barrière de publication `npm run qa` et 25 tests moteur/plateforme.

## 1.0.0 — Première version complète

### Jeu

- campagne jouable sur quatorze jours ;
- assemblage de neuf modules avec budget et compatibilité ;
- réanimation en douze calibrations ;
- simulation continue des besoins ;
- aptitudes, personnalité et profils comportementaux ;
- actions d’habitat, clinique et éducation ;
- missions extérieures et quatre approches ;
- événements narratifs conditionnels ;
- améliorations du laboratoire ;
- jalons de progression ;
- huit conclusions.

### Interface

- direction artistique industrielle responsive ;
- illustrations anatomiques et laboratoire en SVG ;
- tableau de bord complet ;
- journal, dossier anatomique et écran de conclusion ;
- modales sécurisées sans fermeture accidentelle par propagation ;
- options d’accessibilité ;
- commandes clavier 1 à 6.

### Technique

- JavaScript natif en modules ES ;
- Web Audio procédural ;
- sauvegarde locale avec import/export JSON ;
- manifest et service worker ;
- build statique sans dépendance ;
- huit tests automatisés ;
- configuration Vercel.

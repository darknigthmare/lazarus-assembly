# LAZARUS // ASSEMBLY — Résumé complet du jeu (v1.19.0)

Ce document décrit ce que fait le jeu aujourd’hui, pour repérer ce qui manque. Il distingue ce qui est jouable de ce qui reste à faire.

## 1. Le concept en une phrase
Jeu narratif de simulation pour navigateur (PC, mobile, hors ligne), adulte et réaliste. Vous assemblez un revenant à partir de neuf morts, vous le réveillez, puis vous l’élevez en cachette. Chaque choix façonne son corps, son esprit et ce qu’il pense de vous.

## 2. Boucle de jeu d’une partie (un acte = 14 jours)
1. **Assemblage** : 9 emplacements du corps, 43 modules (prix, qualité, intégrité, fraîcheur, profil NEX, symétrie) et une compatibilité calculée.
2. **Réanimation** : mini-jeu de 12 verrouillages en 5 étapes, avec assistance optionnelle plafonnée.
3. **Élevage** : temps continu, 6 besoins (nutrition, hydratation, intégrité, complications, stress, fatigue), 6 aptitudes, 5 traits de personnalité et 9 profils comportementaux.
4. **Actions** : 19 actions de soin, de relation, d’éducation ou de contrôle, avec des rendements décroissants si on les répète.
5. **Extérieur** : 12 missions, 4 approches, une prévision de réussite et une jauge de suspicion.
6. **Atelier** : 10 améliorations, dont 2 coercitives (cage, collier GPS).
7. **Événements** : 45 événements conditionnels à choix (12 communs, et des événements propres à chaque acte).
8. **Fin** : au jour 14, les fins disponibles dépendent de l’état réel du sujet et de vos méthodes.

## 3. Couches narratives
- **Introduction** au premier lancement, et cinématiques d’ouverture d’acte, d’éveil, de dernière nuit et d’épilogue (une par fin).
- **Conversations** avec le sujet : 10 sujets, 3 stades d’expression (gestes, fragments, parole).
- **Visites de personnages** : 13 scènes avec 10 personnages (Mme Ferrand, Vasquez, Dr Sorel, Commandant Gendre, Lazarus, Élise, Jean Delorme, Ilse Halden, Victor Anselme, Sœur Agathe), chacun avec une jauge de relation.
- **Barks** : phrases d’ambiance selon l’état du sujet.
- **Identités résiduelles** : enquête sur les 9 donneurs, puis choix sur la propriété de l’identité.
- **Journal** chronologique, dossier anatomique, historique.

## 4. Campagne « Les Cinq Corps »
| Partie | Lieu | Mécanique propre | Fins |
|---|---|---|---|
| Prologue « La Main » | Sous-sol 17 | 3 nuits de choix et un héritage de départ | 3 héritages |
| Acte I « Lazarus » | Sous-sol 17 | Boucle de base, missions en ville | 8 |
| Acte II « Les Jumeaux » | Sous-sol 17 | 2 sujets, imitation, jalousie, lien et rivalité | 6 |
| Acte III « La Morgue » | CHU Saint-Aubert | Plan de nuit, rondes horaires, déguisements, alerte | 6 |
| Acte IV « La Ferme » | Ferme Delorme | Sources autour de la ferme, hiver et bois, meurtre possible | 6 |
| Acte V « Le Caisson » | Laboratoire LAZARE | Factions, bandes de 1996, Nuit du Caisson | 7 fins de campagne |
| Générations | Le labo, après | Bac à sable sans fin (voir §5) | 2 fins + raid ou effondrement |

Chaque fin est consignée et influence les actes suivants (retour de Lazarus, revenants libres, transfert d’Ilse, total des meurtres).

## 5. Mode Générations (bac à sable)
- Débloqué après une fin de campagne, sans limite de jours.
- **Saisons** de 28 jours, avec 3 objectifs tirés parmi 8 et leurs récompenses. Les événements se renouvellent et la suspicion baisse un peu à chaque fin de saison.
- **Communauté** de 2 à 6 sujets. On change de sujet actif ; les besoins de tous évoluent en parallèle.
- **Rôles** : soigneur, éclaireur, gardien, enseignant.
- **Culture du laboratoire** : les enseignants et les événements font progresser des bonus d’aptitude transmis à chaque nouveau sujet.
- **12 salles** : dortoir, bloc, serre, citerne, infirmerie, salle de classe, salle de musique, bibliothèque, stase, radio, atelier de prothèses, sortie dérobée.
- **Vieillissement** dès 60 jours (perte d’intégrité maximale) ; les prothèses de l’atelier en rendent une partie.
- **Ossuaire** des morts ; 8 événements de saison (enterrement, culture, fugue, l’aîné, vieillesse, journaliste, fête, demande de mourir).
- Fins : « La lignée » (on clôt soi-même) ou « La sortie dérobée » (raid évité).

## 6. Modes et options
- 3 difficultés : Récit, Protocole, Survie.
- **Mode Explicite 18+** (désactivé par défaut, confirmation d’âge) : variante crue de chaque texte narratif ; filtre rouge sur les illustrations.
- **Langues** : français et anglais intégral (contenu, interface, journal, plus de 2 150 chaînes).
- **Accessibilité** : clavier, manette, tactile, texte agrandi, contraste renforcé, réduction des mouvements, cinématiques passables. Aucune violation WCAG A ou AA mesurée.
- PWA hors ligne, sauvegarde automatique avec copie de secours, import et export, plein écran.

## 7. Technique et qualité
- Le jeu utilise JavaScript natif. Les illustrations de campagne sont réparties en packs chargés à la demande.
- La commande `npm run qa` vérifie le code, les règles du jeu, les fichiers visuels et la construction de la version Web. Les simulations d’équilibrage se lancent avec `npm run sim` pour les actes I à V et `node tools/simulate-generations.mjs` pour Générations.

## 8. Ce qui manque ou reste fragile

**Contenu et art**

- Les 45 événements et les 35 fins disponibles ont chacun leur illustration. Les actes II à V ont leurs propres ouvertures. Le plan hospitalier affiche les neuf pièces, les rondes et les tenues du sujet.
- L’arbre de savoir, les succès, les archives et les modules anatomiques couvrent une partie du volume prévu pour l’édition complète. Le décompte par catégorie est détaillé dans le [suivi de couverture](art/couverture.md).
- L’audio repose sur la synthèse Web Audio. La musique enregistrée reste une décision de production du chapitre 07_AUDIO.

**Systèmes**
- Faits en 1.17.0 : toucher, crises, greffe secondaire, donneurs procéduraux, arbre de savoir, archives, succès, codex, difficulté Autopsie et 6 sorties hors du labo. Le contenu reste partiel : 30 succès sur les 60 prévus, 20 archives sur 40.
- Sorties hors du labo : jouables en infiltration au tour par tour depuis 1.18.0. Depuis la version 1.19.0, les six plans utilisent des tuiles, des pions et des cônes de vision illustrés (chapitre 10, §7).
- Générations : l’équilibrage à long terme est fragile. En simulation, la suspicion fait souvent échouer avant la saison 3 en Protocole.

**Équilibrage et validation**
- Toutes les difficultés ont été réglées avec un joueur automatique. Aucune session humaine complète du prologue à l’acte V n’a encore été jouée.
- L’acte V est trop facile pour un joueur soigneux. L’acte IV est sensible au moindre réglage de la suspicion.

**Publication**
- Aucune build bureau (Tauri ou Electron), aucune intégration Steam ou Steam Deck, aucune sauvegarde cloud.
- Classification d’âge officielle (IARC, PEGI) à faire ; anglais à faire relire par un locuteur natif.
- Dépôt GitHub : la branche n’est pas poussée, faute d’accès en écriture.

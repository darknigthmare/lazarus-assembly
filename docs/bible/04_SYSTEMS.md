# 04 — Systèmes d'extension

Toutes les valeurs ci-dessous sont des **cibles de conception**. Elles devront être équilibrées avec logic.js comme référence (GAME_DESIGN.md §16, « Version moteur »).

## 1. Méta-progression de campagne

L'état persistant entre les actes est stocké dans **campaign** (nouvelle clé de sauvegarde, versionnée) :

| Clé | Plage | Effet |
|---|---|---|
| reputation.underworld | 0–100 | Prix et qualité du marché, accès aux donneurs « frais » |
| pressure.hermes | 0–100 | Suspicion de départ de chaque acte : +pression/4 |
| ethicsLegacy | -100–100 | Moyenne pondérée des indices éthiques ; conditionne les fins |
| archives | liste | Fragments LAZARE trouvés (40 au total), qui débloquent recettes, améliorations et lore |
| survivors | liste | Sujets vivants (compagnons, évadés), réutilisés dans les actes suivants |
| relations | objet | Jauges PNJ (03_CHARACTERS.md) |
| donorsNamed | entier | Nombre de donneurs identifiés, sur toute la campagne |

**Points de recherche persistants (PRP)** : 10 % de la recherche finale de chaque acte, à dépenser dans un **arbre de savoir** de 30 nœuds répartis en 3 branches :
- **Chirurgie** : assistance de calibration plus haute, symétrie tolérée, greffes partielles (remplacer un module en cours de partie) ;
- **Soin** : dégradation réduite, nouveaux soins, lecture des émotions ;
- **Clandestinité** : suspicion réduite, déguisements, réseau d'informateurs.

## 2. Remplacement de module (greffe secondaire)

Dès l'acte II, il devient possible de **remplacer un module** en cours de campagne.
- Coût : module acheté au marché, plus 6 h, plus un mini-jeu de calibration réduit (3 verrouillages).
- Risques : rejet (complications +20), perte des souvenirs liés au module retiré, traumatisme (confiance -10).
- Conséquence narrative : le fragment d'identité du donneur retiré disparaît et le sujet en porte le deuil.

## 3. Deuxième sujet (acte II, puis Générations)

- Deux créatures se partagent l'habitat, les ressources et le temps de l'opérateur.
- Nouvelles jauges croisées : **lien**, **rivalité** et **imitation** (0–100).
- **Imitation** : 30 % des gains d'aptitude d'une action se transmettent à l'autre sujet s'il observe la scène.
- **Jalousie** : si l'écart d'attention sur 24 h dépasse 40 %, le stress et l'agressivité du sujet délaissé augmentent.
- Événements dédiés : 10 (voir 05_CONTENT_CATALOG.md §3).
- Actions en duo : enseignement mutuel, soin mutuel, chant à deux.

## 4. Surface (acte III)

Une vue 2.5D du quartier ou de l'hôpital autour du laboratoire, en remplacement de l'écran de missions :
- carte de 6 à 10 lieux reliés ; chaque déplacement coûte du temps ;
- PNJ de passage avec une routine horaire (rondes, gardes de nuit, familles) ;
- **déguisements** pour le sujet : col roulé, gants, maquillage, uniforme. Chacun réduit l'exposition et se dégrade ;
- **détection** : cône de vision simple et jauge d'alerte locale. Aucun combat : être repéré produit de la suspicion, un événement ou une fuite.
- Respect de la bible : la Surface reste un espace d'infiltration sociale, pas d'action.

## 5. Générations (acte V, puis bac à sable)

- Campagne sans limite de jours ; chaque saison dure 28 jours.
- **Vieillissement NEX** : après 60 jours, les modules perdent 1 point d'intégrité maximale par semaine. Le remplacement devient indispensable.
- **Laboratoire extensible** : 12 salles constructibles (chambre froide, bloc, salle de classe, atelier de prothèses, serre, infirmerie, dortoir, salle de musique, bibliothèque, caisson de stase, poste radio, sortie dérobée).
- **Communauté** : jusqu'à 6 sujets ; rôles attribuables (soigneur, éclaireur, gardien, enseignant).
- **Transmission** : un sujet âgé peut enseigner aux plus jeunes ; ses traits deviennent une « culture » du laboratoire.
- **Objectifs de saison** : contrats de factions, crises, recherches longues.

## 6. Donneurs procéduraux

Chaque module du marché reçoit un **donneur généré** à partir de tables (05_CONTENT_CATALOG.md §6) : prénom et âge, métier, cause de décès, provenance (légale, grise ou criminelle), trait résiduel, souvenir-clé.
La **provenance** modifie le prix, la suspicion et l'éthique : un module légal est cher et propre, un module issu d'un meurtre est bon marché, frais et catastrophique pour l'éthique.

## 7. Identités résiduelles avancées (après la version 1.7.0)

- **Souvenirs contradictoires** : deux donneurs aux souvenirs incompatibles déclenchent un dialogue intérieur, avec le choix du souvenir à garder.
- **Retrouvailles** : rendre visite à la famille d'un donneur (mission spéciale) ; un fort risque, une forte récompense.
- **Nom choisi** : le sujet peut finir par refuser le nom que vous lui avez donné.

## 8. Difficultés étendues

| Mode | Changements |
|---|---|
| Récit, Protocole, Survie | Modes existants |
| **Autopsie** (nouvelle partie+) | Mort permanente du sujet, réanimation sans assistance, dégradation multipliée par 1,3, sauvegarde unique |
| **Archiviste** | Aucune pression de temps ; destiné à la lecture et au lore |

## 9. Succès et collection

- 60 succès (05_CONTENT_CATALOG.md §8).
- **Ossuaire** : galerie de tous les sujets créés, avec leur dossier, leur fin et leurs donneurs.
- **Archives LAZARE** : 40 documents à collectionner (rapports, vidéos, lettres).
- **Codex** : les 120 donneurs générés au fil des parties, avec leur histoire.

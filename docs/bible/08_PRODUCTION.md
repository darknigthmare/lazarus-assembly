# 08 — Production et durée de jeu

## Durée de jeu cible

| Contenu | Première partie | Pour en faire le tour |
|---|---|---|
| Prologue | 0 h 45 | 1 h |
| Actes I à V (3 à 5 h chacun) | 20 h | 60 h (3 sujets et 8 fins par acte) |
| Générations | illimité | 20 h et plus (communauté de 6 sujets, 10 saisons) |
| Nouvelle partie+ Autopsie | 15 h | |
| **Total** | **environ 25 h** | **80 à 100 h** |

Garde-fou anti-remplissage : chaque heure ajoutée doit apporter au moins un **choix nouveau** (sujet, donneur, faction, fin). Aucun grind de ressources n'est exigé pour progresser dans l'histoire.

## Jalons de production

| Jalon | Contenu | Dépendances |
|---|---|---|
| M1 | Squelette de campagne : clé de sauvegarde campaign, sélection d'acte, transition entre actes, prologue | Logique et tests |
| M2 | Acte II et système Deuxième sujet | M1 |
| M3 | Donneurs procéduraux et provenances | M1 |
| M4 | Acte III, Surface 2.5D et sprites | M1, pipeline SpriteCast |
| M5 | Acte IV : ferme, sourcing autonome, transfert | M3 |
| M6 | Acte V, Caisson, fins de campagne | M2 à M5 |
| M7 | Générations (bac à sable) | M2, M6 |
| M8 | Méta : arbre de savoir, archives, succès, Ossuaire, codex | M1 |
| M9 | Packs d'art par acte et variantes explicites | Tous |
| M10 | Équilibrage, QA longue durée, localisation EN | Tous |

## Critères de finition (par jalon)
- npm run qa au vert, avec des tests de couverture qui garantissent que tout le contenu a son texte, sa variante explicite et son illustration ;
- parcours Chrome sur ordinateur et mobile sans erreur ;
- simulation de 240 graines par acte : aucun blocage, chaque fin atteignable ;
- mise à jour de CHANGELOG.md, de PROGRESS.xlsx et de cette bible.

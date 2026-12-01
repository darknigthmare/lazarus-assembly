# Audit qualité — LAZARUS // ASSEMBLY 1.9.0

Date : 30 novembre 2026. Objectif : situer le jeu par rapport aux standards d'un jeu indépendant « AA » et corriger ce qui peut l'être sans nouvel asset.

## Méthode
- **Simulation d'équilibrage** : npm run sim (tools/simulate.mjs). 3 stratégies de joueur-robot (soin, contrôle, négligence) × 3 difficultés × 60 graines, soit 540 campagnes complètes.
- **Accessibilité** : axe-core 4.11, règles WCAG 2.0 A/AA, sur 10 écrans (titre, cinématique, configuration, 6 onglets, dialogue).
- **Navigateur** : Chrome 1440×900 et 390×844, parcours introduction, conversation, Identités, Mode Explicite.
- **Performance** : poids transféré mesuré au premier chargement.
- **Revue** : contenu, rejouabilité, finition, plateformes.

## Résultats

### 1. Équilibrage : défaut majeur trouvé et corrigé
En Protocole (difficulté de référence), un joueur attentif était **arrêté par un raid dans 80 % des parties**. La suspicion venue des sorties (+5,6 en moyenne, environ 1,6 sortie par jour nécessaire pour les vivres) dépassait de loin la décroissance quotidienne (-1,5).

| Protocole, stratégie « soin » | Avant | Après (décroissance -3 par jour) |
|---|---|---|
| Atteint le jour 14 | 20 % (12/60), mesure sans améliorations | **90 %** (54/60), améliorations comprises |
| Raid | 80 % | 10 % |
| Fins | compagnon ou personne | compagnon 78 %, personne 8 % |

Après la correction :
- **Récit** : 100 % de succès en soin.
- **Survie** : 47 % de succès en soin. La difficulté est exigeante, comme prévu.
- **Négligence** : 100 % d'effondrement, ce qui est correct.

Remarque : les chiffres « avant » viennent d'un robot qui n'achetait pas d'améliorations. Ceux d'« après » viennent d'une version améliorée du robot, qui en achète. Une partie de l'écart vient donc du robot et pas seulement de la correction.

**Corrigé en 1.11.0 (option C)** : le conditionnement soutient désormais les sorties, et la cage de contention et le collier GPS ont été ajoutés. Fins « Conditionné » en stratégie contrôle : Récit 93 %, Protocole 22 % (8 % avant), Survie 8 % (0 % avant). Elle reste la voie la plus exigeante.

~~Défaut restant (design)~~ : la voie coercitive (fin « Conditionné ») reste presque inaccessible en Protocole : 47 raids sur 60 parties. La faible confiance fait échouer les sorties, et un échec multiplie la suspicion par 1,55. Pistes à valider par le designer :
1. faire dépendre la réussite des sorties de l'obéissance plutôt que de la confiance pour un sujet conditionné ;
2. ajouter des améliorations coercitives (cage, collier GPS) qui réduisent le risque de fuite ;
3. ajouter un conseil contextuel (« Sortie sans le sujet » quand la confiance est faible).

### 2. Accessibilité : conforme
0 violation WCAG A/AA sur les 10 écrans testés. On y trouve déjà le mouvement réduit, le texte agrandi, le contraste renforcé, le piège à focus des modales et les raccourcis.

### 3. Performance : bon
- 34 requêtes et 1,6 Mo transférés au premier chargement ; 8,5 Mo d'images au total, chargées à la demande.
- 279 Ko de JavaScript non minifié, sans aucune dépendance.

### 4. Plateformes et commandes : corrigé partiellement
- **Ajouté** : prise en charge manette (croix ou stick pour le focus, A pour valider, B pour retour, LB/RB pour les onglets, Start pour les paramètres, Select pour le plein écran) et plein écran (touche F ou bouton dans les Paramètres).
- La manette n'a **pas été testée sur un matériel réel** : à vérifier avec une manette Xbox et une manette PlayStation.

### 5. Comparaison avec les standards AA

| Critère | État | Écart |
|---|---|---|
| Boucle de jeu complète et équilibrée | ✅ après correction | voie coercitive à revoir |
| Narration (cinématiques, dialogues, fins) | ✅ 5 séquences, 10 conversations, 8 fins | doubler les conversations, dialogues des PNJ (T29) |
| Durée de vie | ⚠️ 3 à 5 h par partie, environ 15 h pour tout voir | campagne en 5 actes (M1 à M7) |
| Direction artistique | ✅ cohérente, 73 images | pas d'animation de personnage, pas de variantes explicites illustrées |
| Audio | ⚠️ synthèse procédurale minimale | thèmes par acte (07_AUDIO.md), voix absentes |
| Localisation | ❌ français uniquement | anglais indispensable pour Steam (M10) |
| Plateformes | ⚠️ navigateur, PWA hors ligne, manette | build bureau (Electron/Tauri), Steam Deck, succès Steam |
| Sauvegarde | ✅ automatique, secours, import/export | sauvegarde cloud |
| QA | ✅ 52 tests, simulation, axe, Chrome | session humaine longue, Firefox et Safari |

**Verdict** : le jeu a la finition d'un **indé AA sur la portée d'une partie** (systèmes, accessibilité, robustesse). Il n'a pas encore le **volume** d'un AA : durée, audio, localisation et build bureau. Le jalon le plus rentable est M1 (campagne multi-actes), suivi de la localisation anglaise.

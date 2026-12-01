# LAZARUS // ASSEMBLY

**LAZARUS // ASSEMBLY** est un jeu narratif de simulation, jouable directement dans un navigateur, où l’on assemble un revenant à partir de neuf modules biologiques fictifs avant de l’accompagner pendant quatorze jours.

Le projet ne se limite pas à un écran de démonstration : il comprend une campagne complète, une économie, un mini-jeu de réanimation, des besoins continus, une personnalité émergente, des missions, des événements, des améliorations, des sauvegardes et plusieurs conclusions.

La version 1.5.0 remplace les derniers décors procéduraux CSS et le faux biosignal SVG par neuf surfaces, caches et effets bitmap OpenAI modulaires. Le CSS conserve la mise en page, les états, le responsive et l’accessibilité ; seuls les graphiques représentant de vraies données calculées demeurent dynamiques.

> Un **Mode Explicite (18+)** facultatif, désactivé par défaut, propose des descriptions gore sans modifier les règles (voir GAME_DESIGN.md §14).

> Toute la science NEX du jeu est volontairement abstraite, impossible et fictive. Le jeu ne fournit aucune procédure médicale réelle.

## Boucle de jeu

1. **Sourcing** — choisir un encéphale, un bloc cranio-facial, un tronc, un cœur, des poumons, deux bras et deux jambes.
2. **Assemblage** — équilibrer prix, qualité, intégrité, fraîcheur, profils NEX et symétrie.
3. **Réanimation** — réussir douze calibrations réparties sur cinq étapes.
4. **Élevage** — nourrir, hydrater, soigner, parler, éduquer ou conditionner le sujet.
5. **Survie clandestine** — récupérer des ressources en ville sans faire monter la suspicion à 100 %.
6. **Conclusion** — au jour 14, choisir parmi les fins réellement rendues possibles par l’état du sujet et les méthodes de l’opérateur.

## Systèmes inclus

- 9 emplacements corporels et 43 profils de modules ;
- compatibilité calculée selon la qualité, l’intégrité, la fraîcheur, la cohérence des profils et la symétrie ;
- mini-jeu de calibration avec assistance optionnelle plafonnée ;
- 6 besoins continus : nutrition, hydratation, intégrité, complications, stress et fatigue ;
- 6 aptitudes et 5 dimensions de personnalité ;
- profils comportementaux émergents ;
- 19 actions de soin, relation, repos, diagnostic et apprentissage ;
- 12 types de missions avec rotation quotidienne, prévision de réussite et 4 approches tactiques ;
- 12 événements narratifs conditionnels et 36 choix, dont une crise finale au jour 13 ;
- 3 intensités de campagne : Récit, Protocole et Survie ;
- catalogues initiaux et renouvelés toujours solvables, déterministes et compatibles avec les anciennes sauvegardes ;
- rendements décroissants quotidiens pour empêcher le répétitif de court-circuiter la progression ;
- 8 améliorations de laboratoire, sur plusieurs niveaux ;
- jalons comportementaux et progression de recherche ;
- 3 fins d’échec et 5 conclusions de campagne ;
- sauvegarde automatique locale avec copie précédente de secours, export et import JSON ;
- application installable et cache hors ligne ;
- effets sonores et ambiance entièrement procéduraux ;
- 73 ressources visuelles versionnées : scènes, missions, événements, fins, portraits, tutoriels, textures, surfaces, effets et icônes modulaires ;
- chargement différé, cache hors ligne et repli sûr si une image ne peut pas être décodée ;
- interface responsive pour ordinateur, tablette et téléphone ;
- options de texte agrandi, contraste renforcé et réduction des mouvements.

## Lancer le jeu

Prérequis : **Node.js 20 à 24**.

```bash
npm run dev
```

Puis ouvrir l’adresse affichée par le serveur, par défaut :

```text
http://localhost:4173
```

Le projet n’emploie aucune bibliothèque externe côté client.

## Vérifier et construire

```bash
npm run check
npm test
npm run build
npm run qa
```

- `npm run check` vérifie la syntaxe des modules JavaScript.
- `npm test` exécute la suite de tests avec le moteur natif de Node.js.
- `npm run build` produit le site statique dans `dist/`.
- `npm run qa` enchaîne les trois contrôles et constitue la barrière de publication Vercel.

## Commandes

- **Souris ou tactile** pour toutes les interactions.
- **1 à 6**, puis **flèches**, **Début** et **Fin** dans le laboratoire pour changer d’onglet.
- **Échap** pour fermer les fenêtres non urgentes.
- **Espace** ou **A** durant la réanimation pour verrouiller le marqueur lorsqu’il traverse la zone stable.

## Déploiement sur Vercel

Le dépôt contient déjà `vercel.json`.

1. importer le dépôt dans Vercel ;
2. conserver `npm run qa` comme commande de construction ;
3. conserver `dist` comme dossier de sortie ;
4. déployer.

Le jeu est également compatible avec tout hébergement de fichiers statiques servant `dist/` à la racine du domaine.

## Arborescence

```text
lazarus-assembly/
├── assets/
│   ├── art/v1/         # 44 images web optimisées et versionnées
│   ├── art/v2/         # vague OpenAI 1.3 conservée pour compatibilité
│   ├── art/v3/         # 20 images OpenAI modulaires actives de la version 1.4
│   ├── art/v4/         # 9 surfaces, caches, effets et signaux OpenAI actifs en 1.5
│   └── icon.svg
├── src/
│   ├── app.js          # interface, navigation et événements
│   ├── art.js          # registre fermé des illustrations
│   ├── audio.js        # synthèse Web Audio
│   ├── data.js         # contenu et équilibrage
│   ├── logic.js        # moteur de simulation
│   ├── styles.css      # direction artistique responsive
│   └── visuals.js      # zones interactives et graphiques de données calculées
├── tests/
│   ├── art.test.mjs
│   ├── logic.test.mjs
│   └── platform.test.mjs
├── tools/
│   ├── build.mjs
│   ├── check.mjs
│   └── dev-server.mjs
├── GAME_DESIGN.md
├── ART_PROVENANCE.md
├── COMMERCIAL_RELEASE.md
├── CREDITS.md
├── PRIVACY.md
├── SUPPORT.md
├── CHANGELOG.md
├── manifest.webmanifest
├── service-worker.js
└── vercel.json
```

## Sauvegardes

La sauvegarde principale est écrite dans `localStorage` et chaque nouvel enregistrement conserve la copie précédente. Si le dossier principal est illisible, le jeu tente automatiquement cette sauvegarde de secours. L’onglet **Dossier → Sauvegardes** permet :

- de sauvegarder immédiatement ;
- d’exporter le dossier en JSON ;
- d’importer un dossier précédemment exporté ;
- d’effacer la sauvegarde locale.

## Tests automatisés

La suite actuelle couvre notamment :

- la génération des choix pour les neuf modules ;
- la sélection automatique sous contrainte budgétaire ;
- la création d’un sujet avec des valeurs bornées ;
- les coûts et l’écoulement du temps ;
- les raisons de blocage d’une action ;
- les rendements décroissants et les coûts des événements ;
- la résolution des missions ;
- la difficulté, la rotation et la prévision des missions ;
- la crise narrative du jour 13 et la garantie d’une fin au jour 14 ;
- la stabilité de la simulation quel que soit le pas temporel ;
- l’aller-retour d’une sauvegarde JSON et la récupération depuis une copie locale saine ;
- le filtrage des imports malformés et les erreurs de stockage ;
- le serveur local, le cache hors-ligne et leurs frontières de sécurité ;
- la couverture, les dimensions, le budget et la publication des 73 ressources visuelles ;
- l’interdiction automatisée des dégradés CSS procéduraux dans la direction artistique ;
- la solvabilité déterministe de 240 graines sur les trois difficultés et cinq renouvellements.

## Licence

Code distribué sous licence MIT. Le nom, l’univers et la direction artistique originale du projet peuvent être adaptés avant une publication commerciale.

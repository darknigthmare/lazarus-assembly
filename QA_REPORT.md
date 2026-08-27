# Rapport de validation — LAZARUS // ASSEMBLY 1.2.0

Date de validation locale : **27 août 2026**

## Résultat général

La version 1.2.0 est une édition visuelle complète de la campagne. Elle ajoute **37 illustrations narratives originales générées avec OpenAI ImageGen** — 5 scènes principales, 12 missions, 12 événements et 8 conclusions — ainsi qu’une icône d’application originale et ses dérivés PWA, Open Graph et Apple.

Les silhouettes SVG procédurales restent au premier plan pendant l’assemblage et la chirurgie : les nouvelles images enrichissent la mise en scène sans masquer les informations jouables.

## Barrière de publication

Commande canonique :

```bash
npm run qa
```

Résultat du 27 août 2026 :

- syntaxe valide sur **12 fichiers JavaScript** ;
- **31 tests réussis sur 31** ;
- build statique recréé dans `dist/` ;
- **44 ressources visuelles** présentes, uniques et aux dimensions attendues ;
- budget visuel total inférieur à **6 Mio**.

Audit des dépendances :

```bash
npm audit --omit=dev
```

Résultat : **0 vulnérabilité**.

## Couverture automatisée

La suite vérifie notamment :

1. correspondance exacte entre les registres de missions, événements et conclusions et leurs illustrations ;
2. existence, unicité, dimensions et budget des 44 fichiers publiés ;
3. métadonnées Open Graph, icônes, capture large et capture mobile du manifeste PWA ;
4. marché des neuf modules, assemblage, chirurgie, actions et rendements décroissants ;
5. coûts narratifs, missions, trois difficultés, crise finale et huit conclusions ;
6. sérialisation, migration, stockage dégradé et reconstruction canonique des imports ;
7. liste blanche du serveur local, types MIME et cache immuable des images versionnées ;
8. cache hors-ligne, repli de navigation et nettoyage ciblé du service worker.

## Contrôles navigateur local et production

Un parcours automatisé avec Chrome a été exécuté sur le serveur local puis rejoué sur [https://lazarus-assembly.vercel.app](https://lazarus-assembly.vercel.app) :

- **ordinateur 1280 × 720** : titre, configuration, assemblage, chirurgie, éveil, habitat et ville ;
- **mobile 390 × 844** : titre et configuration ;
- toutes les images attendues ont été chargées ;
- aucune image cassée, requête échouée ou erreur d’exécution ;
- aucun débordement horizontal ;
- phase active et marqueur de version `1.2.0` conformes.

Le contrôle visuel a aussi permis de limiter les notifications répétées d’assistance chirurgicale afin qu’elles ne masquent plus l’interface.

Les 37 maîtres OpenAI ont été inspectés par familles avant optimisation. Les scènes `market`, `gift`, `person` et `release` ont été régénérées après revue pour supprimer toute ambiguïté visuelle.

## Performance, accessibilité et hors-ligne

- JPEG optimisés pour les scènes, PNG pour les icônes et captures ;
- chargement différé hors scène de titre, décodage asynchrone et solution de repli si une image échoue ;
- images décoratives ignorées par les lecteurs d’écran ;
- assombrissement renforcé en mode contraste élevé ;
- règles responsives spécifiques aux petits écrans et zones sûres ;
- cinq scènes principales et les icônes essentielles précachées ;
- autres illustrations mises en cache à la demande dans le périmètre versionné `/assets/art/v1/`.

## Provenance

Toutes les illustrations sont des créations originales produites avec le générateur OpenAI intégré. Aucun asset officiel ou protégé n’a été copié. Les prompts, contraintes, dimensions, dérivés et chemins de livraison sont consignés dans `ART_PROVENANCE.md`.

## Validation publique

Le commit visuel `eb2913a` a été poussé sur `main`. Le déploiement de validation Vercel `dpl_3Xo58EoijLYetxnv1yGc9tk1G9z4` a atteint l’état **READY** et l’alias canonique a été mis à jour.

Contrôles effectués sur [https://lazarus-assembly.vercel.app](https://lazarus-assembly.vercel.app) :

- document, registre visuel, données, service worker et manifeste : HTTP 200 ;
- scènes cœur, mission, événement, conclusion, icône maskable, couverture sociale et capture mobile : HTTP 200 avec les bons types MIME ;
- `/.env.local`, `/.git/config`, `/package.json`, asset inconnu : HTTP 404 ;
- `GAME_VERSION` et `CACHE_VERSION` servis en `1.2.0` ;
- manifeste `fr-FR`, icônes 192/512/maskable et captures wide/narrow conformes ;
- images versionnées servies avec `Cache-Control: public, max-age=31536000, immutable` ;
- CSP, HSTS, anti-framing, `nosniff`, COOP, CORP, politique de permissions et referrer policy présents ;
- parcours Chrome public complet sans image cassée, erreur runtime, requête échouée ni débordement horizontal.

## Risques résiduels

- une session humaine longue sur appareils physiques reste utile pour ajuster le ressenti artistique et les performances sur matériel ancien ;
- les visuels génératifs peuvent toujours bénéficier d’une ultime direction artistique humaine, mais aucun défaut bloquant n’a été relevé lors de l’inspection et des parcours automatisés.

# Rapport de validation — LAZARUS // ASSEMBLY 1.1.0

Date de clôture : **9 août 2026**

## Résultat général

La version 1.1.0 franchit les barrières automatisées du projet et est servie sur [https://lazarus-assembly.vercel.app](https://lazarus-assembly.vercel.app). Le moteur, les sauvegardes, la plateforme hors-ligne, le build Vercel et les ressources publiques ont été vérifiés sur le code livré.

## Barrière de publication

Commande canonique :

```bash
npm run qa
```

Résultat :

- syntaxe valide sur **10 fichiers JavaScript** ;
- **25 tests réussis sur 25** ;
- build statique recréé dans `dist/` ;
- aucune erreur de diff détectée par `git diff --check`.

`vercel.json` exécute cette commande avant chaque build distant. Le déploiement de contrôle Vercel `dpl_J2BoC4Evj1dwHUHtFkHdGyJFrLvX` est passé à l’état **READY** avec cette barrière.

## Couverture automatisée

La suite couvre notamment :

1. marché des 9 modules et sélection complète sous budget ;
2. réanimation, bornage du sujet et progression temporelle ;
3. coûts, blocages et rendements décroissants des actions ;
4. coûts réels des choix narratifs ;
5. résolution, rotation et prévision des 12 familles de missions ;
6. trois intensités de campagne et leurs effets réels ;
7. invariance de la simulation par sous-pas fixes ;
8. porte renforcée et améliorations ciblées sans amplifier les effets indésirables ;
9. crise finale garantie au jour 13 et conclusion toujours disponible au jour 14 ;
10. sérialisation, migration et reconstruction canonique des imports ;
11. erreurs de quota ou de sécurité du stockage local ;
12. liste blanche du serveur local, refus des secrets et méthodes HTTP ;
13. périmètre, repli 5xx/hors-ligne et nettoyage ciblé du service worker.

## Équilibrage de fumée

Un bot déterministe orienté ressources a joué 500 graines par intensité, avec une sortie quotidienne, soins prioritaires et sans amélioration :

| Intensité | Campagnes au jour 14 | Lecture |
|---|---:|---|
| Récit | 500/500 — 100 % | expérience narrative tolérante |
| Protocole | 390/500 — 78 % | réglage de référence |
| Survie | 121/500 — 24,2 % | mode expert sévère |

Ce test ne remplace pas des sessions humaines, mais détecte les trajectoires structurellement impossibles. Le réglage Survie initial terminait seulement 16/500 campagnes ; ses réserves hydriques et multiplicateurs ont donc été corrigés.

## Dépendances et sécurité

```bash
npm audit --omit=dev
```

Résultat : **0 vulnérabilité**. Le client n’emploie aucune dépendance externe à l’exécution.

Contrôles complémentaires :

- serveur de développement lié à `127.0.0.1` et limité aux fichiers publics ;
- `/.env.local`, `/.git/config`, `/package.json` et les routes inconnues renvoient 404 en production ;
- import limité en taille, appliqué transactionnellement et reconstruit depuis les définitions de jeu ;
- erreurs `SecurityError`/`QuotaExceededError` non bloquantes ;
- cache limité à la même origine et aux ressources déclarées ;
- CSP, anti-framing, isolation d’origine, politique de permissions et `nosniff` servis en production.

## Validation HTTP et Vercel

URL canonique : [https://lazarus-assembly.vercel.app](https://lazarus-assembly.vercel.app)

- `/` : HTTP 200 ;
- `/src/app.js`, `/src/styles.css`, `/service-worker.js`, `/manifest.webmanifest`, `/assets/icon.svg` : HTTP 200 ;
- application servie avec le marqueur `VERSION 1.1.0` et le choix d’intensité ;
- service worker servi avec `CACHE_VERSION = '1.1.0'` ;
- manifeste servi en `fr-FR` ;
- en-têtes vérifiés : CSP, `X-Frame-Options: DENY`, COOP, CORP, HSTS, `X-Content-Type-Options: nosniff`.

## Contrôle visuel

Le contrôle initial de la production a été effectué à **1440 × 900** et **390 × 844**. Il a révélé un débordement horizontal du titre mobile, corrigé par des tailles fluides, des contraintes de largeur et les zones sûres. La structure responsive, les HUD mobiles, le formulaire d’intensité, la navigation basse et les contrastes ont ensuite été relus statiquement.

La connexion au navigateur intégré est devenue indisponible lors de la revalidation finale. Aucun succès visuel post-correctif n’est donc revendiqué sans preuve ; ce point reste le seul contrôle manuel à refaire sur un appareil réel. Les tests moteur, plateforme, build, preview Vercel et production HTTP restent tous probants.

## Risques résiduels

- un test humain complet des trois intensités reste nécessaire pour affiner le ressenti, au-delà du smoke test déterministe ;
- la CSP conserve `style-src 'unsafe-inline'` car l’interface calcule plusieurs largeurs de jauges en ligne ; `script-src 'self'` reste strict ;
- l’icône installable est un SVG `purpose: any` ; des PNG et une icône maskable dédiée amélioreraient la présentation sur certains lanceurs sans affecter le jeu.

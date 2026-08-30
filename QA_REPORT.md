# Rapport de validation — LAZARUS // ASSEMBLY 1.4.0

Date de validation locale : **30 août 2026**

## Résultat général

La version 1.4.0 remplace les anciens décors et pictogrammes procéduraux visibles par un système modulaire d’images originales générées avec OpenAI. La livraison active réunit **64 ressources enregistrées** : 44 illustrations narratives v1 et 20 scènes, portraits, tutoriels, textures et repères d’interface v3.

Le CSS conserve uniquement ses responsabilités de mise en page, d’état, de lisibilité, de responsive et de surimpression. Les seuls SVG encore générés sont des graphiques de données calculées — radar d’aptitudes, compatibilité et impulsion — et non des illustrations de remplacement.

## Priorités appliquées

### P0 — boucle jouable et intégrité

- campagne complète de l’achat des neuf modules jusqu’aux huit conclusions ;
- confirmation des décisions irréversibles d’assemblage et de conclusion ;
- marché initial et renouvelé toujours solvable dans le budget disponible ;
- génération déterministe et migration du compteur de renouvellement ;
- sauvegarde principale avec copie précédente de secours et restauration après corruption ;
- import reconstruit depuis le contenu canonique et filtre les données exécutables étrangères ;
- vrais codes 404 pour les fichiers privés et cache hors-ligne limité au périmètre public.

### P1 — produit commercial

- onboarding illustré, objectif prioritaire permanent, aide en jeu et raccourcis clavier ;
- journal enrichi : synthèse quotidienne, missions, événements et jalons ;
- paramètres d’audio, texte agrandi, contraste renforcé et réduction des mouvements ;
- interface tactile et responsive, cibles interactives de 44 px et zones sûres mobiles ;
- documents de confidentialité, assistance, crédits, provenance et préparation commerciale ;
- CI GitHub sur Node.js 20, contrôle de santé, robots, sitemap et contact sécurité.

### P2 — finition et rejouabilité

- trois difficultés réellement distinctes ;
- 240 graines contrôlées sur les trois difficultés et cinq renouvellements chacune ;
- 12 missions, 12 événements, 36 choix, 8 améliorations et 8 fins ;
- profils comportementaux, rendements décroissants, jalons et historique de campagne ;
- quatre tutoriels visuels et iconographie modulaire sur tous les principaux parcours.

## Barrière de publication locale

Commande canonique :

```bash
npm run qa
```

Résultat :

- syntaxe valide sur **12 fichiers JavaScript** ;
- **34 tests réussis sur 34** ;
- build statique recréé dans `dist/` ;
- **64 ressources visuelles** présentes, uniques et aux dimensions attendues ;
- budget visuel enregistré : **6 956 118 octets**, sous le plafond de 8 Mio ;
- source et build synchronisés par la commande de build.

Audit des dépendances :

```bash
npm audit --omit=dev
```

Résultat : **0 vulnérabilité**.

## Couverture automatisée

La suite vérifie notamment :

1. la couverture exacte des 12 missions, 12 événements et 8 conclusions ;
2. l’existence, l’unicité, les dimensions et le budget des 64 fichiers enregistrés ;
3. les métadonnées Open Graph, les icônes et les captures du manifeste PWA ;
4. le marché des neuf modules, sa solvabilité multi-graines, l’assemblage et la chirurgie ;
5. les actions, rendements décroissants, missions, événements et trois difficultés ;
6. la crise finale, l’ouverture des huit conclusions et la garantie d’une orientation au jour 14 ;
7. la sérialisation, la migration, la copie de secours, la récupération après corruption et la reconstruction canonique des imports ;
8. la liste blanche du serveur local, les types MIME, les 404 et le cache immuable ;
9. le cache hors-ligne, le repli de navigation et le nettoyage ciblé du service worker.

## Contrôle navigateur local

Un parcours Chrome automatisé a été exécuté sur un profil neuf :

- **ordinateur 1440 × 900** : titre, configuration, assemblage, confirmation irréversible, chirurgie, éveil, habitat, ville, atelier, dossier et paramètres ;
- **mobile 390 × 844** : titre et configuration ;
- **13 captures sur 13** produites ;
- toutes les images visibles chargées et décodées ;
- aucune image cassée, requête échouée ou erreur d’exécution ;
- aucun débordement horizontal ;
- CTA principal desktop visible, contenu mobile défilable et repère Continuer correctement borné.

L’inspection visuelle a confirmé les cadrages, les marges, la hiérarchie, les boutons principaux, les images de difficulté, les états du sujet et la cohérence bureau/mobile. Les captures ont été comparées aux états de référence de l’audit avant validation.

## Performance, accessibilité et hors-ligne

- JPEG optimisés, chargement différé hors priorité et décodage asynchrone ;
- images décoratives ignorées par les lecteurs d’écran et fallback sûr en cas d’échec ;
- cache immuable réservé aux chemins artistiques versionnés ;
- scène essentielle, marque, repères et tutoriels v3 précachés ;
- interface complète sans dépendance client tierce ;
- annonces de vue, focus restauré, onglets sémantiques, raccourcis et contrôles tactiles ;
- mode contraste élevé et mouvement réduit appliqués aussi aux nouvelles images.

## Provenance et périmètre

Les 20 ressources v3 ont été produites avec le générateur d’images OpenAI intégré à Codex, normalisées aux dimensions du registre, inspectées une à une et consignées dans `ART_PROVENANCE.md`. Deux essais transparents avec damier intégré ont été rejetés et ne sont pas utilisés. Aucun asset officiel, fichier protégé, logo de franchise ou key art tiers n’est livré.

Le jeu est une simulation narrative de soin, de clandestinité et de responsabilité. Sa tension finale repose sur la crise du jour 13 et les conclusions du jour 14 ; ajouter artificiellement des ennemis ou un boss de combat contredirait cette boucle plutôt que de la compléter.

## Validation publique

Le commit fonctionnel `682a864` a été poussé sur `main` vers [github.com/darknigthmare/lazarus-assembly](https://github.com/darknigthmare/lazarus-assembly). Le déploiement Vercel `dpl_ArEPheRKhaTyrxbs8tXTzNNagy7v` a terminé en état **READY** et l’alias canonique a été mis à jour vers [https://lazarus-assembly.vercel.app](https://lazarus-assembly.vercel.app).

Preuves de production du 30 août 2026 :

- build Vercel : `npm run qa` réussi sur la version 1.4.0 ;
- document principal, `health.json` et scène v3 : HTTP 200 ;
- `health.json` annonce `status: ok` et `version: 1.4.0` ;
- asset v3 servi en `image/jpeg` avec `Cache-Control: public, max-age=31536000, immutable` ;
- `/.env.local` et asset v3 inconnu : HTTP 404 ;
- CSP, HSTS, anti-framing, `nosniff`, COOP, CORP, politique de permissions et referrer policy présents ;
- parcours Chrome local sur 13 états bureau/mobile : aucune image cassée, requête échouée, erreur d’exécution ou débordement horizontal ;
- contrôle public HTTP complet et comparaison des ETag/taille de l’asset v3 avec le build déployé ; la capture headless publique n’a pas pu être écrite par Chrome/Edge sous les ACL Windows de cette session.

## Risques résiduels hors automatisation

- une session humaine longue sur plusieurs appareils physiques reste nécessaire avant une mise en vente sur une boutique ;
- classification d’âge, marque, fiscalité, obligations consommateurs et contrats de distribution exigent une revue humaine adaptée aux territoires ;
- les sorties génératives ne sont pas garanties uniques : une revue artistique et de droits tiers reste recommandée avant une campagne marketing payante.

# Rapport de validation — LAZARUS // ASSEMBLY 1.5.0

Date de validation locale : **30 août 2026**

## Résultat général

La version 1.5.0 remplace les derniers décors procéduraux visibles par un système modulaire d’images originales générées avec OpenAI. La livraison active réunit **73 ressources enregistrées** : 44 illustrations narratives v1, 20 scènes, portraits, tutoriels, textures et repères d’interface v3, puis 9 surfaces, caches, effets et signaux v4.

Le CSS conserve uniquement ses responsabilités de mise en page, d’état, de lisibilité, de responsive et de surimpression. Il ne contient plus aucune fonction de dégradé. Les seuls SVG encore générés sont le radar d’aptitudes et l’anneau de compatibilité, tous deux calculés depuis l’état réel.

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
- surfaces v4 partagées entre écrans, cartes, modales et états actifs sans dupliquer les fichiers.

## Barrière de publication locale

Commande canonique :

```bash
npm run qa
```

Résultat :

- syntaxe valide sur **12 fichiers JavaScript** ;
- **35 tests réussis sur 35** ;
- build statique recréé dans `dist/` ;
- **73 ressources visuelles** présentes, uniques et aux dimensions attendues ;
- budget visuel enregistré : **7 374 411 octets**, sous le plafond de 8 Mio ;
- lot v4 : **482 366 octets** ;
- **0** fonction `linear-gradient`, `radial-gradient` ou `conic-gradient` dans `src/styles.css` ;
- source et build synchronisés par la commande de build.

Audit des dépendances :

```bash
npm audit --omit=dev
```

Résultat : **0 vulnérabilité**.

## Couverture automatisée

La suite vérifie notamment :

1. la couverture exacte des 12 missions, 12 événements et 8 conclusions ;
2. l’existence, l’unicité, les dimensions et le budget des 73 fichiers enregistrés ;
3. les métadonnées Open Graph, les icônes et les captures du manifeste PWA ;
4. le marché des neuf modules, sa solvabilité multi-graines, l’assemblage et la chirurgie ;
5. les actions, rendements décroissants, missions, événements et trois difficultés ;
6. la crise finale, l’ouverture des huit conclusions et la garantie d’une orientation au jour 14 ;
7. la sérialisation, la migration, la copie de secours, la récupération après corruption et la reconstruction canonique des imports ;
8. la liste blanche du serveur local, les types MIME, les 404 et le cache immuable ;
9. le cache hors-ligne, le repli de navigation et le nettoyage ciblé du service worker ;
10. l’absence de dégradé CSS procédural et le cache immuable des chemins v4.

## Contrôle navigateur local

Un parcours Chrome automatisé a été exécuté sur un profil neuf après chaque correction :

- **ordinateur 1440 × 900** : titre, paramètres, configuration, assemblage vide et sélectionné, confirmation irréversible, calibration, éveil, tutoriel, habitat, clinique, ville, atelier, dossier, événement, choix final et écran de fin ;
- **mobile 390 × 844** : titre, configuration haute et CTA, habitat et événement ;
- **22 captures sur 22** produites et inspectées ;
- les neuf chemins v4 rencontrés et décodés au moins une fois ;
- aucune image ou surface cassée, requête réellement échouée, erreur console ou exception ;
- aucun débordement horizontal ou élément visible hors cadre ;
- une annulation réseau normale observée pendant un rechargement et exclue des échecs.

L’inspection visuelle a confirmé les cadrages, les marges, la hiérarchie, les boutons principaux, les images de difficulté, les états du sujet et la cohérence bureau/mobile. Elle a aussi détecté puis fait corriger le portrait surdimensionné du rail d’état et le cache latéral qui recouvrait l’illustration de titre. La capture finale du titre a été comparée à la référence PWA conservée dans le projet.

## Performance, accessibilité et hors-ligne

- JPEG optimisés, chargement différé hors priorité et décodage asynchrone ;
- images décoratives ignorées par les lecteurs d’écran et fallback sûr en cas d’échec ;
- cache immuable réservé aux chemins artistiques versionnés ;
- scène essentielle, marque, repères, tutoriels v3 et neuf assets v4 précachés ;
- interface complète sans dépendance client tierce ;
- annonces de vue, focus restauré, onglets sémantiques, raccourcis et contrôles tactiles ;
- mode contraste élevé et mouvement réduit appliqués aussi aux nouvelles images.

## Provenance et périmètre

Les 20 ressources v3 et les 9 ressources v4 ont été produites avec le générateur d’images OpenAI intégré à Codex, normalisées aux dimensions du registre, inspectées et consignées dans `ART_PROVENANCE.md`. Aucun asset officiel, fichier protégé, logo de franchise ou key art tiers n’est livré.

Le jeu est une simulation narrative de soin, de clandestinité et de responsabilité. Sa tension finale repose sur la crise du jour 13 et les conclusions du jour 14 ; ajouter artificiellement des ennemis ou un boss de combat contredirait cette boucle plutôt que de la compléter.

## Validation publique

La validation publique v1.5.0 sera renseignée après le commit, le push et le déploiement Vercel. Les preuves v1.4.0 antérieures ne sont pas réutilisées comme preuve de cette release.

## Risques résiduels hors automatisation

- une session humaine longue sur plusieurs appareils physiques reste nécessaire avant une mise en vente sur une boutique ;
- classification d’âge, marque, fiscalité, obligations consommateurs et contrats de distribution exigent une revue humaine adaptée aux territoires ;
- les sorties génératives ne sont pas garanties uniques : une revue artistique et de droits tiers reste recommandée avant une campagne marketing payante.

# Rapport de validation — LAZARUS // ASSEMBLY 1.0.0

## Résultat général

**Validation réussie.** Le moteur de simulation, la distribution statique et les principales interfaces programmatiques ont été vérifiés.

## Contrôles exécutés

### Syntaxe

Commande :

```bash
npm run check
```

Résultat : **9 fichiers JavaScript vérifiés, aucune erreur de syntaxe.**

### Tests automatisés

Commande :

```bash
npm test
```

Résultat : **8 tests réussis sur 8.**

Couverture fonctionnelle :

1. génération du marché pour les neuf modules ;
2. sélection automatique complète sous le budget ;
3. création du sujet et bornage de toutes ses statistiques ;
4. consommation des ressources et écoulement du temps ;
5. raison explicite lorsqu’une action est impossible ;
6. résolution d’une mission et progression temporelle ;
7. sérialisation et restauration JSON ;
8. disponibilité des conclusions au jour 14.

### Build de production

Commande :

```bash
npm run build
```

Résultat : **distribution créée dans `dist/`.**

Fichiers de production présents : HTML, manifest, service worker, icône, styles, données, logique, audio, illustrations SVG et application.

### Serveur statique

Le serveur local a été lancé et les ressources principales ont répondu avec le statut HTTP 200 :

- `/` ;
- `/src/app.js` ;
- `/src/styles.css` ;
- `/service-worker.js`.

### Cohérence de l’interface

- 33 actions d’interface distinctes détectées ;
- aucune action visible sans gestionnaire ;
- 66 exports disponibles dans le moteur de logique ;
- génération SVG procédurale fonctionnelle ;
- moteur audio instanciable.

## Limites connues

- L’équilibrage est celui d’une version 1.0 et pourra être ajusté après retours de joueurs.
- Les illustrations sont procédurales afin de garder le projet autonome ; un futur port 3D pourra remplacer cette couche visuelle.
- Le fonctionnement hors ligne est activé après une première visite servie en HTTP ou HTTPS.

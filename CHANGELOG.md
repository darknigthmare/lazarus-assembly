# Changelog

## 1.1.0 — Édition publiable

### Jeu

- trois intensités de campagne avec économie, dégradation, risque et suspicion réellement différenciés ;
- douze familles de missions, rotation sans répétition d’un jour à l’autre et prévision lisible des chances de réussite ;
- crise narrative garantie au jour 13 et orientation finale de secours au jour 14 pour supprimer tout blocage ;
- rendements décroissants sur les actions répétées dans une même journée ;
- coûts narratifs payants effectivement vérifiés et prélevés ;
- porte renforcée reliée au risque de fuite et améliorations appliquées seulement aux effets qu’elles décrivent ;
- simulation temporelle intégrée par sous-pas fixes.

### Expérience et accessibilité

- objectif quotidien contextuel et ressources essentielles visibles sur mobile ;
- écran titre et parcours de configuration corrigés pour les petits écrans et les zones sûres ;
- navigation d’onglets au clavier, raccourcis de réanimation, raisons de blocage accessibles et indicateurs de progression ;
- annonces ciblées, conservation du focus et modales avec focus initial, piège de focus et restauration ;
- réglage du volume, préférence système de réduction des mouvements et contraste du texte secondaire renforcé ;
- remplacement de partie existante confirmé avant écrasement et import transactionnel avec retour arrière.

### Fiabilité et publication

- sauvegardes importées reconstruites depuis les définitions canoniques et historiques bornés ;
- erreurs ou quotas de stockage local rendus non bloquants ;
- serveur de développement limité à la boucle locale et à une liste de fichiers publics ;
- service worker limité à l’origine, stratégie réseau/cache résiliente et nettoyage de cache ciblé ;
- en-têtes CSP, anti-framing et isolation d’origine sur Vercel ;
- barrière de publication `npm run qa` et 25 tests moteur/plateforme.

## 1.0.0 — Première version complète

### Jeu

- campagne jouable sur quatorze jours ;
- assemblage de neuf modules avec budget et compatibilité ;
- réanimation en douze calibrations ;
- simulation continue des besoins ;
- aptitudes, personnalité et profils comportementaux ;
- actions d’habitat, clinique et éducation ;
- missions extérieures et quatre approches ;
- événements narratifs conditionnels ;
- améliorations du laboratoire ;
- jalons de progression ;
- huit conclusions.

### Interface

- direction artistique industrielle responsive ;
- illustrations anatomiques et laboratoire en SVG ;
- tableau de bord complet ;
- journal, dossier anatomique et écran de conclusion ;
- modales sécurisées sans fermeture accidentelle par propagation ;
- options d’accessibilité ;
- commandes clavier 1 à 6.

### Technique

- JavaScript natif en modules ES ;
- Web Audio procédural ;
- sauvegarde locale avec import/export JSON ;
- manifest et service worker ;
- build statique sans dépendance ;
- huit tests automatisés ;
- configuration Vercel.

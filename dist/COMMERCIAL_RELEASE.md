# Préparation d'une sortie commerciale

Ce document est une liste de contrôle de production, pas un avis juridique. Le titulaire du projet reste responsable des contrats, classifications d'âge, obligations consommateurs, marques et droits applicables dans chaque territoire.

## Droits et crédits

- Le code est publié sous licence MIT : conserver la notice de copyright et le texte de [LICENSE](LICENSE) dans toute distribution concernée.
- Les créations visuelles sont originales, produites avec OpenAI ImageGen intégré à Codex et tracées dans [ART_PROVENANCE.md](ART_PROVENANCE.md). Relire la provenance et les masters avant chaque lot commercial.
- Les [conditions OpenAI](https://openai.com/fr-FR/policies/eu-terms-of-use/) attribuent au client les droits d'OpenAI sur les sorties dans la mesure permise par la loi, sans garantir leur unicité ni remplacer une revue des droits tiers.
- Le dépôt ne définit pas encore une licence séparée et explicite pour le nom, l'univers narratif et les assets. Fixer ce périmètre par écrit avant d'accorder des droits à un distributeur ou à des contributeurs externes.

## Données et services

- La version actuelle est sans compte, paiement, publicité, analytique ni télémétrie. Sauvegardes et réglages restent dans le navigateur ; [PRIVACY.md](PRIVACY.md) décrit ce fonctionnement.
- Toute future collecte, synchronisation cloud, boutique ou rapport de crash impose une nouvelle revue de confidentialité et de sécurité avant activation.
- Publier et contrôler `/health.json`, `/robots.txt`, `/sitemap.xml` et `/.well-known/security.txt` sur le domaine final.

## Barrière de publication

1. Mettre à jour ensemble la version du paquet, du jeu, du cache hors ligne, de `health.json` et de la documentation.
2. Ne jamais remplacer en place un asset servi avec un cache `immutable` ; utiliser un nouveau chemin versionné ou un nom hashé.
3. Exécuter sur Node.js 20 :

   ```bash
   npm ci
   npm run qa
   ```

4. Vérifier sur un profil navigateur neuf : démarrage, sauvegarde, export/import, campagne, installation, hors connexion et mise à jour du service worker.
5. Vérifier le domaine canonique, les en-têtes de sécurité, les quatre fichiers publics, les liens d'assistance et l'absence de secret dans `dist/`.
6. Archiver les notes de version, la provenance artistique, les résultats QA et les sommes de contrôle de l'artefact livré.

La CI GitHub reproduit automatiquement `npm ci` puis `npm run qa` sous Node.js 20 à chaque pull request et envoi sur `main`.


## Mode Explicite (1.6.0)

- [ ] Revoir la classification d’âge (PEGI/ESRB/USK) en tenant compte du Mode Explicite optionnel (violence et gore textuels, 18+). Pré-analyse : AGE_RATING.md.
- [ ] Vérifier que la confirmation d’âge intégrée suffit pour chaque plateforme de distribution visée.

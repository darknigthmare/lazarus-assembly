# Localisation

## État (1.11.0)

| Couche | Fichier | FR | EN |
|---|---|---|---|
| Contenu de jeu : difficultés, emplacements, 43 modules, réanimation, onglets, inventaire, 19 actions, 10 améliorations, 12 missions, 4 approches, 12 événements et 36 choix, 8 fins, tutoriel | src/data.js / src/locales/en.js | ✅ | ✅ |
| Interface (titres, boutons, aides, journal généré) | src/app.js, src/logic.js | ✅ | ❌ à extraire |
| Mode Explicite | src/explicit.js | ✅ | ❌ |
| Dialogues, barks, visites | src/dialogue.js, src/barks.js | ✅ | ❌ |
| Identités, cinématiques, campagne | src/identity.js, src/cinematics.js, src/campaign.js | ✅ | ❌ |

Le sélecteur « Langue / Language » se trouve dans les Paramètres. Il enregistre le choix, puis recharge la page. Les sauvegardes sont reconstruites depuis le contenu canonique, donc dans la langue active.

## Règles
- Les identifiants ne changent jamais ; seuls les champs de texte sont traduits.
- Tout nouveau contenu ajouté à data.js doit avoir son entrée dans locales/en.js : tests/i18n.test.mjs échoue sinon.
- Ton anglais : britannique, sobre et clinique, à la deuxième personne. Les termes propres au jeu ne se traduisent pas (NEX, ORPHÉE, LAZARE).

## Étapes suivantes
1. Extraire les chaînes de l'interface de app.js vers un dictionnaire t('clé').
2. Traduire les messages de journal générés dans logic.js.
3. Traduire explicit.js, dialogue.js, barks.js, identity.js, cinematics.js et campaign.js.
4. Faire relire le tout par un locuteur natif.

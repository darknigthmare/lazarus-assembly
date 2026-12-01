# 09 — Dialogues, interactions et cinématiques

Ce document couvre deux choses. La **partie A** décrit ce qui est implémenté en 1.8.0. La **partie B** donne les scripts de production des actes II à V (02_STORY.md).

## A. Implémenté (v1.8.0)

### A1. Introduction du menu (src/cinematics.js, intro)
Elle se lance au premier démarrage, sans sauvegarde. Elle peut être revue depuis l'écran titre (« Revoir l'introduction ») et désactivée dans les Paramètres (« Cinématiques »).
Elle compte 6 plans : la ville de nuit, le colis ORPHÉE, l'enregistrement de L-7 en 1996, le message chiffré, le protocole NEX, puis la promesse finale. Chaque plan a une variante explicite.

### A2. Cinématiques de jeu
| Déclencheur | Séquence | Plans |
|---|---|---|
| Nouveau protocole | assembly : ouverture du laboratoire, catalogue de Vasquez | 2 |
| Déclencher l'éveil | awakening : impulsion, spasme, regard, jour 1 | 4 |
| Événement « La dernière nuit » | final_night : l'enveloppe, puis le sujet debout | 2 |
| Choix de la fin | ending : la conclusion, puis un épilogue propre à chaque fin (8 fins, 4 épilogues explicites) | 2 |

Grammaire commune : bandes cinémascope, lent travelling (zoom de 1,08 à 1), lignes révélées une par une. L'avance se fait avec Espace, la flèche droite, Entrée ou SUITE ; Échap passe la séquence. En mouvement réduit, il n'y a ni zoom ni fondu. Les substitutions {name}, {operator} et {lab} sont prises en charge. Les sons associés sont battement, alerte, succès et clic.

### A3. Conversations ramifiées (src/dialogue.js)
- Le point d'entrée est le panneau « Parler avec {name} » de l'onglet Habitat. Une conversation dure 45 min et un délai de 5 h sépare deux conversations.
- **Trois stades d'expression**, selon la cognition : *Gestes* (moins de 25), *Fragments* (25 à 45), *Parole* (plus de 45). Chaque réplique du sujet est écrite pour les trois stades.
- **10 sujets** : Premier contact, Son nom, La douleur, Le dehors, Les autres (exige une identité révélée), La peur (exige peur ou agressivité au-dessus de 45), La musique, La mort, Votre passé (exige une confiance au-dessus de 45), Après (dès le jour 10).
- Chaque sujet compte 1 à 2 nœuds et 2 à 3 réponses par nœud. Chaque réponse a des effets visibles et se conclut par un **geste de clôture** écrit.
- Les effets passent par les statistiques existantes. L'éthique alimente les compteurs « compassion » et « coercition » qui servent aux fins.

## B. Scripts de production (actes II à V)

### B1. Format
Une cinématique est un objet { id, title, shots: [{ art, kicker, lines, explicit, sfx }] }. Un dialogue est { id, title, requires, nodes: { start: { line: { gestural, fragments, speech }, explicit, replies: [{ id, text, effects, next | close }] } } }.

### B2. Cinématiques d'ouverture d'acte

**Prologue, « La Main »** (4 plans)
1. 02:13, Sous-sol 17. « Avant le corps entier, ORPHÉE exige une preuve. »
2. La glacière. « Une main droite. Les ongles propres. Une alliance qu'on n'a pas retirée. »
3. Impulsion. « Les doigts se replient un par un, comme sur un clavier. »
4. « Elle joue. Trois notes. Toujours les mêmes. »

**Acte II, « Les Jumeaux »** (5 plans)
1. Journal télévisé muet : un car renversé sur l'A26, « 14 lycéens, chorale Saint-Michel ».
2. Vasquez ouvre deux glacières identiques : « Lot jumelé. Même accident, même groupe sanguin. Prix d'ami. »
3. Deux tables NEX côte à côte.
4. Deux éveils simultanés : les deux sujets tournent la tête l'un vers l'autre avant de vous regarder.
5. « Ils se sont reconnus. Pas vous. »

**Acte III, « La Morgue »** (5 plans)
1. Sous-sol 17 en flammes, vu de la rue, la nuit.
2. Un badge plastifié : « Technicien de chambre mortuaire, CHU Saint-Aubert ».
3. Le couloir aux veilleuses vertes ; les pas de l'opérateur résonnent.
4. Le mur des tiroirs : « 48 tiroirs. 11 non réclamés. »
5. Une femme en blouse, de dos : le Dr Sorel. « Vous êtes nouveau ? »

**Acte IV, « La Ferme »** (4 plans)
1. Une route sous la neige, des phares, la ferme isolée.
2. Élise ouvre le portail : « Mon père a dit : pas de questions. »
3. La chambre froide, des carcasses suspendues, une table libre au centre.
4. Message d'ORPHÉE : « Il n'y a plus de marché. À vous de trouver vos morts. »

**Acte V, « Le Caisson »** (6 plans)
1. La caserne Valmy murée, un passage dans le grillage.
2. Un escalier de service, l'odeur de l'eau stagnante.
3. Des écrans cathodiques qui se rallument un par un.
4. Le caisson : une silhouette dans le liquide ambré.
5. Une voix grésillante dans un haut-parleur : « … est-ce que je suis quelqu'un ? »
6. Le moniteur affiche : SUJET L-7, ACTIF, 12 847 JOURS.

### B3. Dialogues de PNJ (nouveau système : interlocuteur, portrait, relation)

**Mme Ferrand** (acte I, palier, déclenché par la suspicion au-dessus de 30)
- « Vous travaillez la nuit, docteur ? J'entends des machines. Et parfois… une voix. »
  - « Un vieux congélateur et la radio. » → suspicion -4, Ferrand -2
  - « Je fais des recherches. Rien de dangereux. » → suspicion +2, Ferrand +3
  - « Vous entendez des choses, madame Ferrand. » → suspicion +6, Ferrand -8
- Suite (si Ferrand ≥ +10) : « Mon fils Lucas a disparu il y a trois semaines. Si vous voyez quelque chose… n'importe quoi… »
  - Lui montrer le sujet → **fin spéciale** possible à l'acte I, « La mère »
  - Promettre de l'aider → Ferrand +6, éthique -1 (vous savez)
  - Fermer la porte → Ferrand -10

**Vasquez** (marché, à chaque achat de plus de 300 crédits)
- « Docteur ! Arrivage frais ce matin. Ne me demandez pas d'où, je ne vous demande pas pourquoi. »
- Après une dette : « On est amis, non ? Les amis se rendent service. J'ai un client qui veut voir votre… travail. »
  - Refuser → la dette double, menace
  - Accepter une visite → crédits +400, suspicion +15, sujet stress +20
  - Payer comptant → crédits -dette

**Dr Nadia Sorel** (acte III, 6 scènes)
- S1 : « Le tiroir 31 est vide. Il y avait un homme dedans hier. »
- S2 : « Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »
- S3 (si le sujet est vu) : « Ce… c'est lui. Le 31. Il me regarde. »
  - « Il est vivant, Nadia. » → Sorel complice potentielle
  - « Vous avez trop travaillé. » → Sorel -15, enquête
  - « Aidez-moi, ou je dis que c'est vous. » → chantage, éthique -4

**Commandant Gendre** (actes III à V, toujours poli)
- « Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu'un d'autre viendra pour vous arrêter. »
- « Le Projet LAZARE a coûté la vie à un technicien en 1996. Je l'ai porté, son cercueil. »

**Élise** (acte IV) : 8 scènes de confidence avec le sujet. Si sa relation dépasse 60, elle peut le cacher, partir avec lui, ou être blessée par lui en cas d'agressivité au-dessus de 70 (sans scène explicite en mode standard).

**L-7** (acte V) : 12 répliques fragmentaires. Elles révèlent le nom de Karl Wendt, sa fille Anna et le technicien mort, « c'était un accident, il a crié, j'ai eu peur ».

### B4. Barks (répliques courtes contextuelles)
Une phrase affichée dans le bandeau de l'habitat, selon l'état du sujet (choix pseudo-aléatoire dans un pool) :
- Faim (stade Parole) : « J'ai… le ventre vide d'un autre. » · Fragments : « Faim. Encore. »
- Soif : « La gorge colle. »
- Douleur : « Les coutures brûlent. »
- Stress élevé : « Trop de lumière. Trop de bruit. »
- Confiance élevée : « Restez encore un peu. »
- Peur : « Ne prenez pas les sangles. »
- Nuit : « Qui dort à ma place quand je dors ? »
- Explicite, intégrité basse : « Quelque chose coule de mon épaule. Ça sent mauvais. »
Cible : 120 barks (8 états × 3 stades × 5 variantes).

### B5. Interactions contextuelles
- **Toucher** (habitat) : un clic sur une zone du corps (zones interactives existantes) ouvre une interaction : examiner, rassurer ou soigner localement. La réaction dépend du module (souvenir du donneur) et de la douleur.
- **Objets offerts** : 12 objets (photo, peluche, radio, livre, miroir, couteau…), chacun avec ses réactions par profil comportemental.
- **Gameplay cinématique** : 4 séquences à QTE (actions rapides) non punitives, au rythme de la calibration existante. Elles servent à contenir une crise, cacher le sujet pendant une visite, le guider dans une fuite (Surface) et tenir sa main pendant la dernière stase. Un échec n'est jamais une mort immédiate : il ajoute du stress ou de la suspicion. Ces séquences respectent l'accessibilité : mode statique, assistance et touche unique.

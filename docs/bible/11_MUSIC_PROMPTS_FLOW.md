# 11 — Prompts musicaux pour Google Flow Music

> **Point de bible à trancher.** 07_AUDIO.md et GAME_DESIGN.md §12 imposent aujourd’hui un son **entièrement synthétisé en Web Audio**, sans fichier enregistré. Ce document prépare une piste musicale générée (Google Flow Music ou outil équivalent) **sans l’intégrer** : l’ajout de fichiers audio au jeu exige d’abord un amendement de la bible (budget de poids, chargement par acte, licence et mention des conditions d’usage de l’outil), puis un réglage de volume « Musique » séparé. Tant que ce n’est pas validé, les pistes servent de maquettes de référence pour la synthèse Web Audio.

Les capacités exactes de l’outil (durée maximale, export de stems, boucles, paramètres disponibles) n’ont pas été vérifiées ici : adapter les champs BPM / tonalité / durée à ce que l’outil propose réellement et noter les écarts dans le journal de production.

## 0. Gabarit de prompt

> Musique originale de jeu vidéo narratif biopunk clinique, adulte et retenue. Instrumental, sans voix chantée ni paroles (sauf mention). <Ambiance>. Instrumentation : <instruments>. Tempo <BPM> BPM, tonalité <tonalité>. Structure : <structure>. Durée <durée>. Mixage sobre, beaucoup d’espace, dynamique faible, aucun drop, aucune batterie pop, pas de cuivres épiques, pas de chœurs hollywoodiens. Doit pouvoir boucler proprement (dernière mesure enchaînable sur la première).

Contraintes communes : niveau intégré cible −18 LUFS pour les nappes, −16 LUFS pour les cues ; fondu d’entrée/sortie de 20 ms uniquement (boucles sans fondu) ; export WAV 48 kHz puis encodage Opus 96 kb/s pour le jeu. Nommage : audio/music/<acte>-<id>.opus. Une ligne de traçabilité par piste (outil, prompt exact, date, version retenue) dans un futur AUDIO_PROVENANCE.md.

## 1. Thèmes d’ambiance par acte (boucles 2–3 min)

| Fichier | Prompt spécifique (à insérer dans le gabarit) | BPM / tonalité |
|---|---|---|
| prologue-la-main | Sous-sol nocturne, ventilation et goutte-à-goutte suggérés par des textures ; trois notes de piano feutré qui reviennent comme un tapotement de doigts ; violoncelle très lointain. | 60 · ré mineur |
| act1-sous-sol-17 | Bourdonnement électrique grave (50 Hz suggéré), pulsation cardiaque douce à 52 BPM jouée par une grosse caisse étouffée, nappe de synthétiseur analogique froid, glockenspiel rare. | 52 · la mineur |
| act2-jumeaux | Deux bourdons de cordes légèrement désaccordés qui se cherchent ; une tierce qui tantôt se résout, tantôt se brise ; boîte à musique ralentie. | 56 · mi mineur / sol majeur |
| act3-morgue | Ronronnement de compresseurs frigorifiques, bips de monitorage espacés transformés en notes de vibraphone, piano préparé, réverbération de grand carrelage. | 64 · fa dièse mineur |
| act4-ferme | Vent, tôle qui vibre, silence ; un grave très bas presque inaudible ; guitare acoustique désaccordée jouée au doigt, harmonium. | 48 · do mineur |
| act5-caisson | Ronflement de transformateur, eau qui coule ; motif de sept notes (motif de L-7) au synthétiseur des années 1990, cordes graves en clusters. | 58 · si bémol mineur |
| generations-saisons | Quatre variations d’un même thème modeste (printemps : flûte et piano ; été : guitare ; automne : alto ; hiver : piano seul), chaleur retenue, communauté. | 72 · fa majeur |
| exterieur-nuit | Pour les sorties scénarisées : ville du nord la nuit, pluie fine, contrebasse à l’archet, nappe de bruit blanc filtré, pas de rythme marqué. | libre · ré mineur |

## 2. Cues courts (3–20 s, sans boucle)

| Fichier | Prompt | Durée |
|---|---|---|
| cue-eveil | Premier souffle d’un sujet : silence, inspiration de cordes en crescendo très court, accord majeur fragile qui ne se résout pas. | 8 s |
| cue-premier-mot | Une note de piano tenue, puis une deuxième, comme une syllabe. | 5 s |
| cue-crise | Pulsation qui accélère (90 → 130 BPM), cordes en trémolo, coupure nette. Doit pouvoir être interrompu. | 12 s |
| cue-crise-apaisee | Retour au calme : nappe qui retombe, respiration. | 6 s |
| cue-greffe-reussie / cue-greffe-rejet | Accord ambré qui se pose / accord qui se désaccorde lentement. | 5 s |
| cue-archive | Bande magnétique qui démarre, souffle, trois notes de synthétiseur 1990. | 4 s |
| cue-succes | Tintement métallique sobre (plaque gravée), aucune fanfare. | 2 s |
| cue-sortie-depart / cue-sortie-retour | Porte métallique et rue humide suggérées par des textures ; retour : ventilation du labo. | 4 s |
| cue-alerte-suspicion | Grave sourd qui monte d’un demi-ton, très discret. | 3 s |

## 3. Thèmes de fins (60–120 s, une piste par famille)

| Fichier | Fins concernées | Prompt |
|---|---|---|
| end-personne | person, twins_choir, morgue_named, campaign_registry, generations_legacy | Piano et quatuor à cordes, thème de l’acte joué lentement en majeur, fin ouverte. |
| end-pacte | companion, twins_inseparable, morgue_accomplice, farm_refuge, campaign_city | Guitare et violoncelle en dialogue, chaleur clandestine. |
| end-fuite | escape, twins_flight, morgue_revenants, farm_elise, generations_flight | Ostinato de piano qui s’éloigne, vent, dernière note suspendue. |
| end-arme | weapon, twins_conditioned, farm_beast, campaign_halden | Cordes graves martelées, synthétiseur froid, aucune résolution. |
| end-perte | collapse, release, twins_survivor, morgue_roof, farm_cemetery, campaign_l7, campaign_surgeon | Requiem instrumental minimal : un violon seul, puis le silence. |
| end-raid | raid, morgue_denounced, farm_gendarmes, campaign_valmy | Percussions sourdes lointaines, sirène suggérée par des cordes glissées. |
| end-recherche | research, twins_report, morgue_drawer, farm_transfer, campaign_asclepios | Arpèges de synthétiseur cliniques, propres, glacials. |

## 4. Stems et adaptation dynamique
Pour chaque thème d’acte, demander (ou reconstituer) 3 couches calées sur la même grille : base (nappe), pulsation (rythme cardiaque), tension (cordes). Le jeu pourrait monter la couche tension avec le stress du sujet et couper la pulsation pendant les sorties : à spécifier dans 07_AUDIO.md si la piste enregistrée est adoptée.

## 5. Mode Explicite
Aucune musique propre au Mode Explicite ; seule la couche facultative de sons organiques de 07_AUDIO.md s’applique, désactivée par défaut.

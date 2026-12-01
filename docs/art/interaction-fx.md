# Effets de mesure et de sortie

Le moniteur de la table NEX affiche douze emplacements. Chaque verrouillage manuel ou assisté remplit un emplacement à la hauteur du score enregistré. La dernière valeur reste lisible après rechargement.

Sur les six plans de sortie, un contour simple signale une hausse du bruit ou un pas bruyant, un contour double une hausse de l’alerte, et un pointillé sur la case du joueur une fouille réussie. Ces indications se cumulent et disparaissent à l’action suivante. Les jauges chiffrées et le journal du tour donnent le détail.

Ces effets procéduraux sont définis dans `src/interaction-fx.js` et `src/interaction-fx.css`. Le mode de mouvement réduit du jeu et la préférence du système donnent immédiatement leur forme fixe.

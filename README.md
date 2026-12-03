# En situation

Site d'entraînement pour les enseignants : on lit une situation de classe, on la voit en pixel art animé, on choisit sa réaction, puis la scène joue la conséquence et une correction détaillée s'affiche (valeurs en jeu, cadre réglementaire, actions immédiates et à moyen terme, acteurs, prévention).

Les situations s'inspirent des mises en situation de l'épreuve d'entretien des concours enseignants (rapports de jury) et de cas créés pour couvrir le quotidien de la classe (sécurité, santé, imprévus).

## Lancer le site

Aucune installation : ouvrir `index.html` dans un navigateur, ou publier le dépôt avec GitHub Pages (Settings > Pages > Deploy from a branch > `main` / racine).

## Organisation

```
index.html          page unique
css/style.css       styles
js/audio.js         sons 8 bits générés en code (Web Audio API)
js/engine.js        moteur de scène pixel art (décors, personnages, bulles, minuterie)
js/situations.js    catégories et banque de situations
js/app.js           écrans : accueil, situation, progression
```

## Ajouter une situation

Ajouter un objet dans `SITUATIONS` (fichier `js/situations.js`) avec :

- `id`, `cat` (identifiant de catégorie), `titre`, `tags`, `source`, `texte`
- `choix` : 4 réponses avec un verdict (`pertinent`, `acceptable`, `eviter`) et un retour court
- `grille` : valeurs, cadre, immédiat, moyen terme, acteurs, prévention
- `scene` : décor (`salle_info`, `salle_classe`) et position du professeur
- `intro(sc)` et `issues.A(sc)` à `issues.D(sc)` : le script de la scène et de chaque conséquence

La progression est enregistrée dans le navigateur (localStorage), sans compte.

## Son automatique

L'utilisateur ne règle que le bouton son. Le reste est piloté par les situations (`js/ambiance.js`) :

- Ambiances : `silence`, `chuchotement`, `calme`, `bavardage`, `agitation`, et l'enchaînement `silence_tendu` (silence net puis chuchotements). Dans un script de scène : `sc.ambiance('bavardage', 0)`.
- Après un choix, l'ambiance suit le verdict : pertinent → calme, acceptable → bavardage, à éviter → agitation. Pour une autre réaction, ajouter à la situation `ambiances: { A: 'silence_tendu', ... }`.
- L'ambiance baisse quand un personnage parle, et un peu pendant la lecture et le choix.
- En mode chrono, la tension sonore monte pendant les 15 dernières secondes.

## Cours et Sources

- `js/cours.js` : les 10 fiches de cours (de la plus simple à la plus précise) et la liste des textes officiels. Le contenu vient de `docs/veille-reglementaire.md` ; ce qui est encore en discussion va dans `enCours` (encadré « À vérifier »).
- `js/visuels.js` : les schémas en SVG (établissements, acteurs, punitions et sanctions).
- L'onglet Sources regroupe automatiquement les situations par source.

## Réponses, modes et confort (décembre 2026)

- `js/revisions-a.js`, `-b.js`, `-c.js` : réponses réécrites (quatre réponses proches qui ne diffèrent que par l'acteur, le moment, le circuit ou le geste), décors, et étapes « Et ensuite ? » (`suite`). `js/revisions-d.js` raccourcit les bonnes réponses pour qu'elles ne se repèrent pas à leur longueur. L'ordre des réponses est mélangé à chaque affichage.
- `js/situations-lot6.js` : catégorie « Déontologie de l'enseignant ».
- `js/situations-lot7.js` : 15 situations de vie scolaire tirées du rapport du jury CAPES externe SVT 2025 (reformulées).
- `js/flash.js` : questions flash « Qui contacter ? ».
- Mode oral de concours, filtre « J'enseigne », options de confort (animations, texte plus grand, sous-titres des sons) : dans `js/app.js`.
- Décors disponibles : salle_classe, salle_classe2, salle_classe3, salle_info, cuisine, salon, cdi, labo, atelier, refectoire, couloir, cour, infirmerie, bureau, salle_profs, gymnase, musee, entreprise.

## Interface « Devient prof » (2 décembre 2026)

- Bandeau « Devient prof », en-tête, menu, fil d'Ariane, réglages regroupés (son, animations, texte, sous-titres, chrono), pied de page avec la mention d'outil indépendant.
- Palette vérifiée (contraste d'au moins 4,5:1) et police libre Source Sans 3 hébergée dans `polices/` (licence SIL OFL).
- Accueil : reprise de l'entraînement avec progression, carnet d'erreurs, trois façons de s'entraîner, thèmes, page « Ce qui a changé ».
- `js/glossaire.js` : définitions des sigles au survol, au toucher ou au clavier.
- Impression des fiches de cours (une fiche ou toutes), avec une feuille de style d'impression.
- Accessibilité : lien d'évitement, focus visible, scènes doublées d'un texte pour les lecteurs d'écran, correction annoncée, réponses verrouillées après le choix.

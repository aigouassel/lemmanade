# Petit Lemme — description du produit

## En une phrase

Petit Lemme envoie chaque soir un quiz de trois courtes questions de mathématiques, de difficulté croissante (L1–L2, L3, M1). L'utilisateur y répond dans un carnet personnel, où un LLM corrige chaque réponse et propose des références en ligne.

## Utilisateur cible

Des personnes qui ont une formation en mathématiques (licence ou master) et veulent garder la main avec un exercice court chaque jour. Elles ne cherchent ni à apprendre depuis zéro ni à préparer un concours. Elles veulent de l'élégance, pas du calcul.

## Boucle principale

1. **Génération (chaque soir, à heure fixe)** : un job planifié demande à un LLM trois questions :
   - Q1 niveau L1–L2, Q2 niveau L3, Q3 niveau M1 ;
   - trois domaines différents, qui tournent d'un jour à l'autre (analyse réelle, algèbre linéaire, groupes, anneaux et corps, arithmétique, topologie, calcul différentiel, analyse complexe, mesure et intégration, analyse fonctionnelle, probabilités, combinatoire, géométrie, EDO, séries) ;
   - chaque question se résout en 2 à 10 minutes, a une réponse nette (un nombre, oui/non justifié, un contre-exemple) et de préférence une idée élégante ou un piège classique ;
   - aucune question déjà posée à cet utilisateur ;
   - le LLM refait chaque réponse pour la vérifier et remplace toute question douteuse.
2. **Références** : pour chaque question, 2 à 4 liens trouvés par une vraie recherche web, puis vérifiés. Au moins un porte sur le sujet en général (Wikipédia, cours, leçons d'agrégation), et si possible au moins un sur la question elle-même (exercice corrigé, Math StackExchange…). Aucune URL ne doit être inventée.
3. **Notification** : un push ou un message avec les énoncés et un lien vers la page du quiz. Les solutions sont placées plus bas, sous un séparateur.
4. **Réponse** : l'utilisateur écrit sa réponse dans la page du quiz. Le texte libre accepte le LaTeX, avec un aperçu rendu en direct.
5. **Correction** : sur demande, un LLM reçoit l'énoncé, la solution de référence et la réponse. Il renvoie un JSON `{statut: "juste"|"partiel"|"faux", verdict, correction}`. Une démarche différente de la référence est acceptée si elle est correcte, et le correcteur revérifie lui-même les calculs.
6. **Historique** : toutes les réponses et corrections sont conservées.

## Interface : « le carnet »

- **Quiz** (`/quiz`, lien « Les quiz » dans la barre ; anciennement « le registre ») : la liste chronologique des quiz, triable. Chaque ligne montre la date, les domaines, une pastille par question (✓ juste, ≈ partiel, ✗ faux, ? non corrigée, vide si pas de réponse) et un score sur 3 (partiel = 0,5). En haut, un bilan global : nombre de soirs, questions corrigées, justes, partielles.
- **Page d'un quiz** : pour chaque question, l'énoncé (KaTeX), une zone de réponse avec aperçu, les boutons « Faire corriger » et « Enregistrer », le bloc de correction et la solution de référence repliée, suivie de « Pour aller plus loin » (les références).
- **Identité visuelle** : une copie double à carreaux Seyès, avec la marge rouge, la réponse de l'élève à l'encre bleue et la correction au stylo rouge. Un thème sombre est prévu.

## Modèle de données

- `quiz/{id}` (id = `AAAA-MM-JJ`, ou `AAAA-MM-JJ-suffixe` s'il y a plusieurs quiz le même jour) : `{date, creeLe, test?, questions: [{domaine, niveau, enonce, reponse, explication, references: [{titre, url, source, portee: "sujet"|"question", note}]}]}`. Les champs de texte sont du texte brut avec du LaTeX entre `$…$`.
- `reponses/{quizId}-q{n}` : `{date, quiz, q, texte, statut?, verdict?, correction?, corrigeLe?, misAJour}`. Si le texte change, la correction précédente est invalidée.
- Le job de génération est idempotent : il ne réécrit jamais un quiz déjà créé et ne touche jamais aux réponses.

## Contraintes

- Tout est en français, et les formules en LaTeX.
- La justesse mathématique passe avant tout : mieux vaut une question simple et juste qu'une question brillante et fausse.
- On n'affiche jamais une URL qui n'a pas été vérifiée.
- L'expérience est pensée d'abord pour le mobile (lecture le soir).

## Hors périmètre (v1)

Comptes multiples ou aspects sociaux, classement, gamification poussée, choix de la difficulté, génération à la demande.

## Pistes v2

Répétition espacée des questions ratées, choix des domaines préférés, statistiques par domaine, export du carnet en PDF.

# Tuteur conversationnel

Travailler un exercice **en dialogue avec Claude** : l'étudiant cherche, écrit où il en est, pose ses
questions, et Claude le guide par des questions et des indices plutôt qu'en lui donnant la réponse. C'est
la piste la plus riche pour passer de l'évaluation à l'étude ([Idées](ideas.md#étudier)).

> **À construire.** Ce document décrit ce qui a été décidé le 16 décembre 2026.
>
> | | Où ça en est |
> | --- | --- |
> | Conception (ce document) | fait |
> | Le tuteur dans `@terramath/claude` : prompt | fait ([#89](https://github.com/aigouassel/terramath/issues/89)) |
> | La séance dans le domaine : règles, cas d'usage | fait ([#90](https://github.com/aigouassel/terramath/issues/90)) |
> | La base : séances, répliques, coût | fait ([#91](https://github.com/aigouassel/terramath/issues/91)) |
> | L'API et le contrat | à faire ([#92](https://github.com/aigouassel/terramath/issues/92)) |
> | Le fil de conversation dans le design system | à faire ([#93](https://github.com/aigouassel/terramath/issues/93)) |
> | La section « Travailler avec Claude » sur la page d'un exercice | à faire ([#94](https://github.com/aigouassel/terramath/issues/94)) |
> | Le quiz sans correction : l'énoncé et le corrigé, rien d'autre | à faire ([#95](https://github.com/aigouassel/terramath/issues/95)) |
> | Borner et montrer le coût d'une séance | plus tard ([#96](https://github.com/aigouassel/terramath/issues/96)) |
>
> Suivi : [#23](https://github.com/aigouassel/terramath/issues/23)

## Vocabulaire

| Terme | Sens |
| --- | --- |
| **Séance** | Une conversation entre un étudiant et Claude sur un exercice. Dans le code : `tutoring session`. |
| **Message** | Ce que l'étudiant écrit dans une séance : une tentative, une question, « je bloque ». |
| **Réplique** | Ce que Claude répond à un message. Un message et sa réplique forment un **tour**. |

## Ce qu'est une séance

- **Elle porte sur un exercice vérifié** de la banque. Un exercice `pending` ou refusé ne se travaille pas.
- **Elle appartient à l'étudiant** : personne d'autre ne la lit. Elle demande un compte et une
  [clé Anthropic](accounts.md#clé-api-anthropic-byok) ; chaque réplique est payée sur cette clé et comptée
  dans la [Consommation](quiz.md#consommation), où le tutorat a sa part.
- **La plus récente s'affiche.** Revenir sur l'exercice rouvre la dernière séance là où elle en était.
  « Recommencer » ouvre une nouvelle séance, vide ; les précédentes sont gardées, mais ne s'affichent pas.
- **Un tour à la fois** : tant que Claude rédige sa réplique, l'étudiant ne peut pas envoyer un autre
  message.

## Où elle se trouve

Sur la [page d'un exercice](exercises.md#la-page-dun-exercice), une section **« Travailler avec Claude »**,
entre l'énoncé et le corrigé :

- **Un étudiant connecté, avec sa clé**, voit le fil de la séance (vide au départ), un champ pour écrire
  (formules en LaTeX, avec aperçu) et une phrase qui dit que chaque réplique utilise sa clé.
- **Sans clé**, le champ est inactif, sous un bandeau qui mène à Paramètres › Compte.
- **Un visiteur** lit en une phrase ce qu'un compte et une clé permettent, avec « Se connecter ».

**C'est le seul endroit où Claude accompagne un exercice.** Un quiz n'affiche plus que les énoncés et leurs
corrigés ; on n'y répond plus et Claude n'y corrige plus rien. Le lien « Voir l'exercice » de chaque question
mène à sa page, où l'étudiant le travaille avec Claude. Le détail du quiz sans correction sera décrit dans
[Quiz](quiz.md) quand il sera construit.

**Pendant une réplique**, le fil montre « Claude réfléchit » ; la page redemande l'état de la séance toutes
les trois secondes, et le retrouve si l'étudiant revient plus tard. **Une réplique qui échoue** le dit (les
raisons d'une [génération](quiz.md#génération-dun-quiz) : clé refusée, crédit épuisé, Anthropic
indisponible…) et propose « Réessayer », qui renvoie le même message.

## Ce que fait le tuteur

### Ancré sur la solution de la banque

Le tuteur reçoit l'énoncé, la solution et l'explication de la banque, déjà vérifiées par une résolution
indépendante. Il s'en sert comme référence, pas comme seul chemin : une méthode différente et correcte de
l'étudiant est suivie, pas ramenée de force à celle de la banque. Il refait lui-même chaque calcul de
l'étudiant avant de dire qu'il est juste.

### Guider sans donner la réponse

- **Par paliers** : d'abord une question qui fait avancer (« que sais-tu d'un idéal premier ? »), puis un
  indice, puis un indice plus précis. Il ne donne jamais la solution complète.
- **Une erreur se montre, sans se corriger à la place de l'étudiant** : le tuteur dit où le raisonnement
  casse et pourquoi, puis laisse l'étudiant reprendre.
- **Une demande de rappel est toujours servie** : une définition, l'énoncé d'un théorème, un point du
  cours. Ce n'est pas la réponse, c'est ce qu'il faut pour la chercher.
- **Si l'étudiant demande la solution**, le tuteur le renvoie au corrigé de la page, replié juste en
  dessous. Le corrigé est déjà public ([Exercices](exercises.md#ce-quest-un-exercice)) : il n'y a pas de
  secret à garder, seulement une pédagogie à tenir.

L'app ne mesure pas la réussite de l'étudiant : une séance n'a ni note, ni statut « résolu ».

### Hors sujet

Ce qui n'a rien à voir avec l'exercice ni avec les mathématiques qu'il mobilise reçoit un refus **fixé par
l'app**, jamais rédigé par Claude : la réplique est enregistrée « hors sujet », sans texte, et la page
affiche le refus.

## Les approfondissements

Les [approfondissements](https://github.com/aigouassel/terramath/issues/15) prévoyaient un fil de questions
de suivi sous la correction d'une réponse de quiz. Le quiz ne corrigeant plus, ils n'ont plus de point de
départ : **le tuteur les remplace**. Poser une question de suivi sur un exercice, c'est le travailler avec
Claude sur sa page.

## Plus tard

- **Borner et montrer le coût d'une séance** : pour l'instant, une séance n'a aucune limite (ni nombre de
  messages, ni longueur, ni plafond de sortie), et son coût ne se lit que dans la Consommation. Les leviers
  (cache de prompt, profondeur, plafonds) et l'affichage du coût sous le fil sont un sujet à part.
- **Le streaming** : afficher la réplique au fur et à mesure qu'elle s'écrit. La séance commence comme le
  tirage, en tâche de fond avec un état redemandé ; le streaming demanderait un mécanisme nouveau dans l'API
  et le web.
- **Revoir ses anciennes séances** : elles sont gardées, seule la plus récente s'affiche.

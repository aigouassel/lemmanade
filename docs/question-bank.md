# Banque de questions

Une question n'appartient pas à un quiz : elle vit dans une **banque partagée par tous les utilisateurs**.
Un quiz n'est qu'une sélection de trois questions de la banque, une par niveau. Une question générée et
vérifiée une fois (et payée sur la clé de quelqu'un) peut ainsi servir à tous, autant de fois qu'elle est tirée.

> **À venir.** Il est décidé qu'une question devienne un **exercice**, public avec son corrigé : voir
> [Exercices](exercises.md). Ce document décrit le comportement actuel.

## Modèle de données

| Table           | Rôle                                                          | Clé                       |
| --------------- | ------------------------------------------------------------- | ------------------------- |
| `question`      | la banque : domaine, niveau, énoncé, solution, explication    | `id`                      |
| `reference`     | les lectures d'une question (2 à 4 liens)                     | `id` → `question_id`      |
| `quiz_question` | quelle question occupe quel emplacement d'un quiz             | `(quiz_id, position)`     |
| `answer`        | la réponse de l'utilisateur à un emplacement de son quiz      | `(quiz_id, position)`     |
| `question_notion` | les notions d'une question, une ou plusieurs ([notions](notions.md#modèle-de-données)) | `(question_id, notion_id)` |

- **Emplacement et niveau** : la position 1 est le niveau L1–L2, la 2 le L3, la 3 le M1.
- **Statut d'une question** (`question.status`) : voir [Le statut d'une question](#le-statut-dune-question).
- **Une question ne disparaît pas avec son quiz** : `quiz_question → question` est en `ON DELETE RESTRICT`.
- **Rien ne retient ce qu'un utilisateur a déjà rencontré** : la table `question_seen`, qui le faisait, a été
  retirée avec la règle « jamais deux fois la même question » (`packages/db/drizzle/0019_drop_question_seen.sql`).

Schéma : `packages/db/src/schema.ts`. Migration qui a introduit la banque en conservant toutes les données :
`packages/db/drizzle/0008_question_bank.sql`.

## Le statut d'une question

Une question n'est servie que si elle a été vérifiée. Son statut prend trois valeurs :

| Statut     | Ce que ça veut dire                                                                  |
| ---------- | ------------------------------------------------------------------------------------ |
| `pending`  | écrite, pas encore vérifiée par un second regard : elle n'est servie à personne       |
| `verified` | vérifiée : elle peut entrer dans un quiz                                              |
| `refused`  | le second regard n'est pas arrivé à la même réponse ; `refusal_reason` dit pourquoi   |

- **Ce qui écrit `verified`** : la génération d'un quiz et le [tirage d'un exercice](exercises.md#ce-que-fait-un-tirage)
  par l'API, dont chaque question passe la vérification à l'aveugle, et les questions écrites à la main
  (`db:seed-bank`).
- **Ce qui écrit `pending`, puis `verified` ou `refused`** : l'[atelier de questions](question-workshop.md),
  deux tâches Claude planifiées, l'une qui rédige, l'autre qui vérifie.
- **Ce qui écrit `pending` sans vérifier ensuite** : un tirage dont aucun brouillon n'a passé la vérification
  y laisse le dernier. C'est la tâche de vérification de l'atelier qui tranche.
- **`pending` est la valeur par défaut de la colonne** : une écriture qui oublie le statut donne une
  question que personne ne reçoit, jamais une question servie sans vérification. `addToBank`
  (`packages/db/src/quiz/bank.ts`) demande le statut à chaque appel.
- **Un motif de refus n'existe que sur une question refusée** (contrainte `question_refusal_reason_check`).
- **Seules les `verified` comptent** : la composition d'un quiz ne pioche que parmi elles, et le nombre de
  questions affiché sur la page d'une notion ne compte qu'elles.

## Composer un quiz

`POST /api/quizzes` (`composeQuiz`, `packages/domain/src/quiz/usecases/compose-quiz.ts` ; la transaction dans `QuizRepository.compose`) :

1. **Pour chaque niveau**, une question **vérifiée** de la banque, tirée au hasard : un hasard pur, sans
   préférence pour ce que l'utilisateur n'a pas encore rencontré. Une même question peut donc revenir d'un
   quiz à l'autre. Les trois domaines du quiz sont toujours différents. Parmi toutes les combinaisons possibles, on garde
   celles qui remplissent le plus de niveaux, puis on en tire une au hasard (`chooseBankSlots`).
2. **Quiz complet** : il est prêt tout de suite (`201`), sans appel à Claude. Coût : 0.
3. **Quiz incomplet** : il passe `generating` (`202`), ses questions de la banque déjà en place, et Claude
   génère **seulement les niveaux manquants**. Leurs domaines sont tirés **au hasard** parmi ceux qui ne sont
   pas déjà dans le quiz (`pickSlots`). Ce cas ne se produit que si un niveau n'a aucune question vérifiée.

### Ce que Claude évite d'écrire

Pour chaque niveau à générer, le rédacteur reçoit les énoncés que **la banque contient déjà** pour ce domaine
et ce niveau, les plus récents d'abord, 20 au plus (`AVOID_PER_SLOT`), quel que soit l'utilisateur : il n'écrit
ni l'un d'eux ni une variante proche. Les questions refusées n'y figurent pas (`statementsInBank`).

### Concurrence

- **Une composition à la fois par utilisateur** : un verrou de ligne (`SELECT … FOR UPDATE` sur
  `user_profile`) fait attendre le second de deux clics simultanés, qui voit alors le quiz du premier s'il
  est en génération.
- **Une génération à la fois** : l'index unique partiel `quiz_one_generating_per_user_idx` reste le dernier
  garde-fou.

## Quand une génération échoue

Les niveaux à générer tournent en parallèle, et **un échec n'arrête pas les autres**. Un problème de crédit
ou de réseau les fera échouer de toute façon ; une question qui ne passe pas la vérification à l'aveugle ne
dit rien des autres niveaux.

- Le quiz passe `failed`, avec la raison du **premier** échec.
- Les questions **terminées** rejoignent la banque : vérifiées et payées, elles serviront à un prochain quiz,
  le sien ou celui de quelqu'un d'autre. Elles ne sont pas placées dans le quiz échoué.

## Coût affiché

Une question de la banque est déjà payée : elle ne coûte rien au quiz qui la reprend. Le registre et la page
d'un quiz indiquent combien de ses questions viennent de la banque (`fromBank`) :

- **3 questions de la banque** : « 0,00 $US », « Quiz issu de la banque de questions ».
- **Quiz mixte** : le coût de ce qui a été généré, et « N question(s) issue(s) de la banque, sans coût ».

`fromBank` n'est pas stocké : une question tirée de la banque existait **avant** son quiz, une question
générée pour lui est créée **après** (`takenFromBank`, `packages/db/src/quiz/quiz-repository.ts`).

## Ne jamais perdre une question générée en dev

`main` est la source de la banque : la production et l'[atelier de questions](question-workshop.md) y écrivent
directement. Règle du projet : une session de développement qui a généré des questions en `dev` les copie
sur `main` avant sa fin. Dans l'autre sens, `dev` se remet à jour depuis `main` par une réinitialisation. Voir la section « Base de données » du [README de l'API](../apps/api/README.md#règle--rien-de-ce-qui-est-payé-en-dev-nest-perdu).

```sh
pnpm --filter @terramath/api db:migrate:main   # d'abord : toutes les migrations sur main
pnpm --filter @terramath/api db:copy-bank      # puis : questions + références, dev → main
```

## Tests

- `packages/domain/src/quiz/tests/composition.test.ts` : choix des emplacements (domaines distincts, maximum de niveaux, hasard).
- `apps/api/src/generation/generation.int.test.ts`, « composing a quiz from the bank » : quiz entièrement issu
  de la banque, quiz mixte, questions non vérifiées jamais servies, deux quiz de suite avec les mêmes
  questions, échecs.
- Les tests d'intégration tournent sur la branche `dev`, dont la banque contient de vraies questions :
  `hideBank` (`apps/api/test/db.ts`) les passe toutes en `refused` dans la transaction du test, qui est
  annulée, pour que la banque paraisse vide.

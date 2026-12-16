# Exercices

Une question de la banque n'est plus seulement une pièce de quiz : c'est un **exercice**, qu'on peut lire à
l'avance, avec son corrigé, comme sur une feuille de TD. Les exercices se trouvent là où on étudie (la page
d'une notion) et sur une page qui les rassemble tous, avec les quiz.

> **À construire.** Ce document décrit ce qui a été décidé le 16 décembre 2026 ; rien n'est en place. Les autres documents décrivent toujours le comportement actuel :
> ce qu'ils disent et qui changera est listé dans [Ce que ça change](#ce-que-ça-change).
>
> | | Où ça en est |
> | --- | --- |
> | Abandonner la règle « jamais deux fois la même question » | fait ([#80](https://github.com/aigouassel/terramath/issues/80)) |
> | La page d'un exercice | fait ([#81](https://github.com/aigouassel/terramath/issues/81)) |
> | La section « Exercices » de la page d'une notion | fait ([#82](https://github.com/aigouassel/terramath/issues/82)) |
> | La page Exercices : la banque et les quiz | fait ([#83](https://github.com/aigouassel/terramath/issues/83)) |
> | Tirer un exercice depuis une notion | à faire ([#84](https://github.com/aigouassel/terramath/issues/84)) |
> | Tirer un exercice depuis un domaine préféré | à faire ([#85](https://github.com/aigouassel/terramath/issues/85)) |
>
> Suivi : [#79](https://github.com/aigouassel/terramath/issues/79)

## Vocabulaire

| Terme | Sens |
| --- | --- |
| **Exercice** | Une question de la banque, vue par celui qui étudie : un énoncé et son corrigé, publics. C'est le mot de l'interface et de nos échanges ; `question` reste le nom dans le code et dans la base. |
| **Quiz** | Une sélection de trois exercices de la banque, auxquels on répond et que Claude corrige. Inchangé : voir [Quiz](quiz.md). |
| **Tirer un exercice** | Demander à Claude d'en **rédiger un nouveau**. Ce n'est pas piocher dans la banque : tous les exercices de la banque sont déjà visibles, il ne reste donc que la génération. |

## Ce qu'est un exercice

- **Il se lit à l'avance.** Son énoncé est public, et il peut revenir : dans un quiz, puis dans un autre.
- **Son corrigé est public aussi** : la solution de la banque s'affiche sur sa page, sans avoir à répondre.
- **Il touche une ou plusieurs notions.** C'est déjà le cas : la table `question_notion` relie une question à
  autant de notions qu'il faut ([modèle de données](notions.md#modèle-de-données)). Un même exercice apparaît
  donc sur la page de chacune de ses notions.
- **Seuls les exercices vérifiés se montrent**, partout : la règle du
  [statut d'une question](question-bank.md#le-statut-dune-question) ne change pas.
- **On n'y répond que dans un quiz.** Une réponse appartient à un quiz ; la page d'un exercice n'en prend pas,
  pour l'instant.

## Les pages

### La page d'un exercice

`/exercice/:questionId`, publique (`apps/web/src/pages/ExercisePage.tsx`). Sous un fil d'Ariane
« Domaines › son domaine › Exercice », elle affiche le titre « Exercice » avec les tags de son domaine et de
son niveau, puis trois parties : l'**énoncé**, le **corrigé** (la solution de la banque, dépliée d'emblée, et
ses lectures « Pour aller plus loin »), et ses **notions**, en liens vers leurs pages (une notion d'un autre
niveau ou d'un autre domaine le dit ; la partie disparaît pour un exercice sans notion). On n'y répond pas.

Elle lit `GET /api/exercises/:id`, sans compte (`Cache-Control: public, max-age=300`) :
`{ id, domain, level, statement, solution, explanation, references, notions: [{ slug, domain, level, title }] }`,
les notions triées par titre. `404 { "error": "exercise_not_found" }` pour une question inconnue, un
identifiant mal formé, ou une question qui n'est pas vérifiée : c'est `readExercise`
(`packages/domain/src/quiz/usecases/read-exercise.ts`) qui en décide, pas la requête.

On y arrive depuis la section « Exercices » de la page d'une notion ; la page Exercices, ci-dessous, y
mènera aussi.

### La section « Exercices » de la page d'une notion

La [page d'une notion](notions.md#la-page-notion) a une section « Exercices » : la liste des exercices
qui touchent la notion, chacun par son énoncé, dans un tableau comme celui de la bibliothèque, avec leur
décompte. Chaque ligne mène à la page de l'exercice. Le détail est décrit avec la page de la notion.

### La page Exercices

Publique : un visiteur et un étudiant connecté voient la même page (`apps/web/src/pages/ExercisesPage.tsx`),
sous le titre « Exercices » et le lien « Les exercices » du menu. Elle a **deux onglets, chacun à son
adresse** :

- **« Tous les exercices », à `/exercices`** : toute la banque, un énoncé par ligne (formules rendues), avec
  son domaine et son niveau ; la ligne mène à la page de l'exercice. Une colonne de filtres, comme dans la
  [bibliothèque](notions.md#la-bibliothèque) : une recherche dans les énoncés (sans tenir compte des accents
  ni des majuscules), les niveaux, les domaines, chaque option avec ce qu'elle donnerait. Les filtres vivent
  dans l'adresse (`?q=…&niveau=…&domaine=…`) ; ce qu'elle ne dit pas part du niveau et des domaines préférés
  de l'étudiant, qu'« Revenir à mes filtres » rétablit. Le tableau montre 30 exercices, puis 30 de plus à la
  demande.
- **« Mes quiz », à `/quiz`** : la liste des quiz et « Nouveau quiz » ([Quiz](quiz.md#les-pages)). Un visiteur
  y lit ce qu'est un quiz, avec « Créer un compte » et « Essayer en mode découverte ».

La banque vient de `GET /api/exercises`, sans compte (`Cache-Control: public, max-age=300`) :
`{ exercises: [{ id, domain, level, statement }] }`, les questions vérifiées seulement, par niveau, puis par
domaine, puis de la plus ancienne à la plus récente. La liste arrive entière et le navigateur la filtre
(`apps/web/src/exercises/bank.ts`), comme la bibliothèque : la banque compte quelques centaines d'énoncés
courts. Une pagination côté serveur deviendra nécessaire si elle grandit beaucoup.

## Tirer un exercice

Tirer, c'est faire rédiger un nouvel exercice par Claude. Cela coûte une génération, sur la
[clé Anthropic](accounts.md#clé-api-anthropic-byok) de l'étudiant : il faut donc un compte et une clé.

- **Depuis la page d'une notion** : l'exercice porte sur cette notion, dans son domaine et à son niveau.
- **Depuis la page d'un domaine**, si et seulement si l'étudiant est connecté, que le domaine est dans ses
  [domaines préférés](domain-focus.md), et que le niveau de ce domaine est défini. Claude choisit alors la ou
  les notions de l'exercice dans le programme de ce niveau.
- **Nulle part ailleurs.**

L'étudiant attend la génération **et** la vérification : un exercice tiré n'apparaît, pour lui comme pour les
autres, qu'une fois vérifié. Une fois vérifié, il rejoint la banque et sert à tout le monde.

## Les quiz

Ils gardent leur fonctionnement, pour le visiteur (mode découverte) comme pour l'étudiant connecté. Une seule
règle a sauté : **« jamais deux fois la même question »**, abandonnée pour tous. Un quiz se compose à partir
des exercices vérifiés de la banque, par un hasard pur, qu'ils aient déjà été rencontrés ou non
([Composer un quiz](question-bank.md#composer-un-quiz)).

Une seconde règle a sauté avec la page d'un exercice : **« pas de solution avant une réponse »**. Dans un
quiz comme en mode découverte, la solution arrive avec l'énoncé et s'affiche repliée ; répondre d'abord est
le choix de celui qui étudie ([Quiz](quiz.md#les-pages), [Mode découverte](discovery-mode.md#la-solution-nattend-plus-de-réponse)).

Le [quiz sur mesure](https://github.com/aigouassel/terramath/issues/66) reste prévu, après les exercices :
ils en sont le prérequis.

## Ce que ça change

Ce que les autres documents décrivent aujourd'hui, et qui devra changer quand ces décisions seront en place :

| Aujourd'hui | Où c'est écrit | Ce qui est décidé |
| --- | --- | --- |
| Une question générée par Claude n'a pas de notion | [État actuel des notions](notions.md#état-actuel) | Un exercice tiré naît avec ses notions |
| La génération en tâche de fond (statut, échec, « une à la fois ») est portée par le quiz | [Génération d'un quiz](quiz.md#génération-dun-quiz) | Tirer un exercice seul demande ce mécanisme hors d'un quiz |

## À préciser

Ce qui n'a pas été tranché, et le sera au moment de construire ; chaque point est repris dans son issue :

- **L'attente d'un tirage** : ce que voit l'étudiant pendant la génération et la vérification, ce qui se passe
  en cas d'échec ou de refus, et le coût affiché. La génération d'un quiz vérifie déjà chaque question à
  l'aveugle avant de l'écrire `verified` ; un tirage peut suivre le même chemin.
- **Le [quiz du mode focus](https://github.com/aigouassel/terramath/issues/71)** : sa place à côté du tirage
  depuis la page d'un domaine préféré.

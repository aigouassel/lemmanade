# Atelier de questions

Deux tâches Claude planifiées alimentent la [banque de questions](question-bank.md) sans passer par une clé
d'API : l'une **rédige**, l'autre **vérifie**. Elles ne touchent jamais à la base : elles appellent une
fonction Neon, `bank`, qui applique les règles et écrit. Une question n'est servie dans un quiz qu'une fois
vérifiée ([statut d'une question](question-bank.md#le-statut-dune-question)).

```
Tâche « rédaction »                    Tâche « vérification »
  GET  /brief                            GET  /pending
  POST /questions      → pending         POST /pending/:id/answer   → la solution, et un jeton
                                         POST /pending/:id/verdict  → verified, ou refused
                 └──────── fonction Neon `bank` ────────┘
```

La fonction ne génère rien et n'appelle pas Claude : tout le jugement (rédiger, résoudre, comparer) est dans
les tâches, toutes les règles mécaniques dans la fonction. Son code et son déploiement :
[apps/functions](../apps/functions/README.md). La même fonction, avec les mêmes clés, sert aussi
l'[atelier de fiches](sheet-workshop.md) et l'[atelier d'avancement](progress-workshop.md).

## Qui appelle

Chaque tâche a sa clé, envoyée en `Authorization: Bearer …`, et chaque clé a un rôle :

| Clé | Routes | Ce qu'elle ne peut pas faire |
| --- | --- | --- |
| rédaction (`WRITER_KEY`) | `/brief`, `/questions` | vérifier : elle ne valide pas ses propres questions |
| vérification (`VERIFIER_KEY`) | `/pending…` | déposer une question |

Sans clé, ou avec une clé inconnue : `401 unauthorized`. Avec la clé de l'autre rôle : `403 wrong_role`.

## Rédiger

### `GET /brief`

Ce que la tâche lit avant d'écrire :

- **`coverage`** : pour chaque case du programme, le nombre de questions vérifiées et en attente. Une case
  est un niveau d'un domaine **qui a au moins une notion** : l'analyse fonctionnelle n'en a pas en L1–L2.
- **`thinnest`** : les six cases les moins fournies, vides d'abord. C'est pour elles qu'il faut écrire.
- **`notions`** : les notions de ces cases, celles sans aucune question d'abord.
- **`statements`** : tous les énoncés déjà présents dans ces cases, quel que soit leur statut.
- **`refusals`** : les 10 derniers refus de ces cases, les plus récents d'abord, chacun avec sa case, son énoncé,
  ses notions et le motif de la tâche de vérification. Une question refusée n'est jamais réécrite : son motif
  sert de leçon pour la case, pour ne pas refaire la même erreur (un exercice trop élémentaire pour son niveau,
  un calcul faux dans l'explication).

Le doublon **de sens** se traite ici : c'est la tâche qui juge, à partir de ces énoncés, qu'elle n'écrit pas
la même question avec d'autres mots. La fonction ne sait reconnaître qu'un doublon exact.

### `POST /questions`

Un lot de 1 à 6 questions : `{ "questions": [ … ] }`. Chaque question a un niveau, un domaine, un énoncé, une
solution, une explication, 1 à 4 références et au moins une notion (son slug). Un corps qui ne respecte pas
ce format est refusé en bloc (`400 invalid_body`).

Sinon **chaque question est jugée seule** : une question refusée ne fait pas perdre les autres. La réponse
donne un résultat par question, dans l'ordre d'envoi : `{ "accepted": true, "id": … }`, ou
`{ "accepted": false, "reason": …, "detail": … }` avec l'une de ces raisons :

| Raison | Ce que ça veut dire |
| --- | --- |
| `duplicate` | même niveau, même domaine et même énoncé qu'une question de la banque, ou du lot |
| `unknown_notion` | un des slugs ne désigne aucune notion (`detail` : le slug) |
| `broken_reference` | un des liens ne répond pas (`detail` : l'URL), voir ci-dessous |

**Un lien répond** quand il est en https et qu'il renvoie un succès (2xx), redirections suivies, en 15 secondes
au plus. Une réponse qui peut n'être que passagère (pas de réponse du tout, une erreur du serveur 5xx, un 429
« trop de requêtes ») a droit à un second essai une seconde plus tard ; toute autre réponse est définitive, à
commencer par un 404 : le site existe peut-être, mais le document n'est plus à cette adresse. Une page qui
réclame une vérification anti-robot (Cloudflare) ne répond donc pas : la tâche de rédaction préfère les sites
qui se laissent lire sans obstacle. C'est la même règle pour `db:seed-bank` (`urlLoads`, dans
`packages/db/src/quiz/url-loads.ts`).

Les questions acceptées entrent dans la banque en `pending`, avec leurs références et leurs notions, en une
seule transaction. La tâche lit les refus, corrige et renvoie : un énoncé déjà accepté serait un doublon, donc
renvoyer le même lot ne crée rien en double.

## Vérifier, à l'aveugle

La tâche de vérification ne voit pas la solution avant d'avoir répondu. C'est la fonction qui le garantit,
pas son prompt :

1. **`GET /pending`** : les questions en attente, les plus anciennes d'abord, **sans leur solution**.
2. **`POST /pending/:id/answer`** avec `{ "answer": … }` : la tâche dépose sa propre réponse. En échange,
   elle reçoit la solution de référence, l'explication, et un **jeton** propre à cette question.
3. **`POST /pending/:id/verdict`** avec le jeton : `{ "agrees": true, "ticket": … }` rend la question
   `verified` ; `{ "agrees": false, "ticket": …, "reason": … }` la rend `refused`, et le motif est gardé.
   Chaque verdict entre dans l'historique de la question (`question_verification`,
   [le statut d'une question](question-bank.md#le-statut-dune-question)).

- **Le jeton** est une signature (HMAC) de l'identifiant de la question et de son niveau, faite avec un secret
  que seule la fonction connaît. Sans lui, pas de verdict (`403 invalid_ticket`) : on ne juge pas une
  question sans y avoir d'abord répondu. Une question [reclassée](#refusée-pour-son-niveau) change de
  niveau, donc de jeton : il faut y répondre à nouveau.
- **La réponse de la tâche n'est pas conservée.** Seul le motif d'un refus l'est.
- **Une question se règle une fois** : `verified` ou `refused`, elle n'est plus en attente
  (`404 question_not_pending`).
- **Une question refusée reste dans la banque**, jamais servie. Son énoncé compte toujours comme connu : elle
  n'est pas réécrite à l'identique. Son motif est donné à la tâche de rédaction par le brief (`refusals`).

## Refusée pour son niveau

Une question juste, mais d'un autre niveau que celui qu'elle annonce, n'est pas perdue : elle est reclassée,
puis vérifiée à nouveau.

- **Le motif a une forme exacte** : `BAD_LEVEL: <niveau>`, par exemple `BAD_LEVEL: L1-L2`, où le niveau est
  celui auquel la question appartient (`L1-L2`, `L3`, `M1` ou `M2`). La tâche de vérification ne l'écrit que
  si le niveau est le seul défaut ; une erreur de mathématiques donne un motif ordinaire.
- **Un motif qui commence par `BAD_LEVEL` sans cette forme est refusé** (`400 invalid_body`) : une faute de
  frappe ne doit pas faire manquer le reclassement. La règle vit dans `BadLevelReason`
  (`packages/domain/src/quiz/value-objects/`).
- **Le reclassement** (`relevelQuestions`, `packages/domain/src/quiz/usecases/relevel-questions.ts`) prend
  chaque question `refused` dont le dernier refus est un `BAD_LEVEL`, la place au niveau nommé, et la remet
  en `pending`. Le refus reste dans l'historique (`question_verification`) ; la question n'a plus de motif
  courant, et la tâche de vérification la revoit à son nouveau niveau.
- **Une question ne se reclasse qu'une fois.** Elle reste refusée si elle a déjà un `BAD_LEVEL` plus ancien
  dans son historique, si le motif nomme le niveau qu'elle a déjà, ou si la case visée contient déjà le même
  énoncé.
- **C'est l'API qui le lance**, dans son propre processus : au démarrage, puis toutes les 5 minutes
  ([apps/api](../apps/api/README.md#tâches-de-fond)). Sur Render, le service s'endort quand personne ne
  l'appelle : le reclassement attend alors son réveil, ce qui ne perd rien.

## Les tâches

Deux tâches planifiées de Claude Code. Leur prompt est versionné dans
[`apps/functions/prompts/`](../apps/functions/README.md#les-prompts-des-tâches).

| Tâche | Prompt | Déclencheur | Modèle | Environnement cloud |
| --- | --- | --- | --- | --- |
| « TerraMath : rédaction de questions » | `question-writer.md` | toutes les 3 heures | Fable 5.2 | le sien, ouvert au web pour lire les références ; la clé de rédaction est dans le prompt |
| « TerraMath : vérification des questions » | `question-verifier.md` | toutes les 3 heures | Fable 5.2 | « TerraMath bank » |

- **La rédaction** écrit au plus 3 questions par passage, chacune pour une case différente de `thinnest`.
- **La vérification** traite au plus 6 questions par passage, les plus anciennes d'abord ; le reste attend le
  passage suivant.

## Où est le code

| Quoi | Où |
| --- | --- |
| Les règles : le brief, le dépôt, la vérification à l'aveugle, le reclassement | `packages/domain/src/quiz/usecases/` (`write-brief.ts`, `submit-questions.ts`, `verify-question.ts`, `relevel-questions.ts`) |
| Le port vers la base, et son implémentation | `WorkshopRepository` (`packages/domain`), `DrizzleWorkshopRepository` (`packages/db/src/quiz/`) |
| Le contrat : corps des requêtes, codes d'erreur | `packages/sdk/src/workshop.ts` |
| Les routes, les jetons | `apps/functions/src/questions/` ; les clés : `apps/functions/src/auth.ts` |
| Le lancement du reclassement, toutes les 5 minutes | `apps/api/src/workshop/relevel-job.ts` |
| Les derniers refus, en lecture seule | `scripts/src/workshop/refused-questions.ts` ([scripts](../scripts/README.md#les-refus-des-ateliers)) |

## Tests

- `packages/domain/src/quiz/tests/workshop.test.ts` : les règles, sur une banque en mémoire.
- `apps/functions/src/app.test.ts` : les rôles, hors base.
- `apps/functions/src/questions/questions.test.ts` : les routes, hors base.
- `apps/functions/src/questions/questions.int.test.ts` : le parcours complet contre la branche `dev`, dans une transaction annulée, reclassement compris.
- `apps/api/src/workshop/relevel-job.test.ts` : le rythme du reclassement (au démarrage, puis à intervalle, sans chevauchement).

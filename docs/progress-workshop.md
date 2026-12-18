# Atelier d'avancement

Une tâche Claude planifiée dit où en est la banque, **notion par notion** :

- l'état de chaque fiche (cours et méthode) ;
- le nombre d'exercices qui touchent la notion, par statut.

Elle lit ces chiffres dans la fonction Neon `bank`, celle des ateliers de [questions](question-workshop.md) et de [fiches](sheet-workshop.md), et les rend dans un **Claude Doc**, qu'elle réécrit à chaque passage. Elle n'écrit rien dans la banque : la route est en lecture seule.

```
Tâche « avancement »
  GET /progress      → l'avancement de chaque notion, par domaine
         └──── fonction Neon `bank` ────┘
                     ↓
       Claude Doc « TerraMath — Avancement de la banque »
```

## Qui appelle

Pas de clé à part : la route se lit avec **la clé de rédaction ou celle de vérification** (`WRITER_KEY`, `VERIFIER_KEY`), les mêmes que celles des deux autres ateliers ([Qui appelle](question-workshop.md#qui-appelle)). Sans clé, ou avec une clé inconnue : `401 unauthorized`.

## `GET /progress`

```json
{
  "current": "real-analysis",
  "total": { "notions": 418, "covered": 120, "sheets": { … }, "exercises": { … }, "withoutExercise": 300 },
  "domains": [
    {
      "domain": "real-analysis",
      "summary": { … },
      "notions": [
        {
          "slug": "limit", "title": "Limite d'une suite", "level": "L1-L2", "domain": "real-analysis",
          "sheets": { "course": "verified", "method": "pending" },
          "exercises": { "verified": 3, "pending": 1, "refused": 0 }
        }
      ]
    }
  ]
}
```

- **`sheets`** donne chaque type de fiche, tous présents : `verified`, `pending`, `refused` ([le statut d'une fiche](sheet-workshop.md#le-statut-dune-fiche)), ou `missing` quand aucune n'a été écrite.
- **`exercises`** compte les questions de la banque reliées à la notion (`question_notion`), à chaque statut ([le statut d'une question](question-bank.md#le-statut-dune-question)). Une question qui touche deux notions compte pour chacune d'elles. Seuls les exercices vérifiés sont servis.
- **`summary`** (par domaine) et **`total`** (sur tout le graphe) additionnent ces chiffres :
  - `notions` : combien il y en a ;
  - `covered` : combien ont toutes leurs fiches vérifiées ;
  - `sheets` : combien de fiches à chaque état, `missing` compris ;
  - `exercises` : combien d'exercices à chaque statut ;
  - `withoutExercise` : combien de notions n'ont aucun exercice vérifié.
- **`current`** est le domaine que couvre l'atelier de fiches, celui que donne son brief ([`GET /sheets/brief`](sheet-workshop.md#get-sheetsbrief)) : le premier, dans l'ordre de l'atelier, où il manque encore une fiche. `null` quand toutes les notions ont leurs fiches.
- **L'ordre** : les domaines dans l'ordre de l'atelier de fiches, sans ceux qui n'ont aucune notion ; dans un domaine, les notions par niveau, puis par titre.

Toutes les notions du graphe sont dans la réponse, une fois chacune.

## La tâche

Une tâche planifiée de Claude (Cowork), avec le connecteur Claude Docs. Son prompt, à coller tel quel en remplaçant l'URL et la clé :

> Tu rends l'avancement de la banque de TerraMath dans un Claude Doc.
>
> 1. Appelle `GET <URL de la fonction bank>/progress` avec l'en-tête `Authorization: Bearer <clé de vérification>`. Tu ne fais aucun autre appel à cette fonction.
> 2. Ouvre le Claude Doc intitulé « TerraMath — Avancement de la banque ». S'il n'existe pas, crée-le. Remplace tout son contenu, en français :
>    - la date du passage ;
>    - **Vue d'ensemble** : les chiffres de `total`, et le domaine en cours (`current`) ;
>    - **Par domaine** : un tableau, une ligne par domaine dans l'ordre reçu, avec les notions, les notions couvertes, les fiches vérifiées, en attente, refusées et manquantes, les exercices vérifiés, en attente et refusés, et les notions sans exercice vérifié ;
>    - **Par notion** : pour chaque domaine, un tableau avec le titre de la notion, son niveau, l'état du cours, l'état de la méthode, et ses exercices « vérifiés / en attente / refusés ». Écris les états en français : vérifiée, en attente, refusée, manquante.
> 3. N'invente aucun chiffre : si l'appel échoue, écris seulement dans le doc la date, le code d'erreur et le corps de la réponse.

Les noms des domaines sont les clés anglaises (`real-analysis`) : la tâche les traduit. Les libellés de l'app sont dans `apps/web/src/i18n/labels.ts` (`DOMAIN_LABELS`).

L'hôte de la fonction doit être dans les domaines autorisés du compte, comme pour les autres tâches ([apps/functions](../apps/functions/README.md#déployer)).

## Où est le code

| Quoi | Où |
| --- | --- |
| La règle : les états, les totaux, l'ordre, le domaine en cours | `packages/domain/src/study/usecases/report-progress.ts` |
| Le port vers la base, et son implémentation | `ProgressRepository` (`packages/domain`), `DrizzleProgressRepository` (`packages/db/src/study/`) |
| La route | `apps/functions/src/progress/` ; les clés : `apps/functions/src/auth.ts` |

## Tests

- `packages/domain/src/study/tests/progress.test.ts` : la règle, sur une banque en mémoire.
- `apps/functions/src/app.test.ts` : les deux clés lisent la route, aucune autre.
- `apps/functions/src/progress/progress.int.test.ts` : la lecture contre la branche `dev`, dans une transaction annulée.

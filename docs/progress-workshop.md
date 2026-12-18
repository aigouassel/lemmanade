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

Une tâche planifiée de Claude Code, « TerraMath : avancement de la banque », réglée comme celles des deux autres ateliers :

| Réglage | Valeur |
| --- | --- |
| Modèle | Opus 5.5 |
| Déclencheur | tous les jours à 7 h 55, heure de Paris |
| Dépôt | aucun |
| Environnement cloud | Default |
| Connecteurs | Claude Docs seulement |

Son prompt vit dans la tâche, avec la clé de vérification : il n'est pas copié ici. Il fait trois choses :

1. Il lit `GET /progress`, sa seule route, et réessaie une fois après une minute si l'appel échoue.
2. Il réécrit le Claude Doc « TerraMath — Avancement de la banque » (il le crée s'il n'existe pas), en français :
   - la date du passage et une vue d'ensemble (`total`, `current`) ;
   - un tableau par domaine ;
   - puis, pour chaque domaine, un tableau de ses notions (cours, méthode, exercices).

   Les noms des domaines sont traduits avec les libellés de l'app (`DOMAIN_LABELS`, `apps/web/src/i18n/labels.ts`).
3. Il n'invente aucun chiffre. Si l'appel échoue encore, le doc ne donne que la date et l'erreur.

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

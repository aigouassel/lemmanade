# Atelier d'avancement

Deux tâches Claude planifiées disent où en est la banque, **niveau par niveau**, et dans chaque niveau **domaine par domaine** :

- **les fiches** : combien de fiches de cours manquent, combien sont refusées, combien attendent leur vérification ;
- **les exercices** : combien sont vérifiés, en attente, refusés.

Elles lisent ces chiffres dans la fonction Neon `bank`, celle des ateliers de [questions](question-workshop.md) et de [fiches](sheet-workshop.md), et les rendent **dans leur propre session** : le rapport est la réponse finale, sans document externe. Elles n'écrivent rien dans la banque : la route est en lecture seule.

```
Tâches « avancement des fiches » et « avancement des exercices »
  GET /progress      → l'avancement par niveau, puis par domaine
         └──── fonction Neon `bank` ────┘
                     ↓
       le rapport, réponse finale de la session
```

## Qui appelle

Pas de clé à part : la route se lit avec **la clé de rédaction ou celle de vérification** (`WRITER_KEY`, `VERIFIER_KEY`), les mêmes que celles des deux autres ateliers ([Qui appelle](question-workshop.md#qui-appelle)). Sans clé, ou avec une clé inconnue : `401 unauthorized`.

## `GET /progress`

```json
{
  "current": "series",
  "levels": [
    {
      "level": "L1-L2",
      "domains": [
        { "domain": "real-analysis", "notions": 23, "courses": { "missing": 0, "refused": 0, "unverified": 0 }, "exercises": { "pending": 0, "verified": 17, "refused": 0 } }
      ]
    }
  ]
}
```

- **`levels`** : les niveaux dans l'ordre du cursus, sans ceux qui n'ont aucune notion. Dans chacun, les domaines qui y ont au moins une notion, dans l'ordre de l'atelier de fiches : un domaine qui couvre deux niveaux apparaît dans les deux.
- **`notions`** : combien de notions ce domaine a à ce niveau.
- **`courses`** ne compte que les **fiches de cours** : l'atelier écrit le cours et la méthode d'une notion ensemble, la méthode suit donc le cours.
  - `missing` : les cours jamais écrits ;
  - `refused` : les cours écrits puis refusés, que l'atelier réécrit ([le statut d'une fiche](sheet-workshop.md#le-statut-dune-fiche)) ;
  - `unverified` : les cours écrits qui attendent leur vérification. Ni les cours manquants ni les refusés n'y sont comptés : les trois nombres ne se recoupent pas.
- **`exercises`** : les exercices de ce niveau et de ce domaine, par statut : `pending` (en attente de leur vérification), `verified` (servis par l'app), `refused`. Ils sont comptés par le niveau et le domaine de la question ([le statut d'une question](question-bank.md#le-statut-dune-question)), pas par ses notions : un exercice compte une seule fois.
- **`current`** est le domaine que couvre l'atelier de fiches, celui que donne son brief ([`GET /sheets/brief`](sheet-workshop.md#get-sheetsbrief)) : le premier, dans l'ordre de l'atelier, où il manque encore une fiche. `null` quand toutes les notions ont leurs fiches.

## Les tâches

Deux tâches planifiées de Claude Code, « TerraMath : avancement des fiches » et « TerraMath : avancement des exercices ». Elles ont les mêmes réglages et le même prompt, à son rendu près. Chaque passage est une session, que l'on ouvre depuis l'historique de la tâche : le rapport y est la dernière réponse.

| Réglage | Valeur |
| --- | --- |
| Modèle | Sonnet 5.5, effort moyen |
| Déclencheur | tous les jours à 7 h 55, heure de Paris |
| Dépôt | aucun |
| Environnement cloud | « TerraMath - private » : accès réseau limité à l'hôte de la fonction, sans gestionnaire de paquets ; la clé de vérification dans sa variable `TERRAMATH_VERIFIER_KEY` |
| Connecteurs | aucun |

Leur prompt est versionné dans [`apps/functions/prompts/`](../apps/functions/README.md#les-prompts-des-tâches) (`sheet-progress.md`, `exercise-progress.md`). Il ne contient pas la clé : il lit `$TERRAMATH_VERIFIER_KEY`, une variable de l'environnement, partagé avec les autres ateliers ([apps/functions](../apps/functions/README.md#déployer)). Changer le prompt ne touche donc pas à la clé. Il fait trois choses :

1. Il lit `GET /progress`, sa seule route, et réessaie une fois après une minute si l'appel échoue.
2. Il construit le rapport avec Python à partir de la réponse, pour qu'aucun chiffre ne soit recopié à la main, et le donne en réponse finale, en Markdown et en français :
   - la date du passage ; pour les fiches, aussi le domaine en cours (`current`) ;
   - une section par niveau, et dans chacune un tableau, une ligne par domaine :
     - **fiches** : fiches de cours manquantes (`courses.missing`), refusées (`courses.refused`), non vérifiées (`courses.unverified`) ;
     - **exercices** : vérifiés (`exercises.verified`), en attente (`exercises.pending`), refusés (`exercises.refused`).

   Les noms des domaines sont traduits par une liste écrite dans le prompt.
3. Il n'invente aucun chiffre. Si l'appel échoue encore, la réponse ne donne que la date et l'erreur.

L'environnement « Default » refuse l'hôte de la fonction (`connect_rejected, HTTP 403`) : la tâche a besoin du sien. Le connecteur Claude Docs ne se charge pas dans une tâche planifiée de Claude Code, d'où un rapport dans la session.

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

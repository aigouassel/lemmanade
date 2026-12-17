# @terramath/scripts

Les scripts d'outillage du dépôt : ils ne font partie ni de l'app ni d'un package.

```
src/check-css-vars.ts               échoue si une var(--…) n'est définie nulle part, dans le src/ de chaque workspace qui a du CSS
src/sample-titles.ts                affiche des titres tirés de faker, pour juger ses listes de mots
src/workshop/refused-sheets.ts      les dernières fiches refusées par l'atelier de fiches
src/workshop/refused-questions.ts   les dernières questions refusées par l'atelier de questions
src/workshop/report.ts              ce que partagent ces deux rapports : branche, transaction en lecture seule, affichage
```

| Commande (racine)                                    | Script du workspace                                                  |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| `pnpm check:css-vars`                                | `check:css-vars`, lancé aussi par la CI (`.github/workflows/ci.yml`) |
| `pnpm sample-titles`                                 | `sample-titles`                                                      |
| `pnpm refused-sheets`, `pnpm refused-sheets:main`    | `refused-sheets`, `refused-sheets:main`                              |
| `pnpm refused-questions`, `pnpm refused-questions:main` | `refused-questions`, `refused-questions:main`                     |

Pas d'étape de build. Les scripts autonomes passent par Node, qui exécute le TypeScript directement
(`node src/<script>.ts`) : leur code s'en tient à la syntaxe qu'il sait effacer (pas d'`enum`, pas de `namespace`). Ceux
qui importent `@terramath/db` passent par `tsx` : ses repositories déclarent leurs champs dans le constructeur
(`private readonly db`), ce que Node ne sait pas effacer. `pnpm typecheck` vérifie ce workspace comme les autres.

## Les refus des ateliers

Deux rapports donnent le nombre de fiches ou de questions par statut, puis les derniers refus, les plus récents
d'abord, avec leurs notions et le motif complet :

```zsh
pnpm refused-sheets:main                 # fiches, sur main
pnpm refused-questions:main --limit 5    # questions, sur main, les 5 dernières
```

- **`main` est la branche à lire** : c'est là qu'écrivent les ateliers. Sans `:main`, le rapport lit `dev`, qui
  n'en a qu'une copie en retard.
- **Les URL viennent de `apps/api/.env`** : `DATABASE_URL` pour `dev`, `MAIN_DATABASE_URL` pour `main`.
- **Par les repositories de l'atelier** : `countByStatus` et `refused` de `DrizzleWorkshopRepository` et
  `DrizzleSheetWorkshopRepository` (`packages/db`), dans une transaction `read only` : Postgres y refuse toute
  écriture, même sur `main`.
- **`--limit n`** : le nombre de refus affichés, 20 par défaut.
- **Ce qui n'y figure pas** : un dépôt rejeté à l'envoi (`invalid_body`, `backlog_full`) n'est enregistré nulle
  part. Une fiche refusée puis réécrite repasse en `pending` et perd son motif : le rapport montre les fiches
  refusées aujourd'hui, pas tous les refus passés. Une question n'a pas de date de verdict : les questions sont
  rangées par date d'écriture.

Le comportement des ateliers : [atelier de fiches](../docs/sheet-workshop.md),
[atelier de questions](../docs/question-workshop.md).

Le script shell qui décide de republier le Storybook n'est pas ici : il sert un seul workflow et vit à côté de lui,
`.github/workflows/storybook-changes.sh` ([Déploiement](../docs/deployment.md)).

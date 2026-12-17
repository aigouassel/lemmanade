# @terramath/scripts

Les scripts d'outillage du dépôt : ils ne font partie ni de l'app ni d'un package, et se lancent depuis la racine.

```
src/check-css-vars.ts   échoue si une var(--…) n'est définie nulle part, dans le src/ de chaque workspace qui a du CSS
src/sample-titles.ts    affiche des titres tirés de faker, pour juger ses listes de mots
```

| Commande (racine)     | Script du workspace                                                  |
| --------------------- | -------------------------------------------------------------------- |
| `pnpm check:css-vars` | `check:css-vars`, lancé aussi par la CI (`.github/workflows/ci.yml`) |
| `pnpm sample-titles`  | `sample-titles`                                                      |

Node exécute le TypeScript directement (`node src/<script>.ts`), sans étape de build : le code s'en tient à la syntaxe
qu'il sait effacer (pas d'`enum`, pas de `namespace`). `pnpm typecheck` vérifie ce workspace comme les autres.

Le script shell qui décide de republier le Storybook n'est pas ici : il sert un seul workflow et vit à côté de lui,
`.github/workflows/storybook-changes.sh` ([Déploiement](../docs/deployment.md)).

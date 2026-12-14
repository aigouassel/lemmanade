# @lemmanade/shared

Le **contrat** entre le front et l'API : tout ce qui traverse le réseau (corps de requête, réponse, codes
d'erreur) est un schéma [Zod](https://zod.dev) de ce package, avec le type qui en est déduit.

- Un fichier par sujet dans `src/` : `quiz.ts`, `notion.ts`, `sheet.ts`, `student.ts`, `usage.ts`,
  `anthropic-key.ts`, `discovery.ts`.
- Il **réexporte le vocabulaire du domaine** (niveaux, domaines, notes…) : le front n'importe que
  `@lemmanade/shared`, jamais `@lemmanade/domain`.
- **Le contrat n'est pas le domaine** : un DTO (`QuizDetail`) et une entité (`Quiz`) évoluent pour des raisons
  différentes ; l'API fait la correspondance à sa frontière ([Architecture](../../docs/architecture.md)).
- Consommé **en sources TypeScript**, sans étape de build.

## Tests

```zsh
pnpm test --project shared
```

Le contrat de données : schémas Zod, score d'un quiz.

# @lemmanade/domain

Le modèle métier de lemmanade, en TypeScript pur. **Il ne dépend de rien** : ni Drizzle, ni Hono, ni SDK
Anthropic. Les autres packages dépendent de lui, jamais l'inverse.

Une règle métier (ce qu'est une notion, qui peut lire une fiche, comment se compose un quiz) vit ici, dans son
contexte, avec son test en mémoire. Pas dans une route, ni dans une clause `WHERE`.

Le package n'a pas de point d'entrée global : un import dit de quel contexte il parle.

| Import | Contenu |
| --- | --- |
| `@lemmanade/domain/curriculum` | le noyau partagé : niveaux et domaines |
| `@lemmanade/domain/study` | notions, graphe, programme d'un domaine, fiches, étudiant |
| `@lemmanade/domain/quiz` | questions de la banque, quiz, réponses, génération, correction |
| `@lemmanade/domain/account` | la clé Anthropic, la consommation |

Un accès à la base est un **port** : son interface est ici (`src/<contexte>/repositories.ts`, ou à côté de son
entité), son implémentation Drizzle dans `apps/api/src/infrastructure/<contexte>/`. Les appels à Claude sont des
ports aussi, implémentés par `@lemmanade/claude`.

Le détail de chaque contexte et les décisions prises : [Architecture](../../docs/architecture.md).

## Tests

```zsh
pnpm test --project domain
```

Les règles pures, en mémoire : graphe de notions, lecture des fiches, vérification d'une question, composition
d'un quiz, tâches de génération et de correction, cumul de la consommation.

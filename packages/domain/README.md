# @terramath/domain

Le modèle métier de TerraMath, en TypeScript pur. **Il ne dépend que de `@terramath/kernel`** (`Entity`, `Aggregate`) :
ni Drizzle, ni Hono, ni SDK Anthropic. Les autres packages dépendent de lui, jamais l'inverse.

Une règle métier (ce qu'est une notion, qui peut lire une fiche, comment se compose un quiz) vit ici, dans son
contexte, avec son test en mémoire. Pas dans une route, ni dans une clause `WHERE`.

Le package n'a pas de point d'entrée global : un import dit de quel contexte il parle.

| Import | Contenu |
| --- | --- |
| `@terramath/domain/curriculum` | le noyau partagé : niveaux et domaines |
| `@terramath/domain/study` | notions, graphe, programme d'un domaine, fiches, atelier de fiches, étudiant |
| `@terramath/domain/quiz` | questions de la banque, quiz, génération, tirages, tutorat, atelier de questions |
| `@terramath/domain/account` | la clé Anthropic, la consommation |

Un accès à la base est un **port** : son interface est ici (`src/<contexte>/repositories/<nom>-repository.ts`), son implémentation Drizzle dans `packages/db/src/<contexte>/`. Les appels à Claude sont des
ports aussi, implémentés par `@terramath/claude`.

## Un contexte, quatre éléments

Chaque contexte (`study`, `quiz`, `account`) est rangé de la même façon, et son `index.ts` réexporte tout :

| Élément | Contenu |
| --- | --- |
| `entities/` | un fichier par entité : la classe qui porte ses règles (elle étend `Entity<…>` ou `Aggregate<…>` du kernel ; ses types `…Properties` et `…Format` sont dans le même fichier), son erreur, et les règles pures qui s'y rattachent |
| `value-objects/` | un fichier par objet valeur : une valeur sans identité, immuable, qui étend `ValueObject<…>` du kernel (`NotionSlug`, `AnthropicKey`, `Answer`) |
| `usecases/` | un fichier par cas d'usage : une fonction qui orchestre des repositories et applique les règles |
| `repositories/` | un fichier par port d'accès aux données (interface) : `<nom>-repository.ts` |
| `types.ts` | le vocabulaire, les types, les projections de lecture et les ports vers Claude |

Les tests sont dans `src/<contexte>/tests/`.

Le détail de chaque contexte et les décisions prises : [Architecture](../../docs/architecture.md).

## Tests

```zsh
pnpm test --project domain
```

Les règles pures, en mémoire : graphe de notions, lecture des fiches, vérification d'une question, composition
d'un quiz, tâches de génération et de correction, cumul de la consommation.

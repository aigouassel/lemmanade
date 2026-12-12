# Architecture : domaine, contextes et adaptateurs

> **Statut : en cours de migration.** Le vocabulaire et le contexte `study` sont dans `@lemmanade/domain`.
> Restent `quiz` (avec `@lemmanade/claude`), puis `account`.

## Pourquoi

Le code métier (composer un quiz, vérifier une question avant qu'elle entre dans la banque, la visibilité
d'une fiche) était mêlé aux requêtes Drizzle et aux appels au SDK Anthropic. Le domaine les sépare : des
règles en TypeScript pur, testables sans base ni réseau, et des **ports** (des interfaces) que le reste
implémente.

## Les packages et leurs dépendances

```
packages/domain   @lemmanade/domain    pur TypeScript : ne dépend de rien
packages/claude   @lemmanade/claude    implémente les ports « IA » du domaine (SDK Anthropic)   [à venir]
packages/shared   @lemmanade/shared    le contrat d'API (schémas Zod), réutilise le vocabulaire du domaine
apps/api                               implémente les repositories (Drizzle), câble Claude, routes Hono
```

Toutes les dépendances vont vers le domaine : `claude → domain`, `shared → domain`, `api → domain, claude,
shared`. Le domaine ne connaît ni Drizzle, ni Hono, ni Claude.

**Le domaine n'est pas le contrat.** Une entité du domaine (`Quiz`) et un DTO du contrat (`QuizDetail`)
évoluent pour des raisons différentes ; l'API fait la correspondance à sa frontière.

## Une entrée par contexte

`@lemmanade/domain` n'a pas de point d'entrée global : chaque contexte a la sienne, et un import dit de quel
contexte il parle.

| Import | Contenu |
| --- | --- |
| `@lemmanade/domain/curriculum` | le noyau partagé : `LEVELS`, `DOMAINS` (niveaux et branches des mathématiques) |
| `@lemmanade/domain/study` | notions, graphe, fiches : voir ci-dessous |
| `@lemmanade/domain/quiz` | questions de la banque, quiz, réponses, correction : `GRADES`, `BADGES`, `QUIZ_STATUSES`, `GENERATION_FAILURES`… |
| `@lemmanade/domain/account` | la clé BYOK et la consommation *(à venir)* |

`@lemmanade/shared` réexporte ce vocabulaire : le front n'a pas à changer ses imports.

## Le contexte `study`

| Fichier (`packages/domain/src/study/`) | Contenu |
| --- | --- |
| `notion.ts` | `Notion`, `NotionSlug` (et son motif), `NotionLink`, `NotionGraph` |
| `graph.ts` | `NotionSource` (une notion telle qu'on la définit), `edgesOf`, `findCycle`, `validateNotions` |
| `sheet.ts` | `Sheet` (cours ou méthode, en banque ou privée), son contenu, `canRead` (qui peut la lire), `libraryOrder`, `closesFormulas` |
| `repositories.ts` | les ports `NotionRepository` (`graph`, `neighbourhood`) et `SheetRepository` (`findById`, `listBank`) |
| `reading.ts` | les cas d'usage `readSheet` (applique `canRead`) et `listLibrary` (applique l'ordre de la bibliothèque) |

Leurs implémentations Drizzle sont dans `apps/api/src/infrastructure/study/`. La règle « une fiche privée
n'est lisible que par son auteur » n'est plus une clause `WHERE` : le repository rend la fiche avec son
propriétaire, et `readSheet` décide. Elle se teste en mémoire (`sheet.test.ts`), sans base.

## Les décisions

- **Des repositories partout.** Toute lecture et toute écriture passent par un repository du domaine. Pour
  ne pas perdre les requêtes optimisées (le registre en une jointure, la carte des notions), un repository
  peut exposer, à côté de `load` et `save` pour un agrégat, des **méthodes de lecture qui renvoient des
  projections du domaine** (`QuizRepository.listRegistry(userId)`).
- **Claude est un adaptateur.** La génération et la correction vivent dans `@lemmanade/claude`, qui
  implémente des ports du domaine (`QuestionWriter`, `AnswerGrader`, plus tard `SheetWriter` et
  `SheetReviewer`).
- **La politique de vérification reste dans le domaine.** « Une question n'entre dans la banque qu'après
  une résolution indépendante qui confirme sa réponse, en 3 essais au plus » est une règle métier : la boucle
  vit dans `quiz/`, seules les étapes sont dans `@lemmanade/claude`.
- **Le coût est un résultat.** Chaque port IA renvoie son résultat avec son coût (`{ result, usage }`) ;
  c'est le cas d'usage qui l'enregistre, dans le contexte `account`.

## L'ordre de migration

1. `packages/domain` et le vocabulaire, réexporté par `shared`. Fait.
2. Le contexte `study` : `Notion`, `NotionGraph` (la validation du graphe), `Sheet` et sa visibilité,
   leurs repositories et leurs implémentations Drizzle. Fait.
3. `packages/claude` et le contexte `quiz` : la politique de vérification dans le domaine, les étapes
   Claude derrière des ports, le coût renvoyé explicitement.
4. Le contexte `account` : la clé BYOK et la consommation.

Chaque étape garde le comportement identique, avec typage et tests au vert.

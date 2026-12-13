# Architecture : domaine, contextes et adaptateurs

> **Statut : en place.** Les trois contextes (`study`, `quiz`, `account`) et `@lemmanade/claude` sont
> migrés ; plus aucune route ne lit la base sans passer par un repository.

## Pourquoi

Le code métier (composer un quiz, vérifier une question avant qu'elle entre dans la banque, la visibilité
d'une fiche) était mêlé aux requêtes Drizzle et aux appels au SDK Anthropic. Le domaine les sépare : des
règles en TypeScript pur, testables sans base ni réseau, et des **ports** (des interfaces) que le reste
implémente.

## Les packages et leurs dépendances

```
packages/domain   @lemmanade/domain    pur TypeScript : ne dépend de rien
packages/claude   @lemmanade/claude    implémente les ports « IA » du domaine (SDK Anthropic)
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
| `@lemmanade/domain/account` | la clé BYOK (`AnthropicKeyRepository`, `replaceKey`), la consommation (`UsageMeter`, `UsageRepository`, le rapport) |

`@lemmanade/shared` réexporte ce vocabulaire : le front n'a pas à changer ses imports.

## Le contexte `study`

| Fichier (`packages/domain/src/study/`) | Contenu |
| --- | --- |
| `notion.ts` | la classe `Notion` (`create` vérifie le slug et le titre, `restore`, `byTitle`, `mayPrecede`), `NotionSlug` et son motif, `InvalidNotionError` |
| `graph.ts` | la classe `NotionGraph` (`restore`, `validate` : tout ce qui ne va pas dans les fichiers de notions), `NotionLink`, `NotionSource` (une notion telle qu'on la définit), `edgesOf`, `findCycle` |
| `sheet.ts` | la classe `Sheet` (`isInBank`, `isReadableBy`, `unclosedFormulas`), son contenu, la projection `SheetSummary`, `libraryOrder`, `closesFormulas` |
| `repositories.ts` | les ports `NotionRepository` (`graph`, `neighbourhood`) et `SheetRepository` (`findById`, `listBank`) |
| `student.ts` | `Student` (le niveau auquel l'utilisateur s'identifie, ou aucun, et ses domaines préférés) et le port `StudentRepository` (`enroll`, `find`, `declareLevel`, `chooseFavouriteDomains`) |
| `reading.ts` | les cas d'usage `readSheet` (applique `isReadableBy`) et `listLibrary` (applique l'ordre de la bibliothèque) |

Leurs implémentations Drizzle sont dans `apps/api/src/infrastructure/study/`. La règle « une fiche privée
n'est lisible que par son auteur » n'est plus une clause `WHERE` : le repository rend la fiche avec son
propriétaire, et `readSheet` décide. Elle se teste en mémoire (`sheet.test.ts`), sans base.

## Les décisions

- **Les entités sont des classes qui portent leurs règles** (#27). Leur constructeur est privé : `create`
  fabrique une entité nouvelle en vérifiant ses invariants, `restore` reconstruit une entité lue en base, où
  elle a été vérifiée à l'écriture. Leurs propriétés sont publiques et en lecture seule. Les projections de
  lecture (registre, page d'un quiz, voisinage d'une notion, rapport de consommation) restent des types : elles
  servent l'affichage et n'ont pas de comportement.
- **Les repositories sont des classes** qui implémentent les ports du domaine
  (`class DrizzleSheetRepository implements SheetRepository`). C'est la route qui convertit une entité vers le
  contrat de l'API (`sheetOut`) : le domaine n'est pas le contrat.

- **La concurrence se règle à la sauvegarde, les règles sur les entités.** Un cas d'usage charge l'agrégat,
  le laisse décider, puis sauvegarde **sous condition** que l'état stocké soit encore celui qu'il a lu
  (`UPDATE … WHERE content = <lu> AND grading_status = <lu>`). Si rien n'est mis à jour, une autre requête
  est passée avant : `answerQuestion` redécide sur le nouvel état (trois essais au plus), `startGrading`
  répond « correction en cours ». Pas de colonne `version`, donc pas de migration.
- **Les transitions d'une génération restent dans le `GenerationRepository`** : la tâche de fond ne charge
  pas l'agrégat, elle n'a que l'id du quiz. Une génération qui aboutit passe le quiz à `ready` (`complete`),
  une génération qui échoue le passe à `failed` (`fail`, et `markInterrupted` au démarrage) : un quiz terminé
  ou échoué n'est jamais `generating`. `fail` et `markInterrupted` n'écrivent que sur un quiz encore en
  préparation ; `complete` n'a pas cette garde.
- **Des repositories partout.** Toute lecture et toute écriture passent par un repository du domaine. Pour
  ne pas perdre les requêtes optimisées (le registre en une jointure, la carte des notions), un repository
  peut exposer, à côté de `load` et `save` pour un agrégat, des **méthodes de lecture qui renvoient des
  projections du domaine** (`QuizRepository.listRegistry(userId)`).
- **Claude est un adaptateur.** La génération et la correction vivent dans `@lemmanade/claude`, qui
  implémente des ports du domaine (`QuestionWriter`, `AnswerGrader`, plus tard `SheetWriter` et
  `SheetReviewer`).
- **Une opération atomique = une méthode de repository.** La frontière de l'agrégat est celle de la
  transaction : `QuizRepository.compose` verrouille l'utilisateur, choisit, crée, place et marque vu dans sa
  propre transaction, et le domaine lui passe la règle de choix (`chooseBankSlots`). Le domaine n'ouvre
  jamais de transaction ; pas de port `UnitOfWork`.
- **La politique de vérification reste dans le domaine.** « Une question n'entre dans la banque qu'après
  une résolution indépendante qui confirme sa réponse, en 3 essais au plus » est une règle métier : la boucle
  vit dans `quiz/`, seules les étapes sont dans `@lemmanade/claude`.
- **Le coût est compté à chaque réponse, pas renvoyé avec le résultat.** On avait d'abord prévu que chaque
  port renvoie `{ result, usage }`. Mais une étape peut échouer *après* qu'Anthropic a facturé la réponse
  (un refus, une sortie illisible) : l'exception emporterait le coût, et un quiz échoué n'afficherait plus
  ce qu'il a coûté. Le domaine fournit donc un compteur, `UsageMeter` (`account`), que l'adaptateur Claude
  alimente dès qu'une réponse arrive (`priceCall` la chiffre au prix de son modèle) ; le cas d'usage
  enregistre les totaux à la fin, quoi qu'il arrive.

## L'ordre de migration

1. `packages/domain` et le vocabulaire, réexporté par `shared`. Fait.
2. Le contexte `study` : `Notion`, `NotionGraph` (la validation du graphe), `Sheet` et sa visibilité,
   leurs repositories et leurs implémentations Drizzle. Fait.
3. `packages/claude` et le contexte `quiz` : la politique de vérification dans le domaine, les étapes
   Claude derrière des ports, le coût compté par réponse. Fait.
4. Le contexte `account` : la clé BYOK et la consommation. Fait.

Chaque étape garde le comportement identique, avec typage et tests au vert.

## Le contexte `account`

| Domaine (`packages/domain/src/account/`) | Contenu |
| --- | --- |
| `key.ts` | la classe `AnthropicKey` (forme vérifiée par `create`, `lastFour` ; elle ne se montre jamais : journalisée, sérialisée ou interpolée, elle s'affiche masquée, et seul `reveal` donne le secret pour un appel à Anthropic), la projection `KeyStatus`, le port `KeyVerifier`, le port `AnthropicKeyRepository` et le cas d'usage `replaceKey` : une clé non vérifiée n'est jamais enregistrée |
| `usage.ts` | `CallUsage`, `UsageTotals`, le compteur `UsageMeter` |
| `report.ts` | les types du rapport de consommation, `isValidTimeZone` |
| `repositories.ts` | le port `UsageRepository` : `record` (ne lève jamais d'erreur), `report` ; le port `ProfileRepository` (`ensure`, à la première requête authentifiée) et `UnknownAccountError` |
| `vocabulary.ts` | `USAGE_PERIODS`, `USAGE_BUCKET_COUNTS`, réexportés par `shared` |

Le chiffrement reste un choix d'infrastructure : `drizzleAnthropicKeyRepository(db, keyring)` scelle et
ouvre la clé (AES-256-GCM, `apps/api/src/byok/keyring.ts`), le domaine ne manipule que la clé en clair
et son statut. C'est la route qui transforme `KeyStatus` en indice masqué pour le contrat
(`maskAnthropicKey`).

## Le contexte `quiz` et `@lemmanade/claude`

| Domaine (`packages/domain/src/quiz/`) | Contenu |
| --- | --- |
| `generation.ts` | `Slot`, `Draft`, `Reference`, `GeneratedQuestion`, `GenerationError` et le port `QuestionWriter` (`write`, `check`, `findReferences`) |
| `verification.ts` | la politique : `generateQuestions`, au plus `MAX_ATTEMPTS` brouillons par niveau, chaque rejet renvoyé au rédacteur |
| `slots.ts` | `pickSlots` : les domaines vus le moins récemment, une règle du produit décidée par le code |
| `grading.ts` | `GradingInput`, `GradingResult` et le port `AnswerGrader` |
| `composition.ts` | `positionOf`, `chooseBankSlots` (le plus de niveaux possible, trois domaines différents), `todayInParis`, le cas d'usage `composeQuiz` |
| `question.ts` | la classe `Question` : `solutionFor(answer)` (« pas de solution avant une réponse »), `gradingInput` |
| `answer.ts` | la classe `Answer` : `edit` (le même texte garde tout, un texte changé perd sa correction), `badge` et `Answer.badgeOf`, `gradingRefusal` |
| `quiz.ts` | l'agrégat `Quiz` et ses emplacements (`QuizSlot`) : `answer` et `startGrading` décident, ou disent pourquoi c'est refusé ; `isRemovable` (seulement un quiz échoué) |
| `projections.ts` | les projections de lecture `RegistryEntry` et `QuizPage`, de simples types |
| `answering.ts` | les cas d'usage `readQuiz`, `readQuizBySlug` (page complète pour l'auteur, énoncés seuls pour les autres), `answerQuestion`, `startGrading`, `removeQuiz` : charger l'agrégat, le laisser décider, sauvegarder sous condition |
| `repositories.ts` | le port `QuizRepository` : `compose`, `listRegistry`, `summary`, `findById` (l'agrégat), `usage`, `saveAnswer` (seulement si la réponse lue n'a pas changé), `remove` |
| `generation-run.ts` | le port `GenerationRepository` et la tâche `runGeneration` : contexte, rédaction sous la politique de vérification, coût enregistré **avant** que le quiz quitte `generating`, questions déjà vérifiées gardées en banque si un niveau échoue |
| `discovery.ts` | le port `BankRepository` (les solutions, en lecture seule) et `discoveryQuiz` : un quiz prêt lu par son slug, énoncés seuls, pour les visiteurs |
| `grading.ts` (suite) | le port `GradingRepository` (`markStarted` sans double départ, `saveResult` et `fail` seulement sur le texte corrigé) et la tâche `runGrading` |

Les deux tâches reçoivent un `ClassifyFailure` : c'est l'adaptateur (`ClaudeModule.classifyFailure` de `@lemmanade/claude`)
qui sait traduire ses erreurs en raison d'échec du domaine. Elles se testent en mémoire (`tasks.test.ts`) :
l'ordre des écritures y est vérifié.

### `@lemmanade/claude` : un module par besoin métier

Le package n'exporte qu'**une classe**, `ClaudeModule` (et ses types). Elle prend sa configuration en
constructeur (`new ClaudeModule({ apiKey, meter })`, la clé de l'utilisateur et le compteur où chaque
réponse est chiffrée) et expose **une méthode par besoin métier**, qui rend le port du domaine qu'elle
implémente : `questionWriting()` → `QuestionWriter`, `answerGrading()` → `AnswerGrader`. Ce qui ne demande
pas de clé est statique : `verifyKey`, `classifyFailure`, `priceCall`.

Un besoin métier, c'est un **contexte de prompt** : son `system`, ce qu'on lui envoie, sa sortie. Chacun a
son dossier ; un module métier n'importe jamais un autre module métier, tous peuvent importer `anthropic/`.

| `packages/claude/src/` | Contenu |
| --- | --- |
| `claude-module.ts` | la façade `ClaudeModule` : elle assemble les modules sur une même passerelle |
| `question-writing/` | `ClaudeQuestionWriter` (rédaction, vérification à l'aveugle en deux tours, recherche web et filtre des URL vues), ses prompts, `references.ts` |
| `answer-grading/` | `ClaudeAnswerGrader`, ses prompts |
| `anthropic/gateway.ts` | l'interface `AnthropicGateway` (`create`, `parse` : une réponse libre ou structurée, toujours chiffrée), `assertNotRefused` |
| `anthropic/sdk-gateway.ts` | `SdkAnthropicGateway` : la passerelle sur le SDK, le modèle et les réglages communs |
| `anthropic/key-verifier.ts` | une clé valide, refusée ou injoignable, sans consommer de tokens |
| `anthropic/failure.ts` | une erreur du SDK → la raison d'échec du domaine |
| `anthropic/pricing.ts` | les prix par modèle, `priceCall` |

**Deux inversions de dépendance.** Le domaine définit les ports (`QuestionWriter`, `AnswerGrader`) et le
package les implémente : le métier ne connaît pas Claude. Dans le package, les classes métier reçoivent par
leur constructeur une `AnthropicGateway`, pas le SDK : leurs tests peuvent leur donner une fausse passerelle
(voir `answer-grader.test.ts`), ou la vraie sur un `fetch` simulé (`test/anthropic.ts`).

`apps/api` dépend des ports (`createWriter`, `createGrader` dans `AppDeps`) : `index.ts` y branche
`new ClaudeModule({ apiKey, meter }).questionWriting()` et `.answerGrading()` en production, les tests des faux. Le `QuizRepository` est implémenté avec Drizzle dans
`apps/api/src/infrastructure/quiz/` (le registre reste une seule jointure, groupée en mémoire), avec
`GenerationRepository` et `GradingRepository` ; le `UsageRepository` du contexte `account` dans
`infrastructure/account/`. Au démarrage, `index.ts` appelle leur `markInterrupted`.

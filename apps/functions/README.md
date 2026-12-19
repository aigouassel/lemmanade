# @terramath/functions

Les [fonctions Neon](https://neon.com/docs/compute/functions/overview) de TerraMath : du code déployé sur
une branche Neon, à côté de la base. Il y en a une, `bank`, la porte d'entrée de la banque pour les tâches
Claude planifiées : les questions, les fiches, et l'avancement des deux. Ce qu'elle fait est décrit dans
[Atelier de questions](../../docs/question-workshop.md), [Atelier de fiches](../../docs/sheet-workshop.md) et
[Atelier d'avancement](../../docs/progress-workshop.md).

```
src/index.ts             l'entrée que Neon exécute : lit ses variables, ouvre la base, monte l'app
src/app.ts               l'app (Hono) : les trois modules derrière les mêmes clés (BankDeps)
src/auth.ts              les rôles et leurs clés (keyGuard), la comparaison en temps constant
src/questions/           l'atelier de questions : ses routes, les jetons de verdict (HMAC)
src/sheets/              l'atelier de fiches : ses routes, montées sous /sheets
src/progress/            l'atelier d'avancement : sa route, en lecture seule, montée sous /progress
prompts/                 les instructions des tâches Claude planifiées qui l'appellent (voir plus bas)
scripts/build.mjs        l'assemblage local, celui que fait la CLI Neon au déploiement
scripts/deploy.mjs       le déploiement sur une branche
test/                    l'app de test (clés, ateliers au repos), la base de test
```

**Un module par atelier.** Chacun exporte ses routes (`questionRoutes`, `sheetRoutes`, `progressRoutes`), montées par
`createBankApp` sur ses propres dépendances (`QuestionDeps`, `SheetDeps`, `ProgressDeps`) et sur la garde commune
(`keyGuard`) ; ses tests sont à côté, `*.test.ts` hors base, `*.int.test.ts` contre la base. Un nouvel
atelier est un nouveau dossier, monté de la même façon.

La fonction ne contient aucune règle : elle branche `@terramath/domain` (les règles, des contextes `quiz` et
`study`), `@terramath/db` (la base, et le contrôle des liens `urlLoads`, partagé avec `db:seed-bank`) et
`@terramath/sdk` (le contrat), comme le fait `apps/api`.

## Variables d'un déploiement

Une fonction est déployée **par branche**, chacune avec ses propres variables. Elles sont dans
`.env.dev` et `.env.main` (jamais commitées ; modèle : `.env.example`).

| Variable | Rôle |
| --- | --- |
| `DATABASE_URL` | la branche visée, base `terramath`. Neon injecte une `DATABASE_URL` par défaut, mais vers la base `neondb` : celle-ci la remplace |
| `WRITER_KEY` | la clé de la tâche de rédaction |
| `VERIFIER_KEY` | la clé de la tâche de vérification, différente de la première |
| `TICKET_SECRET` | signe les jetons de verdict ; n'est donnée à aucune tâche |

Chaque secret fait au moins 32 caractères (`openssl rand -hex 32`) ; la fonction refuse de démarrer sinon.

## Déployer

Il faut la CLI Neon (`brew install neonctl`, puis `neon auth`).

```zsh
pnpm --filter @terramath/functions deploy:dev    # branche dev, variables de .env.dev
pnpm --filter @terramath/functions deploy:main   # branche main, variables de .env.main
```

- La CLI assemble le code (esbuild) et l'envoie ; le premier déploiement crée la fonction.
- **L'URL d'une fonction dépend de sa branche** : `https://<id-de-branche>-bank.compute.<cellule>.aws.neon.tech/`.
  `neon functions get bank --branch dev` la donne.
- **Les tâches Claude tournent dans l'environnement cloud « TerraMath bank »** (tâches planifiées de Claude
  Code) : son accès réseau est limité à l'hôte du déploiement de `main`, sans gestionnaire de paquets, et il
  porte les deux clés, `TERRAMATH_WRITER_KEY` et `TERRAMATH_VERIFIER_KEY`. Les prompts lisent ces variables
  et ne contiennent aucune clé. Seule la rédaction de questions garde son propre environnement, ouvert au web
  pour vérifier ses références, et sa clé dans son prompt.
- Changer une clé, c'est redéployer avec sa nouvelle valeur, puis la changer dans l'environnement « TerraMath
  bank » (et dans le prompt de la rédaction de questions pour la clé de rédaction). L'ancienne version de la
  fonction peut encore répondre pendant une minute environ.

`pnpm --filter @terramath/functions build` fabrique le même assemblage dans `dist/`, pour le vérifier sans
déployer.

## Les prompts des tâches

`prompts/` versionne les instructions des six tâches planifiées qui appellent la fonction : on modifie le
fichier ici, puis on le colle dans la tâche (*Modifier* → *Instructions*). Ce que fait chaque tâche, ses
réglages et son prompt : [Atelier de questions](../../docs/question-workshop.md#les-tâches),
[Atelier de fiches](../../docs/sheet-workshop.md#les-tâches),
[Atelier d'avancement](../../docs/progress-workshop.md#les-tâches).

Le dépôt est public : aucun prompt ne contient de clé ni l'URL de la fonction. Ceux qui tournent dans
« TerraMath bank » lisent `$TERRAMATH_URL` et leur clé dans l'environnement. La rédaction de questions, qui a
son propre environnement, porte deux marques à remplacer au moment de coller, et jamais dans le fichier :
`{{BANK_URL}}` (l'URL du déploiement de `main`) et `{{WRITER_KEY}}` (la clé de rédaction).

## Tests

```zsh
pnpm test --project functions:unit   # les rôles et les routes, sur une banque en mémoire
pnpm test --project functions:int    # le parcours complet contre la branche dev
```

`functions:int` lit `apps/api/.env` (la branche `dev`) et tourne dans une transaction annulée : il ne laisse
rien dans la banque. Aucun test n'appelle une vraie URL de référence.

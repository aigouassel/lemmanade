# lemmanade 🍋

Des quiz de mathématiques courts et élégants (L1 → M1). L'utilisateur répond, Claude génère les questions et corrige, comme un professeur.

Inspiré de [Petit Lemme](docs/petit-lemme.md), la description produit d'origine.

## Structure

```
apps/web         React 19 + Vite + Primer React (design GitHub, thèmes clair/sombre)
apps/api         Hono sur Node — seul endroit qui parlera à Claude
packages/shared  Schémas Zod + types partagés (Quiz, Question, Statut…)
```

Monorepo en workspaces pnpm. `@lemmanade/shared` est consommé directement en source TypeScript (pas d'étape de build).

## Démarrer

```zsh
pnpm install
cp apps/api/.env.example apps/api/.env   # puis renseigner DATABASE_URL (branche Neon dev)
pnpm --filter @lemmanade/api db:migrate
pnpm --filter @lemmanade/api db:seed     # utilisateur dev@lemmanade.local + 3 quiz
pnpm dev        # web sur http://localhost:5173, api sur http://localhost:8787/api
```

En dev, Vite relaie `/api/*` vers l'API.

## Base de données

Postgres sur [Neon](https://neon.tech), projet `lemmanade` (`aws-eu-central-1`, Postgres 18) :

| Branche Neon | Usage                                                   |
| ------------ | ------------------------------------------------------- |
| `main`       | future prod — aucune migration appliquée pour l'instant |
| `dev`        | développement local, peut être réinitialisée depuis `main` |

Schéma et migrations avec [Drizzle](https://orm.drizzle.team) : `apps/api/src/db/schema.ts` → `apps/api/drizzle/*.sql`.
Utiliser l'URL de connexion **directe** (sans `-pooler`).

## Scripts

| Commande                                      | Effet                                       |
| --------------------------------------------- | ------------------------------------------- |
| `pnpm dev`                                    | web + api en parallèle, avec rechargement   |
| `pnpm typecheck`                              | vérification des types de tous les packages |
| `pnpm build`                                  | build de production du front                |
| `pnpm --filter @lemmanade/api db:generate`    | génère une migration SQL depuis le schéma   |
| `pnpm --filter @lemmanade/api db:migrate`     | applique les migrations en attente          |
| `pnpm --filter @lemmanade/api db:seed`        | (ré)initialise les données de dev           |
| `pnpm --filter @lemmanade/api db:studio`      | explorateur Drizzle Studio                  |

## Feuille de route

- [x] Squelette : accueil (hero « Nouveau quiz », registre), bascule de thème
- [x] Persistance : Neon + Drizzle, utilisateurs, registre servi depuis la base
- [ ] Authentification (remplace l'utilisateur de dev codé en dur)
- [ ] BYOK : l'utilisateur fournit sa clé API Anthropic, stockée chiffrée côté API
- [ ] Génération d'un quiz par Claude (`@anthropic-ai/sdk`, structured outputs, références via web search)
- [ ] Page d'un quiz : réponse en LaTeX avec aperçu, correction par Claude

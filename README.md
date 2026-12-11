# lemmanade 🍋

Des quiz de mathématiques courts et élégants (L1 → M1). L'utilisateur répond, Claude génère les questions et corrige, comme un professeur.

Inspiré de [Petit Lemme](docs/petit-lemme.md), la description produit d'origine.

## Structure

```
apps/web         React 19 + Vite + Primer React (design GitHub, thèmes clair/sombre)
apps/api         Hono sur Node — seul endroit qui parlera à Claude
packages/shared  Schémas Zod + types partagés (Quiz, Question, Grade…)
```

Monorepo en workspaces pnpm. `@lemmanade/shared` est consommé directement en source TypeScript (pas d'étape de build).

## Conventions

- **Le code est en anglais** : noms de fichiers, identifiants, tables et colonnes SQL, routes, commentaires, tests, messages de commit.
- **Seul ce que voit l'utilisateur est en français** : textes de l'interface. Les valeurs stockées sont des clés anglaises stables (`series`, `correct`…), traduites pour l'affichage dans `apps/web/src/i18n/labels.ts`.
- L'API renvoie des codes d'erreur (`{ "error": "invalid_token" }`) ; le front les traduit.
- La documentation (`README.md`, `docs/`) reste en français.

## Démarrer

```zsh
pnpm install
cp apps/api/.env.example apps/api/.env   # DATABASE_URL + NEON_AUTH_URL (branche Neon dev)
cp apps/web/.env.example apps/web/.env   # VITE_NEON_AUTH_URL (même branche)
pnpm --filter @lemmanade/api db:migrate
pnpm dev        # web sur http://localhost:5173, api sur http://localhost:8787/api
# connecte-toi une première fois dans l'app, puis :
pnpm --filter @lemmanade/api db:seed toi@exemple.fr   # 3 quiz d'exemple pour ce compte
```

En dev, Vite relaie `/api/*` vers l'API.

## Authentification

[Neon Auth](https://neon.com/docs/auth/overview) (Managed Better Auth), provisionné par branche Neon :

- le front se connecte par **code à usage unique par email** ou **Google** (`@neon/neon-js`) ;
- il envoie à l'API le JWT de session (`Authorization: Bearer`, valable 15 min) ;
- l'API vérifie la signature avec le JWKS de la branche (`jose`, EdDSA) — sans appel réseau par requête ;
- `user_profile.id` = `neon_auth.user.id` : le profil applicatif est créé à la première requête.

Compte de test sur la branche `dev` : `dev@lemmanade.local`, mot de passe dans `apps/api/.env` (`DEV_TEST_PASSWORD`).

> Neon Auth doit être activé sur une branche avant d'y appliquer les migrations (la `0002` référence `neon_auth.user`).
> `db:migrate` le vérifie d'abord (`src/db/check-neon-auth.ts`) et s'arrête avec un message explicite sinon.

## Base de données

Postgres sur [Neon](https://neon.tech), projet `lemmanade` (`aws-eu-central-1`, Postgres 18) :

| Branche Neon | Usage                                                   |
| ------------ | ------------------------------------------------------- |
| `main`       | future prod — Neon Auth activé, aucune migration appliquée pour l'instant |
| `dev`        | développement local, peut être réinitialisée depuis `main` |

Schéma et migrations avec [Drizzle](https://orm.drizzle.team) : `apps/api/src/db/schema.ts` → `apps/api/drizzle/*.sql`.
Utiliser l'URL de connexion **directe** (sans `-pooler`).

## Tests

[Vitest](https://vitest.dev), un seul `pnpm test` à la racine, découpé en projets :

| Projet     | Ce qui est testé                                   | Besoins                         |
| ---------- | -------------------------------------------------- | ------------------------------- |
| `shared`   | contrat de données (schémas Zod, score)            | aucun                           |
| `api:unit` | vérification des JWT et middleware d'auth          | aucun — clés Ed25519 générées en test |
| `api:int`  | `GET /api/quizzes` contre la vraie base            | `apps/api/.env` (branche `dev`) + compte `dev@lemmanade.local` |

Les tests d'intégration s'exécutent chacun dans une **transaction annulée** : la branche `dev` n'est jamais modifiée.
Filtrer un projet : `pnpm test --project api:unit`.

## Scripts

| Commande                                      | Effet                                       |
| --------------------------------------------- | ------------------------------------------- |
| `pnpm dev`                                    | web + api en parallèle, avec rechargement   |
| `pnpm typecheck`                              | vérification des types de tous les packages |
| `pnpm test` / `pnpm test:watch`               | tests Vitest (une fois / en continu)        |
| `pnpm build`                                  | build de production du front                |
| `pnpm --filter @lemmanade/api db:generate`    | génère une migration SQL depuis le schéma   |
| `pnpm --filter @lemmanade/api db:migrate`     | applique les migrations en attente          |
| `pnpm --filter @lemmanade/api db:seed <email>` | (ré)initialise 3 quiz pour un compte        |
| `pnpm --filter @lemmanade/api db:studio`      | explorateur Drizzle Studio                  |

## Feuille de route

- [x] Squelette : accueil (hero « Nouveau quiz », registre), bascule de thème
- [x] Persistance : Neon + Drizzle, utilisateurs, registre servi depuis la base
- [x] Authentification : Neon Auth (code email + Google), landing page, JWT vérifié par l'API
- [ ] BYOK : l'utilisateur fournit sa clé API Anthropic, stockée chiffrée côté API
- [ ] Génération d'un quiz par Claude (`@anthropic-ai/sdk`, structured outputs, références via web search)
- [ ] Page d'un quiz : réponse en LaTeX avec aperçu, correction par Claude

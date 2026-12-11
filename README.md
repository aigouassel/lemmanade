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
pnpm dev        # web sur http://localhost:5173, api sur http://localhost:8787/api
```

En dev, Vite relaie `/api/*` vers l'API.

## Scripts

| Commande         | Effet                                   |
| ---------------- | --------------------------------------- |
| `pnpm dev`       | web + api en parallèle, avec rechargement |
| `pnpm typecheck` | vérification des types de tous les packages |
| `pnpm build`     | build de production du front            |

## Feuille de route

- [x] Squelette : accueil (hero « Nouveau quiz », registre factice), bascule de thème
- [ ] BYOK : l'utilisateur fournit sa clé API Anthropic, stockée chiffrée côté API
- [ ] Persistance (Postgres)
- [ ] Génération d'un quiz par Claude (`@anthropic-ai/sdk`, structured outputs, références via web search)
- [ ] Page d'un quiz : réponse en LaTeX avec aperçu, correction par Claude

# CLAUDE.md

lemmanade : des quiz de mathématiques courts (L1 → M1). L'utilisateur répond, Claude génère les questions et corrige. Chaque utilisateur fournit sa propre clé Anthropic (BYOK).

Le [README](README.md) décrit le fonctionnement complet (auth, génération, correction, base, déploiement). Ce fichier ne garde que l'essentiel et les règles à respecter.

## Le repo

Monorepo en workspaces pnpm, Node ≥ 24, TypeScript.

```
apps/web         React 19 + Vite : l'interface, construite avec @lemmanade/ui
apps/api         Hono sur Node + Drizzle (Postgres Neon) : routes, repositories, câblage de Claude
packages/claude  Tout ce qui parle à Claude, derrière une seule classe ClaudeModule : un module par besoin métier (contexte de prompt), anthropic/ pour SDK, tarification, erreurs
packages/domain  Modèle métier en TypeScript pur, une entrée par contexte (curriculum, study, quiz) : voir docs/architecture.md
packages/shared  Schémas Zod + types partagés entre web et api (le contrat ; réutilise le vocabulaire du domaine)
packages/ui      Design system « Carnet » : tokens, composants, Storybook
```

`@lemmanade/domain`, `@lemmanade/shared` et `@lemmanade/ui` sont consommés **en sources TypeScript**, sans étape de build. Le domaine ne dépend de rien : ni Drizzle, ni Hono, ni SDK Anthropic.

```zsh
pnpm dev          # web :5173 + api :8787
pnpm typecheck    # tous les packages
pnpm check:css-vars  # toute var(--…) utilisée est définie (CSS ignore une variable inconnue sans rien dire)
pnpm test         # Vitest (projets shared, web, api:unit, api:int) ; --project <nom> pour filtrer
pnpm storybook    # design system sur :6006
```

## Design system : règles obligatoires

Toute l'UI de `apps/web` passe par `@lemmanade/ui`. Principes et utilisation : [packages/ui/README.md](packages/ui/README.md).

- **Chercher avant d'écrire.** Avant de créer un élément d'interface, vérifier ce qu'exporte `packages/ui/src/index.ts` (ou Storybook). Un bouton, un lien, un champ, un tag, un bandeau, une carte, un menu viennent du DS, jamais d'un `<button>` ou d'un `<input>` stylé à la main.
- **Pas d'autre librairie d'UI.** Ni Primer, ni MUI, ni Tailwind, ni librairie de composants. Icônes : `lucide-react` uniquement.
- **Ce qui manque va d'abord dans le DS.** Un composant ou une variante absente s'ajoute dans `packages/ui` (un dossier `components/<Nom>/` avec `.tsx`, `.module.css` et `.stories.tsx`), s'exporte depuis `index.ts`, puis s'utilise dans l'app. Pas de composant local dans `apps/web` qui duplique ou contourne le DS.
- **Ne pas redessiner un composant du DS depuis l'app.** Pas de `className` qui surcharge ses couleurs, bordures ou typographie. Si le rendu ne convient pas, faire évoluer le composant (ou ajouter une prop) dans le DS.
- **Le DS reste agnostique du métier.** `packages/ui` n'importe ni `@lemmanade/shared` ni KaTeX, et ne connaît pas React Router (liens via `LinkProvider`). C'est `apps/web` qui fait la correspondance : domaine → `tone`, Markdown/LaTeX → contenu rendu passé en slot.
- **Uniquement des tokens dans le CSS.** Partout (`packages/ui` comme `apps/web`), les CSS Modules n'utilisent que les variables de `packages/ui/src/styles/tokens.css` : couleurs, espacements (`--space-*`, demi-crans compris), rayons, polices, graisses (`--weight-*`), approches (`--tracking-*`). Si un token manque, l'ajouter à `tokens.css` (clair **et** sombre si c'est une couleur) plutôt que d'écrire une valeur en dur.
- **Choisir un rôle typographique, jamais une taille.** Un texte prend une paire `--text-<rôle>` / `--leading-<rôle>` (`title`, `section-title`, `card-title`, `lead`, `body`, `ui-lg`, `ui`, `meta`, `label`…), décrite dans Storybook (*Fondations/Typographie*). Un intertitre de page est un `SectionTitle`, pas un `<h2>` stylé.
- **Exceptions à la règle des tokens**, et seulement elles :
  - les points de rupture des `@media` (CSS n'y accepte pas `var()`) ;
  - les épaisseurs de trait : bordures, soulignements, focus ;
  - les `em` relatifs au texte parent (code inline, taille des formules KaTeX) ;
  - les dimensions propres à un composant (taille d'une pastille, largeur d'un menu, hauteur d'un graphique) : une **variable locale nommée en tête de la règle** (`--mark-size: 22px;`), jamais une valeur nue au milieu des déclarations.
- **Les CSS Modules de l'app servent à la mise en page** : grille, placement, espacement entre composants du DS.
- **Accessibilité.** Cibles tactiles de 44 px, focus visible, jamais la couleur seule pour porter un sens, aucune violation axe dans l'onglet *Accessibility* de Storybook. Le rouge est réservé à « faux » et au stylo du correcteur : aucun domaine n'est rouge.
- **Les deux thèmes.** Tout rendu se vérifie en clair et en sombre (`data-theme` sur `<html>`).

## Langues

- **Le code est en anglais** : fichiers, identifiants, tables et colonnes SQL, routes, commentaires, tests, messages de commit.
- **Seul ce que voit l'utilisateur est en français.** Les valeurs stockées sont des clés anglaises stables, traduites pour l'affichage dans `apps/web/src/i18n/labels.ts`.
- L'API renvoie des codes d'erreur (`{ "error": "invalid_token" }`) ; c'est le front qui les traduit.
- La documentation (`README.md`, `docs/`, `packages/ui/README.md`, ce fichier) est en français.

## Base de données : la banque de questions dev → main

Chaque question de la banque a été vérifiée et payée sur une clé Anthropic : aucune ne doit être perdue. **Quand une session a introduit une migration ou généré des questions en `dev`, avant sa fin :**

```zsh
pnpm --filter @lemmanade/api db:migrate:main   # 1. toutes les migrations sur main
pnpm --filter @lemmanade/api db:copy-bank      # 2. questions + références, dev → main
```

Une session qui a modifié les fichiers de notions (`apps/api/src/db/notions/`), ou copié de nouvelles questions, synchronise aussi le graphe sur les deux branches : `db:seed-notions` puis `db:seed-notions:main`. Une session qui a modifié les fiches écrites à la main (`apps/api/src/db/sheets/`) lance ensuite `db:seed-sheets` puis `db:seed-sheets:main`. Des questions écrites avec leurs notions (`apps/api/src/db/notion-questions/`) se synchronisent dans cet ordre : `db:seed-bank`, `db:migrate:main`, `db:copy-bank`, puis `db:seed-notions` et `db:seed-notions:main`. Le slug d'une notion est figé une fois synchronisé : le choisir assez précis pour ne jamais devenir ambigu ([docs/notions.md](docs/notions.md)).

Une session qui n'a introduit ni migration ni question (interface, design system, doc) ne lance ni ne propose ces commandes. Ne jamais réinitialiser ni supprimer la branche Neon `dev` sans avoir fait cette copie.

## Tests

- Les tests d'intégration (`api:int`) tournent chacun dans une **transaction annulée** : ils ne doivent jamais modifier la branche `dev`.
- **Aucun test n'appelle Anthropic** ni n'utilise de vraie clé : vérificateur et étapes de génération sont remplacés par des faux, la clé maîtresse par une clé jetable.
- Avant de considérer une tâche terminée : `pnpm typecheck`, `pnpm check:css-vars` et `pnpm test` au vert.

## Documentation à jour

Une fonctionnalité, une route, un script ou un composant qui change met à jour sa doc dans la même tâche : `README.md` (fonctionnement, scripts), `docs/` pour les détails (la feuille de route vit dans `docs/roadmap.md`, l'avancement est suivi en issues dans le projet GitHub lemmanade), `packages/ui/README.md` et la story pour le design system.

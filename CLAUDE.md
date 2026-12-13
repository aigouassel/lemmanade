# CLAUDE.md

lemmanade : étudier les maths, une notion à la fois, du L1 au M1. Une **carte** de notions reliées par leurs prérequis, des **fiches** de cours et de méthode, et des **quiz** courts que Claude prépare et corrige. La carte, les domaines, les notions et les fiches sont publics ; les quiz demandent un compte, et chaque utilisateur fournit sa propre clé Anthropic (BYOK).

Le [README](README.md) décrit le fonctionnement complet (pages, comptes, notions, fiches, quiz, base, tests, déploiement). Ce fichier ne garde que l'essentiel et les règles à respecter.

## Le repo

Monorepo en workspaces pnpm, Node ≥ 24, TypeScript.

```
apps/web         React 19 + Vite : l'interface, construite avec @lemmanade/ui ; lectures de l'API par TanStack Query
apps/api         Hono sur Node + Drizzle (Postgres Neon) : routes, repositories (src/infrastructure/), câblage de Claude
packages/claude  Tout ce qui parle à Claude, derrière une seule classe ClaudeModule : un module par besoin métier (contexte de prompt), anthropic/ pour SDK, tarification, erreurs
packages/domain  Modèle métier en TypeScript pur, une entrée par contexte (curriculum, study, quiz, account) : voir docs/architecture.md
packages/shared  Schémas Zod + types partagés entre web et api (le contrat ; réutilise le vocabulaire du domaine)
packages/ui      Design system « Carnet » : tokens, composants, Storybook
```

`@lemmanade/domain`, `@lemmanade/shared` et `@lemmanade/ui` sont consommés **en sources TypeScript**, sans étape de build. Le domaine ne dépend de rien : ni Drizzle, ni Hono, ni SDK Anthropic.

```zsh
pnpm dev             # web :5173 + api :8787
pnpm typecheck       # tous les packages
pnpm check:css-vars  # toute var(--…) utilisée est définie (CSS ignore une variable inconnue sans rien dire)
pnpm test            # Vitest (projets domain, claude, shared, ui, web, api:unit, api:int) ; --project <nom> pour filtrer
pnpm test:storybook  # les stories de la rubrique Carte dans Chromium (hors de pnpm test)
pnpm storybook       # design system sur :6006
```

## Où va quoi

- **Une règle métier** (ce qu'est une notion, qui peut lire une fiche, comment se compose un quiz) va dans `packages/domain`, dans son contexte, avec son test en mémoire. Pas dans une route, ni dans une clause `WHERE`.
- **Un accès à la base** est un repository : son interface dans `packages/domain/src/<contexte>/repositories.ts` (ou à côté de son entité), son implémentation Drizzle dans `apps/api/src/infrastructure/<contexte>/`.
- **Un appel à Claude** passe par `packages/claude`. Ni `apps/api` ni le domaine n'importent le SDK Anthropic.
- **Ce qui traverse le réseau** (corps de requête, réponse, codes d'erreur) est un schéma Zod de `packages/shared`.
- **Une lecture de l'API côté web** est un hook sur TanStack Query, avec sa clé dans `apps/web/src/data/keys.ts` : `public` pour ce qui est le même pour tous, `account` pour ce qui dépend de l'utilisateur (vidé à la déconnexion).
- **Une route publique ne demande pas de jeton** : carte, domaines, notions, fiches, bibliothèque, découverte, page d'un quiz. Ne pas mettre une de ces pages derrière la connexion.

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

## Base de données : dev → main

Deux branches Neon : `dev` (développement, tests d'intégration) et `main` (la production). Chaque question de la banque a été vérifiée et payée sur une clé Anthropic : aucune ne doit être perdue. **Quand une session a introduit une migration ou généré des questions en `dev`, avant sa fin :**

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
- Une tâche qui touche `TerraMap`, `PlaceSheet` ou leurs stories lance aussi `pnpm test:storybook`.

## Documentation à jour

Une fonctionnalité, une route, un script ou un composant qui change met à jour sa doc dans la même tâche : `README.md` (fonctionnement, pages, scripts), `docs/` pour les détails, `packages/ui/README.md` et la story pour le design system. Ce fichier se met à jour quand une règle ou la structure du repo change.

## Suivi

La feuille de route vit dans `docs/roadmap.md`, les idées mises de côté dans `docs/ideas.md`. L'avancement est suivi en issues dans le projet GitHub lemmanade : une issue par tâche, les idées à investiguer en `[EPIC]`. Un commit cite son issue (`Refs #n`).

## Déploiement

On ne déploie que par un tag git `v*` (Render, branche Neon `main`) : pousser sur `main` ne déploie rien. Voir [docs/deployment.md](docs/deployment.md).

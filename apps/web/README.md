# @terramath/web

L'interface de TerraMath : React 19 et [Vite](https://vite.dev), construite avec le design system
[`@terramath/ui`](../../packages/ui/README.md). Elle lit l'API par TanStack Query et partage son contrat avec elle
(`@terramath/sdk`).

Ce que fait chaque page est décrit par sujet dans [`docs/`](../../docs/) ; la liste des pages est dans le
[README racine](../../README.md#les-pages).

```
src/App.tsx      les routes et la barre du haut
src/pages/       une page par fichier ; leurs CSS Modules ne font que de la mise en page
src/pageState.ts l'état d'une lecture pour les pages (l'erreur du SDK devient un message français)
src/auth/ byok/ student/ notions/ quiz/ usage/   par sujet : les hooks de lecture et les utilitaires purs
src/i18n/        les libellés français des clés stockées
src/math/        le rendu Markdown + LaTeX
src/theme/       les préférences d'affichage
src/routing/     l'ancre React Router donnée au design system (LinkProvider)
```

## Lancer

```zsh
cp apps/web/.env.example apps/web/.env   # VITE_NEON_AUTH_URL : l'URL Neon Auth de la branche dev (publique)
pnpm dev                                 # depuis la racine : web sur http://localhost:5173
pnpm build                               # depuis la racine : build de production
```

En dev, Vite relaie `/api/*` vers l'API.

## Règles

- **Toute l'interface passe par le design system.** Pas de `<button>` stylé à la main, pas d'autre librairie
  d'UI ; ce qui manque s'ajoute d'abord dans `packages/ui`. Les règles complètes : [README du design
  system](../../packages/ui/README.md).
- **Seul ce que voit l'utilisateur est en français** : les textes, et les adresses des pages (`/bibliotheque`,
  `/parametres`). Les valeurs stockées sont des clés anglaises stables (`series`, `correct`…), traduites pour
  l'affichage dans `src/i18n/labels.ts`. L'API renvoie des codes d'erreur ; c'est ici qu'ils sont traduits.
- **Une lecture de l'API est un hook** sur TanStack Query, avec sa clé dans `packages/sdk/src/cache/keys.ts`.

## La navigation

**La barre du haut** porte « La bibliothèque » et « Les domaines » pour tout le monde. Un utilisateur connecté y
trouve aussi « La carte » et « Les quiz » ; un visiteur, sur les pages publiques, « La carte » et « Le citron ». Le
**menu du compte** ne garde que les Paramètres, « Le citron » et la déconnexion. Hors de l'accueil, le lien de
gauche y ramène.

Deux anciennes adresses redirigent : `/registre` vers `/quiz`, `/consommation` vers `/parametres/consommation`.

## Le cache

Toutes les lectures de l'API passent par **TanStack Query**
([doc](https://tanstack.com/query/latest/docs/framework/react/overview)) : un seul cache pour l'app
(`@terramath/sdk/cache`, voir [packages/sdk](../../packages/sdk/README.md)). Une page déjà visitée s'affiche tout de suite, puis se met à jour si ses données ont vieilli.

- **Deux familles de clés** (`keys`, dans le SDK) :
  - `public` (carte, notions, fiches, bibliothèque, découverte) : fraîches **5 minutes**, comme le
    `Cache-Control: public, max-age=300` de l'API ;
  - `account` (quiz, consommation, clé API, étudiant) : **revalidées à chaque visite**, et **vidées quand
    l'utilisateur change** (déconnexion, session expirée, autre compte), par `useAccountCache`.
- **Polling** : la liste des quiz se recharge toutes les 5 secondes tant qu'un quiz est en préparation, un quiz
  toutes les 3 secondes tant qu'une correction tourne.
- **Après une action** : la réponse de l'API est écrite directement dans le cache ; ce qu'elle rend périmé est
  invalidé et se recharge.
- **Échecs** : une erreur `4xx` n'est pas retentée, une panne réseau ou serveur l'est une fois. Des données déjà
  affichées restent à l'écran si un rafraîchissement échoue.

Les hooks (`useQuiz`, `useRegistry`, `useNotion`, `useStudent`…) rendent un état
`{ kind: "loading" | "ok" | … }` : les pages ne voient pas le cache. Le SDK fournit `queryState`, qui garde
l'erreur d'un échec ; `pageState` (`src/pageState.ts`) la traduit en message français, car le SDK ne connaît aucun
texte d'interface.

## Le rendu des formules

- **Markdown + LaTeX** avec `react-markdown`, `remark-math` et `rehype-katex`, sans HTML brut. Les `$$…$$`
  écrits en ligne sont mis sur leurs propres lignes pour être centrés.
- `katex` doit rester sur la même version que celle de `rehype-katex` (0.16) : la feuille de style et le HTML
  doivent venir de la même version.
- **Partout dans l'app** : `src/math/Md.tsx`, un `Prose` du design system autour d'un `MathText`. Le design
  system, lui, ne connaît pas KaTeX : le contenu rendu lui est passé en slot.

## L'affichage

Le bouton œil de l'en-tête, ou « Régler l'affichage » dans la section Compte des Paramètres, ouvre une modale de
préférences, appliquées tout de suite et gardées **sur l'appareil seulement** (`localStorage`, clé
`TerraMath:display`, rien en base) :

- **Thème** (auto, clair, sombre) et **Taille du texte** (petite, normale, grande, très grande) ;
- trois interrupteurs : **Contraste renforcé**, **Animations réduites**, **Daltonien friendly**.

Tant que le lecteur n'y a pas touché, « Contraste renforcé » reflète le réglage de l'appareil
(`prefers-contrast`). Des animations réduites demandées par l'appareil (`prefers-reduced-motion`) s'appliquent
toujours.

`src/theme/displayPreferences.ts` lit et valide le stockage, puis pose les attributs sur `<html>`
(`data-theme`, `data-contrast`, `data-motion`, `data-text-size`, `data-palette`) que lisent les tokens du design
system. `index.html` applique les mêmes règles avant le premier affichage, pour éviter tout flash.

## Tests

```zsh
pnpm test --project web
```

Les utilitaires purs du front, sans navigateur : LaTeX, graphique de consommation, préférences d'affichage,
filtres de la carte et de la bibliothèque, niveau de l'étudiant, cache. Le rendu des composants se vérifie dans
le Storybook du design system.

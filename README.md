# lemmanade 🍋

Des quiz de mathématiques courts et élégants (L1 → M1). L'utilisateur répond, Claude génère les questions et corrige, comme un professeur.

Inspiré de [Petit Lemme](docs/petit-lemme.md), la description produit d'origine.

## Structure

```
apps/web         React 19 + Vite, sur le design system @lemmanade/ui (thèmes clair/sombre, préférences d'affichage)
apps/api         Hono sur Node — seul endroit qui parlera à Claude
packages/domain  Modèle métier en TypeScript pur, une entrée par contexte (voir docs/architecture.md)
packages/claude  Tout ce qui parle à Claude, derrière une classe ClaudeModule : un module par besoin métier, anthropic/ pour le SDK
packages/shared  Schémas Zod + types partagés (Quiz, Question, Grade…)
packages/ui      Design system « Carnet » (tokens, composants, Storybook)
```

Monorepo en workspaces pnpm. `@lemmanade/shared` et `@lemmanade/ui` sont consommés directement en source TypeScript (pas d'étape de build).

Design system : `pnpm storybook` (http://localhost:6006), ou en ligne sur https://aigouassel.github.io/lemmanade/. Voir [packages/ui](packages/ui/README.md).

## Conventions

- **Le code est en anglais** : noms de fichiers, identifiants, tables et colonnes SQL, routes, commentaires, tests, messages de commit.
- **Seul ce que voit l'utilisateur est en français** : textes de l'interface. Les valeurs stockées sont des clés anglaises stables (`series`, `correct`…), traduites pour l'affichage dans `apps/web/src/i18n/labels.ts`.
- L'API renvoie des codes d'erreur (`{ "error": "invalid_token" }`) ; le front les traduit.
- La documentation (`README.md`, `docs/`) reste en français.

## Démarrer

```zsh
pnpm install
cp apps/api/.env.example apps/api/.env   # DATABASE_URL + NEON_AUTH_URL (branche Neon dev) + BYOK_MASTER_KEYS
cp apps/web/.env.example apps/web/.env   # VITE_NEON_AUTH_URL (même branche)
pnpm --filter @lemmanade/api db:migrate
pnpm dev        # web sur http://localhost:5173, api sur http://localhost:8787/api
# connecte-toi une première fois dans l'app, puis :
pnpm --filter @lemmanade/api db:seed toi@exemple.fr   # 3 quiz d'exemple pour ce compte
```

En dev, Vite relaie `/api/*` vers l'API.

## Données côté front : le cache

Toutes les lectures de l'API passent par **TanStack Query** ([doc](https://tanstack.com/query/latest/docs/framework/react/overview)) : un seul cache pour l'app (`apps/web/src/data/`). Une page déjà visitée s'affiche tout de suite, depuis le cache, puis se met à jour si ses données ont vieilli.

- **Deux familles de clés** (`data/keys.ts`) :
  - `public` (carte, notions, fiches, bibliothèque, découverte) : fraîches **5 minutes**, comme le `Cache-Control: public, max-age=300` de l'API ;
  - `account` (registre, quiz, consommation, clé API) : **revalidées à chaque visite**, et **vidées quand l'utilisateur change** (déconnexion, session expirée, autre compte), par `useAccountCache`.
- **Polling** : le registre se recharge toutes les 5 secondes tant qu'un quiz est en préparation, un quiz toutes les 3 secondes tant qu'une correction tourne (`refetchInterval`).
- **Après une action** : la réponse de l'API (quiz mis à jour, statut de la clé) est écrite directement dans le cache ; ce qu'elle rend périmé (registre, consommation) est invalidé et se recharge.
- **Échecs** : une erreur `4xx` n'est pas retentée, une panne réseau ou serveur l'est une fois. Des données déjà affichées restent à l'écran si un rafraîchissement échoue.
- **Un quiz de la découverte** est gardé une fois chargé : un quiz prêt ne change plus.

Les hooks (`useQuiz`, `useRegistry`, `useNotion`…) gardent leur forme `{ kind: "loading" | "ok" | … }` : les pages ne voient pas le cache.

## Authentification

[Neon Auth](https://neon.com/docs/auth/overview) (Managed Better Auth), provisionné par branche Neon :

- le front se connecte par **code à usage unique par email** ou **Google** (`@neon/neon-js`) ;
- il envoie à l'API le JWT de session (`Authorization: Bearer`, valable 15 min) ;
- l'API vérifie la signature avec le JWKS de la branche (`jose`, EdDSA) — sans appel réseau par requête ;
- `user_profile.id` = `neon_auth.user.id` : le profil applicatif est créé à la première requête.
- **L'étudiant** (`student`, une ligne par profil, créée avec lui) porte le **niveau auquel l'utilisateur s'identifie** (L1–L2, L3, M1), vide tant qu'il n'en a déclaré aucun. C'est une déclaration, pas une mesure tirée des quiz. `GET /api/student` renvoie `{ level }` ; `PUT /api/student/level` avec `{ level }` le déclare ou le change (`400 invalid_level` sinon) ; une fois déclaré, il se change mais ne se retire pas. Sans niveau, l'app n'est pas personnalisée.
- **Où il se déclare** : une **modale d'accueil** le demande à la première connexion, sans obliger à répondre (« Plus tard ») ; elle s'affiche si et seulement si elle n'a jamais été fermée dans ce navigateur (clé `lemmanade:student-welcome` du `localStorage`), et s'ouvre sur le niveau déjà déclaré s'il y en a un. Ensuite, la page **Paramètres** (`/parametres`, section « Niveau ») permet de le choisir ou de le changer.
- **Ce qu'il change** : sur `/carte`, les notions des autres niveaux sont voilées par la brume, et chaque domaine affiche « x / y à ton niveau ».

Compte de test sur la branche `dev` : `dev@lemmanade.local`, mot de passe dans `apps/api/.env` (`DEV_TEST_PASSWORD`).

> Neon Auth doit être activé sur une branche avant d'y appliquer les migrations (la `0002` référence `neon_auth.user`).
> `db:migrate` le vérifie d'abord (`src/db/check-neon-auth.ts`) et s'arrête avec un message explicite sinon.

## Clé API Anthropic (BYOK)

Chaque utilisateur fournit sa propre clé API Anthropic (page **Paramètres**, `/parametres`) : les appels à Claude sont facturés sur son compte.

- **Vérifiée avant d'être enregistrée** : l'API appelle `GET /v1/models` avec la clé (aucun token consommé). Une clé refusée (401/403) ou invérifiable (réseau, 429, 5xx) n'est jamais stockée.
- **Chiffrée** en AES-256-GCM (`apps/api/src/byok/keyring.ts`), avec l'id de l'utilisateur comme donnée authentifiée : une clé chiffrée recopiée sur la ligne d'un autre utilisateur ne se déchiffre pas.
- **Jamais renvoyée**, même à son propriétaire : l'API n'expose que `sk-ant-…abcd` et la date de vérification.
- **Clé maîtresse** : `BYOK_MASTER_KEYS` dans `apps/api/.env`, au format `version:base64`, séparées par des virgules ; la version la plus haute chiffre, les autres restent lisibles.

```zsh
echo "BYOK_MASTER_KEYS=1:$(openssl rand -base64 32)" >> apps/api/.env
```

> Perdre la clé maîtresse rend les clés enregistrées illisibles (les utilisateurs devront les ressaisir).
> Rotation : ajouter `,2:<nouvelle clé>` ; les nouvelles clés sont chiffrées en v2, les anciennes restent lisibles en v1.

## Accueil, quiz et barre de navigation

- **`/`** : la page d'accueil pour un visiteur, qui présente l'app en trois temps (explorer la carte, étudier les fiches, s'entraîner avec les quiz) et mène à l'inscription, à la bibliothèque et au mode découverte ; pour un utilisateur connecté, un **accueil provisoire** (un état vide qui mène aux quiz), en attendant mieux.
- **`/quiz`** (connecté seulement, page « Quiz ») : la liste des quiz, regroupés par jour sous un intertitre de date, et le bouton « Nouveau quiz ». Chaque quiz porte un titre tiré au hasard à sa création ([faker](https://fakerjs.dev/), un adjectif et un nom anglais : « Silent Orbit ») pour distinguer les quiz d'un même jour. L'ancienne adresse `/registre` y redirige.
- **La barre** porte « Les quiz » (connecté), puis « La bibliothèque » et « Les domaines » (tout le monde, sur toutes les pages), et pour un visiteur sur les pages publiques « La carte » et « Le citron ». Hors de l'accueil, le lien de gauche ramène à l'accueil.

## Génération d'un quiz

Le bouton « Nouveau quiz » de la liste des quiz appelle `POST /api/quizzes`, qui **compose** le quiz à partir de la [banque de questions](docs/question-bank.md), partagée par tous les utilisateurs :

- **Chaque niveau** reçoit, si la banque en a une, une question que l'utilisateur n'a jamais vue (tirée au hasard, trois domaines différents).
- **Banque suffisante** : le quiz est prêt tout de suite (`201`), sans appel à Claude, pour 0 $.
- **Sinon** : réponse `202` avec un quiz `generating`, et Claude génère en tâche de fond **seulement les niveaux manquants**. Le quiz passe ensuite `ready` ou `failed` (avec une raison). Le registre se recharge toutes les 5 secondes tant qu'un quiz est en préparation.

Le pipeline (la politique dans `packages/domain/src/quiz/`, les appels à Claude dans `packages/claude/`) suit la spec de [Petit Lemme](docs/petit-lemme.md) :

1. **Domaines choisis par le code** : pour les niveaux à générer, les moins récemment vus par l'utilisateur (jamais vus d'abord), hors domaines déjà dans le quiz, répartis au hasard sur les niveaux.
2. **Rédaction** par Claude Opus 5.5 (effort `high`, sortie structurée), en évitant les énoncés déjà posés dans le domaine.
3. **Vérification à l'aveugle** : dans une conversation neuve, Claude résout l'énoncé *sans voir* la solution, puis compare. En cas de désaccord, la question est régénérée (3 essais au plus, sinon échec `unverified`).
4. **Références** via `web_search` et `web_fetch` : seules les URL renvoyées par les serveurs d'Anthropic (résultats de recherche ou pages ouvertes) sont gardées. Une question sans référence reste publiée.

Les niveaux à générer tournent en parallèle ; un échec n'arrête pas les autres, et les questions terminées rejoignent la banque même si le quiz échoue. Tous les appels utilisent la clé de l'utilisateur, avec le *fallback* côté serveur d'Anthropic en cas de refus de sécurité.

- **Une génération à la fois par utilisateur** : garantie par un index unique partiel (`quiz_one_generating_per_user_idx`).
- **Redémarrage de l'API** : les quiz restés `generating` passent `failed` / `interrupted` au démarrage.
- **Coût** : chaque réponse de Claude (refus compris) est comptée, puis la génération entière est enregistrée dans `claude_usage` : tokens bruts, recherches web, et coût en micro-dollars figé aux prix du jour (`packages/claude/src/anthropic/pricing.ts`, à mettre à jour si Anthropic change ses prix). Une génération échouée est comptée aussi, et sa ligne survit au retrait du quiz. Le registre affiche le coût de chaque quiz, avec le détail au survol ; une question reprise de la banque ne coûte rien (« 0,00 $US » pour un quiz entièrement issu de la banque).

## Page d'un quiz

- **Route** : `/quiz/:slug`, le titre du quiz en minuscules et tirets (« Silent Orbit » → `silent-orbit`), unique parmi tous les quiz (colonne générée `quiz.slug`). La page est **publique**, pour qu'un quiz se partage par son adresse : `GET /api/quizzes/by-slug/:slug` (jeton facultatif) donne à son auteur la page complète, et à tout autre, connecté ou non, **les énoncés seuls** (ni réponses, ni corrections, ni solutions), avec un lien pour l'essayer en mode découverte. Les actions (répondre, corriger) passent toujours par l'id du quiz, que seul l'auteur reçoit. Seuls les quiz prêts ont une page.
- **En-tête** : le titre du quiz, et en petit dessous le jour, les notes et le coût.
- **Rendu** : Markdown + LaTeX (`react-markdown`, `remark-math`, `rehype-katex`), sans HTML brut. Les `$$…$$` écrits en ligne sont mis sur leurs propres lignes pour être centrés. `katex` doit rester sur la même version que celle de `rehype-katex` (0.16) : la feuille de style et le HTML doivent venir de la même version.
- **Tags** : la couleur d'un domaine dépend de sa branche des mathématiques, comme dans la liste des quiz : voir [Tags de domaine](docs/domain-tags.md).
- **Réponses** : `PUT /api/quizzes/:id/answers/:position`, texte non vide de 20 000 caractères au plus. Modifier une réponse efface sa correction ; renvoyer le même texte la garde.
- **Solution** : l'API ne l'envoie qu'une fois la question répondue (solution, explication, références). Ce n'est pas la page qui la cache : elle n'arrive pas dans le navigateur avant.

## Mode découverte

Sans compte, `/decouverte` (bouton « Mode découverte » de la landing page) tire au hasard un quiz prêt existant, celui de quelqu'un, puis met son slug dans l'adresse (`/decouverte/:slug`, partageable). On y voit ses énoncés, jamais les réponses de son auteur ; sans Claude et sans rien enregistrer, la solution s'affiche après chaque réponse, sans verdict. Routes publiques `GET /api/discovery` (un slug au hasard), `GET /api/discovery/:slug` et `POST /api/discovery/questions/:id/reveal`. Détails, règles et choix d'implémentation : [Mode découverte](docs/discovery-mode.md).

## Affichage

Le bouton œil de l'en-tête (et « Affichage… » dans le menu du compte) ouvre une modale de préférences, appliquées tout de suite et gardées **sur l'appareil seulement** (`localStorage`, clé `lemmanade:display`, rien en base) :

- à gauche, **Thème** (auto, qui suit l'appareil ; clair ; sombre) et **Taille du texte** (petite, normale, grande, très grande) ;
- à droite, trois interrupteurs : **Contraste renforcé**, **Animations réduites**, **Daltonien friendly**.

Tant que le lecteur n'y a pas touché, « Contraste renforcé » reflète le réglage de l'appareil (`prefers-contrast`) ; un choix l'emporte ensuite dans les deux sens. Des animations réduites demandées par l'appareil (`prefers-reduced-motion`) s'appliquent toujours : l'interrupteur est alors allumé et désactivé.

`apps/web/src/theme/displayPreferences.ts` lit et valide le stockage (un champ inconnu reprend sa valeur par défaut ; l'ancienne clé `lemmanade:color-mode` est reprise), résout chaque choix face au système et pose les attributs sur `<html>` (`data-theme`, `data-contrast`, `data-motion`, `data-text-size`, `data-palette`) que lisent les tokens du DS. `index.html` applique les mêmes règles avant le premier affichage, pour éviter tout flash.

## Le citron mathématique

`/citron`, ouverte à tous (lien « Le citron » centré dans la barre du haut pour un visiteur, sur la landing page et sur `/citron` même ; entrée « Le citron » du menu du compte une fois connecté), présente le citron comme objet mathématique remarquable : définition, angle des pointes, vesica piscis (Euclide, les cathédrales), volume, courbure totale (Gauss-Bonnet), ombilics (Berry et Hannay, Poincaré-Hopf) et topologie. Chaque énoncé est encadré, sa preuve repliée ; les théorèmes cités renvoient à des références en fin de page.

- **Écriture** : troisième personne, humour léger réservé aux titres de section.
- **Fin de page** : « Place aux questions. » et le bouton « Essayer un quiz » (vers `/decouverte`) ne s'affichent que pour un visiteur ; un utilisateur connecté a ses quiz.
- **Code** : `apps/web/src/pages/lemon/` : `LemonPage.tsx` (le texte, en Markdown + LaTeX via `Md`) et `blocks.tsx` (les références). Sections, énoncés, preuves et cartes sont des composants du DS (`Section`, `Statement`, `Proof`, `CardGrid`).
- **Texte avec formules, partout dans l'app** : `apps/web/src/math/Md.tsx`, un `Prose` du DS autour d'un `MathText`, avec le `tone` de `Prose` (`default`, `ink`, `verdict`). Un `MathText` seul ne sert que dans un emplacement qui apporte sa propre typographie (`GradingBlock`, l'aperçu de la réponse).
- **Sommaire** : `TableOfContents` du DS flotte à droite à partir de 1200 px ; les ancres sont lisibles (`/citron#volume`, `/citron#pour-aller-plus-loin`).
- [docs/citron-mathematique.md](docs/citron-mathematique.md) reste la note de référence du dépôt, indépendante de la page.

## Correction d'une réponse

- **Déclenchement** : bouton « Faire corriger » sur une réponse enregistrée et pas encore corrigée, `POST /api/quizzes/:id/answers/:position/grading` (202). Une correction par version de la réponse : pour en obtenir une nouvelle, il faut modifier la réponse.
- **Ce que lit Claude** (Opus 5.5, effort high) : l'énoncé, la solution de référence vérifiée, et la réponse. La réponse peut contenir une demande (« rappelle-moi la définition… ») : Claude y répond. Une demande d'aide sans tentative compte comme « faux ».
- **Ce qu'il renvoie** : une note (juste, partiel, faux), un verdict court et une correction détaillée qui nomme les théorèmes utilisés, tous deux adaptés à ce que l'utilisateur a écrit.
- **Hors sujet** : ce qui n'a rien à voir avec l'exercice ni avec les notions qu'il mobilise (« quel temps fait-il ? », un poème, du code) reçoit la note `off_topic`. Claude n'y répond pas ; le verdict et la correction affichés sont un refus fixé par l'app (`OFF_TOPIC` dans `packages/claude/src/answer-grading/prompts.ts`), quoi qu'ait écrit le modèle. Une demande d'aide liée à l'exercice n'est jamais hors sujet ; dans le doute, Claude corrige. Le web l'affiche pour l'instant comme « faux » ([#50](https://github.com/aigouassel/lemmanade/issues/50)).
- **Tâche de fond** : `answer.grading_status` vaut `grading` pendant la correction (la page interroge l'API toutes les 3 s), `failed` en cas d'échec, avec la même raison qu'une génération. Le résultat n'est écrit que si le texte corrigé est toujours celui de la réponse : une réponse modifiée entre-temps n'hérite pas d'une correction périmée. Au démarrage, une correction restée en cours est marquée `interrupted`.
- **Coût** : enregistré dans `claude_usage` avec `purpose = 'grading'`, et compté dans le coût du quiz.

## Consommation

- **Page** : `/consommation`, depuis le menu du compte. En tête, le total depuis la création du compte (date de `user_profile.created_at`), puis la part de la génération et celle de la correction.
- **Par période** : `GET /api/usage?period=day|week|month&tz=<fuseau IANA>` renvoie les 30 derniers jours, 12 dernières semaines ou 12 derniers mois, période en cours comprise, périodes vides incluses. Le découpage se fait dans le **fuseau du navigateur** (`Intl.DateTimeFormat().resolvedOptions().timeZone`), les semaines commencent le lundi (`date_trunc('week')` de Postgres). Un appel à 0 h 30 à Paris compte donc pour ce jour-là, pas pour la veille en UTC.
- **Affichage** : histogramme empilé (génération en bas, correction au-dessus), dessiné en HTML/CSS sans librairie de graphiques, avec une info-bulle au survol ou au focus clavier ; le même détail en tableau en dessous (périodes avec consommation seulement). Les deux couleurs viennent d'une palette vérifiée pour les daltonismes, dans les deux thèmes.
- **Montants** : calculés avec la grille de prix figée à chaque appel (voir « Génération d'un quiz »). Ils restent une estimation : le montant facturé fait foi dans la Console Anthropic.

## Notions

Les questions de la banque sont rattachées à des **notions** (« diagonalisation », « théorème de Rouché »…), reliées en graphe par des liens de prérequis et des liens « à explorer ». 347 notions couvrent les 15 domaines, de L1 à M1. Le graphe est écrit à la main dans `apps/api/src/db/notions/`, validé (aucun cycle, aucun prérequis d'un niveau plus avancé) puis synchronisé sur chaque branche par `db:seed-notions`. La page publique `/carte` le montre (voir ci-dessous) ; c'est aussi le socle des [fiches](docs/study-sheets.md). Détails, règles des slugs et validation : [Notions](docs/notions.md).

### La carte des notions

`/carte`, ouverte à tous (lien « La carte » dans la barre pour les visiteurs, dans le menu du compte une fois connecté), dessine le graphe sur toute la hauteur de la fenêtre avec le composant `TerraMap` du DS. Elle s'ouvre sur les 15 domaines, une grille de cases nommées, chacune avec son nombre de notions et ses 8 notions les plus reliées ; en zoomant, les titres des notions et leurs liens apparaissent (une dépendance porte une pointe à mi-chemin). On s'y déplace en glissant, à la molette, en pinçant ou au clavier. Sur un téléphone tenu à la verticale, la carte laisse place à une invitation à le tourner (une page web ne peut pas imposer l'orientation), avec un accès à la liste. Les filtres par niveau et par domaine **estompent** ce qu'ils écartent, sans rien déplacer. La vue **Liste** dit la même chose en texte (domaines, notions, prérequis), avec les mêmes filtres, qui y masquent. Chaque notion a sa page, `/notions/:slug`, publique aussi : ses prérequis, ce à quoi elle mène, ses notions à explorer, en liens, et le nombre de questions de la banque qui la touchent ; on y arrive depuis la vue Liste, ou depuis la carte : en survolant une notion (ou en la choisissant, au doigt), sa fiche s'ouvre avec son niveau et un lien vers sa page, dans un nouvel onglet. L'index `/domaines` (dans la barre, et lié depuis la carte et la bibliothèque) liste les quinze domaines sur deux colonnes, chacun avec son nombre de notions par niveau ; chaque domaine a sa page, `/domaines/:domain` (clé anglaise : `/domaines/linear-algebra`), publique : une courte présentation, puis le **programme par niveau** (L1–L2, L3, M1, choisi dans l'adresse avec `?niveau=`), c'est-à-dire ses notions dans l'ordre des prérequis, chacune liée à sa page et à ses fiches ; il est calculé dans le navigateur à partir du graphe ([détails](docs/notions.md#le-programme-dun-domaine)). Les pages d'un domaine, d'une notion et d'une fiche commencent par un **fil d'Ariane** (composant `Breadcrumb` du DS), toujours enraciné dans l'index des domaines, quel que soit le chemin suivi pour y arriver : Domaines › Algèbre linéaire › L1–L2 › Diagonalisation › Fiche de cours ; le niveau mène au programme du domaine à ce niveau (`/domaines/linear-algebra?niveau=L1-L2`), et le titre de la page reste le `<h1>` sous le fil. Données : `GET /api/notions` et `GET /api/notions/:slug`, publiques. Détails : [Notions](docs/notions.md#la-carte).

## Fiches

Une **fiche** est écrite pour une notion, en deux types : la **fiche de cours** (définitions, théorèmes avec l'idée de leur preuve, exemples) et la **fiche méthode** (quand l'utiliser, étapes, pièges, exemple traité). Son contenu est **structuré** (`packages/shared/src/sheet.ts`), chaque texte en Markdown avec LaTeX. La banque en garde une par notion et par type ; les fiches privées viendront ensuite.

- **Lecture** : la page d'une notion liste ses fiches ; chacune a sa page, `/fiches/:id`, publique (`GET /api/sheets/:id` ; une fiche privée d'un autre répond comme une fiche absente, `404`).
- **La bibliothèque** (`/bibliotheque`, publique, lien « La bibliothèque » dans la barre pour tout le monde, sur toutes les pages) est une page de recherche, sans titre visible : à gauche, une colonne qui reste en vue pendant le défilement, avec une recherche sur le titre (sans tenir compte des majuscules ni des accents), des cases pour le niveau, et un menu pour choisir un ou plusieurs domaines, affichés sous lui en tags retirables, chaque option avec le nombre de notions qu'elle donnerait ; à droite, **une ligne par notion** qui a au moins une fiche en banque (notion, cours, méthode, domaine, niveau), sous le nombre de résultats. Les colonnes Cours et Méthode sont cochées quand la fiche existe ; toute la ligne mène à la page de la notion, qui liste ses fiches. Les filtres sont gardés dans l'adresse (`?q=…&niveau=…&domaine=…`), pour partager une recherche. Données : `GET /api/sheets`, sans le contenu des fiches, regroupées par notion côté front.
- **Fiches écrites à la main** : `apps/api/src/db/sheets/`, un fichier par notion, synchronisées par `db:seed-sheets` (validées : schéma du type, notion connue, une par type, formules fermées).
- **À venir** : génération et relecture critique par Claude, fiches privées sur mesure. Conception : [Fiches](docs/study-sheets.md).

## Base de données

Postgres sur [Neon](https://neon.tech), projet `lemmanade` (`aws-eu-central-1`, Postgres 18) :

| Branche Neon | Usage                                                   |
| ------------ | ------------------------------------------------------- |
| `main`       | future prod — Neon Auth activé, migrations à jour, reçoit la banque de questions de `dev` |
| `dev`        | développement local, peut être réinitialisée depuis `main` |

Schéma et migrations avec [Drizzle](https://orm.drizzle.team) : `apps/api/src/db/schema.ts` → `apps/api/drizzle/*.sql`.
Utiliser l'URL de connexion **directe** (sans `-pooler`).

### Règle : aucune question générée en dev n'est perdue

Chaque question est vérifiée et payée sur une clé Anthropic : **avant la fin de chaque session de développement**,
la banque de `dev` est copiée sur `main`.

```sh
pnpm --filter @lemmanade/api db:migrate:main   # d'abord : toutes les migrations sur main
pnpm --filter @lemmanade/api db:copy-bank      # puis : questions + références, dev → main
```

- `db:copy-bank` refuse de copier si `dev` ou `main` n'a pas toutes les migrations du dépôt.
- La copie est idempotente : une question garde son `id` sur les deux branches, et une question déjà présente
  sur `main` (même `id`, ou même niveau, domaine et énoncé) est ignorée.
- Seule la banque est copiée (`question`, `reference`) : quiz, réponses et questions vues dépendent des comptes,
  propres à chaque branche.
- Ne jamais réinitialiser ni supprimer `dev` sans avoir fait cette copie.
- La copie n'emporte pas les notions des questions : quand les fichiers de notions changent, ou après avoir copié
  de nouvelles questions, lancer `db:seed-notions` et `db:seed-notions:main` (voir [Notions](docs/notions.md)).
- Les fiches écrites à la main se synchronisent de la même façon : `db:seed-sheets` et `db:seed-sheets:main`, après les notions.

`apps/api/.env` contient pour cela `MAIN_DATABASE_URL` (URL directe de `main`, jamais commitée).

## Tests

[Vitest](https://vitest.dev), un seul `pnpm test` à la racine, découpé en projets :

| Projet     | Ce qui est testé                                   | Besoins                         |
| ---------- | -------------------------------------------------- | ------------------------------- |
| `domain`   | règles métier pures : graphe de notions, lecture des fiches, politique de vérification d'une question, choix des domaines et des questions de la banque, tâches de génération et de correction (repositories en mémoire), cumul de la consommation | aucun |
| `shared`   | contrat de données (schémas Zod, score)            | aucun                           |
| `ui`       | logique pure du DS : disposition de la carte (déterminisme, grille de cases égales), niveaux de zoom et dévoilement de la brume, choix des nœuds montrés de loin, coupure des libellés | aucun |
| `web`      | utilitaires purs du front (normalisation du LaTeX, échelle et libellés du graphique de consommation, lecture et résolution des préférences d'affichage, filtres et vue liste de la carte, notions hors du niveau de l'étudiant et condition d'affichage de la modale d'accueil, recherche et filtres de la bibliothèque, états et politique de nouvel essai du cache) | aucun |
| `claude`   | les adaptateurs Claude : rédaction, vérification à l'aveugle, références (filtre des URL vues), correction, vérification des clés, tarification | aucun — réponses d'Anthropic simulées |
| `api:unit` | JWT et middleware d'auth, chiffrement BYOK, validation des fiches et des questions écrites à la main, du graphe réel | aucun — clés générées en test |
| `api:int`  | `/api/quizzes` (registre, génération, retrait, page d'un quiz, réponses), `/api/usage` (découpage par fuseau), `/api/anthropic-key`, `/api/student` (inscription à la première requête, niveau déclaré puis changé, retrait refusé), `/api/notions`, `/api/notions/:slug`, `/api/sheets` et `/api/sheets/:id` contre la vraie base | `apps/api/.env` (branche `dev`) + compte `dev@lemmanade.local` |

Les tests d'intégration s'exécutent chacun dans une **transaction annulée** : la branche `dev` n'est jamais modifiée.
Aucun test n'appelle Anthropic ni n'utilise de vraie clé : le vérificateur et les étapes de génération sont remplacés par des faux, et la clé maîtresse par une clé jetable.
Filtrer un projet : `pnpm test --project api:unit`.

À part, **`pnpm test:storybook`** lance les stories de la rubrique *Carte* du design system dans un vrai navigateur (Chromium sans fenêtre, via Playwright) : chaque page doit s'afficher, réussir ses interactions (survol d'une notion, fiche, niveau du lecteur) et passer les règles d'accessibilité axe. Il n'est pas dans `pnpm test`, qui reste sans navigateur. Première fois sur une machine : `pnpm --filter @lemmanade/ui exec playwright install chromium --only-shell`.

## Scripts

| Commande                                      | Effet                                       |
| --------------------------------------------- | ------------------------------------------- |
| `pnpm dev`                                    | web + api en parallèle, avec rechargement   |
| `pnpm typecheck`                              | vérification des types de tous les packages |
| `pnpm check:css-vars`                        | vérifie que chaque `var(--…)` du front et du DS est définie (`scripts/check-css-vars.ts`) |
| `pnpm sample-titles` | affiche 20 titres faker adjectif + nom (sans la liste noire) et 20 titres de chansons, pour juger les listes de mots (`scripts/sample-titles.ts`) |
| `pnpm test` / `pnpm test:watch`               | tests Vitest (une fois / en continu)        |
| `pnpm test:storybook`                         | stories de la Carte, dans un navigateur     |
| `pnpm build`                                  | build de production du front                |
| `pnpm --filter @lemmanade/api start`          | lance l'API (lit `.env` s'il existe ; sert le front si `WEB_DIST_DIR` est défini) |
| `pnpm --filter @lemmanade/api db:generate`    | génère une migration SQL depuis le schéma   |
| `pnpm --filter @lemmanade/api db:migrate`     | applique les migrations en attente (`dev`)  |
| `pnpm --filter @lemmanade/api db:migrate:main` | applique les migrations en attente sur `main` |
| `pnpm --filter @lemmanade/api db:copy-bank`   | copie la banque de questions de `dev` vers `main` |
| `pnpm --filter @lemmanade/api db:seed <email>` | (ré)initialise 3 quiz pour un compte        |
| `pnpm --filter @lemmanade/api db:seed-bank`   | ajoute à la banque de `dev` les questions rédigées de `src/db/bank-questions.ts` et `src/db/notion-questions/` (liens vérifiés, sans doublon) |
| `pnpm --filter @lemmanade/api db:seed-notions` | synchronise le graphe de notions de `src/db/notions/` sur `dev` (validé, idempotent) |
| `pnpm --filter @lemmanade/api db:seed-notions:main` | idem sur `main` |
| `pnpm --filter @lemmanade/api db:seed-sheets` | synchronise les fiches écrites à la main de `src/db/sheets/` sur `dev` (validées, une par notion et par type, remplacées si elles changent) |
| `pnpm --filter @lemmanade/api db:seed-sheets:main` | idem sur `main` |
| `pnpm --filter @lemmanade/api db:backfill-quiz-titles` | titre faker pour les quiz qui n'en ont pas (entre les migrations 0011 et 0012) ; `:main` pour main |
| `pnpm --filter @lemmanade/api db:studio`      | explorateur Drizzle Studio                  |

## Déploiement

En prod, un seul service Render sert l'API et le front compilé (branche Neon `main`, région
Frankfurt). On déploie **uniquement par un tag git** : `git tag v1.0.0 && git push origin v1.0.0`
lance le workflow `.github/workflows/deploy.yml` (les vérifications de la CI, puis deploy hook
Render). Configuration : `render.yaml`. Mise en place, variables, sécurité et limites :
[Déploiement](docs/deployment.md).

**CI** : chaque push, sur toutes les branches, lance `.github/workflows/ci.yml` (typecheck, `check:css-vars`, tests
unitaires). Le déploiement réutilise ce même workflow : un tag ne part en prod que s’il le passe.

**Storybook** : publié sur GitHub Pages (https://aigouassel.github.io/lemmanade/) par
`.github/workflows/storybook.yml`. Il démarre quand la CI d’un push sur `main` est verte
(`workflow_run`, les vérifications ne tournent qu’une fois) et ne republie que si `packages/ui`,
les dépendances ou ce workflow ont changé depuis le commit en ligne (`build-sha.txt` du site). La décision est prise par
`scripts/storybook-changes.sh`, qu’on peut aussi lancer en local pour voir ce qu’il ferait.
Relance manuelle possible depuis l’onglet *Actions* (*Run workflow*).

## Feuille de route

La vue d'ensemble est dans [docs/roadmap.md](docs/roadmap.md) ; l'avancement est suivi en issues dans le
projet GitHub [lemmanade](https://github.com/users/aigouassel/projects/5).

# lemmanade 🍋

Étudier les maths, une notion à la fois, du L1 au M1. lemmanade réunit trois choses :

- **une carte** de 347 notions reliées par leurs prérequis, pour se repérer ;
- **des fiches** de cours et de méthode, une par notion, pour revoir ;
- **des quiz courts** (trois questions) que Claude prépare puis corrige comme un professeur, pour s'entraîner.

La carte, les domaines, les notions et les fiches sont **libres d'accès**. Les quiz demandent un compte, et chaque
utilisateur y branche **sa propre clé Anthropic** (BYOK) : les appels à Claude sont facturés sur son compte.

Le projet est né de [Petit Lemme](docs/petit-lemme.md), la description produit d'origine, centrée sur les quiz. La
vue d'ensemble de ce qui est fait et de ce qui vient est dans la [feuille de route](docs/roadmap.md).

## Sommaire

- [Les pages](#les-pages)
- [Le dépôt](#le-dépôt)
- [Démarrer](#démarrer)
- [Conventions](#conventions)
- [Comptes](#comptes) : authentification, niveau de l'étudiant, clé Anthropic
- [Étudier](#étudier) : notions, carte, domaines, fiches, bibliothèque
- [S'entraîner](#sentraîner) : quiz, génération, correction, mode découverte, consommation
- [Autour](#autour) : affichage, le citron mathématique
- [Le front](#le-front) : cache, rendu des formules
- [Base de données](#base-de-données)
- [Tests](#tests)
- [Scripts](#scripts)
- [Déploiement](#déploiement)

## Les pages

| Adresse | Accès | Ce qu'on y trouve |
| --- | --- | --- |
| `/` | tous | Visiteur : la présentation de l'app (explorer, étudier, s'entraîner) et l'inscription. Connecté : un accueil provisoire, qui mène aux quiz. |
| `/connexion` | visiteur | Connexion ou inscription, par code reçu par email ou par Google. |
| `/carte` | tous | La carte des notions, avec ses filtres. |
| `/domaines`, `/domaines/:domain` | tous | L'index des quinze domaines, puis le programme d'un domaine par niveau. |
| `/notions/:slug` | tous | Une notion : sa fiche de cours et sa fiche méthode, ses prérequis, ce à quoi elle mène. |
| `/bibliotheque` | tous | La recherche dans les fiches, une ligne par notion. |
| `/quiz` | connecté | La liste de ses quiz, par jour, et le bouton « Nouveau quiz ». |
| `/quiz/:slug` | tous | Un quiz. Son auteur y répond et s'y fait corriger ; les autres n'en voient que les énoncés. |
| `/decouverte`, `/decouverte/:slug` | tous | Le mode découverte : essayer un quiz existant, sans compte et sans Claude. |
| `/parametres/profil`, `/parametres/carte`, `/parametres/compte`, `/parametres/consommation` | connecté | Les paramètres, une adresse par section : le **Profil** (le niveau auquel on s'identifie, les domaines préférés), la **Carte** (comment la carte des notions s'ouvre : voilé ou masqué, portée d'un focus), le **Compte** (l'adresse de connexion, l'accès aux réglages d'affichage, la clé Anthropic) et la **Consommation** (ce que les appels à Claude ont coûté). `/parametres` mène au Profil. |
| `/citron` | tous | Le citron comme objet mathématique. |

**La barre du haut** porte « La bibliothèque » et « Les domaines » pour tout le monde. Un utilisateur connecté y
trouve aussi « La carte » et « Les quiz » ; un visiteur, sur les pages publiques, « La carte » et « Le citron ». Le
**menu du compte** ne garde que les Paramètres, « Le citron » et la déconnexion. Hors de l'accueil, le lien de
gauche y ramène. Deux anciennes
adresses redirigent : `/registre` vers `/quiz`, `/consommation` vers `/parametres/consommation`.

## Le dépôt

Monorepo en workspaces pnpm, Node ≥ 24, TypeScript.

```
apps/web         React 19 + Vite : l'interface, construite avec @lemmanade/ui
apps/api         Hono sur Node + Drizzle (Postgres Neon) : routes, repositories, câblage de Claude
packages/domain  Modèle métier en TypeScript pur, une entrée par contexte (curriculum, study, quiz, account)
packages/claude  Tout ce qui parle à Claude, derrière une seule classe ClaudeModule
packages/shared  Schémas Zod + types partagés entre web et api (le contrat)
packages/ui      Design system « Carnet » : tokens, composants, Storybook
docs/            Les détails : architecture, notions, fiches, banque de questions, déploiement, idées
```

- `@lemmanade/domain`, `@lemmanade/shared` et `@lemmanade/ui` sont consommés **en sources TypeScript**, sans étape
  de build.
- **Le domaine ne dépend de rien** : ni Drizzle, ni Hono, ni SDK Anthropic. Les repositories Drizzle sont dans
  `apps/api/src/infrastructure/`, les appels à Claude dans `packages/claude`. Voir
  [Architecture](docs/architecture.md).
- **Le design system** se parcourt avec `pnpm storybook` (http://localhost:6006), ou en ligne sur
  https://aigouassel.github.io/lemmanade/. Ses règles et ses composants : [packages/ui](packages/ui/README.md).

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

## Conventions

- **Le code est en anglais** : noms de fichiers, identifiants, tables et colonnes SQL, routes de l'API,
  commentaires, tests, messages de commit.
- **Seul ce que voit l'utilisateur est en français** : les textes de l'interface, et les adresses des pages
  (`/bibliotheque`, `/parametres`). Les valeurs stockées sont des clés anglaises stables (`series`, `correct`…),
  traduites pour l'affichage dans `apps/web/src/i18n/labels.ts`.
- L'API renvoie des codes d'erreur (`{ "error": "invalid_token" }`) ; le front les traduit.
- La documentation (`README.md`, `docs/`, `packages/ui/README.md`, `CLAUDE.md`) est en français.

## Comptes

### Authentification

[Neon Auth](https://neon.com/docs/auth/overview) (Managed Better Auth), provisionné par branche Neon :

- le front se connecte par **code à usage unique par email** ou par **Google** (`@neon/neon-js`) ;
- il envoie à l'API le JWT de session (`Authorization: Bearer`, valable 15 min) ;
- l'API vérifie la signature avec le JWKS de la branche (`jose`, EdDSA), sans appel réseau par requête ;
- `user_profile.id` = `neon_auth.user.id` : le profil applicatif est créé à la première requête authentifiée.

Compte de test sur la branche `dev` : `dev@lemmanade.local`, mot de passe dans `apps/api/.env`
(`DEV_TEST_PASSWORD`).

> Neon Auth doit être activé sur une branche avant d'y appliquer les migrations (la `0002` référence
> `neon_auth.user`). `db:migrate` le vérifie d'abord (`src/db/check-neon-auth.ts`) et s'arrête avec un message
> explicite sinon.

### L'étudiant : son niveau, ses domaines préférés

Chaque utilisateur est aussi un **étudiant** (table `student`, une ligne par profil, créée avec lui), qui porte le
**niveau auquel il s'identifie** : L1–L2, L3 ou M1. C'est une déclaration, pas une mesure tirée des quiz.

- **Où il se déclare** : une **modale d'accueil** le demande, sans obliger à répondre (« Plus tard »). Elle
  s'affiche si et seulement si elle n'a jamais été fermée dans ce navigateur (clé `lemmanade:student-welcome` du
  `localStorage`), et s'ouvre sur le niveau déjà déclaré s'il y en a un. Ensuite, la section **Profil** des Paramètres
  (`/parametres/profil`) permet de le choisir ou de le changer.
- **Il se change, il ne se retire pas.** Tant qu'aucun niveau n'est déclaré, rien n'est personnalisé.
- **Ce qu'il change** : sur `/carte` et dans `/bibliotheque`, le filtre par niveau part de ce niveau, donc les
  notions des autres niveaux sont écartées à l'arrivée ; on l'élargit sur place. Les autres pages ne s'en
  servent pas encore ([#52](https://github.com/aigouassel/lemmanade/issues/52)).
- **Ses domaines préférés** : l'étudiant peut en cocher autant qu'il veut dans la section **Profil**, aucun par
  défaut. Ils sont stockés avec lui (colonne `favourite_domains`) et sont la valeur de départ du filtre
  « Domaines » de la carte et de la bibliothèque, qu'on élargit sur place.
- **API** : `GET /api/student` renvoie `{ level, favouriteDomains }` (`null` sans niveau, liste vide sans
  domaine) ; `PUT /api/student/level` avec `{ level }` déclare ou change le niveau (`400 invalid_level`
  sinon) ; `PUT /api/student/domains` avec `{ domains }` remplace les domaines préférés, une liste vide les
  retire (`400 invalid_domains` sinon).

### Clé API Anthropic (BYOK)

Chaque utilisateur fournit sa propre clé API Anthropic, dans la section **Compte** des Paramètres
(`/parametres/compte`).

- **Vérifiée avant d'être enregistrée** : l'API appelle `GET /v1/models` avec la clé (aucun token consommé). Une
  clé refusée (401/403) ou invérifiable (réseau, 429, 5xx) n'est jamais stockée.
- **Chiffrée** en AES-256-GCM (`apps/api/src/byok/keyring.ts`), avec l'id de l'utilisateur comme donnée
  authentifiée : une clé chiffrée recopiée sur la ligne d'un autre utilisateur ne se déchiffre pas.
- **Jamais renvoyée**, même à son propriétaire : l'API n'expose que `sk-ant-…abcd` et la date de vérification.
- **Clé maîtresse** : `BYOK_MASTER_KEYS` dans `apps/api/.env`, au format `version:base64`, séparées par des
  virgules ; la version la plus haute chiffre, les autres restent lisibles.

```zsh
echo "BYOK_MASTER_KEYS=1:$(openssl rand -base64 32)" >> apps/api/.env
```

> Perdre la clé maîtresse rend les clés enregistrées illisibles (les utilisateurs devront les ressaisir).
> Rotation : ajouter `,2:<nouvelle clé>` ; les nouvelles clés sont chiffrées en v2, les anciennes restent lisibles
> en v1.

## Étudier

Tout ce qui suit est public : aucune de ces pages ne demande de compte.

### Les notions

Une **notion** est l'unité d'étude (« diagonalisation », « théorème de Rouché »…). Les 347 notions couvrent les 15
domaines, de L1 à M1, et forment un **graphe** : des liens de prérequis, et des liens « à explorer ».

- Le graphe est **écrit à la main** dans `apps/api/src/db/notions/`, validé (aucun cycle, aucun prérequis d'un
  niveau plus avancé), puis synchronisé sur chaque branche par `db:seed-notions`.
- Les questions de la banque et les fiches sont rattachées à des notions.
- Le slug d'une notion est figé une fois synchronisé.
- Données : `GET /api/notions` (tout le graphe) et `GET /api/notions/:slug`, publiques, en cache 5 minutes.

Détails, règles des slugs et validation : [Notions](docs/notions.md).

### La carte

`/carte` dessine le graphe sur toute la hauteur de la fenêtre, avec le composant `TerraMap` du design system.

- **Trois niveaux de vue**, selon le zoom. De loin, le *Continent* : les 15 domaines en grille, chacun avec ses 8
  notions les plus reliées. Plus près, la *Région* : les notions, leurs titres et leurs liens (une dépendance
  porte une pointe à mi-chemin). Enfin le *Lieu* : la fiche d'une notion.
- **La fiche d'une notion** s'ouvre au survol, à partir de la Région, ou au clic (le seul moyen au doigt) : son
  nom, son niveau, un lien vers sa page dans un nouvel onglet, et « Voir ses chemins ».
- **Filtres**, dans un panneau posé sur la carte (repliable) : un ou plusieurs **niveaux**, un ou plusieurs
  **domaines** (la caméra vient sur le domaine choisi). Aucun choix veut dire « tout ». Le niveau part de
  celui de l'étudiant et les domaines de ses domaines préférés ; sans rien de déclaré, et pour un visiteur,
  rien n'est filtré. « Effacer » retire tous les filtres. Chaque domaine affiche ce qu'il garde
  (« 6 / 8 notions »).
- **Ce qui est écarté** est au choix **voilé** (sous la brume, un anneau « ? ») ou **masqué** (retiré de la
  carte avec ses chemins). Rien ne se déplace. La valeur de départ de ce réglage, comme la portée d'un focus et
  ce qui reste hors de ses chemins, se choisit dans Paramètres › Carte ; elle est gardée dans le navigateur
  (`localStorage`, clé `lemmanade:map`), pas sur le compte.
- **Focus sur une notion** : « Voir ses chemins » ne garde que les chemins qui arrivent à la notion ou en
  partent, ses voisins directs ou toute la chaîne. Le panneau se retourne sur les réglages du focus, les
  filtres sont suspendus tant qu'il dure, et le reste de la carte est voilé ou masqué.
- **Dans l'adresse** : les filtres et le focus sont gardés dans l'adresse
  (`?niveau=…&domaine=…&ecarte=hidden&focus=…&portee=chain&hors-chemins=hidden`), pour partager une vue ou la
  retrouver après un rechargement. L'adresse est la seule source de vérité et montre la même carte à tous :
  ce qu'elle porte se lit pareil pour chacun (`all` pour « tous les niveaux » ou « tous les domaines »). Ce
  qu'elle ne porte pas prend la valeur de départ de qui l'ouvre : son niveau, ses domaines préférés, ses
  réglages de Paramètres › Carte. La page inscrit aussitôt ces valeurs dans l'adresse, pour que partager
  l'adresse partage ce qu'on a à l'écran ; pour un visiteur, une adresse nue veut dire « tout ». Une adresse avec un seul domaine ouvre la carte sur lui.
- **Navigation** : glisser, molette, pincement, clavier.
- **En texte** : la carte est un dessin, qu'un lecteur d'écran ne lit pas. La page renvoie vers la
  bibliothèque, qui liste les mêmes notions.
- **Téléphone à la verticale** : la carte laisse place à une invitation à le tourner, avec un lien vers la
  bibliothèque.

Détails : [Notions](docs/notions.md#la-carte), et le guide *Carte* du Storybook.

### Domaines et notions

- **`/domaines`** liste les quinze domaines en trois colonnes de cinq, par ordre alphabétique, chacun avec son
  nombre de notions par niveau. La page n'a pas d'en-tête visible.
- **`/domaines/:domain`** (clé anglaise : `/domaines/linear-algebra`) présente un domaine, puis son **programme
  à chaque niveau**, une colonne par niveau (`#L3` mène à celle d'un niveau) : ses notions dans l'ordre des prérequis, chacune liée à sa
  page. Il est calculé dans le navigateur à partir du graphe
  ([détails](docs/notions.md#le-programme-dun-domaine)). Un bouton « Voir ce domaine sur la carte », en face du titre, ouvre
  `/carte?domaine=…`, cadrée sur le domaine.
- **`/notions/:slug`** est la seule page d'une notion, et c'est là qu'on lit ses fiches : la fiche de cours,
  et la fiche méthode dans un second onglet (`?fiche=methode`). Un panneau à droite de la fiche (dessous sur
  un petit écran) donne sa place dans le graphe : prérequis, ce à quoi elle mène, notions à explorer, nombre
  de questions de la banque. Une notion sans fiche affiche ces listes en pleine page, en trois colonnes. Un
  bouton en face du titre ouvre la carte sur elle (`/carte?domaine=…&focus=…`).
- **Fil d'Ariane** : les pages d'un domaine et d'une notion commencent par le même fil, toujours
  enraciné dans l'index des domaines (Domaines › Algèbre linéaire › L1–L2 › Diagonalisation).

### Les fiches

Une **fiche** est écrite pour une notion, en deux types : la **fiche de cours** (définitions, théorèmes avec
l'idée de leur preuve, exemples) et la **fiche méthode** (quand l'utiliser, étapes, pièges, exemple traité).

- Son contenu est **structuré** (`packages/shared/src/sheet.ts`), chaque texte en Markdown avec LaTeX.
- La banque en garde **une par notion et par type**. Elles sont écrites à la main dans
  `apps/api/src/db/sheets/`, un fichier par notion, et synchronisées par `db:seed-sheets` (validées : schéma du
  type, notion connue, une par type, formules fermées).
- Une fiche se lit sur la page de sa notion (`/notions/:slug`), qui la charge par `GET /api/sheets/:id` ; elle
  n'a pas de page à elle. Une fiche privée d'un autre répond comme une fiche absente, `404`.
- **À venir** : génération et relecture critique par Claude, fiches privées sur mesure.

Conception : [Fiches](docs/study-sheets.md).

### La bibliothèque

`/bibliotheque` est une page de recherche dans les fiches.

- **À gauche**, une colonne qui reste en vue : une recherche sur le titre (sans tenir compte des majuscules ni
  des accents), des cases pour le niveau, et un menu pour choisir un ou plusieurs domaines.
- **À droite**, une ligne par notion qui a au moins une fiche (notion, cours, méthode, domaine, niveau). Toute la
  ligne mène à la page de la notion.
- Les filtres sont gardés dans l'adresse (`?q=…&niveau=…&domaine=…`), pour partager une recherche : ce que
  l'adresse porte s'impose à tous ceux qui l'ouvrent.
- Comme sur la carte, un niveau ou des domaines que l'adresse ne dit pas partent de ceux du lecteur : le niveau
  et les domaines préférés choisis dans les paramètres. La page les inscrit aussitôt dans l'adresse, et `all` y
  dit « tous les niveaux » ou « tous les domaines ». Pour un visiteur, une adresse nue veut dire « tout ». La
  recherche par titre repart toujours vide.
- « Effacer les filtres » retire tout. « Revenir à mes filtres », affiché à un utilisateur connecté qui a un
  niveau ou des domaines préférés, remet les siens en gardant la recherche ; il est désactivé quand les filtres
  sont déjà les siens.
- Données : `GET /api/sheets`, sans le contenu des fiches, regroupées par notion côté front.

## S'entraîner

### Les quiz

- **`/quiz`** liste les quiz de l'utilisateur, regroupés par jour, avec le coût de chacun. Chaque quiz porte un
  titre tiré au hasard à sa création ([faker](https://fakerjs.dev/), un adjectif et un nom anglais : « Silent
  Orbit »).
- **`/quiz/:slug`** est la page d'un quiz, le slug étant son titre en minuscules et tirets (`silent-orbit`),
  unique. Elle est **publique**, pour qu'un quiz se partage par son adresse :
  `GET /api/quizzes/by-slug/:slug` (jeton facultatif) donne à son auteur la page complète, et à tout autre **les
  énoncés seuls**, avec un lien pour l'essayer en mode découverte. Seuls les quiz prêts ont une page.
- **Réponses** : `PUT /api/quizzes/:id/answers/:position`, texte non vide de 20 000 caractères au plus. Modifier
  une réponse efface sa correction ; renvoyer le même texte la garde.
- **Solution** : l'API ne l'envoie qu'une fois la question répondue (solution, explication, références). Ce
  n'est pas la page qui la cache : elle n'arrive pas dans le navigateur avant.
- **Tags** : la couleur d'un domaine dépend de sa branche des mathématiques. Voir
  [Tags de domaine](docs/domain-tags.md).

### Génération d'un quiz

« Nouveau quiz » appelle `POST /api/quizzes`, qui **compose** le quiz à partir de la
[banque de questions](docs/question-bank.md), partagée par tous les utilisateurs :

- **Chaque niveau** (L1–L2, L3, M1) reçoit, si la banque en a une, une question que l'utilisateur n'a jamais vue,
  dans trois domaines différents.
- **Banque suffisante** : le quiz est prêt tout de suite (`201`), sans appel à Claude, pour 0 $.
- **Sinon** : réponse `202` avec un quiz `generating`, et Claude génère en tâche de fond **seulement les niveaux
  manquants**. Le quiz passe ensuite `ready` ou `failed` (avec une raison).

Le pipeline (la politique dans `packages/domain/src/quiz/`, les appels à Claude dans `packages/claude/`) :

1. **Domaines choisis par le code** : les moins récemment vus par l'utilisateur, hors domaines déjà dans le quiz.
2. **Rédaction** par Claude Opus 5.5 (effort `high`, sortie structurée), en évitant les énoncés déjà posés dans
   le domaine.
3. **Vérification à l'aveugle** : dans une conversation neuve, Claude résout l'énoncé *sans voir* la solution,
   puis compare. En cas de désaccord, la question est régénérée (3 essais au plus, sinon échec `unverified`).
4. **Références** via `web_search` et `web_fetch` : seules les URL renvoyées par les serveurs d'Anthropic sont
   gardées. Une question sans référence reste publiée.

À savoir :

- Les niveaux à générer tournent en parallèle ; un échec n'arrête pas les autres, et les questions terminées
  rejoignent la banque même si le quiz échoue.
- **Une génération à la fois par utilisateur**, garantie par un index unique partiel
  (`quiz_one_generating_per_user_idx`).
- **Redémarrage de l'API** : les quiz restés `generating` passent `failed` / `interrupted` au démarrage.
- **Coût** : chaque réponse de Claude (refus compris) est comptée, puis la génération entière est enregistrée
  dans `claude_usage` : tokens bruts, recherches web, et coût en micro-dollars figé aux prix du jour
  (`packages/claude/src/anthropic/pricing.ts`, à mettre à jour si Anthropic change ses prix). Une génération
  échouée est comptée aussi. Une question reprise de la banque ne coûte rien.

### Correction d'une réponse

- **Déclenchement** : « Faire corriger » sur une réponse enregistrée,
  `POST /api/quizzes/:id/answers/:position/grading` (`202`). Une correction par version de la réponse.
- **Ce que lit Claude** (Opus 5.5, effort `high`) : l'énoncé, la solution de référence vérifiée, et la réponse.
  La réponse peut contenir une demande (« rappelle-moi la définition… ») : Claude y répond. Une demande d'aide
  sans tentative compte comme « faux ».
- **Ce qu'il renvoie** : une note (juste, partiel, faux), un verdict court et une correction détaillée qui nomme
  les théorèmes utilisés.
- **Hors sujet** : ce qui n'a rien à voir avec l'exercice reçoit la note `off_topic`. Claude n'y répond pas ; le
  texte affiché est un refus fixé par l'app (`OFF_TOPIC` dans `packages/claude/src/answer-grading/prompts.ts`). Le
  web l'affiche pour l'instant comme « faux » ([#50](https://github.com/aigouassel/lemmanade/issues/50)).
- **Tâche de fond** : `answer.grading_status` vaut `grading` pendant la correction, `failed` en cas d'échec. Le
  résultat n'est écrit que si le texte corrigé est toujours celui de la réponse. Au démarrage, une correction
  restée en cours est marquée `interrupted`.
- **Coût** : enregistré dans `claude_usage` avec `purpose = 'grading'`, et compté dans le coût du quiz.

### Mode découverte

Sans compte, `/decouverte` tire au hasard un quiz prêt existant, puis met son slug dans l'adresse
(`/decouverte/:slug`, partageable). On y voit ses énoncés, jamais les réponses de son auteur ; sans Claude et sans
rien enregistrer, la solution s'affiche après chaque réponse, sans verdict.

Routes publiques : `GET /api/discovery`, `GET /api/discovery/:slug` et
`POST /api/discovery/questions/:id/reveal`. Détails : [Mode découverte](docs/discovery-mode.md).

### Consommation

- **Où** : la section **Consommation** des Paramètres (`/parametres/consommation`). En tête, le total depuis la
  création du compte, puis la part de la génération et celle de la correction.
- **Par période** : `GET /api/usage?period=day|week|month&tz=<fuseau IANA>` renvoie les 30 derniers jours, 12
  dernières semaines ou 12 derniers mois, périodes vides incluses. Le découpage se fait dans le **fuseau du
  navigateur** ; les semaines commencent le lundi.
- **Affichage** : un histogramme empilé dessiné en HTML/CSS, sans librairie de graphiques, avec le même détail en
  tableau. Les deux couleurs viennent d'une palette vérifiée pour les daltonismes, dans les deux thèmes.
- **Montants** : une estimation, calculée avec la grille de prix figée à chaque appel. Le montant facturé fait
  foi dans la Console Anthropic.

## Autour

### Affichage

Le bouton œil de l'en-tête, ou « Régler l'affichage » dans la section Compte des Paramètres, ouvre une modale de
préférences, appliquées tout de suite et gardées **sur l'appareil
seulement** (`localStorage`, clé `lemmanade:display`, rien en base) :

- **Thème** (auto, clair, sombre) et **Taille du texte** (petite, normale, grande, très grande) ;
- trois interrupteurs : **Contraste renforcé**, **Animations réduites**, **Daltonien friendly**.

Tant que le lecteur n'y a pas touché, « Contraste renforcé » reflète le réglage de l'appareil
(`prefers-contrast`). Des animations réduites demandées par l'appareil (`prefers-reduced-motion`) s'appliquent
toujours.

`apps/web/src/theme/displayPreferences.ts` lit et valide le stockage, puis pose les attributs sur `<html>`
(`data-theme`, `data-contrast`, `data-motion`, `data-text-size`, `data-palette`) que lisent les tokens du design
system. `index.html` applique les mêmes règles avant le premier affichage, pour éviter tout flash.

### Le citron mathématique

`/citron` présente le citron comme objet mathématique remarquable : définition, angle des pointes, vesica piscis,
volume, courbure totale (Gauss-Bonnet), ombilics et topologie. Chaque énoncé est encadré, sa preuve repliée.

- **Code** : `apps/web/src/pages/lemon/`. Sections, énoncés et preuves sont des composants du design system
  (`Section`, `Statement`, `Proof`, `CardGrid`), avec un sommaire flottant (`TableOfContents`).
- [docs/citron-mathematique.md](docs/citron-mathematique.md) reste la note de référence, indépendante de la page.

## Le front

### Le cache

Toutes les lectures de l'API passent par **TanStack Query**
([doc](https://tanstack.com/query/latest/docs/framework/react/overview)) : un seul cache pour l'app
(`apps/web/src/data/`). Une page déjà visitée s'affiche tout de suite, puis se met à jour si ses données ont
vieilli.

- **Deux familles de clés** (`data/keys.ts`) :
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
`{ kind: "loading" | "ok" | … }` : les pages ne voient pas le cache.

### Le rendu des formules

- **Markdown + LaTeX** avec `react-markdown`, `remark-math` et `rehype-katex`, sans HTML brut. Les `$$…$$`
  écrits en ligne sont mis sur leurs propres lignes pour être centrés.
- `katex` doit rester sur la même version que celle de `rehype-katex` (0.16) : la feuille de style et le HTML
  doivent venir de la même version.
- **Partout dans l'app** : `apps/web/src/math/Md.tsx`, un `Prose` du design system autour d'un `MathText`. Le
  design system, lui, ne connaît pas KaTeX : le contenu rendu lui est passé en slot.

## Base de données

Postgres sur [Neon](https://neon.tech), projet `lemmanade` (`aws-eu-central-1`, Postgres 18) :

| Branche Neon | Usage |
| --- | --- |
| `main` | la production : Neon Auth activé, migrations à jour, reçoit la banque de questions de `dev` |
| `dev` | développement local et tests d'intégration |

Schéma et migrations avec [Drizzle](https://orm.drizzle.team) : `apps/api/src/db/schema.ts` →
`apps/api/drizzle/*.sql`. Utiliser l'URL de connexion **directe** (sans `-pooler`).

### Règle : rien de ce qui est payé en dev n'est perdu

Chaque question de la banque est vérifiée et payée sur une clé Anthropic. **Quand une session a introduit une
migration ou généré des questions en `dev`, avant sa fin :**

```zsh
pnpm --filter @lemmanade/api db:migrate:main   # d'abord : toutes les migrations sur main
pnpm --filter @lemmanade/api db:copy-bank      # puis : questions + références, dev → main
```

- `db:copy-bank` refuse de copier si `dev` ou `main` n'a pas toutes les migrations du dépôt.
- La copie est idempotente : une question déjà présente sur `main` (même `id`, ou même niveau, domaine et
  énoncé) est ignorée.
- Seule la banque est copiée (`question`, `reference`) : quiz, réponses et questions vues dépendent des comptes,
  propres à chaque branche.
- **Notions** : quand les fichiers de notions changent, ou après avoir copié de nouvelles questions, lancer
  `db:seed-notions` puis `db:seed-notions:main`.
- **Fiches** : après les notions, `db:seed-sheets` puis `db:seed-sheets:main`.
- Ne jamais réinitialiser ni supprimer `dev` sans avoir fait cette copie.

`apps/api/.env` contient pour cela `MAIN_DATABASE_URL` (URL directe de `main`, jamais commitée).

## Tests

[Vitest](https://vitest.dev), un seul `pnpm test` à la racine, découpé en projets
(`pnpm test --project api:unit` pour en filtrer un) :

| Projet | Ce qui est testé | Besoins |
| --- | --- | --- |
| `domain` | Les règles métier pures : graphe de notions, lecture des fiches, vérification d'une question, composition d'un quiz, tâches de génération et de correction, cumul de la consommation. | aucun |
| `claude` | Les adaptateurs Claude : rédaction, vérification à l'aveugle, références, correction, vérification des clés, tarification. | aucun (réponses d'Anthropic simulées) |
| `shared` | Le contrat de données (schémas Zod, score). | aucun |
| `ui` | La logique pure du design system : disposition de la carte, niveaux de zoom, notions montrées de loin, coupure des libellés. | aucun |
| `web` | Les utilitaires purs du front : LaTeX, graphique de consommation, préférences d'affichage, filtres de la carte et de la bibliothèque, niveau de l'étudiant, cache. | aucun |
| `api:unit` | JWT et middleware d'auth, chiffrement BYOK, validation des fiches, des questions écrites à la main et du graphe réel. | aucun (clés générées en test) |
| `api:int` | Les routes de l'API contre la vraie base : quiz, réponses, consommation, clé Anthropic, étudiant, notions, fiches. | `apps/api/.env` (branche `dev`) + compte `dev@lemmanade.local` |

- Les tests d'intégration s'exécutent chacun dans une **transaction annulée** : la branche `dev` n'est jamais
  modifiée.
- **Aucun test n'appelle Anthropic** ni n'utilise de vraie clé : le vérificateur et les étapes de génération sont
  remplacés par des faux, et la clé maîtresse par une clé jetable.
- À part, **`pnpm test:storybook`** lance les stories de la rubrique *Carte* du design system dans un vrai
  navigateur (Chromium sans fenêtre, via Playwright) : chaque page doit s'afficher, réussir ses interactions et
  passer les règles d'accessibilité axe. Il n'est pas dans `pnpm test`, qui reste sans navigateur. Première fois
  sur une machine : `pnpm --filter @lemmanade/ui exec playwright install chromium --only-shell`.

## Scripts

À la racine :

| Commande | Effet |
| --- | --- |
| `pnpm dev` | web + api en parallèle, avec rechargement |
| `pnpm typecheck` | vérification des types de tous les packages |
| `pnpm check:css-vars` | vérifie que chaque `var(--…)` du front et du design system est définie |
| `pnpm test` / `pnpm test:watch` | tests Vitest (une fois / en continu) |
| `pnpm test:storybook` | stories de la Carte, dans un navigateur |
| `pnpm storybook` / `pnpm build-storybook` | le design system sur :6006 / son build statique |
| `pnpm build` | build de production du front |
| `pnpm sample-titles` | affiche des titres de quiz d'exemple, pour juger les listes de mots |

Dans l'API (`pnpm --filter @lemmanade/api <commande>`) :

| Commande | Effet |
| --- | --- |
| `start` | lance l'API (lit `.env` s'il existe ; sert le front si `WEB_DIST_DIR` est défini) |
| `db:generate` | génère une migration SQL depuis le schéma |
| `db:migrate` / `db:migrate:main` | applique les migrations en attente sur `dev` / sur `main` |
| `db:copy-bank` | copie la banque de questions de `dev` vers `main` |
| `db:seed <email>` | (ré)initialise 3 quiz d'exemple pour un compte |
| `db:seed-bank` | ajoute à la banque de `dev` les questions rédigées de `src/db/bank-questions.ts` et `src/db/notion-questions/` |
| `db:seed-notions` / `db:seed-notions:main` | synchronise le graphe de notions de `src/db/notions/` |
| `db:seed-sheets` / `db:seed-sheets:main` | synchronise les fiches écrites à la main de `src/db/sheets/` |
| `db:backfill-quiz-titles` (`:main`) | donne un titre aux quiz qui n'en ont pas |
| `db:studio` | explorateur Drizzle Studio |

## Déploiement

En prod, un seul service Render sert l'API et le front compilé (branche Neon `main`, région Frankfurt).

- **On déploie uniquement par un tag git** : `git tag v1.0.0 && git push origin v1.0.0` lance
  `.github/workflows/deploy.yml` (les vérifications de la CI, puis le deploy hook Render). Pousser sur `main` ne
  déploie rien. Configuration : `render.yaml`.
- **CI** : chaque push, sur toutes les branches, lance `.github/workflows/ci.yml` (typecheck, `check:css-vars`,
  tests sans base de données). Un tag ne part en prod que s'il le passe.
- **Storybook** : publié sur GitHub Pages par `.github/workflows/storybook.yml`, quand la CI d'un push sur
  `main` est verte et que `packages/ui` ou ses dépendances ont changé (`scripts/storybook-changes.sh`).

Mise en place, variables, sécurité et limites : [Déploiement](docs/deployment.md).

## Feuille de route

La vue d'ensemble est dans [docs/roadmap.md](docs/roadmap.md), les idées mises de côté dans
[docs/ideas.md](docs/ideas.md). L'avancement est suivi en issues dans le projet GitHub
[lemmanade](https://github.com/users/aigouassel/projects/5).

# Déploiement (Render)

TerraMath est déployée sur [Render](https://render.com), en **un seul Web Service** gratuit. Un
déploiement se lance de **deux façons** : à la main depuis le dashboard Render, ou par un tag git
`v*`. Pousser sur `main` ne déploie rien. Les deux sont décrites dans
[Livrer une version](#livrer-une-version).

## Architecture

| Élément | Où | Rôle |
| --- | --- | --- |
| Web Service `terramath` | Render, région Frankfurt | Le processus Node (Hono) sert l'API sous `/api` **et** le front compilé (`apps/web/dist`). |
| Base de données | Neon, branche `main` (aws eu-central-1) | Données de prod et Neon Auth. |
| Configuration | `render.yaml` (Blueprint) | Toute la config du service, versionnée. Les secrets y sont déclarés sans valeur. |
| Déclencheur manuel | Dashboard Render, *Manual Deploy* | Déploie le dernier commit de `main`, sans repasser par la CI. |
| Déclencheur par tag | `.github/workflows/deploy.yml` | Sur un tag `v*` : les vérifications de `ci.yml` (typecheck, variables CSS, tests unitaires), puis appel du deploy hook Render. |
| Storybook | GitHub Pages, `.github/workflows/storybook.yml` | Indépendant de Render : quand `ci.yml` est vert sur un push sur `main` (`workflow_run`), et si `packages/ui` (ou lockfile, `.nvmrc`, ce workflow) a changé depuis le commit en ligne (`build-sha.txt`, comparé par `.github/workflows/storybook-changes.sh`), build et publication sur https://aigouassel.github.io/terramath/. Source Pages du dépôt : *GitHub Actions* (déjà réglée). |

**Pourquoi un seul service ?** La génération et les répliques du tuteur tournent en tâche de fond dans le
processus Node : il faut un serveur permanent, pas des fonctions serverless. Et en servant le front
depuis l'API, le navigateur ne voit qu'une origine, exactement comme avec le proxy de Vite en dev :
pas de CORS à configurer.

Côté code (`apps/api/src/web/serve-web.ts`), quand `WEB_DIST_DIR` est défini :

- `/api/*` va à l'API ; une route `/api` inconnue renvoie un 404 JSON, jamais le front ;
- les fichiers du build sont servis tels quels ; ceux de `/assets/` (nom contenant un hash) sont mis
  en cache un an, `index.html` est toujours revalidé ;
- toute autre route (`/quiz/…`, `/decouverte`…) reçoit `index.html`, et React Router prend le relais.

En dev, `WEB_DIST_DIR` n'est pas défini : rien ne change, Vite sert le front.

## La fonction Neon

La fonction `bank` ([Atelier de questions](question-workshop.md), [Atelier de fiches](sheet-workshop.md)) ne passe pas par Render : elle est déployée
sur une branche Neon, à la main, avec la CLI Neon. Variables et commandes :
[apps/functions](../apps/functions/README.md#déployer).

## Variables d'environnement (Render)

| Variable | Valeur | Secret |
| --- | --- | --- |
| `WEB_DIST_DIR` | `../web/dist` (dans `render.yaml`) | non |
| `DATABASE_URL` | URL directe (sans `-pooler`) de la branche Neon `main` | **oui** |
| `NEON_AUTH_URL` | URL Neon Auth de la branche `main` | non, mais saisie dans le dashboard |
| `VITE_NEON_AUTH_URL` | la même URL, pour le build du front | non : Vite l'inscrit dans le bundle |
| `BYOK_MASTER_KEYS` | clé(s) maîtresse(s) de **prod**, différentes de celles de dev | **oui** |

`PORT` est fourni par Render. `VITE_NEON_AUTH_URL` est lue **au build** : la changer impose un
nouveau déploiement.

La clé maîtresse de prod se génère avec `echo "1:$(openssl rand -base64 32)"` et se garde dans un
gestionnaire de mots de passe : la perdre rend illisibles toutes les clés Anthropic enregistrées.

## Mise en place (une seule fois)

1. **Sécuriser les comptes** : double authentification (2FA) sur GitHub et sur Render.
2. **Préparer `main`** : `pnpm --filter @terramath/api db:migrate:main`.
3. **Pousser le dépôt** sur GitHub (Render déploie depuis GitHub).
4. **Créer le service** : dans Render, *New → Blueprint*, choisir le dépôt `terramath`, puis saisir
   les variables marquées `sync: false`. Render lance un premier build.
5. **Autoriser le domaine dans Neon Auth** : ajouter `https://<service>.onrender.com` aux domaines
   de confiance de Neon Auth sur la branche `main`. Sans ça, la connexion est refusée. Désactiver
   aussi `localhost` sur `main` (`allow_localhost: false`) : seule l'URL de prod peut alors utiliser
   le Neon Auth de prod. Sur `dev`, `localhost` reste autorisé pour `pnpm dev`.
6. **Brancher GitHub sur le deploy hook** : copier l'URL du hook (Render → service → *Settings →
   Deploy Hook*), puis `gh secret set RENDER_DEPLOY_HOOK_URL` (la valeur est demandée en saisie
   masquée). Cette URL est un secret : en cas de fuite, la régénérer dans Render et refaire cette
   étape.
7. **Réglages GitHub conseillés** : *Settings → Actions → General* → « Require approval for all
   external contributors ».

## Livrer une version

Deux façons de déployer, toutes deux valides. Aucune n'est déclenchée par un push sur `main`
(`autoDeployTrigger: off` dans `render.yaml`).

| | À la main | Par un tag `v*` |
| --- | --- | --- |
| Comment | Dashboard Render → service `terramath` → *Manual Deploy → Deploy latest commit* | `git tag v1.0.0 && git push origin v1.0.0` |
| Ce qui est déployé | le dernier commit de `main` au moment du clic | **exactement le commit du tag** (`?ref=<sha>`), même si `main` a avancé depuis |
| Vérifications | aucune : la CI du push sur `main` doit déjà être verte | `deploy.yml` relance celles de `ci.yml` avant d'appeler Render |
| Prérequis | un accès au dashboard Render | le secret GitHub `RENDER_DEPLOY_HOOK_URL` (étape 6 de la mise en place) |

Le déploiement à la main est l'usage courant ; le tag sert quand on veut une version identifiée et
vérifiée.

Dans les deux cas :

- **Les migrations d'abord.** Elles ne sont pas lancées par Render : sur l'offre gratuite, on n'a
  pas confirmé la disponibilité des commandes de pré-déploiement. On les applique à la main,
  **avant** de déployer : `pnpm --filter @terramath/api db:migrate:main`.
- **Les tests d'intégration** ont besoin de la branche Neon `dev` : ils restent à lancer en local
  avant de déployer.
- **Changer une variable d'environnement** dans Render ne suffit pas pour `VITE_NEON_AUTH_URL`, lue
  au build : il faut un nouveau déploiement. Selon l'option choisie à l'enregistrement, Render en
  lance un lui-même.

## Sécurité d'un dépôt public

- **Aucun secret dans git.** Les valeurs vivent dans le dashboard Render et dans le `.env` local
  (ignoré par git). L'historique a été vérifié : aucun `.env` commité, aucune vraie valeur ; les
  `sk-ant-…` des tests sont des fausses clés.
- **Personne d'autre ne peut déployer.** Il faut un accès au dashboard Render, pouvoir pousser un
  tag sur le dépôt (seuls les collaborateurs le peuvent) ou détenir l'URL du deploy hook (secret
  GitHub, jamais transmis aux workflows lancés depuis un fork, masqué dans les journaux).
- **Le workflow limite sa surface** : permissions en lecture seule, seulement les actions officielles
  de GitHub, épinglées sur un SHA de commit, et `curl` pour le déploiement.

## Limites de l'offre gratuite

- Le service s'endort après **15 minutes** sans requête ; le réveil prend environ **une minute**.
- Pendant une génération, la page interroge l'API régulièrement : le service reste éveillé.
- Render peut redémarrer un service gratuit à tout moment : une génération ou une réplique du tuteur en
  cours est alors marquée « interrompue » au redémarrage (déjà géré par le code).
- 750 heures d'instance gratuites par mois et par espace de travail.

## À vérifier au premier déploiement

La doc de Render ne précise pas ces deux points ; le journal du premier build les tranchera :

- **pnpm 11** : la commande de build appelle pnpm **à travers corepack** (`corepack pnpm …`), à la
  version exacte du champ `packageManager`. Pas de `corepack enable` : le premier build a échoué
  avec `EROFS: read-only file system, unlink '/usr/bin/pnpm'`, car Render fournit déjà son propre
  pnpm dans un dossier système en lecture seule. `corepack pnpm` télécharge pnpm dans son cache,
  sans rien installer globalement.
- **devDependencies** : le build force `NODE_ENV=development` pendant `pnpm install`, pour que Vite
  et TypeScript soient installés quoi que Render définisse.

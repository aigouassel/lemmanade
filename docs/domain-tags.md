# Tags de domaine

Chaque question d'un quiz porte un domaine (`Domain`, dans `packages/sdk/src/quiz.ts`), affiché sous forme de tag :

- dans la **liste des quiz**, sur chaque ligne ;
- sur la **page d'un quiz**, au-dessus de chaque énoncé.

La couleur d'un tag dépend de la **branche des mathématiques** à laquelle appartient le domaine, pas du domaine lui-même. D'un coup d'œil sur la liste des quiz, on voit ainsi quelles branches ont été travaillées.

La correspondance est définie dans [`apps/web/src/quiz/domainColors.ts`](../apps/web/src/quiz/domainColors.ts).

## Correspondance

| Couleur | Teinte (`Tag tone`) | Branche | Domaines (clé → libellé affiché) |
| --- | --- | --- | --- |
| Bleu | `analysis` | Analyse | `real-analysis` → analyse réelle, `complex-analysis` → analyse complexe, `functional-analysis` → analyse fonctionnelle, `measure-and-integration` → mesure et intégration, `differential-calculus` → calcul différentiel, `odes` → EDO, `series` → séries, `pdes` → EDP |
| Violet | `algebra` | Algèbre | `linear-algebra` → algèbre linéaire, `groups` → groupes, `rings-and-fields` → anneaux et corps |
| Rose | `arithmetic` | Arithmétique | `number-theory` → arithmétique, `combinatorics` → combinatoire |
| Vert | `geometry` | Géométrie | `topology` → topologie, `geometry` → géométrie, `algebraic-geometry` → géométrie algébrique |
| Orange | `probability` | Probabilités | `probability` → probabilités, `stochastic-calculus` → calcul stochastique |

Les libellés français viennent de `DOMAIN_LABELS`, dans `apps/web/src/i18n/labels.ts`.

## Règles

- **Pas de rouge.** Le rouge signale une erreur ou un échec (un bandeau d'échec, un champ refusé) ; un tag rouge serait lu comme une erreur.
- **Le niveau reste neutre.** Le tag de niveau (L1–L2, L3, M1, M2) utilise la teinte `neutral` (gris), pour ne pas être confondu avec un domaine.
- **Les teintes viennent du design system.** Ce sont les tokens `--dom-*` de `packages/ui` (`src/styles/tokens.css`), réglés pour le thème clair comme pour le thème sombre ; les voir dans Storybook, page *Composants/Tag*. Le design system ne connaît pas les domaines : il propose une teinte par branche, et c'est `apps/web` qui fait la correspondance. D'où le regroupement par branche plutôt qu'une couleur par domaine.

## Ajouter un domaine

1. Ajouter la clé dans `DOMAINS` (`packages/sdk/src/quiz.ts`), avec la migration de l'enum Postgres correspondante.
2. Ajouter son libellé dans `DOMAIN_LABELS` (`apps/web/src/i18n/labels.ts`).
3. Le rattacher à une branche dans `DOMAIN_BRANCH` (`apps/web/src/quiz/domainColors.ts`).
4. Mettre à jour le tableau ci-dessus.

Les étapes 2 et 3 sont vérifiées par TypeScript : `DOMAIN_LABELS` et `DOMAIN_BRANCH` sont typés `Record<Domain, …>`, donc un domaine oublié fait échouer `pnpm typecheck`.

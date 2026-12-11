# Tags de domaine

Chaque question d'un quiz porte un domaine (`Domain`, dans `packages/shared/src/quiz.ts`), affiché sous forme de tag :

- dans le **registre**, sur chaque ligne de quiz ;
- sur la **page d'un quiz**, au-dessus de chaque énoncé.

La couleur d'un tag dépend de la **branche des mathématiques** à laquelle appartient le domaine, pas du domaine lui-même. D'un coup d'œil sur le registre, on voit ainsi quelles branches ont été travaillées.

La correspondance est définie dans [`apps/web/src/quiz/domainColors.ts`](../apps/web/src/quiz/domainColors.ts).

## Correspondance

| Couleur | Variante Primer | Branche | Domaines (clé → libellé affiché) |
| --- | --- | --- | --- |
| Bleu | `accent` | Analyse | `real-analysis` → analyse réelle, `complex-analysis` → analyse complexe, `functional-analysis` → analyse fonctionnelle, `measure-and-integration` → mesure et intégration, `differential-calculus` → calcul différentiel, `odes` → EDO, `series` → séries |
| Violet | `done` | Algèbre | `linear-algebra` → algèbre linéaire, `groups` → groupes, `rings-and-fields` → anneaux et corps |
| Rose | `sponsors` | Arithmétique | `number-theory` → arithmétique, `combinatorics` → combinatoire |
| Vert | `success` | Géométrie | `topology` → topologie, `geometry` → géométrie |
| Orange | `severe` | Probabilités | `probability` → probabilités |

Les libellés français viennent de `DOMAIN_LABELS`, dans `apps/web/src/i18n/labels.ts`.

## Règles

- **Pas de rouge (`danger`).** Le rouge signifie déjà « réponse fausse » dans les pastilles du registre ; un tag rouge serait lu comme une erreur.
- **Le niveau reste neutre.** Sur la page d'un quiz, le tag de niveau (L1–L2, L3, M1) utilise la variante `secondary` (gris), pour ne pas être confondu avec un domaine.
- **Des variantes Primer uniquement.** Les couleurs viennent des variantes de `Label` de Primer : elles sont réglées pour le thème clair comme pour le thème sombre, sans CSS à maintenir. Primer n'en propose que 9 (dont `danger`, exclue), ce qui explique le regroupement par branche plutôt qu'une couleur par domaine.

## Ajouter un domaine

1. Ajouter la clé dans `DOMAINS` (`packages/shared/src/quiz.ts`), avec la migration de l'enum Postgres correspondante.
2. Ajouter son libellé dans `DOMAIN_LABELS` (`apps/web/src/i18n/labels.ts`).
3. Le rattacher à une branche dans `DOMAIN_BRANCH` (`apps/web/src/quiz/domainColors.ts`).
4. Mettre à jour le tableau ci-dessus.

Les étapes 2 et 3 sont vérifiées par TypeScript : `DOMAIN_LABELS` et `DOMAIN_BRANCH` sont typés `Record<Domain, …>`, donc un domaine oublié fait échouer `pnpm typecheck`.

import type { HandwrittenSheet } from "./define.ts";

export const SIMILARITY_INVARIANTS_COURSE: HandwrittenSheet = {
  notion: "similarity-invariants",
  kind: "course",
  content: {
    intro: String.raw`La réduction de Frobenius associe à toute matrice carrée, sur un corps quelconque, une suite de polynômes, ses **invariants de similitude**, qui caractérise exactement sa classe de similitude. Contrairement à la réduction de Jordan, elle n'exige pas que le polynôme caractéristique soit scindé.`,
    definitions: [
      {
        term: "Matrice compagnon",
        statement: String.raw`Pour $P = X^d + a_{d-1} X^{d-1} + \dots + a_1 X + a_0 \in K[X]$ unitaire de degré $d \ge 1$, la **matrice compagnon** de $P$ est
$$C(P) = \begin{pmatrix} 0 & & & -a_0 \\ 1 & \ddots & & -a_1 \\ & \ddots & 0 & \vdots \\ & & 1 & -a_{d-1} \end{pmatrix} \in \mathcal{M}_d(K).$$
Son polynôme caractéristique et son polynôme minimal sont tous deux égaux à $P$.`,
      },
      {
        term: "Endomorphisme cyclique",
        statement: String.raw`$u \in \mathcal{L}(E)$, avec $\dim E = n$, est **cyclique** s'il existe $x \in E$ tel que $(x, u(x), \dots, u^{n-1}(x))$ soit une base de $E$. Dans cette base, la matrice de $u$ est $C(\chi_u)$. $u$ est cyclique si et seulement si $\pi_u = \chi_u$.`,
      },
      {
        term: "Invariants de similitude",
        statement: String.raw`Les **invariants de similitude** de $A \in \mathcal{M}_n(K)$ sont l'unique suite $P_1, \dots, P_r$ de polynômes unitaires non constants telle que $P_1 \mid P_2 \mid \dots \mid P_r$ et
$$A \sim \begin{pmatrix} C(P_1) & & \\ & \ddots & \\ & & C(P_r) \end{pmatrix}.$$
Cette matrice diagonale par blocs est la **réduite de Frobenius** de $A$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Frobenius",
        statement: String.raw`Toute matrice $A \in \mathcal{M}_n(K)$ admet une suite d'invariants de similitude, et elle est unique. Deux matrices de $\mathcal{M}_n(K)$ sont semblables si et seulement si elles ont les mêmes invariants de similitude.`,
        proofIdea: String.raw`$K^n$ devient un $K[X]$-module de type fini en posant $P \cdot x = P(A)x$, et c'est un module de torsion ($\chi_A$ l'annule). Le théorème de structure des modules de type fini sur un anneau principal le décompose en somme directe de modules cycliques $K[X]/(P_i)$ avec $P_1 \mid \dots \mid P_r$, de façon unique. Un facteur $K[X]/(P_i)$ correspond à un sous-espace stable où $A$ agit par $C(P_i)$ dans la base $1, X, \dots, X^{d_i - 1}$. Deux matrices sont semblables si et seulement si les modules associés sont isomorphes.`,
      },
      {
        name: "Polynômes minimal et caractéristique",
        statement: String.raw`Si $P_1 \mid \dots \mid P_r$ sont les invariants de $A$, alors $P_r = \pi_A$ et $P_1 P_2 \cdots P_r = \chi_A$.`,
        proofIdea: String.raw`Le polynôme caractéristique d'une matrice diagonale par blocs est le produit de ceux des blocs, et son polynôme minimal est le PPCM de ceux des blocs, ici $P_r$ puisque chaque $P_i$ divise $P_r$.`,
      },
      {
        name: "Calcul par les facteurs invariants",
        statement: String.raw`Pour $1 \le k \le n$, soit $D_k$ le PGCD unitaire des mineurs de taille $k$ de $XI_n - A \in \mathcal{M}_n(K[X])$, et $D_0 = 1$. Les quotients $D_k / D_{k-1}$ sont unitaires, chacun divise le suivant, et les invariants de similitude de $A$ sont ceux de ces quotients qui ne sont pas constants.`,
      },
      {
        name: "Indépendance vis-à-vis du corps",
        statement: String.raw`Si $K \subset L$ et si $A, B \in \mathcal{M}_n(K)$ sont semblables dans $\mathcal{M}_n(L)$, alors elles sont semblables dans $\mathcal{M}_n(K)$. De plus, toute matrice est semblable à sa transposée.`,
        proofIdea: String.raw`Les $D_k$ se calculent dans $K[X]$ et ne changent pas quand on passe à $L[X]$ : le PGCD ne dépend pas du corps. Pour la transposée, $XI_n - A^T = (XI_n - A)^T$ a les mêmes mineurs que $XI_n - A$, chacun étant le déterminant d'une sous-matrice transposée.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$A = \mathrm{diag}(1, 1, 2) \in \mathcal{M}_3(\mathbb{Q})$.`,
        explanation: String.raw`$\pi_A = (X - 1)(X - 2)$ et $\chi_A = (X - 1)^2 (X - 2)$, donc $P_2 = (X - 1)(X - 2) = X^2 - 3X + 2$ et $P_1 = \chi_A / P_2 = X - 1$. Ainsi $A$ est semblable à $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -2 \\ 0 & 1 & 3 \end{pmatrix}$.`,
      },
      {
        statement: String.raw`En taille $n \le 3$, $\chi_A$ et $\pi_A$ suffisent.`,
        explanation: String.raw`Si $\deg \pi_A = 3$, la suite est $(\pi_A)$ ; si $\deg \pi_A = 2$, c'est $(\chi_A / \pi_A, \pi_A)$ ; si $\deg \pi_A = 1$, $\pi_A = X - a$ et $A = aI_3$. Dans tous les cas, les invariants sont déterminés par $\chi_A$ et $\pi_A$.`,
      },
      {
        statement: String.raw`En taille $4$, $\chi$ et $\pi$ ne suffisent plus.`,
        explanation: String.raw`Avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, les matrices $\mathrm{diag}(N, N)$ et $\mathrm{diag}(N, 0, 0)$ ont toutes deux $\chi = X^4$ et $\pi = X^2$, mais leurs invariants sont $(X^2, X^2)$ et $(X, X, X^2)$ : elles ne sont pas semblables (leurs rangs, $2$ et $1$, le confirment).`,
      },
    ],
  },
};

export const SIMILARITY_INVARIANTS_METHOD: HandwrittenSheet = {
  notion: "similarity-invariants",
  kind: "method",
  content: {
    goal: String.raw`Décider si deux matrices $A, B \in \mathcal{M}_n(K)$ sont semblables, en comparant des invariants de plus en plus fins jusqu'aux invariants de similitude.`,
    whenToUse: String.raw`On demande si deux matrices sont semblables, de classer des matrices à similitude près (par exemple les nilpotentes de taille donnée), ou de montrer qu'une propriété de similitude ne dépend pas du corps.`,
    steps: [
      {
        title: "Comparer les invariants grossiers",
        detail: String.raw`Trace, déterminant, rang, polynôme caractéristique, et plus finement $\operatorname{rg}(A - \lambda I_n)^k$ pour chaque valeur propre $\lambda$ et chaque $k$. Une seule différence suffit à conclure : **non semblables**. Ces égalités sont nécessaires, jamais suffisantes à elles seules.`,
      },
      {
        title: "Comparer les polynômes minimaux",
        detail: String.raw`Si $\pi_A \neq \pi_B$, les matrices ne sont pas semblables. Si $n \le 3$, l'égalité de $\chi$ et de $\pi$ suffit pour conclure qu'elles le sont.`,
      },
      {
        title: "Déterminer les invariants de similitude",
        detail: String.raw`On sait que $P_r = \pi_A$ et $\prod P_i = \chi_A$. Quand $\chi_A$ est scindé, le nombre $r$ d'invariants vaut $\max_\lambda \dim \ker(A - \lambda I_n)$, et les suites $k \mapsto \dim \ker (A - \lambda I_n)^k$ donnent la taille des blocs de Jordan, donc les $P_i$. Dans le cas général, calculer les PGCD $D_k$ des mineurs de $XI_n - A$.`,
      },
      {
        title: "Conclure",
        detail: String.raw`$A$ et $B$ sont semblables si et seulement si leurs suites d'invariants coïncident. Le résultat vaut sur tout corps contenant les coefficients : une similitude trouvée sur $\mathbb{C}$ entre matrices réelles en donne une sur $\mathbb{R}$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Conclure à la similitude à partir du seul polynôme caractéristique.",
        counterexample: String.raw`$I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont le même polynôme caractéristique $(X - 1)^2$ mais des polynômes minimaux différents.`,
      },
      {
        statement: String.raw`Croire que $\chi$ et $\pi$ suffisent en toute taille : c'est faux dès $n = 4$.`,
        counterexample: String.raw`$\mathrm{diag}(N, N)$ et $\mathrm{diag}(N, 0, 0)$, avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ : même $\chi = X^4$, même $\pi = X^2$, rangs différents.`,
      },
      {
        statement: String.raw`Ranger les invariants à l'envers : dans la convention $P_1 \mid \dots \mid P_r$, c'est le **dernier** qui est le polynôme minimal.`,
      },
      {
        statement: String.raw`Confondre invariants de similitude et diviseurs élémentaires (les puissances de polynômes irréductibles qui apparaissent dans les $P_i$).`,
        counterexample: String.raw`$\mathrm{diag}(1, 2)$ a un seul invariant, $(X - 1)(X - 2)$, mais deux diviseurs élémentaires, $X - 1$ et $X - 2$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Les matrices $A = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$ sont-elles semblables ? Donner leurs invariants de similitude.`,
      solution: String.raw`Toutes deux sont triangulaires, avec $\chi_A = \chi_B = (X - 1)^4$. $A - I_4$ et $B - I_4$ sont non nulles et de carré nul, donc $\pi_A = \pi_B = (X - 1)^2$. Ces invariants ne tranchent pas.

En revanche, $\operatorname{rg}(A - I_4) = 2$ et $\operatorname{rg}(B - I_4) = 1$ : $A$ et $B$ ne sont **pas** semblables.

Invariants : $\dim \ker(A - I_4) = 2$, donc $A$ en a deux, de produit $(X - 1)^4$ et de dernier terme $(X - 1)^2$ : $\big((X - 1)^2, (X - 1)^2\big)$. $\dim \ker(B - I_4) = 3$, donc $B$ en a trois : $\big(X - 1, X - 1, (X - 1)^2\big)$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const POLYNOMIAL_ARITHMETIC_COURSE: HandwrittenSheet = {
  notion: "polynomial-arithmetic",
  kind: "course",
  content: {
    intro: String.raw`Parce qu'ils possèdent une division euclidienne, les polynômes à coefficients dans $\mathbb{K} = \mathbb{Q}$, $\mathbb{R}$ ou $\mathbb{C}$ ont la même arithmétique que les entiers : PGCD, algorithme d'Euclide, relation de Bézout, lemme de Gauss, décomposition en facteurs irréductibles. Le degré joue le rôle de la valeur absolue, et les constantes non nulles celui de $\pm 1$.`,
    definitions: [
      {
        term: "Divisibilité, polynômes associés",
        statement: String.raw`Pour $A, B \in \mathbb{K}[X]$, $B$ **divise** $A$ (noté $B \mid A$) s'il existe $Q \in \mathbb{K}[X]$ tel que $A = BQ$. Deux polynômes sont **associés** si chacun divise l'autre, c'est-à-dire si $A = \lambda B$ avec $\lambda \in \mathbb{K}^*$. Tout polynôme non nul est associé à un unique polynôme **unitaire** (de coefficient dominant $1$).`,
      },
      {
        term: "PGCD, polynômes premiers entre eux",
        statement: String.raw`Soient $A, B \in \mathbb{K}[X]$ non tous deux nuls. Leur **PGCD**, noté $A \wedge B$, est l'unique polynôme unitaire $D$ qui divise $A$ et $B$ et tel que tout diviseur commun de $A$ et $B$ divise $D$ ; c'est aussi le diviseur commun unitaire de plus grand degré. $A$ et $B$ sont **premiers entre eux** si $A \wedge B = 1$, c'est-à-dire si leurs seuls diviseurs communs sont les constantes non nulles.`,
      },
      {
        term: "Polynôme irréductible",
        statement: String.raw`Un polynôme $P \in \mathbb{K}[X]$ est **irréductible** sur $\mathbb{K}$ s'il n'est pas constant et si ses seuls diviseurs sont les constantes non nulles et les polynômes associés à $P$ ; autrement dit, si $P = AB$ impose que $A$ ou $B$ soit constant. Les polynômes de degré $1$ sont irréductibles. La notion dépend du corps : $X^2 - 2$ est irréductible sur $\mathbb{Q}$, pas sur $\mathbb{R}$.`,
      },
    ],
    theorems: [
      {
        name: "Algorithme d'Euclide",
        statement: String.raw`Si $B \neq 0$ et $A = BQ + R$, alors les diviseurs communs de $A$ et $B$ sont ceux de $B$ et $R$. En posant $R_0 = A$, $R_1 = B$ et, tant que $R_k \neq 0$, $R_{k+1}$ le reste de la division euclidienne de $R_{k-1}$ par $R_k$, on atteint un reste nul en un nombre fini d'étapes ; le dernier reste non nul, divisé par son coefficient dominant, est $A \wedge B$.`,
        proofIdea: String.raw`Un polynôme qui divise $A$ et $B$ divise $R = A - BQ$ ; un polynôme qui divise $B$ et $R$ divise $A = BQ + R$. Les degrés des restes décroissent strictement, donc l'algorithme s'arrête. Les diviseurs communs de $A$ et $B$ sont alors ceux du dernier reste non nul $R_n$ et de $0$, c'est-à-dire les diviseurs de $R_n$ : cela prouve au passage l'existence du PGCD.`,
      },
      {
        name: "Théorème de Bézout",
        statement: String.raw`Pour $A, B \in \mathbb{K}[X]$ non tous deux nuls, il existe $U, V \in \mathbb{K}[X]$ tels que $AU + BV = A \wedge B$. De plus, $A$ et $B$ sont premiers entre eux si et seulement s'il existe $U, V \in \mathbb{K}[X]$ tels que $AU + BV = 1$.`,
        proofIdea: String.raw`Chaque reste de l'algorithme d'Euclide est une combinaison $AU_k + BV_k$ des deux précédents, donc de $A$ et $B$ ; c'est vrai du dernier reste non nul, que l'on divise par son coefficient dominant. Réciproquement, un diviseur commun de $A$ et $B$ divise $AU + BV = 1$, donc est constant.`,
      },
      {
        name: "Lemme de Gauss et conséquences",
        statement: String.raw`Soient $A, B, C \in \mathbb{K}[X]$. Si $A$ divise $BC$ et $A \wedge B = 1$, alors $A$ divise $C$. Si $A$ et $B$ sont premiers entre eux et divisent tous deux $C$, alors $AB$ divise $C$. Si $P$ est irréductible et divise $BC$, alors $P$ divise $B$ ou $P$ divise $C$.`,
        proofIdea: String.raw`De $AU + BV = 1$ on tire $C = ACU + BCV$, et $A$ divise les deux termes. Pour le deuxième point : $C = AC_1$, et $B$ divise $AC_1$ en étant premier avec $A$, donc $B \mid C_1$. Pour le troisième : si $P$ irréductible ne divise pas $B$, alors $P \wedge B$ est un diviseur unitaire de $P$ qui n'est pas associé à $P$, donc $P \wedge B = 1$.`,
      },
      {
        name: "PGCD et racines",
        statement: String.raw`Le PGCD de $A, B \in \mathbb{K}[X]$, non tous deux nuls, est le même, qu'on le calcule dans $\mathbb{K}[X]$ ou dans $\mathbb{C}[X]$. $A$ et $B$ sont premiers entre eux si et seulement s'ils n'ont **aucune racine complexe commune**. En particulier, un polynôme non constant $P$ n'a que des racines simples dans $\mathbb{C}$ si et seulement si $P \wedge P' = 1$.`,
        proofIdea: String.raw`La division euclidienne de deux polynômes de $\mathbb{K}[X]$ est la même dans $\mathbb{C}[X]$, par unicité : l'algorithme d'Euclide donne donc le même résultat. Si $z \in \mathbb{C}$ est racine commune, $X - z$ divise $A \wedge B$ dans $\mathbb{C}[X]$ ; inversement, si $A \wedge B$ n'est pas constant, il a une racine complexe (d'Alembert-Gauss), qui est racine de $A$ et de $B$. Enfin, $z$ est racine multiple de $P$ si et seulement si $P(z) = P'(z) = 0$.`,
      },
      {
        name: "Décomposition en facteurs irréductibles",
        statement: String.raw`Tout polynôme non constant de $\mathbb{K}[X]$ s'écrit $P = c\, P_1^{m_1} \cdots P_r^{m_r}$, avec $c \in \mathbb{K}^*$, $P_1, \dots, P_r$ irréductibles unitaires deux à deux distincts et $m_i \ge 1$ ; cette écriture est unique à l'ordre près des facteurs. Le PGCD de deux polynômes non nuls est le produit de leurs facteurs irréductibles communs, chacun avec le plus petit des deux exposants.`,
        proofIdea: String.raw`Existence par récurrence forte sur le degré : $P$ est irréductible, ou bien $P = AB$ avec $A$ et $B$ de degrés strictement plus petits. Unicité : un irréductible qui divise un produit divise l'un des facteurs, donc tout facteur irréductible d'une écriture apparaît dans l'autre.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Pour $a \neq b$ dans $\mathbb{K}$, $X - a$ et $X - b$ sont premiers entre eux.`,
        explanation: String.raw`$(X - b) - (X - a) = a - b \neq 0$, d'où la relation de Bézout $\frac{1}{a - b}(X - b) - \frac{1}{a - b}(X - a) = 1$. Plus généralement, $(X - a)^m$ et $(X - b)^k$ sont premiers entre eux pour tous $m, k \ge 1$, puisqu'ils n'ont aucune racine complexe commune.`,
      },
      {
        statement: String.raw`Racines multiples de $P = X^3 - 3X + 2$.`,
        explanation: String.raw`$P' = 3X^2 - 3 = 3(X - 1)(X + 1)$. Les racines communes à $P$ et $P'$ sont à chercher parmi $1$ et $-1$ : $P(1) = 0$ et $P(-1) = 4$. Donc $P \wedge P' = X - 1$ : $1$ est la seule racine multiple de $P$, et elle est double car $P''(1) = 6 \neq 0$. De fait, $P = (X - 1)^2 (X + 2)$.`,
      },
      {
        statement: String.raw`Pour $a, b \ge 1$ : $(X^a - 1) \wedge (X^b - 1) = X^{a \wedge b} - 1$.`,
        explanation: String.raw`Si $a = bq + r$ avec $0 \le r < b$, alors $X^a - 1 = X^r (X^{bq} - 1) + (X^r - 1)$, et $X^b - 1$ divise $X^{bq} - 1$. Le reste de la division de $X^a - 1$ par $X^b - 1$ est donc $X^r - 1$ : l'algorithme d'Euclide sur les polynômes suit celui sur les exposants, et son dernier reste non nul est $X^{a \wedge b} - 1$. Par exemple, $(X^6 - 1) \wedge (X^4 - 1) = X^2 - 1$.`,
      },
    ],
  },
};

export const POLYNOMIAL_ARITHMETIC_METHOD: HandwrittenSheet = {
  notion: "polynomial-arithmetic",
  kind: "method",
  content: {
    goal: String.raw`Calculer le PGCD de deux polynômes et une relation de Bézout $AU + BV = A \wedge B$ par l'algorithme d'Euclide étendu, sans connaître leurs racines.`,
    whenToUse: String.raw`On demande un PGCD de polynômes, des polynômes $U, V$ tels que $AU + BV = 1$ (par exemple pour inverser un polynôme modulo un autre, ou pour préparer une décomposition en éléments simples), de montrer que deux polynômes sont premiers entre eux, ou de trouver leurs racines communes. Si les deux polynômes sont déjà factorisés, lire directement le PGCD sur les facteurs communs est plus rapide.`,
    steps: [
      {
        title: "Enchaîner les divisions euclidiennes",
        detail: String.raw`Diviser le polynôme de plus grand degré par l'autre, puis le diviseur par le reste, et ainsi de suite : $R_{k-1} = Q_k R_k + R_{k+1}$ avec $\deg R_{k+1} < \deg R_k$, jusqu'au reste nul. Garder la trace de chaque quotient : ils servent à la remontée.`,
      },
      {
        title: "Normaliser le dernier reste non nul",
        detail: String.raw`Le dernier reste non nul $R_n$ est un PGCD à une constante près : $A \wedge B$ est $R_n$ divisé par son coefficient dominant. Si $R_n$ est une constante non nulle, $A$ et $B$ sont premiers entre eux.`,
      },
      {
        title: "Remonter les divisions",
        detail: String.raw`Partir de $R_n = R_{n-2} - Q_{n-1} R_{n-1}$ et remplacer, à chaque étape, le reste d'indice le plus élevé par son expression en fonction des deux précédents, jusqu'à n'avoir plus que $A$ et $B$. Diviser enfin toute la relation par le coefficient dominant de $R_n$.`,
      },
      {
        title: "Vérifier",
        detail: String.raw`Développer $AU + BV$ et retrouver exactement $A \wedge B$. À défaut, tester la relation en deux ou trois valeurs de $X$ : une erreur de signe dans la remontée y résiste rarement.`,
      },
      {
        title: "Exploiter le résultat",
        detail: String.raw`Les racines communes à $A$ et $B$ dans $\mathbb{C}$ sont exactement les racines de $A \wedge B$. Avec $B = P'$ et $A = P$ : les racines multiples de $P$ sont les racines de $P \wedge P'$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Donner le dernier reste non nul comme PGCD sans le rendre unitaire.`,
        counterexample: String.raw`Pour $A = X^3 + 2X^2 + 2X + 1$ et $B = X^2 - 1$ : $A = (X + 2)B + (3X + 3)$, puis $B = (3X + 3) \cdot \frac{1}{3}(X - 1)$. Le dernier reste non nul est $3X + 3$, et $A \wedge B = X + 1$.`,
      },
      {
        statement: String.raw`Conclure $A \wedge B = D$ d'une relation $AU + BV = D$ avec $D$ non constant : elle prouve seulement que $A \wedge B$ divise $D$.`,
        counterexample: String.raw`$(X + 1) \cdot X + (X - 1) \cdot (-X) = 2X$, mais $(X + 1) \wedge (X - 1) = 1$.`,
      },
      {
        statement: String.raw`Déduire que deux polynômes réels sont premiers entre eux de l'absence de racine **réelle** commune : ce sont les racines complexes qui comptent.`,
        counterexample: String.raw`$A = X(X^2 + 1)$ et $B = (X - 1)(X^2 + 1)$ n'ont aucune racine réelle commune, mais $A \wedge B = X^2 + 1$ ; ils partagent les racines complexes $i$ et $-i$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soient $A = X^4 + X^2 - X - 1$ et $B = X^3 - 1$. Calculer $D = A \wedge B$, trouver $U, V \in \mathbb{R}[X]$ tels que $AU + BV = D$, puis donner les racines complexes communes à $A$ et $B$.`,
      solution: String.raw`**Divisions successives.** On divise $A$ par $B$ : $A - XB = X^4 + X^2 - X - 1 - (X^4 - X) = X^2 - 1$, de degré $2 < 3$. Puis $B$ par $X^2 - 1$ : $B - X(X^2 - 1) = X^3 - 1 - X^3 + X = X - 1$. Enfin $X^2 - 1 = (X + 1)(X - 1)$, de reste nul :
$$A = X \cdot B + (X^2 - 1), \qquad B = X \cdot (X^2 - 1) + (X - 1), \qquad X^2 - 1 = (X + 1)(X - 1) + 0.$$

**PGCD.** Le dernier reste non nul est $X - 1$, déjà unitaire : $D = X - 1$.

**Remontée.** De la deuxième division, $X - 1 = B - X(X^2 - 1)$ ; de la première, $X^2 - 1 = A - XB$. Donc
$$X - 1 = B - X(A - XB) = -X \cdot A + (X^2 + 1) \cdot B.$$
On prend $U = -X$ et $V = X^2 + 1$.

**Vérification.** $-X(X^4 + X^2 - X - 1) = -X^5 - X^3 + X^2 + X$ et $(X^2 + 1)(X^3 - 1) = X^5 + X^3 - X^2 - 1$ ; la somme vaut bien $X - 1$.

**Racines communes.** Ce sont les racines de $D = X - 1$ : la seule racine complexe commune à $A$ et $B$ est $1$. En effet $A(1) = 0$ et $B(1) = 0$, tandis que les deux autres racines de $B$, $j = e^{2i\pi/3}$ et $\bar{j}$, ne sont pas racines de $A$ : comme $j^3 = 1$, $A(j) = j + j^2 - j - 1 = j^2 - 1 \neq 0$, et de même $A(\bar{j}) = j - 1 \neq 0$.`,
    },
  },
};

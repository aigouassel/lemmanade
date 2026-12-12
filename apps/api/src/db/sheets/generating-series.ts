import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const GENERATING_SERIES_COURSE: HandwrittenSheet = {
  notion: "generating-series",
  kind: "course",
  content: {
    intro: r`On code une suite $(a_n)$ par la série $\sum a_n x^n$. Une récurrence devient une équation sur cette série, un problème de dénombrement par décomposition devient un produit de séries ; on revient aux coefficients par décomposition en éléments simples.`,
    definitions: [
      {
        term: "Série génératrice",
        statement: r`La **série génératrice** (ordinaire) d'une suite $(a_n)_{n \geq 0}$ de nombres complexes est la série formelle $A(x) = \sum_{n \geq 0} a_n x^n$. On note $[x^n]A = a_n$ son coefficient d'indice $n$. Si son rayon de convergence est strictement positif, on l'identifie à la somme de la série entière au voisinage de $0$, et les coefficients sont déterminés par cette fonction.`,
      },
      {
        term: "Opérations",
        statement: r`Les séries formelles s'additionnent terme à terme et se multiplient par le **produit de Cauchy** :

$$\left(\sum_n a_n x^n\right)\left(\sum_n b_n x^n\right) = \sum_n \left(\sum_{k=0}^n a_k b_{n-k}\right) x^n.$$

Une série $B$ est inversible si et seulement si $b_0 \neq 0$. On dérive terme à terme : $A'(x) = \sum_{n \geq 0} (n + 1)a_{n+1} x^n$.`,
      },
      {
        term: "Série génératrice exponentielle",
        statement: r`La **série génératrice exponentielle** de $(a_n)$ est $\sum_{n \geq 0} a_n \frac{x^n}{n!}$. Le produit de deux telles séries a pour coefficients $\sum_{k=0}^n \binom{n}{k} a_k b_{n-k}$ : elle est adaptée aux objets étiquetés.`,
      },
    ],
    theorems: [
      {
        name: "Séries usuelles",
        statement: r`Pour $a \in \mathbb{C}$ et $k \geq 1$ :

$$\frac{1}{1 - ax} = \sum_{n \geq 0} a^n x^n, \qquad \frac{1}{(1 - x)^k} = \sum_{n \geq 0} \binom{n + k - 1}{k - 1} x^n.$$`,
        proofIdea: r`La première se vérifie en multipliant par $1 - ax$. La seconde, par récurrence sur $k$ en dérivant, ou en remarquant que le coefficient de $x^n$ dans $\left(\sum_j x^j\right)^k$ est le nombre de $k$-uplets d'entiers naturels de somme $n$, qui vaut $\binom{n + k - 1}{k - 1}$.`,
      },
      {
        name: "Récurrences linéaires et fractions rationnelles",
        statement: r`$(a_n)$ vérifie $a_{n+k} = c_1 a_{n+k-1} + \dots + c_k a_n$ pour tout $n \geq 0$ si et seulement si $Q(x) A(x)$ est un polynôme de degré $< k$, où $Q(x) = 1 - c_1 x - \dots - c_k x^k$. La série génératrice est alors la fraction rationnelle $P/Q$.`,
        proofIdea: r`Pour $m \geq k$, le coefficient de $x^m$ dans $Q(x)A(x)$ est $a_m - c_1 a_{m-1} - \dots - c_k a_{m-k}$ : il est nul pour tout $m \geq k$ exactement quand la récurrence est vérifiée.`,
      },
      {
        name: "Principe du produit",
        statement: r`Si un objet de taille $n$ se décompose de façon unique en un couple formé d'un objet d'une classe $\mathcal{B}$ de taille $k$ et d'un objet d'une classe $\mathcal{C}$ de taille $n - k$, alors les séries génératrices des nombres d'objets vérifient $A = BC$.`,
        proofIdea: r`Le nombre d'objets de taille $n$ est $\sum_{k=0}^n b_k c_{n-k}$, c'est-à-dire le coefficient de $x^n$ dans le produit de Cauchy.`,
      },
    ],
    examples: [
      {
        statement: r`Suite de Fibonacci : $F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$.`,
        explanation: r`$(1 - x - x^2)F(x)$ est un polynôme de degré $< 2$, égal à $F_0 + (F_1 - F_0)x = x$ : $F(x) = \frac{x}{1 - x - x^2}$. Avec $\varphi = \frac{1 + \sqrt{5}}{2}$ et $\psi = \frac{1 - \sqrt{5}}{2}$, $1 - x - x^2 = (1 - \varphi x)(1 - \psi x)$ et les éléments simples donnent $F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}$.`,
      },
      {
        statement: r`Nombre de solutions de $a + b + c = n$ en entiers naturels.`,
        explanation: r`C'est le coefficient de $x^n$ dans $\left(\frac{1}{1 - x}\right)^3$, soit $\binom{n + 2}{2}$.`,
      },
      {
        statement: r`Payer $n$ euros avec des pièces de $1$ et de $2$ euros, sans tenir compte de l'ordre.`,
        explanation: r`Le nombre de façons est $[x^n] \frac{1}{(1 - x)(1 - x^2)}$ : le facteur $\frac{1}{1 - x^2} = \sum_j x^{2j}$ code le nombre $j$ de pièces de $2$ euros. On trouve $\lfloor n/2 \rfloor + 1$, puisque $j$ peut prendre toute valeur de $0$ à $\lfloor n/2 \rfloor$.`,
      },
    ],
  },
};

export const GENERATING_SERIES_METHOD: HandwrittenSheet = {
  notion: "generating-series",
  kind: "method",
  content: {
    goal: r`Trouver le terme général d'une suite définie par une récurrence, ou un nombre d'objets, en passant par sa série génératrice.`,
    whenToUse: r`Une récurrence linéaire avec un second membre (polynôme, exponentielle), une convolution $\sum_k a_k a_{n-k}$ dans la récurrence, un dénombrement d'objets qui se décomposent en morceaux indépendants (pièces de monnaie, partitions, solutions d'une équation en entiers).`,
    steps: [
      {
        title: "Poser la série et traduire la relation",
        detail: r`Poser $A(x) = \sum_{n \geq 0} a_n x^n$, multiplier la récurrence par $x^{n+k}$ (où $k$ est le décalage maximal) et sommer sur tous les $n$ pour lesquels elle est valable. Utiliser $\sum_{n \geq 0} a_{n+1} x^{n+1} = A(x) - a_0$ et, plus généralement, $\sum_{n \geq 0} a_{n+k} x^{n+k} = A(x) - \sum_{j < k} a_j x^j$.`,
      },
      {
        title: r`Résoudre en $A$`,
        detail: r`On obtient une équation algébrique, le plus souvent linéaire, en $A(x)$ ; l'isoler. Pour un dénombrement, écrire directement $A$ comme produit des séries des morceaux.`,
      },
      {
        title: "Décomposer en éléments simples",
        detail: r`Si $A$ est rationnelle, factoriser son dénominateur en produits de $(1 - \alpha x)^m$ et décomposer en éléments simples de la forme $\frac{c}{(1 - \alpha x)^j}$, plus une partie polynomiale si le numérateur est de degré au moins celui du dénominateur (elle ne modifie que les premiers coefficients).`,
      },
      {
        title: "Lire les coefficients et vérifier",
        detail: r`$[x^n]\frac{1}{(1 - \alpha x)^j} = \binom{n + j - 1}{j - 1}\alpha^n$. Contrôler la formule finale sur les premiers termes, calculés directement à partir de la récurrence.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Se tromper dans les décalages d'indices ou oublier les termes initiaux.`,
        counterexample: r`$\sum_{n \geq 0} a_{n+1} x^n = \frac{A(x) - a_0}{x}$, et non $\frac{A(x)}{x}$.`,
      },
      {
        statement: r`Lire un coefficient de travers.`,
        counterexample: r`$[x^n]\frac{1}{(1 - x)^2} = n + 1$, pas $n$ : $\frac{1}{(1 - x)^2} = 1 + 2x + 3x^2 + \cdots$`,
      },
      {
        statement: r`Évaluer une série génératrice en un point sans se soucier de sa convergence.`,
        counterexample: r`$\sum_n n!\,x^n$ est une série formelle parfaitement légitime, mais de rayon nul : on ne peut ni l'évaluer en un $x \neq 0$, ni l'identifier à une fonction. Les calculs purement algébriques restent valables dans l'anneau des séries formelles.`,
      },
    ],
    workedExample: {
      statement: r`Déterminer la suite définie par $a_0 = 1$ et $a_{n+1} = 2a_n + n$ pour $n \geq 0$.`,
      solution: r`Multiplier par $x^{n+1}$ et sommer sur $n \geq 0$ :

$$A(x) - 1 = 2xA(x) + \sum_{n \geq 0} n x^{n+1} = 2xA(x) + \frac{x^2}{(1 - x)^2},$$

car $\sum_{n \geq 0} n x^n = \frac{x}{(1 - x)^2}$. Donc

$$A(x) = \frac{1}{1 - 2x} + \frac{x^2}{(1 - 2x)(1 - x)^2}.$$

Les éléments simples donnent $\frac{x^2}{(1 - 2x)(1 - x)^2} = \frac{1}{1 - 2x} - \frac{1}{(1 - x)^2}$ (vérification : $(1 - x)^2 - (1 - 2x) = x^2$). Ainsi $A(x) = \frac{2}{1 - 2x} - \frac{1}{(1 - x)^2}$ et

$$a_n = 2^{n+1} - (n + 1).$$

Contrôle : $a_0 = 1$, $a_1 = 2$, $a_2 = 5$, $a_3 = 12$, comme par la récurrence.`,
    },
  },
};

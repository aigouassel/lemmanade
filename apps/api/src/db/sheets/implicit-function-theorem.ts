import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const IMPLICIT_FUNCTION_THEOREM_COURSE: HandwrittenSheet = {
  notion: "implicit-function-theorem",
  kind: "course",
  content: {
    intro: r`Une équation $f(x, y) = 0$ définit-elle $y$ comme fonction de $x$ ? Le théorème des fonctions implicites répond localement : oui, et de façon régulière, dès que la différentielle par rapport à $y$ est inversible. On calcule alors les dérivées de la fonction implicite sans jamais l'expliciter.`,
    definitions: [
      {
        term: "Différentielles partielles",
        statement: r`Soit $U$ un ouvert de $\mathbb{R}^n \times \mathbb{R}^p$ et $f : U \to \mathbb{R}^p$ différentiable en $(a, b)$. La **différentielle partielle** $D_y f(a, b) \in \mathcal{L}(\mathbb{R}^p, \mathbb{R}^p)$ est la différentielle en $b$ de $y \mapsto f(a, y)$ ; de même $D_x f(a, b) \in \mathcal{L}(\mathbb{R}^n, \mathbb{R}^p)$ pour $x \mapsto f(x, b)$. On a $Df(a, b)(h, k) = D_x f(a, b)\, h + D_y f(a, b)\, k$. Pour $n = p = 1$, ce sont les dérivées partielles $\frac{\partial f}{\partial x}(a, b)$ et $\frac{\partial f}{\partial y}(a, b)$.`,
      },
      {
        term: "Fonction implicite",
        statement: r`Une fonction $\varphi$ définie au voisinage de $a$ est une **fonction implicite** définie par l'équation $f(x, y) = 0$ si $\varphi(a) = b$ et $f(x, \varphi(x)) = 0$ pour tout $x$ de ce voisinage : l'ensemble des solutions y est le graphe de $\varphi$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème des fonctions implicites",
        statement: r`Soit $U$ un ouvert de $\mathbb{R}^n \times \mathbb{R}^p$, $f : U \to \mathbb{R}^p$ de classe $C^k$ ($k \ge 1$) et $(a, b) \in U$ tel que $f(a, b) = 0$ et $D_y f(a, b)$ soit **inversible**. Alors il existe un voisinage ouvert $V$ de $a$, un voisinage ouvert $W$ de $b$, avec $V \times W \subset U$, et une unique fonction $\varphi : V \to W$ telle que
$$\forall (x, y) \in V \times W, \quad f(x, y) = 0 \iff y = \varphi(x).$$
De plus $\varphi$ est de classe $C^k$, et $D\varphi(x) = -\big(D_y f(x, \varphi(x))\big)^{-1} D_x f(x, \varphi(x))$.`,
        proofIdea: r`L'application $F(x, y) = (x, f(x, y))$ a pour différentielle en $(a, b)$ la matrice par blocs $\begin{pmatrix} I_n & 0 \\ D_x f & D_y f \end{pmatrix}$, inversible. Le théorème d'inversion locale donne un inverse local $C^k$ de $F$, de la forme $(x, z) \mapsto (x, g(x, z))$, et $\varphi(x) = g(x, 0)$. La formule de $D\varphi$ vient de la dérivation de $f(x, \varphi(x)) = 0$.`,
      },
      {
        name: "Cas d'une équation à deux variables",
        statement: r`Si $f : U \subset \mathbb{R}^2 \to \mathbb{R}$ est de classe $C^1$, $f(a, b) = 0$ et $\frac{\partial f}{\partial y}(a, b) \neq 0$, alors au voisinage de $(a, b)$ la courbe $f = 0$ est le graphe d'une fonction $\varphi$ de classe $C^1$, avec
$$\varphi'(x) = -\frac{\frac{\partial f}{\partial x}(x, \varphi(x))}{\frac{\partial f}{\partial y}(x, \varphi(x))}.$$
La tangente en $(a, b)$ est orthogonale à $\nabla f(a, b)$.`,
      },
    ],
    examples: [
      {
        statement: r`Le cercle $x^2 + y^2 - 1 = 0$.`,
        explanation: r`$\frac{\partial f}{\partial y} = 2y$ ne s'annule qu'en $(\pm 1, 0)$. Près de $(0, 1)$, on trouve $\varphi(x) = \sqrt{1 - x^2}$, et la formule donne $\varphi'(x) = -\frac{x}{\varphi(x)}$. Près de $(1, 0)$, $y$ n'est pas fonction de $x$ (deux valeurs à gauche, aucune à droite), mais $\frac{\partial f}{\partial x} = 2 \neq 0$ : c'est $x$ qui est fonction de $y$.`,
      },
      {
        statement: r`Le théorème est local.`,
        explanation: r`Même pour le cercle, aucune fonction $\varphi$ définie sur $]-1, 1[$ entier ne décrit toute la courbe : le théorème donne un graphe au voisinage d'un point, pas une paramétrisation globale.`,
      },
    ],
  },
};

export const IMPLICIT_FUNCTION_THEOREM_METHOD: HandwrittenSheet = {
  notion: "implicit-function-theorem",
  kind: "method",
  content: {
    goal: r`Montrer qu'une équation $f(x, y) = 0$ définit implicitement $y = \varphi(x)$ au voisinage d'un point, puis calculer $\varphi'(a)$, $\varphi''(a)$ ou un développement limité de $\varphi$.`,
    whenToUse: r`Une équation qu'on ne sait pas résoudre explicitement en $y$, dont on connaît une solution $(a, b)$ ; on demande la tangente à une courbe définie par une équation, ou le comportement local de la solution.`,
    steps: [
      {
        title: "Mettre sous la forme f(x, y) = 0",
        detail: r`Tout passer dans un membre, vérifier que $f$ est de classe $C^1$ (ou $C^k$) sur un ouvert contenant $(a, b)$ et que $f(a, b) = 0$.`,
      },
      {
        title: "Vérifier l'hypothèse clé",
        detail: r`Calculer $\frac{\partial f}{\partial y}(a, b)$ et vérifier qu'il est non nul (en dimension supérieure : $D_y f(a, b)$ inversible). On conclut à l'existence de $\varphi$, de classe $C^k$, au voisinage de $a$.`,
      },
      {
        title: "Dériver l'identité",
        detail: r`Dériver $f(x, \varphi(x)) = 0$ par rapport à $x$ : $\frac{\partial f}{\partial x} + \frac{\partial f}{\partial y}\, \varphi' = 0$, puis évaluer en $x = a$ pour obtenir $\varphi'(a)$.`,
      },
      {
        title: "Monter en ordre",
        detail: r`Dériver une seconde fois l'identité obtenue (pas la formule du quotient), puis évaluer en $a$ en utilisant les valeurs déjà connues. Un développement limité s'obtient aussi en injectant $\varphi(x) = b + \alpha (x - a) + \beta (x - a)^2 + o((x - a)^2)$ dans l'équation.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier le signe moins : $\varphi'(a) = -\frac{\partial_x f(a, b)}{\partial_y f(a, b)}$.`,
      },
      {
        statement: r`Croire que $\frac{\partial f}{\partial y}(a, b) = 0$ interdit toujours une fonction implicite : le théorème ne s'applique pas, sans plus.`,
        counterexample: r`Pour $f(x, y) = y^3 - x$ en $(0, 0)$, $\frac{\partial f}{\partial y}(0, 0) = 0$, et pourtant $y = x^{1/3}$ (racine cubique réelle) est l'unique solution : une fonction continue, mais non dérivable en $0$. Pour $f(x, y) = x^2 - y^2$, au contraire, deux branches $y = \pm x$ se croisent en $(0, 0)$ : aucune fonction.`,
      },
      {
        statement: r`Prendre $\varphi$ pour une fonction définie partout : le théorème ne donne qu'un voisinage, sans en préciser la taille.`,
      },
    ],
    workedExample: {
      statement: r`Montrer que l'équation $e^{x + y} + y - 1 = 0$ définit $y = \varphi(x)$ au voisinage de $(0, 0)$, et donner le développement limité de $\varphi$ à l'ordre $2$ en $0$.`,
      solution: r`$f(x, y) = e^{x + y} + y - 1$ est de classe $C^\infty$, $f(0, 0) = 0$ et $\frac{\partial f}{\partial y} = e^{x + y} + 1$ vaut $2 \neq 0$ en $(0, 0)$ : $\varphi$ existe, de classe $C^\infty$, avec $\varphi(0) = 0$.

Dérivons $e^{x + \varphi(x)} + \varphi(x) - 1 = 0$ :

$$e^{x + \varphi}\,(1 + \varphi') + \varphi' = 0.$$

En $0$ : $1 + \varphi'(0) + \varphi'(0) = 0$, d'où $\varphi'(0) = -\frac{1}{2}$. Dérivons encore :

$$e^{x + \varphi}\,(1 + \varphi')^2 + e^{x + \varphi}\, \varphi'' + \varphi'' = 0.$$

En $0$ : $\frac{1}{4} + 2\varphi''(0) = 0$, d'où $\varphi''(0) = -\frac{1}{8}$. Par Taylor-Young :

$$\varphi(x) = -\frac{x}{2} - \frac{x^2}{16} + o(x^2).$$`,
    },
  },
};

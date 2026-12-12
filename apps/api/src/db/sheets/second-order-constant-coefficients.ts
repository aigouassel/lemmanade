import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const SECOND_ORDER_CONSTANT_COEFFICIENTS_COURSE: HandwrittenSheet = {
  notion: "second-order-constant-coefficients",
  kind: "course",
  content: {
    intro: r`Les équations $ay'' + by' + cy = f(x)$ modélisent oscillateurs, circuits et ressorts. Leurs solutions s'obtiennent par le calcul : les racines d'une équation du second degré donnent celles de l'équation homogène, et un second membre usuel se traite par une solution particulière de forme connue.`,
    definitions: [
      {
        term: "Équation et équation homogène associée",
        statement: r`Soit $a, b, c \in \mathbb{K}$ ($\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$) avec $a \neq 0$, et $f$ continue sur un intervalle $I$. On étudie $(E) : ay'' + by' + cy = f(x)$, d'inconnue $y : I \to \mathbb{K}$ deux fois dérivable. L'**équation homogène** associée est $(H) : ay'' + by' + cy = 0$.`,
      },
      {
        term: "Équation caractéristique",
        statement: r`L'**équation caractéristique** de $(H)$ est $ar^2 + br + c = 0$, de discriminant $\Delta = b^2 - 4ac$. Elle vient de ce que $x \mapsto e^{rx}$ est solution de $(H)$ si et seulement si $ar^2 + br + c = 0$.`,
      },
    ],
    theorems: [
      {
        name: "Structure des solutions",
        statement: r`Les solutions de $(H)$ forment un $\mathbb{K}$-espace vectoriel de dimension $2$. Si $y_p$ est une solution de $(E)$, les solutions de $(E)$ sont exactement les $y_p + y_h$, $y_h$ solution de $(H)$. Pour tous $x_0 \in I$ et $y_0, y_1 \in \mathbb{K}$, il existe une unique solution de $(E)$ sur $I$ telle que $y(x_0) = y_0$ et $y'(x_0) = y_1$.`,
        proofIdea: r`L'application $y \mapsto ay'' + by' + cy$ est linéaire : $(H)$ est son noyau, et deux solutions de $(E)$ diffèrent d'une solution de $(H)$. L'existence et l'unicité avec conditions initiales découlent du cas homogène explicite ci-dessous et de la méthode de variation des constantes.`,
      },
      {
        name: "Solutions de l'équation homogène",
        statement: r`Soit $r_1, r_2$ les racines de l'équation caractéristique.
- Si $\Delta \neq 0$ : $y(x) = \lambda e^{r_1 x} + \mu e^{r_2 x}$.
- Si $\Delta = 0$ (racine double $r$) : $y(x) = (\lambda + \mu x)e^{rx}$.
- Cas réel avec $\Delta < 0$, racines $\alpha \pm i\beta$ ($\beta > 0$) : les solutions réelles sont $y(x) = e^{\alpha x}\left(\lambda\cos(\beta x) + \mu\sin(\beta x)\right)$, $\lambda, \mu \in \mathbb{R}$.`,
        proofIdea: r`Poser $y = z e^{rx}$ avec $r$ racine : l'équation devient $az'' + (2ar + b)z' = 0$. Si $r$ est double, $2ar + b = 0$, donc $z'' = 0$ et $z$ est affine. Sinon, $z'$ vérifie une équation du premier ordre, $z' = Ce^{(r_2 - r_1)x}$, d'où $z = \lambda + \mu e^{(r_2 - r_1)x}$. Dans le cas réel, on prend les parties réelle et imaginaire de $e^{(\alpha + i\beta)x}$.`,
      },
      {
        name: "Second membre exponentielle-polynôme",
        statement: r`Si $f(x) = P(x)e^{mx}$ avec $P$ polynôme et $m \in \mathbb{K}$, $(E)$ a une solution particulière de la forme $x^k Q(x) e^{mx}$, où $Q$ est un polynôme de même degré que $P$ et $k \in \{0, 1, 2\}$ est la multiplicité de $m$ comme racine de l'équation caractéristique ($k = 0$ si $m$ n'est pas racine).`,
        proofIdea: r`Avec $y = z e^{mx}$, l'équation devient $az'' + (2am + b)z' + (am^2 + bm + c)z = P$. Selon que $am^2 + bm + c \neq 0$, ou qu'il est nul avec $2am + b \neq 0$, ou que les deux sont nuls, on cherche $z$ polynôme de degré $\deg P$, $\deg P + 1$ ou $\deg P + 2$ : l'application $z \mapsto az'' + (2am + b)z' + (am^2 + bm + c)z$ est alors surjective sur les polynômes de degré au plus $\deg P$.`,
      },
    ],
    examples: [
      {
        statement: r`$y'' + \omega^2 y = 0$, $\omega > 0$ (oscillateur harmonique).`,
        explanation: r`Racines $\pm i\omega$ : $y(x) = \lambda\cos(\omega x) + \mu\sin(\omega x)$, qu'on écrit aussi $A\cos(\omega x - \varphi)$.`,
      },
      {
        statement: r`$y'' + 2y' + 5y = 0$.`,
        explanation: r`$\Delta = 4 - 20 = -16$, racines $-1 \pm 2i$ : $y(x) = e^{-x}\left(\lambda\cos(2x) + \mu\sin(2x)\right)$. Oscillations amorties.`,
      },
      {
        statement: r`$y'' - 2y' + y = 0$.`,
        explanation: r`Racine double $1$ : $y(x) = (\lambda + \mu x)e^x$.`,
      },
    ],
  },
};

export const SECOND_ORDER_CONSTANT_COEFFICIENTS_METHOD: HandwrittenSheet = {
  notion: "second-order-constant-coefficients",
  kind: "method",
  content: {
    goal: r`Résoudre $ay'' + by' + cy = f(x)$ quand $f$ est une exponentielle-polynôme, un cosinus ou un sinus, ou une somme de tels termes, avec d'éventuelles conditions initiales.`,
    whenToUse: r`Une équation linéaire du second ordre dont les coefficients de $y''$, $y'$ et $y$ sont des constantes, avec un second membre de la forme $P(x)e^{mx}$, $P(x)\cos(\omega x)$ ou $P(x)\sin(\omega x)$.`,
    steps: [
      {
        title: "Résoudre l'équation homogène",
        detail: r`Écrire l'équation caractéristique $ar^2 + br + c = 0$, trouver ses racines, et en déduire $y_h$ selon le signe de $\Delta$.`,
      },
      {
        title: "Choisir la forme de la solution particulière",
        detail: r`Pour $f(x) = P(x)e^{mx}$ : chercher $y_p = x^k Q(x)e^{mx}$, $\deg Q = \deg P$, où $k$ est la multiplicité de $m$ comme racine caractéristique. Pour $\cos(\omega x)$ ou $\sin(\omega x)$ (équation réelle) : résoudre avec $e^{i\omega x}$, puis prendre la partie réelle ou imaginaire.`,
      },
      {
        title: "Identifier les coefficients",
        detail: r`Reporter $y_p$ dans l'équation et identifier. Pour un second membre somme de plusieurs termes, traiter chacun séparément et additionner (principe de superposition).`,
      },
      {
        title: "Écrire la solution générale, puis les conditions initiales",
        detail: r`$y = y_p + y_h$. Les conditions $y(x_0) = y_0$, $y'(x_0) = y_1$ s'imposent à cette solution **générale**, pas à $y_h$ seule : elles donnent un système de deux équations en $\lambda$, $\mu$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier le facteur $x^k$ quand $m$ est racine de l'équation caractéristique (résonance).`,
        counterexample: r`Pour $y'' + y = \cos x$, aucune solution de la forme $A\cos x + B\sin x$ ne convient (elles sont solutions de l'équation homogène) : il faut $y_p = \frac{x}{2}\sin x$.`,
      },
      {
        statement: r`Imposer les conditions initiales à la solution homogène avant d'ajouter la solution particulière.`,
      },
      {
        statement: r`Dans le cas réel avec $\Delta < 0$, écrire $\lambda e^{r_1 x} + \mu e^{r_2 x}$ avec $\lambda, \mu$ réels : ces fonctions ne sont pas réelles en général. Il faut la forme $e^{\alpha x}(\lambda\cos\beta x + \mu\sin\beta x)$.`,
      },
    ],
    workedExample: {
      statement: r`Résoudre $y'' - 2y' + y = e^x$ avec $y(0) = 1$ et $y'(0) = 0$.`,
      solution: r`L'équation caractéristique $r^2 - 2r + 1 = (r - 1)^2$ a la racine double $1$ : $y_h(x) = (\lambda + \mu x)e^x$.

Le second membre est $e^{1 \cdot x}$ et $1$ est racine double : on cherche $y_p = c\,x^2 e^x$. Alors $y_p' = c(x^2 + 2x)e^x$ et $y_p'' = c(x^2 + 4x + 2)e^x$, d'où
$$y_p'' - 2y_p' + y_p = c\left[(x^2 + 4x + 2) - 2(x^2 + 2x) + x^2\right]e^x = 2c\,e^x,$$
et $c = \frac{1}{2}$.

La solution générale est $y(x) = \left(\lambda + \mu x + \frac{x^2}{2}\right)e^x$, de dérivée $y'(x) = \left(\lambda + \mu + (\mu + 1)x + \frac{x^2}{2}\right)e^x$. Les conditions donnent $\lambda = 1$ et $\lambda + \mu = 0$, soit $\mu = -1$ :
$$y(x) = \left(1 - x + \frac{x^2}{2}\right)e^x.$$`,
    },
  },
};

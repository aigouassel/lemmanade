import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const FIRST_ORDER_LINEAR_ODES_COURSE: HandwrittenSheet = {
  notion: "first-order-linear-odes",
  kind: "course",
  content: {
    intro: r`Une équation $y' + a(x)\,y = b(x)$ relie une fonction inconnue à sa dérivée : refroidissement d'un corps, charge d'un condensateur, désintégration radioactive. C'est le cas rare où l'on sait tout : les solutions s'écrivent explicitement à l'aide de primitives, et une condition initiale en sélectionne exactement une.`,
    definitions: [
      {
        term: "Équation linéaire du premier ordre",
        statement: r`Soit $I$ un intervalle de $\mathbb{R}$ et $a, b : I \to \mathbb{K}$ deux fonctions continues ($\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$). Une **solution** sur $I$ de l'équation
$$(E) : y' + a(x)\,y = b(x)$$
est une fonction $y : I \to \mathbb{K}$ dérivable telle que $y'(x) + a(x)\,y(x) = b(x)$ pour tout $x \in I$. L'**équation homogène** associée est $(H) : y' + a(x)\,y = 0$ ; la fonction $b$ est le **second membre**.`,
      },
      {
        term: "Forme normalisée",
        statement: r`Une équation $\alpha(x)\,y' + \beta(x)\,y = \gamma(x)$ se ramène à la forme $(E)$ en divisant par $\alpha(x)$, ce qui n'est possible que sur un intervalle où $\alpha$ **ne s'annule pas**. Les théorèmes ci-dessous concernent la forme normalisée, sur un tel intervalle.`,
      },
      {
        term: "Problème de Cauchy",
        statement: r`C'est la donnée de l'équation $(E)$ et d'une **condition initiale** $y(x_0) = y_0$, avec $x_0 \in I$ et $y_0 \in \mathbb{K}$.`,
      },
    ],
    theorems: [
      {
        name: "Solutions de l'équation homogène",
        statement: r`Soit $A$ une primitive de $a$ sur $I$. Les solutions de $(H)$ sur $I$ sont exactement les fonctions
$$y(x) = \lambda\,e^{-A(x)}, \qquad \lambda \in \mathbb{K}.$$
Elles forment une droite vectorielle. En particulier, une solution de $(H)$ qui s'annule en un point est la fonction nulle.`,
        proofIdea: r`Ces fonctions sont bien solutions, par dérivation. Réciproquement, si $y$ est solution, on dérive $z = y\,e^{A}$ : $z' = (y' + a\,y)\,e^{A} = 0$. Sur un **intervalle**, une fonction de dérivée nulle est constante : $z = \lambda$, soit $y = \lambda\,e^{-A}$.`,
      },
      {
        name: "Structure des solutions de l'équation complète",
        statement: r`L'équation $(E)$ possède des solutions sur $I$. Si $y_p$ est l'une d'elles, les solutions de $(E)$ sont exactement les fonctions
$$y = y_p + \lambda\,e^{-A}, \qquad \lambda \in \mathbb{K}$$
(solution particulière plus solution générale de l'équation homogène). **Principe de superposition :** si $y_1$ est solution avec le second membre $b_1$ et $y_2$ avec $b_2$, alors $y_1 + y_2$ est solution avec le second membre $b_1 + b_2$.`,
        proofIdea: r`L'application $y \mapsto y' + a\,y$ est linéaire : $y$ est solution de $(E)$ si et seulement si $y - y_p$ est solution de $(H)$. L'existence d'une solution particulière vient de la méthode de variation de la constante : on cherche $y_p = \lambda(x)\,e^{-A(x)}$, ce qui conduit à $\lambda' = b\,e^{A}$, fonction continue qui admet donc une primitive.`,
      },
      {
        name: "Problème de Cauchy",
        statement: r`Pour tous $x_0 \in I$ et $y_0 \in \mathbb{K}$, il existe une **unique** solution de $(E)$ sur $I$ telle que $y(x_0) = y_0$. En choisissant la primitive $A(x) = \int_{x_0}^{x} a(t)\,dt$, elle s'écrit
$$y(x) = e^{-A(x)}\left(y_0 + \int_{x_0}^{x} b(t)\,e^{A(t)}\,dt\right).$$
Conséquence : deux solutions distinctes de $(E)$ ne prennent jamais la même valeur en un même point ; leurs courbes ne se coupent pas.`,
        proofIdea: r`Dans $y = y_p + \lambda\,e^{-A}$, la condition $y(x_0) = y_0$ donne $\lambda\,e^{-A(x_0)} = y_0 - y_p(x_0)$ : comme l'exponentielle ne s'annule pas, il y a exactement une valeur de $\lambda$ qui convient. La formule se vérifie par dérivation.`,
      },
    ],
    examples: [
      {
        statement: r`$y' + 2y = 6$ sur $\mathbb{R}$ : $y(x) = 3 + \lambda\,e^{-2x}$.`,
        explanation: r`Ici $a = 2$ est constant, $A(x) = 2x$, donc les solutions de $(H)$ sont les $\lambda\,e^{-2x}$. La fonction constante $y_p = 3$ est une solution évidente (alors $y_p' = 0$ et $2 y_p = 6$). Toutes les solutions tendent vers $3$ en $+\infty$ : c'est le régime permanent, typique d'une loi de refroidissement ou de la charge d'un condensateur.`,
      },
      {
        statement: r`$y' + y = e^{x}$ sur $\mathbb{R}$ : $y(x) = \frac{1}{2} e^{x} + \lambda\,e^{-x}$.`,
        explanation: r`Solutions de $(H)$ : $\lambda\,e^{-x}$. Le second membre étant une exponentielle et le coefficient constant, on cherche $y_p = c\,e^{x}$ : $y_p' + y_p = 2c\,e^{x}$, d'où $c = \frac{1}{2}$. Avec la condition $y(0) = 0$, on trouve $\lambda = -\frac{1}{2}$, soit $y(x) = \frac{e^{x} - e^{-x}}{2}$.`,
      },
      {
        statement: r`$x\,y' - 2y = 0$ : pourquoi il faut un intervalle où le coefficient de $y'$ ne s'annule pas.`,
        explanation: r`Sur $]0, +\infty[$, l'équation s'écrit $y' - \frac{2}{x}\,y = 0$ : $a(x) = -\frac{2}{x}$, $A(x) = -2\ln x$, et les solutions sont $y = \lambda\,e^{2 \ln x} = \lambda\,x^2$. De même sur $]-\infty, 0[$ : $y = \mu\,x^2$. Sur $\mathbb{R}$ tout entier, la fonction valant $\lambda x^2$ pour $x \ge 0$ et $\mu x^2$ pour $x < 0$ est dérivable en $0$ et solution, quels que soient $\lambda$ et $\mu$ : l'ensemble des solutions est de dimension $2$, et le problème de Cauchy en $x_0 = 0$ a une infinité de solutions si $y_0 = 0$, aucune si $y_0 \neq 0$. Les théorèmes ne s'appliquent pas, car le coefficient de $y'$ s'annule en $0$.`,
      },
    ],
  },
};

export const FIRST_ORDER_LINEAR_ODES_METHOD: HandwrittenSheet = {
  notion: "first-order-linear-odes",
  kind: "method",
  content: {
    goal: r`Résoudre une équation $\alpha(x)\,y' + \beta(x)\,y = \gamma(x)$ sur un intervalle, puis déterminer la solution qui vérifie une condition initiale donnée.`,
    whenToUse: r`L'équation ne fait intervenir que $y$ et $y'$, tous deux à la puissance $1$ et multipliés par des fonctions de $x$ seulement : pas de $y^2$, de $y\,y'$, de $\sin y$ ni de $y''$.`,
    steps: [
      {
        title: "Normaliser et fixer l'intervalle",
        detail: r`Diviser par le coefficient de $y'$ pour obtenir $y' + a(x)\,y = b(x)$, et se placer sur un intervalle $I$ où ce coefficient ne s'annule pas et où $a$ et $b$ sont continues. Lire $a$ avec son signe, une fois tout ramené dans le membre de gauche : pour $y' = 3y$, $a = -3$.`,
      },
      {
        title: "Résoudre l'équation homogène",
        detail: r`Calculer une primitive $A$ de $a$ sur $I$ (sans constante d'intégration : elle serait absorbée par $\lambda$). Les solutions de $(H)$ sont $y_h = \lambda\,e^{-A(x)}$. Simplifier : $e^{-2\ln x} = \frac{1}{x^2}$.`,
      },
      {
        title: "Trouver une solution particulière",
        detail: r`D'abord chercher une solution évidente ou de la même forme que le second membre : une constante, un polynôme, $c\,e^{mx}$, $c \cos x + d \sin x$ (surtout quand $a$ est constant). Sinon, variation de la constante : poser $y_p = \lambda(x)\,e^{-A(x)}$ ; en reportant, les termes en $\lambda$ s'éliminent et il reste $\lambda'(x) = b(x)\,e^{A(x)}$, qu'on intègre.`,
      },
      {
        title: "Écrire la solution générale, puis utiliser la condition initiale",
        detail: r`$y = y_p + \lambda\,e^{-A}$, $\lambda \in \mathbb{K}$. La condition $y(x_0) = y_0$ s'applique à cette expression complète et donne une équation du premier degré en $\lambda$. Contrôler le résultat en le reportant dans l'équation de départ.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Se tromper de signe dans l'exponentielle.`,
        counterexample: r`Les solutions de $y' + 2y = 0$ sont les $\lambda\,e^{-2x}$, et non les $\lambda\,e^{2x}$ : pour $y = e^{2x}$, $y' + 2y = 4e^{2x} \neq 0$. Avec la forme $y' + a\,y = 0$, l'exposant est $-A$ ; avec la forme $y' = a\,y$, il est $+A$.`,
      },
      {
        statement: r`Lire $a(x)$ sans avoir normalisé l'équation.`,
        counterexample: r`Pour $x\,y' + 2y = 0$ sur $]0, +\infty[$, prendre $a = 2$ donnerait $\lambda\,e^{-2x}$, qui n'est pas solution. La forme normalisée est $y' + \frac{2}{x}\,y = 0$, donc $A(x) = 2 \ln x$ et les solutions sont $\frac{\lambda}{x^2}$.`,
      },
      {
        statement: r`Résoudre sur un ensemble qui n'est pas un intervalle avec une seule constante.`,
        counterexample: r`Sur $\mathbb{R}^*$, l'équation $x\,y' + y = 0$ a pour solutions $\frac{\lambda}{x}$ sur $]0, +\infty[$ et $\frac{\mu}{x}$ sur $]-\infty, 0[$, avec deux constantes indépendantes : la fonction valant $\frac{1}{x}$ pour $x > 0$ et $0$ pour $x < 0$ est solution sur $\mathbb{R}^*$ sans être de la forme $\frac{\lambda}{x}$.`,
      },
    ],
    workedExample: {
      statement: r`Résoudre sur $]0, +\infty[$ l'équation $x\,y' + 2y = \dfrac{\ln x}{x}$, puis déterminer la solution telle que $y(1) = 0$.`,
      solution: r`**Normalisation.** Sur $I = ]0, +\infty[$, $x$ ne s'annule pas ; on divise par $x$ :
$$y' + \frac{2}{x}\,y = \frac{\ln x}{x^2}, \qquad a(x) = \frac{2}{x}, \quad b(x) = \frac{\ln x}{x^2},$$
toutes deux continues sur $I$.

**Équation homogène.** Une primitive de $a$ sur $I$ est $A(x) = 2\ln x$, donc $y_h(x) = \lambda\,e^{-2\ln x} = \dfrac{\lambda}{x^2}$.

**Solution particulière.** Pas de solution évidente : on pose $y_p(x) = \dfrac{\lambda(x)}{x^2}$ avec $\lambda$ dérivable. Alors $y_p' = \dfrac{\lambda'(x)}{x^2} - \dfrac{2\lambda(x)}{x^3}$, et
$$y_p' + \frac{2}{x}\,y_p = \frac{\lambda'(x)}{x^2}.$$
L'équation devient $\lambda'(x) = \ln x$. Une intégration par parties donne $\int \ln x\,dx = x\ln x - x$ ; on prend $\lambda(x) = x\ln x - x$, d'où
$$y_p(x) = \frac{\ln x - 1}{x}.$$

**Solution générale.** Les solutions sur $]0, +\infty[$ sont
$$y(x) = \frac{\ln x - 1}{x} + \frac{\lambda}{x^2}, \qquad \lambda \in \mathbb{R}.$$

**Condition initiale.** $y(1) = -1 + \lambda = 0$ donne $\lambda = 1$ :
$$y(x) = \frac{\ln x - 1}{x} + \frac{1}{x^2}.$$

**Contrôle.** $y_p'(x) = \dfrac{2 - \ln x}{x^2}$, donc $x\,y_p' + 2y_p = \dfrac{2 - \ln x}{x} + \dfrac{2\ln x - 2}{x} = \dfrac{\ln x}{x}$ : c'est bien le second membre.`,
    },
  },
};

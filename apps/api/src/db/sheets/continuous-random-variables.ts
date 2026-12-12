import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const CONTINUOUS_RANDOM_VARIABLES_COURSE: HandwrittenSheet = {
  notion: "continuous-random-variables",
  kind: "course",
  content: {
    intro: r`Une variable aléatoire à densité prend ses valeurs dans un continuum : chaque valeur isolée a une probabilité nulle, et les probabilités d'intervalles s'obtiennent en intégrant une densité. Les sommes de la théorie discrète deviennent des intégrales.`,
    definitions: [
      {
        term: "Densité de probabilité",
        statement: r`Une **densité** est une fonction $f : \mathbb{R} \to [0, +\infty[$, continue par morceaux (plus généralement, mesurable), telle que $\int_{-\infty}^{+\infty} f(t)\,dt = 1$.`,
      },
      {
        term: "Variable à densité",
        statement: r`Une variable aléatoire réelle $X$ **a pour densité** $f$ si, pour tous $a \leq b$,

$$P(a \leq X \leq b) = \int_a^b f(t)\,dt.$$

Sa **fonction de répartition** est alors $F_X(x) = P(X \leq x) = \int_{-\infty}^x f(t)\,dt$.`,
      },
      {
        term: "Espérance, variance",
        statement: r`Si $\int_{\mathbb{R}} |t| f(t)\,dt < +\infty$, $X$ admet une **espérance** $E[X] = \int_{\mathbb{R}} t f(t)\,dt$. Si $\int_{\mathbb{R}} t^2 f(t)\,dt < +\infty$, elle admet une **variance** $V(X) = E[(X - E[X])^2] = E[X^2] - E[X]^2$.`,
      },
    ],
    theorems: [
      {
        name: "Propriétés de la fonction de répartition",
        statement: r`Si $X$ a une densité $f$, $F_X$ est continue sur $\mathbb{R}$, croissante, de limites $0$ en $-\infty$ et $1$ en $+\infty$, et $P(X = a) = 0$ pour tout $a$. En tout point où $f$ est continue, $F_X$ est dérivable et $F_X' = f$.`,
        proofIdea: r`$P(X = a) \leq P(a - h \leq X \leq a) = \int_{a-h}^a f \to 0$ quand $h \to 0^+$. La dérivabilité est le théorème fondamental de l'analyse appliqué à $x \mapsto \int_{-\infty}^x f$.`,
      },
      {
        name: "Critère d'existence d'une densité",
        statement: r`Si $F_X$ est continue sur $\mathbb{R}$ et de classe $\mathcal{C}^1$ sauf peut-être en un nombre fini de points, alors $X$ a une densité, égale à $F_X'$ là où elle est définie (et arbitraire ailleurs).`,
        proofIdea: r`Sur chaque intervalle où $F_X$ est $\mathcal{C}^1$, $F_X(b) - F_X(a) = \int_a^b F_X'$ ; la continuité de $F_X$ aux points exceptionnels permet de recoller les morceaux.`,
      },
      {
        name: "Théorème de transfert",
        statement: r`Si $X$ a pour densité $f$ et si $g : \mathbb{R} \to \mathbb{R}$ est continue par morceaux, $g(X)$ admet une espérance si et seulement si $\int_{\mathbb{R}} |g(t)| f(t)\,dt < +\infty$, et alors $E[g(X)] = \int_{\mathbb{R}} g(t) f(t)\,dt$.`,
      },
      {
        name: "Changement de variable",
        statement: r`Soit $X$ de densité $f$, nulle hors d'un intervalle ouvert $I$, et $\varphi : I \to J$ une bijection de classe $\mathcal{C}^1$ dont la dérivée ne s'annule pas. Alors $Y = \varphi(X)$ a pour densité

$$f_Y(y) = f\left(\varphi^{-1}(y)\right) \left|\left(\varphi^{-1}\right)'(y)\right| \text{ pour } y \in J, \qquad f_Y(y) = 0 \text{ sinon.}$$`,
        proofIdea: r`Si $\varphi$ est croissante, $F_Y(y) = P(X \leq \varphi^{-1}(y)) = F_X(\varphi^{-1}(y))$ pour $y \in J$, et l'on dérive. Si elle est décroissante, $F_Y(y) = 1 - F_X(\varphi^{-1}(y))$, d'où la valeur absolue.`,
      },
    ],
    examples: [
      {
        statement: r`Loi uniforme sur $[a, b]$, $a < b$.`,
        explanation: r`Densité $\frac{1}{b - a}\mathbf{1}_{[a, b]}$. On calcule $E[X] = \frac{a + b}{2}$, $E[X^2] = \frac{a^2 + ab + b^2}{3}$, d'où $V(X) = \frac{(b - a)^2}{12}$.`,
      },
      {
        statement: r`Si $U$ est uniforme sur $]0, 1[$, $-\ln U$ suit la loi exponentielle de paramètre $1$.`,
        explanation: r`Pour $y > 0$, $P(-\ln U \leq y) = P(U \geq e^{-y}) = 1 - e^{-y}$, et la probabilité est nulle pour $y \leq 0$. C'est la fonction de répartition de la loi exponentielle, de densité $e^{-y}\mathbf{1}_{]0, +\infty[}(y)$. C'est le principe de la simulation par inversion de la fonction de répartition.`,
      },
      {
        statement: r`Une variable à densité sans espérance.`,
        explanation: r`$f(t) = \frac{1}{t^2}\mathbf{1}_{[1, +\infty[}(t)$ est une densité, puisque $\int_1^{+\infty} \frac{dt}{t^2} = 1$, mais $\int_1^{+\infty} t \cdot \frac{dt}{t^2} = +\infty$ : la variable correspondante n'a pas d'espérance.`,
      },
    ],
  },
};

export const CONTINUOUS_RANDOM_VARIABLES_METHOD: HandwrittenSheet = {
  notion: "continuous-random-variables",
  kind: "method",
  content: {
    goal: r`Déterminer la loi d'une variable $Y = g(X)$, et sa densité si elle en a une, à partir de la densité de $X$.`,
    whenToUse: r`On demande la loi de $X^2$, $e^X$, $1/X$, $-\ln X$, $aX + b$, ou plus généralement d'une fonction d'une variable dont on connaît la densité ; on veut simuler une loi à partir d'une loi uniforme.`,
    steps: [
      {
        title: r`Déterminer les valeurs prises par $Y$`,
        detail: r`Repérer l'ensemble $J$ des valeurs possibles de $Y$ : en dehors, la densité sera nulle. Par exemple, $X^2 \geq 0$ et $e^X > 0$.`,
      },
      {
        title: "Calculer la fonction de répartition",
        detail: r`Pour $y \in \mathbb{R}$, écrire $F_Y(y) = P(g(X) \leq y)$ et traduire l'événement $\{g(X) \leq y\}$ en une condition sur $X$, en résolvant l'inéquation $g(x) \leq y$. Si $g$ n'est pas monotone, l'ensemble des solutions peut avoir plusieurs morceaux : les traiter tous.`,
      },
      {
        title: "Dériver",
        detail: r`Vérifier que $F_Y$ est continue et $\mathcal{C}^1$ sauf en un nombre fini de points, puis $f_Y = F_Y'$. Quand $g$ est un $\mathcal{C}^1$-difféomorphisme, la formule de changement de variable donne directement $f_Y(y) = f_X(g^{-1}(y))\,|(g^{-1})'(y)|$ sur $J$.`,
      },
      {
        title: "Contrôler",
        detail: r`$f_Y \geq 0$ et $\int f_Y = 1$. Autre méthode, utile en dimension supérieure : calculer $E[h(Y)] = \int h(g(x)) f_X(x)\,dx$ pour toute $h$ continue bornée et faire le changement de variable $y = g(x)$ pour l'écrire $\int h(y) f_Y(y)\,dy$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier la valeur absolue dans la formule de changement de variable.`,
        counterexample: r`Pour $Y = -X$, la densité est $f_X(-y)$ ; sans valeur absolue, on trouverait $-f_X(-y) \leq 0$.`,
      },
      {
        statement: r`Appliquer la formule de changement de variable à une fonction non injective.`,
        counterexample: r`Si $X$ est uniforme sur $[-1, 1]$, $Y = X^2$ vérifie $F_Y(y) = P(-\sqrt{y} \leq X \leq \sqrt{y}) = \sqrt{y}$ pour $y \in [0, 1]$, d'où $f_Y(y) = \frac{1}{2\sqrt{y}}$ sur $]0, 1]$. La formule appliquée à la seule branche $x = \sqrt{y}$ donne $\frac{1}{4\sqrt{y}}$, d'intégrale $\frac{1}{2}$.`,
      },
      {
        statement: r`Croire qu'une densité est une probabilité, donc majorée par $1$.`,
        counterexample: r`La loi uniforme sur $[0, \frac{1}{2}]$ a pour densité $2\,\mathbf{1}_{[0, 1/2]}$. Seules les intégrales de $f$ sont des probabilités ; $f(x)$ n'est même définie qu'à un ensemble négligeable près.`,
      },
    ],
    workedExample: {
      statement: r`Soit $X$ de loi normale centrée réduite, de densité $\varphi(x) = \frac{1}{\sqrt{2\pi}}e^{-x^2/2}$. Déterminer la densité de $Y = X^2$.`,
      solution: r`$Y$ est à valeurs dans $[0, +\infty[$, donc $F_Y(y) = 0$ pour $y < 0$. Pour $y \geq 0$, en notant $\Phi$ la fonction de répartition de $X$ :

$$F_Y(y) = P(-\sqrt{y} \leq X \leq \sqrt{y}) = \Phi(\sqrt{y}) - \Phi(-\sqrt{y}) = 2\Phi(\sqrt{y}) - 1,$$

par parité de $\varphi$. $F_Y$ est continue sur $\mathbb{R}$ et $\mathcal{C}^1$ sauf en $0$. Pour $y > 0$, $F_Y'(y) = 2\varphi(\sqrt{y}) \cdot \frac{1}{2\sqrt{y}}$, d'où

$$f_Y(y) = \frac{1}{\sqrt{2\pi y}}\,e^{-y/2}\,\mathbf{1}_{]0, +\infty[}(y).$$

C'est la loi du khi-deux à un degré de liberté. Elle est non bornée au voisinage de $0$, mais intégrable : $\int_0^1 \frac{dy}{\sqrt{y}} < +\infty$.`,
    },
  },
};

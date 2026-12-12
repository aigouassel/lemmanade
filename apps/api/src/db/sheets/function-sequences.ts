import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const FUNCTION_SEQUENCES_COURSE: HandwrittenSheet = {
  notion: "function-sequences",
  kind: "course",
  content: {
    intro: r`Une suite de fonctions peut converger point par point sans que les propriétés des fonctions passent à la limite. La convergence **uniforme**, qui contrôle l'écart sur tout le domaine à la fois, est ce qui permet de transmettre continuité, intégrale et, avec une hypothèse sur les dérivées, dérivabilité.`,
    definitions: [
      {
        term: "Convergence simple",
        statement: r`Soit $(f_n)$ une suite de fonctions de $A \subset \mathbb{R}$ dans $\mathbb{R}$ (ou $\mathbb{C}$). Elle **converge simplement** sur $A$ vers $f$ si, pour tout $x \in A$, la suite numérique $(f_n(x))$ converge vers $f(x)$ :
$$\forall x \in A,\ \forall \varepsilon > 0,\ \exists N,\ \forall n \ge N,\ |f_n(x) - f(x)| \le \varepsilon.$$
Le rang $N$ peut dépendre de $x$.`,
      },
      {
        term: "Convergence uniforme",
        statement: r`$(f_n)$ **converge uniformément** sur $A$ vers $f$ si
$$\forall \varepsilon > 0,\ \exists N,\ \forall n \ge N,\ \forall x \in A,\ |f_n(x) - f(x)| \le \varepsilon,$$
c'est-à-dire si $\|f_n - f\|_\infty = \sup_{x \in A} |f_n(x) - f(x)|$ est fini à partir d'un certain rang et tend vers $0$. Le rang $N$ est le même pour tous les $x$. La convergence uniforme entraîne la convergence simple, vers la même limite.`,
      },
    ],
    theorems: [
      {
        name: "Continuité de la limite uniforme",
        statement: r`Si chaque $f_n$ est continue sur $A$ et si $(f_n)$ converge uniformément sur $A$ vers $f$, alors $f$ est continue sur $A$. Il suffit d'ailleurs que la convergence soit uniforme sur tout segment inclus dans $A$ quand $A$ est un intervalle.`,
        proofIdea: r`Argument « en $\varepsilon/3$ » : $|f(x) - f(x_0)| \le |f(x) - f_N(x)| + |f_N(x) - f_N(x_0)| + |f_N(x_0) - f(x_0)|$. Le premier et le dernier terme sont petits par convergence uniforme, uniformément en $x$ ; celui du milieu, par continuité de $f_N$.`,
      },
      {
        name: "Intégration sur un segment",
        statement: r`Si les $f_n$ sont continues sur $[a, b]$ et convergent uniformément vers $f$ sur $[a, b]$, alors $\displaystyle \int_a^b f_n \xrightarrow[n \to \infty]{} \int_a^b f$.`,
        proofIdea: r`$\left| \int_a^b f_n - \int_a^b f \right| \le (b - a)\,\|f_n - f\|_\infty \to 0$. Le segment est indispensable : sur $[0, +\infty[$, $f_n = \frac{1}{n} \mathbf{1}_{[0, n]}$ tend uniformément vers $0$, et pourtant $\int f_n = 1$.`,
      },
      {
        name: "Dérivation",
        statement: r`Soit $I$ un intervalle et $(f_n)$ une suite de fonctions de classe $C^1$ sur $I$. Si $(f_n)$ converge simplement sur $I$ vers $f$ et si $(f_n')$ converge uniformément sur $I$ vers $g$, alors $f$ est de classe $C^1$ sur $I$ et $f' = g$.`,
        proofIdea: r`Fixer $a \in I$ : $f_n(x) = f_n(a) + \int_a^x f_n'(t)\,dt$. On passe à la limite des deux côtés, grâce au théorème d'intégration sur le segment d'extrémités $a$ et $x$ : $f(x) = f(a) + \int_a^x g$, avec $g$ continue comme limite uniforme de fonctions continues. C'est la convergence des **dérivées** qui compte.`,
      },
    ],
    examples: [
      {
        statement: r`$f_n(x) = x^n$ sur $[0, 1]$.`,
        explanation: r`La limite simple vaut $0$ sur $[0, 1[$ et $1$ en $1$ : elle n'est pas continue, donc la convergence n'est pas uniforme sur $[0, 1]$ (des fonctions continues). Sur $[0, a]$ avec $0 < a < 1$, $\|f_n\|_\infty = a^n \to 0$ : la convergence y est uniforme.`,
      },
      {
        statement: r`$f_n(x) = n x\,e^{-n x^2}$ sur $[0, 1]$ : limite et intégrale ne commutent pas.`,
        explanation: r`Pour tout $x$, $f_n(x) \to 0$ (croissances comparées pour $x > 0$, et $f_n(0) = 0$). Mais $\int_0^1 f_n = \left[ -\frac{1}{2} e^{-n x^2} \right]_0^1 = \frac{1 - e^{-n}}{2} \to \frac{1}{2} \neq 0$. La convergence n'est donc pas uniforme : en effet $f_n\!\left(\frac{1}{\sqrt{2n}}\right) = \sqrt{\frac{n}{2}}\,e^{-1/2} \to +\infty$.`,
      },
      {
        statement: r`$f_n(x) = \frac{\sin(n x)}{n}$ sur $\mathbb{R}$.`,
        explanation: r`$\|f_n\|_\infty = \frac{1}{n} \to 0$ : convergence uniforme vers $0$. Pourtant $f_n'(x) = \cos(n x)$ ne converge pas, par exemple en $x = \pi$ où elle vaut $(-1)^n$. La convergence uniforme de $(f_n)$ ne dit rien des dérivées.`,
      },
    ],
  },
};

export const FUNCTION_SEQUENCES_METHOD: HandwrittenSheet = {
  notion: "function-sequences",
  kind: "method",
  content: {
    goal: r`Étudier la convergence simple puis uniforme d'une suite de fonctions $(f_n)$ sur un ensemble $A$, et trouver les parties de $A$ où elle est uniforme.`,
    whenToUse: r`On demande la limite d'une suite de fonctions, de justifier un passage à la limite sous l'intégrale ou dans une dérivée, ou de dire si une limite de fonctions continues est continue.`,
    steps: [
      {
        title: "Calculer la limite simple",
        detail: r`Fixer $x \in A$ et chercher $f(x) = \lim_n f_n(x)$, en distinguant au besoin plusieurs cas selon $x$ (par exemple $x = 0$ et $x > 0$).`,
      },
      {
        title: "Étudier l'écart uniforme",
        detail: r`Poser $g_n = f_n - f$ et calculer $\|g_n\|_\infty = \sup_{x \in A} |g_n(x)|$, souvent par une étude de variations de $g_n$ (son maximum est atteint en un point $x_n$ qui dépend de $n$). Plus rapide quand c'est possible : majorer $|g_n(x)| \le \varepsilon_n$ par une suite **indépendante de** $x$ qui tend vers $0$.`,
      },
      {
        title: "Pour réfuter la convergence uniforme",
        detail: r`Exhiber une suite de points $x_n \in A$ telle que $|f_n(x_n) - f(x_n)|$ ne tende pas vers $0$. Autre voie : si les $f_n$ sont continues et $f$ ne l'est pas, la convergence n'est pas uniforme.`,
      },
      {
        title: "Chercher où la convergence est uniforme",
        detail: r`Quand le point $x_n$ où l'écart est maximal tend vers un bord de $A$, se placer sur une partie qui évite ce bord : sur $[a, +\infty[$ ou $[a, b]$, l'écart est souvent atteint en $a$ pour $n$ grand.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Prendre la limite avant le sup : $\lim_n f_n(x) = 0$ pour tout $x$ ne dit rien de $\lim_n \sup_x |f_n(x)|$.`,
      },
      {
        statement: "Oublier que la convergence uniforme dépend de l'ensemble.",
        counterexample: r`$x^n$ converge uniformément sur $[0, \frac{1}{2}]$, mais pas sur $[0, 1[$, où $\sup_{[0, 1[} x^n = 1$ pour tout $n$.`,
      },
      {
        statement: "Dériver la limite en invoquant seulement la convergence uniforme des fonctions.",
        counterexample: r`$\frac{\sin(nx)}{n} \to 0$ uniformément sur $\mathbb{R}$, mais $\cos(nx)$ ne converge pas vers $0' = 0$.`,
      },
    ],
    workedExample: {
      statement: r`Étudier la convergence de $f_n(x) = \dfrac{n x}{1 + n^2 x^2}$ sur $[0, 1]$, puis sur $[a, 1]$ pour $0 < a < 1$.`,
      solution: r`**Limite simple.** $f_n(0) = 0$ et, pour $x > 0$, $f_n(x) \sim \frac{nx}{n^2 x^2} = \frac{1}{nx} \to 0$. La limite simple est $f = 0$.

**Sur $[0, 1]$.** $f_n'(x) = \frac{n(1 - n^2 x^2)}{(1 + n^2 x^2)^2}$ s'annule en $x_n = \frac{1}{n}$, où $f_n$ est maximale : $\|f_n\|_\infty = f_n\!\left(\frac{1}{n}\right) = \frac{1}{2}$ pour $n \ge 1$. L'écart ne tend pas vers $0$ : pas de convergence uniforme.

**Sur $[a, 1]$.** Dès que $\frac{1}{n} \le a$, $f_n$ est décroissante sur $[a, 1]$, donc
$$\sup_{[a, 1]} |f_n| = f_n(a) = \frac{n a}{1 + n^2 a^2} \le \frac{1}{n a} \to 0 :$$
la convergence est uniforme. Le maximum, qui se déplace vers $0$, explique l'échec sur $[0, 1]$.`,
    },
  },
};

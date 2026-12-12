import type { HandwrittenSheet } from "./define.ts";

export const DOMINATED_CONVERGENCE_COURSE: HandwrittenSheet = {
  notion: "dominated-convergence",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de convergence dominée dit quand on peut passer à la limite sous l'intégrale : il suffit d'une convergence presque partout et d'une majoration par une seule fonction intégrable. C'est l'outil central de l'intégrale de Lebesgue, à la base des intégrales à paramètre.`,
    definitions: [
      {
        term: "Convergence presque partout",
        statement: String.raw`Sur un espace mesuré $(X, \mathcal{A}, \mu)$, une suite de fonctions mesurables $(f_n)$ **converge presque partout** vers $f$ s'il existe $N \in \mathcal{A}$ avec $\mu(N) = 0$ tel que $f_n(x) \to f(x)$ pour tout $x \notin N$.`,
      },
      {
        term: "Fonction intégrable",
        statement: String.raw`Une fonction mesurable $f : X \to \mathbb{R}$ (ou $\mathbb{C}$) est **intégrable** si $\int_X |f|\,d\mu < +\infty$. On note $L^1(\mu)$ l'espace de ces fonctions, modulo l'égalité presque partout.`,
      },
      {
        term: "Hypothèse de domination",
        statement: String.raw`La suite $(f_n)$ est **dominée** s'il existe une fonction $g$ intégrable, **indépendante de $n$**, telle que $|f_n| \le g$ presque partout, pour tout $n$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de convergence dominée (Lebesgue)",
        statement: String.raw`Soit $(f_n)$ une suite de fonctions mesurables sur $(X, \mathcal{A}, \mu)$ telle que $f_n \to f$ presque partout et $|f_n| \le g$ presque partout pour tout $n$, avec $g$ intégrable. Alors $f$ est intégrable et
$$\int_X |f_n - f|\,d\mu \to 0, \qquad \text{donc} \qquad \int_X f_n\,d\mu \to \int_X f\,d\mu.$$`,
        proofIdea: String.raw`On a $|f| \le g$ presque partout, donc $f$ est intégrable. Les fonctions $2g - |f_n - f|$ sont positives presque partout et tendent vers $2g$ : le lemme de Fatou donne $\int 2g \le \liminf \int (2g - |f_n - f|) = \int 2g - \limsup \int |f_n - f|$, d'où $\limsup \int |f_n - f| \le 0$.`,
      },
      {
        name: "Version pour les séries",
        statement: String.raw`Si les $f_n$ sont mesurables et $\sum_n \int_X |f_n|\,d\mu < +\infty$, alors $\sum_n f_n(x)$ converge absolument pour presque tout $x$, sa somme est intégrable et $\int_X \sum_n f_n\,d\mu = \sum_n \int_X f_n\,d\mu$.`,
        proofIdea: String.raw`Par convergence monotone, $g = \sum_n |f_n|$ vérifie $\int g = \sum_n \int |f_n| < +\infty$ : $g$ est finie presque partout. On applique la convergence dominée aux sommes partielles, dominées par $g$.`,
      },
      {
        name: "Version à paramètre continu",
        statement: String.raw`Soit $f : A \times X \to \mathbb{R}$, $A \subset \mathbb{R}$, avec $f(t, \cdot)$ mesurable pour tout $t$. Si $f(t, x) \to \ell(x)$ quand $t \to t_0$, pour presque tout $x$, et si $|f(t, x)| \le g(x)$ pour tout $t$ et presque tout $x$, avec $g$ intégrable, alors $\int_X f(t, x)\,d\mu(x) \to \int_X \ell\,d\mu$.`,
        proofIdea: String.raw`Caractérisation séquentielle de la limite : appliquer le théorème à $f(t_n, \cdot)$ pour toute suite $t_n \to t_0$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\displaystyle\lim_{n \to +\infty} \int_0^{n} \Big(1 - \frac{x}{n}\Big)^n dx$.`,
        explanation: String.raw`Posons $f_n(x) = (1 - \frac{x}{n})^n \mathbf{1}_{[0, n]}(x)$ sur $[0, +\infty[$. Pour $x$ fixé, $f_n(x) \to e^{-x}$. Comme $\ln(1 - u) \le -u$ pour $u \in [0, 1[$, $0 \le f_n(x) \le e^{-x}$, intégrable. La limite vaut $\int_0^{+\infty} e^{-x}\,dx = 1$.`,
      },
      {
        statement: String.raw`Sans domination : $f_n = n\,\mathbf{1}_{]0, 1/n[}$ sur $[0, 1]$.`,
        explanation: String.raw`$f_n \to 0$ en tout point, mais $\int f_n = 1$ pour tout $n$. Aucune domination n'est possible : $\sup_n f_n(x) \ge \frac{1}{2x}$ pour $x \in\, ]0, \frac{1}{2}]$ (prendre pour $n$ le plus grand entier $< 1/x$, qui vérifie $n \ge \frac{1}{x} - 1 \ge \frac{1}{2x}$), qui n'est pas intégrable.`,
      },
      {
        statement: String.raw`Fuite à l'infini : $f_n = \mathbf{1}_{[n, n+1]}$ sur $\mathbb{R}$.`,
        explanation: String.raw`$f_n \to 0$ en tout point et $|f_n| \le 1$, mais $\int f_n = 1$. La constante $1$ n'est pas intégrable sur $\mathbb{R}$, et $\sup_n f_n = \mathbf{1}_{[0, +\infty[}$ non plus.`,
      },
    ],
  },
};

export const DOMINATED_CONVERGENCE_METHOD: HandwrittenSheet = {
  notion: "dominated-convergence",
  kind: "method",
  content: {
    goal: String.raw`Calculer $\lim_{n} \int f_n$ en justifiant l'interversion de la limite et de l'intégrale par le théorème de convergence dominée.`,
    whenToUse: String.raw`Une limite d'intégrales dépendant de $n$ (ou d'un paramètre réel) dont l'intégrande a une limite simple facile à calculer, alors que l'intégrale elle-même ne se calcule pas explicitement.`,
    steps: [
      {
        title: "Trouver la limite simple",
        detail: String.raw`Calculer $f(x) = \lim_n f_n(x)$ pour chaque $x$ fixé, éventuellement en dehors d'un ensemble négligeable. Si les bornes d'intégration dépendent de $n$, écrire $f_n$ avec une indicatrice pour intégrer sur un domaine fixe.`,
      },
      {
        title: "Majorer indépendamment de n",
        detail: String.raw`Chercher $g$ avec $|f_n(x)| \le g(x)$ pour tout $n$ (ou pour tout $n \ge n_0$, ce qui suffit). Outils usuels : $|\sin u| \le |u|$, $|\sin u| \le 1$, $\ln(1 + u) \le u$, $(1 + \frac{x}{n})^n$ croissante en $n$, majoration séparée près de $0$ et près de l'infini. Le candidat naturel est $\sup_n |f_n|$.`,
      },
      {
        title: "Vérifier que g est intégrable",
        detail: String.raw`Par comparaison avec des intégrales de référence ($\int_1^{+\infty} x^{-\alpha}$ pour $\alpha > 1$, $\int_0^1 x^{-\alpha}$ pour $\alpha < 1$, $e^{-x}$…).`,
      },
      {
        title: "Conclure, ou changer d'outil",
        detail: String.raw`$\int f_n \to \int f$. Si aucune domination n'existe, essayer la convergence monotone (suite croissante de fonctions positives) ou calculer directement : la limite peut alors être différente de $\int f$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Prendre une fonction dominante qui dépend de $n$ : la domination doit être uniforme en $n$.`,
      },
      {
        statement: "Dominer par une constante sur un domaine de mesure infinie.",
        counterexample: String.raw`$f_n = \mathbf{1}_{[n, n+1]}$ vérifie $|f_n| \le 1$ et tend simplement vers $0$, mais $\int_{\mathbb{R}} f_n = 1$.`,
      },
      {
        statement: "Croire que la convergence simple suffit, même sur un intervalle borné.",
        counterexample: String.raw`$f_n = n\,\mathbf{1}_{]0, 1/n[}$ sur $[0, 1]$ : $f_n \to 0$ simplement et $\int f_n = 1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Calculer $\displaystyle \lim_{n \to +\infty} \int_0^{+\infty} \frac{n \sin(x/n)}{x(1 + x^2)}\,dx$.`,
      solution: String.raw`Posons $f_n(x) = \dfrac{n \sin(x/n)}{x(1 + x^2)}$ pour $x > 0$.

**Limite simple.** Pour $x > 0$ fixé, $n\sin(x/n) \to x$ quand $n \to +\infty$, car $\sin u \sim u$ en $0$. Donc $f_n(x) \to \dfrac{1}{1 + x^2}$.

**Domination.** Comme $|\sin u| \le |u|$, $|n \sin(x/n)| \le x$, d'où $|f_n(x)| \le \dfrac{1}{1 + x^2}$ pour tout $n$ et tout $x > 0$.

**Intégrabilité.** $g(x) = \frac{1}{1 + x^2}$ est intégrable sur $]0, +\infty[$, d'intégrale $\frac{\pi}{2}$.

**Conclusion.** Par convergence dominée,
$$\lim_{n \to +\infty} \int_0^{+\infty} f_n(x)\,dx = \int_0^{+\infty} \frac{dx}{1 + x^2} = \frac{\pi}{2}.$$`,
    },
  },
};

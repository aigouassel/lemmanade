import type { HandwrittenSheet } from "./define.ts";

export const MODES_OF_CONVERGENCE_COURSE: HandwrittenSheet = {
  notion: "modes-of-convergence",
  kind: "course",
  content: {
    intro: String.raw`Une suite de fonctions mesurables peut converger de plusieurs façons : presque partout, en mesure, dans $L^p$, uniformément. Ces modes ne sont pas équivalents ; savoir lesquels entraînent lesquels, et sous quelles hypothèses (mesure finie, sous-suite, domination), évite la plupart des erreurs.`,
    definitions: [
      {
        term: "Convergence presque partout",
        statement: String.raw`Sur $(X, \mathcal{A}, \mu)$, $f_n \to f$ **presque partout** s'il existe un ensemble négligeable $N$ tel que $f_n(x) \to f(x)$ pour tout $x \notin N$.`,
      },
      {
        term: "Convergence en mesure",
        statement: String.raw`$f_n \to f$ **en mesure** si, pour tout $\varepsilon > 0$, $\mu\big(\{x : |f_n(x) - f(x)| > \varepsilon\}\big) \to 0$. En probabilités, c'est la convergence en probabilité.`,
      },
      {
        term: String.raw`Convergence dans $L^p$`,
        statement: String.raw`Pour $1 \le p < +\infty$, $f_n \to f$ **dans $L^p$** si $f_n, f \in L^p$ et $\|f_n - f\|_p = \big(\int |f_n - f|^p\,d\mu\big)^{1/p} \to 0$.`,
      },
      {
        term: "Convergence presque uniforme",
        statement: String.raw`$f_n \to f$ **presque uniformément** si, pour tout $\delta > 0$, il existe $A \in \mathcal{A}$ avec $\mu(A) < \delta$ tel que $f_n \to f$ uniformément sur $X \setminus A$.`,
      },
    ],
    theorems: [
      {
        name: String.raw`$L^p$ entraîne la convergence en mesure`,
        statement: String.raw`Si $f_n \to f$ dans $L^p$, alors $f_n \to f$ en mesure, car pour tout $\varepsilon > 0$ :
$$\mu\big(|f_n - f| > \varepsilon\big) \le \frac{\|f_n - f\|_p^p}{\varepsilon^p}.$$`,
        proofIdea: String.raw`Inégalité de Markov : $\varepsilon^p\,\mathbf{1}_{\{|f_n - f| > \varepsilon\}} \le |f_n - f|^p$, puis intégrer.`,
      },
      {
        name: "Théorème de Riesz : extraction",
        statement: String.raw`Si $f_n \to f$ en mesure, une sous-suite converge vers $f$ presque partout. En particulier, de toute suite convergente dans $L^p$ on extrait une sous-suite qui converge presque partout vers la même limite.`,
        proofIdea: String.raw`Choisir $n_k$ croissante avec $\mu(|f_{n_k} - f| > 2^{-k}) \le 2^{-k}$. Par Borel-Cantelli, presque tout $x$ n'appartient qu'à un nombre fini de ces ensembles : $|f_{n_k}(x) - f(x)| \le 2^{-k}$ pour $k$ assez grand.`,
      },
      {
        name: "Mesure finie : du presque partout à la mesure",
        statement: String.raw`Si $\mu(X) < +\infty$ et $f_n \to f$ presque partout (avec $f$ finie presque partout), alors $f_n \to f$ en mesure, et même presque uniformément (**théorème d'Egorov**).`,
        proofIdea: String.raw`Pour $\varepsilon > 0$, les ensembles $E_N = \bigcup_{n \ge N} \{|f_n - f| > \varepsilon\}$ décroissent vers un ensemble négligeable ; comme $\mu(X) < +\infty$, $\mu(E_N) \to 0$ par continuité décroissante. Egorov s'en déduit en choisissant, pour chaque $\varepsilon = \frac{1}{k}$, un $N_k$ avec $\mu(E_{N_k}) < \delta\,2^{-k}$.`,
      },
      {
        name: String.raw`Du presque partout à $L^p$`,
        statement: String.raw`Si $f_n \to f$ presque partout et $|f_n| \le g$ avec $g \in L^p$, $1 \le p < +\infty$, alors $f_n \to f$ dans $L^p$.`,
        proofIdea: String.raw`Convergence dominée appliquée à $|f_n - f|^p \le (2g)^p$, intégrable.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La bosse glissante sur $[0, 1]$ : $L^p$ sans presque partout.`,
        explanation: String.raw`Pour $n = 2^k + j$ avec $0 \le j < 2^k$, soit $f_n = \mathbf{1}_{[j 2^{-k}, (j+1) 2^{-k}]}$. Alors $\|f_n\|_p^p = 2^{-k} \to 0$, donc $f_n \to 0$ dans $L^p$ et en mesure ; mais pour tout $x$, $f_n(x) = 1$ pour une infinité de $n$ : $(f_n(x))$ ne converge en aucun point. La sous-suite $f_{2^k} = \mathbf{1}_{[0, 2^{-k}]}$ converge vers $0$ presque partout, comme le prévoit Riesz.`,
      },
      {
        statement: String.raw`$f_n = n\,\mathbf{1}_{]0, 1/n[}$ sur $[0, 1]$ : presque partout sans $L^1$.`,
        explanation: String.raw`$f_n \to 0$ en tout point et en mesure ($\lambda(f_n > \varepsilon) \le \frac{1}{n}$), mais $\|f_n\|_1 = 1$ : pas de convergence vers $0$ dans $L^1$, ni vers une autre limite, puisqu'une limite dans $L^1$ serait aussi limite presque partout d'une sous-suite, donc nulle.`,
      },
      {
        statement: String.raw`$f_n = \mathbf{1}_{[n, n+1]}$ sur $\mathbb{R}$ : la mesure finie est nécessaire.`,
        explanation: String.raw`$f_n \to 0$ en tout point, mais $\lambda(f_n > \frac{1}{2}) = 1$ pour tout $n$ : pas de convergence en mesure. Le résultat « presque partout implique en mesure » demande $\mu(X) < +\infty$.`,
      },
    ],
  },
};

export const MODES_OF_CONVERGENCE_METHOD: HandwrittenSheet = {
  notion: "modes-of-convergence",
  kind: "method",
  content: {
    goal: String.raw`Étudier la convergence d'une suite de fonctions mesurables selon les différents modes (presque partout, en mesure, $L^p$) et justifier chaque réponse, positive par un calcul ou un théorème, négative par une obstruction.`,
    whenToUse: String.raw`On demande si une suite explicite converge dans $L^p$, en mesure ou presque partout, ou si l'un de ces modes en entraîne un autre dans une situation donnée.`,
    steps: [
      {
        title: "Chercher la limite presque partout",
        detail: String.raw`Calculer $\lim_n f_n(x)$ à $x$ fixé. Si elle existe presque partout et vaut $f$, c'est la seule limite possible pour tous les modes : une limite en mesure ou dans $L^p$ est limite presque partout d'une sous-suite (Riesz), donc égale à $f$ presque partout.`,
      },
      {
        title: "Tester la convergence en mesure",
        detail: String.raw`Calculer ou majorer $\mu(|f_n - f| > \varepsilon)$. Sur un espace de mesure finie, la convergence presque partout suffit.`,
      },
      {
        title: String.raw`Tester la convergence dans $L^p$`,
        detail: String.raw`Calculer $\|f_n - f\|_p$ quand c'est possible, sinon chercher une domination dans $L^p$ (convergence dominée). Pour une réponse négative, montrer que $\|f_n - f\|_p \not\to 0$ avec le seul candidat $f$ trouvé à la première étape.`,
      },
      {
        title: "Utiliser les implications dans les deux sens",
        detail: String.raw`$L^p \Rightarrow$ mesure $\Rightarrow$ presque partout pour une sous-suite ; presque partout $\Rightarrow$ mesure si $\mu(X) < +\infty$. Par contraposée : pas de convergence en mesure $\Rightarrow$ pas de convergence dans $L^p$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que la convergence dans $L^p$ entraîne la convergence presque partout de toute la suite.`,
        counterexample: String.raw`La bosse glissante tend vers $0$ dans tout $L^p$, $p < +\infty$, sans converger en aucun point.`,
      },
      {
        statement: "Appliquer Egorov ou « presque partout implique en mesure » sur un espace de mesure infinie.",
        counterexample: String.raw`$\mathbf{1}_{[n, n+1]} \to 0$ partout sur $\mathbb{R}$, mais pas en mesure.`,
      },
      {
        statement: String.raw`Oublier que l'inclusion $L^q \subset L^p$ pour $p \le q$ n'est vraie qu'en mesure finie.`,
        counterexample: String.raw`Sur $[1, +\infty[$, $x \mapsto \frac{1}{x}$ est dans $L^2$ mais pas dans $L^1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $[0, 1]$ muni de la mesure de Lebesgue, soit $\alpha > 0$ et $f_n = n^\alpha\,\mathbf{1}_{[0, 1/n]}$. Étudier la convergence presque partout, en mesure, et dans $L^p$ pour $1 \le p < +\infty$.`,
      solution: String.raw`**Presque partout.** Pour $x \in\, ]0, 1]$, $f_n(x) = 0$ dès que $n > \frac{1}{x}$ : $f_n(x) \to 0$. Donc $f_n \to 0$ presque partout (partout sauf en $0$).

**En mesure.** Pour $\varepsilon > 0$, $\lambda(f_n > \varepsilon) \le \lambda([0, \frac{1}{n}]) = \frac{1}{n} \to 0$ : $f_n \to 0$ en mesure (ce qui découlait aussi de la mesure finie).

**Dans $L^p$.** La seule limite possible est $0$. Or
$$\|f_n\|_p^p = n^{\alpha p} \cdot \frac{1}{n} = n^{\alpha p - 1},$$
qui tend vers $0$ si et seulement si $\alpha p < 1$. Donc $f_n \to 0$ dans $L^p$ si et seulement si $p < \frac{1}{\alpha}$. Pour $p \ge \frac{1}{\alpha}$, la suite ne converge dans $L^p$ vers aucune fonction : la convergence presque partout et en mesure ne suffit pas.`,
    },
  },
};

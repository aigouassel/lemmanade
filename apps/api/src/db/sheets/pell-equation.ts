import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PELL_EQUATION_COURSE: HandwrittenSheet = {
  notion: "pell-equation",
  kind: "course",
  content: {
    intro: r`L'équation de Pell-Fermat $x^2 - dy^2 = 1$ a, pour tout entier $d > 0$ non carré, une infinité de solutions entières, toutes puissances d'une même solution fondamentale. Celle-ci se lit sur le développement en fraction continue de $\sqrt{d}$ ; elle décrit aussi les unités de l'anneau $\mathbb{Z}[\sqrt{d}]$.`,
    definitions: [
      {
        term: "Équation de Pell-Fermat",
        statement: r`Soit $d \geq 2$ un entier qui n'est pas un carré parfait. L'**équation de Pell-Fermat** est $x^2 - dy^2 = 1$, d'inconnues $(x, y) \in \mathbb{Z}^2$. Les couples $(\pm 1, 0)$ sont ses **solutions triviales**. (Si $d = k^2$ est un carré, $(x - ky)(x + ky) = 1$ n'a que les solutions triviales.)`,
      },
      {
        term: "Norme",
        statement: r`Pour $z = x + y\sqrt{d}$ avec $x, y \in \mathbb{Z}$, on note $\bar{z} = x - y\sqrt{d}$ et $N(z) = z\bar{z} = x^2 - dy^2$. La norme est multiplicative : $N(zz') = N(z)N(z')$. Comme $\sqrt{d}$ est irrationnel, l'écriture $x + y\sqrt{d}$ est unique, et $(x, y)$ est solution si et seulement si $N(x + y\sqrt{d}) = 1$.`,
      },
      {
        term: "Solution fondamentale",
        statement: r`La **solution fondamentale** est la solution $(x_1, y_1)$ avec $x_1, y_1 \geq 1$ et $y_1$ minimal (de façon équivalente, $x_1 + y_1\sqrt{d} > 1$ minimal). On note $\varepsilon = x_1 + y_1\sqrt{d}$.`,
      },
    ],
    theorems: [
      {
        name: "Existence (Lagrange)",
        statement: r`Pour tout entier $d \geq 2$ non carré, l'équation $x^2 - dy^2 = 1$ a une solution non triviale.`,
        proofIdea: r`Par le théorème d'approximation de Dirichlet, il y a une infinité de couples $(p, q)$, $q \geq 1$, avec $|p - q\sqrt{d}| < \frac{1}{q}$, d'où $|p^2 - dq^2| < 2\sqrt{d} + 1$. Une même valeur $N \neq 0$ est donc atteinte une infinité de fois, et deux de ces couples ont mêmes restes modulo $|N|$. Leur quotient $\frac{p + q\sqrt{d}}{p' + q'\sqrt{d}}$ est alors de la forme $x + y\sqrt{d}$ avec $x, y$ entiers, de norme $1$, et différent de $\pm 1$.`,
      },
      {
        name: "Structure des solutions",
        statement: r`Les solutions avec $x, y \geq 0$ sont les $(x_n, y_n)$ définis par $x_n + y_n\sqrt{d} = \varepsilon^n$, $n \geq 0$. Toutes les solutions entières sont données par $x + y\sqrt{d} = \pm\varepsilon^n$, $n \in \mathbb{Z}$. On a la récurrence

$$x_{n+1} = x_1 x_n + d\,y_1 y_n, \qquad y_{n+1} = y_1 x_n + x_1 y_n.$$`,
        proofIdea: r`Les solutions forment un groupe pour la multiplication, puisque la norme est multiplicative et que $z^{-1} = \bar{z}$ si $N(z) = 1$. Si $\eta > 1$ est une solution, on choisit $n$ avec $\varepsilon^n \leq \eta < \varepsilon^{n+1}$ : $\eta\varepsilon^{-n}$ est une solution dans $[1, \varepsilon[$, donc égale à $1$ par minimalité de $\varepsilon$. On vérifie enfin qu'une solution $x + y\sqrt{d} > 1$ a $x, y \geq 1$, car son conjugué est dans $]0, 1[$.`,
      },
      {
        name: "Lien avec les fractions continues",
        statement: r`Le développement de $\sqrt{d}$ est périodique : $\sqrt{d} = [a_0; \overline{a_1, \dots, a_\ell}]$ avec $a_\ell = 2a_0$, où $\ell$ est la période minimale. Notons $\frac{p_k}{q_k}$ ses réduites. La solution fondamentale est $(p_{\ell-1}, q_{\ell-1})$ si $\ell$ est pair, et $(p_{2\ell-1}, q_{2\ell-1})$ si $\ell$ est impair ; dans ce dernier cas, $p_{\ell-1}^2 - dq_{\ell-1}^2 = -1$.`,
      },
      {
        name: "Équation négative",
        statement: r`L'équation $x^2 - dy^2 = -1$ a des solutions si et seulement si la période $\ell$ est impaire. Dans ce cas, si $\eta = a + b\sqrt{d}$ correspond à sa plus petite solution avec $a, b \geq 1$, la solution fondamentale de $x^2 - dy^2 = 1$ est donnée par $\varepsilon = \eta^2$.`,
        proofIdea: r`Les éléments de norme $\pm 1$ forment le groupe $\{\pm\eta_0^n\}$, où $\eta_0 > 1$ est le plus petit d'entre eux. S'il en existe un de norme $-1$, alors $\eta_0$ est de norme $-1$, les éléments de norme $1$ sont les $\pm\eta_0^{2n}$, et $\eta_0 = \eta$.`,
      },
    ],
    examples: [
      {
        statement: r`$d = 2$ : $\sqrt{2} = [1; \overline{2}]$, de période $\ell = 1$.`,
        explanation: r`Les réduites sont $\frac{1}{1}, \frac{3}{2}, \frac{7}{5}, \frac{17}{12}, \dots$ La première donne $1 - 2 = -1$, la deuxième la solution fondamentale $(3, 2)$ : $9 - 8 = 1$. La suivante est $(3 + 2\sqrt{2})^2 = 17 + 12\sqrt{2}$, et $289 - 2 \times 144 = 1$.`,
      },
      {
        statement: r`$d = 7$ : $\sqrt{7} = [2; \overline{1, 1, 1, 4}]$, de période $\ell = 4$.`,
        explanation: r`Les réduites sont $\frac{2}{1}, \frac{3}{1}, \frac{5}{2}, \frac{8}{3}$ ; la quatrième donne la solution fondamentale $(8, 3)$ : $64 - 63 = 1$. La période est paire : $x^2 - 7y^2 = -1$ n'a pas de solution, ce que confirme un argument direct, puisque $-1$ n'est pas un carré modulo $7$.`,
      },
      {
        statement: r`La solution fondamentale peut être énorme.`,
        explanation: r`Pour $d = 60$, c'est $(31, 4)$ ; pour $d = 61$, c'est $(1\,766\,319\,049,\ 226\,153\,980)$. Chercher $y$ en essayant $1, 2, 3, \dots$ est sans espoir : il faut les fractions continues.`,
      },
    ],
  },
};

export const PELL_EQUATION_METHOD: HandwrittenSheet = {
  notion: "pell-equation",
  kind: "method",
  content: {
    goal: r`Résoudre $x^2 - dy^2 = 1$ pour un entier $d \geq 2$ non carré : trouver la solution fondamentale, puis toutes les solutions.`,
    whenToUse: r`Une équation diophantienne de la forme $x^2 - dy^2 = 1$ ou $-1$, ou qui s'y ramène par un changement de variables (par exemple compléter un carré : les nombres triangulaires carrés, $\frac{n(n+1)}{2} = m^2$, mènent à $(2n+1)^2 - 8m^2 = 1$) ; la recherche des unités de $\mathbb{Z}[\sqrt{d}]$.`,
    steps: [
      {
        title: r`Vérifier que $d$ n'est pas un carré`,
        detail: r`Si $d = k^2$, seules les solutions triviales $(\pm 1, 0)$ existent. Sinon, il y en a une infinité.`,
      },
      {
        title: r`Développer $\sqrt{d}$ en fraction continue`,
        detail: r`Avec $a_0 = \lfloor\sqrt{d}\rfloor$, $m_0 = 0$, $r_0 = 1$, calculer

$$m_{k+1} = a_k r_k - m_k, \qquad r_{k+1} = \frac{d - m_{k+1}^2}{r_k}, \qquad a_{k+1} = \left\lfloor \frac{a_0 + m_{k+1}}{r_{k+1}} \right\rfloor,$$

en entiers, jusqu'au premier $a_\ell = 2a_0$ : $\ell$ est la période. Pour un petit $d$, on peut aussi tester $y = 1, 2, \dots$ jusqu'à ce que $dy^2 + 1$ soit un carré.`,
      },
      {
        title: "Calculer les réduites",
        detail: r`$p_k = a_k p_{k-1} + p_{k-2}$ et $q_k = a_k q_{k-1} + q_{k-2}$, avec $p_{-2} = 0$, $p_{-1} = 1$, $q_{-2} = 1$, $q_{-1} = 0$. Contrôle : $p_k^2 - dq_k^2 = (-1)^{k+1} r_{k+1}$. La réduite d'indice $\ell - 1$ donne $\pm 1$ : $+1$ si $\ell$ est pair, c'est la solution fondamentale ; $-1$ si $\ell$ est impair, et la solution fondamentale s'obtient en élevant au carré.`,
      },
      {
        title: "Engendrer toutes les solutions",
        detail: r`Les solutions positives sont données par $x_n + y_n\sqrt{d} = (x_1 + y_1\sqrt{d})^n$, ou par la récurrence $x_{n+1} = x_1 x_n + d\,y_1 y_n$, $y_{n+1} = y_1 x_n + x_1 y_n$. Les autres s'obtiennent par changements de signe de $x$ et de $y$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Prendre la réduite de fin de première période pour la solution fondamentale quand la période est impaire.`,
        counterexample: r`Pour $d = 13$, la réduite $\frac{18}{5}$ donne $18^2 - 13 \times 5^2 = -1$, pas $1$.`,
      },
      {
        statement: r`Croire que $x^2 - dy^2 = -1$ a des solutions dès qu'aucune congruence ne l'interdit.`,
        counterexample: r`Pour $d = 34$, $-1$ est un carré modulo $2$ et modulo $17$, mais $\sqrt{34} = [5; \overline{1, 4, 1, 10}]$ est de période paire : l'équation $x^2 - 34y^2 = -1$ n'a pas de solution.`,
      },
      {
        statement: r`Oublier les solutions triviales et les solutions de signes quelconques en décrivant « toutes » les solutions.`,
      },
    ],
    workedExample: {
      statement: r`Trouver la solution fondamentale de $x^2 - 13y^2 = 1$.`,
      solution: r`Ici $a_0 = 3$. L'algorithme donne successivement $(m, r, a) = (3, 4, 1)$, $(1, 3, 1)$, $(2, 3, 1)$, $(1, 4, 1)$, $(3, 1, 6)$ : $\sqrt{13} = [3; \overline{1, 1, 1, 1, 6}]$, de période $\ell = 5$, impaire.

Les réduites sont $\frac{3}{1}, \frac{4}{1}, \frac{7}{2}, \frac{11}{3}, \frac{18}{5}$, et $18^2 - 13 \times 5^2 = 324 - 325 = -1$ : $(18, 5)$ est la plus petite solution de l'équation négative. La solution fondamentale vient de

$$(18 + 5\sqrt{13})^2 = 324 + 325 + 180\sqrt{13} = 649 + 180\sqrt{13}.$$

Contrôle : $649^2 - 13 \times 180^2 = 421\,201 - 421\,200 = 1$. La solution fondamentale est $(649, 180)$.`,
    },
  },
};

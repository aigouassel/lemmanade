import type { HandwrittenSheet } from "./define.ts";

export const NORMED_SPACES_COURSE: HandwrittenSheet = {
  notion: "normed-spaces",
  kind: "course",
  content: {
    intro: String.raw`Une norme mesure la taille d'un vecteur, et donc la distance entre deux vecteurs : elle permet de parler de limite, de continuité et d'approximation dans un espace vectoriel, qu'il soit $\mathbb{R}^n$ ou un espace de fonctions.`,
    definitions: [
      {
        term: "Norme",
        statement: String.raw`Soit $E$ un espace vectoriel sur $K = \mathbb{R}$ ou $\mathbb{C}$. Une **norme** sur $E$ est une application $N : E \to [0, +\infty[$ telle que, pour tous $x, y \in E$ et $\lambda \in K$ :
- **séparation** : $N(x) = 0 \implies x = 0$ ;
- **homogénéité** : $N(\lambda x) = |\lambda|\,N(x)$ ;
- **inégalité triangulaire** : $N(x + y) \le N(x) + N(y)$.

Le couple $(E, N)$ est un **espace vectoriel normé**.`,
      },
      {
        term: "Distance associée, boules",
        statement: String.raw`Une norme $\|\cdot\|$ définit la distance $d(x, y) = \|x - y\|$. La **boule ouverte** de centre $a$ et de rayon $r > 0$ est $B(a, r) = \{x \in E : \|x - a\| < r\}$ ; la **boule fermée** $B_f(a, r)$ s'obtient avec $\le$.`,
      },
      {
        term: "Suite convergente",
        statement: String.raw`Une suite $(x_n)$ de $E$ **converge** vers $\ell \in E$ si $\|x_n - \ell\| \to 0$. La limite, si elle existe, est unique, par séparation et inégalité triangulaire.`,
      },
      {
        term: String.raw`Normes usuelles sur $K^n$`,
        statement: String.raw`Pour $x = (x_1, \dots, x_n)$ :
$$\|x\|_1 = \sum_{i=1}^n |x_i|, \qquad \|x\|_2 = \Big(\sum_{i=1}^n |x_i|^2\Big)^{1/2}, \qquad \|x\|_\infty = \max_{1 \le i \le n} |x_i|.$$
Sur $C([a, b])$, on définit de même $\|f\|_1 = \int_a^b |f|$, $\|f\|_2 = \big(\int_a^b |f|^2\big)^{1/2}$ et $\|f\|_\infty = \sup_{[a, b]} |f|$.`,
      },
    ],
    theorems: [
      {
        name: "Inégalité triangulaire renversée",
        statement: String.raw`Pour tous $x, y \in E$, $\big|\,\|x\| - \|y\|\,\big| \le \|x - y\|$. En particulier, la norme est $1$-lipschitzienne, donc continue.`,
        proofIdea: String.raw`$\|x\| = \|(x - y) + y\| \le \|x - y\| + \|y\|$, puis échanger les rôles de $x$ et $y$.`,
      },
      {
        name: String.raw`Comparaison des normes usuelles de $K^n$`,
        statement: String.raw`Pour tout $x \in K^n$ :
$$\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le \sqrt{n}\,\|x\|_2 \le n\,\|x\|_\infty.$$
Ces constantes sont optimales.`,
        proofIdea: String.raw`$\|x\|_1 \le \sqrt{n}\,\|x\|_2$ est l'inégalité de Cauchy-Schwarz appliquée à $(|x_i|)$ et $(1, \dots, 1)$ ; $\|x\|_2 \le \|x\|_1$ vient de $\|x\|_1^2 = \sum_i |x_i|^2 + \sum_{i \ne j} |x_i||x_j|$. Cas d'égalité : $x = (1, 0, \dots, 0)$ pour les deux premières inégalités, $x = (1, \dots, 1)$ pour les deux dernières.`,
      },
      {
        name: "Boules et convexité",
        statement: String.raw`Toute boule, ouverte ou fermée, d'un espace normé est convexe.`,
        proofIdea: String.raw`Si $\|x - a\| < r$, $\|y - a\| < r$ et $t \in [0, 1]$, alors $\|tx + (1 - t)y - a\| \le t\|x - a\| + (1 - t)\|y - a\| < r$, par l'inégalité triangulaire et l'homogénéité.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$N(x, y) = |x|$ sur $\mathbb{R}^2$.`,
        explanation: String.raw`$N$ est homogène et vérifie l'inégalité triangulaire, mais $N(0, 1) = 0$ avec $(0, 1) \neq 0$ : ce n'est pas une norme, seulement une semi-norme. La séparation est l'axiome qui échoue le plus souvent.`,
      },
      {
        statement: String.raw`$f_n(x) = x^n$ dans $C([0, 1])$.`,
        explanation: String.raw`$\|f_n\|_1 = \frac{1}{n + 1} \to 0$, donc $f_n \to 0$ pour $\|\cdot\|_1$ ; mais $\|f_n\|_\infty = 1$ pour tout $n$, donc $f_n \not\to 0$ pour $\|\cdot\|_\infty$. La convergence d'une suite dépend de la norme choisie.`,
      },
      {
        statement: String.raw`$N(x) = \|x\|_2^2$ sur $\mathbb{R}^n$.`,
        explanation: String.raw`$N(2x) = 4N(x) \neq 2N(x)$ dès que $x \neq 0$ : l'homogénéité échoue, et l'inégalité triangulaire aussi, puisque $N(x + x) = 4N(x) > 2N(x)$. Le carré d'une norme n'est pas une norme.`,
      },
    ],
  },
};

export const NORMED_SPACES_METHOD: HandwrittenSheet = {
  notion: "normed-spaces",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une application $N : E \to \mathbb{R}$ est une norme sur un espace vectoriel $E$, ou montrer qu'elle n'en est pas une.`,
    whenToUse: String.raw`L'énoncé propose une expression comme $|P(0)| + |P(1)| + \dots$ sur un espace de polynômes, une intégrale sur un espace de fonctions, ou une combinaison de normes connues, et demande s'il s'agit d'une norme.`,
    steps: [
      {
        title: "Vérifier que N est bien définie et positive",
        detail: String.raw`$N(x)$ doit être un réel fini et $\ge 0$ pour tout $x \in E$ : une intégrale doit converger, un $\sup$ être fini.`,
      },
      {
        title: "Vérifier l'homogénéité",
        detail: String.raw`Calculer $N(\lambda x)$ et faire sortir $|\lambda|$, avec la valeur absolue (ou le module). C'est en général immédiat.`,
      },
      {
        title: "Vérifier l'inégalité triangulaire",
        detail: String.raw`Se ramener à l'inégalité triangulaire de $|\cdot|$ terme à terme, ou à celle d'une norme connue : si $u : E \to F$ est linéaire et $\|\cdot\|_F$ une norme, $x \mapsto \|u(x)\|_F$ vérifie l'inégalité triangulaire. Pour une norme euclidienne, utiliser Cauchy-Schwarz.`,
      },
      {
        title: "Vérifier la séparation, en dernier et avec soin",
        detail: String.raw`Supposer $N(x) = 0$ et en déduire $x = 0$. Avec l'écriture $N(x) = \|u(x)\|_F$, la séparation équivaut à l'injectivité de $u$. Sur un espace de polynômes, compter les racines ou les conditions obtenues et les comparer au degré ; sur un espace de fonctions, utiliser la continuité (une fonction continue positive d'intégrale nulle est nulle).`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier que la séparation dépend de l'espace.",
        counterexample: String.raw`$N(P) = |P(0)| + |P(1)| + |P(2)|$ est une norme sur $\mathbb{R}_2[X]$, mais pas sur $\mathbb{R}_3[X]$ : $N\big(X(X - 1)(X - 2)\big) = 0$.`,
      },
      {
        statement: "Oublier la continuité dans un argument d'intégrale nulle.",
        counterexample: String.raw`$\int_0^1 |f| = 0$ force $f = 0$ si $f$ est continue ; pour $f$ seulement continue par morceaux, $f = \mathbf{1}_{\{1/2\}}$ est non nulle d'intégrale nulle, et $\|\cdot\|_1$ n'est pas une norme sur cet espace.`,
      },
      {
        statement: String.raw`Écrire $N(\lambda x) = \lambda N(x)$ sans valeur absolue : la propriété doit valoir pour $\lambda < 0$ (ou complexe).`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer que $N(P) = |P(0)| + |P(1)| + |P(2)|$ est une norme sur $\mathbb{R}_2[X]$.`,
      solution: String.raw`$N(P)$ est un réel positif. **Homogénéité** : $N(\lambda P) = |\lambda P(0)| + |\lambda P(1)| + |\lambda P(2)| = |\lambda|\,N(P)$.

**Inégalité triangulaire** : terme à terme, $|(P + Q)(k)| \le |P(k)| + |Q(k)|$ pour $k = 0, 1, 2$, et l'on somme.

**Séparation** : si $N(P) = 0$, alors $P(0) = P(1) = P(2) = 0$. Un polynôme de degré au plus $2$ qui a trois racines distinctes est nul : $P = 0$.

Autrement dit, $N(P) = \|u(P)\|_1$ avec $u : P \mapsto (P(0), P(1), P(2))$, linéaire et injective de $\mathbb{R}_2[X]$ dans $\mathbb{R}^3$ (c'est même un isomorphisme, par interpolation de Lagrange).`,
    },
  },
};

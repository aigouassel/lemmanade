import type { HandwrittenSheet } from "./define.ts";

export const BAIRE_THEOREM_COURSE: HandwrittenSheet = {
  notion: "baire-theorem",
  kind: "course",
  content: {
    intro: String.raw`Dans un espace métrique complet, une réunion dénombrable de parties « fines » (fermés d'intérieur vide) ne peut pas remplir l'espace. Ce théorème d'existence non constructif est à la base de Banach-Steinhaus, de l'application ouverte et de nombreux résultats de « généricité ».`,
    definitions: [
      {
        term: "Partie dense, ouvert dense",
        statement: String.raw`Une partie $A$ d'un espace topologique $X$ est **dense** si son adhérence est $X$, c'est-à-dire si elle rencontre tout ouvert non vide. Un **ouvert dense** est un ouvert qui est dense.`,
      },
      {
        term: "Fermé d'intérieur vide",
        statement: String.raw`Un fermé $F$ est **d'intérieur vide** s'il ne contient aucun ouvert non vide, ce qui équivaut à : $X \setminus F$ est un ouvert dense.`,
      },
      {
        term: String.raw`Ensemble $G_\delta$`,
        statement: String.raw`Une partie est un **$G_\delta$** si c'est une intersection dénombrable d'ouverts. Un $G_\delta$ dense est une intersection dénombrable d'ouverts denses.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Baire",
        statement: String.raw`Soit $(X, d)$ un espace métrique complet. Toute intersection dénombrable d'ouverts denses de $X$ est dense dans $X$.

Forme équivalente, par passage au complémentaire : toute réunion dénombrable de fermés d'intérieur vide est d'intérieur vide.`,
        proofIdea: String.raw`Soit $(U_n)$ des ouverts denses et $W$ un ouvert non vide. $W \cap U_0$ est un ouvert non vide : il contient une boule fermée $B_f(x_0, r_0)$ avec $r_0 \le 1$. Puis $B(x_0, r_0) \cap U_1$ contient une boule fermée $B_f(x_1, r_1)$ avec $r_1 \le \frac{1}{2}$, et ainsi de suite. Les centres forment une suite de Cauchy ($r_n \to 0$, boules emboîtées) ; sa limite, qui existe par complétude, est dans toutes les boules fermées, donc dans $W \cap \bigcap_n U_n$.`,
      },
      {
        name: "Corollaire : un des fermés a un intérieur non vide",
        statement: String.raw`Si $X$ est un espace métrique complet **non vide** et $X = \bigcup_{n \in \mathbb{N}} F_n$ avec chaque $F_n$ fermé, alors au moins un $F_n$ est d'intérieur non vide.`,
        proofIdea: String.raw`Sinon, la réunion des $F_n$ serait d'intérieur vide, alors qu'elle est égale à $X$, d'intérieur $X \neq \emptyset$.`,
      },
      {
        name: "Application : pas de base dénombrable",
        statement: String.raw`Un espace de Banach de dimension infinie n'a pas de base algébrique dénombrable. En particulier, $\mathbb{R}[X]$ n'est complet pour aucune norme.`,
        proofIdea: String.raw`Si $(e_n)$ était une base dénombrable, $E = \bigcup_n F_n$ avec $F_n = \mathrm{Vect}(e_0, \dots, e_n)$. Chaque $F_n$ est fermé (de dimension finie) et d'intérieur vide (un sous-espace strict ne contient aucune boule) : contradiction avec le corollaire.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\mathbb{R}$ n'est pas dénombrable.`,
        explanation: String.raw`$\mathbb{R}$ est complet et chaque singleton est un fermé d'intérieur vide. Si $\mathbb{R} = \{x_n : n \in \mathbb{N}\}$, la réunion dénombrable des $\{x_n\}$ serait d'intérieur vide : impossible.`,
      },
      {
        statement: String.raw`La complétude est indispensable : $\mathbb{Q}$.`,
        explanation: String.raw`$\mathbb{Q}$ est la réunion dénombrable de ses singletons, fermés d'intérieur vide dans $\mathbb{Q}$, et pourtant $\mathbb{Q}$ est d'intérieur non vide dans lui-même. Aucune contradiction : $\mathbb{Q}$ n'est pas complet.`,
      },
      {
        statement: String.raw`« Dense » ne suffit pas : il faut des ouverts denses.`,
        explanation: String.raw`$\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$ sont denses dans $\mathbb{R}$, d'intersection vide. Le théorème ne s'applique pas : ni l'un ni l'autre n'est ouvert.`,
      },
    ],
  },
};

export const BAIRE_THEOREM_METHOD: HandwrittenSheet = {
  notion: "baire-theorem",
  kind: "method",
  content: {
    goal: String.raw`Utiliser le théorème de Baire pour montrer qu'une propriété, vraie point par point, est en fait vraie uniformément sur une boule, ou qu'un espace ne peut pas être complet, ou qu'un ensemble d'objets « exceptionnels » est dense.`,
    whenToUse: String.raw`Une hypothèse est ponctuelle (« pour tout $x$, il existe $N$ tel que… ») et l'on veut une conclusion uniforme ; un espace est réunion dénombrable de sous-espaces ou de fermés « petits » ; on veut l'existence d'un objet sans pouvoir le construire.`,
    steps: [
      {
        title: "Identifier un espace complet",
        detail: String.raw`Un espace de Banach, un fermé d'un espace complet (par exemple un segment $[a, b]$), $C(K)$ muni de $\|\cdot\|_\infty$. Sans complétude, Baire ne dit rien.`,
      },
      {
        title: "Découper l'espace en une réunion dénombrable",
        detail: String.raw`Introduire un paramètre entier qui quantifie l'hypothèse ponctuelle : $F_N = \{x : \text{la propriété vaut avec la constante } N\}$. L'hypothèse dit exactement que $X = \bigcup_N F_N$.`,
      },
      {
        title: "Montrer que chaque morceau est fermé",
        detail: String.raw`Écrire $F_N$ comme une intersection de fermés du type $\{x : |g(x)| \le c\}$ avec $g$ continue. C'est pour cela que l'on utilise des inégalités larges dans la définition de $F_N$.`,
      },
      {
        title: "Conclure",
        detail: String.raw`Le corollaire de Baire fournit un $F_N$ qui contient une boule $B(x_0, r)$ : exploiter cette uniformité locale (par translation et homogénéité dans un espace vectoriel, ou par recouvrement). Pour une preuve par l'absurde, montrer au contraire que chaque $F_N$ est d'intérieur vide.`,
      },
    ],
    pitfalls: [
      {
        statement: "Appliquer Baire dans un espace qui n'est pas complet.",
        counterexample: String.raw`$\mathbb{Q} = \bigcup_n \{q_n\}$ : réunion dénombrable de fermés d'intérieur vide, égale à l'espace tout entier.`,
      },
      {
        statement: "Utiliser une réunion non dénombrable.",
        counterexample: String.raw`$\mathbb{R} = \bigcup_{x \in \mathbb{R}} \{x\}$ est une réunion de fermés d'intérieur vide : le théorème ne s'applique qu'aux familles dénombrables.`,
      },
      {
        statement: String.raw`Définir $F_N$ avec des inégalités strictes : on obtient en général des ouverts, pas des fermés.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f : [0, +\infty[ \to \mathbb{R}$ continue telle que, pour tout $x > 0$, $f(nx) \to 0$ quand $n \to +\infty$ ($n$ entier). Montrer que $f(t) \to 0$ quand $t \to +\infty$.`,
      solution: String.raw`Fixons $\varepsilon > 0$. On travaille dans $X = [1, 2]$, complet comme fermé de $\mathbb{R}$. Pour $N \ge 1$, posons
$$F_N = \{x \in [1, 2] : \forall n \ge N,\ |f(nx)| \le \varepsilon\} = \bigcap_{n \ge N} \{x \in [1, 2] : |f(nx)| \le \varepsilon\}.$$

Chaque ensemble de l'intersection est fermé, car $x \mapsto f(nx)$ est continue : $F_N$ est fermé. L'hypothèse donne $[1, 2] = \bigcup_N F_N$. Par le corollaire de Baire, un $F_N$ contient un intervalle $[\alpha, \beta]$ avec $1 \le \alpha < \beta \le 2$ : pour tout $n \ge N$ et tout $x \in [\alpha, \beta]$, $|f(nx)| \le \varepsilon$. Autrement dit, $|f| \le \varepsilon$ sur $\bigcup_{n \ge N} [n\alpha, n\beta]$.

Les intervalles $[n\alpha, n\beta]$ et $[(n+1)\alpha, (n+1)\beta]$ se chevauchent dès que $(n + 1)\alpha \le n\beta$, c'est-à-dire $n \ge \frac{\alpha}{\beta - \alpha}$. Pour $M \ge \max\big(N, \frac{\alpha}{\beta - \alpha}\big)$ entier, $\bigcup_{n \ge M} [n\alpha, n\beta] = [M\alpha, +\infty[$. Donc $|f(t)| \le \varepsilon$ pour tout $t \ge M\alpha$ : $f(t) \to 0$.`,
    },
  },
};

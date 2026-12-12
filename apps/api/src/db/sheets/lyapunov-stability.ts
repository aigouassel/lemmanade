import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const LYAPUNOV_STABILITY_COURSE: HandwrittenSheet = {
  notion: "lyapunov-stability",
  kind: "course",
  content: {
    intro: r`Un équilibre est stable si les solutions qui partent près de lui y restent. On le décide le plus souvent sans résoudre l'équation : par les valeurs propres de la linéarisée, ou, quand elles ne suffisent pas, par une fonction de Lyapunov qui décroît le long des trajectoires.`,
    definitions: [
      {
        term: "Équilibre",
        statement: r`Soit $U$ un ouvert de $\mathbb{R}^n$ et $f : U \to \mathbb{R}^n$ de classe $C^1$. Un **équilibre** du système autonome $y' = f(y)$ est un point $a \in U$ tel que $f(a) = 0$ : la fonction constante égale à $a$ est solution.`,
      },
      {
        term: "Stabilité, stabilité asymptotique",
        statement: r`L'équilibre $a$ est **stable** (au sens de Lyapunov) si pour tout $\varepsilon > 0$, il existe $\delta > 0$ tel que toute solution maximale avec $\|y(0) - a\| < \delta$ soit définie sur $[0, +\infty[$ et vérifie $\|y(t) - a\| < \varepsilon$ pour tout $t \ge 0$. Il est **asymptotiquement stable** s'il est stable et s'il existe $\eta > 0$ tel que $\|y(0) - a\| < \eta$ entraîne $y(t) \to a$ quand $t \to +\infty$. Il est **instable** s'il n'est pas stable.`,
      },
      {
        term: "Fonction de Lyapunov",
        statement: r`Une **fonction de Lyapunov** pour l'équilibre $a$ est une fonction $V$ de classe $C^1$ sur un voisinage $W$ de $a$, avec $V(a) = 0$, $V > 0$ sur $W \setminus \{a\}$, et $\dot V = \langle \nabla V, f \rangle \le 0$ sur $W$. Le long d'une solution, $\frac{d}{dt}V(y(t)) = \dot V(y(t))$.`,
      },
    ],
    theorems: [
      {
        name: "Systèmes linéaires",
        statement: r`Pour $y' = Ay$, avec $A \in \mathcal{M}_n(\mathbb{R})$, l'équilibre $0$ est asymptotiquement stable si et seulement si toutes les valeurs propres complexes de $A$ ont une partie réelle $< 0$. Il est stable si et seulement si toutes ont une partie réelle $\le 0$ et si celles de partie réelle nulle sont semi-simples (blocs de Jordan de taille $1$).`,
        proofIdea: r`Les coefficients de $e^{tA}$ sont des combinaisons de $t^k e^{\lambda t}$, où $\lambda$ parcourt les valeurs propres et $k$ est inférieur à la taille du bloc de Jordan associé. Ils tendent vers $0$ si $\operatorname{Re}\lambda < 0$, restent bornés si $\operatorname{Re}\lambda = 0$ et $k = 0$, et sont non bornés sinon.`,
      },
      {
        name: "Théorème de linéarisation",
        statement: r`Soit $a$ un équilibre de $y' = f(y)$, $f$ de classe $C^1$. Si toutes les valeurs propres de $Df(a)$ ont une partie réelle $< 0$, $a$ est asymptotiquement stable. Si l'une d'elles a une partie réelle $> 0$, $a$ est instable. Si aucune n'a de partie réelle $> 0$ mais que l'une a une partie réelle nulle, on ne peut pas conclure.`,
        proofIdea: r`Pour la stabilité : quand les valeurs propres de $A = Df(a)$ sont de partie réelle $< 0$, la forme quadratique $V(x) = \int_0^{+\infty} \|e^{sA}x\|^2\,ds$ est définie positive et décroît le long du système linéaire, avec $\langle \nabla V(x), Ax \rangle = -\|x\|^2$. Le reste $f(a + x) - Ax = o(\|x\|)$ ne change pas le signe près de $a$ : $V(y - a)$ est une fonction de Lyapunov stricte.`,
      },
      {
        name: "Théorème de Lyapunov",
        statement: r`S'il existe une fonction de Lyapunov $V$ pour $a$, alors $a$ est stable. Si de plus $\dot V < 0$ sur $W \setminus \{a\}$, alors $a$ est asymptotiquement stable.`,
        proofIdea: r`$V$ décroît le long des solutions. Sur une petite sphère centrée en $a$, $V$ est minorée par un $m > 0$ ; une solution partant assez près de $a$ démarre avec $V < m$ et ne peut donc jamais atteindre la sphère. Si $\dot V < 0$, $V(y(t))$ décroît vers une limite qui ne peut être que $0$.`,
      },
    ],
    examples: [
      {
        statement: r`Le pendule amorti $\theta'' + k\theta' + \sin\theta = 0$, $k > 0$, écrit $x' = y$, $y' = -\sin x - ky$.`,
        explanation: r`En $(0, 0)$, la jacobienne $\begin{pmatrix} 0 & 1 \\ -1 & -k \end{pmatrix}$ a une trace $-k < 0$ et un déterminant $1 > 0$ : ses deux valeurs propres sont de partie réelle $< 0$, l'équilibre est asymptotiquement stable. En $(\pi, 0)$, la jacobienne $\begin{pmatrix} 0 & 1 \\ 1 & -k \end{pmatrix}$ a un déterminant $-1 < 0$ : une valeur propre réelle positive, l'équilibre est instable.`,
      },
      {
        statement: r`La linéarisation peut ne rien dire : $x' = -x^3$ et $x' = x^3$.`,
        explanation: r`Dans les deux cas, $Df(0) = 0$. Pour $x' = -x^3$, $V(x) = x^2$ donne $\dot V = -2x^4 < 0$ hors de $0$ : asymptotiquement stable. Pour $x' = x^3$, les solutions non nulles $x(t) = \frac{x_0}{\sqrt{1 - 2x_0^2 t}}$ explosent : instable.`,
      },
      {
        statement: r`Le pendule sans frottement $x' = y$, $y' = -\sin x$, en $(0, 0)$.`,
        explanation: r`La jacobienne a pour valeurs propres $\pm i$ : la linéarisation ne conclut pas. L'énergie $E(x, y) = \frac{y^2}{2} + 1 - \cos x$ est définie positive près de $(0, 0)$ et constante le long des solutions ($\dot E = 0$) : l'équilibre est stable. Il n'est pas asymptotiquement stable, car une solution non nulle garde une énergie $E > 0$ et ne peut tendre vers $(0, 0)$.`,
      },
    ],
  },
};

export const LYAPUNOV_STABILITY_METHOD: HandwrittenSheet = {
  notion: "lyapunov-stability",
  kind: "method",
  content: {
    goal: r`Déterminer si un équilibre d'un système autonome $y' = f(y)$ est asymptotiquement stable, stable ou instable.`,
    whenToUse: r`On donne un système différentiel autonome non linéaire (souvent dans le plan), et on demande la nature de ses équilibres, ou leur stabilité selon un paramètre.`,
    steps: [
      {
        title: "Trouver les équilibres",
        detail: r`Résoudre $f(a) = 0$.`,
      },
      {
        title: "Linéariser",
        detail: r`Calculer la jacobienne $Df(a)$ et ses valeurs propres. En dimension $2$, la trace $T$ et le déterminant $D$ suffisent : $a$ est asymptotiquement stable si $T < 0$ et $D > 0$, instable si $D < 0$ ou $T > 0$.`,
      },
      {
        title: "Si une valeur propre est de partie réelle nulle, chercher une fonction de Lyapunov",
        detail: r`C'est le cas $D > 0$, $T = 0$ (valeurs propres imaginaires pures) ou $D = 0$, $T \le 0$. Essayer une énergie quand le système vient d'une équation mécanique, sinon une forme quadratique $V = \alpha x^2 + \beta y^2$ avec $\alpha, \beta > 0$ choisis pour que les termes croisés de $\dot V$ disparaissent.`,
      },
      {
        title: "Conclure",
        detail: r`$\dot V \le 0$ : stable. $\dot V < 0$ hors de $a$ : asymptotiquement stable. $\dot V = 0$ (quantité conservée, définie positive) : stable mais pas asymptotiquement stable.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Conclure à partir de la linéarisée quand une valeur propre a une partie réelle nulle.`,
        counterexample: r`$x' = -y - x^3$, $y' = x - y^3$ et $x' = -y + x^3$, $y' = x + y^3$ ont la même linéarisée en $0$, de valeurs propres $\pm i$ ; avec $V = x^2 + y^2$, on trouve $\dot V = -2(x^4 + y^4)$ pour le premier (asymptotiquement stable) et $\dot V = 2(x^4 + y^4)$ pour le second (instable).`,
      },
      {
        statement: r`Prendre une fonction $V$ qui n'est pas définie positive : elle doit s'annuler en $a$ seulement.`,
      },
      {
        statement: r`Déduire la stabilité asymptotique de $\dot V \le 0$ : il faut $\dot V < 0$ hors de $a$, ou un argument supplémentaire.`,
      },
      {
        statement: r`Croire qu'une valeur propre nulle double laisse un système linéaire stable.`,
        counterexample: r`$x' = y$, $y' = 0$ : $x(t) = x_0 + y_0 t$ n'est pas bornée dès que $y_0 \neq 0$. La matrice est un bloc de Jordan de taille $2$.`,
      },
    ],
    workedExample: {
      statement: r`Étudier la stabilité de l'équilibre $(0, 0)$ du système $x' = -y - x^3$, $y' = x - y^3$.`,
      solution: r`La jacobienne en $(0, 0)$ est $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, de valeurs propres $\pm i$ : la linéarisation ne permet pas de conclure.

Avec $V(x, y) = x^2 + y^2$, définie positive :
$$\dot V = 2x(-y - x^3) + 2y(x - y^3) = -2(x^4 + y^4),$$
strictement négative hors de $(0, 0)$. Par le théorème de Lyapunov, l'équilibre est asymptotiquement stable. Ici $V$ décroît sur tout le plan : chaque solution tend vers $(0, 0)$.`,
    },
  },
};

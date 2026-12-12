import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const HESSIAN_COURSE: HandwrittenSheet = {
  notion: "hessian",
  kind: "course",
  content: {
    intro: r`En un point critique, le gradient est nul et le premier ordre ne dit plus rien : c'est le terme d'ordre $2$ de la formule de Taylor, porté par la matrice hessienne, qui décide le plus souvent entre minimum, maximum et point col.`,
    definitions: [
      {
        term: "Point critique",
        statement: r`Soit $U$ un ouvert de $\mathbb{R}^n$ et $f : U \to \mathbb{R}$ de classe $C^1$. Un point $a \in U$ est **critique** si $\nabla f(a) = 0$, c'est-à-dire si toutes les dérivées partielles de $f$ s'annulent en $a$.`,
      },
      {
        term: "Matrice hessienne",
        statement: r`Pour $f$ de classe $C^2$ sur $U$, la **matrice hessienne** de $f$ en $a$ est
$$H_f(a) = \left( \frac{\partial^2 f}{\partial x_i \partial x_j}(a) \right)_{1 \le i, j \le n}.$$
Elle est symétrique, par le théorème de Schwarz.`,
      },
      {
        term: "Notations de Monge",
        statement: r`En dimension $2$, on note $r = \frac{\partial^2 f}{\partial x^2}(a)$, $s = \frac{\partial^2 f}{\partial x \partial y}(a)$, $t = \frac{\partial^2 f}{\partial y^2}(a)$ : $H_f(a) = \begin{pmatrix} r & s \\ s & t \end{pmatrix}$, de déterminant $rt - s^2$.`,
      },
    ],
    theorems: [
      {
        name: "Formule de Taylor-Young à l'ordre 2",
        statement: r`Si $f$ est de classe $C^2$ sur $U$ et $a \in U$, alors, quand $h \to 0$,
$$f(a + h) = f(a) + \langle \nabla f(a), h \rangle + \frac{1}{2}\, h^T H_f(a)\, h + o(\|h\|^2).$$`,
        proofIdea: r`Appliquer la formule de Taylor à l'ordre $2$ à la fonction d'une variable $\varphi(s) = f(a + sh)$, de dérivées $\varphi'(0) = \langle \nabla f(a), h \rangle$ et $\varphi''(0) = h^T H_f(a)\, h$, puis contrôler le reste grâce à la continuité des dérivées secondes.`,
      },
      {
        name: "Conditions nécessaires",
        statement: r`Si $f$, de classe $C^2$ sur l'ouvert $U$, admet un minimum local en $a$, alors $\nabla f(a) = 0$ et $H_f(a)$ est **positive** : $h^T H_f(a)\, h \ge 0$ pour tout $h$, c'est-à-dire que ses valeurs propres sont toutes $\ge 0$. Pour un maximum local, $H_f(a)$ est négative.`,
        proofIdea: r`Pour $h$ fixé, $s \mapsto f(a + sh)$ a un minimum local en $0$ : sa dérivée y est nulle et sa dérivée seconde $h^T H_f(a)\, h$ y est positive.`,
      },
      {
        name: "Conditions suffisantes",
        statement: r`Soit $a$ un point critique de $f$, de classe $C^2$.
- Si $H_f(a)$ est **définie positive** (valeurs propres toutes $> 0$), $f$ admet un minimum local strict en $a$ ; si elle est définie négative, un maximum local strict.
- Si $H_f(a)$ a une valeur propre $> 0$ et une valeur propre $< 0$, $a$ n'est pas un extremum local : c'est un **point col** (ou point selle).
- Si $H_f(a)$ est positive ou négative mais non inversible, on ne peut pas conclure à l'ordre $2$.`,
        proofIdea: r`Si $H_f(a)$ est définie positive, $h^T H_f(a)\, h \ge \lambda_{\min} \|h\|^2$ avec $\lambda_{\min} > 0$, et ce terme domine le reste $o(\|h\|^2)$. Pour un col, se déplacer selon un vecteur propre de chaque signe.`,
      },
      {
        name: "Cas de la dimension 2",
        statement: r`En un point critique, avec les notations de Monge :
- $rt - s^2 > 0$ et $r > 0$ : minimum local strict ; $rt - s^2 > 0$ et $r < 0$ : maximum local strict ;
- $rt - s^2 < 0$ : point col ;
- $rt - s^2 = 0$ : on ne peut pas conclure à l'ordre $2$.`,
        proofIdea: r`Le déterminant $rt - s^2$ est le produit des deux valeurs propres et $r + t$ leur somme. Si $rt - s^2 > 0$, elles sont de même signe, et $r$ a ce signe (car $rt > s^2 \ge 0$).`,
      },
    ],
    examples: [
      {
        statement: r`$x^2 + y^2$ et $x^2 - y^2$ en $(0, 0)$.`,
        explanation: r`Hessiennes $\mathrm{diag}(2, 2)$, définie positive : minimum strict ; et $\mathrm{diag}(2, -2)$ : col, la fonction étant positive sur l'axe des $x$ et négative sur l'axe des $y$.`,
      },
      {
        statement: r`$x^4 + y^4$ et $x^4 - y^4$ en $(0, 0)$ : le cas dégénéré.`,
        explanation: r`Les deux hessiennes en $(0, 0)$ sont nulles. La première fonction a un minimum strict en $(0, 0)$, la seconde n'y a pas d'extremum (elle change de signe sur les axes) : le second ordre ne peut pas les distinguer.`,
      },
    ],
  },
};

export const HESSIAN_METHOD: HandwrittenSheet = {
  notion: "hessian",
  kind: "method",
  content: {
    goal: r`Trouver les extrema locaux d'une fonction $f$ de classe $C^2$ sur un ouvert de $\mathbb{R}^2$ (ou $\mathbb{R}^n$), en déterminant ses points critiques et leur nature.`,
    whenToUse: r`On demande les extrema locaux, les points critiques et leur nature, ou de montrer qu'un point est un minimum, un maximum ou un col, pour une fonction de plusieurs variables définie sur un ouvert.`,
    steps: [
      {
        title: "Trouver les points critiques",
        detail: r`Résoudre $\nabla f = 0$. Sur un ouvert, un extremum local est forcément un point critique : ce sont les seuls candidats. Résoudre le système avec soin (factoriser, distinguer les cas), sans perdre de solution.`,
      },
      {
        title: "Calculer la hessienne en chacun",
        detail: r`Calculer $r, s, t$ (ou la matrice complète en dimension $n$) au point critique.`,
      },
      {
        title: "Conclure par le signe",
        detail: r`En dimension $2$ : signe de $rt - s^2$, puis de $r$. En dimension $n$ : signe des valeurs propres de $H_f(a)$, ou de sa forme quadratique (réduction de Gauss).`,
      },
      {
        title: "Cas dégénéré : revenir à la fonction",
        detail: r`Si $rt - s^2 = 0$ (une valeur propre nulle), étudier directement le signe de $f(a + h) - f(a)$ : le long de droites ou de courbes bien choisies pour montrer qu'il change de signe, ou par une minoration pour montrer qu'il reste positif.`,
      },
    ],
    pitfalls: [
      {
        statement: "Conclure au cas dégénéré à partir du seul ordre 2.",
        counterexample: r`$f(x, y) = x^2 + y^3$ : en $(0, 0)$, $H_f = \mathrm{diag}(2, 0)$ est positive, mais $f(0, y) = y^3$ change de signe : pas d'extremum.`,
      },
      {
        statement: "Confondre extremum local et extremum global.",
        counterexample: r`Dans l'exemple ci-dessous, $(1, 1)$ est un minimum local de $x^3 + y^3 - 3xy$, mais pas global : $f(x, 0) = x^3 \to -\infty$ quand $x \to -\infty$.`,
      },
      {
        statement: r`Oublier que ces critères ne valent qu'à l'intérieur : sur un domaine fermé, un extremum atteint au bord n'annule pas forcément le gradient.`,
      },
    ],
    workedExample: {
      statement: r`Déterminer les extrema locaux de $f(x, y) = x^3 + y^3 - 3xy$ sur $\mathbb{R}^2$.`,
      solution: r`**Points critiques.** $\frac{\partial f}{\partial x} = 3x^2 - 3y$ et $\frac{\partial f}{\partial y} = 3y^2 - 3x$. Le système donne $y = x^2$ puis $x^4 = x$, soit $x = 0$ ou $x = 1$ : les points critiques sont $(0, 0)$ et $(1, 1)$.

**Hessienne.** $r = 6x$, $s = -3$, $t = 6y$.

- En $(0, 0)$ : $rt - s^2 = -9 < 0$ : point col.
- En $(1, 1)$ : $rt - s^2 = 36 - 9 = 27 > 0$ et $r = 6 > 0$ : minimum local strict, de valeur $f(1, 1) = -1$.

Ce minimum n'est pas global, puisque $f(x, 0) = x^3$ n'est pas minorée.`,
    },
  },
};

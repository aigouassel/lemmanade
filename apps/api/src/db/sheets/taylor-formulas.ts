import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const TAYLOR_FORMULAS_COURSE: HandwrittenSheet = {
  notion: "taylor-formulas",
  kind: "course",
  content: {
    intro: r`Les formules de Taylor comparent une fonction au polynôme qui a les mêmes dérivées qu'elle en un point. Elles diffèrent par ce qu'elles disent de l'écart, le **reste** : une information locale (Young), une expression exacte (reste intégral), ou une majoration valable sur tout un segment (Lagrange). Dans toute la fiche, $I$ est un intervalle non réduit à un point et $a \in I$.`,
    definitions: [
      {
        term: "Polynôme de Taylor, reste",
        statement: r`Soit $f : I \to \mathbb{R}$ une fonction $n$ fois dérivable en $a$. Son **polynôme de Taylor d'ordre $n$ en $a$** est

$$T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k = f(a) + f'(a)(x - a) + \frac{f''(a)}{2}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

C'est l'unique polynôme $P$ de degré au plus $n$ tel que $P^{(k)}(a) = f^{(k)}(a)$ pour tout $k \le n$. Le **reste d'ordre $n$** est $R_n(x) = f(x) - T_n(x)$.`,
      },
      {
        term: r`Fonction $n$ fois dérivable en un point`,
        statement: r`Pour $n \ge 1$, $f$ est **$n$ fois dérivable en $a$** si elle est $n - 1$ fois dérivable sur un voisinage de $a$ dans $I$ et si $f^{(n-1)}$ est dérivable en $a$. C'est moins exigeant que d'être de classe $\mathcal{C}^n$ sur $I$ : la formule de Taylor-Young ne demande rien de plus.`,
      },
    ],
    theorems: [
      {
        name: "Formule de Taylor avec reste intégral",
        statement: r`Soit $f$ de classe $\mathcal{C}^{n+1}$ sur $I$. Pour tous $a, x \in I$ :

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k + \int_a^x \frac{(x - t)^n}{n!} f^{(n+1)}(t)\, \mathrm{d}t.$$`,
        proofIdea: r`Récurrence sur $n$. Pour $n = 0$, c'est $f(x) = f(a) + \int_a^x f'(t)\, \mathrm{d}t$. Pour passer de $n - 1$ à $n$, intégrer par parties le reste $\int_a^x \frac{(x - t)^{n-1}}{(n-1)!} f^{(n)}(t)\, \mathrm{d}t$ en primitivant $\frac{(x - t)^{n-1}}{(n-1)!}$ en $-\frac{(x - t)^n}{n!}$ : le crochet donne le terme $\frac{f^{(n)}(a)}{n!}(x - a)^n$.`,
      },
      {
        name: "Égalité de Taylor-Lagrange",
        statement: r`Soit $a < b$ et $f$ de classe $\mathcal{C}^n$ sur $[a, b]$, $n + 1$ fois dérivable sur $]a, b[$. Il existe $c \in \, ]a, b[$ tel que

$$f(b) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (b - a)^k + \frac{f^{(n+1)}(c)}{(n+1)!} (b - a)^{n+1}.$$

Le résultat vaut aussi pour $b < a$, avec $c$ strictement entre $b$ et $a$. Pour $n = 0$, c'est le théorème des accroissements finis.`,
        proofIdea: r`Appliquer le théorème de Rolle sur $[a, b]$ à

$$\varphi(t) = f(b) - \sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!} (b - t)^k - A\, (b - t)^{n+1},$$

où la constante $A$ est choisie pour que $\varphi(a) = 0$ ; on a aussi $\varphi(b) = 0$. En dérivant, la somme se télescope : $\varphi'(t) = -\frac{f^{(n+1)}(t)}{n!}(b - t)^n + (n + 1) A\, (b - t)^n$. L'annulation de $\varphi'$ en $c$ donne $A = \frac{f^{(n+1)}(c)}{(n+1)!}$.`,
      },
      {
        name: "Inégalité de Taylor-Lagrange",
        statement: r`Soit $f$ de classe $\mathcal{C}^{n+1}$ sur $I$ et $a, x \in I$. Si $\left| f^{(n+1)}(t) \right| \le M$ pour tout $t$ du segment d'extrémités $a$ et $x$, alors

$$\left| f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k \right| \le M\, \frac{|x - a|^{n+1}}{(n+1)!}.$$`,
        proofIdea: r`Majorer le reste intégral : $\left| \int_a^x \frac{(x - t)^n}{n!} f^{(n+1)}(t)\, \mathrm{d}t \right| \le M \left| \int_a^x \frac{|x - t|^n}{n!}\, \mathrm{d}t \right| = M\, \frac{|x - a|^{n+1}}{(n+1)!}$. On peut aussi prendre la valeur absolue dans l'égalité de Taylor-Lagrange.`,
      },
      {
        name: "Formule de Taylor-Young",
        statement: r`Soit $n \ge 1$ et $f$ une fonction $n$ fois dérivable en $a$. Alors, quand $x \to a$ :

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!} (x - a)^k + o\big((x - a)^n\big),$$

ce qui signifie : $\dfrac{R_n(x)}{(x - a)^n} \to 0$ quand $x \to a$. C'est un énoncé **local** : il ne dit rien de $R_n(x)$ pour un $x$ donné.`,
        proofIdea: r`Récurrence sur $n$. Pour $n = 1$, c'est la définition de la dérivabilité en $a$. Ensuite, $R_n$ est dérivable près de $a$ et $R_n'$ est le reste d'ordre $n - 1$ de $f'$ : par hypothèse de récurrence, $|R_n'(t)| \le \varepsilon\, |t - a|^{n-1}$ pour $t$ assez proche de $a$. Comme $R_n(a) = 0$, les accroissements finis donnent $R_n(x) = R_n'(c_x)(x - a)$ avec $c_x$ entre $a$ et $x$, d'où $|R_n(x)| \le \varepsilon\, |x - a|^n$.`,
      },
    ],
    examples: [
      {
        statement: r`Pour tout réel $x$ : $\displaystyle e^x = \lim_{n \to +\infty} \sum_{k=0}^{n} \frac{x^k}{k!}$.`,
        explanation: r`Toutes les dérivées de $\exp$ valent $\exp$, et $\exp^{(k)}(0) = 1$. Sur le segment d'extrémités $0$ et $x$, $\left| \exp^{(n+1)}(t) \right| = e^t \le e^{|x|}$. L'inégalité de Taylor-Lagrange en $a = 0$ donne

$$\left| e^x - \sum_{k=0}^{n} \frac{x^k}{k!} \right| \le e^{|x|}\, \frac{|x|^{n+1}}{(n+1)!},$$

et le majorant tend vers $0$ quand $n \to +\infty$, à $x$ fixé. Ici la majoration est globale : c'est elle, et non Taylor-Young, qui permet de faire tendre $n$ vers l'infini.`,
      },
      {
        statement: r`Position d'une courbe par rapport à ses tangentes quand $f'' \ge 0$.`,
        explanation: r`Soit $f$ deux fois dérivable sur $I$ avec $f'' \ge 0$, et $a, x \in I$ distincts. L'égalité de Taylor-Lagrange à l'ordre $n = 1$ donne un $c$ entre $a$ et $x$ tel que

$$f(x) = f(a) + f'(a)(x - a) + \frac{f''(c)}{2}(x - a)^2 \ge f(a) + f'(a)(x - a).$$

La courbe est au-dessus de chacune de ses tangentes, sur tout l'intervalle.`,
      },
      {
        statement: r`Un polynôme de Taylor peut ne rien dire de la fonction loin de $a$.`,
        explanation: r`Soit $f(x) = e^{-1/x^2}$ pour $x \ne 0$ et $f(0) = 0$. On montre par récurrence que $f$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ et que $f^{(k)}(0) = 0$ pour tout $k$ : tous ses polynômes de Taylor en $0$ sont nuls, alors que $f(x) > 0$ pour tout $x \ne 0$. Taylor-Young affirme seulement que $f(x) = o(x^n)$ en $0$ pour tout $n$ ; ici $R_n = f$, quel que soit $n$.`,
      },
    ],
  },
};

export const TAYLOR_FORMULAS_METHOD: HandwrittenSheet = {
  notion: "taylor-formulas",
  kind: "method",
  content: {
    goal: r`Encadrer une fonction par des polynômes sur tout un intervalle, ou calculer une valeur approchée avec une erreur garantie, grâce à la formule de Taylor-Lagrange.`,
    whenToUse: r`On demande une inégalité du type $P(x) \le f(x) \le Q(x)$ avec $P$, $Q$ polynomiaux, valable pour tous les $x$ d'un intervalle ; une valeur approchée à une précision donnée ; ou la convergence, à $x$ fixé, des polynômes de Taylor vers $f(x)$. Pour une limite ou un équivalent quand $x \to a$, c'est Taylor-Young qu'il faut.`,
    steps: [
      {
        title: "Choisir la formule",
        detail: r`Question locale ($x \to a$) : Taylor-Young. Majoration de l'erreur pour un $x$ donné ou sur un intervalle : inégalité de Taylor-Lagrange. Signe du reste : égalité de Taylor-Lagrange ou reste intégral, qui donnent une expression du reste.`,
      },
      {
        title: r`Fixer le point $a$ et l'ordre $n$`,
        detail: r`Prendre pour $a$ un point où les dérivées sont simples (souvent $0$). L'ordre $n$ se lit sur l'énoncé : le polynôme annoncé est $T_n$, et le reste fait intervenir $f^{(n+1)}$ et $(x - a)^{n+1}$. Calculer $f^{(k)}(a)$ pour $k \le n$ et l'expression de $f^{(n+1)}$.`,
      },
      {
        title: r`Contrôler $f^{(n+1)}$ sur tout le segment`,
        detail: r`Vérifier la régularité ($\mathcal{C}^{n+1}$ sur l'intervalle), puis encadrer $f^{(n+1)}(t)$ pour **tous** les $t$ entre $a$ et $x$ : une borne $M$ de sa valeur absolue pour une majoration, son signe pour un encadrement.`,
      },
      {
        title: "Écrire la formule et conclure",
        detail: r`Reporter dans $f(x) = T_n(x) + \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$. Le signe du reste est celui de $f^{(n+1)}(c)\,(x - a)^{n+1}$ : attention à la parité de $n + 1$ quand $x < a$. Pour une valeur approchée, choisir $n$ tel que $M\, \frac{|x - a|^{n+1}}{(n+1)!}$ soit inférieur à la précision voulue.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Tirer de Taylor-Young une information en un point précis ou sur tout un intervalle : le $o\big((x - a)^n\big)$ ne contient aucune majoration explicite.`,
        counterexample: r`$\sin x = x + o(x)$ en $0$ ne permet pas d'approcher $\sin \pi$ par $\pi$ : $\sin \pi = 0$.`,
      },
      {
        statement: r`Majorer $f^{(n+1)}$ par sa valeur en $a$ au lieu de la majorer sur tout le segment d'extrémités $a$ et $x$.`,
        counterexample: r`Pour $f(x) = \frac{1}{1 - x}$, $a = 0$ et $n = 0$ : $f'(0) = 1$ suggérerait $|f(x) - 1| \le |x|$. Or en $x = \frac{1}{2}$, $f(x) - 1 = 1 > \frac{1}{2}$. Sur $\left[0, \frac{1}{2}\right]$, $f'(t) = \frac{1}{(1 - t)^2}$ monte jusqu'à $4$ : la bonne majoration est $|f(x) - 1| \le 4\,|x|$.`,
      },
      {
        statement: r`Traiter le point $c$ de l'égalité de Taylor-Lagrange comme une constante : il dépend de $a$, de $x$ et de $n$, et on ne connaît de lui que l'intervalle où il se trouve.`,
      },
    ],
    workedExample: {
      statement: r`1. Montrer que, pour tout $x \ge 0$ : $\displaystyle x - \frac{x^2}{2} \le \ln(1 + x) \le x - \frac{x^2}{2} + \frac{x^3}{3}$.
2. En déduire une valeur approchée de $\ln(1{,}1)$ et majorer l'erreur commise.`,
      solution: r`**1.** Posons $f(x) = \ln(1 + x)$, de classe $\mathcal{C}^\infty$ sur $]-1, +\infty[$. On calcule

$$f'(x) = \frac{1}{1 + x}, \qquad f''(x) = -\frac{1}{(1 + x)^2}, \qquad f'''(x) = \frac{2}{(1 + x)^3},$$

donc $f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$ : le polynôme de Taylor d'ordre $2$ en $0$ est $x - \frac{x^2}{2}$.

Pour $x = 0$, les trois membres sont nuls. Soit $x > 0$. L'égalité de Taylor-Lagrange à l'ordre $n = 2$ sur $[0, x]$ donne $c \in \, ]0, x[$ tel que

$$\ln(1 + x) = x - \frac{x^2}{2} + \frac{f'''(c)}{3!}\, x^3 = x - \frac{x^2}{2} + \frac{x^3}{3\,(1 + c)^3}.$$

Comme $c > 0$, on a $0 < \frac{1}{(1 + c)^3} < 1$, donc le reste vérifie $0 < \frac{x^3}{3(1 + c)^3} < \frac{x^3}{3}$. D'où l'encadrement (strict pour $x > 0$).

**2.** Avec $x = 0{,}1$ : $x - \frac{x^2}{2} = 0{,}1 - 0{,}005 = 0{,}095$ et $\frac{x^3}{3} = \frac{0{,}001}{3} < 0{,}00034$. Donc

$$0{,}095 \le \ln(1{,}1) \le 0{,}09534.$$

Ainsi $0{,}095$ est une valeur approchée par défaut de $\ln(1{,}1)$, avec une erreur inférieure à $3{,}4 \times 10^{-4}$. Le signe du reste, connu grâce à l'égalité de Lagrange, a donné le sens de l'approximation en plus de sa précision.`,
    },
  },
};

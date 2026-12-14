import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const GEOMETRIC_SERIES_COURSE: HandwrittenSheet = {
  notion: "geometric-series",
  kind: "course",
  content: {
    intro: r`La série géométrique $\sum q^n$ est la plus simple des séries : ses sommes partielles se calculent exactement, donc on connaît à la fois sa nature, sa somme et son reste. Elle sert de série de référence, et c'est elle qui se cache derrière les développements décimaux périodiques.`,
    definitions: [
      {
        term: "Série géométrique",
        statement: r`Soit $q \in \mathbb{C}$. La **série géométrique de raison $q$** est la série $\sum_{n \ge 0} q^n$ (avec la convention $q^0 = 1$). Plus généralement, on appelle ainsi toute série $\sum_{n \ge p} a\,q^n$ avec $a \neq 0$ : son terme général est une suite géométrique de raison $q$, c'est-à-dire que $u_{n+1} = q\,u_n$ pour tout $n$.`,
      },
      {
        term: "Convergence géométrique",
        statement: r`On dit qu'une suite $(x_n)$ converge **géométriquement** vers $\ell$ s'il existe $C \ge 0$ et $k \in [0, 1[$ tels que $|x_n - \ell| \le C k^n$ pour tout $n$. La majoration de l'erreur est multipliée par $k$ à chaque rang : c'est une convergence rapide.`,
      },
    ],
    theorems: [
      {
        name: "Sommes partielles",
        statement: r`Pour tout $q \in \mathbb{C}$ et tout $n \in \mathbb{N}$ :
$$\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q} \quad \text{si } q \neq 1, \qquad \sum_{k=0}^{n} q^k = n + 1 \quad \text{si } q = 1.$$`,
        proofIdea: r`En développant, $(1 - q)\sum_{k=0}^{n} q^k = \sum_{k=0}^{n} q^k - \sum_{k=1}^{n+1} q^k = 1 - q^{n+1}$ : tous les termes intermédiaires se simplifient. On divise par $1 - q \neq 0$.`,
      },
      {
        name: "Nature et somme",
        statement: r`La série $\sum q^n$ converge si et seulement si $|q| < 1$, et alors
$$\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q}.$$
Si $|q| \ge 1$, elle diverge grossièrement.`,
        proofIdea: r`Si $|q| < 1$, alors $|q^{n+1}| = |q|^{n+1} \to 0$, et la formule des sommes partielles donne $S_n \to \frac{1}{1 - q}$. Si $|q| \ge 1$, alors $|q^n| = |q|^n \ge 1$ : le terme général ne tend pas vers $0$.`,
      },
      {
        name: "Somme à partir d'un rang, reste",
        statement: r`Pour $|q| < 1$, $a \in \mathbb{C}$ et $p \in \mathbb{N}$ :
$$\sum_{n=p}^{+\infty} a\,q^n = \frac{a\,q^p}{1 - q}.$$
À retenir : « premier terme divisé par $1$ moins la raison ».
En particulier, le reste de $\sum q^n$ est $R_n = \frac{q^{n+1}}{1 - q}$ : les sommes partielles convergent géométriquement vers la somme.`,
        proofIdea: r`On factorise le premier terme : $\sum_{n=p}^{N} a\,q^n = a\,q^p \sum_{k=0}^{N-p} q^k$, et on fait tendre $N$ vers $+\infty$.`,
      },
      {
        name: "Série géométrique dérivée",
        statement: r`Pour $|q| < 1$, la série $\sum_{n \ge 1} n\,q^{n-1}$ converge et
$$\sum_{n=1}^{+\infty} n\,q^{n-1} = \frac{1}{(1 - q)^2}.$$`,
        proofIdea: r`Même simplification que pour les sommes partielles : $(1 - q)\sum_{k=1}^{n} k\,q^{k-1} = \sum_{k=0}^{n-1} q^k - n\,q^n$. Quand $n \to +\infty$, la somme tend vers $\frac{1}{1 - q}$ et $n\,q^n \to 0$ par croissances comparées, car $|q| < 1$.`,
      },
    ],
    examples: [
      {
        statement: r`$0{,}999\ldots = 1$ et $0{,}121212\ldots = \frac{4}{33}$.`,
        explanation: r`Un développement décimal illimité est la somme d'une série. $0{,}999\ldots = \sum_{n \ge 1} \frac{9}{10^n}$ est géométrique de raison $\frac{1}{10}$ et de premier terme $\frac{9}{10}$ : sa somme vaut $\frac{9/10}{1 - 1/10} = 1$. De même, $0{,}1212\ldots = \sum_{n \ge 1} \frac{12}{100^n} = \frac{12/100}{1 - 1/100} = \frac{12}{99} = \frac{4}{33}$.`,
      },
      {
        statement: r`$\displaystyle \sum_{n=0}^{+\infty} \left(\frac{i}{2}\right)^n = \frac{4 + 2i}{5}$.`,
        explanation: r`La raison $q = \frac{i}{2}$ est de module $\frac{1}{2} < 1$ : la série converge et sa somme est $\frac{1}{1 - i/2} = \frac{2}{2 - i} = \frac{2(2 + i)}{5}$. En séparant parties réelle et imaginaire, on retrouve $1 - \frac{1}{4} + \frac{1}{16} - \cdots = \frac{4}{5}$ et $\frac{1}{2} - \frac{1}{8} + \frac{1}{32} - \cdots = \frac{2}{5}$.`,
      },
      {
        statement: r`$\displaystyle \sum_{n=1}^{+\infty} \frac{n}{2^n} = 2$.`,
        explanation: r`On écrit $\frac{n}{2^n} = \frac{1}{2} \cdot n \left(\frac{1}{2}\right)^{n-1}$ et on applique la formule de la série dérivée avec $q = \frac{1}{2}$ : la somme vaut $\frac{1}{2} \cdot \frac{1}{(1 - 1/2)^2} = 2$.`,
      },
    ],
  },
};

export const GEOMETRIC_SERIES_METHOD: HandwrittenSheet = {
  notion: "geometric-series",
  kind: "method",
  content: {
    goal: r`Reconnaître une série géométrique, déterminer sa nature (éventuellement selon un paramètre) et calculer sa somme ou son reste.`,
    whenToUse: r`L'indice $n$ n'apparaît qu'en exposant : termes en $q^n$, $\frac{a^n}{b^n}$, $e^{-nx}$, $x^{2n}$… ou, de façon équivalente, le quotient $\frac{u_{n+1}}{u_n}$ est une constante indépendante de $n$.`,
    steps: [
      {
        title: "Mettre le terme général sous la forme $a\,q^n$",
        detail: r`Regrouper toutes les puissances d'exposant $n$ : par exemple $\frac{3^{n+1}}{2^{2n}} = 3\left(\frac{3}{4}\right)^n$, de raison $\frac{3}{4}$. Vérifier que $a$ et $q$ ne dépendent pas de $n$.`,
      },
      {
        title: "Comparer $|q|$ à $1$",
        detail: r`La série converge si et seulement si $|q| < 1$ (module si $q$ est complexe, valeur absolue si $q$ est réel). Si $q$ dépend d'un paramètre, résoudre l'inéquation $|q| < 1$ : elle donne exactement l'ensemble des valeurs pour lesquelles la série converge.`,
      },
      {
        title: "Calculer la somme en respectant le premier indice",
        detail: r`$\sum_{n=p}^{+\infty} a\,q^n = \frac{a\,q^p}{1 - q}$ : premier terme divisé par $1$ moins la raison. La formule $\frac{1}{1 - q}$ ne vaut que pour une somme commençant à $n = 0$ avec $a = 1$.`,
      },
      {
        title: "Combiner et estimer",
        detail: r`Une combinaison linéaire de séries géométriques convergentes se somme terme à terme. Pour une valeur approchée, le reste est connu exactement : $\sum_{n=N+1}^{+\infty} a\,q^n = \frac{a\,q^{N+1}}{1 - q}$ ; on résout $\left|\frac{a\,q^{N+1}}{1 - q}\right| \le \varepsilon$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Appliquer la formule $\frac{1}{1 - q}$ sans avoir vérifié que $|q| < 1$.`,
        counterexample: r`Pour $q = 2$, la formule donnerait $1 + 2 + 4 + 8 + \cdots = \frac{1}{1 - 2} = -1$ : absurde pour une somme de termes positifs. La série diverge, et la formule n'a de sens que pour $|q| < 1$.`,
      },
      {
        statement: r`Oublier que la somme ne commence pas à $n = 0$.`,
        counterexample: r`$\sum_{n=1}^{+\infty} \frac{1}{2^n} = \frac{1/2}{1 - 1/2} = 1$, et non $\frac{1}{1 - 1/2} = 2$ : le terme d'indice $0$, qui vaut $1$, n'est pas dans la somme.`,
      },
      {
        statement: r`Croire que la série converge au bord, quand $|q| = 1$.`,
        counterexample: r`Pour $q = -1$, les sommes partielles valent alternativement $1$ et $0$ : elles sont bornées, mais la série diverge. Plus généralement, si $|q| = 1$, le terme général est de module $1$ et ne tend pas vers $0$.`,
      },
    ],
    workedExample: {
      statement: r`Pour $x \in \mathbb{R} \setminus \{-1\}$, on pose $u_n = \left(\dfrac{x - 1}{x + 1}\right)^n$.

1. Pour quelles valeurs de $x$ la série $\sum_{n \ge 1} u_n$ converge-t-elle ? Calculer alors sa somme.
2. Pour $x = 3$, combien de termes faut-il additionner pour approcher la somme à $10^{-3}$ près ?`,
      solution: r`**1.** La série est géométrique de raison $q = \frac{x - 1}{x + 1}$, qui ne dépend pas de $n$. Elle converge si et seulement si $|q| < 1$, c'est-à-dire $|x - 1| < |x + 1|$. Les deux membres étant positifs, cela équivaut à $(x - 1)^2 < (x + 1)^2$, soit $-2x < 2x$, soit $x > 0$.

La série converge donc si et seulement si $x > 0$. Pour $x \le 0$ (et $x \neq -1$), $|q| \ge 1$ et elle diverge grossièrement.

Pour $x > 0$, la somme commence à $n = 1$ : le premier terme est $q$. Comme $1 - q = \frac{(x + 1) - (x - 1)}{x + 1} = \frac{2}{x + 1}$,
$$\sum_{n=1}^{+\infty} u_n = \frac{q}{1 - q} = \frac{x - 1}{x + 1} \cdot \frac{x + 1}{2} = \frac{x - 1}{2}.$$

Contrôle : pour $x = 1$, tous les termes sont nuls et la formule donne bien $0$.

**2.** Pour $x = 3$, $q = \frac{1}{2}$ et la somme vaut $1$. Le reste après $N$ termes est
$$R_N = \sum_{n=N+1}^{+\infty} \frac{1}{2^n} = \frac{1/2^{N+1}}{1 - 1/2} = \frac{1}{2^N}.$$
On veut $\frac{1}{2^N} \le 10^{-3}$, soit $2^N \ge 1000$. Comme $2^9 = 512$ et $2^{10} = 1024$, il faut et il suffit de prendre $N \ge 10$ : dix termes suffisent.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const RIEMANN_ZETA_COURSE: HandwrittenSheet = {
  notion: "riemann-zeta",
  kind: "course",
  content: {
    intro: String.raw`La fonction zêta prolonge au plan complexe la somme des séries de Riemann : $\zeta(s) = \sum_{n \ge 1} n^{-s}$. Son produit eulérien la relie aux nombres premiers, et son prolongement méromorphe à $\mathbb{C}$ (pôle en $1$, zéros) gouverne leur répartition.`,
    definitions: [
      {
        term: "Fonction zêta de Riemann",
        statement: String.raw`Pour $s \in \mathbb{C}$ et $n \ge 1$, on pose $n^{-s} = e^{-s \ln n}$, de sorte que $|n^{-s}| = n^{-\operatorname{Re}(s)}$. Pour $\operatorname{Re}(s) > 1$, la série $\sum n^{-s}$ converge absolument et l'on définit
$$\zeta(s) = \sum_{n=1}^{+\infty} \frac{1}{n^s}.$$`,
      },
      {
        term: String.raw`Fonction zêta complétée $\xi$`,
        statement: String.raw`Avec $\Gamma$ la fonction gamma d'Euler, on pose, pour $\operatorname{Re}(s) > 1$,
$$\xi(s) = \pi^{-s/2}\, \Gamma\!\left(\frac{s}{2}\right) \zeta(s).$$
C'est sous cette forme que la symétrie $s \leftrightarrow 1 - s$ de $\zeta$ s'exprime le plus simplement.`,
      },
      {
        term: "Zéros triviaux, bande critique",
        statement: String.raw`Une fois $\zeta$ prolongée à $\mathbb{C} \setminus \{1\}$ (voir les théorèmes), elle s'annule en les entiers pairs strictement négatifs $-2, -4, -6, \dots$ : ce sont les **zéros triviaux**. Tous les autres zéros sont dans la **bande critique** $0 < \operatorname{Re}(s) < 1$ : il n'y en a pas pour $\operatorname{Re}(s) > 1$ (produit eulérien), les seuls zéros de partie réelle $< 0$ sont les zéros triviaux (équation fonctionnelle), et l'absence de zéro sur les droites $\operatorname{Re}(s) = 1$ et $\operatorname{Re}(s) = 0$, admise ici, est un théorème de Hadamard et de La Vallée Poussin. L'**hypothèse de Riemann**, toujours ouverte, affirme qu'ils sont tous sur la droite $\operatorname{Re}(s) = \frac{1}{2}$.`,
      },
    ],
    theorems: [
      {
        name: String.raw`Holomorphie sur $\operatorname{Re}(s) > 1$`,
        statement: String.raw`La fonction $\zeta$ est holomorphe sur le demi-plan $\{\operatorname{Re}(s) > 1\}$, et ses dérivées s'obtiennent terme à terme : pour tout $k \in \mathbb{N}$,
$$\zeta^{(k)}(s) = \sum_{n=1}^{+\infty} \frac{(-\ln n)^k}{n^s}.$$`,
        proofIdea: String.raw`Chaque $s \mapsto n^{-s}$ est entière. Sur le demi-plan fermé $\{\operatorname{Re}(s) \ge a\}$ avec $a > 1$, $|n^{-s}| \le n^{-a}$, terme général d'une série de Riemann convergente : la série converge normalement sur tout compact du demi-plan ouvert. Une limite uniforme sur tout compact de fonctions holomorphes est holomorphe, et l'on peut dériver terme à terme (théorème de Weierstrass).`,
      },
      {
        name: "Produit eulérien",
        statement: String.raw`Pour $\operatorname{Re}(s) > 1$, en notant $\mathcal{P}$ l'ensemble des nombres premiers,
$$\zeta(s) = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} = \lim_{N \to +\infty} \prod_{p \le N} \frac{1}{1 - p^{-s}}.$$
En particulier, $\zeta(s) \neq 0$ pour $\operatorname{Re}(s) > 1$.`,
        proofIdea: String.raw`Posons $\sigma = \operatorname{Re}(s)$. Chaque facteur est la somme d'une série géométrique absolument convergente $\sum_{k \ge 0} p^{-ks}$. Le produit de ces séries pour $p \le N$ est, par unicité de la décomposition en facteurs premiers, la somme des $n^{-s}$ sur les entiers $n$ dont tous les facteurs premiers sont $\le N$. Il contient tous les $n \le N$, donc diffère de $\zeta(s)$ d'au plus $\sum_{n > N} n^{-\sigma}$, reste d'une série convergente. De même, $\zeta(s) \prod_{p \le N} (1 - p^{-s})$ est la somme des $n^{-s}$ sur les $n$ sans facteur premier $\le N$ : elle vaut $1$ plus un terme de module $\le \sum_{n > N} n^{-\sigma} < 1$ pour $N$ assez grand, donc $\zeta(s) \neq 0$.`,
      },
      {
        name: String.raw`Divergence de $\sum 1/p$ (Euler)`,
        statement: String.raw`La série $\sum_{p \in \mathcal{P}} \frac{1}{p}$ diverge. En particulier, il existe une infinité de nombres premiers.`,
        proofIdea: String.raw`Pour $s > 1$ réel, le produit eulérien donne $\ln \zeta(s) = -\sum_p \ln(1 - p^{-s})$. Comme $-\ln(1 - x) \le x + x^2$ pour $0 \le x \le \frac{1}{2}$, on obtient $\ln \zeta(s) \le \sum_p p^{-s} + \sum_p p^{-2s} \le \sum_p p^{-s} + \zeta(2)$. Si $\sum 1/p$ convergeait, le membre de droite serait borné sur $]1, 2]$ ; or $\zeta(s) \ge \int_1^{+\infty} t^{-s}\, \mathrm{d}t = \frac{1}{s - 1} \to +\infty$ quand $s \to 1^+$.`,
      },
      {
        name: String.raw`Prolongement à $\operatorname{Re}(s) > 0$, pôle en $1$`,
        statement: String.raw`En notant $\{t\} = t - \lfloor t \rfloor$ la partie fractionnaire, on a pour $\operatorname{Re}(s) > 1$
$$\zeta(s) = \frac{s}{s - 1} - s \int_1^{+\infty} \frac{\{t\}}{t^{s+1}}\, \mathrm{d}t.$$
Le membre de droite est holomorphe sur $\{\operatorname{Re}(s) > 0\} \setminus \{1\}$ : $\zeta$ se prolonge en une fonction méromorphe sur $\{\operatorname{Re}(s) > 0\}$, dont le seul pôle est $s = 1$, simple, de résidu $1$.`,
        proofIdea: String.raw`On écrit $n^{-s} = s \int_n^{+\infty} t^{-s-1}\, \mathrm{d}t$ et l'on somme sur $n$ : le réel $t$ est compté $\lfloor t \rfloor$ fois, d'où $\zeta(s) = s \int_1^{+\infty} \lfloor t \rfloor\, t^{-s-1}\, \mathrm{d}t$. On remplace $\lfloor t \rfloor$ par $t - \{t\}$ et $s \int_1^{+\infty} t^{-s}\, \mathrm{d}t = \frac{s}{s-1} = 1 + \frac{1}{s-1}$. L'intégrale restante est dominée par $\int_1^{+\infty} t^{-a-1}\, \mathrm{d}t$ sur $\{\operatorname{Re}(s) \ge a\}$, $a > 0$ : elle est holomorphe sur $\{\operatorname{Re}(s) > 0\}$ par holomorphie sous le signe intégrale.`,
      },
      {
        name: String.raw`Prolongement à $\mathbb{C}$ et équation fonctionnelle`,
        statement: String.raw`La fonction $\zeta$ se prolonge en une fonction holomorphe sur $\mathbb{C} \setminus \{1\}$. La fonction $\xi$ se prolonge en une fonction méromorphe sur $\mathbb{C}$, dont les seuls pôles sont $0$ et $1$ (simples), et pour tout $s \in \mathbb{C} \setminus \{0, 1\}$,
$$\xi(s) = \xi(1 - s), \qquad \text{c'est-à-dire} \qquad \pi^{-s/2}\, \Gamma\!\left(\frac{s}{2}\right) \zeta(s) = \pi^{-(1-s)/2}\, \Gamma\!\left(\frac{1-s}{2}\right) \zeta(1 - s).$$`,
        proofIdea: String.raw`Pour $\operatorname{Re}(s) > 1$, le changement de variable $u = \pi n^2 x$ dans $\Gamma(s/2)$ puis la sommation sur $n$ donnent $\xi(s) = \int_0^{+\infty} \omega(x)\, x^{s/2 - 1}\, \mathrm{d}x$ avec $\omega(x) = \sum_{n \ge 1} e^{-\pi n^2 x}$. La formule sommatoire de Poisson appliquée à la gaussienne donne $1 + 2\omega(1/x) = \sqrt{x}\, (1 + 2\omega(x))$. On coupe l'intégrale en $1$ et l'on change $x$ en $1/x$ sur $]0, 1[$ :
$$\xi(s) = -\frac{1}{s} - \frac{1}{1 - s} + \int_1^{+\infty} \omega(x) \left( x^{s/2 - 1} + x^{-(s+1)/2} \right) \mathrm{d}x.$$
Comme $\omega$ décroît exponentiellement, l'intégrale est une fonction entière de $s$, et l'expression est invariante par $s \mapsto 1 - s$. Enfin $\zeta(s) = \pi^{s/2}\, \xi(s) / \Gamma(s/2)$, où $1/\Gamma$ est entière, de zéros $0, -1, -2, \dots$ : en $s = 0$, le zéro de $1/\Gamma(s/2)$ compense le pôle de $\xi$ ; en $s = -2k$ ($k \ge 1$), où $\xi(-2k) = \xi(1 + 2k)$ est fini, il donne un zéro trivial de $\zeta$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Valeurs aux entiers pairs : $\zeta(2) = \dfrac{\pi^2}{6}$ et $\zeta(4) = \dfrac{\pi^4}{90}$.`,
        explanation: String.raw`La formule de Parseval appliquée à la fonction $2\pi$-périodique égale à $x$ sur $]-\pi, \pi]$ donne $\zeta(2)$ ; avec $x^2$, on obtient $\zeta(4)$. Plus généralement, $\zeta(2k)$ est un multiple rationnel de $\pi^{2k}$ pour tout $k \ge 1$ (Euler). Rien de tel n'est connu aux entiers impairs : on sait par exemple que $\zeta(3)$ est irrationnel (Apéry), mais on ignore si $\zeta(5)$ l'est.`,
      },
      {
        statement: String.raw`Comportement en $1$ : pour $s > 1$ réel, $\dfrac{1}{s - 1} \le \zeta(s) \le 1 + \dfrac{1}{s - 1}$.`,
        explanation: String.raw`Comme $t \mapsto t^{-s}$ décroît, $\int_n^{n+1} t^{-s}\, \mathrm{d}t \le n^{-s}$ pour $n \ge 1$ et $n^{-s} \le \int_{n-1}^{n} t^{-s}\, \mathrm{d}t$ pour $n \ge 2$ ; on somme, avec $\int_1^{+\infty} t^{-s}\, \mathrm{d}t = \frac{1}{s-1}$. On retrouve $(s - 1)\zeta(s) \to 1$ quand $s \to 1^+$ : c'est le pôle simple de résidu $1$.`,
      },
      {
        statement: String.raw`Pour $\operatorname{Re}(s) > 1$, $\zeta(s)^2 = \displaystyle\sum_{n=1}^{+\infty} \frac{d(n)}{n^s}$, où $d(n)$ est le nombre de diviseurs positifs de $n$.`,
        explanation: String.raw`La famille $\big((ab)^{-s}\big)_{a, b \ge 1}$ est sommable, de somme $\zeta(s)^2$. En regroupant les couples selon la valeur $n = ab$, on trouve $n^{-s}$ multiplié par le nombre de couples $(a, b)$ tels que $ab = n$, c'est-à-dire $d(n)$. Les identités arithmétiques se lisent ainsi sur les séries, dans le demi-plan de convergence absolue.`,
      },
      {
        statement: String.raw`Cas limite : $\zeta(-1) = -\dfrac{1}{12}$, mais $1 + 2 + 3 + \cdots$ ne vaut pas $-\dfrac{1}{12}$.`,
        explanation: String.raw`L'équation fonctionnelle en $s = -1$ s'écrit $\pi^{1/2}\, \Gamma(-\frac{1}{2})\, \zeta(-1) = \pi^{-1}\, \Gamma(1)\, \zeta(2) = \frac{\pi}{6}$. Avec $\Gamma(-\frac{1}{2}) = -2\sqrt{\pi}$, on obtient $\zeta(-1) = \frac{\pi}{6} \cdot \frac{1}{-2\pi} = -\frac{1}{12}$. C'est une valeur du **prolongement** : la série $\sum n^{-s}$ diverge grossièrement en $s = -1$ (son terme général $n$ ne tend pas vers $0$), et elle ne définit $\zeta$ que pour $\operatorname{Re}(s) > 1$.`,
      },
    ],
  },
};

export const RIEMANN_ZETA_METHOD: HandwrittenSheet = {
  notion: "riemann-zeta",
  kind: "method",
  content: {
    goal: String.raw`Établir une identité ou une estimation sur $\zeta$ : d'abord dans le demi-plan $\operatorname{Re}(s) > 1$, où tout converge absolument, puis au-delà grâce à une expression qui se prolonge.`,
    whenToUse: String.raw`L'énoncé demande une formule faisant intervenir $\sum n^{-s}$ ou un produit sur les nombres premiers, le comportement de $\zeta$ près de $1$, ou une information (valeur, signe, zéro) en un point où la série ne converge plus.`,
    steps: [
      {
        title: String.raw`Se placer dans $\operatorname{Re}(s) > 1$`,
        detail: String.raw`Noter $\sigma = \operatorname{Re}(s)$ et utiliser $|n^{-s}| = n^{-\sigma}$. Pour $\sigma > 1$, les familles en jeu sont sommables : on peut regrouper les termes, permuter deux sommes, ou une somme et une intégrale (convergence dominée ou Fubini), et dériver terme à terme.`,
      },
      {
        title: "Traduire l'arithmétique",
        detail: String.raw`Un produit de deux séries $\sum a_n n^{-s}$ et $\sum b_n n^{-s}$ se regroupe selon la valeur du produit des indices : c'est $\sum c_n n^{-s}$ avec $c_n = \sum_{k \ell = n} a_k b_\ell$ ; une condition portant sur les facteurs premiers de $n$ se lit sur le produit eulérien, facteur par facteur. Par exemple, garder les seuls $n$ impairs revient à retirer le facteur $p = 2$ : $\sum_{n \text{ impair}} n^{-s} = (1 - 2^{-s})\, \zeta(s)$.`,
      },
      {
        title: "Comparer la série à une intégrale",
        detail: String.raw`Pour étudier $\zeta$ près de $1$ ou sortir du demi-plan, écrire $n^{-s} = s \int_n^{+\infty} t^{-s-1}\, \mathrm{d}t$ et sommer : on obtient $\zeta(s) = \frac{s}{s-1} - s \int_1^{+\infty} \{t\}\, t^{-s-1}\, \mathrm{d}t$, où la partie singulière $\frac{s}{s-1}$ est isolée et le reste converge pour $\operatorname{Re}(s) > 0$.`,
      },
      {
        title: "Prolonger, puis exploiter",
        detail: String.raw`Vérifier que la nouvelle expression est holomorphe sur un ouvert **connexe** plus grand (domination uniforme sur $\operatorname{Re}(s) \ge a$) : par le principe du prolongement analytique, elle y est égale à $\zeta$. Une identité entre fonctions holomorphes prouvée pour $\operatorname{Re}(s) > 1$ se propage de même. On lit alors sur l'expression le pôle, un signe, une limite.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Utiliser la série ou le produit eulérien hors du demi-plan $\operatorname{Re}(s) > 1$.`,
        counterexample: String.raw`$\zeta(0) = -\frac{1}{2}$ alors que $\sum_{n \ge 1} n^{0} = 1 + 1 + 1 + \cdots$ diverge. De même, $\zeta$ a des zéros dans la bande critique, ce qu'un produit eulérien convergent interdirait.`,
      },
      {
        statement: String.raw`Déduire $\zeta(s) \neq 0$ du seul fait que chaque facteur du produit eulérien est non nul.`,
        counterexample: String.raw`$\prod_{n=2}^{N} \left(1 - \frac{1}{n}\right) = \frac{1}{N} \to 0$ : un produit infini de facteurs non nuls peut tendre vers $0$. Il faut l'argument quantitatif : $\zeta(s) \prod_{p \le N} (1 - p^{-s})$ est proche de $1$ pour $N$ grand.`,
      },
      {
        statement: String.raw`Majorer $|n^{-s}|$ par $n^{-|s|}$ : le module ne dépend que de la partie réelle.`,
        counterexample: String.raw`Pour $s = 1 + 100\,i$, $|n^{-s}| = \frac{1}{n}$ et non $n^{-|s|}$ : la série $\sum |n^{-s}|$ diverge, bien que $|s| > 100$.`,
      },
    ],
    workedExample: {
      statement: String.raw`On note $\{t\} = t - \lfloor t \rfloor$ et $\gamma = \lim_{N \to +\infty} \left( \sum_{n=1}^{N} \frac{1}{n} - \ln N \right)$ la constante d'Euler.

1. Montrer que, pour $\operatorname{Re}(s) > 1$, $\zeta(s) = \dfrac{s}{s-1} - s\, I(s)$ avec $I(s) = \displaystyle\int_1^{+\infty} \frac{\{t\}}{t^{s+1}}\, \mathrm{d}t$.
2. En déduire que $\zeta$ se prolonge en une fonction holomorphe sur $\{\operatorname{Re}(s) > 0\} \setminus \{1\}$, et que $\zeta(s) < 0$ pour tout $s \in\, ]0, 1[$.
3. Montrer que $\zeta(s) - \dfrac{1}{s - 1} \to \gamma$ quand $s \to 1$.`,
      solution: String.raw`**1.** Soit $s$ avec $\sigma = \operatorname{Re}(s) > 1$. Pour $n \ge 1$, $t \mapsto -t^{-s}$ a pour dérivée $s\, t^{-s-1}$ et tend vers $0$ en $+\infty$, donc $n^{-s} = s \int_n^{+\infty} t^{-s-1}\, \mathrm{d}t$. Pour $N \ge 1$, un réel $t \ge 1$ appartient à $[n, +\infty[$ pour exactement $\min(\lfloor t \rfloor, N)$ entiers $n \in \{1, \dots, N\}$, d'où
$$\sum_{n=1}^{N} \frac{1}{n^s} = s \int_1^{+\infty} \min(\lfloor t \rfloor, N)\, t^{-s-1}\, \mathrm{d}t.$$
L'intégrande est dominé en module par $t \cdot t^{-\sigma - 1} = t^{-\sigma}$, intégrable sur $[1, +\infty[$ car $\sigma > 1$. Par convergence dominée, quand $N \to +\infty$, $\zeta(s) = s \int_1^{+\infty} \lfloor t \rfloor\, t^{-s-1}\, \mathrm{d}t$. On écrit $\lfloor t \rfloor = t - \{t\}$ ; les deux intégrales convergent et $s \int_1^{+\infty} t^{-s}\, \mathrm{d}t = \frac{s}{s-1}$. Donc $\zeta(s) = \frac{s}{s-1} - s\, I(s)$.

**2.** Pour tout $t \ge 1$, $s \mapsto \{t\}\, t^{-s-1}$ est entière, et pour $\operatorname{Re}(s) \ge a > 0$, $|\{t\}\, t^{-s-1}| \le t^{-a-1}$, intégrable sur $[1, +\infty[$. Par holomorphie sous le signe intégrale, $I$ est holomorphe sur $\{\operatorname{Re}(s) > a\}$ pour tout $a > 0$, donc sur $\{\operatorname{Re}(s) > 0\}$. La fonction $F(s) = \frac{s}{s-1} - s\, I(s)$ est alors holomorphe sur l'ouvert connexe $\{\operatorname{Re}(s) > 0\} \setminus \{1\}$ et coïncide avec $\zeta$ sur $\{\operatorname{Re}(s) > 1\}$ : c'est le prolongement de $\zeta$, unique par le principe du prolongement analytique.

Pour $s \in\, ]0, 1[$ : $\frac{s}{s-1} < 0$, et $I(s) \ge 0$ car l'intégrande est positif, donc $-s\, I(s) \le 0$. Ainsi $\zeta(s) = \frac{s}{s-1} - s\, I(s) < 0$.

**3.** Comme $\frac{s}{s-1} = 1 + \frac{1}{s-1}$, on a $\zeta(s) - \frac{1}{s-1} = 1 - s\, I(s)$, qui tend vers $1 - I(1)$ quand $s \to 1$ par continuité de $I$. Calculons $I(1)$. Pour $N \ge 2$,
$$\int_1^{N} \frac{\{t\}}{t^2}\, \mathrm{d}t = \sum_{n=1}^{N-1} \int_n^{n+1} \frac{t - n}{t^2}\, \mathrm{d}t = \sum_{n=1}^{N-1} \left( \ln\frac{n+1}{n} - n \left( \frac{1}{n} - \frac{1}{n+1} \right) \right) = \ln N - \sum_{n=1}^{N-1} \frac{1}{n+1}.$$
Or $\sum_{n=1}^{N-1} \frac{1}{n+1} = \sum_{n=1}^{N} \frac{1}{n} - 1$, donc $\int_1^{N} \frac{\{t\}}{t^2}\, \mathrm{d}t = 1 - \left( \sum_{n=1}^{N} \frac{1}{n} - \ln N \right) \to 1 - \gamma$. Ainsi $I(1) = 1 - \gamma$ et
$$\lim_{s \to 1} \left( \zeta(s) - \frac{1}{s-1} \right) = 1 - (1 - \gamma) = \gamma.$$`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const MONOTONE_SEQUENCES_COURSE: HandwrittenSheet = {
  notion: "monotone-sequences",
  kind: "course",
  content: {
    intro: r`Pour une suite monotone, la question de la convergence devient simple : elle converge si et seulement si elle est bornée. C'est le premier théorème qui prouve qu'une limite existe **sans la connaître d'avance**, et il vient directement de la propriété de la borne supérieure. Les suites adjacentes en sont l'application la plus utile : elles encadrent leur limite commune.`,
    definitions: [
      {
        term: "Suite monotone",
        statement: r`$(u_n)$ est **croissante** si $u_{n+1} \ge u_n$ pour tout $n$, **décroissante** si $u_{n+1} \le u_n$ pour tout $n$, **monotone** si elle est croissante ou décroissante. Elle est **strictement** croissante ou décroissante si les inégalités sont strictes. Par récurrence, une suite croissante vérifie $u_p \le u_q$ dès que $p \le q$.`,
      },
      {
        term: "Suites adjacentes",
        statement: r`Deux suites $(u_n)$ et $(v_n)$ sont **adjacentes** si l'une est croissante, l'autre décroissante, et si $v_n - u_n \to 0$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de la limite monotone",
        statement: r`Soit $(u_n)$ une suite **croissante**.

- Si elle est majorée, elle converge, et $\lim u_n = \sup \{u_n : n \in \mathbb{N}\}$. En particulier $u_n \le \lim u_n$ pour tout $n$.
- Si elle n'est pas majorée, elle tend vers $+\infty$.

De même, une suite décroissante converge vers $\inf \{u_n : n \in \mathbb{N}\}$ si elle est minorée, et tend vers $-\infty$ sinon. Une suite monotone a donc toujours une limite, finie ou infinie.`,
        proofIdea: r`Cas majoré : l'ensemble des termes est non vide et majoré, il a une borne supérieure $\ell$. Soit $\varepsilon > 0$ : $\ell - \varepsilon$ n'est pas un majorant, donc il existe $N$ tel que $u_N > \ell - \varepsilon$. Par croissance, pour tout $n \ge N$ : $\ell - \varepsilon < u_N \le u_n \le \ell$. Cas non majoré : pour tout $A$, il existe $N$ tel que $u_N > A$, et par croissance $u_n > A$ pour tout $n \ge N$.`,
      },
      {
        name: "Théorème des suites adjacentes",
        statement: r`Si $(u_n)$ est croissante, $(v_n)$ décroissante et $v_n - u_n \to 0$, alors les deux suites convergent vers la même limite $\ell$, et pour tout $n$ :

$$u_n \le \ell \le v_n.$$`,
        proofIdea: r`La suite $(v_n - u_n)$ est décroissante et tend vers $0$, donc elle est positive : $u_n \le v_n$ pour tout $n$. Alors $u_n \le v_n \le v_0$ : $(u_n)$ est croissante et majorée, donc converge ; de même $(v_n)$ est décroissante et minorée par $u_0$. La différence des limites est $\lim (v_n - u_n) = 0$. L'encadrement vient du théorème de la limite monotone.`,
      },
      {
        name: "Théorème des segments emboîtés",
        statement: r`Soit $([a_n, b_n])$ une suite de segments telle que $[a_{n+1}, b_{n+1}] \subset [a_n, b_n]$ pour tout $n$ et $b_n - a_n \to 0$. Alors l'intersection de tous ces segments est réduite à un point.`,
        proofIdea: r`L'emboîtement dit que $(a_n)$ est croissante et $(b_n)$ décroissante : elles sont adjacentes, de limite commune $\ell$, et $a_n \le \ell \le b_n$ pour tout $n$. Un autre point $x$ de l'intersection vérifierait $|x - \ell| \le b_n - a_n$ pour tout $n$, donc $x = \ell$. C'est le principe de la dichotomie.`,
      },
    ],
    examples: [
      {
        statement: r`La suite $S_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^2}$ converge.`,
        explanation: r`Elle est croissante, car $S_{n+1} - S_n = \frac{1}{(n+1)^2} > 0$. Pour $k \ge 2$, $\frac{1}{k^2} \le \frac{1}{k(k-1)} = \frac{1}{k-1} - \frac{1}{k}$, et la somme se télescope : $S_n \le 1 + \left(1 - \frac{1}{n}\right) < 2$. Croissante et majorée, $(S_n)$ converge, vers une limite $\le 2$. Le théorème ne dit pas laquelle (c'est $\frac{\pi^2}{6}$, ce qui demande d'autres outils).`,
      },
      {
        statement: r`La suite $H_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k}$ tend vers $+\infty$.`,
        explanation: r`Elle est croissante. Entre les rangs $n + 1$ et $2n$ il y a $n$ termes, tous $\ge \frac{1}{2n}$ : $H_{2n} - H_n \ge \frac{1}{2}$. Par récurrence, $H_{2^k} \ge 1 + \frac{k}{2}$ pour tout $k$ : la suite n'est pas majorée. Étant croissante, elle tend vers $+\infty$.`,
      },
      {
        statement: r`Les suites $u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k!}$ et $v_n = u_n + \frac{1}{n \cdot n!}$ (pour $n \ge 1$) sont adjacentes.`,
        explanation: r`$(u_n)$ est strictement croissante et $v_n - u_n = \frac{1}{n \cdot n!} \to 0$. De plus

$$v_{n+1} - v_n = \frac{1}{(n+1)!} + \frac{1}{(n+1)(n+1)!} - \frac{1}{n \cdot n!} = \frac{n(n+1) + n - (n+1)^2}{n(n+1)(n+1)!} = \frac{-1}{n(n+1)(n+1)!} < 0,$$

donc $(v_n)$ est strictement décroissante. Leur limite commune est le nombre $e$, et $u_n < e < v_n$ pour tout $n \ge 1$ : avec $n = 3$, on obtient $\frac{8}{3} < e < \frac{49}{18}$, soit $2{,}666 < e < 2{,}723$.`,
      },
    ],
  },
};

export const MONOTONE_SEQUENCES_METHOD: HandwrittenSheet = {
  notion: "monotone-sequences",
  kind: "method",
  content: {
    goal: r`Étudier une suite définie par une récurrence $u_{n+1} = f(u_n)$ : prouver qu'elle est monotone et bornée, en déduire qu'elle converge, puis identifier sa limite.`,
    whenToUse: r`La suite est donnée par son premier terme et une relation $u_{n+1} = f(u_n)$, sans formule explicite pour $u_n$. Plus largement : chaque fois qu'on ne sait pas calculer $u_n$ mais qu'on peut comparer $u_{n+1}$ à $u_n$.`,
    steps: [
      {
        title: "Trouver un intervalle stable",
        detail: r`Chercher un intervalle $I$ contenant $u_0$ tel que $f(I) \subset I$. Par récurrence, $u_n \in I$ pour tout $n$ : la suite est bien définie, et bornée si $I$ l'est. Un tableau de variations de $f$ et le calcul de ses points fixes (solutions de $f(x) = x$) guident le choix de $I$.`,
      },
      {
        title: "Établir la monotonie",
        detail: r`Étudier le signe de $f(x) - x$ sur $I$ : s'il est positif, $u_{n+1} - u_n = f(u_n) - u_n \ge 0$ et la suite est croissante ; s'il est négatif, elle est décroissante. Variante : si $f$ est **croissante** sur $I$, la suite est monotone, et son sens est donné par le signe de $u_1 - u_0$ (par récurrence, $u_n \le u_{n+1}$ entraîne $f(u_n) \le f(u_{n+1})$).`,
      },
      {
        title: "Conclure à la convergence",
        detail: r`Croissante et majorée, ou décroissante et minorée : le théorème de la limite monotone donne l'existence d'une limite finie $\ell$. À ce stade on ne la connaît pas encore.`,
      },
      {
        title: "Identifier la limite",
        detail: r`Si $I$ est un intervalle fermé, $\ell \in I$ (passage à la limite dans des inégalités larges). Si $f$ est continue en $\ell$, on passe à la limite dans $u_{n+1} = f(u_n)$ : $\ell = f(\ell)$. On résout cette équation, puis on élimine les points fixes incompatibles avec ce qu'on sait : appartenance à $I$, et $\ell \ge u_0$ si la suite est croissante (ou $\ell \le u_0$ si elle est décroissante).`,
      },
    ],
    pitfalls: [
      {
        statement: r`Résoudre $\ell = f(\ell)$ et conclure, sans avoir prouvé que la suite converge.`,
        counterexample: r`Pour $u_0 = 2$ et $u_{n+1} = u_n^2$, l'équation $\ell = \ell^2$ donne $\ell \in \{0, 1\}$. Pourtant $u_n = 2^{2^n} \to +\infty$ : aucun des deux « candidats » n'est la limite.`,
      },
      {
        statement: r`Croire que la limite est le majorant qu'on a trouvé, ou qu'une inégalité stricte $u_n < M$ donne $\ell < M$.`,
        counterexample: r`$u_n = 1 - \frac{1}{n + 1}$ est croissante et majorée par $5$, mais sa limite est $1$. Et $u_n < 1$ pour tout $n$, alors que $\ell = 1$ : à la limite, on n'a que $\ell \le 1$.`,
      },
      {
        statement: r`Croire que si $f$ est décroissante, la suite $(u_n)$ est décroissante. Quand $f$ est décroissante, $u_{n+1} - u_n$ change de signe (au sens large) à chaque rang : la suite n'est en général pas monotone.`,
        counterexample: r`Avec $f(x) = 1 - x$, décroissante, et $u_0 = 0$ : la suite vaut $0, 1, 0, 1, \dots$ Elle n'est ni croissante ni décroissante, et elle diverge.`,
      },
    ],
    workedExample: {
      statement: r`Soit $f(x) = \dfrac{x^2 + 3}{4}$ et $(u_n)$ définie par $u_{n+1} = f(u_n)$.

1. On prend $u_0 = 0$. Montrer que $(u_n)$ converge et déterminer sa limite.

2. On prend $u_0 = 4$. Que devient la suite ?`,
      solution: r`**Préliminaires.** Pour tout réel $x$ :

$$f(x) - x = \frac{x^2 - 4x + 3}{4} = \frac{(x - 1)(x - 3)}{4}.$$

Les points fixes de $f$ sont $1$ et $3$ ; $f(x) - x \ge 0$ si $x \le 1$ ou $x \ge 3$, et $f(x) - x < 0$ si $1 < x < 3$.

**1.** *Intervalle stable.* Si $x \in [0, 1]$, alors $0 \le x^2 \le 1$, donc $\frac{3}{4} \le f(x) \le 1$ : $f([0, 1]) \subset [0, 1]$. Comme $u_0 = 0 \in [0, 1]$, par récurrence $u_n \in [0, 1]$ pour tout $n$.

*Monotonie.* Sur $[0, 1]$, $f(x) - x \ge 0$, donc $u_{n+1} - u_n = f(u_n) - u_n \ge 0$ : la suite est croissante.

*Convergence.* Croissante et majorée par $1$, $(u_n)$ converge vers un réel $\ell$, et $0 \le \ell \le 1$ par passage à la limite dans $0 \le u_n \le 1$.

*Limite.* Par opérations sur les limites, $u_{n+1} = \frac{u_n^2 + 3}{4} \to \frac{\ell^2 + 3}{4}$, et $u_{n+1} \to \ell$ : par unicité de la limite, $\ell = f(\ell)$, donc $\ell \in \{1, 3\}$. Comme $\ell \le 1$, on conclut $\ell = 1$.

**2.** *Intervalle stable.* Si $x > 3$, alors $f(x) > \frac{9 + 3}{4} = 3$. Comme $u_0 = 4 > 3$, on a $u_n > 3$ pour tout $n$.

*Monotonie.* Pour $x > 3$, $f(x) - x > 0$ : la suite est strictement croissante.

*Conclusion.* Si elle était majorée, elle convergerait vers un réel $\ell$ vérifiant $\ell = f(\ell)$, donc $\ell \in \{1, 3\}$, et aussi $\ell \ge u_0 = 4$ puisque la suite est croissante : c'est impossible. Elle n'est donc pas majorée et, étant croissante, $u_n \to +\infty$.

La même fonction $f$ donne donc deux comportements différents selon $u_0$ : l'équation $\ell = f(\ell)$ ne suffit jamais, c'est l'étude de la monotonie et des bornes qui décide.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const ABSOLUTE_CONVERGENCE_COURSE: HandwrittenSheet = {
  notion: "absolute-convergence",
  kind: "course",
  content: {
    intro: r`Quand les termes d'une série changent de signe ou sont complexes, les critères des séries à termes positifs ne s'appliquent plus directement. La convergence absolue y ramène : si la série des modules converge, la série converge. Et une série absolument convergente se manipule presque comme une somme finie : on peut en réordonner les termes et multiplier deux telles séries.`,
    definitions: [
      {
        term: "Convergence absolue",
        statement: r`Une série $\sum u_n$ à termes réels ou complexes **converge absolument** si la série à termes positifs $\sum |u_n|$ converge.`,
      },
      {
        term: "Semi-convergence",
        statement: r`Une série est **semi-convergente** si elle converge sans converger absolument : $\sum u_n$ converge mais $\sum |u_n|$ diverge.`,
      },
    ],
    theorems: [
      {
        name: "Critère de Cauchy pour les séries",
        statement: r`La série $\sum u_n$ converge si et seulement si
$$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall q > p \ge N,\quad \left|\sum_{k=p+1}^{q} u_k\right| \le \varepsilon.$$`,
        proofIdea: r`Puisque $\sum_{k=p+1}^{q} u_k = S_q - S_p$, cette condition dit exactement que la suite $(S_n)$ des sommes partielles est de Cauchy. Or, dans $\mathbb{R}$ ou $\mathbb{C}$, une suite converge si et seulement si elle est de Cauchy.`,
      },
      {
        name: "La convergence absolue entraîne la convergence",
        statement: r`Si $\sum u_n$ converge absolument, alors $\sum u_n$ converge, et
$$\left|\sum_{n=0}^{+\infty} u_n\right| \le \sum_{n=0}^{+\infty} |u_n|.$$
La réciproque est fausse : il existe des séries semi-convergentes.`,
        proofIdea: r`Par l'inégalité triangulaire, $\left|\sum_{k=p+1}^{q} u_k\right| \le \sum_{k=p+1}^{q} |u_k|$. La série $\sum |u_n|$ converge, donc vérifie le critère de Cauchy : $\sum u_n$ le vérifie aussi. L'inégalité entre les sommes s'obtient en passant à la limite dans $\left|\sum_{k=0}^{n} u_k\right| \le \sum_{k=0}^{n} |u_k|$.`,
      },
      {
        name: "Invariance par permutation des termes",
        statement: r`Si $\sum u_n$ converge absolument, alors pour toute bijection $\sigma : \mathbb{N} \to \mathbb{N}$, la série $\sum u_{\sigma(n)}$ converge absolument et a la même somme. C'est faux pour une série semi-convergente : en réordonnant ses termes, on peut changer sa somme, ou la faire diverger.`,
        proofIdea: r`Pour une série à termes positifs de somme $S$, toute somme partielle de la série réordonnée ne contient qu'un nombre fini de termes, donc est $\le S$ : la série réordonnée converge, de somme $\le S$, et l'inégalité inverse s'obtient en échangeant les rôles. Le cas réel s'en déduit en écrivant $u_n = u_n^+ - u_n^-$ avec $u_n^+ = \max(u_n, 0)$ et $u_n^- = \max(-u_n, 0)$, tous deux compris entre $0$ et $|u_n|$ ; le cas complexe en séparant parties réelle et imaginaire.`,
      },
      {
        name: "Produit de Cauchy",
        statement: r`Soit $\sum_{n \ge 0} a_n$ et $\sum_{n \ge 0} b_n$ deux séries absolument convergentes, et $c_n = \sum_{k=0}^{n} a_k b_{n-k}$. Alors $\sum c_n$ converge absolument et
$$\sum_{n=0}^{+\infty} c_n = \left(\sum_{n=0}^{+\infty} a_n\right)\left(\sum_{n=0}^{+\infty} b_n\right).$$`,
        proofIdea: r`Pour des termes positifs, en notant $A_N$, $B_N$, $C_N$ les sommes partielles, on a $C_N \le A_N B_N \le C_{2N}$ : les indices $(k, l)$ avec $k + l \le N$ forment un triangle contenu dans le carré $k, l \le N$, lui-même contenu dans le triangle $k + l \le 2N$. Dans le cas général, $|A_N B_N - C_N|$ est majoré par la même différence calculée avec $|a_n|$ et $|b_n|$, qui tend vers $0$.`,
      },
    ],
    examples: [
      {
        statement: r`$\displaystyle \sum_{n \ge 1} \frac{\sin n}{n^2}$ et, pour tout $\theta$ réel, $\displaystyle \sum_{n \ge 1} \frac{e^{in\theta}}{n^2}$ convergent absolument.`,
        explanation: r`$\left|\frac{\sin n}{n^2}\right| \le \frac{1}{n^2}$ et $\left|\frac{e^{in\theta}}{n^2}\right| = \frac{1}{n^2}$, terme général d'une série de Riemann convergente. Aucune étude du signe de $\sin n$ n'est nécessaire.`,
      },
      {
        statement: r`La série harmonique alternée $\displaystyle \sum_{n \ge 1} \frac{(-1)^{n-1}}{n}$ est semi-convergente, et sa somme dépend de l'ordre des termes.`,
        explanation: r`Elle converge par le critère des séries alternées (sa somme est $\ln 2$), mais $\sum \left|\frac{(-1)^{n-1}}{n}\right| = \sum \frac{1}{n}$ diverge. Réordonnons : un terme positif, puis deux négatifs,
$$1 - \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{6} - \frac{1}{8} + \frac{1}{5} - \frac{1}{10} - \frac{1}{12} + \cdots$$
Chaque bloc de trois termes vaut $\frac{1}{2k-1} - \frac{1}{4k-2} - \frac{1}{4k} = \frac{1}{2}\left(\frac{1}{2k-1} - \frac{1}{2k}\right)$ : la série réordonnée converge vers $\frac{\ln 2}{2}$. Les mêmes termes, dans un autre ordre, ont une autre somme.`,
      },
      {
        statement: r`Pour $|q| < 1$, $\displaystyle \sum_{n=0}^{+\infty} (n + 1)\,q^n = \frac{1}{(1 - q)^2}$.`,
        explanation: r`La série géométrique $\sum q^n$ converge absolument pour $|q| < 1$. Son produit de Cauchy avec elle-même a pour terme général $c_n = \sum_{k=0}^{n} q^k q^{n-k} = (n + 1)\,q^n$, et sa somme est $\left(\frac{1}{1 - q}\right)^2$.`,
      },
    ],
  },
};

export const ABSOLUTE_CONVERGENCE_METHOD: HandwrittenSheet = {
  notion: "absolute-convergence",
  kind: "method",
  content: {
    goal: r`Montrer qu'une série à termes de signe quelconque, ou complexes, converge en établissant sa convergence absolue ; savoir quoi faire quand cette voie échoue.`,
    whenToUse: r`Le terme général contient un facteur borné qui change de signe ou tourne dans le plan complexe ($(-1)^n$, $\sin n$, $\cos(n\theta)$, $e^{in\theta}$, $z^n$…), multiplié par un facteur positif qui décroît vite. C'est le premier réflexe face à une série qui n'est pas à termes positifs.`,
    steps: [
      {
        title: "Passer au module",
        detail: r`Calculer ou majorer $|u_n|$ : $|(-1)^n| = 1$, $|e^{in\theta}| = 1$, $|\sin| \le 1$, $|\cos| \le 1$, $|ab| = |a|\,|b|$. On obtient une série à termes positifs $\sum |u_n|$.`,
      },
      {
        title: "Étudier la série des modules",
        detail: r`Appliquer à $\sum |u_n|$ les outils des séries à termes positifs : majoration par le terme d'une série convergente, équivalent de $|u_n|$, domination $u_n = O\!\left(\frac{1}{n^\alpha}\right)$ avec $\alpha > 1$, règle de d'Alembert.`,
      },
      {
        title: "Conclure sur la série elle-même",
        detail: r`Si $\sum |u_n|$ converge : $\sum u_n$ converge absolument, donc converge. On dispose en prime de $\left|\sum_{n=0}^{+\infty} u_n\right| \le \sum_{n=0}^{+\infty} |u_n|$ et de la majoration du reste $|R_N| \le \sum_{n=N+1}^{+\infty} |u_n|$.`,
      },
      {
        title: "Si la série des modules diverge",
        detail: r`On sait seulement que $\sum u_n$ ne converge pas absolument : elle peut converger quand même. Deux cas : si $|u_n|$ ne tend pas vers $0$, alors $u_n$ non plus et la série diverge grossièrement ; sinon, changer d'outil (critère des séries alternées, ou décomposition de $u_n$ en un terme de série convergente connue plus un terme de série absolument convergente).`,
      },
    ],
    pitfalls: [
      {
        statement: r`Déduire la divergence de $\sum u_n$ de celle de $\sum |u_n|$.`,
        counterexample: r`$\sum_{n \ge 1} \frac{(-1)^n}{n}$ converge (critère des séries alternées), alors que $\sum \left|\frac{(-1)^n}{n}\right| = \sum \frac{1}{n}$ diverge.`,
      },
      {
        statement: r`Majorer $u_n$ au lieu de $|u_n|$.`,
        counterexample: r`Pour $u_n = -1$, on a bien $u_n \le \frac{1}{n^2}$ avec $\sum \frac{1}{n^2}$ convergente, mais $\sum u_n$ diverge grossièrement. Une majoration ne contrôle une série que si elle porte sur le module, ou si les termes sont positifs.`,
      },
      {
        statement: r`Réordonner ou regrouper librement les termes d'une série qui n'est pas absolument convergente.`,
        counterexample: r`La série $1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots$ a pour somme $\ln 2$, mais en prenant un terme positif puis deux négatifs ($1 - \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{6} - \frac{1}{8} + \cdots$), on obtient $\frac{\ln 2}{2}$.`,
      },
    ],
    workedExample: {
      statement: r`1. Soit $\theta \in \mathbb{R}$. Montrer que la série $\displaystyle \sum_{n \ge 1} \frac{\ln n}{n^2}\,e^{in\theta}$ converge.
2. La série $\displaystyle \sum_{n \ge 1} \left(\frac{(-1)^n}{n} + \frac{\sin n}{n^2}\right)$ est-elle convergente ? absolument convergente ?`,
      solution: r`**1.** Notons $u_n = \frac{\ln n}{n^2} e^{in\theta}$. Comme $|e^{in\theta}| = 1$ et $\ln n \ge 0$, on a $|u_n| = \frac{\ln n}{n^2}$. Par croissances comparées,
$$n^{3/2}\,|u_n| = \frac{\ln n}{\sqrt n} \to 0,$$
donc $|u_n| \le \frac{1}{n^{3/2}}$ à partir d'un certain rang. La série de Riemann $\sum \frac{1}{n^{3/2}}$ converge ($\frac{3}{2} > 1$), donc $\sum |u_n|$ converge par comparaison de séries à termes positifs. La série $\sum u_n$ converge absolument, donc elle **converge**, et ce quel que soit $\theta$.

**2.** Posons $v_n = \frac{(-1)^n}{n}$ et $w_n = \frac{\sin n}{n^2}$.

*Convergence.* $\sum v_n$ converge par le critère des séries alternées ($\frac{1}{n}$ décroît vers $0$). Comme $|w_n| \le \frac{1}{n^2}$, la série $\sum w_n$ converge absolument, donc converge. Par linéarité, $\sum (v_n + w_n)$ **converge**.

*Convergence absolue.* Supposons que $\sum |v_n + w_n|$ converge. Par l'inégalité triangulaire,
$$|v_n| = |(v_n + w_n) - w_n| \le |v_n + w_n| + |w_n|,$$
et le membre de droite est le terme général d'une série convergente (somme de deux séries convergentes). Par comparaison, $\sum |v_n| = \sum \frac{1}{n}$ convergerait : c'est faux. Donc la série **ne converge pas absolument** : elle est semi-convergente.

À retenir : la somme d'une série semi-convergente et d'une série absolument convergente est semi-convergente.`,
    },
  },
};

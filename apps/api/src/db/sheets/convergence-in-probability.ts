import type { HandwrittenSheet } from "./define.ts";

export const CONVERGENCE_IN_PROBABILITY_COURSE: HandwrittenSheet = {
  notion: "convergence-in-probability",
  kind: "course",
  content: {
    intro: String.raw`Deux façons de dire qu'une suite de variables aléatoires $(X_n)$ s'approche d'une variable $X$ : trajectoire par trajectoire (convergence presque sûre), ou au sens où un écart notable devient de plus en plus improbable (convergence en probabilité). Ce sont les modes de convergence des lois des grands nombres, et le passage de l'un à l'autre, par sommabilité ou par extraction, est un outil constant.`,
    definitions: [
      {
        term: "Convergence presque sûre",
        statement: String.raw`Soit $(X_n)_{n \in \mathbb{N}}$ et $X$ des variables aléatoires définies sur un même espace probabilisé $(\Omega, \mathcal{F}, \mathbb{P})$, à valeurs dans $\mathbb{R}^d$ muni d'une norme $|\cdot|$. La suite $(X_n)$ **converge presque sûrement** vers $X$ si
$$\mathbb{P}\big(\{\omega \in \Omega : X_n(\omega) \to X(\omega)\}\big) = 1.$$
Cet ensemble est bien un événement : son complémentaire est $\bigcup_{p \ge 1} \bigcap_{n} \bigcup_{k \ge n} \{|X_k - X| > \frac{1}{p}\}$.`,
      },
      {
        term: "Convergence en probabilité",
        statement: String.raw`Avec les mêmes notations, $(X_n)$ **converge en probabilité** vers $X$ si
$$\forall \varepsilon > 0, \quad \mathbb{P}(|X_n - X| > \varepsilon) \xrightarrow[n \to +\infty]{} 0.$$
La limite est unique à égalité presque sûre près : si $X$ et $X'$ sont deux limites, $\mathbb{P}(|X - X'| > \varepsilon) \le \mathbb{P}(|X_n - X| > \frac{\varepsilon}{2}) + \mathbb{P}(|X_n - X'| > \frac{\varepsilon}{2}) \to 0$ pour tout $\varepsilon > 0$, donc $X = X'$ presque sûrement.`,
      },
      {
        term: "Distance de la convergence en probabilité",
        statement: String.raw`Pour deux variables aléatoires $X$ et $Y$ sur $(\Omega, \mathcal{F}, \mathbb{P})$, on pose $d(X, Y) = \mathbb{E}[\min(|X - Y|, 1)]$. C'est une distance sur l'espace des variables aléatoires identifiées à égalité presque sûre près, et $X_n \to X$ en probabilité si et seulement si $d(X_n, X) \to 0$ : pour $0 < \varepsilon \le 1$ et $Z = X_n - X$,
$$\varepsilon\, \mathbb{P}(|Z| > \varepsilon) \le \mathbb{E}[\min(|Z|, 1)] \le \varepsilon + \mathbb{P}(|Z| > \varepsilon).$$`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation de la convergence presque sûre",
        statement: String.raw`$(X_n)$ converge presque sûrement vers $X$ si et seulement si
$$\forall \varepsilon > 0, \quad \mathbb{P}\Big(\sup_{k \ge n} |X_k - X| > \varepsilon\Big) \xrightarrow[n \to +\infty]{} 0.$$
En particulier, la convergence presque sûre entraîne la convergence en probabilité vers la même limite.`,
        proofIdea: String.raw`Posons $B_n^\varepsilon = \bigcup_{k \ge n} \{|X_k - X| > \varepsilon\} = \{\sup_{k \ge n} |X_k - X| > \varepsilon\}$. La suite $(B_n^\varepsilon)_n$ décroît vers $A^\varepsilon = \{|X_k - X| > \varepsilon \text{ pour une infinité de } k\}$, donc $\mathbb{P}(B_n^\varepsilon) \to \mathbb{P}(A^\varepsilon)$ (continuité décroissante d'une mesure finie). Or l'ensemble de non-convergence est la réunion croissante des $A^{1/p}$, $p \ge 1$ : il est négligeable si et seulement si $\mathbb{P}(A^\varepsilon) = 0$ pour tout $\varepsilon > 0$. Enfin $\{|X_n - X| > \varepsilon\} \subset B_n^\varepsilon$ donne la convergence en probabilité.`,
      },
      {
        name: "Critère de sommabilité",
        statement: String.raw`Si, pour tout $\varepsilon > 0$, la série $\sum_n \mathbb{P}(|X_n - X| > \varepsilon)$ converge, alors $(X_n)$ converge presque sûrement vers $X$. Aucune hypothèse d'indépendance n'est nécessaire.`,
        proofIdea: String.raw`Par sous-additivité, $\mathbb{P}\big(\sup_{k \ge n} |X_k - X| > \varepsilon\big) \le \sum_{k \ge n} \mathbb{P}(|X_k - X| > \varepsilon)$, reste d'une série convergente, qui tend vers $0$ : on conclut par la caractérisation précédente. C'est le premier lemme de Borel-Cantelli appliqué aux événements $\{|X_n - X| > \varepsilon\}$.`,
      },
      {
        name: "Critère des sous-suites",
        statement: String.raw`Si $(X_n)$ converge en probabilité vers $X$, il existe une sous-suite $(X_{n_k})$ qui converge presque sûrement vers $X$. Plus précisément : $(X_n)$ converge en probabilité vers $X$ si et seulement si, de toute sous-suite de $(X_n)$, on peut extraire une sous-suite qui converge presque sûrement vers $X$.`,
        proofIdea: String.raw`On choisit $n_0 < n_1 < \cdots$ tels que $\mathbb{P}(|X_{n_k} - X| > 2^{-k}) \le 2^{-k}$. Pour $\varepsilon > 0$ fixé, dès que $2^{-k} \le \varepsilon$ on a $\mathbb{P}(|X_{n_k} - X| > \varepsilon) \le 2^{-k}$ : la série converge et le critère de sommabilité donne la convergence presque sûre de $(X_{n_k})$. Le même argument s'applique à toute sous-suite, qui converge encore en probabilité. Réciproquement, si $(X_n)$ ne converge pas en probabilité vers $X$, il existe $\varepsilon, \delta > 0$ et une sous-suite le long de laquelle $\mathbb{P}(|X_n - X| > \varepsilon) \ge \delta$ : aucune de ses sous-suites ne converge en probabilité vers $X$, donc aucune ne converge presque sûrement vers $X$.`,
      },
      {
        name: "Stabilité par les fonctions continues",
        statement: String.raw`Soit $f : \mathbb{R}^d \to \mathbb{R}^m$ continue. Si $X_n \to X$ presque sûrement (respectivement en probabilité), alors $f(X_n) \to f(X)$ presque sûrement (respectivement en probabilité). En particulier, si $X_n \to X$ et $Y_n \to Y$ en probabilité, toutes ces variables étant réelles, alors $X_n + Y_n \to X + Y$ et $X_n Y_n \to XY$ en probabilité.`,
        proofIdea: String.raw`Le cas presque sûr est immédiat, trajectoire par trajectoire. En probabilité, on utilise le critère des sous-suites : d'une sous-suite quelconque de $(f(X_n))$, on extrait une sous-suite le long de laquelle $X_n \to X$ presque sûrement, donc $f(X_n) \to f(X)$ presque sûrement ; ainsi $f(X_n) \to f(X)$ en probabilité. Pour la somme et le produit, le couple $(X_n, Y_n)$ converge en probabilité vers $(X, Y)$ et l'on applique ce qui précède à $(x, y) \mapsto x + y$ et $(x, y) \mapsto xy$. Aucune continuité uniforme n'est requise.`,
      },
      {
        name: String.raw`Lien avec la convergence $L^p$`,
        statement: String.raw`Soit $p \in [1, +\infty[$. Si $\mathbb{E}[|X_n - X|^p] \to 0$, alors $X_n \to X$ en probabilité. Réciproquement (convergence dominée en probabilité), si $X_n \to X$ en probabilité et s'il existe $Y \in L^p$ telle que $|X_n| \le Y$ presque sûrement pour tout $n$, alors $X \in L^p$ et $\mathbb{E}[|X_n - X|^p] \to 0$.`,
        proofIdea: String.raw`Sens direct : inégalité de Markov, $\mathbb{P}(|X_n - X| > \varepsilon) \le \varepsilon^{-p}\, \mathbb{E}[|X_n - X|^p]$. Réciproque : une sous-suite converge presque sûrement vers $X$, donc $|X| \le Y$ presque sûrement. Si $\mathbb{E}[|X_n - X|^p]$ ne tendait pas vers $0$, elle resterait $\ge \delta > 0$ le long d'une sous-suite ; on en extrait une sous-suite qui converge presque sûrement, dominée par $(2Y)^p$ intégrable, et le théorème de convergence dominée donne une contradiction.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La « bosse glissante » : convergence en probabilité sans convergence presque sûre.`,
        explanation: String.raw`Sur $\Omega = [0, 1[$ muni de la mesure de Lebesgue, tout entier $n \ge 1$ s'écrit de façon unique $n = 2^j + k$ avec $j \ge 0$ et $0 \le k < 2^j$ ; on pose $X_n = \mathbf{1}_{[k 2^{-j}, (k+1) 2^{-j}[}$. Pour $0 < \varepsilon < 1$, $\mathbb{P}(|X_n| > \varepsilon) = 2^{-j} \le \frac{2}{n} \to 0$ : $X_n \to 0$ en probabilité (et dans tout $L^p$). Mais pour chaque $\omega$ et chaque $j \ge 1$, parmi les indices $n \in [2^j, 2^{j+1}[$, exactement un vérifie $X_n(\omega) = 1$ et les autres $X_n(\omega) = 0$ : la suite $(X_n(\omega))$ ne converge pour aucun $\omega$. La sous-suite $X_{2^j} = \mathbf{1}_{[0, 2^{-j}[}$, elle, converge vers $0$ en tout $\omega \neq 0$, donc presque sûrement.`,
      },
      {
        statement: String.raw`Variables de Bernoulli indépendantes : $X_n \sim \mathcal{B}(p_n)$, $n \ge 1$.`,
        explanation: String.raw`Pour $0 < \varepsilon < 1$, $\mathbb{P}(|X_n| > \varepsilon) = p_n$ : $X_n \to 0$ en probabilité si et seulement si $p_n \to 0$. Si $p_n = \frac{1}{n^2}$, la série converge et $X_n \to 0$ presque sûrement (critère de sommabilité). Si $p_n = \frac{1}{n}$, la série diverge et les événements $\{X_n = 1\}$ sont indépendants : par le second lemme de Borel-Cantelli, presque sûrement $X_n = 1$ pour une infinité de $n$, et $(X_n)$ ne converge pas presque sûrement vers $0$, ni vers aucune autre limite, puisqu'une limite presque sûre serait aussi la limite en probabilité.`,
      },
      {
        statement: String.raw`Convergence presque sûre sans convergence $L^1$ : $X_n = n\, \mathbf{1}_{[0, 1/n]}$ sur $[0, 1]$.`,
        explanation: String.raw`Sur $[0, 1]$ muni de la mesure de Lebesgue, pour $\omega > 0$ on a $X_n(\omega) = 0$ dès que $n > \frac{1}{\omega}$ : $X_n \to 0$ presque sûrement, donc en probabilité. Pourtant $\mathbb{E}[X_n] = 1$ pour tout $n \ge 1$ : pas de convergence dans $L^1$. L'hypothèse de domination manque : $\sup_n X_n(\omega) = \lfloor 1/\omega \rfloor$ n'est pas intégrable sur $]0, 1]$.`,
      },
      {
        statement: String.raw`Loi faible des grands nombres dans $L^2$.`,
        explanation: String.raw`Soit $(X_n)_{n \ge 1}$ des variables réelles de carré intégrable, deux à deux non corrélées, de même espérance $m$ et de même variance $\sigma^2$, et $S_n = X_1 + \cdots + X_n$. Alors $\mathrm{Var}(S_n / n) = \frac{\sigma^2}{n}$ et l'inégalité de Bienaymé-Tchebychev donne $\mathbb{P}(|S_n / n - m| > \varepsilon) \le \frac{\sigma^2}{n \varepsilon^2} \to 0$ : $S_n / n \to m$ en probabilité. La majoration en $\frac{1}{n}$ n'est pas sommable : la convergence presque sûre (loi forte des grands nombres) demande un argument supplémentaire.`,
      },
    ],
  },
};

export const CONVERGENCE_IN_PROBABILITY_METHOD: HandwrittenSheet = {
  notion: "convergence-in-probability",
  kind: "method",
  content: {
    goal: String.raw`Établir qu'une suite de variables aléatoires converge en probabilité ou presque sûrement vers une limite identifiée, ou montrer qu'elle ne converge pas presque sûrement, et passer d'un mode de convergence à l'autre.`,
    whenToUse: String.raw`L'énoncé demande d'étudier la convergence d'une suite $(X_n)$ dont on sait calculer ou majorer les probabilités $\mathbb{P}(|X_n - X| > \varepsilon)$ : lois explicites, moments connus, maximum ou moyenne de variables indépendantes.`,
    steps: [
      {
        title: "Identifier la limite et écrire la probabilité d'écart",
        detail: String.raw`Deviner le candidat $X$ (souvent une constante : espérance, borne du support), fixer $\varepsilon > 0$ et calculer $\mathbb{P}(|X_n - X| > \varepsilon)$ à partir de la loi, ou la majorer par Markov ou Bienaymé-Tchebychev : $\mathbb{P}(|X_n - X| > \varepsilon) \le \varepsilon^{-p}\, \mathbb{E}[|X_n - X|^p]$. Si elle tend vers $0$ pour tout $\varepsilon$, la convergence en probabilité est acquise.`,
      },
      {
        title: "Pour le presque sûr : tester la sommabilité",
        detail: String.raw`Si $\sum_n \mathbb{P}(|X_n - X| > \varepsilon) < +\infty$ pour tout $\varepsilon > 0$, la convergence est presque sûre, sans hypothèse d'indépendance. Quand une majoration par le moment d'ordre $2$ donne seulement $O(\frac{1}{n})$, essayer un moment d'ordre plus élevé, ou établir la convergence presque sûre le long d'une sous-suite ($n_k = k^2$ par exemple) puis contrôler les termes intermédiaires.`,
      },
      {
        title: "Pour réfuter le presque sûr : indépendance et série divergente",
        detail: String.raw`La seule limite presque sûre possible est la limite en probabilité $X$. Si les événements $A_n = \{|X_n - X| > \varepsilon\}$ sont **indépendants** et si $\sum_n \mathbb{P}(A_n) = +\infty$ pour un $\varepsilon > 0$, le second lemme de Borel-Cantelli donne : presque sûrement, $A_n$ est réalisé pour une infinité de $n$, donc $(X_n)$ ne converge pas presque sûrement.`,
      },
      {
        title: "Transférer la convergence",
        detail: String.raw`Une fonction continue conserve les deux modes de convergence ; de la convergence en probabilité on extrait une sous-suite qui converge presque sûrement ; avec une domination $|X_n| \le Y$, $Y \in L^p$, la convergence en probabilité donne la convergence $L^p$, donc celle des espérances.`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire que la convergence en probabilité entraîne la convergence presque sûre de toute la suite : elle ne la donne que pour une sous-suite.",
        counterexample: String.raw`La bosse glissante sur $[0, 1[$ : $X_n = \mathbf{1}_{[k 2^{-j}, (k+1) 2^{-j}[}$ pour $n = 2^j + k$, $0 \le k < 2^j$. $\mathbb{P}(X_n \neq 0) = 2^{-j} \to 0$, mais $(X_n(\omega))$ prend les valeurs $0$ et $1$ une infinité de fois pour tout $\omega$.`,
      },
      {
        statement: "Conclure à la non-convergence presque sûre parce que la série des probabilités diverge, sans indépendance : la sommabilité est suffisante, pas nécessaire.",
        counterexample: String.raw`Sur $[0, 1]$ muni de la mesure de Lebesgue, $X_n = \mathbf{1}_{[0, 1/n]}$ : pour $0 < \varepsilon < 1$, $\sum_n \mathbb{P}(|X_n| > \varepsilon) = \sum_n \frac{1}{n} = +\infty$, et pourtant $X_n(\omega) \to 0$ pour tout $\omega > 0$. Les événements $\{X_n = 1\}$ sont emboîtés, pas indépendants.`,
      },
      {
        statement: "Passer à la limite dans une espérance à partir de la seule convergence en probabilité ou presque sûre.",
        counterexample: String.raw`Sur $[0, 1]$, $X_n = n^2\, \mathbf{1}_{[0, 1/n]}$ converge presque sûrement vers $0$, alors que $\mathbb{E}[X_n] = n \to +\infty$. Il faut une domination (ou l'uniforme intégrabilité).`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(X_n)_{n \ge 2}$ une suite de variables aléatoires indépendantes, de loi exponentielle de paramètre $1$ : $\mathbb{P}(X_n > t) = e^{-t}$ pour $t \ge 0$.

1. Montrer que $\dfrac{X_n}{\ln n} \to 0$ en probabilité.
2. Montrer que $\Big(\dfrac{X_n}{\ln n}\Big)$ ne converge pas presque sûrement.
3. Montrer que $\dfrac{X_n}{(\ln n)^2} \to 0$ presque sûrement.`,
      solution: String.raw`**1.** Soit $\varepsilon > 0$ et $n \ge 2$, de sorte que $\ln n > 0$. Comme $X_n \ge 0$ presque sûrement,
$$\mathbb{P}\Big(\Big|\frac{X_n}{\ln n}\Big| > \varepsilon\Big) = \mathbb{P}(X_n > \varepsilon \ln n) = e^{-\varepsilon \ln n} = n^{-\varepsilon} \xrightarrow[n \to +\infty]{} 0.$$
Donc $\frac{X_n}{\ln n} \to 0$ en probabilité.

**2.** Pour $\varepsilon \le 1$, la série $\sum n^{-\varepsilon}$ diverge : le critère de sommabilité ne s'applique pas, et l'indépendance va montrer qu'il n'y a pas convergence. Posons $A_n = \{X_n > \ln n\}$. Les $A_n$ sont indépendants, car les $X_n$ le sont, et $\mathbb{P}(A_n) = e^{-\ln n} = \frac{1}{n}$, terme général d'une série divergente. Par le second lemme de Borel-Cantelli, presque sûrement $A_n$ est réalisé pour une infinité de $n$ : presque sûrement, $\frac{X_n}{\ln n} > 1$ pour une infinité de $n$, donc $\frac{X_n}{\ln n}$ ne tend pas vers $0$. Ainsi $\mathbb{P}\big(\frac{X_n}{\ln n} \to 0\big) = 0$.

Supposons maintenant que $\frac{X_n}{\ln n}$ converge presque sûrement vers une variable $Y$. Elle converge alors aussi en probabilité vers $Y$, et par unicité de la limite en probabilité et la question 1, $Y = 0$ presque sûrement : on aurait $\mathbb{P}\big(\frac{X_n}{\ln n} \to 0\big) = 1$, ce qui contredit ce qui précède. La suite ne converge donc pas presque sûrement.

**3.** Soit $\varepsilon > 0$. Pour $n \ge 2$,
$$\mathbb{P}\Big(\frac{X_n}{(\ln n)^2} > \varepsilon\Big) = e^{-\varepsilon (\ln n)^2} = n^{-\varepsilon \ln n}.$$
Dès que $\varepsilon \ln n \ge 2$, c'est-à-dire $n \ge e^{2/\varepsilon}$, cette probabilité est majorée par $\frac{1}{n^2}$ : la série $\sum_n \mathbb{P}\big(\frac{X_n}{(\ln n)^2} > \varepsilon\big)$ converge, pour tout $\varepsilon > 0$. Par le critère de sommabilité, $\frac{X_n}{(\ln n)^2} \to 0$ presque sûrement. L'indépendance ne sert pas ici ; elle n'a servi qu'à la question 2.`,
    },
  },
};

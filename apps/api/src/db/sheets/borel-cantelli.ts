import type { HandwrittenSheet } from "./define.ts";

export const BOREL_CANTELLI_COURSE: HandwrittenSheet = {
  notion: "borel-cantelli",
  kind: "course",
  content: {
    intro: String.raw`Les lemmes de Borel-Cantelli disent, à partir de la seule série $\sum \mathbb{P}(A_n)$, si une infinité des événements $A_n$ se réalisent. C'est l'outil de base pour démontrer une propriété « presque sûrement à partir d'un certain rang », donc une convergence presque sûre.`,
    definitions: [
      {
        term: "Limite supérieure d'une suite d'événements",
        statement: String.raw`Soit $(A_n)_{n \in \mathbb{N}}$ une suite d'événements d'un espace probabilisé $(\Omega, \mathcal{F}, \mathbb{P})$. Sa **limite supérieure** est
$$\limsup_n A_n = \bigcap_{n \in \mathbb{N}} \bigcup_{k \ge n} A_k = \{\omega \in \Omega : \omega \in A_n \text{ pour une infinité d'indices } n\}.$$

C'est un événement, noté aussi $\{A_n \text{ infiniment souvent}\}$. Il est égal à $\{\sum_n \mathbf{1}_{A_n} = +\infty\}$, et $\mathbf{1}_{\limsup_n A_n} = \limsup_n \mathbf{1}_{A_n}$.`,
      },
      {
        term: "Limite inférieure d'une suite d'événements",
        statement: String.raw`La **limite inférieure** de $(A_n)$ est
$$\liminf_n A_n = \bigcup_{n \in \mathbb{N}} \bigcap_{k \ge n} A_k = \{\omega \in \Omega : \omega \in A_n \text{ à partir d'un certain rang}\}.$$

On a $\liminf_n A_n \subset \limsup_n A_n$ et, par passage au complémentaire, $\big(\limsup_n A_n\big)^c = \liminf_n A_n^c$ : « $A_n$ n'a lieu qu'un nombre fini de fois » signifie « $A_n^c$ a lieu à partir d'un certain rang ».`,
      },
    ],
    theorems: [
      {
        name: "Premier lemme de Borel-Cantelli",
        statement: String.raw`Soit $(A_n)_{n \in \mathbb{N}}$ une suite d'événements **quelconques**. Si $\sum_{n} \mathbb{P}(A_n) < +\infty$, alors
$$\mathbb{P}\big(\limsup_n A_n\big) = 0 :$$
presque sûrement, seul un nombre fini des $A_n$ se réalisent. Aucune hypothèse d'indépendance n'est nécessaire.`,
        proofIdea: String.raw`Pour tout $n$, $\limsup_k A_k \subset \bigcup_{k \ge n} A_k$, donc par sous-additivité $\mathbb{P}(\limsup_k A_k) \le \sum_{k \ge n} \mathbb{P}(A_k)$, reste d'une série convergente, qui tend vers $0$. Autre preuve : par convergence monotone, $\mathbb{E}\big[\sum_n \mathbf{1}_{A_n}\big] = \sum_n \mathbb{P}(A_n) < +\infty$, donc la variable $\sum_n \mathbf{1}_{A_n}$ est finie presque sûrement.`,
      },
      {
        name: "Second lemme de Borel-Cantelli",
        statement: String.raw`Soit $(A_n)_{n \in \mathbb{N}}$ une suite d'événements **indépendants**. Si $\sum_{n} \mathbb{P}(A_n) = +\infty$, alors
$$\mathbb{P}\big(\limsup_n A_n\big) = 1 :$$
presque sûrement, une infinité des $A_n$ se réalisent.`,
        proofIdea: String.raw`On montre que $\mathbb{P}\big(\bigcap_{k \ge n} A_k^c\big) = 0$ pour tout $n$. Les $A_k^c$ sont indépendants et $1 - x \le e^{-x}$, donc pour $N \ge n$,
$$\mathbb{P}\Big(\bigcap_{k = n}^{N} A_k^c\Big) = \prod_{k = n}^{N} \big(1 - \mathbb{P}(A_k)\big) \le \exp\Big(-\sum_{k = n}^{N} \mathbb{P}(A_k)\Big) \xrightarrow[N \to +\infty]{} 0.$$
Par continuité décroissante, $\mathbb{P}\big(\bigcap_{k \ge n} A_k^c\big) = 0$, et $\big(\limsup_n A_n\big)^c = \bigcup_n \bigcap_{k \ge n} A_k^c$ est une réunion dénombrable d'événements négligeables.`,
      },
      {
        name: "Loi du zéro-un de Borel",
        statement: String.raw`Si les événements $(A_n)_{n \in \mathbb{N}}$ sont indépendants, alors $\mathbb{P}(\limsup_n A_n)$ vaut $0$ ou $1$ :
$$\mathbb{P}\big(\limsup_n A_n\big) = 0 \iff \sum_n \mathbb{P}(A_n) < +\infty, \qquad \mathbb{P}\big(\limsup_n A_n\big) = 1 \iff \sum_n \mathbb{P}(A_n) = +\infty.$$`,
        proofIdea: String.raw`La série à termes positifs $\sum \mathbb{P}(A_n)$ converge ou diverge vers $+\infty$ : le premier lemme traite le premier cas, le second lemme le second, et les deux cas s'excluent. Pour des événements indépendants, la nature de la série décide donc entièrement de l'événement asymptotique $\limsup_n A_n$.`,
      },
      {
        name: "Second lemme sous indépendance deux à deux",
        statement: String.raw`Soit $(A_n)_{n \in \mathbb{N}}$ une suite d'événements **deux à deux indépendants**. Si $\sum_n \mathbb{P}(A_n) = +\infty$, alors $\mathbb{P}(\limsup_n A_n) = 1$.`,
        proofIdea: String.raw`Posons $S_n = \sum_{k \le n} \mathbf{1}_{A_k}$ et $m_n = \mathbb{E}[S_n] = \sum_{k \le n} \mathbb{P}(A_k) \to +\infty$. Les covariances étant nulles, $\mathrm{Var}(S_n) = \sum_{k \le n} \mathbb{P}(A_k)(1 - \mathbb{P}(A_k)) \le m_n$, et l'inégalité de Bienaymé-Tchebychev donne $\mathbb{P}(S_n \le m_n / 2) \le \frac{4 \mathrm{Var}(S_n)}{m_n^2} \le \frac{4}{m_n}$. Comme $S_n \le S_\infty = \sum_k \mathbf{1}_{A_k}$, pour tout $M$ fixé et $n$ assez grand, $\mathbb{P}(S_\infty \le M) \le \mathbb{P}(S_n \le m_n / 2) \le \frac{4}{m_n}$, qui tend vers $0$. Donc $\mathbb{P}(S_\infty < +\infty) = 0$.`,
      },
      {
        name: "Critère de convergence presque sûre",
        statement: String.raw`Soient $(X_n)_{n \in \mathbb{N}}$ et $X$ des variables aléatoires réelles sur un même espace probabilisé. Si, pour tout $\varepsilon > 0$,
$$\sum_n \mathbb{P}(|X_n - X| > \varepsilon) < +\infty,$$
alors $X_n \to X$ presque sûrement. En conséquence, si $X_n \to X$ en probabilité, il existe une sous-suite $(X_{n_k})$ qui converge presque sûrement vers $X$.`,
        proofIdea: String.raw`Pour $m \ge 1$, le premier lemme appliqué à $\varepsilon = \frac{1}{m}$ fournit un événement $\Omega_m$ de probabilité $1$ sur lequel $|X_n - X| \le \frac{1}{m}$ à partir d'un certain rang. Sur $\bigcap_{m \ge 1} \Omega_m$, encore de probabilité $1$, $X_n \to X$. Pour la sous-suite : on choisit $n_k$ strictement croissante avec $\mathbb{P}(|X_{n_k} - X| > 2^{-k}) \le 2^{-k}$ ; le premier lemme donne, presque sûrement, $|X_{n_k} - X| \le 2^{-k}$ à partir d'un certain rang.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Dans un jeu de pile ou face infini équilibré, tout motif fini apparaît presque sûrement une infinité de fois.`,
        explanation: String.raw`Soit un motif de longueur $L \ge 1$ et, pour $k \in \mathbb{N}$, $A_k$ l'événement « les lancers $kL + 1, \dots, (k + 1)L$ reproduisent le motif ». Les $A_k$ portent sur des blocs de lancers disjoints : ils sont indépendants, et $\mathbb{P}(A_k) = 2^{-L}$, terme général d'une série divergente. Par le second lemme, presque sûrement une infinité des $A_k$ se réalisent.`,
      },
      {
        statement: String.raw`Sans indépendance, le second lemme est faux : $A_n = \big]0, \frac{1}{n}\big[$, $n \ge 1$.`,
        explanation: String.raw`Sur $\Omega = [0, 1]$ muni de la mesure de Lebesgue, $\mathbb{P}(A_n) = \frac{1}{n}$ et $\sum_n \frac{1}{n} = +\infty$. Pourtant la suite $(A_n)$ est décroissante, donc $\limsup_n A_n = \bigcap_{n \ge 1} A_n = \emptyset$, de probabilité $0$. Le même exemple montre que la réciproque du premier lemme est fausse en général.`,
      },
      {
        statement: String.raw`Variables de Bernoulli indépendantes : $\frac{1}{n}$ contre $\frac{1}{n^2}$.`,
        explanation: String.raw`Soit $(X_n)_{n \ge 1}$ indépendantes avec $\mathbb{P}(X_n = 1) = p_n$ et $\mathbb{P}(X_n = 0) = 1 - p_n$. Dans les deux cas $p_n \to 0$, donc $X_n \to 0$ en probabilité. Si $p_n = \frac{1}{n^2}$, le premier lemme donne $X_n = 0$ à partir d'un certain rang presque sûrement : $X_n \to 0$ presque sûrement. Si $p_n = \frac{1}{n}$, le second lemme donne $X_n = 1$ infiniment souvent presque sûrement, et aussi $X_n = 0$ infiniment souvent (car $\sum_n (1 - \frac{1}{n}) = +\infty$) : presque sûrement, la suite $(X_n)$ diverge.`,
      },
    ],
  },
};

export const BOREL_CANTELLI_METHOD: HandwrittenSheet = {
  notion: "borel-cantelli",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une propriété aléatoire a lieu presque sûrement à partir d'un certain rang, ou au contraire presque sûrement une infinité de fois, et en déduire une convergence presque sûre ou la valeur d'une limite supérieure.`,
    whenToUse: String.raw`L'énoncé demande une conclusion « presque sûrement » sur le comportement asymptotique d'une suite ($X_n \to X$ p.s., valeur de $\limsup_n X_n$, nombre fini ou infini de réalisations) et l'on sait calculer ou majorer les probabilités $\mathbb{P}(A_n)$ d'événements portant chacun sur un seul rang.`,
    steps: [
      {
        title: "Traduire la question en événements",
        detail: String.raw`Écrire la propriété à l'aide de $\limsup_n A_n$ (« infiniment souvent ») ou de son complémentaire $\liminf_n A_n^c$ (« à partir d'un certain rang »). Pour une suite réelle, utiliser les inclusions
$$\{\limsup_n X_n > c\} \subset \limsup_n \{X_n > c\} \subset \{\limsup_n X_n \ge c\}.$$`,
      },
      {
        title: "Étudier la série des probabilités",
        detail: String.raw`Calculer $\mathbb{P}(A_n)$, ou l'encadrer (inégalité de Markov ou de Bienaymé-Tchebychev, queue explicite de la loi), puis déterminer la nature de $\sum_n \mathbb{P}(A_n)$ par comparaison à une série de Riemann ou géométrique.`,
      },
      {
        title: "Série convergente : premier lemme",
        detail: String.raw`Aucune indépendance à vérifier : presque sûrement, $A_n^c$ a lieu à partir d'un certain rang. Si la série diverge parce que la majoration est trop grossière, l'appliquer le long d'une sous-suite (par exemple $n = k^2$) puis contrôler les termes intermédiaires.`,
      },
      {
        title: "Série divergente : second lemme, après avoir vérifié l'indépendance",
        detail: String.raw`Justifier que les $A_n$ sont indépendants (ou au moins deux à deux indépendants) : typiquement $A_n = \{X_n \in B_n\}$ avec les $X_n$ indépendantes. S'ils ne le sont pas, extraire une sous-famille indépendante dont la série diverge encore, par exemple des événements portant sur des blocs d'indices disjoints.`,
      },
      {
        title: String.raw`Passer de « pour chaque $\varepsilon$, presque sûrement » à « presque sûrement, pour tout $\varepsilon$ »`,
        detail: String.raw`Les lemmes donnent, pour chaque seuil, un événement presque sûr qui dépend du seuil. Se ramener à une famille **dénombrable** de seuils ($\varepsilon = \frac{1}{m}$, $m \ge 1$) et intersecter : une intersection dénombrable d'événements presque sûrs est presque sûre.`,
      },
    ],
    pitfalls: [
      {
        statement: "Appliquer le second lemme sans indépendance.",
        counterexample: String.raw`Soit $A$ un événement de probabilité $\frac{1}{2}$ et $A_n = A$ pour tout $n$. Alors $\sum_n \mathbb{P}(A_n) = +\infty$, mais $\limsup_n A_n = A$ est de probabilité $\frac{1}{2}$, et non $1$.`,
      },
      {
        statement: String.raw`Confondre $\mathbb{P}(A_n) \to 0$ et $\sum_n \mathbb{P}(A_n) < +\infty$.`,
        counterexample: String.raw`Pour des événements indépendants avec $\mathbb{P}(A_n) = \frac{1}{n}$ ($n \ge 1$), les probabilités tendent vers $0$, et pourtant presque sûrement une infinité des $A_n$ se réalisent, par le second lemme.`,
      },
      {
        statement: String.raw`Intersecter une famille non dénombrable d'événements presque sûrs.`,
        counterexample: String.raw`Soit $U$ à valeurs dans $[0, 1]$, de loi uniforme. Pour chaque $x \in [0, 1]$, l'événement $\{U \neq x\}$ est presque sûr, mais $\bigcap_{x \in [0, 1]} \{U \neq x\} = \emptyset$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(X_n)_{n \ge 2}$ une suite de variables aléatoires indépendantes, de même loi exponentielle de paramètre $1$ : $\mathbb{P}(X_n > t) = e^{-t}$ pour $t \ge 0$. Montrer que, presque sûrement,
$$\limsup_{n \to +\infty} \frac{X_n}{\ln n} = 1.$$`,
      solution: String.raw`Pour $a > 0$ et $n \ge 2$, on a $a \ln n > 0$, donc
$$\mathbb{P}(X_n > a \ln n) = e^{-a \ln n} = \frac{1}{n^a}.$$

**Majoration.** Soit $a > 1$. La série de Riemann $\sum_n \frac{1}{n^a}$ converge : par le premier lemme de Borel-Cantelli (sans indépendance), presque sûrement $X_n \le a \ln n$ à partir d'un certain rang, donc $\limsup_n \frac{X_n}{\ln n} \le a$. Appliquons ceci à $a = 1 + \frac{1}{m}$ pour chaque entier $m \ge 1$ : l'intersection dénombrable des événements presque sûrs obtenus est presque sûre, et sur elle $\limsup_n \frac{X_n}{\ln n} \le 1 + \frac{1}{m}$ pour tout $m \ge 1$, donc
$$\limsup_n \frac{X_n}{\ln n} \le 1 \quad \text{presque sûrement}.$$

**Minoration.** Prenons $a = 1$ et $A_n = \{X_n > \ln n\}$. Les $A_n$ sont indépendants, car les $X_n$ le sont et $A_n$ ne dépend que de $X_n$, et $\sum_n \mathbb{P}(A_n) = \sum_n \frac{1}{n} = +\infty$. Par le second lemme de Borel-Cantelli, presque sûrement $\frac{X_n}{\ln n} > 1$ pour une infinité d'indices $n$, donc
$$\limsup_n \frac{X_n}{\ln n} \ge 1 \quad \text{presque sûrement}.$$

**Conclusion.** Sur l'intersection de ces deux événements presque sûrs, $\limsup_n \frac{X_n}{\ln n} = 1$.

Remarque : pour tout $\varepsilon > 0$, $\mathbb{P}\big(\frac{X_n}{\ln n} > \varepsilon\big) = n^{-\varepsilon} \to 0$, donc $\frac{X_n}{\ln n} \to 0$ en probabilité, alors que cette suite ne converge pas vers $0$ presque sûrement.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const STRONG_LAW_OF_LARGE_NUMBERS_COURSE: HandwrittenSheet = {
  notion: "strong-law-of-large-numbers",
  kind: "course",
  content: {
    intro: String.raw`La loi forte des grands nombres affirme que la moyenne empirique de variables indépendantes, de même loi et intégrables converge **presque sûrement** vers leur espérance commune. Elle justifie l'interprétation fréquentiste des probabilités, la méthode de Monte-Carlo et la consistance des estimateurs en statistique.`,
    definitions: [
      {
        term: "Moyenne empirique",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires réelles définies sur un même espace probabilisé $(\Omega, \mathcal{A}, \mathbb{P})$. On note $S_n = X_1 + \dots + X_n$ et l'on appelle **moyenne empirique** la variable $\overline{X}_n = \dfrac{S_n}{n}$.`,
      },
      {
        term: "Loi faible, loi forte",
        statement: String.raw`On dit que la suite $(X_n)$, de variables intégrables de même espérance $m$, vérifie la **loi faible** des grands nombres si $\overline{X}_n \to m$ en probabilité, et la **loi forte** si $\overline{X}_n \to m$ presque sûrement, c'est-à-dire si
$$\mathbb{P}\Big(\Big\{\omega \in \Omega : \frac{S_n(\omega)}{n} \xrightarrow[n \to +\infty]{} m\Big\}\Big) = 1.$$
La loi forte entraîne la loi faible ; la réciproque est fausse.`,
      },
      {
        term: "Fonction de répartition empirique",
        statement: String.raw`Pour des variables réelles $X_1, \dots, X_n$, la **fonction de répartition empirique** est la fonction aléatoire
$$F_n(x) = \frac{1}{n} \sum_{i=1}^{n} \mathbf{1}_{\{X_i \le x\}}, \qquad x \in \mathbb{R} :$$
c'est la proportion des $n$ premières observations qui sont inférieures ou égales à $x$.`,
      },
    ],
    theorems: [
      {
        name: "Loi forte avec un moment d'ordre 4",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires réelles indépendantes, de même loi, telles que $\mathbb{E}[X_1^4] < +\infty$. Alors
$$\frac{S_n}{n} \xrightarrow[n \to +\infty]{} \mathbb{E}[X_1] \quad \text{presque sûrement.}$$`,
        proofIdea: String.raw`On se ramène à $\mathbb{E}[X_1] = 0$ en retranchant l'espérance. En développant $S_n^4$, l'indépendance et le centrage annulent tous les termes sauf ceux en $X_i^4$ et en $X_i^2 X_j^2$ ($i \neq j$) : $\mathbb{E}[S_n^4] = n\,\mathbb{E}[X_1^4] + 3n(n-1)\,\mathbb{E}[X_1^2]^2 \le 3n^2\,\mathbb{E}[X_1^4]$. L'inégalité de Markov donne, pour $\varepsilon > 0$, $\mathbb{P}(|S_n| > n\varepsilon) \le \dfrac{3\,\mathbb{E}[X_1^4]}{\varepsilon^4 n^2}$, terme général d'une série convergente. Par le premier lemme de Borel-Cantelli, presque sûrement $|S_n/n| \le \varepsilon$ à partir d'un certain rang ; on conclut en prenant $\varepsilon = 1/k$, $k \ge 1$ (réunion dénombrable d'événements négligeables).`,
      },
      {
        name: "Loi forte des grands nombres (Kolmogorov)",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires réelles indépendantes, de même loi et **intégrables** ($\mathbb{E}|X_1| < +\infty$). Alors
$$\frac{S_n}{n} \xrightarrow[n \to +\infty]{} \mathbb{E}[X_1] \quad \text{presque sûrement.}$$
Le résultat subsiste si les variables sont seulement indépendantes deux à deux (Etemadi), et pour des variables à valeurs dans $\mathbb{R}^d$, coordonnée par coordonnée.`,
        proofIdea: String.raw`Preuve d'Etemadi. En écrivant $X_n = X_n^+ - X_n^-$, on suppose $X_n \ge 0$. On **tronque** : $Y_n = X_n \mathbf{1}_{\{X_n \le n\}}$. Comme $\sum_n \mathbb{P}(X_n \neq Y_n) = \sum_n \mathbb{P}(X_1 > n) \le \mathbb{E}[X_1] < +\infty$, Borel-Cantelli montre que presque sûrement $X_n = Y_n$ à partir d'un certain rang : il suffit de traiter $T_n = Y_1 + \dots + Y_n$. Les $Y_n$ sont bornées, et l'on vérifie que $\sum_n \mathrm{Var}(Y_n)/n^2 < +\infty$ ; l'inégalité de Bienaymé-Tchebychev le long de la sous-suite $k_n = \lfloor \alpha^n \rfloor$ ($\alpha > 1$) donne une série convergente, donc par Borel-Cantelli $(T_{k_n} - \mathbb{E}[T_{k_n}])/k_n \to 0$ presque sûrement, puis $T_{k_n}/k_n \to \mathbb{E}[X_1]$. Enfin, la positivité rend $(T_n)$ croissante, ce qui encadre $T_n/n$ pour $k_n \le n \le k_{n+1}$ entre $\frac{1}{\alpha}\mathbb{E}[X_1]$ et $\alpha\,\mathbb{E}[X_1]$ à la limite ; on fait tendre $\alpha$ vers $1$ le long d'une suite.`,
      },
      {
        name: "Réciproque : l'intégrabilité est nécessaire",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires réelles indépendantes et de même loi. Si $\dfrac{S_n}{n}$ converge presque sûrement vers une limite finie, alors $\mathbb{E}|X_1| < +\infty$ (et la limite est $\mathbb{E}[X_1]$). Plus précisément, si $\mathbb{E}|X_1| = +\infty$, alors $\limsup_n \dfrac{|S_n|}{n} = +\infty$ presque sûrement.`,
        proofIdea: String.raw`Si $S_n/n$ converge presque sûrement, alors $\dfrac{X_n}{n} = \dfrac{S_n}{n} - \dfrac{n-1}{n} \cdot \dfrac{S_{n-1}}{n-1} \to 0$ presque sûrement, donc l'événement « $|X_n| \ge n$ pour une infinité de $n$ » est négligeable. Les événements $\{|X_n| \ge n\}$ étant indépendants, le second lemme de Borel-Cantelli impose $\sum_n \mathbb{P}(|X_1| \ge n) = \sum_n \mathbb{P}(|X_n| \ge n) < +\infty$, et $\mathbb{E}|X_1| \le 1 + \sum_{n \ge 1} \mathbb{P}(|X_1| \ge n)$. Pour la forme précise, on applique le même argument aux événements $\{|X_n| \ge An\}$ pour tout entier $A \ge 1$, avec $|X_n| \le |S_n| + |S_{n-1}|$.`,
      },
      {
        name: "Cas positif non intégrable",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires indépendantes, de même loi, à valeurs dans $[0, +\infty[$, avec $\mathbb{E}[X_1] = +\infty$. Alors $\dfrac{S_n}{n} \to +\infty$ presque sûrement.`,
        proofIdea: String.raw`Pour $M \in \mathbb{N}$, les variables $\min(X_n, M)$ sont indépendantes, de même loi et bornées : par la loi forte, presque sûrement $\liminf_n \dfrac{S_n}{n} \ge \lim_n \dfrac{1}{n} \sum_{i=1}^n \min(X_i, M) = \mathbb{E}[\min(X_1, M)]$. Ceci vaut presque sûrement pour tous les entiers $M$ à la fois, et $\mathbb{E}[\min(X_1, M)] \to \mathbb{E}[X_1] = +\infty$ quand $M \to +\infty$ par convergence monotone.`,
      },
      {
        name: "Théorème de Glivenko-Cantelli",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires réelles indépendantes, de même loi, de fonction de répartition $F$, et $F_n$ la fonction de répartition empirique de $X_1, \dots, X_n$. Alors
$$\sup_{x \in \mathbb{R}} |F_n(x) - F(x)| \xrightarrow[n \to +\infty]{} 0 \quad \text{presque sûrement.}$$`,
        proofIdea: String.raw`Pour $x$ fixé, la loi forte appliquée aux variables bornées $\mathbf{1}_{\{X_i \le x\}}$ donne $F_n(x) \to F(x)$ presque sûrement, et de même $F_n(x^-) \to F(x^-)$ avec $\mathbf{1}_{\{X_i < x\}}$. Pour $k \ge 1$, on choisit un nombre **fini** de points $x_1 < \dots < x_p$ (des quantiles d'ordres $j/k$) tels que $F$ varie d'au plus $1/k$ sur chaque intervalle ouvert qu'ils délimitent. Comme $F_n$ et $F$ sont croissantes, l'écart en un point quelconque est contrôlé par les écarts en ces points et leurs limites à gauche, à $1/k$ près : $\limsup_n \sup_x |F_n - F| \le 1/k$ presque sûrement, pour tout $k$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Nombres simplement normaux en base $10$ (Borel) : pour presque tout $x \in [0, 1[$ au sens de la mesure de Lebesgue, chaque chiffre $c \in \{0, \dots, 9\}$ apparaît avec la fréquence limite $\frac{1}{10}$ dans le développement décimal de $x$.`,
        explanation: String.raw`Sur $[0, 1[$ muni de la mesure de Lebesgue, les chiffres $\varepsilon_k(x)$ du développement décimal propre de $x$ sont des variables indépendantes, de loi uniforme sur $\{0, \dots, 9\}$. La loi forte appliquée aux variables bornées $\mathbf{1}_{\{\varepsilon_k = c\}}$, d'espérance $\frac{1}{10}$, donne $\frac{1}{n} \sum_{k=1}^n \mathbf{1}_{\{\varepsilon_k = c\}} \to \frac{1}{10}$ presque partout, et l'on intersecte les dix événements presque sûrs. C'est un résultat d'existence : exhiber un tel $x$ à la main est bien plus délicat.`,
      },
      {
        statement: String.raw`Méthode de Monte-Carlo : si $(U_n)_{n \ge 1}$ sont indépendantes de loi uniforme sur $[0, 1]$ et $f : [0, 1] \to \mathbb{R}$ est borélienne et intégrable, alors $\dfrac{1}{n} \sum_{i=1}^n f(U_i) \to \displaystyle\int_0^1 f(t)\,\mathrm{d}t$ presque sûrement.`,
        explanation: String.raw`Les variables $f(U_i)$ sont indépendantes, de même loi, et intégrables : $\mathbb{E}|f(U_1)| = \int_0^1 |f(t)|\,\mathrm{d}t < +\infty$ par le théorème de transfert, qui donne aussi $\mathbb{E}[f(U_1)] = \int_0^1 f(t)\,\mathrm{d}t$. Aucune régularité de $f$ n'est requise ; la loi forte ne dit rien, en revanche, de la vitesse de convergence.`,
      },
      {
        statement: String.raw`Contre-exemple sans intégrabilité : la loi de Cauchy.`,
        explanation: String.raw`Si les $X_n$ sont indépendantes de loi de Cauchy, de densité $\dfrac{1}{\pi(1 + x^2)}$, alors $\mathbb{E}|X_1| = +\infty$. La fonction caractéristique de $X_1$ est $t \mapsto e^{-|t|}$, donc celle de $S_n/n$ est $\big(e^{-|t|/n}\big)^n = e^{-|t|}$ : $S_n/n$ suit encore la loi de Cauchy, pour tout $n$. La moyenne empirique ne se concentre pas, et par la réciproque $\limsup_n |S_n|/n = +\infty$ presque sûrement.`,
      },
      {
        statement: String.raw`Cas limite : une suite qui vérifie la loi faible mais pas la loi forte.`,
        explanation: String.raw`Soit $(X_n)_{n \ge 2}$ indépendantes avec $\mathbb{P}(X_n = n) = \mathbb{P}(X_n = -n) = \dfrac{1}{2n \ln n}$ et $\mathbb{P}(X_n = 0) = 1 - \dfrac{1}{n \ln n}$, et $S_n = X_2 + \dots + X_n$. Elles sont centrées et $\mathrm{Var}(X_n) = \dfrac{n}{\ln n} = o(n)$, donc $\mathrm{Var}(S_n/n) = \dfrac{1}{n^2} \sum_{k=2}^n \dfrac{k}{\ln k} \to 0$ : par Bienaymé-Tchebychev, $S_n/n \to 0$ en probabilité. Mais $\sum_n \mathbb{P}(|X_n| = n) = \sum_n \dfrac{1}{n \ln n} = +\infty$ : par le second lemme de Borel-Cantelli, presque sûrement $|X_n|/n = 1$ pour une infinité de $n$. Or si $S_n/n$ convergeait, on aurait $X_n/n = S_n/n - S_{n-1}/n \to 0$. Donc $S_n/n$ diverge presque sûrement. Les variables n'ont pas la même loi : pour des variables indépendantes de même loi intégrables, les deux lois sont vraies.`,
      },
    ],
  },
};

export const STRONG_LAW_OF_LARGE_NUMBERS_METHOD: HandwrittenSheet = {
  notion: "strong-law-of-large-numbers",
  kind: "method",
  content: {
    goal: String.raw`Établir la convergence presque sûre d'une suite de variables aléatoires en la ramenant à une moyenne empirique de variables indépendantes de même loi, et identifier sa limite.`,
    whenToUse: String.raw`La quantité étudiée est une somme ou une moyenne $\frac{1}{n} \sum_{i=1}^n f(X_i)$, une fréquence d'apparition, un produit de variables indépendantes (somme après passage au logarithme), un quotient de telles moyennes, ou un estimateur dont on veut montrer la consistance forte.`,
    steps: [
      {
        title: "Faire apparaître une moyenne empirique",
        detail: String.raw`Écrire la quantité comme une fonction continue d'une ou plusieurs moyennes $\frac{1}{n} \sum_{i=1}^n Y_i$ avec $Y_i = f(X_i)$. Une fréquence est la moyenne des indicatrices $\mathbf{1}_{\{X_i \in A\}}$ ; un produit $\prod_{i=1}^n X_i$ de variables strictement positives s'écrit $\exp\big(\sum_{i=1}^n \ln X_i\big)$.`,
      },
      {
        title: "Vérifier les trois hypothèses",
        detail: String.raw`Les $Y_i$ sont **indépendantes** (fonctions mesurables de variables indépendantes), **de même loi**, et **intégrables** : calculer ou majorer $\mathbb{E}|Y_1|$. C'est l'intégrabilité qui demande une vraie vérification ; une variable bornée est toujours intégrable.`,
      },
      {
        title: "Calculer l'espérance et appliquer la loi forte",
        detail: String.raw`Calculer $\mathbb{E}[Y_1]$ par le théorème de transfert, puis conclure : $\frac{1}{n} \sum_{i=1}^n Y_i \to \mathbb{E}[Y_1]$ presque sûrement.`,
      },
      {
        title: "Transporter la convergence",
        detail: String.raw`La convergence presque sûre se compose avec les fonctions continues et passe aux sommes, produits et quotients (limite du dénominateur non nulle) : on raisonne à $\omega$ fixé, sur l'intersection d'un nombre **fini ou dénombrable** d'événements presque sûrs, qui est encore presque sûre.`,
      },
      {
        title: "Si une hypothèse manque",
        detail: String.raw`Variables positives d'espérance infinie : la moyenne tend vers $+\infty$ (troncature par $\min(X_i, M)$). Variables indépendantes de même loi non intégrables : la réciproque montre que, presque sûrement, $S_n/n$ ne converge pas vers une limite finie. Variables indépendantes de lois différentes : revenir à Borel-Cantelli, en majorant $\mathbb{P}(|S_n - \mathbb{E}[S_n]| > n\varepsilon)$ par l'inégalité de Markov avec un moment d'ordre $4$, ou d'ordre $2$ le long d'une sous-suite.`,
      },
    ],
    pitfalls: [
      {
        statement: "Appliquer la loi forte sans vérifier l'intégrabilité.",
        counterexample: String.raw`Pour des variables indépendantes de loi de Cauchy, $S_n/n$ suit la loi de Cauchy pour tout $n$ et ne converge pas presque sûrement, bien que la loi soit symétrique par rapport à $0$ : « $\mathbb{E}[X_1] = 0$ par symétrie » n'a pas de sens ici.`,
      },
      {
        statement: "Oublier l'indépendance : des variables de même loi et intégrables ne suffisent pas.",
        counterexample: String.raw`Si $X_n = X_1$ pour tout $n$, avec $X_1$ de loi de Bernoulli de paramètre $\frac{1}{2}$, alors $S_n/n = X_1$ pour tout $n$ : la moyenne empirique converge vers $X_1$, qui vaut $0$ ou $1$, et non vers $\mathbb{E}[X_1] = \frac{1}{2}$.`,
      },
      {
        statement: "Déduire de la convergence presque sûre la convergence des espérances, ou l'inverse.",
        counterexample: String.raw`Soit $(X_n)$ indépendantes avec $\mathbb{P}(X_n = 0) = \mathbb{P}(X_n = 2) = \frac{1}{2}$ et $P_n = X_1 \cdots X_n$. Alors $\mathbb{E}[P_n] = 1$ pour tout $n$, mais $\mathbb{P}(P_n \neq 0) = 2^{-n}$ est sommable : par Borel-Cantelli, $P_n = 0$ à partir d'un certain rang presque sûrement, donc $P_n \to 0$ presque sûrement.`,
      },
      {
        statement: "Intervertir « presque sûrement » et « pour tout $t$ » quand le paramètre $t$ décrit un ensemble non dénombrable.",
        counterexample: String.raw`Soit $U$ de loi uniforme sur $[0, 1]$. Pour tout $t$ fixé, presque sûrement $U \neq t$ ; mais l'événement « pour tout $t \in [0, 1]$, $U \neq t$ » est vide. C'est pourquoi Glivenko-Cantelli demande un argument (nombre fini de points et monotonie) en plus de la loi forte en chaque $x$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(U_n)_{n \ge 1}$ une suite de variables aléatoires indépendantes de loi uniforme sur $]0, 1]$.

1. Montrer que $G_n = (U_1 U_2 \cdots U_n)^{1/n}$ converge presque sûrement et déterminer sa limite.
2. Même question pour $R_n = \dfrac{U_1^2 + \dots + U_n^2}{U_1 + \dots + U_n}$.
3. On pose $P_n = \prod_{i=1}^n (2U_i)$. Montrer que $\mathbb{E}[P_n] = 1$ pour tout $n$, mais que $P_n \to 0$ presque sûrement.`,
      solution: String.raw`**1.** Comme $U_i > 0$, on a $\ln G_n = \dfrac{1}{n} \sum_{i=1}^n \ln U_i$. Les variables $Y_i = \ln U_i$ sont indépendantes et de même loi, comme fonctions mesurables des $U_i$. Elles sont intégrables : par le théorème de transfert,
$$\mathbb{E}|Y_1| = \int_0^1 |\ln u|\,\mathrm{d}u = -\int_0^1 \ln u\,\mathrm{d}u = -\big[u \ln u - u\big]_0^1 = 1 < +\infty,$$
car $u \ln u \to 0$ quand $u \to 0^+$. De plus $\mathbb{E}[Y_1] = -1$. Par la loi forte des grands nombres, $\ln G_n \to -1$ presque sûrement, et par continuité de l'exponentielle,
$$G_n \xrightarrow[n \to +\infty]{} e^{-1} \quad \text{presque sûrement.}$$
On remarque que la limite n'est pas $\mathbb{E}[U_1] = \frac{1}{2}$ : $e^{-1} < \frac{1}{2}$, conformément à l'inégalité entre moyennes géométrique et arithmétique.

**2.** Les $U_i$ et les $U_i^2$ sont bornées, donc intégrables, avec $\mathbb{E}[U_1] = \int_0^1 u\,\mathrm{d}u = \frac{1}{2}$ et $\mathbb{E}[U_1^2] = \int_0^1 u^2\,\mathrm{d}u = \frac{1}{3}$. La loi forte, appliquée aux deux suites, fournit deux événements presque sûrs $\Omega_1$ et $\Omega_2$ sur lesquels respectivement
$$\frac{1}{n} \sum_{i=1}^n U_i \to \frac{1}{2} \qquad \text{et} \qquad \frac{1}{n} \sum_{i=1}^n U_i^2 \to \frac{1}{3}.$$
Sur $\Omega_1 \cap \Omega_2$, qui est de probabilité $1$, on écrit $R_n$ comme quotient des deux moyennes (le dénominateur est strictement positif et sa limite est non nulle) :
$$R_n = \frac{\frac{1}{n} \sum_{i=1}^n U_i^2}{\frac{1}{n} \sum_{i=1}^n U_i} \xrightarrow[n \to +\infty]{} \frac{1/3}{1/2} = \frac{2}{3} \quad \text{presque sûrement.}$$

**3.** Par indépendance, $\mathbb{E}[P_n] = \prod_{i=1}^n \mathbb{E}[2U_i] = \prod_{i=1}^n \big(2 \cdot \tfrac{1}{2}\big) = 1$. D'autre part, d'après la question 1,
$$\frac{1}{n} \ln P_n = \ln 2 + \frac{1}{n} \sum_{i=1}^n \ln U_i \xrightarrow[n \to +\infty]{} \ln 2 - 1 \quad \text{presque sûrement,}$$
et $\ln 2 - 1 < 0$ puisque $2 < e$. Posons $c = \dfrac{1 - \ln 2}{2} > 0$. Pour presque tout $\omega$, il existe un rang $N(\omega)$ tel que $\frac{1}{n} \ln P_n(\omega) \le -c$ pour tout $n \ge N(\omega)$, c'est-à-dire $0 < P_n(\omega) \le e^{-cn}$. Donc $P_n \to 0$ presque sûrement, et même exponentiellement vite.

Il n'y a pas de contradiction avec $\mathbb{E}[P_n] = 1$ : la convergence presque sûre n'entraîne pas celle des espérances (la suite $(P_n)$ n'est pas dominée par une variable intégrable). L'espérance de $P_n$ est portée par des événements de plus en plus rares où $P_n$ est très grand.`,
    },
  },
};

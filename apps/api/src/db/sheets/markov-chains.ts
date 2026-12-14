import type { HandwrittenSheet } from "./define.ts";

export const MARKOV_CHAINS_COURSE: HandwrittenSheet = {
  notion: "markov-chains",
  kind: "course",
  content: {
    intro: String.raw`Une chaîne de Markov est une suite aléatoire dont l'évolution future ne dépend du passé qu'à travers l'état présent : toute sa loi est codée par une loi initiale et une matrice de transition. L'étude porte sur le comportement en temps long : retours en un état, probabilité invariante, convergence vers l'équilibre.`,
    definitions: [
      {
        term: "Chaîne de Markov homogène, matrice de transition",
        statement: String.raw`Soit $E$ un ensemble fini ou dénombrable. Une **matrice stochastique** sur $E$ est une famille $P = (P(x, y))_{x, y \in E}$ de réels positifs telle que $\sum_{y \in E} P(x, y) = 1$ pour tout $x$. Une suite $(X_n)_{n \in \mathbb{N}}$ de variables aléatoires à valeurs dans $E$ est une **chaîne de Markov** (homogène) de loi initiale $\mu$ et de matrice de transition $P$ si, pour tous $n \in \mathbb{N}$ et $x_0, \dots, x_n \in E$,
$$\mathbb{P}(X_0 = x_0, \dots, X_n = x_n) = \mu(x_0)\, P(x_0, x_1) \cdots P(x_{n-1}, x_n).$$

Cela équivaut à : $X_0$ est de loi $\mu$ et $\mathbb{P}(X_{n+1} = y \mid X_0 = x_0, \dots, X_n = x) = P(x, y)$ dès que le conditionnement a un sens. La loi de $X_n$ est le vecteur ligne $\mu P^n$. On note $\mathbb{P}_x$ et $\mathbb{E}_x$ la probabilité et l'espérance quand $X_0 = x$.`,
      },
      {
        term: "Irréductibilité, période",
        statement: String.raw`L'état $x$ **conduit à** $y$ s'il existe $n \ge 0$ tel que $P^n(x, y) > 0$ ; $x$ et $y$ **communiquent** si chacun conduit à l'autre. C'est une relation d'équivalence, dont les classes sont les **classes de communication**. La chaîne est **irréductible** s'il n'y a qu'une seule classe.

La **période** de $x$ est le pgcd de $\{n \ge 1 : P^n(x, x) > 0\}$ (quand cet ensemble n'est pas vide). Deux états qui communiquent ont la même période ; une chaîne irréductible est **apériodique** si cette période commune vaut $1$.`,
      },
      {
        term: "État récurrent, transient",
        statement: String.raw`Soit $T_x = \inf\{n \ge 1 : X_n = x\}$ le temps de retour en $x$ (avec $\inf \emptyset = +\infty$). L'état $x$ est **récurrent** si $\mathbb{P}_x(T_x < +\infty) = 1$, **transient** sinon. Un état récurrent est **récurrent positif** si $\mathbb{E}_x[T_x] < +\infty$, **récurrent nul** si $\mathbb{E}_x[T_x] = +\infty$.`,
      },
      {
        term: "Mesure invariante, probabilité invariante",
        statement: String.raw`Une **mesure invariante** est une fonction $\pi : E \to [0, +\infty[$ non identiquement nulle telle que $\pi P = \pi$, c'est-à-dire
$$\forall y \in E, \quad \pi(y) = \sum_{x \in E} \pi(x)\, P(x, y).$$

C'est une **probabilité invariante** si de plus $\sum_x \pi(x) = 1$ : si $X_0$ est de loi $\pi$, alors $X_n$ est de loi $\pi$ pour tout $n$. La mesure $\pi$ est **réversible** si $\pi(x) P(x, y) = \pi(y) P(y, x)$ pour tous $x, y$ ; une mesure réversible est invariante (sommer sur $x$).`,
      },
    ],
    theorems: [
      {
        name: "Propriété de Markov et relation de Chapman-Kolmogorov",
        statement: String.raw`Soit $(X_n)$ une chaîne de Markov de matrice $P$, et $n \in \mathbb{N}$, $x \in E$ tels que $\mathbb{P}(X_n = x) > 0$. Conditionnellement à $\{X_n = x\}$, la suite $(X_{n+k})_{k \ge 0}$ est une chaîne de Markov de matrice $P$ issue de $x$, indépendante de $(X_0, \dots, X_n)$. En particulier, pour tout $m \ge 0$,
$$\mathbb{P}(X_{n+m} = y \mid X_n = x) = P^m(x, y), \qquad P^{n+m}(x, y) = \sum_{z \in E} P^n(x, z)\, P^m(z, y).$$`,
        proofIdea: String.raw`La formule produit de la définition donne la probabilité de toute trajectoire finie : en divisant par $\mathbb{P}(X_0 = x_0, \dots, X_n = x)$, il reste le produit $P(x, y_1) \cdots P(y_{k-1}, y_k)$, qui ne dépend pas de $x_0, \dots, x_{n-1}$. Sommer sur les états intermédiaires donne les coefficients du produit matriciel $P^m$.`,
      },
      {
        name: "Critère de récurrence",
        statement: String.raw`Un état $x$ est récurrent si et seulement si $\sum_{n \ge 0} P^n(x, x) = +\infty$. Si $x$ est récurrent et conduit à $y$, alors $y$ est récurrent et conduit à $x$ : dans une classe de communication, les états sont tous récurrents ou tous transients. Une chaîne irréductible sur un espace d'états **fini** est récurrente.`,
        proofIdea: String.raw`Soit $N_x = \sum_{n \ge 0} \mathbf{1}_{\{X_n = x\}}$ le nombre de visites en $x$, d'espérance $\mathbb{E}_x[N_x] = \sum_n P^n(x, x)$. Par la propriété de Markov appliquée aux temps de retour successifs (propriété de Markov forte), $\mathbb{P}_x(N_x \ge k + 1) = \mathbb{P}_x(T_x < +\infty)^k$ : $N_x$ est infini presque sûrement si $x$ est récurrent, géométrique d'espérance finie sinon. La propriété de classe vient de $P^{a+n+b}(y, y) \ge P^a(y, x)\, P^n(x, x)\, P^b(x, y)$. Si $E$ est fini, $\sum_y N_y = +\infty$ impose $\mathbb{E}_x[N_y] = +\infty$ pour un $y$, et $\mathbb{E}_x[N_y] \le \mathbb{E}_y[N_y]$.`,
      },
      {
        name: "Existence et unicité de la probabilité invariante",
        statement: String.raw`Soit $P$ une matrice de transition **irréductible**.

- Si la chaîne est récurrente, elle admet une mesure invariante, unique à une constante multiplicative près, et qui charge tous les états.
- Elle admet une probabilité invariante si et seulement si un état (ou, de façon équivalente, tout état) est récurrent positif. Cette probabilité $\pi$ est alors unique, et
$$\forall x \in E, \quad \pi(x) = \frac{1}{\mathbb{E}_x[T_x]} > 0.$$
- Si $E$ est fini, c'est toujours le cas.`,
        proofIdea: String.raw`On fixe $x$ récurrent et on compte les visites pendant une excursion : $\nu_x(y) = \mathbb{E}_x\big[\sum_{n=0}^{T_x - 1} \mathbf{1}_{\{X_n = y\}}\big]$. Comme $X_0 = X_{T_x} = x$, on peut compter de $1$ à $T_x$ au lieu de $0$ à $T_x - 1$, et la propriété de Markov donne $\nu_x P = \nu_x$. On a $\nu_x(x) = 1$ et la masse totale de $\nu_x$ est $\mathbb{E}_x[T_x]$ : elle est finie exactement quand $x$ est récurrent positif, et la normalisation donne $\pi(x) = 1 / \mathbb{E}_x[T_x]$. L'unicité s'obtient en comparant une mesure invariante quelconque à $\nu_x$. Réciproquement, s'il existe une probabilité invariante $\pi$, la chaîne ne peut pas être transiente (on aurait $P^n(x, y) \to 0$, donc $\pi(y) = \sum_x \pi(x) P^n(x, y) \to 0$ par convergence dominée).`,
      },
      {
        name: "Théorème ergodique",
        statement: String.raw`Soit $(X_n)$ une chaîne irréductible récurrente positive, de probabilité invariante $\pi$. Pour toute loi initiale et toute fonction $f : E \to \mathbb{R}$ telle que $\sum_x |f(x)|\, \pi(x) < +\infty$,
$$\frac{1}{n} \sum_{k=0}^{n-1} f(X_k) \xrightarrow[n \to +\infty]{} \sum_{x \in E} f(x)\, \pi(x) \quad \text{presque sûrement.}$$

En particulier, la proportion du temps passé en $x$ tend presque sûrement vers $\pi(x)$.`,
        proofIdea: String.raw`On découpe la trajectoire en excursions entre deux passages successifs en un état $x$ fixé. Par la propriété de Markov forte, ces excursions sont indépendantes et de même loi : la loi forte des grands nombres s'applique aux sommes de $f$ sur chaque excursion (d'espérance $\sum_y f(y) \nu_x(y)$) et aux longueurs des excursions (d'espérance $\mathbb{E}_x[T_x]$). Le quotient des deux limites est $\sum_y f(y) \pi(y)$.`,
      },
      {
        name: "Convergence vers l'équilibre",
        statement: String.raw`Soit $(X_n)$ une chaîne irréductible, récurrente positive et **apériodique**, de probabilité invariante $\pi$. Pour toute loi initiale,
$$\sum_{y \in E} \big| \mathbb{P}(X_n = y) - \pi(y) \big| \xrightarrow[n \to +\infty]{} 0.$$

En particulier $P^n(x, y) \to \pi(y)$ pour tous $x, y \in E$.`,
        proofIdea: String.raw`Par couplage : soit $(Y_n)$ une chaîne de matrice $P$ et de loi initiale $\pi$, indépendante de $(X_n)$. Le couple $(X_n, Y_n)$ est une chaîne de Markov sur $E \times E$, irréductible grâce à l'apériodicité (on a $P^n(x, x) > 0$ pour tout $n$ assez grand), et récurrente positive car $\pi \otimes \pi$ est une probabilité invariante. Elle atteint donc presque sûrement la diagonale, en un temps $T$ fini. Après $T$, on fait suivre à $X$ la trajectoire de $Y$ sans changer sa loi, d'où $\sum_y |\mathbb{P}(X_n = y) - \pi(y)| \le 2\, \mathbb{P}(T > n) \to 0$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Chaîne à deux états : $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$ avec $a, b \in \,]0, 1[$.`,
        explanation: String.raw`La chaîne est irréductible et apériodique. La probabilité invariante est $\pi = \big(\frac{b}{a+b}, \frac{a}{a+b}\big)$ : on vérifie $\pi(1)\, a = \pi(2)\, b$ (elle est réversible). En notant $\Pi$ la matrice dont les deux lignes valent $\pi$, on a $P = \Pi + (1 - a - b)(I - \Pi)$ avec $\Pi^2 = \Pi$, donc
$$P^n = \Pi + (1 - a - b)^n (I - \Pi).$$
Comme $|1 - a - b| < 1$, $P^n \to \Pi$ à vitesse géométrique.`,
      },
      {
        statement: String.raw`Marche aléatoire simple sur $\mathbb{Z}$ : $P(x, x+1) = p$, $P(x, x-1) = q = 1 - p$, avec $p \in \,]0, 1[$.`,
        explanation: String.raw`La chaîne est irréductible, de période $2$, et $P^{2n}(0, 0) = \binom{2n}{n} (pq)^n \sim \frac{(4pq)^n}{\sqrt{\pi n}}$ par la formule de Stirling. Si $p \ne \frac{1}{2}$, alors $4pq < 1$, la série converge : la marche est transiente. Si $p = \frac{1}{2}$, la série diverge : la marche est récurrente. Cas limite : elle est alors **récurrente nulle**, car la mesure de comptage est invariante, donc toute mesure invariante lui est proportionnelle et est de masse infinie. Il n'y a pas de probabilité invariante.`,
      },
      {
        statement: String.raw`Sans apériodicité, pas de convergence : $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$.`,
        explanation: String.raw`La chaîne est irréductible, de période $2$, de probabilité invariante $\pi = \big(\frac{1}{2}, \frac{1}{2}\big)$. Mais $P^n$ vaut $I$ pour $n$ pair et $P$ pour $n$ impair : $P^n(1, 1)$ alterne entre $1$ et $0$ et ne converge pas. Le théorème ergodique reste vrai : la proportion du temps passé dans l'état $1$ tend vers $\frac{1}{2}$.`,
      },
      {
        statement: String.raw`Sans irréductibilité, pas d'unicité : la ruine du joueur sur $\{0, 1, \dots, N\}$, avec $P(0, 0) = P(N, N) = 1$ et $P(k, k+1) = P(k, k-1) = \frac{1}{2}$ pour $0 < k < N$.`,
        explanation: String.raw`Les classes sont $\{0\}$ et $\{N\}$ (récurrentes, absorbantes) et $\{1, \dots, N-1\}$ (transiente). Les probabilités invariantes sont exactement les $\lambda \delta_0 + (1 - \lambda) \delta_N$, $\lambda \in [0, 1]$. La fonction $h(k) = \mathbb{P}_k(\text{atteindre } N \text{ avant } 0)$ vérifie $h(k) = \frac{1}{2} h(k-1) + \frac{1}{2} h(k+1)$, $h(0) = 0$, $h(N) = 1$ : elle est affine, donc $h(k) = \frac{k}{N}$.`,
      },
    ],
  },
};

export const MARKOV_CHAINS_METHOD: HandwrittenSheet = {
  notion: "markov-chains",
  kind: "method",
  content: {
    goal: String.raw`Étudier une chaîne de Markov donnée par sa matrice de transition : classer ses états, calculer sa probabilité invariante, et en déduire son comportement en temps long (limite de $P^n$, fréquences de visite, temps moyens de retour, probabilités d'atteinte).`,
    whenToUse: String.raw`L'énoncé décrit une évolution aléatoire « sans mémoire » (marche aléatoire, urne, file d'attente, jeu) et demande une loi limite, une proportion de temps, un temps moyen de retour ou la probabilité d'atteindre un état avant un autre.`,
    steps: [
      {
        title: "Dessiner le graphe et classer les états",
        detail: String.raw`Tracer une flèche $x \to y$ quand $P(x, y) > 0$, lire les classes de communication. Sur un espace fini : une classe **fermée** (aucune flèche ne sort) est récurrente positive, une classe non fermée est transiente. Sur un espace infini, l'irréductibilité ne dit rien de la récurrence : utiliser $\sum_n P^n(x, x)$ ou l'existence d'une probabilité invariante.`,
      },
      {
        title: "Déterminer la période",
        detail: String.raw`Pour une chaîne irréductible, il suffit de regarder un état. Une boucle $P(x, x) > 0$, ou deux cycles passant par $x$ de longueurs premières entre elles, donnent l'apériodicité.`,
      },
      {
        title: "Calculer la probabilité invariante",
        detail: String.raw`Résoudre le système $\pi(y) = \sum_x \pi(x) P(x, y)$ (une équation par **colonne** de $P$) avec $\sum_x \pi(x) = 1$. Raccourci : chercher d'abord une mesure réversible, $\pi(x) P(x, y) = \pi(y) P(y, x)$ ; cela réussit toujours pour une chaîne de naissance et de mort (sauts de $\pm 1$ sur un intervalle d'entiers). Sur un espace infini, vérifier que la solution est sommable.`,
      },
      {
        title: "Conclure avec le bon théorème",
        detail: String.raw`Irréductible et récurrente positive : $\mathbb{E}_x[T_x] = \frac{1}{\pi(x)}$ et les fréquences de visite tendent vers $\pi$ (théorème ergodique). Si de plus la chaîne est apériodique : $P^n(x, y) \to \pi(y)$. Citer chaque hypothèse au moment où elle sert.`,
      },
      {
        title: "Probabilités et temps d'atteinte : conditionner par le premier pas",
        detail: String.raw`Pour $h(x) = \mathbb{P}_x(\text{atteindre } A \text{ avant } B)$, la propriété de Markov au temps $1$ donne $h(x) = \sum_y P(x, y)\, h(y)$ pour $x \notin A \cup B$, avec $h = 1$ sur $A$ et $h = 0$ sur $B$. Pour le temps moyen d'atteinte $m(x) = \mathbb{E}_x[\text{temps d'atteinte de } A]$ : $m(x) = 1 + \sum_y P(x, y)\, m(y)$ hors de $A$, et $m = 0$ sur $A$. Sur un espace fini où tout état conduit à $A \cup B$ (resp. à $A$), ces systèmes linéaires ont une unique solution.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Résoudre $P v = v$ au lieu de $\pi P = \pi$ : la probabilité invariante est un vecteur propre **à gauche**.`,
        counterexample: String.raw`Pour $P = \begin{pmatrix} 1/2 & 1/2 \\ 1/4 & 3/4 \end{pmatrix}$, les solutions de $P v = v$ sont les vecteurs constants (c'est vrai pour toute matrice stochastique irréductible finie), alors que la probabilité invariante est $\pi = \big(\frac{1}{3}, \frac{2}{3}\big)$.`,
      },
      {
        statement: String.raw`Affirmer $P^n(x, y) \to \pi(y)$ sans vérifier l'apériodicité.`,
        counterexample: String.raw`Marche aléatoire simple sur $\mathbb{Z}/4\mathbb{Z}$ (un pas de $\pm 1$ avec probabilité $\frac{1}{2}$) : $\pi$ est uniforme, mais $P^n(0, 0)$ vaut $0$ pour $n$ impair et $\frac{1}{2}$ pour $n \ge 2$ pair. Il ne converge pas vers $\frac{1}{4}$.`,
      },
      {
        statement: String.raw`Croire qu'une chaîne irréductible a toujours une probabilité invariante : c'est vrai sur un espace fini, faux sur un espace infini.`,
        counterexample: String.raw`La marche aléatoire simple symétrique sur $\mathbb{Z}$ est irréductible et récurrente, mais ses mesures invariantes sont les multiples de la mesure de comptage, de masse infinie.`,
      },
      {
        statement: String.raw`Parler de « la » probabilité invariante d'une chaîne qui n'est pas irréductible.`,
        counterexample: String.raw`Pour $P = I_2$, toute probabilité sur $\{1, 2\}$ est invariante, et la limite de la loi de $X_n$ dépend de la loi initiale.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $p \in \,]0, 1[$, $q = 1 - p$ et $\rho = \frac{p}{q}$. On considère la chaîne de Markov sur $\mathbb{N}$ de transitions
$$P(0, 0) = q, \quad P(0, 1) = p, \qquad P(k, k+1) = p, \quad P(k, k-1) = q \quad (k \ge 1).$$

1. Montrer que la chaîne est irréductible et apériodique.
2. Déterminer toutes ses mesures invariantes. Pour quelles valeurs de $p$ existe-t-il une probabilité invariante ?
3. On suppose $p < \frac{1}{2}$. Déterminer $\mathbb{E}_0[T_0]$, la limite de $\mathbb{P}_0(X_n = k)$ quand $n \to +\infty$, et la limite presque sûre de la proportion du temps passé en $0$.`,
      solution: String.raw`**1.** Pour tout $k$, $P(k, k+1) = p > 0$ et $P(k+1, k) = q > 0$ : deux états quelconques communiquent, la chaîne est irréductible. Comme $P(0, 0) = q > 0$, l'état $0$ est de période $1$ ; par irréductibilité, la chaîne est apériodique.

**2.** Soit $\pi$ une mesure invariante. L'équation en $y = 0$ s'écrit $\pi(0) = q\, \pi(0) + q\, \pi(1)$, soit $q\, \pi(1) = p\, \pi(0)$. Pour $k \ge 1$, l'équation en $y = k$ s'écrit
$$\pi(k) = p\, \pi(k-1) + q\, \pi(k+1).$$
Montrons par récurrence que $q\, \pi(k+1) = p\, \pi(k)$ pour tout $k \ge 0$. C'est vrai pour $k = 0$. Si $q\, \pi(k) = p\, \pi(k-1)$ avec $k \ge 1$, alors
$$q\, \pi(k+1) = \pi(k) - p\, \pi(k-1) = \pi(k) - q\, \pi(k) = p\, \pi(k).$$
Donc $\pi(k) = \pi(0)\, \rho^k$ pour tout $k$. Réciproquement, pour $c > 0$, la mesure $\pi(k) = c\, \rho^k$ vérifie $\pi(k) P(k, k+1) = \pi(k+1) P(k+1, k)$ : elle est réversible, donc invariante. Les mesures invariantes sont exactement les $k \mapsto c\, \rho^k$, $c > 0$.

Une telle mesure est de masse finie si et seulement si $\sum_k \rho^k < +\infty$, c'est-à-dire $\rho < 1$, soit $p < \frac{1}{2}$. Dans ce cas $\sum_k \rho^k = \frac{1}{1 - \rho}$ et l'unique probabilité invariante est la loi géométrique
$$\pi(k) = (1 - \rho)\, \rho^k, \quad k \in \mathbb{N}.$$
Si $p \ge \frac{1}{2}$, il n'y a pas de probabilité invariante : la chaîne, irréductible, n'est pas récurrente positive.

**3.** Pour $p < \frac{1}{2}$, la chaîne est irréductible et admet une probabilité invariante : elle est récurrente positive et
$$\mathbb{E}_0[T_0] = \frac{1}{\pi(0)} = \frac{1}{1 - \rho} = \frac{q}{q - p} = \frac{1 - p}{1 - 2p}.$$
Elle est de plus apériodique, donc le théorème de convergence vers l'équilibre donne, pour tout $k \in \mathbb{N}$,
$$\mathbb{P}_0(X_n = k) = P^n(0, k) \xrightarrow[n \to +\infty]{} (1 - \rho)\, \rho^k.$$
Enfin, le théorème ergodique appliqué à $f = \mathbf{1}_{\{0\}}$ donne
$$\frac{1}{n} \sum_{j=0}^{n-1} \mathbf{1}_{\{X_j = 0\}} \xrightarrow[n \to +\infty]{} \pi(0) = 1 - \rho = \frac{1 - 2p}{1 - p} \quad \text{presque sûrement.}$$

Par exemple, pour $p = \frac{1}{3}$ : $\rho = \frac{1}{2}$, $\pi(k) = 2^{-(k+1)}$, la chaîne passe asymptotiquement la moitié du temps en $0$ et y revient en moyenne en $2$ pas.`,
    },
  },
};

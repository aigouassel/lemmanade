import type { HandwrittenSheet } from "./define.ts";

export const RECURRENCE_TRANSIENCE_COURSE: HandwrittenSheet = {
  notion: "recurrence-transience",
  kind: "course",
  content: {
    intro: String.raw`Un état d'une chaîne de Markov est récurrent si la chaîne y revient presque sûrement, transient sinon : dans le premier cas elle y repasse une infinité de fois, dans le second un nombre fini de fois seulement. Cette classification décrit le comportement en temps long de la chaîne et conditionne l'existence d'une probabilité invariante.`,
    definitions: [
      {
        term: "Temps de retour, état récurrent, état transient",
        statement: String.raw`Soit $(X_n)_{n \ge 0}$ une chaîne de Markov homogène sur un espace d'états $E$ dénombrable, de matrice de transition $P$ ; on note $\mathbb{P}_x$ la loi de la chaîne issue de $x$. Le **temps de retour** en $x \in E$ est
$$T_x = \inf\{n \ge 1 : X_n = x\} \in \mathbb{N}^* \cup \{+\infty\}.$$
L'état $x$ est **récurrent** si $\mathbb{P}_x(T_x < +\infty) = 1$, **transient** (ou transitoire) si $\mathbb{P}_x(T_x < +\infty) < 1$.`,
      },
      {
        term: "Nombre de visites, noyau potentiel",
        statement: String.raw`Le **nombre de visites** en $y$ est $N_y = \sum_{n \ge 0} \mathbf{1}_{\{X_n = y\}} \in \mathbb{N} \cup \{+\infty\}$. Le **noyau potentiel** (ou fonction de Green) est
$$G(x, y) = \mathbb{E}_x[N_y] = \sum_{n \ge 0} P^n(x, y) \in [0, +\infty].$$
Par la propriété de Markov forte au temps $T_y$, pour $x \neq y$ : $G(x, y) = \mathbb{P}_x(T_y < +\infty)\, G(y, y)$.`,
      },
      {
        term: "Récurrence positive, récurrence nulle",
        statement: String.raw`Un état récurrent $x$ est **récurrent positif** si $\mathbb{E}_x[T_x] < +\infty$, **récurrent nul** si $\mathbb{E}_x[T_x] = +\infty$. Une chaîne irréductible est dite récurrente (resp. transiente, récurrente positive, récurrente nulle) si tous ses états le sont.`,
      },
    ],
    theorems: [
      {
        name: "Dichotomie récurrence / transience",
        statement: String.raw`Soit $x \in E$ et $\rho = \mathbb{P}_x(T_x < +\infty)$. Sous $\mathbb{P}_x$, pour tout $k \ge 1$, $\mathbb{P}_x(N_x \ge k) = \rho^{k-1}$. Par conséquent :

- $x$ est récurrent si et seulement si $N_x = +\infty$ $\mathbb{P}_x$-presque sûrement, si et seulement si $G(x, x) = \sum_{n \ge 0} P^n(x, x) = +\infty$ ;
- $x$ est transient si et seulement si $N_x < +\infty$ $\mathbb{P}_x$-presque sûrement, si et seulement si $G(x, x) < +\infty$ ; alors $N_x$ suit sous $\mathbb{P}_x$ la loi géométrique de paramètre $1 - \rho$ sur $\mathbb{N}^*$ et $G(x, x) = \frac{1}{1 - \rho}$.`,
        proofIdea: String.raw`On applique la propriété de Markov forte au temps d'arrêt $T_x$ : sur $\{T_x < +\infty\}$, la chaîne repart de $x$ indépendamment du passé. Avoir au moins $k + 1$ visites, c'est revenir une fois puis avoir au moins $k$ visites pour la chaîne décalée, d'où $\mathbb{P}_x(N_x \ge k + 1) = \rho\, \mathbb{P}_x(N_x \ge k)$. On somme ensuite : $\mathbb{E}_x[N_x] = \sum_{k \ge 1} \rho^{k-1}$, fini si et seulement si $\rho < 1$.`,
      },
      {
        name: "La récurrence est une propriété de classe",
        statement: String.raw`Soit $x$ un état récurrent et $y \neq x$ tel que $x$ mène à $y$ (il existe $n$ avec $P^n(x, y) > 0$). Alors $y$ est récurrent, $y$ mène à $x$, et $\mathbb{P}_x(T_y < +\infty) = \mathbb{P}_y(T_x < +\infty) = 1$.

En particulier, les états d'une même classe de communication sont tous récurrents ou tous transients, une classe récurrente est fermée, et une chaîne irréductible récurrente visite presque sûrement chaque état une infinité de fois, quelle que soit la loi initiale.`,
        proofIdea: String.raw`Un chemin de longueur minimale de $x$ à $y$ ne repasse pas par $x$ : avec probabilité strictement positive, la chaîne issue de $x$ atteint $y$ avant de revenir en $x$. Si l'on avait $\mathbb{P}_y(T_x = +\infty) > 0$, elle aurait alors une probabilité strictement positive de ne jamais revenir en $x$, ce qui contredit la récurrence : donc $\mathbb{P}_y(T_x < +\infty) = 1$. On choisit ensuite $k, m$ avec $P^k(x, y) > 0$ et $P^m(y, x) > 0$ : l'inégalité $P^{m+n+k}(y, y) \ge P^m(y, x)\, P^n(x, x)\, P^k(x, y)$, sommée sur $n$, donne $G(y, y) = +\infty$. Enfin on échange les rôles de $x$ et $y$.`,
      },
      {
        name: "Espace d'états fini",
        statement: String.raw`Une chaîne de Markov irréductible sur un espace d'états **fini** est récurrente. Plus généralement, toute classe de communication finie et fermée est récurrente.`,
        proofIdea: String.raw`Partant de $x$, on a $\sum_{y \in E} N_y = +\infty$ (chaque instant compte pour une visite). Comme $E$ est fini, $\sum_{y} G(x, y) = +\infty$ impose $G(x, y) = +\infty$ pour un certain $y$. Or $G(x, y) \le G(y, y)$, donc $y$ est récurrent, et tous les états le sont par irréductibilité.`,
      },
      {
        name: "Théorème de Pólya",
        statement: String.raw`La marche aléatoire simple sur $\mathbb{Z}^d$ (chacun des $2d$ voisins est choisi avec probabilité $\frac{1}{2d}$) est récurrente si $d \le 2$ et transiente si $d \ge 3$.`,
        proofIdea: String.raw`La chaîne est irréductible : on étudie $\sum_n P^{2n}(0, 0)$ (les retours n'ont lieu qu'aux instants pairs). Pour $d = 1$, $P^{2n}(0, 0) = \binom{2n}{n} 2^{-2n} \sim \frac{1}{\sqrt{\pi n}}$ par la formule de Stirling : série divergente. Pour $d = 2$, les coordonnées $X_n + Y_n$ et $X_n - Y_n$ sont deux marches simples indépendantes sur $\mathbb{Z}$, donc $P^{2n}(0, 0) = \big(\binom{2n}{n} 2^{-2n}\big)^2 \sim \frac{1}{\pi n}$ : série encore divergente. Pour $d = 3$,
$$P^{2n}(0, 0) = \binom{2n}{n} 2^{-2n} \sum_{i + j + k = n} \Big(\frac{n!}{i!\, j!\, k!}\, 3^{-n}\Big)^2 \le \binom{2n}{n} 2^{-2n} \max_{i + j + k = n} \frac{n!}{i!\, j!\, k!}\, 3^{-n},$$
et ce maximum, atteint près de $i = j = k = n/3$, est un $O(1/n)$ par Stirling : $P^{2n}(0, 0) = O(n^{-3/2})$, série convergente. En dimension $d \ge 4$, le même type d'estimation donne $P^{2n}(0, 0) = O(n^{-d/2})$.`,
      },
      {
        name: "Récurrence positive et probabilité invariante",
        statement: String.raw`Soit une chaîne de Markov irréductible sur $E$ dénombrable.

- Si elle est récurrente, elle admet une mesure invariante non nulle (une famille $\nu = (\nu(y))_{y \in E}$ de réels positifs avec $\nu P = \nu$), unique à une constante multiplicative près, et strictement positive en tout point.
- Les propriétés suivantes sont équivalentes : (i) un état est récurrent positif ; (ii) tous les états sont récurrents positifs ; (iii) il existe une probabilité invariante $\pi$. Dans ce cas $\pi$ est unique et $\pi(x) = \dfrac{1}{\mathbb{E}_x[T_x]}$ pour tout $x \in E$.`,
        proofIdea: String.raw`Si $x$ est récurrent, on pose $\nu_x(y) = \mathbb{E}_x\big[\sum_{n=0}^{T_x - 1} \mathbf{1}_{\{X_n = y\}}\big]$, nombre moyen de visites en $y$ au cours d'une excursion hors de $x$. La propriété de Markov montre que $\nu_x$ est invariante ; sa masse totale est $\mathbb{E}_x[T_x]$ et $\nu_x(x) = 1$. L'unicité s'obtient en itérant l'équation $\nu = \nu P$ pour comparer une mesure invariante à $\nu_x$. La mesure $\nu_x$ est donc normalisable en une probabilité si et seulement si $\mathbb{E}_x[T_x] < +\infty$, et alors $\pi(x) = \nu_x(x) / \mathbb{E}_x[T_x]$. Réciproquement, une chaîne transiente n'a pas de probabilité invariante : $P^n(x, y) \to 0$ et, par convergence dominée dans $\pi(y) = \sum_x \pi(x) P^n(x, y)$, on aurait $\pi = 0$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La marche biaisée sur $\mathbb{Z}$ ($P(x, x+1) = p$, $P(x, x-1) = q = 1 - p$ avec $p \neq \frac{1}{2}$) est transiente.`,
        explanation: String.raw`Elle est irréductible et $P^{2n}(0, 0) = \binom{2n}{n} (pq)^n \le (4pq)^n$, avec $4pq < 1$ puisque $p \neq \frac{1}{2}$ : la série $\sum_n P^n(0, 0)$ converge. On le voit aussi par la loi forte des grands nombres : $X_n / n \to p - q \neq 0$ presque sûrement, donc $|X_n| \to +\infty$ et $0$ n'est visité qu'un nombre fini de fois.`,
      },
      {
        statement: String.raw`Cas limite : la marche simple sur $\mathbb{Z}$ est récurrente **nulle**.`,
        explanation: String.raw`Elle est récurrente (Pólya, $d = 1$). Une mesure invariante $\nu$ vérifie $\nu(x) = \frac{1}{2}\big(\nu(x-1) + \nu(x+1)\big)$, donc $\nu(x) = a + bx$, et la positivité sur $\mathbb{Z}$ impose $b = 0$ : les mesures invariantes sont les multiples de la mesure de comptage, de masse infinie. Il n'y a pas de probabilité invariante, donc $\mathbb{E}_0[T_0] = +\infty$ : la marche revient presque sûrement en $0$, mais en un temps d'espérance infinie.`,
      },
      {
        statement: String.raw`Sans irréductibilité, états récurrents et transients coexistent : la ruine du joueur sur $\{0, \dots, N\}$ ($N \ge 2$), où $0$ et $N$ sont absorbants et $P(x, x \pm 1) = \frac{1}{2}$ pour $0 < x < N$.`,
        explanation: String.raw`Les états $0$ et $N$ sont récurrents ($T_0 = 1$ sous $\mathbb{P}_0$). Pour $0 < x < N$, la chaîne issue de $x$ descend directement jusqu'en $0$ avec probabilité $2^{-x} > 0$ et ne revient alors jamais en $x$ : $\mathbb{P}_x(T_x = +\infty) > 0$, donc $x$ est transient. L'espace est fini, mais la classe $\{1, \dots, N-1\}$ n'est pas fermée.`,
      },
    ],
  },
};

export const RECURRENCE_TRANSIENCE_METHOD: HandwrittenSheet = {
  notion: "recurrence-transience",
  kind: "method",
  content: {
    goal: String.raw`Déterminer la nature des états d'une chaîne de Markov : transients, récurrents nuls ou récurrents positifs.`,
    whenToUse: String.raw`L'énoncé demande de classer les états, de dire si la chaîne revient presque sûrement en un point, si elle visite un état une infinité de fois, si le temps de retour est intégrable, ou si une probabilité invariante existe.`,
    steps: [
      {
        title: "Se ramener à un état par classe",
        detail: String.raw`Déterminer les classes de communication. Une classe **non fermée** est transiente (un état récurrent ne mène qu'à des états qui mènent à lui). Une classe **fermée et finie** est récurrente. Il ne reste à étudier que les classes fermées infinies, et pour chacune un seul état bien choisi suffit ; si la chaîne est irréductible, un seul état donne la nature de tous.`,
      },
      {
        title: "Critère de la série",
        detail: String.raw`Quand $P^n(x, x)$ se calcule (marches aléatoires, dénombrement de chemins), en chercher un équivalent ou un encadrement, souvent par la formule de Stirling, puis conclure : $x$ est récurrent si et seulement si $\sum_n P^n(x, x) = +\infty$.`,
      },
      {
        title: "Ou calculer la probabilité de retour",
        detail: String.raw`Poser $h(y) = \mathbb{P}_y(T_x < +\infty)$ pour $y \neq x$. En conditionnant par le premier pas, $h(y) = P(y, x) + \sum_{z \neq x} P(y, z)\, h(z)$, et $\mathbb{P}_x(T_x < +\infty) = P(x, x) + \sum_{z \neq x} P(x, z)\, h(z)$. Ce système peut avoir plusieurs solutions : pour identifier $h$, tronquer l'espace (atteindre $x$ avant de sortir d'une partie finie), résoudre, puis passer à la limite.`,
      },
      {
        title: "Séparer récurrence positive et récurrence nulle",
        detail: String.raw`Pour une chaîne irréductible, chercher une mesure invariante $\nu$, par exemple une mesure réversible : $\nu(x) P(x, y) = \nu(y) P(y, x)$. Si $\nu$ est de masse finie, la probabilité $\pi = \nu / \nu(E)$ est invariante : la chaîne est récurrente positive et $\mathbb{E}_x[T_x] = 1 / \pi(x)$. Si la chaîne est déjà connue **récurrente** et que $\nu$ est de masse infinie, elle est récurrente nulle, par unicité de la mesure invariante à constante près.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que $P^n(x, x) \to 0$ suffit pour la transience : c'est la **sommabilité** qui compte.`,
        counterexample: String.raw`Pour la marche simple sur $\mathbb{Z}$, $P^{2n}(0, 0) \sim \frac{1}{\sqrt{\pi n}} \to 0$, et pourtant $0$ est récurrent car la série diverge.`,
      },
      {
        statement: String.raw`Déduire la récurrence de l'existence d'une mesure invariante de masse infinie : seule une **probabilité** invariante permet de conclure.`,
        counterexample: String.raw`Pour la marche biaisée sur $\mathbb{Z}$ ($p \neq \frac{1}{2}$), la mesure de comptage est invariante, puisque $\nu(y-1)\, p + \nu(y+1)\, q = p + q = 1 = \nu(y)$, et la chaîne est transiente.`,
      },
      {
        statement: String.raw`Invoquer « espace d'états fini, donc tous les états sont récurrents » ou « tous les états ont la même nature » sans irréductibilité.`,
        counterexample: String.raw`Sur $\{0, 1\}$ avec $P(0, 1) = P(0, 0) = \frac{1}{2}$ et $P(1, 1) = 1$ : l'état $1$ est récurrent, l'état $0$ est transient car $\mathbb{P}_0(T_0 = +\infty) \ge P(0, 1) = \frac{1}{2}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $p \in\, ]0, 1[$ et $q = 1 - p$. On considère la chaîne de Markov sur $\mathbb{N}$ de transitions $P(0, 1) = 1$ et, pour $x \ge 1$, $P(x, x+1) = p$, $P(x, x-1) = q$ (marche réfléchie en $0$). Déterminer, selon $p$, si elle est transiente, récurrente nulle ou récurrente positive, et calculer $\mathbb{E}_0[T_0]$ quand cette espérance est finie.`,
      solution: String.raw`**Réduction.** Comme $p, q > 0$, tous les états communiquent : la chaîne est irréductible et il suffit d'étudier l'état $0$. Partant de $0$, le premier pas mène en $1$, donc $\mathbb{P}_0(T_0 < +\infty) = h(1)$ où $h(x) = \mathbb{P}_x(T_0 < +\infty)$ pour $x \ge 1$.

**Probabilité de retour.** Posons $r = \frac{q}{p}$. Pour $N \ge 2$ et $0 \le x \le N$, soit $u_N(x)$ la probabilité, partant de $x$, d'atteindre $0$ avant $N$ (avec $u_N(0) = 1$, $u_N(N) = 0$). En conditionnant par le premier pas, $u_N(x) = p\, u_N(x+1) + q\, u_N(x-1)$ pour $0 < x < N$. L'équation caractéristique $p t^2 - t + q = 0$ a pour racines $1$ et $r$, d'où, avec les conditions aux bords :
$$u_N(x) = \frac{r^x - r^N}{1 - r^N} \ \text{ si } p \neq \tfrac{1}{2}, \qquad u_N(x) = 1 - \frac{x}{N} \ \text{ si } p = \tfrac{1}{2}.$$
Partant de $x$, il faut au moins $N - x$ pas pour atteindre $N$, donc $T_N \to +\infty$ quand $N \to +\infty$, et les événements $\{T_0 < T_N\}$ croissent vers $\{T_0 < +\infty\}$ : $h(x) = \lim_{N} u_N(x)$.

- Si $p < \frac{1}{2}$ : $r > 1$, $r^N \to +\infty$ et $u_N(x) = \dfrac{1 - r^{x - N}}{1 - r^{-N}} \to 1$.
- Si $p = \frac{1}{2}$ : $u_N(x) \to 1$.
- Si $p > \frac{1}{2}$ : $r < 1$, $r^N \to 0$ et $u_N(x) \to r^x$.

Ainsi $\mathbb{P}_0(T_0 < +\infty) = h(1)$ vaut $1$ si $p \le \frac{1}{2}$ et $\frac{q}{p} < 1$ si $p > \frac{1}{2}$ : la chaîne est **récurrente si $p \le \frac{1}{2}$, transiente si $p > \frac{1}{2}$**.

**Mesure invariante.** Cherchons $\nu$ réversible : $\nu(x) P(x, x+1) = \nu(x+1) P(x+1, x)$ pour tout $x \ge 0$. Avec $\nu(0) = 1$ : $\nu(1) = \frac{1}{q}$, puis $\nu(x+1) = \frac{p}{q}\, \nu(x)$ pour $x \ge 1$, soit
$$\nu(0) = 1, \qquad \nu(x) = \frac{1}{q} \Big(\frac{p}{q}\Big)^{x-1} \quad (x \ge 1).$$
Une mesure réversible est invariante : $\sum_x \nu(x) P(x, y) = \sum_x \nu(y) P(y, x) = \nu(y)$.

- Si $p < \frac{1}{2}$ : $\frac{p}{q} < 1$ et la masse totale est
$$\nu(\mathbb{N}) = 1 + \frac{1}{q} \cdot \frac{1}{1 - p/q} = 1 + \frac{1}{q - p} = \frac{2q}{q - p} < +\infty,$$
car $1 + q - p = 2q$. La probabilité $\pi = \nu / \nu(\mathbb{N})$ est invariante : la chaîne est **récurrente positive**, et
$$\mathbb{E}_0[T_0] = \frac{1}{\pi(0)} = \frac{2q}{q - p} = \frac{2(1 - p)}{1 - 2p}.$$
- Si $p = \frac{1}{2}$ : $\nu(x) = 2$ pour tout $x \ge 1$, de masse infinie. La chaîne étant irréductible et récurrente, toute mesure invariante est proportionnelle à $\nu$ : aucune n'est une probabilité, et la chaîne est **récurrente nulle**.
- Si $p > \frac{1}{2}$ : la chaîne est transiente (la mesure $\nu$ reste invariante, mais ne dit rien).

**Vérification.** Quand $p \to 0$, la chaîne fait l'aller-retour $0 \to 1 \to 0$ avec une probabilité $q$ qui tend vers $1$, et l'on retrouve bien $\mathbb{E}_0[T_0] \to 2$.`,
    },
  },
};

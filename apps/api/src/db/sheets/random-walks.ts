import type { HandwrittenSheet } from "./define.ts";

export const RANDOM_WALKS_COURSE: HandwrittenSheet = {
  notion: "random-walks",
  kind: "course",
  content: {
    intro: String.raw`Une marche aléatoire est la suite des sommes partielles $S_n = X_1 + \dots + X_n$ de variables indépendantes de même loi : le modèle le plus simple d'un mouvement au hasard. La question centrale est celle du retour au point de départ (récurrence ou transience), qui dépend de la dérive et de la dimension.`,
    definitions: [
      {
        term: "Marche aléatoire, marche simple",
        statement: String.raw`Soit $(X_n)_{n \ge 1}$ une suite de variables aléatoires indépendantes et de même loi, à valeurs dans $\mathbb{Z}^d$. La **marche aléatoire** de pas $(X_n)$ issue de $0$ est la suite $S_0 = 0$, $S_n = X_1 + \dots + X_n$ ; la marche issue de $x$ est $(x + S_n)_{n \ge 0}$.

La **marche simple** sur $\mathbb{Z}^d$ est celle dont le pas est uniforme sur les $2d$ vecteurs $\pm e_1, \dots, \pm e_d$. Sur $\mathbb{Z}$, la **marche simple de paramètre** $p \in \,]0, 1[$ a pour pas $P(X_1 = 1) = p$, $P(X_1 = -1) = q = 1 - p$ ; elle est **symétrique** si $p = \frac{1}{2}$.`,
      },
      {
        term: "Temps de retour, récurrence, transience",
        statement: String.raw`Le **temps de retour** en $0$ est $T = \inf\{n \ge 1 : S_n = 0\}$, à valeurs dans $\mathbb{N}^* \cup \{+\infty\}$, et la **probabilité de retour** est $\rho = P(T < +\infty)$. La marche est **récurrente** si $\rho = 1$, **transiente** si $\rho < 1$.`,
      },
      {
        term: "Nombre de visites, temps d'atteinte",
        statement: String.raw`Le **nombre de visites** en $0$ est $N = \sum_{n \ge 0} \mathbf{1}_{\{S_n = 0\}}$, à valeurs dans $\mathbb{N}^* \cup \{+\infty\}$ (la visite à l'instant $0$ est comptée). Le **temps d'atteinte** d'un point $x$ est $T_x = \inf\{n \ge 0 : S_n = x\}$.`,
      },
    ],
    theorems: [
      {
        name: "Dichotomie et critère de la série",
        statement: String.raw`Pour toute marche aléatoire sur $\mathbb{Z}^d$, on a $P(N \ge k) = \rho^{k-1}$ pour tout $k \ge 1$, et
$$\sum_{n \ge 0} P(S_n = 0) = E[N] = \frac{1}{1 - \rho} \quad (= +\infty \text{ si } \rho = 1).$$

Par conséquent :
- la marche est récurrente si et seulement si $\sum_n P(S_n = 0) = +\infty$, et alors $N = +\infty$ presque sûrement ;
- la marche est transiente si et seulement si $\sum_n P(S_n = 0) < +\infty$, et alors $N$ est presque sûrement fini, de loi géométrique de paramètre $1 - \rho$.`,
        proofIdea: String.raw`Soit $T^{(k)}$ l'instant du $k$-ième retour en $0$. L'événement $\{T^{(k)} = m\}$ ne dépend que de $X_1, \dots, X_m$, alors que la marche décalée $(S_{m+n} - S_m)_{n \ge 0}$ ne dépend que des $X_i$, $i > m$, et a la même loi que $(S_n)$ : elle revient en $0$ avec probabilité $\rho$, indépendamment de $\{T^{(k)} = m\}$. En sommant sur $m$, $P(T^{(k+1)} < +\infty) = \rho \, P(T^{(k)} < +\infty)$, d'où $P(N \ge k) = \rho^{k-1}$ et $E[N] = \sum_{k \ge 1} P(N \ge k)$. Enfin $E[N] = \sum_n P(S_n = 0)$ par Fubini-Tonelli. Le sens « série convergente implique un nombre fini de retours » est aussi le premier lemme de Borel-Cantelli ; l'autre sens ne relève pas du second, car les événements $\{S_n = 0\}$ ne sont pas indépendants.`,
      },
      {
        name: "Théorème de Pólya",
        statement: String.raw`La marche simple sur $\mathbb{Z}^d$ est récurrente si $d = 1$ ou $d = 2$, transiente si $d \ge 3$.`,
        proofIdea: String.raw`On applique le critère de la série ; seuls les instants pairs comptent. Pour $d = 1$, $P(S_{2n} = 0) = \binom{2n}{n} 4^{-n} \sim \frac{1}{\sqrt{\pi n}}$ par Stirling. Pour $d = 2$, en notant $S_n = (U_n, V_n)$, les suites $(U_n + V_n)$ et $(U_n - V_n)$ sont deux marches simples symétriques indépendantes sur $\mathbb{Z}$, nulles toutes deux si et seulement si $S_n = 0$, donc $P(S_{2n} = 0) = \big(\binom{2n}{n} 4^{-n}\big)^2 \sim \frac{1}{\pi n}$ : les deux séries divergent. Pour $d = 3$, en comptant les chemins,
$$P(S_{2n} = 0) = \binom{2n}{n} 4^{-n} \sum_{i + j + k = n} \Big(\frac{n!}{i!\, j!\, k!} \, 3^{-n}\Big)^2 \le \binom{2n}{n} 4^{-n} \max_{i + j + k = n} \frac{n!}{i!\, j!\, k!} \, 3^{-n},$$
car les termes entre parenthèses sont de somme $1$. Le maximum est en $O(1/n)$ (Stirling, pour $i, j, k$ proches de $n/3$), donc $P(S_{2n} = 0) = O(n^{-3/2})$ : la série converge. Le même calcul en dimension $d$ donne $O(n^{-d/2})$.`,
      },
      {
        name: "Marche avec dérive",
        statement: String.raw`Soit $(S_n)$ une marche aléatoire sur $\mathbb{Z}$ dont le pas est intégrable, d'espérance $m = E[X_1] \neq 0$. Alors, presque sûrement, $S_n \to +\infty$ si $m > 0$ et $S_n \to -\infty$ si $m < 0$ ; en particulier la marche est transiente. Ainsi la marche simple de paramètre $p \neq \frac{1}{2}$ est transiente.`,
        proofIdea: String.raw`Par la loi forte des grands nombres, $S_n / n \to m$ presque sûrement, donc $S_n$ tend vers l'infini du signe de $m$ et ne s'annule qu'un nombre fini de fois : $N < +\infty$ presque sûrement, ce qui exclut la récurrence (qui donnerait $N = +\infty$ presque sûrement). Pour la marche simple, on peut aussi appliquer le critère de la série : $P(S_{2n} = 0) = \binom{2n}{n} (pq)^n \le (4pq)^n$ avec $4pq < 1$ dès que $p \neq \frac{1}{2}$.`,
      },
      {
        name: "Ruine du joueur",
        statement: String.raw`Soit $(S_n)$ la marche simple symétrique sur $\mathbb{Z}$, $a, b \ge 1$ deux entiers et $\tau = \inf\{n \ge 0 : S_n \in \{-a, b\}\}$. Alors $\tau$ est presque sûrement fini et
$$P(S_\tau = b) = \frac{a}{a + b}, \qquad P(S_\tau = -a) = \frac{b}{a + b}, \qquad E[\tau] = ab.$$`,
        proofIdea: String.raw`Finitude : si $a + b$ pas consécutifs valent $+1$, la marche est sortie de $]-a, b[$. Les blocs disjoints de $a + b$ pas sont indépendants et chacun est favorable avec probabilité $2^{-(a+b)}$, donc $P(\tau > k(a + b)) \le (1 - 2^{-(a+b)})^k$ : $\tau$ est fini presque sûrement et intégrable. Pour $-a \le x \le b$, soit $h(x)$ la probabilité que la marche issue de $x$ atteigne $b$ avant $-a$. En conditionnant par le premier pas, $h(x) = \frac{1}{2} h(x - 1) + \frac{1}{2} h(x + 1)$ pour $-a < x < b$ : $h$ est affine, avec $h(-a) = 0$ et $h(b) = 1$, donc $h(x) = \frac{x + a}{a + b}$. De même $g(x) = E[\text{temps de sortie depuis } x]$ vérifie $g(x) = 1 + \frac{1}{2} g(x - 1) + \frac{1}{2} g(x + 1)$ et $g(-a) = g(b) = 0$, dont l'unique solution est $g(x) = (x + a)(b - x)$.`,
      },
      {
        name: "Principe de réflexion",
        statement: String.raw`Soit $(S_n)$ la marche simple symétrique sur $\mathbb{Z}$ et $M_n = \max_{0 \le k \le n} S_k$. Pour tout entier $a \ge 1$ et tout $n \ge 0$,
$$P(M_n \ge a) = P(S_n \ge a) + P(S_n > a).$$
En particulier $P(M_n = 0) = P(S_n = 0) + P(S_n = 1)$.`,
        proofIdea: String.raw`Les $2^n$ trajectoires de longueur $n$ sont équiprobables. À une trajectoire qui atteint $a$ et finit en $a - j$, $j \ge 1$, on associe celle obtenue en changeant le signe de tous les pas postérieurs au premier passage en $a$ : elle finit en $a + j$. C'est une bijection sur les trajectoires finissant en $a + j$ (qui passent forcément par $a$), donc $P(M_n \ge a, S_n < a) = P(S_n > a)$ ; on ajoute $P(M_n \ge a, S_n \ge a) = P(S_n \ge a)$. Pour $a = 1$ et par symétrie de la loi de $S_n$ : $P(M_n = 0) = 1 - P(S_n \ge 1) - P(S_n \ge 2) = P(S_n \ge 0) - P(S_n \ge 2)$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Cas limite : la marche simple symétrique sur $\mathbb{Z}$ revient en $0$ presque sûrement, mais $E[T] = +\infty$.`,
        explanation: String.raw`Elle est récurrente (Pólya). Après le premier pas, disons vers $1$ (l'autre cas est symétrique), elle doit atteindre $0$ ; avant cela, elle doit sortir de $]0, b[$, ce qui prend en moyenne $1 \times (b - 1)$ pas d'après la ruine du joueur (appliquée à la marche issue de $1$, avec les distances $1$ et $b - 1$ aux deux bords). Donc $E[T] \ge 1 + (b - 1) = b$ pour tout entier $b \ge 2$ : le retour est certain, mais son temps moyen est infini.`,
      },
      {
        statement: String.raw`Marche simple sur $\mathbb{Z}$ de paramètre $p = \frac{2}{3}$ : la probabilité de retour en $0$ vaut $\frac{2}{3}$.`,
        explanation: String.raw`$P(S_{2n} = 0) = \binom{2n}{n} (pq)^n$ avec $pq = \frac{2}{9}$. Comme $\sum_{n \ge 0} \binom{2n}{n} x^n = \frac{1}{\sqrt{1 - 4x}}$ pour $|x| < \frac{1}{4}$, on obtient $E[N] = \frac{1}{\sqrt{1 - 8/9}} = 3$. Le critère de la série donne $\frac{1}{1 - \rho} = 3$, soit $\rho = \frac{2}{3}$. Le même calcul pour $p$ quelconque donne $E[N] = \frac{1}{|p - q|}$ et $\rho = 1 - |p - q|$.`,
      },
      {
        statement: String.raw`Contre-exemple : une marche centrée n'est pas toujours récurrente.`,
        explanation: String.raw`La marche simple sur $\mathbb{Z}^3$ a des pas d'espérance nulle, et pourtant elle est transiente : $P(S_{2n} = 0) = O(n^{-3/2})$ est sommable. Sa probabilité de retour vaut environ $0{,}34$. En dimension $2$, la divergence de $\sum \frac{1}{\pi n}$ n'est que logarithmique : la marche est récurrente de justesse.`,
      },
    ],
  },
};

export const RANDOM_WALKS_METHOD: HandwrittenSheet = {
  notion: "random-walks",
  kind: "method",
  content: {
    goal: String.raw`Décider si une marche aléatoire est récurrente ou transiente, et calculer une probabilité de retour ou la probabilité d'atteindre un point avant un autre.`,
    whenToUse: String.raw`L'énoncé porte sur des sommes $S_n = X_1 + \dots + X_n$ de pas indépendants de même loi à valeurs entières, et demande si la marche revient en $0$ (une fois, une infinité de fois), avec quelle probabilité, ou si elle atteint un seuil avant un autre (ruine d'un joueur).`,
    steps: [
      {
        title: "Regarder d'abord la dérive",
        detail: String.raw`Sur $\mathbb{Z}$, si $E[X_1] \neq 0$, la loi forte des grands nombres donne $|S_n| \to +\infty$ presque sûrement : la marche est transiente, sans calcul. Le critère de la série ne sert vraiment que pour les marches centrées (ou pour calculer $\rho$).`,
      },
      {
        title: String.raw`Calculer ou estimer $P(S_n = 0)$`,
        detail: String.raw`Compter les trajectoires qui reviennent en $0$ (autant de pas dans chaque sens, donc $n$ pair pour une marche simple), ou se ramener à des coordonnées indépendantes. Puis trouver un équivalent ou une majoration par la formule de Stirling : $\binom{2n}{n} \sim \frac{4^n}{\sqrt{\pi n}}$.`,
      },
      {
        title: "Appliquer le critère de la série",
        detail: String.raw`Si $\sum_n P(S_n = 0) = +\infty$, la marche est récurrente et revient en $0$ une infinité de fois presque sûrement. Sinon elle est transiente, et la somme $\sigma$ de la série donne la probabilité de retour : $\rho = 1 - \frac{1}{\sigma}$.`,
      },
      {
        title: "Pour une probabilité d'atteinte : conditionner par le premier pas",
        detail: String.raw`Introduire la fonction $h(x)$, probabilité de l'événement pour la marche issue de $x$. Après le premier pas, la marche repart de $x + X_1$, indépendamment de ce pas : $h(x) = \sum_y P(X_1 = y) \, h(x + y)$ à l'intérieur du domaine, avec les valeurs $0$ ou $1$ au bord. Résoudre cette récurrence linéaire, après avoir justifié que la marche sort presque sûrement du domaine.`,
      },
      {
        title: "Passer à la limite vers un domaine non borné",
        detail: String.raw`Pour obtenir $P(T_b < +\infty)$, écrire $\{T_b < +\infty\}$ comme réunion croissante des $\{T_b < T_{-a}\}$, $a \ge 1$, et faire tendre $a$ vers $+\infty$ dans la formule obtenue (continuité croissante de la probabilité).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Invoquer le second lemme de Borel-Cantelli pour passer de $\sum_n P(S_n = 0) = +\infty$ à « une infinité de retours » : les événements liés à une marche ne sont pas indépendants. C'est la dichotomie qui conclut.`,
        counterexample: String.raw`Pour la marche simple symétrique sur $\mathbb{Z}$, soit $A_n = \{M_n = 0\}$ (la marche n'a pas atteint $1$ avant l'instant $n$). Par le principe de réflexion, $P(A_{2m}) = \binom{2m}{m} 4^{-m} \sim \frac{1}{\sqrt{\pi m}}$, donc $\sum_n P(A_n) = +\infty$. Pourtant la suite $(A_n)$ décroît vers $\{T_1 = +\infty\}$, de probabilité $\lim_n P(A_n) = 0$ : presque sûrement, seul un nombre fini de $A_n$ sont réalisés.`,
      },
      {
        statement: "Oublier la parité : une marche simple ne peut revenir en $0$ qu'aux instants pairs.",
        counterexample: String.raw`Sur $\mathbb{Z}$, $P(S_3 = 0) = 0$ : l'équivalent $\frac{1}{\sqrt{\pi n}}$ vaut pour $P(S_{2n} = 0)$, pas pour $P(S_n = 0)$. Plus généralement $P(S_n = x) = 0$ si $n$ et $x$ n'ont pas la même parité.`,
      },
      {
        statement: "Croire qu'une marche centrée est toujours récurrente, ou qu'une marche récurrente revient vite.",
        counterexample: String.raw`La marche simple sur $\mathbb{Z}^3$ est centrée et transiente. La marche simple symétrique sur $\mathbb{Z}$ est récurrente, mais son temps de retour vérifie $E[T] = +\infty$.`,
      },
      {
        statement: String.raw`Écrire l'équation $h(x) = p\,h(x + 1) + q\,h(x - 1)$ en un point du bord : elle ne vaut qu'à l'intérieur du domaine, là où la marche fait encore un pas. Au bord, $h$ est donnée ($0$ ou $1$).`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $p \in \,]0, \frac{1}{2}[$, $q = 1 - p$, $r = \frac{q}{p} > 1$, et $(S_n)$ la marche simple sur $\mathbb{Z}$ de paramètre $p$ issue de $0$ : $P(X_1 = 1) = p$, $P(X_1 = -1) = q$. On note $T_x = \inf\{n \ge 0 : S_n = x\}$.

1. Soit $a, b \ge 1$ deux entiers. Montrer que $P(T_b < T_{-a}) = \dfrac{r^a - 1}{r^{a+b} - 1}$.
2. En déduire que $P(T_b < +\infty) = \big(\frac{p}{q}\big)^b$ et que $P(T_{-1} < +\infty) = 1$.
3. En déduire que la probabilité de retour en $0$ vaut $\rho = 2p$.`,
      solution: String.raw`**1.** *Sortie presque sûre.* Si $a + b$ pas consécutifs valent $+1$, la marche issue d'un point de $]-a, b[$ est sortie de cet intervalle. Les événements $B_k = \{X_{k(a+b)+1} = \dots = X_{(k+1)(a+b)} = 1\}$, $k \ge 0$, sont indépendants et de probabilité $p^{a+b} > 0$ : par le second lemme de Borel-Cantelli, l'un d'eux se réalise presque sûrement. La marche issue de n'importe quel $x \in [-a, b]$ atteint donc $\{-a, b\}$ presque sûrement.

*Équation.* Pour $-a \le x \le b$, soit $h(x)$ la probabilité que la marche $(x + S_n)$ atteigne $b$ avant $-a$. On a $h(-a) = 0$ et $h(b) = 1$. Pour $-a < x < b$, la marche fait au moins un pas ; après ce pas, elle se poursuit comme $x + X_1 + (S_{n+1} - S_1)$, où $(S_{n+1} - S_1)_{n \ge 0}$ est indépendante de $X_1$ et de même loi que $(S_n)$. Donc
$$h(x) = p\,h(x + 1) + q\,h(x - 1).$$

*Résolution.* Comme $p + q = 1$, l'équation s'écrit $p\,(h(x + 1) - h(x)) = q\,(h(x) - h(x - 1))$ : les accroissements $\delta(x) = h(x + 1) - h(x)$ vérifient $\delta(x) = r\,\delta(x - 1)$, donc $\delta(x) = \delta(-a)\, r^{x + a}$ pour $-a \le x < b$. En sommant,
$$h(x) = h(-a) + \sum_{y = -a}^{x - 1} \delta(y) = \delta(-a) \sum_{k = 0}^{x + a - 1} r^k = \delta(-a)\, \frac{r^{x + a} - 1}{r - 1}.$$
La condition $h(b) = 1$ donne $\delta(-a) = \frac{r - 1}{r^{a + b} - 1}$, d'où $h(x) = \frac{r^{x + a} - 1}{r^{a + b} - 1}$ et
$$P(T_b < T_{-a}) = h(0) = \frac{r^a - 1}{r^{a + b} - 1}.$$

**2.** Pour atteindre $-(a + 1)$, la marche doit d'abord passer par $-a$ : $T_{-a} < T_{-a-1}$ dès que $T_{-a}$ est fini, donc la suite d'événements $\{T_b < T_{-a}\}$ est croissante en $a$. Sa réunion est $\{T_b < +\infty\}$ : si $T_b < +\infty$, la marche ne descend pas sous $-T_b$ avant l'instant $T_b$, donc $T_b < T_{-a}$ pour $a > T_b$ ; l'autre inclusion est claire. Par continuité croissante, et comme $r > 1$,
$$P(T_b < +\infty) = \lim_{a \to +\infty} \frac{r^a - 1}{r^{a + b} - 1} = r^{-b} = \Big(\frac{p}{q}\Big)^b.$$

Pour $T_{-1}$ : avec $a = 1$, la question 1 et la sortie presque sûre donnent $P(T_{-1} < T_b) = 1 - \frac{r - 1}{r^{1 + b} - 1}$, qui tend vers $1$ quand $b \to +\infty$. Comme $\{T_{-1} < T_b\} \subset \{T_{-1} < +\infty\}$ pour tout $b$, on a $P(T_{-1} < +\infty) = 1$.

**3.** Soit $T = \inf\{n \ge 1 : S_n = 0\}$. On conditionne par le premier pas, la marche $(S_{n+1} - S_1)_{n \ge 0}$ étant indépendante de $X_1$ et de même loi que $(S_n)$.
- Si $X_1 = -1$ (probabilité $q$), il y a retour en $0$ si et seulement si cette marche atteint $1$ : probabilité $\frac{p}{q}$ par la question 2 avec $b = 1$.
- Si $X_1 = 1$ (probabilité $p$), il y a retour si et seulement si elle atteint $-1$ : probabilité $1$.

Donc
$$\rho = P(T < +\infty) = q \cdot \frac{p}{q} + p \cdot 1 = 2p.$$

Comme $2p < 1$, la marche est transiente, et le critère de la série donne $E[N] = \frac{1}{1 - 2p} = \frac{1}{q - p}$ : on retrouve la valeur $\frac{1}{|p - q|}$ obtenue par le calcul direct de $\sum_n \binom{2n}{n} (pq)^n$.`,
    },
  },
};

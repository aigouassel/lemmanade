import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const DISCRETE_RANDOM_VARIABLES_COURSE: HandwrittenSheet = {
  notion: "discrete-random-variables",
  kind: "course",
  content: {
    intro: r`Une variable aléatoire est une quantité qui dépend de l'issue d'une expérience : une somme de dés, un nombre de succès, un temps d'attente. Ce qui compte pour les calculs n'est pas la fonction elle-même mais sa loi, c'est-à-dire la liste de ses valeurs avec leurs probabilités. Cette fiche dit comment décrire une loi, celle d'une variable seule puis celle d'un couple.`,
    definitions: [
      {
        term: "Variable aléatoire discrète",
        statement: r`Soit $(\Omega, \mathcal{A}, P)$ un espace probabilisé. Une **variable aléatoire discrète** est une application $X : \Omega \to E$ dont l'ensemble des valeurs $X(\Omega)$ est fini ou dénombrable et telle que, pour tout $x \in X(\Omega)$, l'ensemble $\{\omega \in \Omega \mid X(\omega) = x\}$ est un événement. Elle est **réelle** si $E = \mathbb{R}$. Quand $\Omega$ est fini ou dénombrable et $\mathcal{A} = \mathcal{P}(\Omega)$, toute application définie sur $\Omega$ convient.

Notations : $\{X = x\}$, $\{X \in A\}$, $\{X \le x\}$ désignent les événements formés des $\omega$ tels que $X(\omega) = x$, $X(\omega) \in A$, $X(\omega) \le x$ ; on écrit $P(X = x)$ pour $P(\{X = x\})$.`,
      },
      {
        term: "Loi d'une variable aléatoire",
        statement: r`La **loi** de $X$ est la probabilité $P_X$ sur $X(\Omega)$ définie par $P_X(A) = P(X \in A)$. Elle est entièrement donnée par la famille des nombres $P(X = x)$, $x \in X(\Omega)$ : donner la loi de $X$, c'est donner $X(\Omega)$ et ces nombres. On note $X \sim Y$ quand $X$ et $Y$ ont la même loi ; elles peuvent alors être définies sur des espaces différents.`,
      },
      {
        term: "Fonction de répartition",
        statement: r`La **fonction de répartition** d'une variable aléatoire réelle $X$ est

$$F_X : \mathbb{R} \to [0, 1], \qquad F_X(x) = P(X \le x).$$`,
      },
      {
        term: "Couple, loi conjointe, lois marginales",
        statement: r`Si $X$ et $Y$ sont deux variables discrètes sur le même espace, le couple $(X, Y)$ est une variable discrète. Sa loi, la **loi conjointe**, est donnée par les nombres $P(X = x,\, Y = y) = P(\{X = x\} \cap \{Y = y\})$. Les lois de $X$ et de $Y$ sont les **lois marginales** du couple.`,
      },
    ],
    theorems: [
      {
        name: "Les probabilités d'une loi ont pour somme 1",
        statement: r`Les événements $\{X = x\}$, pour $x \in X(\Omega)$, sont deux à deux disjoints et de réunion $\Omega$. Par conséquent

$$\sum_{x \in X(\Omega)} P(X = x) = 1 \qquad \text{et} \qquad P(X \in A) = \sum_{x \in A} P(X = x) \ \text{ pour tout } A \subset X(\Omega).$$

Réciproquement, toute famille $(p_x)_{x \in D}$ de réels positifs de somme $1$, indexée par un ensemble $D$ fini ou dénombrable, est la loi d'une variable aléatoire.`,
        proofIdea: r`Chaque $\omega$ appartient à un et un seul des $\{X = x\}$, celui où $x = X(\omega)$ ; la $\sigma$-additivité donne les deux formules. Pour la réciproque, munir $\Omega = D$ de la probabilité de poids $(p_x)$ et prendre $X(\omega) = \omega$.`,
      },
      {
        name: "Propriétés de la fonction de répartition",
        statement: r`Soit $X$ une variable aléatoire réelle discrète. Alors $F_X$ est croissante, continue à droite en tout point, de limite $0$ en $-\infty$ et $1$ en $+\infty$. Pour tous réels $a < b$ et tout réel $x$ :

$$P(a < X \le b) = F_X(b) - F_X(a), \qquad P(X = x) = F_X(x) - \lim_{t \to x^-} F_X(t).$$

En particulier, $F_X$ détermine la loi de $X$. Si $X$ est à valeurs entières, $P(X = n) = F_X(n) - F_X(n - 1)$ pour tout entier $n$.`,
        proofIdea: r`Si $a < b$, $\{X \le b\}$ est la réunion disjointe de $\{X \le a\}$ et de $\{a < X \le b\}$ : d'où la croissance et la première formule. Les limites s'obtiennent par continuité monotone : la suite $\{X \le n\}$ croît vers $\Omega$, la suite $\{X \le -n\}$ décroît vers $\emptyset$, la suite $\{X \le x + \frac{1}{n}\}$ décroît vers $\{X \le x\}$ et la suite $\{X \le x - \frac{1}{n}\}$ croît vers $\{X < x\}$ ; la croissance de $F_X$ permet de passer des suites aux limites.`,
      },
      {
        name: "Loi d'une fonction d'une variable",
        statement: r`Soit $X$ une variable discrète et $f$ une fonction définie sur $X(\Omega)$. Alors $Y = f(X)$ est une variable discrète et, pour tout $y \in Y(\Omega)$,

$$P(Y = y) = \sum_{\substack{x \in X(\Omega) \\ f(x) = y}} P(X = x).$$

En particulier, la loi de $f(X)$ ne dépend que de la loi de $X$.`,
        proofIdea: r`$\{f(X) = y\}$ est la réunion disjointe des $\{X = x\}$ pour les antécédents $x$ de $y$ par $f$.`,
      },
      {
        name: "Des lois conjointes aux lois marginales",
        statement: r`Pour tout $x \in X(\Omega)$ et tout $y \in Y(\Omega)$,

$$P(X = x) = \sum_{y \in Y(\Omega)} P(X = x,\, Y = y), \qquad P(Y = y) = \sum_{x \in X(\Omega)} P(X = x,\, Y = y).$$

La loi conjointe détermine donc les lois marginales. La réciproque est fausse : deux couples peuvent avoir les mêmes lois marginales sans avoir la même loi conjointe.`,
        proofIdea: r`$\{X = x\}$ est la réunion disjointe des $\{X = x,\, Y = y\}$ pour $y \in Y(\Omega)$. Dans un tableau de la loi conjointe, les lois marginales s'obtiennent en sommant les lignes et les colonnes : elles se lisent « dans les marges ».`,
      },
    ],
    examples: [
      {
        statement: r`Loi de la somme $S$ de deux dés équilibrés.`,
        explanation: r`Sur $\Omega = \{1, \dots, 6\}^2$ uniforme, $S(i, j) = i + j$ et $S(\Omega) = \{2, \dots, 12\}$. Le nombre de couples de somme $k$ est $k - 1$ pour $k \le 7$ et $13 - k$ pour $k \ge 7$, soit $6 - |k - 7|$ dans tous les cas :

$$P(S = k) = \frac{6 - |k - 7|}{36}, \qquad 2 \le k \le 12.$$

Contrôle : $\frac{1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1}{36} = \frac{36}{36} = 1$.`,
      },
      {
        statement: r`Loi du plus grand $M$ des deux dés, par la fonction de répartition.`,
        explanation: r`Pour $k \in \{1, \dots, 6\}$, $\{M \le k\}$ signifie que les deux dés sont au plus égaux à $k$ : $P(M \le k) = \frac{k^2}{36}$, formule encore vraie pour $k = 0$. Donc

$$P(M = k) = \frac{k^2 - (k - 1)^2}{36} = \frac{2k - 1}{36}, \qquad 1 \le k \le 6.$$

L'événement $\{M \le k\}$ est bien plus simple à décrire que $\{M = k\}$.`,
      },
      {
        statement: r`Mêmes lois marginales, lois conjointes différentes : soit $X$ de loi uniforme sur $\{0, 1\}$, et les couples $(X, X)$ et $(X, 1 - X)$.`,
        explanation: r`$1 - X$ est encore de loi uniforme sur $\{0, 1\}$ : les deux couples ont les mêmes lois marginales. Mais $P(X = 0,\, X = 0) = \frac{1}{2}$ alors que $P(X = 0,\, 1 - X = 0) = P(X = 0,\, X = 1) = 0$. Au passage, $X \sim 1 - X$ alors que ces deux variables ne prennent jamais la même valeur.`,
      },
    ],
  },
};

export const DISCRETE_RANDOM_VARIABLES_METHOD: HandwrittenSheet = {
  notion: "discrete-random-variables",
  kind: "method",
  content: {
    goal: r`Déterminer la loi d'une variable aléatoire discrète, qu'elle soit définie par une expérience ou comme fonction d'une autre variable.`,
    whenToUse: r`L'énoncé définit une variable par une phrase (« on note $X$ le nombre de… », « le plus grand numéro tiré », « le rang du premier… ») et demande sa loi ; ou bien il donne la loi de $X$ et demande celle de $X^2$, de $|X|$, du reste de $X$ dans une division.`,
    steps: [
      {
        title: "Déterminer l'ensemble des valeurs",
        detail: r`Écrire $X(\Omega)$ : quelles valeurs $X$ peut-elle prendre, de la plus petite à la plus grande ? Vérifier les valeurs extrêmes sur une issue concrète. C'est une partie de la réponse, pas une formalité : une formule pour $P(X = k)$ ne veut rien dire sans les $k$ auxquels elle s'applique.`,
      },
      {
        title: "Décrire l'événement « X = k » et calculer sa probabilité",
        detail: r`Pour $k$ fixé dans $X(\Omega)$, traduire $\{X = k\}$ en une condition sur l'issue de l'expérience, puis calculer sa probabilité : par dénombrement si l'univers est fini et uniforme, en découpant en cas incompatibles sinon.`,
      },
      {
        title: "Passer par la fonction de répartition si c'est plus simple",
        detail: r`Pour un maximum, $\{X \le k\}$ se décrit bien (« tous inférieurs ou égaux à $k$ ») ; pour un minimum ou un temps d'attente, c'est $\{X > k\}$ (« tous strictement supérieurs à $k$ », « pas encore de succès au rang $k$ »). Pour une variable à valeurs entières, on revient à la loi par

$$P(X = k) = P(X \le k) - P(X \le k - 1) = P(X > k - 1) - P(X > k).$$`,
      },
      {
        title: "Pour une fonction de X, regrouper les antécédents",
        detail: r`Si $Y = f(X)$ : déterminer $Y(\Omega) = f(X(\Omega))$ puis, pour chaque $y$, additionner les $P(X = x)$ sur tous les $x$ tels que $f(x) = y$.`,
      },
      {
        title: "Contrôler que la somme vaut 1",
        detail: r`Vérifier que $P(X = k) \ge 0$ et que $\sum_{k \in X(\Omega)} P(X = k) = 1$. Une somme différente de $1$ signale une valeur oubliée, un cas compté deux fois ou une erreur de dénombrement.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Pour la loi de $f(X)$ avec $f$ non injective, oublier de regrouper les antécédents et écrire $P(f(X) = f(x)) = P(X = x)$.`,
        counterexample: r`Si $X$ est de loi uniforme sur $\{-1, 0, 1\}$, alors $X^2$ prend les valeurs $0$ et $1$ avec $P(X^2 = 1) = P(X = -1) + P(X = 1) = \frac{2}{3}$, et non $\frac{1}{3}$.`,
      },
      {
        statement: r`Confondre inégalités larges et strictes : pour une variable à valeurs entières, $P(X < k) = F_X(k - 1)$, et non $F_X(k)$.`,
        counterexample: r`Pour un dé équilibré, $P(X < 3) = P(X \le 2) = \frac{1}{3}$ alors que $F_X(3) = \frac{1}{2}$.`,
      },
      {
        statement: r`Confondre « avoir la même loi » et « être égales », ou croire que les lois de $X$ et de $Y$ suffisent à connaître celle du couple $(X, Y)$, donc celle de $X + Y$.`,
        counterexample: r`Si $X$ est le résultat d'un dé équilibré, $Y = 7 - X$ a la même loi que $X$, mais $X + Y$ vaut toujours $7$, alors que $X + X = 2X$ prend les valeurs $2, 4, \dots, 12$ : mêmes lois marginales, sommes de lois différentes.`,
      },
    ],
    workedExample: {
      statement: r`Une urne contient $n$ boules numérotées de $1$ à $n$, avec $n \ge 3$. On tire simultanément trois boules. Déterminer la loi du plus grand numéro tiré $X$, puis celle du plus petit numéro tiré $Y$.`,
      solution: r`**Modèle.** $\Omega$ est l'ensemble des parties à trois éléments de $\{1, \dots, n\}$, muni de la probabilité uniforme : $|\Omega| = \binom{n}{3}$.

**Valeurs.** Le plus grand de trois numéros distincts vaut au moins $3$ (tirage $\{1, 2, 3\}$) et au plus $n$ : $X(\Omega) = \{3, \dots, n\}$.

**Loi de $X$.** Pour $k \in \{3, \dots, n\}$, $\{X = k\}$ est réalisé quand la boule $k$ est tirée avec deux boules parmi les $k - 1$ de numéro plus petit : $\binom{k-1}{2}$ tirages. Donc

$$P(X = k) = \frac{\binom{k-1}{2}}{\binom{n}{3}} = \frac{3\,(k - 1)(k - 2)}{n(n - 1)(n - 2)}, \qquad 3 \le k \le n.$$

**Variante par la fonction de répartition.** $\{X \le k\}$ signifie que les trois boules sont parmi les $k$ premières : $P(X \le k) = \binom{k}{3} / \binom{n}{3}$, et la formule de Pascal $\binom{k}{3} - \binom{k-1}{3} = \binom{k-1}{2}$ redonne le résultat.

**Contrôle.** $\sum_{k=3}^{n} P(X = k) = P(X \le n) = \binom{n}{3} / \binom{n}{3} = 1$. Pour $n = 5$ : $P(X = 3) = \frac{1}{10}$, $P(X = 4) = \frac{3}{10}$, $P(X = 5) = \frac{6}{10}$.

**Loi de $Y$.** $Y(\Omega) = \{1, \dots, n - 2\}$ et, pour $k$ dans cet ensemble, $\{Y = k\}$ est réalisé quand la boule $k$ est tirée avec deux boules parmi les $n - k$ de numéro plus grand :

$$P(Y = k) = \frac{\binom{n-k}{2}}{\binom{n}{3}}, \qquad 1 \le k \le n - 2.$$

On constate que $P(Y = k) = P(X = n + 1 - k)$ : $Y$ a la même loi que $n + 1 - X$. C'était prévisible, car renuméroter les boules par $i \mapsto n + 1 - i$ ne change pas le modèle et échange le plus grand et le plus petit numéro.`,
    },
  },
};

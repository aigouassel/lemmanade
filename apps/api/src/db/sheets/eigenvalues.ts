import type { HandwrittenSheet } from "./define.ts";

export const EIGENVALUES_COURSE: HandwrittenSheet = {
  notion: "eigenvalues",
  kind: "course",
  content: {
    intro: String.raw`Un vecteur propre d'un endomorphisme $u$ est un vecteur non nul dont $u$ conserve la direction : $u$ le multiplie simplement par un scalaire, la valeur propre. Sur ces directions, $u$ agit comme une homothétie : les trouver est le premier pas pour comprendre $u$, calculer ses puissances ou le réduire.`,
    definitions: [
      {
        term: "Valeur propre, vecteur propre, spectre",
        statement: String.raw`Soient $E$ un $K$-espace vectoriel et $u \in \mathcal{L}(E)$. Un scalaire $\lambda \in K$ est une **valeur propre** de $u$ s'il existe un vecteur $x \in E$ **non nul** tel que $u(x) = \lambda x$. Un tel $x$ est un **vecteur propre** de $u$ associé à $\lambda$. Quand $E$ est de dimension finie, l'ensemble des valeurs propres de $u$ est son **spectre**, noté $\mathrm{Sp}(u)$.`,
      },
      {
        term: "Sous-espace propre",
        statement: String.raw`Pour $\lambda \in K$, on pose $E_\lambda(u) = \ker(u - \lambda\,\mathrm{id}_E) = \{x \in E \mid u(x) = \lambda x\}$. C'est un sous-espace vectoriel de $E$, et $\lambda$ est valeur propre si et seulement si $E_\lambda(u) \neq \{0\}$ ; on l'appelle alors le **sous-espace propre** associé à $\lambda$. Il est formé des vecteurs propres associés à $\lambda$ et du vecteur nul. En particulier $E_0(u) = \ker u$.`,
      },
      {
        term: "Éléments propres d'une matrice",
        statement: String.raw`Les valeurs propres, vecteurs propres et sous-espaces propres de $A \in \mathcal{M}_n(K)$ sont ceux de l'endomorphisme $X \mapsto AX$ de $K^n$ : $\lambda \in K$ est valeur propre de $A$ s'il existe une colonne $X \neq 0$ telle que $AX = \lambda X$. Le spectre dépend du corps : on précise $\mathrm{Sp}_{\mathbb{R}}(A)$ ou $\mathrm{Sp}_{\mathbb{C}}(A)$ quand il y a un doute.`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation des valeurs propres",
        statement: String.raw`$\lambda$ est valeur propre de $u$ si et seulement si $u - \lambda\,\mathrm{id}_E$ n'est pas injectif. Si $E$ est de dimension finie $n$ et si $A$ est la matrice de $u$ dans une base, cela équivaut à : $A - \lambda I_n$ n'est pas inversible, c'est-à-dire
$$\det(A - \lambda I_n) = 0.$$
On a alors $\dim E_\lambda(u) = n - \operatorname{rg}(A - \lambda I_n)$. En particulier, $0$ est valeur propre de $u$ si et seulement si $u$ n'est pas injectif.`,
        proofIdea: String.raw`$u(x) = \lambda x$ s'écrit $(u - \lambda\,\mathrm{id}_E)(x) = 0$ : il existe une solution non nulle exactement quand le noyau de $u - \lambda\,\mathrm{id}_E$ n'est pas réduit à $\{0\}$. En dimension finie, un endomorphisme est injectif si et seulement s'il est bijectif, donc si et seulement si le déterminant de sa matrice est non nul ; la dimension du noyau vient du théorème du rang.`,
      },
      {
        name: "Liberté des vecteurs propres",
        statement: String.raw`Des vecteurs propres $x_1, \dots, x_p$ de $u$ associés à des valeurs propres **deux à deux distinctes** $\lambda_1, \dots, \lambda_p$ forment une famille libre. Plus généralement, en réunissant des familles libres prises dans des sous-espaces propres distincts, on obtient encore une famille libre. Par conséquent, en dimension $n$ :
$$u \text{ a au plus } n \text{ valeurs propres}, \qquad \sum_{\lambda \in \mathrm{Sp}(u)} \dim E_\lambda(u) \le n.$$`,
        proofIdea: String.raw`Par récurrence sur $p$. Si $a_1 x_1 + \dots + a_p x_p = 0$, on applique $u$, ce qui donne $a_1 \lambda_1 x_1 + \dots + a_p \lambda_p x_p = 0$, puis on retranche $\lambda_p$ fois la relation de départ : $\sum_{i < p} a_i (\lambda_i - \lambda_p)\, x_i = 0$. Par hypothèse de récurrence, $a_i (\lambda_i - \lambda_p) = 0$, donc $a_i = 0$ pour $i < p$ puisque $\lambda_i \neq \lambda_p$. Il reste $a_p x_p = 0$, d'où $a_p = 0$ car $x_p \neq 0$.`,
      },
      {
        name: "Valeurs propres d'un polynôme en $u$",
        statement: String.raw`Si $u(x) = \lambda x$, alors $u^k(x) = \lambda^k x$ pour tout $k \in \mathbb{N}$ et, pour tout polynôme $P \in K[X]$, $P(u)(x) = P(\lambda)\, x$. En particulier, si $P(u) = 0$, toute valeur propre de $u$ est racine de $P$. Si de plus $u$ est bijectif et $x \neq 0$, alors $\lambda \neq 0$ et $u^{-1}(x) = \lambda^{-1} x$.`,
        proofIdea: String.raw`$u^k(x) = \lambda^k x$ par récurrence immédiate, puis $P(u)(x) = P(\lambda)x$ par linéarité, en sommant les monômes. Si $P(u) = 0$ et si $x$ est un vecteur propre associé à $\lambda$, alors $P(\lambda)\, x = 0$ avec $x \neq 0$, donc $P(\lambda) = 0$. La réciproque est fausse : une racine de $P$ n'est pas forcément valeur propre (voir les pièges de la fiche méthode).`,
      },
      {
        name: "Stabilité et commutation",
        statement: String.raw`Si $v \in \mathcal{L}(E)$ commute avec $u$, c'est-à-dire $u \circ v = v \circ u$, alors chaque sous-espace propre $E_\lambda(u)$ est stable par $v$. En particulier $E_\lambda(u)$ est stable par $u$, qui y agit comme l'homothétie de rapport $\lambda$.`,
        proofIdea: String.raw`Si $x \in E_\lambda(u)$, alors $u(v(x)) = v(u(x)) = v(\lambda x) = \lambda\, v(x)$, donc $v(x) \in E_\lambda(u)$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La matrice $J \in \mathcal{M}_n(\mathbb{R})$ dont tous les coefficients valent $1$, avec $n \ge 2$.`,
        explanation: String.raw`Pour toute colonne $X$, $JX = (x_1 + \dots + x_n)\, U$ où $U = (1, \dots, 1)^T$. Donc $JU = nU$ : $n$ est valeur propre. Et $JX = 0$ équivaut à $x_1 + \dots + x_n = 0$ : $0$ est valeur propre et $E_0 = \ker J$ est un hyperplan, de dimension $n - 1$. Il n'y a pas d'autre valeur propre : si $JX = \lambda X$ avec $\lambda \neq 0$ et $X \neq 0$, alors $X$ est colinéaire à $U$, donc $\lambda = n$. Ainsi $\mathrm{Sp}(J) = \{0, n\}$ et $E_n = \mathrm{Vect}\,(U)$, sans aucun calcul de déterminant.`,
      },
      {
        statement: String.raw`L'endomorphisme $u : P \mapsto XP$ de $\mathbb{R}[X]$.`,
        explanation: String.raw`Si $P \neq 0$, alors $\deg(XP) = \deg P + 1$, alors que $\deg(\lambda P) \le \deg P$ : l'égalité $XP = \lambda P$ est impossible. Cet endomorphisme n'a **aucune** valeur propre, et le même argument vaut sur $\mathbb{C}[X]$.`,
      },
      {
        statement: String.raw`La dérivation $D : f \mapsto f'$ sur l'espace $\mathcal{C}^\infty(\mathbb{R}, \mathbb{R})$.`,
        explanation: String.raw`L'équation $f' = \lambda f$ a pour solutions les fonctions $t \mapsto C e^{\lambda t}$, $C \in \mathbb{R}$. Tout réel $\lambda$ est donc valeur propre de $D$, avec $E_\lambda(D) = \mathrm{Vect}\,(t \mapsto e^{\lambda t})$, de dimension $1$. En dimension infinie, un endomorphisme peut avoir une infinité de valeurs propres. Le théorème de liberté s'applique : pour des réels $\lambda_1, \dots, \lambda_p$ deux à deux distincts, les fonctions $t \mapsto e^{\lambda_1 t}, \dots, t \mapsto e^{\lambda_p t}$ forment une famille libre.`,
      },
    ],
  },
};

export const EIGENVALUES_METHOD: HandwrittenSheet = {
  notion: "eigenvalues",
  kind: "method",
  content: {
    goal: String.raw`Déterminer les valeurs propres et les sous-espaces propres d'un endomorphisme en résolvant directement l'équation aux éléments propres $u(x) = \lambda x$.`,
    whenToUse: String.raw`L'endomorphisme est donné par une formule sur des polynômes, des suites, des fonctions ou des matrices, et écrire un déterminant serait lourd ou impossible (dimension infinie) ; la matrice a une structure visible (lignes de même somme, rang $1$, relation comme $u^2 = u$) ; ou l'on demande seulement de vérifier qu'un vecteur donné est propre, ou de décrire $E_\lambda$ pour un $\lambda$ donné.`,
    steps: [
      {
        title: "Poser l'équation aux éléments propres",
        detail: String.raw`Écrire $u(x) = \lambda x$ avec $\lambda \in K$ inconnu et $x$ **non nul** inconnu, en traduisant $x$ par ses coordonnées ou ses coefficients. On obtient un système linéaire en $x$, dépendant du paramètre $\lambda$.`,
      },
      {
        title: "Récolter les éléments propres visibles",
        detail: String.raw`Si $u$ n'est pas injectif, $0$ est valeur propre et $E_0 = \ker u$. Si toutes les lignes d'une matrice ont la même somme $s$, alors $(1, \dots, 1)^T$ est vecteur propre associé à $s$. Si l'on connaît un polynôme $P$ tel que $P(u) = 0$, les valeurs propres sont à chercher parmi les racines de $P$.`,
      },
      {
        title: String.raw`Discuter selon $\lambda$`,
        detail: String.raw`Résoudre le système par le pivot de Gauss en repérant les valeurs de $\lambda$ qui annulent un pivot : ce sont les seules candidates. Pour toute autre valeur, montrer que le système impose $x = 0$ : ce n'est pas une valeur propre. Pour chaque candidate, vérifier qu'il existe bien une solution non nulle.`,
      },
      {
        title: "Décrire chaque sous-espace propre",
        detail: String.raw`Pour chaque valeur propre $\lambda$, donner une base de $E_\lambda = \ker(u - \lambda\,\mathrm{id}_E)$ et sa dimension. Pour une matrice, $\dim E_\lambda = n - \operatorname{rg}(A - \lambda I_n)$.`,
      },
      {
        title: "Contrôler",
        detail: String.raw`Recalculer $u(x)$ pour chaque vecteur propre trouvé. En dimension $n$, il y a au plus $n$ valeurs propres et la somme des dimensions des sous-espaces propres ne dépasse pas $n$ : si elle vaut déjà $n$, la recherche est terminée.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier la condition $x \neq 0$. Le vecteur nul vérifie $u(0) = \lambda \cdot 0$ pour tout $\lambda$ : sans cette condition, tout scalaire serait valeur propre. Montrer que $\lambda$ est valeur propre, c'est exhiber une solution **non nulle**.`,
      },
      {
        statement: String.raw`Croire que la somme de deux vecteurs propres est un vecteur propre : c'est vrai s'ils sont associés à la même valeur propre (et si la somme est non nulle), faux en général.`,
        counterexample: String.raw`Pour $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, les vecteurs $e_1 = (1, 0)$ et $e_2 = (0, 1)$ sont propres, mais $A(e_1 + e_2) = (1, 2)$ n'est pas colinéaire à $e_1 + e_2 = (1, 1)$.`,
      },
      {
        statement: String.raw`Croire que les valeurs propres de $A + B$ ou de $AB$ s'obtiennent en ajoutant ou en multipliant celles de $A$ et de $B$.`,
        counterexample: String.raw`$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ ont pour seule valeur propre $0$. Pourtant $A + B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ a pour valeurs propres $1$ et $-1$, et $AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ a pour valeurs propres $1$ et $0$.`,
      },
      {
        statement: String.raw`Prendre toutes les racines d'un polynôme annulateur pour des valeurs propres : $P(u) = 0$ dit seulement que les valeurs propres sont **parmi** les racines de $P$.`,
        counterexample: String.raw`$P = X^2 - X$ annule $\mathrm{id}_E$, puisque $\mathrm{id}_E^2 = \mathrm{id}_E$. Mais si $E \neq \{0\}$, la seule valeur propre de $\mathrm{id}_E$ est $1$ : la racine $0$ n'en est pas une.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $u$ l'application définie sur $E = \mathbb{R}_2[X]$ par $u(P) = (X^2 - 1)P'' + 2XP'$. Vérifier que $u$ est un endomorphisme de $E$, puis déterminer ses valeurs propres et ses sous-espaces propres.`,
      solution: String.raw`**Cadre.** $u$ est linéaire, car la dérivation et la multiplication par un polynôme fixé le sont. Si $\deg P \le 2$, alors $P''$ est constant et $\deg P' \le 1$, donc $\deg u(P) \le 2$ : $u$ est un endomorphisme de $E$, qui est de dimension $3$.

**Équation.** Pour $P = a + bX + cX^2$, on a $P' = b + 2cX$ et $P'' = 2c$, donc

$$u(P) = 2c(X^2 - 1) + 2X(b + 2cX) = -2c + 2bX + 6cX^2.$$

En identifiant les coefficients, $u(P) = \lambda P$ équivaut au système

$$\lambda a = -2c, \qquad (2 - \lambda)\, b = 0, \qquad (6 - \lambda)\, c = 0.$$

**Discussion.** Le système est triangulaire ; les valeurs de $\lambda$ qui annulent un coefficient diagonal sont $0$, $2$ et $6$.

- Si $\lambda \notin \{0, 2, 6\}$ : les deux dernières équations donnent $b = 0$ et $c = 0$, puis la première donne $\lambda a = 0$, donc $a = 0$. Seul $P = 0$ convient : $\lambda$ n'est pas valeur propre.
- Si $\lambda = 0$ : $b = 0$, $c = 0$ et $a$ est quelconque. Donc $0$ est valeur propre et $E_0 = \mathrm{Vect}\,(1)$.
- Si $\lambda = 2$ : $c = 0$, puis $2a = 0$, et $b$ est quelconque. Donc $2$ est valeur propre et $E_2 = \mathrm{Vect}\,(X)$.
- Si $\lambda = 6$ : $b = 0$ et $6a = -2c$, soit $c = -3a$. Donc $6$ est valeur propre et $E_6 = \mathrm{Vect}\,(1 - 3X^2) = \mathrm{Vect}\,(3X^2 - 1)$.

**Conclusion.** $\mathrm{Sp}(u) = \{0, 2, 6\}$, et chaque sous-espace propre est une droite : $E_0 = \mathrm{Vect}\,(1)$, $E_2 = \mathrm{Vect}\,(X)$, $E_6 = \mathrm{Vect}\,(3X^2 - 1)$.

**Contrôles.** $u(1) = 0$ et $u(X) = 2X$ sont immédiats. Pour $P = 3X^2 - 1$ : $P' = 6X$, $P'' = 6$, donc $u(P) = 6(X^2 - 1) + 12X^2 = 18X^2 - 6 = 6P$. Enfin, $E$ étant de dimension $3$, $u$ a au plus $3$ valeurs propres : on les a toutes. Les trois vecteurs propres $1$, $X$, $3X^2 - 1$ forment une famille libre, comme l'annonce le théorème, et donc une base de $E$.`,
    },
  },
};

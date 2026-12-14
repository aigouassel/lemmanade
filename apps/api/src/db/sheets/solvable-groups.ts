import type { HandwrittenSheet } from "./define.ts";

export const SOLVABLE_GROUPS_COURSE: HandwrittenSheet = {
  notion: "solvable-groups",
  kind: "course",
  content: {
    intro: String.raw`Un groupe résoluble est un groupe que l'on peut « dévisser » en un nombre fini d'étages abéliens. La notion mesure à quel point un groupe s'éloigne de la commutativité, et c'est elle qui gouverne la résolubilité par radicaux des équations polynomiales en théorie de Galois.`,
    definitions: [
      {
        term: "Commutateur, groupe dérivé",
        statement: String.raw`Soit $G$ un groupe. Le **commutateur** de $x, y \in G$ est $[x, y] = xyx^{-1}y^{-1}$ ; il vaut $e$ si et seulement si $x$ et $y$ commutent. Le **groupe dérivé** $D(G)$ est le sous-groupe de $G$ **engendré** par tous les commutateurs.`,
      },
      {
        term: "Suite dérivée",
        statement: String.raw`La **suite dérivée** de $G$ est définie par $D^0(G) = G$ et $D^{i+1}(G) = D(D^i(G))$. C'est une suite décroissante de sous-groupes de $G$ :
$$G = D^0(G) \supset D^1(G) \supset D^2(G) \supset \cdots$$`,
      },
      {
        term: "Groupe résoluble",
        statement: String.raw`Le groupe $G$ est **résoluble** s'il existe un entier $n \ge 0$ tel que $D^n(G) = \{e\}$. Le plus petit $n$ qui convient est la **classe de résolubilité** de $G$. Les groupes résolubles de classe au plus $1$ sont exactement les groupes abéliens.`,
      },
    ],
    theorems: [
      {
        name: "Propriété universelle du groupe dérivé",
        statement: String.raw`$D(G)$ est un sous-groupe distingué de $G$ et le quotient $G / D(G)$ est abélien. De plus, pour tout sous-groupe distingué $N$ de $G$ :
$$G / N \text{ est abélien} \iff D(G) \subset N.$$`,
        proofIdea: String.raw`Pour tout morphisme $f$ défini sur $G$, $f([x, y]) = [f(x), f(y)]$. Avec les automorphismes intérieurs, le conjugué d'un commutateur est un commutateur : $D(G)$ est distingué. Avec la projection $\pi : G \to G/N$ : $G/N$ est abélien si et seulement si $[\pi(x), \pi(y)] = \pi([x, y])$ est trivial pour tous $x, y$, c'est-à-dire si $N$ contient tous les commutateurs, donc $D(G)$.`,
      },
      {
        name: "Caractérisation par une suite à quotients abéliens",
        statement: String.raw`Un groupe $G$ est résoluble si et seulement s'il existe une suite finie de sous-groupes
$$G = G_0 \supset G_1 \supset \cdots \supset G_n = \{e\}$$
telle que, pour tout $i < n$, $G_{i+1}$ est distingué dans $G_i$ et $G_i / G_{i+1}$ est abélien.`,
        proofIdea: String.raw`Si $G$ est résoluble, la suite dérivée convient. Réciproquement, $G_i / G_{i+1}$ abélien donne $D(G_i) \subset G_{i+1}$. Par récurrence, $D^i(G) \subset G_i$ : en effet $D^{i+1}(G) = D(D^i(G)) \subset D(G_i) \subset G_{i+1}$. Donc $D^n(G) \subset G_n = \{e\}$.`,
      },
      {
        name: "Stabilité : sous-groupes, quotients, extensions",
        statement: String.raw`Soit $G$ un groupe.

- Si $G$ est résoluble, tout sous-groupe de $G$ et toute image de $G$ par un morphisme (en particulier tout quotient) sont résolubles.
- Si $H$ est un sous-groupe **distingué** de $G$ tel que $H$ et $G/H$ sont résolubles, alors $G$ est résoluble.`,
        proofIdea: String.raw`Si $K \subset G$, alors $D^i(K) \subset D^i(G)$ ; si $f : G \to G'$ est un morphisme, $D^i(f(G)) = f(D^i(G))$. Pour l'extension : si $D^m(G/H)$ est trivial, alors $\pi(D^m(G)) = D^m(G/H)$ est trivial, donc $D^m(G) \subset H$ ; si de plus $D^n(H) = \{e\}$, alors $D^{m+n}(G) \subset D^n(H) = \{e\}$.`,
      },
      {
        name: String.raw`Les $p$-groupes finis sont résolubles`,
        statement: String.raw`Soit $p$ un nombre premier. Tout groupe fini d'ordre $p^k$ ($k \ge 0$) est résoluble.`,
        proofIdea: String.raw`Récurrence forte sur $k$. Le centre $Z(G)$ d'un $p$-groupe fini non trivial est non trivial (équation aux classes). Il est abélien, donc résoluble, et distingué ; le quotient $G / Z(G)$ est un $p$-groupe d'ordre strictement plus petit, résoluble par hypothèse de récurrence. On conclut par la stabilité par extension.`,
      },
      {
        name: "Groupes symétriques et alternés",
        statement: String.raw`Pour tout $n \ge 1$, $D(\mathfrak{S}_n) = \mathfrak{A}_n$. Pour $n \ge 5$, $D(\mathfrak{A}_n) = \mathfrak{A}_n$. Par conséquent, $\mathfrak{S}_n$ et $\mathfrak{A}_n$ sont résolubles si et seulement si $n \le 4$.`,
        proofIdea: String.raw`Un commutateur est de signature $1$, donc $D(\mathfrak{S}_n) \subset \mathfrak{A}_n$. Avec la convention $\sigma\tau = \sigma \circ \tau$, on vérifie que $(a\ b\ c) = [(a\ b), (a\ c)]$ : $D(\mathfrak{S}_n)$ contient les $3$-cycles, qui engendrent $\mathfrak{A}_n$. Si $n \ge 5$, on dispose de deux éléments $d, e$ distincts de $a, b, c$ et $(a\ b\ c) = [(a\ b\ d), (a\ c\ e)]$ est un commutateur d'éléments de $\mathfrak{A}_n$ : $D(\mathfrak{A}_n) = \mathfrak{A}_n$. La suite dérivée de $\mathfrak{S}_n$ stationne alors à $\mathfrak{A}_n \neq \{e\}$. Pour $n \le 4$, voir les exemples.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\mathfrak{S}_3$ est résoluble de classe $2$, sans être abélien.`,
        explanation: String.raw`$D(\mathfrak{S}_3) = \mathfrak{A}_3$, cyclique d'ordre $3$, donc abélien : $D^2(\mathfrak{S}_3) = \{e\}$. Comme $\mathfrak{S}_3$ n'est pas abélien, $D(\mathfrak{S}_3) \neq \{e\}$ et la classe est exactement $2$.`,
      },
      {
        statement: String.raw`$\mathfrak{S}_4$ est résoluble de classe $3$ : sa suite dérivée est $\mathfrak{S}_4 \supset \mathfrak{A}_4 \supset V_4 \supset \{e\}$.`,
        explanation: String.raw`$V_4 = \{e, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$ est distingué dans $\mathfrak{A}_4$ et $\mathfrak{A}_4 / V_4$ est d'ordre $3$, donc abélien : $D(\mathfrak{A}_4) \subset V_4$. Or $D(\mathfrak{A}_4)$ est distingué dans $\mathfrak{A}_4$ et non trivial ($\mathfrak{A}_4$ n'est pas abélien), et les trois doubles transpositions sont conjuguées dans $\mathfrak{A}_4$ : $D(\mathfrak{A}_4) = V_4$. Enfin $V_4$ est abélien, donc $D(V_4) = \{e\}$.`,
      },
      {
        statement: String.raw`Le groupe diédral d'ordre $2n$ ($n \ge 1$) est résoluble.`,
        explanation: String.raw`Le sous-groupe $R$ des rotations est cyclique d'ordre $n$, donc abélien, et d'indice $2$, donc distingué. Le quotient est d'ordre $2$, donc abélien. La suite « groupe diédral $\supset R \supset \{e\}$ » est à quotients abéliens.`,
      },
      {
        statement: String.raw`Contre-exemple : $\mathfrak{A}_5$ n'est pas résoluble.`,
        explanation: String.raw`$D(\mathfrak{A}_5) = \mathfrak{A}_5$ : la suite dérivée est constante et n'atteint jamais $\{e\}$. D'ordre $60$, $\mathfrak{A}_5$ est le plus petit groupe non résoluble. Tout groupe qui contient un sous-groupe isomorphe à $\mathfrak{A}_5$, comme $\mathfrak{S}_n$ pour $n \ge 5$, est donc non résoluble.`,
      },
    ],
  },
};

export const SOLVABLE_GROUPS_METHOD: HandwrittenSheet = {
  notion: "solvable-groups",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un groupe est résoluble (ou qu'il ne l'est pas), calculer son groupe dérivé et sa suite dérivée.`,
    whenToUse: String.raw`L'énoncé demande si un groupe est résoluble, demande $D(G)$ ou la classe de résolubilité ; ou bien on dispose d'un sous-groupe distingué évident (noyau d'un morphisme, sous-groupe d'indice $2$, sous-groupe de Sylow unique) qui permet de dévisser le groupe.`,
    steps: [
      {
        title: "Majorer le groupe dérivé par un noyau",
        detail: String.raw`Chercher un morphisme $f : G \to A$ vers un groupe **abélien** (signature, déterminant, coefficients diagonaux, projection sur un quotient d'ordre premier). Alors $G / \ker f$ est abélien, donc $D(G) \subset \ker f$.`,
      },
      {
        title: "Minorer le groupe dérivé par des commutateurs explicites",
        detail: String.raw`Calculer quelques commutateurs $[x, y]$ bien choisis et montrer qu'ils engendrent le candidat $N$ trouvé à l'étape précédente. Lorsque $N$ est petit, on peut aussi utiliser que $D(G)$ est distingué dans $G$, et non trivial dès que $G$ n'est pas abélien.`,
      },
      {
        title: "Itérer, ou dévisser",
        detail: String.raw`Recommencer avec $D(G)$ jusqu'à tomber sur $\{e\}$. Si l'on veut seulement la résolubilité, il est plus rapide de dévisser : trouver $H$ distingué dans $G$ avec $H$ et $G/H$ résolubles (abéliens, $p$-groupes, groupes déjà traités), ou exhiber directement une suite à quotients abéliens.`,
      },
      {
        title: "Pour montrer la non-résolubilité",
        detail: String.raw`Exhiber un sous-groupe ou un quotient non résoluble (typiquement isomorphe à $\mathfrak{A}_n$ ou $\mathfrak{S}_n$ avec $n \ge 5$), ou un sous-groupe $H \neq \{e\}$ **parfait**, c'est-à-dire tel que $D(H) = H$ : on a alors $H \subset D^i(G)$ pour tout $i$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que « $H$ et $G/H$ abéliens » entraîne « $G$ abélien » : on obtient seulement $G$ résoluble.`,
        counterexample: String.raw`$\mathfrak{A}_3$ et $\mathfrak{S}_3 / \mathfrak{A}_3$ sont cycliques, d'ordres $3$ et $2$, mais $\mathfrak{S}_3$ n'est pas abélien.`,
      },
      {
        statement: String.raw`Dévisser avec un sous-groupe $H$ qui n'est pas distingué : $G/H$ n'est alors pas un groupe, et la résolubilité de $H$ ne dit rien sur $G$, même si l'indice de $H$ est petit.`,
        counterexample: String.raw`$\mathfrak{A}_4$ est un sous-groupe résoluble d'indice $5$ de $\mathfrak{A}_5$, qui n'est pas résoluble.`,
      },
      {
        statement: String.raw`Traiter $D(G)$ comme l'ensemble des commutateurs : c'est le sous-groupe qu'ils **engendrent**, et un produit de commutateurs n'est pas toujours un commutateur. Pour montrer $D(G) \subset N$, il suffit en revanche de vérifier que chaque commutateur est dans le sous-groupe $N$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $K$ un corps commutatif ayant au moins $3$ éléments, et $T$ le groupe des matrices triangulaires supérieures inversibles de taille $2$ :
$$T = \left\{ \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} : a, d \in K^*,\ b \in K \right\}.$$

1. Déterminer $D(T)$.
2. Montrer que $T$ est résoluble et donner sa classe de résolubilité.
3. Pour $K = \mathbb{F}_3$, le groupe $T$ est d'ordre $12$. Est-il isomorphe à $\mathfrak{A}_4$ ?`,
      solution: String.raw`Pour $c \in K$, notons $u(c) = \begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix}$ et $U = \{u(c) : c \in K\}$. On a $u(c)u(c') = u(c + c')$ : $U$ est un sous-groupe de $T$ isomorphe à $(K, +)$, donc abélien.

**1. Majoration.** Le produit de deux éléments de $T$ est
$$\begin{pmatrix} a & b \\ 0 & d \end{pmatrix} \begin{pmatrix} a' & b' \\ 0 & d' \end{pmatrix} = \begin{pmatrix} aa' & ab' + bd' \\ 0 & dd' \end{pmatrix},$$
donc l'application $f : T \to K^* \times K^*$ qui à une matrice associe ses coefficients diagonaux $(a, d)$ est un morphisme de groupes. Son noyau est $U$ et $K^* \times K^*$ est abélien : $T / U$ est abélien, donc $D(T) \subset U$.

**Minoration.** Soit $a \in K^*$ et $b \in K$, et $\delta = \begin{pmatrix} a & 0 \\ 0 & 1 \end{pmatrix} \in T$. On calcule
$$\delta\, u(b)\, \delta^{-1} = \begin{pmatrix} a & ab \\ 0 & 1 \end{pmatrix} \begin{pmatrix} a^{-1} & 0 \\ 0 & 1 \end{pmatrix} = u(ab),$$
d'où
$$[\delta, u(b)] = \delta\, u(b)\, \delta^{-1}\, u(b)^{-1} = u(ab)\, u(-b) = u((a - 1)b).$$
Comme $K$ a au moins $3$ éléments, on peut choisir $a \in K \setminus \{0, 1\}$. Alors $a - 1 \neq 0$ et, pour tout $c \in K$, le choix $b = (a - 1)^{-1} c$ donne $u(c) = [\delta, u(b)] \in D(T)$. Donc $U \subset D(T)$, et finalement $D(T) = U$.

**2.** $U$ est abélien, donc $D^2(T) = D(U) = \{e\}$ : $T$ est résoluble. Comme $D(T) = U \neq \{e\}$ (car $u(1) \neq e$), $T$ n'est pas abélien : sa classe de résolubilité est exactement $2$.

**3.** Pour $K = \mathbb{F}_3$, $|T| = |K^*|^2 \cdot |K| = 2^2 \times 3 = 12 = |\mathfrak{A}_4|$. Mais $D(T) = U$ est d'ordre $|K| = 3$, alors que $D(\mathfrak{A}_4) = V_4$ est d'ordre $4$. Un isomorphisme $\varphi : T \to \mathfrak{A}_4$ vérifierait $\varphi(D(T)) = D(\mathfrak{A}_4)$, ce qui est impossible : $T$ n'est pas isomorphe à $\mathfrak{A}_4$.

Remarque : l'hypothèse sur $K$ est nécessaire. Pour $K = \mathbb{F}_2$, $K^* = \{1\}$, donc $T = U$ est d'ordre $2$, abélien, et $D(T) = \{e\} \neq U$.`,
    },
  },
};

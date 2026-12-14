import type { HandwrittenSheet } from "./define.ts";

export const SYMMETRIC_GROUP_COURSE: HandwrittenSheet = {
  notion: "symmetric-group",
  kind: "course",
  content: {
    intro: String.raw`Le groupe symétrique $\mathfrak{S}_n$ est le groupe des permutations de $\{1, \dots, n\}$, c'est-à-dire des façons de réordonner $n$ objets, pour la composition. C'est le premier exemple de groupe fini non abélien, et l'on y calcule avec deux notations : le tableau à deux lignes et les cycles.`,
    definitions: [
      {
        term: "Permutation, groupe symétrique",
        statement: String.raw`Une **permutation** d'un ensemble $E$ est une bijection de $E$ dans $E$. Les permutations de $E$ forment un groupe pour la composition, de neutre $\mathrm{id}$. Pour $E = \{1, \dots, n\}$, c'est le **groupe symétrique** $\mathfrak{S}_n$. On note $\sigma\tau = \sigma \circ \tau$ : on applique **d'abord** $\tau$, puis $\sigma$. Une permutation se note par un tableau, la seconde ligne donnant les images :
$$\sigma = \begin{pmatrix} 1 & 2 & \cdots & n \\ \sigma(1) & \sigma(2) & \cdots & \sigma(n) \end{pmatrix}.$$`,
      },
      {
        term: "Support",
        statement: String.raw`Le **support** de $\sigma \in \mathfrak{S}_n$ est l'ensemble des éléments qu'elle déplace : $\operatorname{supp} \sigma = \{k \mid \sigma(k) \neq k\}$. Les autres éléments sont ses **points fixes**. Le support est stable par $\sigma$ : si $\sigma(k) \neq k$, alors $\sigma(\sigma(k)) \neq \sigma(k)$ par injectivité.`,
      },
      {
        term: "Cycle, transposition",
        statement: String.raw`Soient $p \ge 2$ et $a_1, \dots, a_p$ des éléments distincts de $\{1, \dots, n\}$. Le **cycle** $(a_1\ a_2\ \dots\ a_p)$ est la permutation qui envoie $a_1$ sur $a_2$, $a_2$ sur $a_3$, …, $a_{p-1}$ sur $a_p$, $a_p$ sur $a_1$, et fixe tous les autres éléments. Sa **longueur** est $p$ (on dit $p$-cycle) et son support est $\{a_1, \dots, a_p\}$. Un même cycle a $p$ écritures : $(a_1\ a_2\ \dots\ a_p) = (a_2\ \dots\ a_p\ a_1) = \dots$ Une **transposition** est un $2$-cycle $(a\ b)$ : elle échange $a$ et $b$.`,
      },
    ],
    theorems: [
      {
        name: "Ordre et non-commutativité",
        statement: String.raw`$\mathfrak{S}_n$ est un groupe d'ordre $n!$. Il est abélien pour $n \le 2$ et non abélien dès que $n \ge 3$.`,
        proofIdea: String.raw`Pour construire une permutation, on a $n$ choix pour $\sigma(1)$, puis $n - 1$ pour $\sigma(2)$, et ainsi de suite : $n!$ injections de $\{1, \dots, n\}$ dans lui-même, toutes bijectives. Pour $n \ge 3$ : $(1\ 2)(2\ 3)$ envoie $1$ sur $2$, alors que $(2\ 3)(1\ 2)$ envoie $1$ sur $3$.`,
      },
      {
        name: "Supports disjoints",
        statement: String.raw`Deux permutations dont les supports sont disjoints commutent : si $\operatorname{supp} \sigma \cap \operatorname{supp} \tau = \varnothing$, alors $\sigma\tau = \tau\sigma$.`,
        proofIdea: String.raw`Soit $k \in \{1, \dots, n\}$. Si $k$ n'est dans aucun des deux supports, $\sigma\tau(k) = k = \tau\sigma(k)$. Si $k \in \operatorname{supp} \sigma$, alors $\sigma(k) \in \operatorname{supp} \sigma$ aussi, donc $\tau$ fixe $k$ et $\sigma(k)$ : $\sigma\tau(k) = \sigma(k) = \tau\sigma(k)$. Le cas $k \in \operatorname{supp} \tau$ est symétrique.`,
      },
      {
        name: "Calculs sur un cycle",
        statement: String.raw`Soit $c = (a_1\ a_2\ \dots\ a_p)$ un $p$-cycle. Alors $c^{-1} = (a_p\ \dots\ a_2\ a_1)$ ; $c^p = \mathrm{id}$ et $c^k \neq \mathrm{id}$ pour $1 \le k < p$ (autrement dit, $c$ est d'ordre $p$). Pour toute $\sigma \in \mathfrak{S}_n$, le conjugué d'un cycle est le cycle des images :
$$\sigma\, (a_1\ a_2\ \dots\ a_p)\, \sigma^{-1} = (\sigma(a_1)\ \sigma(a_2)\ \dots\ \sigma(a_p)).$$`,
        proofIdea: String.raw`$c^k$ envoie $a_i$ sur $a_{i+k}$, les indices étant lus modulo $p$ : $c^k(a_1) = a_{1+k} \neq a_1$ pour $1 \le k < p$, et $c^p$ fixe tout. Pour le conjugué : $\sigma c \sigma^{-1}$ envoie $\sigma(a_i)$ sur $\sigma(c(a_i)) = \sigma(a_{i+1})$ ; et si $y$ n'est pas l'un des $\sigma(a_i)$, alors $\sigma^{-1}(y)$ est fixé par $c$, donc $y$ est fixé.`,
      },
      {
        name: "Les transpositions engendrent $\\mathfrak{S}_n$",
        statement: String.raw`Pour $n \ge 2$, toute permutation de $\mathfrak{S}_n$ est un produit de transpositions (l'identité étant le produit vide, ou $(1\ 2)(1\ 2)$). Pour un cycle :
$$(a_1\ a_2\ \dots\ a_p) = (a_1\ a_2)(a_2\ a_3) \cdots (a_{p-1}\ a_p).$$
Une telle écriture n'est pas unique, et le nombre de transpositions non plus.`,
        proofIdea: String.raw`Récurrence sur $n$. Soit $\sigma \in \mathfrak{S}_n$. Si $\sigma(n) = n$, $\sigma$ permute $\{1, \dots, n - 1\}$ et l'on applique l'hypothèse de récurrence. Sinon, avec $\tau = (n\ \sigma(n))$, la permutation $\tau\sigma$ fixe $n$, donc est un produit de transpositions, et $\sigma = \tau(\tau\sigma)$ car $\tau^2 = \mathrm{id}$. La formule pour un cycle se vérifie en suivant l'image de chaque $a_i$, de droite à gauche.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Les six éléments de $\mathfrak{S}_3$.`,
        explanation: String.raw`$\mathfrak{S}_3 = \{\mathrm{id},\ (1\ 2),\ (1\ 3),\ (2\ 3),\ (1\ 2\ 3),\ (1\ 3\ 2)\}$ : l'identité, trois transpositions et deux $3$-cycles, inverses l'un de l'autre. On a $(1\ 2)(2\ 3) = (1\ 2\ 3)$ : en lisant de droite à gauche, $1 \mapsto 1 \mapsto 2$, $2 \mapsto 3 \mapsto 3$, $3 \mapsto 2 \mapsto 1$. Dans l'autre sens, $(2\ 3)(1\ 2) = (1\ 3\ 2)$ : le groupe n'est pas abélien.`,
      },
      {
        statement: String.raw`Dans $\mathfrak{S}_5$, produit de $c = (1\ 2\ 4)$ et $t = (2\ 5)$ dans les deux sens.`,
        explanation: String.raw`Pour $ct$, on applique $t$ puis $c$ : $1 \mapsto 1 \mapsto 2$, $2 \mapsto 5 \mapsto 5$, $5 \mapsto 2 \mapsto 4$, $4 \mapsto 4 \mapsto 1$, et $3$ est fixe : $ct = (1\ 2\ 5\ 4)$. Pour $tc$ : $1 \mapsto 2 \mapsto 5$, $5 \mapsto 5 \mapsto 2$, $2 \mapsto 4 \mapsto 4$, $4 \mapsto 1 \mapsto 1$ : $tc = (1\ 5\ 2\ 4)$. Contrôle par conjugaison : $tc = t(ct)t^{-1}$ est le cycle $(t(1)\ t(2)\ t(5)\ t(4)) = (1\ 5\ 2\ 4)$.`,
      },
      {
        statement: String.raw`Combien y a-t-il de $p$-cycles dans $\mathfrak{S}_n$ ? Application à $\mathfrak{S}_4$.`,
        explanation: String.raw`Il y a $n(n-1)\cdots(n-p+1)$ listes ordonnées $(a_1, \dots, a_p)$ d'éléments distincts, et chaque cycle correspond à $p$ listes : $\mathfrak{S}_n$ contient $\frac{n(n-1)\cdots(n-p+1)}{p}$ cycles de longueur $p$. Dans $\mathfrak{S}_4$ : $\frac{4 \times 3}{2} = 6$ transpositions, $\frac{4 \times 3 \times 2}{3} = 8$ cycles de longueur $3$ et $\frac{24}{4} = 6$ de longueur $4$. Avec l'identité, cela fait $21$ éléments : les $3$ qui manquent, comme $(1\ 2)(3\ 4)$, ne sont pas des cycles.`,
      },
    ],
  },
};

export const SYMMETRIC_GROUP_METHOD: HandwrittenSheet = {
  notion: "symmetric-group",
  kind: "method",
  content: {
    goal: String.raw`Calculer dans $\mathfrak{S}_n$ sans erreur : composer deux permutations, inverser, calculer une puissance, passer du tableau à deux lignes aux cycles et écrire une permutation comme produit de transpositions.`,
    whenToUse: String.raw`L'énoncé donne des permutations, sous forme de tableau ou de produit de cycles (pas forcément à supports disjoints), et demande $\sigma\tau$, $\tau\sigma$, $\sigma^{-1}$, $\sigma^k$ ou une écriture en transpositions. Ces calculs sont aussi la première étape de la décomposition en cycles et du calcul de la signature, qui ont leurs propres fiches.`,
    steps: [
      {
        title: "Fixer le sens de composition",
        detail: String.raw`$\sigma\tau = \sigma \circ \tau$ : la permutation de **droite** agit en premier. Dans un produit de plusieurs cycles, on lit donc les cycles de droite à gauche, et à l'intérieur de chaque cycle on lit « chaque élément est envoyé sur son voisin de droite, le dernier sur le premier ».`,
      },
      {
        title: "Suivre chaque élément",
        detail: String.raw`Pour chaque $k$ de $1$ à $n$, écrire la chaîne $k \mapsto \tau(k) \mapsto \sigma(\tau(k))$ et reporter le résultat dans la seconde ligne du tableau. Un élément absent d'un cycle est fixé par ce cycle.`,
      },
      {
        title: "Contrôler que le résultat est une bijection",
        detail: String.raw`La seconde ligne du tableau doit contenir chaque entier de $1$ à $n$ exactement une fois. Un entier répété ou manquant signale une erreur de calcul.`,
      },
      {
        title: "Inverser",
        detail: String.raw`Sur un tableau : lire de bas en haut ($\sigma^{-1}$ envoie $\sigma(k)$ sur $k$), puis réordonner les colonnes. Sur un cycle : l'écrire à l'envers. Sur un produit : inverser chaque facteur **et** renverser l'ordre, $(\sigma\tau)^{-1} = \tau^{-1}\sigma^{-1}$.`,
      },
      {
        title: "Passer aux cycles pour les puissances et les transpositions",
        detail: String.raw`Partir de $1$ et suivre $1 \mapsto \sigma(1) \mapsto \sigma(\sigma(1)) \mapsto \cdots$ jusqu'à revenir à $1$ : cela donne un premier cycle ; recommencer avec le plus petit élément non encore rencontré. Les cycles obtenus ont des supports disjoints, donc commutent : $\sigma^k$ est le produit de leurs puissances $k$-ièmes, et un $p$-cycle vérifie $c^p = \mathrm{id}$. Chaque cycle se casse ensuite en transpositions : $(a_1\ \dots\ a_p) = (a_1\ a_2)(a_2\ a_3) \cdots (a_{p-1}\ a_p)$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Composer de gauche à droite, c'est-à-dire calculer $\tau\sigma$ en croyant calculer $\sigma\tau$.`,
        counterexample: String.raw`$(1\ 2)(2\ 3) = (1\ 2\ 3)$ mais $(2\ 3)(1\ 2) = (1\ 3\ 2)$. Certains ouvrages adoptent la convention inverse : toujours vérifier celle de l'énoncé.`,
      },
      {
        statement: String.raw`Écrire $(\sigma\tau)^k = \sigma^k \tau^k$ ou $(\sigma\tau)^{-1} = \sigma^{-1}\tau^{-1}$ alors que $\sigma$ et $\tau$ ne commutent pas. C'est vrai pour des supports disjoints, faux en général.`,
        counterexample: String.raw`Avec $\sigma = (1\ 2)$ et $\tau = (2\ 3)$ : $(\sigma\tau)^2 = (1\ 2\ 3)^2 = (1\ 3\ 2)$, alors que $\sigma^2\tau^2 = \mathrm{id}$.`,
      },
      {
        statement: String.raw`Croire qu'une puissance d'un cycle est toujours un cycle.`,
        counterexample: String.raw`$(1\ 2\ 3\ 4)^2 = (1\ 3)(2\ 4)$ : le carré d'un $4$-cycle est un produit de deux transpositions à supports disjoints.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $\mathfrak{S}_6$, on considère
$$\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 3 & 5 & 4 & 1 & 6 & 2 \end{pmatrix} \qquad \text{et} \qquad \tau = (1\ 4\ 6)(2\ 3).$$
Calculer $\sigma\tau$ et $\tau\sigma$, puis $\sigma^{-1}$. Écrire $\sigma$ comme produit de cycles à supports disjoints, puis comme produit de transpositions. Calculer $\sigma^{50}$.`,
      solution: String.raw`**Images par $\tau$.** $\tau$ envoie $1 \mapsto 4$, $4 \mapsto 6$, $6 \mapsto 1$, échange $2$ et $3$, et fixe $5$.

**Calcul de $\sigma\tau$** ($\tau$ d'abord, puis $\sigma$) : $1 \mapsto 4 \mapsto 1$, $2 \mapsto 3 \mapsto 4$, $3 \mapsto 2 \mapsto 5$, $4 \mapsto 6 \mapsto 2$, $5 \mapsto 5 \mapsto 6$, $6 \mapsto 1 \mapsto 3$. Donc
$$\sigma\tau = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 1 & 4 & 5 & 2 & 6 & 3 \end{pmatrix}.$$

**Calcul de $\tau\sigma$** ($\sigma$ d'abord, puis $\tau$) : $1 \mapsto 3 \mapsto 2$, $2 \mapsto 5 \mapsto 5$, $3 \mapsto 4 \mapsto 6$, $4 \mapsto 1 \mapsto 4$, $5 \mapsto 6 \mapsto 1$, $6 \mapsto 2 \mapsto 3$. Donc
$$\tau\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 2 & 5 & 6 & 4 & 1 & 3 \end{pmatrix}.$$
Dans les deux cas, la seconde ligne contient chaque entier de $1$ à $6$ une fois ; et $\sigma\tau \neq \tau\sigma$.

**Inverse.** On lit le tableau de $\sigma$ de bas en haut : $3 \mapsto 1$, $5 \mapsto 2$, $4 \mapsto 3$, $1 \mapsto 4$, $6 \mapsto 5$, $2 \mapsto 6$. En réordonnant :
$$\sigma^{-1} = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 4 & 6 & 1 & 3 & 2 & 5 \end{pmatrix}.$$

**Cycles.** En partant de $1$ : $1 \mapsto 3 \mapsto 4 \mapsto 1$. Le plus petit élément restant est $2$ : $2 \mapsto 5 \mapsto 6 \mapsto 2$. Donc $\sigma = (1\ 3\ 4)(2\ 5\ 6)$.

**Transpositions.** $(1\ 3\ 4) = (1\ 3)(3\ 4)$ et $(2\ 5\ 6) = (2\ 5)(5\ 6)$, d'où $\sigma = (1\ 3)(3\ 4)(2\ 5)(5\ 6)$.

**Puissance.** Les deux $3$-cycles ont des supports disjoints, donc commutent : $\sigma^3 = (1\ 3\ 4)^3 (2\ 5\ 6)^3 = \mathrm{id}$. Comme $50 = 3 \times 16 + 2$, $\sigma^{50} = (\sigma^3)^{16} \sigma^2 = \sigma^2$, et $\sigma^2 = \sigma^{-1}$ puisque $\sigma^3 = \mathrm{id}$. Ainsi $\sigma^{50} = \sigma^{-1} = (4\ 3\ 1)(6\ 5\ 2)$, ce qui redonne bien le tableau de $\sigma^{-1}$ trouvé plus haut : $1 \mapsto 4$, $4 \mapsto 3$, $3 \mapsto 1$, $2 \mapsto 6$, $6 \mapsto 5$, $5 \mapsto 2$.`,
    },
  },
};

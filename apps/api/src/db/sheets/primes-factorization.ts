import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PRIMES_FACTORIZATION_COURSE: HandwrittenSheet = {
  notion: "primes-factorization",
  kind: "course",
  content: {
    intro: r`Les nombres premiers sont les « atomes » de la multiplication : tout entier $n \geq 2$ est un produit de nombres premiers, et d'une seule façon. Cette décomposition rend lisibles les diviseurs d'un entier, son PGCD avec un autre, ou le fait qu'il soit un carré.`,
    definitions: [
      {
        term: "Nombre premier, nombre composé",
        statement: r`Un entier $p \geq 2$ est **premier** si ses seuls diviseurs positifs sont $1$ et $p$. Un entier $n \geq 2$ qui n'est pas premier est dit **composé** : il s'écrit $n = ab$ avec $1 < a < n$ et $1 < b < n$. L'entier $1$ n'est ni premier ni composé. Les premiers nombres premiers sont $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \dots$`,
      },
      {
        term: "Décomposition en facteurs premiers",
        statement: r`Une **décomposition en facteurs premiers** d'un entier $n \geq 2$ est une écriture
$$n = p_1^{a_1}\, p_2^{a_2} \cdots p_r^{a_r}$$
avec $r \geq 1$, des nombres premiers $p_1 < p_2 < \dots < p_r$ et des exposants $a_i \geq 1$. Les $p_i$ sont les **diviseurs premiers** de $n$.`,
      },
    ],
    theorems: [
      {
        name: "Existence d'un diviseur premier",
        statement: r`Tout entier $n \geq 2$ admet un diviseur premier. Si $n$ est composé, il admet un diviseur premier $p$ tel que $p^2 \leq n$. Par contraposée : si aucun nombre premier $p$ avec $p^2 \leq n$ ne divise $n$, alors $n$ est premier.`,
        proofIdea: r`Soit $p$ le plus petit diviseur de $n$ qui soit $\geq 2$. Un diviseur $d \geq 2$ de $p$ divise $n$, donc $d \geq p$, donc $d = p$ : $p$ est premier. Si $n$ est composé, $p < n$ et $n = pm$ avec $m \geq 2$ ; $m$ est un diviseur de $n$, donc $m \geq p$ et $n = pm \geq p^2$.`,
      },
      {
        name: "Infinité des nombres premiers (Euclide)",
        statement: r`Il existe une infinité de nombres premiers.`,
        proofIdea: r`Soient $p_1, \dots, p_k$ des nombres premiers quelconques et $N = p_1 p_2 \cdots p_k + 1$. L'entier $N \geq 2$ a un diviseur premier $q$. Si $q$ était l'un des $p_i$, il diviserait $N - p_1 \cdots p_k = 1$ : impossible. Toute liste finie de nombres premiers est donc incomplète.`,
      },
      {
        name: "Lemme d'Euclide",
        statement: r`Soient $p$ un nombre premier et $a, b \in \mathbb{Z}$. Si $p \mid ab$, alors $p \mid a$ ou $p \mid b$. Plus généralement, si $p$ divise un produit $a_1 a_2 \cdots a_k$, il divise l'un des $a_i$.`,
        proofIdea: r`Si $p$ ne divise pas $a$, alors $p \wedge a = 1$, car les seuls diviseurs positifs de $p$ sont $1$ et $p$. Le lemme de Gauss donne alors $p \mid b$. Le cas de $k$ facteurs s'en déduit par récurrence.`,
      },
      {
        name: "Théorème fondamental de l'arithmétique",
        statement: r`Tout entier $n \geq 2$ admet une décomposition en facteurs premiers $n = p_1^{a_1} \cdots p_r^{a_r}$, et elle est **unique** : les nombres premiers $p_1 < \dots < p_r$ et les exposants $a_i \geq 1$ sont déterminés par $n$.`,
        proofIdea: r`Existence, par récurrence forte : si $n$ est premier, c'est fini ; sinon $n = ab$ avec $2 \leq a, b < n$, et on multiplie les décompositions de $a$ et de $b$. Unicité : si $p_1 \cdots p_s = q_1 \cdots q_t$ sont deux produits de nombres premiers (avec répétitions), $p_1$ divise le produit des $q_j$, donc l'un des $q_j$ par le lemme d'Euclide, donc lui est égal puisque $q_j$ est premier. On simplifie par ce facteur commun et on recommence.`,
      },
      {
        name: "Diviseurs d'un entier décomposé",
        statement: r`Soit $n = p_1^{a_1} \cdots p_r^{a_r}$ la décomposition de $n \geq 2$. Les diviseurs positifs de $n$ sont exactement les entiers
$$d = p_1^{b_1} \cdots p_r^{b_r} \quad \text{avec} \quad 0 \leq b_i \leq a_i \text{ pour tout } i,$$
et $n$ a exactement $(a_1 + 1)(a_2 + 1) \cdots (a_r + 1)$ diviseurs positifs.`,
        proofIdea: r`Un tel $d$ divise $n$ : le quotient est $p_1^{a_1 - b_1} \cdots p_r^{a_r - b_r}$. Réciproquement, si $n = dm$, le produit des décompositions de $d$ et de $m$ est une décomposition de $n$ ; par unicité, les facteurs premiers de $d$ sont parmi les $p_i$, avec un exposant au plus $a_i$. Par unicité encore, deux choix différents des $b_i$ donnent deux diviseurs différents, et il y a $a_i + 1$ choix pour chaque $b_i$.`,
      },
    ],
    examples: [
      {
        statement: r`Décomposition et diviseurs de $360$.`,
        explanation: r`$360 = 2 \times 180 = 2^2 \times 90 = 2^3 \times 45 = 2^3 \times 3^2 \times 5$. Il a donc $(3 + 1)(2 + 1)(1 + 1) = 24$ diviseurs positifs. On lit aussi les PGCD sur les décompositions, en prenant pour chaque nombre premier le plus petit des deux exposants : avec $84 = 2^2 \times 3 \times 7$, on obtient $360 \wedge 84 = 2^2 \times 3 = 12$. Cette lecture exposant par exposant est l'objet de la valuation $p$-adique.`,
      },
      {
        statement: r`Le nombre $211$ est-il premier ?`,
        explanation: r`Comme $15^2 = 225 > 211$, il suffit de tester les nombres premiers jusqu'à $13$. $211$ est impair ; la somme de ses chiffres est $4$, il n'est pas multiple de $3$ ; il ne se termine ni par $0$ ni par $5$ ; $211 = 7 \times 30 + 1$ ; $211 = 11 \times 19 + 2$ ; $211 = 13 \times 16 + 3$. Aucun ne divise $211$ : il est premier.`,
      },
      {
        statement: r`Il existe des suites aussi longues qu'on veut d'entiers consécutifs tous composés.`,
        explanation: r`Pour $n \geq 2$, les $n - 1$ entiers consécutifs $n! + 2,\ n! + 3,\ \dots,\ n! + n$ sont composés : pour $2 \leq k \leq n$, $k$ divise $n!$, donc $k$ divise $n! + k$, et $1 < k < n! + k$. Les nombres premiers sont en nombre infini, mais les écarts entre deux nombres premiers consécutifs ne sont pas bornés.`,
      },
    ],
  },
};

export const PRIMES_FACTORIZATION_METHOD: HandwrittenSheet = {
  notion: "primes-factorization",
  kind: "method",
  content: {
    goal: r`Décider si un entier est premier, le décomposer en facteurs premiers sinon, puis lire sur la décomposition ce qu'on cherche : nombre de diviseurs, PGCD, carré parfait.`,
    whenToUse: r`On demande si un entier donné est premier, sa décomposition, la liste ou le nombre de ses diviseurs, ou une question du type « quel est le plus petit entier $k$ tel que $kn$ soit un carré (un cube) ? ». La méthode par divisions successives convient aux entiers de taille raisonnable (quelques chiffres) ; pour le seul PGCD de deux grands entiers, l'algorithme d'Euclide est bien plus rapide.`,
    steps: [
      {
        title: "Extraire les petits facteurs évidents",
        detail: r`Utiliser les critères de divisibilité : par $2$ (dernier chiffre pair), par $5$ (dernier chiffre $0$ ou $5$), par $3$ (somme des chiffres multiple de $3$), par $11$ (somme alternée des chiffres multiple de $11$). Diviser autant de fois que possible par chaque facteur trouvé, en notant l'exposant, et continuer avec le quotient $m$.`,
      },
      {
        title: "Essayer les nombres premiers dans l'ordre croissant",
        detail: r`Tester $7, 11, 13, 17, \dots$ sur le quotient courant $m$ par division euclidienne. Dès qu'un premier $p$ divise $m$, le diviser autant de fois que possible, puis reprendre avec le nouveau quotient à partir du même $p$ : inutile de retester les nombres premiers plus petits.`,
      },
      {
        title: "S'arrêter à la racine carrée",
        detail: r`Si $m = 1$, la décomposition est terminée. Sinon, si aucun nombre premier $p$ avec $p^2 \leq m$ ne divise $m$, alors $m$ est premier : c'est le dernier facteur. La borne se recalcule sur le quotient courant $m$, qui diminue à chaque facteur trouvé. Pour un test de primalité, c'est la même règle appliquée à l'entier de départ.`,
      },
      {
        title: "Contrôler, puis exploiter",
        detail: r`Remultiplier les facteurs pour retrouver $n$. Ensuite, avec $n = p_1^{a_1} \cdots p_r^{a_r}$ : le nombre de diviseurs positifs est $(a_1 + 1) \cdots (a_r + 1)$ ; $n$ est un carré parfait si et seulement si tous les $a_i$ sont pairs (un cube : tous multiples de $3$) ; le PGCD de deux entiers s'obtient en prenant, pour chaque nombre premier, le plus petit des deux exposants.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Déclarer un entier premier parce qu'il n'a pas de « petit » diviseur, sans aller jusqu'à sa racine carrée.`,
        counterexample: r`Aucun des nombres $2, 3, 5, 7, 11$ ne divise $221$, et pourtant $221 = 13 \times 17$. Comme $14^2 = 196 \leq 221 < 225 = 15^2$, il fallait tester jusqu'à $13$.`,
      },
      {
        statement: r`Compter $1$ parmi les nombres premiers.`,
        counterexample: r`Si $1$ était premier, la décomposition ne serait plus unique : $6 = 2 \times 3 = 1 \times 2 \times 3 = 1^2 \times 2 \times 3$. C'est pour garder l'unicité qu'on exclut $1$.`,
      },
      {
        statement: r`Croire que $p_1 p_2 \cdots p_k + 1$ est toujours premier : la preuve d'Euclide dit seulement que ses diviseurs premiers ne sont pas dans la liste.`,
        counterexample: r`$2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$.`,
      },
      {
        statement: r`Appliquer le lemme d'Euclide à un diviseur qui n'est pas premier.`,
        counterexample: r`$6$ divise $4 \times 9 = 36$, mais $6$ ne divise ni $4$ ni $9$.`,
      },
    ],
    workedExample: {
      statement: r`1. Le nombre $397$ est-il premier ?

2. Décomposer $6936$ en facteurs premiers. Combien a-t-il de diviseurs positifs ? Quel est le plus petit entier $k \geq 1$ tel que $6936\,k$ soit un carré parfait ?`,
      solution: r`**1.** Comme $19^2 = 361 \leq 397 < 400 = 20^2$, il suffit de tester les nombres premiers jusqu'à $19$. $397$ est impair ; la somme de ses chiffres est $19$, il n'est pas multiple de $3$ ; il ne se termine ni par $0$ ni par $5$. Puis :

$$397 = 7 \times 56 + 5, \quad 397 = 11 \times 36 + 1, \quad 397 = 13 \times 30 + 7, \quad 397 = 17 \times 23 + 6, \quad 397 = 19 \times 20 + 17.$$

Aucun reste n'est nul : $397$ est premier.

**2.** Facteurs $2$ : $6936 = 2 \times 3468 = 2^2 \times 1734 = 2^3 \times 867$, et $867$ est impair.

Facteurs $3$ : la somme des chiffres de $867$ est $21$, donc $867 = 3 \times 289$ ; la somme des chiffres de $289$ est $19$, donc $3$ ne divise pas $289$.

Reste $m = 289$, à tester jusqu'à $17$ puisque $17^2 = 289$. Il ne se termine ni par $0$ ni par $5$ ; $289 = 7 \times 41 + 2$ ; $289 = 11 \times 26 + 3$ ; $289 = 13 \times 22 + 3$ ; enfin $289 = 17 \times 17$. Donc

$$6936 = 2^3 \times 3 \times 17^2.$$

Contrôle : $8 \times 3 \times 289 = 24 \times 289 = 6936$.

Nombre de diviseurs positifs : $(3 + 1)(1 + 1)(2 + 1) = 24$.

Carré parfait : un entier est un carré si et seulement si tous les exposants de sa décomposition sont pairs. Dans $6936\,k$, les exposants de $2$ et de $3$ valent $3$ et $1$ augmentés de ceux de $k$ : il faut que $2$ et $3$ apparaissent dans $k$ avec un exposant impair. Donc $2 \mid k$ et $3 \mid k$, et comme $2$ et $3$ figurent tous deux dans la décomposition de $k$, on a $k \geq 2 \times 3 = 6$. Réciproquement, $k = 6$ convient : $6936 \times 6 = 2^4 \times 3^2 \times 17^2 = (2^2 \times 3 \times 17)^2 = 204^2$. Le plus petit entier cherché est $k = 6$.`,
    },
  },
};

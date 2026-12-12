import type { HandwrittenSheet } from "./define.ts";

export const FINITE_FIELDS_COURSE: HandwrittenSheet = {
  notion: "finite-fields",
  kind: "course",
  content: {
    intro: String.raw`Un corps fini a pour cardinal une puissance d'un nombre premier, et pour chaque telle puissance $q$ il existe, à isomorphisme près, un unique corps à $q$ éléments, noté $\mathbb{F}_q$. Sa structure est entièrement explicite : groupe multiplicatif cyclique, sous-corps indexés par les diviseurs, automorphismes engendrés par le Frobenius.`,
    definitions: [
      {
        term: "Caractéristique",
        statement: String.raw`La **caractéristique** d'un anneau intègre $A$ est l'entier $p \ge 0$ tel que $\ker(\mathbb{Z} \to A) = p\mathbb{Z}$. Pour un corps fini, elle est un nombre premier $p$, et le sous-corps engendré par $1$ est isomorphe à $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$.`,
      },
      {
        term: "Morphisme de Frobenius",
        statement: String.raw`Dans un corps $K$ de caractéristique $p$, l'application $\mathrm{Frob} : x \mapsto x^p$ est un morphisme de corps, car $(x + y)^p = x^p + y^p$ : les coefficients binomiaux $\binom{p}{k}$, $0 < k < p$, sont divisibles par $p$. Si $K$ est fini, c'est un automorphisme.`,
      },
      {
        term: "Élément primitif",
        statement: String.raw`Un élément de $\mathbb{F}_q$ est **primitif** s'il engendre le groupe multiplicatif $\mathbb{F}_q^\times$, c'est-à-dire s'il est d'ordre $q - 1$.`,
      },
    ],
    theorems: [
      {
        name: "Cardinal",
        statement: String.raw`Un corps fini $K$ de caractéristique $p$ a $p^n$ éléments, où $n = [K : \mathbb{F}_p]$.`,
        proofIdea: String.raw`$K$ est un espace vectoriel sur son sous-corps premier $\mathbb{F}_p$, de dimension finie $n$ : il est en bijection avec $\mathbb{F}_p^n$.`,
      },
      {
        name: "Existence et unicité",
        statement: String.raw`Pour tout nombre premier $p$ et tout $n \ge 1$, il existe un corps à $q = p^n$ éléments, unique à isomorphisme près : c'est le corps de décomposition de $X^q - X$ sur $\mathbb{F}_p$, dont il est exactement l'ensemble des racines. Si $P \in \mathbb{F}_p[X]$ est irréductible de degré $n$, alors $\mathbb{F}_p[X]/(P) \simeq \mathbb{F}_q$.`,
        proofIdea: String.raw`Dans un corps à $q$ éléments, tout $x \neq 0$ vérifie $x^{q-1} = 1$ (Lagrange dans $K^\times$), donc tout $x$ est racine de $X^q - X$, qui a ainsi ses $q$ racines dans $K$. Réciproquement, $X^q - X$ a pour dérivée $-1$ : ses racines sont simples, et elles forment un corps (stable par somme et produit grâce au Frobenius), qui a donc $q$ éléments.`,
      },
      {
        name: "Groupe multiplicatif cyclique",
        statement: String.raw`$\mathbb{F}_q^\times$ est cyclique d'ordre $q - 1$ : il possède $\varphi(q - 1)$ éléments primitifs. Plus généralement, tout sous-groupe fini du groupe multiplicatif d'un corps est cyclique.`,
        proofIdea: String.raw`Pour chaque $d \mid q - 1$, les éléments d'ordre $d$ sont racines de $X^d - 1$, qui a au plus $d$ racines : il y en a $0$ ou $\varphi(d)$. Comme $\sum_{d \mid q-1} \varphi(d) = q - 1$, il y en a toujours $\varphi(d)$, en particulier pour $d = q - 1$.`,
      },
      {
        name: "Sous-corps",
        statement: String.raw`Les sous-corps de $\mathbb{F}_{p^n}$ sont exactement les $\mathbb{F}_{p^d}$ pour $d$ divisant $n$, un pour chaque diviseur : $\mathbb{F}_{p^d} = \{x \mid x^{p^d} = x\}$. Le groupe des automorphismes de $\mathbb{F}_{p^n}$ est cyclique d'ordre $n$, engendré par le Frobenius.`,
        proofIdea: String.raw`Si $\mathbb{F}_{p^d} \subset \mathbb{F}_{p^n}$, la multiplicativité des degrés donne $d \mid n$. Réciproquement, si $d \mid n$, alors $p^d - 1$ divise $p^n - 1$, donc $X^{p^d} - X$ divise $X^{p^n} - X$, et ses racines forment un sous-corps à $p^d$ éléments.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\mathbb{F}_4 = \mathbb{F}_2[X]/(X^2 + X + 1)$.`,
        explanation: String.raw`$X^2 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$ et est de degré $2$ : il est irréductible. En notant $\alpha$ la classe de $X$, $\mathbb{F}_4 = \{0, 1, \alpha, \alpha + 1\}$ avec $\alpha^2 = \alpha + 1$. Ce n'est **pas** $\mathbb{Z}/4\mathbb{Z}$, qui n'est pas un corps ($2 \times 2 = 0$).`,
      },
      {
        statement: String.raw`$\mathbb{F}_9 = \mathbb{F}_3[i]$, avec $i^2 = -1$.`,
        explanation: String.raw`$X^2 + 1$ est irréductible sur $\mathbb{F}_3$, car $-1$ n'est pas un carré modulo $3$. L'élément $i$ est d'ordre $4$, donc non primitif ; en revanche $(1 + i)^2 = 2i$ et $(1 + i)^4 = (2i)^2 = -4 = -1$, donc $1 + i$ est d'ordre $8$ : il est primitif.`,
      },
      {
        statement: String.raw`$\mathbb{F}_4 \not\subset \mathbb{F}_8$.`,
        explanation: String.raw`$2$ ne divise pas $3$ : les seuls sous-corps de $\mathbb{F}_8$ sont $\mathbb{F}_2$ et $\mathbb{F}_8$, bien que $4 < 8$.`,
      },
    ],
  },
};

export const FINITE_FIELDS_METHOD: HandwrittenSheet = {
  notion: "finite-fields",
  kind: "method",
  content: {
    goal: String.raw`Construire explicitement un corps fini $\mathbb{F}_{p^n}$ comme quotient $\mathbb{F}_p[X]/(P)$, et y calculer : produits, inverses, ordre des éléments, éléments primitifs.`,
    whenToUse: String.raw`On demande de construire $\mathbb{F}_q$, de calculer un inverse ou une puissance dans un corps fini, de trouver un générateur de $\mathbb{F}_q^\times$, ou de montrer qu'un polynôme de petit degré est irréductible sur $\mathbb{F}_p$.`,
    steps: [
      {
        title: "Choisir un polynôme irréductible",
        detail: String.raw`Trouver $P \in \mathbb{F}_p[X]$ unitaire de degré $n$ irréductible. En degré $2$ ou $3$, il suffit qu'il n'ait pas de racine dans $\mathbb{F}_p$. En degré $4$ ou $5$, il faut aussi vérifier qu'il n'est divisible par aucun irréductible de degré $2$.`,
      },
      {
        title: "Écrire les éléments",
        detail: String.raw`En notant $\alpha$ la classe de $X$, tout élément s'écrit de façon unique $a_0 + a_1 \alpha + \dots + a_{n-1} \alpha^{n-1}$ avec $a_i \in \mathbb{F}_p$. On multiplie comme des polynômes, puis on réduit grâce à $P(\alpha) = 0$.`,
      },
      {
        title: "Inverser",
        detail: String.raw`Pour $x = Q(\alpha) \neq 0$, une relation de Bézout $UQ + VP = 1$ donne $x^{-1} = U(\alpha)$. Variante : $x^{-1} = x^{q-2}$. Souvent, la relation $P(\alpha) = 0$ fournit directement $\alpha^{-1}$.`,
      },
      {
        title: "Tester la primitivité",
        detail: String.raw`L'ordre de $x \in \mathbb{F}_q^\times$ divise $q - 1$. $x$ est primitif si et seulement si $x^{(q-1)/\ell} \neq 1$ pour chaque nombre premier $\ell$ divisant $q - 1$. Si $q - 1$ est premier, tout élément différent de $0$ et $1$ est primitif.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Conclure à l'irréductibilité d'un polynôme de degré $\ge 4$ parce qu'il n'a pas de racine.`,
        counterexample: String.raw`Sur $\mathbb{F}_2$, $X^4 + X^2 + 1$ n'a pas de racine, mais $X^4 + X^2 + 1 = (X^2 + X + 1)^2$.`,
      },
      {
        statement: String.raw`Confondre $\mathbb{F}_{p^n}$ avec l'anneau $\mathbb{Z}/p^n\mathbb{Z}$, qui n'est pas un corps dès que $n \ge 2$ ($p$ n'y est pas inversible).`,
      },
      {
        statement: String.raw`Croire que $\mathbb{F}_{p^m} \subset \mathbb{F}_{p^n}$ dès que $m \le n$ : il faut $m \mid n$.`,
        counterexample: String.raw`$\mathbb{F}_{4}$ n'est pas un sous-corps de $\mathbb{F}_{8}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Construire $\mathbb{F}_8$, calculer l'inverse de la classe $\alpha$ de $X$, et vérifier que $\alpha$ engendre $\mathbb{F}_8^\times$.`,
      solution: String.raw`$P = X^3 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$ ($P(0) = P(1) = 1$) et est de degré $3$ : il est irréductible, et $\mathbb{F}_8 = \mathbb{F}_2[X]/(P)$, avec $\alpha^3 = \alpha + 1$ (en caractéristique $2$, $-1 = 1$).

Inverse : $\alpha^3 + \alpha = 1$ s'écrit $\alpha(\alpha^2 + 1) = 1$, donc $\alpha^{-1} = \alpha^2 + 1$.

Puissances : $\alpha^3 = \alpha + 1$, $\alpha^4 = \alpha^2 + \alpha$, $\alpha^5 = \alpha^3 + \alpha^2 = \alpha^2 + \alpha + 1$, $\alpha^6 = \alpha^3 + \alpha^2 + \alpha = \alpha^2 + 1$, $\alpha^7 = \alpha^3 + \alpha = 1$. Les sept puissances $\alpha^0, \dots, \alpha^6$ sont distinctes : $\alpha$ est primitif. C'était prévisible : $|\mathbb{F}_8^\times| = 7$ est premier, donc tout élément différent de $1$ l'engendre. On retrouve aussi $\alpha^{-1} = \alpha^6 = \alpha^2 + 1$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const DIVISIBILITY_COURSE: HandwrittenSheet = {
  notion: "divisibility",
  kind: "course",
  content: {
    intro: r`Dans $\mathbb{Z}$, on ne peut pas toujours diviser : la relation « $a$ divise $b$ » dit quand c'est possible, et la division euclidienne dit ce qu'il reste quand ça ne l'est pas. Ces deux outils sont le point de départ de toute l'arithmétique : PGCD, nombres premiers, congruences.`,
    definitions: [
      {
        term: "Diviseur, multiple",
        statement: r`Soient $a, b \in \mathbb{Z}$. On dit que $a$ **divise** $b$, et on note $a \mid b$, s'il existe $k \in \mathbb{Z}$ tel que $b = ak$. On dit aussi que $a$ est un **diviseur** de $b$, ou que $b$ est un **multiple** de $a$. L'ensemble des multiples de $a$ est noté $a\mathbb{Z}$. Cas particuliers : $1$ et $-1$ divisent tout entier ; tout entier divise $0$ ; $0$ ne divise que $0$.`,
      },
      {
        term: "Quotient et reste",
        statement: r`Soient $a \in \mathbb{Z}$ et $b \in \mathbb{Z}$ avec $b \neq 0$. Effectuer la **division euclidienne** de $a$ par $b$, c'est écrire $a = bq + r$ avec $q, r \in \mathbb{Z}$ et $0 \leq r < |b|$. L'entier $q$ est le **quotient**, $r$ est le **reste**. On a $b \mid a$ si et seulement si le reste est nul.`,
      },
    ],
    theorems: [
      {
        name: "Propriétés de la divisibilité",
        statement: r`Pour tous $a, b, c, d \in \mathbb{Z}$ :

- $a \mid a$ ; si $a \mid b$ et $b \mid c$, alors $a \mid c$ ;
- $a \mid b$ et $b \mid a$ si et seulement si $|a| = |b|$ ;
- si $d \mid a$ et $d \mid b$, alors $d \mid au + bv$ pour tous $u, v \in \mathbb{Z}$ ;
- si $a \mid b$ et $b \neq 0$, alors $|a| \leq |b|$. En particulier, un entier non nul n'a qu'un nombre fini de diviseurs.`,
        proofIdea: r`Tout vient de la définition. Par exemple, si $a = dk$ et $b = d\ell$, alors $au + bv = d(ku + \ell v)$. Si $b = ak$ et $a = b\ell$, alors $a = ak\ell$ : soit $a = 0$ (et alors $b = 0$), soit $k\ell = 1$, donc $k = \pm 1$ et $b = \pm a$. Enfin, si $b = ak$ avec $b \neq 0$, alors $k \neq 0$, donc $|k| \geq 1$ et $|b| = |a||k| \geq |a|$.`,
      },
      {
        name: "Théorème de la division euclidienne",
        statement: r`Pour tout $a \in \mathbb{Z}$ et tout $b \in \mathbb{Z}$ non nul, il existe un **unique** couple $(q, r) \in \mathbb{Z}^2$ tel que
$$a = bq + r \quad \text{et} \quad 0 \leq r < |b|.$$`,
        proofIdea: r`Existence, pour $b > 0$ : parmi les entiers naturels de la forme $a - bk$, $k \in \mathbb{Z}$ (il y en a : prendre $k = -|a|$), soit $r = a - bq$ le plus petit. Si on avait $r \geq b$, alors $r - b = a - b(q + 1)$ serait un entier naturel de la même forme, plus petit : absurde. Pour $b < 0$, on divise par $-b$ et on change le signe du quotient. Unicité : si $bq + r = bq' + r'$, alors $|b|\,|q - q'| = |r' - r| < |b|$, ce qui force $q = q'$, puis $r = r'$.`,
      },
      {
        name: "Sous-groupes de ℤ",
        statement: r`Soit $H$ une partie non vide de $\mathbb{Z}$ telle que $x - y \in H$ pour tous $x, y \in H$ (c'est-à-dire un sous-groupe de $(\mathbb{Z}, +)$). Alors il existe un unique $n \in \mathbb{N}$ tel que $H = n\mathbb{Z}$.`,
        proofIdea: r`$H$ contient $0 = x - x$, les opposés $-x = 0 - x$ et les sommes $x + y = x - (-y)$, donc tous les multiples de chacun de ses éléments. Si $H = \{0\}$, $n = 0$ convient. Sinon, $H$ contient un entier strictement positif ; soit $n$ le plus petit. Alors $n\mathbb{Z} \subset H$. Réciproquement, pour $x \in H$, la division euclidienne $x = nq + r$ donne $r = x - nq \in H$ avec $0 \leq r < n$ : par minimalité de $n$, $r = 0$ et $x \in n\mathbb{Z}$.`,
      },
      {
        name: "Écriture en base b",
        statement: r`Soit $b \geq 2$ un entier. Tout entier $n \geq 1$ s'écrit de manière unique
$$n = c_p b^p + \dots + c_1 b + c_0$$
avec $p \in \mathbb{N}$, des chiffres $c_k \in \{0, 1, \dots, b - 1\}$ et $c_p \neq 0$.`,
        proofIdea: r`Dans une telle écriture, $n = b\,(c_p b^{p-1} + \dots + c_1) + c_0$ avec $0 \leq c_0 < b$ : $c_0$ est nécessairement le reste de la division euclidienne de $n$ par $b$, et les autres chiffres sont ceux du quotient, strictement plus petit que $n$. On conclut par récurrence forte ; en pratique, on obtient les chiffres par divisions successives par $b$.`,
      },
    ],
    examples: [
      {
        statement: r`Division euclidienne de $-17$ par $5$, puis de $17$ par $-5$.`,
        explanation: r`$-17 = 5 \times (-4) + 3$ : le quotient est $-4$ et le reste $3$. L'égalité $-17 = 5 \times (-3) - 2$ est vraie, mais ce n'est pas la division euclidienne, car $-2 < 0$. De même, $17 = (-5) \times (-3) + 2$ : quotient $-3$, reste $2$, avec bien $0 \leq 2 < |-5|$.`,
      },
      {
        statement: r`Pour tout $n \in \mathbb{Z}$, $3$ divise $n^3 - n$.`,
        explanation: r`$n^3 - n = (n - 1)\,n\,(n + 1)$. Le reste de $n$ dans la division par $3$ vaut $0$, $1$ ou $2$. S'il vaut $0$, $3 \mid n$ ; s'il vaut $1$, $n = 3q + 1$ et $3 \mid n - 1$ ; s'il vaut $2$, $n = 3q + 2$ et $3 \mid n + 1$. Dans les trois cas, $3$ divise l'un des facteurs, donc le produit. La division euclidienne sert ici à ramener une infinité d'entiers à trois cas.`,
      },
      {
        statement: r`Écriture de $100$ en base $2$.`,
        explanation: r`Divisions successives par $2$ : $100 = 2 \times 50 + 0$, $50 = 2 \times 25 + 0$, $25 = 2 \times 12 + 1$, $12 = 2 \times 6 + 0$, $6 = 2 \times 3 + 0$, $3 = 2 \times 1 + 1$, $1 = 2 \times 0 + 1$. Les restes, lus du dernier au premier, donnent $100 = \overline{1100100}^{\,2}$, c'est-à-dire $100 = 2^6 + 2^5 + 2^2 = 64 + 32 + 4$.`,
      },
    ],
  },
};

export const DIVISIBILITY_METHOD: HandwrittenSheet = {
  notion: "divisibility",
  kind: "method",
  content: {
    goal: r`Déterminer tous les entiers $n$ pour lesquels une expression $A(n)$ divise une autre expression $B(n)$.`,
    whenToUse: r`L'énoncé demande « pour quels entiers $n$ le nombre $A(n)$ divise-t-il $B(n)$ ? », ou, ce qui revient au même, pour quels $n$ la fraction $\dfrac{B(n)}{A(n)}$ est un entier, ou encore quels sont les points à coordonnées entières de la courbe $y = \dfrac{B(x)}{A(x)}$. $A$ et $B$ sont des polynômes à coefficients entiers, $A$ le plus souvent de degré $1$.`,
    steps: [
      {
        title: "Nommer le diviseur",
        detail: r`Poser $d = A(n)$ et supposer que $d \mid B(n)$. Comme $d \mid A(n)$ aussi, $d$ divise toute combinaison $u\,A(n) + v\,B(n)$ à coefficients entiers, y compris quand $u$ et $v$ sont eux-mêmes des expressions entières en $n$.`,
      },
      {
        title: "Éliminer n par une combinaison",
        detail: r`Choisir la combinaison pour que $n$ disparaisse. Si $A(n) = an + b$ et $B(n) = cn + e$ : $a\,B(n) - c\,A(n) = ae - bc$. Si $B$ est de degré plus grand, faire la division de $B$ par $A$ comme pour des polynômes, quitte à multiplier d'abord $B$ par une constante pour ne garder que des coefficients entiers. On obtient $d \mid c_0$, où $c_0$ est un entier **constant**.`,
      },
      {
        title: "Lister tous les diviseurs de la constante",
        detail: r`Si $c_0 \neq 0$, il n'a qu'un nombre fini de diviseurs, positifs **et négatifs**. Pour chacun, résoudre $A(n) = \text{diviseur}$ et ne garder que les solutions $n$ entières. On obtient une liste finie de candidats.`,
      },
      {
        title: "Vérifier chaque candidat",
        detail: r`Les étapes précédentes donnent seulement une condition nécessaire : on a montré « si $A(n) \mid B(n)$, alors $A(n) \mid c_0$ », pas la réciproque. Tester chaque candidat dans la relation de départ, puis conclure en donnant l'ensemble des solutions.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier les diviseurs négatifs de la constante.`,
        counterexample: r`Pour $n - 3 \mid 8$, les diviseurs de $8$ sont $\pm 1, \pm 2, \pm 4, \pm 8$ : huit valeurs de $n$, à savoir $4, 2, 5, 1, 7, -1, 11, -5$. En ne gardant que les diviseurs positifs, on perd $n = 2$, $n = 1$, $n = -1$ et $n = -5$.`,
      },
      {
        statement: r`Sauter la vérification finale, en croyant avoir raisonné par équivalences.`,
        counterexample: r`Si $2n \mid n + 2$, alors $2n \mid 2(n + 2) - 2n = 4$, d'où $2n \in \{\pm 2, \pm 4\}$ et $n \in \{1, -1, 2, -2\}$. Mais $n = 1$ ne convient pas ($2$ ne divise pas $3$), ni $n = -1$ ($-2$ ne divise pas $1$). Seuls $n = 2$ ($4 \mid 4$) et $n = -2$ ($-4 \mid 0$) sont solutions.`,
      },
      {
        statement: r`Accepter un reste négatif dans une division euclidienne : le reste $r$ vérifie toujours $0 \leq r < |b|$.`,
        counterexample: r`$-17 = 5 \times (-3) - 2$ est une égalité vraie, mais le reste de $-17$ par $5$ est $3$, car $-17 = 5 \times (-4) + 3$. Beaucoup de calculatrices et de langages de programmation renvoient $-2$ : ce n'est pas la convention mathématique.`,
      },
    ],
    workedExample: {
      statement: r`Déterminer tous les entiers $n \in \mathbb{Z}$ tels que $2n + 1$ divise $n^2 + 2$.`,
      solution: r`**Condition nécessaire.** Soit $n \in \mathbb{Z}$ tel que $d = 2n + 1$ divise $n^2 + 2$. Pour éliminer $n$, on multiplie par $4$ afin de faire apparaître $(2n)^2$ :

$$4(n^2 + 2) - (2n - 1)(2n + 1) = 4n^2 + 8 - (4n^2 - 1) = 9.$$

Comme $d$ divise $n^2 + 2$ et $2n + 1$, il divise cette combinaison : $d \mid 9$.

**Candidats.** Les diviseurs de $9$ sont $\pm 1, \pm 3, \pm 9$. L'équation $2n + 1 = \delta$ donne $n = 0$ pour $\delta = 1$, $n = -1$ pour $\delta = -1$, $n = 1$ pour $\delta = 3$, $n = -2$ pour $\delta = -3$, $n = 4$ pour $\delta = 9$ et $n = -5$ pour $\delta = -9$.

**Vérification.** Pour $n = 0$ : $1 \mid 2$. Pour $n = -1$ : $-1 \mid 3$. Pour $n = 1$ : $3 \mid 3$. Pour $n = -2$ : $-3 \mid 6$. Pour $n = 4$ : $9 \mid 18$. Pour $n = -5$ : $-9 \mid 27$. Les six candidats conviennent.

**Conclusion.** Les entiers cherchés sont $n \in \{-5, -2, -1, 0, 1, 4\}$.

La vérification n'était pas une formalité : de $d \mid 9$ on déduit seulement $d \mid 4(n^2 + 2)$, pas $d \mid n^2 + 2$.`,
    },
  },
};

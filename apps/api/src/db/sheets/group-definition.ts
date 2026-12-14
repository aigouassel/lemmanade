import type { HandwrittenSheet } from "./define.ts";

export const GROUP_DEFINITION_COURSE: HandwrittenSheet = {
  notion: "group-definition",
  kind: "course",
  content: {
    intro: String.raw`Un groupe est un ensemble muni d'une opération associative, qui possède un élément neutre et où tout élément a un symétrique : c'est exactement ce qu'il faut pour résoudre une équation $a * x = b$. Les entiers avec l'addition, les réels non nuls avec la multiplication, les matrices inversibles, les bijections d'un ensemble obéissent tous à ces mêmes règles, et la plupart des groupes que l'on rencontre sont des sous-groupes de ceux-là.`,
    definitions: [
      {
        term: "Groupe",
        statement: String.raw`Un **groupe** est un ensemble $G$ muni d'une loi de composition interne $* : G \times G \to G$ telle que :

- la loi est **associative** : $(x * y) * z = x * (y * z)$ pour tous $x, y, z \in G$ ;
- il existe un **élément neutre** $e \in G$ : $e * x = x * e = x$ pour tout $x \in G$ ;
- tout $x \in G$ a un **symétrique** $x' \in G$ : $x * x' = x' * x = e$.

Le groupe est **abélien** (ou commutatif) si de plus $x * y = y * x$ pour tous $x, y$. En notation multiplicative, on écrit $xy$, le symétrique est l'inverse $x^{-1}$, et $x^n$ ($n \in \mathbb{Z}$) désigne les puissances ; en notation additive, réservée aux groupes abéliens, on écrit $x + y$, $0$, $-x$ et $nx$.`,
      },
      {
        term: "Sous-groupe",
        statement: String.raw`Une partie $H$ d'un groupe $G$ est un **sous-groupe** de $G$ si elle contient le neutre $e$, si elle est stable par produit ($xy \in H$ pour tous $x, y \in H$) et stable par passage à l'inverse ($x^{-1} \in H$ pour tout $x \in H$). $H$ est alors lui-même un groupe pour la loi de $G$ restreinte à $H$, avec le même neutre et les mêmes inverses.`,
      },
      {
        term: "Sous-groupe engendré",
        statement: String.raw`Le **sous-groupe engendré** par une partie $A$ de $G$, noté $\langle A \rangle$, est le plus petit sous-groupe de $G$ qui contient $A$ : c'est l'intersection de tous les sous-groupes contenant $A$. Il est formé des produits finis d'éléments de $A$ et d'inverses d'éléments de $A$. Pour un seul élément : $\langle g \rangle = \{g^k \mid k \in \mathbb{Z}\}$.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul dans un groupe",
        statement: String.raw`Dans un groupe $G$, le neutre est unique et chaque élément a un unique symétrique. Pour tous $x, y, z \in G$ : $(x^{-1})^{-1} = x$, $(xy)^{-1} = y^{-1} x^{-1}$, et l'on peut simplifier : $xy = xz \Rightarrow y = z$ et $yx = zx \Rightarrow y = z$. Pour $a, b \in G$, l'équation $ax = b$ a une unique solution, $x = a^{-1} b$.`,
        proofIdea: String.raw`Si $e$ et $e'$ sont neutres, $e = e e' = e'$. Si $x'$ et $x''$ sont deux symétriques de $x$, alors $x' = x'(x x'') = (x' x) x'' = x''$. On vérifie que $(xy)(y^{-1} x^{-1}) = e$ et $(y^{-1} x^{-1})(xy) = e$, puis on conclut par unicité du symétrique. La simplification s'obtient en multipliant par $x^{-1}$ du bon côté.`,
      },
      {
        name: "Caractérisation des sous-groupes",
        statement: String.raw`Une partie $H$ d'un groupe $G$ est un sous-groupe si et seulement si $H$ est non vide et $x y^{-1} \in H$ pour tous $x, y \in H$.`,
        proofIdea: String.raw`Le sens direct est immédiat. Réciproquement, on choisit $a \in H$ : alors $e = a a^{-1} \in H$ ; pour $y \in H$, $y^{-1} = e y^{-1} \in H$ ; enfin pour $x, y \in H$, $xy = x (y^{-1})^{-1} \in H$.`,
      },
      {
        name: "Intersection et réunion",
        statement: String.raw`Une intersection quelconque de sous-groupes de $G$ est un sous-groupe de $G$. En revanche, la réunion $H \cup K$ de deux sous-groupes est un sous-groupe si et seulement si $H \subset K$ ou $K \subset H$.`,
        proofIdea: String.raw`Pour l'intersection, le critère $x y^{-1}$ se vérifie dans chaque sous-groupe. Pour la réunion : si aucun ne contient l'autre, on prend $h \in H \setminus K$ et $k \in K \setminus H$. Si $hk$ était dans $H$, alors $k = h^{-1}(hk) \in H$ ; s'il était dans $K$, alors $h = (hk)k^{-1} \in K$. Donc $hk \notin H \cup K$, qui n'est pas stable par produit.`,
      },
      {
        name: "Sous-groupes de $\\mathbb{Z}$",
        statement: String.raw`Les sous-groupes de $(\mathbb{Z}, +)$ sont exactement les $n\mathbb{Z} = \{nk \mid k \in \mathbb{Z}\}$, pour $n \in \mathbb{N}$.`,
        proofIdea: String.raw`Chaque $n\mathbb{Z}$ est un sous-groupe. Soit $H \neq \{0\}$ un sous-groupe : il contient un entier strictement positif (si $x \in H$, alors $-x \in H$), et l'on note $n$ le plus petit. Alors $n\mathbb{Z} \subset H$. Pour $x \in H$, la division euclidienne $x = nq + r$, $0 \le r < n$, donne $r = x - nq \in H$, donc $r = 0$ par minimalité de $n$ : $H = n\mathbb{Z}$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Des groupes usuels, et des ensembles qui n'en sont pas.`,
        explanation: String.raw`Sont des groupes abéliens : $(\mathbb{Z}, +)$, $(\mathbb{R}, +)$, $(\mathbb{R}^*, \times)$, $(\mathbb{C}^*, \times)$. Le groupe $\mathrm{GL}_n(\mathbb{R})$ des matrices inversibles (pour le produit) et le groupe des bijections d'un ensemble $E$ dans lui-même (pour la composition) ne sont pas abéliens dès que $n \ge 2$, respectivement dès que $E$ a au moins trois éléments. Ne sont pas des groupes : $(\mathbb{N}, +)$, où $1$ n'a pas d'opposé ; $(\mathbb{R}, \times)$, où $0$ n'a pas d'inverse ; $(\mathbb{Z} \setminus \{0\}, \times)$, où $2$ n'a pas d'inverse.`,
      },
      {
        statement: String.raw`Le cercle unité $\mathbb{U} = \{z \in \mathbb{C} \mid |z| = 1\}$ est un sous-groupe de $(\mathbb{C}^*, \times)$.`,
        explanation: String.raw`$1 \in \mathbb{U}$, et si $|z| = |w| = 1$ alors $|z w^{-1}| = \frac{|z|}{|w|} = 1$. De même, pour $n \ge 1$, l'ensemble $\mathbb{U}_n$ des $z$ tels que $z^n = 1$ est un sous-groupe de $\mathbb{U}$ : $(z w^{-1})^n = z^n (w^n)^{-1} = 1$ (ce calcul utilise la commutativité de $\mathbb{C}^*$).`,
      },
      {
        statement: String.raw`Une loi inhabituelle : $x * y = x + y + xy$ sur $G = \mathbb{R} \setminus \{-1\}$.`,
        explanation: String.raw`Tout repose sur l'identité $1 + x * y = (1 + x)(1 + y)$. Elle montre que la loi est interne (si $x, y \neq -1$, alors $x * y \neq -1$) et associative : $1 + (x * y) * z$ et $1 + x * (y * z)$ valent tous deux $(1 + x)(1 + y)(1 + z)$. Le neutre est $0$, et le symétrique de $x$ est $x' = -\frac{x}{1 + x}$, qui vérifie $1 + x' = \frac{1}{1 + x}$ et $x' \neq -1$. $(G, *)$ est donc un groupe abélien.`,
      },
    ],
  },
};

export const GROUP_DEFINITION_METHOD: HandwrittenSheet = {
  notion: "group-definition",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un ensemble muni d'une loi est un groupe, le plus souvent en le reconnaissant comme un sous-groupe d'un groupe déjà connu.`,
    whenToUse: String.raw`L'énoncé demande « montrer que $G$ est un groupe » ou « montrer que $H$ est un sous-groupe de $G$ ». Si les éléments de l'ensemble sont des nombres, des matrices inversibles ou des bijections, et que la loi est la loi usuelle, la voie du sous-groupe est presque toujours la plus courte : l'associativité est héritée, on n'a pas à la redémontrer.`,
    steps: [
      {
        title: "Chercher un groupe ambiant",
        detail: String.raw`Repérer un groupe de référence qui contient l'ensemble **avec la même loi** : $(\mathbb{Z}, +)$, $(\mathbb{R}, +)$, $(\mathbb{C}, +)$, $(\mathbb{R}^*, \times)$, $(\mathbb{C}^*, \times)$, $(\mathrm{GL}_n(\mathbb{K}), \times)$, les bijections de $E$ pour $\circ$. Vérifier l'inclusion : par exemple, pour des matrices, justifier qu'elles sont inversibles.`,
      },
      {
        title: "Vérifier que la partie est non vide",
        detail: String.raw`Le plus simple est de montrer que le neutre du groupe ambiant appartient à $H$. S'il n'y est pas, $H$ n'est pas un sous-groupe et la question est réglée.`,
      },
      {
        title: "Vérifier la stabilité",
        detail: String.raw`Prendre $x, y \in H$ quelconques et montrer que $x y^{-1} \in H$ (en notation additive : $x - y \in H$). On peut aussi séparer en deux : $xy \in H$, puis $x^{-1} \in H$, ce qui est souvent plus lisible quand l'inverse demande un calcul.`,
      },
      {
        title: "À défaut, revenir aux axiomes",
        detail: String.raw`Si la loi est nouvelle, vérifier dans l'ordre : la loi est **interne** (le résultat reste dans l'ensemble), associative, admet un neutre, et tout élément a un symétrique **dans l'ensemble**. Chercher une identité qui ramène la loi à une loi connue abrège l'associativité.`,
      },
      {
        title: "Répondre aux questions annexes",
        detail: String.raw`Pour montrer qu'un groupe n'est pas abélien, deux éléments explicites qui ne commutent pas suffisent. Pour montrer qu'un ensemble n'est pas un groupe, un seul axiome en défaut suffit, avec un contre-exemple chiffré.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Vérifier la stabilité par produit et oublier la stabilité par passage à l'inverse.`,
        counterexample: String.raw`$\mathbb{N}$ contient $0$ et est stable par addition, mais n'est pas un sous-groupe de $(\mathbb{Z}, +)$ : $-1 \notin \mathbb{N}$.`,
      },
      {
        statement: String.raw`Appeler « sous-groupe » une partie qui est un groupe pour une autre loi que celle du groupe ambiant.`,
        counterexample: String.raw`$\mathbb{R}_+^*$ est un groupe pour la multiplication, mais ce n'est pas un sous-groupe de $(\mathbb{R}, +)$ : il ne contient pas $0$, et $1 - 2 \notin \mathbb{R}_+^*$.`,
      },
      {
        statement: String.raw`Croire que la réunion de deux sous-groupes est un sous-groupe.`,
        counterexample: String.raw`$2\mathbb{Z} \cup 3\mathbb{Z}$ contient $2$ et $3$ mais pas $2 + 3 = 5$.`,
      },
      {
        statement: String.raw`Avec une loi nouvelle, oublier de vérifier qu'elle est interne et que le symétrique existe pour chaque élément.`,
        counterexample: String.raw`La loi $x * y = x + y + xy$ est associative sur $\mathbb{R}$ tout entier, de neutre $0$, mais $(\mathbb{R}, *)$ n'est pas un groupe : $(-1) * y = -1$ pour tout $y$, donc $-1$ n'a pas de symétrique. Il faut retirer $-1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Pour $a \in \mathbb{R}^*$ et $b \in \mathbb{R}$, on pose $M(a, b) = \begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$, et l'on note $G$ l'ensemble de ces matrices. Montrer que $G$ est un groupe pour le produit matriciel. Est-il abélien ? Montrer que $T = \{M(1, b) \mid b \in \mathbb{R}\}$ est un sous-groupe abélien de $G$.`,
      solution: String.raw`**Groupe ambiant.** $\det M(a, b) = a \neq 0$, donc $G \subset \mathrm{GL}_2(\mathbb{R})$ : on montre que $G$ est un sous-groupe de $\mathrm{GL}_2(\mathbb{R})$.

**Non vide.** $I_2 = M(1, 0) \in G$.

**Stabilité.** Un calcul de produit donne, pour $a, c \in \mathbb{R}^*$ et $b, d \in \mathbb{R}$ :
$$M(a, b)\, M(c, d) = \begin{pmatrix} ac & ad + b \\ 0 & 1 \end{pmatrix} = M(ac,\ ad + b),$$
qui est dans $G$ car $ac \neq 0$. En cherchant $(c, d)$ tel que $M(ac, ad + b) = M(1, 0)$, on trouve $c = \frac{1}{a}$ et $d = -\frac{b}{a}$ ; l'inverse d'une matrice étant unique, $M(a, b)^{-1} = M\left(\frac{1}{a}, -\frac{b}{a}\right)$, qui est dans $G$. Donc $G$ est stable par produit et par inverse : c'est un sous-groupe de $\mathrm{GL}_2(\mathbb{R})$, donc un groupe.

**Commutativité.** $M(2, 0)\, M(1, 1) = M(2, 2)$ alors que $M(1, 1)\, M(2, 0) = M(2, 1)$ : $G$ n'est pas abélien.

**Le sous-groupe $T$.** $T \subset G$, $M(1, 0) \in T$, et pour $b, d \in \mathbb{R}$ :
$$M(1, b)\, M(1, d)^{-1} = M(1, b)\, M(1, -d) = M(1,\ b - d) \in T.$$
Donc $T$ est un sous-groupe de $G$. Il est abélien, puisque $M(1, b)\, M(1, d) = M(1, b + d) = M(1, d)\, M(1, b)$.`,
    },
  },
};

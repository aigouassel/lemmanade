import type { HandwrittenSheet } from "./define.ts";

export const GROUP_MORPHISMS_COURSE: HandwrittenSheet = {
  notion: "group-morphisms",
  kind: "course",
  content: {
    intro: String.raw`Un morphisme de groupes est une application qui transforme le produit d'un groupe en le produit d'un autre. Son noyau mesure ce qu'il confond, son image ce qu'il atteint ; quand il est bijectif, les deux groupes sont « les mêmes » à un renommage des éléments près, et tout calcul fait dans l'un se transporte dans l'autre.`,
    definitions: [
      {
        term: "Morphisme de groupes",
        statement: String.raw`Soient $(G, *)$ et $(G', \star)$ deux groupes. Une application $f : G \to G'$ est un **morphisme de groupes** si $f(x * y) = f(x) \star f(y)$ pour tous $x, y \in G$. Un morphisme de $G$ dans lui-même est un **endomorphisme** ; un morphisme bijectif est un **isomorphisme** ; un isomorphisme de $G$ sur lui-même est un **automorphisme**.`,
      },
      {
        term: "Noyau et image",
        statement: String.raw`Soit $f : G \to G'$ un morphisme, et $e'$ le neutre de $G'$. Le **noyau** de $f$ est $\ker f = \{x \in G \mid f(x) = e'\}$ ; l'**image** de $f$ est $\operatorname{Im} f = f(G) = \{f(x) \mid x \in G\}$.`,
      },
      {
        term: "Groupes isomorphes",
        statement: String.raw`Deux groupes $G$ et $G'$ sont **isomorphes**, ce que l'on note $G \simeq G'$, s'il existe un isomorphisme de $G$ sur $G'$.`,
      },
    ],
    theorems: [
      {
        name: "Neutre, inverses, puissances",
        statement: String.raw`Si $f : G \to G'$ est un morphisme (groupes notés multiplicativement, de neutres $e$ et $e'$), alors $f(e) = e'$, $f(x^{-1}) = f(x)^{-1}$ et $f(x^n) = f(x)^n$ pour tous $x \in G$ et $n \in \mathbb{Z}$.`,
        proofIdea: String.raw`$f(e) = f(ee) = f(e) f(e)$, et l'on simplifie par $f(e)$ dans $G'$. Ensuite $f(x) f(x^{-1}) = f(x x^{-1}) = f(e) = e'$, donc $f(x^{-1})$ est l'inverse de $f(x)$. Les puissances s'obtiennent par récurrence pour $n \ge 0$, puis en passant à l'inverse.`,
      },
      {
        name: "Images de sous-groupes",
        statement: String.raw`Soit $f : G \to G'$ un morphisme. L'image directe $f(H)$ d'un sous-groupe $H$ de $G$ est un sous-groupe de $G'$ ; l'image réciproque $f^{-1}(H')$ d'un sous-groupe $H'$ de $G'$ est un sous-groupe de $G$. En particulier, $\operatorname{Im} f = f(G)$ est un sous-groupe de $G'$ et $\ker f = f^{-1}(\{e'\})$ est un sous-groupe de $G$.`,
        proofIdea: String.raw`Les deux contiennent le neutre car $f(e) = e'$. Pour $x, y \in f^{-1}(H')$ : $f(x y^{-1}) = f(x) f(y)^{-1} \in H'$. Pour $f(x), f(y) \in f(H)$ avec $x, y \in H$ : $f(x) f(y)^{-1} = f(x y^{-1}) \in f(H)$.`,
      },
      {
        name: "Injectivité et noyau",
        statement: String.raw`Un morphisme $f : G \to G'$ est injectif si et seulement si $\ker f = \{e\}$. Plus précisément, $f(x) = f(y)$ si et seulement si $x^{-1} y \in \ker f$ : les éléments qui ont la même image que $x$ sont exactement les $xk$, $k \in \ker f$.`,
        proofIdea: String.raw`$f(x) = f(y) \iff f(x)^{-1} f(y) = e' \iff f(x^{-1} y) = e' \iff x^{-1} y \in \ker f$. Si le noyau est réduit à $e$, cela force $y = x$ ; inversement, si $f$ est injective, $f(x) = e' = f(e)$ impose $x = e$.`,
      },
      {
        name: "Composition, réciproque, invariants",
        statement: String.raw`La composée de deux morphismes est un morphisme, et la réciproque d'un isomorphisme est un isomorphisme : « être isomorphes » est une relation réflexive, symétrique et transitive. Si $G \simeq G'$, alors $G$ et $G'$ ont le même cardinal, sont tous deux abéliens ou tous deux non abéliens, et pour chaque $k \in \mathbb{Z}$ l'équation $x^k = e$ a autant de solutions dans $G$ que $x^k = e'$ dans $G'$.`,
        proofIdea: String.raw`Pour la réciproque : si $x', y' \in G'$, alors $f\left(f^{-1}(x') f^{-1}(y')\right) = x' y'$, d'où $f^{-1}(x' y') = f^{-1}(x') f^{-1}(y')$ en appliquant $f^{-1}$. Pour les invariants : si $f$ est un isomorphisme, $xy = yx \iff f(x) f(y) = f(y) f(x)$ et $x^k = e \iff f(x)^k = e'$, et $f$ est une bijection.`,
      },
    ],
    examples: [
      {
        statement: String.raw`L'exponentielle $\exp : (\mathbb{R}, +) \to (\mathbb{R}_+^*, \times)$.`,
        explanation: String.raw`$\exp(x + y) = \exp(x) \exp(y)$ : c'est un morphisme, du groupe additif vers le groupe multiplicatif. Il est bijectif, donc $(\mathbb{R}, +) \simeq (\mathbb{R}_+^*, \times)$, et sa réciproque $\ln$ est aussi un morphisme : $\ln(ab) = \ln a + \ln b$.`,
      },
      {
        statement: String.raw`$f : (\mathbb{R}, +) \to (\mathbb{C}^*, \times)$, $t \mapsto e^{it}$.`,
        explanation: String.raw`$e^{i(s + t)} = e^{is} e^{it}$ : $f$ est un morphisme. Son noyau est $\{t \mid e^{it} = 1\} = 2\pi\mathbb{Z}$ : $f$ n'est pas injectif, et $e^{is} = e^{it}$ si et seulement si $s - t \in 2\pi\mathbb{Z}$. Son image est le cercle unité $\mathbb{U}$, qui se retrouve ainsi être un sous-groupe de $\mathbb{C}^*$.`,
      },
      {
        statement: String.raw`Le déterminant $\det : \mathrm{GL}_n(\mathbb{R}) \to (\mathbb{R}^*, \times)$.`,
        explanation: String.raw`$\det(AB) = \det(A) \det(B)$ : c'est un morphisme. Il est surjectif, car la matrice diagonale de coefficients $(\lambda, 1, \dots, 1)$ a pour déterminant $\lambda$. Son noyau est le sous-groupe $\mathrm{SL}_n(\mathbb{R})$ des matrices de déterminant $1$.`,
      },
      {
        statement: String.raw`$(\mathbb{R}, +)$ et $(\mathbb{R}^*, \times)$ ne sont pas isomorphes.`,
        explanation: String.raw`Dans $(\mathbb{R}^*, \times)$, l'équation $x^2 = 1$ a deux solutions, $1$ et $-1$. Son analogue dans $(\mathbb{R}, +)$ est $2x = 0$, qui n'a qu'une solution. Un isomorphisme conserverait le nombre de solutions.`,
      },
    ],
  },
};

export const GROUP_MORPHISMS_METHOD: HandwrittenSheet = {
  notion: "group-morphisms",
  kind: "method",
  content: {
    goal: String.raw`Étudier une application entre deux groupes : montrer que c'est un morphisme, déterminer son noyau et son image, et conclure sur l'injectivité, la surjectivité ou l'existence d'un isomorphisme.`,
    whenToUse: String.raw`L'énoncé donne une application entre deux groupes et demande si c'est un morphisme, son noyau, son image ; ou bien il demande si deux groupes sont isomorphes. C'est aussi un moyen rapide de prouver qu'une partie est un sous-groupe : la reconnaître comme noyau ou image d'un morphisme.`,
    steps: [
      {
        title: "Écrire les deux lois",
        detail: String.raw`Avant tout calcul, préciser la loi et le neutre de chaque groupe. La condition $f(x * y) = f(x) \star f(y)$ change d'allure selon les notations : $f(x + y) = f(x) f(y)$ de $(\mathbb{R}, +)$ vers $(\mathbb{R}^*, \times)$, $f(xy) = f(x) + f(y)$ dans l'autre sens.`,
      },
      {
        title: "Vérifier la propriété de morphisme",
        detail: String.raw`Prendre $x, y$ quelconques dans le groupe de départ, calculer $f(x * y)$ et le comparer à $f(x) \star f(y)$. Test rapide en cas de doute : un morphisme envoie le neutre sur le neutre. Si $f(e) \neq e'$, ce n'est pas un morphisme.`,
      },
      {
        title: "Déterminer le noyau",
        detail: String.raw`Résoudre $f(x) = e'$, où $e'$ est le neutre du groupe d'**arrivée** ($1$ si la loi d'arrivée est multiplicative, $0$ si elle est additive). $f$ est injectif si et seulement si la seule solution est $x = e$.`,
      },
      {
        title: "Déterminer l'image",
        detail: String.raw`Procéder par double inclusion : repérer une contrainte vérifiée par tous les $f(x)$, ce qui donne un candidat $H'$ avec $\operatorname{Im} f \subset H'$, puis construire pour chaque $y \in H'$ un antécédent explicite. $f$ est surjectif si et seulement si $\operatorname{Im} f$ est le groupe d'arrivée tout entier.`,
      },
      {
        title: "Conclure sur l'isomorphisme",
        detail: String.raw`Un morphisme injectif et surjectif est un isomorphisme. Pour prouver au contraire que deux groupes **ne sont pas** isomorphes, exhiber une propriété conservée par isomorphisme que l'un possède et pas l'autre : cardinal, commutativité, nombre de solutions de $x^k = e$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Se tromper de loi : une même formule peut définir un morphisme pour une loi et pas pour une autre.`,
        counterexample: String.raw`$x \mapsto x^2$ est un endomorphisme de $(\mathbb{R}^*, \times)$, car $(xy)^2 = x^2 y^2$, mais pas de $(\mathbb{R}, +)$ : $(1 + 1)^2 = 4 \neq 1^2 + 1^2$. De même $x \mapsto x + 1$ n'est pas un endomorphisme de $(\mathbb{R}, +)$, puisqu'il n'envoie pas $0$ sur $0$.`,
      },
      {
        statement: String.raw`Utiliser le critère « noyau trivial donc injectif » pour une application qui n'est pas un morphisme.`,
        counterexample: String.raw`Pour $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2$, le seul $x$ tel que $f(x) = 0$ est $0$, mais $f(1) = f(-1)$ : $f$ n'est pas injective. Le critère ne s'applique pas, car $f$ n'est pas un morphisme de $(\mathbb{R}, +)$.`,
      },
      {
        statement: String.raw`Écrire $(xy)^2 = x^2 y^2$ ou $(xy)^{-1} = x^{-1} y^{-1}$ dans un groupe non abélien : $x \mapsto x^2$ et $x \mapsto x^{-1}$ ne sont des morphismes de $G$ dans $G$ que si $G$ est abélien.`,
        counterexample: String.raw`Dans $\mathrm{GL}_2(\mathbb{R})$, avec $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ : $(AB)^2 = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}$ alors que $A^2 B^2 = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$.`,
      },
      {
        statement: String.raw`Conclure que deux groupes de même cardinal sont isomorphes.`,
        counterexample: String.raw`$\mathbb{U}_4 = \{1, i, -1, -i\}$ et le groupe des quatre matrices diagonales de coefficients diagonaux $\pm 1$ dans $\mathrm{GL}_2(\mathbb{R})$ sont d'ordre $4$ et abéliens. Dans le second, les quatre éléments vérifient $x^2 = e$ ; dans $\mathbb{U}_4$, seuls $1$ et $-1$ vérifient $z^2 = 1$. Ils ne sont pas isomorphes.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f : \mathbb{C}^* \to \mathbb{C}^*$, $z \mapsto \dfrac{z}{\bar{z}}$. Montrer que $f$ est un endomorphisme du groupe $(\mathbb{C}^*, \times)$. Déterminer son noyau et son image. Est-il injectif ? surjectif ? À quelle condition a-t-on $f(z) = f(w)$ ?`,
      solution: String.raw`**Lois.** Le groupe de départ et le groupe d'arrivée sont $(\mathbb{C}^*, \times)$, de neutre $1$. L'application est bien définie et à valeurs dans $\mathbb{C}^*$ : pour $z \neq 0$, $\bar{z} \neq 0$ et $\frac{z}{\bar{z}} \neq 0$.

**Morphisme.** Pour $z, w \in \mathbb{C}^*$, comme $\overline{zw} = \bar{z}\,\bar{w}$ :
$$f(zw) = \frac{zw}{\bar{z}\,\bar{w}} = \frac{z}{\bar{z}} \cdot \frac{w}{\bar{w}} = f(z) f(w).$$

**Noyau.** $f(z) = 1 \iff z = \bar{z} \iff z \in \mathbb{R}$. Donc $\ker f = \mathbb{R}^*$. Le noyau n'est pas réduit à $\{1\}$ : $f$ n'est pas injectif (par exemple $f(2) = f(1) = 1$).

**Image.** Pour tout $z \in \mathbb{C}^*$, $|f(z)| = \frac{|z|}{|\bar{z}|} = 1$, donc $\operatorname{Im} f \subset \mathbb{U}$. Réciproquement, soit $u \in \mathbb{U}$ : on écrit $u = e^{i\theta}$ avec $\theta \in \mathbb{R}$, et $z = e^{i\theta/2}$ convient, car
$$f\left(e^{i\theta/2}\right) = \frac{e^{i\theta/2}}{e^{-i\theta/2}} = e^{i\theta} = u.$$
Donc $\operatorname{Im} f = \mathbb{U}$. Comme $\mathbb{U} \neq \mathbb{C}^*$ (par exemple $2 \notin \mathbb{U}$), $f$ n'est pas surjectif.

**Éléments de même image.** $f(z) = f(w) \iff w^{-1} z \in \ker f \iff \frac{z}{w} \in \mathbb{R}^*$ : $z$ et $w$ ont la même image exactement quand ils sont sur une même droite passant par l'origine. C'est cohérent avec l'écriture trigonométrique : si $z = r e^{i\theta}$ avec $r > 0$, alors $f(z) = e^{2i\theta}$, qui ne dépend que de $\theta$ modulo $\pi$.`,
    },
  },
};

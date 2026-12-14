import type { HandwrittenSheet } from "./define.ts";

export const LINEAR_MAPS_COURSE: HandwrittenSheet = {
  notion: "linear-maps",
  kind: "course",
  content: {
    intro: String.raw`Une application linéaire est une application entre espaces vectoriels qui respecte l'addition et la multiplication par les scalaires. Deux sous-espaces la résument : son noyau, qui mesure ce qu'elle « écrase » (et donc son défaut d'injectivité), et son image, qui dit ce qu'elle atteint. Dans toute la fiche, $E$, $F$, $G$ sont des $K$-espaces vectoriels, avec $K = \mathbb{R}$ ou $\mathbb{C}$.`,
    definitions: [
      {
        term: "Application linéaire",
        statement: String.raw`Une application $u : E \to F$ est **linéaire** si, pour tous $x, y \in E$ et tout $\lambda \in K$,
$$u(x + y) = u(x) + u(y) \quad \text{et} \quad u(\lambda x) = \lambda\,u(x),$$
ce qui revient à la seule condition $u(\lambda x + y) = \lambda\,u(x) + u(y)$. On a alors $u(0_E) = 0_F$ et, plus généralement, $u\big(\sum_i \lambda_i x_i\big) = \sum_i \lambda_i\,u(x_i)$. On note $\mathcal{L}(E, F)$ l'ensemble des applications linéaires de $E$ dans $F$.`,
      },
      {
        term: "Endomorphisme, isomorphisme, forme linéaire",
        statement: String.raw`Un **endomorphisme** de $E$ est une application linéaire de $E$ dans $E$ ; leur ensemble est noté $\mathcal{L}(E)$. Un **isomorphisme** est une application linéaire bijective ; un **automorphisme** de $E$ est un endomorphisme bijectif. Une **forme linéaire** sur $E$ est une application linéaire de $E$ dans $K$.`,
      },
      {
        term: "Noyau et image",
        statement: String.raw`Pour $u \in \mathcal{L}(E, F)$, le **noyau** de $u$ est l'ensemble des vecteurs de $E$ envoyés sur le vecteur nul, et l'**image** de $u$ est l'ensemble des vecteurs de $F$ atteints :
$$\ker u = \{x \in E \mid u(x) = 0_F\} \subset E, \qquad \operatorname{Im} u = \{u(x) \mid x \in E\} \subset F.$$`,
      },
    ],
    theorems: [
      {
        name: "Noyau et image sont des sous-espaces",
        statement: String.raw`Soit $u \in \mathcal{L}(E, F)$. L'image $u(E')$ d'un sous-espace $E'$ de $E$ est un sous-espace de $F$, et l'image réciproque $u^{-1}(F') = \{x \in E \mid u(x) \in F'\}$ d'un sous-espace $F'$ de $F$ est un sous-espace de $E$. En particulier, $\ker u = u^{-1}(\{0_F\})$ est un sous-espace de $E$ et $\operatorname{Im} u = u(E)$ est un sous-espace de $F$.`,
        proofIdea: String.raw`$u(0_E) = 0_F$ donne l'appartenance du vecteur nul dans les deux cas. Si $u(x)$ et $u(y)$ sont dans $u(E')$ avec $x, y \in E'$, alors $\lambda u(x) + u(y) = u(\lambda x + y)$ avec $\lambda x + y \in E'$. Si $u(x)$ et $u(y)$ sont dans $F'$, alors $u(\lambda x + y) = \lambda u(x) + u(y) \in F'$.`,
      },
      {
        name: "Injectivité et noyau",
        statement: String.raw`Une application linéaire $u \in \mathcal{L}(E, F)$ est injective si et seulement si $\ker u = \{0_E\}$. Elle est surjective si et seulement si $\operatorname{Im} u = F$.`,
        proofIdea: String.raw`Par linéarité, $u(x) = u(y)$ équivaut à $u(x - y) = 0_F$, c'est-à-dire à $x - y \in \ker u$. Si le noyau est réduit à $0_E$, cela force $x = y$. Réciproquement, si $u$ est injective et $u(x) = 0_F = u(0_E)$, alors $x = 0_E$.`,
      },
      {
        name: "Opérations sur les applications linéaires",
        statement: String.raw`$\mathcal{L}(E, F)$ est un $K$-espace vectoriel : si $u, v \in \mathcal{L}(E, F)$ et $\lambda \in K$, alors $\lambda u + v$ est linéaire. La composée de deux applications linéaires est linéaire : si $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$, alors $v \circ u \in \mathcal{L}(E, G)$. La réciproque d'un isomorphisme est linéaire : c'est un isomorphisme de $F$ sur $E$.`,
        proofIdea: String.raw`Les deux premiers points se vérifient directement sur la définition. Pour la réciproque : soient $y, y' \in F$ et $x = u^{-1}(y)$, $x' = u^{-1}(y')$. Alors $u(\lambda x + x') = \lambda y + y'$, et en appliquant $u^{-1}$ : $u^{-1}(\lambda y + y') = \lambda x + x' = \lambda u^{-1}(y) + u^{-1}(y')$.`,
      },
      {
        name: "Structure des solutions d'une équation linéaire",
        statement: String.raw`Soient $u \in \mathcal{L}(E, F)$ et $b \in F$. L'équation $u(x) = b$, d'inconnue $x \in E$, a des solutions si et seulement si $b \in \operatorname{Im} u$. Dans ce cas, si $x_0$ est une solution particulière, l'ensemble des solutions est
$$x_0 + \ker u = \{x_0 + k \mid k \in \ker u\}.$$`,
        proofIdea: String.raw`Si $u(x_0) = b$, alors $u(x) = b$ équivaut à $u(x) = u(x_0)$, c'est-à-dire à $u(x - x_0) = 0_F$, soit $x - x_0 \in \ker u$. C'est le principe « solution générale = solution particulière + solution générale de l'équation homogène », commun aux systèmes linéaires et aux équations différentielles linéaires.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$u : \mathbb{R}^2 \to \mathbb{R}^3$, $(x, y) \mapsto (x + y,\ x - y,\ 2x)$.`,
        explanation: String.raw`Chaque coordonnée de $u(x, y)$ est une combinaison linéaire de $x$ et $y$ : $u$ est linéaire. Si $u(x, y) = 0$, alors $2x = 0$ puis $y = 0$ : $\ker u = \{(0, 0)\}$ et $u$ est injective. Comme $u(x, y) = x\,(1, 1, 2) + y\,(1, -1, 0)$, on a $\operatorname{Im} u = \mathrm{Vect}\,((1, 1, 2), (1, -1, 0))$. Le vecteur $(0, 0, 1)$ n'est pas atteint (il faudrait $x + y = 0$ et $x - y = 0$, donc $x = 0$, alors que $2x = 1$) : $u$ n'est pas surjective.`,
      },
      {
        statement: String.raw`$\Delta : \mathbb{R}^{\mathbb{N}} \to \mathbb{R}^{\mathbb{N}}$, qui à la suite $(a_n)_{n \in \mathbb{N}}$ associe la suite $(a_{n+1} - a_n)_{n \in \mathbb{N}}$.`,
        explanation: String.raw`$\Delta$ est un endomorphisme de l'espace des suites réelles. Son noyau est formé des suites telles que $a_{n+1} = a_n$ pour tout $n$ : ce sont les suites constantes, donc $\Delta$ n'est pas injective. Elle est surjective : pour une suite $(b_n)$ donnée, la suite définie par $a_0 = 0$ et $a_n = b_0 + \dots + b_{n-1}$ pour $n \ge 1$ vérifie $a_{n+1} - a_n = b_n$. Les antécédents de $(b_n)$ sont cette suite plus une constante quelconque : solution particulière plus noyau.`,
      },
      {
        statement: String.raw`La forme linéaire $\varphi : \mathcal{C}^0([0, 1], \mathbb{R}) \to \mathbb{R}$, $f \mapsto \int_0^1 f(t)\,\mathrm{d}t$.`,
        explanation: String.raw`La linéarité de l'intégrale donne celle de $\varphi$. Elle est surjective : la fonction constante égale à $c$ a pour intégrale $c$. Son noyau est le sous-espace des fonctions continues d'intégrale nulle sur $[0, 1]$ ; il contient par exemple $t \mapsto 2t - 1$, donc $\varphi$ n'est pas injective.`,
      },
    ],
  },
};

export const LINEAR_MAPS_METHOD: HandwrittenSheet = {
  notion: "linear-maps",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une application est linéaire, déterminer son noyau et son image, en déduire si elle est injective ou surjective, et résoudre une équation $u(x) = b$.`,
    whenToUse: String.raw`L'énoncé définit une application $u$ par une formule (sur $\mathbb{R}^n$, sur des polynômes, des suites, des fonctions) et demande « montrer que $u$ est linéaire », « déterminer $\ker u$ et $\operatorname{Im} u$ », « $u$ est-elle injective, surjective ? » ou « quels sont les antécédents de $b$ ? ».`,
    steps: [
      {
        title: "Vérifier que l'application est bien définie et linéaire",
        detail: String.raw`S'assurer que $u(x)$ est bien dans l'espace d'arrivée annoncé (pour un endomorphisme de $K_n[X]$, par exemple, que le degré ne dépasse pas $n$). Puis prendre $x, y \in E$ et $\lambda \in K$ quelconques et calculer $u(\lambda x + y)$ pour retrouver $\lambda u(x) + u(y)$. Test rapide avant de se lancer : si $u(0_E) \neq 0_F$, $u$ n'est pas linéaire.`,
      },
      {
        title: "Déterminer le noyau",
        detail: String.raw`Résoudre l'équation $u(x) = 0_F$. Dans $K^n$, c'est un système linéaire homogène : le résoudre et écrire la solution générale sous la forme $\ker u = \mathrm{Vect}\,(\dots)$.`,
      },
      {
        title: "Déterminer l'image",
        detail: String.raw`Deux voies. Soit prendre $b \in F$ quelconque et chercher à quelle condition sur $b$ l'équation $u(x) = b$ a une solution : ces conditions de compatibilité sont des équations de $\operatorname{Im} u$. Soit, si $E = \mathrm{Vect}\,(e_1, \dots, e_n)$, utiliser $\operatorname{Im} u = \mathrm{Vect}\,(u(e_1), \dots, u(e_n))$, qui donne une famille génératrice de l'image.`,
      },
      {
        title: "Conclure sur l'injectivité et la surjectivité",
        detail: String.raw`$u$ est injective si et seulement si $\ker u = \{0_E\}$ ; elle est surjective si et seulement si $\operatorname{Im} u = F$, c'est-à-dire s'il n'y a aucune condition de compatibilité.`,
      },
      {
        title: String.raw`Résoudre $u(x) = b$`,
        detail: String.raw`Vérifier que $b \in \operatorname{Im} u$ (sinon, aucune solution), trouver une solution particulière $x_0$, puis écrire l'ensemble des solutions : $x_0 + \ker u$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Déduire la linéarité de $u(0_E) = 0_F$ : c'est une condition nécessaire, pas suffisante.`,
        counterexample: String.raw`$f : \mathbb{R}^2 \to \mathbb{R}$, $(x, y) \mapsto xy$ vérifie $f(0, 0) = 0$, mais $f(2 \cdot (1, 1)) = 4 \neq 2 = 2 f(1, 1)$.`,
      },
      {
        statement: String.raw`Appeler « linéaire » une fonction affine. Au sens de l'algèbre linéaire, les applications linéaires de $\mathbb{R}$ dans $\mathbb{R}$ sont les $x \mapsto ax$.`,
        counterexample: String.raw`$g : x \mapsto 2x + 1$ n'est pas linéaire : $g(0) = 1 \neq 0$.`,
      },
      {
        statement: String.raw`Oublier que la linéarité dépend du corps des scalaires.`,
        counterexample: String.raw`La conjugaison $z \mapsto \bar{z}$ de $\mathbb{C}$ dans $\mathbb{C}$ est $\mathbb{R}$-linéaire, mais pas $\mathbb{C}$-linéaire : $\overline{i \cdot 1} = -i$, alors que $i \cdot \bar{1} = i$.`,
      },
      {
        statement: String.raw`Chercher le noyau et l'image au mauvais endroit : $\ker u$ est un sous-espace de l'espace de **départ** $E$, $\operatorname{Im} u$ un sous-espace de l'espace d'**arrivée** $F$. Pour $u : \mathbb{R}^2 \to \mathbb{R}^3$, les vecteurs du noyau ont deux coordonnées, ceux de l'image en ont trois.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $u : \mathbb{R}^3 \to \mathbb{R}^3$, $(x, y, z) \mapsto (x + y,\ y + z,\ x - z)$.

1. Montrer que $u$ est linéaire.
2. Déterminer $\ker u$ et $\operatorname{Im} u$. $u$ est-elle injective ? surjective ?
3. Résoudre $u(x, y, z) = (1, 2, -1)$, puis $u(x, y, z) = (1, 0, 0)$.`,
      solution: String.raw`**1.** Soient $X = (x, y, z)$, $X' = (x', y', z')$ dans $\mathbb{R}^3$ et $\lambda \in \mathbb{R}$. Alors $\lambda X + X' = (\lambda x + x', \lambda y + y', \lambda z + z')$ et
$$u(\lambda X + X') = \big(\lambda(x + y) + (x' + y'),\ \lambda(y + z) + (y' + z'),\ \lambda(x - z) + (x' - z')\big) = \lambda\,u(X) + u(X').$$
Donc $u$ est un endomorphisme de $\mathbb{R}^3$.

**2. Noyau.** $u(x, y, z) = 0$ équivaut à $x + y = 0$, $y + z = 0$, $x - z = 0$. Les deux premières équations donnent $x = -y$ et $z = -y$ ; la troisième, $x - z = -y + y = 0$, est alors automatiquement vraie. Donc
$$\ker u = \{(-y, y, -y) \mid y \in \mathbb{R}\} = \mathrm{Vect}\,((1, -1, 1)).$$
Vérification : $u(1, -1, 1) = (0, 0, 0)$. Le noyau n'est pas réduit à $\{0\}$ : $u$ n'est pas injective.

**Image.** Soit $(a, b, c) \in \mathbb{R}^3$. On cherche $(x, y, z)$ tel que $x + y = a$, $y + z = b$, $x - z = c$. En retranchant la deuxième équation à la première, on obtient $x - z = a - b$ : une solution ne peut exister que si $c = a - b$. Réciproquement, si $c = a - b$, le triplet $(x, y, z) = (c, b, 0)$ convient : $x + y = c + b = a$, $y + z = b$, $x - z = c$. Donc
$$\operatorname{Im} u = \{(a, b, c) \in \mathbb{R}^3 \mid a - b - c = 0\}.$$
C'est un plan de $\mathbb{R}^3$, distinct de $\mathbb{R}^3$ : par exemple $(1, 0, 0) \notin \operatorname{Im} u$. Donc $u$ n'est pas surjective. Contrôle : $u(1, 0, 0) = (1, 0, 1)$, $u(0, 1, 0) = (1, 1, 0)$ et $u(0, 0, 1) = (0, 1, -1)$ vérifient bien $a - b - c = 0$.

**3.** Pour $(a, b, c) = (1, 2, -1)$ : $a - b - c = 1 - 2 + 1 = 0$, donc il y a des solutions. La solution particulière $(c, b, 0) = (-1, 2, 0)$ convient : $u(-1, 2, 0) = (1, 2, -1)$. L'ensemble des solutions est $x_0 + \ker u$ :
$$\{(-1 + t,\ 2 - t,\ t) \mid t \in \mathbb{R}\}.$$
Pour $(a, b, c) = (1, 0, 0)$ : $a - b - c = 1 \neq 0$, donc $(1, 0, 0) \notin \operatorname{Im} u$ et l'équation n'a aucune solution.`,
    },
  },
};

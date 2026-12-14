import type { HandwrittenSheet } from "./define.ts";

export const MATRIX_OF_LINEAR_MAP_COURSE: HandwrittenSheet = {
  notion: "matrix-of-linear-map",
  kind: "course",
  content: {
    intro: String.raw`Une fois une base choisie au départ et une base à l'arrivée, une application linéaire entre espaces de dimension finie est entièrement décrite par un tableau de nombres : sa matrice. Appliquer l'application revient à multiplier par la matrice, composer revient à multiplier les matrices. La matrice dépend des bases choisies : c'est ce qui donne tout son intérêt au choix d'une bonne base.`,
    definitions: [
      {
        term: "Colonne des coordonnées d'un vecteur",
        statement: String.raw`Soit $E$ un $K$-espace vectoriel de dimension $p$ et $\mathcal{B} = (e_1, \dots, e_p)$ une base de $E$. Tout $x \in E$ s'écrit de façon unique $x = x_1 e_1 + \dots + x_p e_p$. On note $\mathrm{Mat}_{\mathcal{B}}(x) = \begin{pmatrix} x_1 \\ \vdots \\ x_p \end{pmatrix} \in \mathcal{M}_{p,1}(K)$ la **colonne des coordonnées** de $x$ dans $\mathcal{B}$.`,
      },
      {
        term: "Matrice d'une application linéaire dans des bases",
        statement: String.raw`Soient $E$ de base $\mathcal{B} = (e_1, \dots, e_p)$, $F$ de base $\mathcal{C} = (f_1, \dots, f_n)$ et $u \in \mathcal{L}(E, F)$. La **matrice de $u$ dans les bases $\mathcal{B}$ et $\mathcal{C}$** est la matrice $\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u) = (a_{ij}) \in \mathcal{M}_{n,p}(K)$ dont la $j$-ième colonne est la colonne des coordonnées de $u(e_j)$ dans $\mathcal{C}$ :
$$u(e_j) = \sum_{i=1}^{n} a_{ij}\, f_i \qquad (1 \le j \le p).$$
Elle a autant de colonnes que la dimension de $E$ (départ) et autant de lignes que la dimension de $F$ (arrivée). Pour un endomorphisme, on prend en général la même base au départ et à l'arrivée et on note $\mathrm{Mat}_{\mathcal{B}}(u)$.`,
      },
      {
        term: "Application linéaire canoniquement associée à une matrice",
        statement: String.raw`Pour $A \in \mathcal{M}_{n,p}(K)$, l'application $K^p \to K^n$, $X \mapsto AX$ (vecteurs écrits en colonnes) est linéaire, et sa matrice dans les bases canoniques est $A$. On l'appelle l'application linéaire **canoniquement associée** à $A$ ; c'est elle qui donne un sens à $\ker A$ et $\operatorname{Im} A$.`,
      },
    ],
    theorems: [
      {
        name: "Calcul de l'image d'un vecteur",
        statement: String.raw`Avec $A = \mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$, $X = \mathrm{Mat}_{\mathcal{B}}(x)$ et $Y = \mathrm{Mat}_{\mathcal{C}}(u(x))$, on a, pour tout $x \in E$ :
$$Y = AX.$$`,
        proofIdea: String.raw`Par linéarité, $u(x) = \sum_j x_j\, u(e_j) = \sum_j x_j \sum_i a_{ij} f_i = \sum_i \big(\sum_j a_{ij} x_j\big) f_i$. La $i$-ième coordonnée de $u(x)$ dans $\mathcal{C}$ est donc $\sum_j a_{ij} x_j$, qui est le $i$-ième coefficient de $AX$.`,
      },
      {
        name: "Une application linéaire équivaut à une matrice",
        statement: String.raw`Les bases $\mathcal{B}$ et $\mathcal{C}$ étant fixées, l'application $u \mapsto \mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$ est un isomorphisme d'espaces vectoriels de $\mathcal{L}(E, F)$ sur $\mathcal{M}_{n,p}(K)$. En particulier $\dim \mathcal{L}(E, F) = \dim E \times \dim F$.`,
        proofIdea: String.raw`Les coordonnées de $u + \lambda v$ sur chaque $e_j$ sont celles de $u(e_j) + \lambda v(e_j)$ : l'application est linéaire. Elle est bijective car une application linéaire est déterminée par les images des vecteurs d'une base, et ces images peuvent être choisies librement dans $F$ : à toute matrice correspond exactement une application linéaire.`,
      },
      {
        name: "Composition et produit",
        statement: String.raw`Soient $E$, $F$, $G$ de bases respectives $\mathcal{B}$, $\mathcal{C}$, $\mathcal{D}$, $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$. Alors
$$\mathrm{Mat}_{\mathcal{B},\mathcal{D}}(v \circ u) = \mathrm{Mat}_{\mathcal{C},\mathcal{D}}(v) \times \mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u).$$
La base intermédiaire $\mathcal{C}$ doit être la même dans les deux matrices.`,
        proofIdea: String.raw`Notons $A$ la matrice de $u$ et $B$ celle de $v$. Si $X$ est la colonne de $x$ dans $\mathcal{B}$, celle de $u(x)$ dans $\mathcal{C}$ est $AX$, donc celle de $v(u(x))$ dans $\mathcal{D}$ est $B(AX) = (BA)X$. En prenant pour $x$ les vecteurs de $\mathcal{B}$, on obtient une à une les colonnes de $BA$. Le produit matriciel a été défini précisément pour que cette formule soit vraie.`,
      },
      {
        name: "Isomorphismes et matrices inversibles",
        statement: String.raw`On suppose $\dim E = \dim F = n$. Alors $u$ est un isomorphisme si et seulement si $A = \mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$ est inversible, et dans ce cas $\mathrm{Mat}_{\mathcal{C},\mathcal{B}}(u^{-1}) = A^{-1}$.`,
        proofIdea: String.raw`Si $u$ est bijective, la formule de composition appliquée à $u^{-1} \circ u = \mathrm{id}_E$ et à $u \circ u^{-1} = \mathrm{id}_F$ donne $\mathrm{Mat}_{\mathcal{C},\mathcal{B}}(u^{-1})\, A = I_n$ et $A\, \mathrm{Mat}_{\mathcal{C},\mathcal{B}}(u^{-1}) = I_n$. Réciproquement, si $A$ est inversible, l'application linéaire $v : F \to E$ de matrice $A^{-1}$ dans les bases $\mathcal{C}$ et $\mathcal{B}$ vérifie $v \circ u = \mathrm{id}_E$ et $u \circ v = \mathrm{id}_F$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$u : \mathbb{R}^2 \to \mathbb{R}^3$, $(x, y) \mapsto (x + y,\ x - y,\ 2x)$, dans les bases canoniques.`,
        explanation: String.raw`$u(1, 0) = (1, 1, 2)$ et $u(0, 1) = (1, -1, 0)$ : ce sont les deux colonnes. La matrice est $\begin{pmatrix} 1 & 1 \\ 1 & -1 \\ 2 & 0 \end{pmatrix}$, à $3$ lignes (arrivée) et $2$ colonnes (départ). Dans les bases canoniques, chaque ligne se lit directement sur la formule : ce sont les coefficients de $x$ et $y$ dans la coordonnée correspondante.`,
      },
      {
        statement: String.raw`La dérivation $D : P \mapsto P'$ sur $\mathbb{R}_3[X]$, dans la base $(1, X, X^2, X^3)$.`,
        explanation: String.raw`$D(1) = 0$, $D(X) = 1$, $D(X^2) = 2X$, $D(X^3) = 3X^2$, d'où
$$\mathrm{Mat}(D) = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
Contrôle avec $P = 1 + X^3$, de colonne $(1, 0, 0, 1)^T$ : le produit donne $(0, 0, 3, 0)^T$, soit $3X^2 = P'$. Vue comme application de $\mathbb{R}_3[X]$ dans $\mathbb{R}_2[X]$, la dérivation a pour matrice la même sans sa dernière ligne, de format $3 \times 4$ : la matrice dépend aussi de l'espace d'arrivée.`,
      },
      {
        statement: String.raw`L'endomorphisme $s : (x, y) \mapsto (y, x)$ de $\mathbb{R}^2$, dans deux bases différentes.`,
        explanation: String.raw`Dans la base canonique, $s(1, 0) = (0, 1)$ et $s(0, 1) = (1, 0)$ : la matrice est $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Dans la base $\mathcal{B}' = \big((1, 1), (1, -1)\big)$, on a $s(1, 1) = (1, 1)$ et $s(1, -1) = (-1, 1) = -(1, -1)$ : la matrice est $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$. Même application, deux matrices : la seconde montre immédiatement que $s$ est la symétrie par rapport à la droite $y = x$ parallèlement à la droite $y = -x$.`,
      },
    ],
  },
};

export const MATRIX_OF_LINEAR_MAP_METHOD: HandwrittenSheet = {
  notion: "matrix-of-linear-map",
  kind: "method",
  content: {
    goal: String.raw`Écrire la matrice d'une application linéaire $u : E \to F$ dans des bases données, puis s'en servir pour calculer une image, un noyau ou une image de $u$.`,
    whenToUse: String.raw`L'énoncé donne une application linéaire par une formule (sur $K^n$, sur des polynômes, sur des matrices) et demande « sa matrice dans la base… », ou bien demande son noyau, son image, sa bijectivité, et l'on veut ramener la question à un calcul matriciel. La méthode sert aussi quand une base bien choisie rend la matrice très simple.`,
    steps: [
      {
        title: "Fixer les bases et prévoir le format",
        detail: String.raw`Nommer la base de départ $\mathcal{B} = (e_1, \dots, e_p)$ et la base d'arrivée $\mathcal{C} = (f_1, \dots, f_n)$, **dans l'ordre**. La matrice aura $n = \dim F$ lignes et $p = \dim E$ colonnes. Vérifier au passage que $u$ est linéaire et arrive bien dans $F$ (par exemple que le degré ne dépasse pas celui autorisé).`,
      },
      {
        title: "Calculer l'image de chaque vecteur de la base de départ",
        detail: String.raw`Calculer $u(e_1), \dots, u(e_p)$ avec la formule de $u$. Ce sont des vecteurs de $F$, pas encore des colonnes.`,
      },
      {
        title: "Décomposer ces images dans la base d'arrivée",
        detail: String.raw`Écrire chaque $u(e_j) = a_{1j} f_1 + \dots + a_{nj} f_n$. Si $\mathcal{C}$ est une base canonique, les coordonnées se lisent directement ; sinon il faut résoudre un petit système, ou repérer la décomposition à vue. Les coordonnées de $u(e_j)$ forment la **$j$-ième colonne**.`,
      },
      {
        title: "Contrôler sur un vecteur",
        detail: String.raw`Choisir un vecteur $x$ qui n'est pas un vecteur de base, calculer $u(x)$ par la formule, puis par le produit $AX$, et comparer. Une erreur de transposition ou de base est détectée immédiatement.`,
      },
      {
        title: "Exploiter la matrice",
        detail: String.raw`Le noyau de $u$ s'obtient en résolvant $AX = 0$, l'image de $u$ est engendrée par les vecteurs dont les colonnes de $A$ sont les coordonnées. Ne pas oublier de **revenir aux vecteurs de $E$ et $F$** : une solution $X$ est une colonne de coordonnées dans $\mathcal{B}$, pas encore un vecteur de $E$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Ranger les coordonnées de $u(e_j)$ en ligne au lieu de les ranger en colonne : on obtient la transposée, qui représente une autre application.`,
        counterexample: String.raw`Pour la dérivation sur $\mathbb{R}_2[X]$ dans la base $(1, X, X^2)$, la matrice est $\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$. Sa transposée $\begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 2 & 0 \end{pmatrix}$ représente l'application qui envoie $1$ sur $X$, $X$ sur $2X^2$ et $X^2$ sur $0$ : ce n'est pas la dérivation.`,
      },
      {
        statement: String.raw`Oublier de décomposer dans la base d'arrivée, et écrire à la place les coordonnées canoniques de $u(e_j)$.`,
        counterexample: String.raw`Sur $\mathbb{R}^2$, avec $\mathcal{B}$ la base canonique $(e_1, e_2)$ et $\mathcal{C} = (c_1, c_2) = \big((1, 1), (0, 1)\big)$, la matrice de l'identité n'est pas $I_2$ : $e_1 = c_1 - c_2$ et $e_2 = c_2$, donc $\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(\mathrm{id}) = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$.`,
      },
      {
        statement: String.raw`Multiplier les matrices dans l'ordre de lecture « $u$ puis $v$ » : la matrice de $v \circ u$ est $BA$ (celle de $v$ à gauche), et non $AB$, qui peut ne même pas être définie.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $u$ l'application définie sur $E = \mathbb{R}_2[X]$ par $u(P) = (X + 1)P' - P$.

1. Montrer que $u$ est un endomorphisme de $E$ et écrire sa matrice $A$ dans la base canonique $\mathcal{B} = (1, X, X^2)$.
2. En déduire le noyau et l'image de $u$.
3. Écrire la matrice de $u$ dans la base $\mathcal{B}' = \big(1,\ X + 1,\ (X + 1)^2\big)$.`,
      solution: String.raw`**1.** $u$ est linéaire, car la dérivation et la multiplication par un polynôme fixé le sont. Si $\deg P \le 2$, alors $\deg\big((X + 1)P'\big) \le 2$, donc $u(P) \in E$ : $u$ est un endomorphisme de $E$. La matrice est de format $3 \times 3$. On calcule

$$u(1) = -1, \qquad u(X) = (X + 1) - X = 1, \qquad u(X^2) = 2X(X + 1) - X^2 = 2X + X^2.$$

Les coordonnées dans $(1, X, X^2)$ sont $(-1, 0, 0)$, $(1, 0, 0)$ et $(0, 2, 1)$, que l'on range en colonnes :

$$A = \begin{pmatrix} -1 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 1 \end{pmatrix}.$$

Contrôle avec $P = 1 + 2X + X^2 = (X + 1)^2$ : par la formule, $u(P) = 2(X + 1)^2 - (X + 1)^2 = P$ ; par la matrice, $A\,(1, 2, 1)^T = (-1 + 2,\ 2,\ 1)^T = (1, 2, 1)^T$. Les deux calculs concordent.

**2.** Pour $P = a + bX + cX^2$, de colonne $(a, b, c)^T$, l'équation $AX = 0$ s'écrit $-a + b = 0$, $2c = 0$, $c = 0$, soit $b = a$ et $c = 0$. En revenant aux polynômes : $\ker u = \mathrm{Vect}\,(1 + X)$. On vérifie : $u(1 + X) = (X + 1) - (1 + X) = 0$.

L'image est engendrée par les polynômes dont les colonnes de $A$ sont les coordonnées : $-1$, $1$ et $2X + X^2$. Les deux premiers sont colinéaires, donc $\operatorname{Im} u = \mathrm{Vect}\,(1,\ X^2 + 2X)$, de dimension $2$ puisque ces deux polynômes ne sont pas colinéaires. C'est cohérent avec le théorème du rang : $3 = 1 + 2$.

**3.** $\mathcal{B}'$ est une base de $E$ (trois polynômes de degrés $0$, $1$, $2$). On calcule les images de ses vecteurs et on les décompose **dans $\mathcal{B}'$** :

$$u(1) = -1, \qquad u(X + 1) = (X + 1) - (X + 1) = 0, \qquad u\big((X + 1)^2\big) = 2(X + 1)^2 - (X + 1)^2 = (X + 1)^2.$$

Les coordonnées dans $\mathcal{B}'$ sont $(-1, 0, 0)$, $(0, 0, 0)$ et $(0, 0, 1)$, donc

$$\mathrm{Mat}_{\mathcal{B}'}(u) = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

Dans cette base, la matrice est diagonale et tout se lit : le noyau est engendré par le deuxième vecteur, $X + 1$, et l'image par le premier et le troisième, $1$ et $(X + 1)^2$. On retrouve le résultat de la question 2, car $(X + 1)^2 = (X^2 + 2X) + 1$.`,
    },
  },
};

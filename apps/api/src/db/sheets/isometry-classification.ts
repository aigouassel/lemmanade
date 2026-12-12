import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const ISOMETRY_CLASSIFICATION_COURSE: HandwrittenSheet = {
  notion: "isometry-classification",
  kind: "course",
  content: {
    intro: r`Les isométries du plan et de l'espace euclidiens sont peu nombreuses : rotations, réflexions, translations et leurs composées simples. Leur classification repose sur la partie linéaire, une matrice orthogonale dont le déterminant, la trace et l'espace des vecteurs fixes disent tout.`,
    definitions: [
      {
        term: "Isométrie, déplacement, antidéplacement",
        statement: r`Une **isométrie** d'un espace affine euclidien $\mathcal{E}$ est une application $f : \mathcal{E} \to \mathcal{E}$ qui conserve les distances. C'est une application affine dont la partie linéaire $\vec{f}$ est orthogonale, donc $\det\vec{f} = \pm 1$. C'est un **déplacement** si $\det\vec{f} = 1$, un **antidéplacement** si $\det\vec{f} = -1$.`,
      },
      {
        term: "Groupe orthogonal",
        statement: r`$O(n) = \{A \in \mathcal{M}_n(\mathbb{R}) : A^T A = I_n\}$ : les matrices dont les colonnes forment une base orthonormée. $SO(n)$ est le sous-groupe des matrices de déterminant $1$.`,
      },
      {
        term: "Rotation vectorielle de l'espace",
        statement: r`Soit $u$ un vecteur unitaire de $\mathbb{R}^3$, qui oriente l'axe $\Delta = \mathbb{R}u$, et $\theta \in \mathbb{R}$. La **rotation** d'axe $\Delta$ et d'angle $\theta$ est l'endomorphisme dont la matrice dans toute base orthonormée directe $(u, v, w)$ est
$$\begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix}.$$
Changer l'orientation de l'axe change $\theta$ en $-\theta$.`,
      },
    ],
    theorems: [
      {
        name: "Isométries vectorielles du plan",
        statement: r`Tout élément de $SO(2)$ est une rotation, de matrice $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ dans toute base orthonormée directe. Tout élément de $O(2) \setminus SO(2)$ est une réflexion (symétrie orthogonale par rapport à une droite).`,
        proofIdea: r`Une matrice orthogonale $2 \times 2$ a pour colonnes $(\cos\theta, \sin\theta)$ et un vecteur unitaire orthogonal, $\pm(-\sin\theta, \cos\theta)$. Avec le signe $-$, la matrice est symétrique et de carré $I_2$ : c'est une réflexion.`,
      },
      {
        name: "Isométries vectorielles de l'espace",
        statement: r`Tout élément de $SO(3)$ est une rotation. Tout élément de $O(3) \setminus SO(3)$ est la composée d'une rotation d'axe $\mathbb{R}u$ et de la réflexion par rapport au plan $u^\perp$ ; c'est une réflexion si l'angle est nul, et $-\mathrm{id}$ si l'angle vaut $\pi$. Pour une rotation d'angle $\theta$, $\operatorname{tr} = 1 + 2\cos\theta$ ; pour un élément de $O(3) \setminus SO(3)$, $\operatorname{tr} = -1 + 2\cos\theta$.`,
        proofIdea: r`$\chi_A$ est réel de degré $3$ et ses racines complexes sont de module $1$ : il a une racine réelle $\pm 1$. Pour $A \in SO(3)$, le produit des valeurs propres vaut $1$, ce qui impose la valeur propre $1$ ; on prend $u$ dans $\ker(A - I_3)$, et $A$ induit sur le plan $u^\perp$ un élément de $SO(2)$. Si $\det A = -1$, $-A \in SO(3)$ est une rotation d'axe $\mathbb{R}u$ et d'angle $\varphi$ ; comme $-\mathrm{id}$ est la composée du demi-tour d'axe $\mathbb{R}u$ et de la réflexion par rapport à $u^\perp$, $A$ est la composée de la rotation d'axe $\mathbb{R}u$ et d'angle $\varphi + \pi$ et de cette réflexion.`,
      },
      {
        name: "Classification des isométries affines",
        statement: r`Dans le plan : les déplacements sont les translations et les rotations ; les antidéplacements sont les réflexions et les réflexions glissées (réflexion composée avec une translation parallèle à son axe). Dans l'espace : les déplacements sont les translations, les rotations et les vissages (rotation composée avec une translation parallèle à son axe) ; les antidéplacements sont les réflexions, les réflexions glissées et les composées d'une rotation et d'une réflexion par rapport à un plan orthogonal à son axe.`,
        proofIdea: r`On écrit $f$ comme composée d'une isométrie ayant un point fixe et d'une translation de vecteur $\vec{t}$. On décompose $\vec{t}$ en sa composante dans $\ker(\vec{f} - \mathrm{id})$ et une composante orthogonale, que l'on absorbe en déplaçant le point fixe : c'est la décomposition canonique.`,
      },
    ],
    examples: [
      {
        statement: r`$A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$.`,
        explanation: r`$A$ est une matrice de permutation, orthogonale, de déterminant $1$ : c'est une rotation. Son axe est $\ker(A - I_3) = \mathbb{R}(1, 1, 1)$, et $\operatorname{tr} A = 0 = 1 + 2\cos\theta$ donne $\cos\theta = -\frac{1}{2}$. Avec l'axe orienté par $(1, 1, 1)$, $\det\left((1, 1, 1), e_1, Ae_1\right) = 1 > 0$ : $\theta = \frac{2\pi}{3}$. Elle permute circulairement les axes de coordonnées.`,
      },
      {
        statement: r`$A = \frac{1}{3}\begin{pmatrix} -1 & 2 & 2 \\ 2 & -1 & 2 \\ 2 & 2 & -1 \end{pmatrix}$.`,
        explanation: r`$A = 2uu^T - I_3$ avec $u = \frac{1}{\sqrt{3}}(1, 1, 1)$ : symétrique et orthogonale, de déterminant $1$. C'est le demi-tour (rotation d'angle $\pi$) d'axe $\mathbb{R}(1, 1, 1)$ ; on retrouve $\operatorname{tr} A = -1 = 1 + 2\cos\pi$.`,
      },
      {
        statement: r`La composée de deux réflexions du plan.`,
        explanation: r`Si leurs axes $D_1$, $D_2$ se coupent en $O$, $s_{D_2} \circ s_{D_1}$ est la rotation de centre $O$ et d'angle $2(D_1, D_2)$. S'ils sont parallèles, c'est la translation de vecteur $2\vec{w}$, où $\vec{w}$ est le vecteur orthogonal aux axes qui envoie $D_1$ sur $D_2$.`,
      },
    ],
  },
};

export const ISOMETRY_CLASSIFICATION_METHOD: HandwrittenSheet = {
  notion: "isometry-classification",
  kind: "method",
  content: {
    goal: r`Identifier l'isométrie vectorielle de $\mathbb{R}^3$ donnée par une matrice $A$ : rotation (axe et angle), réflexion (plan), ou composée d'une rotation et d'une réflexion.`,
    whenToUse: r`On donne une matrice $3 \times 3$ réelle et on demande de montrer qu'elle est orthogonale et de décrire l'application qu'elle représente dans la base canonique (orthonormée directe).`,
    steps: [
      {
        title: "Vérifier que la matrice est orthogonale",
        detail: r`Les colonnes doivent être unitaires et deux à deux orthogonales, ce qui équivaut à $A^T A = I_3$.`,
      },
      {
        title: "Calculer le déterminant",
        detail: r`$\det A = 1$ : rotation. $\det A = -1$ : composée d'une rotation et d'une réflexion. Raccourci : pour une matrice orthogonale **symétrique**, $A^2 = I_3$, et $A$ est l'identité, un demi-tour, une réflexion ou $-I_3$.`,
      },
      {
        title: "Trouver l'axe",
        detail: r`Si $\det A = 1$ : l'axe est $\ker(A - I_3)$ (pour $A \neq I_3$). Si $\det A = -1$ : l'axe de la rotation est $\ker(A + I_3)$ (pour $A \neq -I_3$). Choisir un vecteur unitaire $u$ qui l'oriente.`,
      },
      {
        title: "Trouver l'angle",
        detail: r`$\cos\theta = \frac{\operatorname{tr} A - 1}{2}$ si $\det A = 1$, $\cos\theta = \frac{\operatorname{tr} A + 1}{2}$ si $\det A = -1$. Le signe de $\sin\theta$ est celui de $\det(u, x, Ax)$, pour n'importe quel $x$ hors de l'axe (un vecteur de la base canonique, le plus souvent).`,
      },
    ],
    pitfalls: [
      {
        statement: r`Croire que la trace donne l'angle : elle ne donne que $\cos\theta$, donc $\theta$ au signe près. Il faut le signe de $\det(u, x, Ax)$, qui dépend de l'orientation choisie pour l'axe.`,
      },
      {
        statement: r`Prendre une matrice symétrique de déterminant $1$ pour une réflexion.`,
        counterexample: r`$\mathrm{diag}(1, -1, -1)$ est symétrique et orthogonale, mais de déterminant $1$ : c'est le demi-tour d'axe $Ox$, pas une réflexion.`,
      },
      {
        statement: r`Lire l'angle sur une matrice exprimée dans une base non orthonormée : les formules de la trace et du déterminant supposent une base orthonormée directe.`,
      },
    ],
    workedExample: {
      statement: r`Identifier l'endomorphisme de $\mathbb{R}^3$ de matrice $A = \frac{1}{3}\begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}$ dans la base canonique.`,
      solution: r`Les colonnes $\frac{1}{3}(2, 2, -1)$, $\frac{1}{3}(-1, 2, 2)$ et $\frac{1}{3}(2, -1, 2)$ sont unitaires (par exemple $\frac{4 + 4 + 1}{9} = 1$) et deux à deux orthogonales ($\frac{-2 + 4 - 2}{9} = 0$, etc.) : $A \in O(3)$. On calcule $\det A = 1$ : c'est une rotation.

Axe : $3(A - I_3) = \begin{pmatrix} -1 & -1 & 2 \\ 2 & -1 & -1 \\ -1 & 2 & -1 \end{pmatrix}$, dont chaque ligne est de somme nulle et qui est de rang $2$ : $\ker(A - I_3) = \mathbb{R}(1, 1, 1)$. On oriente l'axe par $u = \frac{1}{\sqrt{3}}(1, 1, 1)$.

Angle : $\operatorname{tr} A = 2 = 1 + 2\cos\theta$, donc $\cos\theta = \frac{1}{2}$. Avec $x = e_1$ et $Ae_1 = \frac{1}{3}(2, 2, -1)$ :
$$\det\left((1, 1, 1),\, (1, 0, 0),\, \tfrac{1}{3}(2, 2, -1)\right) = \frac{1}{3}\begin{vmatrix} 1 & 1 & 2 \\ 1 & 0 & 2 \\ 1 & 0 & -1 \end{vmatrix} = \frac{1}{3} \cdot 3 = 1 > 0.$$
Donc $\sin\theta > 0$ et $\theta = \frac{\pi}{3}$ : $A$ est la rotation d'axe dirigé par $(1, 1, 1)$ et d'angle $\frac{\pi}{3}$.`,
    },
  },
};

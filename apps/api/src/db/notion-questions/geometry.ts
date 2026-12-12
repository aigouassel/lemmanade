import { wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const GEOMETRY_QUESTIONS: NotionQuestion[] = [
  // ── conics ──
  {
    notions: ["conics"],
    level: "L1-L2",
    domain: "geometry",
    statement: r`Donner le foyer et la directrice de la parabole d'équation $y = x^2$.`,
    solution: r`Foyer $\left(0, \frac{1}{4}\right)$, directrice $y = -\frac{1}{4}$.`,
    explanation: r`L'équation s'écrit $x^2 = 2py$ avec $p = \frac{1}{2}$ : c'est la forme réduite $y^2 = 2px$ en échangeant les rôles de $x$ et $y$. Le foyer est $\left(0, \frac{p}{2}\right)$ et la directrice $y = -\frac{p}{2}$. Contrôle : pour $M = (x, x^2)$, $MF^2 = x^2 + \left(x^2 - \frac{1}{4}\right)^2 = \left(x^2 + \frac{1}{4}\right)^2$, le carré de la distance à la directrice.`,
    references: [
      wp("Parabole", "topic", "Définition par foyer et directrice, et équation réduite $y^2 = 2px$ avec son paramètre $p$."),
    ],
  },
  {
    notions: ["conics"],
    level: "L1-L2",
    domain: "geometry",
    statement: r`Déterminer la nature et l'excentricité de la conique d'équation $x^2 + 4xy + y^2 = 1$.`,
    solution: r`Une hyperbole, d'excentricité $2$.`,
    explanation: r`La matrice de la partie quadratique, $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, a pour valeurs propres $3$ et $-1$, de signes opposés. Dans une base orthonormée de vecteurs propres, l'équation devient $3X^2 - Y^2 = 1$, soit $\frac{X^2}{1/3} - \frac{Y^2}{1} = 1$ : $a^2 = \frac{1}{3}$, $b^2 = 1$, $c^2 = a^2 + b^2 = \frac{4}{3}$, et $e = \frac{c}{a} = 2$.`,
    references: [
      wp("Conique", "topic", "Classification des coniques par la partie quadratique de leur équation, et réduction dans un repère orthonormé."),
      wp("Hyperbole (mathématiques)", "question", "Équation réduite de l'hyperbole, relation $c^2 = a^2 + b^2$ et excentricité $e = c/a$."),
    ],
  },
  // ── isometry-classification ──
  {
    notions: ["isometry-classification"],
    level: "L3",
    domain: "geometry",
    statement: r`La matrice $A = \frac{1}{3}\begin{pmatrix} 1 & -2 & -2 \\ -2 & 1 & -2 \\ -2 & -2 & 1 \end{pmatrix}$ est orthogonale. Quelle isométrie vectorielle de $\mathbb{R}^3$ représente-t-elle dans la base canonique ?`,
    solution: r`La réflexion par rapport au plan $x + y + z = 0$.`,
    explanation: r`$A$ est symétrique et orthogonale, donc $A^2 = A^TA = I_3$ : c'est une symétrie orthogonale. Son déterminant vaut $-1$, et $\ker(A - I_3)$ est le plan $x + y + z = 0$ : c'est la réflexion par rapport à ce plan. On reconnaît $A = I_3 - 2uu^T$ avec $u = \frac{1}{\sqrt{3}}(1, 1, 1)$.`,
    references: [
      wp("Réflexion (mathématiques)", "topic", "Les réflexions de l'espace euclidien, et leur matrice $I - 2uu^T$ pour un vecteur normal unitaire $u$."),
      wp("Isométrie vectorielle", "question", "Classification des isométries vectorielles en dimension 2 et 3 selon le déterminant et les vecteurs fixes."),
    ],
  },
  {
    notions: ["isometry-classification"],
    level: "L3",
    domain: "geometry",
    statement: r`Dans $\mathbb{R}^3$, soit $r_1$ et $r_2$ les demi-tours (rotations d'angle $\pi$) d'axes respectifs $Ox$ et $Oy$. Quelle est l'isométrie $r_2 \circ r_1$ ?`,
    solution: r`Le demi-tour d'axe $Oz$.`,
    explanation: r`Dans la base canonique, $r_1 = \mathrm{diag}(1, -1, -1)$ et $r_2 = \mathrm{diag}(-1, 1, -1)$, d'où $r_2 \circ r_1 = \mathrm{diag}(-1, -1, 1)$ : la rotation d'axe $Oz$ et d'angle $\pi$. Plus généralement, la composée de deux demi-tours d'axes sécants faisant un angle $\alpha$ est la rotation d'angle $2\alpha$ autour de leur perpendiculaire commune.`,
    references: [
      wp("Rotation vectorielle", "topic", "Matrice d'une rotation de l'espace dans une base orthonormée adaptée à son axe."),
      wp("Rotation dans l'espace", "question", "Rotations de l'espace euclidien de dimension 3, axe et angle, et leurs composées."),
    ],
  },
  // ── homographies-cross-ratio ──
  {
    notions: ["homographies-cross-ratio"],
    level: "M1",
    domain: "geometry",
    statement: r`Avec la convention $[a, b, c, d] = \dfrac{(c - a)(d - b)}{(c - b)(d - a)}$, calculer le birapport $[1, -1, i, -i]$.`,
    solution: r`$-1$`,
    explanation: r`$\frac{(i - 1)(-i + 1)}{(i + 1)(-i - 1)} = \frac{-(i - 1)^2}{-(i + 1)^2} = \frac{(i - 1)^2}{(i + 1)^2} = \frac{-2i}{2i} = -1$. Le birapport est réel, comme pour tout quadruplet de points cocycliques, et vaut $-1$ : les quatre points sont en division harmonique sur le cercle unité.`,
    references: [
      wp("Birapport", "topic", "Définition du birapport de quatre points, invariance par homographie et caractérisation de la cocyclicité."),
      wp("Division harmonique", "question", "Quadruplets de birapport $-1$."),
    ],
  },
  {
    notions: ["homographies-cross-ratio"],
    level: "M1",
    domain: "geometry",
    statement: r`Quelle est l'image du cercle unité par l'homographie $h(z) = \dfrac{z + 1}{z - 1}$ de la sphère de Riemann ?`,
    solution: r`L'axe imaginaire $i\mathbb{R}$, complété par $\infty$.`,
    explanation: r`Le cercle unité passe par le pôle $1$, envoyé sur $\infty$ : son image est une droite. Elle passe par $h(-1) = 0$ et $h(i) = \frac{i + 1}{i - 1} = -i$ : c'est l'axe imaginaire. Directement : $h(e^{i\theta}) = \frac{e^{i\theta/2} + e^{-i\theta/2}}{e^{i\theta/2} - e^{-i\theta/2}} = -i\cot\frac{\theta}{2}$, qui parcourt $i\mathbb{R}$.`,
    references: [
      wp("Homographie", "topic", "Les homographies de la droite projective complexe et leur action sur les cercles et les droites."),
      wp("Transformation de Möbius", "question", "Les homographies de la sphère de Riemann envoient cercles et droites sur des cercles ou des droites."),
    ],
  },
];

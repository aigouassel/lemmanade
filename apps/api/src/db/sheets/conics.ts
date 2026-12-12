import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const CONICS_COURSE: HandwrittenSheet = {
  notion: "conics",
  kind: "course",
  content: {
    intro: r`Ellipses, paraboles et hyperboles sont les courbes du plan d'équation du second degré. Une définition géométrique (foyer, directrice, excentricité) et une équation réduite dans un repère bien choisi permettent d'en lire tous les éléments.`,
    definitions: [
      {
        term: "Conique par foyer et directrice",
        statement: r`Soit $D$ une droite du plan euclidien, $F$ un point hors de $D$ et $e > 0$. La **conique** de foyer $F$, de directrice $D$ et d'excentricité $e$ est l'ensemble des points $M$ tels que $MF = e \cdot d(M, D)$. C'est une **ellipse** si $e < 1$, une **parabole** si $e = 1$, une **hyperbole** si $e > 1$.`,
      },
      {
        term: "Équations réduites",
        statement: r`Dans un repère orthonormé adapté :
- **ellipse** $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ avec $a > b > 0$ : $c = \sqrt{a^2 - b^2}$, foyers $(\pm c, 0)$, $e = \dfrac{c}{a}$, directrices $x = \pm\dfrac{a^2}{c}$ ;
- **hyperbole** $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ avec $a, b > 0$ : $c = \sqrt{a^2 + b^2}$, foyers $(\pm c, 0)$, $e = \dfrac{c}{a}$, directrices $x = \pm\dfrac{a^2}{c}$, asymptotes $y = \pm\dfrac{b}{a}x$ ;
- **parabole** $y^2 = 2px$ avec $p > 0$ : foyer $\left(\dfrac{p}{2}, 0\right)$, directrice $x = -\dfrac{p}{2}$.

Le cercle ($a = b$) est une ellipse d'excentricité $0$, sans directrice.`,
      },
    ],
    theorems: [
      {
        name: "Définition bifocale",
        statement: r`Soit $F \neq F'$ deux points. Pour $2a > FF'$, l'ensemble des points $M$ tels que $MF + MF' = 2a$ est une ellipse de foyers $F$ et $F'$. Pour $0 < 2a < FF'$, l'ensemble des points $M$ tels que $|MF - MF'| = 2a$ est une hyperbole de foyers $F$ et $F'$.`,
        proofIdea: r`Avec $F = (c, 0)$ et $F' = (-c, 0)$, isoler une racine carrée et élever deux fois au carré : on obtient $\frac{x^2}{a^2} + \frac{y^2}{a^2 - c^2} = 1$, une ellipse si $a > c$ et une hyperbole si $a < c$.`,
      },
      {
        name: "Classification d'une équation du second degré",
        statement: r`Soit $\mathcal{C}$ la courbe d'équation $Ax^2 + 2Bxy + Cy^2 + Dx + Ey + F = 0$, avec $(A, B, C) \neq (0, 0, 0)$, et $\delta = AC - B^2$. Si $\delta > 0$, $\mathcal{C}$ est une ellipse, un point ou le vide (**genre ellipse**). Si $\delta < 0$, c'est une hyperbole ou deux droites sécantes (**genre hyperbole**). Si $\delta = 0$, c'est une parabole, deux droites parallèles, une droite ou le vide (**genre parabole**).`,
        proofIdea: r`$\delta$ est le déterminant de la matrice symétrique $\begin{pmatrix} A & B \\ B & C \end{pmatrix}$ de la partie quadratique. Le théorème spectral fournit une rotation qui la diagonalise : l'équation devient $\lambda X^2 + \mu Y^2 + \dots = 0$ avec $\lambda\mu = \delta$. On complète ensuite les carrés.`,
      },
      {
        name: "Équation polaire",
        statement: r`Dans un repère d'origine un foyer, une conique d'excentricité $e$ a pour équation polaire $\rho = \dfrac{p}{1 + e\cos(\theta - \theta_0)}$, où $p = e \cdot d(F, D)$ est le **paramètre**.`,
        proofIdea: r`Écrire $MF = \rho$ et $d(M, D) = d - \rho\cos(\theta - \theta_0)$, où $d = d(F, D)$, dans $MF = e \cdot d(M, D)$, puis isoler $\rho$.`,
      },
    ],
    examples: [
      {
        statement: r`L'ellipse $9x^2 + 25y^2 = 225$.`,
        explanation: r`Elle s'écrit $\frac{x^2}{25} + \frac{y^2}{9} = 1$ : $a = 5$, $b = 3$, $c = 4$, foyers $(\pm 4, 0)$, excentricité $\frac{4}{5}$, directrices $x = \pm\frac{25}{4}$.`,
      },
      {
        statement: r`La parabole $y^2 = 4x$.`,
        explanation: r`$2p = 4$, donc $p = 2$ : foyer $(1, 0)$ et directrice $x = -1$.`,
      },
      {
        statement: r`L'hyperbole $xy = 1$.`,
        explanation: r`$\delta = 0 \cdot 0 - \left(\frac{1}{2}\right)^2 < 0$. Dans le repère tourné de $\frac{\pi}{4}$, $x = \frac{X - Y}{\sqrt{2}}$ et $y = \frac{X + Y}{\sqrt{2}}$, l'équation devient $\frac{X^2}{2} - \frac{Y^2}{2} = 1$ : hyperbole équilatère ($a = b$), d'excentricité $\sqrt{2}$, d'asymptotes les axes de coordonnées.`,
      },
    ],
  },
};

export const CONICS_METHOD: HandwrittenSheet = {
  notion: "conics",
  kind: "method",
  content: {
    goal: r`Réduire une équation $Ax^2 + 2Bxy + Cy^2 + Dx + Ey + F = 0$ : trouver la nature de la conique, un repère orthonormé où son équation est réduite, puis ses éléments (centre, axes, foyers, excentricité).`,
    whenToUse: r`On donne une équation du second degré en $x$ et $y$, avec ou sans terme en $xy$, et on demande sa nature ou ses éléments géométriques.`,
    steps: [
      {
        title: "Déterminer le genre",
        detail: r`Former la matrice $Q = \begin{pmatrix} A & B \\ B & C \end{pmatrix}$ (attention : le coefficient de $xy$ est $2B$) et le signe de $\delta = \det Q = AC - B^2$.`,
      },
      {
        title: "Supprimer le terme en $xy$",
        detail: r`Si $B \neq 0$, diagonaliser $Q$ dans une base orthonormée : valeurs propres $\lambda, \mu$, vecteurs propres unitaires $u, v$. Dans le repère $(O, u, v)$, la partie quadratique devient $\lambda X^2 + \mu Y^2$, et l'on réécrit les termes du premier degré avec $x$ et $y$ exprimés en fonction de $X$ et $Y$.`,
      },
      {
        title: "Compléter les carrés",
        detail: r`$\lambda X^2 + \alpha X = \lambda\left(X + \frac{\alpha}{2\lambda}\right)^2 - \frac{\alpha^2}{4\lambda}$ : une translation amène le centre (ou le sommet, pour une parabole) à l'origine, et l'équation prend une forme réduite.`,
      },
      {
        title: "Lire les éléments et revenir au repère initial",
        detail: r`Lire $a$, $b$, $c$, $e$ sur la forme réduite, placer les foyers sur le grand axe (ou l'axe focal), puis exprimer centre et foyers dans les coordonnées $(x, y)$ de départ.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Confondre genre et nature : une équation de genre ellipse ou hyperbole peut décrire une conique dégénérée.`,
        counterexample: r`$x^2 + y^2 + 1 = 0$ est de genre ellipse mais décrit le vide ; $x^2 - y^2 = 0$ est de genre hyperbole et décrit deux droites sécantes.`,
      },
      {
        statement: r`Prendre $B$ égal au coefficient de $xy$ au lieu de sa moitié dans la matrice $Q$.`,
      },
      {
        statement: r`Placer les foyers sur le mauvais axe : pour $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ avec $b > a$, le grand axe est l'axe des ordonnées et les foyers sont $(0, \pm\sqrt{b^2 - a^2})$.`,
      },
      {
        statement: r`Écrire $c^2 = a^2 - b^2$ pour une hyperbole : c'est $c^2 = a^2 + b^2$, et $e = \frac{c}{a} > 1$.`,
      },
    ],
    workedExample: {
      statement: r`Réduire la conique d'équation $5x^2 - 6xy + 5y^2 - 4x - 4y - 4 = 0$ et donner son centre, son excentricité et ses foyers.`,
      solution: r`$Q = \begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}$, $\delta = 25 - 9 = 16 > 0$ : genre ellipse. Valeurs propres $2$ et $8$, de vecteurs propres unitaires $u = \frac{1}{\sqrt{2}}(1, 1)$ et $v = \frac{1}{\sqrt{2}}(1, -1)$.

Avec $x = \frac{X + Y}{\sqrt{2}}$ et $y = \frac{X - Y}{\sqrt{2}}$, on a $x + y = \sqrt{2}\,X$, et l'équation devient
$$2X^2 + 8Y^2 - 4\sqrt{2}\,X - 4 = 0, \quad\text{soit}\quad 2\left(X - \sqrt{2}\right)^2 + 8Y^2 = 8, \quad\text{soit}\quad \frac{(X - \sqrt{2})^2}{4} + Y^2 = 1.$$

C'est une ellipse de centre $X = \sqrt{2}$, $Y = 0$, c'est-à-dire $\Omega = (1, 1)$, avec $a = 2$, $b = 1$, $c = \sqrt{3}$ et $e = \frac{\sqrt{3}}{2}$. Son grand axe est dirigé par $u$ ; ses foyers sont $\Omega \pm c\,u$, soit $\left(1 + \frac{\sqrt{6}}{2}, 1 + \frac{\sqrt{6}}{2}\right)$ et $\left(1 - \frac{\sqrt{6}}{2}, 1 - \frac{\sqrt{6}}{2}\right)$.`,
    },
  },
};

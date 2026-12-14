import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const PLANE_VECTORS_COURSE: HandwrittenSheet = {
  notion: "plane-vectors",
  kind: "course",
  content: {
    intro: r`Les vecteurs du plan permettent de calculer avec des directions et des longueurs. Le produit scalaire y ajoute la mesure : il donne les normes, les angles et l'orthogonalité, et transforme des questions de géométrie (un angle droit, une distance, un lieu de points) en calculs.`,
    definitions: [
      {
        term: "Vecteurs, coordonnées, colinéarité",
        statement: r`On fixe une base orthonormée $(\vec{\imath}, \vec{\jmath})$ du plan. Tout vecteur s'écrit de façon unique $\vec{u} = x\vec{\imath} + y\vec{\jmath}$ ; on note $\vec{u} = (x, y)$. Pour deux points $A$ et $B$, $\overrightarrow{AB} = (x_B - x_A,\ y_B - y_A)$, et la **relation de Chasles** s'écrit $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. Deux vecteurs $\vec{u} = (x, y)$ et $\vec{v} = (x', y')$ sont **colinéaires** si l'un est le produit de l'autre par un réel, ce qui équivaut à $xy' - x'y = 0$.`,
      },
      {
        term: "Produit scalaire et norme",
        statement: r`Le **produit scalaire** de $\vec{u} = (x, y)$ et $\vec{v} = (x', y')$ est le réel
$$\vec{u} \cdot \vec{v} = xx' + yy'.$$
La **norme** de $\vec{u}$ est $\|\vec{u}\| = \sqrt{\vec{u} \cdot \vec{u}} = \sqrt{x^2 + y^2}$, et la distance $AB$ est $\|\overrightarrow{AB}\|$. Un vecteur est **unitaire** si sa norme vaut $1$.`,
      },
      {
        term: "Orthogonalité et projeté orthogonal",
        statement: r`Deux vecteurs sont **orthogonaux** si $\vec{u} \cdot \vec{v} = 0$ (le vecteur nul est orthogonal à tous les autres). Pour $\vec{u} \neq \vec{0}$, le **projeté orthogonal** de $\vec{v}$ sur la droite dirigée par $\vec{u}$ est
$$p(\vec{v}) = \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|^2}\, \vec{u}.$$
C'est le seul vecteur colinéaire à $\vec{u}$ tel que $\vec{v} - p(\vec{v})$ soit orthogonal à $\vec{u}$.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul et identités remarquables",
        statement: r`Le produit scalaire est **symétrique** ($\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$), **bilinéaire** ($(\lambda\vec{u} + \mu\vec{u}') \cdot \vec{v} = \lambda\, \vec{u} \cdot \vec{v} + \mu\, \vec{u}' \cdot \vec{v}$, et de même à droite) et **défini positif** ($\vec{u} \cdot \vec{u} \ge 0$, avec égalité seulement si $\vec{u} = \vec{0}$). Par conséquent
$$\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2, \qquad (\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) = \|\vec{u}\|^2 - \|\vec{v}\|^2,$$
et $\vec{u} \cdot \vec{v} = \dfrac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$.`,
        proofIdea: r`Les trois propriétés se lisent sur la formule $xx' + yy'$. Les identités s'obtiennent en développant par bilinéarité. La dernière montre que le produit scalaire ne dépend que des longueurs : il a la même expression $xx' + yy'$ dans toute base orthonormée.`,
      },
      {
        name: "Inégalité de Cauchy-Schwarz et inégalité triangulaire",
        statement: r`Pour tous vecteurs $\vec{u}$ et $\vec{v}$ :
$$|\vec{u} \cdot \vec{v}| \le \|\vec{u}\|\, \|\vec{v}\| \qquad\text{et}\qquad \|\vec{u} + \vec{v}\| \le \|\vec{u}\| + \|\vec{v}\|.$$
Dans la première, il y a égalité si et seulement si $\vec{u}$ et $\vec{v}$ sont colinéaires.`,
        proofIdea: r`L'identité $(xx' + yy')^2 + (xy' - x'y)^2 = (x^2 + y^2)(x'^2 + y'^2)$, qui se vérifie en développant, donne l'inégalité et son cas d'égalité $xy' - x'y = 0$. Ensuite $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2 \le \left(\|\vec{u}\| + \|\vec{v}\|\right)^2$.`,
      },
      {
        name: "Expression géométrique",
        statement: r`Si $\vec{u}$ et $\vec{v}$ sont non nuls et si $\theta \in [0, \pi]$ est l'angle géométrique qu'ils forment, alors
$$\vec{u} \cdot \vec{v} = \|\vec{u}\|\, \|\vec{v}\| \cos\theta.$$
Ainsi $\vec{u} \cdot \vec{v} > 0$ si l'angle est aigu, $< 0$ s'il est obtus, $= 0$ s'il est droit. Pour trois points avec $A \neq B$, si $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$, alors $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH}$.`,
        proofIdea: r`Écrire $\vec{u} = \|\vec{u}\|(\cos a, \sin a)$ et $\vec{v} = \|\vec{v}\|(\cos b, \sin b)$ : alors $\vec{u} \cdot \vec{v} = \|\vec{u}\|\,\|\vec{v}\|(\cos a\cos b + \sin a\sin b) = \|\vec{u}\|\,\|\vec{v}\|\cos(b - a)$, et $\cos(b - a) = \cos\theta$. Pour la projection : $\overrightarrow{AC} = \overrightarrow{AH} + \overrightarrow{HC}$ avec $\overrightarrow{HC}$ orthogonal à $\overrightarrow{AB}$.`,
      },
      {
        name: "Formule d'Al-Kashi et théorème de Pythagore",
        statement: r`Dans un triangle $ABC$ :
$$BC^2 = AB^2 + AC^2 - 2\, AB \times AC \times \cos\widehat{A}.$$
En particulier, $ABC$ est rectangle en $A$ si et seulement si $BC^2 = AB^2 + AC^2$.`,
        proofIdea: r`$\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, donc $BC^2 = \|\overrightarrow{AC}\|^2 - 2\,\overrightarrow{AB} \cdot \overrightarrow{AC} + \|\overrightarrow{AB}\|^2$, et $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos\widehat{A}$.`,
      },
    ],
    examples: [
      {
        statement: r`L'angle entre $\vec{u} = (1, 2)$ et $\vec{v} = (3, 1)$.`,
        explanation: r`$\vec{u} \cdot \vec{v} = 3 + 2 = 5$, $\|\vec{u}\| = \sqrt{5}$, $\|\vec{v}\| = \sqrt{10}$. Donc $\cos\theta = \dfrac{5}{\sqrt{5}\sqrt{10}} = \dfrac{5}{5\sqrt{2}} = \dfrac{1}{\sqrt{2}}$ et $\theta = \dfrac{\pi}{4}$.`,
      },
      {
        statement: r`Le projeté orthogonal de $\vec{v} = (3, 1)$ sur la droite dirigée par $\vec{u} = (1, 2)$.`,
        explanation: r`$p(\vec{v}) = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|^2}\, \vec{u} = \dfrac{5}{5}\, \vec{u} = (1, 2)$. On vérifie que $\vec{v} - p(\vec{v}) = (2, -1)$ est orthogonal à $\vec{u}$ : $2 \times 1 - 1 \times 2 = 0$.`,
      },
      {
        statement: r`Soit $A \neq B$. L'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.`,
        explanation: r`Soit $I$ le milieu de $[AB]$, de sorte que $\overrightarrow{IB} = -\overrightarrow{IA}$. Alors $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2$. La condition équivaut à $MI = IA$ : c'est le cercle de diamètre $[AB]$. On retrouve qu'un point $M$ de ce cercle, distinct de $A$ et $B$, voit le diamètre sous un angle droit.`,
      },
    ],
  },
};

export const PLANE_VECTORS_METHOD: HandwrittenSheet = {
  notion: "plane-vectors",
  kind: "method",
  content: {
    goal: r`Démontrer une orthogonalité, calculer un angle ou une longueur dans une figure plane, en ramenant la question à un calcul de produit scalaire.`,
    whenToUse: r`La figure comporte des angles droits ou des longueurs connues (carré, rectangle, triangle dont on connaît des côtés), et on demande de montrer que deux droites sont perpendiculaires, de calculer un angle, une distance ou la longueur d'une médiane.`,
    steps: [
      {
        title: "Choisir l'outil : coordonnées ou décomposition",
        detail: r`**Coordonnées** : si la figure contient un angle droit naturel, y placer l'origine d'un repère orthonormé et lire les coordonnées de tous les points. **Décomposition** : sinon, exprimer chaque vecteur, par la relation de Chasles, à l'aide de deux vecteurs dont on connaît les normes et le produit scalaire.`,
      },
      {
        title: "Écrire les vecteurs utiles",
        detail: r`Pour l'angle en un sommet $S$ entre $[SP)$ et $[SQ)$, ce sont $\overrightarrow{SP}$ et $\overrightarrow{SQ}$, tous deux issus de $S$. Pour l'orthogonalité de deux droites, prendre un vecteur directeur de chacune.`,
      },
      {
        title: "Calculer le produit scalaire",
        detail: r`En coordonnées : $xx' + yy'$. En décomposition : développer par bilinéarité, en utilisant $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$ et la nullité des produits de vecteurs orthogonaux.`,
      },
      {
        title: "Conclure",
        detail: r`Produit scalaire nul : les droites sont perpendiculaires. Angle : $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|}$ avec $\theta \in [0, \pi]$. Longueur : $AB^2 = \overrightarrow{AB} \cdot \overrightarrow{AB}$, développé par bilinéarité.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Utiliser la formule $xx' + yy'$ avec des coordonnées dans une base qui n'est pas orthonormée.`,
        counterexample: r`Avec $\vec{e}_1 = \vec{\imath}$ et $\vec{e}_2 = \vec{\imath} + \vec{\jmath}$ : dans la base $(\vec{e}_1, \vec{e}_2)$, ces vecteurs ont pour coordonnées $(1, 0)$ et $(0, 1)$, et la formule donnerait $0$. Or $\vec{e}_1 \cdot \vec{e}_2 = 1$.`,
      },
      {
        statement: r`« Simplifier » par un vecteur : $\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w}$ n'entraîne pas $\vec{v} = \vec{w}$, seulement que $\vec{v} - \vec{w}$ est orthogonal à $\vec{u}$. De même, $\vec{u} \cdot \vec{v} = 0$ n'entraîne pas que l'un des deux vecteurs est nul.`,
        counterexample: r`$\vec{u} = (1, 0)$, $\vec{v} = (0, 1)$, $\vec{w} = (0, 2)$ : $\vec{u} \cdot \vec{v} = \vec{u} \cdot \vec{w} = 0$, avec $\vec{v} \neq \vec{w}$ et aucun vecteur nul.`,
      },
      {
        statement: r`Calculer l'angle en un sommet avec un vecteur qui en part et un autre qui y arrive : avec $\overrightarrow{SP}$ et $\overrightarrow{QS}$ on obtient le supplémentaire $\pi - \theta$, car le produit scalaire change de signe.`,
      },
      {
        statement: r`Attendre du produit scalaire un angle orienté : il ne donne que $\cos\theta$, donc l'angle géométrique dans $[0, \pi]$. Le sens de rotation se lit sur le déterminant $xy' - x'y$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $ABCD$ un carré de côté $a > 0$, $I$ le milieu de $[AB]$ et $J$ le milieu de $[BC]$. Montrer que les droites $(DI)$ et $(AJ)$ sont perpendiculaires, puis calculer $\cos\widehat{IDJ}$.`,
      solution: r`**Repère.** Le carré fournit un repère orthonormé d'origine $A$, d'axes portés par $(AB)$ et $(AD)$ : $A(0, 0)$, $B(a, 0)$, $C(a, a)$, $D(0, a)$, d'où $I\left(\dfrac{a}{2}, 0\right)$ et $J\left(a, \dfrac{a}{2}\right)$.

**Orthogonalité.** $\overrightarrow{DI} = \left(\dfrac{a}{2}, -a\right)$ et $\overrightarrow{AJ} = \left(a, \dfrac{a}{2}\right)$, donc
$$\overrightarrow{DI} \cdot \overrightarrow{AJ} = \frac{a}{2} \times a + (-a) \times \frac{a}{2} = 0.$$
Les droites $(DI)$ et $(AJ)$ sont donc perpendiculaires.

**Angle.** Les deux vecteurs issus de $D$ sont $\overrightarrow{DI} = \left(\dfrac{a}{2}, -a\right)$ et $\overrightarrow{DJ} = \left(a, -\dfrac{a}{2}\right)$. On a $\overrightarrow{DI} \cdot \overrightarrow{DJ} = \dfrac{a^2}{2} + \dfrac{a^2}{2} = a^2$ et $DI = DJ = \sqrt{\dfrac{a^2}{4} + a^2} = \dfrac{a\sqrt{5}}{2}$. Donc
$$\cos\widehat{IDJ} = \frac{a^2}{\frac{5a^2}{4}} = \frac{4}{5}.$$

**Variante sans coordonnées.** $\overrightarrow{DI} = \overrightarrow{DA} + \dfrac{1}{2}\overrightarrow{AB}$ et $\overrightarrow{AJ} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{BC}$. En développant, les produits $\overrightarrow{DA} \cdot \overrightarrow{AB}$ et $\overrightarrow{AB} \cdot \overrightarrow{BC}$ sont nuls (côtés perpendiculaires), et il reste
$$\frac{1}{2}\,\overrightarrow{DA} \cdot \overrightarrow{BC} + \frac{1}{2}\,\overrightarrow{AB} \cdot \overrightarrow{AB} = -\frac{a^2}{2} + \frac{a^2}{2} = 0,$$
car $\overrightarrow{BC} = -\overrightarrow{DA}$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const COMPLEX_PLANE_GEOMETRY_COURSE: HandwrittenSheet = {
  notion: "complex-plane-geometry",
  kind: "course",
  content: {
    intro: r`En repérant chaque point du plan par un nombre complexe, son affixe, les notions géométriques deviennent des calculs : une distance est un module, un angle est un argument, un alignement ou un angle droit se lit sur un quotient. C'est souvent la voie la plus courte pour démontrer une propriété d'une figure plane ou décrire un ensemble de points.`,
    definitions: [
      {
        term: "Affixe d'un point, d'un vecteur",
        statement: r`Le plan est muni d'un repère orthonormé direct $(O, \vec{u}, \vec{v})$. L'**affixe** du point $M(x, y)$ est le complexe $z = x + iy$ ; on note $M(z)$, et $M$ est l'**image** de $z$. L'affixe du vecteur $x\vec{u} + y\vec{v}$ est aussi $x + iy$. Si $A(a)$ et $B(b)$, le vecteur $\overrightarrow{AB}$ a pour affixe $b - a$ et le milieu de $[AB]$ a pour affixe $\dfrac{a + b}{2}$. La somme de deux vecteurs a pour affixe la somme des affixes.`,
      },
      {
        term: "Distance et angle",
        statement: r`Pour $A(a)$, $B(b)$, $C(c)$ : la distance $AB$ vaut $|b - a|$ et, si $A \neq B$, $\arg(b - a)$ est une mesure de l'angle orienté $(\vec{u}, \overrightarrow{AB})$. Si de plus $A \neq C$,
$$\frac{AC}{AB} = \left|\frac{c - a}{b - a}\right|, \qquad (\overrightarrow{AB}, \overrightarrow{AC}) \equiv \arg\frac{c - a}{b - a} \ [2\pi].$$
Ainsi l'ensemble des $M(z)$ tels que $|z - a| = R$ (avec $R > 0$) est le cercle de centre $A$ et de rayon $R$, et l'ensemble des $M(z)$ tels que $|z - a| = |z - b|$ (avec $a \neq b$) est la médiatrice de $[AB]$.`,
      },
    ],
    theorems: [
      {
        name: "Produit scalaire et déterminant",
        statement: r`Soient $\vec{w}$ et $\vec{w}'$ deux vecteurs d'affixes $z = x + iy$ et $z' = x' + iy'$. Alors
$$\bar{z}\, z' = (xx' + yy') + i(xy' - x'y) = \vec{w} \cdot \vec{w}' + i \det(\vec{w}, \vec{w}').$$
Donc $\vec{w}$ et $\vec{w}'$ sont orthogonaux si et seulement si $\bar{z} z'$ est imaginaire pur, et colinéaires si et seulement si $\bar{z} z'$ est réel. L'aire du triangle $ABC$ vaut $\dfrac{1}{2}\left|\operatorname{Im}\left(\overline{(b - a)}\,(c - a)\right)\right|$.`,
        proofIdea: r`Développer $(x - iy)(x' + iy')$. Pour l'aire : $|\det(\overrightarrow{AB}, \overrightarrow{AC})|$ est l'aire du parallélogramme construit sur $\overrightarrow{AB}$ et $\overrightarrow{AC}$, double de celle du triangle.`,
      },
      {
        name: "Alignement et orthogonalité",
        statement: r`Soient $A(a)$, $B(b)$, $C(c)$ trois points deux à deux distincts.
- $A$, $B$, $C$ sont alignés si et seulement si $\dfrac{c - a}{b - a} \in \mathbb{R}$.
- Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\dfrac{c - a}{b - a} \in i\mathbb{R}$.

En pratique : un complexe $Z$ est réel si et seulement si $\bar{Z} = Z$, imaginaire pur si et seulement si $\bar{Z} = -Z$.`,
        proofIdea: r`Le quotient $Z = \dfrac{c - a}{b - a}$ est non nul et $\arg Z$ mesure $(\overrightarrow{AB}, \overrightarrow{AC})$. Les points sont alignés si et seulement si cet angle vaut $0$ modulo $\pi$, c'est-à-dire $Z \in \mathbb{R}$ ; l'angle est droit si et seulement s'il vaut $\dfrac{\pi}{2}$ modulo $\pi$, c'est-à-dire $Z \in i\mathbb{R}$. Autre preuve : $Z\,|b - a|^2 = \overline{(b - a)}\,(c - a)$ et le théorème précédent.`,
      },
      {
        name: "Écriture complexe des transformations usuelles",
        statement: r`L'image $M'(z')$ de $M(z)$ est donnée par :
- **translation** de vecteur d'affixe $b$ : $z' = z + b$ ;
- **homothétie** de centre $\Omega(\omega)$ et de rapport $k \in \mathbb{R}^*$ : $z' - \omega = k(z - \omega)$ ;
- **rotation** de centre $\Omega(\omega)$ et d'angle $\theta$ : $z' - \omega = e^{i\theta}(z - \omega)$ ;
- **symétrie** par rapport à l'axe réel : $z' = \bar{z}$.

Plus généralement, les applications $z \mapsto az + b$ avec $a \neq 0$ sont les similitudes directes, étudiées avec les isométries du plan.`,
        proofIdea: r`Pour la rotation et $M \neq \Omega$ : $M'$ est caractérisé par $\Omega M' = \Omega M$ et $(\overrightarrow{\Omega M}, \overrightarrow{\Omega M'}) \equiv \theta \ [2\pi]$, c'est-à-dire par $\left|\dfrac{z' - \omega}{z - \omega}\right| = 1$ et $\arg\dfrac{z' - \omega}{z - \omega} \equiv \theta$ : ce quotient vaut $e^{i\theta}$. Pour l'homothétie, traduire $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$ en affixes.`,
      },
      {
        name: "Caractérisation des triangles équilatéraux",
        statement: r`Soient $A(a)$, $B(b)$, $C(c)$ trois points deux à deux distincts et $j = e^{2i\pi/3}$. Le triangle $ABC$ est **équilatéral direct** (on tourne dans le sens trigonométrique en allant de $A$ à $B$ puis à $C$) si et seulement si
$$c - a = e^{i\pi/3}(b - a), \quad\text{ce qui équivaut à}\quad a + jb + j^2 c = 0.$$
Il est équilatéral (direct ou indirect) si et seulement si $a^2 + b^2 + c^2 = ab + bc + ca$.`,
        proofIdea: r`$ABC$ est équilatéral direct si et seulement si $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{3}$. Comme $e^{i\pi/3} = -j^2$ et $1 + j + j^2 = 0$, la relation $c - a = -j^2(b - a)$ s'écrit $ja + j^2 b + c = 0$, puis $a + jb + j^2 c = 0$ en multipliant par $j^2$. Le cas indirect s'obtient en échangeant $b$ et $c$, et $(a + jb + j^2 c)(a + j^2 b + jc) = a^2 + b^2 + c^2 - ab - bc - ca$.`,
      },
    ],
    examples: [
      {
        statement: r`Nature du triangle $ABC$ avec $a = 1$, $b = 3 + i$, $c = 2i$.`,
        explanation: r`$\dfrac{c - a}{b - a} = \dfrac{-1 + 2i}{2 + i} = \dfrac{i(2 + i)}{2 + i} = i$. Ce quotient a pour module $1$ et pour argument $\dfrac{\pi}{2}$ : $AC = AB$ et $(\overrightarrow{AB}, \overrightarrow{AC}) \equiv \dfrac{\pi}{2}$. Le triangle est rectangle isocèle en $A$.`,
      },
      {
        statement: r`L'ensemble des points $M(z)$ tels que $|z - 3| = 2|z|$.`,
        explanation: r`Les deux membres étant positifs, la condition équivaut à $|z - 3|^2 = 4|z|^2$, soit avec $z = x + iy$ : $(x - 3)^2 + y^2 = 4x^2 + 4y^2$, c'est-à-dire $x^2 + y^2 + 2x - 3 = 0$, ou encore $(x + 1)^2 + y^2 = 4$. C'est le cercle de centre d'affixe $-1$ et de rayon $2$. Plus généralement, pour $k > 0$ et $k \neq 1$, la condition $MA = k\,MB$ définit un cercle ; pour $k = 1$, une médiatrice.`,
      },
      {
        statement: r`La rotation de centre $\Omega(1 + i)$ et d'angle $\dfrac{\pi}{2}$.`,
        explanation: r`$z' = i(z - 1 - i) + 1 + i = iz - i + 1 + 1 + i = iz + 2$. Contrôle : le centre est bien fixe, $i(1 + i) + 2 = 1 + i$. L'image du point d'affixe $3 + i$ a pour affixe $i(3 + i) + 2 = 1 + 3i$.`,
      },
    ],
  },
};

export const COMPLEX_PLANE_GEOMETRY_METHOD: HandwrittenSheet = {
  notion: "complex-plane-geometry",
  kind: "method",
  content: {
    goal: r`Déterminer l'ensemble des points $M$ d'affixe $z$ pour lesquels un complexe $Z$ dépendant de $z$, typiquement $Z = \dfrac{z - a}{z - b}$, est réel, imaginaire pur, de module donné ou d'argument donné.`,
    whenToUse: r`L'énoncé demande « l'ensemble des points $M(z)$ tels que… » avec une condition portant sur un module, un argument, une partie réelle ou imaginaire d'une expression en $z$, le plus souvent un quotient de deux différences d'affixes.`,
    steps: [
      {
        title: "Nommer les points et écarter les valeurs interdites",
        detail: r`Introduire $A(a)$ et $B(b)$. Le quotient $\dfrac{z - a}{z - b}$ n'existe pas pour $z = b$ : le point $B$ est exclu d'emblée. Traiter à part $z = a$, où $Z = 0$.`,
      },
      {
        title: "Traduire en distances et en angles",
        detail: r`Pour $M \neq A$ et $M \neq B$ :
$$|Z| = \frac{MA}{MB}, \qquad \arg Z \equiv (\overrightarrow{MB}, \overrightarrow{MA}) \ [2\pi].$$
$Z$ réel signifie $Z = 0$ ou $\arg Z \equiv 0 \ [\pi]$ ; $Z$ imaginaire pur signifie $Z = 0$ ou $\arg Z \equiv \dfrac{\pi}{2} \ [\pi]$.`,
      },
      {
        title: "Reconnaître l'ensemble",
        detail: r`$MA = MB$ : médiatrice de $[AB]$. $MA = k\,MB$ avec $k \neq 1$ : un cercle, que l'on précise par le calcul. Angle nul modulo $\pi$ : $M$ sur la droite $(AB)$. Angle droit : $M$ sur le cercle de diamètre $[AB]$.`,
      },
      {
        title: "À défaut, ou pour contrôler, passer en coordonnées",
        detail: r`Poser $z = x + iy$ et multiplier par le conjugué du dénominateur : $Z = \dfrac{(z - a)\overline{(z - b)}}{|z - b|^2}$. La condition porte alors sur la partie réelle ou imaginaire du numérateur, et donne une équation de droite ou de cercle. On peut aussi écrire $\bar{Z} = Z$ ou $\bar{Z} = -Z$.`,
      },
      {
        title: "Conclure avec les points particuliers",
        detail: r`Retirer les points exclus (ici $B$) et dire si $A$ appartient à l'ensemble.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier de retirer le point où $Z$ n'est pas défini, ou oublier le point où $Z = 0$. Le nombre $0$ est à la fois réel et imaginaire pur, mais il n'a pas d'argument : il échappe à toute condition écrite avec $\arg Z$.`,
      },
      {
        statement: r`Traduire « $Z$ imaginaire pur » par $\arg Z \equiv \dfrac{\pi}{2} \ [2\pi]$ : c'est modulo $\pi$.`,
        counterexample: r`$Z = -i$ est imaginaire pur et $\arg Z \equiv -\dfrac{\pi}{2} \ [2\pi]$. La condition $\arg Z \equiv \dfrac{\pi}{2} \ [2\pi]$ ne décrit que le demi-axe $\{it \mid t > 0\}$ et, pour $Z = \dfrac{z - a}{z - b}$, un seul des deux demi-cercles de diamètre $[AB]$.`,
      },
      {
        statement: r`Se tromper de sens : le vecteur $\overrightarrow{AB}$ a pour affixe $b - a$ (extrémité moins origine), et $\arg\dfrac{c - a}{b - a}$ mesure $(\overrightarrow{AB}, \overrightarrow{AC})$, de $\overrightarrow{AB}$ vers $\overrightarrow{AC}$, pas l'inverse.`,
      },
    ],
    workedExample: {
      statement: r`Pour $z \neq 2i$, on pose $Z = \dfrac{z - 2}{z - 2i}$. Déterminer l'ensemble $E_1$ des points $M(z)$ tels que $Z$ soit réel, l'ensemble $E_2$ de ceux tels que $Z$ soit imaginaire pur, et l'ensemble $E_3$ de ceux tels que $|Z| = 1$.`,
      solution: r`Soient $A(2)$ et $B(2i)$. Le point $B$ est exclu. Pour $M = A$, $Z = 0$ est réel et imaginaire pur : $A \in E_1$ et $A \in E_2$.

**Interprétation.** Pour $M$ distinct de $A$ et $B$, $|Z| = \dfrac{MA}{MB}$ et $\arg Z \equiv (\overrightarrow{MB}, \overrightarrow{MA}) \ [2\pi]$.
- $Z$ réel : l'angle est nul modulo $\pi$, donc $M$, $A$, $B$ sont alignés. $E_1$ est la droite $(AB)$ privée de $B$.
- $Z$ imaginaire pur : $(MA) \perp (MB)$, donc $M$ est sur le cercle de diamètre $[AB]$. $E_2$ est ce cercle privé de $B$ ; son centre est le milieu de $[AB]$, d'affixe $1 + i$, et son rayon $\dfrac{AB}{2} = \dfrac{|2i - 2|}{2} = \sqrt{2}$.
- $|Z| = 1$ : $MA = MB$. $E_3$ est la médiatrice de $[AB]$ (le point $B$ n'en fait pas partie).

**Contrôle par le calcul.** Avec $z = x + iy$, $Z = \dfrac{(z - 2)\overline{(z - 2i)}}{|z - 2i|^2}$ et
$$(x - 2 + iy)(x - i(y - 2)) = \left(x^2 + y^2 - 2x - 2y\right) + i\,(2x + 2y - 4).$$
Donc $Z$ est réel si et seulement si $x + y = 2$ : c'est la droite passant par $A(2, 0)$ et $B(0, 2)$. Et $Z$ est imaginaire pur si et seulement si $x^2 + y^2 - 2x - 2y = 0$, soit $(x - 1)^2 + (y - 1)^2 = 2$ : c'est bien le cercle de centre $(1, 1)$ et de rayon $\sqrt{2}$. Enfin $|z - 2|^2 = |z - 2i|^2$ s'écrit $-4x + 4 = -4y + 4$, soit $y = x$ : la médiatrice de $[AB]$. Dans les deux premiers cas, on retire le point $B(0, 2)$, qui vérifie l'équation mais pour lequel $Z$ n'existe pas.`,
    },
  },
};

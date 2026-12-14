import type { HandwrittenSheet } from "./define.ts";

export const HYPERBOLIC_GEOMETRY_COURSE: HandwrittenSheet = {
  notion: "hyperbolic-geometry",
  kind: "course",
  content: {
    intro: String.raw`Le demi-plan de Poincaré est le demi-plan supérieur de $\mathbb{C}$ où l'on mesure les longueurs en divisant par la hauteur : ses « droites » sont des demi-cercles, ses isométries sont les homographies réelles. C'est le modèle de référence d'une géométrie où tous les axiomes d'Euclide valent sauf celui des parallèles, et où la somme des angles d'un triangle est strictement inférieure à $\pi$.`,
    definitions: [
      {
        term: "Demi-plan de Poincaré, longueur et distance hyperboliques",
        statement: String.raw`On note $\mathbb{H} = \{z \in \mathbb{C} : \operatorname{Im} z > 0\}$. La **longueur hyperbolique** d'un chemin $\gamma : [a, b] \to \mathbb{H}$ de classe $C^1$ par morceaux est
$$\ell(\gamma) = \int_a^b \frac{|\gamma'(t)|}{\operatorname{Im} \gamma(t)} \, dt,$$
ce que l'on résume par $ds^2 = \dfrac{dx^2 + dy^2}{y^2}$. La **distance hyperbolique** $d(z, w)$ est la borne inférieure des longueurs des chemins $C^1$ par morceaux de $z$ à $w$ dans $\mathbb{H}$.`,
      },
      {
        term: "Droites hyperboliques, bord à l'infini",
        statement: String.raw`Les **droites hyperboliques** (ou géodésiques) de $\mathbb{H}$ sont les demi-droites verticales $\{x_0 + iy : y > 0\}$ et les demi-cercles $\{z \in \mathbb{H} : |z - c| = r\}$ centrés en un point $c$ de l'axe réel. Ce sont les traces sur $\mathbb{H}$ des cercles-droites de $\mathbb{C} \cup \{\infty\}$ orthogonaux à l'axe réel. Le **bord à l'infini** est $\partial \mathbb{H} = \mathbb{R} \cup \{\infty\}$ ; chaque droite hyperbolique a deux **extrémités** dans $\partial \mathbb{H}$ : $c - r$ et $c + r$ pour un demi-cercle, $x_0$ et $\infty$ pour une verticale.`,
      },
      {
        term: "Angles et aire hyperboliques",
        statement: String.raw`La métrique est proportionnelle en chaque point à la métrique euclidienne : l'**angle** de deux courbes de $\mathbb{H}$ en un point commun est leur angle euclidien. L'**aire hyperbolique** d'une partie mesurable $D \subset \mathbb{H}$ est
$$\mathcal{A}(D) = \iint_D \frac{dx \, dy}{y^2} \in [0, +\infty].$$`,
      },
      {
        term: String.raw`Action de $PSL_2(\mathbb{R})$`,
        statement: String.raw`À une matrice réelle $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ de déterminant $ad - bc = 1$ on associe l'homographie $h(z) = \dfrac{az + b}{cz + d}$. Deux matrices donnent la même homographie si et seulement si elles sont opposées : le groupe de ces homographies est $PSL_2(\mathbb{R}) = SL_2(\mathbb{R}) / \{\pm I_2\}$.`,
      },
    ],
    theorems: [
      {
        name: String.raw`Les homographies réelles sont des isométries`,
        statement: String.raw`Soit $h(z) = \dfrac{az + b}{cz + d}$ avec $a, b, c, d$ réels et $ad - bc = 1$. Pour tout $z \in \mathbb{H}$,
$$\operatorname{Im} h(z) = \frac{\operatorname{Im} z}{|cz + d|^2}, \qquad h'(z) = \frac{1}{(cz + d)^2}.$$
Donc $h$ est une bijection de $\mathbb{H}$ sur $\mathbb{H}$ qui conserve la longueur des chemins, la distance, les angles et l'aire, et qui envoie toute droite hyperbolique sur une droite hyperbolique. De plus, $PSL_2(\mathbb{R})$ agit transitivement sur $\mathbb{H}$, et le stabilisateur de $i$ est formé des $z \mapsto \dfrac{z \cos\theta + \sin\theta}{-z \sin\theta + \cos\theta}$, $\theta \in \mathbb{R}$.`,
        proofIdea: String.raw`Le calcul de $h(z) - \overline{h(z)}$ donne la formule de $\operatorname{Im} h$, d'où $\dfrac{|h'(z)|}{\operatorname{Im} h(z)} = \dfrac{1}{\operatorname{Im} z}$ : pour tout chemin, $\ell(h \circ \gamma) = \ell(\gamma)$. Comme $h^{-1}$ est du même type, $h$ est une bijection isométrique. Elle est holomorphe, donc conserve les angles, et son jacobien $|h'(z)|^2$ compense exactement le facteur $1/y^2$ de l'aire. Une homographie envoie cercle-droite sur cercle-droite en conservant l'orthogonalité, et $h$ préserve $\mathbb{R} \cup \{\infty\}$ : les droites hyperboliques sont permutées. Transitivité : $z \mapsto yz + x$ (avec $y > 0$) envoie $i$ sur $x + iy$. Enfin $h(i) = i$ équivaut à $a = d$ et $b = -c$, avec $a^2 + b^2 = 1$.`,
      },
      {
        name: "Géodésiques et formule de la distance",
        statement: String.raw`Par deux points distincts $z, w$ de $\mathbb{H}$ passe une unique droite hyperbolique. L'arc de cette droite compris entre $z$ et $w$ est, à reparamétrage près, l'unique chemin de longueur minimale de $z$ à $w$, et
$$\cosh d(z, w) = 1 + \frac{|z - w|^2}{2 \operatorname{Im} z \, \operatorname{Im} w}.$$
En particulier $d(ia, ib) = \left| \ln \dfrac{b}{a} \right|$ pour $a, b > 0$. Si $u, v \in \partial\mathbb{H}$ sont les extrémités de la droite hyperbolique passant par $z$ et $w$, on a aussi $d(z, w) = \big| \ln [u, v, z, w] \big|$, où $[u, v, z, w] = \dfrac{(z - u)(w - v)}{(z - v)(w - u)}$ est le birapport.`,
        proofIdea: String.raw`Cas de $ia$ et $ib$ avec $a < b$ : pour un chemin $\gamma = x + iy$, on a $\ell(\gamma) = \int \frac{\sqrt{x'^2 + y'^2}}{y} \, dt \ge \int \frac{y'}{y} \, dt = \ln \frac{b}{a}$, avec égalité si et seulement si $x' = 0$ et $y' \ge 0$ : le chemin monte le long de l'axe imaginaire. Cas général : si $u$ et $v$ sont les extrémités de la droite hyperbolique passant par $z$ et $w$, une homographie réelle envoyant $u$ sur $0$ et $v$ sur $\infty$ ramène à l'axe imaginaire. La formule en $\cosh$ se vérifie sur l'axe, où $1 + \frac{(b - a)^2}{2ab} = \frac{1}{2}\big(\frac{b}{a} + \frac{a}{b}\big)$, puis s'étend car son second membre est invariant : $|h(z) - h(w)| = \frac{|z - w|}{|cz + d| \, |cw + d|}$. Le birapport est lui aussi invariant, et $[0, \infty, ia, ib] = \frac{a}{b}$.`,
      },
      {
        name: "Le groupe des isométries",
        statement: String.raw`Les isométries de $(\mathbb{H}, d)$ sont exactement les applications
$$z \mapsto \frac{az + b}{cz + d} \quad (ad - bc = 1) \qquad \text{et} \qquad z \mapsto \frac{a\bar{z} + b}{c\bar{z} + d} \quad (ad - bc = -1),$$
avec $a, b, c, d$ réels. Les premières, qui conservent l'orientation, forment un sous-groupe d'indice $2$ isomorphe à $PSL_2(\mathbb{R})$ ; les secondes sont les composées des premières avec la réflexion $z \mapsto -\bar{z}$ d'axe l'axe imaginaire.`,
        proofIdea: String.raw`La réflexion $z \mapsto -\bar{z}$ conserve $|\gamma'|$ et $\operatorname{Im} \gamma$, donc les longueurs. Réciproquement, soit $f$ une isométrie. Le stabilisateur de $i$ fait tourner les directions en $i$ (car $h'(i) = e^{2i\theta}$), donc agit transitivement sur chaque cercle hyperbolique de centre $i$ : quitte à composer $f$ par un élément de $PSL_2(\mathbb{R})$, on suppose $f(i) = i$ et $f(2i) = 2i$. L'unicité des plus courts chemins force alors $f(it) = it$ pour tout $t > 0$. Pour $z = x + iy$, la formule de la distance montre que les nombres $d(z, it)$, $t > 0$, déterminent $y$ et $x^2$ : donc $f(z) \in \{z, -\bar{z}\}$. Par continuité, le choix est le même sur chacun des deux quarts de plan $\{\operatorname{Re} > 0\}$ et $\{\operatorname{Re} < 0\}$, et par injectivité c'est le même des deux côtés : $f$ est l'identité ou $z \mapsto -\bar{z}$.`,
      },
      {
        name: "Parallèles : le cinquième postulat est faux",
        statement: String.raw`Soit $D$ une droite hyperbolique et $z \in \mathbb{H} \setminus D$. Il existe une infinité de droites hyperboliques passant par $z$ et disjointes de $D$.`,
        proofIdea: String.raw`Par une isométrie, on se ramène à $D = i\,]0, +\infty[$ et $z = x + iy$ avec $x > 0$. Le demi-cercle de centre $c \in \mathbb{R}$ passant par $z$ a pour rayon $r = |z - c|$ ; ses extrémités $c \pm r$ sont toutes deux strictement positives dès que $c > r$, c'est-à-dire $c > \frac{|z|^2}{2x}$. Il est alors contenu dans $\{\operatorname{Re} > 0\}$, donc disjoint de $D$ : chaque $c > \frac{|z|^2}{2x}$ fournit une parallèle différente.`,
      },
      {
        name: "Aire d'un triangle (Gauss-Bonnet)",
        statement: String.raw`Un triangle hyperbolique (trois sommets non alignés dans $\mathbb{H} \cup \partial\mathbb{H}$, joints par des arcs de droites hyperboliques) d'angles $\alpha, \beta, \gamma$ a pour aire
$$\mathcal{A} = \pi - (\alpha + \beta + \gamma),$$
l'angle en un sommet situé sur $\partial\mathbb{H}$ étant nul. En particulier la somme des angles est strictement inférieure à $\pi$, et l'aire d'un triangle est au plus $\pi$.`,
        proofIdea: String.raw`Cas d'un sommet en $\infty$ : par une isométrie, les deux côtés issus de ce sommet sont des verticales $x = a$ et $x = b$ ($a < b$) et le troisième est porté par le cercle unité. Alors $\mathcal{A} = \int_a^b \int_{\sqrt{1 - x^2}}^{+\infty} \frac{dy}{y^2} \, dx = \int_a^b \frac{dx}{\sqrt{1 - x^2}} = \arccos a - \arccos b$. La tangente au cercle en $e^{i\theta}$ fait l'angle $\theta$ avec la verticale : les angles du triangle sont $\alpha = \pi - \arccos a$ et $\beta = \arccos b$, d'où $\mathcal{A} = \pi - \alpha - \beta$. Cas général : prolonger un côté jusqu'à son extrémité à l'infini écrit le triangle comme différence de deux triangles ayant un sommet à l'infini, et les angles s'additionnent comme il faut.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le segment horizontal de $i$ à $1 + i$ n'est pas le plus court chemin.`,
        explanation: String.raw`Le chemin $t \mapsto t + i$, $t \in [0, 1]$, est de longueur $\int_0^1 \frac{dt}{1} = 1$. Or $\cosh d(i, 1 + i) = 1 + \frac{1}{2} = \frac{3}{2}$, donc $d(i, 1 + i) = \ln \frac{3 + \sqrt{5}}{2} \approx 0{,}962 < 1$. Le plus court chemin est l'arc du demi-cercle de centre $\frac{1}{2}$ et de rayon $\frac{\sqrt{5}}{2}$ : il passe plus haut, là où les longueurs comptent moins.`,
      },
      {
        statement: String.raw`Un cercle hyperbolique est un cercle euclidien, mais pas de même centre.`,
        explanation: String.raw`Pour $r > 0$ et $z = x + iy$, la formule de la distance donne $d(z, i) = r$ si et seulement si $x^2 + (y - 1)^2 = 2y(\cosh r - 1)$, soit $x^2 + (y - \cosh r)^2 = \sinh^2 r$. Le cercle hyperbolique de centre $i$ et de rayon $r$ est donc le cercle euclidien de centre $i \cosh r$ et de rayon $\sinh r$ : son point le plus bas $i e^{-r}$ et son point le plus haut $i e^{r}$ sont bien à distance $r$ de $i$.`,
      },
      {
        statement: String.raw`Cas limite : le triangle idéal de sommets $-1$, $1$ et $\infty$ a une aire finie, égale à $\pi$.`,
        explanation: String.raw`Ses côtés sont les verticales $x = -1$, $x = 1$ et le demi-cercle unité ; ses trois angles sont nuls. Son aire vaut $\int_{-1}^{1} \frac{dx}{\sqrt{1 - x^2}} = \pi$ : c'est le maximum permis par Gauss-Bonnet, alors que ses trois côtés sont de longueur infinie (par exemple $d(i, it) = \ln t \to +\infty$ quand $t \to +\infty$). Les points de $\partial\mathbb{H}$ sont à distance infinie de tout point de $\mathbb{H}$.`,
      },
    ],
  },
};

export const HYPERBOLIC_GEOMETRY_METHOD: HandwrittenSheet = {
  notion: "hyperbolic-geometry",
  kind: "method",
  content: {
    goal: String.raw`Dans le demi-plan de Poincaré, déterminer la droite hyperbolique passant par deux points, calculer une distance, un angle ou l'aire d'un triangle, en se ramenant si besoin à l'axe imaginaire par une homographie réelle.`,
    whenToUse: String.raw`L'énoncé donne des points de $\mathbb{H}$ et demande une distance, un milieu, une géodésique, un angle ou une aire ; ou il faut démontrer une propriété invariante par isométrie, que l'on vérifie alors dans une position simple (un point en $i$, une droite sur l'axe imaginaire, un sommet en $\infty$).`,
    steps: [
      {
        title: "Trouver la droite hyperbolique passant par deux points",
        detail: String.raw`Si $\operatorname{Re} z = \operatorname{Re} w$, c'est la verticale. Sinon c'est le demi-cercle de centre réel $c$ équidistant de $z$ et $w$ : écrire $|z - c|^2 = |w - c|^2$ donne
$$c = \frac{|w|^2 - |z|^2}{2(\operatorname{Re} w - \operatorname{Re} z)}, \qquad r = |z - c|.$$
Ses extrémités sont $c - r$ et $c + r$.`,
      },
      {
        title: "Calculer la distance",
        detail: String.raw`Appliquer $\cosh d(z, w) = 1 + \dfrac{|z - w|^2}{2 \operatorname{Im} z \, \operatorname{Im} w}$, puis $d = \ln\big(t + \sqrt{t^2 - 1}\big)$ où $t = \cosh d$. Sur une même verticale, directement $d(x_0 + ia, x_0 + ib) = |\ln(b/a)|$.`,
      },
      {
        title: "Se ramener à l'axe imaginaire",
        detail: String.raw`Si la droite hyperbolique a pour extrémités réelles $u < v$, l'homographie $h(z) = \dfrac{z - u}{v - z}$ est à coefficients réels de déterminant $v - u > 0$ : c'est une isométrie de $\mathbb{H}$ (diviser la matrice par $\sqrt{v - u}$ pour avoir le déterminant $1$), qui envoie $u$ sur $0$, $v$ sur $\infty$, donc la droite sur l'axe imaginaire. Les questions de distance, de milieu ou de perpendiculaire s'y lisent directement, puis on revient par $h^{-1}$.`,
      },
      {
        title: "Calculer angles et aires",
        detail: String.raw`Les angles sont euclidiens : l'angle de deux droites hyperboliques en un point $p$ se calcule avec leurs tangentes, orthogonales aux rayons $p - c$ des demi-cercles (une verticale a pour tangente la direction verticale). L'aire d'un triangle s'obtient alors sans intégrale : $\mathcal{A} = \pi - (\alpha + \beta + \gamma)$, un sommet à l'infini comptant pour un angle nul.`,
      },
    ],
    pitfalls: [
      {
        statement: "Prendre le segment euclidien pour le plus court chemin, ou le milieu euclidien pour le milieu hyperbolique.",
        counterexample: String.raw`Le milieu hyperbolique de $i$ et $4i$ est $2i$ (moyenne géométrique : $d(i, 2i) = d(2i, 4i) = \ln 2$), et non $\frac{5}{2} i$. Et de $i$ à $1 + i$, le segment horizontal a pour longueur $1$ alors que la distance est $\ln \frac{3 + \sqrt{5}}{2} \approx 0{,}962$.`,
      },
      {
        statement: String.raw`Oublier le signe du déterminant : une homographie réelle ne préserve $\mathbb{H}$ que si $ad - bc > 0$.`,
        counterexample: String.raw`$z \mapsto -\dfrac{1}{z}$ (déterminant $1$) est une isométrie de $\mathbb{H}$, mais $z \mapsto \dfrac{1}{z}$ (déterminant $-1$) envoie $i$ sur $-i$ : elle échange $\mathbb{H}$ et le demi-plan inférieur.`,
      },
      {
        statement: "Croire que les courbes à distance constante d'une droite hyperbolique sont des droites hyperboliques, ou que les horizontales en sont.",
        counterexample: String.raw`L'horizontale $\operatorname{Im} z = 1$ n'est ni une verticale ni un demi-cercle centré sur l'axe réel : ce n'est pas une géodésique. De même la demi-droite $\{t(1 + i) : t > 0\}$ est formée de points tous à la même distance de l'axe imaginaire (elle est stable par les isométries $z \mapsto \lambda z$, $\lambda > 0$, qui préservent l'axe), sans être une droite hyperbolique.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $\mathbb{H}$, on pose $A = i$ et $B = 1 + 2i$.

1. Déterminer la droite hyperbolique $(AB)$ et ses extrémités.
2. Calculer $d(A, B)$ par la formule, puis retrouver le résultat en envoyant $(AB)$ sur l'axe imaginaire.
3. Calculer les angles et l'aire du triangle hyperbolique de sommets $A$, $B$ et $\infty$.`,
      solution: String.raw`**1.** Les parties réelles diffèrent : $(AB)$ est un demi-cercle de centre réel
$$c = \frac{|B|^2 - |A|^2}{2(1 - 0)} = \frac{5 - 1}{2} = 2, \qquad r^2 = |A - 2|^2 = 4 + 1 = 5.$$
On vérifie $|B - 2|^2 = 1 + 4 = 5$. Donc $(AB) = \{z \in \mathbb{H} : |z - 2| = \sqrt{5}\}$, d'extrémités $u = 2 - \sqrt{5}$ et $v = 2 + \sqrt{5}$.

**2.** Par la formule, $|A - B|^2 = |1 + i|^2 = 2$ et $\operatorname{Im} A \, \operatorname{Im} B = 2$, donc
$$\cosh d(A, B) = 1 + \frac{2}{4} = \frac{3}{2}, \qquad d(A, B) = \ln\Big(\frac{3}{2} + \sqrt{\frac{9}{4} - 1}\Big) = \ln \frac{3 + \sqrt{5}}{2}.$$

Vérification : $h(z) = \dfrac{z - u}{v - z}$ est une isométrie de $\mathbb{H}$ (déterminant $v - u = 2\sqrt{5} > 0$) qui envoie $(AB)$ sur l'axe imaginaire. Comme $uv = -1$,
$$h(A) = \frac{(i - u)(v + i)}{v^2 + 1} = \frac{-(1 + uv) + i(v - u)}{v^2 + 1} = \frac{2\sqrt{5}\, i}{10 + 4\sqrt{5}} = \frac{i}{\sqrt{5} + 2} = (\sqrt{5} - 2)\, i.$$
De même, avec $1 - u = \sqrt{5} - 1$ et $v - 1 = \sqrt{5} + 1$,
$$h(B) = \frac{(\sqrt{5} - 1 + 2i)(\sqrt{5} + 1 + 2i)}{(\sqrt{5} + 1)^2 + 4} = \frac{(4 - 4) + 4\sqrt{5}\, i}{10 + 2\sqrt{5}} = \frac{2i}{\sqrt{5} + 1} = \frac{\sqrt{5} - 1}{2}\, i.$$
Les deux images sont bien sur l'axe imaginaire, et
$$d(A, B) = d(h(A), h(B)) = \ln \frac{\sqrt{5} - 1}{2(\sqrt{5} - 2)} = \ln \frac{(\sqrt{5} - 1)(\sqrt{5} + 2)}{2} = \ln \frac{3 + \sqrt{5}}{2}.$$

**3.** Les côtés du triangle sont la verticale $x = 0$ au-dessus de $A$, la verticale $x = 1$ au-dessus de $B$, et l'arc $AB$ du demi-cercle ; le triangle est la région située au-dessus de cet arc, entre les deux verticales. L'angle en $\infty$ est nul.

En $A$ : le rayon est $A - 2 = (-2, 1)$, donc la tangente à l'arc dirigée vers $B$ est $\frac{1}{\sqrt{5}}(1, 2)$. Avec la verticale montante $(0, 1)$ : $\cos \alpha = \frac{2}{\sqrt{5}}$, soit $\alpha = \arctan \frac{1}{2}$.

En $B$ : le rayon est $B - 2 = (-1, 2)$, donc la tangente à l'arc dirigée vers $A$ est $\frac{1}{\sqrt{5}}(-2, -1)$. Avec $(0, 1)$ : $\cos \beta = -\frac{1}{\sqrt{5}}$, soit $\beta = \pi - \arctan 2$ (angle obtus).

Par Gauss-Bonnet,
$$\mathcal{A} = \pi - \alpha - \beta - 0 = \arctan 2 - \arctan \frac{1}{2} = \arctan \frac{2 - \frac{1}{2}}{1 + 2 \cdot \frac{1}{2}} = \arctan \frac{3}{4} \approx 0{,}644.$$

Contrôle par le calcul direct :
$$\mathcal{A} = \int_0^1 \int_{\sqrt{5 - (x - 2)^2}}^{+\infty} \frac{dy}{y^2} \, dx = \int_0^1 \frac{dx}{\sqrt{5 - (x - 2)^2}} = \Big[\arcsin \frac{x - 2}{\sqrt{5}}\Big]_0^1 = \arcsin \frac{2}{\sqrt{5}} - \arcsin \frac{1}{\sqrt{5}},$$
qui vaut bien $\arctan 2 - \arctan \frac{1}{2}$.`,
    },
  },
};

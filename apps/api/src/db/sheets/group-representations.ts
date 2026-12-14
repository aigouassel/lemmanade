import type { HandwrittenSheet } from "./define.ts";

export const GROUP_REPRESENTATIONS_COURSE: HandwrittenSheet = {
  notion: "group-representations",
  kind: "course",
  content: {
    intro: String.raw`Représenter un groupe fini, c'est le faire agir linéairement sur un espace vectoriel complexe : on étudie alors le groupe avec les outils de l'algèbre linéaire. Toute représentation se découpe en briques irréductibles, et une simple fonction numérique, le caractère, suffit à les reconnaître et à les compter.`,
    definitions: [
      {
        term: "Représentation linéaire, morphisme de représentations",
        statement: String.raw`Dans toute la fiche, $G$ est un groupe **fini** et les espaces vectoriels sont **complexes de dimension finie**. Une **représentation** de $G$ est un couple $(V, \rho)$ où $\rho : G \to \mathrm{GL}(V)$ est un morphisme de groupes ; $\dim V$ est son **degré**. Un **morphisme** de $(V, \rho_V)$ vers $(W, \rho_W)$ est une application linéaire $f : V \to W$ telle que $f \circ \rho_V(g) = \rho_W(g) \circ f$ pour tout $g \in G$ ; on note $\mathrm{Hom}_G(V, W)$ leur espace. Deux représentations sont **isomorphes** s'il existe un tel morphisme bijectif.`,
      },
      {
        term: "Sous-représentation, représentation irréductible",
        statement: String.raw`Une **sous-représentation** de $(V, \rho)$ est un sous-espace $W \subset V$ stable par tous les $\rho(g)$. La représentation $V$ est **irréductible** si $V \neq \{0\}$ et si ses seules sous-représentations sont $\{0\}$ et $V$. Toute représentation de degré $1$ est irréductible.`,
      },
      {
        term: "Caractère",
        statement: String.raw`Le **caractère** de $(V, \rho)$ est la fonction $\chi_V : G \to \mathbb{C}$, $g \mapsto \mathrm{tr}(\rho(g))$. Comme $\rho(g)^{|G|} = \mathrm{id}_V$, chaque $\rho(g)$ est diagonalisable et ses valeurs propres sont des racines de l'unité ; il en résulte
$$\chi_V(e) = \dim V, \qquad \chi_V(g^{-1}) = \overline{\chi_V(g)}, \qquad \chi_V(hgh^{-1}) = \chi_V(g), \qquad \chi_{V \oplus W} = \chi_V + \chi_W.$$
Un caractère est dit **irréductible** si c'est celui d'une représentation irréductible.`,
      },
      {
        term: "Fonctions centrales, produit hermitien",
        statement: String.raw`Une fonction $\varphi : G \to \mathbb{C}$ est **centrale** si elle est constante sur chaque classe de conjugaison. L'espace des fonctions centrales, dont la dimension est le nombre de classes de conjugaison de $G$, est muni du produit hermitien
$$\langle \varphi, \psi \rangle = \frac{1}{|G|} \sum_{g \in G} \varphi(g)\, \overline{\psi(g)}.$$`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Maschke",
        statement: String.raw`Toute sous-représentation $W$ d'une représentation $V$ de $G$ admet un supplémentaire stable par $G$. Par conséquent, toute représentation de $G$ est somme directe de représentations irréductibles.`,
        proofIdea: String.raw`On part d'un produit hermitien quelconque $(\cdot \mid \cdot)$ sur $V$ et on le moyenne : $(x \mid y)_G = \frac{1}{|G|} \sum_{g \in G} (\rho(g)x \mid \rho(g)y)$ est encore un produit hermitien, pour lequel chaque $\rho(g)$ est unitaire. L'orthogonal de $W$ pour ce produit est alors un supplémentaire stable. La décomposition en irréductibles s'obtient par récurrence sur la dimension.`,
      },
      {
        name: "Lemme de Schur",
        statement: String.raw`Soit $f : V \to W$ un morphisme entre deux représentations **irréductibles** de $G$. Alors $f$ est nul ou est un isomorphisme. Si de plus $V = W$, alors $f$ est une homothétie.`,
        proofIdea: String.raw`$\ker f$ et $\mathrm{Im} f$ sont des sous-représentations : par irréductibilité, $\ker f$ vaut $\{0\}$ ou $V$, et $\mathrm{Im} f$ vaut $\{0\}$ ou $W$. Si $V = W$, $f$ admet une valeur propre $\lambda$ (le corps est $\mathbb{C}$) ; $f - \lambda\, \mathrm{id}_V$ est un morphisme non injectif, donc nul.`,
      },
      {
        name: "Orthogonalité des caractères",
        statement: String.raw`Pour deux représentations $V$ et $W$ de $G$, $\langle \chi_W, \chi_V \rangle = \dim \mathrm{Hom}_G(V, W)$. En particulier, si $V$ et $W$ sont irréductibles, $\langle \chi_V, \chi_W \rangle$ vaut $1$ si $V \simeq W$ et $0$ sinon : les caractères irréductibles forment une famille orthonormée.

Conséquences : si $V \simeq \bigoplus_i V_i^{m_i}$ avec les $V_i$ irréductibles deux à deux non isomorphes, alors $m_i = \langle \chi_V, \chi_{V_i} \rangle$ et $\langle \chi_V, \chi_V \rangle = \sum_i m_i^2$. Deux représentations sont isomorphes si et seulement si elles ont le même caractère, et $V$ est irréductible si et seulement si $\langle \chi_V, \chi_V \rangle = 1$.`,
        proofIdea: String.raw`Pour toute représentation $(E, \rho)$, $p = \frac{1}{|G|} \sum_{g} \rho(g)$ est un projecteur sur l'espace $E^G$ des vecteurs fixes, donc $\dim E^G = \mathrm{tr}(p) = \frac{1}{|G|} \sum_g \chi_E(g)$. On l'applique à $E = \mathcal{L}(V, W)$, où $g$ agit par $u \mapsto \rho_W(g) \circ u \circ \rho_V(g)^{-1}$ : son caractère est $\overline{\chi_V}\, \chi_W$ et ses vecteurs fixes sont exactement les morphismes de $V$ vers $W$. Le lemme de Schur donne ensuite $\dim \mathrm{Hom}_G(V, W) \in \{0, 1\}$ pour des irréductibles.`,
      },
      {
        name: "Nombre et degrés des représentations irréductibles",
        statement: String.raw`À isomorphisme près, $G$ a exactement autant de représentations irréductibles $V_1, \dots, V_r$ que de classes de conjugaison, et leurs caractères $\chi_1, \dots, \chi_r$ forment une base orthonormée de l'espace des fonctions centrales. Leurs degrés $n_i = \dim V_i$ vérifient
$$\sum_{i=1}^{r} n_i^2 = |G|.$$`,
        proofIdea: String.raw`La représentation régulière (sur $\mathbb{C}^G$, de base $(e_g)$, avec $h \cdot e_g = e_{hg}$) a pour caractère $|G|$ en $e$ et $0$ ailleurs : $V_i$ y apparaît donc $\langle \chi_{\mathrm{reg}}, \chi_i \rangle = n_i$ fois, et l'égalité des dimensions donne $\sum n_i^2 = |G|$. Si $f$ est centrale et orthogonale à tous les $\chi_i$, l'endomorphisme $\sum_g \overline{f(g)}\, \rho(g)$ est un morphisme de trace nulle sur chaque irréductible, donc nul par Schur, donc nul sur la représentation régulière ; appliqué à $e_e$, cela donne $f = 0$.`,
      },
      {
        name: "Orthogonalité des colonnes",
        statement: String.raw`Pour $g, h \in G$, en notant $c(g)$ la classe de conjugaison de $g$ :
$$\sum_{i=1}^{r} \chi_i(g)\, \overline{\chi_i(h)} = \begin{cases} \dfrac{|G|}{|c(g)|} & \text{si } h \in c(g), \\ 0 & \text{sinon.} \end{cases}$$
En particulier, pour $h = e$ : $\sum_i n_i\, \chi_i(g) = 0$ pour tout $g \neq e$.`,
        proofIdea: String.raw`Notons $c_1, \dots, c_r$ les classes de conjugaison. L'orthonormalité des $\chi_i$ dit que la matrice carrée de coefficients $\sqrt{|c_j| / |G|}\ \chi_i(c_j)$ a ses lignes orthonormées : elle est unitaire, donc ses colonnes sont orthonormées aussi, ce qui est la formule.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Groupes abéliens : toutes les représentations irréductibles sont de degré $1$. Pour $G = \mathbb{Z}/n\mathbb{Z}$, ce sont les $n$ caractères $\chi_k(\bar{m}) = e^{2i\pi km/n}$, $0 \le k \le n - 1$.`,
        explanation: String.raw`Si $G$ est abélien, chaque $\rho(g)$ commute avec tous les $\rho(h)$ : c'est un morphisme de $V$ dans $V$, donc une homothétie si $V$ est irréductible (Schur). Toute droite est alors stable, d'où $\dim V = 1$. Pour $\mathbb{Z}/n\mathbb{Z}$, un morphisme vers $\mathbb{C}^*$ est déterminé par l'image de $\bar{1}$, qui est une racine $n$-ième de l'unité ; on retrouve $n = \sum n_i^2$ avec $n$ classes de conjugaison.`,
      },
      {
        statement: String.raw`Table des caractères de $\mathfrak{S}_3$ (classes : l'identité, les $3$ transpositions, les $2$ cycles d'ordre $3$) :
$$\begin{array}{c|ccc} & e & (1\,2) & (1\,2\,3) \\ \hline \mathbf{1} & 1 & 1 & 1 \\ \varepsilon & 1 & -1 & 1 \\ \chi_2 & 2 & 0 & -1 \end{array}$$`,
        explanation: String.raw`Trois classes, donc trois irréductibles, de degrés vérifiant $1 + 1 + n^2 = 6$ : la triviale, la signature $\varepsilon$ et une représentation de degré $2$. Celle-ci est le plan $\{x_1 + x_2 + x_3 = 0\}$ de $\mathbb{C}^3$, où $\mathfrak{S}_3$ permute les coordonnées : le caractère de $\mathbb{C}^3$ compte les points fixes, soit $(3, 1, 0)$, et on retire le caractère trivial de la droite $\mathbb{C}(1, 1, 1)$. On vérifie $\langle \chi_2, \chi_2 \rangle = \frac{1}{6}(1 \cdot 4 + 3 \cdot 0 + 2 \cdot 1) = 1$.`,
      },
      {
        statement: String.raw`Maschke est faux pour un groupe infini : $\rho : \mathbb{Z} \to \mathrm{GL}_2(\mathbb{C})$, $n \mapsto \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$.`,
        explanation: String.raw`La droite $\mathbb{C} e_1$ est stable. Un supplémentaire stable serait une droite propre de $\rho(1)$ distincte de $\mathbb{C} e_1$, et $\rho(1)$ serait diagonalisable ; or sa seule valeur propre est $1$ et $\rho(1) \neq I_2$. La moyenne sur le groupe, au cœur de la preuve, n'a plus de sens.`,
      },
      {
        statement: String.raw`La conclusion « homothétie » du lemme de Schur est fausse sur $\mathbb{R}$ : $\mathbb{Z}/4\mathbb{Z}$ agissant sur $\mathbb{R}^2$ par les rotations d'angle $k\pi/2$.`,
        explanation: String.raw`Cette représentation réelle est irréductible : la rotation $R$ d'angle $\pi/2$ n'a pas de valeur propre réelle, donc aucune droite n'est stable. Pourtant $R$ commute à l'action du groupe sans être une homothétie. Sur $\mathbb{C}$, la même matrice est diagonalisable, de valeurs propres $i$ et $-i$, et la représentation se scinde en deux droites stables.`,
      },
    ],
  },
};

export const GROUP_REPRESENTATIONS_METHOD: HandwrittenSheet = {
  notion: "group-representations",
  kind: "method",
  content: {
    goal: String.raw`Dresser la table des caractères d'un groupe fini, puis s'en servir pour décomposer une représentation donnée en somme d'irréductibles ou pour décider si elle est irréductible.`,
    whenToUse: String.raw`L'énoncé demande la table des caractères d'un petit groupe ($\mathfrak{S}_3$, $\mathfrak{S}_4$, $\mathfrak{A}_4$, $D_4$, $Q_8$…), les multiplicités des irréductibles dans une représentation (de permutation, produit, régulière), ou de montrer que deux représentations sont isomorphes : tout se lit sur les caractères.`,
    steps: [
      {
        title: "Lister les classes de conjugaison et leurs cardinaux",
        detail: String.raw`Leur nombre $r$ est le nombre de représentations irréductibles : la table est carrée, de taille $r$. Vérifier que les cardinaux ont pour somme $|G|$ ; ils servent de poids dans tous les produits hermitiens.`,
      },
      {
        title: "Trouver les caractères de degré 1 et les degrés",
        detail: String.raw`Les caractères de degré $1$ sont les morphismes $G \to \mathbb{C}^*$ : toujours le caractère trivial, la signature pour un groupe de permutations, plus généralement ceux qui proviennent d'un quotient abélien de $G$. Les degrés restants sont ensuite contraints par $\sum n_i^2 = |G|$.`,
      },
      {
        title: "Construire des caractères à partir de représentations concrètes",
        detail: String.raw`Si $G$ agit sur un ensemble fini $X$, le caractère de la représentation de permutation $\mathbb{C}^X$ est $g \mapsto |\mathrm{Fix}(g)|$ ; elle contient la triviale (droite des vecteurs constants), que l'on retire. Le produit d'un caractère irréductible par un caractère de degré $1$ est encore irréductible. Tester chaque candidat : $\chi$ est irréductible si et seulement si $\langle \chi, \chi \rangle = 1$.`,
      },
      {
        title: "Compléter par orthogonalité",
        detail: String.raw`La dernière ligne se déduit des autres par la relation $\sum_i n_i\, \chi_i(g) = 0$ pour $g \neq e$ (orthogonalité de chaque colonne avec celle de $e$). Contrôler le résultat avec $\langle \chi, \chi \rangle = 1$.`,
      },
      {
        title: "Décomposer une représentation",
        detail: String.raw`Calculer son caractère $\chi$ classe par classe, puis les multiplicités $m_i = \langle \chi, \chi_i \rangle$, qui sont des entiers naturels. Vérifier que $\sum_i m_i n_i = \chi(e)$ et que $\sum_i m_i^2 = \langle \chi, \chi \rangle$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier le cardinal des classes dans le produit hermitien, en sommant sur les colonnes de la table au lieu de sommer sur le groupe.",
        counterexample: String.raw`Pour le caractère $\chi_2 = (2, 0, -1)$ de $\mathfrak{S}_3$, la somme naïve $4 + 0 + 1 = 5$ n'est pas un multiple de $6$. Le bon calcul est $\frac{1}{6}(1 \cdot 4 + 3 \cdot 0 + 2 \cdot 1) = 1$.`,
      },
      {
        statement: "Oublier la conjugaison complexe quand les caractères ne sont pas réels.",
        counterexample: String.raw`Pour $G = \mathbb{Z}/3\mathbb{Z}$ et $\chi(\bar{m}) = j^m$ avec $j = e^{2i\pi/3}$ : $\frac{1}{3} \sum_g \chi(g)^2 = \frac{1}{3}(1 + j^2 + j) = 0$, alors que $\langle \chi, \chi \rangle = \frac{1}{3}(1 + 1 + 1) = 1$.`,
      },
      {
        statement: String.raw`Traiter un caractère de degré $\ge 2$ comme un morphisme : seuls les caractères de degré $1$ sont multiplicatifs.`,
        counterexample: String.raw`Dans $\mathfrak{S}_3$, avec $\tau = (1\,2)$ : $\chi_2(\tau) = 0$ mais $\chi_2(\tau^2) = \chi_2(e) = 2 \neq \chi_2(\tau)^2$.`,
      },
      {
        statement: "Croire qu'une représentation de permutation est irréductible parce que l'action est transitive.",
        counterexample: String.raw`$\mathfrak{S}_3$ agit transitivement sur $\{1, 2, 3\}$, mais le caractère $\chi = (3, 1, 0)$ de $\mathbb{C}^3$ vérifie $\langle \chi, \chi \rangle = \frac{1}{6}(9 + 3 \cdot 1 + 0) = 2$ : la droite $\mathbb{C}(1, 1, 1)$ est stable. Une représentation de permutation sur au moins deux points n'est jamais irréductible.`,
      },
    ],
    workedExample: {
      statement: String.raw`**1.** Dresser la table des caractères de $\mathfrak{S}_4$.

**2.** $\mathfrak{S}_4$ agit sur l'ensemble $X$ des $6$ parties à deux éléments de $\{1, 2, 3, 4\}$. Décomposer en irréductibles la représentation de permutation $\mathbb{C}^X$.`,
      solution: String.raw`**1. Classes.** Les classes de conjugaison de $\mathfrak{S}_4$ sont données par le type de décomposition en cycles : $e$ ($1$ élément), les transpositions ($6$), les doubles transpositions ($3$), les $3$-cycles ($8$), les $4$-cycles ($6$). On a bien $1 + 6 + 3 + 8 + 6 = 24$ : il y a $5$ caractères irréductibles.

**Degré 1.** Un morphisme $\mathfrak{S}_4 \to \mathbb{C}^*$ prend la même valeur sur toutes les transpositions (elles sont conjuguées et $\mathbb{C}^*$ est abélien), valeur de carré $1$, et les transpositions engendrent $\mathfrak{S}_4$ : il n'y a que le caractère trivial $\mathbf{1}$ et la signature $\varepsilon$.

**Degrés.** Les trois autres degrés $a, b, c \ge 2$ vérifient $a^2 + b^2 + c^2 = 24 - 2 = 22$. Chacun vaut au plus $4$ ; si l'un valait $4$, les deux autres auraient $6$ pour somme de carrés, impossible avec des carrés parmi $4, 9, 16$. Donc $a, b, c \in \{2, 3\}$ et la seule possibilité est $4 + 9 + 9$ : les degrés sont $2, 3, 3$.

**Degré 3.** $\mathfrak{S}_4$ permute les coordonnées de $\mathbb{C}^4$ ; le caractère compte les points fixes : $(4, 2, 0, 1, 0)$ sur les cinq classes. La droite $\mathbb{C}(1, 1, 1, 1)$ porte la représentation triviale et l'hyperplan $H = \{x_1 + x_2 + x_3 + x_4 = 0\}$ en est un supplémentaire stable, de caractère $\chi_3 = (3, 1, -1, 0, -1)$. Or
$$\langle \chi_3, \chi_3 \rangle = \frac{1}{24}\big(1 \cdot 9 + 6 \cdot 1 + 3 \cdot 1 + 8 \cdot 0 + 6 \cdot 1\big) = 1,$$
donc $H$ est irréductible. Le produit $\varepsilon \chi_3 = (3, -1, -1, 0, 1)$ est le caractère de la représentation $g \mapsto \varepsilon(g) \rho_H(g)$ ; il a la même norme $1$ puisque $|\varepsilon| = 1$, et il est distinct de $\chi_3$ : c'est le second caractère irréductible de degré $3$.

**Degré 2.** Le dernier caractère $\theta$ s'obtient par $\sum_i n_i\, \chi_i(g) = 0$ pour $g \neq e$, soit $1 + \varepsilon(g) + 3\chi_3(g) + 3\varepsilon(g)\chi_3(g) + 2\theta(g) = 0$ :

- transposition : $1 - 1 + 3 - 3 + 2\theta = 0$, d'où $\theta = 0$ ;
- double transposition : $1 + 1 - 3 - 3 + 2\theta = 0$, d'où $\theta = 2$ ;
- $3$-cycle : $1 + 1 + 0 + 0 + 2\theta = 0$, d'où $\theta = -1$ ;
- $4$-cycle : $1 - 1 - 3 + 3 + 2\theta = 0$, d'où $\theta = 0$.

Contrôle : $\langle \theta, \theta \rangle = \frac{1}{24}(1 \cdot 4 + 6 \cdot 0 + 3 \cdot 4 + 8 \cdot 1 + 6 \cdot 0) = 1$. D'où la table :
$$\begin{array}{c|ccccc} & e & (1\,2) & (1\,2)(3\,4) & (1\,2\,3) & (1\,2\,3\,4) \\ \text{cardinal} & 1 & 6 & 3 & 8 & 6 \\ \hline \mathbf{1} & 1 & 1 & 1 & 1 & 1 \\ \varepsilon & 1 & -1 & 1 & 1 & -1 \\ \theta & 2 & 0 & 2 & -1 & 0 \\ \chi_3 & 3 & 1 & -1 & 0 & -1 \\ \varepsilon\chi_3 & 3 & -1 & -1 & 0 & 1 \end{array}$$

**2.** Le caractère $\pi$ de $\mathbb{C}^X$ compte les paires $\{a, b\}$ globalement stables par $g$. Pour $e$ : $6$. Pour $(1\,2)$ : $\{1, 2\}$ et $\{3, 4\}$, soit $2$. Pour $(1\,2)(3\,4)$ : $\{1, 2\}$ et $\{3, 4\}$, soit $2$. Un $3$-cycle ou un $4$-cycle ne stabilise aucune paire, car une paire stable est une réunion d'orbites de $g$, et les orbites sont alors de cardinaux $3, 1$ ou $4$. Donc $\pi = (6, 2, 2, 0, 0)$, et
$$\begin{aligned} \langle \pi, \mathbf{1} \rangle &= \tfrac{1}{24}(6 + 6 \cdot 2 + 3 \cdot 2) = 1, \\ \langle \pi, \varepsilon \rangle &= \tfrac{1}{24}(6 - 6 \cdot 2 + 3 \cdot 2) = 0, \\ \langle \pi, \theta \rangle &= \tfrac{1}{24}(6 \cdot 2 + 0 + 3 \cdot 2 \cdot 2) = 1, \\ \langle \pi, \chi_3 \rangle &= \tfrac{1}{24}(6 \cdot 3 + 6 \cdot 2 \cdot 1 - 3 \cdot 2 \cdot 1) = 1, \\ \langle \pi, \varepsilon\chi_3 \rangle &= \tfrac{1}{24}(6 \cdot 3 - 6 \cdot 2 \cdot 1 - 3 \cdot 2 \cdot 1) = 0. \end{aligned}$$

Ainsi $\pi = \mathbf{1} + \theta + \chi_3$ : $\mathbb{C}^X$ est somme directe de la représentation triviale, de l'irréductible de degré $2$ et de l'irréductible $H$ de degré $3$, chacune avec multiplicité $1$. Contrôles : $1 + 2 + 3 = 6 = \pi(e)$ et $\langle \pi, \pi \rangle = \frac{1}{24}(36 + 6 \cdot 4 + 3 \cdot 4) = 3 = 1^2 + 1^2 + 1^2$.`,
    },
  },
};

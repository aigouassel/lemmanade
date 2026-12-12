import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const SUBMANIFOLDS_COURSE: HandwrittenSheet = {
  notion: "submanifolds",
  kind: "course",
  content: {
    intro: r`Une sous-variété de $\mathbb{R}^n$ est une partie qui ressemble localement, à un difféomorphisme près, à un sous-espace vectoriel : courbes et surfaces régulières, sphères, groupes de matrices. En chaque point, elle a un espace tangent, sur lequel se transposent les outils du calcul différentiel.`,
    definitions: [
      {
        term: "Sous-variété",
        statement: r`Soit $1 \le k \le \infty$ et $0 \le d \le n$. Une partie $M \subset \mathbb{R}^n$ est une **sous-variété de classe $C^k$ et de dimension $d$** si, pour tout $a \in M$, il existe un ouvert $U \ni a$ de $\mathbb{R}^n$, un ouvert $V \ni 0$ de $\mathbb{R}^n$ et un $C^k$-difféomorphisme $\Phi : U \to V$ tels que $\Phi(a) = 0$ et
$$\Phi(U \cap M) = V \cap \big(\mathbb{R}^d \times \{0\}\big).$$`,
      },
      {
        term: "Espace tangent",
        statement: r`Pour $a \in M$, l'**espace tangent** $T_a M$ est l'ensemble des vecteurs $\gamma'(0)$, où $\gamma : ]-\varepsilon, \varepsilon[ \to \mathbb{R}^n$ est une courbe de classe $C^1$ à valeurs dans $M$ avec $\gamma(0) = a$. Si $M$ est une sous-variété de dimension $d$, c'est un sous-espace vectoriel de dimension $d$.`,
      },
      {
        term: "Submersion, valeur régulière",
        statement: r`$g : U \to \mathbb{R}^p$, de classe $C^1$, est une **submersion** en $x$ si $Dg(x)$ est surjective (de rang $p$). Un point $c \in \mathbb{R}^p$ est une **valeur régulière** de $g$ si $g$ est une submersion en tout point de $g^{-1}(c)$.`,
      },
    ],
    theorems: [
      {
        name: "Caractérisations équivalentes",
        statement: r`$M \subset \mathbb{R}^n$ est une sous-variété $C^k$ de dimension $d$ si et seulement si, au voisinage de chacun de ses points $a$, l'une des descriptions suivantes vaut (et alors toutes) :
- **équation** : il existe un ouvert $U \ni a$ et une submersion $g : U \to \mathbb{R}^{n - d}$ de classe $C^k$ avec $U \cap M = g^{-1}(0)$ ;
- **graphe** : quitte à permuter les coordonnées, $U \cap M$ est le graphe d'une fonction $C^k$ de $d$ variables, définie sur un ouvert de $\mathbb{R}^d$ ;
- **paramétrage** : il existe un ouvert $\Omega$ de $\mathbb{R}^d$ et $\psi : \Omega \to \mathbb{R}^n$ de classe $C^k$, immersion (de différentielle injective) et homéomorphisme de $\Omega$ sur $U \cap M$.`,
        proofIdea: r`Les passages se font par le théorème des fonctions implicites (équation $\Rightarrow$ graphe) et par le théorème d'inversion locale (graphe ou paramétrage $\Rightarrow$ difféomorphisme redresseur).`,
      },
      {
        name: "Théorème de la valeur régulière",
        statement: r`Soit $U$ un ouvert de $\mathbb{R}^n$, $g : U \to \mathbb{R}^p$ de classe $C^k$ et $c$ une valeur régulière de $g$, avec $M = g^{-1}(c)$ non vide. Alors $M$ est une sous-variété de classe $C^k$ et de dimension $n - p$, et pour tout $x \in M$ :
$$T_x M = \ker Dg(x).$$`,
        proofIdea: r`C'est la caractérisation par équation, appliquée à $g - c$. L'inclusion $T_x M \subset \ker Dg(x)$ vient de la dérivation de $g(\gamma(t)) = c$ ; l'égalité, de l'égalité des dimensions.`,
      },
    ],
    examples: [
      {
        statement: r`La sphère $S^{n-1} = \{ x \in \mathbb{R}^n : \|x\|^2 = 1 \}$.`,
        explanation: r`$g(x) = \|x\|^2$ a pour différentielle $Dg(x)\, h = 2\langle x, h \rangle$, non nulle dès que $x \neq 0$, donc surjective sur $\mathbb{R}$ en tout point de la sphère. $S^{n-1}$ est une sous-variété de dimension $n - 1$, et $T_x S^{n-1} = x^\perp$.`,
      },
      {
        statement: r`Le groupe orthogonal $O_n(\mathbb{R})$.`,
        explanation: r`$g(M) = M^T M$, de $\mathcal{M}_n(\mathbb{R})$ dans l'espace $\mathcal{S}_n(\mathbb{R})$ des matrices symétriques, de dimension $\frac{n(n+1)}{2}$. $Dg(M)\, H = M^T H + H^T M$ ; pour $M \in O_n(\mathbb{R})$ et $S$ symétrique, $H = \frac{1}{2} M S$ donne $Dg(M)\, H = S$ : $I_n$ est valeur régulière. $O_n(\mathbb{R})$ est une sous-variété de dimension $n^2 - \frac{n(n+1)}{2} = \frac{n(n-1)}{2}$, et $T_{I_n} O_n(\mathbb{R})$ est l'espace des matrices antisymétriques.`,
      },
      {
        statement: r`Le cône $C = \{ (x, y, z) : x^2 + y^2 = z^2 \}$ n'est pas une sous-variété.`,
        explanation: r`Hors de l'origine, c'en est une, de dimension $2$. En $0$ : si $C$ était une sous-variété de dimension $d$ au voisinage de $0$, chaque droite du cône passant par $0$ fournirait une courbe $t \mapsto tv$ dans $C$, donc $v \in T_0 C$. Ces vecteurs, comme $(1, 0, 1)$, $(0, 1, 1)$ et $(1, 0, -1)$, engendrent $\mathbb{R}^3$ : on aurait $d = 3$, et $C$ contiendrait un voisinage de $0$, ce qui est faux.`,
      },
    ],
  },
};

export const SUBMANIFOLDS_METHOD: HandwrittenSheet = {
  notion: "submanifolds",
  kind: "method",
  content: {
    goal: r`Montrer qu'une partie $M \subset \mathbb{R}^n$ (ou d'un espace de matrices) est une sous-variété, donner sa dimension et son espace tangent, ou montrer qu'elle n'en est pas une.`,
    whenToUse: r`$M$ est définie par des équations ($\det A = 1$, $A^T A = I_n$, $x^2 + y^2 - z^2 = c$…), ou par un paramétrage ; on veut ensuite appliquer les multiplicateurs de Lagrange sur $M$, ou décrire $T_a M$.`,
    steps: [
      {
        title: "Écrire M comme ensemble de niveau",
        detail: r`Trouver $g : U \to \mathbb{R}^p$ de classe $C^k$ sur un ouvert $U$ contenant $M$, et $c$, tels que $M = g^{-1}(c)$. Choisir l'espace d'arrivée au plus juste : pour $A^T A = I_n$, l'arrivée est l'espace des matrices **symétriques**, pas $\mathcal{M}_n(\mathbb{R})$.`,
      },
      {
        title: "Calculer la différentielle",
        detail: r`Calculer $Dg(x)\, h$, en développant $g(x + h)$ au premier ordre en $h$ si $g$ est une fonction de matrices.`,
      },
      {
        title: "Montrer la surjectivité en tout point de M",
        detail: r`Pour $p = 1$, il suffit que $Dg(x) \neq 0$, c'est-à-dire $\nabla g(x) \neq 0$, ou de trouver un $h$ avec $Dg(x)\, h \neq 0$. En général, exhiber un antécédent de tout vecteur de l'espace d'arrivée. La vérification se fait en **chaque** point de $M$.`,
      },
      {
        title: "Conclure",
        detail: r`$M$ est une sous-variété de dimension $n - p$ et $T_x M = \ker Dg(x)$. Pour réfuter : trouver un point où les vecteurs tangents à des courbes tracées sur $M$ engendrent un espace trop grand (un cône), ou où $M$ ne ressemble pas topologiquement à un ouvert de $\mathbb{R}^d$ (un croisement).`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire qu'une différentielle non surjective en un point prouve que M n'est pas une sous-variété : seul le théorème ne s'applique plus.",
        counterexample: r`$g(x, y) = y^2$ a une différentielle nulle en tout point de $g^{-1}(0)$, qui est pourtant la droite $y = 0$, une sous-variété de dimension $1$ (décrite aussi par l'équation $y = 0$).`,
      },
      {
        statement: "Vérifier la surjectivité en un seul point, ou en des points hors de M.",
      },
      {
        statement: "Oublier, pour un paramétrage, la condition d'homéomorphisme : une immersion injective ne suffit pas.",
        counterexample: r`$\psi(t) = (\sin 2t, \sin t)$ sur $]-\pi, \pi[$ est une immersion injective, mais son image, un « huit », passe deux fois au voisinage de l'origine (pour $t$ proche de $0$ et pour $t$ proche de $\pm\pi$) : ce n'est pas une sous-variété en $(0, 0)$.`,
      },
    ],
    workedExample: {
      statement: r`Montrer que $SL_n(\mathbb{R}) = \{ A \in \mathcal{M}_n(\mathbb{R}) : \det A = 1 \}$ est une sous-variété de $\mathcal{M}_n(\mathbb{R})$, donner sa dimension et son espace tangent en $I_n$.`,
      solution: r`Posons $g = \det : \mathcal{M}_n(\mathbb{R}) \to \mathbb{R}$, polynomiale donc $C^\infty$, et $SL_n(\mathbb{R}) = g^{-1}(1)$. Sa différentielle est $D\det(A)\, H = \operatorname{tr}\big(\operatorname{com}(A)^T H\big)$, qui vaut $\operatorname{tr}(A^{-1} H)$ quand $\det A = 1$, car alors $\operatorname{com}(A)^T = A^{-1}$.

Pour $A \in SL_n(\mathbb{R})$, prendre $H = A$ donne $D\det(A)\, A = \operatorname{tr}(I_n) = n \neq 0$ : la forme linéaire $D\det(A)$ est non nulle, donc surjective sur $\mathbb{R}$. Ainsi $1$ est valeur régulière de $\det$.

$SL_n(\mathbb{R})$ est donc une sous-variété de dimension $n^2 - 1$, et
$$T_{I_n} SL_n(\mathbb{R}) = \ker D\det(I_n) = \{ H : \operatorname{tr} H = 0 \},$$
l'hyperplan des matrices de trace nulle. Plus généralement, $T_A SL_n(\mathbb{R}) = \{ H : \operatorname{tr}(A^{-1} H) = 0 \}$.`,
    },
  },
};

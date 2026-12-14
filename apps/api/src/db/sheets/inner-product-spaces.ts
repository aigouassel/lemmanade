import type { HandwrittenSheet } from "./define.ts";

export const INNER_PRODUCT_SPACES_COURSE: HandwrittenSheet = {
  notion: "inner-product-spaces",
  kind: "course",
  content: {
    intro: String.raw`Un produit scalaire munit un espace vectoriel réel de longueurs, d'angles droits et de distances : on peut y faire de la géométrie comme dans le plan, y compris dans des espaces de fonctions ou de polynômes. L'inégalité de Cauchy-Schwarz en est l'outil central ; elle fournit d'un seul coup la norme euclidienne et de très nombreuses inégalités sur des sommes et des intégrales.`,
    definitions: [
      {
        term: "Produit scalaire, espace préhilbertien, espace euclidien",
        statement: String.raw`Soit $E$ un $\mathbb{R}$-espace vectoriel. Un **produit scalaire** sur $E$ est une application $\varphi : E \times E \to \mathbb{R}$ qui est :

- **bilinéaire** : linéaire par rapport à chacune de ses deux variables ;
- **symétrique** : $\varphi(x, y) = \varphi(y, x)$ pour tous $x, y$ ;
- **positive** : $\varphi(x, x) \ge 0$ pour tout $x$ ;
- **définie** : $\varphi(x, x) = 0$ entraîne $x = 0$.

On note en général $\langle x, y \rangle$ au lieu de $\varphi(x, y)$. Un espace **préhilbertien réel** est un $\mathbb{R}$-espace vectoriel muni d'un produit scalaire ; un espace **euclidien** est un espace préhilbertien réel de dimension finie.`,
      },
      {
        term: "Norme et distance euclidiennes",
        statement: String.raw`La **norme euclidienne** associée au produit scalaire est $\lVert x \rVert = \sqrt{\langle x, x \rangle}$, et la **distance** entre $x$ et $y$ est $d(x, y) = \lVert x - y \rVert$. Un vecteur est **unitaire** si $\lVert x \rVert = 1$. On a, pour tous $x, y$ :
$$\lVert x + y \rVert^2 = \lVert x \rVert^2 + 2\langle x, y \rangle + \lVert y \rVert^2.$$`,
      },
      {
        term: "Orthogonalité",
        statement: String.raw`Deux vecteurs $x$ et $y$ sont **orthogonaux** si $\langle x, y \rangle = 0$ ; on note $x \perp y$. Une famille est **orthogonale** si ses vecteurs sont deux à deux orthogonaux, **orthonormale** si de plus ils sont tous unitaires. L'**orthogonal** d'une partie $A$ de $E$ est
$$A^\perp = \{x \in E \mid \forall a \in A,\ \langle x, a \rangle = 0\},$$
qui est toujours un sous-espace vectoriel de $E$. Le seul vecteur orthogonal à tous les vecteurs de $E$ est le vecteur nul : $E^\perp = \{0\}$.`,
      },
    ],
    theorems: [
      {
        name: "Inégalité de Cauchy-Schwarz",
        statement: String.raw`Pour tous $x, y \in E$ :
$$\lvert \langle x, y \rangle \rvert \le \lVert x \rVert\, \lVert y \rVert,$$
avec égalité si et seulement si $x$ et $y$ sont colinéaires.`,
        proofIdea: String.raw`Si $y = 0$, les deux membres sont nuls. Sinon, pour tout réel $t$, $\lVert x + ty \rVert^2 = \lVert y \rVert^2 t^2 + 2\langle x, y \rangle\, t + \lVert x \rVert^2 \ge 0$. Ce trinôme du second degré en $t$ garde un signe constant : son discriminant $4\langle x, y \rangle^2 - 4\lVert x \rVert^2 \lVert y \rVert^2$ est négatif ou nul, ce qui est l'inégalité. Il y a égalité si et seulement si le discriminant est nul, c'est-à-dire si le trinôme a une racine $t_0$ : alors $\lVert x + t_0 y \rVert = 0$, donc $x = -t_0 y$.`,
      },
      {
        name: "Inégalité triangulaire",
        statement: String.raw`Pour tous $x, y \in E$ : $\lVert x + y \rVert \le \lVert x \rVert + \lVert y \rVert$, avec égalité si et seulement si $x = 0$ ou $y = \lambda x$ avec $\lambda \ge 0$. Comme de plus $\lVert \lambda x \rVert = \lvert \lambda \rvert\, \lVert x \rVert$ et $\lVert x \rVert = 0 \iff x = 0$, l'application $\lVert \cdot \rVert$ est bien une norme sur $E$.`,
        proofIdea: String.raw`Par Cauchy-Schwarz, $\lVert x + y \rVert^2 = \lVert x \rVert^2 + 2\langle x, y \rangle + \lVert y \rVert^2 \le \lVert x \rVert^2 + 2\lVert x \rVert \lVert y \rVert + \lVert y \rVert^2 = (\lVert x \rVert + \lVert y \rVert)^2$, et on prend la racine carrée. L'égalité a lieu si et seulement si $\langle x, y \rangle = \lVert x \rVert \lVert y \rVert$ : c'est le cas d'égalité de Cauchy-Schwarz, avec en plus un produit scalaire positif.`,
      },
      {
        name: "Pythagore, identités remarquables",
        statement: String.raw`Pour tous $x, y \in E$ :

- **Pythagore** : $x \perp y$ si et seulement si $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$. Pour une famille orthogonale $(x_1, \dots, x_p)$ : $\lVert x_1 + \dots + x_p \rVert^2 = \lVert x_1 \rVert^2 + \dots + \lVert x_p \rVert^2$.
- **Identité du parallélogramme** : $\lVert x + y \rVert^2 + \lVert x - y \rVert^2 = 2\big(\lVert x \rVert^2 + \lVert y \rVert^2\big)$.
- **Identité de polarisation** : $\langle x, y \rangle = \dfrac{1}{2}\big(\lVert x + y \rVert^2 - \lVert x \rVert^2 - \lVert y \rVert^2\big)$ : la norme détermine le produit scalaire.`,
        proofIdea: String.raw`Tout vient du développement $\lVert x \pm y \rVert^2 = \lVert x \rVert^2 \pm 2\langle x, y \rangle + \lVert y \rVert^2$, conséquence de la bilinéarité et de la symétrie. Pour une famille orthogonale, on développe $\langle \sum_i x_i, \sum_j x_j \rangle$ : les termes croisés sont nuls. Attention : pour $p \ge 3$ vecteurs, l'égalité des normes n'entraîne pas l'orthogonalité de la famille.`,
      },
      {
        name: "Familles orthogonales et bases orthonormales",
        statement: String.raw`Une famille orthogonale de vecteurs **non nuls** est libre ; en particulier, une famille orthonormale est libre. Si $E$ est euclidien et si $(e_1, \dots, e_n)$ est une base orthonormale de $E$, alors pour tous $x, y \in E$, de coordonnées $(x_i)$ et $(y_i)$ dans cette base :
$$x = \sum_{i=1}^{n} \langle x, e_i \rangle\, e_i, \qquad \langle x, y \rangle = \sum_{i=1}^{n} x_i y_i, \qquad \lVert x \rVert^2 = \sum_{i=1}^{n} x_i^2.$$
Tout espace euclidien non réduit à $\{0\}$ possède une base orthonormale (voir l'orthonormalisation de Gram-Schmidt).`,
        proofIdea: String.raw`Si $a_1 x_1 + \dots + a_p x_p = 0$, le produit scalaire avec $x_j$ ne laisse qu'un terme : $a_j \lVert x_j \rVert^2 = 0$, donc $a_j = 0$ puisque $x_j \neq 0$. De même, en écrivant $x = \sum_j x_j e_j$ et en prenant le produit scalaire avec $e_i$, on trouve $\langle x, e_i \rangle = x_i$. La formule du produit scalaire s'obtient en développant par bilinéarité, avec $\langle e_i, e_j \rangle = 0$ si $i \neq j$ et $1$ si $i = j$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le produit scalaire canonique de $\mathbb{R}^n$ : $\langle x, y \rangle = x_1 y_1 + \dots + x_n y_n$.`,
        explanation: String.raw`Il est bilinéaire et symétrique, et $\langle x, x \rangle = x_1^2 + \dots + x_n^2$ est positif, nul seulement si tous les $x_i$ sont nuls. La base canonique est orthonormale. L'inégalité de Cauchy-Schwarz s'écrit
$$\Big(\sum_{i=1}^{n} x_i y_i\Big)^2 \le \Big(\sum_{i=1}^{n} x_i^2\Big)\Big(\sum_{i=1}^{n} y_i^2\Big).$$
Avec $y = (1, \dots, 1)$, on obtient $(x_1 + \dots + x_n)^2 \le n\,(x_1^2 + \dots + x_n^2)$.`,
      },
      {
        statement: String.raw`Sur $E = \mathcal{C}([-\pi, \pi], \mathbb{R})$ : $\langle f, g \rangle = \displaystyle\int_{-\pi}^{\pi} f(t)\, g(t)\, \mathrm{d}t$.`,
        explanation: String.raw`La bilinéarité vient de la linéarité de l'intégrale, la symétrie est évidente, et $\langle f, f \rangle = \int_{-\pi}^{\pi} f^2 \ge 0$. Si $\langle f, f \rangle = 0$, la fonction $f^2$ est **continue**, positive et d'intégrale nulle : elle est nulle, donc $f = 0$. $E$ est de dimension infinie : c'est un espace préhilbertien qui n'est pas euclidien. Pour ce produit scalaire, $\cos \perp \sin$, car $\int_{-\pi}^{\pi} \cos t \sin t\, \mathrm{d}t = 0$ (fonction impaire), et $\lVert \cos \rVert^2 = \int_{-\pi}^{\pi} \cos^2 t\, \mathrm{d}t = \pi$.`,
      },
      {
        statement: String.raw`Sur $\mathbb{R}^2$ : $\varphi(x, y) = 2x_1 y_1 + x_1 y_2 + x_2 y_1 + x_2 y_2$.`,
        explanation: String.raw`$\varphi$ est bilinéaire et symétrique, et $\varphi(x, x) = 2x_1^2 + 2x_1 x_2 + x_2^2 = x_1^2 + (x_1 + x_2)^2 \ge 0$, nul seulement si $x_1 = 0$ et $x_1 + x_2 = 0$, c'est-à-dire $x = 0$ : c'est un produit scalaire, différent du produit canonique. Pour lui, les vecteurs $e_1 = (1, 0)$ et $e_2 = (0, 1)$ ne sont pas orthogonaux, car $\varphi(e_1, e_2) = 1$, alors que $e_1$ et $(1, -2)$ le sont : $\varphi\big(e_1, (1, -2)\big) = 2 - 2 = 0$. L'orthogonalité et la norme dépendent du produit scalaire choisi.`,
      },
    ],
  },
};

export const INNER_PRODUCT_SPACES_METHOD: HandwrittenSheet = {
  notion: "inner-product-spaces",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une application $\varphi : E \times E \to \mathbb{R}$ est un produit scalaire, puis en tirer une inégalité par Cauchy-Schwarz, avec son cas d'égalité.`,
    whenToUse: String.raw`L'énoncé propose une formule $\varphi(x, y)$ sur un espace de vecteurs, de polynômes, de fonctions ou de matrices, et demande de « montrer que c'est un produit scalaire ». Ou bien il demande une inégalité où le carré d'une somme ou d'une intégrale de produits est majoré par un produit de sommes ou d'intégrales de carrés : c'est la signature de Cauchy-Schwarz.`,
    steps: [
      {
        title: "Symétrie, puis linéarité à gauche",
        detail: String.raw`Vérifier que $\varphi(x, y)$ est bien défini et réel, puis que $\varphi(y, x) = \varphi(x, y)$. Montrer ensuite la linéarité par rapport à la première variable : $\varphi(x + \lambda x', y) = \varphi(x, y) + \lambda \varphi(x', y)$. La linéarité par rapport à la seconde s'en déduit par symétrie : inutile de la refaire.`,
      },
      {
        title: "Positivité",
        detail: String.raw`Écrire $\varphi(x, x)$ comme une somme de carrés ou comme l'intégrale d'une fonction positive. Pour une forme sur $\mathbb{R}^n$ avec des termes croisés, compléter les carrés (mise sous forme canonique d'un trinôme).`,
      },
      {
        title: "Caractère défini",
        detail: String.raw`Supposer $\varphi(x, x) = 0$ et prouver $x = 0$. C'est l'étape qui demande un argument propre à l'espace : une somme de carrés réels nulle a tous ses termes nuls ; une fonction **continue**, positive et d'intégrale nulle sur un segment est nulle ; un polynôme qui a plus de racines que son degré, ou une infinité de racines, est nul.`,
      },
      {
        title: "Appliquer Cauchy-Schwarz à deux vecteurs bien choisis",
        detail: String.raw`Pour une inégalité, identifier le membre de gauche à $\langle x, y \rangle^2$ : on choisit $x$ et $y$ de sorte que leur produit scalaire donne la somme ou l'intégrale voulue, puis on calcule $\lVert x \rVert^2$ et $\lVert y \rVert^2$. Souvent l'un des deux vecteurs est fixe (une constante, la fonction $t \mapsto t$…).`,
      },
      {
        title: "Traiter le cas d'égalité",
        detail: String.raw`Il y a égalité si et seulement si $x$ et $y$ sont colinéaires. Si $y \neq 0$, cela s'écrit $x = \lambda y$ avec $\lambda \in \mathbb{R}$ : traduire cette condition dans l'espace de l'énoncé.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`S'arrêter à la positivité : une forme bilinéaire symétrique positive n'est pas forcément définie.`,
        counterexample: String.raw`Sur $\mathbb{R}_2[X]$, $\varphi(P, Q) = P(0)Q(0) + P(1)Q(1)$ est bilinéaire, symétrique et positive, mais $P = X(X - 1)$ est non nul et vérifie $\varphi(P, P) = 0$. Deux points ne suffisent pas à annuler un polynôme de degré $2$ : il en faut trois.`,
      },
      {
        statement: String.raw`Ne tester la positivité que sur les vecteurs d'une base : $\varphi(x, x) \ge 0$ doit être prouvé pour **tout** $x$.`,
        counterexample: String.raw`Sur $\mathbb{R}^2$, $\varphi(x, y) = x_1 y_1 + 2x_1 y_2 + 2x_2 y_1 + x_2 y_2$ vérifie $\varphi(e_1, e_1) = \varphi(e_2, e_2) = 1$, mais pour $x = (1, -1)$ : $\varphi(x, x) = 1 - 4 + 1 = -2 < 0$.`,
      },
      {
        statement: String.raw`Oublier l'hypothèse de continuité dans « positive et d'intégrale nulle, donc nulle ».`,
        counterexample: String.raw`La fonction $f$ qui vaut $1$ en $0$ et $0$ sur $]0, 1]$ est continue par morceaux, non nulle, et pourtant $\int_0^1 f^2 = 0$. Sur l'espace des fonctions continues par morceaux sur $[0, 1]$, $(f, g) \mapsto \int_0^1 fg$ n'est donc pas un produit scalaire.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $E = \mathbb{R}[X]$, on pose $\langle P, Q \rangle = \displaystyle\int_0^1 P(t)\, Q(t)\, \mathrm{d}t$.

1. Montrer que c'est un produit scalaire sur $E$.
2. En déduire que, pour tout $P \in \mathbb{R}[X]$,
$$\Big(\int_0^1 t\, P(t)\, \mathrm{d}t\Big)^2 \le \frac{1}{3} \int_0^1 P(t)^2\, \mathrm{d}t,$$
et déterminer les polynômes pour lesquels il y a égalité.`,
      solution: String.raw`**1.** Une fonction polynomiale est continue sur $[0, 1]$, donc l'intégrale existe et $\langle P, Q \rangle$ est un réel.

*Symétrie.* $\langle Q, P \rangle = \int_0^1 Q(t)P(t)\, \mathrm{d}t = \langle P, Q \rangle$.

*Linéarité à gauche.* Pour $P_1, P_2, Q \in E$ et $\lambda \in \mathbb{R}$, la linéarité de l'intégrale donne
$$\langle P_1 + \lambda P_2, Q \rangle = \int_0^1 P_1 Q + \lambda \int_0^1 P_2 Q = \langle P_1, Q \rangle + \lambda \langle P_2, Q \rangle.$$
Par symétrie, $\langle \cdot, \cdot \rangle$ est aussi linéaire à droite : elle est bilinéaire.

*Positivité.* $\langle P, P \rangle = \int_0^1 P(t)^2\, \mathrm{d}t \ge 0$, comme intégrale d'une fonction positive sur $[0, 1]$.

*Caractère défini.* Supposons $\langle P, P \rangle = 0$. La fonction $t \mapsto P(t)^2$ est continue, positive et d'intégrale nulle sur $[0, 1]$ : elle est nulle sur $[0, 1]$. Donc $P(t) = 0$ pour tout $t \in [0, 1]$ : le polynôme $P$ a une infinité de racines, donc $P = 0$. Ce dernier argument est indispensable : on doit conclure que $P$ est le polynôme nul, pas seulement qu'il s'annule sur $[0, 1]$.

C'est donc un produit scalaire sur $\mathbb{R}[X]$.

**2.** Le membre de gauche est $\langle X, P \rangle^2$. On applique l'inégalité de Cauchy-Schwarz aux vecteurs $X$ et $P$ :

$$\langle X, P \rangle^2 \le \lVert X \rVert^2\, \lVert P \rVert^2, \qquad \text{avec } \lVert X \rVert^2 = \int_0^1 t^2\, \mathrm{d}t = \frac{1}{3} \ \text{ et } \ \lVert P \rVert^2 = \int_0^1 P(t)^2\, \mathrm{d}t.$$

C'est exactement l'inégalité demandée.

*Cas d'égalité.* Il y a égalité si et seulement si $X$ et $P$ sont colinéaires. Comme $X \neq 0$, cela signifie qu'il existe $\lambda \in \mathbb{R}$ tel que $P = \lambda X$. Les polynômes réalisant l'égalité sont donc les $\lambda X$, $\lambda \in \mathbb{R}$ (y compris $P = 0$).

*Contrôle.* Pour $P = \lambda X$ : le membre de gauche vaut $\big(\lambda \int_0^1 t^2\, \mathrm{d}t\big)^2 = \dfrac{\lambda^2}{9}$, et le membre de droite $\dfrac{1}{3} \cdot \dfrac{\lambda^2}{3} = \dfrac{\lambda^2}{9}$.`,
    },
  },
};

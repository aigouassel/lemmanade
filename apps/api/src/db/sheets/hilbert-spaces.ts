import type { HandwrittenSheet } from "./define.ts";

export const HILBERT_SPACES_COURSE: HandwrittenSheet = {
  notion: "hilbert-spaces",
  kind: "course",
  content: {
    intro: String.raw`Un espace de Hilbert est un espace préhilbertien complet : on y dispose à la fois de la géométrie du produit scalaire (orthogonalité, Pythagore) et des théorèmes d'existence de la complétude. C'est le cadre de la projection sur un convexe fermé, du théorème de représentation de Riesz et des bases hilbertiennes, et le modèle en est $\ell^2$ et $L^2$.`,
    definitions: [
      {
        term: "Produit scalaire hermitien, espace préhilbertien complexe",
        statement: String.raw`Soit $E$ un $\mathbb{C}$-espace vectoriel. Un **produit scalaire hermitien** sur $E$ est une application $\langle \cdot, \cdot \rangle : E \times E \to \mathbb{C}$ qui est :

- linéaire par rapport à la première variable ;
- à symétrie hermitienne : $\langle y, x \rangle = \overline{\langle x, y \rangle}$ (elle est donc semi-linéaire par rapport à la seconde variable : $\langle x, \lambda y \rangle = \overline{\lambda} \langle x, y \rangle$) ;
- définie positive : $\langle x, x \rangle > 0$ pour tout $x \neq 0$.

Comme dans le cas réel, $\|x\| = \sqrt{\langle x, x \rangle}$ est une norme, et l'inégalité de Cauchy-Schwarz $|\langle x, y \rangle| \le \|x\| \, \|y\|$ est vraie. On a $\|x + y\|^2 = \|x\|^2 + 2 \operatorname{Re} \langle x, y \rangle + \|y\|^2$. Dans toute la fiche, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.`,
      },
      {
        term: "Espace de Hilbert",
        statement: String.raw`Un **espace de Hilbert** est un espace préhilbertien $(H, \langle \cdot, \cdot \rangle)$, réel ou complexe, qui est **complet** pour la norme $\|x\| = \sqrt{\langle x, x \rangle}$. Autrement dit, c'est un espace de Banach dont la norme dérive d'un produit scalaire.`,
      },
      {
        term: "Orthogonal d'une partie",
        statement: String.raw`Deux vecteurs $x, y$ sont **orthogonaux** si $\langle x, y \rangle = 0$. L'**orthogonal** d'une partie $A \subset H$ est
$$A^\perp = \{x \in H : \forall a \in A,\ \langle x, a \rangle = 0\}.$$
Si $x \perp y$, alors $\|x + y\|^2 = \|x\|^2 + \|y\|^2$ (Pythagore).`,
      },
    ],
    theorems: [
      {
        name: "Identité du parallélogramme (Fréchet, von Neumann, Jordan)",
        statement: String.raw`Dans un espace préhilbertien, pour tous $x, y$ :
$$\|x + y\|^2 + \|x - y\|^2 = 2 \|x\|^2 + 2 \|y\|^2.$$
Réciproquement, une norme sur un $\mathbb{K}$-espace vectoriel dérive d'un produit scalaire si et seulement si elle vérifie cette identité. Le produit scalaire est alors donné par les **formules de polarisation** :
$$\langle x, y \rangle = \frac{1}{4} \big( \|x + y\|^2 - \|x - y\|^2 \big) \ \text{ si } \mathbb{K} = \mathbb{R}, \qquad \langle x, y \rangle = \frac{1}{4} \sum_{k=0}^{3} i^k \, \|x + i^k y\|^2 \ \text{ si } \mathbb{K} = \mathbb{C}.$$`,
        proofIdea: String.raw`Sens direct : développer $\|x \pm y\|^2 = \|x\|^2 \pm 2 \operatorname{Re} \langle x, y \rangle + \|y\|^2$ et additionner. Réciproque (cas réel) : on **définit** $\langle x, y \rangle$ par la formule de polarisation. L'identité du parallélogramme, appliquée à des couples bien choisis, donne $\langle x + x', y \rangle = \langle x, y \rangle + \langle x', y \rangle$ ; on en déduit $\langle \lambda x, y \rangle = \lambda \langle x, y \rangle$ pour $\lambda$ entier, puis rationnel, puis réel par continuité de la norme. Le cas complexe s'y ramène par la partie réelle.`,
      },
      {
        name: "Continuité du produit scalaire, fermeture de l'orthogonal",
        statement: String.raw`Dans un espace préhilbertien $E$, le produit scalaire est continu de $E \times E$ dans $\mathbb{K}$ : si $x_n \to x$ et $y_n \to y$, alors $\langle x_n, y_n \rangle \to \langle x, y \rangle$. Par conséquent, pour toute partie $A$ de $E$, $A^\perp$ est un sous-espace vectoriel **fermé**, et
$$A^\perp = \big( \overline{\mathrm{Vect}(A)} \big)^\perp.$$`,
        proofIdea: String.raw`Par Cauchy-Schwarz, $|\langle x_n, y_n \rangle - \langle x, y \rangle| \le \|x_n - x\| \, \|y_n\| + \|x\| \, \|y_n - y\|$, et $(y_n)$ est bornée. Ensuite $A^\perp = \bigcap_{a \in A} \ker \langle \cdot, a \rangle$ est une intersection de noyaux de formes linéaires continues. Enfin, si $x \perp A$, alors $x \perp \mathrm{Vect}(A)$ par semi-linéarité, puis $x \perp \overline{\mathrm{Vect}(A)}$ par passage à la limite.`,
      },
      {
        name: "Sous-espaces d'un espace de Hilbert",
        statement: String.raw`Soit $H$ un espace de Hilbert et $F$ un sous-espace vectoriel de $H$. Muni du produit scalaire induit, $F$ est un espace de Hilbert si et seulement si $F$ est fermé dans $H$. En particulier, tout sous-espace de dimension finie est un espace de Hilbert, et tout espace préhilbertien de dimension finie est un espace de Hilbert.`,
        proofIdea: String.raw`Une partie fermée d'un espace métrique complet est complète ; une partie complète d'un espace métrique est fermée (une suite de $F$ qui converge dans $H$ est de Cauchy, donc converge dans $F$, et la limite est unique). En dimension finie, toutes les normes sont équivalentes et l'espace est complet.`,
      },
      {
        name: "Séries de vecteurs orthogonaux",
        statement: String.raw`Soit $H$ un espace de Hilbert et $(x_n)_{n \in \mathbb{N}}$ une suite de vecteurs deux à deux orthogonaux. La série $\sum x_n$ converge dans $H$ si et seulement si $\sum \|x_n\|^2 < +\infty$, et alors
$$\Big\| \sum_{n=0}^{+\infty} x_n \Big\|^2 = \sum_{n=0}^{+\infty} \|x_n\|^2.$$
En particulier, si $(e_n)$ est une famille orthonormée, $\sum c_n e_n$ converge si et seulement si $(c_n) \in \ell^2$.`,
        proofIdea: String.raw`Notons $S_N = \sum_{n \le N} x_n$. Par Pythagore, pour $p < q$, $\|S_q - S_p\|^2 = \sum_{n=p+1}^{q} \|x_n\|^2$ : la suite $(S_N)$ est de Cauchy dans $H$ si et seulement si la série numérique $\sum \|x_n\|^2$ vérifie le critère de Cauchy. La complétude de $H$ fait de « de Cauchy » un synonyme de « convergente » : c'est le seul endroit où elle sert. La formule s'obtient en passant à la limite dans $\|S_N\|^2 = \sum_{n \le N} \|x_n\|^2$, par continuité de la norme.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\ell^2(\mathbb{N}, \mathbb{K})$, espace des suites $u = (u_n)$ telles que $\sum |u_n|^2 < +\infty$, muni de $\langle u, v \rangle = \sum_{n=0}^{+\infty} u_n \overline{v_n}$, est un espace de Hilbert. De même $L^2(\mu)$ avec $\langle f, g \rangle = \int f \, \overline{g} \, d\mu$.`,
        explanation: String.raw`La série $\sum u_n \overline{v_n}$ converge absolument car $|u_n v_n| \le \frac{1}{2} (|u_n|^2 + |v_n|^2)$. Pour la complétude : une suite de Cauchy de $\ell^2$ converge coordonnée par coordonnée, et l'on passe à la limite dans l'inégalité de Cauchy écrite sur des sommes finies (la fiche méthode détaille ce schéma). La complétude de $L^2(\mu)$ est le théorème de Riesz-Fischer ; $\ell^2$ en est le cas de la mesure de comptage.`,
      },
      {
        statement: String.raw`Préhilbertien mais pas complet : $C([0, 1], \mathbb{R})$ muni de $\langle f, g \rangle = \int_0^1 f g$.`,
        explanation: String.raw`Pour $n \ge 2$, soit $f_n$ la fonction continue nulle sur $[0, \frac{1}{2}]$, égale à $1$ sur $[\frac{1}{2} + \frac{1}{n}, 1]$ et affine entre les deux. Pour $m \ge n$, $f_n$ et $f_m$ ne diffèrent que sur $[\frac{1}{2}, \frac{1}{2} + \frac{1}{n}]$, où $|f_n - f_m| \le 1$ : $\|f_n - f_m\|_2^2 \le \frac{1}{n}$, la suite est de Cauchy. Si elle convergeait vers $f$ continue pour $\|\cdot\|_2$, on aurait $\int_0^{1/2} f^2 = 0$, donc $f = 0$ sur $[0, \frac{1}{2}]$, et $\int_a^1 (f - 1)^2 = 0$ pour tout $a > \frac{1}{2}$, donc $f = 1$ sur $]\frac{1}{2}, 1]$ : $f$ serait discontinue en $\frac{1}{2}$.`,
      },
      {
        statement: String.raw`Complet mais pas hilbertien : pour $p \in [1, +\infty]$, $p \neq 2$, la norme $\|\cdot\|_p$ de $\ell^p$ ne dérive d'aucun produit scalaire.`,
        explanation: String.raw`Avec $e_0 = (1, 0, 0, \dots)$ et $e_1 = (0, 1, 0, \dots)$ : $\|e_0 + e_1\|_p = \|e_0 - e_1\|_p = 2^{1/p}$ (et $1$ si $p = +\infty$), donc $\|e_0 + e_1\|_p^2 + \|e_0 - e_1\|_p^2 = 2 \cdot 2^{2/p}$, alors que $2 \|e_0\|_p^2 + 2 \|e_1\|_p^2 = 4$. L'égalité $2^{2/p} = 2$ n'a lieu que pour $p = 2$ : l'identité du parallélogramme est en défaut.`,
      },
      {
        statement: String.raw`Cas limite : un sous-espace non fermé. Dans $\ell^2$, le sous-espace $F$ des suites nulles à partir d'un certain rang vérifie $F^\perp = \{0\}$ et $F \neq \ell^2$.`,
        explanation: String.raw`$F$ contient les suites $e_n$ (un $1$ en position $n$, des $0$ ailleurs), et $\langle x, e_n \rangle = x_n$ : un vecteur orthogonal à $F$ a toutes ses coordonnées nulles. Ainsi $F \oplus F^\perp = F \neq \ell^2$ et $(F^\perp)^\perp = \ell^2 \neq F$ : les énoncés $H = F \oplus F^\perp$ et $(F^\perp)^\perp = F$ exigent que $F$ soit fermé. Ici $F$ est dense dans $\ell^2$, et n'est pas un espace de Hilbert.`,
      },
    ],
  },
};

export const HILBERT_SPACES_METHOD: HandwrittenSheet = {
  notion: "hilbert-spaces",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un espace muni d'une forme donnée est un espace de Hilbert, ou montrer qu'il ne l'est pas (la norme ne dérive pas d'un produit scalaire, ou l'espace n'est pas complet).`,
    whenToUse: String.raw`L'énoncé introduit un espace de suites ou de fonctions défini par une condition du type « somme ou intégrale de carrés finie », avec une forme $\langle \cdot, \cdot \rangle$, et demande « montrer que c'est un espace de Hilbert » ; ou bien il demande si une norme donnée est hilbertienne, ou si un sous-espace d'un espace de Hilbert est encore un espace de Hilbert.`,
    steps: [
      {
        title: "Vérifier que la forme est un produit scalaire",
        detail: String.raw`D'abord qu'elle est **bien définie** : la série ou l'intégrale converge, en général grâce à $|ab| \le \frac{1}{2}(|a|^2 + |b|^2)$ ou à Cauchy-Schwarz ; la même inégalité $|a + b|^2 \le 2|a|^2 + 2|b|^2$ montre que l'espace est stable par somme. Puis linéarité à gauche, symétrie (hermitienne si $\mathbb{K} = \mathbb{C}$), positivité. Le point délicat est presque toujours le caractère **défini** : $\langle x, x \rangle = 0$ doit entraîner $x = 0$.`,
      },
      {
        title: "Si seule une norme est donnée : tester l'identité du parallélogramme",
        detail: String.raw`Pour montrer qu'une norme n'est pas hilbertienne, il suffit de deux vecteurs simples (deux vecteurs de base, deux fonctions à supports disjoints, $1$ et $t$) qui violent $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$. Pour montrer qu'elle l'est, on exhibe le produit scalaire, suggéré par la formule de polarisation.`,
      },
      {
        title: "Montrer la complétude en se ramenant à un espace connu",
        detail: String.raw`Deux raccourcis : montrer que l'espace est un sous-espace **fermé** d'un espace de Hilbert connu ($\ell^2$, $L^2(\mu)$), muni du produit scalaire induit ; ou exhiber une bijection linéaire **isométrique** sur un espace de Hilbert connu (une isométrie surjective transporte les suites de Cauchy et leurs limites).`,
      },
      {
        title: "Sinon, montrer la complétude à la main",
        detail: String.raw`Prendre une suite de Cauchy $(u^{(k)})$. (a) Construire un candidat limite $u$ : la norme contrôle chaque coordonnée (ou une convergence plus faible), donc $u^{(k)}$ converge coordonnée par coordonnée. (b) Écrire l'inégalité de Cauchy sur une **somme finie**, faire tendre un indice vers l'infini, puis la taille de la somme. (c) En déduire à la fois que $u$ est dans l'espace et que $u^{(k)} \to u$ en norme.`,
      },
      {
        title: "Pour montrer la non-complétude",
        detail: String.raw`Plonger l'espace dans un espace de Hilbert plus grand pour la même norme, et montrer qu'il n'y est pas fermé : une suite de l'espace converge vers un élément extérieur (par exemple, l'espace est dense et strict). Cette suite est de Cauchy et n'a pas de limite dans l'espace.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier de vérifier le caractère défini de la forme.`,
        counterexample: String.raw`Sur $C^1([0, 1], \mathbb{R})$, $\varphi(f, g) = \int_0^1 f' g'$ est bilinéaire, symétrique et positive, mais $\varphi(1, 1) = 0$ : ce n'est pas un produit scalaire. Elle le devient sur le sous-espace des $f$ telles que $f(0) = 0$.`,
      },
      {
        statement: String.raw`Confondre la complétude pour deux normes différentes : « complet » dépend de la norme, et ici de celle du produit scalaire.`,
        counterexample: String.raw`$C([0, 1])$ est complet pour $\|\cdot\|_\infty$ (qui n'est pas hilbertienne) et n'est pas complet pour $\|\cdot\|_2$ (qui l'est).`,
      },
      {
        statement: String.raw`Traiter un sous-espace quelconque comme s'il était fermé.`,
        counterexample: String.raw`Dans $\ell^2$, le sous-espace des suites nulles à partir d'un certain rang est dense et strict : il n'est pas complet, et son orthogonal est $\{0\}$.`,
      },
      {
        statement: String.raw`Croire qu'une série orthogonale convergente converge normalement : le critère porte sur $\sum \|x_n\|^2$, pas sur $\sum \|x_n\|$.`,
        counterexample: String.raw`Dans $\ell^2$, la série $\sum_{n \ge 0} \frac{1}{n + 1} e_n$ converge puisque $\sum \frac{1}{(n + 1)^2} < +\infty$, alors que $\sum \big\| \frac{1}{n + 1} e_n \big\| = \sum \frac{1}{n + 1} = +\infty$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $H$ l'ensemble des suites complexes $u = (u_n)_{n \in \mathbb{N}}$ telles que $\sum_{n} (1 + n^2) |u_n|^2 < +\infty$. Pour $u, v \in H$, on pose
$$\langle u, v \rangle_H = \sum_{n=0}^{+\infty} (1 + n^2) \, u_n \overline{v_n}.$$

1. Montrer que $(H, \langle \cdot, \cdot \rangle_H)$ est un espace de Hilbert.
2. $H$ est un sous-espace de $\ell^2$. Est-il complet pour la norme $\|\cdot\|_2$ de $\ell^2$ ?`,
      solution: String.raw`**1. Produit scalaire.** Si $u, v \in H$, alors $(1 + n^2) |u_n + v_n|^2 \le 2 (1 + n^2) |u_n|^2 + 2 (1 + n^2) |v_n|^2$, donc $u + v \in H$ ; $H$ est clairement stable par multiplication par un scalaire : c'est un espace vectoriel. De plus
$$(1 + n^2) |u_n \overline{v_n}| \le \frac{1}{2} (1 + n^2) \big( |u_n|^2 + |v_n|^2 \big),$$
donc la série qui définit $\langle u, v \rangle_H$ converge absolument. La forme est linéaire à gauche et à symétrie hermitienne. Enfin $\langle u, u \rangle_H = \sum_n (1 + n^2) |u_n|^2 \ge 0$, et cette somme de termes positifs n'est nulle que si tous les $u_n$ sont nuls : la forme est définie positive. On note $\|\cdot\|_H$ la norme associée.

**Complétude.** Soit $(u^{(k)})_{k}$ une suite de Cauchy de $H$.

(a) Pour chaque $n$, $|u^{(k)}_n - u^{(l)}_n|^2 \le (1 + n^2) |u^{(k)}_n - u^{(l)}_n|^2 \le \|u^{(k)} - u^{(l)}\|_H^2$ : la suite $(u^{(k)}_n)_k$ est de Cauchy dans $\mathbb{C}$, donc converge vers un $u_n \in \mathbb{C}$. Posons $u = (u_n)$.

(b) Soit $\varepsilon > 0$ et $K$ tel que $\|u^{(k)} - u^{(l)}\|_H \le \varepsilon$ pour $k, l \ge K$. Pour tout $N$ et tous $k, l \ge K$ :
$$\sum_{n=0}^{N} (1 + n^2) |u^{(k)}_n - u^{(l)}_n|^2 \le \varepsilon^2.$$
La somme est finie : on peut faire tendre $l$ vers $+\infty$, ce qui donne $\sum_{n=0}^{N} (1 + n^2) |u^{(k)}_n - u_n|^2 \le \varepsilon^2$ pour tout $N$, puis, en faisant tendre $N$ vers $+\infty$,
$$\sum_{n=0}^{+\infty} (1 + n^2) |u^{(k)}_n - u_n|^2 \le \varepsilon^2 \quad \text{pour tout } k \ge K.$$

(c) Donc $u^{(K)} - u \in H$, d'où $u = u^{(K)} - (u^{(K)} - u) \in H$, et $\|u^{(k)} - u\|_H \le \varepsilon$ pour tout $k \ge K$ : la suite converge vers $u$ dans $H$. Ainsi $H$ est un espace de Hilbert.

*Variante.* L'application $u \mapsto (\sqrt{1 + n^2} \, u_n)_n$ est une bijection linéaire isométrique de $H$ sur $\ell^2$ : la complétude de $H$ découle aussi de celle de $\ell^2$.

**2.** Comme $|u_n|^2 \le (1 + n^2) |u_n|^2$, on a $H \subset \ell^2$ et $\|u\|_2 \le \|u\|_H$. Montrons que $H$ n'est pas fermé dans $\ell^2$. Soit $a = \big( \frac{1}{n + 1} \big)_{n \in \mathbb{N}}$ : $a \in \ell^2$ car $\sum \frac{1}{(n + 1)^2} < +\infty$, mais $a \notin H$ car $\frac{1 + n^2}{(n + 1)^2} \to 1$, de sorte que la série $\sum (1 + n^2) |a_n|^2$ diverge grossièrement. Soit $a^{(N)}$ la suite $a$ tronquée au rang $N$ ($a^{(N)}_n = a_n$ si $n \le N$, $0$ sinon). Chaque $a^{(N)}$ est dans $H$ (somme finie), et
$$\|a - a^{(N)}\|_2^2 = \sum_{n > N} \frac{1}{(n + 1)^2} \xrightarrow[N \to +\infty]{} 0.$$
La suite $(a^{(N)})$ est donc de Cauchy dans $(H, \|\cdot\|_2)$. Si elle convergeait pour $\|\cdot\|_2$ vers un élément $b$ de $H$, on aurait $b = a$ par unicité de la limite dans $\ell^2$, ce qui contredit $a \notin H$. Donc $H$ n'est **pas** complet pour $\|\cdot\|_2$ : c'est un espace de Hilbert pour $\langle \cdot, \cdot \rangle_H$, mais pas pour le produit scalaire induit par $\ell^2$.`,
    },
  },
};

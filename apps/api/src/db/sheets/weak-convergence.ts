import type { HandwrittenSheet } from "./define.ts";

export const WEAK_CONVERGENCE_COURSE: HandwrittenSheet = {
  notion: "weak-convergence",
  kind: "course",
  content: {
    intro: String.raw`Une suite converge faiblement quand elle converge « vue à travers chaque forme linéaire continue ». Cette convergence, moins exigeante que celle de la norme, redonne en dimension infinie ce que la norme a perdu : de toute suite bornée d'un espace de Hilbert on peut extraire une sous-suite faiblement convergente, ce qui est le point de départ des théorèmes d'existence en optimisation et en équations aux dérivées partielles.`,
    definitions: [
      {
        term: "Convergence faible",
        statement: String.raw`Soit $E$ un espace vectoriel normé sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, de dual topologique $E'$. Une suite $(x_n)$ de $E$ **converge faiblement** vers $x \in E$ si
$$\forall f \in E', \quad f(x_n) \xrightarrow[n \to +\infty]{} f(x).$$
On note $x_n \rightharpoonup x$. La limite faible, si elle existe, est unique : d'après le théorème de Hahn-Banach, $E'$ sépare les points de $E$. Par opposition, la convergence en norme $\|x_n - x\| \to 0$ est dite **forte**.`,
      },
      {
        term: "Cas d'un espace de Hilbert",
        statement: String.raw`Dans un espace de Hilbert $H$, le théorème de représentation de Riesz identifie les formes linéaires continues aux produits scalaires contre un vecteur fixé. Ainsi
$$x_n \rightharpoonup x \iff \forall y \in H, \quad \langle x_n, y \rangle \to \langle x, y \rangle.$$`,
      },
      {
        term: String.raw`Convergence faible-$*$`,
        statement: String.raw`Une suite $(f_n)$ de $E'$ **converge faiblement-$*$** vers $f \in E'$ si $f_n(x) \to f(x)$ pour tout $x \in E$ : c'est la convergence simple sur $E$. On note $f_n \overset{*}{\rightharpoonup} f$. La convergence faible dans $E'$ (tester contre tout élément de $E''$) entraîne la convergence faible-$*$ ; les deux coïncident quand $E$ est réflexif.`,
      },
    ],
    theorems: [
      {
        name: "Forte implique faible ; une suite faiblement convergente est bornée",
        statement: String.raw`Soit $E$ un espace vectoriel normé.

1. Si $x_n \to x$ en norme, alors $x_n \rightharpoonup x$.
2. Si $x_n \rightharpoonup x$, alors $(x_n)$ est bornée et
$$\|x\| \le \liminf_{n \to +\infty} \|x_n\|.$$`,
        proofIdea: String.raw`Le premier point vient de $|f(x_n) - f(x)| \le \|f\| \, \|x_n - x\|$. Pour le second, on regarde les évaluations $J(x_n) : f \mapsto f(x_n)$, formes linéaires continues sur $E'$, qui est un espace de Banach. Pour chaque $f$, la suite $(f(x_n))$ converge, donc est bornée : le théorème de Banach-Steinhaus donne $\sup_n \|J(x_n)\| < +\infty$, et $\|J(x_n)\| = \|x_n\|$ par Hahn-Banach. Pour l'inégalité, Hahn-Banach fournit $f \in E'$ de norme $1$ avec $f(x) = \|x\|$ ; alors $\|x\| = \lim |f(x_n)|$ et $|f(x_n)| \le \|x_n\|$.`,
      },
      {
        name: "Dimension finie",
        statement: String.raw`Dans un espace vectoriel normé de dimension finie, une suite converge faiblement vers $x$ si et seulement si elle converge fortement vers $x$.`,
        proofIdea: String.raw`Dans une base $(e_1, \dots, e_d)$, les formes coordonnées sont linéaires, donc continues en dimension finie. La convergence faible entraîne donc la convergence de chaque coordonnée, qui équivaut à la convergence pour la norme $\max_i |x_i|$, équivalente à toute autre norme.`,
      },
      {
        name: "Convergence faible et convergence des normes dans un Hilbert",
        statement: String.raw`Soit $H$ un espace de Hilbert. Si $x_n \rightharpoonup x$ et $\|x_n\| \to \|x\|$, alors $x_n \to x$ en norme.`,
        proofIdea: String.raw`On développe
$$\|x_n - x\|^2 = \|x_n\|^2 - 2\,\mathrm{Re}\,\langle x_n, x \rangle + \|x\|^2.$$
Le premier terme tend vers $\|x\|^2$ par hypothèse, et $\langle x_n, x \rangle \to \langle x, x \rangle = \|x\|^2$ par convergence faible : la somme tend vers $\|x\|^2 - 2\|x\|^2 + \|x\|^2 = 0$.`,
      },
      {
        name: "Compacité faible séquentielle des bornés d'un Hilbert",
        statement: String.raw`Dans un espace de Hilbert, toute suite bornée admet une sous-suite faiblement convergente.

(Plus généralement, le résultat vaut dans tout espace de Banach réflexif.)`,
        proofIdea: String.raw`Soit $(x_n)$ bornée par $M$ et $F$ l'adhérence de $\mathrm{Vect}(x_k : k \in \mathbb{N})$. Pour chaque $k$, la suite de scalaires $(\langle x_n, x_k \rangle)_n$ est bornée : par extraction diagonale, on obtient $\varphi$ telle que $(\langle x_{\varphi(n)}, x_k \rangle)_n$ converge pour tout $k$, donc $(\langle x_{\varphi(n)}, y \rangle)_n$ converge pour tout $y \in \mathrm{Vect}(x_k)$, puis pour tout $y \in F$ par densité (la suite est de Cauchy, grâce à la borne $M$). Pour $y \in F^\perp$, ces produits scalaires sont nuls : il y a donc convergence pour tout $y \in H = F \oplus F^\perp$. La limite $\ell(y)$ vérifie $|\ell(y)| \le M \|y\|$ et dépend de $y$ de façon linéaire (ou semi-linéaire dans le cas complexe, selon la convention du produit scalaire) : le théorème de Riesz, appliqué à $\ell$ ou à $\overline{\ell}$, fournit $x \in H$ tel que $\ell(y) = \langle x, y \rangle$ pour tout $y$, c'est-à-dire $x_{\varphi(n)} \rightharpoonup x$.`,
      },
      {
        name: "Un convexe fermé est faiblement séquentiellement fermé",
        statement: String.raw`Soit $E$ un espace vectoriel normé et $C \subset E$ une partie **convexe** et fermée (pour la norme). Si $(x_n)$ est une suite de $C$ et $x_n \rightharpoonup x$, alors $x \in C$.

En particulier, un sous-espace vectoriel fermé et une boule fermée contiennent les limites faibles de leurs suites.`,
        proofIdea: String.raw`Cas réel (dans le cas complexe, on remplace $f$ par sa partie réelle). Si $x \notin C$, la forme géométrique du théorème de Hahn-Banach sépare strictement le compact convexe $\{x\}$ du convexe fermé $C$ : il existe $f \in E'$ et $\alpha \in \mathbb{R}$ tels que $f(x) < \alpha < f(y)$ pour tout $y \in C$. Alors $f(x_n) > \alpha$ pour tout $n$, et à la limite $f(x) \ge \alpha$ : contradiction.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Dans $\ell^2$, la suite $(e_n)$ de la base canonique converge faiblement vers $0$, mais pas fortement.`,
        explanation: String.raw`Pour $y = (y_k) \in \ell^2$, $|\langle e_n, y \rangle| = |y_n| \to 0$, puisque la série $\sum |y_k|^2$ converge. Donc $e_n \rightharpoonup 0$. Pourtant $\|e_n\|_2 = 1$ pour tout $n$ : la suite ne tend pas vers $0$ en norme, et elle n'a même aucune sous-suite fortement convergente, car $\|e_n - e_m\|_2 = \sqrt{2}$ pour $n \neq m$. L'inégalité $\|x\| \le \liminf \|x_n\|$ est ici stricte : $0 < 1$.`,
      },
      {
        statement: String.raw`Oscillations : dans $L^2([0, 2\pi])$ réel, $f_n(t) = \sin(nt)$ ($n \ge 1$) converge faiblement vers $0$, alors que $f_n^2$ converge faiblement vers la constante $\frac{1}{2}$.`,
        explanation: String.raw`La famille $\big(\frac{1}{\sqrt{\pi}} \sin(nt)\big)_{n \ge 1}$ est orthonormale ; par l'inégalité de Bessel, pour tout $g \in L^2([0, 2\pi])$, la série $\sum_n \langle g, f_n \rangle^2$ converge, donc $\langle g, f_n \rangle \to 0$ : $f_n \rightharpoonup 0$, avec $\|f_n\|_2 = \sqrt{\pi}$ pour tout $n$. De même $\cos(2nt) \rightharpoonup 0$, donc $f_n^2 = \frac{1}{2} - \frac{1}{2}\cos(2nt) \rightharpoonup \frac{1}{2}$, qui n'est pas le carré de la limite faible de $(f_n)$. La convergence faible ne passe pas aux opérations non linéaires.`,
      },
      {
        statement: String.raw`Cas limite : dans $\ell^1$, la suite bornée $(e_n)$ n'a aucune sous-suite faiblement convergente.`,
        explanation: String.raw`Toute suite bornée $u = (u_k) \in \ell^\infty$ définit une forme linéaire continue $x \mapsto \sum_k u_k x_k$ sur $\ell^1$. Supposons $e_{\varphi(n)} \rightharpoonup x$ avec $\varphi$ strictement croissante. On choisit $u$ avec $u_{\varphi(n)} = (-1)^n$ pour tout $n$ et $u_k = 0$ ailleurs : la forme associée vaut $(-1)^n$ en $e_{\varphi(n)}$, suite qui ne converge pas. Contradiction : le théorème d'extraction est faux dans $\ell^1$, qui n'est pas réflexif. En revanche, en voyant $\ell^1$ comme le dual de $c_0$ (suites de limite nulle), $e_n \overset{*}{\rightharpoonup} 0$, car $\langle e_n, x \rangle = x_n \to 0$ pour tout $x \in c_0$.`,
      },
    ],
  },
};

export const WEAK_CONVERGENCE_METHOD: HandwrittenSheet = {
  notion: "weak-convergence",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une suite converge faiblement (ou qu'elle ne converge pas faiblement), identifier sa limite faible, et décider si la convergence est en fait forte.`,
    whenToUse: String.raw`Une suite est bornée mais ne semble pas converger en norme : elle oscille, se concentre ou « part à l'infini » (translatées, base hilbertienne, $\sin(nt)$). Ou bien on cherche à extraire une sous-suite convergente d'une suite bornée en dimension infinie, par exemple une suite minimisante.`,
    steps: [
      {
        title: "Deviner la limite sur des formes simples",
        detail: String.raw`Tester la suite contre des formes linéaires faciles à calculer : coordonnées dans $\ell^p$, produits scalaires contre les vecteurs d'une base hilbertienne, intégrales contre des indicatrices d'intervalles dans $L^p$. Par unicité de la limite faible, cela impose le seul candidat $x$ possible. Si la suite converge déjà en un sens plus fort (en norme), la limite faible est la même.`,
      },
      {
        title: "Vérifier que la suite est bornée",
        detail: String.raw`Calculer ou majorer $\|x_n\|$. Une suite non bornée ne converge pas faiblement : on peut s'arrêter là. Si elle est bornée par $M$, on passe à l'étape suivante.`,
      },
      {
        title: "Se ramener à une partie dense de formes",
        detail: String.raw`Si $(x_n)$ est bornée par $M$ et si $f(x_n) \to f(x)$ pour tout $f$ dans une partie $D \subset E'$ telle que $\mathrm{Vect}(D)$ est dense dans $E'$, alors $x_n \rightharpoonup x$ : pour $g \in E'$ et $f \in \mathrm{Vect}(D)$,
$$|g(x_n) - g(x)| \le \|g - f\| \, (M + \|x\|) + |f(x_n) - f(x)|.$$
Dans un Hilbert, il suffit donc de tester contre une famille totale ; dans $\ell^p$ avec $1 < p < +\infty$, une suite bornée converge faiblement si et seulement si elle converge coordonnée par coordonnée.`,
      },
      {
        title: "Comparer avec la convergence forte",
        detail: String.raw`Si la suite convergeait en norme, ce serait vers sa limite faible $x$. Pour réfuter la convergence forte, montrer que $\|x_n - x\|$ ne tend pas vers $0$ (souvent : $\|x_n\|$ ne tend pas vers $\|x\|$). Pour l'établir dans un Hilbert, montrer que $\|x_n\| \to \|x\|$, ou seulement que $\limsup \|x_n\| \le \|x\|$, l'autre inégalité étant automatique.`,
      },
      {
        title: "Exploiter la convergence faible",
        detail: String.raw`Une application linéaire continue $T : E \to F$ préserve la convergence faible, car $g \circ T \in E'$ pour $g \in F'$. Dans un Hilbert, si $x_n \rightharpoonup x$ et $y_n \to y$ **en norme**, alors $\langle x_n, y_n \rangle \to \langle x, y \rangle$, puisque $|\langle x_n, y_n - y \rangle| \le M \|y_n - y\|$. Enfin, les limites faibles restent dans les convexes fermés et vérifient $\|x\| \le \liminf \|x_n\|$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que $x_n \rightharpoonup x$ entraîne $\|x_n\| \to \|x\|$, ou qu'une partie fermée pour la norme contient les limites faibles de ses suites. C'est vrai pour les convexes fermés, pas pour les fermés quelconques.`,
        counterexample: String.raw`Dans $\ell^2$, les $e_n$ sont sur la sphère unité, fermée pour la norme, et $e_n \rightharpoonup 0$ : la limite faible est de norme $0$, hors de la sphère.`,
      },
      {
        statement: String.raw`Tester la convergence sur une partie dense de formes en oubliant de vérifier que la suite est bornée.`,
        counterexample: String.raw`Dans $\ell^2$ (suites indexées par $k \ge 1$), posons $x_n = n\, e_n$. Pour tout $k$ fixé, $\langle x_n, e_k \rangle = 0$ dès que $n > k$, et les $e_k$ forment une famille totale. Pourtant $(x_n)$ ne converge pas faiblement vers $0$ : avec $y = (1/k)_{k \ge 1} \in \ell^2$, on a $\langle x_n, y \rangle = n \cdot \frac{1}{n} = 1$ pour tout $n$.`,
      },
      {
        statement: String.raw`Passer à la limite dans un produit scalaire dont les deux facteurs ne convergent que faiblement, ou dans une expression non linéaire.`,
        counterexample: String.raw`Dans $\ell^2$, $e_n \rightharpoonup 0$ mais $\langle e_n, e_n \rangle = 1$ ne tend pas vers $\langle 0, 0 \rangle = 0$.`,
      },
      {
        statement: String.raw`Dans $\ell^1$ (ou $L^1$), déduire la convergence faible de la convergence coordonnée par coordonnée d'une suite bornée : les formes coordonnées n'engendrent pas une partie dense de $\ell^\infty$.`,
        counterexample: String.raw`Dans $\ell^1$, $(e_n)$ est bornée et tend vers $0$ coordonnée par coordonnée, mais la forme $x \mapsto \sum_k x_k$, associée à la suite constante $1 \in \ell^\infty$, vaut $1$ en chaque $e_n$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f \in L^2(\mathbb{R})$ (fonctions à valeurs réelles), $f \neq 0$. Pour $n \in \mathbb{N}$, on pose $f_n(t) = f(t - n)$.

1. Montrer que $f_n \rightharpoonup 0$ dans $L^2(\mathbb{R})$.
2. La suite $(f_n)$ converge-t-elle en norme ? Admet-elle une sous-suite convergente en norme ?`,
      solution: String.raw`**1.** La mesure de Lebesgue est invariante par translation : $\|f_n\|_2 = \|f\|_2$ pour tout $n$, la suite est bornée. D'après le théorème de Riesz, il faut montrer que $\langle f_n, g \rangle = \int_{\mathbb{R}} f(t - n)\, g(t)\, dt \to 0$ pour tout $g \in L^2(\mathbb{R})$.

Fixons $g \in L^2(\mathbb{R})$ et $\varepsilon > 0$. Par convergence dominée, $\int_{|t| > A} g^2 \to 0$ quand $A \to +\infty$ : on choisit $A > 0$ tel que $\big\|g\, \mathbf{1}_{\{|t| > A\}}\big\|_2 \le \varepsilon$. On découpe alors
$$\langle f_n, g \rangle = \int_{|t| > A} f_n\, g + \int_{-A}^{A} f_n\, g.$$

Par l'inégalité de Cauchy-Schwarz, le premier terme est majoré en valeur absolue par $\|f_n\|_2\, \big\|g\, \mathbf{1}_{\{|t| > A\}}\big\|_2 \le \|f\|_2\, \varepsilon$. Pour le second, Cauchy-Schwarz et le changement de variable $s = t - n$ donnent
$$\left| \int_{-A}^{A} f_n\, g \right| \le \|g\|_2 \left( \int_{-A}^{A} f(t - n)^2\, dt \right)^{1/2} = \|g\|_2 \left( \int_{-A-n}^{A-n} f(s)^2\, ds \right)^{1/2} \le \|g\|_2 \left( \int_{-\infty}^{A-n} f(s)^2\, ds \right)^{1/2}.$$

Or $f^2$ est intégrable et $\mathbf{1}_{]-\infty, A-n]}\, f^2 \to 0$ en tout point quand $n \to +\infty$, avec la domination $f^2$ : par convergence dominée, $\int_{-\infty}^{A-n} f^2 \to 0$. Il existe donc $N$ tel que, pour $n \ge N$, le second terme soit majoré par $\varepsilon$. Ainsi, pour $n \ge N$,
$$|\langle f_n, g \rangle| \le (\|f\|_2 + 1)\, \varepsilon,$$
ce qui montre $\langle f_n, g \rangle \to 0$, donc $f_n \rightharpoonup 0$.

**2.** Si $(f_n)$ convergeait en norme vers un $h$, elle convergerait aussi faiblement vers $h$ ; par unicité de la limite faible, $h = 0$, donc $\|f_n\|_2 \to 0$. Or $\|f_n\|_2 = \|f\|_2 > 0$ pour tout $n$ : la suite ne converge pas en norme.

Le même raisonnement s'applique à toute sous-suite $(f_{\varphi(n)})$ : elle converge encore faiblement vers $0$ et reste de norme constante $\|f\|_2 > 0$, donc elle ne converge pas en norme. La suite $(f_n)$ est bornée et sans sous-suite fortement convergente : on retrouve que la boule fermée de rayon $\|f\|_2$ de $L^2(\mathbb{R})$ n'est pas compacte, alors que $(f_n)$ y converge faiblement. La « masse » de $f_n$ part à l'infini sans que sa norme diminue.`,
    },
  },
};

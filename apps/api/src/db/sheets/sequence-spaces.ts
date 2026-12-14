import type { HandwrittenSheet } from "./define.ts";

export const SEQUENCE_SPACES_COURSE: HandwrittenSheet = {
  notion: "sequence-spaces",
  kind: "course",
  content: {
    intro: String.raw`Les espaces $\ell^p$ sont les espaces de suites dont la puissance $p$-ième est sommable, munis de la norme correspondante. Ce sont les espaces de Banach de dimension infinie les plus simples : on y teste toutes les notions de l'analyse fonctionnelle (complétude, densité, séparabilité, dualité, opérateurs), et ils fournissent la plupart des contre-exemples.`,
    definitions: [
      {
        term: String.raw`Espace $\ell^p$, $1 \le p < +\infty$`,
        statement: String.raw`Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$ et $1 \le p < +\infty$. On note $\ell^p$ l'ensemble des suites $x = (x_n)_{n \in \mathbb{N}}$ de $\mathbb{K}$ telles que $\sum_n |x_n|^p$ converge, muni de
$$\|x\|_p = \Big(\sum_{n=0}^{+\infty} |x_n|^p\Big)^{1/p}.$$`,
      },
      {
        term: String.raw`Espaces $\ell^\infty$, $c_0$ et $c_{00}$`,
        statement: String.raw`$\ell^\infty$ est l'espace des suites bornées, muni de $\|x\|_\infty = \sup_{n \in \mathbb{N}} |x_n|$. On note $c_0$ le sous-espace des suites qui tendent vers $0$ et $c_{00}$ celui des suites **à support fini** (nulles à partir d'un certain rang). On a $c_{00} \subset \ell^p \subset c_0 \subset \ell^\infty$ pour tout $p \in [1, +\infty[$. On note $e_n$ la suite dont le terme d'indice $n$ vaut $1$ et les autres $0$ : $c_{00} = \mathrm{Vect}(e_n : n \in \mathbb{N})$.`,
      },
      {
        term: "Exposants conjugués",
        statement: String.raw`Deux éléments $p, q$ de $[1, +\infty]$ sont **conjugués** si $\frac{1}{p} + \frac{1}{q} = 1$, avec la convention $\frac{1}{\infty} = 0$ : le conjugué de $1$ est $+\infty$, celui de $2$ est $2$. Pour $1 < p < +\infty$, on a $q = \frac{p}{p - 1}$ et $(p - 1)q = p$.`,
      },
    ],
    theorems: [
      {
        name: "Inégalités de Hölder et de Minkowski",
        statement: String.raw`Soit $p, q \in [1, +\infty]$ conjugués. Si $x \in \ell^p$ et $y \in \ell^q$, alors $(x_n y_n)_n \in \ell^1$ et
$$\sum_{n=0}^{+\infty} |x_n y_n| \le \|x\|_p \, \|y\|_q \quad \text{(Hölder)}.$$
Pour tout $p \in [1, +\infty]$ et tous $x, y \in \ell^p$, on a $x + y \in \ell^p$ et
$$\|x + y\|_p \le \|x\|_p + \|y\|_p \quad \text{(Minkowski)}.$$
En particulier $\ell^p$ est un espace vectoriel et $\|\cdot\|_p$ est une norme.`,
        proofIdea: String.raw`Les cas $p \in \{1, +\infty\}$ sont immédiats. Pour $1 < p < +\infty$, la concavité de $\ln$ donne l'inégalité de Young $ab \le \frac{a^p}{p} + \frac{b^q}{q}$ pour $a, b \ge 0$. Par homogénéité on se ramène à $\|x\|_p = \|y\|_q = 1$, et en sommant Young terme à terme : $\sum_n |x_n y_n| \le \frac{1}{p} + \frac{1}{q} = 1$. Pour Minkowski, on écrit $|x_n + y_n|^p \le |x_n| \, |x_n + y_n|^{p-1} + |y_n| \, |x_n + y_n|^{p-1}$ et on applique Hölder à chaque somme (finie), en utilisant $(p - 1)q = p$.`,
      },
      {
        name: "Complétude",
        statement: String.raw`Pour tout $p \in [1, +\infty]$, $(\ell^p, \|\cdot\|_p)$ est un espace de Banach. Le sous-espace $c_0$ est fermé dans $\ell^\infty$ : $(c_0, \|\cdot\|_\infty)$ est aussi un espace de Banach.`,
        proofIdea: String.raw`Soit $(x^k)_k$ une suite de Cauchy de $\ell^p$, $p < +\infty$. Comme $|x^k_n - x^j_n| \le \|x^k - x^j\|_p$, chaque coordonnée est de Cauchy dans $\mathbb{K}$ et converge vers un $x_n$. Pour $\varepsilon > 0$, il existe $K$ tel que $\sum_{n=0}^{N} |x^k_n - x^j_n|^p \le \varepsilon^p$ pour tous $k, j \ge K$ et tout $N$. On fait tendre $j$ vers $+\infty$ (somme finie), puis $N$ vers $+\infty$ : $\|x^k - x\|_p \le \varepsilon$ pour $k \ge K$. Donc $x = x^K - (x^K - x) \in \ell^p$ et $x^k \to x$. Même schéma pour $p = +\infty$. Enfin, une limite uniforme de suites tendant vers $0$ tend vers $0$ : $c_0$ est fermé.`,
      },
      {
        name: "Inclusions",
        statement: String.raw`Si $1 \le p \le q \le +\infty$, alors $\ell^p \subset \ell^q$ et, pour tout $x \in \ell^p$,
$$\|x\|_q \le \|x\|_p.$$
L'inclusion est stricte dès que $p < q$.`,
        proofIdea: String.raw`Pour $q = +\infty$ : $|x_n| \le \|x\|_p$ pour tout $n$. Pour $q < +\infty$, par homogénéité on suppose $\|x\|_p = 1$ ; alors $|x_n| \le 1$, donc $|x_n|^q \le |x_n|^p$ et $\sum_n |x_n|^q \le 1$. Pour le caractère strict avec $q < +\infty$, la suite $x_n = (n + 1)^{-1/p}$ est dans $\ell^q$ (série de Riemann d'exposant $q/p > 1$) mais pas dans $\ell^p$ ; pour $q = +\infty$, la suite constante égale à $1$ convient.`,
      },
      {
        name: "Densité et séparabilité",
        statement: String.raw`Pour $1 \le p < +\infty$, $c_{00}$ est dense dans $\ell^p$ : pour tout $x \in \ell^p$, $\big\|x - \sum_{n=0}^{N} x_n e_n\big\|_p \to 0$ quand $N \to +\infty$. De même, $c_{00}$ est dense dans $(c_0, \|\cdot\|_\infty)$. Par conséquent $\ell^p$ ($p < +\infty$) et $c_0$ sont séparables. En revanche, $\ell^\infty$ n'est pas séparable.`,
        proofIdea: String.raw`$\big\|x - \sum_{n \le N} x_n e_n\big\|_p^p = \sum_{n > N} |x_n|^p$ est le reste d'une série convergente ; dans $c_0$, la distance vaut $\sup_{n > N} |x_n| \to 0$. Les suites à support fini et à coefficients dans $\mathbb{Q}$ (ou $\mathbb{Q} + i\mathbb{Q}$) forment alors une partie dénombrable dense. Pour $\ell^\infty$ : les indicatrices $\mathbf{1}_A$, $A \subset \mathbb{N}$, forment une famille non dénombrable de points mutuellement à distance $1$ ; les boules ouvertes $B(\mathbf{1}_A, \frac{1}{2})$ sont deux à deux disjointes et une partie dense devrait rencontrer chacune d'elles.`,
      },
      {
        name: String.raw`Dual de $\ell^p$, $1 \le p < +\infty$`,
        statement: String.raw`Soit $1 \le p < +\infty$ et $q$ son exposant conjugué. Pour $y \in \ell^q$, la formule $\varphi_y(x) = \sum_{n=0}^{+\infty} x_n y_n$ définit une forme linéaire continue sur $\ell^p$, et l'application $y \mapsto \varphi_y$ est une bijection linéaire isométrique de $\ell^q$ sur le dual topologique $(\ell^p)'$ : $\|\varphi_y\| = \|y\|_q$. De la même façon, $(c_0)'$ s'identifie isométriquement à $\ell^1$.

Ce n'est plus vrai pour $p = +\infty$ : $y \mapsto \varphi_y$ est encore une isométrie de $\ell^1$ dans $(\ell^\infty)'$, mais elle n'est pas surjective.`,
        proofIdea: String.raw`Hölder donne $|\varphi_y(x)| \le \|y\|_q \|x\|_p$, donc $\|\varphi_y\| \le \|y\|_q$. Réciproquement, soit $\varphi \in (\ell^p)'$ et $y_n = \varphi(e_n)$. Si $p = 1$ : $|y_n| \le \|\varphi\| \, \|e_n\|_1 = \|\varphi\|$. Si $p > 1$ : on teste $\varphi$ sur la suite $x^N$ à support dans $\{0, \dots, N\}$ définie par $x^N_n = \overline{y_n} \, |y_n|^{q-2}$ si $n \le N$ et $y_n \neq 0$, $x^N_n = 0$ sinon ; alors $\varphi(x^N) = \sum_{n \le N} |y_n|^q$ et $\|x^N\|_p^p = \sum_{n \le N} |y_n|^q$, d'où $\big(\sum_{n \le N} |y_n|^q\big)^{1/q} \le \|\varphi\|$. Donc $y \in \ell^q$ et $\|y\|_q \le \|\varphi\|$. Enfin $\varphi$ et $\varphi_y$ sont continues et coïncident sur $c_{00}$, dense dans $\ell^p$ : elles sont égales.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Suites de Riemann : pour $\alpha > 0$ et $1 \le p < +\infty$, la suite $\big((n + 1)^{-\alpha}\big)_n$ est dans $\ell^p$ si et seulement si $\alpha p > 1$.`,
        explanation: String.raw`C'est le critère de Riemann pour $\sum (n + 1)^{-\alpha p}$. Ainsi $\big(\frac{1}{n + 1}\big)_n$ est dans $\ell^p$ pour tout $p > 1$ mais pas dans $\ell^1$. Cas limite : $\big(\frac{1}{\ln(n + 2)}\big)_n$ est dans $c_0$ mais dans aucun $\ell^p$, $p < +\infty$, car $\ln(n + 2)^p \le n + 2$ pour $n$ assez grand, donc le terme général est minoré par $\frac{1}{n + 2}$ : la réunion des $\ell^p$ est strictement plus petite que $c_0$.`,
      },
      {
        statement: String.raw`$(c_{00}, \|\cdot\|_p)$ n'est pas complet.`,
        explanation: String.raw`Soit $x^N = \sum_{n=0}^{N} 2^{-n} e_n \in c_{00}$. Dans $\ell^p$, $x^N$ converge vers $x = (2^{-n})_n$ (troncatures d'un élément de $\ell^p$, ou de $c_0$ si $p = +\infty$) : la suite $(x^N)$ est de Cauchy dans $c_{00}$. Mais sa limite $x$ n'est pas à support fini, et par unicité de la limite dans $\ell^p$, $(x^N)$ ne converge pas dans $c_{00}$. Autrement dit $c_{00}$ est un sous-espace non fermé de $\ell^p$.`,
      },
      {
        statement: String.raw`Dans $\ell^\infty$, $c_{00}$ n'est pas dense : son adhérence est $c_0$.`,
        explanation: String.raw`La suite constante $u = (1, 1, 1, \dots)$ vérifie $\|u - x\|_\infty \ge 1$ pour tout $x \in c_{00}$, car $x_n = 0$ pour $n$ assez grand. Plus précisément, $c_0$ est fermé dans $\ell^\infty$ et $c_{00}$ est dense dans $c_0$ : l'adhérence de $c_{00}$ dans $\ell^\infty$ est exactement $c_0$. Tous les arguments « par densité des suites à support fini » tombent en défaut pour $p = +\infty$.`,
      },
    ],
  },
};

export const SEQUENCE_SPACES_METHOD: HandwrittenSheet = {
  notion: "sequence-spaces",
  kind: "method",
  content: {
    goal: String.raw`Décider si une suite appartient à $\ell^p$, étudier la convergence d'une suite d'éléments de $\ell^p$, et calculer la norme d'une forme linéaire ou d'un opérateur défini sur $\ell^p$ (opérateur diagonal, décalage, forme $x \mapsto \sum_n a_n x_n$).`,
    whenToUse: String.raw`L'énoncé porte sur des suites sommables ou bornées, sur une application linéaire définie coordonnée par coordonnée, ou demande un exemple explicite en dimension infinie (suite bornée sans sous-suite convergente, sous-espace dense non fermé, norme non atteinte).`,
    steps: [
      {
        title: "Appartenance : se ramener à une série numérique",
        detail: String.raw`$x \in \ell^p$ signifie que $\sum_n |x_n|^p$ converge : utiliser les critères sur les séries à termes positifs (comparaison, équivalents, Riemann). Penser aux inclusions $\ell^p \subset \ell^q$ pour $p \le q$, et à Hölder pour un produit : si $x \in \ell^p$ et $y \in \ell^q$ avec $p, q$ conjugués, alors $(x_n y_n) \in \ell^1$.`,
      },
      {
        title: "Majorer : continuité et majoration de la norme",
        detail: String.raw`Pour une application linéaire $T$, établir une inégalité $\|Tx\| \le C \|x\|_p$ valable pour tout $x$, par majoration terme à terme, Hölder ou $\|\cdot\|_q \le \|\cdot\|_p$. Cela prouve à la fois que $Tx$ est bien dans l'espace d'arrivée, que $T$ est continue et que $\|T\| \le C$.`,
      },
      {
        title: "Minorer : tester sur des suites bien choisies",
        detail: String.raw`Pour montrer $\|T\| \ge C$, calculer $\frac{\|Tx\|}{\|x\|_p}$ sur les $e_n$, sur des troncatures $\sum_{n \le N} x_n e_n$, ou sur une suite qui réalise l'égalité dans Hölder ($x_n = \overline{y_n} \, |y_n|^{q-2}$). Il suffit que le quotient **tende** vers $C$ : la borne supérieure qui définit $\|T\|$ n'est pas toujours atteinte.`,
      },
      {
        title: String.raw`Convergence dans $\ell^p$ : estimer la norme, pas les coordonnées`,
        detail: String.raw`Si $x^k \to x$ dans $\ell^p$, alors $x^k_n \to x_n$ pour chaque $n$ : la convergence coordonnée par coordonnée fournit le **candidat** limite. Il reste à montrer $\|x^k - x\|_p \to 0$, en coupant la somme en un nombre fini de termes (qui tendent vers $0$) et une queue contrôlée uniformément en $k$.`,
      },
      {
        title: String.raw`Raisonner par densité (pour $p < +\infty$)`,
        detail: String.raw`Deux applications continues sur $\ell^p$ qui coïncident sur les $e_n$ et sont linéaires coïncident sur $c_{00}$, donc partout. Une application linéaire dont l'image contient $c_{00}$ est d'image dense. Ces arguments valent dans $\ell^p$ pour $p < +\infty$ et dans $c_0$, jamais dans $\ell^\infty$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Confondre convergence coordonnée par coordonnée et convergence en norme.",
        counterexample: String.raw`La suite $(e_k)_k$ tend vers $0$ coordonnée par coordonnée (pour $n$ fixé, $(e_k)_n = 0$ dès que $k > n$), mais $\|e_k\|_p = 1$ pour tout $k$. Elle n'a même aucune sous-suite convergente dans $\ell^p$, puisque $\|e_k - e_j\|_p = 2^{1/p}$ pour $k \neq j$ ($1$ si $p = +\infty$).`,
      },
      {
        statement: String.raw`Inverser le sens des inclusions : pour les suites, c'est $\ell^p \subset \ell^q$ quand $p \le q$, à l'opposé de ce qui se passe pour les espaces $L^p([0, 1])$.`,
        counterexample: String.raw`$\big(\frac{1}{n + 1}\big)_n \in \ell^2 \setminus \ell^1$ : une suite de carré sommable n'est pas forcément sommable. En revanche toute suite sommable est de carré sommable.`,
      },
      {
        statement: String.raw`Utiliser la densité de $c_{00}$ ou la dualité « $\ell^q = (\ell^p)'$ » pour $p = +\infty$.`,
        counterexample: String.raw`La suite constante égale à $1$ est à distance $1$ de $c_{00}$ dans $\ell^\infty$. Et la forme linéaire « limite », définie et continue sur le sous-espace des suites convergentes, se prolonge (par Hahn-Banach) en une forme linéaire continue sur $\ell^\infty$ qui est nulle sur tous les $e_n$ sans être nulle : elle n'est de la forme $\varphi_y$ pour aucun $y \in \ell^1$.`,
      },
      {
        statement: String.raw`Croire qu'une norme d'opérateur est toujours atteinte, comme en dimension finie.`,
        counterexample: String.raw`Voir l'exemple traité ci-dessous : l'opérateur diagonal de coefficients $\frac{n}{n + 1}$ est de norme $1$, mais $\|Tx\|_p < \|x\|_p$ pour tout $x \neq 0$. La boule unité fermée de $\ell^p$ n'est pas compacte.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $1 \le p < +\infty$ et $a = (a_n)_n \in \ell^\infty$. Pour $x \in \ell^p$, on pose $T_a x = (a_n x_n)_{n \in \mathbb{N}}$.

1. Montrer que $T_a$ est un endomorphisme continu de $\ell^p$ et que $\|T_a\| = \|a\|_\infty$.
2. On prend $a_n = \frac{n}{n + 1}$. Montrer que $\|T_a\| = 1$ mais que cette norme n'est pas atteinte : $\|T_a x\|_p < \|x\|_p$ pour tout $x \neq 0$.
3. On prend $a_n = \frac{1}{n + 1}$. Montrer que $T_a$ est injectif, d'image dense dans $\ell^p$, mais pas surjectif.`,
      solution: String.raw`**1.** $T_a$ est clairement linéaire. Pour $x \in \ell^p$ et tout $n$, $|a_n x_n|^p \le \|a\|_\infty^p \, |x_n|^p$. En sommant, $\sum_n |a_n x_n|^p$ converge et
$$\|T_a x\|_p \le \|a\|_\infty \, \|x\|_p.$$
Donc $T_a x \in \ell^p$, $T_a$ est continu et $\|T_a\| \le \|a\|_\infty$. Réciproquement, pour tout $n$, $T_a e_n = a_n e_n$ et $\|e_n\|_p = 1$, donc $\|T_a\| \ge \|T_a e_n\|_p = |a_n|$. En passant à la borne supérieure sur $n$ : $\|T_a\| \ge \|a\|_\infty$. Finalement $\|T_a\| = \|a\|_\infty$.

**2.** On a $0 \le \frac{n}{n + 1} < 1$ pour tout $n$ et $\frac{n}{n + 1} \to 1$, donc $\|a\|_\infty = 1$ et $\|T_a\| = 1$ d'après la question 1. Soit $x \neq 0$ dans $\ell^p$ : il existe $n_0$ tel que $x_{n_0} \neq 0$. Alors $a_{n_0}^p |x_{n_0}|^p < |x_{n_0}|^p$, et $a_n^p |x_n|^p \le |x_n|^p$ pour les autres indices, d'où
$$\|T_a x\|_p^p = \sum_{n=0}^{+\infty} a_n^p |x_n|^p < \sum_{n=0}^{+\infty} |x_n|^p = \|x\|_p^p.$$
La borne supérieure de $\frac{\|T_a x\|_p}{\|x\|_p}$ vaut $1$ (elle est approchée par $x = e_n$, pour lequel le quotient vaut $\frac{n}{n + 1}$), mais elle n'est atteinte en aucun $x$.

**3.** *Injectivité.* Si $T_a x = 0$, alors $\frac{x_n}{n + 1} = 0$ pour tout $n$, donc $x = 0$.

*Image dense.* Soit $y \in c_{00}$. La suite $x = \big((n + 1) y_n\big)_n$ est à support fini, donc dans $\ell^p$, et $T_a x = y$. L'image de $T_a$ contient donc $c_{00}$, qui est dense dans $\ell^p$ puisque $p < +\infty$.

*Non-surjectivité.* Posons $y_n = (n + 1)^{-1 - \frac{1}{p}}$. Alors $|y_n|^p = (n + 1)^{-(p + 1)}$ avec $p + 1 > 1$ : $y \in \ell^p$. Si $y = T_a x$, nécessairement $x_n = (n + 1) y_n = (n + 1)^{-1/p}$, donc $|x_n|^p = \frac{1}{n + 1}$, terme général de la série harmonique, divergente : $x \notin \ell^p$. Donc $y$ n'est pas dans l'image de $T_a$.

L'image de $T_a$ est ainsi un sous-espace dense et strict de $\ell^p$ : elle n'est pas fermée.`,
    },
  },
};

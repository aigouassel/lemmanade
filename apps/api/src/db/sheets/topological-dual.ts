import type { HandwrittenSheet } from "./define.ts";

export const TOPOLOGICAL_DUAL_COURSE: HandwrittenSheet = {
  notion: "topological-dual",
  kind: "course",
  content: {
    intro: String.raw`Le dual topologique d'un espace normé $E$ est l'espace de ses formes linéaires **continues**, muni de la norme d'opérateur. En dimension infinie, il est strictement plus petit que le dual algébrique, et c'est lui qui porte l'analyse : identifier le dual d'un espace classique, c'est décrire concrètement toutes les façons continues de « mesurer » ses vecteurs.`,
    definitions: [
      {
        term: "Dual topologique, norme duale",
        statement: String.raw`Soit $(E, \|\cdot\|)$ un espace vectoriel normé sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Son **dual topologique** est $E' = \mathcal{L}_c(E, \mathbb{K})$, l'espace des formes linéaires continues sur $E$, muni de la **norme duale**
$$\|f\|_{E'} = \sup_{\|x\| \le 1} |f(x)| = \sup_{x \neq 0} \frac{|f(x)|}{\|x\|}.$$
C'est la plus petite constante $C$ telle que $|f(x)| \le C \|x\|$ pour tout $x \in E$. On a $E' \subset E^*$ (dual algébrique), avec égalité si $E$ est de dimension finie.`,
      },
      {
        term: "Crochet de dualité",
        statement: String.raw`Pour $f \in E'$ et $x \in E$, on note $\langle f, x \rangle = f(x)$. Le crochet est bilinéaire et vérifie $|\langle f, x \rangle| \le \|f\|_{E'} \, \|x\|$.`,
      },
      {
        term: "Bidual et injection canonique",
        statement: String.raw`Le **bidual** de $E$ est $E'' = (E')'$. L'**injection canonique** $J : E \to E''$ associe à $x$ l'évaluation $J(x) : f \mapsto f(x)$. Elle est linéaire et $\|J(x)\|_{E''} \le \|x\|$, puisque $|f(x)| \le \|f\|_{E'} \|x\|$. Le théorème de Hahn-Banach montre que $J$ est en fait une isométrie (donc injective) ; $E$ est dit **réflexif** si $J$ est surjective.`,
      },
    ],
    theorems: [
      {
        name: "Le dual est un espace de Banach",
        statement: String.raw`Pour tout espace vectoriel normé $E$, **complet ou non**, $(E', \|\cdot\|_{E'})$ est un espace de Banach.`,
        proofIdea: String.raw`Si $(f_n)$ est de Cauchy dans $E'$, alors pour chaque $x$, $|f_n(x) - f_m(x)| \le \|f_n - f_m\| \, \|x\|$ : la suite $(f_n(x))$ est de Cauchy dans $\mathbb{K}$, complet, donc converge vers un $f(x)$. La limite $f$ est linéaire. En faisant tendre $m$ vers l'infini dans $|f_n(x) - f_m(x)| \le \varepsilon \|x\|$ (valable pour $n, m \ge N$), on obtient $|f_n(x) - f(x)| \le \varepsilon \|x\|$ : $f - f_N$ est continue, donc $f$ aussi, et $\|f_n - f\|_{E'} \le \varepsilon$ pour $n \ge N$. Seule la complétude de $\mathbb{K}$ a servi.`,
      },
      {
        name: "Continuité et noyau",
        statement: String.raw`Soit $f$ une forme linéaire sur un espace vectoriel normé $E$. Alors $f$ est continue si et seulement si $\ker f$ est fermé. Si $f$ n'est pas continue, $\ker f$ est dense dans $E$.`,
        proofIdea: String.raw`Si $f$ est continue, $\ker f = f^{-1}(\{0\})$ est fermé. Réciproquement, soit $f \neq 0$ de noyau fermé et $a$ tel que $f(a) = 1$ : comme $a \notin \ker f$ fermé, $\delta = d(a, \ker f) > 0$. Pour $x$ avec $f(x) \neq 0$, le vecteur $a - \frac{x}{f(x)}$ est dans $\ker f$, donc $\big\| \frac{x}{f(x)} \big\| \ge \delta$, soit $|f(x)| \le \frac{1}{\delta} \|x\|$. Enfin, l'adhérence de l'hyperplan $\ker f$ est un sous-espace qui le contient : c'est $\ker f$ ou $E$, et ce n'est pas $\ker f$ si celui-ci n'est pas fermé.`,
      },
      {
        name: "Distance à un hyperplan fermé",
        statement: String.raw`Soit $f \in E'$ non nulle. Pour tout $x \in E$,
$$d(x, \ker f) = \frac{|f(x)|}{\|f\|_{E'}}.$$`,
        proofIdea: String.raw`Pour $y \in \ker f$, $|f(x)| = |f(x - y)| \le \|f\| \, \|x - y\|$, d'où $d(x, \ker f) \ge \frac{|f(x)|}{\|f\|}$. Dans l'autre sens, pour tout $u$ tel que $f(u) \neq 0$, le vecteur $y = x - \frac{f(x)}{f(u)} u$ est dans $\ker f$ et $\|x - y\| = |f(x)| \frac{\|u\|}{|f(u)|}$ ; la borne inférieure de $\frac{\|u\|}{|f(u)|}$ sur ces $u$ vaut $\frac{1}{\|f\|}$.`,
      },
      {
        name: String.raw`Dual de $\ell^p$ et de $c_0$`,
        statement: String.raw`Soit $1 \le p < +\infty$ et $q$ l'exposant conjugué ($\frac{1}{p} + \frac{1}{q} = 1$, avec $q = +\infty$ si $p = 1$). Pour $y \in \ell^q$, la formule
$$\varphi_y(x) = \sum_{n=0}^{+\infty} x_n y_n$$
définit une forme linéaire continue sur $\ell^p$, et $y \mapsto \varphi_y$ est un isomorphisme **isométrique** de $\ell^q$ sur $(\ell^p)'$. De même, $y \mapsto \varphi_y$ est un isomorphisme isométrique de $\ell^1$ sur $(c_0)'$, où $c_0$ est l'espace des suites de limite nulle muni de $\|\cdot\|_\infty$.`,
        proofIdea: String.raw`L'inégalité de Hölder donne la convergence de la série et $\|\varphi_y\| \le \|y\|_q$ ; $y \mapsto \varphi_y$ est injective car $\varphi_y(e_n) = y_n$. Pour la surjectivité, soit $\varphi \in (\ell^p)'$ et $y_n = \varphi(e_n)$. Si $p > 1$, on teste $\varphi$ sur $x^{(N)} = \sum_{n \le N} s_n |y_n|^{q-1} e_n$, où $s_n$ est un scalaire de module $1$ tel que $s_n y_n = |y_n|$ : comme $(q-1)p = q$, on obtient $\sum_{n \le N} |y_n|^q \le \|\varphi\| \big( \sum_{n \le N} |y_n|^q \big)^{1/p}$, donc $\big( \sum_{n \le N} |y_n|^q \big)^{1/q} \le \|\varphi\|$ pour tout $N$ : $y \in \ell^q$ et $\|y\|_q \le \|\varphi\|$. Si $p = 1$, simplement $|y_n| = |\varphi(e_n)| \le \|\varphi\|$. Enfin $\varphi$ et $\varphi_y$ sont continues et coïncident sur les suites à support fini, denses dans $\ell^p$ car $p < +\infty$ : elles sont égales. Même schéma pour $c_0$, en testant sur $\sum_{n \le N} s_n e_n$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Sur $E = C([0, 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, l'évaluation $\delta_a : f \mapsto f(a)$ est continue, de norme $1$.`,
        explanation: String.raw`$|f(a)| \le \|f\|_\infty$ donne $\|\delta_a\| \le 1$, et la fonction constante $1$, de norme $1$, donne $\delta_a(1) = 1$ : la norme vaut $1$ et elle est atteinte.`,
      },
      {
        statement: String.raw`Contre-exemple : la continuité dépend de la norme. Sur $C([0, 1], \mathbb{R})$ muni de $\|f\|_1 = \int_0^1 |f(t)| \, dt$, l'évaluation $\delta_0$ n'est pas continue.`,
        explanation: String.raw`Pour $n \ge 1$, soit $f_n(t) = \max(0, 1 - nt)$. Alors $f_n(0) = 1$ et $\|f_n\|_1 = \frac{1}{2n}$ (aire d'un triangle de base $\frac{1}{n}$ et de hauteur $1$), donc $\frac{|\delta_0(f_n)|}{\|f_n\|_1} = 2n$ n'est pas borné. Par le théorème sur le noyau, l'hyperplan $\{f : f(0) = 0\}$ est dense dans $(C([0, 1]), \|\cdot\|_1)$.`,
      },
      {
        statement: String.raw`Cas limite : une norme duale n'est pas toujours atteinte. Sur $c_0$, la forme $f(x) = \sum_{n=0}^{+\infty} \frac{x_n}{2^{n+1}}$ est de norme $1$, mais $|f(x)| < 1$ pour tout $x$ de la boule unité fermée.`,
        explanation: String.raw`$f = \varphi_y$ avec $y_n = 2^{-(n+1)}$, donc $\|f\| = \|y\|_1 = 1$. Si $\|x\|_\infty \le 1$, comme $x_n \to 0$ il existe $N$ tel que $|x_N| < 1$, d'où $|f(x)| \le \sum_n \frac{|x_n|}{2^{n+1}} < \sum_n \frac{1}{2^{n+1}} = 1$. La boule unité fermée de $c_0$ n'est pas compacte : rien n'oblige le sup à être un max.`,
      },
      {
        statement: String.raw`Cas limite $p = +\infty$ : $y \mapsto \varphi_y$ est encore une isométrie de $\ell^1$ dans $(\ell^\infty)'$, mais elle n'est pas surjective.`,
        explanation: String.raw`L'isométrie s'obtient en testant $\varphi_y$ sur la suite bornée $(s_n)$ avec $s_n y_n = |y_n|$. La preuve de surjectivité, elle, s'effondre : les suites à support fini ne sont pas denses dans $\ell^\infty$ (leur adhérence est $c_0$). Et de fait, le théorème de Hahn-Banach (qui a sa propre fiche) fournit une forme linéaire continue sur $\ell^\infty$ qui prolonge la limite des suites convergentes : elle s'annule sur tous les $e_n$ sans être nulle, donc n'est aucune $\varphi_y$.`,
      },
    ],
  },
};

export const TOPOLOGICAL_DUAL_METHOD: HandwrittenSheet = {
  notion: "topological-dual",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une forme linéaire est continue, calculer sa norme duale, et décider si cette norme est atteinte.`,
    whenToUse: String.raw`L'énoncé donne une forme linéaire explicite (une intégrale, une série, une évaluation) sur un espace normé et demande sa continuité, sa norme, la distance d'un vecteur à son noyau, ou si le sup de la définition est un max.`,
    steps: [
      {
        title: "Majorer : trouver une constante",
        detail: String.raw`Établir $|f(x)| \le C \|x\|$ pour tout $x$, par l'inégalité triangulaire, Hölder ou Cauchy-Schwarz. Cela prouve la continuité et $\|f\|_{E'} \le C$. Soigner la majoration : on vise la meilleure constante.`,
      },
      {
        title: "Minorer : montrer que la constante est optimale",
        detail: String.raw`Repérer le cas d'égalité de la majoration. S'il fournit un vecteur $x_0 \neq 0$ de $E$ avec $|f(x_0)| = C \|x_0\|$, alors $\|f\| = C$ et la norme est atteinte. Sinon, l'approcher par une suite $(x_n)$ de $E$ avec $\|x_n\| \le 1$ et $|f(x_n)| \to C$ : cela suffit pour $\|f\| \ge C$.`,
      },
      {
        title: "Décider si la norme est atteinte",
        detail: String.raw`Supposer $\|x\| \le 1$ et $|f(x)| = \|f\|$, puis remonter la chaîne de majorations : chaque inégalité devient une égalité, ce qui détermine $x$. Si le $x$ obtenu n'appartient pas à $E$ (fonction discontinue, suite qui ne tend pas vers $0$), la norme n'est pas atteinte.`,
      },
      {
        title: "Exploiter la norme",
        detail: String.raw`Une fois $\|f\|$ connue : $d(x, \ker f) = \frac{|f(x)|}{\|f\|}$, et cette distance est atteinte pour un $x \notin \ker f$ si et seulement si la norme de $f$ l'est. Pour prouver au contraire qu'une forme n'est **pas** continue, exhiber une suite $(x_n)$ avec $\frac{|f(x_n)|}{\|x_n\|} \to +\infty$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`S'arrêter à la majoration : $|f(x)| \le C \|x\|$ donne seulement $\|f\| \le C$.`,
        counterexample: String.raw`Sur $\mathbb{R}^2$ euclidien, $f(x) = x_1 + x_2$ vérifie $|f(x)| \le |x_1| + |x_2| \le 2 \|x\|_2$, mais $\|f\| = \sqrt{2}$ (Cauchy-Schwarz, égalité en $(1, 1)$).`,
      },
      {
        statement: "Croire que le sup de la norme duale est toujours atteint.",
        counterexample: String.raw`Sur $c_0$, $f(x) = \sum_n \frac{x_n}{2^{n+1}}$ est de norme $1$ et $|f(x)| < 1$ sur toute la boule unité fermée. En dimension finie, la boule est compacte et le sup est toujours atteint.`,
      },
      {
        statement: "Oublier que la continuité dépend de la norme, ou croire qu'une forme linéaire est automatiquement continue.",
        counterexample: String.raw`Sur $\mathbb{R}[X]$ muni de $\|P\| = \max_k |a_k|$ (les $a_k$ étant les coefficients de $P$), la forme $P \mapsto P(1)$ n'est pas continue : $P_n = 1 + X + \dots + X^n$ vérifie $\|P_n\| = 1$ et $P_n(1) = n + 1$.`,
      },
      {
        statement: String.raw`Étendre l'identification $(\ell^p)' = \ell^q$ à $p = +\infty$.`,
        counterexample: String.raw`$(\ell^1)' = \ell^\infty$, mais $(\ell^\infty)'$ est strictement plus grand que $\ell^1$ : c'est le dual de $c_0$ qui s'identifie à $\ell^1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $E = C([0, 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$ et
$$\varphi(f) = \int_0^{1/2} f(t) \, dt - \int_{1/2}^1 f(t) \, dt.$$

1. Montrer que $\varphi \in E'$ et calculer $\|\varphi\|_{E'}$.
2. La norme de $\varphi$ est-elle atteinte ?
3. Soit $g(t) = t$. Calculer $d(g, \ker \varphi)$. Cette distance est-elle atteinte ?`,
      solution: String.raw`**1.** $\varphi$ est linéaire et, pour $f \in E$,
$$|\varphi(f)| \le \int_0^{1/2} |f(t)| \, dt + \int_{1/2}^1 |f(t)| \, dt = \int_0^1 |f(t)| \, dt \le \|f\|_\infty.$$
Donc $\varphi \in E'$ et $\|\varphi\| \le 1$. Il y aurait égalité pour la fonction valant $1$ sur $[0, \frac{1}{2}[$ et $-1$ sur $]\frac{1}{2}, 1]$, qui n'est pas continue : on l'approche. Pour $n \ge 2$, soit $f_n$ la fonction continue égale à $1$ sur $[0, \frac{1}{2} - \frac{1}{n}]$, à $-1$ sur $[\frac{1}{2} + \frac{1}{n}, 1]$ et à $n(\frac{1}{2} - t)$ entre les deux. On a $\|f_n\|_\infty = 1$ et
$$\int_0^{1/2} f_n = \Big( \frac{1}{2} - \frac{1}{n} \Big) + \int_{1/2 - 1/n}^{1/2} n \Big( \frac{1}{2} - t \Big) dt = \frac{1}{2} - \frac{1}{n} + \frac{1}{2n} = \frac{1}{2} - \frac{1}{2n}.$$
Comme $f_n(1 - t) = -f_n(t)$, on a $\int_{1/2}^1 f_n = -\big( \frac{1}{2} - \frac{1}{2n} \big)$, d'où $\varphi(f_n) = 1 - \frac{1}{n}$. Ainsi $\|\varphi\| \ge 1 - \frac{1}{n}$ pour tout $n \ge 2$, et finalement $\|\varphi\|_{E'} = 1$.

**2.** Non. Supposons $\|f\|_\infty \le 1$ et $|\varphi(f)| = 1$ ; quitte à remplacer $f$ par $-f$, $\varphi(f) = 1$. Alors
$$\int_0^{1/2} (1 - f(t)) \, dt + \int_{1/2}^1 (1 + f(t)) \, dt = 1 - \varphi(f) = 0.$$
Les deux intégrandes sont continues et positives (car $-1 \le f \le 1$) : elles sont nulles. Donc $f = 1$ sur $[0, \frac{1}{2}]$ et $f = -1$ sur $[\frac{1}{2}, 1]$, ce qui donne $f(\frac{1}{2}) = 1$ et $f(\frac{1}{2}) = -1$ : absurde. La norme de $\varphi$ n'est pas atteinte.

**3.** On calcule $\varphi(g) = \int_0^{1/2} t \, dt - \int_{1/2}^1 t \, dt = \frac{1}{8} - \frac{3}{8} = -\frac{1}{4}$. Par la formule de la distance à un hyperplan fermé,
$$d(g, \ker \varphi) = \frac{|\varphi(g)|}{\|\varphi\|} = \frac{1}{4}.$$
Cette distance n'est pas atteinte. Sinon, il existerait $h \in \ker \varphi$ avec $\|g - h\|_\infty = \frac{1}{4}$ ; la fonction $u = 4(g - h)$ vérifierait $\|u\|_\infty = 1$ et $|\varphi(u)| = 4 |\varphi(g)| = 1$, ce qui contredit la question 2. L'hyperplan fermé $\ker \varphi$ n'a donc pas de point le plus proche de $g$ : pas de théorème de projection hors du cadre hilbertien.`,
    },
  },
};

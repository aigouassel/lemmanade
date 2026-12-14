import type { HandwrittenSheet } from "./define.ts";

export const RIESZ_REPRESENTATION_COURSE: HandwrittenSheet = {
  notion: "riesz-representation",
  kind: "course",
  content: {
    intro: String.raw`Dans un espace de Hilbert, toute forme linéaire continue est le produit scalaire contre un vecteur fixé, unique. Ce théorème identifie l'espace à son dual et sert à construire des objets par dualité : adjoint d'un opérateur, solution faible d'une équation (Lax-Milgram), densité d'une mesure (Radon-Nikodym).`,
    definitions: [
      {
        term: "Forme linéaire continue, dual topologique",
        statement: String.raw`Soit $E$ un espace vectoriel normé sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Une forme linéaire $\varphi : E \to \mathbb{K}$ est continue si et seulement s'il existe $C \ge 0$ tel que $|\varphi(x)| \le C \|x\|$ pour tout $x \in E$. Le **dual topologique** $E'$ est l'espace des formes linéaires continues sur $E$, muni de la norme
$$\|\varphi\| = \sup_{\|x\| \le 1} |\varphi(x)|,$$
qui est la plus petite constante $C$ possible.`,
      },
      {
        term: "Forme linéaire associée à un vecteur",
        statement: String.raw`Soit $E$ un espace préhilbertien, le produit scalaire étant linéaire par rapport à la première variable. Pour $a \in E$, on note
$$\varphi_a : E \to \mathbb{K}, \qquad \varphi_a(x) = \langle x, a \rangle.$$
C'est une forme linéaire sur $E$. On dit qu'une forme linéaire $\varphi$ est **représentée** par $a$ si $\varphi = \varphi_a$.`,
      },
      {
        term: "Adjoint d'un opérateur continu",
        statement: String.raw`Soit $H$ un espace de Hilbert et $T : H \to H$ linéaire continue. Un **adjoint** de $T$ est une application $T^* : H \to H$ telle que
$$\forall x, y \in H, \qquad \langle Tx, y \rangle = \langle x, T^* y \rangle.$$
Son existence et son unicité sont une conséquence du théorème de Riesz.`,
      },
    ],
    theorems: [
      {
        name: "La forme associée à un vecteur est continue, de même norme",
        statement: String.raw`Soit $E$ un espace préhilbertien et $a \in E$. La forme linéaire $\varphi_a : x \mapsto \langle x, a \rangle$ est continue et $\|\varphi_a\| = \|a\|$. De plus, si $\varphi_a = \varphi_b$, alors $a = b$.`,
        proofIdea: String.raw`L'inégalité de Cauchy-Schwarz donne $|\langle x, a \rangle| \le \|a\| \, \|x\|$, donc $\|\varphi_a\| \le \|a\|$. Si $a \neq 0$, le vecteur unitaire $x = a / \|a\|$ donne $\varphi_a(x) = \|a\|$ : la borne est atteinte. Enfin, si $\langle x, a - b \rangle = 0$ pour tout $x$, le choix $x = a - b$ donne $\|a - b\|^2 = 0$.`,
      },
      {
        name: "Théorème de représentation de Riesz (Riesz-Fréchet)",
        statement: String.raw`Soit $H$ un espace de Hilbert et $\varphi \in H'$ une forme linéaire **continue** sur $H$. Il existe un unique $a \in H$ tel que
$$\forall x \in H, \qquad \varphi(x) = \langle x, a \rangle.$$
De plus $\|\varphi\| = \|a\|$.`,
        proofIdea: String.raw`Si $\varphi = 0$, $a = 0$ convient. Sinon, $F = \ker \varphi$ est un sous-espace fermé (par continuité) et distinct de $H$ : le théorème de projection donne $H = F \oplus F^\perp$, donc $F^\perp \neq \{0\}$. On choisit $u \in F^\perp$ unitaire. Pour tout $x \in H$, le vecteur $\varphi(x) u - \varphi(u) x$ est dans $F$, donc orthogonal à $u$ :
$$0 = \langle \varphi(x) u - \varphi(u) x, u \rangle = \varphi(x) - \varphi(u) \langle x, u \rangle.$$
Ainsi $\varphi(x) = \langle x, a \rangle$ avec $a = \overline{\varphi(u)} \, u$. L'unicité et l'égalité des normes viennent du théorème précédent.`,
      },
      {
        name: "Identification d'un espace de Hilbert à son dual",
        statement: String.raw`Soit $H$ un espace de Hilbert. L'application $J : H \to H'$, $a \mapsto \varphi_a$, est une bijection isométrique. Elle est linéaire si $\mathbb{K} = \mathbb{R}$ et semi-linéaire si $\mathbb{K} = \mathbb{C}$ : $J(a + b) = J(a) + J(b)$ et $J(\lambda a) = \overline{\lambda} J(a)$.`,
        proofIdea: String.raw`L'égalité $\|\varphi_a\| = \|a\|$ donne le caractère isométrique, donc l'injectivité ; la surjectivité est exactement le théorème de Riesz. La semi-linéarité vient de celle du produit scalaire par rapport à la seconde variable : $\langle x, \lambda a \rangle = \overline{\lambda} \langle x, a \rangle$.`,
      },
      {
        name: "Prolongement d'une forme linéaire continue",
        statement: String.raw`Soit $H$ un espace de Hilbert, $F$ un sous-espace vectoriel de $H$ (non nécessairement fermé) et $\varphi$ une forme linéaire continue sur $F$. Il existe une unique forme linéaire continue $\psi$ sur $H$ qui prolonge $\varphi$ et vérifie $\|\psi\| = \|\varphi\|$.`,
        proofIdea: String.raw`$\varphi$, uniformément continue, se prolonge de façon unique à $\overline{F}$ en une forme linéaire continue de même norme. $\overline{F}$ est un espace de Hilbert : Riesz y fournit $a \in \overline{F}$ avec $\varphi = \langle \cdot, a \rangle$ sur $F$ et $\|a\| = \|\varphi\|$. On pose $\psi = \langle \cdot, a \rangle$ sur $H$. Unicité : un autre prolongement continu s'écrit $\langle \cdot, b \rangle$ avec $b - a \in F^\perp$, et comme $a \in \overline{F}$, Pythagore donne $\|b\|^2 = \|a\|^2 + \|b - a\|^2$ ; l'égalité des normes impose $b = a$.`,
      },
      {
        name: "Existence et unicité de l'adjoint",
        statement: String.raw`Soit $H$ un espace de Hilbert et $T : H \to H$ linéaire continue. Il existe une unique application $T^* : H \to H$ telle que $\langle Tx, y \rangle = \langle x, T^* y \rangle$ pour tous $x, y \in H$. Elle est linéaire, continue, et vérifie $\|T^*\| = \|T\|$ et $(T^*)^* = T$.`,
        proofIdea: String.raw`À $y$ fixé, $x \mapsto \langle Tx, y \rangle$ est une forme linéaire continue, de norme au plus $\|T\| \, \|y\|$ : Riesz fournit un unique vecteur, noté $T^* y$, qui la représente, avec $\|T^* y\| \le \|T\| \, \|y\|$. La linéarité de $T^*$ résulte de l'unicité du représentant. La relation de définition, conjuguée, montre que $T$ est l'adjoint de $T^*$, d'où $\|T\| \le \|T^*\|$ par le même argument.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Formes linéaires continues sur $\ell^2(\mathbb{N}, \mathbb{C})$.`,
        explanation: String.raw`Ce sont exactement les $u \mapsto \sum_{n=0}^{+\infty} u_n \overline{a_n}$ avec $a \in \ell^2$, de norme $\|a\|_2$. Par exemple $\varphi(u) = \sum_{n=0}^{+\infty} \frac{u_n}{n+1}$ est représentée par $a = \big(\frac{1}{n+1}\big)_{n \in \mathbb{N}}$, et
$$\|\varphi\| = \Big(\sum_{n=0}^{+\infty} \frac{1}{(n+1)^2}\Big)^{1/2} = \frac{\pi}{\sqrt{6}}.$$`,
      },
      {
        statement: String.raw`Formes linéaires continues sur $L^2(0, 1)$ complexe.`,
        explanation: String.raw`Pour $g \in L^2(0, 1)$, la forme $\varphi(f) = \int_0^1 f(t) g(t) \, dt$ est continue et représentée par $a = \overline{g}$ (et non par $g$), puisque $\langle f, a \rangle = \int_0^1 f \, \overline{a}$ ; sa norme est $\|g\|_2$. Le théorème de Riesz affirme qu'il n'y en a pas d'autres. Par exemple $f \mapsto \int_0^{1/2} f(t) \, dt$ est représentée par l'indicatrice de $[0, \frac{1}{2}]$ et sa norme vaut $\frac{1}{\sqrt{2}}$.`,
      },
      {
        statement: String.raw`La complétude est indispensable : les suites à support fini.`,
        explanation: String.raw`Soit $E$ le sous-espace de $\ell^2(\mathbb{N}, \mathbb{R})$ formé des suites nulles à partir d'un certain rang, muni du produit scalaire de $\ell^2$. La forme $\varphi(u) = \sum_{n} \frac{u_n}{n+1}$ est continue sur $E$ (Cauchy-Schwarz). Si elle était représentée par un $a \in E$, on aurait $a_n = \langle e_n, a \rangle = \varphi(e_n) = \frac{1}{n+1} \neq 0$ pour tout $n$, où $e_n$ est la suite valant $1$ au rang $n$ et $0$ ailleurs : $a$ ne serait pas à support fini. Aucun vecteur de $E$ ne représente $\varphi$.`,
      },
      {
        statement: String.raw`La continuité est indispensable : l'évaluation en un point.`,
        explanation: String.raw`Sur $E = C([0, 1], \mathbb{R})$ muni de $\langle f, g \rangle = \int_0^1 f g$, la forme linéaire $\delta : f \mapsto f(0)$ n'est pas continue : pour $f_n(t) = \max(0, 1 - nt)$, $n \ge 1$, on a $\delta(f_n) = 1$ alors que $\|f_n\|^2 = \int_0^{1/n} (1 - nt)^2 \, dt = \frac{1}{3n} \to 0$. Elle n'est donc représentée par aucune fonction, puisque toute forme $\langle \cdot, a \rangle$ est continue. Sur $L^2(0, 1)$, elle n'est même pas définie.`,
      },
    ],
  },
};

export const RIESZ_REPRESENTATION_METHOD: HandwrittenSheet = {
  notion: "riesz-representation",
  kind: "method",
  content: {
    goal: String.raw`Déterminer le vecteur qui représente une forme linéaire continue sur un espace de Hilbert, en déduire sa norme et son noyau, ou utiliser le théorème de Riesz pour obtenir l'existence et l'unicité d'un objet défini par dualité.`,
    whenToUse: String.raw`L'énoncé demande la norme d'une forme linéaire sur un espace de Hilbert, la distance à un hyperplan fermé, ou l'existence d'un unique $a$ tel que $\varphi(x) = \langle x, a \rangle$ pour tout $x$ ; plus généralement, dès qu'une quantité dépend linéairement et continûment d'un vecteur d'un espace de Hilbert.`,
    steps: [
      {
        title: "Vérifier les hypothèses",
        detail: String.raw`L'espace $H$ est complet pour la norme **du produit scalaire considéré**, $\varphi$ est définie sur $H$ tout entier, linéaire, et continue : établir une majoration $|\varphi(x)| \le C \|x\|$, le plus souvent par l'inégalité de Cauchy-Schwarz.`,
      },
      {
        title: "Écrire la forme comme un produit scalaire",
        detail: String.raw`Transformer l'expression de $\varphi(x)$ (interversion de sommes ou d'intégrales, intégration par parties) jusqu'à lire $\varphi(x) = \langle x, a \rangle$. Dans le cas complexe, le représentant porte une conjugaison ; si le produit scalaire a un poids, il faut en tenir compte. On peut aussi tester $\varphi$ sur une famille simple : $\langle e, a \rangle = \varphi(e)$ donne des informations sur $a$.`,
      },
      {
        title: "Contrôler le candidat",
        detail: String.raw`Vérifier que $a$ appartient bien à $H$ (par exemple $\sum |a_n|^2 < +\infty$, ou $a \in L^2$) et que l'égalité $\varphi(x) = \langle x, a \rangle$ vaut pour **tout** $x \in H$. L'unicité garantit alors que c'est le représentant.`,
      },
      {
        title: "Exploiter le représentant",
        detail: String.raw`On a $\|\varphi\| = \|a\|$, et pour $a \neq 0$ la borne supérieure sur la boule unité est atteinte en $a / \|a\|$. Le noyau est l'hyperplan fermé $\ker \varphi = \{a\}^\perp$, donc $(\ker \varphi)^\perp = \mathbb{K} a$ : la projection orthogonale de $x$ sur $\ker \varphi$ est $x - \frac{\varphi(x)}{\|a\|^2} a$, et
$$d(x, \ker \varphi) = \frac{|\varphi(x)|}{\|a\|}.$$`,
      },
    ],
    pitfalls: [
      {
        statement: "Appliquer le théorème dans un espace préhilbertien qui n'est pas complet.",
        counterexample: String.raw`Sur l'espace des suites réelles à support fini, muni du produit scalaire de $\ell^2$, la forme continue $u \mapsto \sum_n \frac{u_n}{n+1}$ n'est représentée par aucune suite à support fini : son représentant dans $\ell^2$ est $\big(\frac{1}{n+1}\big)_n$.`,
      },
      {
        statement: "Oublier la conjugaison dans le cas complexe.",
        counterexample: String.raw`Sur $H = \mathbb{C}$ muni de $\langle z, w \rangle = z \overline{w}$, la forme $\varphi(z) = iz$ est représentée par $a = -i$ et non par $i$ : $\langle z, -i \rangle = z \, \overline{(-i)} = iz$, alors que $\langle z, i \rangle = -iz$.`,
      },
      {
        statement: "Lire le représentant sans regarder quel produit scalaire est utilisé : il en dépend.",
        counterexample: String.raw`Sur $\mathbb{R}^2$ muni de $\langle x, y \rangle = x_1 y_1 + 2 x_2 y_2$, la forme $\varphi(x) = x_1 + x_2$ est représentée par $a = (1, \frac{1}{2})$, et non par $(1, 1)$ ; sa norme est $\|a\| = \sqrt{1 + 2 \cdot \frac{1}{4}} = \sqrt{\frac{3}{2}}$, et non $\sqrt{2}$.`,
      },
      {
        statement: "Croire qu'une expression « en forme de produit scalaire » définit une forme linéaire continue, sans vérifier que le candidat est dans l'espace.",
        counterexample: String.raw`Sur $L^2(0, 1)$, la formule $\varphi(f) = \int_0^1 \frac{f(t)}{\sqrt{t}} \, dt$ ferait intervenir $a(t) = \frac{1}{\sqrt{t}}$, qui n'est pas dans $L^2(0, 1)$. Et $\varphi$ n'est pas définie partout : $f(t) = \frac{1}{\sqrt{t} \, (1 + |\ln t|)}$ est dans $L^2(0, 1)$, car $\int_0^1 \frac{dt}{t (1 + |\ln t|)^2} = \int_0^{+\infty} \frac{ds}{(1 + s)^2} = 1$, mais $\int_0^1 \frac{f(t)}{\sqrt{t}} \, dt = \int_0^{+\infty} \frac{ds}{1 + s} = +\infty$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $H = L^2(0, 1)$ réel, muni de $\langle f, g \rangle = \int_0^1 f g$. Pour $f \in H$, on pose
$$\varphi(f) = \int_0^1 \Big( \int_0^x f(t) \, dt \Big) dx.$$

1. Montrer que $\varphi$ est une forme linéaire continue sur $H$ et déterminer l'unique $a \in H$ tel que $\varphi = \langle \cdot, a \rangle$.
2. Calculer $\|\varphi\|$ et donner une fonction $f$ de norme $1$ telle que $\varphi(f) = \|\varphi\|$.
3. Soit $\mathbf{1}$ la fonction constante égale à $1$. Calculer la projection orthogonale de $\mathbf{1}$ sur $\ker \varphi$ et la distance de $\mathbf{1}$ à $\ker \varphi$.`,
      solution: String.raw`**1.** Soit $f \in H$. Par Cauchy-Schwarz, $\int_0^1 |f| \le \|f\|_2$, donc $f$ est intégrable sur $]0, 1[$ et $x \mapsto \int_0^x f(t) \, dt$ est bien définie, continue et bornée par $\|f\|_2$. Ainsi $\varphi(f)$ a un sens, $\varphi$ est linéaire et $|\varphi(f)| \le \|f\|_2$ : $\varphi$ est continue. Comme $H$ est un espace de Hilbert, le théorème de Riesz assure l'existence et l'unicité de $a$.

Pour le calculer, on écrit $\varphi(f)$ comme une intégrale double sur le triangle $\{(t, x) : 0 < t < x < 1\}$. La fonction $(t, x) \mapsto |f(t)|$ y est intégrable (son intégrale est majorée par $\int_0^1 |f|$), donc le théorème de Fubini s'applique :
$$\varphi(f) = \int_0^1 f(t) \Big( \int_t^1 dx \Big) dt = \int_0^1 f(t) (1 - t) \, dt = \langle f, a \rangle, \qquad a(t) = 1 - t.$$
La fonction $a$ est continue sur $[0, 1]$, donc dans $H$, et l'égalité vaut pour tout $f \in H$ : c'est le représentant de $\varphi$.

**2.** Par le théorème de Riesz,
$$\|\varphi\|^2 = \|a\|_2^2 = \int_0^1 (1 - t)^2 \, dt = \frac{1}{3}, \qquad \|\varphi\| = \frac{1}{\sqrt{3}}.$$
(La majoration $|\varphi(f)| \le \|f\|_2$ de la question 1 n'était donc pas optimale.) La borne est atteinte en $f = \frac{a}{\|a\|_2}$, soit $f(t) = \sqrt{3} \, (1 - t)$ : $\|f\|_2 = 1$ et $\varphi(f) = \frac{\|a\|_2^2}{\|a\|_2} = \frac{1}{\sqrt{3}}$.

**3.** On a $\ker \varphi = \{a\}^\perp$, sous-espace fermé dont l'orthogonal est la droite $\mathbb{R} a$. La projection orthogonale de $\mathbf{1}$ sur $\mathbb{R} a$ est $\frac{\langle \mathbf{1}, a \rangle}{\|a\|_2^2} \, a$, avec
$$\langle \mathbf{1}, a \rangle = \varphi(\mathbf{1}) = \int_0^1 (1 - t) \, dt = \frac{1}{2}, \qquad \frac{\langle \mathbf{1}, a \rangle}{\|a\|_2^2} = \frac{1/2}{1/3} = \frac{3}{2}.$$
La projection de $\mathbf{1}$ sur $\ker \varphi$ est donc
$$p(t) = 1 - \frac{3}{2} (1 - t) = \frac{3t - 1}{2}.$$
Vérification : $\varphi(p) = \int_0^1 \frac{3t - 1}{2} (1 - t) \, dt = \frac{1}{2} \int_0^1 (-3t^2 + 4t - 1) \, dt = \frac{1}{2} (-1 + 2 - 1) = 0$, donc $p \in \ker \varphi$, et $\mathbf{1} - p = \frac{3}{2} a$ est orthogonal à $\ker \varphi$.

Enfin
$$d(\mathbf{1}, \ker \varphi) = \|\mathbf{1} - p\|_2 = \frac{3}{2} \|a\|_2 = \frac{3}{2} \cdot \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{2},$$
ce qui est bien la valeur $\frac{|\varphi(\mathbf{1})|}{\|a\|_2} = \frac{1/2}{1/\sqrt{3}}$.`,
    },
  },
};

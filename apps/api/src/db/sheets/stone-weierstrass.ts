import type { HandwrittenSheet } from "./define.ts";

export const STONE_WEIERSTRASS_COURSE: HandwrittenSheet = {
  notion: "stone-weierstrass",
  kind: "course",
  content: {
    intro: String.raw`Sur un compact, toute fonction continue est limite uniforme de fonctions « simples » : polynômes sur un segment, polynômes trigonométriques pour les fonctions périodiques, et plus généralement toute algèbre de fonctions qui sépare les points. Ce théorème de densité permet de ramener une propriété de toutes les fonctions continues à sa vérification sur une famille explicite.`,
    definitions: [
      {
        term: String.raw`Sous-algèbre de $C(K, \mathbb{R})$`,
        statement: String.raw`Soit $K$ un espace compact non vide. On munit l'espace $C(K, \mathbb{R})$ des fonctions continues de $K$ dans $\mathbb{R}$ de la norme $\|f\|_\infty = \sup_{x \in K} |f(x)|$ (la convergence pour cette norme est la convergence uniforme sur $K$). Une **sous-algèbre** de $C(K, \mathbb{R})$ est un sous-espace vectoriel $A$ stable par produit : si $f, g \in A$, alors $fg \in A$. Même définition dans $C(K, \mathbb{C})$.`,
      },
      {
        term: "Partie séparante",
        statement: String.raw`Une partie $A$ de $C(K, \mathbb{R})$ ou de $C(K, \mathbb{C})$ **sépare les points** de $K$ si, pour tous $x \neq y$ dans $K$, il existe $f \in A$ telle que $f(x) \neq f(y)$. Il suffit pour cela que $A$ contienne une fonction injective.`,
      },
      {
        term: "Partie stable par conjugaison",
        statement: String.raw`Une partie $A$ de $C(K, \mathbb{C})$ est **stable par conjugaison** (ou auto-conjuguée) si, pour toute $f \in A$, la fonction $\overline{f} : x \mapsto \overline{f(x)}$ est dans $A$.`,
      },
      {
        term: "Polynôme trigonométrique",
        statement: String.raw`Un **polynôme trigonométrique** est une fonction de $\mathbb{R}$ dans $\mathbb{C}$ de la forme $t \mapsto \sum_{n = -N}^{N} c_n e^{int}$, avec $N \in \mathbb{N}$ et $c_n \in \mathbb{C}$. Elle est continue et $2\pi$-périodique.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Weierstrass",
        statement: String.raw`Toute fonction continue $f : [a, b] \to \mathbb{R}$ est limite uniforme sur $[a, b]$ d'une suite de fonctions polynomiales : pour tout $\varepsilon > 0$, il existe un polynôme $P$ tel que $\sup_{x \in [a, b]} |f(x) - P(x)| \le \varepsilon$.`,
        proofIdea: String.raw`Par changement de variable affine, on se ramène à $[0, 1]$. On pose $B_n f(x) = \sum_{k=0}^{n} \binom{n}{k} f\big(\tfrac{k}{n}\big) x^k (1 - x)^{n - k}$ (polynômes de Bernstein) : c'est l'espérance de $f(S_n / n)$ où $S_n$ suit la loi binomiale de paramètres $n$ et $x$. Comme $S_n / n$ a pour espérance $x$ et pour variance $\frac{x(1 - x)}{n} \le \frac{1}{4n}$, l'inégalité de Bienaymé-Tchebychev montre que $S_n / n$ est proche de $x$ avec une probabilité proche de $1$, uniformément en $x$. On coupe alors la somme en deux : les $k$ tels que $|\frac{k}{n} - x| \le \delta$, contrôlés par l'uniforme continuité de $f$ (Heine), et les autres, contrôlés par $2\|f\|_\infty \cdot \frac{1}{4n\delta^2}$.`,
      },
      {
        name: "Lemme : l'adhérence est stable par max et min",
        statement: String.raw`Soit $A$ une sous-algèbre de $C(K, \mathbb{R})$ contenant les fonctions constantes. Alors son adhérence $\overline{A}$ pour $\|\cdot\|_\infty$ est une sous-algèbre, et si $f, g \in \overline{A}$, alors $|f|$, $\max(f, g)$ et $\min(f, g)$ sont dans $\overline{A}$.`,
        proofIdea: String.raw`$\overline{A}$ est une sous-algèbre car la somme et le produit sont continus pour $\|\cdot\|_\infty$. Soit $f \in \overline{A}$ non nulle et $h = f / \|f\|_\infty$, à valeurs dans $[-1, 1]$. Par le théorème de Weierstrass, il existe des polynômes $P_n$ qui convergent uniformément vers $t \mapsto \sqrt{t}$ sur $[0, 1]$ ; alors $P_n(h^2) \in \overline{A}$ converge uniformément vers $\sqrt{h^2} = |h|$, donc $|h| \in \overline{A}$ puisque $\overline{A}$ est fermée, et $|f| = \|f\|_\infty |h|$ aussi. On conclut avec $\max(f, g) = \frac{1}{2}(f + g + |f - g|)$ et $\min(f, g) = \frac{1}{2}(f + g - |f - g|)$.`,
      },
      {
        name: "Théorème de Stone-Weierstrass (cas réel)",
        statement: String.raw`Soit $K$ un espace compact non vide et $A$ une sous-algèbre de $C(K, \mathbb{R})$ qui
- contient les fonctions constantes,
- sépare les points de $K$.

Alors $A$ est dense dans $(C(K, \mathbb{R}), \|\cdot\|_\infty)$ : toute fonction continue sur $K$ est limite uniforme d'une suite d'éléments de $A$.`,
        proofIdea: String.raw`**Interpolation en deux points.** Si $x \neq y$ et $\alpha, \beta \in \mathbb{R}$, on choisit $u \in A$ avec $u(x) \neq u(y)$ : la fonction $h = \alpha + (\beta - \alpha) \frac{u - u(x)}{u(y) - u(x)}$ est dans $A$ et vérifie $h(x) = \alpha$, $h(y) = \beta$.

**Deux extractions.** Soit $f \in C(K, \mathbb{R})$ et $\varepsilon > 0$. Fixons $x \in K$. Pour chaque $y$, soit $h_{x, y} \in A$ qui coïncide avec $f$ en $x$ et en $y$ (pour $y = x$, la constante $f(x)$ convient). Les ouverts $\{h_{x, y} < f + \varepsilon\}$, qui contiennent $y$, recouvrent $K$ : par compacité, un nombre fini suffit, et le minimum $g_x$ des $h_{x, y}$ correspondants est dans $\overline{A}$ (lemme), vérifie $g_x(x) = f(x)$ et $g_x < f + \varepsilon$ sur $K$. Les ouverts $\{g_x > f - \varepsilon\}$, qui contiennent $x$, recouvrent $K$ : le maximum $g$ d'un nombre fini de $g_x$ est dans $\overline{A}$ et vérifie $f - \varepsilon < g < f + \varepsilon$. Donc $f \in \overline{A}$.`,
      },
      {
        name: "Théorème de Stone-Weierstrass (cas complexe)",
        statement: String.raw`Soit $K$ un espace compact non vide et $A$ une sous-algèbre de $C(K, \mathbb{C})$ qui contient les fonctions constantes, sépare les points de $K$ et est **stable par conjugaison**. Alors $A$ est dense dans $(C(K, \mathbb{C}), \|\cdot\|_\infty)$.`,
        proofIdea: String.raw`Soit $A_{\mathbb{R}}$ l'ensemble des fonctions de $A$ à valeurs réelles : c'est une sous-algèbre de $C(K, \mathbb{R})$ contenant les constantes réelles. Pour $f \in A$, $\operatorname{Re} f = \frac{1}{2}(f + \overline{f})$ et $\operatorname{Im} f = \frac{1}{2i}(f - \overline{f})$ sont dans $A_{\mathbb{R}}$ grâce à la stabilité par conjugaison ; si $f(x) \neq f(y)$, l'une des deux sépare $x$ et $y$, donc $A_{\mathbb{R}}$ sépare les points. Par le cas réel, $A_{\mathbb{R}}$ est dense dans $C(K, \mathbb{R})$ : pour $f \in C(K, \mathbb{C})$, on approche $\operatorname{Re} f$ par $u$ et $\operatorname{Im} f$ par $v$ dans $A_{\mathbb{R}}$, et $u + iv \in A$ approche $f$.`,
      },
      {
        name: "Corollaire : densité des polynômes trigonométriques",
        statement: String.raw`Toute fonction continue et $2\pi$-périodique $f : \mathbb{R} \to \mathbb{C}$ est limite uniforme sur $\mathbb{R}$ d'une suite de polynômes trigonométriques.

(Cela ne dit pas que la série de Fourier de $f$ converge uniformément vers $f$ : les polynômes approchants ne sont pas en général les sommes partielles de Fourier.)`,
        proofIdea: String.raw`Soit $\mathbb{U}$ le cercle unité de $\mathbb{C}$, compact. Une fonction continue $2\pi$-périodique s'écrit de façon unique $f(t) = F(e^{it})$ avec $F \in C(\mathbb{U}, \mathbb{C})$, et $\sup_{\mathbb{R}} |f| = \|F\|_\infty$. Les polynômes trigonométriques correspondent à $A = \mathrm{Vect}(z \mapsto z^n,\ n \in \mathbb{Z})$ : c'est une sous-algèbre ($z^n z^m = z^{n + m}$), elle contient les constantes ($n = 0$), sépare les points ($z \mapsto z$ est injective) et est stable par conjugaison car $\overline{z^n} = z^{-n}$ sur $\mathbb{U}$. Le cas complexe donne la densité.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Fonctions à variables séparées : si $K$ et $L$ sont deux espaces métriques compacts non vides, les fonctions $(x, y) \mapsto \sum_{i=1}^{n} f_i(x) g_i(y)$, avec $f_i \in C(K, \mathbb{R})$ et $g_i \in C(L, \mathbb{R})$, sont denses dans $C(K \times L, \mathbb{R})$.`,
        explanation: String.raw`$K \times L$ est compact. Ces fonctions forment une sous-algèbre (le produit de deux telles sommes en est une) qui contient les constantes. Elle sépare les points : si $(x, y) \neq (x', y')$, par exemple $x \neq x'$, la fonction $(s, t) \mapsto d(s, x)$ vaut $0$ en $(x, y)$ et $d(x', x) > 0$ en $(x', y')$. De même, les polynômes en $d$ variables sont denses dans $C(K, \mathbb{R})$ pour tout compact non vide $K$ de $\mathbb{R}^d$.`,
      },
      {
        statement: String.raw`Sans les constantes : dans $C([0, 1], \mathbb{R})$, l'algèbre $A = \{P \text{ polynomiale} : P(0) = 0\}$ sépare les points mais n'est pas dense.`,
        explanation: String.raw`$x \mapsto x$ est dans $A$ et est injective. Mais toute limite uniforme d'éléments de $A$ s'annule en $0$ : la fonction constante $1$ est à distance $\ge 1$ de $A$. L'adhérence est exactement $\{f \in C([0, 1], \mathbb{R}) : f(0) = 0\}$ : si $f(0) = 0$ et si des polynômes $P_n$ convergent uniformément vers $f$, alors $P_n - P_n(0) \in A$ converge aussi uniformément vers $f$, car $P_n(0) \to 0$.`,
      },
      {
        statement: String.raw`Cas complexe sans conjugaison : sur le cercle unité $\mathbb{U}$, les fonctions polynomiales $z \mapsto \sum_{k=0}^{n} a_k z^k$ forment une sous-algèbre de $C(\mathbb{U}, \mathbb{C})$ qui contient les constantes et sépare les points, mais qui n'est pas dense.`,
        explanation: String.raw`La fonction $z \mapsto \overline{z}$ n'est pas limite uniforme de polynômes en $z$. Pour tout polynôme $P$, $\frac{1}{2\pi} \int_0^{2\pi} P(e^{it}) e^{it} \, dt = 0$ (chaque terme $e^{i(k+1)t}$, $k \ge 0$, est d'intégrale nulle), alors que $\frac{1}{2\pi} \int_0^{2\pi} \overline{e^{it}} \, e^{it} \, dt = 1$. Donc
$$1 = \left| \frac{1}{2\pi} \int_0^{2\pi} \big(\overline{e^{it}} - P(e^{it})\big) e^{it} \, dt \right| \le \sup_{z \in \mathbb{U}} |\overline{z} - P(z)|.$$`,
      },
      {
        statement: String.raw`La compacité est indispensable : une limite uniforme sur $\mathbb{R}$ de fonctions polynomiales est polynomiale.`,
        explanation: String.raw`Si $(P_n)$ converge uniformément sur $\mathbb{R}$ vers $f$, il existe $N$ tel que $\sup_{\mathbb{R}} |P_n - P_N| \le 1$ pour $n \ge N$. Un polynôme borné sur $\mathbb{R}$ est constant : $P_n = P_N + c_n$ avec $c_n = P_n(0) - P_N(0) \to f(0) - P_N(0)$. Donc $f = P_N + c$ est polynomiale. Ainsi $\sin$ ou $\exp$ ne sont pas limites uniformes de polynômes sur $\mathbb{R}$, alors qu'elles le sont sur tout segment.`,
      },
    ],
  },
};

export const STONE_WEIERSTRASS_METHOD: HandwrittenSheet = {
  notion: "stone-weierstrass",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une famille de fonctions est dense dans $C(K)$ pour la norme uniforme, puis exploiter cette densité pour étendre à toutes les fonctions continues une propriété vérifiée sur la famille.`,
    whenToUse: String.raw`L'énoncé demande une approximation uniforme par des polynômes, des exponentielles, des polynômes trigonométriques, des fonctions à variables séparées ; ou bien une hypothèse porte sur une famille dénombrable de « moments » ($\int f(x) x^n \, dx = 0$ pour tout $n$) et l'on veut en déduire $f = 0$ ou une identité valable pour toute fonction continue.`,
    steps: [
      {
        title: "Identifier le compact et l'algèbre",
        detail: String.raw`Préciser le compact $K$ et la famille $A$. Si la famille donnée n'est pas un espace vectoriel, prendre l'espace vectoriel qu'elle engendre, et vérifier la stabilité par produit sur les générateurs : par exemple $e^{-nx} e^{-mx} = e^{-(n+m)x}$.`,
      },
      {
        title: "Se ramener à un compact si nécessaire",
        detail: String.raw`Sur un domaine non compact, le théorème ne s'applique pas directement. Un changement de variable (par exemple $u = e^{-x}$, qui envoie $[0, +\infty[$ sur $]0, 1]$) transporte le problème sur un segment, à condition que les fonctions considérées se prolongent par continuité au point ajouté (ici : qu'elles aient une limite finie en $+\infty$).`,
      },
      {
        title: "Vérifier les hypothèses une à une",
        detail: String.raw`**Constantes** : la fonction $1$ est dans $A$. **Séparation** : exhiber une fonction injective de $A$, ou, pour $x \neq y$ donnés, une fonction de $A$ qui les distingue. **Cas complexe** : vérifier en plus que $\overline{f} \in A$ pour $f$ parcourant les générateurs.`,
      },
      {
        title: "Exploiter la densité",
        detail: String.raw`Une application linéaire continue pour $\|\cdot\|_\infty$ qui s'annule sur $A$ s'annule sur $C(K)$. Schéma typique : si $\int_K f p = 0$ pour tout $p \in A$, on choisit $p_k \in A$ avec $\|f - p_k\|_\infty \to 0$ et l'on écrit $\int_K f^2 = \int_K f (f - p_k) \to 0$, d'où $f = 0$ si $f$ est continue.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier de vérifier la séparation des points.",
        counterexample: String.raw`Les polynômes pairs forment une sous-algèbre de $C([-1, 1], \mathbb{R})$ contenant les constantes, mais $P(1) = P(-1)$ pour tout polynôme pair. Pour $f(x) = x$ : $\|f - P\|_\infty \ge \max(|1 - P(1)|, |-1 - P(1)|) \ge 1$. L'adhérence ne contient que des fonctions paires.`,
      },
      {
        statement: "Appliquer le théorème à un sous-espace vectoriel qui n'est pas stable par produit.",
        counterexample: String.raw`Les fonctions affines $x \mapsto ax + b$ sur $[0, 1]$ forment un sous-espace qui contient les constantes et sépare les points, mais il est de dimension finie, donc fermé : il n'est pas dense, et $x \mapsto x^2$ n'est pas limite uniforme de fonctions affines.`,
      },
      {
        statement: "Dans le cas complexe, oublier la stabilité par conjugaison.",
        counterexample: String.raw`Sur le cercle unité $\mathbb{U}$, les polynômes en $z$ contiennent les constantes et séparent les points, mais $\sup_{z \in \mathbb{U}} |\overline{z} - P(z)| \ge 1$ pour tout polynôme $P$ : il manque les puissances négatives $z^{-n} = \overline{z}^{\,n}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $E$ l'espace des fonctions continues $f : [0, +\infty[ \to \mathbb{R}$ qui ont une limite finie en $+\infty$, muni de $\|f\|_\infty = \sup_{x \ge 0} |f(x)|$. Pour $n \in \mathbb{N}$, on note $e_n : x \mapsto e^{-nx}$ et $A = \mathrm{Vect}(e_n,\ n \in \mathbb{N})$.

1. Montrer que $A$ est dense dans $E$.
2. Soit $f \in E$ telle que $\int_0^{+\infty} f(x) e^{-nx} \, dx = 0$ pour tout entier $n \ge 1$. Montrer que $f = 0$.`,
      solution: String.raw`**1.** $[0, +\infty[$ n'est pas compact : on se ramène au segment $[0, 1]$ par $u = e^{-x}$. Pour $f \in E$, de limite $\ell$ en $+\infty$, on définit $Tf : [0, 1] \to \mathbb{R}$ par
$$Tf(u) = f(-\ln u) \ \text{ si } u \in \, ]0, 1], \qquad Tf(0) = \ell.$$

$Tf$ est continue sur $]0, 1]$ par composition, et en $0$ car $-\ln u \to +\infty$ quand $u \to 0^+$, donc $Tf(u) \to \ell$. L'application $T : E \to C([0, 1], \mathbb{R})$ est linéaire. C'est une isométrie : quand $u$ décrit $]0, 1]$, $-\ln u$ décrit $[0, +\infty[$, donc $\sup_{]0, 1]} |Tf| = \|f\|_\infty$, et $|Tf(0)| = |\ell| \le \|f\|_\infty$. Elle est surjective : si $g \in C([0, 1], \mathbb{R})$, la fonction $f : x \mapsto g(e^{-x})$ est continue, tend vers $g(0)$ en $+\infty$, et $Tf = g$.

Pour tout $n \in \mathbb{N}$ et $u \in \, ]0, 1]$, $Te_n(u) = e^{n \ln u} = u^n$, et $Te_n(0) = \lim_{+\infty} e_n$ vaut $1$ si $n = 0$ et $0$ sinon : $Te_n$ est la fonction $u \mapsto u^n$ sur $[0, 1]$. Donc $T(A)$ est l'ensemble des fonctions polynomiales sur $[0, 1]$. C'est une sous-algèbre de $C([0, 1], \mathbb{R})$, qui contient les constantes et sépare les points ($u \mapsto u$ est injective) : par le théorème de Stone-Weierstrass (ici, le théorème de Weierstrass), $T(A)$ est dense dans $C([0, 1], \mathbb{R})$.

Soit $f \in E$ et $\varepsilon > 0$. Il existe $p \in A$ tel que $\|Tf - Tp\|_\infty \le \varepsilon$, et comme $T$ est une isométrie linéaire, $\|f - p\|_\infty = \|T(f - p)\|_\infty \le \varepsilon$. Donc $A$ est dense dans $E$.

**2.** $f$ est bornée (elle est continue et a une limite finie en $+\infty$), donc toutes les intégrales ci-dessous convergent. Soit $p = \sum_{n=0}^{N} a_n e_n \in A$. Alors $p(x) e^{-x} = \sum_{n=0}^{N} a_n e^{-(n+1)x}$ et, par linéarité et par hypothèse (les exposants $n + 1$ sont $\ge 1$),
$$\int_0^{+\infty} f(x) p(x) e^{-x} \, dx = \sum_{n=0}^{N} a_n \int_0^{+\infty} f(x) e^{-(n+1)x} \, dx = 0.$$

Par la question 1, il existe une suite $(p_k)$ de $A$ telle que $\|f - p_k\|_\infty \to 0$. Alors
$$0 \le \int_0^{+\infty} f(x)^2 e^{-x} \, dx = \int_0^{+\infty} f(x) \big(f(x) - p_k(x)\big) e^{-x} \, dx \le \|f\|_\infty \, \|f - p_k\|_\infty \int_0^{+\infty} e^{-x} \, dx = \|f\|_\infty \, \|f - p_k\|_\infty,$$
qui tend vers $0$ quand $k \to +\infty$. Donc $\int_0^{+\infty} f(x)^2 e^{-x} \, dx = 0$. La fonction $x \mapsto f(x)^2 e^{-x}$ est continue et positive, d'intégrale nulle : elle est nulle, et comme $e^{-x} > 0$, $f = 0$.`,
    },
  },
};

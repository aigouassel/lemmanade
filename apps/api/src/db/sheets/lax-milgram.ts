import type { HandwrittenSheet } from "./define.ts";

export const LAX_MILGRAM_COURSE: HandwrittenSheet = {
  notion: "lax-milgram",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Lax-Milgram étend le théorème de représentation de Riesz à une forme bilinéaire continue et coercive, qui n'a pas besoin d'être symétrique : l'équation $a(u, v) = L(v)$ pour tout $v$ a alors une unique solution, qui dépend continûment de $L$. C'est l'outil standard d'existence et d'unicité pour les problèmes linéaires écrits sous forme variationnelle, en particulier les problèmes aux limites elliptiques dans les espaces de Sobolev.`,
    definitions: [
      {
        term: "Forme bilinéaire continue",
        statement: String.raw`Soit $H$ un espace de Hilbert réel, de norme $\|\cdot\|$. Une forme bilinéaire $a : H \times H \to \mathbb{R}$ est **continue** s'il existe une constante $M \ge 0$ telle que
$$\forall u, v \in H, \quad |a(u, v)| \le M \|u\| \, \|v\|.$$
Cette condition équivaut à la continuité de $a$ sur $H \times H$.`,
      },
      {
        term: "Forme bilinéaire coercive",
        statement: String.raw`Une forme bilinéaire $a : H \times H \to \mathbb{R}$ est **coercive** (ou $H$-elliptique) s'il existe une constante $\alpha > 0$ telle que
$$\forall u \in H, \quad a(u, u) \ge \alpha \|u\|^2.$$
C'est plus fort que « $a(u, u) > 0$ pour tout $u \neq 0$ » : les deux conditions ne coïncident qu'en dimension finie.`,
      },
      {
        term: "Problème variationnel",
        statement: String.raw`Étant données une forme bilinéaire $a$ sur $H$ et une forme linéaire continue $L \in H'$, le **problème variationnel** associé est :
$$\text{trouver } u \in H \text{ tel que } \quad \forall v \in H, \quad a(u, v) = L(v).$$
Les vecteurs $v$ sont appelés fonctions test.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Lax-Milgram",
        statement: String.raw`Soit $H$ un espace de Hilbert réel, $a$ une forme bilinéaire sur $H$ **continue** (constante $M$) et **coercive** (constante $\alpha > 0$), et $L \in H'$. Alors il existe un unique $u \in H$ tel que
$$\forall v \in H, \quad a(u, v) = L(v).$$
De plus $\|u\| \le \frac{1}{\alpha} \|L\|_{H'}$ : l'application $L \mapsto u$ est linéaire et continue de $H'$ dans $H$.`,
        proofIdea: String.raw`Pour $u$ fixé, $v \mapsto a(u, v)$ est linéaire continue : par Riesz, il existe un unique $Au \in H$ tel que $a(u, v) = \langle Au, v \rangle$ pour tout $v$, et $A$ est linéaire avec $\|Au\| \le M \|u\|$. De même $L = \langle f, \cdot \rangle$, et le problème s'écrit $Au = f$. La coercivité donne $\alpha \|u\|^2 \le \langle Au, u \rangle \le \|Au\| \, \|u\|$, donc $\|Au\| \ge \alpha \|u\|$ : $A$ est injectif et son image est fermée (si $Au_n$ converge, $(u_n)$ est de Cauchy). Enfin, si $w \perp \operatorname{Im} A$, alors $\alpha \|w\|^2 \le \langle Aw, w \rangle = 0$, donc $w = 0$ : l'image est dense et fermée, c'est $H$. L'estimation vient de $\alpha \|u\|^2 \le a(u, u) = L(u) \le \|L\|_{H'} \|u\|$.`,
      },
      {
        name: "Cas symétrique : minimisation d'une énergie",
        statement: String.raw`Sous les hypothèses du théorème de Lax-Milgram, supposons de plus $a$ **symétrique**. Alors $a$ est un produit scalaire sur $H$, dont la norme est équivalente à $\|\cdot\|$, et la solution $u$ du problème variationnel est l'unique point de minimum sur $H$ de la fonctionnelle
$$J(v) = \frac{1}{2} a(v, v) - L(v).$$`,
        proofIdea: String.raw`On a $\alpha \|v\|^2 \le a(v, v) \le M \|v\|^2$ : $(H, a)$ est un espace de Hilbert et $L$ y reste continue, donc le théorème de Riesz appliqué au produit scalaire $a$ donne directement $u$. Pour $w \in H$, en développant et en utilisant la symétrie,
$$J(u + w) - J(u) = a(u, w) - L(w) + \frac{1}{2} a(w, w) = \frac{1}{2} a(w, w) \ge \frac{\alpha}{2} \|w\|^2,$$
ce qui montre que $u$ est un minimum, et le seul.`,
      },
      {
        name: "Lemme de Céa",
        statement: String.raw`Sous les hypothèses du théorème de Lax-Milgram, soit $V$ un sous-espace vectoriel **fermé** de $H$ (par exemple de dimension finie). Il existe un unique $u_V \in V$ tel que $a(u_V, v) = L(v)$ pour tout $v \in V$, et, si $u$ désigne la solution dans $H$,
$$\|u - u_V\| \le \frac{M}{\alpha} \, d(u, V) = \frac{M}{\alpha} \inf_{v \in V} \|u - v\|.$$`,
        proofIdea: String.raw`$V$ est un espace de Hilbert et les restrictions de $a$ et de $L$ à $V$ vérifient les mêmes hypothèses : Lax-Milgram dans $V$ donne $u_V$. Par différence, $a(u - u_V, v) = 0$ pour tout $v \in V$. Donc, pour $v \in V$, comme $u_V - v \in V$,
$$\alpha \|u - u_V\|^2 \le a(u - u_V, u - u_V) = a(u - u_V, u - v) \le M \|u - u_V\| \, \|u - v\|.$$
On simplifie par $\|u - u_V\|$ et on passe à la borne inférieure sur $v$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`En dimension finie : dans $\mathbb{R}^2$ euclidien, $a(x, y) = \langle Ax, y \rangle$ avec $A = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$ est coercive sans être symétrique.`,
        explanation: String.raw`$\langle Ax, x \rangle = (x_1 + x_2) x_1 + (-x_1 + x_2) x_2 = x_1^2 + x_2^2$ : $a$ est coercive avec $\alpha = 1$, et continue comme toute forme bilinéaire en dimension finie. Le problème variationnel s'écrit $Ax = f$, et Lax-Milgram redonne l'inversibilité de $A$. Plus généralement, $a$ est coercive sur $\mathbb{R}^n$ si et seulement si la partie symétrique $\frac{1}{2}(A + A^{\mathsf{T}})$ est définie positive.`,
      },
      {
        statement: String.raw`Contre-exemple : sur $\ell^2$, $a(u, v) = \sum_{n \ge 0} \frac{u_n v_n}{n + 1}$ est continue et vérifie $a(u, u) > 0$ pour $u \neq 0$, mais n'est pas coercive, et le problème variationnel peut n'avoir aucune solution.`,
        explanation: String.raw`$|a(u, v)| \le \|u\|_2 \|v\|_2$ par Cauchy-Schwarz. Pour les vecteurs $e_n$ de la base canonique, $a(e_n, e_n) = \frac{1}{n + 1} \to 0$ alors que $\|e_n\|_2 = 1$ : aucune constante $\alpha > 0$ ne convient. Prenons $L(v) = \sum_n \frac{v_n}{n + 1}$, continue car $\big(\frac{1}{n + 1}\big) \in \ell^2$. Si $a(u, v) = L(v)$ pour tout $v$, le choix $v = e_n$ impose $u_n = 1$ pour tout $n$, et la suite constante égale à $1$ n'est pas dans $\ell^2$.`,
      },
      {
        statement: String.raw`Cas limite : la coercivité est suffisante, pas nécessaire. Sur $\mathbb{R}^2$, $a(x, y) = x_1 y_1 - x_2 y_2$ n'est pas coercive, et pourtant le problème variationnel a toujours une unique solution.`,
        explanation: String.raw`$a(x, x) = 0$ pour $x = (1, 1)$, donc $a$ n'est pas coercive (et $-a$ non plus). Mais $a(x, y) = \langle Ax, y \rangle$ avec $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ inversible : pour $L = \langle f, \cdot \rangle$, l'unique solution est $x = A^{-1} f = (f_1, -f_2)$.`,
      },
      {
        statement: String.raw`L'application type : le problème de Dirichlet $-u'' = f$ sur $]0, 1[$, $u(0) = u(1) = 0$, avec $f \in L^2(]0, 1[)$.`,
        explanation: String.raw`Sa formulation variationnelle est $a(u, v) = \int_0^1 u' v' = \int_0^1 f v$ pour tout $v$ dans l'espace de Sobolev $H^1_0(]0, 1[)$. La forme $a$ y est coercive grâce à l'inégalité de Poincaré, alors qu'elle ne l'est pas sur $H^1(]0, 1[)$ tout entier : $a(1, 1) = 0$ pour la fonction constante $1$. Les détails relèvent de la fiche sur les espaces de Sobolev.`,
      },
    ],
  },
};

export const LAX_MILGRAM_METHOD: HandwrittenSheet = {
  notion: "lax-milgram",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un problème linéaire (équation fonctionnelle, équation intégrale, problème aux limites) admet une unique solution dans un espace de Hilbert, avec une estimation de la solution en fonction de la donnée.`,
    whenToUse: String.raw`Le problème s'écrit, ou peut se réécrire après multiplication par une fonction test, sous la forme « $a(u, v) = L(v)$ pour tout $v$ » avec $a$ bilinéaire. Si $a$ est symétrique, le théorème de Riesz appliqué au produit scalaire $a$ suffit ; Lax-Milgram est indispensable dès que $a$ ne l'est pas.`,
    steps: [
      {
        title: "Choisir l'espace de Hilbert et écrire le problème variationnel",
        detail: String.raw`Fixer un espace de Hilbert réel $H$ (complet : c'est une hypothèse), puis identifier $a(u, v)$, qui regroupe tout ce qui dépend de l'inconnue, et $L(v)$, qui regroupe les données. Vérifier que $a(u, v)$ et $L(v)$ ont un sens pour tous $u, v \in H$.`,
      },
      {
        title: "Vérifier les continuités",
        detail: String.raw`Majorer $|a(u, v)| \le M \|u\| \, \|v\|$ et $|L(v)| \le C \|v\|$, le plus souvent par l'inégalité de Cauchy-Schwarz. La bilinéarité de $a$ et la linéarité de $L$ se lisent en général sur les formules.`,
      },
      {
        title: "Montrer la coercivité",
        detail: String.raw`Minorer $a(u, u) \ge \alpha \|u\|^2$ avec un $\alpha > 0$ **indépendant de $u$**. Calculer $a(u, u)$ explicitement : les termes antisymétriques disparaissent, les termes positifs peuvent être abandonnés. C'est l'étape décisive, celle qui dépend de la norme et de l'espace choisis.`,
      },
      {
        title: "Conclure et estimer",
        detail: String.raw`Lax-Milgram donne l'existence et l'unicité de $u$, et $\|u\| \le \frac{1}{\alpha} \|L\|_{H'}$. Si $a$ est symétrique, ajouter que $u$ minimise $J(v) = \frac{1}{2} a(v, v) - L(v)$.`,
      },
      {
        title: "Revenir au problème de départ",
        detail: String.raw`Montrer que le problème variationnel équivaut au problème initial : un sens s'obtient en multipliant par $v$ et en intégrant, l'autre en choisissant bien la fonction test (ou par densité). Sans cette équivalence, on n'a résolu que le problème variationnel.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Confondre « $a(u, u) > 0$ pour tout $u \neq 0$ » et la coercivité.`,
        counterexample: String.raw`Sur $\ell^2$, $a(u, v) = \sum_n \frac{u_n v_n}{n + 1}$ est continue et définie positive, mais $a(e_n, e_n) = \frac{1}{n + 1} \to 0$ avec $\|e_n\|_2 = 1$. Pour $L(v) = \sum_n \frac{v_n}{n + 1}$, le problème variationnel n'a pas de solution : il faudrait $u_n = 1$ pour tout $n$.`,
      },
      {
        statement: String.raw`Appliquer le théorème dans un espace préhilbertien qui n'est pas complet.`,
        counterexample: String.raw`Soit $H$ l'espace des suites réelles nulles à partir d'un certain rang, muni du produit scalaire de $\ell^2$, $a(u, v) = \langle u, v \rangle$ (continue et coercive) et $L(v) = \sum_n \frac{v_n}{n + 1}$ (continue). Une solution vérifierait $u_n = a(u, e_n) = L(e_n) = \frac{1}{n + 1}$ pour tout $n$ : elle n'est pas dans $H$.`,
      },
      {
        statement: String.raw`Affirmer que la solution minimise $J(v) = \frac{1}{2} a(v, v) - L(v)$ alors que $a$ n'est pas symétrique.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$, pour $A = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$ et $L = \langle f, \cdot \rangle$ avec $f = (1, 0)$ : $J(v) = \frac{1}{2} \|v\|^2 - \langle f, v \rangle$ est minimale en $v = f = (1, 0)$, alors que la solution de $Au = f$ est $u = \big(\frac{1}{2}, \frac{1}{2}\big)$.`,
      },
      {
        statement: String.raw`Oublier de vérifier que $L$ est continue sur $H$ pour la norme de $H$, ou vérifier la coercivité pour une autre norme que celle qui rend $H$ complet.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $H = L^2(]0, 1[)$ (fonctions à valeurs réelles) et $f \in H$. Montrer qu'il existe un unique $u \in H$ tel que
$$u(x) + \int_0^x u(t) \, \mathrm{d}t = f(x) \quad \text{pour presque tout } x \in \, ]0, 1[,$$
et que $\|u\|_2 \le \|f\|_2$.`,
      solution: String.raw`**Mise sous forme variationnelle.** Pour $u \in H$, on pose $Tu(x) = \int_0^x u(t) \, \mathrm{d}t$, bien défini car $L^2(]0, 1[) \subset L^1(]0, 1[)$. Par Cauchy-Schwarz, $|Tu(x)| \le \sqrt{x} \, \|u\|_2$, d'où
$$\|Tu\|_2^2 \le \|u\|_2^2 \int_0^1 x \, \mathrm{d}x = \frac{1}{2} \|u\|_2^2.$$
Ainsi $Tu \in H$ et $\|Tu\|_2 \le \frac{1}{\sqrt{2}} \|u\|_2$. On pose, pour $u, v \in H$,
$$a(u, v) = \int_0^1 \big(u + Tu\big) v, \qquad L(v) = \int_0^1 f v.$$
L'équation dit que $u + Tu - f = 0$ dans $H$. Elle équivaut à : $a(u, v) = L(v)$ pour tout $v \in H$. En effet, cette dernière propriété s'écrit $\langle u + Tu - f, v \rangle = 0$ pour tout $v$, et le choix $v = u + Tu - f$ donne $u + Tu - f = 0$ ; la réciproque est immédiate.

**Continuités.** $a$ est bilinéaire car $T$ est linéaire, et
$$|a(u, v)| \le \big(\|u\|_2 + \|Tu\|_2\big) \|v\|_2 \le \Big(1 + \frac{1}{\sqrt{2}}\Big) \|u\|_2 \|v\|_2.$$
$L$ est linéaire et $|L(v)| \le \|f\|_2 \|v\|_2$, donc $L \in H'$ avec $\|L\|_{H'} \le \|f\|_2$.

**Coercivité.** On a $a(u, u) = \|u\|_2^2 + \int_0^1 Tu(x) \, u(x) \, \mathrm{d}x$. La fonction $(t, x) \mapsto u(t) u(x)$ est intégrable sur $]0, 1[^2$ (l'intégrale de sa valeur absolue vaut $\|u\|_1^2$), donc le théorème de Fubini donne
$$\int_0^1 Tu(x) \, u(x) \, \mathrm{d}x = \iint_{0 < t < x < 1} u(t) u(x) \, \mathrm{d}t \, \mathrm{d}x.$$
Cette fonction est symétrique en $(t, x)$ : son intégrale sur le triangle $\{t < x\}$ est égale à son intégrale sur le triangle $\{x < t\}$, et la diagonale est de mesure nulle. Chacune vaut donc la moitié de l'intégrale sur le carré :
$$\int_0^1 Tu(x) \, u(x) \, \mathrm{d}x = \frac{1}{2} \iint_{]0, 1[^2} u(t) u(x) \, \mathrm{d}t \, \mathrm{d}x = \frac{1}{2} \Big(\int_0^1 u\Big)^2 \ge 0.$$
Donc $a(u, u) \ge \|u\|_2^2$ : $a$ est coercive avec $\alpha = 1$.

**Conclusion.** $H$ est un espace de Hilbert, $a$ est bilinéaire, continue et coercive, $L$ est continue : par le théorème de Lax-Milgram, il existe un unique $u \in H$ tel que $a(u, v) = L(v)$ pour tout $v \in H$, c'est-à-dire une unique solution de l'équation. De plus
$$\|u\|_2 \le \frac{1}{\alpha} \|L\|_{H'} \le \|f\|_2.$$

**Remarques.** La forme $a$ n'est pas symétrique : pour $u = 1$ et $v(x) = x$, $\int_0^1 (Tu) v = \int_0^1 x^2 \, \mathrm{d}x = \frac{1}{3}$ alors que $\int_0^1 (Tv) u = \int_0^1 \frac{x^2}{2} \, \mathrm{d}x = \frac{1}{6}$. Le théorème de Riesz seul ne suffisait donc pas. Vérification sur un cas explicite : pour $f = 1$, la solution est $u(x) = e^{-x}$, puisque $e^{-x} + (1 - e^{-x}) = 1$, et $\|u\|_2^2 = \frac{1 - e^{-2}}{2} \le 1 = \|f\|_2^2$.`,
    },
  },
};

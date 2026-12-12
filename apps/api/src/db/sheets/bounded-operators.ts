import type { HandwrittenSheet } from "./define.ts";

export const BOUNDED_OPERATORS_COURSE: HandwrittenSheet = {
  notion: "bounded-operators",
  kind: "course",
  content: {
    intro: String.raw`En dimension finie, toute application linéaire est continue ; en dimension infinie, ce n'est plus vrai, et la continuité se lit sur une seule inégalité $\|u(x)\| \le C\|x\|$. La plus petite constante $C$ est la norme d'opérateur, qui fait de l'espace des applications linéaires continues un espace normé.`,
    definitions: [
      {
        term: "Application linéaire continue",
        statement: String.raw`Soit $(E, \|\cdot\|_E)$ et $(F, \|\cdot\|_F)$ deux espaces normés. On note $\mathcal{L}_c(E, F)$ l'ensemble des applications linéaires continues de $E$ dans $F$, et $E' = \mathcal{L}_c(E, K)$ le dual topologique de $E$.`,
      },
      {
        term: "Norme d'opérateur",
        statement: String.raw`Pour $u \in \mathcal{L}_c(E, F)$, avec $E \neq \{0\}$ :
$$\|u\| = \sup_{x \neq 0} \frac{\|u(x)\|_F}{\|x\|_E} = \sup_{\|x\|_E \le 1} \|u(x)\|_F = \sup_{\|x\|_E = 1} \|u(x)\|_F.$$
C'est la plus petite constante $C \ge 0$ telle que $\|u(x)\|_F \le C\,\|x\|_E$ pour tout $x \in E$. On l'appelle aussi norme subordonnée.`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation de la continuité",
        statement: String.raw`Pour $u : E \to F$ linéaire, les propriétés suivantes sont équivalentes : $u$ est continue en $0$ ; $u$ est continue sur $E$ ; $u$ est bornée sur la boule unité fermée ; il existe $C \ge 0$ tel que $\|u(x)\|_F \le C\,\|x\|_E$ pour tout $x$ ; $u$ est lipschitzienne.`,
        proofIdea: String.raw`Le point clé est « continue en $0$ $\implies$ inégalité » : il existe $\delta > 0$ tel que $\|x\| \le \delta$ entraîne $\|u(x)\| \le 1$ ; pour $x \neq 0$, appliquer cela à $\delta x / \|x\|$ et utiliser la linéarité, d'où $C = 1/\delta$. L'inégalité donne $\|u(x) - u(y)\| = \|u(x - y)\| \le C\|x - y\|$.`,
      },
      {
        name: "Dimension finie",
        statement: String.raw`Si $E$ est de dimension finie, toute application linéaire de $E$ dans un espace normé $F$ est continue.`,
        proofIdea: String.raw`Toutes les normes de $E$ sont équivalentes ; dans une base $(e_i)$, avec $\|x\| = \sum |x_i|$, on a $\|u(x)\| \le \big(\max_i \|u(e_i)\|\big)\,\|x\|$.`,
      },
      {
        name: "Structure",
        statement: String.raw`$\|\cdot\|$ est une norme sur $\mathcal{L}_c(E, F)$, sous-multiplicative : $\|v \circ u\| \le \|v\|\,\|u\|$. Si $F$ est complet, $\mathcal{L}_c(E, F)$ est un espace de Banach ; en particulier, le dual $E'$ est toujours complet.`,
        proofIdea: String.raw`$\|v(u(x))\| \le \|v\|\,\|u(x)\| \le \|v\|\,\|u\|\,\|x\|$. Pour la complétude, une suite de Cauchy $(u_n)$ est de Cauchy simplement en chaque $x$ ; la limite simple $u$ est linéaire, et l'inégalité $\|u_n(x) - u_p(x)\| \le \varepsilon\|x\|$, passée à la limite en $p$, montre que $u$ est continue et que $u_n \to u$ en norme.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La dérivation $D : P \mapsto P'$ sur $\mathbb{R}[X]$ muni de $\|P\|_\infty = \sup_{[0, 1]} |P|$.`,
        explanation: String.raw`$\|X^n\|_\infty = 1$ et $\|D(X^n)\|_\infty = \|nX^{n-1}\|_\infty = n$ : le rapport n'est pas borné, $D$ n'est pas continue.`,
      },
      {
        statement: String.raw`La forme linéaire $\delta_0 : f \mapsto f(0)$ sur $C([0, 1])$.`,
        explanation: String.raw`Pour $\|\cdot\|_\infty$, $|f(0)| \le \|f\|_\infty$ avec égalité pour $f = 1$ : $\delta_0$ est continue, de norme $1$. Pour $\|\cdot\|_1$, $f_n(x) = \max(0, 1 - nx)$ vérifie $\|f_n\|_1 = \frac{1}{2n}$ et $f_n(0) = 1$ : $\delta_0$ n'est pas continue. La continuité dépend des normes choisies.`,
      },
      {
        statement: String.raw`L'intégration $T : C([0, 1]) \to C([0, 1])$, $(Tf)(x) = \int_0^x f(t)\,dt$, avec $\|\cdot\|_\infty$ au départ et à l'arrivée.`,
        explanation: String.raw`$|Tf(x)| \le x\,\|f\|_\infty \le \|f\|_\infty$, donc $\|T\| \le 1$, et $T(1) = (x \mapsto x)$ a pour norme $1$ : $\|T\| = 1$, atteinte en $f = 1$.`,
      },
    ],
  },
};

export const BOUNDED_OPERATORS_METHOD: HandwrittenSheet = {
  notion: "bounded-operators",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une application linéaire entre espaces normés est continue et calculer sa norme d'opérateur, ou montrer qu'elle n'est pas continue.`,
    whenToUse: String.raw`On demande la norme d'une forme linéaire (évaluation, intégrale contre un poids), d'un opérateur intégral, de multiplication ou de décalage, ou la continuité d'une application linéaire sur un espace de fonctions ou de suites.`,
    steps: [
      {
        title: "Majorer",
        detail: String.raw`Établir $\|u(x)\|_F \le C\,\|x\|_E$ pour tout $x$, avec une constante $C$ aussi fine que possible : inégalité triangulaire, majoration de l'intégrale, Cauchy-Schwarz ou Hölder. Cela prouve la continuité et $\|u\| \le C$.`,
      },
      {
        title: "Minorer par un vecteur ou une suite",
        detail: String.raw`Chercher le cas d'égalité dans les majorations : un $x_0 \neq 0$ avec $\|u(x_0)\| = C\|x_0\|$ donne $\|u\| = C$, atteinte. Si l'égalité n'est atteinte par aucun vecteur, construire une suite $(x_n)$ avec $\|x_n\| = 1$ et $\|u(x_n)\| \to C$.`,
      },
      {
        title: "Pour la non-continuité",
        detail: String.raw`Exhiber une suite $(x_n)$ avec $\|x_n\| = 1$ et $\|u(x_n)\| \to +\infty$, ou bien $x_n \to 0$ et $u(x_n) \not\to 0$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`S'arrêter à la majoration : $\|u(x)\| \le C\|x\|$ donne seulement $\|u\| \le C$.`,
      },
      {
        statement: "Croire que la norme d'opérateur est toujours atteinte.",
        counterexample: String.raw`Sur $(C([0, 1]), \|\cdot\|_\infty)$, $\varphi(f) = \int_0^{1/2} f - \int_{1/2}^1 f$ est de norme $1$, mais $|\varphi(f)| = \|f\|_\infty$ forcerait $f = \|f\|_\infty$ sur $[0, \frac{1}{2}]$ et $f = -\|f\|_\infty$ sur $[\frac{1}{2}, 1]$ (ou l'inverse), ce qui est impossible pour $f$ continue non nulle.`,
      },
      {
        statement: "Oublier de préciser les normes : la même application peut être continue pour certaines normes et pas pour d'autres.",
        counterexample: String.raw`$f \mapsto f(0)$ est continue sur $C([0, 1])$ pour $\|\cdot\|_\infty$, pas pour $\|\cdot\|_1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $E = (C([0, 1]), \|\cdot\|_\infty)$, calculer la norme de la forme linéaire $\varphi(f) = \int_0^1 \cos(\pi t)\, f(t)\,dt$. Est-elle atteinte ?`,
      solution: String.raw`**Majoration.** $|\varphi(f)| \le \int_0^1 |\cos(\pi t)|\,dt \cdot \|f\|_\infty$, et
$$\int_0^1 |\cos(\pi t)|\,dt = 2\int_0^{1/2} \cos(\pi t)\,dt = \frac{2}{\pi}.$$
Donc $\|\varphi\| \le \frac{2}{\pi}$.

**Suite approchante.** L'égalité demanderait $f = \operatorname{signe}(\cos(\pi t))$, discontinue en $\frac{1}{2}$. On pose $f_n(t) = \max\big(-1, \min(1, n\cos(\pi t))\big)$, continue, avec $\|f_n\|_\infty = 1$. $f_n(t)$ diffère de $\operatorname{signe}(\cos(\pi t))$ seulement là où $|\cos(\pi t)| < \frac{1}{n}$, sur un intervalle $I_n$ centré en $\frac{1}{2}$ de longueur tendant vers $0$, et l'écart y est au plus $1$, tandis que $|\cos(\pi t)| < \frac{1}{n}$. Donc
$$\Big|\varphi(f_n) - \frac{2}{\pi}\Big| \le \frac{|I_n|}{n} \longrightarrow 0,$$
et $\|\varphi\| = \frac{2}{\pi}$.

**Non atteinte.** Si $|\varphi(f)| = \frac{2}{\pi}$ avec $\|f\|_\infty \le 1$, quitte à changer $f$ en $-f$, $\int_0^1 |\cos(\pi t)|\,\big(1 - \operatorname{signe}(\cos(\pi t)) f(t)\big)\,dt = 0$ : l'intégrande, continu et positif sur $[0, \frac{1}{2}[$ et sur $]\frac{1}{2}, 1]$, est nul, donc $f = 1$ sur $[0, \frac{1}{2}[$ et $f = -1$ sur $]\frac{1}{2}, 1]$, ce qui contredit la continuité en $\frac{1}{2}$.`,
    },
  },
};

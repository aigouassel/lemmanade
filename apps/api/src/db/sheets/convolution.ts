import type { HandwrittenSheet } from "./define.ts";

export const CONVOLUTION_COURSE: HandwrittenSheet = {
  notion: "convolution",
  kind: "course",
  content: {
    intro: String.raw`Le produit de convolution $f * g$ est une moyenne des translatées de $f$ pondérée par $g$ : il hérite de la régularité du meilleur des deux facteurs. Convoler par une approximation de l'unité permet ainsi d'approcher une fonction de $L^p$ par des fonctions $C^\infty$, ce qui est l'outil standard des arguments de régularisation et de densité.`,
    definitions: [
      {
        term: "Produit de convolution",
        statement: String.raw`Soient $f, g : \mathbb{R}^d \to \mathbb{C}$ mesurables. Leur **produit de convolution** est défini, en tout point $x$ où $y \mapsto f(x - y)\,g(y)$ est intégrable, par
$$(f * g)(x) = \int_{\mathbb{R}^d} f(x - y)\, g(y)\, \mathrm{d}y.$$

Le changement de variable $y \mapsto x - y$ montre que $f * g$ et $g * f$ sont définis aux mêmes points et y coïncident : la convolution est commutative.`,
      },
      {
        term: "Approximation de l'unité",
        statement: String.raw`Une **approximation de l'unité** est une suite $(\rho_n)$ de fonctions de $L^1(\mathbb{R}^d)$ telle que
- $\rho_n \ge 0$ et $\int_{\mathbb{R}^d} \rho_n = 1$ pour tout $n$ ;
- pour tout $\delta > 0$, $\displaystyle\int_{\|x\| > \delta} \rho_n(x)\, \mathrm{d}x \to 0$ quand $n \to +\infty$ (la masse se concentre en $0$).

Construction standard : si $\rho \in L^1(\mathbb{R}^d)$ est positive d'intégrale $1$, alors $\rho_n(x) = n^d \rho(nx)$ convient, car $\int_{\|x\| > \delta} \rho_n = \int_{\|u\| > n\delta} \rho \to 0$ par convergence dominée.`,
      },
      {
        term: "Suite régularisante",
        statement: String.raw`Une **suite régularisante** est une approximation de l'unité $(\rho_n)_{n \ge 1}$ formée de fonctions $C^\infty$ à support compact, avec $\operatorname{supp} \rho_n \subset B_f(0, \frac{1}{n})$. Il en existe : on prend $\rho_n(x) = n^d \rho(nx)$ avec
$$\rho(x) = c\, \exp\Big(-\frac{1}{1 - \|x\|^2}\Big) \text{ si } \|x\| < 1, \qquad \rho(x) = 0 \text{ sinon},$$
où $\|\cdot\|$ est la norme euclidienne et $c > 0$ est choisie pour que $\int \rho = 1$.`,
      },
    ],
    theorems: [
      {
        name: String.raw`Convolution $L^1 * L^p$ (inégalité de Young)`,
        statement: String.raw`Soient $1 \le p \le +\infty$, $f \in L^1(\mathbb{R}^d)$ et $g \in L^p(\mathbb{R}^d)$. Alors $(f * g)(x)$ est défini pour presque tout $x$, $f * g \in L^p(\mathbb{R}^d)$ et
$$\|f * g\|_p \le \|f\|_1\, \|g\|_p.$$

En particulier, $(L^1(\mathbb{R}^d), +, *)$ est une algèbre de Banach commutative : la convolution y est bilinéaire, commutative et associative.`,
        proofIdea: String.raw`Pour $p = 1$ : par Tonelli et invariance par translation, $\iint |f(x - y)|\,|g(y)|\, \mathrm{d}x\, \mathrm{d}y = \|f\|_1 \|g\|_1 < +\infty$, donc $y \mapsto f(x - y) g(y)$ est intégrable pour presque tout $x$. Pour $p = +\infty$, la majoration est immédiate. Pour $1 < p < +\infty$, d'exposant conjugué $p'$, on écrit $|f| = |f|^{1/p'} |f|^{1/p}$ et Hölder donne $\int |f(x - y)|\,|g(y)|\, \mathrm{d}y \le \|f\|_1^{1/p'} \big(\int |f(x - y)|\,|g(y)|^p\, \mathrm{d}y\big)^{1/p}$ ; on élève à la puissance $p$ et on intègre en $x$ par Tonelli. L'associativité dans $L^1$ résulte de Fubini et d'un changement de variable.`,
      },
      {
        name: String.raw`Convolution $L^p * L^{p'}$ : continuité`,
        statement: String.raw`Soient $1 \le p \le +\infty$ et $p'$ son exposant conjugué, $f \in L^p(\mathbb{R}^d)$ et $g \in L^{p'}(\mathbb{R}^d)$. Alors $f * g$ est défini en **tout** point, borné et uniformément continu, avec
$$\|f * g\|_\infty \le \|f\|_p\, \|g\|_{p'}.$$

Si de plus $1 < p < +\infty$, alors $(f * g)(x) \to 0$ quand $\|x\| \to +\infty$.`,
        proofIdea: String.raw`L'existence et la borne viennent de Hölder. Notons $\tau_h f = f(\cdot + h)$. Si $p < +\infty$, $|(f * g)(x + h) - (f * g)(x)| \le \|\tau_h f - f\|_p \|g\|_{p'}$, indépendant de $x$, et $\|\tau_h f - f\|_p \to 0$ quand $h \to 0$ : c'est vrai pour $f$ continue à support compact (continuité uniforme) et cela passe à $L^p$ par densité. Si $p = +\infty$, alors $p' = 1$ et on fait porter la translation sur $g$. Pour la limite à l'infini, on approche $f$ et $g$ par des fonctions $f_k, g_k$ continues à support compact : $f_k * g_k$ est à support compact et converge uniformément vers $f * g$.`,
      },
      {
        name: "Dérivation d'une convolution",
        statement: String.raw`Soient $f \in L^1_{\mathrm{loc}}(\mathbb{R}^d)$ et $\varphi \in C^k(\mathbb{R}^d)$ à support compact, avec $k \in \mathbb{N} \cup \{\infty\}$. Alors $f * \varphi$ est défini en tout point, de classe $C^k$, et pour tout multi-indice $\alpha$ de longueur $|\alpha| \le k$,
$$\partial^\alpha (f * \varphi) = f * \partial^\alpha \varphi.$$`,
        proofIdea: String.raw`On écrit $(f * \varphi)(x) = \int f(y)\, \varphi(x - y)\, \mathrm{d}y$ et on dérive sous l'intégrale. Pour $x$ dans une boule $B_f(x_0, 1)$, la fonction $y \mapsto \partial_i \varphi(x - y)$ est nulle hors du compact $K = B_f(x_0, 1) - \operatorname{supp} \varphi$, d'où la domination $|f(y)\, \partial_i \varphi(x - y)| \le \|\partial_i \varphi\|_\infty\, |f(y)|\, \mathbf{1}_K(y)$, intégrable car $f$ est localement intégrable. On conclut par récurrence sur $|\alpha|$.`,
      },
      {
        name: "Convergence des régularisées",
        statement: String.raw`Soit $(\rho_n)$ une approximation de l'unité.
- Si $f \in L^p(\mathbb{R}^d)$ avec $1 \le p < +\infty$, alors $f * \rho_n \to f$ dans $L^p$.
- Si $f$ est bornée et uniformément continue, alors $f * \rho_n \to f$ uniformément sur $\mathbb{R}^d$.
- Si $f$ est continue et bornée, alors $f * \rho_n \to f$ uniformément sur tout compact.`,
        proofIdea: String.raw`Comme $\int \rho_n = 1$, $(f * \rho_n)(x) - f(x) = \int (f(x - y) - f(x))\, \rho_n(y)\, \mathrm{d}y$. Dans $L^p$ : l'inégalité de Jensen pour la probabilité $\rho_n(y)\, \mathrm{d}y$, puis Tonelli, donnent $\|f * \rho_n - f\|_p^p \le \int \|\tau_{-y} f - f\|_p^p\, \rho_n(y)\, \mathrm{d}y$. On coupe en $\|y\| \le \delta$, où $\|\tau_{-y} f - f\|_p$ est petit par continuité des translations dans $L^p$, et $\|y\| > \delta$, où l'on majore par $(2\|f\|_p)^p \int_{\|y\| > \delta} \rho_n \to 0$. Dans le cas continu, même découpage avec $|f(x - y) - f(x)|$ : petit pour $\|y\| \le \delta$ par continuité uniforme (sur $\mathbb{R}^d$, ou sur un voisinage compact du compact considéré par Heine), majoré par $2\|f\|_\infty$ sinon.`,
      },
      {
        name: String.raw`Densité de $C_c^\infty$ dans $L^p$`,
        statement: String.raw`Pour $1 \le p < +\infty$, l'espace $C_c^\infty(\mathbb{R}^d)$ des fonctions $C^\infty$ à support compact est dense dans $L^p(\mathbb{R}^d)$.`,
        proofIdea: String.raw`Soit $f \in L^p$. Par convergence dominée, $f\, \mathbf{1}_{B(0, R)} \to f$ dans $L^p$ quand $R \to +\infty$ : on peut supposer $f$ nulle hors d'un compact $A$. Si $(\rho_n)$ est une suite régularisante, $f * \rho_n$ est $C^\infty$ (dérivation d'une convolution, $f \in L^1_{\mathrm{loc}}$), nulle hors du compact $A + B_f(0, \frac{1}{n})$, et converge vers $f$ dans $L^p$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Dans $\mathbb{R}$, $\mathbf{1}_{[0, 1]} * \mathbf{1}_{[0, 1]}$ est la fonction « triangle » $x \mapsto (1 - |x - 1|)^+$.`,
        explanation: String.raw`$(\mathbf{1}_{[0, 1]} * \mathbf{1}_{[0, 1]})(x) = \int \mathbf{1}_{[0, 1]}(x - y)\, \mathbf{1}_{[0, 1]}(y)\, \mathrm{d}y$ est la longueur de $[0, 1] \cap [x - 1, x]$ : elle vaut $x$ sur $[0, 1]$, $2 - x$ sur $[1, 2]$ et $0$ ailleurs. La convolution de deux fonctions discontinues est ici continue (c'est le cas $L^2 * L^2$), et son support $[0, 2]$ est bien inclus dans $[0, 1] + [0, 1]$.`,
      },
      {
        statement: String.raw`Application (Steinhaus) : si $A \subset \mathbb{R}^d$ est mesurable de mesure de Lebesgue $\lambda(A) > 0$, alors $A - A = \{a - b : a, b \in A\}$ contient une boule centrée en $0$.`,
        explanation: String.raw`Quitte à remplacer $A$ par $A \cap B(0, R)$ avec $R$ assez grand pour que $\lambda(A \cap B(0, R)) > 0$, on suppose $\lambda(A) < +\infty$. Les fonctions $f = \mathbf{1}_A$ et $g = \mathbf{1}_{-A}$ sont dans $L^2$, donc $f * g$ est continue. Le changement de variable $u = -y$ donne $(f * g)(x) = \int \mathbf{1}_A(x + u)\, \mathbf{1}_A(u)\, \mathrm{d}u = \lambda(A \cap (A - x))$, qui vaut $\lambda(A) > 0$ en $x = 0$. Il existe donc $\delta > 0$ tel que $A \cap (A - x) \neq \emptyset$ pour $\|x\| < \delta$ : il y a $u \in A$ avec $u + x \in A$, et $x = (u + x) - u \in A - A$.`,
      },
      {
        statement: String.raw`L'algèbre $L^1(\mathbb{R})$ n'a pas d'élément unité : il n'existe pas de $e \in L^1(\mathbb{R})$ tel que $e * f = f$ pour toute $f \in L^1(\mathbb{R})$.`,
        explanation: String.raw`Prenons $f = \mathbf{1}_{[0, 1]}$, qui est dans $L^1 \cap L^\infty$. Si un tel $e$ existait, $e * f$ serait continue (cas $L^1 * L^\infty$) et égale presque partout à $\mathbf{1}_{[0, 1]}$. C'est impossible : une fonction continue égale presque partout à $\mathbf{1}_{[0, 1]}$ vaudrait $1$ sur $]0, 1[$ et $0$ sur $]1, 2[$, donc ne serait pas continue en $1$. Les approximations de l'unité remplacent cet élément neutre manquant.`,
      },
      {
        statement: String.raw`Cas limite $p = +\infty$ : pour $f = \mathbf{1}_{[0, 1]}$ et $(\rho_n)$ une approximation de l'unité, $f * \rho_n$ ne converge pas vers $f$ dans $L^\infty(\mathbb{R})$.`,
        explanation: String.raw`Chaque $f * \rho_n$ est continue (cas $L^\infty * L^1$). Pour des fonctions continues, la norme $L^\infty$ est la norme uniforme : si $(f * \rho_n)$ convergeait dans $L^\infty$, sa limite serait continue et égale à $\mathbf{1}_{[0, 1]}$ presque partout, ce qui est impossible. En revanche $f * \rho_n \to f$ dans $L^p$ pour tout $p < +\infty$.`,
      },
    ],
  },
};

export const CONVOLUTION_METHOD: HandwrittenSheet = {
  notion: "convolution",
  kind: "method",
  content: {
    goal: String.raw`Justifier l'existence d'un produit de convolution et le calculer, puis régulariser une fonction par convolution pour démontrer une propriété par approximation.`,
    whenToUse: String.raw`L'énoncé contient une intégrale de la forme $\int f(x - y)\, g(y)\, \mathrm{d}y$ ; on veut approcher une fonction de $L^p$ ou une fonction continue par des fonctions $C^\infty$ ; une propriété est facile à établir pour des fonctions régulières et l'on veut l'étendre par passage à la limite.`,
    steps: [
      {
        title: "Justifier l'existence et situer le résultat",
        detail: String.raw`Identifier le cadre : $L^1 * L^p$ (défini presque partout, dans $L^p$, $\|f * g\|_p \le \|f\|_1 \|g\|_p$), $L^p * L^{p'}$ (défini partout, borné, uniformément continu), ou $L^1_{\mathrm{loc}} * C_c^k$ (défini partout, de classe $C^k$). Hors de ces cadres, vérifier à la main l'intégrabilité de $y \mapsto f(x - y)\, g(y)$.`,
      },
      {
        title: "Calculer en localisant l'intégrande",
        detail: String.raw`À $x$ fixé, l'intégrande n'est non nul que si $y \in \operatorname{supp} g$ et $x - y \in \operatorname{supp} f$ : déterminer cet ensemble en fonction de $x$ et discuter selon les cas. Par commutativité, faire porter la translation sur le facteur le plus simple. Contrôle : $f * g$ est nulle hors de $\operatorname{supp} f + \operatorname{supp} g$.`,
      },
      {
        title: "Faire porter les dérivées sur le facteur régulier",
        detail: String.raw`Si $\varphi \in C_c^k$ et $f \in L^1_{\mathrm{loc}}$, alors $\partial^\alpha (f * \varphi) = f * \partial^\alpha \varphi$ : aucune régularité n'est demandée à $f$.`,
      },
      {
        title: "Régulariser",
        detail: String.raw`Choisir une suite régularisante $(\rho_n)$, avec $\operatorname{supp} \rho_n \subset B_f(0, \frac{1}{n})$, et poser $f_n = f * \rho_n$ : $f_n$ est $C^\infty$, et $(f * \rho_n)(x)$ ne dépend que des valeurs de $f$ sur $B_f(x, \frac{1}{n})$. Si $f$ n'est que localement intégrable, la tronquer d'abord ($f\, \mathbf{1}_{B(0, R)}$) pour se ramener à $L^1$ ou $L^p$.`,
      },
      {
        title: "Passer à la limite dans le bon mode de convergence",
        detail: String.raw`Établir la propriété pour $f_n$, puis utiliser $f_n \to f$ : dans $L^p$ si $f \in L^p$ avec $p < +\infty$, uniformément si $f$ est bornée et uniformément continue, uniformément sur tout compact si $f$ est continue bornée. Pour une conclusion presque partout, extraire une sous-suite ou travailler directement avec la norme.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que $f * g$ est toujours défini, ou défini partout dès que $f, g \in L^1$.`,
        counterexample: String.raw`Pour $f = g = 1$ sur $\mathbb{R}$, l'intégrale $\int f(x - y)\, g(y)\, \mathrm{d}y$ vaut $+\infty$ en tout $x$. Pour $f(x) = |x|^{-1/2}\, \mathbf{1}_{]-1, 1[}(x)$, qui est dans $L^1(\mathbb{R})$, on a $\int f(-y)\, f(y)\, \mathrm{d}y = \int_{-1}^{1} \frac{\mathrm{d}y}{|y|} = +\infty$ : $f * f$ n'est pas défini en $0$ (il l'est presque partout).`,
      },
      {
        statement: String.raw`Utiliser la convergence des régularisées dans $L^\infty$, ou uniformément pour une fonction qui n'est pas continue.`,
        counterexample: String.raw`Pour $f = \mathbf{1}_{[0, 1]}$, les $f * \rho_n$ sont continues : une limite uniforme serait continue, donc $f * \rho_n$ ne converge pas vers $f$ dans $L^\infty$.`,
      },
      {
        statement: String.raw`Oublier le facteur $n^d$ dans $\rho_n(x) = n^d \rho(nx)$.`,
        counterexample: String.raw`La fonction $x \mapsto \rho(nx)$ est d'intégrale $n^{-d}$ : par l'inégalité de Young, $\|f * \rho(n\,\cdot)\|_p \le n^{-d} \|f\|_p \to 0$, et la suite converge vers $0$ au lieu de $f$.`,
      },
      {
        statement: String.raw`Affirmer que $f * g$ est à support compact dès que l'un des deux facteurs l'est, ou que le support de $f * g$ est égal à $\operatorname{supp} f + \operatorname{supp} g$.`,
        counterexample: String.raw`Pour $f \in C_c^\infty(\mathbb{R})$ non nulle et $g = 1$, $f * g$ est la fonction constante égale à $\int f$ : son support est $\mathbb{R}$ si $\int f \neq 0$, et il est vide si $\int f = 0$ alors que $\operatorname{supp} f + \operatorname{supp} g = \mathbb{R}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f \in L^1_{\mathrm{loc}}(\mathbb{R}^d)$ telle que $\displaystyle\int_{\mathbb{R}^d} f \varphi = 0$ pour toute $\varphi \in C_c^\infty(\mathbb{R}^d)$. Montrer que $f = 0$ presque partout.`,
      solution: String.raw`Soit $(\rho_n)_{n \ge 1}$ une suite régularisante, avec $\operatorname{supp} \rho_n \subset B_f(0, \frac{1}{n})$. Fixons un entier $R \ge 1$ et tronquons : $g = f\, \mathbf{1}_{B(0, R + 1)}$ est dans $L^1(\mathbb{R}^d)$, car $f$ est localement intégrable.

**Les régularisées sont nulles sur $B(0, R)$.** Soient $x \in B(0, R)$ et $n \ge 1$. On a
$$(g * \rho_n)(x) = \int_{\mathbb{R}^d} g(y)\, \rho_n(x - y)\, \mathrm{d}y.$$
Si $\rho_n(x - y) \neq 0$, alors $\|x - y\| \le \frac{1}{n} \le 1$, donc $\|y\| < R + 1$ et $g(y) = f(y)$. Ainsi
$$(g * \rho_n)(x) = \int_{\mathbb{R}^d} f(y)\, \varphi_x(y)\, \mathrm{d}y, \qquad \varphi_x(y) = \rho_n(x - y).$$
La fonction $\varphi_x$ est $C^\infty$, de support inclus dans le compact $B_f(x, \frac{1}{n})$ : c'est un élément de $C_c^\infty(\mathbb{R}^d)$, et l'hypothèse donne $(g * \rho_n)(x) = 0$.

**Passage à la limite.** Comme $g \in L^1$, $g * \rho_n \to g$ dans $L^1(\mathbb{R}^d)$. Puisque $g * \rho_n$ est nulle sur $B(0, R)$,
$$\int_{B(0, R)} |g| = \int_{B(0, R)} |g - g * \rho_n| \le \|g - g * \rho_n\|_1 \xrightarrow[n \to +\infty]{} 0.$$
Le membre de gauche ne dépend pas de $n$ : $\int_{B(0, R)} |g| = 0$, donc $g = 0$ presque partout sur $B(0, R)$. Or $g = f$ sur $B(0, R)$ : $f = 0$ presque partout sur $B(0, R)$.

**Conclusion.** $\mathbb{R}^d = \bigcup_{R \ge 1} B(0, R)$ est une réunion dénombrable, et une réunion dénombrable d'ensembles négligeables est négligeable : $f = 0$ presque partout sur $\mathbb{R}^d$.`,
    },
  },
};

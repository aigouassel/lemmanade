import type { HandwrittenSheet } from "./define.ts";

export const INFINITE_DIMENSION_COURSE: HandwrittenSheet = {
  notion: "infinite-dimension",
  kind: "course",
  content: {
    intro: String.raw`En dimension finie, toutes les normes sont équivalentes, toute application linéaire est continue et les compacts sont les fermés bornés. Aucune de ces trois propriétés ne survit en dimension infinie : le théorème de Riesz dit même que la compacité de la boule unité fermée caractérise la dimension finie.`,
    definitions: [
      {
        term: "Comparaison de deux normes",
        statement: String.raw`Soit $N_1$, $N_2$ deux normes sur un même espace vectoriel $E$. On dit que $N_1$ est **dominée** par $N_2$ s'il existe $C > 0$ tel que $N_1(x) \le C\, N_2(x)$ pour tout $x \in E$. Les normes sont **équivalentes** si chacune est dominée par l'autre.

$N_1$ n'est **pas** dominée par $N_2$ si et seulement s'il existe une suite $(x_n)$ de vecteurs non nuls telle que $\dfrac{N_1(x_n)}{N_2(x_n)} \to +\infty$.`,
      },
      {
        term: "Distance à un sous-espace",
        statement: String.raw`Soit $F$ un sous-espace vectoriel d'un espace normé $E$ et $x \in E$. La **distance de $x$ à $F$** est
$$d(x, F) = \inf_{y \in F} \|x - y\|.$$
On a $d(x, F) = 0$ si et seulement si $x \in \overline{F}$. En particulier, si $F$ est fermé et $x \notin F$, alors $d(x, F) > 0$.`,
      },
      {
        term: "Espace de dimension infinie",
        statement: String.raw`Un espace vectoriel $E$ est de **dimension infinie** s'il n'est engendré par aucune famille finie, ce qui équivaut à l'existence d'une suite $(e_n)_{n \in \mathbb{N}}$ de vecteurs de $E$ linéairement indépendants. Exemples : $\mathbb{R}[X]$, $C([0, 1])$, $\ell^p$.`,
      },
    ],
    theorems: [
      {
        name: "Lemme de Riesz",
        statement: String.raw`Soit $E$ un espace normé, $F$ un sous-espace vectoriel **fermé** de $E$, distinct de $E$, et $\varepsilon \in \,]0, 1[$. Il existe $u \in E$ tel que
$$\|u\| = 1 \quad \text{et} \quad d(u, F) \ge 1 - \varepsilon.$$`,
        proofIdea: String.raw`Soit $x \in E \setminus F$ : comme $F$ est fermé, $d = d(x, F) > 0$. Puisque $\frac{d}{1 - \varepsilon} > d$, il existe $y \in F$ tel que $\|x - y\| \le \frac{d}{1 - \varepsilon}$. On pose $u = \frac{x - y}{\|x - y\|}$. Pour $z \in F$, le vecteur $y + \|x - y\|\, z$ est dans $F$, donc
$$\|u - z\| = \frac{\|x - (y + \|x - y\|\, z)\|}{\|x - y\|} \ge \frac{d}{\|x - y\|} \ge 1 - \varepsilon.$$`,
      },
      {
        name: "Théorème de Riesz",
        statement: String.raw`Soit $E$ un espace normé. La boule unité fermée $B_f(0, 1)$ de $E$ est compacte si et seulement si $E$ est de dimension finie.`,
        proofIdea: String.raw`En dimension finie, la boule est fermée et bornée, donc compacte. Si $E$ est de dimension infinie, on construit par récurrence des vecteurs unitaires $(u_n)$ : $F_n = \mathrm{Vect}(u_0, \dots, u_n)$ est de dimension finie, donc fermé, et distinct de $E$ ; le lemme de Riesz avec $\varepsilon = \frac{1}{2}$ fournit $u_{n+1}$ unitaire tel que $d(u_{n+1}, F_n) \ge \frac{1}{2}$. Alors $\|u_n - u_m\| \ge \frac{1}{2}$ pour $n \neq m$ : aucune sous-suite n'est de Cauchy, et la boule n'a pas la propriété de Bolzano-Weierstrass.`,
      },
      {
        name: "Les compacts sont d'intérieur vide",
        statement: String.raw`Dans un espace normé de dimension infinie, tout compact est d'intérieur vide. En particulier, aucune boule fermée de rayon $r > 0$ n'est compacte, et « fermé borné » n'entraîne pas « compact ».`,
        proofIdea: String.raw`Si un compact $K$ contenait une boule $B_f(a, r)$ avec $r > 0$, celle-ci serait compacte comme fermé d'un compact. Son image par l'application continue $x \mapsto \frac{x - a}{r}$ est $B_f(0, 1)$, qui serait compacte : cela contredit le théorème de Riesz.`,
      },
      {
        name: "Normes et formes linéaires en dimension infinie",
        statement: String.raw`Soit $(E, \|\cdot\|)$ un espace normé de dimension infinie. Alors :

- il existe une forme linéaire sur $E$ qui n'est pas continue ;
- il existe une norme sur $E$ qui n'est pas équivalente à $\|\cdot\|$.

Avec le cas de la dimension finie, on obtient : $E$ est de dimension finie si et seulement si toutes les normes sur $E$ sont équivalentes, si et seulement si toute forme linéaire sur $E$ est continue.`,
        proofIdea: String.raw`On choisit une base algébrique de $E$ formée de vecteurs unitaires (elle existe par le lemme de Zorn) et on en extrait une suite $(e_n)_{n \in \mathbb{N}}$ de vecteurs distincts. On définit une forme linéaire $\varphi$ sur la base par $\varphi(e_n) = n$ et $\varphi = 0$ sur les autres vecteurs de la base. Comme $\|e_n\| = 1$ et $|\varphi(e_n)| = n$, $\varphi$ n'est pas bornée sur la boule unité : elle n'est pas continue. Alors $N(x) = \|x\| + |\varphi(x)|$ est une norme, et $N(e_n) = n + 1$ avec $\|e_n\| = 1$ : $N$ n'est pas dominée par $\|\cdot\|$.`,
      },
      {
        name: "Hyperplans : fermés ou denses",
        statement: String.raw`Soit $\varphi$ une forme linéaire non nulle sur un espace normé $E$ et $H = \ker \varphi$. Si $\varphi$ est continue, $H$ est fermé. Si $\varphi$ n'est pas continue, $H$ est dense dans $E$ (et n'est donc pas fermé). En dimension infinie, un sous-espace vectoriel n'est donc pas toujours fermé.`,
        proofIdea: String.raw`Si $\varphi$ est continue, $H = \varphi^{-1}(\{0\})$ est fermé. Sinon, $\varphi$ n'est pas bornée sur la boule unité : pour tout $n \ge 1$, il existe $x_n$ avec $\|x_n\| \le 1$ et $|\varphi(x_n)| \ge n$. Pour $x \in E$, le vecteur $y_n = x - \frac{\varphi(x)}{\varphi(x_n)}\, x_n$ vérifie $\varphi(y_n) = 0$ et $\|x - y_n\| \le \frac{|\varphi(x)|}{n} \to 0$ : $x$ est limite d'une suite de $H$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Sur $C([0, 1])$, les normes $\|f\|_1 = \int_0^1 |f(t)|\, dt$ et $\|f\|_\infty = \sup_{[0, 1]} |f|$ ne sont pas équivalentes.`,
        explanation: String.raw`On a $\|f\|_1 \le \|f\|_\infty$ pour toute $f$ : $\|\cdot\|_1$ est dominée par $\|\cdot\|_\infty$. Mais pour $f_n(t) = t^n$, $\|f_n\|_\infty = 1$ et $\|f_n\|_1 = \frac{1}{n + 1}$, donc $\frac{\|f_n\|_\infty}{\|f_n\|_1} = n + 1 \to +\infty$ : $\|\cdot\|_\infty$ n'est pas dominée par $\|\cdot\|_1$. La suite $(f_n)$ tend vers $0$ pour $\|\cdot\|_1$ et pas pour $\|\cdot\|_\infty$.`,
      },
      {
        statement: String.raw`Une forme linéaire discontinue et un hyperplan dense dans $\mathbb{R}[X]$.`,
        explanation: String.raw`On munit $\mathbb{R}[X]$ de la norme $\|P\| = \sup_{t \in [0, 1]} |P(t)|$ et on pose $\varphi(P) = P(2)$. Alors $\|X^n\| = 1$ et $\varphi(X^n) = 2^n$ : $\varphi$ n'est pas continue. L'hyperplan $H = \{P : P(2) = 0\}$ est dense ; par exemple, $P_n = 1 - \frac{X^n}{2^n}$ est dans $H$ et $\|1 - P_n\| = 2^{-n} \to 0$, alors que le polynôme constant $1$ n'est pas dans $H$.`,
      },
      {
        statement: String.raw`La boule unité fermée de $\ell^2$ n'est pas compacte.`,
        explanation: String.raw`Les vecteurs $e_n$ de la base canonique sont unitaires et $\|e_n - e_m\|_2 = \sqrt{2}$ pour $n \neq m$ : la suite $(e_n)$ n'a aucune sous-suite de Cauchy. C'est la suite du théorème de Riesz, construite ici explicitement.`,
      },
      {
        statement: String.raw`Cas limite : dans le lemme de Riesz, on ne peut pas toujours prendre $\varepsilon = 0$.`,
        explanation: String.raw`Soit $E = \{f \in C([0, 1]) : f(0) = 0\}$ muni de $\|\cdot\|_\infty$, $\varphi(f) = \int_0^1 f(t)\, dt$ et $F = \ker \varphi$, hyperplan fermé de $E$. Soit $u \in E$ avec $\|u\|_\infty = 1$. Pour $g \in E$ tel que $\varphi(g) \neq 0$, le vecteur $u - \frac{\varphi(u)}{\varphi(g)}\, g$ est dans $F$, donc $d(u, F) \le |\varphi(u)|\, \frac{\|g\|_\infty}{|\varphi(g)|}$. Avec $g_n(t) = \min(nt, 1)$, $\|g_n\|_\infty = 1$ et $\varphi(g_n) = 1 - \frac{1}{2n}$ ; en faisant tendre $n$ vers $+\infty$, on obtient $d(u, F) \le |\varphi(u)|$. Or $|\varphi(u)| \le \int_0^1 |u| < 1$, car $|u|$ est continue, majorée par $1$ et strictement inférieure à $1$ au voisinage de $0$. Aucun vecteur unitaire n'est à distance $1$ de $F$. (En dimension finie, la compacité de la sphère unité permet au contraire d'atteindre $\varepsilon = 0$.)`,
      },
    ],
  },
};

export const INFINITE_DIMENSION_METHOD: HandwrittenSheet = {
  notion: "infinite-dimension",
  kind: "method",
  content: {
    goal: String.raw`Décider si deux normes sur un espace de dimension infinie sont équivalentes, montrer qu'une partie fermée et bornée n'est pas compacte, et utiliser le théorème de Riesz pour prouver qu'un espace est de dimension finie.`,
    whenToUse: String.raw`L'énoncé compare deux normes sur un espace de fonctions, de suites ou de polynômes ; il demande si une boule ou une sphère est compacte ; ou il faut montrer qu'un sous-espace (un noyau, un espace propre) est de dimension finie sans pouvoir en exhiber une base.`,
    steps: [
      {
        title: "Chercher les inégalités vraies",
        detail: String.raw`Pour montrer que $N_1$ est dominée par $N_2$, établir $N_1(x) \le C\, N_2(x)$ pour tout $x$, avec une constante $C$ indépendante de $x$ : majoration d'une intégrale par un sup, formule $f(x) = f(0) + \int_0^x f'(t)\, dt$, inégalité de Cauchy-Schwarz. Les deux sens sont nécessaires pour l'équivalence.`,
      },
      {
        title: "Réfuter une domination par une suite",
        detail: String.raw`Pour montrer que $N_1$ n'est pas dominée par $N_2$, exhiber une suite $(x_n)$ telle que $\frac{N_1(x_n)}{N_2(x_n)} \to +\infty$. Suites à essayer : $t \mapsto t^n$, des fonctions « pics » de plus en plus étroites, des fonctions qui oscillent de plus en plus vite comme $t \mapsto \sin(nt)$, les $e_n$ ou les sommes $e_0 + \dots + e_n$ dans un espace de suites.`,
      },
      {
        title: "Utiliser ce que conservent des normes équivalentes",
        detail: String.raw`Deux normes équivalentes ont les mêmes suites convergentes (avec les mêmes limites), les mêmes suites de Cauchy, les mêmes fermés, les mêmes formes linéaires continues, et l'une est complète si et seulement si l'autre l'est. Il suffit donc d'une suite qui converge pour l'une et pas pour l'autre, ou d'une forme linéaire continue pour l'une et pas pour l'autre, pour conclure à la non-équivalence.`,
      },
      {
        title: "Montrer qu'une partie bornée n'est pas compacte",
        detail: String.raw`Exhiber une suite $(x_n)$ de la partie et un $\delta > 0$ tels que $\|x_n - x_m\| \ge \delta$ pour tous $n \neq m$ : aucune sous-suite n'est de Cauchy. Si l'on ne demande pas de suite explicite, le théorème de Riesz suffit : il reste à justifier que l'espace est de dimension infinie, par une famille libre infinie.`,
      },
      {
        title: "Montrer qu'un espace est de dimension finie par Riesz",
        detail: String.raw`Pour un sous-espace $G$ dont on ne connaît pas de base, montrer que sa boule unité fermée est compacte : toute suite bornée de $G$ a une sous-suite convergente dans $G$. C'est l'argument qui donne la dimension finie de $\ker(T - \lambda\, \mathrm{Id})$ pour un opérateur compact $T$ et $\lambda \neq 0$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire qu'en dimension infinie deux normes ne sont jamais équivalentes.",
        counterexample: String.raw`Sur $C([0, 1])$, $N(f) = \|f\|_\infty + |f(0)|$ vérifie $\|f\|_\infty \le N(f) \le 2\, \|f\|_\infty$ : $N$ et $\|\cdot\|_\infty$ sont équivalentes. Le théorème dit seulement qu'il **existe** des normes non équivalentes.`,
      },
      {
        statement: "Conclure à la non-compacité parce qu'une suite ne converge pas : il faut qu'aucune sous-suite ne converge.",
        counterexample: String.raw`Dans le compact $[-1, 1]$, la suite $((-1)^n)$ ne converge pas, mais ses sous-suites d'indices pairs et impairs convergent.`,
      },
      {
        statement: String.raw`Appliquer le lemme de Riesz à un sous-espace qui n'est pas fermé.`,
        counterexample: String.raw`Dans $(C([0, 1]), \|\cdot\|_\infty)$, le sous-espace $F$ des fonctions polynomiales est distinct de l'espace mais dense (théorème de Weierstrass) : $d(u, F) = 0$ pour toute $u$, et aucun vecteur unitaire n'est à distance $\ge \frac{1}{2}$ de $F$.`,
      },
      {
        statement: String.raw`Tester l'équivalence sur une seule suite : une suite pour laquelle le rapport $\frac{N_1(x_n)}{N_2(x_n)}$ reste borné ne prouve rien, il faut une inégalité valable pour tout vecteur.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $E = C^1([0, 1], \mathbb{R})$, on considère les normes
$$N_1(f) = \|f\|_\infty, \qquad N_2(f) = \|f\|_\infty + \|f'\|_\infty, \qquad N_3(f) = |f(0)| + \|f'\|_\infty.$$

1. Montrer que $N_2$ et $N_3$ sont équivalentes.
2. Montrer que $N_1$ et $N_2$ ne sont pas équivalentes.
3. Justifier que la boule unité fermée de $(E, N_2)$ n'est pas compacte, puis exhiber une suite de cette boule sans sous-suite convergente pour $N_2$.`,
      solution: String.raw`**1.** Comme $|f(0)| \le \|f\|_\infty$, on a $N_3 \le N_2$. Réciproquement, pour $x \in [0, 1]$, $f(x) = f(0) + \int_0^x f'(t)\, dt$, donc $|f(x)| \le |f(0)| + x\, \|f'\|_\infty \le N_3(f)$. Ainsi $\|f\|_\infty \le N_3(f)$, puis
$$N_2(f) = \|f\|_\infty + \|f'\|_\infty \le N_3(f) + N_3(f) = 2\, N_3(f).$$
Donc $N_3 \le N_2 \le 2\, N_3$ : les deux normes sont équivalentes.

**2.** On a $N_1 \le N_2$, mais l'inégalité inverse est fausse. Pour $f_n(x) = x^n$ ($n \ge 1$), $f_n'(x) = n x^{n-1}$, donc $N_1(f_n) = 1$ et $N_2(f_n) = 1 + n$. Le rapport $\frac{N_2(f_n)}{N_1(f_n)} = n + 1$ tend vers $+\infty$ : $N_2$ n'est pas dominée par $N_1$.

**3.** Les fonctions $x \mapsto x^n$, $n \in \mathbb{N}$, forment une famille libre de $E$ : $E$ est de dimension infinie et, par le théorème de Riesz, la boule unité fermée de $(E, N_2)$ n'est pas compacte.

Suite explicite : pour $n \in \mathbb{N}$, posons
$$h_n(x) = \frac{\sin(2^n \pi x)}{2^{n+1} \pi}, \qquad h_n'(x) = \frac{1}{2} \cos(2^n \pi x).$$
On a $\|h_n\|_\infty = \frac{1}{2^{n+1} \pi}$ (le sinus vaut $1$ en $x = 2^{-n-1} \in [0, 1]$) et $\|h_n'\|_\infty = \frac{1}{2}$ (valeur en $0$), donc
$$N_2(h_n) = \frac{1}{2^{n+1} \pi} + \frac{1}{2} \le \frac{1}{2\pi} + \frac{1}{2} < 1 :$$
les $h_n$ sont dans la boule unité. Soit $n < m$ et $x_0 = 2^{-n} \in [0, 1]$. Alors $\cos(2^n \pi x_0) = \cos(\pi) = -1$ et $\cos(2^m \pi x_0) = \cos(2^{m-n} \pi) = 1$, car $2^{m-n}$ est un entier pair. Donc
$$N_2(h_m - h_n) \ge \|h_m' - h_n'\|_\infty \ge |h_m'(x_0) - h_n'(x_0)| = \frac{1}{2} + \frac{1}{2} = 1.$$
Les termes de la suite sont deux à deux à distance au moins $1$ pour $N_2$ : aucune sous-suite n'est de Cauchy, donc aucune ne converge.

Remarque : $N_1(h_n) = \frac{1}{2^{n+1} \pi} \to 0$, donc $(h_n)$ converge vers $0$ pour $N_1$ alors qu'elle n'a aucune sous-suite convergente pour $N_2$. On retrouve que les deux normes ne sont pas équivalentes.`,
    },
  },
};

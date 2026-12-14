import type { HandwrittenSheet } from "./define.ts";

export const STURM_LIOUVILLE_COURSE: HandwrittenSheet = {
  notion: "sturm-liouville",
  kind: "course",
  content: {
    intro: String.raw`Un problème de Sturm-Liouville est une équation différentielle linéaire d'ordre 2 dépendant d'un paramètre $\lambda$, avec une condition à chaque extrémité du segment : il n'a de solution non nulle que pour certaines valeurs de $\lambda$. Les solutions correspondantes forment une base hilbertienne, ce qui généralise les séries de Fourier et justifie la séparation des variables pour les équations de la chaleur et des ondes.`,
    definitions: [
      {
        term: "Problème de Sturm-Liouville régulier",
        statement: String.raw`Soit $[a, b]$ un segment, $p \in C^1([a, b])$ avec $p > 0$, $q \in C([a, b])$ à valeurs réelles et $w \in C([a, b])$ avec $w > 0$ (le **poids**). Le **problème de Sturm-Liouville régulier** associé consiste à chercher $\lambda$ et $u \in C^2([a, b])$ tels que
$$-(p u')' + q u = \lambda\, w\, u \quad \text{sur } [a, b],$$
avec les **conditions aux limites séparées**
$$\alpha_1 u(a) + \alpha_2 u'(a) = 0, \qquad \beta_1 u(b) + \beta_2 u'(b) = 0,$$
où $(\alpha_1, \alpha_2) \neq (0, 0)$ et $(\beta_1, \beta_2) \neq (0, 0)$ sont des couples de réels. Cas usuels : **Dirichlet** ($u = 0$ au bord), **Neumann** ($u' = 0$ au bord), **Robin** (les deux coefficients non nuls).`,
      },
      {
        term: "Valeur propre, fonction propre",
        statement: String.raw`Un nombre $\lambda$ est une **valeur propre** du problème s'il existe une solution $u$ non identiquement nulle ; une telle $u$ est une **fonction propre** associée à $\lambda$. En posant
$$L u = \frac{1}{w}\big({-(p u')'} + q u\big),$$
l'équation s'écrit $L u = \lambda u$ : on cherche les valeurs propres de l'opérateur $L$ sur l'espace des fonctions $C^2$ qui vérifient les conditions aux limites.`,
      },
      {
        term: String.raw`Produit scalaire à poids, espace $L^2_w$`,
        statement: String.raw`On munit $L^2(]a, b[)$ du produit scalaire
$$\langle f, g \rangle_w = \int_a^b f(x)\, g(x)\, w(x)\, \mathrm{d}x,$$
et l'on note $L^2_w(]a, b[)$ l'espace de Hilbert obtenu. Comme $w$ est continue et strictement positive sur le segment, la norme $\|\cdot\|_w$ est équivalente à la norme $L^2$ usuelle : seuls le produit scalaire et donc l'orthogonalité changent.`,
      },
    ],
    theorems: [
      {
        name: "Identité de Lagrange et symétrie",
        statement: String.raw`Pour $u, v \in C^2([a, b])$,
$$\int_a^b \big( (L u)\, v - u\, (L v) \big)\, w\, \mathrm{d}x = \Big[ p\, (u v' - u' v) \Big]_a^b.$$
Si $u$ et $v$ vérifient les conditions aux limites séparées, le crochet est nul : $\langle L u, v \rangle_w = \langle u, L v \rangle_w$. Par conséquent, les valeurs propres sont **réelles** et deux fonctions propres associées à des valeurs propres distinctes sont **orthogonales** dans $L^2_w$.`,
        proofIdea: String.raw`On vérifie que $-(p u')' v + u (p v')' = \big(p (u v' - u' v)\big)'$ et l'on intègre. En $a$, les vecteurs $(u(a), u'(a))$ et $(v(a), v'(a))$ sont tous deux dans la droite d'équation $\alpha_1 X + \alpha_2 Y = 0$, donc colinéaires : $u v' - u' v$ s'annule en $a$, et de même en $b$. Si $L u = \lambda u$ avec $u$ à valeurs complexes, $\bar u$ vérifie les mêmes conditions et $L \bar u = \bar\lambda \bar u$, d'où $(\lambda - \bar\lambda) \int_a^b |u|^2 w = 0$ et $\lambda \in \mathbb{R}$. Si $L u = \lambda u$ et $L v = \mu v$, la symétrie donne $(\lambda - \mu) \langle u, v \rangle_w = 0$.`,
      },
      {
        name: "Simplicité des valeurs propres",
        statement: String.raw`Pour un problème régulier à conditions séparées, chaque espace propre est de dimension $1$ : deux fonctions propres associées à la même valeur propre sont proportionnelles.`,
        proofIdea: String.raw`Soit $u$, $v$ deux fonctions propres pour la même valeur $\lambda$. Elles sont solutions de la même équation linéaire d'ordre 2 et, par la condition en $a$, les vecteurs $(u(a), u'(a))$ et $(v(a), v'(a))$ sont colinéaires et non nuls. Il existe donc $c$ tel que $v - c u$ et sa dérivée s'annulent en $a$ ; par unicité dans le théorème de Cauchy-Lipschitz, $v = c u$.`,
      },
      {
        name: "Théorème spectral de Sturm-Liouville",
        statement: String.raw`Les valeurs propres d'un problème régulier à conditions séparées forment une suite strictement croissante de réels
$$\lambda_0 < \lambda_1 < \lambda_2 < \cdots, \qquad \lambda_n \to +\infty.$$
Si $\varphi_n$ est une fonction propre associée à $\lambda_n$ avec $\|\varphi_n\|_w = 1$, la famille $(\varphi_n)_{n \in \mathbb{N}}$ est une **base hilbertienne** de $L^2_w(]a, b[)$ : pour toute $f \in L^2_w$,
$$f = \sum_{n = 0}^{+\infty} \langle f, \varphi_n \rangle_w\, \varphi_n \quad \text{dans } L^2_w, \qquad \|f\|_w^2 = \sum_{n = 0}^{+\infty} \langle f, \varphi_n \rangle_w^2.$$`,
        proofIdea: String.raw`Pour une fonction propre, une intégration par parties donne $\lambda \|u\|_w^2 = \int_a^b (p u'^2 + q u^2) - \big[p u' u\big]_a^b$. Le crochet est nul (Dirichlet, Neumann) ou formé de termes $c\, u(a)^2$, $c'\, u(b)^2$ (Robin), que l'on contrôle par l'inégalité $u(x_0)^2 \le \varepsilon \int_a^b u'^2 + C_\varepsilon \int_a^b u^2$, valable pour tout $\varepsilon > 0$ : les valeurs propres sont donc minorées, et l'on choisit un réel $\mu$ strictement inférieur à ce minorant. Le problème $(L - \mu) u = f$ avec les conditions aux limites a alors une unique solution $u = T f$, donnée par une **fonction de Green** continue et symétrique : $T f(x) = \int_a^b G(x, y) f(y) w(y)\, \mathrm{d}y$. L'opérateur $T$ est compact (noyau continu), auto-adjoint (symétrie de $G$) et injectif sur $L^2_w$. Le théorème spectral des opérateurs compacts auto-adjoints donne une base hilbertienne de vecteurs propres de $T$, de valeurs propres $\nu_n \to 0$ ; ce sont des fonctions propres de $L$, de valeurs propres $\lambda_n = \mu + \frac{1}{\nu_n}$, donc $|\lambda_n| \to +\infty$. Comme elles sont minorées, $\lambda_n \to +\infty$ ; elles sont simples, donc on peut les ranger en une suite strictement croissante.`,
      },
      {
        name: "Théorème d'oscillation de Sturm",
        statement: String.raw`Avec la numérotation $\lambda_0 < \lambda_1 < \cdots$ du théorème spectral, une fonction propre associée à $\lambda_n$ a exactement $n$ zéros dans l'intervalle ouvert $]a, b[$. En particulier, les fonctions propres associées à $\lambda_0$ ne s'annulent pas sur $]a, b[$.`,
        proofIdea: String.raw`On pose $u = r \sin\theta$, $p u' = r \cos\theta$ (variables de Prüfer), ce qui donne $\theta' = \frac{1}{p} \cos^2\theta + (\lambda w - q) \sin^2\theta$. Les zéros de $u$ sont les points où $\theta \in \pi\mathbb{Z}$, et $\theta' = \frac{1}{p} > 0$ en ces points : $\theta$ ne franchit les multiples de $\pi$ qu'en croissant. La condition en $a$ fixe $\theta(a) \in [0, \pi[$ ; la valeur $\theta(b, \lambda)$ est continue et strictement croissante en $\lambda$, de limite $0$ en $-\infty$ et $+\infty$ en $+\infty$. La condition en $b$ s'écrit $\theta(b, \lambda) = \beta + n\pi$ avec $\beta \in\, ]0, \pi]$ fixé et $n \in \mathbb{N}$ : il y a une solution $\lambda_n$ par entier $n$, et $\theta$ franchit alors exactement $\pi, 2\pi, \dots, n\pi$ sur $]a, b[$.`,
      },
      {
        name: "Quotient de Rayleigh (conditions de Dirichlet)",
        statement: String.raw`Pour le problème régulier avec $u(a) = u(b) = 0$, toute $u \in C^2([a, b])$ non nulle vérifiant $u(a) = u(b) = 0$ satisfait
$$\lambda_0 \le \frac{\displaystyle\int_a^b \big( p\, u'^2 + q\, u^2 \big)\, \mathrm{d}x}{\displaystyle\int_a^b u^2\, w\, \mathrm{d}x},$$
avec égalité si et seulement si $u$ est une fonction propre associée à $\lambda_0$. En particulier $\lambda_0 \ge \min_{[a, b]} \frac{q}{w}$.`,
        proofIdea: String.raw`Une intégration par parties, dont le crochet est nul grâce aux conditions de Dirichlet, donne $\langle L u, u \rangle_w = \int_a^b (p u'^2 + q u^2)$. Posons $c_n = \langle u, \varphi_n \rangle_w$. Par symétrie, $\langle L u, \varphi_n \rangle_w = \langle u, L \varphi_n \rangle_w = \lambda_n c_n$, donc l'égalité de Parseval donne $\langle L u, u \rangle_w = \sum_n \lambda_n c_n^2 \ge \lambda_0 \sum_n c_n^2 = \lambda_0 \|u\|_w^2$, avec égalité si et seulement si $c_n = 0$ pour tout $n \ge 1$. La minoration vient de $p u'^2 \ge 0$ et $q u^2 \ge \min \frac{q}{w} \cdot w u^2$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$-u'' = \lambda u$ sur $[0, \pi]$ avec $u(0) = u(\pi) = 0$ : on retrouve les séries de Fourier en sinus.`,
        explanation: String.raw`Ici $p = w = 1$, $q = 0$. Le quotient de Rayleigh donne $\lambda > 0$ ; avec $\lambda = k^2$, $k > 0$, les solutions nulles en $0$ sont $A \sin(kx)$, et $\sin(k\pi) = 0$ impose $k \in \mathbb{N}^*$. Donc $\lambda_n = (n + 1)^2$ et $\varphi_n(x) = \sqrt{\frac{2}{\pi}} \sin((n + 1)x)$, $n \in \mathbb{N}$. La fonction $\varphi_n$ s'annule sur $]0, \pi[$ aux $n$ points $\frac{j\pi}{n + 1}$, $1 \le j \le n$, comme le prévoit le théorème d'oscillation. Avec les conditions de Neumann $u'(0) = u'(\pi) = 0$, on obtient $\lambda_n = n^2$ et les fonctions $\cos(nx)$ : $\lambda_0 = 0$ est valeur propre, de fonction propre constante.`,
      },
      {
        statement: String.raw`Une condition de Robin : $-u'' = \lambda u$ sur $[0, 1]$, $u(0) = 0$, $u'(1) + u(1) = 0$. Les valeurs propres ne sont pas explicites.`,
        explanation: String.raw`Pour une fonction propre, $\lambda \int_0^1 u^2 = \int_0^1 u'^2 - u'(1) u(1) = \int_0^1 u'^2 + u(1)^2 > 0$, donc $\lambda = k^2$ avec $k > 0$ et $u = A \sin(kx)$. La condition en $1$ donne $k \cos k + \sin k = 0$, soit $\tan k = -k$ (car $\cos k = 0$ est exclu). Cette équation a exactement une racine $k_n$ dans chaque intervalle $\big](n + \frac{1}{2})\pi, (n + 1)\pi\big[$, $n \in \mathbb{N}$, et aucune autre racine strictement positive : $\lambda_n = k_n^2$, avec $k_n - (n + \frac{1}{2})\pi \to 0$. Les fonctions $\sin(k_n x)$ sont deux à deux orthogonales dans $L^2(]0, 1[)$, ce qui n'a rien d'évident sur la formule.`,
      },
      {
        statement: String.raw`Cas limite : les conditions périodiques ne sont pas séparées, et la simplicité tombe.`,
        explanation: String.raw`Pour $-u'' = \lambda u$ sur $[0, 2\pi]$ avec $u(0) = u(2\pi)$ et $u'(0) = u'(2\pi)$, chaque condition mêle les deux extrémités. Le crochet de l'identité de Lagrange est encore nul, donc les valeurs propres sont réelles et les espaces propres orthogonaux. Mais pour $n \ge 1$, la valeur propre $n^2$ a pour fonctions propres $\cos(nx)$ et $\sin(nx)$, non proportionnelles : l'espace propre est de dimension $2$. Le théorème d'oscillation est faux lui aussi : $\cos x$ et $\sin x$, associées à la même valeur propre $1$, ont respectivement $2$ zéros et $1$ zéro dans $]0, 2\pi[$.`,
      },
    ],
  },
};

export const STURM_LIOUVILLE_METHOD: HandwrittenSheet = {
  notion: "sturm-liouville",
  kind: "method",
  content: {
    goal: String.raw`Déterminer les valeurs propres et les fonctions propres d'un problème aux limites d'ordre 2, puis développer une fonction donnée sur la base orthogonale obtenue.`,
    whenToUse: String.raw`Une équation linéaire d'ordre 2 contient un paramètre $\lambda$ et s'accompagne d'une condition à chaque extrémité d'un segment ; ou la séparation des variables dans une équation aux dérivées partielles (chaleur, ondes) conduit à un tel problème en la variable d'espace.`,
    steps: [
      {
        title: "Mettre l'équation sous forme auto-adjointe",
        detail: String.raw`Une équation $a_2 u'' + a_1 u' + a_0 u + \lambda u = 0$, avec $a_2 > 0$ sur $[a, b]$, n'est en général pas de la forme voulue. On pose $p = \exp\big(\int \frac{a_1}{a_2}\big)$ et l'on multiplie l'équation par $\frac{p}{a_2}$ : comme $p' = \frac{a_1}{a_2}\, p$, elle devient
$$-(p u')' + q u = \lambda w u, \qquad q = -\frac{p\, a_0}{a_2}, \quad w = \frac{p}{a_2}.$$
Vérifier ensuite que le problème est régulier : $p > 0$ et $w > 0$ sur tout le segment, conditions séparées.`,
      },
      {
        title: "Localiser les valeurs propres avant de calculer",
        detail: String.raw`Multiplier l'équation par $u$ et intégrer par parties :
$$\lambda \int_a^b u^2 w = \int_a^b \big( p u'^2 + q u^2 \big) - \Big[ p u' u \Big]_a^b.$$
Avec les conditions aux limites, on en déduit souvent le signe de $\lambda$ (par exemple $\lambda > 0$ pour Dirichlet avec $q \ge 0$), ce qui évite de traiter des cas inutiles.`,
      },
      {
        title: "Résoudre l'équation, puis imposer les conditions aux limites",
        detail: String.raw`Pour chaque régime de $\lambda$ restant, écrire la solution générale $u = A u_1 + B u_2$. Les deux conditions aux limites forment un système linéaire homogène en $(A, B)$ : $\lambda$ est valeur propre si et seulement si son déterminant est nul. Cette équation en $\lambda$ donne la suite $(\lambda_n)$, parfois de façon implicite seulement (équation transcendante).`,
      },
      {
        title: "Normaliser et développer",
        detail: String.raw`Les fonctions propres $\psi_n$ sont orthogonales pour $\langle \cdot, \cdot \rangle_w$ : c'est le théorème, inutile de le recalculer. Pour $f \in L^2_w$,
$$f = \sum_{n = 0}^{+\infty} c_n \psi_n, \qquad c_n = \frac{\langle f, \psi_n \rangle_w}{\|\psi_n\|_w^2},$$
la série convergeant dans $L^2_w$. Contrôler le résultat avec l'égalité de Parseval $\|f\|_w^2 = \sum_n c_n^2 \|\psi_n\|_w^2$, ou en comptant les zéros de $\psi_n$ sur $]a, b[$ (il doit y en avoir $n$).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier le poids $w$ dans le produit scalaire : l'orthogonalité a lieu dans $L^2_w$, pas dans $L^2$.`,
        counterexample: String.raw`Les fonctions $\sin(\pi \ln x)$ et $\sin(2\pi \ln x)$ sont fonctions propres du problème de l'exemple traité, de poids $w(x) = \frac{1}{x}$ sur $[1, e]$. Elles sont orthogonales pour ce poids, mais
$$\int_1^e \sin(\pi \ln x) \sin(2\pi \ln x)\, \mathrm{d}x = -\frac{4\pi^2 (e + 1)}{(1 + \pi^2)(1 + 9\pi^2)} \neq 0.$$`,
      },
      {
        statement: String.raw`Supposer $\lambda > 0$ sans le démontrer : on perd des valeurs propres nulles ou négatives.`,
        counterexample: String.raw`Avec les conditions de Neumann, $-u'' = \lambda u$ a la valeur propre $0$ (fonctions constantes). Pour $-u'' = \lambda u$ sur $[0, 1]$ avec $u(0) = 0$ et $u'(1) = 2 u(1)$, il y a même une valeur propre strictement négative : $u(x) = \operatorname{sh}(kx)$ convient pour $\lambda = -k^2$ dès que $\operatorname{th} k = \frac{k}{2}$, équation qui a une solution $k > 0$ puisque $\operatorname{th} k > \frac{k}{2}$ près de $0^+$ et $\operatorname{th} k < 1 \le \frac{k}{2}$ pour $k \ge 2$.`,
      },
      {
        statement: String.raw`Appliquer la simplicité des valeurs propres ou le théorème d'oscillation à des conditions non séparées.`,
        counterexample: String.raw`Avec les conditions périodiques sur $[0, 2\pi]$, la valeur propre $1$ de $-u'' = \lambda u$ est double : $\cos x$ et $\sin x$.`,
      },
      {
        statement: String.raw`Traiter comme régulier un problème singulier : si $p$ ou $w$ s'annule à une extrémité, ou si l'intervalle n'est pas borné, les théorèmes de la fiche ne s'appliquent pas tels quels. Pour l'équation de Legendre $-\big((1 - x^2) u'\big)' = \lambda u$ sur $[-1, 1]$, $p$ s'annule en $\pm 1$ et les conditions aux limites sont remplacées par « $u$ bornée au voisinage de $\pm 1$ ».`,
      },
    ],
    workedExample: {
      statement: String.raw`On considère sur $[1, e]$ le problème
$$x^2 u'' + x u' + \lambda u = 0, \qquad u(1) = u(e) = 0.$$

1. Le mettre sous forme de Sturm-Liouville.
2. Déterminer ses valeurs propres et ses fonctions propres.
3. Développer la fonction constante $1$ sur les fonctions propres et vérifier l'égalité de Parseval.`,
      solution: String.raw`**1. Forme auto-adjointe.** Ici $a_2 = x^2$, $a_1 = x$ : $p = \exp\big(\int \frac{\mathrm{d}x}{x}\big) = x$ et l'on multiplie par $\frac{p}{a_2} = \frac{1}{x}$. L'équation devient $x u'' + u' + \frac{\lambda}{x} u = 0$, soit
$$-(x u')' = \lambda\, \frac{1}{x}\, u.$$
C'est un problème régulier sur $[1, e]$ avec $p(x) = x > 0$, $q = 0$, $w(x) = \frac{1}{x} > 0$, et des conditions de Dirichlet, qui sont séparées.

**2. Valeurs propres.** Soit $u$ une fonction propre réelle. En multipliant par $u$ et en intégrant par parties (le crochet est nul car $u(1) = u(e) = 0$),
$$\lambda \int_1^e \frac{u^2}{x}\, \mathrm{d}x = \int_1^e x\, u'^2\, \mathrm{d}x.$$
Le membre de droite est strictement positif : sinon $u' = 0$, $u$ serait constante, donc nulle puisque $u(1) = 0$. Donc $\lambda > 0$ et l'on écrit $\lambda = k^2$, $k > 0$.

Posons $t = \ln x \in [0, 1]$ et $v(t) = u(e^t)$. Alors $v'(t) = x u'(x)$ et $v''(t) = x^2 u''(x) + x u'(x)$, donc le problème équivaut à
$$v'' + k^2 v = 0 \text{ sur } [0, 1], \qquad v(0) = v(1) = 0.$$
La solution générale est $v = A \cos(kt) + B \sin(kt)$ ; $v(0) = 0$ donne $A = 0$, puis $v(1) = B \sin k = 0$ avec $B \neq 0$ donne $k = m\pi$, $m \in \mathbb{N}^*$. Les valeurs propres et fonctions propres sont donc, pour $n \in \mathbb{N}$,
$$\lambda_n = (n + 1)^2 \pi^2, \qquad \psi_n(x) = \sin\big((n + 1)\pi \ln x\big).$$
On retrouve bien $n$ zéros dans $]1, e[$ : les points $x = e^{j/(n + 1)}$, $1 \le j \le n$.

**3. Développement de $1$.** Le changement de variable $t = \ln x$, $\mathrm{d}t = \frac{\mathrm{d}x}{x}$, donne
$$\|\psi_n\|_w^2 = \int_1^e \sin^2\big((n + 1)\pi \ln x\big)\, \frac{\mathrm{d}x}{x} = \int_0^1 \sin^2\big((n + 1)\pi t\big)\, \mathrm{d}t = \frac{1}{2},$$
$$\langle 1, \psi_n \rangle_w = \int_0^1 \sin\big((n + 1)\pi t\big)\, \mathrm{d}t = \frac{1 - \cos((n + 1)\pi)}{(n + 1)\pi} = \frac{1 + (-1)^n}{(n + 1)\pi}.$$
Ce produit scalaire vaut $\frac{2}{(n + 1)\pi}$ si $n$ est pair et $0$ si $n$ est impair. Avec $c_n = \frac{\langle 1, \psi_n \rangle_w}{\|\psi_n\|_w^2}$ et $n = 2j$, on obtient $c_{2j} = \frac{4}{(2j + 1)\pi}$, d'où
$$1 = \sum_{j = 0}^{+\infty} \frac{4}{(2j + 1)\pi}\, \sin\big((2j + 1)\pi \ln x\big) \quad \text{dans } L^2_w(]1, e[).$$
La convergence n'est pas uniforme sur $[1, e]$ : chaque somme partielle s'annule en $1$ et en $e$, pas la fonction $1$.

**Vérification par Parseval.** D'un côté $\|1\|_w^2 = \int_1^e \frac{\mathrm{d}x}{x} = 1$. De l'autre,
$$\sum_{j = 0}^{+\infty} c_{2j}^2\, \|\psi_{2j}\|_w^2 = \sum_{j = 0}^{+\infty} \frac{16}{(2j + 1)^2 \pi^2} \cdot \frac{1}{2} = \frac{8}{\pi^2} \sum_{j = 0}^{+\infty} \frac{1}{(2j + 1)^2} = \frac{8}{\pi^2} \cdot \frac{\pi^2}{8} = 1.$$`,
    },
  },
};

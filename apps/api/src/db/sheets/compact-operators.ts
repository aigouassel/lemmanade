import type { HandwrittenSheet } from "./define.ts";

export const COMPACT_OPERATORS_COURSE: HandwrittenSheet = {
  notion: "compact-operators",
  kind: "course",
  content: {
    intro: String.raw`Un opérateur compact envoie les parties bornées sur des parties relativement compactes : c'est la classe d'opérateurs de dimension infinie la plus proche des matrices. Limites d'opérateurs de rang fini dans les cas usuels, ils ont un spectre presque aussi simple qu'en dimension finie, ce qui permet de traiter les équations intégrales.`,
    definitions: [
      {
        term: "Opérateur compact",
        statement: String.raw`Soit $E$ et $F$ deux espaces vectoriels normés sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $B_E$ la boule unité fermée de $E$. Une application linéaire $T : E \to F$ est un **opérateur compact** si $T(B_E)$ est **relativement compacte** dans $F$, c'est-à-dire si son adhérence $\overline{T(B_E)}$ est compacte. Un opérateur compact est continu, car $T(B_E)$ est alors bornée. On note $\mathcal{K}(E, F) \subset \mathcal{L}(E, F)$ l'ensemble des opérateurs compacts, et $\mathcal{K}(E) = \mathcal{K}(E, E)$.`,
      },
      {
        term: "Caractérisation séquentielle",
        statement: String.raw`Une application linéaire $T : E \to F$ est compacte si et seulement si, pour toute suite **bornée** $(x_n)$ de $E$, la suite $(T x_n)$ admet une sous-suite convergente dans $F$. C'est la forme la plus utilisée en pratique.`,
      },
      {
        term: "Opérateur de rang fini",
        statement: String.raw`Un opérateur $T \in \mathcal{L}(E, F)$ est **de rang fini** si son image $\operatorname{Im} T$ est de dimension finie.`,
      },
      {
        term: "Spectre, valeur propre",
        statement: String.raw`Pour $T \in \mathcal{L}(E)$ avec $E$ de Banach, le **spectre** $\sigma(T)$ est l'ensemble des $\lambda \in \mathbb{K}$ tels que $T - \lambda\,\mathrm{Id}$ n'est pas bijectif. Un scalaire $\lambda$ est une **valeur propre** si $T - \lambda\,\mathrm{Id}$ n'est pas injectif. Toute valeur propre est dans le spectre ; en dimension infinie, la réciproque est fausse en général.`,
      },
    ],
    theorems: [
      {
        name: "Structure : sous-espace fermé, idéal",
        statement: String.raw`Soit $E$, $F$, $G$, $H$ des espaces vectoriels normés.

- $\mathcal{K}(E, F)$ est un sous-espace vectoriel de $\mathcal{L}(E, F)$.
- Si $F$ est un espace de Banach, $\mathcal{K}(E, F)$ est **fermé** dans $\mathcal{L}(E, F)$ pour la norme d'opérateur : une limite en norme d'opérateurs compacts est compacte.
- Si $T \in \mathcal{K}(E, F)$, $A \in \mathcal{L}(G, E)$ et $C \in \mathcal{L}(F, H)$, alors $C \circ T \circ A$ est compact.`,
        proofIdea: String.raw`Sous-espace : on extrait successivement, pour $(S x_n)$ puis pour $(T x_n)$. Fermeture : soit $T_n \to T$ avec $T_n$ compacts et $\varepsilon > 0$. On choisit $n$ tel que $\|T - T_n\| \le \varepsilon / 2$ ; $T_n(B_E)$ est recouverte par un nombre fini de boules $B(y_i, \varepsilon / 2)$, donc $T(B_E)$ par les boules $B(y_i, \varepsilon)$. Ainsi $T(B_E)$ est précompacte, et dans $F$ complet son adhérence est précompacte et complète, donc compacte. Composition : $A$ envoie une suite bornée sur une suite bornée, $T$ permet d'extraire une sous-suite d'image convergente, et $C$ continue conserve la convergence.`,
      },
      {
        name: "Rang fini et approximation",
        statement: String.raw`Tout opérateur continu de rang fini est compact. Par conséquent, si $F$ est un espace de Banach, toute limite en norme d'opérateur d'une suite d'opérateurs de rang fini est compacte.

Réciproquement, si $F$ est un **espace de Hilbert**, tout opérateur compact $T \in \mathcal{K}(E, F)$ est limite en norme d'opérateur d'une suite d'opérateurs de rang fini.`,
        proofIdea: String.raw`Rang fini : $T(B_E)$ est une partie bornée de $\operatorname{Im} T$, sous-espace de dimension finie, donc fermé dans $F$, et dans lequel les fermés bornés sont compacts. Réciproque hilbertienne : pour $\varepsilon > 0$, on recouvre $T(B_E)$ par des boules $B(y_1, \varepsilon), \dots, B(y_N, \varepsilon)$ et on note $P$ le projecteur orthogonal sur $G = \mathrm{Vect}(y_1, \dots, y_N)$. Pour $x \in B_E$, il existe $i$ tel que $\|T x - y_i\| < \varepsilon$, donc $\|T x - P T x\| = d(T x, G) < \varepsilon$. Ainsi $\|T - P T\| \le \varepsilon$ et $P T$ est de rang fini.`,
      },
      {
        name: "Dimension infinie : l'identité n'est pas compacte",
        statement: String.raw`Soit $E$ un espace vectoriel normé. L'identité de $E$ est compacte si et seulement si $E$ est de dimension finie (théorème de Riesz).

En conséquence, si $E$ est un espace de Banach de dimension infinie et $T \in \mathcal{K}(E)$, alors $T$ n'est pas bijectif : $0 \in \sigma(T)$.`,
        proofIdea: String.raw`Lemme de Riesz : si $M$ est un sous-espace fermé strict de $E$, il existe $u$ de norme $1$ avec $d(u, M) \ge \frac{1}{2}$. En dimension infinie, on construit par récurrence des vecteurs unitaires $u_n$ avec $d(u_n, \mathrm{Vect}(u_0, \dots, u_{n-1})) \ge \frac{1}{2}$ : cette suite bornée n'a aucune sous-suite de Cauchy, donc $\mathrm{Id}$ n'est pas compacte. Si $T$ compact était bijectif, son inverse serait continu (théorème d'isomorphisme de Banach) et $\mathrm{Id} = T^{-1} \circ T$ serait compacte.`,
      },
      {
        name: "Alternative de Fredholm et spectre d'un opérateur compact",
        statement: String.raw`Soit $E$ un espace de Banach, $T \in \mathcal{K}(E)$ et $\lambda \in \mathbb{K}$, $\lambda \neq 0$.

- $\ker(T - \lambda\,\mathrm{Id})$ est de dimension finie et $\operatorname{Im}(T - \lambda\,\mathrm{Id})$ est fermée.
- **Alternative de Fredholm** : $T - \lambda\,\mathrm{Id}$ est injectif si et seulement s'il est surjectif. Donc tout élément **non nul** de $\sigma(T)$ est une valeur propre.
- Pour tout $\delta > 0$, $T$ n'a qu'un nombre fini de valeurs propres de module $\ge \delta$ : les valeurs propres non nulles forment un ensemble fini ou une suite qui tend vers $0$.`,
        proofIdea: String.raw`Sur $N = \ker(T - \lambda\,\mathrm{Id})$, $T$ vaut $\lambda\,\mathrm{Id}$ : la boule unité de $N$ est égale à $\lambda^{-1} T(B_N)$, relativement compacte, donc $N$ est de dimension finie par le théorème de Riesz. Pour le dernier point, s'il existait une infinité de valeurs propres distinctes $\lambda_n$ avec $|\lambda_n| \ge \delta$, de vecteurs propres $e_n$ (linéairement indépendants), on poserait $E_n = \mathrm{Vect}(e_0, \dots, e_n)$ et le lemme de Riesz donnerait $u_n \in E_n$ unitaire avec $d(u_n, E_{n-1}) \ge \frac{1}{2}$. Comme $(T - \lambda_n\,\mathrm{Id})(E_n) \subset E_{n-1}$, on a pour $m < n$ : $T(u_n / \lambda_n) - T(u_m / \lambda_m) \in u_n + E_{n-1}$, de norme $\ge \frac{1}{2}$, alors que la suite $(u_n / \lambda_n)$ est bornée : contradiction. L'équivalence injectif-surjectif se prouve par le même procédé, appliqué aux suites des $\ker(T - \lambda\,\mathrm{Id})^n$ et des $\operatorname{Im}(T - \lambda\,\mathrm{Id})^n$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Opérateur diagonal sur $\ell^2(\mathbb{N})$ : pour $(a_n)$ bornée, $D(x) = (a_n x_n)_{n \in \mathbb{N}}$. Alors $D$ est compact si et seulement si $a_n \to 0$.`,
        explanation: String.raw`Si $a_n \to 0$, l'opérateur tronqué $D_N(x) = (a_0 x_0, \dots, a_N x_N, 0, 0, \dots)$ est de rang fini et $\|D - D_N\| = \sup_{n > N} |a_n| \to 0$ : $D$ est compact. Sinon, il existe $\delta > 0$ et une infinité d'indices $n$ avec $|a_n| \ge \delta$ ; pour deux tels indices $n \neq m$, $\|D e_n - D e_m\|_2 = \sqrt{|a_n|^2 + |a_m|^2} \ge \delta\sqrt{2}$, donc l'image par $D$ de la suite bornée formée de ces $e_n$ n'a aucune sous-suite convergente. Les valeurs propres de $D$ sont les $a_n$ : on retrouve une suite qui tend vers $0$.`,
      },
      {
        statement: String.raw`Opérateur à noyau : pour $K : [0, 1]^2 \to \mathbb{R}$ continue, $T f(x) = \int_0^1 K(x, y) f(y)\,\mathrm{d}y$ définit un opérateur compact de $(C([0, 1]), \|\cdot\|_\infty)$ dans lui-même.`,
        explanation: String.raw`Pour $\|f\|_\infty \le 1$ : $|T f(x)| \le \|K\|_\infty$ et $|T f(x) - T f(x')| \le \sup_{y \in [0, 1]} |K(x, y) - K(x', y)|$, qui tend vers $0$ quand $|x - x'| \to 0$ uniformément en $f$, par continuité uniforme de $K$ sur le compact $[0, 1]^2$ (Heine). L'image de la boule unité est bornée et équicontinue : elle est relativement compacte par le théorème d'Ascoli.`,
      },
      {
        statement: String.raw`Contre-exemple : le décalage $S(x_0, x_1, \dots) = (0, x_0, x_1, \dots)$ sur $\ell^2(\mathbb{N})$ est continu, de norme $1$, mais n'est pas compact.`,
        explanation: String.raw`$S$ est une isométrie : $\|S e_n - S e_m\|_2 = \|e_n - e_m\|_2 = \sqrt{2}$ pour $n \neq m$. La suite bornée $(e_n)$ a une image sans sous-suite de Cauchy. Plus généralement, une isométrie linéaire d'un espace de dimension infinie n'est jamais compacte.`,
      },
      {
        statement: String.raw`Cas limite : l'opérateur de Volterra $V f(x) = \int_0^x f(t)\,\mathrm{d}t$ sur $(C([0, 1]), \|\cdot\|_\infty)$ est compact et n'a **aucune** valeur propre ; son spectre est $\{0\}$.`,
        explanation: String.raw`Compacité : pour $\|f\|_\infty \le 1$, $V f$ est bornée par $1$ et $1$-lipschitzienne, et on conclut par Ascoli. Si $V f = \lambda f$ avec $\lambda \neq 0$, alors $f = \lambda^{-1} V f$ est de classe $C^1$, $f' = \lambda^{-1} f$ et $f(0) = 0$, donc $f = 0$. Si $V f = 0$, en dérivant, $f = 0$. Il n'y a donc pas de valeur propre, et par l'alternative de Fredholm aucun $\lambda \neq 0$ n'est dans le spectre. Enfin $0 \in \sigma(V)$ car l'espace est de dimension infinie : $0$ est dans le spectre sans être valeur propre.`,
      },
    ],
  },
};

export const COMPACT_OPERATORS_METHOD: HandwrittenSheet = {
  notion: "compact-operators",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un opérateur est compact, ou qu'il ne l'est pas, puis exploiter la compacité pour décrire son spectre ou résoudre une équation $T x - \lambda x = y$.`,
    whenToUse: String.raw`L'énoncé donne un opérateur explicite sur un espace de suites ou de fonctions (opérateur diagonal, décalage pondéré, opérateur intégral) et demande s'il est compact, quel est son spectre, ou si une équation du type $T x - \lambda x = y$ avec $\lambda \neq 0$ a une solution.`,
    steps: [
      {
        title: "Fixer le cadre",
        detail: String.raw`Préciser les espaces et leurs normes, vérifier que $T$ est linéaire et continu (majorer $\|T x\|$ par $C \|x\|$) et que l'espace d'arrivée est complet : c'est nécessaire pour passer à la limite en norme d'opérateur.`,
      },
      {
        title: "Approcher par des opérateurs de rang fini",
        detail: String.raw`Dans un espace de suites ou un espace de Hilbert muni d'une base hilbertienne, tronquer : $T_N$ ne garde que les $N$ premières coordonnées de $T x$. Majorer $\|(T - T_N) x\|$ par $\varepsilon_N \|x\|$ avec $\varepsilon_N \to 0$, **indépendamment de $x$** : alors $\|T - T_N\| \to 0$ et $T$ est compact.`,
      },
      {
        title: "Ou montrer directement la compacité relative de l'image de la boule",
        detail: String.raw`Dans $C(K)$ avec $K$ compact : montrer que $T(B_E)$ est bornée et équicontinue, puis invoquer Ascoli. On peut aussi factoriser $T = C \circ T_0 \circ A$ avec $T_0$ compact connu et $A$, $C$ continus.`,
      },
      {
        title: "Pour montrer la non-compacité",
        detail: String.raw`Exhiber une suite bornée $(x_n)$ et $\delta > 0$ tels que $\|T x_n - T x_m\| \ge \delta$ pour $n \neq m$ (souvent $x_n = e_n$). Autres arguments : $T$ est inversible en dimension infinie ; $T$ a une valeur propre non nulle dont l'espace propre est de dimension infinie.`,
      },
      {
        title: "Exploiter la compacité : spectre et équations",
        detail: String.raw`Chercher les valeurs propres en résolvant $T x = \lambda x$. En dimension infinie, $0 \in \sigma(T)$ ; pour $\lambda \neq 0$, l'alternative de Fredholm dit que $\lambda \in \sigma(T)$ si et seulement si $\lambda$ est valeur propre. Si $\lambda \neq 0$ n'est pas valeur propre, l'équation $T x - \lambda x = y$ a une unique solution pour tout $y$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Se contenter d'une convergence simple $T_N x \to T x$ pour chaque $x$ : il faut la convergence en norme d'opérateur.`,
        counterexample: String.raw`Sur $\ell^2(\mathbb{N})$, les projecteurs $P_N(x) = (x_0, \dots, x_N, 0, 0, \dots)$ sont de rang fini et $P_N x \to x$ pour tout $x$, mais $\mathrm{Id}$ n'est pas compacte. De fait $\|\mathrm{Id} - P_N\| = 1$ pour tout $N$, puisque $(\mathrm{Id} - P_N) e_{N+1} = e_{N+1}$.`,
      },
      {
        statement: String.raw`Confondre « $T$ envoie les compacts sur des compacts » (vrai pour toute application continue) et « $T$ est compact » (les **bornés** sont envoyés sur des parties relativement compactes).`,
        counterexample: String.raw`L'identité de $\ell^2(\mathbb{N})$ envoie tout compact sur un compact, mais n'est pas un opérateur compact : la boule unité fermée n'est pas compacte.`,
      },
      {
        statement: String.raw`Croire que $0$ est valeur propre parce que $0$ est dans le spectre, ou qu'un opérateur compact a toujours une valeur propre.`,
        counterexample: String.raw`Sur $\ell^2(\mathbb{N})$, $D(x) = \big(\frac{x_n}{n + 1}\big)_{n \in \mathbb{N}}$ est compact et injectif : $0 \in \sigma(D)$ sans être valeur propre ($D$ n'est pas surjectif : la suite $\big(\frac{1}{n + 1}\big)$ est dans $\ell^2$ mais son seul antécédent possible, la suite constante égale à $1$, n'y est pas). L'opérateur de Volterra sur $C([0, 1])$, lui, n'a aucune valeur propre.`,
      },
      {
        statement: String.raw`Appliquer l'alternative de Fredholm en $\lambda = 0$ : elle ne vaut que pour $\lambda \neq 0$.`,
        counterexample: String.raw`L'opérateur $D$ ci-dessus est compact et injectif, mais pas surjectif.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $E = \ell^2(\mathbb{N})$ (suites réelles ou complexes de carré sommable), on définit $T$ par
$$T(x_0, x_1, x_2, \dots) = \Big(0, \frac{x_0}{1}, \frac{x_1}{2}, \frac{x_2}{3}, \dots\Big), \quad \text{c'est-à-dire } (T x)_0 = 0,\ (T x)_n = \frac{x_{n-1}}{n} \text{ pour } n \ge 1.$$

1. Montrer que $T$ est un opérateur compact de $E$.
2. Montrer que $T$ n'a aucune valeur propre.
3. Déterminer $\sigma(T)$ et montrer que, pour tout $\lambda \neq 0$ et tout $y \in E$, l'équation $T x - \lambda x = y$ a une unique solution $x \in E$.`,
      solution: String.raw`**1.** $T$ est linéaire, et pour $x \in E$,
$$\|T x\|_2^2 = \sum_{n \ge 1} \frac{|x_{n-1}|^2}{n^2} \le \sum_{n \ge 1} |x_{n-1}|^2 = \|x\|_2^2,$$
donc $T$ est bien à valeurs dans $E$ et continu, avec $\|T\| \le 1$. Pour $N \ge 1$, soit $T_N$ l'opérateur qui garde les coordonnées d'indice $\le N$ de $T x$ et annule les autres : $(T_N x)_n = (T x)_n$ si $n \le N$, et $0$ sinon. Son image est contenue dans $\mathrm{Vect}(e_1, \dots, e_N)$ : $T_N$ est continu de rang fini. De plus
$$\|(T - T_N) x\|_2^2 = \sum_{n \ge N + 1} \frac{|x_{n-1}|^2}{n^2} \le \frac{1}{(N + 1)^2} \sum_{n \ge N + 1} |x_{n-1}|^2 \le \frac{\|x\|_2^2}{(N + 1)^2},$$
donc $\|T - T_N\| \le \frac{1}{N + 1} \to 0$. Comme $E$ est complet, $T$ est compact, comme limite en norme d'opérateurs de rang fini.

**2.** Soit $\lambda \in \mathbb{K}$ et $x \in E$ tels que $T x = \lambda x$.

- Si $\lambda = 0$ : $T x = 0$ donne $\frac{x_{n-1}}{n} = 0$ pour tout $n \ge 1$, donc $x = 0$.
- Si $\lambda \neq 0$ : la coordonnée d'indice $0$ donne $0 = \lambda x_0$, donc $x_0 = 0$. La coordonnée d'indice $n \ge 1$ donne $\frac{x_{n-1}}{n} = \lambda x_n$, soit $x_n = \frac{x_{n-1}}{n \lambda}$. Par récurrence, $x_n = 0$ pour tout $n$.

Dans les deux cas $x = 0$ : $T$ n'a aucune valeur propre.

**3.** Soit $\lambda \neq 0$. D'après 2, $T - \lambda\,\mathrm{Id}$ est injectif ; comme $T$ est compact et $E$ est un espace de Banach, l'alternative de Fredholm montre qu'il est aussi surjectif. Il est donc bijectif : $\lambda \notin \sigma(T)$, et pour tout $y \in E$ l'équation $T x - \lambda x = y$ a une unique solution.

Reste $\lambda = 0$ : $T$ est injectif mais pas surjectif, car tout élément de $\operatorname{Im} T$ a sa coordonnée d'indice $0$ nulle, donc $e_0 \notin \operatorname{Im} T$. (C'est aussi une conséquence générale : en dimension infinie, un opérateur compact n'est jamais bijectif.) Ainsi
$$\sigma(T) = \{0\},$$
et $0$ est dans le spectre sans être valeur propre : l'alternative de Fredholm est bien en défaut en $\lambda = 0$.`,
    },
  },
};

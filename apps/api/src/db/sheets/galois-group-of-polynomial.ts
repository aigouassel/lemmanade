import type { HandwrittenSheet } from "./define.ts";

export const GALOIS_GROUP_OF_POLYNOMIAL_COURSE: HandwrittenSheet = {
  notion: "galois-group-of-polynomial",
  kind: "course",
  content: {
    intro: String.raw`Le groupe de Galois d'un polynôme séparable est le groupe de Galois de son corps de décomposition, vu comme un groupe de permutations de ses racines. Il mesure les relations algébriques entre les racines : le calculer, c'est trouver quel sous-groupe de $\mathfrak{S}_n$ on obtient, à l'aide de l'irréductibilité, du discriminant et d'éléments explicites.`,
    definitions: [
      {
        term: "Groupe de Galois d'un polynôme",
        statement: String.raw`Soit $K$ un corps et $P \in K[X]$ un polynôme **séparable** de degré $n \ge 1$ : ses $n$ racines $x_1, \dots, x_n$ dans un corps de décomposition $L = K(x_1, \dots, x_n)$ sont distinctes. L'extension $L/K$ est galoisienne, et le **groupe de Galois de $P$ sur $K$** est
$$\mathrm{Gal}_K(P) = \mathrm{Gal}(L/K).$$

Tout $\sigma \in \mathrm{Gal}(L/K)$ permute les racines de $P$, et il est déterminé par cette permutation puisque les racines engendrent $L$. On obtient un morphisme injectif $\mathrm{Gal}_K(P) \hookrightarrow \mathfrak{S}_n$, bien défini à conjugaison près (il dépend de la numérotation des racines). On identifie $\mathrm{Gal}_K(P)$ à son image.`,
      },
      {
        term: "Sous-groupe transitif",
        statement: String.raw`Un sous-groupe $G$ de $\mathfrak{S}_n$ est **transitif** si son action sur $\{1, \dots, n\}$ n'a qu'une orbite : pour tous $i, j$, il existe $\sigma \in G$ tel que $\sigma(i) = j$. Son ordre est alors un multiple de $n$.`,
      },
      {
        term: "Discriminant",
        statement: String.raw`Soit $P \in K[X]$ unitaire de degré $n$, de racines $x_1, \dots, x_n$ (comptées avec multiplicité) dans un corps de décomposition. Son **discriminant** est
$$\Delta(P) = \prod_{1 \le i < j \le n} (x_i - x_j)^2.$$

C'est un polynôme symétrique en les racines, donc un élément de $K$, et $\Delta(P) \neq 0$ si et seulement si $P$ est séparable. Pour $P = X^2 + bX + c$, $\Delta = b^2 - 4c$ ; pour $P = X^3 + pX + q$, $\Delta = -4p^3 - 27q^2$.`,
      },
    ],
    theorems: [
      {
        name: "Orbites et facteurs irréductibles",
        statement: String.raw`Soit $P \in K[X]$ séparable de degré $n$ et $G = \mathrm{Gal}_K(P) \subset \mathfrak{S}_n$. Les orbites de $G$ dans l'ensemble des racines sont les ensembles de racines des facteurs irréductibles de $P$ dans $K[X]$. En particulier :

- $G$ est transitif si et seulement si $P$ est irréductible sur $K$ ;
- $|G| = [L : K]$ divise $n!$, et si $P$ est irréductible, $n$ divise $|G|$.`,
        proofIdea: String.raw`Pour une orbite $O$, le polynôme $Q_O = \prod_{x \in O} (X - x)$ a ses coefficients fixés par $G$, donc dans $L^G = K$. Il est irréductible sur $K$ : un facteur de $Q_O$ dans $K[X]$ qui s'annule en un $x \in O$ s'annule en tous les $\sigma(x)$, donc sur $O$ tout entier. Les $Q_O$ sont donc les facteurs irréductibles de $P$. Enfin $|G| = [L : K]$ car $L/K$ est galoisienne, $G$ s'injecte dans $\mathfrak{S}_n$, et si $P$ est irréductible, $[K(x_1) : K] = n$ divise $[L : K]$.`,
      },
      {
        name: "Discriminant et groupe alterné",
        statement: String.raw`Soit $K$ un corps de caractéristique différente de $2$ et $P \in K[X]$ unitaire, séparable, de degré $n$. Alors $\mathrm{Gal}_K(P) \subset \mathfrak{A}_n$ si et seulement si $\Delta(P)$ est un carré dans $K$.`,
        proofIdea: String.raw`Posons $\delta = \prod_{i < j} (x_i - x_j) \in L$, de sorte que $\delta^2 = \Delta(P)$ et $\delta \neq 0$. Pour $\sigma \in G$, $\sigma(\delta) = \varepsilon(\sigma)\, \delta$, où $\varepsilon$ est la signature. Comme $1 \neq -1$ dans $K$, $\delta$ est fixé par $G$ si et seulement si $G \subset \mathfrak{A}_n$, c'est-à-dire $\delta \in L^G = K$. Or les racines carrées de $\Delta(P)$ dans $L$ sont $\pm\delta$ : $\Delta(P)$ est un carré dans $K$ si et seulement si $\delta \in K$.`,
      },
      {
        name: "Polynômes de degré 3",
        statement: String.raw`Soit $K$ un corps de caractéristique différente de $2$ et $P \in K[X]$ unitaire, irréductible et séparable de degré $3$. Alors $\mathrm{Gal}_K(P) = \mathfrak{A}_3 \simeq \mathbb{Z}/3\mathbb{Z}$ si $\Delta(P)$ est un carré dans $K$, et $\mathrm{Gal}_K(P) = \mathfrak{S}_3$ sinon.`,
        proofIdea: String.raw`Le groupe est un sous-groupe transitif de $\mathfrak{S}_3$ : son ordre est un multiple de $3$ qui divise $6$, donc c'est $\mathfrak{A}_3$ (le seul sous-groupe d'ordre $3$) ou $\mathfrak{S}_3$. Le critère du discriminant tranche.`,
      },
      {
        name: "Degré premier et deux racines non réelles",
        statement: String.raw`Soit $p$ un nombre premier et $P \in \mathbb{Q}[X]$ irréductible de degré $p$ ayant exactement deux racines non réelles dans $\mathbb{C}$. Alors $\mathrm{Gal}_{\mathbb{Q}}(P) = \mathfrak{S}_p$.`,
        proofIdea: String.raw`$P$ est irréductible, donc $p$ divise $|G|$ : par le théorème de Cauchy, $G$ contient un élément d'ordre $p$, qui dans $\mathfrak{S}_p$ est un $p$-cycle. La conjugaison complexe stabilise le corps $L \subset \mathbb{C}$ engendré par les racines, fixe les $p - 2$ racines réelles et échange les deux autres : c'est une transposition de $G$. Or, pour $p$ premier, un $p$-cycle et une transposition engendrent $\mathfrak{S}_p$ : une puissance du $p$-cycle, encore un $p$-cycle, envoie un élément du support de la transposition sur l'autre, et l'on se ramène à $(1\ 2)$ et $(1\ 2\ \cdots\ p)$.`,
      },
      {
        name: "Réduction modulo un nombre premier (Dedekind)",
        statement: String.raw`Soit $P \in \mathbb{Z}[X]$ unitaire de degré $n$ et $\ell$ un nombre premier tel que la réduction $\overline{P} \in \mathbb{F}_\ell[X]$ soit séparable. Alors $P$ est séparable, et si $\overline{P}$ est produit de facteurs irréductibles de degrés $d_1, \dots, d_r$, le groupe $\mathrm{Gal}_{\mathbb{Q}}(P) \subset \mathfrak{S}_n$ contient une permutation produit de cycles à supports disjoints de longueurs $d_1, \dots, d_r$.`,
        proofIdea: String.raw`Soit $A$ l'anneau engendré par les racines de $P$ et $\mathfrak{m}$ un idéal maximal de $A$ contenant $\ell$. La réduction modulo $\mathfrak{m}$ envoie bijectivement les racines de $P$ sur celles de $\overline{P}$, car $\overline{P}$ est séparable. Le sous-groupe de $G$ qui stabilise $\mathfrak{m}$ se surjecte sur le groupe de Galois de $\overline{P}$ sur $\mathbb{F}_\ell$, qui est cyclique, engendré par le Frobenius $x \mapsto x^\ell$ ; les orbites du Frobenius sur les racines de $\overline{P}$ sont les ensembles de racines de ses facteurs irréductibles. Un relèvement du Frobenius dans $G$ a donc le type cyclique annoncé.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\mathrm{Gal}_{\mathbb{Q}}(X^3 - 2) = \mathfrak{S}_3$, mais $\mathrm{Gal}_{\mathbb{Q}(j)}(X^3 - 2) = \mathfrak{A}_3$, où $j = e^{2i\pi/3}$.`,
        explanation: String.raw`$X^3 - 2$ est irréductible sur $\mathbb{Q}$ (Eisenstein en $2$) et $\Delta = -27 \times 4 = -108 < 0$ n'est pas un carré dans $\mathbb{Q}$ : le groupe est $\mathfrak{S}_3$, et le corps de décomposition $\mathbb{Q}(\sqrt[3]{2}, j)$ est de degré $6$. Sur $\mathbb{Q}(j)$, le polynôme reste irréductible (sinon, étant de degré $3$, il aurait une racine dans $\mathbb{Q}(j)$ ; or ses racines sont de degré $3$ sur $\mathbb{Q}$, et $3$ ne divise pas $[\mathbb{Q}(j) : \mathbb{Q}] = 2$), mais $-108 = \big(6(2j + 1)\big)^2$ car $(2j + 1)^2 = -3$ : le groupe est $\mathfrak{A}_3$. Le groupe de Galois dépend du corps de base.`,
      },
      {
        statement: String.raw`$\mathrm{Gal}_{\mathbb{Q}}(X^3 - 3X + 1) = \mathfrak{A}_3$.`,
        explanation: String.raw`Les seules racines rationnelles possibles sont $\pm 1$, et $P(1) = -1$, $P(-1) = 3$ : étant de degré $3$ sans racine rationnelle, $P$ est irréductible sur $\mathbb{Q}$. Avec $p = -3$ et $q = 1$, $\Delta = -4 \times (-27) - 27 = 81 = 9^2$ est un carré : le groupe est cyclique d'ordre $3$, et le corps de décomposition est $\mathbb{Q}(x_1)$ pour n'importe quelle racine $x_1$.`,
      },
      {
        statement: String.raw`Cas limite : $X^4 - 2$ est irréductible sur $\mathbb{Q}$, mais son groupe de Galois n'est pas $\mathfrak{S}_4$ : il est d'ordre $8$.`,
        explanation: String.raw`Les racines sont $\pm\alpha$ et $\pm i\alpha$ avec $\alpha = \sqrt[4]{2}$, donc $L = \mathbb{Q}(\alpha, i)$. On a $[\mathbb{Q}(\alpha) : \mathbb{Q}] = 4$ (Eisenstein en $2$) et $i \notin \mathbb{Q}(\alpha) \subset \mathbb{R}$, donc $[L : \mathbb{Q}] = 8$. Le groupe est un sous-groupe transitif d'ordre $8$ de $\mathfrak{S}_4$, c'est-à-dire un $2$-Sylow : il est isomorphe au groupe diédral d'ordre $8$. « Irréductible » donne « transitif », pas « $\mathfrak{S}_n$ ».`,
      },
      {
        statement: String.raw`$\mathrm{Gal}_{\mathbb{Q}}(X^5 - X - 1) = \mathfrak{S}_5$, par réduction modulo $2$ et $5$.`,
        explanation: String.raw`Modulo $5$ : si $x$ est une racine de $X^5 - X - 1$ dans une extension de $\mathbb{F}_5$, alors $x^5 = x + 1$, donc le Frobenius a une orbite $\{x, x + 1, \dots, x + 4\}$ de cardinal $5$ : la réduction est irréductible. Donc $P$ est irréductible sur $\mathbb{Q}$ et $G$ contient un $5$-cycle. Modulo $2$ : $X^5 + X + 1 = (X^2 + X + 1)(X^3 + X^2 + 1)$, produit de deux irréductibles distincts, donc $G$ contient un élément $\sigma$ produit d'une transposition et d'un $3$-cycle disjoints, et $\sigma^3$ est une transposition. Un $5$-cycle et une transposition engendrent $\mathfrak{S}_5$.`,
      },
    ],
  },
};

export const GALOIS_GROUP_OF_POLYNOMIAL_METHOD: HandwrittenSheet = {
  notion: "galois-group-of-polynomial",
  kind: "method",
  content: {
    goal: String.raw`Déterminer le groupe de Galois d'un polynôme séparable $P \in K[X]$ de degré $n$ comme sous-groupe de $\mathfrak{S}_n$, en accumulant des contraintes (transitivité, ordre, signature) et des éléments explicites.`,
    whenToUse: String.raw`L'énoncé demande le groupe de Galois d'un polynôme explicite, souvent sur $\mathbb{Q}$ et de petit degré, ou demande de montrer qu'il est égal à $\mathfrak{S}_n$ ou $\mathfrak{A}_n$ ; ou l'on veut le degré du corps de décomposition.`,
    steps: [
      {
        title: "Séparabilité et irréductibilité",
        detail: String.raw`Vérifier que $P$ est séparable (automatique pour un irréductible en caractéristique nulle ; sinon $\mathrm{pgcd}(P, P') = 1$). Étudier l'irréductibilité sur $K$ : Eisenstein, réduction modulo un nombre premier, absence de racine dans $K$ en degré $2$ ou $3$. Si $P$ est irréductible, $G$ est transitif ; sinon ses orbites sont données par les facteurs irréductibles.`,
      },
      {
        title: "Encadrer l'ordre du groupe",
        detail: String.raw`$|G| = [L : K]$ divise $n!$ et, si $P$ est irréductible, est un multiple de $n$. Quand les racines sont explicites, calculer $[L : K]$ par une tour d'extensions : c'est souvent suffisant pour conclure (comme pour $X^4 - 2$).`,
      },
      {
        title: "Calculer le discriminant",
        detail: String.raw`En caractéristique différente de $2$ : $G \subset \mathfrak{A}_n$ si et seulement si $\Delta(P)$ est un carré dans $K$. En degré $3$ avec $P$ irréductible, cela termine : $\mathfrak{A}_3$ ou $\mathfrak{S}_3$.`,
      },
      {
        title: "Exhiber des éléments du groupe",
        detail: String.raw`Sur $\mathbb{Q}$ : la conjugaison complexe est un élément de $G$, produit d'autant de transpositions disjointes qu'il y a de paires de racines non réelles conjuguées ; la réduction modulo $\ell$ (quand elle est séparable) fournit des types cycliques. Si $n$ est un multiple d'un nombre premier $p$ et $P$ irréductible, le théorème de Cauchy fournit un élément d'ordre $p$.`,
      },
      {
        title: "Conclure par un argument de groupes",
        detail: String.raw`Utiliser un lemme d'engendrement (pour $p$ premier, un $p$-cycle et une transposition engendrent $\mathfrak{S}_p$) ou la liste des sous-groupes transitifs : dans $\mathfrak{S}_4$, à conjugaison près, ce sont $\mathfrak{S}_4$, $\mathfrak{A}_4$, le groupe diédral d'ordre $8$, le groupe cyclique d'ordre $4$ et le groupe de Klein $\{\mathrm{id}, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire qu'un polynôme irréductible de degré $n$ a pour groupe de Galois $\mathfrak{S}_n$.`,
        counterexample: String.raw`$X^4 + 1$ est irréductible sur $\mathbb{Q}$ ; ses racines sont les racines primitives huitièmes de l'unité, toutes dans $\mathbb{Q}(e^{i\pi/4})$, de degré $4$ sur $\mathbb{Q}$. Son groupe de Galois est d'ordre $4$, isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$.`,
      },
      {
        statement: String.raw`Appliquer le critère du degré $3$ sans vérifier l'irréductibilité.`,
        counterexample: String.raw`$X^3 - X = X(X - 1)(X + 1)$ a pour discriminant $-4 \times (-1)^3 = 4$, un carré de $\mathbb{Q}$, mais son groupe de Galois sur $\mathbb{Q}$ est trivial, pas $\mathfrak{A}_3$.`,
      },
      {
        statement: String.raw`Utiliser « deux racines non réelles, donc $\mathfrak{S}_n$ » quand le degré n'est pas premier.`,
        counterexample: String.raw`$X^4 - 2$ est irréductible sur $\mathbb{Q}$ et a exactement deux racines non réelles, $\pm i\sqrt[4]{2}$ ; pourtant son groupe de Galois est d'ordre $8$. Il contient bien une transposition, mais aucun élément d'ordre $3$.`,
      },
      {
        statement: String.raw`Oublier que le groupe dépend du corps de base, et tester « $\Delta$ est un carré » dans le mauvais corps.`,
        counterexample: String.raw`$-108$ n'est pas un carré dans $\mathbb{Q}$ mais en est un dans $\mathbb{Q}(j)$ : le groupe de $X^3 - 2$ est $\mathfrak{S}_3$ sur $\mathbb{Q}$ et $\mathfrak{A}_3$ sur $\mathbb{Q}(j)$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Déterminer le groupe de Galois sur $\mathbb{Q}$ de $P = X^5 - 4X + 2$, et le degré de son corps de décomposition.`,
      solution: String.raw`**Irréductibilité.** Le critère d'Eisenstein s'applique en $2$ : $2$ divise $-4$ et $2$, ne divise pas le coefficient dominant, et $4$ ne divise pas $2$. Donc $P$ est irréductible sur $\mathbb{Q}$, et séparable (caractéristique nulle). Son groupe de Galois $G \subset \mathfrak{S}_5$ est transitif et $5$ divise $|G|$.

**Racines réelles.** On calcule
$$P(-2) = -22 < 0, \quad P(0) = 2 > 0, \quad P(1) = -1 < 0, \quad P(2) = 26 > 0.$$
Par le théorème des valeurs intermédiaires, $P$ a au moins trois racines réelles, dans $]-2, 0[$, $]0, 1[$ et $]1, 2[$. D'autre part $P' = 5X^4 - 4$ a exactement deux racines réelles, $\pm (4/5)^{1/4}$ ; si $P$ avait quatre racines réelles distinctes, le théorème de Rolle en donnerait trois à $P'$. Donc $P$ a exactement trois racines réelles, et, ses cinq racines complexes étant simples, exactement deux racines non réelles, conjuguées l'une de l'autre.

**Deux éléments de $G$.** Soit $L \subset \mathbb{C}$ le corps engendré par les racines. Comme $5$ divise $|G|$, le théorème de Cauchy donne un élément $c \in G$ d'ordre $5$ ; dans $\mathfrak{S}_5$, c'est un $5$-cycle. La conjugaison complexe permute les racines de $P$ (à coefficients réels), donc stabilise $L$ et définit un élément $\tau \in G$ : il fixe les trois racines réelles et échange les deux autres, c'est une transposition.

**Engendrement.** Notons $\tau = (a\ b)$. Le $5$-cycle $c$ agit transitivement : il existe $k \in \{1, 2, 3, 4\}$ tel que $c^k(a) = b$, et $c^k$ est encore un $5$-cycle puisque $5$ est premier. Quitte à renuméroter les racines, $\tau = (1\ 2)$ et $s = c^k = (1\ 2\ 3\ 4\ 5)$. Alors, pour $i \in \{0, 1, 2, 3\}$,
$$s^i\, \tau\, s^{-i} = (i + 1\ \ i + 2),$$
donc $G$ contient $(1\ 2)$, $(2\ 3)$, $(3\ 4)$, $(4\ 5)$, qui engendrent $\mathfrak{S}_5$.

**Conclusion.** $\mathrm{Gal}_{\mathbb{Q}}(P) = \mathfrak{S}_5$, et le corps de décomposition de $P$ est de degré $[L : \mathbb{Q}] = |G| = 120$ sur $\mathbb{Q}$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const BANACH_ALAOGLU_COURSE: HandwrittenSheet = {
  notion: "banach-alaoglu",
  kind: "course",
  content: {
    intro: String.raw`En dimension infinie, la boule unité fermée d'un espace normé n'est jamais compacte pour la norme. Le théorème de Banach-Alaoglu rend la compacité à la boule unité d'un dual, à condition d'affaiblir la topologie : c'est lui qui permet d'extraire une sous-suite convergente d'une suite seulement bornée, point de départ de la plupart des théorèmes d'existence.`,
    definitions: [
      {
        term: String.raw`Topologie faible-$*$`,
        statement: String.raw`Soit $E$ un espace vectoriel normé sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, de dual topologique $E'$. La **topologie faible-$*$** sur $E'$, notée $\sigma(E', E)$, est la topologie la moins fine qui rend continues toutes les évaluations
$$\mathrm{ev}_x : E' \to \mathbb{K}, \quad f \mapsto f(x), \qquad x \in E.$$
C'est la topologie de la convergence simple sur $E$ : celle que $E'$ hérite de l'espace produit $\mathbb{K}^E$. Elle est séparée (si $f \neq g$, un point $x$ où $f(x) \neq g(x)$ fournit deux ouverts disjoints) et moins fine que la topologie de la norme, puisque chaque $\mathrm{ev}_x$ est continue pour la norme.`,
      },
      {
        term: "Voisinages élémentaires",
        statement: String.raw`Une base de voisinages de $f_0 \in E'$ pour $\sigma(E', E)$ est formée des ensembles
$$V(f_0 ; x_1, \dots, x_p ; \varepsilon) = \{f \in E' : |f(x_i) - f_0(x_i)| < \varepsilon \text{ pour } i = 1, \dots, p\},$$
où $p \ge 1$, $x_1, \dots, x_p \in E$ et $\varepsilon > 0$ : un voisinage ne contrôle qu'un nombre **fini** de points de $E$. En particulier, une suite $(f_n)$ converge vers $f$ pour cette topologie si et seulement si $f_n(x) \to f(x)$ pour tout $x \in E$, c'est-à-dire $f_n \overset{*}{\rightharpoonup} f$.`,
      },
      {
        term: String.raw`Compacité et compacité séquentielle faible-$*$`,
        statement: String.raw`Une partie $K$ de $E'$ est **faible-$*$ compacte** si elle est compacte pour la topologie induite par $\sigma(E', E)$. Elle est **faible-$*$ séquentiellement compacte** si toute suite de $K$ admet une sous-suite qui converge faiblement-$*$ vers un élément de $K$. Quand $E$ est un espace de Banach de dimension infinie, $\sigma(E', E)$ n'est pas métrisable, et les deux notions ne coïncident pas en général : une partie faible-$*$ compacte n'est pas toujours faible-$*$ séquentiellement compacte quand $E$ n'est pas séparable.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Banach-Alaoglu",
        statement: String.raw`Soit $E$ un espace vectoriel normé. La boule unité fermée du dual
$$B_{E'} = \{f \in E' : \|f\| \le 1\}$$
est compacte pour la topologie faible-$*$ $\sigma(E', E)$.

Par homothétie, toute boule fermée $\{f \in E' : \|f\| \le R\}$ est faible-$*$ compacte. Aucune hypothèse n'est faite sur $E$ : ni complétude, ni séparabilité.`,
        proofIdea: String.raw`Pour $x \in E$, soit $D_x = \{\lambda \in \mathbb{K} : |\lambda| \le \|x\|\}$, compact de $\mathbb{K}$. Le produit $P = \prod_{x \in E} D_x$ est compact par le théorème de Tychonoff. Un élément $f$ de $B_{E'}$ vérifie $|f(x)| \le \|x\|$, donc $f \mapsto (f(x))_{x \in E}$ envoie $B_{E'}$ dans $P$ ; c'est un homéomorphisme sur son image quand $B_{E'}$ porte la topologie faible-$*$, puisque celle-ci est par définition la topologie de la convergence simple. L'image est l'ensemble des $\omega \in P$ qui sont linéaires (un tel $\omega$ vérifie automatiquement $|\omega(x)| \le \|x\|$, donc est continu de norme au plus $1$). Or chaque condition $\omega(x + y) = \omega(x) + \omega(y)$ ou $\omega(\lambda x) = \lambda\, \omega(x)$ ne fait intervenir que deux ou trois coordonnées, qui sont continues sur $P$ : elle définit un fermé. L'image est donc une intersection de fermés du compact $P$ : elle est compacte.`,
      },
      {
        name: "Parties faible-$*$ compactes",
        statement: String.raw`Soit $E$ un espace vectoriel normé.

1. Toute partie de $E'$ bornée et fermée pour $\sigma(E', E)$ est faible-$*$ compacte.
2. Si $E$ est un espace de Banach, la réciproque est vraie : une partie faible-$*$ compacte de $E'$ est bornée et faible-$*$ fermée.`,
        proofIdea: String.raw`1. Une telle partie est un fermé d'une boule $\{\|f\| \le R\}$, compacte par Banach-Alaoglu. 2. Un compact d'un espace séparé est fermé. Si $K$ est faible-$*$ compact, pour chaque $x \in E$ l'évaluation $\mathrm{ev}_x$ est continue sur $K$, donc $\sup_{f \in K} |f(x)| < +\infty$ : la famille $K$ est simplement bornée sur l'espace de Banach $E$, donc bornée en norme par le théorème de Banach-Steinhaus.`,
      },
      {
        name: "Métrisabilité de la boule quand $E$ est séparable",
        statement: String.raw`Soit $E$ un espace vectoriel normé **séparable** et $(x_k)_{k \in \mathbb{N}}$ une suite dense dans $E$. Alors
$$d(f, g) = \sum_{k=0}^{+\infty} 2^{-k} \min\big(1, |f(x_k) - g(x_k)|\big)$$
est une distance sur $B_{E'}$, et la topologie qu'elle définit sur $B_{E'}$ est la topologie faible-$*$. Ainsi $(B_{E'}, \sigma(E', E))$ est un espace métrique compact.`,
        proofIdea: String.raw`Si $d(f, g) = 0$, les formes continues $f$ et $g$ coïncident sur la partie dense $\{x_k\}$, donc partout : $d$ est une distance. Chaque terme de la série est continu pour la topologie faible-$*$ et la série converge normalement : $d$ est continue sur $B_{E'} \times B_{E'}$ faible-$*$, donc l'identité de $(B_{E'}, \sigma(E', E))$ dans $(B_{E'}, d)$ est continue. C'est une bijection continue d'un compact (Banach-Alaoglu) sur un espace séparé : c'est un homéomorphisme.`,
      },
      {
        name: "Version séquentielle",
        statement: String.raw`Soit $E$ un espace vectoriel normé **séparable**. Toute suite bornée $(f_n)$ de $E'$ admet une sous-suite $(f_{\varphi(n)})$ qui converge faiblement-$*$ vers un $f \in E'$, et
$$\|f\| \le \liminf_{n \to +\infty} \|f_{\varphi(n)}\|.$$`,
        proofIdea: String.raw`C'est la propriété de Bolzano-Weierstrass dans le métrique compact $\{\|f\| \le M\}$. Preuve directe, sans Tychonoff : soit $(x_k)$ dense dans $E$ et $M$ une borne des $\|f_n\|$. Chaque suite de scalaires $(f_n(x_k))_n$ est bornée par $M \|x_k\|$ : par extraction diagonale, $(f_{\varphi(n)}(x_k))_n$ converge pour tout $k$. Pour $x \in E$ quelconque et $x_k$ proche de $x$,
$$|f_{\varphi(n)}(x) - f_{\varphi(m)}(x)| \le 2M \|x - x_k\| + |f_{\varphi(n)}(x_k) - f_{\varphi(m)}(x_k)|,$$
donc $(f_{\varphi(n)}(x))_n$ est de Cauchy dans $\mathbb{K}$ et converge vers un $f(x)$. La limite simple $f$ est linéaire. Enfin $|f(x)| = \lim |f_{\varphi(n)}(x)| \le \liminf \|f_{\varphi(n)}\| \, \|x\|$, ce qui donne à la fois la continuité de $f$ et l'inégalité sur les normes.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La boule unité fermée de $\ell^\infty = (\ell^1)'$ est faible-$*$ compacte, mais pas compacte pour la norme.`,
        explanation: String.raw`On identifie $u \in \ell^\infty$ à la forme $x \mapsto \sum_k u_k x_k$ sur $\ell^1$. La suite $(e_n)$ de la base canonique vérifie $\|e_n - e_m\|_\infty = 1$ pour $n \neq m$ : aucune sous-suite ne converge en norme. En revanche, pour tout $x \in \ell^1$, $\langle e_n, x \rangle = x_n \to 0$ : $e_n \overset{*}{\rightharpoonup} 0$. Comme $\ell^1$ est séparable, toute suite bornée de $\ell^\infty$ a de même une sous-suite convergeant coordonnée par coordonnée, et contre tout $x \in \ell^1$. On voit aussi que la sphère unité n'est pas faible-$*$ fermée : $\|e_n\|_\infty = 1$ et la limite est $0$.`,
      },
      {
        statement: String.raw`Sans séparabilité, compact ne veut pas dire séquentiellement compact : les évaluations $\delta_n : u \mapsto u_n$ dans $(\ell^\infty)'$.`,
        explanation: String.raw`Chaque $\delta_n$ est une forme linéaire continue de norme $1$ sur $\ell^\infty$. Soit $\varphi$ strictement croissante ; on définit $u \in \ell^\infty$ par $u_{\varphi(n)} = (-1)^n$ et $u_k = 0$ ailleurs. Alors $\delta_{\varphi(n)}(u) = (-1)^n$ ne converge pas : aucune sous-suite de $(\delta_n)$ ne converge faiblement-$*$. La boule unité de $(\ell^\infty)'$ est pourtant faible-$*$ compacte par Banach-Alaoglu : la suite $(\delta_n)$ y possède des valeurs d'adhérence, mais aucune n'est limite d'une sous-suite. Aucune contradiction avec la version séquentielle : $\ell^\infty$ n'est pas séparable.`,
      },
      {
        statement: String.raw`Cas limite : la limite vit dans le dual, pas dans l'espace de départ. Dans $L^1([0, 1])$, la suite $f_n = n \, \mathbf{1}_{[0, 1/n]}$ ($n \ge 1$) est bornée et n'a aucune sous-suite faiblement convergente.`,
        explanation: String.raw`On a $\|f_n\|_1 = 1$. Si $f_{\varphi(n)} \rightharpoonup f$ dans $L^1$, on teste contre $\mathbf{1}_{[0, a]} \in L^\infty$, pour $a \in \,]0, 1]$ : dès que $\varphi(n) \ge 1/a$, $\int_0^a f_{\varphi(n)} = 1$, donc $\int_0^a f = 1$ pour tout $a$. Or $\int_0^a f \to 0$ quand $a \to 0$ par convergence dominée : contradiction. Banach-Alaoglu ne s'applique pas à la boule de $L^1([0, 1])$ pour la convergence faible. Il s'applique dans le dual de $C([0, 1])$, séparable : la forme $g \mapsto \int_0^1 f_n g$ y est de norme au plus $1$, et pour $g$ continue
$$\Big| \int_0^1 f_n g - g(0) \Big| = \Big| n \int_0^{1/n} (g(t) - g(0)) \, dt \Big| \le \sup_{[0, 1/n]} |g - g(0)| \to 0.$$
La suite converge donc faiblement-$*$ vers la masse de Dirac $\delta_0 : g \mapsto g(0)$, qui n'est pas une fonction de $L^1$.`,
      },
    ],
  },
};

export const BANACH_ALAOGLU_METHOD: HandwrittenSheet = {
  notion: "banach-alaoglu",
  kind: "method",
  content: {
    goal: String.raw`Extraire d'une suite bornée d'un dual une sous-suite faiblement-$*$ convergente, identifier sa limite, et en déduire l'existence d'un objet : un minimiseur, une forme linéaire satisfaisant des contraintes, une solution d'un problème limite.`,
    whenToUse: String.raw`On dispose d'une suite (souvent minimisante, ou de solutions approchées) dont on ne sait borner que la norme, en dimension infinie, où « borné » ne donne aucune sous-suite convergente en norme ; l'espace est un dual ($\ell^\infty = (\ell^1)'$, $\ell^1 = (c_0)'$, $L^\infty = (L^1)'$, mesures comme dual de $C(K)$) ou un espace de Hilbert.`,
    steps: [
      {
        title: "Voir l'espace comme un dual",
        detail: String.raw`Écrire l'espace où vit la suite sous la forme $E'$ et vérifier que le prédual $E$ est **séparable** : c'est la condition pour extraire une sous-suite. Sans séparabilité, Banach-Alaoglu ne donne qu'une valeur d'adhérence, ou un minimum d'une fonction semi-continue sur un compact.`,
      },
      {
        title: "Borner la suite en norme",
        detail: String.raw`Établir $\sup_n \|f_n\|_{E'} < +\infty$. Pour une suite minimisante, la borne vient en général de la fonctionnelle elle-même (elle contrôle la norme).`,
      },
      {
        title: "Extraire",
        detail: String.raw`La version séquentielle fournit $\varphi$ strictement croissante et $f \in E'$ avec $f_{\varphi(n)}(x) \to f(x)$ pour tout $x \in E$. S'il y a plusieurs suites, extraire successivement.`,
      },
      {
        title: "Passer à la limite dans ce qui est linéaire",
        detail: String.raw`Toute relation qui s'écrit avec des évaluations en des points fixés de $E$ passe à la limite : $f_{\varphi(n)}(x) = c$ donne $f(x) = c$, $f_{\varphi(n)}(x) \ge 0$ donne $f(x) \ge 0$. Pour identifier $f$, il suffit de connaître $\lim f_{\varphi(n)}(x)$ pour $x$ dans une partie dense de $E$, puisque $f$ est continue.`,
      },
      {
        title: "Conclure avec la semi-continuité de la norme",
        detail: String.raw`La norme ne passe pas à la limite, mais $\|f\| \le \liminf \|f_{\varphi(n)}\|$ : c'est le bon sens pour un problème de minimisation. Si la limite est la même pour toute sous-suite extraite, c'est toute la suite qui converge faiblement-$*$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que la norme est continue pour la convergence faible-$*$.`,
        counterexample: String.raw`Dans $\ell^\infty = (\ell^1)'$, $e_n \overset{*}{\rightharpoonup} 0$ alors que $\|e_n\|_\infty = 1$ pour tout $n$. On n'a que l'inégalité $\|f\| \le \liminf \|f_n\|$.`,
      },
      {
        statement: String.raw`Extraire une sous-suite sans vérifier que le prédual est séparable.`,
        counterexample: String.raw`Dans $(\ell^\infty)'$, les évaluations $\delta_n : u \mapsto u_n$ sont de norme $1$, et aucune sous-suite $(\delta_{\varphi(n)})$ ne converge faiblement-$*$ : la tester contre $u$ défini par $u_{\varphi(n)} = (-1)^n$, $u_k = 0$ ailleurs.`,
      },
      {
        statement: String.raw`Appliquer le théorème dans un espace qui n'est pas un dual (ni un espace réflexif) : la limite peut sortir de l'espace.`,
        counterexample: String.raw`Dans $L^1([0, 1])$, $f_n = n \, \mathbf{1}_{[0, 1/n]}$ est de norme $1$ et n'a aucune sous-suite faiblement convergente : vue dans le dual de $C([0, 1])$, elle converge faiblement-$*$ vers la masse de Dirac en $0$.`,
      },
      {
        statement: String.raw`Passer à la limite dans un produit de deux suites qui ne convergent que faiblement : de $f_n \overset{*}{\rightharpoonup} f$ et $x_n \rightharpoonup x$ on ne déduit pas $f_n(x_n) \to f(x)$. (C'est vrai si $(f_n)$ est bornée et $x_n \to x$ en norme.)`,
        counterexample: String.raw`Dans $\ell^2$ identifié à son dual, $e_n \rightharpoonup 0$ mais $\langle e_n, e_n \rangle = 1$ ne tend pas vers $0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`1. Soit $E$ un espace vectoriel normé séparable, $x_1, \dots, x_p \in E$ et $c_1, \dots, c_p \in \mathbb{K}$. On suppose que $A = \{f \in E' : f(x_i) = c_i \text{ pour } i = 1, \dots, p\}$ n'est pas vide. Montrer que $m = \inf_{f \in A} \|f\|$ est atteint.

2. On prend $E = \ell^1$, donc $E' = \ell^\infty$ (la suite $u$ agit par $x \mapsto \sum_k u_k x_k$), $p = 1$, $x_1 = a = (2^{-(k+1)})_{k \in \mathbb{N}}$ et $c_1 = 1$. Calculer $m$ et donner un minimiseur.

3. Montrer que dans $c_0$ (suites de limite nulle, norme $\|\cdot\|_\infty$), $m_0 = \inf \big\{\|x\|_\infty : x \in c_0,\ \sum_{k} 2^{-(k+1)} x_k = 1\big\}$ vaut $1$ et n'est pas atteint. Pourquoi cela ne contredit-il pas la question 1 ?`,
      solution: String.raw`**1.** Soit $(f_n)$ une suite de $A$ telle que $\|f_n\| \to m$ (suite minimisante). Elle est bornée et $E$ est séparable : par la version séquentielle de Banach-Alaoglu, il existe $\varphi$ strictement croissante et $f \in E'$ tels que $f_{\varphi(n)} \overset{*}{\rightharpoonup} f$. Pour chaque $i$, $f(x_i) = \lim_n f_{\varphi(n)}(x_i) = c_i$ : donc $f \in A$, et $\|f\| \ge m$. Par semi-continuité de la norme,
$$\|f\| \le \liminf_{n \to +\infty} \|f_{\varphi(n)}\| = m.$$
Ainsi $\|f\| = m$ : l'infimum est atteint en $f$.

**2.** On a $\|a\|_1 = \sum_{k \ge 0} 2^{-(k+1)} = 1$. Si $u \in \ell^\infty$ vérifie $\sum_k u_k a_k = 1$, alors
$$1 = \Big| \sum_k u_k a_k \Big| \le \|u\|_\infty \|a\|_1 = \|u\|_\infty,$$
donc $m \ge 1$. La suite constante $u = (1, 1, 1, \dots)$ vérifie $\sum_k a_k = 1$ et $\|u\|_\infty = 1$ : $m = 1$, atteint en $u$.

**3.** La même majoration donne $\|x\|_\infty \ge 1$ pour tout $x$ admissible : $m_0 \ge 1$. Pour $N \ge 1$, soit $y^N$ la suite dont les $N$ premiers termes valent $1$ et les autres $0$ : $\sum_k 2^{-(k+1)} y^N_k = 1 - 2^{-N}$. Donc $x^N = (1 - 2^{-N})^{-1} y^N$ est dans $c_0$, admissible, de norme $(1 - 2^{-N})^{-1} \to 1$ : $m_0 = 1$.

L'infimum n'est pas atteint. Soit $x \in c_0$ avec $\|x\|_\infty \le 1$. Comme $x_k \to 0$, il existe $k_0$ tel que $|x_{k_0}| \le \frac{1}{2}$, et alors
$$\Big| \sum_k 2^{-(k+1)} x_k \Big| \le \sum_{k \neq k_0} 2^{-(k+1)} + 2^{-(k_0+1)} \cdot \frac{1}{2} = 1 - 2^{-(k_0+2)} < 1.$$
Aucun $x \in c_0$ de norme au plus $1$ n'est admissible.

Il n'y a pas de contradiction : dans la question 1, on minimise sur une partie d'un **dual**, et $c_0$ n'est pas utilisé ici comme un dual. La suite minimisante $(x^N)$ est bornée dans $\ell^\infty = (\ell^1)'$ et elle y converge faiblement-$*$ : pour $z \in \ell^1$,
$$\sum_k x^N_k z_k = \frac{1}{1 - 2^{-N}} \sum_{k < N} z_k \xrightarrow[N \to +\infty]{} \sum_k z_k.$$
Sa limite est la suite constante $(1, 1, 1, \dots)$, le minimiseur de la question 2, qui n'appartient pas à $c_0$ : la compacité a bien lieu, mais dans $\ell^\infty$.`,
    },
  },
};

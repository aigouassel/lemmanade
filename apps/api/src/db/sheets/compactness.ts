import type { HandwrittenSheet } from "./define.ts";

export const COMPACTNESS_COURSE: HandwrittenSheet = {
  notion: "compactness",
  kind: "course",
  content: {
    intro: String.raw`La compacité remplace la finitude en topologie : sur un compact, une fonction continue atteint ses bornes, une suite a une valeur d'adhérence, et une propriété locale devient uniforme. C'est l'outil d'existence le plus utilisé de l'analyse.`,
    definitions: [
      {
        term: "Espace compact (Borel-Lebesgue)",
        statement: String.raw`Un espace topologique $X$ est **compact** s'il est séparé et si, de tout recouvrement de $X$ par des ouverts, on peut extraire un sous-recouvrement fini : si $X = \bigcup_{i \in I} U_i$ avec les $U_i$ ouverts, il existe $J \subset I$ fini tel que $X = \bigcup_{i \in J} U_i$. Une partie $K \subset X$ est compacte si elle l'est pour la topologie induite.`,
      },
      {
        term: "Propriété de Bolzano-Weierstrass",
        statement: String.raw`Un espace métrique $(X, d)$ a la **propriété de Bolzano-Weierstrass** si toute suite de $X$ admet une sous-suite convergente dans $X$ (on dit aussi que $X$ est séquentiellement compact).`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation séquentielle",
        statement: String.raw`Un espace métrique est compact si et seulement s'il a la propriété de Bolzano-Weierstrass.`,
        proofIdea: String.raw`Sens direct : si une suite n'avait aucune valeur d'adhérence, chaque point aurait un voisinage ouvert ne contenant $x_n$ que pour un nombre fini d'indices ; un sous-recouvrement fini de ces voisinages contredit l'infinité des indices. Réciproque : on montre que l'espace est précompact (sinon une suite à termes mutuellement éloignés de $\varepsilon$ n'a pas de sous-suite convergente), puis on utilise le lemme de Lebesgue pour un recouvrement donné.`,
      },
      {
        name: "Compacts et fermés",
        statement: String.raw`Dans un espace séparé, un compact est fermé. Dans un espace métrique, un compact est fermé et borné. Une partie fermée d'un compact est compacte.`,
        proofIdea: String.raw`En métrique : la limite d'une suite de $K$ convergente dans $X$ est la limite d'une sous-suite qui converge dans $K$, donc elle est dans $K$ ; et $K \subset \bigcup_n B(a, n)$ admet un sous-recouvrement fini. Pour un fermé $F$ d'un compact : un recouvrement ouvert de $F$, complété par l'ouvert $X \setminus F$, recouvre $X$.`,
      },
      {
        name: "Image continue d'un compact",
        statement: String.raw`Si $f : X \to Y$ est continue, avec $Y$ séparé, et $K \subset X$ compact, alors $f(K)$ est compact. En particulier, une fonction continue $f : K \to \mathbb{R}$ sur un compact non vide est bornée et atteint ses bornes.`,
        proofIdea: String.raw`Un recouvrement ouvert $(V_i)$ de $f(K)$ donne le recouvrement ouvert $(f^{-1}(V_i))$ de $K$, dont on extrait un sous-recouvrement fini. Un compact non vide de $\mathbb{R}$ est fermé et borné : il contient sa borne inférieure et sa borne supérieure.`,
      },
      {
        name: "Théorème de Heine",
        statement: String.raw`Une application continue d'un espace métrique compact dans un espace métrique est uniformément continue.`,
        proofIdea: String.raw`Par l'absurde : il existerait $\varepsilon > 0$ et des suites $(x_n)$, $(y_n)$ avec $d(x_n, y_n) \to 0$ et $d(f(x_n), f(y_n)) \ge \varepsilon$. Une sous-suite de $(x_n)$ converge vers un $x$, la sous-suite correspondante de $(y_n)$ aussi, et la continuité en $x$ donne la contradiction.`,
      },
      {
        name: "Produit de compacts",
        statement: String.raw`Un produit fini d'espaces métriques compacts est compact. Dans $\mathbb{R}^n$ (et dans tout espace normé de dimension finie), les compacts sont exactement les fermés bornés.`,
        proofIdea: String.raw`Extractions successives, coordonnée par coordonnée. Un fermé borné de $\mathbb{R}^n$ est un fermé d'un pavé $[-R, R]^n$, compact comme produit de segments.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$]0, 1]$ n'est pas compact.`,
        explanation: String.raw`La suite $(1/n)$ n'a aucune sous-suite convergente dans $]0, 1]$ ; de façon équivalente, le recouvrement ouvert $]1/n, 1]$, $n \ge 1$, n'a pas de sous-recouvrement fini. L'ensemble $\{0\} \cup \{1/n : n \ge 1\}$, lui, est compact : tout ouvert contenant $0$ contient tous les $1/n$ sauf un nombre fini.`,
      },
      {
        statement: String.raw`La boule unité fermée de $(C([0, 1]), \|\cdot\|_\infty)$ est fermée, bornée, mais pas compacte.`,
        explanation: String.raw`La suite $f_n(x) = x^n$ est dans la boule. Une sous-suite convergente pour $\|\cdot\|_\infty$ convergerait simplement, donc vers la fonction égale à $0$ sur $[0, 1[$ et à $1$ en $1$, qui n'est pas continue. « Fermé borné » ne suffit qu'en dimension finie.`,
      },
      {
        statement: String.raw`$x \mapsto x^2$ n'est pas uniformément continue sur $\mathbb{R}$.`,
        explanation: String.raw`$(n + \frac{1}{n})^2 - n^2 = 2 + \frac{1}{n^2} \ge 2$ alors que l'écart entre les points tend vers $0$. Le théorème de Heine ne s'applique pas : $\mathbb{R}$ n'est pas compact. Sur tout segment, en revanche, elle est uniformément continue.`,
      },
    ],
  },
};

export const COMPACTNESS_METHOD: HandwrittenSheet = {
  notion: "compactness",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une partie est compacte, ou qu'elle ne l'est pas, et exploiter la compacité pour obtenir l'existence d'un extremum, d'une valeur d'adhérence ou d'une estimation uniforme.`,
    whenToUse: String.raw`On cherche un minimum ou un maximum, un point qui réalise une distance, un point fixe, une borne uniforme ; ou l'énoncé demande directement si une partie est compacte.`,
    steps: [
      {
        title: "En dimension finie : fermé et borné",
        detail: String.raw`Dans $\mathbb{R}^n$ ou un espace normé de dimension finie, montrer que la partie est **fermée** (image réciproque d'un fermé par une fonction continue, comme $\{x : g(x) \le c\}$) et **bornée** (par une inégalité explicite).`,
      },
      {
        title: "Sinon : image continue ou fermé d'un compact",
        detail: String.raw`Écrire la partie comme $f(K)$ avec $f$ continue et $K$ compact connu (segment, sphère, produit de compacts), ou comme un fermé d'un compact. En dimension infinie, c'est souvent la seule voie élémentaire.`,
      },
      {
        title: "Pour montrer la non-compacité",
        detail: String.raw`Il suffit d'un défaut : la partie n'est pas fermée (une suite de la partie converge hors d'elle), pas bornée, ou contient une suite sans sous-suite convergente (par exemple des points mutuellement à distance $\ge \varepsilon$). Plus rarement, exhiber un recouvrement ouvert sans sous-recouvrement fini.`,
      },
      {
        title: "Exploiter la compacité",
        detail: String.raw`Une fonction continue réelle atteint ses bornes ; une suite a une sous-suite convergente (identifier la limite, puis montrer que toute la suite converge si la valeur d'adhérence est unique) ; une fonction continue est uniformément continue (Heine).`,
      },
    ],
    pitfalls: [
      {
        statement: "Utiliser « fermé borné implique compact » en dimension infinie.",
        counterexample: String.raw`Dans $\ell^2$, la boule unité fermée contient la suite $(e_n)$ des vecteurs de la base canonique, avec $\|e_n - e_m\|_2 = \sqrt{2}$ pour $n \neq m$ : aucune sous-suite n'est de Cauchy.`,
      },
      {
        statement: "Oublier que « fermé » dépend de l'espace ambiant.",
        counterexample: String.raw`$[0, 1] \cap \mathbb{Q}$ est fermé dans $\mathbb{Q}$ et borné, mais pas compact : une suite de rationnels de $[0, 1]$ tendant vers $\frac{1}{\sqrt{2}}$ n'a pas de sous-suite convergente dans $\mathbb{Q}$.`,
      },
      {
        statement: "Chercher le minimum d'une fonction continue sur une partie non compacte sans se ramener à un compact.",
        counterexample: String.raw`$x \mapsto e^x$ est continue et minorée sur $\mathbb{R}$, mais n'atteint pas sa borne inférieure $0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f : \mathbb{R}^n \to \mathbb{R}$ continue et **coercive** : $f(x) \to +\infty$ quand $\|x\| \to +\infty$. Montrer que $f$ admet un minimum global.`,
      solution: String.raw`$\mathbb{R}^n$ n'est pas compact : on se ramène à un compact. Fixons $x_0 \in \mathbb{R}^n$ et posons
$$K = \{x \in \mathbb{R}^n : f(x) \le f(x_0)\}.$$

$K$ est **fermé**, comme image réciproque du fermé $]-\infty, f(x_0)]$ par $f$ continue. $K$ est **borné** : par coercivité, il existe $R > 0$ tel que $\|x\| > R$ entraîne $f(x) > f(x_0)$, donc $K \subset B_f(0, R)$. En dimension finie, $K$ est donc compact, et il est non vide puisqu'il contient $x_0$.

La restriction de $f$ à $K$ atteint son minimum en un point $x^* \in K$. C'est un minimum global : pour $x \in K$, $f(x) \ge f(x^*)$ par définition, et pour $x \notin K$, $f(x) > f(x_0) \ge f(x^*)$.`,
    },
  },
};

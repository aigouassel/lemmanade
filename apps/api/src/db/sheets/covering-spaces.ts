import type { HandwrittenSheet } from "./define.ts";

export const COVERING_SPACES_COURSE: HandwrittenSheet = {
  notion: "covering-spaces",
  kind: "course",
  content: {
    intro: String.raw`Un revêtement est une application qui, localement au-dessus de la base, ressemble à la projection d'un empilement de copies disjointes d'un ouvert. Les chemins et les homotopies s'y relèvent de façon unique : c'est l'outil principal pour calculer un groupe fondamental, et les revêtements connexes d'un espace raisonnable sont classés par les sous-groupes de son groupe fondamental.`,
    definitions: [
      {
        term: "Revêtement",
        statement: String.raw`Une application continue surjective $p : E \to B$ est un **revêtement** si tout point $b \in B$ possède un voisinage ouvert $U$ (dit **trivialisant**) tel que $p^{-1}(U)$ soit une réunion disjointe d'ouverts $V_i$, $i \in I$, de $E$, chacun appliqué homéomorphiquement sur $U$ par $p$. Les $V_i$ sont les **feuillets** au-dessus de $U$, $B$ est la **base**, $E$ l'**espace total**, et $p^{-1}(b)$ la **fibre** de $b$ : c'est une partie discrète de $E$. Si $B$ est connexe, toutes les fibres ont le même cardinal, appelé **degré** (ou nombre de feuillets) du revêtement.`,
      },
      {
        term: "Relèvement",
        statement: String.raw`Soit $p : E \to B$ un revêtement et $f : X \to B$ une application continue. Un **relèvement** de $f$ est une application continue $\widetilde{f} : X \to E$ telle que $p \circ \widetilde{f} = f$.`,
      },
      {
        term: "Morphismes, automorphismes d'un revêtement",
        statement: String.raw`Un **isomorphisme** entre deux revêtements $p : E \to B$ et $p' : E' \to B$ de la même base est un homéomorphisme $\varphi : E \to E'$ tel que $p' \circ \varphi = p$. Les isomorphismes de $E$ sur lui-même forment le groupe $\mathrm{Aut}(E/B)$ des **automorphismes** du revêtement : ils permutent les points de chaque fibre.`,
      },
      {
        term: "Revêtement universel",
        statement: String.raw`Un revêtement $p : E \to B$ est dit **universel** si $E$ est simplement connexe (connexe par arcs, de groupe fondamental trivial).`,
      },
    ],
    theorems: [
      {
        name: "Relèvement des chemins et des homotopies",
        statement: String.raw`Soit $p : E \to B$ un revêtement, $b_0 \in B$ et $e_0 \in p^{-1}(b_0)$.

- Tout chemin $\gamma : [0, 1] \to B$ d'origine $b_0$ admet un unique relèvement $\widetilde{\gamma} : [0, 1] \to E$ d'origine $e_0$.
- Toute application continue $H : [0, 1]^2 \to B$ telle que $H(0, 0) = b_0$ admet un unique relèvement $\widetilde{H}$ tel que $\widetilde{H}(0, 0) = e_0$.

En particulier, si deux chemins de $B$ d'origine $b_0$ sont homotopes à extrémités fixées, leurs relèvements d'origine $e_0$ sont homotopes à extrémités fixées, et ont donc la même extrémité.`,
        proofIdea: String.raw`Par le lemme de Lebesgue appliqué au recouvrement de $[0, 1]$ par les $\gamma^{-1}(U)$, $U$ trivialisant, on découpe $[0, 1]$ en intervalles $[t_k, t_{k+1}]$ dont l'image est dans un ouvert trivialisant $U_k$. On relève de proche en proche : sur $[t_k, t_{k+1}]$, on compose $\gamma$ avec l'inverse de l'homéomorphisme $V \to U_k$, où $V$ est le feuillet qui contient le point déjà construit $\widetilde{\gamma}(t_k)$. Unicité : l'ensemble des points où deux relèvements coïncident est ouvert et fermé dans le connexe $[0, 1]$. Même preuve pour $[0, 1]^2$, découpé en petits carrés. Pour une homotopie à extrémités fixées, $\widetilde{H}$ est constante sur chaque côté vertical, car elle y relève un chemin constant.`,
      },
      {
        name: "Groupe fondamental et fibre",
        statement: String.raw`Soit $p : E \to B$ un revêtement avec $E$ connexe par arcs, $e_0 \in E$, $b_0 = p(e_0)$ et $G = \pi_1(B, b_0)$.

- Le morphisme $p_* : \pi_1(E, e_0) \to G$ est **injectif**. Son image $H$ est formée des classes des lacets en $b_0$ dont le relèvement d'origine $e_0$ est un lacet.
- L'application $[\gamma] \mapsto \widetilde{\gamma}(1)$, où $\widetilde{\gamma}$ est le relèvement de $\gamma$ d'origine $e_0$, induit une **bijection** de l'ensemble $H \backslash G$ des classes $H[\gamma]$ sur la fibre $p^{-1}(b_0)$.

Le degré du revêtement est donc l'indice de $H$ dans $G$. Si $E$ est simplement connexe, la fibre est en bijection avec $\pi_1(B, b_0)$.`,
        proofIdea: String.raw`Injectivité : si $p \circ c$ est homotope au lacet constant, l'homotopie se relève en une homotopie à extrémités fixées entre $c$ et le relèvement du lacet constant, qui est constant. L'application $[\gamma] \mapsto \widetilde{\gamma}(1)$ est bien définie par le théorème de relèvement. Elle est surjective car un chemin de $e_0$ à $e \in p^{-1}(b_0)$ dans $E$ se projette sur un lacet dont il est le relèvement. Enfin $\widetilde{\gamma}(1) = \widetilde{\delta}(1)$ si et seulement si $\widetilde{\gamma}$ suivi de l'inverse de $\widetilde{\delta}$ est un lacet de $E$ en $e_0$, c'est-à-dire $[\gamma][\delta]^{-1} \in H$.`,
      },
      {
        name: "Critère de relèvement",
        statement: String.raw`Soit $p : E \to B$ un revêtement, $X$ un espace **connexe et localement connexe par arcs**, $f : X \to B$ continue, $x_0 \in X$ et $e_0 \in E$ tels que $p(e_0) = f(x_0)$. Il existe un relèvement $\widetilde{f} : X \to E$ de $f$ tel que $\widetilde{f}(x_0) = e_0$ si et seulement si
$$f_*\big(\pi_1(X, x_0)\big) \subset p_*\big(\pi_1(E, e_0)\big).$$
Ce relèvement est alors unique. En particulier, toute application continue définie sur un espace simplement connexe et localement connexe par arcs se relève.`,
        proofIdea: String.raw`La condition est nécessaire car $f_* = p_* \circ \widetilde{f}_*$. Réciproquement, pour $x \in X$, on choisit un chemin $c$ de $x_0$ à $x$ et l'on pose $\widetilde{f}(x) = $ extrémité du relèvement de $f \circ c$ d'origine $e_0$. Deux choix $c$, $c'$ diffèrent par un lacet dont l'image par $f$ est dans $p_*\pi_1(E, e_0)$, donc se relève en un lacet : $\widetilde{f}(x)$ ne dépend pas du choix. La continuité de $\widetilde{f}$ utilise la connexité par arcs locale de $X$ : près de $x$, on prolonge $c$ par un petit chemin dont l'image reste dans un ouvert trivialisant. Unicité : l'ensemble de coïncidence de deux relèvements est ouvert et fermé dans $X$ connexe.`,
      },
      {
        name: "Actions de groupes et revêtements",
        statement: String.raw`Soit $G$ un groupe agissant par homéomorphismes sur un espace $X$, de sorte que tout $x \in X$ possède un voisinage ouvert $U$ tel que $g \cdot U \cap U = \emptyset$ pour tout $g \neq 1$. Alors la projection $p : X \to X/G$ est un revêtement. Si de plus $X$ est simplement connexe, alors pour tout $x_0 \in X$,
$$\pi_1\big(X/G, p(x_0)\big) \simeq G.$$`,
        proofIdea: String.raw`$p$ est ouverte et $p^{-1}(p(U))$ est la réunion disjointe des ouverts $g \cdot U$, chacun envoyé bijectivement, continûment et de façon ouverte sur $p(U)$ : $p(U)$ est trivialisant. La fibre de $p(x_0)$ est l'orbite de $x_0$, et l'action est libre : à un lacet $\gamma$ on associe l'unique $g_\gamma \in G$ tel que $\widetilde{\gamma}(1) = g_\gamma \cdot x_0$, ce qui donne une bijection $\pi_1(X/G) \to G$ par le théorème précédent. C'est un morphisme : le relèvement de $\delta$ d'origine $g_\gamma \cdot x_0$ est $g_\gamma \cdot \widetilde{\delta}$, d'extrémité $g_\gamma g_\delta \cdot x_0$.`,
      },
      {
        name: "Revêtement universel et classification",
        statement: String.raw`Soit $B$ un espace connexe, localement connexe par arcs et **semi-localement simplement connexe** (tout point $b$ a un voisinage $U$ tel que le morphisme $\pi_1(U, b) \to \pi_1(B, b)$ soit trivial ; c'est le cas des variétés topologiques). Soit $b_0 \in B$.

- $B$ possède un revêtement universel $\widetilde{B} \to B$, unique à isomorphisme près, et $\mathrm{Aut}(\widetilde{B}/B) \simeq \pi_1(B, b_0)$.
- L'application $(E, e_0) \mapsto p_*\pi_1(E, e_0)$ induit une bijection entre les classes d'isomorphisme de revêtements connexes pointés de $(B, b_0)$ et les sous-groupes de $\pi_1(B, b_0)$. Sans point base, les revêtements connexes de $B$ correspondent aux classes de conjugaison de sous-groupes.`,
        proofIdea: String.raw`On construit $\widetilde{B}$ comme l'ensemble des classes d'homotopie à extrémités fixées de chemins d'origine $b_0$, projeté sur $B$ par l'extrémité ; l'hypothèse semi-locale fournit une base d'ouverts qui en fait un revêtement, simplement connexe par construction. Le revêtement associé à un sous-groupe $H$ est le quotient $H \backslash \widetilde{B}$. L'injectivité de la correspondance vient du critère de relèvement : si $p_*\pi_1(E, e_0) = p'_*\pi_1(E', e'_0)$, alors $p$ se relève à travers $p'$ et $p'$ à travers $p$, et par unicité ces relèvements sont inverses l'un de l'autre. Changer $e_0$ dans la fibre conjugue le sous-groupe.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$p : \mathbb{R} \to \mathbb{S}^1$, $t \mapsto e^{2i\pi t}$, est le revêtement universel du cercle.`,
        explanation: String.raw`Pour $t_0 \in \mathbb{R}$, l'arc ouvert $U = p\big(]t_0 - \frac{1}{2}, t_0 + \frac{1}{2}[\big) = \mathbb{S}^1 \setminus \{-p(t_0)\}$ est trivialisant : $p^{-1}(U)$ est la réunion disjointe des intervalles $]t_0 + k - \frac{1}{2}, t_0 + k + \frac{1}{2}[$, $k \in \mathbb{Z}$, chacun homéomorphe à $U$ par $p$. Comme $\mathbb{R}$ est simplement connexe et que $\mathbb{S}^1 = \mathbb{R}/\mathbb{Z}$ pour l'action par translations entières, on retrouve $\pi_1(\mathbb{S}^1) \simeq \mathbb{Z}$ : le lacet $t \mapsto e^{2i\pi n t}$ se relève en $t \mapsto nt$, d'extrémité $n$.`,
      },
      {
        statement: String.raw`Pour $n \ge 1$, $p_n : \mathbb{S}^1 \to \mathbb{S}^1$, $z \mapsto z^n$, est un revêtement de degré $n$.`,
        explanation: String.raw`La fibre de $w$ est l'ensemble de ses $n$ racines $n$-ièmes. Le morphisme $(p_n)_*$ est la multiplication par $n$ sur $\pi_1(\mathbb{S}^1) \simeq \mathbb{Z}$, d'image $n\mathbb{Z}$, d'indice $n$. Avec le revêtement universel (sous-groupe $\{0\}$), on obtient ainsi tous les revêtements connexes du cercle, puisque les sous-groupes de $\mathbb{Z}$ sont les $n\mathbb{Z}$.`,
      },
      {
        statement: String.raw`Pour $n \ge 2$, la projection $\mathbb{S}^n \to \mathbb{P}^n(\mathbb{R})$ est le revêtement universel de l'espace projectif réel, et $\pi_1(\mathbb{P}^n(\mathbb{R})) \simeq \mathbb{Z}/2\mathbb{Z}$.`,
        explanation: String.raw`Le groupe $\{\pm 1\}$ agit sur $\mathbb{S}^n$ par antipodie, et un hémisphère ouvert $U$ vérifie $(-U) \cap U = \emptyset$ : la projection est un revêtement à deux feuillets. Comme $\mathbb{S}^n$ est simplement connexe pour $n \ge 2$, le groupe fondamental du quotient est $\{\pm 1\}$.`,
      },
      {
        statement: String.raw`Un homéomorphisme local surjectif n'est pas toujours un revêtement : $q : \,]0, 2[\, \to \mathbb{S}^1$, $t \mapsto e^{2i\pi t}$.`,
        explanation: String.raw`$q$ est un homéomorphisme local surjectif (restriction du revêtement $t \mapsto e^{2i\pi t}$ de $\mathbb{R}$ à un intervalle ouvert de longueur $> 1$). Mais la fibre de $1$ est $\{1\}$, alors que celle de $-1$ est $\{\frac{1}{2}, \frac{3}{2}\}$ : sur une base connexe, le cardinal des fibres d'un revêtement est constant. On voit aussi le défaut de relèvement : le chemin $s \mapsto -e^{4i\pi s}$, d'origine $-1$, n'a pas de relèvement d'origine $\frac{1}{2}$, car par unicité dans $\mathbb{R}$ celui-ci devrait être $s \mapsto \frac{1}{2} + 2s$, qui sort de $]0, 2[$ dès que $s \ge \frac{3}{4}$.`,
      },
    ],
  },
};

export const COVERING_SPACES_METHOD: HandwrittenSheet = {
  notion: "covering-spaces",
  kind: "method",
  content: {
    goal: String.raw`Reconnaître un revêtement, s'en servir pour calculer un groupe fondamental, décider si une application se relève, et décrire les revêtements connexes d'un espace à partir des sous-groupes de son groupe fondamental.`,
    whenToUse: String.raw`L'espace étudié est le quotient d'un espace simplement connexe par un groupe (cercle, tore, espace projectif, espaces lenticulaires) ; on demande si une application à valeurs dans $B$ se factorise par un revêtement de $B$ (logarithme continu, racine $n$-ième continue, détermination de l'argument) ; on veut montrer qu'une application est homotope à une constante ; on demande le nombre de revêtements d'un degré donné.`,
    steps: [
      {
        title: "Établir que l'application est un revêtement",
        detail: String.raw`Soit exhiber les ouverts trivialisants et les feuillets, soit écrire $B = X/G$ et montrer que tout point a un voisinage ouvert $U$ avec $g \cdot U \cap U = \emptyset$ pour $g \neq 1$. Pour un groupe **fini** agissant **librement** sur un espace séparé, cette condition est automatique : on sépare les points $g \cdot x$ par des ouverts disjoints $W_g$ et l'on prend $U = \bigcap_g g^{-1} \cdot W_g$.`,
      },
      {
        title: "Lire le groupe fondamental sur la fibre",
        detail: String.raw`Si $E$ est connexe par arcs, le degré est l'indice de $p_*\pi_1(E, e_0)$ dans $\pi_1(B, b_0)$. Si $E$ est simplement connexe, $\pi_1(B, b_0)$ est en bijection avec la fibre ; pour un quotient $X/G$ avec $X$ simplement connexe, c'est même un isomorphisme de groupes avec $G$. Pour identifier la classe d'un lacet, on le relève et l'on regarde son extrémité.`,
      },
      {
        title: "Tester l'existence d'un relèvement",
        detail: String.raw`Vérifier que la source $X$ est connexe et localement connexe par arcs, calculer $f_*\pi_1(X, x_0)$ et le comparer à $p_*\pi_1(E, e_0)$. Deux cas rapides : si $X$ est simplement connexe, le relèvement existe toujours ; si $E$ est simplement connexe, il existe si et seulement si $f_*$ est trivial. Un morphisme d'un groupe fini vers un groupe sans torsion est trivial.`,
      },
      {
        title: "Exploiter le relèvement",
        detail: String.raw`Une fois $f$ relevée dans un espace plus simple (souvent contractile, comme $\mathbb{R}$ ou $\mathbb{R}^n$), on y travaille : homotopie rectiligne vers une constante, théorème des valeurs intermédiaires, etc., puis on redescend par $p$. L'unicité du relèvement à point base fixé sert à montrer que deux applications sont égales.`,
      },
      {
        title: "Classifier les revêtements connexes",
        detail: String.raw`Lorsque $B$ est connexe, localement connexe par arcs et semi-localement simplement connexe, lister les sous-groupes de $\pi_1(B, b_0)$ à conjugaison près : un sous-groupe d'indice $d$ donne un revêtement connexe de degré $d$, et le sous-groupe trivial donne le revêtement universel.`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire qu'un homéomorphisme local surjectif est un revêtement.",
        counterexample: String.raw`$]0, 2[\, \to \mathbb{S}^1$, $t \mapsto e^{2i\pi t}$ : la fibre de $1$ a un élément, celle de $-1$ en a deux.`,
      },
      {
        statement: "Relever une application sans vérifier la condition sur les groupes fondamentaux.",
        counterexample: String.raw`L'identité de $\mathbb{S}^1$ ne se relève pas à travers $p : \mathbb{R} \to \mathbb{S}^1$, $t \mapsto e^{2i\pi t}$ : si $p \circ s = \mathrm{id}$, alors $\mathrm{id}_* = p_* \circ s_*$ se factoriserait par $\pi_1(\mathbb{R}) = \{0\}$, alors que $\pi_1(\mathbb{S}^1) \simeq \mathbb{Z}$. Il n'existe donc pas de détermination continue de l'argument sur le cercle entier.`,
      },
      {
        statement: "Penser que le relèvement d'un lacet est un lacet.",
        counterexample: String.raw`Le lacet $t \mapsto e^{2i\pi t}$ de $\mathbb{S}^1$ se relève dans $\mathbb{R}$, à partir de $0$, en $t \mapsto t$, qui va de $0$ à $1$. C'est justement l'extrémité du relèvement qui mesure la classe du lacet.`,
      },
      {
        statement: "Se contenter d'une action libre pour conclure que le quotient est un revêtement.",
        counterexample: String.raw`$\mathbb{Z}$ agit librement sur $\mathbb{S}^1$ par $n \cdot z = e^{2i\pi n\theta} z$ avec $\theta$ irrationnel, mais les orbites sont denses : tout ouvert non vide $U$ rencontre $n \cdot U$ pour un $n \neq 0$, et la projection sur le quotient n'est pas un revêtement (ses fibres ne sont pas discrètes).`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $n \ge 2$ et $p : \mathbb{S}^n \to \mathbb{P}^n(\mathbb{R})$ la projection canonique, qui identifie $x$ et $-x$. On admet que $\mathbb{S}^n$ est simplement connexe.

1. Montrer que $p$ est un revêtement à deux feuillets et en déduire $\pi_1(\mathbb{P}^n(\mathbb{R}))$.
2. Montrer que toute application continue $f : \mathbb{P}^n(\mathbb{R}) \to \mathbb{S}^1$ est homotope à une application constante.
3. Le résultat de la question 2 reste-t-il vrai pour $n = 1$ ?`,
      solution: String.raw`**1.** Le groupe $G = \{\pm 1\}$ agit sur $\mathbb{S}^n$ par homéomorphismes, et $\mathbb{P}^n(\mathbb{R}) = \mathbb{S}^n / G$. Pour $x \in \mathbb{S}^n$, l'hémisphère ouvert
$$U = \{y \in \mathbb{S}^n : \langle x, y \rangle > 0\}$$
est un voisinage ouvert de $x$, et $-U = \{y : \langle x, y \rangle < 0\}$ est disjoint de $U$. Donc $p$ est un revêtement ; la fibre de $p(x)$ est $\{x, -x\}$, qui a deux éléments : il est de degré $2$. Comme $\mathbb{S}^n$ est simplement connexe, $\pi_1(\mathbb{P}^n(\mathbb{R}), b_0)$ est isomorphe à $G$ :
$$\pi_1(\mathbb{P}^n(\mathbb{R})) \simeq \mathbb{Z}/2\mathbb{Z}.$$
(La bijection avec la fibre suffit d'ailleurs : il n'y a qu'un groupe d'ordre $2$.)

**2.** Notons $e : \mathbb{R} \to \mathbb{S}^1$, $t \mapsto e^{2i\pi t}$, le revêtement universel du cercle, $b_0 \in \mathbb{P}^n(\mathbb{R})$ et $t_0 \in \mathbb{R}$ tel que $e(t_0) = f(b_0)$. Le morphisme
$$f_* : \pi_1(\mathbb{P}^n(\mathbb{R}), b_0) \simeq \mathbb{Z}/2\mathbb{Z} \longrightarrow \pi_1(\mathbb{S}^1, f(b_0)) \simeq \mathbb{Z}$$
est trivial : si $a$ est le générateur, $2 f_*(a) = f_*(2a) = 0$ dans $\mathbb{Z}$, donc $f_*(a) = 0$. Ainsi $f_*\pi_1(\mathbb{P}^n(\mathbb{R}), b_0) = \{0\} = e_*\pi_1(\mathbb{R}, t_0)$.

L'espace $\mathbb{P}^n(\mathbb{R})$ est connexe (image continue de $\mathbb{S}^n$) et localement connexe par arcs (chaque point a un voisinage ouvert $p(U)$ homéomorphe à un hémisphère ouvert, donc à une boule ouverte de $\mathbb{R}^n$, et il en va de même pour les hémisphères plus petits $\{y : \langle x, y \rangle > 1 - \varepsilon\}$). Le critère de relèvement fournit $\widetilde{f} : \mathbb{P}^n(\mathbb{R}) \to \mathbb{R}$ continue telle que $e \circ \widetilde{f} = f$. Posons, pour $x \in \mathbb{P}^n(\mathbb{R})$ et $s \in [0, 1]$,
$$H(x, s) = e\big((1 - s)\,\widetilde{f}(x)\big).$$
$H$ est continue, $H(x, 0) = e(\widetilde{f}(x)) = f(x)$ et $H(x, 1) = e(0) = 1$ : $f$ est homotope à l'application constante égale à $1$.

**3.** Non. L'application $\mathbb{S}^1 \to \mathbb{S}^1$, $z \mapsto z^2$, prend la même valeur en $z$ et $-z$ : elle passe au quotient en une bijection continue $g : \mathbb{P}^1(\mathbb{R}) \to \mathbb{S}^1$, qui est un homéomorphisme car $\mathbb{P}^1(\mathbb{R})$ est compact et $\mathbb{S}^1$ séparé. Alors $g_*$ est un isomorphisme entre groupes isomorphes à $\mathbb{Z}$, donc non trivial. Or une application homotope à une constante induit le morphisme trivial sur les groupes fondamentaux (à un isomorphisme de changement de point base près) : $g$ n'est pas homotope à une constante. L'argument de la question 2 tombe en défaut parce que $\pi_1(\mathbb{P}^1(\mathbb{R})) \simeq \mathbb{Z}$ n'est pas de torsion.`,
    },
  },
};

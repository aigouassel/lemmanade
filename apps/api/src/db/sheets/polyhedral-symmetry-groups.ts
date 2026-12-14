import type { HandwrittenSheet } from "./define.ts";

export const POLYHEDRAL_SYMMETRY_GROUPS_COURSE: HandwrittenSheet = {
  notion: "polyhedral-symmetry-groups",
  kind: "course",
  content: {
    intro: String.raw`Les isométries de l'espace qui conservent un polyèdre régulier forment un groupe fini, que l'on identifie en le faisant agir sur un petit ensemble d'objets géométriques (sommets, diagonales, cubes inscrits). On obtient ainsi des réalisations géométriques de $\mathfrak{A}_4$, $\mathfrak{S}_4$ et $\mathfrak{A}_5$, qui sont, avec les groupes cycliques et diédraux, les seuls sous-groupes finis de $SO(3)$ à isomorphisme près.`,
    definitions: [
      {
        term: "Groupe des isométries d'une partie",
        statement: String.raw`Soit $E$ un espace affine euclidien de dimension $3$ et $P \subset E$. On note $\mathrm{Is}(P)$ le groupe des isométries affines $f$ de $E$ telles que $f(P) = P$, et $\mathrm{Is}^+(P)$ le sous-groupe de celles qui sont des déplacements (isométries directes). $\mathrm{Is}^+(P)$ est le noyau du déterminant de la partie linéaire, restreint à $\mathrm{Is}(P)$ : il est distingué, d'indice $1$ ou $2$ dans $\mathrm{Is}(P)$.`,
      },
      {
        term: "Polyèdre convexe, polyèdre régulier",
        statement: String.raw`Un **polyèdre convexe** est l'enveloppe convexe $P$ d'un ensemble fini de points non coplanaires ; ses **sommets** sont ses points extrémaux. Il est **régulier** si ses faces sont des polygones réguliers à $p$ côtés, tous isométriques, et si chaque sommet appartient au même nombre $q$ de faces. À similitude près, il y en a cinq (on l'admet ici), avec $S$ sommets, $A$ arêtes et $F$ faces :

- le tétraèdre : $(p, q) = (3, 3)$, $(S, A, F) = (4, 6, 4)$ ;
- le cube : $(p, q) = (4, 3)$, $(S, A, F) = (8, 12, 6)$ ;
- l'octaèdre : $(p, q) = (3, 4)$, $(S, A, F) = (6, 12, 8)$ ;
- le dodécaèdre : $(p, q) = (5, 3)$, $(S, A, F) = (20, 30, 12)$ ;
- l'icosaèdre : $(p, q) = (3, 5)$, $(S, A, F) = (12, 30, 20)$.`,
      },
      {
        term: "Polyèdre dual",
        statement: String.raw`Le **dual** $P^*$ d'un polyèdre régulier $P$ est l'enveloppe convexe des centres de ses faces. C'est un polyèdre régulier de même centre : le dual du cube est un octaèdre, celui du dodécaèdre un icosaèdre (et inversement), celui du tétraèdre un tétraèdre. Le dual de $P^*$ est l'image de $P$ par une homothétie de centre le centre de $P$, d'où $\mathrm{Is}(P^*) = \mathrm{Is}(P)$.`,
      },
    ],
    theorems: [
      {
        name: "Action fidèle sur les sommets",
        statement: String.raw`Soit $P$ un polyèdre convexe, $\mathcal{S}$ l'ensemble de ses sommets et $O$ l'isobarycentre de $\mathcal{S}$. Toute $f \in \mathrm{Is}(P)$ fixe $O$ et permute $\mathcal{S}$, et le morphisme $\mathrm{Is}(P) \to \mathfrak{S}(\mathcal{S})$ ainsi obtenu est injectif. En particulier $\mathrm{Is}(P)$ est fini et, en vectorialisant $E$ en $O$, c'est un sous-groupe de $O(3)$, avec $\mathrm{Is}^+(P) = \mathrm{Is}(P) \cap SO(3)$.`,
        proofIdea: String.raw`Une bijection affine qui conserve $P$ conserve ses points extrémaux, donc permute $\mathcal{S}$ ; étant affine, elle fixe l'isobarycentre de $\mathcal{S}$. Si $f$ fixe chaque sommet, elle fixe quatre points non coplanaires, c'est-à-dire un repère affine : $f = \mathrm{id}$.`,
      },
      {
        name: "Ordre du groupe d'un polyèdre régulier",
        statement: String.raw`Soit $P$ un polyèdre régulier de type $(p, q)$. Le groupe $\mathrm{Is}^+(P)$ agit transitivement sur les sommets, sur les arêtes et sur les faces, avec des stabilisateurs d'ordres respectifs $q$, $2$ et $p$. Donc
$$|\mathrm{Is}^+(P)| = qS = 2A = pF,$$
soit $12$ pour le tétraèdre, $24$ pour le cube et l'octaèdre, $60$ pour le dodécaèdre et l'icosaèdre. De plus $\mathrm{Is}(P)$ contient une réflexion, donc $|\mathrm{Is}(P)| = 2\,|\mathrm{Is}^+(P)|$.`,
        proofIdea: String.raw`Relation orbite-stabilisateur. Un déplacement de $\mathrm{Is}^+(P)$ distinct de l'identité qui fixe un sommet $s$ est une rotation d'axe $(Os)$ ; elle permute les $q$ voisins de $s$ et est déterminée par l'image de l'un d'eux, donc le stabilisateur a au plus $q$ éléments, et il contient la rotation d'angle $\frac{2\pi}{q}$. De même pour une face (rotations d'axe passant par son centre, d'angle multiple de $\frac{2\pi}{p}$) et pour une arête (le demi-tour d'axe passant par son milieu). L'existence de ces rotations et la transitivité se lisent sur un modèle explicite de chacun des cinq polyèdres.`,
      },
      {
        name: "Tétraèdre régulier",
        statement: String.raw`Soit $T$ un tétraèdre régulier. L'action sur les quatre sommets induit des isomorphismes
$$\mathrm{Is}(T) \simeq \mathfrak{S}_4, \qquad \mathrm{Is}^+(T) \simeq \mathfrak{A}_4.$$`,
        proofIdea: String.raw`Le morphisme $\mathrm{Is}(T) \to \mathfrak{S}_4$ est injectif. Si $A, B, C, D$ sont les sommets, le plan médiateur de $[AB]$ contient $C$ et $D$ (car $CA = CB$ et $DA = DB$) : la réflexion par rapport à ce plan échange $A$ et $B$, fixe $C$ et $D$, donc conserve $T$. Toutes les transpositions sont atteintes et elles engendrent $\mathfrak{S}_4$ : le morphisme est surjectif. Une isométrie de $T$ est alors un produit de $k$ de ces réflexions, de déterminant $(-1)^k$, qui est la signature de la permutation associée : les déplacements correspondent à $\mathfrak{A}_4$.`,
      },
      {
        name: "Cube et octaèdre",
        statement: String.raw`Soit $C$ un cube de centre $O$. L'action de $\mathrm{Is}^+(C)$ sur les quatre grandes diagonales de $C$ (les droites joignant deux sommets opposés) induit un isomorphisme $\mathrm{Is}^+(C) \simeq \mathfrak{S}_4$. De plus $-\mathrm{id} \in \mathrm{Is}(C)$ et
$$\mathrm{Is}(C) = \mathrm{Is}^+(C) \times \{\pm \mathrm{id}\} \simeq \mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z},$$
d'ordre $48$. L'octaèdre régulier, dual du cube, a les mêmes groupes.`,
        proofIdea: String.raw`$|\mathrm{Is}^+(C)| = 8 \times 3 = 24$. Une rotation $r$ du noyau envoie chaque vecteur directeur $d_i$ d'une diagonale sur $\pm d_i$ : les quatre $d_i$ sont des vecteurs propres pour $1$ ou $-1$. Si $r \neq \mathrm{id}$, l'espace propre pour $1$ est une droite et celui pour $-1$ est au plus un plan, donc trois des $d_i$ seraient coplanaires ; or trois quelconques des vecteurs $(1,1,1)$, $(1,1,-1)$, $(1,-1,1)$, $(-1,1,1)$ sont libres. Le morphisme est donc injectif, entre deux groupes d'ordre $24$. Enfin $-\mathrm{id}$ conserve $C$, est central, d'ordre $2$ et de déterminant $-1$ : $(r, \varepsilon) \mapsto \varepsilon r$ est un isomorphisme de $\mathrm{Is}^+(C) \times \{\pm \mathrm{id}\}$ sur $\mathrm{Is}(C)$.`,
      },
      {
        name: "Dodécaèdre et icosaèdre",
        statement: String.raw`Soit $D$ un dodécaèdre régulier de centre $O$. Alors
$$\mathrm{Is}^+(D) \simeq \mathfrak{A}_5, \qquad \mathrm{Is}(D) = \mathrm{Is}^+(D) \times \{\pm \mathrm{id}\} \simeq \mathfrak{A}_5 \times \mathbb{Z}/2\mathbb{Z},$$
d'ordres $60$ et $120$. L'icosaèdre régulier, dual du dodécaèdre, a les mêmes groupes.`,
        proofIdea: String.raw`$G = \mathrm{Is}^+(D)$ est d'ordre $20 \times 3 = 60$ : l'identité, $15$ demi-tours (axes par les milieux d'arêtes opposées), $20$ rotations d'ordre $3$ (axes par les sommets opposés) et $24$ d'ordre $5$ (axes par les centres de faces opposées). Les classes de conjugaison ont pour cardinaux $1, 15, 20, 12, 12$ ; aucune réunion de classes contenant l'identité n'a un cardinal divisant $60$, hormis $1$ et $60$ : $G$ est simple. On admet que $D$ contient exactement $5$ cubes inscrits, c'est-à-dire dont les $8$ sommets sont des sommets de $D$ (chaque sommet de $D$ appartient à deux d'entre eux ; chaque face porte $5$ diagonales, une arête de chaque cube), permutés par $G$ (une rotation d'ordre $5$ permute cycliquement les $5$ diagonales d'une face, donc les $5$ cubes) : le morphisme $G \to \mathfrak{S}_5$ est non trivial, donc injectif, et son image, d'indice $2$ dans $\mathfrak{S}_5$, est $\mathfrak{A}_5$. On conclut pour $\mathrm{Is}(D)$ comme pour le cube, avec $-\mathrm{id}$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Les $24$ rotations du cube $[-1, 1]^3$, et les permutations des grandes diagonales qui leur correspondent.`,
        explanation: String.raw`L'identité ; $6$ rotations d'angle $\pm\frac{\pi}{2}$ autour des $3$ axes de coordonnées (qui passent par les centres de faces opposées) : les $4$-cycles ; les $3$ demi-tours autour de ces axes : les doubles transpositions ; $8$ rotations d'angle $\pm\frac{2\pi}{3}$ autour des $4$ grandes diagonales : les $3$-cycles ; $6$ demi-tours d'axes passant par les milieux d'arêtes opposées : les transpositions. On a bien $1 + 6 + 3 + 8 + 6 = 24$. Par exemple, le demi-tour d'axe dirigé par $(1, 1, 0)$ est $(x, y, z) \mapsto (y, x, -z)$ : il échange les diagonales dirigées par $(1, 1, 1)$ et $(1, 1, -1)$ et conserve les deux autres.`,
      },
      {
        statement: String.raw`Le tétraèdre n'a pas de centre de symétrie : $\mathrm{Is}(T)$ n'est pas $\mathrm{Is}^+(T) \times \{\pm \mathrm{id}\}$.`,
        explanation: String.raw`$-\mathrm{id}$ ne conserve pas $T$ : pour le tétraèdre de sommets $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$, $(-1,-1,1)$, de centre $O$, le point $(-1,-1,-1)$ n'est pas un sommet. D'ailleurs $\mathfrak{S}_4$ n'est pas isomorphe à $\mathfrak{A}_4 \times \mathbb{Z}/2\mathbb{Z}$, dont le centre est d'ordre $2$ alors que celui de $\mathfrak{S}_4$ est trivial. Les $12$ isométries indirectes de $T$ sont les $6$ réflexions par rapport aux plans médiateurs des arêtes (les transpositions) et $6$ antirotations d'angle $\pm\frac{\pi}{2}$, d'axes passant par les milieux de deux arêtes opposées (les $4$-cycles).`,
      },
      {
        statement: String.raw`Deux groupes isomorphes mais géométriquement différents : $\mathrm{Is}(T)$ et $\mathrm{Is}^+(C)$.`,
        explanation: String.raw`Tous deux sont isomorphes à $\mathfrak{S}_4$, mais ils ne sont pas conjugués dans $O(3)$ : $\mathrm{Is}^+(C)$ est contenu dans $SO(3)$, qui est distingué dans $O(3)$, alors que $\mathrm{Is}(T)$ contient des réflexions. Un $4$-cycle est réalisé par une rotation d'angle $\pm\frac{\pi}{2}$ dans $\mathrm{Is}^+(C)$, par une antirotation dans $\mathrm{Is}(T)$.`,
      },
      {
        statement: String.raw`$\mathrm{Is}(D)$ est d'ordre $120$ mais n'est pas isomorphe à $\mathfrak{S}_5$ ; et sans régularité, le groupe s'effondre.`,
        explanation: String.raw`$-\mathrm{id}$ est un élément central non trivial de $\mathrm{Is}(D)$, alors que le centre de $\mathfrak{S}_5$ est trivial. Cas limite opposé : pour le pavé $[-a, a] \times [-b, b] \times [-c, c]$ avec $a, b, c > 0$ deux à deux distincts, une isométrie qui le conserve permute les centres des faces $\pm a e_1$, $\pm b e_2$, $\pm c e_3$ en conservant leurs normes, donc envoie chaque $e_i$ sur $\pm e_i$ : le groupe est formé des $8$ matrices diagonales à coefficients $\pm 1$, isomorphe à $(\mathbb{Z}/2\mathbb{Z})^3$, contre $48$ éléments pour le cube.`,
      },
    ],
  },
};

export const POLYHEDRAL_SYMMETRY_GROUPS_METHOD: HandwrittenSheet = {
  notion: "polyhedral-symmetry-groups",
  kind: "method",
  content: {
    goal: String.raw`Déterminer le groupe des isométries (ou des déplacements) d'un polyèdre : calculer son ordre, puis identifier sa structure en le faisant agir fidèlement sur un ensemble fini bien choisi.`,
    whenToUse: String.raw`L'énoncé demande « le groupe des isométries de… », ou de réaliser géométriquement $\mathfrak{S}_4$, $\mathfrak{A}_4$ ou $\mathfrak{A}_5$, ou de dénombrer les rotations d'un solide (étape préalable à un comptage de coloriages par la formule de Burnside).`,
    steps: [
      {
        title: "Se ramener à un sous-groupe fini de O(3)",
        detail: String.raw`Toute isométrie conservant le polyèdre permute ses sommets et fixe leur isobarycentre $O$ : on vectorialise en $O$, et l'on travaille avec des isométries vectorielles. Préciser dès le départ si l'on cherche $\mathrm{Is}(P)$ ou $\mathrm{Is}^+(P)$.`,
      },
      {
        title: "Calculer l'ordre par orbite-stabilisateur",
        detail: String.raw`Faire agir $\mathrm{Is}^+(P)$ sur les sommets (ou les faces, ou les arêtes), montrer que l'action est transitive en exhibant des rotations explicites, et déterminer le stabilisateur d'un élément : ce sont des rotations d'axe fixé, en nombre fini. Alors $|\mathrm{Is}^+(P)| = |\text{orbite}| \times |\text{stabilisateur}|$. Contrôler le résultat avec une deuxième action : pour le cube, $8 \times 3 = 6 \times 4 = 12 \times 2$.`,
      },
      {
        title: "Choisir un petit ensemble sur lequel agir, et calculer le noyau",
        detail: String.raw`Chercher $n$ objets permutés par le groupe, avec $n!$ proche de l'ordre trouvé : les $4$ sommets du tétraèdre, les $4$ grandes diagonales du cube, les $5$ cubes inscrits dans le dodécaèdre, ou un polyèdre inscrit. On obtient un morphisme vers $\mathfrak{S}_n$, dont on détermine le noyau géométriquement : un élément du noyau fixe ou stabilise assez d'objets pour être l'identité.`,
      },
      {
        title: "Conclure par cardinalité",
        detail: String.raw`Un morphisme injectif entre deux groupes finis de même ordre est un isomorphisme. Si l'image est seulement d'indice $2$ dans $\mathfrak{S}_n$, c'est $\mathfrak{A}_n$, seul sous-groupe d'indice $2$.`,
      },
      {
        title: "Passer des déplacements à toutes les isométries",
        detail: String.raw`Si $-\mathrm{id}$ conserve $P$ (cube, octaèdre, dodécaèdre, icosaèdre), alors $\mathrm{Is}(P) = \mathrm{Is}^+(P) \times \{\pm \mathrm{id}\}$, car $-\mathrm{id}$ est central et de déterminant $-1$ en dimension $3$. Sinon (tétraèdre), exhiber une réflexion $s$ conservant $P$ : $\mathrm{Is}(P) = \mathrm{Is}^+(P) \sqcup s\,\mathrm{Is}^+(P)$, et il faut identifier la structure par une action.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Confondre $\mathrm{Is}(P)$ et $\mathrm{Is}^+(P)$, en particulier dans le calcul d'un stabilisateur.`,
        counterexample: String.raw`Le stabilisateur d'un sommet du cube est d'ordre $3$ dans $\mathrm{Is}^+(C)$ (rotations autour de la grande diagonale) mais d'ordre $6$ dans $\mathrm{Is}(C)$ (il contient aussi trois réflexions) : $8 \times 3 = 24$ et $8 \times 6 = 48$. Mélanger les deux donne un ordre faux.`,
      },
      {
        statement: String.raw`Conclure à un isomorphisme sans avoir vérifié que l'action est fidèle.`,
        counterexample: String.raw`$\mathrm{Is}^+(C)$ agit transitivement sur les $3$ axes joignant les centres de faces opposées du cube, mais n'est pas isomorphe à $\mathfrak{S}_3$ : le morphisme vers $\mathfrak{S}_3$ est surjectif, de noyau formé de l'identité et des trois demi-tours autour de ces axes, d'ordre $4$.`,
      },
      {
        statement: String.raw`Croire que $\mathrm{Is}(P)$ est toujours le produit direct $\mathrm{Is}^+(P) \times \mathbb{Z}/2\mathbb{Z}$.`,
        counterexample: String.raw`Pour le tétraèdre, $\mathrm{Is}(T) \simeq \mathfrak{S}_4$ a un centre trivial, alors que $\mathfrak{A}_4 \times \mathbb{Z}/2\mathbb{Z}$ a un centre d'ordre $2$. Le produit direct demande un élément central d'ordre $2$ hors de $\mathrm{Is}^+(P)$, comme $-\mathrm{id}$.`,
      },
      {
        statement: String.raw`Identifier un groupe par son seul ordre.`,
        counterexample: String.raw`$\mathrm{Is}(D)$, pour le dodécaèdre, est d'ordre $120 = 5!$ mais n'est pas isomorphe à $\mathfrak{S}_5$ : il contient l'élément central $-\mathrm{id}$, et le centre de $\mathfrak{S}_5$ est trivial.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $\mathbb{R}^3$ euclidien, soit $K = [-1, 1]^3$ et $T$ le tétraèdre de sommets
$$a = (1, 1, 1), \quad b = (1, -1, -1), \quad c = (-1, 1, -1), \quad d = (-1, -1, 1).$$
On pose $T' = -T$ et l'on rappelle que $\mathrm{Is}(T) \simeq \mathfrak{S}_4$ dès que $T$ est régulier.

1. Montrer que $T$ est régulier, que $\mathrm{Is}(T) \subset \mathrm{Is}(K)$, et que toute $f \in \mathrm{Is}(K)$ vérifie $f(T) = T$ ou $f(T) = T'$.
2. En déduire que $\mathrm{Is}(K) = \mathrm{Is}(T) \times \{\pm \mathrm{id}\}$, d'ordre $48$.
3. Retrouver l'isomorphisme $\mathrm{Is}^+(K) \simeq \mathfrak{S}_4$, et préciser la permutation de $\{a, b, c, d\}$ associée au quart de tour $r : (x, y, z) \mapsto (-y, x, z)$.`,
      solution: String.raw`**1.** Les sommets de $K$ sont les $8$ points $(\pm 1, \pm 1, \pm 1)$ ; ceux de $T$ sont ceux dont le produit des coordonnées vaut $1$, ceux de $T'$ ceux dont le produit vaut $-1$. Deux sommets distincts de $K$ qui diffèrent par $k$ coordonnées sont à distance $2\sqrt{k}$. Deux sommets distincts ayant le même produit diffèrent par un nombre pair de coordonnées, donc par $2$ : ils sont à distance $2\sqrt{2}$. Deux sommets de produits opposés diffèrent par $1$ ou $3$ coordonnées : ils sont à distance $2$ ou $2\sqrt{3}$. En particulier les six arêtes de $T$ ont pour longueur $2\sqrt{2}$ : ses faces sont des triangles équilatéraux isométriques et chaque sommet appartient à trois faces, donc $T$ est régulier.

L'isobarycentre des sommets de $T$, comme celui des sommets de $K$, est $O = 0$ : les éléments de $\mathrm{Is}(T)$ et de $\mathrm{Is}(K)$ sont linéaires. Si $f \in \mathrm{Is}(T)$, alors $f(T') = f(-T) = -f(T) = T'$, donc $f$ permute la réunion des sommets de $T$ et de $T'$, c'est-à-dire les sommets de $K$ ; comme $K$ est leur enveloppe convexe, $f(K) = K$.

Soit $f \in \mathrm{Is}(K)$. Elle permute les sommets de $K$ en conservant les distances. D'après le calcul ci-dessus, la relation « être égaux ou à distance $2\sqrt{2}$ » est une relation d'équivalence sur les sommets de $K$, dont les deux classes sont les sommets de $T$ et ceux de $T'$ ; $f$ la conserve, donc envoie les sommets de $T$ sur ceux de $T$ ou sur ceux de $T'$. Par passage à l'enveloppe convexe, $f(T) = T$ ou $f(T) = T'$.

**2.** $\mathrm{Is}(K)$ agit donc sur $\{T, T'\}$, d'où un morphisme $\mathrm{Is}(K) \to \mathfrak{S}(\{T, T'\})$. Son noyau est $H = \{f \in \mathrm{Is}(K) : f(T) = T\}$, qui est égal à $\mathrm{Is}(T)$ d'après la question 1. Il est surjectif, car $-\mathrm{id} \in \mathrm{Is}(K)$ échange $T$ et $T'$. Donc $H$ est d'indice $2$ et $|\mathrm{Is}(K)| = 2 \times 24 = 48$.

L'application $H \times \{\pm \mathrm{id}\} \to \mathrm{Is}(K)$, $(h, \varepsilon) \mapsto \varepsilon h$ est un morphisme, puisque $-\mathrm{id}$ commute à tout. Elle est injective : si $\varepsilon h = \mathrm{id}$ alors $h = \varepsilon \in H$, et $-\mathrm{id} \notin H$, donc $\varepsilon = h = \mathrm{id}$. Les deux groupes sont d'ordre $48$ : c'est un isomorphisme, et $\mathrm{Is}(K) = \mathrm{Is}(T) \times \{\pm \mathrm{id}\} \simeq \mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$.

**3.** Le déterminant $\mathrm{Is}(K) \to \{\pm 1\}$ est surjectif, car $\det(-\mathrm{id}) = -1$ en dimension $3$ : son noyau $\mathrm{Is}^+(K)$ est d'ordre $24$. Soit $\varphi : \mathrm{Is}^+(K) \to \mathrm{Is}(T)$ la restriction de la projection $\varepsilon h \mapsto h$ : $\varphi(f) = f$ si $f(T) = T$, et $\varphi(f) = -f$ si $f(T) = T'$. C'est un morphisme, de noyau $\{\pm \mathrm{id}\} \cap \mathrm{Is}^+(K) = \{\mathrm{id}\}$. Injectif entre deux groupes d'ordre $24$, c'est un isomorphisme : $\mathrm{Is}^+(K) \simeq \mathrm{Is}(T) \simeq \mathfrak{S}_4$.

Le quart de tour $r$ change le signe du produit des coordonnées, puisque $(-y)\,x\,z = -xyz$ : il échange $T$ et $T'$, et $\varphi(r) = -r : (x, y, z) \mapsto (y, -x, -z)$. On calcule
$$-r(a) = (1, -1, -1) = b, \quad -r(b) = (-1, -1, 1) = d, \quad -r(d) = (-1, 1, -1) = c, \quad -r(c) = (1, 1, 1) = a.$$
La permutation associée est le $4$-cycle $(a\ b\ d\ c)$. C'est cohérent : $-r$ est une isométrie indirecte de $T$ (une antirotation d'axe $(Oz)$, qui passe par les milieux des arêtes $[ad]$ et $[bc]$), et un $4$-cycle est une permutation impaire.`,
    },
  },
};

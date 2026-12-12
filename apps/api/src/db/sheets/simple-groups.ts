import type { HandwrittenSheet } from "./define.ts";

export const SIMPLE_GROUPS_COURSE: HandwrittenSheet = {
  notion: "simple-groups",
  kind: "course",
  content: {
    intro: String.raw`Un groupe simple n'a pas de sous-groupe distingué autre que les deux triviaux : il ne se « décompose » pas par passage au quotient. Les groupes simples sont les briques des groupes finis, et $\mathfrak{A}_5$, d'ordre $60$, est le plus petit d'entre eux qui ne soit pas abélien.`,
    definitions: [
      {
        term: "Groupe simple",
        statement: String.raw`Un groupe $G$ est **simple** s'il n'est pas réduit au neutre et si ses seuls sous-groupes distingués sont $\{e\}$ et $G$. Un groupe simple peut avoir beaucoup de sous-groupes ; ce sont les sous-groupes **distingués** qui sont interdits.`,
      },
      {
        term: "Classe de conjugaison",
        statement: String.raw`La classe de conjugaison de $x \in G$ est $\{gxg^{-1} \mid g \in G\}$. Un sous-groupe est distingué si et seulement s'il est réunion de classes de conjugaison ; il contient alors la classe $\{e\}$.`,
      },
    ],
    theorems: [
      {
        name: "Groupes simples abéliens",
        statement: String.raw`Un groupe abélien est simple si et seulement s'il est cyclique d'ordre premier, c'est-à-dire isomorphe à $\mathbb{Z}/p\mathbb{Z}$ avec $p$ premier.`,
        proofIdea: String.raw`Dans un groupe abélien, tout sous-groupe est distingué. Pour $g \neq e$, on doit donc avoir $\langle g \rangle = G$ : $G$ est cyclique. $\mathbb{Z}$ a le sous-groupe propre $2\mathbb{Z}$, et $\mathbb{Z}/n\mathbb{Z}$ a un sous-groupe d'ordre $d$ pour chaque diviseur $d$ de $n$ : seul $n$ premier convient.`,
      },
      {
        name: String.raw`Simplicité de $\mathfrak{A}_5$`,
        statement: String.raw`Le groupe alterné $\mathfrak{A}_5$, d'ordre $60$, est simple. Ses classes de conjugaison ont pour cardinaux $1$ (l'identité), $20$ (les $3$-cycles), $15$ (les doubles transpositions), $12$ et $12$ (les $5$-cycles, qui forment deux classes).`,
        proofIdea: String.raw`Un sous-groupe distingué est réunion de classes contenant $\{e\}$, et son ordre divise $60$. Les sommes $1 + $ (sous-somme de $20, 15, 12, 12$) valent $1, 13, 16, 21, 25, 28, 33, 36, 40, 45, 48, 60$ ; seules $1$ et $60$ divisent $60$.`,
      },
      {
        name: "Simplicité des groupes alternés",
        statement: String.raw`Pour $n \ge 5$, $\mathfrak{A}_n$ est simple. En revanche, $\mathfrak{A}_4$ ne l'est pas.`,
        proofIdea: String.raw`$\mathfrak{A}_n$ est engendré par les $3$-cycles, qui y sont tous conjugués dès que $n \ge 5$. Il suffit donc de montrer qu'un sous-groupe distingué $N \neq \{\mathrm{id}\}$ contient un $3$-cycle : pour $\sigma \in N \setminus \{\mathrm{id}\}$ et un $3$-cycle $c$ bien choisi, le commutateur $\sigma c \sigma^{-1} c^{-1}$ est dans $N$, n'est pas l'identité, et ne déplace qu'au plus $6$ points ; une étude des permutations paires de support au plus $6$ fournit alors un $3$-cycle dans $N$, par un ou deux commutateurs de plus.`,
      },
      {
        name: "Argument de l'indice",
        statement: String.raw`Soit $G$ un groupe simple non abélien et $H$ un sous-groupe d'indice $k \ge 2$. Alors $G$ s'injecte dans $\mathfrak{A}_k$ ; en particulier, $|G|$ divise $\frac{k!}{2}$.`,
        proofIdea: String.raw`L'action de $G$ par translation sur les $k$ classes à gauche $G/H$ donne un morphisme $\varphi : G \to \mathfrak{S}_k$, non trivial car l'action est transitive. Son noyau est distingué et différent de $G$, donc trivial. Le noyau de $\varepsilon \circ \varphi$ est distingué d'indice au plus $2$ ; s'il était d'indice $2$, il serait propre, donc trivial par simplicité, et $G$ serait d'ordre $2$, donc abélien : ainsi $\varphi(G) \subset \mathfrak{A}_k$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\mathfrak{A}_4$ et $\mathfrak{S}_n$ ne sont pas simples.`,
        explanation: String.raw`$V_4 = \{\mathrm{id}, (12)(34), (13)(24), (14)(23)\}$ est distingué dans $\mathfrak{A}_4$, réunion de deux classes de conjugaison. Pour $n \ge 3$, $\mathfrak{A}_n$ est un sous-groupe distingué propre et non trivial de $\mathfrak{S}_n$ (c'est le noyau de la signature).`,
      },
      {
        statement: String.raw`Un $p$-groupe d'ordre $p^k$, $k \ge 2$, n'est pas simple.`,
        explanation: String.raw`Son centre $Z(G)$ est non trivial (formule des classes) et distingué. Si $Z(G) \neq G$, c'est un sous-groupe distingué propre ; sinon $G$ est abélien d'ordre non premier, donc non simple.`,
      },
      {
        statement: String.raw`$\mathfrak{A}_5$ n'a aucun sous-groupe d'ordre $15$, $20$ ou $30$.`,
        explanation: String.raw`Un tel sous-groupe serait d'indice $k = 4$, $3$ ou $2$. Comme $\mathfrak{A}_5$ est simple et non abélien, l'argument de l'indice imposerait que $60$ divise $\frac{k!}{2}$, qui vaut $12$, $3$ ou $1$ : impossible. Le théorème de Lagrange, lui, ne l'interdit pas.`,
      },
    ],
  },
};

export const SIMPLE_GROUPS_METHOD: HandwrittenSheet = {
  notion: "simple-groups",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un groupe d'ordre donné n'est pas simple, ou au contraire qu'un groupe précis l'est.`,
    whenToUse: String.raw`On demande s'il existe un groupe simple d'ordre $n$, ou de montrer qu'un groupe est simple ; l'ordre est connu et a peu de facteurs premiers, ou bien les classes de conjugaison du groupe sont calculables.`,
    steps: [
      {
        title: "Éliminer les cas immédiats",
        detail: String.raw`Ordre premier : le groupe est simple. Ordre $p^k$ avec $k \ge 2$ : jamais simple (centre non trivial).`,
      },
      {
        title: "Chercher un Sylow distingué",
        detail: String.raw`Pour chaque $p \mid |G|$, lister les $n_p$ possibles. Si l'un est forcément égal à $1$, le $p$-Sylow est distingué et le groupe n'est pas simple. Sinon, compter les éléments d'ordre premier apportés par les Sylow d'ordre premier.`,
      },
      {
        title: "Utiliser l'argument de l'indice",
        detail: String.raw`Si $n_p = k > 1$, le normalisateur d'un $p$-Sylow est d'indice $k$. Un groupe simple non abélien d'ordre $|G|$ avec un sous-groupe d'indice $k$ vérifie $|G| \mid \frac{k!}{2}$ : si ce n'est pas le cas, $G$ n'est pas simple.`,
      },
      {
        title: "Pour prouver la simplicité, utiliser les classes",
        detail: String.raw`Calculer les cardinaux des classes de conjugaison. Un sous-groupe distingué est une réunion de classes contenant $\{e\}$, dont le cardinal divise $|G|$ : si seules les réunions triviales passent ce test, le groupe est simple.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Confondre « simple » et « sans sous-groupe propre ».`,
        counterexample: String.raw`$\mathfrak{A}_5$ est simple, mais contient des sous-groupes d'ordre $2$, $3$, $4$, $5$, $6$, $10$ et $12$.`,
      },
      {
        statement: String.raw`Utiliser l'argument de l'indice avec $\mathfrak{A}_k$ pour un groupe abélien.`,
        counterexample: String.raw`$\mathbb{Z}/2\mathbb{Z}$ est simple, a un sous-groupe d'indice $2$, mais ne s'injecte pas dans $\mathfrak{A}_2 = \{\mathrm{id}\}$ : il faut l'hypothèse « non abélien ».`,
      },
      {
        statement: String.raw`Reprendre dans $\mathfrak{A}_n$ les classes de conjugaison de $\mathfrak{S}_n$ : une classe de $\mathfrak{S}_n$ contenue dans $\mathfrak{A}_n$ peut s'y scinder en deux.`,
        counterexample: String.raw`Les $24$ cinq-cycles forment une seule classe dans $\mathfrak{S}_5$, mais deux classes de $12$ dans $\mathfrak{A}_5$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer qu'aucun groupe d'ordre $36$ n'est simple.`,
      solution: String.raw`$36 = 2^2 \times 3^2$. Le nombre $n_3$ divise $4$ et vérifie $n_3 \equiv 1 \pmod 3$ : $n_3 \in \{1, 4\}$.

Si $n_3 = 1$, le $3$-Sylow est distingué, d'ordre $9$ : $G$ n'est pas simple.

Si $n_3 = 4$, le normalisateur d'un $3$-Sylow est d'indice $4$. Un groupe d'ordre $36$ n'est pas abélien simple ($36$ n'est pas premier), et s'il était simple non abélien, $36$ diviserait $\frac{4!}{2} = 12$ : c'est faux. Concrètement, l'action de $G$ par conjugaison sur ses quatre $3$-Sylow donne un morphisme non trivial $G \to \mathfrak{S}_4$, qui n'est pas injectif car $36 > 24$ : son noyau est un sous-groupe distingué propre et non trivial.

Dans les deux cas, $G$ n'est pas simple. On ne peut pas conclure ici en comptant les éléments : les $3$-Sylow sont d'ordre $9$ et peuvent se couper.`,
    },
  },
};

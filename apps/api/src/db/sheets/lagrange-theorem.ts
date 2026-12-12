import type { HandwrittenSheet } from "./define.ts";

export const LAGRANGE_THEOREM_COURSE: HandwrittenSheet = {
  notion: "lagrange-theorem",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Lagrange dit que, dans un groupe fini, l'ordre d'un sous-groupe divise l'ordre du groupe. Il limite d'emblée les sous-groupes et les ordres d'éléments possibles, et contient les théorèmes de Fermat et d'Euler en arithmétique.`,
    definitions: [
      {
        term: "Ordre d'un groupe, d'un élément",
        statement: String.raw`L'**ordre** d'un groupe fini $G$ est son cardinal $|G|$. L'ordre d'un élément $g$ est le plus petit entier $d \ge 1$ tel que $g^d = e$ ; c'est aussi l'ordre du sous-groupe $\langle g \rangle$ qu'il engendre. Pour $k \in \mathbb{Z}$, $g^k = e$ si et seulement si l'ordre de $g$ divise $k$.`,
      },
      {
        term: "Classes à gauche, indice",
        statement: String.raw`Soit $H$ un sous-groupe de $G$. La **classe à gauche** de $g \in G$ est $gH = \{gh \mid h \in H\}$. Les classes à gauche forment une partition de $G$ ; leur nombre, s'il est fini, est l'**indice** de $H$ dans $G$, noté $[G : H]$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Lagrange",
        statement: String.raw`Si $G$ est un groupe fini et $H$ un sous-groupe de $G$, alors $|G| = [G : H] \cdot |H|$. En particulier, $|H|$ divise $|G|$.`,
        proofIdea: String.raw`Les classes à gauche sont les classes d'équivalence de la relation $x \sim y \iff x^{-1}y \in H$, donc elles partitionnent $G$. Chacune est en bijection avec $H$ par $h \mapsto gh$ (injective par simplification). $G$ est donc réunion disjointe de $[G : H]$ parties à $|H|$ éléments.`,
      },
      {
        name: "Ordre d'un élément",
        statement: String.raw`Dans un groupe fini $G$, l'ordre de tout élément divise $|G|$ ; par conséquent $g^{|G|} = e$ pour tout $g \in G$.`,
        proofIdea: String.raw`Appliquer le théorème de Lagrange au sous-groupe $\langle g \rangle$, dont le cardinal est l'ordre de $g$.`,
      },
      {
        name: "Groupes d'ordre premier",
        statement: String.raw`Un groupe d'ordre $p$ premier est cyclique, engendré par n'importe lequel de ses éléments distincts du neutre ; il est isomorphe à $\mathbb{Z}/p\mathbb{Z}$.`,
        proofIdea: String.raw`Si $g \neq e$, l'ordre de $g$ divise $p$ et n'est pas $1$ : c'est $p$, donc $\langle g \rangle = G$.`,
      },
      {
        name: "Théorème d'Euler",
        statement: String.raw`Pour $n \ge 2$ et $a$ premier avec $n$, $a^{\varphi(n)} \equiv 1 \pmod n$, où $\varphi(n)$ est le nombre d'entiers de $\{1, \dots, n\}$ premiers avec $n$. Pour $n = p$ premier, c'est le petit théorème de Fermat : $a^{p-1} \equiv 1 \pmod p$ si $p \nmid a$.`,
        proofIdea: String.raw`La classe de $a$ appartient au groupe $(\mathbb{Z}/n\mathbb{Z})^\times$ des inversibles, qui est d'ordre $\varphi(n)$ : on applique le résultat précédent.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Reste de $3^{100}$ modulo $7$.`,
        explanation: String.raw`$7$ est premier et ne divise pas $3$, donc $3^6 \equiv 1 \pmod 7$. Comme $100 = 6 \times 16 + 4$, $3^{100} \equiv 3^4 = 81 \equiv 4 \pmod 7$.`,
      },
      {
        statement: String.raw`La réciproque est fausse : $\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`,
        explanation: String.raw`Un sous-groupe $H$ d'ordre $6$ serait d'indice $2$, avec pour seules classes à gauche $H$ et son complémentaire. Si $g \notin H$ et $g^2 \notin H$, alors $g^2 \in gH$, d'où $g \in H$ : contradiction. Donc $g^2 \in H$ pour tout $g$. Or tout $3$-cycle $c$ est le carré de $c^2$ : les huit $3$-cycles de $\mathfrak{A}_4$ seraient dans $H$, qui n'a que six éléments.`,
      },
      {
        statement: String.raw`Les sous-groupes de $\mathfrak{S}_3$.`,
        explanation: String.raw`Leurs ordres divisent $6$. On trouve $\{\mathrm{id}\}$, les trois sous-groupes d'ordre $2$ engendrés par les transpositions, le sous-groupe $\mathfrak{A}_3$ d'ordre $3$ engendré par un $3$-cycle, et $\mathfrak{S}_3$ . Ici, chaque diviseur de $6$ est l'ordre d'au moins un sous-groupe, et l'ordre $2$ en a trois.`,
      },
    ],
  },
};

export const LAGRANGE_THEOREM_METHOD: HandwrittenSheet = {
  notion: "lagrange-theorem",
  kind: "method",
  content: {
    goal: String.raw`Exploiter le théorème de Lagrange : restreindre les ordres possibles des éléments et des sous-groupes d'un groupe fini, et réduire des puissances, en particulier modulo un entier.`,
    whenToUse: String.raw`On calcule une grande puissance dans un groupe fini (souvent $a^N \bmod n$) ; on veut montrer qu'un groupe est cyclique ou qu'un sous-groupe est tout le groupe ; on cherche les sous-groupes possibles d'un groupe d'ordre donné.`,
    steps: [
      {
        title: "Identifier le groupe et son ordre",
        detail: String.raw`Pour une puissance modulo $n$ : vérifier que $a$ est premier avec $n$, et travailler dans $(\mathbb{Z}/n\mathbb{Z})^\times$, d'ordre $\varphi(n)$. Rappel : $\varphi(p^k) = p^k - p^{k-1}$ et $\varphi(mn) = \varphi(m)\varphi(n)$ si $m$ et $n$ sont premiers entre eux.`,
      },
      {
        title: "Lister les diviseurs",
        detail: String.raw`Les ordres possibles d'un élément ou d'un sous-groupe sont les diviseurs de $|G|$. Un sous-groupe qui contient des éléments d'ordres $d_1$ et $d_2$ a un ordre multiple de $\operatorname{ppcm}(d_1, d_2)$ : c'est souvent assez pour forcer $H = G$.`,
      },
      {
        title: "Réduire l'exposant",
        detail: String.raw`Comme $g^{|G|} = e$, on a $g^N = g^{N \bmod |G|}$. Si l'on connaît un $d$ plus petit avec $g^d = e$ (l'ordre de $g$ divise $|G|$), réduire modulo $d$ : les calculs sont plus courts.`,
      },
      {
        title: "Ne pas inverser le théorème",
        detail: String.raw`Lagrange donne des conditions **nécessaires**. Pour l'existence d'un sous-groupe d'ordre donné, il faut un autre argument : groupe cyclique (un sous-groupe par diviseur), théorème de Cauchy pour un ordre premier, théorèmes de Sylow.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire qu'à chaque diviseur de $|G|$ correspond un sous-groupe.`,
        counterexample: String.raw`$\mathfrak{A}_4$ est d'ordre $12$ et n'a aucun sous-groupe d'ordre $6$.`,
      },
      {
        statement: String.raw`Conclure de $g^d = e$ que $g$ est d'ordre $d$ : on sait seulement que l'ordre de $g$ divise $d$.`,
        counterexample: String.raw`Dans $(\mathbb{Z}/15\mathbb{Z})^\times$, d'ordre $8$, on a $\bar{2}^8 = \bar{1}$, mais $\bar{2}$ est d'ordre $4$ : $2^4 = 16 \equiv 1 \pmod{15}$.`,
      },
      {
        statement: String.raw`Appliquer le théorème d'Euler sans vérifier que $a$ est premier avec $n$.`,
        counterexample: String.raw`$\varphi(4) = 2$, mais $2^2 = 4 \equiv 0 \pmod 4$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Calculer le reste de la division de $7^{2026}$ par $30$.`,
      solution: String.raw`$7$ est premier avec $30 = 2 \times 3 \times 5$, et $\varphi(30) = 1 \times 2 \times 4 = 8$ : $\bar{7}$ appartient au groupe $(\mathbb{Z}/30\mathbb{Z})^\times$ d'ordre $8$, donc son ordre divise $8$.

On calcule : $7^2 = 49 \equiv 19$, puis $7^4 \equiv 19^2 = 361 \equiv 1 \pmod{30}$. L'ordre de $\bar{7}$ est donc $4$ (il ne vaut pas $2$, puisque $7^2 \not\equiv 1$).

Comme $2026 = 4 \times 506 + 2$, on obtient $7^{2026} \equiv 7^2 \equiv 19 \pmod{30}$ : le reste est $19$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const SYLOW_THEOREMS_COURSE: HandwrittenSheet = {
  notion: "sylow-theorems",
  kind: "course",
  content: {
    intro: String.raw`Les théorèmes de Sylow fournissent une réciproque partielle au théorème de Lagrange : pour chaque puissance maximale $p^a$ d'un nombre premier divisant $|G|$, il existe des sous-groupes d'ordre $p^a$, tous conjugués, et leur nombre est très contraint. C'est l'outil de base pour étudier les groupes d'ordre donné.`,
    definitions: [
      {
        term: String.raw`$p$-sous-groupe de Sylow`,
        statement: String.raw`Soient $G$ un groupe fini et $p$ un nombre premier ; on écrit $|G| = p^a m$ avec $p \nmid m$. Un **$p$-sous-groupe de Sylow** (ou $p$-Sylow) de $G$ est un sous-groupe d'ordre $p^a$. On note $n_p$ le nombre de $p$-Sylow de $G$.`,
      },
      {
        term: "Normalisateur",
        statement: String.raw`Le **normalisateur** d'un sous-groupe $H$ de $G$ est $N_G(H) = \{g \in G \mid gHg^{-1} = H\}$ : c'est le plus grand sous-groupe de $G$ dans lequel $H$ est distingué. Le nombre de conjugués de $H$ est $[G : N_G(H)]$.`,
      },
    ],
    theorems: [
      {
        name: "Premier théorème : existence",
        statement: String.raw`Si $|G| = p^a m$ avec $p \nmid m$, alors $G$ possède au moins un $p$-Sylow. En particulier (théorème de Cauchy), si $p$ divise $|G|$, $G$ contient un élément d'ordre $p$.`,
        proofIdea: String.raw`On plonge $G$ dans $\mathfrak{S}_n$ ($n = |G|$, théorème de Cayley), puis dans $GL_n(\mathbb{F}_p)$ par les matrices de permutation. Ce dernier a pour $p$-Sylow le groupe des matrices triangulaires supérieures à diagonale de $1$. Un lemme, prouvé en faisant agir $G$ par translation sur les classes à gauche, montre que si un groupe a un $p$-Sylow, tout sous-groupe en a un : c'est le cas de $G$. Pour Cauchy, un élément $g \neq e$ d'un $p$-Sylow, d'ordre $p^k$, donne $g^{p^{k-1}}$ d'ordre $p$.`,
      },
      {
        name: "Deuxième théorème : conjugaison",
        statement: String.raw`Tout $p$-sous-groupe de $G$ est contenu dans un $p$-Sylow, et les $p$-Sylow de $G$ sont deux à deux conjugués. En particulier, $n_p = 1$ si et seulement si l'unique $p$-Sylow est distingué dans $G$.`,
        proofIdea: String.raw`Soient $Q$ un $p$-sous-groupe et $S$ un $p$-Sylow. $Q$ agit par translation sur $G/S$, de cardinal $m$ non divisible par $p$. Les orbites non réduites à un point ont un cardinal divisible par $p$, donc il existe un point fixe $gS$ : $QgS = gS$, c'est-à-dire $Q \subset gSg^{-1}$.`,
      },
      {
        name: "Troisième théorème : dénombrement",
        statement: String.raw`$n_p \equiv 1 \pmod p$ et $n_p$ divise $m$. De plus, $n_p = [G : N_G(S)]$ pour tout $p$-Sylow $S$.`,
        proofIdea: String.raw`$G$ agit transitivement par conjugaison sur l'ensemble de ses $p$-Sylow, d'où $n_p = [G : N_G(S)]$, qui divise $[G : S] = m$. En restreignant l'action à $S$, le seul point fixe est $S$ (si $S$ normalise un $p$-Sylow $T$, $ST$ est un $p$-sous-groupe contenant $T$, donc $ST = T$ et $S = T$) ; les autres orbites ont un cardinal divisible par $p$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le groupe $\mathfrak{A}_4$, d'ordre $12 = 2^2 \times 3$.`,
        explanation: String.raw`$n_3 \in \{1, 4\}$ : les huit $3$-cycles engendrent quatre sous-groupes d'ordre $3$, donc $n_3 = 4$. $n_2 \in \{1, 3\}$ : le sous-groupe $V_4 = \{\mathrm{id}, (12)(34), (13)(24), (14)(23)\}$ est un $2$-Sylow distingué, donc $n_2 = 1$.`,
      },
      {
        statement: String.raw`Aucun groupe d'ordre $20$ n'est simple.`,
        explanation: String.raw`$20 = 2^2 \times 5$ : $n_5$ divise $4$ et $n_5 \equiv 1 \pmod 5$, donc $n_5 = 1$. Le $5$-Sylow est distingué, non trivial et distinct de $G$.`,
      },
      {
        statement: String.raw`Le groupe $\mathfrak{S}_4$, d'ordre $24 = 2^3 \times 3$.`,
        explanation: String.raw`Ses $2$-Sylow sont d'ordre $8$ : ce sont les trois groupes diédraux qui stabilisent chacun une partition de $\{1, 2, 3, 4\}$ en deux paires, donc $n_2 = 3$, qui vérifie bien $3 \equiv 1 \pmod 2$ et $3 \mid 3$.`,
      },
    ],
  },
};

export const SYLOW_THEOREMS_METHOD: HandwrittenSheet = {
  notion: "sylow-theorems",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un groupe d'ordre donné possède un sous-groupe distingué non trivial (donc n'est pas simple), voire déterminer sa structure, à l'aide des contraintes de Sylow sur les $n_p$.`,
    whenToUse: String.raw`On connaît seulement l'ordre de $G$, avec peu de facteurs premiers ; on demande si $G$ peut être simple, s'il est forcément abélien ou cyclique, ou combien il a d'éléments d'un ordre donné.`,
    steps: [
      {
        title: "Factoriser l'ordre",
        detail: String.raw`Écrire $|G| = p_1^{a_1} \cdots p_k^{a_k}$. Pour chaque $p = p_i$, noter $m = |G| / p^{a}$, la partie de l'ordre première à $p$.`,
      },
      {
        title: String.raw`Lister les valeurs possibles de chaque $n_p$`,
        detail: String.raw`Ce sont les diviseurs de $m$ congrus à $1$ modulo $p$. Si l'une des listes est réduite à $\{1\}$, le $p$-Sylow correspondant est distingué : c'est terminé.`,
      },
      {
        title: "Compter les éléments",
        detail: String.raw`Deux $p$-Sylow distincts **d'ordre $p$** se coupent trivialement (leur intersection est un sous-groupe d'ordre divisant $p$, distinct de chacun). Ils apportent donc $n_p (p - 1)$ éléments d'ordre $p$. Si les valeurs $n_p > 1$ conduisent ensemble à plus de $|G|$ éléments, l'un des $n_p$ vaut $1$.`,
      },
      {
        title: "Exploiter les sous-groupes distingués obtenus",
        detail: String.raw`Si $N$ est distingué et $H$ un sous-groupe, $NH$ est un sous-groupe d'ordre $|N||H| / |N \cap H|$. Si tous les Sylow sont distingués, $G$ est le produit direct de ses Sylow.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Écrire seulement « $n_p$ divise $|G|$ » : la vraie contrainte est que $n_p$ divise $m$, la partie de $|G|$ première à $p$.`,
      },
      {
        statement: String.raw`Compter les éléments comme si des Sylow d'ordre $p^2$ ou plus se coupaient toujours trivialement.`,
        counterexample: String.raw`Dans $\mathfrak{S}_4$, les trois $2$-Sylow, d'ordre $8$, contiennent tous le sous-groupe $V_4$.`,
      },
      {
        statement: String.raw`Croire que $n_p > 1$ pour tout $p$ prouve que $G$ est simple : cela montre seulement qu'aucun Sylow n'est distingué.`,
        counterexample: String.raw`Dans $\mathfrak{S}_4$, $n_2 = 3$ et $n_3 = 4$ : aucun Sylow n'est distingué, et pourtant $\mathfrak{A}_4$ est un sous-groupe distingué propre et non trivial.`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer qu'un groupe $G$ d'ordre $30$ n'est pas simple.`,
      solution: String.raw`$30 = 2 \times 3 \times 5$. On a $n_3 \mid 10$ et $n_3 \equiv 1 \pmod 3$, donc $n_3 \in \{1, 10\}$ ; $n_5 \mid 6$ et $n_5 \equiv 1 \pmod 5$, donc $n_5 \in \{1, 6\}$.

Supposons $n_3 = 10$ et $n_5 = 6$. Les $3$-Sylow, d'ordre premier, se coupent trivialement et fournissent $10 \times 2 = 20$ éléments d'ordre $3$ ; les $5$-Sylow en fournissent $6 \times 4 = 24$ d'ordre $5$. Cela fait $44 > 30$ éléments : impossible.

Donc $n_3 = 1$ ou $n_5 = 1$, et le Sylow correspondant est un sous-groupe distingué propre et non trivial : $G$ n'est pas simple. (En poursuivant, si $P_3$ est un $3$-Sylow et $P_5$ un $5$-Sylow, l'un étant distingué, $P_3 P_5$ est un sous-groupe d'ordre $15$, d'indice $2$, donc distingué.)`,
    },
  },
};

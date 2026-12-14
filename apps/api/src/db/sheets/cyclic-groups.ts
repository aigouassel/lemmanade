import type { HandwrittenSheet } from "./define.ts";

export const CYCLIC_GROUPS_COURSE: HandwrittenSheet = {
  notion: "cyclic-groups",
  kind: "course",
  content: {
    intro: String.raw`Un groupe cyclique est un groupe fini dont tous les éléments sont les puissances d'un seul d'entre eux. Ce sont les groupes les plus simples : il n'y en a qu'un par cardinal, à isomorphisme près, et l'on sait décrire entièrement ses générateurs et ses sous-groupes par l'arithmétique des entiers.`,
    definitions: [
      {
        term: "Groupe monogène, groupe cyclique",
        statement: String.raw`Un groupe $G$ est **monogène** s'il existe $g \in G$ tel que $G = \langle g \rangle = \{g^k \mid k \in \mathbb{Z}\}$ ; un tel $g$ est un **générateur** de $G$. Un groupe **cyclique** est un groupe monogène fini. Si $g$ est d'ordre $n$, alors $\langle g \rangle = \{e, g, g^2, \dots, g^{n-1}\}$ a exactement $n$ éléments : un groupe fini d'ordre $n$ est cyclique si et seulement s'il contient un élément d'ordre $n$. Un groupe monogène est abélien, puisque $g^k g^l = g^{k+l} = g^l g^k$.`,
      },
      {
        term: "Les groupes $\\mathbb{Z}$ et $\\mathbb{Z}/n\\mathbb{Z}$",
        statement: String.raw`$(\mathbb{Z}, +)$ est monogène infini, engendré par $1$ (ou par $-1$). Pour $n \ge 1$, $(\mathbb{Z}/n\mathbb{Z}, +)$ est cyclique d'ordre $n$, engendré par $\bar{1}$. En notation additive, la « puissance » $g^k$ s'écrit $kg$ : dans $\mathbb{Z}/n\mathbb{Z}$, $k \cdot \bar{1} = \bar{k}$.`,
      },
      {
        term: "Indicatrice d'Euler",
        statement: String.raw`Pour $n \ge 1$, $\varphi(n)$ est le nombre d'entiers $k \in \{1, \dots, n\}$ premiers avec $n$. Par exemple $\varphi(1) = 1$, $\varphi(12) = 4$ (les entiers $1, 5, 7, 11$), et $\varphi(p) = p - 1$ si $p$ est premier.`,
      },
    ],
    theorems: [
      {
        name: "Classification des groupes monogènes",
        statement: String.raw`Un groupe monogène infini est isomorphe à $(\mathbb{Z}, +)$. Un groupe cyclique d'ordre $n$ est isomorphe à $(\mathbb{Z}/n\mathbb{Z}, +)$. Deux groupes cycliques de même ordre sont donc isomorphes. Ici, « isomorphe » signifie qu'il existe une bijection $f$ d'un groupe sur l'autre qui respecte les lois, $f(xy) = f(x) f(y)$ : voir la fiche sur les morphismes de groupes.`,
        proofIdea: String.raw`Soit $G = \langle g \rangle$. L'application $k \mapsto g^k$ de $\mathbb{Z}$ dans $G$ est surjective et vérifie $g^{k+l} = g^k g^l$. Si $g$ est d'ordre infini, elle est injective : c'est un isomorphisme. Si $g$ est d'ordre $n$, alors $g^k = g^l$ si et seulement si $k \equiv l \pmod n$ : $\bar{k} \mapsto g^k$ est bien définie sur $\mathbb{Z}/n\mathbb{Z}$, bijective, et transforme l'addition des classes en le produit de $G$.`,
      },
      {
        name: "Ordre d'une puissance, générateurs",
        statement: String.raw`Soit $G = \langle g \rangle$ un groupe cyclique d'ordre $n$, et $k \in \mathbb{Z}$. L'ordre de $g^k$ est $\dfrac{n}{n \wedge k}$. En particulier, $g^k$ engendre $G$ si et seulement si $k \wedge n = 1$, et $G$ a exactement $\varphi(n)$ générateurs. Dans $\mathbb{Z}/n\mathbb{Z}$ : $\bar{k}$ est d'ordre $\frac{n}{n \wedge k}$, et il est générateur si et seulement si $k \wedge n = 1$.`,
        proofIdea: String.raw`Posons $d = n \wedge k$, $n = d n'$, $k = d k'$ avec $n' \wedge k' = 1$. Pour $m \in \mathbb{Z}$ : $(g^k)^m = e \iff n \mid km \iff n' \mid k' m \iff n' \mid m$, la dernière équivalence par le lemme de Gauss. L'ordre de $g^k$ est donc $n' = \frac{n}{d}$.`,
      },
      {
        name: "Sous-groupes d'un groupe cyclique",
        statement: String.raw`Tout sous-groupe d'un groupe monogène est monogène. Si $G = \langle g \rangle$ est cyclique d'ordre $n$, l'ordre de tout sous-groupe de $G$ divise $n$ et, pour chaque diviseur $d \ge 1$ de $n$, $G$ possède **un unique** sous-groupe d'ordre $d$ :
$$\langle g^{n/d} \rangle = \{x \in G \mid x^d = e\}.$$`,
        proofIdea: String.raw`Soit $H$ un sous-groupe de $G$ cyclique d'ordre $n$, et $m$ le plus petit entier $\ge 1$ tel que $g^m \in H$ (il existe car $g^n = e \in H$). Si $g^k \in H$, la division $k = mq + r$, $0 \le r < m$, donne $g^r = g^k (g^m)^{-q} \in H$, donc $r = 0$ : ainsi $H = \langle g^m \rangle$, et avec $k = n$, $m$ divise $n$. Alors $H$ est d'ordre $\frac{n}{m}$ : le seul sous-groupe d'ordre $d$ est obtenu pour $m = \frac{n}{d}$. Enfin $(g^k)^d = e \iff n \mid kd \iff \frac{n}{d} \mid k$. Dans le cas infini, le même argument de division s'applique.`,
      },
      {
        name: "Éléments d'ordre donné",
        statement: String.raw`Dans un groupe cyclique d'ordre $n$, pour chaque diviseur $d$ de $n$, il y a exactement $\varphi(d)$ éléments d'ordre $d$. En comptant tous les éléments selon leur ordre : $\displaystyle n = \sum_{d \mid n} \varphi(d)$.`,
        proofIdea: String.raw`Un élément d'ordre $d$ engendre un sous-groupe d'ordre $d$, donc l'unique sous-groupe d'ordre $d$, qui est cyclique : les éléments d'ordre $d$ sont ses générateurs, au nombre de $\varphi(d)$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Générateurs et sous-groupes de $\mathbb{Z}/12\mathbb{Z}$.`,
        explanation: String.raw`Les générateurs sont les $\bar{k}$ avec $k \wedge 12 = 1$ : $\bar{1}, \bar{5}, \bar{7}, \bar{11}$. Il y a un sous-groupe par diviseur de $12$ : $\langle \bar{0} \rangle$ (ordre $1$), $\langle \bar{6} \rangle$ (ordre $2$), $\langle \bar{4} \rangle = \{\bar{0}, \bar{4}, \bar{8}\}$ (ordre $3$), $\langle \bar{3} \rangle$ (ordre $4$), $\langle \bar{2} \rangle$ (ordre $6$) et $\mathbb{Z}/12\mathbb{Z}$. L'élément $\bar{8}$ est d'ordre $\frac{12}{12 \wedge 8} = 3$ : il engendre le même sous-groupe que $\bar{4}$.`,
      },
      {
        statement: String.raw`Le groupe $\mathbb{U}_n$ des racines $n$-ièmes de l'unité.`,
        explanation: String.raw`$\mathbb{U}_n = \{e^{2ik\pi/n} \mid 0 \le k \le n - 1\}$ est cyclique d'ordre $n$, engendré par $\omega = e^{2i\pi/n}$. Ses générateurs sont les $\omega^k$ avec $k \wedge n = 1$ (les racines primitives $n$-ièmes), et pour $d$ divisant $n$, son unique sous-groupe d'ordre $d$ est $\{z \mid z^d = 1\} = \mathbb{U}_d$.`,
      },
      {
        statement: String.raw`$(\mathbb{Z}/7\mathbb{Z})^\times$ est cyclique, $(\mathbb{Z}/8\mathbb{Z})^\times$ ne l'est pas.`,
        explanation: String.raw`Modulo $7$, les puissances de $3$ sont $3, 2, 6, 4, 5, 1$ : $\bar{3}$ est d'ordre $6$, donc engendre $(\mathbb{Z}/7\mathbb{Z})^\times$, qui a $6$ éléments. En revanche $(\mathbb{Z}/8\mathbb{Z})^\times = \{\bar{1}, \bar{3}, \bar{5}, \bar{7}\}$ est d'ordre $4$, et $3^2 = 9$, $5^2 = 25$, $7^2 = 49$ sont tous congrus à $1$ modulo $8$ : aucun élément n'est d'ordre $4$.`,
      },
    ],
  },
};

export const CYCLIC_GROUPS_METHOD: HandwrittenSheet = {
  notion: "cyclic-groups",
  kind: "method",
  content: {
    goal: String.raw`Décider si un groupe fini est cyclique et, quand il l'est, donner tous ses générateurs, l'ordre de chacun de ses éléments et la liste de ses sous-groupes.`,
    whenToUse: String.raw`On étudie un groupe fini explicite ($\mathbb{Z}/n\mathbb{Z}$, $\mathbb{U}_n$, $(\mathbb{Z}/n\mathbb{Z})^\times$, un groupe engendré par une matrice ou une permutation) et l'on demande s'il est cyclique, combien il a de générateurs, quels sont ses sous-groupes, ou combien d'éléments vérifient $x^d = e$.`,
    steps: [
      {
        title: "Calculer l'ordre du groupe",
        detail: String.raw`Noter $n = |G|$ et factoriser $n$ : ses diviseurs sont les ordres possibles des éléments (théorème de Lagrange, qui a sa propre fiche et que l'on admet ici : $x^n = e$ pour tout $x \in G$).`,
      },
      {
        title: "Chercher un élément d'ordre $n$",
        detail: String.raw`Essayer un candidat $g$ et calculer ses puissances. Inutile de les calculer toutes : puisque l'ordre de $g$ divise $n$, $g$ est d'ordre $n$ si et seulement si $g^{n/p} \neq e$ pour chaque diviseur premier $p$ de $n$. Si un candidat échoue, en essayer un autre.`,
      },
      {
        title: "Ou prouver qu'il n'en existe pas",
        detail: String.raw`Pour montrer que $G$ n'est pas cyclique : montrer que tous les éléments vérifient $x^m = e$ pour un même $m < n$, ou que l'équation $x^d = e$ a strictement plus de $d$ solutions pour un diviseur $d$ de $n$ (dans un groupe cyclique d'ordre $n$, elle en a exactement $d$), ou simplement que $G$ n'est pas abélien.`,
      },
      {
        title: "Tout lire sur les exposants",
        detail: String.raw`Une fois $G = \langle g \rangle$ établi, chaque élément s'écrit $g^k$ avec $0 \le k < n$, et son ordre est $\frac{n}{n \wedge k}$. Les générateurs sont les $g^k$ avec $k \wedge n = 1$ : il y en a $\varphi(n)$.`,
      },
      {
        title: "Lister les sous-groupes",
        detail: String.raw`Écrire les diviseurs $d$ de $n$ : à chacun correspond exactement un sous-groupe, $\langle g^{n/d} \rangle$, formé des $d$ éléments $g^{jn/d}$, $0 \le j < d$. Il n'y en a pas d'autre.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire qu'un groupe abélien fini est toujours cyclique.`,
        counterexample: String.raw`$(\mathbb{Z}/8\mathbb{Z})^\times = \{\bar{1}, \bar{3}, \bar{5}, \bar{7}\}$ est abélien d'ordre $4$, mais tous ses éléments vérifient $x^2 = \bar{1}$ : il n'a pas d'élément d'ordre $4$.`,
      },
      {
        statement: String.raw`Croire que $g^k$ est générateur quand $k$ est premier : la condition est que $k$ soit premier **avec** $n$.`,
        counterexample: String.raw`Dans un groupe cyclique $\langle g \rangle$ d'ordre $6$, $g^3$ est d'ordre $\frac{6}{6 \wedge 3} = 2$ bien que $3$ soit premier. Dans un groupe cyclique d'ordre $5$, $g^4$ est générateur bien que $4$ ne soit pas premier.`,
      },
      {
        statement: String.raw`Confondre l'ordre additif et l'ordre multiplicatif d'une classe modulo $n$.`,
        counterexample: String.raw`Dans $(\mathbb{Z}/7\mathbb{Z}, +)$, $\bar{2}$ est d'ordre $7$ : il faut l'ajouter sept fois à lui-même pour obtenir $\bar{0}$. Dans $(\mathbb{Z}/7\mathbb{Z})^\times$, le même $\bar{2}$ est d'ordre $3$, car $2^3 = 8 \equiv 1 \pmod 7$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer que le groupe $G = (\mathbb{Z}/13\mathbb{Z})^\times$ est cyclique. Donner tous ses générateurs, puis tous ses sous-groupes.`,
      solution: String.raw`**Ordre.** $13$ est premier, donc toutes les classes non nulles sont inversibles : $|G| = 12 = 2^2 \times 3$.

**Un générateur.** On essaie $\bar{2}$. Son ordre divise $12$ ; les diviseurs premiers de $12$ sont $2$ et $3$, donc il suffit de calculer $2^{12/2} = 2^6$ et $2^{12/3} = 2^4$ modulo $13$ :
$$2^4 = 16 \equiv 3, \qquad 2^6 = 2^4 \times 2^2 \equiv 3 \times 4 = 12 \equiv -1 \pmod{13}.$$
Aucun des deux ne vaut $1$ : $\bar{2}$ est d'ordre $12$, donc $G = \langle \bar{2} \rangle$ est cyclique.

**Générateurs.** Ce sont les $\bar{2}^k$ avec $k \wedge 12 = 1$, soit $k \in \{1, 5, 7, 11\}$ ; il y en a $\varphi(12) = 4$. Modulo $13$ : $2^5 = 32 \equiv 6$, $2^7 = 2^6 \times 2 \equiv -2 \equiv 11$, et $2^{11} = 2^{12} \times 2^{-1} \equiv 2^{-1} \equiv 7$ (car $2 \times 7 = 14 \equiv 1$). Les générateurs sont $\bar{2}, \bar{6}, \bar{7}, \bar{11}$.

**Sous-groupes.** Il y en a un par diviseur $d$ de $12$, engendré par $\bar{2}^{12/d}$ :

- $d = 1$ : $\{\bar{1}\}$ ;
- $d = 2$ : $\langle \bar{2}^6 \rangle = \{\bar{1}, \overline{12}\}$ ;
- $d = 3$ : $\langle \bar{2}^4 \rangle = \langle \bar{3} \rangle = \{\bar{1}, \bar{3}, \bar{9}\}$ ;
- $d = 4$ : $\langle \bar{2}^3 \rangle = \langle \bar{8} \rangle = \{\bar{1}, \bar{8}, \overline{12}, \bar{5}\}$ ;
- $d = 6$ : $\langle \bar{2}^2 \rangle = \langle \bar{4} \rangle = \{\bar{1}, \bar{4}, \bar{3}, \overline{12}, \bar{9}, \overline{10}\}$ ;
- $d = 12$ : $G$.

Contrôle : $3^3 = 27 \equiv 1$ et $8^2 = 64 \equiv 12 \equiv -1$, donc $8^4 \equiv 1 \pmod{13}$. Le compte des éléments selon leur ordre est le bon : $1$ d'ordre $1$, $1$ d'ordre $2$, $2$ d'ordre $3$, $2$ d'ordre $4$, $2$ d'ordre $6$ et $4$ d'ordre $12$, soit $1 + 1 + 2 + 2 + 2 + 4 = 12$ éléments.`,
    },
  },
};

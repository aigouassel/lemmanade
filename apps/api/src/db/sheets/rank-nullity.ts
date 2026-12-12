import type { HandwrittenSheet } from "./define.ts";

export const RANK_NULLITY_COURSE: HandwrittenSheet = {
  notion: "rank-nullity",
  kind: "course",
  content: {
    intro: String.raw`Le théorème du rang relie, pour une application linéaire dont la source est de dimension finie, la dimension du noyau et celle de l'image : ce que l'application « écrase » dans son noyau, elle le perd dans son image. C'est l'outil de base pour prouver une injectivité, une surjectivité ou une égalité de sous-espaces par un simple argument de dimension.`,
    definitions: [
      {
        term: "Noyau et image",
        statement: String.raw`Soient $E$, $F$ deux $K$-espaces vectoriels et $u \in \mathcal{L}(E, F)$. Le **noyau** de $u$ est $\ker u = \{x \in E \mid u(x) = 0\}$, sous-espace de $E$ ; l'**image** de $u$ est $\operatorname{Im} u = u(E)$, sous-espace de $F$. $u$ est injective si et seulement si $\ker u = \{0\}$, surjective si et seulement si $\operatorname{Im} u = F$.`,
      },
      {
        term: "Rang",
        statement: String.raw`Lorsque $\operatorname{Im} u$ est de dimension finie, le **rang** de $u$ est $\operatorname{rg} u = \dim \operatorname{Im} u$. Si $(e_1, \dots, e_n)$ est une base de $E$, alors $\operatorname{Im} u = \mathrm{Vect}\,(u(e_1), \dots, u(e_n))$, donc $\operatorname{rg} u \le n$. Le rang d'une matrice est celui de l'application linéaire canoniquement associée, c'est-à-dire la dimension de l'espace engendré par ses colonnes.`,
      },
    ],
    theorems: [
      {
        name: "Théorème du rang",
        statement: String.raw`Soient $E$ de dimension finie, $F$ quelconque et $u \in \mathcal{L}(E, F)$. Alors $\operatorname{Im} u$ est de dimension finie et
$$\dim E = \dim \ker u + \operatorname{rg} u.$$`,
        proofIdea: String.raw`Choisir un supplémentaire $S$ de $\ker u$ dans $E$. La restriction de $u$ à $S$ est injective, car $S \cap \ker u = \{0\}$, et a pour image $\operatorname{Im} u$, car tout $x \in E$ s'écrit $x = k + s$ avec $k \in \ker u$, $s \in S$, et $u(x) = u(s)$. C'est donc un isomorphisme de $S$ sur $\operatorname{Im} u$, d'où $\operatorname{rg} u = \dim S = \dim E - \dim \ker u$.`,
      },
      {
        name: "Forme matricielle",
        statement: String.raw`Pour $A \in \mathcal{M}_{n,p}(K)$, vue comme application $X \mapsto AX$ de $K^p$ dans $K^n$ : $p = \dim \ker A + \operatorname{rg} A$. Le nombre de **colonnes** est la dimension de la source.`,
      },
      {
        name: "Dimensions égales",
        statement: String.raw`Si $\dim E = \dim F < +\infty$ et $u \in \mathcal{L}(E, F)$, alors : $u$ injective $\iff$ $u$ surjective $\iff$ $u$ bijective. En particulier, une matrice carrée inversible à gauche est inversible.`,
        proofIdea: String.raw`$u$ est injective si et seulement si $\dim \ker u = 0$, c'est-à-dire, par le théorème du rang, si et seulement si $\operatorname{rg} u = \dim E = \dim F$, ce qui équivaut à $\operatorname{Im} u = F$ (un sous-espace de même dimension finie que $F$ est égal à $F$).`,
      },
      {
        name: "Conséquences sur les dimensions",
        statement: String.raw`Si $E$ et $F$ sont de dimension finie, $\operatorname{rg} u \le \min(\dim E, \dim F)$. Si $\dim E > \dim F$, $u$ n'est pas injective ; si $\dim E < \dim F$, $u$ n'est pas surjective.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$u : \mathbb{R}^3 \to \mathbb{R}^2$, $(x, y, z) \mapsto (x + y, y + z)$.`,
        explanation: String.raw`$u(1, 0, 0) = (1, 0)$ et $u(0, 0, 1) = (0, 1)$ : l'image contient une base de $\mathbb{R}^2$, donc $\operatorname{rg} u = 2$ et $u$ est surjective. Le théorème du rang donne $\dim \ker u = 3 - 2 = 1$ ; comme $(1, -1, 1) \in \ker u$, on a $\ker u = \mathrm{Vect}\,(1, -1, 1)$, sans résoudre de système.`,
      },
      {
        statement: String.raw`La dérivation $D : P \mapsto P'$ sur $\mathbb{R}_n[X]$, de dimension $n + 1$.`,
        explanation: String.raw`$\ker D$ est formé des polynômes constants : il est de dimension $1$. Donc $\operatorname{rg} D = n$, et comme $\operatorname{Im} D \subset \mathbb{R}_{n-1}[X]$, de dimension $n$, on obtient $\operatorname{Im} D = \mathbb{R}_{n-1}[X]$.`,
      },
      {
        statement: String.raw`La dérivation $D$ sur $\mathbb{R}[X]$, de dimension infinie.`,
        explanation: String.raw`$D$ est surjective (tout polynôme a une primitive polynomiale) mais pas injective ($D(1) = 0$). L'équivalence « injective $\iff$ surjective » est propre aux endomorphismes en dimension finie.`,
      },
    ],
  },
};

export const RANK_NULLITY_METHOD: HandwrittenSheet = {
  notion: "rank-nullity",
  kind: "method",
  content: {
    goal: String.raw`Déterminer le noyau et l'image d'une application linéaire en ne calculant que l'un des deux, ou prouver une injectivité, une surjectivité, une bijectivité par un argument de dimension.`,
    whenToUse: String.raw`On cherche $\ker u$ et $\operatorname{Im} u$ ; on veut montrer qu'une application linéaire entre espaces de même dimension finie est bijective ; on veut prouver l'égalité de deux sous-espaces dont l'un contient l'autre ; on étudie un endomorphisme vérifiant une relation comme $u^2 = 0$.`,
    steps: [
      {
        title: "Vérifier le cadre",
        detail: String.raw`$u$ doit être linéaire et sa **source** de dimension finie, connue. C'est la dimension de la source, et non celle de l'espace d'arrivée, qui apparaît dans la formule $\dim E = \dim \ker u + \operatorname{rg} u$.`,
      },
      {
        title: "Calculer le plus simple des deux",
        detail: String.raw`Le noyau s'obtient en résolvant $u(x) = 0$ ; l'image est engendrée par les images d'une base de $E$ : $\operatorname{Im} u = \mathrm{Vect}\,(u(e_1), \dots, u(e_n))$, et son rang est celui de cette famille. Selon l'application, l'un est souvent bien plus rapide que l'autre.`,
      },
      {
        title: "En déduire l'autre dimension",
        detail: String.raw`Le théorème du rang donne la dimension manquante. Pour l'injectivité : $\ker u = \{0\}$ ; pour la surjectivité : $\operatorname{rg} u = \dim F$.`,
      },
      {
        title: "Conclure par inclusion et dimension",
        detail: String.raw`Si l'on connaît $d = \dim \ker u$, une famille libre de $d$ vecteurs du noyau en est une base. De même, si $G \subset H$ et $\dim G = \dim H < +\infty$, alors $G = H$ : il suffit d'exhiber assez de vecteurs indépendants dans l'image.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que $\ker u$ et $\operatorname{Im} u$ sont supplémentaires pour un endomorphisme : le théorème du rang donne la somme des dimensions, pas la somme directe.`,
        counterexample: String.raw`$u(x, y) = (y, 0)$ sur $\mathbb{R}^2$ : $\ker u = \operatorname{Im} u = \mathrm{Vect}\,(1, 0)$.`,
      },
      {
        statement: String.raw`Utiliser « injective $\iff$ surjective » en dimension infinie, ou entre espaces de dimensions différentes.`,
        counterexample: String.raw`La dérivation sur $\mathbb{R}[X]$ est surjective sans être injective ; l'inclusion $\mathbb{R}^2 \to \mathbb{R}^3$, $(x, y) \mapsto (x, y, 0)$, est injective sans être surjective.`,
      },
      {
        statement: String.raw`Prendre la famille $(u(e_1), \dots, u(e_n))$ pour une base de l'image : elle engendre $\operatorname{Im} u$, mais n'est libre que si $u$ est injective.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soient $a_0, \dots, a_n$ des réels deux à deux distincts. Montrer que $\varphi : \mathbb{R}_n[X] \to \mathbb{R}^{n+1}$, $P \mapsto (P(a_0), \dots, P(a_n))$, est un isomorphisme.`,
      solution: String.raw`$\varphi$ est linéaire. Si $\varphi(P) = 0$, $P$ est un polynôme de degré au plus $n$ qui a $n + 1$ racines distinctes : $P = 0$. Donc $\ker \varphi = \{0\}$.

Par le théorème du rang, $\operatorname{rg} \varphi = \dim \mathbb{R}_n[X] - 0 = n + 1 = \dim \mathbb{R}^{n+1}$ : $\varphi$ est surjective, donc bijective.

Conséquence : pour toutes valeurs $b_0, \dots, b_n$, il existe un unique $P \in \mathbb{R}_n[X]$ tel que $P(a_i) = b_i$ pour tout $i$ (interpolation de Lagrange). L'existence est obtenue sans construire $P$.`,
    },
  },
};

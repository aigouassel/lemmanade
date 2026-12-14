import type { HandwrittenSheet } from "./define.ts";

export const SOLVABILITY_BY_RADICALS_COURSE: HandwrittenSheet = {
  notion: "solvability-by-radicals",
  kind: "course",
  content: {
    intro: String.raw`Un polynôme est résoluble par radicaux si ses racines s'écrivent à partir des coefficients avec les quatre opérations et des extractions de racines $n$-ièmes. Le théorème de Galois traduit cette question en une propriété du groupe de Galois, la résolubilité, et explique pourquoi il n'existe pas de formule générale à partir du degré $5$. Dans toute la fiche, les corps sont de caractéristique $0$.`,
    definitions: [
      {
        term: "Extension radicale",
        statement: String.raw`Une extension $M/K$ est **radicale** s'il existe une tour de corps
$$K = K_0 \subset K_1 \subset \dots \subset K_m = M$$
telle que, pour tout $i$, $K_{i+1} = K_i(\alpha_i)$ avec $\alpha_i^{n_i} \in K_i$ pour un entier $n_i \ge 1$. Chaque étage ajoute une racine $n_i$-ième d'un élément déjà construit.`,
      },
      {
        term: "Polynôme résoluble par radicaux",
        statement: String.raw`Un polynôme $P \in K[X]$ non constant est **résoluble par radicaux** sur $K$ si son corps de décomposition $L$ sur $K$ est **contenu** dans une extension radicale de $K$. On ne demande pas que $L$ soit lui-même une extension radicale de $K$.`,
      },
      {
        term: "Groupe de Galois d'un polynôme",
        statement: String.raw`Le **groupe de Galois** de $P \in K[X]$ sur $K$ est $\mathrm{Gal}(L/K)$, où $L$ est le corps de décomposition de $P$ sur $K$ (extension galoisienne, puisque la caractéristique est $0$). Il agit fidèlement sur l'ensemble des racines de $P$ : si $P$ a $n$ racines distinctes, il s'identifie à un sous-groupe de $\mathfrak{S}_n$. Si $P$ est irréductible, ce sous-groupe est transitif, et son ordre est divisible par $n = \deg P$.`,
      },
    ],
    theorems: [
      {
        name: "Extensions de Kummer",
        statement: String.raw`Soit $n \ge 1$ et $K$ un corps de caractéristique $0$ contenant une racine primitive $n$-ième de l'unité $\zeta$.

1. Si $a \in K^*$ et si $\alpha$ est une racine de $X^n - a$, alors $K(\alpha)/K$ est galoisienne, de groupe cyclique d'ordre divisant $n$.
2. Réciproquement, si $L/K$ est galoisienne de groupe cyclique d'ordre $n$, alors $L = K(\alpha)$ avec $\alpha^n \in K$.`,
        proofIdea: String.raw`1. Les racines de $X^n - a$ sont les $\zeta^k \alpha$, toutes dans $K(\alpha)$ : c'est un corps de décomposition. L'application $\sigma \mapsto \sigma(\alpha)/\alpha$ est un morphisme injectif de $\mathrm{Gal}(K(\alpha)/K)$ dans le groupe cyclique $\mu_n$ des racines $n$-ièmes de l'unité (c'est un morphisme car $\mu_n \subset K$ est fixé par le groupe).
2. Soit $\sigma$ un générateur du groupe. Par indépendance linéaire des automorphismes $\mathrm{id}, \sigma, \dots, \sigma^{n-1}$ (Dedekind), il existe $x \in L$ tel que la **résolvante de Lagrange** $\alpha = \sum_{k=0}^{n-1} \zeta^{-k} \sigma^k(x)$ soit non nulle. On a $\sigma(\alpha) = \zeta \alpha$, donc $\sigma(\alpha^n) = \alpha^n$ et $\alpha^n \in K$ ; les conjugués $\zeta^k \alpha$ de $\alpha$ sont $n$ éléments distincts, donc $[K(\alpha) : K] = n$ et $L = K(\alpha)$.`,
      },
      {
        name: "Théorème de Galois",
        statement: String.raw`Soit $K$ un corps de caractéristique $0$ et $P \in K[X]$ non constant. Alors $P$ est résoluble par radicaux sur $K$ si et seulement si son groupe de Galois sur $K$ est un groupe résoluble.`,
        proofIdea: String.raw`Sens direct : le corps de décomposition $L$ est dans une extension radicale $M$. Quitte à ajouter d'abord une racine primitive de l'unité $\zeta$ d'ordre assez grand, puis les conjugués des $\alpha_i$, on obtient une extension radicale $M'$ galoisienne sur $K$, avec une tour dont le premier étage $K(\zeta)/K$ est abélien et les suivants sont de Kummer, donc cycliques. Par la correspondance de Galois, $\mathrm{Gal}(M'/K)$ a une suite de sous-groupes, chacun distingué dans le précédent, à quotients abéliens : il est résoluble, et $\mathrm{Gal}(L/K)$, qui en est un quotient, aussi.

Réciproque : soit $G = \mathrm{Gal}(L/K)$ résoluble, $n = |G|$ et $\zeta$ une racine primitive $n$-ième de l'unité. Par restriction, $\mathrm{Gal}(L(\zeta)/K(\zeta))$ s'injecte dans $G$ : il est résoluble, donc possède une suite de sous-groupes à quotients cycliques d'ordres premiers divisant $n$. La correspondance de Galois en fait une tour d'extensions cycliques de degré premier $p$ au-dessus de corps contenant les racines $p$-ièmes de l'unité : par Kummer, chaque étage ajoute une racine $p$-ième. Comme $\zeta^n = 1$, l'extension $L(\zeta)/K$ est radicale et contient $L$.`,
      },
      {
        name: String.raw`Un critère pour avoir $\mathfrak{S}_p$`,
        statement: String.raw`Soit $p$ un nombre premier et $P \in \mathbb{Q}[X]$ irréductible de degré $p$, ayant exactement deux racines non réelles dans $\mathbb{C}$. Alors le groupe de Galois de $P$ sur $\mathbb{Q}$ est $\mathfrak{S}_p$ tout entier.`,
        proofIdea: String.raw`Le groupe $G \subset \mathfrak{S}_p$ a un ordre divisible par $p$, car $[\mathbb{Q}(\alpha) : \mathbb{Q}] = p$ pour une racine $\alpha$. Par le théorème de Cauchy, $G$ contient un élément d'ordre $p$, qui est un $p$-cycle dans $\mathfrak{S}_p$. La conjugaison complexe laisse stable le corps de décomposition, fixe les $p - 2$ racines réelles et échange les deux autres : c'est une transposition de $G$. Or, pour $p$ premier, un $p$-cycle et une transposition engendrent $\mathfrak{S}_p$ (une puissance du $p$-cycle envoie le premier élément de la transposition sur le second : on se ramène à $(1\ 2)$ et $(1\ 2\ \dots\ p)$).`,
      },
      {
        name: "Petits degrés et théorème d'Abel-Ruffini",
        statement: String.raw`Sur un corps de caractéristique $0$, tout polynôme de degré $\le 4$ est résoluble par radicaux. Pour tout $n \ge 5$, il existe un polynôme de $\mathbb{Q}[X]$ de degré $n$ qui n'est pas résoluble par radicaux sur $\mathbb{Q}$ : il n'y a donc pas de formule générale par radicaux pour l'équation de degré $n \ge 5$.`,
        proofIdea: String.raw`Le groupe de Galois d'un polynôme de degré $n \le 4$ est isomorphe à un sous-groupe de $\mathfrak{S}_4$, qui est résoluble ($\{\mathrm{id}\} \subset V_4 \subset \mathfrak{A}_4 \subset \mathfrak{S}_4$, à quotients abéliens), et un sous-groupe d'un groupe résoluble est résoluble. Pour $n \ge 5$ : $P = X^5 - 6X + 3$ a pour groupe de Galois $\mathfrak{S}_5$ par le critère précédent, et $\mathfrak{S}_5$ n'est pas résoluble car $\mathfrak{A}_5$ est simple non abélien ; le polynôme $X^{n-5} P$ a le même corps de décomposition que $P$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$X^5 - 6X + 3$ n'est pas résoluble par radicaux sur $\mathbb{Q}$.`,
        explanation: String.raw`Il est irréductible par le critère d'Eisenstein en $3$. Sa dérivée $5X^4 - 6$ a deux racines réelles, donc $P$ a au plus trois racines réelles (Rolle) ; et $P(-2) = -17$, $P(-1) = 8$, $P(1) = -2$, $P(2) = 23$ donnent trois changements de signe. Il a donc exactement trois racines réelles et deux racines non réelles : son groupe de Galois est $\mathfrak{S}_5$, non résoluble.`,
      },
      {
        statement: String.raw`Cas limite : $X^5 - 2$ est de degré $5$ et pourtant résoluble par radicaux sur $\mathbb{Q}$.`,
        explanation: String.raw`Avec $\zeta = e^{2i\pi/5}$, son corps de décomposition est $L = \mathbb{Q}(\zeta, \sqrt[5]{2})$, et la tour $\mathbb{Q} \subset \mathbb{Q}(\zeta) \subset L$ est radicale ($\zeta^5 = 1$, $(\sqrt[5]{2})^5 = 2$). Côté groupe : $[L : \mathbb{Q}] = 20$, car $[\mathbb{Q}(\zeta) : \mathbb{Q}] = 4$ et $[\mathbb{Q}(\sqrt[5]{2}) : \mathbb{Q}] = 5$ sont premiers entre eux, et $\mathrm{Gal}(L/\mathbb{Q})$ a un sous-groupe distingué cyclique d'ordre $5$, $\mathrm{Gal}(L/\mathbb{Q}(\zeta))$, de quotient $\mathrm{Gal}(\mathbb{Q}(\zeta)/\mathbb{Q}) \simeq (\mathbb{Z}/5\mathbb{Z})^*$ cyclique d'ordre $4$ : il est résoluble. C'est le groupe, et non le degré, qui décide.`,
      },
      {
        statement: String.raw`Cas limite : pour $X^3 - 3X + 1$, le corps de décomposition est contenu dans une extension radicale de $\mathbb{Q}$ sans en être une.`,
        explanation: String.raw`Ses racines sont $2\cos\frac{2\pi}{9}$, $2\cos\frac{4\pi}{9}$, $2\cos\frac{8\pi}{9}$ (car $(2\cos\theta)^3 - 3(2\cos\theta) = 2\cos 3\theta$), soit $\omega^k + \omega^{-k}$ avec $\omega = e^{2i\pi/9}$. Elles sont dans $\mathbb{Q}(\omega)$, radicale sur $\mathbb{Q}$ : $\mathbb{Q} \subset \mathbb{Q}(j) \subset \mathbb{Q}(\omega)$ avec $j^3 = 1$ et $\omega^3 = j$. Mais le corps de décomposition $L = \mathbb{Q}(2\cos\frac{2\pi}{9})$ est réel, galoisien de degré $3$ sur $\mathbb{Q}$. S'il était radical, il s'écrirait $\mathbb{Q}(\alpha)$ avec $\alpha^n \in \mathbb{Q}$ (pas de corps intermédiaire strict en degré $3$) ; les conjugués de $\alpha$, tous dans $L \subset \mathbb{R}$, seraient de la forme $\alpha u$ avec $u$ racine de l'unité réelle, donc $u = \pm 1$ : au plus deux conjugués, alors qu'il en faut trois. Les radicaux doivent sortir de $\mathbb{R}$ : c'est le « casus irreducibilis ».`,
      },
    ],
  },
};

export const SOLVABILITY_BY_RADICALS_METHOD: HandwrittenSheet = {
  notion: "solvability-by-radicals",
  kind: "method",
  content: {
    goal: String.raw`Décider si un polynôme de $\mathbb{Q}[X]$ est résoluble par radicaux : soit en exhibant une tour radicale qui contient ses racines, soit en montrant que son groupe de Galois n'est pas résoluble.`,
    whenToUse: String.raw`L'énoncé demande si les racines d'un polynôme « s'expriment par radicaux », ou demande le groupe de Galois d'un polynôme de degré $5$ (ou de degré premier $p \ge 5$) donné explicitement, souvent de la forme $X^p + aX + b$.`,
    steps: [
      {
        title: "Se ramener aux facteurs irréductibles",
        detail: String.raw`$P$ est résoluble par radicaux si et seulement si chacun de ses facteurs irréductibles l'est. Un facteur de degré $\le 4$ l'est toujours. Pour les autres, établir l'irréductibilité (critère d'Eisenstein, réduction modulo un nombre premier) : elle donne la transitivité du groupe de Galois $G$ et le fait que $\deg P$ divise $|G|$.`,
      },
      {
        title: "Chercher d'abord une tour radicale évidente",
        detail: String.raw`Un binôme $X^n - a$, un polynôme en $X^k$ dont le polynôme en $Y = X^k$ est de degré $\le 4$, un polynôme dont les racines sont des combinaisons de racines de l'unité : on écrit les racines et la tour $K_0 \subset K_1 \subset \dots$ explicitement, sans calculer de groupe.`,
      },
      {
        title: "Sinon, compter les racines réelles",
        detail: String.raw`Étudier les variations de $P$ (signe de $P'$, valeurs en quelques points, théorème des valeurs intermédiaires) pour obtenir le nombre **exact** de racines réelles. Les racines non réelles vont par paires conjuguées, et la conjugaison complexe définit un élément de $G$ dont on connaît le type cyclique.`,
      },
      {
        title: "Identifier le groupe ou une obstruction",
        detail: String.raw`Si $P$ est irréductible de degré premier $p$ avec exactement deux racines non réelles, alors $G = \mathfrak{S}_p$. À l'inverse, pour montrer que $G$ est résoluble, il suffit par exemple qu'il soit abélien, que ce soit un $p$-groupe, ou qu'il possède un sous-groupe distingué résoluble de quotient résoluble.`,
      },
      {
        title: "Conclure par le théorème de Galois",
        detail: String.raw`En caractéristique $0$ : $G$ résoluble équivaut à $P$ résoluble par radicaux. Rappeler pourquoi le groupe obtenu est résoluble ou non : $\mathfrak{S}_n$ et $\mathfrak{A}_n$ ne sont pas résolubles pour $n \ge 5$, car $\mathfrak{A}_n$ est simple non abélien.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire qu'un polynôme de degré $\ge 5$ n'est jamais résoluble par radicaux. Le théorème d'Abel-Ruffini dit qu'il n'y a pas de formule **générale**, pas que chaque polynôme échappe aux radicaux.`,
        counterexample: String.raw`$X^5 - 2$ a pour racines les $e^{2ik\pi/5} \sqrt[5]{2}$, $0 \le k \le 4$ ; son groupe de Galois sur $\mathbb{Q}$ est d'ordre $20$, résoluble.`,
      },
      {
        statement: String.raw`Appliquer le critère « $\mathfrak{S}_p$ » sans vérifier que le degré est premier, ou qu'il y a **exactement** deux racines non réelles.`,
        counterexample: String.raw`$X^4 - 2$ est irréductible sur $\mathbb{Q}$ et a exactement deux racines non réelles ($\pm i\sqrt[4]{2}$), mais son corps de décomposition $\mathbb{Q}(\sqrt[4]{2}, i)$ est de degré $8$ : son groupe de Galois est d'ordre $8$, ce n'est pas $\mathfrak{S}_4$. De même, $X^5 - 2$ est irréductible de degré premier, mais il a quatre racines non réelles et son groupe n'est pas $\mathfrak{S}_5$.`,
      },
      {
        statement: String.raw`Conclure à partir d'une seule racine quand le polynôme n'est pas irréductible : la définition porte sur **toutes** les racines.`,
        counterexample: String.raw`$(X - 1)(X^5 - 6X + 3)$ a la racine $1$, mais n'est pas résoluble par radicaux sur $\mathbb{Q}$ : son corps de décomposition est celui de $X^5 - 6X + 3$, de groupe $\mathfrak{S}_5$.`,
      },
      {
        statement: String.raw`Exiger que le corps de décomposition soit lui-même radical, ou que les radicaux soient réels quand les racines le sont.`,
        counterexample: String.raw`$X^3 - 3X + 1$ a trois racines réelles et est résoluble par radicaux, mais son corps de décomposition, réel et de degré $3$ sur $\mathbb{Q}$, n'est pas une extension radicale de $\mathbb{Q}$ : la tour passe par $\mathbb{Q}(j)$.`,
      },
    ],
    workedExample: {
      statement: String.raw`1. Montrer que $P = X^5 - 4X + 2$ n'est pas résoluble par radicaux sur $\mathbb{Q}$.
2. Le polynôme $Q = X^6 - 4X^3 + 2$ est-il résoluble par radicaux sur $\mathbb{Q}$ ?`,
      solution: String.raw`**1.** *Irréductibilité.* Le nombre premier $2$ divise $-4$ et $2$, ne divise pas le coefficient dominant $1$, et $4$ ne divise pas le terme constant $2$ : par le critère d'Eisenstein, $P$ est irréductible sur $\mathbb{Q}$. Ses cinq racines complexes sont donc simples, et son groupe de Galois $G$ est un sous-groupe transitif de $\mathfrak{S}_5$.

*Racines réelles.* $P' = 5X^4 - 4$ s'annule sur $\mathbb{R}$ en $\pm c$, avec $c = (4/5)^{1/4} \in \,]0, 1[$. Donc $P$ est strictement croissante sur $]-\infty, -c]$, strictement décroissante sur $[-c, c]$ et strictement croissante sur $[c, +\infty[$. Comme $0 \in [-c, c]$, $P(-c) > P(0) = 2 > 0$. Comme $P(c)$ est le minimum de $P$ sur $[-c, +\infty[$ et que $1$ est dans cet intervalle, $P(c) \le P(1) = -1 < 0$. Enfin $P(x) \to -\infty$ en $-\infty$ et $P(x) \to +\infty$ en $+\infty$. Par le théorème des valeurs intermédiaires et la stricte monotonie, $P$ a exactement une racine dans chacun des intervalles $]-\infty, -c[$, $]-c, c[$ et $]c, +\infty[$ : exactement trois racines réelles, donc exactement deux racines non réelles, conjuguées.

*Groupe de Galois.* Si $\alpha$ est une racine, $[\mathbb{Q}(\alpha) : \mathbb{Q}] = 5$ divise $|G|$ : par le théorème de Cauchy, $G$ contient un élément d'ordre $5$, c'est-à-dire un $5$-cycle. La conjugaison complexe, restreinte au corps de décomposition, fixe les trois racines réelles et échange les deux autres : c'est une transposition. Un $5$-cycle et une transposition engendrent $\mathfrak{S}_5$, donc $G = \mathfrak{S}_5$.

*Conclusion.* $\mathfrak{S}_5$ n'est pas résoluble : son groupe dérivé est $\mathfrak{A}_5$, qui est simple non abélien, donc égal à son propre groupe dérivé. Par le théorème de Galois, $P$ n'est pas résoluble par radicaux sur $\mathbb{Q}$.

**2.** Oui, et il suffit d'exhiber une tour. En posant $Y = X^3$, on a $Y^2 - 4Y + 2 = 0$, de discriminant $8$, soit $Y = 2 \pm \sqrt{2}$. Soit $\beta = \sqrt[3]{2 + \sqrt{2}}$ et $\gamma = \sqrt[3]{2 - \sqrt{2}}$ (racines cubiques réelles) et $j = e^{2i\pi/3}$. Les racines de $Q$ sont les six nombres $j^k \beta$ et $j^k \gamma$, $k \in \{0, 1, 2\}$. Elles appartiennent toutes au dernier corps de la tour
$$\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\sqrt{2}, j) \subset \mathbb{Q}(\sqrt{2}, j, \beta) \subset \mathbb{Q}(\sqrt{2}, j, \beta, \gamma),$$
qui est radicale : $(\sqrt{2})^2 = 2$, $j^3 = 1$, $\beta^3 = 2 + \sqrt{2}$ et $\gamma^3 = 2 - \sqrt{2}$ sont chacun dans le corps précédent. Le corps de décomposition de $Q$ est contenu dans cette extension radicale : $Q$ est résoluble par radicaux, bien que de degré $6$.`,
    },
  },
};

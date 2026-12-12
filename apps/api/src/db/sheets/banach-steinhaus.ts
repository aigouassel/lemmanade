import type { HandwrittenSheet } from "./define.ts";

export const BANACH_STEINHAUS_COURSE: HandwrittenSheet = {
  notion: "banach-steinhaus",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Banach-Steinhaus, ou principe de la borne uniforme, transforme une borne point par point en une borne uniforme pour une famille d'opérateurs continus sur un espace de Banach. Sa contraposée produit des objets « pathologiques », comme une fonction continue dont la série de Fourier diverge en un point.`,
    definitions: [
      {
        term: "Famille simplement bornée",
        statement: String.raw`Une famille $(T_i)_{i \in I}$ d'applications de $E$ dans un espace normé $F$ est **simplement bornée** si, pour tout $x \in E$, $\sup_{i \in I} \|T_i x\|_F < +\infty$.`,
      },
      {
        term: "Famille uniformément bornée",
        statement: String.raw`Une famille $(T_i)_{i \in I}$ de $\mathcal{L}_c(E, F)$ est **uniformément bornée** si $\sup_{i \in I} \|T_i\| < +\infty$, c'est-à-dire si elle est bornée sur la boule unité, uniformément en $i$ ; pour des applications linéaires, cela revient à l'équicontinuité.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Banach-Steinhaus",
        statement: String.raw`Soit $E$ un espace de **Banach**, $F$ un espace normé et $(T_i)_{i \in I}$ une famille de $\mathcal{L}_c(E, F)$. Si $\sup_{i} \|T_i x\| < +\infty$ pour tout $x \in E$, alors $\sup_{i} \|T_i\| < +\infty$.`,
        proofIdea: String.raw`Les ensembles $F_n = \{x \in E : \forall i,\ \|T_i x\| \le n\}$ sont fermés (intersections de fermés) et recouvrent $E$. Par le théorème de Baire, l'un d'eux contient une boule $B_f(x_0, r)$. Pour $\|z\| \le r$, $T_i z = T_i(x_0 + z) - T_i x_0$ est de norme au plus $2n$ ; donc $\|T_i\| \le \frac{2n}{r}$ pour tout $i$.`,
      },
      {
        name: "Contraposée : résonance",
        statement: String.raw`Si $E$ est un espace de Banach et $\sup_i \|T_i\| = +\infty$, alors l'ensemble des $x \in E$ tels que $\sup_i \|T_i x\| = +\infty$ est un $G_\delta$ dense de $E$ ; en particulier, il est non vide.`,
        proofIdea: String.raw`Cet ensemble est $\bigcap_n \{x : \sup_i \|T_i x\| > n\}$. Chacun de ces ouverts est dense : sinon son complémentaire, le fermé $F_n$ ci-dessus, contiendrait une boule, et l'argument précédent bornerait les $\|T_i\|$. On conclut par Baire.`,
      },
      {
        name: "Limite simple d'opérateurs",
        statement: String.raw`Soit $E$ un espace de Banach et $(T_n)$ une suite de $\mathcal{L}_c(E, F)$ telle que $T_n x$ converge pour tout $x$. Alors $T x = \lim_n T_n x$ définit $T \in \mathcal{L}_c(E, F)$, avec $\sup_n \|T_n\| < +\infty$ et $\|T\| \le \liminf_n \|T_n\|$.`,
        proofIdea: String.raw`Une suite convergente est bornée : la famille est simplement bornée. $T$ est linéaire comme limite simple d'applications linéaires, et $\|Tx\| = \lim_n \|T_n x\| \le \liminf_n \|T_n\|\,\|x\|$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La complétude est indispensable.`,
        explanation: String.raw`Sur $c_{00}$ (suites à support fini) muni de $\|\cdot\|_\infty$, $\varphi_n(x) = n\,x_n$ est continue de norme $n$. Pour chaque $x \in c_{00}$, $\varphi_n(x) = 0$ dès que $n$ dépasse le support : la famille est simplement bornée sans être uniformément bornée.`,
      },
      {
        statement: String.raw`La convergence simple n'entraîne pas la convergence en norme.`,
        explanation: String.raw`Dans $\ell^2$, la projection $P_n$ sur les $n$ premières coordonnées vérifie $P_n x \to x$ pour tout $x$, mais $\|I - P_n\| = 1$ pour tout $n$ (tester sur $e_{n}$, nul sur les $n$ premières coordonnées). Banach-Steinhaus donne une borne uniforme, pas une convergence uniforme.`,
      },
      {
        statement: "Séries de Fourier divergentes.",
        explanation: String.raw`Sur $C(\mathbb{T})$ muni de $\|\cdot\|_\infty$, la forme linéaire $f \mapsto S_N f(0)$ (somme partielle de Fourier en $0$) a pour norme la constante de Lebesgue $L_N = \frac{1}{2\pi}\int_{-\pi}^{\pi} |D_N|$, qui tend vers $+\infty$ (elle est équivalente à $\frac{4}{\pi^2}\ln N$). Par résonance, il existe une fonction continue dont la série de Fourier diverge en $0$.`,
      },
    ],
  },
};

export const BANACH_STEINHAUS_METHOD: HandwrittenSheet = {
  notion: "banach-steinhaus",
  kind: "method",
  content: {
    goal: String.raw`Utiliser le théorème de Banach-Steinhaus pour obtenir une borne uniforme à partir d'une hypothèse ponctuelle, ou, par contraposée, l'existence d'un vecteur pour lequel une suite d'opérateurs n'est pas bornée.`,
    whenToUse: String.raw`Une hypothèse du type « pour tout $x$, la suite $(T_n x)$ converge » ou « est bornée » sur un espace de Banach ; une question du type « existe-t-il $x$ tel que $T_n x$ diverge ? » ; une suite de formes linéaires définies par des sommes partielles.`,
    steps: [
      {
        title: "Vérifier le cadre",
        detail: String.raw`L'espace de départ doit être complet (Banach : $\ell^p$, $c_0$, $C(K)$, $L^p$…), et chaque $T_i$ linéaire et continu.`,
      },
      {
        title: "Calculer ou minorer les normes",
        detail: String.raw`Calculer $\|T_i\|$, ou au moins une minoration, en testant sur des vecteurs bien choisis (souvent le cas d'égalité d'une inégalité de Hölder ou triangulaire).`,
      },
      {
        title: "Conclure dans le bon sens",
        detail: String.raw`Si l'hypothèse est ponctuelle, Banach-Steinhaus donne $\sup_i \|T_i\| < +\infty$, que l'on traduit en une propriété concrète. Si au contraire $\sup_i \|T_i\| = +\infty$, la contraposée fournit un $x$ (et même un ensemble dense de tels $x$) avec $\sup_i \|T_i x\| = +\infty$.`,
      },
    ],
    pitfalls: [
      {
        statement: "Oublier la complétude de l'espace de départ.",
        counterexample: String.raw`Sur $c_{00}$ muni de $\|\cdot\|_\infty$, $\varphi_n(x) = n\,x_n$ est simplement bornée, avec $\|\varphi_n\| = n$.`,
      },
      {
        statement: "Conclure à la convergence en norme d'opérateur à partir de la convergence simple.",
        counterexample: String.raw`Dans $\ell^2$, $P_n \to I$ simplement mais $\|I - P_n\| = 1$.`,
      },
      {
        statement: "Croire que le théorème construit le vecteur « mauvais » : la contraposée en prouve l'existence, de façon non constructive.",
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(a_n)$ une suite réelle telle que la série $\sum a_n x_n$ converge pour toute suite $x \in c_0$ (suites de limite nulle). Montrer que $\sum |a_n| < +\infty$.`,
      solution: String.raw`$c_0$, muni de $\|\cdot\|_\infty$, est un espace de Banach. Pour $N \ge 0$, posons $\varphi_N(x) = \sum_{n=0}^{N} a_n x_n$, forme linéaire continue sur $c_0$.

**Norme de $\varphi_N$.** $|\varphi_N(x)| \le \big(\sum_{n \le N} |a_n|\big)\|x\|_\infty$. Pour $x = (\operatorname{signe}(a_0), \dots, \operatorname{signe}(a_N), 0, 0, \dots) \in c_0$, de norme au plus $1$, $\varphi_N(x) = \sum_{n \le N} |a_n|$. Donc $\|\varphi_N\| = \sum_{n \le N} |a_n|$.

**Banach-Steinhaus.** Pour tout $x \in c_0$, la suite $(\varphi_N(x))_N$ converge par hypothèse, donc elle est bornée. Le théorème donne $\sup_N \|\varphi_N\| < +\infty$, c'est-à-dire $\sup_N \sum_{n \le N} |a_n| < +\infty$ : la série $\sum |a_n|$ converge.`,
    },
  },
};

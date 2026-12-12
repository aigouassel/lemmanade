import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const RESIDUE_THEOREM_COURSE: HandwrittenSheet = {
  notion: "residue-theorem",
  kind: "course",
  content: {
    intro: r`L'intégrale d'une fonction holomorphe sur un lacet ne dépend que de ses singularités entourées, chacune par un seul nombre : son résidu. Le théorème des résidus ramène ainsi une intégrale à un calcul local, et sert à calculer intégrales réelles et sommes de séries.`,
    definitions: [
      {
        term: "Singularité isolée",
        statement: r`$a$ est une **singularité isolée** de $f$ si $f$ est holomorphe sur un disque épointé $D^*(a, \rho) = \{0 < |z - a| < \rho\}$. Sur ce disque épointé, $f$ a un développement en série de Laurent $f(z) = \sum_{n \in \mathbb{Z}} c_n (z - a)^n$. La singularité est un **pôle d'ordre** $m \ge 1$ si $c_{-m} \neq 0$ et $c_n = 0$ pour $n < -m$ ; elle est **essentielle** si $c_n \neq 0$ pour une infinité d'indices $n < 0$.`,
      },
      {
        term: "Résidu",
        statement: r`Le **résidu** de $f$ en la singularité isolée $a$ est le coefficient $\mathrm{Res}(f, a) = c_{-1}$ de son développement de Laurent. C'est aussi $\displaystyle\frac{1}{2i\pi}\int_{|z - a| = r} f(z)\,dz$ pour tout $0 < r < \rho$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème des résidus",
        statement: r`Soit $U$ un ouvert étoilé, $S$ une partie finie de $U$, $f$ holomorphe sur $U \setminus S$ et $\gamma$ un lacet de $U \setminus S$. Alors
$$\int_\gamma f(z)\,dz = 2i\pi \sum_{a \in S} \mathrm{Ind}_\gamma(a)\,\mathrm{Res}(f, a).$$`,
        proofIdea: r`Retrancher à $f$ la partie principale $P_a$ de son développement de Laurent en chaque $a \in S$ : $g = f - \sum_a P_a$ n'a plus que des singularités effaçables, et le théorème de Cauchy donne $\int_\gamma g = 0$. Dans $P_a$, les termes $(z - a)^{-k}$ avec $k \ge 2$ ont une primitive et s'intègrent en $0$ ; seul $c_{-1}(z - a)^{-1}$ contribue, pour $2i\pi\,\mathrm{Ind}_\gamma(a)\, c_{-1}$.`,
      },
      {
        name: "Résidu en un pôle simple",
        statement: r`Si $a$ est un pôle simple, $\mathrm{Res}(f, a) = \lim_{z \to a} (z - a) f(z)$. En particulier, si $f = g/h$ avec $g$, $h$ holomorphes près de $a$, $g(a) \neq 0$, $h(a) = 0$ et $h'(a) \neq 0$, alors $\mathrm{Res}(f, a) = \dfrac{g(a)}{h'(a)}$.`,
        proofIdea: r`$(z - a) f(z) = c_{-1} + c_0 (z - a) + \dots$ tend vers $c_{-1}$. Pour $g/h$ : $(z - a)\frac{g(z)}{h(z)} = g(z) \cdot \frac{z - a}{h(z) - h(a)} \to \frac{g(a)}{h'(a)}$.`,
      },
      {
        name: "Résidu en un pôle d'ordre $m$",
        statement: r`Si $a$ est un pôle d'ordre au plus $m$, alors
$$\mathrm{Res}(f, a) = \frac{1}{(m - 1)!}\lim_{z \to a} \frac{d^{m-1}}{dz^{m-1}}\Big[(z - a)^m f(z)\Big].$$`,
        proofIdea: r`$(z - a)^m f(z) = c_{-m} + \dots + c_{-1}(z - a)^{m-1} + \dots$ se prolonge en une fonction holomorphe en $a$ ; $c_{-1}$ est son coefficient de Taylor d'ordre $m - 1$.`,
      },
    ],
    examples: [
      {
        statement: r`$\mathrm{Res}\left(\dfrac{1}{z^2 + 1}, i\right)$.`,
        explanation: r`Pôle simple, avec $g = 1$ et $h(z) = z^2 + 1$ : le résidu vaut $\frac{1}{h'(i)} = \frac{1}{2i} = -\frac{i}{2}$.`,
      },
      {
        statement: r`$\mathrm{Res}\left(\dfrac{e^z}{z^3}, 0\right)$.`,
        explanation: r`$\frac{e^z}{z^3} = \frac{1}{z^3} + \frac{1}{z^2} + \frac{1}{2z} + \dots$ : le résidu est $\frac{1}{2}$, le coefficient de $z^2$ dans $e^z$.`,
      },
      {
        statement: r`$\mathrm{Res}\left(e^{1/z}, 0\right)$.`,
        explanation: r`$e^{1/z} = \sum_{n \ge 0} \frac{1}{n!\,z^n}$ : singularité essentielle, de résidu $1$. Aucune formule de pôle ne s'applique, il faut le développement de Laurent.`,
      },
      {
        statement: r`$\mathrm{Res}\left(\pi\cot(\pi z), n\right)$ pour $n \in \mathbb{Z}$.`,
        explanation: r`$\pi\cot(\pi z) = \frac{\pi\cos(\pi z)}{\sin(\pi z)}$ et $\sin(\pi z)$ a un zéro simple en $n$ : le résidu vaut $\frac{\pi\cos(\pi n)}{\pi\cos(\pi n)} = 1$. C'est la clé du calcul de sommes comme $\sum_{n \ge 1} \frac{1}{n^2}$ par les résidus.`,
      },
    ],
  },
};

export const RESIDUE_THEOREM_METHOD: HandwrittenSheet = {
  notion: "residue-theorem",
  kind: "method",
  content: {
    goal: r`Calculer une intégrale $\int_\gamma f(z)\,dz$ sur un lacet en sommant les résidus de $f$ aux singularités qu'il entoure.`,
    whenToUse: r`$f$ est holomorphe sauf en un nombre fini de points (une fraction rationnelle, un quotient de fonctions usuelles), et le lacet est un cercle ou un contour dont on sait calculer les indices. C'est aussi la première étape du calcul d'une intégrale réelle par les résidus.`,
    steps: [
      {
        title: "Lister les singularités",
        detail: r`Trouver les zéros du dénominateur (ou les points où $f$ n'est pas définie), et vérifier qu'aucun n'est sur le lacet.`,
      },
      {
        title: "Garder celles qui sont entourées",
        detail: r`Pour un cercle parcouru une fois dans le sens direct, ce sont celles qui sont dans le disque ouvert, avec l'indice $1$. Les autres ne comptent pas, quel que soit leur résidu.`,
      },
      {
        title: "Déterminer la nature de chaque singularité",
        detail: r`Ordre du zéro du dénominateur moins ordre du zéro du numérateur : c'est l'ordre du pôle (s'il est positif). Une exponentielle de $1/(z - a)$ signale une singularité essentielle.`,
      },
      {
        title: "Calculer les résidus",
        detail: r`Pôle simple : $\frac{g(a)}{h'(a)}$. Pôle d'ordre $m$ : dériver $m - 1$ fois $(z - a)^m f(z)$, ou poser $z = a + h$ et développer en série jusqu'au terme en $h^{-1}$, souvent plus rapide. Singularité essentielle : développement de Laurent.`,
      },
      {
        title: "Conclure",
        detail: r`$\int_\gamma f = 2i\pi \sum_a \mathrm{Ind}_\gamma(a)\,\mathrm{Res}(f, a)$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Appliquer la formule du pôle simple à un pôle multiple.`,
        counterexample: r`Pour $f(z) = \frac{1}{z^2(z - 1)}$, $\lim_{z \to 0} z f(z)$ n'existe pas : $0$ est un pôle double, et $\mathrm{Res}(f, 0) = \left(\frac{1}{z - 1}\right)'(0) = -1$.`,
      },
      {
        statement: r`Croire qu'un pôle a toujours un résidu non nul.`,
        counterexample: r`$\mathrm{Res}\left(\frac{1}{z^2}, 0\right) = 0$ : le coefficient de $z^{-1}$ est nul, et $\int_{|z| = 1} \frac{dz}{z^2} = 0$.`,
      },
      {
        statement: r`Compter le résidu d'une singularité extérieure au lacet.`,
      },
      {
        statement: r`Oublier le facteur $2i\pi$, ou l'indice quand le lacet tourne plusieurs fois ou dans le sens indirect.`,
      },
    ],
    workedExample: {
      statement: r`Calculer $\displaystyle\int_{|z| = 3} \frac{e^z}{(z - 1)^2(z + 2)}\,dz$, le cercle étant parcouru une fois dans le sens direct.`,
      solution: r`Les singularités sont $1$ (pôle double) et $-2$ (pôle simple), toutes deux dans le disque $|z| < 3$, d'indice $1$.

En $-2$ : $\mathrm{Res} = \lim_{z \to -2} \frac{e^z}{(z - 1)^2} = \frac{e^{-2}}{9}$.

En $1$ : $\mathrm{Res} = \frac{d}{dz}\left[\frac{e^z}{z + 2}\right]_{z = 1} = \left[\frac{e^z (z + 1)}{(z + 2)^2}\right]_{z = 1} = \frac{2e}{9}$.

D'où
$$\int_{|z| = 3} \frac{e^z}{(z - 1)^2(z + 2)}\,dz = 2i\pi \cdot \frac{2e + e^{-2}}{9}.$$`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const CAUCHY_INTEGRAL_FORMULA_COURSE: HandwrittenSheet = {
  notion: "cauchy-integral-formula",
  kind: "course",
  content: {
    intro: r`Les valeurs d'une fonction holomorphe à l'intérieur d'un disque sont entièrement déterminées par ses valeurs sur le cercle qui le borde. Cette formule fait d'une intégrale un outil de calcul, et donne d'un coup la régularité $C^\infty$ des fonctions holomorphes.`,
    definitions: [
      {
        term: "Lacet",
        statement: r`Un **chemin** est une application $\gamma : [\alpha, \beta] \to \mathbb{C}$ continue et $C^1$ par morceaux ; c'est un **lacet** si $\gamma(\alpha) = \gamma(\beta)$. On note $\gamma^*$ son image. Pour $f$ continue sur $\gamma^*$, $\displaystyle\int_\gamma f(z)\,dz = \int_\alpha^\beta f(\gamma(t))\,\gamma'(t)\,dt$. Sauf mention contraire, le cercle $|z - z_0| = r$ est parcouru une fois dans le sens direct : $\gamma(t) = z_0 + re^{it}$, $t \in [0, 2\pi]$.`,
      },
      {
        term: "Indice d'un point par rapport à un lacet",
        statement: r`Pour un lacet $\gamma$ et $a \notin \gamma^*$, $\displaystyle\mathrm{Ind}_\gamma(a) = \frac{1}{2i\pi}\int_\gamma \frac{dz}{z - a}$. C'est un entier, le nombre de tours que fait $\gamma$ autour de $a$. Pour le cercle $|z - z_0| = r$, il vaut $1$ si $|a - z_0| < r$ et $0$ si $|a - z_0| > r$.`,
      },
      {
        term: "Ouvert étoilé",
        statement: r`Un ouvert $U \subset \mathbb{C}$ est **étoilé** s'il existe $z_0 \in U$ tel que, pour tout $z \in U$, le segment $[z_0, z]$ soit contenu dans $U$. Un disque et un ouvert convexe sont étoilés.`,
      },
    ],
    theorems: [
      {
        name: "Formule de Cauchy dans un disque",
        statement: r`Soit $f$ holomorphe sur un ouvert $U$ contenant le disque fermé $\overline{D}(z_0, r)$. Pour tout $a$ tel que $|a - z_0| < r$ :
$$f(a) = \frac{1}{2i\pi}\int_{|z - z_0| = r} \frac{f(z)}{z - a}\,dz.$$`,
        proofIdea: r`La fonction $g(z) = \frac{f(z) - f(a)}{z - a}$, prolongée par $g(a) = f'(a)$, est continue sur $U$ et holomorphe sur $U \setminus \{a\}$. Le théorème de Cauchy, appliqué sur un disque ouvert un peu plus grand contenu dans $U$, donne $\int g = 0$ sur le cercle. Il reste $\int \frac{f(z)}{z - a}\,dz = f(a)\int \frac{dz}{z - a} = 2i\pi f(a)$, l'indice valant $1$.`,
      },
      {
        name: "Formule de Cauchy sur un ouvert étoilé",
        statement: r`Soit $f$ holomorphe sur un ouvert étoilé $U$, $\gamma$ un lacet de $U$ et $a \in U \setminus \gamma^*$. Alors
$$\mathrm{Ind}_\gamma(a)\, f(a) = \frac{1}{2i\pi}\int_\gamma \frac{f(z)}{z - a}\,dz.$$`,
        proofIdea: r`Même preuve : le théorème de Cauchy sur un ouvert étoilé s'applique encore à une fonction continue sur $U$ et holomorphe hors d'un point.`,
      },
      {
        name: "Formules de Cauchy pour les dérivées",
        statement: r`Sous les hypothèses de la formule dans un disque, $f$ est de classe $C^\infty$, ses dérivées sont holomorphes, et pour tout $n \in \mathbb{N}$ et $|a - z_0| < r$ :
$$f^{(n)}(a) = \frac{n!}{2i\pi}\int_{|z - z_0| = r} \frac{f(z)}{(z - a)^{n+1}}\,dz.$$`,
        proofIdea: r`Dériver $n$ fois sous le signe intégrale par rapport à $a$ : la dérivée $n$-ième de $\frac{1}{z - a}$ en $a$ vaut $\frac{n!}{(z - a)^{n+1}}$, et la domination est uniforme pour $a$ dans un disque plus petit.`,
      },
      {
        name: "Propriété de la moyenne",
        statement: r`Si $f$ est holomorphe sur un ouvert contenant $\overline{D}(z_0, r)$, alors $\displaystyle f(z_0) = \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{it})\,dt$.`,
        proofIdea: r`C'est la formule dans un disque en $a = z_0$, avec $z = z_0 + re^{it}$ et $dz = ire^{it}\,dt$.`,
      },
    ],
    examples: [
      {
        statement: r`$\displaystyle\int_{|z| = 2} \frac{e^z}{z - 1}\,dz$.`,
        explanation: r`$f = \exp$ est entière et $1$ est dans le disque $|z| < 2$ : l'intégrale vaut $2i\pi f(1) = 2i\pi e$.`,
      },
      {
        statement: r`$\displaystyle\int_{|z| = 1} \frac{\cos z}{z^3}\,dz$.`,
        explanation: r`Formule pour les dérivées avec $f = \cos$, $a = 0$ et $n = 2$ : l'intégrale vaut $\frac{2i\pi}{2!} f''(0) = i\pi \cdot (-\cos 0) = -i\pi$.`,
      },
      {
        statement: r`$\displaystyle\int_{|z| = 1} \frac{e^z}{z - 2}\,dz$.`,
        explanation: r`Le point $2$ est hors du disque : $z \mapsto \frac{e^z}{z - 2}$ est holomorphe sur le disque $|z| < 2$, qui contient le cercle, et le théorème de Cauchy donne $0$. La formule de Cauchy ne vaut que pour un point **intérieur** au lacet.`,
      },
    ],
  },
};

export const CAUCHY_INTEGRAL_FORMULA_METHOD: HandwrittenSheet = {
  notion: "cauchy-integral-formula",
  kind: "method",
  content: {
    goal: r`Calculer une intégrale $\displaystyle\int_\gamma \frac{f(z)}{(z - a)^{n+1}}\,dz$ sur un cercle (ou un lacet) à l'aide de la formule de Cauchy, sans paramétrer.`,
    whenToUse: r`L'intégrande est une fonction holomorphe divisée par une puissance de $(z - a)$, ou un quotient dont le dénominateur se factorise en de tels termes, et l'on intègre sur un cercle ou un lacet dont on connaît les indices.`,
    steps: [
      {
        title: "Repérer les points singuliers",
        detail: r`Lister les points où l'intégrande n'est pas holomorphe (zéros du dénominateur), et vérifier qu'aucun n'est sur le lacet : sinon l'intégrale n'a pas de sens telle quelle.`,
      },
      {
        title: "Situer chaque point par rapport au lacet",
        detail: r`Pour un cercle $|z - z_0| = r$ parcouru une fois dans le sens direct, un point $a$ compte si $|a - z_0| < r$ (indice $1$) et ne compte pas si $|a - z_0| > r$ (indice $0$). Un lacet qui fait $k$ tours multiplie le résultat par $k$.`,
      },
      {
        title: "Isoler la partie holomorphe",
        detail: r`S'il n'y a qu'un point intérieur $a$, écrire l'intégrande $\frac{f(z)}{(z - a)^{n+1}}$ où $f$ regroupe tout le reste et doit être holomorphe sur un disque ouvert contenant le lacet. S'il y en a plusieurs, décomposer en éléments simples ce qui ne dépend pas de la partie holomorphe, puis traiter chaque terme séparément.`,
      },
      {
        title: "Appliquer la formule",
        detail: r`$\displaystyle\int_\gamma \frac{f(z)}{(z - a)^{n+1}}\,dz = \frac{2i\pi}{n!}\,\mathrm{Ind}_\gamma(a)\, f^{(n)}(a)$. Pour $n = 0$, c'est $2i\pi\,\mathrm{Ind}_\gamma(a)\, f(a)$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier le facteur $\frac{1}{n!}$ dans la formule pour les dérivées.`,
        counterexample: r`$\displaystyle\int_{|z| = 1} \frac{e^z}{z^3}\,dz = \frac{2i\pi}{2!}\,e^0 = i\pi$, et non $2i\pi$.`,
      },
      {
        statement: r`Mettre dans $f$ un facteur qui a une singularité à l'intérieur du lacet.`,
        counterexample: r`Pour $\displaystyle\int_{|z| = 2} \frac{dz}{z(z - 1)}$, on ne peut pas prendre $f(z) = \frac{1}{z - 1}$ et $a = 0$ : $1$ est aussi dans le disque. La décomposition $\frac{1}{z(z - 1)} = \frac{1}{z - 1} - \frac{1}{z}$ donne $2i\pi - 2i\pi = 0$.`,
      },
      {
        statement: r`Appliquer la formule à un point extérieur au lacet : sa contribution est nulle, par le théorème de Cauchy.`,
      },
    ],
    workedExample: {
      statement: r`Calculer $\displaystyle\int_{|z| = 2} \frac{e^z}{z(z - 1)^2}\,dz$, le cercle étant parcouru une fois dans le sens direct.`,
      solution: r`Les points singuliers $0$ et $1$ sont tous deux dans le disque $|z| < 2$. On décompose la fraction rationnelle :
$$\frac{1}{z(z - 1)^2} = \frac{1}{z} - \frac{1}{z - 1} + \frac{1}{(z - 1)^2}$$
(au même dénominateur : $(z - 1)^2 - z(z - 1) + z = 1$). Avec $f = \exp$, entière, la formule de Cauchy donne terme à terme :
$$\int_{|z| = 2} \frac{e^z}{z(z - 1)^2}\,dz = 2i\pi\left(f(0) - f(1) + f'(1)\right) = 2i\pi\,(1 - e + e) = 2i\pi.$$`,
    },
  },
};

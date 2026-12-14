import type { HandwrittenSheet } from "./define.ts";

export const RADON_NIKODYM_COURSE: HandwrittenSheet = {
  notion: "radon-nikodym",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Radon-Nikodym dit quand une mesure $\nu$ s'obtient à partir d'une autre mesure $\mu$ en intégrant une fonction : pour des mesures $\sigma$-finies, exactement quand $\nu$ ne charge aucun ensemble $\mu$-négligeable. Il fournit les densités des lois de probabilité, l'espérance conditionnelle et la dualité des espaces $L^p$.`,
    definitions: [
      {
        term: "Mesure à densité",
        statement: String.raw`Soit $(X, \mathcal{A}, \mu)$ un espace mesuré et $f : X \to [0, +\infty]$ mesurable. La **mesure de densité $f$ par rapport à $\mu$**, notée $f \cdot \mu$, est la mesure
$$(f \cdot \mu)(A) = \int_A f \, \mathrm{d}\mu, \qquad A \in \mathcal{A}.$$
Si $\nu = f \cdot \mu$, on dit que $f$ est une **densité** (ou **dérivée de Radon-Nikodym**) de $\nu$ par rapport à $\mu$, et on note $f = \frac{\mathrm{d}\nu}{\mathrm{d}\mu}$.`,
      },
      {
        term: "Absolue continuité",
        statement: String.raw`Soit $\mu$ et $\nu$ deux mesures positives sur $(X, \mathcal{A})$. On dit que $\nu$ est **absolument continue** par rapport à $\mu$, et on note $\nu \ll \mu$, si pour tout $A \in \mathcal{A}$,
$$\mu(A) = 0 \implies \nu(A) = 0.$$
Une mesure à densité $f \cdot \mu$ est toujours absolument continue par rapport à $\mu$.`,
      },
      {
        term: "Mesures étrangères",
        statement: String.raw`Deux mesures positives $\mu$ et $\nu$ sur $(X, \mathcal{A})$ sont **étrangères** (ou mutuellement singulières), ce que l'on note $\nu \perp \mu$, s'il existe $N \in \mathcal{A}$ tel que
$$\mu(N) = 0 \quad \text{et} \quad \nu(X \setminus N) = 0.$$
Autrement dit, $\mu$ et $\nu$ sont portées par deux parties disjointes.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Radon-Nikodym",
        statement: String.raw`Soit $\mu$ et $\nu$ deux mesures positives **$\sigma$-finies** sur $(X, \mathcal{A})$ telles que $\nu \ll \mu$. Alors il existe une fonction mesurable $f : X \to [0, +\infty[$ telle que
$$\forall A \in \mathcal{A}, \qquad \nu(A) = \int_A f \, \mathrm{d}\mu.$$
Cette fonction est unique à égalité $\mu$-presque partout près.`,
        proofIdea: String.raw`Preuve de von Neumann, pour $\mu$ et $\nu$ finies (le cas $\sigma$-fini s'en déduit en recollant sur une partition dénombrable en parties de mesure finie). Sur l'espace de Hilbert $L^2(\mu + \nu)$, la forme linéaire $\varphi \mapsto \int \varphi \, \mathrm{d}\nu$ est continue (Cauchy-Schwarz et $\nu \le \mu + \nu$) : par le théorème de représentation de Riesz, il existe $g$ tel que $\int \varphi \, \mathrm{d}\nu = \int \varphi g \, \mathrm{d}(\mu + \nu)$, soit
$$\int \varphi (1 - g) \, \mathrm{d}\nu = \int \varphi g \, \mathrm{d}\mu.$$
En testant sur des indicatrices, $0 \le g \le 1$ presque partout, et $\mu(\{g = 1\}) = 0$, donc $\nu(\{g = 1\}) = 0$ par absolue continuité. On prend $\varphi = \mathbf{1}_A (1 + g + \dots + g^n)$ et on fait tendre $n$ vers l'infini par convergence monotone : $\nu(A) = \int_A \frac{g}{1 - g} \, \mathrm{d}\mu$. L'unicité vient de ce que $\int_A (f - f') \, \mathrm{d}\mu = 0$ pour tout $A$ tel que $\nu(A) < +\infty$ (ces parties recouvrent $X$ à une réunion dénombrable près) force $f = f'$ $\mu$-presque partout.`,
      },
      {
        name: "Décomposition de Lebesgue",
        statement: String.raw`Soit $\mu$ et $\nu$ deux mesures positives $\sigma$-finies sur $(X, \mathcal{A})$. Il existe un unique couple $(\nu_a, \nu_s)$ de mesures positives tel que
$$\nu = \nu_a + \nu_s, \qquad \nu_a \ll \mu, \qquad \nu_s \perp \mu.$$
La mesure $\nu_a$ est la **partie absolument continue** de $\nu$, elle a une densité par rapport à $\mu$ ; $\nu_s$ est sa **partie singulière**.`,
        proofIdea: String.raw`On reprend la fonction $g$ de la preuve précédente, sans supposer $\nu \ll \mu$. L'ensemble $N = \{g = 1\}$ vérifie toujours $\mu(N) = 0$. On pose $\nu_s(A) = \nu(A \cap N)$, portée par $N$ donc étrangère à $\mu$, et $\nu_a(A) = \nu(A \setminus N)$ ; le même passage à la limite donne $\nu_a(A) = \int_A \frac{g}{1 - g} \mathbf{1}_{X \setminus N} \, \mathrm{d}\mu$. Unicité : si $\nu_a + \nu_s = \nu_a' + \nu_s'$, on se place hors d'un ensemble $\mu$-négligeable qui porte $\nu_s$ et $\nu_s'$ ; les parties absolument continues ne le voient pas, donc $\nu_a = \nu_a'$, puis $\nu_s = \nu_s'$.`,
      },
      {
        name: "Intégrer contre une mesure à densité, règle de la chaîne",
        statement: String.raw`Soit $\nu = f \cdot \mu$ avec $f \ge 0$ mesurable. Pour toute fonction mesurable $h \ge 0$,
$$\int h \, \mathrm{d}\nu = \int h f \, \mathrm{d}\mu.$$
Une fonction mesurable $h$ est dans $L^1(\nu)$ si et seulement si $hf$ est dans $L^1(\mu)$, et la formule reste alors vraie. En conséquence, si $\nu \ll \mu \ll \lambda$ sont $\sigma$-finies,
$$\frac{\mathrm{d}\nu}{\mathrm{d}\lambda} = \frac{\mathrm{d}\nu}{\mathrm{d}\mu} \cdot \frac{\mathrm{d}\mu}{\mathrm{d}\lambda} \quad \lambda\text{-presque partout}.$$`,
        proofIdea: String.raw`La formule est la définition de $f \cdot \mu$ quand $h = \mathbf{1}_A$ ; elle passe aux fonctions étagées positives par linéarité, aux fonctions mesurables positives par convergence monotone, puis aux fonctions intégrables en séparant parties positive et négative. Pour la chaîne : $\nu(A) = \int \mathbf{1}_A \frac{\mathrm{d}\nu}{\mathrm{d}\mu} \, \mathrm{d}\mu = \int \mathbf{1}_A \frac{\mathrm{d}\nu}{\mathrm{d}\mu} \frac{\mathrm{d}\mu}{\mathrm{d}\lambda} \, \mathrm{d}\lambda$, et on conclut par unicité de la densité.`,
      },
      {
        name: String.raw`Caractérisation en $\varepsilon$, $\delta$`,
        statement: String.raw`Soit $\mu$ une mesure positive et $\nu$ une mesure positive **finie** sur $(X, \mathcal{A})$. Alors $\nu \ll \mu$ si et seulement si
$$\forall \varepsilon > 0, \ \exists \delta > 0, \ \forall A \in \mathcal{A}, \qquad \mu(A) < \delta \implies \nu(A) < \varepsilon.$$`,
        proofIdea: String.raw`Le sens réciproque est immédiat : si $\mu(A) = 0$, alors $\nu(A) < \varepsilon$ pour tout $\varepsilon$. Sens direct par l'absurde : il existerait $\varepsilon > 0$ et des $A_n$ avec $\mu(A_n) \le 2^{-n}$ et $\nu(A_n) \ge \varepsilon$. Soit $A = \bigcap_n \bigcup_{k \ge n} A_k$. Alors $\mu(A) \le \sum_{k \ge n} 2^{-k}$ pour tout $n$, donc $\mu(A) = 0$ ; et comme $\nu$ est finie, $\nu(A) = \lim_n \nu\big(\bigcup_{k \ge n} A_k\big) \ge \varepsilon$ : contradiction avec $\nu \ll \mu$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Sur $(\mathbb{N}, \mathcal{P}(\mathbb{N}))$ muni de la mesure de comptage $\mu$, toute mesure $\nu$ est absolument continue.`,
        explanation: String.raw`Le seul ensemble $\mu$-négligeable est $\emptyset$. Si de plus $\nu(\{n\}) < +\infty$ pour tout $n$ (c'est-à-dire si $\nu$ est $\sigma$-finie), la densité est $f(n) = \nu(\{n\})$ : par $\sigma$-additivité, $\nu(A) = \sum_{n \in A} \nu(\{n\}) = \int_A f \, \mathrm{d}\mu$.`,
      },
      {
        statement: String.raw`Sur $\mathbb{R}$, la mesure $\nu = \mathbf{1}_{[0, 1]} \cdot \lambda + \delta_0$ ($\lambda$ mesure de Lebesgue, $\delta_0$ masse de Dirac en $0$) n'est pas absolument continue par rapport à $\lambda$.`,
        explanation: String.raw`$\lambda(\{0\}) = 0$ mais $\nu(\{0\}) = 1$. Sa décomposition de Lebesgue est $\nu_a = \mathbf{1}_{[0, 1]} \cdot \lambda$ et $\nu_s = \delta_0$ : en effet $\delta_0 \perp \lambda$, avec $N = \{0\}$.`,
      },
      {
        statement: String.raw`L'hypothèse de $\sigma$-finitude est indispensable : sur $[0, 1]$ muni de sa tribu borélienne, la mesure de Lebesgue $\lambda$ est absolument continue par rapport à la mesure de comptage $\mu$, mais n'a pas de densité.`,
        explanation: String.raw`$\mu(A) = 0$ impose $A = \emptyset$, donc $\lambda \ll \mu$. Si l'on avait $\lambda = f \cdot \mu$, alors pour tout $x$, $0 = \lambda(\{x\}) = \int_{\{x\}} f \, \mathrm{d}\mu = f(x)$, donc $f = 0$ et $\lambda = 0$ : absurde. Le théorème ne s'applique pas car $\mu$ n'est pas $\sigma$-finie ($[0, 1]$ n'est pas dénombrable).`,
      },
      {
        statement: String.raw`Une mesure sans atome peut être étrangère à la mesure de Lebesgue : la mesure de Cantor.`,
        explanation: String.raw`La mesure de probabilité $\nu$ sur $[0, 1]$ dont la fonction de répartition est l'escalier de Cantor ne charge aucun point (sa fonction de répartition est continue), mais elle est portée par l'ensemble de Cantor $K$, qui vérifie $\lambda(K) = 0$. Donc $\nu \perp \lambda$ : dans sa décomposition de Lebesgue, $\nu_a = 0$.`,
      },
    ],
  },
};

export const RADON_NIKODYM_METHOD: HandwrittenSheet = {
  notion: "radon-nikodym",
  kind: "method",
  content: {
    goal: String.raw`Décider si une mesure $\nu$ est absolument continue par rapport à une mesure $\mu$, calculer sa densité $\frac{\mathrm{d}\nu}{\mathrm{d}\mu}$ ou sa décomposition de Lebesgue, et s'en servir pour ramener une intégrale contre $\nu$ à une intégrale contre $\mu$.`,
    whenToUse: String.raw`Deux mesures vivent sur le même espace mesurable et l'on veut les comparer ; on demande si une loi « a une densité » ; il faut prouver l'existence d'une fonction $f$ vérifiant $\nu(A) = \int_A f \, \mathrm{d}\mu$ pour tout $A$ sans pouvoir l'écrire (espérance conditionnelle, dual de $L^p$).`,
    steps: [
      {
        title: "Poser le cadre",
        detail: String.raw`Vérifier que $\mu$ et $\nu$ sont définies sur la **même tribu** et qu'elles sont **$\sigma$-finies** (une mesure finie, la mesure de Lebesgue, la mesure de comptage sur un ensemble dénombrable le sont).`,
      },
      {
        title: "Tester l'absolue continuité",
        detail: String.raw`Prendre $A$ quelconque avec $\mu(A) = 0$ et montrer $\nu(A) = 0$. Pour réfuter, exhiber un seul ensemble $\mu$-négligeable chargé par $\nu$ : un atome de $\nu$ quand $\mu$ est la mesure de Lebesgue, une courbe dans $\mathbb{R}^2$, l'ensemble de Cantor.`,
      },
      {
        title: "Calculer la densité",
        detail: String.raw`Le théorème donne l'existence, pas la formule. Proposer un candidat $f$ (dériver $t \mapsto \nu(]-\infty, t])$ sur $\mathbb{R}$, poser $f(x) = \frac{\nu(\{x\})}{\mu(\{x\})}$ dans le cas discret, utiliser un changement de variable pour une mesure image), puis vérifier $\nu(A) = \int_A f \, \mathrm{d}\mu$ sur une classe d'ensembles stable par intersection finie qui engendre la tribu (les intervalles), et conclure par le lemme d'unicité des mesures.`,
      },
      {
        title: "Sinon, décomposer",
        detail: String.raw`Si $\nu$ n'est pas absolument continue, chercher un ensemble $N$ avec $\mu(N) = 0$ qui porte la partie singulière : $\nu_s = \nu(\, \cdot \cap N)$ et $\nu_a = \nu(\, \cdot \setminus N)$. Vérifier que $\nu_a \ll \mu$ ; l'unicité de la décomposition garantit que c'est la bonne.`,
      },
      {
        title: "Exploiter la densité",
        detail: String.raw`Remplacer $\int h \, \mathrm{d}\nu$ par $\int h f \, \mathrm{d}\mu$ ; composer les densités par la règle de la chaîne ; identifier deux fonctions en montrant qu'elles sont densités de la même mesure (unicité $\mu$-presque partout).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Appliquer le théorème sans la $\sigma$-finitude.`,
        counterexample: String.raw`Sur $[0, 1]$, la mesure de Lebesgue est absolument continue par rapport à la mesure de comptage (seul $\emptyset$ est négligeable), mais une densité $f$ vérifierait $f(x) = \lambda(\{x\}) = 0$ pour tout $x$.`,
      },
      {
        statement: String.raw`Croire qu'une mesure sans atome est absolument continue par rapport à la mesure de Lebesgue.`,
        counterexample: String.raw`Dans $\mathbb{R}^2$, la mesure $\nu(A) = \lambda_1(\{x \in [0, 1] : (x, 0) \in A\})$ (longueur portée par le segment $S = [0, 1] \times \{0\}$) ne charge aucun point, mais $\lambda_2(S) = 0$ et $\nu(\mathbb{R}^2 \setminus S) = 0$ : $\nu \perp \lambda_2$.`,
      },
      {
        statement: String.raw`Croire que la relation $\ll$ est symétrique.`,
        counterexample: String.raw`$\nu = \mathbf{1}_{[0, 1]} \cdot \lambda$ vérifie $\nu \ll \lambda$, mais $\lambda([2, 3]) = 1$ alors que $\nu([2, 3]) = 0$ : $\lambda$ n'est pas absolument continue par rapport à $\nu$. Si $\nu = f \cdot \mu$, on a $\mu \ll \nu$ si et seulement si $f > 0$ $\mu$-presque partout.`,
      },
      {
        statement: String.raw`Parler de « la » valeur de la densité en un point : elle n'est définie qu'à un ensemble $\mu$-négligeable près.`,
        counterexample: String.raw`$\mathbf{1}_{[0, 1]}$ et $\mathbf{1}_{]0, 1[}$ sont deux densités de la loi uniforme sur $[0, 1]$ par rapport à la mesure de Lebesgue.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $[0, 1]$ muni de sa tribu borélienne et de la mesure de Lebesgue $\lambda$, on note $\nu$ la mesure image de $\lambda$ par $\varphi : x \mapsto x^2$, c'est-à-dire $\nu(A) = \lambda(\varphi^{-1}(A))$.

1. Montrer que $\nu \ll \lambda$ et calculer $\frac{\mathrm{d}\nu}{\mathrm{d}\lambda}$.
2. Montrer que $\lambda \ll \nu$ et calculer $\frac{\mathrm{d}\lambda}{\mathrm{d}\nu}$.
3. On pose $\rho = \nu + \delta_1$. Donner la décomposition de Lebesgue de $\rho$ par rapport à $\lambda$, puis une densité de $\lambda$ par rapport à $\rho$.`,
      solution: String.raw`Toutes les mesures en jeu sont finies, donc $\sigma$-finies.

**1.** Pour $t \in [0, 1]$,
$$\nu([0, t]) = \lambda(\{x \in [0, 1] : x^2 \le t\}) = \lambda([0, \sqrt{t}]) = \sqrt{t}.$$
En dérivant, on propose $f(t) = \frac{1}{2\sqrt{t}}$ pour $t \in \,]0, 1]$ et $f(0) = 0$. C'est une fonction mesurable positive, et par convergence monotone
$$\int_{[0, t]} f \, \mathrm{d}\lambda = \lim_{\varepsilon \to 0^+} \int_\varepsilon^t \frac{\mathrm{d}s}{2\sqrt{s}} = \lim_{\varepsilon \to 0^+} \big(\sqrt{t} - \sqrt{\varepsilon}\big) = \sqrt{t}.$$
Les mesures finies $\nu$ et $f \cdot \lambda$ coïncident donc sur la classe des intervalles $[0, t]$, $t \in [0, 1]$, qui est stable par intersection finie, contient $[0, 1]$ et engendre la tribu borélienne de $[0, 1]$. Par le lemme d'unicité des mesures, $\nu = f \cdot \lambda$. Donc $\nu \ll \lambda$ et $\frac{\mathrm{d}\nu}{\mathrm{d}\lambda}(t) = \frac{1}{2\sqrt{t}}$ pour $\lambda$-presque tout $t$.

Vérification : $\int t \, \mathrm{d}\nu(t) = \int_0^1 x^2 \, \mathrm{d}x = \frac{1}{3}$ par transfert, et $\int_0^1 t \cdot \frac{1}{2\sqrt{t}} \, \mathrm{d}t = \frac{1}{2} \int_0^1 \sqrt{t} \, \mathrm{d}t = \frac{1}{2} \cdot \frac{2}{3} = \frac{1}{3}$.

**2.** Soit $A$ borélien avec $\nu(A) = 0$ : $\int_A f \, \mathrm{d}\lambda = 0$, donc $f \mathbf{1}_A = 0$ $\lambda$-presque partout. Comme $f > 0$ sur $]0, 1]$, on obtient $\lambda(A) = 0$ : $\lambda \ll \nu$. Posons $g(t) = 2\sqrt{t}$. Par la formule d'intégration contre une mesure à densité,
$$\int_A g \, \mathrm{d}\nu = \int_A g f \, \mathrm{d}\lambda = \int_A \mathbf{1}_{]0, 1]} \, \mathrm{d}\lambda = \lambda(A),$$
car $g f = 1$ sur $]0, 1]$ et $\lambda(\{0\}) = 0$. Donc $\frac{\mathrm{d}\lambda}{\mathrm{d}\nu}(t) = 2\sqrt{t}$ $\nu$-presque partout.

**3.** $\rho$ n'est pas absolument continue par rapport à $\lambda$ : $\lambda(\{1\}) = 0$ et $\rho(\{1\}) = \nu(\{1\}) + 1 = 1$. On a $\nu \ll \lambda$ par la question 1, et $\delta_1 \perp \lambda$ avec $N = \{1\}$ : $\lambda(N) = 0$ et $\delta_1([0, 1[) = 0$. Par unicité, la décomposition de Lebesgue de $\rho$ est
$$\rho_a = \nu = \frac{1}{2\sqrt{t}} \cdot \lambda, \qquad \rho_s = \delta_1.$$

Dans l'autre sens, si $\rho(A) = 0$ alors $\nu(A) = 0$, donc $\lambda(A) = 0$ par la question 2 : $\lambda \ll \rho$. Une densité doit s'annuler sur l'atome $1$, que $\lambda$ ne charge pas : posons $k = g \, \mathbf{1}_{[0, 1[}$. Pour tout borélien $A$,
$$\int_A k \, \mathrm{d}\rho = \int_A k \, \mathrm{d}\nu + k(1) \, \delta_1(A) = \int_{A \cap [0, 1[} g \, \mathrm{d}\nu + 0 = \lambda(A \cap [0, 1[) = \lambda(A).$$
Donc $\frac{\mathrm{d}\lambda}{\mathrm{d}\rho}(t) = 2\sqrt{t} \, \mathbf{1}_{[0, 1[}(t)$. La fonction $g$ seule ne convient pas : elle donnerait à $\{1\}$ la masse $g(1) = 2$ au lieu de $\lambda(\{1\}) = 0$.`,
    },
  },
};

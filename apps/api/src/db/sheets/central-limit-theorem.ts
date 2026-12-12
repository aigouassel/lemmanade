import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const CENTRAL_LIMIT_THEOREM_COURSE: HandwrittenSheet = {
  notion: "central-limit-theorem",
  kind: "course",
  content: {
    intro: r`La loi des grands nombres dit que la moyenne empirique tend vers l'espérance ; le théorème central limite dit à quelle vitesse, et avec quelle loi : les fluctuations sont d'ordre $\frac{1}{\sqrt{n}}$ et, renormalisées, approximativement gaussiennes, quelle que soit la loi de départ pourvu qu'elle ait une variance finie.`,
    definitions: [
      {
        term: "Loi normale centrée réduite",
        statement: r`C'est la loi $\mathcal{N}(0, 1)$ de densité $\varphi(x) = \frac{1}{\sqrt{2\pi}}e^{-x^2/2}$ ; on note $\Phi(x) = \int_{-\infty}^x \varphi(t)\,dt$ sa fonction de répartition. Valeurs utiles : $\Phi(1{,}96) \approx 0{,}975$ et $2\Phi(2) - 1 \approx 0{,}954$.`,
      },
      {
        term: "Convergence en loi",
        statement: r`Une suite $(Z_n)$ de variables aléatoires réelles **converge en loi** vers $Z$ si $E[h(Z_n)] \to E[h(Z)]$ pour toute fonction $h$ continue bornée ; de façon équivalente, si $F_{Z_n}(x) \to F_Z(x)$ en tout point $x$ où $F_Z$ est continue.`,
      },
    ],
    theorems: [
      {
        name: "Théorème central limite (Lindeberg-Lévy)",
        statement: r`Soit $(X_n)_{n \geq 1}$ une suite de variables aléatoires indépendantes et de même loi, de carré intégrable, d'espérance $m$ et de variance $\sigma^2 > 0$. On note $S_n = X_1 + \dots + X_n$ et $\overline{X}_n = \frac{S_n}{n}$. Alors

$$Z_n = \frac{S_n - nm}{\sigma\sqrt{n}} = \sqrt{n}\,\frac{\overline{X}_n - m}{\sigma} \xrightarrow{\ \text{loi}\ } \mathcal{N}(0, 1).$$

Autrement dit, pour tous $a < b$, $P(a \leq Z_n \leq b) \to \Phi(b) - \Phi(a)$ ; et même $\sup_{x \in \mathbb{R}} |P(Z_n \leq x) - \Phi(x)| \to 0$.`,
        proofIdea: r`Par les fonctions caractéristiques. Avec $Y_k = \frac{X_k - m}{\sigma}$, centrée réduite, $\phi_Y(t) = 1 - \frac{t^2}{2} + o(t^2)$ (Taylor, car $Y$ a un moment d'ordre $2$). Par indépendance, $\phi_{Z_n}(t) = \phi_Y\left(\frac{t}{\sqrt{n}}\right)^n = \left(1 - \frac{t^2}{2n} + o\left(\frac{1}{n}\right)\right)^n \to e^{-t^2/2}$, qui est la fonction caractéristique de $\mathcal{N}(0, 1)$. Le théorème de continuité de Lévy conclut. La convergence uniforme vient de la continuité de $\Phi$ (théorème de Pólya).`,
      },
      {
        name: "Théorème de Moivre-Laplace",
        statement: r`Si $S_n$ suit la loi binomiale $\mathcal{B}(n, p)$, $0 < p < 1$, alors $\frac{S_n - np}{\sqrt{np(1 - p)}}$ converge en loi vers $\mathcal{N}(0, 1)$.`,
        proofIdea: r`$S_n$ a la loi d'une somme de $n$ variables de Bernoulli indépendantes de paramètre $p$, d'espérance $p$ et de variance $p(1 - p)$ : c'est un cas particulier du théorème central limite.`,
      },
      {
        name: "Inégalité de Berry-Esseen",
        statement: r`Si de plus $\rho = E[|X_1 - m|^3] < +\infty$, alors pour tout $n$ : $\sup_x |P(Z_n \leq x) - \Phi(x)| \leq \frac{C\rho}{\sigma^3\sqrt{n}}$, où $C$ est une constante universelle (on sait que $C < 0{,}48$).`,
      },
      {
        name: "Intervalle de confiance asymptotique",
        statement: r`Sous les hypothèses du théorème, $P\left(\overline{X}_n - \frac{1{,}96\,\sigma}{\sqrt{n}} \leq m \leq \overline{X}_n + \frac{1{,}96\,\sigma}{\sqrt{n}}\right) \to 2\Phi(1{,}96) - 1 \approx 0{,}95$. Le résultat subsiste si l'on remplace $\sigma$ par un estimateur qui converge en probabilité vers $\sigma$ (lemme de Slutsky).`,
      },
    ],
    examples: [
      {
        statement: r`Une limite classique : $e^{-n}\sum_{k=0}^n \frac{n^k}{k!} \to \frac{1}{2}$.`,
        explanation: r`Si les $X_k$ sont indépendantes de loi de Poisson de paramètre $1$, $S_n$ suit la loi de Poisson de paramètre $n$, et la somme vaut $P(S_n \leq n) = P(Z_n \leq 0) \to \Phi(0) = \frac{1}{2}$.`,
      },
      {
        statement: r`L'hypothèse de variance finie est indispensable.`,
        explanation: r`Si les $X_k$ suivent la loi de Cauchy, $\overline{X}_n$ suit encore la loi de Cauchy pour tout $n$ : aucune renormalisation en $\sqrt{n}$ ne la rend gaussienne.`,
      },
      {
        statement: r`Le théorème donne une convergence en loi, pas en probabilité.`,
        explanation: r`La suite $(Z_n)$ ne converge pas en probabilité : $Z_{2n} - \frac{Z_n}{\sqrt{2}}$ est, au facteur $\frac{1}{\sqrt{2}}$ près, la somme renormalisée des variables $X_{n+1}, \dots, X_{2n}$, indépendante de $Z_n$ : elle converge en loi vers $\mathcal{N}\left(0, \frac{1}{2}\right)$. Si $Z_n$ convergeait en probabilité vers une variable $Z$, nécessairement de loi $\mathcal{N}(0, 1)$, cette différence convergerait en probabilité vers $\left(1 - \frac{1}{\sqrt{2}}\right)Z$, de loi $\mathcal{N}\left(0, \left(1 - \frac{1}{\sqrt{2}}\right)^2\right)$ : les deux lois limites diffèrent.`,
      },
    ],
  },
};

export const CENTRAL_LIMIT_THEOREM_METHOD: HandwrittenSheet = {
  notion: "central-limit-theorem",
  kind: "method",
  content: {
    goal: r`Approcher une probabilité portant sur une somme ou une moyenne de nombreuses variables indépendantes de même loi, ou dimensionner un échantillon pour atteindre une précision donnée.`,
    whenToUse: r`On demande une valeur approchée de $P(a \leq S_n \leq b)$ pour $n$ grand (nombre de piles, somme de lancers de dés, total d'un grand nombre de petites erreurs), un intervalle de confiance pour une moyenne ou une proportion, ou le nombre d'observations nécessaires.`,
    steps: [
      {
        title: "Vérifier les hypothèses",
        detail: r`Les variables sont-elles indépendantes et de même loi ? Ont-elles une variance finie et non nulle ? Calculer $m = E[X_1]$ et $\sigma^2 = V(X_1)$.`,
      },
      {
        title: "Centrer et réduire l'événement",
        detail: r`Réécrire l'événement en fonction de $Z_n = \frac{S_n - nm}{\sigma\sqrt{n}}$ :

$$\{a \leq S_n \leq b\} = \left\{\frac{a - nm}{\sigma\sqrt{n}} \leq Z_n \leq \frac{b - nm}{\sigma\sqrt{n}}\right\}.$$`,
      },
      {
        title: "Approcher par la loi normale",
        detail: r`Remplacer la probabilité par $\Phi\left(\frac{b - nm}{\sigma\sqrt{n}}\right) - \Phi\left(\frac{a - nm}{\sigma\sqrt{n}}\right)$. Pour une variable à valeurs entières, la **correction de continuité** remplace $a$ et $b$ par $a - \frac{1}{2}$ et $b + \frac{1}{2}$, ce qui améliore nettement l'approximation.`,
      },
      {
        title: "Inverser pour dimensionner",
        detail: r`Pour que $|\overline{X}_n - m| \leq \varepsilon$ avec probabilité environ $1 - \alpha$, choisir $n$ tel que $z\frac{\sigma}{\sqrt{n}} \leq \varepsilon$, où $2\Phi(z) - 1 = 1 - \alpha$ ($z \approx 1{,}96$ pour $\alpha = 0{,}05$), soit $n \geq \left(\frac{z\sigma}{\varepsilon}\right)^2$. Pour une proportion inconnue, on majore $\sigma^2 = p(1 - p)$ par $\frac{1}{4}$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Renormaliser par $n$ au lieu de $\sqrt{n}$.`,
        counterexample: r`$\frac{S_n - nm}{n} = \overline{X}_n - m \to 0$ (loi des grands nombres) : c'est $\sqrt{n}(\overline{X}_n - m)$ qui a une limite en loi non dégénérée, $\mathcal{N}(0, \sigma^2)$.`,
      },
      {
        statement: r`Appliquer le théorème sans variance finie.`,
        counterexample: r`Pour des variables de Cauchy indépendantes, $\overline{X}_n$ suit la loi de Cauchy quel que soit $n$ ; elle ne se concentre pas.`,
      },
      {
        statement: r`Utiliser l'approximation normale pour des probabilités très petites (queues de distribution) : l'erreur absolue est faible, mais l'erreur relative peut être énorme.`,
        counterexample: r`Pour $S_n \sim \mathcal{B}(n, \frac{1}{2})$, $P(S_n = n) = 2^{-n}$, alors que l'approximation normale avec correction de continuité, $\Phi\left(\frac{n + 1}{\sqrt{n}}\right) - \Phi\left(\frac{n - 1}{\sqrt{n}}\right)$, est de l'ordre de $e^{-n/2}$ à un facteur polynomial près : comme $e^{-1/2} > \frac{1}{2}$, le rapport de l'approximation à la valeur exacte tend vers l'infini.`,
      },
    ],
    workedExample: {
      statement: r`On lance $10\,000$ fois une pièce équilibrée. Donner une valeur approchée de la probabilité que le nombre de piles soit compris entre $4\,900$ et $5\,100$.`,
      solution: r`Le nombre de piles $S$ est la somme de $n = 10\,000$ variables de Bernoulli indépendantes de paramètre $\frac{1}{2}$ : $m = \frac{1}{2}$, $\sigma = \frac{1}{2}$, donc $nm = 5\,000$ et $\sigma\sqrt{n} = 50$. Ainsi

$$P(4\,900 \leq S \leq 5\,100) = P\left(-2 \leq \frac{S - 5\,000}{50} \leq 2\right) \approx 2\Phi(2) - 1 \approx 0{,}954.$$

Avec la correction de continuité, les bornes deviennent $\pm\frac{100{,}5}{50} = \pm 2{,}01$, d'où $2\Phi(2{,}01) - 1 \approx 0{,}9556$ ; la valeur exacte est $0{,}9556$ à $10^{-4}$ près.`,
    },
  },
};

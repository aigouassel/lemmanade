import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const POWER_SERIES_COURSE: HandwrittenSheet = {
  notion: "power-series",
  kind: "course",
  content: {
    intro: r`Une série entière $\sum a_n z^n$ est un « polynôme de degré infini ». Elle converge sur un disque, dont le rayon se lit sur la croissance des coefficients ; à l'intérieur, sa somme se manipule comme un polynôme : on la dérive et on l'intègre terme à terme.`,
    definitions: [
      {
        term: "Série entière",
        statement: r`Une **série entière** est une série de fonctions $\sum_{n \ge 0} a_n z^n$, où $(a_n)$ est une suite complexe et $z \in \mathbb{C}$ (ou $x \in \mathbb{R}$).`,
      },
      {
        term: "Rayon de convergence",
        statement: r`Le **rayon de convergence** de $\sum a_n z^n$ est
$$R = \sup\{ r \ge 0 : (a_n r^n) \text{ est bornée} \} \in [0, +\infty].$$
Le **disque ouvert de convergence** est $D(0, R) = \{ z : |z| < R \}$ ; sur $\mathbb{R}$, c'est l'intervalle $]-R, R[$.`,
      },
    ],
    theorems: [
      {
        name: "Lemme d'Abel",
        statement: r`Si la suite $(a_n z_0^n)$ est bornée, alors pour tout $z$ tel que $|z| < |z_0|$, la série $\sum a_n z^n$ converge absolument.`,
        proofIdea: r`Si $|a_n z_0^n| \le M$, alors $|a_n z^n| \le M \left| \frac{z}{z_0} \right|^n$, terme d'une série géométrique convergente.`,
      },
      {
        name: "Convergence selon le module",
        statement: r`Si $|z| < R$, la série $\sum a_n z^n$ converge absolument ; si $|z| > R$, elle diverge grossièrement (son terme général n'est pas borné). Sur le cercle $|z| = R$, on ne peut rien dire en général.`,
        proofIdea: r`Pour $|z| < R$, choisir $r$ avec $|z| < r < R$ et $(a_n r^n)$ bornée, puis appliquer le lemme d'Abel. Pour $|z| > R$, $(a_n z^n)$ n'est pas bornée, par définition de $R$.`,
      },
      {
        name: "Règle de d'Alembert pour le rayon",
        statement: r`Si $a_n \neq 0$ à partir d'un certain rang et $\left| \frac{a_{n+1}}{a_n} \right| \to \ell \in [0, +\infty]$, alors $R = \frac{1}{\ell}$ (avec $\frac{1}{0} = +\infty$ et $\frac{1}{+\infty} = 0$).`,
        proofIdea: r`Appliquer la règle de d'Alembert à la série numérique $\sum |a_n z^n|$ : le rapport de deux termes consécutifs tend vers $\ell |z|$.`,
      },
      {
        name: "Régularité de la somme",
        statement: r`La série converge normalement sur tout disque fermé $|z| \le r$ avec $r < R$ ; sa somme est continue sur $D(0, R)$. Sur $]-R, R[$, la somme $S(x) = \sum a_n x^n$ est de classe $C^\infty$, se dérive terme à terme, la série dérivée $\sum n a_n x^{n-1}$ a le même rayon $R$, et $a_n = \frac{S^{(n)}(0)}{n!}$.`,
        proofIdea: r`$|a_n z^n| \le |a_n| r^n$, terme d'une série convergente car $r < R$ : c'est la convergence normale. Pour la dérivée, $n |a_n| r^n = O(|a_n| \rho^n)$ pour $r < \rho < R$, car $n (r/\rho)^n \to 0$ ; on applique alors le théorème de dérivation des séries de fonctions.`,
      },
    ],
    examples: [
      {
        statement: r`$\sum z^n$, $\sum \frac{z^n}{n}$ et $\sum \frac{z^n}{n^2}$ ont toutes trois pour rayon $1$.`,
        explanation: r`Leur comportement sur le cercle diffère : la première diverge en tout point de $|z| = 1$ (terme de module $1$) ; la deuxième diverge en $1$ (série harmonique) mais converge en $-1$ (série alternée) ; la troisième converge absolument sur tout le cercle.`,
      },
      {
        statement: r`$\sum \frac{z^n}{n!}$ a un rayon infini, $\sum n!\,z^n$ un rayon nul.`,
        explanation: r`Par d'Alembert : $\frac{1/(n+1)!}{1/n!} = \frac{1}{n + 1} \to 0$, d'où $R = +\infty$ ; $\frac{(n+1)!}{n!} = n + 1 \to +\infty$, d'où $R = 0$ : la seconde ne converge qu'en $z = 0$.`,
      },
    ],
  },
};

export const POWER_SERIES_METHOD: HandwrittenSheet = {
  notion: "power-series",
  kind: "method",
  content: {
    goal: r`Déterminer le rayon de convergence $R$ d'une série entière, puis, si on le demande, sa nature sur le cercle $|z| = R$.`,
    whenToUse: r`Une série de la forme $\sum a_n z^n$, ou une série « lacunaire » comme $\sum a_n z^{2n}$, dont on cherche le domaine de convergence ; avant de dériver ou d'intégrer terme à terme.`,
    steps: [
      {
        title: "Tenter d'Alembert sur les termes",
        detail: r`Pour $z \neq 0$, calculer la limite de $\left| \frac{u_{n+1}(z)}{u_n(z)} \right|$, où $u_n(z)$ est le terme général **tel qu'il est écrit** : cela marche aussi pour les séries lacunaires. Si la limite vaut $\ell |z|^p$, la série converge absolument pour $\ell |z|^p < 1$ et diverge pour $\ell |z|^p > 1$, d'où $R = \ell^{-1/p}$.`,
      },
      {
        title: "Sinon, comparer les coefficients",
        detail: r`Si $|a_n| \le |b_n|$ à partir d'un certain rang, alors $R_a \ge R_b$ ; si $a_n \sim b_n$, les rayons sont égaux. Les séries $\sum a_n z^n$ et $\sum n^k a_n z^n$ ont le même rayon.`,
      },
      {
        title: "Ou revenir à la définition",
        detail: r`Trouver un $z_0$ où $(a_n z_0^n)$ est bornée donne $R \ge |z_0|$ ; un $z_1$ où la série converge donne aussi $R \ge |z_1|$ ; un $z_2$ où le terme général ne tend pas vers $0$ donne $R \le |z_2|$. Deux telles bornes égales fixent $R$.`,
      },
      {
        title: "Étudier le bord à part",
        detail: r`Pour $|z| = R$, le rayon ne dit rien : étudier la série numérique obtenue (terme général, séries de Riemann, critère des séries alternées).`,
      },
    ],
    pitfalls: [
      {
        statement: r`Appliquer la formule $\left| \frac{a_{n+1}}{a_n} \right|$ à une série lacunaire.`,
        counterexample: r`Pour $\sum z^{2n}$, les coefficients d'indice impair sont nuls : le quotient n'a pas de sens. Le rapport des termes vaut $|z|^2$, d'où $R = 1$.`,
      },
      {
        statement: "Croire que le quotient a toujours une limite.",
        counterexample: r`Si $a_n = 2^n$ pour $n$ pair et $a_n = 1$ pour $n$ impair, $\frac{a_{n+1}}{a_n}$ vaut $2^{-n}$ pour $n$ pair et $2^{n+1}$ pour $n$ impair : il n'a pas de limite. Pourtant $(a_n r^n)$ est bornée si et seulement si $r \le \frac{1}{2}$ : $R = \frac{1}{2}$.`,
      },
      {
        statement: r`Déduire du rayon le comportement sur le cercle : $\sum \frac{z^n}{n}$ y converge en certains points et diverge en d'autres.`,
      },
    ],
    workedExample: {
      statement: r`Déterminer le rayon de convergence de $\displaystyle \sum_{n \ge 1} \frac{n^2}{2^n}\,z^{2n}$.`,
      solution: r`La série est lacunaire : on applique d'Alembert aux termes $u_n(z) = \frac{n^2}{2^n} z^{2n}$, pour $z \neq 0$ :

$$\left| \frac{u_{n+1}(z)}{u_n(z)} \right| = \frac{(n + 1)^2}{n^2} \cdot \frac{1}{2} \cdot |z|^2 \xrightarrow[n \to \infty]{} \frac{|z|^2}{2}.$$

La série converge absolument si $|z|^2 < 2$ et diverge grossièrement si $|z|^2 > 2$ : $R = \sqrt 2$. Sur le cercle $|z| = \sqrt 2$, $|u_n(z)| = n^2 \to +\infty$ : divergence grossière en tout point du bord.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const RIESZ_FISCHER_COURSE: HandwrittenSheet = {
  notion: "riesz-fischer",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Riesz-Fischer affirme que les espaces $L^p$ sont complets : une suite de Cauchy pour la norme $\|\cdot\|_p$ converge vers une fonction de $L^p$. C'est ce qui fait de $L^p$ un espace de Banach (et de $L^2$ un espace de Hilbert), et c'est l'avantage décisif de l'intégrale de Lebesgue sur celle de Riemann : on peut construire une fonction comme limite ou comme somme d'une série, sans la connaître à l'avance.`,
    definitions: [
      {
        term: String.raw`Espace $L^p(\mu)$, $1 \le p < +\infty$`,
        statement: String.raw`Soit $(X, \mathcal{A}, \mu)$ un espace mesuré et $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Pour $1 \le p < +\infty$, $L^p(\mu)$ est l'ensemble des fonctions mesurables $f : X \to \mathbb{K}$ telles que $\int_X |f|^p \, d\mu < +\infty$, où l'on identifie deux fonctions égales $\mu$-presque partout. Il est muni de la norme
$$\|f\|_p = \left( \int_X |f|^p \, d\mu \right)^{1/p}.$$
C'est bien une norme : l'inégalité triangulaire est l'inégalité de Minkowski, et $\|f\|_p = 0$ équivaut à $f = 0$ presque partout, c'est-à-dire à $f = 0$ dans $L^p(\mu)$.`,
      },
      {
        term: String.raw`Espace $L^\infty(\mu)$`,
        statement: String.raw`$L^\infty(\mu)$ est l'ensemble des fonctions mesurables $f : X \to \mathbb{K}$ **essentiellement bornées** (il existe $M \ge 0$ tel que $|f| \le M$ presque partout), modulo l'égalité presque partout, muni de la norme
$$\|f\|_\infty = \inf \{ M \ge 0 : |f| \le M \ \mu\text{-presque partout} \}.$$
La borne inférieure est atteinte : $|f| \le \|f\|_\infty$ presque partout.`,
      },
      {
        term: String.raw`Convergence dans $L^p$, suite de Cauchy dans $L^p$`,
        statement: String.raw`Une suite $(f_n)$ de $L^p(\mu)$ **converge dans $L^p$** vers $f \in L^p(\mu)$ si $\|f_n - f\|_p \to 0$. Elle est **de Cauchy dans $L^p$** si, pour tout $\varepsilon > 0$, il existe $N$ tel que $\|f_n - f_m\|_p \le \varepsilon$ pour tous $n, m \ge N$. Pour $p < +\infty$, ce mode de convergence n'entraîne pas la convergence presque partout et n'est pas entraîné par elle.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de Riesz-Fischer",
        statement: String.raw`Soit $(X, \mathcal{A}, \mu)$ un espace mesuré quelconque. Pour tout $p \in [1, +\infty]$, l'espace $(L^p(\mu), \|\cdot\|_p)$ est complet : c'est un espace de Banach.`,
        proofIdea: String.raw`Cas $p < +\infty$. Soit $(f_n)$ de Cauchy. On extrait une sous-suite telle que $\|f_{n_{k+1}} - f_{n_k}\|_p \le 2^{-k}$ pour tout $k \ge 0$, et on pose $g = \sum_{k \ge 0} |f_{n_{k+1}} - f_{n_k}|$, à valeurs dans $[0, +\infty]$. Par Minkowski sur les sommes partielles puis convergence monotone, $\|g\|_p \le \sum_k 2^{-k} = 2$ : donc $g < +\infty$ presque partout. En ces points, la série télescopique $\sum_k (f_{n_{k+1}} - f_{n_k})$ converge absolument, donc $f_{n_k}$ converge vers une limite $f$. Comme $|f - f_{n_k}| \le g$ et $g^p$ est intégrable, on a $f \in L^p$ et, par convergence dominée, $\|f - f_{n_k}\|_p \to 0$. Enfin, une suite de Cauchy qui a une sous-suite convergente converge.

Cas $p = +\infty$. Hors d'un ensemble négligeable $N$ (réunion dénombrable des ensembles où $|f_n - f_m| > \|f_n - f_m\|_\infty$), la suite est uniformément de Cauchy : elle converge uniformément sur $X \setminus N$ vers une fonction bornée.`,
      },
      {
        name: "Sous-suite convergeant presque partout, avec domination",
        statement: String.raw`Soit $1 \le p < +\infty$ et $(f_n)$ une suite qui converge vers $f$ dans $L^p(\mu)$. Alors il existe une sous-suite $(f_{n_k})$ et une fonction $h \in L^p(\mu)$ telles que
$$f_{n_k}(x) \to f(x) \ \text{pour presque tout } x, \qquad |f_{n_k}| \le h \ \text{presque partout, pour tout } k.$$
C'est une réciproque partielle du théorème de convergence dominée. Pour $p = +\infty$, la suite entière converge presque partout (uniformément hors d'un ensemble négligeable).`,
        proofIdea: String.raw`Une suite convergente est de Cauchy : la preuve de Riesz-Fischer fournit une sous-suite $(f_{n_k})$ qui converge presque partout et dans $L^p$ vers une fonction $\tilde{f}$, avec $|f_{n_k}| \le |f_{n_0}| + g =: h \in L^p$. Par unicité de la limite dans $L^p$, $\tilde{f} = f$ presque partout.`,
      },
      {
        name: String.raw`Séries normalement convergentes dans $L^p$`,
        statement: String.raw`Soit $1 \le p < +\infty$ et $(u_n)$ une suite de $L^p(\mu)$ telle que $\sum_n \|u_n\|_p < +\infty$. Alors $\sum_n |u_n(x)| < +\infty$ pour presque tout $x$, la fonction $S = \sum_n u_n$ (définie presque partout) appartient à $L^p(\mu)$, la série converge vers $S$ dans $L^p$ et
$$\|S\|_p \le \sum_{n} \|u_n\|_p.$$`,
        proofIdea: String.raw`Posons $M = \sum_n \|u_n\|_p$ et $G = \sum_n |u_n| \in [0, +\infty]$. Par Minkowski, $\big\| \sum_{n \le N} |u_n| \big\|_p \le M$ pour tout $N$, puis par convergence monotone $\int G^p \, d\mu \le M^p$ : $G$ est finie presque partout et la série converge absolument en ces points. Les sommes partielles $S_N$ vérifient $|S - S_N| \le G$ et $|S - S_N| \to 0$ presque partout : la convergence dominée (dominante $G^p$) donne $\|S - S_N\|_p \to 0$. La majoration de $\|S\|_p$ vient de $|S| \le G$.`,
      },
      {
        name: String.raw`Forme hilbertienne dans $L^2$`,
        statement: String.raw`On munit $L^2(\mu)$ du produit scalaire $\langle f, g \rangle = \int_X f \, \overline{g} \, d\mu$. Soit $(e_n)_{n \in \mathbb{N}}$ une famille orthonormée de $L^2(\mu)$ et $(c_n)_{n \in \mathbb{N}}$ une suite de scalaires telle que $\sum_n |c_n|^2 < +\infty$. Alors la série $\sum_n c_n e_n$ converge dans $L^2(\mu)$ vers une fonction $f$ qui vérifie
$$\langle f, e_n \rangle = c_n \ \text{pour tout } n, \qquad \|f\|_2^2 = \sum_{n} |c_n|^2.$$
C'est la forme historique du théorème : toute suite de carré sommable est la suite des coefficients d'une fonction de $L^2$.`,
        proofIdea: String.raw`Par orthonormalité (Pythagore), les sommes partielles $S_N = \sum_{n \le N} c_n e_n$ vérifient $\|S_N - S_M\|_2^2 = \sum_{M < n \le N} |c_n|^2$ pour $M < N$ : la suite $(S_N)$ est de Cauchy, donc converge dans $L^2$ par complétude. Le produit scalaire étant continu (Cauchy-Schwarz), $\langle f, e_n \rangle = \lim_N \langle S_N, e_n \rangle = c_n$ et $\|f\|_2^2 = \lim_N \|S_N\|_2^2 = \sum_n |c_n|^2$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Les espaces de suites $\ell^p$ sont complets.`,
        explanation: String.raw`$\ell^p = L^p(\mu)$ où $\mu$ est la mesure de comptage sur $\mathbb{N}$ : $\int |f|^p \, d\mu = \sum_n |f(n)|^p$, et le seul ensemble négligeable est l'ensemble vide. Le théorème s'applique sans aucune hypothèse sur l'espace mesuré.`,
      },
      {
        statement: String.raw`Contre-exemple : $C([0, 1])$ muni de $\|f\|_1 = \int_0^1 |f|$ n'est pas complet.`,
        explanation: String.raw`Pour $n \ge 2$, soit $f_n$ continue, nulle sur $[0, \frac{1}{2}]$, égale à $1$ sur $[\frac{1}{2} + \frac{1}{n}, 1]$ et affine entre les deux. Avec $\chi = \mathbf{1}_{[1/2, 1]}$, on a $\|\chi - f_n\|_1 = \frac{1}{2n}$ (aire d'un triangle), donc $\|f_n - f_m\|_1 \le \frac{1}{2n} + \frac{1}{2m}$ : la suite est de Cauchy. Si elle convergeait vers $f$ continue pour $\|\cdot\|_1$, on aurait $f = \chi$ presque partout ; par continuité, $f = 0$ sur $[0, \frac{1}{2}[$ et $f = 1$ sur $]\frac{1}{2}, 1]$, ce qui contredit la continuité en $\frac{1}{2}$. La limite existe bien, mais dans $L^1([0, 1])$ : c'est $\chi$.`,
      },
      {
        statement: String.raw`Cas limite : la « bosse glissante » converge dans $L^p$ mais en aucun point.`,
        explanation: String.raw`Sur $[0, 1]$, pour $n = 2^j + k$ avec $j \ge 0$ et $0 \le k < 2^j$, posons $f_n = \mathbf{1}_{[k 2^{-j}, (k+1) 2^{-j}]}$. Pour $p < +\infty$, $\|f_n\|_p = 2^{-j/p} \to 0$. Mais pour tout $x \in [0, 1]$ et tout $j \ge 2$, $x$ appartient à au moins un et à au plus deux des $2^j$ intervalles de rang $j$ : $f_n(x)$ prend une infinité de fois la valeur $1$ et une infinité de fois la valeur $0$. La sous-suite $f_{2^j} = \mathbf{1}_{[0, 2^{-j}]}$, elle, tend vers $0$ sur $]0, 1]$ : on ne peut espérer mieux qu'une sous-suite.`,
      },
      {
        statement: String.raw`Séries de Fourier : toute suite de $\ell^2(\mathbb{Z})$ est une suite de coefficients de Fourier.`,
        explanation: String.raw`Dans $L^2([0, 2\pi])$ muni de la mesure $\frac{dx}{2\pi}$, les fonctions $e_n(x) = e^{inx}$, $n \in \mathbb{Z}$, forment une famille orthonormée. Si $\sum_{n \in \mathbb{Z}} |c_n|^2 < +\infty$, la forme hilbertienne (appliquée à une énumération de $\mathbb{Z}$) fournit $f \in L^2$ telle que $\frac{1}{2\pi} \int_0^{2\pi} f(x) e^{-inx} \, dx = c_n$ pour tout $n$. Rien de tel n'est vrai dans le cadre des fonctions intégrables au sens de Riemann.`,
      },
    ],
  },
};

export const RIESZ_FISCHER_METHOD: HandwrittenSheet = {
  notion: "riesz-fischer",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une suite ou une série de fonctions converge dans $L^p$ sans connaître sa limite à l'avance, identifier cette limite grâce à une sous-suite qui converge presque partout, et montrer qu'un sous-espace de $L^p$ est fermé (donc complet).`,
    whenToUse: String.raw`Une fonction est définie comme somme d'une série ou comme limite, et l'on demande qu'elle soit dans $L^p$ ; on dispose d'une estimation de $\|f_n - f_m\|_p$ ou de $\sum_n \|u_n\|_p$ ; on doit passer à la limite presque partout à partir d'une convergence en norme $\|\cdot\|_p$ ; on veut prouver qu'une partie de $L^p$ est fermée.`,
    steps: [
      {
        title: "Pour une série : majorer la somme des normes",
        detail: String.raw`Calculer ou majorer $\|u_n\|_p$ et vérifier que $\sum_n \|u_n\|_p < +\infty$ (la somme des normes, pas celle de leurs puissances $p$-ièmes). Pour $p < +\infty$, on obtient d'un coup : la série converge absolument presque partout, sa somme $S$ est dans $L^p$, la convergence a lieu dans $L^p$ et $\|S\|_p \le \sum_n \|u_n\|_p$.`,
      },
      {
        title: "Pour une suite : montrer qu'elle est de Cauchy",
        detail: String.raw`Majorer $\|f_n - f_m\|_p$ par une quantité qui tend vers $0$ quand $n, m \to +\infty$ (par exemple $\|f_{n+1} - f_n\|_p \le a_n$ avec $\sum_n a_n < +\infty$, ce qui ramène au cas d'une série). Riesz-Fischer fournit alors une limite $f \in L^p$, sans qu'on ait besoin de la deviner.`,
      },
      {
        title: "Identifier la limite par une sous-suite",
        detail: String.raw`Si $f_n \to f$ dans $L^p$ et si l'on sait par ailleurs que $f_n \to g$ presque partout, extraire une sous-suite $(f_{n_k})$ qui converge presque partout vers $f$ : elle converge aussi presque partout vers $g$, donc $f = g$ presque partout. C'est la façon standard de relier limite en norme et limite ponctuelle.`,
      },
      {
        title: "Faire passer une propriété à la limite",
        detail: String.raw`Pour montrer qu'une partie $F \subset L^p$ définie par une propriété ponctuelle (positivité, parité, $|f| \le 1$ presque partout, nullité hors d'un ensemble) est fermée : prendre $f_n \in F$ avec $f_n \to f$ dans $L^p$, extraire une sous-suite convergeant presque partout, et passer à la limite dans la propriété, hors d'une réunion dénombrable d'ensembles négligeables. Un sous-espace fermé de $L^p$ est alors complet.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que la convergence dans $L^p$ ($p < +\infty$) entraîne la convergence presque partout de toute la suite : seule une sous-suite converge presque partout.`,
        counterexample: String.raw`La bosse glissante sur $[0, 1]$ : $f_n = \mathbf{1}_{[k 2^{-j}, (k+1) 2^{-j}]}$ pour $n = 2^j + k$, $0 \le k < 2^j$. On a $\|f_n\|_p = 2^{-j/p} \to 0$, mais $(f_n(x))$ ne converge pour aucun $x \in [0, 1]$.`,
      },
      {
        statement: String.raw`Croire que la convergence presque partout de fonctions de $L^p$ entraîne la convergence dans $L^p$ : il faut une domination, ou le critère de Cauchy en norme.`,
        counterexample: String.raw`Sur $[0, 1]$, $f_n = n^{1/p} \mathbf{1}_{]0, 1/n[}$ tend vers $0$ en tout point, mais $\|f_n\|_p = 1$ pour tout $n$ : la suite ne tend pas vers $0$ dans $L^p$, et n'y a aucune autre limite possible, puisqu'une sous-suite convergerait presque partout vers cette limite.`,
      },
      {
        statement: String.raw`Vérifier $\sum_n \|u_n\|_p^p < +\infty$ au lieu de $\sum_n \|u_n\|_p < +\infty$ quand $p > 1$.`,
        counterexample: String.raw`Sur $[0, 1]$, avec $p = 2$ et $u_n$ la fonction constante égale à $\frac{1}{n}$ ($n \ge 1$) : $\sum_n \|u_n\|_2^2 = \sum_n \frac{1}{n^2} < +\infty$, mais $\sum_n u_n(x) = +\infty$ pour tout $x$.`,
      },
      {
        statement: String.raw`Appliquer le théorème dans un espace de fonctions continues ou intégrables au sens de Riemann muni de $\|\cdot\|_p$ : la limite existe dans $L^p$, mais n'a en général pas de représentant continu.`,
        counterexample: String.raw`Dans $C([0, 1])$ muni de $\|\cdot\|_1$, les fonctions continues affines par morceaux $f_n$, nulles sur $[0, \frac{1}{2}]$ et égales à $1$ sur $[\frac{1}{2} + \frac{1}{n}, 1]$, forment une suite de Cauchy dont la limite dans $L^1$ est $\mathbf{1}_{[1/2, 1]}$, qui n'est égale presque partout à aucune fonction continue.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $(r_n)_{n \ge 1}$ une énumération de $\mathbb{Q} \cap [0, 1]$. Pour $x \in [0, 1]$, on pose
$$f(x) = \sum_{n = 1}^{+\infty} \frac{2^{-n}}{\sqrt{|x - r_n|}} \in [0, +\infty]$$
(avec la convention $\frac{1}{0} = +\infty$).

1. Montrer que $f(x) < +\infty$ pour presque tout $x$, que $f \in L^1([0, 1])$ et que $\|f\|_1 \le 2\sqrt{2}$.
2. Montrer que, pour tout intervalle ouvert non vide $I \subset [0, 1]$, $\int_I f^2 = +\infty$. En déduire que $f$ n'est essentiellement bornée sur aucun intervalle ouvert non vide.`,
      solution: String.raw`**1.** Posons $u_n(x) = 2^{-n} |x - r_n|^{-1/2}$, fonction mesurable positive définie hors du point $r_n$. Pour $r \in [0, 1]$,
$$\int_0^1 \frac{dx}{\sqrt{|x - r|}} = \int_0^r \frac{dx}{\sqrt{r - x}} + \int_r^1 \frac{dx}{\sqrt{x - r}} = 2\sqrt{r} + 2\sqrt{1 - r}.$$
Or $\big(\sqrt{r} + \sqrt{1 - r}\big)^2 = 1 + 2\sqrt{r(1 - r)} \le 2$, car $r(1 - r) \le \frac{1}{4}$. Donc $\|u_n\|_1 \le 2\sqrt{2} \cdot 2^{-n}$ : chaque $u_n$ est dans $L^1([0, 1])$ et
$$\sum_{n \ge 1} \|u_n\|_1 \le 2\sqrt{2} \sum_{n \ge 1} 2^{-n} = 2\sqrt{2} < +\infty.$$
La série $\sum u_n$ est normalement convergente dans $L^1([0, 1])$. Par le théorème sur les séries normalement convergentes (conséquence de Riesz-Fischer, avec $p = 1$), $\sum_n |u_n(x)| < +\infty$ pour presque tout $x$, la somme appartient à $L^1$ et sa norme est majorée par $\sum_n \|u_n\|_1$. Comme les $u_n$ sont positives, cette somme est exactement $f$ : $f$ est finie presque partout, $f \in L^1([0, 1])$ et $\|f\|_1 \le 2\sqrt{2}$.

**2.** Soit $I \subset [0, 1]$ un intervalle ouvert non vide. Par densité de $\mathbb{Q}$, il existe $n \ge 1$ tel que $r_n \in I$, puis $\delta > 0$ tel que $[r_n, r_n + \delta] \subset I$. Tous les termes de la série étant positifs, $f \ge u_n$, donc $f^2 \ge u_n^2$ et
$$\int_I f^2 \ge \int_{r_n}^{r_n + \delta} \frac{4^{-n}}{x - r_n} \, dx = 4^{-n} \int_0^{\delta} \frac{dt}{t} = +\infty.$$
Si $f$ était essentiellement bornée par $M$ sur $I$, on aurait $\int_I f^2 \le M^2 \, \lambda(I) < +\infty$ : contradiction.

Ainsi $f$ est une fonction de $L^1([0, 1])$, finie presque partout, qui n'est de carré intégrable ni essentiellement bornée sur aucun intervalle : on l'a obtenue comme somme d'une série normalement convergente de $L^1$, sans jamais l'expliciter.`,
    },
  },
};

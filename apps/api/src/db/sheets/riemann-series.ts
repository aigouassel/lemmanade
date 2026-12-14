import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const RIEMANN_SERIES_COURSE: HandwrittenSheet = {
  notion: "riemann-series",
  kind: "course",
  content: {
    intro: r`Les séries de Riemann $\sum \frac{1}{n^\alpha}$ forment l'échelle de référence des séries à termes positifs : comparer un terme général à une puissance de $\frac{1}{n}$ suffit le plus souvent à décider de la nature d'une série. Le seuil est $\alpha = 1$ : la série harmonique diverge, tout exposant strictement plus grand donne une série convergente.`,
    definitions: [
      {
        term: "Série de Riemann",
        statement: r`Pour $\alpha \in \mathbb{R}$, la **série de Riemann d'exposant $\alpha$** est $\sum_{n \ge 1} \frac{1}{n^\alpha}$, où $n^\alpha = e^{\alpha \ln n}$. Pour $\alpha = 1$, c'est la **série harmonique** $\sum_{n \ge 1} \frac{1}{n}$, dont on note $H_n = 1 + \frac{1}{2} + \cdots + \frac{1}{n}$ les sommes partielles.`,
      },
      {
        term: "Fonction zêta",
        statement: r`Pour $\alpha > 1$, on note $\zeta(\alpha) = \sum_{n=1}^{+\infty} \frac{1}{n^\alpha}$ la somme de la série de Riemann d'exposant $\alpha$. Quelques valeurs sont connues, par exemple $\zeta(2) = \frac{\pi^2}{6}$ (résultat d'Euler, admis à ce niveau), mais on ne connaît pas de formule générale.`,
      },
    ],
    theorems: [
      {
        name: "Critère de Riemann",
        statement: r`La série $\sum_{n \ge 1} \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.`,
        proofIdea: r`On groupe les termes par paquets entre deux puissances de $2$.
- Pour $\alpha = 1$ : les $2^k$ termes d'indices $2^k + 1$ à $2^{k+1}$ sont tous $\ge \frac{1}{2^{k+1}}$, donc chaque paquet a une somme $\ge \frac{1}{2}$ et les sommes partielles ne sont pas majorées.
- Pour $\alpha < 1$ : $\frac{1}{n^\alpha} \ge \frac{1}{n}$, d'où la divergence par comparaison (et même grossièrement si $\alpha \le 0$).
- Pour $\alpha > 1$ : les $2^k$ termes d'indices $2^k$ à $2^{k+1} - 1$ sont tous $\le \frac{1}{2^{k\alpha}}$, donc le paquet a une somme $\le \left(2^{1-\alpha}\right)^k$. Comme $2^{1-\alpha} < 1$, les sommes partielles sont majorées par la somme géométrique $\frac{1}{1 - 2^{1-\alpha}}$ : la série, à termes positifs, converge.`,
      },
      {
        name: "Comparaison à une série de Riemann",
        statement: r`Soit $(u_n)$ une suite réelle.
- Si $u_n \sim \frac{C}{n^\alpha}$ avec $C \neq 0$, alors $\sum u_n$ converge si et seulement si $\alpha > 1$.
- S'il existe $\alpha > 1$ tel que $n^\alpha u_n \to 0$, ou seulement tel que $(n^\alpha u_n)$ soit bornée, alors $\sum u_n$ converge (absolument).
- Si $u_n \ge 0$ et si $n\,u_n$ tend vers une limite $\ell > 0$ ou vers $+\infty$, alors $\sum u_n$ diverge.`,
        proofIdea: r`Ce sont les théorèmes de comparaison des séries à termes positifs, appliqués avec la série de Riemann. Dans le premier cas, $u_n$ a le signe constant de $C$ à partir d'un certain rang (on raisonne sur $-u_n$ si $C < 0$). Dans le deuxième, $|u_n| \le \frac{M}{n^\alpha}$, donc $\sum |u_n|$ converge, et la convergence absolue entraîne la convergence (résultat de la notion « Convergence absolue », admis ici). Dans le troisième, $u_n \ge \frac{m}{n}$ à partir d'un certain rang, pour un $m > 0$.`,
      },
      {
        name: "Ordre de grandeur des sommes partielles et des restes",
        statement: r`- Si $\alpha > 1$, le reste $R_n = \sum_{k=n+1}^{+\infty} \frac{1}{k^\alpha}$ vérifie
$$\frac{1}{(\alpha - 1)(n + 1)^{\alpha - 1}} \le R_n \le \frac{1}{(\alpha - 1)\,n^{\alpha - 1}}, \qquad \text{donc } R_n \sim \frac{1}{(\alpha - 1)\,n^{\alpha - 1}}.$$
- Si $\alpha = 1$ : $\ln(n + 1) \le H_n \le 1 + \ln n$, donc $H_n \sim \ln n$.
- Si $0 < \alpha < 1$ : $\sum_{k=1}^{n} \frac{1}{k^\alpha} \sim \frac{n^{1-\alpha}}{1 - \alpha}$.`,
        proofIdea: r`La fonction $t \mapsto \frac{1}{t^\alpha}$ est décroissante sur $]0, +\infty[$ pour $\alpha > 0$, donc $\int_k^{k+1} \frac{dt}{t^\alpha} \le \frac{1}{k^\alpha} \le \int_{k-1}^{k} \frac{dt}{t^\alpha}$ (la seconde inégalité pour $k \ge 2$). On somme ces encadrements et on calcule les intégrales : c'est la comparaison série-intégrale.`,
      },
    ],
    examples: [
      {
        statement: r`$\displaystyle \sum_{n \ge 1} \frac{1}{\sqrt n}$ et $\displaystyle \sum_{n \ge 1} \frac{1}{n}$ divergent ; $\displaystyle \sum_{n \ge 1} \frac{1}{n^{1{,}01}}$ et $\displaystyle \sum_{n \ge 1} \frac{1}{n^2}$ convergent.`,
        explanation: r`Les exposants sont $\frac{1}{2}$, $1$, $1{,}01$ et $2$ : seuls les deux derniers sont strictement supérieurs à $1$. La divergence de la série harmonique est très lente : $H_n \sim \ln n$, et après un million de termes la somme partielle ne vaut encore qu'environ $14{,}4$.`,
      },
      {
        statement: r`$\zeta(2) = \frac{\pi^2}{6}$ se calcule lentement par ses sommes partielles.`,
        explanation: r`Pour $\alpha = 2$, l'encadrement du reste donne $\frac{1}{n + 1} \le R_n \le \frac{1}{n}$ : après $1000$ termes, l'erreur est encore de l'ordre de $10^{-3}$. Rien à voir avec une série géométrique, dont le reste est divisé par une constante à chaque terme.`,
      },
      {
        statement: r`La suite $a_n = H_n - \ln n$ converge. Sa limite $\gamma \approx 0{,}577$ est la constante d'Euler.`,
        explanation: r`Par le lien suite-série, il suffit de montrer que $\sum (a_{n+1} - a_n)$ converge. Or $a_{n+1} - a_n = \frac{1}{n+1} - \ln\frac{n+1}{n} = \frac{1}{n+1} + \ln\left(1 - \frac{1}{n+1}\right)$, et $x + \ln(1 - x) \sim -\frac{x^2}{2}$ en $0$ : donc $a_{n+1} - a_n \sim -\frac{1}{2n^2}$, terme de signe constant équivalent à celui d'une série de Riemann convergente. Ainsi $H_n = \ln n + \gamma + o(1)$.`,
      },
    ],
  },
};

export const RIEMANN_SERIES_METHOD: HandwrittenSheet = {
  notion: "riemann-series",
  kind: "method",
  content: {
    goal: r`Trouver l'exposant $\alpha$ tel que le terme général se comporte comme $\frac{C}{n^\alpha}$, en déduire la nature de la série (souvent en fonction d'un paramètre), et encadrer un reste.`,
    whenToUse: r`Le terme général est de signe constant et décroît comme une **puissance** de $n$ : fraction rationnelle, racines, ou expression en $\frac{1}{n}$ que l'on sait développer. Typiquement, l'énoncé demande « pour quelles valeurs du paramètre la série converge-t-elle ? ».`,
    steps: [
      {
        title: "Dégager la puissance dominante",
        detail: r`Pour un quotient, factoriser le terme dominant au numérateur et au dénominateur : $\frac{n + 1}{n^3 + 2} \sim \frac{1}{n^2}$. Quand les termes dominants se compensent (différence, fonction de $\frac{1}{n}$), utiliser une quantité conjuguée ou un développement limité en $x = \frac{1}{n} \to 0$, poussé jusqu'au premier terme non nul.`,
      },
      {
        title: "Lire l'exposant et conclure",
        detail: r`Si $u_n \sim \frac{C}{n^\alpha}$ avec $C \neq 0$, la série converge si et seulement si $\alpha > 1$. L'inégalité est stricte : $\alpha = 1$ donne la divergence.`,
      },
      {
        title: "Avec un paramètre : discuter",
        detail: r`L'exposant dépend du paramètre : résoudre $\alpha(a) > 1$. Traiter à part les valeurs du paramètre pour lesquelles l'équivalent change de forme (argument qui ne tend plus vers $0$, constante $C$ qui s'annule) : revenir alors au terme général, qui souvent ne tend pas vers $0$.`,
      },
      {
        title: "En présence de logarithmes ou d'exponentielles",
        detail: r`Pas d'équivalent en $\frac{C}{n^\alpha}$, mais on encadre par des puissances : $\frac{\ln n}{n^2} = o\!\left(\frac{1}{n^{3/2}}\right)$ donne la convergence, $\frac{\ln n}{n} \ge \frac{1}{n}$ (pour $n \ge 3$) donne la divergence. On glisse un exposant $\beta$ strictement entre $1$ et $\alpha$. Le cas limite $\frac{1}{n (\ln n)^\beta}$ relève des séries de Bertrand.`,
      },
      {
        title: "Encadrer le reste",
        detail: r`Si $0 \le u_n \le \frac{C}{n^\alpha}$ avec $\alpha > 1$, alors $0 \le R_N \le \frac{C}{(\alpha - 1)\,N^{\alpha - 1}}$ : on en tire le rang à partir duquel la somme partielle donne la précision voulue.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Confondre série de Riemann et série géométrique : dans $\frac{1}{n^\alpha}$ l'indice est à la base, dans $q^n$ il est en exposant, et les critères ne sont pas les mêmes.`,
        counterexample: r`$\sum \frac{1}{n^{1/2}}$ diverge (Riemann, $\alpha = \frac{1}{2} \le 1$) alors que $\sum \frac{1}{2^n}$ converge (géométrique, $q = \frac{1}{2} < 1$). Dire « $\frac{1}{2} < 1$ donc ça converge » pour la première est faux.`,
      },
      {
        statement: r`Appliquer le critère avec un exposant qui dépend de $n$.`,
        counterexample: r`Dans $\sum_{n \ge 1} \frac{1}{n^{1 + 1/n}}$, l'exposant est strictement supérieur à $1$ pour tout $n$, et pourtant la série diverge : $n^{1/n} = e^{\frac{\ln n}{n}} \to 1$, donc le terme général est équivalent à $\frac{1}{n}$.`,
      },
      {
        statement: r`Conclure à la divergence de $\sum u_n$ parce que $|u_n| \sim \frac{C}{n^\alpha}$ avec $\alpha \le 1$, alors que $u_n$ change de signe.`,
        counterexample: r`$\left|\frac{(-1)^n}{\sqrt n}\right| = \frac{1}{n^{1/2}}$, mais $\sum \frac{(-1)^n}{\sqrt n}$ converge (critère des séries alternées). Le critère de Riemann renseigne seulement sur la convergence absolue.`,
      },
    ],
    workedExample: {
      statement: r`Pour $a \in \mathbb{R}$ et $n \ge 1$, on pose $u_n = \dfrac{1}{n^a} - \sin\dfrac{1}{n^a}$.

1. Déterminer, selon $a$, la nature de la série $\sum_{n \ge 1} u_n$.
2. Pour $a = 1$, majorer le reste $R_N$ et donner un rang $N$ pour lequel $R_N \le 10^{-3}$.`,
      solution: r`On note $x_n = \frac{1}{n^a} > 0$, de sorte que $u_n = x_n - \sin x_n$. Comme $\sin x \le x$ pour $x \ge 0$, la série est à termes positifs.

**1.** *Cas $a > 0$.* Alors $x_n \to 0$, et $x - \sin x \sim \frac{x^3}{6}$ en $0$ (développement limité $\sin x = x - \frac{x^3}{6} + o(x^3)$). Donc
$$u_n \sim \frac{x_n^3}{6} = \frac{1}{6\,n^{3a}}.$$
Par comparaison à la série de Riemann d'exposant $3a$, la série converge si et seulement si $3a > 1$, soit $a > \frac{1}{3}$.

*Cas $a = 0$.* $u_n = 1 - \sin 1$ est une constante non nulle : la série diverge grossièrement.

*Cas $a < 0$.* $x_n = n^{-a} \to +\infty$ et $u_n \ge x_n - 1 \to +\infty$ : la série diverge grossièrement.

**Conclusion :** $\sum u_n$ converge si et seulement si $a > \frac{1}{3}$.

**2.** Pour $a = 1$, on utilise l'inégalité classique $\sin x \ge x - \frac{x^3}{6}$ pour $x \ge 0$ : elle donne $0 \le u_n \le \frac{1}{6n^3}$. Avec l'encadrement du reste de la série de Riemann d'exposant $3$,
$$0 \le R_N = \sum_{n=N+1}^{+\infty} u_n \le \frac{1}{6} \sum_{n=N+1}^{+\infty} \frac{1}{n^3} \le \frac{1}{6} \cdot \frac{1}{2N^2} = \frac{1}{12N^2}.$$
Pour $N = 10$, $\frac{1}{12N^2} = \frac{1}{1200} \le 10^{-3}$ : la somme des dix premiers termes approche la somme de la série à $10^{-3}$ près.`,
    },
  },
};

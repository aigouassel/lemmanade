import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const IMPROPER_INTEGRALS_COURSE: HandwrittenSheet = {
  notion: "improper-integrals",
  kind: "course",
  content: {
    intro: r`Une intégrale impropre étend l'intégrale de Riemann à un intervalle non borné, ou à une fonction qui n'est pas bornée au bord : on intègre sur un segment, puis on passe à la limite. La question première est celle de la **convergence**, que l'on tranche le plus souvent par comparaison, sans calculer l'intégrale.`,
    definitions: [
      {
        term: "Intégrale convergente",
        statement: r`Soit $a \in \mathbb{R}$, $b \in \mathbb{R} \cup \{+\infty\}$ avec $a < b$, et $f$ continue par morceaux sur $[a, b[$. L'intégrale $\int_a^b f(t)\,dt$ **converge** si $\int_a^x f(t)\,dt$ admet une limite finie quand $x \to b^-$ ; cette limite est alors notée $\int_a^b f(t)\,dt$. Sinon, elle **diverge**. On définit de même le cas d'un problème en la borne de gauche.`,
      },
      {
        term: "Intervalle ouvert aux deux bouts",
        statement: r`Pour $f$ continue par morceaux sur $]a, b[$, $\int_a^b f$ converge si, pour un $c \in \, ]a, b[$, les deux intégrales $\int_a^c f$ et $\int_c^b f$ convergent ; la valeur, somme des deux, ne dépend pas de $c$. Les deux limites sont prises **indépendamment**.`,
      },
      {
        term: "Convergence absolue",
        statement: r`$\int_a^b f$ est **absolument convergente** si $\int_a^b |f|$ converge. Une intégrale convergente qui ne l'est pas absolument est dite **semi-convergente**.`,
      },
    ],
    theorems: [
      {
        name: "Fonctions positives",
        statement: r`Si $f \ge 0$ sur $[a, b[$, $\int_a^b f$ converge si et seulement si $x \mapsto \int_a^x f$ est majorée sur $[a, b[$.`,
        proofIdea: r`$x \mapsto \int_a^x f$ est croissante : elle a une limite en $b^-$, finie si et seulement si elle est majorée (théorème de la limite monotone).`,
      },
      {
        name: "Comparaison et équivalents",
        statement: r`Soit $f, g$ continues par morceaux sur $[a, b[$.
- Si $0 \le f \le g$ au voisinage de $b$ et si $\int_a^b g$ converge, alors $\int_a^b f$ converge.
- Si $f = O(g)$ en $b$ avec $g \ge 0$, et si $\int_a^b g$ converge, alors $\int_a^b f$ converge (absolument).
- Si $f \sim g$ en $b$ avec $g \ge 0$ au voisinage de $b$, les deux intégrales sont de même nature.`,
        proofIdea: r`Le premier point découle du critère des fonctions positives. Pour les équivalents, $\frac{1}{2} g \le f \le 2g$ au voisinage de $b$, ce qui permet de comparer dans les deux sens.`,
      },
      {
        name: "Intégrales de Riemann",
        statement: r`$\displaystyle \int_1^{+\infty} \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$ ; $\displaystyle \int_0^1 \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$. Pour $\alpha = 1$, les deux divergent.`,
        proofIdea: r`Pour $\alpha \neq 1$, $\int_1^x t^{-\alpha}\,dt = \frac{x^{1 - \alpha} - 1}{1 - \alpha}$, qui a une limite finie en $+\infty$ si et seulement si $\alpha > 1$ ; pour $\alpha = 1$, on trouve $\ln x$. Même calcul en $0^+$.`,
      },
      {
        name: "La convergence absolue entraîne la convergence",
        statement: r`Si $\int_a^b |f|$ converge, alors $\int_a^b f$ converge, et $\left| \int_a^b f \right| \le \int_a^b |f|$.`,
        proofIdea: r`Pour $f$ réelle, $0 \le f + |f| \le 2|f|$ : $\int (f + |f|)$ converge par comparaison, puis $\int f$ par différence. Pour $f$ complexe, traiter parties réelle et imaginaire.`,
      },
    ],
    examples: [
      {
        statement: r`$\displaystyle \int_0^1 \ln t\,dt = -1$.`,
        explanation: r`Pour $x \in \, ]0, 1]$, $\int_x^1 \ln t\,dt = [t \ln t - t]_x^1 = -1 - x \ln x + x$, qui tend vers $-1$ quand $x \to 0^+$, car $x \ln x \to 0$. La fonction n'est pas bornée près de $0$, et pourtant l'intégrale converge.`,
      },
      {
        statement: r`$\displaystyle \int_1^{+\infty} \frac{\sin t}{t}\,dt$ est semi-convergente.`,
        explanation: r`Une intégration par parties donne $\int_1^x \frac{\sin t}{t}\,dt = \left[ -\frac{\cos t}{t} \right]_1^x - \int_1^x \frac{\cos t}{t^2}\,dt$ ; le crochet a une limite et la dernière intégrale converge absolument, car $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$. En revanche $|\sin t| \ge \sin^2 t = \frac{1 - \cos 2t}{2}$, et $\int_1^{+\infty} \frac{dt}{2t}$ diverge tandis que $\int_1^{+\infty} \frac{\cos 2t}{2t}\,dt$ converge : l'intégrale de $\frac{|\sin t|}{t}$ diverge.`,
      },
      {
        statement: r`$\displaystyle \int_{-\infty}^{+\infty} t\,dt$ diverge.`,
        explanation: r`$\int_0^x t\,dt = \frac{x^2}{2}$ tend vers $+\infty$ : l'intégrale diverge en $+\infty$, donc diverge. Pourtant $\int_{-A}^{A} t\,dt = 0$ pour tout $A$ : faire tendre les deux bornes ensemble ne définit pas la convergence.`,
      },
    ],
  },
};

export const IMPROPER_INTEGRALS_METHOD: HandwrittenSheet = {
  notion: "improper-integrals",
  kind: "method",
  content: {
    goal: r`Déterminer la nature d'une intégrale impropre $\int_a^b f(t)\,dt$, et la calculer si on le demande.`,
    whenToUse: r`Une intégrale sur un intervalle non borné, ou dont l'intégrande n'est pas bornée (ou pas définie) en une borne ; une intégrale à paramètre dont on demande pour quelles valeurs elle existe.`,
    steps: [
      {
        title: "Repérer les bornes à problème",
        detail: r`Lister les points où l'intervalle est infini ou où $f$ n'est pas définie ou pas bornée. S'il y en a plusieurs, couper en un point intermédiaire et étudier **chaque morceau séparément** : l'intégrale converge si et seulement si chacun converge.`,
      },
      {
        title: "Fonction de signe constant : comparer",
        detail: r`Chercher un équivalent simple de $f$ en chaque borne à problème, typiquement $\frac{C}{t^\alpha}$, et conclure par les intégrales de Riemann : en $+\infty$, convergence si et seulement si $\alpha > 1$ ; en $0$, si et seulement si $\alpha < 1$. Pour une borne finie $c$, la référence est $\frac{1}{|t - c|^\alpha}$.`,
      },
      {
        title: "Fonction de signe variable : absolue convergence, sinon intégration par parties",
        detail: r`D'abord tenter $|f| \le g$ avec $\int g$ convergente. Si $\int |f|$ diverge, une intégration par parties sur un segment $[a, x]$, suivie d'un passage à la limite, peut montrer une semi-convergence (cas typique : $\frac{\sin t}{t^\alpha}$, $0 < \alpha \le 1$).`,
      },
      {
        title: "Calculer, si on le demande",
        detail: r`Calculer sur un segment $[x, y]$ intérieur, puis passer à la limite. Un changement de variable bijectif de classe $C^1$ transforme une intégrale impropre en une intégrale impropre de même nature ; une intégration par parties ne se fait qu'avec des crochets qui ont une limite finie.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Croire que $f(t) \to 0$ en $+\infty$ suffit à la convergence, ou qu'elle est nécessaire.`,
        counterexample: r`$\frac{1}{t} \to 0$ et $\int_1^{+\infty} \frac{dt}{t}$ diverge. Inversement, $\int_1^{+\infty} \sin(t^2)\,dt$ converge (poser $u = t^2$ : on obtient $\int_1^{+\infty} \frac{\sin u}{2\sqrt{u}}\,du$, semi-convergente), alors que $\sin(t^2)$ n'a pas de limite.`,
      },
      {
        statement: "Utiliser des équivalents pour une fonction qui change de signe.",
        counterexample: r`En $+\infty$, $\frac{\sin t}{\sqrt t} + \frac{\sin^2 t}{t} \sim \frac{\sin t}{\sqrt t}$. La seconde intégrale converge sur $[1, +\infty[$, mais la première diverge : $\frac{\sin^2 t}{t} = \frac{1 - \cos 2t}{2t}$, dont l'intégrale diverge.`,
      },
      {
        statement: r`Étudier $\int_{-\infty}^{+\infty}$ par la limite de $\int_{-A}^{A}$ : on obtient une valeur pour $\int t\,dt$, qui diverge pourtant.`,
      },
    ],
    workedExample: {
      statement: r`Montrer que $\displaystyle I = \int_0^{+\infty} \frac{dt}{\sqrt t\,(1 + t)}$ converge et la calculer.`,
      solution: r`La fonction est continue et positive sur $]0, +\infty[$, avec deux bornes à problème ; on coupe en $1$.

- En $0$ : $\frac{1}{\sqrt t\,(1 + t)} \sim \frac{1}{t^{1/2}}$, et $\frac{1}{2} < 1$ : $\int_0^1$ converge.
- En $+\infty$ : $\frac{1}{\sqrt t\,(1 + t)} \sim \frac{1}{t^{3/2}}$, et $\frac{3}{2} > 1$ : $\int_1^{+\infty}$ converge.

Pour le calcul, le changement de variable $t = u^2$, bijection $C^1$ de $]0, +\infty[$ sur lui-même, donne $dt = 2u\,du$ et

$$I = \int_0^{+\infty} \frac{2u\,du}{u\,(1 + u^2)} = 2\int_0^{+\infty} \frac{du}{1 + u^2} = 2 \left[ \arctan u \right]_0^{+\infty} = \pi.$$`,
    },
  },
};

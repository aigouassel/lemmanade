import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const POSITIVE_SERIES_COMPARISON_COURSE: HandwrittenSheet = {
  notion: "positive-series-comparison",
  kind: "course",
  content: {
    intro: r`Pour une série à termes positifs, les sommes partielles croissent : la série converge exactement quand elles sont majorées. On en tire des critères de comparaison qui ramènent la nature d'une série compliquée à celle d'une série de référence, géométrique ou de Riemann.`,
    definitions: [
      {
        term: "Série à termes positifs",
        statement: r`Une série $\sum u_n$ est **à termes positifs** si $u_n \ge 0$ pour tout $n$ (ou à partir d'un certain rang, ce qui ne change pas sa nature). Sa suite des sommes partielles $S_n = \sum_{k=0}^{n} u_k$ est alors croissante à partir de ce rang.`,
      },
      {
        term: "Domination, équivalence",
        statement: r`$u_n = O(v_n)$ s'il existe $M$ tel que $|u_n| \le M |v_n|$ à partir d'un certain rang ; $u_n \sim v_n$ si $u_n = v_n (1 + \varepsilon_n)$ avec $\varepsilon_n \to 0$ (pour $v_n \neq 0$ à partir d'un certain rang : $\frac{u_n}{v_n} \to 1$).`,
      },
    ],
    theorems: [
      {
        name: "Critère des sommes partielles majorées",
        statement: r`Une série à termes positifs converge si et seulement si la suite de ses sommes partielles est majorée. Sinon, $S_n \to +\infty$.`,
        proofIdea: r`$(S_n)$ est croissante : par le théorème de la limite monotone, elle converge si elle est majorée et tend vers $+\infty$ sinon.`,
      },
      {
        name: "Comparaison",
        statement: r`Si $0 \le u_n \le v_n$ à partir d'un certain rang : si $\sum v_n$ converge, alors $\sum u_n$ converge ; si $\sum u_n$ diverge, alors $\sum v_n$ diverge.`,
        proofIdea: r`Les sommes partielles de $\sum u_n$ sont majorées par celles de $\sum v_n$ (à une constante près, due aux premiers termes), elles-mêmes majorées par la somme de $\sum v_n$.`,
      },
      {
        name: "Domination et équivalents",
        statement: r`Soit $v_n \ge 0$ à partir d'un certain rang.
- Si $u_n = O(v_n)$ et si $\sum v_n$ converge, alors $\sum u_n$ converge absolument.
- Si $u_n \sim v_n$, les séries $\sum u_n$ et $\sum v_n$ sont de même nature.`,
        proofIdea: r`Pour l'équivalence, $\frac{1}{2} v_n \le u_n \le 2 v_n$ à partir d'un certain rang ; on compare alors dans les deux sens.`,
      },
      {
        name: "Séries de référence",
        statement: r`La série géométrique $\sum q^n$ ($q \ge 0$) converge si et seulement si $q < 1$. La série de Riemann $\sum_{n \ge 1} \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.`,
        proofIdea: r`Pour la série géométrique, $S_n = \frac{1 - q^{n+1}}{1 - q}$ si $q \neq 1$. Pour Riemann, on compare la série à l'intégrale de $t \mapsto t^{-\alpha}$, décroissante sur $[1, +\infty[$ pour $\alpha > 0$ ; pour $\alpha \le 0$, le terme général ne tend pas vers $0$.`,
      },
    ],
    examples: [
      {
        statement: r`$\displaystyle \sum_{n \ge 1} \left(1 - \cos \frac{1}{n}\right)$ converge.`,
        explanation: r`Le terme est positif et $1 - \cos \frac{1}{n} \sim \frac{1}{2n^2}$, terme d'une série de Riemann convergente ($\alpha = 2$).`,
      },
      {
        statement: r`$\displaystyle \sum_{n \ge 1} \ln\left(1 + \frac{1}{n}\right)$ diverge.`,
        explanation: r`$\ln\left(1 + \frac{1}{n}\right) \sim \frac{1}{n} \ge 0$, et la série harmonique diverge. On le voit aussi par télescopage : la somme partielle jusqu'au rang $N$ vaut $\ln(N + 1)$.`,
      },
      {
        statement: r`$\displaystyle \sum_{n \ge 1} n\,e^{-\sqrt n}$ converge.`,
        explanation: r`Pas d'équivalent simple à comparer, mais $n^2 \cdot n e^{-\sqrt n} = n^3 e^{-\sqrt n} \to 0$ par croissances comparées : $n e^{-\sqrt n} = O\!\left(\frac{1}{n^2}\right)$, et $\sum \frac{1}{n^2}$ converge. C'est la « règle $n^\alpha u_n$ » : si $n^\alpha u_n \to 0$ pour un $\alpha > 1$, la série converge.`,
      },
    ],
  },
};

export const POSITIVE_SERIES_COMPARISON_METHOD: HandwrittenSheet = {
  notion: "positive-series-comparison",
  kind: "method",
  content: {
    goal: r`Déterminer la nature d'une série $\sum u_n$ à termes positifs en la comparant à une série de référence.`,
    whenToUse: r`Le terme général est positif (au moins à partir d'un certain rang) et s'exprime avec des fonctions usuelles dont on connaît les développements limités ; aucune somme partielle ne se calcule simplement.`,
    steps: [
      {
        title: "Vérifier la positivité et le terme général",
        detail: r`S'assurer que $u_n \ge 0$ à partir d'un certain rang : sans cela, les équivalents ne concluent pas. Si $u_n \not\to 0$, la série diverge grossièrement : c'est fini.`,
      },
      {
        title: "Chercher un équivalent simple",
        detail: r`Par développements limités (quand l'argument tend vers $0$) et croissances comparées, écrire $u_n \sim \frac{C}{n^\alpha}$, $u_n \sim C q^n$ ou une forme voisine, avec $C > 0$.`,
      },
      {
        title: "Comparer à la référence",
        detail: r`$\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$ ; $\sum q^n$ si et seulement si $q < 1$. Conclure par le théorème des équivalents.`,
      },
      {
        title: "Sans équivalent : majorer ou minorer",
        detail: r`Si $n^\alpha u_n \to 0$ pour un $\alpha > 1$, la série converge ; si $n u_n \to +\infty$ (ou à une limite $> 0$), elle diverge par comparaison avec $\sum \frac{1}{n}$. Sinon, une majoration directe $u_n \le v_n$, ou une comparaison à une intégrale.`,
      },
    ],
    pitfalls: [
      {
        statement: "Utiliser des équivalents pour une série dont le terme change de signe.",
        counterexample: r`$u_n = \frac{(-1)^n}{\sqrt n}$ et $v_n = \frac{(-1)^n}{\sqrt n} + \frac{1}{n}$ sont équivalents, mais $\sum u_n$ converge (critère des séries alternées) tandis que $\sum v_n$ diverge, comme somme d'une série convergente et d'une série divergente.`,
      },
      {
        statement: "Comparer dans le mauvais sens.",
        counterexample: r`$0 \le \frac{1}{n^2} \le \frac{1}{n}$ ne dit rien : être majoré par le terme d'une série divergente n'apprend rien sur la nature.`,
      },
      {
        statement: r`Croire que $u_n = o\!\left(\frac{1}{n}\right)$ suffit à la convergence.`,
        counterexample: r`$\frac{1}{n \ln n} = o\!\left(\frac{1}{n}\right)$, et pourtant $\sum_{n \ge 2} \frac{1}{n \ln n}$ diverge (série de Bertrand, par comparaison à l'intégrale de $\frac{1}{t \ln t}$, de primitive $\ln \ln t$).`,
      },
    ],
    workedExample: {
      statement: r`Déterminer la nature de $\displaystyle \sum_{n \ge 1} \left(n^{1/n} - 1\right)$.`,
      solution: r`On écrit $n^{1/n} = e^{\frac{\ln n}{n}}$, avec $\frac{\ln n}{n} \to 0$. Comme $e^x - 1 \sim x$ en $0$,

$$u_n = e^{\frac{\ln n}{n}} - 1 \sim \frac{\ln n}{n}.$$

En particulier $u_n \ge 0$. Pour $n \ge 3$, $\ln n \ge 1$, donc $\frac{\ln n}{n} \ge \frac{1}{n}$ : la série $\sum \frac{\ln n}{n}$ diverge par comparaison avec la série harmonique. Par équivalence de termes positifs, $\sum (n^{1/n} - 1)$ **diverge**.`,
    },
  },
};

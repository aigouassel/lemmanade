import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const NUMERICAL_SERIES_COURSE: HandwrittenSheet = {
  notion: "numerical-series",
  kind: "course",
  content: {
    intro: r`Une série donne un sens à une « somme infinie » $u_0 + u_1 + u_2 + \cdots$ : on additionne les termes un à un et on regarde si les sommes obtenues ont une limite. Étudier une série, c'est donc étudier une suite, celle de ses sommes partielles ; quand elle converge, le reste mesure l'erreur commise en s'arrêtant au rang $n$.`,
    definitions: [
      {
        term: "Série, sommes partielles, convergence",
        statement: r`Soit $(u_n)_{n \ge 0}$ une suite de réels ou de complexes. La **série de terme général** $u_n$, notée $\sum u_n$, est la suite des **sommes partielles** $S_n = \sum_{k=0}^{n} u_k$. Elle **converge** si $(S_n)$ a une limite finie $S$, appelée **somme** de la série et notée $\sum_{n=0}^{+\infty} u_n$ ; sinon elle **diverge**. Déterminer la **nature** d'une série, c'est dire si elle converge ou diverge.`,
      },
      {
        term: "Reste",
        statement: r`Si $\sum u_n$ converge, de somme $S$, son **reste d'ordre $n$** est $R_n = S - S_n = \sum_{k=n+1}^{+\infty} u_k$. C'est l'erreur commise en remplaçant $S$ par $S_n$. Le reste n'est défini que pour une série convergente.`,
      },
      {
        term: "Divergence grossière",
        statement: r`La série $\sum u_n$ **diverge grossièrement** si son terme général $u_n$ ne tend pas vers $0$.`,
      },
    ],
    theorems: [
      {
        name: "Condition nécessaire de convergence",
        statement: r`Si $\sum u_n$ converge, alors $u_n \to 0$. Par contraposée, une série dont le terme général ne tend pas vers $0$ diverge. La réciproque est fausse : $\frac{1}{n} \to 0$, mais $\sum \frac{1}{n}$ diverge.`,
        proofIdea: r`Pour $n \ge 1$, $u_n = S_n - S_{n-1}$ : si $(S_n)$ converge vers $S$, alors $u_n \to S - S = 0$.`,
      },
      {
        name: "Linéarité",
        statement: r`Si $\sum u_n$ et $\sum v_n$ convergent, alors pour tous scalaires $\lambda, \mu$ la série $\sum (\lambda u_n + \mu v_n)$ converge et
$$\sum_{n=0}^{+\infty} (\lambda u_n + \mu v_n) = \lambda \sum_{n=0}^{+\infty} u_n + \mu \sum_{n=0}^{+\infty} v_n.$$
En particulier, la somme d'une série convergente et d'une série divergente diverge. On ne peut rien dire en général de la somme de deux séries divergentes.`,
        proofIdea: r`L'égalité est vraie pour les sommes partielles (sommes finies) ; on passe à la limite. Si $\sum u_n$ converge et si $\sum (u_n + v_n)$ convergeait, alors $\sum v_n = \sum \left((u_n + v_n) - u_n\right)$ convergerait.`,
      },
      {
        name: "Premiers termes et reste",
        statement: r`Modifier ou supprimer un nombre fini de termes ne change pas la nature d'une série (mais peut changer sa somme). Si $\sum u_n$ converge, alors pour tout $n$ la série $\sum_{k \ge n+1} u_k$ converge, sa somme est le reste $R_n$, et $R_n \to 0$.`,
        proofIdea: r`Pour $N > n$, $\sum_{k=n+1}^{N} u_k = S_N - S_n$ : à $n$ fixé, cette quantité a une limite quand $N \to +\infty$ si et seulement si $(S_N)$ en a une, et cette limite vaut alors $S - S_n$. Enfin $R_n = S - S_n \to 0$ puisque $S_n \to S$.`,
      },
      {
        name: "Lien suite-série",
        statement: r`Une suite $(a_n)$ converge si et seulement si la série $\sum (a_{n+1} - a_n)$ converge, et alors
$$\sum_{n=0}^{+\infty} (a_{n+1} - a_n) = \lim_{n \to +\infty} a_n - a_0.$$`,
        proofIdea: r`Les termes se simplifient de proche en proche : $\sum_{k=0}^{n} (a_{k+1} - a_k) = a_{n+1} - a_0$. C'est le principe des séries télescopiques.`,
      },
    ],
    examples: [
      {
        statement: r`$\displaystyle \sum_{n \ge 1} \frac{1}{n(n+1)}$ converge, de somme $1$, et $R_n = \frac{1}{n+1}$.`,
        explanation: r`Comme $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, la somme partielle vaut $S_n = \sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k+1}\right) = 1 - \frac{1}{n+1} \to 1$. Le reste est $R_n = 1 - S_n = \frac{1}{n+1}$ : en s'arrêtant au rang $n = 99$, l'erreur vaut exactement $\frac{1}{100}$.`,
      },
      {
        statement: r`La série harmonique $\displaystyle \sum_{n \ge 1} \frac{1}{n}$ diverge, alors que son terme général tend vers $0$.`,
        explanation: r`Pour tout $n \ge 1$, $S_{2n} - S_n = \sum_{k=n+1}^{2n} \frac{1}{k} \ge n \cdot \frac{1}{2n} = \frac{1}{2}$, car chacun des $n$ termes est au moins égal à $\frac{1}{2n}$. Si $(S_n)$ convergeait vers $S$, on aurait $S_{2n} - S_n \to S - S = 0$ : contradiction.`,
      },
      {
        statement: r`$\displaystyle \sum_{n \ge 0} (-1)^n$ diverge grossièrement.`,
        explanation: r`Le terme général $(-1)^n$ ne tend pas vers $0$. On le voit aussi sur les sommes partielles, qui valent alternativement $1$ et $0$ : elles sont bornées mais n'ont pas de limite. Une série peut donc diverger sans que ses sommes partielles tendent vers l'infini.`,
      },
    ],
  },
};

export const NUMERICAL_SERIES_METHOD: HandwrittenSheet = {
  notion: "numerical-series",
  kind: "method",
  content: {
    goal: r`Étudier une série en revenant à la définition : calculer ses sommes partielles, en déduire sa nature et sa somme, puis exprimer ou majorer son reste.`,
    whenToUse: r`L'énoncé demande la **somme** d'une série (et pas seulement sa nature), ou une valeur approchée de cette somme avec une précision donnée, et les sommes partielles se calculent : termes qui se simplifient de proche en proche, progression géométrique, ou combinaison linéaire de séries connues.`,
    steps: [
      {
        title: "Regarder d'abord le terme général",
        detail: r`Si $u_n$ ne tend pas vers $0$, la série diverge grossièrement et l'étude est terminée. Si $u_n \to 0$, on ne peut encore rien conclure.`,
      },
      {
        title: "Calculer la somme partielle",
        detail: r`Écrire $S_N = \sum_{n=n_0}^{N} u_n$ pour $N$ quelconque et la mettre sous forme close. Souvent, on écrit $u_n = a_{n+1} - a_n$ ou $u_n = a_n - a_{n+2}$ (par exemple après une décomposition en éléments simples), puis on réindexe les sommes **finies** pour voir quels termes subsistent.`,
      },
      {
        title: "Passer à la limite",
        detail: r`Faire tendre $N$ vers $+\infty$ dans l'expression de $S_N$. Une limite finie $S$ donne à la fois la convergence et la somme ; l'absence de limite finie donne la divergence. Ce n'est qu'à ce stade que l'on a le droit d'écrire $\sum_{n=n_0}^{+\infty} u_n$.`,
      },
      {
        title: "Exprimer le reste et la précision",
        detail: r`$R_N = S - S_N$ s'obtient par soustraction. Pour une valeur approchée de $S$ à $\varepsilon$ près, chercher un rang $N$ tel que $|R_N| \le \varepsilon$ : alors $S_N$ convient.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Conclure à la convergence parce que le terme général tend vers $0$.`,
        counterexample: r`$u_n = \sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}} \to 0$, mais $\sum_{n=0}^{N} u_n = \sqrt{N+1} \to +\infty$ : la série diverge.`,
      },
      {
        statement: r`Couper une série convergente en deux séries divergentes.`,
        counterexample: r`$\sum_{n \ge 1} \left(\frac{1}{n} - \frac{1}{n+1}\right)$ converge, mais l'écriture $\sum_{n=1}^{+\infty} \frac{1}{n} - \sum_{n=1}^{+\infty} \frac{1}{n+1}$ n'a aucun sens : les deux séries divergent. La linéarité ne s'applique qu'à des séries convergentes ; on sépare donc les sommes partielles, qui sont finies, jamais les sommes infinies.`,
      },
      {
        statement: r`Regrouper les termes par paquets pour calculer la somme, sans avoir établi la convergence.`,
        counterexample: r`Pour $\sum (-1)^n$, le regroupement $(1 - 1) + (1 - 1) + \cdots$ donnerait $0$ et le regroupement $1 + (-1 + 1) + (-1 + 1) + \cdots$ donnerait $1$. La série diverge : regrouper revient à ne regarder qu'une suite extraite de $(S_n)$.`,
      },
    ],
    workedExample: {
      statement: r`Montrer que la série $\displaystyle \sum_{n \ge 1} \frac{1}{n(n+2)}$ converge, calculer sa somme $S$, puis trouver un rang $N$ pour lequel la somme partielle $S_N$ approche $S$ à $10^{-2}$ près.`,
      solution: r`**Terme général.** $\frac{1}{n(n+2)} \to 0$ : pas de divergence grossière, il faut poursuivre.

**Somme partielle.** Pour tout $n \ge 1$, $\frac{1}{n(n+2)} = \frac{1}{2}\left(\frac{1}{n} - \frac{1}{n+2}\right)$. Pour $N \ge 2$, en réindexant la seconde somme (finie) :
$$2 S_N = \sum_{n=1}^{N} \frac{1}{n} - \sum_{n=3}^{N+2} \frac{1}{n} = 1 + \frac{1}{2} - \frac{1}{N+1} - \frac{1}{N+2},$$
les termes d'indices $3$ à $N$ se simplifiant. Donc
$$S_N = \frac{3}{4} - \frac{1}{2}\left(\frac{1}{N+1} + \frac{1}{N+2}\right).$$

**Limite.** $S_N \to \frac{3}{4}$ : la série converge et $S = \frac{3}{4}$.

**Reste.** $R_N = S - S_N = \frac{1}{2}\left(\frac{1}{N+1} + \frac{1}{N+2}\right)$, donc $0 < R_N \le \frac{1}{N+1}$. Il suffit que $\frac{1}{N+1} \le 10^{-2}$, soit $N \ge 99$ : la somme partielle $S_{99}$ approche $\frac{3}{4}$ à $10^{-2}$ près (par défaut, puisque $R_N > 0$).`,
    },
  },
};

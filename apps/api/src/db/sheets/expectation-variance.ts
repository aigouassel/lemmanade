import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const EXPECTATION_VARIANCE_COURSE: HandwrittenSheet = {
  notion: "expectation-variance",
  kind: "course",
  content: {
    intro: r`L'espérance d'une variable aléatoire réelle est la moyenne de ses valeurs, pondérées par leurs probabilités ; la variance mesure la dispersion autour de cette moyenne. Deux outils font presque tous les calculs : la formule de transfert, qui donne $E[f(X)]$ sans chercher la loi de $f(X)$, et la linéarité de l'espérance, qui ne demande aucune hypothèse d'indépendance.`,
    definitions: [
      {
        term: "Espérance",
        statement: r`Soit $X$ une variable aléatoire réelle discrète. On dit que $X$ est **d'espérance finie** si la famille $\big(x\,P(X = x)\big)_{x \in X(\Omega)}$ est sommable, c'est-à-dire si $\sum_{x \in X(\Omega)} |x|\,P(X = x) < +\infty$. Son **espérance** est alors

$$E[X] = \sum_{x \in X(\Omega)} x\,P(X = x).$$

Si $X(\Omega)$ est fini, $X$ est toujours d'espérance finie. Si $X(\Omega)$ est infini, c'est la convergence **absolue** qui est exigée : elle garantit que la somme ne dépend pas de l'ordre dans lequel on énumère les valeurs. Si $X \ge 0$, la somme a toujours un sens dans $[0, +\infty]$, et l'on écrit $E[X] = +\infty$ quand elle diverge.`,
      },
      {
        term: "Variance, écart type",
        statement: r`On dit que $X$ **admet un moment d'ordre $2$** si $X^2$ est d'espérance finie. Alors $X$ est d'espérance finie (car $|x| \le 1 + x^2$), et l'on définit la **variance** et l'**écart type** de $X$ :

$$V(X) = E\big[(X - E[X])^2\big] \ge 0, \qquad \sigma(X) = \sqrt{V(X)}.$$

L'écart type s'exprime dans la même unité que $X$.`,
      },
      {
        term: "Covariance",
        statement: r`Si $X$ et $Y$ admettent un moment d'ordre $2$, alors $XY$ est d'espérance finie (car $|xy| \le \frac{1}{2}(x^2 + y^2)$), et la **covariance** de $X$ et $Y$ est

$$\operatorname{Cov}(X, Y) = E\big[(X - E[X])(Y - E[Y])\big] = E[XY] - E[X]\,E[Y].$$

En particulier $\operatorname{Cov}(X, X) = V(X)$.`,
      },
    ],
    theorems: [
      {
        name: "Formule de transfert",
        statement: r`Soit $X$ une variable discrète, à valeurs dans un ensemble quelconque, et $f : X(\Omega) \to \mathbb{R}$. La variable $f(X)$ est d'espérance finie si et seulement si $\sum_{x \in X(\Omega)} |f(x)|\,P(X = x) < +\infty$, et dans ce cas

$$E[f(X)] = \sum_{x \in X(\Omega)} f(x)\,P(X = x).$$

Le calcul se fait avec la loi de $X$ : il est inutile de déterminer celle de $f(X)$.`,
        proofIdea: r`Par définition, $E[f(X)] = \sum_y y\,P(f(X) = y)$, et $P(f(X) = y)$ est la somme des $P(X = x)$ sur les $x$ tels que $f(x) = y$. La somme de droite s'obtient donc en regroupant par paquets, selon la valeur de $f(x)$, les termes $f(x)\,P(X = x)$ : c'est licite pour une famille sommable, et pour une famille de termes positifs (ce qui règle la condition d'existence, avec $|f|$).`,
      },
      {
        name: "Linéarité, positivité, croissance",
        statement: r`Soient $X$ et $Y$ deux variables réelles d'espérance finie, définies sur le même espace, et $a, b \in \mathbb{R}$. Alors $aX + bY$ est d'espérance finie et

$$E[aX + bY] = a\,E[X] + b\,E[Y].$$

De plus : si $X \ge 0$ alors $E[X] \ge 0$ ; si $X \le Y$ alors $E[X] \le E[Y]$ ; $|E[X]| \le E[|X|]$ ; et $E[c] = c$ pour une constante $c$. Aucune hypothèse d'indépendance n'est nécessaire.`,
        proofIdea: r`Appliquer la formule de transfert au couple $(X, Y)$, qui est une variable discrète, et à $f(x, y) = ax + by$ : $E[aX + bY] = \sum_{(x, y)} (ax + by)\,P(X = x,\, Y = y)$, la sommabilité venant de $|ax + by| \le |a|\,|x| + |b|\,|y|$. On sépare en deux sommes ; dans la première, sommer d'abord sur $y$ fait apparaître la loi marginale $P(X = x)$, d'où $a\,E[X]$, et de même pour la seconde. La croissance découle de la positivité appliquée à $Y - X$.`,
      },
      {
        name: "Formule de König-Huygens, effet d'une transformation affine",
        statement: r`Si $X$ admet un moment d'ordre $2$, alors pour tous réels $a$ et $b$ :

$$V(X) = E[X^2] - E[X]^2, \qquad V(aX + b) = a^2\,V(X), \qquad \sigma(aX + b) = |a|\,\sigma(X).$$

De plus, $V(X) = 0$ si et seulement si $P(X = E[X]) = 1$ : $X$ est presque sûrement constante.`,
        proofIdea: r`Avec $m = E[X]$, développer $(X - m)^2 = X^2 - 2mX + m^2$ et utiliser la linéarité : $V(X) = E[X^2] - 2m^2 + m^2$. Pour la deuxième formule, $aX + b - E[aX + b] = a(X - m)$. Enfin, par transfert, $V(X) = \sum_x (x - m)^2\,P(X = x)$ est une somme de termes positifs : elle est nulle si et seulement si $P(X = x) = 0$ pour tout $x \ne m$.`,
      },
      {
        name: "Variance d'une somme",
        statement: r`Si $X$ et $Y$ admettent un moment d'ordre $2$, alors $X + Y$ aussi et

$$V(X + Y) = V(X) + V(Y) + 2\operatorname{Cov}(X, Y).$$

Si de plus $X$ et $Y$ sont **indépendantes**, alors $E[XY] = E[X]\,E[Y]$, donc $\operatorname{Cov}(X, Y) = 0$ et

$$V(X + Y) = V(X) + V(Y).$$

Plus généralement, $V(X_1 + \dots + X_n) = \sum_{i=1}^{n} V(X_i) + 2 \sum_{i < j} \operatorname{Cov}(X_i, X_j)$, et les covariances sont nulles dès que les $X_i$ sont deux à deux indépendantes.`,
        proofIdea: r`Poser $X' = X - E[X]$ et $Y' = Y - E[Y]$ : $V(X + Y) = E[(X' + Y')^2] = E[X'^2] + 2E[X'Y'] + E[Y'^2]$ par linéarité. Si $X$ et $Y$ sont indépendantes, le transfert appliqué au couple donne $E[XY] = \sum_{(x, y)} xy\,P(X = x)\,P(Y = y)$, somme qui se factorise en $\big(\sum_x x\,P(X = x)\big)\big(\sum_y y\,P(Y = y)\big)$.`,
      },
    ],
    examples: [
      {
        statement: r`Un dé équilibré : $E[X] = \frac{7}{2}$ et $V(X) = \frac{35}{12}$. Somme de deux dés indépendants : espérance $7$, variance $\frac{35}{6}$.`,
        explanation: r`$E[X] = \frac{1 + 2 + \dots + 6}{6} = \frac{21}{6} = \frac{7}{2}$ et, par transfert, $E[X^2] = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6}$. König-Huygens : $V(X) = \frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12}$. Pour la somme $S = X + Y$ de deux dés, la linéarité donne $E[S] = 7$ et l'indépendance $V(S) = 2 \times \frac{35}{12} = \frac{35}{6}$, sans passer par la loi de $S$.`,
      },
      {
        statement: r`L'indicatrice $\mathbf{1}_A$ d'un événement $A$, qui vaut $1$ si $A$ est réalisé et $0$ sinon.`,
        explanation: r`Elle prend la valeur $1$ avec probabilité $P(A)$ et $0$ sinon : $E[\mathbf{1}_A] = P(A)$. Comme $\mathbf{1}_A^2 = \mathbf{1}_A$, on a $V(\mathbf{1}_A) = P(A) - P(A)^2 = P(A)\,(1 - P(A))$. Toute variable qui compte des événements réalisés est une somme d'indicatrices, $N = \mathbf{1}_{A_1} + \dots + \mathbf{1}_{A_n}$, d'où $E[N] = P(A_1) + \dots + P(A_n)$, que les $A_i$ soient indépendants ou non.`,
      },
      {
        statement: r`Une variable sans espérance finie : $P(X = n) = \frac{1}{n(n+1)}$ pour $n \in \mathbb{N}^*$.`,
        explanation: r`C'est bien une loi : $\sum_{n \ge 1} \big(\frac{1}{n} - \frac{1}{n+1}\big) = 1$. Mais $\sum_{n \ge 1} n\,P(X = n) = \sum_{n \ge 1} \frac{1}{n+1}$ diverge (série harmonique) : $E[X] = +\infty$. La variable ne prend que des valeurs finies, mais les grandes valeurs ne sont pas assez rares pour que la moyenne soit finie.`,
      },
    ],
  },
};

export const EXPECTATION_VARIANCE_METHOD: HandwrittenSheet = {
  notion: "expectation-variance",
  kind: "method",
  content: {
    goal: r`Calculer l'espérance et la variance d'une variable aléatoire réelle discrète, en choisissant la voie la plus courte : la loi, la formule de transfert, ou une décomposition en somme de variables simples.`,
    whenToUse: r`L'énoncé demande une espérance, une variance, un écart type, un « gain moyen », un « nombre moyen de… ». Si la variable est un comptage (« nombre de boîtes vides », « nombre de points fixes », « nombre de succès »), penser tout de suite à une somme d'indicatrices : la loi de la variable est alors inutile, et souvent hors de portée.`,
    steps: [
      {
        title: "S'assurer que l'espérance existe",
        detail: r`Si $X$ ne prend qu'un nombre fini de valeurs, ou si $X$ est bornée, il n'y a rien à vérifier. Sinon, établir la convergence de $\sum |x|\,P(X = x)$, et celle de $\sum x^2\,P(X = x)$ pour la variance. Pour une variable positive, on peut mener le calcul dans $[0, +\infty]$ et constater à la fin que le résultat est fini.`,
      },
      {
        title: "Choisir la voie de calcul de l'espérance",
        detail: r`- **Loi connue** : $E[X] = \sum_x x\,P(X = x)$ et, pour $E[f(X)]$, la formule de transfert.
- **Comptage** : écrire $X = \mathbf{1}_{A_1} + \dots + \mathbf{1}_{A_n}$, où $A_i$ est « le $i$-ième objet est compté », puis $E[X] = \sum_i P(A_i)$ par linéarité. Plus généralement, décomposer $X$ en somme de variables plus simples.
- **Variable à valeurs dans $\mathbb{N}$ dont on connaît bien $P(X \ge n)$** (minimum, temps d'attente) : $E[X] = \sum_{n=1}^{+\infty} P(X \ge n)$, égalité dans $[0, +\infty]$ obtenue en écrivant $k\,P(X = k) = \sum_{n=1}^{k} P(X = k)$ et en échangeant deux sommes de termes positifs.`,
      },
      {
        title: "Calculer la variance",
        detail: r`En général par König-Huygens : $V(X) = E[X^2] - E[X]^2$, avec $E[X^2]$ obtenu par transfert. Pour une somme, $V\big(\sum_i X_i\big) = \sum_i V(X_i) + 2\sum_{i < j} \operatorname{Cov}(X_i, X_j)$ : les covariances disparaissent si les $X_i$ sont deux à deux indépendantes, sinon il faut les calculer. Pour des indicatrices, $\mathbf{1}_A \mathbf{1}_B = \mathbf{1}_{A \cap B}$, donc $E[\mathbf{1}_A \mathbf{1}_B] = P(A \cap B)$.`,
      },
      {
        title: "Contrôler",
        detail: r`$E[X]$ est comprise entre la plus petite et la plus grande valeur de $X$ ; $V(X) \ge 0$, donc $E[X^2] \ge E[X]^2$ ; une variance nulle signale une variable constante. Tester la formule sur un petit cas ($n = 1$ ou $n = 2$) où tout se calcule à la main.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Écrire $E[f(X)] = f(E[X])$ pour une fonction $f$ qui n'est pas affine : en général $E[X^2] \ne E[X]^2$ et $E\big[\frac{1}{X}\big] \ne \frac{1}{E[X]}$.`,
        counterexample: r`Pour un dé équilibré, $E[X^2] = \frac{91}{6} \approx 15{,}17$ alors que $E[X]^2 = \frac{49}{4} = 12{,}25$ : l'écart est précisément la variance. De même $E\big[\frac{1}{X}\big] = \frac{1}{6}\big(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5} + \frac{1}{6}\big) = \frac{49}{120}$, et non $\frac{2}{7}$.`,
      },
      {
        statement: r`Additionner des variances, ou écrire $E[XY] = E[X]\,E[Y]$, sans indépendance. La linéarité de l'espérance est toujours vraie ; l'additivité de la variance ne l'est pas.`,
        counterexample: r`Avec $Y = X$ et $V(X) > 0$ : $V(X + X) = V(2X) = 4V(X)$, et non $2V(X)$ ; de même $E[X \cdot X] = E[X^2] \ne E[X]^2$.`,
      },
      {
        statement: r`Croire que la variance d'une différence est la différence des variances. Pour $X$ et $Y$ indépendantes, $V(X - Y) = V(X) + V(-Y) = V(X) + V(Y)$.`,
        counterexample: r`Pour deux dés indépendants, $V(X - Y) = \frac{35}{12} + \frac{35}{12} = \frac{35}{6}$, et non $0$ : la différence de deux dés n'est pas constante.`,
      },
      {
        statement: r`Déduire l'indépendance de $X$ et $Y$ de $\operatorname{Cov}(X, Y) = 0$ : la réciproque de « indépendantes donc de covariance nulle » est fausse.`,
        counterexample: r`Soit $X$ de loi uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$. Alors $E[X] = 0$ et $E[XY] = E[X^3] = 0$, donc $\operatorname{Cov}(X, Y) = 0$. Pourtant $P(X = 0,\, Y = 1) = 0$ alors que $P(X = 0)\,P(Y = 1) = \frac{1}{3} \times \frac{2}{3}$.`,
      },
    ],
    workedExample: {
      statement: r`À l'entrée d'une soirée, $n$ personnes ($n \ge 2$) déposent chacune leur chapeau. À la sortie, les chapeaux sont rendus au hasard : toutes les façons de les redistribuer, un par personne, sont équiprobables. On note $N$ le nombre de personnes qui retrouvent leur propre chapeau. Calculer $E[N]$ et $V(N)$.`,
      solution: r`**Modèle.** $\Omega$ est l'ensemble des permutations $s$ de $\{1, \dots, n\}$, où $s(i)$ est le numéro du chapeau rendu à la personne $i$, muni de la probabilité uniforme : $|\Omega| = n!$. La variable $N$ est bornée par $n$ : espérance et variance existent.

**Décomposition.** $N$ est un comptage. Soit $A_i$ l'événement « la personne $i$ retrouve son chapeau », c'est-à-dire $s(i) = i$. Alors $N = \mathbf{1}_{A_1} + \dots + \mathbf{1}_{A_n}$.

**Espérance.** Les permutations qui fixent $i$ permutent librement les $n - 1$ autres éléments : $P(A_i) = \frac{(n-1)!}{n!} = \frac{1}{n}$. Par linéarité,

$$E[N] = \sum_{i=1}^{n} P(A_i) = n \times \frac{1}{n} = 1.$$

**Variance.** En développant le carré, avec $\mathbf{1}_{A_i}^2 = \mathbf{1}_{A_i}$ et $\mathbf{1}_{A_i} \mathbf{1}_{A_j} = \mathbf{1}_{A_i \cap A_j}$ :

$$N^2 = \sum_{i=1}^{n} \mathbf{1}_{A_i} + 2 \sum_{i < j} \mathbf{1}_{A_i \cap A_j}.$$

Pour $i \ne j$, les permutations qui fixent $i$ et $j$ sont au nombre de $(n-2)!$ : $P(A_i \cap A_j) = \frac{(n-2)!}{n!} = \frac{1}{n(n-1)}$. Il y a $\binom{n}{2} = \frac{n(n-1)}{2}$ paires, donc

$$E[N^2] = 1 + 2 \times \frac{n(n-1)}{2} \times \frac{1}{n(n-1)} = 2, \qquad V(N) = E[N^2] - E[N]^2 = 2 - 1 = 1.$$

**Commentaires.** En moyenne, une personne retrouve son chapeau, quel que soit $n$, et l'écart type vaut $1$ lui aussi. Les $A_i$ ne sont pas indépendants, puisque $P(A_i \cap A_j) = \frac{1}{n(n-1)} \ne \frac{1}{n^2}$ : additionner les variances $V(\mathbf{1}_{A_i}) = \frac{1}{n}\big(1 - \frac{1}{n}\big)$ aurait donné $1 - \frac{1}{n}$, qui est faux. Contrôle pour $n = 2$ : $N$ vaut $0$ ou $2$ avec probabilité $\frac{1}{2}$ chacun, d'où $E[N] = 1$ et $V(N) = \frac{0 + 4}{2} - 1 = 1$. À aucun moment la loi de $N$ n'a été nécessaire.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const FOURIER_SERIES_COURSE: HandwrittenSheet = {
  notion: "fourier-series",
  kind: "course",
  content: {
    intro: r`La série de Fourier décompose un signal $2\pi$-périodique en somme de sinusoïdes de fréquences entières. Ses coefficients se calculent par des intégrales ; les théorèmes de convergence (Dirichlet, convergence normale) et l'égalité de Parseval en font aussi une machine à calculer des sommes de séries numériques.`,
    definitions: [
      {
        term: "Coefficients de Fourier",
        statement: r`Soit $f : \mathbb{R} \to \mathbb{C}$, $2\pi$-périodique et continue par morceaux. Ses **coefficients de Fourier exponentiels** sont, pour $n \in \mathbb{Z}$,
$$c_n(f) = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(t)\,e^{-int}\,dt.$$
Ses **coefficients trigonométriques** sont, pour $n \ge 0$, $a_n(f) = \frac{1}{\pi} \int_{-\pi}^{\pi} f(t) \cos(nt)\,dt$ et $b_n(f) = \frac{1}{\pi} \int_{-\pi}^{\pi} f(t) \sin(nt)\,dt$. On a $a_n = c_n + c_{-n}$ et $b_n = i\,(c_n - c_{-n})$.`,
      },
      {
        term: "Série de Fourier",
        statement: r`La **série de Fourier** de $f$ est la série de fonctions de sommes partielles
$$S_N(f)(x) = \sum_{n = -N}^{N} c_n e^{inx} = \frac{a_0}{2} + \sum_{n = 1}^{N} \big(a_n \cos(nx) + b_n \sin(nx)\big).$$
Le facteur $\frac{1}{2}$ devant $a_0$ vient de la convention choisie pour $a_n$ : $\frac{a_0}{2} = c_0$ est la valeur moyenne de $f$.`,
      },
      {
        term: "Fonction de classe C¹ par morceaux",
        statement: r`Une fonction $2\pi$-périodique est **de classe $C^1$ par morceaux** si $[-\pi, \pi]$ se découpe en un nombre fini d'intervalles sur chacun desquels elle se prolonge en une fonction de classe $C^1$ sur le segment fermé. Elle a alors en tout point $x$ une limite à gauche $f(x^-)$ et à droite $f(x^+)$.`,
      },
    ],
    theorems: [
      {
        name: "Parité",
        statement: r`Si $f$ est paire, $b_n = 0$ et $a_n = \frac{2}{\pi} \int_0^\pi f(t) \cos(nt)\,dt$. Si $f$ est impaire, $a_n = 0$ et $b_n = \frac{2}{\pi} \int_0^\pi f(t) \sin(nt)\,dt$.`,
      },
      {
        name: "Égalité de Parseval",
        statement: r`Pour $f$ continue par morceaux et $2\pi$-périodique,
$$\frac{1}{2\pi} \int_{-\pi}^{\pi} |f(t)|^2\,dt = \sum_{n \in \mathbb{Z}} |c_n|^2 = \frac{|a_0|^2}{4} + \frac{1}{2} \sum_{n \ge 1} \big(|a_n|^2 + |b_n|^2\big).$$
En particulier $c_n \to 0$ quand $|n| \to \infty$ (lemme de Riemann-Lebesgue).`,
        proofIdea: r`$S_N(f)$ est la projection orthogonale de $f$ sur l'espace des polynômes trigonométriques de degré $\le N$, pour le produit scalaire $\langle f, g \rangle = \frac{1}{2\pi} \int_{-\pi}^{\pi} \overline{f} g$ ; d'où l'inégalité de Bessel $\sum |c_n|^2 \le \|f\|^2$. L'égalité vient de la densité des polynômes trigonométriques (théorème de Fejér ou de Weierstrass).`,
      },
      {
        name: "Théorème de Dirichlet",
        statement: r`Si $f$ est $2\pi$-périodique et de classe $C^1$ par morceaux, alors pour tout $x \in \mathbb{R}$,
$$S_N(f)(x) \xrightarrow[N \to \infty]{} \frac{f(x^+) + f(x^-)}{2}.$$
En un point où $f$ est continue, la limite est $f(x)$.`,
        proofIdea: r`On écrit $S_N(f)(x) = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(x - t) D_N(t)\,dt$ avec le noyau de Dirichlet $D_N(t) = \frac{\sin((N + 1/2)t)}{\sin(t/2)}$, puis on conclut par le lemme de Riemann-Lebesgue, grâce à l'existence des dérivées à gauche et à droite.`,
      },
      {
        name: "Convergence normale",
        statement: r`Si $f$ est $2\pi$-périodique, **continue** et de classe $C^1$ par morceaux, alors $\sum_{n \in \mathbb{Z}} |c_n| < +\infty$ et la série de Fourier converge normalement, donc uniformément, vers $f$ sur $\mathbb{R}$.`,
        proofIdea: r`Une intégration par parties donne $c_n(f') = in\,c_n(f)$, puis $|c_n(f)| \le \frac{1}{2}\left( \frac{1}{n^2} + |c_n(f')|^2 \right)$ pour $n \neq 0$, et $\sum |c_n(f')|^2$ converge par Parseval appliqué à $f'$.`,
      },
    ],
    examples: [
      {
        statement: r`La fonction impaire $f$, $2\pi$-périodique, valant $x$ sur $]-\pi, \pi[$ et $0$ en $\pi$.`,
        explanation: r`$a_n = 0$ et $b_n = \frac{2}{\pi} \int_0^\pi t \sin(nt)\,dt = \frac{2(-1)^{n+1}}{n}$. Par Dirichlet en $x = \frac{\pi}{2}$, où $f$ est continue : $\frac{\pi}{2} = 2 \sum_{k \ge 0} \frac{(-1)^k}{2k + 1}$, soit $\sum_{k \ge 0} \frac{(-1)^k}{2k + 1} = \frac{\pi}{4}$. Par Parseval : $\frac{1}{2\pi} \int_{-\pi}^{\pi} t^2\,dt = \frac{\pi^2}{3} = \frac{1}{2} \sum_{n \ge 1} \frac{4}{n^2}$, d'où $\sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
      },
      {
        statement: r`En un saut, la série converge vers la moyenne des limites, et jamais uniformément.`,
        explanation: r`Pour la fonction précédente, en $x = \pi$ : $S_N(f)(\pi) = 0 = \frac{\pi + (-\pi)}{2}$ pour tout $N$. Les $S_N(f)$ sont continues et $f$ ne l'est pas : la convergence ne peut pas être uniforme ; près du saut, les sommes partielles dépassent de près de $9\,\%$ de la hauteur du saut (phénomène de Gibbs).`,
      },
    ],
  },
};

export const FOURIER_SERIES_METHOD: HandwrittenSheet = {
  notion: "fourier-series",
  kind: "method",
  content: {
    goal: r`Calculer la série de Fourier d'une fonction périodique donnée, justifier sa convergence et en déduire la somme de séries numériques.`,
    whenToUse: r`Une fonction périodique définie par morceaux (créneau, dent de scie, $|x|$, $x^2$…) ; une somme du type $\sum \frac{1}{n^2}$, $\sum \frac{(-1)^n}{n^2}$ ou $\sum \frac{1}{n^4}$ à calculer.`,
    steps: [
      {
        title: "Fixer la période et la parité",
        detail: r`Définir $f$ sur une période, de préférence $[-\pi, \pi]$, et repérer sa parité : une fonction paire n'a que des $a_n$, une impaire que des $b_n$. Cela divise le travail par deux.`,
      },
      {
        title: "Calculer les coefficients",
        detail: r`Calculer $a_0$ à part (la formule générale divise souvent par $n$). Pour $n \ge 1$, intégrer par parties, avec $\cos(n\pi) = (-1)^n$ et $\sin(n\pi) = 0$.`,
      },
      {
        title: "Justifier la convergence",
        detail: r`$f$ continue et $C^1$ par morceaux : convergence normale vers $f$. $f$ seulement $C^1$ par morceaux : convergence simple, vers $\frac{f(x^+) + f(x^-)}{2}$ en chaque point (Dirichlet). Parseval ne demande que la continuité par morceaux.`,
      },
      {
        title: "Spécialiser",
        detail: r`Évaluer l'égalité en un point bien choisi ($0$, $\frac{\pi}{2}$, $\pi$) où les cosinus et sinus valent $0$ ou $\pm 1$ ; ou appliquer Parseval, qui donne des sommes de carrés de coefficients.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Oublier le facteur $\frac{1}{2}$ devant $a_0$, ou les facteurs de Parseval : avec les $a_n, b_n$, c'est $\frac{|a_0|^2}{4} + \frac{1}{2}\sum_{n \ge 1}(|a_n|^2 + |b_n|^2)$ qui égale la moyenne de $|f|^2$.`,
      },
      {
        statement: "Écrire $S(x) = f(x)$ en un point de discontinuité.",
        counterexample: r`Pour le créneau valant $1$ sur $]0, \pi[$ et $-1$ sur $]-\pi, 0[$, la série de Fourier vaut $0$ en $x = 0$, quelle que soit la valeur choisie pour $f(0)$.`,
      },
      {
        statement: "Invoquer la convergence normale pour une fonction discontinue : elle est impossible, puisque la limite uniforme de fonctions continues est continue.",
      },
    ],
    workedExample: {
      statement: r`Soit $f$ la fonction $2\pi$-périodique valant $x^2$ sur $[-\pi, \pi]$. Calculer sa série de Fourier et en déduire $\sum_{n \ge 1} \frac{1}{n^2}$, $\sum_{n \ge 1} \frac{(-1)^{n+1}}{n^2}$ et $\sum_{n \ge 1} \frac{1}{n^4}$.`,
      solution: r`$f$ est paire : $b_n = 0$. D'abord $a_0 = \frac{2}{\pi} \int_0^\pi t^2\,dt = \frac{2\pi^2}{3}$. Pour $n \ge 1$, deux intégrations par parties donnent

$$a_n = \frac{2}{\pi} \int_0^\pi t^2 \cos(nt)\,dt = \frac{4(-1)^n}{n^2}.$$

$f$ est continue (car $f(-\pi) = f(\pi)$) et $C^1$ par morceaux : sa série de Fourier converge normalement vers $f$, et pour $x \in [-\pi, \pi]$,

$$x^2 = \frac{\pi^2}{3} + 4 \sum_{n \ge 1} \frac{(-1)^n}{n^2} \cos(nx).$$

- En $x = \pi$, $\cos(n\pi) = (-1)^n$ : $\pi^2 = \frac{\pi^2}{3} + 4 \sum \frac{1}{n^2}$, d'où $\sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.
- En $x = 0$ : $0 = \frac{\pi^2}{3} + 4 \sum \frac{(-1)^n}{n^2}$, d'où $\sum_{n \ge 1} \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}$.
- Parseval : $\frac{1}{2\pi} \int_{-\pi}^{\pi} t^4\,dt = \frac{\pi^4}{5} = \frac{a_0^2}{4} + \frac{1}{2} \sum_{n \ge 1} a_n^2 = \frac{\pi^4}{9} + 8 \sum_{n \ge 1} \frac{1}{n^4}$, d'où $\sum_{n \ge 1} \frac{1}{n^4} = \frac{1}{8}\left(\frac{\pi^4}{5} - \frac{\pi^4}{9}\right) = \frac{\pi^4}{90}$.`,
    },
  },
};

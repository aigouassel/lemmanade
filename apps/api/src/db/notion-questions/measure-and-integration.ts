import { wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const MEASURE_AND_INTEGRATION_QUESTIONS: NotionQuestion[] = [
  // ── dominated-convergence ──
  {
    notions: ["dominated-convergence"],
    level: "L3",
    domain: "measure-and-integration",
    statement: r`Calculer $\displaystyle\lim_{n \to +\infty} \int_0^{+\infty} \frac{|\sin x|^n}{x^2}\,dx$.`,
    solution: r`$0$`,
    explanation: r`Pour $x$ hors de l'ensemble négligeable $\{\frac{\pi}{2} + k\pi\}$, $|\sin x| < 1$ et l'intégrande tend vers $0$. Pour $n \ge 2$, $\frac{|\sin x|^n}{x^2} \le \frac{\sin^2 x}{x^2} \le \min\big(1, \frac{1}{x^2}\big)$, fonction intégrable sur $]0, +\infty[$. La convergence dominée donne la limite $0$. Pour $n = 1$, l'intégrale diverge en $0$ ; la domination n'a besoin de valoir qu'à partir d'un rang.`,
    references: [
      wp("Théorème de convergence dominée", "topic", "L'énoncé du théorème : convergence presque partout et domination par une fonction intégrable indépendante de $n$."),
    ],
  },
  {
    notions: ["dominated-convergence"],
    level: "L3",
    domain: "measure-and-integration",
    statement: r`La suite $f_n(x) = n^2 x\,e^{-nx}$ tend simplement vers $0$ sur $[0, 1]$. Que vaut $\displaystyle\lim_{n \to +\infty} \int_0^1 f_n(x)\,dx$ ?`,
    solution: r`$1$`,
    explanation: r`Avec $u = nx$, $\int_0^1 n^2 x\,e^{-nx}\,dx = \int_0^n u\,e^{-u}\,du = 1 - (n + 1)e^{-n} \to 1 \neq 0$. La convergence dominée ne s'applique donc pas : en effet, pour $x \in\, ]0, 1]$ et $n = \lceil 1/x \rceil$, on a $\frac{1}{x} \le n \le \frac{2}{x}$, donc $f_n(x) \ge \frac{1}{x^2} \cdot x \cdot e^{-2} = \frac{1}{e^2 x}$ : toute fonction dominante majore $\frac{1}{e^2 x}$, qui n'est pas intégrable près de $0$.`,
    references: [
      wp("Théorème de convergence dominée", "topic", "Le théorème et des exemples où l'absence de domination empêche l'interversion limite-intégrale."),
    ],
  },
  // ── fubini-tonelli ──
  {
    notions: ["fubini-tonelli"],
    level: "L3",
    domain: "measure-and-integration",
    statement: r`Calculer $\displaystyle\iint_{[0, 1]^2} \frac{dx\,dy}{1 - xy}$.`,
    solution: r`$\dfrac{\pi^2}{6}$`,
    explanation: r`Pour $(x, y) \in [0, 1[^2$, $\frac{1}{1 - xy} = \sum_{k \ge 0} x^k y^k$, série de fonctions positives. Par Tonelli (pour la somme et l'intégrale, puis pour l'intégrale double), $\iint \frac{dx\,dy}{1 - xy} = \sum_{k \ge 0} \int_0^1 x^k\,dx \int_0^1 y^k\,dy = \sum_{k \ge 0} \frac{1}{(k + 1)^2} = \frac{\pi^2}{6}$.`,
    references: [
      wp("Théorème de Fubini", "topic", "Les théorèmes de Fubini et de Tonelli, et l'interversion somme-intégrale pour des fonctions positives."),
      wp("Problème de Bâle", "question", "La valeur $\\sum 1/n^2 = \\pi^2/6$, dont ce calcul d'intégrale double donne une démonstration classique."),
    ],
  },
  {
    notions: ["fubini-tonelli"],
    level: "L3",
    domain: "measure-and-integration",
    statement: r`Pour $f(x, y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ sur $]0, 1[^2$, on a $\displaystyle\int_0^1 \Big(\int_0^1 f(x, y)\,dy\Big) dx = \frac{\pi}{4}$. Que vaut l'intégrale dans l'autre ordre, $\displaystyle\int_0^1 \Big(\int_0^1 f(x, y)\,dx\Big) dy$ ?`,
    solution: r`$-\dfrac{\pi}{4}$`,
    explanation: r`$f(y, x) = -f(x, y)$ : l'autre ordre donne l'opposé, $-\frac{\pi}{4}$. (Directement, $\int_0^1 f(x, y)\,dx = \big[\frac{-x}{x^2 + y^2}\big]_0^1 = -\frac{1}{1 + y^2}$.) Les deux intégrales itérées diffèrent, ce qui prouve que $f$ n'est pas intégrable sur $]0, 1[^2$ : Fubini ne s'applique pas, et en effet $\iint |f| = +\infty$.`,
    references: [
      wp("Théorème de Fubini", "topic", "L'hypothèse d'intégrabilité du théorème de Fubini et des contre-exemples lorsqu'elle manque."),
    ],
  },
  // ── modes-of-convergence ──
  {
    notions: ["modes-of-convergence"],
    level: "M1",
    domain: "measure-and-integration",
    statement: r`Sur $\mathbb{R}$ muni de la mesure de Lebesgue, la suite $f_n = \mathbf{1}_{[n, n+1]}$ converge-t-elle en mesure vers $0$ ?`,
    solution: r`Non.`,
    explanation: r`$\lambda(|f_n| > \frac{1}{2}) = \lambda([n, n + 1]) = 1$ pour tout $n$. Pourtant $f_n \to 0$ en tout point : sans mesure finie, la convergence presque partout n'entraîne pas la convergence en mesure. La suite ne converge en mesure vers aucune fonction : une limite en mesure serait limite presque partout d'une sous-suite, donc nulle.`,
    references: [
      wp("Convergence en mesure", "topic", "Définition de la convergence en mesure et comparaison avec la convergence presque partout, selon que la mesure est finie ou non."),
    ],
  },
  {
    notions: ["modes-of-convergence"],
    level: "M1",
    domain: "measure-and-integration",
    statement: r`Sur $[0, 1]$, la suite $f_n(x) = x^n$ converge-t-elle uniformément vers $0$ en dehors d'ensembles de mesure arbitrairement petite ? Uniformément sur $[0, 1[$ ?`,
    solution: r`Oui en dehors d'ensembles de mesure arbitrairement petite ; non sur $[0, 1[$.`,
    explanation: r`Pour $\delta \in\, ]0, 1[$, $\sup_{[0, 1 - \delta]} x^n = (1 - \delta)^n \to 0$ : convergence uniforme hors de $]1 - \delta, 1]$, de mesure $\delta$, comme l'annonce le théorème d'Egorov. Sur $[0, 1[$, $\sup_{[0, 1[} x^n = 1$ pour tout $n$ : pas de convergence uniforme. Retirer un ensemble de mesure nulle $N$ ne suffit pas : $[0, 1] \setminus N$ contient des points arbitrairement proches de $1$, où $x^n$ est proche de $1$.`,
    references: [
      wp("Théorème d'Egoroff", "topic", "Sur un espace de mesure finie, la convergence presque partout entraîne la convergence uniforme hors d'un ensemble de mesure arbitrairement petite."),
    ],
  },
];

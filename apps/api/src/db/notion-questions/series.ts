import { exo7, wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const SERIES_QUESTIONS: NotionQuestion[] = [
  // ── positive-series-comparison ──
  {
    notions: ["positive-series-comparison", "riemann-series"],
    level: "L1-L2",
    domain: "series",
    statement: r`Quelle est la nature de la série $\displaystyle \sum_{n \ge 1} \left(1 - \cos \frac{1}{\sqrt n}\right)$ ?`,
    solution: r`Elle diverge.`,
    explanation: r`Le terme général est positif et, comme $1 - \cos u \sim \frac{u^2}{2}$ en $0$, il est équivalent à $\frac{1}{2n}$. La série harmonique diverge, donc la série diverge par équivalence de termes positifs.`,
    references: [
      exo7("series", "Séries (cours Exo7)", "Séries à termes positifs : théorèmes de comparaison et règle des équivalents."),
      wp("Série de Riemann", "topic", "Les séries $\\sum 1/n^\\alpha$, de référence pour les comparaisons : ici $\\alpha = 1$, la série harmonique."),
    ],
  },
  {
    notions: ["positive-series-comparison", "riemann-series"],
    level: "L1-L2",
    domain: "series",
    statement: r`Pour quels réels $\alpha$ la série $\displaystyle \sum_{n \ge 1} \left(\sqrt{n^2 + 1} - n\right)^\alpha$ converge-t-elle ?`,
    solution: r`Pour $\alpha > 1$.`,
    explanation: r`Par la quantité conjuguée, $\sqrt{n^2 + 1} - n = \frac{1}{\sqrt{n^2 + 1} + n} \sim \frac{1}{2n}$, qui est strictement positif. Donc le terme général, positif, est équivalent à $\frac{1}{2^\alpha n^\alpha}$ : la série converge si et seulement si $\alpha > 1$ (séries de Riemann).`,
    references: [
      exo7("series", "Séries (cours Exo7)", "Comparaison des séries à termes positifs et séries de Riemann."),
    ],
  },
  // ── power-series ──
  {
    notions: ["power-series", "ratio-test"],
    level: "L1-L2",
    domain: "series",
    statement: r`Quel est le rayon de convergence de la série entière $\displaystyle \sum_{n \ge 0} \binom{2n}{n} z^n$ ?`,
    solution: r`$R = \dfrac{1}{4}$`,
    explanation: r`Avec $a_n = \binom{2n}{n} = \frac{(2n)!}{(n!)^2}$, on a $\frac{a_{n+1}}{a_n} = \frac{(2n + 2)(2n + 1)}{(n + 1)^2} \to 4$. Par la règle de d'Alembert, $R = \frac{1}{4}$.`,
    references: [
      wp("Rayon de convergence", "topic", "Définition du rayon de convergence d'une série entière et méthodes de calcul, dont la règle de d'Alembert."),
    ],
  },
  {
    notions: ["power-series"],
    level: "L1-L2",
    domain: "series",
    statement: r`Quel est le rayon de convergence de la série entière $\displaystyle \sum_{n \ge 0} \sin(n)\,z^n$ ?`,
    solution: r`$R = 1$`,
    explanation: r`La suite $(\sin n)$ est bornée, donc $(\sin(n)\,1^n)$ l'est : $R \ge 1$. Mais $\sin n$ ne tend pas vers $0$, donc la série diverge grossièrement en $z = 1$, ce qui donne $R \le 1$. La règle de d'Alembert ne s'applique pas ici : $\frac{\sin(n+1)}{\sin n}$ n'a pas de limite.`,
    references: [
      wp("Série entière", "topic", "Séries entières, lemme d'Abel et rayon de convergence défini par le caractère borné de $(a_n r^n)$."),
      wp("Rayon de convergence", "question", "Le rayon comme borne supérieure des $r$ pour lesquels $(a_n r^n)$ est bornée : c'est cette définition qui conclut ici."),
    ],
  },
  // ── fourier-series ──
  {
    notions: ["fourier-series"],
    level: "L3",
    domain: "series",
    statement: r`Soit $f$ la fonction $2\pi$-périodique valant $|x|$ sur $[-\pi, \pi]$. Calculer ses coefficients de Fourier $a_n$ pour $n \ge 1$ (avec $a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(t)\cos(nt)\,dt$).`,
    solution: r`$a_n = \dfrac{2\big((-1)^n - 1\big)}{\pi n^2}$ : $a_n = 0$ pour $n$ pair, $a_n = -\dfrac{4}{\pi n^2}$ pour $n$ impair.`,
    explanation: r`$f$ est paire, donc $a_n = \frac{2}{\pi} \int_0^\pi t \cos(nt)\,dt$. Une intégration par parties donne $\int_0^\pi t \cos(nt)\,dt = \left[\frac{t \sin(nt)}{n}\right]_0^\pi - \int_0^\pi \frac{\sin(nt)}{n}\,dt = \frac{(-1)^n - 1}{n^2}$.`,
    references: [
      wp("Série de Fourier", "topic", "Définition des coefficients de Fourier, cas des fonctions paires et impaires, et exemples classiques."),
    ],
  },
  {
    notions: ["fourier-series", "dirichlet-theorem-fourier"],
    level: "L3",
    domain: "series",
    statement: r`Soit $f$ la fonction $2\pi$-périodique valant $e^x$ sur $[-\pi, \pi[$. Vers quelle valeur sa série de Fourier converge-t-elle au point $x = \pi$ ?`,
    solution: r`$\cosh \pi = \dfrac{e^{\pi} + e^{-\pi}}{2}$`,
    explanation: r`$f$ est de classe $C^1$ par morceaux. En $\pi$, elle a pour limite à gauche $e^{\pi}$ et pour limite à droite $f(-\pi^+) = e^{-\pi}$, par périodicité. Le théorème de Dirichlet donne la moyenne des deux : $\frac{e^{\pi} + e^{-\pi}}{2} = \cosh \pi$, et non $f(\pi) = e^{-\pi}$.`,
    references: [
      wp("Théorème de Dirichlet (séries de Fourier)", "topic", "Convergence ponctuelle de la série de Fourier d'une fonction $C^1$ par morceaux vers la demi-somme des limites à gauche et à droite."),
      wp("Série de Fourier", "topic", "Coefficients, théorèmes de convergence et égalité de Parseval."),
    ],
  },
];

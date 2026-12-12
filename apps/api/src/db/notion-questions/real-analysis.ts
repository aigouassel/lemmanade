import { exo7, wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const REAL_ANALYSIS_QUESTIONS: NotionQuestion[] = [
  // ── rolle-mean-value ──
  {
    notions: ["rolle-mean-value"],
    level: "L1-L2",
    domain: "real-analysis",
    statement: r`Soit $P \in \mathbb{R}[X]$ de degré $n \ge 2$, dont les $n$ racines sont réelles et distinctes. Combien de racines réelles distinctes le polynôme $P'$ possède-t-il ?`,
    solution: r`Exactement $n - 1$.`,
    explanation: r`Notons $x_1 < \dots < x_n$ les racines de $P$. Le théorème de Rolle, appliqué sur chaque $[x_i, x_{i+1}]$, fournit une racine de $P'$ dans $]x_i, x_{i+1}[$ : cela fait $n - 1$ racines distinctes, puisque ces intervalles ouverts sont disjoints. Comme $P'$ est de degré $n - 1$, il n'en a pas d'autre.`,
    references: [
      wp("Théorème de Rolle", "topic", "Énoncé du théorème de Rolle, sa preuve par le théorème des bornes atteintes et ses applications aux racines des polynômes."),
      exo7("derivee", "Dérivée d'une fonction (cours Exo7)", "Cours de L1 : théorème de Rolle et théorème des accroissements finis, avec exercices d'application."),
    ],
  },
  {
    notions: ["rolle-mean-value", "function-limits"],
    level: "L1-L2",
    domain: "real-analysis",
    statement: r`Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable telle que $f'(x) \to \ell \in \mathbb{R}$ quand $x \to +\infty$. Que vaut $\displaystyle \lim_{x \to +\infty} \big(f(x + 1) - f(x)\big)$ ?`,
    solution: r`$\ell$`,
    explanation: r`Par les accroissements finis sur $[x, x + 1]$, il existe $c_x \in \, ]x, x + 1[$ tel que $f(x + 1) - f(x) = f'(c_x)$. Quand $x \to +\infty$, $c_x \to +\infty$, donc $f'(c_x) \to \ell$.`,
    references: [
      wp("Théorème des accroissements finis", "topic", "Énoncé, interprétation géométrique (tangente parallèle à la corde) et inégalité des accroissements finis."),
    ],
  },
  // ── improper-integrals ──
  {
    notions: ["improper-integrals"],
    level: "L1-L2",
    domain: "real-analysis",
    statement: r`Pour quelles valeurs du réel $\alpha$ l'intégrale $\displaystyle \int_0^{+\infty} \frac{dt}{t^\alpha\,(1 + t)}$ converge-t-elle ?`,
    solution: r`Pour $0 < \alpha < 1$.`,
    explanation: r`L'intégrande est positive. En $0$, elle est équivalente à $\frac{1}{t^\alpha}$ : convergence si et seulement si $\alpha < 1$. En $+\infty$, elle est équivalente à $\frac{1}{t^{\alpha + 1}}$ : convergence si et seulement si $\alpha + 1 > 1$, soit $\alpha > 0$. Il faut les deux.`,
    references: [
      wp("Intégrale impropre", "topic", "Définition de la convergence d'une intégrale impropre et critères de comparaison pour les fonctions positives, dont les intégrales de Riemann."),
    ],
  },
  {
    notions: ["improper-integrals"],
    level: "L1-L2",
    domain: "real-analysis",
    statement: r`L'intégrale $\displaystyle \int_1^{+\infty} \frac{\sin t}{t}\,dt$ est-elle convergente ? Est-elle absolument convergente ?`,
    solution: r`Elle converge, mais pas absolument.`,
    explanation: r`Une intégration par parties donne $\int_1^x \frac{\sin t}{t}\,dt = \cos 1 - \frac{\cos x}{x} - \int_1^x \frac{\cos t}{t^2}\,dt$, et la dernière intégrale converge absolument : l'intégrale converge. En revanche $\frac{|\sin t|}{t} \ge \frac{\sin^2 t}{t} = \frac{1}{2t} - \frac{\cos 2t}{2t}$, où $\int_1^{+\infty} \frac{dt}{2t}$ diverge et $\int_1^{+\infty} \frac{\cos 2t}{2t}\,dt$ converge : $\int_1^{+\infty} \frac{|\sin t|}{t}\,dt$ diverge.`,
    references: [
      wp("Intégrale de Dirichlet", "question", "L'intégrale de $\\sin t / t$ sur $]0, +\\infty[$, qui vaut $\\pi/2$ : exemple type d'intégrale semi-convergente."),
      wp("Intégrale impropre", "topic", "Convergence absolue et semi-convergence des intégrales impropres."),
    ],
  },
  // ── function-sequences ──
  {
    notions: ["function-sequences"],
    level: "L1-L2",
    domain: "real-analysis",
    statement: r`La suite de fonctions $f_n(x) = x^n (1 - x)$ converge-t-elle uniformément sur $[0, 1]$ ?`,
    solution: r`Oui, vers la fonction nulle.`,
    explanation: r`La limite simple est $0$ (pour $x = 1$, $f_n(1) = 0$). L'étude de $f_n$ montre que son maximum sur $[0, 1]$ est atteint en $x_n = \frac{n}{n + 1}$ : $\|f_n\|_\infty = \left(\frac{n}{n + 1}\right)^n \frac{1}{n + 1} \le \frac{1}{n + 1} \to 0$. La convergence est uniforme, contrairement à celle de $x^n$.`,
    references: [
      wp("Convergence uniforme", "topic", "Définition de la convergence uniforme d'une suite de fonctions, comparaison avec la convergence simple et exemples."),
    ],
  },
  {
    notions: ["function-sequences", "riemann-integral"],
    level: "L1-L2",
    domain: "real-analysis",
    statement: r`Soit $f_n(x) = n^2 x\,e^{-n x}$ sur $[0, 1]$. Donner la limite simple de $(f_n)$ et la limite de $\displaystyle \int_0^1 f_n(x)\,dx$. La convergence est-elle uniforme ?`,
    solution: r`Limite simple nulle ; $\int_0^1 f_n \to 1$ ; la convergence n'est pas uniforme.`,
    explanation: r`Pour $x > 0$, $n^2 x e^{-nx} \to 0$ par croissances comparées, et $f_n(0) = 0$. Le changement de variable $u = nx$ donne $\int_0^1 f_n = \int_0^n u e^{-u}\,du = 1 - (n + 1)e^{-n} \to 1 \neq \int_0^1 0$. Si la convergence était uniforme sur le segment $[0, 1]$, les intégrales convergeraient vers $0$ : elle ne l'est donc pas (d'ailleurs $f_n(1/n) = n/e \to +\infty$).`,
    references: [
      wp("Convergence uniforme", "topic", "Le passage à la limite sous l'intégrale sur un segment, justifié par la convergence uniforme."),
      wp("Croissance comparée", "question", "Les limites du type $n^a e^{-nx} \\to 0$ utilisées pour la limite simple."),
    ],
  },
];

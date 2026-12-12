import { exo7, wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const ODES_QUESTIONS: NotionQuestion[] = [
  // ── second-order-constant-coefficients ──
  {
    notions: ["second-order-constant-coefficients"],
    level: "L1-L2",
    domain: "odes",
    statement: r`Résoudre sur $\mathbb{R}$ le problème $y'' + 2y' + 5y = 0$, $y(0) = 0$, $y'(0) = 2$.`,
    solution: r`$y(x) = e^{-x}\sin(2x)$`,
    explanation: r`L'équation caractéristique $r^2 + 2r + 5 = 0$ a pour racines $-1 \pm 2i$, d'où $y(x) = e^{-x}\left(\lambda\cos(2x) + \mu\sin(2x)\right)$. $y(0) = \lambda = 0$, puis $y'(0) = -\lambda + 2\mu = 2$ donne $\mu = 1$.`,
    references: [
      exo7("equadiff", "Équations différentielles (cours Exo7)", "Équations linéaires du second ordre à coefficients constants : équation caractéristique et cas $\\Delta < 0$."),
      wp("Équation différentielle linéaire d'ordre deux", "topic", "Résolution de l'équation homogène selon le signe du discriminant de l'équation caractéristique."),
    ],
  },
  {
    notions: ["second-order-constant-coefficients"],
    level: "L1-L2",
    domain: "odes",
    statement: r`Donner une solution particulière sur $\mathbb{R}$ de l'équation $y'' + y = \cos x$.`,
    solution: r`$y_p(x) = \dfrac{x}{2}\sin x$ (à une solution de $y'' + y = 0$ près).`,
    explanation: r`$\cos x = \operatorname{Re}(e^{ix})$ et $i$ est racine simple de $r^2 + 1 = 0$ : c'est une résonance, on cherche $y = cx\,e^{ix}$. Alors $y'' + y = 2ic\,e^{ix}$, d'où $c = \frac{1}{2i}$ et $y = -\frac{i}{2}x e^{ix}$, de partie réelle $\frac{x}{2}\sin x$. Vérification : $\left(\frac{x}{2}\sin x\right)'' = \cos x - \frac{x}{2}\sin x$.`,
    references: [
      wp("Équation différentielle linéaire d'ordre deux", "topic", "Recherche d'une solution particulière pour un second membre exponentielle-polynôme, y compris quand l'exposant est racine de l'équation caractéristique."),
      exo7("equadiff", "Équations différentielles (cours Exo7)", "Second membre de la forme $P(x)e^{mx}$ ou trigonométrique, et principe de superposition."),
    ],
  },
  // ── cauchy-lipschitz ──
  {
    notions: ["cauchy-lipschitz"],
    level: "L3",
    domain: "odes",
    statement: r`Soit $y$ une solution sur $\mathbb{R}$ de $y' = \sin(y)$ telle que $y(0) = \pi$. Que vaut $y$ ?`,
    solution: r`$y$ est constante, égale à $\pi$.`,
    explanation: r`$y \mapsto \sin y$ est de classe $C^1$ : le théorème de Cauchy-Lipschitz donne l'unicité de la solution du problème de Cauchy en $(0, \pi)$. Or la constante $\pi$ est solution, puisque $\sin\pi = 0$. Donc $y = \pi$.`,
    references: [
      wp("Théorème de Cauchy-Lipschitz", "topic", "L'énoncé du théorème : existence et unicité d'une solution maximale pour un problème de Cauchy à second membre localement lipschitzien."),
    ],
  },
  {
    notions: ["cauchy-lipschitz"],
    level: "L3",
    domain: "odes",
    statement: r`Soit $f : \mathbb{R} \to \mathbb{R}$ de classe $C^1$ et $y$ une solution **non constante** de $y' = f(y)$ sur un intervalle. La dérivée $y'$ peut-elle s'annuler ?`,
    solution: r`Non : $y'$ ne s'annule jamais, et $y$ est strictement monotone.`,
    explanation: r`Si $y'(t_0) = 0$, alors $f(y(t_0)) = 0$ : la constante $c = y(t_0)$ est solution, et elle vaut $y(t_0)$ en $t_0$. Par l'unicité de Cauchy-Lipschitz, $y = c$ sur tout l'intervalle, ce qui est exclu. $y'$ est continue et ne s'annule pas : elle garde un signe constant.`,
    references: [
      wp("Théorème de Cauchy-Lipschitz", "topic", "L'unicité des solutions, et sa conséquence : deux solutions qui coïncident en un instant coïncident partout."),
      wp("Équation différentielle autonome", "question", "Les équations $y' = f(y)$, leurs points d'équilibre et la monotonie des solutions non constantes."),
    ],
  },
  // ── lyapunov-stability ──
  {
    notions: ["lyapunov-stability"],
    level: "M1",
    domain: "odes",
    statement: r`L'équilibre $(0, 0)$ du système $x' = y$, $y' = -2x - 3y + x^2$ est-il asymptotiquement stable, stable sans l'être asymptotiquement, ou instable ?`,
    solution: r`Asymptotiquement stable.`,
    explanation: r`La jacobienne en $(0, 0)$ est $\begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}$, de polynôme caractéristique $\lambda^2 + 3\lambda + 2 = (\lambda + 1)(\lambda + 2)$. Ses valeurs propres $-1$ et $-2$ sont négatives : le théorème de linéarisation conclut à la stabilité asymptotique, le terme $x^2$ étant d'ordre $2$.`,
    references: [
      wp("Stabilité de Liapounov", "topic", "Définitions de la stabilité et de la stabilité asymptotique d'un équilibre, et critère par linéarisation."),
    ],
  },
  {
    notions: ["lyapunov-stability"],
    level: "M1",
    domain: "odes",
    statement: r`Pour quelles valeurs du réel $a$ l'équilibre $(0, 0)$ du système $x' = ax + y - x^3$, $y' = -x + ay - y^3$ est-il asymptotiquement stable ?`,
    solution: r`Pour $a \le 0$.`,
    explanation: r`La jacobienne en $(0, 0)$ a pour valeurs propres $a \pm i$. Si $a < 0$ : asymptotiquement stable par linéarisation ; si $a > 0$ : instable. Pour $a = 0$, la linéarisation ne conclut pas, mais $V = x^2 + y^2$ donne $\dot V = 2x(y - x^3) + 2y(-x - y^3) = -2(x^4 + y^4) < 0$ hors de l'origine : asymptotiquement stable par le théorème de Lyapunov.`,
    references: [
      wp("Fonction de Liapounov", "topic", "Fonctions de Lyapunov et théorème de Lyapunov, pour les équilibres où la linéarisation ne suffit pas."),
      wp("Stabilité de Liapounov", "question", "Le critère de linéarisation et son cas limite, quand une valeur propre a une partie réelle nulle."),
    ],
  },
];

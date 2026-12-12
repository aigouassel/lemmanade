import { wp } from "../references.ts";
import type { NotionQuestion } from "./define.ts";

const r = String.raw;

export const TOPOLOGY_QUESTIONS: NotionQuestion[] = [
  // ── normed-spaces ──
  {
    notions: ["normed-spaces"],
    level: "L1-L2",
    domain: "topology",
    statement: r`L'application $N(x, y) = |x + y| + |x - y|$ est-elle une norme sur $\mathbb{R}^2$ ? Si oui, l'exprimer à l'aide d'une norme usuelle.`,
    solution: r`Oui : $N = 2\,\|\cdot\|_\infty$.`,
    explanation: r`Pour deux réels $a, b$, $|a + b| + |a - b| = 2\max(|a|, |b|)$ : si $|a| \ge |b|$, $a + b$ et $a - b$ ont le signe de $a$ (ou l'un est nul), et leurs valeurs absolues s'ajoutent en $2|a|$. Donc $N(x, y) = 2\max(|x|, |y|) = 2\,\|(x, y)\|_\infty$, qui est une norme.`,
    references: [
      wp("Norme (mathématiques)", "topic", "Les trois axiomes d'une norme et les normes usuelles $\\|\\cdot\\|_1$, $\\|\\cdot\\|_2$, $\\|\\cdot\\|_\\infty$ sur $\\mathbb{R}^n$."),
    ],
  },
  {
    notions: ["normed-spaces"],
    level: "L1-L2",
    domain: "topology",
    statement: r`Dans $\mathbb{R}^n$, quelle est la plus petite constante $C$ telle que $\|x\|_1 \le C\,\|x\|_2$ pour tout $x$ ?`,
    solution: r`$C = \sqrt{n}$.`,
    explanation: r`Par l'inégalité de Cauchy-Schwarz, $\|x\|_1 = \sum_i |x_i| \cdot 1 \le \big(\sum_i |x_i|^2\big)^{1/2} \sqrt{n} = \sqrt{n}\,\|x\|_2$. Pour $x = (1, \dots, 1)$, $\|x\|_1 = n$ et $\|x\|_2 = \sqrt{n}$ : l'égalité est atteinte, donc aucune constante plus petite ne convient.`,
    references: [
      wp("Inégalité de Cauchy-Schwarz", "question", "L'inégalité utilisée pour la majoration, avec son cas d'égalité (vecteurs colinéaires)."),
      wp("Norme (mathématiques)", "topic", "Les normes usuelles de $\\mathbb{R}^n$ et leurs comparaisons."),
    ],
  },
  // ── compactness ──
  {
    notions: ["compactness"],
    level: "L3",
    domain: "topology",
    statement: r`La partie $K = \{(x, y) \in \mathbb{R}^2 : x^2 + xy + y^2 \le 1\}$ est-elle compacte ?`,
    solution: r`Oui : elle est fermée et bornée.`,
    explanation: r`$K$ est fermée, image réciproque de $]-\infty, 1]$ par une fonction continue. Elle est bornée car $x^2 + xy + y^2 - \frac{1}{2}(x^2 + y^2) = \frac{1}{2}(x + y)^2 \ge 0$ : sur $K$, $x^2 + y^2 \le 2$. Dans $\mathbb{R}^2$, fermé et borné équivaut à compact.`,
    references: [
      wp("Théorème de Borel-Lebesgue", "topic", "Les compacts de $\\mathbb{R}^n$ sont exactement les fermés bornés."),
      wp("Compacité (mathématiques)", "topic", "Définition de la compacité et propriétés générales des compacts."),
    ],
  },
  {
    notions: ["compactness"],
    level: "L3",
    domain: "topology",
    statement: r`Soit $(X, d)$ un espace métrique compact non vide et $f : X \to X$ telle que $d(f(x), f(y)) < d(x, y)$ pour tous $x \neq y$. L'application $f$ a-t-elle nécessairement un point fixe ?`,
    solution: r`Oui, et il est unique.`,
    explanation: r`$g(x) = d(x, f(x))$ est continue ($f$ est $1$-lipschitzienne) sur le compact $X$ : elle atteint son minimum en un $x_0$. Si $f(x_0) \neq x_0$, alors $g(f(x_0)) = d(f(x_0), f(f(x_0))) < d(x_0, f(x_0)) = g(x_0)$, ce qui contredit la minimalité : $f(x_0) = x_0$. Deux points fixes distincts $a, b$ donneraient $d(a, b) = d(f(a), f(b)) < d(a, b)$. Sans compacité, c'est faux : $x \mapsto \sqrt{x^2 + 1}$ sur $\mathbb{R}$ vérifie l'hypothèse sans point fixe.`,
    references: [
      wp("Compacité (mathématiques)", "topic", "Une fonction continue réelle sur un compact atteint ses bornes : l'argument clé."),
      wp("Point fixe", "question", "Les principaux théorèmes de point fixe, dont celui de Picard pour les contractions."),
    ],
  },
  // ── baire-theorem ──
  {
    notions: ["baire-theorem"],
    level: "M1",
    domain: "topology",
    statement: r`Existe-t-il une norme sur $\mathbb{R}[X]$ pour laquelle $\mathbb{R}[X]$ est complet ?`,
    solution: r`Non.`,
    explanation: r`Pour toute norme, $\mathbb{R}[X] = \bigcup_n \mathbb{R}_n[X]$. Chaque $\mathbb{R}_n[X]$ est de dimension finie, donc fermé, et d'intérieur vide, car un sous-espace strict ne contient aucune boule. Si $\mathbb{R}[X]$ était complet, le théorème de Baire interdirait qu'une réunion dénombrable de fermés d'intérieur vide soit l'espace entier.`,
    references: [
      wp("Théorème de Baire", "topic", "L'énoncé du théorème et ses applications, dont l'absence de base algébrique dénombrable dans un espace de Banach de dimension infinie."),
    ],
  },
  {
    notions: ["baire-theorem"],
    level: "M1",
    domain: "topology",
    statement: r`L'ensemble $\mathbb{Q}$ est-il une intersection dénombrable d'ouverts de $\mathbb{R}$ ?`,
    solution: r`Non.`,
    explanation: r`Supposons $\mathbb{Q} = \bigcap_n U_n$ avec $U_n$ ouverts ; ils contiennent $\mathbb{Q}$, donc sont denses. Les ouverts $\mathbb{R} \setminus \{q\}$, $q \in \mathbb{Q}$, sont aussi denses et en nombre dénombrable. L'intersection de toutes ces familles est $\mathbb{Q} \cap (\mathbb{R} \setminus \mathbb{Q}) = \emptyset$, alors que le théorème de Baire, dans $\mathbb{R}$ complet, la dit dense.`,
    references: [
      wp("Ensemble Gδ", "topic", "Définition des $G_\\delta$ et exemple de $\\mathbb{Q}$, qui n'en est pas un dans $\\mathbb{R}$."),
      wp("Théorème de Baire", "topic", "L'énoncé dans un espace métrique complet."),
    ],
  },
];

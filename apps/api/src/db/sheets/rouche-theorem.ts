import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const ROUCHE_THEOREM_COURSE: HandwrittenSheet = {
  notion: "rouche-theorem",
  kind: "course",
  content: {
    intro: r`Une petite perturbation ne change pas le nombre de zéros d'une fonction holomorphe dans un disque, tant qu'elle reste plus petite que la fonction sur le bord. Le théorème de Rouché compte ainsi les zéros d'un polynôme ou d'une équation transcendante sans les calculer.`,
    definitions: [
      {
        term: "Nombre de zéros comptés avec multiplicité",
        statement: r`Si $f$ est holomorphe et non identiquement nulle au voisinage de $a$, avec $f(a) = 0$, la **multiplicité** de $a$ est le plus petit $k \ge 1$ tel que $f^{(k)}(a) \neq 0$. Dans un disque ouvert $D$ où $f$ n'a qu'un nombre fini de zéros, on note $Z_D(f)$ la somme de leurs multiplicités.`,
      },
    ],
    theorems: [
      {
        name: "Principe de l'argument",
        statement: r`Soit $f$ holomorphe sur un ouvert contenant le disque fermé $\overline{D}(z_0, r)$, sans zéro sur le cercle $|z - z_0| = r$. Alors, $D$ désignant le disque ouvert,
$$Z_D(f) = \frac{1}{2i\pi}\int_{|z - z_0| = r} \frac{f'(z)}{f(z)}\,dz.$$`,
        proofIdea: r`Près d'un zéro $a$ de multiplicité $k$, $f(z) = (z - a)^k g(z)$ avec $g(a) \neq 0$, d'où $\frac{f'}{f} = \frac{k}{z - a} + \frac{g'}{g}$ : un pôle simple de résidu $k$. Le théorème des résidus conclut.`,
      },
      {
        name: "Théorème de Rouché",
        statement: r`Soit $f$ et $g$ holomorphes sur un ouvert contenant le disque fermé $\overline{D}(z_0, r)$, telles que
$$|g(z)| < |f(z)| \quad \text{pour tout } z \text{ tel que } |z - z_0| = r.$$
Alors $f$ et $f + g$ ont le même nombre de zéros, comptés avec multiplicité, dans le disque ouvert $D(z_0, r)$.`,
        proofIdea: r`Pour $t \in [0, 1]$, $h_t = f + tg$ ne s'annule pas sur le cercle, car $|h_t| \ge |f| - |g| > 0$. Le nombre $N(t) = \frac{1}{2i\pi}\int \frac{h_t'}{h_t}$ de zéros de $h_t$ dans le disque est un entier qui dépend continûment de $t$ : il est constant, et $N(0) = N(1)$.`,
      },
    ],
    examples: [
      {
        statement: r`Les zéros de $P(z) = z^7 - 5z^3 + 1$.`,
        explanation: r`Sur $|z| = 1$ : $|-5z^3| = 5 > 2 \ge |z^7 + 1|$, donc $P$ a autant de zéros que $-5z^3$ dans $|z| < 1$, soit $3$. Sur $|z| = 2$ : $|z^7| = 128 > 41 \ge |-5z^3 + 1|$, donc $7$ zéros dans $|z| < 2$. L'inégalité stricte sur $|z| = 1$ interdit tout zéro sur ce cercle : il y a exactement $4$ zéros dans la couronne $1 < |z| < 2$.`,
      },
      {
        statement: r`L'équation $e^z = 3z$ dans le disque $|z| < 1$.`,
        explanation: r`Sur $|z| = 1$ : $|e^z| = e^{\operatorname{Re} z} \le e < 3 = |3z|$. Donc $3z - e^z$ a autant de zéros que $3z$ dans le disque : un seul. Comme $x \mapsto e^x - 3x$ change de signe sur $[0, 1]$ ($1$ puis $e - 3 < 0$), cette solution unique est réelle.`,
      },
      {
        statement: r`Théorème de d'Alembert-Gauss.`,
        explanation: r`Pour $P(z) = z^n + a_{n-1}z^{n-1} + \dots + a_0$ et $R > \max\left(1, \sum_k |a_k|\right)$, on a sur $|z| = R$ : $|P(z) - z^n| \le \sum_k |a_k| R^{n-1} < R^n = |z^n|$. Donc $P$ a $n$ zéros dans $|z| < R$, comptés avec multiplicité.`,
      },
    ],
  },
};

export const ROUCHE_THEOREM_METHOD: HandwrittenSheet = {
  notion: "rouche-theorem",
  kind: "method",
  content: {
    goal: r`Compter les zéros d'une fonction holomorphe (souvent un polynôme) dans un disque ou une couronne, à l'aide du théorème de Rouché.`,
    whenToUse: r`On demande combien de racines un polynôme ou une équation a dans $|z| < r$ ou dans $r_1 < |z| < r_2$, sans pouvoir les calculer. Le signe distinctif : un terme de l'expression domine nettement les autres sur le cercle considéré.`,
    steps: [
      {
        title: "Choisir le terme dominant sur le cercle",
        detail: r`Sur $|z| = r$, évaluer le module de chaque terme : $|a_k z^k| = |a_k| r^k$. Prendre pour $f$ celui dont le module est plus grand que la somme des autres, et dont on connaît les zéros ($a_k z^k$ a $k$ zéros, tous en $0$).`,
      },
      {
        title: "Majorer le reste",
        detail: r`Poser $g = $ somme des autres termes et la majorer sur le cercle par l'inégalité triangulaire : $|g(z)| \le \sum |a_j| r^j$. Vérifier que cette borne est **strictement** inférieure à $\min_{|z| = r} |f(z)|$.`,
      },
      {
        title: "Conclure dans le disque",
        detail: r`$f + g$ a autant de zéros que $f$ dans $|z| < r$, comptés avec multiplicité. L'inégalité stricte garantit au passage qu'il n'y en a aucun sur le cercle.`,
      },
      {
        title: "Pour une couronne, faire la différence",
        detail: r`Appliquer le théorème sur chacun des deux cercles, avec en général un terme dominant différent, et soustraire : le nombre de zéros dans $r_1 < |z| < r_2$ est $N(r_2) - N(r_1)$, puisqu'aucun n'est sur $|z| = r_1$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Se contenter d'une inégalité large sur le cercle.`,
        counterexample: r`$f(z) = z$ et $g(z) = 1$ : $|g| = |f|$ sur $|z| = 1$. $f$ a un zéro dans le disque ouvert, mais $f + g = z + 1$ n'en a aucun : son zéro $-1$ est sur le cercle.`,
      },
      {
        statement: r`Comparer des modules en un seul point du cercle : l'inégalité doit valoir en **tout** point, d'où l'usage de majorations uniformes.`,
      },
      {
        statement: r`Oublier que Rouché compte avec multiplicité et ne localise pas : savoir qu'il y a $3$ zéros dans le disque ne dit pas s'ils sont distincts, ni réels.`,
      },
    ],
    workedExample: {
      statement: r`Combien de zéros le polynôme $P(z) = z^4 - 6z + 3$ a-t-il dans la couronne $1 < |z| < 2$ ?`,
      solution: r`Sur $|z| = 1$, le terme dominant est $-6z$ : $|-6z| = 6$ et $|z^4 + 3| \le 1 + 3 = 4 < 6$. Donc $P$ a autant de zéros que $-6z$ dans $|z| < 1$ : un seul, et aucun sur le cercle $|z| = 1$.

Sur $|z| = 2$, le terme dominant est $z^4$ : $|z^4| = 16$ et $|-6z + 3| \le 12 + 3 = 15 < 16$. Donc $P$ a $4$ zéros dans $|z| < 2$.

Il y a donc $4 - 1 = 3$ zéros dans la couronne $1 < |z| < 2$.`,
    },
  },
};

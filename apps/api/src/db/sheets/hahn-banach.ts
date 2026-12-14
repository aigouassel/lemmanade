import type { HandwrittenSheet } from "./define.ts";

export const HAHN_BANACH_COURSE: HandwrittenSheet = {
  notion: "hahn-banach",
  kind: "course",
  content: {
    intro: String.raw`Le théorème de Hahn-Banach affirme qu'une forme linéaire continue définie sur un sous-espace se prolonge à l'espace entier sans augmenter sa norme. Il garantit que le dual d'un espace normé est assez riche pour calculer les normes, tester la densité d'un sous-espace et séparer des convexes par des hyperplans fermés.`,
    definitions: [
      {
        term: "Fonction sous-linéaire",
        statement: String.raw`Soit $E$ un espace vectoriel réel. Une fonction $p : E \to \mathbb{R}$ est **sous-linéaire** si, pour tous $x, y \in E$ et tout $\lambda \ge 0$,
$$p(x + y) \le p(x) + p(y) \quad \text{et} \quad p(\lambda x) = \lambda\, p(x).$$
Une norme, une semi-norme, une forme linéaire sont sous-linéaires.`,
      },
      {
        term: "Jauge d'un convexe ouvert",
        statement: String.raw`Soit $E$ un espace normé réel et $C$ un convexe ouvert de $E$ contenant $0$. La **jauge** de $C$ est
$$p_C(x) = \inf\Big\{t > 0 : \frac{x}{t} \in C\Big\}.$$
Elle est sous-linéaire, il existe $M \ge 0$ tel que $p_C(x) \le M\|x\|$ pour tout $x$, et $C = \{x \in E : p_C(x) < 1\}$.`,
      },
      {
        term: "Hyperplan fermé, séparation",
        statement: String.raw`Soit $E$ un espace normé réel. Un **hyperplan affine fermé** est un ensemble $H = \{x \in E : f(x) = \alpha\}$ avec $f \in E'$ non nulle et $\alpha \in \mathbb{R}$. Il **sépare** deux parties $A$ et $B$ **au sens large** si $f(a) \le \alpha \le f(b)$ pour tous $a \in A$, $b \in B$, et **au sens strict** s'il existe $\varepsilon > 0$ tel que $f(a) \le \alpha - \varepsilon$ et $f(b) \ge \alpha + \varepsilon$ pour tous $a \in A$, $b \in B$.`,
      },
    ],
    theorems: [
      {
        name: "Hahn-Banach, forme analytique",
        statement: String.raw`Soit $E$ un espace vectoriel réel, $p : E \to \mathbb{R}$ une fonction sous-linéaire, $F$ un sous-espace vectoriel de $E$ et $f : F \to \mathbb{R}$ une forme linéaire telle que $f(x) \le p(x)$ pour tout $x \in F$. Alors il existe une forme linéaire $g : E \to \mathbb{R}$ qui prolonge $f$ et vérifie $g(x) \le p(x)$ pour tout $x \in E$.`,
        proofIdea: String.raw`On gagne d'abord une dimension : pour $x_0 \notin F$, on cherche $\alpha = g(x_0)$ tel que $f(y) + t\alpha \le p(y + t x_0)$ pour tous $y \in F$, $t \in \mathbb{R}$. Par homogénéité, cela revient à
$$\sup_{y \in F} \big(f(y) - p(y - x_0)\big) \le \alpha \le \inf_{z \in F} \big(p(z + x_0) - f(z)\big),$$
et un tel $\alpha$ existe car $f(y) + f(z) = f(y + z) \le p(y + z) \le p(y - x_0) + p(z + x_0)$. On conclut par le lemme de Zorn appliqué à l'ensemble des prolongements dominés par $p$, ordonné par le prolongement : un élément maximal est défini sur $E$ entier, sinon on gagnerait encore une dimension.`,
      },
      {
        name: "Prolongement avec conservation de la norme",
        statement: String.raw`Soit $E$ un espace normé sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, $F$ un sous-espace vectoriel de $E$ et $f \in F'$. Alors il existe $g \in E'$ telle que
$$g_{|F} = f \quad \text{et} \quad \|g\|_{E'} = \|f\|_{F'}.$$`,
        proofIdea: String.raw`Cas réel : on applique la forme analytique avec $p(x) = \|f\|\,\|x\|$. On obtient $g \le p$, puis $-g(x) = g(-x) \le p(x)$, donc $|g(x)| \le \|f\|\,\|x\|$ ; l'inégalité $\|g\| \ge \|f\|$ est automatique puisque $g$ prolonge $f$. Cas complexe : on prolonge la forme $\mathbb{R}$-linéaire $u = \mathrm{Re}\, f$ en $v$ avec $|v| \le \|f\|\,\|\cdot\|$, et on pose $g(x) = v(x) - i\,v(ix)$, qui est $\mathbb{C}$-linéaire et prolonge $f$. En écrivant $g(x) = |g(x)|\,e^{i\theta}$, on a $|g(x)| = g(e^{-i\theta}x) = v(e^{-i\theta}x) \le \|f\|\,\|x\|$.`,
      },
      {
        name: "Corollaire : le dual calcule la norme",
        statement: String.raw`Soit $E$ un espace normé et $x \in E$, $x \neq 0$. Il existe $f \in E'$ telle que $\|f\| = 1$ et $f(x) = \|x\|$. Par conséquent, pour tout $x \in E$,
$$\|x\| = \max_{f \in E',\ \|f\| \le 1} |f(x)|,$$
et si $f(x) = 0$ pour toute $f \in E'$, alors $x = 0$ : le dual sépare les points.`,
        proofIdea: String.raw`Sur la droite $F = \mathbb{K}x$, la forme $f_0(tx) = t\|x\|$ est linéaire, de norme $1$ car $|f_0(tx)| = \|tx\|$, et vaut $\|x\|$ en $x$. On la prolonge à $E$ en conservant la norme. Pour la formule : $|f(x)| \le \|x\|$ dès que $\|f\| \le 1$, et la forme construite réalise l'égalité.`,
      },
      {
        name: "Critère de densité",
        statement: String.raw`Soit $E$ un espace normé, $F$ un sous-espace vectoriel de $E$ et $x_0 \in E$ tel que $x_0 \notin \overline{F}$. Il existe $f \in E'$ telle que $f_{|F} = 0$ et $f(x_0) = 1$.

En particulier, $F$ est dense dans $E$ si et seulement si toute forme $f \in E'$ nulle sur $F$ est nulle.`,
        proofIdea: String.raw`Posons $d = d(x_0, F) > 0$. Sur $G = F \oplus \mathbb{K}x_0$, la forme $f_0(y + t x_0) = t$ est linéaire, nulle sur $F$ et vaut $1$ en $x_0$. Elle est continue : pour $t \neq 0$, $\|y + t x_0\| = |t|\,\|x_0 - (-y/t)\| \ge |t|\,d$, donc $|f_0(y + t x_0)| \le \frac{1}{d}\|y + t x_0\|$. On la prolonge à $E$. Le sens direct du critère vient de la continuité : une forme continue nulle sur une partie dense est nulle.`,
      },
      {
        name: "Hahn-Banach, formes géométriques",
        statement: String.raw`Soit $E$ un espace normé réel et $A$, $B$ deux convexes non vides et disjoints de $E$.

1. Si $A$ est ouvert, il existe un hyperplan fermé qui sépare $A$ et $B$ au sens large.
2. Si $A$ est fermé et $B$ compact, il existe un hyperplan fermé qui sépare $A$ et $B$ au sens strict.`,
        proofIdea: String.raw`Lemme : si $C$ est un convexe ouvert contenant $0$ et $x_0 \notin C$, la forme $t x_0 \mapsto t$ sur $\mathbb{R}x_0$ est dominée par la jauge $p_C$ (car $p_C(x_0) \ge 1$) ; son prolongement $g$ vérifie $g \le p_C \le M\|\cdot\|$, donc $g$ est continue, $g < 1$ sur $C$ et $g(x_0) = 1$. Pour 1 : $A - B = \bigcup_{b \in B} (A - b)$ est un convexe ouvert qui ne contient pas $0$ ; le lemme, appliqué après translation, donne $f \in E'$ non nulle avec $f(a) < f(b)$ pour tous $a$, $b$, et on prend $\alpha = \sup_A f$. Pour 2 : $d(A, B) > 0$ car $A$ est fermé et $B$ compact ; pour $\varepsilon$ assez petit, $A + B(0, \varepsilon)$ et $B + B(0, \varepsilon)$ sont des convexes ouverts disjoints, que l'on sépare par 1.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le prolongement n'est pas unique en général : $\mathbb{R}^2$ muni de $\|(x, y)\|_1 = |x| + |y|$.`,
        explanation: String.raw`Sur $F = \mathbb{R} \times \{0\}$, la forme $f(x, 0) = x$ est de norme $1$. Ses prolongements linéaires sont les $g_b(x, y) = x + by$, de norme $\max(1, |b|)$ pour $\|\cdot\|_1$ : tous les $b \in [-1, 1]$ donnent un prolongement de norme $1$. Avec la norme euclidienne, au contraire, $\|g_b\| = \sqrt{1 + b^2}$ et seul $b = 0$ convient.`,
      },
      {
        statement: String.raw`Une « limite » définie sur toutes les suites bornées.`,
        explanation: String.raw`Sur le sous-espace $c \subset \ell^\infty$ des suites réelles convergentes, la forme $x \mapsto \lim x_n$ est de norme $1$. Elle se prolonge en $L \in (\ell^\infty)'$ de norme $1$. Cette forme n'est pas du type $x \mapsto \sum_n a_n x_n$ avec $a \in \ell^1$ : en notant $e_k$ la suite dont le seul terme non nul est le $k$-ième, égal à $1$, on aurait $a_k = L(e_k) = 0$ pour tout $k$ ($e_k \in c$ est une suite de limite $0$), donc $L = 0$, alors que $L(1, 1, 1, \dots) = 1$. Le prolongement existe, mais Hahn-Banach n'en donne aucune formule.`,
      },
      {
        statement: String.raw`Une forme qui détecte la non-densité : les fonctions nulles en $0$ dans $(C([0, 1]), \|\cdot\|_\infty)$.`,
        explanation: String.raw`$F = \{u \in C([0, 1]) : u(0) = 0\}$ n'est pas dense : l'évaluation $\delta_0 : u \mapsto u(0)$ est continue ($|u(0)| \le \|u\|_\infty$), non nulle et nulle sur $F$. Précisément, $\|1 - u\|_\infty \ge |1 - u(0)| = 1$ pour tout $u \in F$.`,
      },
      {
        statement: String.raw`Cas limite : en dimension infinie, deux convexes disjoints ne sont pas toujours séparables par un hyperplan fermé.`,
        explanation: String.raw`Dans $\ell^2$ réel, soit $A = c_{00}$ le sous-espace des suites à support fini et $B = \{x_0\}$ avec $x_0 = \big(\frac{1}{n + 1}\big)_{n \in \mathbb{N}} \in \ell^2 \setminus c_{00}$. Ce sont deux convexes disjoints. Si $f \in (\ell^2)'$ vérifiait $f(a) \le \alpha$ pour tout $a \in A$, alors $f$ serait majorée sur un sous-espace vectoriel, donc nulle sur $A$, donc nulle par densité de $c_{00}$ dans $\ell^2$ : aucun hyperplan fermé ne sépare $A$ et $B$. Aucune des deux formes géométriques ne s'applique : $A$ n'est ni ouvert ni fermé.`,
      },
    ],
  },
};

export const HAHN_BANACH_METHOD: HandwrittenSheet = {
  notion: "hahn-banach",
  kind: "method",
  content: {
    goal: String.raw`Utiliser Hahn-Banach pour construire une forme linéaire continue aux propriétés prescrites, et en déduire qu'un sous-espace est dense (ou ne l'est pas), qu'un vecteur est nul, ou que deux convexes sont séparés par un hyperplan fermé.`,
    whenToUse: String.raw`L'énoncé demande l'existence d'une forme linéaire continue (nulle sur un sous-espace, de norme donnée, valant $\|x\|$ en $x$) ; on veut montrer qu'un sous-espace est dense sans construire de suite approchante ; on veut une inégalité vraie « pour toute $f \in E'$ » ; on veut séparer un point d'un convexe fermé.`,
    steps: [
      {
        title: "Traduire le but en termes de formes linéaires continues",
        detail: String.raw`Densité de $F$ : toute $f \in E'$ nulle sur $F$ est nulle. $x = 0$ : $f(x) = 0$ pour toute $f \in E'$. $\|x\| \le c$ : $|f(x)| \le c$ pour toute $f \in E'$ de norme $\le 1$. $x_0 \notin C$ convexe fermé : il existe $f \in E'$ et $\alpha$ avec $f(x_0) > \alpha \ge f(c)$ pour tout $c \in C$.`,
      },
      {
        title: "Pour construire une forme : la définir sur un petit sous-espace",
        detail: String.raw`Choisir le sous-espace $G$ où les valeurs sont imposées (une droite $\mathbb{K}x_0$, ou $F \oplus \mathbb{K}x_0$), y définir $f_0$ par une formule, vérifier qu'elle est bien définie et linéaire, puis **prouver sa continuité avec une constante explicite** : $|f_0(x)| \le c\|x\|$ sur $G$. C'est la seule étape qui demande un calcul.`,
      },
      {
        title: "Prolonger",
        detail: String.raw`Hahn-Banach donne $f \in E'$ avec $f_{|G} = f_0$ et $\|f\| = \|f_0\|$. On ne sait rien de plus sur $f$ hors de $G$ : toute la suite du raisonnement ne doit utiliser que ses valeurs sur $G$ et sa norme.`,
      },
      {
        title: "Pour une densité : identifier les formes nulles sur le sous-espace",
        detail: String.raw`Prendre $f \in E'$ nulle sur $F$, l'écrire grâce à la description connue du dual (par exemple $f(x) = \sum_n a_n x_n$ avec $a \in \ell^q$ sur $\ell^p$, $1 \le p < +\infty$), tester sur des vecteurs simples de $F$ et en déduire $f = 0$. Pour une non-densité, il suffit d'exhiber une forme continue non nulle qui s'annule sur $F$.`,
      },
      {
        title: "Pour une séparation : vérifier les hypothèses géométriques",
        detail: String.raw`Les deux parties doivent être convexes, non vides et disjointes. Avec un ouvert, on obtient une séparation large ; avec un fermé et un compact (par exemple un point), une séparation stricte.`,
      },
    ],
    pitfalls: [
      {
        statement: "Croire que le prolongement de même norme est unique, et raisonner sur « le » prolongement.",
        counterexample: String.raw`Dans $(\mathbb{R}^2, \|\cdot\|_1)$, la forme $(x, 0) \mapsto x$ sur $\mathbb{R} \times \{0\}$ admet pour prolongements de norme $1$ tous les $(x, y) \mapsto x + by$ avec $|b| \le 1$.`,
      },
      {
        statement: "Séparer strictement deux convexes fermés disjoints sans hypothèse de compacité.",
        counterexample: String.raw`Dans $\mathbb{R}^2$, $A = \{(x, y) : x > 0,\ xy \ge 1\}$ et $B = \mathbb{R} \times \{0\}$ sont des convexes fermés disjoints. Les points $a_n = (n, \frac{1}{n}) \in A$ et $b_n = (n, 0) \in B$ vérifient $\|a_n - b_n\| \to 0$, donc $f(a_n) - f(b_n) \to 0$ pour toute forme linéaire $f$ : une séparation stricte, qui imposerait $f(b_n) - f(a_n) \ge 2\varepsilon$, est impossible.`,
      },
      {
        statement: "Séparer des convexes par un hyperplan fermé sans hypothèse topologique (ouvert, ou fermé et compact).",
        counterexample: String.raw`Dans $\ell^2$, le sous-espace dense $c_{00}$ et un point $x_0 \notin c_{00}$ sont convexes et disjoints, mais toute forme continue majorée sur $c_{00}$ est nulle.`,
      },
      {
        statement: String.raw`Appliquer Hahn-Banach à une application linéaire continue à valeurs dans un espace de Banach quelconque : le théorème concerne les **formes** linéaires. Par exemple, l'identité de $c_0$ ne se prolonge pas en une application linéaire continue de $\ell^\infty$ dans $c_0$ (théorème de Phillips).`,
      },
    ],
    workedExample: {
      statement: String.raw`On travaille avec des suites réelles. Soit $c_{00}$ l'espace des suites à support fini et
$$F = \Big\{x \in c_{00} : \sum_{n \ge 0} x_n = 0\Big\}.$$

1. Montrer que $F$ est dense dans $\ell^2$.
2. Montrer que $F$ n'est pas dense dans $\ell^1$ et déterminer son adhérence dans $\ell^1$.

On rappelle que toute $f \in (\ell^2)'$ s'écrit $f(x) = \sum_n a_n x_n$ avec $a \in \ell^2$.`,
      solution: String.raw`On note $e_n$ la suite dont le seul terme non nul est le $n$-ième, égal à $1$.

**1.** $F$ est un sous-espace vectoriel de $\ell^2$. D'après le critère de densité, il suffit de montrer que toute $f \in (\ell^2)'$ nulle sur $F$ est nulle. Soit donc $f$ une telle forme, et $a \in \ell^2$ tel que $f(x) = \sum_n a_n x_n$. Pour tous $n, m \in \mathbb{N}$, la suite $e_n - e_m$ est à support fini et de somme $1 - 1 = 0$ : elle est dans $F$. Donc
$$0 = f(e_n - e_m) = a_n - a_m.$$
La suite $a$ est constante, égale à $a_0$. Comme $a \in \ell^2$, la série $\sum_n a_0^2$ converge, ce qui impose $a_0 = 0$. Ainsi $a = 0$, $f = 0$, et $F$ est dense dans $\ell^2$.

**2.** Sur $\ell^1$, posons $\varphi(x) = \sum_{n \ge 0} x_n$. La série converge absolument et $|\varphi(x)| \le \|x\|_1$ : $\varphi \in (\ell^1)'$. Elle est non nulle ($\varphi(e_0) = 1$) et nulle sur $F$. Par le critère de densité, $F$ n'est pas dense dans $\ell^1$. Concrètement, pour tout $x \in F$,
$$\|e_0 - x\|_1 \ge |\varphi(e_0 - x)| = 1.$$

Montrons que $\overline{F} = \ker \varphi$. D'une part $F \subset \ker \varphi$, qui est fermé puisque $\varphi$ est continue : $\overline{F} \subset \ker \varphi$. D'autre part, soit $x \in \ker \varphi$. Pour $N \in \mathbb{N}$, posons $s_N = \sum_{n \le N} x_n$ et
$$x^{(N)} = (x_0 - s_N, x_1, \dots, x_N, 0, 0, \dots).$$
Cette suite est à support fini et de somme $s_N - s_N = 0$ : $x^{(N)} \in F$. De plus
$$\|x - x^{(N)}\|_1 = |s_N| + \sum_{n > N} |x_n| \xrightarrow[N \to +\infty]{} 0,$$
car $s_N \to \varphi(x) = 0$ et le reste d'une série absolument convergente tend vers $0$. Donc $x \in \overline{F}$, et $\overline{F} = \ker \varphi$ : l'adhérence de $F$ dans $\ell^1$ est l'hyperplan fermé des suites sommables de somme nulle.

La même partie $F$ est donc dense dans $\ell^2$ mais pas dans $\ell^1$ : la forme « somme » est continue pour $\|\cdot\|_1$, pas pour $\|\cdot\|_2$.`,
    },
  },
};

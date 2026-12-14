import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const REAL_CONTINUITY_COURSE: HandwrittenSheet = {
  notion: "real-continuity",
  kind: "course",
  content: {
    intro: r`Une fonction est continue en un point si ses valeurs y varient sans saut : $f(x)$ est aussi proche qu'on veut de $f(a)$ dès que $x$ est assez proche de $a$. C'est l'hypothèse de base des grands théorèmes d'analyse (valeurs intermédiaires, bornes atteintes, intégrabilité). Dans toute la fiche, $I$ est un intervalle de $\mathbb{R}$ non réduit à un point.`,
    definitions: [
      {
        term: "Continuité en un point, sur un intervalle",
        statement: r`Soit $f : I \to \mathbb{R}$ et $a \in I$. $f$ est **continue en $a$** si $f(x) \to f(a)$ quand $x \to a$, c'est-à-dire :

$$\forall \varepsilon > 0, \ \exists \delta > 0, \ \forall x \in I, \quad |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon.$$

$f$ est **continue sur $I$** si elle est continue en tout point de $I$.`,
      },
      {
        term: "Continuité à gauche, à droite",
        statement: r`$f$ est **continue à droite** en $a$ si $f(x) \to f(a)$ quand $x \to a$ avec $x > a$, et **continue à gauche** en $a$ si $f(x) \to f(a)$ quand $x \to a$ avec $x < a$. En un point $a$ intérieur à $I$, $f$ est continue si et seulement si elle est continue à gauche et à droite.`,
      },
      {
        term: "Prolongement par continuité",
        statement: r`Soit $a$ un point de $I$ et $f$ définie sur $I \setminus \{a\}$. Si $f$ admet une limite **finie** $\ell$ en $a$, la fonction $\tilde f$ qui vaut $f$ sur $I \setminus \{a\}$ et $\ell$ en $a$ est continue en $a$ : c'est le **prolongement par continuité** de $f$ en $a$. C'est le seul prolongement de $f$ à $I$ qui soit continu en $a$.`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation séquentielle",
        statement: r`$f : I \to \mathbb{R}$ est continue en $a$ si et seulement si, pour **toute** suite $(x_n)$ de points de $I$ qui converge vers $a$, la suite $(f(x_n))$ converge vers $f(a)$.`,
        proofIdea: r`Sens direct : pour $\varepsilon > 0$, prendre le $\delta$ de la définition ; à partir d'un certain rang $|x_n - a| < \delta$, donc $|f(x_n) - f(a)| < \varepsilon$. Réciproque par contraposée : si $f$ n'est pas continue en $a$, il existe $\varepsilon > 0$ tel que, pour tout $n \ge 1$, on trouve $x_n \in I$ avec $|x_n - a| < \frac{1}{n}$ et $|f(x_n) - f(a)| \ge \varepsilon$ : la suite $(x_n)$ tend vers $a$ mais $(f(x_n))$ ne tend pas vers $f(a)$.`,
      },
      {
        name: "Opérations",
        statement: r`Si $f$ et $g$ sont continues en $a$ et $\lambda \in \mathbb{R}$, alors $f + g$, $\lambda f$, $fg$ et $|f|$ sont continues en $a$, ainsi que $\frac{f}{g}$ si $g(a) \ne 0$. Si $f : I \to J$ est continue en $a$ et $g : J \to \mathbb{R}$ continue en $f(a)$, alors $g \circ f$ est continue en $a$. En particulier, les polynômes sont continus sur $\mathbb{R}$ et les fractions rationnelles sur leur ensemble de définition.`,
        proofIdea: r`Ce sont les opérations sur les limites. Pour la composée, avec les suites : si $x_n \to a$, alors $f(x_n) \to f(a)$ par continuité de $f$, puis $g(f(x_n)) \to g(f(a))$ par continuité de $g$.`,
      },
      {
        name: "Conservation locale du signe",
        statement: r`Si $f : I \to \mathbb{R}$ est continue en $a$ et $f(a) > 0$, il existe $\delta > 0$ tel que $f(x) > \frac{f(a)}{2} > 0$ pour tout $x \in I \cap \, ]a - \delta, a + \delta[$. De la même façon, une fonction continue en $a$ est bornée au voisinage de $a$.`,
        proofIdea: r`Appliquer la définition avec $\varepsilon = \frac{f(a)}{2}$ : pour $|x - a| < \delta$, on a $f(x) > f(a) - \varepsilon = \frac{f(a)}{2}$.`,
      },
      {
        name: "Deux fonctions continues égales sur les rationnels",
        statement: r`Si $f, g : \mathbb{R} \to \mathbb{R}$ sont continues et vérifient $f(q) = g(q)$ pour tout $q \in \mathbb{Q}$, alors $f = g$.`,
        proofIdea: r`Tout réel $x$ est limite d'une suite de rationnels $(q_n)$. Par la caractérisation séquentielle, $f(x) = \lim f(q_n) = \lim g(q_n) = g(x)$.`,
      },
    ],
    examples: [
      {
        statement: r`La partie entière $x \mapsto \lfloor x \rfloor$ est continue en tout point non entier, et seulement continue à droite en chaque entier.`,
        explanation: r`Sur chaque intervalle $[k, k + 1[$ avec $k \in \mathbb{Z}$, elle est constante égale à $k$ : elle est donc continue sur $]k, k + 1[$ et continue à droite en $k$. À gauche de $k$, elle vaut $k - 1$ : sa limite à gauche en $k$ est $k - 1 \ne k$.`,
      },
      {
        statement: r`$x \mapsto x \sin\frac{1}{x}$ se prolonge par continuité en $0$ ; $x \mapsto \sin\frac{1}{x}$ ne se prolonge pas.`,
        explanation: r`Pour $x \ne 0$, $\left| x \sin\frac{1}{x} \right| \le |x| \to 0$ : la limite en $0$ est $0$, et on prolonge par la valeur $0$. En revanche, $x_n = \frac{1}{n\pi}$ et $y_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$ tendent vers $0$ avec $\sin\frac{1}{x_n} = 0$ et $\sin\frac{1}{y_n} = 1$ : $\sin\frac{1}{x}$ n'a pas de limite en $0$, aucune valeur en $0$ ne la rend continue.`,
      },
      {
        statement: r`La fonction indicatrice de $\mathbb{Q}$ (qui vaut $1$ sur les rationnels, $0$ sur les irrationnels) n'est continue en aucun point.`,
        explanation: r`Tout réel $a$ est limite d'une suite de rationnels $(q_n)$ et d'une suite d'irrationnels $(t_n)$. Les images valent $1$ le long de la première et $0$ le long de la seconde : elles ne peuvent pas tendre toutes deux vers $f(a)$. Par la caractérisation séquentielle, $f$ n'est pas continue en $a$.`,
      },
    ],
  },
};

export const REAL_CONTINUITY_METHOD: HandwrittenSheet = {
  notion: "real-continuity",
  kind: "method",
  content: {
    goal: r`Étudier la continuité d'une fonction définie par plusieurs formules ou non définie en un point : décider si elle est continue en un point de raccord, ou si elle se prolonge par continuité.`,
    whenToUse: r`La fonction est définie par morceaux, avec une valeur absolue, une partie entière ou une valeur imposée en un point ; ou bien une formule n'a pas de sens en un point (dénominateur nul) et on demande un prolongement par continuité.`,
    steps: [
      {
        title: "Régler les points sans difficulté",
        detail: r`Sur chaque intervalle **ouvert** où $f$ est donnée par une seule formule, invoquer les théorèmes d'opérations (somme, produit, quotient à dénominateur non nul, composée). Il ne reste que les points de raccord et les points où la formule change de nature.`,
      },
      {
        title: "En un point de raccord, comparer trois nombres",
        detail: r`Calculer la limite à gauche, la limite à droite et la valeur $f(a)$. $f$ est continue en $a$ si et seulement si les trois coïncident. Pour un prolongement, il suffit que les limites à gauche et à droite existent, soient finies et égales : leur valeur commune est celle à donner à $f$ en $a$.`,
      },
      {
        title: "Pour prouver une limite, majorer l'écart",
        detail: r`Quand les opérations ne concluent pas (forme indéterminée, fonction oscillante), majorer $|f(x) - \ell|$ par une quantité simple qui tend vers $0$, par exemple $|x - a|$, puis conclure par encadrement.`,
      },
      {
        title: "Pour prouver une discontinuité, exhiber des suites",
        detail: r`Trouver une suite $(x_n)$ qui tend vers $a$ telle que $f(x_n)$ ne tende pas vers $f(a)$ ; ou, pour montrer qu'aucun prolongement n'existe, deux suites qui tendent vers $a$ et dont les images ont des limites différentes.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Conclure que $f$ est continue sur une réunion d'intervalles parce qu'elle l'est sur chacun : la continuité de la restriction de $f$ à $[a, b[$ ne donne en $a$ que la continuité à droite.`,
        counterexample: r`La partie entière est constante, donc continue, sur $[0, 1[$ et sur $[1, 2[$. Elle n'est pourtant pas continue sur $[0, 2[$ : en $1$, sa limite à gauche vaut $0$ et sa valeur $1$.`,
      },
      {
        statement: r`Oublier de comparer la limite à la valeur $f(a)$ : les limites à gauche et à droite peuvent être égales sans que $f$ soit continue.`,
        counterexample: r`La fonction qui vaut $0$ pour $x \ne 0$ et $1$ en $0$ a pour limite $0$ à gauche comme à droite de $0$, mais $f(0) = 1$ : elle n'est pas continue en $0$.`,
      },
      {
        statement: r`Écrire $\lim f(u_n) = f(\lim u_n)$ sans que $f$ soit continue au point limite.`,
        counterexample: r`Avec $u_n = 1 - \frac{1}{n}$ pour $n \ge 1$ : $u_n \to 1$ et $\lfloor u_n \rfloor = 0$ pour tout $n$, donc $\lfloor u_n \rfloor \to 0$, alors que $\lfloor 1 \rfloor = 1$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x) = x \left\lfloor \frac{1}{x} \right\rfloor$, où $\lfloor \cdot \rfloor$ désigne la partie entière.

1. Montrer que $f$ se prolonge par continuité en $0$.
2. $f$ est-elle continue en $\frac{1}{2}$ ?`,
      solution: r`**1.** Pour tout réel $t$, $t - 1 < \lfloor t \rfloor \le t$. Avec $t = \frac{1}{x}$ :

$$\frac{1}{x} - 1 < \left\lfloor \frac{1}{x} \right\rfloor \le \frac{1}{x}.$$

Si $x > 0$, multiplier par $x$ donne $1 - x < f(x) \le 1$. Si $x < 0$, la multiplication renverse les inégalités : $1 \le f(x) < 1 - x$. Dans les deux cas,

$$|f(x) - 1| \le |x| \xrightarrow[x \to 0]{} 0.$$

Donc $f(x) \to 1$ quand $x \to 0$ : $f$ se prolonge par continuité en $0$ en posant $f(0) = 1$.

**2.** On a $f\left(\frac{1}{2}\right) = \frac{1}{2} \lfloor 2 \rfloor = 1$.

À droite : pour $x \in \, \left]\frac{1}{2}, 1\right[$, on a $\frac{1}{x} \in \, ]1, 2[$, donc $\left\lfloor \frac{1}{x} \right\rfloor = 1$ et $f(x) = x$. La limite à droite en $\frac{1}{2}$ vaut $\frac{1}{2} \ne 1$.

$f$ n'est donc pas continue en $\frac{1}{2}$. Elle y est seulement continue à gauche : pour $x \in \, \left]\frac{1}{3}, \frac{1}{2}\right]$, $\frac{1}{x} \in [2, 3[$ et $f(x) = 2x$, qui tend vers $1 = f\left(\frac{1}{2}\right)$.`,
    },
  },
};

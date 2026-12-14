import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const MULTIVARIABLE_CONTINUITY_COURSE: HandwrittenSheet = {
  notion: "multivariable-continuity",
  kind: "course",
  content: {
    intro: r`Pour une fonction de plusieurs variables, « $x$ tend vers $a$ » ne signifie plus « par la gauche ou par la droite » : on peut s'approcher de $a$ de toutes les façons possibles. Les définitions sont celles d'une variable, la valeur absolue étant remplacée par une norme, mais montrer qu'une limite existe ou n'existe pas demande des réflexes nouveaux.`,
    definitions: [
      {
        term: "Limite en un point",
        statement: r`Soit $A \subset \mathbb{R}^n$, $f : A \to \mathbb{R}^p$, $a$ un point adhérent à $A$ et $\ell \in \mathbb{R}^p$. On dit que $f$ **tend vers $\ell$ en $a$** si
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in A,\quad \|x - a\| \le \delta \implies \|f(x) - \ell\| \le \varepsilon.$$
On note $\displaystyle\lim_{x \to a} f(x) = \ell$. Une telle limite est unique. Comme toutes les normes de $\mathbb{R}^n$ sont équivalentes, la notion ne dépend pas des normes choisies.`,
      },
      {
        term: "Continuité",
        statement: r`$f$ est **continue en** $a \in A$ si $f(x) \to f(a)$ quand $x \to a$, et **continue sur $A$** si elle l'est en tout point de $A$. Si $a \notin A$ et si $f$ a une limite $\ell$ en $a$, poser $f(a) = \ell$ définit le **prolongement par continuité** de $f$ en $a$.`,
      },
      {
        term: "Applications partielles",
        statement: r`Pour $a = (a_1, \dots, a_n) \in A$, la $i$-ème **application partielle** de $f$ en $a$ est la fonction d'une variable $t \mapsto f(a_1, \dots, a_{i-1}, t, a_{i+1}, \dots, a_n)$ : on fige toutes les variables sauf la $i$-ème. Pour $n = 2$, ce sont $x \mapsto f(x, a_2)$ et $y \mapsto f(a_1, y)$.`,
      },
    ],
    theorems: [
      {
        name: "Caractérisation séquentielle",
        statement: r`$f$ tend vers $\ell$ en $a$ si et seulement si, pour toute suite $(x_k)$ de points de $A$ qui converge vers $a$, la suite $(f(x_k))$ converge vers $\ell$. En particulier, s'il existe deux suites de $A$ convergeant vers $a$ dont les images ont des limites différentes, ou une seule dont les images divergent, alors $f$ n'a pas de limite en $a$.`,
        proofIdea: r`Sens direct : appliquer la définition avec le rang à partir duquel $\|x_k - a\| \le \delta$. Réciproque par contraposée : si la définition est en défaut pour un $\varepsilon$, prendre $\delta = \dfrac{1}{k}$ fournit $x_k \in A$ avec $\|x_k - a\| \le \dfrac{1}{k}$ et $\|f(x_k) - \ell\| > \varepsilon$.`,
      },
      {
        name: "Opérations",
        statement: r`Les fonctions coordonnées $(x_1, \dots, x_n) \mapsto x_i$ sont continues sur $\mathbb{R}^n$. Une somme, un produit, un quotient (là où le dénominateur ne s'annule pas) de fonctions continues à valeurs réelles sont continus, ainsi que la composée de deux fonctions continues. Ainsi, les fonctions polynomiales sont continues sur $\mathbb{R}^n$ et les fonctions rationnelles sur leur domaine de définition. Enfin, $f = (f_1, \dots, f_p)$ est continue si et seulement si chacune de ses composantes $f_j$ l'est.`,
        proofIdea: r`Pour les coordonnées : $|x_i - a_i| \le \|x - a\|_\infty$. Les opérations se traitent comme en une variable, ou par la caractérisation séquentielle et les opérations sur les suites. Pour les composantes : $|f_j(x) - \ell_j| \le \|f(x) - \ell\|_\infty = \max_j |f_j(x) - \ell_j|$.`,
      },
      {
        name: "Limite le long d'un chemin (condition nécessaire)",
        statement: r`Supposons que $f$ tende vers $\ell$ en $a$. Soit $I$ un intervalle, $t_0$ un point ou une extrémité de $I$, et $\gamma : I \to A$ une fonction telle que $\gamma(t) \to a$ quand $t \to t_0$. Alors $f(\gamma(t)) \to \ell$ quand $t \to t_0$. En particulier, si $f$ est continue en $a$, ses applications partielles sont continues au point correspondant. **La réciproque est fausse** : la continuité de toutes les applications partielles, ou une même limite le long de toutes les droites passant par $a$, n'entraîne pas la continuité.`,
        proofIdea: r`C'est une composition de limites. Pour les applications partielles, prendre $\gamma(t) = (a_1, \dots, t, \dots, a_n)$. Les deux premiers exemples ci-dessous réfutent la réciproque.`,
      },
      {
        name: "Théorème d'encadrement (condition suffisante)",
        statement: r`S'il existe $\rho > 0$ et une fonction $g$ à valeurs réelles positives tels que
$$\|f(x) - \ell\| \le g(x) \quad\text{pour tout } x \in A \text{ vérifiant } \|x - a\| \le \rho, \qquad\text{et}\qquad g(x) \xrightarrow[x \to a]{} 0,$$
alors $f$ tend vers $\ell$ en $a$. Le plus souvent, $g(x) = \varphi(\|x - a\|)$ où $\varphi(s) \to 0$ quand $s \to 0$ : la majoration ne dépend que de la distance à $a$, et plus de la direction.`,
        proofIdea: r`Pour $\varepsilon > 0$, choisir $\delta \le \rho$ tel que $g(x) \le \varepsilon$ dès que $\|x - a\| \le \delta$ : alors $\|f(x) - \ell\| \le \varepsilon$.`,
      },
    ],
    examples: [
      {
        statement: r`$f(x, y) = \dfrac{xy}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$, et $f(0, 0) = 0$.`,
        explanation: r`Les deux applications partielles en $(0, 0)$ sont nulles, $f(x, 0) = 0$ et $f(0, y) = 0$, donc continues. Pourtant $f(t, t) = \dfrac{1}{2}$ pour tout $t \neq 0$ : le long de la droite $y = x$ privée de l'origine, $f$ vaut $\dfrac{1}{2} \neq f(0, 0)$. La fonction n'a pas de limite en $(0, 0)$, et aucun choix de $f(0, 0)$ ne la rendrait continue.`,
      },
      {
        statement: r`$f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ pour $(x, y) \neq (0, 0)$ : les droites ne suffisent pas.`,
        explanation: r`Le long de toute droite passant par l'origine, $f$ tend vers $0$ : $f(0, t) = 0$ et, pour $\lambda \in \mathbb{R}$, $f(t, \lambda t) = \dfrac{\lambda t^3}{t^4 + \lambda^2 t^2} = \dfrac{\lambda t}{t^2 + \lambda^2} \to 0$ quand $t \to 0$ (pour $\lambda = 0$, $f(t, 0) = 0$). Mais le long de la parabole $y = x^2$, $f(t, t^2) = \dfrac{t^4}{2t^4} = \dfrac{1}{2}$. Donc $f$ n'a pas de limite en $(0, 0)$.`,
      },
      {
        statement: r`$f(x, y) = \dfrac{x^2 y}{x^2 + y^2}$ pour $(x, y) \neq (0, 0)$.`,
        explanation: r`Comme $x^2 \le x^2 + y^2$, on a $|f(x, y)| \le |y| \le \|(x, y)\|_2$, qui tend vers $0$. Par encadrement, $f(x, y) \to 0$ quand $(x, y) \to (0, 0)$ : $f$ se prolonge par continuité en posant $f(0, 0) = 0$.`,
      },
    ],
  },
};

export const MULTIVARIABLE_CONTINUITY_METHOD: HandwrittenSheet = {
  notion: "multivariable-continuity",
  kind: "method",
  content: {
    goal: r`Décider si une fonction de deux variables a une limite en un point où sa formule est indéterminée (souvent un quotient en $(0, 0)$), et le démontrer : soit par une majoration, soit en exhibant deux chemins qui donnent des limites différentes.`,
    whenToUse: r`On demande si $f$ est continue sur $\mathbb{R}^2$, si elle se prolonge par continuité en un point, ou la valeur de $\displaystyle\lim_{(x, y) \to (0, 0)} f(x, y)$, pour une fonction donnée par un quotient dont le dénominateur s'annule en ce point.`,
    steps: [
      {
        title: "Isoler le point à problème",
        detail: r`Ailleurs, $f$ est continue par opérations (quotient de fonctions continues dont le dénominateur ne s'annule pas) : le dire en une phrase. Si le point est $(a, b) \neq (0, 0)$, poser $x = a + h$, $y = b + k$ pour se ramener à l'origine.`,
      },
      {
        title: "Chercher un candidat le long de chemins simples",
        detail: r`Calculer $f(t, 0)$, $f(0, t)$, $f(t, \lambda t)$ quand $t \to 0$. Si deux chemins donnent deux limites différentes, ou si l'un ne donne pas de limite finie, c'est terminé : **pas de limite**. Sinon, la valeur commune $\ell$ est le seul candidat possible, mais rien n'est encore prouvé.`,
      },
      {
        title: "Tenter une majoration qui ne dépend que de la distance",
        detail: r`Majorer $|f(x, y) - \ell|$ par une quantité qui tend vers $0$, à l'aide de
$$|x| \le \sqrt{x^2 + y^2}, \qquad |y| \le \sqrt{x^2 + y^2}, \qquad |ab| \le \frac{a^2 + b^2}{2}.$$
La dernière s'adapte au dénominateur : avec $a = x^2$ et $b = y$, elle donne $x^2 |y| \le \dfrac{x^4 + y^2}{2}$. Conclure par encadrement.`,
      },
      {
        title: "Si la majoration résiste, chercher un chemin courbe",
        detail: r`Choisir un chemin qui met les termes du dénominateur au même ordre de grandeur : pour $x^4 + y^2$, prendre $y = x^2$ ; pour $x^2 + y^6$, prendre $x = y^3$. Comparer la limite obtenue à celle trouvée sur les axes.`,
      },
      {
        title: "Conclure",
        detail: r`Limite $\ell$ prouvée : $f$ est continue au point si $f$ y vaut $\ell$, ou se prolonge par continuité en y posant la valeur $\ell$. Pas de limite : aucun prolongement continu n'existe.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Conclure que la limite existe parce qu'elle est la même le long de toutes les droites passant par le point. Fixer l'angle $\theta$ en coordonnées polaires et faire tendre $r$ vers $0$ revient au même : il faut une majoration indépendante de $\theta$.`,
        counterexample: r`$f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ tend vers $0$ le long de chaque droite passant par l'origine, mais $f(t, t^2) = \dfrac{1}{2}$.`,
      },
      {
        statement: r`Déduire la continuité de $f$ de celle de ses applications partielles (« continue en $x$ et continue en $y$ »).`,
        counterexample: r`$f(x, y) = \dfrac{xy}{x^2 + y^2}$, prolongée par $f(0, 0) = 0$ : toutes ses applications partielles sont continues sur $\mathbb{R}$, mais $f(t, t) = \dfrac{1}{2}$ ne tend pas vers $f(0, 0)$.`,
      },
      {
        statement: r`Calculer la limite en faisant tendre les variables l'une après l'autre : les limites itérées peuvent exister sans que la limite existe, et dépendre de l'ordre.`,
        counterexample: r`Pour $f(x, y) = \dfrac{x^2 - y^2}{x^2 + y^2}$ : $\displaystyle\lim_{x \to 0}\left(\lim_{y \to 0} f(x, y)\right) = 1$ et $\displaystyle\lim_{y \to 0}\left(\lim_{x \to 0} f(x, y)\right) = -1$. La fonction n'a pas de limite en $(0, 0)$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $\alpha > 0$ et, pour $(x, y) \neq (0, 0)$, $f(x, y) = \dfrac{|x|^\alpha\, y}{x^4 + y^2}$. Pour quelles valeurs de $\alpha$ la fonction $f$ a-t-elle une limite finie en $(0, 0)$ ?`,
      solution: r`**Candidat.** Sur l'axe des abscisses, $f(t, 0) = 0$ pour tout $t \neq 0$. Si $f$ a une limite en $(0, 0)$, c'est donc $0$.

**Un chemin adapté.** Le dénominateur $x^4 + y^2$ a ses deux termes du même ordre quand $y = x^2$. Pour $t > 0$ :
$$f(t, t^2) = \frac{t^\alpha \cdot t^2}{2t^4} = \frac{t^{\alpha - 2}}{2}.$$
- Si $\alpha = 2$, $f(t, t^2) = \dfrac{1}{2}$, qui ne tend pas vers $0$.
- Si $\alpha < 2$, $f(t, t^2) \to +\infty$ quand $t \to 0^+$.

Dans ces deux cas, $f$ n'a pas de limite finie en $(0, 0)$.

**Cas $\alpha > 2$ : majoration.** L'inégalité $|ab| \le \dfrac{a^2 + b^2}{2}$ avec $a = x^2$ et $b = y$ donne $x^2 |y| \le \dfrac{x^4 + y^2}{2}$. Donc, pour tout $(x, y) \neq (0, 0)$,
$$|f(x, y)| = |x|^{\alpha - 2} \cdot \frac{x^2 |y|}{x^4 + y^2} \le \frac{|x|^{\alpha - 2}}{2} \le \frac{1}{2}\, \|(x, y)\|_2^{\,\alpha - 2}.$$
Comme $\alpha - 2 > 0$, le majorant tend vers $0$ quand $(x, y) \to (0, 0)$ : par encadrement, $f(x, y) \to 0$.

**Conclusion.** $f$ a une limite finie en $(0, 0)$ si et seulement si $\alpha > 2$, et cette limite vaut $0$. Dans ce cas, poser $f(0, 0) = 0$ prolonge $f$ en une fonction continue sur $\mathbb{R}^2$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const VECTOR_SPACES_COURSE: HandwrittenSheet = {
  notion: "vector-spaces",
  kind: "course",
  content: {
    intro: String.raw`Un espace vectoriel est un ensemble dans lequel on sait additionner deux éléments et multiplier un élément par un nombre, avec les règles de calcul habituelles. Vecteurs du plan, polynômes, suites, fonctions, matrices : tous obéissent aux mêmes règles, et ce cadre commun permet de démontrer une seule fois ce qui vaut pour tous. Dans toute la fiche, $K$ désigne $\mathbb{R}$ ou $\mathbb{C}$.`,
    definitions: [
      {
        term: "Espace vectoriel",
        statement: String.raw`Un **$K$-espace vectoriel** est un ensemble $E$ muni d'une addition $E \times E \to E$, $(x, y) \mapsto x + y$, et d'une multiplication par les scalaires $K \times E \to E$, $(\lambda, x) \mapsto \lambda x$, telles que :

- l'addition est associative et commutative, elle possède un élément neutre $0_E$ (le **vecteur nul**), et tout $x \in E$ a un opposé $-x$, tel que $x + (-x) = 0_E$ ;
- pour tous $\lambda, \mu \in K$ et tous $x, y \in E$ : $\lambda(x + y) = \lambda x + \lambda y$, $(\lambda + \mu)x = \lambda x + \mu x$, $\lambda(\mu x) = (\lambda\mu)x$ et $1 \cdot x = x$.

Les éléments de $E$ s'appellent des **vecteurs**, ceux de $K$ des **scalaires**.`,
      },
      {
        term: "Sous-espace vectoriel",
        statement: String.raw`Une partie $F$ d'un $K$-espace vectoriel $E$ est un **sous-espace vectoriel** de $E$ si elle contient $0_E$ et si elle est stable par addition et par multiplication par les scalaires : pour tous $x, y \in F$ et tout $\lambda \in K$, $x + y \in F$ et $\lambda x \in F$. Il revient au même de demander : $0_E \in F$ et, pour tous $x, y \in F$ et tout $\lambda \in K$, $\lambda x + y \in F$.`,
      },
      {
        term: "Combinaison linéaire, sous-espace engendré",
        statement: String.raw`Une **combinaison linéaire** des vecteurs $x_1, \dots, x_n$ de $E$ est un vecteur de la forme $\lambda_1 x_1 + \dots + \lambda_n x_n$, avec $\lambda_1, \dots, \lambda_n \in K$. Pour une partie $A$ de $E$, on note $\mathrm{Vect}\,(A)$ l'ensemble des combinaisons linéaires d'un nombre fini d'éléments de $A$, avec la convention $\mathrm{Vect}\,(\varnothing) = \{0_E\}$. C'est le **sous-espace engendré** par $A$.`,
      },
    ],
    theorems: [
      {
        name: "Règles de calcul",
        statement: String.raw`Pour tout $\lambda \in K$ et tout $x \in E$ : $\lambda x = 0_E$ si et seulement si $\lambda = 0$ ou $x = 0_E$. De plus, $(-1)x = -x$.`,
        proofIdea: String.raw`$0 \cdot x = (0 + 0)x = 0 \cdot x + 0 \cdot x$ : en ajoutant l'opposé de $0 \cdot x$ aux deux membres, $0 \cdot x = 0_E$. De même, $\lambda 0_E = \lambda(0_E + 0_E)$ donne $\lambda 0_E = 0_E$. Réciproquement, si $\lambda x = 0_E$ avec $\lambda \neq 0$, alors $x = 1 \cdot x = \lambda^{-1}(\lambda x) = \lambda^{-1} 0_E = 0_E$. Enfin $x + (-1)x = (1 - 1)x = 0_E$.`,
      },
      {
        name: "Un sous-espace est un espace vectoriel",
        statement: String.raw`Si $F$ est un sous-espace vectoriel de $E$, alors $F$, muni des deux opérations de $E$ restreintes à $F$, est lui-même un $K$-espace vectoriel. Pour montrer qu'un ensemble est un espace vectoriel, on montre donc en pratique que c'est un sous-espace d'un espace déjà connu.`,
        proofIdea: String.raw`La stabilité assure que les deux opérations sont bien à valeurs dans $F$. Les règles de calcul (associativité, distributivité…) sont vraies pour tous les vecteurs de $E$, donc pour ceux de $F$. Il reste l'élément neutre, $0_E \in F$, et l'opposé : $-x = (-1)x \in F$.`,
      },
      {
        name: "Intersection et réunion",
        statement: String.raw`Une intersection quelconque de sous-espaces vectoriels de $E$ est un sous-espace vectoriel de $E$. En revanche, la réunion $F \cup G$ de deux sous-espaces est un sous-espace si et seulement si $F \subset G$ ou $G \subset F$.`,
        proofIdea: String.raw`Intersection : $0_E$ appartient à chacun, et si $x$, $y$ sont dans tous les sous-espaces, $\lambda x + y$ aussi. Réunion : si aucune inclusion n'a lieu, on prend $x \in F \setminus G$ et $y \in G \setminus F$. Si $x + y$ était dans $F$, alors $y = (x + y) - x$ serait dans $F$ ; s'il était dans $G$, alors $x = (x + y) - y$ serait dans $G$. Donc $x + y \notin F \cup G$.`,
      },
      {
        name: "Sous-espace engendré",
        statement: String.raw`Pour toute partie $A$ de $E$, $\mathrm{Vect}\,(A)$ est un sous-espace vectoriel de $E$ qui contient $A$, et c'est le plus petit : tout sous-espace de $E$ qui contient $A$ contient $\mathrm{Vect}\,(A)$.`,
        proofIdea: String.raw`La somme de deux combinaisons linéaires d'éléments de $A$ et le produit d'une telle combinaison par un scalaire sont encore des combinaisons linéaires d'éléments de $A$. Et un sous-espace qui contient $A$ contient, par stabilité et par récurrence sur le nombre de termes, toutes les combinaisons linéaires d'éléments de $A$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Les espaces de référence : $K^n$, $K[X]$, $\mathcal{M}_{n,p}(K)$, l'espace $K^{\mathbb{N}}$ des suites et l'espace $\mathcal{F}(X, K)$ des fonctions d'un ensemble $X$ dans $K$.`,
        explanation: String.raw`Dans chacun, les opérations se font « terme à terme » : $(x_1, \dots, x_n) + (y_1, \dots, y_n) = (x_1 + y_1, \dots, x_n + y_n)$, $(f + g)(t) = f(t) + g(t)$, $(\lambda f)(t) = \lambda f(t)$. Les règles de calcul viennent alors de celles de $K$. Le vecteur nul est, selon le cas, le $n$-uplet $(0, \dots, 0)$, le polynôme nul, la matrice nulle, la suite nulle, la fonction nulle.`,
      },
      {
        statement: String.raw`Dans $\mathbb{R}^3$ : $F = \{(x, y, z) \mid x + y + z = 0\}$ et $G = \{(x, y, z) \mid x + y + z = 1\}$.`,
        explanation: String.raw`$F$ est un sous-espace : $(0, 0, 0) \in F$ et, si $(x, y, z)$ et $(x', y', z')$ sont dans $F$, la somme des coordonnées de $\lambda(x, y, z) + (x', y', z')$ vaut $\lambda(x + y + z) + (x' + y' + z') = 0$. On peut aussi écrire $F = \mathrm{Vect}\,((1, -1, 0), (1, 0, -1))$, car $(x, y, z) \in F$ équivaut à $(x, y, z) = -y\,(1, -1, 0) - z\,(1, 0, -1)$. $G$ n'est pas un sous-espace : il ne contient pas $(0, 0, 0)$.`,
      },
      {
        statement: String.raw`$\mathbb{C}$ est à la fois un $\mathbb{C}$-espace vectoriel et un $\mathbb{R}$-espace vectoriel.`,
        explanation: String.raw`La partie $\mathbb{R}$ est un sous-espace du $\mathbb{R}$-espace vectoriel $\mathbb{C}$, mais pas du $\mathbb{C}$-espace vectoriel $\mathbb{C}$ : $1 \in \mathbb{R}$ et $i \cdot 1 = i \notin \mathbb{R}$. La notion de sous-espace dépend du corps des scalaires.`,
      },
    ],
  },
};

export const VECTOR_SPACES_METHOD: HandwrittenSheet = {
  notion: "vector-spaces",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'un ensemble est un sous-espace vectoriel d'un espace connu (et donc un espace vectoriel), ou montrer qu'il n'en est pas un.`,
    whenToUse: String.raw`L'énoncé demande « montrer que $F$ est un espace vectoriel » ou « $F$ est-il un sous-espace vectoriel de $E$ ? », où $F$ est décrit par une condition : une équation sur des coordonnées, une propriété de fonctions, de suites ou de polynômes.`,
    steps: [
      {
        title: "Nommer l'espace de référence",
        detail: String.raw`Identifier un espace vectoriel connu $E$ ($\mathbb{R}^n$, $K[X]$, un espace de suites ou de fonctions…) qui contient $F$, et préciser le corps des scalaires. On ne revérifie jamais les règles de calcul de la définition : on montre que $F$ est un sous-espace de $E$.`,
      },
      {
        title: "Tester le vecteur nul",
        detail: String.raw`Vérifier que $0_E$ satisfait la condition qui définit $F$. Si ce n'est pas le cas, $F$ n'est pas un sous-espace et l'exercice est terminé. Si c'est le cas, on a seulement montré que $F$ n'est pas vide : il faut continuer.`,
      },
      {
        title: "Tester la stabilité",
        detail: String.raw`Prendre $x, y \in F$ et $\lambda \in K$ **quelconques**, écrire ce que signifie « $x \in F$ » et « $y \in F$ », puis montrer que $\lambda x + y$ vérifie encore la condition. Une condition qui s'écrit avec des égalités « linéaires » (sommes, multiples, valeurs en un point, dérivées, limites) passe en général ; un carré, un produit, une valeur absolue, une inégalité ou une constante non nulle doivent alerter.`,
      },
      {
        title: "Ou reconnaître une forme connue",
        detail: String.raw`Deux raccourcis évitent le calcul : écrire $F = \mathrm{Vect}\,(A)$ en paramétrant ses éléments, ou écrire $F$ comme une intersection de sous-espaces déjà connus. Dans les deux cas, le cours conclut directement.`,
      },
      {
        title: "Pour réfuter, donner un contre-exemple chiffré",
        detail: String.raw`Si la stabilité semble échouer, exhiber des vecteurs **explicites** de $F$ (et un scalaire explicite) dont la somme ou le multiple sort de $F$. Un calcul général « qui ne marche pas » n'est pas une preuve.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Conclure dès que $0_E \in F$ : c'est nécessaire, pas suffisant.`,
        counterexample: String.raw`$F = \{(x, y) \in \mathbb{R}^2 \mid xy = 0\}$ contient $(0, 0)$ et est stable par multiplication par un scalaire, mais $(1, 0) + (0, 1) = (1, 1) \notin F$. C'est la réunion des deux axes.`,
      },
      {
        statement: String.raw`Vérifier la stabilité par addition et oublier la multiplication par les scalaires, en particulier par les scalaires négatifs.`,
        counterexample: String.raw`$F = \{(x, y) \in \mathbb{R}^2 \mid x \ge 0\}$ contient $(0, 0)$ et est stable par addition, mais $(-1) \cdot (1, 0) = (-1, 0) \notin F$.`,
      },
      {
        statement: String.raw`Tester la stabilité sur un exemple et conclure que $F$ est un sous-espace : un exemple ne prouve qu'un échec. La stabilité se démontre pour des vecteurs quelconques.`,
      },
    ],
    workedExample: {
      statement: String.raw`Dans $E = \mathcal{F}(\mathbb{R}, \mathbb{R})$, les ensembles suivants sont-ils des sous-espaces vectoriels ?

$F_1 = \{f \in E \mid f(0) = f(1)\}$, $\quad F_2 = \{f \in E \mid f(0) = 1\}$, $\quad F_3 = \{f \in E \mid f \text{ est croissante}\}$.`,
      solution: String.raw`L'espace de référence est $E$, espace vectoriel réel dont le vecteur nul est la fonction nulle, notée $0$.

**$F_1$ est un sous-espace.** La fonction nulle vérifie $0(0) = 0 = 0(1)$, donc $0 \in F_1$. Soient $f, g \in F_1$ et $\lambda \in \mathbb{R}$. Alors
$$(\lambda f + g)(0) = \lambda f(0) + g(0) = \lambda f(1) + g(1) = (\lambda f + g)(1),$$
où l'égalité du milieu utilise $f(0) = f(1)$ et $g(0) = g(1)$. Donc $\lambda f + g \in F_1$.

**$F_2$ n'est pas un sous-espace.** La fonction nulle vaut $0$ en $0$, et non $1$ : $0 \notin F_2$.

**$F_3$ n'est pas un sous-espace.** Il contient pourtant la fonction nulle (constante, donc croissante) et il est stable par addition. Mais la fonction $f : t \mapsto t$ est croissante, alors que $(-1) \cdot f : t \mapsto -t$ ne l'est pas : $-f(0) = 0 > -1 = -f(1)$. Donc $f \in F_3$ et $(-1) \cdot f \notin F_3$.`,
    },
  },
};

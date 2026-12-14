import type { HandwrittenSheet } from "./define.ts";

export const EQUIVALENCE_RELATIONS_COURSE: HandwrittenSheet = {
  notion: "equivalence-relations",
  kind: "course",
  content: {
    intro: String.raw`Une relation d'équivalence formalise l'idée « être pareil d'un certain point de vue » : avoir le même reste modulo $n$, représenter la même fraction, avoir la même image par une application. Elle découpe l'ensemble en classes, et l'on peut alors raisonner sur les classes plutôt que sur les éléments : c'est le passage au quotient.`,
    definitions: [
      {
        term: "Relation d'équivalence",
        statement: String.raw`Une **relation binaire** $\mathcal{R}$ sur un ensemble $E$ est la donnée, pour chaque couple $(x, y) \in E^2$, d'un énoncé $x \mathrel{\mathcal{R}} y$ vrai ou faux. Elle est une **relation d'équivalence** si elle est :

- **réflexive** : pour tout $x \in E$, $x \mathrel{\mathcal{R}} x$ ;
- **symétrique** : pour tous $x, y \in E$, $x \mathrel{\mathcal{R}} y \Rightarrow y \mathrel{\mathcal{R}} x$ ;
- **transitive** : pour tous $x, y, z \in E$, ($x \mathrel{\mathcal{R}} y$ et $y \mathrel{\mathcal{R}} z$) $\Rightarrow x \mathrel{\mathcal{R}} z$.`,
      },
      {
        term: "Classe d'équivalence, ensemble quotient",
        statement: String.raw`Soit $\mathcal{R}$ une relation d'équivalence sur $E$. La **classe d'équivalence** de $x \in E$ est
$$\overline{x} = \{y \in E \mid x \mathrel{\mathcal{R}} y\}.$$
Tout élément d'une classe en est un **représentant**. L'**ensemble quotient** $E / \mathcal{R}$ est l'ensemble des classes d'équivalence : c'est une partie de $\mathcal{P}(E)$. L'application $\pi : E \to E / \mathcal{R}$, $x \mapsto \overline{x}$, est la **surjection canonique**.`,
      },
      {
        term: "Partition",
        statement: String.raw`Une **partition** de $E$ est un ensemble de parties de $E$ qui sont non vides, deux à deux disjointes, et dont la réunion est $E$. Autrement dit : tout élément de $E$ appartient à une et une seule de ces parties.`,
      },
    ],
    theorems: [
      {
        name: "Propriétés des classes",
        statement: String.raw`Soit $\mathcal{R}$ une relation d'équivalence sur $E$ et $x, y \in E$.

- $x \in \overline{x}$ ; en particulier une classe n'est jamais vide.
- $\overline{x} = \overline{y} \iff x \mathrel{\mathcal{R}} y \iff y \in \overline{x}$.
- Deux classes sont soit égales, soit disjointes.`,
        proofIdea: String.raw`Le premier point est la réflexivité. Si $x \mathrel{\mathcal{R}} y$ et $z \in \overline{y}$, alors $x \mathrel{\mathcal{R}} y$ et $y \mathrel{\mathcal{R}} z$ donnent $x \mathrel{\mathcal{R}} z$ par transitivité : $\overline{y} \subset \overline{x}$, et l'autre inclusion vient par symétrie. Enfin, si $z \in \overline{x} \cap \overline{y}$, alors $x \mathrel{\mathcal{R}} z$ et $z \mathrel{\mathcal{R}} y$, donc $x \mathrel{\mathcal{R}} y$ et $\overline{x} = \overline{y}$.`,
      },
      {
        name: "Équivalences et partitions",
        statement: String.raw`Les classes d'équivalence d'une relation d'équivalence sur $E$ forment une partition de $E$. Réciproquement, toute partition de $E$ est l'ensemble des classes d'une unique relation d'équivalence : celle définie par « $x$ et $y$ appartiennent à la même partie ».`,
        proofIdea: String.raw`Sens direct : les classes sont non vides, recouvrent $E$ (car $x \in \overline{x}$) et sont deux à deux disjointes d'après le théorème précédent. Réciproque : « être dans la même partie » est clairement réflexive, symétrique et transitive, et la classe de $x$ est la partie qui contient $x$.`,
      },
      {
        name: "Relation associée à une application",
        statement: String.raw`Soit $f : E \to F$ une application. La relation « $x \mathrel{\mathcal{R}} y \iff f(x) = f(y)$ » est une relation d'équivalence sur $E$. Ses classes sont les ensembles $f^{-1}(\{c\})$ pour $c \in f(E)$, et l'application
$$\overline{f} : E / \mathcal{R} \to f(E), \quad \overline{x} \mapsto f(x)$$
est bien définie et bijective.`,
        proofIdea: String.raw`Les trois propriétés viennent de celles de l'égalité dans $F$. $\overline{f}$ est bien définie car $\overline{x} = \overline{y}$ entraîne $f(x) = f(y)$ : la valeur ne dépend pas du représentant. Elle est injective car $f(x) = f(y)$ entraîne $\overline{x} = \overline{y}$, et surjective par définition de $f(E)$.`,
      },
      {
        name: "Passage au quotient",
        statement: String.raw`Soit $\mathcal{R}$ une relation d'équivalence sur $E$ et $g : E \to F$ une application. Il existe une application $\overline{g} : E / \mathcal{R} \to F$ telle que $\overline{g}(\overline{x}) = g(x)$ pour tout $x \in E$ si et seulement si $g$ est **constante sur chaque classe** : $x \mathrel{\mathcal{R}} y \Rightarrow g(x) = g(y)$. Elle est alors unique.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La congruence modulo $n$ sur $\mathbb{Z}$, pour $n \geq 1$ : $x \equiv y \ [n]$ si $n$ divise $x - y$.`,
        explanation: String.raw`C'est une relation d'équivalence : $n$ divise $0$ ; si $n$ divise $x - y$, il divise $y - x$ ; si $n$ divise $x - y$ et $y - z$, il divise leur somme $x - z$. La classe de $x$ est $\overline{x} = \{x + kn \mid k \in \mathbb{Z}\}$. Par division euclidienne, chaque entier est congru à un unique reste $r \in \{0, \dots, n - 1\}$ : il y a exactement $n$ classes, $\overline{0}, \overline{1}, \dots, \overline{n - 1}$, et le quotient se note $\mathbb{Z}/n\mathbb{Z}$.`,
      },
      {
        statement: String.raw`Les fractions : sur $\mathbb{Z} \times \mathbb{Z}^{\ast}$, on pose $(a, b) \sim (c, d)$ si $ad = bc$.`,
        explanation: String.raw`Réflexivité et symétrie sont immédiates. Transitivité : si $ad = bc$ et $cf = de$, alors $adf = bcf = bde$, donc $d(af - be) = 0$ et, comme $d \neq 0$, $af = be$. La classe de $(a, b)$ est l'ensemble des écritures de la fraction $\frac{a}{b}$ : par exemple $(1, 2) \sim (2, 4) \sim (-3, -6)$. L'ensemble quotient est (une construction de) $\mathbb{Q}$.`,
      },
      {
        statement: String.raw`Un non-exemple : sur $\mathbb{R}$, « $x \mathrel{\mathcal{R}} y$ si $|x - y| \leq 1$ ».`,
        explanation: String.raw`Cette relation est réflexive et symétrique, mais pas transitive : $0 \mathrel{\mathcal{R}} 1$ et $1 \mathrel{\mathcal{R}} 2$, alors que $|0 - 2| = 2 > 1$. « Être proche » n'est pas une relation d'équivalence.`,
      },
    ],
  },
};

export const EQUIVALENCE_RELATIONS_METHOD: HandwrittenSheet = {
  notion: "equivalence-relations",
  kind: "method",
  content: {
    goal: String.raw`Montrer qu'une relation est une relation d'équivalence, déterminer ses classes et décrire l'ensemble quotient.`,
    whenToUse: String.raw`L'énoncé définit une relation $\mathcal{R}$ sur un ensemble et demande de vérifier que c'est une relation d'équivalence, de « déterminer la classe de $a$ », de « décrire le quotient », ou de définir une application sur un quotient.`,
    steps: [
      {
        title: "Chercher une application cachée",
        detail: String.raw`Réécrire la condition $x \mathrel{\mathcal{R}} y$ pour voir si elle prend la forme $f(x) = f(y)$ pour une application $f$ bien choisie. Si oui, $\mathcal{R}$ est automatiquement une relation d'équivalence, et ses classes sont les ensembles $f^{-1}(\{c\})$, $c \in f(E)$.`,
      },
      {
        title: "Sinon, vérifier les trois propriétés",
        detail: String.raw`Réflexivité : prendre $x$ quelconque et vérifier $x \mathrel{\mathcal{R}} x$. Symétrie : supposer $x \mathrel{\mathcal{R}} y$ et montrer $y \mathrel{\mathcal{R}} x$. Transitivité : supposer $x \mathrel{\mathcal{R}} y$ et $y \mathrel{\mathcal{R}} z$, montrer $x \mathrel{\mathcal{R}} z$. Pour réfuter, un seul contre-exemple explicite à l'une des trois suffit.`,
      },
      {
        title: "Déterminer la classe d'un élément",
        detail: String.raw`Fixer $a \in E$ et résoudre « $x \mathrel{\mathcal{R}} a$ » d'inconnue $x \in E$ : l'ensemble des solutions est $\overline{a}$. Repérer les cas particuliers (classes plus petites ou plus grosses que les autres).`,
      },
      {
        title: "Décrire le quotient",
        detail: String.raw`Soit trouver un **système de représentants** : une partie $S \subset E$ qui contient exactement un élément de chaque classe. Soit, si $\mathcal{R}$ vient d'une application $f$, utiliser la bijection $E / \mathcal{R} \to f(E)$, $\overline{x} \mapsto f(x)$.`,
      },
      {
        title: "Pour définir une application sur le quotient",
        detail: String.raw`Une formule du type $\overline{x} \mapsto g(x)$ n'a de sens que si elle ne dépend pas du représentant : vérifier que $x \mathrel{\mathcal{R}} y$ entraîne $g(x) = g(y)$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que la réflexivité découle de la symétrie et de la transitivité (« $x \mathrel{\mathcal{R}} y$ et $y \mathrel{\mathcal{R}} x$ donnent $x \mathrel{\mathcal{R}} x$ ») : encore faut-il qu'il existe un $y$ en relation avec $x$.`,
        counterexample: String.raw`Sur $\mathbb{Z}$, la relation « $xy > 0$ » est symétrique et transitive (si $xy > 0$ et $yz > 0$, alors $x$, $y$, $z$ sont non nuls et de même signe), mais pas réflexive : $0 \times 0 = 0$ n'est pas strictement positif.`,
      },
      {
        statement: String.raw`Définir une application sur un quotient par une formule portant sur un représentant, sans vérifier que le résultat ne dépend pas du représentant choisi.`,
        counterexample: String.raw`« $\mathbb{Z}/3\mathbb{Z} \to \mathbb{Z}/6\mathbb{Z}$, classe de $x$ modulo $3$ $\mapsto$ classe de $x$ modulo $6$ » n'est pas une application : $0$ et $3$ ont la même classe modulo $3$, mais pas modulo $6$. Dans l'autre sens, de $\mathbb{Z}/6\mathbb{Z}$ vers $\mathbb{Z}/3\mathbb{Z}$, la formule est correcte, car $6 \mid x - y$ entraîne $3 \mid x - y$.`,
      },
      {
        statement: String.raw`Tenir la transitivité pour évidente dès que la relation « ressemble » à une ressemblance.`,
        counterexample: String.raw`Sur les parties non vides de $\{1, 2\}$, la relation « $A \cap B \neq \emptyset$ » est réflexive et symétrique, mais $\{1\} \mathrel{\mathcal{R}} \{1, 2\}$ et $\{1, 2\} \mathrel{\mathcal{R}} \{2\}$ alors que $\{1\} \cap \{2\} = \emptyset$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Sur $\mathbb{R}$, on définit $x \mathrel{\mathcal{R}} y$ par $x^2 - y^2 = x - y$. Montrer que $\mathcal{R}$ est une relation d'équivalence, déterminer la classe de chaque réel $a$, et décrire l'ensemble quotient.`,
      solution: String.raw`**Application cachée.** $x^2 - y^2 = x - y \iff x^2 - x = y^2 - y$. En posant $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2 - x$, on a donc $x \mathrel{\mathcal{R}} y \iff f(x) = f(y)$. Ainsi $\mathcal{R}$ est une relation d'équivalence : $f(x) = f(x)$ ; $f(x) = f(y)$ entraîne $f(y) = f(x)$ ; $f(x) = f(y)$ et $f(y) = f(z)$ entraînent $f(x) = f(z)$.

**Classe de $a$.** Pour $x \in \mathbb{R}$ :
$$x \mathrel{\mathcal{R}} a \iff x^2 - a^2 - (x - a) = 0 \iff (x - a)(x + a - 1) = 0 \iff x = a \text{ ou } x = 1 - a.$$
Donc $\overline{a} = \{a, 1 - a\}$. Cette classe a deux éléments, sauf si $a = 1 - a$, c'est-à-dire $a = \frac{1}{2}$ : $\overline{1/2} = \left\{\frac{1}{2}\right\}$. Par exemple $\overline{0} = \{0, 1\}$ et $\overline{3} = \{3, -2\}$.

**Quotient.** Deux descriptions.

- Par représentants : $S = \left[\frac{1}{2}, +\infty\right[$ contient exactement un élément de chaque classe. En effet, pour tout $a$, l'un des deux réels $a$ et $1 - a$ est $\geq \frac{1}{2}$ (leur somme vaut $1$) ; et s'ils le sont tous les deux, alors $a \geq \frac12$ et $a \leq \frac12$, donc $a = 1 - a = \frac{1}{2}$.
- Par l'application : $f(x) = \left(x - \frac{1}{2}\right)^2 - \frac{1}{4}$, donc $f(\mathbb{R}) = \left[-\frac{1}{4}, +\infty\right[$, et $\overline{x} \mapsto x^2 - x$ est une bijection de $\mathbb{R} / \mathcal{R}$ sur $\left[-\frac{1}{4}, +\infty\right[$.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

export const SETS_AND_MAPS_COURSE: HandwrittenSheet = {
  notion: "sets-and-maps",
  kind: "course",
  content: {
    intro: String.raw`Les ensembles et les applications sont le langage dans lequel s'écrivent toutes les mathématiques. Savoir si une application est injective, surjective ou bijective, c'est savoir si l'équation $f(x) = y$ a au plus une, au moins une ou exactement une solution : la question revient dans tous les domaines.`,
    definitions: [
      {
        term: "Opérations sur les ensembles",
        statement: String.raw`$A$ est **inclus** dans $E$, noté $A \subset E$, si tout élément de $A$ appartient à $E$ ; on dit alors que $A$ est une **partie** de $E$, et l'ensemble des parties de $E$ est noté $\mathcal{P}(E)$. Deux ensembles sont égaux si et seulement si chacun est inclus dans l'autre. Pour deux parties $A$ et $B$ de $E$ :

- **réunion** : $A \cup B = \{x \in E \mid x \in A \text{ ou } x \in B\}$ ;
- **intersection** : $A \cap B = \{x \in E \mid x \in A \text{ et } x \in B\}$ ;
- **complémentaire** : $\overline{A} = E \setminus A = \{x \in E \mid x \notin A\}$.

Le **produit cartésien** $E \times F$ est l'ensemble des couples $(x, y)$ avec $x \in E$ et $y \in F$.`,
      },
      {
        term: "Application, image directe, image réciproque",
        statement: String.raw`Une **application** $f : E \to F$ associe à chaque élément $x$ de l'ensemble de départ $E$ un unique élément $f(x)$ de l'ensemble d'arrivée $F$. Si $y = f(x)$, $y$ est l'**image** de $x$ et $x$ est un **antécédent** de $y$. Pour $A \subset E$ et $B \subset F$ :

- l'**image directe** de $A$ est $f(A) = \{f(x) \mid x \in A\} \subset F$ ;
- l'**image réciproque** de $B$ est $f^{-1}(B) = \{x \in E \mid f(x) \in B\} \subset E$.

La **composée** de $f : E \to F$ et $g : F \to G$ est $g \circ f : E \to G$, $x \mapsto g(f(x))$. L'**identité** de $E$ est $\mathrm{id}_E : x \mapsto x$.`,
      },
      {
        term: "Injection, surjection, bijection",
        statement: String.raw`Soit $f : E \to F$.

- $f$ est **injective** si deux éléments distincts ont des images distinctes : pour tous $x, x' \in E$, $f(x) = f(x') \Rightarrow x = x'$. Tout $y \in F$ a **au plus un** antécédent.
- $f$ est **surjective** si $f(E) = F$ : tout $y \in F$ a **au moins un** antécédent.
- $f$ est **bijective** si elle est injective et surjective : tout $y \in F$ a **exactement un** antécédent. L'application qui à $y$ associe cet antécédent est la **bijection réciproque** $f^{-1} : F \to E$.`,
      },
    ],
    theorems: [
      {
        name: "Lois de De Morgan et distributivité",
        statement: String.raw`Pour des parties $A$, $B$, $C$ d'un ensemble $E$ :
$$\overline{A \cup B} = \overline{A} \cap \overline{B}, \qquad \overline{A \cap B} = \overline{A} \cup \overline{B},$$
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \qquad A \cup (B \cap C) = (A \cup B) \cap (A \cup C).$$`,
        proofIdea: String.raw`Ce sont les règles du calcul logique traduites en ensembles. Par exemple, $x \notin A \cup B$ signifie « non ($x \in A$ ou $x \in B$) », c'est-à-dire « $x \notin A$ et $x \notin B$ ».`,
      },
      {
        name: "Composition",
        statement: String.raw`Soient $f : E \to F$ et $g : F \to G$.

- Si $f$ et $g$ sont injectives (resp. surjectives, bijectives), alors $g \circ f$ l'est aussi.
- Si $g \circ f$ est injective, alors $f$ est injective.
- Si $g \circ f$ est surjective, alors $g$ est surjective.`,
        proofIdea: String.raw`Pour le deuxième point : si $f(x) = f(x')$, alors $g(f(x)) = g(f(x'))$, donc $x = x'$ par injectivité de $g \circ f$. Pour le troisième : tout $z \in G$ s'écrit $z = g(f(x))$, donc $z$ a pour antécédent par $g$ l'élément $f(x)$. Le premier point se vérifie de même en enchaînant les définitions.`,
      },
      {
        name: "Caractérisation de la bijectivité par la réciproque",
        statement: String.raw`$f : E \to F$ est bijective si et seulement s'il existe $g : F \to E$ telle que
$$g \circ f = \mathrm{id}_E \quad \text{et} \quad f \circ g = \mathrm{id}_F.$$
Une telle $g$ est alors unique : c'est $f^{-1}$. Si $f : E \to F$ et $g : F \to G$ sont bijectives, $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.`,
        proofIdea: String.raw`Si $g$ existe : $g \circ f = \mathrm{id}_E$ est injective, donc $f$ aussi ; $f \circ g = \mathrm{id}_F$ est surjective, donc $f$ aussi. Réciproquement, si $f$ est bijective, $g = f^{-1}$ convient par définition. Unicité : si $g$ convient, $g = g \circ (f \circ f^{-1}) = (g \circ f) \circ f^{-1} = f^{-1}$.`,
      },
      {
        name: "Images directes et réciproques",
        statement: String.raw`Soient $f : E \to F$, $A, A' \subset E$ et $B, B' \subset F$.

- L'image réciproque respecte toutes les opérations : $f^{-1}(B \cup B') = f^{-1}(B) \cup f^{-1}(B')$, $f^{-1}(B \cap B') = f^{-1}(B) \cap f^{-1}(B')$ et $f^{-1}(F \setminus B) = E \setminus f^{-1}(B)$.
- Pour l'image directe : $f(A \cup A') = f(A) \cup f(A')$, mais seulement $f(A \cap A') \subset f(A) \cap f(A')$, avec égalité lorsque $f$ est injective.
- $A \subset f^{-1}(f(A))$, avec égalité si $f$ est injective ; $f(f^{-1}(B)) = B \cap f(E) \subset B$, avec égalité si $f$ est surjective.`,
        proofIdea: String.raw`Tout découle de l'équivalence $x \in f^{-1}(B) \iff f(x) \in B$, qui transforme une opération sur les parties de $F$ en la même opération sur les parties de $E$. Pour l'intersection d'images directes : si $y \in f(A) \cap f(A')$, alors $y = f(a) = f(a')$ avec $a \in A$ et $a' \in A'$ ; il faut l'injectivité pour conclure $a = a' \in A \cap A'$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La formule $x \mapsto x^2$, selon les ensembles de départ et d'arrivée.`,
        explanation: String.raw`De $\mathbb{R}$ dans $\mathbb{R}$ : ni injective ($(-1)^2 = 1^2$), ni surjective ($-1$ n'a pas d'antécédent). De $\mathbb{R}$ dans $\mathbb{R}_+$ : surjective, non injective. De $\mathbb{R}_+$ dans $\mathbb{R}$ : injective, non surjective. De $\mathbb{R}_+$ dans $\mathbb{R}_+$ : bijective, de réciproque $y \mapsto \sqrt{y}$. Une application, c'est une formule **et** deux ensembles.`,
      },
      {
        statement: String.raw`Sur $\mathbb{N}$ : $f : n \mapsto n + 1$, et $g$ définie par $g(0) = 0$ et $g(n) = n - 1$ si $n \geq 1$.`,
        explanation: String.raw`$f$ est injective mais pas surjective ($0$ n'a pas d'antécédent) ; $g$ est surjective mais pas injective ($g(0) = g(1) = 0$). On a $g \circ f = \mathrm{id}_{\mathbb{N}}$, mais $f \circ g \neq \mathrm{id}_{\mathbb{N}}$ puisque $f(g(0)) = 1$. Une seule des deux égalités $g \circ f = \mathrm{id}$, $f \circ g = \mathrm{id}$ ne suffit donc pas pour que $f$ soit bijective.`,
      },
      {
        statement: String.raw`$f : \mathbb{R}^2 \to \mathbb{R}^2$, $(x, y) \mapsto (x + y, x - y)$.`,
        explanation: String.raw`Pour $(u, v) \in \mathbb{R}^2$ fixé, le système $x + y = u$, $x - y = v$ a pour unique solution $x = \frac{u + v}{2}$, $y = \frac{u - v}{2}$. Donc $f$ est bijective et $f^{-1}(u, v) = \left(\frac{u + v}{2}, \frac{u - v}{2}\right)$.`,
      },
    ],
  },
};

export const SETS_AND_MAPS_METHOD: HandwrittenSheet = {
  notion: "sets-and-maps",
  kind: "method",
  content: {
    goal: String.raw`Déterminer si une application donnée est injective, surjective, bijective, et calculer sa bijection réciproque quand elle existe.`,
    whenToUse: String.raw`L'énoncé demande « $f$ est-elle injective ? surjective ? », « montrer que $f$ est une bijection de $E$ sur $F$ », « déterminer $f^{-1}$ », ou encore de résoudre l'équation $f(x) = y$ en discutant selon $y$.`,
    steps: [
      {
        title: "Fixer les ensembles de départ et d'arrivée",
        detail: String.raw`Écrire $f : E \to F$ et vérifier que $f$ est bien définie : $f(x)$ existe pour tout $x \in E$ et appartient à $F$. La réponse dépend de $E$ et de $F$ autant que de la formule.`,
      },
      {
        title: "Injectivité : partir de f(x) = f(x')",
        detail: String.raw`Prendre $x, x' \in E$ tels que $f(x) = f(x')$ et en déduire $x = x'$. Pour montrer que $f$ **n'est pas** injective, il suffit d'exhiber deux éléments distincts, explicites, qui ont la même image.`,
      },
      {
        title: "Surjectivité : résoudre f(x) = y",
        detail: String.raw`Fixer $y \in F$ quelconque et chercher $x \in E$ tel que $f(x) = y$ ; vérifier que le $x$ trouvé appartient bien à $E$. Pour montrer que $f$ **n'est pas** surjective, exhiber un élément explicite de $F$ sans antécédent.`,
      },
      {
        title: "Bijectivité : tout faire d'un coup",
        detail: String.raw`Fixer $y \in F$ et résoudre l'équation $f(x) = y$ d'inconnue $x \in E$ **par équivalences**. Si elle a une unique solution pour chaque $y$, $f$ est bijective et cette solution, exprimée en fonction de $y$, est $f^{-1}(y)$. Variante : proposer une application $g : F \to E$ et vérifier $g \circ f = \mathrm{id}_E$ **et** $f \circ g = \mathrm{id}_F$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Confondre l'image réciproque $f^{-1}(B)$ d'une partie, qui existe pour toute application, avec la bijection réciproque $f^{-1}$, qui n'existe que si $f$ est bijective.`,
        counterexample: String.raw`$f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2$, n'est pas bijective, et pourtant $f^{-1}([1, 4]) = [-2, -1] \cup [1, 2]$ a un sens.`,
      },
      {
        statement: String.raw`Résoudre $f(x) = y$ par le calcul sans vérifier que la solution trouvée est dans l'ensemble de départ.`,
        counterexample: String.raw`$f : \mathbb{N} \to \mathbb{N}$, $n \mapsto 2n$. L'équation $2n = y$ donne $n = y/2$, mais pour $y = 3$ ce n'est pas un entier : $3$ n'a pas d'antécédent et $f$ n'est pas surjective.`,
      },
      {
        statement: String.raw`Écrire $f(A \cap A') = f(A) \cap f(A')$ sans hypothèse : seule l'inclusion $\subset$ est toujours vraie.`,
        counterexample: String.raw`Pour $f : x \mapsto x^2$ sur $\mathbb{R}$, $A = [-1, 0]$ et $A' = [0, 1]$ : $f(A \cap A') = \{0\}$ alors que $f(A) \cap f(A') = [0, 1]$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Montrer que $f : x \mapsto \dfrac{2x + 1}{x - 1}$ définit une bijection de $\mathbb{R} \setminus \{1\}$ sur $\mathbb{R} \setminus \{2\}$ et déterminer sa réciproque.`,
      solution: String.raw`**$f$ est bien définie.** Pour $x \neq 1$, le dénominateur ne s'annule pas. De plus $f(x) \neq 2$ : sinon $2x + 1 = 2(x - 1)$, soit $1 = -2$, ce qui est absurde. Donc $f$ est une application de $\mathbb{R} \setminus \{1\}$ dans $\mathbb{R} \setminus \{2\}$.

**Résolution de $f(x) = y$.** Soit $y \in \mathbb{R} \setminus \{2\}$. Pour $x \in \mathbb{R} \setminus \{1\}$ :
$$f(x) = y \iff 2x + 1 = y(x - 1) \iff x(y - 2) = y + 1 \iff x = \frac{y + 1}{y - 2},$$
la première équivalence utilisant $x \neq 1$ et la dernière $y \neq 2$.

**La solution est dans l'ensemble de départ.** Si l'on avait $\dfrac{y + 1}{y - 2} = 1$, on aurait $y + 1 = y - 2$, soit $1 = -2$ : absurde. Donc $\dfrac{y + 1}{y - 2} \in \mathbb{R} \setminus \{1\}$.

**Conclusion.** Tout $y \in \mathbb{R} \setminus \{2\}$ a un unique antécédent par $f$ dans $\mathbb{R} \setminus \{1\}$ : $f$ est bijective et
$$f^{-1} : \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{1\}, \quad y \mapsto \frac{y + 1}{y - 2}.$$

Contrôle : $f(2) = 5$ et $f^{-1}(5) = \frac{6}{3} = 2$.`,
    },
  },
};

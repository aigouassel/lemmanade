import type { HandwrittenSheet } from "./define.ts";

export const COUNTING_PRINCIPLES_COURSE: HandwrittenSheet = {
  notion: "counting-principles",
  kind: "course",
  content: {
    intro: String.raw`Dénombrer, c'est déterminer le cardinal d'un ensemble fini sans en dresser la liste. Presque tout repose sur trois idées : deux ensembles en bijection ont le même cardinal, les cas disjoints s'additionnent, les choix successifs se multiplient.`,
    definitions: [
      {
        term: "Ensemble fini, cardinal",
        statement: String.raw`Un ensemble $E$ est **fini** s'il est vide ou s'il existe un entier $n \geq 1$ et une bijection de $\{1, \dots, n\}$ sur $E$. Cet entier $n$ est alors unique : c'est le **cardinal** de $E$, noté $|E|$ ou $\operatorname{card} E$ ; on pose $|\emptyset| = 0$. Numéroter les éléments de $E$ de $1$ à $n$, sans oubli ni répétition, c'est exactement construire une telle bijection.`,
      },
      {
        term: "Réunion disjointe",
        statement: String.raw`Des ensembles $A_1, \dots, A_k$ sont **deux à deux disjoints** si $A_i \cap A_j = \emptyset$ dès que $i \neq j$. Leur réunion est alors dite **disjointe**. En dénombrement, cela correspond à une distinction de cas qui s'excluent mutuellement.`,
      },
    ],
    theorems: [
      {
        name: "Principe de bijection et comparaison",
        statement: String.raw`Soient $E$ et $F$ deux ensembles finis.

- S'il existe une bijection de $E$ sur $F$, alors $|E| = |F|$.
- S'il existe une injection de $E$ dans $F$, alors $|E| \leq |F|$ ; s'il existe une surjection de $E$ sur $F$, alors $|E| \geq |F|$.
- Si $A \subset E$, alors $|A| \leq |E|$, avec égalité si et seulement si $A = E$.
- Si $|E| = |F|$, une application $f : E \to F$ est injective si et seulement si elle est surjective, si et seulement si elle est bijective.`,
        proofIdea: String.raw`Le premier point : composer une numérotation de $E$ avec la bijection donne une numérotation de $F$. Pour le dernier : si $f$ est injective, $|f(E)| = |E| = |F|$ et $f(E) \subset F$, donc $f(E) = F$ ; si $f$ est surjective mais pas injective, deux éléments ont la même image et $|f(E)| < |E| = |F|$, ce qui contredit $f(E) = F$.`,
      },
      {
        name: "Principe de la somme",
        statement: String.raw`Si $A_1, \dots, A_k$ sont des ensembles finis **deux à deux disjoints**, alors
$$|A_1 \cup \dots \cup A_k| = |A_1| + \dots + |A_k|.$$
En particulier, pour une partie $A$ d'un ensemble fini $E$ : $|E \setminus A| = |E| - |A|$ (passage au complémentaire).`,
        proofIdea: String.raw`Pour deux ensembles : numéroter les éléments de $A_1$ de $1$ à $p$ puis ceux de $A_2$ de $p + 1$ à $p + q$ ; comme $A_1 \cap A_2 = \emptyset$, aucun élément ne reçoit deux numéros. Le cas général s'en déduit par récurrence sur $k$. Pour le complémentaire, $E$ est la réunion disjointe de $A$ et de $E \setminus A$.`,
      },
      {
        name: "Principe du produit",
        statement: String.raw`Si $E_1, \dots, E_k$ sont finis, alors $|E_1 \times \dots \times E_k| = |E_1| \times \dots \times |E_k|$.

Forme « choix successifs » : si chaque objet d'un ensemble est déterminé, de façon unique, par une suite de $k$ choix, et si le $i$-ième choix offre toujours $n_i$ possibilités **quels que soient les choix précédents**, alors l'ensemble contient $n_1 \times n_2 \times \dots \times n_k$ objets.

Lemme des bergers : si $f : E \to F$ est une application entre ensembles finis telle que chaque élément de $F$ ait exactement $p$ antécédents, alors $|E| = p \, |F|$.`,
        proofIdea: String.raw`$E \times F$ est la réunion disjointe des « tranches » $\{x\} \times F$ pour $x \in E$ : il y a $|E|$ tranches, chacune de cardinal $|F|$, et le principe de la somme conclut. De même, $E$ est la réunion disjointe des $f^{-1}(\{y\})$, $y \in F$. Les choix successifs se traitent par récurrence sur $k$ avec le lemme des bergers.`,
      },
      {
        name: "Applications et parties",
        statement: String.raw`Soient $E$ et $F$ deux ensembles finis, avec $|E| = p$ et $|F| = n$.

- Le nombre d'applications de $E$ dans $F$ est $n^p = |F|^{|E|}$. C'est aussi le nombre de $p$-listes $(y_1, \dots, y_p)$ d'éléments de $F$, répétitions permises.
- Le nombre de parties de $E$ est $|\mathcal{P}(E)| = 2^p$.`,
        proofIdea: String.raw`Une application est déterminée par le choix de l'image de chacun des $p$ éléments de $E$ : $n$ possibilités à chaque fois. Une partie $A$ de $E$ est déterminée par le choix, pour chaque élément, de le prendre ou non : cela met $\mathcal{P}(E)$ en bijection avec les applications de $E$ dans $\{0, 1\}$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Codes à quatre chiffres (de $0000$ à $9999$).`,
        explanation: String.raw`Un code est une $4$-liste de chiffres : il y en a $10^4 = 10\,000$. Codes à chiffres tous distincts : $10$ choix pour le premier chiffre, puis $9$, $8$, $7$, soit $10 \times 9 \times 8 \times 7 = 5040$. Codes ayant au moins un chiffre répété : par complémentaire, $10\,000 - 5040 = 4960$.`,
      },
      {
        statement: String.raw`Nombre de diviseurs positifs de $360 = 2^3 \times 3^2 \times 5$.`,
        explanation: String.raw`Un diviseur positif s'écrit de façon unique $2^a 3^b 5^c$ avec $0 \leq a \leq 3$, $0 \leq b \leq 2$, $0 \leq c \leq 1$. L'ensemble des diviseurs est donc en bijection avec $\{0, 1, 2, 3\} \times \{0, 1, 2\} \times \{0, 1\}$ : il y en a $4 \times 3 \times 2 = 24$.`,
      },
      {
        statement: String.raw`Mots d'au plus trois lettres (au moins une) sur un alphabet de $26$ lettres.`,
        explanation: String.raw`Les mots de longueur $1$, $2$ et $3$ forment trois ensembles disjoints, de cardinaux $26$, $26^2$ et $26^3$ par le principe du produit. Le principe de la somme donne $26 + 676 + 17\,576 = 18\,278$ mots.`,
      },
    ],
  },
};

export const COUNTING_PRINCIPLES_METHOD: HandwrittenSheet = {
  notion: "counting-principles",
  kind: "method",
  content: {
    goal: String.raw`Dénombrer un ensemble fini en le construisant par choix successifs (produit), en distinguant des cas disjoints (somme) ou en passant au complémentaire.`,
    whenToUse: String.raw`L'énoncé demande « combien de … » : codes, mots, nombres dont les chiffres vérifient une contrainte, répartitions, tirages. On l'utilise dès que les objets se décrivent par une suite de choix élémentaires.`,
    steps: [
      {
        title: "Décrire précisément un objet",
        detail: String.raw`Dire ce qu'est un objet à compter : une liste (l'ordre compte) ou un ensemble (il ne compte pas) ? Les répétitions sont-elles permises ? Quelles sont les contraintes ? Écrire deux ou trois objets valides et un objet invalide aide à fixer le modèle.`,
      },
      {
        title: "Construire l'objet par choix successifs",
        detail: String.raw`Décrire une procédure qui fabrique chaque objet : premier choix, deuxième choix, etc. Deux vérifications : chaque objet est obtenu par **une seule** suite de choix (ni oubli, ni doublon), et le nombre de possibilités à chaque étape ne dépend pas des choix précédents. On multiplie alors.`,
      },
      {
        title: "Commencer par le choix le plus contraint",
        detail: String.raw`Si le nombre de possibilités d'une étape dépend des choix déjà faits, changer l'ordre des choix : traiter d'abord la position ou l'élément soumis au plus de contraintes.`,
      },
      {
        title: "Sinon, séparer en cas disjoints",
        detail: String.raw`Si aucun ordre ne convient, découper l'ensemble en cas qui s'excluent et qui couvrent tout, dénombrer chaque cas par produit, puis additionner. Pour « au moins un », penser d'abord au complémentaire : total moins « aucun ».`,
      },
      {
        title: "Contrôler",
        detail: String.raw`Tester la démarche sur une version réduite que l'on peut lister à la main, ou recompter par une autre voie (par exemple en vérifiant que les cas complémentaires redonnent bien le total).`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Utiliser une construction qui fabrique plusieurs fois le même objet, typiquement pour « au moins un » : « je place un élément imposé, puis je complète librement ».`,
        counterexample: String.raw`Mots de $3$ lettres sur $\{A, B\}$ contenant au moins un $A$ : « choisir la position d'un $A$ ($3$ choix), puis les deux autres lettres ($2^2$ choix) » donne $12$, plus que les $2^3 = 8$ mots existants ; $AAB$ est fabriqué deux fois. La bonne réponse est $8 - 1 = 7$ (tous les mots sauf $BBB$).`,
      },
      {
        statement: String.raw`Additionner les cardinaux de cas qui ne sont pas disjoints.`,
        counterexample: String.raw`Codes à quatre chiffres qui commencent ou finissent par $0$ : il y en a $1000$ qui commencent par $0$ et $1000$ qui finissent par $0$, mais pas $2000$ en tout : les $100$ codes qui commencent et finissent par $0$ sont dans les deux cas. Le bon total est $1000 + 1000 - 100 = 1900$.`,
      },
      {
        statement: String.raw`Inverser la base et l'exposant : le nombre d'applications de $E$ dans $F$ est $|F|^{|E|}$. On élève le nombre de possibilités par choix à la puissance le nombre de choix.`,
        counterexample: String.raw`Distribuer $3$ lettres distinctes dans $5$ boîtes : chaque lettre choisit sa boîte, donc $5^3 = 125$ façons, et non $3^5 = 243$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Combien y a-t-il d'entiers entre $100$ et $999$ qui sont pairs et dont les trois chiffres sont deux à deux distincts ?`,
      solution: String.raw`**Modèle.** Un tel entier est une liste $(c, d, u)$ de chiffres (centaines, dizaines, unités) avec $c \neq 0$, $u \in \{0, 2, 4, 6, 8\}$ et $c$, $d$, $u$ deux à deux distincts.

**Ordre des choix.** Le chiffre le plus contraint est $u$, puis $c$. Mais le nombre de choix pour $c$ dépend de $u$ : si $u = 0$, l'interdiction $c \neq 0$ est déjà assurée par $c \neq u$ ; sinon, $c$ doit éviter à la fois $0$ et $u$. On sépare donc en deux cas disjoints.

**Cas 1 : $u = 0$.** $1$ choix pour $u$ ; $c \in \{1, \dots, 9\}$ : $9$ choix ; $d$ différent de $c$ et de $u$ : $8$ choix. Soit $1 \times 9 \times 8 = 72$ entiers.

**Cas 2 : $u \in \{2, 4, 6, 8\}$.** $4$ choix pour $u$ ; $c \in \{1, \dots, 9\} \setminus \{u\}$ : $8$ choix ; $d$ différent de $c$ et de $u$ (mais $d = 0$ est permis) : $8$ choix. Soit $4 \times 8 \times 8 = 256$ entiers.

**Total.** Par le principe de la somme : $72 + 256 = 328$.

**Contrôle.** Entiers à trois chiffres distincts, sans condition de parité : $9 \times 9 \times 8 = 648$ ($c$, puis $d \neq c$, puis $u$). Impairs : $5$ choix pour $u$, puis $8$ pour $c$ (ni $0$ ni $u$), puis $8$ pour $d$, soit $320$. On retrouve bien $328 + 320 = 648$.`,
    },
  },
};

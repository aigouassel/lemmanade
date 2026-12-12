import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const CONDITIONAL_PROBABILITY_COURSE: HandwrittenSheet = {
  notion: "conditional-probability",
  kind: "course",
  content: {
    intro: r`Conditionner par un événement $B$, c'est mettre à jour les probabilités quand on apprend que $B$ est réalisé. Trois formules en découlent : probabilités composées pour enchaîner des étapes, probabilités totales pour raisonner par cas, Bayes pour remonter de l'effet à la cause.`,
    definitions: [
      {
        term: "Probabilité conditionnelle",
        statement: r`Soit $(\Omega, \mathcal{A}, P)$ un espace probabilisé et $B$ un événement tel que $P(B) > 0$. La **probabilité de $A$ sachant $B$** est

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

L'application $A \mapsto P(A \mid B)$ est une probabilité sur $(\Omega, \mathcal{A})$ ; on la note aussi $P_B$.`,
      },
      {
        term: "Système complet d'événements",
        statement: r`Une famille finie ou dénombrable $(B_i)_{i \in I}$ d'événements est un **système complet** s'ils sont deux à deux disjoints et de réunion $\Omega$. Par exemple, $(B, \overline{B})$.`,
      },
    ],
    theorems: [
      {
        name: "Formule des probabilités composées",
        statement: r`Si $P(A_1 \cap \dots \cap A_{n-1}) > 0$, alors

$$P(A_1 \cap \dots \cap A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2) \cdots P(A_n \mid A_1 \cap \dots \cap A_{n-1}).$$`,
        proofIdea: r`L'hypothèse garantit que tous les conditionnements ont un sens, puisque $P(A_1 \cap \dots \cap A_k) \geq P(A_1 \cap \dots \cap A_{n-1}) > 0$ pour $k \leq n - 1$. Le produit est télescopique : chaque facteur vaut $\frac{P(A_1 \cap \dots \cap A_k)}{P(A_1 \cap \dots \cap A_{k-1})}$.`,
      },
      {
        name: "Formule des probabilités totales",
        statement: r`Si $(B_i)_{i \in I}$ est un système complet d'événements tous de probabilité strictement positive, alors pour tout événement $A$ :

$$P(A) = \sum_{i \in I} P(A \mid B_i)\,P(B_i).$$`,
        proofIdea: r`$A$ est la réunion disjointe des $A \cap B_i$ : la $\sigma$-additivité donne $P(A) = \sum_i P(A \cap B_i)$, et $P(A \cap B_i) = P(A \mid B_i)P(B_i)$.`,
      },
      {
        name: "Formule de Bayes",
        statement: r`Sous les mêmes hypothèses, si de plus $P(A) > 0$, pour tout $j \in I$ :

$$P(B_j \mid A) = \frac{P(A \mid B_j)\,P(B_j)}{\sum_{i \in I} P(A \mid B_i)\,P(B_i)}.$$`,
        proofIdea: r`$P(B_j \mid A) = \frac{P(A \cap B_j)}{P(A)}$ ; écrire le numérateur $P(A \mid B_j)P(B_j)$ et le dénominateur par la formule des probabilités totales.`,
      },
    ],
    examples: [
      {
        statement: r`Tirer sans remise trois boules dans une urne de $5$ rouges et $5$ noires : probabilité de trois rouges.`,
        explanation: r`Avec $R_k$ l'événement « la $k$-ième boule est rouge », les probabilités composées donnent $P(R_1 \cap R_2 \cap R_3) = \frac{5}{10} \cdot \frac{4}{9} \cdot \frac{3}{8} = \frac{1}{12}$, ce que confirme le dénombrement $\binom{5}{3} / \binom{10}{3} = \frac{10}{120}$.`,
      },
      {
        statement: r`Un test de dépistage : maladie de prévalence $1\,\%$, test positif chez $99\,\%$ des malades et chez $5\,\%$ des personnes saines.`,
        explanation: r`Avec $M$ « malade » et $T$ « test positif », Bayes donne

$$P(M \mid T) = \frac{0{,}99 \times 0{,}01}{0{,}99 \times 0{,}01 + 0{,}05 \times 0{,}99} = \frac{1}{6}.$$

Un test positif ne laisse qu'une chance sur six d'être malade : les faux positifs, issus d'une population saine bien plus nombreuse, l'emportent.`,
      },
      {
        statement: r`$P(\,\cdot \mid B)$ est une probabilité, mais $B \mapsto P(A \mid B)$ n'en est pas une.`,
        explanation: r`On a toujours $P(A \mid B) + P(\overline{A} \mid B) = 1$, mais en général $P(A \mid B) + P(A \mid \overline{B}) \neq 1$ : pour $A = \Omega$, la somme vaut $2$.`,
      },
    ],
  },
};

export const CONDITIONAL_PROBABILITY_METHOD: HandwrittenSheet = {
  notion: "conditional-probability",
  kind: "method",
  content: {
    goal: r`Calculer une probabilité dans une expérience en plusieurs étapes, ou la probabilité d'une cause sachant un effet observé.`,
    whenToUse: r`L'énoncé donne des probabilités « sachant » (taux de réussite d'un test, composition d'une urne choisie au hasard, transition d'une étape à la suivante) ; l'expérience se déroule en étapes successives ; on demande la probabilité d'une cause après avoir observé un résultat.`,
    steps: [
      {
        title: "Nommer les événements",
        detail: r`Introduire une notation pour chaque événement utile ($M$ : « malade », $T$ : « test positif », $U_i$ : « on a choisi l'urne $i$ »). Traduire chaque donnée de l'énoncé : un pourcentage « parmi les malades » est une probabilité conditionnelle $P(\,\cdot \mid M)$, pas une probabilité d'intersection.`,
      },
      {
        title: "Choisir un système complet",
        detail: r`Le plus souvent, les causes possibles ou les résultats de la première étape : $(M, \overline{M})$, $(U_1, \dots, U_n)$. Vérifier qu'ils sont deux à deux disjoints, de réunion $\Omega$, et de probabilités non nulles. Un arbre pondéré représente bien la situation.`,
      },
      {
        title: "Probabilités totales",
        detail: r`$P(A) = \sum_i P(A \mid B_i)\,P(B_i)$ : dans l'arbre, la somme sur toutes les branches qui mènent à $A$ des produits des poids le long de la branche.`,
      },
      {
        title: "Inverser avec Bayes",
        detail: r`Pour $P(B_j \mid A)$, diviser la contribution de la branche $B_j$ par le total $P(A)$ calculé à l'étape précédente. Contrôler que les $P(B_i \mid A)$ somment à $1$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Confondre $P(A \mid B)$ et $P(B \mid A)$.`,
        counterexample: r`Dans l'exemple du dépistage, $P(T \mid M) = 0{,}99$ mais $P(M \mid T) = \frac{1}{6}$. Quand $P(A \cap B) > 0$, elles ne sont égales que si $P(A) = P(B)$.`,
      },
      {
        statement: r`Croire que $P(A \mid B) + P(A \mid \overline{B}) = 1$.`,
        counterexample: r`Avec un dé équilibré, $A = \{6\}$ et $B = \{1, 2\}$ : $P(A \mid B) = 0$ et $P(A \mid \overline{B}) = \frac{1}{4}$, de somme $\frac{1}{4}$. C'est $P(A \mid B) + P(\overline{A} \mid B)$ qui vaut toujours $1$.`,
      },
      {
        statement: r`Appliquer la formule des probabilités totales à une famille qui n'est pas un système complet : des cas qui se recouvrent, ou qui ne couvrent pas tout $\Omega$.`,
      },
    ],
    workedExample: {
      statement: r`Un sac contient deux pièces : l'une équilibrée, l'autre à deux côtés pile. On en choisit une au hasard et on la lance deux fois ; on obtient deux fois pile. Quelle est la probabilité d'avoir choisi la pièce truquée ? Quelle est la probabilité d'obtenir pile au troisième lancer ?`,
      solution: r`Soit $T$ « la pièce est truquée » et $D$ « deux piles aux deux premiers lancers ». $(T, \overline{T})$ est un système complet, avec $P(T) = P(\overline{T}) = \frac{1}{2}$, $P(D \mid T) = 1$ et $P(D \mid \overline{T}) = \frac{1}{4}$. Probabilités totales : $P(D) = \frac{1}{2} + \frac{1}{8} = \frac{5}{8}$. Bayes :

$$P(T \mid D) = \frac{1 \times \frac{1}{2}}{\frac{5}{8}} = \frac{4}{5}.$$

Pour le troisième lancer, on raisonne sous $P_D$, avec le système complet $(T, \overline{T})$ de probabilités $\frac{4}{5}$ et $\frac{1}{5}$ : la probabilité de pile est $\frac{4}{5} \times 1 + \frac{1}{5} \times \frac{1}{2} = \frac{9}{10}$, puisque, la pièce étant fixée, les lancers sont indépendants.`,
    },
  },
};

import type { HandwrittenSheet } from "./define.ts";

const r = String.raw;

export const SUPREMUM_PROPERTY_COURSE: HandwrittenSheet = {
  notion: "supremum-property",
  kind: "course",
  content: {
    intro: r`La borne supérieure d'une partie de $\mathbb{R}$ est son plus petit majorant : elle remplace le maximum quand celui-ci n'existe pas. Son existence est la propriété qui distingue $\mathbb{R}$ de $\mathbb{Q}$, et toute l'analyse réelle (limites, continuité, intégrale) repose sur elle.`,
    definitions: [
      {
        term: "Majorant, minorant, partie bornée",
        statement: r`Soit $A \subset \mathbb{R}$. Un réel $M$ est un **majorant** de $A$ si $a \le M$ pour tout $a \in A$ ; un réel $m$ est un **minorant** de $A$ si $m \le a$ pour tout $a \in A$. La partie $A$ est **majorée** (resp. **minorée**) si elle admet un majorant (resp. un minorant), et **bornée** si elle est à la fois majorée et minorée.`,
      },
      {
        term: "Plus grand élément, plus petit élément",
        statement: r`Un réel $M$ est le **plus grand élément** (ou **maximum**) de $A$ si $M$ majore $A$ **et** $M \in A$ ; on le note $\max A$. De même, le **plus petit élément** (ou **minimum**) de $A$ est un minorant de $A$ qui appartient à $A$, noté $\min A$. S'il existe, il est unique, mais une partie bornée non vide peut ne pas en avoir.`,
      },
      {
        term: "Borne supérieure, borne inférieure",
        statement: r`La **borne supérieure** de $A$, notée $\sup A$, est le plus petit des majorants de $A$, s'il existe. La **borne inférieure** de $A$, notée $\inf A$, est le plus grand des minorants de $A$, s'il existe. Si $A$ a un maximum, alors $\sup A = \max A$ ; en général, $\sup A$ n'appartient pas forcément à $A$.`,
      },
    ],
    theorems: [
      {
        name: "Propriété de la borne supérieure",
        statement: r`Toute partie **non vide et majorée** de $\mathbb{R}$ admet une borne supérieure. Toute partie non vide et minorée de $\mathbb{R}$ admet une borne inférieure.`,
        proofIdea: r`La première affirmation est la propriété fondamentale de $\mathbb{R}$ : selon la construction choisie, c'est un axiome ou un théorème, et on l'admet ici. La seconde s'en déduit : si $A$ est non vide et minorée, $-A = \{-a : a \in A\}$ est non vide et majorée, et $\inf A = -\sup(-A)$.`,
      },
      {
        name: "Caractérisation de la borne supérieure",
        statement: r`Soit $A$ une partie non vide et majorée de $\mathbb{R}$, et $M$ un réel. Alors $M = \sup A$ si et seulement si :

- $M$ majore $A$ : pour tout $a \in A$, $a \le M$ ;
- pour tout $\varepsilon > 0$, il existe $a \in A$ tel que $M - \varepsilon < a$.

De même, $m = \inf A$ si et seulement si $m$ minore $A$ et, pour tout $\varepsilon > 0$, il existe $a \in A$ tel que $a < m + \varepsilon$.`,
        proofIdea: r`La seconde condition dit qu'aucun réel $M - \varepsilon$ strictement inférieur à $M$ ne majore $A$ : avec la première, elle exprime exactement que $M$ est le plus petit des majorants.`,
      },
      {
        name: "Propriété d'Archimède",
        statement: r`Pour tout réel $x > 0$ et tout réel $y$, il existe un entier $n \in \mathbb{N}$ tel que $nx > y$. En particulier, $\mathbb{N}$ n'est pas majoré dans $\mathbb{R}$, et pour tout $\varepsilon > 0$ il existe un entier $n \ge 1$ tel que $\frac{1}{n} < \varepsilon$.`,
        proofIdea: r`Par l'absurde : si $nx \le y$ pour tout $n$, la partie $\{nx : n \in \mathbb{N}\}$ est non vide et majorée, donc a une borne supérieure $s$. Comme $s - x < s$, le réel $s - x$ n'est pas un majorant : il existe $n$ tel que $nx > s - x$, d'où $(n + 1)x > s$, ce qui contredit le fait que $s$ majore.`,
      },
      {
        name: r`Densité de $\mathbb{Q}$ dans $\mathbb{R}$`,
        statement: r`Entre deux réels $a < b$, il existe toujours un rationnel, et aussi un irrationnel.`,
        proofIdea: r`Par Archimède, choisir un entier $n \ge 1$ tel que $n(b - a) > 1$, puis $p$ le plus petit entier strictement supérieur à $na$. Alors $p - 1 \le na$, donc $na < p \le na + 1 < nb$, et $a < \frac{p}{n} < b$. Pour un irrationnel : prendre un rationnel $q$ entre $a - \sqrt{2}$ et $b - \sqrt{2}$ ; le réel $q + \sqrt{2}$ est irrationnel et compris entre $a$ et $b$.`,
      },
    ],
    examples: [
      {
        statement: r`$A = [0, 1[$ a une borne supérieure mais pas de plus grand élément.`,
        explanation: r`$1$ majore $A$. Si $M < 1$, alors $M$ ne majore pas $A$ : c'est clair si $M < 0$, et sinon $\frac{M + 1}{2}$ est un élément de $A$ strictement supérieur à $M$. Donc $\sup A = 1$. Comme $1 \notin A$, la partie $A$ n'a pas de maximum. En revanche $\inf A = \min A = 0$.`,
      },
      {
        statement: r`Pour $A = \left\{ \frac{1}{n} : n \in \mathbb{N}^* \right\}$ : $\sup A = \max A = 1$ et $\inf A = 0$, non atteint.`,
        explanation: r`$1 = \frac{1}{1}$ appartient à $A$ et majore $A$ : c'est le maximum. D'autre part $0$ minore $A$, et pour tout $\varepsilon > 0$ la propriété d'Archimède donne $n \ge 1$ avec $\frac{1}{n} < 0 + \varepsilon$ : donc $\inf A = 0$. Aucun $\frac{1}{n}$ n'est nul, donc $A$ n'a pas de minimum.`,
      },
      {
        statement: r`$\mathbb{Q}$ ne possède pas la propriété de la borne supérieure.`,
        explanation: r`Soit $A = \{x \in \mathbb{Q} : x^2 < 2\}$, non vide et majorée par $2$. Par densité de $\mathbb{Q}$, un rationnel $M$ majore $A$ si et seulement si $M \ge \sqrt{2}$, donc si et seulement si $M > \sqrt{2}$ puisque $\sqrt{2}$ est irrationnel. Or entre $\sqrt{2}$ et un tel $M$ il existe encore un rationnel, qui est un majorant plus petit : $A$ n'a pas de plus petit majorant **dans** $\mathbb{Q}$. Dans $\mathbb{R}$, $\sup A = \sqrt{2}$.`,
      },
    ],
  },
};

export const SUPREMUM_PROPERTY_METHOD: HandwrittenSheet = {
  notion: "supremum-property",
  kind: "method",
  content: {
    goal: r`Déterminer la borne supérieure (ou inférieure) d'une partie de $\mathbb{R}$, dire si elle est atteinte, et démontrer le résultat.`,
    whenToUse: r`L'énoncé donne une partie $A$ de $\mathbb{R}$, souvent sous la forme $\{f(n) : n \in \mathbb{N}\}$ ou $\{f(x) : x \in I\}$, et demande $\sup A$, $\inf A$, $\max A$ ou $\min A$ ; ou bien il demande de prouver une inégalité portant sur une borne supérieure.`,
    steps: [
      {
        title: "Justifier l'existence",
        detail: r`Vérifier que $A$ est **non vide** (exhiber un élément) et **majorée** (exhiber un majorant). La propriété de la borne supérieure garantit alors que $\sup A$ existe, avant tout calcul.`,
      },
      {
        title: "Conjecturer la valeur",
        detail: r`Calculer quelques éléments, étudier le sens de variation de l'expression, regarder son comportement quand le paramètre devient grand. On obtient un candidat $M$.`,
      },
      {
        title: "Montrer que le candidat majore",
        detail: r`Prouver que $a \le M$ pour **tout** $a \in A$. On en déduit déjà $\sup A \le M$, puisque $\sup A$ est le plus petit des majorants.`,
      },
      {
        title: "Montrer que c'est le plus petit majorant",
        detail: r`Deux cas. Si $M \in A$, alors $M = \max A$ et donc $M = \sup A$ : c'est terminé. Sinon, fixer $\varepsilon > 0$ et construire explicitement un élément $a \in A$ tel que $a > M - \varepsilon$ ; c'est souvent la propriété d'Archimède qui fournit le paramètre.`,
      },
      {
        title: "Conclure sur le maximum",
        detail: r`$A$ a un plus grand élément si et seulement si $\sup A \in A$. Pour la borne inférieure, on reprend les mêmes étapes avec les inégalités renversées, ou on applique ce qui précède à $-A$.`,
      },
    ],
    pitfalls: [
      {
        statement: r`Confondre borne supérieure et maximum : écrire « $\max A$ » sans avoir vérifié que la borne est atteinte.`,
        counterexample: r`$A = \, ]0, 1[$ a pour borne supérieure $1$ et pour borne inférieure $0$, mais ni maximum ni minimum.`,
      },
      {
        statement: r`Croire qu'une inégalité stricte se conserve : si $a < M$ pour tout $a \in A$, on peut seulement conclure $\sup A \le M$.`,
        counterexample: r`Tout élément de $A = \left\{ 1 - \frac{1}{n} : n \in \mathbb{N}^* \right\}$ vérifie $a < 1$, et pourtant $\sup A = 1$.`,
      },
      {
        statement: r`Oublier l'hypothèse « non vide » ou « majorée ». L'ensemble vide est majoré par tout réel : il n'a pas de plus petit majorant. Et $\mathbb{N}$, non majoré, n'a pas de borne supérieure dans $\mathbb{R}$.`,
      },
    ],
    workedExample: {
      statement: r`Soit $A = \left\{ \frac{1}{m} - \frac{1}{n} : m, n \in \mathbb{N}^* \right\}$. Déterminer $\sup A$ et $\inf A$. Sont-elles atteintes ?`,
      solution: r`**Existence.** $A$ contient $0$ (prendre $m = n = 1$), donc $A$ est non vide. Pour $m, n \ge 1$, on a $0 < \frac{1}{m} \le 1$ et $0 < \frac{1}{n} \le 1$, d'où

$$-1 < \frac{1}{m} - \frac{1}{n} < 1.$$

$A$ est donc bornée : $\sup A$ et $\inf A$ existent, et $\sup A \le 1$.

**Borne supérieure.** Montrons que $\sup A = 1$. Le réel $1$ majore $A$. Soit $\varepsilon > 0$. Par la propriété d'Archimède, il existe $n \ge 1$ tel que $\frac{1}{n} < \varepsilon$. L'élément $a = \frac{1}{1} - \frac{1}{n}$ de $A$ vérifie alors $a > 1 - \varepsilon$. Par la caractérisation de la borne supérieure, $\sup A = 1$.

**Borne inférieure.** Échanger $m$ et $n$ change un élément de $A$ en son opposé : $-A = A$. Donc $\inf A = -\sup(-A) = -\sup A = -1$.

**Sont-elles atteintes ?** Non : on a vu que tout élément $a$ de $A$ vérifie $-1 < a < 1$ strictement. Ainsi $1 \notin A$ et $-1 \notin A$ : $A$ n'a ni plus grand ni plus petit élément.`,
    },
  },
};

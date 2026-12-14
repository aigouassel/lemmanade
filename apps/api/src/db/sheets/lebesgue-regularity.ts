import type { HandwrittenSheet } from "./define.ts";

export const LEBESGUE_REGULARITY_COURSE: HandwrittenSheet = {
  notion: "lebesgue-regularity",
  kind: "course",
  content: {
    intro: String.raw`La mesure de Lebesgue d'une partie mesurable s'approche d'aussi près que l'on veut par celle d'un ouvert qui la contient et par celle d'un compact qu'elle contient. Cette régularité relie la mesure à la topologie de $\mathbb{R}^d$ : elle ramène l'étude d'une partie mesurable quelconque à celle d'ouverts, de compacts ou de réunions finies de pavés.`,
    definitions: [
      {
        term: "Régularité extérieure et intérieure",
        statement: String.raw`Soit $\mu$ une mesure définie sur une tribu de parties de $\mathbb{R}^d$ contenant les boréliens, et $A$ une partie mesurable. On dit que $\mu$ est **extérieurement régulière en $A$** si
$$\mu(A) = \inf\{\mu(U) : U \text{ ouvert},\ A \subset U\},$$
et **intérieurement régulière en $A$** si
$$\mu(A) = \sup\{\mu(K) : K \text{ compact},\ K \subset A\}.$$
La mesure $\mu$ est **régulière** si elle possède ces deux propriétés en toute partie mesurable.`,
      },
      {
        term: String.raw`Ensembles $G_\delta$ et $F_\sigma$`,
        statement: String.raw`Une partie de $\mathbb{R}^d$ est un **$G_\delta$** si c'est une intersection dénombrable d'ouverts, un **$F_\sigma$** si c'est une réunion dénombrable de fermés. Ce sont des boréliens, et le complémentaire d'un $G_\delta$ est un $F_\sigma$.`,
      },
      {
        term: "Mesure borélienne finie sur les compacts",
        statement: String.raw`Une mesure $\mu$ sur la tribu borélienne de $\mathbb{R}^d$ est **finie sur les compacts** si $\mu(K) < +\infty$ pour tout compact $K$ (on dit aussi localement finie, ou mesure de Radon sur $\mathbb{R}^d$). C'est le cas de la mesure de Lebesgue, des mesures à densité localement intégrable et des masses de Dirac.`,
      },
    ],
    theorems: [
      {
        name: "Régularité de la mesure de Lebesgue",
        statement: String.raw`Soit $\lambda$ la mesure de Lebesgue sur $\mathbb{R}^d$. Pour toute partie $A$ Lebesgue-mesurable (de mesure finie ou non),
$$\lambda(A) = \inf\{\lambda(U) : U \text{ ouvert},\ A \subset U\} = \sup\{\lambda(K) : K \text{ compact},\ K \subset A\}.$$`,
        proofIdea: String.raw`Extérieure : par construction, $\lambda(A)$ est la borne inférieure des sommes $\sum_n \mathrm{vol}(P_n)$ sur les recouvrements dénombrables de $A$ par des pavés ; on grossit chaque $P_n$ en un pavé ouvert de volume $\le \mathrm{vol}(P_n) + \varepsilon 2^{-n-1}$, et la réunion de ces pavés est un ouvert contenant $A$ de mesure $\le \sum_n \mathrm{vol}(P_n) + \varepsilon$. Intérieure : si $A$ est contenue dans un pavé compact $P$, on prend un ouvert $U \supset P \setminus A$ avec $\lambda(U) \le \lambda(P \setminus A) + \varepsilon$ ; alors $K = P \setminus U$ est un compact contenu dans $A$ et $\lambda(K) \ge \lambda(P) - \lambda(U) \ge \lambda(A) - \varepsilon$. Dans le cas général, $\lambda(A \cap [-n, n]^d)$ croît vers $\lambda(A)$.`,
      },
      {
        name: "Caractérisation des parties mesurables",
        statement: String.raw`Pour une partie $A \subset \mathbb{R}^d$ quelconque, les propriétés suivantes sont équivalentes :

1. $A$ est Lebesgue-mesurable ;
2. pour tout $\varepsilon > 0$, il existe un fermé $F$ et un ouvert $U$ tels que $F \subset A \subset U$ et $\lambda(U \setminus F) \le \varepsilon$ ;
3. il existe un $F_\sigma$ noté $H$ et un $G_\delta$ noté $G$ tels que $H \subset A \subset G$ et $\lambda(G \setminus H) = 0$.

En particulier, toute partie Lebesgue-mesurable est la réunion d'un borélien et d'une partie négligeable.`,
        proofIdea: String.raw`$1 \Rightarrow 2$ : on découpe $A$ en parties $A_n$ de mesure finie (traces sur des couronnes), on choisit des ouverts $U_n \supset A_n$ avec $\lambda(U_n \setminus A_n) \le \varepsilon 2^{-n-2}$ ; l'ouvert $U = \bigcup_n U_n$ vérifie $\lambda(U \setminus A) \le \varepsilon/2$. Le même argument appliqué au complémentaire de $A$ donne un ouvert $V \supset \mathbb{R}^d \setminus A$ avec $\lambda(V \cap A) \le \varepsilon/2$, et $F = \mathbb{R}^d \setminus V$ convient. $2 \Rightarrow 3$ : avec $\varepsilon = 1/n$, poser $G = \bigcap_n U_n$ et $H = \bigcup_n F_n$ ; $G \setminus H \subset U_n \setminus F_n$ pour tout $n$. $3 \Rightarrow 1$ : $A = H \cup (A \setminus H)$ où $A \setminus H \subset G \setminus H$ est négligeable, donc mesurable car la tribu de Lebesgue est complète.`,
      },
      {
        name: "Approximation par des réunions finies de pavés",
        statement: String.raw`Soit $A \subset \mathbb{R}^d$ mesurable avec $\lambda(A) < +\infty$. Pour tout $\varepsilon > 0$, il existe une réunion finie $P$ de pavés ouverts bornés telle que
$$\lambda(A \,\triangle\, P) \le \varepsilon, \qquad \text{où } A \,\triangle\, P = (A \setminus P) \cup (P \setminus A).$$`,
        proofIdea: String.raw`On choisit un compact $K \subset A$ avec $\lambda(A \setminus K) \le \varepsilon/2$ et un ouvert $U \supset A$ avec $\lambda(U \setminus A) \le \varepsilon/2$ (possible car $\lambda(A)$ est finie). Chaque point de $K$ est dans un pavé ouvert inclus dans $U$ ; par compacité, un nombre fini de ces pavés recouvre $K$. Leur réunion $P$ vérifie $K \subset P \subset U$, donc $A \,\triangle\, P \subset (A \setminus K) \cup (U \setminus A)$.`,
      },
      {
        name: "Théorème de Lusin",
        statement: String.raw`Soit $f : [a, b] \to \mathbb{R}$ mesurable. Pour tout $\varepsilon > 0$, il existe un compact $K \subset [a, b]$ tel que $\lambda([a, b] \setminus K) \le \varepsilon$ et que la restriction $f_{|K}$ soit continue.`,
        proofIdea: String.raw`Soit $(V_n)_{n \in \mathbb{N}}$ une base dénombrable d'ouverts de $\mathbb{R}$ (les intervalles ouverts à extrémités rationnelles). Pour chaque $n$, on choisit un fermé $F_n$ et un ouvert $U_n$ avec $F_n \subset f^{-1}(V_n) \subset U_n$ et $\lambda(U_n \setminus F_n) \le \varepsilon 2^{-n-1}$. Le compact $K = [a, b] \setminus \bigcup_n (U_n \setminus F_n)$ vérifie $\lambda([a, b] \setminus K) \le \varepsilon$, et $f^{-1}(V_n) \cap K = U_n \cap K$ : un point de $K \cap U_n$ n'est pas dans $U_n \setminus F_n$, donc il est dans $F_n$. Les images réciproques par $f_{|K}$ des ouverts de base sont donc ouvertes dans $K$.`,
      },
      {
        name: String.raw`Régularité des mesures boréliennes de $\mathbb{R}^d$`,
        statement: String.raw`Toute mesure $\mu$ sur la tribu borélienne de $\mathbb{R}^d$ qui est finie sur les compacts est régulière : pour tout borélien $A$,
$$\mu(A) = \inf\{\mu(U) : U \text{ ouvert},\ A \subset U\} = \sup\{\mu(K) : K \text{ compact},\ K \subset A\}.$$`,
        proofIdea: String.raw`Si $\mu$ est finie, on montre que la classe des boréliens $A$ tels que, pour tout $\varepsilon > 0$, il existe $F$ fermé et $U$ ouvert avec $F \subset A \subset U$ et $\mu(U \setminus F) \le \varepsilon$, est une tribu contenant les fermés : un fermé $F$ est l'intersection décroissante des ouverts $\{x : d(x, F) < 1/n\}$, la classe est stable par complémentaire, et pour une réunion dénombrable on prend la réunion des ouverts et une réunion finie assez longue des fermés. Dans le cas général, on applique ce résultat aux mesures finies $A \mapsto \mu(A \cap B(0, n))$ et on recolle avec des erreurs $\varepsilon 2^{-n}$ ; on passe des fermés aux compacts en coupant par les boules fermées $B_f(0, n)$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Un ouvert dense de mesure arbitrairement petite : les rationnels de $[0, 1]$.`,
        explanation: String.raw`Soit $(q_n)_{n \in \mathbb{N}}$ une énumération de $\mathbb{Q} \cap [0, 1]$ et $\varepsilon > 0$. L'ouvert
$$U = \bigcup_{n \in \mathbb{N}} \left]q_n - \varepsilon 2^{-n-2},\ q_n + \varepsilon 2^{-n-2}\right[$$
contient $\mathbb{Q} \cap [0, 1]$ et $\lambda(U) \le \sum_{n \ge 0} \varepsilon 2^{-n-1} = \varepsilon$ : on retrouve la régularité extérieure en une partie de mesure nulle. Pourtant $U \cap [0, 1]$ est dense dans $[0, 1]$ : un ouvert de petite mesure n'est pas « petit » au sens topologique.`,
      },
      {
        statement: String.raw`Un compact d'intérieur vide de mesure proche de $1$.`,
        explanation: String.raw`Avec l'ouvert $U$ de l'exemple précédent et $\varepsilon < 1$, le compact $K = [0, 1] \setminus U$ est contenu dans $[0, 1] \setminus \mathbb{Q}$ et $\lambda(K) \ge 1 - \varepsilon > 0$. Il est d'intérieur vide, car tout intervalle non réduit à un point contenu dans $[0, 1]$ contient un rationnel. C'est l'approximation intérieure de $[0, 1] \setminus \mathbb{Q}$, de mesure $1$, par des compacts.`,
      },
      {
        statement: String.raw`Cas limite : on ne peut pas échanger les rôles des ouverts et des fermés.`,
        explanation: String.raw`$A = [0, 1] \setminus \mathbb{Q}$ est de mesure $1$, mais le seul ouvert contenu dans $A$ est $\emptyset$ : $\sup\{\lambda(U) : U \text{ ouvert},\ U \subset A\} = 0$. De même, $B = \mathbb{Q} \cap [0, 1]$ est de mesure nulle, mais tout fermé contenant $B$ contient $[0, 1]$, de mesure $1$. L'approximation se fait par des ouverts **de l'extérieur** et par des fermés ou des compacts **de l'intérieur**.`,
      },
      {
        statement: String.raw`Contre-exemple : la mesure de comptage sur $\mathbb{R}$ n'est pas régulière.`,
        explanation: String.raw`Soit $\mu$ la mesure de comptage sur les boréliens de $\mathbb{R}$. On a $\mu(\{0\}) = 1$, mais tout ouvert contenant $0$ contient un intervalle, donc est infini : $\inf\{\mu(U) : U \text{ ouvert},\ 0 \in U\} = +\infty$. Le théorème de régularité ne s'applique pas, car $\mu$ n'est pas finie sur les compacts : $\mu([0, 1]) = +\infty$.`,
      },
    ],
  },
};

export const LEBESGUE_REGULARITY_METHOD: HandwrittenSheet = {
  notion: "lebesgue-regularity",
  kind: "method",
  content: {
    goal: String.raw`Démontrer une propriété d'une partie mesurable quelconque de $\mathbb{R}^d$ (ou d'une fonction mesurable) en la remplaçant, à $\varepsilon$ près en mesure, par un ouvert, un compact ou une réunion finie de pavés, sur lesquels la topologie donne des arguments.`,
    whenToUse: String.raw`L'énoncé porte sur une partie seulement supposée mesurable, souvent de mesure strictement positive ou finie, et la conclusion est de nature topologique ou géométrique (contenir un voisinage, une distance strictement positive, une continuité) ; ou bien une propriété est facile pour les intervalles, les pavés ou les ouverts et l'on veut l'étendre à toutes les parties mesurables.`,
    steps: [
      {
        title: "Se ramener à une mesure finie",
        detail: String.raw`Si $\lambda(A) = +\infty$, remplacer $A$ par $A \cap [-n, n]^d$ ou la découper en une suite $(A_n)$ de parties bornées. Pour une partie de mesure finie, « $\lambda(U) \le \lambda(A) + \varepsilon$ » équivaut à « $\lambda(U \setminus A) \le \varepsilon$ », et de même « $\lambda(K) \ge \lambda(A) - \varepsilon$ » équivaut à « $\lambda(A \setminus K) \le \varepsilon$ ».`,
      },
      {
        title: "Choisir le sens de l'approximation",
        detail: String.raw`Un ouvert $U \supset A$ pour majorer ou pour disposer d'une marge autour de $A$ ; un compact $K \subset A$ pour minorer ou pour utiliser la compacité ; les deux à la fois ($K \subset A \subset U$ avec $\lambda(U \setminus K) \le \varepsilon$) quand il faut encadrer. Si $\lambda(A) > 0$, on peut imposer $\lambda(K) > 0$.`,
      },
      {
        title: "Exploiter la topologie de l'approximant",
        detail: String.raw`Pour un compact $K$ contenu dans un ouvert $U \neq \mathbb{R}^d$ : la distance $\delta = d(K, \mathbb{R}^d \setminus U)$ est strictement positive, et tout recouvrement ouvert de $K$ a un sous-recouvrement fini. Pour un ouvert de $\mathbb{R}$ : c'est une réunion dénombrable d'intervalles ouverts deux à deux disjoints. Sur un compact, une fonction continue est bornée et uniformément continue.`,
      },
      {
        title: String.raw`Revenir à $A$`,
        detail: String.raw`Transférer la propriété de l'approximant à $A$ : par inclusion ($K \subset A$ suffit souvent), ou en contrôlant l'erreur par $\lambda(U \setminus K) \le \varepsilon$ puis en faisant tendre $\varepsilon$ vers $0$. Pour un résultat exact, prendre $\varepsilon = 1/n$ et passer à un $G_\delta$ ou à un $F_\sigma$, qui ne diffère de $A$ que d'une partie négligeable.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Confondre « $\lambda(U) = \lambda(A)$ » et « $\lambda(U \setminus A) = 0$ » quand $\lambda(A) = +\infty$.`,
        counterexample: String.raw`$A = [0, +\infty[$ et $U = \mathbb{R}$ : $\lambda(U) = \lambda(A) = +\infty$, mais $\lambda(U \setminus A) = +\infty$. Pour une partie de mesure infinie, il faut découper et contrôler $\lambda(U \setminus A)$ directement.`,
      },
      {
        statement: "Approcher par l'adhérence ou par l'intérieur de la partie.",
        counterexample: String.raw`$A = \mathbb{Q} \cap [0, 1]$ est de mesure nulle et son adhérence $[0, 1]$ est de mesure $1$ ; $[0, 1] \setminus \mathbb{Q}$ est de mesure $1$ et son intérieur est vide. Le fermé intérieur et l'ouvert extérieur fournis par la régularité ne sont pas canoniques : ils dépendent de $\varepsilon$.`,
      },
      {
        statement: String.raw`Lire dans le théorème de Lusin que $f$ est continue aux points de $K$ : c'est seulement la restriction $f_{|K}$ qui est continue.`,
        counterexample: String.raw`$f = \mathbf{1}_{\mathbb{Q}}$ sur $[0, 1]$ n'est continue en aucun point. Pourtant, sur un compact $K \subset [0, 1] \setminus \mathbb{Q}$ de mesure $\ge 1 - \varepsilon$, la restriction $f_{|K}$ est nulle, donc continue.`,
      },
      {
        statement: String.raw`Appliquer la régularité intérieure à une partie non mesurable.`,
        counterexample: String.raw`Pour une partie quelconque, la borne inférieure des $\lambda(U)$, $U$ ouvert contenant $A$, est la mesure extérieure $\lambda^*(A)$. Pour un ensemble de Vitali $V \subset [0, 1]$, on a $\lambda^*(V) > 0$ alors que tout compact contenu dans $V$ est de mesure nulle : les deux bornes ne coïncident pas.`,
      },
    ],
    workedExample: {
      statement: String.raw`**Théorème de Steinhaus.** Soit $A \subset \mathbb{R}^d$ une partie mesurable telle que $\lambda(A) > 0$. Montrer que l'ensemble $A - A = \{x - y : x, y \in A\}$ contient une boule ouverte centrée en $0$.`,
      solution: String.raw`**Approximation intérieure.** Comme $\lambda(A) = \sup\{\lambda(K) : K \text{ compact},\ K \subset A\} > 0$, il existe un compact $K \subset A$ avec $\lambda(K) > 0$ ; de plus $\lambda(K) < +\infty$ car $K$ est borné. Il suffit de montrer que $K - K$ contient une boule centrée en $0$, puisque $K - K \subset A - A$.

**Approximation extérieure.** Comme $0 < \lambda(K) < +\infty$, on a $\lambda(K) < 2\lambda(K)$, et la régularité extérieure fournit un ouvert $U \supset K$ tel que
$$\lambda(U) < 2\lambda(K).$$

**Une marge autour de $K$.** L'ouvert $U$ est de mesure finie, donc $U \neq \mathbb{R}^d$ et le fermé $\mathbb{R}^d \setminus U$ est non vide. La fonction $x \mapsto d(x, \mathbb{R}^d \setminus U)$ est continue et strictement positive sur $K$ (car $K \subset U$ et $\mathbb{R}^d \setminus U$ est fermé) ; elle atteint son minimum $\delta > 0$ sur le compact $K$. Soit $t \in \mathbb{R}^d$ avec $\|t\| < \delta$. Pour $x \in K$, $\|(x + t) - x\| < \delta \le d(x, \mathbb{R}^d \setminus U)$, donc $x + t \in U$. Ainsi $K + t \subset U$.

**Conclusion par un argument de mesure.** Fixons $t$ avec $\|t\| < \delta$ et supposons $K \cap (K + t) = \emptyset$. Par invariance par translation, $\lambda(K + t) = \lambda(K)$, et comme $K$ et $K + t$ sont disjoints et contenus dans $U$,
$$\lambda(U) \ge \lambda(K) + \lambda(K + t) = 2\lambda(K),$$
ce qui contredit le choix de $U$. Il existe donc $x \in K \cap (K + t)$ : $x = y + t$ avec $y \in K$, d'où $t = x - y \in K - K$.

On a montré $B(0, \delta) \subset K - K \subset A - A$. L'hypothèse $\lambda(A) > 0$ est indispensable : dans $\mathbb{R}$, $\mathbb{Q}$ est de mesure nulle et $\mathbb{Q} - \mathbb{Q} = \mathbb{Q}$ ne contient aucun intervalle ouvert non vide.`,
    },
  },
};

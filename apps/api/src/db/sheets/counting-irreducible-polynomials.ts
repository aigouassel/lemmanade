import type { HandwrittenSheet } from "./define.ts";

export const COUNTING_IRREDUCIBLE_POLYNOMIALS_COURSE: HandwrittenSheet = {
  notion: "counting-irreducible-polynomials",
  kind: "course",
  content: {
    intro: String.raw`Sur un corps fini $\mathbb{F}_q$, on sait compter exactement les polynômes irréductibles unitaires de chaque degré : la factorisation de $X^{q^n} - X$ donne une identité sur les diviseurs de $n$, que la formule d'inversion de Möbius retourne. On en tire l'existence d'irréductibles de tout degré et leur proportion, de l'ordre de $\frac{1}{n}$, analogue du théorème des nombres premiers.`,
    definitions: [
      {
        term: String.raw`Le nombre $I_q(n)$`,
        statement: String.raw`Soit $q$ une puissance d'un nombre premier et $n \ge 1$. On note $\mathcal{I}_q(n)$ l'ensemble des polynômes **irréductibles unitaires** de degré $n$ de $\mathbb{F}_q[X]$, et $I_q(n)$ son cardinal. Comme il y a $q^n$ polynômes unitaires de degré $n$, on a $I_q(n) \le q^n$ ; par exemple $I_q(1) = q$ (les $X - a$, $a \in \mathbb{F}_q$).`,
      },
      {
        term: String.raw`Degré d'un élément de $\mathbb{F}_{q^n}$`,
        statement: String.raw`Le **degré** sur $\mathbb{F}_q$ d'un élément $x \in \mathbb{F}_{q^n}$ est le degré de son polynôme minimal sur $\mathbb{F}_q$, c'est-à-dire $[\mathbb{F}_q(x) : \mathbb{F}_q]$. C'est un diviseur de $n$, et il vaut $n$ si et seulement si $\mathbb{F}_q(x) = \mathbb{F}_{q^n}$, autrement dit si $x$ n'appartient à aucun sous-corps strict $\mathbb{F}_{q^d}$, $d \mid n$, $d < n$.`,
      },
    ],
    theorems: [
      {
        name: String.raw`Factorisation de $X^{q^n} - X$`,
        statement: String.raw`Pour tout $n \ge 1$, on a dans $\mathbb{F}_q[X]$ :
$$X^{q^n} - X = \prod_{d \mid n}\ \prod_{P \in \mathcal{I}_q(d)} P.$$
Autrement dit, les facteurs irréductibles unitaires de $X^{q^n} - X$ sont exactement les irréductibles unitaires dont le degré divise $n$, chacun avec la multiplicité $1$.`,
        proofIdea: String.raw`Le polynôme $X^{q^n} - X$ est sans facteur carré, car sa dérivée vaut $-1$, et ses racines sont les éléments de $\mathbb{F}_{q^n}$. Soit $P$ irréductible unitaire de degré $d$. Si $d \mid n$, le corps de rupture $\mathbb{F}_q[X]/(P)$, de cardinal $q^d$, se plonge dans $\mathbb{F}_{q^n}$ : $P$ a une racine $x \in \mathbb{F}_{q^n}$, dont il est le polynôme minimal, et $x^{q^n} = x$ donne $P \mid X^{q^n} - X$. Réciproquement, si $P \mid X^{q^n} - X$, alors $P$ a une racine $x$ dans $\mathbb{F}_{q^n}$ et $d = [\mathbb{F}_q(x) : \mathbb{F}_q]$ divise $[\mathbb{F}_{q^n} : \mathbb{F}_q] = n$ par multiplicativité des degrés.`,
      },
      {
        name: "Identité de comptage",
        statement: String.raw`Pour tout $n \ge 1$,
$$q^n = \sum_{d \mid n} d\, I_q(d).$$
De plus, $n\, I_q(n)$ est le nombre d'éléments de $\mathbb{F}_{q^n}$ de degré $n$ sur $\mathbb{F}_q$.`,
        proofIdea: String.raw`On compare les degrés des deux membres de la factorisation de $X^{q^n} - X$ : à gauche $q^n$, à droite chaque $P \in \mathcal{I}_q(d)$ contribue pour $d$. Version « éléments » : on range les $q^n$ éléments de $\mathbb{F}_{q^n}$ selon leur polynôme minimal ; un irréductible de degré $d \mid n$ a exactement $d$ racines dans $\mathbb{F}_{q^n}$ (il divise $X^{q^n} - X$, scindé à racines simples), et il est le polynôme minimal de chacune.`,
      },
      {
        name: "Formule de Gauss",
        statement: String.raw`Pour tout $n \ge 1$, en notant $\mu$ la fonction de Möbius,
$$I_q(n) = \frac{1}{n} \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) q^d = \frac{1}{n} \sum_{d \mid n} \mu(d)\, q^{n/d}.$$
En particulier, si $n = \ell$ est premier, $I_q(\ell) = \dfrac{q^\ell - q}{\ell}$.`,
        proofIdea: String.raw`On applique la formule d'inversion de Möbius à $f(n) = n\, I_q(n)$ et $g(n) = q^n$ : l'identité de comptage dit $g(n) = \sum_{d \mid n} f(d)$, donc $f(n) = \sum_{d \mid n} \mu(n/d)\, g(d)$. La seconde écriture s'obtient par le changement d'indice $d \mapsto n/d$. Pour $n = \ell$ premier, les diviseurs sont $1$ et $\ell$, avec $\mu(1) = 1$ et $\mu(\ell) = -1$.`,
      },
      {
        name: "Encadrement, existence et équivalent",
        statement: String.raw`Pour tout $n \ge 1$,
$$\frac{q^n - 2\, q^{n/2}}{n} < I_q(n) \le \frac{q^n}{n}.$$
En particulier $I_q(n) \ge 1$ : il existe un polynôme irréductible de chaque degré sur $\mathbb{F}_q$. De plus $I_q(n) \sim \dfrac{q^n}{n}$ quand $q^n \to +\infty$ : un polynôme unitaire de degré $n$ pris au hasard est irréductible avec une probabilité voisine de $\frac{1}{n}$.`,
        proofIdea: String.raw`La majoration vient de $q^n = \sum_{d \mid n} d\, I_q(d) \ge n\, I_q(n)$. Pour la minoration, dans la formule de Gauss le terme $d = n$ vaut $q^n$ et les autres diviseurs vérifient $d \le n/2$, avec $|\mu| \le 1$ : pour $n \ge 2$,
$$\Big| n\, I_q(n) - q^n \Big| \le \sum_{k = 1}^{\lfloor n/2 \rfloor} q^k = \frac{q\,(q^{\lfloor n/2 \rfloor} - 1)}{q - 1} < \frac{q}{q - 1}\, q^{n/2} \le 2\, q^{n/2},$$
et pour $n = 1$ l'inégalité est évidente puisque $I_q(1) = q$. Si $q^n \ge 4$, alors $q^n - 2 q^{n/2} \ge 0$, d'où $I_q(n) > 0$ ; sinon $n = 1$ et $I_q(1) = q$. L'équivalent résulte de l'encadrement, car $2\, q^{n/2} = o(q^n)$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Sur $\mathbb{F}_2$ : $I_2(1) = 2$, $I_2(2) = 1$, $I_2(3) = 2$, $I_2(4) = 3$.`,
        explanation: String.raw`La formule donne $I_2(2) = \frac{4 - 2}{2} = 1$, $I_2(3) = \frac{8 - 2}{3} = 2$ et $I_2(4) = \frac{16 - 4}{4} = 3$ (les diviseurs de $4$ sont $1, 2, 4$ et $\mu(4) = 0$). Les polynômes sont : $X$, $X + 1$ ; $X^2 + X + 1$ ; $X^3 + X + 1$, $X^3 + X^2 + 1$ ; $X^4 + X + 1$, $X^4 + X^3 + 1$, $X^4 + X^3 + X^2 + X + 1$. On vérifie l'identité de comptage : $1 \cdot 2 + 2 \cdot 1 + 4 \cdot 3 = 16 = 2^4$.`,
      },
      {
        statement: String.raw`Un degré composé : $I_2(6) = 9$.`,
        explanation: String.raw`Les diviseurs de $6$ sont $1, 2, 3, 6$, avec $\mu(6) = 1$, $\mu(3) = \mu(2) = -1$, $\mu(1) = 1$ : $I_2(6) = \frac{1}{6}\,(2^6 - 2^3 - 2^2 + 2) = \frac{54}{6} = 9$. Il ne suffit pas de retirer les éléments de $\mathbb{F}_8$ et de $\mathbb{F}_4$ : ceux de $\mathbb{F}_8 \cap \mathbb{F}_4 = \mathbb{F}_2$ seraient retirés deux fois, d'où le terme $+2$.`,
      },
      {
        statement: String.raw`Degré premier : la formule contient le petit théorème de Fermat.`,
        explanation: String.raw`Pour $\ell$ premier, $I_q(\ell) = \frac{q^\ell - q}{\ell}$ est un entier, donc $\ell$ divise $q^\ell - q$ pour toute puissance $q$ d'un nombre premier. Par exemple $I_3(2) = \frac{9 - 3}{2} = 3$ (ce sont $X^2 + 1$, $X^2 + X + 2$, $X^2 + 2X + 2$) et $I_2(5) = \frac{32 - 2}{5} = 6$.`,
      },
      {
        statement: String.raw`Cas limite : en degré $4$, « sans racine » ne veut pas dire irréductible.`,
        explanation: String.raw`Sur $\mathbb{F}_2$, un polynôme de degré $4$ sans racine s'écrit $X^4 + aX^3 + bX^2 + cX + 1$ avec $a + b + c = 1$ : il y en a $4$, alors que $I_2(4) = 3$. Le quatrième est $X^4 + X^2 + 1 = (X^2 + X + 1)^2$, produit de deux irréductibles de degré $2$. Le comptage révèle ici un polynôme réductible que le test des racines ne voit pas.`,
      },
    ],
  },
};

export const COUNTING_IRREDUCIBLE_POLYNOMIALS_METHOD: HandwrittenSheet = {
  notion: "counting-irreducible-polynomials",
  kind: "method",
  content: {
    goal: String.raw`Calculer le nombre $I_q(n)$ de polynômes irréductibles unitaires de degré $n$ sur $\mathbb{F}_q$, et s'en servir pour décrire la factorisation de $X^{q^n} - X$, compter les éléments de $\mathbb{F}_{q^n}$ d'un degré donné, ou dresser et contrôler une liste d'irréductibles.`,
    whenToUse: String.raw`L'énoncé demande « combien y a-t-il de polynômes irréductibles de degré $n$ sur $\mathbb{F}_q$ », le nombre et les degrés des facteurs de $X^{q^n} - X$, le nombre de générateurs de $\mathbb{F}_{q^n}$ comme extension de $\mathbb{F}_q$ ; ou l'on veut prouver l'irréductibilité d'un polynôme en éliminant un à un ses diviseurs irréductibles possibles, dont le comptage garantit que la liste est complète.`,
    steps: [
      {
        title: String.raw`Lister les diviseurs de $n$ et les valeurs de $\mu$`,
        detail: String.raw`Écrire les diviseurs $d$ de $n$ et calculer $\mu(n/d)$ : $1$ si $n/d = 1$, $(-1)^r$ si $n/d$ est un produit de $r$ nombres premiers distincts, $0$ si $n/d$ a un facteur carré. Seuls comptent donc les $d$ tels que $n/d$ soit sans facteur carré.`,
      },
      {
        title: "Appliquer la formule de Gauss et contrôler",
        detail: String.raw`Calculer $n\, I_q(n) = \sum_{d \mid n} \mu(n/d)\, q^d$ puis diviser par $n$. Contrôles : la somme doit être un entier strictement positif divisible par $n$, et $I_q(n) \le \frac{q^n}{n}$. Pour de petits degrés, on peut aussi procéder par récurrence avec $q^n = \sum_{d \mid n} d\, I_q(d)$.`,
      },
      {
        title: "Traduire en factorisation ou en nombre d'éléments",
        detail: String.raw`$X^{q^n} - X$ est le produit de tous les irréductibles unitaires de degré $d \mid n$ : il a $I_q(d)$ facteurs de degré $d$, soit $\sum_{d \mid n} I_q(d)$ facteurs en tout. Le nombre d'éléments de $\mathbb{F}_{q^n}$ de degré exactement $d$ (pour $d \mid n$) est $d\, I_q(d)$.`,
      },
      {
        title: "Dresser la liste en petit degré",
        detail: String.raw`Un polynôme de degré $n$ est réductible si et seulement s'il a un facteur irréductible unitaire de degré $\le n/2$. On liste donc les irréductibles de degré $\le n/2$ (le comptage dit quand la liste est complète), puis on teste la divisibilité par chacun, en réduisant modulo le diviseur. En degré $2$ ou $3$, il suffit de tester les racines.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Écrire $\sum_{d \mid n} \mu(d)\, q^d$ : l'argument de $\mu$ et l'exposant de $q$ doivent être complémentaires ($\mu(n/d)\, q^d$ ou $\mu(d)\, q^{n/d}$).`,
        counterexample: String.raw`Pour $q = 2$, $n = 4$ : $\mu(1) \cdot 2 + \mu(2) \cdot 2^2 + \mu(4) \cdot 2^4 = 2 - 4 + 0 = -2$, absurde. La bonne somme est $2^4 - 2^2 = 12$, d'où $I_2(4) = 3$.`,
      },
      {
        statement: String.raw`Oublier que $I_q(n)$ ne compte que les polynômes **unitaires** : il y a $(q - 1)\, I_q(n)$ irréductibles de degré $n$ en tout.`,
        counterexample: String.raw`Sur $\mathbb{F}_3$, $I_3(2) = 3$, mais il y a $6$ polynômes irréductibles de degré $2$ : les trois unitaires et leurs doubles, comme $2X^2 + 2$.`,
      },
      {
        statement: String.raw`Confondre le nombre d'irréductibles de degré $n$ et le nombre d'éléments de degré $n$ : chaque irréductible a $n$ racines, il y a donc $n\, I_q(n)$ éléments.`,
        counterexample: String.raw`Dans $\mathbb{F}_{16}$, les éléments de degré $4$ sur $\mathbb{F}_2$ sont ceux qui ne sont pas dans $\mathbb{F}_4$ : il y en a $16 - 4 = 12 = 4 \cdot I_2(4)$, pour seulement $3$ polynômes.`,
      },
      {
        statement: String.raw`Conclure à l'irréductibilité d'un polynôme de degré $\ge 4$ parce qu'il n'a pas de racine.`,
        counterexample: String.raw`Sur $\mathbb{F}_2$, $X^4 + X^2 + 1$ n'a pas de racine ($P(0) = P(1) = 1$) mais vaut $(X^2 + X + 1)^2$.`,
      },
    ],
    workedExample: {
      statement: String.raw`On travaille sur $\mathbb{F}_2$.

1. Calculer $I_2(6)$.
2. Décrire la factorisation de $X^{64} - X$ dans $\mathbb{F}_2[X]$ : nombre de facteurs irréductibles de chaque degré.
3. Combien d'éléments $x \in \mathbb{F}_{64}$ vérifient $\mathbb{F}_2(x) = \mathbb{F}_{64}$ ?
4. Montrer que $P = X^6 + X + 1$ est irréductible sur $\mathbb{F}_2$.`,
      solution: String.raw`**1.** Les diviseurs de $6$ sont $1, 2, 3, 6$, et $\mu(6/6) = \mu(1) = 1$, $\mu(6/3) = \mu(2) = -1$, $\mu(6/2) = \mu(3) = -1$, $\mu(6/1) = \mu(6) = 1$. Donc
$$6\, I_2(6) = 2^6 - 2^3 - 2^2 + 2 = 64 - 8 - 4 + 2 = 54, \qquad I_2(6) = 9.$$

**2.** Les facteurs irréductibles de $X^{64} - X = X^{2^6} - X$ sont les irréductibles unitaires de degré $d \mid 6$, chacun avec multiplicité $1$. Or $I_2(1) = 2$, $I_2(2) = \frac{4 - 2}{2} = 1$, $I_2(3) = \frac{8 - 2}{3} = 2$ et $I_2(6) = 9$. Il y a donc $2$ facteurs de degré $1$, $1$ de degré $2$, $2$ de degré $3$ et $9$ de degré $6$, soit $14$ facteurs. Contrôle des degrés : $2 \cdot 1 + 1 \cdot 2 + 2 \cdot 3 + 9 \cdot 6 = 2 + 2 + 6 + 54 = 64$.

**3.** $\mathbb{F}_2(x) = \mathbb{F}_{64}$ signifie que $x$ est de degré $6$, c'est-à-dire racine d'un des $9$ irréductibles de degré $6$, qui ont chacun $6$ racines dans $\mathbb{F}_{64}$, deux à deux distinctes : il y a $6 \cdot 9 = 54$ tels éléments. Vérification directe : ce sont les éléments hors des sous-corps stricts $\mathbb{F}_8$ et $\mathbb{F}_4$, dont l'intersection est $\mathbb{F}_2$, soit $64 - (8 + 4 - 2) = 54$.

**4.** Si $P$, de degré $6$, était réductible, il aurait un facteur irréductible de degré $\le 3$. D'après la question 2, il n'y a que $2 + 1 + 2 = 5$ candidats : $X$, $X + 1$, $X^2 + X + 1$, $X^3 + X + 1$ et $X^3 + X^2 + 1$ (ces polynômes sont bien irréductibles : de degré $\le 3$ et sans racine pour les trois derniers ; le comptage assure qu'il n'y en a pas d'autre).

- Degré $1$ : $P(0) = 1$ et $P(1) = 1 + 1 + 1 = 1$, donc $P$ n'a pas de racine.
- Modulo $X^2 + X + 1$ : $X^3 = 1$ (car $X^3 - 1 = (X - 1)(X^2 + X + 1)$), donc $X^6 = 1$ et $P \equiv 1 + X + 1 = X \neq 0$.
- Modulo $X^3 + X + 1$ : $X^3 = X + 1$, donc $X^6 = (X + 1)^2 = X^2 + 1$ et $P \equiv X^2 + 1 + X + 1 = X^2 + X \neq 0$.
- Modulo $X^3 + X^2 + 1$ : $X^3 = X^2 + 1$, donc $X^4 = X^3 + X = X^2 + X + 1$ et $X^6 = (X^3)^2 = X^4 + 1 = X^2 + X$, d'où $P \equiv X^2 + X + X + 1 = X^2 + 1 \neq 0$.

Aucun des cinq candidats ne divise $P$ : $P$ est irréductible. C'est l'un des $9$ irréductibles de degré $6$, et ses $6$ racines dans $\mathbb{F}_{64}$ engendrent chacune $\mathbb{F}_{64}$ sur $\mathbb{F}_2$.`,
    },
  },
};

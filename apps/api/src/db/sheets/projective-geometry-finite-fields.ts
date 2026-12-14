import type { HandwrittenSheet } from "./define.ts";

export const PROJECTIVE_GEOMETRY_FINITE_FIELDS_COURSE: HandwrittenSheet = {
  notion: "projective-geometry-finite-fields",
  kind: "course",
  content: {
    intro: String.raw`Sur un corps fini $\mathbb{F}_q$, un espace projectif est un ensemble fini : on peut compter ses points, ses droites, ses sous-espaces, et les groupes $\mathrm{PGL}_n(\mathbb{F}_q)$ et $\mathrm{PSL}_n(\mathbb{F}_q)$ sont des groupes finis. Ces dénombrements donnent des configurations combinatoires remarquables (plan de Fano) et les isomorphismes exceptionnels entre petits groupes projectifs et groupes symétriques ou alternés.`,
    definitions: [
      {
        term: String.raw`Espace projectif sur $\mathbb{F}_q$`,
        statement: String.raw`Soit $q$ une puissance d'un nombre premier et $n \ge 1$. On note $\mathbb{P}^n(\mathbb{F}_q) = \mathbb{P}(\mathbb{F}_q^{n+1})$ l'ensemble des droites vectorielles de $\mathbb{F}_q^{n+1}$ : c'est un ensemble **fini**. Ses **sous-espaces projectifs de dimension $d$** sont les $\mathbb{P}(F)$, où $F$ est un sous-espace vectoriel de dimension $d + 1$ de $\mathbb{F}_q^{n+1}$ (points pour $d = 0$, droites pour $d = 1$, hyperplans pour $d = n - 1$).`,
      },
      {
        term: "Coefficient binomial de Gauss",
        statement: String.raw`Pour $0 \le k \le n$, on pose
$$\binom{n}{k}_q = \prod_{i=0}^{k-1} \frac{q^n - q^i}{q^k - q^i} = \prod_{i=0}^{k-1} \frac{q^{n-i} - 1}{q^{k-i} - 1},$$
avec la convention $\binom{n}{0}_q = 1$. Par exemple $\binom{n}{1}_q = \frac{q^n - 1}{q - 1} = 1 + q + \dots + q^{n-1}$.`,
      },
      {
        term: String.raw`Groupes $\mathrm{PGL}_n(\mathbb{F}_q)$ et $\mathrm{PSL}_n(\mathbb{F}_q)$`,
        statement: String.raw`Pour $n \ge 2$, $\mathrm{PGL}_n(\mathbb{F}_q)$ est le quotient de $\mathrm{GL}_n(\mathbb{F}_q)$ par le sous-groupe $\mathbb{F}_q^* I_n$ des homothéties, et $\mathrm{PSL}_n(\mathbb{F}_q)$ le quotient de $\mathrm{SL}_n(\mathbb{F}_q)$ par ses homothéties $\{\lambda I_n : \lambda^n = 1\}$. Ces groupes agissent **fidèlement** sur l'ensemble fini $\mathbb{P}^{n-1}(\mathbb{F}_q)$, et $\mathrm{PSL}_n(\mathbb{F}_q)$ s'identifie à un sous-groupe de $\mathrm{PGL}_n(\mathbb{F}_q)$.`,
      },
    ],
    theorems: [
      {
        name: "Dénombrement des points et des sous-espaces",
        statement: String.raw`Pour tout $n \ge 1$,
$$|\mathbb{P}^n(\mathbb{F}_q)| = \frac{q^{n+1} - 1}{q - 1} = 1 + q + \dots + q^n.$$
Plus généralement, pour $0 \le d \le n$, le nombre de sous-espaces projectifs de dimension $d$ de $\mathbb{P}^n(\mathbb{F}_q)$ est $\binom{n+1}{d+1}_q$, le nombre de sous-espaces vectoriels de dimension $d + 1$ de $\mathbb{F}_q^{n+1}$.`,
        proofIdea: String.raw`Chaque droite vectorielle contient $q - 1$ vecteurs non nuls et deux droites distinctes ne se coupent qu'en $0$ : les $q^{n+1} - 1$ vecteurs non nuls se répartissent en paquets de $q - 1$. Pour les sous-espaces de dimension $k$ de $\mathbb{F}_q^m$ : il y a $\prod_{i=0}^{k-1} (q^m - q^i)$ familles libres $(v_1, \dots, v_k)$ (le vecteur $v_{i+1}$ est choisi hors de $\mathrm{Vect}(v_1, \dots, v_i)$, de cardinal $q^i$), et chaque sous-espace de dimension $k$ est engendré par $\prod_{i=0}^{k-1} (q^k - q^i)$ d'entre elles (ses bases). On divise.`,
      },
      {
        name: String.raw`Incidence dans le plan $\mathbb{P}^2(\mathbb{F}_q)$`,
        statement: String.raw`Le plan $\mathbb{P}^2(\mathbb{F}_q)$ a $q^2 + q + 1$ points et $q^2 + q + 1$ droites. Chaque droite contient $q + 1$ points, chaque point est sur $q + 1$ droites. Deux points distincts sont sur une unique droite et deux droites distinctes se coupent en un unique point.`,
        proofIdea: String.raw`Une droite est un $\mathbb{P}(F)$ avec $\dim F = 2$ : elle a $\frac{q^2 - 1}{q - 1} = q + 1$ points. Les droites correspondent aux plans de $\mathbb{F}_q^3$, donc par dualité (un plan est le noyau d'une forme linéaire non nulle, définie à un scalaire près) aux points de $\mathbb{P}((\mathbb{F}_q^3)^*)$ : il y en a $q^2 + q + 1$. Les droites passant par un point $D$ correspondent aux droites vectorielles du quotient $\mathbb{F}_q^3 / D$, de dimension $2$ : il y en a $q + 1$. Enfin, deux plans distincts de $\mathbb{F}_q^3$ se coupent selon une droite vectorielle (formule de Grassmann), et deux droites vectorielles distinctes engendrent un unique plan.`,
      },
      {
        name: "Ordre des groupes linéaires et projectifs",
        statement: String.raw`Pour $n \ge 2$,
$$|\mathrm{GL}_n(\mathbb{F}_q)| = \prod_{i=0}^{n-1} (q^n - q^i), \qquad |\mathrm{PGL}_n(\mathbb{F}_q)| = |\mathrm{SL}_n(\mathbb{F}_q)| = \frac{|\mathrm{GL}_n(\mathbb{F}_q)|}{q - 1}, \qquad |\mathrm{PSL}_n(\mathbb{F}_q)| = \frac{|\mathrm{SL}_n(\mathbb{F}_q)|}{\operatorname{pgcd}(n, q - 1)}.$$
En particulier $|\mathrm{PGL}_2(\mathbb{F}_q)| = (q + 1)q(q - 1)$, et $\mathrm{PSL}_n(\mathbb{F}_q) = \mathrm{PGL}_n(\mathbb{F}_q)$ si et seulement si $\operatorname{pgcd}(n, q - 1) = 1$.`,
        proofIdea: String.raw`Une matrice inversible est la donnée d'une base de $\mathbb{F}_q^n$ (ses colonnes) : c'est le dénombrement des familles libres. Le déterminant $\mathrm{GL}_n(\mathbb{F}_q) \to \mathbb{F}_q^*$ est un morphisme surjectif de noyau $\mathrm{SL}_n(\mathbb{F}_q)$, et il y a $q - 1$ homothéties inversibles : d'où les ordres de $\mathrm{SL}_n$ et de $\mathrm{PGL}_n$. Les homothéties de $\mathrm{SL}_n(\mathbb{F}_q)$ correspondent aux $\lambda \in \mathbb{F}_q^*$ tels que $\lambda^n = 1$ ; comme $\mathbb{F}_q^*$ est cyclique d'ordre $q - 1$, il y en a $\operatorname{pgcd}(n, q - 1)$.`,
      },
      {
        name: "Action sur la droite projective et isomorphismes exceptionnels",
        statement: String.raw`Le groupe $\mathrm{PGL}_2(\mathbb{F}_q)$ agit fidèlement sur les $q + 1$ points de $\mathbb{P}^1(\mathbb{F}_q)$, et cette action est simplement transitive sur les triplets de points distincts. On en déduit
$$\mathrm{PGL}_2(\mathbb{F}_2) \simeq \mathfrak{S}_3, \quad \mathrm{PGL}_2(\mathbb{F}_3) \simeq \mathfrak{S}_4, \quad \mathrm{PSL}_2(\mathbb{F}_3) \simeq \mathfrak{A}_4, \quad \mathrm{PGL}_2(\mathbb{F}_4) = \mathrm{PSL}_2(\mathbb{F}_4) \simeq \mathfrak{A}_5,$$
$$\mathrm{PGL}_2(\mathbb{F}_5) \simeq \mathfrak{S}_5, \quad \mathrm{PSL}_2(\mathbb{F}_5) \simeq \mathfrak{A}_5.$$`,
        proofIdea: String.raw`Trois points distincts de $\mathbb{P}^1$ forment un repère projectif, et une homographie est déterminée par l'image d'un repère. L'action fidèle donne une injection $\mathrm{PGL}_2(\mathbb{F}_q) \hookrightarrow \mathfrak{S}_{q+1}$, et l'on compare les ordres. Pour $q = 2$ et $q = 3$ : $6 = 3!$ et $24 = 4!$, l'injection est bijective ; $\mathrm{PSL}_2(\mathbb{F}_3)$, d'ordre $12$, est alors d'indice $2$ dans $\mathfrak{S}_4$, c'est $\mathfrak{A}_4$. Pour $q = 4$ : l'image, d'ordre $60$, est d'indice $2$ dans $\mathfrak{S}_5$, c'est $\mathfrak{A}_5$. Pour $q = 5$ : l'image $H$, d'ordre $120$, est d'indice $6$ dans $\mathfrak{S}_6$ ; l'action de $\mathfrak{S}_6$ sur les $6$ classes à gauche modulo $H$ est fidèle (son noyau est un sous-groupe distingué de $\mathfrak{S}_6$ contenu dans $H$, donc trivial) : c'est un automorphisme de $\mathfrak{S}_6$ qui envoie $H$ sur le stabilisateur d'un point, isomorphe à $\mathfrak{S}_5$. Enfin $\mathrm{PSL}_2(\mathbb{F}_5)$ est d'indice $2$ dans $\mathrm{PGL}_2(\mathbb{F}_5) \simeq \mathfrak{S}_5$.`,
      },
      {
        name: "Points d'une conique non dégénérée",
        statement: String.raw`Soit $q$ **impair** et $Q$ une forme quadratique non dégénérée sur $\mathbb{F}_q^3$. La conique $\mathcal{C} = \{[v] \in \mathbb{P}^2(\mathbb{F}_q) : Q(v) = 0\}$ a exactement $q + 1$ points.`,
        proofIdea: String.raw`Existence d'un point : dans une base orthogonale, $Q = ax^2 + by^2 + cz^2$ avec $abc \neq 0$. Les ensembles $\{ax^2 : x \in \mathbb{F}_q\}$ et $\{-c - by^2 : y \in \mathbb{F}_q\}$ ont chacun $\frac{q+1}{2}$ éléments, donc se rencontrent : il existe $(x, y)$ avec $Q(x, y, 1) = 0$. Soit alors $P = [p] \in \mathcal{C}$ et $B$ la forme polaire de $Q$. Pour $v$ non colinéaire à $p$, $Q(p + tv) = 2t B(p, v) + t^2 Q(v)$. Si $B(p, v) \neq 0$, la droite $(P[v])$ coupe $\mathcal{C}$ en $P$ et en exactement un autre point : $[v]$ si $Q(v) = 0$, et $[p + tv]$ avec $t = -2B(p, v) / Q(v)$ sinon. Si $B(p, v) = 0$, la droite est la tangente $\mathbb{P}(p^\perp)$ en $P$, unique car $p^\perp$ est un plan ($Q$ est non dégénérée) ; alors $Q(v) \neq 0$, sinon $\mathrm{Vect}(p, v)$ serait un plan totalement isotrope dans un espace non dégénéré de dimension $3$ : la droite ne coupe $\mathcal{C}$ qu'en $P$. Les $q$ autres droites passant par $P$ donnent chacune un point de plus, d'où $1 + q$ points.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le plan de Fano $\mathbb{P}^2(\mathbb{F}_2)$.`,
        explanation: String.raw`Il a $4 + 2 + 1 = 7$ points (les $7$ vecteurs non nuls de $\mathbb{F}_2^3$, puisque $q - 1 = 1$) et $7$ droites, chacune de $3$ points, avec $3$ droites par point. La droite passant par $[u]$ et $[v]$ est $\{[u], [v], [u + v]\}$. Son groupe de symétries est $\mathrm{PGL}_3(\mathbb{F}_2) = \mathrm{GL}_3(\mathbb{F}_2)$, d'ordre $(8 - 1)(8 - 2)(8 - 4) = 168$.`,
      },
      {
        statement: String.raw`Les droites de $\mathbb{P}^3(\mathbb{F}_q)$.`,
        explanation: String.raw`Ce sont les plans vectoriels de $\mathbb{F}_q^4$ : il y en a
$$\binom{4}{2}_q = \frac{(q^4 - 1)(q^4 - q)}{(q^2 - 1)(q^2 - q)} = (q^2 + 1)(q^2 + q + 1).$$
Pour $q = 2$ : $\mathbb{P}^3(\mathbb{F}_2)$ a $15$ points et $5 \times 7 = 35$ droites.`,
      },
      {
        statement: String.raw`Cas limite : en caractéristique $2$, les points diagonaux d'un quadrangle complet sont alignés.`,
        explanation: String.raw`Dans $\mathbb{P}^2(k)$, prenons le repère $A = [1:0:0]$, $B = [0:1:0]$, $C = [0:0:1]$, $D = [1:1:1]$. Les points diagonaux sont $(AB) \cap (CD) = [1:1:0]$, $(AC) \cap (BD) = [1:0:1]$ et $(AD) \cap (BC) = [0:1:1]$. Le déterminant de ces trois vecteurs vaut $-2$ : ils sont alignés si et seulement si $k$ est de caractéristique $2$ (sur la droite $x + y + z = 0$). Dans le plan de Fano, c'est la septième droite ; sur $\mathbb{R}$ ou sur $\mathbb{F}_q$ avec $q$ impair, cela n'arrive jamais.`,
      },
      {
        statement: String.raw`Cas limite : sur $\mathbb{P}^1(\mathbb{F}_3)$, quatre points distincts sont toujours en division harmonique.`,
        explanation: String.raw`Le birapport de quatre points distincts d'une droite projective sur $k$ est un élément de $k \setminus \{0, 1\}$. Pour $k = \mathbb{F}_3$, il ne reste que $2 = -1$. Sur $\mathbb{F}_2$, une droite n'a que $3$ points et le birapport de quatre points distincts n'a pas de sens : les petits corps font dégénérer les invariants projectifs usuels.`,
      },
    ],
  },
};

export const PROJECTIVE_GEOMETRY_FINITE_FIELDS_METHOD: HandwrittenSheet = {
  notion: "projective-geometry-finite-fields",
  kind: "method",
  content: {
    goal: String.raw`Dénombrer des points, des sous-espaces ou des configurations dans un espace projectif sur $\mathbb{F}_q$, calculer l'ordre d'un groupe projectif et l'identifier à un groupe connu grâce à son action sur les points.`,
    whenToUse: String.raw`L'énoncé demande « combien de points, de droites, de repères, de triangles… » dans $\mathbb{P}^n(\mathbb{F}_q)$, l'ordre de $\mathrm{PGL}_n(\mathbb{F}_q)$ ou de $\mathrm{PSL}_n(\mathbb{F}_q)$, ou un isomorphisme entre un petit groupe projectif et un groupe symétrique ou alterné.`,
    steps: [
      {
        title: "Remonter à l'espace vectoriel",
        detail: String.raw`Un point est une droite vectorielle de $\mathbb{F}_q^{n+1}$, un sous-espace projectif de dimension $d$ un sous-espace vectoriel de dimension $d + 1$. On compte des vecteurs ou des familles libres (le $i$-ème vecteur évite un sous-espace de cardinal $q^{i-1}$), puis on divise par le nombre de façons de décrire le même objet : $q - 1$ vecteurs directeurs pour un point, $|\mathrm{GL}_k(\mathbb{F}_q)|$ bases pour un sous-espace de dimension $k$.`,
      },
      {
        title: "Compter une configuration point par point",
        detail: String.raw`Pour une configuration ordonnée (repère, triangle), choisir les points l'un après l'autre en retirant à chaque étape les positions interdites. Le cardinal d'une réunion de droites se calcule par inclusion-exclusion : deux droites distinctes d'un plan ont exactement un point commun. Pour une configuration non ordonnée, diviser par le nombre d'ordres.`,
      },
      {
        title: "Vérifier par double comptage ou par action de groupe",
        detail: String.raw`Compter les couples (point, droite) incidents de deux façons, ou utiliser la formule orbite-stabilisateur : si un groupe $G$ agit transitivement sur un ensemble $X$, alors $|X| = |G| / |\mathrm{Stab}(x)|$. Si l'action est simplement transitive (cas de $\mathrm{PGL}_{n+1}(\mathbb{F}_q)$ sur les repères projectifs de $\mathbb{P}^n(\mathbb{F}_q)$), alors $|X| = |G|$.`,
      },
      {
        title: "Identifier un groupe projectif",
        detail: String.raw`Faire agir le groupe sur les $N$ points de l'espace projectif : l'action de $\mathrm{PGL}_n(\mathbb{F}_q)$ est fidèle, d'où une injection dans $\mathfrak{S}_N$. Calculer l'ordre du groupe et le comparer à $N!$ : égalité, le groupe est $\mathfrak{S}_N$ ; indice $2$, c'est $\mathfrak{A}_N$ (seul sous-groupe d'indice $2$ de $\mathfrak{S}_N$). Sinon, il faut un argument supplémentaire.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Compter des vecteurs au lieu de points : oublier de diviser par $q - 1$, ou confondre le plan projectif avec le plan affine.`,
        counterexample: String.raw`$\mathbb{P}^2(\mathbb{F}_3)$ a $\frac{27 - 1}{2} = 13$ points, et non $26$ (vecteurs non nuls de $\mathbb{F}_3^3$) ni $9$ (points du plan affine $\mathbb{F}_3^2$ ; il manque les $4$ points de la droite à l'infini).`,
      },
      {
        statement: String.raw`Confondre $\mathrm{PSL}_n(\mathbb{F}_q)$ et $\mathrm{PGL}_n(\mathbb{F}_q)$ : ils ne coïncident que si $\operatorname{pgcd}(n, q - 1) = 1$.`,
        counterexample: String.raw`$\mathrm{PSL}_2(\mathbb{F}_3)$ est d'ordre $12$ et $\mathrm{PGL}_2(\mathbb{F}_3)$ d'ordre $24$ : l'un est $\mathfrak{A}_4$, l'autre $\mathfrak{S}_4$. En revanche $\mathrm{PSL}_2(\mathbb{F}_4) = \mathrm{PGL}_2(\mathbb{F}_4)$, car $\operatorname{pgcd}(2, 3) = 1$.`,
      },
      {
        statement: String.raw`Conclure à un isomorphisme avec $\mathfrak{S}_N$ ou $\mathfrak{A}_N$ à partir de la seule injection, sans comparer les ordres.`,
        counterexample: String.raw`$\mathrm{PGL}_2(\mathbb{F}_7)$ s'injecte dans $\mathfrak{S}_8$ par son action sur les $8$ points de $\mathbb{P}^1(\mathbb{F}_7)$, mais il est d'ordre $8 \times 7 \times 6 = 336$, alors que $8! = 40320$.`,
      },
      {
        statement: String.raw`Transposer sans précaution une propriété valable sur $\mathbb{R}$ : en caractéristique $2$, ou sur un corps trop petit, elle peut être fausse.`,
        counterexample: String.raw`Dans $\mathbb{P}^2(\mathbb{F}_2)$, les trois points diagonaux d'un quadrangle complet sont alignés, ce qui est impossible sur $\mathbb{R}$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $q$ une puissance d'un nombre premier. Un **repère projectif** de $\mathbb{P}^2(\mathbb{F}_q)$ est un quadruplet $(A, B, C, D)$ de points dont trois quelconques ne sont pas alignés.

1. Calculer le nombre $R_q$ de repères projectifs de $\mathbb{P}^2(\mathbb{F}_q)$.
2. Retrouver ainsi l'ordre de $\mathrm{PGL}_3(\mathbb{F}_q)$.
3. Combien y a-t-il de parties à $4$ points, trois à trois non alignés, dans $\mathbb{P}^2(\mathbb{F}_2)$ ? dans $\mathbb{P}^2(\mathbb{F}_3)$ ?`,
      solution: String.raw`**1.** Le plan a $q^2 + q + 1$ points et chaque droite en contient $q + 1$. On choisit les points l'un après l'autre.

- $A$ est quelconque : $q^2 + q + 1$ choix.
- $B \neq A$ : $q^2 + q$ choix.
- $C$ hors de la droite $(AB)$ : $(q^2 + q + 1) - (q + 1) = q^2$ choix.
- $D$ hors des trois droites $(AB)$, $(AC)$, $(BC)$. Ces droites sont deux à deux distinctes et se coupent deux à deux en $A$, $B$, $C$, qui sont trois points distincts ; aucun point n'est sur les trois. Par inclusion-exclusion, leur réunion a $3(q + 1) - 3 = 3q$ points. Il reste $q^2 + q + 1 - 3q = (q - 1)^2$ choix.

Réciproquement, un quadruplet ainsi construit est un repère : $A, B, C$ ne sont pas alignés, et $D$ n'est aligné avec aucune paire prise parmi $A, B, C$. Donc
$$R_q = (q^2 + q + 1)(q^2 + q)\, q^2 (q - 1)^2.$$

**2.** Le groupe $\mathrm{PGL}_3(\mathbb{F}_q)$ agit simplement transitivement sur les repères projectifs de $\mathbb{P}^2(\mathbb{F}_q)$ : une homographie est déterminée par l'image d'un repère, et tout repère est l'image d'un repère donné. Donc $|\mathrm{PGL}_3(\mathbb{F}_q)| = R_q$. En regroupant $(q^2 + q + 1)(q - 1) = q^3 - 1$ et $(q^2 + q)(q - 1) = q(q^2 - 1)$ :
$$R_q = q^3 (q^3 - 1)(q^2 - 1).$$
On retrouve bien la formule générale :
$$\frac{|\mathrm{GL}_3(\mathbb{F}_q)|}{q - 1} = \frac{(q^3 - 1)(q^3 - q)(q^3 - q^2)}{q - 1} = (q^3 - 1) \cdot q(q^2 - 1) \cdot q^2 = q^3 (q^3 - 1)(q^2 - 1).$$

**3.** Une partie à $4$ points trois à trois non alignés correspond à $4! = 24$ repères (ses ordres possibles) : il y en a $R_q / 24$.

- Pour $q = 2$ : $R_2 = 7 \times 6 \times 4 \times 1 = 168$, ce qui redonne $|\mathrm{GL}_3(\mathbb{F}_2)| = 168$, et il y a $168 / 24 = 7$ telles parties. Cela se voit directement : le dernier facteur vaut $1$, donc le complémentaire des trois côtés d'un triangle est réduit à un point ; les $7$ parties sont les complémentaires des $7$ droites du plan de Fano.
- Pour $q = 3$ : $R_3 = 13 \times 12 \times 9 \times 4 = 5616$ (et $27 \times 26 \times 8 = 5616$), d'où $5616 / 24 = 234$ parties.`,
    },
  },
};

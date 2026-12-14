import type { HandwrittenSheet } from "./define.ts";

export const CONSTRUCTIBLE_NUMBERS_COURSE: HandwrittenSheet = {
  notion: "constructible-numbers",
  kind: "course",
  content: {
    intro: String.raw`Un réel est constructible si l'on peut l'obtenir comme coordonnée d'un point tracé à la règle (non graduée) et au compas à partir de deux points donnés. Le théorème de Wantzel traduit cette question de géométrie en une question de degrés d'extensions de corps, ce qui règle les problèmes grecs : duplication du cube, trisection de l'angle, polygones réguliers.`,
    definitions: [
      {
        term: "Point constructible",
        statement: String.raw`On part de $P_0 = \{O, I\}$ avec $O = (0, 0)$ et $I = (1, 0)$ dans le plan $\mathbb{R}^2$. Étant donné un ensemble de points $P$, on appelle **droite de $P$** une droite passant par deux points distincts de $P$, et **cercle de $P$** un cercle centré en un point de $P$ et passant par un autre point de $P$. Un point est **constructible en une étape à partir de $P$** s'il appartient à l'intersection de deux droites distinctes de $P$, d'une droite et d'un cercle de $P$, ou de deux cercles distincts de $P$.

Un point $M$ est **constructible** s'il existe une suite finie de points $M_1, \dots, M_n = M$ telle que chaque $M_i$ soit constructible en une étape à partir de $\{O, I, M_1, \dots, M_{i-1}\}$.`,
      },
      {
        term: "Nombre constructible",
        statement: String.raw`Un réel $x$ est **constructible** si le point $(x, 0)$ est constructible. On note ici $\mathcal{C}$ l'ensemble des réels constructibles. Un angle $\theta$ est dit constructible si le point $(\cos\theta, \sin\theta)$ l'est.`,
      },
      {
        term: "Tour d'extensions quadratiques",
        statement: String.raw`Une **tour d'extensions quadratiques** (réelle) est une suite finie de sous-corps de $\mathbb{R}$
$$\mathbb{Q} = K_0 \subset K_1 \subset \dots \subset K_n$$
telle que $[K_{i+1} : K_i] = 2$ pour tout $i$. Chaque étage s'écrit alors $K_{i+1} = K_i(\sqrt{d_i})$ avec $d_i \in K_i$, $d_i > 0$, et $[K_n : \mathbb{Q}] = 2^n$.`,
      },
    ],
    theorems: [
      {
        name: "Le corps des nombres constructibles",
        statement: String.raw`Un point $(x, y)$ est constructible si et seulement si $x$ et $y$ sont des réels constructibles. L'ensemble $\mathcal{C}$ est un sous-corps de $\mathbb{R}$, stable par racine carrée : si $x \in \mathcal{C}$ et $x > 0$, alors $\sqrt{x} \in \mathcal{C}$.`,
        proofIdea: String.raw`On sait construire perpendiculaires et parallèles, donc projeter un point sur les axes et reporter une longueur d'un axe sur l'autre : d'où l'équivalence sur les coordonnées. Somme et opposé s'obtiennent par report au compas. Produit et quotient viennent du théorème de Thalès : la parallèle à la droite joignant $(1, 0)$ et $(0, y)$ menée par $(x, 0)$ coupe l'axe des ordonnées en $(0, xy)$. Pour la racine : le cercle de diamètre $[(-1, 0), (x, 0)]$ coupe l'axe des ordonnées en $(0, \pm h)$ avec $h^2 = 1 \cdot x$ (hauteur d'un triangle rectangle), donc $h = \sqrt{x}$.`,
      },
      {
        name: "Théorème de Wantzel",
        statement: String.raw`Un réel $x$ est constructible si et seulement s'il existe une tour d'extensions quadratiques $\mathbb{Q} = K_0 \subset K_1 \subset \dots \subset K_n \subset \mathbb{R}$ telle que $x \in K_n$.`,
        proofIdea: String.raw`Sens réciproque : par récurrence sur $i$, $K_i \subset \mathcal{C}$, car $\mathcal{C}$ est un corps contenant $\mathbb{Q}$ et stable par racine carrée des positifs. Sens direct : si $K$ est un sous-corps de $\mathbb{R}$ contenant les coordonnées des points de $P$, les droites de $P$ ont une équation $ax + by + c = 0$ et les cercles de $P$ une équation $x^2 + y^2 + ax + by + c = 0$ à coefficients dans $K$. L'intersection de deux droites se calcule dans $K$ ; pour une droite et un cercle, on substitue et on résout une équation de degré $2$ sur $K$ ; pour deux cercles, la différence des équations est une droite, et l'on est ramené au cas précédent. Les coordonnées d'un nouveau point sont donc dans $K$ ou dans $K(\sqrt{d})$ avec $d \in K$, $d > 0$ : chaque étape ajoute au plus un étage quadratique.`,
      },
      {
        name: "Corollaire : condition nécessaire sur le degré",
        statement: String.raw`Tout réel constructible $x$ est algébrique sur $\mathbb{Q}$, et son degré $[\mathbb{Q}(x) : \mathbb{Q}]$ est une puissance de $2$. La réciproque est fausse à partir du degré $4$.`,
        proofIdea: String.raw`Si $x \in K_n$ avec $[K_n : \mathbb{Q}] = 2^n$, alors $\mathbb{Q} \subset \mathbb{Q}(x) \subset K_n$ et la multiplicativité des degrés donne $[\mathbb{Q}(x) : \mathbb{Q}] \cdot [K_n : \mathbb{Q}(x)] = 2^n$ : le degré de $x$ divise $2^n$.`,
      },
      {
        name: "Impossibilités classiques",
        statement: String.raw`Les réels $\sqrt[3]{2}$, $\cos\frac{\pi}{9}$ et $\sqrt{\pi}$ ne sont pas constructibles. Par conséquent, on ne peut pas, à la règle et au compas : construire l'arête d'un cube de volume double d'un cube donné (duplication du cube) ; partager l'angle $\frac{\pi}{3}$ en trois angles égaux (trisection de l'angle) ; construire un carré de même aire qu'un disque donné (quadrature du cercle).`,
        proofIdea: String.raw`$\sqrt[3]{2}$ est racine de $X^3 - 2$, irréductible sur $\mathbb{Q}$ (critère d'Eisenstein en $2$) : il est de degré $3$. La formule $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ en $\theta = \frac{\pi}{9}$ montre que $y = 2\cos\frac{\pi}{9}$ vérifie $y^3 - 3y - 1 = 0$ ; ce polynôme unitaire de degré $3$ n'a pas de racine rationnelle ($\pm 1$ ne conviennent pas), il est donc irréductible et $\cos\frac{\pi}{9}$ est de degré $3$. Comme $3$ n'est pas une puissance de $2$, le corollaire conclut. Enfin, si $\sqrt{\pi}$ était constructible, $\pi$ serait algébrique, ce qui contredit le théorème de Lindemann (admis) : $\pi$ est transcendant.`,
      },
      {
        name: "Théorème de Gauss-Wantzel",
        statement: String.raw`Soit $n \ge 3$. Le polygone régulier à $n$ côtés est constructible (c'est-à-dire : l'angle $\frac{2\pi}{n}$ est constructible) si et seulement si
$$n = 2^k p_1 \cdots p_r,$$
où $k \ge 0$, $r \ge 0$ et les $p_i$ sont des nombres premiers de Fermat (premiers de la forme $2^{2^m} + 1$) deux à deux distincts.`,
        proofIdea: String.raw`L'angle $\frac{2\pi}{n}$ est constructible si et seulement si $\cos\frac{2\pi}{n}$ l'est, et ce réel est de degré $\frac{\varphi(n)}{2}$ sur $\mathbb{Q}$ (le corps cyclotomique $\mathbb{Q}(e^{2i\pi/n})$ est de degré $\varphi(n)$, et de degré $2$ sur $\mathbb{Q}(\cos\frac{2\pi}{n})$). La condition nécessaire du corollaire impose que $\varphi(n)$ soit une puissance de $2$, ce qui équivaut à la forme annoncée. La réciproque utilise la théorie de Galois : le groupe de Galois de $\mathbb{Q}(\cos\frac{2\pi}{n})$ sur $\mathbb{Q}$ est abélien d'ordre une puissance de $2$, il possède donc une suite de sous-groupes emboîtés d'indices successifs $2$, qui correspond à une tour d'extensions quadratiques.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$\cos\frac{2\pi}{5} = \frac{\sqrt{5} - 1}{4}$ est constructible : le pentagone régulier se construit à la règle et au compas.`,
        explanation: String.raw`Ce réel appartient à $\mathbb{Q}(\sqrt{5})$, de degré $2$ sur $\mathbb{Q}$ : la tour $\mathbb{Q} \subset \mathbb{Q}(\sqrt{5})$ convient. Cela s'accorde avec Gauss-Wantzel : $5 = 2^{2} + 1$ est un nombre premier de Fermat.`,
      },
      {
        statement: String.raw`$x = \sqrt{2 + \sqrt{3}} + \sqrt[4]{5}$ est constructible.`,
        explanation: String.raw`Il s'écrit avec des rationnels, les quatre opérations et des racines carrées de réels positifs (car $\sqrt[4]{5} = \sqrt{\sqrt{5}}$). Une tour explicite : $\mathbb{Q} \subset \mathbb{Q}(\sqrt{3}) \subset K_2 = \mathbb{Q}(\sqrt{3}, \sqrt{2 + \sqrt{3}}) \subset K_3 = K_2(\sqrt{5}) \subset K_4 = K_3(\sqrt[4]{5})$, en supprimant les étages éventuellement triviaux (de degré $1$).`,
      },
      {
        statement: String.raw`L'heptagone régulier n'est pas constructible, l'heptadécagone ($17$ côtés) l'est.`,
        explanation: String.raw`$7$ est premier mais n'est pas de Fermat : $\varphi(7) = 6$ n'est pas une puissance de $2$, et $\cos\frac{2\pi}{7}$ est de degré $3$. En revanche $17 = 2^{4} + 1$ est un nombre premier de Fermat (résultat de Gauss, 1796).`,
      },
      {
        statement: String.raw`Cas limite : une racine réelle de $X^4 - 4X + 2$ est de degré $4 = 2^2$ et pourtant elle n'est pas constructible.`,
        explanation: String.raw`Le polynôme $f = X^4 - 4X + 2$ est irréductible sur $\mathbb{Q}$ (Eisenstein en $2$) et possède une racine réelle car $f(0) = 2 > 0$ et $f(1) = -1 < 0$. Si $\alpha_1, \dots, \alpha_4$ sont ses racines complexes, $\theta = \alpha_1\alpha_2 + \alpha_3\alpha_4$ est racine de la résolvante cubique $Y^3 - 8Y - 16$, qui n'a pas de racine rationnelle, donc est irréductible : $\theta$ est de degré $3$. Le corps de décomposition de $f$ contient $\theta$, donc son degré est divisible par $3$. Or la théorie de Galois montre que si une racine de $f$ était constructible, ce degré serait une puissance de $2$. Le degré seul ne suffit donc pas à prouver la constructibilité.`,
      },
    ],
  },
};

export const CONSTRUCTIBLE_NUMBERS_METHOD: HandwrittenSheet = {
  notion: "constructible-numbers",
  kind: "method",
  content: {
    goal: String.raw`Décider si un réel (une longueur, le cosinus d'un angle) est constructible à la règle et au compas, et en déduire si une construction géométrique est possible ou non.`,
    whenToUse: String.raw`L'énoncé demande si une figure se construit à la règle et au compas (polygone régulier, partage d'un angle, longueur donnée par une formule), ou si un réel donné par des radicaux ou par une équation polynomiale est constructible.`,
    steps: [
      {
        title: "Traduire le problème géométrique en un réel",
        detail: String.raw`Une longueur $\ell$ est constructible (l'unité étant $OI$) si et seulement si le réel $\ell$ l'est. Un angle $\theta$ est constructible si et seulement si $\cos\theta$ l'est (alors $\sin\theta = \pm\sqrt{1 - \cos^2\theta}$ l'est aussi). Le polygone régulier à $n$ côtés est constructible si et seulement si $\cos\frac{2\pi}{n}$ l'est.`,
      },
      {
        title: "Pour montrer qu'un réel est constructible : exhiber une tour",
        detail: String.raw`L'écrire à partir de rationnels avec $+$, $-$, $\times$, $\div$ et des racines carrées de réels positifs, ou montrer qu'il est racine d'une équation de degré $2$ à coefficients déjà constructibles. Chaque racine carrée ajoute un étage $K_{i+1} = K_i(\sqrt{d_i})$ de degré $1$ ou $2$.`,
      },
      {
        title: "Pour montrer qu'il ne l'est pas : calculer son degré",
        detail: String.raw`Trouver un polynôme $P \in \mathbb{Q}[X]$ non nul qui annule $x$ (formules trigonométriques, racines de l'unité, élévations à la puissance), puis prouver que $P$ est **irréductible** sur $\mathbb{Q}$ : absence de racine rationnelle en degré $2$ ou $3$, critère d'Eisenstein. Alors $[\mathbb{Q}(x) : \mathbb{Q}] = \deg P$.`,
      },
      {
        title: "Conclure avec le corollaire de Wantzel",
        detail: String.raw`Si le degré de $x$ n'est pas une puissance de $2$ (en pratique : degré $3$, $5$, $6$, $7$…), $x$ n'est pas constructible. Si $x$ est transcendant, il ne l'est pas non plus. Si le degré est une puissance de $2$ supérieure ou égale à $4$, le degré ne permet pas de conclure : chercher une tour explicite (par exemple, pour un polynôme bicarré, $x^2$ est de degré au plus $2$) ou recourir à la théorie de Galois.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire que « degré une puissance de $2$ » suffit pour être constructible.`,
        counterexample: String.raw`Les racines réelles de $X^4 - 4X + 2$ sont de degré $4$ et ne sont pas constructibles. La bonne condition est l'existence d'une tour d'extensions quadratiques, pas la seule valeur du degré.`,
      },
      {
        statement: String.raw`Lire le degré sur un polynôme annulateur sans vérifier qu'il est irréductible.`,
        counterexample: String.raw`Avec $\theta = \frac{\pi}{3}$, la formule $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ donne que $x = \cos\frac{\pi}{3}$ est racine de $4X^3 - 3X + 1$, de degré $3$. Pourtant $x = \frac{1}{2}$ est rationnel, donc constructible : $4X^3 - 3X + 1 = (X + 1)(2X - 1)^2$ n'est pas irréductible.`,
      },
      {
        statement: String.raw`Croire qu'aucun angle ne se trisecte. Le théorème dit seulement qu'il n'existe pas de construction valable pour tous les angles.`,
        counterexample: String.raw`L'angle $\frac{\pi}{2}$ se trisecte : $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ est constructible. C'est l'angle $\frac{\pi}{3}$, lui-même constructible, dont le tiers $\frac{\pi}{9}$ ne l'est pas.`,
      },
    ],
    workedExample: {
      statement: String.raw`1. Montrer que $u = 2\cos\frac{2\pi}{7}$ est racine de $X^3 + X^2 - 2X - 1$, et en déduire que l'heptagone régulier n'est pas constructible à la règle et au compas.

2. Calculer $\cos\frac{2\pi}{5}$ et en déduire que le pentagone régulier est constructible.`,
      solution: String.raw`**1.** Posons $\zeta = e^{2i\pi/7}$. Comme $\zeta^7 = 1$ et $\zeta \neq 1$, on a $1 + \zeta + \zeta^2 + \dots + \zeta^6 = 0$. En divisant par $\zeta^3$ :
$$(\zeta^3 + \zeta^{-3}) + (\zeta^2 + \zeta^{-2}) + (\zeta + \zeta^{-1}) + 1 = 0.$$

Or $u = \zeta + \zeta^{-1}$, donc $\zeta^2 + \zeta^{-2} = u^2 - 2$ et, en développant $u^3 = \zeta^3 + \zeta^{-3} + 3(\zeta + \zeta^{-1})$, $\zeta^3 + \zeta^{-3} = u^3 - 3u$. La relation devient
$$(u^3 - 3u) + (u^2 - 2) + u + 1 = u^3 + u^2 - 2u - 1 = 0.$$

Le polynôme $P = X^3 + X^2 - 2X - 1$ est unitaire à coefficients entiers : une racine rationnelle serait un entier divisant $1$. Or $P(1) = -1$ et $P(-1) = 1$. Donc $P$, de degré $3$ sans racine rationnelle, est irréductible sur $\mathbb{Q}$ : c'est le polynôme minimal de $u$ et $[\mathbb{Q}(u) : \mathbb{Q}] = 3$.

Comme $3$ n'est pas une puissance de $2$, $u$ n'est pas constructible. Si l'heptagone régulier était constructible, le point $(\cos\frac{2\pi}{7}, \sin\frac{2\pi}{7})$ le serait, donc son abscisse $\cos\frac{2\pi}{7}$ aussi, puis $u = 2\cos\frac{2\pi}{7}$ puisque $\mathcal{C}$ est un corps : contradiction. L'heptagone régulier n'est pas constructible.

**2.** Posons $\omega = e^{2i\pi/5}$ et $v = \omega + \omega^{-1} = 2\cos\frac{2\pi}{5}$. De $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$, on tire en divisant par $\omega^2$ :
$$(\omega^2 + \omega^{-2}) + (\omega + \omega^{-1}) + 1 = (v^2 - 2) + v + 1 = v^2 + v - 1 = 0.$$

Donc $v = \frac{-1 \pm \sqrt{5}}{2}$. Comme $0 < \frac{2\pi}{5} < \frac{\pi}{2}$, on a $v > 0$, d'où $v = \frac{\sqrt{5} - 1}{2}$ et
$$\cos\frac{2\pi}{5} = \frac{\sqrt{5} - 1}{4}.$$

Ce réel appartient à $\mathbb{Q}(\sqrt{5})$, extension quadratique de $\mathbb{Q}$ : il est constructible par le théorème de Wantzel. Alors $\sin\frac{2\pi}{5} = \sqrt{1 - \cos^2\frac{2\pi}{5}}$ l'est aussi, car $\mathcal{C}$ est un corps stable par racine carrée des positifs. Le point $A = (\cos\frac{2\pi}{5}, \sin\frac{2\pi}{5})$ est donc constructible, et l'on obtient les autres sommets du pentagone en reportant au compas la corde $IA$ sur le cercle de centre $O$ passant par $I$.`,
    },
  },
};

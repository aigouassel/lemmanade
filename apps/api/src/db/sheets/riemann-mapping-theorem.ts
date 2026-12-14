import type { HandwrittenSheet } from "./define.ts";

export const RIEMANN_MAPPING_THEOREM_COURSE: HandwrittenSheet = {
  notion: "riemann-mapping-theorem",
  kind: "course",
  content: {
    intro: String.raw`Tout ouvert simplement connexe du plan, autre que le plan lui-même, est l'image biholomorphe du disque unité $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$. Du point de vue de l'analyse complexe, il n'y a donc, à biholomorphisme près, que deux ouverts simplement connexes non vides, $\mathbb{C}$ et $\mathbb{D}$ : un problème posé sur un domaine compliqué se transporte sur le disque.`,
    definitions: [
      {
        term: "Ouvert simplement connexe",
        statement: String.raw`Un ouvert $U \subset \mathbb{C}$ est **simplement connexe** s'il est connexe et si tout lacet continu de $U$ est homotope dans $U$ à un lacet constant. Intuitivement : $U$ est d'un seul tenant et « sans trou ». Tout ouvert convexe, et plus généralement tout ouvert étoilé, est simplement connexe.`,
      },
      {
        term: "Ouverts conformément équivalents",
        statement: String.raw`Deux ouverts $U$ et $V$ de $\mathbb{C}$ sont **conformément équivalents** s'il existe un **biholomorphisme** de $U$ sur $V$, c'est-à-dire une bijection holomorphe $f : U \to V$ (sa réciproque est alors automatiquement holomorphe). C'est une relation d'équivalence.`,
      },
      {
        term: "Représentation conforme normalisée",
        statement: String.raw`Soit $U$ un ouvert simplement connexe, $U \neq \mathbb{C}$, et $a \in U$. La **représentation conforme de $U$ normalisée en $a$** est l'unique biholomorphisme $f : U \to \mathbb{D}$ tel que
$$f(a) = 0 \quad \text{et} \quad f'(a) \in \,]0, +\infty[.$$
Le réel $1 / f'(a)$ s'appelle le **rayon conforme** de $U$ en $a$.`,
      },
    ],
    theorems: [
      {
        name: "Théorème de représentation conforme de Riemann",
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{C}$ non vide, simplement connexe et distinct de $\mathbb{C}$. Alors il existe un biholomorphisme de $U$ sur le disque unité $\mathbb{D}$.`,
        proofIdea: String.raw`On fixe $a \in U$ et on considère la famille $\mathcal{F}$ des fonctions holomorphes **injectives** $f : U \to \mathbb{D}$ telles que $f(a) = 0$.

**$\mathcal{F}$ est non vide.** Soit $b \notin U$ : la fonction $z - b$ ne s'annule pas sur $U$, donc admet une racine carrée holomorphe $g$. Alors $g$ est injective et $g(U) \cap (-g(U)) = \emptyset$. Comme $g(U)$ est ouvert, il contient un disque $D(g(a), r)$, donc $|g + g(a)| \ge r$ sur $U$ : la fonction $\frac{r}{2(g + g(a))}$ est injective, à valeurs dans $\mathbb{D}$, et on la compose avec un automorphisme du disque pour envoyer $a$ sur $0$.

**Problème extrémal.** Les $|f'(a)|$, $f \in \mathcal{F}$, sont majorés (inégalités de Cauchy). On prend une suite de $\mathcal{F}$ telle que $|f_n'(a)|$ tende vers la borne supérieure $M > 0$ ; la famille étant bornée par $1$, le théorème de Montel (conséquence d'Ascoli) fournit une sous-suite qui converge uniformément sur tout compact vers $f$ holomorphe, avec $|f'(a)| = M$. Donc $f$ n'est pas constante ; elle est injective par le théorème de Hurwitz et à valeurs dans $\mathbb{D}$ par le principe du maximum : $f \in \mathcal{F}$.

**Surjectivité.** Si $w \in \mathbb{D} \setminus f(U)$, on note $\varphi_c(z) = \frac{z - c}{1 - \overline{c} z}$. La fonction $\varphi_w \circ f$ ne s'annule pas : elle a une racine carrée holomorphe $h$, et $\psi = \varphi_{h(a)} \circ h$ est dans $\mathcal{F}$. On a $f = \Phi \circ \psi$ où $\Phi : \mathbb{D} \to \mathbb{D}$ fixe $0$ et n'est pas injective ; le lemme de Schwarz donne $|\Phi'(0)| < 1$, d'où $|\psi'(a)| > |f'(a)| = M$ : contradiction.`,
      },
      {
        name: "Unicité",
        statement: String.raw`Soit $U$ un ouvert simplement connexe, $U \neq \mathbb{C}$, et $a \in U$. Il existe un **unique** biholomorphisme $f : U \to \mathbb{D}$ tel que $f(a) = 0$ et $f'(a) > 0$. Les biholomorphismes de $U$ sur $\mathbb{D}$ qui envoient $a$ sur $0$ sont exactement les $e^{i\theta} f$, $\theta \in \mathbb{R}$.`,
        proofIdea: String.raw`Existence : partir d'un biholomorphisme $f_0$ donné par le théorème, le composer avec l'automorphisme $\varphi_{f_0(a)}$ du disque pour envoyer $a$ sur $0$, puis multiplier par un $e^{i\theta}$ pour rendre la dérivée en $a$ réelle positive. Unicité : si $f$ et $g$ envoient $a$ sur $0$, $g \circ f^{-1}$ est un automorphisme de $\mathbb{D}$ qui fixe $0$, donc une rotation $z \mapsto e^{i\theta} z$ (lemme de Schwarz). Alors $g = e^{i\theta} f$ et $g'(a) = e^{i\theta} f'(a)$ ; si les deux dérivées sont strictement positives, $e^{i\theta} = 1$.`,
      },
      {
        name: "Caractérisations des ouverts simplement connexes",
        statement: String.raw`Soit $U$ un ouvert connexe non vide de $\mathbb{C}$. Les propriétés suivantes sont équivalentes :

1. $U$ est simplement connexe ;
2. toute fonction holomorphe sur $U$ admet une primitive holomorphe sur $U$ ;
3. toute fonction holomorphe sur $U$ qui ne s'annule pas admet un logarithme holomorphe ;
4. toute fonction holomorphe sur $U$ qui ne s'annule pas admet une racine carrée holomorphe ;
5. $U = \mathbb{C}$ ou $U$ est conformément équivalent à $\mathbb{D}$.

En particulier, tout ouvert simplement connexe non vide de $\mathbb{C}$ est homéomorphe à $\mathbb{D}$.`,
        proofIdea: String.raw`$1 \Rightarrow 2$ : par la forme homotopique du théorème de Cauchy, l'intégrale de $f$ sur tout lacet est nulle, ce qui permet de définir une primitive par intégration le long d'un chemin. $2 \Rightarrow 3$ : si $G$ est une primitive de $f'/f$, alors $f e^{-G}$ est de dérivée nulle, donc constante. $3 \Rightarrow 4$ : si $f = e^{g}$, alors $e^{g/2}$ est une racine carrée. $4 \Rightarrow 5$ : la preuve du théorème de Riemann n'utilise la simple connexité qu'à travers l'existence de racines carrées. $5 \Rightarrow 1$ : $\mathbb{C}$ et $\mathbb{D}$ sont convexes, et la simple connexité se transporte par homéomorphisme.`,
      },
      {
        name: "Propriété extrémale",
        statement: String.raw`Soit $U$ un ouvert simplement connexe, $U \neq \mathbb{C}$, $a \in U$ et $F$ la représentation conforme de $U$ normalisée en $a$. Pour toute fonction holomorphe $f : U \to \mathbb{D}$ telle que $f(a) = 0$ (injective ou non),
$$|f'(a)| \le F'(a),$$
avec égalité si et seulement si $f = e^{i\theta} F$ pour un $\theta \in \mathbb{R}$.`,
        proofIdea: String.raw`La fonction $f \circ F^{-1} : \mathbb{D} \to \mathbb{D}$ est holomorphe et fixe $0$. Le lemme de Schwarz donne $|(f \circ F^{-1})'(0)| \le 1$, c'est-à-dire $|f'(a)| \le F'(a)$, avec égalité si et seulement si $f \circ F^{-1}$ est une rotation.`,
      },
    ],
    examples: [
      {
        statement: String.raw`Le demi-plan $\mathbb{H} = \{z : \operatorname{Im} z > 0\}$ : la représentation conforme normalisée en $i$ est $f(z) = i\,\dfrac{z - i}{z + i}$.`,
        explanation: String.raw`La transformation de Cayley $C(z) = \frac{z - i}{z + i}$ est un biholomorphisme de $\mathbb{H}$ sur $\mathbb{D}$, car $|z - i| < |z + i|$ équivaut à $\operatorname{Im} z > 0$, et $C(i) = 0$. Mais $C'(z) = \frac{2i}{(z + i)^2}$ donne $C'(i) = -\frac{i}{2}$, qui n'est pas un réel positif. En multipliant par $i$ : $f = iC$ vérifie $f(i) = 0$ et $f'(i) = \frac{1}{2} > 0$.`,
      },
      {
        statement: String.raw`Le plan fendu $U = \mathbb{C} \setminus \,]-\infty, 0]$ : $f(z) = \dfrac{\sqrt{z} - 1}{\sqrt{z} + 1}$ est la représentation conforme normalisée en $1$.`,
        explanation: String.raw`$U$ est étoilé par rapport à $1$, donc simplement connexe. La détermination principale de la racine carrée est un biholomorphisme de $U$ sur le demi-plan $\{\operatorname{Re} w > 0\}$, et $w \mapsto \frac{w - 1}{w + 1}$ en est un de ce demi-plan sur $\mathbb{D}$ ($|w - 1| < |w + 1|$ équivaut à $\operatorname{Re} w > 0$). Enfin $f(1) = 0$ et $f'(1) = \frac{2}{(1 + 1)^2} \cdot \frac{1}{2} = \frac{1}{4} > 0$.`,
      },
      {
        statement: String.raw`Cas limite : $\mathbb{C}$ n'est pas conformément équivalent à $\mathbb{D}$.`,
        explanation: String.raw`Une fonction holomorphe $f : \mathbb{C} \to \mathbb{D}$ est entière et bornée, donc constante par le théorème de Liouville : elle n'est pas injective. Pourtant $\mathbb{C}$ et $\mathbb{D}$ sont homéomorphes, par $z \mapsto \frac{z}{1 + |z|}$ : l'hypothèse $U \neq \mathbb{C}$ est de nature analytique, pas topologique.`,
      },
      {
        statement: String.raw`Contre-exemple : le disque épointé $\mathbb{D}^* = \mathbb{D} \setminus \{0\}$ n'est pas conformément équivalent à $\mathbb{D}$.`,
        explanation: String.raw`Sur $\mathbb{D}^*$, la fonction $\frac{1}{z}$ n'a pas de primitive, puisque son intégrale sur le cercle de centre $0$ et de rayon $\frac{1}{2}$ vaut $2i\pi \neq 0$. Or cette propriété se transporte : si $f : \mathbb{D}^* \to \mathbb{D}$ était un biholomorphisme, $\big(\frac{1}{f^{-1}}\big) \cdot (f^{-1})'$ aurait une primitive $G$ sur le disque (convexe), et $G \circ f$ serait une primitive de $\frac{1}{z}$ sur $\mathbb{D}^*$. L'hypothèse de simple connexité est indispensable.`,
      },
    ],
  },
};

export const RIEMANN_MAPPING_THEOREM_METHOD: HandwrittenSheet = {
  notion: "riemann-mapping-theorem",
  kind: "method",
  content: {
    goal: String.raw`Décider si un ouvert du plan est conformément équivalent au disque unité, construire explicitement une représentation conforme en composant des applications élémentaires, puis la normaliser et exploiter son unicité.`,
    whenToUse: String.raw`L'énoncé demande un biholomorphisme entre un domaine (demi-disque, secteur, bande, plan fendu, lunule) et $\mathbb{D}$ ou $\mathbb{H}$ ; ou demande si deux ouverts sont conformément équivalents ; ou demande de déterminer toutes les bijections holomorphes entre deux domaines, ou de majorer $|f'(a)|$ pour $f : U \to \mathbb{D}$.`,
    steps: [
      {
        title: "Vérifier les hypothèses",
        detail: String.raw`$U$ doit être ouvert, connexe, simplement connexe (un argument rapide : $U$ est convexe ou étoilé) et distinct de $\mathbb{C}$. Si $U = \mathbb{C}$, conclure par Liouville qu'il n'y a pas d'équivalence avec $\mathbb{D}$ ; si $U$ a un « trou », exhiber une fonction holomorphe sans primitive (comme $\frac{1}{z - b}$ avec $b$ dans le trou).`,
      },
      {
        title: "Redresser le bord par des applications élémentaires",
        detail: String.raw`Le théorème ne donne aucune formule : on compose des biholomorphismes connus. Une **homographie** envoie cercles et droites sur cercles et droites, et un point du bord envoyé à l'infini transforme les cercles qui y passent en droites. Une **puissance** $z \mapsto z^{\pi/\theta}$ ouvre le secteur $\{0 < \arg z < \theta\}$ (avec $0 < \theta \le 2\pi$) sur le demi-plan $\mathbb{H}$. L'**exponentielle** envoie la bande $\{0 < \operatorname{Im} z < \pi\}$ sur $\mathbb{H}$. On termine par la transformation de Cayley $\zeta \mapsto \frac{\zeta - i}{\zeta + i}$ de $\mathbb{H}$ sur $\mathbb{D}$.`,
      },
      {
        title: "Justifier chaque étape",
        detail: String.raw`Pour chaque application, vérifier qu'elle est holomorphe et **injective** sur le domaine où on l'utilise, et déterminer son image exacte : par un calcul direct (partie réelle, partie imaginaire, module), ou en coordonnées polaires pour une puissance. Une composée de biholomorphismes est un biholomorphisme.`,
      },
      {
        title: "Normaliser",
        detail: String.raw`Si $f_0 : U \to \mathbb{D}$ est un biholomorphisme et $a \in U$, poser $c = f_0(a)$ et $f_1 = \varphi_c \circ f_0$ avec $\varphi_c(z) = \frac{z - c}{1 - \overline{c} z}$ : alors $f_1(a) = 0$. Puis écrire $f_1'(a) = \rho e^{i\alpha}$ avec $\rho > 0$ : la fonction $f = e^{-i\alpha} f_1$ vérifie $f(a) = 0$ et $f'(a) = \rho > 0$.`,
      },
      {
        title: "Exploiter l'unicité",
        detail: String.raw`Tout autre biholomorphisme de $U$ sur $\mathbb{D}$ s'écrit $\sigma \circ f$ avec $\sigma$ automorphisme du disque ; ceux qui envoient $a$ sur $0$ sont les $e^{i\theta} f$. Pour une fonction holomorphe quelconque $g : U \to \mathbb{D}$ avec $g(a) = 0$, appliquer le lemme de Schwarz à $g \circ f^{-1}$ donne $|g'(a)| \le f'(a)$.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier l'hypothèse $U \neq \mathbb{C}$, ou croire que « homéomorphe au disque » suffit.`,
        counterexample: String.raw`$\mathbb{C}$ est homéomorphe à $\mathbb{D}$, mais toute fonction holomorphe $\mathbb{C} \to \mathbb{D}$ est constante (Liouville).`,
      },
      {
        statement: "Appliquer le théorème à un ouvert qui n'est pas simplement connexe.",
        counterexample: String.raw`La couronne $\{1 < |z| < 2\}$ est connexe et distincte de $\mathbb{C}$, mais $\frac{1}{z}$ n'y a pas de primitive (son intégrale sur le cercle $|z| = \frac{3}{2}$ vaut $2i\pi$) : elle n'est pas conformément équivalente à $\mathbb{D}$.`,
      },
      {
        statement: "Utiliser une puissance sur un domaine où elle n'est pas injective.",
        counterexample: String.raw`$z \mapsto z^3$ n'est pas injective sur le demi-plan $\{\operatorname{Re} z > 0\}$ : $e^{i\pi/3}$ et $e^{-i\pi/3}$ ont le même cube $-1$. Sur un secteur d'ouverture $\theta$, la puissance $z \mapsto z^{\alpha}$ ($\alpha > 0$) n'est injective que si $\alpha \theta \le 2\pi$ : ici $\alpha \theta = 3\pi$.`,
      },
      {
        statement: String.raw`Invoquer l'unicité avec la seule condition $f(a) = 0$.`,
        counterexample: String.raw`Sur $U = \mathbb{D}$ avec $a = 0$, $z \mapsto z$ et $z \mapsto -z$ sont deux biholomorphismes distincts qui fixent $0$. C'est la condition $f'(a) > 0$ qui élimine les rotations.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $U = \{z \in \mathbb{C} : |z| < 1,\ \operatorname{Im} z > 0\}$ le demi-disque supérieur.

1. Construire un biholomorphisme $f$ de $U$ sur $\mathbb{D}$.
2. Déterminer le point $a \in U$ tel que $f(a) = 0$ et calculer $f'(a)$.
3. En déduire tous les biholomorphismes de $U$ sur $\mathbb{D}$ qui envoient $a$ sur $0$.`,
      solution: String.raw`$U$ est convexe (intersection d'un disque et d'un demi-plan), donc simplement connexe, et $U \neq \mathbb{C}$ : le théorème de Riemann assure qu'un tel $f$ existe. On le construit en trois étapes.

**1. Construction.** *Envoyer le coin $1$ à l'infini.* Soit $h(z) = \frac{1 + z}{1 - z}$, bijection de $\mathbb{C} \setminus \{1\}$ sur $\mathbb{C} \setminus \{-1\}$, de réciproque $w \mapsto \frac{w - 1}{w + 1}$. En multipliant par $\overline{1 - z}$ :
$$h(z) = \frac{(1 + z)(1 - \overline{z})}{|1 - z|^2} = \frac{1 - |z|^2 + 2i \operatorname{Im} z}{|1 - z|^2}.$$
Donc $\operatorname{Re} h(z) > 0$ équivaut à $|z| < 1$ et $\operatorname{Im} h(z) > 0$ équivaut à $\operatorname{Im} z > 0$ : $h$ est un biholomorphisme de $U$ sur le quart de plan $Q = \{w : \operatorname{Re} w > 0,\ \operatorname{Im} w > 0\}$.

*Ouvrir l'angle.* $Q$ est le secteur $\{r e^{it} : r > 0,\ 0 < t < \frac{\pi}{2}\}$, et $s(w) = w^2$ envoie $r e^{it}$ sur $r^2 e^{2it}$ : c'est une bijection holomorphe de $Q$ sur $\mathbb{H} = \{r e^{it} : r > 0,\ 0 < t < \pi\}$.

*Passer au disque.* $C(\zeta) = \frac{\zeta - i}{\zeta + i}$ est un biholomorphisme de $\mathbb{H}$ sur $\mathbb{D}$.

Ainsi $f = C \circ s \circ h$ est un biholomorphisme de $U$ sur $\mathbb{D}$ :
$$f(z) = \frac{(1 + z)^2 - i(1 - z)^2}{(1 + z)^2 + i(1 - z)^2}.$$

**2. Le point $a$ et $f'(a)$.** $f(a) = 0$ équivaut à $h(a)^2 = i$ avec $h(a) \in Q$, soit $h(a) = e^{i\pi/4}$. Donc
$$a = \frac{e^{i\pi/4} - 1}{e^{i\pi/4} + 1} = \frac{e^{i\pi/8} - e^{-i\pi/8}}{e^{i\pi/8} + e^{-i\pi/8}} = i \tan\frac{\pi}{8} = i(\sqrt{2} - 1).$$

On dérive la composée : $f'(a) = C'(i) \cdot s'(e^{i\pi/4}) \cdot h'(a)$.

- $C'(\zeta) = \frac{2i}{(\zeta + i)^2}$, donc $C'(i) = \frac{2i}{(2i)^2} = -\frac{i}{2}$.
- $s'(w) = 2w$, donc $s'(e^{i\pi/4}) = 2 e^{i\pi/4}$.
- $h'(z) = \frac{2}{(1 - z)^2}$, et $(1 - a)^2 = 1 - (\sqrt{2} - 1)^2 - 2i(\sqrt{2} - 1) = 2(\sqrt{2} - 1)(1 - i)$, donc
$$h'(a) = \frac{1}{(\sqrt{2} - 1)(1 - i)} = \frac{(\sqrt{2} + 1)(1 + i)}{2} = \frac{2 + \sqrt{2}}{2}\, e^{i\pi/4},$$
car $1 + i = \sqrt{2}\, e^{i\pi/4}$.

En multipliant :
$$f'(a) = -\frac{i}{2} \cdot 2 e^{i\pi/4} \cdot \frac{2 + \sqrt{2}}{2}\, e^{i\pi/4} = -i \cdot e^{i\pi/2} \cdot \frac{2 + \sqrt{2}}{2} = 1 + \frac{\sqrt{2}}{2}.$$

**3. Conclusion.** On a $f(a) = 0$ et $f'(a) = 1 + \frac{\sqrt{2}}{2} > 0$ : $f$ est la représentation conforme de $U$ normalisée en $a = i(\sqrt{2} - 1)$. Si $g : U \to \mathbb{D}$ est un biholomorphisme avec $g(a) = 0$, alors $g \circ f^{-1}$ est un automorphisme de $\mathbb{D}$ qui fixe $0$, donc une rotation par le lemme de Schwarz. Les biholomorphismes cherchés sont exactement les $e^{i\theta} f$, $\theta \in \mathbb{R}$, et $f$ est le seul dont la dérivée en $a$ est un réel strictement positif.`,
    },
  },
};

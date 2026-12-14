import type { HandwrittenSheet } from "./define.ts";

export const SCHWARZ_LEMMA_COURSE: HandwrittenSheet = {
  notion: "schwarz-lemma",
  kind: "course",
  content: {
    intro: String.raw`Le lemme de Schwarz dit qu'une fonction holomorphe du disque unité dans lui-même qui fixe l'origine contracte les modules, et que les seuls cas d'égalité sont les rotations. C'est un résultat de rigidité : il donne des majorations fines, décrit les automorphismes du disque et s'étend en le lemme de Schwarz-Pick.`,
    definitions: [
      {
        term: "Disque unité, automorphisme",
        statement: String.raw`On note $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$ le **disque unité** ouvert. Un **automorphisme** de $\mathbb{D}$ est une bijection holomorphe $f : \mathbb{D} \to \mathbb{D}$ (sa réciproque est alors holomorphe). Ils forment un groupe pour la composition, noté $\mathrm{Aut}(\mathbb{D})$.`,
      },
      {
        term: "Facteur de Blaschke",
        statement: String.raw`Pour $a \in \mathbb{D}$, on pose
$$\varphi_a(z) = \frac{z - a}{1 - \overline{a}\, z}, \qquad z \in \mathbb{D}.$$

L'identité $1 - |\varphi_a(z)|^2 = \dfrac{(1 - |a|^2)(1 - |z|^2)}{|1 - \overline{a} z|^2}$ montre que $\varphi_a(\mathbb{D}) \subset \mathbb{D}$. De plus $\varphi_a(a) = 0$ et $\varphi_{-a} \circ \varphi_a = \mathrm{id}$ : $\varphi_a$ est un automorphisme de $\mathbb{D}$, de réciproque $\varphi_{-a}$. Enfin
$$\varphi_a'(z) = \frac{1 - |a|^2}{(1 - \overline{a} z)^2}, \qquad \varphi_a'(0) = 1 - |a|^2, \qquad \varphi_a'(a) = \frac{1}{1 - |a|^2}.$$`,
      },
      {
        term: "Distance pseudo-hyperbolique",
        statement: String.raw`Pour $z, w \in \mathbb{D}$, on pose
$$\rho(z, w) = |\varphi_w(z)| = \left| \frac{z - w}{1 - \overline{w}\, z} \right| \in [0, 1[.$$
On a $\rho(z, w) = \rho(w, z)$, et $\rho(z, 0) = |z|$.`,
      },
    ],
    theorems: [
      {
        name: "Lemme de Schwarz",
        statement: String.raw`Soit $f : \mathbb{D} \to \mathbb{D}$ holomorphe telle que $f(0) = 0$. Alors :

- pour tout $z \in \mathbb{D}$, $|f(z)| \le |z|$ ;
- $|f'(0)| \le 1$.

De plus, si $|f(z_0)| = |z_0|$ pour un $z_0 \in \mathbb{D} \setminus \{0\}$, ou si $|f'(0)| = 1$, alors $f$ est une rotation : il existe $\lambda \in \mathbb{C}$, $|\lambda| = 1$, tel que $f(z) = \lambda z$ pour tout $z \in \mathbb{D}$.`,
        proofIdea: String.raw`Comme $f(0) = 0$, la fonction $g(z) = f(z)/z$, prolongée par $g(0) = f'(0)$, est holomorphe sur $\mathbb{D}$ (singularité effaçable). Pour $0 < r < 1$, on a $|g| \le 1/r$ sur le cercle $|z| = r$, donc sur le disque $|z| \le r$ par le principe du maximum. En faisant tendre $r$ vers $1$ à $z$ fixé, $|g(z)| \le 1$ : ce sont les deux inégalités. S'il y a égalité, $|g|$ atteint son maximum $1$ en un point de $\mathbb{D}$, donc $g$ est constante, de module $1$.`,
      },
      {
        name: "Variante : zéro d'ordre supérieur",
        statement: String.raw`Soit $n \ge 1$ et $f : \mathbb{D} \to \mathbb{D}$ holomorphe telle que $f(0) = f'(0) = \dots = f^{(n-1)}(0) = 0$. Alors $|f(z)| \le |z|^n$ pour tout $z \in \mathbb{D}$ et $|f^{(n)}(0)| \le n!$. S'il y a égalité dans la première inégalité en un point $z_0 \neq 0$, ou dans la seconde, alors $f(z) = \lambda z^n$ avec $|\lambda| = 1$.`,
        proofIdea: String.raw`Même preuve avec $g(z) = f(z)/z^n$, holomorphe sur $\mathbb{D}$ puisque $0$ est un zéro d'ordre au moins $n$, avec $g(0) = f^{(n)}(0)/n!$ : sur $|z| = r$, $|g| \le r^{-n}$, puis principe du maximum et $r \to 1$.`,
      },
      {
        name: "Automorphismes du disque",
        statement: String.raw`Les automorphismes de $\mathbb{D}$ sont exactement les applications
$$z \mapsto \lambda\, \varphi_a(z) = \lambda\, \frac{z - a}{1 - \overline{a}\, z}, \qquad a \in \mathbb{D},\ |\lambda| = 1.$$
En particulier, les automorphismes de $\mathbb{D}$ qui fixent $0$ sont les rotations.`,
        proofIdea: String.raw`Soit $f \in \mathrm{Aut}(\mathbb{D})$ et $a = f^{-1}(0)$. Alors $g = f \circ \varphi_a^{-1}$ est un automorphisme qui fixe $0$. Le lemme de Schwarz appliqué à $g$ et à $g^{-1}$ donne $|g'(0)| \le 1$ et $|(g^{-1})'(0)| = 1/|g'(0)| \le 1$, donc $|g'(0)| = 1$ : $g$ est une rotation $z \mapsto \lambda z$, et $f = \lambda \varphi_a$.`,
      },
      {
        name: "Lemme de Schwarz-Pick",
        statement: String.raw`Soit $f : \mathbb{D} \to \mathbb{D}$ holomorphe (sans hypothèse sur $f(0)$). Alors, pour tous $z, w \in \mathbb{D}$,
$$\left| \frac{f(z) - f(w)}{1 - \overline{f(w)}\, f(z)} \right| \le \left| \frac{z - w}{1 - \overline{w}\, z} \right|, \qquad |f'(z)| \le \frac{1 - |f(z)|^2}{1 - |z|^2}.$$
Autrement dit $\rho(f(z), f(w)) \le \rho(z, w)$. S'il y a égalité dans la première inégalité pour un couple $z \neq w$, ou dans la seconde en un point, alors $f$ est un automorphisme de $\mathbb{D}$ ; réciproquement, un automorphisme réalise l'égalité partout.`,
        proofIdea: String.raw`On fixe $w$ et on se ramène à l'origine : $g = \varphi_{f(w)} \circ f \circ \varphi_{-w}$ envoie $\mathbb{D}$ dans $\mathbb{D}$ et $g(0) = \varphi_{f(w)}(f(w)) = 0$. Le lemme de Schwarz donne $|g(\zeta)| \le |\zeta|$ ; avec $\zeta = \varphi_w(z)$ c'est la première inégalité. La seconde est $|g'(0)| \le 1$, car $g'(0) = \varphi_{f(w)}'(f(w))\, f'(w)\, \varphi_{-w}'(0) = f'(w)\, \dfrac{1 - |w|^2}{1 - |f(w)|^2}$. En cas d'égalité, $g$ est une rotation, donc $f = \varphi_{f(w)}^{-1} \circ g \circ \varphi_w$ est un automorphisme.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$f(z) = z^2$ : l'inégalité est stricte.`,
        explanation: String.raw`$f$ envoie $\mathbb{D}$ dans $\mathbb{D}$ et $f(0) = 0$. On a $|f(z)| = |z|^2 < |z|$ pour tout $z \in \mathbb{D} \setminus \{0\}$ et $f'(0) = 0$ : aucune égalité, ce qui est cohérent puisque $f$ n'est pas une rotation. La variante d'ordre $2$ est, elle, une égalité partout.`,
      },
      {
        statement: String.raw`Les deux hypothèses sont indispensables.`,
        explanation: String.raw`Sans $f(0) = 0$ : la fonction constante $f = \frac{1}{2}$ envoie $\mathbb{D}$ dans $\mathbb{D}$, mais $|f(0)| = \frac{1}{2} > 0$. Sans $f(\mathbb{D}) \subset \mathbb{D}$ : $f(z) = 2z$ vérifie $f(0) = 0$ mais $|f(z)| = 2|z| > |z|$ pour $z \neq 0$ et $f'(0) = 2$.`,
      },
      {
        statement: String.raw`Changement d'échelle : si $f : D(0, R) \to \mathbb{C}$ est holomorphe, $|f| < M$ et $f(0) = 0$, alors $|f(z)| \le \dfrac{M}{R}\, |z|$ sur $D(0, R)$.`,
        explanation: String.raw`La fonction $h(\zeta) = \frac{1}{M} f(R\zeta)$ est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$ et $h(0) = 0$, donc $|h(\zeta)| \le |\zeta|$. Avec $\zeta = z/R$ : $|f(z)| \le M |z| / R$. De même $|f'(0)| \le M/R$.`,
      },
      {
        statement: String.raw`Une fonction holomorphe $f : \mathbb{D} \to \mathbb{D}$ qui a deux points fixes distincts est l'identité.`,
        explanation: String.raw`Soient $a \neq b$ deux points fixes. La fonction $g = \varphi_a \circ f \circ \varphi_a^{-1}$ envoie $\mathbb{D}$ dans $\mathbb{D}$, fixe $0$ et fixe $c = \varphi_a(b) \neq 0$. Donc $|g(c)| = |c|$ avec $c \neq 0$ : par le cas d'égalité, $g(z) = \lambda z$, et $\lambda c = c$ impose $\lambda = 1$. Ainsi $g = \mathrm{id}$, puis $f = \mathrm{id}$.`,
      },
    ],
  },
};

export const SCHWARZ_LEMMA_METHOD: HandwrittenSheet = {
  notion: "schwarz-lemma",
  kind: "method",
  content: {
    goal: String.raw`Majorer une fonction holomorphe bornée (ou sa dérivée) en un point à partir de la donnée d'une de ses valeurs, et identifier la fonction quand la majoration est une égalité.`,
    whenToUse: String.raw`Une fonction holomorphe envoie un disque dans un disque (elle est bornée par une constante connue) et l'on connaît une valeur, en général un zéro ; on demande une inégalité optimale sur $|f(z)|$ ou $|f'(z)|$, ou bien de déterminer toutes les fonctions qui réalisent un cas extrême.`,
    steps: [
      {
        title: "Se ramener au disque unité",
        detail: String.raw`Si $f : D(z_0, R) \to D(w_0, M)$, composer par des applications affines : $h(\zeta) = \frac{1}{M}\big(f(z_0 + R\zeta) - w_0\big)$ est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$. Vérifier que l'image est bien dans le disque **ouvert**, ou invoquer le principe du maximum : si $|h| \le 1$ et $h$ n'est pas constante, alors $|h| < 1$.`,
      },
      {
        title: "Ramener le point connu à l'origine",
        detail: String.raw`Si l'on connaît $f(a) = b$ avec $a, b \in \mathbb{D}$, poser $g = \varphi_b \circ f \circ \varphi_{-a}$, où $\varphi_c(z) = \dfrac{z - c}{1 - \overline{c} z}$. Alors $g : \mathbb{D} \to \mathbb{D}$ est holomorphe et $g(0) = \varphi_b(f(a)) = 0$. Si $b = 0$, il suffit de $g = f \circ \varphi_{-a}$ ; si $a = 0$, de $g = \varphi_b \circ f$.`,
      },
      {
        title: "Appliquer le lemme de Schwarz",
        detail: String.raw`On obtient $|g(\zeta)| \le |\zeta|$ et $|g'(0)| \le 1$. Si $g$ s'annule à l'ordre au moins $n$ en $0$, utiliser la version plus forte $|g(\zeta)| \le |\zeta|^n$.`,
      },
      {
        title: "Revenir à la fonction de départ",
        detail: String.raw`Remplacer $\zeta$ par $\varphi_a(z)$ pour obtenir une inégalité sur $f$, et calculer $g'(0)$ par la règle de dérivation des composées, avec $\varphi_c'(0) = 1 - |c|^2$ et $\varphi_c'(c) = \dfrac{1}{1 - |c|^2}$.`,
      },
      {
        title: "Traiter le cas d'égalité",
        detail: String.raw`Une égalité en un point $\zeta_0 \neq 0$, ou $|g'(0)| = 1$, donne $g(\zeta) = \lambda \zeta$ avec $|\lambda| = 1$ : en déduire la forme de $f$, puis déterminer $\lambda$ avec les données restantes. Ne pas oublier la réciproque : vérifier que les fonctions trouvées conviennent.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Appliquer le lemme sans avoir $f(0) = 0$.`,
        counterexample: String.raw`$f(z) = \dfrac{z + \frac{1}{2}}{1 + \frac{z}{2}} = \varphi_{-1/2}(z)$ est un automorphisme de $\mathbb{D}$, et pourtant $|f(0)| = \frac{1}{2} > 0$. Pour une telle fonction, c'est Schwarz-Pick qui donne la bonne borne : $|f'(0)| \le 1 - |f(0)|^2$.`,
      },
      {
        statement: String.raw`Conclure que $f$ est une rotation à partir d'une égalité $|f(z_0)| = |z_0|$ en $z_0 = 0$, ou sur le cercle unité.`,
        counterexample: String.raw`$f(z) = z^2$ vérifie $|f(0)| = |0|$, et son prolongement au disque fermé vérifie $|f(z)| = |z|$ sur tout le cercle $|z| = 1$ ; ce n'est pas une rotation. Le cas d'égalité exige un point de $\mathbb{D} \setminus \{0\}$, ou $|f'(0)| = 1$.`,
      },
      {
        statement: String.raw`Oublier la conjugaison dans le facteur de Blaschke.`,
        counterexample: String.raw`Avec $a = \frac{i}{2}$, la fonction $z \mapsto \dfrac{z - a}{1 - a z}$ (sans conjugué) n'envoie pas $\mathbb{D}$ dans $\mathbb{D}$ : en $z = -\frac{i}{2}$, le numérateur vaut $-i$ et le dénominateur $1 - \frac{1}{4} = \frac{3}{4}$, d'où un module $\frac{4}{3} > 1$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f : \mathbb{D} \to \mathbb{D}$ holomorphe telle que $f\big(\frac{1}{2}\big) = 0$.

1. Montrer que $|f(z)| \le \left| \dfrac{2z - 1}{2 - z} \right|$ pour tout $z \in \mathbb{D}$.
2. En déduire $|f(0)| \le \frac{1}{2}$, et montrer que $\big|f'\big(\frac{1}{2}\big)\big| \le \frac{4}{3}$.
3. Déterminer toutes les fonctions $f$ de ce type telles que $f(0) = \frac{1}{2}$.`,
      solution: String.raw`**1.** Posons $\varphi = \varphi_{1/2}$ :
$$\varphi(z) = \frac{z - \frac{1}{2}}{1 - \frac{z}{2}} = \frac{2z - 1}{2 - z}.$$
C'est un automorphisme de $\mathbb{D}$, de réciproque $\varphi_{-1/2}$, et $\varphi\big(\frac{1}{2}\big) = 0$. La fonction $g = f \circ \varphi^{-1}$ est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$ et $g(0) = f\big(\frac{1}{2}\big) = 0$. Par le lemme de Schwarz, $|g(\zeta)| \le |\zeta|$ pour tout $\zeta \in \mathbb{D}$. Pour $z \in \mathbb{D}$, on prend $\zeta = \varphi(z)$ : comme $f = g \circ \varphi$,
$$|f(z)| = |g(\varphi(z))| \le |\varphi(z)| = \left| \frac{2z - 1}{2 - z} \right|.$$

**2.** En $z = 0$ : $|f(0)| \le |\varphi(0)| = \frac{1}{2}$. Pour la dérivée, $f = g \circ \varphi$ donne
$$f'\big(\tfrac{1}{2}\big) = g'\big(\varphi\big(\tfrac{1}{2}\big)\big)\, \varphi'\big(\tfrac{1}{2}\big) = g'(0)\, \varphi'\big(\tfrac{1}{2}\big).$$
Or $\varphi'(z) = \dfrac{2(2 - z) + (2z - 1)}{(2 - z)^2} = \dfrac{3}{(2 - z)^2}$, donc $\varphi'\big(\frac{1}{2}\big) = \dfrac{3}{9/4} = \dfrac{4}{3}$ (on retrouve $\frac{1}{1 - |a|^2}$ avec $a = \frac{1}{2}$). Comme $|g'(0)| \le 1$ par le lemme de Schwarz, $\big|f'\big(\frac{1}{2}\big)\big| \le \frac{4}{3}$.

**3.** Supposons $f(0) = \frac{1}{2}$. Posons $\zeta_0 = \varphi(0) = -\frac{1}{2} \neq 0$. Alors $|g(\zeta_0)| = |f(0)| = \frac{1}{2} = |\zeta_0|$ : c'est le cas d'égalité du lemme de Schwarz en un point non nul de $\mathbb{D}$. Il existe donc $\lambda$ de module $1$ tel que $g(\zeta) = \lambda \zeta$, c'est-à-dire $f = \lambda \varphi$. La condition $f(0) = \frac{1}{2}$ s'écrit $-\frac{\lambda}{2} = \frac{1}{2}$, soit $\lambda = -1$ :
$$f(z) = -\varphi(z) = \frac{1 - 2z}{2 - z}.$$

Réciproquement, cette fonction convient : $-\varphi$ est un automorphisme de $\mathbb{D}$, donc elle est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$, avec $f\big(\frac{1}{2}\big) = 0$ et $f(0) = \frac{1}{2}$. C'est l'unique solution.`,
    },
  },
};

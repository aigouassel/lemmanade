import type { HandwrittenSheet } from "./define.ts";

export const CONFORMAL_MAPS_COURSE: HandwrittenSheet = {
  notion: "conformal-maps",
  kind: "course",
  content: {
    intro: String.raw`Une application holomorphe de dérivée non nulle conserve les angles orientés : elle est conforme. Les bijections holomorphes (biholomorphismes) permettent de transporter un problème d'un ouvert sur un autre plus simple, et le lemme de Schwarz décrit complètement celles du disque unité $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$ sur lui-même.`,
    definitions: [
      {
        term: "Application conforme",
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{C}$. Une application holomorphe $f : U \to \mathbb{C}$ est **conforme en $z_0 \in U$** si $f'(z_0) \neq 0$, et **conforme sur $U$** si $f'$ ne s'annule pas sur $U$. Attention : certains auteurs réservent le mot « conforme » aux applications holomorphes injectives ; on parle ici de biholomorphisme dans ce cas.`,
      },
      {
        term: "Biholomorphisme, automorphisme",
        statement: String.raw`Soit $U$, $V$ deux ouverts de $\mathbb{C}$. Un **biholomorphisme** de $U$ sur $V$ est une bijection holomorphe $f : U \to V$ dont la réciproque est holomorphe ; on dit alors que $U$ et $V$ sont **conformément équivalents**. Un **automorphisme** de $U$ est un biholomorphisme de $U$ sur lui-même ; les automorphismes de $U$ forment un groupe pour la composition, noté $\mathrm{Aut}(U)$.`,
      },
      {
        term: "Facteur de Blaschke",
        statement: String.raw`Pour $a \in \mathbb{D}$, on pose
$$\varphi_a(z) = \frac{z - a}{1 - \overline{a} z}.$$
C'est une homographie, holomorphe sur $\mathbb{C} \setminus \{1/\overline{a}\}$ (sur $\mathbb{C}$ si $a = 0$), donc sur un voisinage du disque fermé $\overline{\mathbb{D}}$ puisque $|1/\overline{a}| > 1$. On a $\varphi_a(a) = 0$, $\varphi_a(0) = -a$ et
$$\varphi_a'(z) = \frac{1 - |a|^2}{(1 - \overline{a} z)^2}, \qquad \varphi_a'(0) = 1 - |a|^2, \qquad \varphi_a'(a) = \frac{1}{1 - |a|^2}.$$`,
      },
    ],
    theorems: [
      {
        name: "Conservation des angles",
        statement: String.raw`Soit $f$ holomorphe au voisinage de $z_0$ avec $f'(z_0) \neq 0$, et $\gamma_1$, $\gamma_2$ deux courbes de classe $C^1$ telles que $\gamma_1(0) = \gamma_2(0) = z_0$, de vecteurs tangents $\gamma_1'(0)$ et $\gamma_2'(0)$ non nuls. Alors les courbes images $f \circ \gamma_1$ et $f \circ \gamma_2$ ont en $f(z_0)$ des vecteurs tangents non nuls, et l'angle orienté de $(f \circ \gamma_1)'(0)$ à $(f \circ \gamma_2)'(0)$ est égal à l'angle orienté de $\gamma_1'(0)$ à $\gamma_2'(0)$.`,
        proofIdea: String.raw`Par dérivation des fonctions composées, $(f \circ \gamma_j)'(0) = f'(z_0)\, \gamma_j'(0)$. Les deux vecteurs tangents sont donc multipliés par le même nombre complexe non nul $f'(z_0)$, et le quotient $\frac{(f \circ \gamma_2)'(0)}{(f \circ \gamma_1)'(0)} = \frac{\gamma_2'(0)}{\gamma_1'(0)}$ est inchangé : son argument est l'angle orienté. Géométriquement, la différentielle $h \mapsto f'(z_0) h$ est une similitude directe.`,
      },
      {
        name: "Une application holomorphe injective est un biholomorphisme sur son image",
        statement: String.raw`Soit $U$ un ouvert de $\mathbb{C}$ et $f : U \to \mathbb{C}$ holomorphe et injective. Alors $f'$ ne s'annule pas sur $U$, $f(U)$ est ouvert et $f^{-1} : f(U) \to U$ est holomorphe, avec $(f^{-1})'(f(z)) = \frac{1}{f'(z)}$.`,
        proofIdea: String.raw`$f$ n'est constante sur aucune composante connexe de $U$. Si $f'(z_0) = 0$, alors $f - f(z_0)$ a en $z_0$ un zéro d'ordre $m \ge 2$, et la forme locale des applications holomorphes (celle qui démontre le théorème de l'application ouverte) montre que toute valeur $w \neq f(z_0)$ assez proche de $f(z_0)$ est prise en $m$ points distincts proches de $z_0$ : $f$ ne serait pas injective. Par l'application ouverte, $f(U)$ est ouvert et $f$ est ouverte, donc $f^{-1}$ est continue ; le taux d'accroissement de $f^{-1}$ en $f(z)$ est l'inverse de celui de $f$ en $z$, qui tend vers $f'(z) \neq 0$.`,
      },
      {
        name: "Les facteurs de Blaschke sont des automorphismes du disque",
        statement: String.raw`Pour $a \in \mathbb{D}$ et $z \in \mathbb{C}$ avec $\overline{a} z \neq 1$,
$$1 - |\varphi_a(z)|^2 = \frac{(1 - |a|^2)(1 - |z|^2)}{|1 - \overline{a} z|^2}.$$
En particulier $|\varphi_a(z)| < 1$ si $|z| < 1$ et $|\varphi_a(z)| = 1$ si $|z| = 1$. De plus $\varphi_a$ est un automorphisme de $\mathbb{D}$, de réciproque $\varphi_{-a}$.`,
        proofIdea: String.raw`On développe : $|1 - \overline{a} z|^2 - |z - a|^2 = 1 + |a|^2 |z|^2 - |z|^2 - |a|^2 = (1 - |a|^2)(1 - |z|^2)$, les termes $2\,\mathrm{Re}(\overline{a} z)$ se simplifiant. Donc $\varphi_a(\mathbb{D}) \subset \mathbb{D}$, et de même $\varphi_{-a}(\mathbb{D}) \subset \mathbb{D}$. Enfin, résoudre $w = \frac{z - a}{1 - \overline{a} z}$ donne $z = \frac{w + a}{1 + \overline{a} w} = \varphi_{-a}(w)$ : $\varphi_a \circ \varphi_{-a} = \varphi_{-a} \circ \varphi_a = \mathrm{id}_{\mathbb{D}}$.`,
      },
      {
        name: "Automorphismes du disque",
        statement: String.raw`Les automorphismes de $\mathbb{D}$ sont exactement les applications
$$z \mapsto e^{i\theta} \varphi_a(z) = e^{i\theta}\, \frac{z - a}{1 - \overline{a} z}, \qquad a \in \mathbb{D},\ \theta \in \mathbb{R}.$$
Le point $a$ et le nombre $e^{i\theta}$ sont déterminés par $f$ : $a = f^{-1}(0)$ et $e^{i\theta} = (1 - |a|^2) f'(a)$. En particulier, les automorphismes de $\mathbb{D}$ qui fixent $0$ sont les rotations $z \mapsto e^{i\theta} z$, et $\mathrm{Aut}(\mathbb{D})$ agit transitivement sur $\mathbb{D}$.`,
        proofIdea: String.raw`Ces applications sont des automorphismes (composée de $\varphi_a$ et d'une rotation). Réciproquement, soit $f \in \mathrm{Aut}(\mathbb{D})$ et $a = f^{-1}(0)$. Alors $g = f \circ \varphi_{-a}$ est un automorphisme de $\mathbb{D}$ qui fixe $0$. Le lemme de Schwarz appliqué à $g$ et à $g^{-1}$ donne $|g'(0)| \le 1$ et $|(g^{-1})'(0)| = \frac{1}{|g'(0)|} \le 1$, donc $|g'(0)| = 1$ : par le cas d'égalité, $g$ est une rotation $z \mapsto e^{i\theta} z$, et $f = g \circ \varphi_a = e^{i\theta} \varphi_a$.`,
      },
      {
        name: "Lemme de Schwarz-Pick",
        statement: String.raw`Soit $f : \mathbb{D} \to \mathbb{D}$ holomorphe. Pour tous $z, w \in \mathbb{D}$,
$$\left| \frac{f(z) - f(w)}{1 - \overline{f(w)}\, f(z)} \right| \le \left| \frac{z - w}{1 - \overline{w} z} \right| \qquad \text{et} \qquad |f'(w)| \le \frac{1 - |f(w)|^2}{1 - |w|^2}.$$
S'il y a égalité dans la première inégalité pour un couple $z \neq w$, ou dans la seconde en un point $w$, alors $f$ est un automorphisme de $\mathbb{D}$ ; réciproquement, pour un automorphisme, il y a égalité partout.`,
        proofIdea: String.raw`On se ramène au lemme de Schwarz en recentrant à la source et au but : $g = \varphi_{f(w)} \circ f \circ \varphi_{-w}$ est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$ et $g(0) = \varphi_{f(w)}(f(w)) = 0$. Donc $|g(\zeta)| \le |\zeta|$, ce qui donne la première inégalité avec $\zeta = \varphi_w(z)$, et $|g'(0)| \le 1$, où $g'(0) = \varphi_{f(w)}'(f(w))\, f'(w)\, \varphi_{-w}'(0) = \frac{1 - |w|^2}{1 - |f(w)|^2}\, f'(w)$. En cas d'égalité, $g$ est une rotation, donc $f = \varphi_{-f(w)} \circ g \circ \varphi_w$ est un automorphisme.`,
      },
    ],
    examples: [
      {
        statement: String.raw`La transformation de Cayley $C(z) = \frac{z - i}{z + i}$ est un biholomorphisme du demi-plan $\mathbb{H} = \{z : \mathrm{Im}\, z > 0\}$ sur $\mathbb{D}$.`,
        explanation: String.raw`Pour $z \neq -i$, $|z + i|^2 - |z - i|^2 = 4\, \mathrm{Im}\, z$, donc $|C(z)| < 1$ si et seulement si $\mathrm{Im}\, z > 0$. Résoudre $w = \frac{z - i}{z + i}$ donne $z = i\, \frac{1 + w}{1 - w}$, holomorphe sur $\mathbb{D}$ : c'est la réciproque. Le demi-plan et le disque sont conformément équivalents, et $\mathrm{Aut}(\mathbb{H}) = \{C^{-1} \circ g \circ C : g \in \mathrm{Aut}(\mathbb{D})\}$.`,
      },
      {
        statement: String.raw`$\exp$ est un biholomorphisme de la bande $B = \{z : |\mathrm{Im}\, z| < \frac{\pi}{2}\}$ sur le demi-plan $\{w : \mathrm{Re}\, w > 0\}$.`,
        explanation: String.raw`$e^{x + iy}$ a pour module $e^x$, qui décrit $]0, +\infty[$, et pour argument $y \in \left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ : l'image est le demi-plan droit. L'injectivité vient de ce que deux points de $B$ de même image diffèrent d'un multiple entier de $2i\pi$, alors que la bande est de hauteur $\pi < 2\pi$.`,
      },
      {
        statement: String.raw`Cas limite : $z \mapsto z^2$ est conforme sur $\mathbb{C}^*$ sans y être injective, et double les angles en $0$.`,
        explanation: String.raw`Sa dérivée $2z$ ne s'annule pas sur $\mathbb{C}^*$, mais $z$ et $-z$ ont la même image : « conforme » (propriété locale) n'entraîne pas « injective » (propriété globale). En $0$, où la dérivée s'annule, les demi-droites $\mathbb{R}_+$ et $i\, \mathbb{R}_+$, qui font un angle $\frac{\pi}{2}$, sont envoyées sur $\mathbb{R}_+$ et $\mathbb{R}_-$, qui font un angle $\pi$. En revanche $z \mapsto z^2$ est un biholomorphisme du quart de plan $\{\mathrm{Re}\, z > 0,\ \mathrm{Im}\, z > 0\}$ sur $\mathbb{H}$.`,
      },
      {
        statement: String.raw`Contre-exemple : $\mathbb{C}$ et $\mathbb{D}$ sont homéomorphes mais pas conformément équivalents.`,
        explanation: String.raw`$z \mapsto \frac{z}{1 + |z|}$ est un homéomorphisme de $\mathbb{C}$ sur $\mathbb{D}$. Mais une application holomorphe $f : \mathbb{C} \to \mathbb{D}$ est entière et bornée, donc constante par le théorème de Liouville : elle n'est pas injective. L'équivalence conforme est beaucoup plus rigide que l'homéomorphie ; le théorème de représentation conforme de Riemann précise quels ouverts sont conformément équivalents à $\mathbb{D}$.`,
      },
    ],
  },
};

export const CONFORMAL_MAPS_METHOD: HandwrittenSheet = {
  notion: "conformal-maps",
  kind: "method",
  content: {
    goal: String.raw`Obtenir des inégalités optimales, avec leurs cas d'égalité, pour une fonction holomorphe du disque (ou d'un demi-plan) dans lui-même, en se ramenant au lemme de Schwarz à l'aide des automorphismes $\varphi_a$ ; déterminer les automorphismes vérifiant des conditions données.`,
    whenToUse: String.raw`L'énoncé donne $f : \mathbb{D} \to \mathbb{D}$ holomorphe avec une valeur imposée en un point (pas forcément $f(0) = 0$) et demande de majorer $|f(z)|$ ou $|f'(z)|$, ou de trouver toutes les $f$ réalisant l'égalité ; ou bien il demande les biholomorphismes entre deux ouverts simples (disque, demi-plan) envoyant un point donné sur un autre.`,
    steps: [
      {
        title: "Se ramener au disque",
        detail: String.raw`Si la source ou le but est un demi-plan, composer avec la transformation de Cayley $C(z) = \frac{z - i}{z + i}$ (ou une variante obtenue par rotation ou translation). On travaille ensuite avec $f : \mathbb{D} \to \mathbb{D}$.`,
      },
      {
        title: "Recentrer à la source et au but",
        detail: String.raw`Si l'on connaît $f(a) = b$, poser $g = \varphi_b \circ f \circ \varphi_{-a}$. Comme $\varphi_{-a}(0) = a$ et $\varphi_b(b) = 0$, on a $g(0) = 0$, et $g$ est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$. Quand $a = 0$ ou $b = 0$, un seul des deux recentrages est nécessaire.`,
      },
      {
        title: "Appliquer le lemme de Schwarz à g",
        detail: String.raw`$|g(\zeta)| \le |\zeta|$ pour tout $\zeta \in \mathbb{D}$ et $|g'(0)| \le 1$. Calculer $g'(0) = \varphi_b'(b)\, f'(a)\, \varphi_{-a}'(0)$ par la dérivée d'une composée, avec $\varphi_b'(b) = \frac{1}{1 - |b|^2}$ et $\varphi_{-a}'(0) = 1 - |a|^2$.`,
      },
      {
        title: "Revenir à f",
        detail: String.raw`Écrire $f = \varphi_{-b} \circ g \circ \varphi_a$ et traduire les inégalités. Pour majorer $|f|$, utiliser l'inégalité $|\varphi_{-b}(w)| \le \frac{|w| + |b|}{1 + |b|\,|w|}$, valable pour $w \in \mathbb{D}$, et la croissance de $t \mapsto \frac{t + |b|}{1 + |b| t}$ sur $[0, 1[$.`,
      },
      {
        title: "Traiter le cas d'égalité",
        detail: String.raw`L'égalité dans le lemme de Schwarz (en un point $\zeta \neq 0$, ou pour $|g'(0)|$) force $g(\zeta) = e^{i\theta} \zeta$ ; on en déduit $f = \varphi_{-b} \circ (e^{i\theta} \varphi_a)$, qui est un automorphisme. Les autres égalités utilisées en chemin (inégalité triangulaire, monotonie) fixent ensuite $\theta$. Terminer en vérifiant que la fonction trouvée satisfait bien les hypothèses.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Croire qu'une application holomorphe dont la dérivée ne s'annule pas est injective.`,
        counterexample: String.raw`$\exp$ a une dérivée partout non nulle sur $\mathbb{C}$, mais $\exp(0) = \exp(2i\pi) = 1$. La condition $f' \neq 0$ ne donne que l'injectivité locale ; l'injectivité globale se vérifie à part, sur l'ouvert considéré.`,
      },
      {
        statement: String.raw`Appliquer le lemme de Schwarz à $f$ alors que $f(0) \neq 0$, sans recentrer.`,
        counterexample: String.raw`$f = \varphi_{-1/2}$, c'est-à-dire $f(z) = \frac{2z + 1}{z + 2}$, envoie $\mathbb{D}$ dans $\mathbb{D}$ mais $|f(0)| = \frac{1}{2} > 0$ : l'inégalité $|f(z)| \le |z|$ est fausse en $z = 0$.`,
      },
      {
        statement: String.raw`Oublier la rotation : un automorphisme de $\mathbb{D}$ n'est pas déterminé par l'image d'un seul point.`,
        counterexample: String.raw`$z \mapsto z$ et $z \mapsto -z$ sont deux automorphismes de $\mathbb{D}$ qui fixent $0$. Il faut une seconde condition, par exemple $f'(0) > 0$ ou l'image d'un autre point, pour avoir l'unicité.`,
      },
      {
        statement: String.raw`Confondre $\varphi_a$ et $\varphi_{-a}$ : c'est $\varphi_a$ qui envoie $a$ sur $0$, et $\varphi_{-a} = \varphi_a^{-1}$ qui envoie $0$ sur $a$. Toujours contrôler la composée en vérifiant $g(0) = 0$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Soit $f : \mathbb{D} \to \mathbb{D}$ holomorphe telle que $f(0) = \frac{1}{2}$.

1. Montrer que $|f'(0)| \le \frac{3}{4}$ et déterminer les fonctions $f$ pour lesquelles il y a égalité.
2. Montrer que $\left|f\left(\frac{1}{2}\right)\right| \le \frac{4}{5}$, avec égalité si et seulement si $f(z) = \frac{2z + 1}{z + 2}$ pour tout $z \in \mathbb{D}$.`,
      solution: String.raw`**Recentrage.** Ici la source est déjà centrée ($a = 0$) ; on recentre au but avec $b = \frac{1}{2}$. Posons $g = \varphi_{1/2} \circ f$, où $\varphi_{1/2}(w) = \frac{w - \frac{1}{2}}{1 - \frac{w}{2}} = \frac{2w - 1}{2 - w}$. Comme $\varphi_{1/2}$ est un automorphisme de $\mathbb{D}$, $g$ est holomorphe de $\mathbb{D}$ dans $\mathbb{D}$, et $g(0) = \varphi_{1/2}\left(\frac{1}{2}\right) = 0$. Le lemme de Schwarz donne $|g(z)| \le |z|$ sur $\mathbb{D}$ et $|g'(0)| \le 1$. Inversement, $f = \varphi_{-1/2} \circ g$, c'est-à-dire
$$f(z) = \frac{g(z) + \frac{1}{2}}{1 + \frac{g(z)}{2}} = \frac{2 g(z) + 1}{g(z) + 2}.$$

**1.** On a $g'(0) = \varphi_{1/2}'\left(\frac{1}{2}\right) f'(0)$ avec $\varphi_{1/2}'\left(\frac{1}{2}\right) = \frac{1}{1 - \frac{1}{4}} = \frac{4}{3}$. Donc $|f'(0)| = \frac{3}{4} |g'(0)| \le \frac{3}{4}$.

Il y a égalité si et seulement si $|g'(0)| = 1$, c'est-à-dire, par le cas d'égalité du lemme de Schwarz, si et seulement s'il existe $\theta \in \mathbb{R}$ tel que $g(z) = e^{i\theta} z$ pour tout $z$. Les fonctions cherchées sont donc
$$f(z) = \frac{2 e^{i\theta} z + 1}{e^{i\theta} z + 2}, \qquad \theta \in \mathbb{R}.$$
Elles conviennent : ce sont les automorphismes $z \mapsto \varphi_{-1/2}(e^{i\theta} z)$ de $\mathbb{D}$, ils valent $\frac{1}{2}$ en $0$, et leur dérivée en $0$ est $e^{i\theta} \varphi_{-1/2}'(0) = \frac{3}{4} e^{i\theta}$.

**2.** Pour $w \in \mathbb{D}$, l'identité $1 - |\varphi_{-1/2}(w)|^2 = \frac{(1 - \frac{1}{4})(1 - |w|^2)}{|1 + \frac{w}{2}|^2}$ et l'inégalité triangulaire $\left|1 + \frac{w}{2}\right| \le 1 + \frac{|w|}{2}$ donnent
$$1 - |\varphi_{-1/2}(w)|^2 \ge \frac{(1 - \frac{1}{4})(1 - |w|^2)}{\left(1 + \frac{|w|}{2}\right)^2} = 1 - \left( \frac{|w| + \frac{1}{2}}{1 + \frac{|w|}{2}} \right)^2,$$
la dernière égalité étant la même identité appliquée au réel $|w|$ à la place de $w$. Donc
$$|\varphi_{-1/2}(w)| \le h(|w|), \qquad \text{où } h(t) = \frac{t + \frac{1}{2}}{1 + \frac{t}{2}} = \frac{2t + 1}{t + 2}.$$
La fonction $h$ est strictement croissante sur $[0, 1[$, car $h'(t) = \frac{3}{(t + 2)^2} > 0$.

Posons $w = g\left(\frac{1}{2}\right)$ : on a $|w| \le \frac{1}{2}$ par le lemme de Schwarz, d'où
$$\left| f\left(\tfrac{1}{2}\right) \right| = |\varphi_{-1/2}(w)| \le h(|w|) \le h\left(\tfrac{1}{2}\right) = \frac{2}{\frac{5}{2}} = \frac{4}{5}.$$

**Cas d'égalité.** Si $\left|f\left(\frac{1}{2}\right)\right| = \frac{4}{5}$, les deux inégalités ci-dessus sont des égalités. La seconde, $h(|w|) = h\left(\frac{1}{2}\right)$, impose $|w| = \frac{1}{2}$ par stricte croissance de $h$. La première impose $\left|1 + \frac{w}{2}\right| = 1 + \frac{|w|}{2}$, donc $w$ est un réel positif. Ainsi $g\left(\frac{1}{2}\right) = w = \frac{1}{2}$ : il y a égalité dans le lemme de Schwarz au point $\frac{1}{2} \neq 0$, donc $g(z) = e^{i\theta} z$ avec $\frac{e^{i\theta}}{2} = \frac{1}{2}$, soit $g(z) = z$. On obtient $f = \varphi_{-1/2}$, c'est-à-dire $f(z) = \frac{2z + 1}{z + 2}$.

Réciproquement, cette fonction est un automorphisme de $\mathbb{D}$, avec $f(0) = \frac{1}{2}$ et $f\left(\frac{1}{2}\right) = \frac{2}{\frac{5}{2}} = \frac{4}{5}$ : la borne est atteinte, et seulement par elle.`,
    },
  },
};

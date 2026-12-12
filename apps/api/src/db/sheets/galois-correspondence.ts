import type { HandwrittenSheet } from "./define.ts";

export const GALOIS_CORRESPONDENCE_COURSE: HandwrittenSheet = {
  notion: "galois-correspondence",
  kind: "course",
  content: {
    intro: String.raw`Pour une extension finie galoisienne $L/K$, la correspondance de Galois met en bijection les corps intermédiaires entre $K$ et $L$ et les sous-groupes du groupe $\mathrm{Gal}(L/K)$. Une question sur des corps devient une question sur un groupe fini, souvent bien plus facile.`,
    definitions: [
      {
        term: "Groupe de Galois, corps fixe",
        statement: String.raw`Pour une extension $L/K$, $\mathrm{Aut}_K(L)$ est le groupe des automorphismes de corps de $L$ qui fixent chaque élément de $K$. Pour un sous-groupe $H$ de ce groupe, le **corps fixe** est $L^H = \{x \in L \mid \sigma(x) = x \text{ pour tout } \sigma \in H\}$, corps intermédiaire entre $K$ et $L$.`,
      },
      {
        term: "Extension galoisienne",
        statement: String.raw`Une extension finie $L/K$ est **galoisienne** si elle est normale et séparable. De façon équivalente : $|\mathrm{Aut}_K(L)| = [L : K]$ ; ou $L^{\mathrm{Aut}_K(L)} = K$ ; ou $L$ est le corps de décomposition sur $K$ d'un polynôme séparable. On note alors $\mathrm{Gal}(L/K) = \mathrm{Aut}_K(L)$. En caractéristique $0$, et sur un corps fini, toute extension finie est séparable.`,
      },
    ],
    theorems: [
      {
        name: "Théorème d'Artin",
        statement: String.raw`Si $G$ est un groupe fini d'automorphismes d'un corps $L$, alors $L/L^G$ est galoisienne, de groupe $G$, et $[L : L^G] = |G|$.`,
      },
      {
        name: "Correspondance de Galois",
        statement: String.raw`Soit $L/K$ finie galoisienne de groupe $G$. Les applications $H \mapsto L^H$ et $M \mapsto \mathrm{Gal}(L/M)$ sont des bijections réciproques entre sous-groupes de $G$ et corps intermédiaires $K \subset M \subset L$. Elles renversent les inclusions, et
$$[L : L^H] = |H|, \qquad [L^H : K] = [G : H].$$`,
        proofIdea: String.raw`Pour $M$ intermédiaire, $L/M$ est encore galoisienne ($L$ est le corps de décomposition du même polynôme sur $M$), donc $L^{\mathrm{Gal}(L/M)} = M$. Pour $H$ sous-groupe, le théorème d'Artin donne $[L : L^H] = |H|$, et comme $H \subset \mathrm{Gal}(L/L^H)$, groupe d'ordre $[L : L^H]$, il y a égalité.`,
      },
      {
        name: "Sous-extensions galoisiennes",
        statement: String.raw`Avec les mêmes notations, pour $\sigma \in G$, on a $\mathrm{Gal}(L/\sigma(M)) = \sigma\,\mathrm{Gal}(L/M)\,\sigma^{-1}$. L'extension $M/K$ est galoisienne si et seulement si $H = \mathrm{Gal}(L/M)$ est distingué dans $G$ ; alors $\mathrm{Gal}(M/K) \simeq G/H$, par restriction des automorphismes à $M$.`,
      },
    ],
    examples: [
      {
        statement: String.raw`$L = \mathbb{Q}(\sqrt{2}, \sqrt{3})$.`,
        explanation: String.raw`$L$ est le corps de décomposition de $(X^2 - 2)(X^2 - 3)$, de degré $4$ ; $G \simeq (\mathbb{Z}/2\mathbb{Z})^2$, chaque automorphisme changeant ou non le signe de $\sqrt{2}$ et de $\sqrt{3}$. Les trois sous-groupes d'ordre $2$ correspondent aux trois corps quadratiques $\mathbb{Q}(\sqrt{2})$, $\mathbb{Q}(\sqrt{3})$, $\mathbb{Q}(\sqrt{6})$ : il y a exactement $5$ corps intermédiaires.`,
      },
      {
        statement: String.raw`Le corps de décomposition $L = \mathbb{Q}(\sqrt[3]{2}, j)$ de $X^3 - 2$, avec $j = e^{2i\pi/3}$.`,
        explanation: String.raw`$[L : \mathbb{Q}] = 6$ et $G \simeq \mathfrak{S}_3$, agissant sur les trois racines. Les trois sous-groupes d'ordre $2$, non distingués, correspondent à $\mathbb{Q}(\sqrt[3]{2})$, $\mathbb{Q}(j\sqrt[3]{2})$, $\mathbb{Q}(j^2\sqrt[3]{2})$, de degré $3$ et non galoisiennes. Le sous-groupe distingué $\mathfrak{A}_3$ correspond à $\mathbb{Q}(j)$, de degré $2$, galoisienne.`,
      },
      {
        statement: String.raw`$\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ n'est pas galoisienne.`,
        explanation: String.raw`Un automorphisme envoie $\sqrt[3]{2}$ sur une racine de $X^3 - 2$ appartenant à $\mathbb{Q}(\sqrt[3]{2}) \subset \mathbb{R}$, donc sur $\sqrt[3]{2}$ lui-même : $\mathrm{Aut}_{\mathbb{Q}}(\mathbb{Q}(\sqrt[3]{2}))$ est trivial, alors que le degré vaut $3$. La correspondance ne s'y applique pas.`,
      },
    ],
  },
};

export const GALOIS_CORRESPONDENCE_METHOD: HandwrittenSheet = {
  notion: "galois-correspondence",
  kind: "method",
  content: {
    goal: String.raw`Déterminer tous les corps intermédiaires d'une extension galoisienne finie $L/K$, en passant par les sous-groupes de son groupe de Galois.`,
    whenToUse: String.raw`On demande la liste ou le nombre des sous-corps d'un corps de décomposition, d'un corps cyclotomique, d'un corps fini ; ou de décider si une sous-extension est galoisienne.`,
    steps: [
      {
        title: "Vérifier que l'extension est galoisienne",
        detail: String.raw`En caractéristique $0$, il suffit que $L$ soit le corps de décomposition d'un polynôme de $K[X]$. Sinon, la correspondance ne s'applique pas telle quelle.`,
      },
      {
        title: "Déterminer le groupe de Galois",
        detail: String.raw`Calculer $[L : K]$ (multiplicativité des degrés), puis décrire les automorphismes par l'image des générateurs, qui doivent aller sur des racines de leurs polynômes minimaux. Pour $\mathbb{Q}(\zeta_n)$, $G \simeq (\mathbb{Z}/n\mathbb{Z})^\times$ via $\sigma_a : \zeta_n \mapsto \zeta_n^a$.`,
      },
      {
        title: "Lister les sous-groupes",
        detail: String.raw`Dresser le treillis des sous-groupes de $G$ : un sous-groupe par diviseur de $|G|$ si $G$ est cyclique ; sinon, utiliser les ordres d'éléments et les théorèmes de Sylow.`,
      },
      {
        title: "Calculer les corps fixes",
        detail: String.raw`Pour chaque $H$, trouver un élément $x$ fixé par $H$ (par exemple une somme $\sum_{\sigma \in H} \sigma(y)$, ou un produit), puis vérifier que $[K(x) : K] = [G : H]$ : alors $K(x) \subset L^H$ et les degrés coïncident, donc $K(x) = L^H$. Les sous-groupes distingués donnent les sous-extensions galoisiennes.`,
      },
    ],
    pitfalls: [
      {
        statement: String.raw`Oublier que la correspondance renverse les inclusions : un grand sous-groupe correspond à un petit corps.`,
        counterexample: String.raw`$H = G$ correspond à $K$, et $H = \{\mathrm{id}\}$ à $L$.`,
      },
      {
        statement: String.raw`Appliquer la correspondance à une extension non galoisienne.`,
        counterexample: String.raw`$\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$ est de degré $3$, mais son groupe d'automorphismes est trivial.`,
      },
      {
        statement: String.raw`Conclure $K(x) = L^H$ dès que $x$ est fixé par $H$, sans contrôler le degré : on a seulement $K(x) \subset L^H$.`,
        counterexample: String.raw`Dans $L = \mathbb{Q}(\sqrt{2}, \sqrt{3})$, $x = \sqrt{2}$ est fixé par le sous-groupe trivial, dont le corps fixe est $L$ tout entier, alors que $\mathbb{Q}(\sqrt{2}) \neq L$.`,
      },
    ],
    workedExample: {
      statement: String.raw`Déterminer les sous-corps de $L = \mathbb{Q}(\zeta)$, où $\zeta = e^{2i\pi/5}$.`,
      solution: String.raw`$L$ est le corps de décomposition de $X^5 - 1$, donc galoisienne. Le polynôme minimal de $\zeta$ est $\Phi_5 = X^4 + X^3 + X^2 + X + 1$, donc $[L : \mathbb{Q}] = 4$, et $G \simeq (\mathbb{Z}/5\mathbb{Z})^\times$, cyclique d'ordre $4$, engendré par $\sigma : \zeta \mapsto \zeta^2$ ($2$ est d'ordre $4$ modulo $5$).

Les sous-groupes de $G$ sont $\{\mathrm{id}\}$, $H = \langle \sigma^2 \rangle$ et $G$. Il y a donc exactement un corps intermédiaire strict, $L^H$, de degré $[G : H] = 2$ sur $\mathbb{Q}$.

$\sigma^2 : \zeta \mapsto \zeta^4 = \zeta^{-1}$ est la conjugaison complexe ; $x = \zeta + \zeta^{-1} = 2\cos\frac{2\pi}{5}$ est fixé par $H$. Il vérifie $x^2 + x - 1 = \zeta^2 + 2 + \zeta^{-2} + \zeta + \zeta^{-1} - 1 = 1 + \zeta + \zeta^2 + \zeta^3 + \zeta^4 = 0$, et $x \notin \mathbb{Q}$, donc $[\mathbb{Q}(x) : \mathbb{Q}] = 2$ et $L^H = \mathbb{Q}(x)$. Comme $x > 0$, $x = \frac{-1 + \sqrt{5}}{2}$, et $L^H = \mathbb{Q}(\sqrt{5})$.

Les sous-corps de $L$ sont $\mathbb{Q}$, $\mathbb{Q}(\sqrt{5})$ et $L$.`,
    },
  },
};

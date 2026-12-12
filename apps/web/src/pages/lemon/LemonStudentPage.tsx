import { AnimatedLogo, Divider, LinkButton, Page, PageTitle, Prose, SolutionBox, Tag } from "@lemmanade/ui";
import { useState } from "react";
import styles from "./Lemon.module.css";
import { BERRY_HANNAY, DraftSwitcher, FamilyCards, LEMON_WIKIPEDIA, LemonReferences, LemonSection, Md } from "./shared.tsx";

/** /citron, draft 1: for a curious L1–M1 student, in "tu", as a short walk. */
export function LemonStudentPage() {
  const [volumeOpen, setVolumeOpen] = useState(false);

  return (
    <Page className={styles.page}>
      <DraftSwitcher current="/citron/etudiant" />

      <div className={styles.hero}>
        <div className={styles.heroText}>
          <PageTitle
            meta={
              <span className={styles.tags}>
                <Tag tone="geometry">géométrie</Tag>
                <Tag tone="analysis">analyse</Tag>
              </span>
            }
          >
            Pourquoi un citron ?
          </PageTitle>
          <Prose>
            <p>
              Le logo de lemmanade n’est pas un dessin au hasard. C’est un vrai objet mathématique : il
              a un nom, un volume qu’on sait calculer, et même une place dans la recherche. Petite
              promenade en six étapes.
            </p>
          </Prose>
        </div>
        <div className={styles.heroLogo}>
          <AnimatedLogo size={180} />
        </div>
      </div>

      <LemonSection title="Un cercle qui tourne">
        <Md>{String.raw`Prends un arc de cercle un peu plus petit qu’un demi-cercle, et fais-le tourner autour de sa **corde**, le segment qui relie ses deux extrémités. La surface obtenue s’appelle un **citron**.

Autre façon de le voir : fais tourner un cercle entier autour d’un axe qui le traverse. Tu obtiens un *tore à fuseau*, dont le tube est si gros qu’il se recoupe lui-même. Sa partie intérieure, c’est le citron ; sa partie extérieure s’appelle… la **pomme**.`}</Md>
      </LemonSection>

      <LemonSection title="De la sphère au fuseau">
        <Md>{String.raw`Note $r$ le rayon du cercle et $a$ la distance de son centre à l’axe, avec $0 \le a < r$. Les deux pointes sont alors à distance $\ell = \sqrt{r^2 - a^2}$ du centre du citron. En faisant varier $a$, tu parcours toute une famille :`}</Md>
        <FamilyCards
          items={[
            {
              tag: "a = 0",
              title: "La sphère",
              text: "L’arc est un demi-cercle : le citron est tout rond, sans pointe.",
            },
            {
              tag: "a = r/2",
              title: "La vesica piscis",
              text: String.raw`Chaque arc du profil passe par le centre de l’autre. Longueur sur largeur : $\sqrt{3}$, pointes à $120^\circ$.`,
            },
            {
              tag: "a → r",
              title: "Le fuseau",
              text: "Le citron s’effile : à longueur fixée, il tend vers un segment.",
            },
          ]}
        />
        <Md>{String.raw`Entre les deux, les pointes forment un angle de $2\arccos(a/r)$. Un bon exercice : retrouve-le en regardant la tangente au cercle en une pointe.`}</Md>
      </LemonSection>

      <LemonSection title="À toi : son volume">
        <Md>{String.raw`Le citron est un solide de révolution. Coupé à l’abscisse $x$, pour $|x| \le \ell$, il donne un disque de rayon $\sqrt{r^2 - x^2} - a$. Essaie de calculer son volume avant de déplier la solution.`}</Md>
        <SolutionBox
          title="Le calcul"
          expanded={volumeOpen}
          onExpandedChange={setVolumeOpen}
          expandLabel="Voir le calcul"
          collapseLabel="Replier le calcul"
        >
          <Md>{String.raw`On somme des disques :

$$V = \int_{-\ell}^{\ell} \pi\Big(\sqrt{r^2 - x^2} - a\Big)^2\,dx.$$

Développe le carré : $r^2 + a^2 - x^2 - 2a\sqrt{r^2 - x^2}$. Tout s’intègre à vue, sauf la racine, qui fait apparaître un arc sinus :

$$\int_{-\ell}^{\ell} \sqrt{r^2 - x^2}\,dx = a\ell + r^2 \arcsin\frac{\ell}{r}.$$

En regroupant, avec $\ell^2 = r^2 - a^2$ :

$$V = \frac{2\pi}{3}\,\ell\,(2r^2 + a^2) - 2\pi a r^2 \arcsin\frac{\ell}{r}.$$

Vérification : pour $a = 0$, on a $\ell = r$ et on retrouve $\frac{4}{3}\pi r^3$, le volume de la boule.`}</Md>
        </SolutionBox>
      </LemonSection>

      <LemonSection title="Où passe la courbure ?">
        <Md>{String.raw`Le théorème de **Gauss-Bonnet** dit que la courbure totale d’une surface qui a la forme d’une sphère vaut toujours $4\pi$, quelle que soit sa déformation. Sur le citron, la partie lisse n’en porte qu’une partie :

$$\iint K\,dA = 4\pi\,\frac{\ell}{r}.$$

Le reste, $4\pi\,(1 - \ell/r)$, est concentré dans les deux pointes. Plus le citron est pointu, plus elles en gardent.`}</Md>
      </LemonSection>

      <LemonSection title="Un nom venu de la recherche">
        <Md>{String.raw`Sur une surface, un **ombilic** est un point où elle se courbe autant dans toutes les directions. Autour d’un ombilic, les lignes de courbure ne peuvent s’organiser que de trois façons. En 1977, Michael Berry et John Hannay les ont baptisées le **citron**, l’**étoile** et le **monstar**.

Le citron et le monstar ont le même indice, $+\tfrac{1}{2}$ ; l’étoile a l’indice $-\tfrac{1}{2}$. Le monstar a l’indice du citron et l’allure de l’étoile, d’où son nom (*lemon-star*). Les opticiens utilisent les mêmes noms pour les singularités de la polarisation de la lumière.`}</Md>
      </LemonSection>

      <LemonSection title="Et le trou ?">
        <Md>{String.raw`Pour un topologue, un citron est une sphère : **genre 0**. Perce le citron plein de part en part, et son bord devient un tore : **genre 1**. Le logo raconte ce passage.

Regarde-le se construire sur la page d’accueil : deux cercles au compas, le trou, puis vingt rectangles de Riemann. Chacun a pour demi-hauteur $\sqrt{r^2 - x^2} - a$ : exactement le rayon que tu as intégré pour trouver le volume.`}</Md>
      </LemonSection>

      <LemonReferences title="Pour aller plus loin" references={[BERRY_HANNAY, LEMON_WIKIPEDIA]} />

      <Divider />
      <div className={styles.cta}>
        <Prose>
          <p>Envie de calculer à ton tour ?</p>
        </Prose>
        <LinkButton variant="primary" href="/decouverte">
          Essayer un quiz
        </LinkButton>
      </div>
    </Page>
  );
}

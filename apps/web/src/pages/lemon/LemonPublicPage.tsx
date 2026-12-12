import { AnimatedLogo, Divider, LinkButton, Page, PageTitle, Prose, SolutionBox } from "@lemmanade/ui";
import { useState } from "react";
import styles from "./Lemon.module.css";
import {
  BERRY_HANNAY,
  DraftSwitcher,
  FamilyCards,
  LEMON_WIKIPEDIA,
  LemonReferences,
  LemonSection,
  Md,
  VESICA_WIKIPEDIA,
} from "./shared.tsx";

/** /citron, draft 3: for anyone, intuition and images first, the formulas folded away. */
export function LemonPublicPage() {
  const [formulasOpen, setFormulasOpen] = useState(false);

  return (
    <Page className={styles.page}>
      <DraftSwitcher current="/citron/grand-public" />

      <div className={styles.hero}>
        <div className={styles.heroText}>
          <PageTitle>Le citron, une forme mathématique</PageTitle>
          <Prose>
            <p>
              Pour un mathématicien, le citron n’est pas qu’un fruit : c’est une forme précise, avec un
              nom officiel. C’est elle qui a inspiré le logo de lemmanade.
            </p>
          </Prose>
        </div>
        <div className={styles.heroLogo}>
          <AnimatedLogo size={220} />
        </div>
      </div>

      <LemonSection title="Une forme qu’on obtient en tournant">
        <Md>{String.raw`Dessine un arc de cercle, un peu moins qu’un demi-cercle. Fais-le tourner autour du segment qui relie ses deux bouts, comme une toupie : la forme qui apparaît a deux pointes et un ventre bien rond. Les mathématiciens l’appellent vraiment un **citron**.

Et ce citron a un cousin : en faisant tourner un cercle entier autour d’un axe qui le traverse, on obtient un beignet si gonflé qu’il se referme sur lui-même. Le citron en est le cœur, et l’extérieur s’appelle… la **pomme**.`}</Md>
      </LemonSection>

      <LemonSection title="Toute une famille">
        <Md>{"Selon que l’arc de départ est plus ou moins bombé, le citron change d’allure :"}</Md>
        <FamilyCards
          items={[
            {
              tag: "arc très bombé",
              title: "Rond comme une bille",
              text: "Avec un demi-cercle exactement, les pointes disparaissent : on obtient une sphère.",
            },
            {
              tag: "entre les deux",
              title: "La forme des vitraux",
              text: "Un cas particulier dessine la vesica piscis, l’ogive des cathédrales.",
            },
            {
              tag: "arc presque plat",
              title: "Fin comme une aiguille",
              text: "Plus l’arc est plat, plus le citron s’allonge et s’affine.",
            },
          ]}
        />
      </LemonSection>

      <LemonSection title="Les bâtisseurs la connaissaient">
        <Md>{String.raw`Trace deux cercles de même taille, chacun passant par le centre de l’autre. Leur partie commune est la **vesica piscis**, la mandorle qu’on retrouve dans les vitraux et les portails des cathédrales. Elle est exactement $\sqrt{3} \approx 1{,}73$ fois plus longue que large. Fais-la tourner sur elle-même : c’est un citron.`}</Md>
      </LemonSection>

      <LemonSection title="Un nom chez les physiciens">
        <Md>{String.raw`Sur une surface courbe, on peut tracer des lignes qui suivent sa courbure, comme les nervures d’une feuille. Là où la surface est aussi courbée dans tous les sens, ces lignes ne savent dessiner que trois motifs. En 1977, les physiciens Michael Berry et John Hannay leur ont donné des noms : le **citron**, l’**étoile** et le **monstar**. On les retrouve aujourd’hui dans l’étude de la lumière.`}</Md>
      </LemonSection>

      <LemonSection title="Un trou qui change tout">
        <Md>{String.raw`Pour un mathématicien, une tasse et un donut sont la même chose : on peut déformer l’un en l’autre sans rien déchirer. Ce qui compte, c’est le nombre de trous. Le citron n’en a pas, comme une balle. Percé de part en part, il devient un donut.

C’est ce passage que raconte notre logo : sur la page d’accueil, il se construit au compas, puis se perce, puis se remplit de petits rectangles, comme un calcul d’aire au lycée.`}</Md>
      </LemonSection>

      <LemonSection title="Pour les curieux">
        <SolutionBox
          title="Les formules"
          expanded={formulasOpen}
          onExpandedChange={setFormulasOpen}
          expandLabel="Voir les formules"
          collapseLabel="Replier les formules"
        >
          <Md>{String.raw`Si l’arc vient d’un cercle de rayon $r$ dont le centre est à distance $a$ de l’axe, la demi-longueur du citron est $\ell = \sqrt{r^2 - a^2}$ et son volume vaut

$$V = \frac{2\pi}{3}\,\ell\,(2r^2 + a^2) - 2\pi a r^2 \arcsin\frac{\ell}{r}.$$

Ses pointes forment un angle de $2\arccos(a/r)$ ; la vesica piscis correspond à $a = r/2$.`}</Md>
        </SolutionBox>
      </LemonSection>

      <LemonReferences title="Pour aller plus loin" references={[VESICA_WIKIPEDIA, LEMON_WIKIPEDIA, BERRY_HANNAY]} />

      <Divider />
      <div className={styles.cta}>
        <Prose>
          <p>Et si tu essayais quelques questions ?</p>
        </Prose>
        <LinkButton variant="primary" href="/decouverte">
          Essayer un quiz
        </LinkButton>
      </div>
    </Page>
  );
}

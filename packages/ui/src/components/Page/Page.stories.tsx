import preview from "../../../.storybook/preview.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { Section } from "../Section/Section.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { Page, PageTitle } from "./Page.tsx";

const meta = preview.meta({
  title: "Mise en page/Page",
  component: Page,
  parameters: {
    // Page brings its own margins: the story takes the whole canvas.
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "`Page` est la colonne de lecture, le `<main>` de chaque écran : centrée, 16 px de marge sur téléphone, 24 px au-dessus. `width` choisit sa largeur : `reading` (840 px, par défaut), `narrow` (496 px, un formulaire court) `wide` (960 px, une page de présentation) ou `wider` (1200 px, un écran de travail : une recherche avec des filtres et un tableau). `PageTitle` est son `<h1>`, avec une ligne de métadonnées facultative.",
      },
    },
  },
});

const PARAGRAPH =
  "Un paragraphe de lecture, en serif. La colonne garde une longueur de ligne confortable, quelle que soit la largeur de la fenêtre.";

export const Reading = meta.story({
  name: "Page de lecture",
  render: () => (
    <Page>
      <PageTitle
        meta={
          <>
            <Tag>géométrie</Tag>
            <Tag>analyse</Tag>
          </>
        }
      >
        Le citron, un objet mathématique remarquable
      </PageTitle>
      <Section variant="study" id="page-definition" title="Un fruit défini au compas">
        <Prose>
          <p>{PARAGRAPH}</p>
        </Prose>
      </Section>
    </Page>
  ),
});

export const Narrow = meta.story({
  name: "Étroite (formulaire court)",
  render: () => (
    <Page width="narrow">
      <PageTitle>Connexion</PageTitle>
      <Prose>
        <p>{PARAGRAPH}</p>
      </Prose>
    </Page>
  ),
});

export const Wider = meta.story({
  name: "Plus large (écran de travail)",
  render: () => (
    <Page width="wider">
      <PageTitle meta="4 fiches">La bibliothèque</PageTitle>
      <Prose>
        <p>{PARAGRAPH}</p>
      </Prose>
    </Page>
  ),
});

export const Hero = meta.story({
  name: "Large, avec accroche",
  parameters: {
    docs: {
      description: {
        story:
          "`width=\"wide\"` et `PageTitle size=\"hero\"` : la page de présentation (landing). L’accroche passe de 32 px sur téléphone à 40 px vers 720 px de large. `size=\"hero\"` sert aussi au nom d’une page qui se présente, comme celle d’un domaine.",
      },
    },
  },
  render: () => (
    <Page width="wide">
      <PageTitle size="hero">Un zeste de maths, le soir.</PageTitle>
      <Prose>
        <p>{PARAGRAPH}</p>
      </Prose>
    </Page>
  ),
});

import preview from "../../../.storybook/preview.tsx";
import { Page, PageTitle } from "../Page/Page.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import { TableOfContents, type TableOfContentsItem } from "./TableOfContents.tsx";

const ITEMS: TableOfContentsItem[] = [
  { id: "toc-definition", label: "Définition" },
  { id: "toc-family", label: "Une famille de surfaces" },
  { id: "toc-angle", label: "L’angle des pointes", level: 3 },
  { id: "toc-volume", label: "Volume" },
  { id: "toc-curvature", label: "Courbure totale" },
  { id: "toc-topology", label: "Topologie" },
];

const PARAGRAPH =
  "Un paragraphe de lecture, pour donner de la hauteur à la page : le sommaire suit le défilement et souligne le titre en cours. Survoler le rail de tirets, ou y arriver au clavier, ouvre la liste.";

const meta = preview.meta({
  title: "Mise en page/TableOfContents",
  component: TableOfContents,
  args: { items: ITEMS },
  /*
   * The table of contents shows from a 1200 px wide window only, and the window of a story is
   * its iframe: a desktop width is imposed, whatever room Storybook leaves it.
   */
  globals: { viewport: { value: "1280-800", isRotated: false } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Un sommaire flottant à droite de la fenêtre : un rail de tirets, un par titre, qui s’ouvre en liste au survol ou au focus clavier. Le titre en cours suit le défilement. **Il n’apparaît qu’à partir de 1200 px de large** (en dessous, la colonne de lecture ne laisse pas de place) : sur cette page, l’aperçu est souvent plus étroit, et le sommaire y reste caché. Ouvrir la story seule (canevas), où la largeur est imposée à 1280 px.",
      },
      // In an iframe: rendered inline, the fixed rail would escape the preview.
      story: { inline: false, height: "480px" },
    },
  },
  render: (args) => (
    <Page>
      <PageTitle>Une page longue</PageTitle>
      <TableOfContents {...args} />
      {ITEMS.map(({ id, label, level }) => (
        <section key={id} aria-labelledby={id} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          <SectionTitle id={id} as={level === 3 ? "h3" : "h2"}>
            {label}
          </SectionTitle>
          <Prose>
            {[1, 2, 3].map((n) => (
              <p key={n}>{PARAGRAPH}</p>
            ))}
          </Prose>
        </section>
      ))}
    </Page>
  ),
});

export const Default = meta.story({
  name: "Rail et liste",
  parameters: {
    docs: {
      description: {
        story: "Survoler le rail (ou y entrer avec Tab) ouvre la liste ; un clic fait défiler jusqu’au titre.",
      },
    },
  },
});

export const Current = meta.story({
  name: "Titre en cours imposé",
  args: { activeId: "toc-volume" },
});

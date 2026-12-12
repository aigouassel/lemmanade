import preview from "../../../.storybook/preview.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { Section } from "./Section.tsx";

const meta = preview.meta({
  title: "Mise en page/Section",
  component: Section,
  parameters: {
    docs: {
      description: {
        component:
          "Une section de page : un `SectionTitle`, puis ses blocs les uns sous les autres. Elle se nomme d’après son titre (`aria-labelledby`), prend un peu d’air au-dessus et en dessous, porte un trait à gauche qui en montre le début et la fin, une ancre « # » sur son titre (au survol), et laisse un peu plus d’espace sous le titre qu’entre les blocs. `id` donne l’ancre du titre, celle que vise un `TableOfContents`.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Default = meta.story({
  name: "Section",
  render: () => (
    <Section id="definition" title="Un fruit défini au compas">
      <Prose>
        <p>
          On fait tourner un arc de cercle autour de sa corde. La surface obtenue, fermée par deux pointes, est un
          citron.
        </p>
        <p>Plus l’arc est petit devant le demi-cercle, plus le citron s’effile.</p>
      </Prose>
    </Section>
  ),
});

export const Several = meta.story({
  name: "Plusieurs sections",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
      <Section id="famille" title="De la bille à l’aiguille">
        <Prose>
          <p>Une famille de surfaces, de la sphère au segment.</p>
        </Prose>
      </Section>
      <Section id="volume" title="Un arc sinus dans le jus">
        <Prose>
          <p>Le volume se calcule exactement.</p>
        </Prose>
      </Section>
    </div>
  ),
});

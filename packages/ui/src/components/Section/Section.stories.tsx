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
          "Une section de page : un `SectionTitle`, puis ses blocs les uns sous les autres. `variant` est obligatoire : `study` est la section d’une fiche (cours, méthode, article), réservée à ce qui se rédige pour être étudié, comme `Statement` et `Proof` ; `default` est une partie de n’importe quelle autre page, avec un titre une taille au-dessus et, au besoin, un `subtitle`. Elle se nomme d’après son titre (`aria-labelledby`), prend un peu d’air au-dessus et en dessous, porte un trait à gauche qui en montre le début et la fin, une ancre « # » sur son titre (au survol), et laisse un peu plus d’espace sous le titre qu’entre les blocs. `id` donne l’ancre du titre, celle que vise un `TableOfContents`.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Study = meta.story({
  name: "Fiche (study)",
  render: () => (
    <Section variant="study" id="definition" title="Un fruit défini au compas">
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

export const Default = meta.story({
  name: "Page (default)",
  render: () => (
    <Section variant="default" id="programme" title="Ton programme">
      <Prose>
        <p>Les notions du niveau, dans l’ordre des prérequis.</p>
      </Prose>
    </Section>
  ),
});

export const WithSubtitle = meta.story({
  name: "Page, avec sous-titre",
  parameters: {
    docs: {
      description: {
        story: "`subtitle` n’existe qu’en `variant=\"default\"` : une phrase sous le titre, qui dit à quoi sert la partie. Elle décrit la section (`aria-describedby`).",
      },
    },
  },
  render: () => (
    <Section variant="default" id="avant" title="Avant de commencer" subtitle="Ce que ce programme suppose.">
      <Prose>
        <p>Des notions qui n’y sont pas, et sur lesquelles il s’appuie.</p>
      </Prose>
    </Section>
  ),
});

export const Several = meta.story({
  name: "Plusieurs sections",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
      <Section variant="study" id="famille" title="De la bille à l’aiguille">
        <Prose>
          <p>Une famille de surfaces, de la sphère au segment.</p>
        </Prose>
      </Section>
      <Section variant="study" id="volume" title="Un arc sinus dans le jus">
        <Prose>
          <p>Le volume se calcule exactement.</p>
        </Prose>
      </Section>
    </div>
  ),
});

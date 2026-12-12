import preview from "../../../.storybook/preview.tsx";
import { SectionTitle } from "./SectionTitle.tsx";

const meta = preview.meta({
  title: "Mise en page/SectionTitle",
  component: SectionTitle,
  args: { children: "Clé API Anthropic" },
});

export const Default = meta.story({ name: "Intertitre" });

export const InSection = meta.story({
  name: "Dans une section",
  render: (args) => (
    <section aria-labelledby="demo-title" style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", maxWidth: 560 }}>
      <SectionTitle {...args} id="demo-title" />
      <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "var(--text-ui-lg)", lineHeight: "var(--leading-ui)" }}>
        Claude prépare et corrige tes quiz avec ta propre clé : les appels sont facturés sur ton compte Anthropic.
      </p>
    </section>
  ),
});

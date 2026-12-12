import preview from "../../../.storybook/preview.tsx";
import { LemonMark, Logo } from "./Logo.tsx";

const meta = preview.meta({ title: "Composants/Logo", component: Logo });

export const Default = meta.story({ name: "En-tête" });

export const Large = meta.story({ name: "Grand", args: { size: "lg" } });

/** The mark alone, at the sizes it is used: favicon (16), header (22, 28), and larger. */
export const Mark = meta.story({
  name: "Symbole seul",
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-6)" }}>
      {[16, 22, 32, 64].map((size) => (
        <LemonMark key={size} size={size} />
      ))}
    </div>
  ),
});

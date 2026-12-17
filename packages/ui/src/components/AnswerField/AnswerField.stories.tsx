import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Button } from "../Button/Button.tsx";
import { AnswerField } from "./AnswerField.tsx";

const meta = preview.meta({
  title: "Composites/AnswerField",
  component: AnswerField,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const MESSAGE = "Pour $i \\in \\{1,\\dots,n\\}$, on pose $X_i = \\mathbf 1_{\\sigma(i)=i}$. Alors $\\mathbb E[X_i] = \\frac 1n$, et par linéarité $\\mathbb E[F_n] = 1$.";

const renderedMessage = (
  <p>
    Pour <M>{"i \\in \\{1,\\dots,n\\}"}</M>, on pose <M>{"X_i = \\mathbf 1_{\\sigma(i)=i}"}</M>. Alors{" "}
    <M>{"\\mathbb E[X_i] = \\frac 1n"}</M>, et par linéarité <M>{"\\mathbb E[F_n] = 1"}</M>.
  </p>
);

const common = {
  label: "Où en es-tu ?",
  hint: "Markdown + LaTeX",
  placeholder: "Une tentative, une question, « je bloque »… Formules entre $…$ ou $$…$$.",
};

export const Empty = meta.story({
  name: "Vide",
  render: () => <AnswerField {...common} actions={<Button disabled>Envoyer</Button>} />,
});

export const Written = meta.story({
  name: "Rédigé",
  render: function Render() {
    const [value, setValue] = useState(MESSAGE);
    return (
      <AnswerField
        {...common}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        preview={renderedMessage}
        actions={<Button variant="primary">Envoyer</Button>}
      />
    );
  },
});

export const Disabled = meta.story({
  name: "Inactif (une réplique s’écrit)",
  render: () => <AnswerField {...common} disabled actions={<Button disabled>Envoyer</Button>} />,
});

/** One frame, for a narrow panel: the field grows with the text, the preview appears with a formula. */
export const Compact = meta.story({
  name: "Compact (panneau)",
  render: function Render() {
    const [value, setValue] = useState(MESSAGE);
    return (
      <AnswerField
        {...common}
        compact
        rows={2}
        maxRows={8}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        preview={value.includes("$") ? renderedMessage : undefined}
        actions={<Button>Envoyer</Button>}
      />
    );
  },
});

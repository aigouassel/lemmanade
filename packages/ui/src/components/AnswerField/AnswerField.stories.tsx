import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Button } from "../Button/Button.tsx";
import { AnswerField, AnswerStatus } from "./AnswerField.tsx";

const meta = preview.meta({
  title: "Composites/AnswerField",
  component: AnswerField,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const ANSWER = "Pour $i \\in \\{1,\\dots,n\\}$, on pose $X_i = \\mathbf 1_{\\sigma(i)=i}$. Alors $\\mathbb E[X_i] = \\frac 1n$, et par linéarité $\\mathbb E[F_n] = 1$.";

const renderedAnswer = (
  <p>
    Pour <M>{"i \\in \\{1,\\dots,n\\}"}</M>, on pose <M>{"X_i = \\mathbf 1_{\\sigma(i)=i}"}</M>. Alors{" "}
    <M>{"\\mathbb E[X_i] = \\frac 1n"}</M>, et par linéarité <M>{"\\mathbb E[F_n] = 1"}</M>.
  </p>
);

const common = {
  label: "Ta réponse",
  hint: "Markdown + LaTeX",
  placeholder: "Écris ta réponse : $…$ en ligne, $$…$$ centré.",
};

export const Empty = meta.story({
  name: "Vide",
  render: () => (
    <AnswerField
      {...common}
      status={<AnswerStatus state="none">Aucune réponse enregistrée.</AnswerStatus>}
      actions={
        <>
          <Button disabled>Enregistrer</Button>
          <Button disabled>Faire corriger</Button>
        </>
      }
    />
  ),
});

export const Dirty = meta.story({
  name: "Modifiée",
  render: function Render() {
    const [value, setValue] = useState(ANSWER);
    return (
      <AnswerField
        {...common}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        preview={renderedAnswer}
        status={<AnswerStatus state="dirty">Modifications non enregistrées.</AnswerStatus>}
        actions={
          <>
            <Button variant="primary">Enregistrer</Button>
            <Button>Faire corriger</Button>
          </>
        }
      />
    );
  },
});

export const Saved = meta.story({
  name: "Enregistrée",
  render: () => (
    <AnswerField
      {...common}
      defaultValue={ANSWER}
      preview={renderedAnswer}
      status={<AnswerStatus state="saved">Enregistrée le 11 déc. à 21 h 04.</AnswerStatus>}
      actions={
        <>
          <Button>Enregistrer</Button>
          <Button variant="primary">Faire corriger</Button>
        </>
      }
    />
  ),
});

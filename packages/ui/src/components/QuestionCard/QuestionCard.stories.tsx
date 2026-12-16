import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { QuestionCard } from "./QuestionCard.tsx";

const meta = preview.meta({
  title: "Composites/QuestionCard",
  component: QuestionCard,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const statement = (
  <Prose>
    <p>
      Soit <M>{"(X_n)"}</M> une suite i.i.d. de loi uniforme sur <M>{"[0,1]"}</M>. Déterminer la loi limite de{" "}
      <M>{"n\\min(X_1,\\dots,X_n)"}</M>.
    </p>
  </Prose>
);

export const Folded = meta.story({
  name: "Repliée",
  render: function Render() {
    const [expanded, setExpanded] = useState(false);
    return (
      <QuestionCard
        title="Question 3"
        expanded={expanded}
        onExpandedChange={setExpanded}
        meta={
          <>
            <Tag>M1</Tag>
            <Tag tone="probability">probabilités</Tag>
          </>
        }
        statement={statement}
        summary={<p style={{ margin: 0, fontSize: 13, color: "var(--color-text-muted)" }}>Corrigé replié.</p>}
      >
        <Prose>
          <p>(Ici : la solution, repliée.)</p>
        </Prose>
      </QuestionCard>
    );
  },
});

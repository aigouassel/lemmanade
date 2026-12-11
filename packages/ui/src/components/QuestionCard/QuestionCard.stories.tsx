import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { GradeMark } from "../GradeMark/GradeMark.tsx";
import { ProgressNote } from "../ProgressNote/ProgressNote.tsx";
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
  name: "Repliée, sans réponse",
  render: function Render() {
    const [expanded, setExpanded] = useState(false);
    return (
      <QuestionCard
        title="Question 3"
        expanded={expanded}
        onExpandedChange={setExpanded}
        meta={
          <>
            <GradeMark grade="empty" label="Sans réponse" />
            <Tag>M1</Tag>
            <Tag tone="probability">probabilités</Tag>
          </>
        }
        statement={statement}
        summary={<p style={{ margin: 0, fontSize: 13, color: "var(--color-text-muted)" }}>Pas encore de réponse.</p>}
      >
        <Prose>
          <p>(Ici : la zone de réponse, la correction et la solution.)</p>
        </Prose>
      </QuestionCard>
    );
  },
});

export const Grading = meta.story({
  name: "Repliée, correction en cours",
  render: () => (
    <QuestionCard
      title="Question 2"
      expanded={false}
      onExpandedChange={() => {}}
      meta={
        <>
          <GradeMark grade="ungraded" label="Non corrigée" />
          <Tag>L3</Tag>
          <Tag tone="algebra">algèbre linéaire</Tag>
        </>
      }
      statement={
        <Prose>
          <p>
            Soit <M>{"A \\in \\mathcal M_n(\\mathbb C)"}</M> telle que <M>{"A^3 = A"}</M>. Montrer que <M>A</M> est
            diagonalisable.
          </p>
        </Prose>
      }
      summary={
        <ProgressNote tone="pen" title="Claude corrige…">
          Quelques dizaines de secondes.
        </ProgressNote>
      }
    />
  ),
});

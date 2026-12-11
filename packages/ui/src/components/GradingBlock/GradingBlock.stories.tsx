import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { GradingBlock } from "./GradingBlock.tsx";

const meta = preview.meta({
  title: "Composites/GradingBlock",
  component: GradingBlock,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Correct = meta.story({
  name: "Juste",
  args: {
    grade: "correct",
    gradeLabel: "Juste",
    verdict: <p>Juste, et joliment justifié.</p>,
    children: (
      <p>
        Le polynôme <M>{"X^3 - X"}</M> est scindé à racines simples et annule <M>A</M> : par le lemme des noyaux,{" "}
        <M>A</M> est diagonalisable.
      </p>
    ),
  },
});

export const Partial = meta.story({
  name: "Partiel",
  args: {
    grade: "partial",
    gradeLabel: "Partiel",
    verdict: <p>La bonne méthode, mais un facteur 2 s’est perdu.</p>,
    children: (
      <p>
        Après <M>{"x = \\tan\\theta"}</M>, l’intégrale vaut <M>{"\\frac{\\pi}{8}\\ln 2"}</M> et non{" "}
        <M>{"\\frac{\\pi}{4}\\ln 2"}</M> : la symétrie compte deux fois la même moitié.
      </p>
    ),
  },
});

export const Incorrect = meta.story({
  name: "Faux",
  args: {
    grade: "incorrect",
    gradeLabel: "Faux",
    verdict: <p>Le passage à la limite n’est pas justifié.</p>,
    children: <p>La convergence simple ne suffit pas : il faut une domination (théorème de convergence dominée).</p>,
  },
});

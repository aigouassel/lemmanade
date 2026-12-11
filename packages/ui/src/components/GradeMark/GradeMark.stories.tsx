import preview from "../../../.storybook/preview.tsx";
import { GradeMark, GRADES, type Grade } from "./GradeMark.tsx";

const LABELS: Record<Grade, string> = {
  correct: "Juste",
  partial: "Partiel",
  incorrect: "Faux",
  ungraded: "Non corrigée",
  empty: "Sans réponse",
};

const meta = preview.meta({
  title: "Composants/GradeMark",
  component: GradeMark,
  args: { grade: "correct", label: "Juste", size: "md", showLabel: false },
  argTypes: { grade: { control: "select", options: GRADES } },
});

export const Default = meta.story({ name: "Pastille" });

export const All = meta.story({
  name: "Toutes les notes",
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {GRADES.map((grade) => (
        <GradeMark key={grade} grade={grade} label={LABELS[grade]} />
      ))}
    </div>
  ),
});

export const WithLabel = meta.story({
  name: "Avec libellé (correction)",
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      {(["correct", "partial", "incorrect"] as const).map((grade) => (
        <GradeMark key={grade} grade={grade} label={LABELS[grade]} size="sm" showLabel />
      ))}
    </div>
  ),
});

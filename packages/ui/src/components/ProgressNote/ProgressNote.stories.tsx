import preview from "../../../.storybook/preview.tsx";
import { ProgressNote } from "./ProgressNote.tsx";

const meta = preview.meta({
  title: "Composites/ProgressNote",
  component: ProgressNote,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Grading = meta.story({
  name: "Claude corrige",
  args: { tone: "pen", title: "Claude corrige…", children: "Quelques dizaines de secondes." },
});

export const Generating = meta.story({
  name: "Claude prépare",
  args: { title: "Claude prépare ton quiz…", children: "Quelques minutes : tu peux fermer la page." },
});

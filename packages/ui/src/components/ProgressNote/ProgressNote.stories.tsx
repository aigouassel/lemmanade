import preview from "../../../.storybook/preview.tsx";
import { ProgressNote } from "./ProgressNote.tsx";

const meta = preview.meta({
  title: "Composites/ProgressNote",
  component: ProgressNote,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Replying = meta.story({
  name: "Claude réfléchit",
  args: { title: "Claude réfléchit…", children: "Quelques secondes, parfois une minute." },
});

export const Generating = meta.story({
  name: "Claude prépare",
  args: { title: "Claude prépare ton quiz…", children: "Quelques minutes : tu peux fermer la page." },
});

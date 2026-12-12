import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { Statement } from "./Statement.tsx";

const meta = preview.meta({
  title: "Composites/Statement",
  component: Statement,
  parameters: {
    docs: {
      description: {
        component:
          "Un énoncé (définition, proposition, théorème) dans un encadré de manuel : une carte en creux, **son texte à l’encre bleue**, formules comprises, comme dans un cahier. Le contenu arrive déjà rendu : le Markdown et le LaTeX sont l’affaire de l’app, qui le passe en enfant (dans un `Prose`).",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Definition = meta.story({
  name: "Définition",
  render: () => (
    <Statement>
      <Prose>
        <p>
          <strong>Définition.</strong> Le <em>citron</em> est la surface de révolution engendrée par un arc de cercle,
          strictement plus petit qu’un demi-cercle, tournant autour de sa corde.
        </p>
      </Prose>
    </Statement>
  ),
});

export const Proposition = meta.story({
  name: "Proposition avec formule",
  render: () => (
    <Statement>
      <Prose>
        <p>
          <strong>Proposition.</strong> Les pointes du citron forment un angle de <M>{"2\\arccos(a/r)"}</M>.
        </p>
      </Prose>
    </Statement>
  ),
});

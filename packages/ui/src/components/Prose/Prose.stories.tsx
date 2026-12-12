import preview from "../../../.storybook/preview.tsx";
import { Prose } from "./Prose.tsx";

const meta = preview.meta({
  title: "Composants/Prose",
  component: Prose,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Statement = meta.story({
  name: "Énoncé",
  args: {
    children: (
      <p>
        Soit <i>A</i> une matrice carrée complexe telle que <i>A</i>³ = <i>A</i>. Montrer que <i>A</i> est
        diagonalisable.
      </p>
    ),
  },
});

export const Ink = meta.story({
  name: "Encre (réponse de l’élève)",
  args: {
    tone: "ink",
    children: (
      <p>
        Le polynôme <i>X</i>³ − <i>X</i> = <i>X</i>(<i>X</i> − 1)(<i>X</i> + 1) annule <i>A</i> et il est scindé à
        racines simples.
      </p>
    ),
  },
});

export const Verdict = meta.story({
  name: "Stylo (verdict)",
  args: { tone: "verdict", children: <p>La bonne méthode, mais un facteur 2 s’est perdu.</p> },
});

export const Code = meta.story({
  name: "Code",
  args: {
    children: (
      <>
        <p>
          Une réponse peut citer du code en ligne, comme <code>sum(range(n))</code>, ou un bloc :
        </p>
        <pre>
          <code>{"def harmonique(n):\n    return sum(1 / k for k in range(1, n + 1))"}</code>
        </pre>
      </>
    ),
  },
});

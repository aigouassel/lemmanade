import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SolutionBox } from "./SolutionBox.tsx";

const meta = preview.meta({
  title: "Composites/SolutionBox",
  component: SolutionBox,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Locked = meta.story({
  name: "Verrouillée",
  args: {
    title: "Solution de référence",
    locked: true,
    lockedText: "La solution s’affiche une fois ta réponse enregistrée.",
  },
});

export const Open = meta.story({
  name: "Dépliée (encadré de manuel)",
  render: function Render() {
    const [expanded, setExpanded] = useState(true);
    return (
      <SolutionBox title="Solution de référence" expanded={expanded} onExpandedChange={setExpanded}>
        <Prose>
          <M display>{"I = \\frac{\\pi}{8}\\ln 2"}</M>
          <p>
            <strong>Explication.</strong> Après <M>{"x = \\tan\\theta"}</M>, la symétrie{" "}
            <M>{"\\theta \\mapsto \\pi/4 - \\theta"}</M> laisse l’intervalle invariant et transforme le logarithme en{" "}
            <M>{"\\ln 2 - \\ln(1 + \\tan\\theta)"}</M>.
          </p>
        </Prose>
      </SolutionBox>
    );
  },
});

export const Folded = meta.story({
  name: "Repliée (toute la boîte se clique)",
  render: function Render() {
    const [expanded, setExpanded] = useState(false);
    return (
      <SolutionBox title="Preuve" label="Preuve du volume" expanded={expanded} onExpandedChange={setExpanded}>
        <Prose>
          <p>
            On somme les disques de rayon <M>{"\\rho(x)"}</M> : <M>{"V = \\int_{-\\ell}^{\\ell} \\pi\\,\\rho(x)^2\\,dx"}</M>.
          </p>
        </Prose>
      </SolutionBox>
    );
  },
});

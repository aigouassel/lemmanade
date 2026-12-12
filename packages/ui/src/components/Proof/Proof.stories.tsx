import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { Statement } from "../Statement/Statement.tsx";
import { Proof } from "./Proof.tsx";

const meta = preview.meta({
  title: "Composites/Proof",
  component: Proof,
  parameters: {
    docs: {
      description: {
        component:
          "Une preuve, repliée sous son énoncé : le lecteur peut chercher avant de regarder. C’est une `SolutionBox` qui garde elle-même son état ouvert ou fermé ; toute la bande de titre l’ouvre, et une fois ouverte, la bande la referme. Toutes les preuves d’une page partagent le titre « Preuve » : `label` les distingue pour les lecteurs d’écran (« Preuve de l’angle des pointes »). Le contenu arrive déjà rendu depuis l’app.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const PROOF = (
  <Prose>
    <p>
      Le triangle <M>{"CHT"}</M> est rectangle en <M>{"H"}</M>, avec <M>{"CH = a"}</M> et <M>{"CT = r"}</M>. La
      tangente en <M>{"T"}</M> est perpendiculaire au rayon, d’où <M>{"\\cos\\theta = a/r"}</M>. Par symétrie,
      l’angle de la pointe vaut <M>{"2\\theta"}</M>. <M>{"\\square"}</M>
    </p>
  </Prose>
);

export const Folded = meta.story({
  name: "Repliée sous un énoncé",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
      <Statement>
        <Prose>
          <p>
            <strong>Proposition.</strong> Les pointes du citron forment un angle de <M>{"2\\arccos(a/r)"}</M>.
          </p>
        </Prose>
      </Statement>
      <Proof title="Preuve" label="Preuve de l’angle des pointes">
        {PROOF}
      </Proof>
    </div>
  ),
});

export const Open = meta.story({
  name: "Ouverte",
  render: () => (
    <Proof title="Preuve" label="Preuve de l’angle des pointes" defaultExpanded>
      {PROOF}
    </Proof>
  ),
});

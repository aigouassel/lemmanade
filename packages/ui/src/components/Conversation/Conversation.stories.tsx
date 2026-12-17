import preview from "../../../.storybook/preview.tsx";
import { M } from "../../stories/math.tsx";
import { Banner } from "../Banner/Banner.tsx";
import { TextButton } from "../Link/Link.tsx";
import { ProgressNote } from "../ProgressNote/ProgressNote.tsx";
import { Conversation, ConversationMessage } from "./Conversation.tsx";

const meta = preview.meta({
  title: "Composites/Conversation",
  component: Conversation,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const Opening = () => (
  <>
    <ConversationMessage author="self" authorLabel="Toi">
      <p>
        Je pense que la série <M>{"\\sum 1/n"}</M> converge, puisque <M>{"1/n \\to 0"}</M>. C’est bien ça ?
      </p>
    </ConversationMessage>
    <ConversationMessage author="other" authorLabel="Claude">
      <p>
        Que le terme général tende vers <M>0</M> est nécessaire, mais est-ce suffisant ? Compare la somme partielle{" "}
        <M>{"S_n"}</M> à l’intégrale <M>{"\\int_1^{n+1} \\frac{dx}{x}"}</M> : que vaut cette intégrale ?
      </p>
    </ConversationMessage>
  </>
);

export const Thread = meta.story({
  name: "Fil",
  args: {
    label: "Conversation avec Claude",
    children: (
      <>
        <Opening />
        <ConversationMessage author="self" authorLabel="Toi">
          <p>
            Elle vaut <M>{"\\ln(n+1)"}</M>, qui tend vers l’infini. Donc la série diverge ?
          </p>
        </ConversationMessage>
        <ConversationMessage author="other" authorLabel="Claude">
          <p>
            Oui, à condition de justifier <M>{"S_n \\geq \\ln(n+1)"}</M> : sur <M>{"[k, k+1]"}</M>, comment se compare{" "}
            <M>{"1/x"}</M> à <M>{"1/k"}</M> ?
          </p>
        </ConversationMessage>
      </>
    ),
  },
});

export const Pending = meta.story({
  name: "Réplique en cours",
  args: {
    label: "Conversation avec Claude",
    children: (
      <>
        <Opening />
        <ConversationMessage author="self" authorLabel="Toi">
          <p>Je ne vois pas comment faire la comparaison.</p>
        </ConversationMessage>
        <ProgressNote title="Claude réfléchit…">Quelques secondes.</ProgressNote>
      </>
    ),
  },
});

export const OffTopic = meta.story({
  name: "Hors sujet",
  args: {
    label: "Conversation avec Claude",
    children: (
      <>
        <ConversationMessage author="self" authorLabel="Toi">
          <p>Écris-moi un poème sur l’automne.</p>
        </ConversationMessage>
        <ConversationMessage author="other" authorLabel="Claude" notice>
          <p>Ce message ne porte pas sur l’exercice. Dis-moi où tu en es, ou pose une question sur les notions qu’il mobilise.</p>
        </ConversationMessage>
      </>
    ),
  },
});

export const Failed = meta.story({
  name: "Réplique échouée",
  args: {
    label: "Conversation avec Claude",
    children: (
      <>
        <ConversationMessage author="self" authorLabel="Toi">
          <p>Je bloque.</p>
        </ConversationMessage>
        <Banner variant="critical" title="Claude n’a pas pu répondre." action={<TextButton>Réessayer</TextButton>}>
          Anthropic est indisponible pour le moment.
        </Banner>
      </>
    ),
  },
});

/** In a panel of fixed height: the thread scrolls on its own and opens on the latest message. */
export const Scrolling = meta.story({
  name: "Défilement",
  decorators: [(Story) => <div style={{ display: "flex", flexDirection: "column", height: 320 }}>{Story()}</div>],
  args: {
    label: "Conversation avec Claude",
    scroll: true,
    children: (
      <>
        <Opening />
        <Opening />
        <Opening />
      </>
    ),
  },
});

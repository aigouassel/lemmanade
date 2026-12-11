import preview from "../../../.storybook/preview.tsx";
import { TextField } from "./TextField.tsx";

const meta = preview.meta({
  title: "Composants/TextField",
  component: TextField,
  args: { label: "Adresse email", type: "email", placeholder: "toi@exemple.fr" },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
});

export const Default = meta.story({ name: "Email" });

export const Code = meta.story({
  name: "Code reçu par email",
  args: { label: "Code reçu par email", type: "text", inputMode: "numeric", mono: true, placeholder: "123456", hint: "Envoyé à toi@exemple.fr." },
});

export const WithError = meta.story({
  name: "Erreur",
  args: { label: "Code reçu par email", mono: true, defaultValue: "123456", error: "Code invalide ou expiré." },
});

export const ApiKey = meta.story({
  name: "Clé API",
  args: { label: "Clé API", type: "password", mono: true, placeholder: "sk-ant-…", autoComplete: "off" },
});

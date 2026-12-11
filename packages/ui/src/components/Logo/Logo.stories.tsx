import preview from "../../../.storybook/preview.tsx";
import { Logo } from "./Logo.tsx";

const meta = preview.meta({ title: "Composants/Logo", component: Logo });

export const Default = meta.story({ name: "En-tête" });

export const Large = meta.story({ name: "Grand", args: { size: "lg" } });

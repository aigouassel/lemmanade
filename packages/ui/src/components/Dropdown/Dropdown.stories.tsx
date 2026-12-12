import { ChartColumn, CircleUserRound, LogOut, Settings } from "lucide-react";
import { useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { Dropdown, DropdownItem, DropdownSection, DropdownSeparator } from "./Dropdown.tsx";

const meta = preview.meta({
  title: "Composants/Dropdown",
  component: Dropdown,
  decorators: [(Story) => <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-start", minHeight: 400 }}>{Story()}</div>],
});

const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

export const AccountMenu = meta.story({
  name: "Menu du compte",
  render: function Render() {
    const [theme, setTheme] = useState<"light" | "dark" | "auto">("auto");
    return (
      <Dropdown
        label="Menu du compte"
        defaultOpen
        trigger={(props) => (
          <IconButton aria-label="Menu du compte" icon={<CircleUserRound size={22} strokeWidth={1.75} />} {...props} />
        )}
      >
        <DropdownSection>
          <span>
            Connecté·e en tant que
            <br />
            <strong style={{ color: "var(--color-text)", fontWeight: 500 }}>toi@exemple.fr</strong>
          </span>
        </DropdownSection>
        <DropdownSeparator />
        <DropdownItem href="#consommation" icon={<ChartColumn {...icon} />}>
          Consommation
        </DropdownItem>
        <DropdownItem href="#parametres" icon={<Settings {...icon} />}>
          Paramètres
        </DropdownItem>
        <DropdownSection>
          Thème
          <SegmentedControl
            aria-label="Thème"
            size="sm"
            value={theme}
            onChange={setTheme}
            options={[
              { value: "light", label: "Clair" },
              { value: "dark", label: "Sombre" },
              { value: "auto", label: "Auto" },
            ]}
          />
        </DropdownSection>
        <DropdownSeparator />
        <DropdownItem onClick={fn()} icon={<LogOut {...icon} />}>
          Se déconnecter
        </DropdownItem>
      </Dropdown>
    );
  },
});

export const Choice = meta.story({
  name: "Choix (filtre)",
  render: function Render() {
    const [value, setValue] = useState("all");
    const options = [
      { value: "all", label: "Tous les domaines" },
      { value: "linear-algebra", label: "Algèbre linéaire" },
      { value: "topology", label: "Topologie" },
    ];
    return (
      <Dropdown
        label="Domaine"
        defaultOpen
        trigger={(props) => (
          <IconButton aria-label="Domaine" icon={<Settings size={20} strokeWidth={1.75} />} {...props} />
        )}
      >
        {(close) =>
          options.map((o) => (
            <DropdownItem
              key={o.value}
              selected={value === o.value}
              onClick={() => {
                setValue(o.value);
                close();
              }}
            >
              {o.label}
            </DropdownItem>
          ))
        }
      </Dropdown>
    );
  },
});

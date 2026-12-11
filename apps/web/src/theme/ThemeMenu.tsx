import { DeviceDesktopIcon, MoonIcon, SunIcon, type Icon } from "@primer/octicons-react";
import { ActionList, ActionMenu, IconButton } from "@primer/react";
import type { ColorModePreference } from "./useColorMode.ts";

const OPTIONS: { value: ColorModePreference; label: string; icon: Icon }[] = [
  { value: "auto", label: "Système", icon: DeviceDesktopIcon },
  { value: "day", label: "Clair", icon: SunIcon },
  { value: "night", label: "Sombre", icon: MoonIcon },
];

type Props = {
  mode: ColorModePreference;
  onChange: (mode: ColorModePreference) => void;
};

export function ThemeMenu({ mode, onChange }: Props) {
  const current = OPTIONS.find((o) => o.value === mode) ?? OPTIONS[0]!;

  return (
    <ActionMenu>
      <ActionMenu.Anchor>
        <IconButton icon={current.icon} aria-label={`Thème : ${current.label}`} variant="invisible" />
      </ActionMenu.Anchor>
      <ActionMenu.Overlay width="small">
        <ActionList selectionVariant="single">
          {OPTIONS.map(({ value, label, icon: OptionIcon }) => (
            <ActionList.Item key={value} selected={value === mode} onSelect={() => onChange(value)}>
              <ActionList.LeadingVisual>
                <OptionIcon />
              </ActionList.LeadingVisual>
              {label}
            </ActionList.Item>
          ))}
        </ActionList>
      </ActionMenu.Overlay>
    </ActionMenu>
  );
}

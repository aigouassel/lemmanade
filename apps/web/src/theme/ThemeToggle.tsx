import { IconButton } from "@lemmanade/ui";
import { Moon, Sun } from "lucide-react";
import type { ColorModePreference, ResolvedTheme } from "./useColorMode.ts";

/**
 * The header's one-tap switch: shows the moon in light, the sun in dark. Tapping it pins the
 * other theme; "Auto" (follow the OS) stays available in the account menu.
 */
export function ThemeToggle({ theme, onChange }: { theme: ResolvedTheme; onChange: (mode: ColorModePreference) => void }) {
  const toDark = theme === "light";
  return (
    <IconButton
      aria-label={toDark ? "Passer au thème sombre" : "Passer au thème clair"}
      icon={toDark ? <Moon size={20} strokeWidth={1.75} aria-hidden="true" /> : <Sun size={20} strokeWidth={1.75} aria-hidden="true" />}
      onClick={() => onChange(toDark ? "night" : "day")}
    />
  );
}

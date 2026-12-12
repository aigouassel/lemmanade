import { Button, Dialog, SegmentedControl, Switch } from "@lemmanade/ui";
import { DEFAULT_PREFERENCES, type DisplayPreferences, type SystemDisplay } from "./displayPreferences.ts";
import styles from "./DisplayDialog.module.css";

type Props = {
  open: boolean;
  onClose: () => void;
  preferences: DisplayPreferences;
  /** What the device asks for: shown by the switches while the reader has not chosen. */
  system: SystemDisplay;
  onChange: (change: Partial<DisplayPreferences>) => void;
  onReset: () => void;
};

/**
 * The "Affichage" dialog: theme and text size on one side, the vision adaptations (switches)
 * on the other. Every choice applies at once, behind the dialog, on this device only.
 */
export function DisplayDialog({ open, onClose, preferences, system, onChange, onReset }: Props) {
  const isDefault = (Object.keys(DEFAULT_PREFERENCES) as Array<keyof DisplayPreferences>).every(
    (key) => preferences[key] === DEFAULT_PREFERENCES[key],
  );

  return (
    <Dialog
      open={open}
      onClose={onClose}
      width="wide"
      title="Affichage"
      description="Les réglages s’appliquent tout de suite, sur cet appareil seulement."
      footer={
        <>
          <Button variant="invisible" onClick={onReset} disabled={isDefault}>
            Réinitialiser
          </Button>
          <Button variant="primary" onClick={onClose}>
            Fermer
          </Button>
        </>
      }
    >
      <div className={styles.columns}>
        <div className={styles.column}>
          <SegmentedControl
            label="Thème"
            hint="Auto suit le réglage de l’appareil."
            value={preferences.theme}
            onChange={(theme) => onChange({ theme })}
            options={[
              { value: "auto", label: "Auto" },
              { value: "day", label: "Clair" },
              { value: "night", label: "Sombre" },
            ]}
          />
          <SegmentedControl
            label="Taille du texte"
            hint="Tous les textes, titres compris."
            value={preferences.textSize}
            onChange={(textSize) => onChange({ textSize })}
            options={[
              { value: "small", label: "Petite" },
              { value: "normal", label: "Normale" },
              { value: "large", label: "Grande" },
              { value: "x-large", label: "Très grande" },
            ]}
          />
        </div>
        <div className={styles.column}>
          <Switch
            label="Contraste renforcé"
            hint="Textes secondaires plus foncés, filets plus visibles, liens soulignés."
            checked={preferences.moreContrast ?? system.moreContrast}
            onChange={(moreContrast) => onChange({ moreContrast })}
          />
          <Switch
            label="Animations réduites"
            hint={
              system.reducedMotion
                ? "Déjà demandé par le réglage de l’appareil."
                : "Ni logo animé, ni transitions, ni défilement doux."
            }
            checked={preferences.reducedMotion || system.reducedMotion}
            disabled={system.reducedMotion}
            onChange={(reducedMotion) => onChange({ reducedMotion })}
          />
          <Switch
            label="Daltonien friendly"
            hint="Des couleurs de domaines qui restent distinctes en deutéranopie, protanopie et tritanopie."
            checked={preferences.colorBlind}
            onChange={(colorBlind) => onChange({ colorBlind })}
          />
        </div>
      </div>
    </Dialog>
  );
}

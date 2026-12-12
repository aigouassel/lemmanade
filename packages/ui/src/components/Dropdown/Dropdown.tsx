import { Check } from "lucide-react";
import { useEffect, useEffectEvent, useId, useRef, useState, type ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./Dropdown.module.css";

export type DropdownProps = {
  /** Renders the trigger; spread `props` on a button (IconButton works). */
  trigger: (props: {
    "aria-expanded": boolean;
    "aria-controls": string;
    onClick: () => void;
    ref: (element: HTMLButtonElement | null) => void;
  }) => ReactNode;
  /** Names the panel for screen readers ("Menu du compte"). */
  label: string;
  /** Panel content: DropdownSection, DropdownItem, DropdownSeparator. */
  children: ReactNode | ((close: () => void) => ReactNode);
  /** Controlled mode; otherwise the dropdown keeps its own state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Uncontrolled mode: open on first render. */
  defaultOpen?: boolean;
  /**
   * `end` (default): a fixed-width panel aligned on the trigger's right edge (an account menu).
   * `stretch`: the panel as wide as the trigger, scrolling past a height (a list of choices).
   */
  placement?: "end" | "stretch";
  className?: string;
};

/**
 * A disclosure: a button that shows a panel of links and controls under it.
 * Not an ARIA "menu", on purpose: the panel mixes links with a theme switch, which a
 * role="menu" may not contain. So Tab moves through it, and Escape or a click outside
 * closes it and gives focus back to the trigger.
 */
export function Dropdown({
  trigger,
  label,
  children,
  open: controlledOpen,
  onOpenChange,
  defaultOpen = false,
  placement = "end",
  className,
}: DropdownProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const close = () => setOpen(false);

  // Effect events read the latest props without re-subscribing the listeners on each render.
  const onPointerDown = useEffectEvent((event: PointerEvent) => {
    if (!rootRef.current?.contains(event.target as Node)) close();
  });
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    close();
    triggerRef.current?.focus();
  });

  useEffect(() => {
    if (!open) return;
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cx(styles.root, className)}>
      {trigger({
        "aria-expanded": open,
        "aria-controls": panelId,
        onClick: () => setOpen(!open),
        ref: (element) => {
          triggerRef.current = element;
        },
      })}
      <nav id={panelId} aria-label={label} hidden={!open} className={cx(styles.panel, placement === "stretch" && styles.stretch)}>
        {typeof children === "function" ? children(close) : children}
      </nav>
    </div>
  );
}

/** A non-interactive block in the panel ("Connecté·e en tant que…", the theme switch). */
export function DropdownSection({ children }: { children: ReactNode }) {
  return <div className={styles.section}>{children}</div>;
}

export function DropdownSeparator() {
  return <div role="separator" className={styles.separator} />;
}

export type DropdownItemProps = {
  icon?: ReactNode;
  children: ReactNode;
} & (
  | { href: string; onClick?: () => void; selected?: undefined }
  | {
      href?: undefined;
      onClick: () => void;
      /**
       * A choice among the rows (a filter): the selected one shows a check mark and is
       * announced as pressed. Leave it out on a plain action row.
       */
      selected?: boolean;
    }
);

/** A row of the panel: a link with `href`, a button with only `onClick` ("Se déconnecter"). */
export function DropdownItem({ icon, children, href, onClick, selected }: DropdownItemProps) {
  const Link = useLinkComponent();
  if (href !== undefined) {
    return (
      <Link href={href} className={styles.item} {...(onClick ? { onClick } : {})}>
        {icon}
        {children}
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={styles.item}
      onClick={onClick}
      {...(selected !== undefined ? { "aria-pressed": selected } : {})}
    >
      {icon}
      {children}
      {selected && <Check size={18} strokeWidth={1.75} aria-hidden="true" className={styles.check} />}
    </button>
  );
}

import { createContext, useContext, type ReactNode } from "react";
import { createPortal } from "react-dom";

/*
 * A second navigation bar, right under the app header and full width: a page that needs one
 * (discovery) portals its content into the slot the app shell renders there.
 */

/** The slot element, set by the app shell once mounted. */
export const SubnavSlotContext = createContext<HTMLElement | null>(null);

/** Renders `children` in the second navigation bar (nothing until the slot is mounted). */
export function Subnav({ children }: { children: ReactNode }) {
  const slot = useContext(SubnavSlotContext);
  return slot ? createPortal(children, slot) : null;
}

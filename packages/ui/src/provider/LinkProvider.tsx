import { createContext, useContext, type AnchorHTMLAttributes, type ComponentType, type ReactNode, type Ref } from "react";

/**
 * The design system renders links (registry rows, menu items, banner actions) without
 * knowing the app's router. By default it draws a plain <a>; the app hands in its own
 * component once, at the root:
 *
 *   <LinkProvider component={RouterAnchor}>…</LinkProvider>
 *
 * where RouterAnchor maps `href` to the router's `to`. Client-side navigation then works
 * everywhere in the design system, and the package keeps no dependency on a router.
 */
export type LinkComponentProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
};

export type LinkComponent = ComponentType<LinkComponentProps>;

function PlainAnchor({ ref, ...props }: LinkComponentProps) {
  return <a ref={ref} {...props} />;
}

const LinkContext = createContext<LinkComponent>(PlainAnchor);

export function LinkProvider({ component, children }: { component: LinkComponent; children: ReactNode }) {
  return <LinkContext.Provider value={component}>{children}</LinkContext.Provider>;
}

/** The link component to render an internal link with. External links stay plain <a>. */
export function useLinkComponent(): LinkComponent {
  return useContext(LinkContext);
}

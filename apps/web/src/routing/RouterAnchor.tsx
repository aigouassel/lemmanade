import type { LinkComponentProps } from "@terramath/ui";
import { Link } from "react-router";

/**
 * The design system's links, through React Router: given once to <LinkProvider>, it makes
 * every internal link of @terramath/ui navigate client-side (no full page reload).
 */
export function RouterAnchor({ href, ...rest }: LinkComponentProps) {
  return <Link to={href} {...rest} />;
}

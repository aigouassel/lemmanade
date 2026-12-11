import type { LinkComponentProps } from "@lemmanade/ui";
import { Link } from "react-router";

/**
 * The design system's links, through React Router: given once to <LinkProvider>, it makes
 * every internal link of @lemmanade/ui navigate client-side (no full page reload).
 */
export function RouterAnchor({ href, ...rest }: LinkComponentProps) {
  return <Link to={href} {...rest} />;
}

import "katex/dist/katex.min.css";
import Markdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { displayMathOnOwnLines } from "./displayMath.ts";
import styles from "./MathText.module.css";

/*
 * Renders text written by Claude or by the user: Markdown with LaTeX between $…$ and $$…$$.
 * Safe by default: react-markdown never renders raw HTML (no rehype-raw), and drops
 * dangerous link protocols; KaTeX runs with `trust: false`, so \href and friends are off.
 * A malformed formula is shown in red instead of breaking the page (`throwOnError: false`).
 * Typography comes from the design system: use <Md> (a Prose around it, with its tone); bare
 * MathText only goes in a slot that brings its own typography (a conversation message, a preview).
 */
export function MathText({ children, className }: { children: string; className?: string | undefined }) {
  return (
    <div className={className ? `${styles.text} ${className}` : styles.text}>
      <Markdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: "ignore", trust: false }]]}
        components={{ a: (props) => <a {...props} target="_blank" rel="noreferrer" /> }}
      >
        {displayMathOnOwnLines(children)}
      </Markdown>
    </div>
  );
}

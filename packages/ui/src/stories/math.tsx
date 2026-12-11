import "katex/dist/katex.min.css";
import katex from "katex";

/*
 * Story-only helper: real KaTeX output, so the stories show formulas the way the app does.
 * The design system itself never imports KaTeX (it is a devDependency): the app renders
 * the math and hands the result to Prose, AnswerField, QuestionCard…
 */
export function M({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, { displayMode: display, throwOnError: false });
  return display ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

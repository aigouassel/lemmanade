/**
 * A Markdown document cut into what a page lays out with the design system: the `# title`
 * (a PageTitle), the intro before the first `## ` heading, then one section per `## ` heading
 * (a SectionTitle over a Prose). Headings are kept as plain text: LaTeX in a heading is not
 * rendered. Lines inside fenced code blocks never count as headings.
 */
export type MarkdownSections = {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export function splitMarkdownSections(markdown: string): MarkdownSections {
  let title = "";
  const intro: string[] = [];
  const sections: { heading: string; lines: string[] }[] = [];
  let inFence = false;

  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const current = sections.at(-1);
    if (!inFence && !title && sections.length === 0 && line.startsWith("# ")) {
      title = line.slice(2).trim();
    } else if (!inFence && line.startsWith("## ")) {
      sections.push({ heading: line.slice(3).trim(), lines: [] });
    } else if (current) {
      current.lines.push(line);
    } else {
      intro.push(line);
    }
  }

  return {
    title,
    intro: intro.join("\n").trim(),
    sections: sections.map(({ heading, lines }) => ({ heading, body: lines.join("\n").trim() })),
  };
}

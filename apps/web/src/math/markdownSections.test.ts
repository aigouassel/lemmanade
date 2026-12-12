import { describe, expect, it } from "vitest";
import lemonDoc from "../../../../docs/citron-mathematique.md?raw";
import { splitMarkdownSections } from "./markdownSections.ts";

describe("splitMarkdownSections", () => {
  it("cuts the title, the intro and one section per level-2 heading", () => {
    const doc = ["# Title", "", "*Intro.*", "", "## One", "", "First.", "", "## Two", "", "$$x$$"].join("\n");
    expect(splitMarkdownSections(doc)).toEqual({
      title: "Title",
      intro: "*Intro.*",
      sections: [
        { heading: "One", body: "First." },
        { heading: "Two", body: "$$x$$" },
      ],
    });
  });

  it("keeps level-3 headings and fenced code inside their section", () => {
    const doc = ["# T", "## A", "### Sub", "```", "## not a heading", "```"].join("\n");
    expect(splitMarkdownSections(doc).sections).toEqual([
      { heading: "A", body: "### Sub\n```\n## not a heading\n```" },
    ]);
  });

  it("works without a title or sections", () => {
    expect(splitMarkdownSections("Just text.")).toEqual({ title: "", intro: "Just text.", sections: [] });
  });

  it("reads the lemon document shown on /citron", () => {
    const { title, intro, sections } = splitMarkdownSections(lemonDoc);
    expect(title).toBe("Le citron, objet mathématique");
    expect(intro).not.toBe("");
    expect(sections).toHaveLength(7);
    expect(sections.every(({ body }) => body !== "")).toBe(true);
  });
});

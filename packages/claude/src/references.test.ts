import { describe, expect, it } from "vitest";
import { collectSeenUrls, keepSeenReferences, MAX_REFERENCES, normalizeUrl } from "./references.ts";

const ref = (url: string) => ({ title: "T", url, source: "S", scope: "topic", note: "N" });

describe("normalizeUrl", () => {
  it("drops the fragment and the trailing slash", () => {
    expect(normalizeUrl("https://fr.wikipedia.org/wiki/Groupe/#Définition")).toBe("https://fr.wikipedia.org/wiki/Groupe");
  });

  it("rejects anything that isn't an http(s) URL", () => {
    expect(normalizeUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeUrl("not a url")).toBeNull();
  });
});

describe("collectSeenUrls", () => {
  it("collects URLs from search and fetch results, never from Claude's own blocks", () => {
    const seen = new Set<string>();
    collectSeenUrls(
      [
        { type: "text", text: "See https://invented.example/a", citations: [{ url: "https://invented.example/b" }] },
        { type: "server_tool_use", name: "web_fetch", input: { url: "https://invented.example/c" } },
        { type: "web_search_tool_result", content: [{ type: "web_search_result", url: "https://a.example/x/" }] },
        { type: "web_fetch_tool_result", content: { type: "web_fetch_result", url: "https://b.example/y" } },
      ],
      seen,
    );

    expect([...seen].sort()).toEqual(["https://a.example/x", "https://b.example/y"]);
  });
});

describe("keepSeenReferences", () => {
  const seen = new Set(["https://a.example/x", "https://b.example/y"]);

  it("keeps only references whose URL was seen", () => {
    const kept = keepSeenReferences([ref("https://a.example/x/"), ref("https://invented.example/z")], seen);

    expect(kept.map((r) => r.url)).toEqual(["https://a.example/x/"]);
  });

  it("drops duplicates and malformed references", () => {
    const kept = keepSeenReferences(
      [ref("https://a.example/x"), ref("https://a.example/x#top"), { url: "https://b.example/y" }],
      seen,
    );

    expect(kept).toHaveLength(1);
  });

  it(`keeps at most ${MAX_REFERENCES}`, () => {
    const many = Array.from({ length: 6 }, (_, i) => `https://c.example/${i}`);

    expect(keepSeenReferences(many.map(ref), new Set(many))).toHaveLength(MAX_REFERENCES);
  });
});

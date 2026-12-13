import { REFERENCE_SCOPES, type Reference } from "@lemmanade/domain/quiz";
import { z } from "zod";

/** A reference as Claude hands it in, checked before it is kept. */
const SubmittedReference = z.object({
  title: z.string(),
  url: z.url(),
  source: z.string(),
  scope: z.enum(REFERENCE_SCOPES),
  note: z.string().optional(),
});

/*
 * "Never show an invented URL" (docs/petit-lemme.md), enforced by code: a reference is kept
 * only if its URL came back from Anthropic's servers in a web search or web fetch result.
 * What Claude writes itself (its text, its tool inputs) never counts as "seen".
 */

export const MAX_REFERENCES = 4;

/** Comparable form of a URL: no fragment, no trailing slash. `null` if it isn't an http(s) URL. */
export function normalizeUrl(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  url.hash = "";
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) url.pathname = url.pathname.slice(0, -1);
  return url.href;
}

/**
 * Adds to `seen` every `url` field found inside server tool *result* blocks
 * (`web_search_tool_result`, `web_fetch_tool_result`, …) of a response.
 */
export function collectSeenUrls(content: readonly unknown[], seen: Set<string>): void {
  const walk = (node: unknown): void => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (typeof node !== "object" || node === null) return;
    for (const [key, value] of Object.entries(node)) {
      if (key === "url" && typeof value === "string") {
        const url = normalizeUrl(value);
        if (url) seen.add(url);
      } else {
        walk(value);
      }
    }
  };
  for (const block of content) {
    if (typeof block === "object" && block !== null && "type" in block && String(block.type).endsWith("_tool_result")) {
      walk(block);
    }
  }
}

/** Keeps the valid references whose URL was seen, without duplicates, at most MAX_REFERENCES. */
export function keepSeenReferences(candidates: readonly unknown[], seen: ReadonlySet<string>): Reference[] {
  const kept = new Map<string, Reference>();
  for (const candidate of candidates) {
    const parsed = SubmittedReference.safeParse(candidate);
    if (!parsed.success) continue;
    const url = normalizeUrl(parsed.data.url);
    if (url && seen.has(url) && !kept.has(url)) kept.set(url, parsed.data);
  }
  return [...kept.values()].slice(0, MAX_REFERENCES);
}

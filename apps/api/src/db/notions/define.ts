import type { Domain } from "@lemmanade/shared";
import type { NotionSource } from "../../notions/graph.ts";

/** For titles with LaTeX: backslashes stay as written. */
export const r = String.raw;

/** The notions of one domain: each file lists its own, and names the others by slug. */
export function inDomain(domain: Domain, notions: Omit<NotionSource, "domain">[]): NotionSource[] {
  return notions.map((n) => ({ ...n, domain }));
}

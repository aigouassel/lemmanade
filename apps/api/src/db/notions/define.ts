import type { Domain } from "@lemmanade/shared";
import type { NotionSource } from "@lemmanade/domain/study";

/**
 * The notions of one domain: each file lists its own, and names the others by slug.
 *
 * A slug is unique across the whole graph, every domain included, and never changes once
 * synced. Make it precise enough never to become ambiguous: `permutation-signature`, not
 * `signature` (a quadratic form has one too); `open-mapping-banach` and
 * `open-mapping-holomorphic` for two theorems that share a name.
 */
export function inDomain(domain: Domain, notions: Omit<NotionSource, "domain">[]): NotionSource[] {
  return notions.map((n) => ({ ...n, domain }));
}

import { NotionDetail } from "@lemmanade/shared";
import { keys } from "../data/keys.ts";
import { usePublicResource } from "../usePublicResource.ts";

/** A notion, its neighbours and its sheets, from the public API. */
export function useNotion(slug: string) {
  return usePublicResource(keys.notion(slug), `/notions/${encodeURIComponent(slug)}`, (body) => NotionDetail.parse(body));
}

import { NotionDetail } from "@terramath/sdk";
import { usePublicResource } from "../usePublicResource.ts";
import { keys } from "@terramath/sdk/cache";

/** A notion, its neighbours and its sheets, from the public API. */
export function useNotion(slug: string) {
  return usePublicResource(keys.notion(slug), `/notions/${encodeURIComponent(slug)}`, (body) => NotionDetail.parse(body));
}

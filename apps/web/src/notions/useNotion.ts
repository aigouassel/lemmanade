import { NotionDetail } from "@lemmanade/shared";
import { usePublicResource } from "../usePublicResource.ts";

/** A notion, its neighbours and its sheets, from the public API. */
export function useNotion(slug: string) {
  return usePublicResource(`/notions/${encodeURIComponent(slug)}`, (body) => NotionDetail.parse(body));
}

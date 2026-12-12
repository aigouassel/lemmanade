import { SheetDetail } from "@lemmanade/shared";
import { usePublicResource } from "../usePublicResource.ts";

/** A sheet of the bank and its notion, from the public API. */
export function useSheet(id: string) {
  return usePublicResource(`/sheets/${encodeURIComponent(id)}`, (body) => SheetDetail.parse(body));
}

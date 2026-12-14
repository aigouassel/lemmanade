import { SheetDetail } from "@terramath/sdk";
import { usePublicResource } from "../usePublicResource.ts";
import { keys } from "@terramath/sdk/cache";

/** A sheet of the bank and its notion, from the public API. */
export function useSheet(id: string) {
  return usePublicResource(keys.sheet(id), `/sheets/${encodeURIComponent(id)}`, (body) => SheetDetail.parse(body));
}

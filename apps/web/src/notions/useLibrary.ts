import { SheetLibrary } from "@lemmanade/shared";
import { usePublicResource } from "../usePublicResource.ts";

/** Every sheet of the bank, from the public API. */
export function useLibrary() {
  return usePublicResource("/sheets", (body) => SheetLibrary.parse(body));
}

import { SheetLibrary } from "@lemmanade/shared";
import { keys } from "../data/keys.ts";
import { usePublicResource } from "../usePublicResource.ts";

/** Every sheet of the bank, from the public API. */
export function useLibrary() {
  return usePublicResource(keys.library(), "/sheets", (body) => SheetLibrary.parse(body));
}

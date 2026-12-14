import { SheetLibrary } from "@terramath/sdk";
import { usePublicResource } from "../usePublicResource.ts";
import { keys } from "@terramath/sdk/cache";

/** Every sheet of the bank, from the public API. */
export function useLibrary() {
  return usePublicResource(keys.library(), "/sheets", (body) => SheetLibrary.parse(body));
}

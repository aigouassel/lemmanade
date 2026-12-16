import { Exercise } from "@terramath/sdk";
import { keys } from "@terramath/sdk/cache";
import { usePublicResource } from "../usePublicResource.ts";

/** An exercise (a verified bank question, with its solution and notions), from the public API. */
export function useExercise(id: string) {
  return usePublicResource(keys.exercise(id), `/exercises/${encodeURIComponent(id)}`, (body) => Exercise.parse(body));
}

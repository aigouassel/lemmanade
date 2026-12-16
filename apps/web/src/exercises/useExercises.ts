import { ExerciseList } from "@terramath/sdk";
import { keys } from "@terramath/sdk/cache";
import { usePublicResource } from "../usePublicResource.ts";

/** Every exercise of the bank (verified questions, statements only), from the public API. */
export function useExercises() {
  return usePublicResource(keys.exercises(), "/exercises", (body) => ExerciseList.parse(body));
}

import { StudentOut, type Level } from "@lemmanade/shared";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest } from "../api.ts";
import { authClient } from "../auth/client.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type StudentState =
  /** Nobody is signed in: no student, nothing tailored. */
  | { kind: "visitor" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; student: StudentOut };

/**
 * The signed-in user as a student: the level they identify with, and the action that declares
 * it. Shared through the cache by the settings, the welcome dialog and the map. Asks nothing
 * for a visitor. `declareLevel` throws on failure, so the form can show the error.
 */
export function useStudent() {
  const client = useQueryClient();
  const session = authClient.useSession();
  const signedIn = !session.isPending && Boolean(session.data);
  const query = useQuery({
    queryKey: keys.student(),
    queryFn: async ({ signal }) => StudentOut.parse(await apiGet("/student", signal)),
    enabled: signedIn,
  });

  let state: StudentState;
  if (session.isPending) state = { kind: "loading" };
  else if (!signedIn) state = { kind: "visitor" };
  else {
    const read = queryState(query);
    state = read.kind === "ok" ? { kind: "ready", student: read.data } : read.kind === "missing" ? { kind: "error", message: "Profil d’étudiant introuvable." } : read;
  }

  /** Declares the level, or changes it. A declared level cannot be withdrawn. */
  const declareLevel = async (level: Level) => {
    const student = StudentOut.parse(await apiRequest("PUT", "/student/level", { body: { level } }));
    client.setQueryData(keys.student(), student);
  };

  /** The declared level, `null` for a visitor, a student without one, or while it loads. */
  const level = state.kind === "ready" ? state.student.level : null;

  return { state, level, declareLevel };
}

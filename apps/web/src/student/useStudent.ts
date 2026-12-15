import { StudentOut, type Domain, type Level } from "@terramath/sdk";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest } from "../api.ts";
import { useCurrentUser } from "../auth/useCurrentUser.ts";
import { keys } from "@terramath/sdk/cache";
import { pageState } from "../pageState.ts";

const NO_DOMAINS: Domain[] = [];

export type StudentState =
  /** Nobody is signed in: no student, nothing tailored. */
  | { kind: "visitor" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; student: StudentOut };

/**
 * The signed-in user as a student: the level they identify with, the domains they prefer, and
 * the actions that declare them. Shared through the cache by the settings, the welcome dialog
 * and the map. Asks nothing for a visitor. The actions throw on failure, so the form can show
 * the error.
 */
export function useStudent() {
  const client = useQueryClient();
  const { current } = useCurrentUser();
  const signedIn = current.kind === "signedIn";
  const query = useQuery({
    queryKey: keys.student(),
    queryFn: async ({ signal }) => StudentOut.parse(await apiGet("/student", signal)),
    enabled: signedIn,
  });

  let state: StudentState;
  if (current.kind === "loading") state = { kind: "loading" };
  else if (current.kind === "visitor") state = { kind: "visitor" };
  else {
    const read = pageState(query);
    state = read.kind === "ok" ? { kind: "ready", student: read.data } : read.kind === "missing" ? { kind: "error", message: "Profil d’étudiant introuvable." } : read;
  }

  /** Declares the level, or changes it. A declared level cannot be withdrawn. */
  const declareLevel = async (level: Level) => {
    const student = StudentOut.parse(await apiRequest("PUT", "/student/level", { body: { level } }));
    client.setQueryData(keys.student(), student);
  };

  /** Replaces the favourite domains; an empty choice withdraws them all. */
  const chooseFavouriteDomains = async (domains: Domain[]) => {
    const student = StudentOut.parse(await apiRequest("PUT", "/student/domains", { body: { domains } }));
    client.setQueryData(keys.student(), student);
  };

  /** Sets the level a domain is studied at; `null` lets it follow the student's own level again. */
  const setDomainLevel = async (domain: Domain, level: Level | null) => {
    const student = StudentOut.parse(await apiRequest("PUT", `/student/domains/${domain}/level`, { body: { level } }));
    client.setQueryData(keys.student(), student);
  };

  /** The declared level, `null` for a visitor, a student without one, or while it loads. */
  const level = state.kind === "ready" ? state.student.level : null;

  /** The favourite domains, none for a visitor, a student without any, or while they load. */
  const favouriteDomains = state.kind === "ready" ? state.student.favouriteDomains : NO_DOMAINS;

  return { state, level, favouriteDomains, declareLevel, chooseFavouriteDomains, setDomainLevel };
}

import { z } from "zod";
import { Domain, Level } from "./quiz.ts";

/*
 * The student's contract: the level a user identifies with (L1–L2, L3, M1) and the domains they
 * prefer, both declared by them. `level` is `null` when they declared none: the app is then not
 * tailored to a level. `favouriteDomains` is empty by default: no domain is then put forward.
 */

/** Response of `GET /api/student`, `PUT /api/student/level` and `PUT /api/student/domains`. */
export const StudentOut = z.object({ level: Level.nullable(), favouriteDomains: z.array(Domain) });
export type StudentOut = z.infer<typeof StudentOut>;

/** Body of `PUT /api/student/level`: the level to declare. A declared level is changed, never withdrawn. */
export const StudentLevelInput = z.object({ level: Level });
export type StudentLevelInput = z.infer<typeof StudentLevelInput>;

/** Body of `PUT /api/student/domains`: the favourite domains, replacing the previous choice; empty withdraws them. */
export const StudentDomainsInput = z.object({ domains: z.array(Domain) });
export type StudentDomainsInput = z.infer<typeof StudentDomainsInput>;

/** Error codes of the student routes, in `{ error }` bodies. */
export const STUDENT_ERRORS = {
  /** 400: not a level (`null` included: a level cannot be withdrawn). */
  invalidLevel: "invalid_level",
  /** 400: not a list of domains. */
  invalidDomains: "invalid_domains",
} as const;

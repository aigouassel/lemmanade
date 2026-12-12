import { UnknownAccountError, type ProfileRepository } from "@lemmanade/domain/account";
import type { Db } from "../../db/client.ts";
import { userProfile } from "../../db/schema.ts";

/** SQLSTATE 23503: here, `user_profile.id` missing from `neon_auth.user`. Drizzle wraps the driver error in `cause`. */
function isForeignKeyViolation(e: unknown): boolean {
  const cause = e instanceof Error && "cause" in e ? e.cause : e;
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23503";
}

/** The users' profiles in Postgres, each tied by a foreign key to its Neon Auth account. */
export function drizzleProfileRepository(db: Db): ProfileRepository {
  return {
    async ensure(userId) {
      try {
        // Idempotent: a no-op when the profile already exists (one round trip, no lock).
        await db.insert(userProfile).values({ id: userId }).onConflictDoNothing();
      } catch (e) {
        if (isForeignKeyViolation(e)) throw new UnknownAccountError();
        throw e;
      }
    },
  };
}

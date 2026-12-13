import { UnknownAccountError, type ProfileRepository } from "@lemmanade/domain/account";
import type { Db } from "../../db/client.ts";
import { userProfile } from "../../db/schema.ts";

/** SQLSTATE 23503: here, `user_profile.id` missing from `neon_auth.user`. Drizzle wraps the driver error in `cause`. */
function isForeignKeyViolation(e: unknown): boolean {
  const cause = e instanceof Error && "cause" in e ? e.cause : e;
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23503";
}

/** The users' profiles in Postgres, each tied by a foreign key to its Neon Auth account. */
export class DrizzleProfileRepository implements ProfileRepository {
  constructor(private readonly db: Db) {}

  async ensure(userId: string): Promise<boolean> {
    try {
      // Idempotent: a no-op when the profile already exists (one round trip, no lock). A row
      // comes back only when it was inserted.
      const created = await this.db.insert(userProfile).values({ id: userId }).onConflictDoNothing().returning({ id: userProfile.id });
      return created.length > 0;
    } catch (e) {
      if (isForeignKeyViolation(e)) throw new UnknownAccountError();
      throw e;
    }
  }
}

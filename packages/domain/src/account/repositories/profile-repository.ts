/** The users' profiles: one per Neon Auth account, created on its first authenticated request. */
export interface ProfileRepository {
  /**
   * Creates the profile if missing (idempotent), and tells whether it just did: the user's first
   * authenticated request. Throws UnknownAccountError if the account doesn't exist.
   */
  ensure(userId: string): Promise<boolean>;
}

/** The authenticated account no longer exists (deleted between issuing its token and now). */
export class UnknownAccountError extends Error {
  constructor() {
    super("Unknown account");
    this.name = "UnknownAccountError";
  }
}

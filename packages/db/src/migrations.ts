import { readFileSync } from "node:fs";

/** The last migration of the repository: drizzle stores its journal timestamp as `created_at`. */
export function latestMigration(): { tag: string; when: number } {
  const journal = JSON.parse(readFileSync(new URL("../drizzle/meta/_journal.json", import.meta.url), "utf8")) as {
    entries: { tag: string; when: number }[];
  };
  return journal.entries.at(-1)!;
}

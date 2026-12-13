import type { Level } from "@lemmanade/shared";

/*
 * The student's level in the app: the level a user identifies with, declared by them (settings,
 * or the welcome dialog). Once declared it can be changed, not withdrawn. Pure helpers; the data comes from useStudent.
 */

/**
 * The notions outside a student's level: the map veils them. Only the level itself counts, not
 * the ones below it. Without a level (a visitor, or a student who declared none), nothing is
 * set apart.
 */
export function outsideLevel(notions: ReadonlyArray<{ slug: string; level: Level }>, level: Level | null): Set<string> {
  if (level === null) return new Set();
  return new Set(notions.filter((n) => n.level !== level).map((n) => n.slug));
}

/** Where this browser remembers that the welcome dialog was closed. */
export const WELCOME_STORAGE_KEY = "lemmanade:student-welcome";

/**
 * Whether to greet a signed-in student with the welcome dialog: if and only if they never closed
 * it in this browser. A level already declared (elsewhere, or in the settings) does not hide it:
 * the dialog then opens on that level.
 */
export function shouldWelcome(dismissed: boolean): boolean {
  return !dismissed;
}

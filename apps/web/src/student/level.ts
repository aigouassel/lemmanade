import type { Level } from "@lemmanade/shared";

/*
 * The student's level in the app: the level a user identifies with, declared by them (settings,
 * or the welcome dialog). Pure helpers; the data comes from useStudent.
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
 * Whether to greet a signed-in student with the welcome dialog: they declared no level (on any
 * device: the level comes from the server), and never closed the dialog in this browser.
 */
export function shouldWelcome(student: { level: Level | null }, dismissed: boolean): boolean {
  return student.level === null && !dismissed;
}

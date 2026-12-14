import type { Level } from "@terramath/shared";

/*
 * The student's level in the app: the level a user identifies with, declared by them (settings,
 * or the welcome dialog). Once declared it can be changed, not withdrawn. Pure helpers; the data comes from useStudent.
 */

/**
 * The levels the map's filter starts on: the student's own, alone (not the ones below it; the
 * reader ticks them on the map to widen it). Without a level (a visitor, or a student who
 * declared none), no filter: everything shows.
 */
export function startingLevels(level: Level | null): Level[] {
  return level === null ? [] : [level];
}

/** Where this browser remembers that the welcome dialog was closed. */
export const WELCOME_STORAGE_KEY = "terramath:student-welcome";

/**
 * Whether to greet a signed-in student with the welcome dialog: if and only if they never closed
 * it in this browser. A level already declared (elsewhere, or in the settings) does not hide it:
 * the dialog then opens on that level.
 */
export function shouldWelcome(dismissed: boolean): boolean {
  return !dismissed;
}

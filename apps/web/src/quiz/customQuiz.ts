import type { Domain, Level, QuizInput } from "@terramath/sdk";

/*
 * The custom quiz form: what the student ticks, and the criteria it sends. Pure helpers; the
 * starting values come from the profile (startingQuizCriteria, in the SDK).
 */

/** What the form holds. `onlyMyLevel` overrides the ticked levels with the student's own. */
export type QuizForm = { domains: Domain[]; levels: Level[]; onlyMyLevel: boolean };

/** The list with the value added or removed. */
export function toggled<T>(list: readonly T[], value: T, on: boolean): T[] {
  return on ? (list.includes(value) ? [...list] : [...list, value]) : list.filter((v) => v !== value);
}

/** The levels the quiz will draw from: the student's own alone with `onlyMyLevel`, else the ticked ones. */
export function formLevels(form: QuizForm, level: Level | null): Level[] {
  return form.onlyMyLevel && level !== null ? [level] : form.levels;
}

/** The criteria to send, or `null` while a domain or a level is missing. */
export function formCriteria(form: QuizForm, level: Level | null): QuizInput | null {
  const levels = formLevels(form, level);
  return form.domains.length > 0 && levels.length > 0 ? { domains: form.domains, levels } : null;
}

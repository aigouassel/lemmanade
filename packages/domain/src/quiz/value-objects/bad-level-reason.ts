import { ValueObject } from "@terramath/kernel";
import { LEVELS, type Level } from "../../curriculum.ts";

/** What marks a refusal as one for the level alone, before the right level. */
const TAG = "BAD_LEVEL";
const FORMAT = /^BAD_LEVEL: (\S+)$/;

/** A refusal that claims to be for the level, without naming a level of the curriculum. */
export class MalformedBadLevelReasonError extends Error {
  constructor(readonly reason: string) {
    super(`Not a "${TAG}: <level>" reason: ${reason}`);
    this.name = "MalformedBadLevelReasonError";
  }
}

export type BadLevelReasonProperties = { level: Level };

/**
 * The reason of a refusal for the level alone, written exactly `BAD_LEVEL: <level>`: the
 * question is right, but belongs to another level, the one named. Such a question is not lost:
 * it is moved to that level and checked again (see `relevelQuestions`).
 */
export class BadLevelReason extends ValueObject<BadLevelReasonProperties, string> {
  private constructor(props: BadLevelReasonProperties) {
    super(props);
  }

  /** Whether a reason claims to be one for the level, well written or not. */
  static claims(reason: string): boolean {
    return reason.trim().startsWith(TAG);
  }

  /** The reason read from a refusal: `null` when it is not one for the level. */
  static parse(reason: string): BadLevelReason | null {
    if (!BadLevelReason.claims(reason)) return null;
    const named = FORMAT.exec(reason.trim())?.[1];
    const level = LEVELS.find((l) => l === named);
    if (!level) throw new MalformedBadLevelReasonError(reason);
    return new BadLevelReason({ level });
  }

  /** The level the question belongs to. */
  get level(): Level {
    return this.props.level;
  }

  format(): string {
    return `${TAG}: ${this.props.level}`;
  }
}

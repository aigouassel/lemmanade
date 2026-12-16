import { ValueObject } from "@terramath/kernel";
import { DOMAINS, LEVELS } from "../../curriculum.ts";
import type { Domain, Level } from "../../curriculum.ts";

/** Criteria a quiz can't be composed from: no domain, or no level. */
export class InvalidQuizCriteriaError extends Error {
  constructor(readonly problem: "no_domain" | "no_level") {
    super(problem === "no_domain" ? "A quiz needs at least one domain" : "A quiz needs at least one level");
    this.name = "InvalidQuizCriteriaError";
  }
}

/** What quiz criteria are made of: each domain and level once, in the curriculum's order. */
export type QuizCriteriaProperties = { domains: Domain[]; levels: Level[] };

/**
 * What a custom quiz is made of, a value: the domains and the levels its questions may come
 * from. Nothing of it is stored: a quiz doesn't remember it was custom.
 */
export class QuizCriteria extends ValueObject<QuizCriteriaProperties> {
  private constructor(props: QuizCriteriaProperties) {
    super(props);
  }

  /** Criteria someone chose: at least one domain and one level, repeats dropped. */
  static create({ domains, levels }: { domains: readonly Domain[]; levels: readonly Level[] }): QuizCriteria {
    if (domains.length === 0) throw new InvalidQuizCriteriaError("no_domain");
    if (levels.length === 0) throw new InvalidQuizCriteriaError("no_level");
    return QuizCriteria.restore({ domains: [...domains], levels: [...levels] });
  }

  /** Criteria already checked. */
  static restore({ domains, levels }: QuizCriteriaProperties): QuizCriteria {
    return new QuizCriteria({
      domains: DOMAINS.filter((d) => domains.includes(d)),
      levels: LEVELS.filter((l) => levels.includes(l)),
    });
  }

  /**
   * The criteria a student starts from: their favourite domains, and their level with the ones
   * below it (only their level with `onlyMyLevel`). Without favourites, every domain; without a
   * level, every level.
   */
  static fromProfile(
    profile: { level: Level | null; favouriteDomains: readonly Domain[] },
    { onlyMyLevel = false }: { onlyMyLevel?: boolean } = {},
  ): QuizCriteria {
    const domains = profile.favouriteDomains.length > 0 ? profile.favouriteDomains : DOMAINS;
    const { level } = profile;
    if (level === null) return QuizCriteria.restore({ domains: [...domains], levels: [...LEVELS] });
    const levels = onlyMyLevel ? [level] : LEVELS.slice(0, LEVELS.indexOf(level) + 1);
    return QuizCriteria.restore({ domains: [...domains], levels });
  }

  get domains(): readonly Domain[] {
    return this.props.domains;
  }

  get levels(): readonly Level[] {
    return this.props.levels;
  }

  /** Whether a question of this domain and level fits. */
  allows({ domain, level }: { domain: Domain; level: Level }): boolean {
    return this.props.domains.includes(domain) && this.props.levels.includes(level);
  }

  format(): QuizCriteriaProperties {
    return { domains: [...this.props.domains], levels: [...this.props.levels] };
  }
}

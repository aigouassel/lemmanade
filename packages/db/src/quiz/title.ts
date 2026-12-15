import { faker } from "@faker-js/faker/locale/en";

/**
 * Words a quiz's title never uses: unkind, crude, or sensitive (religion, politics, violence,
 * body). faker's lists are made for test data and have no such filter. This list is incomplete
 * by nature: add a word as soon as one is spotted.
 */
export const EXCLUDED_WORDS = new Set([
  // Unkind or crude
  "filthy",
  "mediocre",
  "dirty",
  "disgusting",
  "ugly",
  "stupid",
  "dumb",
  "idiotic",
  "foolish",
  "lazy",
  "portly",
  "plump",
  "fat",
  "obese",
  "skinny",
  "smelly",
  "nasty",
  "vile",
  "gross",
  "pathetic",
  "worthless",
  "useless",
  "hideous",
  "repulsive",
  "creepy",
  "sick",
  "sickly",
  "drunk",
  "naughty",
  "sexy",
  "kinky",
  "flirtatious",
  "voluptuous",
  "busy",
  "insidious",
  "ignorant",
  "aggressive",
  "violent",
  "sniveling",
  "lumpy",
  "tragic",
  // Sensitive
  "colonialism",
  "nun",
  "widow",
  "priest",
  "monk",
  "bishop",
  "pope",
  "church",
  "mosque",
  "temple",
  "religion",
  "god",
  "sin",
  "slave",
  "slavery",
  "racism",
  "war",
  "weapon",
  "gun",
  "bomb",
  "murder",
  "killer",
  "corpse",
  "death",
  "funeral",
  "coffin",
  "suicide",
  "abuse",
  "drug",
  "alcohol",
  "cigarette",
  "politics",
  "bourgeoisie",
  "conservative",
  "governance",
  "government",
  "lawmaker",
  "legislature",
  "minister",
  "political",
  "populist",
  "republican",
  "politician",
  "election",
  "terrorism",
  "prison",
  "genocide",
  "nazi",
  "brassiere",
  "underwear",
  "lingerie",
]);

const keep = (word: string) => !EXCLUDED_WORDS.has(word.toLowerCase());
// Filtered once, when the module loads: every draw then succeeds on the first try.
const ADJECTIVES = faker.definitions.word.adjective.filter(keep);
const NOUNS = faker.definitions.word.noun.filter(keep);

const capitalize = (word: string) =>
  word.charAt(0).toUpperCase() + word.slice(1);

/**
 * A quiz's title, drawn once at creation: "Silent Orbit". It tells apart the quizzes of the same
 * day on the quiz list; it carries no meaning.
 */
export function drawQuizTitle(): string {
  return `${capitalize(faker.helpers.arrayElement(ADJECTIVES))} ${capitalize(faker.helpers.arrayElement(NOUNS))}`;
}

/**
 * A title in the URL: "Self-reliant Brook" → "self-reliant-brook". The same rule as the
 * generated column `quiz.slug`, in Postgres (schema.ts): keep both in step.
 */
export function slugOf(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

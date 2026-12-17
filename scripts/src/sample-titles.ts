/**
 * Logs sample titles straight from faker, to judge its word lists:
 *   pnpm sample-titles
 * 20 "adjective + noun" titles, unfiltered (EXCLUDED_WORDS is not applied), then 20 song names.
 */
import { faker } from "@faker-js/faker/locale/en";

const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

console.log("Adjective + noun (unfiltered):");
for (let i = 0; i < 20; i++) console.log(`  ${capitalize(faker.word.adjective())} ${capitalize(faker.word.noun())}`);

console.log("\nSong names:");
for (let i = 0; i < 20; i++) console.log(`  ${faker.music.songName()}`);

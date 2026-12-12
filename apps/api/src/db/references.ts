import type { Reference } from "@lemmanade/shared";

/*
 * Reference helpers for hand-written bank questions. Every URL is checked by db:seed-bank
 * before anything is inserted (HTTP 200).
 */

/** A French Wikipedia article, by its exact title. */
export function wp(title: string, scope: Reference["scope"], note: string): Reference {
  return {
    title,
    url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(" ", "_"))}`,
    source: "Wikipédia",
    scope,
    note,
  };
}

/** An Exo7 lecture (Université de Lille), as a PDF: `chapter` is the part after `ch_`. */
export function exo7(chapter: string, title: string, note: string): Reference {
  return { title, url: `https://exo7.emath.fr/cours/ch_${chapter}.pdf`, source: "Exo7 (Université de Lille)", scope: "topic", note };
}

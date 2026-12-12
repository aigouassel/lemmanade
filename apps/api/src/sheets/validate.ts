import { SheetBody } from "@lemmanade/shared";

export type SheetSource = { notion: string; kind: string; content: unknown };

/** Every string inside a value, with its path ("steps.2.detail"). */
function texts(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => texts(v, path ? `${path}.${i}` : String(i)));
  if (typeof value === "object" && value !== null)
    return Object.entries(value).flatMap(([k, v]) => texts(v, path ? `${path}.${k}` : k));
  return [];
}

/**
 * What is wrong with a set of bank sheets, as messages (empty: all good). A sheet must match
 * the shared schema of its kind, belong to a known notion, be the only one of its kind for its
 * notion, and close every formula it opens (an even number of unescaped `$`).
 */
export function validateSheets(sheets: SheetSource[], knownNotions: ReadonlySet<string>): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const s of sheets) {
    const name = `${s.notion} (${s.kind})`;
    if (!knownNotions.has(s.notion)) errors.push(`${name}: unknown notion`);
    const key = `${s.notion}\n${s.kind}`;
    if (seen.has(key)) errors.push(`${name}: two sheets of this kind for this notion`);
    seen.add(key);

    const parsed = SheetBody.safeParse({ kind: s.kind, content: s.content });
    if (!parsed.success) {
      for (const issue of parsed.error.issues) errors.push(`${name}: ${issue.path.join(".")}: ${issue.message}`);
      continue;
    }
    for (const [path, text] of texts(parsed.data.content)) {
      const dollars = text.replace(/\\\$/g, "").match(/\$/g)?.length ?? 0;
      if (dollars % 2 !== 0) errors.push(`${name}: ${path}: a formula is not closed (odd number of $)`);
    }
  }
  return errors;
}

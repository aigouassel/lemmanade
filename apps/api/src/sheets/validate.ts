import { closesFormulas, sheetTexts } from "@lemmanade/domain/study";
import { SheetBody } from "@lemmanade/shared";

export type SheetSource = { notion: string; kind: string; content: unknown };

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
    for (const [path, text] of sheetTexts(parsed.data.content)) {
      if (!closesFormulas(text)) errors.push(`${name}: ${path}: a formula is not closed (odd number of $)`);
    }
  }
  return errors;
}

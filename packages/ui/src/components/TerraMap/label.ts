/**
 * A label cut into lines of at most `maxChars` characters (words are never split), at most
 * `maxLines` lines, the last one ending with "…" when the label is longer.
 */
export function wrapLabel(label: string, maxChars = 18, maxLines = 3): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of label.trim().split(/\s+/)) {
    if (line === "") line = word;
    else if (line.length + 1 + word.length <= maxChars) line += ` ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line !== "") lines.push(line);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = `${kept[maxLines - 1]!.replace(/[\s,:;.]+$/, "")}…`;
  return kept;
}

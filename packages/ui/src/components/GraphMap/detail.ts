/*
 * Semantic zoom: what the map shows depends on how close the reader is.
 *   groups  the regions and their names (the view the map opens on)
 *   nodes   each node with its label, and the edges
 *   items   closer still: room for what nodes will hold (a notion's sheets, later)
 */
export type MapDetail = "groups" | "nodes" | "items";

/** Zoom factors where the detail changes: at 0.8, two neighbours are ~110 px apart, a label's width. */
export const DETAIL_THRESHOLDS = { nodes: 0.8, items: 2 } as const;

export function detailAt(zoom: number): MapDetail {
  if (zoom >= DETAIL_THRESHOLDS.items) return "items";
  if (zoom >= DETAIL_THRESHOLDS.nodes) return "nodes";
  return "groups";
}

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

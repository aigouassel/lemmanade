/**
 * remark-math only displays `$$…$$` as a centered block when the delimiters stand on their own
 * lines; written inline, it becomes inline math. Claude and users write it both ways, and both
 * mean "display": put every `$$…$$` on its own lines first.
 */
export function displayMathOnOwnLines(text: string): string {
  return text.replace(/\$\$([\s\S]+?)\$\$/g, (_, formula: string) => `\n\n$$\n${formula.trim()}\n$$\n\n`);
}

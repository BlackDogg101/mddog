/** The "Why mddog?" comparison, shared by the table component and the Markdown export of the docs. */

export const whyColumns = ['mddog', 'Text-based terminal viewers', 'Code editor preview'];

// Each row holds one cell per column: true is yes, false is no, and a string is shown as is.
export const whyRows: { label: string; cells: (boolean | string)[] }[] = [
  { label: 'Stays in the terminal', cells: [true, true, false] },
  { label: 'Uses regular fonts, not just monospace', cells: [true, false, true] },
  { label: 'Shows headings in different sizes', cells: [true, 'Some', true] },
  { label: 'Draws diagrams and math as graphics', cells: [true, false, 'Some'] },
  { label: 'Shows images, not just links', cells: [true, 'Some', true] },
  { label: 'Reloads automatically when you save', cells: [true, 'Some', true] },
];

export const whyNote =
  'Compared in December 2026 to terminal viewers like glow, leaf, mdcat, Frogmouth, and rich-cli, and to the built-in Markdown previews in VS Code, Cursor, Zed, and JetBrains IDEs.';

/** The comparison as a Markdown table, with the note under it in italics. */
export function whyMarkdown() {
  const cell = (c: boolean | string) => (c === true ? 'Yes' : c === false ? 'No' : c);
  return [
    `| | ${whyColumns.join(' | ')} |`,
    `|---|${whyColumns.map(() => ':---:').join('|')}|`,
    ...whyRows.map((r) => `| ${r.label} | ${r.cells.map(cell).join(' | ')} |`),
    '',
    `*${whyNote}*`,
  ].join('\n');
}

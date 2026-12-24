import type { Sheet, SheetBlock, TableBlock } from '../model/sheet.js';

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: string | number): string {
  return String(value).replaceAll(/[&<>"']/g, (sign) => ESCAPES[sign] ?? sign);
}

const STYLES = `
  * { box-sizing: border-box; }
  body { margin: 0; color: #0c2136; font: 10.5pt/1.5 "Golos Text", Arial, sans-serif; }
  .organization { margin: 0 0 14pt; padding-bottom: 8pt; border-bottom: 2pt solid #00447b; color: #00447b; font-weight: 600; }
  h1 { margin: 0 0 6pt; font-size: 19pt; line-height: 1.2; letter-spacing: -0.02em; }
  h2 { margin: 16pt 0 6pt; font-size: 13pt; line-height: 1.3; break-after: avoid; }
  p { margin: 0 0 8pt; }
  .subtitle { margin-bottom: 14pt; color: #4f6275; }
  ul { margin: 0 0 8pt; padding-left: 16pt; }
  table { width: 100%; margin-bottom: 14pt; border-collapse: collapse; table-layout: fixed; font-size: 9.5pt; font-variant-numeric: tabular-nums; }
  th, td { padding: 5pt 6pt; border-bottom: 0.75pt solid #d9e2ea; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
  thead th { background: #00447b; color: #fff; overflow-wrap: normal; }
  tr { break-inside: avoid; }
`;

export function createSheetHtml(
  { title, subtitle, blocks }: Sheet,
  { fontCss, organization }: { fontCss: string; organization: string },
): string {
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(title)}</title>
  <style>${fontCss}${STYLES}</style>
</head>
<body>
  <p class="organization">${escapeHtml(organization)}</p>
  <h1>${escapeHtml(title)}</h1>
  ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ''}
  ${blocks.map(createBlock).join('\n')}
</body>
</html>`;
}

function createBlock(block: SheetBlock): string {
  switch (block.type) {
    case 'table':
      return createTable(block);
    case 'list':
      return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
    case 'heading':
      return `<h2>${escapeHtml(block.text)}</h2>`;
    case 'paragraph':
      return `<p>${escapeHtml(block.text)}</p>`;
  }
}

function createTable({ columns, rows }: TableBlock): string {
  const total = columns.reduce((sum, { width }) => sum + width, 0);
  const head = columns
    .map(({ header, width }) => {
      const share = ((width / total) * 100).toFixed(2);
      return `<th scope="col" style="width: ${share}%">${escapeHtml(header)}</th>`;
    })
    .join('');
  const body = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
    .join('');
  return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

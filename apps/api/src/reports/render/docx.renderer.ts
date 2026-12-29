import { Injectable } from '@nestjs/common';
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  Packer,
  PageNumber,
  PageOrientation,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { ORGANIZATION, type Sheet, type SheetBlock, type TableBlock } from '../model/sheet.js';
import { SheetRenderer } from './sheet-renderer.js';

const BRAND = '00447B';
const LINE = 'B4C5D5';

// Размеры листа A4 в двадцатых долях пункта: так их считает Word
const PAGE = { width: 11_906, height: 16_838, margin: 1_000 };

@Injectable()
export class DocxRenderer extends SheetRenderer {
  readonly format = 'docx';

  async render({ title, subtitle, isLandscape, blocks }: Sheet): Promise<Buffer> {
    const contentWidth = (isLandscape ? PAGE.height : PAGE.width) - PAGE.margin * 2;
    const { top, right, bottom, left } = {
      top: PAGE.margin,
      right: PAGE.margin,
      bottom: PAGE.margin,
      left: PAGE.margin,
    };

    const document = new Document({
      creator: ORGANIZATION,
      title,
      styles: {
        default: {
          document: { run: { font: 'Arial', size: 22 }, paragraph: { spacing: { after: 140 } } },
          title: {
            run: { font: 'Arial', size: 34, bold: true },
            paragraph: { spacing: { after: 100 } },
          },
          heading2: {
            run: { font: 'Arial', size: 26, bold: true, color: '0C2136' },
            paragraph: { spacing: { before: 240, after: 100 } },
          },
        },
      },
      sections: [
        {
          properties: {
            page: {
              size: {
                width: PAGE.width,
                height: PAGE.height,
                orientation: isLandscape ? PageOrientation.LANDSCAPE : PageOrientation.PORTRAIT,
              },
              margin: { top, right, bottom, left },
            },
          },
          footers: { default: createFooter() },
          children: [
            new Paragraph({ text: title, heading: HeadingLevel.TITLE }),
            ...(subtitle ? [new Paragraph(subtitle)] : []),
            ...blocks.flatMap((block) => createBlock(block, contentWidth)),
          ],
        },
      ],
    });
    return Packer.toBuffer(document);
  }
}

function createFooter() {
  return new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          new TextRun({ size: 18, children: [`${ORGANIZATION}, страница `, PageNumber.CURRENT] }),
        ],
      }),
    ],
  });
}

function createBlock(block: SheetBlock, contentWidth: number): (Paragraph | Table)[] {
  switch (block.type) {
    case 'table':
      return [createTable(block, contentWidth), new Paragraph('')];
    case 'list':
      return block.items.map((text) => new Paragraph({ text, bullet: { level: 0 } }));
    case 'heading':
      return [new Paragraph({ text: block.text, heading: HeadingLevel.HEADING_2 })];
    case 'paragraph':
      return [new Paragraph(block.text)];
  }
}

function createTable({ columns, rows }: TableBlock, contentWidth: number) {
  const total = columns.reduce((sum, { width }) => sum + width, 0);
  const widths = columns.map(({ width }) => Math.round((width / total) * contentWidth));
  const line = { style: BorderStyle.SINGLE, size: 4, color: LINE };

  const createRow = (values: (string | number)[], isHeader: boolean) =>
    new TableRow({
      tableHeader: isHeader,
      cantSplit: true,
      children: values.map(
        (value, index) =>
          new TableCell({
            width: { size: widths[index] ?? 0, type: WidthType.DXA },
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
            shading: isHeader ? { type: ShadingType.CLEAR, fill: BRAND } : undefined,
            children: [
              new Paragraph({
                spacing: { after: 0 },
                children: [
                  new TextRun({
                    text: String(value),
                    size: 20,
                    bold: isHeader,
                    color: isHeader ? 'FFFFFF' : undefined,
                  }),
                ],
              }),
            ],
          }),
      ),
    });

  return new Table({
    columnWidths: widths,
    width: { size: contentWidth, type: WidthType.DXA },
    borders: {
      top: line,
      bottom: line,
      left: line,
      right: line,
      insideHorizontal: line,
      insideVertical: line,
    },
    rows: [
      createRow(
        columns.map(({ header }) => header),
        true,
      ),
      ...rows.map((row) => createRow(row, false)),
    ],
  });
}

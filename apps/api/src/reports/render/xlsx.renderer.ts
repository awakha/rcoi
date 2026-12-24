import { Injectable } from '@nestjs/common';
import ExcelJS from 'exceljs';
import { ORGANIZATION, type Sheet, type TableBlock } from '../model/sheet.js';
import { SheetRenderer } from './sheet-renderer.js';

const BRAND = 'FF00447B';
const LINE = 'FFD9E2EA';
const TOTAL_WIDTH = 110;

@Injectable()
export class XlsxRenderer extends SheetRenderer {
  readonly format = 'xlsx';

  async render({ title, subtitle, isLandscape, blocks }: Sheet): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = ORGANIZATION;
    const worksheet = workbook.addWorksheet('Лист 1', {
      pageSetup: {
        paperSize: 9,
        orientation: isLandscape ? 'landscape' : 'portrait',
        fitToPage: true,
        fitToHeight: 0,
      },
    });
    const tables = blocks.filter((block) => block.type === 'table');
    setWidths(worksheet, tables);

    worksheet.addRow([title]).font = { bold: true, size: 14 };
    if (subtitle) worksheet.addRow([subtitle]);
    worksheet.addRow([]);

    for (const block of blocks) {
      if (block.type === 'table') addTable(worksheet, block, tables.length === 1);
      else if (block.type === 'list')
        block.items.forEach((item) => addText(worksheet, `• ${item}`));
      else addText(worksheet, block.text, block.type === 'heading');
    }
    return Buffer.from(await workbook.xlsx.writeBuffer());
  }
}

function setWidths(worksheet: ExcelJS.Worksheet, tables: TableBlock[]) {
  const widest = tables.toSorted((a, b) => b.columns.length - a.columns.length)[0];
  const widths = widest?.columns.map(({ width }) => width) ?? [1];
  const total = widths.reduce((sum, width) => sum + width, 0);

  widths.forEach((width, index) => {
    worksheet.getColumn(index + 1).width = Math.max(12, (width / total) * TOTAL_WIDTH);
  });
}

function addText(worksheet: ExcelJS.Worksheet, text: string, isBold = false) {
  const row = worksheet.addRow([text]);
  row.font = { bold: isBold };
  // Длинный текст переносится, только если под него есть вся ширина листа
  if (worksheet.columnCount <= 1) row.alignment = { wrapText: true, vertical: 'top' };
}

/** Значения записываются как текст и числа, поэтому введённое «=ФОРМУЛА» не выполнится */
function addTable(worksheet: ExcelJS.Worksheet, table: TableBlock, isOnly: boolean) {
  const header = worksheet.addRow(table.columns.map((column) => column.header));
  header.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: BRAND } };
    cell.alignment = { vertical: 'middle', wrapText: true };
  });

  for (const values of table.rows) {
    worksheet.addRow(values).eachCell((cell) => {
      cell.border = { bottom: { style: 'thin', color: { argb: LINE } } };
      cell.alignment = { vertical: 'top', horizontal: 'left', wrapText: true };
    });
  }

  if (isOnly) {
    worksheet.views = [{ state: 'frozen', ySplit: header.number }];
    worksheet.autoFilter = {
      from: { row: header.number, column: 1 },
      to: { row: header.number, column: table.columns.length },
    };
  }
  worksheet.addRow([]);
}

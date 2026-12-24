import { readFile } from 'node:fs/promises';
import {
  Injectable,
  Logger,
  type OnModuleDestroy,
  ServiceUnavailableException,
} from '@nestjs/common';
import puppeteer, { type Browser } from 'puppeteer-core';
import { env } from '../../config/env.js';
import { ORGANIZATION, type Sheet } from '../model/sheet.js';
import { findBrowser } from './browser-path.js';
import { createLimiter } from './limiter.js';
import { createSheetHtml } from './sheet-html.js';
import { SheetRenderer } from './sheet-renderer.js';

const FONT_FILES = ['golos-text-cyrillic-wght-normal.woff2', 'golos-text-latin-wght-normal.woff2'];

const FOOTER = `<div style="width: 100%; padding: 0 14mm; color: #4f6275; font: 8px Arial; text-align: right">
  Страница <span class="pageNumber"></span> из <span class="totalPages"></span>
</div>`;

/** Печатает страницу в PDF. Браузер запускается один раз и обслуживает все запросы */
@Injectable()
export class PdfRenderer extends SheetRenderer implements OnModuleDestroy {
  readonly format = 'pdf';

  private readonly logger = new Logger(PdfRenderer.name);
  private readonly limit = createLimiter(2);
  private browser?: Promise<Browser>;
  private fontCss?: Promise<string>;

  render(sheet: Sheet): Promise<Buffer> {
    return this.limit(() => this.print(sheet));
  }

  async onModuleDestroy() {
    await (await this.browser?.catch(() => undefined))?.close();
  }

  private async print(sheet: Sheet): Promise<Buffer> {
    const browser = await this.getBrowser();
    this.fontCss ??= loadFontCss();
    const html = createSheetHtml(sheet, {
      fontCss: await this.fontCss,
      organization: ORGANIZATION,
    });

    const page = await browser.newPage();
    try {
      await page.setJavaScriptEnabled(false);
      await page.setContent(html, { waitUntil: 'load' });
      const pdf = await page.pdf({
        format: 'A4',
        landscape: sheet.isLandscape,
        margin: { top: '14mm', right: '14mm', bottom: '16mm', left: '14mm' },
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate: FOOTER,
        tagged: true,
      });
      return Buffer.from(pdf);
    } finally {
      await page.close();
    }
  }

  private async getBrowser(): Promise<Browser> {
    this.browser ??= this.launch();
    try {
      return await this.browser;
    } catch (error) {
      this.browser = undefined;
      this.logger.error(error);
      throw new ServiceUnavailableException(
        'Для PDF нужен Chrome или Edge на сервере. Файлы Word и Excel доступны без него',
      );
    }
  }

  private async launch(): Promise<Browser> {
    const executablePath = findBrowser(env.PDF_BROWSER_PATH);
    if (!executablePath) throw new Error('Не найден Chrome, Edge или Chromium');

    // В контейнере браузер работает от root, а с ним собственная песочница Chrome не запускается
    const isRoot = process.getuid?.() === 0;
    const browser = await puppeteer.launch({
      executablePath,
      args: isRoot ? ['--no-sandbox'] : [],
    });
    browser.on('disconnected', () => {
      this.browser = undefined;
    });
    return browser;
  }
}

async function loadFontCss(): Promise<string> {
  const faces = await Promise.all(
    FONT_FILES.map(async (name) => {
      const font = await readFile(
        new URL(`../../../assets/fonts/${name}`, import.meta.url),
        'base64',
      );
      const range = name.includes('cyrillic')
        ? 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116'
        : 'U+0000-00FF, U+2000-206F, U+20AC, U+2212';
      return `@font-face { font-family: "Golos Text"; font-weight: 400 900; src: url(data:font/woff2;base64,${font}) format("woff2"); unicode-range: ${range}; }`;
    }),
  );
  return faces.join('\n');
}

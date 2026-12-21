import { existsSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_INDEX_PATH = path.join(ROOT_DIR, 'dist', 'index.html');

export const PDF_TARGETS = [
  {
    lang: 'EN',
    locale: 'en-US',
    htmlLang: 'en',
    outputPath: 'dist/resume-en.pdf',
  },
  {
    lang: 'ZHT',
    locale: 'zh-TW',
    htmlLang: 'zh-Hant',
    outputPath: 'dist/resume-zh.pdf',
  },
];

export function countPdfPages(pdfBuffer) {
  const raw = Buffer.from(pdfBuffer).toString('latin1');
  if (!raw.startsWith('%PDF-')) {
    throw new Error('Invalid PDF buffer: missing %PDF- header');
  }

  const withoutStreams = raw.replace(/\bstream\r?\n[\s\S]*?endstream\b/g, '');

  const pagesCounts = [];
  for (const [dict] of withoutStreams.matchAll(/<<(?:(?!<<|>>)[\s\S])*>>/g)) {
    if (!/\/Type\s*\/Pages\b/.test(dict)) continue;
    const countMatch = dict.match(/\/Count\s+(\d+)\b/);
    if (countMatch) {
      pagesCounts.push(Number(countMatch[1]));
    }
  }

  const pageObjectCount = [
    ...withoutStreams.matchAll(/\/Type\s*\/Page\b(?!s)/g),
  ].length;

  if (pagesCounts.length === 0 || pageObjectCount === 0) {
    throw new Error(
      `Unable to parse PDF page count (/Pages counts: ${pagesCounts.length}, /Page objects: ${pageObjectCount})`,
    );
  }

  const declaredCount = Math.max(...pagesCounts);
  if (declaredCount !== pageObjectCount) {
    throw new Error(
      `PDF page count mismatch: /Pages /Count reports ${declaredCount}, found ${pageObjectCount} /Type /Page objects`,
    );
  }

  return declaredCount;
}

function resolvePreviewUrl(server) {
  const address = server.httpServer.address();
  if (!address || typeof address === 'string') {
    throw new Error('Failed to determine local Vite preview server address');
  }
  return `http://127.0.0.1:${address.port}/`;
}

async function renderTargetPdf(browser, previewUrl, target) {
  const context = await browser.newContext({
    locale: target.locale,
    colorScheme: 'light',
  });

  try {
    const page = await context.newPage();
    await page.goto(previewUrl, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    const actualHtmlLang = await page.evaluate(
      () => document.documentElement.lang,
    );
    if (actualHtmlLang !== target.htmlLang) {
      throw new Error(
        `Language mismatch for ${target.lang}: expected <html lang="${target.htmlLang}">, got "${actualHtmlLang}"`,
      );
    }

    const resolvedOutput = path.resolve(ROOT_DIR, target.outputPath);
    const pdfBuffer = await page.pdf({
      path: resolvedOutput,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });

    const pageCount = countPdfPages(pdfBuffer);
    if (pageCount !== 1) {
      throw new Error(
        `Expected ${target.outputPath} (${target.lang}) to be 1 page, got ${pageCount} pages`,
      );
    }

    const sizeKb = Math.round(pdfBuffer.length / 1024);
    console.log(
      `[pdf] ${target.lang} -> ${target.outputPath} (${pageCount} page, ${sizeKb} KB)`,
    );
  } finally {
    await context.close();
  }
}

export async function generatePdfs() {
  if (!existsSync(DIST_INDEX_PATH)) {
    throw new Error(
      'Missing dist/index.html. Run "pnpm build" before running "pnpm pdf".',
    );
  }

  let server;
  let browser;
  try {
    server = await preview({
      root: ROOT_DIR,
      preview: {
        host: '127.0.0.1',
        port: 0,
        strictPort: false,
      },
    });
    const previewUrl = resolvePreviewUrl(server);
    browser = await chromium.launch();

    for (const target of PDF_TARGETS) {
      await renderTargetPdf(browser, previewUrl, target);
    }
  } finally {
    try {
      await browser?.close();
    } finally {
      await server?.close();
    }
  }
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  existsSync(process.argv[1]) &&
  realpathSync(path.resolve(process.argv[1])) ===
    realpathSync(fileURLToPath(import.meta.url));

if (isDirectRun) {
  await generatePdfs();
}

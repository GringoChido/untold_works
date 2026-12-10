// Prints the /resume page to public/Joshua-Semolik-Resume.pdf, so the web résumé and the PDF share src/data/resume.ts.
// Usage: node scripts/build-resume-pdf.mjs [url]   (default http://127.0.0.1:3100/resume, a running Vite dev server)
import { writeFile } from 'fs/promises';
import { join } from 'path';
import puppeteer from 'puppeteer';

const url = process.argv[2] ?? 'http://127.0.0.1:3100/resume';
const out = join(import.meta.dirname, '..', 'public', 'Joshua-Semolik-Resume.pdf');

const browser = await puppeteer.launch({
  headless: true,
  executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
});
try {
  const page = await browser.newPage();
  // US Letter less 0.5in margins is 7.5in, 720 CSS px: anything wider makes Chrome shrink the whole résumé.
  await page.setViewport({ width: 720, height: 960 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForSelector('#resume-title');
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.title = 'Joshua Semolik | Résumé';
  });
  await page.emulateMediaType('print');
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  if (width > 720) throw new Error(`Print layout is ${width}px wide; it must fit 720px.`);
  const pdf = await page.pdf({ format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true });
  await writeFile(out, pdf);
  console.log(`✓ ${out} (${(pdf.length / 1024).toFixed(0)} KB) from ${url}`);
} finally {
  await browser.close();
}

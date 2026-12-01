// Renders the portfolio social preview in the orange masthead style. Run: node scripts/og-image.mjs
import puppeteer from 'puppeteer';
import { join } from 'path';

const out = join(import.meta.dirname, '..', 'public/images/joshua-semolik-portfolio-og.png');
const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&display=block">
<style>
body{margin:0;width:1200px;height:630px;background:#c96e48;color:#1f1f1b;font-family:Archivo,Arial,sans-serif;overflow:hidden;position:relative}
.meta{position:absolute;left:56px;right:56px;top:40px;display:flex;justify-content:space-between;font-size:17px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.meta span:last-child::before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;background:#1f1f1b;margin-right:12px;vertical-align:1px}
svg{position:absolute;left:52px;top:86px;width:1096px}
.untold{fill:#1f1f1b;font-family:Archivo;font-weight:900;font-stretch:62%;font-size:345px}
.works{fill:#f2ebdd;font-family:Archivo;font-weight:750;font-size:79px;letter-spacing:-4px}
.id{position:absolute;left:56px;bottom:54px;display:flex;flex-direction:column;gap:12px}
.name{font-size:66px;font-weight:750;letter-spacing:-.035em;line-height:.9}
.title{font-size:22px;font-weight:600}
</style></head><body>
<div class="meta"><span>Austin, Texas</span><span>Exploring full-time leadership roles</span></div>
<svg viewBox="0 0 1000 340"><text x="0" y="259" textLength="1000" lengthAdjust="spacingAndGlyphs" class="untold">UNTOLD</text><text x="999" y="334" text-anchor="end" class="works">.works</text></svg>
<div class="id"><span class="name">Joshua Semolik</span><span class="title">Director of Integrated Marketing | Creative Direction &amp; Applied AI</span></div>
</body></html>`;

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'], executablePath: process.env.CHROME || undefined });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log('wrote ' + out);

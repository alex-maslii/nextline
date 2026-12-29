// Makes engineering-notes.pdf from engineering-notes.html. Run: node handoff/build-notes.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.goto(`file://${here('engineering-notes.html')}`);
await page.pdf({ path: here('engineering-notes.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();

// Takes the phone pictures for the slides, with a transparent background, at three times the size.
// Run: node handoff/take-pictures.mjs [address]. The address is a running prototype, by default http://localhost:5300.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const base = process.argv[2] ?? 'http://localhost:5300';
const D = /is disrupted/, E = /has ended/;
const pictures = {
  'iphone-alert': ['switch'],
  'iphone-journeys': ['switch', D],
  'iphone-check': ['switch', D, /^Leaves 08:02/],
  'iphone-new-trip': ['switch', D, /^Leaves 08:02/, 'Switch trip'],
  'iphone-pass-not-valid': ['switch', D, /^Leaves 08:10/],
  'iphone-no-journeys': ['none', D],
  'iphone-ended': ['ended', E],
  'iphone-ended-not-switched': ['ended-kept', E],
  'android-journeys': ['switch', D],
};
const clear = 'html, body, .stage { background: none !important } .device-body { box-shadow: none !important } .panel { visibility: hidden !important }';
// The proportions of the places on the slides. The phone uses the full height, with empty space at the left and right.
const shape = { iphone: 1260 / 2454, android: 1290 / 2454 };

const browser = await chromium.launch({ channel: 'chrome' });
const take = async ([name, [flow, ...taps]]) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 3, reducedMotion: 'reduce' });
  page.setDefaultTimeout(8000);
  await page.goto(`${base}/?flow=${flow}&phone=${name.split('-')[0]}`);
  await page.waitForTimeout(700);
  for (const tap of taps) {
    await page.locator('.phone').getByRole('button', { name: tap }).filter({ visible: true }).last().click();
    await page.waitForTimeout(950);
  }
  // No focus line and no hotspots in the picture.
  await page.evaluate(() => { document.querySelector('.hotspots')?.remove(); document.activeElement?.blur?.(); });
  await page.mouse.move(5, 5);
  await page.addStyleTag({ content: clear });
  await page.waitForTimeout(300);
  const box = await page.locator('.device').boundingBox();
  const width = Math.round(box.height * shape[name.split('-')[0]]);
  const clip = { x: box.x - (width - box.width) / 2, y: box.y, width, height: box.height };
  await page.screenshot({ path: fileURLToPath(new URL(`slides-images/${name}.png`, import.meta.url)), omitBackground: true, clip });
  console.log(name, 'phone', box.width, box.height, 'picture', width, box.height);
  await page.close();
};
const jobs = Object.entries(pictures);
try {
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await take(jobs.shift()); }));
} finally {
  await browser.close();
}

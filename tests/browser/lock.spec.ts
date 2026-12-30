import { expect, test, type Page } from './base';

/** The lowest contrast of each text with the picture behind it: its color against every pixel where it stands. */
async function lowest(page: Page) {
  const texts = await page.evaluate(() =>
    ['.lock-day', '.lock-clock', '.push-now', '.push strong', '.push-text > span:last-child', '.status-time', '.status-icons'].flatMap((name) => {
      const el = document.querySelector(name)!;
      if (!el.checkVisibility()) return [];
      const { left, top, width, height } = el.getBoundingClientRect();
      return { name, color: getComputedStyle(el).color.match(/[\d.]+/g)!.map(Number), box: [left, top, width, height] };
    }),
  );
  const hidden = await page.addStyleTag({ content: '.lock, .lock * { color: transparent !important } .system-bars { visibility: hidden }' });
  const picture = (await page.screenshot()).toString('base64');
  await hidden.evaluate((el) => (el as HTMLElement).remove());
  return page.evaluate(async ({ texts, picture }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${picture}`;
    await image.decode();
    const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })!;
    canvas.drawImage(image, 0, 0);
    const light = (color: ArrayLike<number>) => {
      const [r, g, b] = [0, 1, 2].map((i) => color[i]! / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    return Object.fromEntries(texts.map(({ name, color, box }) => {
      const text = light(color);
      const { data } = canvas.getImageData(Math.floor(box[0]!), Math.floor(box[1]!), Math.ceil(box[2]!), Math.ceil(box[3]!));
      let least = 21;
      for (let i = 0; i < data.length; i += 4) {
        // Outside the window
        if (!data[i + 3]) continue;
        const ground = light(data.subarray(i, i + 3));
        least = Math.min(least, (Math.max(text, ground) + 0.05) / (Math.min(text, ground) + 0.05));
      }
      return [name, least];
    }));
  }, { texts, picture });
}

for (const [width, height, text] of [[1453, 843, 100], [402, 874, 100], [412, 839, 100], [390, 664, 100], [320, 568, 200], [768, 1024, 100], [740, 360, 100]] as const) {
  test(`every text on the lock screen is easy to read on the picture at ${width} × ${height}, text at ${text}%`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/?flow=switch');
    await page.evaluate((text) => { document.documentElement.style.fontSize = `${text}%`; }, text);
    await page.waitForLoadState('networkidle');
    const found = await lowest(page);
    if (process.env.SHOTS) console.log(width, height, found);
    expect(Object.keys(found)).toHaveLength(width < 800 ? 5 : 7);
    for (const [name, contrast] of Object.entries(found)) expect(contrast, name).toBeGreaterThanOrEqual(name === '.lock-clock' ? 3 : 4.5);
  });
}

test('the alert is solid for people who ask for that', async ({ page }) => {
  const push = page.locator('.push');
  await page.goto('/?flow=switch');
  await expect(push).toHaveCSS('background-color', 'rgba(247, 248, 250, 0.84)');
  await page.emulateMedia({ contrast: 'more', reducedMotion: 'reduce' });
  await expect(push).toHaveCSS('background-color', 'rgb(247, 248, 250)');
  await expect(push).toHaveCSS('backdrop-filter', 'none');
  await page.emulateMedia({ contrast: 'no-preference', reducedMotion: 'reduce' });
  const chrome = await page.context().newCDPSession(page);
  await chrome.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] });
  await expect(push).toHaveCSS('background-color', 'rgb(247, 248, 250)');
});

test('only the picture of this phone is loaded, and it stays still while the text scrolls', async ({ page, phone }) => {
  const pictures: string[] = [];
  page.on('request', (request) => request.url().includes('wallpaper') && pictures.push(request.url()));
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/?flow=switch');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.waitForLoadState('networkidle');
  expect(pictures).toHaveLength(1);
  expect(pictures[0]).toContain(`wallpaper-${phone}`);

  await page.addStyleTag({ content: '.lock > * { visibility: hidden }' });
  const lock = page.locator('.lock');
  const before = await page.screenshot();
  await lock.evaluate((el) => el.scrollTo(0, 60));
  expect(await lock.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  expect((await page.screenshot()).equals(before)).toBe(true);
});

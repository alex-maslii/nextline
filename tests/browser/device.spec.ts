import { expect, test, type Page } from './base';

const alert = (page: Page) => page.getByRole('button', { name: /Your 08:05 to Castle Quay is disrupted/ });
const scale = (page: Page) =>
  page.locator('.device').evaluate((el: HTMLElement) => el.getBoundingClientRect().width / el.offsetWidth);

const windows = [[800, 1000], [1440, 755], [1440, 788], [1453, 843], [1512, 858], [1280, 900], [1920, 1080], [1280, 720], [1366, 650], [960, 540]] as const;
for (const [width, height] of windows) {
  test(`the whole phone is in a window of ${width} × ${height}`, async ({ page, phone }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/?flow=switch');
    const found = await page.evaluate(() => {
      const box = (el: Element) => { const { left, right, top, bottom } = el.getBoundingClientRect(); return { left, right, top, bottom }; };
      const { scrollWidth, scrollHeight } = document.documentElement;
      const screen = document.querySelector<HTMLElement>('.phone')!;
      return {
        parts: [...document.querySelectorAll('.device, .device-body, .device-key, .phone')].map(box),
        panel: box(document.querySelector('.panel')!).right,
        page: [scrollWidth, scrollHeight],
        screen: [screen.offsetWidth, screen.offsetHeight],
      };
    });
    expect(found.parts).toHaveLength(phone === 'android' ? 5 : 7);
    for (const part of found.parts) {
      expect(part.left).toBeGreaterThan(found.panel);
      expect(part.right).toBeLessThan(width);
      expect(part.top).toBeGreaterThan(0);
      expect(part.bottom).toBeLessThan(height);
    }
    expect(found.page).toEqual([width, height]);
    expect(await scale(page)).toBeLessThanOrEqual(1);
    // The screen keeps its real size. In a low window it is shorter instead.
    const [wide, high] = phone === 'android' ? [412, 915] : [402, 874];
    expect(found.screen[0]).toBe(wide);
    if (height >= 720) expect(found.screen[1]).toBe(high);
    else expect(found.screen[1]).toBeLessThan(high);
  });
}

test('zooming in makes the text larger', async ({ page }) => {
  // The browser's zoom makes the window smaller, in its own pixels.
  const sizes: number[] = [];
  for (const zoom of [1, 1.25, 1.5, 2]) {
    await page.setViewportSize({ width: Math.round(1920 / zoom), height: Math.round(1080 / zoom) });
    await page.goto('/?flow=switch');
    sizes.push(zoom * (await scale(page)));
  }
  // Up to 720 px the phone still fits the window, so for one step the text stays as large as it was.
  for (const [i, size] of sizes.slice(1).entries()) expect(size).toBeGreaterThan(0.99 * sizes[i]!);
  expect(sizes.at(-1)! / sizes[0]!).toBeCloseTo(2, 1);
});

test('the marks lie on their controls when the phone is smaller', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 755 });
  await page.goto('/?flow=switch');
  await alert(page).click();
  expect(await scale(page)).toBeLessThan(0.85);
  await page.getByRole('heading', { name: 'Other ways to Castle Quay' }).click();
  await expect(page.locator('.hotspot')).toHaveCount(10);
  const far = await page.evaluate(() => {
    const controls = [...document.querySelectorAll('.ion-page:not(.ion-page-hidden) :is(.card.row, .action, .back, .access-switch), ion-tab-button')]
      .map((el) => el.getBoundingClientRect());
    return [...document.querySelectorAll('.hotspot')].map((el) => {
      const mark = el.getBoundingClientRect();
      const middle = (box: DOMRect) => [box.left + box.width / 2, box.top + box.height / 2] as const;
      const [x, y] = middle(mark);
      return Math.min(...controls.map((box) => Math.hypot(x - middle(box)[0], y - middle(box)[1]) + Math.abs(mark.height - box.height)));
    });
  });
  for (const distance of far) expect(distance).toBeLessThan(1);
});

test('the body is decoration only', async ({ page }) => {
  await page.setViewportSize({ width: 1453, height: 843 });
  await page.goto('/?flow=switch');
  await expect(page.locator('.device-body, .system-bars').filter({ visible: true })).toHaveCount(2);
  for (const part of ['.device-body', '.system-bars']) await expect(page.locator(part)).toHaveAttribute('aria-hidden', 'true');
  const taken = await page.evaluate(() => [...document.querySelectorAll('.device-key, .device-camera, .gesture-line, .status-time')]
    .filter((el) => { const { left, top, width, height } = el.getBoundingClientRect(); return document.elementFromPoint(left + width / 2, top + height / 2) === el; }).length);
  expect(taken).toBe(0);
  // A real phone has its own body.
  await page.setViewportSize({ width: 412, height: 839 });
  await expect(page.locator('.device-body')).toBeHidden();
  await expect(page.locator('.system-bars')).toBeHidden();
  expect(await page.locator('.phone').boundingBox()).toEqual({ x: 0, y: 0, width: 412, height: 839 });
});

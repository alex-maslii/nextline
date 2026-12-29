import { expect, test, type Locator, type Page } from './base';

type Color = [number, number, number];

const light = (color: Color) => {
  const [r, g, b] = color.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: Color, b: Color) => {
  const [dark, bright] = [light(a), light(b)].sort((x, y) => x - y);
  return (bright! + 0.05) / (dark! + 0.05);
};

/** From the picture: the most common color is the ground, and the one farthest from it is the text. */
async function look(page: Page, control: Locator) {
  const { x, y, width, height } = (await control.boundingBox())!;
  const clip = {
    x: Math.round(x + width * 0.1),
    y: Math.round(y + height * 0.25),
    width: Math.floor(width * 0.8),
    height: Math.floor(height * 0.5),
  };
  const picture = (await page.screenshot({ clip })).toString('base64');
  const colors = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
    canvas.drawImage(image, 0, 0);
    const { data: points } = canvas.getImageData(0, 0, image.width, image.height);
    const count = new Map<string, number>();
    for (let i = 0; i < points.length; i += 4) {
      const color = `${points[i]},${points[i + 1]},${points[i + 2]}`;
      count.set(color, (count.get(color) ?? 0) + 1);
    }
    return [...count].filter(([, n]) => n >= 40).sort((a, b) => b[1] - a[1]).map(([color]) => color);
  }, picture);
  const all = colors.map((color) => color.split(',').map(Number) as Color);
  const ground = all[0]!;
  const text = all.reduce((best, color) => (contrast(color, ground) > contrast(best, ground) ? color : best));
  return { ground, text, contrast: contrast(text, ground) };
}

const start = /is disrupted/;
const journey = /^Leaves 08:02/;
/** Every kind of button: what to click to get there, and its name. */
const kinds: [kind: string, clicks: (string | RegExp)[], name: string | RegExp][] = [
  ['white with a border', [start], 'Plan a different trip'],
  ['white and small', [start, journey, 'Switch trip'], 'Switch back'],
  ['blue', [start, journey], 'Switch trip'],
  ['text only', [start, journey], 'Go back'],
  ['back link', [start], 'Home'],
  ['journey', [start], journey],
];

// Large, so that the letters have pixels of their full color.
test.use({ deviceScaleFactor: 4 });

for (const [kind, clicks, name] of kinds) {
  test(`the text stays easy to read under the mouse and while pressed: ${kind}`, async ({ page }) => {
    await page.goto('/?flow=switch');
    const button = (name: string | RegExp) => page.getByRole('button', { name, exact: true });
    for (const click of clicks) await button(click).click();
    const control = button(name);
    await control.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    const { x, y, width, height } = (await control.boundingBox())!;

    await page.mouse.move(1, 300);
    await page.waitForTimeout(300);
    const rest = await look(page, control);
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.waitForTimeout(300);
    const hover = await look(page, control);
    await page.mouse.down();
    await page.waitForTimeout(400);
    const pressed = await look(page, control);

    for (const state of [rest, hover, pressed]) {
      expect(state.contrast).toBeGreaterThanOrEqual(4.5);
      expect(state.text).toEqual(rest.text);
    }
    expect(pressed.ground).not.toEqual(rest.ground);
    if (process.env.SHOTS) console.log(kind, rest, hover, pressed);
  });
}

test('every text on a journey stays easy to read while it is pressed', async ({ page }) => {
  await page.goto('/?flow=switch');
  await page.getByRole('button', { name: start }).click();
  await page.waitForTimeout(700);
  const found: string[] = [];
  const grounds = new Set<string>();
  for (const departs of ['08:02', '08:10', '08:35']) {
    const card = page.getByRole('button', { name: `Leaves ${departs}` });
    const { x, y, width, height } = (await card.boundingBox())!;
    for (const state of ['at rest', 'pressed']) {
      if (state === 'pressed') {
        await page.mouse.move(x + width / 2, y + height / 2);
        await page.mouse.down();
        await page.waitForTimeout(300);
      }
      for (const part of ['.times', '.difference', '.badge', '.beside', '.ticket', '.access']) {
        const seen = await look(page, card.locator(part));
        if (part === '.ticket') grounds.add(`${state} ${seen.ground}`);
        if (process.env.SHOTS) console.log(departs, state, part, seen.contrast.toFixed(2), seen.text, seen.ground);
        if (seen.contrast < 4.5) found.push(`${departs} ${state} ${part} ${seen.contrast.toFixed(2)}`);
      }
    }
    // Let go somewhere else, so that no sheet opens. That lights up what can be clicked for a moment.
    await page.mouse.move(1, 1);
    await page.mouse.up();
    await page.waitForTimeout(100);
    await expect(page.locator('.hotspot')).toHaveCount(0);
  }
  expect(found).toEqual([]);
  // One ground at rest, and another one while pressed.
  expect(grounds.size).toBe(2);
});

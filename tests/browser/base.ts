import { test as base } from '@playwright/test';
import type { Phone } from '../../src/phone';

export { expect, type Locator, type Page } from '@playwright/test';

/**
 * Every test also fails on an error in the console. A quick click at the place of the click before it
 * counts as a double click, so near that place the next one waits half a second. The margin is wider
 * than in the app, because Playwright can scroll once more before it clicks.
 */
export interface Options {
  phone: Phone;
}

export const test = base.extend<Options>({
  phone: ['iphone', { option: true }],
  page: async ({ page, phone }, use) => {
    // As if the reviewer had chosen this phone in the panel before. An address with a phone still counts first.
    await page.addInitScript((chosen) => {
      if (window.origin !== 'null' && !sessionStorage.getItem('phone')) sessionStorage.setItem('phone', chosen);
    }, phone);
    const problems: string[] = [];
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));
    const locators = Object.getPrototypeOf(page.locator('body'));
    const click = locators.click.original ?? locators.click;
    let last = { at: 0, x: 0, y: 0 };
    locators.click = async function (...options: unknown[]) {
      // A change of page starts a moment after a click. While it runs, both pages are there.
      await page.waitForTimeout(50);
      await page.waitForFunction(
        () => document.querySelectorAll('.ion-page.page:not(.ion-page-hidden, .ion-page-invisible)').length < 2,
      );
      await this.scrollIntoViewIfNeeded();
      const box = await this.boundingBox();
      const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
      const wait = last.at + 550 - Date.now();
      if (wait > 0 && Math.hypot(x - last.x, y - last.y) < 80) await page.waitForTimeout(wait);
      await click.apply(this, options);
      last = { at: Date.now(), x, y };
    };
    locators.click.original = click;
    await use(page);
    base.expect(problems).toEqual([]);
  },
});

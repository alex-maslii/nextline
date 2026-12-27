import { test as base } from '@playwright/test';

export { expect, type Page } from '@playwright/test';

/** Longer than the pause for clicks after new content appears. */
const LOOK = 550;

/** Every test also fails on an error in the console. Before each click it waits, as a person looks first. */
export const test = base.extend({
  page: async ({ page }, use) => {
    const problems: string[] = [];
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));
    const locators = Object.getPrototypeOf(page.locator('body'));
    const click = locators.click.original ?? locators.click;
    locators.click = async function (...options: unknown[]) {
      await this.waitFor();
      await page.waitForTimeout(LOOK);
      return click.apply(this, options);
    };
    locators.click.original = click;
    await use(page);
    base.expect(problems).toEqual([]);
  },
});

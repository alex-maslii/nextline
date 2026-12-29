import { expect, test, type Page } from './base';

/** The disruption screen of flow 1. */
const openList = async (page: Page) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Your 08:05 to Castle Quay is disrupted' }).click();
};
const spots = (page: Page) => page.locator('.hotspot');

/** The names of the controls that a mark lies on, in the order of the page. */
const marked = (page: Page) =>
  page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.hotspot')].map((el) => el.getBoundingClientRect());
    return boxes.map((box) => {
      const middle = document
        .elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        .map((el) => el.closest('button, ion-button, ion-tab-button, ion-back-button, a'))
        .find((el) => el !== null);
      // Some marks are 6 px wider on each side.
      const fits = middle && Math.abs(middle.getBoundingClientRect().width - box.width) < 13;
      return fits ? middle.tagName.toLowerCase() + '.' + middle.classList[0] : 'nothing';
    });
  });

test('a click where nothing can be clicked shows what can be, and then clears', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openList(page);
  await page.getByRole('heading', { name: 'Other ways to Castle Quay' }).click();
  await expect(spots(page)).toHaveCount(10);
  expect((await marked(page)).sort()).toEqual([
    'button.access-switch',
    'button.card', 'button.card', 'button.card',
    'ion-back-button.back',
    'ion-button.action',
    'ion-tab-button.tab', 'ion-tab-button.tab', 'ion-tab-button.tab', 'ion-tab-button.tab',
  ]);
  await expect(page.locator('.hotspots')).toHaveAttribute('aria-hidden', 'true');
  await expect(spots(page)).toHaveCount(0, { timeout: 2000 });
});

test('"Switch back" on Home is marked', async ({ page }) => {
  await openList(page);
  await page.getByRole('button', { name: 'Leaves 08:02' }).click();
  await page.getByRole('button', { name: 'Switch trip' }).click();
  await page.getByRole('heading', { name: "You've switched" }).click();
  await expect(spots(page)).toHaveCount(5);
  expect((await marked(page)).sort()).toEqual([
    'ion-button.action',
    'ion-tab-button.tab', 'ion-tab-button.tab', 'ion-tab-button.tab', 'ion-tab-button.tab',
  ]);
});

test('a click on a control marks nothing', async ({ page }) => {
  await openList(page);
  const filter = page.getByRole('switch', { name: 'Step-free only' });
  await filter.click();
  await expect(filter).toBeChecked();
  await expect(spots(page)).toHaveCount(0);
});

test('the marks do not take the next click', async ({ page }) => {
  await openList(page);
  await page.getByRole('heading', { name: 'Other ways to Castle Quay' }).click();
  await expect(spots(page).first()).toBeVisible();
  await page.getByRole('button', { name: 'Leaves 08:02' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(spots(page)).toHaveCount(0);
});

test('with a sheet open, only its controls are marked', async ({ page }) => {
  await openList(page);
  await page.getByRole('button', { name: 'Leaves 08:02' }).click();
  await page.locator('ion-modal.show-modal .question').click();
  await expect(spots(page)).toHaveCount(2);
  expect(await marked(page)).toEqual(['ion-button.action', 'ion-button.action']);
});

test('the alert on the lock screen is marked', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Tuesday').click();
  await expect(spots(page)).toHaveCount(1);
  expect(await marked(page)).toEqual(['button.push']);
});

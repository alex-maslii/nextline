import { expect, test, type Page } from '@playwright/test';

const alert = (page: Page) => page.getByRole('button', { name: 'Your 08:05 to Castle Quay is disrupted' });
const row = (page: Page, departs: string) => page.getByRole('button', { name: `Leaves ${departs}` });
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const sheet = (page: Page, name: string) => page.getByRole('dialog', { name, exact: true });
const heading = (page: Page, name: string) => page.getByRole('heading', { name, exact: true });

test('from the alert to the new trip, and back', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));

  await page.goto('/');
  await expect(alert(page)).toContainText('You can still arrive by 08:43, 12 min later.');
  await alert(page).click();

  await expect(heading(page, '08:05 Blue line disrupted')).toBeVisible();
  await expect(page.getByText('Disruption issued 07:28 by Network Control. Updated 07:31')).toBeVisible();
  await expect(page.getByText('Times from the journey planner, checked 07:31')).toBeVisible();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  await expect(page.getByRole('listitem').filter({ has: page.locator('.times') })).toHaveCount(3);
  await row(page, '08:02').click();

  await expect(sheet(page, 'Switch to the Green line?')).toBeVisible();
  await expect(page.getByText('From Alder Street · 1 change')).toBeVisible();
  await expect(page.getByText('08:05 – 08:31 · Blue line')).toBeVisible();
  await button(page, 'Switch trip').click();

  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(heading(page, 'Home')).toBeVisible();
  await expect(page.getByText("You've switched. You now arrive at 08:43.")).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Trip switched. Leaves 08:02, arrives 08:43');

  await button(page, 'Switch back').click();
  await expect(sheet(page, 'The 08:05 is still disrupted')).toBeVisible();
  await button(page, 'Switch back anyway').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByText('to Castle Quay', { exact: true })).toBeVisible();
  await expect(page.getByText('Disrupted', { exact: true })).toBeVisible();
  await button(page, 'See other journeys').click();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  expect(problems).toEqual([]);
});

test('the main flow with the keyboard only', async ({ page }) => {
  await page.goto('/');
  const tabTo = async (name: RegExp) => {
    const target = page.getByRole('button', { name });
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab');
      const there = await target.evaluate((el) => {
        let active = document.activeElement;
        while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
        return active === el || el.contains(active);
      });
      if (there) return;
    }
    throw new Error(`Tab does not reach ${name}`);
  };
  await tabTo(/^Your 08:05 to Castle Quay/);
  await page.keyboard.press('Enter');
  await tabTo(/^Leaves 08:02/);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();

  // Escape closes the sheet, and the focus goes back to the row.
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(row(page, '08:02')).toBeFocused();
  await page.keyboard.press('Enter');
  await tabTo(/^Switch trip$/);
  await page.keyboard.press('Enter');
  await expect(page.getByText("You've switched.")).toBeVisible();
  await tabTo(/^Switch back$/);
  await page.keyboard.press('Enter');
  await tabTo(/^Switch back anyway$/);
  await page.keyboard.press('Enter');
  await expect(page.getByText('to Castle Quay', { exact: true })).toBeVisible();
});

test('a journey that the ticket does not cover', async ({ page }) => {
  await page.goto('/home/disruption');
  await row(page, '08:10').click();
  await expect(sheet(page, 'Your pass is not valid on this journey')).toBeVisible();
  await expect(page.getByText("You'll need a different ticket to travel.")).toBeVisible();
  await button(page, 'Go back').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await row(page, '08:10').click();
  await button(page, 'Switch anyway').click();
  await expect(page.getByText('Your pass is not valid on this trip', { exact: true })).toBeVisible();
  await button(page, 'Open Tickets').click();
  await expect(heading(page, 'Tickets')).toBeVisible();
});

test('"Step-free only" hides journeys, and says how many', async ({ page }) => {
  await page.goto('/home/disruption');
  const filter = page.getByRole('switch', { name: 'Step-free only' });
  await expect(filter).not.toBeChecked();
  // The words are part of the switch, so a tap on them works too.
  await page.getByText('Step-free only', { exact: true }).click();
  await expect(filter).toBeChecked();
  await expect(page.getByText('1 journey hidden')).toBeVisible();
  await expect(row(page, '08:02')).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('2 journeys shown, 1 hidden');
  await filter.press('Space');
  await expect(row(page, '08:02')).toBeVisible();
});

test('"Plan a different trip" opens Plan with both places filled in', async ({ page }) => {
  await page.goto('/home/disruption');
  await button(page, 'Plan a different trip').click();
  await expect(page.getByRole('textbox', { name: 'From' })).toHaveValue('Alder Street');
  await expect(page.getByRole('textbox', { name: 'To' })).toHaveValue('Castle Quay');
  await page.getByRole('tab', { name: 'Home' }).click();
  await expect(heading(page, 'Other ways to Castle Quay').or(heading(page, 'Today'))).toBeVisible();
});

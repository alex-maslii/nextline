import { expect, test, type Page } from '@playwright/test';
import { NUMBER } from '../../src/data/scenarios';

const said = (page: Page) => page.getByRole('status');
const row = (page: Page, departs: string) => page.getByRole('button', { name: `Leaves ${departs}` });
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

// What the screen shortens is still read in full.
test('a journey is read as sentences', async ({ page }) => {
  await page.goto('/?state=S1');
  for (const [departs, words] of [
    ['08:02', `arrives 08:43, 12 minutes later than planned. ${NUMBER.green} via Northgate, 1 change. Pass valid. Stairs at Northgate.`],
    ['08:10', `arrives 08:52, 21 minutes later than planned. Replacement bus ${NUMBER.bus}, direct. Pass not valid. Step-free, low-floor bus.`],
    ['08:35', `arrives 09:01, 30 minutes later than planned. ${NUMBER.blue}, direct if service resumes. Pass valid. Step-free.`],
  ] as const) {
    await expect(row(page, departs)).toHaveAccessibleName(`Leaves ${departs}, ${words}`);
  }
});

test('the sheet for a later train says that it needs the line back', async ({ page }) => {
  await page.goto('/?state=S1');
  await row(page, '08:35').click();
  await expect(page.getByRole('dialog', { name: `Switch to the 08:35 ${NUMBER.blue}?` })).toBeVisible();
  await expect(page.getByText(`Runs only if ${NUMBER.blue} is back`, { exact: true })).toBeVisible();
});

// The rider sits on a control while the news arrives. It is announced, and the focus stays.
for (const [state, words] of [
  ['S8', 'Journeys updated'],
  ['S9-given', 'Journeys updated'],
  ['S9-withdrawn', 'Journeys updated'],
  ['S15', 'Journeys updated'],
  ['S15-disrupted', 'Journeys updated'],
  ['S22', "You're offline"],
] as const) {
  test(`${state} arrives without moving the focus`, async ({ page }) => {
    await page.goto(`/?state=${state}&live`);
    await row(page, '08:02').focus();
    await expect(said(page)).toHaveText('');
    await expect(said(page)).toHaveText(words, { timeout: 5000 });
    await expect(row(page, '08:02')).toBeFocused();
  });
}

for (const state of ['S19', 'S21']) {
  test(`${state} is announced`, async ({ page }) => {
    await page.goto(`/?state=${state}&live`);
    await expect(said(page)).toHaveText('The disruption has ended', { timeout: 5000 });
    await expect(page.getByRole('heading', { name: 'The disruption has ended' })).toBeVisible();
  });
}

test('S15 a journey that has left cannot be chosen, but stays where it was', async ({ page }) => {
  await page.goto('/?state=S15');
  await expect(row(page, '08:02')).toHaveAttribute('aria-disabled', 'true');
  await row(page, '08:02').click({ force: true });
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('S15 the sheet says it is too late, and takes the button away', async ({ page }) => {
  await page.goto('/?state=S15-sheet&live');
  await expect(button(page, 'Switch trip')).toBeVisible();
  await expect(page.getByRole('dialog', { name: "It's too late for the 08:02" })).toBeVisible({ timeout: 5000 });
  await expect(button(page, 'Switch trip')).toHaveCount(0);
  await button(page, 'See other journeys').click();
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('S3 the badge clears when the rider opens Home', async ({ page }) => {
  await page.goto('/?state=S3');
  await page.getByRole('tab', { name: 'Home, 1 new alert' }).click();
  await expect(page.getByRole('heading', { name: 'Your 08:05 to Castle Quay is disrupted' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Home', exact: true })).toBeVisible();
});

test('S4 leads to the journeys and to the alert settings', async ({ page }) => {
  await page.goto('/?state=S4');
  await button(page, 'See other journeys').click();
  await expect(row(page, '08:02')).toBeVisible();
  await page.goto('/?state=S4');
  await button(page, 'Change alerts').click();
  await expect(page.getByRole('radio', { name: /^Off/ })).toBeChecked();
  await page.getByRole('radio', { name: /^Push/ }).click();
  await expect(page.getByRole('radio', { name: /^Push/ })).toBeChecked();
});

test('S5 opening the phone settings unblocks push', async ({ page }) => {
  await page.goto('/?state=S5-settings');
  await button(page, 'Open phone settings').click();
  await expect(page.getByText('Push is blocked on this phone')).toHaveCount(0);
});

test('S6 check again keeps the rider informed', async ({ page }) => {
  await page.goto('/?state=S6');
  await button(page, 'Check again').click();
  await expect(said(page)).toHaveText('Looking for other journeys');
  await expect(page.getByText('Last checked 07:32')).toBeVisible();
  await expect(said(page)).toHaveText('No other journeys to Castle Quay yet');
});

test('S13 shows all journeys again', async ({ page }) => {
  await page.goto('/?state=S13');
  await button(page, 'Show all journeys').click();
  await expect(row(page, '08:02')).toBeVisible();
});

test('S20 keep the new trip, or switch back', async ({ page }) => {
  await page.goto('/?state=S20');
  await button(page, 'Keep my new trip').click();
  await expect(page.getByText(`08:05 ${NUMBER.blue}, no longer affected`)).toBeVisible();
  await page.goto('/?state=S20');
  await button(page, 'Switch back').click();
  await page.getByRole('dialog', { name: 'Switch back to the 08:05?' }).waitFor();
  await page.locator('ion-modal').getByRole('button', { name: 'Switch back', exact: true }).click();
  await expect(page.getByText('to Castle Quay', { exact: true })).toBeVisible();
});

test('S21 shows later journeys, and moves the focus to them', async ({ page }) => {
  await page.goto('/?state=S21');
  await button(page, 'See later journeys').click();
  await expect(page.getByRole('heading', { name: 'Other ways to Castle Quay' })).toBeFocused();
  await row(page, '08:20').click();
  await button(page, 'Switch trip').click();
  await expect(page.getByRole('status')).toHaveText('Trip switched. Leaves 08:20, arrives 08:46');
});

test('S22 switching waits until the phone is back online', async ({ page }) => {
  await page.goto('/?state=S22');
  await row(page, '08:02').click();
  await page.getByRole('dialog', { name: "You're offline" }).waitFor();
  await page.locator('ion-modal').getByRole('button', { name: 'Try again' }).click();
  await button(page, 'Switch trip').click();
  await expect(page.getByText("You've switched.")).toBeVisible();
});

test('S23 and S24 work on the second try', async ({ page }) => {
  await page.goto('/?state=S23');
  await button(page, 'Try again').click();
  await expect(row(page, '08:02')).toBeVisible();
  await page.goto('/?state=S24');
  await button(page, 'Try again').click();
  await expect(page.getByText("You've switched.")).toBeVisible();
});

test('the lock screen shows the alert of a state', async ({ page }) => {
  await page.goto('/?state=S8&lock');
  await page.getByRole('button', { name: `${NUMBER.blue} now expected back around 09:15` }).click();
  await expect(page.getByText('Now expected back around 09:15, not 08:30.')).toBeVisible();
});

test('on a phone, the panel is behind a button', async ({ page }) => {
  await page.goto('/?state=S1');
  await button(page, 'States').click();
  await expect(button(page, 'Close')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button(page, 'States')).toBeFocused();
});

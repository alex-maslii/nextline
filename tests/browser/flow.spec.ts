import { NUMBER } from '../../src/data/scenarios';
import { APP_NAME } from '../../src/appName';
import { expect, test, type Locator, type Page } from './base';

const row = (page: Page, departs: string) => page.getByRole('button', { name: `Leaves ${departs}` });
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const sheet = (page: Page, name: string) => page.getByRole('dialog', { name, exact: true });
const heading = (page: Page, name: string) => page.getByRole('heading', { name, exact: true });
const said = (page: Page) => page.getByRole('status');
const push = (page: Page) => page.getByRole('main', { name: 'Lock screen' }).getByRole('button');
const link = (page: Page, name: string) =>
  page.getByRole('complementary', { name: 'Prototype controls' }).getByRole('link', { name, exact: true });
/** The panel stands beside the phone. */
const wide = { width: 1280, height: 900 };
const open = async (page: Page, flow: string) => {
  await page.goto(`/?flow=${flow}`);
  await push(page).click();
};

test('flow 1: from the alert to the new trip, and back', async ({ page }) => {
  await page.goto('/');
  await expect(push(page)).toContainText(`Take the 08:02 ${NUMBER.green} to arrive by 08:43, 12 min later.`);
  await push(page).click();

  await expect(heading(page, `08:05 ${NUMBER.blue} disrupted`)).toBeVisible();
  await expect(page.getByText('Disruption from Network Control, issued 07:28')).toBeVisible();
  await expect(page.getByText('Times from the journey planner at 07:31')).toBeVisible();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  await expect(page.getByRole('listitem').filter({ has: page.locator('.times') })).toHaveCount(3);
  await row(page, '08:02').click();

  await expect(sheet(page, `Switch to ${NUMBER.green}?`)).toBeVisible();
  await expect(page.getByText('From Alder Street · 1 change')).toBeVisible();
  await expect(page.getByText(`08:05 – 08:31 · ${NUMBER.blue}`)).toBeVisible();
  await button(page, 'Switch trip').click();

  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(heading(page, 'Home')).toBeVisible();
  await expect(heading(page, "You've switched")).toBeVisible();
  await expect(page.getByText('You now arrive at 08:43.')).toBeVisible();
  await expect(said(page)).toHaveText('Trip switched. Leaves 08:02, arrives 08:43');
  await expect(page.getByText('From Alder Street to Castle Quay')).toBeVisible();

  await button(page, 'Switch back').click();
  await expect(sheet(page, 'The 08:05 is still disrupted')).toBeVisible();
  await button(page, 'Switch back anyway').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByText('to Castle Quay', { exact: true })).toBeVisible();
  await expect(page.getByText('Disrupted', { exact: true })).toBeVisible();
  await button(page, 'See other journeys').click();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
});

test('flow 1: a journey that the ticket does not cover', async ({ page }) => {
  await open(page, 'switch');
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

test('flow 1: a later train says that it needs the line back', async ({ page }) => {
  await open(page, 'switch');
  await row(page, '08:35').click();
  await expect(sheet(page, `Switch to the 08:35 ${NUMBER.blue}?`)).toBeVisible();
  await expect(page.getByText(`Runs only if ${NUMBER.blue} is back`, { exact: true })).toBeVisible();
  await button(page, 'Switch trip').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByText('Switched from the 08:05')).toBeVisible();
  await expect(page.getByText(`Runs only if ${NUMBER.blue} is back`, { exact: true })).toBeVisible();
});

test('flow 1: "Step-free only" hides a journey, and nothing above the list moves', async ({ page }) => {
  await page.setViewportSize(wide);
  await open(page, 'switch');
  const filter = page.getByRole('switch', { name: 'Step-free only' });
  await expect(filter).not.toBeChecked();
  const top = async () => (await page.getByRole('list').filter({ has: page.locator('.times') }).boundingBox())!.y;
  const before = await top();
  await filter.click();
  await expect(filter).toBeChecked();
  await expect(row(page, '08:02')).toHaveCount(0);
  await expect(said(page)).toHaveText('2 journeys shown, 1 hidden');
  expect(await top()).toBe(before);
  await filter.press('Space');
  await expect(row(page, '08:02')).toBeVisible();
  // A new start turns it off.
  await filter.click();
  await link(page, 'Start again').click();
  await push(page).click();
  await expect(filter).not.toBeChecked();
});

test('"Plan a different trip" opens Plan with both places filled in', async ({ page }) => {
  await open(page, 'switch');
  await button(page, 'Plan a different trip').click();
  await expect(page.getByRole('textbox', { name: 'From' })).toHaveValue('Alder Street');
  await expect(page.getByRole('textbox', { name: 'To' })).toHaveValue('Castle Quay');
  await page.getByRole('tab', { name: 'Home' }).click();
  await expect(heading(page, 'Other ways to Castle Quay').or(heading(page, 'Today'))).toBeVisible();
});

test('flow 2: "Check again" finds journeys, and the list opens', async ({ page }) => {
  await page.goto('/?flow=none');
  await expect(push(page)).toContainText('No other journeys yet.');
  await push(page).click();
  await expect(heading(page, 'No other journeys to Castle Quay yet')).toBeVisible();
  await expect(page.getByText('Last checked 07:31')).toBeVisible();
  await button(page, 'Check again').click();
  await expect(said(page)).toHaveText('Looking for other journeys');
  await expect(said(page)).toHaveText('Journeys updated');
  await expect(page.getByText('Times from the journey planner at 07:32')).toBeVisible();
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(heading(page, "You've switched")).toBeVisible();
  await expect(page.getByText('You now arrive at 08:43.')).toBeVisible();
});

test('flow 3 after a switch: keep the new trip', async ({ page }) => {
  await open(page, 'ended');
  await expect(heading(page, 'The disruption has ended')).toBeVisible();
  await button(page, 'Keep my new trip').click();
  await expect(page.getByText(`08:05 ${NUMBER.blue}, no longer affected`)).toBeVisible();
  await expect(heading(page, 'Home')).toBeVisible();
});

test('Home after a switch: the message in the header, the trip, the original trip and "Switch back", in this order', async ({ page }) => {
  /** The text of the header and of each part below it, without what is only read aloud. */
  const parts = () => page.locator('.page:not(.ion-page-hidden)').locator('.page-head, .page-body > *').evaluateAll((all) => all.map((el) => {
    const copy = el.cloneNode(true) as Element;
    copy.querySelectorAll('.spoken').forEach((spoken) => spoken.remove());
    return copy.textContent;
  }));
  const card = `08:0208:43${NUMBER.green}via Northgate · 1 changePass validStairs at NorthgateFrom Alder Street to Castle Quay`;
  await open(page, 'switch');
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(heading(page, "You've switched")).toBeVisible();
  await expect.poll(parts).toEqual([
    "HomeYou've switchedYou now arrive at 08:43.", card, `Original trip08:05 ${NUMBER.blue}, disrupted`, 'Switch back',
  ]);
  await open(page, 'ended');
  await button(page, 'Home').click();
  await expect(page.getByText('Switched from the 08:05')).toBeVisible();
  await expect.poll(parts).toEqual([
    'HomeSwitched from the 08:05',
    expect.stringContaining(`The ${NUMBER.blue} disruption has ended`),
    'Today', card, `Original trip08:05 ${NUMBER.blue}, no longer affected`, 'Switch back',
  ]);
});

test('flow 3 after a switch: switch back', async ({ page }) => {
  await open(page, 'ended');
  await button(page, 'Switch back').click();
  // Both trips are in sight, so no sheet asks again.
  await expect(heading(page, 'Home')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('main').getByText('to Castle Quay', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Disrupted', { exact: true })).toHaveCount(0);
});

test('flow 3 after a switch: on Home, a sheet asks before switching back', async ({ page }) => {
  await open(page, 'ended');
  await button(page, 'Keep my new trip').click();
  await expect(heading(page, 'Home')).toBeVisible();
  await button(page, 'Switch back').click();
  await expect(sheet(page, 'Switch back to the 08:05?')).toBeVisible();
  await page.locator('ion-modal').getByRole('button', { name: 'Switch back', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByRole('main').getByText('to Castle Quay', { exact: true })).toBeVisible();
});

test('flow 3 after a switch: both trips show their times', async ({ page }) => {
  await open(page, 'ended');
  const trips = page.locator('.page:not(.ion-page-hidden) .card').filter({ has: page.locator('.times') });
  await expect(trips).toHaveCount(2);
  await expect(trips.first()).toContainText('+12 min');
  await expect(trips.first()).toContainText('Leaves 08:02, arrives 08:43, 12 minutes later');
  await expect(trips.first().locator('ion-button')).toHaveText('Keep my new trip');
  await expect(trips.last()).toContainText('to Castle Quay');
  await expect(trips.last()).not.toContainText('Disrupted');
  await expect(trips.last().locator('ion-button')).toHaveText('Switch back');
});

for (const name of ['Keep my new trip', 'Switch back']) {
  test(`the focus and the page title follow after "${name}" at the end`, async ({ page }) => {
    await open(page, 'ended');
    await button(page, name).focus();
    await page.keyboard.press('Enter');
    await expect(heading(page, 'Home')).toBeFocused();
    await expect(page).toHaveTitle('Home');
  });
}

test('flow 3 without a switch: back to the trip', async ({ page }) => {
  await open(page, 'ended-kept');
  await expect(page.getByText('Your 08:05 trip is no longer affected.')).toBeVisible();
  await button(page, 'Back to my trip').click();
  await expect(heading(page, 'Home')).toBeVisible();
  await expect(page.getByText('to Castle Quay', { exact: true })).toBeVisible();
});

// ---------------------------------------------------------------- Keyboard only

const isActive = (el: Element) => {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active === el || el.contains(active);
};

/** Press Tab until the focus is on the control, then press the key. */
async function press(page: Page, name: RegExp, key = 'Enter', role: 'button' | 'radio' | 'link' = 'button') {
  const target = page.getByRole(role, { name });
  await expect(target).toBeVisible();
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    if (await target.evaluate(isActive)) return page.keyboard.press(key);
  }
  throw new Error(`Tab does not reach ${name}`);
}

test('flow 1 with the keyboard only', async ({ page }) => {
  await page.goto('/');
  await press(page, /Your 08:05 to Castle Quay/);
  await press(page, /^Leaves 08:02/);
  await expect(page.getByRole('dialog')).toBeVisible();

  // Escape closes the sheet, and the focus goes back to the row.
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(row(page, '08:02')).toBeFocused();
  await page.keyboard.press('Enter');
  await press(page, /^Switch trip$/);
  await expect(heading(page, "You've switched")).toBeVisible();
  await press(page, /^Switch back$/);
  await press(page, /^Switch back anyway$/);
  await expect(page.getByText('to Castle Quay', { exact: true })).toBeVisible();
});

test('flow 2 with the keyboard only', async ({ page }) => {
  await page.goto('/?flow=none');
  await press(page, /Your 08:05 to Castle Quay/);
  await press(page, /^Check again$/);
  await press(page, /^Leaves 08:02/);
  await press(page, /^Switch trip$/);
  await expect(heading(page, "You've switched")).toBeVisible();
});

test('flow 3 with the keyboard only', async ({ page }) => {
  await page.goto('/?flow=ended');
  await press(page, new RegExp(`The ${NUMBER.blue} disruption has ended`));
  await press(page, /^Keep my new trip$/);
  await expect(heading(page, 'Home')).toBeVisible();
  await page.goto('/?flow=ended-kept');
  await press(page, new RegExp(`The ${NUMBER.blue} disruption has ended`));
  await press(page, /^Back to my trip$/);
  await expect(heading(page, 'Home')).toBeVisible();
});

// ---------------------------------------------------------------- Focus and page title

test('the focus follows after "Switch back anyway"', async ({ page }) => {
  await open(page, 'switch');
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(heading(page, 'Home')).toBeFocused();
  await button(page, 'Switch back').click();
  await button(page, 'Switch back anyway').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(heading(page, 'Home')).toBeFocused();
});

test('the focus stays on "Switch back" when its sheet closes without a choice', async ({ page }) => {
  await open(page, 'switch');
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await button(page, 'Switch back').click();
  await button(page, 'Keep my new trip').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(button(page, 'Switch back')).toBeFocused();
  await expect(heading(page, "You've switched")).toBeVisible();
});

test('the focus follows after "Check again"', async ({ page }) => {
  await open(page, 'none');
  await button(page, 'Check again').click();
  await expect(page.locator('.waiting')).toBeFocused();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeFocused();
});

test('"Check again" leaves the focus alone if the rider has moved on', async ({ page }) => {
  await open(page, 'none');
  await button(page, 'Check again').click();
  await expect(page.locator('.waiting')).toBeFocused();
  await page.getByRole('tab', { name: 'Account' }).focus();
  await expect(row(page, '08:02')).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Account' })).toBeFocused();
});

test('the focus follows after "Plan a different trip", but not after a tap on a tab', async ({ page }) => {
  await open(page, 'switch');
  await button(page, 'Plan a different trip').click();
  await expect(heading(page, 'Plan')).toBeFocused();
  // Also the second time, when the page is there already.
  await page.getByRole('tab', { name: 'Home' }).click();
  await expect(page.getByRole('tab', { name: 'Home' })).toBeFocused();
  await expect(button(page, 'Plan a different trip')).toBeVisible();
  await page.getByRole('tab', { name: 'Plan' }).click();
  await expect(heading(page, 'Plan')).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Plan' })).toBeFocused();
  await page.getByRole('tab', { name: 'Home' }).click();
  await button(page, 'Plan a different trip').click();
  await expect(heading(page, 'Plan')).toBeFocused();
});

test('the focus follows after "Open Tickets"', async ({ page }) => {
  await open(page, 'switch');
  await row(page, '08:10').click();
  await button(page, 'Switch anyway').click();
  await button(page, 'Open Tickets').click();
  await expect(heading(page, 'Tickets')).toBeFocused();
});

test('the page title names the screen', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(APP_NAME);
  await push(page).click();
  await expect(page).toHaveTitle(`08:05 ${NUMBER.blue} disrupted`);
  for (const tab of ['Plan', 'Tickets', 'Account']) {
    await page.getByRole('tab', { name: tab }).click();
    await expect(page).toHaveTitle(tab);
  }
  await page.getByRole('tab', { name: 'Home' }).click();
  await expect(page).toHaveTitle(`08:05 ${NUMBER.blue} disrupted`);
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(page).toHaveTitle('Home');
  await open(page, 'ended');
  await expect(page).toHaveTitle('The disruption has ended');
});

test('the minutes stand in line with the times and the chevron, or below the times', async ({ page }) => {
  await open(page, 'switch');
  const card = row(page, '08:02');
  const box = async (name: string) => (await card.locator(name).boundingBox())!;
  const [chip, times, chevron] = [await box('.difference'), await box('.times'), await box('.journey-line > :last-child')];
  expect(chip.height).toBeCloseTo(24, 0);
  expect(chip.x + chip.width).toBeCloseTo(chevron.x + chevron.width, 0);
  expect(chip.y + chip.height / 2).toBeCloseTo(times.y + times.height / 2, 0);

  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  const [below, above] = [await box('.difference'), await box('.times')];
  expect(below.y - above.y - above.height).toBeGreaterThanOrEqual(6);
});

// ---------------------------------------------------------------- Quick clicks

/** Ionic does not close a sheet that is still opening. */
const tapBeside = async (page: Page) => {
  await page.waitForTimeout(300);
  await page.mouse.click(20, 20);
};

test('a second quick click does nothing', async ({ page }) => {
  await page.goto('/');
  await push(page).dblclick();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  await page.waitForTimeout(600);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page).toHaveURL(/disruption/);
  // Not on what is behind a sheet either.
  await row(page, '08:02').click();
  await page.waitForTimeout(600);
  await button(page, 'Go back').dblclick();
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.waitForTimeout(600);
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('quick clicks on "Check again" open no journey', async ({ page }) => {
  await open(page, 'none');
  await page.waitForTimeout(600);
  const { x, y, width, height } = (await button(page, 'Check again').boundingBox())!;
  for (let i = 0; i < 6; i++) {
    await page.mouse.click(x + width / 2, y + height / 2);
    await page.waitForTimeout(200);
  }
  await expect(row(page, '08:02')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('a click somewhere else works at once', async ({ page }) => {
  // With the mouse itself, because `click` waits near the place of the last click.
  const at = async (control: Locator) => {
    const { x, y, width, height } = (await control.boundingBox())!;
    await page.mouse.click(x + width / 2, y + height / 2);
  };
  await open(page, 'none');
  await page.waitForTimeout(600);
  await at(button(page, 'Check again'));
  await row(page, '08:35').waitFor();
  await at(row(page, '08:35'));
  await expect(page.getByRole('dialog')).toBeVisible();
  // Beside the sheet, then on another journey.
  await tapBeside(page);
  await expect(page.getByRole('dialog')).toBeHidden();
  await at(row(page, '08:10'));
  await expect(sheet(page, 'Your pass is not valid on this journey')).toBeVisible();
});

test('a keyboard or a screen reader does not have to wait', async ({ page }) => {
  await page.goto('/');
  await push(page).press('Enter');
  // Sent at once, with `detail` 0, as a screen reader does.
  await row(page, '08:02').dispatchEvent('click', { detail: 0 });
  await expect(page.getByRole('dialog')).toBeVisible();
});

// ---------------------------------------------------------------- The back button of the browser

const onLockScreen = async (page: Page, title: RegExp) => {
  await expect(push(page)).toContainText(title);
  await expect(page.locator('ion-app')).toHaveCount(0);
};

test('back closes a sheet, then leads to the start of the flow, and only then away', async ({ page }) => {
  await page.goto('about:blank');
  await open(page, 'switch');
  await row(page, '08:02').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  // Forward shows no sheet, but the next tap opens one.
  await page.goForward();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  // "Go back" on a sheet leaves no step behind.
  await row(page, '08:02').click();
  await button(page, 'Go back').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.goBack();
  await onLockScreen(page, /is disrupted/);
  await page.goBack();
  await expect(page).toHaveURL('about:blank');
});

test('back after a switch leads to the start of the flow, which begins anew', async ({ page }) => {
  await open(page, 'switch');
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(heading(page, 'Home')).toBeVisible();
  await button(page, 'Switch back').click();
  await page.goBack();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(heading(page, "You've switched")).toBeVisible();
  await page.goBack();
  await onLockScreen(page, /is disrupted/);
  await push(page).click();
  await expect(row(page, '08:02')).toBeVisible();
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(heading(page, "You've switched")).toBeVisible();
});

test('the message on Home leads to the journeys, and back goes one screen at a time', async ({ page }) => {
  await open(page, 'switch');
  await button(page, 'Home').click();
  await expect(heading(page, 'Your 08:05 to Castle Quay is disrupted')).toBeVisible();
  await expect(page.getByText('Issued 07:28 by Network Control. Updated 07:31')).toBeVisible();
  await button(page, 'See other journeys').click();
  await row(page, '08:02').click();
  await button(page, 'Go back').click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.goBack();
  await expect(heading(page, 'Your 08:05 to Castle Quay is disrupted')).toBeVisible();
  await button(page, 'See other journeys').click();
  await row(page, '08:02').click();
  await button(page, 'Switch trip').click();
  await expect(heading(page, "You've switched")).toBeVisible();
  await page.goBack();
  await onLockScreen(page, /is disrupted/);
});

test('back after a tab leads to the page before', async ({ page }) => {
  await open(page, 'switch');
  await button(page, 'Plan a different trip').click();
  await expect(heading(page, 'Plan')).toBeVisible();
  await page.goBack();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  await page.goBack();
  await onLockScreen(page, /is disrupted/);
  await page.goForward();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
});

test('the mouse on a tab does not change its color', async ({ page }) => {
  await open(page, 'switch');
  const label = page.locator('ion-tab-button[tab="tickets"] ion-label');
  const color = () => label.evaluate((el) => getComputedStyle(el).color);
  const before = await color();
  await label.hover();
  expect(await color()).toBe(before);
});

test('back at the start, the title and the focus are those of the lock screen', async ({ page }) => {
  await page.goto('/?flow=switch');
  await expect(push(page)).not.toBeFocused();
  await push(page).click();
  await expect(page).toHaveTitle(/disrupted/);
  await page.goBack();
  await expect(page).toHaveTitle(APP_NAME);
  await expect(push(page)).toBeFocused();
});

// ---------------------------------------------------------------- Focus after a tap

/** A click sent by a script does not give the focus to the button, as in Safari. */
const tapped = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: true }).dispatchEvent('click');

test('after a sheet has closed, the focus is on what opened it, or on the heading', async ({ page }) => {
  await open(page, 'switch');
  for (const close of [() => tapped(page, 'Go back'), () => tapBeside(page), () => page.goBack()]) {
    await tapped(page, /^Leaves 08:02/);
    await expect(page.getByRole('dialog')).toBeVisible();
    await close();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(row(page, '08:02')).toBeFocused();
  }
  await tapped(page, /^Leaves 08:02/);
  await tapped(page, 'Switch trip');
  await expect(heading(page, 'Home')).toBeFocused();
  await tapped(page, 'Switch back');
  await tapped(page, 'Keep my new trip');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(button(page, 'Switch back')).toBeFocused();
  await tapped(page, 'Switch back');
  await tapped(page, 'Switch back anyway');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(heading(page, 'Home')).toBeFocused();
});

test('after going back, the focus is on the control that was used there', async ({ page }) => {
  await open(page, 'switch');
  await button(page, 'Plan a different trip').click();
  await expect(heading(page, 'Plan')).toBeFocused();
  await page.goBack();
  await expect(button(page, 'Plan a different trip')).toBeFocused();
  await row(page, '08:10').click();
  await button(page, 'Switch anyway').click();
  await button(page, 'Open Tickets').click();
  await expect(heading(page, 'Tickets')).toBeFocused();
  await page.goBack();
  await expect(button(page, 'Open Tickets')).toBeFocused();
});

test('a focus line shows after a key, but not after a click', async ({ page }) => {
  await open(page, 'switch');
  const line = () => row(page, '08:02').evaluate((el) => getComputedStyle(el).outlineStyle);
  await row(page, '08:02').click();
  await button(page, 'Go back').click();
  await expect(row(page, '08:02')).toBeFocused();
  expect(await line()).toBe('none');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(row(page, '08:02')).toBeFocused();
  expect(await line()).toBe('solid');
});

// ---------------------------------------------------------------- iPhone

test('1rem is 16px on an iPhone, and grows with the text size of the phone', async ({ page }) => {
  // Chrome has no Apple sizes, so the test says what the phone would.
  await page.addInitScript(() => (CSS.supports = () => true));
  const phoneSays = (size: number) => page.addStyleTag({ content: `.text-size { font-size: ${size}px !important; }` });
  const root = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  await page.goto('/?flow=switch');
  await phoneSays(17);
  await expect.poll(root).toBeCloseTo(16);
  await phoneSays(34);
  await expect.poll(root).toBeCloseTo(32);
  // The largest size of an iPhone. A tenth of the width is the limit, so that nothing is cut.
  await phoneSays(53);
  for (const width of [320, 402]) {
    await page.setViewportSize({ width, height: 714 });
    await expect.poll(root).toBeCloseTo(width / 10);
  }
  await page.setViewportSize({ width: 320, height: 714 });
  await push(page).click();
  await expect(heading(page, `08:05 ${NUMBER.blue} disrupted`)).toBeVisible();
  const cut = await page.locator('ion-tab-button, .page h1').evaluateAll((all) =>
    all.filter((el) => {
      const { left, right } = el.getBoundingClientRect();
      return left < -0.5 || right > innerWidth + 0.5 || el.scrollWidth > el.clientWidth + 1;
    }).map((el) => el.textContent),
  );
  expect(cut).toEqual([]);
});

// The window of a computer, and what a phone browser shows with its address bar. The Android sizes are those
// of a Pixel 8, Pixel 8 Pro and Pixel 9 in Playwright's list of devices.
const computers = [[1453, 843], [1512, 858], [1440, 788], [1440, 755]] as const;
const iphones = [[402, 874], [390, 844], [402, 714], [390, 664]] as const;
const androids = [[412, 839], [448, 921], [360, 732]] as const;
for (const [width, height] of [...computers, ...iphones, ...androids]) {
  test(`three journeys and what follows are in sight at ${width} × ${height}`, async ({ page, phone }) => {
    const others: readonly (readonly [number, number])[] = phone === 'android' ? iphones : androids;
    test.skip(others.some(([w, h]) => w === width && h === height), 'a size of the other phone');
    await page.setViewportSize({ width, height });
    await open(page, 'switch');
    const plan = (await button(page, 'Plan a different trip').boundingBox())!;
    const bar = (await page.locator('ion-tab-bar').boundingBox())!;
    expect(bar.y - plan.y - plan.height).toBeGreaterThanOrEqual(8);
    // On a lower screen, the small lines at the end need a little scrolling. The iPhone has 7 px left at 843.
    if (height < 830) return;
    const last = (await page.getByText('Disruption from Network Control').filter({ visible: true }).boundingBox())!;
    expect(bar.y - last.y - last.height).toBeGreaterThanOrEqual(phone === 'android' ? 8 : 6);
  });
}

test('with a sheet open, only the sheet can be reached', async ({ page }) => {
  await open(page, 'switch');
  await row(page, '08:02').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  // Playwright still finds what is inert. Browsers and screen readers do not.
  const others = page.locator('ion-tab-bar[inert], .panel-open[inert]');
  await expect(others).toHaveCount(2);
  await button(page, 'Go back').click();
  await expect(others).toHaveCount(0);
  // Beside the phone, the list of flows stays usable.
  await page.setViewportSize(wide);
  await row(page, '08:02').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await link(page, 'Start again').click();
  await expect(push(page)).toBeVisible();
});

// ---------------------------------------------------------------- The panel

test('on a phone, back closes the list of flows, and the page behind stays', async ({ page }) => {
  await open(page, 'switch');
  const flows = button(page, 'Flows');
  await flows.click();
  await expect(button(page, 'Close')).toBeFocused();
  await page.goBack();
  await expect(button(page, 'Close')).toBeHidden();
  await expect(flows).toBeFocused();
  await expect(heading(page, 'Other ways to Castle Quay')).toBeVisible();
  // "Close" leaves no step behind.
  await flows.click();
  await button(page, 'Close').click();
  await expect(button(page, 'Close')).toBeHidden();
  await page.goBack();
  await onLockScreen(page, /is disrupted/);
  // On the lock screen, the flow does not begin anew.
  await flows.click();
  await page.goBack();
  await expect(button(page, 'Close')).toBeHidden();
  await onLockScreen(page, /is disrupted/);
});

test('the panel changes the phone, and the choice stays', async ({ page, phone }) => {
  await page.setViewportSize(wide);
  await page.goto('/?flow=ended');
  const chosen = (name: string) => expect(page.getByRole('navigation', { name: 'Phone' }).locator('[aria-current]')).toHaveText(name);
  await chosen(phone === 'android' ? 'Android' : 'iPhone');
  await link(page, 'Android').click();
  await chosen('Android');
  await expect(page).toHaveURL('/?flow=ended&phone=android');
  await expect(page.locator('html')).toHaveAttribute('data-phone', 'android');
  await page.goto('/?flow=none');
  await chosen('Android');
  await link(page, 'iPhone').click();
  await chosen('iPhone');
  await expect(page).toHaveURL('/?flow=none');
  await expect(page.locator('html')).toHaveAttribute('data-phone', 'iphone');
});

test('the app also starts where the browser blocks storage', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', { get: () => { throw new DOMException('blocked', 'SecurityError'); } });
  });
  await page.goto('/?flow=switch&phone=android');
  await expect(push(page)).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-phone', 'android');
});

test('the alert and the frame are those of the phone', async ({ page, phone }) => {
  const android = phone === 'android';
  await page.setViewportSize(wide);
  await page.goto('/?flow=switch');
  // Android also names the app.
  await expect(push(page)).toHaveText(android ? new RegExp(`^${APP_NAME} · nowYour 08:05`) : /^Your 08:05.*disruptednow/);
  await expect(page.locator('.gesture-line')).toBeVisible({ visible: android });
  // A real phone shows its own line.
  await page.setViewportSize({ width: 412, height: 839 });
  await expect(page.locator('.gesture-line')).toBeHidden();
});

test('the font comes from the app itself', async ({ page, phone }) => {
  const asked: string[] = [];
  page.on('request', (request) => asked.push(request.url()));
  await open(page, 'switch');
  const roboto = await page.evaluate(async () => (await document.fonts.ready, [...document.fonts].some((f) => f.status === 'loaded')));
  expect(roboto).toBe(phone === 'android');
  expect(asked.filter((url) => !/^(http:\/\/localhost|data:)/.test(url))).toEqual([]);
});

test('the panel lists three flows', async ({ page }) => {
  await page.setViewportSize(wide);
  // An address from before opens the first one.
  await page.goto('/?flow=alerts');
  await expect(heading(page, APP_NAME)).toBeVisible();
  await expect(page.getByText('Three flows to try on the phone.')).toBeVisible();
  await expect(page.locator('.flow a')).toHaveText([
    'Switch to another journey', 'No other journeys yet', 'You switched', 'You kept your trip',
  ]);
  await expect(page.locator('.flow a[aria-current]')).toHaveText('Switch to another journey');
});

test('on a phone, the panel is behind a button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?flow=none');
  await button(page, 'Flows').click();
  await expect(button(page, 'Close')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button(page, 'Flows')).toBeFocused();
  await button(page, 'Flows').click();
  await link(page, 'You switched').click();
  await expect(push(page)).toContainText('disruption has ended');
});

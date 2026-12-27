import AxeBuilder from '@axe-core/playwright';
import { copy } from '../../src/copy';
import { NUMBER } from '../../src/data/scenarios';
import { expect, test, type Page } from './base';

const sizes = [
  { name: '390 px', width: 390, height: 664, text: 100 },
  { name: '320 px', width: 320, height: 568, text: 100 },
  { name: '320 px, text at 200%', width: 320, height: 568, text: 200 },
];

/** Every value that may stand in a text. Anything else on a screen is a made-up word. */
const VALUE = [
  String.raw`\d\d:\d\d`,
  String.raw`\d+(?: (?:min|minutes?|changes?))?`,
  NUMBER.blue, NUMBER.green, `(?:Replacement b|[Bb])us ${NUMBER.bus}`, 'Replacement',
  'Alder Street', 'Northgate', 'Castle Quay',
  'Signal failure', 'Network Control', 'pass', 'Pass',
].join('|');
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
const templates = Object.values(copy)
  .map((t) => t.split(/\*\*\{\w+\}\*\*/).map(escape).join(`(?:${VALUE})`))
  .join('|');
const approved = new RegExp(String.raw`^(?:(?:${templates})\.? ?)+$`);
/** Values that stand alone: times, the number on a badge, the place above the list. */
const data = new RegExp(String.raw`^(?:\d\d:\d\d|${Object.values(NUMBER).join('|')}|Castle Quay)$`);

/** Every screen of the four flows: a text that only it shows, and the controls that lead to it. */
const screens: [name: string, shows: string, address: string, ...clicks: (string | RegExp)[]][] = [
  ['flow 1, lock screen', 'to arrive by 08:43', 'switch'],
  ['flow 1, journeys', 'Planned arrival 08:31', 'switch', /is disrupted/],
  ['flow 1, step-free only', 'Planned arrival 08:31', 'switch', /is disrupted/, 'Step-free only'],
  ['flow 1, sheet', 'From Alder Street · 1 change', 'switch', /is disrupted/, /^Leaves 08:02/],
  ['flow 1, sheet for the bus', "You'll need a different ticket", 'switch', /is disrupted/, /^Leaves 08:10/],
  ['flow 1, sheet for the later train', 'Switch to the 08:35', 'switch', /is disrupted/, /^Leaves 08:35/],
  ['flow 1, new trip', 'You now arrive at 08:43', 'switch', /is disrupted/, /^Leaves 08:02/, 'Switch trip'],
  ['flow 1, new trip by bus', 'You now arrive at 08:52', 'switch', /is disrupted/, /^Leaves 08:10/, 'Switch anyway'],
  ['flow 1, Tickets for the bus', 'Your pass is not valid on this trip', 'switch', /is disrupted/, /^Leaves 08:10/, 'Switch anyway', 'Open Tickets'],
  ['flow 1, new trip by later train', 'Switched from the 08:05', 'switch', /is disrupted/, /^Leaves 08:35/, 'Switch trip'],
  ['flow 1, sheet to switch back', 'You can still switch back', 'switch', /is disrupted/, /^Leaves 08:02/, 'Switch trip', 'Switch back'],
  ['flow 1, switched back', 'Disrupted', 'switch', /is disrupted/, /^Leaves 08:02/, 'Switch trip', 'Switch back', 'Switch back anyway'],
  ['flow 1, Plan', 'From', 'switch', /is disrupted/, 'Plan a different trip'],
  ['flow 1, in the app', 'to arrive by 08:43', 'switch&alerts=in-app'],
  ['flow 1, alerts off', 'No alert sent', 'switch&alerts=off'],
  ['flow 2, lock screen', 'No other journeys yet', 'none'],
  ['flow 2, no journeys', "We'll alert you when we find one", 'none', /is disrupted/],
  ['flow 2, after "Check again"', 'Planned arrival 08:31', 'none', /is disrupted/, 'Check again'],
  ['flow 2, in the app', 'No other journeys yet', 'none&alerts=in-app'],
  ['flow 2, no journeys, no push', 'This screen updates when we find one', 'none&alerts=in-app', 'See details'],
  ['flow 2, alerts off', 'See details', 'none&alerts=off'],
  ['flow 3, lock screen', 'Nothing changes unless you choose', 'ended'],
  ['flow 3, after a switch', 'Confirmed 07:50', 'ended', /has ended/],
  ['flow 3, switched back', 'to Castle Quay', 'ended', /has ended/, 'Switch back'],
  ['flow 3, new trip kept', 'Switched from the 08:05', 'ended', /has ended/, 'Keep my new trip'],
  ['flow 3, sheet to switch back', 'Planned arrival 08:31.', 'ended', /has ended/, 'Keep my new trip', 'Switch back'],
  ['flow 3, in the app', 'Nothing changes unless you choose', 'ended&alerts=in-app'],
  ['flow 3, alerts off', 'no longer affected', 'ended&alerts=off'],
  ['flow 3, lock screen, trip kept', 'is no longer affected', 'ended-kept'],
  ['flow 3, trip kept', 'Your 08:05 trip is no longer affected', 'ended-kept', /has ended/],
  ['flow 3, back on Home', 'to Castle Quay', 'ended-kept', /has ended/, 'Back to my trip'],
  ['flow 3, trip kept, in the app', 'is no longer affected', 'ended-kept&alerts=in-app'],
  ['flow 3, trip kept, alerts off', 'to Castle Quay', 'ended-kept&alerts=off'],
  ['flow 4, Account', 'Notifications', 'alerts'],
  ['flow 4, Notifications', 'On your lock screen', 'alerts', 'Notifications'],
  ['flow 4, Notifications, off', 'On your lock screen', 'alerts&alerts=off', 'Notifications'],
];

/** The page or sheet in front. During a change of page, Ionic has two of them. */
const FRONT = '.lock, ion-modal.show-modal, .ion-page.page:not(.ion-page-hidden, .ion-page-invisible)';

/** Wait for one page in front that shows the text, and until nothing moves. */
const settled = (page: Page, sheet: boolean, shows: string) =>
  page.waitForFunction(
    ([front, sheet, shows]) => {
      const all = [...document.querySelectorAll(front)].filter((el) => el.checkVisibility());
      const pages = all.filter((el) => !el.matches('ion-modal'));
      const sheets = all.filter((el) => el.matches('ion-modal'));
      const there = (sheet ? sheets[0] : pages[0])?.textContent?.includes(shows);
      const moving = document.getAnimations().some((a) => a.playState === 'running');
      return pages.length === 1 && sheets.length === (sheet ? 1 : 0) && there && !moving;
    },
    [FRONT, sheet, shows] as const,
    { timeout: 5000 },
  );

for (const [name, shows, address, ...clicks] of screens) {
  for (const size of sizes) {
    test(`${name} at ${size.name}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto(`/?flow=${address}`);
      await page.evaluate((text) => (document.documentElement.style.fontSize = `${text}%`), size.text);
      for (const click of clicks) {
        const exact = typeof click === 'string';
        const control = (role: 'button' | 'link' | 'switch') => page.locator('.phone').getByRole(role, { name: click, exact });
        await control('button').or(control('link')).or(control('switch')).last().click();
      }
      const locked = clicks.length === 0 && (await page.locator('.lock').count()) > 0;
      expect(locked).toBe(name.includes('lock screen'));
      if (!locked) await expect(page.locator('ion-tab-bar')).toBeVisible();
      await settled(page, name.includes('sheet'), shows);
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${size.width}-${size.text}-${name.replace(/[^\w]+/g, '-')}.png` });

      const found = await page.evaluate(() => {
        const visible = (el: Element) => el.checkVisibility({ visibilityProperty: true });
        const app = document.querySelector('ion-app, .lock')!;
        const all = [...app.querySelectorAll('*')].filter(visible);
        // The note for reviewers on Plan and Tickets is not part of the app.
        // The heading of the list has two sizes, but is one text.
        const heading = all.filter((el) => el.matches('.place')).map((el) => el.textContent!);
        const words = all.filter((el) => !el.matches('.prototype-note, .place *')).flatMap((el) =>
          [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent!.trim()).map((n) => n.textContent!.trim()),
        ).concat(heading);
        const wide = all
          .filter((el) => el.closest('.lock, .page-head, .page-body, .sheet-body') && !el.closest('.spoken'))
          .filter((el) => el.getBoundingClientRect().right > innerWidth + 0.5 || (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && !el.matches('ion-icon, input')))
          .map((el) => `${el.tagName}.${el.className}`);
        const small = [...app.querySelectorAll('button, ion-button, ion-toggle, ion-radio, a, ion-tab-button, ion-back-button, input')]
          .filter(visible)
          .filter((el) => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; })
          .map((el) => `${el.tagName} ${el.textContent}`);
        return { words, wide, small };
      });
      expect(found.words.length).toBeGreaterThan(2);
      // The words on the lock screen are checked in `flows.test.ts`.
      if (!locked) expect(found.words.filter((w) => !approved.test(w) && !data.test(w) && w !== '.'), 'words not in copy.md').toEqual([]);
      expect(found.wide, 'cut or too wide').toEqual([]);
      expect(found.small, 'touch size below 44').toEqual([]);

      const { violations } = await new AxeBuilder({ page })
        .include('.phone')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    });
  }
}

test('the panel for reviewers', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/?flow=ended&alerts=off');
  await expect(page.getByRole('link', { name: 'Turn push back on' })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('.panel').analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { copy } from '../../src/copy';
import { NUMBER, scenarios } from '../../src/data/scenarios';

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
  'Signal failure', 'Staff shortage', 'Network Control', 'pass', 'Pass',
].join('|');
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
const templates = Object.values(copy)
  .map((t) => t.split(/\*\*\{\w+\}\*\*/).map(escape).join(`(?:${VALUE})`))
  .join('|');
const approved = new RegExp(String.raw`^(?:(?:${templates})\.? ?)+$`);
/** Values that stand alone: times, the number on a badge, the place above the list, the count on a tab. */
const data = new RegExp(String.raw`^(?:\d\d:\d\d|${Object.values(NUMBER).join('|')}|Castle Quay|\d)$`);

for (const { id } of scenarios) {
  for (const size of sizes) {
    test(`${id} at ${size.name}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto(`/?state=${id}`);
      await page.evaluate((text) => (document.documentElement.style.fontSize = `${text}%`), size.text);
      await expect(page.locator('ion-tab-bar')).toBeVisible();
      await page.waitForFunction(() => {
        const modal = document.querySelector('ion-modal.show-modal');
        return !location.search.match(/S10-sheet|S11-sheet|S15.*sheet|S17|S24/) || modal;
      });

      const found = await page.evaluate(() => {
        const visible = (el: Element) => el.checkVisibility({ visibilityProperty: true });
        const app = document.querySelector('ion-app')!;
        const all = [...app.querySelectorAll('*')].filter(visible);
        const words = all.flatMap((el) =>
          [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent!.trim()).map((n) => n.textContent!.trim()),
        );
        const wide = all
          .filter((el) => el.closest('.page-head, .page-body, .sheet-body') && !el.closest('.spoken'))
          .filter((el) => el.getBoundingClientRect().right > innerWidth + 0.5 || (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && !el.matches('ion-icon, input')))
          .map((el) => `${el.tagName}.${el.className}`);
        const small = [...app.querySelectorAll('button, ion-button, ion-toggle, ion-radio, a, ion-tab-button, ion-back-button, input')]
          .filter(visible)
          .filter((el) => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; })
          .map((el) => `${el.tagName} ${el.textContent}`);
        return { words, wide, small };
      });
      expect(found.words.length).toBeGreaterThan(4);
      expect(found.words.filter((w) => !approved.test(w) && !data.test(w) && w !== '.'), 'words not in copy.md').toEqual([]);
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

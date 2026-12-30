import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const files = ['parts', 'pages'].flatMap((dir) =>
  readdirSync(join('src', dir)).map((name) => join('src', dir, name)),
);

/** The hidden text for screen readers has fixed sizes. They are a technique, not a look. */
const withoutSpoken = (css: string) => css.replace(/\.spoken \{[^}]*\}/, '');

test.each(files)('%s takes every color and size from the theme file', (file) => {
  const code = withoutSpoken(readFileSync(file, 'utf8'));
  const raw = code.match(/#[\da-f]{3,8}\b|\brgba?\(|\b(?!0px)[\d.]+(?:px|r?em|vh|vw)\b/gi);
  expect(raw).toBeNull();
  expect(code).not.toMatch(/style=|\.ios\b|mode=/);
});

const palette = readFileSync('src/palette.css', 'utf8');

test("the palette has every color role of the designer's file, and no yellow", () => {
  const roles = (css: string) => css.match(/--transit-[\w-]+(?=:)/g);
  const ours = ['--transit-delay-chip'];
  expect(roles(palette)!.filter((role) => !ours.includes(role))).toEqual(roles(readFileSync('workflow/look/NextLine-Palette.css', 'utf8')));
  const all = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((name) => /\.(css|tsx?)$/.test(name))
    .map((name) => readFileSync(join('src', name), 'utf8'));
  // Yellow has far more red and green than blue.
  const colors = all.join().match(/#[\da-f]{6}\b/gi)!;
  const yellow = colors.filter((hex) => {
    const [red, green, blue] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return Math.min(red!, green!) - blue! > 60;
  });
  expect(yellow).toEqual([]);
});

/** WCAG 2.2 contrast of two colors from the palette. */
function contrast(a: string, b: string): number {
  const light = [a, b].map((name) => {
    const hex = palette.match(new RegExp(`--transit-${name}: #(\\w{6})`))![1]!;
    const [red, green, blue] = [0, 2, 4]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue! + 0.05;
  });
  return Math.max(...light) / Math.min(...light);
}

/** The browser tests check text. These are the shapes that carry meaning without text. */
test.each([
  ['access-active', 'access-track'],
  ['access-inactive', 'access-track'],
  ['action-secondary-border', 'surface-page'],
  ['text-inverse', 'surface-header'],
  ['notice-mark', 'notice-icon'],
  ['notice-icon', 'surface-card'],
  ['route-arrow', 'surface-card'],
  ['pass-symbol', 'pass-valid'],
  ['pass-symbol', 'pass-invalid'],
])('%s stands out from %s', (a, b) => {
  expect(contrast(a, b)).toBeGreaterThanOrEqual(3);
});

test.each([
  ['action-primary-text', 'action-primary'],
  ['route-bus-text', 'route-bus'],
  ['text-heading', 'surface-page'],
  ['text-time', 'surface-card'],
  ['text-delay', 'delay-chip'],
])('text in %s can be read on %s', (a, b) => {
  expect(contrast(a, b)).toBeGreaterThanOrEqual(4.5);
});

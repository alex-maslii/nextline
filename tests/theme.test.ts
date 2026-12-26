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

import { expect, test } from 'vitest';
import { copy, plain, say, type CopyKey } from '../src/copy';
import { approvedCopy } from './markdown';

const approved = approvedCopy();
const VALUE = /\*\*(.+?)\*\*/g;

/** Put the approved example values into our string, in order. */
function withExamples(key: string, text: string): string {
  const examples = [...approved.get(key)!.matchAll(VALUE)].map((m) => m[1]);
  let i = 0;
  return text.replace(VALUE, () => `**${examples[i++]}**`);
}

test('copy.md was read in full', () => {
  expect(approved.size).toBe(168);
});

// `copy.md` also has the texts of the states that are only in the engineering notes.
test('every text in the app is in copy.md', () => {
  expect(Object.keys(copy).filter((key) => !approved.has(key))).toEqual([]);
});

test.each(Object.entries(copy))('%s has the approved words', (key, text) => {
  expect(withExamples(key, text)).toBe(approved.get(key));
});

test('every value in copy.ts is a named placeholder', () => {
  for (const [key, text] of Object.entries(copy)) {
    for (const [, inner] of text.matchAll(VALUE)) expect(inner, key).toMatch(/^\{\w+\}$/);
    expect(text.replace(VALUE, ''), key).not.toMatch(/[{}*]/);
  }
});

test('say marks the values that came from data', () => {
  const phrase = say('alert.new.title', { departs: '08:05', destination: 'Castle Quay' });
  expect(plain(phrase)).toBe('Your 08:05 to Castle Quay is disrupted');
  expect(phrase.parts.filter((p) => p.value).map((p) => p.text)).toEqual(['08:05', 'Castle Quay']);
  expect(plain(say('wait.push' satisfies CopyKey))).toBe("We'll alert you when we find one.");
});

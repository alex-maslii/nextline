import { expect, test } from 'vitest';
import { choosePhone, flowQuery } from '../src/phone';

const pixel = 'Mozilla/5.0 (Linux; Android 16) Chrome/146 Mobile';

test.each([
  ['nothing said: the iPhone', '', null, '', 'iphone'],
  ['the address', '?flow=none&phone=android', null, '', 'android'],
  ['the last choice in this tab', '?flow=none', 'android', '', 'android'],
  ['the address before the last choice', '?phone=iphone', 'android', '', 'iphone'],
  ['a real Android phone', '', null, pixel, 'android'],
  ['the choice before the real phone', '', 'iphone', pixel, 'iphone'],
  ['a phone that does not exist', '?phone=other', 'other', '', 'iphone'],
] as const)('%s', (_, search, last, browser, phone) => {
  expect(choosePhone(search, last, browser)).toBe(phone);
});

test('the address names Android only', () => {
  expect(flowQuery('none', 'iphone')).toBe('?flow=none');
  expect(flowQuery('none', 'android')).toBe('?flow=none&phone=android');
});

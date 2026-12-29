import { fireEvent, render, waitFor } from '@testing-library/react';
import { expect, test } from 'vitest';
import { openAddress, Stage } from '../src/stage/Stage';

const open = (address: string) => {
  window.history.replaceState(null, '', address);
  const { id } = openAddress();
  return { id, at: location.pathname + location.search };
};

test.each([
  ['/', { id: 'switch', at: '/?flow=switch' }],
  ['/?flow=none', { id: 'none', at: '/?flow=none' }],
  ['/?flow=ended-kept', { id: 'ended-kept', at: '/?flow=ended-kept' }],
  // An address from before, when there was a flow for the alert settings.
  ['/?flow=alerts&alerts=off', { id: 'switch', at: '/?flow=switch' }],
  ['/tickets?flow=ended', { id: 'ended', at: '/?flow=ended' }],
  ['/?flow=unknown', { id: 'switch', at: '/?flow=switch' }],
])('%s starts a flow', (address, expected) => {
  expect(open(address)).toEqual(expected);
});

test('the alert opens the app, in iOS mode, with four tabs that work', async () => {
  window.history.replaceState(null, '', '/');
  const { container } = render(<Stage {...openAddress()} />);
  fireEvent.click(container.querySelector('.push')!);
  const tabs = [...container.querySelectorAll('ion-tab-button')];
  expect(tabs.map((t) => t.textContent)).toEqual(['Home', 'Plan', 'Tickets', 'Account']);
  await waitFor(() => expect(location.pathname).toBe('/home/disruption'));
  expect(document.documentElement).toHaveAttribute('mode', 'ios');

  fireEvent.click(tabs[2]!);
  await waitFor(() => expect(location.pathname).toBe('/tickets'));
});

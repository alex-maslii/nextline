import { fireEvent, render, waitFor } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';
import { openAddress, Stage } from '../src/stage/Stage';

beforeEach(() => sessionStorage.clear());

const open = (address: string) => {
  window.history.replaceState(null, '', address);
  const { id, start } = openAddress();
  return { id, alerts: start.alerts, at: location.pathname + location.search };
};

test.each([
  ['/', { id: 'switch', alerts: 'push', at: '/?flow=switch' }],
  ['/?flow=none', { id: 'none', alerts: 'push', at: '/?flow=none' }],
  ['/?flow=ended-kept', { id: 'ended-kept', alerts: 'push', at: '/?flow=ended-kept' }],
  ['/?flow=alerts', { id: 'alerts', alerts: 'push', at: '/account?flow=alerts' }],
  ['/tickets?flow=ended', { id: 'ended', alerts: 'push', at: '/?flow=ended' }],
  ['/?flow=unknown', { id: 'switch', alerts: 'push', at: '/?flow=switch' }],
  ['/?flow=none&alerts=off', { id: 'none', alerts: 'off', at: '/home?flow=none' }],
])('%s starts a flow', (address, expected) => {
  expect(open(address)).toEqual(expected);
});

test('the saved alert choice counts, unless it makes no sense', () => {
  sessionStorage.setItem('alerts', 'in-app');
  expect(open('/?flow=ended')).toEqual({ id: 'ended', alerts: 'in-app', at: '/home?flow=ended' });
  sessionStorage.setItem('alerts', 'nonsense');
  expect(open('/').alerts).toBe('push');
});

test('the app opens on Home, in iOS mode, with four tabs that work', async () => {
  window.history.replaceState(null, '', '/?alerts=in-app');
  const { container } = render(<Stage {...openAddress()} />);
  const tabs = [...container.querySelectorAll('ion-tab-button')];
  expect(tabs.map((t) => t.textContent)).toEqual(['Home', 'Plan', 'Tickets', 'Account']);
  await waitFor(() => expect(location.pathname).toBe('/home'));
  expect(document.documentElement).toHaveAttribute('mode', 'ios');

  fireEvent.click(tabs[2]!);
  await waitFor(() => expect(location.pathname).toBe('/tickets'));
});

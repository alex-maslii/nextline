import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { openAddress, Stage } from '../src/stage/Stage';

test('the app opens on Home, in iOS mode, with four tabs that work', async () => {
  window.history.replaceState(null, '', '/home');
  const { container } = render(<Stage {...openAddress()} />);
  const tabs = [...container.querySelectorAll('ion-tab-button')];
  expect(tabs.map((t) => t.textContent)).toEqual(['Home', 'Plan', 'Tickets', 'Account']);
  await waitFor(() => expect(location.pathname).toBe('/home'));
  expect(document.documentElement).toHaveAttribute('mode', 'ios');

  await userEvent.click(tabs[2]!);
  await waitFor(() => expect(location.pathname).toBe('/tickets'));
});

import { alertText } from '../state/trip';
import type { TripState } from '../state/types';
import type { OpenSheet } from '../state/rider';

/** Where a state opens: the page, and the sheet if there is one. The rest open the disruption screen. */
type View = { path: string; sheet?: OpenSheet };

const HOME = '/home';
const DISRUPTION = '/home/disruption';
const green: OpenSheet = { kind: 'switch', id: 'green-0802' };

const views: Record<string, View> = {
  'S1-planned': { path: HOME },
  S2: { path: HOME },
  // The badge clears when the rider opens Home, so this one opens on another tab.
  S3: { path: '/plan' },
  S4: { path: HOME },
  S5: { path: HOME },
  'S5-settings': { path: '/account/alerts' },
  S7: { path: HOME },
  'S10-sheet': { path: DISRUPTION, sheet: { kind: 'switch', id: 'bus-0810' } },
  'S11-sheet': { path: DISRUPTION, sheet: green },
  'S15-sheet': { path: DISRUPTION, sheet: green },
  'S15-disrupted-sheet': { path: DISRUPTION, sheet: green },
  S16: { path: HOME },
  'S16-later': { path: HOME },
  S17: { path: HOME, sheet: { kind: 'back' } },
  'S22-unchecked': { path: HOME },
  S24: { path: DISRUPTION, sheet: green },
};

export const viewOf = (id: string): View => views[id] ?? { path: DISRUPTION };

/** The alert that is on the lock screen now, if the last one was a push. */
export function pushed(s: TripState) {
  const last = s.log.at(-1);
  return last?.channel === 'push' ? { ...alertText(last), sent: last.sent } : undefined;
}

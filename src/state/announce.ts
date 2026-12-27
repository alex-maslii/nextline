import { say, type Phrase } from '../copy';
import { clock } from './time';
import { currentDisruption, currentTrip, hiddenByFilter, listStatus, offers } from './trip';
import type { TripState } from './types';

/** What a screen reader says after a change that does not move the focus. */
export function announcement(before: TripState, after: TripState): Phrase | undefined {
  if (before.switchedTo !== after.switchedTo) {
    const { departs, arrives } = currentTrip(after);
    return say('sr.switched', { departs: clock(departs), arrives: clock(arrives) });
  }
  // Nothing about journeys if there is no list for the rider to look at.
  if (!currentDisruption(after)) return undefined;
  if (before.stepFreeOnly !== after.stepFreeOnly) {
    return say('sr.filter', {
      shown: String(offers(after).length),
      hidden: String(hiddenByFilter(after)),
    });
  }
  const status = listStatus(after);
  if (status === listStatus(before)) return undefined;
  if (status === 'loading') return say('screen.loading');
  return status === 'journeys' ? say('sr.updated') : undefined;
}

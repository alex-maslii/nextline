import { say, type Phrase } from '../copy';
import { clock } from './time';
import { currentDisruption, currentTrip, ended, expectedEnd, hiddenByFilter, listStatus, offers } from './trip';
import type { TripState } from './types';

const rows = (s: TripState) =>
  offers(s).map((o) => [o.journey.id, o.problem, o.journey.ticket].join()).join(';');

function endOf(s: TripState): string {
  const r = currentDisruption(s);
  return r ? JSON.stringify(expectedEnd(s, r)) : '';
}

/** What a screen reader says after a change that does not move the focus. */
export function announcement(before: TripState, after: TripState): Phrase | undefined {
  if (before.switchedTo !== after.switchedTo) {
    const { departs, arrives } = currentTrip(after);
    return say('sr.switched', { departs: clock(departs), arrives: clock(arrives) });
  }
  if (!before.online && after.online) return undefined;
  if (before.online && !after.online) return say('offline.title');
  if (!before.switchFailed && after.switchFailed) return say('confirm.failed.title');
  if (!ended(before) && ended(after)) return say('ended.title');

  const status = listStatus(after);
  if (before.settings.stepFreeOnly !== after.settings.stepFreeOnly) {
    const shown = offers(after).length;
    if (status !== 'journeys') return status === 'none-step-free' ? say('filter.none') : undefined;
    return say(shown === 1 ? 'sr.filter.one' : 'sr.filter', {
      shown: String(shown),
      hidden: String(after.settings.stepFreeOnly ? hiddenByFilter(after) : 0),
    });
  }

  // Nothing about journeys if there is no list for the rider to look at.
  if (!currentDisruption(after) && !ended(after)) return undefined;
  const asked = after.planner.checked !== before.planner.checked;
  const newStatus = listStatus(before) !== status;
  if (newStatus || asked) {
    if (status === 'loading') return say('screen.loading');
    if (status === 'failed') return say('error.title');
    if (status === 'none-step-free') return say('filter.none');
    if (status === 'none') {
      return say('none.title', { destination: after.original.stops.at(-1)! });
    }
  }
  const changed = newStatus || rows(before) !== rows(after) || endOf(before) !== endOf(after);
  return changed ? say('sr.updated') : undefined;
}

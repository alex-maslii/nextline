import { expect, test } from 'vitest';
import { plain } from '../src/copy';
import { NUMBER, blue0835, bus0810, flowIds, green0802, openFlow, savedTrip, usual } from '../src/data/scenarios';
import { announcement } from '../src/state/announce';
import {
  alertRecord,
  alertText,
  currentDisruption,
  currentTrip,
  ended,
  hiddenByFilter,
  homeBanner,
  isLaterOnLine,
  listStatus,
  nameFirst,
  nameOf,
  newArrivalHolds,
  newTripDependsOn,
  nextState,
  offers,
  originalDisruption,
} from '../src/state/trip';
import type { TripEvent, TripState } from '../src/state/types';
import { offerView, tripView } from '../src/state/words';
import { approvedCopy } from './markdown';

const approved = approvedCopy();
const words = (key: string) => approved.get(key)!.replaceAll('**', '');

type Now = TripEvent extends infer E ? (E extends unknown ? Omit<E, 'at'> : never) : never;
const then = (s: TripState, ...events: Now[]) =>
  events.reduce((now, event) => nextState(now, { at: now.now, ...event } as TripEvent), s);
const to = (id: string): Now => ({ type: 'switch', id });
const back: Now = { type: 'switch-back' };

const listed = (s: TripState) => offers(s).map((o) => o.journey.id);
const sent = (s: TripState) => s.log.map((a) => `${a.kind} ${a.channel}`);
const lastAlert = (s: TripState) => alertText(s.log.at(-1)!);
const recorded = (s: TripState) => {
  const phrase = alertRecord(s);
  return phrase && plain(phrase);
};
const announced = (before: TripState, after: TripState) => {
  const phrase = announcement(before, after);
  return phrase && plain(phrase);
};

test('a flow always starts the same way, with the step-free switch off', () => {
  for (const id of flowIds) {
    expect(openFlow(id)).toEqual(openFlow(id));
    expect(openFlow(id).stepFreeOnly).toBe(false);
  }
});

// ---------------------------------------------------------------- Flow 1

test('flow 1 starts with one push alert, with the approved words', () => {
  const s = openFlow('switch');
  expect(sent(s)).toEqual(['new push']);
  expect(lastAlert(s)).toEqual({ title: words('alert.new.title'), body: words('alert.new.body') });
  expect(recorded(s)).toBe('Alert sent 07:29');
});

test('flow 1 lists three journeys by arrival', () => {
  const s = openFlow('switch');
  expect(listed(s)).toEqual([green0802.id, bus0810.id, blue0835.id]);
  expect(offers(s).map((o) => o.difference)).toEqual([12, 21, 30]);
  // Only the later train on the disrupted line needs the line back.
  expect(offers(s).map((o) => o.dependsOn)).toEqual([undefined, undefined, NUMBER.blue]);
  expect(isLaterOnLine(s, blue0835)).toBe(true);
  expect(isLaterOnLine(s, green0802)).toBe(false);
});

test('a bus is called a bus in a sentence', () => {
  expect(nameOf(bus0810)).toBe(`bus ${NUMBER.bus}`);
  expect(nameFirst(bus0810)).toBe(`Bus ${NUMBER.bus}`);
  expect(nameOf(green0802)).toBe(NUMBER.green);
});

test('the alert promises no arrival that the ticket or the line cannot keep', () => {
  const start = openFlow('none');
  const fresh: TripState = { ...start, told: false, log: [] };
  const alertFor = (journeys: typeof usual) =>
    lastAlert(nextState(fresh, { at: fresh.now, type: 'planner', journeys })).body;
  expect(alertFor(usual)).toContain(`Take the 08:02 ${NUMBER.green} to arrive by 08:43`);
  expect(alertFor([bus0810, blue0835])).toBe(
    `${NUMBER.blue} expected back around 08:30. Reason: Signal failure.`,
  );
});

test('switching changes the trip, and keeps the original', () => {
  const before = openFlow('switch');
  const s = then(before, to(green0802.id));
  expect(currentTrip(s)).toEqual(green0802);
  expect(s.original).toEqual(savedTrip);
  expect(currentDisruption(s)).toBeUndefined();
  expect(originalDisruption(s)).toBeDefined();
  expect(newArrivalHolds(s)).toBe(true);
  expect(homeBanner(s)).toBeUndefined();
  expect(announced(before, s)).toBe('Trip switched. Leaves 08:02, arrives 08:43');
});

test('a journey that is not on the list cannot be chosen', () => {
  const s = openFlow('switch');
  expect(then(s, to('unknown')).switchedTo).toBeNull();
  expect(then(s, { type: 'set-step-free', value: true }, to(green0802.id)).switchedTo).toBeNull();
});

test('after a switch to the later train, no arrival is promised', () => {
  const s = then(openFlow('switch'), to(blue0835.id));
  expect(newTripDependsOn(s)).toBe(NUMBER.blue);
  expect(newArrivalHolds(s)).toBe(false);
  expect(tripView(s).depends).toBe(`Runs only if ${NUMBER.blue} is back`);
});

test('switching back early shows the disruption again, without a second alert', () => {
  const s = then(openFlow('switch'), to(green0802.id), back);
  expect(currentTrip(s)).toEqual(savedTrip);
  expect(currentDisruption(s)).toBeDefined();
  expect(sent(s)).toEqual(['new push']);
  expect(listed(s)).toHaveLength(3);
});

test('"Step-free only" hides the journey with stairs, and says so', () => {
  const s = openFlow('switch');
  const on = then(s, { type: 'set-step-free', value: true });
  expect(listed(on)).toEqual([bus0810.id, blue0835.id]);
  expect(hiddenByFilter(on)).toBe(1);
  expect(announced(s, on)).toBe('2 journeys shown, 1 hidden');
  expect(announced(on, then(on, { type: 'set-step-free', value: false }))).toBe('3 journeys shown, 0 hidden');
});

test('a journey is read as sentences', () => {
  const s = openFlow('switch');
  expect(offers(s).map((o) => offerView(s, o).spoken)).toEqual([
    `Leaves 08:02, arrives 08:43, 12 minutes later than planned. ${NUMBER.green} via Northgate, 1 change. Pass valid. Stairs at Northgate.`,
    `Leaves 08:10, arrives 08:52, 21 minutes later than planned. Replacement bus ${NUMBER.bus}, direct. Pass not valid. Step-free, low-floor bus.`,
    `Leaves 08:35, arrives 09:01, 30 minutes later than planned. ${NUMBER.blue}, direct if service resumes. Pass valid. Step-free.`,
  ]);
});

// ---------------------------------------------------------------- Flow 2

test('flow 2 says that there are no journeys, with the approved words', () => {
  const s = openFlow('none');
  expect(sent(s)).toEqual(['new push']);
  expect(lastAlert(s).body).toBe(words('alert.none.body'));
  expect(listStatus(s)).toBe('none');
});

test('"Check again" finds journeys, without another alert or an old message on Home', () => {
  const s = openFlow('none');
  const looking = then(s, { type: 'search' });
  expect(listStatus(looking)).toBe('loading');
  expect(homeBanner(looking)).toBeUndefined();
  expect(announced(s, looking)).toBe('Looking for other journeys');
  const found = then(looking, { type: 'planner', journeys: usual });
  expect(listed(found)).toEqual(listed(openFlow('switch')));
  expect(sent(found)).toEqual(['new push']);
  expect(announced(looking, found)).toBe('Journeys updated');
});

// ---------------------------------------------------------------- Flow 3

test('flow 3 after a switch: keep the new trip, or switch back', () => {
  const s = openFlow('ended');
  expect(sent(s)).toEqual(['new push', 'ended push']);
  expect(lastAlert(s)).toEqual({ title: words('alert.ended.title'), body: words('alert.ended-switched.body') });
  expect(ended(s)?.switched).toBe(true);
  // Nothing changes unless the rider chooses.
  expect(currentTrip(s)).toEqual(green0802);

  const kept = then(s, { type: 'close' });
  expect(ended(kept)).toBeUndefined();
  expect(currentTrip(kept)).toEqual(green0802);
  const returned = then(s, back);
  expect(ended(returned)).toBeUndefined();
  expect(currentTrip(returned)).toEqual(savedTrip);
  expect(currentDisruption(returned)).toBeUndefined();
});

test('flow 3 without a switch: the trip is no longer affected', () => {
  const s = openFlow('ended-kept');
  expect(sent(s)).toEqual(['new push', 'ended push']);
  expect(lastAlert(s)).toEqual({ title: words('alert.ended.title'), body: words('alert.ended.body') });
  expect(ended(s)?.switched).toBe(false);
  // The line about the first alert would be out of date.
  expect(recorded(s)).toBeUndefined();
  expect(currentDisruption(s)).toBeUndefined();
});

test('an expected end that has passed does not end the disruption', () => {
  const s = openFlow('switch');
  const later = nextState(s, { at: s.disruption!.expectedEnd + 5, type: 'planner', journeys: usual });
  expect(currentDisruption(later)).toBeDefined();
  expect(ended(later)).toBeUndefined();
});

// ---------------------------------------------------------------- Flow 4

test('flow 4 starts before anything has happened', () => {
  const s = openFlow('alerts');
  expect(sent(s)).toEqual([]);
  expect(recorded(s)).toBeUndefined();
  expect(currentDisruption(s)).toBeUndefined();
});

test('in the app only: the same alerts, as a message on Home', () => {
  for (const id of ['switch', 'none', 'ended', 'ended-kept'] as const) {
    const s = openFlow(id, 'in-app');
    expect(sent(s)).toEqual(sent(openFlow(id)).map((a) => a.replace('push', 'in-app')));
    expect(homeBanner(s)).toBe(s.log.at(-1));
    const over = id.startsWith('ended');
    expect(recorded(s)).toBe(over ? undefined : 'In the app since 07:29. No push sent');
  }
});

test('alerts off: nothing is sent, and a disrupted trip is still marked', () => {
  for (const id of ['switch', 'none'] as const) {
    const s = openFlow(id, 'off');
    expect(sent(s)).toEqual([]);
    expect(homeBanner(s)).toBeUndefined();
    expect(tripView(s).problem).toBe('Disrupted');
    expect(recorded(s)).toBe('No alert sent. Disruption alerts are off');
  }
  for (const id of ['ended', 'ended-kept'] as const) {
    const s = openFlow(id, 'off');
    expect(sent(s)).toEqual([]);
    expect(tripView(s).problem).toBeUndefined();
  }
});

test('a new choice counts for the next flow, and sends nothing in this one', () => {
  const s = then(openFlow('switch', 'off'), { type: 'set-alerts', value: 'push' });
  expect(s.alerts).toBe('push');
  expect(sent(s)).toEqual([]);
});

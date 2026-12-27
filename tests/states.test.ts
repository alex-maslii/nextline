import { describe, expect, test } from 'vitest';
import { copy, plain } from '../src/copy';
import {
  NUMBER,
  blue0820,
  blue0835,
  bus0810,
  bus0825,
  disrupted,
  found,
  green0802,
  green0840,
  greenDisrupted,
  openScenario,
  play,
  record,
  scenarios,
  staffShortage,
  start,
  switchTo,
  tick,
  usual,
} from '../src/data/scenarios';
import { at } from '../src/state/time';
import {
  alertRecord,
  alertText,
  canSwitchBack,
  checkSwitch,
  currentDisruption,
  currentTrip,
  nameFirst,
  nameOf,
  ended,
  expectedEnd,
  hiddenByFilter,
  homeBadge,
  leavesAfterMidnight,
  newArrivalHolds,
  pushWorks,
  homeBanner,
  listStatus,
  nextState,
  offers,
  originalDisruption,
  promisedArrival,
  pushBlocked,
} from '../src/state/trip';
import type { Start, TripEvent, TripState } from '../src/state/types';
import { approvedCopy, statesToBuild } from './markdown';

const approved = approvedCopy();
const words = (key: string) => approved.get(key)!.replaceAll('**', '');

const listed = (s: TripState) => offers(s).map((o) => o.journey.id);
const sent = (s: TripState) => s.log.map((a) => `${a.kind} ${a.channel}`);
const lastAlert = (s: TripState) => alertText(s.log.at(-1)!);
const end = (s: TripState) => expectedEnd(s, currentDisruption(s)!);
const recorded = (s: TripState) => {
  const phrase = alertRecord(s);
  return phrase && plain(phrase);
};

const then = (s: TripState, ...events: TripEvent[]) => events.reduce(nextState, s);
const withSettings = (change: Partial<Start['settings']>): Start => ({
  ...start,
  settings: { ...start.settings, ...change },
});
const stepFree = (time: string, value: boolean): TripEvent => ({
  at: at(time),
  type: 'set-step-free',
  value,
});
const switchBack = (time: string): TripEvent => ({
  at: at(time),
  type: 'switch-back',
  result: 'done',
});
const confirmedEnd = (time: string) => record(time, { ended: at(time) });

describe('coverage', () => {
  test('every state in the matrix has a scenario, and no scenario is for an unknown state', () => {
    expect(statesToBuild()).toHaveLength(24);
    expect([...new Set(scenarios.map((s) => s.state))]).toEqual(statesToBuild());
    expect(new Set(scenarios.map((s) => s.id)).size).toBe(scenarios.length);
  });

  test('every scenario opens the same way each time, and does not change its data', () => {
    const before = JSON.stringify(scenarios);
    for (const { id } of scenarios) expect(openScenario(id)).toEqual(openScenario(id));
    expect(JSON.stringify(scenarios)).toBe(before);
  });
});

describe('finding out', () => {
  test.each(['S1', 'S1-planned'])('%s pushes one alert with the approved words', (id) => {
    const s = openScenario(id);
    expect(sent(s)).toEqual(['new push']);
    expect(lastAlert(s)).toEqual({ title: words('alert.new.title'), body: words('alert.new.body') });
    expect(homeBanner(s)).toBe(s.log[0]);
    expect(homeBadge(s)).toBe(0);
  });

  test('S1 lists up to three journeys by arrival, with their facts', () => {
    const s = openScenario('S1');
    expect(listed(s)).toEqual([green0802.id, bus0810.id, blue0835.id]);
    expect(offers(s).map((o) => o.difference)).toEqual([12, 21, 30]);
    expect(offers(s).map((o) => o.dependsOn)).toEqual([undefined, undefined, NUMBER.blue]);
    expect(s.planner.checked).toBe(at('07:31'));
  });

  test('S1 keeps the trip, still disrupted, if the rider does nothing', () => {
    const s = then(openScenario('S1'), tick('07:55'), tick('08:06'));
    expect(currentTrip(s)).toBe(s.original);
    expect(currentDisruption(s)).toBeDefined();
    expect(s.log).toHaveLength(1);
  });

  test('S1 keeps one of three places for a later train on the same line', () => {
    const sooner = { ...bus0810, id: 'bus-0815', departs: at('08:15'), arrives: at('08:57') };
    const s = play(start, disrupted([blue0835, sooner, bus0810, green0802]));
    expect(listed(s)).toEqual([green0802.id, bus0810.id, blue0835.id]);
  });

  test('S1 sends nothing about another line, other stops or another time', () => {
    const others = [
      { line: 'Red line' },
      { stops: ['Westfield'] },
      { starts: at('09:00'), expectedEnd: at('10:00') },
      { starts: at('07:00'), issued: at('07:00'), expectedEnd: at('07:45') },
    ];
    for (const change of others) {
      const s = play(start, disrupted(usual, change));
      expect(currentDisruption(s)).toBeUndefined();
      expect(s.log).toEqual([]);
    }
  });

  test('S1 waits for the planner, so the alert never claims there is no other way', () => {
    const s = play(start, [record('07:29')]);
    expect(listStatus(s)).toBe('loading');
    expect(s.log).toEqual([]);
  });

  test('S1 sends nothing about a trip that has already arrived', () => {
    const late = { starts: at('08:20'), expectedEnd: at('09:30') };
    const affectedAt = (time: string) =>
      currentDisruption(play(start, [record(time, late), found(time, usual)]));
    expect(affectedAt('08:30')).toBeDefined();
    expect(affectedAt('08:31')).toBeUndefined();
  });

  test('S1 says when a bus has no low floor, which is not the same as not knowing', () => {
    const s = openScenario('S1-bus-steps');
    expect(offers(s)[1]!.journey.access).toEqual({ kind: 'bus-steps' });
    const filtered = then(s, stepFree('07:32', true));
    expect(listed(filtered)).toEqual([blue0835.id]);
    expect(hiddenByFilter(filtered)).toBe(2);
  });

  test('S1 records the push before the rider switches, and keeps it afterwards', () => {
    const s = openScenario('S1');
    expect(recorded(s)).toBe(words('trip.log.sent'));
    expect(recorded(then(s, record('07:40', { expectedEnd: at('09:15') })))).toBe('Alert sent 07:29');
    expect(recorded(openScenario('S16'))).toBe(words('trip.log.sent'));
    expect(recorded(play(start, []))).toBeUndefined();
  });

  test.each(['S3', 'S5'])('%s records that the alert was in the app only', (id) => {
    expect(recorded(openScenario(id))).toBe(words('trip.log.in-app'));
  });

  test('S2 says that no push was sent, until one is', () => {
    const s = openScenario('S2');
    expect(recorded(s)).toBe('In the app since 06:50. No push sent');
    expect(recorded(then(s, tick('07:05')))).toBe('Alert sent 07:05');
  });

  test('S4 says that none was sent, and why', () => {
    expect(recorded(openScenario('S4'))).toBe(words('trip.log.off'));
    expect(recorded(play(withSettings({ alerts: 'off' }), []))).toBeUndefined();
  });

  test('S2 shows the alert in the app, then pushes at 60 minutes', () => {
    const s = openScenario('S2');
    expect(sent(s)).toEqual(['new in-app']);
    expect(homeBadge(s)).toBe(0);
    expect(sent(then(s, tick('07:04')))).toEqual(['new in-app']);
    const pushed = then(s, tick('07:05'));
    expect(sent(pushed)).toEqual(['new in-app', 'new push']);
    expect(then(pushed, tick('07:06')).log).toHaveLength(2);
  });

  test('S2 does not push at 60 minutes if the disruption has ended', () => {
    const s = then(openScenario('S2'), confirmedEnd('07:00'), tick('07:05'));
    expect(sent(s)).toEqual(['new in-app', 'ended in-app']);
  });

  test('S3 shows a banner and a badge, and does not push', () => {
    const s = openScenario('S3');
    expect(sent(s)).toEqual(['new in-app']);
    expect(homeBanner(s)).toBeDefined();
    expect(homeBadge(s)).toBe(1);
    // Answer 11: opening Home clears the badge. The banner stays, and the next alert counts again.
    const opened = then(s, { at: at('07:32'), type: 'open-home' });
    expect(homeBadge(opened)).toBe(0);
    expect(homeBanner(opened)).toBeDefined();
    expect(homeBadge(then(opened, record('07:40', { expectedEnd: at('09:15') })))).toBe(1);
  });

  test('S4 sends nothing, but the trip is still disrupted', () => {
    const s = then(openScenario('S4'), record('07:40', { expectedEnd: at('09:15') }));
    expect(s.log).toEqual([]);
    expect(homeBanner(s)).toBeUndefined();
    expect(homeBadge(s)).toBe(0);
    expect(currentDisruption(s)).toBeDefined();
    expect(then(s, confirmedEnd('07:50')).log).toEqual([]);
  });

  test('S5 falls back to the app, and says that push is blocked', () => {
    const s = openScenario('S5');
    expect(pushBlocked(s)).toBe(true);
    expect(sent(s)).toEqual(['new in-app']);
    expect(homeBadge(s)).toBe(1);
    expect(pushWorks(s)).toBe(false);
  });

  test('S5 does not repeat old news when push is allowed again', () => {
    const s = then(openScenario('S5'), { at: at('07:33'), type: 'set-push-allowed', value: true });
    expect(pushBlocked(s)).toBe(false);
    expect(s.log).toHaveLength(1);
  });
});

describe('choosing', () => {
  test('S6 says that there are none yet, with the last check and the expected end', () => {
    const s = openScenario('S6');
    expect(listStatus(s)).toBe('none');
    expect(lastAlert(s).body).toBe(words('alert.none.body'));
    expect(s.planner.checked).toBe(at('07:31'));
    expect(end(s)).toMatchObject({ kind: 'known', end: at('08:30') });
    expect(pushWorks(s)).toBe(true);
    expect(listStatus(then(s, { at: at('07:33'), type: 'search' }))).toBe('loading');
  });

  test('S7 sends a new alert, once, then shows the list', () => {
    const s = openScenario('S7');
    expect(sent(s)).toEqual(['new push', 'found push']);
    expect(lastAlert(s)).toEqual({
      title: words('alert.found.title'),
      body: words('alert.found.body'),
    });
    expect(listed(s)).toEqual([bus0810.id]);
    expect(then(s, found('07:38', usual)).log).toHaveLength(2);
  });

  test('S8 shows the new end beside the earlier one, and drops trains that no longer fit', () => {
    const s = openScenario('S8');
    expect(end(s)).toEqual({ kind: 'known', end: at('09:15'), movedFrom: at('08:30') });
    expect(lastAlert(s)).toEqual({
      title: words('alert.end-moved.title'),
      body: words('alert.end-moved.body'),
    });
    expect(listed(s)).toEqual([green0802.id, bus0810.id]);
  });

  test('S8 needs 5 minutes, counted from what the rider was last told', () => {
    const s = then(openScenario('S1'), record('07:40', { expectedEnd: at('08:34') }));
    expect(s.log).toHaveLength(1);
    expect(end(s)).toEqual({ kind: 'known', end: at('08:34'), movedFrom: undefined });
    expect(sent(then(s, record('07:42', { expectedEnd: at('08:35') })))).toEqual([
      'new push',
      'end-moved push',
    ]);
  });

  test.each([
    ['missing', undefined],
    ['before the start', at('07:00')],
  ])('S9 does not know the end when it is %s', (_, expected) => {
    const s = play(start, disrupted(usual, { expectedEnd: expected }));
    expect(end(s)).toEqual({ kind: 'unknown' });
    expect(listed(s)).toEqual([green0802.id, bus0810.id]);
  });

  test('S9 says "not confirmed" when the end passes, never "ended"', () => {
    const s = openScenario('S9-passed');
    expect(end(s)).toEqual({ kind: 'passed', end: at('08:30') });
    expect(ended(s)).toBeUndefined();
    expect(listed(s)).not.toContain(blue0835.id);
  });

  test('S10 shows the answer from ticketing, and the rider may still switch', () => {
    const s = openScenario('S10');
    expect(offers(s)[0]!.journey.ticket).toBe('not-valid');
    expect(checkSwitch(s, bus0810.id)).toBe('ok');
    expect(currentTrip(then(s, switchTo('07:32', bus0810.id)))).toMatchObject({
      id: bus0810.id,
      ticket: 'not-valid',
    });
  });

  test('S11 is never treated as valid', () => {
    const s = openScenario('S11');
    expect(offers(s)[0]!.journey.ticket).toBe('unknown');
    expect(promisedArrival(s)).toBeUndefined();
    expect(lastAlert(s).body).toBe(words('alert.new.body.later-train'));
  });

  test('S12 looks beyond the journeys already shown, and counts the hidden ones', () => {
    const before = play(start, disrupted([...usual, bus0825]));
    expect(listed(before)).not.toContain(bus0825.id);
    const s = openScenario('S12');
    expect(listed(s)).toEqual([bus0810.id, blue0835.id, bus0825.id]);
    expect(hiddenByFilter(s)).toBe(1);
  });

  test('S12 set before the disruption: the first alert follows it too', () => {
    const s = openScenario('S12-before');
    expect(sent(s)).toEqual(['new push']);
    expect(lastAlert(s).body).toBe(words('alert.new.body.later-train'));
    expect(listed(s)).toEqual([blue0835.id]);
    expect(hiddenByFilter(s)).toBe(2);
  });

  test('S12 remembers the choice through a switch and a switch back', () => {
    const s = then(openScenario('S12'), switchTo('07:33', bus0810.id), switchBack('07:34'));
    expect(s.settings.stepFreeOnly).toBe(true);
  });

  test('S13 says that none are step-free, and can show all journeys', () => {
    const s = openScenario('S13');
    expect(listStatus(s)).toBe('none-step-free');
    const all = then(s, stepFree('07:33', false));
    expect(listed(all)).toEqual([green0802.id]);
    expect(all.log).toHaveLength(1);
  });

  test('S13 alerts when a step-free journey is found', () => {
    const s = then(openScenario('S13'), found('07:40', [green0802, bus0810]));
    expect(sent(s)).toEqual(['new push', 'found push']);
    expect(listed(s)).toEqual([bus0810.id]);
  });

  test('S14 is shown as unknown, and hidden when the filter is on', () => {
    const s = openScenario('S14');
    expect(offers(s)[1]!.journey.access).toEqual({ kind: 'unknown' });
    const filtered = then(s, stepFree('07:32', true));
    expect(listed(filtered)).toEqual([blue0835.id]);
    expect(hiddenByFilter(filtered)).toBe(2);
  });

  test.each([
    ['S15', 'too-late'],
    ['S15-disrupted', 'disrupted'],
  ] as const)('%s keeps the journey in place, marked, and refuses it', (id, problem) => {
    const s = openScenario(id);
    expect(listed(s)).toEqual(listed(openScenario('S1')));
    expect(offers(s).map((o) => o.problem)).toEqual([problem, undefined, undefined]);
    expect(checkSwitch(s, green0802.id)).toBe(problem);
    const tried = then(s, switchTo('08:03', green0802.id));
    expect(tried.switchedTo).toBeNull();
  });

  test('S15 is too late from the minute the journey leaves', () => {
    const s = openScenario('S1');
    expect(checkSwitch(then(s, tick('08:01')), green0802.id)).toBe('ok');
    expect(checkSwitch(then(s, tick('08:02')), green0802.id)).toBe('too-late');
  });
});

describe('after switching', () => {
  test('S16 changes the trip, keeps the original, and records the alert', () => {
    const s = openScenario('S16');
    expect(currentTrip(s)).toEqual(green0802);
    expect(currentTrip(s).stops[0]).toBe('Alder Street');
    expect(s.original).toBe(start.trip);
    expect(canSwitchBack(s)).toBe(true);
    expect(s.log[0]!.sent).toBe(at('07:29'));
  });

  test('S16 keeps the first trip as the original after a second switch', () => {
    const s = then(openScenario('S16'), switchTo('07:34', bus0810.id));
    expect(currentTrip(s).id).toBe(bus0810.id);
    expect(s.original).toBe(start.trip);
    expect(currentTrip(then(s, switchBack('07:35')))).toBe(start.trip);
  });

  test('S17 can switch back while disrupted, and is not alerted about it again', () => {
    const s = openScenario('S17');
    expect(originalDisruption(s)).toBeDefined();
    expect(canSwitchBack(s)).toBe(true);
    const back = then(s, record('07:36', { expectedEnd: at('09:15') }), switchBack('07:37'));
    expect(currentTrip(back)).toBe(start.trip);
    expect(currentDisruption(back)).toBeDefined();
    expect(then(back, tick('07:38')).log).toHaveLength(1);
  });

  test('S18 alerts again, offers a new list, and keeps the first trip as the original', () => {
    const s = openScenario('S18');
    expect(sent(s)).toEqual(['new push', 'again push']);
    expect(lastAlert(s)).toEqual({
      title: words('alert.again.title'),
      body: words('alert.again.body'),
    });
    expect(listed(s)).toEqual([bus0810.id, blue0835.id]);
    expect(s.original).toBe(start.trip);
  });

  test('S18 also covers a new expected end that rules out the chosen later train', () => {
    const chosen = then(openScenario('S1'), switchTo('07:32', blue0835.id));
    expect(currentDisruption(chosen)).toBeUndefined();
    const fits = then(chosen, record('07:40', { expectedEnd: at('08:35') }));
    expect(currentDisruption(fits)).toBeUndefined();
    const s = then(fits, record('07:41', { expectedEnd: at('09:15') }), found('07:41', usual));
    expect(currentDisruption(s)?.line).toBe(NUMBER.blue);
    expect(sent(s)).toEqual(['new push', 'again push']);
  });
});

describe('disruption ends', () => {
  const cases = [
    ['S19', 'clear', 'alert.ended.body'],
    ['S20', 'choose', 'alert.ended-switched.body'],
    ['S21', 'late', 'alert.ended-late.body'],
    ['S21-switched', 'late-switched', 'alert.ended-late.switched'],
  ] as const;

  test.each(cases)('%s is "%s", with the approved words', (id, kind, key) => {
    const s = openScenario(id);
    expect(ended(s)?.kind).toBe(kind);
    expect(lastAlert(s)).toEqual({ title: words('alert.ended.title'), body: words(key) });
    expect(s.log.filter((a) => a.kind === 'ended')).toHaveLength(1);
  });

  test('S19 goes back to a normal trip', () => {
    const s = then(openScenario('S19'), { at: at('07:51'), type: 'close' });
    expect(ended(s)).toBeUndefined();
    expect(homeBanner(s)).toBeUndefined();
    expect(currentDisruption(s)).toBeUndefined();
    expect(currentTrip(s)).toBe(start.trip);
  });

  test('S20 changes nothing until the rider switches back', () => {
    const s = then(openScenario('S20'), tick('07:55'));
    expect(currentTrip(s).id).toBe(green0802.id);
    expect(currentTrip(then(s, switchBack('07:56')))).toBe(start.trip);
  });

  test('S20 becomes S21 when the original leaves', () => {
    const s = openScenario('S20');
    expect(canSwitchBack(then(s, tick('08:04')))).toBe(true);
    const late = then(s, tick('08:05'));
    expect(canSwitchBack(late)).toBe(false);
    expect(ended(late)?.kind).toBe('late-switched');
    expect(currentTrip(then(late, switchBack('08:06'))).id).toBe(green0802.id);
  });

  test('S21 sends nothing once the rider has arrived on the new trip', () => {
    const before = then(openScenario('S16'), confirmedEnd('08:42'));
    expect(sent(before)).toEqual(['new push', 'ended push']);
    expect(sent(then(openScenario('S16'), confirmedEnd('08:43')))).toEqual(['new push']);
  });

  test('S21 offers later trains, and keeps the original after a switch', () => {
    const s = openScenario('S21');
    expect(listed(s)).toEqual([blue0820.id, blue0835.id]);
    expect(offers(s).every((o) => o.dependsOn === undefined)).toBe(true);
    const later = then(s, switchTo('08:13', blue0820.id));
    expect(currentTrip(later).id).toBe(blue0820.id);
    expect(later.original).toBe(start.trip);
    expect(ended(later)).toBeUndefined();
  });
});

describe('connection', () => {
  test('S22 keeps what we knew, with its time, and refuses to switch', () => {
    const s = openScenario('S22');
    expect(s.disruptionsKnown).toBe(false);
    expect(s.disruptionsChecked).toBe(at('07:31'));
    expect(currentDisruption(s)).toBeDefined();
    expect(checkSwitch(s, green0802.id)).toBe('offline');
    expect(then(s, switchTo('07:34', green0802.id)).switchedTo).toBeNull();
    const offline = then(
      openScenario('S16'),
      { at: at('07:33'), type: 'connection', online: false },
      switchBack('07:34'),
    );
    expect(currentTrip(offline).id).toBe(green0802.id);
  });

  test('S22 sends no push while offline, and catches up afterwards', () => {
    const offline = then(
      openScenario('S2'),
      { at: at('07:00'), type: 'connection', online: false },
      tick('07:10'),
    );
    expect(sent(offline)).toEqual(['new in-app']);
    const online = then(offline, { at: at('07:12'), type: 'connection', online: true });
    expect(sent(online)).toEqual(['new in-app', 'new push']);
  });

  test('S22 is not "checked" again until the service answers', () => {
    const online = then(openScenario('S22'), { at: at('07:40'), type: 'connection', online: true });
    expect(checkSwitch(online, green0802.id)).toBe('ok');
    expect(online.disruptionsKnown).toBe(false);
    const checked = then(online, { at: at('07:41'), type: 'disruptions-checked', ok: true });
    expect(checked).toMatchObject({ disruptionsKnown: true, disruptionsChecked: at('07:41') });
  });

  test('S22 also covers a service that does not answer', () => {
    const s = openScenario('S22-unchecked');
    expect(s.online).toBe(true);
    expect(s).toMatchObject({ disruptionsKnown: false, disruptionsChecked: at('07:31') });
  });

  test('S23 is a failure, not "no journeys"', () => {
    const s = openScenario('S23');
    expect(listStatus(s)).toBe('failed');
    expect(s.waiting).toBe(false);
    expect(lastAlert(s).body).toBe(
      `We could not load other journeys. ${NUMBER.blue} expected back around 08:30. Reason: Signal failure.`,
    );
    const retried = then(s, { at: at('07:32'), type: 'search' }, found('07:32', usual));
    expect(listStatus(retried)).toBe('journeys');
  });

  test('S24 changes nothing, and the rider can try again', () => {
    const s = openScenario('S24');
    expect(s.switchFailed).toBe(true);
    expect(currentTrip(s)).toBe(start.trip);
    const retried = then(s, switchTo('07:33', green0802.id));
    expect(retried.switchFailed).toBe(false);
    expect(currentTrip(retried).id).toBe(green0802.id);
  });
});

describe('the "Decide first" answers', () => {
  test('S1 answer 1: we say "disrupted", never "cancelled" or "delayed"', () => {
    expect(copy['alert.new.title']).toContain('disrupted');
    expect(Object.values(copy).join('\n')).not.toMatch(/cancel|delay/i);
  });

  test('S9 answer 2: only a confirming update ends a disruption', () => {
    const waited = then(openScenario('S1'), tick('08:31'), tick('09:30'));
    expect(currentDisruption(waited)).toBeDefined();
    expect(waited.log.some((a) => a.kind === 'ended')).toBe(false);
    // An earlier estimate is still an estimate.
    const earlier = then(openScenario('S1'), record('07:40', { expectedEnd: at('07:45') }));
    expect(currentDisruption(earlier)).toBeDefined();
    expect(ended(then(waited, confirmedEnd('09:31')))).toBeDefined();
  });

  test('S9 answer 3: a later train on the line needs an expected end that it can meet', () => {
    const list = (change: Parameters<typeof disrupted>[1]) =>
      listed(play(start, disrupted([blue0820, blue0835], change)));
    expect(list({})).toEqual([blue0835.id]);
    expect(list({ expectedEnd: at('08:20') })).toEqual([blue0820.id, blue0835.id]);
    expect(list({ expectedEnd: undefined })).toEqual([]);
  });

  test('S12 answer 4: the alert names the earliest arrival the rider can use, or none', () => {
    const alert = (from: Start, journeys = usual) => lastAlert(play(from, disrupted(journeys)));
    expect(alert(start).body).toContain('arrive by 08:43, 12 min later');
    const direct = { ...bus0810, ticket: 'valid' as const };
    expect(alert(withSettings({ stepFreeOnly: true }), [green0802, direct]).body).toContain(
      'arrive by 08:52, 21 min later',
    );
    expect(alert(start, [bus0810]).body).toMatch(/^Other journeys need a different ticket\. /);
  });

  test('S16 answer 5: after a switch, only a disrupted new trip and the end send an alert', () => {
    const moved = then(openScenario('S16'), record('07:40', { expectedEnd: at('09:15') }));
    const none = then(moved, found('07:41', []), found('07:42', [bus0810]));
    expect(none.log).toHaveLength(1);
    expect(sent(then(none, greenDisrupted('07:45'), found('07:45', usual)))).toEqual([
      'new push',
      'again push',
    ]);
    expect(sent(then(none, confirmedEnd('07:50')))).toEqual(['new push', 'ended push']);

    // The same holds for the end time while the new trip is disrupted.
    const green = (time: string, expected: string): TripEvent => ({
      at: at(time),
      type: 'record',
      record: { ...staffShortage, expectedEnd: at(expected) },
    });
    const again = then(none, green('07:45', '08:20'), found('07:45', usual));
    expect(sent(then(again, green('07:46', '08:50')))).toEqual(['new push', 'again push']);
  });

  test('S17 answer 6: the rider can switch back at any time while it is disrupted', () => {
    const s = then(openScenario('S16'), tick('08:20'));
    expect(canSwitchBack(s)).toBe(true);
    expect(originalDisruption(s)).toBeDefined();
    expect(currentTrip(then(s, switchBack('08:21')))).toBe(start.trip);
  });

  test('S9 answer 7: a train that depends on the line gets no arrival time in an alert', () => {
    const only = play(start, disrupted([blue0835]));
    expect(lastAlert(only).body).toBe(words('alert.new.body.later-train'));
    const later = play(start, [...disrupted([]), found('07:36', [blue0835])]);
    expect(lastAlert(later)).toEqual({
      title: words('alert.found.title'),
      body: words('alert.new.body.later-train'),
    });
  });

  test('S18 answer 8: the new trip is disrupted, there are no journeys, and then we find one', () => {
    const none = openScenario('S18-none');
    expect(lastAlert(none).body).toBe(
      `No other journeys yet. We're still looking. ${NUMBER.green} is affected. Reason: Staff shortage.`,
    );
    const s = then(none, found('07:48', [bus0810]));
    expect(sent(s)).toEqual(['new push', 'again push', 'found push']);
    expect(then(s, found('07:49', usual)).log).toHaveLength(3);
  });

  test('S18 waits for the journey planner, so that the alert is true', () => {
    const waiting = then(openScenario('S16'), greenDisrupted('07:45'));
    expect(sent(waiting)).toEqual(['new push']);
    const failed = play(start, [
      ...disrupted([green0802]),
      switchTo('07:32', green0802.id),
      greenDisrupted('07:45'),
      { at: at('07:46'), type: 'planner', result: 'failed' },
    ]);
    expect(lastAlert(failed).body).toMatch(new RegExp(`^We could not load other journeys\\. ${NUMBER.green}`));
  });

  test('S1 answer 9: a trip after midnight counts, a trip after the last service does not', () => {
    const late = (time: number): Start => ({
      ...start,
      trip: { ...start.trip, departs: time, arrives: time + 26 },
    });
    const events = [record('23:50', { expectedEnd: undefined }), found('23:50', [])];
    const tonight = play(late(at('00:20') + 1440), events);
    expect(currentDisruption(tonight)).toBeDefined();
    expect(lastAlert(tonight).title).toBe('Your 00:20 to Castle Quay is disrupted');
    expect(leavesAfterMidnight(tonight)).toBe(true);
    expect(currentDisruption(play(late(at('03:00') + 1440), events))).toBeUndefined();
  });

  test('S9 answer 10: alerts when an unknown end becomes known', () => {
    const s = openScenario('S9-given');
    expect(sent(s)).toEqual(['new push', 'end-moved push']);
    expect(lastAlert(s)).toEqual({
      title: words('alert.end-moved.title'),
      body: 'See other ways to Castle Quay.',
    });
    expect(end(s)).toEqual({ kind: 'known', end: at('09:15'), movedFrom: undefined });
  });

  test('S9 answer 10: alerts when a known end is withdrawn, and the next one counts as new', () => {
    const s = openScenario('S9-withdrawn');
    expect(sent(s)).toEqual(['new push', 'end-withdrawn push']);
    expect(lastAlert(s)).toEqual({
      title: words('alert.end-withdrawn.title'),
      body: 'No new end time yet. See other ways to Castle Quay.',
    });
    expect(end(s)).toEqual({ kind: 'unknown' });
    const given = then(s, record('07:45', { expectedEnd: at('08:32') }));
    expect(lastAlert(given).body).toBe('See other ways to Castle Quay.');
    expect(end(given)).toEqual({ kind: 'known', end: at('08:32'), movedFrom: undefined });
    // Nothing of this after a switch.
    const after = then(openScenario('S16'), record('07:40', { expectedEnd: undefined }));
    expect(after.log).toHaveLength(1);
  });
});

describe('sentences of a new alert', () => {
  const body = (journeys: typeof usual, change = {}, from = start) =>
    lastAlert(play(from, disrupted(journeys, change))).body;
  const rest = `${NUMBER.blue} expected back around 08:30. Reason: Signal failure.`;
  const green = (departs: string, arrives: string) => ({
    ...green0802,
    departs: at(departs),
    arrives: at(arrives),
  });

  test.each([
    ['S1', 'as planned', [green('07:50', '08:31')], 'You can still arrive by 08:31, as planned.'],
    ['S1', 'earlier', [green('07:47', '08:28')], 'You can still arrive by 08:28, 3 min earlier.'],
    ['S10', 'not covered', [bus0810], 'Other journeys need a different ticket.'],
    [
      'S11',
      'not checked',
      [{ ...bus0810, ticket: 'unknown' as const }],
      'There are other journeys. We could not check your pass.',
    ],
  ])('%s %s', (_, __, journeys, first) => {
    expect(body(journeys)).toBe(`${first} ${rest}`);
  });

  test('S13 does not say "step-free" on a locked phone', () => {
    expect(body([green0802], {}, withSettings({ stepFreeOnly: true }))).toBe(
      `No journeys fit your settings yet. We're still looking. ${rest}`,
    );
  });

  test('S9 without an end, or with one that has passed', () => {
    expect(body(usual, { expectedEnd: undefined })).toContain(
      `later. ${NUMBER.blue} is affected. No end time yet. Reason`,
    );
    expect(body(usual, { expectedEnd: at('07:29'), issued: at('07:26') })).toContain('around 07:29.');
  });
});

test('S1 a journey that arrives before the disruption starts does not depend on it', () => {
  const early = { ...blue0820, departs: at('07:35'), arrives: at('08:01') };
  const s = play(start, [
    record('07:29', { starts: at('08:03'), expectedEnd: undefined }),
    found('07:29', [early]),
  ]);
  expect(offers(s)[0]).toMatchObject({ journey: { id: early.id }, dependsOn: undefined });
  expect(lastAlert(s).body).toContain('arrive by 08:01, 30 min earlier');
});

test('S16 the trip card promises an arrival only while it holds', () => {
  expect(newArrivalHolds(openScenario('S16'))).toBe(true);
  expect(newArrivalHolds(then(openScenario('S1'), switchTo('07:32', blue0835.id)))).toBe(false);
  expect(newArrivalHolds(openScenario('S18'))).toBe(false);
  expect(newArrivalHolds(openScenario('S20'))).toBe(false);
});

test('S9 a trip that leaves after an unconfirmed end is affected too', () => {
  const trip = { ...start.trip, departs: at('08:40'), arrives: at('09:06') };
  const s = play({ ...start, trip }, disrupted([green0840]));
  expect(currentDisruption(s)).toBeUndefined();
  expect(currentDisruption(then(s, tick('08:31')))).toBeDefined();
});

test('a number says that it is a bus, but not that it is a line', () => {
  expect([nameOf(bus0810), nameFirst(bus0810)]).toEqual([`bus ${NUMBER.bus}`, `Bus ${NUMBER.bus}`]);
  expect([nameOf(green0802), nameFirst(green0802)]).toEqual([NUMBER.green, NUMBER.green]);
  const [alert] = openScenario('S7').log.slice(-1);
  expect(alertText(alert!).body).toMatch(new RegExp(`^Bus ${NUMBER.bus} at 08:10, arrives 08:52\\. `));
});

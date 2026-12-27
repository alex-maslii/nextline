import { at } from '../state/time';
import { nextState, startTrip } from '../state/trip';
import type { DisruptionRecord, Journey, Start, Trip, TripEvent, TripState } from '../state/types';

/**
 * Example data for every state in `workflow/state-matrix.md`.
 * All stations, times and names are invented. Each scenario replays fixed events
 * at fixed times, so a state looks the same every time it opens.
 */

/** The invented numbers of the lines and the replacement bus. Change them only here and in `copy.md`. */
export const NUMBER = { blue: 'L1', green: 'L4', bus: '901' };

const FROM = 'Alder Street';
const TO = 'Castle Quay';

const blueLine = {
  name: NUMBER.blue,
  color: 'blue' as const,
  vehicle: 'train' as const,
  lines: [NUMBER.blue],
  stops: [FROM, 'Mill Lane', TO],
};
const greenLine = {
  name: NUMBER.green,
  color: 'green' as const,
  vehicle: 'train' as const,
  lines: [NUMBER.green],
  stops: [FROM, 'Northgate', TO],
  via: 'Northgate',
};
const bus = {
  name: NUMBER.bus,
  service: 'Replacement',
  vehicle: 'bus' as const,
  lines: [NUMBER.bus],
  stops: [FROM, TO],
};

export const savedTrip: Trip = {
  ...blueLine,
  id: 'blue-0805',
  source: 'saved',
  changes: 0,
  departs: at('08:05'),
  arrives: at('08:31'),
  access: { kind: 'step-free' },
  ticket: 'valid',
};

export const plannedTrip: Trip = { ...savedTrip, source: 'planned' };

export const green0802: Journey = {
  ...greenLine,
  id: 'green-0802',
  changes: 1,
  departs: at('08:02'),
  arrives: at('08:43'),
  access: { kind: 'stairs', stop: 'Northgate' },
  ticket: 'valid',
};

export const bus0810: Journey = {
  ...bus,
  id: 'bus-0810',
  changes: 0,
  departs: at('08:10'),
  arrives: at('08:52'),
  access: { kind: 'bus' },
  ticket: 'not-valid',
};

export const blue0835: Journey = {
  ...blueLine,
  id: 'blue-0835',
  changes: 0,
  departs: at('08:35'),
  arrives: at('09:01'),
  access: { kind: 'step-free' },
  ticket: 'valid',
};

export const blue0820: Journey = {
  ...blue0835,
  id: 'blue-0820',
  departs: at('08:20'),
  arrives: at('08:46'),
};

/** Not among the first three by arrival, so only the step-free search brings it up. */
export const bus0825: Journey = {
  ...bus0810,
  id: 'bus-0825',
  departs: at('08:25'),
  arrives: at('09:07'),
};

export const green0840: Journey = {
  ...green0802,
  id: 'green-0840',
  departs: at('08:40'),
  arrives: at('09:21'),
};

export const bus0845: Journey = {
  ...bus0810,
  id: 'bus-0845',
  departs: at('08:45'),
  arrives: at('09:27'),
};

export const signalFailure: DisruptionRecord = {
  id: 'blue-signal',
  line: NUMBER.blue,
  stops: ['Mill Lane', TO],
  reason: 'Signal failure',
  starts: at('07:25'),
  expectedEnd: at('08:30'),
  issued: at('07:28'),
  issuer: 'Network Control',
  updated: at('07:28'),
};

export const staffShortage: DisruptionRecord = {
  id: 'green-staff',
  line: NUMBER.green,
  stops: ['Northgate', TO],
  reason: 'Staff shortage',
  starts: at('07:40'),
  issued: at('07:44'),
  issuer: 'Network Control',
  updated: at('07:44'),
};

export const start: Start = {
  now: at('07:20'),
  trip: savedTrip,
  ticketName: 'pass',
  settings: { alerts: 'push', pushAllowed: true, stepFreeOnly: false },
};

// ---------------------------------------------------------------- Events

export const usual = [green0802, bus0810, blue0835];

export const record = (time: string, change: Partial<DisruptionRecord> = {}): TripEvent => ({
  at: at(time),
  type: 'record',
  record: { ...signalFailure, updated: at(time), ...change },
});

export const found = (time: string, journeys: Journey[]): TripEvent => ({
  at: at(time),
  type: 'planner',
  result: 'ready',
  journeys,
});

export const tick = (time: string): TripEvent => ({ at: at(time), type: 'tick' });

export const switchTo = (time: string, id: string): TripEvent => ({
  at: at(time),
  type: 'switch',
  id,
  result: 'done',
});

export const greenDisrupted = (time: string): TripEvent => ({
  at: at(time),
  type: 'record',
  record: staffShortage,
});

/** The alert goes out at 07:29. The latest update and the latest journey times are from 07:31. */
export function disrupted(journeys: Journey[], change: Partial<DisruptionRecord> = {}): TripEvent[] {
  return [
    record('07:29', { updated: at('07:28'), ...change }),
    found('07:29', journeys),
    record('07:31', change),
    found('07:31', journeys),
  ];
}

const switched = [...disrupted(usual), switchTo('07:32', green0802.id)];

// ---------------------------------------------------------------- Scenarios

export type StateId = `S${number}`;

export type Scenario = {
  id: string;
  /** The row in the state matrix. Some states need more than one scenario. */
  state: StateId;
  name: string;
  start: Start;
  events: TripEvent[];
};

const withSettings = (settings: Partial<Start['settings']>): Start => ({
  ...start,
  settings: { ...start.settings, ...settings },
});

const define = (
  id: string,
  name: string,
  events: TripEvent[],
  from: Start = start,
): Scenario => ({ id, state: id.split('-')[0] as StateId, name, start: from, events });

export const scenarios: Scenario[] = [
  // Finding out
  define('S1', 'Trip disrupted, leaves within 60 minutes', disrupted(usual)),
  define('S1-planned', 'Same, for a recently planned trip', disrupted(usual), {
    ...start,
    trip: plannedTrip,
  }),
  define(
    'S1-bus-steps',
    'Same, with a bus that has no low floor',
    disrupted([green0802, { ...bus0810, access: { kind: 'bus-steps' } }, blue0835]),
  ),
  define(
    'S2',
    'Trip disrupted, leaves later than that',
    [
      record('06:50', { starts: at('06:45'), issued: at('06:49') }),
      found('06:50', usual),
    ],
    { ...start, now: at('06:40') },
  ),
  define('S3', 'Alerts set to in-app only', disrupted(usual), withSettings({ alerts: 'in-app' })),
  define('S4', 'Alerts off', disrupted(usual), withSettings({ alerts: 'off' })),
  define(
    'S5',
    'Push chosen, but blocked on the phone',
    disrupted(usual),
    withSettings({ pushAllowed: false }),
  ),
  define(
    'S5-settings',
    'Same, in the alert settings',
    disrupted(usual),
    withSettings({ pushAllowed: false }),
  ),

  // Choosing
  define('S6', 'No journeys yet', disrupted([])),
  define('S7', 'First journey found after none', [...disrupted([]), found('07:36', [bus0810])]),
  define('S8', 'Expected end moves by 5 minutes or more', [
    ...disrupted(usual),
    record('07:40', { expectedEnd: at('09:15') }),
  ]),
  define('S9', 'No expected end', disrupted(usual, { expectedEnd: undefined })),
  define('S9-passed', 'Expected end passes without an update', [
    ...disrupted(usual),
    found('08:28', [green0840, bus0845, blue0835]),
    tick('08:32'),
  ]),
  define('S9-given', 'An end time is given for the first time', [
    ...disrupted(usual, { expectedEnd: undefined }),
    record('07:40', { expectedEnd: at('09:15') }),
  ]),
  define('S9-withdrawn', 'The end time is withdrawn', [
    ...disrupted(usual),
    record('07:40', { expectedEnd: undefined }),
  ]),
  define('S10', 'Ticket not valid on a journey', disrupted([bus0810, blue0835])),
  define('S10-sheet', 'Same, before switching', disrupted(usual)),
  define(
    'S11',
    'Ticket could not be checked',
    disrupted([{ ...green0802, ticket: 'unknown' }, bus0810, blue0835]),
  ),
  define(
    'S11-sheet',
    'Same, before switching',
    disrupted([{ ...green0802, ticket: 'unknown' }, bus0810, blue0835]),
  ),
  define('S12', '"Step-free only" is on', [
    ...disrupted([...usual, bus0825]),
    { at: at('07:32'), type: 'set-step-free', value: true },
  ]),
  define(
    'S12-before',
    '"Step-free only" was on before the disruption',
    disrupted([green0802, { ...bus0810, access: { kind: 'bus-steps' } }, blue0835]),
    withSettings({ stepFreeOnly: true }),
  ),
  define('S13', 'No step-free journey', [
    ...disrupted([green0802]),
    { at: at('07:32'), type: 'set-step-free', value: true },
  ]),
  define(
    'S14',
    'Step-free access not known',
    disrupted([green0802, { ...bus0810, access: { kind: 'unknown' } }, blue0835]),
  ),
  define('S15', 'A journey leaves while the rider is deciding', [
    ...disrupted(usual),
    tick('08:03'),
  ]),
  define('S15-disrupted', 'A journey is disrupted while the rider is deciding', [
    ...disrupted(usual),
    greenDisrupted('07:45'),
  ]),

  define('S15-sheet', 'The journey leaves while the rider confirms it', [
    ...disrupted(usual),
    tick('08:03'),
  ]),
  define('S15-disrupted-sheet', 'It is disrupted while the rider confirms it', [
    ...disrupted(usual),
    greenDisrupted('07:45'),
  ]),

  // After switching
  define('S16', 'Switched', switched),
  define('S16-later', 'Switched to a train that needs the line back', [
    ...disrupted(usual),
    switchTo('07:32', blue0835.id),
  ]),
  define('S17', 'Switching back while the original is still disrupted', [
    ...switched,
    tick('07:35'),
  ]),
  define('S18', 'The new trip is disrupted too', [
    ...switched,
    greenDisrupted('07:45'),
    found('07:45', usual),
  ]),
  define('S18-none', 'Same, with no journeys', [
    ...switched,
    greenDisrupted('07:45'),
    found('07:45', []),
  ]),

  // Disruption ends
  define('S19', 'Ended, rider did not switch', [
    ...disrupted(usual),
    record('07:50', { ended: at('07:50') }),
  ]),
  define('S20', 'Ended, rider switched, original can still be caught', [
    ...switched,
    record('07:50', { ended: at('07:50') }),
  ]),
  define('S21', 'Ended, but too late for the original', [
    ...disrupted(usual),
    record('08:12', { ended: at('08:12') }),
    found('08:12', [blue0820, blue0835]),
  ]),
  define('S21-switched', 'Same, after switching', [
    ...switched,
    record('08:12', { ended: at('08:12') }),
  ]),

  // Connection
  define('S22', 'Offline', [
    ...disrupted(usual),
    { at: at('07:33'), type: 'connection', online: false },
  ]),
  define('S22-unchecked', 'Disruptions cannot be checked', [
    { at: at('07:31'), type: 'disruptions-checked', ok: true },
    { at: at('07:36'), type: 'disruptions-checked', ok: false },
  ]),
  define('S23', 'Journeys could not load', [
    record('07:29'),
    { at: at('07:29'), type: 'planner', result: 'failed' },
  ]),
  define('S24', 'The switch does not go through', [
    ...disrupted(usual),
    { at: at('07:32'), type: 'switch', id: green0802.id, result: 'failed' },
  ]),
];

export const play = (from: Start, events: TripEvent[]): TripState =>
  events.reduce(nextState, startTrip(from));

export function openScenario(id: string): TripState {
  const scenario = scenarios.find((s) => s.id === id);
  if (!scenario) throw new Error(`No scenario ${id}`);
  return play(scenario.start, scenario.events);
}

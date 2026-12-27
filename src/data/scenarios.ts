import { at } from '../state/time';
import { nextState, startTrip } from '../state/trip';
import type { AlertSetting, DisruptionRecord, Journey, Start, TripEvent, TripState } from '../state/types';

/**
 * Example data for the four flows in `workflow/flows.md`.
 * All stations, times and names are invented. Each flow replays fixed events at fixed times,
 * so it starts the same way every time.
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
  changes: 0,
  access: { kind: 'step-free' as const },
  ticket: 'valid' as const,
};

export const savedTrip: Journey = {
  ...blueLine,
  id: 'blue-0805',
  departs: at('08:05'),
  arrives: at('08:31'),
};

export const green0802: Journey = {
  id: 'green-0802',
  name: NUMBER.green,
  color: 'green',
  vehicle: 'train',
  lines: [NUMBER.green],
  stops: [FROM, 'Northgate', TO],
  via: 'Northgate',
  changes: 1,
  departs: at('08:02'),
  arrives: at('08:43'),
  access: { kind: 'stairs', stop: 'Northgate' },
  ticket: 'valid',
};

export const bus0810: Journey = {
  id: 'bus-0810',
  name: NUMBER.bus,
  service: 'Replacement',
  vehicle: 'bus',
  lines: [NUMBER.bus],
  stops: [FROM, TO],
  changes: 0,
  departs: at('08:10'),
  arrives: at('08:52'),
  access: { kind: 'bus' },
  ticket: 'not-valid',
};

export const blue0835: Journey = {
  ...blueLine,
  id: 'blue-0835',
  departs: at('08:35'),
  arrives: at('09:01'),
};

/** What the journey planner finds. */
export const usual = [green0802, bus0810, blue0835];

const signalFailure: DisruptionRecord = {
  line: NUMBER.blue,
  stops: ['Mill Lane', TO],
  reason: 'Signal failure',
  starts: at('07:25'),
  expectedEnd: at('08:30'),
  issued: at('07:28'),
  issuer: 'Network Control',
  updated: at('07:28'),
};

const start: Omit<Start, 'alerts'> = { now: at('07:20'), trip: savedTrip, ticketName: 'pass' };

// ---------------------------------------------------------------- Events

const record = (time: string, change: Partial<DisruptionRecord> = {}): TripEvent => ({
  at: at(time),
  type: 'record',
  record: { ...signalFailure, ...change },
});

const found = (time: string, journeys: Journey[]): TripEvent => ({ at: at(time), type: 'planner', journeys });

/** The alert goes out at 07:29. The latest update and the latest journey times are from 07:31. */
const disrupted = (journeys: Journey[]): TripEvent[] => [
  record('07:29'),
  found('07:29', journeys),
  record('07:31', { updated: at('07:31') }),
  found('07:31', journeys),
];

const confirmedEnd = record('07:50', { updated: at('07:50'), ended: at('07:50') });

// ---------------------------------------------------------------- Flows

const flows = {
  switch: disrupted(usual),
  none: disrupted([]),
  ended: [
    ...disrupted(usual),
    { at: at('07:32'), type: 'switch', id: green0802.id },
    confirmedEnd,
  ],
  'ended-kept': [...disrupted(usual), confirmedEnd],
  /** Before anything has happened. */
  alerts: [],
} satisfies Record<string, TripEvent[]>;

export type FlowId = keyof typeof flows;

export const flowIds = Object.keys(flows) as FlowId[];

export function openFlow(id: FlowId, alerts: AlertSetting = 'push'): TripState {
  const events: TripEvent[] = flows[id];
  return events.reduce(nextState, startTrip({ ...start, alerts }));
}

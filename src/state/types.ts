import type { Phrase } from '../copy';
import type { Time } from './time';

export type TicketStatus = 'valid' | 'not-valid';

export type Access = { kind: 'step-free' } | { kind: 'bus' } | { kind: 'stairs'; stop: string };

/** What the journey planner offers, with the answer from ticketing. */
export type Journey = {
  id: string;
  /** The number on the badge, such as "L4" or "901". In a sentence, a bus is "bus 901". */
  name: string;
  /** What kind of service it is, if it is not a regular one, such as "Replacement". */
  service?: string;
  /** Color of the line, set by the operator. A replacement bus has none. */
  color?: 'blue' | 'green';
  vehicle: 'train' | 'bus';
  /** Every line it uses. Matched against the disruption record. */
  lines: string[];
  /** Every stop it serves, in order, including the first and the last. */
  stops: string[];
  via?: string;
  changes: number;
  departs: Time;
  arrives: Time;
  access: Access;
  ticket: TicketStatus;
};

export type DisruptionRecord = {
  line: string;
  stops: string[];
  reason: string;
  starts: Time;
  /** An estimate. It never proves that the disruption has ended. */
  expectedEnd: Time;
  issued: Time;
  issuer: string;
  updated: Time;
  /** Set only by an update that confirms the end. */
  ended?: Time;
};

export type AlertSetting = 'push' | 'in-app' | 'off';

export type AlertKind = 'new' | 'ended';

export type Alert = {
  kind: AlertKind;
  sent: Time;
  channel: 'push' | 'in-app';
  title: Phrase;
  /** Sentences, in the order they are read. */
  body: Phrase[];
};

export type TripState = {
  now: Time;
  /** The first trip. It never changes, however often the rider switches. */
  original: Journey;
  switchedTo: Journey | null;
  /** Type of ticket the rider holds, from ticketing. */
  ticketName: string;

  /** The disruption of the original trip. It stays after the end is confirmed. */
  disruption?: DisruptionRecord;
  /** The rider knows about it, from an alert or from switching back. */
  told: boolean;

  planner: { status: 'loading' | 'ready'; journeys: Journey[]; checked?: Time };

  alerts: AlertSetting;
  stepFreeOnly: boolean;

  /** Every alert sent for this trip, oldest first. */
  log: Alert[];
  bannerOpen: boolean;
  /** The rider has answered the message that the disruption ended. */
  endedClosed: boolean;
};

export type TripEvent = { at: Time } & (
  | { type: 'record'; record: DisruptionRecord }
  | { type: 'search' }
  | { type: 'planner'; journeys: Journey[] }
  | { type: 'set-alerts'; value: AlertSetting }
  | { type: 'set-step-free'; value: boolean }
  | { type: 'switch'; id: string }
  | { type: 'switch-back' }
  | { type: 'close' }
);

export type Start = {
  now: Time;
  trip: Journey;
  ticketName: string;
  /** The rider's own choice. The app never makes it for them. */
  alerts: AlertSetting;
};

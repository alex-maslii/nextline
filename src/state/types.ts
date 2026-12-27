import type { Phrase } from '../copy';
import type { Time } from './time';

export type TicketStatus = 'valid' | 'not-valid' | 'unknown';

export type Access =
  | { kind: 'step-free' }
  | { kind: 'bus' }
  | { kind: 'stairs'; stop: string }
  /** We know that this bus has no low floor. That is not the same as `unknown`. */
  | { kind: 'bus-steps' }
  | { kind: 'unknown' };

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
  /** Every line it uses. Matched against disruption records. */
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

/** What the rider has. */
export type Trip = Journey & { source: 'saved' | 'planned' };

export type DisruptionRecord = {
  /** Not confirmed as available: engineering question 3. */
  id: string;
  line: string;
  stops: string[];
  reason: string;
  starts: Time;
  /** An estimate. It never proves that the disruption has ended. */
  expectedEnd?: Time;
  /** Not in the record yet: engineering questions 2 and 3. */
  issued: Time;
  issuer: string;
  updated: Time;
  /** Set only by an update that confirms the end. */
  ended?: Time;
};

export type AlertSetting = 'push' | 'in-app' | 'off';

export type AlertKind = 'new' | 'found' | 'end-moved' | 'end-withdrawn' | 'again' | 'ended';

export type Alert = {
  kind: AlertKind;
  recordId: string;
  sent: Time;
  channel: 'push' | 'in-app';
  title: Phrase;
  /** Sentences, in the order they are read. */
  body: Phrase[];
};

/**
 * How a disruption was announced for a trip.
 * `early`: in the app only, because the trip was more than 60 minutes away. Push follows.
 */
export type Told = Record<string, 'early' | 'done'>;

export type TripState = {
  now: Time;
  /** The first trip. It never changes, however often the rider switches. */
  original: Trip;
  switchedTo: Journey | null;
  /** Type of ticket the rider holds, from ticketing. */
  ticketName: string;

  records: DisruptionRecord[];
  /** IDs of records that have affected each trip. They stay until the end is confirmed. */
  hits: { original: string[]; switched: string[] };
  told: { original: Told; switched: Told };
  /**
   * Per record: last end shown, the one it replaced, and the last one named in an alert.
   * `told` is null when an alert said that there is no end time, or that it had passed.
   */
  ends: Record<string, { shown?: Time; movedFrom?: Time; told?: Time | null }>;

  planner: {
    status: 'idle' | 'loading' | 'ready' | 'failed';
    journeys: Journey[];
    checked?: Time;
  };
  /** IDs of the journeys on screen. */
  listed: string[];
  /** The rider was shown "no journeys yet". */
  waiting: boolean;

  settings: { alerts: AlertSetting; pushAllowed: boolean; stepFreeOnly: boolean };
  online: boolean;
  /** False when the disruption service has not answered since the last problem. */
  disruptionsKnown: boolean;
  disruptionsChecked: Time;

  /** Every alert sent for this trip, oldest first. */
  log: Alert[];
  bannerOpen: boolean;
  /** The rider has opened Home since the banner came. */
  bannerSeen: boolean;
  switchFailed: boolean;
  /** The rider has answered the message that the disruption ended. */
  endedClosed: boolean;
};

export type TripEvent = { at: Time } & (
  | { type: 'tick' }
  | { type: 'record'; record: DisruptionRecord }
  | { type: 'disruptions-checked'; ok: boolean }
  | { type: 'search' }
  | { type: 'planner'; result: 'ready'; journeys: Journey[] }
  | { type: 'planner'; result: 'failed' }
  | { type: 'connection'; online: boolean }
  | { type: 'set-alerts'; value: AlertSetting }
  | { type: 'set-push-allowed'; value: boolean }
  | { type: 'set-step-free'; value: boolean }
  | { type: 'switch'; id: string; result: 'done' | 'failed' }
  | { type: 'switch-back'; result: 'done' | 'failed' }
  | { type: 'open-home' }
  | { type: 'dismiss-failed' }
  | { type: 'close' }
);

export type Start = {
  now: Time;
  trip: Trip;
  ticketName: string;
  /** The rider's current choices. The app never picks these for them. */
  settings: TripState['settings'];
};

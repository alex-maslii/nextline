import { plain, say, type Phrase } from '../copy';
import { clock } from './time';
import type { Alert, AlertKind, DisruptionRecord, Journey, Start, TripEvent, TripState } from './types';

/**
 * The rules for the four flows in `workflow/flows.md`. The rules for every other state are in
 * `workflow/state-matrix.md`, and their code is in the version with the tag `all-states`.
 */

// ---------------------------------------------------------------- Reading the state

export const currentTrip = (s: TripState): Journey => s.switchedTo ?? s.original;

/** The disruption of the original trip, until an update confirms its end. */
export function originalDisruption({ disruption }: TripState): DisruptionRecord | undefined {
  return disruption && disruption.ended === undefined ? disruption : undefined;
}

/** The disruption that affects the trip the rider now has. */
export function currentDisruption(s: TripState): DisruptionRecord | undefined {
  return s.switchedTo ? undefined : originalDisruption(s);
}

/** The disruption that has to end before this journey can run. */
function dependsOn(s: TripState, j: Journey): DisruptionRecord | undefined {
  const r = originalDisruption(s);
  const uses = r && j.lines.includes(r.line) && j.stops.some((stop) => r.stops.includes(stop));
  return uses && j.arrives > r.starts ? r : undefined;
}

/** A later departure on the line of the original trip. */
export function isLaterOnLine(s: TripState, j: Journey): boolean {
  return (
    j.lines.every((line) => s.original.lines.includes(line)) && j.departs > s.original.departs
  );
}

/** The name in a sentence, and at the start of one. A number alone does not say that it is a bus. */
export const nameOf = (j: Journey) => (j.vehicle === 'bus' ? `bus ${j.name}` : j.name);
export const nameFirst = (j: Journey) => (j.vehicle === 'bus' ? `Bus ${j.name}` : j.name);

export type Offer = {
  journey: Journey;
  /** Minutes compared with the original trip. */
  difference: number;
  /** Set when the journey runs only if this line is back. */
  dependsOn?: string;
};

const fitsFilter = (s: TripState, j: Journey) => !s.stepFreeOnly || j.access.kind !== 'stairs';

/** Everything the planner found, except the trip the rider already has. */
const available = (s: TripState) => s.planner.journeys.filter((j) => j.id !== s.switchedTo?.id);

/** The journeys on screen, earliest arrival first. */
export function offers(s: TripState): Offer[] {
  return available(s)
    .filter((j) => fitsFilter(s, j))
    .sort((a, b) => a.arrives - b.arrives)
    .map((journey) => ({
      journey,
      difference: journey.arrives - s.original.arrives,
      dependsOn: dependsOn(s, journey)?.line,
    }));
}

export function hiddenByFilter(s: TripState): number {
  return available(s).filter((j) => !fitsFilter(s, j)).length;
}

export function listStatus(s: TripState): 'journeys' | 'loading' | 'none' {
  if (offers(s).length > 0) return 'journeys';
  return s.planner.status === 'loading' ? 'loading' : 'none';
}

/** The line that has to be back before the new trip can run. */
export function newTripDependsOn(s: TripState): string | undefined {
  return s.switchedTo ? dependsOn(s, s.switchedTo)?.line : undefined;
}

/** Whether the trip card may still say when the rider now arrives. */
export function newArrivalHolds(s: TripState): boolean {
  return originalDisruption(s) !== undefined && !newTripDependsOn(s);
}

export type Ended = { record: DisruptionRecord & { ended: number }; switched: boolean };

/** What to say on screen after a confirmed end, until the rider answers. */
export function ended(s: TripState): Ended | undefined {
  const { disruption } = s;
  if (s.endedClosed || disruption?.ended === undefined) return undefined;
  return { record: { ...disruption, ended: disruption.ended }, switched: s.switchedTo !== null };
}

export function homeBanner(s: TripState): Alert | undefined {
  return s.bannerOpen && s.alerts !== 'off' ? s.log.at(-1) : undefined;
}

/** What Home says below the trip about its alerts, so that support can ask the rider. Not after the end. */
export function alertRecord(s: TripState): Phrase | undefined {
  if (s.disruption?.ended !== undefined) return undefined;
  const pushed = s.log.find((a) => a.channel === 'push');
  if (pushed) return say('trip.log.sent', { sent: clock(pushed.sent) });
  const first = s.log[0];
  if (first) return say('trip.log.in-app', { sent: clock(first.sent) });
  return currentDisruption(s) && s.alerts === 'off' ? say('trip.log.off') : undefined;
}

// ---------------------------------------------------------------- Alerts

function wording(s: TripState, kind: AlertKind, r: DisruptionRecord): Pick<Alert, 'title' | 'body'> {
  const destination = s.original.stops.at(-1)!;
  const { line } = r;
  const end = clock(r.expectedEnd);

  switch (kind) {
    case 'new': {
      const title = say('alert.new.title', { departs: clock(s.original.departs), destination });
      const rest = [say('screen.end', { line, end }), say('screen.reason', { reason: r.reason })];
      // Promise an arrival only with a valid ticket, and never for a train that needs the line back.
      const sure = offers(s).find((o) => o.journey.ticket === 'valid' && !o.dependsOn);
      if (sure) {
        const take = say('alert.can.later', {
          departs: clock(sure.journey.departs),
          journey: nameOf(sure.journey),
          arrives: clock(sure.journey.arrives),
          difference: `${sure.difference} min`,
        });
        return { title, body: [take, ...rest] };
      }
      return { title, body: offers(s).length > 0 ? rest : [say('alert.can.none'), ...rest] };
    }
    case 'ended': {
      const departs = clock(s.original.departs);
      const body = s.switchedTo
        ? say('alert.ended-switched.body', { departs })
        : say('alert.ended.body', { departs, destination });
      return { title: say('alert.ended.title', { line }), body: [body] };
    }
  }
}

/** The one alert that is due now, if any. */
function alertDue(s: TripState): AlertKind | undefined {
  if (s.alerts === 'off') return undefined;
  if (currentDisruption(s)) {
    // Wait for the planner, so that the alert can say whether there is another way.
    return s.told || s.planner.status === 'loading' ? undefined : 'new';
  }
  const over = s.disruption?.ended !== undefined && s.told;
  return over && !s.log.some((a) => a.kind === 'ended') ? 'ended' : undefined;
}

function send(s: TripState, kind: AlertKind): TripState {
  const alert: Alert = {
    kind,
    sent: s.now,
    channel: s.alerts === 'push' ? 'push' : 'in-app',
    ...wording(s, kind, s.disruption!),
  };
  return { ...s, log: [...s.log, alert], bannerOpen: true, told: true };
}

// ---------------------------------------------------------------- Changing the state

export function startTrip({ now, trip, ticketName, alerts }: Start): TripState {
  return {
    now,
    original: trip,
    switchedTo: null,
    ticketName,
    told: false,
    planner: { status: 'loading', journeys: [] },
    alerts,
    stepFreeOnly: false,
    log: [],
    bannerOpen: false,
    endedClosed: false,
  };
}

/** What the event itself changes. Alerts are in `nextState`. */
function apply(s: TripState, event: TripEvent): TripState {
  switch (event.type) {
    case 'record':
      return {
        ...s,
        disruption: event.record,
        // A confirmed end is news, also after the rider has switched.
        endedClosed: event.record.ended === undefined && s.endedClosed,
      };
    case 'search':
      // The message on Home says that there are no journeys. That may soon be wrong.
      return { ...s, planner: { ...s.planner, status: 'loading' }, bannerOpen: false };
    case 'planner':
      return { ...s, planner: { status: 'ready', journeys: event.journeys, checked: s.now } };
    case 'set-alerts':
      return { ...s, alerts: event.value };
    case 'set-step-free':
      return { ...s, stepFreeOnly: event.value };
    case 'switch': {
      const chosen = offers(s).find((o) => o.journey.id === event.id);
      if (!chosen) return s;
      return { ...s, switchedTo: chosen.journey, bannerOpen: false, endedClosed: true };
    }
    case 'switch-back':
      if (!s.switchedTo) return s;
      // The sheet has just said whether the trip is still disrupted. No repeat alert.
      return { ...s, switchedTo: null, told: true, bannerOpen: false, endedClosed: true };
    case 'close':
      return { ...s, bannerOpen: false, endedClosed: true };
  }
}

/** The only way to change a trip. Same state and same event always give the same result. */
export function nextState(before: TripState, event: TripEvent): TripState {
  const s = apply({ ...before, now: event.at }, event);
  // Only news from a service can bring an alert, not what the rider does.
  const news = event.type === 'record' || event.type === 'planner';
  const due = news ? alertDue(s) : undefined;
  return due ? send(s, due) : s;
}

/** Every sentence ends with one period, also when the operator's reason already has one. */
export function sentences(phrases: Phrase[]): string {
  return phrases.map((p) => plain(p).replace(/\.?$/, '.')).join(' ');
}

export function alertText(alert: Alert): { title: string; body: string } {
  return { title: plain(alert.title), body: sentences(alert.body) };
}

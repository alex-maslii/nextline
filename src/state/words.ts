import { plain, say, type Phrase } from '../copy';
import type { JourneyView } from '../parts';
import { clock } from './time';
import {
  currentDisruption,
  currentTrip,
  expectedEnd,
  leavesAfterMidnight,
  newTripDependsOn,
  sentences,
  type Offer,
} from './trip';
import type { DisruptionRecord, Journey, TripState } from './types';

/** Turns the state of a trip into the approved words. */

const minutes = (n: number, unit: 'min' | 'minutes') =>
  `${n} ${unit === 'minutes' && n === 1 ? 'minute' : unit}`;

const changes = ({ changes: n }: Journey) => `${n} ${n === 1 ? 'change' : 'changes'}`;

const span = (j: Journey) => ({ departs: clock(j.departs), arrives: clock(j.arrives) });

// ---------------------------------------------------------------- Journeys

export function ticketText(s: TripState, j: Journey): Phrase {
  // The text begins with the name of the ticket.
  const ticket = s.ticketName.charAt(0).toUpperCase() + s.ticketName.slice(1);
  return say(`journey.ticket.${j.ticket}`, { ticket });
}

function accessText({ access }: Journey): Phrase {
  if (access.kind === 'stairs') return say('journey.access.stairs', { stop: access.stop });
  return say(`journey.access.${access.kind}`);
}

const ACCESS_ICON = {
  'step-free': 'step-free',
  bus: 'step-free',
  stairs: 'stairs',
  'bus-steps': 'stairs',
  unknown: 'unknown',
} as const;

const isDirect = (j: Journey) => !j.via || j.changes === 0;

/** What stands beside the badge. The badge already names the line, or says that it is a bus. */
function besideBadge(j: Journey): Phrase {
  if (!isDirect(j)) return say('journey.changes', { via: j.via!, changes: changes(j) });
  const service = j.color ? '' : j.name.replace(/ ?bus$/i, '');
  return service ? say('journey.direct.bus', { service }) : say('journey.direct');
}

/** The badge and the words beside it, for screen readers. */
function spokenLine(j: Journey): Phrase {
  const journey = j.name;
  if (isDirect(j)) return say('sr.line.direct', { journey });
  return say('sr.line.changes', { journey, via: j.via!, changes: changes(j) });
}

const spokenAccess = (j: Journey) =>
  j.access.kind === 'bus' ? say('sr.access.bus') : accessText(j);

const dependsText = (line?: string) => line && say('journey.depends', { line });

const read = (phrases: (Phrase | '' | undefined)[]) => sentences(phrases.filter((p) => !!p));

/** What a journey shows in every place. */
function view(s: TripState, j: Journey) {
  return {
    ...span(j),
    vehicle: j.vehicle,
    badge: j.color
      ? { text: j.name, color: j.color }
      : { text: plain(say('journey.badge.bus')), color: 'bus' as const },
    ticket: { status: j.ticket, text: plain(ticketText(s, j)) },
    access: { icon: ACCESS_ICON[j.access.kind], text: plain(accessText(j)) },
  };
}

function difference({ difference: n }: Offer): Phrase {
  if (n === 0) return say('journey.same');
  return say(n > 0 ? 'journey.later' : 'journey.earlier', { difference: minutes(Math.abs(n), 'min') });
}

function spokenTimes({ journey: j, difference: n }: Offer): Phrase {
  if (n === 0) return say('sr.journey.same', span(j));
  const key = n > 0 ? 'sr.journey.later' : 'sr.journey.earlier';
  return say(key, { ...span(j), difference: minutes(Math.abs(n), 'minutes') });
}

function problemText({ problem }: Offer): Phrase | undefined {
  return problem && say(problem === 'too-late' ? 'journey.late' : 'journey.disrupted');
}

/** A journey on the list. */
export function offerView(s: TripState, offer: Offer): JourneyView {
  const { journey: j, dependsOn } = offer;
  const problem = problemText(offer);
  // A direct train has room to say it beside the badge.
  const short = dependsOn !== undefined && isDirect(j);
  const depends = short ? undefined : dependsText(dependsOn);
  return {
    ...view(s, j),
    line: plain(short ? say('journey.direct.depends') : besideBadge(j)),
    difference: plain(difference(offer)),
    problem: problem && plain(problem),
    depends: depends && plain(depends),
    spoken: read([
      spokenTimes(offer),
      short ? say('sr.line.depends', { journey: j.name }) : spokenLine(j),
      problem,
      ticketText(s, j),
      spokenAccess(j),
      depends,
    ]),
  };
}

/** The same journey on a sheet, before the switch. */
export function sheetView(s: TripState, offer: Offer): JourneyView {
  const { journey: j, dependsOn } = offer;
  const from = j.stops[0]!;
  const depends = dependsText(dependsOn);
  return {
    ...view(s, j),
    line: plain(
      j.changes > 0
        ? say('confirm.from.changes', { from, changes: changes(j) })
        : say('confirm.from.direct', { from }),
    ),
    difference: plain(difference(offer)),
    depends: depends && plain(depends),
    spoken: read([
      spokenTimes(offer),
      spokenLine(j),
      say('confirm.from', { from }),
      ticketText(s, j),
      spokenAccess(j),
      depends,
    ]),
  };
}

/** The trip the rider has now, on Home. */
export function tripView(s: TripState): JourneyView {
  const trip = currentTrip(s);
  const times = say('sr.trip', span(trip));
  const problem = currentDisruption(s) && say('home.trip.disrupted');

  if (!s.switchedTo) {
    const destination = trip.stops.at(-1)!;
    return {
      ...view(s, trip),
      ticket: undefined,
      access: undefined,
      line: plain(say('home.trip.to', { destination })),
      problem: problem && plain(problem),
      spoken: read([times, say('sr.line.to', { line: trip.name, destination }), problem]),
    };
  }

  const depends = dependsText(newTripDependsOn(s));
  const ticket =
    trip.ticket === 'not-valid' ? say('trip.ticket', { ticket: s.ticketName }) : ticketText(s, trip);
  return {
    ...view(s, trip),
    ticket: { status: trip.ticket, text: plain(ticket) },
    line: plain(besideBadge(trip)),
    problem: problem && plain(problem),
    depends: depends && plain(depends),
    spoken: read([times, spokenLine(trip), problem, ticket, spokenAccess(trip), depends]),
  };
}

// ---------------------------------------------------------------- The disruption

/** The reason and the expected end, below the title of the disruption screen. */
export function nowText(s: TripState, r: DisruptionRecord): string {
  const reason = r.reason.replace(/\.$/, '');
  const end = expectedEnd(s, r);
  if (end.kind === 'unknown') return plain(say('screen.now.unknown', { reason }));
  const values = { reason, end: clock(end.end) };
  if (end.kind === 'passed') return plain(say('screen.now.passed', values));
  if (end.movedFrom === undefined) return plain(say('screen.now', values));
  return plain(say('screen.now.moved', { ...values, previousEnd: clock(end.movedFrom) }));
}

export function backWhileDisrupted(s: TripState, r: DisruptionRecord): string {
  const end = expectedEnd(s, r);
  if (end.kind === 'unknown') return plain(say('back.early.body.unknown'));
  const values = { line: r.line, end: clock(end.end) };
  return plain(end.kind === 'passed' ? say('back.early.body.passed', values) : say('back.early.body', values));
}

/** Who issued the disruption, and when. The long form names the subject, for a place without one. */
export function sourceText(key: 'screen.source' | 'screen.issued', r: DisruptionRecord): string {
  return plain(say(key, { issued: clock(r.issued), issuer: r.issuer, updated: clock(r.updated) }));
}

export const keptText = (s: TripState): string =>
  plain(say(leavesAfterMidnight(s) ? 'confirm.kept.tonight' : 'confirm.kept'));

export function hiddenText(count: number): string | undefined {
  if (count === 0) return undefined;
  return plain(say(count === 1 ? 'filter.hidden.one' : 'filter.hidden.many', { count: String(count) }));
}

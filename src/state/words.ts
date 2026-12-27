import { plain, say, type Phrase } from '../copy';
import type { JourneyView } from '../parts';
import { clock } from './time';
import {
  currentDisruption,
  currentTrip,
  nameFirst,
  nameOf,
  newTripDependsOn,
  sentences,
  type Offer,
} from './trip';
import type { DisruptionRecord, Journey, TripState } from './types';

/** Turns the state of a trip into the approved words. */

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
} as const;

const isDirect = (j: Journey) => !j.via || j.changes === 0;

/** What stands beside the badge. The badge already has the number. */
function besideBadge(j: Journey): Phrase {
  if (!isDirect(j)) return say('journey.changes', { via: j.via!, changes: changes(j) });
  return j.service ? say('journey.direct.bus', { service: j.service }) : say('journey.direct');
}

/** The badge and the words beside it, for screen readers. */
function spokenLine(j: Journey): Phrase {
  const journey = j.service ? `${j.service} ${nameOf(j)}` : nameFirst(j);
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
    badge: { text: j.name, color: j.color ?? ('bus' as const) },
    ticket: { status: j.ticket, text: plain(ticketText(s, j)) },
    access: { icon: ACCESS_ICON[j.access.kind], text: plain(accessText(j)) },
  };
}

/** A journey, and its minutes compared with the original trip. */
type Compared = Pick<Offer, 'journey' | 'difference'>;

const difference = (o: Compared) => say('journey.later', { difference: `${o.difference} min` });

const spokenTimes = ({ journey, difference: n }: Compared) =>
  say('sr.journey.later', { ...span(journey), difference: `${n} minutes` });

/** A journey on the list. */
export function offerView(s: TripState, offer: Offer): JourneyView {
  const { journey: j } = offer;
  const depends = offer.dependsOn !== undefined;
  return {
    ...view(s, j),
    line: plain(depends ? say('journey.direct.depends') : besideBadge(j)),
    difference: plain(difference(offer)),
    spoken: read([
      spokenTimes(offer),
      depends ? say('sr.line.depends', { journey: nameFirst(j) }) : spokenLine(j),
      ticketText(s, j),
      spokenAccess(j),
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

/** The trip the rider has now. A new trip can also say how much later it arrives. */
export function tripView(s: TripState, withDifference = false): JourneyView {
  const trip = currentTrip(s);
  const times = say('sr.trip', span(trip));

  if (!s.switchedTo) {
    const problem = currentDisruption(s) && say('home.trip.disrupted');
    const destination = trip.stops.at(-1)!;
    return {
      ...view(s, trip),
      ticket: undefined,
      access: undefined,
      line: plain(say('home.trip.to', { destination })),
      problem: problem && plain(problem),
      spoken: read([times, say('sr.line.to', { line: nameFirst(trip), destination }), problem]),
    };
  }

  const compared = { journey: trip, difference: trip.arrives - s.original.arrives };
  const depends = dependsText(newTripDependsOn(s));
  const ticket =
    trip.ticket === 'not-valid' ? say('trip.ticket', { ticket: s.ticketName }) : ticketText(s, trip);
  return {
    ...view(s, trip),
    ticket: { status: trip.ticket, text: plain(ticket) },
    line: plain(besideBadge(trip)),
    difference: withDifference ? plain(difference(compared)) : undefined,
    depends: depends && plain(depends),
    spoken: read([withDifference ? spokenTimes(compared) : times, spokenLine(trip), ticket, spokenAccess(trip), depends]),
  };
}

// ---------------------------------------------------------------- The disruption

/** The reason and the expected end, below the title of the disruption screen. */
export function nowText(r: DisruptionRecord): string {
  const reason = r.reason.replace(/\.$/, '');
  return plain(say('screen.now', { reason, end: clock(r.expectedEnd) }));
}

/** Who issued the disruption, and when. The long form names the subject, for a place without one. */
export function sourceText(key: 'screen.source' | 'screen.issued', r: DisruptionRecord): string {
  return plain(say(key, { issued: clock(r.issued), issuer: r.issuer, updated: clock(r.updated) }));
}

/** Both trips, to choose from after the end of the disruption. */
export const bothTrips = (s: TripState) => ({
  now: tripView(s, true),
  original: tripView({ ...s, switchedTo: null }),
});

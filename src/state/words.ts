import { plain, say, type Phrase } from '../copy';
import type { JourneyView } from '../parts';
import { clock } from './time';
import {
  expectedEnd,
  isLaterOnLine,
  leavesAfterMidnight,
  sentences,
  type ExpectedEnd,
  type Offer,
} from './trip';
import type { DisruptionRecord, Journey, TripState } from './types';

/** Turns the state of a trip into the approved words. */

const minutes = (n: number, unit: 'min' | 'minutes') =>
  `${n} ${unit === 'minutes' && n === 1 ? 'minute' : unit}`;

export function ticketText(s: TripState, j: Journey): Phrase {
  return say(`journey.ticket.${j.ticket}`, { ticket: s.ticketName });
}

function accessText({ access }: Journey): Phrase {
  if (access.kind === 'stairs') return say('journey.access.stairs', { stop: access.stop });
  return say(`journey.access.${access.kind}`);
}

function lineText(s: TripState, j: Journey): Phrase {
  if (j.via && j.changes > 0) {
    const changes = `${j.changes} ${j.changes === 1 ? 'change' : 'changes'}`;
    return say('journey.changes', { journey: j.name, via: j.via, changes });
  }
  if (isLaterOnLine(s, j)) return say('journey.direct.later', { journey: `${j.name} ${j.vehicle}` });
  return say('journey.direct', { journey: j.name });
}

const span = (j: Journey) => ({ departs: clock(j.departs), arrives: clock(j.arrives) });

export function journeyView(s: TripState, j: Journey, dependsOn?: string): JourneyView {
  return {
    id: j.id,
    times: `${clock(j.departs)} – ${clock(j.arrives)}`,
    spokenTimes: plain(say('sr.trip', span(j))),
    badge: j.badge ?? { text: plain(say('journey.badge.bus')), color: 'bus' },
    line: plain(lineText(s, j)),
    ticket: { status: j.ticket, text: plain(ticketText(s, j)) },
    access: plain(accessText(j)),
    depends: dependsOn && plain(say('journey.depends', { line: dependsOn })),
  };
}

export function differenceText({ difference: n }: Offer): string {
  if (n === 0) return plain(say('journey.same'));
  const difference = minutes(Math.abs(n), 'min');
  return plain(say(n > 0 ? 'journey.later' : 'journey.earlier', { difference }));
}

export function problemText({ problem }: Offer): string | undefined {
  if (!problem) return undefined;
  return plain(say(problem === 'too-late' ? 'journey.late' : 'journey.disrupted'));
}

/** Everything on a row, as sentences. */
export function spokenOffer(s: TripState, offer: Offer): string {
  const { journey: j, difference: n, dependsOn } = offer;
  const difference = minutes(Math.abs(n), 'minutes');
  const first =
    n === 0
      ? say('sr.journey.same', span(j))
      : say(n > 0 ? 'sr.journey.later' : 'sr.journey.earlier', { ...span(j), difference });
  const parts = [first, lineText(s, j)];
  if (offer.problem === 'too-late') parts.push(say('journey.late'));
  else if (offer.problem) parts.push(say('journey.disrupted'));
  parts.push(ticketText(s, j), accessText(j));
  if (dependsOn) parts.push(say('journey.depends', { line: dependsOn }));
  return sentences(parts);
}

/** What the disruption screen says about the end. */
export function endText(s: TripState, r: DisruptionRecord): string[] {
  const end: ExpectedEnd = expectedEnd(s, r);
  const { line } = r;
  if (end.kind === 'unknown') {
    return [plain(say('line.affected', { line })), plain(say('screen.end.unknown'))];
  }
  const values = { line, end: clock(end.end) };
  if (end.kind === 'passed') return [plain(say('screen.end.passed', values))];
  if (end.movedFrom === undefined) return [plain(say('screen.end', values))];
  return [plain(say('screen.end.moved', { ...values, previousEnd: clock(end.movedFrom) }))];
}

export function backWhileDisrupted(s: TripState, r: DisruptionRecord): string {
  const end = expectedEnd(s, r);
  if (end.kind === 'unknown') return plain(say('back.early.body.unknown'));
  const values = { line: r.line, end: clock(end.end) };
  return plain(end.kind === 'passed' ? say('back.early.body.passed', values) : say('back.early.body', values));
}

export function sourceText(r: DisruptionRecord): string {
  return plain(
    say('screen.source', { issued: clock(r.issued), issuer: r.issuer, updated: clock(r.updated) }),
  );
}

export const keptText = (s: TripState): string =>
  plain(say(leavesAfterMidnight(s) ? 'confirm.kept.tonight' : 'confirm.kept'));

export function hiddenText(count: number): string | undefined {
  if (count === 0) return undefined;
  return plain(say(count === 1 ? 'filter.hidden.one' : 'filter.hidden.many', { count: String(count) }));
}

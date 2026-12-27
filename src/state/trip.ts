import { plain, say, type Phrase } from '../copy';
import { clock, MIDNIGHT, type Time } from './time';
import type {
  Alert,
  AlertKind,
  DisruptionRecord,
  Journey,
  Start,
  Trip,
  TripEvent,
  TripState,
} from './types';

/** Both are design assumptions, not research findings. Engineering to check. */
export const PUSH_WITHIN = 60;
export const END_MOVED_BY = 5;
export const MAX_JOURNEYS = 3;
/** 03:00. A placeholder, not a fact. Engineering question 5. */
export const SERVICE_ENDS = MIDNIGHT + 3 * 60;

// ---------------------------------------------------------------- Reading the state

export function currentTrip(s: TripState): Trip | Journey {
  return s.switchedTo ?? s.original;
}

const recordsFor = (s: TripState, ids: string[]) => s.records.filter((r) => ids.includes(r.id));
const active = (r: DisruptionRecord) => r.ended === undefined;
const currentHits = (s: TripState) => (s.switchedTo ? s.hits.switched : s.hits.original);

/** The disruption that affects the trip the rider now has. */
export function currentDisruption(s: TripState): DisruptionRecord | undefined {
  return recordsFor(s, currentHits(s)).find(active);
}

export function originalDisruption(s: TripState): DisruptionRecord | undefined {
  return recordsFor(s, s.hits.original).find(active);
}

/** An end before the start or before the issue time makes no sense, so we treat it as missing. */
function statedEnd(r: DisruptionRecord): Time | undefined {
  const { expectedEnd: end } = r;
  return end !== undefined && end > r.starts && end > r.issued ? end : undefined;
}

export type ExpectedEnd =
  | { kind: 'unknown' }
  | { kind: 'passed'; end: Time }
  | { kind: 'known'; end: Time; movedFrom?: Time };

/** What we may say about the end of an active disruption. Never that it has ended. */
export function expectedEnd(s: TripState, r: DisruptionRecord): ExpectedEnd {
  const end = statedEnd(r);
  if (end === undefined) return { kind: 'unknown' };
  if (s.now > end) return { kind: 'passed', end };
  return { kind: 'known', end, movedFrom: s.ends[r.id]?.movedFrom };
}

function usableEnd(s: TripState, r: DisruptionRecord): Time | undefined {
  const end = expectedEnd(s, r);
  return end.kind === 'known' ? end.end : undefined;
}

const usesLine = (j: Journey, r: DisruptionRecord) =>
  j.lines.includes(r.line) && j.stops.some((stop) => r.stops.includes(stop));

/** Line, stops and time. Without an end we can rely on, every later departure is affected. */
function affects(r: DisruptionRecord, j: Journey, end: Time | undefined): boolean {
  return (
    active(r) && usesLine(j, r) && j.arrives > r.starts && (end === undefined || j.departs < end)
  );
}

export type Problem = 'too-late' | 'disrupted' | 'line-not-back';

/** Why a journey cannot be chosen. */
function problem(s: TripState, j: Journey): Problem | undefined {
  const known = [...s.hits.original, ...s.hits.switched];
  const blocking = s.records.filter((r) => affects(r, j, usableEnd(s, r)));
  if (blocking.some((r) => known.includes(r.id))) return 'line-not-back';
  if (blocking.length > 0) return 'disrupted';
  return s.now >= j.departs ? 'too-late' : undefined;
}

/** The disruption that has to end before this journey can run. */
function dependsOn(s: TripState, j: Journey): DisruptionRecord | undefined {
  return s.records.find((r) => active(r) && usesLine(j, r) && j.arrives > r.starts);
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
  /** Minutes compared with the original trip. Negative is earlier. */
  difference: number;
  /** Set when the journey runs only if this line is back. */
  dependsOn?: string;
  problem?: Problem;
};

/** The journeys on screen, earliest arrival first. */
export function offers(s: TripState): Offer[] {
  return s.listed.flatMap((id) => {
    const journey = s.planner.journeys.find((j) => j.id === id);
    if (!journey) return [];
    const why = problem(s, journey);
    return {
      journey,
      difference: journey.arrives - s.original.arrives,
      dependsOn: why ? undefined : dependsOn(s, journey)?.line,
      problem: why,
    };
  });
}

const choosable = (s: TripState) => offers(s).filter((o) => !o.problem);

const confirmedStepFree = (j: Journey) => j.access.kind === 'step-free' || j.access.kind === 'bus';

const passesFilter = (s: TripState, j: Journey) => !s.settings.stepFreeOnly || confirmedStepFree(j);

/** Everything the planner found that the rider could still take, before the step-free filter. */
function available(s: TripState): Journey[] {
  const mine = [s.original.id, s.switchedTo?.id];
  return s.planner.journeys.filter((j) => !mine.includes(j.id) && !problem(s, j));
}

export function hiddenByFilter(s: TripState): number {
  return available(s).filter((j) => !passesFilter(s, j)).length;
}

const byArrival = (a: Journey, b: Journey) => a.arrives - b.arrives || a.departs - b.departs;

/** Up to three by arrival, with one place kept for a later train on the rider's own line. */
function pick(s: TripState): string[] {
  const found = available(s)
    .filter((j) => passesFilter(s, j))
    .sort(byArrival);
  const trip = currentTrip(s);
  const line = currentDisruption(s)?.line ?? trip.lines[0];
  const isLater = (j: Journey) => j.lines.every((l) => l === line) && j.departs > trip.departs;

  const first = found.slice(0, MAX_JOURNEYS);
  const later = found.find(isLater);
  if (later && !first.some(isLater)) first[MAX_JOURNEYS - 1] = later;
  return first.sort(byArrival).map((j) => j.id);
}

export type ListStatus = 'journeys' | 'loading' | 'failed' | 'none' | 'none-step-free';

export function listStatus(s: TripState): ListStatus {
  if (choosable(s).length > 0) return 'journeys';
  if (s.planner.status === 'failed') return 'failed';
  if (s.planner.status !== 'ready') return 'loading';
  return hiddenByFilter(s) > 0 ? 'none-step-free' : 'none';
}

/**
 * The earliest arrival we may promise: covered by the ticket, it fits the filter,
 * and it does not depend on the disrupted line.
 */
export function promisedArrival(s: TripState): Time | undefined {
  return choosable(s).find((o) => o.journey.ticket === 'valid' && !o.dependsOn)?.journey.arrives;
}

export type SwitchCheck = 'ok' | 'offline' | 'not-offered' | Problem;

export function checkSwitch(s: TripState, id: string): SwitchCheck {
  const offer = offers(s).find((o) => o.journey.id === id);
  if (!offer) return 'not-offered';
  if (offer.problem) return offer.problem;
  return s.online ? 'ok' : 'offline';
}

/**
 * Any time, also while the original trip is still disrupted.
 * Only once the disruption has ended can we tell that the original has left.
 */
export function canSwitchBack(s: TripState): boolean {
  if (!s.switchedTo) return false;
  return originalDisruption(s) !== undefined || s.now < s.original.departs;
}

/** The line that has to be back before the new trip can run. */
export function newTripDependsOn(s: TripState): string | undefined {
  return s.switchedTo ? dependsOn(s, s.switchedTo)?.line : undefined;
}

/** Whether the trip card may still say when the rider now arrives. */
export function newArrivalHolds(s: TripState): boolean {
  return originalDisruption(s) !== undefined && !currentDisruption(s) && !newTripDependsOn(s);
}

/** A trip after midnight belongs to the evening before. */
export function leavesAfterMidnight(s: TripState): boolean {
  return s.original.departs >= MIDNIGHT;
}

export type Ended = {
  kind: 'clear' | 'late' | 'choose' | 'late-switched';
  trip: Trip | Journey;
  record: DisruptionRecord;
};

function endedFor(s: TripState, record: DisruptionRecord): Ended {
  const aboutOriginal = s.hits.original.includes(record.id);
  const trip = aboutOriginal ? s.original : currentTrip(s);
  const late = s.now >= trip.departs;
  const kind =
    aboutOriginal && s.switchedTo ? (late ? 'late-switched' : 'choose') : late ? 'late' : 'clear';
  return { kind, trip, record };
}

/** Records that have ended, for a trip that no other disruption still affects. */
function endedRecords(s: TripState): DisruptionRecord[] {
  const lists = s.switchedTo ? [s.hits.original, s.hits.switched] : [s.hits.original];
  return lists
    .map((ids) => recordsFor(s, ids))
    .filter((records) => !records.some(active))
    .flat();
}

/** What to say on screen after a confirmed end, until the rider answers. */
export function ended(s: TripState): Ended | undefined {
  if (s.endedClosed || currentDisruption(s)) return undefined;
  const last = endedRecords(s).sort((a, b) => a.ended! - b.ended!).at(-1);
  return last && endedFor(s, last);
}

/** Push needs the rider's choice and the phone's permission. */
export function pushWorks(s: TripState): boolean {
  return s.settings.alerts === 'push' && s.settings.pushAllowed;
}

export function pushBlocked(s: TripState): boolean {
  return s.settings.alerts === 'push' && !s.settings.pushAllowed;
}

export function homeBanner(s: TripState): Alert | undefined {
  return s.bannerOpen && s.settings.alerts !== 'off' ? s.log.at(-1) : undefined;
}

/**
 * How many banners wait on Home. The badge stands in for push, so it counts only when push
 * cannot arrive, and it clears when the rider opens Home. With one trip, it is never above 1.
 */
export function homeBadge(s: TripState): number {
  return homeBanner(s) && !s.bannerSeen && !pushWorks(s) ? 1 : 0;
}

/** What Home says below the trip about its alerts, so that support can ask the rider. */
export function alertRecord(s: TripState): Phrase | undefined {
  const pushed = s.log.find((a) => a.channel === 'push');
  if (pushed) return say('trip.log.sent', { sent: clock(pushed.sent) });
  const first = s.log[0];
  if (first) return say('trip.log.in-app', { sent: clock(first.sent) });
  return currentDisruption(s) && s.settings.alerts === 'off' ? say('trip.log.off') : undefined;
}

// ---------------------------------------------------------------- Alerts

function channel(s: TripState): Alert['channel'] | undefined {
  if (s.settings.alerts === 'off') return undefined;
  const near = currentTrip(s).departs - s.now <= PUSH_WITHIN;
  return pushWorks(s) && near ? 'push' : 'in-app';
}

/** What the rider can do, in one sentence. `copy.md`, section 1. */
function canDo(s: TripState, ask: 'arrival' | 'see'): Phrase {
  const status = listStatus(s);
  if (status === 'failed') return say('error.title');
  if (status === 'none') return say('alert.can.none');
  if (status === 'none-step-free') return say('alert.can.none.step-free');
  if (ask === 'see') return say('alert.can.see', { destination: s.original.stops.at(-1)! });

  const promised = promisedArrival(s);
  if (promised !== undefined) {
    const arrives = clock(promised);
    const minutes = promised - s.original.arrives;
    if (minutes === 0) return say('alert.can.same', { arrives });
    const difference = `${Math.abs(minutes)} min`;
    return say(minutes > 0 ? 'alert.can.later' : 'alert.can.earlier', { arrives, difference });
  }
  if (choosable(s).some((o) => o.journey.ticket === 'unknown')) {
    return say('alert.can.ticket.unknown', { ticket: s.ticketName });
  }
  return say('alert.can.ticket.not-valid');
}

/** The rider can only wait: this train runs if the line is back. It gets no arrival time. */
function waitFor({ departs }: Journey, r: DisruptionRecord): Phrase {
  return say('alert.new.body.later-train', {
    departs: clock(departs),
    line: r.line,
    end: clock(statedEnd(r)!),
    reason: r.reason,
  });
}

function endSentence(s: TripState, r: DisruptionRecord): Phrase {
  const end = expectedEnd(s, r);
  if (end.kind === 'unknown') return say('alert.end.unknown', { line: r.line });
  const values = { line: r.line, end: clock(end.end) };
  return end.kind === 'passed' ? say('alert.end.passed', values) : say('screen.end', values);
}

function wording(s: TripState, kind: AlertKind, r: DisruptionRecord): Pick<Alert, 'title' | 'body'> {
  const destination = s.original.stops.at(-1)!;
  const { line } = r;
  const reason = say('screen.reason', { reason: r.reason });

  switch (kind) {
    case 'new': {
      const title = say('alert.new.title', { departs: clock(s.original.departs), destination });
      const later = choosable(s).find((o) => o.journey.ticket === 'valid')?.journey;
      const waits = later && promisedArrival(s) === undefined && dependsOn(s, later);
      if (waits) return { title, body: [waitFor(later, waits)] };
      return { title, body: [canDo(s, 'arrival'), endSentence(s, r), reason] };
    }
    case 'found': {
      const title = say('alert.found.title', { destination });
      const { journey } = choosable(s)[0]!;
      const waits = dependsOn(s, journey);
      if (waits) return { title, body: [waitFor(journey, waits)] };
      const key = {
        valid: 'alert.found.body.valid',
        'not-valid': 'alert.found.body',
        unknown: 'alert.found.body.unknown',
      } as const;
      const values = {
        journey: nameFirst(journey),
        departs: clock(journey.departs),
        arrives: clock(journey.arrives),
        ticket: s.ticketName,
      };
      return { title, body: [say(key[journey.ticket], values)] };
    }
    case 'end-moved': {
      const told = s.ends[r.id]!.told!;
      const before = told === null ? [] : [say('alert.told', { previousEnd: clock(told) })];
      return {
        title: say('alert.end-moved.title', { line, end: clock(statedEnd(r)!) }),
        body: [...before, canDo(s, 'see')],
      };
    }
    case 'end-withdrawn':
      return {
        title: say('alert.end-withdrawn.title', { line, previousEnd: clock(s.ends[r.id]!.told!) }),
        body: [say('alert.end-withdrawn.body'), canDo(s, 'see')],
      };
    case 'again':
      return {
        title: say('alert.again.title'),
        body: [canDo(s, 'see'), say('line.affected', { line }), reason],
      };
    case 'ended': {
      const { kind: outcome, trip } = endedFor(s, r);
      const departs = clock(trip.departs);
      const title = say('alert.ended.title', { line });
      if (outcome === 'clear') return { title, body: [say('alert.ended.body', { departs, destination })] };
      if (outcome === 'choose') return { title, body: [say('alert.ended-switched.body', { departs })] };
      if (outcome === 'late') return { title, body: [say('alert.ended-late.body', { departs })] };
      return { title, body: [say('alert.ended-late.switched', { departs })] };
    }
  }
}

type Due = { kind: AlertKind; record: DisruptionRecord };

/** The one alert that is due now, if any. `found` is true when the first journey has come in. */
function alertDue(s: TripState, found: boolean): Due | undefined {
  const via = channel(s);
  if (!via || !s.online) return undefined;

  const told = s.switchedTo ? s.told.switched : s.told.original;
  const hits = recordsFor(s, currentHits(s)).filter(active);
  const record = hits[0];

  if (record) {
    const enough = hits.some((r) => told[r.id] === 'done' || (told[r.id] === 'early' && via === 'in-app'));
    if (!enough) {
      // Wait for the planner, so that the alert can say whether there is another way.
      if (s.planner.status === 'loading') return undefined;
      return { kind: s.switchedTo ? 'again' : 'new', record };
    }
  }

  const over = endedRecords(s).find(
    (r) =>
      (s.told.original[r.id] || s.told.switched[r.id]) &&
      !s.log.some((a) => a.kind === 'ended' && a.recordId === r.id),
  );
  // Once the rider has arrived on the new trip, the news is no use to them.
  if (over && !(s.switchedTo && s.now >= s.switchedTo.arrives)) return { kind: 'ended', record: over };

  if (!record) return undefined;
  // After a switch, a new end time does not change the rider's trip.
  const lastEnd = s.switchedTo ? undefined : s.ends[record.id]?.told;
  if (lastEnd !== undefined) {
    const end = usableEnd(s, record);
    if (end !== undefined && (lastEnd === null || Math.abs(end - lastEnd) >= END_MOVED_BY)) {
      return { kind: 'end-moved', record };
    }
    // Once the time we gave has passed, saying that it may not hold is no news.
    if (lastEnd !== null && statedEnd(record) === undefined && s.now <= lastEnd) {
      return { kind: 'end-withdrawn', record };
    }
  }
  return found ? { kind: 'found', record } : undefined;
}

/** Remember what we said about the end. The next alert about it says "we told you". */
function tellEnd(s: TripState, r: DisruptionRecord): TripState['ends'] {
  return { ...s.ends, [r.id]: { ...s.ends[r.id], told: usableEnd(s, r) ?? null } };
}

function send(s: TripState, { kind, record }: Due): TripState {
  const via = channel(s)!;
  const alert: Alert = { kind, recordId: record.id, sent: s.now, channel: via, ...wording(s, kind, record) };
  const next = { ...s, log: [...s.log, alert], bannerOpen: true, bannerSeen: false };

  if (kind === 'new' || kind === 'again') {
    const trip = kind === 'new' ? 'original' : 'switched';
    const how = via === 'in-app' && pushWorks(s) ? 'early' : 'done';
    next.told = { ...s.told, [trip]: { ...s.told[trip], [record.id]: how } };
  }
  if (kind === 'new' || kind === 'end-moved' || kind === 'end-withdrawn') next.ends = tellEnd(s, record);
  return next;
}

// ---------------------------------------------------------------- Changing the state

export function startTrip({ now, trip, ticketName, settings }: Start): TripState {
  return {
    now,
    original: trip,
    switchedTo: null,
    ticketName,
    records: [],
    hits: { original: [], switched: [] },
    told: { original: {}, switched: {} },
    ends: {},
    planner: { status: 'idle', journeys: [] },
    listed: [],
    waiting: false,
    settings,
    online: true,
    disruptionsKnown: true,
    disruptionsChecked: now,
    log: [],
    bannerOpen: false,
    bannerSeen: false,
    switchFailed: false,
    endedClosed: false,
  };
}

function noteEnd(s: TripState, r: DisruptionRecord): TripState['ends'] {
  const end = statedEnd(r);
  const before = s.ends[r.id] ?? {};
  // Withdrawn. The next time we get counts as given for the first time.
  if (end === undefined) return { ...s.ends, [r.id]: { told: before.told } };
  if (before.shown === undefined) return { ...s.ends, [r.id]: { ...before, shown: end } };
  if (Math.abs(end - before.shown) < END_MOVED_BY) return s.ends;
  return { ...s.ends, [r.id]: { ...before, shown: end, movedFrom: before.shown } };
}

/** What the event itself changes. Follow-up effects are in `nextState`. */
function apply(s: TripState, event: TripEvent): TripState {
  switch (event.type) {
    case 'tick':
      return s;
    case 'record': {
      if (!s.online) return s;
      const { record } = event;
      const before = s.records.find((r) => r.id === record.id);
      const justEnded = record.ended !== undefined && before?.ended === undefined;
      return {
        ...s,
        records: before
          ? s.records.map((r) => (r.id === record.id ? record : r))
          : [...s.records, record],
        ends: noteEnd(s, record),
        disruptionsKnown: true,
        disruptionsChecked: s.now,
        endedClosed: justEnded ? false : s.endedClosed,
      };
    }
    case 'disruptions-checked':
      if (!event.ok || !s.online) return { ...s, disruptionsKnown: false };
      return { ...s, disruptionsKnown: true, disruptionsChecked: s.now };
    case 'search':
      if (!s.online) return s;
      return { ...s, planner: { ...s.planner, status: 'loading' } };
    case 'planner':
      if (!s.online) return s;
      if (event.result === 'failed') return { ...s, planner: { ...s.planner, status: 'failed' } };
      return { ...s, planner: { status: 'ready', journeys: event.journeys, checked: s.now } };
    case 'connection':
      // Going online proves nothing about disruptions. That needs an answer from the service.
      return { ...s, online: event.online, disruptionsKnown: event.online && s.disruptionsKnown };
    case 'set-alerts':
      return { ...s, settings: { ...s.settings, alerts: event.value } };
    case 'set-push-allowed':
      return { ...s, settings: { ...s.settings, pushAllowed: event.value } };
    case 'set-step-free':
      return { ...s, settings: { ...s.settings, stepFreeOnly: event.value } };
    case 'switch': {
      if (checkSwitch(s, event.id) !== 'ok') return s;
      if (event.result === 'failed') return { ...s, switchFailed: true };
      return {
        ...s,
        switchedTo: s.planner.journeys.find((j) => j.id === event.id)!,
        hits: { ...s.hits, switched: [] },
        told: { ...s.told, switched: {} },
        switchFailed: false,
        bannerOpen: false,
        endedClosed: true,
      };
    }
    case 'switch-back': {
      if (!canSwitchBack(s) || !s.online) return s;
      if (event.result === 'failed') return { ...s, switchFailed: true };
      const next: TripState = {
        ...s,
        switchedTo: null,
        hits: { ...s.hits, switched: [] },
        told: { ...s.told, switched: {} },
        switchFailed: false,
        bannerOpen: false,
        endedClosed: true,
      };
      // We have just told them that it is still disrupted, and the expected end. No repeat alert.
      const record = originalDisruption(s);
      if (record) {
        next.told.original = { ...s.told.original, [record.id]: 'done' };
        next.ends = tellEnd(s, record);
      }
      return next;
    }
    case 'open-home':
      return { ...s, bannerSeen: true };
    case 'dismiss-failed':
      return { ...s, switchFailed: false };
    case 'close':
      return { ...s, bannerOpen: false, switchFailed: false, endedClosed: true };
  }
}

function findHits(s: TripState, event: TripEvent): TripState['hits'] {
  const isNew = (ids: string[], r: DisruptionRecord) => !ids.includes(r.id);
  const original =
    s.now < s.original.arrives && s.original.departs < SERVICE_ENDS
      ? s.records.filter((r) => isNew(s.hits.original, r) && affects(r, s.original, usableEnd(s, r)))
      : [];
  // The rider chose this journey knowing about the disruption. Only an update can change that.
  const switched =
    event.type === 'record' && s.switchedTo && s.now < s.switchedTo.arrives
      ? s.records.filter(
          (r) =>
            r.id === event.record.id &&
            isNew(s.hits.switched, r) &&
            affects(r, s.switchedTo!, statedEnd(r)),
        )
      : [];
  if (original.length + switched.length === 0) return s.hits;
  return {
    original: [...s.hits.original, ...original.map((r) => r.id)],
    switched: [...s.hits.switched, ...switched.map((r) => r.id)],
  };
}

const RIDER_EVENTS: TripEvent['type'][] = ['set-step-free', 'switch', 'switch-back'];

/** The only way to change a trip. Same state and same event always give the same result. */
export function nextState(before: TripState, event: TripEvent): TripState {
  let s = apply({ ...before, now: event.at }, event);

  const hits = findHits(s, event);
  const newlyHit = (s.switchedTo ? hits.switched : hits.original).length > currentHits(s).length;
  s = { ...s, hits };
  if (newlyHit) s = { ...s, planner: { ...s.planner, status: 'loading' } };

  const byRider = RIDER_EVENTS.includes(event.type);
  const newAnswer = event.type === 'planner' && event.result === 'ready';
  const justEnded = event.type === 'record' && event.record.ended !== undefined;
  if (byRider || newAnswer || newlyHit || justEnded) {
    s = { ...s, listed: pick(s) };
  } else {
    // While the rider is deciding, rows stay in place. Only later trains that no longer fit go.
    s = {
      ...s,
      listed: offers(s)
        .filter((o) => o.problem !== 'line-not-back')
        .map((o) => o.journey.id),
    };
    const fresh = choosable(s).length === 0 ? pick(s) : [];
    if (fresh.length > 0) s = { ...s, listed: fresh };
  }

  const status = listStatus(s);
  const none = status === 'none' || status === 'none-step-free';
  const found = s.waiting && status === 'journeys' && !byRider;
  if (none && currentDisruption(s)) s = { ...s, waiting: true };
  else if (status === 'journeys') s = { ...s, waiting: false };

  const due = alertDue(s, found);
  return due ? send(s, due) : s;
}

/** Every sentence ends with one period, also when the operator's reason already has one. */
export function sentences(phrases: Phrase[]): string {
  return phrases.map((p) => plain(p).replace(/\.?$/, '.')).join(' ');
}

export function alertText(alert: Alert): { title: string; body: string } {
  return { title: plain(alert.title), body: sentences(alert.body) };
}

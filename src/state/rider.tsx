import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { plain } from '../copy';
import { usual } from '../data/scenarios';
import { announcement } from './announce';
import { nextState } from './trip';
import type { TripEvent, TripState } from './types';

/** An event that happens now. The clock of the prototype is in the state, not in the browser. */
type Without<E> = E extends unknown ? Omit<E, 'at'> : never;
export type Now = Without<TripEvent>;

export type OpenSheet = { kind: 'switch'; id: string } | { kind: 'back' };

type Rider = {
  s: TripState;
  sheet: OpenSheet | undefined;
  act: (event: Now) => void;
  /** Ask the journey planner again. */
  search: () => void;
  /** Try to get back online. */
  reconnect: () => void;
  openSheet: (sheet: OpenSheet) => void;
  closeSheet: () => void;
};

const RiderContext = createContext<Rider | undefined>(undefined);

export function useRider(): Rider {
  const rider = useContext(RiderContext);
  if (!rider) throw new Error('useRider needs a RiderProvider');
  return rider;
}

/** How long our stand-in for the services takes to answer. */
const ANSWER_AFTER = 700;

/** Several events can depend on the state in which they happen. */
type Step = (s: TripState) => TripEvent[];

/** The planner gives the same answer again. After a failure, it finds the usual journeys. */
const plannerAnswers = (s: TripState, at: number): TripEvent => ({
  at,
  type: 'planner',
  result: 'ready',
  journeys: s.planner.checked === undefined ? usual : s.planner.journeys,
});

export function RiderProvider({ start, sheet: firstSheet, later, children }: {
  start: TripState;
  sheet?: OpenSheet;
  /** Events that arrive on their own, a moment after the app opens. */
  later?: { after: number; events: TripEvent[] };
  children: ReactNode;
}) {
  const [s, run] = useReducer((state: TripState, step: Step) => step(state).reduce(nextState, state), start);
  const [sheet, setSheet] = useState(firstSheet);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  const wait = useCallback((step: Step, delay = ANSWER_AFTER) => {
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      run(step);
    }, delay);
    timers.current.add(timer);
  }, []);

  useEffect(() => {
    const running = timers.current;
    if (later) wait(() => later.events, later.after);
    return () => {
      running.forEach(clearTimeout);
      running.clear();
    };
  }, [later, wait]);

  const act = useCallback((event: Now) => run((now) => [{ ...event, at: now.now } as TripEvent]), []);

  const search = useCallback(() => {
    act({ type: 'search' });
    wait((now) => [plannerAnswers(now, now.now + 1)]);
  }, [act, wait]);

  const reconnect = useCallback(() => {
    wait((now) => {
      const at = now.now + 1;
      return [
        { at, type: 'connection', online: true },
        { at, type: 'disruptions-checked', ok: true },
        plannerAnswers(now, at),
      ];
    });
  }, [wait]);

  const closeSheet = useCallback(() => {
    setSheet(undefined);
    act({ type: 'dismiss-failed' });
  }, [act]);

  // Say what changed, without moving the focus. A new key makes a repeated sentence new again.
  const last = useRef(s);
  const [said, setSaid] = useState({ text: '', n: 0 });
  useEffect(() => {
    const phrase = last.current === s ? undefined : announcement(last.current, s);
    last.current = s;
    if (phrase) setSaid(({ n }) => ({ text: plain(phrase), n: n + 1 }));
  }, [s]);

  const rider = useMemo(
    () => ({ s, sheet, act, search, reconnect, openSheet: setSheet, closeSheet }),
    [s, sheet, act, search, reconnect, closeSheet],
  );

  return (
    <RiderContext value={rider}>
      {children}
      <div className="spoken" role="status">
        <span key={said.n}>{said.text}</span>
      </div>
    </RiderContext>
  );
}

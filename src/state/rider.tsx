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

export function RiderProvider({ start, children }: { start: TripState; children: ReactNode }) {
  // An event without a time happens now.
  const [s, send] = useReducer(
    (state: TripState, event: Now & { at?: number }) => nextState(state, { at: state.now, ...event }),
    start,
  );
  const [sheet, setSheet] = useState<OpenSheet>();
  const answer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(answer.current), []);

  const search = useCallback(() => {
    send({ type: 'search' });
    clearTimeout(answer.current);
    // The stand-in for the journey planner finds the usual journeys, one minute later.
    answer.current = setTimeout(
      () => send({ type: 'planner', journeys: usual, at: s.now + 1 }),
      ANSWER_AFTER,
    );
  }, [s.now]);

  const closeSheet = useCallback(() => setSheet(undefined), []);

  // Say what changed, without moving the focus. A new key makes a repeated sentence new again.
  const last = useRef(s);
  const [said, setSaid] = useState({ text: '', n: 0 });
  useEffect(() => {
    const phrase = last.current === s ? undefined : announcement(last.current, s);
    last.current = s;
    if (phrase) setSaid(({ n }) => ({ text: plain(phrase), n: n + 1 }));
  }, [s]);

  const rider = useMemo(
    () => ({ s, sheet, act: send, search, openSheet: setSheet, closeSheet }),
    [s, sheet, search, closeSheet],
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

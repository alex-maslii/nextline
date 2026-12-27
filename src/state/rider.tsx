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
import { pauseClicks } from '../parts/pause';
import { usual } from '../data/scenarios';
import { announcement } from './announce';
import { useSteps } from './steps';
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
  /** What `then` does happens once the sheet is closed. */
  closeSheet: (then?: () => void) => void;
};

const RiderContext = createContext<Rider | undefined>(undefined);

export function useRider(): Rider {
  const rider = useContext(RiderContext);
  if (!rider) throw new Error('useRider needs a RiderProvider');
  return rider;
}

/** How long our stand-in for the services takes to answer. */
const ANSWER_AFTER = 700;

/**
 * An open sheet is a step in the history, so the back button closes it. Every other way to close it
 * goes back too. So there is one way to close a sheet, and no step is left behind.
 */
function useSheet() {
  const [sheet, setSheet] = useState<OpenSheet>();
  /** The page below the sheet, while the browser is on the step of a sheet. */
  const page = useRef<string>(undefined);
  const closing = useRef<{ then?: () => void }>(undefined);

  useSteps(
    useCallback(({ state }) => {
      const from = page.current;
      const { pathname } = window.location;
      page.current = state?.sheet ? pathname : undefined;
      if (from) {
        pauseClicks();
        setSheet(undefined);
        closing.current?.then?.();
        closing.current = undefined;
      }
      // The page stays the same.
      return from === pathname || page.current !== undefined;
    }, []),
  );

  const openSheet = useCallback((next: OpenSheet) => {
    // After "forward", the browser may already be on the step of a sheet.
    if (!page.current) {
      page.current = window.location.pathname;
      window.history.pushState({ ...window.history.state, sheet: true }, '');
    }
    pauseClicks();
    setSheet(next);
  }, []);

  const closeSheet = useCallback((then?: () => void) => {
    if (!page.current || closing.current) return;
    closing.current = { then };
    window.history.back();
  }, []);

  return { sheet, openSheet, closeSheet };
}

export function RiderProvider({ start, children }: { start: TripState; children: ReactNode }) {
  // An event without a time happens now.
  const [s, send] = useReducer(
    (state: TripState, event: Now & { at?: number }) => nextState(state, { at: state.now, ...event }),
    start,
  );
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

  const { sheet, openSheet, closeSheet } = useSheet();

  // Say what changed, without moving the focus. A new key makes a repeated sentence new again.
  const last = useRef(s);
  const [said, setSaid] = useState({ text: '', n: 0 });
  useEffect(() => {
    const phrase = last.current === s ? undefined : announcement(last.current, s);
    last.current = s;
    if (phrase) setSaid(({ n }) => ({ text: plain(phrase), n: n + 1 }));
  }, [s]);

  const rider = useMemo(
    () => ({ s, sheet, act: send, search, openSheet, closeSheet }),
    [s, sheet, search, openSheet, closeSheet],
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

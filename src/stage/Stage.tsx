import { useCallback, useEffect, useState } from 'react';
import { App } from '../App';
import { flowIds, openFlow } from '../data/scenarios';
import { keepFocus, useFocus } from '../parts/focus';
import { newContent, useRepeatedClicks } from '../parts/pause';
import { flowQuery, phone } from '../phone';
import { RiderProvider, useRider } from '../state/rider';
import { useSteps } from '../state/steps';
import { clock } from '../state/time';
import { alertText } from '../state/trip';
import { Hotspots } from './Hotspots';
import { LockScreen } from './LockScreen';
import { Panel } from './Panel';
import './stage.css';

const PROJECT = document.title;

/**
 * `/?flow=none` starts a flow, and any other address starts the first one. Loading the page again
 * starts it again. It changes the address, so it cannot run while rendering.
 */
export function openAddress() {
  const asked = new URLSearchParams(window.location.search).get('flow');
  const id = flowIds.find((flow) => flow === asked) ?? 'switch';
  const query = flowQuery(id);
  // The lock screen is a step of its own, so the back button leads to it from the app.
  window.history.replaceState({ start: true }, '', `/${query}`);
  return { id, query, start: openFlow(id) };
}

type Opening = ReturnType<typeof openAddress>;

export function Stage(first: Opening) {
  const [{ run, opening }, setRun] = useState({ run: 0, opening: first });
  const { id, start, query } = opening;
  const [locked, setLocked] = useState(true);
  useRepeatedClicks();
  useFocus();

  useSteps(
    useCallback(({ state }) => {
      setLocked(Boolean(state?.start));
      if (!state?.start) return false;
      // Back at the start: the flow begins anew.
      const next = openAddress();
      setRun(({ run }) => ({ run: run + 1, opening: next }));
      return true;
    }, []),
  );

  const openAlert = () => {
    // The alert opens the disruption screen.
    window.history.pushState(null, '', `/home/disruption${query}`);
    newContent();
    setLocked(false);
  };

  return (
    <div className="stage">
      <Panel current={id} />
      <RiderProvider key={run} start={start}>
        <Phone query={query} locked={locked} onOpen={openAlert} />
      </RiderProvider>
    </div>
  );
}

function Phone({ query, locked, onOpen }: { query: string; locked: boolean; onOpen: () => void }) {
  const { s, sheet } = useRider();
  // Every flow starts with an alert.
  const alert = s.log.at(-1)!;
  // The pages of the app set the title and the focus themselves.
  useEffect(() => {
    if (!locked) return;
    document.title = PROJECT;
    keepFocus();
  }, [locked]);

  // Ionic hides only the page behind a sheet. A screen reader must not get to the rest either.
  const covered = sheet !== undefined;
  useEffect(() => {
    for (const el of document.querySelectorAll('.tabs, .panel-open')) el.toggleAttribute('inert', covered);
  }, [covered]);

  return (
    <div className="phone">
      <div className="status-bar" aria-hidden="true">
        <span>{clock(locked ? alert.sent : s.now)}</span>
        <span className="battery" />
      </div>
      {locked ? (
        <LockScreen time={clock(alert.sent)} alert={alertText(alert)} onOpen={onOpen} />
      ) : (
        <App query={query} />
      )}
      {phone === 'android' && <span className="gesture-line" aria-hidden="true" />}
      <Hotspots />
    </div>
  );
}

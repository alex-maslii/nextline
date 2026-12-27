import { useCallback, useEffect, useState } from 'react';
import { App } from '../App';
import { flowIds, openFlow } from '../data/scenarios';
import { keepFocus, useFocus } from '../parts/focus';
import { newContent, useRepeatedClicks } from '../parts/pause';
import { RiderProvider, useRider } from '../state/rider';
import { useSteps } from '../state/steps';
import { clock } from '../state/time';
import { alertText } from '../state/trip';
import type { AlertSetting, TripState } from '../state/types';
import { Hotspots } from './Hotspots';
import { LockScreen } from './LockScreen';
import { Panel } from './Panel';
import './stage.css';

const CHOICE = 'alerts';
const PROJECT = document.title;
const choices: AlertSetting[] = ['push', 'in-app', 'off'];

/** The alert that is on the lock screen, if the last one was a push. */
function pushed(s: TripState) {
  const last = s.log.at(-1);
  return last?.channel === 'push' ? { ...alertText(last), sent: last.sent } : undefined;
}

/**
 * `/?flow=none` starts a flow, and `/` starts the first one. Loading the page again starts it again.
 * Only the alert choice carries over. `&alerts=push` sets it.
 * It changes the address, so it cannot run while rendering.
 */
export function openAddress() {
  const params = new URLSearchParams(window.location.search);
  const id = flowIds.find((flow) => flow === params.get('flow')) ?? 'switch';
  const chosen = params.get('alerts') ?? sessionStorage.getItem(CHOICE);
  const start = openFlow(id, choices.find((choice) => choice === chosen));
  const query = `?flow=${id}`;
  const alert = pushed(start);
  const path = id === 'alerts' ? '/account' : '/home';
  // The lock screen is a step of its own, so the back button leads to it from the app.
  window.history.replaceState(alert ? { start: true } : null, '', (alert ? '/' : path) + query);
  return { id, start, query, alert };
}

type Opening = ReturnType<typeof openAddress>;

export function Stage(first: Opening) {
  const [{ run, opening }, setRun] = useState({ run: 0, opening: first });
  const { id, start, query, alert } = opening;
  const [locked, setLocked] = useState(alert !== undefined);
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
      <Panel current={id} alerts={start.alerts} />
      <RiderProvider key={run} start={start}>
        <Phone query={query} alert={locked ? alert : undefined} onOpen={openAlert} />
      </RiderProvider>
    </div>
  );
}

function Phone({ query, alert, onOpen }: { query: string; alert: Opening['alert']; onOpen: () => void }) {
  const { s, sheet } = useRider();
  useEffect(() => sessionStorage.setItem(CHOICE, s.alerts), [s.alerts]);
  // The pages of the app set the title and the focus themselves.
  const locked = alert !== undefined;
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
        <span>{clock(alert ? alert.sent : s.now)}</span>
        <span className="battery" />
      </div>
      {alert ? (
        <LockScreen time={clock(alert.sent)} alert={alert} onOpen={onOpen} />
      ) : (
        <App query={query} />
      )}
      <Hotspots />
    </div>
  );
}

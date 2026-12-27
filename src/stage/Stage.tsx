import { useEffect, useState } from 'react';
import { App } from '../App';
import { flowIds, openFlow } from '../data/scenarios';
import { RiderProvider, useRider } from '../state/rider';
import { clock } from '../state/time';
import { alertText } from '../state/trip';
import type { AlertSetting, TripState } from '../state/types';
import { Hotspots } from './Hotspots';
import { LockScreen } from './LockScreen';
import { Panel } from './Panel';
import './stage.css';

const CHOICE = 'alerts';
const choices: AlertSetting[] = ['push', 'in-app', 'off'];

/** The alert that is on the lock screen, if the last one was a push. */
function pushed(s: TripState) {
  const last = s.log.at(-1);
  return last?.channel === 'push' ? { ...alertText(last), sent: last.sent } : undefined;
}

/**
 * `/?flow=none` starts a flow, and `/` starts the first one. Loading the page again starts it again.
 * Only the alert choice carries over. `&alerts=push` sets it.
 * Called once, before the app starts. It changes the address, so it cannot run while rendering.
 */
export function openAddress() {
  const params = new URLSearchParams(window.location.search);
  const id = flowIds.find((flow) => flow === params.get('flow')) ?? 'switch';
  const chosen = params.get('alerts') ?? sessionStorage.getItem(CHOICE);
  const start = openFlow(id, choices.find((choice) => choice === chosen));
  const query = `?flow=${id}`;
  // The disruption screen is what the alert on the lock screen opens.
  const path = id === 'alerts' ? '/account' : pushed(start) ? '/home/disruption' : '/home';
  window.history.replaceState(null, '', path + query);
  return { id, start, query };
}

export function Stage({ id, start, query }: ReturnType<typeof openAddress>) {
  return (
    <div className="stage">
      <Panel current={id} alerts={start.alerts} />
      <RiderProvider start={start}>
        <Phone query={query} />
      </RiderProvider>
    </div>
  );
}

function Phone({ query }: { query: string }) {
  const { s } = useRider();
  // Nothing in the four flows sends a new alert, so the lock screen shows only at the start.
  const [alert, setAlert] = useState(() => pushed(s));
  useEffect(() => sessionStorage.setItem(CHOICE, s.alerts), [s.alerts]);

  return (
    <div className="phone">
      <div className="status-bar" aria-hidden="true">
        <span>{clock(alert ? alert.sent : s.now)}</span>
        <span className="battery" />
      </div>
      {alert ? (
        <LockScreen time={clock(alert.sent)} alert={alert} onOpen={() => setAlert(undefined)} />
      ) : (
        <App query={query} />
      )}
      <Hotspots />
    </div>
  );
}

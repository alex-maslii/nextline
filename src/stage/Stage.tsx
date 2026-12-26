import { useState } from 'react';
import { App } from '../App';
import { openScenario, scenarios } from '../data/scenarios';
import { RiderProvider, useRider } from '../state/rider';
import { clock } from '../state/time';
import { LockScreen } from './LockScreen';
import { Panel } from './Panel';
import { pushed, viewOf } from './views';
import './stage.css';

type Opening = { id: string; query: string; locked: boolean };

/** `/` starts the main flow on the lock screen. `/?state=S8` opens a state. */
export function readAddress({ pathname, search }: { pathname: string; search: string }): Opening {
  const params = new URLSearchParams(search);
  const asked = params.get('state');
  const known = scenarios.some((s) => s.id === asked);
  const id = known ? asked! : 'S1';
  return {
    id,
    query: known ? `?state=${id}` : '',
    locked: pathname === '/' && (!known || params.has('lock')),
  };
}

/** Once, before the app starts. It changes the address, so it cannot run while rendering. */
export function openAddress() {
  const opening = readAddress(window.location);
  const view = viewOf(opening.id);
  if (window.location.pathname === '/') {
    window.history.replaceState(null, '', view.path + opening.query);
  }
  return { ...opening, start: openScenario(opening.id), view };
}

export function Stage({ id, query, locked, start, view }: ReturnType<typeof openAddress>) {
  return (
    <div className="stage">
      <Panel current={id} hasPush={pushed(start) !== undefined} />
      <RiderProvider start={start} sheet={locked ? undefined : view.sheet}>
        <Phone locked={locked} query={query} />
      </RiderProvider>
    </div>
  );
}

function Phone({ locked, query }: { locked: boolean; query: string }) {
  const { s } = useRider();
  const [lock, setLock] = useState(locked);
  const alert = lock ? pushed(s) : undefined;
  return (
    <div className="phone">
      <div className={alert ? 'status-bar on-dark' : 'status-bar'} aria-hidden="true">
        <span>{clock(alert ? alert.sent : s.now)}</span>
        <span className="battery" />
      </div>
      {alert ? (
        <LockScreen time={clock(alert.sent)} alert={alert} onOpen={() => setLock(false)} />
      ) : (
        <App query={query} />
      )}
    </div>
  );
}

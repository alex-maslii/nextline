import { useCallback, useEffect, useRef, useState } from 'react';
import type { FlowId } from '../data/scenarios';
import { useSteps } from '../state/steps';
import type { AlertSetting } from '../state/types';

type Flow = { name: string; text: string; starts: { id: FlowId; name: string }[] };

/** The names and the order come from `workflow/flows.md`. */
const flows: Flow[] = [
  {
    name: 'Switch to another journey',
    text: 'Your saved train is disrupted. Open the alert and take another way.',
    starts: [{ id: 'switch', name: 'Switch to another journey' }],
  },
  {
    name: 'No other journeys yet',
    text: 'Open the alert, then try "Check again".',
    starts: [{ id: 'none', name: 'No other journeys yet' }],
  },
  {
    name: 'The disruption ends',
    text: 'Open the alert to see what happens to your trip. Choose how the flow starts:',
    starts: [
      { id: 'ended', name: 'You switched' },
      { id: 'ended-kept', name: 'You kept your trip' },
    ],
  },
  {
    name: 'Choose your alerts',
    text: 'Open Notifications and change the choice. Then start another flow to see the difference.',
    starts: [{ id: 'alerts', name: 'Choose your alerts' }],
  },
];

const NO_PUSH = {
  'in-app': 'You chose in-app alerts only, so nothing shows on the lock screen.',
  off: 'You turned alerts off, so the flow you opened has no alert.',
};

/** For reviewers. It is outside the phone and not part of the app. */
export function Panel({ current, alerts }: { current: FlowId; alerts: AlertSetting }) {
  const [open, setOpen] = useState(false);
  const wasOpen = useRef(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closer.current?.focus();
    else if (wasOpen.current) opener.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // On a phone, the open list is a step in the history, so the back button closes it.
  useSteps(
    useCallback(({ state }) => {
      const opens = Boolean(state?.panel);
      setOpen(opens);
      return opens || wasOpen.current;
    }, []),
  );
  const show = () => {
    window.history.pushState({ ...window.history.state, panel: true }, '');
    setOpen(true);
  };
  const close = () => open && window.history.back();

  return (
    <>
      <button
        type="button"
        ref={opener}
        className="panel-open"
        aria-expanded={open}
        onClick={show}
      >
        <span>Flows</span>
      </button>
      <aside
        className={open ? 'panel open' : 'panel'}
        aria-label="Prototype controls"
        onKeyDown={(e) => e.key === 'Escape' && close()}
      >
        <button type="button" ref={closer} className="panel-close" onClick={close}>
          Close
        </button>
        <h2>Transit disruption prototype</h2>
        <p>Four flows to try on the phone.</p>
        <ol>
          {flows.map(({ name, text, starts }) => (
            <li key={name} className={starts.some(({ id }) => id === current) ? 'flow now' : 'flow'}>
              {starts.length > 1 && <h3>{name}</h3>}
              {starts.length > 1 && <p>{text}</p>}
              {starts.map((start) => (
                <a
                  key={start.id}
                  href={`/?flow=${start.id}`}
                  aria-current={start.id === current ? 'true' : undefined}
                >
                  <span>{start.name}</span>
                </a>
              ))}
              {starts.length === 1 && <p>{text}</p>}
              {name === 'Choose your alerts' && current !== 'alerts' && alerts !== 'push' && (
                <p className="panel-note">
                  {NO_PUSH[alerts]} <a href={`/?flow=${current}&alerts=push`}>Turn push back on</a>
                </p>
              )}
            </li>
          ))}
        </ol>
        <p>
          <a className="panel-again" href={`/?flow=${current}`}>Start again</a>
        </p>
        <p className="panel-small">
          All stations, times and names are invented.
        </p>
      </aside>
    </>
  );
}

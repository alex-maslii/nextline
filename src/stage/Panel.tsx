import { useCallback, useEffect, useRef, useState } from 'react';
import type { FlowId } from '../data/scenarios';
import { APP_NAME } from '../appName';
import { flowQuery, phone, type Phone } from '../phone';
import { useSteps } from '../state/steps';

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
];

/** The iPhone has its own address here, so that it also counts after a look at Android. */
const looks: { id: Phone; name: string; address: (flow: FlowId) => string }[] = [
  { id: 'iphone', name: 'iPhone', address: (flow) => `/?flow=${flow}&phone=iphone` },
  { id: 'android', name: 'Android', address: (flow) => `/${flowQuery(flow, 'android')}` },
];

/** For reviewers. It is outside the phone and not part of the app. */
export function Panel({ current }: { current: FlowId }) {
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
        <h2>{APP_NAME}</h2>
        <p>Three flows to try on the phone.</p>
        <nav className="looks" aria-label="Phone">
          {looks.map(({ id, name, address }) => (
            <a key={id} href={address(current)} aria-current={id === phone ? 'true' : undefined}>
              {name}
            </a>
          ))}
        </nav>
        <ol>
          {flows.map(({ name, text, starts }) => (
            <li key={name} className={starts.some(({ id }) => id === current) ? 'flow now' : 'flow'}>
              {starts.length > 1 && <h3>{name}</h3>}
              {starts.length > 1 && <p>{text}</p>}
              {starts.map((start) => (
                <a
                  key={start.id}
                  href={`/${flowQuery(start.id)}`}
                  aria-current={start.id === current ? 'true' : undefined}
                >
                  <span>{start.name}</span>
                </a>
              ))}
              {starts.length === 1 && <p>{text}</p>}
            </li>
          ))}
        </ol>
        <p>
          <a className="panel-again" href={`/${flowQuery(current)}`}>Start again</a>
        </p>
        <p className="panel-small">
          All stations, times and names are invented.
        </p>
      </aside>
    </>
  );
}

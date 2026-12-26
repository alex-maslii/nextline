import { useEffect, useRef, useState } from 'react';
import { scenarios } from '../data/scenarios';
import { hasNews } from './views';

/** For reviewers. It is outside the phone and not part of the app. */
export function Panel({ current, hasPush }: { current: string; hasPush: boolean }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const now = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    now.current?.scrollIntoView({ block: 'nearest' });
  }, []);
  useEffect(() => {
    if (open) closer.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        ref={opener}
        className="panel-open"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        States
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
        <p>
          All stations, times and names are invented. The clock stands still, so a state looks the
          same every time.
        </p>
        <p>
          <a className="panel-main" href="/">Start the main flow</a>
        </p>
        {hasPush && (
          <p>
            <a href={`/?state=${current}&lock`}>Show the alert of {current} on the lock screen</a>
          </p>
        )}
        {hasNews(current) && (
          <p>
            <a href={`/?state=${current}&live`}>Watch {current} happen, from just before</a>
          </p>
        )}
        <h3>Open a state</h3>
        <ul>
          {scenarios.map((s) => (
            <li key={s.id}>
              <a
                href={`/?state=${s.id}`}
                ref={s.id === current ? now : undefined}
                aria-current={s.id === current ? 'true' : undefined}
              >
                <b>{s.id}</b> <span>{s.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <p>
          Plan and Tickets belong to the existing app. Here they show only what this flow needs, so
          Plan has no search button.
        </p>
      </aside>
    </>
  );
}

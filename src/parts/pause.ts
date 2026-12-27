import { useEffect } from 'react';

/** The longest time between two clicks of a series, and how far apart they can be. */
const TIME = 500;
const NEAR = 40;

/** New content has appeared since the series of clicks began. */
let changed = false;

/** Call it when new content appears. The second click of a double click is not meant for it. */
export function newContent() {
  changed = true;
}

/** Stops a click in the phone that only repeats the one before it. A click anywhere else works at once. */
export function useRepeatedClicks() {
  useEffect(() => {
    let last = { at: -Infinity, x: 0, y: 0 };
    const onClick = (e: MouseEvent) => {
      // A keyboard or a screen reader clicks with `detail` 0. They never have to wait.
      if (e.detail === 0) return;
      const now = { at: performance.now(), x: e.clientX, y: e.clientY };
      const repeats = now.at - last.at < TIME && Math.hypot(now.x - last.x, now.y - last.y) < NEAR;
      last = now;
      if (!repeats) changed = false;
      if (!changed || !(e.target instanceof Element) || !e.target.closest('.phone')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);
}

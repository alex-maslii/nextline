import { useEffect } from 'react';

/** Long enough for the second click of a double click. */
const PAUSE = 500;

let until = 0;

/** Call it when new content appears. The rider has not seen yet what is now under the finger. */
export function pauseClicks() {
  until = performance.now() + PAUSE;
}

/** Stops clicks and taps in the phone for a moment. Further quick ones make the pause longer. */
export function usePause() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // A keyboard or a screen reader clicks with `detail` 0. They never have to wait.
      if (e.detail === 0 || performance.now() >= until) return;
      if (!(e.target instanceof Element) || !e.target.closest('.phone')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      pauseClicks();
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);
}

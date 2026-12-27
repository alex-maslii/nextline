import { useLayoutEffect } from 'react';
import { stepTaken } from '../parts/focus';

/** Returns true if the step is dealt with. Then the router does not hear of it. */
type OnStep = (event: PopStateEvent) => boolean;

const listeners = new Set<OnStep>();

// Browsers call these in the order in which they were added. This file loads before the router starts.
window.addEventListener('popstate', (event) => {
  stepTaken();
  if ([...listeners].some((onStep) => onStep(event))) event.stopImmediatePropagation();
});

/** Runs when the rider goes back or forward in the browser. */
export function useSteps(onStep: OnStep) {
  useLayoutEffect(() => {
    listeners.add(onStep);
    return () => void listeners.delete(onStep);
  }, [onStep]);
}
